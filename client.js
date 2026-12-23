window.__ModuleLoader__.load({
  id: 'dsh-spend-ledger',
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    const h = React.createElement;
    const PLUGIN_ID = 'dsh-spend-ledger';
    // Matches the component declared by cordis.patch.yml.
    const SPEND_ROW_KEY = PLUGIN_ID + '#spend-ledger';
    const NS = 'dsh-spend-ledger';
    /** 单次 Host 请求的超时时间：路由挂住时不能让页面一直停在加载态。 */
    const REQUEST_TIMEOUT_MS = 30_000;
    /** Host 返回 stale 后等后台重算结果的延迟；只补取一次普通 summary，不再追打 refresh=1。 */
    const STALE_RETRY_MS = 1_500;
    /** 页面重新可见或获得焦点时，距上次成功加载超过该阈值才静默重取。 */
    const PAGE_REFRESH_MS = 60_000;

    const dicts = {
      zh: {
        nav: '消耗',
        rowConfigNote: '用量统计和提醒设置在「设置 → 消耗」。',
        title: '消耗',
        sectionIntro: '查看 DSH 记录的模型用量、统计趋势和账户余额。',
        totalAllIn: '总处理量',
        totalAllInHint: '输入 + 缓存读取 + 缓存写入 + 输出',
        today: '今日用量',
        vsYesterday: '较昨日',
        yesterdayNone: '昨日无记录',
        composition: '用量构成',
        compositionGap: '总量 {total}，四类合计 {parts}，差额 {diff}',
        share: '占比',
        trend: '最近 14 天',
        merged: '已按消息 ID 合并 {n} 条重复记录',
        retained: '含已删除会话 {n} 个 · {tokens}',
        legacySummary: '旧版汇总，未逐笔核对',
        historyNotSaved: '尚未保存历史',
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
        modelOthers: '其他 {n} 个模型',
        empty: '还没有可统计的用量记录，开始一次对话即可。',
        loading: '正在统计本机的会话日志…',
        loadFailed: '加载失败：',
        refresh: '刷新',
        sessions: '{n} 个会话',
        skipped: '（{n} 个会话日志无法读取，已跳过）',
        refreshOk: '刷新成功',
        refreshFail: '刷新失败',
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
        effectsTitle: '界面效果',
        effectsDrag: '按钮拖拽形变',
        effectsDragHint: '拖动刷新与设置按钮时按方向拉伸',
        effectsPress: '卡片按压倾斜',
        effectsPressHint: '鼠标压到卡片角落时那一角向内沉',
        lowThresholdLabel: '最低余额',
        lowThresholdDown: '降低最低余额',
        lowThresholdUp: '提高最低余额',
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
        priceOutput: '输出',
        accountTitle: '账户',
        dailyBudget: '日预算',
        budgetUsed: '已用 {pct}',
        budgetAuto: '推算',
        budgetAutoHint: '按最近 14 天用量的九成位估算，向上取整',
        monthLabel: '{m}月',
        renderFailed: '消耗页渲染失败：{msg}',
        timeoutError: '请求超时（{s} 秒），请稍后重试',
        trendAvg: '日均 {tokens}',
        metricTotal: '总用量',
        metricOutput: '输出',
        metricCache: '缓存',
        metricCalls: '请求',
        settingsTip: '查看官方价格与低余额提醒',
        lowAlertOn: '低于 ¥{n} 提醒',
        lowAlertOff: '未开启',
        peakPeriodLabel: '当前时段',
        todayCallsCount: '今日 {n} 次请求',
        priceHitShort: '命中',
        priceMissShort: '未命中',
        peakWindowShort: '09–12 / 14–18 高峰',
        todayUsedShort: '今日已用 {tokens}',
      },
      en: {
        nav: 'Spend',
        rowConfigNote: 'Find usage statistics and reminder settings under Settings → Spend.',
        title: 'Spend',
        sectionIntro: 'Review model usage recorded by DSH, usage trends, and your account balance.',
        totalAllIn: 'Total processed',
        totalAllInHint: 'input + cache read + cache write + output',
        today: 'Today',
        vsYesterday: 'vs yesterday',
        yesterdayNone: 'nothing yesterday',
        composition: 'Composition',
        compositionGap: 'total {total}, four parts {parts}, difference {diff}',
        share: 'share',
        trend: 'Last 14 days',
        merged: '{n} duplicate records merged by message id',
        retained: 'includes {n} deleted sessions · {tokens}',
        legacySummary: 'Legacy summary, individual calls not verified',
        historyNotSaved: 'History not saved',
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
        modelOthers: 'Other {n} models',
        empty: 'No usage recorded yet — start a conversation first.',
        loading: 'Folding local session logs…',
        loadFailed: 'Failed to load: ',
        refresh: 'Refresh',
        sessions: '{n} sessions',
        skipped: ' ({n} unreadable session logs skipped)',
        refreshOk: 'Refreshed',
        refreshFail: 'Refresh failed',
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
        effectsTitle: 'Motion',
        effectsDrag: 'Button drag stretch',
        effectsDragHint: 'Stretch the refresh and settings buttons as you drag them',
        effectsPress: 'Card press tilt',
        effectsPressHint: 'The corner under the pointer sinks into the screen',
        lowThresholdLabel: 'Minimum balance',
        lowThresholdDown: 'Decrease minimum balance',
        lowThresholdUp: 'Increase minimum balance',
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
        priceOutput: 'Output',
        accountTitle: 'Account',
        dailyBudget: 'Daily budget',
        budgetUsed: '{pct} used',
        budgetAuto: 'estimated',
        budgetAutoHint: 'estimated from the 90th percentile of the last 14 days, rounded up',
        monthLabel: '{m}',
        renderFailed: 'Spend page failed to render: {msg}',
        timeoutError: 'Request timed out after {s}s — please try again',
        trendAvg: 'Avg {tokens}/d',
        metricTotal: 'All',
        metricOutput: 'Output',
        metricCache: 'Cache',
        metricCalls: 'Calls',
        settingsTip: 'Official pricing & low-balance alert',
        lowAlertOn: 'Below ¥{n}',
        lowAlertOff: 'Off',
        peakPeriodLabel: 'Current tariff',
        todayCallsCount: '{n} requests today',
        priceHitShort: 'Hit',
        priceMissShort: 'Miss',
        peakWindowShort: 'Peak 09–12 / 14–18',
        todayUsedShort: 'Today {tokens}',
      },
    };

    const css = `
/* ==========================================================================
   消耗 · Apple Liquid Glass Bento UI (双主题自适应：深色 / 浅色)
   宿主切主题靠 body[data-ds-dark-theme]：
     - 深色写在 .ts-page / body[data-ds-dark-theme] .ts-page
     - 浅色写在 body:not([data-ds-dark-theme]) .ts-page
   ========================================================================== */
/* Sidebar tooltips keep their compact floating surface. Spending page callouts
   and their body-mounted tooltip share the card paint below. */
body,
body[data-ds-dark-theme] {
  --ts-float-bg: rgba(24, 26, 33, 0.93);
  --ts-float-border: rgba(255, 255, 255, 0.14);
  --ts-float-shadow: 0 14px 34px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.12);
  --ts-float-blur: blur(22px) saturate(180%);
}
body:not([data-ds-dark-theme]) {
  --ts-float-bg: rgba(255, 255, 255, 0.96);
  --ts-float-border: rgba(15, 23, 42, 0.11);
  --ts-float-shadow: 0 14px 32px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --ts-float-blur: blur(22px) saturate(180%);
}
.ts-page, .tstip[data-spend-page] {
  --ts-card-bg: var(--ts-card-light), var(--ts-card-tint);
  --ts-card-light: linear-gradient(180deg, rgba(255, 255, 255, 0.058) 0%, rgba(255, 255, 255, 0.02) 100%);
  --ts-card-tint: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, #0b0c10);
  --ts-glass-light: var(--ts-card-light);
  --ts-glass-shadow-alpha: 0.20;
  --ts-card-border: rgba(255, 255, 255, 0.11);
  --ts-card-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 -1px 0 rgba(0, 0, 0, 0.24);
  --ts-card-shadow: 0 10px 30px rgba(0, 0, 0, 0.24), 0 1px 2px rgba(0, 0, 0, 0.22);
}
.ts-page,
body[data-ds-dark-theme] .ts-page {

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
  --ts-input-bg: rgba(255, 255, 255, 0.055);
  --ts-input-bg-focus: rgba(255, 255, 255, 0.085);
}

body:not([data-ds-dark-theme]) .ts-page,
body:not([data-ds-dark-theme]) .tstip[data-spend-page] {
  --ts-card-bg: var(--ts-card-light), var(--ts-card-tint);
  --ts-card-light: linear-gradient(180deg, rgba(255, 255, 255, 0.94) 0%, rgba(248, 250, 253, 0.88) 100%);
  --ts-card-tint: var(--dsw-alias-bg-layer-1);
  --ts-glass-light: linear-gradient(180deg, rgba(255,255,255,.18), rgba(248,250,253,.09));
  --ts-glass-shadow-alpha: 0.085;
  --ts-card-border: rgba(15, 23, 42, 0.085);
  --ts-card-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.96);
  --ts-card-shadow: 0 6px 22px rgba(15, 23, 42, 0.045), 0 1px 3px rgba(15, 23, 42, 0.04);
}
body:not([data-ds-dark-theme]) .ts-page {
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
  --ts-input-bg: rgba(15, 23, 42, 0.036);
  --ts-input-bg-focus: #ffffff;
}

@keyframes ts-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 翻页数字：旧字符向上推出、新字符从下方顶进，只有变化的那一位动。
   位移是 115% 而不是 100%：字形墨迹比行盒高（34px 字号下墨迹 44px、行盒
   39.44px），只挪 100% 会在窗口边缘留下一小截旧数字。 */
@keyframes ts-flip-up {
  from { transform: translateY(0); }
  to { transform: translateY(-115%); }
}
@keyframes ts-flip-in {
  from { transform: translateY(115%); }
  to { transform: translateY(0); }
}
/*
 * 浮层进/退场共用的一组动画：只动 opacity 与独立的 scale 属性，不碰 transform。
 * 这样带 transform: translateX(-50%) 的浮层（.ts-tip）和普通浮层都能直接套用，
 * 不会互相覆盖。时间都控制在 140–200ms：够看到「浮起」，又不拖沓。
 */
@keyframes ts-float-in {
  from { opacity: 0; scale: 0.96; }
  to { opacity: 1; scale: 1; }
}
@keyframes ts-float-out {
  from { opacity: 1; scale: 1; }
  to { opacity: 0; scale: 0.97; }
}
/* 行高写在容器上，静态字符与翻页窗口共用同一套行盒，基线才对得齐。
   窗口不能加 padding：绝对定位的旧字符以 padding box 定位、新字符以 content box
   定位，一旦有 padding 两者就会错开几十分之一 em。 */
.ts-flip { display: inline-flex; align-items: baseline; font-variant-numeric: tabular-nums; line-height: 1.16; }
.ts-flip-static { display: inline-block; }
.ts-flip-cell {
  position: relative;
  display: inline-block;
  overflow: hidden;
}
.ts-flip-out,
.ts-flip-in { display: block; }
/* 新字符留在正常流里，窗口宽度由它决定；旧字符绝对定位盖在上面往上滑。
   fill-mode 必须是 forwards：动画结束后旧字符要停在窗口外，否则它会弹回原位
   永久盖住新数字。 */
.ts-flip-in { animation: ts-flip-in 260ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards; }
.ts-flip-out {
  position: absolute;
  inset: 0;
  animation: ts-flip-up 260ms cubic-bezier(0.22, 0.61, 0.36, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .ts-flip-in, .ts-flip-out { animation: none; }
  .ts-flip-out { display: none; }
  .ts-flip-in { position: static; }
}

.ts-page {
  container-type: inline-size;
  container-name: ts-page;
  display: flex;
  flex-direction: column;
  gap: 14px;
  /* Native Models and Agent Presets start at the shared slot's top edge. */
  padding: 0 4px 32px;
  color: var(--dsw-alias-label-primary);
}
/* The heading inherits the host font; the cards and their controls keep
   the ledger's existing typography. */
.ts-page > :not(.ts-head), .ts-toolbar {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* 宿主主题若全局设了 corner-shape: squircle，显式保住真圆形和真胶囊形 */
.ts-btn,
.ts-circle-btn,
.ts-circle-dot,
.ts-bar,
.ts-bar-fill,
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
  --ts-title-size: 16px;
  --ts-title-leading: 24px;
  --ts-title-ink-offset: 2px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 0 2px 10px;
}
.ts-head:lang(zh) { --ts-title-ink-offset: 1px; }
.ts-section-heading { display: grid; gap: 4px; min-width: 0; }
.ts-config-note { margin: 0; font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-secondary); }
.ts-title, .ts-section-intro { margin: 0; }
.ts-title { font-size: var(--ts-title-size); line-height: var(--ts-title-leading); font-weight: 500; color: var(--dsw-alias-label-primary); }
.ts-section-intro { font-size: 14px; line-height: 22px; font-weight: 400; color: var(--dsw-alias-label-tertiary); overflow-wrap: anywhere; }

.ts-toolbar {
  /* Align the controls with the first glyph's ink, not its taller line box. */
  margin-block-start: calc((var(--ts-title-leading) - var(--ts-title-size)) / 2 + var(--ts-title-ink-offset));
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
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
/* CSS 按下内缩只作兜底（动效关闭或减少动态效果时）；动效开启时 pointerdown
   即加 .ts-jelly，按压内缩与拖拽回弹统一交给 JS 弹簧，避免两套 transform 切换跳变。 */
.ts-circle-btn:not(.ts-jelly):active:not(:disabled) { transform: scale(0.94); }
.ts-circle-btn:disabled { opacity: 0.4; cursor: default; }
.ts-circle-btn svg { width: 15px; height: 15px; display: block; }

/*
 * 刷新按钮的符号切换：三个图标层叠在同一个 15px 位置上。
 * 非当前层的图标缩小并向回旋转（-72°），当前层放大到 1、转正；
 * 透明度与 transform 同时过渡，读起来像「转着变成另一个符号」。
 * 加载中只让 refresh 层的 svg 自旋（animation 挂在内层，和外层的过渡互不影响）。
 */
.ts-refresh-glyph { position: relative; display: block; width: 15px; height: 15px; }
.ts-refresh-ico {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: rotate(-72deg) scale(0.45);
  transition: opacity 180ms ease, transform 320ms cubic-bezier(0.34, 1.4, 0.64, 1);
  pointer-events: none;
}
.ts-refresh-ico svg { width: 15px; height: 15px; display: block; }
.ts-refresh-idle .ts-refresh-ico[data-ico='refresh'],
.ts-refresh-loading .ts-refresh-ico[data-ico='refresh'],
.ts-refresh-ok .ts-refresh-ico[data-ico='check'],
.ts-refresh-fail .ts-refresh-ico[data-ico='cross'] {
  opacity: 1;
  transform: rotate(0deg) scale(1);
}
.ts-refresh-loading .ts-refresh-ico[data-ico='refresh'] svg {
  animation: ts-spin 0.85s linear infinite;
}
.ts-refresh-ok { color: var(--ts-green); }
.ts-refresh-fail { color: var(--ts-red); }
/* 加载中保持图标清晰：默认 disabled 会把整颗按钮压到 40% 透明。 */
.ts-refresh-btn:disabled { opacity: 0.92; cursor: progress; }
@media (prefers-reduced-motion: reduce) {
  .ts-refresh-ico { transition: none; }
  .ts-refresh-loading .ts-refresh-ico[data-ico='refresh'] svg { animation: none; }
}

/*
 * 果冻按钮形变。
 *
 * 矩阵沿拉伸轴缩放 u·s、垂直轴缩放 u/s：s 是面积守恒的拉伸倍率（拉长纵向、
 * 压扁横向），u 是均匀缩放（按压内缩 0.94），合成后旋转到任意方向 θ。
 * 位移与形变全走 transform，不触发布局；逐帧矩阵由 useJellyDrag 的解析弹簧
 * 驱动。ts-jelly 类与 data-jelly 属性双标记防止 React 重写 className 时丢掉
 * 过渡屏蔽。
 */
.ts-circle-btn { transform-origin: 50% 50%; will-change: transform; touch-action: none; user-select: none; -webkit-user-select: none; }
.ts-circle-btn.ts-jelly, .ts-circle-btn[data-jelly] { transition: none; }
@media (prefers-reduced-motion: reduce) {
  .ts-circle-btn.ts-jelly, .ts-circle-btn[data-jelly] { transform: none !important; }
}


/* ---------- 工具栏设置浮层 ---------- */
.ts-tool-anchor { position: relative; display: inline-flex; }
/* One spring value drives the skin, the original gear and the reveal.
   Only the absolutely positioned skin changes size; text is never stretched. */
@property --ts-gear-open {
  syntax: '<number>';
  initial-value: 0;
  inherits: true;
}
@property --ts-gear-rebound {
  syntax: '<number>';
  initial-value: 1;
  inherits: true;
}
@property --ts-gear-fill {
  syntax: '<color>';
  initial-value: transparent;
  inherits: true;
}
@property --ts-gear-stroke {
  syntax: '<color>';
  initial-value: transparent;
  inherits: true;
}
.ts-tool-anchor {
  --ts-gear-open: 0;
  --ts-gear-rebound: 1;
  --ts-gear-fill: var(--ts-pill-bg);
  --ts-gear-stroke: var(--ts-pill-border);
  --ts-gear-bevel: inset 0 1px 0 rgba(255,255,255,.10);
  transition: --ts-gear-fill 140ms ease, --ts-gear-stroke 140ms ease;
}
.ts-tool-anchor:has(> .ts-circle-btn:hover:not(:disabled)) {
  --ts-gear-fill: var(--ts-pill-bg-hover);
  --ts-gear-stroke: var(--ts-pill-active-border);
}
.ts-tool-anchor > .ts-circle-btn,
.ts-tool-anchor > .ts-circle-btn:hover:not(:disabled) {
  background: var(--ts-gear-fill);
  border-color: var(--ts-gear-stroke);
  box-shadow: var(--ts-gear-bevel);
  /* Hover paint animates on the anchor, for the button AND returning skin.
     Restoring the button itself must never reanimate from transparent. */
  transition: transform 120ms ease;
}
.ts-tool-anchor > .ts-circle-btn.ts-jelly, .ts-tool-anchor > .ts-circle-btn[data-jelly] { transition: none; }
@media (prefers-reduced-motion: reduce) {
  .ts-tool-anchor, .ts-tool-anchor > .ts-circle-btn { transition: none; }
}
.ts-settings-gear-face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: inherit;
  corner-shape: round;
  pointer-events: none;
  scale: var(--ts-gear-rebound);
}
.ts-tool-anchor > .ts-circle-btn:focus-visible { outline: none; }
.ts-tool-anchor > .ts-circle-btn:focus-visible .ts-settings-gear-face {
  /* This is the same element and ring on both sides of the handoff. */
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--ts-blue));
  outline-offset: 2px;
}
.ts-tool-anchor[data-present] { z-index: 20; }
.ts-tool-anchor[data-present] > .ts-circle-btn,
.ts-tool-anchor[data-present] > .ts-circle-btn:hover:not(:disabled) {
  z-index: 1;
  background: transparent;
  border-color: transparent;
  box-shadow: none;
  opacity: clamp(0, calc((0.42 - var(--ts-gear-open)) * 4), 1);
}
.ts-settings-pop {
  position: absolute;
  left: var(--ts-pop-x, auto);
  right: 0;
  top: var(--ts-pop-y, calc(100% + 8px));
  width: var(--ts-pop-w, 268px);
  pointer-events: none;
}
.ts-settings-surface {
  position: absolute;
  pointer-events: none;
  --ts-left: calc(1 - var(--ts-gear-open));
  left: calc(var(--ts-gear-x) * var(--ts-left));
  top: calc(var(--ts-gear-y) * var(--ts-left));
  width: calc(var(--ts-gear-w) + (100% - var(--ts-gear-w)) * var(--ts-gear-open));
  height: calc(var(--ts-gear-h) + (100% - var(--ts-gear-h)) * var(--ts-gear-open));
  /* Near contact retain the button's corner proportions, not a fixed pixel
     radius. The same circle then scales as one piece through the rebound. */
  --ts-corner-t: clamp(0, calc((var(--ts-gear-open) - .16) / .84), 1);
  --ts-sheet-weight: calc(var(--ts-corner-t) * var(--ts-corner-t) * (3 - 2 * var(--ts-corner-t)));
  --ts-button-weight: calc(1 - var(--ts-sheet-weight));
  --ts-sheet-radius: calc(22px * var(--ts-sheet-weight));
  border-radius:
    calc(var(--ts-tl-x, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-tr-x, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-br-x, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-bl-x, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius)) /
    calc(var(--ts-tl-y, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-tr-y, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-br-y, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius))
    calc(var(--ts-bl-y, 50%) * var(--ts-button-weight) + var(--ts-sheet-radius));
  corner-shape: round;
  corner-shape: superellipse(calc(1 + 0.5 * var(--ts-sheet-weight)));
  scale: var(--ts-gear-rebound);
}
.ts-settings-surface::before, .ts-settings-surface::after {
  /* The host sets superellipse on pseudo-elements too: opt both painted
     skins into this exact curve, otherwise only their invisible box is round. */
  content: ""; position: absolute; inset: 0; border-radius: inherit; corner-shape: inherit; box-sizing: border-box;
}
.ts-settings-surface::before { opacity: clamp(0, calc(var(--ts-gear-open) * 2.8), 1); }
.ts-settings-surface::after {
  border: 1px solid var(--ts-gear-stroke);
  background: var(--ts-gear-fill);
  box-shadow: var(--ts-gear-bevel);
  opacity: clamp(0, calc(1 - var(--ts-gear-open) * 2.8), 1);
}
.ts-settings-content {
  position: relative; box-sizing: border-box; display: flex; flex-direction: column;
  gap: 10px; padding: 15px 16px 14px; max-height: var(--ts-pop-max-h, 80vh);
  overflow: auto; overscroll-behavior: contain; border-radius: 22px;
  opacity: clamp(0, calc((var(--ts-gear-open) - 0.46) * 1.86), 1);
}
.ts-tool-anchor[data-interactive] .ts-settings-content { pointer-events: auto; }
.ts-pop-section { display: flex; flex-direction: column; gap: 8px; }
.ts-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.ts-pop-chip {
  font-size: 10px;
  color: var(--dsw-alias-label-tertiary);
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ts-pop-chip-on {
  color: var(--ts-amber);
  background: var(--ts-amber-soft);
  border-color: color-mix(in srgb, var(--ts-amber) 28%, transparent);
}
.ts-pop-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.ts-pop-row-main { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.ts-pop-label { font-size: 11.5px; color: var(--dsw-alias-label-primary); }
.ts-pop-hint { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.4; }
.ts-pop-note { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.5; }
.ts-pop-sep { height: 1px; background: var(--ts-divider); margin: 2px 0; }

/* 胶囊开关：轨道 + 滑块，开时染成品牌蓝 */
.ts-toggle {
  position: relative;
  flex: none;
  width: 36px;
  height: 21px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid var(--ts-pill-border);
  background: var(--ts-pill-bg);
  cursor: pointer;
  transition: background 170ms ease, border-color 170ms ease;
}
.ts-toggle-on {
  background: color-mix(in srgb, var(--ts-blue) 66%, transparent);
  border-color: color-mix(in srgb, var(--ts-blue) 76%, transparent);
}
.ts-toggle-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 15px;
  height: 15px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.30);
  transition: transform 200ms cubic-bezier(0.34, 1.4, 0.64, 1);
}
.ts-toggle-on .ts-toggle-knob { transform: translateX(15px); }
.ts-toggle:focus-visible { outline: 2px solid var(--ts-blue); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .ts-toggle-knob { transition: none; }
}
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
.ts-card, .ts-page .ts-settings-surface::before, .ts-page .ts-tip, .tstip[data-spend-page] {
  border: 1px solid var(--ts-card-border);
  background: var(--ts-card-bg);
  backdrop-filter: blur(22px) saturate(150%);
  -webkit-backdrop-filter: blur(22px) saturate(150%);
  box-shadow: var(--ts-card-sheen), var(--ts-card-shadow);
}
/* Spending popups inherit the card border, sheen, shadow and an opaque fallback.
   The glass variant reveals a little of the page, not a second palette. */
@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .ts-page .ts-settings-surface::before, .ts-page .ts-tip, .tstip[data-spend-page] {
    background: var(--ts-glass-light), color-mix(in srgb, var(--ts-card-tint) 68%, transparent);
    border-color: transparent;
    box-shadow: 0 10px 28px rgb(0 0 0 / var(--ts-glass-shadow-alpha));
    -webkit-backdrop-filter: blur(24px) saturate(125%);
    backdrop-filter: blur(24px) saturate(125%);
  }
}
@media (prefers-reduced-transparency: reduce), (forced-colors: active) {
  .ts-page .ts-settings-surface::before, .ts-page .ts-tip, .tstip[data-spend-page] {
    background: var(--ts-card-bg);
    border-color: var(--ts-card-border);
    box-shadow: var(--ts-card-sheen), var(--ts-card-shadow);
    -webkit-backdrop-filter: none; backdrop-filter: none;
  }
}
.ts-card {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  transition: border-color 180ms ease;
}
/*
 * 卡片按压倾斜：指针压在哪一角，那一角就向屏幕里沉。
 *
 * --ts-tilt-x / --ts-tilt-y  由 JS 算好的 rotateX / rotateY 角度
 * --ts-sink                  预乘好的缩放系数（scale(calc()) 在 Chromium 里
 *                            解析不出来，会静默退化成单位矩阵）
 *
 * 用 perspective + rotateX/Y 做真 3D 倾斜，没有叠加任何光斑或渐变——观感来自
 * 几何本身。transform-origin 取中心，压左上角时左上角后沉、右下角微翘。
 * 只动 transform，不改尺寸，周围内容不会跳动。
 */
.ts-card.ts-card-pressed {
  transform:
    perspective(900px)
    rotateX(var(--ts-tilt-x, 0deg))
    rotateY(var(--ts-tilt-y, 0deg))
    scale(var(--ts-sink, 1));
  transition: transform 60ms linear;
  will-change: transform;
}
@media (prefers-reduced-motion: reduce) {
  .ts-card.ts-card-pressed { transform: none; }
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

/* 底部三栏核心数字（中栏略宽保证「缓存命中率」完整展示，等级文字贴合数字旁） */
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
.ts-cache-grade {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 16px;
  min-width: 17px;
  padding: 0 5px;
  color: var(--ts-cache-grade-ink);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1;
  flex: none;
}
.ts-cache-grade-good { --ts-cache-grade-ink: var(--ts-green); }
.ts-cache-grade-mid { --ts-cache-grade-ink: var(--ts-amber); }
.ts-cache-grade-low { --ts-cache-grade-ink: var(--ts-red); }
body[data-ds-dark-theme] .ts-cache-grade-low {
  --ts-cache-grade-ink: color-mix(in srgb, var(--ts-red) 80%, var(--dsw-alias-label-primary));
}
body:not([data-ds-dark-theme]) .ts-cache-grade {
  /* Keep the small letter legible against the light card without a badge. */
  color: color-mix(in srgb, var(--ts-cache-grade-ink) 56%, var(--dsw-alias-label-primary));
}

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
  position: relative;
  display: inline-flex;
  align-items: center;
  padding: 3px;
  border-radius: 999px;
  background: var(--ts-surface-subtle);
  border: 1px solid var(--ts-divider);
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
/*
 * 跟随式指示器：一个绝对定位的胶囊，位置和宽度由 JS 按当前选中项量出来写进
 * --ts-seg-x / --ts-seg-w。拖动时它跟着指针走并按拖动方向拉伸（--ts-seg-scale），
 * 松手吸附到最近一项。选中态不再由按钮背景表达，所以按钮自己保持透明。
 */
.ts-seg-indicator {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 0;
  box-sizing: border-box;
  width: var(--ts-seg-w, 0px);
  /*
   * 位置和形变必须分成两个属性：
   *   translate → 位置（点击时由 CSS 过渡滑行；拖拽时由 JS 逐帧写）
   *   transform → 只有 scaleX（拖动与回弹时由 JS 逐帧写，不带过渡）
   * 写在一起的话，JS 每帧改 scaleX 会让整条 transform 过渡重新开始，位移跟着抖。
   */
  translate: var(--ts-seg-x, 0px) 0;
  transform: scaleX(var(--ts-seg-scale, 1));
  transform-origin: 50% 50%;
  border-radius: 999px;
  background: var(--ts-pill-active-bg);
  border: 1px solid var(--ts-pill-active-border);
  box-shadow: var(--ts-pill-shadow);
  pointer-events: none;
  transition: none;
  will-change: transform;
}
/*
 * 点击切换（不是拖动）时给一段克制的滑行：轻微的过冲随后收住，
 * 长度略长于触摸惯性，不抢内容本身的节奏。
 */
.ts-seg-glide .ts-seg-indicator {
  transition:
    translate 280ms cubic-bezier(0.32, 1.12, 0.36, 1),
    width 280ms cubic-bezier(0.32, 1.12, 0.36, 1),
    transform 220ms cubic-bezier(0.22, 0.61, 0.36, 1);
}
@media (prefers-reduced-motion: reduce) {
  .ts-seg-glide .ts-seg-indicator { transition: none; }
}
.ts-seg-btn {
  position: relative;
  z-index: 1;
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
  white-space: nowrap;
  transition: color 160ms ease;
}
.ts-seg-btn:hover { color: var(--dsw-alias-label-primary); }
.ts-seg-btn-on { color: var(--dsw-alias-label-primary); font-weight: 600; }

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
  pointer-events: none;
  transform: translateX(-50%);
  box-sizing: border-box;
  /*
   * 进场/退场动画：用独立的 scale + opacity，不动 transform（那被 translateX
   * 用来居中）。挂载即播进场；卸载前会先挂上 ts-tip-leaving 播退场。
   */
  animation: ts-float-in 180ms cubic-bezier(0.22, 0.61, 0.36, 1) both;
  transform-origin: 50% 100%;
}
.ts-tip.ts-tip-leaving {
  animation: ts-float-out 140ms cubic-bezier(0.4, 0, 1, 1) both;
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  .ts-tip, .ts-tip.ts-tip-leaving { animation: none; }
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

/* 消耗页的低余额提醒设置 */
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
  padding: 0 60px 0 27px;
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
.ts-low-input[type='number'] { appearance: textfield; }
.ts-low-input::-webkit-inner-spin-button,
.ts-low-input::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
.ts-low-steppers {
  position: absolute;
  inset-inline-end: 4px;
  display: flex;
  align-items: center;
  gap: 1px;
}
.ts-low-steppers .ts-step-btn {
  width: 25px;
  height: 26px;
  border-radius: 8px;
  color: var(--dsw-alias-label-tertiary);
}
.ts-low-steppers .ts-step-btn:focus-visible {
  outline: 2px solid var(--ts-blue);
  outline-offset: -2px;
}
.ts-low-steppers .ts-step-btn svg { width: 11px; height: 11px; }
@media (prefers-reduced-motion: reduce) {
  .ts-low-steppers .ts-step-btn { transition: none; }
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

/* Shared top-layer tooltip: the spending page supplies its own card tint. */
.tstip,
body[data-ds-dark-theme] .tstip {
  --tstip-div: rgba(255, 255, 255, 0.09);
  --tstip-off: #30d158;
  --tstip-peak: #ff453a;
}
body:not([data-ds-dark-theme]) .tstip {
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
  border: 1px solid var(--ts-float-border);
  background: var(--ts-float-bg);
  box-shadow: var(--ts-float-shadow);
  -webkit-backdrop-filter: var(--ts-float-blur);
  backdrop-filter: var(--ts-float-blur);
  color: var(--dsw-alias-label-primary);
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
  font-size: 11px;
  line-height: 1.45;
  padding: 10px 13px;
  overflow: visible;
  pointer-events: none;
  font-variant-numeric: tabular-nums;
  /* 出现/消失：透明度 + 轻微上移。用独立的 translate，避免覆盖定位用的 style。 */
  opacity: 0;
  translate: 0 4px;
  transition:
    opacity 140ms ease,
    translate 160ms cubic-bezier(0.22, 0.61, 0.36, 1);
  will-change: opacity, translate;
}
.tstip.tstip-open {
  opacity: 1;
  translate: 0 0;
}
@media (prefers-reduced-motion: reduce) {
  .tstip { transition: none; }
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
`;

    function apiUrl(routePath) {
      const relative = routePath.replace(/^\/+/, '');
      if (typeof document === 'undefined') return `/${relative}`;
      return new URL(relative, document.baseURI).pathname;
    }

    async function getJson(routePath, t) {
      const controller = new AbortController();
      let timedOut = false;
      const timer = window.setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, REQUEST_TIMEOUT_MS);
      const timeoutError = () => {
        const seconds = Math.round(REQUEST_TIMEOUT_MS / 1000);
        const message = typeof t === 'function' ? t('timeoutError').replace('{s}', String(seconds)) : `timeout (${seconds}s)`;
        return new Error(message);
      };
      try {
        const response = await fetch(apiUrl(routePath), { cache: 'no-store', signal: controller.signal });
        const body = await response.json().catch(() => null);
        if (timedOut) throw timeoutError();
        if (!response.ok || !body) throw new Error(body?.error ?? `HTTP ${response.status}`);
        if (body.ok !== true) throw new Error(body?.error ?? 'request-failed');
        return body;
      } catch (failure) {
        if (timedOut) throw timeoutError();
        throw failure;
      } finally {
        window.clearTimeout(timer);
      }
    }

    /** 284.6K / 1.2M / 14.3B: compact numbers, one decimal under 100 units. */
    const TOKEN_UNITS = ['', 'K', 'M', 'B', 'T'];

    function fmtTokens(value) {
      const n = Number.isFinite(value) ? value : 0;
      if (n <= 0) return '0';
      if (n < 1000) return String(Math.round(n));
      let scaled = n;
      let index = 0;
      while (scaled >= 1000 && index < TOKEN_UNITS.length - 1) {
        scaled /= 1000;
        index += 1;
      }
      let text = trim(scaled);
      // 四舍五入后可能凑成 1000（999_999 → "1000K"）：升一级单位再显示。
      if (text === '1000' && index < TOKEN_UNITS.length - 1) {
        scaled /= 1000;
        index += 1;
        text = trim(scaled);
      }
      return `${text}${TOKEN_UNITS[index]}`;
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

    /**
     * 不封顶的百分比：预算条用。`fmtPercent` 会夹到 100%，配置了低预算时
     * 超支被抹平成「已用 100%」，看不出超了多少。
     */
    function fmtPercentOpen(ratio) {
      const n = Number.isFinite(ratio) && ratio > 0 ? ratio : 0;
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
     * 由 peakState 的 coverageYear 报出来，不静默猜。调休上班日不按工作日处理：
     * 官方写的是"其余时段，包括周末……为空闲时段"，周末就是低谷。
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

    /**
     * 峰谷一行文字：状态原因 + 距离下次切换，拆成「文字 + 时长 + 文字」的分段。
     *
     * 拆段是为了让中间那段时长单独走翻页动效：整句逐位翻会把「预计」两个字也
     * 翻掉，那不是数字更新，只是噪音。
     *
     * 返回 `[{ text }, { text, flip: true }, …]`；`.map(s => s.text).join('')`
     * 就是这一行的完整文字，`aria-label` 与测试都依赖这一点。
     */
    function peakLineSegments(peak, now, t) {
      const span = Number.isFinite(peak.until) ? peak.until - now : NaN;
      if (!Number.isFinite(span)) {
        return [{ text: t('peakWindowsHint') }];
      }
      const template = peak.kind === 'off' ? t('peakUntilPeak') : t('peakUntilOff');
      const label = fmtSpan(span, t);
      const at = template.indexOf('{span}');
      const segments = [];
      const prefix = peak.kind === 'off'
        ? (peak.reason === 'weekend' ? t('peakWeekendOff')
          : peak.reason === 'holiday' ? t('peakHolidayOff') : '')
        : '';
      const head = at >= 0 ? template.slice(0, at) : template;
      const tail = at >= 0 ? template.slice(at + '{span}'.length) : '';
      const lead = [prefix, head].filter((part) => part.length > 0).join(' · ');
      if (lead.length > 0) segments.push({ text: lead });
      segments.push({ text: label, flip: true });
      if (tail.length > 0) segments.push({ text: tail });
      return segments;
    }

    /** 价目表里的模型短名：`deepseek-` 与版本前缀都去掉，只留 flash / pro。 */
    function shortModel(id) {
      const name = typeof id === 'string' ? id : '';
      if (name.indexOf('deepseek-') !== 0) return name;
      return name.slice('deepseek-'.length).replace(/^v\d+(?:\.\d+)?-/, '');
    }

    /**
     * 消耗页的模型展示名：只做展示归一化，不改统计口径。
     *
     * 同一个模型在日志里至少有三种写法——`deepseek-v4.1-flash`、
     * `DeepSeek-V4.1-Flash`、`deepseek/deepseek-v4.1-flash-1214-free`——去掉
     * provider 前缀、`deepseek-` 前缀与 `-free` 后缀后它们才是同一个名字。
     *
     * 但末尾的 `-1017` / `-1214` 是**不同快照**，不能抹掉：抹掉会把两个真实
     * 不同的模型并成一行，等于悄悄改写了归因。因此只保留这个日期段。
     */
    function displayModelName(id) {
      const raw = typeof id === 'string' ? id.trim() : '';
      if (raw.length === 0) return '';
      let name = raw.slice(raw.lastIndexOf('/') + 1);
      name = name.replace(/^deepseek[-/]/i, '');
      name = name.replace(/-free$/i, '');
      return name.length > 0 ? name : raw;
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
        return {
          state: source?.view,
          balance: overlay !== undefined ? overlay : source?.details?.balance,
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

    /**
     * 页面级峰谷时钟：仍按 15 秒读表，但只有会改变画面的量变了才触发重渲染：
     * 峰谷 kind/until、北京时间当前小时，以及倒计时文案所处档位（与 fmtSpan
     * 一致的分钟 / 小时 / 天三档）。侧栏自己的 useNow 不受影响。
     */
    function usePeakClock() {
      const read = () => {
        const now = Date.now();
        const peak = peakState(now);
        const span = Number.isFinite(peak.until) ? peak.until - now : NaN;
        let countdown = '';
        if (Number.isFinite(span)) {
          const minutes = Math.max(1, Math.round(span / MINUTE_MS));
          const hours = Math.max(1, Math.floor(minutes / 60));
          countdown = minutes < 60 ? `m${minutes}`
            : hours < 24 ? `h${hours}`
              : `d${Math.floor(hours / 24)}h${hours % 24}`;
        }
        return { now, peak, hour: beijingParts(now).hour, countdown };
      };
      const [clock, setClock] = React.useState(read);
      React.useEffect(() => {
        const check = () => {
          if (document.visibilityState === 'hidden') return;
          const next = read();
          setClock((prev) => (
            prev.peak.kind === next.peak.kind
            && prev.peak.until === next.peak.until
            && prev.hour === next.hour
            && prev.countdown === next.countdown
              ? prev : next
          ));
        };
        const timer = window.setInterval(check, 15_000);
        const onVisible = () => {
          if (document.visibilityState === 'visible') check();
        };
        document.addEventListener('visibilitychange', onVisible);
        window.addEventListener('focus', check);
        return () => {
          window.clearInterval(timer);
          document.removeEventListener('visibilitychange', onVisible);
          window.removeEventListener('focus', check);
        };
      }, []);
      return { now: clock.now, peak: clock.peak };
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
        loading: signedIn && balance === undefined,
      };
    }

    function balanceNode(view, t) {
      if (!view.signedIn) return h('span', { className: 'tsb-muted' }, t('balanceSignedOut'));
      if (view.wallets !== undefined) {
        return h('span', { className: 'tsb-amount' }, h(FlipNumber, { text: view.amount }));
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
    function heatWindow(days, weeks) {
      const byDate = new Map();
      for (const day of days) {
        if (typeof day?.date === 'string') byDate.set(day.date, day);
      }
      const span = Number.isFinite(weeks) && weeks > 0 ? weeks : HEATMAP_WEEKS;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const lastMonday = new Date(today);
      lastMonday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
      const firstMonday = new Date(lastMonday);
      firstMonday.setDate(lastMonday.getDate() - (span - 1) * 7);
      return { byDate, today, firstMonday, weeks: span };
    }

    function buildGrid(window, monthLabel) {
      const { byDate, today, firstMonday, weeks } = window;

      const columns = [];
      const months = [];
      for (let w = 0; w < weeks; w += 1) {
        const monday = new Date(firstMonday);
        monday.setDate(firstMonday.getDate() + w * 7);
        if (w === 0 || monday.getDate() <= 7) {
          const month = monday.getMonth() + 1;
          months.push({ index: w, label: monthLabel(month) });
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

    function metricCell(label, value, accent) {
      return h(
        'div',
        { key: label, className: 'ts-metric' },
        h('div', { className: 'ts-metric-label' }, label),
        h('div', { className: `ts-metric-value${accent ? ' ts-metric-value-accent' : ''}` }, value),
      );
    }

    /**
     * 翻页数字：只让**变了的那一位**翻。
     *
     * 做法是逐字符对比上一次渲染的文本，变化的位置各自包一层 overflow:hidden 的
     * 容器，里面同时放旧字符与新字符，靠一条 CSS 动画把旧字符推上去、新字符从
     * 下面顶进来。没变的字符是同一个 key，React 直接复用，不会重放动画。
     *
     * 不引入状态与定时器：动画完全由 CSS 的 animation 触发一次，组件重渲染不会
     * 重启它。`prefers-reduced-motion` 时整段退化成静态文本（见 CSS）。
     *
     * 读屏读到的是完整文本：可见的翻页层对辅助技术隐藏，另外挂一份 aria-label。
     */
    function FlipNumber(props) {
      const text = typeof props.text === 'string' ? props.text : String(props.text ?? '');
      const className = typeof props.className === 'string' ? props.className : '';
      const previousRef = React.useRef(text);
      const previous = previousRef.current;
      React.useEffect(() => {
        previousRef.current = text;
      }, [text]);
      // 只在长度不变时逐位翻；长度变了（K/M 单位跳档、位数增加）整串换掉更稳，
      // 逐位对齐会把小数点挤到别的位置，看起来像乱码。
      const animate = previous !== text && previous.length === text.length;
      const cells = [];
      for (let index = 0; index < text.length; index += 1) {
        const next = text.charAt(index);
        const before = animate ? previous.charAt(index) : next;
        if (before === next) {
          cells.push(h('span', { key: `s${index}`, className: 'ts-flip-static' }, next));
          continue;
        }
        cells.push(h('span', { key: `f${index}-${next}`, className: 'ts-flip-cell' },
          h('span', { className: 'ts-flip-out', 'aria-hidden': 'true' }, before),
          h('span', { className: 'ts-flip-in' }, next),
        ));
      }
      return h('span', { className: `ts-flip${className.length > 0 ? ` ${className}` : ''}`, 'aria-label': text }, cells);
    }

    /**
     * 峰谷倒计时的节点版：固定文字原样输出，只有时长那一段走翻页。
     * 时长从「30 分钟」跳到「29 分钟」时，翻的是那两位数字，「预计」和
     * 「后转高峰」不动。
     */
    function peakLineNode(peak, now, t) {
      return peakLineSegments(peak, now, t).map((segment, index) => (
        segment.flip
          ? h(FlipNumber, { key: `f${index}`, text: segment.text })
          : h('span', { key: `s${index}` }, segment.text)
      ));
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
     * 全插件唯一的浮窗层：fixed 定位，内容短、可换行、贴边自动翻转。原生 `title`
     * 既不能设计也太长，所以所有悬停提示都走这里。节点挂在 React Portal 提供的宿主
     * 容器里（见 TipHost），不直接往 document.body 上塞 DOM。
     */
    function createTipLayer() {
      let element;
      // 当前是否可见（含淡入/淡出过渡中），以及退场延时器。
      let visible = false;
      let hideTimer = 0;
      // 是否用顶层浮层（Popover API）。走这条路径时**不能**写内联 display：
      // 内联样式会压过 showPopover 的显示，浮窗就"打开但看不见"。
      let popover = false;
      // 已挂载的宿主节点；多个并存时用最后挂载的那个。
      const hosts = [];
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
        const host = hosts[hosts.length - 1];
        if (host === undefined) return undefined;
        element = document.createElement('div');
        // 样式全部在 CSS 的 .tstip 里（含对 popover 默认样式的覆盖）；这里只建节点。
        // 不声明 role="tooltip"：宿主样式表里有全局的 [role="tooltip"] 规则（带一个
        // 箭头伪元素），会在我们这层左上角画出一个方块。浮窗内容与各元素的
        // aria-label 重复，对读屏是噪音，所以整层对辅助技术隐藏。
        element.className = 'tstip';
        element.setAttribute('data-dsh-spend-ledger-tip', '');
        element.setAttribute('aria-hidden', 'true');
        // 顶层浮层（Popover API）：跳过所有祖先的 overflow/z-index/transform，
        // 侧栏这种窄列不会把浮窗切掉。不支持时退回普通 fixed 定位。
        popover = typeof element.showPopover === 'function';
        if (popover) {
          element.setAttribute('popover', 'manual');
        } else {
          element.style.display = 'none';
        }
        host.appendChild(element);
        return element;
      }

      const open = (host) => {
        if (!popover) {
          host.style.display = 'block';
          return;
        }
        try {
          // 已经在顶层时再调一次 showPopover 没有意义（个别实现还会抛错）。
          if (!host.matches(':popover-open')) host.showPopover();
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

      const cancelHide = () => {
        if (hideTimer !== 0) {
          window.clearTimeout(hideTimer);
          hideTimer = 0;
        }
      };

      return {
        /** React Portal 宿主挂载/卸载时调用；浮窗节点随宿主移动，不残留。 */
        attachHost(node) {
          if (node === undefined || node === null) return;
          const index = hosts.indexOf(node);
          if (index >= 0) hosts.splice(index, 1);
          hosts.push(node);
          if (element !== undefined && element.parentNode !== node) {
            node.appendChild(element);
            if (visible) open(element);
          }
        },
        detachHost(node) {
          const index = hosts.indexOf(node);
          if (index < 0) return;
          hosts.splice(index, 1);
          if (element === undefined || element.parentNode !== node) return;
          cancelHide();
          visible = false;
          element.classList.remove('tstip-open');
          close(element);
          element.remove();
          element = undefined;
        },
        show(target, content) {
          if (typeof document === 'undefined' || target === undefined) return;
          const host = ensure();
          if (host === undefined) return;
          // 若正处在退场计时里：取消它，复用当前节点重新淡入。
          cancelHide();
          host.toggleAttribute('data-spend-page', Boolean(target.closest?.('.ts-page')));
          const wasVisible = visible;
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
          if (!wasVisible) {
            // 上面的 getBoundingClientRect 已经让浏览器算过一遍「隐藏」的样式，
            // 此时加上 open 类，opacity/translate 的过渡才会真正播出来。
            host.classList.add('tstip-open');
          }
          visible = true;
        },
        hide() {
          if (element === undefined || !visible) return;
          visible = false;
          element.classList.remove('tstip-open');
          cancelHide();
          // 等退场过渡播完（opacity 140ms / translate 160ms）再真正隐藏。
          hideTimer = window.setTimeout(() => {
            hideTimer = 0;
            if (!visible && element !== undefined) close(element);
          }, 180);
        },
        dispose() {
          cancelHide();
          visible = false;
          hosts.length = 0;
          if (element !== undefined) {
            close(element);
            element.remove();
            element = undefined;
          }
        },
      };
    }

    /**
     * 浮窗宿主：用 React Portal 在 body 下放一个空容器，createTipLayer 把浮窗节点
     * 挂进来。浮窗本身仍是 fixed / 顶层 popover，位置不受宿主影响；组件卸载时一起撤掉。
     */
    function TipHost(props) {
      const tip = props.tip;
      const hostRef = React.useRef(null);
      React.useEffect(() => {
        const node = hostRef.current;
        if (node === null || tip === undefined) return undefined;
        tip.attachHost(node);
        return () => tip.detachHost(node);
      }, [tip]);
      if (typeof document === 'undefined' || tip === undefined) return null;
      return ReactDOM.createPortal(h('div', { ref: hostRef, className: 'ts-tip-host' }), document.body);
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

    /* ---------------------- 低余额充值提醒 ---------------------- */

    const LOW_BALANCE_KEY = 'dsh-spend-ledger/low-balance';

    /* ---------------------- 界面效果开关 ---------------------- */

    /**
     * 两个可选动效的开关：按钮拖拽形变、卡片按压倾斜。
     *
     * 存 localStorage 而不是宿主 Config：它们是这台机器上的手感偏好，与统计
     * 口径无关。默认都开——动效本身很轻，但总有人不想要，给个出口。
     * 关闭后对应的 hook 直接不挂监听器，零开销。
     */
    const EFFECTS_KEY = 'dsh-spend-ledger/effects';
    const EFFECTS_FALLBACK = { jellyDrag: true, cardPress: true };

    function readEffectsSettings() {
      try {
        const raw = window.localStorage.getItem(EFFECTS_KEY);
        if (raw === null) return EFFECTS_FALLBACK;
        const parsed = JSON.parse(raw);
        return {
          jellyDrag: parsed?.jellyDrag !== false,
          cardPress: parsed?.cardPress !== false,
        };
      } catch {
        return EFFECTS_FALLBACK;
      }
    }

    function createEffectsStore() {
      let value = readEffectsSettings();
      const listeners = new Set();
      const emit = () => { for (const listener of [...listeners]) listener(); };
      return {
        get() { return value; },
        set(next) {
          value = next;
          try {
            window.localStorage.setItem(EFFECTS_KEY, JSON.stringify(next));
          } catch {
            // 隐私模式或存储被禁用：只在本次会话内生效。
          }
          emit();
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }

    let effectsStoreInstance;
    function getEffectsStore() {
      if (effectsStoreInstance === undefined) effectsStoreInstance = createEffectsStore();
      return effectsStoreInstance;
    }

    function useEffectsSettings() {
      const store = getEffectsStore();
      return React.useSyncExternalStore(store.subscribe, store.get, store.get);
    }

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
      getLowBalanceStore().set(next);
    }

    /**
     * 充值提醒设置的唯一来源。侧栏与消耗页输入框都订阅它——
     * 否则两处各自 useState，在设置页改完阈值侧栏根本不知道。
     */
    function createLowBalanceStore() {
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
      };
    }

    // 懒初始化：工厂执行时不碰 localStorage，等界面第一次读取时才建。
    let lowBalanceStoreInstance;
    function getLowBalanceStore() {
      if (lowBalanceStoreInstance === undefined) lowBalanceStoreInstance = createLowBalanceStore();
      return lowBalanceStoreInstance;
    }

    function useLowBalanceSettings() {
      const store = getLowBalanceStore();
      return React.useSyncExternalStore(store.subscribe, store.get, store.get);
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

    /**
     * 果冻按钮：按压内缩、拖拽拉伸与松手回弹全程由同一组弹簧驱动。
     *
     * 物理模型：软胶有两个独立自由度——均匀缩放 u 与轴向拉伸倍率 s。沿拉伸轴
     * 方向缩放 u·s、垂直方向缩放 u/s，由 rotate(θ)·scale(u·s, u/s)·rotate(−θ)
     * 合成矩阵。按下未拖动时只有 u 缩到 0.94（正圆内缩，不变椭圆）；拖开时 u
     * 回到 1、s 拉长（面积守恒，像被拽开而不是被放大）；松手后 u、s 各自向 1
     * 做欠阻尼回弹，s 过冲到 1 以下时沿原拉伸轴压扁恢复，不再翻转方向。
     *
     * 连贯性约束：
     *  - 全程只读写这一份状态（x/y/u/s 与各自速度），按下、拖动、回弹、回弹中
     *    再次抓起都不重置位置与速度，切换处严格连续；
     *  - 位移走橡皮筋曲线（小位移近 1:1 跟手，远位移渐近软上限），不用硬截断；
     *  - 跨拖拽阈值时用「目标偏置」让首帧目标恰等于当前位置，无起步猛蹿；
     *  - JS 接管期间内联 transition 不含 transform，并监听 class 被外部框架重写，
     *    防止 CSS transition 追上逐帧 transform 把回弹拖成慢爬。
     */
    function useJellyDrag(options) {
      const ref = React.useRef(null);
      const dragRef = React.useRef(null);
      const frameRef = React.useRef(0);
      const lastFrameRef = React.useRef(null);
      const holdingRef = React.useRef(false);
      // u = 均匀缩放，s = 拉伸倍率，angle = 拉伸轴角度（与位置解耦，不随过冲翻转）。
      const stateRef = React.useRef({
        x: 0, y: 0, u: 1, s: 1, vx: 0, vy: 0, vu: 0, vs: 0, angle: 0,
      });
      const maxPull = options?.maxPull ?? 22;
      const stretch = options?.stretch ?? 0.24;
      // 关闭时不挂任何监听器：退回普通 CSS 按压与点击，也不吞 click。
      const enabled = options?.enabled !== false;

      const PRESS_SCALE = 0.94;
      const DEADZONE = 4;
      // 跟手弹簧：位置紧贴指尖、滤掉采样台阶；拉伸与均匀缩放稍柔一点，有肉感。
      const FOLLOW_STIFFNESS = 2200;
      const FOLLOW_ZETA = 0.88;
      const SCALE_FOLLOW_STIFFNESS = 1800;
      const SCALE_FOLLOW_ZETA = 0.78;
      const STRETCH_FOLLOW_STIFFNESS = 1700;
      const STRETCH_FOLLOW_ZETA = 0.82;
      // 回弹弹簧：一次清晰过冲（约 16%）后迅速收住，不来回晃好几次。
      const RELEASE_STIFFNESS = 340;
      const RELEASE_ZETA = 0.5;
      const SCALE_RELEASE_STIFFNESS = 420;
      const SCALE_RELEASE_ZETA = 0.46;
      const STRETCH_RELEASE_STIFFNESS = 380;
      const STRETCH_RELEASE_ZETA = 0.44;

      /**
       * 欠阻尼弹簧（ζ<1）解析解：给定当前值、速度、目标与步长直接推进，
       * 任意刷新率与掉帧步长下轨迹一致、不发散。
       */
      const advance = (u, v, target, stiffness, zeta, dt) => {
        const w = Math.sqrt(stiffness);
        const d = zeta * w;
        const wd = w * Math.sqrt(1 - zeta * zeta);
        const decay = Math.exp(-d * dt);
        const cos = Math.cos(wd * dt);
        const sin = Math.sin(wd * dt);
        const p = u - target;
        return [
          target + decay * (p * cos + ((v + d * p) / wd) * sin),
          decay * (v * cos - ((d * v + stiffness * p) / wd) * sin),
        ];
      };

      /** 橡皮筋位移：free 以内 1:1 跟手，超出后平滑减速、渐近 maxPull，C1 连续不撞墙。 */
      const rubberPull = (distance) => {
        const free = Math.min(8, maxPull * 0.4);
        if (distance <= free) return distance;
        const span = maxPull - free;
        return free + span * (1 - Math.exp(-(distance - free) / span));
      };

      /** 拉伸饱和度曲线：起步拉伸明显、接近上限趋缓，上限为 stretch。 */
      const stretchAt = (distance) => stretch * (1 - Math.exp(-distance / 18));

      /** 把状态合成为 2D 矩阵写入 style（不读布局，每帧只写一次）。 */
      const paint = (element, st) => {
        const u = Math.min(1.08, Math.max(0.88, st.u));
        const s = Math.min(1.32, Math.max(0.8, st.s));
        const longScale = u * s;
        const shortScale = u / s;
        const c = Math.cos(st.angle);
        const sn = Math.sin(st.angle);
        const a = longScale * c * c + shortScale * sn * sn;
        const b = (longScale - shortScale) * c * sn;
        const d = longScale * sn * sn + shortScale * c * c;
        element.style.transform = `matrix(${a.toFixed(4)}, ${b.toFixed(4)}, ${b.toFixed(4)}, ${d.toFixed(4)}, ${st.x.toFixed(2)}, ${st.y.toFixed(2)})`;
      };

      const stopLoop = () => {
        if (frameRef.current !== 0) {
          window.cancelAnimationFrame(frameRef.current);
          frameRef.current = 0;
        }
        lastFrameRef.current = null;
      };

      const resetState = () => {
        const st = stateRef.current;
        st.x = 0; st.y = 0; st.u = 1; st.s = 1;
        st.vx = 0; st.vy = 0; st.vu = 0; st.vs = 0;
        st.angle = 0;
      };

      /** 开始接管视觉：内联禁掉 transform 过渡，同时打 class 与属性双标记。 */
      const acquireVisual = (element) => {
        holdingRef.current = true;
        if (!element.classList.contains('ts-jelly')) element.classList.add('ts-jelly');
        if (!element.hasAttribute('data-jelly')) element.setAttribute('data-jelly', '');
        element.style.transition = 'background 140ms ease, border-color 140ms ease';
      };

      /** 交还视觉：先归零再清内联 transform，最后恢复 CSS transition，任何顺序都不触发过渡跳变。 */
      const releaseVisual = (element) => {
        holdingRef.current = false;
        resetState();
        element.style.transform = 'matrix(1, 0, 0, 1, 0, 0)';
        element.style.removeProperty('transform');
        element.style.removeProperty('transition');
        element.classList.remove('ts-jelly');
        element.removeAttribute('data-jelly');
      };

      const tick = (now) => {
        frameRef.current = 0;
        const element = ref.current;
        if (element === null) return;
        const st = stateRef.current;
        const drag = dragRef.current;
        // 首帧给一个标准步长，避免 rAF 时间戳早于启动时刻导致第一帧静止空跑。
        let elapsed = lastFrameRef.current === null ? 1 / 120 : (now - lastFrameRef.current) / 1000;
        lastFrameRef.current = now;
        // 标签页切回来时 elapsed 可能很大：夹住，避免一帧跳飞。
        if (elapsed > 0.05) elapsed = 0.05;
        if (!(elapsed > 0)) elapsed = 0;

        if (drag !== null) {
          if (drag.moved) {
            // 拉伸轴平滑转向拖拽方向（处理 ±π 环绕），松手后保持该轴做回弹。
            const diff = Math.atan2(Math.sin(drag.angle - st.angle), Math.cos(drag.angle - st.angle));
            st.angle += diff * (1 - Math.exp(-elapsed * 48));
          }
          if (elapsed > 0) {
            const tx = drag.moved ? drag.tx : 0;
            const ty = drag.moved ? drag.ty : 0;
            const tu = drag.moved ? 1 : PRESS_SCALE;
            const ts = drag.moved ? drag.ts : 1;
            [st.x, st.vx] = advance(st.x, st.vx, tx, FOLLOW_STIFFNESS, FOLLOW_ZETA, elapsed);
            [st.y, st.vy] = advance(st.y, st.vy, ty, FOLLOW_STIFFNESS, FOLLOW_ZETA, elapsed);
            [st.u, st.vu] = advance(st.u, st.vu, tu, SCALE_FOLLOW_STIFFNESS, SCALE_FOLLOW_ZETA, elapsed);
            [st.s, st.vs] = advance(st.s, st.vs, ts, STRETCH_FOLLOW_STIFFNESS, STRETCH_FOLLOW_ZETA, elapsed);
          }
          paint(element, st);
          const tx = drag.moved ? drag.tx : 0;
          const ty = drag.moved ? drag.ty : 0;
          const tu = drag.moved ? 1 : PRESS_SCALE;
          const ts = drag.moved ? drag.ts : 1;
          const atTarget = Math.abs(st.x - tx) < 0.04 && Math.abs(st.y - ty) < 0.04
            && Math.abs(st.u - tu) < 0.001 && Math.abs(st.s - ts) < 0.0015
            && Math.abs(st.vx) < 2 && Math.abs(st.vy) < 2 && Math.abs(st.vu) < 0.04 && Math.abs(st.vs) < 0.04;
          // 追平后停循环，按住不动时不空转；下一次 pointermove / pointerup 再唤醒。
          if (!atTarget) frameRef.current = window.requestAnimationFrame(tick);
          return;
        }

        if (elapsed > 0) {
          [st.x, st.vx] = advance(st.x, st.vx, 0, RELEASE_STIFFNESS, RELEASE_ZETA, elapsed);
          [st.y, st.vy] = advance(st.y, st.vy, 0, RELEASE_STIFFNESS, RELEASE_ZETA, elapsed);
          [st.u, st.vu] = advance(st.u, st.vu, 1, SCALE_RELEASE_STIFFNESS, SCALE_RELEASE_ZETA, elapsed);
          [st.s, st.vs] = advance(st.s, st.vs, 1, STRETCH_RELEASE_STIFFNESS, STRETCH_RELEASE_ZETA, elapsed);
        }
        paint(element, st);
        // 收敛阈值定在亚像素（<0.12px）、0.25% 形变以内，肉眼不可见即交还样式，不留长尾空转。
        const settled = Math.abs(st.x) < 0.12 && Math.abs(st.y) < 0.12
          && Math.abs(st.u - 1) < 0.0025 && Math.abs(st.s - 1) < 0.0025
          && Math.abs(st.vx) < 3 && Math.abs(st.vy) < 3 && Math.abs(st.vu) < 0.06 && Math.abs(st.vs) < 0.06;
        if (settled) {
          releaseVisual(element);
          return;
        }
        frameRef.current = window.requestAnimationFrame(tick);
      };

      const ensureLoop = () => {
        if (frameRef.current !== 0) return;
        lastFrameRef.current = null;
        frameRef.current = window.requestAnimationFrame(tick);
      };

      React.useEffect(() => {
        const element = ref.current;
        if (element === null) return undefined;
        // 用户在设置里关掉拖拽动效时不挂监听器，按钮退回普通 CSS 点击行为。
        if (!enabled) return undefined;
        const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

        // React 重渲染若重写 className 会抹掉手动加的 ts-jelly；内联 transition
        // 已保证 transform 不过渡，这里再把标记补回去，防 :active 规则复活。
        const classObserver = new MutationObserver(() => {
          if (holdingRef.current && !element.classList.contains('ts-jelly')) {
            element.classList.add('ts-jelly');
          }
        });
        classObserver.observe(element, { attributes: true, attributeFilter: ['class'] });

        const recordSample = (drag, event) => {
          const t = Number.isFinite(event.timeStamp) ? event.timeStamp : window.performance.now();
          drag.trail.push({ x: event.clientX, y: event.clientY, t });
          while (drag.trail.length > 2 && t - drag.trail[0].t > 80) drag.trail.shift();
        };

        /** 跨过阈值瞬间把目标偏置对齐到当前弹簧值，保证目标本身也连续无跳变。 */
        const calibrateTargets = (drag, rawX, rawY, rawDist) => {
          const dirX = rawDist > 0 ? rawX / rawDist : Math.cos(drag.angle);
          const dirY = rawDist > 0 ? rawY / rawDist : Math.sin(drag.angle);
          const excess = Math.max(0, rawDist - DEADZONE);
          const st = stateRef.current;
          drag.biasX = st.x - dirX * rubberPull(excess);
          drag.biasY = st.y - dirY * rubberPull(excess);
          drag.sBias = st.s - 1 - stretchAt(excess);
          drag.angle = rawDist > 0.5 ? Math.atan2(rawY, rawX) : st.angle;
        };

        const onPointerDown = (event) => {
          if (event.button !== 0) return;
          if (reduceMotion() || element.disabled || element.hasAttribute('disabled')) return;
          if (dragRef.current !== null) return;
          const st = stateRef.current;
          // 回弹途中再次按下：保留当前位置、形变与速度，直接把弹簧目标接住到当前姿态。
          acquireVisual(element);
          dragRef.current = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            moved: false,
            tx: st.x,
            ty: st.y,
            ts: st.s,
            biasX: st.x,
            biasY: st.y,
            sBias: 0,
            angle: st.angle,
            trail: [{ x: event.clientX, y: event.clientY, t: event.timeStamp }],
          };
          try { element.setPointerCapture?.(event.pointerId); } catch { /* 忽略 */ }
          ensureLoop();
        };

        /*
         * 拖拽结束后浏览器仍会补发一次 click。用捕获阶段吞掉这一次，避免「拖一下
         * 设置按钮顺手把浮层打开」。少数平台拖到按钮外松手不派发 click，因此
         * 兜底 60ms 后自动失效——足够覆盖紧随 pointerup 的那次 click，又不会
         * 吞掉用户随后主动发起的下一次点击。
         */
        let swallowClick = false;
        let swallowTimer = 0;
        const onClickCapture = (event) => {
          if (!swallowClick) return;
          swallowClick = false;
          window.clearTimeout(swallowTimer);
          event.preventDefault();
          event.stopPropagation();
        };

        const onPointerMove = (event) => {
          const drag = dragRef.current;
          if (drag === null || drag.id !== event.pointerId) return;
          const rawX = event.clientX - drag.startX;
          const rawY = event.clientY - drag.startY;
          const rawDist = Math.hypot(rawX, rawY);
          recordSample(drag, event);
          if (!drag.moved && rawDist < DEADZONE) return;
          if (!drag.moved) {
            drag.moved = true;
            calibrateTargets(drag, rawX, rawY, rawDist);
          }
          const excess = Math.max(0, rawDist - DEADZONE);
          const dirX = rawDist > 0 ? rawX / rawDist : Math.cos(drag.angle);
          const dirY = rawDist > 0 ? rawY / rawDist : Math.sin(drag.angle);
          drag.tx = drag.biasX + dirX * rubberPull(excess);
          drag.ty = drag.biasY + dirY * rubberPull(excess);
          drag.angle = Math.atan2(rawY, rawX);
          // 拖拽目标用不含甩动微量的基础拉伸；甩动速度增量只在拖动中轻微叠加。
          const recent = drag.trail.length >= 2
            ? Math.hypot(drag.trail.at(-1).x - drag.trail[0].x, drag.trail.at(-1).y - drag.trail[0].y)
              / Math.max(8, drag.trail.at(-1).t - drag.trail[0].t) * 1000
            : 0;
          const velBoost = Math.min(0.03, recent / 1400 * 0.03);
          drag.ts = Math.min(1.3, Math.max(0.85, drag.sBias + 1 + stretchAt(excess) + velBoost));
          ensureLoop();
        };

        const finishDrag = (event, cancelled) => {
          const drag = dragRef.current;
          if (drag === null || drag.id !== event.pointerId) return;
          dragRef.current = null;
          try { element.releasePointerCapture?.(event.pointerId); } catch { /* 忽略 */ }
          if (drag.moved) {
            if (!cancelled) {
              // 甩动惯量：取最近 80ms 指针平均速度，克制地注入松手初速度；
              // 停稳再松手时速度近零，不会多冲。
              if (drag.trail.length >= 2) {
                const first = drag.trail[0];
                const last = drag.trail.at(-1);
                const spanMs = last.t - first.t;
                if (spanMs >= 8) {
                  let pvx = ((last.x - first.x) / spanMs) * 1000 * 0.14;
                  let pvy = ((last.y - first.y) / spanMs) * 1000 * 0.14;
                  const speed = Math.hypot(pvx, pvy);
                  if (speed > 130) { pvx = (pvx / speed) * 130; pvy = (pvy / speed) * 130; }
                  const st = stateRef.current;
                  st.vx = Math.max(-650, Math.min(650, st.vx + pvx));
                  st.vy = Math.max(-650, Math.min(650, st.vy + pvy));
                }
              }
              swallowClick = true;
              window.clearTimeout(swallowTimer);
              swallowTimer = window.setTimeout(() => { swallowClick = false; }, 60);
            }
          }
          // 未拖动也只是松掉按压内缩，由同一组弹簧弹回 u=1，不直接清样式跳变。
          ensureLoop();
        };

        const onPointerUp = (event) => finishDrag(event, false);
        const onPointerCancel = (event) => finishDrag(event, true);
        // 窗口失焦兜底：防止指针在窗外松开导致按钮一直停在拉伸姿态。
        const onWindowBlur = () => {
          const drag = dragRef.current;
          if (drag === null) return;
          dragRef.current = null;
          try { element.releasePointerCapture?.(drag.id); } catch { /* 忽略 */ }
          ensureLoop();
        };

        element.addEventListener('pointerdown', onPointerDown);
        element.addEventListener('pointermove', onPointerMove);
        element.addEventListener('pointerup', onPointerUp);
        element.addEventListener('pointercancel', onPointerCancel);
        element.addEventListener('click', onClickCapture, true);
        window.addEventListener('blur', onWindowBlur);
        return () => {
          stopLoop();
          window.clearTimeout(swallowTimer);
          classObserver.disconnect();
          dragRef.current = null;
          releaseVisual(element);
          element.removeEventListener('pointerdown', onPointerDown);
          element.removeEventListener('pointermove', onPointerMove);
          element.removeEventListener('pointerup', onPointerUp);
          element.removeEventListener('pointercancel', onPointerCancel);
          element.removeEventListener('click', onClickCapture, true);
          window.removeEventListener('blur', onWindowBlur);
        };
      }, [maxPull, stretch, enabled]);

      return ref;
    }

    /**
     * 卡片的按压倾斜。
     *
     * 物理模型：卡片是一块薄板，指针在某个位置把它压住，那一角就往屏幕里沉，
     * 整块绕「压点与中心连线」的垂直轴倾斜。压左上角 → 左上角陷进去、右下角
     * 微微翘起；压右下角反之。用 CSS 3D 的 rotateX / rotateY 表达：
     *
     * 屏幕坐标是 x 向右、y 向下、z 指向观察者，按 CSS 的旋转矩阵算下来：
     *   rotateX 正角 → 顶边 z 变小（远离/沉），底边靠近
     *   rotateY 正角 → 右边远离（沉），左边靠近
     *
     * 于是「让压点那一侧沉进去」需要：
     *   tiltX = -ny · θ   上半(ny<0) → 正角 → 顶边沉
     *   tiltY = +nx · θ   左半(nx<0) → 负角 → 左边沉
     *
     * 两个符号不一样，很容易凭直觉写错（写成同号会变成「压哪翘哪」）。
     * 改动这里请拿左上角验证：左上角应当陷进去，而不是抬起来。
     *
     * 倾斜量按压点到中心的归一化半径增长，并留一段中心死区：鼠标停在卡片正中间
     * 时卡片是平的，越靠近角越明显——这既符合「按哪儿哪儿沉」，也不会让鼠标
     * 扫过文字时整卡跟着晃。
     *
     * 离开卡片后倾斜量用欠阻尼弹簧回 0，回弹一次收住。
     *
     * 挂在容器上做事件委托；只写 CSS 自定义属性 + transform，不进 React state。
     */
    function useEdgePressure(ref, enabled) {
      React.useEffect(() => {
        const root = ref.current;
        if (root === null) return undefined;
        // 用户在设置里关掉了卡片压感，或系统要求减少动态效果：不挂监听器，卡片保持平放。
        if (!enabled) return undefined;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true) return undefined;
        /*
         * 倾角按卡片尺寸归一，否则大小卡片的观感会不一致：
         * 同样 4.5°，600px 宽的卡片角点要移动约 600·sin(4.5°) ≈ 47px，而
         * 200px 的小卡片只移动 16px——大卡看起来「歪得厉害」，小卡几乎没动。
         *
         * 所以固定的是「角点下沉的像素量」，角度由它反推：
         *   θ = asin(SINK_PX / 半对角线)
         * 这样尺寸不同的卡片，按在角落时角点沉下去的深度一致。
         */
        const SINK_PX = 11;
        // 角度上限：超小卡片反推出来会很大，夹住避免像翻牌。
        const MAX_TILT = 4.2;
        // 最大内缩：倾斜时轻微缩一点，强化「被压住」的观感。
        const MAX_SINK = 0.008;
        // 中心死区（归一化半径 0..1），死区外线性增长到 1。
        const DEADZONE = 0.30;
        // 回弹弹簧：k=200、ζ=0.58，回弹一次后收住。
        const STIFFNESS = 200;
        const DAMPING = 2 * Math.sqrt(STIFFNESS) * 0.58;
        const STEP = 1 / 240;

        // 指针当前压住的卡片：{ nx, ny, value, limit }。
        let activeCard = null;
        let active = null;
        // 正在弹回的卡片各自一条弹簧，共用一个 rAF；换卡时旧卡继续自己放平，
        // 不会被新卡打断，也不会卡在倾斜状态。
        const returning = new Map();
        let frame = 0;
        let last = 0;

        const limitOf = (width, height) => {
          const halfDiagonal = Math.hypot(width, height) / 2;
          if (!(halfDiagonal > 0)) return MAX_TILT;
          const radians = Math.asin(Math.min(1, SINK_PX / halfDiagonal));
          return Math.min(MAX_TILT, (radians * 180) / Math.PI);
        };

        // 角度随压点变化时算一次并记在 tilt 里；逐帧回弹只复用这个角度、只写变量，
        // 不在每一帧读 getBoundingClientRect（那会强制同步布局）。
        const paint = (card, tilt, value) => {
          const tiltX = -tilt.ny * tilt.limit * value;
          const tiltY = tilt.nx * tilt.limit * value;
          card.style.setProperty('--ts-tilt-x', `${tiltX.toFixed(2)}deg`);
          card.style.setProperty('--ts-tilt-y', `${tiltY.toFixed(2)}deg`);
          card.style.setProperty('--ts-sink', (1 - MAX_SINK * value).toFixed(5));
        };

        const clear = (card) => {
          card.style.removeProperty('--ts-tilt-x');
          card.style.removeProperty('--ts-tilt-y');
          card.style.removeProperty('--ts-sink');
          card.classList.remove('ts-card-pressed');
        };

        // 指针位置按屏幕刷新率合并采样：高回报率鼠标一帧内可能派发几十次 pointermove，
        // 只在 rAF 里处理最新一次，保证每帧最多读一次矩形、写一次样式。
        let moveFrame = 0;
        let pendingPoint = null;

        const tick = (now) => {
          frame = 0;
          const elapsed = (now - last) / 1000;
          // rAF 首帧时间戳可能略早于排帧时的 performance.now()：不倒拨时钟，等下一帧。
          if (elapsed <= 0) {
            if (returning.size > 0) frame = window.requestAnimationFrame(tick);
            return;
          }
          last = now;
          const dtFrame = Math.min(0.05, elapsed);
          for (const [card, anim] of returning) {
            let remaining = dtFrame;
            while (remaining > 0) {
              const dt = Math.min(STEP, remaining);
              remaining -= dt;
              anim.velocity += (-STIFFNESS * anim.value - DAMPING * anim.velocity) * dt;
              anim.value += anim.velocity * dt;
            }
            if (Math.abs(anim.value) < 0.004 && Math.abs(anim.velocity) < 0.02) {
              returning.delete(card);
              clear(card);
              continue;
            }
            // 过冲只压到 0：弹回放平即止，不反向翘起。
            anim.value = Math.max(0, anim.value);
            paint(card, anim, anim.value);
          }
          if (returning.size > 0) frame = window.requestAnimationFrame(tick);
        };

        const ensureTicking = () => {
          if (frame !== 0) return;
          last = window.performance.now();
          frame = window.requestAnimationFrame(tick);
        };

        /** 松开当前卡片：把当前倾斜量交给回弹队列，随后由 rAF 逐帧放平。 */
        const release = (card) => {
          if (card === null || activeCard !== card || active === null) return;
          returning.set(card, {
            nx: active.nx,
            ny: active.ny,
            limit: active.limit,
            value: active.value,
            velocity: 0,
          });
          activeCard = null;
          active = null;
          ensureTicking();
        };

        const applyPoint = (clientX, clientY, target) => {
          const card = activeCard !== null && activeCard.isConnected && activeCard.contains(target)
            ? activeCard
            : target?.closest?.('.ts-card') ?? null;
          if (card === null) {
            release(activeCard);
            return;
          }
          if (card !== activeCard) {
            release(activeCard);
            activeCard = card;
            active = null;
          }
          const box = card.getBoundingClientRect();
          if (box.width <= 0 || box.height <= 0) {
            release(card);
            return;
          }
          const cx = box.width / 2;
          const cy = box.height / 2;
          const nx = (clientX - box.left - cx) / cx;
          const ny = (clientY - box.top - cy) / cy;
          // 归一化半径：角落处为 1，中心为 0。
          const radius = Math.min(1, Math.hypot(nx, ny) / Math.SQRT2);
          const raw = radius <= DEADZONE ? 0 : (radius - DEADZONE) / (1 - DEADZONE);
          // smoothstep：进出死区时没有折角。
          const strength = raw * raw * (3 - 2 * raw);
          if (strength <= 0) {
            // 中心死区：松开当前卡片，让它从最后一次倾斜量平滑放平。
            release(card);
            return;
          }
          // 指针重新压回一张正在回弹的卡：停掉它的回弹，改由指针接管。
          returning.delete(card);
          const limit = limitOf(box.width, box.height);
          if (active === null) {
            active = { nx, ny, value: strength, limit };
            card.classList.add('ts-card-pressed');
          } else {
            active.nx = nx;
            active.ny = ny;
            active.value = strength;
            active.limit = limit;
          }
          paint(card, active, strength);
        };

        const flushMove = () => {
          moveFrame = 0;
          const point = pendingPoint;
          pendingPoint = null;
          if (point === null) return;
          applyPoint(point.x, point.y, point.target);
        };

        const cancelPendingMove = () => {
          pendingPoint = null;
          if (moveFrame !== 0) {
            window.cancelAnimationFrame(moveFrame);
            moveFrame = 0;
          }
        };

        const onPointerMove = (event) => {
          pendingPoint = { x: event.clientX, y: event.clientY, target: event.target };
          if (moveFrame === 0) moveFrame = window.requestAnimationFrame(flushMove);
        };

        const onPointerLeave = () => {
          cancelPendingMove();
          release(activeCard);
        };

        root.addEventListener('pointermove', onPointerMove);
        root.addEventListener('pointerleave', onPointerLeave);
        return () => {
          if (frame !== 0) window.cancelAnimationFrame(frame);
          frame = 0;
          cancelPendingMove();
          if (activeCard !== null) clear(activeCard);
          for (const card of returning.keys()) clear(card);
          returning.clear();
          activeCard = null;
          active = null;
          root.removeEventListener('pointermove', onPointerMove);
          root.removeEventListener('pointerleave', onPointerLeave);
        };
      }, [ref, enabled]);
    }

    /**
     * 苹果风分段控件：一个跟随式指示器 + 可长按拖动。
     *
     * 指示器是独立的一层绝对定位胶囊，位置与宽度按当前项的实测盒子写进
     * --ts-seg-x / --ts-seg-w，所以文字宽度变化（中英文切换）会自动跟着。
     *
     * 交互：
     *  - 点击某一项 → 指示器由 CSS 过渡滑过去（280ms，轻微过冲后收住）；
     *  - 在控件上按住并横向拖动 → 指示器脱离选中项跟着指针走，并按拖动距离
     *    横向拉伸（离得越远拉得越长，最多 18%），像一块被拽着的橡皮；
     *  - 松手 → 吸附到指针下方那一项，位置/宽度/拉伸三条弹簧同一节奏收敛，
     *    并把松手瞬间的指针速度带进去，运动不断档。
     *
     * 拖动与回弹期间不 setState，只写 CSS 变量；由 JS 弹簧全程接管指示器，
     * 即使松手提交了新选中项，选中项变化触发的定位 effect 也不会再用 CSS 过渡
     * 抢方向盘。父组件重渲染（时钟、悬停提示等）不会重建定位 effect，正在
     * 进行的跟手拖动不会被中途套上过渡。
     */
    function SegmentedTabs(props) {
      const items = Array.isArray(props.items) ? props.items : [];
      const value = props.value;
      const onChange = typeof props.onChange === 'function' ? props.onChange : undefined;
      const label = typeof props.label === 'string' ? props.label : '';
      const rootRef = React.useRef(null);
      const indicatorRef = React.useRef(null);
      const dragRef = React.useRef(null);
      const frameRef = React.useRef(0);
      // JS 弹簧正在驱动指示器（拖动中或回弹中）：此期间选中项变化不再走 CSS 滑行。
      const springOwnedRef = React.useRef(false);
      // 拖动松手提交的新选中项 id；这次 value 变化由弹簧自己收尾。
      const springCommitRef = React.useRef(null);
      // 拖动阶段最后写入的拉伸量/位置/宽度/指针速度。settle 从这里接着弹，
      // 不依赖 DOM 读回（父组件重渲染可能替换指示器节点，新节点上行内变量是空的）。
      const dragScaleRef = React.useRef(1);
      const dragXRef = React.useRef(0);
      const dragWRef = React.useRef(0);
      const dragVxRef = React.useRef(0);
      // 是否已经完成首次定位（首帧直接落位，不做滑入动画）。
      const placedRef = React.useRef(false);
      // 瞬时落位后恢复 CSS 过渡的 rAF、拖拽位置合并写入的 rAF。
      const placeRafRef = React.useRef(0);
      const dragFrameRef = React.useRef(0);
      // 本次指针序列已构成拖拽：吞掉紧随的一次原生 click，避免拖完又触发按钮点击切换。
      const suppressClickRef = React.useRef(false);
      /*
       * 最新 props 的镜像：事件监听只挂一次，从 ref 里读当前值。
       */
      const latestRef = React.useRef({ items, value, onChange });
      latestRef.current = { items, value, onChange };

      // items 每次父组件渲染都是新数组；按内容压成键，内容不变就不重跑定位 effect。
      const itemsKey = items.map((item) => `${item.id}\u0001${item.label}`).join('\u0002');

      const stopSpring = () => {
        if (frameRef.current !== 0) {
          window.cancelAnimationFrame(frameRef.current);
          frameRef.current = 0;
        }
      };

      /** 量出第 index 项在控件内的左偏移与宽度，写到指示器上。 */
      const place = React.useCallback((index, animate) => {
        const root = rootRef.current;
        const indicator = indicatorRef.current;
        if (root === null || indicator === null) return;
        const buttons = root.querySelectorAll('.ts-seg-btn');
        const button = buttons[index];
        if (button === undefined) return;
        const box = button.getBoundingClientRect();
        /*
         * offsetLeft 本身就是相对 offsetParent 的 **padding box** 边缘算的，
         * 而指示器 position:absolute; left:0 的原点也是 padding box 的左上角，
         * 两者同一基准，直接取用即可。多减一个 border/padding 会让它整体左移。
         */
        const offsetX = button.offsetLeft;
        if (animate) {
          // 点击滑行前先交还 CSS 过渡能力。
          if (placeRafRef.current !== 0) {
            window.cancelAnimationFrame(placeRafRef.current);
            placeRafRef.current = 0;
          }
          indicator.style.transition = '';
        } else {
          /*
           * 瞬时落位（首次挂载、尺寸变化跟随）：关掉过渡再写变量即可在同一轮样式计算里
           * 直接落位，不需要读 offsetWidth 强制同步重排（侧栏开合动画逐帧改宽度时尤其重要）。
           * 连续变化期间每次回调都顺延恢复，稳定一帧后再把过渡交还给 .ts-seg-glide。
           */
          indicator.style.transition = 'none';
          if (placeRafRef.current !== 0) window.cancelAnimationFrame(placeRafRef.current);
          placeRafRef.current = window.requestAnimationFrame(() => {
            placeRafRef.current = 0;
            indicator.style.transition = '';
          });
        }
        indicator.style.setProperty('--ts-seg-x', `${offsetX.toFixed(2)}px`);
        indicator.style.setProperty('--ts-seg-w', `${box.width.toFixed(2)}px`);
        // 同步给 settle 的起点，避免下一次拖拽从旧位置起跳。
        dragXRef.current = offsetX;
        dragWRef.current = box.width;
      }, []);

      // 选中项、文字或尺寸变化时重新定位。ResizeObserver 覆盖「面板宽度变了、
      // 文字换行导致按钮变宽」这类情况。
      React.useEffect(() => {
        const root = rootRef.current;
        if (root === null) return undefined;
        const indexOfValue = () => Math.max(0, latestRef.current.items.findIndex((item) => item.id === latestRef.current.value));
        if (!placedRef.current) {
          placedRef.current = true;
          place(indexOfValue(), false);
        } else {
          const commitId = springCommitRef.current;
          springCommitRef.current = null;
          if (springOwnedRef.current && commitId === value) {
            // 拖动松手提交的选中项：settle 的弹簧已经在飞向目标，不用 CSS 过渡插手。
          } else {
            if (springOwnedRef.current) {
              // 上一段回弹还没收完就点了别项：停掉弹簧，交回 CSS 滑行。
              stopSpring();
              springOwnedRef.current = false;
              dragScaleRef.current = 1;
              indicatorRef.current?.style.setProperty('--ts-seg-scale', '1');
            }
            root.classList.add('ts-seg-glide');
            place(indexOfValue(), true);
          }
        }
        const observer = new ResizeObserver(() => {
          if (springOwnedRef.current) return;
          place(indexOfValue(), false);
        });
        observer.observe(root);
        return () => {
          observer.disconnect();
          if (placeRafRef.current !== 0) {
            window.cancelAnimationFrame(placeRafRef.current);
            placeRafRef.current = 0;
          }
          if (indicatorRef.current !== null) indicatorRef.current.style.transition = '';
        };
      }, [value, itemsKey, place]);

      React.useEffect(() => () => {
        stopSpring();
        if (placeRafRef.current !== 0) {
          window.cancelAnimationFrame(placeRafRef.current);
          placeRafRef.current = 0;
        }
      }, []);

      /** 松手：吸附到最近一项，位置、宽度、拉伸量一起弹簧收敛。 */
      const settle = (targetIndex) => {
        const indicator = indicatorRef.current;
        const root = rootRef.current;
        if (indicator === null || root === null) return;
        stopSpring();
        root.classList.remove('ts-seg-glide');
        springOwnedRef.current = true;
        const buttons = root.querySelectorAll('.ts-seg-btn');
        const button = buttons[targetIndex];
        if (button === undefined) {
          springOwnedRef.current = false;
          return;
        }
        const targetX = button.offsetLeft;
        const targetW = button.getBoundingClientRect().width;

        // 起点：拖动阶段最后写入的值（不读 DOM，节点可能已被替换）。
        const fromX = Number.isFinite(dragXRef.current) ? dragXRef.current : targetX;
        const fromW = Number.isFinite(dragWRef.current) && dragWRef.current > 0
          ? dragWRef.current
          : targetW;
        const fromScale = Number.isFinite(dragScaleRef.current) && dragScaleRef.current > 0
          ? dragScaleRef.current
          : 1;

        /*
         * ζ 取 0.78：位置与宽度稳稳滑到位，只留约 1–2px 的轻微过冲；
         * 拉伸量仍用低阻尼（0.3）来回荡出果冻感。两者共用同一组刚度与收敛时刻。
         * 位置弹簧承接松手瞬间的指针速度（取一半、封顶 240px/s），让手势与吸附
         * 连成一段运动，同时不至于甩过头。
         */
        const stiffness = 210;
        const posDamping = 2 * Math.sqrt(stiffness) * 0.78;
        const scaleDamping = 2 * Math.sqrt(stiffness) * 0.3;

        let x = fromX;
        let w = fromW;
        let scale = fromScale;
        let vx = Math.max(-240, Math.min(240, dragVxRef.current * 0.5));
        let vw = 0;
        let vs = 0;
        dragVxRef.current = 0;
        let last = window.performance.now();
        const step = 1 / 240;

        const tick = (now) => {
          const elapsed = (now - last) / 1000;
          // 首帧 rAF 时间戳可能早于性能计时起点：不推进也不倒拨时钟，等下一帧。
          if (elapsed <= 0) {
            frameRef.current = window.requestAnimationFrame(tick);
            return;
          }
          last = now;
          const dtFrame = Math.min(0.05, elapsed);
          let remaining = dtFrame;
          while (remaining > 0) {
            const dt = Math.min(step, remaining);
            remaining -= dt;
            vx += (-stiffness * (x - targetX) - posDamping * vx) * dt;
            vw += (-stiffness * (w - targetW) - posDamping * vw) * dt;
            vs += (-stiffness * (scale - 1) - scaleDamping * vs) * dt;
            x += vx * dt;
            w += vw * dt;
            scale += vs * dt;
          }
          const done = Math.abs(x - targetX) < 0.4 && Math.abs(vx) < 4
            && Math.abs(w - targetW) < 0.4 && Math.abs(vw) < 4
            && Math.abs(scale - 1) < 0.004 && Math.abs(vs) < 0.04;
          if (done) {
            // 收尾写死到目标值，避免停在亚像素上。
            indicator.style.setProperty('--ts-seg-x', `${targetX.toFixed(2)}px`);
            indicator.style.setProperty('--ts-seg-w', `${targetW.toFixed(2)}px`);
            indicator.style.setProperty('--ts-seg-scale', '1');
            dragXRef.current = targetX;
            dragWRef.current = targetW;
            dragScaleRef.current = 1;
            frameRef.current = 0;
            springOwnedRef.current = false;
            springCommitRef.current = null;
            return;
          }
          indicator.style.setProperty('--ts-seg-x', `${x.toFixed(2)}px`);
          indicator.style.setProperty('--ts-seg-w', `${Math.max(1, w).toFixed(2)}px`);
          indicator.style.setProperty('--ts-seg-scale', scale.toFixed(4));
          frameRef.current = window.requestAnimationFrame(tick);
        };
        frameRef.current = window.requestAnimationFrame(tick);
      };

      React.useEffect(() => {
        const root = rootRef.current;
        const indicator = indicatorRef.current;
        if (root === null || indicator === null) return undefined;
        const reduceMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;

        const indexAt = (clientX) => {
          const buttons = root.querySelectorAll('.ts-seg-btn');
          for (let i = 0; i < buttons.length; i += 1) {
            const box = buttons[i].getBoundingClientRect();
            if (clientX >= box.left && clientX <= box.right) return i;
          }
          // 拖出边界：贴到最近的一端，而不是跳回原处。
          const first = buttons[0]?.getBoundingClientRect();
          const last = buttons[buttons.length - 1]?.getBoundingClientRect();
          if (first === undefined || last === undefined) return -1;
          return clientX < first.left ? 0 : buttons.length - 1;
        };

        // 所有位置计算统一在 --ts-seg-x 所在的 padding box 坐标系里进行
        // （left:0 + translate(var(--ts-seg-x))，与 place() 写入的 offsetLeft 同基准）。
        const measurePaddingBox = () => {
          const rootBox = root.getBoundingClientRect();
          const style = getComputedStyle(root);
          const padLeft = parseFloat(style.paddingLeft) || 0;
          const padRight = parseFloat(style.paddingRight) || 0;
          const contentWidth = Math.max(0, root.clientWidth - padLeft - padRight);
          return { paddingBoxLeft: rootBox.left + root.clientLeft, padLeft, contentWidth };
        };

        const computeDragPoint = (drag) => {
          const baseWidth = drag.baseWidth;
          const stretch = 1 + Math.min(0.18, (Math.abs(drag.pointerClientX - drag.startX) / drag.contentWidth) * 0.9);
          // scaleX 绕中心缩放，指示器视觉中心 = --ts-seg-x + baseWidth/2（与拉伸量无关），
          // 令视觉中心严格等于指针位置即可；半外扩量 halfGrow 只参与边界夹取，不进位置公式。
          const halfGrow = (baseWidth * (stretch - 1)) / 2;
          const pointerX = drag.pointerClientX - drag.paddingBoxLeft;
          const left = pointerX - baseWidth / 2;
          // 夹取视觉左/右边缘与按钮原始边界一致（内边距内缩 padLeft），两端留白对称、不贴边框。
          const minX = drag.padLeft + halfGrow;
          const maxX = drag.padLeft + drag.contentWidth - baseWidth - halfGrow;
          const x = Math.max(minX, Math.min(Math.max(minX, maxX), left));
          return { x, stretch };
        };

        const writeDragPoint = (drag) => {
          const { x, stretch } = computeDragPoint(drag);
          indicator.style.setProperty('--ts-seg-x', `${x.toFixed(2)}px`);
          indicator.style.setProperty('--ts-seg-scale', stretch.toFixed(4));
          // 同步给 settle 的起点：不依赖 DOM 读回（父组件重渲染可能替换节点）。
          dragXRef.current = x;
          dragScaleRef.current = stretch;
          dragWRef.current = drag.baseWidth;
        };

        const scheduleDragPaint = () => {
          if (dragFrameRef.current !== 0) return;
          dragFrameRef.current = window.requestAnimationFrame(() => {
            dragFrameRef.current = 0;
            const drag = dragRef.current;
            if (drag === null || !drag.moved) return;
            writeDragPoint(drag);
          });
        };

        const cancelDragFrame = () => {
          if (dragFrameRef.current !== 0) {
            window.cancelAnimationFrame(dragFrameRef.current);
            dragFrameRef.current = 0;
          }
        };

        // 最近 80ms 轨迹均值估算甩动速度：过滤高回报率鼠标的单帧时间戳抖动，松手速度更干净。
        const trailVelocity = (drag, nowT) => {
          const trail = drag.trail;
          while (trail.length > 2 && nowT - trail[0].t > 80) trail.shift();
          if (trail.length < 2 || nowT - trail[trail.length - 1].t > 80) return 0;
          const first = trail[0];
          const lastSample = trail[trail.length - 1];
          const dt = (lastSample.t - first.t) / 1000;
          return dt >= 0.008 ? (lastSample.x - first.x) / dt : 0;
        };

        const onPointerDown = (event) => {
          suppressClickRef.current = false;
          if (event.button !== 0) return;
          if (reduceMotion()) return;
          // 只响应按下在按钮上的手势；点控件空白处不拖。
          if (event.target?.closest?.('.ts-seg-btn') === null) return;
          dragRef.current = {
            id: event.pointerId,
            baseWidth: 0,
            contentWidth: 0,
            padLeft: 0,
            paddingBoxLeft: 0,
            moved: false,
            startX: event.clientX,
            startT: event.timeStamp,
            pointerClientX: event.clientX,
            trail: [{ x: event.clientX, t: event.timeStamp }],
          };
          /*
           * 这里**不能**立刻 setPointerCapture：捕获之后浏览器会把后续的 click
           * 派发到捕获元素（root），按钮自己的 onClick 就再也收不到，表现就是
           * 「只能拖、点不动」。改为等真的开始移动（moved）再捕获，单纯点一下仍走原生 click。
           */
        };

        const onPointerMove = (event) => {
          const drag = dragRef.current;
          if (drag === null || drag.id !== event.pointerId) return;
          drag.pointerClientX = event.clientX;
          if (!drag.moved) {
            const dx = event.clientX - drag.startX;
            if (Math.abs(dx) < 3) return;
            const box = measurePaddingBox();
            const baseWidth = dragWRef.current > 0 ? dragWRef.current : 0;
            // 尺寸未就绪时不进入半成品拖动状态，保证过渡类与选中态不被中途摘掉。
            if (!(baseWidth > 0) || !(box.contentWidth > 0)) return;
            drag.moved = true;
            drag.baseWidth = baseWidth;
            drag.contentWidth = box.contentWidth;
            drag.padLeft = box.padLeft;
            drag.paddingBoxLeft = box.paddingBoxLeft;
            suppressClickRef.current = true;
            // 确认是拖动之后才捕获指针：这样拖到控件外也不会丢事件，
            // 而单纯点击时不会被捕获、click 仍落在按钮上。
            // 某些环境（指针已释放、合成事件）会抛 InvalidStateError，捕获失败
            // 不影响拖动本身，所以吞掉异常继续。
            try { root.setPointerCapture?.(event.pointerId); } catch { /* 忽略 */ }
            // 拖动期间由 JS 接管：停掉回弹、关掉 CSS 滑行过渡。
            stopSpring();
            springOwnedRef.current = true;
            springCommitRef.current = null;
            root.classList.remove('ts-seg-glide');
            drag.trail = [{ x: drag.startX, t: drag.startT }];
          }
          drag.trail.push({ x: event.clientX, t: event.timeStamp });
          while (drag.trail.length > 2 && event.timeStamp - drag.trail[0].t > 120) drag.trail.shift();
          scheduleDragPaint();
        };

        const finishDragCleanup = (event, drag) => {
          cancelDragFrame();
          try { root.releasePointerCapture?.(event.pointerId); } catch { /* 忽略 */ }
          dragRef.current = null;
        };

        const onPointerUp = (event) => {
          const drag = dragRef.current;
          if (drag === null || drag.id !== event.pointerId) return;
          const moved = drag.moved;
          if (moved) {
            // 先同步刷出松手瞬间的最新位置与速度，settle 无缝接手不回跳。
            drag.pointerClientX = event.clientX;
            drag.trail.push({ x: event.clientX, t: event.timeStamp });
            writeDragPoint(drag);
            dragVxRef.current = trailVelocity(drag, event.timeStamp);
          }
          finishDragCleanup(event, drag);
          if (!moved) return;
          const index = indexAt(event.clientX);
          const latest = latestRef.current;
          const target = index >= 0 ? latest.items[index] : undefined;
          const targetIndex = index >= 0 ? index : Math.max(0, latest.items.findIndex((item) => item.id === latest.value));
          const commit = target !== undefined && target.id !== latest.value;
          springCommitRef.current = commit ? target.id : null;
          settle(targetIndex);
          if (commit) latest.onChange?.(target.id);
        };

        const onPointerCancel = (event) => {
          const drag = dragRef.current;
          if (drag === null || drag.id !== event.pointerId) return;
          const moved = drag.moved;
          finishDragCleanup(event, drag);
          if (!moved) return;
          // 系统取消手势（非用户松手）：不提交新选中项，安静弹回当前选中项。
          dragVxRef.current = 0;
          const latest = latestRef.current;
          const currentIndex = Math.max(0, latest.items.findIndex((item) => item.id === latest.value));
          springCommitRef.current = null;
          settle(currentIndex);
        };

        const onClickCapture = (event) => {
          if (!suppressClickRef.current) return;
          suppressClickRef.current = false;
          event.preventDefault();
          event.stopPropagation();
        };

        root.addEventListener('pointerdown', onPointerDown);
        root.addEventListener('pointermove', onPointerMove);
        root.addEventListener('pointerup', onPointerUp);
        root.addEventListener('pointercancel', onPointerCancel);
        root.addEventListener('click', onClickCapture, true);
        return () => {
          cancelDragFrame();
          root.removeEventListener('pointerdown', onPointerDown);
          root.removeEventListener('pointermove', onPointerMove);
          root.removeEventListener('pointerup', onPointerUp);
          root.removeEventListener('pointercancel', onPointerCancel);
          root.removeEventListener('click', onClickCapture, true);
        };
        // 只挂一次：内部从 latestRef 读最新的 items / value / onChange，
        // 避免父组件重渲染时把进行中的拖动打断。
      }, []);

      return h('div', {
        ref: rootRef,
        className: 'ts-seg',
        role: 'tablist',
        'aria-label': label,
      },
        h('span', { ref: indicatorRef, className: 'ts-seg-indicator', 'aria-hidden': 'true' }),
        ...items.map((item) => h('button', {
          key: item.id,
          type: 'button',
          role: 'tab',
          'aria-selected': value === item.id ? 'true' : 'false',
          className: `ts-seg-btn${value === item.id ? ' ts-seg-btn-on' : ''}`,
          onClick: () => onChange?.(item.id),
        }, item.label)),
      );
    }

    /**
     * 设置浮层里的一行开关：左边文字、右边胶囊。
     * 用 role="switch" 而不是 checkbox：读屏会念「开关，已打开」。
     */
    function EffectToggle(props) {
      const checked = props.checked === true;
      return h('div', { className: 'ts-pop-row' },
        h('div', { className: 'ts-pop-row-main' },
          h('span', { className: 'ts-pop-label' }, props.label),
          props.hint === undefined || props.hint === null
            ? null
            : h('span', { className: 'ts-pop-hint' }, props.hint),
        ),
        h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': checked ? 'true' : 'false',
          'aria-label': props.label,
          className: `ts-toggle${checked ? ' ts-toggle-on' : ''}`,
          onClick: () => props.onChange?.(!checked),
        }, h('span', { className: 'ts-toggle-knob', 'aria-hidden': 'true' })),
      );
    }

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

    function IconCheck() {
      return h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M3.4 8.6 6.4 11.5 12.6 4.7' }),
      );
    }

    function IconCross() {
      return h('svg', { viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: '1.7', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M4.2 4.2 11.8 11.8' }),
        h('path', { d: 'M11.8 4.2 4.2 11.8' }),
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

    /**
     * 设置主页面侧栏里「消耗」那一项的导航图标（钱包线性标记，与原来自绘的
     * 图标同一笔画）。走官方 settings.section.icon 槽位渲染，尺寸由宿主传入，
     * 颜色跟随所在行的 currentColor。
     */
    function SettingsSectionIcon(props) {
      const size = Number.isFinite(props?.size) && props.size > 0 ? props.size : 16;
      return h('svg', {
        viewBox: '0 0 16 16',
        width: size,
        height: size,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: '1.25',
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true',
      },
        h('path', { d: 'M2.1 4.6c0-.9.7-1.6 1.6-1.6h8.6c.9 0 1.6.7 1.6 1.6v1H2.1z' }),
        h('path', { d: 'M2.1 4.6v6.8c0 .9.7 1.6 1.6 1.6h8.6c.9 0 1.6-.7 1.6-1.6V6.9' }),
        h('path', { d: 'M13.9 6.9h-2.6c-.8 0-1.4.6-1.4 1.3s.6 1.3 1.4 1.3h2.6z' }),
      );
    }

    /** 消耗页的余额提醒：只留最低余额，0 表示关闭提醒。 */
    function LowBalanceSettings(props) {
      const t = props.t;
      // 设置缺席时按「关闭」渲染：一个缺失的 prop 不该把整页打掉。
      const settings = props.settings ?? { threshold: 0, dismissed: '' };
      const [draft, setDraft] = React.useState(String(settings.threshold || ''));
      const inputId = React.useId();
      const hintId = inputId + '-hint';
      const disabled = props.disabled === true;
      React.useEffect(() => {
        setDraft(String(settings.threshold || ''));
      }, [settings.threshold]);
      const commit = () => {
        const threshold = Math.max(0, Number(draft) || 0);
        // 改阈值时清掉「知道了」的静默标记：新阈值应该重新提醒。
        writeLowBalanceSettings({ ...settings, threshold, dismissed: '', dismissedAt: 0 });
      };
      const step = (direction) => {
        const input = props.inputRef?.current;
        if (!input || input.disabled || input.readOnly) return;
        input.focus({ preventScroll: true });
        // Keep native increment/decrement rules and the existing React change / blur commit.
        if (direction > 0) input.stepUp(); else input.stepDown();
        input.dispatchEvent(new Event('input', { bubbles: true }));
      };
      const stepButton = (direction, label, isDisabled) => h('button', {
        type: 'button',
        className: 'ts-step-btn',
        'aria-label': t(label),
        disabled: isDisabled,
        // Do not blur (which would commit pending edits) before a pointer step.
        onPointerDown: (event) => { if (event.button === 0) event.preventDefault(); },
        onClick: () => step(direction),
      }, h('svg', { viewBox: '0 0 12 12', fill: 'none', stroke: 'currentColor', strokeWidth: '1.4', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: direction < 0 ? 'm3 4.5 3 3 3-3' : 'm3 7.5 3-3 3 3' })));
      // 点过提醒条上的 × 就会按当前阈值静默；这里给一个恢复入口，
      // 否则用户只会看到「提醒不见了」却不知道去哪开。
      const silenced = settings.threshold > 0
        && settings.dismissed === String(settings.threshold)
        && settings.dismissedAt > 0
        && Date.now() - settings.dismissedAt < LOW_DISMISS_TTL_MS;
      return h('div', { className: 'ts-low' },
        h('div', { className: 'ts-low-field' },
          h('label', { className: 'ts-low-label', htmlFor: inputId }, t('lowThresholdLabel')),
          h('div', { className: 'ts-low-input-wrap' },
            h('span', { className: 'ts-low-prefix', 'aria-hidden': 'true' }, '¥'),
            h('input', {
              ref: props.inputRef,
              id: inputId,
              'aria-describedby': hintId,
              className: 'ts-low-input',
              type: 'number',
              min: 0,
              step: '0.01',
              disabled,
              value: draft,
              placeholder: t('lowThresholdOff'),
              onChange: (event) => setDraft(event.target.value),
              onBlur: commit,
              onKeyDown: (event) => { if (event.key === 'Enter') commit(); },
            }),
            h('div', { className: 'ts-low-steppers' },
              stepButton(-1, 'lowThresholdDown', disabled || Number(draft) <= 0),
              stepButton(1, 'lowThresholdUp', disabled),
            ),
          ),
          h('span', { className: 'ts-low-hint', id: hintId }, t('lowThresholdHint')),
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
     * 「今日用量」的小型订阅源：跟随 summary 路由的 30 秒内存缓存，
     * 侧栏与消耗页共享同一份数据，不额外发请求。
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
          const t = typeof this.props.t === 'function' ? this.props.t : (key) => key;
          return h('div', { className: 'tsb tsb-error' }, t('renderFailed').replace('{msg}', message));
        }
        return this.props.children;
      }
    }

    /** 统一的苹果风 4 列官方价目毛玻璃浮窗内容（消耗页账户徽章悬停展示）。 */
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
            ? h('span', { className: 'tsb-today' }, `${t('today')} `,
                h('b', null, h(FlipNumber, { text: fmtTokens(today.total) })))
            : null,
          h('span', { className: `tsb-badge ${peak.kind === 'off' ? 'tsb-badge-off' : 'tsb-badge-peak'}` },
            peak.kind === 'off' ? t('peakDiscount') : t('peak'),
          ),
        ),
        h('div', { className: 'tsb-peak' }, peakLineNode(peak, now, t)),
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

    /**「消耗」页右上方 Bento 卡：账户余额、赠金、徽章与 24 小时峰谷状态。 */
    function AccountBentoCard(props) {
      const t = props.t;
      const tip = props.tip;
      const store = props.store;
      const now = props.now;
      const peak = props.peak;
      const account = useAccountStore(store);
      const view = balanceView(account, t);
      const priceSummaryTip = buildPricePopover(peak, props.today, t);

      const renderBalance = () => {
        if (!view.signedIn) return h('div', { className: 'ts-account-balance ts-account-balance-muted' }, t('balanceSignedOut'));
        if (view.wallets !== undefined) {
          return h('div', { className: 'ts-account-balance' }, h(FlipNumber, { text: view.amount }));
        }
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
          h('div', { className: 'ts-account-countdown' }, peakLineNode(peak, now, t)),
          h(PeakTimeline, { t, tip, now, peak }),
        ),
      );
    }

    // Convert the trigger's computed radii to the same used corner proportions
    // as CSS. In particular 32px with a 999px radius is a 50% circle, not 999px.
    function matchGearCorners(trigger, panel) {
      const style = getComputedStyle(trigger);
      const w = Math.max(1, trigger.offsetWidth), h = Math.max(1, trigger.offsetHeight);
      const names = ['tl', 'tr', 'br', 'bl'];
      const properties = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'];
      const length = (part, side) => {
        if (part.endsWith('%')) return Number(part.slice(0, -1)) / 100;
        if (part.endsWith('px')) return Number(part.slice(0, -2)) / side;
        // Computed calc() can retain percentages. Resolve against this axis.
        try {
          const px = part.replace(/([+-]?(?:\d+\.?\d*|\.\d+))%/g, (_, n) => Number(n)*side/100 + 'px');
          return window.CSSNumericValue.parse(px).to('px').value / side;
        } catch { return .5; }
      };
      const axes = properties.map((corner) => {
        const value = style['border' + corner + 'Radius'];
        let depth = 0;
        const divider = [...value].findIndex((ch) => {
          if (ch === '(') depth++;
          if (ch === ')') depth--;
          return ch === ' ' && depth === 0;
        });
        const x = divider < 0 ? value : value.slice(0, divider);
        const y = divider < 0 ? value : value.slice(divider + 1).trim();
        return [Math.max(0, length(x,w)), Math.max(0, length(y,h))];
      });
      const [tl,tr,br,bl] = axes;
      const factor = 1 / Math.max(1, tl[0]+tr[0], br[0]+bl[0], tl[1]+bl[1], tr[1]+br[1]);
      for (let i = 0; i < names.length; i++) {
        panel.style.setProperty('--ts-' + names[i] + '-x', 100*factor*axes[i][0] + '%');
        panel.style.setProperty('--ts-' + names[i] + '-y', 100*factor*axes[i][1] + '%');
      }
    }

    // Fit the final sheet to the actual settings scrollport. Source and destination
    // are measured in the same frame, so narrow layouts and dragged buttons agree.
    function positionGearSheet(anchor, trigger, panel) {
      const a = anchor.getBoundingClientRect();
      // 按钮正在果冻形变/回弹时，getBoundingClientRect 含 transform 偏移；
      // 浮层起点要钉在未形变的布局位置上，否则回弹途中点开浮层会从歪掉的圆展开。
      const jellyActive = trigger.hasAttribute('data-jelly');
      const g = jellyActive
        ? { left: a.left + trigger.offsetLeft, top: a.top + trigger.offsetTop, width: trigger.offsetWidth, height: trigger.offsetHeight, right: a.left + trigger.offsetLeft + trigger.offsetWidth, bottom: a.top + trigger.offsetTop + trigger.offsetHeight }
        : trigger.getBoundingClientRect();
      matchGearCorners(trigger, panel);
      let l = 0, r = document.documentElement.clientWidth, t = 0, b = document.documentElement.clientHeight;
      for (let el = anchor.parentElement; el && el !== document.body; el = el.parentElement) {
        const style = getComputedStyle(el);
        if (style.overflowX === 'visible' && style.overflowY === 'visible') continue;
        const box = el.getBoundingClientRect();
        if (style.overflowX !== 'visible') { l = Math.max(l, box.left + el.clientLeft); r = Math.min(r, box.left + el.clientLeft + el.clientWidth); }
        if (style.overflowY !== 'visible') { t = Math.max(t, box.top + el.clientTop); b = Math.min(b, box.top + el.clientTop + el.clientHeight); }
      }
      const set = (name, n) => panel.style.setProperty(name, n + 'px');
      const width = Math.min(268, Math.max(1, r-l-12));
      set('--ts-pop-w', width);
      const x = Math.max(l+6, Math.min(g.right-width, r-width-6));
      const available = Math.max(1, b-t-12);
      set('--ts-pop-max-h', available);
      const height = panel.offsetHeight;
      const down = g.bottom+8, up = g.top-height-8;
      const y = Math.max(t+6, Math.min(down+height <= b-6 || up < t+6 ? down : up, b-height-6));
      set('--ts-pop-x', x-a.left); set('--ts-pop-y', y-a.top);
      set('--ts-gear-x', g.left-x); set('--ts-gear-y', g.top-y);
      set('--ts-gear-w', g.width); set('--ts-gear-h', g.height);
    }

    function useGearSheet(open, setOpen, anchorRef, buttonRef, inputRef) {
      const [held, setHeld] = React.useState(false);
      const panelRef = React.useRef(null), motion = React.useRef(null);
      const mounted = open || held;
      React.useLayoutEffect(() => {
        if (!mounted) return undefined;
        const a = anchorRef.current, btn = buttonRef.current, panel = panelRef.current;
        const place = () => positionGearSheet(a, btn, panel);
        place();
        const observer = new ResizeObserver(place);
        observer.observe(panel); observer.observe(a);
        const dismissOnScroll = (event) => {
          const scroller = event.target;
          if (scroller !== window && !scroller?.contains?.(a)) return;
          // The scrollport moved under the anchor. Dismiss before painting the
          // next frame instead of letting the floating surface chase the button.
          if (panel.contains(a.ownerDocument.activeElement)) btn.focus({ preventScroll: true });
          motion.current?.cancel(); motion.current = null;
          a.style.setProperty('--ts-gear-open', '0');
          a.style.setProperty('--ts-gear-rebound', '1');
          ReactDOM.flushSync(() => {
            setOpen(false);
            setHeld(false);
          });
        };
        window.addEventListener('resize', place);
        window.addEventListener('scroll', dismissOnScroll, true);
        return () => {
          observer.disconnect();
          window.removeEventListener('resize', place);
          window.removeEventListener('scroll', dismissOnScroll, true);
          motion.current?.cancel(); motion.current = null;
        };
      }, [mounted]);
      React.useLayoutEffect(() => {
        const a = anchorRef.current, panel = panelRef.current, btn = buttonRef.current;
        if (!panel || !a || !btn) return undefined;
        const key = '--ts-gear-open', rebound = '--ts-gear-rebound';
        const pose = getComputedStyle(a);
        const from = Number(pose.getPropertyValue(key)) || 0;
        const fromScale = Number(pose.getPropertyValue(rebound)) || 1;
        if (open) setHeld(true);
        // Read the current pose before cancelling: a fast toggle reverses in place.
        a.style.setProperty(key, String(from));
        a.style.setProperty(rebound, String(fromScale));
        motion.current?.cancel(); motion.current = null;
        positionGearSheet(a, btn, panel);
        const target = open ? 1 : 0, distance = Math.abs(target-from);
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        let alive = true;
        const finish = () => {
          if (!alive) return;
          a.style.setProperty(key, String(target));
          a.style.setProperty(rebound, '1');
          motion.current?.cancel(); motion.current = null;
          a.toggleAttribute('data-interactive', open);
          panel.inert = !open;
          if (!open) setHeld(false);
          else if (document.activeElement === btn || document.activeElement === document.body) {
            inputRef.current?.focus?.({ preventScroll: true });
          }
        };
        a.removeAttribute('data-interactive');
        panel.inert = true;
        if ((distance < .001 && Math.abs(fromScale-1) < .001)
            || media.matches || !window.CSS?.registerProperty || !a.animate) {
          finish();
          return undefined;
        }
        const travel = Math.max(75, (open ? 330 : 245)*Math.min(1,distance));
        const duration = travel + (open ? 0 : 150);
        const frames = open ? [
          { [key]: from, [rebound]: fromScale, easing: 'cubic-bezier(.22,.70,.25,1)' },
          { [key]: 1+.014*Math.min(1,distance), [rebound]: 1, offset: .76, easing: 'ease-out' },
          { [key]: 1, [rebound]: 1 }
        ] : [
          { [key]: from, [rebound]: fromScale, easing: 'cubic-bezier(.42,0,.36,1)' },
          // The sheet has landed. This is still the same skin; only its centered scale rebounds.
          { [key]: 0, [rebound]: 1, offset: travel/duration, easing: 'ease-out' },
          { [key]: 0, [rebound]: .92, offset: (travel+43)/duration, easing: 'ease-in-out' },
          { [key]: 0, [rebound]: 1.023, offset: (travel+98)/duration, easing: 'ease-out' },
          { [key]: 0, [rebound]: 1 },
        ];
        const anim = a.animate(frames, { duration, fill: 'forwards' });
        motion.current = anim;
        anim.onfinish = finish;
        const onReduce = e => { if (e.matches) finish(); };
        media.addEventListener('change', onReduce);
        return () => {
          alive = false;
          media.removeEventListener('change', onReduce);
          // Leave the live pose intact for the next direction to sample.
          anim.onfinish = null;
        };
      }, [open, mounted]);
      return { mounted, panelRef };
    }

    function TokenSpendPage({ t, store, tip }) {
      const [data, setData] = React.useState(null);
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState(null);
      const [selected, setSelected] = React.useState(null);
      const [heatFocused, setHeatFocused] = React.useState(false);
      const [hover, setHover] = React.useState(null);
      // 浮窗退场中的标记：hover 已清空但元素还要留 150ms 播退场动画。
      const [hoverLeaving, setHoverLeaving] = React.useState(false);
      const [heatMetric, setHeatMetric] = React.useState('total');
      const [settingsOpen, setSettingsOpen] = React.useState(false);
      /*
       * 刷新按钮的结果反馈：'ok' | 'fail' | null。
       * 成功后短暂变成绿色对号、失败变成红色叉号，随后自动回到普通刷新图标。
       * 由 flashRefreshOutcome 统一置位并排一个 1.6 秒的复位定时器。
       */
      const [refreshOutcome, setRefreshOutcome] = React.useState(null);
      const lowSettings = useLowBalanceSettings();
      const effects = useEffectsSettings();
      const { now, peak } = usePeakClock();
      const cardRef = React.useRef(null);
      const settingsRef = React.useRef(null);
      const thresholdInputRef = React.useRef(null);
      // 整页根节点：卡片的边缘压感靠它做事件委托。
      const pageRef = React.useRef(null);
      useEdgePressure(pageRef, effects.cardPress);
      const refreshBtnRef = useJellyDrag({ enabled: effects.jellyDrag });
      const settingsBtnRef = useJellyDrag({ enabled: effects.jellyDrag });
      const sheet = useGearSheet(settingsOpen, setSettingsOpen, settingsRef, settingsBtnRef, thresholdInputRef);
      const staleTimerRef = React.useRef(null);
      const refreshOutcomeTimerRef = React.useRef(null);
      const hoverTimerRef = React.useRef(null);
      const loadSeqRef = React.useRef(0);
      const inFlightRef = React.useRef(false);
      const lastLoadedAtRef = React.useRef(0);

      React.useEffect(() => () => {
        if (staleTimerRef.current !== null) window.clearTimeout(staleTimerRef.current);
        if (refreshOutcomeTimerRef.current !== null) window.clearTimeout(refreshOutcomeTimerRef.current);
        if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
        loadSeqRef.current += 1;
      }, []);

      // 页面上所有悬停说明都走同一只浮窗（原生 title 不能设计、也不跟主题）。
      const hoverTip = (content) => ({
        onMouseEnter: (event) => tip.show(event.currentTarget, content),
        onMouseLeave: () => tip.hide(),
      });

      const applySummary = React.useCallback((body) => {
        setError(null);
        setData(body);
        setSelected((prev) => {
          const list = Array.isArray(body.days) ? body.days : [];
          if (prev !== null && list.some((day) => day.date === prev)) return prev;
          const used = list.filter((day) => countersOf(day).total > 0);
          if (used.length > 0) return used[used.length - 1].date;
          return list.length > 0 ? list[list.length - 1].date : null;
        });
      }, []);

      /**
       * 刷新按钮的结果反馈：成功后短暂显示绿色对号，失败显示红色叉号。
       * 每次重新吸收结果时重置定时器，连点也只亮最后一次。
       */
      const flashRefreshOutcome = React.useCallback((ok) => {
        setRefreshOutcome(ok ? 'ok' : 'fail');
        if (refreshOutcomeTimerRef.current !== null) window.clearTimeout(refreshOutcomeTimerRef.current);
        refreshOutcomeTimerRef.current = window.setTimeout(() => {
          refreshOutcomeTimerRef.current = null;
          setRefreshOutcome(null);
        }, 1600);
      }, []);

      const load = React.useCallback(async (force, silent) => {
        const seq = loadSeqRef.current + 1;
        loadSeqRef.current = seq;
        inFlightRef.current = true;
        if (staleTimerRef.current !== null) {
          window.clearTimeout(staleTimerRef.current);
          staleTimerRef.current = null;
        }
        if (!silent) {
          setLoading(true);
          setError(null);
          // 新一轮刷新开始：先收掉上一次的对号/叉号，让位给旋转图标。
          setRefreshOutcome(null);
        }
        try {
          const body = await getJson(`/token-spend/summary${force ? '?refresh=1' : ''}`, t);
          if (seq !== loadSeqRef.current) return;
          applySummary(body);
          lastLoadedAtRef.current = Date.now();
          if (!silent) flashRefreshOutcome(true);
          // Host 已经在后台重算，延迟后取一次普通 summary（不带 refresh=1）即可；
          // 若这次仍 stale 就接受它，不再循环追打，最多补取一次。
          if (body.stale === true) {
            staleTimerRef.current = window.setTimeout(() => {
              staleTimerRef.current = null;
              if (seq !== loadSeqRef.current) return;
              void getJson('/token-spend/summary')
                .then((fresh) => {
                  if (seq !== loadSeqRef.current || !fresh || fresh.ok !== true) return;
                  applySummary(fresh);
                  lastLoadedAtRef.current = Date.now();
                })
                .catch(() => {});
            }, STALE_RETRY_MS);
          }
        } catch (failure) {
          if (seq !== loadSeqRef.current) return;
          if (!silent) {
            setError(String(failure?.message ?? failure));
            flashRefreshOutcome(false);
          }
        } finally {
          if (seq === loadSeqRef.current) {
            inFlightRef.current = false;
            if (!silent) setLoading(false);
          }
        }
      }, [applySummary, flashRefreshOutcome]);

      React.useEffect(() => {
        load(false);
      }, [load]);

      React.useEffect(() => {
        const maybeReload = () => {
          if (document.visibilityState !== 'visible') return;
          if (inFlightRef.current) return;
          if (lastLoadedAtRef.current === 0) return;
          if (Date.now() - lastLoadedAtRef.current < PAGE_REFRESH_MS) return;
          void load(false, true);
        };
        document.addEventListener('visibilitychange', maybeReload);
        window.addEventListener('focus', maybeReload);
        return () => {
          document.removeEventListener('visibilitychange', maybeReload);
          window.removeEventListener('focus', maybeReload);
        };
      }, [load]);

      // 设置浮层：点按钮开关，点外面或按 Esc 关闭。焦点先给浮层里的第一个控件，
      // 关闭后交还按钮，键盘用户不会掉到页面开头。
      React.useEffect(() => {
        if (!settingsOpen) return undefined;
        const onPointerDown = (event) => {
          const root = settingsRef.current;
          if (root === null) return;
          if (root.contains(event.target)) return;
          setSettingsOpen(false);
        };
        const onKeyDown = (event) => {
          if (event.key !== 'Escape' || event.defaultPrevented) return;
          event.preventDefault();
          settingsBtnRef.current?.focus?.({ preventScroll: true });
          setSettingsOpen(false);
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown);
        };
      }, [settingsOpen]);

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
            data.retentionPersisted === false ? t('historyNotSaved') : '',
          ].filter((part) => part.length > 0).join(' · ');
      const budget = data?.budget && typeof data.budget === 'object' ? data.budget : { tokens: 0, source: 'auto' };
      const budgetTokens = Number.isFinite(budget.tokens) ? budget.tokens : 0;
      const todayBlock = data?.today && typeof data.today === 'object'
        ? { total: Number(data.today.total) || 0, previous: Number(data.today.previous) || 0, calls: Number(data.today.calls) || 0 }
        : { total: 0, previous: 0, calls: 0 };
      const todayDelta = fmtDelta(todayBlock.total, todayBlock.previous);
      // The budget is a day budget, so the bar tracks today rather than all time.
      const rawBudgetRatio = budgetTokens > 0 ? todayBlock.total / budgetTokens : 0;
      // 条宽封顶（超过 100% 也只能铺满），但文案不封顶：超支要看得见。
      const budgetBarWidth = todayBlock.total > 0 ? Math.max(2, Math.min(100, Math.round(rawBudgetRatio * 100))) : 0;
      const budgetFillClass = rawBudgetRatio >= 1 ? 'ts-bar-fill ts-bar-fill-over'
        : rawBudgetRatio >= 0.85 ? 'ts-bar-fill ts-bar-fill-warn'
        : 'ts-bar-fill';
      const cacheHitRate = Number.isFinite(data?.cacheHitRate) ? data.cacheHitRate : 0;
      const grade = cacheHitRate >= 0.7 ? 'A' : cacheHitRate >= 0.5 ? 'B' : cacheHitRate >= 0.3 ? 'C' : 'D';
      const gradeClass = grade === 'A' || grade === 'B' ? 'ts-cache-grade-good'
        : grade === 'C' ? 'ts-cache-grade-mid'
        : 'ts-cache-grade-low';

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

      // 名字不能叫 window：它会遮蔽全局 window，让同一作用域里任何 render 期的
      // window.xxx 直接踩 TDZ。
      const heat = React.useMemo(() => heatWindow(days), [days]);
      const grid = React.useMemo(
        () => buildGrid(heat, (month) => t('monthLabel').replace('{m}', String(month))),
        [heat, t],
      );

      const dayMap = React.useMemo(() => {
        const map = new Map();
        for (const day of days) {
          if (typeof day?.date === 'string') map.set(day.date, countersOf(day));
        }
        return map;
      }, [days]);

      // "7-day average" is a calendar average: quiet days count as zero.
      // 今天尚未走完，不计入均值：取截至昨天的 7 个完整日，上午打开也不会系统性偏低。
      const avg7 = React.useMemo(() => {
        const end = new Date();
        end.setHours(0, 0, 0, 0);
        let sum = 0;
        for (let offset = 1; offset <= 7; offset += 1) {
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

      // 四段之和可能不等于后端 total，构成条的分母统一用四段之和，保证占比自洽。
      const compositionPartsTotal = React.useMemo(
        () => COMPOSITION.reduce((sum, entry) => sum + (selectedCounters[entry.key] ?? 0), 0),
        [selectedCounters],
      );

      /** Where the selected day's tokens went, largest slice first. */
      const composition = React.useMemo(() => {
        const labels = {
          cacheRead: t('cacheRead'),
          input: t('inputTokens'),
          output: t('outputTokens'),
          cacheWrite: t('cacheWrite'),
        };
        const total = compositionPartsTotal;
        return COMPOSITION
          .map((entry) => ({
            key: entry.key,
            color: entry.color,
            label: labels[entry.key],
            value: selectedCounters[entry.key] ?? 0,
            share: total > 0 ? (selectedCounters[entry.key] ?? 0) / total : 0,
          }))
          .filter((entry) => entry.value > 0);
      }, [selectedCounters, compositionPartsTotal, t]);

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

      // 今日尚未走完，趋势日均只用此前 13 个完整日；顶部 14 日总量仍含今日。
      const trendAvg = React.useMemo(() => {
        if (trend.length <= 1) return 0;
        let sum = 0;
        for (let index = 0; index < trend.length - 1; index += 1) sum += trend[index].total;
        return sum / (trend.length - 1);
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
        // 同一个模型在日志里有多种写法（大小写、provider 前缀、日期后缀），按
        // 展示名归并成一行，否则同一模型会占好几行、每行占比都偏小。统计口径
        // （总量、占比）不变。
        const merged = new Map();
        for (const entry of source) {
          const id = typeof entry?.model === 'string' && entry.model.length > 0 ? entry.model : 'unknown';
          const counters = countersOf(entry);
          if (counters.total <= 0) continue;
          const label = displayModelName(id);
          const key = label.toLowerCase();
          const slot = merged.get(key);
          if (slot === undefined) {
            merged.set(key, { label, ...counters });
            continue;
          }
          for (const field of Object.keys(counters)) slot[field] += counters[field];
        }
        return [...merged.values()].sort((a, b) => b.total - a.total);
      }, [selectedDay]);

      // Day stepping follows the calendar shown by the heatmap, not the sparse
      // list of days that happen to have usage: with a single recorded day the
      // arrows were both disabled and looked broken.
      const bounds = React.useMemo(
        () => ({ start: heat.firstMonday.getTime(), end: heat.today.getTime() }),
        [heat],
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

      /**
       * 热力图悬停浮窗的进出场：出现时直接挂载（CSS 进场动画自动播），
       * 消失时先标 leaving 播 140ms 退场，再真正清空。
       */
      const commitHover = (next) => {
        if (hoverTimerRef.current !== null) {
          window.clearTimeout(hoverTimerRef.current);
          hoverTimerRef.current = null;
        }
        setHoverLeaving(false);
        setHover(next);
      };

      const dismissHover = () => {
        if (hoverTimerRef.current !== null) return;
        setHoverLeaving(true);
        hoverTimerRef.current = window.setTimeout(() => {
          hoverTimerRef.current = null;
          setHover(null);
          setHoverLeaving(false);
        }, 150);
      };

      const showHover = (cellState, element) => {
        if (cellState.future) return;
        const hostBox = cardRef.current?.getBoundingClientRect?.();
        const box = element?.getBoundingClientRect?.();
        if (hostBox === undefined || box === undefined) {
          commitHover({ label: cellState.label, counters: countersOf(cellState.day), anchor: null });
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

        commitHover({ label: cellState.label, counters: countersOf(cellState.day), anchor: { x, y } });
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
          onMouseLeave: cellState.future ? undefined : () => dismissHover(),
          onFocus: cellState.future ? undefined : (event) => showHover(cellState, event.currentTarget),
          onBlur: cellState.future ? undefined : () => dismissHover(),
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

      const heatMetrics = React.useMemo(() => [
        { id: 'total', label: t('metricTotal') },
        { id: 'output', label: t('metricOutput') },
        { id: 'cacheRead', label: t('metricCache') },
        { id: 'calls', label: t('metricCalls') },
      ], [t]);

      const hoverPrimaryValue = hover === null ? ''
        : heatMetric === 'calls' ? fmtInt(hover.counters.calls)
        : fmtTokens(heatValueOf(hover.counters));
      const hoverPrimaryUnit = heatMetric === 'calls' ? t('calls') : t('tokens');

      const heatmap = h(
        'div',
        {
          className: 'ts-card ts-heat-card',
          ref: cardRef,
          onMouseLeave: () => dismissHover(),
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
          h(SegmentedTabs, {
            items: heatMetrics,
            value: heatMetric,
            label: t('heatmap'),
            onChange: (next) => {
              setHeatMetric(next);
              setHeatFocused(false);
            },
          }),
        ),
        hover === null
          ? null
          : h(
              'div',
              {
                className: `ts-tip${hoverLeaving ? ' ts-tip-leaving' : ''}`,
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
              { type: 'button', className: 'ts-step-btn', 'aria-label': t('prevDay'), disabled: !canPrev, onClick: () => moveDay(-1) },
              h(IconChevron, { dir: 'left' }),
            ),
            h(
              'button',
              { type: 'button', className: 'ts-step-btn', 'aria-label': t('nextDay'), disabled: !canNext, onClick: () => moveDay(1) },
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
          selectedDay?.legacySummary === true && data?.legacyHistory?.days > 0
            ? h('span', { className: 'ts-meta-inline ts-day-legacy' }, t('legacySummary'))
            : null,
          selectedDay?.deletedSessions > 0
            ? h(
                'span',
                {
                  className: 'ts-detail-retained',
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

      const visibleModelRows = modelRows.length > 8 ? modelRows.slice(0, 7) : modelRows.slice(0, 8);
      const otherModelRows = modelRows.length > 8 ? modelRows.slice(7) : [];
      const otherModelTotal = otherModelRows.reduce((sum, entry) => sum + entry.total, 0);
      const otherModelShare = selectedCounters.total > 0 ? otherModelTotal / selectedCounters.total : 0;

      const models = modelRows.length === 0
        ? null
        : h(
            'div',
            { className: 'ts-models' },
            h('div', { className: 'ts-subhead' }, t('models')),
            ...visibleModelRows.map((entry) => {
              const share = selectedCounters.total > 0 ? entry.total / selectedCounters.total : 0;
              return h(
                'div',
                { key: entry.label, className: 'ts-model-row' },
                h('span', { className: 'ts-model-name' }, entry.label),
                h('div', { className: 'ts-model-track' }, h('div', { className: 'ts-model-fill', style: { width: `${Math.max(2, share * 100)}%` } })),
                h('span', { className: 'ts-model-meta' }, `${fmtTokens(entry.total)} · ${fmtPercent(share)}`),
              );
            }),
            otherModelRows.length > 0
              ? h(
                  'div',
                  { key: '__other-models__', className: 'ts-model-row' },
                  h('span', { className: 'ts-model-name' }, t('modelOthers').replace('{n}', String(otherModelRows.length))),
                  h('div', { className: 'ts-model-track' }, h('div', { className: 'ts-model-fill', style: { width: `${Math.max(2, otherModelShare * 100)}%` } })),
                  h('span', { className: 'ts-model-meta' }, `${fmtTokens(otherModelTotal)} · ${fmtPercent(otherModelShare)}`),
                )
              : null,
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
                const modelLabel = model.length > 0 ? displayModelName(model) : '—';
                return h(
                  'div',
                  { key: String(session.id), className: 'ts-row' },
                  h(
                    'div',
                    { className: 'ts-session-main' },
                    h(
                      'span',
                      { className: 'ts-session-title' },
                      session.title === null || session.title === undefined ? String(session.id) : session.title,
                    ),
                    h('span', { className: 'ts-session-cwd' }, session.cwd ?? '—'),
                  ),
                  h(
                    'span',
                    { className: 'ts-session-model ts-row-model' },
                    modelLabel,
                  ),
                  h('span', { className: 'ts-num' }, fmtTokens(counters.total)),
                  h('span', { className: 'ts-num ts-num-muted' }, fmtPercent(share)),
                );
              }),
            ),
      );

      const compositionGap = selectedCounters.total - compositionPartsTotal;
      const compositionBlock = composition.length === 0
        ? null
        : h(
            'div',
            { className: 'ts-comp' },
            h(
              'div',
              { className: 'ts-comp-head' },
              h('span', { className: 'ts-comp-title' }, t('composition')),
              h(
                'span',
                {
                  className: 'ts-comp-total',
                  ...(compositionGap !== 0
                    ? hoverTip({
                        head: t('composition'),
                        note: t('compositionGap')
                          .replace('{total}', fmtTokens(selectedCounters.total))
                          .replace('{parts}', fmtTokens(compositionPartsTotal))
                          .replace('{diff}', `${compositionGap > 0 ? '+' : '-'}${fmtTokens(Math.abs(compositionGap))}`),
                      })
                    : {}),
                },
                `${fmtTokens(selectedCounters.total)} ${t('tokens')}`,
              ),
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
            h('span', { className: 'ts-trend-sub' }, t('trendAvg').replace('{tokens}', fmtTokens(trendAvg))),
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
              h('strong', null, h(FlipNumber, { text: fmtTokens(todayBlock.total) })),
              h('span', null, t('tokens')),
            ),
            budgetTokens > 0
              ? h(
                  'span',
                  { className: 'ts-hero-right-meta' },
                  t('budgetUsed').replace('{pct}', fmtPercentOpen(rawBudgetRatio)),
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
                      { label: t('share'), value: fmtPercentOpen(rawBudgetRatio) },
                    ],
                  })
                : {}),
            },
            h('div', { className: budgetFillClass, style: { width: `${budgetBarWidth}%` } }),
          ),
          h(
            'div',
            { className: 'ts-bar-meta' },
            h(
              'span',
              null,
              budgetTokens > 0 ? `${t('dailyBudget')} ${fmtTokens(budgetTokens)}` : '',
              budgetTokens > 0 && budget.source === 'auto'
                ? h(
                    'span',
                    {
                      className: 'ts-meta-inline',
                      ...hoverTip({ head: t('budgetAuto'), note: t('budgetAutoHint') }),
                    },
                    ` ${t('budgetAuto')}`,
                  )
                : null,
            ),
            h('span', null, t('todayCallsCount').replace('{n}', fmtInt(todayBlock.calls))),
          ),
        ),
        h(
          'div',
          { className: 'ts-hero-subgrid' },
          h(
            'div',
            { className: 'ts-hero-stat' },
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
              h('span', { className: `ts-cache-grade ${gradeClass}` }, grade),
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
          )
        : totals.total <= 0
          ? h(
              React.Fragment,
              null,
              accountCard,
              h('div', { className: 'ts-card' }, h('div', { className: 'ts-muted', style: { padding: '22px' } }, t('empty'))),
            )
          : h(React.Fragment, null, topBento, trendCard, heatmap, detail);

      /*
       * 刷新按钮的符号状态：加载中 → 旋转的刷新图标；成功 → 绿色对号；
       * 失败 → 红色叉号；否则回到普通刷新图标。符号切换由 CSS 过渡驱动。
       */
      const refreshGlyph = loading ? 'loading'
        : refreshOutcome === 'ok' ? 'ok'
          : refreshOutcome === 'fail' ? 'fail'
            : 'idle';

      return h(
        'div',
        { className: 'ts-page', ref: pageRef },
        h(
          'div',
          { className: 'ts-head' },
          h('div', { className: 'ts-section-heading' },
            h('h2', { className: 'ts-title' }, t('title')),
            h('p', { className: 'ts-section-intro' }, t('sectionIntro')),
          ),
          h(
            'div',
            { className: 'ts-toolbar' },
            h(
              'button',
              {
                ref: refreshBtnRef,
                type: 'button',
                className: `ts-circle-btn ts-refresh-btn ts-refresh-${refreshGlyph}`,
                'aria-label': refreshGlyph === 'ok'
                  ? t('refreshOk')
                  : refreshGlyph === 'fail' ? t('refreshFail') : t('refresh'),
                disabled: loading,
                onClick: () => load(true),
              },
              h('span', { className: 'ts-refresh-glyph', 'aria-hidden': 'true' },
                h('span', { className: 'ts-refresh-ico', 'data-ico': 'refresh' }, h(IconRefresh)),
                h('span', { className: 'ts-refresh-ico', 'data-ico': 'check' }, h(IconCheck)),
                h('span', { className: 'ts-refresh-ico', 'data-ico': 'cross' }, h(IconCross)),
              ),
            ),
            h('div', { className: 'ts-tool-anchor', ref: settingsRef, 'data-present': sheet.mounted ? '' : undefined },
              h(
                'button',
                {
                  ref: settingsBtnRef,
                  type: 'button',
                  className: 'ts-circle-btn',
                  'aria-label': t('settingsTip'),
                  'aria-expanded': settingsOpen ? 'true' : 'false',
                  'aria-haspopup': 'dialog',
                  onClick: () => setSettingsOpen((open) => !open),
                },
                h('span', { className: 'ts-settings-gear-face', 'aria-hidden': 'true' },
                  h(IconSettings),
                  lowSettings.threshold > 0 ? h('span', { className: 'ts-circle-dot' }) : null,
                ),
              ),
              sheet.mounted
                ? h('div', {
                    className: 'ts-settings-pop', ref: sheet.panelRef,
                    role: 'dialog',
                    'aria-label': t('settingsTip'),
                  },
                    h('div', { className: 'ts-settings-surface', 'aria-hidden': 'true' }),
                    h('div', { className: 'ts-settings-content' },
                    h('div', { className: 'ts-pop-section' },
                      h('div', { className: 'ts-pop-head' },
                        t('lowSettingsTitle'),
                        h('span', { className: `ts-pop-chip${lowSettings.threshold > 0 ? ' ts-pop-chip-on' : ''}` },
                          lowSettings.threshold > 0 ? t('lowAlertOn').replace('{n}', String(lowSettings.threshold)) : t('lowAlertOff'),
                        ),
                      ),
                      h(LowBalanceSettings, { t, settings: lowSettings, inputRef: thresholdInputRef }),
                      h('div', { className: 'ts-pop-note' }, t('lowSettingsNote')),
                    ),
                    h('div', { className: 'ts-pop-sep', 'aria-hidden': 'true' }),
                    h('div', { className: 'ts-pop-section' },
                      h('div', { className: 'ts-pop-head' }, t('effectsTitle')),
                      h(EffectToggle, {
                        label: t('effectsDrag'),
                        hint: t('effectsDragHint'),
                        checked: effects.jellyDrag,
                        onChange: (next) => getEffectsStore().set({ ...effects, jellyDrag: next }),
                      }),
                      h(EffectToggle, {
                        label: t('effectsPress'),
                        hint: t('effectsPressHint'),
                        checked: effects.cardPress,
                        onChange: (next) => getEffectsStore().set({ ...effects, cardPress: next }),
                      }),
                    ),
                    ),
                  )
                : null,
            ),
          ),
        ),
        error !== null ? h('div', { className: 'ts-status-banner' }, `${t('loadFailed')}${error}`) : null,
        body,
        h(TipHost, { tip }),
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

        // 悬停浮窗：浮窗节点挂在页面组件通过 Portal 提供的宿主里，插件卸载时一起清掉。
        const tip = createTipLayer();
        ctx.effect(() => () => tip.dispose(), 'dsh-spend-ledger: hover tip');

        // 左栏底部、`已登录 DeepSeek` 那一行上方：与 Qoder 额度卡同一槽位，order 30 排在它之后。
        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
          name: 'sidebar.footer.action',
          id: 'token-spend-balance',
          order: 30,
          locale: NS,
          inject: () => ({ store: account }),
        }, (props) => h(PluginBoundary, { t: props.t }, h(SidebarBalanceCard, props))));

        // 设置侧栏「消耗」那一项的导航图标：走官方 settings.section.icon 槽位，
        // 注册 id 与 settings.section 的 id 相同（宿主按它匹配），不改宿主 DOM。
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon',
          id: 'token-spend',
        }, SettingsSectionIcon));

        // With a row-specific configuration, DSH no longer embeds this row's
        // settings.section in Plugins. Keep the ledger itself in Settings.
        ctx.slots.inject('plugins.row.config', () => ctx.slots.register({
          name: 'plugins.row.config',
          key: SPEND_ROW_KEY,
          locale: NS,
        }, ({ view, t: rowText }) => view === 'page'
          ? h('p', { className: 'ts-config-note' }, (rowText ?? t)('rowConfigNote'))
          : null));

        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section',
          id: 'token-spend',
          order: 55,
          label: () => t('nav'),
          locale: NS,
          inject: () => ({ t }),
        }, (props) => h(PluginBoundary, { t: props.t ?? t }, h(TokenSpendPage, { t, store: account, tip }))));
      },
    };
  },
});
