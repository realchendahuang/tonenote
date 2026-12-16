# @tone-ui/miniprogram-genui

Tone UI (`TN-BRAND-111`, v1.2.1) 微信小程序原生 Generative UI 组件库与零依赖运行时引擎。

## 核心特性

- **零外部运行时依赖**：纯 JavaScript (CommonJS + ESM 双入口) 实现，直接兼容微信小程序原生 `require()` 与 `miniprogram_npm` 构建。
- **标准 Tone GenUI 2.0 协议**：
  - Flat Element Map (`{ root, elements, state }`) + RFC 6901 JSON Pointer + RFC 6902 JSONL 增量 Patch。
  - 流式增量行缓冲 + Markdown / ` ```tone-ui ` 围栏混排切分解析器，单行错误隔离，流式未到达子节点静默跳过（零闪烁、单调收敛）。
  - `$repeat` 列表展开与 `$item` / `$index` 闭包固化、18 个白名单纯函数 `$fn`、Visibility 条件引擎、声明式表单校验闸门（零模型 `new RegExp`）。
  - 安全纵深防护：拦截 `__proto__` / `constructor` / `prototype`、安全 URL 白名单 (`http:`/`https:`/`mailto:`/`tel:`/相对路径)、`MAX_SPEC_DEPTH=32`、`MAX_RENDER_NODES=500`、环检测、`destructive` 动作 fail-closed 人类审批门禁。
  - 面向小程序 `setData` 优化的树求值编译器 `compileRenderTree()` 与最小增量 diff (`diffRenderTreeForSetData`)。
- **全量 58 个标准 Tone GenUI 组件**（8 大分组）：
  - `layout` (6): `Card`, `Stack`, `Text`, `Label`, `Separator`, `Collapsible`
  - `feedback` (10): `Alert`, `Callout`, `Banner`, `Badge`, `Progress`, `Meter`, `Skeleton`, `Kbd`, `Avatar`, `StatusView`
  - `input` (9): `Form`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `Slider`, `Select`, `SegmentedControl`
  - `navigation` (3): `Tabs`, `Accordion`, `Breadcrumb`
  - `data` (6): `KpiCard`, `DataTable`, `VirtualDataGrid`, `CodeBlock`, `Markdown`, `Timeline`
  - `charts` (11): `ChartCard`, `BarChart`, `LineAreaChart`, `DonutChart`, `Sparkline`, `BreakdownBar`, `ComboChart`, `HeatmapGrid`, `MatrixHeatmap`, `FunnelChart`, `RadialGauge`
  - `overlay` (4): `Dialog`, `Sheet`, `Drawer`, `ConfirmDialog`
  - `ai` (9): `ReasoningPanel`, `SourcesBar`, `DiffViewer`, `ToolTrace`, `ToolCallCard`, `AgentPlanCard`, `TokenMeter`, `ApprovalCard`, `ContextTray`
- **全量 11 种 Canvas 2D 图表**：直接对接微信 `<canvas type="2d">` (`wx.createSelectorQuery`)，内置 Tone 亮/暗双主题色板。
- **100% 语义对齐 `tone.wxss`**：所有样式消费 `--tone-*` CSS 变量与 `.tone-*` 语义类，零硬编码杂色。

## 微信小程序接入指南

### 1. 引入设计令牌样式 (`app.wxss`)

先通过 Tone UI CLI 或导出器生成 `tone.wxss`，然后在 `app.wxss` 中引入：

```css
@import "./styles/tone.wxss";
@import "./miniprogram_npm/@tone-ui/miniprogram-genui/styles/tone-genui.wxss";
```

### 2. 注册渲染组件 (`page.json`)

```json
{
  "usingComponents": {
    "tone-spec-renderer": "@tone-ui/miniprogram-genui/components/tone-spec-renderer/index"
  }
}
```

### 3. 在页面 WXML 中渲染 Spec 或流式 Patch

```xml
<tone-spec-renderer
  id="genui"
  spec="{{spec}}"
  patches="{{patches}}"
  is-streaming="{{isStreaming}}"
  theme="{{theme}}"
  bind:action="onGenUIAction"
  bind:statechange="onGenUIStateChange"
  bind:approvalrequest="onGenUIApprovalRequest"
/>
```

### 4. 处理高危动作审批（Fail-Closed）

对于标记为 `risk: "destructive"` 的动作（如 `deleteResource`），引擎默认拒绝静默执行，并触发 `approvalrequest` 事件：

```js
Page({
  onGenUIApprovalRequest(e) {
    const { requestId, action, description } = e.detail;
    wx.showModal({
      title: "确认高危操作",
      content: `${action}: ${description}`,
      success: (res) => {
        const renderer = this.selectComponent("#genui");
        renderer.resolveApproval(requestId, res.confirm, res.confirm ? "user_confirmed" : "user_cancelled");
      },
    });
  },
});
```

## 目录结构

```text
packages/native-miniprogram/
├── package.json
├── README.md
├── src/
│   ├── engine.js / engine.mjs         # Spec/Patch/Stream/Expression/Validation/Approval/Compiler 核心
│   ├── catalog.js / catalog.mjs       # 58 标准组件声明、8 大分组、Props 规范化适配器
│   ├── charts-canvas.js / .mjs        # 11 种微信小程序 Canvas 2D 图表绘制引擎
│   ├── index.js / index.mjs           # 包总出口 (CJS + ESM)
│   └── __tests__/
│       └── miniprogram-genui.test.ts  # Vitest 全量单测
├── components/
│   ├── tone-spec-renderer/            # 顶层递归 GenUI 渲染组件
│   └── tone-node/                     # 58 组件自递归节点组件
└── styles/
    └── tone-genui.wxss                # 对齐 tone.wxss 的语义组件样式表
```
