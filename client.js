window.__ModuleLoader__.load({
  id: 'dsh-spend-ledger',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const PLUGIN_ID = 'dsh-spend-ledger';
    const NS = 'dsh-spend-ledger';

    const dicts = {
      zh: {
        nav: '花费',
        title: '花费',
        totalAllIn: '总处理量',
        totalAllInHint: '输入 + 缓存读取 + 缓存写入 + 输出',
        today: '今日用量',
        vsYesterday: '较昨日',
        yesterdayNone: '昨日无记录',
        composition: '用量构成',
        share: '占比',
        trend: '最近 14 天',
        merged: '已按消息 ID 合并 {n} 条重复记录',
        retained: '含已删除会话 {n} 个 · 已保留 {tokens}',
        dayRetained: '其中已删除会话 {n} 个 · {tokens}',
        tokens: 'tokens',
        heatmap: '每日用量热力图',
        heatmapHint: '点击色块查看当天明细',
        legendLow: '低',
        legendMid: '中',
        legendHigh: '高',
        legendPeak: '峰值',
        avg7: '7 日平均',
        peakDay: '峰值日',
        cacheHit: '缓存命中率',
        noSelection: '选择一个日期查看明细',
        inputTokens: '输入',
        outputTokens: '输出',
        cacheRead: '缓存读取',
        cacheWrite: '缓存写入',
        reasoning: '推理',
        calls: '请求数',
        daySessions: '当天会话',
        models: '模型分布',
        session: '会话',
        dayTotal: '当天',
        model: '模型',
        empty: '还没有可统计的用量记录，开始一次对话即可。',
        loading: '正在统计本机的会话日志…',
        loadFailed: '加载失败：',
        refresh: '刷新',
        sessions: '{n} 个会话',
        skipped: '（{n} 个会话日志无法读取，已跳过）',
        lastUpdated: '更新于 {time}',
        revalidating: '显示的是缓存，后台更新中…（更新于 {time}）',
        noUsageThatDay: '当天没有用量记录',
        weekdayMon: '一',
        weekdayWed: '三',
        weekdayFri: '五',
        prevDay: '前一天',
        nextDay: '后一天',
        latestDay: '最近一天',
        balanceTitle: '余额与峰谷',
        bonusBalance: '赠金',
        balanceLoading: '加载中…',
        balanceSignedOut: '登录后显示余额',
        balanceUnavailable: '前往开放平台查看',
        balanceStale: '余额可能不是最新',
        peak: '高峰',
        offPeak: '低谷',
        peakShort: '峰',
        offPeakShort: '谷',
        peakDiscount: '低谷 50%',
        peakUntilPeak: '预计 {span}后转高峰',
        peakUntilOff: '预计 {span}后转低谷',
        unitMinute: '分钟',
        unitHour: '小时',
        unitDay: '天',
        peakWeekendOff: '周末',
        peakHolidayOff: '节假日',
        peakStripHead: '峰谷 · 北京时间 · 今天 00:00–24:00',
        peakNowLabel: '现在',
        peakWindowsLabel: '高峰',
        peakNextLabel: '下一次切换',
        lowBalanceTitle: '余额偏低',
        lowBalanceBody: '当前 {balance}，低于设定的 {threshold}。',
        lowBalanceTopUp: '充值',
        lowBalanceDismiss: '知道了',
        lowSettingsTitle: '低余额提醒与充值',
        lowThresholdLabel: '最低余额',
        lowThresholdHint: '余额低于此值时提醒；0 关闭',
        lowThresholdOff: '关闭',
        lowSettingsNote: '提醒条上的「充值」打开官方充值页。',
        lowSilenced: '已按当前阈值静默',
        lowResume: '重新提醒',
        peakNoneToday: '今天无高峰',
        peakEachWindow: '09:00–12:00、14:00–18:00',
        peakOffRule: '低谷价为高峰的一半',
        peakWindowsHint: '高峰 09:00–12:00、14:00–18:00',
        priceTitle: '官方价格',
        priceUnit: '元 / 百万 tokens',
        priceModel: '模型',
        priceHit: '输入·命中',
        priceMiss: '输入·未命中',
        priceOutput: '输出',
        priceSource: '官方价 {date}',
        holidayUncovered: '节假日表未覆盖当前年份',
        accountTitle: '账户',
        dailyBudget: '日预算',
        budgetUsed: '已用 {pct}',
        trendAvg: '日均 {tokens}',
        metricTotal: '总用量',
        metricOutput: '输出',
        metricCache: '缓存',
        metricCalls: '请求',
        settingsTip: '查看官方价格与低余额提醒',
        lowAlertOn: '低于 ¥{n} 提醒',
        lowAlertOff: '未开启',
        peakPeriodLabel: '当前时段',
        refreshingShort: '后台更新中…',
        todayCallsCount: '今日 {n} 次请求',
        priceHitShort: '命中',
        priceMissShort: '未命中',
        peakWindowShort: '09–12 / 14–18 高峰',
        todayUsedShort: '今日已用 {tokens}',
      },
      en: {
        nav: 'Spend',
        title: 'Spend',
        totalAllIn: 'Total processed',
        totalAllInHint: 'input + cache read + cache write + output',
        today: 'Today',
        vsYesterday: 'vs yesterday',
        yesterdayNone: 'nothing yesterday',
        composition: 'Composition',
        share: 'share',
        trend: 'Last 14 days',
        merged: '{n} duplicate records merged by message id',
        retained: 'includes {n} deleted sessions · {tokens} retained',
        dayRetained: '{n} deleted sessions · {tokens}',
        tokens: 'tokens',
        heatmap: 'Daily usage heatmap',
        heatmapHint: 'Click a cell for its detail',
        legendLow: 'Low',
        legendMid: 'Mid',
        legendHigh: 'High',
        legendPeak: 'Peak',
        avg7: '7-day average',
        peakDay: 'Peak day',
        cacheHit: 'Cache hit rate',
        noSelection: 'Pick a date to inspect it',
        inputTokens: 'Input',
        outputTokens: 'Output',
        cacheRead: 'Cache read',
        cacheWrite: 'Cache write',
        reasoning: 'Reasoning',
        calls: 'Requests',
        daySessions: 'Sessions that day',
        models: 'By model',
        session: 'Session',
        dayTotal: 'That day',
        model: 'Model',
        empty: 'No usage recorded yet — start a conversation first.',
        loading: 'Folding local session logs…',
        loadFailed: 'Failed to load: ',
        refresh: 'Refresh',
        sessions: '{n} sessions',
        skipped: ' ({n} unreadable session logs skipped)',
        lastUpdated: 'updated {time}',
        revalidating: 'showing cached data, refreshing in background… (updated {time})',
        noUsageThatDay: 'No usage recorded that day',
        weekdayMon: 'Mon',
        weekdayWed: 'Wed',
        weekdayFri: 'Fri',
        prevDay: 'Previous day',
        nextDay: 'Next day',
        latestDay: 'Latest day',
        balanceTitle: 'Balance & peak hours',
        bonusBalance: 'Granted',
        balanceLoading: 'Loading…',
        balanceSignedOut: 'Sign in to view balance',
        balanceUnavailable: 'View on Platform',
        balanceStale: 'balance may be outdated',
        peak: 'Peak',
        offPeak: 'Off-peak',
        peakShort: 'Peak',
        offPeakShort: 'Off',
        peakDiscount: 'Off-peak 50%',
        peakUntilPeak: 'peak in {span}',
        peakUntilOff: 'off-peak in {span}',
        unitMinute: 'min',
        unitHour: 'h',
        unitDay: 'd',
        peakWeekendOff: 'weekend',
        peakHolidayOff: 'holiday',
        peakStripHead: 'Peak hours · Beijing time · today 00:00–24:00',
        peakNowLabel: 'Now',
        peakWindowsLabel: 'Peak',
        peakNextLabel: 'Next switch',
        lowBalanceTitle: 'Low balance',
        lowBalanceBody: 'Currently {balance}, below your {threshold} threshold.',
        lowBalanceTopUp: 'Top up',
        lowBalanceDismiss: 'Got it',
        lowSettingsTitle: 'Low-balance reminder & top-up',
        lowThresholdLabel: 'Minimum balance',
        lowThresholdHint: 'Warn below this value; 0 turns it off',
        lowThresholdOff: 'off',
        lowSettingsNote: 'The reminder opens the official top-up page.',
        lowSilenced: 'Silenced for this threshold',
        lowResume: 'Resume',
        peakNoneToday: 'none today',
        peakEachWindow: '09:00–12:00, 14:00–18:00',
        peakOffRule: 'Off-peak is half the peak price',
        peakWindowsHint: 'peak 09:00–12:00, 14:00–18:00',
        priceTitle: 'Official prices',
        priceUnit: 'CNY / 1M tokens',
        priceModel: 'Model',
        priceHit: 'Input · hit',
        priceMiss: 'Input · miss',
        priceOutput: 'Output',
        priceSource: 'Official pricing {date}',
        holidayUncovered: 'holiday table does not cover the current year',
        accountTitle: 'Account',
        dailyBudget: 'Daily budget',
        budgetUsed: '{pct} used',
        trendAvg: 'Avg {tokens}/d',
        metricTotal: 'All',
        metricOutput: 'Output',
        metricCache: 'Cache',
        metricCalls: 'Calls',
        settingsTip: 'Official pricing & low-balance alert',
        lowAlertOn: 'Below ¥{n}',
        lowAlertOff: 'Off',
        peakPeriodLabel: 'Current tariff',
        refreshingShort: 'Refreshing…',
        todayCallsCount: '{n} requests today',
        priceHitShort: 'Hit',
        priceMissShort: 'Miss',
        peakWindowShort: 'Peak 09–12 / 14–18',
        todayUsedShort: 'Today {tokens}',
      },
    };

    const css = `
/* ==========================================================================
   花费 · Apple Liquid Glass Bento UI (双主题自适应：深色 / 浅色)
   宿主切主题靠 body[data-ds-dark-theme]：
     - 深色写在 .ts-page / body[data-ds-dark-theme] .ts-page
     - 浅色写在 body:not([data-ds-dark-theme]) .ts-page
   ========================================================================== */
.ts-page,
body[data-ds-dark-theme] .ts-page {
  --ts-card-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.058) 0%, rgba(255, 255, 255, 0.02) 100%), color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, #0b0c10);
  --ts-card-border: rgba(255, 255, 255, 0.11);
  --ts-card-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.24);
  --ts-card-shadow: 0 10px 30px rgba(0, 0, 0, 0.24), 0 1px 2px rgba(0, 0, 0, 0.22);
  --ts-divider: rgba(255, 255, 255, 0.085);
  --ts-surface-subtle: rgba(255, 255, 255, 0.045);
  --ts-surface-hover: rgba(255, 255, 255, 0.08);
  --ts-pill-bg: rgba(255, 255, 255, 0.075);
  --ts-pill-bg-hover: rgba(255, 255, 255, 0.14);
  --ts-pill-active-bg: rgba(255, 255, 255, 0.22);
  --ts-pill-border: rgba(255, 255, 255, 0.13);
  --ts-pill-active-border: rgba(255, 255, 255, 0.25);
  --ts-pill-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 2px 8px rgba(0, 0, 0, 0.20);
  --ts-track-bg: rgba(255, 255, 255, 0.11);
  --ts-rail-bg: rgba(255, 255, 255, 0.13);
  --ts-bar-idle: rgba(255, 255, 255, 0.15);
  --ts-bar-hi: rgba(255, 255, 255, 0.90);
  --ts-bar-on: #54a6ff;
  --ts-bar-on-glow: rgba(84, 166, 255, 0.42);
  --ts-green: #30d158;
  --ts-green-hi: #42e868;
  --ts-green-soft: rgba(48, 209, 88, 0.15);
  --ts-green-glow: rgba(48, 209, 88, 0.36);
  --ts-blue: #4da3ff;
  --ts-blue-soft: rgba(77, 163, 255, 0.16);
  --ts-cyan: #5ac8fa;
  --ts-indigo: #7d7aff;
  --ts-amber: #ff9f0a;
  --ts-amber-soft: rgba(255, 159, 10, 0.16);
  --ts-red: #ff453a;
  --ts-red-soft: rgba(255, 69, 58, 0.16);
  --ts-emblem-bg: linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(215, 223, 235, 0.86) 100%);
  --ts-emblem-fg: #1d222c;
  --ts-emblem-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 4px 14px rgba(0, 0, 0, 0.32);
  --ts-tip-bg: color-mix(in srgb, var(--dsw-alias-bg-overlay, #1b1d23) 90%, #0d0e12);
  --ts-tip-border: rgba(255, 255, 255, 0.14);
  --ts-tip-shadow: 0 14px 34px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --ts-input-bg: rgba(255, 255, 255, 0.055);
  --ts-input-bg-focus: rgba(255, 255, 255, 0.085);
}

body:not([data-ds-dark-theme]) .ts-page {
  --ts-card-bg: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(248, 250, 253, 0.88) 100%), var(--dsw-alias-bg-layer-1);
  --ts-card-border: rgba(15, 23, 42, 0.085);
  --ts-card-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --ts-card-shadow: 0 6px 22px rgba(15, 23, 42, 0.045), 0 1px 3px rgba(15, 23, 42, 0.04);
  --ts-divider: rgba(15, 23, 42, 0.075);
  --ts-surface-subtle: rgba(15, 23, 42, 0.032);
  --ts-surface-hover: rgba(15, 23, 42, 0.055);
  --ts-pill-bg: rgba(15, 23, 42, 0.048);
  --ts-pill-bg-hover: rgba(15, 23, 42, 0.085);
  --ts-pill-active-bg: #ffffff;
  --ts-pill-border: rgba(15, 23, 42, 0.085);
  --ts-pill-active-border: rgba(15, 23, 42, 0.13);
  --ts-pill-shadow: 0 2px 7px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.95);
  --ts-track-bg: rgba(15, 23, 42, 0.085);
  --ts-rail-bg: rgba(15, 23, 42, 0.09);
  --ts-bar-idle: rgba(15, 23, 42, 0.10);
  --ts-bar-hi: rgba(15, 23, 42, 0.68);
  --ts-bar-on: #007aff;
  --ts-bar-on-glow: rgba(0, 122, 255, 0.25);
  --ts-green: #28cd41;
  --ts-green-hi: #34d94d;
  --ts-green-soft: rgba(40, 205, 65, 0.12);
  --ts-green-glow: rgba(40, 205, 65, 0.24);
  --ts-blue: #007aff;
  --ts-blue-soft: rgba(0, 122, 255, 0.11);
  --ts-cyan: #32ade6;
  --ts-indigo: #5856d6;
  --ts-amber: #ff9500;
  --ts-amber-soft: rgba(255, 149, 0, 0.13);
  --ts-red: #ff3b30;
  --ts-red-soft: rgba(255, 59, 48, 0.11);
  --ts-emblem-bg: linear-gradient(145deg, #f5f7fb 0%, #e5eaf3 100%);
  --ts-emblem-fg: #1d2433;
  --ts-emblem-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.95), 0 2px 8px rgba(15, 23, 42, 0.08);
  --ts-tip-bg: rgba(255, 255, 255, 0.94);
  --ts-tip-border: rgba(15, 23, 42, 0.10);
  --ts-tip-shadow: 0 12px 30px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.06);
  --ts-input-bg: rgba(15, 23, 42, 0.036);
  --ts-input-bg-focus: #ffffff;
}

@keyframes ts-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes ts-pulse-ring {
  0% { box-shadow: var(--ts-card-sheen), var(--ts-card-shadow), 0 0 0 0 rgba(77, 163, 255, 0.45); }
  65% { box-shadow: var(--ts-card-sheen), var(--ts-card-shadow), 0 0 0 4px rgba(77, 163, 255, 0.18); }
  100% { box-shadow: var(--ts-card-sheen), var(--ts-card-shadow), 0 0 0 0 rgba(77, 163, 255, 0); }
}

.ts-page {
  container-type: inline-size;
  container-name: ts-page;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 6px 4px 32px;
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* 宿主主题若全局设了 corner-shape: squircle，显式保住真圆形和真胶囊形 */
.ts-btn,
.ts-circle-btn,
.ts-circle-dot,
.ts-bar,
.ts-bar-fill,
.ts-grade-pill,
.ts-account-stale,
.ts-trend-col,
.ts-trend-bar,
.ts-trend-rail,
.ts-heat-rail,
.ts-seg,
.ts-seg-btn,
.ts-stepper,
.ts-step-btn,
.ts-detail-retained,
.ts-comp-bar,
.ts-comp-dot,
.ts-model-track,
.ts-model-fill,
.ts-session-model,
.ts-util-chip,
.ts-low-silent,
.ts-spinner,
.ts-tl-cell,
.ts-tl-mark,
.tsb-badge::before,
.tsb-dot,
.tsb-low-action {
  corner-shape: round;
}

/* ---------- 顶部栏：极简标题 + 圆形毛玻璃操作键 ---------- */
.ts-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 2px 2px 4px;
  flex-wrap: wrap;
}
.ts-title {
  font-size: 22px;
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.2;
}

.ts-toolbar {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.ts-status {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
  text-align: right;
  line-height: 1.35;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-status-banner {
  padding: 10px 14px;
  border-radius: 14px;
  border: 1px solid color-mix(in srgb, var(--ts-red) 32%, transparent);
  background: var(--ts-red-soft);
  color: var(--ts-red);
  font-size: 12px;
  line-height: 1.45;
}

/* 圆形与胶囊玻璃按钮 */
.ts-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 13px;
  border-radius: 999px;
  border: 1px solid var(--ts-pill-border);
  background: var(--ts-pill-bg);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  transition: background 140ms ease, border-color 140ms ease, transform 120ms cubic-bezier(0.25, 0.1, 0.25, 1);
}
.ts-btn:hover:not(:disabled) {
  background: var(--ts-pill-bg-hover);
  border-color: var(--ts-pill-active-border);
}
.ts-btn:active:not(:disabled) { transform: scale(0.96); }
.ts-btn:disabled { opacity: 0.36; cursor: default; }

.ts-circle-btn {
  position: relative;
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--ts-pill-border);
  background: var(--ts-pill-bg);
  color: var(--dsw-alias-label-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10);
  transition: background 140ms ease, border-color 140ms ease, transform 120ms ease;
}
.ts-circle-btn:hover:not(:disabled) {
  background: var(--ts-pill-bg-hover);
  border-color: var(--ts-pill-active-border);
}
.ts-circle-btn:active:not(:disabled) { transform: scale(0.94); }
.ts-circle-btn:disabled { opacity: 0.4; cursor: default; }
.ts-circle-btn svg { width: 15px; height: 15px; display: block; }
.ts-circle-btn-spin svg { animation: ts-spin 0.85s linear infinite; }
.ts-circle-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ts-amber);
  box-shadow: 0 0 0 1.5px var(--dsw-alias-bg-layer-1);
}

/* ---------- Bento 毛玻璃圆角卡片 ---------- */
.ts-card {
  border: 1px solid var(--ts-card-border);
  border-radius: 22px;
  background: var(--ts-card-bg);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow: var(--ts-card-sheen), var(--ts-card-shadow);
  overflow: hidden;
  transition: border-color 180ms ease;
}
.ts-card-pulse {
  animation: ts-pulse-ring 1.1s ease-out;
}

/* ---------- Row 1: 非对称双列 Bento（左：今日与用量概览 / 右：账户与峰谷） ---------- */
.ts-bento-top {
  display: grid;
  grid-template-columns: minmax(0, 1.46fr) minmax(0, 1fr);
  gap: 12px;
  align-items: stretch;
}
.ts-bento-top-solo {
  grid-template-columns: minmax(0, 1fr);
}

.ts-hero-main {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 20px 16px;
  gap: 14px;
}
.ts-hero-top {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.ts-hero-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
}
.ts-hero-headline {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 12px;
  flex-wrap: wrap;
}
.ts-hero-big {
  display: flex;
  align-items: baseline;
  gap: 6px;
  min-width: 0;
}
.ts-hero-big strong {
  font-size: 31px;
  font-weight: 700;
  letter-spacing: -0.035em;
  line-height: 1.05;
  font-variant-numeric: tabular-nums;
}
.ts-hero-big span {
  font-size: 12.5px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.ts-hero-right-meta {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-hero-delta {
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* 苹果风亮绿胶囊进度条 */
.ts-bar {
  height: 8px;
  border-radius: 999px;
  background: var(--ts-track-bg);
  overflow: hidden;
  padding: 0;
}
.ts-bar-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--ts-green) 0%, var(--ts-green-hi) 100%);
  box-shadow: 0 0 12px var(--ts-green-glow);
  transition: width 360ms cubic-bezier(0.22, 1, 0.36, 1), background 200ms ease;
}
.ts-bar-fill-warn {
  background: linear-gradient(90deg, var(--ts-amber) 0%, #ffb340 100%);
  box-shadow: 0 0 12px color-mix(in srgb, var(--ts-amber) 34%, transparent);
}
.ts-bar-fill-over {
  background: linear-gradient(90deg, var(--ts-red) 0%, #ff6961 100%);
  box-shadow: 0 0 12px color-mix(in srgb, var(--ts-red) 36%, transparent);
}
.ts-bar-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
}

/* 底部三栏核心数字（中栏略宽保证「缓存命中率」完整展示，等级胶囊轻巧贴合数字旁） */
.ts-hero-subgrid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) minmax(0, 1fr);
  padding-top: 13px;
  border-top: 1px solid var(--ts-divider);
}
.ts-hero-stat {
  min-width: 0;
  padding-right: 10px;
  cursor: default;
}
.ts-hero-stat + .ts-hero-stat {
  padding-left: 12px;
  border-left: 1px solid var(--ts-divider);
}
.ts-hero-stat:last-child { padding-right: 0; }
.ts-hero-stat-label {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.ts-hero-stat-val {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 6px;
  font-size: 19px;
  font-weight: 650;
  letter-spacing: -0.025em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-grade-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 16px;
  min-width: 17px;
  padding: 0 5px;
  border-radius: 999px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1;
  flex: none;
}
.ts-grade-pill-good { background: var(--ts-green-soft); color: var(--ts-green); }
.ts-grade-pill-mid { background: var(--ts-amber-soft); color: var(--ts-amber); }
.ts-grade-pill-low { background: var(--ts-red-soft); color: var(--ts-red); }

/* 右卡：DeepSeek 账户与峰谷 */
.ts-account-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 20px 15px;
  gap: 10px;
}
.ts-account-top {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ts-account-kicker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12.5px;
  color: var(--dsw-alias-label-secondary);
}
.ts-account-stale {
  font-size: 10.5px;
  color: var(--ts-amber);
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--ts-amber-soft);
}
.ts-account-balance {
  font-size: 27px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ts-account-balance-muted {
  font-size: 15px;
  font-weight: 550;
  color: var(--dsw-alias-label-secondary);
  letter-spacing: -0.01em;
}
.ts-account-kv {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 2px;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.ts-account-kv b {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.ts-account-mid {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 11px;
  border-top: 1px solid var(--ts-divider);
}
.ts-emblem-tile {
  width: 46px;
  height: 30px;
  border-radius: 9px;
  background: var(--ts-emblem-bg);
  color: var(--ts-emblem-fg);
  box-shadow: var(--ts-emblem-shadow);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  cursor: default;
}
.ts-emblem-tile svg { width: 17px; height: 17px; display: block; }
.ts-account-peak-info {
  text-align: right;
  min-width: 0;
}
.ts-account-peak-kicker {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.ts-account-peak-val {
  margin-top: 2px;
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -0.01em;
  white-space: nowrap;
}
.ts-account-peak-val-off { color: var(--ts-green); }
.ts-account-peak-val-peak { color: var(--ts-red); }
/* 倒计时独占整行，窄卡下自然换行不截断 */
.ts-account-countdown {
  font-size: 11.5px;
  color: var(--dsw-alias-label-secondary);
  line-height: 1.4;
  font-variant-numeric: tabular-nums;
}
.ts-account-timeline {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

/* ---------- Row 2: 14 天横向趋势条卡（左指标 · 中圆润胶囊柱图 · 右峰值日） ---------- */
.ts-trend-card {
  padding: 16px 20px 15px;
}
.ts-trend-strip {
  display: grid;
  grid-template-columns: minmax(96px, auto) minmax(0, 1fr) minmax(90px, auto);
  align-items: center;
  gap: 18px;
}
.ts-trend-side {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.ts-trend-side-right {
  text-align: right;
  align-items: flex-end;
}
.ts-trend-side-btn {
  padding: 4px 6px;
  margin: -4px -6px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: right;
  cursor: pointer;
  transition: background 140ms ease;
}
.ts-trend-side-btn:hover:not(:disabled) { background: var(--ts-surface-hover); }
.ts-trend-side-btn:disabled { cursor: default; }
.ts-trend-kicker {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.ts-trend-figure {
  font-size: 24px;
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-trend-sub {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-trend-center {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.ts-trend-bars {
  display: grid;
  grid-template-columns: repeat(14, minmax(0, 1fr));
  align-items: end;
  gap: 5px;
  height: 66px;
}
.ts-trend-col {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  border-radius: 999px;
}
.ts-trend-col:focus-visible {
  outline: 2px solid var(--ts-blue);
  outline-offset: 2px;
}
.ts-trend-bar {
  width: 100%;
  max-width: 11px;
  min-height: 6px;
  border-radius: 999px;
  background: var(--ts-bar-idle);
  transition: transform 150ms cubic-bezier(0.25, 0.1, 0.25, 1), background 160ms ease, filter 140ms ease, box-shadow 160ms ease;
}
.ts-trend-col:hover .ts-trend-bar {
  transform: scaleY(1.06);
  filter: brightness(1.16);
}
.ts-trend-col-on .ts-trend-bar {
  background: var(--ts-bar-on) !important;
  box-shadow: 0 0 12px var(--ts-bar-on-glow);
}
.ts-trend-rail {
  height: 3.5px;
  width: 78%;
  margin: 0 auto;
  border-radius: 999px;
  background: var(--ts-rail-bg);
}

/* ---------- 通用卡片头与苹果分段胶囊 ---------- */
.ts-section-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 22px 10px;
  flex-wrap: wrap;
}
.ts-section-title-wrap {
  display: flex;
  align-items: baseline;
  gap: 9px;
  flex-wrap: wrap;
  min-width: 0;
}
.ts-section-title {
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.ts-section-hint {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
}

.ts-seg {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
}
.ts-seg-btn {
  height: 24px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
}
.ts-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.ts-seg-btn-on {
  background: var(--ts-pill-active-bg);
  border-color: var(--ts-pill-active-border);
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
  box-shadow: var(--ts-pill-shadow);
}

/* ---------- Row 3: 每日用量热力图 ---------- */
.ts-heat-card { position: relative; }
.ts-heat-body { padding: 6px 22px 12px; }
.ts-heat {
  position: relative;
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  gap: 8px;
  align-items: stretch;
}
.ts-weekdays {
  display: grid;
  grid-template-rows: repeat(7, minmax(0, 1fr));
  gap: 5px;
  font-size: 10px;
  color: var(--dsw-alias-label-tertiary);
  align-items: center;
  height: 100%;
}
.ts-grid {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: 5px;
}
.ts-col {
  display: grid;
  grid-template-rows: repeat(7, auto);
  gap: 5px;
}
.ts-cell {
  position: relative;
  color: var(--dsw-alias-label-primary);
  width: 100%;
  aspect-ratio: 1 / 1;
  border-radius: 6px;
  border: 1px solid transparent;
  padding: 0;
  cursor: pointer;
  transition: transform 150ms cubic-bezier(0.25, 0.1, 0.25, 1), opacity 160ms ease, box-shadow 150ms ease, filter 160ms ease;
  will-change: transform, opacity;
}
.ts-cell:hover:not(:disabled) {
  transform: translateY(-1px) scale(1.06);
  filter: brightness(1.08);
  z-index: 2;
}
.ts-cell:active:not(:disabled) { transform: scale(0.95); }
.ts-cell:disabled { cursor: default; }
.ts-cell-future { opacity: 0.28; }

.ts-months {
  display: grid;
  gap: 5px;
  margin-left: 26px;
  margin-top: 9px;
  height: 15px;
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
}
.ts-month { white-space: nowrap; }
.ts-heat-rail {
  height: 3.5px;
  width: 68%;
  margin: 10px auto 2px;
  border-radius: 999px;
  background: var(--ts-rail-bg);
}

/* ---------- 热力图涂装：按主题分两层 ---------- */
.ts-cell-paint { background: var(--ts-heat-fill); border-color: var(--ts-heat-edge); box-shadow: var(--ts-heat-shadow); }

/* 深色：贴近参考图的冷冽苹果蓝阶（深炭灰 → 深海蓝 → 钴蓝 → 亮苹果蓝 → 冰川天蓝） */
.ts-cell-paint,
body[data-ds-dark-theme] .ts-cell-paint {
  --ts-heat-fill: rgba(255, 255, 255, 0.055);
  --ts-heat-edge: rgba(255, 255, 255, 0.045);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
}
.ts-cell-paint-l1, body[data-ds-dark-theme] .ts-cell-paint-l1 {
  --ts-heat-fill: #17345e;
  --ts-heat-edge: rgba(120, 178, 255, 0.16);
  --ts-heat-shadow: inset 0 1px 0 rgba(140, 194, 255, 0.12), 0 1px 2px rgba(0, 0, 0, 0.22);
}
.ts-cell-paint-l2, body[data-ds-dark-theme] .ts-cell-paint-l2 {
  --ts-heat-fill: #1f5399;
  --ts-heat-edge: rgba(130, 190, 255, 0.22);
  --ts-heat-shadow: inset 0 1px 0 rgba(155, 208, 255, 0.18), 0 1px 3px rgba(0, 20, 56, 0.30);
}
.ts-cell-paint-l3, body[data-ds-dark-theme] .ts-cell-paint-l3 {
  --ts-heat-fill: #2d7be8;
  --ts-heat-edge: rgba(162, 212, 255, 0.30);
  --ts-heat-shadow: inset 0 1px 0 rgba(196, 228, 255, 0.24), 0 2px 6px rgba(18, 86, 198, 0.34);
}
.ts-cell-paint-l4, body[data-ds-dark-theme] .ts-cell-paint-l4 {
  --ts-heat-fill: #64b5ff;
  --ts-heat-edge: rgba(210, 238, 255, 0.48);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 0 10px rgba(100, 181, 255, 0.38);
}

/* 浅色：延续经过反差验证的清爽浅蓝到实蓝阶 */
body:not([data-ds-dark-theme]) .ts-cell-paint {
  --ts-heat-fill: #eef1f6;
  --ts-heat-edge: rgba(15, 23, 42, 0.06);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.72), inset 0 -1px 0 rgba(15, 23, 42, 0.04);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l1 {
  --ts-heat-fill: #c7ddfb;
  --ts-heat-edge: rgba(29, 95, 209, 0.16);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.58), 0 1px 2px rgba(29, 95, 209, 0.09);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l2 {
  --ts-heat-fill: #8ebef8;
  --ts-heat-edge: rgba(29, 95, 209, 0.22);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 2px rgba(29, 95, 209, 0.14);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l3 {
  --ts-heat-fill: #4a8ee8;
  --ts-heat-edge: rgba(23, 78, 173, 0.30);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 1px 3px rgba(29, 95, 209, 0.20);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l4 {
  --ts-heat-fill: #1d5fd1;
  --ts-heat-edge: rgba(16, 56, 128, 0.38);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 1px 4px rgba(23, 78, 173, 0.28);
}

/* 选中态：无任何方框，仅在用户主动点选色块后柔和压暗其余色块突出当前格（聚光灯聚焦） */
.ts-grid-has-sel .ts-cell:not(.ts-cell-selected) {
  opacity: 0.38;
  filter: saturate(0.75);
}
.ts-grid-has-sel .ts-cell-future {
  opacity: 0.14;
}
.ts-grid-has-sel .ts-cell:not(.ts-cell-selected):hover:not(:disabled) {
  opacity: 0.94;
  filter: brightness(1.06);
  transform: translateY(-1px) scale(1.06);
  z-index: 2;
}
.ts-cell.ts-cell-selected {
  outline: none;
  opacity: 1;
  z-index: 3;
  transform: scale(1.08);
  filter: brightness(1.08) saturate(1.08);
  box-shadow: var(--ts-heat-shadow), 0 4px 14px rgba(0, 0, 0, 0.36);
}
body:not([data-ds-dark-theme]) .ts-cell.ts-cell-selected {
  filter: saturate(1.08);
  box-shadow: var(--ts-heat-shadow), 0 4px 12px rgba(15, 23, 42, 0.18);
}
/* 选中无用量的空格子时微提底色，确保无边框也能一眼认出 */
.ts-cell.ts-cell-paint-l0.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell.ts-cell-paint-l0.ts-cell-selected {
  --ts-heat-fill: rgba(255, 255, 255, 0.19);
  --ts-heat-edge: rgba(255, 255, 255, 0.14);
}
body:not([data-ds-dark-theme]) .ts-cell.ts-cell-paint-l0.ts-cell-selected {
  --ts-heat-fill: #d8e1ee;
  --ts-heat-edge: rgba(15, 23, 42, 0.12);
}
.ts-cell.ts-cell-selected:hover:not(:disabled) {
  transform: translateY(-1px) scale(1.1);
  z-index: 4;
}
.ts-cell:focus-visible {
  outline: 2px solid var(--ts-blue);
  outline-offset: 2px;
}

.ts-heat-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 22px 14px;
  border-top: 1px solid var(--ts-divider);
  flex-wrap: wrap;
}
.ts-legend {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}
.ts-legend-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
}
.ts-legend-swatch {
  width: 11px;
  height: 11px;
  border-radius: 3.5px;
  border: 1px solid transparent;
  flex: none;
}
.ts-meta-inline {
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 1.45;
  text-align: right;
}

/* 热力图悬停毛玻璃浮窗 */
.ts-tip {
  position: absolute;
  z-index: 6;
  width: 204px;
  padding: 10px 12px;
  border-radius: 14px;
  border: 1px solid var(--ts-tip-border);
  background: var(--ts-tip-bg);
  backdrop-filter: blur(20px) saturate(180%);
  -webkit-backdrop-filter: blur(20px) saturate(180%);
  box-shadow: var(--ts-tip-shadow);
  pointer-events: none;
  transform: translateX(-50%);
  box-sizing: border-box;
}
.ts-tip::before, .ts-tip::after { content: none !important; display: none !important; }
.ts-tip-head { font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ts-tip-total { display: flex; align-items: baseline; gap: 5px; font-size: 19px; font-weight: 650; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; margin: 3px 0 7px; }
.ts-tip-total span { font-size: 10.5px; font-weight: 500; letter-spacing: 0; color: var(--dsw-alias-label-tertiary); }
.ts-tip-rows { display: grid; grid-template-columns: 1fr 1fr; gap: 3px 10px; font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ts-tip-muted { font-size: 11px; color: var(--dsw-alias-label-tertiary); }

/* ---------- Row 4: 当天明细 ---------- */
.ts-muted { color: var(--dsw-alias-label-tertiary); font-size: 12.5px; padding: 14px 0; }
.ts-detail-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 18px 22px 14px;
  flex-wrap: wrap;
}
.ts-detail-title {
  display: flex;
  align-items: center;
  gap: 9px;
  flex-wrap: wrap;
}
.ts-detail-date {
  font-size: 18px;
  font-weight: 650;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.ts-stepper {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 999px;
  background: var(--ts-pill-bg);
  border: 1px solid var(--ts-pill-border);
}
.ts-step-btn {
  width: 26px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 120ms ease;
}
.ts-step-btn:hover:not(:disabled) { background: var(--ts-pill-bg-hover); }
.ts-step-btn:disabled { opacity: 0.3; cursor: default; }
.ts-step-btn svg { width: 13px; height: 13px; display: block; }

.ts-detail-total {
  display: flex;
  align-items: baseline;
  gap: 7px;
  flex-wrap: wrap;
}
.ts-detail-total strong {
  font-size: 25px;
  font-weight: 700;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.ts-detail-total span {
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.ts-detail-retained {
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  margin-right: 4px;
}

.ts-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 8px;
  padding: 14px 20px;
  border-top: 1px solid var(--ts-divider);
  border-bottom: 1px solid var(--ts-divider);
}
.ts-metric {
  padding: 10px 13px;
  min-width: 0;
  border-radius: 13px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
}
.ts-metric-label { font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.ts-metric-value { font-size: 15px; font-weight: 650; letter-spacing: -0.015em; font-variant-numeric: tabular-nums; margin-top: 4px; white-space: nowrap; }
.ts-metric-value-accent { color: var(--ts-green); }

/* 用量构成：iOS 存储条风格胶囊分段条 */
.ts-comp { padding: 14px 22px 14px; border-bottom: 1px solid var(--ts-divider); }
.ts-comp-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 9px; }
.ts-comp-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.ts-comp-total { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.ts-comp-bar { display: flex; height: 10px; border-radius: 999px; overflow: hidden; background: var(--ts-track-bg); gap: 2px; }
.ts-comp-seg { height: 100%; border-radius: 3px; }
.ts-comp-seg:first-child { border-top-left-radius: 999px; border-bottom-left-radius: 999px; }
.ts-comp-seg:last-child { border-top-right-radius: 999px; border-bottom-right-radius: 999px; }
.ts-comp-legend { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 10px; }
.ts-comp-item { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-comp-dot { width: 8px; height: 8px; border-radius: 999px; flex: none; }
.ts-comp-item b { color: var(--dsw-alias-label-primary); font-weight: 600; font-variant-numeric: tabular-nums; }
.ts-comp-pct { color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }

.ts-body { padding: 16px 22px 18px; }
.ts-subhead { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); letter-spacing: -0.005em; margin-bottom: 10px; }

/* 模型分布 */
.ts-models { margin-bottom: 20px; }
.ts-model-row { display: grid; grid-template-columns: minmax(0, 1fr) 96px minmax(88px, auto); align-items: center; gap: 12px; padding: 6px 0; }
.ts-model-name { font-size: 12px; color: var(--dsw-alias-label-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-model-track { height: 6px; border-radius: 999px; background: var(--ts-track-bg); overflow: hidden; }
.ts-model-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, var(--ts-blue) 0%, var(--ts-cyan) 100%); }
.ts-model-meta { text-align: right; font-size: 11.5px; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-secondary); white-space: nowrap; }

/* 当天会话列表 */
.ts-table { display: flex; flex-direction: column; gap: 2px; }
.ts-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(90px, 148px) 78px 60px;
  align-items: center;
  gap: 12px;
  padding: 9px 10px;
  margin: 0 -10px;
  border-radius: 12px;
  font-size: 12.5px;
  transition: background 120ms ease;
}
.ts-row:not(.ts-row-head):hover { background: var(--ts-surface-hover); }
.ts-row-head {
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  letter-spacing: 0.02em;
  padding-top: 2px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--ts-divider);
  border-radius: 0;
  margin-bottom: 4px;
}
.ts-session-main { min-width: 0; }
.ts-session-title { display: block; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.005em; }
.ts-session-cwd { display: block; color: var(--dsw-alias-label-tertiary); font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
.ts-session-model {
  justify-self: start;
  max-width: 100%;
  padding: 2px 9px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
  font-size: 10.5px;
  color: var(--dsw-alias-label-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ts-num { text-align: right; font-variant-numeric: tabular-nums; font-weight: 500; }
.ts-num-muted { color: var(--dsw-alias-label-secondary); font-weight: 400; }

/* ---------- Row 5: 底部双列实用卡（官方价格 + 低余额提醒） ---------- */
.ts-bento-utility {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: 12px;
  align-items: stretch;
}
.ts-util-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 18px 22px 16px;
  gap: 12px;
}
.ts-util-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.ts-util-title {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.ts-util-chip {
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-util-chip-on {
  color: var(--ts-amber);
  background: var(--ts-amber-soft);
  border-color: color-mix(in srgb, var(--ts-amber) 28%, transparent);
}
.ts-util-foot {
  padding-top: 10px;
  border-top: 1px solid var(--ts-divider);
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  line-height: 1.5;
}

/* 加载态卡片 */
.ts-loading-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 22px;
  font-size: 13px;
  color: var(--dsw-alias-label-secondary);
}
.ts-spinner {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid var(--ts-track-bg);
  border-top-color: var(--ts-blue);
  animation: ts-spin 0.8s linear infinite;
  flex: none;
}

/* ---------- 侧栏「余额 + 峰谷」：无外壳极简流式 ---------- */
.tsb { display: flex; flex-direction: column; gap: 3px; width: 100%; box-sizing: border-box; padding: 6px 8px 6px; background: transparent; border: 0; border-radius: 0; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.tsb-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.tsb-amount { font-size: 15px; font-weight: 650; letter-spacing: -0.025em; line-height: 1.15; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.tsb-bonus { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.tsb-muted { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); }
.tsb-spacer { flex: 1; min-width: 0; }
.tsb-badge { display: inline-flex; align-items: center; gap: 4.5px; flex: none; font-size: 10.5px; font-weight: 600; line-height: 1; padding: 0; background: transparent; white-space: nowrap; }
.tsb-badge::before { content: ''; width: 5.5px; height: 5.5px; border-radius: 50%; background: currentColor; box-shadow: 0 0 6px currentColor; flex: none; }
.tsb-badge-off { color: var(--dsw-alias-state-success-primary); }
.tsb-badge-peak { color: var(--dsw-alias-state-error-primary); }
.tsb-peak { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.35; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.tsb-low { display: flex; flex-direction: column; gap: 5px; margin-top: 6px; padding: 8px 10px; border: 1px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 34%, transparent); border-radius: 12px; background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-layer-2)); }
.tsb-low-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tsb-low-title { font-size: 10.5px; font-weight: 600; color: var(--dsw-alias-state-warn-primary); }
.tsb-low-dismiss { flex: none; padding: 0 2px; border: 0; background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 13px; line-height: 1; cursor: pointer; }
.tsb-low-dismiss:hover { color: var(--dsw-alias-label-primary); }
.tsb-low-body { font-size: 9.5px; color: var(--dsw-alias-label-secondary); line-height: 1.45; font-variant-numeric: tabular-nums; }
.tsb-low-action { margin-top: 2px; padding: 5px 0; border: 0; border-radius: 999px; background: var(--dsw-alias-state-warn-primary); color: var(--dsw-alias-label-primary-inverted, #fff); font: inherit; font-size: 10.5px; font-weight: 600; cursor: pointer; transition: filter 120ms ease, transform 100ms ease; }
.tsb-low-action:hover { filter: brightness(1.08); }
.tsb-low-action:active { transform: scale(0.98); }

/* 花费页的低余额提醒设置 */
.ts-low { display: flex; flex-direction: column; gap: 10px; }
.ts-low-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.ts-low-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-low-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.ts-low-prefix {
  position: absolute;
  left: 12px;
  font-size: 13px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  pointer-events: none;
}
.ts-low-input {
  width: 100%;
  box-sizing: border-box;
  height: 36px;
  padding: 0 12px 0 27px;
  border: 1px solid var(--ts-pill-border);
  border-radius: 12px;
  background: var(--ts-input-bg);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  transition: background 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
}
.ts-low-input:focus {
  outline: none;
  background: var(--ts-input-bg-focus);
  border-color: var(--ts-blue);
  box-shadow: 0 0 0 3px var(--ts-blue-soft);
}
.ts-low-hint { font-size: 11px; color: var(--dsw-alias-label-tertiary); line-height: 1.45; }
.ts-low-silent {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  align-self: flex-start;
  padding: 4px 10px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  font-size: 11px;
  color: var(--dsw-alias-label-secondary);
}
.ts-low-resume { padding: 0; border: 0; background: transparent; color: var(--ts-blue); font: inherit; font-size: 11px; font-weight: 600; cursor: pointer; }
.ts-low-resume:hover { text-decoration: underline; }

.tsb-today { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.tsb-today b { color: var(--dsw-alias-label-secondary); font-weight: 600; margin-left: 3px; }
.tsb-link { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
.tsb-link:hover { color: var(--dsw-alias-label-primary); }
.tsb-rail { align-items: center; justify-content: center; padding: 6px 0; gap: 4px; }
.tsb-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; }
.tsb-dot-off { background: var(--dsw-alias-state-success-primary); box-shadow: 0 0 6px var(--dsw-alias-state-success-primary); }
.tsb-dot-peak { background: var(--dsw-alias-state-error-primary); box-shadow: 0 0 6px var(--dsw-alias-state-error-primary); }
.tsb-railText { font-size: 9.5px; color: var(--dsw-alias-label-secondary); }
.tsb-error { font-size: 10px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); word-break: break-word; }

/* 24 小时峰谷微胶囊条：已过小时柔和压暗、未来小时清透、当前小时高亮微光 + 底部小圆点 */
.ts-tl { position: relative; width: 100%; padding-top: 4px; }
.ts-tl-cells { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; height: 6px; align-items: center; }
.ts-tl-compact .ts-tl-cells { height: 5px; gap: 2px; }
.ts-tl-cell { height: 100%; border-radius: 999px; min-width: 0; transition: opacity 180ms ease, filter 180ms ease, transform 180ms ease; }
.ts-tl-cell-off { background: var(--dsw-alias-state-success-primary); color: var(--dsw-alias-state-success-primary); }
.ts-tl-cell-peak { background: var(--dsw-alias-state-error-primary); color: var(--dsw-alias-state-error-primary); }
.ts-tl-cell-past { opacity: 0.24; }
.ts-tl-cell-future { opacity: 0.62; }
.ts-tl-cell-now { opacity: 1; transform: scaleY(1.28); filter: brightness(1.18) saturate(1.08); box-shadow: 0 0 7px currentColor; }
.ts-tl-marks { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 2px; height: 3.5px; margin-top: 3px; }
.ts-tl-compact .ts-tl-marks { gap: 2px; height: 3px; margin-top: 2.5px; }
.ts-tl-mark { justify-self: center; align-self: center; width: 3px; height: 3px; border-radius: 50%; background: var(--dsw-alias-label-primary); opacity: 0.85; }
.ts-tl-compact .ts-tl-mark { width: 2.5px; height: 2.5px; }
.ts-tl-hours { display: flex; justify-content: space-between; margin-top: 2px; font-size: 9px; line-height: 1.2; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }

/* 官方价文字表：两模型两列，当前时段加粗，高峰列红字 */
.ts-pt { display: flex; flex-direction: column; gap: 3px; }
.ts-pt-row { display: grid; grid-template-columns: minmax(64px, 1fr) auto auto; gap: 12px; padding: 4px 0; font-size: 11.5px; font-variant-numeric: tabular-nums; align-items: baseline; }
.ts-pt-row + .ts-pt-row { border-top: 1px solid var(--ts-divider); }
.ts-pt-head { color: var(--dsw-alias-label-tertiary); font-size: 10.5px; padding-top: 0; padding-bottom: 5px; }
.ts-pt-model { color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-pt-price { text-align: right; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.ts-pt-on { color: var(--dsw-alias-label-primary); font-weight: 650; }
.ts-pt-on.is-peak { color: var(--dsw-alias-state-error-primary); }
.ts-pt-muted { color: var(--dsw-alias-label-tertiary); }

/* 全插件唯一的顶层 Popover 浮窗（深/浅双主题毛玻璃） */
.tstip,
body[data-ds-dark-theme] .tstip {
  --tstip-bg: rgba(24, 26, 33, 0.93);
  --tstip-border: rgba(255, 255, 255, 0.14);
  --tstip-shadow: 0 14px 34px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --tstip-div: rgba(255, 255, 255, 0.09);
  --tstip-off: #30d158;
  --tstip-peak: #ff453a;
}
body:not([data-ds-dark-theme]) .tstip {
  --tstip-bg: rgba(255, 255, 255, 0.96);
  --tstip-border: rgba(15, 23, 42, 0.11);
  --tstip-shadow: 0 14px 32px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --tstip-div: rgba(15, 23, 42, 0.08);
  --tstip-off: #24b83c;
  --tstip-peak: #e53935;
}
.tstip {
  position: fixed;
  inset: auto auto auto auto;
  margin: 0;
  width: max-content;
  max-width: 288px;
  z-index: 2147483000;
  border-radius: 14px;
  box-shadow: var(--tstip-shadow);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  font-size: 11px;
  line-height: 1.45;
  overflow: visible;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
}
.tstip:popover-open { display: block; }
.tstip::before, .tstip::after { content: none !important; display: none !important; }
.tstip-head-bar { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; margin-bottom: 7px; }
.tstip-head { font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-secondary); margin-bottom: 3px; }
.tstip-head-bar .tstip-head { margin-bottom: 0; }
.tstip-head-sub { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; }
.tstip-row { display: flex; align-items: baseline; justify-content: space-between; gap: 14px; }
.tstip-row b { font-weight: 600; }
.tstip-grid {
  display: grid;
  grid-template-columns: minmax(42px, 1fr) repeat(3, auto);
  gap: 4px 12px;
  align-items: baseline;
  font-size: 11px;
}
.tstip-grid-th { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); text-align: right; }
.tstip-grid-th:first-child { text-align: left; }
.tstip-grid-model { color: var(--dsw-alias-label-secondary); }
.tstip-grid-val { text-align: right; font-weight: 650; }
.tstip-grid-off .tstip-grid-val { color: var(--tstip-off); }
.tstip-grid-peak .tstip-grid-val { color: var(--tstip-peak); }
.tstip-foot {
  margin-top: 8px;
  padding-top: 7px;
  border-top: 1px solid var(--tstip-div);
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 9.5px;
  color: var(--dsw-alias-label-tertiary);
  white-space: nowrap;
}
.tstip-note { font-size: 10px; color: var(--dsw-alias-label-tertiary); margin-top: 4px; }

/* ---------- 响应式适配：优先按设置面板自身宽度（@container），兼顾窄窗兜底 ---------- */
@container ts-page (max-width: 580px) {
  .ts-bento-utility { grid-template-columns: minmax(0, 1fr); }
  .ts-hero-stat-val { font-size: 18px; }
  .ts-trend-figure { font-size: 21px; }
  .ts-trend-strip { gap: 14px; }
}
@container ts-page (max-width: 520px) {
  .ts-bento-top { grid-template-columns: minmax(0, 1fr); }
  .ts-trend-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 14px;
  }
  .ts-trend-center { grid-column: 1 / -1; order: 3; }
  .ts-row { grid-template-columns: minmax(0, 1fr) 68px 54px; }
  .ts-row-model { display: none; }
  .ts-model-row { grid-template-columns: minmax(0, 1fr) 72px minmax(84px, auto); }
}
@container ts-page (max-width: 400px) {
  .ts-hero-subgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 0; }
  .ts-hero-stat:nth-child(3) { padding-left: 0; border-left: 0; grid-column: 1 / -1; padding-top: 10px; border-top: 1px solid var(--ts-divider); }
}
@media (max-width: 660px) {
  .ts-bento-top { grid-template-columns: minmax(0, 1fr); }
  .ts-bento-utility { grid-template-columns: minmax(0, 1fr); }
  .ts-trend-strip {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 14px;
  }
  .ts-trend-center { grid-column: 1 / -1; order: 3; }
  .ts-row { grid-template-columns: minmax(0, 1fr) 68px 54px; }
  .ts-row-model { display: none; }
}
`;

    function apiUrl(routePath) {
      const relative = routePath.replace(/^\/+/, '');
      if (typeof document === 'undefined') return `/${relative}`;
      return new URL(relative, document.baseURI).pathname;
    }

    async function getJson(routePath) {
      const response = await fetch(apiUrl(routePath), { cache: 'no-store' });
      const body = await response.json().catch(() => null);
      if (!response.ok || !body) throw new Error(body?.error ?? `HTTP ${response.status}`);
      if (body.ok !== true) throw new Error(body?.error ?? 'request-failed');
      return body;
    }

    /** 284.6K / 1.2M / 14.3B: compact numbers, one decimal under 100 units. */
    function fmtTokens(value) {
      const n = Number.isFinite(value) ? value : 0;
      if (n <= 0) return '0';
      if (n < 1000) return String(Math.round(n));
      if (n < 1e6) return `${trim(n / 1000)}K`;
      if (n < 1e9) return `${trim(n / 1e6)}M`;
      return `${trim(n / 1e9)}B`;
    }

    function trim(value) {
      const digits = Math.abs(value) >= 100 ? 0 : 1;
      return value.toFixed(digits).replace(/\.0$/, '');
    }

    function fmtInt(value) {
      return (Number.isFinite(value) ? Math.round(value) : 0).toLocaleString();
    }

    function fmtPercent(ratio) {
      const n = Number.isFinite(ratio) ? Math.max(0, Math.min(1, ratio)) : 0;
      return `${Math.round(n * 100)}%`;
    }

    /** Signed change against a previous value; `null` when there is no baseline. */
    function fmtDelta(current, previous) {
      if (!(previous > 0)) return null;
      const change = (current - previous) / previous;
      const sign = change > 0 ? '+' : '';
      return `${sign}${Math.round(change * 100)}%`;
    }

    /* ------------------------------------------------------------------ *
     * DeepSeek 官方峰谷（高峰 / 低谷）与账号余额
     *
     * 官方规则（中文页原文）：空闲时段价格为高峰时段价格的一半；北京时间
     * 周一至周五（不含中国法定节假日）9:00–12:00、14:00–18:00 为高峰时段；
     * 其余时段，包括周末及中国法定节假日全天均为空闲时段。
     *
     * 价格随包发布、随包失效：改价时只改这一段，并同步 retrieved 与 README。
     * 节假日表只覆盖列出年份（当前 2026）；未覆盖的年份降级为"周末 + 时段"，
     * 并在界面里注明，不静默猜。调休上班日不按工作日处理：官方写的是
     * "其余时段，包括周末……为空闲时段"，周末就是低谷。
     * ------------------------------------------------------------------ */
    const PRICING = {
      sourceZh: 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing',
      sourceEn: 'https://api-docs.deepseek.com/quick_start/pricing',
      retrieved: '2026-11-21',
      offPeakRatio: 0.5,
      peakWindows: [[9, 12], [14, 18]],
      holidays: {
        2026: [
          '2026-01-01', '2026-01-02', '2026-01-03',
          '2026-02-15', '2026-02-16', '2026-02-17', '2026-02-18', '2026-02-19',
          '2026-02-20', '2026-02-21', '2026-02-22', '2026-02-23',
          '2026-04-04', '2026-04-05', '2026-04-06',
          '2026-05-01', '2026-05-02', '2026-05-03', '2026-05-04', '2026-05-05',
          '2026-06-19', '2026-06-20', '2026-06-21',
          '2026-09-25', '2026-09-26', '2026-09-27',
          '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04',
          '2026-10-05', '2026-10-06', '2026-10-07',
        ],
      },
      models: [
        { id: 'deepseek-flash', peak: { hit: 0.04, miss: 2, out: 8 }, offPeak: { hit: 0.02, miss: 1, out: 4 } },
        { id: 'deepseek-v4-pro', peak: { hit: 0.3, miss: 9, out: 27 }, offPeak: { hit: 0.15, miss: 4.5, out: 13.5 } },
      ],
    };

    /** 中国无夏令时：北京时间是固定 +8，与机器时区无关。 */
    const BEIJING_OFFSET_MS = 8 * 60 * 60 * 1000;
    const MINUTE_MS = 60 * 1000;
    const DAY_MS = 24 * 60 * 60 * 1000;
    /** 侧栏余额每 10 分钟重读一次；焦点/可见性恢复时按 60 秒节流追加一次。 */
    const BALANCE_REFRESH_MS = 10 * MINUTE_MS;

    function pad2(value) {
      return `${value}`.padStart(2, '0');
    }

    /** 北京时间分量。 */
    function beijingParts(time) {
      const date = new Date(time + BEIJING_OFFSET_MS);
      return {
        year: date.getUTCFullYear(),
        weekday: date.getUTCDay(),
        hour: date.getUTCHours(),
        minute: date.getUTCMinutes(),
        key: `${date.getUTCFullYear()}-${pad2(date.getUTCMonth() + 1)}-${pad2(date.getUTCDate())}`,
      };
    }

    /** 单个时刻的峰谷：先看周末，再看法定节假日，最后看工作日的峰时窗口。 */
    function peakKindAt(time) {
      const parts = beijingParts(time);
      if (parts.weekday === 0 || parts.weekday === 6) return { kind: 'off', reason: 'weekend' };
      const holidays = PRICING.holidays[parts.year];
      if (Array.isArray(holidays) && holidays.indexOf(parts.key) >= 0) return { kind: 'off', reason: 'holiday' };
      for (const [from, to] of PRICING.peakWindows) {
        if (parts.hour >= from && parts.hour < to) return { kind: 'peak', reason: 'window' };
      }
      return { kind: 'off', reason: 'window' };
    }

    /**
     * 当前峰谷与下一次翻转。所有边界都落在分钟整点上，所以按分钟向后扫；
     * 最多扫 8 天（覆盖最长的一段周末或节假日），扫不到就 until: null。
     */
    function peakState(nowMs) {
      const now = Number.isFinite(nowMs) ? nowMs : Date.now();
      const current = peakKindAt(now);
      const limit = now + 8 * DAY_MS;
      let until = null;
      for (let time = now - (now % MINUTE_MS) + MINUTE_MS; time <= limit; time += MINUTE_MS) {
        if (peakKindAt(time).kind !== current.kind) {
          until = time;
          break;
        }
      }
      const parts = beijingParts(now);
      const holidays = PRICING.holidays[parts.year];
      return {
        kind: current.kind,
        reason: current.reason,
        until,
        nextKind: until === null ? null : peakKindAt(until).kind,
        coverageYear: Array.isArray(holidays) ? parts.year : null,
      };
    }

    /** 某个北京日期里的峰时小时集合；周末与法定节假日为空（当天全天低谷）。 */
    function peakHoursOf(time) {
      const hours = new Set();
      const state = peakKindAt(time);
      if (state.reason === 'weekend' || state.reason === 'holiday') return hours;
      for (const [from, to] of PRICING.peakWindows) {
        for (let hour = from; hour < to; hour += 1) hours.add(hour);
      }
      return hours;
    }

    /** 北京时间当天 00:00 对应的真实时刻。 */
    function startOfBeijingDay(time) {
      return Date.parse(`${beijingParts(time).key}T00:00:00Z`) - BEIJING_OFFSET_MS;
    }

    /**
     * 48 小时（今天 + 明天）的峰时**连续段**，单位小时、0 = 今天 00:00。
     * 按段给出而不是逐小时色块，条上才能精确落 09:00 / 12:00 这样的边界。
     */
    function peakSpans48(nowMs) {
      const spans = [];
      for (let day = 0; day < 2; day += 1) {
        const noon = startOfBeijingDay(nowMs) + day * DAY_MS + 12 * 60 * MINUTE_MS;
        const peakHours = peakHoursOf(noon);
        let runFrom = -1;
        for (let hour = 0; hour <= 24; hour += 1) {
          const on = hour < 24 && peakHours.has(hour);
          if (on && runFrom < 0) runFrom = hour;
          if (!on && runFrom >= 0) {
            spans.push({ from: day * 24 + runFrom, to: day * 24 + hour });
            runFrom = -1;
          }
        }
      }
      return spans;
    }

    /**
     * 一天 24 小时 → 24 个格子，每格一个 `peak | off` 标记。
     * 用格子而不是一根连续长条：格子由网格排版决定位置，不依赖像素取整，
     * 所以对齐天生就是齐的，也不会出现色块交界处的混合像素。
     */
    function hourCells(nowMs) {
      const origin = startOfBeijingDay(nowMs);
      const cells = [];
      for (let hour = 0; hour < 24; hour += 1) {
        const time = origin + hour * 60 * MINUTE_MS;
        cells.push({ hour, kind: peakKindAt(time).kind });
      }
      return cells;
    }

    /**
     * 距离下一次切换还有多久：不足一小时报分钟，不足一天报小时，再长报天 + 小时。
     * 只报"还有多久"，不报具体钟点——钟点用户自己会看。
     */
    function fmtSpan(ms, t) {
      const minutes = Math.max(1, Math.round((Number.isFinite(ms) ? ms : 0) / MINUTE_MS));
      if (minutes < 60) return `${minutes} ${t('unitMinute')}`;
      const hours = Math.max(1, Math.floor(minutes / 60));
      if (hours < 24) return `${hours} ${t('unitHour')}`;
      const days = Math.floor(hours / 24);
      const rest = hours % 24;
      return rest > 0 ? `${days} ${t('unitDay')} ${rest} ${t('unitHour')}` : `${days} ${t('unitDay')}`;
    }

    /** 峰谷一行文字：状态原因 + 距离下次切换。 */
    function peakLine(peak, now, t) {
      const span = Number.isFinite(peak.until) ? peak.until - now : NaN;
      const change = Number.isFinite(span)
        ? (peak.kind === 'off' ? t('peakUntilPeak') : t('peakUntilOff')).replace('{span}', fmtSpan(span, t))
        : '';
      if (peak.kind === 'peak') return change.length > 0 ? change : t('peakWindowsHint');
      const prefix = peak.reason === 'weekend' ? t('peakWeekendOff')
        : peak.reason === 'holiday' ? t('peakHolidayOff') : '';
      return [prefix, change].filter((part) => part.length > 0).join(' · ')
        || t('peakWindowsHint');
    }

    /** 价目表里的模型短名：`deepseek-` 与版本前缀都去掉，只留 flash / pro。 */
    function shortModel(id) {
      const name = typeof id === 'string' ? id : '';
      if (name.indexOf('deepseek-') !== 0) return name;
      return name.slice('deepseek-'.length).replace(/^v\d+(?:\.\d+)?-/, '');
    }

    /**
     * 与 DeepSeek Platform 一致的金额展示：两位小数、不足一分显示 <¥0.01、
     * 千分位、负数按四舍五入到分。用字符串运算实现：不引 big.js，也不走浮点。
     */
    function formatMoney(amount, currency) {
      const symbol = currency === 'USD' ? '$' : '¥';
      const raw = typeof amount === 'string' ? amount.trim()
        : Number.isFinite(amount) ? String(amount) : '';
      if (!/^-?\d+(?:\.\d+)?$/.test(raw)) return raw.length > 0 ? raw : `${symbol}0.00`;
      const negative = raw.charAt(0) === '-';
      const [intRaw, fracRaw = ''] = (negative ? raw.slice(1) : raw).split('.');
      const intDigits = intRaw.replace(/^0+/, '');
      const fracDigits = fracRaw.replace(/\D+/g, '');
      if (!/[1-9]/.test(`${intDigits}${fracDigits}`)) return `${symbol}0.00`;
      const sign = negative ? '-' : '';
      const cents = `${intDigits || '0'}${(fracDigits + '00').slice(0, 2)}`;
      const rest = fracDigits.slice(2);
      // 不足一分：正数显示 <¥0.01，负数与 Platform 的负数分支一致显示 -¥0.01
      if ((intDigits || '0') === '0' && !/[1-9]/.test(cents.slice(-2))) {
        return sign === '-' ? `-${symbol}0.01` : `<${symbol}0.01`;
      }
      let units = BigInt(cents);
      // 正数向零截断（Platform 用 Big.round(2, roundDown)）；负数四舍五入到分
      if (negative && rest.length > 0 && Number(rest.charAt(0)) >= 5) units += BigInt(1);
      const text = units.toString().padStart(3, '0');
      const whole = text.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return `${sign}${symbol}${whole}.${text.slice(-2)}`;
    }

    /** 一组钱包的金额文案；多币种并列。 */
    function walletText(wallets) {
      if (!Array.isArray(wallets)) return '';
      const parts = [];
      for (const wallet of wallets) {
        if (wallet === null || typeof wallet !== 'object') continue;
        parts.push(formatMoney(wallet.balance, wallet.currency));
      }
      return parts.join(' ');
    }

    /**
     * 账号余额的只读镜像。账号插件的 snapshot 是唯一来源；这里只叠加自己重读到的
     * 余额（overlay），绝不改写它的对象。没有账号插件时一直是空状态，界面自动降级。
     */
    function createAccountStore() {
      let source;
      let overlay;
      let stale = false;
      let scope;
      let pending;
      let readAt = 0;
      const listeners = new Set();

      function compute() {
        const details = source?.details ?? {};
        return {
          state: source?.view,
          profile: details.profile,
          balance: overlay !== undefined ? overlay : details.balance,
          failed: source?.failed === true,
          stale,
        };
      }

      let cached = compute();

      function notify() {
        cached = compute();
        for (const listener of [...listeners]) listener();
      }

      return {
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        getSnapshot() {
          return cached;
        },

        /** 接上账号插件的状态源；返回解除订阅的清理函数。 */
        attach(ctx) {
          scope = ctx;
          const accountUi = ctx.get('accountUi');
          if (accountUi === undefined) return () => {};
          source = accountUi.getSnapshot();
          stale = false;
          notify();
          const off = ctx.on('account-ui/change', (state) => {
            source = state;
            overlay = undefined;
            stale = false;
            notify();
          });
          return () => {
            off();
            if (scope === ctx) scope = undefined;
          };
        },

        /** 断开状态源：账号插件卸载后余额位回到"登录后显示余额"。 */
        detach() {
          scope = undefined;
          source = undefined;
          overlay = undefined;
          stale = false;
          notify();
        },

        /** 读一次余额。force 为 false 时 60 秒内不重复，且同一时刻只有一个请求。 */
        async refresh(force) {
          const ctx = scope;
          if (ctx === undefined) return;
          const accountUi = ctx.get('accountUi');
          const account = ctx.get('remote.account') ?? ctx.get('remote')?.account;
          if (accountUi === undefined || account === undefined) return;
          const now = Date.now();
          if (force !== true && now - readAt < MINUTE_MS) return;
          if (pending !== undefined) return pending;
          readAt = now;
          let metadata;
          try {
            metadata = accountUi.clientMetadata(ctx.locale.getSnapshot().active);
          } catch {
            metadata = undefined;
          }
          if (metadata === undefined) return;
          pending = Promise.resolve()
            .then(() => account.getBalance(metadata))
            .then((result) => {
              if (result?.ok === true) {
                overlay = result.value ?? undefined;
                stale = false;
              } else {
                stale = overlay !== undefined || source?.details?.balance !== undefined;
              }
            })
            .catch(() => {
              stale = overlay !== undefined || source?.details?.balance !== undefined;
            })
            .finally(() => {
              pending = undefined;
              notify();
            });
          return pending;
        },
      };
    }

    /** 35 秒（或给定间隔）一跳的本地时钟；页面隐藏时跳过重排。 */
    function useNow(intervalMs) {
      const step = Number.isFinite(intervalMs) && intervalMs > 0 ? intervalMs : 35_000;
      const [now, setNow] = React.useState(() => Date.now());
      React.useEffect(() => {
        const timer = window.setInterval(() => {
          if (document.visibilityState !== 'hidden') setNow(Date.now());
        }, step);
        const sync = () => setNow(Date.now());
        document.addEventListener('visibilitychange', sync);
        window.addEventListener('focus', sync);
        return () => {
          window.clearInterval(timer);
          document.removeEventListener('visibilitychange', sync);
          window.removeEventListener('focus', sync);
        };
      }, [step]);
      return now;
    }

    function useAccountStore(store) {
      return React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
    }

    /** 余额的三段读法：未登录、读失败、加载中，各自有话说。 */
    function balanceView(account, t) {
      const signedIn = account.state?.status === 'credential-stored';
      const balance = account.balance;
      const wallets = balance?.status === 'ready' && Array.isArray(balance.value) && balance.value.length > 0
        ? balance.value : undefined;
      const bonus = balance?.status === 'ready' && Array.isArray(balance.bonusWallets)
        ? balance.bonusWallets.filter((wallet) => Number(wallet?.balance) > 0) : [];
      const usageUrl = account.state?.links?.usageUrl;
      return {
        signedIn,
        wallets,
        bonus,
        amount: wallets === undefined ? '' : walletText(wallets),
        bonusAmount: bonus.length === 0 ? '' : walletText(bonus),
        usageUrl,
        failed: balance?.status === 'failed',
        loading: signedIn && balance === undefined,
      };
    }

    function balanceNode(view, t) {
      if (!view.signedIn) return h('span', { className: 'tsb-muted' }, t('balanceSignedOut'));
      if (view.wallets !== undefined) {
        return h('span', { className: 'tsb-amount' }, view.amount);
      }
      if (view.loading) return h('span', { className: 'tsb-muted' }, t('balanceLoading'));
      const label = t('balanceUnavailable');
      return view.usageUrl === undefined
        ? h('span', { className: 'tsb-muted' }, label)
        : h('a', { className: 'tsb-link', href: view.usageUrl, target: '_blank', rel: 'noreferrer' }, label);
    }

    /**
     * The four sources of a usage total, in the order they are stacked. Colors
     * come from the theme so the bar matches the surrounding panel.
     */
    const COMPOSITION = [
      { key: 'cacheRead', color: 'var(--ts-blue)' },
      { key: 'input', color: 'var(--ts-cyan)' },
      { key: 'output', color: 'var(--ts-indigo)' },
      { key: 'cacheWrite', color: 'var(--ts-green)' },
    ];

    function dateKey(date) {
      const month = `${date.getMonth() + 1}`.padStart(2, '0');
      const day = `${date.getDate()}`.padStart(2, '0');
      return `${date.getFullYear()}-${month}-${day}`;
    }

    function parseKey(key) {
      const [y, m, d] = String(key).split('-').map((part) => Number.parseInt(part, 10));
      if (!Number.isFinite(y) || !Number.isFinite(m) || !Number.isFinite(d)) return undefined;
      return new Date(y, m - 1, d);
    }

    function keyLabel(key) {
      const date = parseKey(key);
      if (date === undefined) return String(key ?? '—');
      return `${date.getMonth() + 1}/${`${date.getDate()}`.padStart(2, '0')}`;
    }

    /** Clock time without seconds: the header timestamp stays quiet. */
    function fmtTime(value) {
      if (!Number.isFinite(value) || value <= 0) return '—';
      const date = new Date(value);
      return `${`${date.getHours()}`.padStart(2, '0')}:${`${date.getMinutes()}`.padStart(2, '0')}`;
    }

    function emptyCounters() {
      return { input: 0, output: 0, cacheRead: 0, cacheWrite: 0, reasoning: 0, total: 0, calls: 0 };
    }

    function countersOf(source) {
      const base = emptyCounters();
      if (!source || typeof source !== 'object') return base;
      for (const key of Object.keys(base)) {
        const value = source[key];
        if (Number.isFinite(value) && value > 0) base[key] = value;
      }
      return base;
    }

    /**
     * 热力图的档位：0 = 无用量，1–4 = intensity() 的四档。
     *
     * 色值只写在 CSS 里，按主题分两层：
     *   .ts-cell-paint … -l4                 深色（宿主默认层）
     *   body:not([data-ds-dark-theme]) …     浅色
     *
     * 为什么不再由 JS 给颜色：宿主切主题靠 `body[data-ds-dark-theme]`，
     * 而内联 style 压在上面，换到浅色时深色值原样留在白底上——看起来就是一片黑。
     * 这里只负责级别 → 类名的映射，一处色值只维护一份。
     */
    const HEAT_LEVELS = 4;

    /**
     * 级别 → 涂装类名。0 是空格子，1–4 是四档热度。
     * 越界一律夹到两端，避免画出不存在的档。
     */
    function cellPaintClass(level) {
      const clamped = Math.max(0, Math.min(HEAT_LEVELS, level | 0));
      return `ts-cell-paint ts-cell-paint-l${clamped}`;
    }

    /** Peak-relative intensity: 0 empty, 1..3 quartiles of the busiest day, 4 the peak. */
    function intensity(total, peak) {
      if (!(total > 0) || !(peak > 0)) return 0;
      const ratio = total / peak;
      if (ratio >= 0.85) return 4;
      if (ratio >= 0.5) return 3;
      if (ratio >= 0.2) return 2;
      return 1;
    }

    /**
     * Calendar heatmap: columns are weeks, rows are weekdays (Mon → Sun). A
     * fixed week count plus CSS `1fr` columns means the grid fills whatever the
     * settings panel gives it, with no measured width to fall out of date while
     * the modal animates open. The last column is the current week, whose future
     * cells render as placeholders.
     */
    const HEATMAP_WEEKS = 16;

    /** The calendar window the heatmap draws: first cell through today. */
    function heatWindow(days) {
      const byDate = new Map();
      for (const day of days) {
        if (typeof day?.date === 'string') byDate.set(day.date, day);
      }
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const lastMonday = new Date(today);
      lastMonday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
      const firstMonday = new Date(lastMonday);
      firstMonday.setDate(lastMonday.getDate() - (HEATMAP_WEEKS - 1) * 7);
      return { byDate, today, firstMonday };
    }

    function buildGrid(window) {
      const { byDate, today, firstMonday } = window;
      const weeks = HEATMAP_WEEKS;

      const columns = [];
      const months = [];
      for (let w = 0; w < weeks; w += 1) {
        const monday = new Date(firstMonday);
        monday.setDate(firstMonday.getDate() + w * 7);
        if (w === 0 || monday.getDate() <= 7) {
          months.push({ index: w, label: `${monday.getMonth() + 1}月` });
        }
        const cells = [];
        for (let d = 0; d < 7; d += 1) {
          const date = new Date(monday);
          date.setDate(monday.getDate() + d);
          const key = dateKey(date);
          const future = date.getTime() > today.getTime();
          cells.push({
            key,
            future,
            label: `${date.getMonth() + 1}/${`${date.getDate()}`.padStart(2, '0')}`,
            day: future ? undefined : byDate.get(key),
          });
        }
        columns.push(cells);
      }
      // 第 0 列与第 1 列若紧挨着换月，隐藏第 0 列的残月标签，避免月份字重叠。
      if (months.length >= 2 && months[0].index === 0 && months[1].index === 1) {
        months.shift();
      }
      return { columns, months, weeks };
    }

    /**
     * The settings shell picks nav glyphs from a closed list of section ids and
     * falls back to its gear for any third-party section. Claim the nav row
     * whose visible text equals this plugin's own label and swap that fallback
     * gear for the wallet mark, so the row reads as its own item rather than a
     * duplicate of "General". Re-read on every sync so a locale switch keeps
     * label and glyph consistent.
     */
    const NAV_ICON_MARKER = 'data-dsh-spend-ledger-nav-icon';
    const NAV_ROW_SELECTOR = '[role="dialog"] nav button';

    function navIconSvg() {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="#000" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">'
        + '<path d="M2.1 4.6c0-.9.7-1.6 1.6-1.6h8.6c.9 0 1.6.7 1.6 1.6v1H2.1z"/>'
        + '<path d="M2.1 4.6v6.8c0 .9.7 1.6 1.6 1.6h8.6c.9 0 1.6-.7 1.6-1.6V6.9"/>'
        + '<path d="M13.9 6.9h-2.6c-.8 0-1.4.6-1.4 1.3s.6 1.3 1.4 1.3h2.6z"/>'
        + '</svg>';
    }

    function navIconCss(maskUrl) {
      return [
        // Only the mark lives here; hiding the shell's own glyph is done in JS
        // (see hideShellGlyph), because the gear can be a direct <svg>, an
        // <img>, or wrapped in a span — a selector that matched only one shape
        // left two icons on the row.
        `[${NAV_ICON_MARKER}]::before {`,
        "  content: '';",
        '  flex: none;',
        '  width: 16px;',
        '  height: 16px;',
        '  background-color: currentColor;',
        `  -webkit-mask-image: url("${maskUrl}");`,
        `  mask-image: url("${maskUrl}");`,
        '  -webkit-mask-repeat: no-repeat;',
        '  mask-repeat: no-repeat;',
        '  -webkit-mask-position: center;',
        '  mask-position: center;',
        '  -webkit-mask-size: 16px 16px;',
        '}',
      ].join('\n');
    }

    /** Inline style we stamp on the shell glyph so it can be restored verbatim. */
    const GLYPH_HIDDEN_ATTR = 'data-dsh-spend-ledger-hidden-glyph';

    /**
     * Hide the shell's fallback glyph inside one nav row.
     *
     * Walks the row's own elements and hides the first subtree that draws an
     * icon — an svg, an img, or a wrapper holding one — skipping anything that
     * also carries visible text. Returns a restore function, or undefined when
     * the row shows no glyph to hide.
     */
    function hideShellGlyph(row) {
      const hasText = (el) => String(el.textContent ?? '').trim().length > 0;
      const drawsIcon = (el) => el.matches?.('svg, img') === true
        || el.querySelector?.('svg, img') !== null;
      for (const child of Array.from(row.children)) {
        if (child.getAttribute(NAV_ICON_MARKER) !== null) continue;
        if (hasText(child)) continue;
        if (!drawsIcon(child)) continue;
        const previous = child.getAttribute('style');
        child.setAttribute(GLYPH_HIDDEN_ATTR, '');
        child.style.setProperty('display', 'none', 'important');
        return () => {
          child.removeAttribute(GLYPH_HIDDEN_ATTR);
          if (previous === null) child.removeAttribute('style');
          else child.setAttribute('style', previous);
        };
      }
      return undefined;
    }

    /** Whether the row still shows a shell glyph that our mark would duplicate. */
    function hasVisibleGlyph(row) {
      for (const child of Array.from(row.children)) {
        if (child.getAttribute(NAV_ICON_MARKER) !== null) continue;
        if (child.getAttribute(GLYPH_HIDDEN_ATTR) !== null) continue;
        if (child.style.display === 'none') continue;
        if (String(child.textContent ?? '').trim().length > 0) continue;
        if (child.matches?.('svg, img') === true || child.querySelector?.('svg, img') !== null) return true;
      }
      return false;
    }

    function restoreHiddenGlyphs() {
      for (const el of document.querySelectorAll(`[${GLYPH_HIDDEN_ATTR}]`)) {
        el.style.removeProperty('display');
        if (String(el.getAttribute('style') ?? '').trim().length === 0) el.removeAttribute('style');
        el.removeAttribute(GLYPH_HIDDEN_ATTR);
      }
    }

    function installNavIcon(ctx, resolveLabel) {
      if (typeof document === 'undefined') return;
      ctx.effect(() => {
        const tag = document.createElement('style');
        tag.dataset.plugin = PLUGIN_ID;
        tag.dataset.pluginCss = 'dsh-spend-ledger/nav-icon';
        tag.textContent = navIconCss(`data:image/svg+xml,${encodeURIComponent(navIconSvg())}`);
        document.head.appendChild(tag);
        let disposed = false;
        let scheduled = false;
        let claimedRow;
        let restoreGlyph;
        const releaseClaim = () => {
          if (claimedRow !== undefined) claimedRow.removeAttribute(NAV_ICON_MARKER);
          if (restoreGlyph !== undefined) {
            restoreGlyph();
            restoreGlyph = undefined;
          }
          claimedRow = undefined;
        };
        const sync = () => {
          scheduled = false;
          if (disposed) return;
          const wanted = String(resolveLabel() ?? '').trim();
          let ownRow;
          if (wanted.length > 0) {
            for (const row of document.querySelectorAll(NAV_ROW_SELECTOR)) {
              if (String(row.textContent ?? '').trim() === wanted) {
                ownRow = row;
                break;
              }
            }
          }
          if (ownRow !== claimedRow) {
            releaseClaim();
            if (ownRow === undefined) return;
            ownRow.setAttribute(NAV_ICON_MARKER, '');
            claimedRow = ownRow;
            restoreGlyph = undefined;
          }
          // The shell may re-render the row's children, which would put its own
          // glyph back beside our mark. Re-check on every sync.
          if (claimedRow !== undefined && hasVisibleGlyph(claimedRow)) {
            if (restoreGlyph !== undefined) {
              restoreGlyph();
              restoreGlyph = undefined;
            }
            restoreGlyph = hideShellGlyph(claimedRow);
          }
        };
        const schedule = () => {
          if (scheduled || disposed) return;
          scheduled = true;
          queueMicrotask(sync);
        };
        sync();
        const observer = new MutationObserver(schedule);
        observer.observe(document.body, { childList: true, subtree: true, characterData: true });
        return () => {
          disposed = true;
          observer.disconnect();
          releaseClaim();
          restoreHiddenGlyphs();
          tag.remove();
        };
      }, 'dsh-spend-ledger: settings nav icon');
    }

    function metricCell(label, value, accent) {
      return h(
        'div',
        { key: label, className: 'ts-metric' },
        h('div', { className: 'ts-metric-label' }, label),
        h('div', { className: `ts-metric-value${accent ? ' ts-metric-value-accent' : ''}` }, value),
      );
    }

    /* --------------------------- 余额 + 峰谷 --------------------------- */

    /**
     * 浮窗的落点。纯几何，不碰 DOM，所以能被直接测：
     *  - 水平：以目标为中线，左右夹进可视区；
     *  - 竖直：优先贴下方，下方放不下翻到上方，两边都不够就夹进可视区——
     *    这是"被窗口下边界截断"的根治点；
     *  - 比可视区还高时先封顶（调用方据此设 maxHeight），否则夹取只会一直溢出。
     */
    function placeTip(rect, box, viewport, margin, gap) {
      const left = Math.min(
        Math.max(rect.left + rect.width / 2 - box.width / 2, margin),
        Math.max(margin, viewport.width - box.width - margin),
      );
      const below = rect.bottom + gap;
      const above = rect.top - box.height - gap;
      let top;
      if (below + box.height + margin <= viewport.height) top = below;
      else if (above >= margin) top = above;
      else top = below;
      top = Math.min(Math.max(top, margin), Math.max(margin, viewport.height - box.height - margin));
      return { left: Math.round(left), top: Math.round(top) };
    }

    /**
     * 全插件唯一的浮窗层：挂在 document.body 上、fixed 定位，内容短、可换行、
     * 贴边自动翻转。原生 `title` 既不能设计也太长，所以所有悬停提示都走这里。
     */
    function createTipLayer() {
      let element;
      // 是否用顶层浮层（Popover API）。走这条路径时**不能**写内联 display：
      // 内联样式会压过 showPopover 的显示，浮窗就"打开但看不见"。
      let popover = false;
      const TIP_MARGIN = 8;
      const TIP_GAP = 6;

      function build(content, host) {
        const hasHead = typeof content.head === 'string' && content.head.length > 0;
        const hasHeadSub = typeof content.headRight === 'string' && content.headRight.length > 0;
        if (hasHead && hasHeadSub) {
          const bar = document.createElement('div');
          bar.className = 'tstip-head-bar';
          const head = document.createElement('span');
          head.className = 'tstip-head';
          head.textContent = content.head;
          const sub = document.createElement('span');
          sub.className = 'tstip-head-sub';
          sub.textContent = content.headRight;
          bar.append(head, sub);
          host.appendChild(bar);
        } else if (hasHead) {
          const head = document.createElement('div');
          head.className = 'tstip-head';
          head.textContent = content.head;
          host.appendChild(head);
        }
        if (content.table && Array.isArray(content.table.columns) && Array.isArray(content.table.rows)) {
          const grid = document.createElement('div');
          const tone = content.table.tone === 'peak' ? ' tstip-grid-peak' : content.table.tone === 'off' ? ' tstip-grid-off' : '';
          grid.className = `tstip-grid${tone}`;
          for (const col of content.table.columns) {
            const th = document.createElement('span');
            th.className = 'tstip-grid-th';
            th.textContent = col;
            grid.appendChild(th);
          }
          for (const row of content.table.rows) {
            const model = document.createElement('span');
            model.className = 'tstip-grid-model';
            model.textContent = row.label;
            grid.appendChild(model);
            for (const val of row.values ?? []) {
              const cell = document.createElement('b');
              cell.className = 'tstip-grid-val';
              cell.textContent = String(val);
              grid.appendChild(cell);
            }
          }
          host.appendChild(grid);
        }
        for (const row of content.rows ?? []) {
          const line = document.createElement('div');
          line.className = 'tstip-row';
          const label = document.createElement('span');
          label.textContent = row.label;
          const value = document.createElement('b');
          value.textContent = row.value;
          line.append(label, value);
          host.appendChild(line);
        }
        if (content.footer && (content.footer.left || content.footer.right)) {
          const foot = document.createElement('div');
          foot.className = 'tstip-foot';
          const left = document.createElement('span');
          left.textContent = content.footer.left ?? '';
          const right = document.createElement('span');
          right.textContent = content.footer.right ?? '';
          foot.append(left, right);
          host.appendChild(foot);
        }
        if (typeof content.note === 'string' && content.note.length > 0) {
          const note = document.createElement('div');
          note.className = 'tstip-note';
          note.textContent = content.note;
          host.appendChild(note);
        }
      }

      function ensure() {
        if (element !== undefined) return element;
        element = document.createElement('div');
        // 样式挂在**这一个**元素上：它既是被定位的盒子，也是可见的盒子。
        // 里面不再套一层，否则外层会带着浏览器给 popover 的默认样式
        // （Canvas 背景 + solid 边框 + 0.25em 内边距）露出一圈白边。
        element.className = 'tstip';
        element.setAttribute('data-dsh-spend-ledger-tip', '');
        // 不声明 role="tooltip"：宿主样式表里有全局的 [role="tooltip"] 规则（带一个
        // 箭头伪元素），会在我们这层左上角画出一个方块。浮窗内容与各元素的
        // aria-label 重复，对读屏是噪音，所以整层对辅助技术隐藏。
        element.setAttribute('aria-hidden', 'true');
        // 顶层浮层（Popover API）：跳过所有祖先的 overflow/z-index/transform，
        // 侧栏这种窄列不会把浮窗切掉。不支持时退回普通 fixed 定位。
        popover = typeof element.showPopover === 'function';
        if (popover) {
          element.setAttribute('popover', 'manual');
        } else {
          element.style.display = 'none';
        }
        // 顶层浮层的 UA 默认样式是 `inset: 0; margin: auto`（居中铺满），
        // 只写 left/top 会和残留的 right/bottom 打架，所以四边都显式收掉；
        // 边框/内边距/背景同样显式覆盖，别让 UA 的 Canvas 底色漏出来。
        element.style.position = 'fixed';
        element.style.right = 'auto';
        element.style.bottom = 'auto';
        element.style.margin = '0';
        element.style.border = '1px solid var(--tstip-border)';
        element.style.borderRadius = '14px';
        element.style.background = 'var(--tstip-bg)';
        element.style.boxShadow = 'var(--tstip-shadow)';
        element.style.backdropFilter = 'blur(22px) saturate(180%)';
        element.style.webkitBackdropFilter = 'blur(22px) saturate(180%)';
        element.style.padding = '10px 13px';
        element.style.overflow = 'visible';
        document.body.appendChild(element);
        return element;
      }

      const open = (host) => {
        if (!popover) {
          host.style.display = 'block';
          return;
        }
        try {
          host.showPopover();
        } catch {
          // 顶层不可用（策略或旧内核）：退回普通 fixed，至少看得见。
          popover = false;
          host.removeAttribute('popover');
          host.style.display = 'block';
        }
      };

      const close = (host) => {
        if (popover) {
          try {
            host.hidePopover();
            return;
          } catch {
            // 已经关掉，或没有进过顶层：退回 display 兜底。
          }
        }
        host.style.display = 'none';
      };

      return {
        show(target, content) {
          if (typeof document === 'undefined' || target === undefined) return;
          const host = ensure();
          host.textContent = '';
          build(content, host);
          // 先落在原点量一次尺寸，再算位置：量的时候不可见，但已经完成布局。
          host.style.visibility = 'hidden';
          host.style.left = '0px';
          host.style.top = '0px';
          host.style.maxHeight = '';
          open(host);

          const rect = target.getBoundingClientRect();
          const viewport = { width: window.innerWidth, height: window.innerHeight };
          let box = host.getBoundingClientRect();

          // 比可视区还高时先封顶，否则下面的夹取会让它一直溢出下边界；
          // 封顶之后内容得能滚动，不然被裁掉的部分永远看不到。
          const available = viewport.height - TIP_MARGIN * 2;
          host.style.overflow = 'visible';
          if (box.height > available) {
            host.style.maxHeight = `${Math.round(available)}px`;
            host.style.overflow = 'auto';
            box = host.getBoundingClientRect();
          }

          const spot = placeTip(rect, box, viewport, TIP_MARGIN, TIP_GAP);
          host.style.left = `${spot.left}px`;
          host.style.top = `${spot.top}px`;
          host.style.visibility = 'visible';
        },
        hide() {
          if (element !== undefined) close(element);
        },
        dispose() {
          if (element !== undefined) {
            close(element);
            element.remove();
            element = undefined;
          }
        },
      };
    }

    /**
     * 24 小时峰谷微胶囊条（今天，北京时间）：每小时一格，高峰红、其余绿。
     * 已过小时柔和压暗、未来清透、当前小时高亮微光并在条下正对落圆点。
     * 仅在传入 tip 时绑定悬停浮窗（侧栏紧凑态保持静默，不弹浮窗）。
     */
    function PeakTimeline(props) {
      const t = props.t;
      const tip = props.tip;
      const now = props.now;
      const peak = props.peak;
      const origin = startOfBeijingDay(now);
      const spans = peakSpans48(now)
        .filter((span) => span.from < 24)
        .map((span) => ({ from: span.from, to: Math.min(span.to, 24) }));
      // 下一次切换若在明天，超出本条范围：只在浮窗里说明方向。
      const switchClipped = !(Number.isFinite(peak.until) && peak.until < origin + DAY_MS)
        && Number.isFinite(peak.until);
      const content = tip ? {
        head: t('peakStripHead'),
        rows: [
          { label: t('peakNowLabel'), value: peak.kind === 'off' ? t('offPeak') : t('peak') },
          { label: t('peakWindowsLabel'), value: spans.length === 0 ? t('peakNoneToday') : t('peakEachWindow') },
          ...(switchClipped ? [{ label: t('peakNextLabel'), value: peak.nextKind === 'peak' ? t('peak') : t('offPeak') }] : []),
        ],
      } : null;
      // 24 个微胶囊：已过小时柔和压暗、未来清透、当前格高亮微光 + 底部落圆点。
      const cells = hourCells(now);
      const nowHour = beijingParts(now).hour;
      const classOf = (hour) => {
        const timeCls = hour < nowHour ? 'ts-tl-cell-past' : hour === nowHour ? 'ts-tl-cell-now' : 'ts-tl-cell-future';
        return `ts-tl-cell ts-tl-cell-${cells[hour].kind} ${timeCls}`;
      };
      return h('div', { className: `ts-tl${props.compact ? ' ts-tl-compact' : ''}` },
        h('div', {
          className: 'ts-tl-cells',
          role: 'img',
          'aria-label': t('peakStripHead'),
          ...(content !== null ? {
            onMouseEnter: (event) => tip.show(event.currentTarget, content),
            onMouseLeave: () => tip.hide(),
          } : {}),
        },
          ...cells.map((cell) => h('span', {
            key: cell.hour,
            className: classOf(cell.hour),
          })),
        ),
        h('div', { className: 'ts-tl-marks', 'aria-hidden': 'true' },
          ...cells.map((cell) => h('span', {
            key: cell.hour,
            className: 'ts-tl-mark',
            style: { visibility: cell.hour === nowHour ? 'visible' : 'hidden' },
          })),
        ),
        props.compact ? null : h('div', { className: 'ts-tl-hours' },
          h('span', null, '00'),
          h('span', null, '12'),
          h('span', null, '24'),
        ),
      );
    }

    /** 官方价文字表：两模型 × 三项（命中 / 未命中 / 输出），当前时段加粗、高峰列红字。 */
    function PriceTable(props) {
      const t = props.t;
      const peak = props.peak;
      const offNow = peak.kind === 'off';
      const rows = [
        { key: 'hit', label: t('priceHit') },
        { key: 'miss', label: t('priceMiss') },
        { key: 'out', label: t('priceOutput') },
      ];
      return h('div', { className: 'ts-pt' },
        h('div', { className: 'ts-pt-row ts-pt-head' },
          h('span', { className: 'ts-pt-model' }, t('priceModel')),
          ...PRICING.models.map((model) => h('span', { key: model.id, className: 'ts-pt-price' }, shortModel(model.id))),
        ),
        ...rows.map((row) => h('div', { key: row.key, className: 'ts-pt-row' },
          h('span', { className: 'ts-pt-model' }, row.label),
          ...PRICING.models.map((model) => {
            const peakValue = model.peak[row.key];
            const offValue = model.offPeak[row.key];
            return h('span', { key: model.id, className: 'ts-pt-price' },
              offNow
                ? [h('span', { key: 'p', className: 'ts-pt-muted' }, `${peakValue}`), ' / ', h('b', { key: 'o', className: 'ts-pt-on' }, `${offValue}`)]
                : [h('b', { key: 'p', className: 'ts-pt-on is-peak' }, `${peakValue}`), ' / ', h('span', { key: 'o', className: 'ts-pt-muted' }, `${offValue}`)],
            );
          }),
        )),
      );
    }

    /* ---------------------- 低余额充值提醒 ---------------------- */

    const LOW_BALANCE_KEY = 'dsh-spend-ledger/low-balance';

    /** 余额提醒设置：阈值（0 = 关闭）。 */
    function readLowBalanceSettings() {
      const fallback = { threshold: 0, dismissed: '', dismissedAt: 0 };
      try {
        const raw = window.localStorage.getItem(LOW_BALANCE_KEY);
        if (raw === null) return fallback;
        const parsed = JSON.parse(raw);
        const threshold = Number(parsed?.threshold);
        return {
          threshold: Number.isFinite(threshold) && threshold >= 0 ? threshold : 0,
          dismissed: typeof parsed?.dismissed === 'string' ? parsed.dismissed : '',
          // 旧记录没有这个字段：按 0 处理，等于「没静默过」，会立刻重新提醒。
          dismissedAt: Number.isFinite(Number(parsed?.dismissedAt)) ? Number(parsed.dismissedAt) : 0,
        };
      } catch {
        return fallback;
      }
    }

    function writeLowBalanceSettings(next) {
      try {
        window.localStorage.setItem(LOW_BALANCE_KEY, JSON.stringify(next));
      } catch {
        // 隐私模式或存储被禁用：设置只在本次会话内生效，不阻塞界面。
      }
      lowBalanceStore.set(next);
    }

    /**
     * 充值提醒设置的唯一来源。侧栏与花费页输入框都订阅它——
     * 否则两处各自 useState，在设置页改完阈值侧栏根本不知道。
     */
    const lowBalanceStore = (() => {
      let value = readLowBalanceSettings();
      const listeners = new Set();
      return {
        get() { return value; },
        set(next) {
          value = next;
          for (const listener of [...listeners]) listener();
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
        /** 跨窗口/跨标签页：另一个窗口改了 localStorage 时同步过来。 */
        syncFromStorage() {
          value = readLowBalanceSettings();
          for (const listener of [...listeners]) listener();
        },
      };
    })();

    function useLowBalanceSettings() {
      return React.useSyncExternalStore(lowBalanceStore.subscribe, lowBalanceStore.get, lowBalanceStore.get);
    }

    /** 把钱包余额解析成数值；多币种取 CNY 优先，没有 CNY 取第一个。 */
    function walletAmount(wallets) {
      if (!Array.isArray(wallets) || wallets.length === 0) return null;
      const cny = wallets.find((wallet) => wallet?.currency === 'CNY');
      const chosen = cny ?? wallets[0];
      const value = Number(chosen?.balance);
      if (!Number.isFinite(value)) return null;
      return { value, currency: chosen?.currency === 'USD' ? 'USD' : 'CNY' };
    }

    /** 「知道了」只压一小时：余额一直低，就该过一阵再提醒一次。 */
    const LOW_DISMISS_TTL_MS = 60 * 60 * 1000;

    /** 是否该提醒充值：余额存在、低于阈值，且不在这一小时的静默期内。 */
    function needsTopUp(amount, settings) {
      if (amount === null || !(settings.threshold > 0)) return false;
      if (!(amount.value < settings.threshold)) return false;
      if (settings.dismissed !== String(settings.threshold)) return true;
      // 没有时间戳的旧记录视为已过期——不能让一条历史记录把提醒永久关掉。
      return !(settings.dismissedAt > 0 && Date.now() - settings.dismissedAt < LOW_DISMISS_TTL_MS);
    }

    /** 官方充值页的兜底地址；账号服务给出 links.topUpUrl 时以它为准。 */
    const TOP_UP_FALLBACK_URL = 'https://platform.deepseek.com/top_up';

    /** 提醒条上的「充值」：直接打开官方充值页，插件不代填、不代收。 */
    function openOfficialTopUp(topUpUrl) {
      const url = typeof topUpUrl === 'string' && topUpUrl.length > 0 ? topUpUrl : TOP_UP_FALLBACK_URL;
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    /**
     * 低余额提醒条：贴在侧栏卡片里，只有一颗「充值」，点了就打开官方充值页。
     */
    function LowBalanceBanner(props) {
      const t = props.t;
      const amount = props.amount;
      const settings = props.settings;
      const currency = amount.currency === 'USD' ? '$' : '¥';
      return h('div', { className: 'tsb-low', role: 'status' },
        h('div', { className: 'tsb-low-head' },
          h('span', { className: 'tsb-low-title' }, t('lowBalanceTitle')),
          h('button', {
            type: 'button',
            className: 'tsb-low-dismiss',
            'aria-label': t('lowBalanceDismiss'),
            onClick: props.onDismiss,
          }, '×'),
        ),
        h('div', { className: 'tsb-low-body' },
          t('lowBalanceBody')
            .replace('{balance}', `${currency}${amount.value.toFixed(2)}`)
            .replace('{threshold}', `${currency}${settings.threshold.toFixed(2)}`),
        ),
        h('button', {
          type: 'button',
          className: 'tsb-low-action',
          onClick: () => openOfficialTopUp(props.topUpUrl),
        }, t('lowBalanceTopUp')),
      );
    }

    function IconRefresh() {
      return h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: '1.5', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M13.5 8a5.5 5.5 0 1 1-1.35-3.6' }),
        h('path', { d: 'M13.5 2.75v2.9h-2.9' }),
      );
    }

    function IconSettings() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.85', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('circle', { cx: '12', cy: '12', r: '3' }),
        h('path', { d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 .92-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51.92H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z' }),
      );
    }

    function IconChevron(props) {
      return h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: props.dir === 'left' ? 'M9.75 3.75 5.5 8l4.25 4.25' : 'M6.25 3.75 10.5 8l-4.25 4.25' }),
      );
    }

    function IconLedgerMark() {
      return h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.85', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('circle', { cx: '12', cy: '12', r: '8.5', opacity: '0.26' }),
        h('path', { d: 'M8.5 7.4 12 12l3.5-4.6M12 12v5.4M9.1 14.5h5.8' }),
      );
    }

    /** 花费页的余额提醒：只留最低余额，0 表示关闭提醒。 */
    function LowBalanceSettings(props) {
      const t = props.t;
      // 设置缺席时按「关闭」渲染：一个缺失的 prop 不该把整页打掉。
      const settings = props.settings ?? { threshold: 0, dismissed: '' };
      const [draft, setDraft] = React.useState(String(settings.threshold || ''));
      React.useEffect(() => {
        setDraft(String(settings.threshold || ''));
      }, [settings.threshold]);
      const commit = () => {
        const threshold = Math.max(0, Number(draft) || 0);
        // 改阈值时清掉「知道了」的静默标记：新阈值应该重新提醒。
        writeLowBalanceSettings({ ...settings, threshold, dismissed: '', dismissedAt: 0 });
      };
      // 点过提醒条上的 × 就会按当前阈值静默；这里给一个恢复入口，
      // 否则用户只会看到「提醒不见了」却不知道去哪开。
      const silenced = settings.threshold > 0
        && settings.dismissed === String(settings.threshold)
        && settings.dismissedAt > 0
        && Date.now() - settings.dismissedAt < LOW_DISMISS_TTL_MS;
      return h('div', { className: 'ts-low' },
        h('label', { className: 'ts-low-field' },
          h('span', { className: 'ts-low-label' }, t('lowThresholdLabel')),
          h('div', { className: 'ts-low-input-wrap' },
            h('span', { className: 'ts-low-prefix', 'aria-hidden': 'true' }, '¥'),
            h('input', {
              ref: props.inputRef,
              className: 'ts-low-input',
              type: 'number',
              min: 0,
              step: '0.01',
              value: draft,
              placeholder: t('lowThresholdOff'),
              onChange: (event) => setDraft(event.target.value),
              onBlur: commit,
              onKeyDown: (event) => { if (event.key === 'Enter') commit(); },
            }),
          ),
          h('span', { className: 'ts-low-hint' }, t('lowThresholdHint')),
        ),
        silenced
          ? h('div', { className: 'ts-low-silent' },
              h('span', null, t('lowSilenced')),
              h('button', {
                type: 'button',
                className: 'ts-low-resume',
                onClick: () => writeLowBalanceSettings({ ...settings, dismissed: '', dismissedAt: 0 }),
              }, t('lowResume')),
            )
          : null,
      );
    }

    /**
     * 「今日花费」的小型订阅源：跟随 summary 路由的 30 秒内存缓存，
     * 侧栏与花费页共享同一份数据，不额外发请求。
     */
    function useTodaySpend(enabled) {
      const [today, setToday] = React.useState(null);
      React.useEffect(() => {
        if (enabled === false) return undefined;
        let alive = true;
        const read = (path) => {
          void getJson(path).then((body) => {
            if (alive && body?.ok === true && body.today && typeof body.today === 'object') {
              setToday({ total: Number(body.today.total) || 0, calls: Number(body.today.calls) || 0 });
            }
          }).catch(() => { /* 侧栏的今日数只是辅助信息，失败就保持上一次的值 */ });
        };
        read('/token-spend/summary');
        const timer = window.setInterval(() => {
          if (document.visibilityState === 'visible') read('/token-spend/summary');
        }, 65_000);
        return () => {
          alive = false;
          window.clearInterval(timer);
        };
      }, [enabled]);
      return today;
    }

    /**
     * 渲染边界：插件在宿主里跑，一个组件抛异常会连带整块界面消失。
     * 兜住异常并把原因写在原地，至少还能看见出了什么事。
     */
    class PluginBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }

      static getDerivedStateFromError(error) {
        return { error };
      }

      render() {
        if (this.state.error !== null) {
          const message = this.state.error instanceof Error ? this.state.error.message : String(this.state.error);
          return h('div', { className: 'tsb tsb-error' }, `花费插件渲染失败：${message}`);
        }
        return this.props.children;
      }
    }

    /** 统一的苹果风 4 列官方价目毛玻璃浮窗内容（花费页账户徽章悬停展示）。 */
    function buildPricePopover(peak, today, t) {
      const off = peak.kind === 'off';
      const slot = off ? 'offPeak' : 'peak';
      const leftFoot = today !== null && today !== undefined && today.total > 0
        ? t('todayUsedShort').replace('{tokens}', `${fmtTokens(today.total)} ${t('tokens')}`)
        : (off ? t('peakOffRule') : t('peak'));
      return {
        head: `${t('priceTitle')} · ${off ? t('peakDiscount') : t('peak')}`,
        headRight: t('priceUnit'),
        table: {
          tone: off ? 'off' : 'peak',
          columns: [t('priceModel'), t('priceHitShort'), t('priceMissShort'), t('priceOutput')],
          rows: PRICING.models.map((model) => ({
            label: shortModel(model.id),
            values: [model[slot].hit, model[slot].miss, model[slot].out],
          })),
        },
        footer: {
          left: leftFoot,
          right: t('peakWindowShort'),
        },
      };
    }

    /** 侧栏底部「余额 + 峰谷」无外壳流式行：静默展示不弹浮窗，收起时只留微光色点与状态字。 */
    function SidebarBalanceCard(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key;
      const store = props.store;
      const account = useAccountStore(store);
      const now = useNow(35_000);
      const peak = React.useMemo(() => peakState(now), [now]);
      const view = balanceView(account, t);
      const line = peakLine(peak, now, t);
      const wide = props.wide !== false;
      const today = useTodaySpend(wide);
      const period = peak.kind === 'off' ? t('offPeak') : t('peak');
      const lowSettings = useLowBalanceSettings();
      const lowAmount = walletAmount(account.balance?.status === 'ready' ? account.balance.value : undefined);
      const lowBalance = needsTopUp(lowAmount, lowSettings) ? lowAmount : null;
      const label = [
        t('balanceTitle'),
        period,
        view.signedIn ? (view.amount.length > 0 ? view.amount : t('balanceLoading')) : t('balanceSignedOut'),
        today !== null ? `${t('today')} ${fmtTokens(today.total)}` : '',
      ].filter((part) => part.length > 0).join(' · ');

      if (!wide) {
        return h('div', {
          className: 'tsb tsb-rail',
          role: 'group',
          'aria-label': label,
        },
          h('span', { className: `tsb-dot ${peak.kind === 'off' ? 'tsb-dot-off' : 'tsb-dot-peak'}` }),
          h('span', { className: 'tsb-railText' }, peak.kind === 'off' ? t('offPeakShort') : t('peakShort')),
        );
      }

      return h('div', {
        className: 'tsb',
        role: 'group',
        'aria-label': label,
      },
        h('div', { className: 'tsb-row' },
          balanceNode(view, t),
          account.stale ? h('span', { className: 'tsb-bonus' }, '·') : null,
          view.bonusAmount.length > 0
            ? h('span', { className: 'tsb-bonus' }, `${t('bonusBalance')} ${view.bonusAmount}`)
            : null,
          h('span', { className: 'tsb-spacer' }),
          today !== null && today.total > 0
            ? h('span', { className: 'tsb-today' }, `${t('today')} `, h('b', {}, fmtTokens(today.total)))
            : null,
          h('span', { className: `tsb-badge ${peak.kind === 'off' ? 'tsb-badge-off' : 'tsb-badge-peak'}` },
            peak.kind === 'off' ? t('peakDiscount') : t('peak'),
          ),
        ),
        h('div', { className: 'tsb-peak' }, line),
        h(PeakTimeline, { t, now, peak, compact: true }),
        lowBalance !== null
          ? h(LowBalanceBanner, {
              t,
              amount: lowBalance,
              settings: lowSettings,
              topUpUrl: account.state?.links?.topUpUrl,
              onDismiss: () => {
                writeLowBalanceSettings({
                  ...lowSettings,
                  dismissed: String(lowSettings.threshold),
                  dismissedAt: Date.now(),
                });
              },
            })
          : null,
      );
    }

    /**「花费」页右上方 Bento 卡：账户余额、赠金、徽章与 24 小时峰谷状态。 */
    function AccountBentoCard(props) {
      const t = props.t;
      const tip = props.tip;
      const store = props.store;
      const now = props.now;
      const peak = props.peak;
      const account = useAccountStore(store);
      const view = balanceView(account, t);
      const line = peakLine(peak, now, t);
      const priceSummaryTip = buildPricePopover(peak, props.today, t);

      const renderBalance = () => {
        if (!view.signedIn) return h('div', { className: 'ts-account-balance ts-account-balance-muted' }, t('balanceSignedOut'));
        if (view.wallets !== undefined) return h('div', { className: 'ts-account-balance' }, view.amount);
        if (view.loading) return h('div', { className: 'ts-account-balance ts-account-balance-muted' }, t('balanceLoading'));
        const label = t('balanceUnavailable');
        return h('div', { className: 'ts-account-balance ts-account-balance-muted' },
          view.usageUrl === undefined
            ? label
            : h('a', { className: 'tsb-link', href: view.usageUrl, target: '_blank', rel: 'noreferrer' }, label),
        );
      };

      return h('div', { className: 'ts-card ts-account-card' },
        h('div', { className: 'ts-account-top' },
          h('div', { className: 'ts-account-kicker' },
            h('span', null, t('accountTitle')),
            account.stale ? h('span', { className: 'ts-account-stale' }, t('balanceStale')) : null,
          ),
          renderBalance(),
          h('div', { className: 'ts-account-kv' },
            h('span', null, t('bonusBalance')),
            h('b', null, view.signedIn && view.bonusAmount.length > 0 ? view.bonusAmount : '—'),
          ),
        ),
        h('div', { className: 'ts-account-mid' },
          h('div', {
            className: 'ts-emblem-tile',
            onMouseEnter: (event) => tip.show(event.currentTarget, priceSummaryTip),
            onMouseLeave: () => tip.hide(),
          }, h(IconLedgerMark)),
          h('div', { className: 'ts-account-peak-info' },
            h('div', { className: 'ts-account-peak-kicker' }, t('peakPeriodLabel')),
            h('div', {
              className: `ts-account-peak-val ${peak.kind === 'off' ? 'ts-account-peak-val-off' : 'ts-account-peak-val-peak'}`,
            }, peak.kind === 'off' ? t('peakDiscount') : t('peak')),
          ),
        ),
        h('div', { className: 'ts-account-timeline' },
          h('div', { className: 'ts-account-countdown' }, line),
          h(PeakTimeline, { t, tip, now, peak }),
        ),
      );
    }

    /** 官方价目 Bento 卡：两模型 × 三项 × 峰/谷两列。 */
    function TariffPricingCard(props) {
      const t = props.t;
      const peak = props.peak;
      return h('div', { className: `ts-card ts-util-card${props.pulse ? ' ts-card-pulse' : ''}` },
        h('div', null,
          h('div', { className: 'ts-util-head', style: { marginBottom: '12px' } },
            h('span', { className: 'ts-util-title' }, t('priceTitle')),
            h('span', { className: 'ts-util-chip' }, t('priceUnit')),
          ),
          h(PriceTable, { t, peak }),
        ),
        h('div', { className: 'ts-util-foot' },
          t('priceSource').replace('{date}', PRICING.retrieved),
          peak.coverageYear === null ? ` · ${t('holidayUncovered')}` : '',
        ),
      );
    }

    /** 低余额提醒 Bento 卡：最低余额阈值配置与状态。 */
    function LowBalanceCard(props) {
      const t = props.t;
      const settings = props.settings ?? { threshold: 0, dismissed: '' };
      const active = settings.threshold > 0;
      return h('div', { className: `ts-card ts-util-card${props.pulse ? ' ts-card-pulse' : ''}` },
        h('div', null,
          h('div', { className: 'ts-util-head', style: { marginBottom: '12px' } },
            h('span', { className: 'ts-util-title' }, t('lowSettingsTitle')),
            h('span', { className: `ts-util-chip${active ? ' ts-util-chip-on' : ''}` },
              active ? t('lowAlertOn').replace('{n}', String(settings.threshold)) : t('lowAlertOff'),
            ),
          ),
          h(LowBalanceSettings, { t, settings, inputRef: props.inputRef }),
        ),
        h('div', { className: 'ts-util-foot' }, t('lowSettingsNote')),
      );
    }

    function TokenSpendPage({ t, store, tip }) {
      const [data, setData] = React.useState(null);
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState(null);
      const [selected, setSelected] = React.useState(null);
      const [heatFocused, setHeatFocused] = React.useState(false);
      const [hover, setHover] = React.useState(null);
      const [heatMetric, setHeatMetric] = React.useState('total');
      const [pulseUtil, setPulseUtil] = React.useState(false);
      const lowSettings = useLowBalanceSettings();
      const now = useNow(15_000);
      const peak = React.useMemo(() => peakState(now), [now]);
      const cardRef = React.useRef(null);
      const utilityRef = React.useRef(null);
      const thresholdInputRef = React.useRef(null);
      const pulseTimerRef = React.useRef(null);

      React.useEffect(() => () => {
        if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
      }, []);

      // 页面上所有悬停说明都走同一只浮窗（原生 title 不能设计、也不跟主题）。
      const hoverTip = (content) => ({
        onMouseEnter: (event) => tip.show(event.currentTarget, content),
        onMouseLeave: () => tip.hide(),
      });

      const load = React.useCallback(async (force) => {
        setLoading(true);
        setError(null);
        try {
          const body = await getJson(`/token-spend/summary${force ? '?refresh=1' : ''}`);
          setData(body);
          setSelected((prev) => {
            const list = Array.isArray(body.days) ? body.days : [];
            if (prev !== null && list.some((day) => day.date === prev)) return prev;
            const used = list.filter((day) => countersOf(day).total > 0);
            if (used.length > 0) return used[used.length - 1].date;
            return list.length > 0 ? list[list.length - 1].date : null;
          });
          // SWR：陈旧数据已经先上了屏，后台的重算完成后把数字悄悄换掉，
          // 不再让用户盯着加载态等一轮全量折叠。
          if (body.stale === true) {
            void getJson('/token-spend/summary?refresh=1')
              .then((fresh) => {
                if (!fresh || fresh.ok !== true) return;
                setData(fresh);
                setSelected((prev) => {
                  const list = Array.isArray(fresh.days) ? fresh.days : [];
                  if (prev !== null && list.some((day) => day.date === prev)) return prev;
                  return prev;
                });
              })
              .catch(() => {});
          }
        } catch (failure) {
          setError(String(failure?.message ?? failure));
        } finally {
          setLoading(false);
        }
      }, []);

      React.useEffect(() => {
        load(false);
      }, [load]);

      const jumpToUtility = () => {
        utilityRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
        setPulseUtil(false);
        queueMicrotask(() => setPulseUtil(true));
        if (pulseTimerRef.current !== null) window.clearTimeout(pulseTimerRef.current);
        pulseTimerRef.current = window.setTimeout(() => setPulseUtil(false), 1200);
        window.setTimeout(() => thresholdInputRef.current?.focus?.({ preventScroll: true }), 260);
      };

      const days = React.useMemo(() => (Array.isArray(data?.days) ? data.days : []), [data]);
      const totals = React.useMemo(() => countersOf(data?.totals), [data]);

      // Provenance line for the data card: which logs fed it and what was merged.
      const retainedDecor = data?.retainedDeleted && data.retainedDeleted.sessions > 0
        ? t('retained')
          .replace('{n}', fmtInt(data.retainedDeleted.sessions))
          .replace('{tokens}', fmtTokens(data.retainedDeleted.total))
        : '';
      const sourceNote = data === null
        ? ''
        : [
            t('sessions').replace('{n}', String(data.sessionCount ?? 0)),
            data.skipped > 0 ? t('skipped').replace('{n}', String(data.skipped)) : '',
            data.duplicates > 0 ? t('merged').replace('{n}', fmtInt(data.duplicates)) : '',
            retainedDecor,
          ].filter((part) => part.length > 0).join(' · ');
      const statusText = data === null
        ? null
        : data.stale === true
          ? t('refreshingShort')
          : t('lastUpdated').replace('{time}', fmtTime(data.generatedAt));
      const statusDetailTip = data !== null && data.stale === true
        ? { head: t('revalidating').replace('{time}', fmtTime(data.generatedAt)) }
        : null;

      const budget = data?.budget && typeof data.budget === 'object' ? data.budget : { tokens: 0, source: 'auto' };
      const budgetTokens = Number.isFinite(budget.tokens) ? budget.tokens : 0;
      const todayBlock = data?.today && typeof data.today === 'object'
        ? { total: Number(data.today.total) || 0, previous: Number(data.today.previous) || 0, calls: Number(data.today.calls) || 0 }
        : { total: 0, previous: 0, calls: 0 };
      const todayDelta = fmtDelta(todayBlock.total, todayBlock.previous);
      // The budget is a day budget, so the bar tracks today rather than all time.
      const rawBudgetRatio = budgetTokens > 0 ? todayBlock.total / budgetTokens : 0;
      const budgetRatio = Math.min(1, rawBudgetRatio);
      const budgetBarWidth = todayBlock.total > 0 ? Math.max(2, Math.round(budgetRatio * 100)) : 0;
      const budgetFillClass = rawBudgetRatio >= 1 ? 'ts-bar-fill ts-bar-fill-over'
        : rawBudgetRatio >= 0.85 ? 'ts-bar-fill ts-bar-fill-warn'
        : 'ts-bar-fill';
      const cacheHitRate = Number.isFinite(data?.cacheHitRate) ? data.cacheHitRate : 0;
      const grade = cacheHitRate >= 0.7 ? 'A' : cacheHitRate >= 0.5 ? 'B' : cacheHitRate >= 0.3 ? 'C' : 'D';
      const gradeClass = grade === 'A' || grade === 'B' ? 'ts-grade-pill-good'
        : grade === 'C' ? 'ts-grade-pill-mid'
        : 'ts-grade-pill-low';

      const heatValueOf = (counters) => {
        if (!counters) return 0;
        if (heatMetric === 'output') return counters.output;
        if (heatMetric === 'cacheRead') return counters.cacheRead;
        if (heatMetric === 'calls') return counters.calls;
        return counters.total;
      };

      const heatPeak = React.useMemo(() => {
        let max = 0;
        for (const day of days) {
          const counters = countersOf(day);
          const value = heatMetric === 'output' ? counters.output
            : heatMetric === 'cacheRead' ? counters.cacheRead
            : heatMetric === 'calls' ? counters.calls
            : counters.total;
          if (value > max) max = value;
        }
        return max;
      }, [days, heatMetric]);

      const window = React.useMemo(() => heatWindow(days), [days]);
      const grid = React.useMemo(() => buildGrid(window), [window]);

      const dayMap = React.useMemo(() => {
        const map = new Map();
        for (const day of days) {
          if (typeof day?.date === 'string') map.set(day.date, countersOf(day));
        }
        return map;
      }, [days]);

      // "7-day average" is a calendar average: quiet days count as zero, so a
      // week with two busy days is not reported as a busy week.
      const avg7 = React.useMemo(() => {
        const end = new Date();
        end.setHours(0, 0, 0, 0);
        let sum = 0;
        for (let offset = 0; offset < 7; offset += 1) {
          const date = new Date(end);
          date.setDate(end.getDate() - offset);
          sum += (dayMap.get(dateKey(date)) ?? emptyCounters()).total;
        }
        return sum / 7;
      }, [dayMap]);

      const peakDay = React.useMemo(() => {
        let best = null;
        for (const day of days) {
          if (best === null || countersOf(day).total > countersOf(best).total) best = day;
        }
        return best;
      }, [days]);

      const selectedIndex = selected === null ? -1 : days.findIndex((day) => day.date === selected);
      const selectedDay = selectedIndex >= 0 ? days[selectedIndex] : undefined;
      const selectedCounters = React.useMemo(
        () => (selected === null ? emptyCounters() : (dayMap.get(selected) ?? emptyCounters())),
        [dayMap, selected],
      );

      /** Where the selected day's tokens went, largest slice first. */
      const composition = React.useMemo(() => {
        const labels = {
          cacheRead: t('cacheRead'),
          input: t('inputTokens'),
          output: t('outputTokens'),
          cacheWrite: t('cacheWrite'),
        };
        const total = selectedCounters.total;
        return COMPOSITION
          .map((entry) => ({
            key: entry.key,
            color: entry.color,
            label: labels[entry.key],
            value: selectedCounters[entry.key] ?? 0,
            share: total > 0 ? (selectedCounters[entry.key] ?? 0) / total : 0,
          }))
          .filter((entry) => entry.value > 0);
      }, [selectedCounters, t]);

      /** The last 14 calendar days, empty days included, ending today. */
      const trend = React.useMemo(() => {
        const end = new Date();
        end.setHours(0, 0, 0, 0);
        const list = [];
        for (let offset = 13; offset >= 0; offset -= 1) {
          const date = new Date(end);
          date.setDate(end.getDate() - offset);
          const key = dateKey(date);
          list.push({ key, label: keyLabel(key), total: (dayMap.get(key) ?? emptyCounters()).total });
        }
        return list;
      }, [dayMap]);

      const trendPeak = React.useMemo(() => {
        let max = 0;
        for (const entry of trend) if (entry.total > max) max = entry.total;
        return max;
      }, [trend]);

      const trendTotal = React.useMemo(() => {
        let sum = 0;
        for (const entry of trend) sum += entry.total;
        return sum;
      }, [trend]);

      const selectedSessions = React.useMemo(() => {
        if (selected === null) return [];
        const list = Array.isArray(data?.sessions) ? data.sessions : [];
        const rows = [];
        for (const session of list) {
          const bucket = session?.days && typeof session.days === 'object' ? session.days[selected] : undefined;
          const counters = countersOf(bucket);
          if (counters.total <= 0) continue;
          const models = Array.isArray(bucket?.models) ? bucket.models : [];
          const topModel = models.length > 0 && typeof models[0].model === 'string' ? models[0].model : '';
          rows.push({ session, counters, model: topModel });
        }
        rows.sort((a, b) => b.counters.total - a.counters.total);
        return rows;
      }, [data, selected]);

      const modelRows = React.useMemo(() => {
        const source = selectedDay?.models;
        if (!Array.isArray(source)) return [];
        return source
          .map((entry) => ({
            model: typeof entry?.model === 'string' && entry.model.length > 0 ? entry.model : 'unknown',
            ...countersOf(entry),
          }))
          .filter((entry) => entry.total > 0)
          .sort((a, b) => b.total - a.total);
      }, [selectedDay]);

      // Day stepping follows the calendar shown by the heatmap, not the sparse
      // list of days that happen to have usage: with a single recorded day the
      // arrows were both disabled and looked broken.
      const bounds = React.useMemo(
        () => ({ start: window.firstMonday.getTime(), end: window.today.getTime() }),
        [window],
      );

      const shiftDay = (key, delta) => {
        const parsed = parseKey(key);
        if (parsed === undefined) return key;
        const next = new Date(parsed);
        next.setDate(parsed.getDate() + delta);
        const time = next.getTime();
        if (time < bounds.start || time > bounds.end) return key;
        return dateKey(next);
      };

      const canPrev = selected !== null && shiftDay(selected, -1) !== selected;
      const canNext = selected !== null && shiftDay(selected, 1) !== selected;

      /** The newest day that actually recorded usage, for the "latest" shortcut. */
      const latestUsedKey = React.useMemo(() => {
        for (let index = days.length - 1; index >= 0; index -= 1) {
          if (countersOf(days[index]).total > 0) return days[index].date;
        }
        return days.length > 0 ? days[days.length - 1].date : null;
      }, [days]);

      const moveDay = (delta) => {
        if (selected === null) return;
        const next = shiftDay(selected, delta);
        if (next !== selected) setSelected(next);
      };

      const TIP_WIDTH = 204;
      const TIP_HEIGHT = 114;
      const TIP_GAP = 6;
      const TIP_MARGIN = 6;

      const showHover = (cellState, element) => {
        if (cellState.future) return;
        const hostBox = cardRef.current?.getBoundingClientRect?.();
        const box = element?.getBoundingClientRect?.();
        if (hostBox === undefined || box === undefined) {
          setHover({ label: cellState.label, counters: countersOf(cellState.day), anchor: null });
          return;
        }
        const half = TIP_WIDTH / 2;
        const naturalX = box.left - hostBox.left + box.width / 2;
        const x = Math.min(
          Math.max(naturalX, half + TIP_MARGIN),
          Math.max(half + TIP_MARGIN, hostBox.width - half - TIP_MARGIN),
        );

        const below = box.bottom - hostBox.top + TIP_GAP;
        const above = box.top - hostBox.top - TIP_HEIGHT - TIP_GAP;
        let y;
        if (below + TIP_HEIGHT + TIP_MARGIN <= hostBox.height) y = below;
        else if (above >= TIP_MARGIN) y = above;
        else {
          const lowest = Math.max(TIP_MARGIN, hostBox.height - TIP_HEIGHT - TIP_MARGIN);
          y = Math.min(Math.max(below, TIP_MARGIN), lowest);
        }

        setHover({ label: cellState.label, counters: countersOf(cellState.day), anchor: { x, y } });
      };

      const gridHasSelected = heatFocused
        && selected !== null
        && grid.columns.some((col) => col.some((cellState) => !cellState.future && cellState.key === selected));

      const heatCell = (cellState) => {
        const counters = cellState.day === undefined ? undefined : countersOf(cellState.day);
        const value = heatValueOf(counters);
        const level = cellState.future ? 0 : intensity(value, heatPeak);
        const isFocusedCell = heatFocused && cellState.key === selected;
        // 颜色走类名而不是内联 style：内联会压过主题，浅色下就成了一片黑方块。
        const className = `ts-cell ${cellPaintClass(level)}${cellState.future ? ' ts-cell-future' : ''}${isFocusedCell ? ' ts-cell-selected' : ''}`;
        const ariaValue = heatMetric === 'calls' ? `${fmtInt(value)} ${t('calls')}` : `${fmtTokens(value)} ${t('tokens')}`;
        return h('button', {
          key: cellState.key,
          type: 'button',
          className,
          disabled: cellState.future,
          'aria-pressed': isFocusedCell,
          'aria-label': `${cellState.key} · ${ariaValue}`,
          onMouseEnter: cellState.future ? undefined : (event) => showHover(cellState, event.currentTarget),
          onMouseLeave: cellState.future ? undefined : () => setHover(null),
          onFocus: cellState.future ? undefined : (event) => showHover(cellState, event.currentTarget),
          onBlur: cellState.future ? undefined : () => setHover(null),
          onClick: (event) => {
            if (cellState.future) return;
            event.stopPropagation();
            if (heatFocused && selected === cellState.key) {
              setHeatFocused(false);
            } else {
              setSelected(cellState.key);
              setHeatFocused(true);
            }
          },
        });
      };

      const heatMetrics = [
        { id: 'total', label: t('metricTotal') },
        { id: 'output', label: t('metricOutput') },
        { id: 'cacheRead', label: t('metricCache') },
        { id: 'calls', label: t('metricCalls') },
      ];

      const hoverPrimaryValue = hover === null ? ''
        : heatMetric === 'calls' ? fmtInt(hover.counters.calls)
        : fmtTokens(heatValueOf(hover.counters));
      const hoverPrimaryUnit = heatMetric === 'calls' ? t('calls') : t('tokens');

      const heatmap = h(
        'div',
        {
          className: 'ts-card ts-heat-card',
          ref: cardRef,
          onMouseLeave: () => setHover(null),
          onClick: (event) => {
            if (heatFocused && !event.target?.closest?.('button')) setHeatFocused(false);
          },
        },
        h(
          'div',
          { className: 'ts-section-head' },
          h(
            'div',
            { className: 'ts-section-title-wrap' },
            h('span', { className: 'ts-section-title' }, t('heatmap')),
            h('span', { className: 'ts-section-hint' }, t('heatmapHint')),
          ),
          h(
            'div',
            { className: 'ts-seg', role: 'tablist', 'aria-label': t('heatmap') },
            ...heatMetrics.map((item) => h(
              'button',
              {
                key: item.id,
                type: 'button',
                role: 'tab',
                'aria-selected': heatMetric === item.id,
                className: `ts-seg-btn${heatMetric === item.id ? ' ts-seg-btn-on' : ''}`,
                onClick: () => {
                  setHeatMetric(item.id);
                  setHeatFocused(false);
                },
              },
              item.label,
            )),
          ),
        ),
        hover === null
          ? null
          : h(
              'div',
              {
                className: 'ts-tip',
                style: hover.anchor === null || hover.anchor === undefined
                  ? undefined
                  : { left: `${hover.anchor.x}px`, top: `${hover.anchor.y}px` },
              },
              h('div', { className: 'ts-tip-head' }, hover.label),
              h('div', { className: 'ts-tip-total' }, hoverPrimaryValue, h('span', {}, hoverPrimaryUnit)),
              hover.counters.total > 0
                ? h(
                    'div',
                    { className: 'ts-tip-rows' },
                    h('span', {}, `${t('inputTokens')} ${fmtTokens(hover.counters.input)}`),
                    h('span', {}, `${t('outputTokens')} ${fmtTokens(hover.counters.output)}`),
                    h('span', {}, `${t('cacheRead')} ${fmtTokens(hover.counters.cacheRead)}`),
                    h('span', {}, `${t('calls')} ${fmtInt(hover.counters.calls)}`),
                  )
                : h('div', { className: 'ts-tip-muted' }, t('noUsageThatDay')),
            ),
        h(
          'div',
          { className: 'ts-heat-body' },
          h(
            'div',
            { className: 'ts-heat' },
            h(
              'div',
              { className: 'ts-weekdays' },
              ...Array.from({ length: 7 }, (_, index) => h(
                'span',
                { key: `w${index}` },
                index === 0 ? t('weekdayMon') : index === 2 ? t('weekdayWed') : index === 4 ? t('weekdayFri') : '',
              )),
            ),
            h(
              'div',
              { className: gridHasSelected ? 'ts-grid ts-grid-has-sel' : 'ts-grid' },
              ...grid.columns.map((column, index) => h(
                'div',
                { key: `c${index}`, className: 'ts-col' },
                ...column.map(heatCell),
              )),
            ),
          ),
          h(
            'div',
            { className: 'ts-months', style: { gridTemplateColumns: `repeat(${grid.weeks}, minmax(0, 1fr))` } },
            ...grid.columns.map((column, index) => {
              const month = grid.months.find((entry) => entry.index === index);
              return h('span', { key: `m${index}`, className: 'ts-month' }, month ? month.label : '');
            }),
          ),
          h('div', { className: 'ts-heat-rail', 'aria-hidden': 'true' }),
        ),
        h(
          'div',
          { className: 'ts-heat-foot' },
          h(
            'div',
            { className: 'ts-legend' },
            ...[
              { label: t('legendLow'), level: 1 },
              { label: t('legendMid'), level: 2 },
              { label: t('legendHigh'), level: 3 },
              { label: t('legendPeak'), level: 4 },
            ].map((entry) => h(
              'div',
              { key: entry.label, className: 'ts-legend-item' },
              h('span', { className: `ts-legend-swatch ${cellPaintClass(entry.level)}` }),
              h('span', {}, entry.label),
            )),
          ),
          sourceNote.length > 0 ? h('div', { className: 'ts-meta-inline' }, sourceNote) : null,
        ),
      );

      const detailHead = h(
        'div',
        { className: 'ts-detail-head' },
        h(
          'div',
          { className: 'ts-detail-title' },
          h('span', { className: 'ts-detail-date' }, selected === null ? t('noSelection') : keyLabel(selected)),
          h(
            'div',
            { className: 'ts-stepper' },
            h(
              'button',
              { type: 'button', className: 'ts-step-btn', 'aria-label': t('prevDay'), disabled: !canPrev, onClick: () => moveDay(-1), ...hoverTip({ head: t('prevDay') }) },
              h(IconChevron, { dir: 'left' }),
            ),
            h(
              'button',
              { type: 'button', className: 'ts-step-btn', 'aria-label': t('nextDay'), disabled: !canNext, onClick: () => moveDay(1), ...hoverTip({ head: t('nextDay') }) },
              h(IconChevron, { dir: 'right' }),
            ),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'ts-btn',
              disabled: latestUsedKey === null || latestUsedKey === selected,
              onClick: () => {
                if (latestUsedKey !== null) setSelected(latestUsedKey);
              },
            },
            t('latestDay'),
          ),
        ),
        h(
          'div',
          { className: 'ts-detail-total' },
          selectedDay?.deletedSessions > 0
            ? h(
                'span',
                {
                  className: 'ts-detail-retained',
                  ...hoverTip({
                    head: t('dayRetained')
                      .replace('{n}', fmtInt(selectedDay.deletedSessions))
                      .replace('{tokens}', fmtTokens(selectedDay.deletedTotal ?? 0)),
                  }),
                },
                t('dayRetained')
                  .replace('{n}', fmtInt(selectedDay.deletedSessions))
                  .replace('{tokens}', fmtTokens(selectedDay.deletedTotal ?? 0)),
              )
            : null,
          h('strong', {}, fmtTokens(selectedCounters.total)),
          h('span', {}, t('tokens')),
        ),
      );

      const metrics = h(
        'div',
        { className: 'ts-metrics' },
        metricCell(t('inputTokens'), fmtTokens(selectedCounters.input)),
        metricCell(t('outputTokens'), fmtTokens(selectedCounters.output)),
        metricCell(t('cacheRead'), fmtTokens(selectedCounters.cacheRead)),
        metricCell(t('cacheWrite'), fmtTokens(selectedCounters.cacheWrite)),
        selectedCounters.reasoning > 0 ? metricCell(t('reasoning'), fmtTokens(selectedCounters.reasoning)) : null,
        metricCell(t('calls'), fmtInt(selectedCounters.calls)),
        metricCell(
          t('cacheHit'),
          fmtPercent(
            selectedCounters.cacheRead + selectedCounters.input + selectedCounters.cacheWrite > 0
              ? selectedCounters.cacheRead / (selectedCounters.cacheRead + selectedCounters.input + selectedCounters.cacheWrite)
              : 0,
          ),
          true,
        ),
      );

      const models = modelRows.length === 0
        ? null
        : h(
            'div',
            { className: 'ts-models' },
            h('div', { className: 'ts-subhead' }, t('models')),
            ...modelRows.slice(0, 8).map((entry) => {
              const name = typeof entry.model === 'string' && entry.model.length > 0 ? entry.model : 'unknown';
              const share = selectedCounters.total > 0 ? entry.total / selectedCounters.total : 0;
              return h(
                'div',
                { key: name, className: 'ts-model-row' },
                h('span', { className: 'ts-model-name', ...hoverTip({ head: name }) }, name),
                h('div', { className: 'ts-model-track' }, h('div', { className: 'ts-model-fill', style: { width: `${Math.max(2, share * 100)}%` } })),
                h('span', { className: 'ts-model-meta' }, `${fmtTokens(entry.total)} · ${fmtPercent(share)}`),
              );
            }),
          );

      const sessions = h(
        'div',
        null,
        h('div', { className: 'ts-subhead' }, `${t('daySessions')} · ${selectedSessions.length}`),
        selectedSessions.length === 0
          ? h('div', { className: 'ts-muted' }, t('noUsageThatDay'))
          : h(
              'div',
              { className: 'ts-table' },
              h(
                'div',
                { className: 'ts-row ts-row-head' },
                h('span', {}, t('session')),
                h('span', { className: 'ts-row-model' }, t('model')),
                h('span', { className: 'ts-num' }, t('dayTotal')),
                h('span', { className: 'ts-num' }, t('share')),
              ),
              ...selectedSessions.map(({ session, counters, model }) => {
                const share = selectedCounters.total > 0 ? counters.total / selectedCounters.total : 0;
                return h(
                  'div',
                  { key: String(session.id), className: 'ts-row' },
                  h(
                    'div',
                    { className: 'ts-session-main' },
                    h(
                      'span',
                      {
                        className: 'ts-session-title',
                        ...hoverTip({ head: session.title === null || session.title === undefined ? String(session.id) : session.title }),
                      },
                      session.title === null || session.title === undefined ? String(session.id) : session.title,
                    ),
                    h('span', { className: 'ts-session-cwd', ...hoverTip({ head: session.cwd ?? '—' }) }, session.cwd ?? '—'),
                  ),
                  h(
                    'span',
                    {
                      className: 'ts-session-model ts-row-model',
                      ...hoverTip({ head: model.length > 0 ? model : '—' }),
                    },
                    model.length > 0 ? model : '—',
                  ),
                  h('span', { className: 'ts-num' }, fmtTokens(counters.total)),
                  h('span', { className: 'ts-num ts-num-muted' }, fmtPercent(share)),
                );
              }),
            ),
      );

      const compositionBlock = composition.length === 0
        ? null
        : h(
            'div',
            { className: 'ts-comp' },
            h(
              'div',
              { className: 'ts-comp-head' },
              h('span', { className: 'ts-comp-title' }, t('composition')),
              h('span', { className: 'ts-comp-total' }, `${fmtTokens(selectedCounters.total)} ${t('tokens')}`),
            ),
            h(
              'div',
              { className: 'ts-comp-bar' },
              ...composition.map((entry) => h('div', {
                key: entry.key,
                className: 'ts-comp-seg',
                style: { width: `${Math.max(1, entry.share * 100)}%`, backgroundColor: entry.color },
              })),
            ),
            h(
              'div',
              { className: 'ts-comp-legend' },
              ...composition.map((entry) => h(
                'span',
                { key: entry.key, className: 'ts-comp-item' },
                h('span', { className: 'ts-comp-dot', style: { backgroundColor: entry.color } }),
                h('span', {}, entry.label),
                h('b', {}, fmtTokens(entry.value)),
                h('span', { className: 'ts-comp-pct' }, fmtPercent(entry.share)),
              )),
            ),
          );

      const detail = h(
        'div',
        { className: 'ts-card' },
        detailHead,
        metrics,
        compositionBlock,
        h('div', { className: 'ts-body' }, selectedCounters.total <= 0 ? h('div', { className: 'ts-muted' }, t('noUsageThatDay')) : models, sessions),
      );

      const trendCard = h(
        'div',
        { className: 'ts-card ts-trend-card' },
        h(
          'div',
          { className: 'ts-trend-strip' },
          h(
            'div',
            { className: 'ts-trend-side' },
            h('span', { className: 'ts-trend-kicker' }, t('trend')),
            h('span', { className: 'ts-trend-figure' }, fmtTokens(trendTotal)),
            h('span', { className: 'ts-trend-sub' }, t('trendAvg').replace('{tokens}', fmtTokens(trendTotal / 14))),
          ),
          h(
            'div',
            { className: 'ts-trend-center' },
            h(
              'div',
              { className: 'ts-trend-bars' },
              ...trend.map((entry) => {
                const ratio = trendPeak > 0 ? entry.total / trendPeak : 0;
                const isSelected = entry.key === selected;
                const barHeight = entry.total > 0 ? `${Math.max(14, Math.round(ratio * 100))}%` : '7px';
                const barMix = Math.round(28 + ratio * 72);
                return h(
                  'button',
                  {
                    key: entry.key,
                    type: 'button',
                    className: `ts-trend-col${isSelected ? ' ts-trend-col-on' : ''}`,
                    'aria-label': `${entry.label} · ${fmtTokens(entry.total)} ${t('tokens')}`,
                    onClick: () => setSelected(entry.key),
                    ...hoverTip({
                      head: entry.label,
                      rows: [{ label: t('tokens'), value: fmtTokens(entry.total) }],
                    }),
                  },
                  h('span', {
                    className: 'ts-trend-bar',
                    style: {
                      height: barHeight,
                      background: isSelected || entry.total <= 0
                        ? undefined
                        : `color-mix(in srgb, var(--ts-bar-hi) ${barMix}%, transparent)`,
                    },
                  }),
                );
              }),
            ),
            h('div', { className: 'ts-trend-rail', 'aria-hidden': 'true' }),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'ts-trend-side ts-trend-side-right ts-trend-side-btn',
              disabled: peakDay === null,
              onClick: () => {
                if (peakDay !== null) setSelected(peakDay.date);
              },
              ...(peakDay
                ? hoverTip({
                    head: t('peakDay'),
                    rows: [{ label: keyLabel(peakDay.date), value: fmtTokens(countersOf(peakDay).total) }],
                  })
                : {}),
            },
            h('span', { className: 'ts-trend-kicker' }, t('peakDay')),
            h('span', { className: 'ts-trend-figure' }, peakDay ? fmtTokens(countersOf(peakDay).total) : '—'),
            h('span', { className: 'ts-trend-sub' }, peakDay ? keyLabel(peakDay.date) : '—'),
          ),
        ),
      );

      const heroCard = h(
        'div',
        { className: 'ts-card ts-hero-main' },
        h(
          'div',
          { className: 'ts-hero-top' },
          h(
            'div',
            { className: 'ts-hero-kicker' },
            h('span', null, t('today')),
            h(
              'span',
              {
                className: 'ts-hero-delta',
                style: {
                  color: todayDelta === null
                    ? 'var(--dsw-alias-label-tertiary)'
                    : (todayDelta.startsWith('-') ? 'var(--ts-green)' : 'var(--ts-amber)'),
                },
              },
              todayDelta === null ? t('yesterdayNone') : `${t('vsYesterday')} ${todayDelta}`,
            ),
          ),
          h(
            'div',
            { className: 'ts-hero-headline' },
            h(
              'div',
              { className: 'ts-hero-big' },
              h('strong', null, fmtTokens(todayBlock.total)),
              h('span', null, t('tokens')),
            ),
            budgetTokens > 0
              ? h(
                  'span',
                  {
                    className: 'ts-hero-right-meta',
                    ...hoverTip({
                      head: t('dailyBudget'),
                      rows: [
                        { label: t('dailyBudget'), value: fmtTokens(budgetTokens) },
                        { label: t('share'), value: fmtPercent(budgetRatio) },
                      ],
                    }),
                  },
                  t('budgetUsed').replace('{pct}', fmtPercent(budgetRatio)),
                )
              : null,
          ),
          h(
            'div',
            {
              className: 'ts-bar',
              ...(budgetTokens > 0
                ? hoverTip({
                    head: t('dailyBudget'),
                    rows: [
                      { label: t('today'), value: fmtTokens(todayBlock.total) },
                      { label: t('dailyBudget'), value: fmtTokens(budgetTokens) },
                      { label: t('share'), value: fmtPercent(budgetRatio) },
                    ],
                  })
                : {}),
            },
            h('div', { className: budgetFillClass, style: { width: `${budgetBarWidth}%` } }),
          ),
          h(
            'div',
            { className: 'ts-bar-meta' },
            h('span', null, budgetTokens > 0 ? `${t('dailyBudget')} ${fmtTokens(budgetTokens)}` : ''),
            h('span', null, t('todayCallsCount').replace('{n}', fmtInt(todayBlock.calls))),
          ),
        ),
        h(
          'div',
          { className: 'ts-hero-subgrid' },
          h(
            'div',
            {
              className: 'ts-hero-stat',
              ...(peakDay
                ? hoverTip({
                    head: t('peakDay'),
                    rows: [{ label: keyLabel(peakDay.date), value: fmtTokens(countersOf(peakDay).total) }],
                  })
                : {}),
            },
            h('div', { className: 'ts-hero-stat-label' }, t('avg7')),
            h('div', { className: 'ts-hero-stat-val' }, fmtTokens(avg7)),
          ),
          h(
            'div',
            {
              className: 'ts-hero-stat',
              ...hoverTip({
                head: t('cacheHit'),
                rows: [{ label: t('cacheRead'), value: fmtTokens(totals.cacheRead) }],
              }),
            },
            h('div', { className: 'ts-hero-stat-label' }, t('cacheHit')),
            h(
              'div',
              { className: 'ts-hero-stat-val' },
              h('span', null, fmtPercent(cacheHitRate)),
              h('span', { className: `ts-grade-pill ${gradeClass}` }, grade),
            ),
          ),
          h(
            'div',
            {
              className: 'ts-hero-stat',
              ...hoverTip({
                head: t('totalAllInHint'),
                rows: [
                  { label: t('inputTokens'), value: fmtTokens(totals.input) },
                  { label: t('outputTokens'), value: fmtTokens(totals.output) },
                  { label: t('cacheRead'), value: fmtTokens(totals.cacheRead) },
                  { label: t('cacheWrite'), value: fmtTokens(totals.cacheWrite) },
                ],
              }),
            },
            h('div', { className: 'ts-hero-stat-label' }, t('totalAllIn')),
            h('div', { className: 'ts-hero-stat-val' }, fmtTokens(totals.total)),
          ),
        ),
      );

      const accountCard = store === undefined ? null : h(AccountBentoCard, {
        t,
        store,
        tip,
        now,
        peak,
        today: todayBlock,
      });

      const utilityRow = h(
        'div',
        { className: 'ts-bento-utility', ref: utilityRef },
        h(TariffPricingCard, { t, peak, pulse: pulseUtil }),
        h(LowBalanceCard, { t, settings: lowSettings, pulse: pulseUtil, inputRef: thresholdInputRef }),
      );

      const topBento = data !== null && totals.total > 0
        ? h(
            'div',
            { className: `ts-bento-top${accountCard === null ? ' ts-bento-top-solo' : ''}` },
            heroCard,
            accountCard,
          )
        : accountCard;

      const body = data === null
        ? h(
            React.Fragment,
            null,
            error === null
              ? h('div', { className: 'ts-card ts-loading-card' }, h('span', { className: 'ts-spinner', 'aria-hidden': 'true' }), h('span', null, t('loading')))
              : null,
            accountCard,
            utilityRow,
          )
        : totals.total <= 0
          ? h(
              React.Fragment,
              null,
              accountCard,
              h('div', { className: 'ts-card' }, h('div', { className: 'ts-muted', style: { padding: '22px' } }, t('empty'))),
              utilityRow,
            )
          : h(React.Fragment, null, topBento, trendCard, heatmap, detail, utilityRow);

      return h(
        'div',
        { className: 'ts-page' },
        h(
          'div',
          { className: 'ts-head' },
          h('div', { className: 'ts-title' }, t('title')),
          h(
            'div',
            { className: 'ts-toolbar' },
            loading
              ? h('span', { className: 'ts-status' }, t('refreshingShort'))
              : statusText !== null
                ? h('span', { className: 'ts-status', ...(statusDetailTip !== null ? hoverTip(statusDetailTip) : {}) }, statusText)
                : null,
            h(
              'button',
              {
                type: 'button',
                className: `ts-circle-btn${loading ? ' ts-circle-btn-spin' : ''}`,
                'aria-label': t('refresh'),
                disabled: loading,
                onClick: () => load(true),
                ...hoverTip({ head: t('refresh') }),
              },
              h(IconRefresh),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'ts-circle-btn',
                'aria-label': t('settingsTip'),
                onClick: jumpToUtility,
                ...hoverTip({ head: t('settingsTip') }),
              },
              h(IconSettings),
              lowSettings.threshold > 0 ? h('span', { className: 'ts-circle-dot', 'aria-hidden': 'true' }) : null,
            ),
          ),
        ),
        error !== null ? h('div', { className: 'ts-status-banner' }, `${t('loadFailed')}${error}`) : null,
        body,
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, dicts), 'dsh-spend-ledger: dictionaries');
        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.plugin = PLUGIN_ID;
          style.dataset.pluginCss = 'dsh-spend-ledger/main';
          style.textContent = css;
          document.head.appendChild(style);
          return () => style.remove();
        }, 'dsh-spend-ledger: styles');
        const t = ctx.locale.bind(NS);
        installNavIcon(ctx, () => t('nav'));

        // 账号数据是可选依赖：没有账号插件时只缺余额与账号信息，其余功能照常。
        const account = createAccountStore();
        ctx.inject(['accountUi'], (scope) => scope.effect(() => {
          const detach = account.attach(scope);
          const pull = (force) => {
            if (document.visibilityState === 'hidden') return;
            void account.refresh(force);
          };
          pull(false);
          const timer = window.setInterval(() => pull(false), BALANCE_REFRESH_MS);
          const onFocus = () => pull(false);
          const onVisible = () => {
            if (document.visibilityState === 'visible') pull(false);
          };
          window.addEventListener('focus', onFocus);
          document.addEventListener('visibilitychange', onVisible);
          return () => {
            window.clearInterval(timer);
            window.removeEventListener('focus', onFocus);
            document.removeEventListener('visibilitychange', onVisible);
            detach();
            account.detach();
          };
        }, 'dsh-spend-ledger: account balance source'));

        // 悬停浮窗：一个 body 级 fixed 层，插件卸载时一起摘掉。
        const tip = createTipLayer();
        ctx.effect(() => () => tip.dispose(), 'dsh-spend-ledger: hover tip');

        // 左栏底部、`已登录 DeepSeek` 那一行上方：与 Qoder 额度卡同一槽位，order 30 排在它之后。
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'token-spend-balance',
          order: 30,
          locale: NS,
          inject: () => ({ store: account }),
        }, (props) => h(PluginBoundary, null, h(SidebarBalanceCard, props))));

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'token-spend',
          order: 55,
          label: () => t('nav'),
          locale: NS,
          inject: () => ({ t }),
        }, () => h(PluginBoundary, null, h(TokenSpendPage, { t, store: account, tip }))));
      },
    };
  },
});
