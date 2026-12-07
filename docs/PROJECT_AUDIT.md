# Japan Lux Train 项目现状与技术审计

审计日期为 **2026-12-07（日本时间）**。范围为本地 `main` 的代码、配置及历史，隔离构建产物，公开站点的 HTTP 抽查，以及本机 Chrome 和 jsdom 中的 SPA 复现。Chrome 预览屏蔽了 Google 分析脚本，仅观察站点写入的事件队列。本轮仅新增本报告，未修改业务代码、提交 Git 或部署。

## 1. 结论与优先级

当前生成 **159 个规范 URL**。隔离产物的 Sitemap、HTML canonical、语言替代链接逐条一致。线上抽样的正常页面返回 `200`，常见历史 URL 会跳转。建议优先处理已复现的 GA4 标题错配、重复入队、渲染后 `hreflang` 冲突，以及不存在的 URL 返回 `200`。运营数据提供了排查线索，现有证据无法量化这些问题对流量或历史报表的影响。

| 编号 | 状态 | 优先级 | 发现与影响 |
| --- | --- | --- | --- |
| A1 | 已确认 | P1 | 手动 `page_view` 读取过早，首次加载可带通用标题，SPA 导航可带前页标题。重复点击当前路由也会入队。见第 5 节。 |
| A2 | 待验证 | P1 | GA4 增强型衡量、流配置和实际上报次数仍需后台或 DebugView 核对。1280×1200 流量来源待查。 |
| S1 | 已确认 | P1 | HTML 预置与运行时各写四条 `hreflang`。SPA 切换后会同时保留旧页和当前页的替代地址。见第 3 节。 |
| S2 | 已确认 | P1 | 随机路径、无效列车 ID 和文章 slug 的线上响应均为 `200`，初始 HTML 复用首页头部。存在被 Google 识别为 soft 404 的风险，GSC 归类待核对。 |
| R1 | 已确认／待验证 | P2 | 大写语言前缀样本返回首页 HTML，组合旧址存在两跳。生产域名跳转由哪层生效及 GSC 所列旧址明细仍待确认。 |
| S3 | 已确认 | P2 | 图库占位页进入 Sitemap 可索引集合，CTA 自链。静态元数据和运行时标题、描述存在跨语言差异。Sitemap 的 `lastmod` 每次构建统一刷新。 |
| S4 | 潜在风险 | P2 | 正文和正文内链依赖 JS 渲染。Google 的已抓取 HTML 与渲染覆盖需由 GSC 验证。 |
| U1 | 已确认／待验证 | P2 | 首页一次请求 43 张不同 JPG，筛选控件缺少显式标签，部分页面出现嵌套 `<main>`。真实移动体验与 Core Web Vitals 待测。 |
| L1 | 已确认／待验证 | P2 | 仓库缺少逐图权利记录及本站隐私说明。授权凭证与数据处理实际配置待运营方核对。 |
| D1 | 已确认／待验证 | P2 | 4 个 Footer 单测失败。仓库缺少项目专用发布和回滚手册，生产部署版本与可用回滚目标待核对。 |
| S5 | 已确认 | P3 | 当前无结构化数据。可在索引和内容问题稳定后，再按可见内容评估适用类型。 |

P1 为下一阶段优先处理或验证，P2 为随后安排，P3 为基础稳定后的机会项。本轮抽样未发现主站不可用或规范页面普遍无法访问的 P0 故障。

## 2. 工程、页面与多语言

