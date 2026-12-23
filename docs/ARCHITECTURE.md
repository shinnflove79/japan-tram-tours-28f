# 技术架构

站点使用 Vue 3 Composition API、TypeScript 和 Vue Router history 模式。Vite 构建客户端 SPA，脚本为各语言 URL 生成完整三语预渲染 HTML，客户端接续水合，Cloudflare Pages 提供静态托管及请求入口处理。使用 npm 和 [package-lock.json](../package-lock.json) 固定依赖。基准锁定 Vue `3.5.18`、Vue Router `4.6.4`、Vue I18n `9.14.5`、Vite `7.0.6`、TypeScript `5.8.3`、Tailwind CSS `3.4.17`，样式经 PostCSS 和 Autoprefixer 处理。

| 位置 | 职责 |
| --- | --- |
| `src/main.ts`、`src/App.vue` | 注册路由和 i18n，等待首个路由就绪后水合或挂载应用，提供页头页脚。 |
| `src/router/`、`src/utils/localeRouting.ts` | 页面路由、语言路径、历史入口规范化和导航钩子。 |
| `src/pages/`、`src/components/`、`src/assets/` | 页面、可复用组件及全局样式。组件沿用 `<script setup lang="ts">` 和 Tailwind 工具类。 |
| `src/data/`、`src/types/`、`src/utils/tramHelper.ts` | 列车、文章及运行时数据组装。 |
| `src/i18n/`、`src/locales/` | Vue I18n 初始化、三语消息文件和英语回退。 |
| `src/seo/` | 构建与 SPA 共用元数据定义，成功导航时同步更新运行时 head。 |
| `public/`、`scripts/` | 图片、站点配置、SEO 文件和构建脚本。 |
| `functions/`、`dist/` | 仓库根目录 Pages Function 与构建输出。`dist/` 为可重新生成的产物。 |

## 内容与多语言

- 铁路与交通指南共用稳定 ID，现有 45 个目录条目由 [trams.ts](../src/data/trams.ts) 和三语内容数据提供地区、年份、图片、运营方及来源；类别、预约类型及预约网址可由映射补充。由 [tramHelper.ts](../src/utils/tramHelper.ts) 连接各语言消息，生成 [Tram](../src/types/tram.ts) 对象，包含名称、日文名、地点、描述、路线、营业时间、亮点、历史等展示字段。
- [insights.ts](../src/data/insights.ts) 维护 6 篇文章，每篇有稳定 `slug`、`publishedAt` 和三语正文。旅行指南聚合页使用 `/insights`，精选来自同一份文章配置。
- 旅游攻略聚合页使用 `/travel-guides`，[railTripRoute.mjs](../src/data/railTripRoute.mjs) 维护箱根、江之电、嵯峨野的稳定文章 URL、轻量三语摘要及铁路关联，完整正文按行程路由加载。三语共享路线、时间及费用事实；嵯峨野日期判断使用 `Asia/Tokyo`，计划开运和试算与实际运营分开。部分页面文案使用组件内三语字典。
- 日本文化由 [cultureRoutes.mjs](../src/data/cultureRoutes.mjs) 统一维护已发布的逻辑路径、层级及三语元数据，供路由、Sitemap 和预渲染共用。首批为 `/culture`、`/culture/railway`、`/culture/railway/steam-railway-preservation`，正文在文化路由按需加载。专题使用 Article，首页和主题使用 CollectionPage，三者均使用 BreadcrumbList，并生成同语回链。
- 文化正文、语义分组摘要和图片信息分别维护于 [cultureContent.ts](../src/data/cultureContent.ts)、[culturePresentation.ts](../src/data/culturePresentation.ts) 及 [culturePhotos.ts](../src/data/culturePhotos.ts)。事实记录来源及核查日期，历史运营和最新安排分别说明。图片复用响应式 WebP、Alt、图注、署名及许可链接，新衍生图记录作者、原件、裁切与转换说明。
- 语言代码为 `en`、`zh-TW`、`ja`。英语无前缀，繁中 `/zh-tw`，日语 `/ja`；繁中 SEO 标签用 `zh-Hant`。`localStorage` 记录语言偏好，挂载后语言由 URL 同步。切换语言仍指向同一列车、文章或页面。完整 URL 约束见 [SEO.md](SEO.md)。

## 首页、目录与图片

