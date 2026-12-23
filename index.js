/**
 * DSH provider-reported usage, not a billing statement. Count durable
 * assistant settlements once across forks; a retry opens a new attempt.
 * Archive receipt identities and counters, never prompts, paths or titles.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const ROUTE = '/token-spend/summary';
/** Sessions folded at once: enough to stay fast without a memory spike. */
const READ_CONCURRENCY = 4;
/** Give up on one unreadable/huge session rather than stalling the page. */
const READ_TIMEOUT_MS = 25_000;
const CACHE_TTL_MS = 30_000;
/** SWR 后台折叠失败后的冷却：避免持久层短暂不可用时每个请求都立刻重跑全量折叠。 */
const SWR_RETRY_BACKOFF_MS = 30_000;
/**
 * Fold cache on disk, keyed by session revision. Without it the first open
 * after every app start re-reads every session log; with it only sessions
 * whose revision actually changed are read again.
 */
const FOLD_CACHE_VERSION = 3;
/** First background warm-up shortly after mount, then on the configured interval. */
const WARMUP_DELAY_MS = 8_000;
/** Version 1 only stored aggregates. Keep its historical entries intact. */
const LEDGER_VERSION = 2;

export function apply(ctx, config) {
  const settings = {
    budgetTokens: 0,
    cacheTtlMs: CACHE_TTL_MS,
    // Keep the recorded usage of deleted sessions (the point of the ledger).
    retainDeleted: true,
    ledgerPath: '',
    foldCachePath: '',
    warmupIntervalMs: 10 * 60_000,
    ...(config ?? {}),
  };
  // session id -> { revision, fold }. Survives across requests, so an unchanged
  // log is never folded twice.
  const folds = new Map();
  ctx.inject(['webServer', 'sessionPersistence'], (hctx) => {
    hctx.effect(() => {
      const cache = { at: 0, pending: undefined, value: undefined, failedAt: 0 };
      const foldCache = createFoldCache(settings);
      // Keep the aggregate warm: an idle recompute now means an instant page
      // later. The Host has no document, so no visibility check — a hidden
      // window still has an open page worth keeping current.
      const warm = () => {
        void readAggregate(hctx, settings, cache, folds, false, foldCache).catch(() => {});
      };
      const firstTimer = setTimeout(warm, WARMUP_DELAY_MS);
      const intervalTimer = setInterval(warm, Math.max(MINUTE_MS, settings.warmupIntervalMs));
      const dispose = hctx.webServer.register({
        kind: 'exact',
        path: ROUTE,
        handler: async (request, response) => {
          const rejection = requestRejection(hctx, request);
          if (rejection !== undefined) {
            sendJson(response, rejection, { ok: false, error: 'forbidden' });
            return;
          }
          if (request.method !== 'GET') {
            sendJson(response, 405, { ok: false, error: 'method-not-allowed' });
            return;
          }
          const url = new URL(request.url ?? '/', 'http://localhost');
          const refresh = url.searchParams.get('refresh') === '1';
          try {
            sendJson(response, 200, { ok: true, ...(await readAggregate(hctx, settings, cache, folds, refresh, foldCache)) });
          } catch (error) {
            sendJson(response, 200, { ok: false, error: errorMessage(error) });
          }
        },
      });
      return () => {
        clearTimeout(firstTimer);
        clearInterval(intervalTimer);
        cache.value = undefined;
        cache.pending = undefined;
        cache.failedAt = 0;
        dispose();
      };
    }, 'dsh-spend-ledger: usage route');
  });
}

function requestRejection(ctx, request) {
  try {
    const connection = ctx.get?.('connection');
    const rejection = connection?.requestRejection?.(request);
    return typeof rejection === 'number' ? rejection : undefined;
  } catch {
    return 403;
  }
}

const MINUTE_MS = 60_000;

/**
 * Fold results persisted to disk, so the first open after an app start answers
 * from the previous run's work instead of re-reading every session log. Only
 * `{ id, revision, fold }` entries are stored. The fold carries counters,
 * session metadata, and call identifiers for deduplication, not message text.
 * An unreadable or incompatible file is treated as "no cache".
 */
