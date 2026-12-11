# Phase 6 第一批 P0 · 松本本地验收

- 核实日期为 **2026-12-11 JST**。候选分支为 `fix/phase-6-matsumoto`，基于已核对的本地 HEAD 和 GitHub `main` `11bec0172fea64043c3299534ffd3166f7efcf4d`。
- 保留 `/tram/matsumoto-tram`、`/ja/tram/matsumoto-tram`、`/zh-tw/tram/matsumoto-tram` 三个 URL。沿用现有详情和卡片组件及静态正文生成。新增「地方铁路」筛选项只归入该条目，从路面电车筛选及对应文章推荐中移出。
- 首批五组、15 页继续 D+14／28／56，首次统一评估仍为 2026-12-26。37 组台账保留生产快照，可在获批发布后另行记录状态和日期。

## 页面前后对照

Title 使用表内 H1 加原有后缀 ` | Japan Lux Train`。改动依据是运营方和松本市确认的实际线路名称、区间和乘车流程。旧路径作为既有搜索和链接入口保留。

| 语言 | H1 原值 → 候选 | 原 Meta Description | 候选 Meta Description |
| --- | --- | --- | --- |
| EN | Matsumoto City Tram → Alpico Kamikochi Line | A charming tram line in the castle town of Matsumoto, connecting the iconic Matsumoto Castle with the surrounding neighborhoods and traditional streets. | Take Alpico’s Kamikochi Line from Matsumoto to Shin-Shimashima via Hata. Find out how to buy a train ticket and connect to the seasonal bus to Kamikochi. |
| JA | 松本市電 → アルピコ交通 上高地線 | 城下町松本の魅力的な電車路線。象徴的な松本城と周辺の街並みや伝統的な通りを結んでいます。 | アルピコ交通上高地線は松本から波田を経由して新島々まで運行。電車のきっぷの買い方と、上高地方面への季節運行バスの乗り継ぎをご案内します。 |
| 繁中 | 松本市電 → Alpico 交通上高地線 | 城堡城鎮松本的一條迷人電車線路，連接標誌性的松本城堡與周圍社區和傳統街道。 | 搭乘 Alpico 交通上高地線，從松本經波田到新島島。查詢電車購票方式，以及如何轉乘季節性巴士前往上高地。 |

三语原正文使用市电、瑞穗至丸之内、固定营业时段和 1961 年等资料。候选使用 Alpico Kotsu 运营的松本（AK-01）经波田（AK-12）至新岛岛（AK-14）地方铁路，并说明 1921 年是松本至新村首段开业、1955 年改称上高地线。正文链接至官方线路和时刻入口，不写首末班固定时段。 [Alpico 线路与时刻](https://www.alpico.co.jp/traffic/rail/) · [Alpico 线路沿革](https://www.alpico.co.jp/traffic/lp/kamikouchi-line/) · [松本市公共交通](https://www.city.matsumoto.nagano.jp/soshiki/222/3237.html)

松本、波田及新岛岛可用售票机购普通乘车券，常规列车无须预约座席。在无人站未持票时从中门上车并领整理券。页面明确区分「车站购票」与「用交通 IC 卡感应乘车」。在新岛岛转乘上高地季节巴士，并从巴士官方入口另外核对运营日、购票和预约规则。 [Alpico 乘车指南](https://www.alpico.co.jp/traffic/rail/howto/) · [Alpico 上高地巴士](https://www.alpico.co.jp/traffic/local/matsumoto/shinshimashima/)

Hero、卡片和分享图改用项目既有原创通用 PNG 的松本副本，Hero 与卡片显示三语示意标识。旧 Picsum JPG 保留在仓库，候选页面和分享图无引用。真实列车照片及各用途授权继续待核。

历史 GSC 基线保留为 2026-09-05 至 2026-12-03 PT。三语全设备点击／曝光依次为英文 2／35、日文 0／4、繁中 0／1。标题改动以纠错为依据。搜索词、点击和重抓变化须在独立发布后根据等长窗口观察。 [内容台账](TRAIN_CONTENT_INVENTORY.csv)

## 德岛与樱岛 · 仅核实

| 条目 | 核实结果与建议 | SEO 影响 |
| --- | --- | --- |
| 德岛 | 官方交通规划及德岛站接驳资料列 JR 和巴士服务，未核实到现页所述德岛港湾市电。建议另批后编写德岛站出发的 JR、市巴士及港区接驳指南。码头不同，接驳线路应分别对应官方站点。 | 搜索意图会从「市电」转为城市与港区交通。既有路径若获批保留，可保住入站链接，标题和搜索匹配可能改变。冻结样本 1 点击／42 曝光。 |
| 樱岛 | 鹿儿岛市官方资料支持市区乘市电至水族馆口后步行至鹿儿岛港、渡轮至樱岛港、再乘岛内环游巴士。未核实到所称岛上沿海观光铁路。建议另批后编写铁路接驳、渡轮和巴士指南。 | 既有路径带有铁路语义，保留路径时应在 Title、H1 和摘要准确写明旅程。冻结样本可见 0 点击／16 曝光，日文缺失，不能视为零。 |

本轮保留两组代码及路由。需由负责人决定是否转为交通指南，以及是否仍在列车清单内展示。若另批变更 URL 或索引，先做等价去向和三语映射评估。 [德岛市交通计划](https://www.city.tokushima.tokushima.jp/shisei/fuzokukikan/chiikikotsu_kasseika/r5kyougikai.files/3-3_shiryou1_1.pdf#page=21) · [JR 四国德岛站接驳](https://www.jr-shikoku.co.jp/renraku-bus/bus-sta-map/sp/tokushima.html) · [鹿儿岛市渡轮乘船口](https://www.city.kagoshima.lg.jp/sakurajima-ferry/access/noriba-akusesu.html) · [樱岛岛内环游巴士](https://www.city.kagoshima.lg.jp/sakurajima-ferry/kanko/airandobyu.html)

## 回归及放行

- 正式构建（含 `vue-tsc --build`）通过。Vitest **9 文件、36 项通过**，含 3 项松本三语用例。构建保留既有 Browserslist 数据偏旧提示。
- 对比候选与基线构建，保留 **162 个有效页面加 404 回退、159 条 Sitemap**。Sitemap、robots.txt、重定向及 Function 路由文件逐字节一致。所有页面 canonical、hreflang 及 robots 指令一致。排除公共构建资源指纹后，除三语首页及松本三页，余 157 份 HTML 一致，其中包含首批 15 页和 404。
- 三个松本静态 HTML 均有正确语言、唯一 H1、Title 和 Description、购票及转乘链接、四条 hreflang、示意分享图及有效站内链接。三语首页静态站内链接亦通过。此轮为本地构建和静态产物验收。
- 生产放行独立审批。获批后复核当期交通公告与示意图、记录实际发布时间，并执行线上三语详情、筛选和跳转抽检。回滚优先恢复发布前保有隐私保护的生产提交及固定部署。 [当前基准固定部署](https://d6223b01.japan-tram-tours-28f.pages.dev/)
