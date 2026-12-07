# GA4 统计与隐私规范

## 当前实现与事件口径

[index.html](../index.html) 异步加载 Google tag `G-GVZ3TLJP5R`，初始化 `dataLayer` 并设置 `send_page_view: false`。第四阶段候选版由 [Vue Router](../src/router/index.ts) 的成功导航钩子同步更新语言和 [页面 head](../src/seo/documentHead.ts)，并经 [pageView.ts](../src/utils/pageView.ts) 用同一份元数据发送手动 `page_view`。

预览和本地环境仅维护可检查的 `dataLayer` 队列。只有 `https://japanluxtrain.com` 才加载 Google tag 并初始化正式数据流。预览验收应同时确认本地事件参数与计数正确、浏览器没有 Google tag 或 GA4 收集请求。

| 事件 | 当前触发与参数 | 后续验收口径 |
| --- | --- | --- |
| `page_view` | 首访和有效路径变化各入队一次。切换语言、浏览器前进或后退按导航结果计数；重复点击、失败导航、仅查询/锚点变化和 404 不计入。`page_title` 来自当前页面元数据，`page_path` 为规范路径。 | `page_location` 去掉锚点及非允许名单的查询项，保留标准 UTM 和 Google 广告点击标识。首访携带浏览器 referrer，之后使用上一条已跟踪页面的 URL，同样仅保留上述参数。实际归因和既有报表维度由后台验收。 |
| `view_tram_detail` | [TramCard](../src/components/TramCard.vue) 点击时写入 `tram_id`、`tram_name`、`tram_name_ja`、`tram_category`、`locale`、`target_path`。`target_path` 当前无语言前缀。 | 指标定义为列车卡点击。用符合约定的目标路径表达语言，事件应可与同一动作产生的 `page_view` 区分。直接落地、目录链接、返回等详情浏览以已验收的 `page_view` 衡量。 |

负责人确认 Japan Lux Train Web 的增强型衡量已开启，浏览器历史记录触发页面更改选项也打开。它可独立于 `send_page_view: false` 触发，所以手动和自动渠道存在重叠条件。历史重复量和其他标签仍需用 DebugView 或入库数据核实。应用最终以 Vue Router 手动事件为唯一页面浏览来源，保留其他增强型衡量。 [Google GA4 页面浏览说明](https://developers.google.com/analytics/devguides/collection/ga4/views)

## 上线所需人工设置

1. 发布获批后、推送生产分支之前，在 GA4 打开「管理 → 数据收集和修改 → 数据流 → Japan Lux Train Web（`G-GVZ3TLJP5R`）」。
2. 打开「增强型衡量」的齿轮，进入「网页浏览」的高级设置，仅取消勾选「根据浏览器历史记录事件判断的页面更改」，保存并记录时间和操作者。保留增强型衡量总开关和其他现有选项。旧生产代码已有手动入队，关闭历史监听后仍有基础页面浏览。
3. 在允许的调试环境或正式部署后用 Tag Assistant/DebugView 检查首次访问、导航、重复点击、切语言、返回、前进与来源参数，确保同一次切页只发一条，标题与 URL 一致。检查是否还有其他注入标签在发送 `page_view`。本阶段本地浏览器屏蔽了 Google tag，只验证应用事件队列。
4. 若回滚代码，原版本仍有手动入队，默认继续保持历史监听关闭。恢复旧 GA4 设置需单独授权并重新验证，避免恢复两种触发途径。 [发布步骤](RELEASE.md)

## 统计与隐私要求

- 区分首次落地、页面切换、切语言、前进/后退、重复点同一链接及查询/锚点变化。记录 `page_location`、标题、语言、来源和事件次数。预览的队列测试先屏蔽 Google tag，真实事件可用经批准的测试数据流核对。生产 DebugView 用于核对获准的少量事件并记录调试时段，DebugView 本身不隔离生产收集。
- 页面路径、标题、着陆页和事件次数各有分组含义。对比前锁定具体维度、指标、渠道范围、日期、时区、标记或分组方法。事件或归因口径调整时记录生效日期并标注历史不可回填的范围。
- 只收集当前目标所需数据。事件参数、URLs、标题和调试输出不得包含姓名、邮箱、账号凭证或其他可识别个人的信息。核对非生产来源，使用脱敏或汇总证据，秘密与个人层级数据不得写入仓库。
- 当前仓库未见本站独立隐私政策或 Consent Mode 调用。需核对实际数据流、对外告知、用户同意和保留配置，再由项目负责人确认措施。技术基准详见 [PROJECT_AUDIT.md](PROJECT_AUDIT.md)。

## 异常流量调查

701 名用户的 1280×1200 分组互动率为 0%，来源仍未确认。保留原始数据，在 GA4 探索中按分辨率、主机名、来源／媒介、着陆页、浏览器、地区、时段和事件序列做可撤销对照。若已有且已获授权的边缘日志，可按同一周期比较请求模式，并标明日志和 GA4 的统计差异。记录分组条件、证据及仍可能的其他解释。禁止屏蔽这类流量、仅凭分辨率判定机器人或设置永久性统计过滤规则。基线数据见 [PROGRESS.md](PROGRESS.md)。
