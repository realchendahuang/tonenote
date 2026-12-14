<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI 品牌印章" />
  </picture>
</a>

# Tone UI

**纯静态、AI-Native 开源品牌设计系统 · 简约不简单，克制不放肆**

_Radix Sand × 纯墨单色与 OKLCH 90/9/1 · Apple G² 连续圆角 · Base UI + Tailwind CSS v4 · 渐进式披露 Agent Skill_

[English](./README.md) · **简体中文** · [在线官网](https://tonenote.chendahuang.com/zh) · [设计系统（40 项规范）](https://tonenote.chendahuang.com/zh/system) · [组件台（188 演示）](https://tonenote.chendahuang.com/zh/components) · [设计宪法](./registry/systems/brands/tone/DESIGN.md)

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh">
    <img src="https://img.shields.io/badge/Docs-tonenote.chendahuang.com-bc5215?style=flat-square" alt="在线文档" />
  </a>
  <a href="./CHANGELOG.md">
    <img src="https://img.shields.io/badge/Version-v12.0-1a1a17?style=flat-square" alt="Version v12.0" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh/components">
    <img src="https://img.shields.io/badge/Stack-React%2019%20%C2%B7%20Tailwind%20v4%20%C2%B7%20Base%20UI-4e4d49?style=flat-square" alt="React 19 · Tailwind v4 · Base UI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/stargazers">
    <img src="https://img.shields.io/github/stars/realchendahuang/tonenote?style=flat-square&color=bc5215" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=1a1a17" alt="MIT License" />
  </a>
</p>

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI 首页预览" width="100%" />
  </picture>
</a>

</div>

---

**Tone UI（`TN-BRAND-111`, v12.0）** 是 MIT 开源、**100% 纯静态**（零 Cloudflare Worker 运行时、零 SSR）的品牌设计系统，建立在零漂移 Token 真源（`packages/tokens/src/schema/`）与框架无关 Web Core（`@tone-ui/tokens` + `@tone-ui/css` + `@tonenote/core` + `@tone-ui/sdk` + `@tone-ui/json-render`）之上，完整层基于 **`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`**（零 Radix UI，零 WebGL2 DOM 快照包袱）。

以 **90% Radix Sand 暖中性建筑骨架 + 9% 单色排印层级 + 1% 纯墨单色 / OKLCH 品牌点睛色** 打造克制耐看的界面，并从单一真源确定性交付 **shadcn/ui v3 Registry**、**shadcn-vue Registry**、**W3C DTCG 2025.10**、**Figma Variables JSON**、**SwiftUI / Jetpack Compose / 微信小程序原生桥接**，以及自带 **24 条规则离线审计 CLI（`tone.mjs`）** 的渐进式披露实时同步 Agent Skill。

---

## 实机预览

|               亮色模式（`#F7F7F5` Radix Sand）                |                 暗色模式（`#111110` 暖炭黑）                 |
| :-----------------------------------------------------------: | :----------------------------------------------------------: |
| ![Tone UI 首页亮色](./docs/assets/preview-overview-light.png) | ![Tone UI 首页暗色](./docs/assets/preview-overview-dark.png) |
|                _交互式首页总览与浮层精工玻璃_                 |              _暖中性暗底 + 顶部 1px 漫反射高光_              |
|  ![设计系统规范亮色](./docs/assets/preview-system-light.png)  |  ![设计系统规范暗色](./docs/assets/preview-system-dark.png)  |
|     _设计系统（`/system`）· 5 大分组、40 项单点特性规范_      |          _实时 OKLCH 强调色切换与 Surface 层次解剖_          |
| ![组件演示台亮色](./docs/assets/preview-components-light.png) | ![组件演示台暗色](./docs/assets/preview-components-dark.png) |
|         _组件演示台（`/components`）· 188 项活体演示_         |        _110 独立原子 · 模块切片 · 10 套生产级 Blocks_        |

---

## 核心哲学与五大签名

> **宪章：简约不简单，克制不放肆（Plain architectural neutral panels for layouts; pure CSS refined glass strictly on overlays; 90/9/1 Radix Sand × Pure Ink Monochrome & OKLCH restraint; zero redundant explanatory copy.）**

1. **90/9/1 Radix Sand 暖中性基底 × 纯墨单色默认与 OKLCH 引擎**
   - 亮色 `#F7F7F5` 暖沙画布轻托 `#FFFFFF` 纸面卡片，暗色 `#111110` 暖炭黑逐层提亮至 `#191918` / `#222220`；默认采用**纯墨单色（`obsidian`）**强调（`#1A1A17` / `#EEEEEC`，AAA `>= 16:1`），同时提供 **5 套人工校准开源色阶**（赤陶 `terracotta` / 钴蓝 `cobalt` / 苍松 `forest` / 深靛 `indigo` / 绯红 `crimson`）以及 `@tonenote/core` 对任意 `#RRGGBB` 的实时 OKLCH WCAG 校验推导。
2. **锁定 Apple G² 连续曲率（Squircle）与同心圆角定律**
   - 矩形面板、控件与无字母依赖 Brand House 印章统一使用 `corner-shape: superellipse(1.75)`（配合 `getAppleSquirclePath` 跨浏览器精确 Bézier 兜底），锁定单一 5 阶圆角阶梯（`6 / 10 / 16 / 22 / 9999px`）与同心圆角公式 `R_inner = max(2px, R_outer - pad)`；胶囊、开关与头像始终保持纯圆弧 `round`。
3. **三档信息密度（Density）、3 种浮层专属纯 CSS 玻璃与 5 重韧性降级**
   - 容器级 `[data-tone-density="compact" | "default" | "spacious"]` 统一调节控件高、行距与卡片留白，配 6 档响应式断点与 8 阶 Z-Index 体系（`0..80`）。
   - 布局面板坚守实色零模糊（亮色 Shadow-Border 轮廓影 + 暗色 `1px` 顶部漫反射高光）；全站严格限定 **3 种浮层专属纯 CSS 玻璃**（`.tone-glass-bar`、`.tone-glass-floating`、`.tone-glass-pill-active`），自动适配 `data-tone-surface="solid"`、`prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast: more`、`forced-colors` 与 `@media print`。
4. **大厂可变双语无衬线排印、空间路由转场与微感官工艺**
   - `Instrument Sans` + `Inter v4.1 opsz` + 自托管旗舰中文字体方案（默认小米 **MiSans VF**，支持一键切换华为鸿蒙 **HarmonyOS Sans** / **OPPO Sans 4.0** / **系统原生**）+ `IBM Plex Mono`（`zero/ss03`），100% 舒展比例、严格锁定 `400 / 500 / 600` 字重与 `>= 12px` 字号下限，默认 `15px` 正文（支持 `data-tone-font-size="13|14|15|16"`）。
   - 按钮锁宽防抖 Loading、双层 `:focus-visible` 焦点环、View Transitions 空间路由转场（`TonePageTransition`：`180ms / 120ms`，同级 `0px` / 层级 `14px` 位移）、中文 IME `isComposing` 护栏、`formatToneNumber`（真减号 `−`、空值 `—`、中文 `万`/`亿`）以及默认静音 Opt-in 的 Web Audio 微声学。
5. **人机双轨纯静态同源交付（Human + AI-Native）**
   - **人类读**：5 大分组、**40 项交互式单点特性规范** [系统（/zh/system）](https://tonenote.chendahuang.com/zh/system) 与 **188 项活体演示** [组件台（/zh/components）](https://tonenote.chendahuang.com/zh/components) —— 全站 **468 个页面全部编译期预渲染为纯静态 HTML**（零 Worker、零 SSR）。
   - **AI 读**：4 级**渐进式披露**检索树（`L0 /r/tone/start.md`、`L1 /r/tone/lite.md`、`/r/tone/slug-index.json`、`L2 /r/tone/api/<slug>.md`、6 套黄金页面配方、`L3 /r/tone/docs/<slug>.md` 与 `/packs/tone/DESIGN.md`）、ETag 实时同步全局 Agent Skill（`/.well-known/skills/index.json` + `/skill/install.sh`）、内置 **24 条 RFC 2119 规则（`TONE-001`–`TONE-024`）** 的离线 `tone.mjs` CLI、零依赖浏览器可视化检查器 `tone-inspector.js`、`@tone-ui/sdk`、`@tone-ui/json-render` 双目录（`/r/tone/catalog.json`、`/r/tone/a2ui-catalog.json`）、W3C DTCG `tokens.json` 与 `figma-variables.json`。

---

## 多框架交付分层

| 技术栈 / 平台                  | 支持层级                        | 核心产物与入口                                                                                                                                                                                                                                         |
| :----------------------------- | :------------------------------ | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4** | **完整层（Full Tier）**         | **110 个独立原子 L1 UI** + L2–L4 模块切片（`/r/tone/registry.json`）、`@tone-ui/sdk`（`/r/tone/sdk.json`）、`@tone-ui/json-render`（`/r/tone/json-render.json`）、`@base-ui/react` + `motion/react` + `lucide-react`                                   |
| **Vue 3 / Nuxt**               | **核心层（Core Tier）**         | **37 个官方 Vue SFC** + 含实时 OKLCH `applyTheme` 的响应式 Composables + `@tone-ui/sdk` Vue 适配层（`/r/tone-vue/registry.json`、`/r/tone-vue/composables.json`、`/r/tone-vue/sdk.json`）                                                              |
| **Vanilla HTML / JS**          | **核心运行时（Core Runtime）**  | 分层纯 CSS（`/packs/tone/tone.css`、`/packs/tone/tone.min.css`）、零构建浏览器 ESM 运行时（`/packs/tone/tone-vanilla.js`、`/packs/tone/tone-sdk.js`）、视觉检查器（`/packs/tone/tone-inspector.js`）、Tone DOM Contract v1（`/r/tone/contracts.json`） |
| **Svelte 5**                   | **CSS & 契约蓝图（Blueprint）** | 复用 `tone.css` / `tone.min.css` + `tone-sdk.js` + `Tone DOM Contract v1`（`/r/tone/stacks/svelte.md`、`/r/tone/contracts.json`；暂未发布官方 `.svelte` 组件包）                                                                                       |
| **iOS / Android / 微信小程序** | **原生 Token 桥接**             | SwiftUI（`/r/tone/native/ToneTokens.swift`）、Jetpack Compose（`/r/tone/native/ToneTheme.kt`）、微信小程序 WXSS（`/r/tone/native/tone.wxss`）                                                                                                          |

---

## L0–L4 五层 React 架构

| 层级                            | 定位                                                       | Registry 交付                                                                                                                                  | 代表能力                                                                                                                                                                                                                                                                                                                                   |
| :------------------------------ | :--------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L0 · Foundations**            | 建筑中性画布、OKLCH 令牌、密度、排印、图标、动效与无头 SDK | `base.json`、`theme.json`、`themes/*.json`、`fonts*.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json`、`sdk.json` | Radix Sand + 纯墨单色与 OKLCH 语义色、三档 Density、Instrument Sans / Inter v4.1 / MiSans VF / IBM Plex Mono、`ToneIcon`（1.5px 等宽 + 24 动效图标 + 32 跨端映射）、`@tone-ui/sdk`                                                                                                                                                         |
| **L1 · Atomic Primitives**      | 零 Radix、零 WebGL2 的 Base UI 原子件                      | **110 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json`                                                                             | `ToneButton`（6 变体 `primary/secondary/ghost/destructive/link/accent` + 锁宽 Loading）、`ToneSwitch`、`ToneSlider`、`ToneCheckbox`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCommandDialog`、`ToneSelect`、`ToneCard`、`TonePageTransition`、`ToneTreeView`、`ToneFileDropzone`、`ToneRichTextEditor`、`ToneWheelPicker` 等 |
| **L2 · Refined Glass & Shells** | 纯 CSS 浮层玻璃、流体交互与跨端壳层                        | `glass.json`、`fluid.json`、`shells.json`、`mobile.json`                                                                                       | `ToneGlass`、`ToneGlassPill`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneSlideToConfirm`、`ToneActionButton`、`ToneAppShell`、`ToneBottomTabBar`、`ToneFloatingDock`                                                                                                                                                                  |
| **L3 · Vertical Domain Kits**   | 垂直业务套件与受约束生成式 UI                              | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json`、`json-render.json`                            | SaaS 工作台套件、AI Agent Studio（`ArtifactCanvas` / `ChatThread` / `ToolCallCard` / `DiffViewer` / `StreamMarkdown`）、色盲友好 SVG 图表、TanStack 虚拟网格、`@tone-ui/json-render` 26 组件生成式渲染器                                                                                                                                   |
| **L4 · Production Blocks**      | 端到端业务页面模板                                         | `blocks.json`（**10 套业务 Blocks**）                                                                                                          | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock`                                                                    |

---

## 快速接入

### 1. shadcn/ui v3 Registry（React 19 推荐）

```bash
# 1) 安装 L0 中性画布令牌（写入 src/styles/tone-tokens.css 与 src/styles/tone-tailwind.css）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) 可选：安装自托管字体包与精选静态 OKLCH 品牌主题预设（或用 `tone.mjs theme` 离线生成任意 #RRGGBB）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/themes/terracotta.json

# 3) 按需安装任意单个 L1 原子组件（写入 src/components/ui/*.tsx）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4) 按需安装 L2–L4 切片、无头 SDK 或生成式 UI 引擎
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/sdk.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json
```

在项目 `components.json` 中配置命名空间后可直接按 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### 2. Vue 3 / Nuxt（`shadcn-vue`）与原生端 Token 桥接

```bash
# Vue 3 核心层（基础样式 + 含实时 OKLCH applyTheme 的 Composables + SDK 适配层 + SFC）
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

### 3. 实时同步 Agent Skill、渐进式披露与离线 24 规则审计

一次安装到本机，AI 自动通过 HTTP `ETag`（`304` 增量校验）与官网同步最新规范，按 L0–L2 渐进拉取极简卡片节省上下文，并可在本地 100% 离线执行全部 **24 条 RFC 2119 合规规则（`TONE-001`–`TONE-024`）**：

```bash
# 一键全局安装（自动兼容 Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills）
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# 或通过 Agent Skills 开放发现协议（/.well-known/skills/index.json）
npx skills add https://tonenote.chendahuang.com

# 或通过 @tonenote/cli
npx @tonenote/cli skill install --global
```

- **渐进式披露入口（L0 → L2）**：[`/r/tone/start.md`](https://tonenote.chendahuang.com/r/tone/start.md) · [`/r/tone/lite.md`](https://tonenote.chendahuang.com/r/tone/lite.md) · [`/r/tone/slug-index.json`](https://tonenote.chendahuang.com/r/tone/slug-index.json) · [`/r/tone/recipes/index.md`](https://tonenote.chendahuang.com/r/tone/recipes/index.md) · [`/r/tone/api/<slug>.md`](https://tonenote.chendahuang.com/r/tone/api/button.md)
- **离线 24 规则合规清单（`TONE-001`–`TONE-024`）**：[`/r/tone/audit-rules.json`](https://tonenote.chendahuang.com/r/tone/audit-rules.json) · `node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt`
- **完整 AI 索引与宪法（L3）**：[`/llms.txt`](https://tonenote.chendahuang.com/llms.txt) · [`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md)
- **无头 SDK、视觉检查器与生成式 UI**：[`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js) · [`/packs/tone/tone-inspector.js`](https://tonenote.chendahuang.com/packs/tone/tone-inspector.js) · [`/r/tone/catalog.json`](https://tonenote.chendahuang.com/r/tone/catalog.json) · [`/r/tone/a2ui-catalog.json`](https://tonenote.chendahuang.com/r/tone/a2ui-catalog.json)
- **设计工具交换格式**：[`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json)（W3C DTCG 2025.10）· [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json)

---

## 本地开发与校验

```bash
pnpm install
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run build
pnpm run verify:visual
pnpm run verify:snapshots
pnpm run deploy
```

贡献指南见 [CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)，现行架构设计见 [docs/08-zero-drift-architecture.md](./docs/08-zero-drift-architecture.md) 与 [docs/07-framework-agnostic-architecture.md](./docs/07-framework-agnostic-architecture.md)，版本演进与废弃策略见 [CHANGELOG.md](./CHANGELOG.md)。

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
