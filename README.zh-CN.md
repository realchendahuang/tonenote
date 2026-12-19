<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="64" height="64" alt="Tone UI 品牌印章" />
  </picture>
</a>

# Tone UI

**面向人类与编程代理的 AI 原生设计系统。**

_纯中性画布（`#ffffff` / `#0a0a0b`）· 11 条设计原则 · 52 条自动化门禁 · React 19 / Vue 3 / 原生多端_

<p>
  <a href="./README.md">English</a> ·
  <strong>简体中文</strong> ·
  <a href="https://tonenote.chendahuang.com/zh">在线官网 →</a> ·
  <a href="#设计系统11-条核心设计原则">设计原则</a> ·
  <a href="#快速上手">快速上手</a> ·
  <a href="./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要">客观对比</a> ·
  <a href="./CHANGELOG.md">更新日志</a>
</p>

<p>
  <a href="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml">
    <img src="https://github.com/realchendahuang/tonenote/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://github.com/realchendahuang/tonenote/releases">
    <img src="https://img.shields.io/github/v/release/realchendahuang/tonenote?style=flat-square&color=09090b&label=release" alt="Latest Release" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh/system/principles">
    <img src="https://img.shields.io/badge/设计原则-7_P0_%2B_4_P1-09090b?style=flat-square" alt="11 条设计原则" />
  </a>
  <a href="https://tonenote.chendahuang.com/zh/components">
    <img src="https://img.shields.io/badge/组件台-194_项活体演示-3f3f46?style=flat-square" alt="194 项活体演示" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/github/license/realchendahuang/tonenote?style=flat-square&color=09090b" alt="MIT License" />
  </a>
</p>

<br />

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/preview-overview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./docs/assets/preview-overview-light.png" />
    <img src="./docs/assets/preview-overview-light.png" alt="Tone UI — 无紫色渐变，无凑数副标题。11 条设计原则。" width="100%" />
  </picture>
</a>

</div>

---

**Tone UI（`TN-BRAND-111`, v1.3）** 是 MIT 开源、纯静态的设计系统，由单一 TypeScript 真源（`packages/tokens/src/schema/`）编译驱动。它帮助人类团队与 AI 编程代理拒绝紫色渐变、套娃卡片与凑数副标题，提供统一、克制、可自动验收的界面语言，兼容 Claude Code、Cursor、Codex、Antigravity、Windsurf、Cline、Roo Code、OpenCode 与 DeepSeek Harness。

---

## 设计系统：11 条核心设计原则

> _简约不简单，克制不放肆。P0（01–07）管视觉秩序与信息组织；P1（08–11）管交互契约与无障碍。_

