# Git、Cloudflare Pages 与发布审批

## 版本与环境

GitHub 远端 `origin` 为 `https://github.com/shinnflove79/japan-tram-tours-28f.git`，维护分支为 `main`。优化前完整 SHA 和远端核验结果见 [PROGRESS.md](PROGRESS.md)。保留锁文件；勿提交 `dist/`、`node_modules/`、本机凭证、账号数据或未脱敏测试材料。旧 GitHub Pages workflow 已移除。

| 项目 | 仓库基准与生产核验 |
| --- | --- |
| Cloudflare Pages 构建 | 用完整 `npm run build`、输出 `dist`，保持根目录 `functions` 按当前路由生效。当前构建能产生三语静态 HTML。Dashboard 的项目名、生产及预览分支、根目录、命令、Node/npm、兼容性配置和环境变量需通过后台日志核实。 |
| 主机与边缘规则 | 规范线上入口为 `https://japanluxtrain.com`。实际域名绑定、HTTP/www 跳转执行位置、预览隔离、DNS 和其他规则待核对。仓库有 `public/_redirects`，公开响应是当前跳转结果的证据。 |
| 生产部署 | 负责人确认 Cloudflare 项目关联 `shinnflove79/japan-tram-tours-28f` 的 `main`，自动部署已启用。当前生产 SHA 为 `cdcac9573d61d8418045ece916dddfcd77f76290`，本轮稳定回滚目标为 [固定部署 dc276801](https://dc276801.japan-tram-tours-28f.pages.dev)。 |

## 审批与执行

1. **阶段验收**。交付范围、代码或文档差异、测试记录、已知风险及下阶段建议。负责人确认是否通过本阶段。
2. **Git 授权**。提交前确认获准范围，核对 `git status`、暂存差异及确切 SHA。推送需确认分支、远端和授权范围。如果该分支的推送可能触发自动生产部署，先查明触发条件并取得生产部署授权。
3. **预览与正式发布**。任何部署都需人工批准。预览获得批准后执行相关 [测试矩阵](TESTING.md)，记录 URL、候选 SHA、部署 ID、验收证据和稳定回滚目标。生产发布前再由负责人批准确切候选和环境。审批记录列明动作、范围、版本、环境、时间及批准人。单次授权可明确包含多个动作，阶段验收本身不授权任何 Git 写入或部署。
4. **发布后**。登记实际生产 SHA、部署 ID、时间、结果及例外，核验三语主要页面、旧址、404、资源、robots/Sitemap、canonical、`hreflang` 和已获准的 GA4 事件。任何索引或统计配置调整单独记录生效范围。

### 第四阶段候选的放行顺序

1. 请负责人审核 [已验证的固定候选预览](PREVIEW_ACCEPTANCE.md#部署与结果)，分别批准候选和生产发布。预览已核对 159 个规范入口、三语直达/刷新、错误路径 GET/HEAD、资源和旧址。生产裸域及 HTTP/www 的域名级规则将在生产发布后另行冒烟。
2. 获准正式发布后，由人工在 GA4 关闭浏览器历史页面更改选项，保留其他增强型衡量。旧生产版本仍发送手动页面浏览。详细操作见 [ANALYTICS.md](ANALYTICS.md#上线所需人工设置)。
3. 之后才向已授权的 `main` 推送，等待自动部署并记录实际 SHA/部署。验证 Google tag 实际发送数和 DebugView，复查 159 个入口、4 个替代标签、错误页 `404` 和正式索引策略。

补充验收使用独立 Git 分支 `phase-4-preview`，仅触发现有 Pages 预览部署。Cloudflare 预览 URL 默认返回 `X-Robots-Tag: noindex`；非 `main` Pages 构建额外写入 HTML `noindex, follow`，运行时也只在正式源保留 `index, follow`。Google tag 只在 `https://japanluxtrain.com` 加载，其他站点只保留本地队列供检查。Sitemap 和 canonical 继续指向正式域，不将预览地址提交 GSC。正式发布前应在发布候选中复测生产分支的静态 head 可索引，生产开启统计载入，预览仍无 Google 统计请求。 [Pages 预览部署](https://developers.cloudflare.com/pages/configuration/preview-deployments/) · [预览验收](PREVIEW_ACCEPTANCE.md)

## 回滚

发布前确认固定部署 `dc276801` 仍可回滚，记录完整部署 ID 和域名规则。若定义的 URL、资源、索引或统计回归影响生产，报告影响并取得人工批准，在 Pages 生产部署列表选定该部署及关联 SHA 回滚。应预期旧代码的标题错配、重复手动导航及 `200` fallback 恢复。GA4 设置独立于 Pages 回滚，按审批处理，旧代码也继续使用手动页面浏览，通常保持关闭历史追踪。回滚后重新检查裸域三语、资源、历史跳转和当前统计行为，记录结果并留意后续 `main` 推送会重新自动部署。 [Cloudflare Pages 回滚文档](https://developers.cloudflare.com/pages/configuration/rollbacks/)

## 基础 SEO 三项修复的发布与回滚

本次发布只包含 Sitemap 日期、123 页重复 H1 和三语 Gallery 索引策略。发布前稳定 SHA 为 e0b50eefb539676d9dea8a8a4c46580843ece968，对应部署 ID 969b9c81-dc17-4a3c-9ce3-84d02313b33a。部署后逐页确认 159 个有效 URL、156 条 Sitemap 记录及三条 Gallery 的 noindex。若发生重大回归，在取得回滚批准后，在 Cloudflare Pages 的生产部署列表选择该稳定部署并复查 URL、索引与统计。 [稳定固定部署](https://969b9c81.japan-tram-tours-28f.pages.dev/) · [验收清单](STATIC_HTML_ROLLOUT_ACCEPTANCE.md#三语-gallery-索引调整--本地验收)
