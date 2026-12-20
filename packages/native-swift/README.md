# ToneGenUI (`packages/native-swift`)

Native Swift Package Manager (SwiftPM) Generative UI engine and 59-component SwiftUI renderer for **Tone UI (`TN-BRAND-111`, v1.3.0)**.

- **Platforms**: macOS 14+ / iOS 17+ (Swift 6 strict concurrency ready)
- **Zero third-party dependencies**: Pure Swift Foundation (`ToneGenUICore`) + Native SwiftUI (`ToneGenUI`)

## Targets

| Target | Role |
| --- | --- |
| `ToneGenUICore` | Platform-independent `ToneSpec`, RFC 6901 JSON Pointer, RFC 6902 Patch engine, incremental chunked `ToneStreamParser` (JSONL / full JSON / Markdown + `tone-ui` fences), 18 whitelisted pure `$fn` functions, `$repeat` freezing, declarative form validation (zero model RegExp), security policy (`FORBIDDEN_PROP_KEYS`, `isSafeCatalogUrl`, `MAX_SPEC_DEPTH=32`, `MAX_RENDER_NODES=500`, cycle detection), `ToneCatalog` (59 standard components + `extend()`), and `@Observable` / `ObservableObject` `ToneRendererRuntime` with fail-closed `destructive` approval gating and observability telemetry. |
| `ToneGenUI` | Native SwiftUI renderer (`ToneSpecView`, `ToneStreamSegmentsView`), Pure Architectural Neutral Light/Dark adaptive `ToneDesignTokens` (1:1 aligned with `export-native/swiftui.ts` / `ToneTokens.swift`), 3-tier overlay-only glass (`bar` / `floating` / `pill`), and real SwiftUI implementations for all **59 standard components** across 8 categories (including 11 native `Canvas` charts and `LazyVStack`-backed `VirtualDataGrid`). |

## Quick Start

### SwiftPM Dependency (Local / Source)

> `Package.swift` lives under `packages/native-swift/` (not at the monorepo root yet), so consume it via a local path or copy the `Sources/` targets into your app. Token-only apps can download `https://tonenote.chendahuang.com/r/tone/native/ToneTokens.swift` directly.

```swift
dependencies: [
    .package(path: "../packages/native-swift")
]
```

### Streaming & Rendering a Tone GenUI Spec

```swift
import SwiftUI
import ToneGenUICore
import ToneGenUI

struct AgentPanelView: View {
    @State private var runtime = ToneRendererRuntime(
        onApprovalRequired: { request in
            // Fail-closed human approval gate for risk == .destructive actions
            .approve()
        }
    )

    var body: some View {
        ScrollView {
            ToneSpecView(runtime: runtime)
                .padding(ToneDesignTokens.Spacing.space4)
        }
        .background(ToneDesignTokens.Colors.bg)
        .task {
            runtime.beginStream()
            runtime.ingestStreamChunk(#"{"op":"add","path":"/root","value":"card1"}"# + "\n")
            runtime.ingestStreamChunk(#"{"op":"add","path":"/elements/card1","value":{"type":"Card","props":{"title":"Live Deployment"},"children":["kpi1"]}}"# + "\n")
            runtime.ingestStreamChunk(#"{"op":"add","path":"/elements/kpi1","value":{"type":"KpiCard","props":{"label":"Latency P95","value":"18ms","delta":"-12%","trend":"up","sparkline":[24,22,20,19,18]}}}"# + "\n")
            runtime.finishStream()
        }
    }
}
```

### Extending the Catalog & Custom Component Overrides

```swift
let customCatalog = ToneCatalog.standard.extend(
    addComponents: [
        ToneComponentDefinition(
            name: "MetricPill",
            category: .data,
            description: "Compact metric pill",
            whenToUse: "Highlight a single scalar value inline."
        )
    ],
    addFunctions: [
        "percent": { args in
            let v = (args.first?.doubleValue ?? 0) * 100
            return .string("\(Int(v.rounded()))%")
        }
    ]
)

var registry = ToneComponentRegistry()
registry.register("MetricPill") { ctx in
    AnyView(Text(ctx.string("value") ?? "—").font(ToneDesignTokens.Typography.mono()))
}
```

## Build & Test

```bash
cd packages/native-swift
swift build && swift test
```
