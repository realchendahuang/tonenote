# Tone UI × OpenUI & AG-UI Runnable Workbench

Official-spec runnable Vite + React 19 integration template demonstrating how to wire **[Tone UI (`TN-BRAND-111`)](https://tonenote.chendahuang.com)** — 58 React 19 components, 37+ Vue 3 SFCs, Radix Sand warm-neutral surfaces, Pure Ink Monochrome hierarchy, zero-prompt-change OpenUI migration, and zero-dependency AG-UI SSE streaming — with **zero hard `@openuidev/*` or `@ag-ui/*` runtime dependencies** (no postinstall telemetry).

Modeled directly after [`thesysdev/openui/examples/design-systems/shadcn`](https://github.com/thesysdev/openui/tree/main/examples/design-systems/shadcn) so it works out of the box both as a standalone runnable workbench and with `openui generate src/library.ts --spec`.

---

## Install in Your App (shadcn Registry Source Install)

Tone UI distributes `@tone-ui/json-render` as **pure-static shadcn v3 Registry source bundles** (you own the code directly under `@/lib/tone-json-render/*` — no private npm registry required).

Install only the zero-React OpenUI + AG-UI bridge (requires only `zod@^4`, zero heavy UI dependencies):

```bash
npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json
```

All installed files live under `@/lib/tone-json-render/`:
- `@/lib/tone-json-render/openui` — 4-layer OpenUI DI adapter (`createToneOpenUILibrary`, `fromOpenUIParseResult`, `exportToneOpenUILibraryManifest`)
- `@/lib/tone-json-render/ag-ui` — Zero-dependency AG-UI SSE parser & runtime adapter (`createToneAgUiAdapter`)
- `@/lib/tone-json-render/catalog` — 58-component Zod v4 catalog & compact prompt compiler (`toneCatalog`)
- `@/lib/tone-json-render/core` — Zero-dependency streaming parser, repair stream, and renderer runtime

### Modular Registry Bundles (Install Only What You Need)

| Registry URL | Contents | External Deps |
| --- | --- | --- |
| `/r/tone/json-render-openui.json` | `core/*`, `catalog*`, `spec`, `openui/*`, `ag-ui/*` | `zod@^4` only (zero React) |
| `/r/tone/json-render-core.json` | Slim React GenUI runtime + 58-component renderer + Chat/WebMCP | `zod@^4`, `lucide-react` |
| `/r/tone/json-render-protocols.json` | `core/*`, `spec`, Google A2UI 1.0 (`a2ui/*`), AG-UI (`ag-ui/*`) | `zod@^4` only (zero React) |
| `/r/tone/json-render-channels.json` | `core/*`, `spec`, 8 IM/Email channel compilers + Radix Sand email palettes | Zero npm deps (zero React) |
| `/r/tone/json-render-devtools.json` | 100% offline zero-telemetry `ToneGenUIDevtools` (depends on `json-render-core`) | Peer React |
| `/r/tone/json-render.json` | Complete all-in-one bundle (backward-compatible) | `zod@^4`, `lucide-react` |

---

## Run This Workbench Locally

### Inside the `tonenote` Monorepo (Zero Extra Install)

Reuse the workspace Vite + React 19 toolchain directly:

```bash
# Start live dev server at http://localhost:5178
pnpm --dir apps/web exec vite --config ../../examples/openui-tone-ui/vite.config.ts

# Typecheck this example
pnpm exec tsc -p examples/openui-tone-ui/tsconfig.json --noEmit

# Production static build -> examples/openui-tone-ui/dist
pnpm --dir apps/web exec vite build --config ../../examples/openui-tone-ui/vite.config.ts
```

### Standalone Copy (Outside the Monorepo)

1. Copy `examples/openui-tone-ui/` into your own directory and run `pnpm install`.
2. Install the Tone UI OpenUI bundle via shadcn Registry:
   ```bash
   npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/base.json
   npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/json-render-openui.json
   ```
3. Point imports from `../../../packages/json-render/src/*` to `@/lib/tone-json-render/*`, then run `pnpm dev`.

---

## What the Interactive Workbench Demonstrates

1. **Light / Dark Radix Sand Theme Toggle**: Powered strictly by `--tone-*` semantic CSS variables (zero hardcoded `#hex`).
2. **OpenUI → ToneSpec Bridge (3 Business Presets)**:
   - *Analytics Dashboard* (`CardHeader`, `KpiCard`, `BarChartCompiled`, `Table`, `TagBlock`, plus an intentionally smuggled `javascript:` `OpenUrl` step visibly stripped by security guardrails)
   - *Deployment Rollout Form* (`Callout`, `Form`, `FormControl`, `Input`, `Select`, `Slider`, `Switch`, `Buttons`)
   - *AI Agent Approval Trace* (`ReasoningPanel`, `ToolTrace`, `TokenMeter`, `SourcesBar`, fail-closed `ApprovalCard`)
   - Live `toneCatalog.validateSpec()` status, alias mapping audit, and interactive `ToneRendererRuntime` preview.
3. **AG-UI SSE Stream Replay**: Step-by-step or timed replay of `RUN_STARTED` → `TOOL_CALL_*` (demonstrating OpenAI Responses `argsEmittedSoFar` snapshot dedup) → RFC 6902 `STATE_DELTA` → `TEXT_MESSAGE_CONTENT` fenced `tone-ui` patches → `RUN_FINISHED` via `createToneAgUiAdapter`.
4. **Compact Prompt Inspector**: Live UTF-8 byte count and `estimatePromptTokens()` comparison across OpenUI Library prompt, full 58-component compact prompt, and 25-component slim group prompt.

---

## Code Recipes (Using Installed `@/lib/tone-json-render/*` Paths)

### 1. Wire Tone UI React (58 Components) into `@openuidev/react-lang` in 3 Lines

```tsx
import * as openuiReact from "@openuidev/react-lang";
import { createElement } from "react";
import {
  createToneOpenUILibrary,
  TONE_OPENUI_PROMPT_OPTIONS,
} from "@/lib/tone-json-render/openui";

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
import { createToneOpenUILibrary } from "@/lib/tone-json-render/openui";

export const toneVueLibrary = createToneOpenUILibrary(openuiVue, toneVueComponents, {
  framework: "vue",
  vueCoreOnly: true,
  h,
});
```

### 3. Zero-Prompt-Change Migration from Existing OpenUI Apps

```ts
import { fromOpenUIParseResult } from "@/lib/tone-json-render/openui";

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
import { createToneAgUiAdapter } from "@/lib/tone-json-render/ag-ui";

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
