import { TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import type { KeyedCopyPair } from "../content-engine";

export const COMPARISONS_BASE_COPY = {
  "s.tone": {
    zh: "**Tone UI**",
    en: "**Tone UI**",
  },
  "s.none": {
    zh: "无",
    en: "None",
  },
  "s.noneBuiltIn": {
    zh: "无内置",
    en: "None built-in",
  },
  "u.docGenui": {
    zh: "OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 协议横评 ｜ Tone UI",
    en: "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Generative UI Comparison | Tone UI",
  },
  "u.docDs": {
    zh: "Base UI vs Radix UI 与 shadcn/ui：React 19 设计系统选型对比 ｜ Tone UI",
    en: "Base UI vs Radix UI & shadcn/ui — React 19 Design System Comparison | Tone UI",
  },
  "u.tabDs": {
    zh: "设计系统选型",
    en: "Design Systems",
  },
  "u.tabGenui": {
    zh: "生成式 UI 协议",
    en: "Generative UI",
  },
  "u.h1Genui": {
    zh: "OpenUI、Google A2UI、AG-UI、json-render 与 Tone UI",
    en: "OpenUI vs. Google A2UI, AG-UI, json-render & Tone UI",
  },
  "u.h1Ds": {
    zh: "Base UI、Radix UI、shadcn/ui 与 Tone UI",
    en: "Base UI vs. Radix UI, shadcn/ui & Tone UI",
  },
  "u.switchTrack": {
    zh: "切换对比赛道",
    en: "Switch comparison track",
  },
  "u.layers": {
    zh: "分层定位",
    en: "Architectural Layers",
  },
  "u.matrix": {
    zh: "核心能力对照",
    en: "Capability Matrix",
  },
  "u.dim": {
    zh: "维度",
    en: "Dimension",
  },
  "u.stronger": {
    zh: "此项更强",
    en: "Stronger",
  },
  "u.choose": {
    zh: "适合选 Tone UI",
    en: "Choose Tone UI",
  },
  "u.avoid": {
    zh: "建议选其他方案",
    en: "Pick Another Tool",
  },
  "u.footer": {
    zh: "核验日期 {VERIFIED_DATE} · 由 Tone UI 维护团队据各项目公开仓库撰写，第三方链接仅作交叉核验。",
    en: "Verified {VERIFIED_DATE} · Written by Tone UI maintainers from upstream public repos; third-party links are for cross-checking only.",
  },
  "d.l0.r": {
    zh: "无样式交互原语",
    en: "Headless primitives",
  },
  "d.l0.p": {
    zh: "MUI 团队维护的无样式 React 19 无障碍原语（`@base-ui/react`，`render` 多态）；Tone UI React 19 层直接基于此构建。",
    en: "Unstyled, accessible React 19 primitives (`@base-ui/react`, `render` prop) by MUI. Tone UI's React 19 tier builds directly on it.",
  },
  "d.l1.r": {
    zh: "传统无样式原语",
    en: "Headless primitives",
  },
  "d.l1.p": {
    zh: "社区存量广泛的传统无样式 React 原语（`@radix-ui/*`，`asChild` 槽位模式）；Tone UI 零 `@radix-ui/*` 依赖。",
    en: "Established unstyled React primitives (`@radix-ui/*`, `asChild` slot pattern) with wide legacy adoption. Tone UI has zero `@radix-ui/*` dependencies.",
  },
  "d.l2.r": {
    zh: "源码拷贝与 Registry",
    en: "Registry & blocks",
  },
  "d.l2.p": {
    zh: "React 生态最大的源码拷贝组件与开放 Registry 协议（兼容 Radix / Base UI）；Tone UI 直接复用其分发协议。",
    en: "Largest copy-paste React component ecosystem and open Registry protocol (supports Radix & Base UI). Tone UI distributes via shadcn v3 / shadcn-vue.",
  },
  "d.l3.r": {
    zh: "发散与精修 Skill",
    en: "Art-direction & polish",
  },
  "d.l3.p": {
    zh: "`Oil UI` 专注 0→1 多流派创意发散与比稿；`Impeccable` 提供 24 条不限风格精修指令与 CI SARIF，与固定品牌系统互补。",
    en: "`Oil UI` explores 0→1 divergent art directions (3-way compare); `Impeccable` runs 24 style-agnostic polish commands + CI SARIF. Complementary to a fixed brand system.",
  },
  "d.l4.r": {
    zh: "品牌系统 + AI Skill",
    en: "Brand system + AI Skill",
  },
  "d.l4.p": {
    zh: "单一品牌宪章的纯静态设计系统（纯净中性 #ffffff/#0a0a0b、OKLCH、Apple G² 连续曲率、11 条设计原则），单一 TS Schema 编译多框架/6 原生端，并自带 GenUI 与离线门禁。",
    en: "Single-charter pure-static Brand House (Pure Architectural Neutral #ffffff/#0a0a0b, OKLCH, Apple G² superellipse(1.75)/(1.06), 11 Design Principles) compiled from one TS schema to React 19, Vue 3, Vanilla, 6 native bridges, GenUI & offline auditor.",
  },
  "d.m0.d": {
    zh: "架构定位",
    en: "Architectural role",
  },
  "d.m0.t": {
    zh: "完整品牌设计系统 + 多栈组件 + AI Skill 与门禁",
    en: "Complete Brand House + multi-stack UI + AI skill & auditor",
  },
  "d.m0.p": {
    zh: "仅无样式无障碍 React 交互原语",
    en: "Unstyled accessible React behavior primitives only",
  },
  "d.m0.s": {
    zh: "Tailwind 源码拷贝集合 + Registry 协议",
    en: "Copy-paste Tailwind components + Registry protocol",
  },
  "d.m0.k": {
    zh: "框架无关视觉发散（`Oil UI`）与精修（`Impeccable`）",
    en: "Framework-agnostic art-direction (`Oil UI`) & polish (`Impeccable`)",
  },
  "d.m0.w": {
    zh: "不同层级",
    en: "Different layers",
  },
  "d.m1.d": {
    zh: "底层原语与 React 19",
    en: "Primitives & React 19",
  },
  "d.m1.t": {
    zh: "基于 `@base-ui/react`（`render` 多态，零 `@radix-ui/*`）",
    en: "React 19 built on `@base-ui/react` (`render` prop, zero `@radix-ui/*`)",
  },
  "d.m1.p": {
    zh: "Base UI：现代 `render` 多态 · Radix：成熟 `asChild` 生态",
    en: "Base UI: modern `render` prop · Radix: mature `asChild` ecosystem",
  },
  "d.m1.s": {
    zh: "通过 Registry 兼容 Radix UI 与 Base UI",
    en: "Supports Radix UI and Base UI styles via Registry",
  },
  "d.m1.k": {
    zh: "不涉及（纯规则/提示词，无运行时原语）",
    en: "N/A (guides & prompts, no runtime primitives)",
  },
  "d.m1.w": {
    zh: "**Base UI**（新架构）/ **Radix**（存量）",
    en: "**Base UI** (modern) / **Radix** (legacy)",
  },
  "d.m2.d": {
    zh: "无品牌绑定自由度",
    en: "Brand-free freedom",
  },
  "d.m2.t": {
    zh: "低——刻意锁定纯净中性 90/9/1、`400/500/600` 字重与浮层玻璃",
    en: "Low — enforces Pure Neutral 90/9/1, `400/500/600` weights & overlay-only glass",
  },
  "d.m2.p": {
    zh: "最高——零内置样式，完全空白画布",
    en: "Highest — zero built-in styling",
  },
  "d.m2.s": {
    zh: "高——任意 Tailwind 样式定制",
    en: "High — arbitrary Tailwind theming",
  },
  "d.m2.k": {
    zh: "最高（`Oil UI` 派生独立美学；`Impeccable` 适配任意体系）",
    en: "Highest (`Oil UI` bespoke worlds; `Impeccable` adapts to any palette)",
  },
  "d.m2.w": {
    zh: "**Base UI / Radix / Oil UI**",
    en: "**Base UI / Radix / Oil UI**",
  },
  "d.m3.d": {
    zh: "社区生态与现成区块",
    en: "Ecosystem & blocks",
  },
  "d.m3.t": {
    zh: "成长中（`223` React 项、`116` UI 原语、`38` Vue UI SFC / `43` 项、`10` 区块）",
    en: "Growing (`223` React items, `116` UI primitives, `38` Vue UI SFCs / `43` items, `10` blocks)",
  },
  "d.m3.p": {
    zh: "Base UI 由 MUI 维护；Radix 存量社区庞大",
    en: "MUI-backed Base UI; large legacy Radix ecosystem",
  },
  "d.m3.s": {
    zh: "React 生态最大的第三方 Registry 与区块市场",
    en: "Largest third-party Registry & block marketplace in React",
  },
  "d.m3.k": {
    zh: "Oil UI `141` 示例；Impeccable `24` 条精修指令",
    en: "`141` Oil UI gallery examples; `24` Impeccable commands",
  },
  "d.m3.w": {
    zh: "**shadcn/ui**",
    en: "**shadcn/ui**",
  },
  "d.m4.d": {
    zh: "0→1 发散与通用精修",
    en: "0→1 art & arbitrary polish",
  },
  "d.m4.t": {
    zh: "单一冷静宪章；`tone.mjs compare` 做前后对拍与预设横评",
    en: "Single calm charter; `tone.mjs compare` compares presets & before/after",
  },
  "d.m4.s": {
    zh: "配色预设预览",
    en: "Theme preset preview",
  },
  "d.m4.k": {
    zh: "`Oil UI` 同屏 3 流派比稿 · `Impeccable` 任意代码库 `detect --sarif`",
    en: "`Oil UI` 3-way divergent art page · `Impeccable` `detect --sarif` on any app",
  },
  "d.m4.w": {
    zh: "**Oil UI / Impeccable**",
    en: "**Oil UI / Impeccable**",
  },
  "d.m5.d": {
    zh: "多框架与原生单真源",
    en: "Multi-stack & native parity",
  },
  "d.m5.t": {
    zh: "单一 TS Schema → React 19、Vue 3、Vanilla、Svelte 5、SwiftUI、Compose、WXSS",
    en: "One TS schema → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
  },
  "d.m5.p": {
    zh: "仅 React",
    en: "React only",
  },
  "d.m5.s": {
    zh: "React 优先（Vue/Svelte 为独立移植）",
    en: "React-first (separate community Vue/Svelte ports)",
  },
  "d.m5.k": {
    zh: "框架无关 Markdown 与 CLI",
    en: "Framework-agnostic Markdown & CLI",
  },
  "d.m6.d": {
    zh: "静态与真机验收门禁",
    en: "Static & real-browser QA",
  },
  "d.m6.t": {
    zh: "静态 / 视觉 / 动效三层门禁，零 Playwright CDP `tone.mjs` 与 `tone-inspector.js`",
    en: "Static / visual / motion audit gates, zero-Playwright CDP `tone.mjs` & `tone-inspector.js`",
  },
  "d.m6.k": {
    zh: "`Oil UI` CDP 截图盲审 · `Impeccable` 渲染页 `detect`",
    en: "`Oil UI` CDP `shoot.mjs` + blind review · `Impeccable` rendered `detect`",
  },
  "d.m6.w": {
    zh: "**Tone UI / Oil UI**（各擅其域）",
    en: "**Tone UI / Oil UI** (by scope)",
  },
  "d.m7.d": {
    zh: "AI 渐进披露与 GenUI",
    en: "AI retrieval & GenUI",
  },
  "d.m7.t": {
    zh: "L0–L3 渐进文档（`start.md`、`retrieval-map.json`）、三文件盲审、`tone.mjs handoff`、`@tone-ui/sdk` 与 `59` 组件 GenUI",
    en: "L0–L3 docs (`start.md`, `retrieval-map.json`), 3-file blind review, `tone.mjs handoff`, `@tone-ui/sdk`, `59`-comp `@tone-ui/json-render`",
  },
  "d.m7.p": {
    zh: "文档 / `llms.txt`",
    en: "Docs / `llms.txt`",
  },
  "d.m7.s": {
    zh: "`llms.txt` 与 MCP Registry",
    en: "`llms.txt` & MCP registry",
  },
  "d.m7.k": {
    zh: "按需加载参考文档与指令",
    en: "On-demand Markdown references & commands",
  },
  "d.c0.t": {
    zh: "长期演进的 SaaS 工作台、文档协作与 AI Studio",
    en: "Long-lived SaaS workbenches, docs, and AI Studios",
  },
  "d.c0.d": {
    zh: "用一份零漂移 TS Schema 贯通 React 19、Vue 3、Vanilla 与移动端，确保多页面长期冷静统一。",
    en: "Keep visual craft calm and consistent over months across React 19, Vue 3, Vanilla HTML, and native mobile from one zero-drift TS schema.",
  },
  "d.c1.t": {
    zh: "拒绝 AI 烂尾的全仓对齐与真机闭环验收",
    en: "AI-assisted builds and repo-wide migrations with hard QA",
  },
  "d.c1.d": {
    zh: "串联 `tone.mjs` 扫描、自动修复、零 Playwright CDP 视觉/动效校验与三文件盲审隔离，杜绝自评作弊。",
    en: "Pair `tone.mjs scan/fix/audit/verify` with 3-file blind review isolation (`review-dispatch` → `critic`) so coding agents cannot grade their own output.",
  },
  "d.c2.t": {
    zh: "同一设计语言直接输出生产级生成式 UI",
    en: "Constrained Generative UI in the same visual system",
  },
  "d.c2.d": {
    zh: "复用 `59` 个白名单真组件、高危审批、WebMCP 与 8 路 IM/邮件卡片编译，无需另建一套 GenUI 壳。",
    en: "Reuse `59` allowlisted real components, HITL approvals, WebMCP, and 8 IM/Email compilers without maintaining a second UI kit.",
  },
  "d.c3.t": {
    zh: "开箱即用的中英双语自托管排印",
    en: "Bilingual EN + CJK products out of the box",
  },
  "d.c3.d": {
    zh: "内置自托管 MiSans / HarmonyOS / OPPO 预设与 Inter / IBM Plex Mono，自带字距与等宽数字调校。",
    en: "Self-hosted MiSans VF / HarmonyOS Sans / OPPO Sans paired with Instrument Sans, Inter `opsz`, and calibrated CJK tracking.",
  },
  "d.a0.t": {
    zh: "每页都要换一种艺术流派的营销落地页或创意展",
    en: "One-off marketing campaigns needing distinct art styles",
  },
  "d.a0.d": {
    zh: "Tone UI 刻意禁用重装饰与卡片毛玻璃；需要多流派发散或 3 方向比稿，请选 **Oil UI** 或自由 Tailwind。",
    en: "Tone UI locks pure-neutral `90/9/1` and bans decorative card glass. Use **Oil UI** or freeform Tailwind for divergent aesthetics.",
  },
  "d.a1.t": {
    zh: "已有成熟品牌体系，只需要无样式交互原语",
    en: "Existing proprietary brand needing only unstyled primitives",
  },
  "d.a1.d": {
    zh: "直接安装 `@base-ui/react`（或沿用 `@radix-ui/*`），不必引入 Tone UI 的纯净中性 Token 约束。",
    en: "Install `@base-ui/react` (or keep `@radix-ui/*`) directly instead of fighting Tone UI's token charter.",
  },
  "d.a2.t": {
    zh: "首要诉求是海量第三方社区区块与模板生态",
    en: "Maximum marketplace of community marketing templates",
  },
  "d.a2.d": {
    zh: "**shadcn/ui** 拥有 React 生态最庞大的第三方区块与完全自由的主题定制心智。",
    en: "**shadcn/ui** has the widest ecosystem of drop-in community blocks and unrestricted Tailwind theming.",
  },
  "d.a3.t": {
    zh: "不换设计系统的老项目精修或通用 SARIF CI 拦截",
    en: "Polishing a legacy non-Tone app with SARIF CI gates",
  },
  "d.a3.d": {
    zh: "Tone UI 静态规则绑定 `--tone-*` 语义契约；面向任意既有样式体系做精修与 SARIF 输出，请选 **Impeccable**。",
    en: "Tone UI's static rules check `--tone-*` compliance. For style-agnostic commands or SARIF output on arbitrary codebases, pick **Impeccable**.",
  },
  "g.l0.r": {
    zh: "位置参数 DSL 运行时",
    en: "Positional DSL + runtime",
  },
  "g.l0.p": {
    zh: "Thesys 开源的位置参数 DSL（`OpenUI Lang`），省约 20–35% 原始输出 Token；Tone UI 内置 4 层零强依赖兼容桥。",
    en: "Positional-argument `OpenUI Lang` by Thesys cuts ~20–35% raw output tokens. Tone UI ships 4-layer zero-hard-dep OpenUI bridges.",
  },
  "g.l1.r": {
    zh: "跨信任多 Agent 协议",
    en: "Cross-trust wire protocol",
  },
  "g.l1.p": {
    zh: "面向跨信任边界多 Agent 的声明式线协议规范，不含生产级视觉体系；Tone UI 原生导出目录并双向适配。",
    en: "Declarative multi-agent JSONL envelope (`createSurface`, `updateComponents`, `userAction`) for untrusted remote agents. Tone UI speaks A2UI bidirectionally.",
  },
  "g.l2.r": {
    zh: "Agent 事件传输层",
    en: "Event transport layer",
  },
  "g.l2.p": {
    zh: "与 UI 载荷正交的 SSE 事件传输标准，广泛覆盖 LangGraph / Mastra / CrewAI / ADK；Tone UI 零依赖直连消费。",
    en: "Payload-agnostic SSE event bus (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) across LangGraph, Mastra, CrewAI & ADK. Orthogonal to renderers.",
  },
  "g.l3.r": {
    zh: "极简无样式渲染壳",
    en: "Minimal JSON renderer",
  },
  "g.l3.p": {
    zh: "JSON 渲染赛道 npm 下载量最大的轻量渲染壳，共享 Flat Map + JSONL 模型，但刻意不自带设计系统与组件。",
    en: "Design-system-agnostic Flat Element Map + RFC 6902 JSONL renderer with the largest npm footprint in JSON rendering. Bring your own UI kit.",
  },
  "g.l4.r": {
    zh: "品牌 GenUI + 协议枢纽",
    en: "Brand GenUI + protocol hub",
  },
  "g.l4.p": {
    zh: "`@tone-ui/json-render` 将 `59` 个真实品牌组件与防覆写、流式自愈、WebMCP、离线 DevTools、多协议桥及 `8` 路 IM/邮件编译合一。",
    en: "`@tone-ui/json-render` pairs `59` real Brand House components with `dirtyPaths`, repair streams, WebMCP, offline DevTools, OpenUI/A2UI/AG-UI bridges & `8` IM/Email compilers.",
  },
  "g.m0.d": {
    zh: "架构分层",
    en: "Architectural layer",
  },
  "g.m0.t": {
    zh: "品牌设计系统 + GenUI 运行时 + 协议/渠道枢纽",
    en: "Brand House UI + GenUI runtime + protocol/channel hub",
  },
  "g.m0.o": {
    zh: "位置参数 DSL + React/Vue 运行时",
    en: "Positional DSL + React/Vue runtime",
  },
  "g.m0.v": {
    zh: "组件自备的 JSON 流式渲染壳",
    en: "BYO-component JSON spec renderer",
  },
  "g.m0.a": {
    zh: "跨信任多 Agent 线协议规范",
    en: "Cross-trust multi-agent wire spec",
  },
  "g.m0.u": {
    zh: "Agent 到前端 SSE 传输总线",
    en: "Agent-to-UI SSE transport bus",
  },
  "g.m0.w": {
    zh: "正交分层",
    en: "Orthogonal layers",
  },
  "g.m1.d": {
    zh: "线格式与受限解码",
    en: "Wire format & decoding",
  },
  "g.m1.t": {
    zh: "Flat Map + RFC 6902 JSONL + 原生 JSON Schema + 紧凑 TS Prompt",
    en: "Flat Map + RFC 6902 JSONL + Zod JSON Schema + compact TS prompt",
  },
  "g.m1.o": {
    zh: "定制位置参数 DSL（`OpenUI Lang`）",
    en: "Custom positional DSL (`OpenUI Lang`)",
  },
  "g.m1.v": {
    zh: "Flat Map + RFC 6902 JSONL + Zod Schema",
    en: "Flat Map + RFC 6902 JSONL + Zod Schema",
  },
  "g.m1.a": {
    zh: "A2UI v1.0 信封 JSONL + Draft 2020-12",
    en: "A2UI v1.0 JSONL + Draft 2020-12 Schema",
  },
  "g.m1.u": {
    zh: "强类型 SSE 帧（承载任意载荷）",
    en: "Typed SSE events (carries any payload)",
  },
  "g.m1.w": {
    zh: "**Tone / Vercel / A2UI**（原生受限解码）",
    en: "**Tone / Vercel / A2UI** (JSON Schema)",
  },
  "g.m2.d": {
    zh: "原始输出 Token",
    en: "Raw output tokens",
  },
  "g.m2.t": {
    zh: "紧凑输入省 ~68%；输出为标准紧凑 JSONL",
    en: "Compact TS prompt (-68% input); standard minified JSONL output",
  },
  "g.m2.o": {
    zh: "省略重复键名——纯输出仍省约 20–35%",
    en: "Omits repeated keys — ~20–35% fewer output tokens",
  },
  "g.m2.v": {
    zh: "标准紧凑 JSONL 补丁",
    en: "Standard minified JSONL patches",
  },
  "g.m2.a": {
    zh: "结构化信封 JSONL（略偏冗长）",
    en: "Structured JSONL envelope (explicit keys)",
  },
  "g.m2.u": {
    zh: "仅 SSE 事件帧开销",
    en: "SSE event framing overhead only",
  },
  "g.m2.w": {
    zh: "**OpenUI**（输出省 20–35%）",
    en: "**OpenUI** (-20–35% output)",
  },
  "g.m3.d": {
    zh: "生态采用度",
    en: "Ecosystem adoption",
  },
  "g.m3.t": {
    zh: "较新 `{TONE_UI_DISPLAY_VERSION}` 纯静态模块化 Registry",
    en: "Newer `{TONE_UI_DISPLAY_VERSION}` modular static shadcn Registry",
  },
  "g.m3.o": {
    zh: "开源增长快 + Thesys 生态",
    en: "Fast-growing OSS + Thesys tooling",
  },
  "g.m3.v": {
    zh: "JSON 渲染赛道最大 npm 下载量",
    en: "Largest npm footprint in JSON rendering",
  },
  "g.m3.a": {
    zh: "Google A2A / ADK 标准工作组",
    en: "Google A2A / ADK working group",
  },
  "g.m3.u": {
    zh: "Agent 框架侧采用最广",
    en: "Widest agent-framework adoption",
  },
  "g.m3.w": {
    zh: "**Vercel**（渲染）· **AG-UI**（传输）",
    en: "**Vercel** (render) · **AG-UI** (transport)",
  },
  "g.m4.d": {
    zh: "内置设计系统与组件",
    en: "Built-in UI system",
  },
  "g.m4.t": {
    zh: "`59` React 19 + `38` Vue UI SFC + 纯净中性 AA 变量",
    en: "`59` React 19 + `38` Vue UI SFCs + Pure Neutral AA tokens",
  },
  "g.m4.o": {
    zh: "默认 `openui-ui` 或自备组件",
    en: "Preset `openui-ui` kit or BYO components",
  },
  "g.m4.v": {
    zh: "无内置（自备设计系统）",
    en: "None built-in (BYO design system)",
  },
  "g.m4.a": {
    zh: "仅参考组件",
    en: "Reference widgets only",
  },
  "g.m4.u": {
    zh: "无（纯传输层）",
    en: "None (transport only)",
  },
  "g.m5.d": {
    zh: "流式防闪烁与安全",
    en: "Streaming & safety",
  },
  "g.m5.t": {
    zh: "`lastValidChildren`、`dirtyPaths`、流式自愈、URL/ReDoS 拦截与高危审批",
    en: "`lastValidChildren`, `dirtyPaths`, repair stream, URL/ReDoS guard, fail-closed `destructive` HITL",
  },
  "g.m5.o": {
    zh: "增量解析 + `pristine` 表单保护",
    en: "Incremental parser + `pristine` form state",
  },
  "g.m5.v": {
    zh: "增量 JSONL + Zod 校验",
    en: "Incremental JSONL + Zod validation",
  },
  "g.m5.a": {
    zh: "跨信任白名单 + 多 Surface 隔离",
    en: "Cross-trust allowlist + isolated surfaces",
  },
  "g.m5.u": {
    zh: "稳定 SSE 帧 + `STATE_DELTA` 同步",
    en: "Resilient SSE + RFC 6902 `STATE_DELTA`",
  },
  "g.m5.w": {
    zh: "**Tone UI**（端到端护栏）· **A2UI**（协议）",
    en: "**Tone UI** (runtime) · **A2UI** (spec)",
  },
  "g.m6.d": {
    zh: "跨协议与离线 DevTools",
    en: "Interop & DevTools",
  },
  "g.m6.t": {
    zh: "OpenUI 4 层 + AG-UI + A2UI + WebMCP + 100% 离线零遥测 DevTools",
    en: "OpenUI 4-layer + AG-UI + A2UI + WebMCP + 100% offline zero-telemetry DevTools",
  },
  "g.m6.o": {
    zh: "OpenUI Lang + 在线 Playground / AG-UI",
    en: "OpenUI Lang + hosted playground / AG-UI",
  },
  "g.m6.v": {
    zh: "AI SDK 集成；无内置离线面板",
    en: "AI SDK integration; no bundled inspector",
  },
  "g.m6.a": {
    zh: "A2A / ADK / AG-UI 互操作；零遥测",
    en: "A2A / ADK / AG-UI interop; zero telemetry",
  },
  "g.m6.u": {
    zh: "通用传输总线 + 可选 CopilotKit Cloud",
    en: "Universal transport + optional CopilotKit Cloud",
  },
  "g.m6.w": {
    zh: "**Tone UI**（离线枢纽）· **AG-UI**（总线）",
    en: "**Tone UI** (offline hub) · **AG-UI** (bus)",
  },
  "g.m7.d": {
    zh: "全渠道与原生移动端",
    en: "IM / Email & native",
  },
  "g.m7.t": {
    zh: "`8` 路 IM/邮件卡片编译 + 三端 `59` 原生组件包",
    en: "`8` IM/Email compilers (Feishu, Slack, Email…) + `59`-comp SwiftUI / Compose / WXSS",
  },
  "g.m7.o": {
    zh: "Web React 与 Vue",
    en: "Web React & Vue",
  },
  "g.m7.v": {
    zh: "Web React 与自定义渲染",
    en: "Web React & custom renderers",
  },
  "g.m7.a": {
    zh: "Web / Angular / Flutter 参考",
    en: "Web, Angular & Flutter reference",
  },
  "g.m7.u": {
    zh: "多语言传输 SDK（无 UI）",
    en: "Multi-lang transport SDKs (no UI)",
  },
  "g.c0.t": {
    zh: "需要开箱即用的品牌级生成式 UI",
    en: "Production AI workspaces needing a brand-grade generative UI",
  },
  "g.c0.d": {
    zh: "图表、KPI、表单、Diff 与审批卡片共享同一份零漂移 Token 真源，自带明暗双模 AA 对比度与 `dirtyPaths` 防覆写。",
    en: "Zero visual drift across charts, KPIs, forms, diffs, and approvals with WCAG AA Light/Dark contrast and `dirtyPaths` input safety.",
  },
  "g.c1.t": {
    zh: "政企内网、零遥测与强安全审计场景",
    en: "Air-gapped, privacy-strict, or enterprise-audited GenUI",
  },
  "g.c1.d": {
    zh: "100% 离线 `ToneGenUIDevtools`（零 CDN、零 `postinstall`、零遥测）、URL/ReDoS 硬拦截与 `destructive` 人工审批闸门。",
    en: "100% offline `ToneGenUIDevtools` (zero CDN, zero `postinstall`, zero telemetry), prototype/URL/ReDoS hardening, and fail-closed `destructive` HITL.",
  },
  "g.c2.t": {
    zh: "一份 Spec 同步触达 Web、8 大 IM/邮件与三端原生",
    en: "One declarative spec across Web, 8 IM/Email channels & native",
  },
  "g.c2.d": {
    zh: "同一份 `ToneSpec` 编译飞书、钉钉、企微、Slack、Discord、Teams、Telegram、Email 原地更新卡片及三端 59 原生组件。",
    en: "Compile `ToneSpec` to Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email, plus SwiftUI, Jetpack Compose & Mini Program.",
  },
  "g.c3.t": {
    zh: "不押宝单一协议，模块化源码归属项目",
    en: "Multi-protocol interop with source ownership & zero lock-in",
  },
  "g.c3.d": {
    zh: "按需安装静态源码切片（`core` / `openui` / `protocols` / `channels` / `devtools`），零闭源网关绑定。",
    en: "Install only the static registry slices you need (`core`, `openui`, `protocols`, `channels`, `devtools`) to bridge OpenUI, AG-UI & A2UI.",
  },
  "g.a0.t": {
    zh: "极限压缩模型输出 Token 是第一优先级",
    en: "Raw output token count is your #1 constraint",
  },
  "g.a0.d": {
    zh: "**OpenUI** 位置参数 DSL 仍比 JSONL 省约 20–35% 输出 Token；可直接选 OpenUI（或用 `createToneOpenUILibrary` 挂入 Tone 组件）。",
    en: "**OpenUI**'s positional DSL cuts ~20–35% output tokens vs. JSONL. Run OpenUI directly (or inject Tone's 59 components via `createToneOpenUILibrary`).",
  },
  "g.a1.t": {
    zh: "已有成熟非 Tone 设计系统，只需极简渲染壳",
    en: "Mature non-Tone design system needing a bare JSON shell",
  },
  "g.a1.d": {
    zh: "直接选用 **Vercel json-render** 对接自有组件库，不必引入 Tone UI 的视觉与规范约束。",
    en: "Pick **Vercel json-render** directly to bring your own component kit without adopting Tone UI's pure-neutral visual contract.",
  },
  "g.a2.t": {
    zh: "只需 Agent 后端到前端的通用事件传输通道",
    en: "Only need an Agent-to-UI event transport bus",
  },
  "g.a2.d": {
    zh: "直接使用 **AG-UI** 承载 LangGraph / Mastra / CrewAI / ADK 事件流；需要受约束组件渲染时再叠加 Tone UI。",
    en: "Adopt **AG-UI** directly for LangGraph, Mastra, CrewAI, or ADK streams; add Tone UI only if you also want constrained rendering.",
  },
  "g.a3.t": {
    zh: "跨组织、互不信任多 Agent 宿主的中立线协议",
    en: "Neutral cross-organization wire spec for untrusted agents",
  },
  "g.a3.d": {
    zh: "外部边界以 **Google A2UI v1.0** 为准，宿主端如需 Tone 视觉渲染再接入 `createToneA2UIAdapter`。",
    en: "Standardize external boundaries on **Google A2UI v1.0** (optionally pairing Tone UI's `createToneA2UIAdapter` on the host side).",
  },
} as const satisfies Record<string, KeyedCopyPair>;

export type ComparisonsCopyId = keyof typeof COMPARISONS_BASE_COPY;

export interface ComparisonLayerRow {
  readonly id: string;
  readonly name: string;
  readonly license: string;
  readonly layerId: ComparisonsCopyId;
  readonly positioningId: ComparisonsCopyId;
  readonly highlight?: boolean;
}

export interface DesignSystemMatrixRow {
  readonly key: string;
  readonly dimensionId: ComparisonsCopyId;
  readonly toneId: ComparisonsCopyId;
  readonly primitivesId: ComparisonsCopyId;
  readonly shadcnId: ComparisonsCopyId;
  readonly skillsId: ComparisonsCopyId;
  readonly strongerId: ComparisonsCopyId;
}

export interface GenuiMatrixRow {
  readonly key: string;
  readonly dimensionId: ComparisonsCopyId;
  readonly toneId: ComparisonsCopyId;
  readonly openUiId: ComparisonsCopyId;
  readonly vercelId: ComparisonsCopyId;
  readonly a2uiId: ComparisonsCopyId;
  readonly agUiId: ComparisonsCopyId;
  readonly strongerId: ComparisonsCopyId;
}

export interface ComparisonBoundaryPoint {
  readonly key: string;
  readonly titleId: ComparisonsCopyId;
  readonly detailId: ComparisonsCopyId;
}

export const DESIGN_SYSTEM_LAYERS: readonly ComparisonLayerRow[] = [
  { id: "base-ui", name: "Base UI", license: "MIT", layerId: "d.l0.r", positioningId: "d.l0.p" },
  { id: "radix-ui", name: "Radix UI", license: "MIT", layerId: "d.l1.r", positioningId: "d.l1.p" },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    license: "MIT",
    layerId: "d.l2.r",
    positioningId: "d.l2.p",
  },
  {
    id: "ai-ui-skills",
    name: "AI UI Skills",
    license: "MIT / Pro · Apache-2.0",
    layerId: "d.l3.r",
    positioningId: "d.l3.p",
  },
  {
    id: "tone-ui",
    name: `Tone UI (${TONE_UI_DISPLAY_VERSION})`,
    license: "MIT",
    layerId: "d.l4.r",
    positioningId: "d.l4.p",
    highlight: true,
  },
];

