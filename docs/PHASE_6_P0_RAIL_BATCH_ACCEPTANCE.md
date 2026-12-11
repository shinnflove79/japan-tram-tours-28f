# Phase 6 · 四组铁路 P0 本地验收

**2026-12-11 JST**。候选分支 `feature/phase-6-p0-rail-batch`。樱岛稳定 HEAD／远程 `main` 为 `8324401d04b2b612002375ea56b7fa03d46152c3`。本地候选尚未暂存、提交、推送或部署。

## 三语实施及官方依据

每个路径沿用英文、`/ja`、`/zh-tw` 三个规范入口。Title 由下表 H1 加既有站名后缀生成。三语摘要与正文分别核对运营主体、起讫站、分岔或转乘、购票及预约。链接优先指向运营方，由其维护当日时刻与价格。

| 路径 | 英语／日语／繁中 H1 | 本轮事实修正 |
| --- | --- | --- |
| `/tram/arashiyama-tram` | Randen: Kyoto Arashiyama Tram／嵐電（京福電車）／京都嵐電（京福電車） | 京福电气铁道运营，嵐山本线四条大宫—嵐山，北野线帷子之辻—北野白梅町。两线在帷子之辻换乘，车资在最终下车处支付。区分嵯峨野观光铁路，移除旧端点、露天车辆描述及固定时段。1910 年对应初始路段。 |
| `/tram/kurama-railway` | Eizan Railway Kurama Line／叡山電車 鞍馬線／叡山電車鞍馬線 | 叡山电铁运营。鞍马线为宝池—鞍马，贵船口是中途站，出町柳直通班次在宝池前使用叡山本线。1928 年对应首段开业。常规票和 IC 卡规则，以及「きらら」普通车资、无需预约和指定车辆班次分开说明。提供同语叡山电车总览入口。 |
| `/tram/toyohashi-tram` | Toyohashi Tram／豊橋鉄道 市内線（豊橋の市電）／豐橋路面電車（豐橋鐵道市內線） | 丰桥铁道市内线从站前经井原分别往赤岩口或运动公园前，删除港口和环线描述。普通车前门上车、先付款、按铃、从中门下车；需转乘时依官方导引。活动电车链接单列。1925 年对应市电开业。 |
| `/tram/aso-railway` | Minamiaso Railway Takamori Line／南阿蘇鉄道 高森線／南阿蘇鐵道高森線 | 南阿苏铁道高森线立野—中松—高森；是否直通肥后大津按班次查证。区分 1928 年原线路营业、1986 年接手和 2023 年全线恢复。普通列车个人无需预约，「ゆうすげ号」指定日运行、指定席、冬季停运，空席才有当日票。Sunny 号的冬季公告明确按普通车资、不预约，后续季节另查。 |

