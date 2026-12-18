/**
 * 峰谷与金额的纯函数回归。
 *
 * 这些函数活在 Web 半（client.js）的工厂闭包里，浏览器里没有模块导出，所以这里
 * 从源码里切出"纯函数段"再执行——不复制实现，测的就是随包发布的那一份。
 *
 *   node tests/pricing.test.mjs
 *
 * 断言全部是官方口径的边界：北京时间 09:00 / 12:00 / 14:00 / 18:00、周末、
 * 中国法定节假日（含 2026 春节与国庆），以及金额的截断/四舍五入/不足一分。
 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const source = fs.readFileSync(path.join(here, '..', 'client.js'), 'utf8');

const START = 'const PRICING = {';
// 切到浮窗层之前：纯函数都在这一段，createTipLayer 之后的组件会用到 React/DOM。
const END = 'function createTipLayer() {';
const start = source.indexOf(START);
const end = source.indexOf(END);
if (start < 0 || end <= start) throw new Error('pricing block markers not found in client.js');

const block = source.slice(start, end);
const harness = `${block}
return { PRICING, peakState, peakKindAt, peakHoursOf, peakSpans48, peakLineSegments, fmtSpan, startOfBeijingDay, formatMoney, walletText, shortModel, displayModelName, placeTip, hourCells };`;

// 纯函数段不用 React；组件里的 hook 也不会被调用。
const factory = new Function('React', harness);
const api = factory({ useState: () => [0, () => {}], useEffect: () => {}, useMemo: (fn) => fn() });

const at = (iso) => Date.parse(iso);
const iso = (ms) => (ms === null ? null : new Date(ms).toISOString());
// 只要拼接形状对得上，字典里的整句由 locale 负责；这里给最小的两份。
const dict = { dayTomorrow: '明天', weekday1: '周一' };
const label = (key) => dict[key] ?? key;

let checks = 0;
function ok(actual, expected, message) {
  assert.deepEqual(actual, expected, message);
  checks += 1;
}

/* ---------------- 峰谷：工作日边界（2026-11-23 周一） ---------------- */
const monday = (hhmm) => at(`2026-11-23T${hhmm}:00Z`); // 北京时间 +8
let state = api.peakState(monday('00:30')); // 08:30 北京
ok(state.kind, 'off', '周一 08:30 应为低谷');
ok(iso(state.until), iso(monday('01:00')), '周一 08:30 的下一次切换是 09:00 北京');
ok(api.peakState(monday('01:00')).kind, 'peak', '周一 09:00 应为高峰');
ok(api.peakState(monday('03:59')).kind, 'peak', '周一 11:59 仍为高峰');
ok(iso(api.peakState(monday('03:59')).until), iso(monday('04:00')), '周一 11:59 的下一次切换是 12:00');
ok(api.peakState(monday('04:00')).kind, 'off', '周一 12:00 应为低谷（午间）');
ok(iso(api.peakState(monday('04:00')).until), iso(monday('06:00')), '周一 12:00 的下一次切换是 14:00');
ok(api.peakState(monday('06:00')).kind, 'peak', '周一 14:00 应为高峰');
ok(api.peakState(monday('09:59')).kind, 'peak', '周一 17:59 仍为高峰');
ok(api.peakState(monday('10:00')).kind, 'off', '周一 18:00 应为低谷');
ok(iso(api.peakState(monday('10:00')).until), iso(at('2026-11-24T01:00:00Z')), '周一 18:00 的下一次切换是周二 09:00');

/* ---------------- 峰谷：周末 ---------------- */
state = api.peakState(at('2026-11-21T14:11:00Z')); // 周六 22:11 北京
ok(state.kind, 'off', '周六夜晚应为低谷');
ok(state.reason, 'weekend', '周六的原因应是周末');
ok(iso(state.until), iso(at('2026-11-23T01:00:00Z')), '周六的下一次切换是周一 09:00');

