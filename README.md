# Tone UI

> **物理 WebGL2 液态玻璃 + 建筑级中性画布设计体系（`TN-BRAND-111`, v12.0）**  
> 彻底告别廉价渐变雾霾与泛滥毛玻璃卡片，以 **Razor-Clean 建筑级单色中性工作室画布** 衬托 **真实物理 WebGL2 液态玻璃（Physical WebGL2 Liquid Glass）**。面向 SaaS 工作台、AI Agent Studio、知识文档与跨形态应用的开源 UI 体系：`React 19 + Tailwind CSS v4 + @base-ui/react + lucide-react + motion/react`（零 Radix UI），内建单例空闲 `0-rAF` WebGL2 光学物理引擎，并同步提供 iOS 26 `.glassEffect()` / Jetpack Compose / 微信小程序原生材质桥接。  
> 官网与文档：`https://tonenote.chendahuang.com`

---

## 核心哲学与三大支柱

> **黄金法则：Glass on controls, overlays & focal media cards; plain razor-clean neutral panels for layouts.**  
> 真实物理液态玻璃专属于**交互控件、雕塑感浮层弹窗与焦点视觉卡片**；普通页面布局面板、侧边栏、表单、表格与代码块保持极简建筑中性平面与 `1px` 极细分割线，让每一滴液态玻璃在清澈几何底面上产生真正震撼的折射焦点。

1. **真实物理 WebGL2 液态玻璃引擎（Idle `0-rAF`）+ 极简建筑中性画布**
   - **建筑级单色中性画布（零粉紫渐变雾霾，零伪彩虹边框）**：
     - 亮色：`#FBFBFC`（页面底面）、`#ECECEE`（`.tone-stage` 展台）、`#FFFFFF`（纯白内容面）、`#F3F3F5`（次级底面）与 `rgba(10, 20, 40, 0.075)` `1px` 极细建筑线框；
     - 暗色：`#08090A`（页面底面）、`#121315`（`.tone-stage` 展台）、`#0D0E10`（暗色内容面）、`#131416`（次级底面）与 `rgba(220, 230, 255, 0.08)` `1px` 极细建筑线框；
     - **光学标定网格（`.tone-optical-grid`）**：径向淡出的 `40px` 极细建筑基准网格，专为透明 WebGL2 液态镜头提供肉眼可见的光学折弯参照。
   - **单一静止 `0-rAF` WebGL2 物理光学内核 + 全屏光学波浪引擎**（致敬 Apple iOS 26 / macOS Tahoe Liquid Glass 光学规范与 [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass)）：
     - 实时渲染指针朝向高光边缘（`cursorLight`，40% 指向偏移）、边缘环境色镜像反射（`MIRROR`）、按压内光晕（`GLOW` 与 `data-tone-glass-item` / `data-tone-glass-pick` 父玻璃点亮）、弹性形变拉扯与 `0.40` 回弹（`PULL`）、液滴内聚（`COHESION`）、欠阻尼水滴弹簧物理（`hoverX ω17/ζ0.42`、`hoverY ω12/ζ0.34`、`press ω16/ζ0.60`）以及干净克制的光学色散（`dispersion = 0.12`）；
     - **全屏光学扭曲波浪（`toneSweepPage` / `toneGatherPage` / `tonePullPage`）**：明暗主题切换通过 View Transitions + WebGL2 抛物线折射光波（`look: "band"`）扫过全页（并同步 flush `CSSTransition` 避免半插值色），首屏探索滑动支持拖拽聚拢与中心径向折射波（`look: "wave"`）切页，Toast 到达附带扩散涟漪，全链条遵循 `prefers-reduced-motion` 与任意按键/指针即时打断；
     - 静止时严格 **`0-rAF`**，零持续 GPU 轮询消耗；所有浮层容器与遮罩标注 `data-tone-glass-skip=""` 彻底杜绝自拍暗幕；自动响应 `prefers-reduced-transparency`、`prefers-contrast: more`、`forced-colors`、`@media print` 与 `data-tone-surface="solid"` 无障碍实色退回。
   - **五大标定光学预设（`ToneLiquidLayer`）+ `ToneLiquidPopup`**：
     - **`clear`**（`blur = 0`、`tint = 0`）：纯清透明折射镜片，按钮、透明输入框（`ToneInput surface="glass"`）、选择器触发器与一体化按钮组（`ToneButtonGroup`）直接折弯底层 40px 网格与文字；
     - **`tinted`**（`blur = 0`、`edgeClear = 0.02`）：饱满硅胶感透光着色光学镜片；
     - **`card`**（`bendMode = "radial"`、`blur = 3`、亮色零黑边）：高通透焦点媒体与特色展示卡片（`<ToneCard variant="glass">`）；
     - **`dialog`**（`rounded-[38px]`、`blur = 10.25`、`frostMix = 0.89`、`0.3px` 光学发丝边）：无内横线的雕塑感毛玻璃弹窗与 `⌘K` 命令面板（配 `ToneDialogAction` 柔和操作胶囊与 `Cmd+.` 快捷键）；
     - **`pill` / `ToneLiquidPopup`**：悬浮胶囊、Dock、底栏及 `stretch` / `morph` 弹簧变形浮层菜单。
   - **静止纯白胶囊 → 按压放大液态透镜（White Pill to Magnifying Droplet）**：
     - `ToneSwitch`（`64×28px`，支持按住拖拽 + flick 速度甩动切换）、`ToneSlider`（`12px` 轨道，`49.5×25.5px` 纯白胶囊按住膨胀 `1.86×` 为 `91.9×45px` 零雾度放大液滴，`PRESS_LEAD` 偏心折弯蓝灰交界，零拖拽焦点框）、`ToneCheckbox`（穹顶 0-frost WebGL2 晶体玻璃帽 + 弹簧自绘对勾）、`ToneSegmentedControl`、`ToneTabs` 与 `ToneSlideToConfirm`（`size="hero"` `384×96px` 单色中性无填充轨道 `fill={false}`）；
     - 控件静止态按 `clear = 1 - frost` 衰减内阴影与反光，保持 100% 洁净微凸纯白胶囊，按下/拖动瞬间化作零雾度放大液态镜头，释放以水滴弹簧利落归位。
