# 第四阶段补充验收

获准范围为第四阶段候选的架构复核、独立预览分支及预览验收。生产分支 `main` 及现有后台设置保留。稳定生产回滚基准为 `cdcac9573d61d8418045ece916dddfcd77f76290`。 [回滚步骤](RELEASE.md) · [Functions 架构与计费](ARCHITECTURE.md#pages-function-的职责和调用范围)

## 验收口径

- 在 Pages 分支预览核对 159 个基准 URL 和 404、旧入口、图片及 JS/CSS，同时检查响应和 HTML 的预览索引保护。
- 以桌面及移动浏览器验证三语直达、重新加载、语言切换和浏览器历史。比较原始／渲染后 canonical、四条 `hreflang`、标题和描述，保持 Sitemap 目标为正式域。
- 在隔离浏览器中核查 `dataLayer` 的页面浏览事件，检查不存在发往 Google tag 或正式 GA4 的网络请求。不修改 GA4 数据流。

## 部署与结果

- 验收日期为 **2026-12-07（日本时间）**。候选分支为 `phase-4-preview`，应用验收提交为 `f3c9c877b65d80221a6ecf11f0c30b0950ea8a54`。 [Pages 分支预览](https://phase-4-preview.japan-tram-tours-28f.pages.dev/)
- GitHub 上该 SHA 的 Cloudflare 检查成功，部署 ID 为 `6edc9cd4-8668-4364-bfb2-dc4cd456d6b4`。固定预览与分支别名的应用 JS 都是与隔离构建一致的 `index-C9ZCap8I.js`。生产主站和固定回滚地址仍返回旧版 `index-qPricczJ.js`，GitHub `main` 仍为 `cdcac9573d61d8418045ece916dddfcd77f76290`。 [固定候选预览](https://6edc9cd4.japan-tram-tours-28f.pages.dev/)
- 本地模拟构建的预览 HTML 为 `noindex, follow`，模拟 `main` 的有效 HTML 仍为 `index, follow`。`dist/_routes.json` 与源清单一致。类型检查、完整构建及 Vitest 4 文件共 21 项通过。

| 项目 | 托管预览实测 |
| --- | --- |
| URL 和资源 | 159 个基准 URL 均返回 `200`，Sitemap 唯一 URL 集合与基准逐条一致。抽查 robots、favicon、Hero、CSS、JS 资源均 `200` 且有内容和正确的非 HTML 类型。 |
| SEO 与索引隔离 | 159 页响应均带 `X-Robots-Tag: noindex`，原始和 SPA 渲染后均为 `noindex, follow`。固定预览的 Hero 图片、CSS、JS、robots 和 Sitemap 的 HEAD 响应也带 `noindex`。逐条验证 title、description、canonical、四条 `hreflang`、`lang` 与 Sitemap，canonical 及替代链接指向正式域。Chrome 渲染后的内部路径去重也是这 159 条。 |
| 真实 404 | 7 个目标分别用 GET 和 HEAD 验证，合计 14 个 `404`，覆盖不存在的页面、两种语言的无效列车 ID、无效文章、静态文件和保留的 `/404`。正文跳转测试中，繁中无效文章和日语未知页可显示本地化错误，未继承 canonical。 |
| 旧入口 | 已验证尾斜杠、`/en`、`?lang=`、大写语言前缀及 `.html` 的 `301`/`308`，有有效查询参数的用例保留参数并以 `200` 收敛。`/about?lang=ja&utm_source=preview` 直接 `301` 到日语关于页。 |
| Function 作用域 | 正常页面路径的 `?lang=` 响应证明 Function 已运行。`/assets/jlt-no-file?lang=ja` 和 `/images/jlt-no-file?lang=ja` 直接 `404`，未触发 Function 会执行的语言 `301`，与两类静态命名空间的排除规则一致。 |
| 桌面和移动 | Chrome 1366×900 验证站内导航、切语言和历史。320/390px 抽查英文首页、繁中首页／文章及日文列车直达，检查页面未横向溢出。日文列车硬刷新后可正常挂载，元数据和事件仍匹配。移动为浏览器视口模拟。 |
| GA4 隔离 | 隔离浏览器中，繁中首访 → 繁中关于 → 切日语 → 后退 → 前进，手动队列恰有 5 条，重复点击不增加，标题和 URL 对应。手动强刷产生新首访，404 没有页面浏览队列事件。浏览器记录 Google 统计请求尝试为 0，正式 Tag 配置由生产放行流程单独处理。 |

## 尚待人工放行

1. 验收当前独立预览。生产发布需要另行审批，主站、生产分支和后台设置本轮保持原状。
2. 获准正式发布后，人工按 [GA4 步骤](ANALYTICS.md#上线所需人工设置) 关闭浏览器历史自动页面更改，然后才推送预计触发生产部署的 `main`。发布后核查真实 DebugView、正式域索引策略、三语主页/详情、错误状态、重定向与静态资源。
3. 如需回滚，经批准后在 Pages 选择固定部署 `dc276801`。实际账户额度、主机跳转规则及 GSC 其余 12 个样本继续按发布文档跟踪。 [发布与回滚](RELEASE.md)
