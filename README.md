# Tone UI

> **单一标准空间工艺设计系统（`TN-BRAND-111`, v12.0）**  
> 面向 SaaS 工作台、AI Agent Studio、知识文档与跨形态应用的开源 UI 体系：`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`（零 Radix UI），搭配 iOS 26 / Android / 小程序原生 Token 与液态玻璃材质桥接。  
> 官网与文档：`https://tonenote.chendahuang.com`

---

## 核心定位与三大护城河

在 AI Coding 与现代产品开发环境中，大多数组件库要么退化为千篇一律的默认模板，要么堆砌海量换肤选项沦为“缝合怪”。**Tone UI** 选择**单一视觉标准**与**克制的空间纪律**，建立三条清晰护城河：

1. **空间材质二元律（Paper Content × Neutral Liquid Glass Chrome）**
   - **正文内容平面 100% 实色高对比**：基于 14 阶 Zinc 对齐中性灰（`--tone-neutral-0..950`），亮色 `#FFFFFF` 纯白纸面，暗色拉开 5 阶精确高度阶梯（`#09090B` 画布 → `#0C0C0F` 凹槽 → `#111114` 侧栏 → `#131316` 卡片 → `#1D1D22` 浮层 → `#27272A` 弱填充），全色对满足 WCAG 2.1 AA/AAA。
   - **浮空操控层中性液态玻璃**：仅作用于悬浮顶栏、弹窗、抽屉、浮窗、菜单、通知、灵动胶囊与悬浮输入框；默认采用跨浏览器一致的 CSS `backdrop-filter`（`14px/6px`）+ 45° 纯中性菲涅尔高光边（**默认零 RGB 色散**），桌面 Chromium 独立胶囊/Hero 可显式开启 `optical="refraction"` 渐进增强；内置 `ToneGlassSurfaceContext` 自动防叠玻璃、`data-tone-surface="solid"` 实色退回与全套无障碍媒询降级。
2. **中英双语 / CJK 优先的工程洁癖**
   - **Geist + Tone CJK Sans 排印引擎**：`Geist Variable` 搭配内置于 `tokens.css` 的 `Tone CJK Sans`（`size-adjust: 96%` 精准对齐中西文 x-height，零巨型中文 Webfont 阻塞），`Geist Mono Variable` 启用 `ss09` 斜杠零并移出缩放置换以保住代码 `2ch` 严格对齐，另配 `--tone-font-kbd` 修正 `⌘`/`⌥`/`↵` 键帽基线。
   - **全链条中文交互守卫**：输入框全量内置 `isComposing` 输入法护栏、`formatToneNumber` 输出真正排版减号 `−` 与本地化单位（`万`/`亿`/`万亿`）、`.tone-prose` 中文行高 `1.75` + `40ic` 行宽、`--tone-text-2xs` `10px` 可读性底线与 `20px`（`--tone-text-xl-plus`）字号阶梯。
3. **跨形态自适应 + AI-Native 协议交付**
   - **Web 生产级组件库 + 原生端桥接**：Web 端提供完整 React + Base UI 交互组件（`< 768px` 自动将选择器/日期/菜单降级为底部 `ToneSheet`/`ToneActionSheet`，表格降级为描边卡片，内置 `useToneVisualViewport` 虚拟键盘追踪）；原生端同步直出 **iOS 26 `.glassEffect()`（`ToneTokens.swift`）**、**Jetpack Compose（`ToneTheme.kt`，含 `reduceTransparency` 与 Android 12+ `RenderEffect`/Haze 参考）** 与 **微信小程序（`tone.wxss`）** Token 与玻璃材质桥接。
   - **AI 渐进式发现与合规闭环**：直接暴露 `/r/tone/registry.json`、`/r/tone/manifest.json`（含 L0–L4 分层与 AST 级 Props）、`/r/tone/llms.txt` 与 Remote MCP（`/mcp`，支持 `search_components`、`get_component_spec`、`get_design_tokens`、`audit_ui_compliance`）。

---

## L0–L4 五层组件架构

