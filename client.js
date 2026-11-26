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
        budget: '预算',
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
        rechargeBalance: '充值余额',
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
        todayHint: '今天（本地日历日）所有会话的全部 token 用量；与「花费」页同源',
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
        budget: 'Budget',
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
        rechargeBalance: 'Topped-up balance',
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
        todayHint: 'All tokens used today (local calendar day) across every session; same source as the Spend page',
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
      },
    };

    const css = `
.ts-page { display: flex; flex-direction: column; gap: 16px; padding: 4px 4px 28px; color: var(--dsw-alias-label-primary); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.ts-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 0 2px; }
.ts-title { font-size: 21px; font-weight: 600; letter-spacing: -0.015em; }
.ts-toolbar { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }
.ts-btn { height: 30px; padding: 0 13px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-size: 12.5px; font-family: inherit; cursor: pointer; transition: background 120ms ease, border-color 120ms ease; }
.ts-btn:hover:not(:disabled) { background: var(--dsw-alias-bg-layer-2); }
.ts-btn:active:not(:disabled) { transform: scale(0.98); }
.ts-btn:disabled { opacity: 0.4; cursor: default; }
.ts-icon-btn { width: 28px; height: 28px; padding: 0; display: inline-flex; align-items: center; justify-content: center; font-size: 14px; line-height: 1; border-radius: 9px; }
.ts-card { border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px; background: var(--dsw-alias-bg-layer-1); overflow: hidden; box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06); }

/* Hero: four equal cells on one row; they never wrap into a lonely second row. */
.ts-hero { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.ts-hero-cell { padding: 16px 18px; min-width: 0; overflow: hidden; }
.ts-hero-cell + .ts-hero-cell { border-left: 1px solid var(--dsw-alias-border-l1); }
.ts-hero-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); letter-spacing: 0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-hero-value { font-size: 25px; font-weight: 600; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; margin-top: 6px; white-space: nowrap; }
.ts-hero-note { font-size: 11px; color: var(--dsw-alias-label-tertiary); margin-top: 6px; white-space: normal; line-height: 1.4; font-variant-numeric: tabular-nums; }
.ts-hero-delta { font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums; }
.ts-bar { height: 6px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); margin-top: 10px; overflow: hidden; }
.ts-bar-fill { height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); transition: width 320ms cubic-bezier(0.25, 0.1, 0.25, 1); }
.ts-grade-line { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.ts-grade-badge { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 600; letter-spacing: -0.02em; color: var(--dsw-alias-label-primary-inverted, #fff); }
.ts-grade-text { font-size: 20px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }

/* Section headers keep the actions on the same line, so no vertical slack. */
.ts-section-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; padding: 16px 20px 6px; flex-wrap: wrap; }
.ts-section-title { font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.ts-section-hint { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-top: 4px; }
.ts-legend { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.ts-legend-item { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.ts-legend-swatch { width: 12px; height: 12px; border-radius: 4px; flex: none; }

.ts-heat-body { padding: 6px 20px 14px; }
.ts-months { display: grid; gap: 4px; margin-left: 26px; height: 15px; font-size: 10px; color: var(--dsw-alias-label-tertiary); }
.ts-month { white-space: nowrap; }
.ts-heat { position: relative; display: grid; grid-template-columns: 20px minmax(0, 1fr); gap: 6px; align-items: start; }
.ts-weekdays { display: grid; grid-template-rows: repeat(7, minmax(0, 1fr)); gap: 4px; font-size: 10px; color: var(--dsw-alias-label-tertiary); align-items: center; }
.ts-grid { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); gap: 4px; }
.ts-col { display: grid; grid-template-rows: repeat(7, auto); gap: 4px; }
.ts-cell { position: relative; color: var(--dsw-alias-label-primary); width: 100%; aspect-ratio: 1 / 1; border-radius: 7px; border: 1px solid transparent; padding: 0; cursor: pointer; transition: transform 140ms cubic-bezier(0.25, 0.1, 0.25, 1), box-shadow 140ms ease, filter 140ms ease; will-change: transform; }
.ts-cell:hover:not(:disabled) { transform: translateY(-1px) scale(1.05); filter: brightness(1.08); z-index: 2; }
.ts-cell:active:not(:disabled) { transform: translateY(0) scale(0.97); }
.ts-cell:disabled { cursor: default; }

/* ---------- 热力图涂装：颜色只在这里，按主题分两层 ----------
   宿主的主题开关是 body[data-ds-dark-theme]：浅色走 body 默认值，深色才挂这个属性。
   所以「深色 = 不带属性的那一层」写不了，只能反过来：先在 .ts-cell-paint 上写
   **深色**（原值逐字节照搬），再用 body:not([data-ds-dark-theme]) 覆盖成浅色。
   这样深色模式与改动前完全一致，浅色不再出现黑方块。 */
.ts-cell-paint { background: var(--ts-heat-fill); border-color: var(--ts-heat-edge); box-shadow: var(--ts-heat-shadow); }

/* 深色（默认 = 无属性时也要对），故两层都显式给出： */
.ts-cell-paint,
body[data-ds-dark-theme] .ts-cell-paint {
  --ts-heat-fill: #252a31;
  --ts-heat-edge: rgba(185, 205, 224, 0.09);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.035), inset 0 -1px 0 rgba(0, 0, 0, 0.28);
}
.ts-cell-paint-l1, body[data-ds-dark-theme] .ts-cell-paint-l1 {
  --ts-heat-fill: #323943; --ts-heat-edge: rgba(194, 214, 232, 0.08);
  --ts-heat-shadow: inset 0 1px 0 rgba(194, 214, 232, 0.08), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 0, 0, 0.24);
}
.ts-cell-paint-l2, body[data-ds-dark-theme] .ts-cell-paint-l2 {
  --ts-heat-fill: #3c566f; --ts-heat-edge: rgba(164, 210, 239, 0.16);
  --ts-heat-shadow: inset 0 1px 0 rgba(164, 210, 239, 0.16), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 28, 56, 0.30);
}
.ts-cell-paint-l3, body[data-ds-dark-theme] .ts-cell-paint-l3 {
  --ts-heat-fill: #3d7197; --ts-heat-edge: rgba(162, 222, 246, 0.23);
  --ts-heat-shadow: inset 0 1px 0 rgba(162, 222, 246, 0.23), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 30, 68, 0.36);
}
.ts-cell-paint-l4, body[data-ds-dark-theme] .ts-cell-paint-l4 {
  --ts-heat-fill: #3c82b8; --ts-heat-edge: rgba(177, 228, 246, 0.28);
  --ts-heat-shadow: inset 0 1px 0 rgba(177, 228, 246, 0.28), inset 0 -1px 0 rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 32, 84, 0.42);
}

/* 浅色：同一套蓝，方向反过来——空格子贴近卡片白底，有量的从浅蓝加深到实蓝。
   档位取值按反差挑过：相邻两档至少差 1.22:1，最深一档对白底 5.8:1，
   既能一眼分出四档，又不会深到在浅底上像个洞。
   边缘用半透明深蓝，内阴影只在顶部留一道极淡高光。 */
body:not([data-ds-dark-theme]) .ts-cell-paint {
  --ts-heat-fill: #eef1f6;
  --ts-heat-edge: rgba(15, 23, 42, 0.07);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -1px 0 rgba(15, 23, 42, 0.05);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l1 {
  --ts-heat-fill: #c7ddfb; --ts-heat-edge: rgba(29, 95, 209, 0.18);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.55), 0 1px 2px rgba(29, 95, 209, 0.10);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l2 {
  --ts-heat-fill: #8ebef8; --ts-heat-edge: rgba(29, 95, 209, 0.24);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 1px 2px rgba(29, 95, 209, 0.14);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l3 {
  --ts-heat-fill: #4a8ee8; --ts-heat-edge: rgba(23, 78, 173, 0.32);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 1px 3px rgba(29, 95, 209, 0.20);
}
body:not([data-ds-dark-theme]) .ts-cell-paint-l4 {
  --ts-heat-fill: #1d5fd1; --ts-heat-edge: rgba(16, 56, 128, 0.40);
  --ts-heat-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 1px 4px rgba(23, 78, 173, 0.28);
}
/* 选中不套外框：outline 画在色块外面，自带一套矩形圆角，和色块自己的 7px 圆角
   对不齐，于是读起来像"斜贴了一个相框"，还把这一格的量级切断了。
   改成贴着色块自己的圆角画一圈内描边：形状不变，只是这一格的边界更清楚。

   描边颜色不能是一个固定值：它压在 5 档底色上，档位从近白跨到实蓝、从深灰跨到亮蓝。
   一个颜色必然在某一档上翻车——纯黑在浅色 l4 只剩 3.3:1，纯白在浅色 l0 只有 1.1:1；
   深色主题里纯白压在 l0 上是 14:1，就是那道扎眼的硬白边。
   所以按档位各自解一个目标反差：深色统一 5.2:1、浅色浅档 4.5:1，
   越浅的底给越深的环、越深的底给越亮的环，整排看过去力度才是一致的。 */
.ts-cell-selected { outline: none; }
.ts-cell-selected::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: inset 0 0 0 1.5px var(--ts-ring);
  pointer-events: none;
}
/* 深色：每档都对自己底色约 5.2:1。深档收在近白而不是纯白，避免硬边。 */
.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell-selected { --ts-ring: #999b9f; }
.ts-cell-paint-l1.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell-paint-l1.ts-cell-selected { --ts-ring: #abadb2; }
.ts-cell-paint-l2.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell-paint-l2.ts-cell-selected { --ts-ring: #d0d6dc; }
.ts-cell-paint-l3.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell-paint-l3.ts-cell-selected { --ts-ring: #fefefe; }
.ts-cell-paint-l4.ts-cell-selected,
body[data-ds-dark-theme] .ts-cell-paint-l4.ts-cell-selected { --ts-ring: #ffffff; }

/* 浅色：浅档给深蓝（约 4.5:1），深档给白（3.3–5.8:1）。 */
body:not([data-ds-dark-theme]) .ts-cell-selected { --ts-ring: #546ea2; }
body:not([data-ds-dark-theme]) .ts-cell-paint-l1.ts-cell-selected { --ts-ring: #40609e; }
body:not([data-ds-dark-theme]) .ts-cell-paint-l2.ts-cell-selected { --ts-ring: #224990; }
body:not([data-ds-dark-theme]) .ts-cell-paint-l3.ts-cell-selected { --ts-ring: #ffffff; }
body:not([data-ds-dark-theme]) .ts-cell-paint-l4.ts-cell-selected { --ts-ring: #ffffff; }
/* 键盘聚焦：加粗到 2px 并改用品牌色，与鼠标点击的选中区分开。 */
.ts-cell-selected:focus-visible::after {
  box-shadow: inset 0 0 0 2px var(--dsw-alias-brand-primary);
}
/* Matte nylon-blue: depth comes from restrained edges and shadows, without a gloss layer over every tile. */
/* Hover readout: replaces the unthemeable native title tooltip. JS places it
   below the hovered cell and moves it above / clamps it when an edge would clip
   it, so the CSS transform only centres it horizontally. */
.ts-heat-card { position: relative; }
.ts-tip { position: absolute; z-index: 5; width: 196px; padding: 9px 11px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-2)); box-shadow: var(--dsw-shadow-lv2, 0 6px 18px rgba(0, 0, 0, 0.28)); pointer-events: none; transform: translateX(-50%); box-sizing: border-box; }
.ts-tip-head { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ts-tip-total { display: flex; align-items: baseline; gap: 5px; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; margin: 3px 0 7px; }
.ts-tip-total span { font-size: 10px; font-weight: 500; letter-spacing: 0; color: var(--dsw-alias-label-tertiary); }
.ts-tip-rows { display: grid; grid-template-columns: 1fr; gap: 3px; font-size: 11px; color: var(--dsw-alias-label-secondary); font-variant-numeric: tabular-nums; }
.ts-tip-muted { font-size: 11px; color: var(--dsw-alias-label-tertiary); }

.ts-meta { padding: 10px 20px 14px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 10.5px; color: var(--dsw-alias-label-tertiary); line-height: 1.5; }

/* Day detail: header strip, metric strip, then full-width model + session rows. */
.ts-status { font-size: 10.5px; color: var(--dsw-alias-label-tertiary); max-width: 30ch; text-align: right; line-height: 1.4; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-status-error { color: var(--dsw-alias-state-error-primary); font-size: 11px; max-width: none; white-space: normal; }
.ts-muted { color: var(--dsw-alias-label-tertiary); font-size: 12.5px; padding: 14px 0; }
.ts-detail-head { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 16px 20px 10px; flex-wrap: wrap; }
.ts-detail-title { display: flex; align-items: center; gap: 9px; }
.ts-detail-date { font-size: 17px; font-weight: 600; letter-spacing: -0.015em; font-variant-numeric: tabular-nums; }
.ts-detail-total { display: flex; align-items: baseline; gap: 7px; }
.ts-detail-total strong { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.ts-detail-total span { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-detail-retained { font-size: 10.5px; color: var(--dsw-alias-label-tertiary); margin-right: 6px; }
.ts-metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); border-top: 1px solid var(--dsw-alias-border-l1); border-bottom: 1px solid var(--dsw-alias-border-l1); }
.ts-metric { padding: 12px 20px; min-width: 0; }
.ts-metric + .ts-metric { border-left: 1px solid var(--dsw-alias-border-l1); }
.ts-metric-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.ts-metric-value { font-size: 15px; font-weight: 600; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; margin-top: 3px; }
.ts-metric-value-accent { color: var(--dsw-alias-state-success-primary); }
.ts-body { padding: 14px 20px 18px; }
.ts-subhead { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); letter-spacing: -0.005em; margin-bottom: 9px; }

/* Composition: one stacked bar answers "where did the tokens go". */
.ts-comp { margin: 0 20px; padding: 12px 0 14px; }
.ts-comp-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.ts-comp-title { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
.ts-comp-total { font-size: 11.5px; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.ts-comp-bar { display: flex; height: 12px; border-radius: 6px; overflow: hidden; background: var(--dsw-alias-bg-layer-2); gap: 1px; }
.ts-comp-seg { height: 100%; }
.ts-comp-legend { display: flex; flex-wrap: wrap; gap: 8px 18px; margin-top: 9px; }
.ts-comp-item { display: inline-flex; align-items: center; gap: 6px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-comp-dot { width: 9px; height: 9px; border-radius: 3px; flex: none; }
.ts-comp-item b { color: var(--dsw-alias-label-primary); font-weight: 600; font-variant-numeric: tabular-nums; }
.ts-comp-pct { color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }

/* Trend: compact column chart, no axes to misread. */
.ts-trend { padding: 0 20px 16px; }
.ts-trend-bars { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); align-items: end; gap: 4px; height: 92px; }
.ts-trend-col { display: flex; flex-direction: column; justify-content: flex-end; height: 100%; cursor: default; }
.ts-trend-bar { border-radius: 4px 4px 2px 2px; background: var(--dsw-alias-bg-layer-2); min-height: 3px; transition: filter 120ms ease; }
.ts-trend-col:hover .ts-trend-bar { filter: brightness(1.25); }
.ts-trend-col-on .ts-trend-bar { background: var(--dsw-alias-brand-primary); }
.ts-trend-labels { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: 4px; margin-top: 6px; font-size: 9.5px; color: var(--dsw-alias-label-tertiary); text-align: center; font-variant-numeric: tabular-nums; }
.ts-trend-label-on { color: var(--dsw-alias-label-primary); font-weight: 600; }

/* Model rows: a bar per model is easier to rank than a chip row. */
.ts-models { margin-bottom: 18px; }
.ts-model-row { display: grid; grid-template-columns: minmax(0, 1fr) 96px 54px; align-items: center; gap: 12px; padding: 5px 0; }
.ts-model-name { font-size: 11.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-model-track { height: 7px; border-radius: 999px; background: var(--dsw-alias-bg-layer-2); overflow: hidden; }
.ts-model-fill { height: 100%; border-radius: 999px; background: var(--dsw-alias-brand-primary); }
.ts-model-meta { text-align: right; font-size: 11.5px; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); }

.ts-table { display: flex; flex-direction: column; }
.ts-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(90px, 150px) 78px 68px; align-items: center; gap: 12px; padding: 8px 0; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 12.5px; }
.ts-row:first-child { border-top: 0; }
.ts-row-head { color: var(--dsw-alias-label-tertiary); font-size: 10.5px; letter-spacing: 0.02em; padding-top: 0; padding-bottom: 6px; }
.ts-session-main { min-width: 0; }
.ts-session-title { display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.005em; }
.ts-session-cwd { display: block; color: var(--dsw-alias-label-tertiary); font-size: 10.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 1px; }
.ts-session-model { font-size: 10.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-num { text-align: right; font-variant-numeric: tabular-nums; }
.ts-num-muted { color: var(--dsw-alias-label-secondary); }
@media (max-width: 720px) {
  .ts-hero { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ts-hero-cell:nth-child(3) { border-left: 0; }
  .ts-hero-cell:nth-child(n + 3) { border-top: 1px solid var(--dsw-alias-border-l1); }
  .ts-row { grid-template-columns: minmax(0, 1fr) 64px 64px; }
  .ts-row-model { display: none; }
}

/* ---------- 侧栏「余额 + 峰谷」：无卡片外壳，与「已登录 DeepSeek」同一条底栏 ---------- */
.tsb { display: flex; flex-direction: column; gap: 2px; width: 100%; box-sizing: border-box; padding: 4px 8px 6px; background: transparent; border: 0; border-radius: 0; font-family: inherit; -webkit-font-smoothing: antialiased; }
.tsb-row { display: flex; align-items: center; gap: 6px; min-width: 0; }
.tsb-amount { font-size: 12.5px; font-weight: 600; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.tsb-bonus { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.tsb-muted { font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.tsb-spacer { flex: 1; min-width: 0; }
/* 状态只靠文字与一个色点表达：没有底色、没有边框，贴在底栏上不抢视线。 */
.tsb-badge { display: inline-flex; align-items: center; gap: 4px; flex: none; font-size: 9.5px; font-weight: 600; line-height: 1; padding: 0; background: transparent; white-space: nowrap; }
.tsb-badge::before { content: ''; width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }
.tsb-badge-off { color: var(--dsw-alias-state-success-primary); }
.tsb-badge-peak { color: var(--dsw-alias-state-error-primary); }
.tsb-peak { font-size: 10px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
/* 侧栏当前价一行：小一号、数字比模型名更淡，模型之间只留空格。 */
.tsb-prices { font-size: 9px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; letter-spacing: 0.01em; }
.tsb-prices > span { margin-right: 6px; }
.tsb-prices > span:last-child { margin-right: 0; }
/* 低余额提醒条：贴在卡片内，琥珀色边提示；点「充值」走官方充值页。 */
.tsb-low { display: flex; flex-direction: column; gap: 4px; margin-top: 4px; padding: 6px 7px; border: 1px solid var(--dsw-alias-state-warn-primary); border-radius: 8px; background: var(--dsw-alias-bg-layer-2); }
.tsb-low-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
.tsb-low-title { font-size: 10px; font-weight: 600; color: var(--dsw-alias-state-warn-primary); }
.tsb-low-dismiss { flex: none; padding: 0 2px; border: 0; background: transparent; color: var(--dsw-alias-label-tertiary); font: inherit; font-size: 12px; line-height: 1; cursor: pointer; }
.tsb-low-dismiss:hover { color: var(--dsw-alias-label-primary); }
.tsb-low-body { font-size: 9.5px; color: var(--dsw-alias-label-secondary); line-height: 1.4; font-variant-numeric: tabular-nums; }
.tsb-low-action { margin-top: 2px; padding: 4px 0; border: 0; border-radius: 6px; background: var(--dsw-alias-state-warn-primary); color: var(--dsw-alias-label-primary-inverted, #fff); font: inherit; font-size: 10px; font-weight: 600; cursor: pointer; }
.tsb-low-action:hover { filter: brightness(1.08); }
/* 花费页的余额提醒设置：一个最低余额 + 说明。 */
.ts-low { display: flex; flex-direction: column; gap: 8px; }
.ts-low-title { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-low-fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 12px; }
.ts-low-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.ts-low-label { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.ts-low-input { width: 100%; box-sizing: border-box; height: 28px; padding: 0 8px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 8px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font: inherit; font-size: 12px; font-variant-numeric: tabular-nums; }
.ts-low-input:focus { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
.ts-low-hint { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.4; }
.ts-low-note { font-size: 10px; color: var(--dsw-alias-label-tertiary); line-height: 1.5; }
.ts-low-silent { display: flex; align-items: center; gap: 8px; font-size: 10px; color: var(--dsw-alias-label-tertiary); }
.ts-low-resume { padding: 0; border: 0; background: transparent; color: var(--dsw-alias-brand-primary); font: inherit; font-size: 10px; cursor: pointer; }
.ts-low-resume:hover { text-decoration: underline; }
/* 侧栏「今日花费」：余额旁边的一小块，只在有用量数据时出现。 */
.tsb-today { font-size: 9.5px; color: var(--dsw-alias-label-tertiary); white-space: nowrap; font-variant-numeric: tabular-nums; }
.tsb-today b { color: var(--dsw-alias-label-secondary); font-weight: 600; margin-left: 3px; }
/* 余额读不出来时的那一句「前往开放平台查看」仍是真链接；侧栏没有别的按钮。 */
.tsb-link { color: inherit; text-decoration: none; border-bottom: 1px dotted currentColor; }
.tsb-link:hover { color: var(--dsw-alias-label-primary); }
.tsb-rail { align-items: center; justify-content: center; padding: 6px 0; gap: 4px; }
.tsb-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; }
.tsb-dot-off { background: var(--dsw-alias-state-success-primary); }
.tsb-dot-peak { background: var(--dsw-alias-state-error-primary); }
.tsb-railText { font-size: 9.5px; color: var(--dsw-alias-label-secondary); }
.tsb-error { font-size: 10px; line-height: 1.5; color: var(--dsw-alias-state-error-primary); word-break: break-word; }

/* 24 小时峰谷格子图：每小时一格，高峰红、其余绿。
   用网格排版而不是一根连续长条——格子位置由布局决定，不依赖像素取整，
   所以对齐天生是齐的，也不会有色块交界的混合像素。
   「此刻」不画框：7–9px 高的格子上，任何描边都会吃掉自己的圆角、挨到邻格，
   整条就多出一个突兀的方框，红绿的形状还被切断。改成一个圆点落在条下方，
   正对着当前这一格，同时那一格比其余亮一档——指示清楚，形状不变。 */
.ts-tl { position: relative; width: 100%; padding-top: 3px; }
.ts-tl-cells { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 1px; height: 9px; }
.ts-tl-compact .ts-tl-cells { height: 7px; }
.ts-tl-cell { border-radius: 2px; min-width: 0; transition: filter 180ms ease; }
.ts-tl-cell-off { background: var(--dsw-alias-state-success-primary); }
.ts-tl-cell-peak { background: var(--dsw-alias-state-error-primary); }
/* 此刻：满色再提亮一档，靠对比被看见，不靠描边。 */
.ts-tl-cell-now { filter: brightness(1.22) saturate(1.06); }
/* 指示点：与格列同宽的网格，未选中的格子占位但不可见，点子居中于当前格。 */
.ts-tl-marks { display: grid; grid-template-columns: repeat(24, minmax(0, 1fr)); gap: 1px; height: 3px; margin-top: 2px; }
.ts-tl-compact .ts-tl-marks { height: 2.5px; margin-top: 2px; }
.ts-tl-mark { justify-self: center; align-self: center; width: 3px; height: 3px; border-radius: 50%; background: var(--dsw-alias-label-primary); }
.ts-tl-compact .ts-tl-mark { width: 2.5px; height: 2.5px; }
.ts-tl-hours { display: flex; justify-content: space-between; margin-top: 3px; font-size: 8.5px; line-height: 1.2; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.ts-bal-timeline { padding: 4px 20px 10px; }

/* 官方价文字表（花费页）：两模型两列，当前时段那一侧加粗，另一侧淡显。
   侧栏不放假表，只放当前时段的一行小字（.tsb-prices）。 */
.ts-pt { display: flex; flex-direction: column; gap: 2px; }
.ts-pt-row { display: grid; grid-template-columns: minmax(88px, 1.2fr) repeat(2, minmax(72px, 1fr)); gap: 10px; padding: 2px 0; font-size: 11.5px; font-variant-numeric: tabular-nums; }
.ts-pt-head { color: var(--dsw-alias-label-tertiary); font-size: 10.5px; padding-bottom: 2px; }
.ts-pt-model { color: var(--dsw-alias-label-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-pt-price { text-align: right; color: var(--dsw-alias-label-primary); white-space: nowrap; }
.ts-pt-on { color: var(--dsw-alias-label-primary); font-weight: 600; }
/* 价表里"高峰"那一列统一红字：贵 = 红的语义延伸到数字本身。 */
.ts-pt-on.is-peak { color: var(--dsw-alias-state-error-primary); }
.ts-pt-muted { color: var(--dsw-alias-label-tertiary); }
.ts-bal-legend { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-top: 8px; font-size: 10.5px; color: var(--dsw-alias-label-tertiary); line-height: 1.5; flex-wrap: wrap; }
.ts-bal-unit { white-space: nowrap; }
@media (max-width: 720px) {
  .ts-pt-row { grid-template-columns: minmax(72px, 1.2fr) repeat(2, minmax(58px, 1fr)); font-size: 11px; }
}

/* 全插件唯一的浮窗：顶层（Popover）浮层，内容短、贴边翻转，不被侧栏窄列切掉。
   样式同时写在内联上（见 createTipLayer），这里是字体与内容的排版；
   border/padding/background 也在内联里再写一遍，压掉 popover 的 UA 默认值。 */
.tstip { position: fixed; inset: auto auto auto auto; margin: 0; width: max-content; max-width: 264px; z-index: 2147483000; border-radius: 9px; box-shadow: var(--dsw-shadow-lv2, 0 6px 18px rgba(0, 0, 0, 0.28)); color: var(--dsw-alias-label-primary); font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif; font-size: 11px; line-height: 1.45; overflow: visible; pointer-events: none; font-variant-numeric: tabular-nums; }
.tstip:popover-open { display: block; }
.tstip::before, .tstip::after { content: none !important; display: none !important; }
.tstip-head { font-size: 10.5px; color: var(--dsw-alias-label-secondary); margin-bottom: 2px; }
.tstip-row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.tstip-row b { font-weight: 600; }
.tstip-note { font-size: 10px; color: var(--dsw-alias-label-tertiary); margin-top: 3px; }

/* ---------- 花费页：余额 + 完整官方价格表 ---------- */
.ts-bal-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 14px; padding: 14px 20px 8px; flex-wrap: wrap; }
.ts-bal-title { font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.ts-bal-cells { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); border-top: 1px solid var(--dsw-alias-border-l1); }
.ts-bal-cell { padding: 12px 20px; min-width: 0; }
.ts-bal-cell + .ts-bal-cell { border-left: 1px solid var(--dsw-alias-border-l1); }
.ts-bal-label { font-size: 11.5px; color: var(--dsw-alias-label-secondary); white-space: nowrap; }
.ts-bal-value { font-size: 19px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ts-bal-sub { font-size: 11px; color: var(--dsw-alias-label-tertiary); margin-top: 5px; font-variant-numeric: tabular-nums; }
.ts-bal-table { padding: 10px 20px 12px; border-top: 1px solid var(--dsw-alias-border-l1); }
.ts-bal-table-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
.ts-bal-table-title { font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.ts-bal-foot { padding: 8px 20px 12px; border-top: 1px solid var(--dsw-alias-border-l1); font-size: 10.5px; color: var(--dsw-alias-label-tertiary); line-height: 1.5; }
@media (max-width: 720px) {
  .ts-pt-row { grid-template-columns: minmax(72px, 1.2fr) repeat(2, minmax(58px, 1fr)); font-size: 11px; }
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

    /** 284.6K / 1.2M: compact numbers, one decimal under 100 units. */
    function fmtTokens(value) {
      const n = Number.isFinite(value) ? value : 0;
      if (n <= 0) return '0';
      if (n < 1000) return String(Math.round(n));
      if (n < 1000 * 1000) return `${trim(n / 1000)}K`;
      return `${trim(n / 1e6)}M`;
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
      { key: 'cacheRead', color: 'var(--dsw-alias-brand-primary)' },
      { key: 'input', color: '#4b93c8' },
      { key: 'output', color: '#6f8fb0' },
      { key: 'cacheWrite', color: '#3d7197' },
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
     * 级别 → 涂装类名。0 是空格子，1–5 是五档热度。
     * 越界一律夹到两端，避免画出不存在的档。
     */
    function cellPaintClass(level) {
      const clamped = Math.max(0, Math.min(HEAT_LEVELS, level | 0));
      return `ts-cell-paint ts-cell-paint-l${clamped}`;
    }

    function gradeTone(grade) {
      if (grade === 'A' || grade === 'B') return 'var(--dsw-alias-state-success-primary)';
      if (grade === 'C') return 'var(--dsw-alias-state-warn-primary)';
      return 'var(--dsw-alias-state-error-primary)';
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
        if (typeof content.head === 'string' && content.head.length > 0) {
          const head = document.createElement('div');
          head.className = 'tstip-head';
          head.textContent = content.head;
          host.appendChild(head);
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
        element.style.border = '1px solid var(--dsw-alias-border-l2)';
        element.style.background = 'var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-2))';
        element.style.padding = '8px 10px';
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
     * 24 小时峰谷格子图（今天，北京时间）：每小时一格，高峰红、其余绿。
     * 当前小时不描边——7–9px 的格子上描边会吃掉自己的圆角、挨到邻格，
     * 整条读出多出一个方框；改为这一格提亮一档、条下正对它落一个圆点。
     * 用网格排版，格子位置由布局决定，不依赖像素取整，所以对齐天生是齐的。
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
      const content = {
        head: t('peakStripHead'),
        rows: [
          { label: t('peakNowLabel'), value: peak.kind === 'off' ? t('offPeak') : t('peak') },
          { label: t('peakWindowsLabel'), value: spans.length === 0 ? t('peakNoneToday') : t('peakEachWindow') },
          ...(switchClipped ? [{ label: t('peakNextLabel'), value: peak.nextKind === 'peak' ? t('peak') : t('offPeak') }] : []),
        ],
      };
      // 24 个格子：高峰小时红、其余绿。用网格而不是连续长条——
      // 格子位置由布局决定，不依赖像素取整，所以不会有交界混色，看起来是齐的。
      const cells = hourCells(now);
      const nowHour = beijingParts(now).hour;
      // 「此刻」不描边：当前格提亮一档，条下正对它落一个圆点。
      // 整条始终是一条连续的进度带，不会多出一个打断形状的方框。
      const classOf = (hour) => `ts-tl-cell ts-tl-cell-${cells[hour].kind}${hour === nowHour ? ' ts-tl-cell-now' : ''}`;
      return h('div', { className: `ts-tl${props.compact ? ' ts-tl-compact' : ''}` },
        h('div', {
          className: 'ts-tl-cells',
          role: 'img',
          'aria-label': t('peakStripHead'),
          onMouseEnter: (event) => tip.show(event.currentTarget, content),
          onMouseLeave: () => tip.hide(),
        },
          ...cells.map((cell) => h('span', {
            key: cell.hour,
            className: classOf(cell.hour),
            title: `${pad2(cell.hour)}:00 · ${cell.kind === 'peak' ? t('peak') : t('offPeak')}`,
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

    /** 侧栏一行价：**三个口径都给**（命中·未命中·输出），只给当前时段的价。
        模型之间用空格分隔，口径之间用 · 分隔。 */
    function priceLine(peak) {
      const slot = peak?.kind === 'off' ? 'offPeak' : 'peak';
      const items = [];
      PRICING.models.forEach((model, index) => {
        if (index > 0) items.push('  ');
        items.push(h('span', { key: model.id }, `${shortModel(model.id)} ${model[slot].hit}·${model[slot].miss}·${model[slot].out}`));
      });
      return items;
    }

    /**
     * 官方价文字表：两模型 × 三项（命中 / 未命中 / 输出），当前时段一列加粗。
     * 条形版换回文字版——数字本身就是要看的信息。
     */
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

    function peakBadge(peak, t, tip) {
      const off = peak.kind === 'off';
      const content = {
        head: off ? t('peakDiscount') : t('peak'),
        note: off ? t('peakOffRule') : t('peakWindowsHint'),
      };
      return h('span', {
        className: `tsb-badge ${off ? 'tsb-badge-off' : 'tsb-badge-peak'}`,
        onMouseEnter: (event) => tip.show(event.currentTarget, content),
        onMouseLeave: () => tip.hide(),
      }, off ? t('peakDiscount') : t('peak'));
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
     * 充值提醒设置的唯一来源。侧栏卡片和花费页的输入框都订阅它——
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
        h('div', { className: 'ts-low-title' }, t('lowSettingsTitle')),
        h('div', { className: 'ts-low-fields' },
          h('label', { className: 'ts-low-field' },
            h('span', { className: 'ts-low-label' }, t('lowThresholdLabel')),
            h('input', {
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
            h('span', { className: 'ts-low-hint' }, t('lowThresholdHint')),
          ),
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
        h('div', { className: 'ts-low-note' }, t('lowSettingsNote')),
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

    /** 侧栏底部的那张卡：余额 + 峰谷 + 今日花费 + 官方价，收起时只留色点与状态字。 */
    function SidebarBalanceCard(props) {
      const t = typeof props.t === 'function' ? props.t : (key) => key;
      const tip = props.tip;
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
      // 读屏只需要一句：这张卡是什么、现在什么价段、余额多少。细节在悬停浮窗里。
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
            ? h('span', { className: 'tsb-today', title: t('todayHint') }, `${t('today')} `, h('b', {}, fmtTokens(today.total)))
            : null,
          peakBadge(peak, t, tip),
        ),
        h('div', { className: 'tsb-peak' }, line),
        h(PeakTimeline, { t, tip, now, peak, compact: true }),
        h('div', { className: 'tsb-prices' }, priceLine(peak)),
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

    /**「花费」页顶部：余额、峰谷与官方价格（文字表：两模型 × 三项 × 峰/谷两列）。 */
    function BalancesCard(props) {
      const t = props.t;
      const tip = props.tip;
      const store = props.store;
      const account = useAccountStore(store);
      const now = useNow(15_000);
      const peak = React.useMemo(() => peakState(now), [now]);
      const view = balanceView(account, t);
      const line = peakLine(peak, now, t);
      const today = props.today && typeof props.today === 'object'
        ? { total: Number(props.today.total) || 0, calls: Number(props.today.calls) || 0 }
        : null;
      const cells = [
        {
          key: 'recharge',
          label: t('rechargeBalance'),
          value: view.signedIn ? (view.amount.length > 0 ? view.amount : t('balanceLoading')) : t('balanceSignedOut'),
          sub: account.stale ? t('balanceStale') : '',
        },
        {
          key: 'bonus',
          label: t('bonusBalance'),
          value: view.signedIn ? (view.bonusAmount.length > 0 ? view.bonusAmount : '—') : '—',
          sub: '',
        },
        {
          key: 'peak',
          label: peak.kind === 'off' ? t('offPeak') : t('peak'),
          value: peak.kind === 'off' ? t('peakDiscount') : t('peak'),
          sub: line,
        },
        ...(today !== null
          ? [{
              key: 'todaySpend',
              label: t('today'),
              value: fmtTokens(today.total),
              sub: today.calls > 0 ? t('calls').replace('{n}', '') + fmtInt(today.calls) : '',
            }]
          : []),
      ];
      // 价格给数字：两模型 × 三项，当前时段那一侧加粗，另一侧淡显。
      return h('div', { className: 'ts-card' },
        h('div', { className: 'ts-bal-head' },
          h('div', null,
            h('div', { className: 'ts-bal-title' }, t('balanceTitle')),
          ),
          h('div', { className: 'ts-legend' }, peakBadge(peak, t, tip)),
        ),
        h('div', { className: 'ts-bal-cells' },
          ...cells.map((cell) => h('div', { key: cell.key, className: 'ts-bal-cell' },
            h('div', { className: 'ts-bal-label' }, cell.label),
            h('div', { className: 'ts-bal-value' }, cell.value),
            cell.sub.length > 0 ? h('div', { className: 'ts-bal-sub' }, cell.sub) : null,
          )),
        ),
        h('div', { className: 'ts-bal-timeline' }, h(PeakTimeline, { t, tip, now, peak })),
        h('div', { className: 'ts-bal-table' },
          h('div', { className: 'ts-bal-table-head' },
            h('span', { className: 'ts-bal-table-title' }, t('priceTitle')),
            h('span', { className: 'ts-bal-table-title' }, peak.kind === 'off' ? t('offPeak') : t('peak')),
          ),
          h(PriceTable, { t, peak }),
          h('div', { className: 'ts-bal-legend' },
            h('span', { className: 'ts-bal-unit' }, t('priceUnit')),
          ),
        ),
        h('div', { className: 'ts-bal-foot' },
          h('span', null,
            t('priceSource').replace('{date}', PRICING.retrieved),
            peak.coverageYear === null ? ` · ${t('holidayUncovered')}` : '',
          ),
        ),
        h('div', { className: 'ts-bal-table' },
          h(LowBalanceSettings, { t, settings: props.lowSettings }),
        ),
      );
    }

    function TokenSpendPage({ t, store, tip }) {
      const [data, setData] = React.useState(null);
      const [loading, setLoading] = React.useState(false);
      const [error, setError] = React.useState(null);
      const [selected, setSelected] = React.useState(null);
      const [hover, setHover] = React.useState(null);
      const lowSettings = useLowBalanceSettings();
      const cardRef = React.useRef(null);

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
        : (data.stale === true ? t('revalidating') : t('lastUpdated')).replace('{time}', fmtTime(data.generatedAt));

      const budget = data?.budget && typeof data.budget === 'object' ? data.budget : { tokens: 0, source: 'auto' };
      const budgetTokens = Number.isFinite(budget.tokens) ? budget.tokens : 0;
      const todayBlock = data?.today && typeof data.today === 'object'
        ? { total: Number(data.today.total) || 0, previous: Number(data.today.previous) || 0, calls: Number(data.today.calls) || 0 }
        : { total: 0, previous: 0, calls: 0 };
      const todayDelta = fmtDelta(todayBlock.total, todayBlock.previous);
      // The budget is a day budget, so the bar tracks today rather than all time.
      const budgetRatio = budgetTokens > 0 ? Math.min(1, todayBlock.total / budgetTokens) : 0;
      const cacheHitRate = Number.isFinite(data?.cacheHitRate) ? data.cacheHitRate : 0;
      const grade = cacheHitRate >= 0.7 ? 'A' : cacheHitRate >= 0.5 ? 'B' : cacheHitRate >= 0.3 ? 'C' : 'D';

      const peak = React.useMemo(() => {
        let max = 0;
        for (const day of days) {
          const value = countersOf(day).total;
          if (value > max) max = value;
        }
        return max;
      }, [days]);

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

      /**
       * Anchor the hover card next to the cell and keep it inside the card on all
       * four sides:
       *  - horizontal: the readout is centred on the cell, so its centre is
       *    clamped by half its width (edge cells would otherwise spill out);
       *  - vertical: preferred below the cell, moved above when the bottom would
       *    overflow, and clamped into the card when neither side has full room.
       */
      const TIP_WIDTH = 196;
      const TIP_HEIGHT = 108;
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

      const heatCell = (cellState) => {
        const counters = cellState.day === undefined ? undefined : countersOf(cellState.day);
        const total = counters?.total ?? 0;
        const level = cellState.future ? 0 : intensity(total, peak);
        // 颜色走类名而不是内联 style：内联会压过主题，浅色下就成了一片黑方块。
        const className = `ts-cell ${cellPaintClass(level)}${cellState.key === selected ? ' ts-cell-selected' : ''}`;
        // The browser's native `title` tooltip cannot be themed, so the cell
        // carries no title: hovering reports into the card's own tooltip.
        return h('button', {
          key: cellState.key,
          type: 'button',
          className,
          style: cellState.future ? { opacity: 0.35 } : undefined,
          disabled: cellState.future,
          'aria-label': `${cellState.key} · ${fmtTokens(total)} tokens`,
          onMouseEnter: cellState.future ? undefined : (event) => showHover(cellState, event.currentTarget),
          onMouseLeave: cellState.future ? undefined : () => setHover(null),
          onFocus: cellState.future ? undefined : (event) => showHover(cellState, event.currentTarget),
          onBlur: cellState.future ? undefined : () => setHover(null),
          onClick: () => {
            if (!cellState.future) setSelected(cellState.key);
          },
        });
      };

      const heatmap = h(
        'div',
        { className: 'ts-card ts-heat-card', ref: cardRef, onMouseLeave: () => setHover(null) },
        h(
          'div',
          { className: 'ts-section-head' },
          h(
            'div',
            null,
            h('div', { className: 'ts-section-title' }, t('heatmap')),
            h('div', { className: 'ts-section-hint' }, t('heatmapHint')),
          ),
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
        ),
        hover === null
          ? null
          : h(
              'div',
              {
                className: 'ts-tip',
                role: 'tooltip',
                style: hover.anchor === null || hover.anchor === undefined
                  ? undefined
                  : { left: `${hover.anchor.x}px`, top: `${hover.anchor.y}px` },
              },
              h('div', { className: 'ts-tip-head' }, hover.label),
              h('div', { className: 'ts-tip-total' }, fmtTokens(hover.counters.total), h('span', {}, t('tokens'))),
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
            { className: 'ts-months', style: { gridTemplateColumns: `repeat(${grid.weeks}, minmax(0, 1fr))` } },
            ...grid.columns.map((column, index) => {
              const month = grid.months.find((entry) => entry.index === index);
              return h('span', { key: `m${index}`, className: 'ts-month' }, month ? month.label : '');
            }),
          ),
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
              { className: 'ts-grid' },
              ...grid.columns.map((column, index) => h(
                'div',
                { key: `c${index}`, className: 'ts-col' },
                ...column.map(heatCell),
              )),
            ),
          ),
        ),
        h(
          'div',
          { className: 'ts-meta' },
          sourceNote.length > 0 ? sourceNote : null,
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
            'button',
            { type: 'button', className: 'ts-btn ts-icon-btn', title: t('prevDay'), 'aria-label': t('prevDay'), disabled: !canPrev, onClick: () => moveDay(-1) },
            '‹',
          ),
          h(
            'button',
            { type: 'button', className: 'ts-btn ts-icon-btn', title: t('nextDay'), 'aria-label': t('nextDay'), disabled: !canNext, onClick: () => moveDay(1) },
            '›',
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'ts-btn',
              disabled: latestUsedKey === null,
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
                h('div', { className: 'ts-model-track' }, h('div', { className: 'ts-model-fill', style: { width: `${Math.max(1, share * 100)}%` } })),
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
                style: { width: `${Math.max(0.5, entry.share * 100)}%`, backgroundColor: entry.color },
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
        { className: 'ts-card' },
        h(
          'div',
          { className: 'ts-section-head' },
          h(
            'div',
            null,
            h('div', { className: 'ts-section-title' }, t('trend')),
          ),
        ),
        h(
          'div',
          { className: 'ts-trend' },
          h(
            'div',
            { className: 'ts-trend-bars' },
            ...trend.map((entry) => {
              const ratio = trendPeak > 0 ? entry.total / trendPeak : 0;
              return h(
                'div',
                {
                  key: entry.key,
                  className: `ts-trend-col${entry.key === selected ? ' ts-trend-col-on' : ''}`,
                  ...hoverTip({
                    head: entry.label,
                    rows: [{ label: t('tokens'), value: fmtTokens(entry.total) }],
                  }),
                },
                h('div', {
                  className: 'ts-trend-bar',
                  style: {
                    height: `${Math.max(2, ratio * 100)}%`,
                    backgroundColor: entry.key === selected ? undefined : 'var(--dsw-alias-brand-primary)',
                    opacity: entry.key === selected ? undefined : (0.32 + ratio * 0.5),
                  },
                }),
              );
            }),
          ),
          h(
            'div',
            { className: 'ts-trend-labels' },
            ...trend.map((entry) => h(
              'span',
              { key: entry.key, className: entry.key === selected ? 'ts-trend-label-on' : '' },
              entry.label,
            )),
          ),
        ),
      );

      const hero = h(
        'div',
        { className: 'ts-card ts-hero' },
        h(
          'div',
          { className: 'ts-hero-cell' },
          h('div', { className: 'ts-hero-label' }, t('totalAllIn')),
          h('div', { className: 'ts-hero-value' }, fmtTokens(totals.total)),
          // One short fact per card: the full split lives in the cell tooltip so
          // a narrow column never truncates the line.
          h(
            'div',
            {
              className: 'ts-hero-note',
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
            `${t('inputTokens')} ${fmtTokens(totals.input)}`,
          ),
        ),
        h(
          'div',
          { className: 'ts-hero-cell' },
          h('div', { className: 'ts-hero-label' }, t('today')),
          h('div', { className: 'ts-hero-value' }, fmtTokens(todayBlock.total)),
          h('div', { className: 'ts-bar' }, h('div', { className: 'ts-bar-fill', style: { width: `${Math.round(budgetRatio * 100)}%` } })),
          h(
            'div',
            {
              className: 'ts-hero-note',
              ...(budgetTokens > 0
                ? hoverTip({
                    head: t('budget'),
                    rows: [
                      { label: t('budget'), value: fmtTokens(budgetTokens) },
                      { label: t('share'), value: fmtPercent(budgetRatio) },
                    ],
                  })
                : {}),
            },
            h(
              'span',
              {
                className: 'ts-hero-delta',
                style: {
                  color: todayDelta === null
                    ? 'var(--dsw-alias-label-tertiary)'
                    : (todayDelta.startsWith('-') ? 'var(--dsw-alias-state-success-primary)' : 'var(--dsw-alias-state-warn-primary)'),
                },
              },
              todayDelta === null ? t('yesterdayNone') : `${t('vsYesterday')} ${todayDelta}`,
            ),
          ),
        ),
        h(
          'div',
          { className: 'ts-hero-cell' },
          h('div', { className: 'ts-hero-label' }, t('cacheHit')),
          h(
            'div',
            { className: 'ts-grade-line' },
            h('div', { className: 'ts-grade-badge', style: { backgroundColor: gradeTone(grade) } }, grade),
            h('div', { className: 'ts-grade-text' }, fmtPercent(cacheHitRate)),
          ),
          h('div', { className: 'ts-hero-note' }, `${t('cacheRead')} ${fmtTokens(totals.cacheRead)}`),
        ),
        h(
          'div',
          { className: 'ts-hero-cell' },
          h('div', { className: 'ts-hero-label' }, t('avg7')),
          h('div', { className: 'ts-hero-value' }, fmtTokens(avg7)),
          h(
            'div',
            {
              className: 'ts-hero-note',
              ...(peakDay
                ? hoverTip({
                    head: t('peakDay'),
                    rows: [{ label: keyLabel(peakDay.date), value: fmtTokens(countersOf(peakDay).total) }],
                  })
                : {}),
            },
            peakDay ? `${t('peakDay')} ${keyLabel(peakDay.date)}` : '—',
          ),
        ),
      );

      // 余额与峰谷与用量数据无关：日志读不出来时它依然应该出现。
      // 「今日花费」是用量数据，但从侧栏看不到，所以也传给余额卡展示。
      const balances = store === undefined ? null : h(BalancesCard, {
        t,
        store,
        tip,
        lowSettings,
        today: todayBlock,
      });
      const body = data === null
        ? (error === null ? h('div', { className: 'ts-muted' }, t('loading')) : balances)
        : totals.total <= 0
          ? h(
              React.Fragment,
              null,
              balances,
              h('div', { className: 'ts-card' }, h('div', { className: 'ts-muted', style: { padding: '20px 16px' } }, t('empty'))),
            )
          : h(React.Fragment, null, balances, hero, heatmap, trendCard, detail);

      return h(
        'div',
        { className: 'ts-page' },
        h(
          'div',
          { className: 'ts-head' },
          h(
            'div',
            null,
            h('div', { className: 'ts-title' }, t('title')),
          ),
          h(
            'div',
            { className: 'ts-toolbar' },
            loading ? h('span', { className: 'ts-status' }, t('loading')) : statusText !== null ? h('span', { className: 'ts-status' }, statusText) : null,
            h(
              'button',
              { type: 'button', className: 'ts-btn', disabled: loading, onClick: () => load(true) },
              t('refresh'),
            ),
          ),
        ),
        error !== null ? h('div', { className: 'ts-status ts-status-error' }, `${t('loadFailed')}${error}`) : null,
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
          inject: () => ({ store: account, tip }),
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