function createFoldCache(settings) {
  const file = foldCacheFile(settings);
  let loaded = false;
  let saving = Promise.resolve();
  let dirty = false;
  const disk = new Map();

  const ensureLoaded = async () => {
    if (loaded) return;
    loaded = true;
    try {
      const text = await fs.readFile(file, 'utf8');
      const parsed = JSON.parse(text);
      if (parsed?.version !== FOLD_CACHE_VERSION || typeof parsed?.sessions !== 'object' || parsed.sessions === null) return;
      for (const [id, entry] of Object.entries(parsed.sessions)) {
        if (entry && typeof entry === 'object' && typeof entry.revision !== 'undefined' && Array.isArray(entry.fold?.records)) {
          disk.set(id, entry);
        }
      }
    } catch {
      // Missing or unreadable cache: fall through with an empty map.
    }
  };

  const save = async () => {
    const sessions = {};
    for (const [id, entry] of disk) sessions[id] = entry;
    const payload = { version: FOLD_CACHE_VERSION, updatedAt: Date.now(), sessions };
    const temporary = `${file}.${process.pid}.tmp`;
    try {
      await fs.mkdir(path.dirname(file), { recursive: true });
      await fs.writeFile(temporary, JSON.stringify(payload), 'utf8');
      await fs.rename(temporary, file);
    } catch {
      // A cache that cannot be written must not break folding.
      try { await fs.rm(temporary, { force: true }); } catch {}
    }
  };

  return {
    /** `entry` when the stored revision still matches, otherwise `undefined`. */
    async get(id, revision) {
      await ensureLoaded();
      const entry = disk.get(id);
      return entry !== undefined && entry.revision === revision ? entry.fold : undefined;
    },
    /** Remember one fold; the write is coalesced — at most one pending save. */
    async put(id, revision, fold) {
      if (fold === undefined) {
        if (disk.delete(id)) dirty = true;
        return;
      }
      disk.set(id, { revision, fold });
      dirty = true;
    },
    /**
     * 与当前 live 会话集合对账：删掉磁盘缓存里已经消失的条目并标脏，交给
     * 下一次 flush 落盘，避免只启动、没打开消耗页时幽灵条目一直占着文件。
     */
    async prune(live) {
      await ensureLoaded();
      for (const id of [...disk.keys()]) {
        if (!live.has(id)) {
          disk.delete(id);
          dirty = true;
        }
      }
    },
    /** Flush dirty cache state after any previous write finishes. */
    async flush() {
      if (!dirty) return;
      dirty = false;
      const current = saving.then(save, save);
      saving = current.catch(() => {});
      return current;
    },
  };
}

/** `<DSH_HOME>/storages/token-spend/fold-cache.json`, or the configured override. */
function foldCacheFile(settings) {
  if (typeof settings.foldCachePath === 'string' && settings.foldCachePath.length > 0) return settings.foldCachePath;
  const home = process.env.DSH_HOME && process.env.DSH_HOME.length > 0
    ? process.env.DSH_HOME
    : path.join(os.homedir(), '.dsh');
  return path.join(home, 'storages', 'token-spend', 'fold-cache.json');
}

async function readAggregate(ctx, settings, cache, folds, refresh, foldCache) {
  const now = Date.now();
  if (!refresh && cache.value !== undefined && now - cache.at < settings.cacheTtlMs) {
    return { ...cache.value, cached: true };
  }
  // 发起一次全量折叠并占住 pending 槽；SWR 后台重算与显式 refresh=1 共用它，
  // 所以任意时刻最多只有一次全量折叠在跑。
  const launch = () => {
    const pending = collect(ctx, settings, folds, foldCache).then((value) => {
      cache.value = value;
      cache.at = Date.now();
      cache.failedAt = 0;
      return { ...value, cached: false };
    }, (error) => {
      // 失败不更新 cache.at，只记录时间，作为 SWR 自动重算的退避依据。
      cache.failedAt = Date.now();
      throw error;
    }).finally(() => {
      if (cache.pending === pending) cache.pending = undefined;
    });
    cache.pending = pending;
    return pending;
  };
  // Stale-while-revalidate: an expired cache answers immediately (flagged
  // `stale`) while the fresh fold runs in the background, so reopening the
  // page never waits for a full re-read.
  if (!refresh && cache.value !== undefined) {
    // 已有折叠在跑就复用它，不排队等第二次；这次请求照旧立刻拿旧值。
    // 后台失败后 30 秒内不再自动触发；显式 refresh=1 不受这个退避限制。
    if (cache.pending === undefined && now - cache.failedAt >= SWR_RETRY_BACKOFF_MS) {
      void launch().catch(() => {});
    }
    return { ...cache.value, cached: true, stale: true };
  }
  if (cache.pending !== undefined) return cache.pending;
  return launch();
}

