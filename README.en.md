# Awesome Vibe Coding

[简体中文](README.md) · [Download offline index](https://github.com/RanchoNICEGUY/awesome-vibe-coding/archive/refs/heads/main.zip) · [Data](data/resources.json) · [Contribute](CONTRIBUTING.md)

From fixing a search box to checking a build before it ships. Browse 185 public repositories by 13 topics, start with 26 picks or follow one of 6 short exercises.

**Checked 2026-12-30** · 10 scoped smoke tests, 171 documentation reviews and 4 reference-only entries with unresolved license scope.

**[Start with tested tools](#what-we-ran)** · See the version and task behind each check, or use the matching filter in the offline index.

Download, extract and open `index.html`. Press `/` to search, bookmark entries and export Markdown. Filters and picks live in the URL fragment. Check your search terms before sharing it.

![Offline browser with categories, practice routes and bookmarks](web/preview.en.png)

## Choose a task

| Topic | Entries | Start here |
| --- | ---: | --- |
| [AI coding](#ai-coding) | 13 | [Codex CLI](https://github.com/openai/codex) · [Spec Kit](https://github.com/github/spec-kit) |
| [Agents and evaluation](#agents-and-evaluation) | 13 | [OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python) · [LangGraph](https://github.com/langchain-ai/langgraph) |
| [MCP and tools](#mcp-and-tools) | 13 | [Model Context Protocol](https://github.com/modelcontextprotocol/modelcontextprotocol) · [MCP Inspector](https://github.com/modelcontextprotocol/inspector) |
| [Coding skills](#coding-skills) | 13 | [Agent Skills](https://github.com/agentskills/agentskills) · [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) |
| [UI components](#ui-components) | 16 | [shadcn/ui](https://github.com/shadcn-ui/ui) · [React Aria](https://github.com/adobe/react-spectrum) |
| [Design systems and type](#design-systems-and-type) | 15 | [Style Dictionary](https://github.com/style-dictionary/style-dictionary) · [Lucide](https://github.com/lucide-icons/lucide) |
| [Motion and graphics](#motion-and-graphics) | 16 | [Motion](https://github.com/motiondivision/motion) · [AutoAnimate](https://github.com/formkit/auto-animate) |
| [CLI and environments](#cli-and-environments) | 14 | [ripgrep](https://github.com/BurntSushi/ripgrep) · [Git](https://github.com/git/git) |
| [Testing and quality](#testing-and-quality) | 15 | [Playwright](https://github.com/microsoft/playwright) · [axe-core](https://github.com/dequelabs/axe-core) |
| [Security and dependencies](#security-and-dependencies) | 14 | [Gitleaks](https://github.com/gitleaks/gitleaks) · [OSV-Scanner](https://github.com/google/osv-scanner) |
| [Shipping and observability](#shipping-and-observability) | 14 | [actions/checkout](https://github.com/actions/checkout) · [Docker Compose](https://github.com/docker/compose) |
| [Data and analytics](#data-and-analytics) | 14 | [DuckDB](https://github.com/duckdb/duckdb) · [Pydantic](https://github.com/pydantic/pydantic) |
| [Docs and localization](#docs-and-localization) | 15 | [Pandoc](https://github.com/jgm/pandoc) · [markdown-it](https://github.com/markdown-it/markdown-it) |

Each tool has one primary category. Starter picks address a clear task with a small, observable trial. Other entries serve more specific platforms and workflows. Check licensing and permissions before installing skills or connecting a service.

## Practice routes

Use synthetic data and a disposable workspace. Each exercise includes an observable outcome. The combinations have not been certified end to end.

### Fix one search bug

Make search ignore surrounding spaces while preserving spaces between words.

1. [Spec Kit](https://github.com/github/spec-kit) — Specify expected results for three queries, including one made entirely of spaces.
2. [Vitest](https://github.com/vitest-dev/vitest) — Reproduce the bug with a phrase, a padded copy and a spaces-only query.
3. [Codex CLI](https://github.com/openai/codex) — Ask the assistant to change only the query handler and rerun those tests.
4. [Git](https://github.com/git/git) — Compare working and staged changes. Only the query handler and tests should differ.

**Check** · The first two searches find the same phrase. The blank query shows all results.

### Correct a form with the keyboard

Help keyboard users find and fill in a missing date.

1. [Penpot](https://github.com/penpot/penpot) — Sketch the empty field, its error state and the corrected form.
2. [React Aria](https://github.com/adobe/react-spectrum) — Add a visible label to the required date field and associate the error with it.
3. [Testing Library user-event](https://github.com/testing-library/user-event) — Submit the blank form by keyboard and check focus while the error is visible.
4. [axe-core](https://github.com/dequelabs/axe-core) — Scan the error state, then enter a date by keyboard and resubmit.

**Check** · An empty submission returns focus to the date. The error clears once the date is valid.

### Respect reduced motion on expanding cards

Make the full card readable with either motion preference.

1. [Web Quality Skills](https://github.com/addyosmani/web-quality-skills) — Use the accessibility guidance to list what must be visible before and after expansion.
2. [Motion](https://github.com/motiondivision/motion) — Animate expansion normally and reveal details immediately when reduced motion is requested.
3. [Playwright](https://github.com/microsoft/playwright) — Emulate both preferences and expand and collapse the card by keyboard.

**Check** · Both modes reveal the same text. Nothing slides in reduced-motion mode.

### Turn a tiny CSV into an offline report

Build a local summary page from three fictional orders.

1. [csvkit](https://github.com/wireservice/csvkit) — Create three orders with amounts 2, 3 and 5. Check the amount column name.
2. [DuckDB](https://github.com/duckdb/duckdb) — Query the local CSV for the row count and the sum of the amounts.
3. [Pandoc](https://github.com/jgm/pandoc) — Put both figures in a Markdown table and convert it to standalone HTML.

**Check** · Open the report offline and confirm it shows three orders totaling 10.

### Connect a single read-only lookup

Allow lookups in a fictional product table without touching files or real accounts.

1. [MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk) — Keep two records in memory and expose only a lookup by product ID.
2. [MCP Inspector](https://github.com/modelcontextprotocol/inspector) — Connect to your own local server. Try a known ID and an unknown one.
3. [OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python) — List the available tools locally and check that the agent can call only the lookup.

**Check** · A known ID returns its product. An unknown ID returns a miss. The tool list has one entry.

### Rehearse a static site handoff locally

Inspect the files visitors would receive from a separate build directory.

1. [Gitleaks](https://github.com/gitleaks/gitleaks) — Scan your build directory and review each redacted alert.
2. [Syft](https://github.com/anchore/syft) — Generate a package inventory of the build and compare it with your expectations.
3. [Caddy](https://github.com/caddyserver/caddy) — Put a dummy probe.txt outside the build folder. Serve only that folder on loopback.
4. [curl](https://github.com/curl/curl) — Request / and /probe.txt and expect 200 and 404 respectively.

**Check** · The home page succeeds, the outside file returns 404 and all alerts have been reviewed.

## What we ran

| Tool | Version | Scope |
| --- | --- | --- |
| [GitHub CLI](https://github.com/cli/cli) | 2.101.0 | Read default branch and license metadata for public repositories. |
| [ripgrep](https://github.com/BurntSushi/ripgrep) | 15.2.0 | Match a whole word and verify its line number. |
| [jq](https://github.com/jqlang/jq) | 1.7.1 | Filter a JSON array by a boolean and return its name. |
| [Git](https://github.com/git/git) | 2.54.0 | Stage one file in a temporary Git repository and check added status. |
| [curl](https://github.com/curl/curl) | 8.14.1 | Fetch a loopback HTTP response and verify the body. |
| [Deno](https://github.com/denoland/deno) | 2.9.8 | Run a local TypeScript arithmetic example offline. |
| [uv](https://github.com/astral-sh/uv) | 0.12.1 | Create an offline project and check its package name. |
| [Playwright](https://github.com/microsoft/playwright) | 1.64.0 (Python) | Used the Python binding in clean browser contexts for offline search, combined filters and keyboard navigation. |
| [axe-core](https://github.com/dequelabs/axe-core) | 4.14.1 | Scanned an offline index in its initial, English detail and no-results states. Reviewed uncertain contrast readings separately. |
| [actions/checkout](https://github.com/actions/checkout) | v7.0.1 | Checked out a public repository on a Linux runner with read-only permissions and credentials persistence off. Build and link checks followed. |

Each result applies to its stated version and task. Versions can predate the default branch. The [offline script](tools/smoke.py) reproduces six CLI trials without installing missing commands.

Names link to upstream repositories. Verification labels link to a pinned README. License links point to the relevant file at that revision. See the [manifest](data/resources.json) or offline page for default-branch dates. Terms depend on component, asset and version. Read the [scope notes](NOTICE.md).

## AI coding

- **[Codex CLI](https://github.com/openai/codex)** · Start here · [README checked](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/README.md) · [Apache-2.0](https://github.com/openai/codex/blob/cfbdbdcc4a6308425c91e70d30fca332f1bdd530/LICENSE)
  Trace dependencies across files, edit a working tree and run local tests from the terminal. Start in read-only mode to map the impact before granting write access.

- **[Spec Kit](https://github.com/github/spec-kit)** · Start here · [README checked](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/README.md) · [MIT](https://github.com/github/spec-kit/blob/571736d35db0f0611f2faf90bc0703f2eb632670/LICENSE)
  Turn a feature request into a specification, implementation plan and tasks for a coding assistant. Try the workflow on one small feature with explicit acceptance criteria.

- **[OpenSpec](https://github.com/Fission-AI/OpenSpec)** · [README checked](https://github.com/Fission-AI/OpenSpec/blob/7c853de78c51fc31a2728296f38eae754b9798d5/README.md) · [MIT](https://github.com/Fission-AI/OpenSpec/blob/7c853de78c51fc31a2728296f38eae754b9798d5/LICENSE)
  Record a proposal and specification changes so reviewers can identify exactly which behaviors will change. Include a scenario for behavior that must survive the change.

- **[Aider](https://github.com/Aider-AI/aider)** · [README checked](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/README.md) · [Apache-2.0](https://github.com/Aider-AI/aider/blob/5dc9490bb35f9729ef2c95d00a19ccd30c26339c/LICENSE.txt)
  Select files for a pairing session in the terminal and inspect the resulting changes with Git. Check the auto-commit settings before working on a branch with pending edits.

- **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** · [README checked](https://github.com/google-gemini/gemini-cli/blob/d27a9316881a8e3d9d63bdfc8576422b0cd0a9d1/README.md) · [Apache-2.0 (code)](https://github.com/google-gemini/gemini-cli/blob/d27a9316881a8e3d9d63bdfc8576422b0cd0a9d1/LICENSE)
  Use project instructions and file search to locate an implementation and draft a focused edit in the terminal. Check eligibility first. The current CLI targets enterprise Code Assist accounts.

- **[Cline](https://github.com/cline/cline)** · [README checked](https://github.com/cline/cline/blob/9989d14323e87ca176c90916100e9437751b9129/README.md) · [Apache-2.0](https://github.com/cline/cline/blob/9989d14323e87ca176c90916100e9437751b9129/LICENSE)
  Follow a task in the editor and review proposed file edits and terminal operations step by step. Keep per-action approval on for unfamiliar projects, especially during dependency installation.

- **[OpenCode](https://github.com/anomalyco/opencode)** · [README checked](https://github.com/anomalyco/opencode/blob/8bbf65c9992a07bd24ac99d7e7c4733f7e76c2bf/README.md) · [MIT](https://github.com/anomalyco/opencode/blob/8bbf65c9992a07bd24ac99d7e7c4733f7e76c2bf/LICENSE)
  Switch models and agents in the terminal to plan and implement changes against the same codebase. Use the same starting commit and acceptance command when comparing models.

- **[OpenHands · Agent Canvas](https://github.com/OpenHands/OpenHands)** · [README checked](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/README.md) · [MIT (repository)](https://github.com/OpenHands/OpenHands/blob/0451ea0a9d616bdd23297fc439e4b4eed999dc8a/LICENSE)
  Delegate a well-scoped repository task to a software agent and inspect its fix in an isolated runtime. Mount a disposable working copy and limit network and credential access to the task.

- **[Zed](https://github.com/zed-industries/zed)** · [README checked](https://github.com/zed-industries/zed/blob/a83ce67129ca2ba66addf5f5707cd2aa775f9f5b/README.md) · [GPL-3.0-or-later / Apache-2.0 (by component)](https://github.com/zed-industries/zed/blob/a83ce67129ca2ba66addf5f5707cd2aa775f9f5b/README.md)
  Review agent sessions alongside source files and diffs without leaving the editor. Try a single-file edit and check which context is sent to the model.

- **[Awesome Copilot](https://github.com/github/awesome-copilot)** · [README checked](https://github.com/github/awesome-copilot/blob/ea868734db309b254d2aad21a2e6bc04b71f2304/README.md) · [MIT (repository)](https://github.com/github/awesome-copilot/blob/ea868734db309b254d2aad21a2e6bc04b71f2304/LICENSE)
  Find community examples of Copilot instructions, prompts and agent configuration by technology stack. Pilot one team convention and check it against existing instructions.

- **[Ollama](https://github.com/ollama/ollama)** · [README checked](https://github.com/ollama/ollama/blob/16d307bab08134bb7c56d7b13aee7c225b4172b7/README.md) · [MIT (runtime)](https://github.com/ollama/ollama/blob/16d307bab08134bb7c56d7b13aee7c225b4172b7/LICENSE)
  Run a model locally and connect its inference API to an editor or custom coding assistant. Choose a model that fits available memory and check the terms for its weights.

- **[Compound Engineering](https://github.com/EveryInc/compound-engineering-plugin)** · [README checked](https://github.com/EveryInc/compound-engineering-plugin/blob/0352f7cf2ca479365503629f964d7b67432e6375/README.md) · [MIT](https://github.com/EveryInc/compound-engineering-plugin/blob/0352f7cf2ca479365503629f964d7b67432e6375/LICENSE)
  Connect planning, implementation and review, then document lessons that can inform the next change. Document how to reproduce and verify a fix so the next task can use it.

- **[Qwen Code](https://github.com/QwenLM/qwen-code)** · [README checked](https://github.com/QwenLM/qwen-code/blob/8d3599cbf6265ecd881a21c8e610846ea3b79d68/README.md) · [Apache-2.0](https://github.com/QwenLM/qwen-code/blob/8d3599cbf6265ecd881a21c8e610846ea3b79d68/LICENSE)
  Explain a codebase, plan a refactor and verify incremental edits from the command line. Ask for the relevant tests first, then limit which files may change.

## Agents and evaluation

- **[OpenAI Agents SDK for Python](https://github.com/openai/openai-agents-python)** · Start here · [README checked](https://github.com/openai/openai-agents-python/blob/528f409c852ed4eadfae114554d83716ee2a4a35/README.md) · [MIT](https://github.com/openai/openai-agents-python/blob/528f409c852ed4eadfae114554d83716ee2a4a35/LICENSE)
  Connect handoffs, tool calls and traces to inspect the path a task takes across agents. Start with one tool and use a failing example to decide whether to add a second agent.

- **[LangGraph](https://github.com/langchain-ai/langgraph)** · Start here · [README checked](https://github.com/langchain-ai/langgraph/blob/8f0eb9294b76c888c3b7398aedda3daa03ac055e/README.md) · [MIT](https://github.com/langchain-ai/langgraph/blob/8f0eb9294b76c888c3b7398aedda3daa03ac055e/LICENSE)
  Model interruptible agent work as a state graph and resume from saved checkpoints. Interrupt a run around a side effect and check for duplicate writes on resume.

- **[Google ADK for Python](https://github.com/google/adk-python)** · [README checked](https://github.com/google/adk-python/blob/c59d01d63b1fa5549a1637be1512047c7167d9eb/README.md) · [Apache-2.0](https://github.com/google/adk-python/blob/c59d01d63b1fa5549a1637be1512047c7167d9eb/LICENSE)
  Define agents, tools and sessions in Python and check how a multi-turn task progresses locally. Interleave two conversations and check that their session state stays separate.

- **[Microsoft Agent Framework](https://github.com/microsoft/agent-framework)** · [README checked](https://github.com/microsoft/agent-framework/blob/c09d731809d1405d8a3ec460196859fd5d5d72a4/README.md) · [MIT](https://github.com/microsoft/agent-framework/blob/c09d731809d1405d8a3ec460196859fd5d5d72a4/LICENSE)
  Coordinate agents in a workflow with explicit steps and human approval for consequential actions. Test a rejected approval and verify that downstream actions do not run.

- **[Pydantic AI](https://github.com/pydantic/pydantic-ai)** · [README checked](https://github.com/pydantic/pydantic-ai/blob/ef5b3405d63f3a7357dab7ed8342530a5e67b2fd/README.md) · [MIT](https://github.com/pydantic/pydantic-ai/blob/ef5b3405d63f3a7357dab7ed8342530a5e67b2fd/LICENSE)
  Declare typed results for a Python agent and catch missing fields or invalid values early. Add domain checks for dates and ranges alongside schema validation.

- **[LangChain](https://github.com/langchain-ai/langchain)** · [README checked](https://github.com/langchain-ai/langchain/blob/637122efe78a78436d97839227bbd2100c26db33/README.md) · [MIT](https://github.com/langchain-ai/langchain/blob/637122efe78a78436d97839227bbd2100c26db33/LICENSE)
  Connect models and tools through common interfaces and compare providers on one task. Retest tool arguments and structured outputs when changing models.

- **[Haystack](https://github.com/deepset-ai/haystack)** · [README checked](https://github.com/deepset-ai/haystack/blob/880b1ea7d5a3af0229649ef81f5d297293da35d1/README.md) · [Apache-2.0](https://github.com/deepset-ai/haystack/blob/880b1ea7d5a3af0229649ef81f5d297293da35d1/LICENSE)
  Build a document question-answering pipeline and diagnose retrieval separately from generation. Check whether the retrieved passages contain the answer before tuning the prompt.

- **[Phoenix](https://github.com/Arize-ai/phoenix)** · [README checked](https://github.com/Arize-ai/phoenix/blob/aa358188547e423dc060ecf3840da25d7b15fe13/README.md) · [Elastic-2.0 (core) / Apache-2.0 (select packages)](https://github.com/Arize-ai/phoenix/blob/aa358188547e423dc060ecf3840da25d7b15fe13/LICENSE)
  Find failing steps in agent traces and turn representative failures into regression experiments. Trace synthetic inputs first and inspect logs for sensitive fields before using real traffic.

- **[Ragas](https://github.com/vibrantlabsai/ragas)** · [README checked](https://github.com/vibrantlabsai/ragas/blob/8c63f10d500c44efbf24fdb9e2920de2104c321c/README.md) · [Apache-2.0](https://github.com/vibrantlabsai/ragas/blob/8c63f10d500c44efbf24fdb9e2920de2104c321c/LICENSE)
  Measure retrieval quality and answer grounding separately to localize failures in a question-answering system. Calibrate the scores against a small human-labeled set before comparing versions.

- **[DeepEval](https://github.com/confident-ai/deepeval)** · [README checked](https://github.com/confident-ai/deepeval/blob/faddf9fdd909f3aa79c564ca24955739570ff8f1/README.md) · [Apache-2.0](https://github.com/confident-ai/deepeval/blob/faddf9fdd909f3aa79c564ca24955739570ff8f1/LICENSE.md)
  Turn quality requirements into tests and rerun them after a model or prompt change. Check format with deterministic rules before asking a model to judge open-ended answers.

- **[Promptfoo](https://github.com/promptfoo/promptfoo)** · [README checked](https://github.com/promptfoo/promptfoo/blob/4ee820a3f915067f9e03dd8d55f38c73e71f4652/README.md) · [MIT](https://github.com/promptfoo/promptfoo/blob/4ee820a3f915067f9e03dd8d55f38c73e71f4652/LICENSE)
  Compare prompt and model combinations on shared inputs and flag responses that fail assertions. Keep one baseline and vary the prompt and model in separate experiments.

- **[Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai)** · [README checked](https://github.com/UKGovernmentBEIS/inspect_ai/blob/ef8f567ddb3452e4d218c585a31f2ef9a38e4bb2/README.md) · [MIT](https://github.com/UKGovernmentBEIS/inspect_ai/blob/ef8f567ddb3452e4d218c585a31f2ef9a38e4bb2/LICENSE)
  Define samples, solving steps and scorers separately to reuse the same evaluation task. Score a few examples by hand and compare them with the scorer output.

- **[Stagehand](https://github.com/browserbase/stagehand)** · [README checked](https://github.com/browserbase/stagehand/blob/5ef2e6f9e0c6c75802906b54dc4941282f53a3ef/README.md) · [MIT](https://github.com/browserbase/stagehand/blob/5ef2e6f9e0c6c75802906b54dc4941282f53a3ef/LICENSE)
  Combine natural-language actions and structured extraction in a browser agent that can handle layout changes. Use a test site and a dummy account. Reserve model calls for steps that change often.

## MCP and tools

- **[Model Context Protocol](https://github.com/modelcontextprotocol/modelcontextprotocol)** · Start here · [README checked](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/b01915d4bbce59b39f65a36a89282f40e72921a4/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/b01915d4bbce59b39f65a36a89282f40e72921a4/LICENSE)
  Consult the specification and message schemas to reconcile how a client and server interpret a field. Check the negotiated protocol version before looking up its specification.

- **[MCP Inspector](https://github.com/modelcontextprotocol/inspector)** · Start here · [README checked](https://github.com/modelcontextprotocol/inspector/blob/71cb25b2b4a6dfe168df27c4d85f480a8e5739f4/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/inspector/blob/71cb25b2b4a6dfe168df27c4d85f480a8e5739f4/LICENSE)
  List tools and resources exposed by a server and inspect its responses to hand-crafted inputs. Connect to a trusted test server and check the error for a missing required argument.

- **[MCP Reference Servers](https://github.com/modelcontextprotocol/servers)** · [README checked](https://github.com/modelcontextprotocol/servers/blob/aeb33c4a7f9761f1428760579209344cbb7cb997/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/servers/blob/aeb33c4a7f9761f1428760579209344cbb7cb997/LICENSE)
  Study tool registration, resource reads and request flow in reference servers from the protocol maintainers. For production use, review access controls and data boundaries beyond the reference examples.

- **[MCP Python SDK](https://github.com/modelcontextprotocol/python-sdk)** · [README checked](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/README.md) · [MIT](https://github.com/modelcontextprotocol/python-sdk/blob/528341bdd3b0a60b68823050865b18243e6c49ac/LICENSE)
  Expose a Python function to an MCP client with tool descriptions and input constraints. Wrap a pure function first to verify discovery and error handling.

- **[MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)** · [README checked](https://github.com/modelcontextprotocol/typescript-sdk/blob/09a097deb995baa66467bf044d21b62c1f9a0eef/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/typescript-sdk/blob/09a097deb995baa66467bf044d21b62c1f9a0eef/LICENSE)
  Build clients and servers in TypeScript and coordinate developer tools through negotiated capabilities. Match examples and package names to the same major version of the SDK.

- **[MCP Go SDK](https://github.com/modelcontextprotocol/go-sdk)** · [README checked](https://github.com/modelcontextprotocol/go-sdk/blob/635373be518792ff283c1f9f172800eba9f8dd4e/README.md) · [Apache-2.0 / MIT (legacy) / CC-BY-4.0 (docs)](https://github.com/modelcontextprotocol/go-sdk/blob/635373be518792ff283c1f9f172800eba9f8dd4e/LICENSE)
  Expose query logic from a Go service as a tool or write a client for another MCP server. Set timeouts for slow calls and verify that cancellation stops the work.

- **[GitHub MCP Server](https://github.com/github/github-mcp-server)** · [README checked](https://github.com/github/github-mcp-server/blob/abadc771cdadacb4de16dc59dd8faf748ee82ab6/README.md) · [MIT](https://github.com/github/github-mcp-server/blob/abadc771cdadacb4de16dc59dd8faf748ee82ab6/LICENSE)
  Gather context for code review by locating implementations and reading issues and pull requests. Start with read-only access scoped to the selected repositories.

- **[Playwright MCP](https://github.com/microsoft/playwright-mcp)** · [README checked](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/README.md) · [Apache-2.0](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/LICENSE)
  Use the accessibility tree to find controls and guide an agent through a live browser flow. Use an isolated browser profile to keep personal sessions out of the test.

- **[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)** · [README checked](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/03d8d01174c169599c8d0fd7305e802b7431092a/README.md) · [BSD-3-Clause](https://github.com/ChromeDevTools/chrome-devtools-mcp/blob/03d8d01174c169599c8d0fd7305e802b7431092a/LICENSE)
  Correlate console output, network requests and performance traces when investigating a page issue. Reproduce the issue locally and remove request credentials before sharing traces.

- **[MobileBuildMCP](https://github.com/getsentry/MobileBuildMCP)** · [README checked](https://github.com/getsentry/MobileBuildMCP/blob/2998ac77ebbca59544e88a27f34bfb830db9d924/README.md) · [MIT (project)](https://github.com/getsentry/MobileBuildMCP/blob/2998ac77ebbca59544e88a27f34bfb830db9d924/LICENSE)
  Build and test Apple platform projects from an agent session and investigate UI issues in a simulator. Select a scheme and dedicated simulator so the agent avoids personal devices.

- **[AntV Chart MCP Server](https://github.com/antvis/mcp-server-chart)** · [README checked](https://github.com/antvis/mcp-server-chart/blob/301379e5ec691106067315d5a15063545f27cf6d/README.md) · [MIT](https://github.com/antvis/mcp-server-chart/blob/301379e5ec691106067315d5a15063545f27cf6d/LICENSE)
  Send structured data to a chart tool and choose a visualization that fits the question. Check where rendering sends the data and verify axis units with synthetic examples.

- **[PlayCanvas Editor MCP Server](https://github.com/playcanvas/editor-mcp-server)** · [README checked](https://github.com/playcanvas/editor-mcp-server/blob/4da39f086d4904dd937cd76ac2beb0459c040e3b/README.md) · [MIT](https://github.com/playcanvas/editor-mcp-server/blob/4da39f086d4904dd937cd76ac2beb0459c040e3b/LICENSE)
  Have an agent edit scene entities and launch a preview to check 3D interactions in the editor. Edit one entity in a copy of the scene first and inspect the scope of the change.

- **[Agentgateway](https://github.com/agentgateway/agentgateway)** · [README checked](https://github.com/agentgateway/agentgateway/blob/5bf338eea1709e5c0938a6decdda0af548fa32d8/README.md) · [Apache-2.0](https://github.com/agentgateway/agentgateway/blob/5bf338eea1709e5c0938a6decdda0af548fa32d8/LICENSE)
  Route multiple tool servers through a gateway with shared access policies and request tracing. Test both allowed and denied tools for each caller to verify policy enforcement.

## Coding skills

- **[Agent Skills](https://github.com/agentskills/agentskills)** · Start here · [README checked](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/README.md) · [Apache-2.0 (code) / CC-BY-4.0 (docs)](https://github.com/agentskills/agentskills/blob/83021e2be457a9b6679148719c1f6074f0ad975e/README.md)
  Use the directory and metadata specification to make one team procedure discoverable by different assistants. Try two similar requests to see whether the skill description distinguishes them.

- **[Web Quality Skills](https://github.com/addyosmani/web-quality-skills)** · Start here · [README checked](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/README.md) · [MIT](https://github.com/addyosmani/web-quality-skills/blob/afa8da942115f2961fdbfa80807ea0b232ff6c00/LICENSE)
  Guide performance and accessibility reviews with measurements that help prioritize fixes. Repeat measurements with the same viewport and network conditions before drawing conclusions.

- **[Anthropic Skills](https://github.com/anthropics/skills)** · [README checked](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/README.md) · [Apache-2.0 (per skill)](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/README.md)
  Learn from examples that turn document and development workflows into skills loaded on demand. Check the license in each skill directory and review external assets separately.

- **[Skills CLI](https://github.com/vercel-labs/skills)** · [README checked](https://github.com/vercel-labs/skills/blob/d39719a60cc463f507bec94c362b15b2bdd08a4e/README.md) · [MIT](https://github.com/vercel-labs/skills/blob/d39719a60cc463f507bec94c362b15b2bdd08a4e/LICENSE)
  Find and manage agent skills from the terminal and choose a separate instruction set for each project. Review the source and scripts before installation and limit the first trial to one project.

- **[Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)** · [README checked](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md) · [MIT (README)](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/README.md)
  Use frontend performance and deployment skills to identify optimization opportunities in routes and components. Compare load times before and after the change on the page that matters.

- **[Expo Skills](https://github.com/expo/skills)** · [README checked](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/README.md) · [MIT](https://github.com/expo/skills/blob/759923e0f388dbdab41d014a47fbf87a74bf6621/LICENSE)
  Guide an assistant through mobile app builds, upgrades and debugging in an Expo project. Identify the development client and target platform before choosing a workflow.

- **[Cloudflare Skills](https://github.com/cloudflare/skills)** · [README checked](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/README.md) · [Apache-2.0](https://github.com/cloudflare/skills/blob/632f781b4a1f889050af7dbf70e83375135ba1ad/LICENSE)
  Guide changes to service bindings, request handling and configuration within edge runtime constraints. Use mock bindings locally and verify the target environment separately before deployment.

- **[Supabase Agent Skills](https://github.com/supabase/agent-skills)** · [README checked](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/README.md) · [MIT](https://github.com/supabase/agent-skills/blob/c9be0e931b7930f7d02126d04774d904c381e7d7/LICENSE)
  Give agents focused guidance on queries, index choices and application integration with Supabase. Compare query plans on synthetic data in a separate test database.

- **[Hugging Face Skills](https://github.com/huggingface/skills)** · [README checked](https://github.com/huggingface/skills/blob/a36995947892afcd42e27f168c9d9962f54ff273/README.md) · [Apache-2.0](https://github.com/huggingface/skills/blob/a36995947892afcd42e27f168c9d9962f54ff273/LICENSE)
  Give agents reusable procedures for dataset preparation, model training and evaluation. Check input formats on a small public sample and confirm the compute budget separately.

- **[Stitch Skills](https://github.com/google-labs-code/stitch-skills)** · [README checked](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/README.md) · [Apache-2.0](https://github.com/google-labs-code/stitch-skills/blob/5f0a59a4b58fd4e1eac60b95447bfb8005412902/LICENSE)
  Organize design requirements and generation steps around interface drafts to keep screens visually consistent. Requires Stitch MCP. Try a mock design and check what gets uploaded.

- **[OpenAI Plugins](https://github.com/openai/plugins)** · Reference only · [License review](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/README.md) · [Scope varies](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/README.md)
  Study Codex plugin examples that combine skill instructions, tool connections and agent configuration. Begin with an instructions-only skill and add external connections as needed.

- **[Angular Skills](https://github.com/angular/skills)** · Reference only · [License review](https://github.com/angular/skills/blob/fc1b99ac5fff78c7d6bf1e788bf008e62cdf3eac/README.md) · [Review required](https://github.com/angular/skills/blob/fc1b99ac5fff78c7d6bf1e788bf008e62cdf3eac/README.md)
  Give a coding assistant framework conventions for generating components and refactoring Angular applications. Check the application's major version before adopting newer APIs.

- **[Remotion Skills](https://github.com/remotion-dev/skills)** · Reference only · [License review](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/README.md) · [Review required](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/README.md)
  Guide an assistant through timeline and component conventions for video compositions and inspect individual frames. Render stills around each transition before exporting the full sequence.

## UI components

- **[shadcn/ui](https://github.com/shadcn-ui/ui)** · Start here · [README checked](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/README.md) · [MIT](https://github.com/shadcn-ui/ui/blob/00d00f6a6c64c5854dcfa5be1351d9f00c57383c/LICENSE.md)
  Bring forms and dialogs into your codebase and adapt their source to your product. Diff local edits before updating so custom interactions survive.

- **[React Aria](https://github.com/adobe/react-spectrum)** · Start here · [README checked](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/README.md) · [Apache-2.0 + notices](https://github.com/adobe/react-spectrum/blob/5b5b089cd856dbf76a2b893fb75a588fb381838c/LICENSE)
  Build a date picker that handles local formats, calendars and keyboard input. Try entering and correcting dates in two different locale orders.

- **[Radix Primitives](https://github.com/radix-ui/primitives)** · [README checked](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/README.md) · [MIT](https://github.com/radix-ui/primitives/blob/c86dc05ec93f24ef1a1475d551124abd7335365a/LICENSE)
  Give custom menus and dialogs focus management, keyboard navigation and dismissal behavior. Check that closing the dialog returns focus to its trigger.

- **[Ark UI](https://github.com/chakra-ui/ark)** · [README checked](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/README.md) · [MIT](https://github.com/chakra-ui/ark/blob/5a9cf0f647ab22b450f5fff8e2ae9b0c240c10b5/LICENSE)
  Align combobox and tree view behavior across front-end frameworks. Decide what survives multiple selection, clearing and focus loss.

- **[Mantine](https://github.com/mantinedev/mantine)** · [README checked](https://github.com/mantinedev/mantine/blob/9c1cdf60622a27f69e591c21a511682977e32490/README.md) · [MIT](https://github.com/mantinedev/mantine/blob/9c1cdf60622a27f69e591c21a511682977e32490/LICENSE)
  Assemble a React admin screen from date controls, forms and layout components. Try long labels and validation messages on a narrow screen first.

- **[Base UI](https://github.com/mui/base-ui)** · [README checked](https://github.com/mui/base-ui/blob/dc8bc6f7af6eb7e1eb74fde14bf5f6e2f2475825/README.md) · [MIT](https://github.com/mui/base-ui/blob/dc8bc6f7af6eb7e1eb74fde14bf5f6e2f2475825/LICENSE)
  Build selects and popovers around your own visual language with unstyled React components. Open the popover near a scroll container edge and check for clipping.

- **[Sonner](https://github.com/emilkowalski/sonner)** · [README checked](https://github.com/emilkowalski/sonner/blob/0d32cb4cdab9bba16d373bd2b73450c1ae4a321b/README.md) · [MIT](https://github.com/emilkowalski/sonner/blob/0d32cb4cdab9bba16d373bd2b73450c1ae4a321b/LICENSE.md)
  Keep save progress and the final outcome in a single React toast. Keep errors that need user action beside the form too.

- **[React Resizable Panels](https://github.com/bvaughn/react-resizable-panels)** · [README checked](https://github.com/bvaughn/react-resizable-panels/blob/7c866b5b4cbb4be007b214c5864e73db740db30d/README.md) · [MIT](https://github.com/bvaughn/react-resizable-panels/blob/7c866b5b4cbb4be007b214c5864e73db740db30d/LICENSE.md)
  Add draggable dividers and a collapsible sidebar to an editor or document preview. Set usable minimum widths, then try resizing with the keyboard.

- **[Pragmatic drag and drop](https://github.com/atlassian/pragmatic-drag-and-drop)** · [README checked](https://github.com/atlassian/pragmatic-drag-and-drop/blob/c96a4c8e86c95a5998cd5f1eb31680cff1ff5fab/README.md) · [Apache-2.0](https://github.com/atlassian/pragmatic-drag-and-drop/blob/c96a4c8e86c95a5998cd5f1eb31680cff1ff5fab/LICENSE)
  Use browser drag events to move cards between columns and reorder lists. Provide a move menu on every card as an alternative to dragging.

- **[TanStack Table](https://github.com/TanStack/table)** · [README checked](https://github.com/TanStack/table/blob/fd32d8eaf8140fc2c1eba45fa923d50c171a0cf4/README.md) · [MIT](https://github.com/TanStack/table/blob/fd32d8eaf8140fc2c1eba45fa923d50c171a0cf4/LICENSE)
  Combine sorting, grouping, column visibility and pagination in a custom table. Decide whether sorting applies to this page or the full server result.

- **[TanStack Virtual](https://github.com/TanStack/virtual)** · [README checked](https://github.com/TanStack/virtual/blob/14e885a82dab3ab6bba7e062c08b6d57a50db6ba/README.md) · [MIT](https://github.com/TanStack/virtual/blob/14e885a82dab3ab6bba7e062c08b6d57a50db6ba/LICENSE)
  Render rows near the viewport while keeping control of row height and appearance. Remeasure rows after images load and watch for scroll jumps.

- **[React Flow / Svelte Flow](https://github.com/xyflow/xyflow)** · [README checked](https://github.com/xyflow/xyflow/blob/762270c4788104322c3f77c6ef6e0203f9cc8eb6/README.md) · [MIT](https://github.com/xyflow/xyflow/blob/762270c4788104322c3f77c6ef6e0203f9cc8eb6/LICENSE)
  Turn workflow steps and dependencies into a zoomable node editor with editable connections. Check for disconnected nodes and forbidden cycles before saving.

- **[Recharts](https://github.com/recharts/recharts)** · [README checked](https://github.com/recharts/recharts/blob/f7e3547850cbd6609a3774d72a44bb1ef963635c/README.md) · [MIT](https://github.com/recharts/recharts/blob/f7e3547850cbd6609a3774d72a44bb1ef963635c/LICENSE)
  Compose lines, axes and tooltips into a trend chart for a React dashboard. Distinguish missing dates from days with a value of zero.

- **[daisyUI](https://github.com/saadeghi/daisyui)** · [README checked](https://github.com/saadeghi/daisyui/blob/6b542047b900ec4c5a864c8397afc7486883b8be/README.md) · [MIT](https://github.com/saadeghi/daisyui/blob/6b542047b900ec4c5a864c8397afc7486883b8be/LICENSE)
  Unify buttons, badges and menus with Tailwind component classes and theme variables. Compare selected and disabled states in both light and dark themes.

- **[Tailwind CSS](https://github.com/tailwindlabs/tailwindcss)** · [README checked](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/README.md) · [MIT](https://github.com/tailwindlabs/tailwindcss/blob/4a74dde2ee972de7f58548ac6f8b626ffc19f002/LICENSE)
  Control grids, spacing and responsive layouts with utility classes across screen sizes. Map dynamic choices to full class names so the build can detect them.

- **[React Query Builder](https://github.com/react-querybuilder/react-querybuilder)** · [README checked](https://github.com/react-querybuilder/react-querybuilder/blob/f21887d1b18ed99e198e98a817c103ed36d0d7e0/README.md) · [MIT](https://github.com/react-querybuilder/react-querybuilder/blob/f21887d1b18ed99e198e98a817c103ed36d0d7e0/LICENSE.md)
  Let people filter reports by composing nested groups of conditions. Validate allowed fields and operators again on the server.

## Design systems and type

- **[Style Dictionary](https://github.com/style-dictionary/style-dictionary)** · Start here · [README checked](https://github.com/style-dictionary/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/README.md) · [Apache-2.0](https://github.com/style-dictionary/style-dictionary/blob/539ed7f8f28d01fede11122966646a3d6011f1fe/LICENSE)
  Transform one set of colors, spacing and type sizes into variables for several platforms. Check units and variable naming on each target platform.

- **[Lucide](https://github.com/lucide-icons/lucide)** · Start here · [README checked](https://github.com/lucide-icons/lucide/blob/aa2cb4d01ddbd1362ddc5d5e73e927067cbac9cb/README.md) · [ISC / MIT for listed icons](https://github.com/lucide-icons/lucide/blob/aa2cb4d01ddbd1362ddc5d5e73e927067cbac9cb/LICENSE)
  Choose outline icons for navigation and toolbars and tune stroke weight by size. Give icon-only buttons a name that screen readers can announce.

- **[Penpot](https://github.com/penpot/penpot)** · [README checked](https://github.com/penpot/penpot/blob/779bb1b15c8b7fff6c447dbebd7cb7fb7fbbc73e/README.md) · [MPL-2.0](https://github.com/penpot/penpot/blob/779bb1b15c8b7fff6c447dbebd7cb7fb7fbbc73e/LICENSE)
  Keep components, layouts and clickable prototypes together for design and engineering review. Prototype empty and loading states at their intended dimensions first.

- **[Tokens Studio SD Transforms](https://github.com/tokens-studio/sd-transforms)** · [README checked](https://github.com/tokens-studio/sd-transforms/blob/5066620531629a0e6a2f89f4365e1ad40d0c9216/README.md) · [MIT](https://github.com/tokens-studio/sd-transforms/blob/5066620531629a0e6a2f89f4365e1ad40d0c9216/LICENSE)
  Adapt Tokens Studio exports for a Style Dictionary build. Check how composite shadow and typography tokens expand before migrating.

- **[Design Tokens Community Group](https://github.com/design-tokens/community-group)** · [README checked](https://github.com/design-tokens/community-group/blob/3fffac13bbd23ea9ee6b549448158edaee90cbc7/README.md) · [W3C Software and Document / W3C BSD](https://github.com/design-tokens/community-group/blob/3fffac13bbd23ea9ee6b549448158edaee90cbc7/LICENSE.md)
  Use the cross-tool token format to structure colors, dimensions and aliases. Confirm both tools support the same specification version.

- **[Leonardo](https://github.com/adobe/leonardo)** · [README checked](https://github.com/adobe/leonardo/blob/eb6481da40df27654ac8efa42038007f6fad2431/README.md) · [Apache-2.0](https://github.com/adobe/leonardo/blob/eb6481da40df27654ac8efa42038007f6fad2431/LICENSE)
  Generate palettes from contrast targets and compare text hierarchy on different backgrounds. Recheck text over translucent layers on the actual page.

- **[Radix Colors](https://github.com/radix-ui/colors)** · [README checked](https://github.com/radix-ui/colors/blob/dbdb85470547c7d34b9001f48fddb08ded335979/README.md) · [MIT](https://github.com/radix-ui/colors/blob/dbdb85470547c7d34b9001f48fddb08ded335979/LICENSE)
  Use paired light and dark scales for surfaces, borders, interaction states and text. Map scale steps to roles so changing hues preserves hierarchy.

- **[Open Props](https://github.com/argyleink/open-props)** · [README checked](https://github.com/argyleink/open-props/blob/bf862e42689b389c6ad60f1cc93331e073196fb0/readme.md) · [MIT](https://github.com/argyleink/open-props/blob/bf862e42689b389c6ad60f1cc93331e073196fb0/LICENSE)
  Reuse spacing, shadows and radii through CSS custom properties. Import just the groups you need to limit global naming conflicts.

- **[Source Han Sans](https://github.com/adobe-fonts/source-han-sans)** · [README checked](https://github.com/adobe-fonts/source-han-sans/blob/0b993716f6910f0c8e00f957c767ab3cf5cb7602/README.md) · [OFL-1.1](https://github.com/adobe-fonts/source-han-sans/blob/0b993716f6910f0c8e00f957c767ab3cf5cb7602/LICENSE.txt)
  Set multilingual Chinese, Japanese and Korean interfaces with region-appropriate glyphs. Tag text by language and compare regional forms of the same character.

- **[Inter](https://github.com/rsms/inter)** · [README checked](https://github.com/rsms/inter/blob/353b61b9f4430d5f420d56605a6e7993e0941470/README.md) · [OFL-1.1](https://github.com/rsms/inter/blob/353b61b9f4430d5f420d56605a6e7993e0941470/LICENSE.txt)
  Set Latin interface labels and dense numeric tables in a range of weights. Enable tabular figures in data columns and check legibility at small sizes.

- **[Fontsource](https://github.com/fontsource/fontsource)** · [README checked](https://github.com/fontsource/fontsource/blob/ef4558bc412793262218eba6bcda1d9b87b827c5/README.md) · [MIT code / per-font licenses](https://github.com/fontsource/fontsource/blob/ef4558bc412793262218eba6bcda1d9b87b827c5/README.md)
  Self-host web fonts through your package manager and load selected weights. Check licensing, character coverage and fallbacks for each family.

- **[Phosphor Icons](https://github.com/phosphor-icons/core)** · [README checked](https://github.com/phosphor-icons/core/blob/2b75f3ad12b420c9504ef05df8d2564a28f8500e/README.md) · [MIT](https://github.com/phosphor-icons/core/blob/2b75f3ad12b420c9504ef05df8d2564a28f8500e/LICENSE)
  Show navigation selection with related stroke and fill variants of the same icon. Expose selection programmatically as well as through the icon.

- **[Capsize](https://github.com/seek-oss/capsize)** · [README checked](https://github.com/seek-oss/capsize/blob/89409a9bbf539e2c436dfd96b631007d80a946c1/README.md) · [MIT](https://github.com/seek-oss/capsize/blob/89409a9bbf539e2c436dfd96b631007d80a946c1/LICENSE)
  Use font metrics to trim space around text and align labels with icons. Check Chinese fallback fonts and multiline labels for clipping.

- **[赫蹏 Heti](https://github.com/sivan/heti)** · [README checked](https://github.com/sivan/heti/blob/7d5ceb72a6a76bb73155a6079fc3918918b52f80/README.md) · [MIT](https://github.com/sivan/heti/blob/7d5ceb72a6a76bb73155a6079fc3918918b52f80/LICENSE)
  Refine paragraphs, punctuation and mixed Chinese and Latin spacing in long articles. Scope typography rules to article text so controls keep their layout.

- **[fontTools](https://github.com/fonttools/fonttools)** · [README checked](https://github.com/fonttools/fonttools/blob/9d16e6f8b80128236203ac41b7e528cd135b2580/README.rst) · [MIT + external licenses](https://github.com/fonttools/fonttools/blob/9d16e6f8b80128236203ac41b7e528cd135b2580/LICENSE)
  Inspect font tables and subset glyphs to control the size of self-hosted fonts. Check modification rights before subsetting and retain required punctuation.

## Motion and graphics

- **[Motion](https://github.com/motiondivision/motion)** · Start here · [README checked](https://github.com/motiondivision/motion/blob/084978caa83b309b5b26a3fe6bf9dd03b829fd90/README.md) · [MIT core / Motion+ separate](https://github.com/motiondivision/motion/blob/084978caa83b309b5b26a3fe6bf9dd03b829fd90/README.md)
  Animate layout changes as cards expand, lists reorder and views switch. Enable reduced motion and confirm all content remains available.

- **[AutoAnimate](https://github.com/formkit/auto-animate)** · Start here · [README checked](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/README.md) · [MIT](https://github.com/formkit/auto-animate/blob/cdaef5660220f562770f84fec6733a13b97438e8/LICENSE)
  Add transitions to list insertions, removals and reordering to keep items easy to track. Use stable item keys so a reorder stays distinct from replacement.

- **[Anime.js](https://github.com/juliangarnier/anime)** · [README checked](https://github.com/juliangarnier/anime/blob/271ec6787976305647d63cb4d406a8b3ca4fe447/README.md) · [MIT](https://github.com/juliangarnier/anime/blob/271ec6787976305647d63cb4d406a8b3ca4fe447/LICENSE.md)
  Sequence movement, line drawing and staggered entrances on a shared timeline. Define static start and end states so the sequence can be skipped.

- **[react-spring](https://github.com/pmndrs/react-spring)** · [README checked](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/README.md) · [MIT](https://github.com/pmndrs/react-spring/blob/40c3ce882117b05f8f597e00026ba385d218bc04/LICENSE)
  Use springs for drag release and interruptible panel transitions. Reverse direction repeatedly and check that motion resumes from the current position.

- **[NumberFlow](https://github.com/barvian/number-flow)** · [README checked](https://github.com/barvian/number-flow/blob/857e194f4d49a1818e0fe68748ebe8860473c58a/README.md) · [MIT](https://github.com/barvian/number-flow/blob/857e194f4d49a1818e0fe68748ebe8860473c58a/LICENSE.md)
  Animate changing digits when prices, counts or statistics update. Check alignment with negatives, decimals and changes across a thousands boundary.

- **[Lottie Web](https://github.com/airbnb/lottie-web)** · [README checked](https://github.com/airbnb/lottie-web/blob/bede03d25d232826e0c9dca1733d542d8a7754fb/README.md) · [MIT runtime](https://github.com/airbnb/lottie-web/blob/bede03d25d232826e0c9dca1733d542d8a7754fb/LICENSE.md)
  Play exported vector animations on the web and control their progress. Check export fidelity and asset rights, then provide a still fallback.

- **[Rive Web](https://github.com/rive-app/rive-wasm)** · [README checked](https://github.com/rive-app/rive-wasm/blob/d23182248772e214dcc746011a7804d1e5492498/README.md) · [MIT runtime](https://github.com/rive-app/rive-wasm/blob/d23182248772e214dcc746011a7804d1e5492498/LICENSE)
  Connect button hover and click events to state machines in Rive animations. Dispose of instances on unmount so repeat visits do not accumulate them.

- **[React Native Reanimated](https://github.com/software-mansion/react-native-reanimated)** · [README checked](https://github.com/software-mansion/react-native-reanimated/blob/7aa72b34baea1157303601b421617f6263dfd87f/README.md) · [MIT](https://github.com/software-mansion/react-native-reanimated/blob/7aa72b34baea1157303601b421617f6263dfd87f/LICENSE)
  Move a bottom sheet with the user's finger in a React Native app. Check drag response and gesture conflicts on a lower-end device.

- **[Three.js](https://github.com/mrdoob/three.js)** · [README checked](https://github.com/mrdoob/three.js/blob/d87745a154ea3690be879fb728b812cabfcfd9cb/README.md) · [MIT library](https://github.com/mrdoob/three.js/blob/d87745a154ea3690be879fb728b812cabfcfd9cb/LICENSE)
  Build a 3D product preview with control over cameras, materials and lighting. Cap render resolution on mobile and keep a still image as a fallback.

- **[React Three Fiber](https://github.com/pmndrs/react-three-fiber)** · [README checked](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/readme.md) · [MIT](https://github.com/pmndrs/react-three-fiber/blob/d23a8b4b6415ba8df3516a37d379c076c5343e28/LICENSE)
  Organize 3D scenes as React components so interface choices update the model. Keep per-frame changes out of frequent React state updates.

- **[Drei](https://github.com/pmndrs/drei)** · [README checked](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/README.md) · [MIT](https://github.com/pmndrs/drei/blob/cde4f6aedb2a8a2cc22ea6b6b5209ce4dca3d823/LICENSE)
  Add camera controls, environment lighting and model loading to React Three Fiber scenes. Design a placeholder for slow connections and failed model loads.

- **[Use Gesture](https://github.com/pmndrs/use-gesture)** · [README checked](https://github.com/pmndrs/use-gesture/blob/c779631aa05959638dee81b9a25fb1299a7467f6/README.md) · [MIT](https://github.com/pmndrs/use-gesture/blob/c779631aa05959638dee81b9a25fb1299a7467f6/LICENSE)
  Translate dragging, pinching and wheel input into gestures for a zoomable canvas. Keep zoom buttons available and check that the page still scrolls.

- **[Camera Controls](https://github.com/yomotsu/camera-controls)** · [README checked](https://github.com/yomotsu/camera-controls/blob/c51601107e266097edf6a9caa57bfa9eaa77427c/readme.md) · [MIT](https://github.com/yomotsu/camera-controls/blob/c51601107e266097edf6a9caa57bfa9eaa77427c/LICENSE)
  Add smooth viewpoint changes and bounded orbit and zoom to a 3D preview. Set distance limits from model size and provide a reset control.

- **[Rough.js](https://github.com/rough-stuff/rough)** · [README checked](https://github.com/rough-stuff/rough/blob/56a2762171b1294d643501e8d14f120db6b27bd7/README.md) · [MIT](https://github.com/rough-stuff/rough/blob/56a2762171b1294d643501e8d14f120db6b27bd7/LICENSE)
  Draw diagrams and geometric illustrations with sketch-like strokes on Canvas or SVG. Fix the random seed to keep lines from jittering across redraws.

- **[Motion Primitives](https://github.com/ibelick/motion-primitives)** · [README checked](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/README.md) · [MIT](https://github.com/ibelick/motion-primitives/blob/120f64f6ca60348e251f929e9c81f11ccbe45eda/LICENCE.md)
  Study composable React animation components for text and container transitions. Pick one transition that explains a state change before tuning its timing.

- **[Magic UI](https://github.com/magicuidesign/magicui)** · [README checked](https://github.com/magicuidesign/magicui/blob/9155fe862a9a3968d230a0dc0356a2bb78313ed9/README.md) · [MIT](https://github.com/magicuidesign/magicui/blob/9155fe862a9a3968d230a0dc0356a2bb78313ed9/LICENSE.md)
  Pick animated components for interactive feedback on product or demo pages. Review dependencies and runtime cost per component and limit continuous motion.

## CLI and environments

- **[ripgrep](https://github.com/BurntSushi/ripgrep)** · Start here · [Smoke tested](https://github.com/BurntSushi/ripgrep/blob/496a9db8afade4e21334133af92fabff15f7cf4e/README.md) · [MIT OR Unlicense](https://github.com/BurntSushi/ripgrep/blob/496a9db8afade4e21334133af92fabff15f7cf4e/COPYING)
  Search for old identifiers after a bulk rename to catch missed calls and tests. Hidden files are skipped by default. Adjust the search scope for configuration changes.

- **[Git](https://github.com/git/git)** · Start here · [Smoke tested](https://github.com/git/git/blob/b8df996a24bc06948c56486b388fbc1434fcb18b/README.md) · [GPL-2.0-only + exceptions](https://github.com/git/git/blob/b8df996a24bc06948c56486b388fbc1434fcb18b/COPYING)
  Stage generated changes by hunk to keep each commit focused on one behavior. Review the staged diff separately to catch unrelated formatting changes.

- **[GitHub CLI](https://github.com/cli/cli)** · [Smoke tested](https://github.com/cli/cli/blob/960767c64680acbbe65c36e9c5bc742ef035048f/README.md) · [MIT](https://github.com/cli/cli/blob/960767c64680acbbe65c36e9c5bc742ef035048f/LICENSE)
  Inspect pull request diffs and check results in the terminal to review an assistant’s patch. Confirm the repository and branch before opening the failed job’s logs.

- **[jq](https://github.com/jqlang/jq)** · [Smoke tested](https://github.com/jqlang/jq/blob/84882169b9b420547e3b2a28aa7c68570984d4b6/README.md) · [MIT code / separate manual terms](https://github.com/jqlang/jq/blob/84882169b9b420547e3b2a28aa7c68570984d4b6/COPYING)
  Extract fields from JSON responses to compare results before and after a generated change. Check the filter with separate samples for a missing field and an explicit null.

- **[curl](https://github.com/curl/curl)** · [Smoke tested](https://github.com/curl/curl/blob/624b900648690dfa7f5a03fbee9486d0aa9a299e/README) · [curl License](https://github.com/curl/curl/blob/624b900648690dfa7f5a03fbee9486d0aa9a299e/COPYING)
  Send requests to a development server to check a generated endpoint against its contract. Compare status codes, headers and bodies for valid and invalid input.

- **[Deno](https://github.com/denoland/deno)** · [Smoke tested](https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/README.md) · [MIT](https://github.com/denoland/deno/blob/c47fc1c0d453d6b077002749dcbf7e1d988b6139/LICENSE.md)
  Check types and run tests for small TypeScript scripts with one runtime. Start with default permissions and grant access only to required paths.

- **[uv](https://github.com/astral-sh/uv)** · [Smoke tested](https://github.com/astral-sh/uv/blob/26bb5c78b06c26b55bf29f766eeb5ab703ad0f1d/README.md) · [MIT OR Apache-2.0](https://github.com/astral-sh/uv/blob/26bb5c78b06c26b55bf29f766eeb5ab703ad0f1d/LICENSE-APACHE)
  Manage Python environments and lockfiles to reproduce a generated project from scratch. Sync in locked mode to catch drift between the manifest and lockfile.

- **[Pixi](https://github.com/prefix-dev/pixi)** · [README checked](https://github.com/prefix-dev/pixi/blob/369180896dd18bac22a7ab4cab9bb3ba32af885c/README.md) · [BSD-3-Clause](https://github.com/prefix-dev/pixi/blob/369180896dd18bac22a7ab4cab9bb3ba32af885c/LICENSE)
  Define environments and tasks for a mixed-language project so local and CI commands match. List target platforms in the manifest and verify dependency resolution for each.

- **[Dev Container CLI](https://github.com/devcontainers/cli)** · [README checked](https://github.com/devcontainers/cli/blob/2e62051db877ec9fb151f836e25fa685c0283c29/README.md) · [MIT](https://github.com/devcontainers/cli/blob/2e62051db877ec9fb151f836e25fa685c0283c29/LICENSE.txt)
  Start a toolchain from a dev container configuration to test the onboarding build. Review mounts and lifecycle scripts before starting to keep personal settings out.

- **[Playwright CLI](https://github.com/microsoft/playwright-cli)** · [README checked](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/README.md) · [Apache-2.0](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/LICENSE)
  Let a coding assistant inspect and interact with a page from the terminal to isolate UI failures. Take a fresh snapshot after navigation before referring to elements on the new page.

- **[Updatecli](https://github.com/updatecli/updatecli)** · [README checked](https://github.com/updatecli/updatecli/blob/ca657b7dc780542f3cb7d07051203a49dbddcfc1/README.md) · [Apache-2.0](https://github.com/updatecli/updatecli/blob/ca657b7dc780542f3cb7d07051203a49dbddcfc1/LICENSE)
  Read upstream version information and align dependency pins across configuration files. Preview the diff and check that each rule targets only the intended version fields.

- **[just](https://github.com/casey/just)** · [README checked](https://github.com/casey/just/blob/54984023f64b1f35dceb82955ac245233f557ac0/README.md) · [CC0-1.0](https://github.com/casey/just/blob/54984023f64b1f35dceb82955ac245233f557ac0/LICENSE)
  Give builds, tests and checks short task names that developers and agents can share. Keep recipes focused and identify those that rewrite files.

- **[delta](https://github.com/dandavison/delta)** · [README checked](https://github.com/dandavison/delta/blob/ea9a1e4446a7edd0b2ed6825ec9f1ca3723fbe7d/README.md) · [MIT](https://github.com/dandavison/delta/blob/ea9a1e4446a7edd0b2ed6825ec9f1ca3723fbe7d/LICENSE)
  Highlight syntax in terminal Git diffs to make long generated patches easier to review. Use side-by-side diffs on wide screens and a single column in narrow terminals.

- **[fd](https://github.com/sharkdp/fd)** · [README checked](https://github.com/sharkdp/fd/blob/5affead914165b146cfc7d2e0a8a571906e6c892/README.md) · [MIT OR Apache-2.0](https://github.com/sharkdp/fd/blob/5affead914165b146cfc7d2e0a8a571906e6c892/LICENSE-APACHE)
  Locate tests and configuration files by name, type and extension to narrow an agent’s search. Inspect the match list before passing it to a batch command.

## Testing and quality

- **[Playwright](https://github.com/microsoft/playwright)** · Start here · [Smoke tested](https://github.com/microsoft/playwright/blob/0b42939eb4c6c2a6920eebefa130c29e52f411a2/README.md) · [Apache-2.0](https://github.com/microsoft/playwright/blob/0b42939eb4c6c2a6920eebefa130c29e52f411a2/LICENSE)
  Turn critical browser interactions into regression tests for generated interfaces across engines. Locate controls by role and accessible name to reduce reliance on page layout.

- **[axe-core](https://github.com/dequelabs/axe-core)** · Start here · [Smoke tested](https://github.com/dequelabs/axe-core/blob/a2d21d2becd4d3c6fe391b5b54f48b71119e744d/README.md) · [MPL-2.0](https://github.com/dequelabs/axe-core/blob/a2d21d2becd4d3c6fe391b5b54f48b71119e744d/LICENSE)
  Detect accessibility issues in rendered pages and identify the affected elements. Scan again with menus and dialogs open, then check keyboard behavior manually.

- **[Vitest](https://github.com/vitest-dev/vitest)** · [README checked](https://github.com/vitest-dev/vitest/blob/872d4b586a3860f78e43c592ec7dcf7702c42cae/README.md) · [MIT](https://github.com/vitest-dev/vitest/blob/872d4b586a3860f78e43c592ec7dcf7702c42cae/LICENSE)
  Capture function behavior in unit tests to catch edge cases during an assisted refactor. Keep each previously failing input as a dedicated regression case.

- **[Testing Library user-event](https://github.com/testing-library/user-event)** · [README checked](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/README.md) · [MIT](https://github.com/testing-library/user-event/blob/166517a3d457b9e5a2a348aaf258e7f290fd4c8b/LICENSE)
  Model typing, clicks and focus changes in component tests to exercise form workflows. Await each interaction before asserting a user-visible result.

- **[Lighthouse](https://github.com/GoogleChrome/lighthouse)** · [README checked](https://github.com/GoogleChrome/lighthouse/blob/bae573ffaf7a096377d67e3d21f8cdaaf165a51d/readme.md) · [Apache-2.0](https://github.com/GoogleChrome/lighthouse/blob/bae573ffaf7a096377d67e3d21f8cdaaf165a51d/LICENSE)
  Audit page performance and accessibility under controlled conditions after a redesign. Keep device and network settings fixed and compare medians across repeated runs.

- **[Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)** · [README checked](https://github.com/GoogleChrome/lighthouse-ci/blob/57e41e17dc19fb832a4e43c642cdfca0d30f3899/README.md) · [Apache-2.0](https://github.com/GoogleChrome/lighthouse-ci/blob/57e41e17dc19fb832a4e43c642cdfca0d30f3899/LICENSE)
  Run page audits in CI to flag performance budget overruns before merging. Establish a stable baseline before setting tolerances for key metrics.

- **[Pa11y CI](https://github.com/pa11y/pa11y-ci)** · [README checked](https://github.com/pa11y/pa11y-ci/blob/05f4dbbf58d1e53391cddb02ddbc067c45ca465b/README.md) · [LGPL-3.0](https://github.com/pa11y/pa11y-ci/blob/05f4dbbf58d1e53391cddb02ddbc067c45ca465b/LICENSE)
  Audit a set of pages for accessibility regressions across shared templates. Choose one representative URL per template and use consistent test data.

- **[Guidepup Playwright](https://github.com/guidepup/guidepup-playwright)** · [README checked](https://github.com/guidepup/guidepup-playwright/blob/7fcd1a7670aa35a3075ddac2451c17a781018a9b/README.md) · [MIT](https://github.com/guidepup/guidepup-playwright/blob/7fcd1a7670aa35a3075ddac2451c17a781018a9b/LICENSE)
  Exercise screen reader navigation and spoken control labels in browser tests. Check that the target screen reader and required accessibility permissions are available.

- **[k6](https://github.com/grafana/k6)** · [README checked](https://github.com/grafana/k6/blob/fd27353d6ae577dcecb2168ee8756daff04316d8/README.md) · [AGPL-3.0](https://github.com/grafana/k6/blob/fd27353d6ae577dcecb2168ee8756daff04316d8/LICENSE.md)
  Model concurrent requests and track latency and error rates as load changes. Ramp up gradually in an authorized test environment with explicit stop conditions.

- **[Locust](https://github.com/locustio/locust)** · [README checked](https://github.com/locustio/locust/blob/3e4fea949fb948b669fa0b18456df56534f28c37/README.md) · [MIT](https://github.com/locustio/locust/blob/3e4fea949fb948b669fa0b18456df56534f28c37/LICENSE)
  Describe multi-step user journeys in Python and measure service behavior under varied traffic mixes. Validate the journey with one user before increasing concurrency in an approved environment.

- **[Testcontainers for Go](https://github.com/testcontainers/testcontainers-go)** · [README checked](https://github.com/testcontainers/testcontainers-go/blob/ff4ca948f2b70c83953d9e587a5ae53d895cb48e/README.md) · [MIT](https://github.com/testcontainers/testcontainers-go/blob/ff4ca948f2b70c83953d9e587a5ae53d895cb48e/LICENSE)
  Start disposable databases in Go integration tests to verify generated queries and migrations. Pin the image version and wait for service readiness before running assertions.

- **[Testcontainers for Java](https://github.com/testcontainers/testcontainers-java)** · [README checked](https://github.com/testcontainers/testcontainers-java/blob/e3838fdf083e15b6bf38db69e55a991dd7ac757b/README.md) · [MIT](https://github.com/testcontainers/testcontainers-java/blob/e3838fdf083e15b6bf38db69e55a991dd7ac757b/LICENSE)
  Provision disposable services for Java integration tests against real middleware. Isolate data between test groups so execution order cannot change results.

- **[Storybook](https://github.com/storybookjs/storybook)** · [README checked](https://github.com/storybookjs/storybook/blob/dbfc7139b8528fa34049c09e66938917543318e7/README.md) · [MIT](https://github.com/storybookjs/storybook/blob/dbfc7139b8528fa34049c09e66938917543318e7/LICENSE)
  Build isolated examples of loading, failure and success states for a component. Use fixed test data and compare labels and focus before and after each interaction.

- **[Argos](https://github.com/argos-ci/argos)** · [README checked](https://github.com/argos-ci/argos/blob/4424b5e507348044652a26e96bc972f5241ec6af/README.md) · [MIT](https://github.com/argos-ci/argos/blob/4424b5e507348044652a26e96bc972f5241ec6af/LICENSE)
  Compare screenshots with a baseline to review visual changes alongside the code. Use synthetic data and stabilize fonts, time and animation state before uploading.

- **[Ruff](https://github.com/astral-sh/ruff)** · [README checked](https://github.com/astral-sh/ruff/blob/00bd8a240d3af2a2e324e13b337fd6f4f86e79d3/README.md) · [MIT](https://github.com/astral-sh/ruff/blob/00bd8a240d3af2a2e324e13b337fd6f4f86e79d3/LICENSE)
  Lint and format Python code to catch unused imports and common errors in generated changes. Inspect diagnostics first, then review the diff after applying fixes.

## Security and dependencies

- **[Gitleaks](https://github.com/gitleaks/gitleaks)** · Start here · [README checked](https://github.com/gitleaks/gitleaks/blob/5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c/README.md) · [MIT](https://github.com/gitleaks/gitleaks/blob/5f6ec56cfa6f8c67648d863582c7ae2f206d5c1c/LICENSE)
  Check files and commit history for exposed credentials before sharing generated configuration. Upstream limits maintenance to security fixes. Revoke or rotate exposed credentials first.

- **[OSV-Scanner](https://github.com/google/osv-scanner)** · Start here · [README checked](https://github.com/google/osv-scanner/blob/7d97fe7fec8ba838f71c995101ddfbe621e332cb/README.md) · [Apache-2.0](https://github.com/google/osv-scanner/blob/7d97fe7fec8ba838f71c995101ddfbe621e332cb/LICENSE)
  Match versions in generated lockfiles against published vulnerability records. Check whether the affected component runs in production.

- **[ScanCode Toolkit](https://github.com/aboutcode-org/scancode-toolkit)** · [README checked](https://github.com/aboutcode-org/scancode-toolkit/blob/aba57c86d585b79edaee9fb3a3ec0e64c9930c95/README.rst) · [Apache-2.0 code / CC BY 4.0 data](https://github.com/aboutcode-org/scancode-toolkit/blob/aba57c86d585b79edaee9fb3a3ec0e64c9930c95/NOTICE)
  Find license notices, copyrights and package metadata in a mixed source tree. Resolve conflicting findings against the original files and their scope.

- **[Syft](https://github.com/anchore/syft)** · [README checked](https://github.com/anchore/syft/blob/27ab970e6e46037d4802438d82b2a22d2e7d594b/README.md) · [Apache-2.0](https://github.com/anchore/syft/blob/27ab970e6e46037d4802438d82b2a22d2e7d594b/LICENSE)
  Build a software bill of materials from an image or directory to see which packages shipped. Compare inventories from two image builds to spot new dependencies.

- **[OpenSSF Scorecard](https://github.com/ossf/scorecard)** · [README checked](https://github.com/ossf/scorecard/blob/3db5a7e5ca1fd8401e395d7c89322b3ae8fc0b47/README.md) · [Apache-2.0](https://github.com/ossf/scorecard/blob/3db5a7e5ca1fd8401e395d7c89322b3ae8fc0b47/LICENSE)
  Review how an unfamiliar dependency handles releases and code review before adopting it. Read the evidence for each check and look for missing data.

- **[Trivy](https://github.com/aquasecurity/trivy)** · [README checked](https://github.com/aquasecurity/trivy/blob/acbef9ad6efb213b8e1851a54dc71d1418af9c92/README.md) · [Apache-2.0](https://github.com/aquasecurity/trivy/blob/acbef9ad6efb213b8e1851a54dc71d1418af9c92/LICENSE)
  Check container images for known vulnerabilities and infrastructure definitions for misconfigurations. Start with the release image and record its exact digest.

- **[Open Policy Agent](https://github.com/open-policy-agent/opa)** · [README checked](https://github.com/open-policy-agent/opa/blob/229de47370d1f7b118a06d6cf7108cccdaef9edf/README.md) · [Apache-2.0](https://github.com/open-policy-agent/opa/blob/229de47370d1f7b118a06d6cf7108cccdaef9edf/LICENSE)
  Express deployment rules as testable policies and evaluate generated configurations against them. Test each rule with examples that should pass and examples that should fail.

- **[OpenFGA](https://github.com/openfga/openfga)** · [README checked](https://github.com/openfga/openfga/blob/aba82634ceb31e8bde33b9a07c4f176b37290e7d/README.md) · [Apache-2.0](https://github.com/openfga/openfga/blob/aba82634ceb31e8bde33b9a07c4f176b37290e7d/LICENSE)
  Model fine-grained sharing permissions through relationships between users, documents and teams. Test whether a member can still read a document after leaving a team.

- **[Presidio](https://github.com/data-privacy-stack/presidio)** · [README checked](https://github.com/data-privacy-stack/presidio/blob/a4ed7289a0c0d2b5d5042951af1cb8c55681d6dd/README.MD) · [MIT](https://github.com/data-privacy-stack/presidio/blob/a4ed7289a0c0d2b5d5042951af1cb8c55681d6dd/LICENSE)
  Detect and mask possible personal data in logs before sharing them with a model. Measure missed detections and false positives on synthetic samples in the target language.

- **[detect-secrets](https://github.com/Yelp/detect-secrets)** · [README checked](https://github.com/Yelp/detect-secrets/blob/5e141933554a0b74e7341841f318be21e895339c/README.md) · [Apache-2.0](https://github.com/Yelp/detect-secrets/blob/5e141933554a0b74e7341841f318be21e895339c/LICENSE)
  Baseline potential secrets in an existing project and flag new findings at commit time. Review the initial baseline for genuine credentials before accepting it.

- **[cdxgen](https://github.com/cdxgen/cdxgen)** · [README checked](https://github.com/cdxgen/cdxgen/blob/38dfab03ba876757902a28804b93da0940ee40f9/README.md) · [Apache-2.0](https://github.com/cdxgen/cdxgen/blob/38dfab03ba876757902a28804b93da0940ee40f9/LICENSE)
  Generate a CycloneDX inventory spanning frontend and backend dependencies in a mixed-language project. Check that all subprojects were detected before comparing versions.

- **[OSS Review Toolkit](https://github.com/oss-review-toolkit/ort)** · [README checked](https://github.com/oss-review-toolkit/ort/blob/80f87ff0523a8c706d2209a6b1c0685c42c32d67/README.md) · [Apache-2.0](https://github.com/oss-review-toolkit/ort/blob/80f87ff0523a8c706d2209a6b1c0685c42c32d67/LICENSE)
  Collect dependency and license evidence, apply project policies and report distribution concerns. Document each license exception and the reasoning behind it.

- **[SLSA Verifier](https://github.com/slsa-framework/verifier)** · [README checked](https://github.com/slsa-framework/verifier/blob/7aa45ec1af9bd6f92ee91165f98472409bcb0d79/README.md) · [Apache-2.0](https://github.com/slsa-framework/verifier/blob/7aa45ec1af9bd6f92ee91165f98472409bcb0d79/LICENSE)
  Check whether build provenance satisfies a selected SLSA level. Check the verifier’s origin and explicitly enable signature verification.

- **[actions/attest](https://github.com/actions/attest)** · [README checked](https://github.com/actions/attest/blob/8328c6e79c9e5a3aad215ba0398509307198c365/README.md) · [MIT](https://github.com/actions/attest/blob/8328c6e79c9e5a3aad215ba0398509307198c365/LICENSE)
  Create verifiable attestations for a file or image using build provenance or an SBOM. Verify the attestation against the final artifact digest, even if filenames match.

## Shipping and observability

- **[actions/checkout](https://github.com/actions/checkout)** · Start here · [Smoke tested](https://github.com/actions/checkout/blob/f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a/README.md) · [MIT](https://github.com/actions/checkout/blob/f548e57e544e1ff5a4c46bf1e1b8685f8e4a348a/LICENSE)
  Check out a specific commit in GitHub Actions so tests exercise the revision under review. Disable credential persistence for read-only jobs and fetch only the history they need.

- **[Docker Compose](https://github.com/docker/compose)** · Start here · [README checked](https://github.com/docker/compose/blob/051fa5e1c71ba3e3e97d99b890c2620ef40b4f0c/README.md) · [Apache-2.0](https://github.com/docker/compose/blob/051fa5e1c71ba3e3e97d99b890c2620ef40b4f0c/LICENSE)
  Start an app, database and cache together to reproduce a multi-service development setup. Give the database a health check and make dependent services wait for it.

- **[Argo CD](https://github.com/argoproj/argo-cd)** · [README checked](https://github.com/argoproj/argo-cd/blob/c55ac36b17614b61d4834fc3f21f3e598294d9cc/README.md) · [Apache-2.0](https://github.com/argoproj/argo-cd/blob/c55ac36b17614b61d4834fc3f21f3e598294d9cc/LICENSE)
  Compare deployment manifests in Git with a live Kubernetes cluster to spot configuration drift. Review differences before enabling automatic sync on a new application.

- **[Woodpecker CI](https://github.com/woodpecker-ci/woodpecker)** · [README checked](https://github.com/woodpecker-ci/woodpecker/blob/9a2888a73e511b0139cab8960eecfcd910eb7c5f/README.md) · [Apache-2.0](https://github.com/woodpecker-ci/woodpecker/blob/9a2888a73e511b0139cab8960eecfcd910eb7c5f/LICENSE)
  Split tests, packaging and releases into pipeline steps and choose which events trigger them. Limit external contributions to checks that need no release credentials.

- **[OpenTelemetry Collector](https://github.com/open-telemetry/opentelemetry-collector)** · [README checked](https://github.com/open-telemetry/opentelemetry-collector/blob/f02144fe4c48417712f37d5659caa0ba657c249e/README.md) · [Apache-2.0](https://github.com/open-telemetry/opentelemetry-collector/blob/f02144fe4c48417712f37d5659caa0ba657c249e/LICENSE)
  Collect logs, metrics and traces from services, process them and route them to monitoring backends. Filter sensitive attributes before enabling external exports.

- **[Grafana Loki](https://github.com/grafana/loki)** · [README checked](https://github.com/grafana/loki/blob/49cc52b0b7befa0cfe660dafc47edb05f843e831/README.md) · [AGPL-3.0](https://github.com/grafana/loki/blob/49cc52b0b7befa0cfe660dafc47edb05f843e831/LICENSE)
  Filter central logs by service and environment to diagnose errors after a rollout. Keep request IDs in log content to limit label cardinality.

- **[Grafana](https://github.com/grafana/grafana)** · [README checked](https://github.com/grafana/grafana/blob/708019f3eefdaf2e80060ff8f6a9c13490568b9a/README.md) · [AGPL-3.0](https://github.com/grafana/grafana/blob/708019f3eefdaf2e80060ff8f6a9c13490568b9a/LICENSE)
  Compare error rates, latency and resource use before and after a release on one dashboard. Mark the rollout time and compare windows of equal length.

- **[Prometheus Alertmanager](https://github.com/prometheus/alertmanager)** · [README checked](https://github.com/prometheus/alertmanager/blob/448acfea2e7a9ac15e4b2d678a7e5e6e552e1700/README.md) · [Apache-2.0](https://github.com/prometheus/alertmanager/blob/448acfea2e7a9ac15e4b2d678a7e5e6e552e1700/LICENSE)
  Group duplicate alerts and route them to the right responders by service or severity. Check grouping and silence rules with a test receiver first.

- **[Grafana Tempo](https://github.com/grafana/tempo)** · [README checked](https://github.com/grafana/tempo/blob/ce479ba53b49b60de68f6da4b37bb8a6941373a0/README.md) · [AGPL-3.0](https://github.com/grafana/tempo/blob/ce479ba53b49b60de68f6da4b37bb8a6941373a0/LICENSE)
  Follow a distributed trace to find the slowest part of a request across services. Check that trace context survives each service boundary.

- **[Prometheus](https://github.com/prometheus/prometheus)** · [README checked](https://github.com/prometheus/prometheus/blob/6aea7b8faf8afab2bc49c1466eb2978a8523ca48/README.md) · [Apache-2.0](https://github.com/prometheus/prometheus/blob/6aea7b8faf8afab2bc49c1466eb2978a8523ca48/LICENSE)
  Scrape service metrics and query time series to track changes in load after a release. Count requests and failures separately before calculating the error rate.

- **[Caddy](https://github.com/caddyserver/caddy)** · [README checked](https://github.com/caddyserver/caddy/blob/78f43c87ec1f1028631b612061eb57bef44d5f72/README.md) · [Apache-2.0](https://github.com/caddyserver/caddy/blob/78f43c87ec1f1028631b612061eb57bef44d5f72/LICENSE)
  Serve a static site or proxy browser requests to an application with a short configuration file. Serve only the build output directory to keep project files private.

- **[Helm](https://github.com/helm/helm)** · [README checked](https://github.com/helm/helm/blob/b7d816c989077db831c8a6b7f80bd7f4fe7fd71b/README.md) · [Apache-2.0](https://github.com/helm/helm/blob/b7d816c989077db831c8a6b7f80bd7f4fe7fd71b/LICENSE)
  Package Kubernetes manifests into charts and vary image versions and resource limits by environment. Render the chart locally and inspect its manifests before deploying.

- **[Task](https://github.com/go-task/task)** · [README checked](https://github.com/go-task/task/blob/4c185856d69ca9924e9d7340b9aa2489a62ee4fe/README.md) · [MIT](https://github.com/go-task/task/blob/4c185856d69ca9924e9d7340b9aa2489a62ee4fe/LICENSE)
  Define build, test and packaging commands in a Taskfile so local runs match CI. Start with checks that need neither network access nor release privileges.

- **[Traefik Proxy](https://github.com/traefik/traefik)** · [README checked](https://github.com/traefik/traefik/blob/b66bd2d9997f3e101644213552880acd6442bf78/README.md) · [MIT](https://github.com/traefik/traefik/blob/b66bd2d9997f3e101644213552880acd6442bf78/LICENSE.md)
  Update reverse proxy routes through service discovery for a multi-container application. Disable automatic exposure and route only approved public services.

## Data and analytics

- **[DuckDB](https://github.com/duckdb/duckdb)** · Start here · [README checked](https://github.com/duckdb/duckdb/blob/deda2fd944542d5ce1313f770d795687d70c3ac8/README.md) · [MIT](https://github.com/duckdb/duckdb/blob/deda2fd944542d5ce1313f770d795687d70c3ac8/LICENSE)
  Query local CSV and Parquet files together in SQL to profile row counts and distributions. Read identifiers as text to preserve leading zeros.

- **[Pydantic](https://github.com/pydantic/pydantic)** · Start here · [README checked](https://github.com/pydantic/pydantic/blob/46d5cfee040fbf054d1cf761dc834b7c70bcdfbb/README.md) · [MIT](https://github.com/pydantic/pydantic/blob/46d5cfee040fbf054d1cf761dc834b7c70bcdfbb/LICENSE)
  Validate API inputs against Python type hints and locate errors in nested fields. Enable strict validation when input types must be preserved.

- **[Polars](https://github.com/pola-rs/polars)** · [README checked](https://github.com/pola-rs/polars/blob/7261e55538c545ecf09880641cb3c4916e8a608f/README.md) · [MIT](https://github.com/pola-rs/polars/blob/7261e55538c545ecf09880641cb3c4916e8a608f/LICENSE)
  Combine filters, groupings and joins into a reusable lazy data pipeline. Inspect the query plan to see which filters run early.

- **[csvkit](https://github.com/wireservice/csvkit)** · [README checked](https://github.com/wireservice/csvkit/blob/07ea46a091d5a3429a9772b8afe1725713032f7f/README.rst) · [MIT](https://github.com/wireservice/csvkit/blob/07ea46a091d5a3429a9772b8afe1725713032f7f/COPYING)
  Inspect column names, select fields and stack similarly shaped CSV files in a shell. Check delimiters, encodings and duplicate headers before stacking files.

- **[dlt](https://github.com/dlt-hub/dlt)** · [README checked](https://github.com/dlt-hub/dlt/blob/0a2618b470d2899fe2cf0ebd0a83b00f3dd64ce1/README.md) · [Apache-2.0 core / dltHub separate](https://github.com/dlt-hub/dlt/blob/0a2618b470d2899fe2cf0ebd0a83b00f3dd64ce1/README.md)
  Load paginated API data into a database in Python and track incremental sync progress. Test your merge keys with two overlapping batches.

- **[dbt](https://github.com/dbt-labs/dbt)** · [README checked](https://github.com/dbt-labs/dbt/blob/b0c589603a98a6966d301aa50fc751b074e0938a/README.md) · [Apache-2.0 source / distribution varies](https://github.com/dbt-labs/dbt/blob/b0c589603a98a6966d301aa50fc751b074e0938a/README.md)
  Break reporting SQL into linked models and test critical fields along the way. Check the major version first. The Python implementation lives on a separate branch.

- **[GX Core](https://github.com/fivetran/great_expectations)** · [README checked](https://github.com/fivetran/great_expectations/blob/8af0e83b93a538f6a7e6438efdaa892ad2fb4f00/README.md) · [Apache-2.0](https://github.com/fivetran/great_expectations/blob/8af0e83b93a538f6a7e6438efdaa892ad2fb4f00/LICENSE)
  Check incoming batches against explicit rules for uniqueness, missing values and numeric ranges. Keep a small failing example for every rule.

- **[Soda Core](https://github.com/sodadata/soda-core)** · [README checked](https://github.com/sodadata/soda-core/blob/206bcec61390574919dcc20073db7c6c5155b8e4/README.md) · [Elastic-2.0](https://github.com/sodadata/soda-core/blob/206bcec61390574919dcc20073db7c6c5155b8e4/LICENSE)
  Define data contracts in YAML and check tables for schema and value drift. Agree on nullable fields before setting alert thresholds.

- **[Apache Superset](https://github.com/apache/superset)** · [README checked](https://github.com/apache/superset/blob/f71ae6ca1f81538adf8e252d7665184d05ac7a98/README.md) · [Apache-2.0 / OFL-1.1 fonts](https://github.com/apache/superset/blob/f71ae6ca1f81538adf8e252d7665184d05ac7a98/LICENSE.txt)
  Turn a checked SQL query into a dataset and chart changes in its metrics. Compare chart totals with the original query over the same time window.

- **[Metabase](https://github.com/metabase/metabase)** · [README checked](https://github.com/metabase/metabase/blob/dec45bbe6f3aafa80d8949e02fd0b4ac3cbab061/README.md) · [AGPL-3.0 / commercial](https://github.com/metabase/metabase/blob/dec45bbe6f3aafa80d8949e02fd0b4ac3cbab061/LICENSE.txt)
  Build reusable questions in a visual query editor and let teammates filter the results. Use a read-only database account and verify which fields the team can see.

- **[pgvector](https://github.com/pgvector/pgvector)** · [README checked](https://github.com/pgvector/pgvector/blob/e0ad4e01eb0177d3f2506463f80a28d244bf8779/README.md) · [PostgreSQL License](https://github.com/pgvector/pgvector/blob/e0ad4e01eb0177d3f2506463f80a28d244bf8779/LICENSE)
  Store vectors in PostgreSQL and combine similarity search with ordinary column filters. Measure recall against exact search before adopting an approximate index.

- **[Qdrant](https://github.com/qdrant/qdrant)** · [README checked](https://github.com/qdrant/qdrant/blob/59dc45d1027ff33546093a6448b28a53d719544b/README.md) · [Apache-2.0](https://github.com/qdrant/qdrant/blob/59dc45d1027ff33546093a6448b28a53d719544b/LICENSE)
  Filter vector search by metadata to keep results within a language and version. Repeat a query across languages to check that the filters hold.

- **[LanceDB](https://github.com/lancedb/lancedb)** · [README checked](https://github.com/lancedb/lancedb/blob/84dc38de480d27e24f4ea5e3ace29a6aeea94657/README.md) · [Apache-2.0](https://github.com/lancedb/lancedb/blob/84dc38de480d27e24f4ea5e3ace29a6aeea94657/LICENSE)
  Pair media, vectors and metadata in local tables to build similarity search for an asset library. Record the embedding model version and keep incompatible vectors apart.

- **[Apache Kafka](https://github.com/apache/kafka)** · [README checked](https://github.com/apache/kafka/blob/d1b1a55a28aed39c7c6de70fd672dfd3650451fc/README.md) · [Apache-2.0 + binary notices](https://github.com/apache/kafka/blob/d1b1a55a28aed39c7c6de70fd672dfd3650451fc/LICENSE)
  Connect producers and consumers with replayable event streams to reproduce ordering issues. Ordering is per partition. Pick a partition key for related events.

## Docs and localization

- **[Pandoc](https://github.com/jgm/pandoc)** · Start here · [README checked](https://github.com/jgm/pandoc/blob/8df700c457e0b0f9b6c9c6f475bdd58e5fb69d30/README.md) · [GPL-2.0-or-later + exceptions](https://github.com/jgm/pandoc/blob/8df700c457e0b0f9b6c9c6f475bdd58e5fb69d30/COPYRIGHT)
  Convert one Markdown manuscript into both a web page and an editable Word document. Check the output with a sample that includes footnotes and a multi-page table.

- **[markdown-it](https://github.com/markdown-it/markdown-it)** · Start here · [README checked](https://github.com/markdown-it/markdown-it/blob/7963b5fbc017ae56a0439675433b39581fd83619/README.md) · [MIT](https://github.com/markdown-it/markdown-it/blob/7963b5fbc017ae56a0439675433b39581fd83619/LICENSE)
  Parse Markdown into tokens you can inspect and render to HTML with custom rules. Keep raw HTML disabled when rendering untrusted input.

- **[Docling](https://github.com/docling-project/docling)** · [README checked](https://github.com/docling-project/docling/blob/41d0721fbbfadd206b1a7a0de828b3be6a0ab1b3/README.md) · [MIT code / per-model licenses](https://github.com/docling-project/docling/blob/41d0721fbbfadd206b1a7a0de828b3be6a0ab1b3/README.md)
  Extract headings, paragraphs and tables from PDFs and other files for further processing. Spot-check reading order in two-column layouts and inspect merged cells.

- **[Sphinx](https://github.com/sphinx-doc/sphinx)** · [README checked](https://github.com/sphinx-doc/sphinx/blob/456bf308c6fdf530a7f3e03098462470381bca93/README.rst) · [BSD-2-Clause](https://github.com/sphinx-doc/sphinx/blob/456bf308c6fdf530a7f3e03098462470381bca93/LICENSE.rst)
  Build a cross-referenced technical manual from tutorials, module notes and function signatures. Treat unresolved references as warnings that must be fixed before publishing.

- **[Docusaurus](https://github.com/meta/docusaurus)** · [README checked](https://github.com/meta/docusaurus/blob/b6e584a7c825b5e10c374e78c67bbc8834c6d5a5/README.md) · [MIT code / CC BY 4.0 docs](https://github.com/meta/docusaurus/blob/b6e584a7c825b5e10c374e78c67bbc8834c6d5a5/README.md)
  Keep versioned documentation, release notes and translated pages in one project site. Keep separate documentation snapshots for supported versions.

- **[Payload](https://github.com/payloadcms/payload)** · [README checked](https://github.com/payloadcms/payload/blob/e2ef403795f40adaa150f53263b49c0adc86c5cf/README.md) · [MIT](https://github.com/payloadcms/payload/blob/e2ef403795f40adaa150f53263b49c0adc86c5cf/LICENSE.md)
  Define article fields and collections in TypeScript to build an editorial admin interface. Verify that draft previews and public reads use separate permissions.

- **[textlint](https://github.com/textlint/textlint)** · [README checked](https://github.com/textlint/textlint/blob/792793c64a6c275e838ef9abf95e868ab383c092/README.md) · [MIT](https://github.com/textlint/textlint/blob/792793c64a6c275e838ef9abf95e868ab383c092/LICENSE)
  Check Markdown prose against rules for word choice, punctuation and house style. Choose a rule set for the writing language and enable rules gradually.

- **[Vale](https://github.com/vale-cli/vale)** · [README checked](https://github.com/vale-cli/vale/blob/44ce076df12e2a7303d91567d925fac7ea2c9da0/README.md) · [MIT](https://github.com/vale-cli/vale/blob/44ce076df12e2a7303d91567d925fac7ea2c9da0/LICENSE)
  Flag inconsistent product names and terminology in documentation reviews using style rules. Start with recurring mistakes and define exceptions for code examples.

- **[LanguageTool](https://github.com/languagetool-org/languagetool)** · [README checked](https://github.com/languagetool-org/languagetool/blob/4fb103ce527425a2ff01361cc3f044d9acd0376b/README.md) · [LGPL-2.1-or-later core](https://github.com/languagetool-org/languagetool/blob/4fb103ce527425a2ff01361cc3f044d9acd0376b/README.md)
  Surface spelling and grammar issues in multilingual documentation for editorial review. Set the language variant before adding product names to the dictionary.

- **[i18next](https://github.com/i18next/i18next)** · [README checked](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/README.md) · [MIT](https://github.com/i18next/i18next/blob/979d0bd334acaab6d355d2415ce5cb78e0444367/LICENSE)
  Organize translation files by module and configure language fallback and interpolation. Log missing keys in tests so fallback text cannot hide untranslated strings.

- **[Weblate](https://github.com/WeblateOrg/weblate)** · [README checked](https://github.com/WeblateOrg/weblate/blob/855ea5972822d938dec8702385ffae6c94c33944/README.rst) · [GPL-3.0-or-later](https://github.com/WeblateOrg/weblate/blob/855ea5972822d938dec8702385ffae6c94c33944/README.rst)
  Connect translation review to version control and track unfinished strings by locale. Test synchronization on a separate branch and assign a merge owner.

- **[Translate Toolkit](https://github.com/translate/translate)** · [README checked](https://github.com/translate/translate/blob/6707dfc9d8f8d3a6fb002f925c779c5e0cfb4b9c/README.rst) · [GPL-3.0 + file notices](https://github.com/translate/translate/blob/6707dfc9d8f8d3a6fb002f925c779c5e0cfb4b9c/COPYING)
  Convert and inspect localization files while tracking context and untranslated entries during migration. Round-trip a sample with placeholders and compare the results.

- **[Argos Translate](https://github.com/argosopentech/argos-translate)** · [README checked](https://github.com/argosopentech/argos-translate/blob/5d65831325b9a7971431e532d2e8c98e0c577090/README.md) · [MIT or CC0](https://github.com/argosopentech/argos-translate/blob/5d65831325b9a7971431e532d2e8c98e0c577090/README.md)
  Install a language pair model to draft translations of short passages and labels offline. Check for a direct language pair and review translations that use a pivot language.

- **[LibreTranslate](https://github.com/LibreTranslate/LibreTranslate)** · [README checked](https://github.com/LibreTranslate/LibreTranslate/blob/f449fcf0f20d73f2faa67093b556a1841e010d97/README.md) · [AGPL-3.0](https://github.com/LibreTranslate/LibreTranslate/blob/f449fcf0f20d73f2faa67093b556a1841e010d97/LICENSE)
  Use a self-hosted translation API to process multilingual drafts in an existing editorial workflow. Check the instance's available language pairs and request length limit first.

- **[FormatJS](https://github.com/formatjs/formatjs)** · Reference only · [License review](https://github.com/formatjs/formatjs/blob/4b1d4bf645b71d7b8f1018c3be46d2753fa4c3f9/README.md) · [Scope varies](https://github.com/formatjs/formatjs/blob/4b1d4bf645b71d7b8f1018c3be46d2753fa4c3f9/README.md)
  Adapt message plurals, dates and currencies to different locales in a single interface. Test zero, singular and several plural forms while preserving placeholder names.

## Maintenance

Edit the manifests and templates. Node.js 22 or later is enough to build with no package installs. Review uncertain licenses first. Recheck starters every 30 days and other tools every 90 days. Check compatibility after 730 days without default-branch commits.

~~~sh
node tools/build.mjs
node tools/build.mjs --check
node --test
node tools/review.mjs
~~~

Online, use `node tools/links.mjs` to check homepages. Add `--evidence` for pinned README and license links. Recheck rate limits and timeouts separately. See [contributing](CONTRIBUTING.md) to report broken links, moves or incorrect summaries.