/* ---------------- 峰谷：法定节假日 ---------------- */
state = api.peakState(at('2026-10-01T02:00:00Z')); // 国庆 周四 10:00 北京
ok(state.kind, 'off', '国庆期间应为低谷');
ok(state.reason, 'holiday', '国庆的原因应是节假日');
ok(iso(state.until), iso(at('2026-10-08T01:00:00Z')), '国庆的下一次切换是 10-08 09:00');
state = api.peakState(at('2026-02-17T02:00:00Z')); // 春节 周二 10:00 北京
ok(state.kind, 'off', '春节期间应为低谷');
ok(state.reason, 'holiday', '春节的原因应是节假日');
ok(iso(state.until), iso(at('2026-02-24T01:00:00Z')), '春节的下一次切换是 02-24 09:00');

/* ---------------- 峰谷：年份覆盖 ---------------- */
ok(api.peakState(at('2026-11-21T14:11:00Z')).coverageYear, 2026, '2026 应被节假日表覆盖');
ok(api.peakState(at('2027-03-01T02:00:00Z')).coverageYear, null, '2027 未覆盖，应显式报 null');

/* ---------------- 峰谷条：当天哪些小时是高峰 ---------------- */
const hours = (ms) => [...api.peakHoursOf(ms)].sort((a, b) => a - b);
ok(hours(monday('00:30')), [9, 10, 11, 14, 15, 16, 17], '工作日峰时是 09–12 与 14–18');
ok(hours(at('2026-11-21T02:00:00Z')), [], '周末整天没有峰时');
ok(hours(at('2026-10-01T02:00:00Z')), [], '法定节假日整天没有峰时');

/* ---------------- 48 小时峰谷条：连续段按真实钟点落边 ---------------- */
const spansAt = (ms) => api.peakSpans48(ms);
// 周六 22:11 北京 → 今天（周六）与明天（周日）都是周末，两天都没有峰段
ok(spansAt(at('2026-11-21T14:11:00Z')), [], '周末的 48 小时条没有峰段');
// 周日 22:11 → 今天周末无峰段；明天（周一）09–12、14–18 两段，单位小时、0 = 今天 00:00
ok(spansAt(at('2026-11-22T14:11:00Z')), [
  { from: 24 + 9, to: 24 + 12 },
  { from: 24 + 14, to: 24 + 18 },
], '周日的 48 小时条只剩明天的两个峰段');
// 周一 10:00 → 今天两段 + 明天两段
ok(spansAt(monday('02:00')), [
  { from: 9, to: 12 },
  { from: 14, to: 18 },
  { from: 24 + 9, to: 24 + 12 },
  { from: 24 + 14, to: 24 + 18 },
], '工作日的 48 小时条有四段');
// 段边界落在整点上：09:00 与 12:00 的边界要精确
ok(api.startOfBeijingDay(monday('02:00')), at('2026-11-23T00:00:00+08:00'), '北京日零点 = 当日 00:00 +08:00');

/* ---------------- 时间条：24 个格子，高峰红、其余绿 ---------------- */
// 周一：0-8 绿、9-11 红、12-13 绿、14-17 红、18-23 绿
const kinds = (ms) => api.hourCells(ms).map((cell) => cell.kind);
ok(kinds(monday('02:00')), [
  ...Array(9).fill('off'),
  ...Array(3).fill('peak'),
  ...Array(2).fill('off'),
  ...Array(4).fill('peak'),
  ...Array(6).fill('off'),
], '工作日：09–11 与 14–17 这 7 个小时是红格');
ok(kinds(at('2026-11-21T02:00:00Z')), Array(24).fill('off'), '周末：24 格全绿');
ok(kinds(at('2026-10-01T02:00:00Z')), Array(24).fill('off'), '国庆：24 格全绿');
// 结构不变量：永远 24 格、小时编号 0..23 连续
for (const sample of [monday('02:00'), at('2026-11-21T02:00:00Z'), at('2026-10-01T02:00:00Z')]) {
  const cells = api.hourCells(sample);
  ok(cells.length, 24, '永远 24 个格子');
  ok(cells.map((c) => c.hour), Array.from({ length: 24 }, (_, i) => i), '小时编号 0..23 连续');
  for (const cell of cells) ok(cell.kind === 'peak' || cell.kind === 'off', true, '每格非 peak 即 off');
}