- 三语 `/railways` 汇集 45 个铁路或交通指南条目，搜索及筛选集中在目录。详情保留 `/tram/:id`；旧 `#route-explorer` 与 `#rail-directory` 在首页保留同语目录入口。
- [coreNavigation.ts](../src/data/coreNavigation.ts) 保存三个板块的目录地址和精选锚点。首页按特色铁路、旅游攻略、旅行指南显示 7／3／3 项；Header、Footer 增设日本文化入口，Header 自 1280px 起显示桌面导航。Hero 继续只链接已有三个首页精选区。FAQ 保留独立锚点。
- 六篇旅行指南在目录及对应文章中复用封面，其中三张同时用于首页精选。统一使用响应式 WebP、16:9 卡片、明确尺寸与合理懒加载，三语共享资源并使用本地化 Alt、图注和署名。保津峡 Hero 使用独立桌面及移动 WebP，按断点预加载。许可及历史照片说明见 [图片规范](PHASE_7_IMAGE_PLAN.md)。
- 普通外链复用 [ExternalLink.vue](../src/components/ExternalLink.vue)，保留原生链接、本地化提示、`noopener noreferrer` 与许可证 `license` 标记。内部及特殊链接沿用各自语义。

## 生成与请求链路

1. `prebuild` 运行 [generate-seo.mjs](../scripts/generate-seo.mjs)，从列车 ID、文章 slug 和基础页面生成 `public/sitemap.xml` 与 `public/robots.txt`。
2. `build` 并行执行类型检查和 Vite 打包，静态资源进入 `dist/`。
3. `postbuild` 运行 [prerender-pages.mjs](../scripts/prerender-pages.mjs)，以 Vite SSR 预渲染正文与内链，生成三语 metadata。每语 9 个既有固定页面、45 个铁路或交通指南详情、6 个旅行指南文章、3 个旅游攻略文章及 3 个文化页面，共 198 页。正式 Sitemap 192 条，`/gallery` 与 `/image-credits` 三语共 6 页 noindex。固定预览有 HTTP 和 HTML 双重 noindex，并保持 GA4 隔离；正式域按用户同意加载统计。首页 `/` 对应 `dist/index.html`，`/zh-tw/tram/enoden` 对应 `dist/zh-tw/tram/enoden.html`。
4. [Pages Function](../functions/%5B%5Bpath%5D%5D.js) 处理可识别的旧入口，将其余请求交给 Pages 静态路由。Pages 匹配无扩展名的路径与相应 `.html`，未匹配目标返回构建生成的顶层 `404.html`。该错误页独立于 198 个规范页面。生产后台配置及发布方式见 [RELEASE.md](RELEASE.md)。

新增内容时，保持稳定 ID/slug，核对三语内容映射、图片路径及生成结果。公开 URL 的新增与变更按 [SEO.md](SEO.md) 和阶段范围审批。

## Pages Function 的职责和调用范围

`functions/[[path]].js` 在优化前生产提交中已存在。当前架构由 Pages 原生服务无扩展名规范 URL 和静态资源，并用顶层 `404.html` 返回未知路径、无效列车 ID 和文章 slug 的真实 `404`。保留 Function 主要用于旧 `?lang=` 的服务端 `301`、大小写语言前缀和历史路径规范化，保留无关活动参数。

| 方案 | 覆盖范围 | 成本与维护 |
| --- | --- | --- |
| 纯静态 HTML、`404.html`、Pages 路由和 `_redirects` | 可覆盖规范页、静态文件、未知路径、常见尾斜杠、`.html` 和路径级 `/en` 重定向。`_redirects` 无法基于查询参数匹配，不能完整兼容 `?lang=` 服务端重定向和组合旧入口。 | Pages 静态请求免费且不限量，也无应用 Function 调用。完全替代历史语义需由负责人确认迁移；可另行评估域名层规则，涉及后台变更。 |
| 现有 Function 加路径排除（当前方案） | 保留旧入口语义。正常 HTML 请求仍进入 Function，因为同一路径也会接收旧 `?lang=`，而路由清单只匹配路径。Function 尽快交给静态资产，未接入数据库或外部服务。 | 图片及其他排除项直接由静态服务处理。覆盖的请求计入 Functions/Workers 用量，包括最后由静态资产响应的正常 HTML。 |

[public/_routes.json](../public/_routes.json) 随 Vite 复制为 `dist/_routes.json`。清单使用 `/*`，排除 `/assets/*`（现有 CSS/JS）、`/images/*`、`/favicon.ico`、`/robots.txt`、`/sitemap.xml` 和 `/CNAME`；排除优先。若无自定义清单，Pages/Wrangler 可在构建部署时按 Functions 自动生成路由，当前 catch-all 会覆盖普通静态请求。新建资源目录时应检查是否也应绕过。Function 无额外网络请求，部署后的实际延迟、调用量和费用仍取决于流量及账户方案。Cloudflare 文档列出免费计划的 Functions 与其他 Workers 合计每日 100,000 次请求；本项目账户方案和用量未经核查。 [Pages 路由](https://developers.cloudflare.com/pages/functions/routing/) · [Pages Functions 计费](https://developers.cloudflare.com/pages/functions/pricing/)