| 层级 | 定位 | Registry 交付形态 | 代表能力 |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | 令牌、排版、图标、动效与工具底座 | `base.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json` | 14 阶中性灰、P3/OKLCH 渐进广色域、Geist + CJK、`ToneIcon`（1.5px + 32 组原生图标映射）+ 24 个动效图标、opt-in Web Audio 微声学 |
| **L1 · Atomic Primitives** | 零 Radix 的 Base UI 与空间工艺原子件 | **79 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json` | 完整表单/按钮/浮层/导航/反馈/数据原语；含 12 个新增原子件：`ToneSplitButton`、`ToneInlineEdit`、`ToneTimePicker`/`DateTimePicker`、`ToneProgressRing`、`ToneTreeSelect`/`Cascader`、`ToneLightbox`/`ImageCompare`、`ToneMentionInput`、`ToneColorPicker`、`ToneCallout`、`ToneToc`、`ToneRating`、`ToneCarousel` |
| **L2 · Spatial Chrome & Shells** | 液态玻璃、流体交互与应用级壳层 | `glass.json`、`fluid.json`、`shells.json`、`mobile.json` | `ToneGlass`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneFluidTray`、`ToneDynamicPill`、`ToneSelectionToolbar`、`ToneAppShell`（含右侧 `inspector` 与移动抽屉）、`ToneMobileHeader`、`ToneBottomTabBar`、`ToneFloatingDock`、`ToneDesktopTitlebar` |
| **L3 · Vertical Domain Kits** | 四大垂直业务场景套件 | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json` | **SaaS 工作台**（`PropertyInspector`/`MasterDetail`/`KanbanBoard`/`NotificationCenter`/`ActivityFeed`/`PermissionMatrix`/`ApiKeyList`/`PricingTable`/`FilterBar` v2/`SplitPane`/`ShortcutRecorder`）；**AI Agent Studio**（`ArtifactCanvas`/`ChatThread`/`ToolCallCard`/`ContextTray`/`AgentGraph`/`DiffViewer` v2/`StreamMarkdown`/`InlineReview`）；**数据可视化**（8 阶+色盲友好 `LineArea`/`Bar`/`Combo`/`MatrixHeatmap`/`Funnel`/`RadialGauge`/`ChartSyncProvider` + `VirtualDataGrid` v2）；**品牌与知识库**（`EditorialHero`/`FeatureStage`/`SlashMenu`/`AnnotationThread`/`DocumentHeader`/`BookmarkCard`） |
| **L4 · Production Blocks** | 数据驱动的端到端业务模板 | `blocks.json`（**10 套业务 Blocks**） | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock` |

---

## 快速接入

### 1. shadcn/ui v3 Registry（Web 推荐，按需单文件或切片安装）

```bash
# 1) 安装 L0 基础令牌与 Tailwind CSS v4 桥接
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) 按需安装任意单个 L1 原子组件（共 79 个，互不捆绑巨石文件）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/split-button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/inline-edit.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/callout.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/toc.json

# 3) 按需安装 14 个模块化切片（L0/L2/L3/L4）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json       # 中性液态玻璃 + 渐进边缘模糊
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fluid.json       # 流体托盘、灵动胶囊与选区浮条
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json      # 页面应用壳层（AppShell / PageHeader）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mobile.json      # 移动端与桌面端壳层
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/patterns.json    # SaaS 工作台模式套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json          # AI Agent Studio 套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai-stream.json   # Streamdown 流式 Markdown & 行内审批
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/charts.json      # 8 阶 + 色盲友好 SVG 图表
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/data-grid.json   # TanStack 2,000+ 行虚拟网格
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json   # 品牌门户与知识编辑套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json      # 10 套生产级业务 Blocks
# 以及 0 依赖轻量切片：avatar.json / empty-state.json / icons.json，或全量套件 all.json
```

在项目 `components.json` 中配置命名空间后可直接按 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### 2. 原生端 Token 与玻璃材质桥接（SwiftUI / Compose / 小程序）

```bash
# iOS / macOS SwiftUI（iOS 26 .glassEffect() + 4 档 ToneGlassClarity + ToneSFSymbol + ToneHaptics）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift

# Android Jetpack Compose（Material 3 + LocalToneColors + reduceTransparency + Android 12+ RenderEffect/Haze 参考）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt

# 微信小程序（page 变量 + @supports 液态玻璃 + 暗黑适配 + .tone-surface-solid 退回）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/tone.wxss -o tone.wxss
```

### 3. Remote MCP & 零依赖 CLI（AI Coding Agent 接入）