交互式正反例翻转卡片见 **[`/zh/system/principles`](https://tonenote.chendahuang.com/zh/system/principles)**，唯一代码真源为 [`packages/core/src/principles.ts`](./packages/core/src/principles.ts)。

| 编号        | 原则           | 核心约束                                                                                                                                                                  | 关联规则                                                                                                                                                                                                             |
| :---------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`P0-01`** | **奥卡姆剃刀** | 凡删去后不影响理解与操作的容器、图标框、徽章、分隔线、副标题与新概念，一律不留。                                                                                          | `TONE-013`、`TONE-020`、`TONE-024`、`TONE-VIS-STATUS-SLOP`                                                                                                                                                           |
| **`P0-02`** | **关注点分离** | 不同目的的内容各自独立，同一视图不混排无关任务与营销横幅，展厅与日常工作台边界清晰。                                                                                      | `TONE-005`、`TONE-VIS-STUCK`                                                                                                                                                                                         |
| **`P0-03`** | **渐进披露**   | 高频操作直达首屏，可推断默认项静默生效并收进设置，低频高阶能力按需展开。                                                                                                  | `TONE-VIS-STUCK`、`TONE-VIS-DIALOG-ACTIONS`                                                                                                                                                                          |
| **`P0-04`** | **层次分明**   | 靠留白、对齐与同心圆角分层，严禁套娃描边卡片。布局层保持实心不透明，玻璃仅限浮层与激活胶囊。                                                                              | `TONE-007`、`TONE-008`、`TONE-018`、`TONE-020`、`TONE-023`、`TONE-VIS-NESTED-CARD`、`TONE-VIS-DARK-ELEVATION`、`TONE-VIS-TRACK-PROPORTION`                                                                           |
| **`P0-05`** | **单一焦点**   | 同一视口只立一个主视觉焦点，恪守 90% 纯净中性底、9% 单色墨阶、≤ 1% 功能强调色；杜绝粉彩状态框与紫色光晕。                                                                 | `TONE-006`、`TONE-011`、`TONE-015`、`TONE-016`、`TONE-023`、`TONE-024`、`TONE-VIS-STATUS-SLOP`、`TONE-VIS-WEIGHT-BALANCE`                                                                                            |
| **`P0-06`** | **直觉优先**   | 能靠设计和通用 `1.5px` 图标一眼点到的，不用文字重复解释（保留读屏 `aria-label`）。                                                                                        | `TONE-013`、`TONE-024`、`TONE-VIS-STATUS-SLOP`                                                                                                                                                                       |
| **`P0-07`** | **清晰可辨**   | 选项摆出来选，不考记忆；无凑数副标题与全大写眉标，禁用占位假词（`Acme` / `Example`），按钮直写「动词 + 对象」。                                                           | `TONE-009`、`TONE-013`、`TONE-VIS-BILINGUAL-LEAK`                                                                                                                                                                    |
| **`P1-08`** | **习惯一致**   | 对外顺应通用操作习惯（`⌘K`、`Esc`、Logo 回首页），对内统一组件美学、按钮顺序与词典（「删除」vs.「移出」）。                                                               | `TONE-014`、`TONE-017`、`TONE-019`、`TONE-021`、`TONE-022`、`TONE-VIS-TOKENS`、`TONE-VIS-RAW-CONTROL`                                                                                                                |
| **`P1-09`** | **即时反馈**   | 常规过渡 `≤ 250ms` 且退场更快（`--tone-ease-exit`）、随时可打断，键盘/筛选切换 `0ms`，Tab 容器顶对齐，实时数字用 `tabular-nums`，加载锁宽。                               | `TONE-001`、`TONE-MOT-001–003`、`TONE-MOT-005–009`、`TONE-MOT-011–012`                                                                                                                                               |
| **`P1-10`** | **容错可逆**   | 可逆动作直接执行并配撤销，不可逆动作先呈后果与确认，空态与报错平静说明原因并提供直接补救入口。                                                                            | `TONE-013`、`TONE-VIS-DIALOG-ACTIONS`、`TONE-MOT-006`                                                                                                                                                                |
| **`P1-11`** | **人人可用**   | 明暗双模 WCAG AA 对比度，`≥ 12px` 字号下限（`14–15px` 正文、`400/500/600` 字重），双环 `.tone-focus`，`≥ 44px` 热区，`16px` 移动端输入，中文 IME `isComposing` 防误提交。 | `TONE-002–004`、`TONE-009–010`、`TONE-012`、`TONE-VIS-FONT`、`TONE-VIS-CONTRAST`、`TONE-VIS-TYPOGRAPHY`、`TONE-VIS-OVERFLOW`、`TONE-VIS-MOBILE-ERGONOMICS`、`TONE-VIS-TIGHT-LEADING`、`TONE-MOT-004`、`TONE-MOT-010` |

可通过离线 CLI 随时按需查询单条或分级原则：

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>] [--raw] [--json]
```

### 基础体系

- **纯中性 90/9/1 与 OKLCH** — 默认 `neutral` 纯净中性画布（亮色 `#ffffff` / 暗色 `#0a0a0b`，可选 `sand` / `slate` / `paper`），暗色严格单调递升（`bg < recessed <= subtle < surface < popover <= stage`）；默认纯墨单色（`obsidian`，AAA `>= 18:1`），附带 5 套校准 OKLCH 预设（`terracotta` / `cobalt` / `forest` / `indigo` / `crimson`）、Apple G² 连续圆角与严格限定于 **3 种浮层原语** 的纯 CSS 玻璃。
- **自托管双语排印** — `Instrument Sans` + `Inter v4.1 opsz` + 自托管中文预设（默认 `MiSans VF`，支持切换 `HarmonyOS Sans` / `OPPO Sans 4.0` / `系统原生`）+ `IBM Plex Mono`，锁定 `400 / 500 / 600` 字重、`>= 12px` 下限与三档密度（`compact | default | spacious`）。
- **52 条三层正交门禁** — **24** 条离线静态 RFC 2119 规则（`TONE-001`–`TONE-024`）、**16** 条运行时 DOM 视觉卫士（`TONE-VIS-*`）及 **12** 条运行时动效事故安检（`TONE-MOT-001`–`TONE-MOT-012`），通过零 Playwright 原生 Node 22+ CDP `tone.mjs verify [--motion]` 一键执行。
- **单源跨端编译** — 一份 TypeScript Schema 确定性输出分层 CSS、Tailwind CSS v4 变量、shadcn 主题、文档站桥接（VitePress / Starlight / Fumadocs）、W3C DTCG 2025.10、Figma Variables、SwiftUI、Jetpack Compose、Flutter、React Native、鸿蒙 ArkUI 与微信小程序 WXSS。

