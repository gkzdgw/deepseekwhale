# deepseekwhale · 次元之家

[简体中文](README.md) · [Latest download](https://github.com/gkzdgw/deepseekwhale/releases/latest) · [Changelog](CHANGELOG.md) · [Report a bug](https://github.com/gkzdgw/deepseekwhale/issues/new?template=bug_report.yml) · [Contribute](CONTRIBUTING.md)

**deepseekwhale** is a virtual pet and life simulation game for the DeepSeek Harness (DSH) Web interface. Keep a whale companion in the corner of the work page, raise calves in the aquarium, teach them new skills and decorate a seaside attic. Adult residents can go on to explore ten different worlds.

| Plugin | Guide version | Requirements | Licensing |
| --- | --- | --- | --- |
| `dsh-dim-womb` | [v0.18.0](https://github.com/gkzdgw/deepseekwhale/releases/tag/v0.18.0) | DSH Web and Node.js 22+ | [MIT for code](LICENSE) · [Artwork terms](ARTWORK.md) |

**New to the plugin?** On Windows, choose `deepseekwhale-<version>.zip` under **Assets** on the [latest release](https://github.com/gkzdgw/deepseekwhale/releases/latest). Extract the entire ZIP and run `install.cmd`. GitHub's automatic source archives require a separate packaging step.

The plugin UI is in Chinese. This guide pairs the controls you need with their on-screen labels.

[Install](#installation) · [First steps](#first-steps) · [Home](#home-and-companionship) · [Life simulator](#life-simulator) · [Academy](#academy) · [Shop](#shop-and-prices) · [Privacy](#usage-and-privacy) · [Saves](#managing-saves) · [Troubleshooting](#troubleshooting)

## Screenshots

These v0.18.0 captures use fictional residents and a sample game balance. Select an image to see it at full size. If you are reading an extracted package, [open the full guide on GitHub](https://github.com/gkzdgw/deepseekwhale/blob/main/README.en.md) for images and contribution documents.

[![Two residents in the harbor attic with furniture controls, a daily event and an invitation to visit](docs/screenshots/haven.jpg)](docs/screenshots/haven.jpg)

| Academy · Harbor shopping street | Life simulator · World selection |
| --- | --- |
| [![Adult residents beside the shop and family inventory](docs/screenshots/academy.jpg)](docs/screenshots/academy.jpg) | [![World cards, a character profile and an exploration checklist](docs/screenshots/worlds.jpg)](docs/screenshots/worlds.jpg) |

<details>
<summary>Work mode companion and quick menu</summary>

[![Companion menu for changing the resident, size and visibility](docs/screenshots/pet.jpg)](docs/screenshots/pet.jpg)

</details>

## Installation

Make sure DSH Web starts successfully. Check `node --version` in a terminal. The plugin declares Node.js 22 or later. Your DSH build may have its own requirements. Choose one of the following installation methods.

### Windows ZIP

1. Download the versioned ZIP from [Releases](https://github.com/gkzdgw/deepseekwhale/releases/latest) or get the [v0.18.0 installer](https://github.com/gkzdgw/deepseekwhale/releases/download/v0.18.0/deepseekwhale-0.18.0.zip).
2. Extract all files. Keep `install.cmd`, `install.mjs` and exactly one versioned plugin TGZ in the same directory. Double-click `install.cmd`.
3. The installer copies the TGZ to `local-packages/` under the DSH home directory. Before invoking the DSH CLI, it backs up any existing `package.json`, `pnpm-lock.yaml` and `cordis.patch.yml` in the Web profile. These backups do not include browser saves.
4. Restart DSH Web and open the link printed by the launcher. Look for **工作** (Work) and **次元之家** (Family) in the title bar.

### DSH CLI

Download the [v0.18.0 TGZ](https://github.com/gkzdgw/deepseekwhale/releases/download/v0.18.0/dsh-dim-womb-0.18.0.tgz). Run the command from the download directory, adjusting the filename if you have a different version. Then restart DSH Web.

```sh
dsh plugin --profile web add ./dsh-dim-womb-0.18.0.tgz
```

### Build from source

Check out the [v0.18.0 source](https://github.com/gkzdgw/deepseekwhale/tree/v0.18.0) or clone this repository. In the directory with `package.json`, run the commands below. Install the resulting TGZ with the CLI command above, using the filename that npm prints.

```sh
node --test
npm pack --ignore-scripts
```

### Updates and compatibility

The v0.18.0 plugin was tested on Windows with DSH Web 0.3.0-rc.2 and Chrome. Version 0.12.19 fixed a 403 error when switching to Family on DSH Web 0.3. It uses the owner's authenticated DSH identity and retains the earlier authorization interface.

Before an update, [export your save](#managing-saves) and close older tabs. Install the new package, restart DSH Web and reopen it in the same browser profile using the same protocol, host and port. Press **Ctrl + F5** if the old interface persists. Keep the site's stored data.

## First steps

1. Switch to **次元之家 → 总览** (Family → Overview). Select the caretaker portrait to see the heart gauge. It fills by one percentage point for every two units, up to 200. In a new game the default capacity is 200 and the starting threshold is 180. You can adjust both values separately.
2. Select **开始孕育** (Start) once the threshold is reached. The default wait is 24 hours, including time away. **设置 → 孕育时长** lets you set the next wait from one minute to 365 days. Starting a pregnancy locks in its due time.
3. Open **水族馆** (Aquarium). With rice in stock, select **投喂一份** or click the water. To buy more, enter a quantity and select **购买白饭**. After 30 servings, find the resident in **成长学堂 → 水下乐园**.
4. Open **学堂商店** to buy teaching items. Select a resident to inspect their growth dates, stats and shared inventory. Choose an item and select **使用 1 份**. Alternatively, leave passive development enabled.
5. Visit **家园 → 陪伴** to set up the work companion. You can preview world cards in **家园 → 人生模拟** before your first resident reaches adulthood.

When DSH has focus, **Ctrl + Shift + F8** returns to Work and **Ctrl + Shift + F9** opens Family. You can hide the shortcut hints in **设置** (Settings).

## Home and companionship

- **Work companion** — Drag the character within DSH Web to reposition her, or click to pat her head. Right-click or select **···** to switch companions, adjust the size, choose quiet mode or hide the companion. To show or reposition her again, open **家园 → 陪伴**. She stays inside the DSH Web page.
- **Family visits** — Choose the whale mother or a graduate as your companion. Nine resident temperaments influence idle movements, responses and favorite activities. Invite a relative for 15 minutes or turn off spontaneous visits.
- **Automatic care** — **自动培养** is off by default. Choose residents, subjects, the highest allowed item tier, lesson count, optional rice feeding and how much stock to keep. The plan runs when enabled and at most once per local date while Work or Family is open. It skips missed days, respects stamina and mood, and uses existing stock only. It never shops or spends hourglasses. Importing a save pauses the plan.
- **Decorating and clothing** — In **装修**, drag furniture or use the arrow keys. Store or reposition pieces and choose one of three lighting schemes. In the living room, water the flowers, switch the lamp, play a short tune or read. **衣橱** starts with two of six outfits. Unlock the rest by patting a head, reading together, taking a photo and completing a daily event.
- **Memories** — Residents remember days together, head pats and shared activities. Choose a daily event outcome or leave the choice to your family at the next day change. **家庭日记** keeps 120 entries, with first milestones recorded separately. **纪念日** tracks birthdays and graduations plus up to 24 custom dates. **家庭相册** holds up to 36 scenes and exports PNGs. A full album keeps your old pictures.

## Life simulator

In **家园 → 人生模拟**, choose an adult. Her profession, temperament and grades shape her story. Pick any of ten worlds or choose a random trip, which favors worlds that resident has yet to finish. The four cards added in v0.18.0 offer free previews.

| World | Setting | First dilemma or premise |
| --- | --- | --- |
| 星环驿站 · Ring Station | Science fiction | A jump costs a memory. Which one would you back up? |
| 云岫仙山 · Mount Yunxiu | Cultivation fantasy | A spiritual root grows from keeping a promise for ten years. |
| 万页王国 · Kingdom of Pages | Magic | Every spell costs a new story, and every story has lost its last page. |
| 晴汐町 · Clear Tide Town | Animation | The last train lets animated characters step off the screen for one minute. |

These four worlds add 12 decisions, 24 chance encounters and 20 endings. A choice at 22 returns at 51. The other six worlds remain available in the selector.

Choose a path at ages 22, 35 and 57 or let the resident decide and read her letter at 80. Progress saves between choices. Each resident can keep the current life and one favorite. **珍藏这个结局** preserves an ending before a replay replaces the current life. Each adult's first run is free. A replay costs one million game Tokens by default, adjustable under **探索图鉴 → 重开价格**. A replay leaves the resident's actual growth, career and grades intact.

## Academy

### Stages and stamina

The last three columns give maximum stamina at each mood level. A habitat page shows up to four residents. You can switch between residents of the same habitat at the top of a profile. Speech bubbles indicate mood and stamina.

| Stage | Habitat | Default progression | Mood 46–100 | Mood 21–45 | Mood 0–20 |
| --- | --- | --- | ---: | ---: | ---: |
| Calf | 幼鲸水族馆 | 30 rice servings complete the first 20 growth days | 6 | 5 | 3 |
| Chibi | 水下乐园 | 20 more growth days | 6 | 5 | 3 |
| Teen | 少女寝室 | Two terms of 30 growth days each | 12 | 11 | 6 |
| Adult | 海港商街 | Independent life, with a 24-hour home visit every seven days | 18 | 17 | 9 |

You can adjust stage lengths in Settings. Calves still need all 30 servings. Elapsed time and hourglasses advance growth. Exhausting stamina, finishing daily lessons or playing in the aquarium does not move a transition date forward. Since v0.12.17, older earned progress is preserved without adding further practice days.

### Lessons, rest and graduation

- Each resident has a birth affinity for nine attributes. Enable the preferences display in Settings to inspect it. Attributes cap at 100. Basic items cost two stamina points, advanced items three. A disliked lesson costs one extra point and lowers mood by 6 or 12.
- Mood starts at 80 and recovers 5 points per 24 hours. At 20 or below, lessons normally pause. From the chibi stage, residents can have one mood dish and one stamina dish each local day before resting.
- After three lessons or with less than two stamina points left, the resident rests. The normal reset is at local midnight. An hourglass restores stamina and actions across every page of the **current habitat**, refreshes the mood dish allowance and advances growing residents by the selected number of days, one by default. A low-mood resident can then study if enough stamina remains. Extra mood dish allowances do not stack.
- Passive development is on by default. After the nursery, every four days of eligible passive study grant one foundation point and one specialty point, up to 30 times. This costs no game Tokens. Passive growth alone leads to grade C. This system is independent of inventory-based automatic care.
- The teen and adult stages each have 19 portraits. Birth affinity, actual learning and extra meals influence the route. Graduation locks the route and score. Knowledge, art and fitness contribute 70% of the 300-point maximum. Sensitivity, poise, charm, strength, perseverance and responsibility contribute 30%. Grades run from S through A, B and C. Existing diplomas retain their scores.

## Shop and prices

**Game Tokens** are virtual currency. The game can credit local DSH usage. Feeding, training, decorating and simulating lives do not send model requests. Native DSH messages, including a message sent from the **和鲸鱼妈妈聊聊** chat starter, follow your configured model's normal usage rules.

Buy in bulk from **学堂商店**. The 81 training items cover nine attributes across nine tiers. Use the family backpack (**家庭背包**) or search in a resident's profile. Filter by category or tier and enable **仅显示当前可用** for usable items.

| Item | Default price in game Tokens | Notes |
| --- | ---: | --- |
| Rice | 10,000 | Calves only. The aquarium and shop share stock. |
| Hourglass | 100,000,000 | Also sold in the academy header. Adjust the number of days in **物价设置**. |
| Teaching item | 100,000 at tier 1 | Tiers 1–2 train one attribute, 3–6 train two and 7–9 train three. |
| Mood dish | 150,000 at tier 1 | Available from the chibi stage. |
| Stamina dish | 20,000 at tier 1 | Available from the chibi stage. |

For tiered items, each successive default price is nine times the previous one. **物价设置** accepts full integers up to 10 trillion, with a live preview. Amounts use Chinese units of 10,000 (万), 100 million (亿) and one trillion (兆). For example, 3,199,400,000 appears as **31.994 亿**. Display conversion does not round the amount charged. Bulk totals outside the safe integer range require a smaller quantity.

When old prices match earlier defaults, the migration treats them as defaults, even if you entered that value yourself. Other custom prices, existing items and credited rewards are retained.

## Usage and privacy

**Daily usage.** With **跟随 DSH 用量** enabled, the Family page polls the host about every three seconds and syncs when you return. It prefers daily Token increments in the local cost meter. Before a meter baseline exists, it can use increases in the rolling output count from the token monitor. Turning off usage tracking stops usage credits. The Family page still requests activity status.

**Historical reward.** Select **成长学堂 → 领取历史账单奖励**, review the estimated amount and confirm to claim once per save. The button then disappears. CNY 10 in recorded spending converts to 100 million game Tokens. This is an in-game estimate. The reward flow does not charge your account.

| Location | What the plugin uses |
| --- | --- |
| Browser storage | Residents, inventory, game balance, diary, anniversaries, album scenes, simulation progress and reward status. Albums reconstruct game art without capturing work conversations. |
| `data/dsh-dim-womb/settings.json` | Capacity, pregnancy threshold and duration are also saved on the DSH host. Browsers sharing that DSH home can see these settings. |
| `storages/cost-meter/ledger.json` | Daily Token totals and historical spending. The host prefers `costCny` and estimates legacy USD `cost` entries using a locally saved exchange rate. |
| `data/dsh-token-monitor/request-details.jsonl` | Timestamps and output counts from the tail of the file. If unavailable, modification times under `sessions/` can indicate activity but cannot supply Token counts. |

File paths are relative to `DSH_HOME`, which defaults to `.dsh` under the host user's home directory. If you use DSH over a LAN, these files are on the DSH machine. The game save stays in the visiting browser.

The reward endpoint reads the ledger without changing it. It returns a summary to the browser, does not need an API key and does not upload the ledger to a third party. Missing records, invalid amounts or a missing required conversion rate prevent a reliable claim. A disabled meter cannot reconstruct spending it never recorded. The once-per-save flag belongs to a local game and is not an account-level entitlement.

## Managing saves

- **Continue** in the original browser profile and at the same DSH origin. Clearing site data removes the browser save.
- **Move or back up** under **设置 → 跨电脑存档**. Export and copy the code. Paste it into the same section on the destination, select **预览导入** and verify the family name, resident count and balance. Confirming replaces the current save and settings. Export a backup first.
- The code includes game data such as inventory, pregnancy progress, notes, anniversaries, album scenes and simulated lives. It carries only the claimed flag for the historical reward. Import establishes a fresh usage baseline and pauses automatic care. The code is compressed and **not encrypted**. Keep it private.
- **Reset** under **设置 → 重置次元之家** requires confirmation. It clears game progress, inventory, balance and the claim flag, and restores game defaults. DSH conversations and the source ledger remain intact.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Installer cannot locate DSH | From the extracted directory run `node install.mjs "path/to/dsh/lib/bin.js"` with the actual file path, or set `DSH_CLI` to that file. |
| No mode buttons | Check that the installer and running host use the same `DSH_HOME` and `web` profile. Restart DSH Web and refresh. |
| 401, 403 or a return to Work | Open the current owner's launch link, then check your version. Never publish the link with its access token. |
| Save seems missing | Check the browser profile, protocol, hostname and port. Try exporting from the old address before resetting anything. |
| Reward missing or usage stalled | Check the claim status, usage toggle and relevant host files. The reward needs a valid cost-meter ledger. |
| Companion hidden | Open **次元之家 → 家园 → 陪伴** to enable or recenter her, then switch back to **工作**. |

## Feedback, credits and licensing

Search [Issues](https://github.com/gkzdgw/deepseekwhale/issues) or [file a bug](https://github.com/gkzdgw/deepseekwhale/issues/new?template=bug_report.yml). Include a short reproduction and redact all private details. See [Security](SECURITY.md), [Contributing](CONTRIBUTING.md), the [Changelog](CHANGELOG.md) and [all releases](https://github.com/gkzdgw/deepseekwhale/releases).

Created by **lightdream-gkdzgw** with assistance from GPT. Project code is available under the [MIT License](LICENSE). The author created the artwork or generated it with AI assistance. Artwork and screenshots may accompany and illustrate this project and are excluded from MIT. See [Artwork terms](https://github.com/gkzdgw/deepseekwhale/blob/main/ARTWORK.md).
