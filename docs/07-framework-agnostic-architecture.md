# Tone UI 跨框架统一底座架构设计与分阶段实施文档

> [!NOTE]
> **基线档案说明**：本文为早期 v1.0 跨框架底座设计与实施基线档案；v1.1 GenUI 2.0 完整架构（含 58 组件受约束生成式 UI、OpenUI 4 层兼容、AG-UI / A2UI v1.0、WebMCP、8 渠道与三端原生包）请参阅 [docs/09-generative-ui-architecture.md](./09-generative-ui-architecture.md)。

> **文档编号**：`07-framework-agnostic-architecture.md`  
> **文档状态**：v1.1（架构定案并启动全量实施，Markdown 第一真源）  
> **上承总纲**：[03-architecture-and-spec.md](./03-architecture-and-spec.md) · [05-brand-design-system-spec.md](./05-brand-design-system-spec.md) · [06-system-page-architecture.md](./06-system-page-architecture.md)  
> **核心目标**：将 Tone UI 从“绑定 React 19 的组件集”重构为**以纯 HTML / CSS / TypeScript 为唯一真源的跨框架设计系统底座**——让 React、Vue 3 / Nuxt、Svelte 5、Angular、原生 HTML / 服务端模板以及 iOS / Android / 微信小程序都能共享同一份视觉灵魂、交互契约与合规门禁，且在各框架内均为**一等公民体验（绝不凑合、绝不漂移）**。

---

## 一、现状盘点与根因诊断（基于仓库实测）

Tone UI 已经拥有跨端设计系统最难构建的资产（三层语义 Token、中英混排排印校准、Apple G² 连续圆角、纯 CSS 浮层玻璃、OKLCH 换肤、SwiftUI/Compose/WXSS 原生导出、RFC 2119 合规审计引擎与 Remote MCP）。但在 Web 侧，设计系统资产与 React 运行时耦合在了一起。

### 1.1 现有 110 个原子 UI 组件的真实耦合分布

对 `registry/systems/brands/tone/modules/ui/*.tsx` 全量 110 个组件做依赖扫描，结果非常清晰：

| 耦合分层 | 数量 | 占比 | 组件全量清单 | 跨框架改造成本 |
| :--- | :---: | :---: | :--- | :--- |
| **A 类 · 零第三方交互/动效依赖**（纯展示与基础结构） | **30** | 27.3% | `alert`, `aspect-ratio`, `badge`, `banner`, `breadcrumb`, `card`, `confirm-dialog`, `data-table`, `density-toggle`, `descriptions`, `drawer`, `font-size-control`, `infinite-scroll`, `input-group`, `kbd`, `label`, `list-cell`, `mark`, `prose`, `rich-text-editor`, `rolling-number`, `skeleton`, `sound`, `spinner`, `status-view`, `sticky-action-bar`, `table`, `textarea`, `thinking-shimmer`, `wheel-picker` | **极低**：样式下沉到 CSS Recipes 后，绝大多数纯 HTML 即可直接渲染 |
| **B 类 · 无 Base UI，仅依赖 `motion/react`** | **47** | 42.7% | `animated-list`, `approval-card`, `arc-slider`, `button`, `button-group`, `calendar`, `callout`, `carousel`, `chat-message`, `code-block`, `color-picker`, `copy-button`, `date-picker`, `file-dropzone`, `floating-bar`, `hover-highlight`, `index-bar`, `inline-edit`, `input`, `kpi-card`, `lightbox`, `mention-input`, `mobile-nav-stack`, `mobile-search-bar`, `model-switcher`, `morph-card`, `motion-root`, `number-keyboard`, `page-transition`, `pagination`, `presence`, `preset-tile`, `progress-ring`, `prompt-composer`, `rating`, `segmented-control`, `sidebar-nav`, `stateful-button`, `stepper`, `tag-input`, `time-picker`, `timeline`, `toc`, `tool-trace`, `transition-panel`, `tree-select`, `tree-view` | **低–中**：大部分微交互可由纯 CSS / `@starting-style` / WAAPI 承接，核心逻辑下沉纯 TS |
| **C 类 · 依赖 `@base-ui/react` 的无头交互原语**（16 纯 Base UI + 17 Base UI + Motion） | **33** | 30.0% | `accordion`, `checkbox`, `checkbox-group`, `collapsible`, `combobox`, `command-dialog`, `context-menu`, `dialog`, `dropdown-menu`, `field`, `form`, `hover-card`, `menubar`, `meter`, `navigation-menu`, `number-field`, `otp-input`, `popover`, `progress`, `radio-group`, `scroll-area`, `select`, `separator`, `sheet`, `slider`, `split-button`, `switch`, `tabs`, `toaster`, `toggle`, `toggle-group`, `toolbar`, `tooltip` | **核心攻坚点**：需统一状态机内核或统一 DOM 契约 + 薄框架适配层 |

> 另含 12 个顶层领域模块：`glass.tsx`, `shells.tsx`, `patterns.tsx`, `ai.tsx`, `ai-stream.tsx`, `charts.tsx`, `data-grid.tsx`, `blocks.tsx`, `mobile.tsx`, `editorial.tsx`, `fluid.tsx`, `icons.tsx`，以及 4 个基础工具模块：`cn.ts`, `format.ts`, `motion-tokens.ts`, `visual-viewport.ts`。

