import { Link } from "@tanstack/react-router";
import { TONE_TOTAL_AUDIT_RULE_COUNT, TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import * as React from "react";
import { column } from "@/components/site/frame";
import { type CopyVars, useLocaleCopy } from "@/lib/i18n";
import { getLocalizedComparisonsGenuiRoute, getLocalizedComparisonsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/** Keeps short package names like `@radix-ui/*` unbroken inside mobile comparison copy. */
function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith("`") ? (
          <code
            key={idx}
            className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)] px-1 py-px font-mono text-[length:max(12px,0.9em)] whitespace-nowrap text-[var(--tone-ink)]"
          >
            {part.slice(1, -1)}
          </code>
        ) : part.startsWith("**") ? (
          <strong key={idx} className="font-medium text-[var(--tone-ink)]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
}

export type ComparisonTrack = "design-system" | "genui";

const VERIFIED_DATE = "2026-12-16";
const GITHUB_DESIGN_SYSTEM_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md";
const GITHUB_GENUI_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md";

interface LocalizedPair {
  readonly en: string;
  readonly zh: string;
}

interface LayerRow {
  readonly id: string;
  readonly name: string;
  readonly license: string;
  readonly layer: LocalizedPair;
  readonly positioning: LocalizedPair;
  readonly highlight?: boolean;
}

interface DesignSystemMatrixRow {
  readonly dimension: LocalizedPair;
  readonly tone: LocalizedPair;
  readonly primitives: LocalizedPair;
  readonly shadcn: LocalizedPair;
  readonly skills: LocalizedPair;
  readonly stronger: LocalizedPair;
}

interface GenuiMatrixRow {
  readonly dimension: LocalizedPair;
  readonly tone: LocalizedPair;
  readonly openUi: LocalizedPair;
  readonly vercel: LocalizedPair;
  readonly a2ui: LocalizedPair;
  readonly agUi: LocalizedPair;
  readonly stronger: LocalizedPair;
}

interface BoundaryPoint {
  readonly title: LocalizedPair;
  readonly detail: LocalizedPair;
}

interface OfficialLink {
  readonly label: string;
  readonly href: string;
}

const DESIGN_SYSTEM_LAYERS: readonly LayerRow[] = [
  {
    id: "base-ui",
    name: "Base UI",
    license: "MIT",
    layer: { en: "Headless primitives", zh: "无样式交互原语" },
    positioning: {
      en: "Unstyled, accessible React 19 primitives (`@base-ui/react`, `render` prop) by MUI. Tone UI's React 19 tier builds directly on it.",
      zh: "MUI 团队维护的无样式 React 19 无障碍原语（`@base-ui/react`，`render` 多态）；Tone UI React 19 层直接基于此构建。",
    },
  },
  {
    id: "radix-ui",
    name: "Radix UI",
    license: "MIT",
    layer: { en: "Headless primitives", zh: "传统无样式原语" },
    positioning: {
      en: "Established unstyled React primitives (`@radix-ui/*`, `asChild` slot pattern) with wide legacy adoption. Tone UI has zero `@radix-ui/*` dependencies.",
      zh: "社区存量广泛的传统无样式 React 原语（`@radix-ui/*`，`asChild` 槽位模式）；Tone UI 零 `@radix-ui/*` 依赖。",
    },
  },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    license: "MIT",
    layer: { en: "Registry & blocks", zh: "源码拷贝与 Registry" },
    positioning: {
      en: "Largest copy-paste React component ecosystem and open Registry protocol (supports Radix & Base UI). Tone UI distributes via shadcn v3 / shadcn-vue.",
      zh: "React 生态最大的源码拷贝组件与开放 Registry 协议（兼容 Radix / Base UI）；Tone UI 直接复用其分发协议。",
    },
  },
  {
    id: "ai-ui-skills",
    name: "AI UI Skills",
    license: "MIT / Pro · Apache-2.0",
    layer: { en: "Art-direction & polish", zh: "发散与精修 Skill" },
    positioning: {
      en: "`Oil UI` explores 0→1 divergent art directions (3-way compare); `Impeccable` runs 24 style-agnostic polish commands + CI SARIF. Complementary to a fixed brand system.",
      zh: "`Oil UI` 专注 0→1 多流派创意发散与比稿；`Impeccable` 提供 24 条不限风格精修指令与 CI SARIF，与固定品牌系统互补。",
    },
  },
  {
    id: "tone-ui",
    name: `Tone UI (${TONE_UI_DISPLAY_VERSION})`,
    license: "MIT",
    layer: { en: "Brand system + AI Skill", zh: "品牌系统 + AI Skill" },
    positioning: {
      en: "Single-charter pure-static Brand House (Pure Architectural Neutral #ffffff/#0a0a0b, OKLCH, Apple G²) compiled from one TS schema to React 19, Vue 3, Vanilla, 6 native bridges, GenUI & offline auditor.",
      zh: "单一品牌宪章的纯静态设计系统（纯净中性 #ffffff/#0a0a0b、OKLCH、Apple G²），单一 TS Schema 编译多框架/6 原生端，并自带 GenUI 与离线门禁。",
    },
    highlight: true,
  },
];

