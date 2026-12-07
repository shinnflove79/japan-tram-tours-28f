# 第五阶段首批 SEO 试点 · Detective Conan Train 本地验收

负责人已验收 [英语](https://japanluxtrain.com/tram/detective-conan-train)、[日语](https://japanluxtrain.com/ja/tram/detective-conan-train) 与 [繁中](https://japanluxtrain.com/zh-tw/tram/detective-conan-train) 三页的主体修改，并授权在年份、主图和繁中译名补验通过后发布。候选以生产基准 `2c861bd2ee1d3771f8308658009453a71a8bd43d` 为父版本。 [GSC 补充分析](PHASE_5_SEO_ANALYSIS.md) · [发布记录](RELEASE.md)

## 官方事实核验

核实日期为 **2026-12-07（日本时间）**。

| 核实项 | 核实结论与页面用法 | 官方来源 |
| --- | --- | --- |
| 实体与日期 | `スーパーはくと名探偵コナン号` 是 Super Hakuto 特急的一组主题编组，于 2023-12-03 开始运营。详情页现展示 2023 年。 | [JR 西日本主题车新闻稿](https://www.westjr.co.jp/press/article/2023/11/page_23787.html) · [鸟取县主题车公告](https://www.pref.tottori.lg.jp/hakuto/) |
| 区间与车站 | 经智頭急行智頭線连接大阪与鸟取。部分服务停靠京都、新大阪，部分车次续驶倉吉。姬路也是可查的中转站。大阪与新大阪为不同车站，按出行日期和车次确认停站。 | [智头急行各站资料](https://www.chizukyu.co.jp/chizukyu/jikoku_unchin/) · [鸟取县 2026 年 12 月至 2027 年 1 月运行计划](https://www.pref.tottori.lg.jp/secure/1337056/20261126_timetable1201.pdf) · [鸟取市官方旅游交通指南](https://www.torican.jp/en/access/) · [倉吉官方旅游交通指南](https://www.kurayoshi-kankou.jp/en/access/) |
| 选车与预约 | Super Hakuto 采用指定席。先查鸟取县按日公布的主题编组车次号码，再用 JR 西日本预约入口选择相同车次与乘降站。主题车可能临时换车，站内链接使用可长期更新的官方入口。 | [智头急行 Super Hakuto](https://www.chizukyu.co.jp/chizukyu/syaryou_eki/superhakuto/) · [鸟取县运行计划入口](https://www.pref.tottori.lg.jp/hakuto/) · [JR 西日本预约英语站](https://www.westjr.co.jp/global/en/ticket/overview/) · [日语 e5489 指南](https://www.jr-odekake.net/goyoyaku/e5489/) · [繁中预约入口](https://www.westjr.co.jp/travel-information/tc/tickets-passes/) |
| 同名列车消歧 | 鸟取县另列 JR 山阴本线米子至鸟取一带运行的柯南主题列车。本页原来的 `Koe Line` 与 `スーパー白鳥／超級白鳥` 均已从三语详情去除。 | [鸟取县山阴本线主题车](https://www.pref.tottori.lg.jp/238624.htm) · [JR 西日本 Super Hakuto 车型](https://www.jr-odekake.net/train/s-hakuto/) |

## 三语修改对照

| 语言 | 标题和 H1 | Meta Description | 正文与依据 |
| --- | --- | --- | --- |
| 英语 | 标题 `Detective Conan Train \| Japan Lux Train` → `Detective Conan Train: Super Hakuto to Tottori \| Japan Lux Train`。原两个同名 H1 改为一个 `Detective Conan Train: Super Hakuto to Tottori`，正文列车名改作 H2，并保留原视觉样式。 | `A themed train decorated with Detective Conan characters for fans.` → `Ride the Detective Conan-themed Super Hakuto from Osaka or on select Kyoto services. Check stops for Tottori and Kurayoshi, find the themed timetable and reserve a seat.` | 将 `Koe Line`、`Limited special service` 与 2015 年替换为明确实体、起运日期、智头线、常见上下车站、指定席和车次核对指引。使用实际查询 `detective conan train`、`conan train` 及有少量证据的 Tottori 方向，避免将 Hakone 词当成该车路线。 |
| 繁中 | 保留 `名偵探柯南列車 \| Japan Lux Train` 与主 H1「名偵探柯南列車」。同名正文标题改作 H2。 | 保留「以名偵探柯南角色裝飾的主題列車。」 | 用准确区间、更换编组提醒和繁中订位入口替换「交流線（超級白鳥號）」及「限定特別運行」，保留「柯南列車」核心字词，区分山阴本线主题车。 |
| 日语 | 保留 `名探偵コナン列車 \| Japan Lux Train` 与主 H1「名探偵コナン列車」。同名正文标题改作 H2。 | 保留「名探偵コナンのキャラクターでデコレーションされた列車。」 | 将「交流線（スーパー白鳥）」改为智頭急行智頭線，说明个别京都、新大阪、倉吉班次，补 e5489 和官方主题时刻。精确查询样本未取得，保留现有 SEO 文案。 |

三语详情页继续使用原有 Hero、信息卡、来源和预约区域。繁中及日文仍输出原标题和描述。

### 发布前补充检查

- **年份。** `yearEstablished` 原为 2015，经共享数据传到三语列表卡，并由「Est.／開業／建於」显示。该条记录以柯南彩绘编组为实体，实际启用年份为 **2023**。三语列表卡和详情均读取同一字段，并改用明确表示主题服务启用的标签。 [JR 西日本启用公告](https://www.westjr.co.jp/press/article/2023/11/page_23787.html)
- **主图来源和版权。** 仓库 JPG 由提交 `33df54d` 加入，内嵌 `Picsum ID: 103`。Picsum 元数据指向摄影者 Ilham Rahmansyah 的 Unsplash 原图；原图页面显示拍摄地为美国亚特兰大、适用 Unsplash License。该照片为公园草地场景。三语 Hero 与对应列表卡已显示示意标记，卡片替代文本也标明示意。原图文件及分享图地址保留。本次只读取来源元数据，真实列车照片须取得适用网站和社交分享用途的授权后另行替换。 [Picsum 元数据](https://picsum.photos/id/103/info) · [Unsplash 原图](https://unsplash.com/photos/DwTZwZYi9Ww) · [Unsplash License](https://unsplash.com/license)
- **繁中译名。** 鸟取县官方繁中导览使用「特急超級白兔號」。繁中正文首次出现采用「特急超級白兔號（Super Hakuto）」，其后用「超級白兔號」，现有标题和 Meta Description 保留。 [鸟取县官方繁中导览](https://www.pref.tottori.lg.jp/secure/1169094/r7mankitsuguide_TC.pdf#page=1) · [鸟取县旅遊指南](https://www.tottori-tour.jp/zh-tw/prefecture/eastern-tottori/)
- **官方链接。** 旧 JR 西日本主题专题入口直连返回 404。三语「资料来源」改用返回 200 的 Super Hakuto 列车页，彩绘编组时刻仍使用鸟取县入口。三语官方预约入口均返回 200。 [JR 西日本现行列车页](https://www.jr-odekake.net/train/s-hakuto/) · [鸟取县时刻](https://www.pref.tottori.lg.jp/hakuto/)

## 上线前基线与观察

下表数值为 **点击／曝光 · CTR · 平均排名**。既有 GSC 导出截至 **2026-12-03（PT）**。14／28／56 天由两份精确网页图表逐日汇总，排名按曝光加权。日语只有全设备网页行，短窗口和精确查询保留缺失。上线日期确定后，用同样筛选冻结紧邻 D0 的 14／28／56 个完整日；下表为当前可保存的历史基线。

| 页面 | 90 天 | 14 天（11-20 起） | 28 天（11-06 起） | 56 天（10-09 起） |
| --- | --- | --- | --- | --- |
| 英语 | 15／509 · 2.95% · 6.91 | 1／73 · 1.37% · 6.94 | 4／153 · 2.61% · 6.81 | 9／361 · 2.49% · 6.91 |
| 繁中 | 8／111 · 7.21% · 5.74 | 1／24 · 4.17% · 6.72 | 1／39 · 2.56% · 5.85 | 2／66 · 3.03% · 6.02 |
| 日语 | 1／6 · 16.67% · 8.67 | 缺失 | 缺失 | 缺失 |

英语重点词 90 天为 `detective conan train` 0／91 · 0% · 6.01、`conan train` 2／36 · 5.56% · 7.25；`conan train tottori` 0／2 · 0% · 7.00。繁中保护词 `柯南列車` 为 5／53 · 9.43% · 3.74。按原精确 URL 过滤单列这些词，并同时记录可见查询覆盖。原移动明细和历史 GA4 存在已记录的口径限制，日语与缺失维度未填零。 [数据覆盖及 GA4 待补证](PHASE_5_SEO_ANALYSIS.md)

| 上线后观察点 | 记录与判定 |
| --- | --- |
| D+14 | 用第一个完整上线日开始的 14 天与等长基线对照。核实三语 200、canonical、`hreflang`、GSC 抓取日期和索引状态，保存英文实际标题与摘要样本。查看三语点击、曝光、CTR、平均排名及核心查询的可见覆盖。 |
| D+28 | 对比 28 天英语核心词与近似排名、设备、地区和未改同类页，单列繁中保护词和日语全页趋势。GA4 若取得修复后生产 Organic Search 数据，再并列自然会话与互动会话，避免延用未核实的历史行为。 |
| D+56 | 用 56 天同星期窗口和后半段 28 天复核持续性，单列主题编组活动、节假日、改点与曝光变化。确认英文查询改善是否持续、繁中保护词是否维持、日文事实是否仍有效。样本不足时延长观察，达到可比条件后再决定保留或调整。 |

## 主体修改的本地验收结果

- 独立临时目录使用生产分支构建条件运行 `npm run build`、`npm run type-check`、`npm run test:unit -- --run`，均通过。4 个测试文件合计 21 项通过，生成 159 个静态页面和一个 404 兜底。构建出现既有 Browserslist 数据过期提示。
- 以当前生产版本的构建为对照，159 页的 URL、canonical、语言替代、索引指令、分享图、预加载和 CSS 一致。仅英文试点页的 title／description 及对应 OG、Twitter 字段改变。Sitemap URL 和语言替代一致，`lastmod` 继续按原构建时间规则生成。robots.txt、重定向、Pages Function 路由清单与 404 HTML 等效。
- 在 1366×900 和 412×823 的本地 Chrome 共完成 14 次内容检查，覆盖三语直达、切换及刷新抽样。核对唯一主 H1、正文、三处官方入口、canonical 和语言替代，检查原始／客户端标题和描述一致，未见横向溢出。三个首页和其余四组共 12 个详情页的渲染文本、标题层级与链接逐页比对一致。
- GA4 代码、配置和事件触发逻辑保持原样，英文页的正常页面浏览将采用新的文档标题。浏览器验收在回环地址进行并阻断分析请求。本地检查覆盖原有 Pages Function 单测；Cloudflare 与 Google 线上行为留待另行批准发布后验证。

## 发布前最终回归

- 补充年份、示意标签、繁中译名及官方链接后，重新完成生产构建、类型检查与全部 21 项单测。159 个静态页的规范 URL、语言替代、索引、Sitemap 项、robots、跳转及 404 保持一致，只有英文柯南页的标题、描述及对应 OG／Twitter 文案发生 SEO 字段变化。
- 桌面和移动 Chrome 通过三语直达、切换及刷新检查。三语首页柯南列表卡显示带口径的 2023 年、可见图片示意标签及相符的替代文本，图片延迟加载仍开启。其余四组的 12 个详情页及三个首页除柯南卡片外的主要内容通过对照。五个官方链接直连均返回 HTTP 200。
