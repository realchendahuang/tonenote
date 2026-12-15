<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI 品牌印章" />
  </picture>
</a>

# Tone UI

**面向 React 19、Vue 3、原生 CSS 与 AI 编程代理的纯静态、AI-Native 开源品牌设计系统。**

_简约不简单，克制不放肆 —— Radix Sand · 纯墨单色与 OKLCH · Apple G² 连续圆角 · 浮层专属纯 CSS 玻璃_

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://tonenote.chendahuang.com/zh">在线官网</a> ·
  <a href="https://tonenote.chendahuang.com/zh/components">组件台（188）</a> ·
  <a href="https://tonenote.chendahuang.com/zh/system">设计系统（40）</a> ·
  <a href="https://tonenote.chendahuang.com/zh/ai">给 AI 用</a> ·
  <a href="./CHANGELOG.md">更新日志</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Version-v1.0.0-1a1a17?style=flat-square" alt="Version v1.0.0" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh">
    <img src="https://img.shields.io/badge/Docs-tonenote.chendahuang.com-cc3a1d?style=flat-square" alt="在线文档" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh/components">
    <img src="https://img.shields.io/badge/React%2019-Tailwind%20v4%20%C2%B7%20Base%20UI-4e4d49?style=flat-square" alt="React 19 · Tailwind v4 · Base UI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/stargazers">
    <img src="https://img.shields.io/github/stars/realchendahuang/tonenote?style=flat-square&color=cc3a1d" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=1a1a17" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/zh">
  <img src="./docs/assets/demo-walkthrough.webp" alt="Tone UI 18 幕交互式演示" width="100%" />
</a>

<p>
  <sub>
    18 幕交互式现场演示 —— Apple G² 连续圆角、OKLCH 实时对比度、双语排印、浮层玻璃、触感控件、SVG 图表与 AI Agent 工作台 ·
    <a href="https://tonenote.chendahuang.com/zh">在线交互体验 ↗</a> ·
    <a href="./docs/assets/demo-walkthrough.mp4">观看 1080p 原画 MP4（2.3 MB）</a>
  </sub>
</p>

</div>

---

**Tone UI（`TN-BRAND-111`, v1.0）** 是 MIT 开源、**100% 纯静态**（零 Cloudflare Worker 运行时、零 SSR）的品牌设计系统，由单一零漂移 Token 真源（`packages/tokens/src/schema/`）确定性编译驱动。

体系以框架无关 Web Core（`@tone-ui/tokens`、`@tone-ui/css`、`@tonenote/core`、`@tone-ui/sdk`、`@tone-ui/json-render`）为底座，提供 **`React 19 + Tailwind CSS v4 + @base-ui/react + motion/react`** 完整层（零 Radix UI、零 WebGL2）、**Vue 3** 核心层、**原生移动端 Token 桥接**，以及内置 **24 条规则离线审计器**的 ETag 实时同步 Agent Skill。

---

## 核心特性

