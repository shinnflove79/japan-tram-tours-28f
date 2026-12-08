# Japan Lux Train 静态 HTML 技术可行性评估

**评估日期为 2026-12-08（日本时间）**。以生产提交 `09e539db0af3c69ef907ed1bc93d080030a79882` 及其正式响应为基准。建议在生产继续运行现有架构的同时，获批后先为 **方案 B（Vue 构建期静态正文 + hydration）**做隔离验证。该方案能复用现有页面组件、样式、路由、三语数据和埋点。方案 A 可承接独立修复，但现状无法交付原始完整正文。方案 C 适合有独立理由采用内容优先及按交互加载的架构时另行评估。

本次只审阅源码、既存发布产物和公开 HTTP 响应。未新建原型或运行构建，未验证候选的实际 hydration、性能或 Cloudflare 行为。八项发现均按证据重新定性。 [现有架构](ARCHITECTURE.md) · [生产版本与回滚](RELEASE.md)

## 生产基准

- 公开 Sitemap 有 **159 个唯一规范 URL，53 组三语对应**。每语种 1 个首页、42 个列车详情、1 个文章索引、6 个文章详情、关于、图库及免责声明。逐页读取原始响应，**159 页均返回 200，159 页 canonical 均与 Sitemap 地址一致，159 页 `#app` 均为空，正文查询为 0 个 H1、0 个带 `href` 的链接**。`404.html` 是规范页面集合以外的产物。 [正式 Sitemap](https://japanluxtrain.com/sitemap.xml) · [预渲染脚本](../scripts/prerender-pages.mjs)
- 159 个页面都指向同一个客户端脚本 `index-CAqdOwZP.js`。既存生产条件构建记录为 **324,861 字节，Vite 报告 gzip 约 111.24 kB**。此处使用打包文件体积，实际传输、缓存命中和执行时间需独立测量。锁文件为 Vue 3.5.18、Vue Router 4.6.4、Vue I18n 9.14.5、Vite 7.0.6；Vue 依赖树已带同版本 `@vue/server-renderer`。 [锁文件](../package-lock.json) · [客户端入口](../src/main.ts)
- 在正式域，`/ja/about/` 和 `/JA/about` 均以 308 进入 `/ja/about`。`/en/about?utm_source=test` 以 301 去英文规范路径并保留 `utm_source`；`/ja/about?lang=zh-tw&utm_source=test` 以 301 去 `/zh-tw/about?utm_source=test`。`.html?lang=` 样本先改写语言路径，后续扩展名归一仍需记入回归矩阵。抽样未知列车及 `/404` 返回 404。固定 Pages 构建域的 Gallery 响应携带 HTTP `noindex`，正式 Gallery 不携带。 [边缘函数](../functions/%5B%5Bpath%5D%5D.js) · [第四阶段路径测试](TESTING.md)

## 八项发现复核

优先级按当前目标排序。**P1** 为近期需要决策或支撑静态正文的工作，**P2** 为可独立改进项，**P3** 为需要成本证据才推进的边缘优化。成本是单人粗估，包含实现和本地回归，预览、审批、运营核对和第三方等待另计。各项有重叠，不按行相加。

| 发现 | 核验与影响 | 优先级、成本与依赖 |
| --- | --- | --- |
| 1. 正常页只生成 Head | **确认。** `prerender-pages.mjs` 为正常页写元数据和首页 Hero 预加载，沿用空 `#app`。`main.ts` 等路由就绪后用 `createApp` 挂载。Google 可以渲染 JavaScript，当前证据只证明原始正文和链接缺失，GSC 实际渲染及索引影响仍需样本。 [源码](../scripts/prerender-pages.mjs:122) · [Google JS SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) | **P1，高。** B 方案样本验证约 3–5 人日，扩至 159 页另约 5–10 人日。依赖路由和 i18n 实例隔离、响应式首屏及无脚本链接验收。 |
| 2. 路由和三语资源静态导入 | **确认。** 八个页面组件（含 404）由 Router 静态导入；i18n、列车翻译和 SEO 模块均直接引用字典，文章内容也由共享模块加载。只将路由组件改为异步导入，未必能从入口移除被其他路径引用的字典和数据。 [路由](../src/router/index.ts:8) · [i18n](../src/i18n/index.ts:1) · [列车翻译](../src/utils/tramHelper.ts:1) | **P2，中。** 路由级分包约 1–3 人日，三语和公共、路由内容的拆分约 3–6 人日。先审计构建产物的依赖边，再测首访、语言切换和导航等待。将其作为 SSG 后独立改动有利于归因。 |
| 3. 列车数据分散及柯南专用逻辑 | **确认分散，术语需校正。** 稳定 ID、基础记录和预约映射在 `trams.ts`，展示数据在三语 JSON，通过 `tramHelper.ts` 的 ID 映射组装。SEO 脚本分别以文本扫描、字面量提取和求值读取数据。柯南试点增加共享详情、卡片的 ID 条件和 SEO 按路径覆盖；代码中没有单独的柯南页面组件。 [基础数据](../src/data/trams.ts) · [详情条件](../src/pages/TramDetailsPage.vue:165) · [元数据覆盖](../src/seo/pageMetadata.mjs:105) | **P1/P2。** 统一构建期的可导入路由清单约 1–2 人日，可计入 B；把已有扩充字段收敛成可选的展示/SEO 覆盖约 2–4 人日，待证实迁移需要再做。先保留柯南现有标题、预约和示意文案。 |
| 4. `relatedTrams` 取前两项 | **确认。** 当前过滤自身后按基础数据顺序取两条，通常显示箱根登山铁路和嵐山观光列车；无相关性排序。相关指南使用另外一组类别映射。 [排序代码](../src/pages/TramDetailsPage.vue:190) · [基础顺序](../src/data/trams.ts:166) | **P2，低至中，约 1–3 人日。** 先由编辑定义同线路、地区、类别和人工优先链接，固定同分排序并提供回退；验证每语种目标存在、无自链和稳定渲染。会改动可见推荐及内链，另行审批。 |
| 5. Sitemap 每次构建刷新全部 `lastmod` | **确认。** 脚本将一份 `new Date().toISOString()` 用于所有页面，正式 Sitemap 的 159 项同为 `2026-12-07T07:11:24.207Z`。时间反映构建，无从体现每页实际内容更新。 [生成脚本](../scripts/generate-seo.mjs:36) · [Google lastmod 指南](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) | **P1，低。** 先省略无可信日期项约 0.5–1 人日，保持 URL 与替代项。若维护逐页或语种核验过的日期约 1–3 人日及编辑流程；文章 `publishedAt` 不能自动代表后来修改。 |
| 6. Gallery 占位仍可索引 | **确认可索引设置，实际收录待验。** 三语均用占位组件，有 Coming Soon 及指回同页的 CTA。正式三页为 200、`index, follow`，在 Sitemap 内；固定部署域的 `noindex` 不代表正式域。 [占位组件](../src/pages/PlaceholderPage.vue) · [正式图库](https://japanluxtrain.com/gallery) | **P2，低，约 0.5–1.5 人日。** 先检查 GSC 收录和流量，申请独立策略审批。若批准 `noindex, follow`，静态 head 和 SPA 必须共用规则，保留三个 200 URL，允许抓取以识别 `noindex`。若同时从 Sitemap 移除，条目将从 159 变为 156，应单独批准。 [Google noindex 文档](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| 7. GA4 隐私告知和用户同意 | **确认仓库可见缺口。** 正式源在 HTML 初始化 Google tag，`send_page_view: false` 控制自动浏览事件，未见本站隐私告知页、同意界面或 Consent Mode。免责声明仅涉及外站责任。后台保留、广告功能、额外注入及实际适用范围待负责人核实。 [HTML 初始化](../index.html:12) · [统计规范](ANALYTICS.md) · [Google Analytics 条款第 7 节](https://marketingplatform.google.com/about/analytics/terms/us/) | **P1，先确认政策。** 负责人核对条款、经营主体、受众地区、数据流和保留期；技术与三语文档估约 2–5 人日，法律或运营审核另计。若要求同意前无采集请求，评估先阻止标签及应用事件、拒绝与撤回持久化的方式。Consent Mode 高级模式可发送无 Cookie 信号，选择两种模式需明确。与架构发布分开记录统计口径切点。 [Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode) |
| 8. 普通 HTML 仍经过 Pages Function | **确认配置与代码路径。** `/*` 进入 catch-all，仅排除 `/assets/*`、`/images/*`、favicon、robots、Sitemap、CNAME。规范 HTML 最终由 `context.next()` 交给静态资产；未知路径使用原生 404，而 `/404` 的 200/304 例外由函数校正。生产重定向样本与代码一致。公开响应不足以证明每次实际 CPU、调用量或费用。 [路由清单](../public/_routes.json) · [函数](../functions/%5B%5Bpath%5D%5D.js:43) | **P3，先量再改。** 核对调用量、计划与 `?lang=` 占比约 0.5–1 人日加后台权限；若要缩减覆盖，重现全部路径和边缘配置预计 2–5 人日。静态正文与去除 Function 可以独立审批。 [Pages 路由与计费](https://developers.cloudflare.com/pages/functions/routing/) · [定价](https://developers.cloudflare.com/pages/functions/pricing/) |

## A、B、C 对比

| 维度 | A · 现 Vue SPA | B · Vue 构建期生成正文 + hydration | C · Astro + Vue |
| --- | --- | --- | --- |
| 代码与设计复用 | 全量复用，最小维护负担。 | 最大程度复用现有 `.vue` 模板、Tailwind、Router 和 i18n。增加构建期入口、实例工厂及共享路由清单。 | 复用资料、样式、纯展示 Vue 组件。RouterLink、Vue I18n 插件、共享 App 外壳以及跨页面状态接法需要适配。若将整个 Vue 应用当一个大岛，代码复用较高，按需加载收益也有限。 |
| 开发与维护 | 单客户端构建，独立修复较快，继续维护静态 head 与客户端输出。 | 两个编译入口、同一业务模板。维护成本主要来自浏览器 API 边界、无脚本快照和 hydration 回归。 | Astro 文件路由、`getStaticPaths()`、布局、资源与 SEO 所有权重定；交互岛需要声明何时加载并约定 locale/props。长期维护成本与实际能拆出多少独立交互有关。 |
| SEO | 原始元数据完整，正文与发现内链依赖 Google 渲染。 | 所有请求拿到与现站一致的可读正文、链接、元数据。对不执行脚本的抓取器有直接收益，实际索引和排名变化另看 GSC。 | 静态页面同样交付正文和链接。`client:only` 会省略对应岛的预渲染，正文和主要链接不可移到这种岛。相同 HTML 下两种生成器没有可保证的排名差异。 |
| 性能 | 当前入口较集中。按路由拆包有改善空间，首屏仍等待应用生成正文。 | 原始 HTML 可在 JS 前显示，文件体积会扩大。全根 hydration 仍要加载、执行现有入口，收益需看 LCP、CLS、TBT 和交互就绪时间；分包另测。 | 非交互区可少发客户端 JS，保留按需 hydration 的空间；初期如果大量 `client:load`，收益可能与 B 相近。图片、字体和 HTML 仍决定部分性能。 |
| 多语言与导航 | 既有三语路径、SPA、返回、前进和 GA4 已验收。 | 首屏以 URL 建立每页 i18n，浏览器续用原 Vue Router。可原样保留历史导航和手动 `page_view` 责任。 | 需要复刻英语无前缀、日语 `/ja`、繁中 `/zh-tw` 与 `zh-Hant`、`x-default`。若采用普通文档导航，要重验滚动、语言切换和 GA4；启用 Astro 客户端导航也要重新验收事件和历史状态。 |
| Cloudflare Pages | 现有 `dist`、`_routes.json`、Function、回滚流程。 | 仍交付相同文件路径与 `dist`，Node 渲染只发生在构建。`/ja` 继续对应 `ja.html`，无需部署 SSR 服务。 | 静态产物仍可评估由现有 Pages 上传 `dist`。版本、Vue/Node 兼容与构建设置需要验证。考虑 `build.format: 'file'`、`trailingSlash: 'never'`、以规范路径生成 canonical，验证 `/_astro/*` 静态资源排除及现有 Function。Cloudflare 新项目指南目前转向 Workers，若需要适配器或平台迁移须另立审批。 |
| 成本与发布风险 | 维持现状为低，修改拆包后需回归语言切换、首次访问和缓存。完整静态正文超出现方案定义。 | 样本与全站预计共 **8–15 人日**，风险集中在首屏同构、导航与部署。可先做构建选项和样本，仅获批后发布。 | 初估 **15–30 人日**，取决于路由替换、交互拆分、SEO 输出及统计等价的深度。159 个地址、文件格式、软导航、资源和共享状态同时迁移，回归面最大。 |

比较基于当前项目与官方能力。性能收益、实际构建耗时和迁移人日尚未经原型验证。 [Vue SSR/SSG 指南](https://vuejs.org/guide/scaling-up/ssr.html) · [Vite SSR 指南](https://vite.dev/guide/ssr.html) · [Astro Vue 集成](https://docs.astro.build/en/guides/integrations-guide/vue/) · [Astro hydration 指令](https://docs.astro.build/en/reference/directives-reference/) · [Astro 输出格式](https://docs.astro.build/en/reference/configuration-reference/#buildformat) · [Cloudflare Pages 构建配置](https://developers.cloudflare.com/pages/configuration/build-configuration/) · [Cloudflare Astro 指引](https://developers.cloudflare.com/pages/framework-guides/deploy-an-astro-site/)

## 方案 B 的最小可行实现

1. **一个规范页面清单。** 在构建期正常导入现有列车、文章和语言规则，列出每页的 kind、基准路径、locale、规范 URL 和输出文件，由正文与 Sitemap 共用。保留现有 53×3 顺序和精确地址，根路径输出 `index.html`，其余输出同路径 `.html`。用基准快照逐项比对，生成过程中若缺词、缺 slug、重复路径或不达 159 页即失败。先移除构建脚本对源码文本形状的依赖，保留原有词条、字段和数据模型。
2. **同一 Vue 页面生成 HTML。** Vite 构建客户端入口及独立的 SSG 入口。用现有 `App.vue`、路由组件与 `renderToString`，为每页创建独立的 `createSSRApp`、`createMemoryHistory` Router 及 i18n 实例，显式推进目标路径并等待就绪。以 URL 确定语言，保留现 `getPageMetadata` 为标题、图片、canonical、`hreflang` 的来源。将渲染的完整正文注入打包 HTML 的 `#app`，保留四条语言替代、生产/预览 robots 与首页 Hero 预加载。公开目录只放最终静态文件和客户端资源，服务器编译入口不发布。 [Vue 渲染 API](https://vuejs.org/api/ssr.html) · [Vue Router memory history](https://router.vuejs.org/guide/essentials/history-mode.html#memory-mode)
3. **首屏 hydration，后续仍为 SPA。** 客户端通过 `createSSRApp` 接管既有 DOM，沿用 `createWebHistory`。首个页面的 locale 与初始选择状态必须与构建期相同，`localStorage` 的读取和写入、`document.head`、滚动及 GA4 留在浏览器入口或生命周期，构建入口不注册这些副作用。先使用一次根节点 hydration 保持所有原交互；岛式拆分及 JS/字典拆包无需纳入最小发布。
4. **优先保证响应式和链接。** 首页当前通过 `isMobile` 和 mounted 时的 `window.innerWidth` 改变精选数量（桌面最多 6，移动 3）、相关文章（桌面全量，移动 2）和地区目录展开。构建期不知道设备宽度。样本应测试以确定性 DOM 及现有断点做首屏显示，验证移动在 CSS 应用后即与原站一致，hydration 不产生布局跳动及多余图片下载。内容导航由现有真实 `<a href>` 输出；语言菜单仍按现有交互验收。若需要无脚本可切换语言，可评估复用已有链接的无脚本回退，任何新增可见 UI 另行审批。现有首页 JSON-LD 由 `watchEffect` 写入 Head，若要同时静态输出，应复用同一数据并确保接管后仅一份、跨页清除，保持现有 FAQ 内容。
5. **首轮保持边缘、索引和统计契约。** 保持 `_routes.json`、Function、`404.html`、现有 GA4 手动跟踪和此前批准的统计配置。无脚本验证覆盖页头页脚、详情正文、条目链接、官方外链、文章内容和既有 Gallery 占位内容。要求静态可读及原有链接可跟随，筛选、折叠菜单等交互继续在 Vue 接管后运行。复用 Vue 模板在构建期生成合法 HTML，使首屏与接管后的结构来自同一份模板。

样本建议用 **三语首页、三语柯南详情、三语文章详情**共九页。首页覆盖断点、Hero、图片与筛选，柯南覆盖专用数据及 SEO，文章覆盖较长正文和相关链接。构建工厂按页新建 Router/i18n，交错渲染英语、日语、繁中并复查首个 URL，避免跨页语言泄漏。样本完成后再覆盖关于、图库、免责声明、文章索引与全部 159 页。候选需要证据通过再启用，生产回滚用现有 Pages 固定部署。 [生产发布与回滚](RELEASE.md)

## 边缘调用能否进一步减少

仅为返回静态正文，Pages 原生即可提供 `path.html` 的去扩展名地址，以及由顶层 `404.html` 确定未命中状态。当前 Function 还负责 `?lang=` 条件、保留无关参数、`/en`、重复和尾斜杠、大小写前缀以及直接 `/404` 特例。`_redirects` 能做常见路径重定向，不能按查询参数匹配；`_routes.json` 排除按路径匹配，排除 `/ja/about` 会同时排除其 `?lang=` 入口。不能靠逐页排除保留相同行为，且清单有 100 条规则的合计上限，单列 159 个地址也不可行。 [Pages 原生路由](https://developers.cloudflare.com/pages/configuration/serving-pages/) · [重定向限制](https://developers.cloudflare.com/pages/configuration/redirects/) · [调用路由限制](https://developers.cloudflare.com/pages/functions/routing/)

如后续确有用量或延迟需要，先记录正常 HTML 和旧入口的请求量、参数类型、Functions 调用/CPU 与账户方式。再评估经审批的域级查询参数重定向能否完整保留语言、非 `lang` query、状态码及优先级。单独验证 HTTP/www、`.html`、大小写、重复斜杠、GET/HEAD、预览域和 `/404`。若域级规则不能覆盖某种历史入口，可保留现有 Function 或另行审批兼容期策略。客户端路由纠正只能处理 JS 已执行的访问，无法交付预期的服务端 301。 [Cloudflare Functions 定价](https://developers.cloudflare.com/pages/functions/pricing/)

## 建议路线及验收门槛

| 顺序 | 工作与审批节点 | 验收门槛 |
| --- | --- | --- |
| 0 | 保持已发布版本，批准后冻结 159 页 URL、三语原始 head、正文渲染样本与边缘响应；预先单列隐私与 `lastmod` 决策。 | 固定构建、真实生产和现有 GA4 基准可追溯。记录移动 LCP 波动，沿用现有发布和回滚线。 |
| 1 | 批准方案 B 的九页构建期原型，在隔离副本用现有依赖完成。 | 无 JS 时正文、关键链接及图片引用可读，CSS 按桌面和手机保持视觉与内容；启用 JS 后无 hydration 警告或 DOM 重建，功能、导航、URL 和 GA4 队列通过。对至少两个不同顺序的构建验证输出一致。 |
| 2 | 验收样本后扩展全站，申请独立 Pages 预览。 | 原始 HTML 逐页检查 159 个唯一规范 URL、四个 `hreflang`、`x-default`、正文和内链；全量核对状态、Sitemap、robots、OG、404、旧址和静态资源。预览要求 HTTP/HTML `noindex` 及无生产统计。21 项现有单测、类型检查和生产构建全部通过，补充构建产物及 hydration 回归。 |
| 3 | 用同配置做桌面与移动基准对比，逐项审批生产发布。 | 标准比较冷首访和站内导航，记录 LCP、CLS、TBT、JS/HTML/图片传输、首个实际交互及波动范围。至少用三次冷缓存配对；出现可复现回退或视觉变化应停在预览调查。获批后查发布 SHA、正式索引及抽样的 GSC 渲染，保留 `09e539d` 固定部署回滚。 |
| 4 | 以独立批次处理分包、相关内链、Gallery 和 Function 范围。 | 拆包证据需覆盖三语和 SPA 导航；内链和 Gallery 改动需内容/索引审批；Function 缩减需真实边缘及等价重定向证据。只有在 B 无法满足已定义的目标，或有独立的按需交互架构需求时，才启动 C 评估。 |

人工复核仍需要 GSC 的代表页渲染/索引、Cloudflare 计划和调用统计，以及 GA4 隐私与数据处理设置。当前没有候选性能数据或可量化的 SEO 增长结论。下一次授权建议仅批准本地九页原型及其验收，其他修复、任何预览或生产发布分别审批。
