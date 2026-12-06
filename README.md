# 花费 · dsh-spend-ledger

`npm i dsh-spend-ledger` · [GitHub](https://github.com/xiaobaga281/dsh-spend-ledger)

**每一笔 token 都算清楚。** 左侧栏底部（「已登录 DeepSeek」上方）常驻一行余额与峰谷状态；设置里加一页「花费」：直接读本机已提交的会话日志，把每日全部用量做成热力图、构成图、14 天趋势和当天明细——**不联网读账单、不另建数据库**。

## 它做什么

### 侧栏：余额 + 官方峰谷

- **余额**：充值余额、赠金余额（>0 时），读宿主账号服务已有的快照；可见时每 10 分钟、窗口重新聚焦时（60 秒节流）重读一次，失败保留上次值并标注"可能不是最新"。**没有账号插件时这一行只剩峰谷，其余照常。**
- **峰谷状态**：按 DeepSeek 官方规则实时判断此刻是「高峰」还是「低谷」，只报**距离下一次切换还有多久**（如「预计 2 小时后转低谷」），不报钟点。
- **24 小时峰谷微胶囊条**：左 00:00、右 24:00，暖色是高峰、其余是低谷；**已过小时柔和压暗、未来清透、此刻那一格高亮微光并在条下正对落圆点**。周末与法定节假日整天没有高峰。
- **侧栏静默展示**：无外壳、无顶分隔线、不弹悬停浮窗，常驻只保留余额、峰谷状态、倒计时与 24 小时微胶囊条；完整价目表放在「花费」页查看。
- **价目表（花费页）**：每个模型一行（输入·命中 / 输入·未命中 / 输出），**当前时段那一侧加粗、另一侧淡显**，高峰列用红字；精确数字直接给，不做条形近似；账户徽章悬停同样提供 4 列毛玻璃价目浮窗。
- 花费页所有悬停说明走同一只顶层毛玻璃 Popover，**不使用原生 `title`**。
- **低余额提醒**：花费页设一个「最低余额」（0 表示关闭）；余额低于它时卡片里出现提醒条，条上只有一颗「充值」，点它把官方充值页放进卡片那一格，金额与支付方式都在那一页里选。

### 用量账页

- **苹果圆润毛玻璃 Bento 布局**：顶部为非对称双卡（左：今日用量、亮绿胶囊日预算条、7 日平均 / 缓存命中率 / 总处理量；右：账户余额、赠金、当前时段与 24 小时峰谷条），并按设置面板自身宽度（`@container`）自适应排版。
- **14 天趋势胶囊柱图**：左 14 天累计与日均、中 14 根可点击的圆润胶囊柱、右可点击跳转的峰值日。
- **每日热力图**：按本地日历日分桶，右上角支持切换 `总用量 / 输出 / 缓存 / 请求` 四种视图；默认全亮展示，主动点击某一格时启用**无边框聚光灯聚焦**（柔和压暗其余色块突出当前格，再次点击或点空白处恢复全亮）。
- **当天明细**：日期步进器、自适应圆角指标卡、胶囊分段用量构成条、模型分布与当天会话明细。
- **预算条**：日预算。没配 `budgetTokens` 时按历史最忙一天 ×1.25 取整推出来，只作参照。
- **已删除会话仍计入**：删掉会话不会让历史花费凭空缩水，页面会单列这部分占比。

## 官方峰谷规则与价格

> 空闲（低谷）时段价格为高峰时段价格的一半；**北京时间周一至周五（不含中国法定节假日）9:00–12:00、14:00–18:00 为高峰时段**；其余时段，包括周末及中国法定节假日全天均为空闲时段。
> —— DeepSeek 开放平台「模型 & 价格」

价格（人民币元 / 百万 tokens，高峰 / 低谷）：

| 模型 | 输入·缓存命中 | 输入·缓存未命中 | 输出 |
|---|---|---|---|
| `deepseek-flash` | 0.04 / 0.02 | 2 / 1 | 8 / 4 |
| `deepseek-v4-pro` | 0.30 / 0.15 | 9 / 4.5 | 27 / 13.5 |

- 规则与价格来源：<https://api-docs.deepseek.com/zh-cn/quick_start/pricing>（英文页 <https://api-docs.deepseek.com/quick_start/pricing>），**抓取日期 2026-11-21**。价格随包发布、随包失效：官方改价时改 `client.js` 里的 `PRICING` 并同步 `retrieved` 与本节。
- 法定节假日（2026，国务院办公厅 2026 年放假安排）：1/1–1/3、2/15–2/23、4/4–4/6、5/1–5/5、6/19–6/21、9/25–9/27、10/1–10/7。**只收录放假日期**；调休上班日（1/4、2/14、2/28、5/9、9/20、10/10）不按工作日处理——官方口径是"其余时段，包括周末……为空闲时段"。
- 节假日表只覆盖 2026 年；其他年份降级为"周末 + 时段"判断，并在卡片脚注注明"节假日表未覆盖当前年份"，不静默猜。
- 时区：一律按北京时间（固定 UTC+8；中国无夏令时），与机器时区无关。

## 充值：为什么插件不自己下单

官方充值页的下单接口是（从 `fe-static.deepseek.com/platform/static/*.js` 里读出来的）：

```
POST https://platform.deepseek.com/api/v1/payments
{
  "order_info": {
    "payment_method_type": "ALIPAY" | "WECHAT",   // 前端原样 toUpperCase
    "amount": 50,
    "currency": "CNY",
    "request_id": "<uuid>"
  },
  "terminal_type": "WEB"
}
→ { "data": { "biz_code": 0, "biz_data": { "url": "<支付链接>", "payment_order_id": "...", "amount": 50 } } }
```

`biz_data.url` 就是二维码里那条内容。**但这条接口在 AWS WAF 后面**：

```
$ curl -X POST https://platform.deepseek.com/api/v1/payments ...
HTTP 202          # WAF 挑战页，不是 401 —— 请求根本没到业务层
```

页面能过，是因为浏览器执行了 `token.awswaf.com/.../challenge.js` 拿到 WAF cookie；请求还带平台登录态（`Authorization: Bearer <token>`，由桌面端的平台视图注入）。插件这两样都没有：Host 是独立 Node 进程，渲染层拿不到该域的 cookie，账号服务也不把 token 交给插件。

自己挂 `<webview>` 也不行：元素能创建、能插进 DOM、`src` 也设上了，但 `dom-ready` 从不触发，`getWebContentsId()` 一直抛 `The WebView must be attached to the DOM and the dom-ready event emitted before this method can be called`——宿主没有为它创建 guest，也没有生成分区目录。

所以插件不自己下单，也不碰二维码：花费页只设一个「最低余额」，余额低于它时侧栏出现提醒条，条上只有一颗「充值」；点它把官方充值页放进卡片那一格，金额、支付方式、二维码都在那一页里完成。

## 兼容性与降级

- 侧栏槽位是宿主正式槽位 `sidebar.footer.action`（`order: 30`，排在 Qoder 额度卡之后、账号行之前），不依赖任何 DOM 层叠或内联样式。
- 余额依赖宿主账号插件提供的 `accountUi` 服务；服务缺席时只隐藏余额部分，峰谷与价目表照常，用量页不受影响。
- 账号读取失败显示"前往开放平台查看"，**不把失败当成 0 余额**。

## 打开速度

三层缓存，点开「花费」不再等一轮全量读日志：

1. **内存缓存（30 秒）**：TTL 内直接返回。
2. **过期先回（SWR）**：缓存过期时把旧数据先上屏（状态栏标"显示的是缓存，后台更新中…"），后台重算完把数字悄悄换掉——页面不再阻塞在加载态。
3. **折叠落盘**：每个会话的折叠结果按 `snapshot.revision` 存进 `<DSH_HOME>/storages/token-spend/fold-cache.json`；应用重启后的首次打开从盘上恢复，只有 revision 真正变过的会话才重读日志。文件里只有计数器与标题，无消息内容；写坏按"无缓存"处理，下次重算自动重建。
4. **后台暖算**：Host 挂载后 8 秒起每 10 分钟重算一次聚合，让缓存常热。

配置项（可选）：`foldCachePath`（落盘路径）、`warmupIntervalMs`（暖算间隔，最小 1 分钟）。

回归测试（不随包发布）：

```
node tests/pricing.test.mjs    # 峰谷 / 金额 / 价目表 / 浮窗落点
node tests/foldcache.test.mjs  # 折叠缓存的读写、重启恢复、损坏兜底
```

## 两条计数规则

1. **一次调用只记一次。** seed / fork / 子智能体会把继承的事件前缀复制进自己的日志，同一个 `message.id` 可能出现在多个文件里；用量按该 id 计数一次。
2. **缓存读不算输入。** 服务商的 `inputTokens` 不含缓存读取，而缓存读在真实日志里约为新鲜输入的 16 倍；只用 input+output 会把用量低估约 94%。

折叠结果按会话的 `snapshot.revision` 缓存，刷新时只重读真正变过的日志。

## 已删除会话的账本

永久删除会整目录删掉会话日志，纯日志派生的总量会「改写历史」。所以插件把见过的用量按天、按会话、按模型记在：

```
<DSH_HOME>/storages/token-spend/ledger.json
```

**只有计数器**——没有标题、没有路径、没有消息内容。写入是「临时文件 + rename」的原子替换，写坏了也不会抹掉已记录的量。`retainDeleted: false` 可关掉保留。

## 接口

| 方法 | 路径 | 说明 |
|---|---|---|
| `GET` | `/token-spend/summary` | 聚合结果；`?refresh=1` 跳过 30 秒缓存 |

返回 `totals` / `days` / `sessions` / `models` / `today` / `budget` / `cacheHitRate` / `retainedDeleted`。

## 文件

| 文件 | 作用 |
|---|---|
| `index.js` | Host 半：注册 `/token-spend/summary`，折叠会话日志、维护日账本。 |
| `client.js` | Web 半：侧栏余额 + 峰谷行、低余额提醒与充值页容器、设置页、浮窗层、样式、侧栏图标。 |
| `cordis.patch.yml` | 插入 `spend-ledger` Loader 行（`dsh-spend-ledger`）。 |
| `locale/en.json`、`locale/zh.json` | 插件管理器和设置页显示的元数据。 |
| `CHANGELOG.md` | 版本记录。 |
| `tests/pricing.test.mjs` | 峰谷/金额/价目表的纯函数回归（不随包发布）：`node tests/pricing.test.mjs`。 |
| `tests/foldcache.test.mjs` | 折叠缓存的读写、重启恢复、损坏兜底：`node tests/foldcache.test.mjs`。 |
| `icon.svg` | 原始线条图标。 |

## 配置

| 键 | 默认 | 说明 |
|---|---|---|
| `budgetTokens` | `0` | 日预算；`0` 表示按峰值自动推 |
| `cacheTtlMs` | `30000` | 内存缓存时长 |
| `retainDeleted` | `true` | 保留已删除会话的用量 |
| `ledgerPath` | `<DSH_HOME>/storages/token-spend/ledger.json` | 账本路径 |
| `foldCachePath` | `<DSH_HOME>/storages/token-spend/fold-cache.json` | 折叠结果落盘路径 |
| `warmupIntervalMs` | `600000` | 后台暖算间隔（最小 1 分钟） |

## 安装

```bash
npm i dsh-spend-ledger
```

装好后由 Plugin Manager（`install_bundle`）把它加入当前 profile 的 bundle 列表；也可以直接选包目录或发布包安装。宿主代码改动需要重启应用；客户端代码随页面重新加载。

## 发布包

```bash
npm pack      # → dsh-spend-ledger-<version>.tgz（package/ 为根）
npm publish   # 通用发布：publishConfig 指向 registry.npmjs.org，access=public
```

包内即 `files` 列表 + `README.md` + `LICENSE`；`prepack` 会先跑一遍回归测试。`tests/` 只留在仓库里，不进发布包。

## 许可

MIT © 2026 xiaobaga281
