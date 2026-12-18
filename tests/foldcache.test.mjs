/**
 * 折叠缓存的读写回归：存进去的 fold 要能按 revision 取出来，revision 变了
 * 就取不到，会话删了条目要消失。fs 走系统临时目录，跑完即清。
 *
 *   node tests/foldcache.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, '..', 'index.js'), 'utf8');

const START = 'const MINUTE_MS = 60_000;';
const END = 'async function readAggregate(';
const start = source.indexOf(START);
const end = source.indexOf(END);
if (start < 0 || end <= start) throw new Error('fold-cache block markers not found in index.js');

const block = source.slice(start, end);
const factory = new Function('fs', 'os', 'path', 'FOLD_CACHE_VERSION', `${block}
return { createFoldCache, foldCacheFile };`);
const api = factory(fs, os, path, 1);

const home = await fs.mkdtemp(path.join(os.tmpdir(), 'ts-foldcache-'));
let checks = 0;
const ok = (a, e, m) => { assert.deepEqual(a, e, m); checks += 1; };

try {
  const settings = { foldCachePath: path.join(home, 'nested', 'fold-cache.json') };
  ok(api.foldCacheFile(settings), settings.foldCachePath, '显式路径优先');

  const cache = api.createFoldCache(settings);
  const fold = { id: 's1', title: 'T', cwd: null, createdAt: 1, records: [{ messageId: 'm1', time: 1, date: '2026-11-22', model: 'm', input: 1, output: 2, cacheRead: 0, cacheWrite: 0, reasoning: 0, total: 3, calls: 1 }] };

  ok(await cache.get('s1', 'r1'), undefined, '空缓存取不到');
  await cache.put('s1', 'r1', fold);
  await cache.flush();
  ok(await cache.get('s1', 'r1'), fold, '同一 revision 能取出');
  ok(await cache.get('s1', 'r2'), undefined, 'revision 变了取不到');

  // 落盘 + 新实例重读（模拟重启后的首次打开）
  const cache2 = api.createFoldCache(settings);
  ok(await cache2.get('s1', 'r1'), fold, '重启后从盘上恢复');
  ok(await cache2.get('s2', 'r1'), undefined, '没有的会话仍然没有');

  // 删除 + 再落盘
  await cache2.put('s1', undefined, undefined);
  await cache2.flush();
  const cache3 = api.createFoldCache(settings);
  ok(await cache3.get('s1', 'r1'), undefined, '删除已落盘');

  // 损坏文件按"无缓存"处理
  await fs.writeFile(settings.foldCachePath, '{broken', 'utf8');
  const cache4 = api.createFoldCache(settings);
  ok(await cache4.get('s1', 'r1'), undefined, '坏文件不炸，按无缓存处理');

  // 幽灵条目清理：磁盘上有 s1/s2，live 只有 s1，prune 后 s2 必须消失并落盘
  const cache5 = api.createFoldCache(settings);
  await cache5.put('s1', 'r1', fold);
  await cache5.put('s2', 'r1', fold);
  await cache5.flush();
  const cache6 = api.createFoldCache(settings);
  await cache6.prune(new Set(['s1']));
  await cache6.flush();
  ok(await cache6.get('s1', 'r1'), fold, 'prune 保留 live 会话');
  ok(await cache6.get('s2', 'r1'), undefined, 'prune 删掉已消失会话');
  const cache7 = api.createFoldCache(settings);
  ok(await cache7.get('s2', 'r1'), undefined, 'prune 结果已落盘');
} finally {
  await fs.rm(home, { recursive: true, force: true }).catch(() => {});
}

console.log(`foldcache.test: ${checks} checks passed`);