---

## 界面一览

|                    亮色（`#ffffff` 纯中性）                     |                   暗色（`#0a0a0b` 纯炭黑）                   |
| :-------------------------------------------------------------: | :----------------------------------------------------------: |
|  ![Tone UI 首页亮色](./docs/assets/preview-overview-light.png)  | ![Tone UI 首页暗色](./docs/assets/preview-overview-dark.png) |
|            _首页（`/zh`）· 极简首屏与 11 条设计原则_            |              _暗色极性 · 单调递升、零泛灰眩光_               |
|   ![设计原则亮色](./docs/assets/preview-principles-light.png)   |  ![设计原则暗色](./docs/assets/preview-principles-dark.png)  |
| _设计原则（`/zh/system/principles`）· 7 P0 + 4 P1 正反例翻转卡_ |                _内置 27 项设计规范与交互演示_                |
|    ![组件台亮色](./docs/assets/preview-components-light.png)    |   ![组件台暗色](./docs/assets/preview-components-dark.png)   |
|     _组件台（`/zh/components`）· 194 项活体演示 Bento 展陈_     |          _116 原子 UI · 14 模块切片 · 10 套 Blocks_          |
|   ![Tokens 规范亮色](./docs/assets/preview-system-light.png)    |  ![Tokens 规范暗色](./docs/assets/preview-system-dark.png)   |
|    _Tokens（`/zh/system/tokens`）· 三层令牌链与 AAA 19.90:1_    |             _暗色 AAA 18.96:1 与实时 OKLCH 色板_             |
|     ![给 AI 用中心亮色](./docs/assets/preview-ai-light.png)     |    ![给 AI 用中心暗色](./docs/assets/preview-ai-dark.png)    |
|     _给 AI 用（`/zh/ai`）· L0–L3 渐进披露（省 94% 上下文）_     |          _离线 Skill CLI、CDP 验收与 59 组件 GenUI_          |

---

## 快速上手

