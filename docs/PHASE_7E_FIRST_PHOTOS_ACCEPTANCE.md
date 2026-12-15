# Phase 7-E 首批真实照片本地验收

核查日期为 2026-12-15（JST）。候选位于独立分支 `feat/phase-7e-first-photos`，基于生产提交 `1150f083fecd782e3d96a8efe8385905e9ed7a0b`。等待固定预览审批。[稳定生产部署 dd7560e5](https://dd7560e5.japan-tram-tours-28f.pages.dev/)

## 实际接入与分享审批

每行的原作链接指向核查时的固定 Commons 修订。10 份归档原图的 SHA-256、Commons SHA-1、作者及许可均逐项核对。浏览画面时检查车身标识、图案、人物及广告等独立权利风险。原图、授权快照、全部哈希与视觉证据保存在仓库外。下表体积为 640／960／1280 WebP，单位 kB（十进制，四舍五入到小数点后一位）。

| 条目、实际画面 | 文件级许可 | 三档体积 | 分享图决定 |
| --- | --- | --- | --- |
| 瑞风，山阴本线 87 系 | CC BY-SA 4.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1279444078) | 71.7／126.7／197.7 | 新增三语照片 |
| WEST EXPRESS 銀河，山阳本线 117 系（2021） | CC BY 3.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1242283947) | 77.3／123.2／198.9 | 保留旧示意图。远景缩略辨识不足，单独保留原视频授权链 |
| 梓号・甲斐号・富士号，实际为中央本线 E353 系梓号 | CC BY 2.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1120836303) | 61.5／124.9／182.8 | 新增三语照片，题注明确为梓号 |
| 日立・常磐，实际为 E657 系日立 20 号 | CC BY-SA 4.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1165878460) | 66.6／127.3／178.7 | 新增三语照片 |
| 日光・鬼怒川，253 系纪念涂装实拍 | CC BY-SA 4.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1300288619) | 76.0／126.5／195.7 | 保留旧示意图。车身纪念设计的独立分享用途留待复核 |
| 涟号・若潮号，2011 年葛西临海公园站的若潮号 E257-500 | 作者释出至公有领域。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1292691758) | 70.2／128.4／184.0 | 新增三语照片，题注明确为若潮号 |
| 嵯峨野观光铁道，历史 DE10 牵引列车 | CC BY 2.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1213923561) | 79.2／125.7／199.9 | 保留旧示意图。历史头牌独立分享用途留待复核 |
| 立山黑部，立山索道雪景中的吊厢 | CC BY 4.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1046907382) | 65.8／125.8／183.9 | 新增三语照片，明确为立山索道 |
| 高知市电，Tosaden 3001 | CC BY-SA 4.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1171605274) | 52.2／115.5／167.4 | 新增三语照片 |
| 札幌市电，1102 Sirius（2020） | CC BY-SA 3.0。[原作](https://commons.wikimedia.org/wiki/Special:PermanentLink/1264821675) | 52.6／86.0／146.3 | 保留旧示意图。深色车体与背景在缩略尺寸下辨识有限 |

涟号・若潮号使用已归档的合适备选。照片题注标明若潮号、地点与年份，未使用潮骚号照片。銀河照片另核查原发布页的视频授权标记。立山黑部的图片及替代说明均使用立山索道实景表述。[銀河原视频](https://www.youtube.com/watch?v=rSbD-i3sdWM&hl=en)

仅六组同步更新三语 OG 与 Twitter，共 18 页和 18 张 1200×630 JPEG。图内带本地化题注、作者、原作、许可与修改说明，图片来源页同时提供衍生图直链。CC BY-SA 衍生图沿用原许可版本。第三方平台缩略或裁切可能影响长署名与网址的可读性，分享缓存刷新时间留待平台决定。

## 本地验收

- 173 项单测通过，含 166 项既有测试与 7 项新增测试。类型检查、正式构建、预览构建及 `git diff --check` 通过。Vite 主 JS 为 489.28 kB（原 474.78 kB，增加 14.51 kB），gzip 为 158.14 kB，未触发默认分包体积警告。
- 全量比较 162 个静态页面。正式模式保持 156 个可索引页面、6 个 noindex 页面及 156 条 Sitemap。预览模式 162 个页面均有 HTML noindex。123 个详情的铁路事实、非图片 SEO 字段与基线一致。30 页更换站内图片，其中 18 页更新分享图片与替代说明。首批 SEO 试点的 15 页、相关卡片及原观察窗口保持原样。
- 12 组原授权照片、36 张既有 WebP、已有分享 JPEG、首页 Hero 均逐字节匹配基线。全站静态 HTML 比较中 30 个目标卡片更新，342 个非目标卡片完全一致。三语首页各保留 7 组原精选及 41 个目录详情内链。
- 三语首页在 1440px 与 390px 实测，完整目录验证新图片、alt、惰性加载及许可。实际打开 34 个详情场景，含 390px、DPR 2 下的 30 个目标页，以及 4 个桌面代表性页面。移动详情选择 960px，桌面抽查选择 1280px。首页初始仍只请求对应断点的 Hero 和徽标，滚动前没有铁路图库请求，新增分享图初始请求为 0。Chromium 抽样首页最大 CLS 约 0.0054，详情最大约 0.00009。该抽样未重跑完整慢网 LCP 或真实用户指标。
- 三语分类抽查验证市电筛选中的高知及札幌卡片，六类预约筛选结果仍为 8／6／1／21／4／1。站内导航至高知和若潮详情后，客户端 OG 与 Twitter 图片和静态 HTML 一致。
- GA4 使用拦截采集方式在本地验证。未同意及拒绝无统计请求，同意后首访、导航、语言切换与刷新各产生预期的单次页面浏览，撤回清除 GA Cookie 并停止采集。预置同意的预览模式无统计脚本、采集及相关 Cookie。Cloudflare 固定预览行为待下轮核查。
- 原工作区及独立备份各 19/19 项 SHA-256 匹配。新增 48 张衍生图在两种构建中的 SHA-256 均与生成清单匹配。
- 30 张新增 WebP 共 3.72 MB，单张区间分别为 52.2–79.2、86.0–128.4、146.3–199.9 kB。札幌 960px 版低于参考区间下沿，保留已验收画质。18 张分享 JPEG 合计 2.75 MB，仅在图片来源页点击衍生图链接或外部读取分享图时访问。

## 修改范围与维护

- `src/data/railPhotos.json`、`src/data/shareImages.json` 和 `src/data/imageCreditsCopy.json` 更新图片映射、三语说明及授权信息。
- `src/components/ImageCredit.vue`、`src/pages/ImageCreditsPage.vue`、`src/seo/pageMetadata.mjs` 和 `src/seo/pageMetadata.d.mts` 复用分享映射并展示原发布链接、许可与衍生图。
- `src/data/__tests__/phase7ePhotos.spec.ts` 与 `src/seo/__tests__/shareImages.spec.ts` 覆盖映射、授权、图像含义和分享保护。
- `public/images/rail-media/` 新增 30 张 WebP，`public/images/share/` 新增 18 张 JPEG。原图及非目标素材无需替换。
- 候选覆盖为 18 组真实铁路车辆、4 组匹配实景、19 组示意图，实拍合计 22/41（53.7%）。已识别站内误导主图继续为 0 组。候选未发布，生产覆盖仍为 12/41。
- 五组试点 D+14／28／56 与 2026-12-26 统一评估日期保留。剩余五条 P1、銀河号 2027-03-15 复核、长期性能待办及广岛广告涂装、SL 山口头标和べるもんた盾徽的权利复核继续挂起。

本地候选可通过放弃此独立工作树的候选改动回到原生产基线。正式发布及线上复核须另行批准。
