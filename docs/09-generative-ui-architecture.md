# 09 · Tone UI v1.1 生成式 UI 2.0 架构设计（Generative UI Architecture）

> **文档编号**：`09-generative-ui-architecture.md`  
> **适用版本**：Tone UI `TN-BRAND-111` v1.1.0（`@tone-ui/json-render` · `@tone-ui/vue/genui` · `@tone-ui/vanilla` · `packages/native-{swift,kotlin,miniprogram}`）  
> **前置架构**：[07-framework-agnostic-architecture.md](./07-framework-agnostic-architecture.md) · [08-zero-drift-architecture.md](./08-zero-drift-architecture.md)  
> **配套阅读**：[GenUI 运行时 5 家客观对比](./comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md#中文摘要) · [AI 渐进指南 `/r/tone/guides/genui.md`](https://tonenote.chendahuang.com/r/tone/guides/genui.md) · [OpenUI 官方规格示例](../examples/openui-tone-ui/README.md)

---

## 1. 架构目标与协议选型（为何选择 Flat Element Map + RFC 6902 JSONL）

Tone GenUI 2.0 的核心命题不是“让大模型随便吐一段 HTML/JSX”，而是解决生产环境生成式 UI 的四道结构性难题：
1. **视觉与组件零漂移**：AI 生成的界面必须 100% 复用 Tone UI 的 58 个真实组件与 Radix Sand / OKLCH 单一 Token 真源，不允许回退到拼凑感内联样式。
2. **真流式、零白屏、不覆写用户输入**：逐 token 到达的半成品载荷不能闪烁白屏，也不能在用户正在填写表单时覆盖用户已经输入的内容。
3. **纵深安全边界**：杜绝 XSS、原型链污染、ReDoS 正则攻击与静默执行高危（`destructive`）动作。
4. **多协议与全端复用**：一份 `ToneSpec` 同时贯通 Web（React 19 / Vue 3 / Vanilla）、三端原生移动端（SwiftUI / Compose / 微信小程序）、8 大 IM/Email 渠道，并与 OpenUI / AG-UI / Google A2UI v1.0 / W3C WebMCP 互通。

### 为什么选 Flat Element Map + RFC 6902 JSONL

| 候选方案 | 核心取舍 | Tone UI v1.1 结论 |
| :--- | :--- | :--- |
| **自由 JSX / HTML 代码生成** | 容易破坏设计系统边界、引入 XSS / 幻觉依赖，难以在原生移动端与 IM 卡片上复用 | **否决**（仅用于开发者写静态源码，不用于运行时受约束 GenUI） |
| **深层嵌套 JSON 树** | 必须等整棵树闭合才能稳定解析，局部更新需要整棵重写，难以流式增量渲染 | **否决** |
| **纯自定义位置参数 DSL** | 输出 token 更短，但绕过主流模型原生 JSON Schema 受限解码，需要维护独立语法解析器 | **通过零强依赖 OpenUI 兼容层按需支持，而非锁死核心线协议** |
| **Flat Element Map + RFC 6902 JSONL** | `{ root, elements, state }` 扁平字典 + 逐行 `add`/`replace`/`remove` Patch（或 Markdown ` ```tone-ui ` 围栏）；原生兼容所有模型 JSON Schema 受限解码、天然支持 O(1) 单节点增量更新、跨语言（TS/Swift/Kotlin/JS）实现零歧义 | **核心线协议定案** |

```mermaid
flowchart TB
  LLM["LLM / Agent 后端<br/>(Tone JSONL · OpenUI Lang · AG-UI SSE · Google A2UI 1.0)"]
  P1["流式解析与自愈层<br/>createToneStreamParser · createToneRepairStream"]
  P2["多协议无损适配层<br/>openui · ag-ui · a2ui"]
  CORE["零依赖 Core Runtime (packages/json-render/src/core)<br/>ToneSpec · RFC 6902 · dirtyPaths · $repeat · 18 $fn · 表单闸门 · Fail-Closed 审批"]
  WEB["Web 渲染器<br/>React 19 (58) · Vue 3 (37 SFCs) · Vanilla mountToneSpec"]
  HITL["Chat HITL & W3C WebMCP<br/>ToneGenUIMessage (present/prompt) · agent={toneAgent}"]
  DEV["100% 纯静态离线 DevTools<br/>ToneGenUIDevtools (mulberry32 · 收敛校验 · Mock Proxy)"]
  CH["8 渠道 Anti-LCD 编译引擎<br/>Feishu · DingTalk · WeCom · Slack · Discord · Teams · Telegram · Email"]
  NAT["三端独立 58 组件原生包<br/>native-swift · native-kotlin · native-miniprogram"]

  LLM --> P1 --> CORE
  LLM --> P2 --> CORE
  CORE --> WEB
  CORE --> HITL
  CORE --> DEV
  CORE --> CH
  CORE --> NAT
```

---

## 2. 零依赖 Core Runtime（`packages/json-render/src/core/`）

Core Runtime 严守 **零 React / 零 Vue / 零 Zod 运行时依赖**，成为跨 React 19、Vue 3、Vanilla DOM 以及三端原生引擎语义对齐的唯一参考内核：

- **统一运行时（`createToneRendererRuntime`）**：管理 `ToneSpec` 规范状态、RFC 6901 JSON Pointer 读写、RFC 6902 不可变 Patch（`add` / `replace` / `remove`）、动态表达式求值（`$state` / `$bindState` / `$event` / `$template` / `$cond` / `$item` / `$index` / `$fn`）、`watch` 级联保护与本地事件总线 `ToneGenUIEventBus`。
- **`dirtyPaths` 用户输入防覆写保护**：
  - 当用户通过 `setState()` 或受控绑定组件修改某个状态指针时，运行时自动将该路径写入 `dirtyPaths` 集合；
  - 外部流式 `spec.state` 补丁通过 `applySpecStateDiffs` 同步时，绝不写入 `dirtyPaths`；若增量 diff 路径本身、其父路径或子路径已命中 `dirtyPaths`，引擎自动跳过覆盖，保证用户在流式响应尚未结束时输入的表单草稿绝不被冲掉；
  - 调用 `resetDirtyPaths()`（以及内置 `resetForm` / `resetState` 动作）时显式清空 `dirtyPaths`，恢复后续同步能力。
- **`$repeat` 列表展开与闭包冻结**：迭代数组时把每个条目的 `$item` 与 `$index` 作用域固化在节点闭包中，确保事件回调与双向绑定精准指向对应行。
- **18 个白名单确定性纯函数（`$fn`）**：`count`、`sum`、`avg`、`min`、`max`、`first`、`last`、`filter`、`sort`、`round`、`abs`、`floor`、`ceil`、`formatNumber`、`formatCurrency`、`formatDate`、`join`、`coalesce`（支持 `createToneFunctionRegistry().extend(...)` 扩展纯函数）；严格禁止 `eval`、`Function` 与模型传入的 `RegExp`，属性读取统一经 `readSafeField` 拦截原型链键并强制 `Object.hasOwn`。
- **声明式表单校验闸门（零 `RegExp`）**：仅开放线性时间声明式规则键（`required`、`minLength`、`maxLength`、`min`、`max`、`email`、`safeUrl`），`isValidEmailAddress` 为 O(n) 字符级实现，彻底杜绝 ReDoS。
- **纵深安全硬不变量**：
  - 结构上限：`MAX_SPEC_DEPTH = 32`、`MAX_RENDER_NODES = 500`、`MAX_WATCH_CASCADE_DEPTH = 10`、`WeakSet` 环检测；
  - 禁键与槽位隔离：`FORBIDDEN_OBJECT_KEYS`（`__proto__` / `constructor` / `prototype`）与 `FORBIDDEN_PROP_KEYS`（`dangerouslySetInnerHTML` / `innerHTML` / `outerHTML` / `srcDoc` / `render` / `asChild` 等）及内联 `on*` 事件属性全部静态与运行时双拦截；`slot` 容器使用 `Object.create(null)` / `Map` 隔离，杜绝 `toString` / `__proto__` 原型键碰撞 DoS；
  - URL 协议白名单：`isSafeCatalogUrl` 先剥离 ASCII 控制字符（防止 `java\tscript:` 混淆绕过），仅放行 `https:`、`http:`、`mailto:`、`tel:` 与安全相对路径；
  - 高危动作 Fail-Closed：凡 `risk: "destructive"` 动作默认拒绝静默执行，必须经 `onApprovalRequired` 显式人工审批放行。

---

## 3. 58 组件单一真源、紧凑 Prompt 与流式自愈

### 3.1 8 大标准分组与 58 组件白名单 Catalog

`packages/json-render/src/catalog.ts` 与 `catalog-extended.ts` 作为全栈唯一组件目录真源，在构建期确定性编译为静态产物 `/r/tone/catalog.json`、`/r/tone/a2ui-catalog.json` 与 `/r/tone/openui-library.json`：

| 分组（`ToneComponentCategory`） | 数量 | 标准白名单组件 |
| :--- | :---: | :--- |
| **`layout`** | 6 | `Card`, `Stack`, `Text`, `Label`, `Separator`, `Collapsible` |
| **`feedback`** | 10 | `Alert`, `Callout`, `Banner`, `Badge`, `Progress`, `Meter`, `Skeleton`, `Kbd`, `Avatar`, `StatusView` |
| **`input`** | 9 | `Form`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `Slider`, `Select`, `SegmentedControl` |
| **`navigation`** | 3 | `Tabs`, `Accordion`, `Breadcrumb` |
| **`data`** | 6 | `KpiCard`, `DataTable`, `VirtualDataGrid`, `CodeBlock`, `Markdown`, `Timeline` |
| **`charts`** | 11 | `ChartCard`, `BarChart`, `LineAreaChart`, `DonutChart`, `Sparkline`, `BreakdownBar`, `ComboChart`, `HeatmapGrid`, `MatrixHeatmap`, `FunnelChart`, `RadialGauge` |
| **`overlay`** | 4 | `Dialog`, `Sheet`, `Drawer`, `ConfirmDialog` |
| **`ai`** | 9 | `ReasoningPanel`, `SourcesBar`, `DiffViewer`, `ToolTrace`, `ToolCallCard`, `AgentPlanCard`, `TokenMeter`, `ApprovalCard`, `ContextTray` |

### 3.2 紧凑 Prompt 编译器与按需裁剪

- 默认 `format: "compact"` 输出单行 TypeScript 签名并按已启用特性动态裁剪规则章节；
- 通过 `toneCatalog.prompt({ includeGroups: ["layout", "input", "data"], includeComponents })` 按业务场景子集化，或直接使用 26 基础组件子集 `toneCoreCatalog`（约 **~2.2K tokens**，严格低于 10,000 字符），大幅压缩系统提示词开销。

### 3.3 流式自愈与对话 HITL 闭环

- **前向引用静默容忍**：流式 Patch 尚未到达的子节点 ID 在渲染期静默跳过，不报错、不闪烁，等后续 Patch 抵达后自动平滑收敛。
- **单节点最后一有效帧缓存（`ToneElementErrorBoundary`）**：每个渲染节点独立包裹错误边界并缓存最近一次成功提交的 `lastValidChildren`；若某一瞬态流式 Patch 导致局部 props 异常，仅保留上一有效帧（绝不全屏白屏），并在下一有效 Patch 抵达后自动恢复。
- **纯 Web 流式修复（`createToneRepairStream`）**：基于标准 Web `TransformStream` 在流式管线中实时校验与修复畸形载荷（`buildToneRepairPrompt`）。
- **Chat 与 HITL 闭环（`chat.tsx`）**：
  - `ToneGenUIMessage` 在同一条对话消息中无闪烁混排 `ToneStreamMarkdown`、流式 UI 卡片与 `ToneArtifactCanvas` 多版本预览；
  - `createToneGenUITools` 暴露两类标准工具：`present`（只读卡片展示）与 `prompt`（阻塞式人机协同表单采集，用户提交后经 `createTonePromptToolResult` 回传模型继续执行）；
  - `serializeToneMessageState` / `deserializeToneMessageState` 在持久化与反序列化时全量执行 `isForbiddenObjectKey` 与 `sanitizePlainValue` 清洗。

---

## 4. OpenUI 4 层零强依赖兼容架构（`packages/json-render/src/openui/`）

为让已采用或正在评估 OpenUI 生态的团队零阻力接入 Tone UI，同时坚持**零 `@openuidev/*` / 零 `@ag-ui/*` 硬运行时依赖**（零 `postinstall` 遥测），Tone UI 构建了 4 层兼容体系：

1. **Layer 1 · 零漂移 OpenUI Library DI 适配器（`library-adapter.ts`）**：
   - 直接读取 `toneCatalog` 全部 58 个组件的 Zod v4 Schema 与 canonical props（**0 / 58 漂移**），同时导出纯静态 `/r/tone/openui-library.json`；
   - 采用两遍拓扑构建：先为全部叶子组件调用 `factory.defineComponent` 生成真实 `.ref`，再以 `z.union([...childRefs])` 注入 `Card` / `Stack` / `Collapsible` / `Form` / `Tabs` / `Dialog` 等容器组件的 `children` 槽位，100% 兼容真实 `@openuidev/lang-core` 的 `signature.ts` 签名打印与 `extend.ts` `slotUnion()` / `library.extend()`；
   - `createToneOpenUILibrary(factory, componentsMap, options)` 同时支持 React 19（58 组件）与 Vue 3（37+ SFCs，通过 `@openuidev/vue-lang` 注入 `h`），并在出口自动执行 URL 白名单与禁键清洗。
2. **Layer 2 · 零改 Prompt 转换桥（`compat-bridge.ts`）**：
   - `OPENUI_COMPONENT_COMPAT_MAP` 覆盖存量 OpenUI 内置别名（`TextContent`、`CardHeader`、`Table`、`BarChartCompiled`、`LineChartCompiled`、`AreaChartCompiled`、`PieChartCompiled`、`RadarChartCompiled`、`ScatterChartCompiled`、`MetricCard`、`AlertDialog`、`FollowUpBlock`、`SectionBlock`、`TagBlock` 等）；
   - `fromOpenUIParseResult` / `fromOpenUIParseResultWithReport` 将任意 OpenUI `ParseResult` 自动归一化为 100% 通过 `toneCatalog.validateSpec()` 的硬化 `ToneSpec`，无需改写一行既有后端 Prompt 即可无缝接入 Tone 渲染器、WebMCP、8 渠道与三端原生端。
3. **Layer 3 · 零依赖 AG-UI 协议适配器（`packages/json-render/src/ag-ui/`）**：
   - 纯手写零依赖 SSE 流解析器（`createAgUiSseParser`，支持单字节/CRLF 切分、`: heartbeat`、`[DONE]` 与畸形 JSON 隔离）；
   - `createToneAgUiAdapter` 将 `TEXT_MESSAGE_CONTENT` 喂入 `createToneStreamParser` 驱动 `ToneRendererRuntime`，安全应用 `STATE_SNAPSHOT` 与 RFC 6902 `STATE_DELTA`，并内置 `argsEmittedSoFar` 前缀去重修复 OpenAI Responses API 全量参数快照重复推送。
4. **Layer 4 · 官方规格独立示例（`examples/openui-tone-ui/`）**：
   - 对标 `thesysdev/openui/examples/design-systems/shadcn`，提供完整可运行的 Vite + React 19 交互演示台与 `src/library.ts`（直供 `openui generate src/library.ts --spec`），明确演示通过 shadcn Registry 源码安装（`@/lib/tone-json-render/*`）落地。

---

## 5. Google A2UI v1.0 与 W3C WebMCP 双向互操作

- **标准 Google A2UI v1.0 双向多 Surface 适配器（`packages/json-render/src/a2ui/`）**：
  - **Agent → Renderer**：完整解析 `createSurface`、`surfaceUpdate` / `updateComponents`（同时兼容包装形态、扁平判别形态与显式形态）、`dataModelUpdate` / `updateDataModel`、`beginRendering` 与 `deleteSurface`，多 Surface `Map` 严格隔离；
  - **Renderer → Agent**：通过 `buildUserActionMessage` 与 `emitUserAction` 将用户交互与可选清洗后的 `dataModel` 回传上游 Agent；提供 `toneSpecToA2UIMessages` 双向导出与 `/r/tone/a2ui-catalog.json` 静态目录；
  - 全链路封堵 Form 2 / `slot` / `watch` 原型链污染与非法 URL 协议（`A2UISecurityError`）。
- **W3C WebMCP 与 `@tone-ui/sdk` 运行时代理桥（`packages/json-render/src/webmcp.ts`）**：
  - 零 `@tone-ui/sdk` 硬耦合（结构鸭子类型对齐 `ToneAgent`）；
  - Surface 级显式启用（`<ToneSpecRenderer agent={toneAgent} />` 或 `attachToneSpecToAgent(runtime, agent)`），向浏览器/宿主 Agent 暴露实时表面快照、仅限已绑定表单字段的 `setField`（禁止任意写未绑定路径），以及风险映射后的 Catalog 动作（`read -> safe`、`write -> confirm`、`destructive -> destructive`）；
  - 通过基于 `${action}:${stableSerialize(params)}` 的一次性 `ticketOnlyApprovalGate` 彻底消除并发审批竞态窗口，确保无论 UI 还是外部 Agent 触发的高危动作均严格 fail-closed。

---

## 6. 100% 纯静态离线 DevTools（`packages/json-render/src/devtools/`）

`ToneGenUIDevtools` 专为内网、隐私敏感与零后端 CI 调试设计（零 CDN、零遥测、严格遵守 `--tone-*` 语义变量）：
- **确定性流式回放引擎（`chunker.ts`）**：基于 `mulberry32(seed)` 可复现 PRNG 与 4 种切块策略（`llm-like` / `fixed-24` / `per-line` / `per-char`），支持 Play/Pause/Step/Reset/Run-to-End 逐帧回放；
- **流式收敛自动验算**：`verifyStreamConvergence` / `verifyAllChunkStrategies` 自动比对流式逐块终态与一次性批处理解析终态，直观标出 `converged` / `diverged` 与深层 diff；
- **无后端 Proxy Mock 动作沙箱（`mock-actions.ts`）**：`createMockActionHandler` 通过 JS `Proxy` 拦截任意声明或自定义动作，保留 `destructive` fail-closed 交互审批条并记录完整审计日志；
- **本地可观测面板**：消费 `ToneGenUIEventBus` 实时呈现 TTFT、渲染耗时、校验诊断、Prompt 裁剪 token 节省比与组件使用分布。

---

## 7. 8 渠道 Anti-LCD 编译引擎与三端独立 58 组件原生包

### 7.1 8 大 IM / Email Anti-LCD 编译引擎（`packages/json-render/src/channels/`）

拒绝把所有聊天软件压平为“纯文本 + 两个链接”的最小公分母（LCD），`createToneChannelEngine` 从同一份 `ToneSpec` 面向各渠道编译出最强原生卡片，并统一 3 原语交互回调（动作点击 / 表单提交 / 审批决策）实现**零 LLM 介入的原地卡片更新**：

| 渠道 ID | 目标协议 / 载体 | 核心原生能力与安全护栏 |
| :--- | :--- | :--- |
| **`feishu`** | Feishu Interactive Card JSON 2.0 | 表格、折叠面板、内联表单、图表与原地回调更新 |
| **`dingtalk`** | DingTalk Interactive Card | 分区卡片、表格块、内联表单与交互按钮组 |
| **`wecom`** | WeCom Template Card | 严格遵循企微按钮/选项/字数上限的模板卡片 |
| **`slack`** | Slack Block Kit + Modal View | Header / Section / Table / Actions / Input 块 + `createSlackStreamDebouncer` 流式节流更新 |
| **`discord`** | Discord Components V2 | Container / Section / ActionRow / Select 组件 + `createDiscordStreamDebouncer` 流式节流 |
| **`teams`** | Microsoft Teams Adaptive Cards 1.5 | ColumnSet / FactSet / Table / Action.Submit / Action.ShowCard |
| **`telegram`** | Telegram Bot Rich HTML + Inline Keyboard | 内置 64 字节上限 `encodeTelegramCallbackData` / `createTelegramCallbackRegistry` 编解码 |
| **`email`** | Radix Sand 内联 CSS 静态 HTML | 消费单一真源 Radix Sand 色板、安全静态 SVG 图表、遵守 `>= 12px` 与 `400/500/600` 字重红线 |

### 7.2 跨 Web 与三端原生 58 组件 GenUI 矩阵

| 运行时 / 包 | 覆盖范围 | 关键特性 |
| :--- | :--- | :--- |
| **React 19** (`@tone-ui/json-render`) | 全量 **58 组件**（8 分组） | 完整 `ToneSpecRenderer`、Chat HITL、WebMCP、DevTools、全协议与 8 渠道 |
| **Vue 3 / Nuxt** (`@tone-ui/vue/genui`) | **37 官方 SFC** + Vue GenUI 引擎 | 共享 `createToneRendererRuntime`，支持 `/r/tone-vue/genui.json` 及 `@openuidev/vue-lang` DI 桥接 |
| **Vanilla DOM** (`@tone-ui/vanilla`) | 零构建原生 DOM (`mountToneSpec`) | 零框架运行时，复用 `.tone-*` 与 `Tone DOM Contract v1` |
| **iOS / macOS SwiftUI** (`packages/native-swift/`) | 全量 **58 组件**（SwiftPM，零三方依赖） | `ToneGenUICore` + `ToneGenUI`（Swift 6 严格并发、11 种原生 `Canvas` 图表、`LazyVStack` 虚拟网格） |
| **Android / Multiplatform Compose** (`packages/native-kotlin/`) | 全量 **58 组件**（Gradle Kotlin） | `:tone-genui-core`（`StateFlow`）+ `:tone-genui-compose`（11 种 Compose `Canvas` 图表、JDK 21 无头可测） |
| **微信小程序** (`packages/native-miniprogram/`) | 全量 **58 组件**（CJS + ESM 零依赖） | `compileRenderTree` + `diffRenderTreeForSetData` 最小增量更新 + 11 种 `<canvas type="2d">` 图表 + 语义对齐 `tone.wxss` |

---

## 8. 模块化 Registry 源码分发与渐进披露入口

Tone UI 通过纯静态 shadcn v3 Registry 按源码交付 GenUI（写入宿主项目 `@/lib/tone-json-render/*`），既提供全量包也提供 5 个按需精简子包，避免无关依赖膨胀：

| Registry 交付项（`https://tonenote.chendahuang.com/r/tone/...`） | 本地导入路径 | 适用场景与依赖特点 |
| :--- | :--- | :--- |
| **`json-render.json`** | `@/lib/tone-json-render/*` | 全量一体化包（Core + React 58 + Protocols + OpenUI + Channels + DevTools） |
| **`json-render-core.json`** | `@/lib/tone-json-render/{core,renderer,chat,webmcp}` | 核心渲染引擎、58 组件 Catalog/Registry、流式自愈、Chat HITL 与 WebMCP |
| **`json-render-openui.json`** | `@/lib/tone-json-render/{openui,ag-ui}` | OpenUI 4 层兼容桥 + AG-UI SSE（**零 React 依赖**，仅需 `zod@^4`） |
| **`json-render-protocols.json`** | `@/lib/tone-json-render/{a2ui,ag-ui}` | Google A2UI v1.0 双向适配器 + AG-UI SSE（**零 React 依赖**，仅需 `zod@^4`） |
| **`json-render-channels.json`** | `@/lib/tone-json-render/channels` | 8 大 IM/Email Anti-LCD 编译引擎（**零 React / lucide 依赖**） |
| **`json-render-devtools.json`** | `@/lib/tone-json-render/devtools` | 100% 纯静态离线 `ToneGenUIDevtools` 调试与回放台 |

**配套纯静态机器端点与渐进文档**：
- **L1 渐进指南**：`/r/tone/guides/genui.md`（严控 `<= 4 KB`，直接从 `/r/tone/start.md` 索引）
- **编译期零漂移目录**：`/r/tone/catalog.json` · `/r/tone/a2ui-catalog.json` · `/r/tone/openui-library.json`
- **GenUI 运行时对比（纯静态 Markdown）**：`/r/tone/comparisons-genui.md`