先在线查看：**[194 项组件演示](https://tonenote.chendahuang.com/zh/components)** · **[27 项设计规范](https://tonenote.chendahuang.com/zh/system)** · **[给 AI 用中心](https://tonenote.chendahuang.com/zh/ai)**

### 1. 安装 Agent Skill（推荐）

```bash
npx skills add realchendahuang/tonenote
```

<details>
<summary>其他安装方式（域名直装、curl、@tonenote/cli、仓内护栏）</summary>

```bash
# 官方域名直装（/.well-known/skills/index.json）
npx skills add https://tonenote.chendahuang.com

# POSIX 一键脚本（自动链接 Claude Code / Cursor / Codex / Antigravity / Windsurf / Cline / Roo / OpenCode）
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# 通过 @tonenote/cli 安装
npx @tonenote/cli skill install --global
npx @tonenote/cli init-agent --target auto --lang zh

# 在业务仓锁定持久化护栏与构建前门禁
node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate
```

</details>

常用提示词：

- **新建界面：** `请用 Tone UI 搭建支持明暗双模式的账单与成员设置工作台，严格遵循 11 条设计原则，按需拉取 L0 与紧凑 L2 API 卡，交付前运行 tone.mjs audit。`
- **存量全仓对齐：** `将 src/ 全面对齐到 Tone UI：先运行 tone.mjs scan --write-plan 与 tone.mjs fix --write，迁移剩余原生控件，最后用 tone.mjs audit src/ --align --receipt 和 tone.mjs verify http://localhost:3000 --review-pack 验收。`
- **只读评审：** `用 Tone UI 对 http://localhost:3000 执行只读代码审计与真机视觉/动效验收（不改源码），按严重度列出所有硬伤与定位证据。`

离线 `tone.mjs` 常用命令：

```bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs principles [p0|p1|<code|id>]
node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan
node ~/.agents/skills/tone-ui/scripts/tone.mjs fix src/ --write
node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --align --receipt
node ~/.agents/skills/tone-ui/scripts/tone.mjs verify http://localhost:3000 --review-pack --sheet --motion
node ~/.agents/skills/tone-ui/scripts/tone.mjs compare .tone/verify
node ~/.agents/skills/tone-ui/scripts/tone.mjs spring snappy
node ~/.agents/skills/tone-ui/scripts/tone.mjs check-update
```

### 2. 安装 React 19 组件（`shadcn` v3 Registry）

```bash
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/button.json \
  https://tonenote.chendahuang.com/r/tone/dialog.json \
  https://tonenote.chendahuang.com/r/tone/segmented-control.json
```

在 `components.json` 中注册 `@tone` 后即可通过 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

<details>
<summary>字体包、OKLCH 预设、GenUI、Vue 3、Vanilla HTML 与原生桥接</summary>

```bash
# 字体、OKLCH 预设、无头 SDK、模块化 GenUI 与 L4 Blocks
pnpm dlx shadcn@latest add \
  https://tonenote.chendahuang.com/r/tone/fonts.json \
  https://tonenote.chendahuang.com/r/tone/themes/terracotta.json \
  https://tonenote.chendahuang.com/r/tone/sdk.json \
  https://tonenote.chendahuang.com/r/tone/json-render-core.json \
  https://tonenote.chendahuang.com/r/tone/blocks.json

# Vue 3 / Nuxt 核心层（38 个官方 SFC，43 项 Registry 交付物）
npx shadcn-vue@latest add \
  https://tonenote.chendahuang.com/r/tone-vue/base.json \
  https://tonenote.chendahuang.com/r/tone-vue/composables.json \
  https://tonenote.chendahuang.com/r/tone-vue/sdk.json \
  https://tonenote.chendahuang.com/r/tone-vue/og-image.json \
  https://tonenote.chendahuang.com/r/tone-vue/button.json

# 原生 Token 桥接
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

零构建 HTML/JS 直接引入 [`tone.min.css`](https://tonenote.chendahuang.com/packs/tone/tone.min.css) 与 [`tone-vanilla.js`](https://tonenote.chendahuang.com/packs/tone/tone-vanilla.js)（或 [`tone-sdk.js`](https://tonenote.chendahuang.com/packs/tone/tone-sdk.js)），在根容器添加 `.tone-app` 即可启用。完整 OpenUI × AG-UI 示例见 [`examples/openui-tone-ui/README.md`](./examples/openui-tone-ui/README.md)。

</details>

---

## 多框架交付分层

| 技术栈 / 平台                                    | 支持层级         | 核心产物                                                                                                                                                                             |
| :----------------------------------------------- | :--------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React 19 + Tailwind CSS v4**                   | **完整层**       | **234 项 Registry**（**116** 原子 UI、**14** 模块切片、**10** Blocks；**529** manifest 导出）、`@tone-ui/sdk`、**59 组件** `@tone-ui/json-render`、`@base-ui/react` + `motion/react` |
| **Vue 3 / Nuxt**                                 | **核心层**       | **38 个官方 Vue SFC**（`/r/tone-vue/registry.json` 共 **43** 项）、Tailwind v4 桥接、OKLCH Composables、GenUI 与 Takumi OG                                                           |
| **Vanilla / HTMX / Astro / SolidJS**             | **核心运行时**   | `tone.css` / `tone.min.css`、文档站桥接（`vitepress` / `starlight` / `fumadocs`）、`tone-vanilla.js`、`tone-sdk.js`、`tone-inspector.js`                                             |
| **Svelte 5 & 桌面端 / MV3**                      | **蓝图**         | `tone.css` + `tone-sdk.js` + `/r/tone/contracts.json`（`/r/tone/stacks/{svelte,desktop}.md`）                                                                                        |
| **iOS / Android / Flutter / RN / 鸿蒙 / 小程序** | **6 大原生桥接** | `ToneTokens.swift`、`ToneTheme.kt`、`ToneTokens.dart`、`ToneTokens.rn.ts`、`ToneTokens.ets`、`tone.wxss` 及原生 GenUI 包（`packages/native-*`）                                      |

<details>
<summary>展开查看 L0–L4 分层、AI 静态端点与仓库结构</summary>

### L0–L4 React 分层架构

| 层级                         | 职责                                                   | 产物                                                                                                                                                      |
| :--------------------------- | :----------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L0 · Foundations**         | 中性令牌、OKLCH 主题、密度、排印、图标、动效与无头 SDK | `base.json`、`theme.json`、`themes/*.json`、`fonts*.json`、`motion.json`、`icons.json`、`sdk.json`                                                        |
| **L1 · Atomic Primitives**   | 零 Radix 的 Base UI 原子件                             | **116** 个 `ui/*.json`（`ToneButton`、`ToneSwitch`、`ToneSlider`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCard`、`TonePageTransition` 等） |
| **L2 · Glass & Shells**      | 浮层专属纯 CSS 玻璃、流体交互与跨端壳层                | `glass.json`、`fluid.json`、`shells.json`、`mobile.json`                                                                                                  |
| **L3 · Domain Kits & GenUI** | 垂直业务套件与受约束生成式 UI                          | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json`、`json-render.json`（**59** 组件）                        |
| **L4 · Production Blocks**   | 端到端业务页模板                                       | `blocks.json`（**10** 套：Auth、Settings、AI Workspace、Analytics、Editorial、Billing、Onboarding、Agent Studio、Knowledge Docs、Issue Workspace）        |

### AI 原生纯静态端点（`https://tonenote.chendahuang.com`）

| 能力面                      | 端点                                                                                                                                                                                                        |
| :-------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **渐进式披露（`L0`→`L2`）** | `/r/tone/start.md` · `/r/tone/lite.md` · `/r/tone/guides/{align,genui,review-dispatch,critic,ux-walkthrough,workdir}.md` · `/r/tone/slug-index.json` · `/r/tone/recipes/index.md` · `/r/tone/api/<slug>.md` |
| **宪法与索引（`L3`）**      | `/llms.txt` · `/r/tone/llms.txt` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md` · `/r/tone/comparisons.md` · `/r/tone/comparisons-genui.md`                                                             |
| **合规与 GenUI**            | `/r/tone/audit-rules.json` · `/packs/tone/tone-inspector.js` · `/.well-known/skills/index.json` · `/r/tone/catalog.json`（`59`）· `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json`               |
| **设计工具交换**            | `/packs/tone/tokens.json`（W3C DTCG 2025.10）· `/packs/tone/figma-variables.json`                                                                                                                           |

### 仓库结构

```text
tonenote/
├── packages/
│   ├── tokens/             # 唯一 Token 与动效物理 Schema
│   ├── core/               # 11 条原则、OKLCH 引擎、24 规则审计器、DOM 契约
│   ├── css/                # 纯 CSS @layer 配方与 .tone-app 底座
│   ├── sdk/                # 无头交互行为、React/Vue/Vanilla 适配层与 WebMCP
│   ├── json-render/        # 59 组件 GenUI、A2UI/AG-UI/OpenUI 与 IM/邮件卡片编译
│   ├── vanilla/            # 零构建 ESM 运行时与 16 规则 tone-inspector.js
│   ├── vue/                # Vue 3 / Nuxt 核心层（38 个官方 SFC）
│   ├── cli/                # @tonenote/cli
│   ├── native-swift/       # SwiftUI Token 与 GenUI
│   ├── native-kotlin/      # Jetpack Compose Token 与 GenUI
│   └── native-miniprogram/ # 微信小程序 WXSS Token 与 GenUI
├── registry/systems/brands/tone/  # 模块化 CSS、React L0–L4、DESIGN.md 与 SKILL.md
├── skills/tone-ui/         # /.well-known/skills/tone-ui/ 自动同步镜像
├── apps/web/               # 10 语言纯静态官网、27 项系统规范、194 项演示与 E2E
├── scripts/                # Token、Registry、CDP skill-cli、动效安检与 SSG 管线
└── docs/                   # 架构蓝图、客观对比与 README 截图
```

</details>

---

## 客观横向对比

- **[Tone UI vs. shadcn/ui vs. Base UI vs. Oil UI vs. Impeccable](./docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md#中文摘要)**（[在线页 ↗](https://tonenote.chendahuang.com/zh/comparisons)） — 坦诚列出各竞品领先项与“什么场景不要选 Tone UI”。
- **[Tone UI (`@tone-ui/json-render`) vs. OpenUI vs. Vercel `json-render` vs. Google A2UI vs. AG-UI](./docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要)** — 厘清传输层与载荷/渲染层边界，说明各方案长短与组合方式。

---

## 隐私、兼容性与本地开发

- **兼容宿主**：Claude Code、Cursor、Codex CLI、Antigravity、Windsurf、Cline、Roo Code、OpenCode、DeepSeek Harness 及任意兼容 `SKILL.md` 的 Agent。
- **隐私边界**：`scan`、`fix`、`audit`、`theme`、`principles` 与 `compare` **100% 本地离线运行，绝不上传源码**。`check-update` 仅读取 `/.well-known/skills/index.json`（10 分钟节流、2s 超时、`.git` 静默），默认只提示不改文件；显式 `--update` 才执行 SHA-256 校验原子替换。设 `TONE_NO_UPDATE_CHECK=1` 可完全关闭。
- **环境要求**：离线 CLI 需 **Node.js 18+**（零 npm 依赖）；真机 `tone.mjs verify [--motion]` 需 **Node.js 22+** 与 Chrome/Chromium/Edge；本地仓开发需 **Node.js `>= 22`** 与 **pnpm `>= 10`**。

```bash
pnpm install
pnpm run dev                            # 构建 Registry 并启动本地文档站
pnpm run build:registry                 # 编译 Token、CSS、Registry、tone.mjs 与 AI 文档
pnpm run validate:registry -- --strict  # 零漂移与 RFC 2119 严格校验
pnpm run check                          # 类型检查 + oxlint + oxfmt + Vitest
pnpm run build                          # 生产构建 + 10 语言 SSG 预渲染
pnpm run test:e2e                       # Playwright E2E、无障碍与 Theme Studio 测试
pnpm run verify:gate                    # 并行真机视觉（16）+ 动效（12）门禁
pnpm run deploy                         # 完整构建 + 严格校验 + verify:gate + Cloudflare 上线
```

---

## 文档与致谢

- **文档**：[在线官网](https://tonenote.chendahuang.com/zh)（[English](https://tonenote.chendahuang.com/en)）· [DESIGN.md](./registry/systems/brands/tone/DESIGN.md) · [GenUI 指南](https://tonenote.chendahuang.com/r/tone/guides/genui.md) · [CHANGELOG.md](./CHANGELOG.md) · [CONTRIBUTING.zh-CN.md](./CONTRIBUTING.zh-CN.md)
- **致谢**（[完整名单 ↗](https://tonenote.chendahuang.com/zh/about#acknowledgments)）：[Oil UI](https://github.com/oil-oil/oil-ui)（原生 CDP 验收、动效安检哲学、离线对比器与三文件盲审隔离）、[Base UI](https://base-ui.com)、[shadcn/ui](https://ui.shadcn.com) 与 [shadcn-vue](https://www.shadcn-vue.com)、[components.build](https://www.components.build)、[Radix Colors](https://www.radix-ui.com/colors)（可选 `sand` 中性色阶）、[Apple HIG](https://developer.apple.com/design/human-interface-guidelines)、[Emil Kowalski](https://emilkowal.ski)、[Rauno Freiberg](https://rauno.me)、[Vercel `json-render`](https://github.com/vercel-labs/json-render)、[`skills.sh`](https://skills.sh)、[Impeccable](https://github.com/pbakaus/impeccable)、[W3C DTCG 2025.10](https://www.designtokens.org)、[Google A2UI](https://github.com/google/A2UI)、[AG-UI](https://github.com/ag-ui-protocol/ag-ui)、[OpenUI](https://github.com/thesysdev/openui)、[Tailwind CSS v4](https://tailwindcss.com)、[Motion](https://motion.dev)、[TanStack](https://tanstack.com)、[Lucide](https://lucide.dev)，以及 **Instrument Sans**、**Inter**、**IBM Plex Mono**、**MiSans VF**、**HarmonyOS Sans**、**OPPO Sans 4.0** 字体作者。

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