- **嵐电** [线路图及班次](https://www.keifuku.co.jp/randen_timetable.php) · [乘车与末站付费](https://www.keifuku.co.jp/cms/randen_howto/) · [公司沿革](https://www.keifuku.co.jp/cms/company/)
- **鞍马线** [线路与站点](https://eizandensha.co.jp/guide/station/) · [乘车及观景列车问答](https://eizandensha.co.jp/guide/faq/) · [运营方及历史](https://eizandensha.co.jp/company/)
- **丰桥** [线路与班次](https://www.toyotetsu.com/shinaisen/timetable.html) · [乘车及付款](https://www.toyotetsu.com/shinaisen/howto.html) · [活动电车](https://www.toyotetsu.com/shinaisen/eventtrain.html) · [开业记录](https://www.toyotetsu.com/recruit/history/history1925/)
- **南阿苏** [时刻及冬季停运](https://www.mt-torokko.com/information/timetable/) · [普通票与指定席](https://www.mt-torokko.com/information/fare/) · [观光车规则](https://www.mt-torokko.com/trolley-train/) · [2027 季节公告](https://www.mt-torokko.com/2026/12/11/8410/) · [Sunny 号冬季说明](https://www.mt-torokko.com/2026/11/20/8364/) · [运营历史](https://www.mt-torokko.com/history/) · [全线恢复公告](https://www.mt-torokko.com/wp-content/uploads/2023/05/230715_allopen.pdf)

## 变更及验收

- 业务变更限 `src/data/trams.ts` 和三份 locale 中的四组条目。嵐电、丰桥维持路面电车，鞍马线、南阿苏复用地方铁路分类。四组预约筛选反映普通乘车，特殊运行只在相应正文中说明。无依赖、架构、隐私或外部配置变更。
- 复用上一轮已经保存的原创通用 PNG `public/images/trams/rail-illustration.png`，四组图像均在详情与卡片明确标注，并用作分享图。本次恢复未开展图片专项。新增 `src/utils/__tests__/p0RailBatch.spec.ts` 在上轮已经落盘并通过。
- 已通过类型检查、正式构建及本地预览模式构建、Vitest **11 文件／57 项**（含 15 项四组回归）、`git diff --check`。既有 Browserslist 数据偏旧提示保留。主 JS 由 408.81 kB 增至 429.50 kB，gzip 由 140.85 kB 增至 145.32 kB。
- 补跑产物对照覆盖 **162 个有效页面另加 404、159 条 Sitemap**。两种候选构建仅有预期的 HTML 索引指令差异；正式索引、三语 Gallery noindex、canonical、hreflang 及配置与樱岛基线一致。12 个详情的原始正文、唯一 H1、Title、摘要、链接和图片均通过，未新增结构化数据。16 条实际出站入口返回 200。
- 除四组 12 页与三语首页，其余 148 份 HTML 中 40 份仅有公共构建资源指纹差异或无差异，108 份另含同一个嵐电共用推荐卡的事实内容更新。排除该卡片后，这 148 份文件均匹配基线。首批五组、松本、德岛、樱岛的自身正文与 SEO 字段保持原样。
- Chrome 1365×900 与 390×844 覆盖 12 页搜索、正确及错误分类、预约筛选排除、卡片图片、站内直达、语言切换和嵐电推荐卡。未见横向溢出、hydration 或运行错误，本地非正式源无 GA4 请求。预览验证使用本地构建，未创建托管部署。

## 剩余风险及放行

南阿苏 2027 季节公告已链接。具体出发日、库存、JR 直通支付及 Sunny 号后续规则仍由运营方动态发布，页面未硬编码。日常曾有来源入口变动，发布前复核相关链接和规则。四组真实图片许可继续留在原台账，本轮不推进。

逐组差异可在共享数据及三份语言文件按列车 ID／键审查。获批发布前以樱岛 `8324401d04b2b612002375ea56b7fa03d46152c3` 和固定部署作为回滚起点，保留主动同意。冻结 GSC 历史口径和首批五组观察计划保持原样。 [樱岛固定部署](https://942e589d.japan-tram-tours-28f.pages.dev/) · [原四组方案](PHASE_6_P0_RAIL_BATCH_PLAN.md)

## 2026-12-11 JST · 预览提交前事实复核

| 项目 | 最终核对 |
| --- | --- |
| 嵐电 | 京福电铁路线、乘车说明与沿革支持四条大宫—嵐山、帷子之辻—北野白梅町两线及帷子之辻转乘。在最终下车站按站别通过闸口或车内投币箱支付，普通班次不套用其他观光铁路规则。 |
| 鞍马线 | 叡山电车官方线路、站页和 FAQ 支持宝池—鞍马的范围、出町柳方向直通、贵船口中途站。「きらら」适用普通车资且无需预约；车辆日程另查。 |
| 丰桥 | 线路图、乘车说明和活动电车页支持站前经井原的两方向、前门上车先付款、中门下车，以及活动车独立预约安排。 |
| 南阿苏普通列车 | 12 月时刻表区分立野换乘与标注的肥后大津直通普通班次。普通车按区间计费，立野与高森可购票。交通 IC 卡不能在南阿苏铁道使用；若从 JR 车站用 IC 卡进站后使用直通班次，按官方 FAQ 在肥后大津结清 JR 区间。个别支付方式的适用条件继续以官方为准。 |
| ゆうすげ号 | 当期冬季全便停运。已读取 2027 公告内的图表与票务页。内文公布 2027-03-13 至 2027-11-30 的指定运行日；运价是普通车资加指定席费，个人提前网上订位，公告窗口为出发前 30 日至 3 日，现场仅售剩余座位。正文载明票制和条件，具体日期及金额留在官方入口。 |
| Sunny 号 | 2026 年 12 月起的冬季运用公告写明按普通列车运行、收普通车资、无需预约。后续排班以单独公告为准，不能套用之前公告中的指定席条件，也不假定直通。 |

三语最终补齐南阿苏的指定席附加费、网上预约和 JR 直通结算，并链接官方 FAQ。其他三组按正文逐项复核。 [京福铁路网](https://www.keifuku.co.jp/randen_timetable.php) · [京福乘车](https://www.keifuku.co.jp/cms/randen_howto/) · [叡山铁路网](https://eizandensha.co.jp/guide/station/) · [叡山 FAQ](https://eizandensha.co.jp/guide/faq/) · [丰桥路网](https://www.toyotetsu.com/shinaisen/timetable.html) · [丰桥乘车](https://www.toyotetsu.com/shinaisen/howto.html) · [丰桥活动车](https://www.toyotetsu.com/shinaisen/eventtrain.html) · [南阿苏时刻](https://www.mt-torokko.com/information/timetable/) · [南阿苏运价](https://www.mt-torokko.com/information/fare/) · [南阿苏 FAQ](https://www.mt-torokko.com/faq/) · [ゆうすげ号季节公告](https://www.mt-torokko.com/2026/12/11/8410/) · [Sunny 号冬季公告](https://www.mt-torokko.com/2026/11/20/8364/)

重跑独立类型检查、**57 项单测**、正式及本地预览构建与 `git diff --check` 均通过。静态验证覆盖全部 162 个有效页面、404 和 159 条 Sitemap。排除公共资产指纹后，对 148 份非目标页及非首页产物只需规范化同一个嵐电推荐卡即可完全匹配，其中 108 份含卡片更新、40 份无此差异。最终主 JS 430.76 kB（gzip 145.76 kB）。沿用本地已验收示意图，此轮无图片专项。
