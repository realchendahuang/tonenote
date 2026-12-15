<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI 品牌印章" />
  </picture>
</a>

# Tone UI

**面向人类工程师与 AI 编程代理的开源品牌设计系统 —— 一份零漂移 Token 真源，覆盖 React 19、Vue 3、原生 CSS、移动端、受约束生成式 UI 与离线合规验收。**

_简约不简单，克制不放肆 —— Radix Sand 90/9/1 · 纯墨单色与 OKLCH · Apple G² 连续圆角 · 浮层专属纯 CSS 玻璃_

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://tonenote.chendahuang.com/zh">在线官网 →</a> ·
  <a href="#快速上手">90 秒上手</a> ·
  <a href="#核心工作流全景">核心工作流</a> ·
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要">5 家客观对比</a> ·
  <a href="./CHANGELOG.md">更新日志</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=1a1a17&label=release" alt="Latest Release" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh/components">
    <img src="https://img.shields.io/badge/组件台-188_项活体演示-cc3a1d?style=flat-square" alt="188 项活体演示" />
  </a>
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要">
    <img src="https://img.shields.io/badge/客观对比-5_款方案横评-4e4d49?style=flat-square" alt="5 款方案客观横评" />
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

**Tone UI（`TN-BRAND-111`, v1.1）** 是 100% MIT 开源、**纯静态**（零后端运行时）的品牌设计系统，由单一 TypeScript 真源（`packages/tokens/src/schema/`）确定性编译驱动。它帮助人类团队与 AI 编程代理告别默认 Tailwind“塑料感”与页面漂移，兼容 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode 与 DeepSeek Harness。

---

## 核心工作流全景

| 核心工作流                                    | 你能得到什么                                                                                                                                                               | 推荐入口                                                   |
| :-------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------- |
| **AI 代理写新界面与存量全仓对齐**             | `L0`–`L3` 渐进式文档卡片、五路意图分流、三文件独立盲审隔离、Tailwind→Tone 自动改写、离线 24 条规则审计、零 Playwright 原生 CDP `verify [--motion]` 与离线 `compare` 对比页 | `npx skills add https://tonenote.chendahuang.com`          |
| **React 19 + Tailwind CSS v4 应用开发**       | **220 项 shadcn v3 Registry 交付物**（**110** 个 L1 原子组件、**14** 组 L2–L4 切片、**10** 套 L4 业务页 Blocks），基于 `@base-ui/react` + `motion/react`（零 Radix UI）    | `pnpm dlx shadcn@latest add .../r/tone/base.json`          |
| **Vue 3 / Nuxt、原生 HTML 与 Svelte 5**       | **37 个官方 Vue 3 SFC** + OKLCH Composables、零构建 `tone.min.css` / `tone-vanilla.js` / `tone-sdk.js` 与 `Tone DOM Contract v1`                                           | `npx shadcn-vue@latest add .../r/tone-vue/base.json`       |
| **受约束生成式 UI（`@tone-ui/json-render`）** | **58 组件白名单目录**、紧凑 TS 签名 Prompt 编译器、流式自愈修复、高危操作人工审批、W3C WebMCP、Google A2UI 1.0、AG-UI、OpenUI 及飞书/Slack/邮件卡片编译                    | `pnpm dlx shadcn@latest add .../r/tone/json-render.json`   |
| **iOS / Android / 微信小程序原生端**          | 同源编译 SwiftUI（`ToneTokens.swift`）、Jetpack Compose（`ToneTheme.kt`）、微信小程序（`tone.wxss`）与原生 GenUI 包（`packages/native-*`）                                 | `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}` |

---

## 快速上手

