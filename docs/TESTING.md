# 测试和回归验收

现有测试为 Vitest `3.2.4`、jsdom 和 Vue Test Utils，通过 [vitest.config.ts](../vitest.config.ts) 复用 Vite 配置。`localeRouting.spec.ts` 验证语言前缀、canonical 和尾斜杠，`Footer.spec.ts` 覆盖邮箱、版权年份、快捷链接和焦点样式。第四阶段恢复 Footer 的 locale 和 RouterLink 替身，保留原断言。新增 [导航集成测试](../src/router/__tests__/navigation.spec.ts) 和 [Pages Function 测试](../src/router/__tests__/pagesFunction.spec.js)，验证事件时序、历史导航、元数据、旧入口和错误状态。

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | Vite 本地开发和交互调试。 |
| `npm run type-check` | Vue 和 TypeScript 检查。 |
| `npm run test:unit -- --run` | 执行一次全部单测。省略 `-- --run` 可在开发时使用监听模式。 |
| `npm run build` | 完整构建，包含类型检查、robots/Sitemap 和本地化 HTML；记录命令退出码和实际产物数量。 |
| `npm run preview` | 本机检查 Vite 构建。Pages Function、云端重定向和响应状态使用经批准的实际 Pages 环境或等效边缘模拟核对。 |
| `npm exec -- eslint .` | 仅检查 ESLint。`npm run lint` 带 `--fix`，`npm run format` 写入源码，修改操作须符合当前范围。 |

`npm run build` 会重写跟踪的 `public/sitemap.xml` 和 `public/robots.txt`。仅记录基准时从临时副本执行完整构建，或采用其他可验证且保留工作树的方法。标准构建使用锁文件依赖，并在结果中记录 Node/npm 实际版本。

## 回归矩阵

| 领域 | 最小覆盖和检查 |
| --- | --- |
| 产物与 URL | 清点 159 个基准 URL、159 份规范 HTML 及 Sitemap 159 条唯一 URL，另有 1 份 `404.html`；逐条比对 HTML canonical 和 Sitemap URL/替代项。批准调整时对照经批准的新集合。 |
| 边缘入口 | 规范 URL `200`，抽查 HTTP、www、`/en`、`?lang=`、尾斜杠、`.html` 及组合旧址，验证保留必要参数和无循环；修复后验证未知路径和无效列车 ID/文章 slug `404`。 |
| 三语功能 | 每种语言访问首页、列车、文章、关于、图库、免责声明，覆盖详情直达、语言切换、返回、筛选、内部链接及运营方外链。 |
| SEO | 原始 HTML、挂载后、SPA 切换后均核对 canonical、四个正确 `hreflang`、标题、描述、分享数据；robots/Sitemap 响应正确。 |
| GA4 | 本地检查首访、点击、回退、切语言、重复点和参数变化的队列数及字段；待授权后按 [ANALYTICS.md](ANALYTICS.md) 核对实际事件。 |
| 移动和无障碍 | 检查窄屏及桌面、菜单和筛选、溢出、焦点与键盘、放大及图片失败行为；性能项记录可复现的网络/设备条件及前后对比。 |

每阶段交付记录命令、环境、覆盖范围、通过/失败/未运行及其原因。既有失败要列出并保留，不作为整套通过报告。修复阶段的发布候选应通过上述相关检查；外部环境验收按发布流程记录。 [RELEASE.md](RELEASE.md)

第四阶段用临时 Windows 副本与原锁文件依赖完成测试和构建。Wrangler 4.171.0 可打包 Function，但本机 `workerd` 无法启动。使用其 Pages 静态资源处理器与实际 Function 进行 HTTP/Chrome 验证，Google tag 被屏蔽。该验证不涉及 Cloudflare 真实边缘、域名跳转或 GA4 入库。具体样本与结果见 [PROGRESS.md](PROGRESS.md)。
