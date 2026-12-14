# Phase 7-C 社交分享图纠错

生产基线为 `9bd08fef6120e79e499516abdd14f91f648218e5`。在 `fix/phase-7c-share-images` 进行本地候选开发。正式发布、预览及社交平台实际缓存刷新待后续核查。 [稳定生产部署](https://21604ea0.japan-tram-tours-28f.pages.dev/)

## 范围与映射

对照生产原始 HTML 的 41 组、123 个详情页，既有 A／B 和图片授权台账的分享字段仍适用。保留 12 组现有分享图。23 组风险旧图和柯南列车使用三语项目原创示意图，其余五组使用已有获批照片的分享衍生图。所有新增分享图为 1200×630 JPEG。

静态生成与 SPA 共用 `src/data/shareImages.json` 和 `src/seo/pageMetadata.mjs`。更新 OG 与 Twitter 图源及图像说明，新增 OG MIME 与尺寸。离开目标页时移除该组的附加图片属性。三语首页继续由原 JPEG 与 WebP Hero 独立控制。完整台账和生产抓取、截图、原图许可快照、生成及校验记录均归档在仓库外。

## 分享照片来源与许可

| 条目 | 作者及许可 | 实际画面与来源 |
| --- | --- | --- |
| 箱根登山铁道 | Kuroc622 · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | 2019 年早川桥梁上的列车旧编组。 [原作记录](https://commons.wikimedia.org/wiki/Special:PermanentLink/1290924480) |
| 长崎路面电车 | Houjyou-Minori · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | 2018 年眼镜桥站的长崎路面电车。 [原作记录](https://commons.wikimedia.org/wiki/Special:PermanentLink/1273057342) |
| 江之岛电铁 | Steve Knight from Halstead, United Kingdom · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | 镰仓高校前站附近的江之电。 [原作记录](https://commons.wikimedia.org/wiki/Special:PermanentLink/1230494084) |
| 熊猫黑潮号 | 663highland · [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/) | 2018 年串本桥杭岩，黑潮号沿线风景。 [原作记录](https://commons.wikimedia.org/wiki/Special:PermanentLink/947990749) |
| 稻穗・白雪 | 掬茶 · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | 2018 年跨越太平川的稻穗 5 号。 [原作记录](https://commons.wikimedia.org/wiki/Special:PermanentLink/1305427542) |

核查日期为 2026-12-14 JST。对照原文件 SHA-1／SHA-256、Commons 归档版本、作者、许可及站内衍生图历史哈希。分享 JPEG 复用已有裁切，新增缩放、独立图注与转码。画面保留作者、作品原标题、原作版本地址、许可地址及修改说明。稻穗三语分享 JPEG 整体按 CC BY-SA 4.0 分发。长崎站牌的附带小字和沿线远景延续此前审核画面，未单独加入品牌标识。项目原创卡只使用原有中性图形和本地化的非实车标记。

## 柯南列车观察记录

柯南三语页面的 OG／Twitter 从 `/images/trams/detective-conan-train.jpg` 更换为对应语言的 `/images/share/rail-illustration-<locale>-v1.jpg`。旧图为公园场景。候选的三语正文、Title、Description、H1、站内图片及链接与生产基线一致。生产生效日期待正式发布后补记。其余四组试点原样保留，D+14／28／56 及 2026-12-26 统一评估仍按原计划。

固定预览审批后复核公开图片 URL、Content-Type、站内导航与索引隔离。第三方已缓存的分享卡片可能在发布后继续显示旧图，刷新时间取决于各平台。



## 本地验收

- 162 个页面的静态正文与生产构建基线逐页一致。正式模式 156 页允许索引、6 页 noindex，Sitemap 156 条。预览模式 162 页 HTML noindex。41 组分享图台账确认 29 组、87 页发生获批变更，其余 12 组、36 个详情页和非详情分享字段完全一致。
- 18 个新增 JPEG 在本地两套构建共 36 次 HTTP 请求均为 200、image/jpeg，实际尺寸 1200×630，资源哈希通过。新增文件合计 2,727,292 B，最大单张 265,782 B。12 组站内授权照片的 36 张 WebP、41 组站内主图及首页 JPEG、WebP 均保持原值。
- Chrome 通过 16 次分享字段检查，覆盖首屏水合、语言切换、SPA 导航、前进后退及从目标页离开时清理附加字段。预置同意的本地预览未请求 GA4、未加载标签、未生成 GA Cookie。生产隐私实现无差异，既有 GA4 导航去重用例通过。
- 390px 与 1440px 的首页冷启动首方请求路径集合与基线相同，分享 JPEG 请求为零。390px 单独使用 WebP、1440px 单独使用 JPEG，非首页详情块不在首页加载。主包 469.51 → 471.24 kB，gzip 152.98 → 153.46 kB。新增网络字节来自随入口的元数据解析与映射，未增加请求数或图像传输。
- 147 项单测通过，含原有 139 项与 8 项分享回归。类型检查和正式／预览构建通过。原工作区及独立备份均为 19/19 项 SHA-256 匹配。

## 修改范围与剩余问题

- `public/images/share/` 下 3 张原创三语示意图及 15 张署名三语照片分享图。
- `src/data/shareImages.json`、`src/data/railPhotos.ts`、`src/seo/pageMetadata.mjs`、`src/seo/pageMetadata.d.mts`、`src/seo/documentHead.ts` 与 `scripts/prerender-pages.mjs`。
- `src/seo/__tests__/shareImages.spec.ts`、本记录与 `docs/PROGRESS.md`。
- 待固定预览检查 Cloudflare HTTP 级索引保护及发布后的绝对资源地址。正式发布后再记录柯南分享字段的生效时间。社交平台缓存刷新另行实测。未加入权利待核图片，现有挂起事项照旧。

仓库外验收归档含 `SHARE_IMAGE_INVENTORY.csv`、`SHARE_DETAILS_123.json`、`SHARE_CONTACT_SHEET.jpg`、`ASSET_RIGHTS_AND_HASHES.json`、`STATIC_ACCEPTANCE.json`、`BROWSER_ACCEPTANCE.json`、两种构建与单测日志以及代表性截图。
