# Japan Lux Train

面向英语、繁体中文和日语旅客的日本观光铁路指南。线上入口为 [japanluxtrain.com](https://japanluxtrain.com/)。当前项目基准与阶段状态见 [PROGRESS.md](docs/PROGRESS.md)。

## 本地开发

建议使用 VS Code 和 Vue - Official（Volar）。在受控环境使用锁文件安装依赖。

```sh
npm ci
npm run dev
npm run type-check
npm run test:unit -- --run
npm run build
npm run preview
```

完整构建会刷新 `public/` 中生成的 SEO 文件。本地 Vite 预览用于检查客户端页面。测试、Cloudflare 边缘规则及发布审批分别见 [TESTING.md](docs/TESTING.md) 和 [RELEASE.md](docs/RELEASE.md)。

## 项目文档

| 文档 | 内容 |
| --- | --- |
| [AGENTS.md](AGENTS.md) | 开发约束、阶段协作与授权。 |
| [PROJECT.md](docs/PROJECT.md) | 产品定位、用户、目标和范围。 |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md) | 技术栈、内容模型、语言路由和构建。 |
| [ROADMAP.md](docs/ROADMAP.md) | 阶段路线与验收条件。 |
| [PROGRESS.md](docs/PROGRESS.md) | 当前状态、Git/构建/测试与运营基准。 |
| [SEO.md](docs/SEO.md) | URL、元数据、Sitemap 和索引约定。 |
| [ANALYTICS.md](docs/ANALYTICS.md) | 事件口径、隐私和异常流量调查。 |
| [TESTING.md](docs/TESTING.md) | 测试命令和回归矩阵。 |
| [RELEASE.md](docs/RELEASE.md) | Git、Cloudflare Pages、人工审批与回滚。 |
| [PREVIEW_ACCEPTANCE.md](docs/PREVIEW_ACCEPTANCE.md) | 第四阶段 Pages 预览地址和托管验证结果。 |
| [PROJECT_AUDIT.md](docs/PROJECT_AUDIT.md) | 初步审计的历史证据与复现。 |
