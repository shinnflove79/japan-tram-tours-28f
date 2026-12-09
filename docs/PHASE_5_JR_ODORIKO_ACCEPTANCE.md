# JR 舞女号三语候选验收

**实施和官方核实日期为 2026-12-09（JST）。** 候选位于 `feature/jr-odoriko-content` 的本地隔离工作树，基准是已核对的生产提交 `b752afcd7536033d49c7dcc6df6545420dc3a4f9`。候选等待负责人发布审批。研究报告 `docs/PHASE_5_JR_ODORIKO_RESEARCH.md` 保存在原工作区。

## 已冻结 GSC 基线

2026-09-05 至 2026-12-03（PT），网页搜索。繁中逐 URL 工作簿含查询、网页、设备、国家／地区、日期和过滤记录。全设备及移动 ZIP 为原件副本，派生 URL 汇总保留独立口径。所有文件存于原工作区的 Git 忽略目录 `logs/jr-odoriko-implementation/frozen-gsc/`，已逐份与来源比对。`SHA256SUMS.txt` 持久化保存校验值。

| 文件 | SHA-256 |
| --- | --- |
| `01_jr-odoriko_zh-tw.xlsx` | `a84512717ebff0002f6c39874ddb5c695f23f6741df1439fcefd31048ab780d5` |
| `GSC_90days_all_devices.zip` | `87e4977eda50a8f028ef776f1c10285e88e6edfea484164452cb2d5cf82fe218` |
| `GSC_90days_mobile.zip` | `9b7225ff196b991188c2853cc1abaadff729541f29d948fdabb99c97653753bd` |
| 派生 `PHASE_5_URL_METRICS.csv` | `9871dbdebcf6180cdd6e16a5451196b7e288f81635e6ac5f0e3a28ce1b414986` |

繁中页面为 5 次点击、379 次曝光、CTR 1.32%、平均排名 7.47，移动为 1／129、0.78%、7.95。英语为 0／36、0%、33.83；日语网页行缺失。繁中六条可见查询覆盖 2 次点击和 229 次曝光，其中「舞女号」1／125、「舞女號」0／48、「jr舞女」1／32，「伊豆舞女号」0／12。剩余 3 次点击、150 次曝光无法归到特定查询。英语、日语无逐 URL 查询原件。各类别独立保留，避免与全页数据重复统计。该样本支撑保留繁中「舞女號」，没有可靠的收益预测。

## Title、Meta Description、H1 前后对照

| 语言 | 字段 | 现行生产 | 本地候选 |
| --- | --- | --- | --- |
| 英文 | Title | Odoriko \| Japan Lux Train | Odoriko \| Japan Lux Train |
| 英文 | Meta Description | Scenic coastal express train with ocean and mountain views. | JR East’s Odoriko limited express serves Izukyu-Shimoda and Shuzenji. Check which train and cars to board, and how to reserve a seat. |
| 英文 | H1 | Odoriko | Odoriko |
| 日文 | Title | 踊り子 \| Japan Lux Train | 踊り子 \| Japan Lux Train |
| 日文 | Meta Description | 伊豆半島の海岸・温泉への風光明媚な有急列車。 | JR東日本の特急「踊り子」。伊豆急下田行きと修善寺行きの違い、主な停車駅、指定席の取り方を案内します。 |
| 日文 | H1 | 踊り子 | 踊り子 |
| 繁中 | Title | 舞女號 \| Japan Lux Train | 舞女號 \| Japan Lux Train |
| 繁中 | Meta Description | 前往伊豆半島海濱與溫泉的風光快速列車。 | JR 舞女號是前往伊豆的特急列車。比較伊豆急下田與修善寺兩個方向，查詢主要停靠站、指定席與官方訂位方式。 |
| 繁中 | H1 | 舞女號 | 舞女號 |

## 核心正文前后对照