const DESIGN_SYSTEM_MATRIX: readonly DesignSystemMatrixRow[] = [
  {
    dimension: { en: "Architectural role", zh: "架构定位" },
    tone: {
      en: "Complete Brand House + multi-stack UI + AI skill & auditor",
      zh: "完整品牌设计系统 + 多栈组件 + AI Skill 与门禁",
    },
    primitives: {
      en: "Unstyled accessible React behavior primitives only",
      zh: "仅无样式无障碍 React 交互原语",
    },
    shadcn: {
      en: "Copy-paste Tailwind components + Registry protocol",
      zh: "Tailwind 源码拷贝集合 + Registry 协议",
    },
    skills: {
      en: "Framework-agnostic art-direction (`Oil UI`) & polish (`Impeccable`)",
      zh: "框架无关视觉发散（`Oil UI`）与精修（`Impeccable`）",
    },
    stronger: { en: "Different layers", zh: "不同层级" },
  },
  {
    dimension: { en: "Primitives & React 19", zh: "底层原语与 React 19" },
    tone: {
      en: "React 19 built on `@base-ui/react` (`render` prop, zero `@radix-ui/*`)",
      zh: "基于 `@base-ui/react`（`render` 多态，零 `@radix-ui/*`）",
    },
    primitives: {
      en: "Base UI: modern `render` prop · Radix: mature `asChild` ecosystem",
      zh: "Base UI：现代 `render` 多态 · Radix：成熟 `asChild` 生态",
    },
    shadcn: {
      en: "Supports Radix UI and Base UI styles via Registry",
      zh: "通过 Registry 兼容 Radix UI 与 Base UI",
    },
    skills: {
      en: "N/A (guides & prompts, no runtime primitives)",
      zh: "不涉及（纯规则/提示词，无运行时原语）",
    },
    stronger: {
      en: "**Base UI** (modern) / **Radix** (legacy)",
      zh: "**Base UI**（新架构）/ **Radix**（存量）",
    },
  },
  {
    dimension: { en: "Brand-free freedom", zh: "无品牌绑定自由度" },
    tone: {
      en: "Low — enforces Pure Neutral 90/9/1, `400/500/600` weights & overlay-only glass",
      zh: "低——刻意锁定纯净中性 90/9/1、`400/500/600` 字重与浮层玻璃",
    },
    primitives: {
      en: "Highest — zero built-in styling",
      zh: "最高——零内置样式，完全空白画布",
    },
    shadcn: {
      en: "High — arbitrary Tailwind theming",
      zh: "高——任意 Tailwind 样式定制",
    },
    skills: {
      en: "Highest (`Oil UI` bespoke worlds; `Impeccable` adapts to any palette)",
      zh: "最高（`Oil UI` 派生独立美学；`Impeccable` 适配任意体系）",
    },
    stronger: { en: "**Base UI / Radix / Oil UI**", zh: "**Base UI / Radix / Oil UI**" },
  },
  {
    dimension: { en: "Ecosystem & blocks", zh: "社区生态与现成区块" },
    tone: {
      en: "Growing (`223` React items, `116` UI primitives, `38` Vue UI SFCs / `43` items, `10` blocks)",
      zh: "成长中（`223` React 项、`116` UI 原语、`38` Vue UI SFC / `43` 项、`10` 区块）",
    },
    primitives: {
      en: "MUI-backed Base UI; large legacy Radix ecosystem",
      zh: "Base UI 由 MUI 维护；Radix 存量社区庞大",
    },
    shadcn: {
      en: "Largest third-party Registry & block marketplace in React",
      zh: "React 生态最大的第三方 Registry 与区块市场",
    },
    skills: {
      en: "`141` Oil UI gallery examples; `24` Impeccable commands",
      zh: "Oil UI `141` 示例；Impeccable `24` 条精修指令",
    },
    stronger: { en: "**shadcn/ui**", zh: "**shadcn/ui**" },
  },
  {
    dimension: { en: "0→1 art & arbitrary polish", zh: "0→1 发散与通用精修" },
    tone: {
      en: "Single calm charter; `tone.mjs compare` compares presets & before/after",
      zh: "单一冷静宪章；`tone.mjs compare` 做前后对拍与预设横评",
    },
    primitives: { en: "None", zh: "无" },
    shadcn: { en: "Theme preset preview", zh: "配色预设预览" },
    skills: {
      en: "`Oil UI` 3-way divergent art page · `Impeccable` `detect --sarif` on any app",
      zh: "`Oil UI` 同屏 3 流派比稿 · `Impeccable` 任意代码库 `detect --sarif`",
    },
    stronger: { en: "**Oil UI / Impeccable**", zh: "**Oil UI / Impeccable**" },
  },
  {
    dimension: { en: "Multi-stack & native parity", zh: "多框架与原生单真源" },
    tone: {
      en: "One TS schema → React 19, Vue 3, Vanilla, Svelte 5, SwiftUI, Compose, WXSS",
      zh: "单一 TS Schema → React 19、Vue 3、Vanilla、Svelte 5、SwiftUI、Compose、WXSS",
    },
    primitives: { en: "React only", zh: "仅 React" },
    shadcn: {
      en: "React-first (separate community Vue/Svelte ports)",
      zh: "React 优先（Vue/Svelte 为独立移植）",
    },
    skills: { en: "Framework-agnostic Markdown & CLI", zh: "框架无关 Markdown 与 CLI" },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
  {
    dimension: { en: "Static & real-browser QA", zh: "静态与真机验收门禁" },
    tone: {
      en: "`{TONE_TOTAL_AUDIT_RULE_COUNT}` rules (`24` static + `16` visual + `12` motion), zero-Playwright CDP `tone.mjs` & `tone-inspector.js`",
      zh: "`{TONE_TOTAL_AUDIT_RULE_COUNT}` 条三层门禁（`24` 静 + `16` 视 + `12` 动），零 Playwright CDP 与探针",
    },
    primitives: { en: "None built-in", zh: "无内置" },
    shadcn: { en: "None built-in", zh: "无内置" },
    skills: {
      en: "`Oil UI` CDP `shoot.mjs` + blind review · `Impeccable` rendered `detect`",
      zh: "`Oil UI` CDP 截图盲审 · `Impeccable` 渲染页 `detect`",
    },
    stronger: { en: "**Tone UI / Oil UI** (by scope)", zh: "**Tone UI / Oil UI**（各擅其域）" },
  },
  {
    dimension: { en: "AI retrieval & GenUI", zh: "AI 渐进披露与 GenUI" },
    tone: {
      en: "L0–L3 docs, 3-file blind review, `@tone-ui/sdk`, `59`-comp `@tone-ui/json-render`",
      zh: "L0–L3 渐进文档、三文件盲审、`@tone-ui/sdk` 与 `59` 组件 GenUI",
    },
    primitives: { en: "Docs / `llms.txt`", zh: "文档 / `llms.txt`" },
    shadcn: { en: "`llms.txt` & MCP registry", zh: "`llms.txt` 与 MCP Registry" },
    skills: { en: "On-demand Markdown references & commands", zh: "按需加载参考文档与指令" },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
];

const DESIGN_SYSTEM_CHOOSE: readonly BoundaryPoint[] = [
  {
    title: {
      en: "Long-lived SaaS workbenches, docs, and AI Studios",
      zh: "长期演进的 SaaS 工作台、文档协作与 AI Studio",
    },
    detail: {
      en: "Keep visual craft calm and consistent over months across React 19, Vue 3, Vanilla HTML, and native mobile from one zero-drift TS schema.",
      zh: "用一份零漂移 TS Schema 贯通 React 19、Vue 3、Vanilla 与移动端，确保多页面长期冷静统一。",
    },
  },
  {
    title: {
      en: "AI-assisted builds and repo-wide migrations with hard QA",
      zh: "拒绝 AI 烂尾的全仓对齐与真机闭环验收",
    },
    detail: {
      en: "Pair `tone.mjs scan/fix/audit/verify` with 3-file blind review isolation (`review-dispatch` → `critic`) so coding agents cannot grade their own output.",
      zh: "串联 `tone.mjs` 扫描、自动修复、零 Playwright CDP 视觉/动效校验与三文件盲审隔离，杜绝自评作弊。",
    },
  },
  {
    title: {
      en: "Constrained Generative UI in the same visual system",
      zh: "同一设计语言直接输出生产级生成式 UI",
    },
    detail: {
      en: "Reuse `59` allowlisted real components, HITL approvals, WebMCP, and 8 IM/Email compilers without maintaining a second UI kit.",
      zh: "复用 `59` 个白名单真组件、高危审批、WebMCP 与 8 路 IM/邮件卡片编译，无需另建一套 GenUI 壳。",
    },
  },
  {
    title: {
      en: "Bilingual EN + CJK products out of the box",
      zh: "开箱即用的中英双语自托管排印",
    },
    detail: {
      en: "Self-hosted MiSans VF / HarmonyOS Sans / OPPO Sans paired with Instrument Sans, Inter `opsz`, and calibrated CJK tracking.",
      zh: "内置自托管 MiSans / HarmonyOS / OPPO 预设与 Inter / IBM Plex Mono，自带字距与等宽数字调校。",
    },
  },
];

const DESIGN_SYSTEM_AVOID: readonly BoundaryPoint[] = [
  {
    title: {
      en: "One-off marketing campaigns needing distinct art styles",
      zh: "每页都要换一种艺术流派的营销落地页或创意展",
    },
    detail: {
      en: "Tone UI locks pure-neutral `90/9/1` and bans decorative card glass. Use **Oil UI** or freeform Tailwind for divergent aesthetics.",
      zh: "Tone UI 刻意禁用重装饰与卡片毛玻璃；需要多流派发散或 3 方向比稿，请选 **Oil UI** 或自由 Tailwind。",
    },
  },
  {
    title: {
      en: "Existing proprietary brand needing only unstyled primitives",
      zh: "已有成熟品牌体系，只需要无样式交互原语",
    },
    detail: {
      en: "Install `@base-ui/react` (or keep `@radix-ui/*`) directly instead of fighting Tone UI's token charter.",
      zh: "直接安装 `@base-ui/react`（或沿用 `@radix-ui/*`），不必引入 Tone UI 的纯净中性 Token 约束。",
    },
  },
  {
    title: {
      en: "Maximum marketplace of community marketing templates",
      zh: "首要诉求是海量第三方社区区块与模板生态",
    },
    detail: {
      en: "**shadcn/ui** has the widest ecosystem of drop-in community blocks and unrestricted Tailwind theming.",
      zh: "**shadcn/ui** 拥有 React 生态最庞大的第三方区块与完全自由的主题定制心智。",
    },
  },
  {
    title: {
      en: "Polishing a legacy non-Tone app with SARIF CI gates",
      zh: "不换设计系统的老项目精修或通用 SARIF CI 拦截",
    },
    detail: {
      en: "Tone UI's 24 static rules check `--tone-*` compliance. For style-agnostic commands or SARIF output on arbitrary codebases, pick **Impeccable**.",
      zh: "Tone UI 静态规则绑定 `--tone-*` 语义契约；面向任意既有样式体系做精修与 SARIF 输出，请选 **Impeccable**。",
    },
  },
];

const DESIGN_SYSTEM_REFS: readonly OfficialLink[] = [
  { label: "Base UI", href: "https://base-ui.com" },
  { label: "Radix UI", href: "https://www.radix-ui.com" },
  { label: "shadcn/ui", href: "https://ui.shadcn.com" },
  { label: "Oil UI", href: "https://github.com/oil-oil/oil-ui" },
  { label: "Impeccable", href: "https://impeccable.style" },
];

const GENUI_LAYERS: readonly LayerRow[] = [
  {
    id: "openui",
    name: "OpenUI",
    license: "MIT",
    layer: { en: "Positional DSL + runtime", zh: "位置参数 DSL 运行时" },
    positioning: {
      en: "Positional-argument `OpenUI Lang` by Thesys cuts ~20–35% raw output tokens. Tone UI ships 4-layer zero-hard-dep OpenUI bridges.",
      zh: "Thesys 开源的位置参数 DSL（`OpenUI Lang`），省约 20–35% 原始输出 Token；Tone UI 内置 4 层零强依赖兼容桥。",
    },
  },
  {
    id: "google-a2ui",
    name: "Google A2UI (v1.0)",
    license: "Apache-2.0",
    layer: { en: "Cross-trust wire protocol", zh: "跨信任多 Agent 协议" },
    positioning: {
      en: "Declarative multi-agent JSONL envelope (`createSurface`, `updateComponents`, `userAction`) for untrusted remote agents. Tone UI speaks A2UI bidirectionally.",
      zh: "面向跨信任边界多 Agent 的声明式线协议规范，不含生产级视觉体系；Tone UI 原生导出目录并双向适配。",
    },
  },
  {
    id: "ag-ui",
    name: "AG-UI / CopilotKit",
    license: "MIT",
    layer: { en: "Event transport layer", zh: "Agent 事件传输层" },
    positioning: {
      en: "Payload-agnostic SSE event bus (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) across LangGraph, Mastra, CrewAI & ADK. Orthogonal to renderers.",
      zh: "与 UI 载荷正交的 SSE 事件传输标准，广泛覆盖 LangGraph / Mastra / CrewAI / ADK；Tone UI 零依赖直连消费。",
    },
  },
  {
    id: "vercel-json-render",
    name: "Vercel json-render",
    license: "Apache-2.0",
    layer: { en: "Minimal JSON renderer", zh: "极简无样式渲染壳" },
    positioning: {
      en: "Design-system-agnostic Flat Element Map + RFC 6902 JSONL renderer with the largest npm footprint in JSON rendering. Bring your own UI kit.",
      zh: "JSON 渲染赛道 npm 下载量最大的轻量渲染壳，共享 Flat Map + JSONL 模型，但刻意不自带设计系统与组件。",
    },
  },
  {
    id: "tone-json-render",
    name: `Tone UI (${TONE_UI_DISPLAY_VERSION})`,
    license: "MIT",
    layer: { en: "Brand GenUI + protocol hub", zh: "品牌 GenUI + 协议枢纽" },
    positioning: {
      en: "`@tone-ui/json-render` pairs `59` real Brand House components with `dirtyPaths`, repair streams, WebMCP, offline DevTools, OpenUI/A2UI/AG-UI bridges & `8` IM/Email compilers.",
      zh: "`@tone-ui/json-render` 将 `59` 个真实品牌组件与防覆写、流式自愈、WebMCP、离线 DevTools、多协议桥及 `8` 路 IM/邮件编译合一。",
    },
    highlight: true,
  },
];

const GENUI_MATRIX: readonly GenuiMatrixRow[] = [
  {
    dimension: { en: "Architectural layer", zh: "架构分层" },
    tone: {
      en: "Brand House UI + GenUI runtime + protocol/channel hub",
      zh: "品牌设计系统 + GenUI 运行时 + 协议/渠道枢纽",
    },
    openUi: { en: "Positional DSL + React/Vue runtime", zh: "位置参数 DSL + React/Vue 运行时" },
    vercel: { en: "BYO-component JSON spec renderer", zh: "组件自备的 JSON 流式渲染壳" },
    a2ui: { en: "Cross-trust multi-agent wire spec", zh: "跨信任多 Agent 线协议规范" },
    agUi: { en: "Agent-to-UI SSE transport bus", zh: "Agent 到前端 SSE 传输总线" },
    stronger: { en: "Orthogonal layers", zh: "正交分层" },
  },
  {
    dimension: { en: "Wire format & decoding", zh: "线格式与受限解码" },
    tone: {
      en: "Flat Map + RFC 6902 JSONL + Zod JSON Schema + compact TS prompt",
      zh: "Flat Map + RFC 6902 JSONL + 原生 JSON Schema + 紧凑 TS Prompt",
    },
    openUi: {
      en: "Custom positional DSL (`OpenUI Lang`)",
      zh: "定制位置参数 DSL（`OpenUI Lang`）",
    },
    vercel: {
      en: "Flat Map + RFC 6902 JSONL + Zod Schema",
      zh: "Flat Map + RFC 6902 JSONL + Zod Schema",
    },
    a2ui: {
      en: "A2UI v1.0 JSONL + Draft 2020-12 Schema",
      zh: "A2UI v1.0 信封 JSONL + Draft 2020-12",
    },
    agUi: { en: "Typed SSE events (carries any payload)", zh: "强类型 SSE 帧（承载任意载荷）" },
    stronger: {
      en: "**Tone / Vercel / A2UI** (JSON Schema)",
      zh: "**Tone / Vercel / A2UI**（原生受限解码）",
    },
  },
  {
    dimension: { en: "Raw output tokens", zh: "原始输出 Token" },
    tone: {
      en: "Compact TS prompt (-68% input); standard minified JSONL output",
      zh: "紧凑输入省 ~68%；输出为标准紧凑 JSONL",
    },
    openUi: {
      en: "Omits repeated keys — ~20–35% fewer output tokens",
      zh: "省略重复键名——纯输出仍省约 20–35%",
    },
    vercel: { en: "Standard minified JSONL patches", zh: "标准紧凑 JSONL 补丁" },
    a2ui: { en: "Structured JSONL envelope (explicit keys)", zh: "结构化信封 JSONL（略偏冗长）" },
    agUi: { en: "SSE event framing overhead only", zh: "仅 SSE 事件帧开销" },
    stronger: { en: "**OpenUI** (-20–35% output)", zh: "**OpenUI**（输出省 20–35%）" },
  },
  {
    dimension: { en: "Ecosystem adoption", zh: "生态采用度" },
    tone: {
      en: "Newer `v1.2` modular static shadcn Registry",
      zh: "较新 `v1.2` 纯静态模块化 Registry",
    },
    openUi: { en: "Fast-growing OSS + Thesys tooling", zh: "开源增长快 + Thesys 生态" },
    vercel: { en: "Largest npm footprint in JSON rendering", zh: "JSON 渲染赛道最大 npm 下载量" },
    a2ui: { en: "Google A2A / ADK working group", zh: "Google A2A / ADK 标准工作组" },
    agUi: { en: "Widest agent-framework adoption", zh: "Agent 框架侧采用最广" },
    stronger: {
      en: "**Vercel** (render) · **AG-UI** (transport)",
      zh: "**Vercel**（渲染）· **AG-UI**（传输）",
    },
  },
  {
    dimension: { en: "Built-in UI system", zh: "内置设计系统与组件" },
    tone: {
      en: "`59` React 19 + `38` Vue UI SFCs + Pure Neutral AA tokens",
      zh: "`59` React 19 + `38` Vue UI SFC + 纯净中性 AA 变量",
    },
    openUi: { en: "Preset `openui-ui` kit or BYO components", zh: "默认 `openui-ui` 或自备组件" },
    vercel: { en: "None built-in (BYO design system)", zh: "无内置（自备设计系统）" },
    a2ui: { en: "Reference widgets only", zh: "仅参考组件" },
    agUi: { en: "None (transport only)", zh: "无（纯传输层）" },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
  {
    dimension: { en: "Streaming & safety", zh: "流式防闪烁与安全" },
    tone: {
      en: "`lastValidChildren`, `dirtyPaths`, repair stream, URL/ReDoS guard, fail-closed `destructive` HITL",
      zh: "`lastValidChildren`、`dirtyPaths`、流式自愈、URL/ReDoS 拦截与高危审批",
    },
    openUi: {
      en: "Incremental parser + `pristine` form state",
      zh: "增量解析 + `pristine` 表单保护",
    },
    vercel: { en: "Incremental JSONL + Zod validation", zh: "增量 JSONL + Zod 校验" },
    a2ui: { en: "Cross-trust allowlist + isolated surfaces", zh: "跨信任白名单 + 多 Surface 隔离" },
    agUi: { en: "Resilient SSE + RFC 6902 `STATE_DELTA`", zh: "稳定 SSE 帧 + `STATE_DELTA` 同步" },
    stronger: {
      en: "**Tone UI** (runtime) · **A2UI** (spec)",
      zh: "**Tone UI**（端到端护栏）· **A2UI**（协议）",
    },
  },
  {
    dimension: { en: "Interop & DevTools", zh: "跨协议与离线 DevTools" },
    tone: {
      en: "OpenUI 4-layer + AG-UI + A2UI + WebMCP + 100% offline zero-telemetry DevTools",
      zh: "OpenUI 4 层 + AG-UI + A2UI + WebMCP + 100% 离线零遥测 DevTools",
    },
    openUi: {
      en: "OpenUI Lang + hosted playground / AG-UI",
      zh: "OpenUI Lang + 在线 Playground / AG-UI",
    },
    vercel: { en: "AI SDK integration; no bundled inspector", zh: "AI SDK 集成；无内置离线面板" },
    a2ui: {
      en: "A2A / ADK / AG-UI interop; zero telemetry",
      zh: "A2A / ADK / AG-UI 互操作；零遥测",
    },
    agUi: {
      en: "Universal transport + optional CopilotKit Cloud",
      zh: "通用传输总线 + 可选 CopilotKit Cloud",
    },
    stronger: {
      en: "**Tone UI** (offline hub) · **AG-UI** (bus)",
      zh: "**Tone UI**（离线枢纽）· **AG-UI**（总线）",
    },
  },
  {
    dimension: { en: "IM / Email & native", zh: "全渠道与原生移动端" },
    tone: {
      en: "`8` IM/Email compilers (Feishu, Slack, Email…) + `59`-comp SwiftUI / Compose / WXSS",
      zh: "`8` 路 IM/邮件卡片编译 + 三端 `59` 原生组件包",
    },
    openUi: { en: "Web React & Vue", zh: "Web React 与 Vue" },
    vercel: { en: "Web React & custom renderers", zh: "Web React 与自定义渲染" },
    a2ui: { en: "Web, Angular & Flutter reference", zh: "Web / Angular / Flutter 参考" },
    agUi: { en: "Multi-lang transport SDKs (no UI)", zh: "多语言传输 SDK（无 UI）" },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
];

const GENUI_CHOOSE: readonly BoundaryPoint[] = [
  {
    title: {
      en: "Production AI workspaces needing a real 59-component UI",
      zh: "需要开箱即用的 59 组件品牌级生成式 UI",
    },
    detail: {
      en: "Zero visual drift across charts, KPIs, forms, diffs, and approvals with WCAG AA Light/Dark contrast and `dirtyPaths` input safety.",
      zh: "图表、KPI、表单、Diff 与审批卡片共享同一份零漂移 Token 真源，自带明暗双模 AA 对比度与 `dirtyPaths` 防覆写。",
    },
  },
  {
    title: {
      en: "Air-gapped, privacy-strict, or enterprise-audited GenUI",
      zh: "政企内网、零遥测与强安全审计场景",
    },
    detail: {
      en: "100% offline `ToneGenUIDevtools` (zero CDN, zero `postinstall`, zero telemetry), prototype/URL/ReDoS hardening, and fail-closed `destructive` HITL.",
      zh: "100% 离线 `ToneGenUIDevtools`（零 CDN、零 `postinstall`、零遥测）、URL/ReDoS 硬拦截与 `destructive` 人工审批闸门。",
    },
  },
  {
    title: {
      en: "One declarative spec across Web, 8 IM/Email channels & native",
      zh: "一份 Spec 同步触达 Web、8 大 IM/邮件与三端原生",
    },
    detail: {
      en: "Compile `ToneSpec` to Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email, plus SwiftUI, Jetpack Compose & Mini Program.",
      zh: "同一份 `ToneSpec` 编译飞书、钉钉、企微、Slack、Discord、Teams、Telegram、Email 原地更新卡片及三端 59 原生组件。",
    },
  },
  {
    title: {
      en: "Multi-protocol interop with source ownership & zero lock-in",
      zh: "不押宝单一协议，模块化源码归属项目",
    },
    detail: {
      en: "Install only the static registry slices you need (`core`, `openui`, `protocols`, `channels`, `devtools`) to bridge OpenUI, AG-UI & A2UI.",
      zh: "按需安装静态源码切片（`core` / `openui` / `protocols` / `channels` / `devtools`），零闭源网关绑定。",
    },
  },
];

const GENUI_AVOID: readonly BoundaryPoint[] = [
  {
    title: {
      en: "Raw output token count is your #1 constraint",
      zh: "极限压缩模型输出 Token 是第一优先级",
    },
    detail: {
      en: "**OpenUI**'s positional DSL cuts ~20–35% output tokens vs. JSONL. Run OpenUI directly (or inject Tone's 59 components via `createToneOpenUILibrary`).",
      zh: "**OpenUI** 位置参数 DSL 仍比 JSONL 省约 20–35% 输出 Token；可直接选 OpenUI（或用 `createToneOpenUILibrary` 挂入 Tone 组件）。",
    },
  },
  {
    title: {
      en: "Mature non-Tone design system needing a bare JSON shell",
      zh: "已有成熟非 Tone 设计系统，只需极简渲染壳",
    },
    detail: {
      en: "Pick **Vercel json-render** directly to bring your own component kit without adopting Tone UI's pure-neutral visual contract.",
      zh: "直接选用 **Vercel json-render** 对接自有组件库，不必引入 Tone UI 的视觉与规范约束。",
    },
  },
  {
    title: {
      en: "Only need an Agent-to-UI event transport bus",
      zh: "只需 Agent 后端到前端的通用事件传输通道",
    },
    detail: {
      en: "Adopt **AG-UI** directly for LangGraph, Mastra, CrewAI, or ADK streams; add Tone UI only if you also want constrained rendering.",
      zh: "直接使用 **AG-UI** 承载 LangGraph / Mastra / CrewAI / ADK 事件流；需要受约束组件渲染时再叠加 Tone UI。",
    },
  },
  {
    title: {
      en: "Neutral cross-organization wire spec for untrusted agents",
      zh: "跨组织、互不信任多 Agent 宿主的中立线协议",
    },
    detail: {
      en: "Standardize external boundaries on **Google A2UI v1.0** (optionally pairing Tone UI's `createToneA2UIAdapter` on the host side).",
      zh: "外部边界以 **Google A2UI v1.0** 为准，宿主端如需 Tone 视觉渲染再接入 `createToneA2UIAdapter`。",
    },
  },
];

const GENUI_REFS: readonly OfficialLink[] = [
  { label: "OpenUI", href: "https://github.com/thesysdev/openui" },
  { label: "Vercel json-render", href: "https://github.com/vercel-labs/json-render" },
  { label: "Google A2UI", href: "https://github.com/google/A2UI" },
  { label: "AG-UI", href: "https://github.com/ag-ui-protocol/ag-ui" },
  { label: "Tone GenUI Guide", href: "/r/tone/guides/genui.md" },
];

export function ComparisonsPage({ track = "design-system" }: { track?: ComparisonTrack }) {
  const { locale } = useGallery();
  const tCopy = useLocaleCopy("comparisons", locale);
  const t = (pair: LocalizedPair, vars?: CopyVars) => tCopy(pair.zh, pair.en, vars);
  const isGenui = track === "genui";

  React.useEffect(() => {
    document.title = isGenui
      ? tCopy(
          "OpenUI vs Google A2UI vs AG-UI vs json-render：生成式 UI 协议横评 ｜ Tone UI",
          "OpenUI vs Google A2UI vs AG-UI vs Vercel json-render — Generative UI Comparison | Tone UI"
        )
      : tCopy(
          "Base UI vs Radix UI 与 shadcn/ui：React 19 设计系统选型对比 ｜ Tone UI",
          "Base UI vs Radix UI & shadcn/ui — React 19 Design System Comparison | Tone UI"
        );
  }, [isGenui, tCopy]);

  const layers = isGenui ? GENUI_LAYERS : DESIGN_SYSTEM_LAYERS;
  const chooseItems = isGenui ? GENUI_CHOOSE : DESIGN_SYSTEM_CHOOSE;
  const avoidItems = isGenui ? GENUI_AVOID : DESIGN_SYSTEM_AVOID;
  const officialRefs = isGenui ? GENUI_REFS : DESIGN_SYSTEM_REFS;
  const markdownHref = isGenui ? "/r/tone/comparisons-genui.md" : "/r/tone/comparisons.md";
  const githubHref = isGenui ? GITHUB_GENUI_URL : GITHUB_DESIGN_SYSTEM_URL;

  const designSystemLabel = tCopy("设计系统选型", "Design Systems");
  const genuiLabel = tCopy("生成式 UI 协议", "Generative UI");

  return (
    <main className="tone-vt-main flex-1 bg-[var(--tone-bg)] text-[var(--tone-ink)]">
      {/* ── Calm Centered Header + Dual-URL Track Switcher ── */}
      <section className="w-full border-b border-[var(--tone-border-subtle)]">
        <div className={`${column} px-0 pt-10 pb-7 sm:px-4 sm:pt-14 sm:pb-9`}>
          <div className="mx-auto flex max-w-[960px] flex-col items-center gap-5 text-center">
            <h1 className="tone-display-heading text-[length:calc(26px*var(--tone-font-scale,1))] leading-[1.16] tracking-[-0.015em] text-[var(--tone-ink)] sm:text-[length:calc(36px*var(--tone-font-scale,1))]">
              {isGenui
                ? tCopy(
                    "OpenUI、Google A2UI、AG-UI、json-render 与 Tone UI",
                    "OpenUI vs. Google A2UI, AG-UI, json-render & Tone UI"
                  )
                : tCopy(
                    "Base UI、Radix UI、shadcn/ui 与 Tone UI",
                    "Base UI vs. Radix UI, shadcn/ui & Tone UI"
                  )}
            </h1>

            <nav
              aria-label={tCopy("切换对比赛道", "Switch comparison track")}
              className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto pe-6 sm:[mask-image:none] sm:pe-0"
            >
              <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] bg-transparent py-0.5 select-none">
                <Link
                  to={getLocalizedComparisonsRoute(locale)}
                  activeOptions={{ exact: true }}
                  aria-current={!isGenui ? "page" : undefined}
                  className={`tone-touch-target tone-focus relative inline-flex h-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-pill)] px-4 text-[length:var(--tone-text-caption)] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] ${
                    !isGenui
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {!isGenui ? (
                    <span
                      aria-hidden="true"
                      className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                    />
                  ) : null}
                  <span className="relative z-10 inline-grid">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 font-semibold select-none"
                    >
                      {designSystemLabel}
                    </span>
                    <span
                      className={`col-start-1 row-start-1 ${!isGenui ? "font-semibold" : "font-medium"}`}
                    >
                      {designSystemLabel}
                    </span>
                  </span>
                </Link>

                <Link
                  to={getLocalizedComparisonsGenuiRoute(locale)}
                  activeOptions={{ exact: true }}
                  aria-current={isGenui ? "page" : undefined}
                  className={`tone-touch-target tone-focus relative inline-flex h-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-pill)] px-4 text-[length:var(--tone-text-caption)] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] ${
                    isGenui
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {isGenui ? (
                    <span
                      aria-hidden="true"
                      className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                    />
                  ) : null}
                  <span className="relative z-10 inline-grid">
                    <span
                      aria-hidden="true"
                      className="invisible col-start-1 row-start-1 font-semibold select-none"
                    >
                      {genuiLabel}
                    </span>
                    <span
                      className={`col-start-1 row-start-1 ${isGenui ? "font-semibold" : "font-medium"}`}
                    >
                      {genuiLabel}
                    </span>
                  </span>
                </Link>
              </div>
            </nav>
          </div>
        </div>
      </section>

      {/* ── Four High-Signal Sections ── */}
      <div className={`${column} px-0 py-9 sm:px-4 sm:py-12`}>
        <div className="mx-auto max-w-[960px] space-y-11">
          {/* 1. Architectural Layer Positioning (5-row flat divider list) */}
          <section className="space-y-3">
            <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {tCopy("分层定位", "Architectural Layers")}
            </h2>
            <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {layers.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:gap-5"
                >
                  <div className="flex shrink-0 items-baseline justify-between gap-2 sm:w-52 sm:flex-col sm:gap-0.5">
                    <span
                      className={`text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)] ${
                        item.highlight ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {item.name}
                    </span>
                    <span className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {item.license}
                    </span>
                  </div>
                  <span className="shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] sm:w-40">
                    {t(item.layer)}
                  </span>
                  <p className="min-w-0 flex-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                    <InlineText text={t(item.positioning)} />
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Core Capability Matrix (8 high-signal rows) */}
          <section className="space-y-3">
            <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {tCopy("核心能力对照", "Capability Matrix")}
            </h2>
            <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
              <div className="tone-scrollbar overflow-x-auto">
                {isGenui ? (
                  <table className="w-full min-w-[820px] border-collapse text-start text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55]">
                    <thead>
                      <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <th
                          scope="col"
                          className="sticky start-0 z-10 w-[14%] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 font-semibold"
                        >
                          {tCopy("维度", "Dimension")}
                        </th>
                        <th scope="col" className="w-[20%] px-3.5 py-2.5 font-semibold">
                          Tone UI
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          OpenUI
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          json-render
                        </th>
                        <th scope="col" className="w-[13%] px-3.5 py-2.5 font-semibold">
                          Google A2UI
                        </th>
                        <th scope="col" className="w-[12%] px-3.5 py-2.5 font-semibold">
                          AG-UI
                        </th>
                        <th scope="col" className="w-[13%] px-3.5 py-2.5 font-semibold">
                          {tCopy("此项更强", "Stronger")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                      {GENUI_MATRIX.map((row) => (
                        <tr
                          key={row.dimension.en}
                          className="group/row align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                        >
                          <th
                            scope="row"
                            className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] group-hover/row:bg-[var(--tone-bg-subtle)]"
                          >
                            {t(row.dimension)}
                          </th>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.tone)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.openUi)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.vercel)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.a2ui)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.agUi)} />
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--tone-ink)]">
                            <InlineText text={t(row.stronger)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <table className="w-full min-w-[780px] border-collapse text-start text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55]">
                    <thead>
                      <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <th
                          scope="col"
                          className="sticky start-0 z-10 w-[15%] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 font-semibold"
                        >
                          {tCopy("维度", "Dimension")}
                        </th>
                        <th scope="col" className="w-[21%] px-3.5 py-2.5 font-semibold">
                          Tone UI
                        </th>
                        <th scope="col" className="w-[17%] px-3.5 py-2.5 font-semibold">
                          Base UI / Radix
                        </th>
                        <th scope="col" className="w-[16%] px-3.5 py-2.5 font-semibold">
                          shadcn/ui
                        </th>
                        <th scope="col" className="w-[17%] px-3.5 py-2.5 font-semibold">
                          AI Skills
                        </th>
                        <th scope="col" className="w-[14%] px-3.5 py-2.5 font-semibold">
                          {tCopy("此项更强", "Stronger")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                      {DESIGN_SYSTEM_MATRIX.map((row) => (
                        <tr
                          key={row.dimension.en}
                          className="group/row align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                        >
                          <th
                            scope="row"
                            className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] group-hover/row:bg-[var(--tone-bg-subtle)]"
                          >
                            {t(row.dimension)}
                          </th>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.tone, { TONE_TOTAL_AUDIT_RULE_COUNT })} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.primitives)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.shadcn)} />
                          </td>
                          <td className="px-3.5 py-2.5">
                            <InlineText text={t(row.skills)} />
                          </td>
                          <td className="px-3.5 py-2.5 text-[var(--tone-ink)]">
                            <InlineText text={t(row.stronger)} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </section>

          {/* 3. Clear Selection & Anti-Selection Boundaries */}
          <section className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3">
              <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("适合选 Tone UI", "Choose Tone UI")}
              </h2>
              <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                {chooseItems.map((item) => (
                  <li key={item.title.en} className="space-y-1 py-3">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <InlineText text={t(item.title)} />
                    </p>
                    <p className="text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detail)} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-[length:calc(17px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("建议选其他方案", "Pick Another Tool")}
              </h2>
              <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                {avoidItems.map((item) => (
                  <li key={item.title.en} className="space-y-1 py-3">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      <InlineText text={t(item.title)} />
                    </p>
                    <p className="text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detail)} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Quiet Footer: Verified Date, Disclosure, Official Refs & Markdown */}
          <footer className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-5 text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-muted)]">
            <p>
              {tCopy(
                "核验日期 {VERIFIED_DATE} · 由 Tone UI 维护团队据各项目公开仓库撰写，第三方链接仅作交叉核验。",
                "Verified {VERIFIED_DATE} · Written by Tone UI maintainers from upstream public repos; third-party links are for cross-checking only.",
                { VERIFIED_DATE }
              )}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              {officialRefs.map((ref) => (
                <a
                  key={ref.label}
                  href={ref.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
                >
                  {ref.label}
                </a>
              ))}
              <span aria-hidden="true" className="text-[var(--tone-border-strong)] select-none">
                ·
              </span>
              <a
                href={markdownHref}
                target="_blank"
                rel="noreferrer"
                className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 font-mono text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
              >
                {markdownHref}
              </a>
              <a
                href={githubHref}
                target="_blank"
                rel="noreferrer"
                className="tone-touch-target tone-focus inline-flex items-center rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-secondary)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] hover:decoration-[var(--tone-ink)]"
              >
                GitHub
              </a>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
