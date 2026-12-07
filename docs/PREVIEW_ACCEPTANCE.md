# 第四阶段补充验收

获准范围为第四阶段候选的架构复核、独立预览分支及预览验收。生产分支 `main` 及现有后台设置保留。稳定生产回滚基准为 `cdcac9573d61d8418045ece916dddfcd77f76290`。 [回滚步骤](RELEASE.md) · [Functions 架构与计费](ARCHITECTURE.md#pages-function-的职责和调用范围)

## 验收口径

- 在 Pages 分支预览核对 159 个基准 URL 和 404、旧入口、图片及 JS/CSS，同时检查响应和 HTML 的预览索引保护。
- 以桌面及移动浏览器验证三语直达、重新加载、语言切换和浏览器历史。比较原始／渲染后 canonical、四条 `hreflang`、标题和描述，保持 Sitemap 目标为正式域。
- 在隔离浏览器中核查 `dataLayer` 的页面浏览事件，检查不存在发往 Google tag 或正式 GA4 的网络请求。不修改 GA4 数据流。

## 部署与结果

候选分支为 `phase-4-preview`。预览地址、部署版本及实测结果将在验收后记录。
