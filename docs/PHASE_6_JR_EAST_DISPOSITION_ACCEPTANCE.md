# Phase 6 · JR 东日本两组条目处置验收

2026-12-11 JST。本地分支 `feature/phase-6-jr-east-disposition`。开发基准为 `b91c5a25a145b77b3488d00ea5e6dd15877eab5f`，与开发开始时远程 `main` 一致。本轮交付本地候选，等待负责人批准下一步。原工作区的审计文档及发布记录继续保留。

## View Train 三语下线

移除 `/tram/jr-east-view-train`、`/ja/tram/jr-east-view-train`、`/zh-tw/tram/jr-east-view-train` 的注册路径、预渲染 HTML、三语数据及 Sitemap 条目。首页精选、搜索、列车分类与推荐均从更新后的目录读取，现有规则补齐首页精选的空位。保留现有 Cloudflare 路径规范化和顶层 `404.html`。旧 `/en`、尾斜杠及 `lang` 别名只执行既有规范化，最终返回 404。

历史调查、审计和冻结 GSC 证据保留。未来独立内容候选为 **びゅうコースター風っこ** 和 **リゾートビューふるさと**。两者各自复核运营日、实跑路线、席别及图片权利后再另行审批。 [历史身份调查](PHASE_6_JR_EAST_IDENTITY_REVIEW.md) · [风っこ官方活动实例](https://media.jreast.co.jp/articles/7054) · [Resort View Furusato 官方介绍](https://www.jreast.co.jp/railway/joyful/resortfuru.html)

## Holiday Express 三语改为交通指南

`/tram/jr-east-holiday-express`、`/ja/tram/jr-east-holiday-express`、`/zh-tw/tram/jr-east-holiday-express` 沿用原地址和语言关系。复用现有交通指南类型、详情、搜索与筛选。关东指南以服务名及目的地作为搜索别名，退出真实列车精选、预约筛选和推荐。沿用项目已有原创通用示意图，图注和分享图随指南更新。原 JPG 保留为未引用资源，图片专项范围维持原定计划。

Title 为下表对应 H1 加上原有的 ` | Japan Lux Train` 后缀。

| 语言 | 原 H1 及 Title 主体 | 新 H1 及 Title 主体 | 新 Meta Description |
| --- | --- | --- | --- |
| 英文 | JR East Holiday Express | Ome and Okutama Weekend Rail Guide | Plan a weekend rail trip from Tokyo to Ome and Okutama. Find JR connections, the Holiday Rapid Okutama, and when a Green Car ticket is needed. |
| 日文 | JR東日本ホリデーエクスプレス | 青梅・奥多摩の週末鉄道ガイド | 中央線・青梅線で青梅と奥多摩へ。ホリデー快速おくたまの利用日、青梅駅での乗り継ぎ、普通車やグリーン車のきっぷを案内します。 |
| 繁中 | JR東日本節日快車 | 青梅與奧多摩週末鐵路交通指南 | 從東京搭 JR 到青梅與奧多摩，查詢中央線、青梅線、假日快速奧多摩、青梅轉乘及普通車與綠色車廂票務。 |

原三语摘要宣传节庆装饰与特殊活动，正文宣传车内娱乐、2015 年起源和 Joyful Train 系列身份。核验后改写为同样的三段旅程信息。结构化数据采用 `WebPage`，包含本语名称、描述、canonical 与 `inLanguage`。静态构建和客户端共用元数据。语言切换更新同一节点，离开指南时清除。

| 正文主题 | 核实内容及文案边界，2026-12-11 JST |
| --- | --- |
| 普通列车 | 东京或新宿乘中央快速线。班次未直通青梅时可在立川换乘。前往奥多摩时按青梅站当日发车信息换乘并检查返程。 [青梅站时刻](https://timetables.jreast.co.jp/timetable/list0303.html) · [奥多摩町交通](https://www.town.okutama.tokyo.jp/gyosei/6/kankojoho/kotsuaccess/1707.html) |
| 假日快速 | JR 现行示例将 1 号列为东京至青梅的周六及假日特别快速。青梅至奥多摩的 83 号在官方时刻另列适用日期。正文明确查乘车日、起讫站及青梅接续。 [1 号](https://timetables.jreast.co.jp/2612/train/160/160361.html) · [83 号](https://timetables.jreast.co.jp/2612/train/095/096111.html) · [青梅线运行信息](https://traininfo.jreast.co.jp/train_info/line.aspx?gid=1&lineid=omeline) |
| 票务 | 所述普通及快速列车的普通自由席使用一般车资，无需预约。仅在搭乘区间有 Green 车且选择使用时另购普通列车 Green 券，座位仍为自由席。页面保留 JR 官方入口，不写固定时刻及票价。 [JR 青梅与奥多摩交通](https://www.jreast.co.jp/hachioji/ome-itsukaichi/refresh/) · [JR 普通列车 Green 规则](https://www.jreast.co.jp/railway/train/green/) |

## 本地验收

| 检查 | 结果 |
| --- | --- |
| 类型及构建 | Vue TypeScript 检查、正式本地构建、分支预览模式本地构建通过。两种构建均生成 **159 个有效页面和独立 404 产物**。构建仅提示既有 Browserslist 数据较旧。 |
| 单测 | **11 个测试文件、60 项通过**。补充三语目录删除、指南分类和结构化数据，扩展导航测试以验证指南只报一次 page_view，随后访问已撤页不会上报。 |
| HTTP 与链接 | 通过本地 HTTP 服务运行现有 Pages Function，并用实际构建文件模拟 Pages 静态交付。全量 159 个路径 HEAD 200，三个下线路径 GET 和 HEAD 均 404。尾斜杠及旧语言别名保留其他查询参数，最终 404。遍历有效页面的 2,403 处内部页面链接，均有对应页面，原始 HTML 无退休路径。 |
| 静态及 SEO | **156 条 Sitemap**，旧版仅减三个 View Train 条目，条目内容和 hreflang 保持一致。Gallery 三页仍 `noindex, follow`。其余 156 页正式构建为 `index, follow`，预览构建全部 `noindex, follow`。159 页各有一个 H1。三语指南核验 H1、摘要、图片、静态三段正文、自指 canonical、四个 hreflang 和 `WebPage`。 |
| 区域差异 | 剔除构建资产哈希后，候选的 152 个其他有效页及 404 HTML 与四组铁路生产基线逐字一致，包含首批五组试点。三语首页仅有目录内容变更，SEO 头保持一致。Sitemap 以外的 robots.txt、重定向及 Function 路由产物相同。 |
| Chrome | 1365×900 与 390×844 验证三语搜索别名、关东及指南筛选、与市电和预约筛选的隔离、卡片图、详情直接访问和客户端导航、语言切换及离开时清除 schema。无布局横向溢出及捕获到的 hydration 或运行异常。 |
| GA4 | 本地非正式域预置已同意状态，Chrome 无 GA4/GTM 请求及 GA Cookie。既有单测模拟正式域同意、撤回、路由历史与标题一致性，指南导航不重复上报。本轮不向正式数据流发送统计。 |

## 变更范围、发布与风险

- 代码涉及 `src/data/trams.ts`、`src/utils/tramHelper.ts`、三语 `src/locales/*.json`、`src/seo/pageMetadata.mjs` 及其类型声明、`src/seo/documentHead.ts`、`scripts/prerender-pages.mjs`。生成文件仅更新 `public/sitemap.xml`。回归断言在 `transportGuide.spec.ts` 与 `navigation.spec.ts`。
- 官方当期时刻需由乘客按出发日期复核。JR 后续改点后复核正文服务范围和官方入口。Holiday 路径虽继续使用，但查询意图已变化，排名无法预先确认。View Train 旧搜索结果退出索引所需时间由再次抓取决定。保留 GSC 历史值及缺失标记。首批五组保持各自 D+14／28／56 观察窗口。
- Git 暂存区为空。无 Git 提交、推送或部署。申请固定预览批准后，应在实际 Cloudflare 检查退役 URL 的 GET／HEAD、重定向、noindex 和 GA4 隔离，再申请正式发布。当前生产与回滚基准均为 `b91c5a25a145b77b3488d00ea5e6dd15877eab5f`，该版本包含已验证的 GA4 同意门控。严重回归时优先修复候选，必要时使用该固定部署并复核隐私控制。 [基准固定部署](https://6e6a29bc.japan-tram-tours-28f.pages.dev/)