### 1.2 当前阻碍跨框架落地的 5 个具体根因

1. **视觉配方困在 React JSX 字符串中**  
   以 `modules/ui/card.tsx`、`modules/ui/button.tsx` 为例，变体颜色、圆角、阴影边框、尺寸阶梯全部通过 TSX 里的条件分支拼装 Tailwind 字符串，其他框架无法复用，只能照抄字符串并承担漂移风险。
2. **浮层动效 CSS 选择器强绑 `@base-ui/react` 私有属性**  
   `registry/systems/brands/tone/tokens.css` 中的 `.tone-popup-motion`、`.tone-dialog-motion`、`.tone-drawer-motion`、`.tone-scrim-motion` 依赖 `[data-starting-style]`、`[data-ending-style]`、`[data-swipe-direction]` 等 Base UI 特有状态属性；而 Vue（Reka UI）、Svelte（Bits UI）、Zag.js/Ark UI 生态普遍使用标准 `[data-state="open"|"closed"]`。
3. **纯逻辑模块混入了 React 类型或 Hook**  
   `motion-tokens.ts` 仅因为 `Transition` 类型导入了 `motion/react`；`page-transition.tsx` 核心是操作原生 `document.startViewTransition`，却与 React Hook 揉在一个文件；`visual-viewport.ts` 同样混合了浏览器监听器与 React `useEffect`。
4. **Token 唯一真源存在历史漂移（实测发现）**  
   默认强调色目前在三处不一致：
   - `DESIGN.md` 与 `pack.json` 标注为 Flexoki Orange `#bc5215`（Dark `#da702c`）；
   - `registry/systems/brands/tone/tokens.css`（及生成的 `shadcn-theme.css` / `tailwind-v4.css`）实际写的是 `#cc3a1d`（Dark `#c43519`）；
   - `packages/core/src/theme-engine.ts` 的 `terracotta` 预设写的是 Radix Tomato `#e54d2e`。  
   若不先统一单一真源，跨框架只会把不一致放大到多个生态。
5. **AI 交付与静态审计默认把 Web 等同于 React**  
   - `SKILL.md` 首行锁死 React 19 技术栈；
   - `apps/web/worker/routes/mcp.ts` 的 `apply-design-system` / `migrate-to-tone-ui` 缺少 `framework` 参数；
   - `packages/core/src/audit.ts` 的 `stripComments` 仅剥离 `/* */` 与 `//`，尚未剥离 `.vue` / `.svelte` / HTML 中的 `<!-- ... -->` 注释；
   - 分发层仅提供 React `shadcn` Registry，缺少无框架 CSS/Core 入口与 `shadcn-vue` 适配。

---

## 二、架构决策记录（ADR）：为什么这是最佳实践

### ADR-01：拒绝三种“伪跨框架”捷径

| 备选路线 | 代表生态 | 否决原因 |
| :--- | :--- | :--- |
| **Web Components（Shadow DOM）** | Lit / Shoelace / Fluent WC | Shadow DOM 隔离破坏 Tailwind 覆写、字体排版穿透、表单 `<label for>` 与 ARIA 跨根引用；SSR 水合体验弱；复杂对象传参与 TS 类型体验远不如原生框架组件。 |
| **编译期跨框架 DSL** | Mitosis | 遇到 Portal、Focus Trap、拖拽手势、Slot 组合、Context 穿透、IME 组合态时退化为最小公分母，生成的 React/Vue 代码违背各框架习惯，调试与排错成本极高。 |
| **纯 CSS + 散装命令式 JS** | Bootstrap 5 / DaisyUI | 无法优雅驾驭 Combobox、Select、CommandDialog、Tooltip 延迟组与键盘焦点管理；外部命令式改 DOM 会与 React/Vue 响应式渲染冲突。 |

### ADR-02：采用“四层纯 Web 内核 + 薄框架适配”架构（核心定案）

**核心原则**：把 90% 的**视觉、Token、状态机、无障碍规则、动效参数、工具函数**沉淀到纯 HTML/CSS/TS 底座；每个前端框架只承担自己最擅长的 10%——**响应式绑定、Slot/Children 组合、Portal/Teleport 与 SSR 水合**。

