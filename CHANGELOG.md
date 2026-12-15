# 版本记录 · Changelog

[中文使用说明](README.md) · [English guide](README.en.md) · [GitHub Releases](https://github.com/gkzdgw/deepseekwhale/releases)

本页按 GitHub 正式发布的时间倒序整理，日期采用 UTC。版本号链接到原始发布说明与附件。旧版条目描述当时的行为，现行数值请查阅使用说明。v0.13 至 v0.16 的规划内容合并在 v0.17.0 发布。此处不为未单独发布的版本补造记录。

Dates are GitHub publication dates in UTC, newest first. Each version links to the original notes and downloads. Historical behavior may differ from current settings. The roadmap items for v0.13 through v0.16 shipped together in v0.17.0.

## 未发布 · Unreleased

- 补充代码许可证、独立美术范围、中英文文档、实机截图、贡献指南和问题表单。游戏版本仍为 v0.18.0。
- Added the code license, separate artwork terms, bilingual guides, screenshots, contribution guidance and a bug form. The game remains at v0.18.0.

## 下载说明 · Downloads

每个版本的 Windows 安装包使用 `deepseekwhale-版本号.zip`。从 v0.12.15 起，发布页也单独提供 `dsh-dim-womb-版本号.tgz`。GitHub 的自动源码归档需自行打包。

All releases provide a versioned Windows ZIP. From v0.12.15 onward you can also download the plugin TGZ directly. GitHub's automatic source archives require a separate build.

## 家园与人生模拟 · Home and life simulation

| 版本 / Release | UTC | 中文 | English |
| --- | --- | --- | --- |
| [v0.18.0](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.18.0) | 2026-12-15 | 人生模拟扩展至 10 个世界。新增星环驿站、云岫仙山、万页王国和晴汐町，提供场景预览与 20 个专属结局，保留旧世界编号和进度。 | The simulator grew to ten worlds. Four new destinations added previews and 20 endings. Existing world IDs and progress stayed intact. |
| [v0.17.0](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.17.0) | 2026-12-15 | 合并推出工作桌宠、串门、自动培养、日记、阁楼装修、换装、纪念日和相册。成年家人可以探索首批六个世界、重开并珍藏结局。 | Introduced work companions, visits, automatic care, diary events, decorating, clothing, anniversaries and photos. The first six simulated worlds included paid replays with game Tokens and a favorite ending. |

## 兼容性、成长与物价 · Compatibility, growth and economy

| 版本 / Release | UTC | 中文 | English |
| --- | --- | --- | --- |
| [v0.12.19](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.19) | 2026-12-14 | 修复 DSH Web 0.3 切换家庭模式时的 403 和退回工作界面问题，保留旧版验证接口。 | Fixed 403 responses and unexpected returns to Work on DSH Web 0.3 while retaining earlier authorization support. |
| [v0.12.18](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.18) | 2026-11-23 | 修复普通 HTTP 主机名或局域网地址下存档能预览却无法确认导入或重置的问题。保留 DWH1 存档兼容性。 | Fixed import confirmation and reset on HTTP hostnames and LAN origins. Existing DWH1 saves remained compatible. |
| [v0.12.17](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.17) | 2026-11-21 | 体力或上课次数耗尽、幼鲸嬉水不再额外推进成长日期，已有进度保留。 | Exhaustion, using the last lesson and calf play stopped adding a growth day. Previously earned progress was retained. |
| [v0.12.16](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.16) | 2026-11-20 | 物价、余额、奖励和导入预览统一按万、亿、兆精确显示，保留整数输入和实际扣费。 | Added exact four-digit grouping units to prices, balances, rewards and import previews without changing charges. |
| [v0.12.15](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.15) | 2026-11-20 | 历史奖励支持人民币与旧美元账单混合记录及本地汇率校验。默认档价改为逐档九倍，沙漏改为 1 亿。新增独立 TGZ 下载。 | Added mixed CNY and legacy USD reward handling with local rate checks. Default tiers became nine times the preceding tier and hourglasses cost 100 million game Tokens. Added standalone TGZ downloads. |

## 界面与日常互动 · Interface and daily routines

| 版本 / Release | UTC | 中文 | English |
| --- | --- | --- | --- |
| [v0.12.14](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.14) | 2026-11-20 | 增加按阶段区分的互动表情与 WebP 缓存。少女和成年住民正常体力上限调整为 12 和 18。 | Added stage-specific portrait reactions and cached WebP assets. Normal stamina caps rose to 12 for teens and 18 for adults. |
| [v0.12.13](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.13) | 2026-11-20 | 四个阶段的地图增加心情和体力气泡，档案立绘响应抚摸与课程偏好。调整部分阶段体力。 | Added mood and stamina bubbles, touch and lesson reactions, and stage-specific stamina adjustments. |
| [v0.12.12](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.12) | 2026-11-20 | 修复使用沙漏后心情料理仍显示已吃的问题，兼容已有的当日记录。 | Fixed mood dish eligibility after an hourglass, including saves with an existing same-day record. |
| [v0.12.11](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.11) | 2026-11-20 | 明确游戏 Token 的虚拟货币属性，允许在档案顶栏切换同一地图中的住民。 | Clarified virtual currency labels and added resident switching within a habitat from the profile header. |
| [v0.12.10](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.10) | 2026-11-20 | 模式按钮旁增加可在设置中关闭的快捷键提示。 | Added optional shortcut hints beside the mode buttons. |
| [v0.12.9](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.9) | 2026-11-20 | 新增工作与家庭模式快捷键。修复低心情住民使用沙漏后无法上课的问题，并增加时间流逝动画。 | Added mode shortcuts and a time-passage animation. Residents with low mood could study again after using an hourglass. |
| [v0.12.8](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.8) | 2026-11-20 | 沙漏扩展到当前地图所有分页，恢复体力与行动次数，为成长中的住民推进设定天数。 | Extended the hourglass to every page of the active habitat. It restored actions and advanced growing residents. |
| [v0.12.7](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.7) | 2026-11-20 | 成长学堂标题栏新增沙漏库存、单价与批量购买入口。 | Added hourglass stock, unit price and bulk purchase controls to the academy header. |

## 养成与存档 · Growth and saves

| 版本 / Release | UTC | 中文 | English |
| --- | --- | --- | --- |
| [v0.12.6](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.6) | 2026-11-20 | 按自然日恢复体力与料理额度，教材卡标明体力消耗。 | Moved stamina and meal allowance resets to the local day and displayed lesson stamina costs. |
| [v0.12.5](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.5) | 2026-11-20 | 家庭背包与住民档案根据实际库存显示分类、属性和档位。 | Made inventory filters follow the items actually owned. |
| [v0.12.4](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.4) | 2026-11-20 | 物价设置将白饭、沙漏与推进天数集中在分档物价上方。 | Grouped rice, hourglasses and time settings above tier prices. |
| [v0.12.3](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.3) | 2026-11-20 | 加入存档码导出、跨电脑预览与导入，迁移后重新建立本机用量起点。 | Added portable save codes, import previews and a new usage baseline after migration. |
| [v0.12.2](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.2) | 2026-11-20 | 更新爱心投影与地图导航，修复账本用量结算，加入需确认的重置操作。 | Updated the heart display and habitat navigation, fixed ledger crediting and added a confirmed reset. |
| [v0.12.1](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.1) | 2026-11-20 | 在住民档案内筛选、查找并使用家庭背包物品。 | Added a searchable, usable family inventory inside resident profiles. |
| [v0.12.0](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.12.0) | 2026-11-20 | 当前仓库最早的公开发行版。支持批量购买白饭，吃满 30 份进入 Q 版阶段。 | Earliest public release in this repository. Included bulk rice purchases and the transition to the chibi stage after 30 servings. |
