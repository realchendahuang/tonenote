<div align="center">

<a href="https://tonenote.chendahuang.com/zh">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./apps/web/public/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./apps/web/public/logo.svg" />
    <img src="./apps/web/public/logo.svg" width="68" height="68" alt="Tone UI 品牌印章" />
  </picture>
</a>

# Tone UI

**开源品牌设计系统（Brand House Design System） · 简约不简单，克制不放肆**

_Radix Sand × Flexoki 90/9/1 · Apple G² 连续圆角 · Base UI + Tailwind CSS v4 · W3C DTCG & Remote MCP_

[English](./README.md) · **简体中文** · [在线官网](https://tonenote.chendahuang.com/zh) · [设计系统（39 项规范）](https://tonenote.chendahuang.com/zh/system) · [组件台（189 演示）](https://tonenote.chendahuang.com/zh/components) · [完整体系总纲](./docs/05-brand-design-system-spec.md)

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

**Tone UI（`TN-BRAND-111`, v12.0）** 是面向全品类 Web、桌面与 AI 应用的可复用开源品牌设计系统，基于 **`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`**（零 Radix UI，零 WebGL2 DOM 快照包袱）。

以 **90% Radix Sand 暖中性建筑骨架 + 9% 单色排印层级 + 1% Flexoki / OKLCH 品牌点睛色** 打造克制耐看的界面，并从单一代码真源同步交付 **shadcn/ui v3 Registry**、**W3C DTCG 2025.10**、**Figma Variables JSON**、**iOS 26 SwiftUI / Jetpack Compose / 微信小程序原生 Token 桥接** 与 **Streamable HTTP Remote MCP** 合规审计服务。

---

## 实机预览

|               亮色模式（`#FDFDFC` Radix Sand）                |                 暗色模式（`#111110` 暖炭黑）                 |
| :-----------------------------------------------------------: | :----------------------------------------------------------: |
| ![Tone UI 首页亮色](./docs/assets/preview-overview-light.png) | ![Tone UI 首页暗色](./docs/assets/preview-overview-dark.png) |
|                _交互式首页总览与浮层精工玻璃_                 |              _暖中性暗底 + 顶部 1px 漫反射高光_              |
|  ![设计系统规范亮色](./docs/assets/preview-system-light.png)  |  ![设计系统规范暗色](./docs/assets/preview-system-dark.png)  |
|     _设计系统（`/system`）· 5 大分组、39 项单点特性规范_      |          _实时 OKLCH 强调色切换与 Surface 层次解剖_          |
| ![组件演示台亮色](./docs/assets/preview-components-light.png) | ![组件演示台暗色](./docs/assets/preview-components-dark.png) |
|         _组件演示台（`/components`）· 189 项活体演示_         |       _110 独立原子 · 14 模块切片 · 10 套业务 Blocks_        |

---

## 核心哲学与五大签名

> **宪章：简约不简单，克制不放肆（Plain architectural neutral panels for layouts; pure CSS refined glass strictly for overlays; 90/9/1 Radix Sand × Flexoki color restraint; zero redundant explanatory copy.）**

1. **Radix Sand 14 步暖中性 × Flexoki 600/400 油墨色 + OKLCH 引擎**
   - 亮色 `#fdfdfc` / `#ffffff`、暗色 `#111110` / `#151514` 暖中性底盘，配合 **6 套人工校准 WCAG 2.1 AA 开源预设**（赤陶 `terracotta` / 纯墨 `obsidian` / 普鲁士蓝 `cobalt` / 松柏 `forest` / 深靛 `indigo` / 绯红 `crimson`），并支持任意自定义 `#RRGGBB` 经 OKLCH 实时推导完整明暗双套 11 个语义变量。
2. **锁定 Apple G² 连续曲率（Squircle）与同心圆角定律**
   - 矩形面板、控件与官方无字母依赖 Brand House 印章统一使用 `corner-shape: superellipse(1.75)`（配合 `getAppleSquirclePath` 跨浏览器精确 Bézier 兜底），锁定单一 5 阶圆角阶梯（`6 / 10 / 16 / 22 / 9999px`）与同心圆角公式 `R_inner = max(2px, R_outer - pad)`；胶囊、开关与头像始终保持纯圆弧 `round`。
3. **三档信息密度（Density）、纯 CSS 浮层玻璃与 5 重韧性降级**
   - 容器级 `[data-tone-density="compact" | "default" | "spacious"]` 统一调节控件高、行距与卡片留白，配 6 档响应式断点与 8 阶 Z-Index 体系。
   - 布局面板坚守实色零模糊（亮色 Shadow-Border 轮廓影 + 暗色 `1px` 顶部漫反射高光）；4 阶纯 CSS 精工玻璃（`Substrate / Vessel / Lens / Floating`）严格限定于浮层，并自动降级适配 `data-tone-surface="solid"`、`prefers-reduced-motion`、`prefers-reduced-transparency`、`prefers-contrast: more`、`forced-colors` 与 `@media print`。
4. **现代双语无衬线排印、空间路由转场与微感官工艺**
   - `Geist Variable` + `Tone CJK Sans`（`size-adjust: 95.5%` 中英等高光学缩放、`1.62 EN / 1.76–1.82 ZH` 分语种行距与字距，零阻塞巨型中文 Webfont，禁用宋体与 `Cal Sans`）+ `Geist Mono Variable`（`ss09` 斜杠零与 `2ch` 对齐），严格锁定 `400 / 500 / 600` 字重与 `15px` 默认正文基准（支持 `data-tone-font-size="13|14|15|16"`）。
   - 按钮锁宽防抖 Loading、双层 `:focus-visible` 焦点环、View Transitions 空间路由转场（`TonePageTransition`：`180ms / 120ms`，同级 `0px` / 层级 `14px` 位移）、中文 IME `isComposing` 护栏、`formatToneNumber`（真排版减号 `−`、缺失值 `—`、本地化 `万`/`亿`）以及默认静音 Opt-in 的 6 种 Web Audio 合成微声学。
5. **人机双轨同源交付（Human + AI-Native）**
   - **人类读**：5 大分组、**39 个交互式单点特性规范** [系统（/zh/system）](https://tonenote.chendahuang.com/zh/system) 与 **189 项活体演示** [组件台（/zh/components）](https://tonenote.chendahuang.com/zh/components)。
   - **AI 读**：官网唯一真源实时同步全局 Agent Skill（`/.well-known/skills/index.json` + `/skill/install.sh`，ETag 自动联动更新）、基于源码 AST 全自动生成的 `/r/tone/registry.json`、`/r/tone/manifest.json`（130 个交付项 / 491 个导出）、`/r/tone/llms.txt`、`/r/tone/docs/<name>.md`、`/packs/tone/SKILL.md`、`/packs/tone/DESIGN.md`、W3C DTCG `tokens.json`、`figma-variables.json`、`POST /api/audit` 与 Remote MCP（`/mcp`，含 RFC 2119 规则级合规审计）。

---

## L0–L4 五层架构

| 层级                            | 定位                                                 | Registry 交付                                                                                      | 代表能力                                                                                                                                                                                                                                                                                                     |
| :------------------------------ | :--------------------------------------------------- | :------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **L0 · Foundations**            | 建筑中性画布、OKLCH 主题令牌、密度、排印、图标与动效 | `base.json`、`theme.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json` | Radix Sand + Flexoki 语义色、三档 Density、Geist + Tone CJK、`ToneIcon`（1.5px 等宽 + 24 动效图标 + 32 跨端映射）、Web Audio 微声                                                                                                                                                                            |
| **L1 · Atomic Primitives**      | 零 Radix、零 WebGL2 的 Base UI 原子件                | **110 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json`                                 | `ToneButton`（锁宽 Loading + `primary`/`accent`/`glass`）、`ToneSwitch`、`ToneSlider`、`ToneCheckbox`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCommandDialog`、`ToneSelect`、`ToneCard`、`TonePageTransition`、`ToneTreeView`、`ToneFileDropzone`、`ToneRichTextEditor`、`ToneWheelPicker` 等 |
| **L2 · Refined Glass & Shells** | 纯 CSS 精工浮层玻璃、流体与跨端壳层                  | `glass.json`、`fluid.json`、`shells.json`、`mobile.json`                                           | `ToneGlass`、`ToneGlassPill`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneSlideToConfirm`、`ToneActionButton`、`ToneAppShell`、`ToneBottomTabBar`、`ToneFloatingDock`                                                                                                                                    |
| **L3 · Vertical Domain Kits**   | 四大垂直业务场景套件                                 | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json`    | SaaS 工作台套件、AI Agent Studio（`ArtifactCanvas` / `ChatThread` / `ToolCallCard` / `DiffViewer` / `StreamMarkdown`）、8+5+3 阶色盲友好 SVG 图表、TanStack 虚拟网格、文档与门户套件                                                                                                                         |
| **L4 · Production Blocks**      | 端到端业务页面模板                                   | `blocks.json`（**10 套业务 Blocks**）                                                              | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock`                                      |

---

## 快速接入

### 1. shadcn/ui v3 Registry（Web 推荐）

```bash
# 1) 安装 L0 建筑中性画布令牌（含 Radix Sand、Density、Breakpoints、Apple G² 与 Tailwind CSS v4 桥接）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) 可选：一键拉取你定制的 Flexoki / OKLCH 品牌主题色（支持 6 套预设或任意 #RRGGBB）
pnpm dlx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/theme.json?accent=terracotta"

# 3) 按需安装任意单个 L1 原子组件（写入 src/components/ui/*.tsx）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/page-transition.json

# 4) 按需安装 L2–L4 模块切片
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json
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

### 2. 原生端 Token 桥接（SwiftUI / Compose / 小程序）

```bash
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

### 3. 实时同步 Agent Skill（官网唯一真源）、Remote MCP 与 W3C DTCG

一次安装到本机，AI 每次激活自动通过 HTTP `ETag`（`304` 毫秒级增量）联动官网最新规范、按需拉取 AST 源码并在交付前完成 RFC 2119 红线自检：

```bash
# 一键全局安装（自动兼容 Antigravity / Claude Code / Cursor / Codex / ~/.agents/skills）
curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh

# 或通过 Agent Skills 开放发现协议（/.well-known/skills/index.json）
npx skills add https://tonenote.chendahuang.com

# 或通过 @tonenote/cli
npx @tonenote/cli skill install --global
```

- **Agent Skills 开放发现**：[`/.well-known/skills/index.json`](https://tonenote.chendahuang.com/.well-known/skills/index.json) · [`/skill/install.sh`](https://tonenote.chendahuang.com/skill/install.sh)
- **RFC 2119 合规审计接口**：`POST https://tonenote.chendahuang.com/api/audit`（规则清单 [`/api/audit/rules`](https://tonenote.chendahuang.com/api/audit/rules)）
- **Remote MCP（Streamable HTTP JSON-RPC 2.0）**：`https://tonenote.chendahuang.com/mcp`
- **紧凑 AI 索引与 Skill 包**：[`/r/tone/llms.txt`](https://tonenote.chendahuang.com/r/tone/llms.txt) · [`/r/tone/manifest.json`](https://tonenote.chendahuang.com/r/tone/manifest.json) · [`/packs/tone/SKILL.md`](https://tonenote.chendahuang.com/packs/tone/SKILL.md) · [`/packs/tone/DESIGN.md`](https://tonenote.chendahuang.com/packs/tone/DESIGN.md)
- **设计工具交换格式**：[`/packs/tone/tokens.json`](https://tonenote.chendahuang.com/packs/tone/tokens.json)（W3C DTCG 2025.10）· [`/packs/tone/figma-variables.json`](https://tonenote.chendahuang.com/packs/tone/figma-variables.json)

---

## 本地开发与校验

```bash
pnpm install
pnpm run generate:assets
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run typecheck:tsc
pnpm run build
pnpm run deploy
```

贡献指南见 [CONTRIBUTING.md](./CONTRIBUTING.md)，版本演进与废弃策略见 [CHANGELOG.md](./CHANGELOG.md)。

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
