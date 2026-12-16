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
  <img src="./docs/assets/demo-walkthrough.webp" alt="Tone UI 23 幕交互式演示" width="100%" />
</a>

<p>
  <sub>
    23 幕交互式现场演示 —— Apple G² 连续圆角、OKLCH 实时对比度、双语排印、浮层玻璃、触感控件、SVG 图表与 AI Agent 工作台 ·
    <a href="https://tonenote.chendahuang.com/zh">在线交互体验 ↗</a> ·
    <a href="./docs/assets/demo-walkthrough.mp4">观看 1080p 原画 MP4（2.3 MB）</a>
  </sub>
</p>

</div>

---

**Tone UI（`TN-BRAND-111`, v1.2）** 是 100% MIT 开源、**纯静态**（零后端运行时）的品牌设计系统，由单一 TypeScript 真源（`packages/tokens/src/schema/`）确定性编译驱动。它帮助人类团队与 AI 编程代理告别默认 Tailwind“塑料感”与页面漂移，兼容 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode 与 DeepSeek Harness。

---

## 核心工作流全景

| 核心工作流                                       | 你能得到什么                                                                                                                                                                                                                                                                                                | 推荐入口                                                                                                   |
| :----------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| **AI 代理写新界面与存量全仓对齐**                | `L0`–`L3` 渐进式文档卡片、五路意图分流、三文件独立盲审隔离、Tailwind→Tone 自动改写、**52 条**三层门禁（`24` 静态 + `16` 视觉 + `12` 动效）、零 Playwright 原生 CDP `verify [--motion]`、`spring` 与离线 `compare` 对比页                                                                                    | `npx skills add realchendahuang/tonenote`                                                                  |
| **React 19 + Tailwind CSS v4 应用开发**          | **221 项 shadcn v3 Registry 交付物**（**110** 个 L1 原子组件、**14** 组 L2–L4 切片、**10** 套 L4 业务页 Blocks 与 Next.js Satori OG `/r/tone/og-image.json`），基于 `@base-ui/react` + `motion/react`（零 Radix UI）                                                                                        | `pnpm dlx shadcn@latest add .../r/tone/base.json`                                                          |
| **Vue 3 / Nuxt、Vanilla/HTMX、SolidJS 与文档站** | **37 个官方 Vue 3 SFC** + OKLCH Composables + Vue GenUI + Nuxt Takumi OG（`/r/tone-vue/og-image.json`）、`tone.min.css` / `tone-vanilla.js`（`autoInit()`）/ `tone-sdk.js`（含 `@tone-ui/sdk/solid`）、VitePress/Starlight/Fumadocs 主题桥接与 `Tone DOM Contract v1`                                       | `npx shadcn-vue@latest add .../r/tone-vue/base.json`                                                       |
| **受约束生成式 UI（`@tone-ui/json-render`）**    | **58 组件白名单目录**、紧凑 TS 签名 Prompt 编译器、流式自愈（`lastValidChildren` + `dirtyPaths` 防覆写）、高危人工审批、W3C WebMCP、Google A2UI 1.0、AG-UI、OpenUI（[示例](./examples/openui-tone-ui/README.md)）及 8 大 IM/邮件卡片编译（[指南](https://tonenote.chendahuang.com/r/tone/guides/genui.md)） | `pnpm dlx shadcn@latest add .../r/tone/json-render-core.json`（或 `json-render-openui.json`）              |
| **6 大原生与跨端平台**                           | 同源编译 SwiftUI（`ToneTokens.swift`）、Jetpack Compose（`ToneTheme.kt`）、Flutter（`ToneTokens.dart`）、React Native（`ToneTokens.rn.ts`）、鸿蒙 ArkUI（`ToneTokens.ets`）、微信小程序（`tone.wxss`）与原生 GenUI 包（`packages/native-*`）                                                                | `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,ToneTokens.dart,ToneTokens.rn.ts,ToneTokens.ets,tone.wxss}` |

---

## 快速上手

**先在线看效果（免安装）：** 直接试玩 **[188 项交互组件演示](https://tonenote.chendahuang.com/zh/components)**、浏览 **[40 项交互式设计规范](https://tonenote.chendahuang.com/zh/system)**，或到 **[给 AI 用中心](https://tonenote.chendahuang.com/zh/ai)** 一键复制场景提示词。

**本地跑起来（约 90 秒）：**

### 路径 A · 给 AI 编程代理用（推荐）

#### 1. 跨平台一键安装 Agent Skill（macOS / Linux / Windows 通用）

```bash
npx skills add realchendahuang/tonenote
```

或者把下面这句话直接发给支持安装 Skill 的 Agent：

```text
请帮我安装 Tone UI Skill：运行 npx skills add realchendahuang/tonenote
```

<details>
<summary>其他安装方式（域名直装、POSIX curl、@tonenote/cli、多宿主规则锁定或手动安装）</summary>

- **官方域名直装（`/.well-known/skills/index.json`）**：

  ```bash
  npx skills add https://tonenote.chendahuang.com
  ```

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

# 单源跨端弹簧物理换算（CSS linear()、Motion React、SwiftUI、Jetpack Compose）
node ~/.agents/skills/tone-ui/scripts/tone.mjs spring snappy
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
# 可选：自托管字体包、静态 OKLCH 预设、无头 SDK、模块化 GenUI 核心包与 L4 整页 Blocks
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/fonts.json \
  https://tonenote.chendahuang.com/r/tone/themes/terracotta.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render-core.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json

# 按需安装模块化 GenUI 子包（写入 @/lib/tone-json-render/*；全量包见 /r/tone/json-render.json）
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/json-render-openui.json \
  https://tonenote.chendahuang.com/r/tone/json-render-protocols.json \
  https://tonenote.chendahuang.com/r/tone/json-render-channels.json \
  https://tonenote.chendahuang.com/r/tone/json-render-devtools.json

# Vue 3 / Nuxt 核心层（shadcn-vue：基础样式 + Tailwind v4 桥接 + OKLCH Composables + SDK + GenUI + Takumi OG + 37 个官方 SFC）
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/og-image.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 原生端 Token 桥接（SwiftUI / Jetpack Compose / 微信小程序）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

零构建 Vanilla HTML/JS 项目可直接引入 [`/packs/tone/tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) 与 [`/packs/tone/tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js)（或 [`/packs/tone/tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)），在根容器添加 `.tone-app` 即可启用。如需完整可运行的 OpenUI × AG-UI 演示应用，请参阅 [`examples/openui-tone-ui/README.md`](./examples/openui-tone-ui/README.md) 与 [`/r/tone/guides/genui.md`](https://tonenote.chendahuang.com/r/tone/guides/genui.md)。

</details>

---

## 核心特性

- **零漂移单一 Token 与动效物理真源** — 一份 TypeScript Schema（`packages/tokens/src/schema/`，含单源弹簧物理与加速离场曲线）确定性生成分层 CSS、Tailwind CSS v4 绑定、shadcn 变量、文档站主题桥接（VitePress / Starlight / Fumadocs）、W3C DTCG 2025.10（`tokens.json`）、Figma Variables、SwiftUI、Jetpack Compose、Flutter、React Native、鸿蒙 ArkUI 与微信小程序 WXSS。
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
|    _交互式首页（`/zh`）· 23 幕动态展台与 Apple G² 圆角蓝图_    |              _暖中性暗底 + 顶部 1px 漫反射高光_              |
| ![组件演示台亮色](./docs/assets/preview-components-light.png)  | ![组件演示台暗色](./docs/assets/preview-components-dark.png) |
|  _组件演示台（`/zh/components`）· 188 项活体演示 Bento 展陈_   |      _110 独立原子 · 14 模块切片 · 10 套生产级 Blocks_       |
|  ![设计系统规范亮色](./docs/assets/preview-system-light.png)   |  ![设计系统规范暗色](./docs/assets/preview-system-dark.png)  |
|   _设计系统（`/zh/system/tokens`）· 5 大分组、40 项单点规范_   |           _实时 OKLCH 令牌链路与 6 套校准开源色板_           |
|    ![给 AI 用中心亮色](./docs/assets/preview-ai-light.png)     |    ![给 AI 用中心暗色](./docs/assets/preview-ai-dark.png)    |
| _AI 协同中心（`/zh/ai`）· L0–L3 渐进披露与离线 GenUI DevTools_ |           _零 Playwright CDP 验收与 52 条三层门禁_           |

---

## 客观横向对比与选型建议

- **[客观对比文档：Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)**（[在线对比页 ↗](https://tonenote.chendahuang.com/zh/comparisons)） — 一张 5 家能力对照表列出许可、依赖、安装命令与 **`Stronger here`** 领先项（坦诚说明 `Base UI` 在无样式自由度、`shadcn/ui` 在社区生态体量、`Oil UI` 在 0→1 多流派比稿、`Impeccable` 在任意风格精修命令与 SARIF CI 上更强），并单列**“什么场景不要选 Tone UI”**劝退清单。由 Tone UI 维护团队撰写，资料于 `2026-12-16` 核对。
- **[生成式 UI 运行时 5 家对比：Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)** — 先厘清传输层（`AG-UI`）与载荷/渲染层边界，坦诚承认 `OpenUI` 在纯输出 Token 紧凑度（省 ~20–35%）、`Vercel json-render` 在 JSON 渲染生态下载量、`Google A2UI v1.0` 在跨信任边界多 Agent 协议标准、`AG-UI` 在传输层通用性上领先，并单列劝退清单与组合搭配方案。资料于 `2026-12-16` 核对。

---

## 多框架交付分层

| 技术栈 / 平台                                | 支持层级                        | 核心产物与入口                                                                                                                                                                                                                                                                     |
| :------------------------------------------- | :------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**               | **完整层（Full Tier）**         | **221 项 Registry 交付物**（**110** 个 L1 原子 UI + **14** 组 L2–L4 切片 + **10** 套 Blocks + Next.js Satori OG `/r/tone/og-image.json` + 主题字体预设）、`@tone-ui/sdk`、**58 组件** `@tone-ui/json-render`、`@base-ui/react` + `motion/react` + `lucide-react`                   |
| **Vue 3 / Nuxt**                             | **核心层（Core Tier）**         | **37 个官方 Vue SFC**（`/r/tone-vue/registry.json` 共 `42` 项）、Tailwind v4 `layer(components)` 桥接、实时 OKLCH `applyTheme` Composables、`@tone-ui/sdk` Vue 适配层、`/r/tone-vue/genui.json` 与 Nuxt Takumi OG 卡片（`/r/tone-vue/og-image.json`）                              |
| **Vanilla / HTMX / Turbo / Astro / SolidJS** | **核心运行时（Core Runtime）**  | 分层纯 CSS（`tone.css` / `tone.min.css`）、文档站主题桥接（`/packs/tone/bridges/{vitepress,starlight,fumadocs}.css`）、`tone-vanilla.js`（`autoInit()` 超媒体自动重绑）、`tone-sdk.js`（含 `@tone-ui/sdk/solid`）、`tone-inspector.js` 与 `Tone DOM Contract v1`                   |
| **Svelte 5 与桌面端 / MV3 插件**             | **CSS & 契约蓝图（Blueprint）** | Svelte 5（`tone.css` + `tone-sdk.js` + `/r/tone/contracts.json`，`/r/tone/stacks/svelte.md`）；Electron / Tauri / Chrome MV3 离线 CSP 与 Shadow DOM 指南（`/r/tone/stacks/desktop.md`）                                                                                            |
| **6 大原生与跨端平台**                       | **原生 Token 桥接与 GenUI**     | SwiftUI（`ToneTokens.swift`、`packages/native-swift/`）、Jetpack Compose（`ToneTheme.kt`、`packages/native-kotlin/`）、Flutter（`ToneTokens.dart`）、React Native（`ToneTokens.rn.ts`）、鸿蒙 ArkUI（`ToneTokens.ets`）、微信小程序（`tone.wxss`、`packages/native-miniprogram/`） |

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

| 能力面                            | 标准纯静态端点（`https://tonenote.chendahuang.com`）                                                                                                                                                                           |
| :-------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **渐进式披露入口（`L0` → `L2`）** | `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/guides/{align,genui,review-dispatch,critic,ux-walkthrough,workdir}.md` · `/r/tone/slug-index.json` · `/r/tone/recipes/index.md` · `/r/tone/api/<slug>.md`                    |
| **完整 AI 索引与宪法（`L3`）**    | `/llms.txt` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/comparisons.md` · `/r/tone/comparisons-genui.md`                                                                                |
| **合规规则与运行时检查器**        | `/r/tone/audit-rules.json` · `/packs/tone/tone-inspector.js` · `/.well-known/skills/index.json`                                                                                                                                |
| **无头 SDK 与生成式 UI 目录**     | `/packs/tone/tone-sdk.js` · `/r/tone/json-render-{core,openui,protocols,channels,devtools}.json` · `/r/tone/catalog.json`（`58` 组件）· `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json` · `/r/tone/contracts.json` |
| **设计工具交换格式**              | `/packs/tone/tokens.json`（W3C DTCG 2025.10）· `/packs/tone/figma-variables.json`                                                                                                                                              |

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
├── skills/tone-ui/         # 与 /.well-known/skills/tone-ui/ 自动同步的 Skill 镜像（支持 npx skills add realchendahuang/tonenote）
├── apps/web/               # 多语言纯静态官网、40 项设计规范、188 项演示与 Playwright 门禁套件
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
pnpm run build                          # 生产构建 + 多语言纯静态 SSG 预渲染
pnpm run verify:visual                  # 真实浏览器物理渲染门禁（亮暗双模 × 桌面/移动）
pnpm run verify:motion                  # 真实浏览器动效事故安检门禁（12 条 TONE-MOT-*）
pnpm run verify:snapshots               # 黄金视觉快照回归门禁
pnpm run deploy                         # 完整构建 + 严格校验 + 视觉/动效双门禁 + Cloudflare 上线
```

---

## 文档与参与贡献

- **在线官网与活体文档**：[tonenote.chendahuang.com/zh](https://tonenote.chendahuang.com/zh)（[English](https://tonenote.chendahuang.com/en)）
- **客观横向对比**：[设计系统与 AI Skill（5 家）](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要) · [生成式 UI 运行时（5 家）](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)
- **品牌设计宪法与 AI 指南**：[registry/systems/brands/tone/DESIGN.md](./registry/systems/brands/tone/DESIGN.md) · [生成式 UI 渐进指南（`/r/tone/guides/genui.md`）](https://tonenote.chendahuang.com/r/tone/guides/genui.md) · [OpenUI × AG-UI 示例](./examples/openui-tone-ui/README.md)
- **架构设计蓝图**：[GenUI 2.0 架构设计（`docs/09`）](./docs/09-generative-ui-architecture.md) · [零漂移架构蓝图（`docs/08`）](./docs/08-zero-drift-architecture.md) · [框架无关架构设计（`docs/07`）](./docs/07-framework-agnostic-architecture.md)
- **版本演进与废弃策略**：[CHANGELOG.md](./CHANGELOG.md) · **贡献指南**：[CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)（[English](./CONTRIBUTING.md)）

---

## 致谢与灵感来源

Tone UI 站在众多优秀开源项目与设计工程实践的肩膀上（[官网完整致谢页 ↗](https://tonenote.chendahuang.com/zh/about#acknowledgments)）：

- **[Oil UI](https://github.com/oil-oil/oil-ui)** _（MIT）_ — 深度借鉴了其零 Playwright 原生 Node 22+ CDP 浏览器引擎（`tone.mjs verify`）、命中栈对比度与运行时 DOM 视觉卫士、纯事故导向动效安检（`oil-motion-effect` → `TONE-MOT-001..012`）、解析弹簧物理数学单源与零依赖 WAAPI 原语、离线单文件 HTML 对比器（`tone.mjs compare`）、三文件物理隔离盲审协议（`review-dispatch` / `critic` / `ux-walkthrough`）、`.tone/.gitignore` 工作区隔离、非阻塞 SHA-256 安全更新机制（`check-update`）、去模板化单一业务宇宙（`Alder Grid`）以及诚实竞品横向对比与 90 秒上手文档范式。
- **[Base UI](https://base-ui.com)** _（MIT）_ — Tone UI React 19 完整层的无样式高无障碍交互原语底座（`@base-ui/react`）、`render` 多态组合与 `data-state` 状态机。
- **[shadcn/ui](https://ui.shadcn.com)** 与 **[shadcn-vue](https://www.shadcn-vue.com)** _（MIT）_ — 开放式源码拷贝组件归属理念、Registry v3 分发协议与 `@tone` 命名空间。
- **[components.build](https://www.components.build)** — 现代组件工程契约规范（组合优先、`data-slot`/`data-state`、受控/非受控双模式、`toneCn` 样式优先级与 TypeScript 类型透传），已沉淀至 `/system/component-architecture`。
- **[Radix Colors](https://www.radix-ui.com/colors)** _（MIT）_ — Tone UI 90/9/1 暖沙亮底（`#F7F7F5`）与暖炭暗底（`#111110`）阶梯色板的感知中性基础。
- **[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)**、**[Emil Kowalski](https://emilkowal.ski)** 与 **[Rauno Freiberg](https://rauno.me)** — 40 项单点系统规范架构、Apple G² 连续曲率、同心圆角、浮层玻璃光学层级，以及高速克制（`<= 250ms`）、退场快于进场的触感动效哲学。
- **[Vercel `json-render`](https://github.com/vercel-labs/json-render)**、**[`skills.sh`](https://skills.sh)** 与 **[Impeccable](https://github.com/pbakaus/impeccable)** _（Apache-2.0）_ — 扁平元素表 + RFC 6902 流式生成式 UI 范式、跨宿主 `skills/` 与 `/.well-known/skills` 分发规范，以及不限风格的反 AI 味评审基准。
- **开放标准与开源生态** — [W3C DTCG 2025.10](https://www.designtokens.org)、[W3C WebMCP](https://github.com/webmachinelearning/webmcp)、[Google A2UI v1.0](https://github.com/google/A2UI)、[AG-UI](https://github.com/ag-ui-protocol/ag-ui)、[OpenUI](https://github.com/thesysdev/openui)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[TanStack](https://tanstack.com)、[Lucide](https://lucide.dev)，以及 **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0** 字体作者。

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