| 语言 | 现行生产 | 本地候选首段 |
| --- | --- | --- |
| 英文 | `Izu Peninsula routes`、`Daily service`。地点并列东京／新宿与两个终点，共享卡片显示 1995。 | JR East’s Odoriko is a limited express to the Izu Peninsula. Choose Izukyu-Shimoda for Ito and the east coast, or a train or cars bound for Shuzenji via Mishima. The service began in October 1981. Its regular fleet switched entirely to refurbished E257 trains in March 2021. |
| 日文 | 「伊豆半島ルート」「毎日運行」。地点并列两个去向，共享年份为 1995。 | JR東日本の特急「踊り子」は首都圏と伊豆半島を結びます。伊東や伊豆東海岸へは伊豆急下田行き、修善寺へは三島経由の修善寺行きの列車・車両を選びます。運行開始は1981年10月で、定期列車の車両は2021年3月にリニューアルしたE257系に統一されました。 |
| 繁中 | 「伊豆半島路線」「全日運行」。无热海编组或席等说明，共享年份为 1995。 | JR 舞女號（Odoriko，JR 東日本稱「踴子號」）是往伊豆半島的特急。去伊東或伊豆東海岸，請選伊豆急下田方向；去修善寺，請選經三島前往修善寺的車次或車廂。舞女號於 1981 年 10 月開始營運，定期班次於 2021 年 3 月統一使用翻新的 E257 系。 |