2. **中英双语 / CJK 优先的工程洁癖**
   - **Geist + Tone CJK Sans 排印引擎**：`Geist Variable` 搭配内置于 `tokens.css` 的 `Tone CJK Sans`（`size-adjust: 96%` 精准对齐中西文 x-height，零巨型中文 Webfont 阻塞），`Geist Mono Variable` 启用 `ss09` 斜杠零并保住代码 `2ch` 严格对齐，另配 `--tone-font-kbd` 修正 `⌘`/`⌥`/`↵` 键帽基线。
   - **全链条中文交互守卫**：输入框全量内置 `isComposing` 输入法护栏、`formatToneNumber` 输出真正排版减号 `−` 与本地化单位（`万`/`亿`/`万亿`）、`.tone-prose` 中文行高 `1.75` + `40ic` 行宽、`--tone-text-2xs` `10px` 可读性底线与 `20px`（`--tone-text-xl-plus`）字号阶梯。
3. **跨形态自适应 + AI-Native 协议交付**
   - **Web 生产级组件库 + 原生光学材质桥接**：Web 端提供完整 React + Base UI 交互组件（`< 768px` 自动将选择器/日期/菜单降级为底部 `ToneSheet`/`ToneActionSheet`，表格降级为移动卡片列表，内置 `useToneVisualViewport` 虚拟键盘追踪）；原生端同步直出 **iOS 26 `.glassEffect()` 桥接（`ToneTokens.swift`）**、**Jetpack Compose（`ToneTheme.kt`，含 `reduceTransparency` 与 Android 12+ `RenderEffect`/Haze）** 与 **微信小程序（`tone.wxss`）**。
   - **AI 渐进式发现与合规闭环**：直接暴露 `/r/tone/registry.json`、`/r/tone/manifest.json`（含 L0–L4 分层与 AST 级 Props）、`/r/tone/llms.txt` 与 Remote MCP（`/mcp`，支持 `search_components`、`get_component_spec`、`get_design_tokens`、`audit_ui_compliance`）。

---

## L0–L4 五层组件架构