- **零漂移单一 Token 真源** — 一份 TypeScript Schema 确定性生成分层 CSS、Tailwind CSS v4 绑定、shadcn 主题变量、W3C DTCG 2025.10（`tokens.json`）、Figma Variables、SwiftUI、Jetpack Compose 与微信小程序 WXSS。
- **90 / 9 / 1 Radix Sand 暖中性基底 × 纯墨单色与 OKLCH** — 亮色 `#F7F7F5` 暖沙画布轻托 `#FFFFFF` 纸面卡片，暗色 `#111110` 暖炭黑逐层提亮至 `#191918` / `#222220` 并配顶部 `1px` 漫反射高光；默认纯墨单色（`obsidian`，AAA `>= 16:1`），附带 5 套人工校准开源色阶（`terracotta` / `cobalt` / `forest` / `indigo` / `crimson`）及任意 `#RRGGBB` 的实时 WCAG OKLCH 推导。
- **Apple G² 连续曲率与浮层专属纯 CSS 玻璃** — 矩形面板默认使用 `corner-shape: superellipse(1.75)`（配跨浏览器精确 Bézier 兜底 `getAppleSquirclePath`）与同心圆角定律 `R_inner = max(2px, R_outer - pad)`；布局面板保持实色零模糊，全站玻璃严格限定 **3 种浮层原语**（`.tone-glass-bar`、`.tone-glass-floating`、`.tone-glass-pill-active`），自动触发 5 重无障碍韧性降级。
- **自托管旗舰双语无衬线排印与空间路由转场** — `Instrument Sans` + `Inter v4.1 opsz` + 自托管旗舰中文字体预设（默认 **MiSans VF**，支持一键切换 **HarmonyOS Sans** / **OPPO Sans 4.0** / **系统原生**）+ `IBM Plex Mono`（`zero/ss03`），严格锁定 `400 / 500 / 600` 字重与 `>= 12px` 字号下限，提供三档密度（`compact | default | spacious`）及 View Transitions 空间路由转场（`180ms / 120ms`，同级 `0px` / 层级 `14px` 位移）。
- **零 Radix 多框架分层交付** — **110 个独立 L1 React 原子组件**、**14 组模块切片**、**10 套 L4 生产级页面 Blocks**、**37 个官方 Vue 3 SFC**、零构建 Vanilla CSS/ESM 运行时、无头 `@tone-ui/sdk`，以及 **26 组件** `@tone-ui/json-render` 受约束生成式 UI 渲染器。
- **人机双轨纯静态同源分发** — 为人类预渲染全站 **468 个纯静态 HTML 页面**（**40 项交互规范**、**188 项活体演示**）；为 AI 提供 4 级**渐进式披露**检索树（`L0`–`L3`）、零依赖浏览器可视化检查器 `tone-inspector.js`，以及 100% 离线执行 **24 条 RFC 2119 规则（`TONE-001`–`TONE-024`）** 的 `tone.mjs`。

---

## 快速开始

### React 19 + Tailwind CSS v4（`shadcn` v3 Registry）

```bash
# 1. 安装 L0 中性画布令牌（写入 src/styles/tone-tokens.css 与 src/styles/tone-tailwind.css）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. 可选：安装自托管字体包与精选静态 OKLCH 品牌色预设
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/terracotta.json

# 3. 按需安装单个 L1 原子组件（写入 src/components/ui/*.tsx）
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4. 可选：安装 L2–L4 模块切片、无头 SDK 或生成式 UI 引擎
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/shells.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json
```

在项目 `components.json` 中注册 `@tone` 命名空间后，可直接通过 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### AI 编程代理（ETag 实时同步 Skill 与离线 24 规则审计）

全局安装一次即可通过 HTTP `ETag`（`304 Not Modified`）与官网增量同步，按 L0–L2 渐进拉取极简卡片节省上下文，并可在本地离线推导 OKLCH 主题与执行合规审计：

```bash
# 一键全局安装（自动兼容 Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills）
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# 或通过 Agent Skills 开放发现协议（/.well-known/skills/index.json）
npx skills add https://tonenote.chendahuang.com

# 或通过 @tonenote/cli
npx @tonenote/cli skill install --global

# 本地离线执行 24 条 RFC 2119 合规审计（TONE-001–TONE-024）
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
```

### Vue 3 / Nuxt、Vanilla HTML 与原生端桥接

