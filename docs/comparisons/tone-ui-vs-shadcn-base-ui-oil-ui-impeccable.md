# Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable

English · [中文摘要](#中文摘要) · Web: [tonenote.chendahuang.com/en/comparisons](https://tonenote.chendahuang.com/en/comparisons) · [中文版](https://tonenote.chendahuang.com/zh/comparisons)

**Companion comparison (Generative UI runtimes)**: [Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](/r/tone/comparisons-genui.md)

> **Disclosure.** The Tone UI maintainers wrote this document. Facts about shadcn/ui, Base UI, Oil UI, and Impeccable come from their own public repositories, READMEs, and source code and were verified on **2026-12-16** (Tone UI specs synced to `v1.3.0` on **2026-12-20**). Links to third-party projects are for cross-checking only; they do not imply endorsement. Tone UI directly builds on Base UI and shadcn Registry protocols, and gratefully acknowledges engineering inspiration from Oil UI and Impeccable ([full acknowledgments](https://tonenote.chendahuang.com/en/about#acknowledgments)).

## Short answer

These five projects sit across two complementary layers — **UI component / primitive engineering** (`Base UI`, `shadcn/ui`) and **AI design / polish skills** (`Oil UI`, `Impeccable`). **Tone UI** sits at their intersection as an opinionated, pure-static Brand House design system built for both human engineers and coding agents:

- **Base UI (`@base-ui/react`)** gives you unstyled, accessible headless React primitives when you want total control over your own visual language. *(Tone UI's React 19 tier builds directly on Base UI.)*
- **shadcn/ui** gives you the largest open-source copy-paste React component ecosystem and the open Registry protocol for arbitrary Tailwind styling. *(Tone UI distributes its React 19 and Vue 3 components through the shadcn v3 / shadcn-vue registry protocols.)*
- **Oil UI** is an AI UI/UX design skill focused on 0→1 aesthetic exploration — deriving a fresh art direction per product, putting 3 genuinely distinct directions side-by-side on one offline HTML page on request, and reviewing real desktop/phone screenshots.
- **Impeccable** is a design-system-agnostic refinement skill and CLI (`24` targeted commands plus `detect --sarif` for CI) built to audit and polish existing interfaces without forcing a specific token palette.
- **Tone UI (`v1.3.0`)** is a single-charter, zero-drift Brand House design system (90/9/1 Pure Architectural Neutral `#ffffff`/`#0a0a0b` canvas with `sand` optional preset, Pure Ink & OKLCH accents, Apple G² squircles, solid-first surfaces with opt-in `.tone-glass-media` glass, self-hosted bilingual typography) compiled from one TypeScript schema to React 19, Vue 3, Vanilla CSS, Svelte 5 contracts, 6 native mobile/cross-platform token bridges, a 59-component constrained Generative UI runtime (`@tone-ui/json-render`), and an offline coding-agent skill (`tone.mjs`) with 24 static + 16 visual + 12 motion checks.

## Capability table

**Stronger here** names the project(s) that genuinely lead in each row. Tone UI does not win every row — and should not.

| Dimension | Tone UI (`v1.3.0`) | shadcn/ui | Base UI (`@base-ui/react`) | Oil UI (`v0.36.0` OS / Pro) | Impeccable (`v4.13`) | Stronger here |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Primary role** | Complete Brand House design system + multi-framework components + AI skill & offline auditor | Copy-paste component collection + open Registry protocol | Unstyled accessible React primitives | 0→1 UI/UX art-direction, comparison & blind-review Agent Skill | Command-driven UI refinement Skill + CI `detect` CLI | Different jobs |
| **Price & license** | Free, MIT (100% open source) | Free, MIT | Free, MIT | OS: Free, MIT · Pro: `$19.99 / ¥99` one-time | Free, Apache-2.0 | Free MIT/Apache options |
| **Brand-free visual freedom** | Low — intentionally enforces Pure Architectural Neutral 90/9/1 (`sand` optional preset), `400/500/600` weights, `>= 12px`, solid-first surfaces | High — arbitrary Tailwind styling & theming | Highest — zero built-in styling | Highest — derives a bespoke visual world per product | High — adapts to any existing design system | **Base UI / Oil UI** |
| **Community ecosystem & third-party blocks** | Growing (`234` registry items, `223` manifest items, `194` live docs pages: `147` components + `47` patterns, `38` Vue SFCs, `10` blocks) | Largest third-party Registry & block ecosystem in React | Maintained by MUI team; core primitive focus | `141` public gallery examples + companion skills | `24` refinement commands & vocabulary | **shadcn/ui** |
| **0→1 multi-aesthetic direction exploration** | Not for divergent art styles — provides OKLCH accent/canvas presets & offline `tone.mjs compare` for Before/After, Light/Dark & theme presets | Theme color preview | None | 3 genuinely distinct visual directions on one offline HTML page on request | Live mode swaps element variants on a running page | **Oil UI** |
| **Design-system-agnostic refinement & CI SARIF** | Enforces Tone UI's own `--tone-*` charter (`TONE-001`–`TONE-024`, `tone.mjs fix`, `init --gate`) | None | None | Screenshot review & brownfield paths (Pro); no SARIF CLI | `24` commands (`critique`, `audit`, `polish`, etc.) + `detect --sarif` for any codebase | **Impeccable** *(arbitrary styles)* / **Tone UI** *(Tone charter)* |
| **Real-browser visual & motion verification** | Zero-Playwright Node 22+ CDP `tone.mjs verify [--motion]` (16 `TONE-VIS-*` + 12 `TONE-MOT-*`, `--review-pack`, `--steps`) + zero-dep `tone-inspector.js` | None built-in | None built-in | Zero-Playwright Node 22+ CDP `shoot.mjs` + `oil-motion-effect` `motion_check.mjs` + blind reviewer | `detect` scans rendered pages (Chrome/Edge) | **Oil UI & Tone UI** *(different scopes)* |
| **Multi-framework & native single-schema parity** | Single TS schema → React 19 Full, Vue 3 (`38` SFCs), Vanilla CSS/ESM, Svelte 5 CSS/Contracts, W3C DTCG, Figma, SwiftUI, Compose, WeChat WXSS | React-first (separate community Vue/Svelte ports) | React only | Framework-agnostic Markdown & HTML workflow | Framework-agnostic Markdown & CLI | **Tone UI** |
| **AI progressive disclosure & constrained GenUI** | 4-level ETag-cached `L0`–`L3` docs, 3-file blind critic isolation, `@tone-ui/sdk`, `59`-component `@tone-ui/json-render`, A2UI 1.0, AG-UI, OpenUI, WebMCP & IM/Email compilers | `llms.txt` & MCP registry tooling | Docs / `llms.txt` | Lean on-demand `references/` & isolated blind review | On-demand skill commands | **Tone UI** |
| **Runtime & tool dependencies** | Static CSS/docs: zero deps. Offline `tone.mjs`: Node 18+ (zero npm deps). Optional CDP `verify`: Node 22+ + local Chrome/Edge (fallback: `tone-inspector.js`) | Node/TS + Tailwind + Radix or Base UI | React only (`@base-ui/react`) | Markdown core; Python 3.10+ for comparison page; Node 22+ + Chrome/Edge for screenshots | `npx` installer + engine binary; Chrome/Edge for `detect` | **Base UI / shadcn/ui** *(runtime)* |
| **Primary install command** | Agent setup (prompt-first): `https://tonenote.chendahuang.com/en/ai`<br>Optional shell: `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh \| sh`<br>React: `pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json` | `npx shadcn@latest init` | `npm install @base-ui/react` | `npx skills add oil-oil/oil-ui --skill oil-ui` | `npx impeccable install` | — |

Competitors clearly lead on **brand-free visual freedom** (`Base UI`, `Oil UI`), **third-party block ecosystem size** (`shadcn/ui`), **0→1 divergent art-direction comparison** (`Oil UI`), and **arbitrary-codebase refinement commands & SARIF CI** (`Impeccable`).

## Where Tone UI is the wrong pick

Do **not** pick Tone UI in these five scenarios:

- **One-off art-directed brand campaigns where every site needs a different aesthetic world.** Tone UI is deliberately opinionated: Pure Architectural Neutral (`#ffffff`/`#0a0a0b`, `90/9/1`, with `sand` optional preset), locked `400/500/600` weights, `>= 12px` typography, Apple G² corners, and zero decorative card blur. If you want editorial serif drama, retro posters, 3D hero scenes, or 3 divergent aesthetics side by side, **Oil UI** is built for that.
- **Teams with an existing proprietary brand language that only need accessible React primitives.** Install **`@base-ui/react`** directly instead of fighting Tone UI's visual tokens and compliance rules.
- **Projects that prioritize the widest marketplace of drop-in community marketing templates.** **shadcn/ui** has years of third-party community blocks and arbitrary theme freedom.
- **Polishing a legacy non-Tone app without migrating to `--tone-*` tokens, or running style-agnostic SARIF CI gates.** Tone UI's 24 static rules (`TONE-001`–`TONE-024`) check compliance with Tone's semantic token contract. For style-agnostic polish commands or SARIF output, **Impeccable** is a direct fit.
- **Throwaway 30-second sketches where design-system consistency does not matter.** A plain Tailwind prompt or a minimal single-file skill (`frontend-design`) adds less ceremony.

## Where Tone UI is the right pick

Choose Tone UI when you want **human teams and AI coding agents to ship consistent, calm, production applications over months** without visual drift:

- **Long-lived SaaS workbenches, dashboards, docs, and AI Agent Studios** across React 19, Vue 3, Vanilla HTML, or native iOS / Android / Mini Program sharing one zero-drift token schema.
- **AI-assisted migrations that must not stop at the homepage** — `tone.mjs scan --write-plan`, deterministic `tone.mjs fix --write`, offline `tone.mjs audit --align --receipt`, zero-Playwright CDP `tone.mjs verify [--motion]`, and 3-file blind review isolation (`review-dispatch` → `critic` / `ux-walkthrough`).
- **Constrained Generative UI in production** — `@tone-ui/json-render` (`59` allowlisted components, compact TS-signature prompts, streaming self-healing repair, fail-closed approval for `destructive` actions, W3C WebMCP, Google A2UI 1.0, AG-UI, OpenUI, and native IM/Email card compilers).
- **Bilingual EN + CJK products** needing self-hosted MiSans VF / HarmonyOS Sans / OPPO Sans 4.0 presets paired with Instrument Sans, Inter v4.1 `opsz`, and IBM Plex Mono with calibrated tracking and tabular figures.

## Works well together

These tools are not mutually exclusive:

- **Tone UI + Base UI**: Tone UI's React 19 Full Tier is built directly on `@base-ui/react` (`render` polymorphism, zero `@radix-ui/*`).
- **Tone UI + shadcn CLI**: Register `"@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"` in `components.json` and install Tone primitives alongside standard shadcn workflows.
- **Tone UI + Oil UI**: Use **Tone UI** for your main multi-screen product workspace and AI studio where consistency matters; use **Oil UI** when exploring bespoke visual art direction for an independent campaign microsite.

## Verified references & install commands

Facts verified against upstream repositories on **2026-12-16** (Tone UI synced to `v1.3.0` on **2026-12-20**):

| Project | Verified reference / version | License | Official repository / site |
| :--- | :--- | :--- | :--- |
| **Tone UI** | `v1.3.0` (`TN-BRAND-111`) | MIT | [github.com/realchendahuang/tonenote](https://github.com/realchendahuang/tonenote) · [tonenote.chendahuang.com](https://tonenote.chendahuang.com/en) |
| **shadcn/ui** | shadcn v3 CLI & Registry protocol | MIT | [github.com/shadcn-ui/ui](https://github.com/shadcn-ui/ui) · [ui.shadcn.com](https://ui.shadcn.com) |
| **Base UI** | `@base-ui/react` | MIT | [github.com/mui/base-ui](https://github.com/mui/base-ui) · [base-ui.com](https://base-ui.com) |
| **Oil UI** | `v0.36.0` (Open Source & Pro) | MIT (OS) / Commercial (Pro) | [github.com/oil-oil/oil-ui](https://github.com/oil-oil/oil-ui) · [ui.oiloil.org](https://ui.oiloil.org/en/) |
| **Impeccable** | `skill-v4.13.x` | Apache-2.0 | [impeccable.style](https://impeccable.style) |

```bash
# Tone UI — Agent setup (prompt-first): https://tonenote.chendahuang.com/en/ai
# Optional shell installer (Claude Code, Cursor, Codex, Antigravity, Windsurf, Cline, Roo, OpenCode)
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
# Tone UI — React 19 + Tailwind CSS v4 Registry
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
# Tone UI — Vue 3 / Nuxt Registry
npx shadcn-vue@latest add https://tonenote.chendahuang.com/r/tone-vue/base.json

# shadcn/ui
npx shadcn@latest init

# Base UI
npm install @base-ui/react

# Oil UI (Open Source / Pro)
npx skills add oil-oil/oil-ui --skill oil-ui
npx github:oil-oil/oil-cli install oil-ui-pro

# Impeccable
npx impeccable install
```

---

<a id="中文摘要"></a>

## 中文摘要

**姊妹对比文档（生成式 UI 运行时）**：[Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](/r/tone/comparisons-genui.md#中文摘要)

> **利益披露**：本文由 Tone UI 维护团队撰写；关于 shadcn/ui、Base UI、Oil UI 与 Impeccable 的信息均来自各项目公开仓库、README 与源码，核对日期为 **2026-12-16**（Tone UI 参数已于 **2026-12-20** 同步至 `v1.3.0`）。第三方链接仅作交叉核验，不代表对方背书。

### 一句话怎么选

这 5 个项目分布在**组件工程底座**（Base UI、shadcn/ui）与 **AI 设计/精修 Skill**（Oil UI、Impeccable）两个互补层，而 **Tone UI** 站在交汇点上：

- **Base UI（`@base-ui/react`）**：纯无样式、高无障碍 React 原语底座——适合已有成熟自有视觉体系、只要交互原语的团队（Tone UI 的 React 19 层本身就基于 Base UI）。
- **shadcn/ui**：生态最大、社区第三方区块最丰富的源码拷贝体系与 Registry 标准——适合需要海量模板与完全自由 Tailwind 定制的项目（Tone UI 直接兼容 shadcn v3 / shadcn-vue Registry 协议）。
- **Oil UI**：主打 0→1 艺术方向发散与真机截图盲审的 AI Skill——适合需要为不同品牌/营销落地页探索 3 套截然不同流派方案的场景。
- **Impeccable**：不绑定设计语言的 24 指令界面精修 Skill + `detect --sarif` CI 检测——适合在不更换既有设计系统的前提下给老项目做定向打磨与通用 CI 拦截。
- **Tone UI（`v1.3.0`）**：100% 开源、纯静态、单一品牌宪章（Pure Architectural Neutral `#ffffff`/`#0a0a0b` 90/9/1、`sand` 可选预设、纯墨与 OKLCH、Apple G² 连续圆角、实心优先 + 可选 `.tone-glass-media` 玻璃、双语自托管排印）的 AI-Native 设计系统——一份 TypeScript Schema 零漂移编译 React 19 / Vue 3（38 SFC）/ Vanilla / Svelte 5 契约 / 6 大原生端，并自带 `59` 组件受约束生成式 UI（`@tone-ui/json-render`）、`52` 条三层正交门禁与零 Playwright 原生 CDP 验收。

### 竞品明确更强的地方（坦诚让胜）

- **无品牌绑定自由度**：**Base UI**（完全无样式）与 **Oil UI**（一页一世界，按产品派生任意美学流派）更强。
- **社区生态与现成区块数量**：**shadcn/ui** 拥有 React 生态最大的第三方 Registry 与社区心智，无可替代。
- **0→1 多流派视觉比稿**：**Oil UI** 按需生成的 3 方向离线同屏对比页在艺术方向发散上更强（Tone UI 的 `tone.mjs compare` 服务于迁移前后对比、亮暗对拍与 6 套 OKLCH 主题横评，不做多流派发散）。
- **不限设计语言的精修命令与 SARIF CI**：**Impeccable** 的 24 条固定精修命令和 `detect --sarif` 对任意存量项目更直接。

### 什么场景不要选 Tone UI（劝退清单）

1. **每次都要换一种艺术流派的营销落地页 / 创意展览页**：Tone UI 刻意禁止重装饰、衬线标题、全屏玻璃与高饱和喧嚣；请选 **Oil UI** 或自由 Tailwind。
2. **团队已有成熟品牌视觉，只需要无样式无障碍 React 原语**：直接装 **`@base-ui/react`**，不必引入 Tone UI 的纯建筑中性 Token 与规范约束。
3. **首要诉求是海量社区现成营销区块与最大第三方生态**：请选 **shadcn/ui**。
4. **只想在不换设计系统的老项目里跑通用精修或 SARIF CI 门禁**：Tone UI 的 `TONE-001`–`TONE-024` 绑定 `--tone-*` 语义变量体系；请选 **Impeccable**。
5. **只要 30 秒画一个一次性草图且不关心长期一致性**：直接用普通 Tailwind 提示词或单文件轻 Skill（如 `frontend-design`）更轻快。

### 什么时候选 Tone UI 最合适

- 需要人类工程师与 AI 编程代理**长期协同维护高一致性、冷静克制的应用型产品与 AI 工作台**（SaaS 后台、文档协作、数据分析、Agent Studio）。
- 需要**一份 Token 真源覆盖多端**（React 19 / Vue 3 / Vanilla / SwiftUI / Compose / 微信小程序）且中英文双语排印开箱即用。
- 需要**确定性离线合规门禁 + 零 Playwright 原生 CDP 真机视觉/动效验证 + 三文件盲审隔离**，杜绝 AI 写到一半烂尾或自评作弊。
- 需要生产级受约束生成式 UI（`@tone-ui/json-render` 59 组件、A2UI / AG-UI / OpenUI / W3C WebMCP 与飞书/Slack/邮件原生卡片编译）。

### 快速安装对照

- **Tone UI（Agent 提示词优先接入）**：`https://tonenote.chendahuang.com/en/ai`（中文：[tonenote.chendahuang.com/zh/ai](https://tonenote.chendahuang.com/zh/ai) · 可选安装：`curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh`）
- **Tone UI（React 19 Registry）**：`pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json`
- **shadcn/ui**：`npx shadcn@latest init`
- **Base UI**：`npm install @base-ui/react`
- **Oil UI**：`npx skills add oil-oil/oil-ui --skill oil-ui`（Pro：`npx github:oil-oil/oil-cli install oil-ui-pro`）
- **Impeccable**：`npx impeccable install`

> **致谢说明**：Tone UI 底层直接构建于 **Base UI** 与 **shadcn** 开放协议之上，并在零 Playwright CDP 验收、运行时视觉/动效安检、三文件盲审隔离与诚实对比文档范式上深度借鉴了 **Oil UI** 与 **Impeccable**，特此致谢（完整致谢列表见 [README.zh-CN.md](https://github.com/realchendahuang/tonenote/blob/main/README.zh-CN.md#致谢与灵感来源) 与 [官网关于页](https://tonenote.chendahuang.com/zh/about#acknowledgments)）。