/**
 * Fold every stored session into:
 *  - `totals`   all-time counters (all-in tokens, split by source)
 *  - `days`     one bucket per local calendar day, ascending, with its models
 *  - `sessions` one row per session with its own per-day breakdown
 *  - `models`   per-model totals so the page can attribute spend
 *  - `today`    the current day plus yesterday, for the headline comparison
 */
async function collect(ctx, settings, folds, foldCache) {
  const snapshots = await ctx.sessionPersistence.list();
  // Deterministic order: the same duplicated call always lands in the same
  // session row, so the per-session table does not shuffle between refreshes.
  const ordered = [...snapshots].sort((a, b) => {
    const created = Number(a.header.createdAt ?? 0) - Number(b.header.createdAt ?? 0);
    return created !== 0 ? created : String(a.header.id).localeCompare(String(b.header.id));
  });

  const live = new Set(ordered.map((snapshot) => snapshot.header.id));
  // 载入磁盘缓存后先按当前 live 集裁剪一次，已消失会话的条目不再留在盘上。
  if (foldCache !== undefined) await foldCache.prune(live);
  const foldsForRun = new Array(ordered.length);
  let cursor = 0;
  const worker = async () => {
    for (;;) {
      const index = cursor;
      cursor += 1;
      if (index >= ordered.length) return;
      const snapshot = ordered[index];
      const id = snapshot.header.id;
      const cached = folds.get(id);
      if (cached !== undefined && cached.revision === snapshot.revision) {
        foldsForRun[index] = cached.fold;
        continue;
      }
      // Before reading the log, try the on-disk fold from the previous run:
      // same revision means the log is unchanged, so the file read is skipped.
      if (foldCache !== undefined) {
        const persisted = await foldCache.get(id, snapshot.revision);
        if (persisted !== undefined) {
          const fold = { ...persisted, id };
          folds.set(id, { revision: snapshot.revision, fold });
          foldsForRun[index] = fold;
          continue;
        }
      }
      const fold = await foldSession(ctx, snapshot);
      foldsForRun[index] = fold;
      if (fold !== undefined) folds.set(id, { revision: snapshot.revision, fold });
      if (foldCache !== undefined) await foldCache.put(id, snapshot.revision, fold);
    }
  };
  await Promise.all(Array.from({ length: Math.min(READ_CONCURRENCY, ordered.length) }, worker));

  // Drop folds of sessions that are gone, so the map cannot grow forever.
  for (const id of [...folds.keys()]) {
    if (!live.has(id)) {
      folds.delete(id);
      if (foldCache !== undefined) await foldCache.put(id, undefined, undefined);
    }
  }
  if (foldCache !== undefined) await foldCache.flush();

  const retain = settings.retainDeleted !== false;
  const book = retain ? await loadLedger(settings) : newBook();
  const legacy = book.legacy;
  const legacyOrphans = new Set(Object.entries(legacy.days)
    .filter(([,day]) => Object.keys(day.sessions ?? {}).some(id => !live.has(id))).map(([date]) => date));
  const receipts = new Map(Object.entries(book.receipts));
  const byMessage = new Map();
  for (const [key, r] of receipts) if (r.msg) byMessage.set(r.msg, key);

  // Seeded forks record the inherited prefix cut (inheritedEventCount) separately from the session ID.
  // Preserve these small links so an id-less copied attempt still resolves
  // to its original (session, log position) after the parent is deleted.
  // V1 deduplicated message IDs globally. A duplicate present in another log
  // is not evidence that a late local suffix was omitted from the v1 total.
  const sharedLegacyIds = new Set();
  if (legacy.until !== null) {
    const first = new Map();
    for (const fold of foldsForRun) for (const r of fold?.records ?? []) {
      if (!r.messageId || r.legacyTime == null || r.legacyTime > legacy.until) continue;
      if (first.has(r.messageId) && first.get(r.messageId) !== fold.id) sharedLegacyIds.add(r.messageId);
      else first.set(r.messageId, fold.id);
    }
  }
  const lineage = new Map(Object.entries(book.lineage));
  for (const fold of foldsForRun) {
    if (fold?.parent && fold.cut > 0) lineage.set(String(fold.id), [fold.parent, fold.cut]);
  }
  const originOf = (id, seq) => {
    const visited = new Set();
    while (lineage.has(id) && !visited.has(id)) {
      visited.add(id);
      const [parent, cut] = lineage.get(id);
      if (seq >= cut) break;
      id = parent;
    }
    return id;
  };
  const seen = new Set();
  let skipped = 0, duplicates = 0;
  for (const fold of foldsForRun) {
    if (!fold) { skipped++; continue; }
    const legacyTail = provableLegacyTail(fold, legacy, legacyOrphans, sharedLegacyIds);
    for (const rec of fold.records) {
      const origin = originOf(String(fold.id), rec.start);
      // V1 had no receipt IDs. Freeze its observed aggregate; never invent
      // receipts or infer duplicates by comparing token amounts. A stream-only
      // attempt could not have contributed to v1, so it can be backfilled.
      if (rec.legacyTime != null && legacy.until !== null && rec.legacyTime <= legacy.until && !legacyTail.has(rec.messageId)) {
        // V1 globally counted each ID once, even when copies had no fork
        // metadata. A different/absent owner is not proof it was uncounted.
        if ([...possibleLegacyDates(rec.legacyTime)].some(date =>
            Object.keys(legacy.days[date]?.sessions ?? {}).length > 0)) continue;
      }
      const slot = receiptKey([origin, rec.start, rec.startedAt]);
      const msg = rec.messageId ? receiptKey(['message', rec.messageId]) : null;
      // Older/forked copies of a receipt do not transfer its ownership. A
      // message ID is also usable across histories without fork metadata.
      const key = (msg && byMessage.get(msg)) || slot;
      if (key !== slot && receipts.has(slot) && !receipts.get(slot).msg) receipts.delete(slot);
      if (seen.has(key)) duplicates++;
      seen.add(key);
      const previous = receipts.get(key);
      if (previous && rec.end < previous.end) continue; // stale inherited copy
      const sid = previous?.sid ?? (retain || live.has(origin) ? origin : String(fold.id));
      const record = { sid, end: rec.end, time: rec.time, date: previous?.date ?? rec.date, model: rec.model,
        n: [rec.input, rec.output, rec.cacheRead, rec.cacheWrite, rec.reasoning, rec.total],
        msg: msg || previous?.msg || null };
      // When two id-equivalent rows in unrelated logs have different local
      // sequence numbers, the first owner remains authoritative, not the copy.
      if (!previous || previous.sid === origin || (rec.end > previous.end && key === slot))
        receipts.set(key, record);
      if (msg) byMessage.set(msg, key);
    }
  }
  if (retain) {
    book.lineage = Object.fromEntries(lineage);
    book.receipts = Object.fromEntries(receipts);
  }

  const merged = new Map();
  const deletedByDay = new Map();
  const deletedIds = new Set();
  const keptById = new Map();
  const liveFolds = new Map(foldsForRun.filter(Boolean).map(f => [String(f.id), f]));
  const bind = (date, sid, counters, perModel, time) => {
    let bucket = merged.get(date);
    if (!bucket) merged.set(date, bucket = new Map());
    let entry = bucket.get(sid);
    if (!entry) bucket.set(sid, entry = { counters: emptyCounters(), models: Object.create(null) });
    addCounters(entry.counters, counters);
    for (const [model, data] of perModel) addCounters(entry.models[model] ??= emptyCounters(), data);
    if (!live.has(sid)) {
      let ids = deletedByDay.get(date);
      if (!ids) deletedByDay.set(date, ids = new Set());
      ids.add(sid); deletedIds.add(sid);
    } else {
      const f = liveFolds.get(sid);
      let row = keptById.get(sid);
      if (!row) keptById.set(sid, row = { id: sid, title: f?.title ?? null, cwd: f?.cwd ?? null,
        createdAt: f?.createdAt ?? null, firstAt: null, lastAt: null, ...emptyCounters(), days: {} });
      addCounters(row, counters);
      if (time != null) {
        row.firstAt = Math.min(row.firstAt ?? time, time);
        row.lastAt = Math.max(row.lastAt ?? time, time);
      }
    }
  };
  for (const [date, day] of Object.entries(legacy.days)) {
    for (const [sid, entry] of Object.entries(day.sessions)) {
      bind(date, sid, entry.counters, Object.entries(entry.models ?? {}), null);
    }
  }
  for (const r of receipts.values()) {
    const [input, output, cacheRead, cacheWrite, reasoning, total] = r.n;
    const counters = { input, output, cacheRead, cacheWrite, reasoning, total, calls: 1 };
    bind(r.date, r.sid, counters, [[r.model,counters]], r.time);
  }
  for (const [date, bucket] of merged) for (const [sid, entry] of bucket) {
    const row = keptById.get(sid);
    if (row) row.days[date] = { ...entry.counters, models: Object.entries(entry.models)
      .map(([model, counts]) => ({ model, ...counts })).sort(byTotalDesc) };
  }
  const kept = [...keptById.values()];

  // Phase 3: rebuild every surface from the merged map, so totals, the heatmap,
  // the model split and the per-day detail all include what was retained.
  const totals = emptyCounters();
  const models = new Map();
  const days = new Map();
  let retainedTotal = 0;

  for (const [date, bucket] of merged) {
    const day = { date, ...emptyCounters(), sessionCount: bucket.size, models: new Map(), dayDeletedSessions: 0, dayDeletedTotal: 0 };
    const deleted = deletedByDay.get(date);
    for (const [sid, entry] of bucket) {
      addCounters(day, entry.counters);
      addCounters(totals, entry.counters);
      for (const [model, counters] of Object.entries(entry.models ?? {})) {
        addModelCounters(day.models, model, counters);
        addModelCounters(models, model, counters);
      }
      if (deleted !== undefined && deleted.has(sid)) {
        day.dayDeletedSessions += 1;
        day.dayDeletedTotal += entry.counters.total;
        retainedTotal += entry.counters.total;
      }
    }
    days.set(date, day);
  }


  const retentionPersisted = retain ? await saveLedger(settings, book) : false;
  const dayList = [...days.values()]
    .sort((a, b) => (a.date < b.date ? -1 : 1))
    .map((bucket) => ({
      date: bucket.date,
      ...(Object.keys(legacy.days[bucket.date]?.sessions ?? {}).length ? { legacySummary: true } : {}),
      ...finalizeCounters(bucket),
      sessionCount: bucket.sessionCount,
      deletedSessions: bucket.dayDeletedSessions,
      deletedTotal: bucket.dayDeletedTotal,
      models: [...bucket.models.values()].map(finalizeModel).sort(byTotalDesc),
    }));

  const todayKey = localDateKey(Date.now());
  const yesterdayKey = calendarDayOffset(todayKey, -1);
  const todayBucket = days.get(todayKey);
  const yesterdayBucket = days.get(yesterdayKey);

  return {
    generatedAt: Date.now(),
    budget: resolveBudget(settings, dayList, todayBucket?.total ?? 0, todayKey),
    totals: finalizeCounters(totals),
    cacheHitRate: cacheHit(totals),
    days: dayList,
    sessions: kept.sort(byTotalDesc),
    models: [...models.values()].map(finalizeModel).sort(byTotalDesc),
    sessionCount: kept.length,
    skipped,
    duplicates,
    retentionPersisted,
    legacyHistory: { days: Object.keys(legacy.days).length, through: legacy.until },
    // 只统计真正消失的会话：sessions 是去重后的会话 id 数，total 是这些
    // id 在所有日期上的用量之和（按 session-day 累加）。
    retainedDeleted: { sessions: deletedIds.size, total: retainedTotal },
    today: {
      date: todayKey,
      total: todayBucket?.total ?? 0,
      calls: todayBucket?.calls ?? 0,
      previous: yesterdayBucket?.total ?? 0,
    },
  };
}

