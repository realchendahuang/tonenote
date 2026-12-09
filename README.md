# Tone UI

> **建筑级中性母体设计系统 · 纯 CSS 精工浮层玻璃 · 精密弹簧触感 · OKLCH 自定义主题色引擎**  
> 面向全品类 Web 与 AI 应用的可复用开源 UI 体系：`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`（零 Radix UI，零 WebGL2 DOM 快照包袱）。以 **90% 克制耐看的建筑级中性骨架** 搭配 **10% 可自由定制的 OKLCH 品牌主题色与精工浮层玻璃**，同步提供 iOS 26 SwiftUI / Jetpack Compose / 微信小程序原生 Token 桥接与 Remote MCP。  
> 官网与文档：`https://tonenote.chendahuang.com`

---

## 核心哲学与四大签名

> **黄金法则：Plain architectural neutral panels for layouts; pure CSS refined glass strictly for overlays; OKLCH-derived brand accent for identity.**

1. **OKLCH 主题色配方引擎（一套母体，长出不同产品）**
   - 内置 **6 套经过 WCAG 2.1 AA 亮/暗双检的签名主色**（钴蓝 `cobalt` / 墨黑 `obsidian` / 陶土 `terracotta` / 松柏 `forest` / 深靛 `indigo` / 绯红 `crimson`），并支持任意自定义 `#RRGGBB` 品牌色实时推导全套语义变量。
   - 提供三大顶层母体旋钮：
     - **中性画布底色（`tint`）**：`pure`（纯建筑冷灰 `#FBFBFC` / `#08090A`）、`subtle`（1.5% 品牌色相微染呼吸感）、`warm`（温润纸面微暖灰）；
     - **同心圆角几何（`radius`）**：`sharp`（利落 4–8px）、`balanced`（经典 6–12px）、`soft`（柔和 10–18px）；
     - **浮层材质（`surface`）**：`glass`（纯 CSS 精工浮层玻璃）或 `solid`（高对比纯实色退回）。
2. **纯 CSS 精工浮层玻璃（零 WebGL2，零 DOM 快照，100% 生产可靠）**
   - 浏览器原生合成 `backdrop-filter` + 标定双层 `1px` 内高光描边（specular rim）+ 明暗自适应微润色，仅用于 Sticky 顶栏、⌘K 命令面板、Dialog/Sheet、Popover、Toast 与悬浮 Dock。
   - 底层滚动列表、数据图表与 AI 流式对话实时同步不穿帮，自动响应 `prefers-reduced-transparency`、`prefers-contrast: more`、`forced-colors` 与 `data-tone-surface="solid"`。
3. **轻盈原子原语 + 精密物理弹簧触感**
   - 每个 L1 原子组件（`button.json` / `switch.json` / `slider.json` / `checkbox.json` 等）体积仅 **数 KB**，源码清澈可控。
   - `ToneSwitch` 支持拖拽与按压胶囊拉伸，`ToneSlider` 支持单/双滑块与色温光谱轨道，`ToneSegmentedControl` / `ToneTabs` 采用 `motion/react` 弹簧胶囊位移，克制、顺手且零黑盒。
4. **CJK 优先双语排印 + AI-Native 交付**
   - `Geist Variable` + `Tone CJK Sans`（`size-adjust: 96%` 精准对齐中西文 x-height，零巨型中文 Webfont 阻塞）+ `Geist Mono Variable`（`ss09` 斜杠零与 `2ch` 严格对齐）。
   - 输入框全量内置 `isComposing` 输入法护栏、`formatToneNumber` 输出真正排版减号 `−` 与本地化单位（`万`/`亿`）。
   - 直出 `/r/tone/registry.json`、`/r/tone/manifest.json`、`/r/tone/llms.txt`、`/packs/tone/SKILL.md` 与 Remote MCP（`/mcp`）。

---

## L0–L4 五层架构

| 层级 | 定位 | Registry 交付 | 代表能力 |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | 建筑中性画布、OKLCH 主题令牌、排版、图标与动效 | `base.json`、`theme.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json` | 中性建筑色板、OKLCH 动态主题覆盖、Geist + Tone CJK Sans、`ToneIcon`（1.5px + 24 动效图标） |
| **L1 · Atomic Primitives** | 零 Radix、零 WebGL2 的 Base UI 原子件 | **81 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json` | `ToneButton`（含 `primary` / `accent` / `glass`）、`ToneSwitch`、`ToneSlider`、`ToneCheckbox`、`ToneSegmentedControl`、`ToneTabs`、`ToneDialog`、`ToneCommandDialog`、`ToneSelect`、`ToneCard` 等 |
| **L2 · Refined Glass & Shells** | 纯 CSS 精工浮层玻璃、流体与跨端壳层 | `glass.json`、`fluid.json`、`shells.json`、`mobile.json` | `ToneGlass`、`ToneGlassPill`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneSlideToConfirm`、`ToneActionButton`、`ToneAppShell`、`ToneBottomTabBar`、`ToneFloatingDock` |
| **L3 · Vertical Domain Kits** | 四大垂直业务场景套件 | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json` | SaaS 工作台套件、AI Agent Studio（`ArtifactCanvas` / `ChatThread` / `ToolCallCard` / `DiffViewer` / `StreamMarkdown`）、8 阶色盲友好 SVG 图表、TanStack 虚拟网格、文档与门户套件 |
| **L4 · Production Blocks** | 端到端业务页面模板 | `blocks.json`（**10 套业务 Blocks**） | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock` |

---

## 快速接入

### 1. shadcn/ui v3 Registry（Web 推荐）

```bash
# 1) 安装 L0 建筑中性画布令牌与 Tailwind CSS v4 桥接
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) 可选：一键拉取你定制的 OKLCH 品牌主题色（支持预设或任意 #RRGGBB）
pnpm dlx shadcn@latest add "https://tonenote.chendahuang.com/r/tone/theme.json?accent=terracotta&tint=subtle&radius=balanced"

# 3) 按需安装任意单个 L1 原子组件（写入 src/components/ui/*.tsx）
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
pnpm dlx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json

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

### 3. Remote MCP & AI Coding Agent 接入

- **Remote MCP（Streamable HTTP JSON-RPC 2.0）**：`https://tonenote.chendahuang.com/mcp`
- **紧凑 AI 索引**：`/r/tone/llms.txt` · `/r/tone/manifest.json` · `/packs/tone/SKILL.md` · `/packs/tone/DESIGN.md`

---

## 本地开发与校验

```bash
pnpm install
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run build
pnpm run deploy
```

## License

采用 **MIT License** 开源。