```mermaid
flowchart TB
  subgraph L0["Layer 0 · @tone-ui/tokens（唯一设计数据真源）"]
    T1["DTCG tokens.json · 主题预设真源"]
    T2["CSS Vars · Tailwind v4 · shadcn-theme"]
    T3["原生桥接: SwiftUI · Compose · WXSS · Figma"]
    T4["DESIGN.md · 合规规则引擎 audit.ts"]
    T1 --> T2
    T1 --> T3
  end

  subgraph L1["Layer 1 · @tone-ui/css（纯 CSS 组件配方，零 JS）"]
    C1["@layer tone.tokens, tone.base, tone.components, tone.utilities"]
    C2["统一 DOM 契约: .tone-* + data-variant / data-size / data-state"]
    C3["纯 CSS 玻璃 · 不对称按压 · 零回流折叠 · @starting-style 动效"]
  end

  subgraph L2["Layer 2 · @tone-ui/core（100% 纯 TS 行为与状态内核）"]
    J1["无框架工具: theme · format · sound · squircle · viewport · view-transition"]
    J2["纯数学动效与轻量 FLIP 测量器（零框架运行时）"]
    J3["33 个交互原语核心（路线 A: Zag.js 状态机 / 路线 B: 统一契约驱动）"]
    J4["高阶纯 JS 同源底座: TanStack Table · TipTap · Lucide"]
  end

  subgraph L3["Layer 3 · Thin Framework Adapters（薄框架适配与分发层）"]
    A1["@tone-ui/react\n(React 19 + shadcn registry)"]
    A2["@tone-ui/vue\n(Vue 3 / Nuxt + shadcn-vue registry)"]
    A3["@tone-ui/svelte\n(Svelte 5，按需扩展)"]
    A4["@tone-ui/vanilla\n(纯 HTML / Astro / HTMX / 服务端模板)"]
  end

  L0 --> L1
  L0 --> L2
  L1 --> A1
  L1 --> A2
  L1 --> A3
  L1 --> A4
  L2 --> A1
  L2 --> A2
  L2 --> A3
  L2 --> A4
```

### ADR-03：33 个复杂交互原语的内核路线决策（Phase 2 前拍板）

**Phase 0 与 Phase 1 的所有产出（Token 真源统一、`@tone-ui/css`、`@tone-ui/core`、`audit.ts`、契约 Schema）对两条路线 100% 通用，零浪费。** 在进入 Phase 2（双框架交互原语实现）前，在以下两条成熟工业路线中二选一：

| 评估维度 | 路线 A：**Zag.js 纯 JS 统一状态机内核** | 路线 B：**统一 DOM/CSS 契约 + 各生态最优无头原语** |
| :--- | :--- | :--- |
| **底层实现** | 33 个原语统一采用 `@zag-js/*` 纯 JS 有限状态机；React/Vue/Svelte/Vanilla 均作为状态机的薄渲染外壳 | 共享 `@tone-ui/css` + `@tone-ui/core` + 统一 DOM 契约；React 壳接 `@base-ui/react`，Vue 壳接 `reka-ui`，Svelte 壳接 `bits-ui` |
| **行为零漂移程度** | **★★★★★ 极致**：键盘、Focus Trap、ARIA、状态流转全框架共跑同一份 JS 代码 | **★★★★☆ 高**：视觉、Token、动效、工具 100% 唯一真源；交互细节靠共享 Playwright 契约测试兜底 |
| **生态原生手感** | **★★★★☆**：符合直觉的声明式封装，支持 `v-model`、SSR，略多一层薄封装 | **★★★★★ 极致**：React 完整保留 Base UI 优势，Vue 无缝贴合 `shadcn-vue` / `Nuxt UI` 主流社区 |
| **原生 HTML/JS 可用性** | **原生直接支持**（Zag.js 支持 Vanilla JS 驱动） | 原生 HTML 侧重展示件 + 原生 `<dialog>` / Popover API 渐进增强 |
| **既有 React 改造成本** | **高**：需分批替换现有 33 个 `@base-ui/react` 组件底层 | **中低**：现有 33 个 React 组件仅抽离样式与纯 TS，不推翻原逻辑 |
| **推荐场景** | 定位为**多框架平等的独立开源基础组件内核**（对标 Ark UI） | 定位为**React 标杆 + Vue 高质量一等公民扩展 + 极速落地** |

> **决策策略**：先扎实落地 Phase 0 + Phase 1；进入 Phase 2 时，优先以 **5 个标杆组件（`Button`, `Card`, `Dialog`, `Select`, `Tabs`）** 做 PoC 实测，根据真实代码复杂度与包体积数据做最终拍板。

---

## 三、目标四层架构详细技术规格

### 3.1 Layer 0：`@tone-ui/tokens`（单一真源与多端编译）

1. **消除多源漂移（Single Source of Truth）**
   - 确立 `packages/tokens/src/source.ts`（或 DTCG `tokens.source.json`）作为全仓唯一色彩/间距/圆角/字阶/阴影/动效真源。
   - **明确拍板默认 Accent 真源**（在 Flexoki Orange `#bc5215/#da702c`、Radix Tomato `#e54d2e`、`#cc3a1d` 三者中统一唯一值），由构建脚本自动生成：
     - `tokens.css`（纯 CSS 自定义属性 + 字体校准 + 密度 + 亮暗主题）
     - `tailwind-v4.css`（`@theme inline` 映射）
     - `shadcn-theme.css`（兼容 `shadcn/ui`、`shadcn-vue`、`shadcn-svelte`）
     - `tokens.json`（W3C DTCG 2025.10）
     - `figma-variables.json`
     - `ToneTokens.swift`、`ToneTheme.kt`、`tone.wxss`
   - 在 `scripts/validate-registry.ts` 增加自动化校验：`DESIGN.md`、`pack.json`、`tokens.css`、`shadcn-theme.css`、`tailwind-v4.css`、`theme-engine.ts` 中的默认 Accent 色值必须完全一致，否则构建失败。

### 3.2 Layer 1：`@tone-ui/css`（纯 CSS 组件配方与 Tone DOM 契约）

