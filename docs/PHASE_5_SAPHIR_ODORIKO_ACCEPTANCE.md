# SAPHIR Odoriko 三语候选验收

**实施和事实核实日期为 2026-12-09（JST）。** 本地候选位于 `feature/saphir-odoriko-content`，从远程 `main` 当时的生产 SHA `06f323d34152b8e113bc0596c05181218cbf0965` 建立。候选待负责人发布审批。研究阶段记录保存在原工作区的 `docs/PHASE_5_SAPHIR_ODORIKO_RESEARCH.md`。

## 冻结的 GSC 基线

保存在原工作区 Git 忽略目录 `logs/saphir-odoriko-implementation/frozen-gsc/`，包含繁中精确规范 URL 工作簿、全设备和移动原始 ZIP、派生 URL 汇总 CSV。与源文件逐份校对 SHA-256，`SHA256SUMS.txt` 留存完整校验值。

| 文件 | SHA-256 |
| --- | --- |
| `03_izukyu-saphir-odoriko_zh-tw.xlsx` | `ccea889089edb0f663bd9cb71fc5b6c0ea14c86304373c2ad0cd26263dbe0eb3` |
| `GSC_90days_all_devices.zip` | `87e4977eda50a8f028ef776f1c10285e88e6edfea484164452cb2d5cf82fe218` |
| `GSC_90days_mobile.zip` | `9b7225ff196b991188c2853cc1abaadff729541f29d948fdabb99c97653753bd` |
| 派生 `PHASE_5_URL_METRICS.csv` | `9871dbdebcf6180cdd6e16a5451196b7e288f81635e6ac5f0e3a28ce1b414986` |

基线为 2026-09-05 至 2026-12-03（PT），网页搜索。页面全设备数据为英语 0／60、0%、38.32，日语 0／13、0%、10.46，繁中 2／586、0.34%、20.88（点击／曝光、CTR、平均排名）。繁中 41 行可见查询覆盖 1／490。四个核心 SAPHIR 品牌词共 201 次曝光，无点击。`踊子號` 1／170、0.59%、21.00，涉及两种列车的搜索意图可能混合。缺失的英日查询与移动行继续保留缺失。数据只按规范 URL、同区间和搜索类型关联，不把查询、设备或原 ZIP 的页面数据重复相加。

## Title、Meta Description 与 H1 对照

| 语言 | 字段 | 修改前 | 候选 |
| --- | --- | --- | --- |
| 英文 | Title | Izukyu SAPHIR Odoriko \| Japan Lux Train | SAPHIR Odoriko \| Japan Lux Train |
| 英文 | Meta Description | A luxury sightseeing train offering spectacular coastal and mountain views. | Ride JR East’s all-Green Car limited express to Izukyu-Shimoda. Compare Premium Green seats and private compartments, and learn how to book your seat and meals. |
| 英文 | H1 | Izukyu SAPHIR Odoriko | SAPHIR Odoriko |
| 日文 | Title | 伊豆急行サフィール踊り子 \| Japan Lux Train | サフィール踊り子 \| Japan Lux Train |
| 日文 | Meta Description | 海岸と山々の絶景を提供する上級観光列車。 | JR東日本の特急「サフィール踊り子」。伊豆急下田への運行、プレミアムグリーンとグリーン個室の予約、カフェテリアの利用方法を案内します。 |
| 日文 | H1 | 伊豆急行サフィール踊り子 | サフィール踊り子 |
| 繁中 | Title | 伊豆急行SAPHIR踊子號 \| Japan Lux Train | SAPHIR踊子號 \| Japan Lux Train |
| 繁中 | Meta Description | 提供海岸與山巒絕景的高級觀光列車。 | JR 東日本 SAPHIR 踊子號往返東京與伊豆急下田。比較頂級綠色座席、綠色包廂及一般綠色座席，查詢車票訂位與餐飲預約方式。 |
| 繁中 | H1 | 伊豆急行SAPHIR踊子號 | SAPHIR踊子號 |

