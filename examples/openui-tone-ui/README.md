# Tone UI × OpenUI Design System Example

Official-spec integration template demonstrating how to wire **[Tone UI (`TN-BRAND-111`)](https://tonenote.chendahuang.com)** — 58 React 19 components, 37+ Vue 3 SFCs, Radix Sand warm-neutral surfaces, Pure Ink Monochrome hierarchy, and zero-dependency AG-UI streaming — into [OpenUI Lang](https://www.openui.com/docs/openui-lang/overview) with **zero hard `@openuidev/*` or `@ag-ui/*` runtime dependencies** (no postinstall telemetry).

Modeled directly after [`thesysdev/openui/examples/design-systems/shadcn`](https://github.com/thesysdev/openui/tree/main/examples/design-systems/shadcn) so it works seamlessly with `openui generate src/library.ts --spec`.

---

## Architecture (4 Compatibility Layers)

```
┌─────────────────────────────────────────────────────────────────────────┐
│  LLM / Agent Backend (OpenAI Responses · LangGraph · Mastra · ADK)      │
│  Outputs: OpenUI Lang  OR  AG-UI SSE (`data: {...}\n\n`) + `tone-ui`    │
└──────────────────┬───────────────────────────────────┬──────────────────┘
                   │                                   │
                   ▼                                   ▼
   Layer 1: createToneOpenUILibrary      Layer 3: createToneAgUiAdapter
   (DI factory: React 58 / Vue 37+)      (Zero-dep SSE + STATE_DELTA +
   + Safe URL & OpenUrl hardening        argsEmittedSoFar dedup)
                   │                                   │
                   ▼                                   ▼
   Layer 2: fromOpenUIParseResult        ToneStreamParser + ToneRendererRuntime
   (Zero-prompt-change 55+ OpenUI        (WebMCP · 8 IM/Email · Swift/Kotlin/MP)
    aliases → hardened ToneSpec)
```

---

## Quick Start

### 1. Wire Tone UI React (58 Components) into `@openuidev/react-lang` in 3 Lines

```tsx
import * as openuiReact from "@openuidev/react-lang";
import { createElement } from "react";
import { createToneOpenUILibrary, TONE_OPENUI_PROMPT_OPTIONS } from "@tone-ui/json-render/openui";

export const toneLibrary = createToneOpenUILibrary(openuiReact, toneReactComponents, {
  createElement,
  root: "Card",
});

const systemPrompt = toneLibrary.prompt(TONE_OPENUI_PROMPT_OPTIONS);
```

### 2. Wire Tone UI Vue 3 (37+ SFCs) into `@openuidev/vue-lang` in 3 Lines

```ts
import * as openuiVue from "@openuidev/vue-lang";
import { h } from "vue";
import { createToneOpenUILibrary } from "@tone-ui/json-render/openui";

export const toneVueLibrary = createToneOpenUILibrary(openuiVue, toneVueComponents, {
  framework: "vue",
  vueCoreOnly: true,
  h,
});
```

### 3. Zero-Prompt-Change Migration from Existing OpenUI Apps

Already prompting LLMs with OpenUI built-ins (`TextContent`, `CardHeader`, `Table`, `BarChartCompiled`, `FollowUpBlock`, `SectionBlock`, `TagBlock`)? Convert any `ParseResult` straight into a hardened `ToneSpec` without changing a single line of backend prompt:

```ts
import { fromOpenUIParseResult } from "@tone-ui/json-render/openui";

const toneSpec = fromOpenUIParseResult(openuiParseResult);
// Ready for Tone React/Vue/Vanilla renderers, W3C WebMCP, 8 IM/Email channels,
// and SwiftUI / Jetpack Compose / WeChat MiniProgram native renderers.
```

Security guardrails run automatically on every conversion:
- Strips `__proto__`, `constructor`, `prototype`, `dangerouslySetInnerHTML`, `innerHTML`, `srcDoc`, and inline `on*` props.
- Blocks `javascript:`, `data:`, `vbscript:`, and control-char smuggled URLs (`java\tscript:`) on links, images, sources, and `OpenUrl` actions.
- Enforces cycle detection (`WeakSet`) and node/depth budgets (`MAX_SPEC_DEPTH`, `MAX_RENDER_NODES`).
- Strips arbitrary regex `pattern` validation rules (zero ReDoS).

### 4. Direct AG-UI Protocol Streaming (Zero `@ag-ui/*` Dependency)

```ts
import { createToneAgUiAdapter } from "@tone-ui/json-render/ag-ui";

const adapter = createToneAgUiAdapter({
  runtime: toneRuntime,
  onToolCall: (tc) => console.log(tc.name, tc.status, tc.parsedArgs),
  onError: (err) => console.error(err.code, err.message),
});

const response = await fetch("/api/agent", { method: "POST", body: JSON.stringify({ prompt }) });
await adapter.consumeStream(response.body!);
```

---

## Generate Static Spec with OpenUI CLI

```bash
pnpm run generate
# Runs: openui generate src/library.ts --spec --out src/generated/spec.json
```

---

## Included Component Groups (58 Standard Tone Components)

| Group | Count | Components |
| --- | ---: | --- |
| **Layout** | 6 | `Card`, `Stack`, `Text`, `Label`, `Separator`, `Collapsible` |
| **Feedback** | 10 | `Alert`, `Callout`, `Banner`, `Badge`, `Progress`, `Meter`, `Skeleton`, `Kbd`, `Avatar`, `StatusView` |
| **Inputs** | 9 | `Form`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `Slider`, `Select`, `SegmentedControl` |
| **Navigation** | 3 | `Tabs`, `Accordion`, `Breadcrumb` |
| **Data** | 6 | `KpiCard`, `DataTable`, `VirtualDataGrid`, `CodeBlock`, `Markdown`, `Timeline` |
| **Charts** | 11 | `ChartCard`, `BarChart`, `LineAreaChart`, `DonutChart`, `Sparkline`, `BreakdownBar`, `ComboChart`, `HeatmapGrid`, `MatrixHeatmap`, `FunnelChart`, `RadialGauge` |
| **Overlays** | 4 | `Dialog`, `Sheet`, `Drawer`, `ConfirmDialog` |
| **AI** | 9 | `ReasoningPanel`, `SourcesBar`, `DiffViewer`, `ToolTrace`, `ToolCallCard`, `AgentPlanCard`, `TokenMeter`, `ApprovalCard`, `ContextTray` |