| 领域 | 实际情况与证据 |
| --- | --- |
| 目录 | `src/pages` 为页面，`src/components` 为共享组件，`src/router` 为路由，`src/i18n`、`src/locales` 为翻译，`src/data`、`src/types`、`src/utils` 为内容和模型。`public` 提供图片和站点静态配置，`scripts` 生成 SEO 产物，`functions` 提供 Cloudflare Pages 边缘路由。 |
| 技术栈 | Vue 3 Composition API、TypeScript、Vue Router history 模式、Vue I18n、Tailwind CSS、PostCSS、Autoprefixer，由 npm 和 Vite 构建。锁定版本为 Vue `3.5.18`、Vue Router `4.6.4`、Vue I18n `9.14.5`、Vite `7.0.6`、Vue 插件 `6.0.1`、Vue DevTools 插件 `7.7.7`、Tailwind `3.4.17`、TypeScript `5.8.3`、vue-tsc `2.2.12`、PostCSS `8.5.6`、Autoprefixer `10.4.21`、ESLint `9.32.0`、Prettier `3.5.3`、Vitest `3.2.4`、Vue Test Utils `2.4.6`、jsdom `26.1.0`。来源为 [package-lock.json](../package-lock.json)。 |
| 构建 | `npm run build` 依次触发 `prebuild` 生成 `public/sitemap.xml`、`public/robots.txt`，主阶段并行运行 `vue-tsc --build` 和 `vite build`，`postbuild` 在 `dist` 写入按语言分开的 HTML。`npm run build-only` 仅执行 Vite。生产落盘为根 `index.html` 和诸如 `zh-tw/tram/enoden.html` 的文件。审计在本机 Node `24.14.0` 上分别验证了类型检查、Vite 与两项 SEO 生成步骤，产物写入临时目录。生产 Node/npm 设置仍待核对。 [package.json](../package.json) · [vite.config.ts](../vite.config.ts) |
| Git | 审计开始时工作树干净，`main` 与本地跟踪引用 `origin/main` 对齐。HEAD 为 `cdcac95`（2026-07-28，`Serve extensionless HTML routes in Pages Function`）。远端为 `shinnflove79/japan-tram-tours-28f`。未 fetch，生产部署 SHA 待后台核对。`7ee914e` 删除了旧 GitHub Pages 发布脚本及 workflow，当前无受 Git 跟踪的 `.github/workflows`。 |
| Cloudflare Pages | 根目录 [Pages Function](../functions/%5B%5Bpath%5D%5D.js) 捕获路径，对入口变体跳转，并通过 `context.env.ASSETS.fetch` 为无扩展名的 GET/HEAD 尝试读取对应 `.html`。另有 [public/_redirects](../public/_redirects)；[public/CNAME](../public/CNAME) 内容为 `example.com`，与当前域名无关，是配置核对项。仓库未见 Wrangler 配置、`_routes.json`、`_headers` 或可确认后台设置的发布流水线。线上站点返回 `Server: cloudflare`，抽样 HTML 引用的本地 JS 产物文件名一致，部署 ID、项目设置、生产/预览分支、域名规则和后台变量仍待核对。 |

### 页面清单

| 类型 | 每语言 | 三语合计 | 路径（英语示例） |
| --- | ---: | ---: | --- |
| 首页 | 1 | 3 | `/` |
| 关于 | 1 | 3 | `/about` |
| 图库占位 | 1 | 3 | `/gallery` |
| 知识文章索引 | 1 | 3 | `/insights` |
| 知识文章 | 6 | 18 | `/insights/:slug` |
| 列车／电车详情 | 42 | 126 | `/tram/:id` |
| 版权及免责声明 | 1 | 3 | `/disclaimer` |
| 合计 | **53** | **159** | 含 3 个图库占位 URL |

- **列车数据**采用共享稳定 ID。[trams.ts](../src/data/trams.ts) 存放 ID、地区、年份、本地图像、运营方、来源链接，以及可由映射补充的类别与预约类型／网址。类别包括豪华、观光、路面电车、主题和特急。42 条记录都有 `sourceUrl` 和存在的本地图片。运行时由 [tramHelper.ts](../src/utils/tramHelper.ts) 根据 ID 到翻译键的映射组装 [Tram](../src/types/tram.ts)，合并名称、日文名、地点、描述、路线、营业时间、亮点与历史。`bookingUrl` 可回退到 `sourceUrl`。文章在 [insights.ts](../src/data/insights.ts) 逐篇保存 `slug`、`publishedAt` 和三语正文结构。
- **语言实现**由英语无前缀、繁中 `/zh-tw`、日语 `/ja` 构成。运行时 locale 分别为 `en`、`zh-TW`、`ja`，繁中 HTML `lang` 和 `hreflang` 使用 `zh-Hant`。Vue I18n 载入三份 JSON 并设英语回退，`localStorage` 保存语言偏好，页面挂载后以路由语言同步显示。正文还有内嵌三语字典、文章数据和少量硬编码英文，如列车卡的 `Location:` 与图库页标题。语言按钮在当前内容上切换路径，保留其他查询参数和锚点，删除旧 `lang` 参数。 [i18n](../src/i18n/index.ts) · [localeRouting](../src/utils/localeRouting.ts) · [LanguageSwitcher](../src/components/LanguageSwitcher.vue)