**先在线看效果（免安装）：** 直接试玩 **[188 项交互组件演示](https://tonenote.chendahuang.com/zh/components)**、浏览 **[40 项交互式设计规范](https://tonenote.chendahuang.com/zh/system)**，或到 **[给 AI 用中心](https://tonenote.chendahuang.com/zh/ai)** 一键复制场景提示词。

**本地跑起来（约 90 秒）：**

### 路径 A · 给 AI 编程代理用（推荐）

#### 1. 跨平台一键安装 Agent Skill（macOS / Linux / Windows 通用）

```bash
npx skills add https://tonenote.chendahuang.com
```

或者把下面这句话直接发给支持安装 Skill 的 Agent：

```text
请帮我安装 Tone UI Skill：运行 npx skills add https://tonenote.chendahuang.com
```

<details>
<summary>其他安装方式（POSIX curl、@tonenote/cli、多宿主规则锁定或手动安装）</summary>

- **POSIX 一键脚本**（自动链接本机已安装的 Claude Code / Cursor / Codex / Antigravity / Windsurf / Cline / Roo / OpenCode 目录）：
  ```bash
  curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh
  ```
- **通过 `@tonenote/cli` 安装**（同时获得 `tonenote init-agent` 与离线 `tonenote genui`）：
  ```bash
  npx @tonenote/cli skill install --global
  npx @tonenote/cli init-agent --target auto --lang zh
  ```
- **在业务仓中锁定持久化护栏与构建前门禁**：
  ```bash
  node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
  ```
- **手动安装**：从 `https://tonenote.chendahuang.com` 下载 `/.well-known/skills/tone-ui/SKILL.md` 与 `/.well-known/skills/tone-ui/scripts/tone.mjs` 放入 `~/.agents/skills/tone-ui/`。

</details>

#### 2. 按手头任务发一条提示词

- **新建界面（L0→L2 渐进拉取，不灌满上下文）：**
  ```text
  请用 Tone UI 为团队搭建一个支持明暗双模式的账单与成员设置工作台，只按需拉取 L0 路由与紧凑 L2 API 卡，完成后跑一遍离线审计再交付。
  ```
- **存量项目全仓对齐（零半成品烂尾）：**
  ```text
  请将 src/ 全面对齐到 Tone UI：先运行 tone.mjs scan --write-plan 与 tone.mjs fix --write，再逐批迁移剩余原生控件，最后用 tone.mjs audit src/ --align --receipt 和 tone.mjs verify http://localhost:3000 --review-pack 验收。
  ```
- **只读合规与真机视觉/动效评审：**
  ```text
  请用 Tone UI 对 http://localhost:3000 执行只读代码审计与真机视觉/动效验收（不要改动源码），按严重度列出所有硬伤与定位证据。
  ```
- **推导自定义品牌 OKLCH 主题并离线对比：**
  ```text
  请基于品牌色 #d95d39 与暖沙画布推导通过 WCAG 校验的 Tone UI OKLCH 主题，并用 tone.mjs compare 生成与 obsidian、cobalt 预设的离线对比页。
  ```

#### 3. 离线 Skill CLI（`tone.mjs`）常用命令

```bash
# 安全只读更新检查（2s 快超时、10 分钟节流、.git 仓静默；显式传 --update 才校验 SHA-256 并更新）
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update

# 盘点清单、确定性改写与离线 24 条 RFC 2119 合规门禁（TONE-001–TONE-024）
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt

# 零 Playwright 原生 Node 22+ CDP 真机视觉（16 条 TONE-VIS-*）与动效安检（12 条 TONE-MOT-*）
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion

# 离线单文件对比器（迁移前后对照、明暗双模对拍或 6 套官方 OKLCH 主题横评）
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare index.html --themes obsidian,terracotta,cobalt
```

### 路径 B · React 19 + Tailwind CSS v4（`shadcn` v3 Registry）

```bash
# 1. 安装 L0 中性画布令牌（写入 src/styles/tone-tokens.css 与 src/styles/tone-tailwind.css）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2. 按需安装单个 L1 原子组件（写入 src/components/ui/*.tsx）
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

在项目 `components.json` 中注册 `@tone` 命名空间后，可直接通过 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

<details>
<summary>字体包、OKLCH 预设、L2–L4 扩展包、Vue 3、原生 HTML 与移动端桥接</summary>

```bash
# 可选：自托管字体包、静态 OKLCH 预设、无头 SDK、58 组件生成式 UI 与 L4 整页 Blocks
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/fonts.json \
  https://tonenote.chendahuang.com/r/tone/themes/terracotta.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json

# Vue 3 / Nuxt 核心层（shadcn-vue：基础样式 + OKLCH Composables + SDK 适配层 + 37 个官方 SFC）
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

</details>

---

## 核心特性

- **零漂移单一 Token 与动效物理真源** — 一份 TypeScript Schema（`packages/tokens/src/schema/`，含单源弹簧物理与加速离场曲线）确定性生成分层 CSS、Tailwind CSS v4 绑定、shadcn 变量、W3C DTCG 2025.10（`tokens.json`）、Figma Variables、SwiftUI、Jetpack Compose 与微信小程序 WXSS。
- **90 / 9 / 1 Radix Sand 暖中性基底 × 纯墨与 OKLCH** — 亮色 `#F7F7F5` 暖沙画布轻托 `#FFFFFF` 纸面，暗色 `#111110` 暖炭黑逐层提亮至 `#191918` / `#222220` 并配 `1px` 顶部漫反射高光；默认纯墨单色（`obsidian`，AAA `>= 16:1`），附带 5 套校准预设（`terracotta` / `cobalt` / `forest` / `indigo` / `crimson`）、Apple G² 连续圆角，以及严格限定于 **3 种浮层原语** 的纯 CSS 玻璃（自动 5 重无障碍降级）。
- **自托管旗舰双语无衬线排印** — `Instrument Sans` + `Inter v4.1 opsz` + 自托管中文字体预设（默认 **MiSans VF**，支持切换 **HarmonyOS Sans** / **OPPO Sans 4.0** / **系统原生**）+ `IBM Plex Mono`，严格锁定 `400 / 500 / 600` 字重、`>= 12px` 字号下限与三档密度（`compact | default | spacious`）。
- **52 条三层正交验收体系（静态 + 真机视觉与动效）** — **24** 条离线静态 RFC 2119 规则（`TONE-001`–`TONE-024`）、**16** 条运行时 DOM 视觉卫士（`TONE-VIS-*`，命中栈对比度、嵌套框、状态圆点/粉彩胶囊、移动端热区与弹窗按钮可达）及 **12** 条运行时动效事故安检（`TONE-MOT-001`–`TONE-MOT-012`），通过零 Playwright 原生 Node 22+ CDP `tone.mjs verify [--motion]` 一键执行。
- **渐进式披露与三文件盲审隔离** — Agent 从极简 `L0`（`/r/tone/start.md`，`<= 2.5 KB`）起步按需拉取，杜绝撑爆上下文；评审流程物理拆分 `guides/review-dispatch.md`（主代理）与 `guides/critic.md` / `guides/ux-walkthrough.md`（独立评审者），`.tone/.gitignore` 自动隔离中间截图与报告，不污染项目 Git 状态。
- **58 组件受约束生成式 UI（`@tone-ui/json-render`）** — 扁平元素表 JSON + RFC 6902 JSONL 流式自愈、紧凑 TS 签名 Prompt 编译、高危操作 fail-closed 人工审批、纯静态离线 DevTools，以及 W3C WebMCP、Google A2UI 1.0、AG-UI、OpenUI 与飞书/钉钉/企微/Slack/Discord/Teams/Telegram/邮件原生卡片编译。

---

## 界面一览

|                亮色模式（`#F7F7F5` Radix Sand）                |                 暗色模式（`#111110` 暖炭黑）                 |
| :------------------------------------------------------------: | :----------------------------------------------------------: |
| ![Tone UI 首页亮色](./docs/assets/preview-overview-light.png)  | ![Tone UI 首页暗色](./docs/assets/preview-overview-dark.png) |
|    _交互式首页（`/zh`）· 18 幕动态展台与 Apple G² 圆角蓝图_    |              _暖中性暗底 + 顶部 1px 漫反射高光_              |
| ![组件演示台亮色](./docs/assets/preview-components-light.png)  | ![组件演示台暗色](./docs/assets/preview-components-dark.png) |
|  _组件演示台（`/zh/components`）· 188 项活体演示 Bento 展陈_   |      _110 独立原子 · 14 模块切片 · 10 套生产级 Blocks_       |
|  ![设计系统规范亮色](./docs/assets/preview-system-light.png)   |  ![设计系统规范暗色](./docs/assets/preview-system-dark.png)  |
|   _设计系统（`/zh/system/tokens`）· 5 大分组、40 项单点规范_   |           _实时 OKLCH 令牌链路与 6 套校准开源色板_           |
|    ![给 AI 用中心亮色](./docs/assets/preview-ai-light.png)     |    ![给 AI 用中心暗色](./docs/assets/preview-ai-dark.png)    |
| _AI 协同中心（`/zh/ai`）· L0–L3 渐进披露与离线 GenUI DevTools_ |          _零 Playwright CDP 验收与离线 24 规则审计_          |

---

## 客观横向对比与选型建议

- **[客观对比文档：Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)** — 一张 5 家能力对照表列出许可、依赖、安装命令与 **`Stronger here`** 领先项（坦诚说明 `Base UI` 在无样式自由度、`shadcn/ui` 在社区生态体量、`Oil UI` 在 0→1 多流派比稿、`Impeccable` 在任意风格精修命令与 SARIF CI 上更强），并单列**“什么场景不要选 Tone UI”**劝退清单。由 Tone UI 维护团队撰写，资料于 `2026-12-15` 核对。

---

## 多框架交付分层

| 技术栈 / 平台                  | 支持层级                        | 核心产物与入口                                                                                                                                                                                                       |
| :----------------------------- | :------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4** | **完整层（Full Tier）**         | **220 项 Registry 交付物**（**110** 个 L1 原子 UI + **14** 组 L2–L4 切片 + **10** 套 Blocks + 主题字体预设）、`@tone-ui/sdk`、**58 组件** `@tone-ui/json-render`、`@base-ui/react` + `motion/react` + `lucide-react` |
| **Vue 3 / Nuxt**               | **核心层（Core Tier）**         | **37 个官方 Vue SFC**（`/r/tone-vue/registry.json` 共 `40` 项）、实时 OKLCH `applyTheme` Composables、`@tone-ui/sdk` Vue 适配层与 `@tone-ui/vue/genui` 渲染器                                                        |
| **Vanilla HTML / JS**          | **核心运行时（Core Runtime）**  | 分层纯 CSS（`tone.css` / `tone.min.css`）、零构建浏览器 ESM 运行时（`tone-vanilla.js`、`tone-sdk.js`、`mountToneSpec`）、16 规则浏览器探针（`tone-inspector.js`）、`Tone DOM Contract v1`                            |
| **Svelte 5**                   | **CSS & 契约蓝图（Blueprint）** | 复用 `tone.css` / `tone.min.css` + `tone-sdk.js` + `Tone DOM Contract v1`（`/r/tone/stacks/svelte.md`、`/r/tone/contracts.json`；暂未发布官方 `.svelte` 组件包）                                                     |
| **iOS / Android / 微信小程序** | **原生 Token 桥接与 GenUI**     | SwiftUI（`ToneTokens.swift`、`packages/native-swift/`）、Jetpack Compose（`ToneTheme.kt`、`packages/native-kotlin/`）、微信小程序（`tone.wxss`、`packages/native-miniprogram/`）                                     |

<details>
<summary>展开查看 L0–L4 React 分层架构、AI 静态端点与仓库目录结构</summary>

### L0–L4 五层 React 架构

| 层级                            | 定位                                                       | Registry 交付                                                                                                                                  | 代表能力                                                                                                                                                                                                                                                                                       |
| :------------------------------ | :--------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L0 · Foundations**            | 建筑中性画布、OKLCH 令牌、密度、排印、图标、动效与无头 SDK | `base.json`、`theme.json`、`themes/*.json`、`fonts*.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json`、`sdk.json` | Radix Sand + 纯墨单色与 OKLCH 语义色、三档 Density、单源物理弹簧、`ToneIcon`（1.5px 等宽 + 24 动效图标 + 32 跨端映射）、`@tone-ui/sdk`                                                                                                                                                         |
| **L1 · Atomic Primitives**      | 零 Radix、零 WebGL2 的 Base UI 原子件                      | **110 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json`                                                                             | `ToneButton`（6 变体 + 锁宽 Loading）、`ToneStatefulButton`、`ToneSwitch`、`ToneSlider`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCommandDialog`、`ToneSelect`、`ToneCard`、`TonePageTransition`、`ToneTreeView`、`ToneFileDropzone`、`ToneRichTextEditor`、`ToneWheelPicker` 等 |
| **L2 · Overlay Glass & Shells** | 纯 CSS 浮层玻璃、流体交互与跨端壳层                        | `glass.json`、`fluid.json`、`shells.json`、`mobile.json`                                                                                       | `ToneGlass`、`ToneGlassPill`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneSlideToConfirm`、`ToneFluidTray`、`ToneDynamicPill`、`ToneSelectionToolbar`、`ToneAppShell`、`ToneBottomTabBar`、`ToneFloatingDock`                                                                              |
| **L3 · Vertical Domain Kits**   | 垂直业务套件与受约束生成式 UI                              | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json`、`json-render.json`                            | SaaS 工作台套件、AI Agent Studio（`ArtifactCanvas` / `ChatThread` / `ToolCallCard` / `DiffViewer` / `StreamMarkdown`）、色盲友好 SVG 图表、TanStack 虚拟网格、**58 组件** `@tone-ui/json-render`                                                                                               |
| **L4 · Production Blocks**      | 端到端业务页面模板                                         | `blocks.json`（**10 套业务 Blocks**）                                                                                                          | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock`                        |

### AI-Native 纯静态端点

| 能力面                            | 标准纯静态端点（`https://tonenote.chendahuang.com`）                                                                                                                                                  |
| :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **渐进式披露入口（`L0` → `L2`）** | `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/guides/{align,review-dispatch,critic,ux-walkthrough,workdir}.md` · `/r/tone/slug-index.json` · `/r/tone/recipes/index.md` · `/r/tone/api/<slug>.md` |
| **完整 AI 索引与宪法（`L3`）**    | `/llms.txt` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md`                                                                                                                   |
| **合规规则与运行时检查器**        | `/r/tone/audit-rules.json` · `/packs/tone/tone-inspector.js` · `/.well-known/skills/index.json`                                                                                                       |
| **无头 SDK 与生成式 UI 目录**     | `/packs/tone/tone-sdk.js` · `/r/tone/catalog.json`（`58` 组件）· `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json` · `/r/tone/contracts.json`                                               |
| **设计工具交换格式**              | `/packs/tone/tokens.json`（W3C DTCG 2025.10）· `/packs/tone/figma-variables.json`                                                                                                                     |

### 仓库结构

```text
tonenote/
├── packages/
│   ├── tokens/             # 唯一设计 Token 与动效物理 Schema
│   ├── core/               # 框架无关 TS 内核（OKLCH 引擎、24 规则审计器、motion-kit、DOM 契约）
│   ├── css/                # 框架无关纯 CSS @layer 组件配方与 .tone-app 重力底座
│   ├── sdk/                # 无头交互行为、React/Vue/Vanilla 适配层与 W3C WebMCP 桥接
│   ├── json-render/        # 58 组件受约束生成式 UI、A2UI/AG-UI/OpenUI 与 IM/邮件卡片编译
│   ├── vanilla/            # 零构建 ESM 运行时、mountToneSpec 与 16 规则 tone-inspector.js
│   ├── vue/                # Vue 3 / Nuxt 核心层（37 个官方 SFC + Composables + GenUI）
│   ├── cli/                # @tonenote/cli（多宿主 Skill 安装、init-agent 与离线 genui prompt/validate）
│   ├── native-swift/       # SwiftUI 原生 Token 与 GenUI 运行时
│   ├── native-kotlin/      # Jetpack Compose 原生 Token 与 GenUI 运行时
│   └── native-miniprogram/ # 微信小程序 WXSS Token 与 GenUI 运行时
├── registry/systems/brands/tone/  # 模块化 CSS 真源、React L0–L4 真源、DESIGN.md 与 SKILL.md
├── apps/web/               # 468 路由纯静态官网、40 项设计规范、188 项演示与 Playwright 门禁套件
├── scripts/                # Token 编译、Registry 打包、原生 CDP skill-cli、动效安检与 SSG 预渲染管线
└── docs/                   # 架构蓝图、5 家客观对比文档与 README 视觉资产
```

</details>

---

## 兼容宿主、隐私与能力边界

- **兼容宿主**：Claude Code、Cursor、Codex CLI、Antigravity、Windsurf、Cline、Roo Code、OpenCode、DeepSeek Harness 及任意兼容 `SKILL.md` 的 Agent。
- **运行依赖**：核心 CSS 与渐进式 Markdown 文档零运行依赖；离线 `tone.mjs`（`audit`、`scan`、`fix`、`theme`、`compare`、`check-update`）仅需 **Node.js 18+**（零 npm 依赖）；可选真机浏览器验收 `tone.mjs verify [--motion]` 需 **Node.js 22+** 与本机 Chrome/Chromium/Edge（缺失时自动降级至 Playwright 或零依赖浏览器探针 `tone-inspector.js`，绝不伪造验收结论）。
- **隐私与更新透明度**：`scan`、`fix`、`audit`、`theme` 与 `compare` **100% 本地离线运行，零网络请求、绝不上传任何业务源码**。`tone.mjs check-update` 最多每 10 分钟读取一次 `https://tonenote.chendahuang.com/.well-known/skills/index.json`（`2s` 快超时、失败 `1h` 退避、`.git` 开发仓自动静默），默认**只提示不改文件**；仅在你显式传入 `--update` 时才会校验 SHA-256 并在白名单环境下执行 `node --check` 后原子替换。`tone.mjs sync` 默认仅同步渐进文档缓存（需显式 `--self-update` 才更新脚本）。缓存位于 `~/.cache/tone-ui`（遵循 `XDG_CACHE_HOME`；Windows 为 `%LOCALAPPDATA%\tone-ui`）；设置 `TONE_NO_UPDATE_CHECK=1` 可完全关闭更新检查。
- **职责与工作区边界**：专注 UI 系统、Token、组件与前端工艺，不改写后端接口或无关业务逻辑；只读评审模式不触碰源码；所有中间截图与对比产物默认落在 `.tone/` 并自动写入 `.tone/.gitignore` 防止污染 Git 工作区。

---

## 本地开发与质量门禁

环境要求：**Node.js `>= 22`** 与 **pnpm `>= 10`**。

```bash
pnpm install
pnpm run dev                            # 构建 Registry 并启动本地文档工作台
pnpm run build:registry                 # 编译 Token Schema、CSS 模块、Registry、tone.mjs 与 AI 文档
pnpm run validate:registry -- --strict  # 严格校验零漂移、Schema、校验和与 RFC 2119 红线
pnpm run check                          # 双重类型检查（tsrs + tsc）+ oxlint + oxfmt + Vitest
pnpm run build                          # 生产构建 + 468 路由纯静态 SSG 预渲染
pnpm run verify:visual                  # 真实浏览器物理渲染门禁（亮暗双模 × 桌面/移动）
pnpm run verify:snapshots               # 黄金视觉快照回归门禁
pnpm run deploy                         # 完整构建 + 严格校验 + 视觉门禁 + Cloudflare 上线
```

---

## 文档与参与贡献

- **在线官网与活体文档**：[tonenote.chendahuang.com/zh](https://tonenote.chendahuang.com/zh)（[English](https://tonenote.chendahuang.com/en)）
- **5 家客观横向对比**：[docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)
- **品牌设计宪法**：[registry/systems/brands/tone/DESIGN.md](./registry/systems/brands/tone/DESIGN.md)
- **零漂移架构蓝图**：[docs/08-zero-drift-architecture.md](./docs/08-zero-drift-architecture.md) · **框架无关架构设计**：[docs/07-framework-agnostic-architecture.md](./docs/07-framework-agnostic-architecture.md)
- **版本演进与废弃策略**：[CHANGELOG.md](./CHANGELOG.md) · **贡献指南**：[CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)（[English](./CONTRIBUTING.md)）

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
