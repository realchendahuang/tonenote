import { Link } from "@tanstack/react-router";
import { TONE_UI_DISPLAY_VERSION, TONE_UI_VERSION } from "@tonenote/core";
import {
  ArrowRight,
  CheckCircle2,
  CircleMinus,
  ExternalLink,
  FileText,
  Layers,
  Puzzle,
  Scale,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import { column, InlineText } from "@/components/site/frame";
import { type CopyVars, useLocaleCopy } from "@/lib/i18n";
import { getLocalizedAiRoute, getLocalizedComponentsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const VERIFIED_DATE = "2026-12-16";
const GENUI_VERIFIED_DATE = "2026-12-16";
const GITHUB_COMPARISON_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md";
const GITHUB_GENUI_COMPARISON_URL =
  "https://github.com/realchendahuang/tonenote/blob/main/docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md";

interface LocalizedPair {
  en: string;
  zh: string;
}

interface ProjectOverviewCard {
  id: string;
  name: string;
  layer: LocalizedPair;
  license: string;
  summary: LocalizedPair;
  relation: LocalizedPair;
  highlight?: boolean;
}

interface CapabilityRow {
  dimension: LocalizedPair;
  tone: LocalizedPair;
  shadcn: LocalizedPair;
  baseUi: LocalizedPair;
  oilUi: LocalizedPair;
  impeccable: LocalizedPair;
  stronger: LocalizedPair;
}

interface GenUiCapabilityRow {
  dimension: LocalizedPair;
  tone: LocalizedPair;
  openUi: LocalizedPair;
  vercelJsonRender: LocalizedPair;
  googleA2ui: LocalizedPair;
  agUi: LocalizedPair;
  stronger: LocalizedPair;
}

interface DecisionPoint {
  title: LocalizedPair;
  detail: LocalizedPair;
}

interface PairingItem {
  title: string;
  detail: LocalizedPair;
}

interface ReferenceRow {
  project: string;
  version: LocalizedPair;
  license: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}

interface InstallCommandItem {
  project: string;
  label: LocalizedPair;
  command: string;
}

const PROJECT_CARDS: readonly ProjectOverviewCard[] = [
  {
    id: "base-ui",
    name: "Base UI",
    layer: { en: "Headless Primitives", zh: "无样式交互原语" },
    license: "MIT",
    summary: {
      en: "Unstyled, accessible headless React primitives (`@base-ui/react`) maintained by the MUI team when you want total control over your own visual language.",
      zh: "由 MUI 团队维护的纯无样式、高无障碍 React 原语底座（`@base-ui/react`），适合完全自主掌控品牌视觉体系的团队。",
    },
    relation: {
      en: "Tone UI's React 19 tier builds directly on `@base-ui/react`.",
      zh: "Tone UI 的 React 19 完整层直接基于 `@base-ui/react` 构建。",
    },
  },
  {
    id: "shadcn-ui",
    name: "shadcn/ui",
    layer: { en: "Component Registry", zh: "源码拷贝与 Registry 协议" },
    license: "MIT",
    summary: {
      en: "The largest open-source copy-paste React component ecosystem and the open Registry protocol for arbitrary Tailwind styling and third-party blocks.",
      zh: "React 生态最大、社区第三方区块最丰富的开源源码拷贝体系与开放 Registry 协议，支持任意 Tailwind 定制。",
    },
    relation: {
      en: "Tone UI distributes React 19 & Vue 3 items via shadcn v3 / shadcn-vue protocols.",
      zh: "Tone UI 通过 shadcn v3 与 shadcn-vue Registry 协议分发 React 19 与 Vue 3 组件。",
    },
  },
  {
    id: "oil-ui",
    name: "Oil UI",
    layer: { en: "0→1 Art-Direction Skill", zh: "0→1 艺术方向 AI Skill" },
    license: "MIT / Commercial Pro",
    summary: {
      en: "AI UI/UX design skill focused on 0→1 aesthetic exploration — deriving a bespoke art direction per product, generating 3 distinct directions side-by-side on one offline HTML page on request, and reviewing real desktop/phone screenshots.",
      zh: "聚焦 0→1 美学探索的 AI UI/UX Skill：按产品派生独立视觉世界，按需同屏生成 3 套截然不同流派的离线比稿页，并结合真机桌面/移动端截图盲审。",
    },
    relation: {
      en: "Complementary: Oil UI explores divergent aesthetics; Tone UI enforces one calm charter.",
      zh: "定位互补：Oil UI 擅长多流派创意发散；Tone UI 专注单一冷静品牌宪章的长期一致。",
    },
  },
  {
    id: "impeccable",
    name: "Impeccable",
    layer: { en: "Style-Agnostic Refinement Skill", zh: "不限风格的精修 Skill + CLI" },
    license: "Apache-2.0",
    summary: {
      en: "Design-system-agnostic refinement skill and CLI (`24` targeted commands such as `critique`, `audit`, `polish` plus `detect --sarif` for CI) built to polish existing interfaces without forcing a token palette.",
      zh: "不绑定设计语言的界面精修 Skill 与 CLI（`24` 条定向精修指令与面向 CI 的 `detect --sarif`），适合在不替换既有 Token 体系的前提下持续打磨存量界面。",
    },
    relation: {
      en: "Impeccable audits arbitrary codebases; Tone UI enforces the `--tone-*` contract.",
      zh: "Impeccable 面向任意既有样式体系；Tone UI 面向 `--tone-*` 语义契约与自动修复。",
    },
  },
  {
    id: "tone-ui",
    name: `Tone UI (${TONE_UI_DISPLAY_VERSION})`,
    layer: { en: "Brand House System + AI Skill", zh: "品牌设计系统 + AI Skill" },
    license: "MIT",
    highlight: true,
    summary: {
      en: "Single-charter, pure-static Brand House design system (90/9/1 Radix Sand neutrals, Pure Ink & OKLCH accents, Apple G² squircles, 3-primitive overlay-only CSS glass, self-hosted bilingual typography) compiled from one TS schema to React 19, Vue 3, Vanilla CSS, Svelte 5 contracts, native mobile tokens, `59`-component constrained GenUI (`@tone-ui/json-render`), and offline `tone.mjs` (`24` static + `16` visual + `12` motion checks).",
      zh: "100% 开源、纯静态、单一品牌宪章（Radix Sand 90/9/1 暖中性、纯墨与 OKLCH、Apple G² 连续圆角、3 原语浮层专属 CSS 玻璃、双语自托管排印），由一份 TypeScript Schema 零漂移编译 React 19 / Vue 3 / Vanilla / Svelte 5 契约 / iOS / Android / 小程序，并自带 `59` 组件受约束生成式 UI（`@tone-ui/json-render`）与离线 `tone.mjs`（`24` 条静态 + `16` 条视觉 + `12` 条动效检查）。",
    },
    relation: {
      en: "Built for human engineers and coding agents shipping consistent apps over months.",
      zh: "专为人类工程师与 AI 编程代理长期协同维护一致的产品与工作台而设计。",
    },
  },
];

const CAPABILITY_ROWS: readonly CapabilityRow[] = [
  {
    dimension: { en: "Primary role", zh: "核心定位" },
    tone: {
      en: "Complete Brand House design system + multi-framework components + AI skill & offline auditor",
      zh: "完整品牌设计系统 + 多框架组件库 + AI Skill 与离线审计门禁",
    },
    shadcn: {
      en: "Copy-paste component collection + open Registry protocol",
      zh: "源码拷贝组件集合 + 开放 Registry 分发协议",
    },
    baseUi: {
      en: "Unstyled accessible React primitives",
      zh: "无样式、高无障碍 React 底层交互原语",
    },
    oilUi: {
      en: "0→1 UI/UX art-direction, comparison & blind-review Agent Skill",
      zh: "0→1 UI/UX 艺术方向发散、多方案比稿与盲审 Skill",
    },
    impeccable: {
      en: "Command-driven UI refinement Skill + CI `detect` CLI",
      zh: "指令驱动的通用界面精修 Skill + CI `detect` CLI",
    },
    stronger: { en: "Different jobs", zh: "各司其职" },
  },
  {
    dimension: { en: "Price & license", zh: "价格与开源协议" },
    tone: { en: "Free, MIT (100% open source)", zh: "免费，MIT（100% 开源）" },
    shadcn: { en: "Free, MIT", zh: "免费，MIT" },
    baseUi: { en: "Free, MIT", zh: "免费，MIT" },
    oilUi: {
      en: "OS: Free, MIT · Pro: `$19.99 / ¥99` one-time",
      zh: "开源版：免费 MIT · Pro：`$19.99 / ¥99` 一次性买断",
    },
    impeccable: { en: "Free, Apache-2.0", zh: "免费，Apache-2.0" },
    stronger: { en: "Free MIT/Apache options", zh: "均有免费开源选项" },
  },
  {
    dimension: { en: "Brand-free visual freedom", zh: "无品牌绑定自由度" },
    tone: {
      en: "Low — intentionally enforces Radix Sand 90/9/1, `400/500/600` weights, `>= 12px`, overlay-only glass",
      zh: "低——刻意锁定 Radix Sand 90/9/1、`400/500/600` 字重、`>= 12px` 与浮层专属玻璃",
    },
    shadcn: {
      en: "High — arbitrary Tailwind styling & theming",
      zh: "高——任意 Tailwind 样式与主题定制",
    },
    baseUi: {
      en: "Highest — zero built-in styling",
      zh: "最高——零内置样式，完全空白画布",
    },
    oilUi: {
      en: "Highest — derives a bespoke visual world per product",
      zh: "最高——按每个产品派生独立美学流派",
    },
    impeccable: {
      en: "High — adapts to any existing design system",
      zh: "高——适配任意既有设计语言",
    },
    stronger: { en: "**Base UI / Oil UI**", zh: "**Base UI / Oil UI**" },
  },
  {
    dimension: { en: "Community ecosystem & blocks", zh: "社区生态与现成区块" },
    tone: {
      en: "Growing (`220` React registry items, `188` live demos, `38` Vue SFCs, `10` blocks)",
      zh: "成长中（`220` React Registry 项、`188` 实时演示、`38` Vue SFC、`10` 业务区块）",
    },
    shadcn: {
      en: "Largest third-party Registry & block ecosystem in React",
      zh: "React 生态最大的第三方 Registry 与现成区块市场",
    },
    baseUi: {
      en: "Maintained by MUI team; core primitive focus",
      zh: "MUI 团队维护，专注底层核心原语",
    },
    oilUi: {
      en: "`141` public gallery examples + companion skills",
      zh: "`141` 个公开画廊示例 + 配套衍生 Skills",
    },
    impeccable: {
      en: "`24` refinement commands & vocabulary",
      zh: "`24` 条结构化精修指令与设计词汇表",
    },
    stronger: { en: "**shadcn/ui**", zh: "**shadcn/ui**" },
  },
  {
    dimension: { en: "0→1 multi-aesthetic exploration", zh: "0→1 多流派视觉比稿" },
    tone: {
      en: "Not for divergent art styles — provides OKLCH accent/canvas presets & offline `tone.mjs compare` for Before/After, Light/Dark & theme presets",
      zh: "不做多流派发散——提供 OKLCH 主题预设与离线 `tone.mjs compare` 用于前后对拍、亮暗对比与 6 主题横评",
    },
    shadcn: { en: "Theme color preview", zh: "主题配色实时预览" },
    baseUi: { en: "None", zh: "无" },
    oilUi: {
      en: "3 genuinely distinct visual directions on one offline HTML page on request",
      zh: "按需在同一离线 HTML 页同屏生成 3 套截然不同的视觉流派方向",
    },
    impeccable: {
      en: "Live mode swaps element variants on a running page",
      zh: "Live 模式支持在运行中的页面实时切换元素变体",
    },
    stronger: { en: "**Oil UI**", zh: "**Oil UI**" },
  },
  {
    dimension: { en: "Style-agnostic refinement & CI SARIF", zh: "通用精修指令与 CI SARIF" },
    tone: {
      en: "Enforces Tone UI's own `--tone-*` charter (`TONE-001`–`TONE-024`, `tone.mjs fix`, `init --gate`)",
      zh: "面向 Tone UI 自有 `--tone-*` 宪章（`TONE-001`–`TONE-024`、`tone.mjs fix`、`init --gate`）",
    },
    shadcn: { en: "None", zh: "无" },
    baseUi: { en: "None", zh: "无" },
    oilUi: {
      en: "Screenshot review & brownfield paths (Pro); no SARIF CLI",
      zh: "提供截图评审与存量项目路径（Pro）；无 SARIF CLI",
    },
    impeccable: {
      en: "`24` commands (`critique`, `audit`, `polish`, etc.) + `detect --sarif` for any codebase",
      zh: "`24` 条精修指令（`critique`、`audit`、`polish` 等）+ 面向任意代码库的 `detect --sarif`",
    },
    stronger: {
      en: "**Impeccable** (arbitrary styles) / **Tone UI** (Tone charter)",
      zh: "**Impeccable**（任意风格）/ **Tone UI**（Tone 宪章）",
    },
  },
  {
    dimension: { en: "Real-browser visual & motion QA", zh: "真机浏览器视觉与动效验证" },
    tone: {
      en: "Zero-Playwright Node 22+ CDP `tone.mjs verify [--motion]` (`16` `TONE-VIS-*` + `12` `TONE-MOT-*`, `--review-pack`, `--steps`) + zero-dep `tone-inspector.js`",
      zh: "零 Playwright 原生 Node 22+ CDP `tone.mjs verify [--motion]`（`16` 项 `TONE-VIS-*` + `12` 项 `TONE-MOT-*`、`--review-pack`、`--steps`）+ 零依赖 `tone-inspector.js`",
    },
    shadcn: { en: "None built-in", zh: "无内置" },
    baseUi: { en: "None built-in", zh: "无内置" },
    oilUi: {
      en: "Zero-Playwright Node 22+ CDP `shoot.mjs` + `oil-motion-effect` `motion_check.mjs` + blind reviewer",
      zh: "零 Playwright 原生 Node 22+ CDP `shoot.mjs` + `oil-motion-effect` `motion_check.mjs` + 盲审代理",
    },
    impeccable: {
      en: "`detect` scans rendered pages (Chrome/Edge)",
      zh: "`detect` 可扫描已渲染页面（Chrome/Edge）",
    },
    stronger: {
      en: "**Oil UI & Tone UI** (different scopes)",
      zh: "**Oil UI 与 Tone UI**（各自聚焦场景不同）",
    },
  },
  {
    dimension: { en: "Multi-framework & native parity", zh: "多框架与原生单 Schema 一致性" },
    tone: {
      en: "Single TS schema → React 19 Full, Vue 3 (`38` SFCs), Vanilla CSS/ESM, Svelte 5 CSS/Contracts, W3C DTCG, Figma, SwiftUI, Compose, WeChat WXSS",
      zh: "单一 TS Schema → React 19 完整层、Vue 3（`38` SFC）、Vanilla CSS/ESM、Svelte 5 契约、W3C DTCG、Figma、SwiftUI、Compose、微信小程序 WXSS",
    },
    shadcn: {
      en: "React-first (separate community Vue/Svelte ports)",
      zh: "React 优先（Vue / Svelte 由独立社区移植项目维护）",
    },
    baseUi: { en: "React only", zh: "仅 React" },
    oilUi: {
      en: "Framework-agnostic Markdown & HTML workflow",
      zh: "框架无关的 Markdown 与 HTML 工作流",
    },
    impeccable: {
      en: "Framework-agnostic Markdown & CLI",
      zh: "框架无关的 Markdown 与 CLI",
    },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
  {
    dimension: { en: "AI progressive disclosure & GenUI", zh: "AI 渐进披露与受约束 GenUI" },
    tone: {
      en: "4-level ETag-cached `L0`–`L3` docs, 3-file blind critic isolation, `@tone-ui/sdk`, `59`-component `@tone-ui/json-render`, A2UI 1.0, AG-UI, OpenUI, WebMCP & IM/Email compilers",
      zh: "4 级 ETag 缓存 `L0`–`L3` 文档、三文件盲审隔离、`@tone-ui/sdk`、`59` 组件 `@tone-ui/json-render`、A2UI 1.0、AG-UI、OpenUI、WebMCP 与 8 路 IM/邮件卡片编译器",
    },
    shadcn: { en: "`llms.txt` & MCP registry tooling", zh: "`llms.txt` 与 MCP Registry 工具链" },
    baseUi: { en: "Docs / `llms.txt`", zh: "文档 / `llms.txt`" },
    oilUi: {
      en: "Lean on-demand `references/` & isolated blind review",
      zh: "精简按需加载 `references/` 与独立盲审隔离",
    },
    impeccable: { en: "On-demand skill commands", zh: "按需触发的 Skill 指令集" },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
  {
    dimension: { en: "Runtime & tool dependencies", zh: "运行时与工具依赖" },
    tone: {
      en: "Static CSS/docs: zero deps. Offline `tone.mjs`: Node 18+ (zero npm deps). Optional CDP `verify`: Node 22+ + local Chrome/Edge (fallback: `tone-inspector.js`)",
      zh: "静态 CSS/文档零依赖；离线 `tone.mjs` 仅需 Node 18+（零 npm 依赖）；可选 CDP `verify` 需 Node 22+ 与本机 Chrome/Edge（可退回 `tone-inspector.js`）",
    },
    shadcn: {
      en: "Node/TS + Tailwind + Radix or Base UI",
      zh: "Node/TS + Tailwind + Radix 或 Base UI",
    },
    baseUi: { en: "React only (`@base-ui/react`)", zh: "仅 React（`@base-ui/react`）" },
    oilUi: {
      en: "Markdown core; Python 3.10+ for comparison page; Node 22+ + Chrome/Edge for screenshots",
      zh: "核心为 Markdown；比稿页需 Python 3.10+；截图验收需 Node 22+ 与 Chrome/Edge",
    },
    impeccable: {
      en: "`npx` installer + engine binary; Chrome/Edge for `detect`",
      zh: "`npx` 安装器 + 引擎二进制；`detect` 需 Chrome/Edge",
    },
    stronger: {
      en: "**Base UI / shadcn/ui** (runtime)",
      zh: "**Base UI / shadcn/ui**（运行时最轻量）",
    },
  },
  {
    dimension: { en: "Primary install command", zh: "核心安装命令" },
    tone: {
      en: "Skill: `npx skills add realchendahuang/tonenote` · React: `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`",
      zh: "Skill：`npx skills add realchendahuang/tonenote` · React：`pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`",
    },
    shadcn: { en: "`npx shadcn@latest init`", zh: "`npx shadcn@latest init`" },
    baseUi: { en: "`npm install @base-ui/react`", zh: "`npm install @base-ui/react`" },
    oilUi: {
      en: "`npx skills add oil-oil/oil-ui --skill oil-ui`",
      zh: "`npx skills add oil-oil/oil-ui --skill oil-ui`",
    },
    impeccable: { en: "`npx impeccable install`", zh: "`npx impeccable install`" },
    stronger: { en: "—", zh: "—" },
  },
];

const WRONG_PICK_ITEMS: readonly DecisionPoint[] = [
  {
    title: {
      en: "One-off art-directed brand campaigns where every site needs a different aesthetic world",
      zh: "每次都要换一种艺术流派的营销落地页或创意展览页",
    },
    detail: {
      en: "Tone UI is deliberately opinionated: warm-neutral Radix Sand (`90/9/1`), locked `400/500/600` weights, `>= 12px` typography, Apple G² corners, and zero decorative card blur. If you want editorial serif drama, retro posters, 3D hero scenes, or 3 divergent aesthetics side by side, **Oil UI** is built for that.",
      zh: "Tone UI 刻意禁止重装饰、衬线标题、全屏玻璃与高饱和喧嚣；如果你需要每页换一套美术世界或同屏比 3 套完全不同的艺术流派，请选 **Oil UI** 或自由 Tailwind。",
    },
  },
  {
    title: {
      en: "Teams with an existing proprietary brand language that only need accessible React primitives",
      zh: "团队已有成熟品牌视觉，只需要无样式无障碍 React 原语",
    },
    detail: {
      en: "Install **`@base-ui/react`** directly instead of fighting Tone UI's visual tokens and compliance rules.",
      zh: "直接安装 **`@base-ui/react`**，不必引入 Tone UI 的暖中性 Token 与规范约束。",
    },
  },
  {
    title: {
      en: "Projects that prioritize the widest marketplace of drop-in community marketing templates",
      zh: "首要诉求是海量社区现成营销区块与最大第三方生态",
    },
    detail: {
      en: "**shadcn/ui** has years of third-party community blocks and arbitrary theme freedom.",
      zh: "**shadcn/ui** 拥有 React 生态积累最久的第三方社区区块与完全自由的主题定制心智。",
    },
  },
  {
    title: {
      en: "Polishing a legacy non-Tone app without migrating to `--tone-*` tokens, or running style-agnostic SARIF CI gates",
      zh: "只想在不换设计系统的老项目里跑通用精修或 SARIF CI 门禁",
    },
    detail: {
      en: "Tone UI's 24 static rules (`TONE-001`–`TONE-024`) check compliance with Tone's semantic token contract. For style-agnostic polish commands or SARIF output, **Impeccable** is a direct fit.",
      zh: "Tone UI 的 24 条静态规则（`TONE-001`–`TONE-024`）绑定 `--tone-*` 语义变量契约；不改设计语言做定向精修或输出 SARIF 报告，请选 **Impeccable**。",
    },
  },
  {
    title: {
      en: "Throwaway 30-second sketches where design-system consistency does not matter",
      zh: "只要 30 秒画一个一次性草图且不关心长期一致性",
    },
    detail: {
      en: "A plain Tailwind prompt or a minimal single-file skill (`frontend-design`) adds less ceremony.",
      zh: "直接用普通 Tailwind 提示词或极简单文件 Skill（如 `frontend-design`）更轻快。",
    },
  },
];

const RIGHT_PICK_ITEMS: readonly DecisionPoint[] = [
  {
    title: {
      en: "Long-lived SaaS workbenches, dashboards, docs, and AI Agent Studios",
      zh: "长期演进的 SaaS 工作台、数据分析、文档协作与 AI Agent Studio",
    },
    detail: {
      en: "Ship calm, consistent production surfaces across React 19, Vue 3, Vanilla HTML, or native iOS / Android / Mini Program sharing one zero-drift token schema.",
      zh: "一份 TypeScript Token 真源零漂移覆盖 React 19、Vue 3、Vanilla HTML 与 iOS / Android / 微信小程序，让多端产品历时数月依然冷静统一。",
    },
  },
  {
    title: {
      en: "AI-assisted migrations that must not stop at the homepage",
      zh: "拒绝 AI 改到一半烂尾的全仓渐进对齐与真机盲审闭环",
    },
    detail: {
      en: "Run `tone.mjs scan --write-plan`, deterministic `tone.mjs fix --write`, offline `tone.mjs audit --align --receipt`, zero-Playwright CDP `tone.mjs verify [--motion]`, and 3-file blind review isolation (`review-dispatch` → `critic` / `ux-walkthrough`).",
      zh: "串联 `tone.mjs scan --write-plan`、确定性 `tone.mjs fix --write`、离线 `tone.mjs audit --align --receipt`、零 Playwright 原生 CDP `tone.mjs verify [--motion]` 与三文件盲审隔离，杜绝 AI 自评作弊。",
    },
  },
  {
    title: {
      en: "Constrained Generative UI in production",
      zh: "生产级受约束生成式 UI（GenUI）与多渠道卡片编译",
    },
    detail: {
      en: "`@tone-ui/json-render` delivers `59` allowlisted components, compact TS-signature prompts, streaming self-healing repair, fail-closed approval for `destructive` actions, W3C WebMCP, Google A2UI 1.0, AG-UI, OpenUI, and 8 native IM/Email card compilers.",
      zh: "`@tone-ui/json-render` 提供 `59` 个白名单真实组件、紧凑 TS 签名 Prompt、流式自愈修复、`destructive` 动作人工审批门禁、W3C WebMCP、A2UI 1.0、AG-UI、OpenUI 与飞书/Slack/邮件等 8 路原生卡片编译。",
    },
  },
  {
    title: {
      en: "Bilingual EN + CJK products with flagship self-hosted typography",
      zh: "开箱即用的中英双语自托管旗舰排印",
    },
    detail: {
      en: "Self-hosted MiSans VF / HarmonyOS Sans / OPPO Sans 4.0 presets paired with Instrument Sans, Inter v4.1 `opsz`, and IBM Plex Mono with calibrated tracking and tabular figures.",
      zh: "自托管小米 MiSans VF / 华为鸿蒙 HarmonyOS Sans / OPPO Sans 4.0 预设搭配 Instrument Sans、Inter v4.1 `opsz` 与 IBM Plex Mono，自带字距微调与等宽数字。",
    },
  },
];

const PAIRING_ITEMS: readonly PairingItem[] = [
  {
    title: "Tone UI + Base UI",
    detail: {
      en: "Tone UI's React 19 Full Tier is built directly on `@base-ui/react` (`render` polymorphism, zero `@radix-ui/*`). Drop down to Base UI whenever you need a custom unstyled behavior.",
      zh: "Tone UI 的 React 19 完整层本身就建立在 `@base-ui/react` 之上（`render` 多态、零 `@radix-ui/*`），遇到极端定制交互时可直接下沉使用 Base UI 原语。",
    },
  },
  {
    title: "Tone UI + shadcn CLI",
    detail: {
      en: 'Register `"@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"` in `components.json` and install Tone primitives alongside standard shadcn workflows.',
      zh: '在 `components.json` 中注册 `"@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"`，即可在标准 shadcn 工作流中按需拉取 Tone UI 原子组件。',
    },
  },
  {
    title: "Tone UI + Oil UI",
    detail: {
      en: "Use **Tone UI** for your main multi-screen product workspace and AI studio where consistency matters; use **Oil UI** when exploring bespoke visual art direction for an independent campaign microsite.",
      zh: "用 **Tone UI** 打造追求长期一致性的多页面产品工作台与 AI Studio；给独立活动微站或品牌营销页探索破格视觉方向时，配合 **Oil UI** 使用。",
    },
  },
];

const VERIFIED_REFERENCES: readonly ReferenceRow[] = [
  {
    project: "Tone UI",
    version: {
      en: "`v{TONE_UI_VERSION}` (`TN-BRAND-111`)",
      zh: "`v{TONE_UI_VERSION}`（`TN-BRAND-111`）",
    },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/realchendahuang/tonenote" },
      { label: "tonenote.chendahuang.com", href: "https://tonenote.chendahuang.com/en" },
    ],
  },
  {
    project: "shadcn/ui",
    version: {
      en: "shadcn v3 CLI & Registry protocol",
      zh: "shadcn v3 CLI 与 Registry 协议",
    },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/shadcn-ui/ui" },
      { label: "ui.shadcn.com", href: "https://ui.shadcn.com" },
    ],
  },
  {
    project: "Base UI",
    version: { en: "`@base-ui/react`", zh: "`@base-ui/react`" },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/mui/base-ui" },
      { label: "base-ui.com", href: "https://base-ui.com" },
    ],
  },
  {
    project: "Oil UI",
    version: {
      en: "`v0.36.0` (Open Source & Pro)",
      zh: "`v0.36.0`（开源版与 Pro）",
    },
    license: "MIT (OS) / Commercial (Pro)",
    links: [
      { label: "GitHub", href: "https://github.com/oil-oil/oil-ui" },
      { label: "ui.oiloil.org", href: "https://ui.oiloil.org/en/" },
    ],
  },
  {
    project: "Impeccable",
    version: { en: "`skill-v4.13.x`", zh: "`skill-v4.13.x`" },
    license: "Apache-2.0",
    links: [{ label: "impeccable.style", href: "https://impeccable.style" }],
  },
];

const INSTALL_COMMANDS: readonly InstallCommandItem[] = [
  {
    project: "Tone UI",
    label: { en: "Agent Skill (cross-host)", zh: "Agent Skill（跨宿主）" },
    command: "npx skills add realchendahuang/tonenote",
  },
  {
    project: "Tone UI",
    label: { en: "React 19 + Tailwind CSS v4", zh: "React 19 + Tailwind CSS v4" },
    command: "pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json",
  },
  {
    project: "Tone UI",
    label: { en: "Vue 3 / Nuxt Registry", zh: "Vue 3 / Nuxt Registry" },
    command: "npx shadcn-vue@latest add https://tonenote.chendahuang.com/r/tone-vue/base.json",
  },
  {
    project: "shadcn/ui",
    label: { en: "Project init", zh: "项目初始化" },
    command: "npx shadcn@latest init",
  },
  {
    project: "Base UI",
    label: { en: "Headless React primitives", zh: "无样式 React 原语" },
    command: "npm install @base-ui/react",
  },
  {
    project: "Oil UI",
    label: { en: "Open Source Skill", zh: "开源版 Skill" },
    command: "npx skills add oil-oil/oil-ui --skill oil-ui",
  },
  {
    project: "Oil UI Pro",
    label: { en: "Pro CLI installer", zh: "Pro 命令行安装" },
    command: "npx github:oil-oil/oil-cli install oil-ui-pro",
  },
  {
    project: "Impeccable",
    label: { en: "Skill & CLI installer", zh: "Skill 与 CLI 安装" },
    command: "npx impeccable install",
  },
];

const GENUI_PROJECT_CARDS: readonly ProjectOverviewCard[] = [
  {
    id: "openui",
    name: "OpenUI",
    layer: { en: "Positional DSL + Lang Runtime", zh: "位置参数 DSL + 语言运行时" },
    license: "MIT",
    summary: {
      en: "Positional-argument DSL (`OpenUI Lang`) and React/Vue runtimes from Thesys built to minimize raw LLM output tokens by omitting repeated JSON keys.",
      zh: "由 Thesys 开源的位置参数 DSL（`OpenUI Lang`）与 React/Vue 运行时，通过省去重复 JSON 键名实现极高原始输出 Token 紧凑度。",
    },
    relation: {
      en: "Tone UI ships 4-layer zero-hard-dep OpenUI compatibility (`createToneOpenUILibrary` + `fromOpenUIParseResult`).",
      zh: "Tone UI 内置 4 层零强依赖 OpenUI 兼容（React 59 / Vue 38+ 注入与零改 Prompt 转换）。",
    },
  },
  {
    id: "vercel-json-render",
    name: "Vercel json-render",
    layer: { en: "Minimal JSON Spec & Streaming Renderer", zh: "极简 JSON 规格与流式渲染壳" },
    license: "Apache-2.0",
    summary: {
      en: "Minimal, design-system-agnostic JSON UI spec and streaming patch renderer with the largest npm download footprint in the JSON rendering category.",
      zh: "不绑定视觉体系的极简 JSON UI 规格与流式补丁渲染器，拥有当前 JSON 渲染赛道最大的 npm 下载量与社区模板体量。",
    },
    relation: {
      en: "Shares the Flat Element Map + RFC 6902 JSONL model; Tone UI adds 59 real Brand House components, repair, WebMCP & channels.",
      zh: "共享 Flat Element Map + RFC 6902 JSONL 心智；Tone UI 在其上补全 59 真组件、自愈流、WebMCP 与 8 路渠道。",
    },
  },
  {
    id: "google-a2ui",
    name: "Google A2UI (v1.0)",
    layer: { en: "Cross-Trust Multi-Agent UI Protocol", zh: "跨信任边界多 Agent UI 协议" },
    license: "Apache-2.0",
    summary: {
      en: "Open declarative protocol (`createSurface`, `updateComponents`, `updateDataModel`, `userAction`) designed for untrusted remote agents rendering inside host apps.",
      zh: "面向跨信任边界多 Agent 协作的开放声明式协议（`createSurface` / `updateComponents` / `updateDataModel` / `userAction`）。",
    },
    relation: {
      en: "Tone UI exports `/r/tone/a2ui-catalog.json` and a bidirectional zero-dep `createToneA2UIAdapter`.",
      zh: "Tone UI 原生导出 `/r/tone/a2ui-catalog.json` 并内置零依赖双向 `createToneA2UIAdapter`。",
    },
  },
  {
    id: "ag-ui",
    name: "AG-UI / CopilotKit",
    layer: { en: "Agent-User Event Transport Layer", zh: "Agent 传输层事件协议" },
    license: "MIT",
    summary: {
      en: "Orthogonal open SSE event transport standard (`RUN_*`, `TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`) adopted widely across LangGraph, Mastra, CrewAI & ADK.",
      zh: "正交的开放 SSE 传输层事实标准（`RUN_*`、`TEXT_MESSAGE_*`、`TOOL_CALL_*`、`STATE_DELTA`），被 LangGraph、Mastra、CrewAI 与 ADK 广泛采用。",
    },
    relation: {
      en: "Transport layer, not a rival renderer — Tone UI connects directly via zero-dep `createToneAgUiAdapter`.",
      zh: "属于传输层而非竞品渲染器——Tone UI 通过零依赖 `createToneAgUiAdapter` 直接消费其 SSE 流。",
    },
  },
  {
    id: "tone-json-render",
    name: `Tone UI (@tone-ui/json-render · ${TONE_UI_DISPLAY_VERSION})`,
    layer: {
      en: "Brand House GenUI 2.0 Runtime + Multi-Protocol Hub",
      zh: "品牌设计系统 GenUI 2.0 运行时 + 多协议枢纽",
    },
    license: "MIT",
    highlight: true,
    summary: {
      en: "Single-source constrained Generative UI runtime backed by a real Brand House design system: `59` React 19 components, `38` Vue 3 SFCs, Vanilla DOM, `59`-component SwiftUI / Jetpack Compose / Mini Program packages, `dirtyPaths` input guard, self-healing repair stream, fail-closed `destructive` HITL, W3C WebMCP, 100% offline zero-telemetry DevTools, OpenUI / AG-UI / A2UI 1.0 bridges, and `8` IM/Email channel compilers.",
      zh: "自带真实 Brand House 设计系统的受约束 GenUI 2.0 运行时：单一真源驱动 `59` 个 React 19 组件、`38` 个 Vue 3 SFC、Vanilla DOM 与三端 `59` 组件原生包，内置 `dirtyPaths` 用户输入防覆写、流式自愈修复、`destructive` 高危审批闸门、W3C WebMCP、100% 离线零遥测 DevTools、OpenUI / AG-UI / A2UI 1.0 兼容桥以及 `8` 大 IM/邮件原生卡片编译器。",
    },
    relation: {
      en: "Distributed purely via modular static shadcn Registry items (`json-render-{core,openui,protocols,channels,devtools}.json`).",
      zh: "通过纯静态模块化 shadcn Registry 按需分发（`json-render-{core,openui,protocols,channels,devtools}.json`），零 SaaS 网关绑定。",
    },
  },
];

const GENUI_CAPABILITY_ROWS: readonly GenUiCapabilityRow[] = [
  {
    dimension: { en: "Architectural layer & role", zh: "架构分层与核心定位" },
    tone: {
      en: "Payload + complete Brand House UI runtime + multi-protocol & omni-channel compiler",
      zh: "载荷渲染层 + 完整品牌设计系统 + 多协议与全渠道编译枢纽",
    },
    openUi: {
      en: "Positional DSL payload (`OpenUI Lang`) + React/Vue lang runtime",
      zh: "位置参数 DSL 载荷（`OpenUI Lang`）+ React/Vue 语言运行时",
    },
    vercelJsonRender: {
      en: "Minimal JSON spec + streaming patch renderer shell (BYO components)",
      zh: "极简 JSON 规格 + 流式补丁渲染壳（组件自备）",
    },
    googleA2ui: {
      en: "Cross-trust declarative multi-agent UI wire protocol (`v1.0`)",
      zh: "跨信任边界多 Agent 声明式 UI 协议标准（`v1.0`）",
    },
    agUi: {
      en: "Agent-to-UI SSE/event transport protocol (payload-agnostic)",
      zh: "Agent 到前端的 SSE 事件传输层协议（与 UI 载荷正交）",
    },
    stronger: { en: "Orthogonal layers", zh: "正交分层，各司其职" },
  },
  {
    dimension: { en: "Payload protocol & constrained decoding", zh: "载荷协议与受限解码" },
    tone: {
      en: "Flat Element Map + RFC 6902 JSONL + Zod v4 JSON Schema + compact TS-signature `toneCatalog.prompt({ includeGroups })`",
      zh: "Flat Element Map + RFC 6902 JSONL + Zod v4 JSON Schema + 紧凑 TS 签名 `toneCatalog.prompt({ includeGroups })`",
    },
    openUi: {
      en: "Custom positional DSL (`OpenUI Lang`) with incremental parser & CLI schema generator",
      zh: "定制位置参数 DSL（`OpenUI Lang`），配套流式解析器与 CLI 规格生成",
    },
    vercelJsonRender: {
      en: "Flat Element Map + RFC 6902 JSONL + Zod catalog & JSON Schema",
      zh: "Flat Element Map + RFC 6902 JSONL + Zod 目录与 JSON Schema",
    },
    googleA2ui: {
      en: "Envelope JSONL (`createSurface` / `updateComponents` / `updateDataModel`) + catalog JSON Schema",
      zh: "信封 JSONL（`createSurface` / `updateComponents` / `updateDataModel`）+ 目录 JSON Schema",
    },
    agUi: {
      en: "Typed SSE JSON events (`TEXT_MESSAGE_*`, `TOOL_CALL_*`, `STATE_DELTA`); carries any UI payload",
      zh: "强类型 SSE 事件帧（`TEXT_MESSAGE_*` / `TOOL_CALL_*` / `STATE_DELTA`），可承载任意 UI 载荷",
    },
    stronger: {
      en: "**Tone UI / Vercel / A2UI** (JSON Schema) · **OpenUI** (DSL)",
      zh: "**Tone UI / Vercel / A2UI**（原生 JSON Schema）· **OpenUI**（定制 DSL）",
    },
  },
  {
    dimension: { en: "Raw output token compactness", zh: "原始输出 Token 紧凑度" },
    tone: {
      en: "Compact TS prompt cuts ~68% system-prompt tokens; emitted stream stays standard JSONL",
      zh: "紧凑 TS Prompt 压缩 ~68% 输入提示词，输出载荷保持标准 JSONL",
    },
    openUi: {
      en: "Positional-argument syntax omits repeated keys — still saves ~20–35% raw output tokens even after stripping JSON indentation",
      zh: "位置参数语法省去重复键名——即便剔除缩进灌水，纯输出 Token 仍节省约 20–35%",
    },
    vercelJsonRender: {
      en: "Standard minified JSON / JSONL patches",
      zh: "标准紧凑 JSON / JSONL 补丁流",
    },
    googleA2ui: {
      en: "Structured JSONL envelope; slightly more verbose for trust-boundary clarity",
      zh: "结构化 JSONL 信封；为跨信任边界清晰度略微偏冗长",
    },
    agUi: {
      en: "SSE event frame overhead; depends on carried payload format",
      zh: "仅含 SSE 事件帧开销，取决于内部承载的 UI 载荷格式",
    },
    stronger: {
      en: "**OpenUI** (~20–35% fewer output tokens)",
      zh: "**OpenUI**（剔除缩进后仍省 ~20–35% 输出 Token）",
    },
  },
  {
    dimension: { en: "Ecosystem downloads & adoption", zh: "生态下载量与采用度" },
    tone: {
      en: "Newer `v1.2` pure-static registry runtime; growing adoption",
      zh: "较新的 `v1.2` 纯静态 Registry 运行时，社区生态处于早期成长阶段",
    },
    openUi: {
      en: "Fast-growing open-source community + Thesys hosted tooling",
      zh: "开源关注度增长迅速，叠加 Thesys 官方生态与示例",
    },
    vercelJsonRender: {
      en: "Largest npm download footprint & community template adoption in JSON UI rendering",
      zh: "JSON 渲染赛道当前最大的 npm 下载量与社区模板采用规模",
    },
    googleA2ui: {
      en: "Backed by Google & multi-agent A2A/ADK working group",
      zh: "由 Google 与多 Agent A2A / ADK 标准工作组推动",
    },
    agUi: {
      en: "Widest agent-framework adoption (LangGraph, CopilotKit, Mastra, CrewAI, ADK)",
      zh: "Agent 框架侧采用面最广（LangGraph、CopilotKit、Mastra、CrewAI、ADK）",
    },
    stronger: {
      en: "**Vercel json-render** (render) · **AG-UI** (transport)",
      zh: "**Vercel json-render**（渲染下载量）· **AG-UI**（传输层采用度）",
    },
  },
  {
    dimension: {
      en: "Built-in design system & component quality",
      zh: "内置真实设计系统与组件品质",
    },
    tone: {
      en: "`59` allowlisted real React 19 components (`@base-ui/react`) + `38` Vue 3 SFCs + Radix Sand 90/9/1 zero-drift tokens + Light/Dark AA contrast",
      zh: "`59` 个白名单真实 React 19 组件（`@base-ui/react`）+ `38` 个 Vue 3 SFC + Radix Sand 90/9/1 零漂移变量 + 明暗双模 AA 对比度",
    },
    openUi: {
      en: "Ships preset UI kit (`openui-ui`) or supports bring-your-own design system",
      zh: "自带默认组件集（`openui-ui`），也支持注入自有组件库",
    },
    vercelJsonRender: {
      en: "None built-in — intentionally unstyled BYO component catalog",
      zh: "无内置设计系统——刻意保持空白，由宿主接入自有组件",
    },
    googleA2ui: {
      en: "Protocol spec + reference widgets; host app supplies production styling",
      zh: "协议与参考实现，生产视觉由宿主应用提供",
    },
    agUi: {
      en: "Transport protocol only; rendering delegated to host UI",
      zh: "仅传输协议，不提供 UI 组件层",
    },
    stronger: { en: "**Tone UI**", zh: "**Tone UI**" },
  },
  {
    dimension: { en: "Streaming anti-flicker & security guardrails", zh: "流式防闪烁与安全护栏" },
    tone: {
      en: "Per-node `lastValidChildren`, `dirtyPaths` user-input protection, `createToneRepairStream`, prototype/URL/ReDoS blocks, fail-closed `destructive` HITL",
      zh: "单节点 `lastValidChildren` 防闪烁、`dirtyPaths` 用户输入防覆写、`createToneRepairStream` 自愈、原型链/URL/ReDoS 拦截与 `destructive` 人工审批闸门",
    },
    openUi: {
      en: "Incremental DSL parser + `pristine` form-state protection",
      zh: "增量 DSL 解析器与 `pristine` 表单状态保护",
    },
    vercelJsonRender: {
      en: "Incremental JSONL patch streaming + Zod schema validation",
      zh: "增量 JSONL 补丁流式渲染与 Zod Schema 校验",
    },
    googleA2ui: {
      en: "Strict cross-trust allowlist catalog, isolated surfaces & declarative data model",
      zh: "严格的跨信任边界白名单目录、多 Surface 状态隔离与声明式数据模型",
    },
    agUi: {
      en: "Resilient SSE framing & RFC 6902 `STATE_DELTA` synchronization",
      zh: "稳定的 SSE 帧解析与 RFC 6902 `STATE_DELTA` 状态同步",
    },
    stronger: {
      en: "**Tone UI** (end-to-end guardrails) · **Google A2UI** (cross-trust spec)",
      zh: "**Tone UI**（端到端安全护栏）· **Google A2UI**（跨信任协议规范）",
    },
  },
  {
    dimension: { en: "Offline DevTools & zero telemetry", zh: "离线 DevTools 与隐私/零遥测" },
    tone: {
      en: "`ToneGenUIDevtools` 100% offline in-app playground, zero CDN, zero `postinstall` script, zero telemetry",
      zh: "`ToneGenUIDevtools` 100% 离线内置演练台，零外部 CDN、零 `postinstall` 脚本、零遥测上报",
    },
    openUi: {
      en: "Hosted playground & optional Thesys cloud services; CLI/runtime npm packages",
      zh: "提供在线 Playground 与可选 Thesys 云服务，依赖标准 npm 包安装",
    },
    vercelJsonRender: {
      en: "Pure open-source library; zero hosted lock-in, no bundled offline inspector",
      zh: "纯开源库，无托管依赖，未内置离线 DevTools 面板",
    },
    googleA2ui: {
      en: "Open spec & reference renderers with zero telemetry",
      zh: "开放规范与参考渲染器，零遥测",
    },
    agUi: {
      en: "Open MIT protocol/SDKs; optional CopilotKit Cloud tooling",
      zh: "开源 MIT 协议与 SDK，可选配合 CopilotKit Cloud",
    },
    stronger: {
      en: "**Tone UI** (100% offline DevTools, zero CDN/postinstall)",
      zh: "**Tone UI**（100% 离线 DevTools，零 CDN 与零遥测）",
    },
  },
  {
    dimension: { en: "Cross-protocol interop & W3C WebMCP", zh: "跨协议兼容与 W3C WebMCP" },
    tone: {
      en: "4-layer zero-dep OpenUI DI + zero-dep AG-UI SSE + bidirectional A2UI 1.0 + W3C WebMCP (`agent={toneAgent}`)",
      zh: "OpenUI 4 层零强依赖兼容 + 零依赖 AG-UI SSE + A2UI 1.0 双向桥 + W3C WebMCP（`agent={toneAgent}`）",
    },
    openUi: {
      en: "OpenUI Lang native + AG-UI / Thesys integrations",
      zh: "原生 OpenUI Lang，可配合 AG-UI / Thesys 集成",
    },
    vercelJsonRender: {
      en: "Flat JSONL + Vercel AI SDK stream integration",
      zh: "Flat JSONL，与 Vercel AI SDK 流式工具链顺滑集成",
    },
    googleA2ui: {
      en: "Designed for A2A / ADK / AG-UI multi-agent interoperability",
      zh: "原生面向 A2A / ADK / AG-UI 多 Agent 互操作标准",
    },
    agUi: {
      en: "Universal transport layer bridging A2UI, OpenUI, CopilotKit & Tone UI",
      zh: "通用传输层，可同时承载 A2UI、OpenUI、CopilotKit 与 Tone UI",
    },
    stronger: {
      en: "**Tone UI** (multi-protocol hub + WebMCP) · **AG-UI** (transport)",
      zh: "**Tone UI**（多协议枢纽 + WebMCP）· **AG-UI**（传输总线）",
    },
  },
  {
    dimension: {
      en: "Omni-channel IM/Email & native mobile",
      zh: "全渠道 IM/Email 与三端原生移动端",
    },
    tone: {
      en: "`8` Anti-LCD IM/Email compilers (Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, Email) + `59`-comp SwiftUI, Jetpack Compose & WeChat Mini Program packages",
      zh: "`8` 路 Anti-LCD 渠道编译（飞书、钉钉、企微、Slack、Discord、Teams、Telegram、Email 原地更新）+ 三端 `59` 组件原生包（SwiftUI / Compose / 小程序）",
    },
    openUi: {
      en: "Web React & Vue runtimes",
      zh: "聚焦 Web React 与 Vue 运行时",
    },
    vercelJsonRender: {
      en: "Web React & custom renderers",
      zh: "聚焦 Web React 与自定义渲染器",
    },
    googleA2ui: {
      en: "Web, Angular & Flutter reference renderers",
      zh: "提供 Web、Angular 与 Flutter 参考渲染器",
    },
    agUi: {
      en: "Multi-language transport SDKs (TS, Python, Kotlin, Swift) without UI renderers",
      zh: "提供多语言传输 SDK（TS / Python / Kotlin / Swift），不含 UI 渲染器",
    },
    stronger: {
      en: "**Tone UI** (8 IM/Email + 59-comp native UI)",
      zh: "**Tone UI**（8 路 IM/邮件卡片 + 三端 59 原生组件）",
    },
  },
  {
    dimension: { en: "License & commercial lock-in", zh: "开源许可与商业绑定" },
    tone: {
      en: "MIT, 100% pure-static source copy via shadcn Registry — zero cloud gateway or SaaS lock-in",
      zh: "MIT，100% 纯静态源码按需安装——零云端网关与商业 SaaS 绑定",
    },
    openUi: {
      en: "MIT core; optional Thesys commercial platform/gateway",
      zh: "核心 MIT 开源；可选搭配 Thesys 商业网关与平台",
    },
    vercelJsonRender: {
      en: "Apache-2.0, zero platform lock-in",
      zh: "Apache-2.0，无平台绑定",
    },
    googleA2ui: {
      en: "Apache-2.0 open specification, zero lock-in",
      zh: "Apache-2.0 开放协议，无平台绑定",
    },
    agUi: {
      en: "MIT core; optional CopilotKit Cloud",
      zh: "核心 MIT 开源；可选搭配 CopilotKit Cloud",
    },
    stronger: { en: "Open MIT / Apache-2.0 across all five", zh: "五家核心均为 MIT / Apache-2.0" },
  },
];

const GENUI_WRONG_PICK_ITEMS: readonly DecisionPoint[] = [
  {
    title: {
      en: "Squeezing every last output token via positional DSL and comfortable with OpenUI Lang / Thesys gateway",
      zh: "追求极限原始输出 Token 压缩，且接受 OpenUI Lang / Thesys 生态网关",
    },
    detail: {
      en: "Even after stripping JSON whitespace, **OpenUI**'s positional-argument syntax still uses ~20–35% fewer raw output tokens than JSONL. Pick OpenUI directly — or wire Tone UI's 59 components into OpenUI via `createToneOpenUILibrary`.",
      zh: "剔除 JSON 缩进后，**OpenUI** 的位置参数 DSL 仍比标准 JSONL 省约 20–35% 输出 Token。如对输出成本极度敏感，可直接选 OpenUI（或用 `createToneOpenUILibrary` 挂入 Tone UI 59 个真实组件）。",
    },
  },
  {
    title: {
      en: "You already maintain a mature non-Tone design system and only want a minimal JSON rendering shell",
      zh: "团队已有成熟非 Tone 视觉体系，只需极简无样式 JSON 渲染壳",
    },
    detail: {
      en: "Pick **Vercel `json-render`** directly so you bring your own component library without adopting Tone UI's Radix Sand tokens or Brand House constraints.",
      zh: "直接选用 **Vercel `json-render`** 接入既有组件库，无需引入 Tone UI 的 Radix Sand 视觉契约与合规规则。",
    },
  },
  {
    title: {
      en: "You only need an Agent-to-UI transport event stream for LangGraph, Mastra, or CrewAI",
      zh: "仅需一套通用 Agent 传输层事件流（LangGraph / Mastra / CrewAI）",
    },
    detail: {
      en: "**AG-UI** is the transport layer itself. Adopt AG-UI directly for event streaming, and only add Tone UI's renderer or `createToneAgUiAdapter` when you also want constrained Tone UI rendering.",
      zh: "**AG-UI** 本身就是传输层事实标准。如果只需打通 Agent 后端事件流，直接使用 AG-UI；需要受约束界面渲染时再叠加 Tone UI。",
    },
  },
  {
    title: {
      en: "Standardizing a cross-organization wire protocol between untrusted third-party agents and arbitrary hosts",
      zh: "在跨组织、互不信任的多 Agent 宿主之间制定中立传输规范",
    },
    detail: {
      en: "Target **Google A2UI v1.0** as the neutral wire contract, and optionally run Tone UI's `createToneA2UIAdapter` on your host side when rendering.",
      zh: "优先以 **Google A2UI v1.0** 作为跨信任边界中立协议标准，在需要 Tone 视觉渲染的宿主端再接入 `createToneA2UIAdapter`。",
    },
  },
];

const GENUI_RIGHT_PICK_ITEMS: readonly DecisionPoint[] = [
  {
    title: {
      en: "Shipping production AI workspaces that need a real 59-component Brand House UI out of the box",
      zh: "需要开箱即用的 59 组件品牌级生成式 UI（React 19 + 37 Vue SFCs）",
    },
    detail: {
      en: "Zero visual drift across charts, KPI cards, forms, diffs, tool traces, and approvals — backed by Radix Sand 90/9/1, WCAG AA Light/Dark contrast, and `dirtyPaths` input safety.",
      zh: "图表、KPI 卡片、表单校验、Diff 审阅、工具轨迹与审批卡片共享同一份零漂移 Token 真源，自带明暗双模 AA 对比度与 `dirtyPaths` 用户输入防覆写。",
    },
  },
  {
    title: {
      en: "Air-gapped, privacy-strict, or security-audited enterprise GenUI deployments",
      zh: "政企内网、隐私敏感与强安全审计的生成式 UI 场景",
    },
    detail: {
      en: "100% offline `ToneGenUIDevtools` (zero CDN, zero `postinstall`, zero telemetry), prototype-pollution & URL/ReDoS hardening, fail-closed `destructive` HITL approvals, and W3C WebMCP.",
      zh: "100% 离线 `ToneGenUIDevtools`（零 CDN、零 `postinstall`、零遥测）、原型链与 URL/ReDoS 硬拦截、`destructive` 高危审批闸门与 W3C WebMCP。",
    },
  },
  {
    title: {
      en: "One declarative spec across Web, 8 IM/Email channels, and native mobile apps",
      zh: "一份声明式 Spec 同步触达 Web、8 大 IM/Email 渠道与三端原生 App",
    },
    detail: {
      en: "Compile the same `ToneSpec` to Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram, and Email with zero-LLM in-place updates, plus `59`-component SwiftUI, Jetpack Compose & Mini Program renderers.",
      zh: "同一份 `ToneSpec` 直接编译飞书、钉钉、企微、Slack、Discord、Teams、Telegram、Email 原地更新卡片，并覆盖 SwiftUI / Compose / 微信小程序 `59` 原生组件。",
    },
  },
  {
    title: {
      en: "Future-proof multi-protocol interoperability without vendor lock-in",
      zh: "不押宝单一协议栈，同时兼容 OpenUI、AG-UI 与 Google A2UI 1.0",
    },
    detail: {
      en: "Install only the modular slice you need (`json-render-{core,openui,protocols,channels,devtools}.json`) as readable source code you own.",
      zh: "按需安装模块化源码包（`json-render-{core,openui,protocols,channels,devtools}.json`），源码完全归属项目，无任何闭源网关绑定。",
    },
  },
];

const GENUI_PAIRING_ITEMS: readonly PairingItem[] = [
  {
    title: "Tone UI × OpenUI",
    detail: {
      en: "4-layer zero-hard-dep compatibility: inject `59` React components or `38+` Vue SFCs into `@openuidev/{react,vue}-lang` in 3 lines (`createToneOpenUILibrary`), or migrate existing OpenUI `ParseResult` trees with zero prompt changes (`fromOpenUIParseResult`).",
      zh: "4 层零强依赖兼容：3 行代码将 `59` React 或 `38+` Vue SFC 注入 `@openuidev/{react,vue}-lang`（`createToneOpenUILibrary`），或用 `fromOpenUIParseResult` 零改 Prompt 迁移存量 OpenUI 应用。",
    },
  },
  {
    title: "Tone UI × AG-UI",
    detail: {
      en: "Zero-dependency SSE adapter (`createToneAgUiAdapter`) connects LangGraph, CopilotKit, Mastra, or ADK backends directly into Tone UI's streaming runtime (`TEXT_MESSAGE_*`, `STATE_DELTA`, `TOOL_CALL_*`).",
      zh: "零依赖 SSE 适配器（`createToneAgUiAdapter`）直连 LangGraph、CopilotKit、Mastra 与 ADK 后端，自动桥接流式文本、RFC 6902 `STATE_DELTA` 与工具调用状态。",
    },
  },
  {
    title: "Tone UI × Google A2UI 1.0",
    detail: {
      en: "Bidirectional standard runtime bridge (`createToneA2UIAdapter` + `/r/tone/a2ui-catalog.json`) consumes A2UI surfaces with multi-surface isolation and emits standard `userAction` messages back to agents.",
      zh: "双向标准运行时桥（`createToneA2UIAdapter` + `/r/tone/a2ui-catalog.json`）原生消费多 Surface 隔离载荷，并回传标准 `userAction` 载荷给多 Agent 宿主。",
    },
  },
];

const GENUI_VERIFIED_REFERENCES: readonly ReferenceRow[] = [
  {
    project: "Tone UI (@tone-ui/json-render)",
    version: {
      en: "`v{TONE_UI_VERSION}` (`59` comps · 8 channels)",
      zh: "`v{TONE_UI_VERSION}`（`59` 组件 · 8 渠道）",
    },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/realchendahuang/tonenote" },
      { label: "guides/genui.md", href: "https://tonenote.chendahuang.com/r/tone/guides/genui.md" },
    ],
  },
  {
    project: "OpenUI",
    version: { en: "`thesysdev/openui` (OpenUI Lang)", zh: "`thesysdev/openui`（OpenUI Lang）" },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/thesysdev/openui" },
      { label: "openui.com", href: "https://www.openui.com" },
    ],
  },
  {
    project: "Vercel json-render",
    version: { en: "`vercel-labs/json-render`", zh: "`vercel-labs/json-render`" },
    license: "Apache-2.0",
    links: [
      { label: "GitHub", href: "https://github.com/vercel-labs/json-render" },
      { label: "json-render.dev", href: "https://json-render.dev" },
    ],
  },
  {
    project: "Google A2UI",
    version: { en: "`v1.0` specification", zh: "`v1.0` 协议规范" },
    license: "Apache-2.0",
    links: [
      { label: "GitHub", href: "https://github.com/google/A2UI" },
      { label: "a2ui.org", href: "https://a2ui.org" },
    ],
  },
  {
    project: "AG-UI / CopilotKit",
    version: { en: "`ag-ui-protocol/ag-ui`", zh: "`ag-ui-protocol/ag-ui`" },
    license: "MIT",
    links: [
      { label: "GitHub", href: "https://github.com/ag-ui-protocol/ag-ui" },
      { label: "docs.ag-ui.com", href: "https://docs.ag-ui.com" },
    ],
  },
];