export const DESIGN_SYSTEM_MATRIX: readonly DesignSystemMatrixRow[] = [
  {
    key: "ds-m-0",
    dimensionId: "d.m0.d",
    toneId: "d.m0.t",
    primitivesId: "d.m0.p",
    shadcnId: "d.m0.s",
    skillsId: "d.m0.k",
    strongerId: "d.m0.w",
  },
  {
    key: "ds-m-1",
    dimensionId: "d.m1.d",
    toneId: "d.m1.t",
    primitivesId: "d.m1.p",
    shadcnId: "d.m1.s",
    skillsId: "d.m1.k",
    strongerId: "d.m1.w",
  },
  {
    key: "ds-m-2",
    dimensionId: "d.m2.d",
    toneId: "d.m2.t",
    primitivesId: "d.m2.p",
    shadcnId: "d.m2.s",
    skillsId: "d.m2.k",
    strongerId: "d.m2.w",
  },
  {
    key: "ds-m-3",
    dimensionId: "d.m3.d",
    toneId: "d.m3.t",
    primitivesId: "d.m3.p",
    shadcnId: "d.m3.s",
    skillsId: "d.m3.k",
    strongerId: "d.m3.w",
  },
  {
    key: "ds-m-4",
    dimensionId: "d.m4.d",
    toneId: "d.m4.t",
    primitivesId: "s.none",
    shadcnId: "d.m4.s",
    skillsId: "d.m4.k",
    strongerId: "d.m4.w",
  },
  {
    key: "ds-m-5",
    dimensionId: "d.m5.d",
    toneId: "d.m5.t",
    primitivesId: "d.m5.p",
    shadcnId: "d.m5.s",
    skillsId: "d.m5.k",
    strongerId: "s.tone",
  },
  {
    key: "ds-m-6",
    dimensionId: "d.m6.d",
    toneId: "d.m6.t",
    primitivesId: "s.noneBuiltIn",
    shadcnId: "s.noneBuiltIn",
    skillsId: "d.m6.k",
    strongerId: "d.m6.w",
  },
  {
    key: "ds-m-7",
    dimensionId: "d.m7.d",
    toneId: "d.m7.t",
    primitivesId: "d.m7.p",
    shadcnId: "d.m7.s",
    skillsId: "d.m7.k",
    strongerId: "s.tone",
  },
];

