# Resort 21 三语候选验收

**实施及官方核实日期为 2026-12-09 JST。** 候选在本地隔离分支 `feature/resort21-content`，以核实后的生产 SHA `e3390729707fe003d1c965df98b2e017ef86f762` 为基准。等待负责人最终发布审批。研究报告 `docs/PHASE_5_RESORT21_RESEARCH.md` 保存在原工作区。

## 冻结 GSC 基线

2026-09-05 至 2026-12-03 PT，网页搜索。繁中精确 URL 工作簿内保留网页、日趋势、查询、设备、国家地区和过滤条件。全设备及移动 ZIP 为原始副本，URL CSV 是独立派生汇总。文件位于原工作区的 Git 忽略路径 `logs/resort21-implementation/frozen-gsc/`，对应 `SHA256SUMS.txt`。

| 文件 | SHA-256 |
| --- | --- |
| `06_izukyu-resort21_zh-tw.xlsx` | `48c546b615249e5078814b0a911f63bd93610108fcb03ae2ccb4af45292ceba1` |
| `GSC_90days_all_devices.zip` | `87e4977eda50a8f028ef776f1c10285e88e6edfea484164452cb2d5cf82fe218` |
| `GSC_90days_mobile.zip` | `9b7225ff196b991188c2853cc1abaadff729541f29d948fdabb99c97653753bd` |
| 派生 `PHASE_5_URL_METRICS.csv` | `9871dbdebcf6180cdd6e16a5451196b7e288f81635e6ac5f0e3a28ce1b414986` |

全设备页面历史点击／曝光、CTR、平均排名分别为英文 13／353、3.68%、7.09；日文 0／3、0%、7.67；繁中 17／359、4.74%、7.11。繁中已公开的三条有点击的查询为「伊豆觀海列車resort 21」2／38、「resort21」2／13、「resort 21」1／75。繁中 12 条可见行共覆盖 5／166，仍有 12 次点击和 193 次曝光无法归到确切词。英日未提供逐 URL 查询。页面与各维度同范围比对，不重复相加或补齐缺失。

## 三语 SEO 字段前后对照

| 语言 | 字段 | 修改前 | 候选 |
| --- | --- | --- | --- |
| EN | Title | Izukyu Resort 21 \| Japan Lux Train | Izukyu Resort 21 \| Japan Lux Train |
| EN | Meta Description | A premium sightseeing train offering coastal views and luxury interiors. | Izukyu Resort 21 is a local train with sea-facing seats. Check the official timetable for the Black Ship and Kinme trains between Atami and Izukyu-Shimoda. |
| EN | H1 | Izukyu Resort 21 | Izukyu Resort 21 |
| JA | Title | 伊豆急リゾート21 \| Japan Lux Train | 伊豆急リゾート21 \| Japan Lux Train |
| JA | Meta Description | 海岸線の景色と豪華な内装が魅力のプレミアム観光列車。 | 伊豆急リゾート21は熱海・伊豆急下田方面を走る普通列車です。黒船電車・キンメ電車の公式時刻表と、海側の自由席の利用方法を案内します。 |
| JA | H1 | 伊豆急リゾート21 | 伊豆急リゾート21 |
| ZH-TW | Title | 伊豆急觀光列車21 \| Japan Lux Train | 伊豆急觀光列車21 \| Japan Lux Train |
| ZH-TW | Meta Description | 提供海景和豪華內裝的高級觀光列車。 | Resort 21 是往返熱海與伊豆急下田方向的伊豆觀海列車。查詢黑船電車、金目鯛電車的官方時刻、自由席與普通車票。 |
| ZH-TW | H1 | 伊豆急觀光列車21 | 伊豆急觀光列車21 |

繁中首段使用「Resort 21」「伊豆觀海列車」，观察时保留贴合历史查询的 `resort21` 变体。Title 与 H1 完全保留。摘要纠正普通服务属性并补时刻意图，不以现有小样本承诺点击变化。

## 核心正文前后对照