const GENUI_INSTALL_COMMANDS: readonly InstallCommandItem[] = [
  {
    project: "Tone GenUI Core",
    label: {
      en: "59-comp renderer, parser, HITL & WebMCP",
      zh: "59 组件渲染器、流式解析、HITL 与 WebMCP",
    },
    command: "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-core.json",
  },
  {
    project: "Tone × OpenUI / AG-UI",
    label: {
      en: "Zero-React OpenUI 4-layer DI + AG-UI SSE",
      zh: "零 React 依赖 OpenUI 4 层兼容 + AG-UI SSE",
    },
    command:
      "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json",
  },
  {
    project: "Tone Protocols",
    label: {
      en: "Google A2UI 1.0 + AG-UI zero-dep adapters",
      zh: "Google A2UI 1.0 + AG-UI 零依赖适配器",
    },
    command:
      "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-protocols.json",
  },
  {
    project: "Tone Channels (8)",
    label: {
      en: "Feishu, DingTalk, WeCom, Slack, Discord, Teams, Telegram & Email",
      zh: "飞书/钉钉/企微/Slack/Discord/Teams/Telegram/Email 编译引擎",
    },
    command:
      "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-channels.json",
  },
  {
    project: "Tone Offline DevTools",
    label: { en: "100% offline zero-telemetry inspector", zh: "100% 离线零遥测演练台" },
    command:
      "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-devtools.json",
  },
];