/* ---------------- 剩余时长与一行文案 ---------------- */
const units = {
  unitMinute: '分钟', unitHour: '小时', unitDay: '天',
  peakUntilPeak: '预计 {span}后转高峰', peakUntilOff: '预计 {span}后转低谷',
  peakWeekendOff: '周末', peakHolidayOff: '节假日', peakWindowsHint: '高峰 09:00–12:00、14:00–18:00',
};
const unit = (key) => units[key] ?? key;
ok(api.fmtSpan(35 * 60_000, unit), '35 分钟', '一小时以内报分钟');
ok(api.fmtSpan(2 * 3600_000 + 10 * 60_000, unit), '2 小时', '一天以内报整小时');
ok(api.fmtSpan(34 * 3600_000, unit), '1 天 10 小时', '超过一天报天 + 小时');
ok(api.fmtSpan(24 * 3600_000, unit), '1 天', '整日报天');

// 峰谷一行是分段返回的（只有时长那段走翻页动效），拼起来才是完整文字。
const lineText = (state, now) => api.peakLineSegments(state, now, unit).map((part) => part.text).join('');
const satNow = at('2026-11-21T14:11:00Z');
ok(lineText(api.peakState(satNow), satNow), '周末 · 预计 1 天 10 小时后转高峰', '周末给剩余时长，不给钟点');
const lowNow = monday('00:30');
ok(lineText(api.peakState(lowNow), lowNow), '预计 30 分钟后转高峰', '工作日低谷给分钟');
const peakNow = monday('02:00');
ok(lineText(api.peakState(peakNow), peakNow), '预计 2 小时后转低谷', '高峰给距低谷的时长');

// 只有时长那一段标 flip：整句翻页会把「预计」也翻掉。
const lowSegments = api.peakLineSegments(api.peakState(lowNow), lowNow, unit);
ok(lowSegments.filter((part) => part.flip === true).length, 1, '只有一段标了翻页');
ok(lowSegments.find((part) => part.flip === true).text, '30 分钟', '翻页的是时长本身');
ok(lowSegments[0].text, '预计 ', '前缀文字不动');
ok(api.peakLineSegments(api.peakState(satNow), satNow, unit)[0].text, '周末 · 预计 ', '周末原因并进前缀');

/* ---------------- 金额 ---------------- */
ok(api.formatMoney('0', 'CNY'), '¥0.00', '零');
ok(api.formatMoney('0.000', 'CNY'), '¥0.00', '零（多位小数）');
ok(api.formatMoney('0.004', 'CNY'), '<¥0.01', '不足一分');
ok(api.formatMoney('12.345', 'CNY'), '¥12.34', '正数向零截断');
ok(api.formatMoney('1234.5', 'CNY'), '¥1,234.50', '千分位与补齐');
ok(api.formatMoney('1234567.891', 'CNY'), '¥1,234,567.89', '大额千分位');
ok(api.formatMoney('-0.004', 'CNY'), '-¥0.01', '负数不足一分');
ok(api.formatMoney('-12.345', 'CNY'), '-¥12.35', '负数四舍五入到分');
ok(api.formatMoney('9.9', 'USD'), '$9.90', '美元符号');
ok(api.formatMoney('abc', 'CNY'), 'abc', '无法解析时原样返回');
ok(api.formatMoney('', 'CNY'), '¥0.00', '空串按零处理');
ok(
  api.walletText([{ currency: 'CNY', balance: '12.3' }, { currency: 'USD', balance: '4' }]),
  '¥12.30 $4.00',
  '多币种并列',
);

/* ---------------- 官方价格 ---------------- */
const flash = api.PRICING.models[0];
ok([flash.peak.hit, flash.offPeak.hit, flash.peak.miss, flash.offPeak.miss, flash.peak.out, flash.offPeak.out],
  [0.04, 0.02, 2, 1, 8, 4], 'flash 官方价（元/百万 tokens）');
const pro = api.PRICING.models[1];
ok([pro.peak.hit, pro.offPeak.hit, pro.peak.miss, pro.offPeak.miss, pro.peak.out, pro.offPeak.out],
  [0.3, 0.15, 9, 4.5, 27, 13.5], 'v4-pro 官方价（元/百万 tokens）');