| 语言 | 修改前 | 候选首段 |
| --- | --- | --- |
| EN | `Atami – Shimoda`、`Limited runs`，第一处链接 `Official booking page` 指向伊豆急行首页。 | Izukyu Resort 21 is Izukyu Railway’s 2100-series local train with views of Izu’s east coast. It began operating in 1985. On regular local services, buy an ordinary ticket for the section you ride. All seats are unreserved and there is no reservation or Resort 21 surcharge. |
| JA | 「熱海－下田」「限定運行」，第一处「公式予約ページ」为伊豆急行首页。 | 伊豆急リゾート21は、伊豆の東海岸を走る伊豆急行2100系の普通列車です。1985年に運行を開始しました。普通列車として運行する場合は、乗車区間の普通乗車券で利用できます。全車自由席で、予約やリゾート21の追加料金は不要です。 |
| ZH-TW | 「熱海至下田」「限時運行」，第一处「官方訂票頁面」为伊豆急行首页。 | Resort 21 是伊豆急行的 2100 系伊豆觀海列車，1985 年開始營運。搭乘普通班次時，只需購買所搭區間的普通車票。全車為自由席，無須預約，也不需支付 Resort 21 附加費。 |

- 三语紧随首段提供官方时刻，说明先选月和日期，从 A／B 行路对照车型，再查方向及上下车站。另附伊豆急行实时运用信息。普通班次途经热海、伊东、伊豆高原、伊豆热川、伊豆稻取、河津和伊豆急下田等站，部分在途中站起讫。正文不抄录月度班次时间。[官方时刻](https://www.izukyu.co.jp/resort21/) · [运行状况](https://www.izukyu.co.jp/update/detail.php) · [线路及普通班次时刻](https://www.izukyu.co.jp/train/index.php)
- 黑船和红色金目鲷分别介绍。金目鲷为七辆普通车。黑船车辆图鉴的规格含 Green Car、共八辆，普通运营座席图为七辆且专页注明 Royal Box 目前未连挂。页面指导乘客核对出行日期，车型、实际编组和观景位置的空位都随当日安排。保留两张官方座席图链接。[伊豆急历史](https://www.izukyu.co.jp/company/history.php) · [车辆图鉴](https://www.izukyu.co.jp/train/train.php) · [黑船座席图](https://www.izukyu.co.jp/resort21/pdf/kurofune_sheet.pdf) · [金目鲷座席图](https://www.izukyu.co.jp/resort21/pdf/kinme_sheet.pdf)
- 观海位置和列车两端的展望席依空位入座。活动列车的票价及预约按单独公告，停用旧的预约入口和缺乏依据的「车内咖啡」。共享记录保留关东、1985 年和运营方，分类由豪华观光列车纠正为观光列车，预约标签为无需预约。两篇既有攻略链接保留，观光攻略移到前面；其他试点页面不纳入修改。[票价](https://www.izukyu.co.jp/fares/index.php) · [运营方 FAQ](https://www.izukyu.co.jp/faq/index.php?id=train) · [活动公告](https://www.izukyu.co.jp/guide/event.php)

## 图片来源与使用决定

旧 JPG 已核实为 Larry Chen 的加拿大 Howe Sound 景观，Picsum 916。Commons 记录该原照有历史 CC0 1.0 来源，替换原因是画面与列车及伊豆实景不符。此资产从候选公开资源移除。[Picsum 来源](https://picsum.photos/id/916/info) · [Commons 归档](https://commons.wikimedia.org/wiki/File:Bend_in_a_lakeside_road_(Unsplash).jpg)

伊豆急行图库把供下载使用的金目鲷和黑船实车图分别列为 `L7PeMxGh.jpg` 与 `gsPdo4jy.jpg`。图库的下载说明没有明确列出对这两个图档的商业网站使用、署名条件、裁切、压缩、首页卡片和社交分享缩略图权利。站点一般条款仍限制未经许可的修改和外站发布。此次将所需用途标为未确认，不下载、不引用官方实车图。采用项目已自绘的通用几何 PNG（1200 × 900、40,753 字节，SHA-256 `4c5cecad57e79904c229c5a644412af51e7b1bd2cd104b6cf07fac36c898e20a`）。详情及卡片可见三语示意标注，卡片替代文本及 OG 随图更新。实车图授权独立跟踪，不阻塞发布。[图库许可说明](https://www.izukyu.co.jp/gallery/index.php) · [金目鲷图档](https://camel3.com/cms/files/izukyu/MASTER/0400/L7PeMxGh.jpg) · [黑船图档](https://camel3.com/cms/files/izukyu/MASTER/0400/gsPdo4jy.jpg) · [站点使用条款](https://www.izukyu.co.jp/terms/index.php)

## 本地验收

| 项目 | 结果 |
| --- | --- |
| 两种构建、类型与单测 | 正式及预览 Pages 构建、类型检查、8 个测试文件的 33 项测试均通过。构建含 162 份有效正文及 404。现有 Browserslist 数据偏旧提示仍在。三语文案让客户端主包从 379.89 kB（gzip 131.01 kB）变为 388.08 kB（gzip 134.63 kB）。 |
| 全量 SEO 与变更范围 | 162 个本机 HTTP 200 页面，每页一个 H1。Title、canonical 和 hreflang 全站保持一致。159 条 Sitemap 与基准逐字节相同，正式三语 Gallery 保持 noindex，预览 162 页均 noindex。其他 156 页的正文和 SEO 与基准一致，三个首页对照仅本车卡片变化。无效路径、列车、攻略及旧 JPG 共 4 个本机 404 通过。 |
| 桌面及移动 Chrome | 1366／390 CSS 像素下三语直达、hydration、语言切换、观光攻略链接和返回正常。390 像素禁用 JavaScript 后仍可阅读。关东及观光列车筛选可找到本车，中部及豪华观光筛选排除本车。新图在卡片实际解码，三语示意标记可见，无页内错误或 hydration mismatch 记录。 |
| 官方入口 | 构建中 7 个去重官方地址均返回 HTTP 200，包括首要时刻入口、实时运行情况、座席图、车辆图鉴、普通票价及 FAQ。 |
| GA4 | 本机 Chrome 验证拒绝、允许、刷新、路由去重和撤回。撤回清除 GA Cookie，延迟观察窗无请求；预览即使预置允许仍保持隔离。统计请求在测试浏览器内拦截。 |

本地证据保存于 Git 忽略的 `logs/resort21-implementation/`，包括 `formal.log`、`preview.log`、`unit.log`、`seo.log`、`details.json`、`browser.json` 及 `final-links.json`。

## 独立发布、回滚及观察

- 待批准后重新核对远程 `main`，独立提交三语数据、单车共享记录、新旧图片变更、三语回归测试和本报告。忽略目录中的原始数据、日志、构建产物与其他工作树均独立保留。上线后重点检验普通票与时刻入口、图片、三语恢复、SEO 和 GA4 同意前后的边缘行为。
- 直接回滚基准为 `e3390729707fe003d1c965df98b2e017ef86f762`，Cloudflare 部署 ID `4852f5a2-388f-4123-8fb3-7cfa867cdf06`。该版本保留四组已验收试点和 GA4 主动同意。重大回归时优先定向修复，必要时恢复该部署并复核 SEO、路径、资源及同意机制。[稳定固定部署](https://4852f5a2.japan-tram-tours-28f.pages.dev/)
- 获批上线后记录 JST 与 PT 时间，以发布 PT 当日 D0，排除其部分上线时段。D+14／28／56 分别比较 D−N 至 D−1 与 D+1 至 D+N 的完整日。同样保留 90 天历史基线。等 GSC 完整才导出三语各自的点击、曝光、CTR、平均排名、移动与查询，观察繁中三条有点击的词和英文页面总量。标记抓取时间、车辆替换、旅游季与全站曝光变化，保留缺失。其他四组各自维持既定观察。[GSC 完整日口径](https://support.google.com/webmasters/answer/17011259)
