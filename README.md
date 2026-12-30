# Awesome Vibe Coding

[English](README.en.md) · [下载离线目录](https://github.com/RanchoNICEGUY/awesome-vibe-coding/archive/refs/heads/main.zip) · [资源清单](data/resources.json) · [贡献](CONTRIBUTING.md)

从改好一个搜索框，到检查部署前的文件。这份目录按 13 个任务领域整理 185 个公开仓库。可以先看 26 个入门选项，也可以跟着 6 条短练习选工具。

**核验于 2026-12-30** · 10 项做过局部实测，171 项核对了上游说明，4 项许可范围待确认，仅供查阅。

**[从已实测开始](#哪些功能实际跑过)** · 每个实测条目均列出版本与具体操作。离线页面也有同名筛选按钮。

下载并解压后打开 `index.html`。按 `/` 搜索，点击书签选择条目，导出 Markdown。筛选与选择只在当前网址的片段里保存。分享网址前请先检查你的搜索词。

![离线检索界面，含分类、实践路线和书签](web/preview.png)

## 先挑一个任务

| 分类 | 条目 | 从这里开始 |
| --- | ---: | --- |
| [AI 编程](#ai-编程) | 13 | [Codex CLI](https://github.com/openai/codex) · [Spec Kit](https://github.com/github/spec-kit) |
| [代理编排与评估](#代理编排与评估) | 13 | [OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python) · [LangGraph](https://github.com/langchain-ai/langgraph) |
| [MCP 与工具连接](#mcp-与工具连接) | 13 | [Model Context Protocol](https://github.com/modelcontextprotocol/modelcontextprotocol) · [MCP Inspector](https://github.com/modelcontextprotocol/inspector) |
| [编程技能](#编程技能) | 13 | [Agent Skills](https://github.com/agentskills/agentskills) · [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) |
| [界面组件](#界面组件) | 16 | [shadcn/ui](https://github.com/shadcn-ui/ui) · [React Aria](https://github.com/adobe/react-spectrum) |
| [设计系统与排版](#设计系统与排版) | 15 | [Style Dictionary](https://github.com/style-dictionary/style-dictionary) · [Lucide](https://github.com/lucide-icons/lucide) |
| [动效与图形](#动效与图形) | 16 | [Motion](https://github.com/motiondivision/motion) · [AutoAnimate](https://github.com/formkit/auto-animate) |
| [命令行与环境](#命令行与环境) | 14 | [ripgrep](https://github.com/BurntSushi/ripgrep) · [Git](https://github.com/git/git) |
| [测试与质量](#测试与质量) | 15 | [Playwright](https://github.com/microsoft/playwright) · [axe-core](https://github.com/dequelabs/axe-core) |
| [安全与依赖](#安全与依赖) | 14 | [Gitleaks](https://github.com/gitleaks/gitleaks) · [OSV-Scanner](https://github.com/google/osv-scanner) |
| [部署与可观测性](#部署与可观测性) | 14 | [actions/checkout](https://github.com/actions/checkout) · [Docker Compose](https://github.com/docker/compose) |
| [数据与分析](#数据与分析) | 14 | [DuckDB](https://github.com/duckdb/duckdb) · [Pydantic](https://github.com/pydantic/pydantic) |
| [文档与本地化](#文档与本地化) | 15 | [Pandoc](https://github.com/jgm/pandoc) · [markdown-it](https://github.com/markdown-it/markdown-it) |

每项只列一次主分类。入门项优先考虑用途清晰、可以小范围试验、便于观察结果的工具。进阶项服务于特定平台或工作流。请先核对许可与权限，再安装技能或接入外部服务。

## 实践路线

以下是练习建议，使用虚构数据和临时工作区。每条路线给出能自行核对的结果。工具组合未做端到端认证。

### 给搜索框修一个小问题

让搜索忽略首尾空格，同时保留词组中间的空格。

1. [Spec Kit](https://github.com/github/spec-kit) — 写下三种输入的预期结果，包括只输入空格。
2. [Vitest](https://github.com/vitest-dev/vitest) — 用原词、带首尾空格的词和全空格输入复现问题。
3. [Codex CLI](https://github.com/openai/codex) — 请助手只改查询处理函数，再跑同一组测试。
4. [Git](https://github.com/git/git) — 对照工作区和暂存区，确认只有查询函数和测试发生变化。

**验收** · 前两次都找到同一词组，全空格输入显示全部结果。

### 用键盘完成一次表单纠错

让只用键盘的访客也能发现并补填遗漏的日期。

1. [Penpot](https://github.com/penpot/penpot) — 画出日期为空、提示错误和补填成功三种状态。
2. [React Aria](https://github.com/adobe/react-spectrum) — 给必填日期加可见标签，将错误提示关联到字段。
3. [Testing Library user-event](https://github.com/testing-library/user-event) — 用键盘提交空表单，检查焦点并保留报错状态。
4. [axe-core](https://github.com/dequelabs/axe-core) — 扫描报错状态，再用键盘补填日期并重新提交。

**验收** · 空提交后焦点回到日期栏，补填后提示消失。

### 让卡片响应减弱动态偏好

让两种动效偏好下的访客都能读完卡片详情。

1. [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) — 参考无障碍检查项，列出展开前后必须可见的内容。
2. [Motion](https://github.com/motiondivision/motion) — 普通模式平滑展开，开启减弱动态后直接显示详情。
3. [Playwright](https://github.com/microsoft/playwright) — 分别模拟两种系统偏好，用键盘展开再收起卡片。

**验收** · 两次显示相同文字，减弱动态时内容不会滑动。

### 从一张小表生成离线报告

用三行虚构订单做一份可在本机打开的汇总页。

1. [csvkit](https://github.com/wireservice/csvkit) — 自建三行订单，金额填 2、3 和 5，核对金额列名。
2. [DuckDB](https://github.com/duckdb/duckdb) — 在本机读取表格，算出行数与金额总和。
3. [Pandoc](https://github.com/jgm/pandoc) — 把两项结果写进 Markdown 表格，转成独立网页。

**验收** · 断网打开报告，能读到 3 笔订单和总额 10。

### 给助手接入一个只读查询工具

只允许查询一张虚构商品表，不接触文件或真实账户。

1. [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) — 用内存里的两条样例，只注册按编号查商品的函数。
2. [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — 连接自建本机服务，分别查询有效编号和未知编号。
3. [OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python) — 在本机列出可用工具，核对助手只能调用查询函数。

**验收** · 有效编号返回对应商品，未知编号提示未找到，工具列表只有一项。

### 交付前在本机预演静态网站

用独立的构建目录，检查哪些文件会交给访客。

1. [Gitleaks](https://github.com/gitleaks/gitleaks) — 扫描自己的构建目录，逐条核查脱敏后的告警。
2. [Syft](https://github.com/anchore/syft) — 为构建目录生成依赖清单，对照预期逐项核实。
3. [Caddy](https://github.com/caddyserver/caddy) — 在构建目录外放置测试文件 probe.txt，仅在回环地址托管构建目录。
4. [curl](https://github.com/curl/curl) — 请求首页和 /probe.txt，确认依次返回 200 和 404。

**验收** · 首页返回成功，目录外测试文件返回未找到，告警均已核查。

## 哪些功能实际跑过

| 工具 | 版本 | 已覆盖的操作 |
| --- | --- | --- |
| [GitHub CLI](https://github.com/cli/cli) | 2.101.0 | 只读查询公开 GitHub 仓库的默认分支和许可元数据。 |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | 15.2.0 | 按完整单词搜索合成文本并核对行号 |
| [jq](https://github.com/jqlang/jq) | 1.7.1 | 从 JSON 数组筛选布尔字段并提取名称 |
| [Git](https://github.com/git/git) | 2.54.0 | 在新仓库暂存单个文件并核对新增状态，未提交 |
| [curl](https://github.com/curl/curl) | 8.14.1 | 向本机回环地址发起 HTTP GET 并核对响应正文 |
| [Deno](https://github.com/denoland/deno) | 2.9.8 | 离线执行本地 TypeScript 加法程序并核对输出 |
| [uv](https://github.com/astral-sh/uv) | 0.12.1 | 使用现有 Python 离线生成项目并核对项目名 |
| [Playwright](https://github.com/microsoft/playwright) | 1.64.0 (Python) | 通过 Python 绑定，在全新浏览器上下文中复测离线搜索、组合筛选及键盘跳转。 |
| [axe-core](https://github.com/dequelabs/axe-core) | 4.14.1 | 在本地目录页检查初始、英文详情及零结果状态，人工复核待定对比度。 |
| [actions/checkout](https://github.com/actions/checkout) | v7.0.1 | 在公开仓库的 Linux 工作流中按提交号检出，只读运行构建和链接检查，不持久化凭据。 |

试验结果只对应表中版本和操作。版本可能早于当前默认分支。六项命令行试验可用 [离线脚本](tools/smoke.py) 复现。脚本不会安装缺失命令。

下方名称链接到原仓，核验标签链接到取证时的 README，许可链接指向当时的文件。默认分支日期可在[数据清单](data/resources.json)与离线页面查看。授权依具体组件、素材及版本而定，详见[范围说明](NOTICE.md)。

## AI 编程

- **[Codex CLI](https://github.com/openai/codex)** · 入门 · [核对说明](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/README.md) · [Apache-2.0](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/LICENSE)
  在终端里让助手追踪跨文件依赖，按要求修改代码并运行本地测试。先用只读模式梳理影响范围，再开放必要的写入权限。

- **[Spec Kit](https://github.com/github/spec-kit)** · 入门 · [核对说明](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/README.md) · [MIT](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/LICENSE)
  把一个产品需求拆成规格、实现计划和任务列表，分阶段交给编码助手。用一个有明确验收条件的小功能试走完整流程。

- **[OpenSpec](https://github.com/Fission-AI/OpenSpec)** · [核对说明](https://github.com/Fission-AI/OpenSpec/blob/7c853de78c51fc31a2728296f38eae754b9798d5/README.md) · [MIT](https://github.com/Fission-AI/OpenSpec/blob/7c853de78c51fc31a2728296f38eae754b9798d5/LICENSE)
  为已有系统记录本次提案和规格变化，让审阅者看清哪些行为会改变。把应当保留的旧行为也写进场景，方便回归验收。

- **[Aider](https://github.com/Aider-AI/aider)** · [核对说明](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/README.md) · [Apache-2.0](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/LICENSE.txt)
  把相关文件选进对话，在终端结对修改代码，用 Git 逐次查看差异。先确认自动提交设置，避免把原有改动一起提交。

- **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** · [核对说明](https://github.com/google-gemini/gemini-cli/blob/d27a9316881a8e3d9d63bdfc8576422b0cd0a9d1/README.md) · [Apache-2.0 (code)](https://github.com/google-gemini/gemini-cli/blob/d27a9316881a8e3d9d63bdfc8576422b0cd0a9d1/LICENSE)
  在终端结合项目说明和文件搜索定位实现，再让助手起草局部改动。面向企业版代码辅助场景，先核对账号适用范围。

- **[Cline](https://github.com/cline/cline)** · [核对说明](https://github.com/cline/cline/blob/9989d14323e87ca176c90916100e9437751b9129/README.md) · [Apache-2.0](https://github.com/cline/cline/blob/9989d14323e87ca176c90916100e9437751b9129/LICENSE)
  在编辑器内分步审阅助手提出的文件修改和终端操作，跟踪任务进度。初次接入陌生项目时保留逐次审批，尤其是安装依赖。

- **[OpenCode](https://github.com/anomalyco/opencode)** · [核对说明](https://github.com/anomalyco/opencode/blob/8bbf65c9992a07bd24ac99d7e7c4733f7e76c2bf/README.md) · [MIT](https://github.com/anomalyco/opencode/blob/8bbf65c9992a07bd24ac99d7e7c4733f7e76c2bf/LICENSE)
  从终端切换模型和编码代理，围绕同一个代码库分别规划与实现改动。比较模型时固定起始提交和验收命令，便于对照。

- **[OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands)** · [核对说明](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/README.md) · [MIT (repository)](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/LICENSE)
  把描述清楚的仓库任务交给软件代理，在独立执行环境中检查修复结果。只挂载一次性工作副本，按任务缩小网络和凭据权限。

- **[Zed](https://github.com/zed-industries/zed)** · [核对说明](https://github.com/zed-industries/zed/blob/a83ce67129ca2ba66addf5f5707cd2aa775f9f5b/README.md) · [GPL-3.0-or-later / Apache-2.0 (by component)](https://github.com/zed-industries/zed/blob/a83ce67129ca2ba66addf5f5707cd2aa775f9f5b/README.md)
  将代理会话与编辑器中的源码和差异视图放在一起，边读边审查改动。先在一个文件上试改，确认模型能看到哪些上下文。

- **[Awesome Copilot](https://github.com/github/awesome-copilot)** · [核对说明](https://github.com/github/awesome-copilot/blob/ea868734db309b254d2aad21a2e6bc04b71f2304/README.md) · [MIT (repository)](https://github.com/github/awesome-copilot/blob/ea868734db309b254d2aad21a2e6bc04b71f2304/LICENSE)
  按技术栈查找社区维护的 Copilot 指令、提示词和代理配置示例。只挑一条团队约定做试验，检查它与现有指令的冲突。

- **[Ollama](https://github.com/ollama/ollama)** · [核对说明](https://github.com/ollama/ollama/blob/16d307bab08134bb7c56d7b13aee7c225b4172b7/README.md) · [MIT (runtime)](https://github.com/ollama/ollama/blob/16d307bab08134bb7c56d7b13aee7c225b4172b7/LICENSE)
  在本机运行模型并提供调用接口，给编辑器或自建编码助手接入推理能力。按可用内存选择模型，逐个核对模型权重的使用条款。

- **[Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin)** · [核对说明](https://github.com/EveryInc/compound-engineering-plugin/blob/0352f7cf2ca479365503629f964d7b67432e6375/README.md) · [MIT](https://github.com/EveryInc/compound-engineering-plugin/blob/0352f7cf2ca479365503629f964d7b67432e6375/LICENSE)
  把构思、计划、实施和审阅串成工作流程，保留每次修复中可复用的经验。将一次返工写成复现步骤和验收条件，避免只留结论。

- **[Qwen Code](https://github.com/QwenLM/qwen-code)** · [核对说明](https://github.com/QwenLM/qwen-code/blob/8d3599cbf6265ecd881a21c8e610846ea3b79d68/README.md) · [Apache-2.0](https://github.com/QwenLM/qwen-code/blob/8d3599cbf6265ecd881a21c8e610846ea3b79d68/LICENSE)
  在命令行结合仓库上下文解释代码、规划重构，并用测试验证分步修改。先让助手列出相关测试，再限定本轮允许改动的文件。

## 代理编排与评估

- **[OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python)** · 入门 · [核对说明](https://github.com/openai/openai-agents-python/blob/528f409c852ed4eadfae114554d83716ee2a4a35/README.md) · [MIT](https://github.com/openai/openai-agents-python/blob/528f409c852ed4eadfae114554d83716ee2a4a35/LICENSE)
  把任务交接、工具调用和追踪串在一起，检查多代理任务的实际执行路径。先实现一个工具，再用失败样例判断是否需要第二个代理。

- **[LangGraph](https://github.com/langchain-ai/langgraph)** · 入门 · [核对说明](https://github.com/langchain-ai/langgraph/blob/8f0eb9294b76c888c3b7398aedda3daa03ac055e/README.md) · [MIT](https://github.com/langchain-ai/langgraph/blob/8f0eb9294b76c888c3b7398aedda3daa03ac055e/LICENSE)
  把可中断的代理任务拆成状态图，保存检查点后从中间步骤继续运行。在有副作用的步骤前后模拟中断，检查恢复时是否重复写入。

- **[Google ADK for Python](https://github.com/google/adk-python)** · [核对说明](https://github.com/google/adk-python/blob/c59d01d63b1fa5549a1637be1512047c7167d9eb/README.md) · [Apache-2.0](https://github.com/google/adk-python/blob/c59d01d63b1fa5549a1637be1512047c7167d9eb/LICENSE)
  用 Python 定义代理、工具和会话，在本地验证多轮任务如何推进。准备两段交错对话，验证会话状态是否相互隔离。

- **[Microsoft Agent Framework](https://github.com/microsoft/agent-framework)** · [核对说明](https://github.com/microsoft/agent-framework/blob/c09d731809d1405d8a3ec460196859fd5d5d72a4/README.md) · [MIT](https://github.com/microsoft/agent-framework/blob/c09d731809d1405d8a3ec460196859fd5d5d72a4/LICENSE)
  用有明确步骤的工作流串联多个代理，为关键操作留出人工审批环节。给审批节点补一个拒绝用例，确认后续操作不会执行。

- **[Pydantic AI](https://github.com/pydantic/pydantic-ai)** · [核对说明](https://github.com/pydantic/pydantic-ai/blob/ef5b3405d63f3a7357dab7ed8342530a5e67b2fd/README.md) · [MIT](https://github.com/pydantic/pydantic-ai/blob/ef5b3405d63f3a7357dab7ed8342530a5e67b2fd/LICENSE)
  为 Python 代理声明结构化返回类型，及早发现字段缺失或类型不符。结构校验之外，用业务规则检查日期和数值是否合理。

- **[LangChain](https://github.com/langchain-ai/langchain)** · [核对说明](https://github.com/langchain-ai/langchain/blob/637122efe78a78436d97839227bbd2100c26db33/README.md) · [MIT](https://github.com/langchain-ai/langchain/blob/637122efe78a78436d97839227bbd2100c26db33/LICENSE)
  通过统一接口组合模型和工具，快速比较不同模型处理同一任务的表现。更换模型时复测工具参数和结构化输出的兼容性。

- **[Haystack](https://github.com/deepset-ai/haystack)** · [核对说明](https://github.com/deepset-ai/haystack/blob/880b1ea7d5a3af0229649ef81f5d297293da35d1/README.md) · [Apache-2.0](https://github.com/deepset-ai/haystack/blob/880b1ea7d5a3af0229649ef81f5d297293da35d1/LICENSE)
  用独立组件搭建文档检索与问答流程，逐段排查召回和生成问题。先检查候选段落是否含答案，再调整回答提示词。

- **[Phoenix](https://github.com/Arize-ai/phoenix)** · [核对说明](https://github.com/Arize-ai/phoenix/blob/aa358188547e423dc060ecf3840da25d7b15fe13/README.md) · [Elastic-2.0 (core) / Apache-2.0 (select packages)](https://github.com/Arize-ai/phoenix/blob/aa358188547e423dc060ecf3840da25d7b15fe13/LICENSE)
  从代理调用链定位失败步骤，把有代表性的失败样例转成回归实验。先用合成输入试验追踪，排查日志中意外保留的敏感字段。

- **[Ragas](https://github.com/vibrantlabsai/ragas)** · [核对说明](https://github.com/vibrantlabsai/ragas/blob/8c63f10d500c44efbf24fdb9e2920de2104c321c/README.md) · [Apache-2.0](https://github.com/vibrantlabsai/ragas/blob/8c63f10d500c44efbf24fdb9e2920de2104c321c/LICENSE)
  分别衡量检索上下文和回答依据，帮助判断问答系统的问题出在哪一段。选一组人工标注样例校准评分，再比较不同版本。

- **[DeepEval](https://github.com/confident-ai/deepeval)** · [核对说明](https://github.com/confident-ai/deepeval/blob/faddf9fdd909f3aa79c564ca24955739570ff8f1/README.md) · [Apache-2.0](https://github.com/confident-ai/deepeval/blob/faddf9fdd909f3aa79c564ca24955739570ff8f1/LICENSE.md)
  把生成结果的质量要求写成测试用例，在模型或提示词变更后跑回归。先用固定规则测格式，再让评审模型判断开放式回答。

- **[Promptfoo](https://github.com/promptfoo/promptfoo)** · [核对说明](https://github.com/promptfoo/promptfoo/blob/4ee820a3f915067f9e03dd8d55f38c73e71f4652/README.md) · [MIT](https://github.com/promptfoo/promptfoo/blob/4ee820a3f915067f9e03dd8d55f38c73e71f4652/LICENSE)
  用同一批输入并排比较多组模型和提示词，按断言筛出需要复核的回答。保留一个固定基线，分别改变提示词和模型，便于归因。

- **[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)** · [核对说明](https://github.com/UKGovernmentBEIS/inspect_ai/blob/ef8f567ddb3452e4d218c585a31f2ef9a38e4bb2/README.md) · [MIT](https://github.com/UKGovernmentBEIS/inspect_ai/blob/ef8f567ddb3452e4d218c585a31f2ef9a38e4bb2/LICENSE)
  把数据样本、求解过程和评分器分开定义，复用同一套评测任务。先手算几条样例的预期分数，验证评分器实现。

- **[Stagehand](https://github.com/browserbase/stagehand)** · [核对说明](https://github.com/browserbase/stagehand/blob/5ef2e6f9e0c6c75802906b54dc4941282f53a3ef/README.md) · [MIT](https://github.com/browserbase/stagehand/blob/5ef2e6f9e0c6c75802906b54dc4941282f53a3ef/LICENSE)
  把自然语言操作和结构化提取组合成浏览器代理，处理页面布局变化。用测试站和模拟账号，仅对易变的页面步骤引入模型。

## MCP 与工具连接

- **[Model Context Protocol](https://github.com/modelcontextprotocol/modelcontextprotocol)** · 入门 · [核对说明](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/b01915d4bbce59b39f65a36a89282f40e72921a4/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/b01915d4bbce59b39f65a36a89282f40e72921a4/LICENSE)
  查阅协议规范和消息结构，核对客户端与服务端对同一字段的理解。先确认双方实际协商的协议版本，再对照对应规范。

- **[MCP Inspector](https://github.com/modelcontextprotocol/inspector)** · 入门 · [核对说明](https://github.com/modelcontextprotocol/inspector/blob/71cb25b2b4a6dfe168df27c4d85f480a8e5739f4/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/inspector/blob/71cb25b2b4a6dfe168df27c4d85f480a8e5739f4/LICENSE)
  直接列出服务端暴露的工具和资源，手动发送参数检查返回结果。只连接可信测试服务，检查缺少必填参数时的错误提示。

- **[MCP Reference Servers](https://github.com/modelcontextprotocol/servers)** · [核对说明](https://github.com/modelcontextprotocol/servers/blob/aeb33c4a7f9761f1428760579209344cbb7cb997/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/servers/blob/aeb33c4a7f9761f1428760579209344cbb7cb997/LICENSE)
  从协议维护方的服务端示例了解工具注册、资源读取和交互流程。参考实现供学习，正式接入前另审权限和数据边界。

- **[MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)** · [核对说明](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/README.md) · [MIT](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/LICENSE)
  为现有 Python 函数增加工具描述和参数约束，接入支持协议的客户端。先封装一个纯计算函数，验证工具发现和异常处理。

- **[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)** · [核对说明](https://github.com/modelcontextprotocol/typescript-sdk/blob/09a097deb995baa66467bf044d21b62c1f9a0eef/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/typescript-sdk/blob/09a097deb995baa66467bf044d21b62c1f9a0eef/LICENSE)
  用 TypeScript 编写客户端和服务端，让开发工具以协商的能力互通。区分新旧主版本的包名，示例和依赖要来自同一版本线。

- **[MCP Go SDK](https://github.com/modelcontextprotocol/go-sdk)** · [核对说明](https://github.com/modelcontextprotocol/go-sdk/blob/635373be518792ff283c1f9f172800eba9f8dd4e/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/go-sdk/blob/635373be518792ff283c1f9f172800eba9f8dd4e/LICENSE)
  把已有 Go 服务中的查询逻辑封装为工具，也可编写面向其他服务的客户端。为耗时调用设置超时，检查取消请求能否终止工作。

- **[GitHub MCP Server](https://github.com/github/github-mcp-server)** · [核对说明](https://github.com/github/github-mcp-server/blob/abadc771cdadacb4de16dc59dd8faf748ee82ab6/README.md) · [MIT](https://github.com/github/github-mcp-server/blob/abadc771cdadacb4de16dc59dd8faf748ee82ab6/LICENSE)
  让助手在仓库中查找实现、阅读议题和拉取请求，为代码审阅收集上下文。先启用只读访问，并把可见范围限制在选定仓库。

- **[Playwright MCP](https://github.com/microsoft/playwright-mcp)** · [核对说明](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/README.md) · [Apache-2.0](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/LICENSE)
  借助网页的无障碍结构查找控件，让代理按实际页面状态走完交互流程。使用独立浏览器配置，避免复用个人账号的登录状态。

- **[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)** · [核对说明](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/03d8d01174c169599c8d0fd7305e802b7431092a/README.md) · [BSD-3-Clause](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/03d8d01174c169599c8d0fd7305e802b7431092a/LICENSE)
  让编码助手关联浏览器控制台、网络请求和性能记录，追查页面异常。先在本地示例中复现问题，分享记录前移除请求凭据。

- **[MobileBuildMCP](https://github.com/getsentry/MobileBuildMCP)** · [核对说明](https://github.com/getsentry/MobileBuildMCP/blob/2998ac77ebbca59544e88a27f34bfb830db9d924/README.md) · [MIT (project)](https://github.com/getsentry/MobileBuildMCP/blob/2998ac77ebbca59544e88a27f34bfb830db9d924/LICENSE)
  从代理会话触发苹果平台项目的构建和测试，结合模拟器排查界面问题。在专用模拟器上指定目标和方案，避免误用个人设备。

- **[AntV Chart MCP Server](https://github.com/antvis/mcp-server-chart)** · [核对说明](https://github.com/antvis/mcp-server-chart/blob/301379e5ec691106067315d5a15063545f27cf6d/README.md) · [MIT](https://github.com/antvis/mcp-server-chart/blob/301379e5ec691106067315d5a15063545f27cf6d/LICENSE)
  把结构化数据交给图表工具，按分析问题选择合适的可视化表达。先核对渲染服务的数据去向，再用虚构数据检查坐标单位。

- **[PlayCanvas Editor MCP Server](https://github.com/playcanvas/editor-mcp-server)** · [核对说明](https://github.com/playcanvas/editor-mcp-server/blob/4da39f086d4904dd937cd76ac2beb0459c040e3b/README.md) · [MIT](https://github.com/playcanvas/editor-mcp-server/blob/4da39f086d4904dd937cd76ac2beb0459c040e3b/LICENSE)
  让代理在场景编辑器中调整实体并启动预览，检查三维交互是否正常。先在场景副本里试改一个实体，确认变更范围。

- **[Agentgateway](https://github.com/agentgateway/agentgateway)** · [核对说明](https://github.com/agentgateway/agentgateway/blob/5bf338eea1709e5c0938a6decdda0af548fa32d8/README.md) · [Apache-2.0](https://github.com/agentgateway/agentgateway/blob/5bf338eea1709e5c0938a6decdda0af548fa32d8/LICENSE)
  将多个工具服务接入同一代理网关，集中管理路由、访问策略和调用记录。按调用者分别测试允许与拒绝的工具，核对策略是否生效。

## 编程技能

- **[Agent Skills](https://github.com/agentskills/agentskills)** · 入门 · [核对说明](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/README.md) · [Apache-2.0 (code) / CC-BY-4.0 (docs)](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/README.md)
  查阅技能目录结构和元数据规范，让同一项团队操作能被不同助手发现。用容易混淆的两条请求试验技能描述是否足够明确。

- **[Web Quality Skills](https://github.com/addyosmani/web-quality-skills)** · 入门 · [核对说明](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/README.md) · [MIT](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE)
  按性能和可访问性指标引导助手复查网页，以测量结果决定修复顺序。在相同视口和网络条件下多测几次，再判断趋势。

- **[Anthropic Skills](https://github.com/anthropics/skills)** · [核对说明](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/README.md) · [Apache-2.0 (per skill)](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/README.md)
  通过示例学习如何把文档处理或开发流程写成按需加载的技能。按技能目录核对许可，素材另查来源。

- **[Skills CLI](https://github.com/vercel-labs/skills)** · [核对说明](https://github.com/vercel-labs/skills/blob/d39719a60cc463f507bec94c362b15b2bdd08a4e/README.md) · [MIT](https://github.com/vercel-labs/skills/blob/d39719a60cc463f507bec94c362b15b2bdd08a4e/LICENSE)
  从终端检索和管理代理技能，为不同项目选择各自需要的指令集合。安装前审阅来源和脚本，首次使用时限定在当前项目。

- **[Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)** · [核对说明](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md) · [MIT (README)](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md)
  参考前端性能和部署检查技能，让助手从实际路由和组件定位优化机会。记录优化前后的加载耗时，确认改动确实改善了目标页面。

- **[Expo Skills](https://github.com/expo/skills)** · [核对说明](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/README.md) · [MIT](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE)
  让助手按移动项目的实际环境处理应用构建、版本升级和调试问题。开始前确认项目使用的开发客户端和目标平台。

- **[Cloudflare Skills](https://github.com/cloudflare/skills)** · [核对说明](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/README.md) · [Apache-2.0](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE)
  让助手结合边缘运行环境的约束处理服务绑定、请求逻辑和配置变更。本地使用模拟绑定，部署前单独核对目标环境。

- **[Supabase Agent Skills](https://github.com/supabase/agent-skills)** · [核对说明](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/README.md) · [MIT](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/LICENSE)
  为数据库查询、索引选择和应用接入提供可由代理按需查阅的实践指南。用合成数据比较执行计划，避免直接在生产库试验。

- **[Hugging Face Skills](https://github.com/huggingface/skills)** · [核对说明](https://github.com/huggingface/skills/blob/a36995947892afcd42e27f168c9d9962f54ff273/README.md) · [Apache-2.0](https://github.com/huggingface/skills/blob/a36995947892afcd42e27f168c9d9962f54ff273/LICENSE)
  给数据集准备、模型训练和评估任务提供可复用的代理操作步骤。先用少量公开样本核对输入格式，另行确认计算预算。

- **[Stitch Skills](https://github.com/google-labs-code/stitch-skills)** · [核对说明](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/README.md) · [Apache-2.0](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE)
  围绕界面草图组织设计要求和生成步骤，帮助助手把多个页面的风格对齐。需接入 Stitch MCP。先用虚构样稿核对上传范围。

- **[OpenAI Plugins](https://github.com/openai/plugins)** · 仅供查阅 · [许可待核](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/README.md) · [Scope varies](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/README.md)
  参考 Codex 插件示例，把技能说明、工具连接和代理配置组织在一起。从只含说明的技能开始，再按需加入外部工具连接。

- **[Angular Skills](https://github.com/angular/skills)** · 仅供查阅 · [许可待核](https://github.com/angular/skills/blob/fc1b99ac5fff78c7d6bf1e788bf008e62cdf3eac/README.md) · [Review required](https://github.com/angular/skills/blob/fc1b99ac5fff78c7d6bf1e788bf008e62cdf3eac/README.md)
  给编码助手提供框架约定，生成组件和重构应用时遵循当前开发模式。先核对应用的主版本，防止引入当前工程不支持的接口。

- **[Remotion Skills](https://github.com/remotion-dev/skills)** · 仅供查阅 · [许可待核](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/README.md) · [Review required](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/README.md)
  让助手按视频合成的时间轴和组件规则编写动效，再逐帧检查结果。先渲染转场前后的静帧，核对边界后再输出整段。

## 界面组件

- **[shadcn/ui](https://github.com/shadcn-ui/ui)** · 入门 · [核对说明](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/README.md) · [MIT](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/LICENSE.md)
  把表单和弹窗组件放进自己的代码库，按产品需求改动源码。升级时先对比本地改动，避免覆盖交互细节。

- **[React Aria](https://github.com/adobe/react-spectrum)** · 入门 · [核对说明](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/README.md) · [Apache-2.0 + notices](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/LICENSE)
  用日期选择器处理不同地区的输入格式、日历和键盘操作。用两种日期顺序走一遍输入和纠错流程。

- **[Radix Primitives](https://github.com/radix-ui/primitives)** · [核对说明](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/README.md) · [MIT](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/LICENSE)
  为自定义菜单和对话框接入焦点管理、键盘导航和关闭行为。关闭弹窗后，确认焦点回到原来的触发按钮。

- **[Ark UI](https://github.com/chakra-ui/ark)** · [核对说明](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/README.md) · [MIT](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/LICENSE)
  为不同前端框架里的组合框和树形菜单建立一致的交互。先写清多选、清空和失焦时分别保留什么。

- **[Mantine](https://github.com/mantinedev/mantine)** · [核对说明](https://github.com/mantinedev/mantine/blob/9c1cdf60622a27f69e591c21a511682977e32490/README.md) · [MIT](https://github.com/mantinedev/mantine/blob/9c1cdf60622a27f69e591c21a511682977e32490/LICENSE)
  用现成的日期控件、表单和布局组件搭建 React 管理后台。先用长标签和校验报错检查窄屏布局。

- **[Base UI](https://github.com/mui/base-ui)** · [核对说明](https://github.com/mui/base-ui/blob/dc8bc6f7af6eb7e1eb74fde14bf5f6e2f2475825/README.md) · [MIT](https://github.com/mui/base-ui/blob/dc8bc6f7af6eb7e1eb74fde14bf5f6e2f2475825/LICENSE)
  在保留自有品牌样式的同时，为下拉选择和浮层补齐交互。把浮层放到滚动容器边缘，检查定位和遮挡。

- **[Sonner](https://github.com/emilkowalski/sonner)** · [核对说明](https://github.com/emilkowalski/sonner/blob/0d32cb4cdab9bba16d373bd2b73450c1ae4a321b/README.md) · [MIT](https://github.com/emilkowalski/sonner/blob/0d32cb4cdab9bba16d373bd2b73450c1ae4a321b/LICENSE.md)
  在 React 页面里用同一条通知显示保存进度和最终结果。需要用户处理的错误也应留在表单旁。

- **[React Resizable Panels](https://github.com/bvaughn/react-resizable-panels)** · [核对说明](https://github.com/bvaughn/react-resizable-panels/blob/7c866b5b4cbb4be007b214c5864e73db740db30d/README.md) · [MIT](https://github.com/bvaughn/react-resizable-panels/blob/7c866b5b4cbb4be007b214c5864e73db740db30d/LICENSE.md)
  给代码编辑器或文档预览加入可拖动分隔条和可折叠侧栏。为每栏设合理的最小宽度，再试键盘调整。

- **[Pragmatic drag and drop](https://github.com/atlassian/pragmatic-drag-and-drop)** · [核对说明](https://github.com/atlassian/pragmatic-drag-and-drop/blob/c96a4c8e86c95a5998cd5f1eb31680cff1ff5fab/README.md) · [Apache-2.0](https://github.com/atlassian/pragmatic-drag-and-drop/blob/c96a4c8e86c95a5998cd5f1eb31680cff1ff5fab/LICENSE)
  用浏览器拖放事件实现看板跨列移动和列表重新排序。给每张卡片增加无需拖动的移动菜单。

- **[TanStack Table](https://github.com/TanStack/table)** · [核对说明](https://github.com/TanStack/table/blob/fd32d8eaf8140fc2c1eba45fa923d50c171a0cf4/README.md) · [MIT](https://github.com/TanStack/table/blob/fd32d8eaf8140fc2c1eba45fa923d50c171a0cf4/LICENSE)
  为自定义数据表组合排序、分组、列显隐和分页逻辑。明确排序作用于当前页还是服务端全部结果。

- **[TanStack Virtual](https://github.com/TanStack/virtual)** · [核对说明](https://github.com/TanStack/virtual/blob/14e885a82dab3ab6bba7e062c08b6d57a50db6ba/README.md) · [MIT](https://github.com/TanStack/virtual/blob/14e885a82dab3ab6bba7e062c08b6d57a50db6ba/LICENSE)
  只渲染视口附近的行，让长列表保留自定义行高和外观。图片加载后重新测量行高，观察滚动有无跳动。

- **[React Flow / Svelte Flow](https://github.com/xyflow/xyflow)** · [核对说明](https://github.com/xyflow/xyflow/blob/762270c4788104322c3f77c6ef6e0203f9cc8eb6/README.md) · [MIT](https://github.com/xyflow/xyflow/blob/762270c4788104322c3f77c6ef6e0203f9cc8eb6/LICENSE)
  把工作流里的步骤和依赖做成可以连线、缩放的节点编辑器。在保存前检查断开的节点和不允许的循环。

- **[Recharts](https://github.com/recharts/recharts)** · [核对说明](https://github.com/recharts/recharts/blob/f7e3547850cbd6609a3774d72a44bb1ef963635c/README.md) · [MIT](https://github.com/recharts/recharts/blob/f7e3547850cbd6609a3774d72a44bb1ef963635c/LICENSE)
  将 React 仪表盘中的折线、坐标轴和提示框组合成趋势图。明确区分没有数据的日期和数值为零的日期。

- **[daisyUI](https://github.com/saadeghi/daisyui)** · [核对说明](https://github.com/saadeghi/daisyui/blob/6b542047b900ec4c5a864c8397afc7486883b8be/README.md) · [MIT](https://github.com/saadeghi/daisyui/blob/6b542047b900ec4c5a864c8397afc7486883b8be/LICENSE)
  用 Tailwind 组件类和主题变量快速统一按钮、标签与菜单。切换明暗主题时核对选中态和禁用态。

- **[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)** · [核对说明](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/README.md) · [MIT](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/LICENSE)
  用工具类控制网格、间距和响应式布局，让页面适配不同宽度。将动态选项映射到完整类名，方便构建时发现。

- **[React Query Builder](https://github.com/react-querybuilder/react-querybuilder)** · [核对说明](https://github.com/react-querybuilder/react-querybuilder/blob/f21887d1b18ed99e198e98a817c103ed36d0d7e0/README.md) · [MIT](https://github.com/react-querybuilder/react-querybuilder/blob/f21887d1b18ed99e198e98a817c103ed36d0d7e0/LICENSE.md)
  让用户用可嵌套的条件组给报表添加筛选规则。在服务端再次校验允许的字段和运算符。

## 设计系统与排版

- **[Style Dictionary](https://github.com/style-dictionary/style-dictionary)** · 入门 · [核对说明](https://github.com/style-dictionary/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/README.md) · [Apache-2.0](https://github.com/style-dictionary/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/LICENSE)
  把一份颜色、间距和字号定义转换成多个平台使用的变量。逐个平台核对单位和变量命名是否一致。

- **[Lucide](https://github.com/lucide-icons/lucide)** · 入门 · [核对说明](https://github.com/lucide-icons/lucide/blob/aa2cb4d01ddbd1362ddc5d5e73e927067cbac9cb/README.md) · [ISC / MIT for listed icons](https://github.com/lucide-icons/lucide/blob/aa2cb4d01ddbd1362ddc5d5e73e927067cbac9cb/LICENSE)
  为导航和工具栏挑选轮廓图标，统一不同尺寸下的线条粗细。纯图标按钮要有读屏软件可识别的名称。

- **[Penpot](https://github.com/penpot/penpot)** · [核对说明](https://github.com/penpot/penpot/blob/779bb1b15c8b7fff6c447dbebd7cb7fb7fbbc73e/README.md) · [MPL-2.0](https://github.com/penpot/penpot/blob/779bb1b15c8b7fff6c447dbebd7cb7fb7fbbc73e/LICENSE)
  把组件、布局和可点击原型放在同一处，方便设计与开发对照。先做一组真实尺寸的空状态和加载状态。

- **[Tokens Studio SD Transforms](https://github.com/tokens-studio/sd-transforms)** · [核对说明](https://github.com/tokens-studio/sd-transforms/blob/5066620531629a0e6a2f89f4365e1ad40d0c9216/README.md) · [MIT](https://github.com/tokens-studio/sd-transforms/blob/5066620531629a0e6a2f89f4365e1ad40d0c9216/LICENSE)
  将 Tokens Studio 的设计变量接入 Style Dictionary 构建流程。先验证包含阴影和字体的复合变量能否正确拆分。

- **[Design Tokens Community Group](https://github.com/design-tokens/community-group)** · [核对说明](https://github.com/design-tokens/community-group/blob/3fffac13bbd23ea9ee6b549448158edaee90cbc7/README.md) · [W3C Software and Document / W3C BSD](https://github.com/design-tokens/community-group/blob/3fffac13bbd23ea9ee6b549448158edaee90cbc7/LICENSE.md)
  参考跨工具的设计变量格式，为颜色、尺寸和别名约定结构。先确认导入和导出工具支持同一版规范。

- **[Leonardo](https://github.com/adobe/leonardo)** · [核对说明](https://github.com/adobe/leonardo/blob/eb6481da40df27654ac8efa42038007f6fad2431/README.md) · [Apache-2.0](https://github.com/adobe/leonardo/blob/eb6481da40df27654ac8efa42038007f6fad2431/LICENSE)
  从目标对比度出发生成配色，比较不同背景下的文字层级。回到真实页面复核半透明图层上的文字。

- **[Radix Colors](https://github.com/radix-ui/colors)** · [核对说明](https://github.com/radix-ui/colors/blob/dbdb85470547c7d34b9001f48fddb08ded335979/README.md) · [MIT](https://github.com/radix-ui/colors/blob/dbdb85470547c7d34b9001f48fddb08ded335979/LICENSE)
  用成组的明暗色阶区分界面背景、边框、交互态和正文。把色阶映射到用途，便于换色时保留层级。

- **[Open Props](https://github.com/argyleink/open-props)** · [核对说明](https://github.com/argyleink/open-props/blob/bf862e42689b389c6ad60f1cc93331e073196fb0/readme.md) · [MIT](https://github.com/argyleink/open-props/blob/bf862e42689b389c6ad60f1cc93331e073196fb0/LICENSE)
  通过 CSS 自定义属性复用间距、阴影和圆角等视觉参数。只引入会用到的变量组，减少全局命名冲突。

- **[Source Han Sans](https://github.com/adobe-fonts/source-han-sans)** · [核对说明](https://github.com/adobe-fonts/source-han-sans/blob/0b993716f6910f0c8e00f957c767ab3cf5cb7602/README.md) · [OFL-1.1](https://github.com/adobe-fonts/source-han-sans/blob/0b993716f6910f0c8e00f957c767ab3cf5cb7602/LICENSE.txt)
  用思源黑体排版中日韩多语界面，并按地区选取对应字形。给文字标明语言，检查同一个汉字的地区差异。

- **[Inter](https://github.com/rsms/inter)** · [核对说明](https://github.com/rsms/inter/blob/353b61b9f4430d5f420d56605a6e7993e0941470/README.md) · [OFL-1.1](https://github.com/rsms/inter/blob/353b61b9f4430d5f420d56605a6e7993e0941470/LICENSE.txt)
  为拉丁字母界面和密集数字表格选用带有多种字重的字体。为数据列开启等宽数字，再检查小字号可读性。

- **[Fontsource](https://github.com/fontsource/fontsource)** · [核对说明](https://github.com/fontsource/fontsource/blob/ef4558bc412793262218eba6bcda1d9b87b827c5/README.md) · [MIT code / per-font licenses](https://github.com/fontsource/fontsource/blob/ef4558bc412793262218eba6bcda1d9b87b827c5/README.md)
  通过包管理器在项目里自托管网页字体，按需载入字重。逐个字体核对许可、字符覆盖和回退顺序。

- **[Phosphor Icons](https://github.com/phosphor-icons/core)** · [核对说明](https://github.com/phosphor-icons/core/blob/2b75f3ad12b420c9504ef05df8d2564a28f8500e/README.md) · [MIT](https://github.com/phosphor-icons/core/blob/2b75f3ad12b420c9504ef05df8d2564a28f8500e/LICENSE)
  用同一图标的不同粗细和填充版本表示导航选中状态。同时提供可感知的选中状态，避免仅依赖图形。

- **[Capsize](https://github.com/seek-oss/capsize)** · [核对说明](https://github.com/seek-oss/capsize/blob/89409a9bbf539e2c436dfd96b631007d80a946c1/README.md) · [MIT](https://github.com/seek-oss/capsize/blob/89409a9bbf539e2c436dfd96b631007d80a946c1/LICENSE)
  依据字体度量调整文本框的上下留白，使文字与图标对齐。核对中文回退字体和多行文本有没有被裁切。

- **[赫蹏 Heti](https://github.com/sivan/heti)** · [核对说明](https://github.com/sivan/heti/blob/7d5ceb72a6a76bb73155a6079fc3918918b52f80/README.md) · [MIT](https://github.com/sivan/heti/blob/7d5ceb72a6a76bb73155a6079fc3918918b52f80/LICENSE)
  改善长篇中文网页中的段落、标点和中英文混排间距。把排版规则限定在正文区域，避免影响控件。

- **[fontTools](https://github.com/fonttools/fonttools)** · [核对说明](https://github.com/fonttools/fonttools/blob/9d16e6f8b80128236203ac41b7e528cd135b2580/README.rst) · [MIT + external licenses](https://github.com/fonttools/fonttools/blob/9d16e6f8b80128236203ac41b7e528cd135b2580/LICENSE)
  通过字形子集和字体表检查，控制自托管字体文件的大小。裁剪前先确认修改许可，并保留必要标点。

## 动效与图形

- **[Motion](https://github.com/motiondivision/motion)** · 入门 · [核对说明](https://github.com/motiondivision/motion/blob/084978caa83b309b5b26a3fe6bf9dd03b829fd90/README.md) · [MIT core / Motion+ separate](https://github.com/motiondivision/motion/blob/084978caa83b309b5b26a3fe6bf9dd03b829fd90/README.md)
  为卡片展开、列表换位和页面切换添加连贯的布局过渡。打开系统减弱动态效果，确认内容仍完整呈现。

- **[AutoAnimate](https://github.com/formkit/auto-animate)** · 入门 · [核对说明](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/README.md) · [MIT](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/LICENSE)
  给已有列表的增删和排序增加过渡，帮助用户跟踪位置变化。用稳定的列表标识，避免把排序误当成替换。

- **[Anime.js](https://github.com/juliangarnier/anime)** · [核对说明](https://github.com/juliangarnier/anime/blob/271ec6787976305647d63cb4d406a8b3ca4fe447/README.md) · [MIT](https://github.com/juliangarnier/anime/blob/271ec6787976305647d63cb4d406a8b3ca4fe447/LICENSE.md)
  用时间轴编排多个元素的位移、描边和错时出现顺序。把起点和终点做成静态状态，便于随时跳过。

- **[react-spring](https://github.com/pmndrs/react-spring)** · [核对说明](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/README.md) · [MIT](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/LICENSE)
  用弹簧模型处理拖动松手后的回弹和可中断的面板切换。连续反向操作，检查动画是否沿当前位置接续。

- **[NumberFlow](https://github.com/barvian/number-flow)** · [核对说明](https://github.com/barvian/number-flow/blob/857e194f4d49a1818e0fe68748ebe8860473c58a/README.md) · [MIT](https://github.com/barvian/number-flow/blob/857e194f4d49a1818e0fe68748ebe8860473c58a/LICENSE.md)
  在价格、计数和统计值更新时，让发生变化的数字平滑过渡。用负数、小数和跨千位进位检查对齐。

- **[Lottie Web](https://github.com/airbnb/lottie-web)** · [核对说明](https://github.com/airbnb/lottie-web/blob/bede03d25d232826e0c9dca1733d542d8a7754fb/README.md) · [MIT runtime](https://github.com/airbnb/lottie-web/blob/bede03d25d232826e0c9dca1733d542d8a7754fb/LICENSE.md)
  在网页上播放从设计工具导出的矢量动画并控制进度。先核对导出效果和素材权利，再准备静态替代图。

- **[Rive Web](https://github.com/rive-app/rive-wasm)** · [核对说明](https://github.com/rive-app/rive-wasm/blob/d23182248772e214dcc746011a7804d1e5492498/README.md) · [MIT runtime](https://github.com/rive-app/rive-wasm/blob/d23182248772e214dcc746011a7804d1e5492498/LICENSE)
  将按钮悬停和点击事件连接到 Rive 动画里的状态机。组件卸载时释放实例，避免反复进入页面后累积。

- **[React Native Reanimated](https://github.com/software-mansion/react-native-reanimated)** · [核对说明](https://github.com/software-mansion/react-native-reanimated/blob/7aa72b34baea1157303601b421617f6263dfd87f/README.md) · [MIT](https://github.com/software-mansion/react-native-reanimated/blob/7aa72b34baea1157303601b421617f6263dfd87f/LICENSE)
  在 React Native 应用中让底部面板的位移跟随手指。在低性能真机上检查滑动响应和手势冲突。

- **[Three.js](https://github.com/mrdoob/three.js)** · [核对说明](https://github.com/mrdoob/three.js/blob/d87745a154ea3690be879fb728b812cabfcfd9cb/README.md) · [MIT library](https://github.com/mrdoob/three.js/blob/d87745a154ea3690be879fb728b812cabfcfd9cb/LICENSE)
  为产品预览搭建三维场景，控制镜头、材质和照明。限制移动端渲染分辨率，准备静态图片后备方案。

- **[React Three Fiber](https://github.com/pmndrs/react-three-fiber)** · [核对说明](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/readme.md) · [MIT](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/LICENSE)
  用 React 组件组织三维场景，让界面选择同步改变模型。逐帧变化应避开频繁的组件状态更新。

- **[Drei](https://github.com/pmndrs/drei)** · [核对说明](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/README.md) · [MIT](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/LICENSE)
  为 React Three Fiber 场景补充相机控制、环境光照和模型加载。为外部模型加载失败和慢速连接设计占位状态。

- **[Use Gesture](https://github.com/pmndrs/use-gesture)** · [核对说明](https://github.com/pmndrs/use-gesture/blob/c779631aa05959638dee81b9a25fb1299a7467f6/README.md) · [MIT](https://github.com/pmndrs/use-gesture/blob/c779631aa05959638dee81b9a25fb1299a7467f6/LICENSE)
  将拖拽、捏合和滚轮输入转换成可用于缩放画布的手势数据。为缩放保留按钮，同时确认页面仍能正常滚动。

- **[Camera Controls](https://github.com/yomotsu/camera-controls)** · [核对说明](https://github.com/yomotsu/camera-controls/blob/c51601107e266097edf6a9caa57bfa9eaa77427c/readme.md) · [MIT](https://github.com/yomotsu/camera-controls/blob/c51601107e266097edf6a9caa57bfa9eaa77427c/LICENSE)
  给三维预览加入平滑的视角切换、旋转和缩放范围限制。按模型大小设置近远距离，并提供复位入口。

- **[Rough.js](https://github.com/rough-stuff/rough)** · [核对说明](https://github.com/rough-stuff/rough/blob/56a2762171b1294d643501e8d14f120db6b27bd7/README.md) · [MIT](https://github.com/rough-stuff/rough/blob/56a2762171b1294d643501e8d14f120db6b27bd7/LICENSE)
  用 Canvas 或 SVG 绘制带有手绘笔触的流程图和几何插图。固定随机种子，避免重复绘制时线条意外抖动。

- **[Motion Primitives](https://github.com/ibelick/motion-primitives)** · [核对说明](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/README.md) · [MIT](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md)
  参考可组合的 React 动效组件，为文字和容器设计过渡。先选一个能解释状态变化的过渡，再调整节奏。

- **[Magic UI](https://github.com/magicuidesign/magicui)** · [核对说明](https://github.com/magicuidesign/magicui/blob/9155fe862a9a3968d230a0dc0356a2bb78313ed9/README.md) · [MIT](https://github.com/magicuidesign/magicui/blob/9155fe862a9a3968d230a0dc0356a2bb78313ed9/LICENSE.md)
  从现成动效组件中挑选交互反馈，嵌入产品介绍或演示页。检查每个组件的依赖和运行开销，限制常驻动画。

## 命令行与环境

- **[ripgrep](https://github.com/BurntSushi/ripgrep)** · 入门 · [局部实测](https://github.com/BurntSushi/ripgrep/blob/496a9db8afade4e21334133af92fabff15f7cf4e/README.md) · [MIT OR Unlicense](https://github.com/BurntSushi/ripgrep/blob/496a9db8afade4e21334133af92fabff15f7cf4e/COPYING)
  批量改名后搜索旧标识符，找出遗漏的调用点和测试。默认会跳过隐藏文件，涉及配置时记得调整搜索范围。

- **[Git](https://github.com/git/git)** · 入门 · [局部实测](https://github.com/git/git/blob/b8df996a24bc06948c56486b388fbc1434fcb18b/README.md) · [GPL-2.0-only + exceptions](https://github.com/git/git/blob/b8df996a24bc06948c56486b388fbc1434fcb18b/COPYING)
  把生成的改动分块暂存，按功能边界整理成便于审阅的提交。提交前单独查看暂存差异，排除无关的格式改动。

- **[GitHub CLI](https://github.com/cli/cli)** · [局部实测](https://github.com/cli/cli/blob/960767c64680acbbe65c36e9c5bc742ef035048f/README.md) · [MIT](https://github.com/cli/cli/blob/960767c64680acbbe65c36e9c5bc742ef035048f/LICENSE)
  在终端查看拉取请求的变更和检查结果，复核助手提交的补丁。先核对目标仓库和分支，再查看失败任务的日志。

- **[jq](https://github.com/jqlang/jq)** · [局部实测](https://github.com/jqlang/jq/blob/84882169b9b420547e3b2a28aa7c68570984d4b6/README.md) · [MIT code / separate manual terms](https://github.com/jqlang/jq/blob/84882169b9b420547e3b2a28aa7c68570984d4b6/COPYING)
  从接口返回的 JSON 中提取关键字段，对比生成代码前后的结果。用字段缺失和字段为空的样本分别检查过滤条件。

- **[curl](https://github.com/curl/curl)** · [局部实测](https://github.com/curl/curl/blob/624b900648690dfa7f5a03fbee9486d0aa9a299e/README) · [curl License](https://github.com/curl/curl/blob/624b900648690dfa7f5a03fbee9486d0aa9a299e/COPYING)
  直接向开发环境发送请求，核对助手生成的接口是否符合约定。用有效和无效输入分别核对状态码、响应头与正文。

- **[Deno](https://github.com/denoland/deno)** · [局部实测](https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/README.md) · [MIT](https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/LICENSE.md)
  用自带的类型检查和测试工具验证小型 TypeScript 脚本。先在默认权限下运行，再按需开放特定路径。

- **[uv](https://github.com/astral-sh/uv)** · [局部实测](https://github.com/astral-sh/uv/blob/26bb5c78b06c26b55bf29f766eeb5ab703ad0f1d/README.md) · [MIT OR Apache-2.0](https://github.com/astral-sh/uv/blob/26bb5c78b06c26b55bf29f766eeb5ab703ad0f1d/LICENSE-APACHE)
  管理 Python 环境与依赖锁文件，在干净环境中复现生成的项目。用锁定模式同步依赖，发现清单与锁文件的偏差。

- **[Pixi](https://github.com/prefix-dev/pixi)** · [核对说明](https://github.com/prefix-dev/pixi/blob/369180896dd18bac22a7ab4cab9bb3ba32af885c/README.md) · [BSD-3-Clause](https://github.com/prefix-dev/pixi/blob/369180896dd18bac22a7ab4cab9bb3ba32af885c/LICENSE)
  为混合语言项目声明环境和任务，让本机与持续集成使用同一套命令。在清单中列出目标平台，逐个平台验证依赖可解。

- **[Dev Container CLI](https://github.com/devcontainers/cli)** · [核对说明](https://github.com/devcontainers/cli/blob/2e62051db877ec9fb151f836e25fa685c0283c29/README.md) · [MIT](https://github.com/devcontainers/cli/blob/2e62051db877ec9fb151f836e25fa685c0283c29/LICENSE.txt)
  从开发容器配置启动隔离的工具环境，检查新成员能否复现构建。启动前审阅挂载目录与生命周期脚本，避免引入个人配置。

- **[Playwright CLI](https://github.com/microsoft/playwright-cli)** · [核对说明](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/README.md) · [Apache-2.0](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/LICENSE)
  让编码助手从终端打开页面、读取结构并操作浏览器，定位交互故障。页面切换后重新获取快照，再引用新页面的元素。

- **[Updatecli](https://github.com/updatecli/updatecli)** · [核对说明](https://github.com/updatecli/updatecli/blob/ca657b7dc780542f3cb7d07051203a49dbddcfc1/README.md) · [Apache-2.0](https://github.com/updatecli/updatecli/blob/ca657b7dc780542f3cb7d07051203a49dbddcfc1/LICENSE)
  从上游获取版本信息，按规则同步多个配置文件里的依赖版本。先预览差异，确认规则只匹配预期的版本字段。

- **[just](https://github.com/casey/just)** · [核对说明](https://github.com/casey/just/blob/54984023f64b1f35dceb82955ac245233f557ac0/README.md) · [CC0-1.0](https://github.com/casey/just/blob/54984023f64b1f35dceb82955ac245233f557ac0/LICENSE)
  把常用的构建、测试和检查命令写成短任务，方便人与助手共同调用。让每个任务只做一件事，单独列出会改写文件的任务。

- **[delta](https://github.com/dandavison/delta)** · [核对说明](https://github.com/dandavison/delta/blob/ea9a1e4446a7edd0b2ed6825ec9f1ca3723fbe7d/README.md) · [MIT](https://github.com/dandavison/delta/blob/ea9a1e4446a7edd0b2ed6825ec9f1ca3723fbe7d/LICENSE)
  为终端里的 Git 差异添加语法高亮，便于逐行检查大段生成代码。在宽屏上并排查看改动，窄屏保留单栏以减少折行。

- **[fd](https://github.com/sharkdp/fd)** · [核对说明](https://github.com/sharkdp/fd/blob/5affead914165b146cfc7d2e0a8a571906e6c892/README.md) · [MIT OR Apache-2.0](https://github.com/sharkdp/fd/blob/5affead914165b146cfc7d2e0a8a571906e6c892/LICENSE-APACHE)
  按文件名、类型和扩展名定位测试与配置文件，缩小助手的查找范围。先查看匹配列表，确认范围后再交给批处理工具。

## 测试与质量

- **[Playwright](https://github.com/microsoft/playwright)** · 入门 · [局部实测](https://github.com/microsoft/playwright/blob/0b42939eb4c6c2a6920eebefa130c29e52f411a2/README.md) · [Apache-2.0](https://github.com/microsoft/playwright/blob/0b42939eb4c6c2a6920eebefa130c29e52f411a2/LICENSE)
  把浏览器里的关键操作写成回归测试，跨浏览器复查生成的界面。优先按角色和可访问名称定位控件，减少对布局的依赖。

- **[axe-core](https://github.com/dequelabs/axe-core)** · 入门 · [局部实测](https://github.com/dequelabs/axe-core/blob/a2d21d2becd4d3c6fe391b5b54f48b71119e744d/README.md) · [MPL-2.0](https://github.com/dequelabs/axe-core/blob/a2d21d2becd4d3c6fe391b5b54f48b71119e744d/LICENSE)
  在实际渲染的页面里检测可自动识别的无障碍问题，定位受影响的元素。展开菜单和对话框后再扫描，并手动检查键盘操作。

- **[Vitest](https://github.com/vitest-dev/vitest)** · [核对说明](https://github.com/vitest-dev/vitest/blob/872d4b586a3860f78e43c592ec7dcf7702c42cae/README.md) · [MIT](https://github.com/vitest-dev/vitest/blob/872d4b586a3860f78e43c592ec7dcf7702c42cae/LICENSE)
  用快速单元测试固定函数行为，捕捉助手重构时引入的边界错误。把每个已修复的故障输入保留为独立的回归样例。

- **[Testing Library user-event](https://github.com/testing-library/user-event)** · [核对说明](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/README.md) · [MIT](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/LICENSE)
  在组件测试中模拟输入、点击和焦点切换，复查表单的真实操作顺序。等待每次交互完成，再断言用户能看到的结果。

- **[Lighthouse](https://github.com/GoogleChrome/lighthouse)** · [核对说明](https://github.com/GoogleChrome/lighthouse/blob/bae573ffaf7a096377d67e3d21f8cdaaf165a51d/readme.md) · [Apache-2.0](https://github.com/GoogleChrome/lighthouse/blob/bae573ffaf7a096377d67e3d21f8cdaaf165a51d/LICENSE)
  在受控条件下审查网页性能与无障碍表现，查找改版后的加载瓶颈。固定设备与网络条件，重复测量后比较中位数。

- **[Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)** · [核对说明](https://github.com/GoogleChrome/lighthouse-ci/blob/57e41e17dc19fb832a4e43c642cdfca0d30f3899/README.md) · [Apache-2.0](https://github.com/GoogleChrome/lighthouse-ci/blob/57e41e17dc19fb832a4e43c642cdfca0d30f3899/LICENSE)
  把页面审计接入持续集成，在合并前检查关键页面是否超出性能预算。先记录稳定基线，再为关键指标设置合理的波动范围。

- **[Pa11y CI](https://github.com/pa11y/pa11y-ci)** · [核对说明](https://github.com/pa11y/pa11y-ci/blob/05f4dbbf58d1e53391cddb02ddbc067c45ca465b/README.md) · [LGPL-3.0](https://github.com/pa11y/pa11y-ci/blob/05f4dbbf58d1e53391cddb02ddbc067c45ca465b/LICENSE)
  批量审查一组页面的无障碍问题，让同类模板的回归更容易暴露。为每类模板选一条代表路径，使用一致的测试数据。

- **[Guidepup Playwright](https://github.com/guidepup/guidepup-playwright)** · [核对说明](https://github.com/guidepup/guidepup-playwright/blob/7fcd1a7670aa35a3075ddac2451c17a781018a9b/README.md) · [MIT](https://github.com/guidepup/guidepup-playwright/blob/7fcd1a7670aa35a3075ddac2451c17a781018a9b/LICENSE)
  在浏览器测试中加入屏幕阅读器操作，核对导航次序和控件播报。先确认系统具备所需的屏幕阅读器和辅助功能权限。

- **[k6](https://github.com/grafana/k6)** · [核对说明](https://github.com/grafana/k6/blob/fd27353d6ae577dcecb2168ee8756daff04316d8/README.md) · [AGPL-3.0](https://github.com/grafana/k6/blob/fd27353d6ae577dcecb2168ee8756daff04316d8/LICENSE.md)
  用脚本模拟并发请求，观察生成的接口在负载变化时的延迟和错误率。仅在获授权的测试环境逐步加压，并设定停止条件。

- **[Locust](https://github.com/locustio/locust)** · [核对说明](https://github.com/locustio/locust/blob/3e4fea949fb948b669fa0b18456df56534f28c37/README.md) · [MIT](https://github.com/locustio/locust/blob/3e4fea949fb948b669fa0b18456df56534f28c37/LICENSE)
  用 Python 描述多步骤用户行为，观察不同操作比例下的服务表现。先用单用户检查流程，再在授权环境中增加并发。

- **[Testcontainers for Go](https://github.com/testcontainers/testcontainers-go)** · [核对说明](https://github.com/testcontainers/testcontainers-go/blob/ff4ca948f2b70c83953d9e587a5ae53d895cb48e/README.md) · [MIT](https://github.com/testcontainers/testcontainers-go/blob/ff4ca948f2b70c83953d9e587a5ae53d895cb48e/LICENSE)
  在 Go 集成测试里启动临时数据库，验证生成的查询和迁移脚本。固定镜像版本，等待服务就绪后再执行测试。

- **[Testcontainers for Java](https://github.com/testcontainers/testcontainers-java)** · [核对说明](https://github.com/testcontainers/testcontainers-java/blob/e3838fdf083e15b6bf38db69e55a991dd7ac757b/README.md) · [MIT](https://github.com/testcontainers/testcontainers-java/blob/e3838fdf083e15b6bf38db69e55a991dd7ac757b/LICENSE)
  为 Java 集成测试提供临时依赖服务，验证应用与真实中间件的交互。隔离每组测试的数据，避免执行顺序影响结果。

- **[Storybook](https://github.com/storybookjs/storybook)** · [核对说明](https://github.com/storybookjs/storybook/blob/dbfc7139b8528fa34049c09e66938917543318e7/README.md) · [MIT](https://github.com/storybookjs/storybook/blob/dbfc7139b8528fa34049c09e66938917543318e7/LICENSE)
  把组件的加载、失效和完成状态拆成可单独复现的页面。先固定测试数据，再对比交互前后的标题和焦点。

- **[Argos](https://github.com/argos-ci/argos)** · [核对说明](https://github.com/argos-ci/argos/blob/4424b5e507348044652a26e96bc972f5241ec6af/README.md) · [MIT](https://github.com/argos-ci/argos/blob/4424b5e507348044652a26e96bc972f5241ec6af/LICENSE)
  把界面截图与基准版本逐张比较，在代码审阅中确认视觉变化。上传前使用合成数据，并固定字体、时间和动画状态。

- **[Ruff](https://github.com/astral-sh/ruff)** · [核对说明](https://github.com/astral-sh/ruff/blob/00bd8a240d3af2a2e324e13b337fd6f4f86e79d3/README.md) · [MIT](https://github.com/astral-sh/ruff/blob/00bd8a240d3af2a2e324e13b337fd6f4f86e79d3/LICENSE)
  快速检查和格式化 Python 代码，找出生成代码中的未用导入和常见错误。先单独查看检查结果，自动修复后再复核差异。

## 安全与依赖

- **[Gitleaks](https://github.com/gitleaks/gitleaks)** · 入门 · [核对说明](https://github.com/gitleaks/gitleaks/blob/5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c/README.md) · [MIT](https://github.com/gitleaks/gitleaks/blob/5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c/LICENSE)
  提交生成的配置前，检查文件和提交历史中疑似泄露的凭据。目前仅维护安全修复。若发现真实泄露，先吊销或轮换凭据。

- **[OSV-Scanner](https://github.com/google/osv-scanner)** · 入门 · [核对说明](https://github.com/google/osv-scanner/blob/7d97fe7fec8ba838f71c995101ddfbe621e332cb/README.md) · [Apache-2.0](https://github.com/google/osv-scanner/blob/7d97fe7fec8ba838f71c995101ddfbe621e332cb/LICENSE)
  对照公开漏洞记录，检查生成的依赖锁文件中有哪些受影响的版本。确认生产环境是否用到受影响的组件。

- **[ScanCode Toolkit](https://github.com/aboutcode-org/scancode-toolkit)** · [核对说明](https://github.com/aboutcode-org/scancode-toolkit/blob/aba57c86d585b79edaee9fb3a3ec0e64c9930c95/README.rst) · [Apache-2.0 code / CC BY 4.0 data](https://github.com/aboutcode-org/scancode-toolkit/blob/aba57c86d585b79edaee9fb3a3ec0e64c9930c95/NOTICE)
  接手拼装的源码时，逐文件查找许可证、版权声明和软件包信息。遇到许可冲突，回到原文件核对适用范围。

- **[Syft](https://github.com/anchore/syft)** · [核对说明](https://github.com/anchore/syft/blob/27ab970e6e46037d4802438d82b2a22d2e7d594b/README.md) · [Apache-2.0](https://github.com/anchore/syft/blob/27ab970e6e46037d4802438d82b2a22d2e7d594b/LICENSE)
  从容器镜像或目录生成软件物料清单，核对成品里包含哪些包。对比两个版本的镜像清单，找出新增依赖。

- **[OpenSSF Scorecard](https://github.com/ossf/scorecard)** · [核对说明](https://github.com/ossf/scorecard/blob/3db5a7e5ca1fd8401e395d7c89322b3ae8fc0b47/README.md) · [Apache-2.0](https://github.com/ossf/scorecard/blob/3db5a7e5ca1fd8401e395d7c89322b3ae8fc0b47/LICENSE)
  引入陌生依赖前，查看上游仓库的发布流程和代码审查实践。逐项阅读评分依据，特别留意缺失的数据。

- **[Trivy](https://github.com/aquasecurity/trivy)** · [核对说明](https://github.com/aquasecurity/trivy/blob/acbef9ad6efb213b8e1851a54dc71d1418af9c92/README.md) · [Apache-2.0](https://github.com/aquasecurity/trivy/blob/acbef9ad6efb213b8e1851a54dc71d1418af9c92/LICENSE)
  在发布前检查容器镜像中的已知漏洞和基础设施配置中的风险。先扫描准备发布的镜像，记录其精确摘要。

- **[Open Policy Agent](https://github.com/open-policy-agent/opa)** · [核对说明](https://github.com/open-policy-agent/opa/blob/229de47370d1f7b118a06d6cf7108cccdaef9edf/README.md) · [Apache-2.0](https://github.com/open-policy-agent/opa/blob/229de47370d1f7b118a06d6cf7108cccdaef9edf/LICENSE)
  把部署限制写成可测试的策略，检查生成的配置是否符合团队规则。每条规则都用一组允许样例和一组拒绝样例验证。

- **[OpenFGA](https://github.com/openfga/openfga)** · [核对说明](https://github.com/openfga/openfga/blob/aba82634ceb31e8bde33b9a07c4f176b37290e7d/README.md) · [Apache-2.0](https://github.com/openfga/openfga/blob/aba82634ceb31e8bde33b9a07c4f176b37290e7d/LICENSE)
  用用户、文档和团队之间的关系，描述共享功能里的细粒度权限。先测试成员退出团队后是否仍能查看文档。

- **[Presidio](https://github.com/data-privacy-stack/presidio)** · [核对说明](https://github.com/data-privacy-stack/presidio/blob/a4ed7289a0c0d2b5d5042951af1cb8c55681d6dd/README.MD) · [MIT](https://github.com/data-privacy-stack/presidio/blob/a4ed7289a0c0d2b5d5042951af1cb8c55681d6dd/LICENSE)
  把日志交给模型分析前，识别并遮盖其中可能包含的个人信息。用目标语言的合成样本检查漏检和误报。

- **[detect-secrets](https://github.com/Yelp/detect-secrets)** · [核对说明](https://github.com/Yelp/detect-secrets/blob/5e141933554a0b74e7341841f318be21e895339c/README.md) · [Apache-2.0](https://github.com/Yelp/detect-secrets/blob/5e141933554a0b74e7341841f318be21e895339c/LICENSE)
  给已有代码建立疑似密钥基线，在提交时标出新出现的可疑内容。逐条审核初始基线，避免放过真实凭据。

- **[cdxgen](https://github.com/cdxgen/cdxgen)** · [核对说明](https://github.com/cdxgen/cdxgen/blob/38dfab03ba876757902a28804b93da0940ee40f9/README.md) · [Apache-2.0](https://github.com/cdxgen/cdxgen/blob/38dfab03ba876757902a28804b93da0940ee40f9/LICENSE)
  为多语言项目生成 CycloneDX 清单，汇总前后端的依赖关系。先检查子项目是否都被识别，再比对版本。

- **[OSS Review Toolkit](https://github.com/oss-review-toolkit/ort)** · [核对说明](https://github.com/oss-review-toolkit/ort/blob/80f87ff0523a8c706d2209a6b1c0685c42c32d67/README.md) · [Apache-2.0](https://github.com/oss-review-toolkit/ort/blob/80f87ff0523a8c706d2209a6b1c0685c42c32d67/LICENSE)
  汇总依赖及其许可证据，按项目政策检查分发条件并生成报告。将许可例外与人工复核理由一起记录。

- **[SLSA Verifier](https://github.com/slsa-framework/verifier)** · [核对说明](https://github.com/slsa-framework/verifier/blob/7aa45ec1af9bd6f92ee91165f98472409bcb0d79/README.md) · [Apache-2.0](https://github.com/slsa-framework/verifier/blob/7aa45ec1af9bd6f92ee91165f98472409bcb0d79/LICENSE)
  检查构建产物的来源证明是否满足指定的 SLSA 要求。先核对工具来源，并明确启用签名验证。

- **[actions/attest](https://github.com/actions/attest)** · [核对说明](https://github.com/actions/attest/blob/8328c6e79c9e5a3aad215ba0398509307198c365/README.md) · [MIT](https://github.com/actions/attest/blob/8328c6e79c9e5a3aad215ba0398509307198c365/LICENSE)
  为发布文件或镜像创建可验证的证明，记录构建来源或软件物料清单。用最终制品的摘要核验证明，避免只看文件名。

## 部署与可观测性

- **[actions/checkout](https://github.com/actions/checkout)** · 入门 · [局部实测](https://github.com/actions/checkout/blob/f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a/README.md) · [MIT](https://github.com/actions/checkout/blob/f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a/LICENSE)
  在 GitHub Actions 中检出指定提交，让测试使用与送审版本对应的源码。只读任务关闭凭据持久化，按需拉取历史。

- **[Docker Compose](https://github.com/docker/compose)** · 入门 · [核对说明](https://github.com/docker/compose/blob/051fa5e1c71ba3e3e97d99b890c2620ef40b4f0c/README.md) · [Apache-2.0](https://github.com/docker/compose/blob/051fa5e1c71ba3e3e97d99b890c2620ef40b4f0c/LICENSE)
  用一份配置启动应用、数据库和缓存，复现多服务开发环境。为数据库添加健康检查，并让依赖服务等待就绪。

- **[Argo CD](https://github.com/argoproj/argo-cd)** · [核对说明](https://github.com/argoproj/argo-cd/blob/c55ac36b17614b61d4834fc3f21f3e598294d9cc/README.md) · [Apache-2.0](https://github.com/argoproj/argo-cd/blob/c55ac36b17614b61d4834fc3f21f3e598294d9cc/LICENSE)
  对比 Git 中的部署清单和 Kubernetes 集群现状，标出配置漂移。首次接入先查看差异，再决定是否自动同步。

- **[Woodpecker CI](https://github.com/woodpecker-ci/woodpecker)** · [核对说明](https://github.com/woodpecker-ci/woodpecker/blob/9a2888a73e511b0139cab8960eecfcd910eb7c5f/README.md) · [Apache-2.0](https://github.com/woodpecker-ci/woodpecker/blob/9a2888a73e511b0139cab8960eecfcd910eb7c5f/LICENSE)
  把测试、打包和发布拆成流水线步骤，按提交事件决定运行范围。让外部贡献只触发无需发布凭据的检查。

- **[OpenTelemetry Collector](https://github.com/open-telemetry/opentelemetry-collector)** · [核对说明](https://github.com/open-telemetry/opentelemetry-collector/blob/f02144fe4c48417712f37d5659caa0ba657c249e/README.md) · [Apache-2.0](https://github.com/open-telemetry/opentelemetry-collector/blob/f02144fe4c48417712f37d5659caa0ba657c249e/LICENSE)
  集中接收服务的日志、指标和追踪数据，处理后转发到观测后端。先过滤敏感属性，再开启外部数据导出。

- **[Grafana Loki](https://github.com/grafana/loki)** · [核对说明](https://github.com/grafana/loki/blob/49cc52b0b7befa0cfe660dafc47edb05f843e831/README.md) · [AGPL-3.0](https://github.com/grafana/loki/blob/49cc52b0b7befa0cfe660dafc47edb05f843e831/LICENSE)
  按服务和环境标签检索集中日志，排查新版本上线后的异常。将请求编号留在日志正文中，避免标签值过多。

- **[Grafana](https://github.com/grafana/grafana)** · [核对说明](https://github.com/grafana/grafana/blob/708019f3eefdaf2e80060ff8f6a9c13490568b9a/README.md) · [AGPL-3.0](https://github.com/grafana/grafana/blob/708019f3eefdaf2e80060ff8f6a9c13490568b9a/LICENSE)
  把发布前后的错误率、延迟和资源使用量放在同一张仪表盘上。标出部署时间，再用相同时间跨度做对比。

- **[Prometheus Alertmanager](https://github.com/prometheus/alertmanager)** · [核对说明](https://github.com/prometheus/alertmanager/blob/448acfea2e7a9ac15e4b2d678a7e5e6e552e1700/README.md) · [Apache-2.0](https://github.com/prometheus/alertmanager/blob/448acfea2e7a9ac15e4b2d678a7e5e6e552e1700/LICENSE)
  将重复告警合并，按服务或严重程度分派给合适的值班人员。先用测试接收端验证分组和静默规则。

- **[Grafana Tempo](https://github.com/grafana/tempo)** · [核对说明](https://github.com/grafana/tempo/blob/ce479ba53b49b60de68f6da4b37bb8a6941373a0/README.md) · [AGPL-3.0](https://github.com/grafana/tempo/blob/ce479ba53b49b60de68f6da4b37bb8a6941373a0/LICENSE)
  沿着一条请求的分布式追踪，定位跨服务调用中耗时最长的环节。先确认请求经过多个服务时仍保留追踪上下文。

- **[Prometheus](https://github.com/prometheus/prometheus)** · [核对说明](https://github.com/prometheus/prometheus/blob/6aea7b8faf8afab2bc49c1466eb2978a8523ca48/README.md) · [Apache-2.0](https://github.com/prometheus/prometheus/blob/6aea7b8faf8afab2bc49c1466eb2978a8523ca48/LICENSE)
  定期采集服务指标，用时间序列查询观察发布后的负载变化。先记录请求总数和失败数，再计算错误率。

- **[Caddy](https://github.com/caddyserver/caddy)** · [核对说明](https://github.com/caddyserver/caddy/blob/78f43c87ec1f1028631b612061eb57bef44d5f72/README.md) · [Apache-2.0](https://github.com/caddyserver/caddy/blob/78f43c87ec1f1028631b612061eb57bef44d5f72/LICENSE)
  用简短配置托管静态站点，或将浏览器请求代理到应用服务。只公开构建产物目录，避免暴露工程文件。

- **[Helm](https://github.com/helm/helm)** · [核对说明](https://github.com/helm/helm/blob/b7d816c989077db831c8a6b7f80bd7f4fe7fd71b/README.md) · [Apache-2.0](https://github.com/helm/helm/blob/b7d816c989077db831c8a6b7f80bd7f4fe7fd71b/LICENSE)
  将 Kubernetes 清单打包成 Helm Chart，按环境调整镜像版本和资源限制。部署前先在本地渲染，检查实际生成的清单。

- **[Task](https://github.com/go-task/task)** · [核对说明](https://github.com/go-task/task/blob/4c185856d69ca9924e9d7340b9aa2489a62ee4fe/README.md) · [MIT](https://github.com/go-task/task/blob/4c185856d69ca9924e9d7340b9aa2489a62ee4fe/LICENSE)
  用 Taskfile 统一构建、测试和打包命令，减少本地与流水线的差异。先定义不需要网络或发布权限的检查任务。

- **[Traefik Proxy](https://github.com/traefik/traefik)** · [核对说明](https://github.com/traefik/traefik/blob/b66bd2d9997f3e101644213552880acd6442bf78/README.md) · [MIT](https://github.com/traefik/traefik/blob/b66bd2d9997f3e101644213552880acd6442bf78/LICENSE.md)
  根据服务发现信息更新反向代理路由，连接多容器应用的公开入口。关闭默认暴露，只为获准公开的服务配置路由。

## 数据与分析

- **[DuckDB](https://github.com/duckdb/duckdb)** · 入门 · [核对说明](https://github.com/duckdb/duckdb/blob/deda2fd944542d5ce1313f770d795687d70c3ac8/README.md) · [MIT](https://github.com/duckdb/duckdb/blob/deda2fd944542d5ce1313f770d795687d70c3ac8/LICENSE)
  用一条 SQL 联查本机的 CSV 与 Parquet 文件，快速盘点行数和分布。导入时把带前导零的编号列明确设为文本。

- **[Pydantic](https://github.com/pydantic/pydantic)** · 入门 · [核对说明](https://github.com/pydantic/pydantic/blob/46d5cfee040fbf054d1cf761dc834b7c70bcdfbb/README.md) · [MIT](https://github.com/pydantic/pydantic/blob/46d5cfee040fbf054d1cf761dc834b7c70bcdfbb/LICENSE)
  用 Python 类型标注约束接口输入，定位嵌套对象中出错的字段。需要保留原始类型时，显式开启严格校验。

- **[Polars](https://github.com/pola-rs/polars)** · [核对说明](https://github.com/pola-rs/polars/blob/7261e55538c545ecf09880641cb3c4916e8a608f/README.md) · [MIT](https://github.com/pola-rs/polars/blob/7261e55538c545ecf09880641cb3c4916e8a608f/LICENSE)
  用惰性查询串起筛选、分组和连接，生成可复用的批处理流程。先查看查询计划，确认筛选是否提前执行。

- **[csvkit](https://github.com/wireservice/csvkit)** · [核对说明](https://github.com/wireservice/csvkit/blob/07ea46a091d5a3429a9772b8afe1725713032f7f/README.rst) · [MIT](https://github.com/wireservice/csvkit/blob/07ea46a091d5a3429a9772b8afe1725713032f7f/COPYING)
  在终端查看列名、挑选字段并合并多份结构相近的表格。合并前先核对分隔符、编码和重复列名。

- **[dlt](https://github.com/dlt-hub/dlt)** · [核对说明](https://github.com/dlt-hub/dlt/blob/0a2618b470d2899fe2cf0ebd0a83b00f3dd64ce1/README.md) · [Apache-2.0 core / dltHub separate](https://github.com/dlt-hub/dlt/blob/0a2618b470d2899fe2cf0ebd0a83b00f3dd64ce1/README.md)
  用 Python 把分页接口的数据分批写入数据库，保留增量同步进度。用两批有重叠的数据验证主键去重策略。

- **[dbt](https://github.com/dbt-labs/dbt)** · [核对说明](https://github.com/dbt-labs/dbt/blob/b0c589603a98a6966d301aa50fc751b074e0938a/README.md) · [Apache-2.0 source / distribution varies](https://github.com/dbt-labs/dbt/blob/b0c589603a98a6966d301aa50fc751b074e0938a/README.md)
  把报表里的 SQL 拆成彼此引用的模型，为关键字段补上数据测试。先核对主版本，旧版 Python 项目对应独立分支。

- **[GX Core](https://github.com/fivetran/great_expectations)** · [核对说明](https://github.com/fivetran/great_expectations/blob/8af0e83b93a538f6a7e6438efdaa892ad2fb4f00/README.md) · [Apache-2.0](https://github.com/fivetran/great_expectations/blob/8af0e83b93a538f6a7e6438efdaa892ad2fb4f00/LICENSE)
  将唯一性、缺失比例和数值范围写成规则，逐批检查导入数据。给每条规则准备一份应当失败的小样本。

- **[Soda Core](https://github.com/sodadata/soda-core)** · [核对说明](https://github.com/sodadata/soda-core/blob/206bcec61390574919dcc20073db7c6c5155b8e4/README.md) · [Elastic-2.0](https://github.com/sodadata/soda-core/blob/206bcec61390574919dcc20073db7c6c5155b8e4/LICENSE)
  用 YAML 记录数据契约，在表结构或内容偏离约定时给出结果。先约定允许缺失的字段，再确定告警阈值。

- **[Apache Superset](https://github.com/apache/superset)** · [核对说明](https://github.com/apache/superset/blob/f71ae6ca1f81538adf8e252d7665184d05ac7a98/README.md) · [Apache-2.0 / OFL-1.1 fonts](https://github.com/apache/superset/blob/f71ae6ca1f81538adf8e252d7665184d05ac7a98/LICENSE.txt)
  从一条经过核对的 SQL 构建数据集，再用图表展示指标变化。按同一时间窗口对照原查询和图表聚合值。

- **[Metabase](https://github.com/metabase/metabase)** · [核对说明](https://github.com/metabase/metabase/blob/dec45bbe6f3aafa80d8949e02fd0b4ac3cbab061/README.md) · [AGPL-3.0 / commercial](https://github.com/metabase/metabase/blob/dec45bbe6f3aafa80d8949e02fd0b4ac3cbab061/LICENSE.txt)
  用可视化查询整理常见业务问题，让团队按条件重复查看结果。先用只读数据库账号核对团队可见的字段。

- **[pgvector](https://github.com/pgvector/pgvector)** · [核对说明](https://github.com/pgvector/pgvector/blob/e0ad4e01eb0177d3f2506463f80a28d244bf8779/README.md) · [PostgreSQL License](https://github.com/pgvector/pgvector/blob/e0ad4e01eb0177d3f2506463f80a28d244bf8779/LICENSE)
  在 PostgreSQL 表中保存向量，结合普通字段筛选相似记录。先用精确查询做基准，再评估近似索引的召回率。

- **[Qdrant](https://github.com/qdrant/qdrant)** · [核对说明](https://github.com/qdrant/qdrant/blob/59dc45d1027ff33546093a6448b28a53d719544b/README.md) · [Apache-2.0](https://github.com/qdrant/qdrant/blob/59dc45d1027ff33546093a6448b28a53d719544b/LICENSE)
  按元数据限制向量检索范围，让相似内容查询遵守语种和版本条件。用相同问题跨语种测试，检查过滤条件是否生效。

- **[LanceDB](https://github.com/lancedb/lancedb)** · [核对说明](https://github.com/lancedb/lancedb/blob/84dc38de480d27e24f4ea5e3ace29a6aeea94657/README.md) · [Apache-2.0](https://github.com/lancedb/lancedb/blob/84dc38de480d27e24f4ea5e3ace29a6aeea94657/LICENSE)
  在本机表中关联媒体、向量和元数据，为素材库搭建相似搜索。保存模型版本，避免混用不同来源的向量。

- **[Apache Kafka](https://github.com/apache/kafka)** · [核对说明](https://github.com/apache/kafka/blob/d1b1a55a28aed39c7c6de70fd672dfd3650451fc/README.md) · [Apache-2.0 + binary notices](https://github.com/apache/kafka/blob/d1b1a55a28aed39c7c6de70fd672dfd3650451fc/LICENSE)
  用可回放的事件流连接数据生产者和消费者，复现处理顺序问题。顺序保证限于分区，先确定同类事件的分区键。

## 文档与本地化

- **[Pandoc](https://github.com/jgm/pandoc)** · 入门 · [核对说明](https://github.com/jgm/pandoc/blob/8df700c457e0b0f9b6c9c6f475bdd58e5fb69d30/README.md) · [GPL-2.0-or-later + exceptions](https://github.com/jgm/pandoc/blob/8df700c457e0b0f9b6c9c6f475bdd58e5fb69d30/COPYRIGHT)
  将同一份 Markdown 手稿转换成网页和可编辑的 Word 文档。用含脚注和跨页表格的样稿检查输出样式。

- **[markdown-it](https://github.com/markdown-it/markdown-it)** · 入门 · [核对说明](https://github.com/markdown-it/markdown-it/blob/7963b5fbc017ae56a0439675433b39581fd83619/README.md) · [MIT](https://github.com/markdown-it/markdown-it/blob/7963b5fbc017ae56a0439675433b39581fd83619/LICENSE)
  将 Markdown 解析为可遍历的标记序列，再按规则渲染成网页。处理外部输入时保留默认的原始 HTML 限制。

- **[Docling](https://github.com/docling-project/docling)** · [核对说明](https://github.com/docling-project/docling/blob/41d0721fbbfadd206b1a7a0de828b3be6a0ab1b3/README.md) · [MIT code / per-model licenses](https://github.com/docling-project/docling/blob/41d0721fbbfadd206b1a7a0de828b3be6a0ab1b3/README.md)
  从 PDF 等文件提取标题、段落和表格，整理成可继续加工的结构。抽查双栏页面的阅读顺序和合并单元格。

- **[Sphinx](https://github.com/sphinx-doc/sphinx)** · [核对说明](https://github.com/sphinx-doc/sphinx/blob/456bf308c6fdf530a7f3e03098462470381bca93/README.rst) · [BSD-2-Clause](https://github.com/sphinx-doc/sphinx/blob/456bf308c6fdf530a7f3e03098462470381bca93/LICENSE.rst)
  将教程、模块说明和函数签名编成带交叉引用的技术手册。将失效的交叉引用设为构建时需要修复的警告。

- **[Docusaurus](https://github.com/meta/docusaurus)** · [核对说明](https://github.com/meta/docusaurus/blob/b6e584a7c825b5e10c374e78c67bbc8834c6d5a5/README.md) · [MIT code / CC BY 4.0 docs](https://github.com/meta/docusaurus/blob/b6e584a7c825b5e10c374e78c67bbc8834c6d5a5/README.md)
  把版本化文档、更新日志和多语言页面组织在同一项目网站。仅为仍在维护的版本保留独立文档快照。

- **[Payload](https://github.com/payloadcms/payload)** · [核对说明](https://github.com/payloadcms/payload/blob/e2ef403795f40adaa150f53263b49c0adc86c5cf/README.md) · [MIT](https://github.com/payloadcms/payload/blob/e2ef403795f40adaa150f53263b49c0adc86c5cf/LICENSE.md)
  用 TypeScript 描述文章字段和内容集合，为编辑团队生成管理界面。先验证草稿预览和公开读取使用不同权限。

- **[textlint](https://github.com/textlint/textlint)** · [核对说明](https://github.com/textlint/textlint/blob/792793c64a6c275e838ef9abf95e868ab383c092/README.md) · [MIT](https://github.com/textlint/textlint/blob/792793c64a6c275e838ef9abf95e868ab383c092/LICENSE)
  把用词、标点和书写习惯整理成规则，逐段检查 Markdown 文稿。选择与文稿语言匹配的规则包，再逐条启用。

- **[Vale](https://github.com/vale-cli/vale)** · [核对说明](https://github.com/vale-cli/vale/blob/44ce076df12e2a7303d91567d925fac7ea2c9da0/README.md) · [MIT](https://github.com/vale-cli/vale/blob/44ce076df12e2a7303d91567d925fac7ea2c9da0/LICENSE)
  将产品名称和术语偏好写成风格规则，在文档评审时标出不一致。先收录常见误写并为代码示例设置例外。

- **[LanguageTool](https://github.com/languagetool-org/languagetool)** · [核对说明](https://github.com/languagetool-org/languagetool/blob/4fb103ce527425a2ff01361cc3f044d9acd0376b/README.md) · [LGPL-2.1-or-later core](https://github.com/languagetool-org/languagetool/blob/4fb103ce527425a2ff01361cc3f044d9acd0376b/README.md)
  检查多语种说明文档中的拼写和语法问题，供编辑逐条复核。先设置语言变体，再将专有名词加入词典。

- **[i18next](https://github.com/i18next/i18next)** · [核对说明](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/README.md) · [MIT](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/LICENSE)
  按模块拆分翻译资源，配置缺失词条的回退语言和插值方式。让测试记录缺失键，避免回退文案掩盖漏译。

- **[Weblate](https://github.com/WeblateOrg/weblate)** · [核对说明](https://github.com/WeblateOrg/weblate/blob/855ea5972822d938dec8702385ffae6c94c33944/README.rst) · [GPL-3.0-or-later](https://github.com/WeblateOrg/weblate/blob/855ea5972822d938dec8702385ffae6c94c33944/README.rst)
  将翻译、复审和版本库同步连起来，跟踪每种语言的未完成词条。先在独立分支试验同步，明确谁负责合并。

- **[Translate Toolkit](https://github.com/translate/translate)** · [核对说明](https://github.com/translate/translate/blob/6707dfc9d8f8d3a6fb002f925c779c5e0cfb4b9c/README.rst) · [GPL-3.0 + file notices](https://github.com/translate/translate/blob/6707dfc9d8f8d3a6fb002f925c779c5e0cfb4b9c/COPYING)
  转换和检查本地化文件，迁移时保留上下文与待译条目。用带占位符的样本往返转换，再比较差异。

- **[Argos Translate](https://github.com/argosopentech/argos-translate)** · [核对说明](https://github.com/argosopentech/argos-translate/blob/5d65831325b9a7971431e532d2e8c98e0c577090/README.md) · [MIT or CC0](https://github.com/argosopentech/argos-translate/blob/5d65831325b9a7971431e532d2e8c98e0c577090/README.md)
  安装目标语言对的模型后，在本机为短文和标签生成离线初译。确认直译模型是否可用，人工复核中转翻译。

- **[LibreTranslate](https://github.com/LibreTranslate/LibreTranslate)** · [核对说明](https://github.com/LibreTranslate/LibreTranslate/blob/f449fcf0f20d73f2faa67093b556a1841e010d97/README.md) · [AGPL-3.0](https://github.com/LibreTranslate/LibreTranslate/blob/f449fcf0f20d73f2faa67093b556a1841e010d97/LICENSE)
  通过自托管翻译接口批量处理多语言草稿，接入已有内容流程。先确认实例支持的语言对和单次请求长度。

- **[FormatJS](https://github.com/formatjs/formatjs)** · 仅供查阅 · [许可待核](https://github.com/formatjs/formatjs/blob/4b1d4bf645b71d7b8f1018c3be46d2753fa4c3f9/README.md) · [Scope varies](https://github.com/formatjs/formatjs/blob/4b1d4bf645b71d7b8f1018c3be46d2753fa4c3f9/README.md)
  在界面文案中处理复数、日期和货币格式，让同一消息适配多地。测试零、单数和多种复数形式，保留变量名。

## 维护与复核

只改清单与模板。Node.js 22 或更高版本即可构建，无需安装依赖。先看待核许可，再看入门项 30 天、进阶项 90 天的复核队列。默认分支 730 天无提交时检查兼容性。

~~~sh
node tools/build.mjs
node tools/build.mjs --check
node --test
node tools/review.mjs
~~~

联网时运行 `node tools/links.mjs` 核对主页。加 `--evidence` 逐一检查固定提交里的 README 和许可链接。限流或超时需单独复查。请按[贡献指南](CONTRIBUTING.md)提报失效链接、迁移或描述错误。
