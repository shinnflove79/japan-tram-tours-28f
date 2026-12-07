# URL 与多语言 SEO 规范

## URL 合同

| 语言 | 规范路径示例 | HTML `lang` / `hreflang` |
| --- | --- | --- |
| 英语 | `/`、`/tram/enoden` | `en` |
| 繁体中文 | `/zh-tw`、`/zh-tw/tram/enoden` | `zh-Hant` |
| 日语 | `/ja`、`/ja/tram/enoden` | `ja` |

- 主站 canonical 使用 `https://japanluxtrain.com`，根路径为 `/`，其他规范路径无尾斜杠。页面 canonical 自引用，省去查询参数及锚点。内部 `<a href>`、OG URL、Sitemap `<loc>` 和替代语言地址使用规范版本。
- 保留 159 个基准 URL、语言前缀和现有 ID/slug。更动页面、canonical 或索引策略时，提交受影响 URL 清单、原因、替代路径、重定向和回滚计划，获人工批准后实施。图库当前仍属于该集合。
- 维护已存在的 `www`、HTTP、`/en`、旧 `?lang=`、尾斜杠及可达的 `.html` 入口。重定向保留非语言查询参数，可识别的大小写语言前缀收敛到小写。Pages 原生匹配无扩展名 URL 与 `.html`，顶层 `404.html` 接管无效路径、列车 ID 和文章 slug，候选版已移除全站 `200` 回退。错误响应没有 canonical 或替代项，标明 `noindex`。正式站索引设置未改。
- 语言切换保持同一内容 ID/slug 和有效参数。三语导航和上下游内链直接指向规范 URL。旧地址样本与生产边缘证据见 [PROJECT_AUDIT.md](PROJECT_AUDIT.md)。

## 元数据与索引

| 领域 | 维护与验收 |
| --- | --- |
| 标题、描述、分享 | 构建和路由共用 [pageMetadata.mjs](../src/seo/pageMetadata.mjs)，沿用原始 HTML 的标题与本地化描述。OG/Twitter 使用页面和对应图片。静态内容质量和仍用英文的部分标题留待后续内容阶段。 |
| `hreflang` | 每个规范 URL 只有四条有效替代项。`en`、`ja`、`zh-Hant` 互惠，包含当前页自身；`x-default` 为同内容英语页。候选版复用原 HTML 标签、更新替代目标并清除多余标签，保持静态 HTML、SPA 和 Sitemap 一致。 |
| Sitemap、robots | Sitemap 只列经确认可索引、规范且返回 `200` 的 URL，维持三语替代项。仅对实质内容更新使用可靠的 `lastmod`，缺少可靠时间时可省略。当前构建统一刷新是待修项。`robots.txt` 的 Sitemap 地址指向线上裸域。发布前比较产物与基准 URL 集合，发布后验证 XML/robots 状态和内容。 |
| 正文与内链 | 当前静态文件生成 head，正文及内链由 JavaScript 完成。用 GSC 检查搜索引擎看到的正文和 canonical，使用正常渲染结果验收主导航、目录、详情和相关文章链接。 |
| 结构化数据 | 当前无结构化数据。后续在人工确认的内容范围内评估 `Article`、`BreadcrumbList` 等实际适用类型，要求与页面可见内容和语言一致，并验证语法和适用性。 |

GSC 首个示例中，无尾斜杠的 URL 已收录、关联 Sitemap，且 Google 选定的 canonical 与用户声明一致。带斜杠 URL 的上次抓取更早，符合历史规范化遗留表现。其余 12 个待逐项核对。将重定向示例和 canonical 示例分别记录观察日期、实际链路与 Google 选择。 [审计补记](PROJECT_AUDIT.md#10-第四阶段补记本地候选) · [测试](TESTING.md)