## 3. SEO 实现与一致性

| 项目 | 实际实现与证据 |
| --- | --- |
| 标题、描述 | [postbuild 脚本](../scripts/prerender-pages.mjs) 给每个语言 URL 生成初始 title/description。首页使用翻译，详情用列车名/描述，文章用标题/摘要，静态页来自内置字典。[App.vue](../src/App.vue) 再更新 `document.title` 和 meta。例子是线上 `/zh-tw/about` 原始 `<title>` 为 `About \| Japan Lux Train`，本地运行后为 `關於 \| Japan Lux Train`，且运行时 About、Insights 索引、Disclaimer 使用英文描述，覆盖初始的本地化描述。跨语言也存在同名列车标题，标题维度天然可能合并多条路径。 |
| Canonical | 正常页面静态与运行时使用 `https://japanluxtrain.com`、语言对应、自引用、无查询/锚点、非根路径无尾斜杠。隔离检查 159/159 的原始 HTML canonical 与 Sitemap `<loc>` 一致。未知路径进入首页 HTML fallback 后，运行时可把 canonical 改为该未知路径，并仍设置 `index, follow`。 |
| `hreflang` | HTML 和 XML 均生成 `en`、`ja`、`zh-Hant`、`x-default`，默认指向英语对应页。对全部 159 条比对，原始 HTML 与 XML 替代项、目标 URL 一致。运行时 [ensureAltLink](../src/App.vue) 只匹配带 `data-managed="hreflang"` 的节点，静态标签无此属性。Chrome 中直接打开 `/zh-tw` 已有 8 条，导航至关于页后英文替代项同时保留 `/` 与 `/about`。 |
| OG / Twitter | 静态和运行时均设置 `og:type=website`、站名、标题、描述、URL、图片，以及 Twitter 大图卡片。列车页用本地图像的绝对 URL，其余通常用首页 Hero。文章也沿用 `website`。社交平台抓取效果与图片版权另行验证。 |
| 结构化数据 | 源码与生成链路未见 JSON-LD、Microdata 或 RDFa。首页可见的 FAQ 为 HTML `details/summary`。后续如评估 `Article` 或 `BreadcrumbList`，应以实际可见内容与适用要求为基础。 |
| robots / Sitemap | 线上 [robots.txt](https://japanluxtrain.com/robots.txt) 为 `200 text/plain`，允许抓取并指定 [sitemap.xml](https://japanluxtrain.com/sitemap.xml)。线上 XML 为 `200 application/xml`，含 159 个 `<loc>`。本地重生后 159 个唯一 URL 与提交版本一致。[生成脚本](../scripts/generate-seo.mjs) 读取列车 ID 和文章 slug，构建时间写入每页 `lastmod`，同时写固定 `changefreq` 与按类型设定的 `priority`。应优先使用可靠的内容更新时间，或省略无法可靠维护的 `lastmod`。 [Google Sitemap 指南](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) |
| 正文与内链 | 所谓预渲染目前只做 HTML head。线上首页、语言首页、关于、文章和列车样本初始 HTML 均只有空 `#app`。正文和可抓取的 `<a href>` 在 SPA 挂载后生成。对 17 个本地渲染页面抽样，站内绝对路径链接去重后覆盖 159 个规范目标，无 Sitemap 外目标。Google 是否成功渲染具体页面，需用 URL 检查核实。 [Google JavaScript SEO 指南](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) |

图库三语路由均渲染 [PlaceholderPage](../src/pages/PlaceholderPage.vue)，显示建设中。其「探索列车」CTA 实际指回当前语言的 `/gallery`，且页面仍在 Sitemap 中。下一阶段应由运营方先确认该入口的用途及索引策略。

## 4. URL、域名与历史跳转

下表为线上 HTTPS/HTTP GET 抽查结果，路径缩写默认采用 `https://japanluxtrain.com`。共请求 25 个 URL 变体，正常路径无重定向。HTTPS 和 `www` 生效机制以生产配置为准。

| 请求 | 实测响应／第一跳 |
| --- | --- |
| `/`、`/ja`、`/zh-tw`、`/about`、`/zh-tw/about`、`/zh-tw/tram/enoden`、`/ja/insights/history-of-japan-streetcars` | `200`，原始 canonical 自引用。 |
| `/about/`、`/ja/` | `308` 至 `/about`、`/ja`。 |
| `/en`、`/en/about/?utm_source=audit` | `301` 至 `/`、`/about?utm_source=audit`。 |
| `/tram/enoden/?lang=zh-TW&utm_source=audit` | `301` 至 `/zh-tw/tram/enoden?utm_source=audit`。 |
| `/about?lang=zh-tw` | `301` 至 `/zh-tw/about`。边缘对语言值兼容大小写，客户端查询解析只接受 `en`、`ja`、`zh-TW` 的精确值。 |
| `/about.html`、`/index.html` | `308` 至 `/about`、`/`。 |
| `https://www.japanluxtrain.com/about/?utm_source=audit` | `301` 至 HTTPS 裸域、保留路径和参数，再由裸域的尾斜杠规则处理。 |
| `http://japanluxtrain.com/about` | `301` 至 HTTPS 同路径。 |
| `http://www.japanluxtrain.com/en/about/` | `301` 至 HTTPS 裸域 `/en/about/`，随后按裸域 `/en` 规则收敛到 `/about`。 |
| `/JA/about` | `200`，初始 HTML 的 canonical 和标题为英语首页。客户端可规范化语言前缀，HTTP 层仍存在缺口。 |
| `/audit-missing-page-20261207`、`/tram/audit-missing-id-20261207`、`/insights/audit-missing-20261207` | 均 `200`，原始 HTML 与英语首页一致。列车及文章组件可以渲染找不到的提示，路由表无通用 404 页面。 |

边缘顺序为有效 `lang` → `/en` → 非根尾斜杠 → 尝试匹配 HTML → 后续处理。浏览器侧路由守卫另有规范化。`public/_redirects` 包含域名级 `301!`、`/en` 和 `/* /index.html 200`。Cloudflare Pages 文档列出的状态码无 `301!`，且域名级跳转、`200` rewrite 不在其支持范围，由 Functions 响应的请求也不会应用该文件规则。因此线上已生效的域名跳转与 SPA fallback 应查后台规则及平台默认处理，不能仅凭该文件归因。 [Cloudflare Pages Redirects](https://developers.cloudflare.com/pages/configuration/redirects/) · [Google 抓取与 soft 404](https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors)

GSC 的 151 个重定向 URL 可能包含正确迁移；建议用导出的完整 URL 按旧语言查询参数、`/en`、尾斜杠、域名和其他历史路径归类。对 13 个 Google 选择其他规范网址的示例，逐一比对用户声明 canonical、Google 选择 canonical、最终 HTTP 状态和渲染后元数据。现有抽样只支持上述样本结论。

## 5. GA4 初始化、事件与运营数据

### 代码和复现

- [index.html](../index.html) 异步加载 Google tag，初始化 `dataLayer` 并对 `G-GVZ3TLJP5R` 设置 `send_page_view: false`。[router.afterEach](../src/router/index.ts) 手动发送 `page_view`，带 `document.title`、`window.location.href` 和 `to.fullPath`。`App.vue` 的 Vue `watch` 更新标题与 meta，两个动作之间没有显式等待。Chrome 实测如下，jsdom 另复现浏览器返回会带离开的页面标题。队列证据验证了前端参数，GA4 后台入库和历史受影响比例仍待查。

| 本地动作 | `page_path` | 写入 `page_title` | 渲染完成标题 |
| --- | --- | --- | --- |
| 繁中首页首访 | `/zh-tw` | `Japan Lux Train \| Discover Scenic Trams in Japan` | 繁中首页标题 |
| 首页进入关于 | `/zh-tw/about` | 繁中首页标题 | `關於 \| Japan Lux Train` |
| 重复点当前「关于」 | `/zh-tw/about` | `關於 \| Japan Lux Train`，额外入队一次 | `關於 \| Japan Lux Train` |
| 关于页切换日语 | `/ja/about` | `關於 \| Japan Lux Train` | `について \| Japan Lux Train` |

- `afterEach` 未使用第三个 `failure` 参数筛掉重复或失败导航。`page_location` 为完整 URL，`page_path` 使用 `fullPath`，可能包含查询和锚点。应核查报表具体维度、过滤和时间范围，标题和路径的分组粒度本来也不同。审核还应核对 `page_referrer` 在虚拟导航中的实际更新情况，当前手动事件未显式传入它。
- [TramCard.vue](../src/components/TramCard.vue) 上报 `view_tram_detail`，带 `tram_id`、`tram_name`、`tram_name_ja`、`tram_category`、`locale`、`target_path`。复现繁中卡片点击后实到 `/zh-tw/tram/enoden`，事件的 `target_path` 却是 `/tram/enoden`。它按卡片点击触发，首页目录等直接链接、外部落地和浏览器返回不经过这一点击处理器。若用作详情浏览总量会漏计，且点击入队先于确认导航。仓库未见其他自定义埋点，GA4 自动采集和自定义维度注册待查。
- **额外重复／漏报待验证**。`send_page_view: false` 关闭 `config` 自带页面浏览，增强型衡量中的浏览器历史监听可能独立再发一条。后台需核对 Tag ID、增强型衡量、其他 tag/注入及自定义维度。代码中也未见按生产主机或环境隔离 GA4，需检查开发和 `pages.dev`/预览流量是否进入同一媒体资源。客户端拦截、脚本失败和 JS 未执行造成的实际漏报，需要网络或后台证据。建议在隔离流或 DebugView 按首次进入、点击、返回/前进、切语言、重复点、查询/锚点变化和错误页核对事件数与 URL、标题、来源。 [Google GA4 页面浏览](https://developers.google.com/analytics/devguides/collection/ga4/views) · [SPA 衡量](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications)

### 运营基线与待核对数据

| 来源 | 用户提供的基线 |
| --- | --- |
| GSC 最近 3 个月 | 99 点击、7,351 曝光、CTR 1.3%、平均排名 14.7。已收录 159 页，151 个重定向 URL，13 个由 Google 选择不同 canonical 的页面。英语和繁中贡献 93.9% 的搜索点击。 |
| GA4 最近 90 天 | 1,024 名活跃用户。直接访问 894 次会话，互动率 1.68%，平均会话互动时长 0.39 秒。自然搜索 151 次会话，互动率 49.01%，平均会话互动时长 13.23 秒。 |
| 分辨率异常 | 701 名用户使用 1280×1200，互动率 0%。属于待调查的流量分组，自动化来源尚未确认。 |

调查时可先保留原始历史报表，在 GA4 探索中按分辨率、主机名、来源／媒介、落地页、浏览器、地区、小时和事件序列做对照。若已有可用边缘日志，再按同一时间段比较请求模式并考虑 GA4 与 HTTP 日志的口径差异。先用可撤销的分析分组看灵敏度，再根据可复现证据决定过滤方式。不要把分辨率单独用作过滤条件，也不要把 Sitemap 159 条和 GSC 159 已收录视为逐条匹配。流量趋势以 GSC 搜索点击和 GA4 自然搜索分开跟踪。

## 6. 移动端、性能与无障碍

- **移动端**。有 viewport、响应式网格、字号断点和手机端的目录折叠/返回顶部。隔离 Chrome 抽查 320px 繁中首页、390px 日文列车详情及繁中图库、768px 日文文章索引、1366px 英文首页，均未见整个页面横向溢出。此结果只覆盖所列视口和内容，真机、放大、较长标签、过滤交互和慢速网络仍待测。
- **资源**。当前 Vite 生产构建主 JS 315.76 kB（gzip 106.90 kB），CSS 22.52 kB（gzip 5.03 kB）。路由组件、三语字典与内容数据静态导入，共用首包。43 张 JPG 合计约 5.23 MB，首页 Hero 为 325,761 B。320px 繁中首页在本机冷加载发起 43 个不同 JPG 请求；卡片图片未设置 `loading="lazy"`、`srcset` 或 `sizes`，Hero 用 Vue 渲染后的 CSS 背景加载；有卡片/背景占位资源。[main.css](../src/assets/main.css) 引入 Google Fonts 的 Inter 和 Playfair Display。可优先验证首屏 Hero 的发现时点、列表图片分批加载和尺寸选择，再用相同场景对比请求量、LCP、INP、CLS。未获取 CrUX 或真实用户数据，以上为构建和请求诊断，未据此给出线上性能评分。 [HeroSection](../src/components/HeroSection.vue) · [TramCard](../src/components/TramCard.vue)
- **无障碍与体验**。现有图片 alt、语义导航和部分 `focus-visible` 样式。首页搜索及两个筛选下拉缺少显式标签或相应 ARIA 命名，搜索只依赖 placeholder。Tab 有 `aria-selected`，源码未见对应 `tabpanel` 和方向键切换。语言控件使用 `menu/menuitemradio`，源码未见方向键、Escape、打开后及关闭后的焦点管理，也有英语固定的 `aria-label`。`App.vue` 包裹 `<main>`，About、Disclaimer、Insights 及文章详情自身也声明 `<main>`，在 Chrome 的 Insights 页观察到两个。后续至少核对键盘、读屏、缩放、对比度和减少动画偏好。 [HomePage](../src/pages/HomePage.vue) · [LanguageSwitcher](../src/components/LanguageSwitcher.vue) · [App.vue](../src/App.vue)

## 7. 图片来源、版权、隐私和免责声明

- **图片来源和授权**。主图和 42 张列车照片为仓库内 JPG。42 条 `sourceUrl` 指向运营商、市政或铁路资料页，在详情里作为资料来源展示，也可能作为预约链接回退。仓库未找到能将每张图片对应到原图、作者、许可、授权凭证或署名要求的记录。提交历史能定位入库提交 `33df54d`，图片来源和使用权限仍需向持有人核对。建议先核对首页 Hero 和高曝光列车图片，并覆盖 OG 使用场景。
- **版权及免责声明**。[三语声明](../src/pages/DisclaimerPage.vue) 涵盖资料用途、运营变更、原创内容及第三方商标、外部链接、责任限制和侵权联系邮箱。页脚输出当前年份的版权文字。逐图署名和授权证据需要另行登记。
- **隐私**。在已审查的路由、页脚和文案中未找到本站独立隐私政策，也未见本站 GA4 数据用途说明、同意界面或 Consent Mode 调用。当前实现会加载 Google tag 与 Google Fonts，并在 `localStorage` 保存语言偏好。第三方链接段落仅描述外部网站的隐私责任。运营方需核验站点使用地区、数据流配置、现行告知与适用义务，再决定公开内容和同意方式。

## 8. 文档、测试、发布和回滚

- [README.md](../README.md) 为 Vue/Vite Starter 文档，覆盖安装、开发、构建、单测与 lint。[AGENTS.md](../AGENTS.md) 记录模板约定。现有库内文档未覆盖生产项目、部署仪表盘、SEO 清单、GA4 事件字典或回滚处理。`npm run lint` 带 `--fix`、`format` 会写文件，本轮未运行这两个写入命令。
- **测试实测**。`vue-tsc --build`、Vite 生产构建、SEO XML 生成、159 页 HTML 生成均通过。Vitest 共有 2 个测试文件、7 个用例，路由工具 3 项通过，Footer 4 项失败。失败集中于 [Footer.vue](../src/components/Footer.vue) 读取 `locale.value`，而 [Footer.spec.ts](../src/components/__tests__/Footer.spec.ts) 的 `useI18n` 测试替身只提供 `t`。此为测试基线失败，真实 I18n 的 Chrome 预览能渲染 Footer。现有测试未覆盖边缘跳转、渲染后 SEO、GA4、移动端端到端路径及发布冒烟。
- **发布与回滚**。按仓库推断应使用完整 `npm run build` 及 `dist`，并让 Pages 收录根目录 `functions`。实际生产分支、构建命令、输出目录、兼容日期、环境变量、Functions 路由、域名/DNS 规则须在后台核对。Cloudflare Pages 支持切回仍保留的成功生产部署。更新前应记录稳定部署 ID 和提交 SHA，保存主机规则变更，预览验证后再人工放行。回滚后重新检查首页、三语代表详情、旧 URL、无效 URL、Sitemap 和事件。域名级规则及 GA4 配置要独立记录和恢复。本轮未访问私有后台，也未执行回滚。 [Cloudflare Pages 回滚](https://developers.cloudflare.com/pages/configuration/rollbacks/)

## 9. 建议路线与验收

| 顺序 | 范围 | 可验收结果 |
| --- | --- | --- |
| 1. 固定基线 | 取得 GSC 索引示例，核对 GA4 网页流及事件参数，确认 Cloudflare 生产设置、部署 ID 和回滚目标。检查图片版权证据是否在仓库外另存。 | 可对同一个 URL 追踪 HTTP、渲染后 head、Google 选定 canonical、GA4 事件和部署版本；保留异常分组原始统计。 |
| 2. 修正统计与索引 | 先在预览验证 `page_view` 只有一个有效触发源，安排标题/语言更新时点，定义卡片点击指标；统一 head 的语言替代项，补齐真实 404 和明确的旧址决策；修复 Footer 测试基线。 | 首访、导航、回退、切语言各有符合约定的浏览事件，重复导航不新增；任何有效页面渲染前后都只有四个正确 `hreflang`；无效 ID/slug 返回 `404`，159 个现有 Sitemap 条目或经人工确认调整后的条目返回 `200` 且 canonical 自引用。 |
| 3. 改善内容和移动体验 | 依据 GSC 查询—着陆页优先审查英／繁中的高曝光、低 CTR 页面，保持三语对应关系；处理图库占位、本地化标题与描述、可信 `lastmod`；按流量优先级优化图片、首屏渲染和键盘体验，并补齐来源和隐私资料。 | 逐 URL 验证一致元数据、收录政策与有价值正文；按固定场景留存前后资源/CWV 对比；关键导航与筛选可用键盘完成。 |
| 4. 人工发布和复查 | 审核改动后分批发布，记录日期和口径，复查收录、规范 URL、自然搜索与异常分组。 | 用同口径比较 GSC 点击、曝光、CTR 和 GA4 自然搜索互动；可以定位版本并执行已记录的回滚。 |

## 10. 第四阶段补记（本地候选）

以上第 1–9 节保留优化前证据。负责人核实了生产稳定回滚基准和 GA4 网页流设置，见 [RELEASE.md](RELEASE.md) 与 [ANALYTICS.md](ANALYTICS.md)。

GSC 的首个抽样中，带尾斜杠的旧 URL 未收录，上次抓取为 2026-08-04。无尾斜杠的规范 URL 已收录，上次抓取为 2026-09-26，已关联 Sitemap，用户声明和 Google 选定的 canonical 一致。该样本符合历史 URL 规范化遗留的表现，剩余 12 个尚未逐项核对。

本地候选统一了 HTML/SPA 元数据和手动页面浏览，移除了 SPA 的全站 `200` 回退并生成 Pages 专用 `404.html`。正式站当前状态以原部署为准；第四阶段验证范围、已知限制与人工放行见 [PROGRESS.md](PROGRESS.md)。