- **Remote MCP（Streamable HTTP JSON-RPC 2.0）**：`https://tonenote.chendahuang.com/mcp`
  - 核心组件工具：`search_components`、`get_component_spec`、`get_design_tokens`、`audit_ui_compliance`
  - 机器索引端点：`/r/tone/llms.txt`、`/r/tone/manifest.json`、`/r/tone/registry.json`、`/packs/tone/SKILL.md`、`/packs/tone/DESIGN.md`
- **零依赖 CLI（`@tonenote/cli`）**：

```bash
npx @tonenote/cli init tone --agent all --cjk
npx @tonenote/cli pull tone --cjk
npx @tonenote/cli pull tone --format native --dir ./tokens/tone
```

---

## 官网导航与交互体系

主站（`apps/web/`）由 Tone UI 自身 100% 自举驱动，围绕四条核心路径组织：

| 栏目 | 路径 | 内容 |
| :--- | :--- | :--- |
| **首页** | `/` (`/$lang`) | 纸面 × 液态玻璃双形态实景工作台、一键安装命令、L0–L4 三大核心入口与原生/AI 端点 |
| **样式（Foundations）** | `/foundations` | 14 阶中性灰、暗色 5 阶高度、Geist + CJK 字阶、圆角/动效与克制的功能强调色/人体工学预览 |
| **组件（Components）** | `/components` | 按 L1–L4 心智分层与业务场景筛选浏览全部组件、材质徽标、交互演示、安装命令与 AST Props 表 |
| **示例（Showcases）** | `/showcases` | 7 套完整可交互全页示例（官网、工作台、AI 对话、登录与设置、任务列表、文档、手机端），支持桌面/平板/手机切换与源码查看 |
| **关于（About）** | `/about` | 架构栈、开源协议与机器发现端点总览 |

---

## 仓库结构与 ToneNote 扩展归档

本仓库同时承载 **Tone UI（旗舰主线）** 与底层 **ToneNote 212 套历史设计系统上下文归档**（111 品牌参考 + 101 风格主题，仍通过 `/packs/<slug>/*`、`/r/<slug>/theme.json`、`@tonenote/cli` 与 Remote MCP 向后兼容提供服务）：

```text
tonenote/
├── registry/systems/brands/tone/      # Tone UI v12.0 唯一源码真源
│   ├── tokens.css                     # 全部语义令牌、Tone CJK Sans、液态玻璃与无障碍规则
│   ├── DESIGN.md / SKILL.md / pack.json
│   ├── modules/                       # 真实模块化源码
│   │   ├── ui/*.tsx                   # 79 个独立原子 UI 原语
│   │   ├── glass.tsx / fluid.tsx / shells.tsx / mobile.tsx
│   │   ├── patterns.tsx / ai.tsx / ai-stream.tsx / charts.tsx / data-grid.tsx / editorial.tsx
│   │   └── blocks.tsx                 # 10 套生产级业务 Blocks
│   └── examples/*.tsx                 # 同源全页业务示例
├── registry/systems/{brands,themes}/  # 扩展归档：212 套设计系统 Context Pack 真源
├── packages/
│   ├── core/                          # @tonenote/core（色值/WCAG/Tailwind v4/shadcn/DTCG/Figma/SwiftUI/Compose/WXSS 导出）
│   └── cli/                           # 零依赖 @tonenote/cli
├── scripts/
│   ├── tone-bundler.ts                # AST 级 Tone UI 组装器与 L0–L4 分层依赖解析
│   ├── build-registry.ts              # 增量构建 _packs/*、_r/tone/*、manifest.json、llms.txt 与一致性自检
│   └── validate-registry.ts           # 全仓严格质量与 WCAG 门禁
└── apps/web/
    ├── src/                           # Tone UI 官网 SPA（100% 自举真源组件）
    └── worker/                        # Cloudflare Workers + Hono 边缘分发与 Remote MCP
```

---

## 本地开发与校验

```bash
pnpm install
pnpm run build:registry
pnpm run validate:registry -- --strict
pnpm run check
pnpm run typecheck:tsc
pnpm run test
pnpm run build
pnpm run dev
```

---

## License

采用 **MIT License** 开源。Tone UI（`TN-BRAND-111`）为 MIT 原创设计系统；扩展归档中的第三方品牌参考条目均为 Unofficial Clean-room Open-Source Study，不含任何原厂商标或闭源字体二进制文件。