Title／H1 只删除容易让读者误判运营方的前缀。伊豆急行在正文中仍作为途经线路说明。繁中保留 `SAPHIR` 与 `踊子號`，首段补记 JR 东日本的繁中写法「SAPHIR踴子」。描述改为回应实际行程和订位，作为待观察改进，现有查询证据不足以预测 CTR。[JR 东日本正式名称](https://www.jreast.co.jp/saphir/) · [JR 东日本繁中名称](https://www.jreast.co.jp/zh-CHT/multi/traininformation/saphir/)

## 三语核心正文对照

| 语言 | 原核心正文 | 候选首段 |
| --- | --- | --- |
| 英文 | `Atami – Izukyu-Shimoda`、`Limited daily service`；共享卡片为 `2015`，运营方为 `Izukyu Corporation`。 | SAPHIR Odoriko is JR East’s limited express to Izukyu-Shimoda. The eight-car E261 train entered service on March 14, 2020. All passenger seats are reserved Green Car seats. For Shuzenji, choose a regular Odoriko bound for Shuzenji. |
| 日文 | 「熱海～伊豆急下田」「限定運行」；共享年份为 2015，订位链接为伊豆急行首页。 | サフィール踊り子は、伊豆急下田へ向かうJR東日本の特急です。E261系8両編成で、2020年3月14日に運行を開始しました。客席はすべてグリーン車指定席です。修善寺へは、特急「踊り子」の修善寺行きをお選びください。 |
| 繁中 | 「熱海～伊豆急下田」「限定運行」；共享年份为 2015，订位链接为伊豆急行首页。 | SAPHIR 踊子號（JR 東日本繁中寫作「SAPHIR踴子」）是前往伊豆急下田的特急。列車於 2020 年 3 月 14 日開始營運，使用 E261 系 8 輛編組，所有客席均為綠色車廂指定席。要去修善寺，請選搭開往修善寺的普通舞女號。 |

- **路线与班次。** 三语描述东京至伊豆急下田，以热海、伊东等为主要中间站。1／2 号为通常每日班次，3／4／5 号按指定日运行，新宿为 5 号始发。页面给出带语言区分的时刻入口，正文省略会过期的日期与分钟数。修善寺仅作为选择普通舞女号的提示和同语内链。[启用公告](https://www.jreast.co.jp/multi/traininformation/saphir/index.html) · [JR 正式时刻](https://www.jreast.co.jp/saphir/cars/station/) · [冬季临时班次公告](https://www.jreast.co.jp/press/2026/20261022_ho.pdf#page=12)
- **乘车席等与预约。** 1 号车为 Premium Green，5–8 号车为 Green，均可用 JR 的相应在线平台。2／3 号车包厢有 1–4 人及 1–6 人两种，通过 JR 窗口或指定席售票机购票。仅乘伊东至伊豆急下田的伊豆急行线区间无法使用包厢。旅客须在上车前具备有效的基本车资及相应特急与 Green／包厢票券。[JR 车厢与购票](https://www.jreast.co.jp/saphir/en/cars/) · [JR 运价说明](https://www.jreast.co.jp/saphir/en/cars/ticket/) · [伊豆急区间限制](https://www.izukyu.co.jp/fares/express.php)
- **餐饮。** 先订座席，再在手机使用日语 SAPHIR Pay 另订和支付餐点。需注册及信用卡，主餐限量，当天向乘务员询问余量。Premium Green／Green 主餐在 4 号车餐厅提供，包厢旅客送餐至包厢。JR 日语和英语菜单页现均指向同一个 Tabi-CONNECT 入口；历史研究中的旧域名本机无法解析，候选以 JR 当前链接为准，并保留菜单页备用入口。[JR 餐厅及菜单](https://www.jreast.co.jp/saphir/food/) · [JR 订餐 FAQ](https://jreastfaq.jreast.co.jp/faq/show/1541?category_id=22&site_domain=default) · [SAPHIR Pay](https://maas-portal.com/saphir-pay/tickets/4791)

## 共享数据与图片

`trams.ts` 更新单车的公司、2020 年、图片和预约类型，保留关东与豪华列车分类。三语 JSON 更新名称和攻略段落。共享 Trip Guide 的可选段落、来源与同语链接从同一数据生成页面与卡片。旧 Picsum JPG 从候选公开资源移除。新的 `saphir-odoriko-illustration.png` 为对已验证的、项目原创的通用几何示意图的直接复用，图形从未引用官方列车照片，1200 × 900，40,753 字节，SHA-256 `4c5cecad57e79904c229c5a644412af51e7b1bd2cd104b6cf07fac36c898e20a`。详情和卡片均有可见三语示意标记，OG 指向替代图。真实 E261 图片授权继续待办。

变更文件为 `src/data/trams.ts`、`src/locales/{en,ja,zh-TW}.json`、`src/types/tram.ts`、`src/pages/TramDetailsPage.vue`、`src/utils/__tests__/saphirOdoriko.spec.ts`、一张移除图片、一张替代图及本报告。其他项目资料与预先存在的本地修改保留在原处。候选未暂存。

## 本地验收

| 检查 | 结果 |
| --- | --- |
| 正式／预览构建及类型检查 | 两个独立目录按 Pages 正式及预览变量构建通过，各预渲染 162 份有效正文与 404。Vite 提示现有 Browserslist 数据偏旧。候选客户端主包由稳定构建的 359.70 kB（gzip 123.77 kB）变为 370.58 kB（gzip 126.58 kB），包含新增三语内容和可选详情区块。 |
| 自动化测试 | 6 个文件、27 项通过，其中 3 项验证 SAPHIR 各语种的共享记录、真实票务域、餐饮入口及普通车链接。 |
| 静态正文、SEO 与影响范围 | 162 个本机 HTTP 200，全部一个 H1，canonical 及 hreflang 与稳定构建一致。159 条 Sitemap 与稳定构建逐字节相同；正式三语 Gallery 保留 noindex，其余 159 页可索引，预览 162 页均 noindex。只有三语详情及三个首页卡片发生实质正文变化，其他 156 页原始正文和 SEO 元数据与稳定构建一致（比较时忽略 Vue 空注释）。4 个本机无效路径样本为 404，含移除的旧图片。 |
| Chrome 桌面及移动 | 1366／390 CSS 像素下验证三语直达、hydration、跨语言与拒绝状态保持。同语普通舞女号内链可用，浏览器后退可回到 SAPHIR。首页搜索后在关东找到更新后的卡片、中部筛选排除该卡片；新图实际解码并显示三语示意标记。移动禁用 JavaScript 时三语正文、主要链接可读。无页内 JavaScript 错误或 hydration mismatch 记录。 |
| GA4 门控及预览 | 本地隔离 Chrome 确认未同意和拒绝无请求，同意后的导航和历史样本无需重复上报、撤回清除 Cookie 并停止采集、预置同意的预览不注入 Google tag。合成采集拦截在本机，正式统计和后台设置保持原样。 |
| 官方入口 | 从最终构建提取 15 个去重外链，以实际 GET 跟随跳转均返回 HTTP 200，含 JR 官方资料、两套订位入口、伊豆急行票务说明和 Tabi-CONNECT。未登录或付款。 |

本机原始验收记录保存在 Git 忽略目录 `logs/saphir-odoriko-implementation/`，含 `formal.log`、`preview.log`、`unit.log`、`seo.log`、`details.json`、`browser.json` 和 `final-links.json`。

## 独立发布、回滚和观察

- 等负责人审批后复核 `main` 仍对应同一稳定生产基准，以候选独立提交，仅包含上述文件。发布后核对三语详情、真实外链、图片、首页筛选、Google 索引设置与 GA4 网络行为。原始工作簿、日志和构建产物不随候选提交。
- 回滚基准为生产 `06f323d34152b8e113bc0596c05181218cbf0965`，部署 ID `4e022abe-5548-4a5b-a243-2393b781f87a`。该版本保留 GA4 主动同意机制。发生重大回归时优先定向修复，必要时由负责人确认恢复固定部署并核对三语、索引、404 和 GA4 同意前及撤回后的网络行为。[稳定固定部署](https://4e022abe.japan-tram-tours-28f.pages.dev/)
- 正式上线前补存紧邻 D0 的 14／28／56 天 GSC PT 等长对照。以第一个完整上线 PT 日开始 D+14／28／56，等 GSC 完整日后导出。按精确 URL 比较点击、曝光、CTR、排名、移动设备和可见品牌查询；注意 Google 更新摘要时间、冬季班次、假期和河津樱季。普通舞女号如另行发布要独立打点。柯南和草津・四万号原有观察安排继续保留。
- 剩余风险为按实际日期核对班次、票价、席位、餐位、菜色和供应。未实际交易。真实 E261 图片须另行取得网站及社交分享用途授权；正式 Pages 边缘和统计入库待获批上线后复核。
