# Japan Lux Train 开发协作规范

## 范围与授权

- 按 [路线图](docs/ROADMAP.md) 实施项目负责人批准的阶段。每阶段核对范围、完成相关测试、更新对应规范及 [进度](docs/PROGRESS.md)，交付证据和遗留问题后等待人工验收。
- 保护现有 159 个正式 URL 和英语、繁体中文、日语版本。页面去留、URL、canonical 或索引策略变更须经人工确认。
- 保留现有 Vue、TypeScript、Vite 与 Tailwind 架构。依赖升级、框架迁移或大规模重构须先确认。禁止新增商业化功能、屏蔽疑似机器人流量或设置永久性统计过滤。
- 未经明确人工授权，禁止提交、推送或部署，包括预览和可能触发生产自动部署的推送。详细流程见 [发布规范](docs/RELEASE.md)。禁止把密钥、个人信息和凭证写入仓库。

## 现有工程约定

- Vue 组件使用 Composition API 和 `<script setup lang="ts">`，页面放在 `src/pages/`，共享组件放在 `src/components/`，路径别名沿用 `@/`。
- 样式优先使用 Tailwind 工具类。共享设计值沿用 `tailwind.config.js`，全局样式沿用 `src/assets/main.css`。复用现有路由、多语言及数据组装逻辑。
- 通过 npm 和锁文件维护可复现构建。测试使用 Vitest 和 Vue Test Utils，保留已有用例，涉及回归时按 [测试规范](docs/TESTING.md) 验证。完整构建会生成 SEO 文件，只读基准核验使用隔离副本。
- 文档每处只维护自己的职责。阶段状态与基准写入 `PROGRESS.md`，长期约定更新对应专题文档，历史审计作为证据保留。文档入口见 [README.md](README.md)。