#### A. 严格的 CSS Cascade Layers（与 Tailwind v4 和传统 CSS 完美共存）

所有样式必须声明在具名 `@layer` 中，严禁使用 `!important` 覆盖业务样式：

```css
/* packages/css/src/index.css */
@layer tone.tokens, tone.base, tone.components, tone.utilities;

@import "@tone-ui/tokens/tokens.css" layer(tone.tokens);
@import "./base/reset.css" layer(tone.base);
@import "./base/typography.css" layer(tone.base);
@import "./base/glass.css" layer(tone.components);
@import "./base/motion.css" layer(tone.components);
@import "./components/button.css" layer(tone.components);
@import "./components/card.css" layer(tone.components);
@import "./components/input.css" layer(tone.components);
/* ... 按组件拆分，支持整包导入或单文件按需导入 */
@import "./utilities/surface.css" layer(tone.utilities);
```

- **使用 Tailwind CSS v4 的项目**（React / Vue / Svelte）：Tailwind 的 `@layer utilities` 声明在后，因此 `<button class="tone-btn w-full px-6">` 中业务侧的 `w-full px-6` 天然覆盖 `.tone-btn`，零样式冲突。
- **不使用 Tailwind 的项目**（Vue + SCSS、Angular、Astro、HTMX、原生 HTML）：只需 `@import "@tone-ui/css"`（或按需导入单组件 CSS），即刻获得 100% 完整的 Tone UI 视觉、圆角、暗黑高光边、玻璃材质与无障碍降级。

#### B. Tone DOM Contract v1（全框架统一 HTML/属性协议）

所有框架适配层输出的 DOM **必须遵循同一套类名与 `data-*` 状态属性**：

| 协议类别 | 标准属性 / 类名 | 允许取值 | 说明 |
| :--- | :--- | :--- | :--- |
| **组件根与部位** | `.tone-<name>` / `.tone-<name>-<part>` | 如 `.tone-dialog-backdrop`、`.tone-dialog-content`、`.tone-tabs-list`、`.tone-tabs-trigger` | 语义扁平化，避免深层后代选择器，降低特异性 |
| **视觉变体** | `data-variant` | `primary` \| `accent` \| `secondary` \| `outline` \| `ghost` \| `soft` \| `destructive` \| `glass` 等 | 取代各框架内写死 Tailwind 字符串拼接 |
| **尺寸阶梯** | `data-size` | `xs` \| `sm` \| `md` \| `lg` \| `icon` \| `icon-sm` \| `icon-lg` | 响应 `[data-tone-density]` 自动联动 |
| **通用交互态** | `data-state` | `open` \| `closed` \| `checked` \| `unchecked` \| `indeterminate` \| `active` \| `inactive` | 对齐 W3C / Zag.js / Reka UI / Radix / Bits UI 最大公约数 |
| **原子状态旗标** | `data-disabled`, `data-loading`, `data-invalid`, `data-highlighted`, `data-selected` | 布尔存在或 `"true"` | 严格执行 8 态视觉优先级：`disabled > loading > invalid > active > focus-visible > selected > hover > rest` |
| **方向与方位** | `data-side`, `data-align`, `data-orientation` | `top|right|bottom|left` · `start|center|end` · `horizontal|vertical` | 统一驱动 Popover / Tooltip / Menu / Tabs 动效与布局 |
| **全局上下文** | `data-tone-mode`, `data-tone-density`, `data-tone-motion`, `data-tone-surface`, `data-tone-font-size` | `light|dark` · `compact|default|spacious` · `normal|reduced|instant` · `default|solid` · `13|14|15|16` | 挂在 `<html>` 或局部容器上，纯 CSS 变量向下继承 |

#### C. 浮层动效的平滑兼容策略（零破坏升级）

现有 `tokens.css` 中的浮层动效类同时兼容标准协议与现有 Base UI 过渡期属性：

```css
@layer tone.components {
  .tone-popup-motion {
    transition:
      opacity var(--tone-dur-fast) var(--tone-ease-out),
      transform var(--tone-dur-fast) var(--tone-ease-out);
  }

  /* 1. 标准 CSS @starting-style（原生 Popover / Zag.js / Reka UI / Vue Transition 通用） */
  @starting-style {
    .tone-popup-motion[data-state="open"],
    .tone-popup-motion[data-open] {
      opacity: 0;
      transform: translateY(var(--tone-popup-offset-y, 4px)) scale(0.98);
    }
  }

  /* 2. 关闭态兼容标准 data-state="closed" 与 Base UI [data-ending-style] */
  .tone-popup-motion[data-state="closed"],
  .tone-popup-motion[data-starting-style],
  .tone-popup-motion[data-ending-style] {
    opacity: 0;
    transform: translateY(var(--tone-popup-offset-y, 4px)) scale(0.98);
  }
}
```

#### D. 跨框架一致 DOM 示例（按钮 + 卡片）

无论用户使用哪种技术栈，最终落到浏览器的 DOM 与样式契约完全一致：