| 层级 | 定位 | Registry 交付形态 | 代表能力 |
| :--- | :--- | :--- | :--- |
| **L0 · Foundations** | 建筑中性画布令牌、光学网格、排版、图标与动效 | `base.json`、`utils.json`、`portal.json`、`format.json`、`motion.json`、`icons.json` | `#FBFBFC`/`#08090A` 工作室色板、`.tone-stage` 与 `.tone-optical-grid`、`#C6C5C9`/`#34353B` + `#3291FF` 控件轨道令牌、Geist + Tone CJK Sans、`ToneIcon`（1.5px + 32 组原生映射）+ 24 个动效图标、opt-in Web Audio 微声学 |
| **L1 · Atomic Primitives** | 零 Radix 的 Base UI 原子件（WebGL2 控件 + 纯净中性容器） | **81 个独立原子 `ui/*.json`** + `avatar.json`、`empty-state.json` | `ToneSwitch`（拖拽/flick）/ `ToneSlider`（12px 轨道 1.86× 水滴）/ `ToneCheckbox`（穹顶 WebGL2 玻璃帽）/ `ToneSegmentedControl` / `ToneTabs` 内置静止纯白→按压放大液滴镜头；`ToneButton` & 一体化 `ToneButtonGroup` & `ToneInput surface="glass"` & `ToneSelect` 具备 0-blur 清透折弯；`ToneDialog`（含 `ToneDialogAction`）/ `ToneCommandDialog`（`⌘K`）/ `ToneToaster`（到达涟漪）采用 WebGL2 雕塑毛玻璃；`ToneCard` 默认纯净建筑白/暗灰平面并支持 `variant="glass"`；按需自动解析 `glass.json` |
| **L2 · Unified WebGL2 Liquid Glass & Shells** | 单例 WebGL2 物理光学内核、全屏光波、流体与壳层 | `glass.json`（含 `glass-liquid.json` 兼容重导出）、`fluid.json`、`shells.json`、`mobile.json` | `ToneLiquidLayer`（`clear` / `tinted` / `card` / `dialog` / `pill`）、`ToneLiquidPopup`、`ToneLiquidSurface`、`ToneLiquidLens`、`ToneLiquidCheckbox` / `useToneLiquidCap`、`ToneLiquidActionButton`、`ToneSlideToConfirm`（`384×96px` `fill={false}` 英雄态）、`toneSweepPage` / `toneGatherPage` / `tonePullPage`、`ToneGlass`、`ToneProgressiveBlur`、`ToneScrollHeader`、`ToneFluidTray`、`ToneDynamicPill`、`ToneSelectionToolbar`、`ToneAppShell`、`ToneMobileHeader`、`ToneBottomTabBar`、`ToneFloatingDock`、`ToneDesktopTitlebar` |
| **L3 · Vertical Domain Kits** | 四大垂直业务场景套件 | `patterns.json`、`ai.json`、`ai-stream.json`、`charts.json`、`data-grid.json`、`editorial.json` | **SaaS 工作台**（`PropertyInspector`/`MasterDetail`/`KanbanBoard`/`NotificationCenter`/`ActivityFeed`/`PermissionMatrix`/`ApiKeyList`/`PricingTable`/`FilterBar`/`SplitPane`）；**AI Agent Studio**（`ArtifactCanvas`/`ChatThread`/`ToolCallCard`/`ContextTray`/`AgentGraph`/`DiffViewer`/`StreamMarkdown`/`InlineReview`）；**数据可视化**（8 阶 + 色盲友好 SVG 图表 + `VirtualDataGrid`）；**品牌与知识库**（`EditorialHero`/`FeatureStage`/`SlashMenu`/`AnnotationThread`/`DocumentHeader`/`BookmarkCard`） |
| **L4 · Production Blocks** | 数据驱动的端到端业务模板 | `blocks.json`（**10 套业务 Blocks**） | `ToneAuthGlassBlock`、`ToneSettingsWorkspaceBlock`、`ToneAiWorkspaceBlock`、`ToneAnalyticsDashboardBlock`、`ToneEditorialPortalBlock`、`ToneAgentStudioBlock`、`ToneIssueWorkspaceBlock`、`ToneBillingTeamBlock`、`ToneOnboardingWizardBlock`、`ToneKnowledgeDocsBlock` |

---

## 快速接入

### 1. shadcn/ui v3 Registry（Web 推荐，按需单文件或切片安装）

```bash
# 1) 安装 L0 建筑级中性画布令牌、光学网格与 Tailwind CSS v4 桥接
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json

# 2) 按需安装任意单个 L1 原子组件（共 81 个，WebGL2 控件自动解析 glass.json 依赖）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/card.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/dialog.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/switch.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/slider.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/segmented-control.json
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/tabs.json

# 3) 按需安装模块化切片（L0/L2/L3/L4）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/glass.json       # L2 物理 WebGL2 液态玻璃单例引擎与光学原语
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fluid.json       # 流体托盘、灵动胶囊与选区浮条
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/shells.json      # 应用壳层（AppShell / PageHeader）
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mobile.json      # 移动端与桌面端壳层
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/patterns.json    # SaaS 工作台模式套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai.json          # AI Agent Studio 套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/ai-stream.json   # Streamdown 流式 Markdown & 行内审批
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/charts.json      # 8 阶 + 色盲友好 SVG 图表
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/data-grid.json   # TanStack 2,000+ 行虚拟网格
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/editorial.json   # 品牌门户与知识编辑套件
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/blocks.json      # 10 套生产级业务 Blocks
# 兼容保留 glass-liquid.json（轻量重导出至 glass.json），或一键安装全量套件 all.json
```