function emptyCounters() {
  return { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, total: 0, calls: 0 };
}

function possibleLegacyDates(ms) {
  // v1 stored local day labels but no time zone. Account for every civil
  // date the same instant could have occupied (UTC-12 through UTC+14).
  const iso = time => new Date(time).toISOString().slice(0,10);
  return new Set([iso(ms - 12*3_600_000), iso(ms), iso(ms + 14*3_600_000)]);
}

/** V1 aggregation can finish before its atomic save's timestamp. Replay the
 * same live owner's ordered message prefix, matching every counter and model.
 * Only a later distinct receipt can be promoted; ambiguous history stays
 * opaque. No per-call records are ever synthesized for the frozen prefix. */
function provableLegacyTail(fold, legacy, orphanDates, sharedIds) {
  const id = String(fold.id), groups = new Map(), seen = new Set(), result = new Set();
  if (legacy.until === null) return result;
  for (const r of fold.records) {
    if (r.legacyTime == null || r.legacyTime > legacy.until || (fold.cut && r.start < fold.cut)) continue;
    const base = legacy.days[r.date]?.sessions;
    if (!base || !Object.hasOwn(base, id)) continue;
    if (r.messageId && seen.has(r.messageId)) continue; // original v1 message de-duplication
    if (r.messageId) seen.add(r.messageId);
    const group = groups.get(r.date) ?? [];
    group.push(r);
    groups.set(r.date, group);
  }
  const fields = Object.keys(emptyCounters());
  const equal = (a,b) => a && b && fields.every(k => a[k] === b[k]);
  for (const [date, group] of groups) {
    const entry = legacy.days[date].sessions[id], count = entry.counters?.calls;
    if (!Number.isSafeInteger(count) || count < 1 || group.length <= count) continue;
    if ((fold.seeded !== false && !fold.cut && orphanDates.has(date)) ||
        group.some((r,i) => !r.v1Aligned || !r.messageId ||
          (i > 0 && group[i-1].end >= r.start))) continue;
    const sum = emptyCounters(), models = new Map();
    for (const r of group.slice(0,count)) { addCounters(sum,r); addModelCounters(models,r.model,r); }
    if (!equal(sum,entry.counters) || models.size !== Object.keys(entry.models ?? {}).length ||
        [...models].some(([model,n]) => !equal(n,entry.models[model]))) continue;
    for (const r of group.slice(count)) {
      // Another owner in an opaque aggregate could already have accounted for
      // the same message. This must stay true even if its source vanished.
      if (!sharedIds.has(r.messageId) && ![...possibleLegacyDates(r.legacyTime)].some(d =>
          Object.keys(legacy.days[d]?.sessions ?? {}).some(owner => owner !== id || d !== date)))
        result.add(r.messageId);
    }
  }
  return result;
}