for (const model of api.PRICING.models) {
  ok(model.offPeak.hit * 2, model.peak.hit, `${model.id}: 低谷价是高峰的一半`);
  ok(model.offPeak.miss * 2, model.peak.miss, `${model.id}: 低谷价是高峰的一半（未命中）`);
  ok(model.offPeak.out * 2, model.peak.out, `${model.id}: 低谷价是高峰的一半（输出）`);
}
/* ---------------- 浮窗落点：不被边界截断 ---------------- */
const viewport = { width: 1000, height: 800 };
const box = { width: 200, height: 60 };
const M = 8;
const G = 6;
const place = (rect) => api.placeTip(rect, box, viewport, M, G);

// 中间：贴在下方
let spot = place({ left: 400, top: 300, width: 80, height: 20, bottom: 320, right: 480 });
ok(spot, { left: 340, top: 326 }, '居中目标：贴下方、水平居中');

// 靠近下边界：翻到上方，绝不越过 800
spot = place({ left: 400, top: 760, width: 80, height: 20, bottom: 780, right: 480 });
ok(spot.top + box.height <= viewport.height, true, '靠近下边界时整块仍在可视区内');
ok(spot.top < 760, true, '靠近下边界时翻到上方');

// 上下都放不下：夹进可视区，仍不越界（调用方会先把高度封顶到 784，
// 这里故意给 790 来逼出夹取分支本身的行为）
const tall = { width: 200, height: 790 };
const cramped = api.placeTip({ left: 400, top: 50, width: 80, height: 20, bottom: 70, right: 480 }, tall, viewport, M, G);
ok(cramped.top, M, '上下都放不下时贴上边距');
ok(cramped.top + tall.height <= viewport.height, true, '夹取后仍不越过下边界');

// 左/右边缘：水平夹进可视区
spot = place({ left: 0, top: 300, width: 40, height: 20, bottom: 320, right: 40 });
ok(spot.left, M, '贴左边时夹到左边距');
spot = place({ left: 980, top: 300, width: 20, height: 20, bottom: 320, right: 1000 });
ok(spot.left + box.width <= viewport.width - M, true, '贴右边时整块仍在可视区内');

/* ---------------- 模型短名与价格字段 ---------------- */
ok(api.PRICING.models[0].offPeak.miss, 1, 'flash 低谷·未命中');
ok(api.PRICING.models[1].peak.out, 27, 'pro 高峰·输出');
ok(api.shortModel('deepseek-v4-pro'), 'pro', 'pro 的短名不带版本号');
ok(api.shortModel('deepseek-v4-flash'), 'flash', '旧名与现名同一条短名');
ok(api.shortModel('other-provider/model'), 'other-provider/model', '非官方模型原样保留');

/* ---------------- 模型展示名归一化 ---------------- */
// 同一模型的不同写法要归到同一个名字，否则界面上会拆成好几行。
ok(api.displayModelName('deepseek-v4.1-flash'), 'v4.1-flash', '去 deepseek- 前缀');
ok(api.displayModelName('deepseek/deepseek-v4.1-flash-1214-free'), 'v4.1-flash-1214', '去 provider 前缀与 -free');
ok(api.displayModelName('deepseek-v4.1-flash-1214'), 'v4.1-flash-1214', '与带前缀写法同名');
ok(api.displayModelName('deepseek-flash'), 'flash', '不带版本号的短名');
ok(api.displayModelName('hy4flash-free'), 'hy4flash', '只去掉 -free 后缀');
// 末尾的四位日期是不同快照，不能被抹掉，否则两个真实模型会被并成一行。
ok(api.displayModelName('deepseek/deepseek-v4.1-flash-1017-free'), 'v4.1-flash-1017', '1017 快照保留');
ok(api.displayModelName('deepseek-v4.1-flash-1214') === api.displayModelName('deepseek/deepseek-v4.1-flash-1017-free'), false, '1017 与 1214 不会被合并');
ok(api.displayModelName('GLM-5.3-Flash'), 'GLM-5.3-Flash', '非 deepseek 模型原样保留');
ok(api.displayModelName(''), '', '空串返回空串');
ok(api.displayModelName(null), '', '非字符串返回空串');

console.log(`pricing.test: ${checks} checks passed`);