```html
<!-- 1. 原生 HTML / Astro / HTMX / 服务端模板 -->
<button type="button" class="tone-btn tone-pressable" data-variant="primary" data-size="md">
  <span class="tone-btn-label">Save changes</span>
</button>

<!-- 2. Vue 3 SFC（@tone-ui/vue 薄壳输出） -->
<ToneButton variant="primary" size="md" :loading="saving" @click="save">
  Save changes
</ToneButton>

<!-- 3. React 19（@tone-ui/react 薄壳输出） -->
<ToneButton variant="primary" size="md" loading={saving} onClick={save}>
  Save changes
</ToneButton>
```

### 3.3 Layer 2：`@tone-ui/core`（100% 纯 TypeScript 无框架内核）

**硬性红线**：`packages/core` 的 `package.json` **严禁**出现 `react`、`react-dom`、`vue`、`svelte`、`motion/react`、`@base-ui/react` 等任何框架依赖，并在 CI 中由脚本强制扫描门禁。

#### 需抽离与提纯的纯 TS 子模块清单

| 子入口 | 职责 | 现状来源与改造动作 |
| :--- | :--- | :--- |
| `@tone-ui/core/theme` | OKLCH 主题推导、WCAG 对比度计算、亮暗/密度/动效/字号 DOM 状态控制器（含 `.tone-theme-switching` 防闪烁切换） | 整合 `packages/core/src/theme-engine.ts` + 浏览器端 `applyToneTheme()`、`setToneMode()`、`setToneDensity()`、`setToneMotionMode()` |
| `@tone-ui/core/format` | 双语数字格式化（真减号 `−`、缺失 `—`、`万/亿` 与 `K/M/B`） | 从 `registry/.../modules/format.ts` 拆分独立导出 |
| `@tone-ui/core/sound` | 6 种零资源 Web Audio 微声效（默认静音、25ms 节流、reduced/instant 自动静音） | 从 `registry/.../modules/format.ts` 拆分独立导出，解耦 React Context |
| `@tone-ui/core/motion` | 7 阶时长、缓动曲线、弹簧物理参数（纯对象，零 `motion/react` 类型绑定）、三态解析 `resolveToneMotionMode()`、轻量纯 JS 共享指示器测量 `createToneIndicatorTracker()` | 剥离 `modules/motion-tokens.ts` 的 `motion/react` import |
| `@tone-ui/core/navigation` | View Transitions API 空间路由切换 `startToneViewTransition()` 与方向拓扑解析 `resolveToneNavDirection()` | 从 `modules/ui/page-transition.tsx` 下沉纯 DOM 逻辑，React/Vue 各自 10 行封装路由守卫 |
| `@tone-ui/core/viewport` | `VisualViewport` 移动端软键盘高度与可视区订阅器 `subscribeToneVisualViewport()` | 剥离 `modules/visual-viewport.ts` 中的 React `useState/useEffect` |
| `@tone-ui/core/squircle` | Apple G² 连续圆角 SVG 路径生成器与圆角平滑度计算 | 复用现有 `packages/core/src/squircle.ts` |
| `@tone-ui/core/audit` | RFC 2119 合规静态规则引擎 | 升级 `packages/core/src/audit.ts`：剥离 `<!-- ... -->` HTML/Vue 注释，兼容 Vue `:class` / Svelte `class:` |

#### 高阶复合域的纯 JS 同源底座规划

| 领域 | 底层纯 JS 内核 | React 适配 | Vue 3 适配 | 纯 HTML / 其他 |
| :--- | :--- | :--- | :--- | :--- |
| **数据表格 / DataGrid** | `@tanstack/table-core` | `@tanstack/react-table` | `@tanstack/vue-table` | `@tanstack/table-core` |
| **富文本编辑器** | `prosemirror` / `@tiptap/core` | `@tiptap/react` | `@tiptap/vue-3` | `@tiptap/core` |
| **图标体系（1.5px）** | `lucide`（同源 SVG） | `lucide-react` | `lucide-vue-next` | `lucide` / SVG Sprite |
| **弹簧物理与复杂编排** | `motion-dom` / WAAPI + CSS | `motion/react` | `motion-v` | `motion` (`animate()`) |
| **AI 流式状态机** | 自研纯 TS `createToneStreamController()` | `useToneStream()` | `useToneStream()` Composable | 原生回调订阅 |
| **图表色板与格式化** | `@tone-ui/tokens` (`--tone-chart-*`) + `@tone-ui/core/format` | Tone Charts (SVG) | Tone Charts Vue (同源 SVG) | 接入 ECharts / Observable Plot 主题预设 |

### 3.4 Layer 3：Monorepo 包拓扑与薄框架适配层

#### 目标 Monorepo 结构

```text
packages/
  tokens/          # @tone-ui/tokens   — 唯一真源、DTCG、CSS Vars、Tailwind v4、shadcn-theme、原生 Swift/Kt/WXSS
  css/             # @tone-ui/css      — 纯 CSS @layer 组件配方、材质、动效、排印、DOM 契约
  core/            # @tone-ui/core     — 100% 纯 TS 无框架内核（含 theme/format/sound/motion/navigation/viewport/audit）
  react/           # @tone-ui/react    — React 19 薄适配层（同时生成 /r/tone/*.json shadcn registry）
  vue/             # @tone-ui/vue      — Vue 3 / Nuxt 薄适配层（同时生成 /r/tone-vue/*.json shadcn-vue registry）
  vanilla/         # @tone-ui/vanilla  — 轻量无构建渐进增强脚本（供纯 HTML / Astro / HTMX / 后端模板直接用）
  cli/             # @tonenote/cli     — 框架自探测 CLI（init / add / audit / theme）
apps/
  web/             # 官网、交互文档（支持 React / Vue / HTML 切换）、Remote MCP、Registry 分发服务
  playground-vue/  # Vue 3 沙盒与 Playwright 跨框架契约测试宿主（仅内部测试，不部署公网）
```