- **历史。** 三家运营方的联合公告确认 1981 年 10 月开行，JR 2021 年 3 月调整公告写明统一使用翻新 E257。候选把共享年份纠正为 1981，正文将 2021 年明确作为定期车队切换的时间，1995 从三语页面和卡片移除。[运营方联合公告](https://www.jreast.co.jp/press/2020/yokohama/20201223_y01.pdf) · [2021 年时刻调整](https://www.jreast.co.jp/press/2020/20201218_ho01.pdf)
- **去向与车厢。** 伊豆急下田经伊东及伊豆急行线，修善寺经三岛及伊豆箱根铁道骏豆线。12 月 JR 时刻可见 1 号由东京至热海连挂后分别驶向两个终点；10 号为回程连挂例。候选用 1 号作为部分班次的例子，提示其他班次可能只有一个终点。建议按乘车日核对车次、车票的车厢号和车厢显示的终点。常规与指定日车均通过时刻表入口查日期，正文保留路线而省略具体分钟。[JR 路线图](https://www.jreast.co.jp/en/multi/traininformation/odoriko/) · [1 号停站与编组](https://timetables.jreast.co.jp/2612/train/095/098991.html) · [10 号返程](https://timetables.jreast.co.jp/en/2612/train/060/063551.html) · [当季临时列车](https://www.jreast.co.jp/press/2026/20261022_ho.pdf#page=14)
- **座席和预约。** 普通车可预订指定席，Green Car 随车次及编组提供。部分区段可使用座席未指定券乘坐空席，但不保证有座；仅搭乘伊豆箱根铁道线内时按 JR 指引购买座席未指定券。英繁指向 JR-EAST Train Reservation，日语指向えきねっと，并提供 JR 窗口和指定席售票机的说明。免取票特急券须另备基本车资，对交通 IC 跨区域的路线提醒核对全程规则。[JR 多语订位](https://www.eki-net.com/en/jreast-train-reservation/Top/Index) · [JR 免取票规则](https://www.jreast.co.jp/en/multi/ticket/eticket.html) · [伊豆急座席与票价](https://www.izukyu.co.jp/fares/express.php)
- **SAPHIR 对照。** 三语正文各加一条同语链接，说明 SAPHIR 是前往伊豆急下田的全车 Green Car 方案。详细席等与餐饮资料由已发布的 SAPHIR 页面维护。

## 共享数据与图片

只改普通舞女号的 `src/data/trams.ts` 记录和三语本地化内容，复用现有 Trip Guide、卡片、元数据及构建机制。共享分类保留关东和特急，核对新年份和示意图在首页筛选、列表卡片、详情与 OG 一致。移除来源为 Picsum 777、单图使用权未确认的旧 JPG。候选新 PNG 复用项目自绘几何示意，1200 × 900，40,753 字节，SHA-256 `4c5cecad57e79904c229c5a644412af51e7b1bd2cd104b6cf07fac36c898e20a`。详情、卡片和卡片替代文本采用三语示意标注，OG 对应新图。真实 E257 照片需另行确认网站及社交分享用途许可。

候选另含 `src/utils/__tests__/jrOdoriko.spec.ts`、删除的旧图、新 PNG 及本报告。SAPHIR、柯南、草津・四万号、Resort 21、后台配置及其他工作树的现有修改各自保留。

## 本地验收

| 检查 | 结果 |
| --- | --- |
| 正式与预览构建、类型检查 | 两种 Pages 构建条件均通过，各生成 162 份预渲染正文和 404。Browserslist 提示现有数据版本较旧。客户端主包从基准的 370.58 kB（gzip 126.58 kB）变为 379.89 kB（gzip 131.01 kB），包含新增的三语文案。 |
| 自动化测试 | 7 个文件、30 项全部通过。新增 3 项分别覆盖三语共享年份、两支线、部分班次分编组措辞及预约入口。 |
| 官方外链 | 最终构建实际引用的 10 个去重官方链接均可访问，跟随跳转后返回 HTTP 200。交易、余席及班次临时变更留待实际出行时确认。 |
| 全量 SEO 与范围 | 162 个本地 HTTP 200 地址，各一个 H1。三语 Title 与基准相同，canonical 及 hreflang 全站相同，Sitemap 字节匹配基准且为 159 条。正式三语 Gallery 保持 noindex，预览 162 页均 noindex。其他 156 页的原始正文和 SEO 元数据与稳定基准一致，三个首页仅有普通舞女号卡片的预期变化。无效路径、列车、攻略及旧 JPG 共 4 个本机 404 样本通过。 |
| 桌面及移动浏览器 | Chrome 在 1366／390 CSS 像素各检查三语直达、接管、语言切换、拒绝状态保持和 SAPHIR 内链及返回，未记录 hydration mismatch 或页内错误。移动禁用 JavaScript 后三语正文及主要链接可用。首页关东筛选可找到本车，中部筛选排除该卡片，示意图已实际解码并显示标注，卡片显示 1981。 |
| GA4 隔离 | 未同意或拒绝时无 tag 和采集。允许后的切页、前进后退和刷新无重复页面浏览。撤回清除 GA Cookie，延迟观察窗无新增请求；预览预置同意仍保持采集隔离。本机拦截合成事件。 |

本机原始测试证据保存在 Git 忽略目录 `logs/jr-odoriko-implementation/`。

## 独立发布、回滚及观察

- 获得最终审批后重新核对远程 `main` 基准，显式核对候选文件范围，再单独提交并发布。通过正式域复核三语正文、车次及订位入口、新图与卡片、162／159 页口径、索引及 GA4 同意。原始报告与本地测试产物留在忽略目录。
- 回滚基准为 `b752afcd7536033d49c7dcc6df6545420dc3a4f9`，部署 ID `696e1a51-f28c-43df-8eb0-65db1ca3bb00`。该版本保留 GA4 主动同意。发生重大回归时优先定向修复，必要时恢复此部署，核对正式域版本、三语访问、索引、404 和同意前及撤回后的 GA4 请求。[稳定固定部署](https://696e1a51.japan-tram-tours-28f.pages.dev/)
- 记录实际上线时间后，用 GSC 网页搜索 PT 完整日，排除部署当日的部分时段。D0 为部署的 PT 日，各检查点 N 对照 D−N 至 D−1 与 D+1 至 D+N，N 分别为 14、28、56。等 GSC 完整数据后，按各三语规范 URL 复核点击、曝光、CTR、排名、设备及「舞女號／舞女号／jr舞女」等可见查询。另记录抓取、摘要变化、季节、班次和站点曝光变化。保留历史冻结数据及 SAPHIR、草津・四万号、柯南各自的上线观察日期。[GSC 时间与完整日期规则](https://support.google.com/webmasters/answer/17011259)
- 具体停站、分合、席等及余席以出行日为准。未验证真实交易或出行当日站台。正式边缘和 GA4 入库需经批准上线后复核。