/** Non-reversible stable keys; the archive does not need message contents. */
function receiptKey(parts) {
  return createHash('sha256').update(JSON.stringify(parts)).digest('base64url');
}
function newBook() {
  return { version: LEDGER_VERSION, legacy: { until: null, days: {} }, lineage: {}, receipts: {} };
}
/** `<DSH_HOME>/storages/token-spend/ledger.json`, or the configured override. */
function ledgerFile(settings) {
  if (typeof settings.ledgerPath === 'string' && settings.ledgerPath.length > 0) return settings.ledgerPath;
  const home = process.env.DSH_HOME && process.env.DSH_HOME.length > 0
    ? process.env.DSH_HOME
    : path.join(os.homedir(), '.dsh');
  return path.join(home, 'storages', 'token-spend', 'ledger.json');
}

const ledgerFingerprints = new WeakMap();

/** Keep unknown/corrupt ledgers intact rather than replacing history with an empty file. */
async function loadLedger(settings) {
  let text;
  try { text = await fs.readFile(ledgerFile(settings), 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return newBook(); throw error; }
  const parsed = JSON.parse(text);
  const dict = o => o != null && typeof o === 'object' && !Array.isArray(o);
  if (parsed?.version === 1 && dict(parsed.days)) {
    // Leave the fingerprint unset so a v1 book is persisted once in the v2 format.
    return { ...newBook(), legacy: { until: Number.isFinite(parsed.updatedAt) ? parsed.updatedAt : Date.now(), days: parsed.days } };
  }
  if (parsed?.version !== LEDGER_VERSION || !dict(parsed.receipts) || !dict(parsed.lineage) || !dict(parsed.legacy?.days))
    throw new Error('Unsupported token ledger format; existing history was not overwritten');
  // Snapshot the serialized string so an unchanged book after restart is not rewritten.
  ledgerFingerprints.set(settings, JSON.stringify(parsed));
  return parsed;
}
async function saveLedger(settings, book) {
  const file = ledgerFile(settings);
  const json = JSON.stringify(book);
  if (ledgerFingerprints.get(settings) === json) return true;
  const temporary = `${file}.${process.pid}.tmp`;
  try {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(temporary, json, 'utf8');
    await fs.rename(temporary, file);
    ledgerFingerprints.set(settings, json);
    return true;
  } catch (error) {
    try { await fs.rm(temporary, { force: true }); } catch {}
    return false; // live statistics still work on a read-only home
  }
}

function addCounters(target, source) {
  target.input += source.input;
  target.output += source.output;
  target.cacheRead += source.cacheRead;
  target.cacheWrite += source.cacheWrite;
  target.reasoning += source.reasoning;
  target.total += source.total;
  target.calls += source.calls;
}

function addModelCounters(map, model, source) {
  const slot = map.get(model) ?? { model, ...emptyCounters() };
  addCounters(slot, source);
  map.set(model, slot);
}

function finalizeCounters(counters) {
  return {
    input: counters.input,
    output: counters.output,
    cacheRead: counters.cacheRead,
    cacheWrite: counters.cacheWrite,
    reasoning: counters.reasoning,
    total: counters.total,
    calls: counters.calls,
  };
}

/** A counter row that also carries its model id, for per-model breakdowns. */
function finalizeModel(counters) {
  return {
    model: typeof counters.model === 'string' && counters.model.length > 0 ? counters.model : 'unknown',
    ...finalizeCounters(counters),
  };
}

function byTotalDesc(a, b) {
  return b.total - a.total;
}

/**
 * Read one session and return its usage records, title and span. `undefined`
 * means the log could not be read; the caller only counts it as skipped.
 *
 * Records stay unaggregated so the global pass can drop duplicated calls before
 * deciding which session owns them.
 */
async function foldSession(ctx, snapshot) {
  const id = snapshot.header.id;
  let log;
  try {
    log = await withTimeout(readEvents(ctx, id), READ_TIMEOUT_MS);
  } catch {
    return undefined;
  }
  const events = log?.events;
  if (!Array.isArray(events)) return undefined;
  let cut = Number.isSafeInteger(log.cut) ? log.cut : 0;
  if (snapshot.header.isSeeded && !cut) {
    const marker = events.findLastIndex(e => e?.type === 'session/end-seed' && e.data?.inherited === true);
    if (marker >= 0) cut = marker;
  }

  const records = [];
  let title = null;
  let titleSeq = -1;

  let last = null;
  for (const [index, event] of events.entries()) {
    if (event?.type === 'session/title') {
      const text = event.data?.title;
      // Titles are re-folded: the highest seq wins, matching the log's own
      // latest-title semantics.
      if (typeof text === 'string' && text.length > 0 && Number(event.seq) >= titleSeq) {
        title = text;
        titleSeq = Number(event.seq);
      }
      continue;
    }
    const data = event?.data ?? {};
    if (event?.type === 'llm/retry-started') {
      if (last && last.turn === data.turn && last.step === data.step) last = null;
      continue;
    }
    if (event?.type !== 'assistant/message' && event?.type !== 'assistant/attempt') continue;
    const direct = event.type === 'assistant/message' && data.usage !== undefined;
    const usage = direct ? data.usage : lastStreamUsage(data.stream);
    if (!usage || !['inputTokens','outputTokens','cacheReadTokens','cacheWriteTokens','totalTokens']
      .some(k => Number.isFinite(usage[k]) && usage[k] >= 0)) continue;

    const input = num(usage.inputTokens);
    const output = num(usage.outputTokens);
    const cacheRead = num(usage.cacheReadTokens);
    const cacheWrite = num(usage.cacheWriteTokens);
    const reasoning = num(usage.reasoningTokens);
    // All-in, matching the provider's own totalTokens (verified equal on every
    // log that reports one). The fallback keeps providers without the field
    // consistent with the ones that have it.
    const reported = num(usage.totalTokens);
    const total = reported > 0 ? reported : input + output + cacheRead + cacheWrite;
    const source = data.message?.source ?? {};
    const model = typeof source.model === 'string' && source.model.length > 0 ? source.model : null;
    const time = Number.isFinite(event.time) ? event.time : Number(snapshot.header.createdAt ?? Date.now());

    const loc = Number.isSafeInteger(event.seq) ? event.seq : index;
    const sameSlot = Number.isSafeInteger(data.turn) && Number.isSafeInteger(data.step) &&
      last && last.turn === data.turn && last.step === data.step;
    const prior = sameSlot ? records[records.length - 1] : null;
    const rec = {
      start: prior?.start ?? loc,
      startedAt: prior?.startedAt ?? time,
      end: loc,
      legacyTime: prior?.legacyTime ?? (direct ? time : null),
      v1Aligned: direct && prior?.legacyTime == null,
      messageId: typeof data.message?.id === 'string' && data.message.id.length > 0 ? data.message.id : (prior?.messageId ?? null),
      time: prior?.time ?? time,
      date: localDateKey(prior?.time ?? time),
      model: model ?? prior?.model ?? 'unknown',
      input,
      output,
      cacheRead,
      cacheWrite,
      reasoning,
      total,
      calls: 1,
    };
    if (prior) records[records.length - 1] = rec;
    else records.push(rec);
    last = { turn: data.turn, step: data.step };
  }

  return {
    id,
    cut,
    parent: snapshot.header.parentSession ?? null,
    seeded: snapshot.header.isSeeded,
    title,
    cwd: snapshot.header.cwd ?? null,
    createdAt: snapshot.header.createdAt ?? null,
    records,
  };
}

/**
 * Read one session's raw events through a read handle: no replay validation,
 * because usage folding needs no derived surface. The handle is always closed.
 */
async function readEvents(ctx, id) {
  const handle = await ctx.sessionPersistence.open(id, 'read');
  try {
    const result = await handle.read();
    return { events: result?.events, cut: result?.inheritedEventCount ?? handle.inheritedEventCount };
  } catch {
    return undefined;
  } finally {
    try { await handle.close(); } catch {}
  }
}

/** Like lastAssistantStreamChunk: usage is never packed, so raw chunk records carry the final sample. */
function lastStreamUsage(stream) {
  if (!Array.isArray(stream)) return undefined;
  return stream.findLast(r => r?.type === 'chunk' && r.chunk?.type === 'usage')?.chunk.usage;
}

/**
 * Budget is a daily one: `used` is today's all-in usage, so the bar answers
 * "how much of a normal day have I spent". An explicit `budgetTokens` wins.
 *
 * The derived budget deliberately does NOT use the all-time peak: a peak × 1.25
 * denominator can never be reached again (today can never exceed the historical
 * maximum), so the bar would sit under 80% forever and quietly hide overspend.
 * Instead it targets a "busy but ordinary" day — the 90th percentile of the last
 * two weeks, today excluded — so roughly one day in ten reads above 100% and the
 * number stays meaningful as usage changes. Too little history falls back to the
 * old peak-based rule, which is only ever used for the first few days.
 */
function resolveBudget(settings, days, usedToday, todayKey) {
  const configured = Number(settings.budgetTokens);
  if (Number.isFinite(configured) && configured > 0) {
    return { tokens: configured, source: 'config', used: usedToday };
  }
  // Today is incomplete and would otherwise define its own denominator.
  const start = calendarDayOffset(todayKey, -14);
  const history = days.filter(day => day.date >= start && day.date < todayKey && day.total > 0);
  if (history.length === 0) return { tokens: 0, source: 'auto', used: usedToday };
  const recent = history.slice(-14).map((day) => day.total).sort((a, b) => a - b);
  const peak = recent[recent.length - 1];
  const target = recent.length >= 3
    ? recent[Math.min(recent.length - 1, Math.floor(recent.length * 0.9))]
    : peak * 1.25;
  const magnitude = 10 ** Math.max(0, Math.floor(Math.log10(target)) - 1);
  let tokens = Math.ceil(target / magnitude) * magnitude;
  // A budget at or below every observed day would read as permanent overspend.
  if (tokens <= 0) tokens = magnitude;
  return { tokens, source: 'auto', used: usedToday };
}

/** Date-only UTC arithmetic deliberately ignores local DST gaps and overlaps. */
function calendarDayOffset(key, count) {
  const date = new Date(key + 'T12:00:00Z');
  date.setUTCDate(date.getUTCDate() + count);
  return date.toISOString().slice(0, 10);
}

/** Share of prompt tokens served from cache. Cache writes are prompt tokens too. */
function cacheHit(counters) {
  const prompt = counters.cacheRead + counters.input + counters.cacheWrite;
  return prompt > 0 ? counters.cacheRead / prompt : 0;
}

function num(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : 0;
}

/** Local calendar day (`YYYY-MM-DD`) — the page groups by the user's own day. */
function localDateKey(time) {
  const date = new Date(time);
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

async function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((resolve) => {
    timer = setTimeout(() => resolve(undefined), ms);
  });
  try {
    return await Promise.race([promise, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

function sendJson(response, status, payload) {
  response.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
  });
  response.end(JSON.stringify(payload));
}

function errorMessage(error) {
  return error instanceof Error ? error.message : String(error);
}
