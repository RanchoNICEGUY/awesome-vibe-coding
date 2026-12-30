# 贡献指南 · Contributing

[English](#english) · [权利说明](NOTICE.md)

## 先判断是否值得收录

选一个真实任务，说明读者何时会用到这个工具，以及怎样判断结果符合预期。请先搜索仓库全名、旧名和同类工具。若已有接近的条目，请在 PR 中说清差异，例如能否离线运行、支持哪个平台、如何限制权限。相同上游保留一条，镜像和改名不重复计数。

用未登录窗口打开官方公开仓库，核对归属、默认分支、归档状态、README 和适用许可。只提交自己写的介绍和可公开复核的依据。请勿附上访问令牌、真实业务样本、私有地址或上游技能文件。

## 改一处数据，同步两种语言

在 [资源清单](data/resources.json) 的 `items` 中编辑条目，保留现有格式版本 `version`。同一条目同时提交中文 `zh` 和英文 `en`。两种语言可以采用不同说法，但适用范围、限制和测试结论应一致。

| 字段 | 填写方法 |
| --- | --- |
| `repo`、`name`、`category` | 用上游当前的 `owner/repo`、通用名称和一个现有分类键。仓库名不分大小写去重。 |
| `description`、`tip` | 各写一对中英文短句。前者讲具体用途，后者给一个可执行步骤或使用边界。 |
| `revision`、`readme`、`licensePath` | 记录核验时默认分支的 40 位小写提交号。填写该提交里的相对文件路径，保留大小写。 |
| `license` | 简述授权对象和例外。若许可按包或素材区分，指向说明范围的文件。无明确依据时标记待核。 |
| `updated`、`checked` | 分别是该提交的日期和实际复核日期。使用 UTC 的 `YYYY-MM-DD` 格式。 |

**核验程度**由 `level` 表示。读过上游说明、未运行工具用 `readme`。以合成样本或公开数据实测一项功能后才能用 `tried`，并填写 `test.version` 与中英文 `test.scope`。版本查询或页面可达不足以证明功能正常。许可范围待核用 `review`，仅供查阅。除 `tried` 外，`test` 均为 `null`。

**选择顺序**由 `priority` 表示。适合首次完成任务的选 `start`，解决特定需求的选 `extend`。许可待核时将 `review` 与 `hold` 配对，不纳入练习路线。

编辑 [练习路线](data/routes.json) 时保留稳定的 `id`。用 `title`、`goal` 和 `done` 说明练习和可观察的成功条件。在 `steps` 中，每一步用 `repo` 引用清单中的准确仓库名，用双语 `task` 描述动作。路线是练习建议，不能据此宣称整套工具已经联合实测。

## 提交前复查

在仓库根目录用 Node.js 22 或更高版本运行下方命令。第一条重建两份 README 和 `index.html`，将它们与数据一起提交。其余命令依次检查生成结果、运行离线测试并列出复核队列。打开本地页面，确认搜索、语言切换和修订条目。

~~~sh
node tools/build.mjs
node tools/build.mjs --check
node --test
node tools/review.mjs
~~~

- 首屏内容有变化时，清空搜索、筛选和收藏，分别打开 `index.html` 和 `index.html#lang=en`。手动更新 `web/preview.png` 与 `web/preview.en.png`（1210 × 805，缩放 100%）。只截目录本身。生成器和 CI 不会刷新截图。
- 联网运行 `node tools/links.mjs` 检查公开仓库主页。加 `--evidence` 还会核对指定提交下的说明和许可路径。脚本只检查 HTML 响应，许可内容仍需人工确认。
- 可选运行 `python3 -I -B tools/smoke.py`。需要 Python 3.9 或更高版本和可写目录。脚本从六个候选命令中选取已安装的工具，使用临时样本和本机回环地址。跳过项不计通过，全部跳过时返回失败。
- 在 PR 中写明变动原因、上游依据、实际执行的检查和未覆盖项。主分支推送和面向主分支的 PR 会触发离线 CI。联网任务仅从受信的 `main` 手动选择 `live` 运行。保留只读权限和固定提交号，勿引入密钥或执行清单中的上游代码。

## 维护与退出

`node tools/review.mjs --as-of YYYY-MM-DD --json` 可按给定日期输出队列。换成实际日期，或省略日期参数使用今天。脚本会跳过晚于指定日期才核验的记录。

1. 优先核实待确认的授权范围。入门项每 30 天、扩展项每 90 天复核。默认分支 730 天无提交时，用当前环境复查兼容性，避免仅凭日期判断项目停维。
2. 限流或超时后稍候再查。仓库迁移时，先确认原维护者指向新地址，再同步更新仓库名、提交、许可和路线引用。仅在重新核对后刷新 `checked`。
3. 对已归档、持续不可达、转为非公开或缺乏可信来源的条目，移除清单记录并修改相关步骤。若迁移后无法复现原测试，清除旧测试结论。重新收录时提供新的公开依据。

## English

### Propose a useful change

Start with a task and a result the reader can verify. Search existing names, former names and similar tools. Explain a meaningful difference such as offline support, target platform or permissions. Keep one entry per upstream, including after a rename.

Open the official repository while signed out. Verify its owner, public status, default branch, archive status, README and license scope. Submit original wording and public evidence. Leave out credentials, private URLs, production samples and copied skill files.

### Update the data

Edit `items` in [resources.json](data/resources.json) and preserve the schema `version`. Submit `zh` and `en` together. Keep claims, limits and test results consistent across languages.

- Record the canonical `owner/repo` in `repo`, a familiar `name` and one existing `category`. Compare repository names case-insensitively.
- Write a concrete use case in `description` and a practical next step or caveat in `tip`. Each field needs both languages.
- Pin `revision` to the default branch’s full 40-character lowercase commit SHA. Use case-sensitive relative paths for `readme` and `licensePath` at that revision. Summarize terms and exceptions in `license`. Point to the file explaining any package or asset differences.
- Use UTC dates in `YYYY-MM-DD` format. Set `updated` to the commit date and `checked` to the actual review date.

Set `level` to `readme` for documentation review or `tried` for a feature exercised with synthetic or public data. For `tried`, include `test.version` and a bilingual `test.scope`. A version string or a reachable page alone is insufficient. Otherwise set `test` to `null`.

Use `priority` to distinguish a first choice (`start`) from a specialized option (`extend`). If licensing needs clarification, set `level` to `review` and `priority` to `hold` and leave the entry out of practice routes.

In [routes.json](data/routes.json), keep a stable `id` and bilingual `title`, `goal` and `done`. Each entry in `steps` needs an exact catalog `repo` and a bilingual `task`. Describe observable outcomes without implying an end-to-end integration test.

### Check and submit

Run the four commands [above](#提交前复查) at the repository root with Node.js 22 or later. Commit both generated READMEs and `index.html` alongside the data. Open the local page and check search, language switching and the updated entry.

- When the first screen changes, clear the search, filters and bookmarks. Open `index.html` and `index.html#lang=en`. Refresh `web/preview.png` and `web/preview.en.png` manually at 1210 × 805 and 100% zoom. Capture only the directory. The builder and CI leave the images unchanged.
- Run `node tools/links.mjs` online for public repository pages. Add `--evidence` to check pinned README and license paths. Inspect the terms yourself even when the HTML check succeeds.
- Optionally run `python3 -I -B tools/smoke.py` in a writable directory with Python 3.9 or later. It exercises available tools from a set of six using temporary samples and loopback HTTP. Missing commands are skipped. An entirely skipped run fails.
- In your PR, explain the change, public evidence, checks run and limitations. Pushes to `main` and PRs targeting it trigger offline checks. Run live checks manually on trusted `main` with `live` enabled. Keep read-only permissions and pinned actions. Never introduce secrets or execute catalog entries in CI.

### Review and retire entries

Use `node tools/review.mjs --as-of YYYY-MM-DD --json` with a real date, or omit the date option for today. The queue skips records checked after the chosen date.

1. Resolve license questions first. Recheck starters after 30 days and extensions after 90. After 730 days without a default-branch commit, check compatibility before drawing conclusions about maintenance.
2. Retry timeouts and rate limits later. Confirm transfers with the original maintainers before updating names, revisions, license evidence and route references. Refresh `checked` only after review.
3. Remove archived, persistently inaccessible, nonpublic or unverifiable entries and repair affected routes. Drop obsolete test claims after migrations. Require fresh public evidence before relisting.