export const DESIGN_SYSTEM_CHOOSE: readonly ComparisonBoundaryPoint[] = [
  {
    key: "d.c-0",
    titleId: "d.c0.t",
    detailId: "d.c0.d",
  },
  {
    key: "d.c-1",
    titleId: "d.c1.t",
    detailId: "d.c1.d",
  },
  {
    key: "d.c-2",
    titleId: "d.c2.t",
    detailId: "d.c2.d",
  },
  {
    key: "d.c-3",
    titleId: "d.c3.t",
    detailId: "d.c3.d",
  },
];

export const DESIGN_SYSTEM_AVOID: readonly ComparisonBoundaryPoint[] = [
  {
    key: "d.a-0",
    titleId: "d.a0.t",
    detailId: "d.a0.d",
  },
  {
    key: "d.a-1",
    titleId: "d.a1.t",
    detailId: "d.a1.d",
  },
  {
    key: "d.a-2",
    titleId: "d.a2.t",
    detailId: "d.a2.d",
  },
  {
    key: "d.a-3",
    titleId: "d.a3.t",
    detailId: "d.a3.d",
  },
];

export const GENUI_LAYERS: readonly ComparisonLayerRow[] = [
  { id: "openui", name: "OpenUI", license: "MIT", layerId: "g.l0.r", positioningId: "g.l0.p" },
  {
    id: "google-a2ui",
    name: "Google A2UI (v1.0)",
    license: "Apache-2.0",
    layerId: "g.l1.r",
    positioningId: "g.l1.p",
  },
  {
    id: "ag-ui",
    name: "AG-UI / CopilotKit",
    license: "MIT",
    layerId: "g.l2.r",
    positioningId: "g.l2.p",
  },
  {
    id: "vercel-json-render",
    name: "Vercel json-render",
    license: "Apache-2.0",
    layerId: "g.l3.r",
    positioningId: "g.l3.p",
  },
  {
    id: "tone-json-render",
    name: `Tone UI (${TONE_UI_DISPLAY_VERSION})`,
    license: "MIT",
    layerId: "g.l4.r",
    positioningId: "g.l4.p",
    highlight: true,
  },
];

