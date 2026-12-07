# 技术架构

站点使用 Vue 3 Composition API、TypeScript 和 Vue Router history 模式。Vite 构建客户端 SPA，脚本为各语言 URL 生成静态 HTML 壳，Cloudflare Pages 提供静态托管及请求入口处理。使用 npm 和 [package-lock.json](../package-lock.json) 固定依赖。基准锁定 Vue `3.5.18`、Vue Router `4.6.4`、Vue I18n `9.14.5`、Vite `7.0.6`、TypeScript `5.8.3`、Tailwind CSS `3.4.17`，样式经 PostCSS 和 Autoprefixer 处理。

| 位置 | 职责 |
| --- | --- |
| `src/main.ts`、`src/App.vue` | 注册路由和 i18n，等待首个路由就绪后挂载应用，提供页头页脚。 |
| `src/router/`、`src/utils/localeRouting.ts` | 页面路由、语言路径、历史入口规范化和导航钩子。 |
| `src/pages/`、`src/components/`、`src/assets/` | 页面、可复用组件及全局样式。组件沿用 `<script setup lang="ts">` 和 Tailwind 工具类。 |
| `src/data/`、`src/types/`、`src/utils/tramHelper.ts` | 列车、文章及运行时数据组装。 |
| `src/i18n/`、`src/locales/` | Vue I18n 初始化、三语消息文件和英语回退。 |
| `src/seo/` | 构建与 SPA 共用元数据定义，成功导航时同步更新运行时 head。 |
| `public/`、`scripts/` | 图片、站点配置、SEO 文件和构建脚本。 |
| `functions/`、`dist/` | 仓库根目录 Pages Function 与构建输出。`dist/` 为可重新生成的产物。 |

## 内容与多语言

- [trams.ts](../src/data/trams.ts) 维护 42 条稳定 ID、地区、年份、图像路径、运营方及来源链接；类别、预约类型及预约网址可由映射补充。由 [tramHelper.ts](../src/utils/tramHelper.ts) 连接各语言消息，生成 [Tram](../src/types/tram.ts) 对象，包含名称、日文名、地点、描述、路线、营业时间、亮点、历史等展示字段。
- [insights.ts](../src/data/insights.ts) 维护 6 篇文章，每篇有稳定 `slug`、`publishedAt` 和三语正文。部分页面文案使用组件内三语字典。
- 语言代码为 `en`、`zh-TW`、`ja`。英语无前缀，繁中 `/zh-tw`，日语 `/ja`；繁中 SEO 标签用 `zh-Hant`。`localStorage` 记录语言偏好，挂载后语言由 URL 同步。切换语言仍指向同一列车、文章或页面。完整 URL 约束见 [SEO.md](SEO.md)。

## 生成与请求链路

1. `prebuild` 运行 [generate-seo.mjs](../scripts/generate-seo.mjs)，从列车 ID、文章 slug 和基础页面生成 `public/sitemap.xml` 与 `public/robots.txt`。
2. `build` 并行执行类型检查和 Vite 打包，静态资源进入 `dist/`。
3. `postbuild` 运行 [prerender-pages.mjs](../scripts/prerender-pages.mjs)，基于打包模板为每种语言写入 head。每种语言有 5 个固定页面、42 个列车详情、6 个文章详情。共 53 × 3 = 159 份 HTML。根页为 `dist/index.html`，例如 `/zh-tw/tram/enoden` 对应 `dist/zh-tw/tram/enoden.html`。页面正文及内部链接由浏览器挂载 SPA 后生成。
4. [Pages Function](../functions/%5B%5Bpath%5D%5D.js) 处理可识别的旧入口，将其余请求交给 Pages 静态路由。Pages 匹配无扩展名的路径与相应 `.html`，未匹配目标返回构建生成的顶层 `404.html`。该错误页属于 159 份规范 HTML 之外的产物。生产后台配置及发布方式见 [RELEASE.md](RELEASE.md)。

新增内容时，保持稳定 ID/slug，核对三语内容映射、图片路径及生成结果。公开 URL 的新增与变更按 [SEO.md](SEO.md) 和阶段范围审批。

## Pages Function 的职责和调用范围

`functions/[[path]].js` 在优化前生产提交中已存在。当前候选让 Pages 原生服务无扩展名规范 URL 和静态资源，并用顶层 `404.html` 返回未知路径、无效列车 ID 和文章 slug 的真实 `404`。保留 Function 主要用于旧 `?lang=` 的服务端 `301`、大小写语言前缀和历史路径规范化，保留无关活动参数。

| 方案 | 覆盖范围 | 成本与维护 |
| --- | --- | --- |
| 纯静态 HTML、`404.html`、Pages 路由和 `_redirects` | 可覆盖规范页、静态文件、未知路径、常见尾斜杠、`.html` 和路径级 `/en` 重定向。`_redirects` 无法基于查询参数匹配，不能完整兼容 `?lang=` 服务端重定向和组合旧入口。 | Pages 静态请求免费且不限量，也无应用 Function 调用。完全替代历史语义需由负责人确认迁移；可另行评估域名层规则，涉及后台变更。 |
| 现有 Function 加路径排除（本轮候选） | 保留旧入口语义。正常 HTML 请求仍进入 Function，因为同一路径也会接收旧 `?lang=`，而路由清单只匹配路径。Function 尽快交给静态资产，未接入数据库或外部服务。 | 图片及其他排除项直接由静态服务处理。覆盖的请求计入 Functions/Workers 用量，包括最后由静态资产响应的正常 HTML。 |

[public/_routes.json](../public/_routes.json) 随 Vite 复制为 `dist/_routes.json`。清单使用 `/*`，排除 `/assets/*`（现有 CSS/JS）、`/images/*`、`/favicon.ico`、`/robots.txt`、`/sitemap.xml` 和 `/CNAME`；排除优先。若无自定义清单，Pages/Wrangler 可在构建部署时按 Functions 自动生成路由，当前 catch-all 会覆盖普通静态请求。新建资源目录时应检查是否也应绕过。Function 无额外网络请求，部署后的实际延迟、调用量和费用仍取决于流量及账户方案。Cloudflare 文档列出免费计划的 Functions 与其他 Workers 合计每日 100,000 次请求；本项目账户方案和用量未经核查。 [Pages 路由](https://developers.cloudflare.com/pages/functions/routing/) · [Pages Functions 计费](https://developers.cloudflare.com/pages/functions/pricing/)