```bash
# Vue 3 / Nuxt 核心层（shadcn-vue：基础样式 + OKLCH Composables + SDK 适配层 + SFC）
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 原生端 Token 桥接（SwiftUI / Jetpack Compose / 微信小程序）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

零构建 Vanilla HTML/JS 项目可直接引入 [`/packs/tone/tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) 与 [`/packs/tone/tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js)（或 [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)），在根容器添加 `.tone-app` 即可启用。

---

## 界面一览

|               亮色模式（`#F7F7F5` Radix Sand）                |                 暗色模式（`#111110` 暖炭黑）                 |
| :-----------------------------------------------------------: | :----------------------------------------------------------: |
| ![Tone UI 首页亮色](./docs/assets/preview-overview-light.png) | ![Tone UI 首页暗色](./docs/assets/preview-overview-dark.png) |
|   _交互式首页（`/zh`）· 18 幕动态展台与 Apple G² 圆角蓝图_    |              _暖中性暗底 + 顶部 1px 漫反射高光_              |
| ![组件演示台亮色](./docs/assets/preview-components-light.png) | ![组件演示台暗色](./docs/assets/preview-components-dark.png) |
|  _组件演示台（`/zh/components`）· 188 项活体演示 Bento 展陈_  |      _110 独立原子 · 14 模块切片 · 10 套生产级 Blocks_       |
|  ![设计系统规范亮色](./docs/assets/preview-system-light.png)  |  ![设计系统规范暗色](./docs/assets/preview-system-dark.png)  |
|  _设计系统（`/zh/system/tokens`）· 5 大分组、40 项单点规范_   |           _实时 OKLCH 令牌链路与 6 套校准开源色板_           |
|    ![给 AI 用中心亮色](./docs/assets/preview-ai-light.png)    |    ![给 AI 用中心暗色](./docs/assets/preview-ai-dark.png)    |
|       _AI 协同中心（`/zh/ai`）· L0–L3 渐进式披露提示词_       |           _ETag 实时同步 Skill 与离线 24 规则审计_           |

---

## 多框架交付分层

| 技术栈 / 平台                  | 支持层级                        | 核心产物与入口                                                                                                                                                                                                                                          |
| :----------------------------- | :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **React 19 + Tailwind CSS v4** | **完整层（Full Tier）**         | **220 项 Registry 交付物**（**110 个独立原子 L1 UI** + 14 组 L2–L4 切片 + 10 套 Blocks + 主题字体预设）、`@tone-ui/sdk`（`/r/tone/sdk.json`）、`@tone-ui/json-render`（`/r/tone/json-render.json`）、`@base-ui/react` + `motion/react` + `lucide-react` |
| **Vue 3 / Nuxt**               | **核心层（Core Tier）**         | **37 个官方 Vue SFC** + 含实时 OKLCH `applyTheme` 的响应式 Composables + `@tone-ui/sdk` Vue 适配层（`/r/tone-vue/registry.json`、`/r/tone-vue/composables.json`、`/r/tone-vue/sdk.json`）                                                               |
| **Vanilla HTML / JS**          | **核心运行时（Core Runtime）**  | 分层纯 CSS（`/packs/tone/tone.css`、`/packs/tone/tone.min.css`）、零构建浏览器 ESM 运行时（`/packs/tone/tone-vanilla.js`、`/packs/tone/tone-sdk.js`）、视觉检查器（`/packs/tone/tone-inspector.js`）、Tone DOM Contract v1（`/r/tone/contracts.json`）  |
| **Svelte 5**                   | **CSS & 契约蓝图（Blueprint）** | 复用 `tone.css` / `tone.min.css` + `tone-sdk.js` + `Tone DOM Contract v1`（`/r/tone/stacks/svelte.md`、`/r/tone/contracts.json`；暂未发布官方 `.svelte` 组件包）                                                                                        |
| **iOS / Android / 微信小程序** | **原生 Token 桥接**             | SwiftUI（`/r/tone/native/ToneTokens.swift`）、Jetpack Compose（`/r/tone/native/ToneTheme.kt`）、微信小程序 WXSS（`/r/tone/native/tone.wxss`）                                                                                                           |

---

## L0–L4 五层 React 架构

| 层级                            | 定位                                                       | Registry 交付                                                                                                                                  | 代表能力                                                                                                                                                                                                                                                                                                                                                         |
| :------------------------------ | :--------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L0 · Foundations**            | 建筑中性画布、OKLCH 令牌、密度、排印、图标、动效与无头 SDK | `base.json`、`theme.json`、`themes/*.json`、`fonts*.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json`、`sdk.json` | Radix Sand + 纯墨单色与 OKLCH 语义色、三档 Density、Instrument Sans / Inter v4.1 / MiSans VF / IBM Plex Mono、`ToneIcon`（1.5px 等宽 + 24 动效图标 + 32 跨端映射）、`@tone-ui/sdk`                                                                                                                                                                               |
| **L1 · Atomic Primitives**      | 零 Radix、零 WebGL2 的 Base UI 原子件                      | **110 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json`                                                                             | `ToneButton`（6 变体 `primary/secondary/ghost/destructive/link/accent` + 锁宽 Loading）、`ToneStatefulButton`、`ToneSwitch`、`ToneSlider`、`ToneCheckbox`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCommandDialog`、`ToneSelect`、`ToneCard`、`TonePageTransition`、`ToneTreeView`、`ToneFileDropzone`、`ToneRichTextEditor`、`ToneWheelPicker` 等 |
| **L2 · Overlay Glass & Shells** | 纯 CSS 浮层玻璃、流体交互与跨端壳层                        | `glass.json`、`fluid.json`、`shells.json`、`mobile.json`                                                                                       | `ToneGlass`、`ToneGlassPill`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneSlideToConfirm`、`ToneFluidTray`、`ToneDynamicPill`、`ToneSelectionToolbar`、`ToneAppShell`、`ToneBottomTabBar`、`ToneFloatingDock`                                                                                                                                                |
| **L3 · Vertical Domain Kits**   | 垂直业务套件与受约束生成式 UI                              | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json`、`json-render.json`                            | SaaS 工作台套件、AI Agent Studio（`ArtifactCanvas` / `ChatThread` / `ToolCallCard` / `DiffViewer` / `StreamMarkdown`）、色盲友好 SVG 图表、TanStack 虚拟网格、`@tone-ui/json-render` 26 组件生成式渲染器                                                                                                                                                         |
| **L4 · Production Blocks**      | 端到端业务页面模板                                         | `blocks.json`（**10 套业务 Blocks**）                                                                                                          | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock`                                                                                          |

---

## AI-Native 静态端点与设计工具交换

| 能力面                        | 标准纯静态端点                                                                                                                                                                                                                                                                                                                                                                                                   |
| :---------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **渐进式披露入口（L0 → L2）** | [`/r/tone/start.md`](https://tonenote.chendahuang.com/r/tone/start.md) · [`/r/tone/lite.md`](https://tonenote.chendahuang.com/r/tone/lite.md) · [`/r/tone/slug-index.json`](https://tonenote.chendahuang.com/r/tone/slug-index.json) · [`/r/tone/recipes/index.md`](https://tonenote.chendahuang.com/r/tone/recipes/index.md) · [`/r/tone/api/<slug>.md`](https://tonenote.chendahuang.com/r/tone/api/button.md) |
| **完整 AI 索引与宪法（L3）**  | [`/llms.txt`](https://tonenote.chendahuang.com/llms.txt) · [`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md)                                                                                                            |
| **合规规则与运行时检查器**    | [`/r/tone/audit-rules.json`](https://tonenote.chendahuang.com/r/tone/audit-rules.json)（`TONE-001`–`TONE-024`）· [`/packs/tone/tone-inspector.js`](https://tonenote.chendahuang.com/packs/tone/tone-inspector.js) · [`/.well-known/skills/index.json`](https://tonenote.chendahuang.com/.well-known/skills/index.json)                                                                                           |
| **无头 SDK 与生成式 UI 目录** | [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js) · [`/r/tone/catalog.json`](https://tonenote.chendahuang.com/r/tone/catalog.json) · [`/r/tone/a2ui-catalog.json`](https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json) · [`/r/tone/contracts.json`](https://tonenote.chendahuang.com/r/tone/contracts.json)                                                            |
| **设计工具交换格式**          | [`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json)（W3C DTCG 2025.10）· [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json)                                                                                                                                                                                                 |

---

## 仓库结构

```text
tonenote/
├── packages/
│   ├── tokens/         # 唯一设计 Token Schema（色板、层级、玻璃、几何与校验）
│   ├── core/           # 框架无关 TS 内核（OKLCH 引擎、24 规则审计器、DOM 契约）
│   ├── css/            # 框架无关纯 CSS @layer 组件配方与裸 HTML 重力底座
│   ├── sdk/            # 无头交互行为、React/Vue/Vanilla 适配层与 Agent/WebMCP 桥接
│   ├── json-render/    # 26 组件受约束生成式 UI 引擎与 Google A2UI 导出器
│   ├── vanilla/        # 零构建渐进增强浏览器 ESM 运行时
│   ├── vue/            # Vue 3 / Nuxt 核心层（37 个官方 SFC + Composables）
│   └── cli/            # @tonenote/cli 命令行（浏览、拉取与全局安装 Skill）
├── registry/
│   └── systems/brands/tone/
│       ├── styles/     # 模块化 CSS 真源（00-layers.css .. 07-a11y-print.css）
│       ├── modules/    # React L0–L4 组件源码真源（ui/*.tsx、切片与 Blocks）
│       ├── DESIGN.md   # 品牌设计宪法与 RFC 2119 红线
│       └── SKILL.md    # AI Agent 技能宪法与工作流规范
├── apps/web/           # 纯静态官网、40 项设计规范、188 组件演示台与 Playwright 门禁套件
├── scripts/            # Token 编译、Registry 打包、渐进式文档生成与 SSG 预渲染管线
└── docs/               # 架构蓝图与 README 视觉资产
```

---

## 本地开发与质量门禁

环境要求：**Node.js `>= 22`** 与 **pnpm `>= 10`**。

```bash
pnpm install
pnpm run dev                         # 构建 Registry 并启动本地文档工作台
pnpm run build:registry              # 编译 Token Schema、CSS 模块、Registry 与 AI 文档
pnpm run validate:registry -- --strict  # 严格校验零漂移、Schema 与 RFC 2119 红线
pnpm run check                       # 双重类型检查（tsrs + tsc）+ oxlint + oxfmt + Vitest
pnpm run build                       # 生产构建 + 468 路由纯静态 SSG 预渲染
pnpm run verify:visual               # 真实浏览器物理渲染门禁（亮暗双模 × 桌面/移动）
pnpm run verify:snapshots            # 黄金视觉快照回归门禁
pnpm run deploy                      # 完整构建 + 严格校验 + 视觉门禁 + Cloudflare 上线
```

---

## 文档与参考

- **在线官网与活体文档**：[tonenote.chendahuang.com/zh](https://tonenote.chendahuang.com/zh)（[English](https://tonenote.chendahuang.com/en)）
- **品牌设计宪法**：[registry/systems/brands/tone/DESIGN.md](./registry/systems/brands/tone/DESIGN.md)
- **零漂移架构蓝图**：[docs/08-zero-drift-architecture.md](./docs/08-zero-drift-architecture.md)
- **框架无关架构设计**：[docs/07-framework-agnostic-architecture.md](./docs/07-framework-agnostic-architecture.md)
- **版本演进与废弃策略**：[CHANGELOG.md](./CHANGELOG.md)
- **贡献指南**：[CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)（[English](./CONTRIBUTING.md)）

---

## 参与贡献

欢迎提交 Issue、设计规范建议与 Pull Request。提交前请阅读 [CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md) —— 所有 PR 均会经过 [CI](https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml) 的严格零漂移校验、双重 TypeScript 检查、单元测试、Playwright E2E、真实浏览器对比度/对齐门禁与黄金快照回归验证。

---

## Star History

<a href="https://www.star-history.com/#realchendahuang/tonenote&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=realchendahuang/tonenote&type=Date" />
  </picture>
</a>

---

## License

采用 [MIT License](./LICENSE) 开源。