> **向后兼容保障**：现有 `@tonenote/core`（被 `apps/web` 与 `scripts/` 引用）保留聚合重导出，确保现有站点、Worker、单元测试和线上 URL（`/packs/tone/*`、`/r/tone/*`）**零破坏性变更**。

#### 三种用户接入模式全覆盖

1. **NPM 包模式**（适合中大型团队多项目统一升级）：`pnpm add @tone-ui/tokens @tone-ui/css @tone-ui/vue`（或 `@tone-ui/react`）。
2. **源码拷贝 Registry 模式**（适合深度二次定制与 AI 编程修改）：
   - React：`npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json`
   - Vue：`npx shadcn-vue@latest add https://tonenote.chendahuang.com/r/tone-vue/button.json`
   - 统一 CLI：`npx tonenote add button`（自动识别宿主 `package.json` 中的框架与包管理器）。
3. **零构建纯 HTML / CDN 模式**（适合原型页、Astro、HTMX、Django/Rails/Laravel）：直接引入 `tokens.css` + `tone.css`（及可选 5 KB `tone-vanilla.js`）。

---

## 四、跨框架防漂移与质量保证体系（绝不凑合的工程闭环）

多框架设计系统失败的头号原因是**“三个月后 React 和 Vue 长得不一样、行为不一样”**。Tone UI 必须用三道自动化门禁锁死一致性：

### 4.1 组件契约唯一真源（`specs/component-contract.schema.json`）

每个组件在 `specs/components/<name>.contract.json` 定义一份声明式契约，至少包含：
- `name`、`layer`（L1–L4）、`category`
- `parts`（DOM 部位及对应 `.tone-*` 类名）
- `variants`、`sizes`、`states`（所有合法的 `data-*` 取值枚举）
- `a11y`（ARIA role、必需属性、键盘交互表：`Enter`/`Space`/`Esc`/`Arrow`）
- `frameworks`（当前在 `html` / `react` / `vue` / `svelte` 的支持状态：`native-css` | `adapter` | `planned`）

这份契约同时驱动：
1. CSS 配方单元测试（校验契约里声明的所有 `data-variant` / `data-size` / `data-state` 在 CSS 中均有规则覆盖）；
2. React / Vue 组件的 TypeScript 联合类型生成与校验；
3. 官网组件文档、`/r/tone/llms.txt` 与 MCP `get_component_spec` 的多框架元信息。

### 4.2 跨框架同源 Playwright 契约测试矩阵

编写**一套框架无关的 Playwright 测试套件**（`tests/contract/<component>.spec.ts`），通过环境变量或参数矩阵同时命中三个测试页：
- `http://localhost:4173/harness/react/<component>`
- `http://localhost:4174/harness/vue/<component>`
- `http://localhost:4173/harness/html/<component>`（适用展示件与原生增强件）

同一份断言在三端并行验证 5 项指标：
1. **视觉像素一致性**：Light / Dark × `compact` / `default` / `spacious` 截图对比（允许误差阈值严格受控，防止间距/圆角/颜色漂移）；
2. **8 态交互一致性**：Hover、Active 按压、Keyboard `:focus-visible` 双层焦点环、Loading 锁宽防抖、Disabled；
3. **键盘与无障碍**：`axe-core` 零严重/中度违规，Tab / Shift+Tab / Arrow / Esc 行为三端完全一致；
4. **三态动效降级**：`normal` / `prefers-reduced-motion: reduce` / `data-tone-motion="instant"` 行为校验；
5. **CJK 排印与 IME 安全**：中文混排字号底线（`>= 12px`）、输入法 `isComposing` 期间按回车不误提交。

### 4.3 CI 静态红线门禁

在 `pnpm check` 中新增 3 条硬门禁：
1. **依赖隔离门禁**：`packages/tokens`、`packages/css`、`packages/core` 禁止导入任何 React / Vue / Svelte 运行时包；
2. **真源一致门禁**：默认 Accent、中性阶梯、字阶在 `tokens` 真源、`DESIGN.md`、`shadcn-theme.css`、`tailwind-v4.css`、`theme-engine.ts` 之间 100% 哈希对齐；
3. **跨框架合规审计自测**：`audit.ts` 对 `.tsx`、`.vue`、`.svelte`、`.html`、`.css` 五种样例均有单测覆盖。

---

## 五、AI-Native 交付与官网多框架升级

Tone UI 的核心护城河之一是 **AI-Native Delivery**。跨框架底座建成后，AI 交付层同步升级为“框架感知协议”：