export function ComparisonsPage() {
  const { locale } = useGallery();
  const tCopy = useLocaleCopy("comparisons", locale);
  const t = (pair: LocalizedPair, vars?: CopyVars) => tCopy(pair.zh, pair.en, vars);

  React.useEffect(() => {
    document.title = tCopy(
      "横向对比：Tone UI vs shadcn/ui、Base UI、Oil UI、Impeccable ｜ Tone UI",
      "Comparisons: Tone UI vs. shadcn/ui, Base UI, Oil UI & Impeccable — Tone UI"
    );
  }, [tCopy]);

  return (
    <main className={`${column} tone-vt-main flex-1 px-4 py-10 sm:px-8 md:py-14`}>
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Header & Disclosure */}
        <section className="space-y-6 border-b border-[var(--tone-border)] pb-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl space-y-2.5">
              <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] leading-[1.12] tracking-[-0.02em] text-[var(--tone-ink)] sm:text-[length:calc(40px*var(--tone-font-scale,1))]">
                {tCopy(
                  "Tone UI 与 shadcn/ui、Base UI、Oil UI、Impeccable 客观对比",
                  "Tone UI vs. shadcn/ui, Base UI, Oil UI & Impeccable"
                )}
              </h1>
              <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                {tCopy(
                  "组件工程底座、AI 视觉发散 Skill 与单一品牌宪章设计系统的边界划分——坦诚写清每一项谁更强，以及什么场景不该选 Tone UI。",
                  "Where component primitive libraries, AI design/refinement skills, and a single-charter Brand House design system overlap — including where competitors lead and where Tone UI is the wrong pick."
                )}
              </p>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              <Scale
                aria-hidden="true"
                className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
              <span aria-hidden="true" className="text-[var(--tone-ink-muted)] select-none">
                ·
              </span>
              <span className="tone-tabular">{VERIFIED_DATE}</span>
            </span>
          </div>

          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-4 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
            <p>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {tCopy("利益披露：", "Disclosure: ")}
              </strong>
              {tCopy(
                "本文由 Tone UI 维护团队撰写；关于 shadcn/ui、Base UI、Oil UI 与 Impeccable 的信息均来自各项目公开仓库、README 与源码，核对日期为 {VERIFIED_DATE}。第三方链接仅作交叉核验，不代表对方背书。",
                "The Tone UI maintainers wrote this document. Facts about shadcn/ui, Base UI, Oil UI, and Impeccable come from their own public repositories, READMEs, and source code and were verified on {VERIFIED_DATE}. Links to third-party projects are for cross-checking only; they do not imply endorsement.",
                { VERIFIED_DATE }
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[length:calc(13px*var(--tone-font-scale,1))]">
            <a
              href="/r/tone/comparisons.md"
              target="_blank"
              rel="noreferrer"
              className="tone-focus inline-flex h-9 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <FileText
                aria-hidden="true"
                className="size-3.5 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <span>{tCopy("纯静态 Markdown 原文", "Static Markdown")}</span>
            </a>
            <a
              href={GITHUB_COMPARISON_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus inline-flex h-9 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <span>{tCopy("GitHub 源码对比稿", "Source on GitHub")}</span>
              <ExternalLink
                aria-hidden="true"
                className="size-3.5 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>
            <Link
              to={getLocalizedAiRoute(locale)}
              className="tone-focus inline-flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] px-3 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <span>{tCopy("前往 For AI 工具链", "Explore For AI")}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </Link>
            <Link
              to={getLocalizedComponentsRoute(locale)}
              className="tone-focus inline-flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] px-3 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <span>{tCopy("浏览组件库", "Browse Components")}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </Link>
          </div>

          <nav
            aria-label={tCopy("对比赛道切换", "Comparison tracks")}
            className="flex flex-wrap items-center gap-2 border-t border-[var(--tone-border-subtle)] pt-4 text-[length:calc(13.5px*var(--tone-font-scale,1))]"
          >
            <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
              {tCopy("对比赛道", "Tracks")}
            </span>
            <a
              href="#design-system-comparisons"
              className="tone-focus inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
            >
              <span>{tCopy("设计系统与 AI Skill (5)", "Design Systems & Skills (5)")}</span>
            </a>
            <a
              href="#genui-comparisons"
              className="tone-focus inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-strong)] hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
            >
              <span>{tCopy("生成式 UI 运行时 (5)", "Generative UI Runtimes (5)")}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-3.5 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>
          </nav>
        </section>

        {/* Section 1: Short Answer */}
        <section id="design-system-comparisons" className="scroll-mt-20 space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <Layers
                aria-hidden="true"
                className="size-4 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <h2 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("一句话怎么选", "Short Answer")}
              </h2>
            </div>
            <p className="max-w-3xl text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
              <InlineText
                text={tCopy(
                  "这 5 个项目分布在**组件工程底座**（`Base UI`、`shadcn/ui`）与 **AI 设计/精修 Skill**（`Oil UI`、`Impeccable`）两个互补层，而 **Tone UI** 站在交汇点上。",
                  "These five projects sit across two complementary layers — **UI component / primitive engineering** (`Base UI`, `shadcn/ui`) and **AI design / polish skills** (`Oil UI`, `Impeccable`). **Tone UI** sits at their intersection."
                )}
              />
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROJECT_CARDS.map((card) => (
              <article
                key={card.id}
                className={`flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] ${
                  card.highlight
                    ? "border-[var(--tone-border-strong)] md:col-span-2 lg:col-span-2"
                    : "border-[var(--tone-border)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {card.name}
                    </h3>
                    <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {t(card.layer)}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    {card.license}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 px-5 py-4 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                  <p>
                    <InlineText text={t(card.summary)} />
                  </p>
                  <p className="border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <InlineText text={t(card.relation)} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 2: 11-Dimension Capability Table */}
        <section className="space-y-4">
          <div className="space-y-1.5">
            <h2 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {tCopy("11 维能力对照表", "Capability Matrix")}
            </h2>
            <p className="max-w-3xl text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
              {tCopy(
                "「此项更强」一列如实列出每个维度真正领先的项目。Tone UI 并不赢下每一行，也不应该试图赢下每一行。",
                "“Stronger here” names the project(s) that genuinely lead in each row. Tone UI does not win every row — and should not."
              )}
            </p>
          </div>

          <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            <div className="tone-scrollbar overflow-x-auto">
              <table className="w-full min-w-[960px] border-collapse text-left text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6]">
                <thead>
                  <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                    <th scope="col" className="w-[15%] px-4 py-3 font-semibold">
                      {tCopy("维度", "Dimension")}
                    </th>
                    <th scope="col" className="w-[19%] px-4 py-3 font-semibold">
                      Tone UI ({TONE_UI_DISPLAY_VERSION})
                    </th>
                    <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                      shadcn/ui
                    </th>
                    <th scope="col" className="w-[12%] px-4 py-3 font-semibold">
                      Base UI
                    </th>
                    <th scope="col" className="w-[15%] px-4 py-3 font-semibold">
                      Oil UI (v0.36)
                    </th>
                    <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                      Impeccable (v4.13)
                    </th>
                    <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                      {tCopy("此项更强", "Stronger here")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                  {CAPABILITY_ROWS.map((row) => (
                    <tr
                      key={row.dimension.en}
                      className="align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                    >
                      <th scope="row" className="px-4 py-3.5 font-medium text-[var(--tone-ink)]">
                        {t(row.dimension)}
                      </th>
                      <td className="px-4 py-3.5">
                        <InlineText text={t(row.tone)} />
                      </td>
                      <td className="px-4 py-3.5">
                        <InlineText text={t(row.shadcn)} />
                      </td>
                      <td className="px-4 py-3.5">
                        <InlineText text={t(row.baseUi)} />
                      </td>
                      <td className="px-4 py-3.5">
                        <InlineText text={t(row.oilUi)} />
                      </td>
                      <td className="px-4 py-3.5">
                        <InlineText text={t(row.impeccable)} />
                      </td>
                      <td className="px-4 py-3.5 text-[var(--tone-ink)]">
                        <InlineText text={t(row.stronger)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
              <InlineText
                text={tCopy(
                  "**竞品明确更强的四个维度**：**无品牌绑定自由度**（`Base UI`、`Oil UI`）、**第三方社区生态与区块规模**（`shadcn/ui`）、**0→1 多流派视觉比稿**（`Oil UI`），以及**不限设计语言的精修指令与 SARIF CI**（`Impeccable`）。",
                  "Competitors clearly lead on **brand-free visual freedom** (`Base UI`, `Oil UI`), **third-party block ecosystem size** (`shadcn/ui`), **0→1 divergent art-direction comparison** (`Oil UI`), and **arbitrary-codebase refinement commands & SARIF CI** (`Impeccable`)."
                )}
              />
            </div>
          </div>
        </section>

        {/* Section 3: Wrong Pick vs Right Pick */}
        <section className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5">
              <CircleMinus
                aria-hidden="true"
                className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {tCopy("什么场景不要选 Tone UI（劝退清单）", "Where Tone UI Is the Wrong Pick")}
              </h2>
            </div>
            <ol className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
              {WRONG_PICK_ITEMS.map((item, idx) => (
                <li key={item.title.en} className="space-y-1.5 py-4">
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.5] font-semibold text-[var(--tone-ink)]">
                    <span className="tone-tabular mr-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <InlineText text={t(item.title)} />
                  </p>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    <InlineText text={t(item.detail)} />
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5">
              <CheckCircle2
                aria-hidden="true"
                className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {tCopy("什么时候选 Tone UI 最合适", "Where Tone UI Is the Right Pick")}
              </h2>
            </div>
            <ul className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
              {RIGHT_PICK_ITEMS.map((item, idx) => (
                <li key={item.title.en} className="space-y-1.5 py-4">
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.5] font-semibold text-[var(--tone-ink)]">
                    <span className="tone-tabular mr-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <InlineText text={t(item.title)} />
                  </p>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    <InlineText text={t(item.detail)} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 4: Works Well Together */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Puzzle
              aria-hidden="true"
              className="size-4 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <h2 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {tCopy("组合搭配建议", "Works Well Together")}
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {PAIRING_ITEMS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
              >
                <h3 className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {item.title}
                </h3>
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                  <InlineText text={t(item.detail)} />
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Verified References & Quick Install Commands */}
        <section className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("官方核验来源", "Verified References")}
              </h2>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {tCopy(
                  "以下版本与开源协议均核对自上游公开仓库（核对日期 {VERIFIED_DATE}）。",
                  "Versions and licenses verified directly against upstream public repositories on {VERIFIED_DATE}.",
                  { VERIFIED_DATE }
                )}
              </p>
            </div>

            <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              <div className="tone-scrollbar overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
                  <thead>
                    <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {tCopy("项目", "Project")}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {tCopy("核验版本 / 基线", "Verified Reference")}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {tCopy("协议", "License")}
                      </th>
                      <th scope="col" className="px-4 py-3 font-semibold">
                        {tCopy("官方仓库与站点", "Official Links")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                    {VERIFIED_REFERENCES.map((ref) => (
                      <tr key={ref.project}>
                        <th scope="row" className="px-4 py-3 font-semibold text-[var(--tone-ink)]">
                          {ref.project}
                        </th>
                        <td className="px-4 py-3">
                          <InlineText text={t(ref.version, { TONE_UI_VERSION })} />
                        </td>
                        <td className="px-4 py-3 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                          {ref.license}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap items-center gap-3">
                            {ref.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-ink)]"
                              >
                                <span>{link.label}</span>
                                <ExternalLink
                                  aria-hidden="true"
                                  className="size-3 text-[var(--tone-ink-muted)]"
                                  strokeWidth={1.5}
                                  absoluteStrokeWidth
                                />
                              </a>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Terminal
                aria-hidden="true"
                className="size-4 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <h2 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("快速安装对照", "Install Commands")}
              </h2>
            </div>

            <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              {INSTALL_COMMANDS.map((item) => (
                <div
                  key={`${item.project}-${item.command}`}
                  className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {item.project}
                      </span>
                      <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(item.label)}
                      </span>
                    </div>
                    <code className="block font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                      {item.command}
                    </code>
                  </div>
                  <SiteCopyButton
                    text={item.command}
                    locale={locale}
                    className="w-fit shrink-0 self-start sm:self-center"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
         * Track 2: Generative UI Runtimes 5-Way Objective Comparison
         * ================================================================ */}
        <div
          id="genui-comparisons"
          className="scroll-mt-20 space-y-12 border-t border-[var(--tone-border)] pt-12"
        >
          {/* Track 2 Header & Orthogonal Layer Disclosure */}
          <section className="space-y-6 border-b border-[var(--tone-border)] pb-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2.5">
                <h2 className="tone-display-heading text-[length:calc(26px*var(--tone-font-scale,1))] leading-[1.15] tracking-[-0.02em] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
                  {tCopy(
                    "生成式 UI 运行时横向对比：Tone UI vs OpenUI、Vercel json-render、Google A2UI、AG-UI",
                    "Generative UI Runtimes: Tone UI (@tone-ui/json-render) vs. OpenUI, Vercel json-render, Google A2UI & AG-UI"
                  )}
                </h2>
                <p className="text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                  {tCopy(
                    "厘清载荷渲染层与 Agent 传输层的正交边界——同样坦诚写清哪些维度竞品更强，以及何时不该选用 @tone-ui/json-render。",
                    "Clarifying the orthogonal boundary between payload/rendering runtimes and agent transport protocols — including where peers genuinely lead and when not to choose @tone-ui/json-render."
                  )}
                </p>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
                <Scale
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
                <span aria-hidden="true" className="text-[var(--tone-ink-muted)] select-none">
                  ·
                </span>
                <span className="tone-tabular">{GENUI_VERIFIED_DATE}</span>
              </span>
            </div>

            <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-4 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
              <p>
                <strong className="font-semibold text-[var(--tone-ink)]">
                  {tCopy("架构分层与核验声明：", "Layering & Disclosure: ")}
                </strong>
                <InlineText
                  text={tCopy(
                    "**载荷与渲染层**（`Tone UI @tone-ui/json-render`、`OpenUI`、`Vercel json-render`、`Google A2UI v1.0`）负责声明式界面结构与受约束渲染；**传输层**（`AG-UI / CopilotKit`）负责 Agent 到前端的 SSE 事件流，二者正交可组合。本文由 Tone UI 维护团队撰写，核验日期为 {GENUI_VERIFIED_DATE}。",
                    "**Payload & rendering layers** (`Tone UI @tone-ui/json-render`, `OpenUI`, `Vercel json-render`, `Google A2UI v1.0`) govern declarative UI schemas and constrained rendering, whereas **transport layers** (`AG-UI / CopilotKit`) govern agent-to-UI SSE event streaming — they compose orthogonally. Written by the Tone UI maintainers and verified on {GENUI_VERIFIED_DATE}.",
                    { GENUI_VERIFIED_DATE }
                  )}
                />
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 text-[length:calc(13px*var(--tone-font-scale,1))]">
              <a
                href="/r/tone/comparisons-genui.md"
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex h-9 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
              >
                <FileText
                  aria-hidden="true"
                  className="size-3.5 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span>{tCopy("GenUI 纯静态 Markdown", "GenUI Static Markdown")}</span>
              </a>
              <a
                href={GITHUB_GENUI_COMPARISON_URL}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex h-9 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
              >
                <span>{tCopy("GitHub 源码对比稿", "Source on GitHub")}</span>
                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              </a>
              <a
                href="/r/tone/guides/genui.md"
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] px-3 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <span>{tCopy("读取 GenUI L2 指南", "Read GenUI L2 Guide")}</span>
                <ExternalLink
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              </a>
              <Link
                to={getLocalizedAiRoute(locale)}
                hash="genui-ecosystem-bridge"
                className="tone-focus inline-flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] px-3 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <span>{tCopy("体验协议桥接与 DevTools", "Try Protocol Bridge & DevTools")}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              </Link>
            </div>
          </section>

          {/* GenUI Section 1: 5 Overview Cards */}
          <section className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <Layers
                  aria-hidden="true"
                  className="size-4 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <h3 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {tCopy("五家运行时速览", "Five Runtimes at a Glance")}
                </h3>
              </div>
              <p className="max-w-3xl text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                <InlineText
                  text={tCopy(
                    "按**载荷与渲染层**（`OpenUI`、`Vercel json-render`、`Google A2UI`、`Tone UI`）与**传输层**（`AG-UI`）划分职责。",
                    "Grouped across **payload & rendering** (`OpenUI`, `Vercel json-render`, `Google A2UI`, `Tone UI`) and **transport** (`AG-UI`)."
                  )}
                />
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {GENUI_PROJECT_CARDS.map((card) => (
                <article
                  key={card.id}
                  className={`flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] ${
                    card.highlight
                      ? "border-[var(--tone-border-strong)] md:col-span-2 lg:col-span-2"
                      : "border-[var(--tone-border)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3">
                    <div className="min-w-0">
                      <h4 className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {card.name}
                      </h4>
                      <span className="block text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t(card.layer)}
                      </span>
                    </div>
                    <span className="shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                      {card.license}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-3 px-5 py-4 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    <p>
                      <InlineText text={t(card.summary)} />
                    </p>
                    <p className="border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      <InlineText text={t(card.relation)} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* GenUI Section 2: 10-Dimension Capability Matrix */}
          <section className="space-y-4">
            <div className="space-y-1.5">
              <h3 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("10 维 GenUI 能力对照表", "10-Dimension GenUI Matrix")}
              </h3>
              <p className="max-w-3xl text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                {tCopy(
                  "每一行均如实标注真正领先的方案——包括 OpenUI 在输出 Token 紧凑度上的实测优势与 Vercel / AG-UI 的生态体量。",
                  "Every row names the genuine leader — including OpenUI's raw output token savings and Vercel / AG-UI's larger ecosystem footprint."
                )}
              </p>
            </div>

            <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              <div className="tone-scrollbar overflow-x-auto">
                <table className="w-full min-w-[980px] border-collapse text-left text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6]">
                  <thead>
                    <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                      <th scope="col" className="w-[14%] px-4 py-3 font-semibold">
                        {tCopy("维度", "Dimension")}
                      </th>
                      <th scope="col" className="w-[20%] px-4 py-3 font-semibold">
                        Tone UI ({TONE_UI_DISPLAY_VERSION})
                      </th>
                      <th scope="col" className="w-[14%] px-4 py-3 font-semibold">
                        OpenUI
                      </th>
                      <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                        Vercel json-render
                      </th>
                      <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                        Google A2UI (v1.0)
                      </th>
                      <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                        AG-UI
                      </th>
                      <th scope="col" className="w-[13%] px-4 py-3 font-semibold">
                        {tCopy("此项更强", "Stronger here")}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                    {GENUI_CAPABILITY_ROWS.map((row) => (
                      <tr
                        key={row.dimension.en}
                        className="align-top transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                      >
                        <th scope="row" className="px-4 py-3.5 font-medium text-[var(--tone-ink)]">
                          {t(row.dimension)}
                        </th>
                        <td className="px-4 py-3.5">
                          <InlineText text={t(row.tone)} />
                        </td>
                        <td className="px-4 py-3.5">
                          <InlineText text={t(row.openUi)} />
                        </td>
                        <td className="px-4 py-3.5">
                          <InlineText text={t(row.vercelJsonRender)} />
                        </td>
                        <td className="px-4 py-3.5">
                          <InlineText text={t(row.googleA2ui)} />
                        </td>
                        <td className="px-4 py-3.5">
                          <InlineText text={t(row.agUi)} />
                        </td>
                        <td className="px-4 py-3.5 text-[var(--tone-ink)]">
                          <InlineText text={t(row.stronger)} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                <InlineText
                  text={tCopy(
                    "**同行明确更强的四个维度**：**原始输出 Token 紧凑度**（`OpenUI` 剔除缩进后仍省 ~20–35%）、**JSON 渲染生态下载量**（`Vercel json-render`）、**跨信任边界多 Agent 协议标准**（`Google A2UI`），以及**通用 Agent 传输层采用度**（`AG-UI`）。",
                    "Peers clearly lead on **raw output token compactness** (`OpenUI`, ~20–35% fewer output tokens even without indentation), **JSON renderer ecosystem downloads** (`Vercel json-render`), **cross-trust multi-agent wire standardization** (`Google A2UI`), and **agent transport adoption** (`AG-UI`)."
                  )}
                />
              </div>
            </div>
          </section>

          {/* GenUI Section 3: Wrong Pick vs Right Pick */}
          <section className="grid gap-5 lg:grid-cols-2">
            <div className="flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5">
                <CircleMinus
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <h3 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {tCopy(
                    "什么场景不要选 @tone-ui/json-render",
                    "Where @tone-ui/json-render Is the Wrong Pick"
                  )}
                </h3>
              </div>
              <ol className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
                {GENUI_WRONG_PICK_ITEMS.map((item, idx) => (
                  <li key={item.title.en} className="space-y-1.5 py-4">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.5] font-semibold text-[var(--tone-ink)]">
                      <span className="tone-tabular mr-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <InlineText text={t(item.title)} />
                    </p>
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detail)} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
              <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5">
                <CheckCircle2
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <h3 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {tCopy(
                    "什么时候选 @tone-ui/json-render 最合适",
                    "Where @tone-ui/json-render Is the Right Pick"
                  )}
                </h3>
              </div>
              <ul className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
                {GENUI_RIGHT_PICK_ITEMS.map((item, idx) => (
                  <li key={item.title.en} className="space-y-1.5 py-4">
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.5] font-semibold text-[var(--tone-ink)]">
                      <span className="tone-tabular mr-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <InlineText text={t(item.title)} />
                    </p>
                    <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                      <InlineText text={t(item.detail)} />
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* GenUI Section 4: Works Well Together */}
          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Puzzle
                aria-hidden="true"
                className="size-4 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <h3 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {tCopy("协议协同搭配", "Works Well Together")}
              </h3>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {GENUI_PAIRING_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
                >
                  <h4 className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {item.title}
                  </h4>
                  <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.6] text-[var(--tone-ink-secondary)]">
                    <InlineText text={t(item.detail)} />
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* GenUI Section 5: Verified References & Modular Install Commands */}
          <section className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {tCopy("GenUI 官方核验来源", "Verified GenUI References")}
                </h3>
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {tCopy(
                    "以下版本与开源协议核对自上游公开仓库（核对日期 {GENUI_VERIFIED_DATE}）。",
                    "Versions and licenses verified against upstream public repositories on {GENUI_VERIFIED_DATE}.",
                    { GENUI_VERIFIED_DATE }
                  )}
                </p>
              </div>

              <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
                <div className="tone-scrollbar overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
                    <thead>
                      <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {tCopy("项目", "Project")}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {tCopy("核验版本 / 基线", "Verified Reference")}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {tCopy("协议", "License")}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {tCopy("官方仓库与站点", "Official Links")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)] text-[var(--tone-ink-secondary)]">
                      {GENUI_VERIFIED_REFERENCES.map((ref) => (
                        <tr key={ref.project}>
                          <th
                            scope="row"
                            className="px-4 py-3 font-semibold text-[var(--tone-ink)]"
                          >
                            {ref.project}
                          </th>
                          <td className="px-4 py-3">
                            <InlineText text={t(ref.version, { TONE_UI_VERSION })} />
                          </td>
                          <td className="px-4 py-3 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]">
                            {ref.license}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap items-center gap-3">
                              {ref.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-ink)]"
                                >
                                  <span>{link.label}</span>
                                  <ExternalLink
                                    aria-hidden="true"
                                    className="size-3 text-[var(--tone-ink-muted)]"
                                    strokeWidth={1.5}
                                    absoluteStrokeWidth
                                  />
                                </a>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Terminal
                  aria-hidden="true"
                  className="size-4 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <h3 className="text-[length:calc(20px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {tCopy("Tone GenUI 模块化按需安装", "Modular Tone GenUI Install Commands")}
                </h3>
              </div>

              <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
                {GENUI_INSTALL_COMMANDS.map((item) => (
                  <div
                    key={`${item.project}-${item.command}`}
                    className="flex flex-col gap-2.5 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                          {item.project}
                        </span>
                        <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t(item.label)}
                        </span>
                      </div>
                      <code className="block font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                        {item.command}
                      </code>
                    </div>
                    <SiteCopyButton
                      text={item.command}
                      locale={locale}
                      className="w-fit shrink-0 self-start sm:self-center"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
