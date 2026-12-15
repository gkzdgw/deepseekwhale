# 参与次元之家 · Contributing to deepseekwhale

[中文说明](README.md) · [English README](README.en.md) · [变更记录 / Changelog](CHANGELOG.md)

## 反馈问题

先在 [Issues](https://github.com/gkzdgw/deepseekwhale/issues) 搜索相同现象。已有问题可以补充最短复现步骤。新问题请填写 [Bug 反馈表](https://github.com/gkzdgw/deepseekwhale/issues/new?template=bug_report.yml)。功能建议或文档修正也可以[直接开一个 Issue](https://github.com/gkzdgw/deepseekwhale/issues/new)。

请说明插件与 DSH 版本、系统、浏览器、Node.js 版本、安装方式、操作步骤、预期与实际结果。说明使用的是新档还是旧档，以及问题出现的频率。只提供脱敏后的报错摘要。涉及漏洞、私密信息或凭据时，请使用[安全反馈流程](SECURITY.md)。

## 在本地验证

准备 Git、Node.js 22 或更高版本和 npm。在自己的仓库副本创建分支，进入含 `package.json` 的目录运行以下命令。

```sh
node --test
npm pack --dry-run --ignore-scripts
```

项目未声明需要安装的 npm 依赖。单元测试使用 Node.js 自带测试框架。需要验证界面时，使用 `npm pack --ignore-scripts` 生成 TGZ，按 [README 的安装步骤](README.md#安装) 在独立 DSH Web 环境中试用。使用临时 `DSH_HOME` 时，安装与启动须指向同一目录。另用独立浏览器配置或不同端口隔离浏览器存档，避免用正式档案测试导入、重置和扣费。

| 位置 | 适合从这里查找 |
| --- | --- |
| `lib/index.js` · `cordis.patch.yml` | 宿主注册、访问控制、静态资源、用量和配置接口 |
| `lib/client.js` · `assets/dashboard.js` · `assets/home.html` | DSH Web 接入、界面切换、游戏状态 |
| `assets/academy.js` · `assets/market.js` · `assets/catalog.js` | 课程、背包、商店与价格 |
| `assets/life.js` · `assets/haven.js` · `assets/companion.js` | 家园、相册与桌宠 |
| `assets/voyage.js` · `assets/destinations.js` · `assets/archive.js` | 人生模拟、世界编号、存档码 |
| `tests/` · `installer/` | 回归测试与安装程序 |

## 提交改动

1. 从最新的 `main` 创建分支。一个 PR 聚焦一个问题，说明原因、改动范围和验证结果。涉及界面时请用示例数据截图。
2. 代码变更请补充相关回归测试。涉及存档时请检查新旧档案、导入预览与刷新续玩。保留已有物品和世界编号，避免旧库存或珍藏指向其他内容。
3. 提交自己有权按 [MIT](LICENSE) 发布的代码。素材需单独说明作者、来源、生成工具或第三方许可，以及允许的使用和分发范围。请参阅[美术说明](ARTWORK.md)。
4. 用户可见的说明请同步中英文。提交前用 `git diff --cached` 检查文件及署名，排除本机配置、打包产物、日志、存档、账单和访问凭据。需要隐藏个人邮箱时，可使用 [GitHub 提供的 noreply 邮箱](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address)。

## Reporting a bug

Search [existing issues](https://github.com/gkzdgw/deepseekwhale/issues) first. Add a minimal reproduction to an existing thread or [file a bug report](https://github.com/gkzdgw/deepseekwhale/issues/new?template=bug_report.yml). For ideas or documentation corrections, [open a general issue](https://github.com/gkzdgw/deepseekwhale/issues/new).

Include the plugin, DSH, Node.js, OS and browser versions, installation method, exact steps, expected behavior and actual result. Mention whether the save was new or upgraded and how often it happens. Share a short, redacted error message. Follow [SECURITY.md](SECURITY.md) for sensitive reports.

## Development and pull requests

1. Fork the repository and create a branch from the current `main`. Use Git, Node.js 22+ and npm. No additional npm dependencies are declared. From the directory containing `package.json`, run `node --test` and `npm pack --dry-run --ignore-scripts`.
2. For a UI check, run `npm pack --ignore-scripts` and [install the TGZ](README.en.md#installation) in an isolated DSH Web profile. Use the same temporary `DSH_HOME` for installation and startup. Use a separate browser profile or port for a separate game save. Test imports, resets and spending with disposable data.
3. The host integration lives in `lib/`. The browser UI, game logic, catalog, save handling and art live in `assets/`. See `installer/` for packaging helpers and `tests/` for regression cases.
4. Keep the PR focused. Describe the problem, fix and checks performed. For UI work, attach screenshots made with sample data. For changes to saved state, test new and existing saves, import preview and resume after reload. Keep existing item and world indices stable.
5. Contribute only code you can release under [MIT](LICENSE). For visual assets, give the creator, source, any generation tools, licenses and permitted distribution scope. See [Artwork](ARTWORK.md). Update both language guides for user-facing changes.
6. Review `git diff --cached` and your commit identity. Exclude credentials, local settings, packages, private logs, saves and billing records. To avoid exposing a personal email address, see [GitHub's noreply instructions](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address).
