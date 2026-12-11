# Phase 6 · 樱岛交通指南本地验收

**2026-12-11 JST**。本地分支 `feature/phase-6-sakurajima-guide`，基于德岛已验收的预览提交 `598e437dfad2b5fdf09f6e890e4f5d272237e1e3`。本分支尚未提交、推送或部署。

## 内容、来源与范围

沿用 `/tram/sakurajima-railway`、`/ja/tram/sakurajima-railway`、`/zh-tw/tram/sakurajima-railway`。移除未经证实的观光铁路线路、运营者、1974 年和固定时段。保留 canonical、hreflang、现有索引及 Sitemap 收录。Title 使用下表 H1 主体加原有站名后缀。

| 语言 | H1 原值 → 候选 | 候选 Meta Description |
| --- | --- | --- |
| EN | Sakurajima Scenic Railway → Getting to Sakurajima: Tram, Ferry and Island Bus | Take the Kagoshima tram to the ferry terminal, cross to Sakurajima and find the Island View bus for travel around the island. |
| JA | 桜島観光列車 → 桜島への行き方：市電・フェリー・周遊バス | 鹿児島市電の水族館口から鹿児島港へ。桜島フェリーと、桜島港発の周遊バスへの乗り継ぎをご案内します。 |
| 繁中 | 櫻島觀光列車 → 櫻島交通指南：市電、渡輪與環島巴士 | 搭鹿兒島市電到水族館口，步行至鹿兒島港轉搭櫻島渡輪，抵達後查詢島內環島巴士。 |

1. **鹿儿岛市电接驳。** 从鹿儿岛中央站前乘往鹿儿岛站前方向的市电，在水族馆口下车，步行至鹿儿岛港樱岛渡轮码头。 [鹿儿岛市交通局路线](https://www.kotsu-city-kagoshima.jp/wp/timesearch/rosen_list.php?syubetuId=1) · [鹿儿岛市码头及步行指引](https://www.city.kagoshima.lg.jp/sakurajima-ferry/access/noriba-akusesu.html)
2. **樱岛渡轮。** 鹿儿岛港乘船至樱岛港，提供官方乘船和时刻入口，提醒单独核实回程与当日公告。 [官方乘船指引](https://www.city.kagoshima.lg.jp/sakurajima-ferry/howtouse/hajimete.html) · [定期渡轮时刻](https://www.city.kagoshima.lg.jp/sakurajima-ferry/koro-jikoku/timetable.html)
3. **岛内巴士。** Sakurajima Island View 从樱岛港发车，经樱岛西侧赤水展望广场与汤之平展望所等站回到樱岛港。正文说明在樱岛港换乘并核对回程，未写固定票价、时刻或接驳保证。 [鹿儿岛市岛内环线](https://www.city.kagoshima.lg.jp/sakurajima-ferry/kanko/airandobyu.html) · [鹿儿岛市交通局路线图及说明](https://www.kotsu-city-kagoshima.jp/en/e-sakurajima-tabi/)

## 技术及验收

- 复用德岛已有的 `transport_guide` 类型、首页分组、站内搜索、分类和静态正文机制。樱岛退出真实列车列表、预约筛选及列车推荐。给原指南类型增加一个可选的同语言相关列车链接，用于樱岛页面指向已有鹿儿岛市电详情。鹿儿岛市电页面未改。
- 樱岛三语 locale、共享条目和指南测试已更新，正文、首页与分享图使用项目原创示意 PNG，旧 JPG 无页面引用。指南页未增加列车结构化数据。GA4、隐私和 Cloudflare 代码保持原样。
- 类型检查、正式构建、`git diff --check` 通过。Vitest **10 文件、42 项通过**，其中三项为樱岛测试。主 JS 从 402.63 kB（gzip 139.01 kB）到 408.81 kB（gzip 140.85 kB）。已有 Browserslist 数据偏旧提示保留。
- 静态对照保留 **162 个有效页面、404 回退和 159 条 Sitemap**。Sitemap、robots.txt、历史重定向和 Functions 路由文件逐字节一致。除三语樱岛和首页外，其他 157 份 HTML（含 404）排除构建资源指纹及德岛三页由可选链接产生的空 Vue 注释后与基准一致。首批五组、松本、德岛可见内容及元数据保持原样。
- Chrome 1365×900 及 390×844 验证三语搜索、指南分类、地区与预约筛选、示意图、页面导航、语言切换及相关鹿儿岛市电入口。无横向溢出、hydration 或运行错误。本地非正式域预置同意后无 GA4 请求。

冻结 GSC 仍为 2026-09-05 至 2026-12-03 PT。樱岛可见 0 点击／16 曝光，日文缺失。后续获批发布后再按实际日期建立等长观察期，先复核运营公告、预览索引和生产回滚目标。樱岛分支包含尚未生产发布的德岛候选，正式放行需先确定德岛上线和后续变更顺序。首批五组原观察计划保持原样。
