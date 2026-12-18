/**
 * 日预算推算的回归：预算分母不能由「历史最忙一天 ×1.25」定义，否则今天永远
 * 追不上历史峰值、百分比长期停在 80% 以下，超支看不出来。这里从源码切出
 * `resolveBudget` 直接跑，不复制实现。
 *
 *   node tests/budget.test.mjs
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.join(here, '..', 'index.js'), 'utf8');

const START = 'function resolveBudget(';
const END = '/** Share of prompt tokens served from cache.';
const start = source.indexOf(START);
const end = source.indexOf(END);
if (start < 0 || end <= start) throw new Error('resolveBudget markers not found in index.js');

const factory = new Function(`${source.slice(start, end)}
return { resolveBudget };`);
const { resolveBudget } = factory();

let checks = 0;
const ok = (actual, expected, message) => {
  assert.deepEqual(actual, expected, message);
  checks += 1;
};

const day = (date, total) => ({ date, total });

/* ---------------- 配置优先 ---------------- */
ok(
  resolveBudget({ budgetTokens: 5_000_000 }, [day('2026-12-16', 900_000_000)], 1, '2026-12-17'),
  { tokens: 5_000_000, source: 'config', used: 1 },
  '显式配置永远优先',
);

/* ---------------- 没有历史 ---------------- */
ok(
  resolveBudget({ budgetTokens: 0 }, [], 42, '2026-12-17').tokens,
  0,
  '完全没有历史时不给预算',
);
ok(
  resolveBudget({ budgetTokens: 0 }, [day('2026-12-17', 42)], 42, '2026-12-17').tokens,
  0,
  '只有今天有量时不给预算（今天不能定义自己的分母）',
);
ok(
  resolveBudget({ budgetTokens: 0 }, [day('2026-12-16', 0)], 0, '2026-12-17').tokens,
  0,
  '零用量日不算历史',
);

/* ---------------- 峰值不再决定分母 ---------------- */
// 远古最忙一天 1.4B，最近 14 天都在 300M 上下；旧算法会给出 1.9B（今天 28%），
// 新算法按最近 14 天的 p90 取整，今天的占比应该落在有意义的区间。
const days = [day('2026-10-27', 1_444_034_943)];
for (let i = 1; i <= 20; i += 1) days.push(day(`2026-11-${String(i).padStart(2, '0')}`, 300_000_000 + i * 1_000_000));
for (let i = 1; i <= 14; i += 1) days.push(day(`2026-12-${String(i).padStart(2, '0')}`, 300_000_000 + i * 5_000_000));
const today = day('2026-12-17', 526_923_497);
const auto = resolveBudget({ budgetTokens: 0 }, days.concat(today), today.total, '2026-12-17');
ok(auto.source, 'auto', '未配置时走推算');
ok(auto.used, today.total, 'used 是今天的用量');
ok(auto.tokens > 0, true, '推算结果应为正数');
ok(auto.tokens <= 1_444_034_943 * 1.25, true, '远古峰值不再把分母推到 1.8B 以上');
ok(auto.tokens >= 300_000_000, true, '分母不低于最近的真实日用量量级');
const share = today.total / auto.tokens;
ok(share > 0.2 && share < 2, true, '今天的占比落在可读区间，不是恒定的个位数');

/* ---------------- 历史不足 3 天时退回峰值 ×1.25 ---------------- */
ok(
  resolveBudget({ budgetTokens: 0 }, [day('2026-12-16', 400_000_000)], 1, '2026-12-17').tokens,
  500_000_000,
  '只有 1 天历史时按峰值 ×1.25 向上取整',
);

/* ---------------- 分母永不为 0 ---------------- */
ok(
  resolveBudget({ budgetTokens: 0 }, [day('2026-12-16', 1)], 1, '2026-12-17').tokens > 0,
  true,
  '极小历史也要给出正的分母',
);

/* ---------------- 今天的用量不参与自身分母 ---------------- */
const withoutToday = resolveBudget({ budgetTokens: 0 }, days, 0, '2026-12-17');
ok(
  resolveBudget({ budgetTokens: 0 }, days.concat(today), today.total, '2026-12-17').tokens,
  withoutToday.tokens,
  '今天有多少量都不改变预算本身',
);

console.log(`budget.test: ${checks} checks passed`);
