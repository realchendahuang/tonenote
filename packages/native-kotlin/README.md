# Tone UI Native Kotlin & Jetpack Compose GenUI (`packages/native-kotlin`)

Independent Kotlin JVM / Jetpack Compose & Compose Multiplatform implementation of the **Tone UI (`TN-BRAND-111`, v1.3.0)** Generative UI protocol.

## Modules

- **`:tone-genui-core`** (Pure Kotlin JVM — zero Android/UI dependencies):
  - Standard flat JSON `ToneSpec` / `ToneSpecElement` / `ToneSpecPatch` (`$state`, `$bindState`, `$event`, `$template`, `$cond`, `$item`, `$index`, `$fn`, `repeat`, `validate`, `slot`).
  - RFC 6901 JSON Pointer (blocks `__proto__`, `constructor`, `prototype`) & RFC 6902 immutable Patch engine (`add`, `replace`, `remove`).
  - Incremental streaming parser (`ToneStreamParser`) supporting raw JSONL, multi-line JSON, and mixed Markdown + ` ```tone-ui ` fences with single-line error isolation and deterministic chunk convergence.
  - 18 whitelisted deterministic pure functions (`count`, `sum`, `avg`, `min`, `max`, `first`, `last`, `filter`, `sort`, `round`, `abs`, `floor`, `ceil`, `formatNumber`, `formatCurrency`, `formatDate`, `join`, `coalesce`) + custom pure function extension.
  - Declarative form validation engine (zero model-supplied RegExp), allowlist URL validator (`isSafeCatalogUrl`), `FORBIDDEN_PROP_KEYS`, `MAX_SPEC_DEPTH = 32`, `MAX_RENDER_NODES = 500`, cycle detection.
  - Reactive `ToneRendererRuntime` (`StateFlow`), fail-closed `destructive` human approval gate, watch cascade protection, observability events, and all **59 standard Tone GenUI component** catalog definitions with immutable `ToneCatalog.extend(...)`.

- **`:tone-genui-compose`** (Jetpack Compose / Compose Multiplatform — 100% standard `androidx.compose.*` APIs):
  - `ToneThemeTokens.kt`: Pure Architectural Neutral Light/Dark tokens (`#ffffff` / `#0a0a0b`) aligned 1:1 with `packages/core/src/export-native/compose.ts` (monotonic dark elevation, Pure Ink primary, WCAG AA semantic palettes, overlay-only glass).
  - `ToneSpecView.kt`: Recursive renderer with streaming missing-child tolerance, cycle/depth/budget protection, per-node error fallback, `$repeat` closure rendering, `Tabs` `slot` panel routing, live form validation errors, and custom `@Composable` overrides.
  - **All 59 standard `@Composable` components** split across 8 files:
    - `ComponentsLayout.kt` (6): `Card`, `Stack`, `Text`, `Label`, `Separator`, `Collapsible`
    - `ComponentsFeedback.kt` (10): `Alert`, `Callout`, `Banner`, `Badge`, `Progress`, `Meter`, `Skeleton`, `Kbd`, `Avatar`, `StatusView`
    - `ComponentsInput.kt` (10): `Form`, `Button`, `Input`, `Textarea`, `Switch`, `Checkbox`, `Slider`, `ColorPicker`, `Select`, `SegmentedControl`
    - `ComponentsNavigation.kt` (3): `Tabs`, `Accordion`, `Breadcrumb`
    - `ComponentsData.kt` (6): `KpiCard`, `DataTable`, `VirtualDataGrid` (`LazyColumn`), `CodeBlock`, `Markdown`, `Timeline`
    - `ComponentsCharts.kt` (11, all drawn natively with Compose `Canvas`): `ChartCard`, `BarChart`, `LineAreaChart`, `DonutChart`, `Sparkline`, `BreakdownBar`, `ComboChart`, `HeatmapGrid`, `MatrixHeatmap`, `FunnelChart`, `RadialGauge`
    - `ComponentsOverlay.kt` (4): `Dialog`, `Sheet`, `Drawer`, `ConfirmDialog`
    - `ComponentsAI.kt` (9): `ReasoningPanel`, `SourcesBar`, `DiffViewer`, `ToolTrace`, `ToolCallCard`, `AgentPlanCard`, `TokenMeter`, `ApprovalCard`, `ContextTray`

## Quick Start

```kotlin
val runtime = ToneRendererRuntime(
    onApprovalRequired = ToneApprovalHandler { req ->
        // Prompt user before executing destructive actions
        ToneApprovalDecision(approved = showConfirmDialog(req))
    }
)

runtime.beginStream()
runtime.feedStreamChunk(chunkFromLlm)
runtime.finishStream()

@Composable
fun AgentCard(runtime: ToneRendererRuntime) {
    ToneTheme {
        ToneSpecView(runtime = runtime)
    }
}
```

## Build & Test

> Not yet published to Maven Central or JitPack — include as a local Gradle composite/subproject from source. Token-only apps can download `https://tonenote.chendahuang.com/r/tone/native/ToneTheme.kt` directly.

Requires JDK 21 and Gradle (no Android SDK required for local JVM/Compose compilation and testing):

```bash
cd packages/native-kotlin
gradle build test
```