1. **升级 `SKILL.md` 与 `DESIGN.md`**
   - 明确分层定位：**Tone Core（全框架通用视觉与规范引擎）+ 官方参考实现（React / Vue）+ 其他框架适配协议**。
   - 内置标准多框架 1:1 映射表（React / Vue 3 / Svelte 5 / Vanilla HTML 在 Token、CSS 配方、无头原语、动效、图标的对应关系），确保任何前端项目的 AI 助手都不会再盲目塞入 `@base-ui/react`。
2. **升级 Remote MCP（`apps/web/worker/routes/mcp.ts`）**
   - `apply-design-system` 与 `migrate-to-tone-ui` 新增 `framework?: "react" | "vue" | "svelte" | "vanilla"` 参数；
   - `get_component_spec` 支持返回该组件的 **Tone DOM Contract（HTML 结构 + `.tone-*` 类 + `data-*` 属性）** 以及指定 `framework` 的源码文档；
   - `audit_ui_compliance` 明确声明支持 `.tsx` / `.vue` / `.svelte` / `.html` / `.css` 并返回跨框架修复建议。
3. **升级官网组件页（`/components/$name`）**
   - 代码区新增框架切换器：`React` · `Vue` · `HTML / CSS`；
   - 展示该组件的**支持矩阵徽章**（纯 CSS 直用 / React / Vue / Native Token），并提供各框架一键复制安装命令。

---

## 六、五阶段分步实施路线图（可立即逐步推进）

每阶段均遵循**“小步闭环、每步可验证、每步可上线、零破坏既有功能”**原则：

### Phase 0 · 真源校准与跨框架协议铺底（预计 1–2 天）

**目标**：先扫清现有文档、色值、审计引擎与 MCP 的框架假设，不改架构就能让 Vue/Svelte 用户和 AI 立刻少踩坑。

- **具体任务**：
  1. 统一默认 Accent 色值真源（确认采用 Flexoki Orange `#bc5215/#da702c` 还是 Radix Tomato `#e54d2e`），同步修正 `registry/systems/brands/tone/tokens.css`、`packages/core/src/theme-engine.ts`、`DESIGN.md`、`pack.json` 及生成产物，并加单测锁定。
  2. 升级 `packages/core/src/audit.ts`：`stripComments` 支持 HTML/Vue `<!-- ... -->` 注释剥离，补充 `.vue` / `.svelte` / `.html` 单测用例。
  3. 升级 `registry/systems/brands/tone/tokens.css` 中的浮层动效类（`.tone-popup-motion` / `.tone-dialog-motion` / `.tone-scrim-motion` / `.tone-drawer-motion`），在保持 Base UI 完全兼容的前提下补充 `[data-state="open"|"closed"]` 与 `@starting-style` 选择器。
  4. 升级 `SKILL.md`、`DESIGN.md` 与 `apps/web/worker/routes/mcp.ts`（新增 `framework` 参数与跨框架适配指引），补充 `apps/web/worker/index.test.ts` 用例。
- **验收标准（DoD）**：
  - `pnpm run build:registry && pnpm run validate:registry && pnpm check` 全绿；
  - 用 `.vue` 代码片段调用 `audit_ui_compliance` 通过验证；
  - `tokens.css`、`shadcn-theme.css`、`tailwind-v4.css`、`DESIGN.md`、`theme-engine.ts` 色值 100% 对齐；
  - 直接部署线上并核验 MCP 与静态资源 HTTP 200。

### Phase 1 · 剥离三层无框架核心包（预计 3–5 天）

**目标**：真正把 Tone UI 的纯 Web 底座（Tokens + CSS Recipes + Pure TS Core）物理拆出来，**不依赖 React 即可独立运行**。

- **具体任务**：
  1. 建立 `packages/tokens`、`packages/css`、`packages/core`（兼容 `@tonenote/core` 导出），在 `pnpm-workspace.yaml` 注册并配置依赖隔离 CI 门禁。
  2. 将 `format`、`sound`、`motion-tokens`（去 `motion/react` 类型）、`squircle`、`theme-engine`、`navigation`（View Transitions 引擎）、`viewport`（VisualViewport 订阅器）全部下沉为 100% 纯 TS 模块，现有 React 模块改为调用纯 TS 内核。
  3. 在 `packages/css` 建立 `@layer tone.tokens, tone.base, tone.components, tone.utilities` 架构与 `Tone DOM Contract v1`。
  4. 将首批高频基础件与纯展示件（**先完成 15–20 个核心件**：`button`, `card`, `badge`, `alert`, `callout`, `banner`, `kbd`, `label`, `input`, `textarea`, `input-group`, `separator`, `skeleton`, `spinner`, `prose`, `table`, `descriptions`, `breadcrumb`, `list-cell`, `glass`）的样式抽入 `packages/css/src/components/*.css`，让现有 React 组件消费同一份 `.tone-*` 类名与 `data-*` 属性。
  5. 输出独立静态产物 `/packs/tone/tone.css`（纯 CSS 完整视觉包，含 Tokens + 首批组件配方），并建一个零框架纯 HTML 验证页验证亮暗、三档密度、Apple G² 圆角、按压、焦点环与无障碍降级。
- **验收标准（DoD）**：
  - `packages/core`、`packages/tokens`、`packages/css` 零 React/Vue 依赖；
  - 现有 `apps/web` 与全部 Vitest/Playwright 测试 0 回归；
  - 纯 HTML 页面仅引入 `tone.css`，即可像素级还原全部首批 20 个基础组件。