export const GENUI_MATRIX: readonly GenuiMatrixRow[] = [
  {
    key: "g-m-0",
    dimensionId: "g.m0.d",
    toneId: "g.m0.t",
    openUiId: "g.m0.o",
    vercelId: "g.m0.v",
    a2uiId: "g.m0.a",
    agUiId: "g.m0.u",
    strongerId: "g.m0.w",
  },
  {
    key: "g-m-1",
    dimensionId: "g.m1.d",
    toneId: "g.m1.t",
    openUiId: "g.m1.o",
    vercelId: "g.m1.v",
    a2uiId: "g.m1.a",
    agUiId: "g.m1.u",
    strongerId: "g.m1.w",
  },
  {
    key: "g-m-2",
    dimensionId: "g.m2.d",
    toneId: "g.m2.t",
    openUiId: "g.m2.o",
    vercelId: "g.m2.v",
    a2uiId: "g.m2.a",
    agUiId: "g.m2.u",
    strongerId: "g.m2.w",
  },
  {
    key: "g-m-3",
    dimensionId: "g.m3.d",
    toneId: "g.m3.t",
    openUiId: "g.m3.o",
    vercelId: "g.m3.v",
    a2uiId: "g.m3.a",
    agUiId: "g.m3.u",
    strongerId: "g.m3.w",
  },
  {
    key: "g-m-4",
    dimensionId: "g.m4.d",
    toneId: "g.m4.t",
    openUiId: "g.m4.o",
    vercelId: "g.m4.v",
    a2uiId: "g.m4.a",
    agUiId: "g.m4.u",
    strongerId: "s.tone",
  },
  {
    key: "g-m-5",
    dimensionId: "g.m5.d",
    toneId: "g.m5.t",
    openUiId: "g.m5.o",
    vercelId: "g.m5.v",
    a2uiId: "g.m5.a",
    agUiId: "g.m5.u",
    strongerId: "g.m5.w",
  },
  {
    key: "g-m-6",
    dimensionId: "g.m6.d",
    toneId: "g.m6.t",
    openUiId: "g.m6.o",
    vercelId: "g.m6.v",
    a2uiId: "g.m6.a",
    agUiId: "g.m6.u",
    strongerId: "g.m6.w",
  },
  {
    key: "g-m-7",
    dimensionId: "g.m7.d",
    toneId: "g.m7.t",
    openUiId: "g.m7.o",
    vercelId: "g.m7.v",
    a2uiId: "g.m7.a",
    agUiId: "g.m7.u",
    strongerId: "s.tone",
  },
];

export const GENUI_CHOOSE: readonly ComparisonBoundaryPoint[] = [
  {
    key: "g.c-0",
    titleId: "g.c0.t",
    detailId: "g.c0.d",
  },
  {
    key: "g.c-1",
    titleId: "g.c1.t",
    detailId: "g.c1.d",
  },
  {
    key: "g.c-2",
    titleId: "g.c2.t",
    detailId: "g.c2.d",
  },
  {
    key: "g.c-3",
    titleId: "g.c3.t",
    detailId: "g.c3.d",
  },
];

export const GENUI_AVOID: readonly ComparisonBoundaryPoint[] = [
  {
    key: "g.a-0",
    titleId: "g.a0.t",
    detailId: "g.a0.d",
  },
  {
    key: "g.a-1",
    titleId: "g.a1.t",
    detailId: "g.a1.d",
  },
  {
    key: "g.a-2",
    titleId: "g.a2.t",
    detailId: "g.a2.d",
  },
  {
    key: "g.a-3",
    titleId: "g.a3.t",
    detailId: "g.a3.d",
  },
];
