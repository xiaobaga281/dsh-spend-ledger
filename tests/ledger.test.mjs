/** Ledger write-skip fingerprints and v1 migration; isolated synthetic persistence only. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { apply } from '../index.js';

const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'spend-ledger-write-test-'));
const t = new Date(2026, 5, 17, 12).getTime();
const day = '2026-06-17';
let checks = 0;
function eq(a, b, msg) { assert.deepEqual(a, b, msg); checks++; }

function message(seq, id, n) {
  return {
    type: 'assistant/message',
    seq,
    time: t + seq,
    data: { turn: 1, step: seq, usage: { inputTokens: n, outputTokens: 0 }, message: { id, source: { model: 'model-a' } } },
  };
}
const session = (id, events) => ({ id, events, revision: 1 });

let activeClose;
async function mountOnce(dir, rows) {
  activeClose?.();
  activeClose = undefined;
  let dispose;
  let handler;
  const ctx = {
    inject(_services, f) { f(this); },
    effect(f) { dispose = f(); },
    webServer: { register(spec) { handler = spec.handler; return () => {}; } },
    sessionPersistence: {
      async list() {
        return rows.map(s => ({ header: { id: s.id, createdAt: t, isSeeded: false }, revision: s.revision }));
      },
      async open(id) {
        const row = rows.find(s => s.id === id);
        return {
          inheritedEventCount: 0,
          async read() { return { events: row.events }; },
          async close() {},
        };
      },
    },
  };
  // Fresh config object per mount => fresh settings identity, same as a process restart.
  const config = {
    ledgerPath: path.join(dir, 'book.json'),
    foldCachePath: path.join(dir, 'fold.json'),
    warmupIntervalMs: 60_000,
  };
  apply(ctx, config);
  activeClose = dispose;
  let result;
  await handler({ method: 'GET', url: '/token-spend/summary?refresh=1' }, {
    writeHead(status) { assert.equal(status, 200); },
    end(body) { result = JSON.parse(body); },
  });
  return result;
}

try {
  // 1. Unchanged ledger after a simulated restart is not rewritten to disk.
  const idemDir = path.join(temp, 'idem');
  const rows1 = [session('s1', [message(0, 'm1', 100)])];
  const first = await mountOnce(idemDir, rows1);
  eq(first.totals.total, 100, 'initial collect records usage');
  const file = path.join(idemDir, 'book.json');
  // A legal trailing-whitespace sentinel survives only if no write happens.
  const initialText = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, initialText + '\n  ', 'utf8');

  const second = await mountOnce(idemDir, rows1);
  eq(second.totals.total, 100, 'second mount keeps same usage');
  eq(second.retentionPersisted, true, 'unchanged ledger still reports persisted');
  const afterSkip = await fs.readFile(file, 'utf8');
  eq(afterSkip.endsWith('\n  '), true, 'unchanged ledger is not rewritten after restart');

  // 2. New receipts after restart still write the ledger normally.
  const rows2 = [...rows1, session('s2', [message(1, 'm2', 50)])];
  const third = await mountOnce(idemDir, rows2);
  eq(third.totals.total, 150, 'new session usage is merged');
  const afterWrite = await fs.readFile(file, 'utf8');
  eq(afterWrite.endsWith('\n  '), false, 'changed ledger is written to disk');
  eq(JSON.parse(afterWrite).version, 2, 'written ledger stays v2');

  // 3. A v1 book is still migrated and persisted on its first pass.
  const v1Dir = path.join(temp, 'v1-migrate');
  await fs.mkdir(v1Dir, { recursive: true });
  const oldCounts = { input: 100, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, total: 100, calls: 1 };
  const oldDays = { [day]: { sessions: { parent: { counters: oldCounts, models: { 'model-a': oldCounts } } } } };
  const v1File = path.join(v1Dir, 'book.json');
  await fs.writeFile(v1File, JSON.stringify({ version: 1, updatedAt: t, days: oldDays }) + '\n  ', 'utf8');
  const migrated = await mountOnce(v1Dir, []);
  eq(migrated.totals.total, 100, 'v1 history retained during migration');
  const migratedRaw = await fs.readFile(v1File, 'utf8');
  eq(migratedRaw.endsWith('\n  '), false, 'v1 book is written once even though empty receipts match');
  const migratedBook = JSON.parse(migratedRaw);
  eq(migratedBook.version, 2, 'v1 book upgraded to v2 on disk');
  eq(migratedBook.legacy.until, t, 'v1 cutoff preserved');

  console.log(`ledger.test: ${checks} checks passed`);
} finally {
  activeClose?.();
  await fs.rm(temp, { recursive: true, force: true });
}