在项目 `components.json` 中配置命名空间后可直接按 `@tone/<name>` 安装：

```json
{
  "registries": {
    "@tone": "https://tonenote.chendahuang.com/r/tone/{name}.json"
  }
}
```

### 2. 原生端 Token 与光学材质桥接（SwiftUI / Compose / 小程序）

```bash
# iOS / macOS SwiftUI（iOS 26 .glassEffect() 光学预设 + 中性建筑画布令牌 + ToneSFSymbol + ToneHaptics）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift -o ToneTokens.swift

# Android Jetpack Compose（Material 3 + LocalToneColors + 建筑中性色板 + reduceTransparency + RenderEffect/Haze）
curl -fsSL https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt -o ToneTheme.kt

# 微信小程序（page 建筑中性变量 + .tone-stage / .tone-optical-grid + @supports 液态玻璃 + 暗黑与无障碍实色退回）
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

主站（`apps/web/`）由 Tone UI 自身 100% 自举驱动，以清爽克制的建筑中性展台 + 光学网格衬托每一枚真实物理 WebGL2 液态玻璃控件：

| 栏目 | 路径 | 内容 |
| :--- | :--- | :--- |
| **首页** | `/` (`/$lang`) | 建筑工作室首屏 + 居中超大 `ToneSlideToConfirm size="hero"` + 光学网格上的实时可交互 WebGL2 控件展台（Switch / Slider / Segmented / Button / Glass Card / Sculptural Dialog） |
| **基础（Foundations）** | `/foundations` | 单色中性工作室色板、`.tone-stage` 与 `.tone-optical-grid`、五大 WebGL2 光学预设实验室（含静止 `0-rAF` 遥测）、Geist + CJK 字阶、圆角与动效 |
| **组件（Components）** | `/components` | 建筑线框画廊逐一预览全部 L1–L4 组件（控件在 `.tone-stage` 网格上实时折射）、交互演示、安装命令与 AST Props 表 |
| **示例（Showcases）** | `/showcases` | 完整可交互全页业务场景（官网、工作台、AI 对话、登录与设置、任务列表、文档、手机端、空间智控），支持亮/暗模式与视口切换 |
| **关于（About）** | `/about` | 架构栈、开源协议与机器发现端点总览 |

---

## 仓库结构与 ToneNote 扩展归档

本仓库同时承载 **Tone UI（旗舰主线）** 与底层 **ToneNote 212 套历史设计系统上下文归档**（111 品牌参考 + 101 风格主题，仍通过 `/packs/<slug>/*`、`/r/<slug>/theme.json`、`@tonenote/cli` 与 Remote MCP 向后兼容提供服务）：

```text
tonenote/
├── registry/systems/brands/tone/      # Tone UI v12.0 唯一源码真源
│   ├── tokens.css                     # 建筑中性画布、光学网格、控件轨道、Tone CJK Sans 与无障碍规则
│   ├── DESIGN.md / SKILL.md / pack.json
│   ├── modules/                       # 真实模块化源码
│   │   ├── glass.tsx / glass-liquid.tsx / liquid-engine.ts / liquid-snapshot.ts / liquid-sweep.ts  # 统一物理 WebGL2 光学与全屏波浪内核
│   │   ├── ui/*.tsx                   # 81 个独立原子 UI 原语（WebGL2 控件 + 纯净中性容器）
│   │   ├── fluid.tsx / shells.tsx / mobile.tsx
│   │   ├── patterns.tsx / ai.tsx / ai-stream.tsx / charts.tsx / data-grid.tsx / editorial.tsx
│   │   └── blocks.tsx                 # 10 套生产级业务 Blocks
│   └── examples/*.tsx                 # 同源全页业务示例
├── registry/systems/{brands,themes}/  # 扩展归档：212 套设计系统 Context Pack 真源
├── packages/
│   ├── core/                          # @tonenote/core（色值/WCAG/Tailwind v4/shadcn/DTCG/Figma/SwiftUI/Compose/WXSS 导出）
│   └── cli/                           # 零依赖 @tonenote/cli
├── scripts/
│   ├── tone-bundler.ts                # AST 级 Tone UI 组装器与 L0–L4 依赖解析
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

采用 **MIT License** 开源。Tone UI（`TN-BRAND-111`）为 MIT 原创设计系统，物理 WebGL2 光学着色器与弹性水滴交互致敬并兼容 [`bilalgursen/liquid-glass`](https://github.com/bilalgursen/liquid-glass)（MIT）；扩展归档中的第三方品牌参考条目均为 Unofficial Clean-room Open-Source Study，不含任何原厂商标或闭源字体二进制文件。