### Phase 2 · 垂直切片双框架闭环与路线拍板（预计 4–6 天）

**目标**：用 **5 个最具代表性的核心组件**（`Button`、`Card`、`Dialog`、`Select`、`Tabs`）跑通真正的 React + Vue 3 + HTML 多框架闭环，并建立跨框架防漂移测试基础设施。

- **具体任务**：
  1. **拍板 ADR-03**：基于 `Dialog` / `Select` / `Tabs` 的 PoC 实测，最终确定采用 **路线 A（Zag.js 统一状态机）** 还是 **路线 B（Base UI + Reka UI 各自最优原语 + 统一契约）**。
  2. 建立 `specs/component-contract.schema.json` 及这 5 个组件的契约文件。
  3. 建立 `packages/vue`（Vue 3 + TypeScript，支持 `v-model`、原生 `<slot>`、`<Teleport>`、Nuxt SSR 兼容）及内部测试宿主 `apps/playground-vue`。
  4. 建立共享 Playwright 跨框架契约测试套件，对 5 个组件同时跑通 React 与 Vue 的视觉截图对比、`axe-core` 无障碍、键盘导航与三态动效验证。
- **验收标准（DoD）**：
  - 5 个标杆组件在 React 与 Vue 下输出一致的 `.tone-*` DOM 契约，视觉截图与键盘/无障碍契约测试全绿；
  - 单个 Vue 薄壳组件代码量控制在 40–100 行以内，**0 行重复 CSS 样式定义**。

### Phase 3 · 规模化覆盖 110 个组件与高阶纯 JS 领域（预计 2–3 周，分三批迭代）

**目标**：按业务高频度分批完成全量组件的跨框架底座化，避免大爆炸重构。

- **第 1 批（高频基础与表单，约 35 个）**：剩余 A 类展示件 + 表单控件（`checkbox`, `radio-group`, `switch`, `field`, `form`, `number-field`, `slider`, `otp-input`, `tag-input`, `date-picker`, `calendar`, `file-dropzone` 等）。
- **第 2 批（浮层、导航与反馈，约 30 个）**：`popover`, `tooltip`, `dropdown-menu`, `context-menu`, `hover-card`, `combobox`, `command-dialog`, `sheet`, `drawer`, `accordion`, `collapsible`, `navigation-menu`, `menubar`, `toaster`, `pagination`, `stepper`, `sidebar-nav`, `segmented-control` 等。
- **第 3 批（AI-Native 与复杂复合域，约 25 个 + 顶层模块）**：`data-table` / `data-grid`（TanStack Table 同源）、`rich-text-editor`（TipTap 同源）、`ai-stream` / `prompt-composer` / `chat-message` / `approval-card` / `tool-trace`、`charts`、`mobile`、`shells`、`blocks`。

### Phase 4 · 多生态分发、官网多框架升级与正式发布（预计 3–5 天）

**目标**：让 React、Vue/Nuxt、Svelte 与原生 HTML 开发者都能在官网、CLI 和 AI 工具里获得无差别的一等公民接入体验。

- **具体任务**：
  1. 构建 `/r/tone-vue/*.json`（兼容 `shadcn-vue` Registry）与 `/packs/tone/tone.css` + `/packs/tone/tone-vanilla.js`。
  2. 升级 `packages/cli`（`@tonenote/cli`）：自动检测宿主项目框架（React / Vue / Nuxt / Svelte / Vanilla）与 Tailwind 版本，一键安装对应底座与组件。
  3. 升级官网 `/components/$name`：上线 `React` / `Vue` / `HTML` 三栏代码与安装指引切换，补充 Vue 3 / Nuxt 快速上手文档。
  4. 发布 `@tone-ui/tokens`、`@tone-ui/css`、`@tone-ui/core`、`@tone-ui/react`、`@tone-ui/vue` 首个语义化版本，同步更新全站 `llms.txt` 与 MCP。

---

## 七、已定案的关键架构决策记录

1. **默认强调色（Accent）唯一真源已定案**：统一采用 **Radix Tomato AA 校准色值**（Light `#cc3a1d` / Ink `#b92c11`；Dark `#c43519` / Ink `#ff977d`），确保 Light 与 Dark 实心按钮和文本全部通过 **WCAG 2.1 AA >= 4.5:1**，且与现有线上渲染视觉零突变，全仓 `tokens.css`、`theme-engine.ts`、`export-native`、`pack.json`、`DESIGN.md` 由统一真源及校验门禁强一致锁定。
2. **交互原语内核策略已定案（路线 B）**：采用**四层纯 Web 内核（`@tone-ui/tokens` + `@tone-ui/css` `@layer` 组件配方 + 零框架 `@tone-ui/core` + 统一 `Tone DOM Contract v1`）+ 各生态最优薄适配层**（React 19 保留 `@base-ui/react`、Vue 3 / Nuxt 采用 `reka-ui` + `shadcn-vue` Registry、Vanilla HTML / JS 采用原生 `<dialog>` / Popover API + 轻量 `tone-vanilla.js`），并由共享契约 Schema 与跨框架一致性测试门禁锁死视觉与交互零漂移。
