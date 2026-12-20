# Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI

English · [中文摘要](#中文摘要) · Web: [tonenote.chendahuang.com/en/comparisons/genui](https://tonenote.chendahuang.com/en/comparisons/genui) · [中文版](https://tonenote.chendahuang.com/zh/comparisons/genui) · Companion: [Design Systems & AI Skills Comparison](/r/tone/comparisons.md)

> **Disclosure.** The Tone UI maintainers wrote this document. Facts about OpenUI (`thesysdev/openui`), Vercel `json-render`, Google A2UI (`v1.0`), and AG-UI / CopilotKit come from their own public repositories, protocol specifications, READMEs, and source code and were verified on **2026-12-16** (Tone UI specs synced to `v1.3.0` on **2026-12-20**). Links to third-party projects are for cross-checking only; they do not imply endorsement.

## Short answer & architectural layering

These five projects do **not** all compete on the same layer. Comparing them fairly requires separating the **Agent-to-User transport layer** from the **UI payload, catalog, and rendering layer**:

- **AG-UI / CopilotKit** owns the **transport & event-stream layer** — standardizing how agent backends (LangGraph, Mastra, CrewAI, Google ADK, CopilotKit) stream lifecycle, text, tool-call, and state events (`RUN_*`, `TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_SNAPSHOT`, `STATE_DELTA`) over SSE or binary streams. It is deliberately UI-payload-agnostic.
- **Google A2UI (`v1.0`)** owns the **cross-trust-boundary multi-agent wire protocol** — defining declarative JSONL envelopes (`createSurface`, `surfaceUpdate` / `updateComponents`, `dataModelUpdate`, `beginRendering`, `deleteSurface`, `userAction`) and JSON Schema Draft 2020-12 catalog negotiation so untrusted remote agents can project UI into a host app without shipping code. It is a protocol specification, not a Brand House visual system.
- **Vercel `json-render`** is a lightweight, design-system-agnostic **JSON UI renderer** with the largest current JSON-render ecosystem adoption and npm download footprint. Bring your own components and styling; it wires Zod catalogs and streaming JSON patches into your React tree.
- **OpenUI (`thesysdev/openui`)** introduces **OpenUI Lang** — a compact positional-argument DSL built to minimize LLM output tokens during generation, paired with `@openuidev/react-lang` / `@openuidev/vue-lang`, CLI tooling, and optional Thesys gateway integration. Even after stripping pretty-printed JSON indentation bloat, OpenUI Lang's positional syntax still trims ~20–35% of raw model output tokens.
- **Tone UI (`@tone-ui/json-render`, `v1.3.0`)** is a **vertically integrated, zero-drift Brand House Generative UI stack** built on Flat Element Map JSON + RFC 6902 JSONL streaming — shipping **59 real allowlisted components** (8 groups) on React 19, **38 official Vue 3 SFCs**, Vanilla DOM (`mountToneSpec`), 3 independent **59-component native packages** (SwiftUI, Jetpack Compose, WeChat Mini Program), **8 Anti-LCD IM/Email card compilers**, **W3C WebMCP**, **100% pure-static offline DevTools**, and **zero-hard-dependency compatibility bridges** for OpenUI (4 layers), AG-UI SSE, and Google A2UI v1.0.

## Capability table

**Stronger here** names the project(s) that genuinely lead in each row. Tone UI does not win every row — and should not.

| Dimension | Tone UI (`@tone-ui/json-render`, `v1.3.0`) | OpenUI (`thesysdev/openui`) | Vercel `json-render` | Google A2UI (`v1.0`) | AG-UI / CopilotKit | Stronger here |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Architectural layer** | Full Brand House GenUI stack (Catalog + Core Runtime + Renderers + Protocol/Channel Bridges) | Compact GenUI DSL (`OpenUI Lang`) + React/Vue runtime + CLI | Design-system-agnostic JSON spec renderer & catalog SDK | Cross-trust-boundary multi-agent GenUI wire protocol | Agent-to-User transport & event-stream protocol | Orthogonal layers |
| **Wire format & constrained decoding** | Flat Element Map (`{ root, elements, state }`) + RFC 6902 JSONL (`tone-ui` fences); native JSON Schema constrained decoding | Custom positional-argument DSL (`OpenUI Lang`, line-oriented declarations) | Flat/tree JSON + RFC 6902 JSONL patch streams; native JSON Schema | Standard A2UI v1.0 JSONL messages + Draft 2020-12 catalog schema | SSE / event frames (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) | **Tone UI / Vercel / A2UI** *(native JSON constrained decoding)* · **OpenUI** *(custom compact DSL)* |
| **Raw LLM output token compactness** | Single-line TS compact prompt (`~2.2K` tokens for 26 core components via `includeGroups`); wire payload is standard JSONL | Positional arguments omit repeated JSON keys — still **~20–35% fewer output tokens** than minified JSON even after removing indentation | Compact prompt + JSONL wire patches (standard JSON key overhead) | Explicit envelope + component discriminator JSONL | Transport framing only (carries any payload) | **OpenUI** |
| **Ecosystem scale & adoption** | Growing (`v1.3.0`, modular shadcn v3 source install + cross-protocol bridges) | Fast-growing OpenUI Lang & Thesys community + example templates | Largest current npm adoption & community footprint for JSON-rendered React UI | Google-backed open multi-agent protocol ecosystem | De facto standard agent-to-frontend transport across LangGraph, Mastra, CrewAI, ADK, CopilotKit | **Vercel `json-render`** *(JSON render)* / **AG-UI** *(transport)* |
| **Built-in design system & component parity** | **59 real Brand House components** (Pure Architectural Neutral `#ffffff`/`#0a0a0b` 90/9/1, `sand` optional preset, Pure Ink & OKLCH, 8 groups) across React 19, **38 Vue SFCs**, Vanilla DOM & 3×59 native mobile packages — zero drift | Starter component sets & shadcn adapter example; bring/tune own design system | Bring your own design system & component registry | Protocol only — host app maps catalog types to its own widgets | Transport/runtime hooks — bring your own UI components | **Tone UI** |
| **Cross-trust-boundary multi-agent protocol** | Consumes & emits standard A2UI v1.0 (`createToneA2UIAdapter`, `/r/tone/a2ui-catalog.json`) | Single-agent / app-owned OpenUI Lang stream | App-owned catalog & patch stream | Purpose-built open standard for untrusted cross-agent surface projection & catalog negotiation | Transport layer for multi-agent event streams (pairs with A2UI) | **Google A2UI (`v1.0`)** |
| **Streaming resilience & user-edit protection** | Silent forward-ref skipping, per-node `ToneElementErrorBoundary` (`lastValidChildren`), `dirtyPaths` user-edit shield, `createToneRepairStream`, zero-RegExp form validation, `destructive` fail-closed approval | Incremental streaming parser + `pristine` store state protection + built-in schema checks | Streaming patch application + Zod validation | Multi-surface isolation + explicit `beginRendering` gate | Event-level state sync (`STATE_SNAPSHOT` / `STATE_DELTA`) + reconnect | **Tone UI & OpenUI** |
| **Offline DevTools, privacy & zero telemetry** | **100% pure-static offline `ToneGenUIDevtools`** (`mulberry32` chunk replay, convergence diff, Proxy mock sandbox, local `ToneGenUIEventBus`); zero CDN, zero `postinstall`, zero telemetry | Hosted/gateway options alongside OSS packages; check package telemetry defaults | Code-first SDK; no bundled offline replay workbench | Reference specs & sample clients | CopilotKit Cloud / self-hosted runtime + inspector hooks | **Tone UI** |
| **Multi-protocol & W3C WebMCP interop** | Native 4-layer zero-hard-dep OpenUI bridge, zero-dep AG-UI SSE adapter, A2UI v1.0 adapter, explicit opt-in W3C WebMCP (`agent={toneAgent}`), Chat HITL (`present` / `prompt`) | OpenUI Lang + AG-UI / chat integrations | React / AI SDK stream helpers | Standard A2UI protocol (transport-agnostic) | Native transport hub integrating multiple UI renderers | **Tone UI** *(multi-protocol UI runtime)* / **AG-UI** *(transport hub)* |
| **Omnichannel IM, Email & native mobile** | **8 Anti-LCD IM/Email compilers** (Feishu 2.0, DingTalk, WeCom, Slack, Discord V2, Teams 1.5, Telegram, Pure Architectural Neutral Email) + independent **59-comp SwiftUI / Compose / WeChat MiniProgram** packages | Web React & Vue runtimes | Web React (plus community adapters) | Spec targets Web, Flutter, and native renderers via community catalogs | Web & React-first SDKs | **Tone UI** |
| **Install & dependency model** | MIT; modular shadcn v3 source install (`/r/tone/json-render-{core,openui,protocols,channels,devtools}.json` → `@/lib/tone-json-render/*`); `openui`/`protocols`/`channels` have **zero React deps** | MIT OSS packages (`@openuidev/react-lang`, `@openuidev/vue-lang`) | Apache-2.0 / MIT npm packages | Apache-2.0 open specification | MIT open protocol & SDK packages | Different models *(source-owned vs npm)* |

Competitors clearly lead on **raw LLM output token compression** (**OpenUI** — ~20–35% fewer output tokens via positional DSL), **current JSON-render npm adoption & community scale** (**Vercel `json-render`**), **cross-trust-boundary multi-agent wire standardization** (**Google A2UI v1.0**), and **universal agent-to-frontend transport adoption** (**AG-UI**).

## Where Tone UI `@tone-ui/json-render` is the wrong pick

Do **not** pick Tone UI `@tone-ui/json-render` in these five scenarios:

- **Your #1 optimization metric is raw output token count and you are happy adopting OpenUI Lang's custom syntax.** Even with Tone UI's compact single-line TS prompt (`~2.2K` tokens for 26 core components), standard JSONL still writes property keys on the wire. If squeezing another ~20–35% off generated output tokens matters more than native JSON Schema constrained decoding, run **OpenUI Lang** directly (you can still plug Tone UI's 59 React / 38 Vue components into OpenUI via `createToneOpenUILibrary`).
- **You already have a mature proprietary design system and only want a minimal JSON-to-React patch renderer.** **Vercel `json-render`** has the widest community adoption and stays completely unopinionated about your tokens and components.
- **You only need a standard transport/event bus between an agent backend (LangGraph, Mastra, ADK) and an existing hand-built UI.** Adopt **AG-UI** directly — you do not need a declarative UI catalog or component runtime to stream `TEXT_MESSAGE_*`, `TOOL_CALL_*`, and `STATE_DELTA` events.
- **You are building an open multi-vendor agent marketplace where third-party remote agents must speak one neutral wire spec.** Standardize your external boundary on **Google A2UI v1.0** (and optionally use Tone UI's `createToneA2UIAdapter` on your host renderer side).
- **You want arbitrary free-form LLM HTML/JSX/CSS generation without component guardrails.** `@tone-ui/json-render` is strictly allowlist-constrained (59 components, zero `dangerouslySetInnerHTML`, zero model-controlled `RegExp`, allowlisted URLs, fail-closed `destructive` approvals).

## Where Tone UI `@tone-ui/json-render` is the right pick

Choose Tone UI `@tone-ui/json-render` when you want **production Generative UI that never breaks visual craft, security boundaries, or multi-surface parity**:

- **Zero-drift visual quality out of the box** — 59 real Brand House components (including 11 SVG/Canvas charts, virtualized grids, and 9 AI Workbench primitives) governed by one Pure Architectural Neutral (`#ffffff`/`#0a0a0b`, `sand` optional preset) / OKLCH token schema across React 19, Vue 3 (38 SFCs), Vanilla DOM, iOS SwiftUI, Android Jetpack Compose, and WeChat Mini Program.
- **Hardened streaming & human-in-the-loop safety** — Flat Element Map + RFC 6902 JSONL, per-node `ToneElementErrorBoundary` (`lastValidChildren`), `dirtyPaths` user-input protection against late streaming patches, `createToneRepairStream`, zero-RegExp declarative form validation, `ToneGenUIMessage` (`present` / `prompt`), W3C WebMCP (`agent={toneAgent}`), and fail-closed `destructive` approval gates.
- **100% offline, air-gapped & zero-telemetry engineering workflow** — Pure-static `ToneGenUIDevtools` (`mulberry32` deterministic chunk replay, stream convergence verification, Proxy mock action sandbox, local `ToneGenUIEventBus`) with zero external CDN or telemetry.
- **Write one `ToneSpec`, deliver to Web + Native + 8 IM/Email channels** — Anti-LCD native card compilation for Feishu Card JSON 2.0, DingTalk, WeCom, Slack Block Kit, Discord Components V2, Microsoft Teams Adaptive Cards 1.5, Telegram Bot (64B callback codec), and Pure Architectural Neutral inline-CSS Email HTML.

## Works well together

Tone UI is deliberately built to interoperate with — rather than lock you out of — the broader GenUI ecosystem:

- **Tone UI + OpenUI (4-layer zero-hard-dependency compatibility)**: Wire all 59 Tone React components or 38 Tone Vue SFCs into `@openuidev/react-lang` / `@openuidev/vue-lang` via `createToneOpenUILibrary` (real `.ref` slot unions + `library.extend()`, zero `@openuidev/*` runtime dependency), or convert existing OpenUI `ParseResult` trees into hardened `ToneSpec` documents with zero backend prompt changes via `fromOpenUIParseResult`. See [`examples/openui-tone-ui/README.md`](https://github.com/realchendahuang/tonenote/blob/main/examples/openui-tone-ui/README.md).
- **Tone UI + AG-UI (LangGraph / CopilotKit / Mastra / ADK)**: Stream any AG-UI SSE backend directly into `ToneRendererRuntime` via the zero-dependency `createToneAgUiAdapter` (`TEXT_MESSAGE_CONTENT` → `tone-ui` stream parser, prototype-safe `STATE_SNAPSHOT` / RFC 6902 `STATE_DELTA`, and `argsEmittedSoFar` deduplication).
- **Tone UI + Google A2UI (`v1.0`)**: Accept multi-surface A2UI v1.0 messages from remote agents via `createToneA2UIAdapter`, publish Tone's standard Draft 2020-12 catalog at `/r/tone/a2ui-catalog.json`, and emit sanitized `userAction` payloads back to upstream agents.

## Verified references & install commands

Facts verified against upstream repositories and specifications on **2026-12-16** (Tone UI synced to `v1.3.0` on **2026-12-20**):

| Project | Verified reference / version | License | Official repository / spec |
| :--- | :--- | :--- | :--- |
| **Tone UI (`@tone-ui/json-render`)** | `v1.3.0` (`TN-BRAND-111`) | MIT | [github.com/realchendahuang/tonenote](https://github.com/realchendahuang/tonenote) · [tonenote.chendahuang.com/en/ai](https://tonenote.chendahuang.com/en/ai) |
| **OpenUI** | `thesysdev/openui` (`OpenUI Lang`, React & Vue) | MIT | [github.com/thesysdev/openui](https://github.com/thesysdev/openui) · [openui.com](https://www.openui.com) |
| **Vercel `json-render`** | `vercel-labs/json-render` | Apache-2.0 | [github.com/vercel-labs/json-render](https://github.com/vercel-labs/json-render) · [json-render.dev](https://json-render.dev) |
| **Google A2UI** | A2UI Protocol `v1.0` (Draft 2020-12) | Apache-2.0 | [github.com/google/A2UI](https://github.com/google/A2UI) · [a2ui.org](https://a2ui.org) |
| **AG-UI / CopilotKit** | AG-UI Protocol (`ag-ui-protocol/ag-ui`) | MIT | [github.com/ag-ui-protocol/ag-ui](https://github.com/ag-ui-protocol/ag-ui) · [docs.ag-ui.com](https://docs.ag-ui.com) |

```bash
# Tone UI — Modular shadcn v3 source install (writes to @/lib/tone-json-render/*)
# Full bundle:
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render.json
# Or install only the slices you need:
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-core.json       # Core runtime, 59 catalog/registry, renderer, chat, WebMCP
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json     # OpenUI 4-layer + AG-UI SSE (zero React deps, zod only)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-protocols.json  # Google A2UI 1.0 + AG-UI SSE (zero React deps)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-channels.json   # 8 IM/Email Anti-LCD compilers (zero React deps)
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-devtools.json   # 100% pure-static offline ToneGenUIDevtools

# OpenUI
npm install @openuidev/react-lang    # or @openuidev/vue-lang

# Vercel json-render
npm install @json-render/core @json-render/react

# AG-UI / CopilotKit
npm install @ag-ui/core @ag-ui/client
```

---

<a id="中文摘要"></a>

## 中文摘要

> **利益披露**：本文由 Tone UI 维护团队撰写；关于 OpenUI（`thesysdev/openui`）、Vercel `json-render`、Google A2UI（`v1.0`）与 AG-UI / CopilotKit 的信息均来自各项目公开仓库、协议规范与源码，核验日期为 **2026-12-16**（Tone UI 参数已于 **2026-12-20** 同步至 `v1.3.0`）。第三方链接仅作交叉核验，不代表对方背书。  
> 姊妹对比文档：[设计系统与 AI Skill 横向对比（Tone UI vs. shadcn/ui / Base UI / Oil UI / Impeccable）](/r/tone/comparisons.md#中文摘要)

### 先厘清架构分层（不拿不同层级的协议硬比）

这 5 个方案分布在两个正交层级上——**传输与事件层** vs **载荷、目录与渲染层**：

- **AG-UI / CopilotKit（传输与事件层事实标准）**：统一 Agent 后端（LangGraph、Mastra、CrewAI、ADK、CopilotKit）向前端推送运行状态、文本增量、工具调用与状态补丁（`RUN_*`、`TEXT_MESSAGE_*`、`TOOL_CALL_*`、`STATE_SNAPSHOT`、`STATE_DELTA`）的 SSE 事件协议，不绑定具体 UI 载荷格式。
- **Google A2UI `v1.0`（跨信任边界多 Agent 协议标准）**：面向不可信远程 Agent 的声明式 UI 信封标准（`createSurface`、`surfaceUpdate`、`dataModelUpdate`、`beginRendering`、`userAction` + Draft 2020-12 目录协商），只规定线协议，不自带完整视觉设计系统。
- **Vercel `json-render`（轻量无样式 JSON 渲染器）**：目前 JSON 渲染赛道社区生态体量与 npm 下载量最大的方案，不绑定任何视觉语言，把你自己的 React 组件和 Zod Catalog 接进流式 JSON Patch 渲染树。
- **OpenUI（`thesysdev/openui`，紧凑位置参数 DSL 路线）**：发明了行式位置参数语法 **OpenUI Lang**，配套 `@openuidev/react-lang` / `@openuidev/vue-lang` 与 CLI；即使剔除 JSON 美化缩进的水分，在纯输出 token 紧凑度上仍比压缩 JSON 节省约 **20–35%**。
- **Tone UI（`@tone-ui/json-render`, `v1.3.0`，垂直整合的零漂移 Brand House 生成式 UI 全栈）**：基于 Flat Element Map + RFC 6902 JSONL，将单一 TypeScript Token 与组件真源贯通至 **59 个真实 React 19 组件**、**38 个官方 Vue 3 SFC**、Vanilla DOM（`mountToneSpec`）、**三端独立 59 组件原生包**（SwiftUI / Jetpack Compose / 微信小程序）、**8 大 IM/邮件 Anti-LCD 卡片编译引擎**、**W3C WebMCP**、**100% 纯静态离线零遥测 DevTools**，并提供零强依赖的 **OpenUI（4 层）/ AG-UI / A2UI v1.0** 双向兼容桥。

### 竞品明确更强的地方（坦诚让胜）

- **纯 LLM 输出 Token 紧凑度**：**OpenUI** 更强（位置参数语法剔除缩进灌水后仍省 ~20–35% 输出 token；Tone UI 则通过单行 TS 签名 `catalog.prompt({ includeGroups })` 把 26 基础组件输入 Prompt 压到 ~2.2K tokens，并保留所有主流模型的原生 JSON Schema 受限解码兼容性）。
- **JSON 渲染生态体量与下载量**：**Vercel `json-render`** 拥有当前最大的开源社区认知与 npm 下载规模。
- **跨信任边界多 Agent 协议标准化**：**Google A2UI `v1.0`** 是面向跨厂商/跨信任边界 Agent 协同的开放协议标准。
- **通用 Agent 传输层生态覆盖**：**AG-UI** 是 LangGraph / CopilotKit / Mastra / ADK 生态最广泛的事件流传输标准。

### 什么场景不要选 Tone UI `@tone-ui/json-render`（劝退清单）

1. **首要指标是极限压缩模型输出 Token，且愿意引入 OpenUI Lang 自定义语法**：直接选用 **OpenUI Lang**（仍可通过 `createToneOpenUILibrary` 零强依赖接入 Tone UI 的 59 个 React / 38 个 Vue 组件）。
2. **团队已有成熟自有设计系统，只需要最轻量的 JSON 渲染壳**：直接选用 **Vercel `json-render`**，无需引入 Tone UI 的 Brand House 视觉宪章。
3. **只需要 Agent 后端与既有手写前端之间的标准事件传输通道**：直接使用 **AG-UI** 协议即可。
4. **正在构建跨第三方供应商的开放多 Agent 平台，需要中立的外部 UI 协议边界**：外部边界以 **Google A2UI `v1.0`** 为准（宿主端可用 Tone UI 的 `createToneA2UIAdapter` 承接渲染）。
5. **希望模型不受限制地输出任意自由 HTML / JSX / 内联脚本**：Tone UI 严格采用白名单受约束渲染（59 组件白名单、零 `dangerouslySetInnerHTML`、零模型 `RegExp`、URL 白名单与 `destructive` fail-closed 人工审批）。

### 什么时候选 Tone UI 最合适 & 协同搭配

- **单真源视觉质量 + 59 真组件零漂移**：不想让模型生成“拼凑感”卡片，希望 React 19、Vue 3（38 SFC）、Vanilla、iOS SwiftUI、Android Compose 与微信小程序共享同一套 Pure Architectural Neutral（`sand` 可选预设）视觉与语义校验。
- **生产级流式容错与交互护栏**：单节点 `ToneElementErrorBoundary`（保留 `lastValidChildren` 零白屏）、`dirtyPaths` 保护用户输入不被迟到的流式状态补丁覆写、`createToneRepairStream`、`ToneGenUIMessage`（`present` / `prompt` HITL 闭环）与显式接入 W3C WebMCP（`agent={toneAgent}`）。
- **100% 离线零遥测调试与全渠道发布**：内网/离线环境直接运行 `ToneGenUIDevtools`（`mulberry32` 确定性回放 + 收敛验证 + Proxy 沙箱）；一份 `ToneSpec` 同步编译至飞书 2.0、钉钉、企微、Slack、Discord V2、Teams 1.5、Telegram 与 Pure Architectural Neutral 邮件 HTML。
- **组合使用（Works well together）**：
  - **Tone UI × OpenUI**：安装 `/r/tone/json-render-openui.json`（零 React / 零 `@openuidev/*` 强依赖，本地导入 `@/lib/tone-json-render/openui`），3 行代码把 Tone 59 React / 38 Vue 组件注入 OpenUI，或用 `fromOpenUIParseResult` 零改后端 Prompt 迁移存量 OpenUI 应用（完整示例见 [`examples/openui-tone-ui/README.md`](https://github.com/realchendahuang/tonenote/blob/main/examples/openui-tone-ui/README.md)）。
  - **Tone UI × AG-UI**：用零依赖 `createToneAgUiAdapter` 直连 LangGraph / CopilotKit / Mastra SSE 流。
  - **Tone UI × Google A2UI `v1.0`**：安装 `/r/tone/json-render-protocols.json`，用 `createToneA2UIAdapter` 与 `/r/tone/a2ui-catalog.json` 双向对接标准 A2UI Agent。
