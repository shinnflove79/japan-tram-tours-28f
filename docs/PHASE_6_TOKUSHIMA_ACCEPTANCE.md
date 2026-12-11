# Phase 6 · 德岛交通指南本地验收

**2026-12-11 JST**。本地分支 `feature/phase-6-tokushima-guide`，基准 `3fdfbcfd689008d707c6ea8abc453d50008c2e48`。候选待人工验收和独立发布审批。

## 内容、来源与页面语义

三语沿用 `/tram/tokushima-tram`、`/ja/tram/tokushima-tram`、`/zh-tw/tram/tokushima-tram`。移除港湾市电、1999 年、固定运营时段及列车预约等原有描述。Title 加原有站名后缀，H1 使用对应主体。

| 语言 | H1 原值 → 候选 | 候选 Meta Description |
| --- | --- | --- |
| EN | Tokushima City Tram → Tokushima Transport Guide: JR, City Buses and Ferry Terminals | Find JR services at Tokushima Station, city bus information and the right connection to your ferry terminal in Tokushima. |
| JA | 徳島市電 → 徳島の交通ガイド：JR・路線バス・フェリー乗り場 | JR徳島駅を起点に、徳島市内の路線バスや利用するフェリー乗り場への行き方を確認できます。 |
| 繁中 | 德島市電 → 德島交通指南：JR、市區巴士與渡輪碼頭 | 從 JR 德島站出發，查詢市區巴士與搭乘不同渡輪所需的碼頭接駁。 |

- 德岛站是 JR 与市内巴士的换乘起点。指南提供车站、站前巴士乘车处及可查日期的官方时刻入口。 [JR 四国德岛站](https://www.jr-shikoku.co.jp/renraku-bus/bus-sta-map/tokushima.html) · [德岛市巴士线路](https://www.city.tokushima.tokushima.jp/bus/route_info/rosen_annnai.html) · [德岛市巴士时刻](https://www.city.tokushima.tokushima.jp/bus/jikokuhyo.html)
- 南海渡轮往和歌山，德岛侧乘船处在**南冲洲**，乘停靠「南海フェリー前」的一般路线巴士；巴士时刻与船班分别核对。 [南海渡轮德岛港交通](https://nankai-ferry.co.jp/tokushima/) · [运营方乘车说明](https://nankai-ferry.co.jp/faq/)
- Ocean Tokyu Ferry 往东京或新门司，德岛侧乘船处在**东冲洲**的沖洲マリンターミナル，使用运营方列出的 Ocean Ferry 方向巴士并核对对应船班和返程。正文不写易变的站台、班次、票价或接驳保证。 [Ocean Tokyu Ferry 德岛码头及巴士](https://www.otf.jp/terminal/newtokushima/)
- 静态正文和首页卡片标注原创接驳示意 PNG，OG/Twitter 也使用该图。旧照片保留在仓库供历史追溯，候选 HTML 和分享图已无引用。图形不表达实际地理比例。

## 代码与回归

- `src/types/tram.ts`、`src/data/trams.ts`、`src/utils/tramHelper.ts` 区分 `transport_guide` 和列车。指南使用换乘区块和来源链接，排除在列车集合、预约徽标、单一运营者和开业年份之外。沿用原始路由清单与构建产物路径。
- `src/router/index.ts` 使用统一条目读取 SEO 文案。三份 locale 为德岛提供四段正文。详情复用 Hero 和导航，新增 `src/components/TransportGuideDetails.vue`。详情没有列车型字段或结构化数据；首页 FAQ 沿用原实现。
- `src/pages/HomePage.vue` 提供分开的交通指南分组和筛选，支持站名、码头名、标题、地点或摘要搜索。德岛不进入列车精选、相近列车推荐和「须预约」筛选。指南卡片普通导航，保留页面浏览逻辑。GA4、隐私与 Cloudflare 路由代码保持原样。
- `public/images/trams/tokushima-transport-illustration.png` 为本项目新制示意图。`src/utils/__tests__/transportGuide.spec.ts` 核对三语、两处码头及列车集合边界。
- 类型检查和正式构建通过。Vitest **10 文件、39 项通过**，含三项指南用例。Vite 仅提示既有 Browserslist 数据偏旧。生产 JS 主包从 393.55 kB 增至 402.63 kB，gzip 从 136.21 kB 增至 139.01 kB。
- 对照松本生产基准构建，共 **162 个有效页面及 404、159 条 Sitemap**。Sitemap、robots.txt、Functions 路由与重定向配置逐字节一致。除德岛三页和三语首页外，余 157 份 HTML（含 404）排除构建资产指纹后完全一致。包含樱岛、松本及首批五组三语页面。
- 本地 HTTP 静态验收覆盖三语 200、唯一 H1、自指 canonical、四条 hreflang、索引指令、真实正文、首页入口、示意图和官方链接。Chrome 在 1365×900 与 390×844 通过三语站内搜索、指南／路面电车筛选、地区和预约过滤、卡片图、内部导航、语言切换。未见横向溢出、hydration 或运行异常。非正式源预置同意后未见 GA4 请求。

原 GSC 基线仍为 2026-09-05 至 2026-12-03 PT 的冻结记录。等实际获批上线后，按独立 D+14／28／56 与等长上线前窗口复查抓取及查询构成。首批五组原观察窗口保持原样。樱岛留待德岛验收后另行批准实施。 [交通指南方案](PHASE_6_TRANSPORT_GUIDES_PLAN.md)
