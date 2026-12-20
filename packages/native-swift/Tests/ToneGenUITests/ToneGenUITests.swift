import SwiftUI
import XCTest
@testable import ToneGenUI
@testable import ToneGenUICore
#if canImport(AppKit)
import AppKit
#endif

@MainActor
final class ToneGenUITests: XCTestCase {

    /// Hosts a SwiftUI view inside an off-screen NSHostingView on macOS to verify
    /// real view tree construction and layout execution without runtime traps.
    private func verifyViewBuildsAndLaysOut<V: View>(_ view: V, width: CGFloat = 420, height: CGFloat = 900) {
        #if canImport(AppKit)
        let hosting = NSHostingView(rootView: view.frame(width: width))
        hosting.frame = NSRect(x: 0, y: 0, width: width, height: height)
        hosting.layoutSubtreeIfNeeded()
        XCTAssertGreaterThan(hosting.fittingSize.width, 0)
        #else
        _ = view.body
        #endif
    }

    // MARK: - 1. All 58 Standard Components Render Cleanly

    func testAll58StandardComponentsRenderWithoutCrash() {
        var elements: [String: ToneSpecElement] = [:]
        var allChildIds: [String] = []

        func add(_ id: String, _ type: String, props: [String: JSONValue] = [:], children: [String]? = nil, slot: String? = nil) {
            elements[id] = ToneSpecElement(type: type, props: props, children: children, slot: slot)
            allChildIds.append(id)
        }

        // Group 1: Layout (6)
        elements["card-child"] = ToneSpecElement(type: "Text", props: ["content": "Inside card"])
        add("c-card", "Card", props: ["title": "Card Title", "description": "Opaque warm sand card"], children: ["card-child"])
        elements["stack-a"] = ToneSpecElement(type: "Badge", props: ["label": "Stack A"])
        elements["stack-b"] = ToneSpecElement(type: "Badge", props: ["label": "Stack B", "tone": "ai"])
        add("c-stack", "Stack", props: ["direction": "horizontal", "gap": "sm"], children: ["stack-a", "stack-b"])
        add("c-text", "Text", props: ["content": "Typography body", "variant": "heading"])
        add("c-label", "Label", props: ["text": "Project Name", "required": true])
        add("c-separator", "Separator", props: ["label": "Section"])
        elements["coll-body"] = ToneSpecElement(type: "Text", props: ["content": "Hidden detail"])
        add("c-collapsible", "Collapsible", props: ["trigger": "Advanced", "defaultOpen": true], children: ["coll-body"])

        // Group 2: Feedback (10)
        add("c-alert", "Alert", props: ["tone": "warning", "title": "Warning", "message": "Check quota", "dismissible": true])
        add("c-callout", "Callout", props: ["tone": "ai", "title": "Rationale", "message": "Chosen for low latency", "cite": "Bench v2"])
        add("c-banner", "Banner", props: ["tone": "info", "title": "Maintenance", "message": "Scheduled Sunday 02:00 UTC"])
        add("c-badge", "Badge", props: ["label": "Verified", "tone": "success", "icon": "shield"])
        add("c-progress", "Progress", props: ["value": 68, "max": 100, "label": "Uploading", "showValue": true])
        add("c-meter", "Meter", props: ["value": 76, "label": "Disk", "tone": "usage", "segments": 10, "showValue": true])
        add("c-skeleton", "Skeleton", props: ["variant": "text", "lines": 2])
        add("c-kbd", "Kbd", props: ["keys": "⌘K"])
        add("c-avatar", "Avatar", props: ["name": "Ada Lovelace", "status": "online", "shape": "squircle"])
        add("c-status", "StatusView", props: ["status": "empty", "title": "No Alerts", "description": "All checks passed", "actionLabel": "Refresh"])

        // Group 3: Input (9)
        elements["form-input"] = ToneSpecElement(type: "Input", props: ["label": "Domain", "value": ["$bindState": "/domain"], "placeholder": "app.tone.dev"])
        add("c-form", "Form", props: ["title": "Settings", "submitLabel": "Save", "resetLabel": "Reset"], children: ["form-input"])
        add("c-button", "Button", props: ["label": "Deploy", "variant": "primary"])
        add("c-input", "Input", props: ["label": "API Key", "value": ["$bindState": "/apiKey"], "clearable": true])
        add("c-textarea", "Textarea", props: ["label": "Notes", "value": ["$bindState": "/notes"], "showCount": true, "maxLength": 200])
        add("c-switch", "Switch", props: ["label": "Canary", "checked": ["$bindState": "/canary"]])
        add("c-checkbox", "Checkbox", props: ["label": "Accept policy", "checked": ["$bindState": "/accepted"]])
        add("c-slider", "Slider", props: ["label": "Traffic %", "value": ["$bindState": "/traffic"], "min": 0, "max": 100, "showValue": true])
        add("c-color-picker", "ColorPicker", props: ["label": "Brand Accent", "value": "#F76B15", "defaultFormat": "hex"])
        add("c-select", "Select", props: [
            "label": "Region",
            "value": ["$bindState": "/region"],
            "options": [["value": "us", "label": "US East"], ["value": "eu", "label": "EU West"]],
        ])
        add("c-segmented", "SegmentedControl", props: [
            "value": ["$bindState": "/mode"],
            "options": [["value": "preview", "label": "Preview"], ["value": "code", "label": "Code"]],
        ])

        // Group 4: Navigation (3)
        elements["tab-panel-a"] = ToneSpecElement(type: "Text", props: ["content": "Overview Slot Content"], slot: "overview")
        elements["tab-panel-b"] = ToneSpecElement(type: "Text", props: ["content": "Logs Slot Content"], slot: "logs")
        add("c-tabs", "Tabs", props: [
            "value": ["$bindState": "/tab"],
            "items": [
                ["value": "overview", "label": "Overview", "badge": 2],
                ["value": "logs", "label": "Logs"],
            ],
        ], children: ["tab-panel-a", "tab-panel-b"])
        add("c-accordion", "Accordion", props: [
            "type": "single",
            "defaultValue": ["faq1"],
            "items": [["id": "faq1", "title": "What is Tone?", "content": "Pure-static design system."]],
        ])
        add("c-breadcrumb", "Breadcrumb", props: [
            "items": [["label": "Home", "href": "/"], ["label": "Deployments", "href": "/deployments"], ["label": "v1.1"]],
        ])

        // Group 5: Data (6)
        add("c-kpi", "KpiCard", props: ["label": "MRR", "value": "$48.2K", "delta": "+14.2%", "trend": "up", "sparkline": [12, 18, 16, 22, 29]])
        add("c-table", "DataTable", props: [
            "title": "Services",
            "columns": [["key": "name", "label": "Service"], ["key": "latency", "label": "P95", "align": "right"]],
            "rows": [["name": "edge-gw", "latency": 18], ["name": "auth", "latency": 32]],
        ])
        add("c-vgrid", "VirtualDataGrid", props: [
            "title": "Events",
            "height": 160,
            "columns": [["key": "id", "label": "ID"], ["key": "msg", "label": "Message"]],
            "rows": .array((0..<30).map { ["id": .number(Double($0)), "msg": .string("Event #\($0)")] }),
        ])
        add("c-code", "CodeBlock", props: ["language": "swift", "filename": "Demo.swift", "code": "let x = 42\nprint(x)"])
        add("c-markdown", "Markdown", props: ["content": "# Heading\n- Item **one**\n> Quoted note\n```\ncode\n```"])
        add("c-timeline", "Timeline", props: [
            "items": [
                ["title": "Build started", "timestamp": "10:00", "tone": "info"],
                ["title": "Published", "timestamp": "10:02", "tone": "success"],
            ],
        ])

        // Group 6: Charts (11)
        let sampleSeries: JSONValue = [
            ["label": "Mon", "value": 120, "line": 42],
            ["label": "Tue", "value": 180, "line": 58],
            ["label": "Wed", "value": 150, "line": 51],
        ]
        elements["inner-bar"] = ToneSpecElement(type: "BarChart", props: ["data": sampleSeries])
        add("c-chartcard", "ChartCard", props: ["title": "Requests", "metric": "450", "badge": "24h"], children: ["inner-bar"])
        add("c-bar", "BarChart", props: ["title": "Daily Volume", "data": sampleSeries])
        add("c-line", "LineAreaChart", props: ["title": "Trend", "data": sampleSeries, "area": true])
        add("c-donut", "DonutChart", props: ["centerLabel": "Share", "data": [["label": "iOS", "value": 60], ["label": "macOS", "value": 40]]])
        add("c-sparkline", "Sparkline", props: ["label": "CPU", "data": [10, 22, 19, 31, 28]])
        add("c-breakdown", "BreakdownBar", props: ["title": "Storage", "data": [["label": "Models", "value": 70], ["label": "Logs", "value": 30]]])
        add("c-combo", "ComboChart", props: ["title": "Volume vs Rate", "data": sampleSeries])
        add("c-heatgrid", "HeatmapGrid", props: ["title": "Activity", "columns": 7, "data": [0, 1, 3, 2, 5, 4, 1, 2, 0, 4, 3, 2, 1, 5]])
        add("c-matrix", "MatrixHeatmap", props: [
            "title": "Latency Matrix",
            "rows": ["US", "EU"],
            "columns": ["P50", "P95"],
            "matrix": [[12, 42], [18, 55]],
        ])
        add("c-funnel", "FunnelChart", props: ["title": "Onboarding", "data": [["label": "Visit", "value": 1000], ["label": "Signup", "value": 420], ["label": "Active", "value": 190]]])
        add("c-gauge", "RadialGauge", props: ["label": "SLA", "value": 99.4, "max": 100, "tone": "success"])

        // Group 7: Overlay (4)
        elements["dlg-body"] = ToneSpecElement(type: "Text", props: ["content": "Dialog body"])
        add("c-dialog", "Dialog", props: ["title": "Inspect", "open": true], children: ["dlg-body"])
        add("c-sheet", "Sheet", props: ["title": "Inspector", "open": true], children: ["dlg-body"])
        add("c-drawer", "Drawer", props: ["title": "Filters", "side": "right", "open": true], children: ["dlg-body"])
        add("c-confirm", "ConfirmDialog", props: ["title": "Delete?", "description": "Cannot be undone", "tone": "destructive", "open": true])

        // Group 8: AI (9)
        add("c-reasoning", "ReasoningPanel", props: ["title": "Chain of Thought", "duration": "1.2s", "defaultOpen": true, "steps": ["Inspect schema", "Generate spec"]])
        add("c-sources", "SourcesBar", props: ["sources": [["title": "Tone UI Spec", "url": "https://tonenote.chendahuang.com"]]])
        add("c-diff", "DiffViewer", props: ["filename": "App.swift", "diff": " let a = 1\n-let b = 2\n+let b = 3"])
        add("c-tooltrace", "ToolTrace", props: ["items": [["name": "searchDocs", "status": "completed", "durationMs": 84, "summary": "Found 3 docs"]]])
        add("c-toolcall", "ToolCallCard", props: ["name": "runBuild", "status": "completed", "durationMs": 420, "input": ["target": "ToneGenUI"], "output": "OK"])
        add("c-plan", "AgentPlanCard", props: ["title": "Release Plan", "steps": [["title": "Build", "status": "completed"], ["title": "Test", "status": "running"]]])
        add("c-tokenmeter", "TokenMeter", props: ["promptTokens": 12400, "completionTokens": 3200, "cachedTokens": 8000, "limit": 128000])
        add("c-approval", "ApprovalCard", props: ["title": "Drop staging table", "actionName": "deleteResource", "risk": "destructive", "description": "Requires approval"])
        add("c-context", "ContextTray", props: ["items": [["id": "f1", "label": "Package.swift", "kind": "file", "tokens": 310]]])

        // Verify we covered all 58 distinct component types!
        let renderedTypes = Set(elements.values.map(\.type))
        XCTAssertEqual(renderedTypes.count, 59, "Expected all 59 standard component types to be instantiated")
        XCTAssertEqual(renderedTypes, Set(ToneCatalog.standard.allComponentNames))

        elements["root-stack"] = ToneSpecElement(type: "Stack", props: ["direction": "vertical", "gap": "md"], children: allChildIds)

        let spec = ToneSpec(
            root: "root-stack",
            elements: elements,
            state: [
                "domain": "tonenote.chendahuang.com",
                "apiKey": "tk_live_123",
                "notes": "Ship v1.1",
                "canary": true,
                "accepted": true,
                "traffic": 25,
                "region": "us",
                "mode": "preview",
                "tab": "overview",
            ]
        )

        let runtime = ToneRendererRuntime(spec: spec)
        XCTAssertTrue(runtime.violations.isEmpty, "Unexpected validation violations: \(runtime.violations)")

        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: runtime), width: 460, height: 2400)
    }

    // MARK: - 2. Custom Component Override, $repeat & Guardrail Fallback Views

    func testCustomComponentOverrideAndRepeatView() {
        let spec = ToneSpec(
            root: "list",
            elements: [
                "list": ToneSpecElement(type: "Stack", children: ["row"]),
                "row": ToneSpecElement(
                    type: "CustomRow",
                    props: ["title": ["$item": "/name"], "idx": ["$index": true]],
                    repeatSpec: RepeatSpec(statePath: "/items", key: "id")
                ),
            ],
            state: [
                "items": [
                    ["id": "1", "name": "Alpha"],
                    ["id": "2", "name": "Beta"],
                ],
            ]
        )

        let extended = ToneCatalog.standard.extend(addComponents: [
            ToneComponentDefinition(name: "CustomRow", category: .data, description: "Row", whenToUse: "Test"),
        ])
        let runtime = ToneRendererRuntime(spec: spec, catalog: extended)

        var renderedTitles: [String] = []
        var registry = ToneComponentRegistry()
        registry.register("CustomRow") { ctx in
            if let t = ctx.string("title") {
                renderedTitles.append(t)
            }
            return AnyView(Text(ctx.string("title") ?? ""))
        }

        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: runtime, customComponents: registry))
        XCTAssertEqual(renderedTitles, ["Alpha", "Beta"])
    }

    func testStreamingSilentSkipAndCycleProtectionInSwiftUI() {
        // Streaming with missing child does not crash
        let streamingRuntime = ToneRendererRuntime(
            spec: ToneSpec(
                root: "root",
                elements: ["root": ToneSpecElement(type: "Stack", children: ["not-arrived-yet"])]
            ),
            isStreaming: true
        )
        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: streamingRuntime))

        // Cyclic graph renders fallback safely without infinite recursion
        let cyclicRuntime = ToneRendererRuntime(
            spec: ToneSpec(
                root: "a",
                elements: [
                    "a": ToneSpecElement(type: "Stack", children: ["b"]),
                    "b": ToneSpecElement(type: "Stack", children: ["a"]),
                ]
            )
        )
        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: cyclicRuntime))
    }

    func testDesignTokensAndOverlayGlassTiers() {
        XCTAssertEqual(ToneDesignTokens.Radius.concentricRadius(outer: 16, padding: 6), 10)
        XCTAssertEqual(ToneDesignTokens.Radius.concentricRadius(outer: 4, padding: 6), 2)
        XCTAssertEqual(ToneDesignTokens.Colors.chartSeries.count, 8)
        XCTAssertEqual(ToneOverlayGlassTier.allCases.count, 3)

        let overlayView = Text("Glass Pill")
            .padding(8)
            .toneOverlayGlass(tier: .pill, in: Capsule())
        verifyViewBuildsAndLaysOut(overlayView, width: 200, height: 60)
    }

    func testTabsDeclarativeSlotRoutingRendersOnlyActivePanel() {
        let spec = ToneSpec(
            root: "tabs",
            elements: [
                "tabs": ToneSpecElement(
                    type: "Tabs",
                    props: [
                        "value": ["$bindState": "/activeTab"],
                        "items": [
                            ["value": "overview", "label": "Overview"],
                            ["value": "logs", "label": "Logs"],
                        ],
                    ],
                    children: ["panel-overview", "panel-logs"]
                ),
                "panel-overview": ToneSpecElement(type: "ProbePanel", props: ["name": "overview"], slot: "overview"),
                "panel-logs": ToneSpecElement(type: "ProbePanel", props: ["name": "logs"], slot: "logs"),
            ],
            state: ["activeTab": "overview"]
        )

        let catalog = ToneCatalog.standard.extend(addComponents: [
            ToneComponentDefinition(name: "ProbePanel", category: .layout, description: "Probe", whenToUse: "Test"),
        ])
        let runtime = ToneRendererRuntime(spec: spec, catalog: catalog)

        var renderedPanels: [String] = []
        var registry = ToneComponentRegistry()
        registry.register("ProbePanel") { ctx in
            if let name = ctx.string("name") {
                renderedPanels.append(name)
            }
            return AnyView(Text(ctx.string("name") ?? ""))
        }

        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: runtime, customComponents: registry))
        XCTAssertEqual(renderedPanels, ["overview"])

        renderedPanels.removeAll()
        runtime.setState(at: "/activeTab", value: .string("logs"))
        verifyViewBuildsAndLaysOut(ToneSpecView(runtime: runtime, customComponents: registry))
        XCTAssertEqual(renderedPanels, ["logs"])
    }

    func testSkeletonShimmerVariantsLayoutInLightDarkAndRTL() {
        let spec = ToneSpec(
            root: "skel-root",
            elements: [
                "skel-root": ToneSpecElement(
                    type: "Stack",
                    props: ["direction": "vertical", "gap": "sm"],
                    children: ["s-default", "s-default-full", "s-text", "s-circle", "s-pill"]
                ),
                "s-default": ToneSpecElement(type: "Skeleton", props: ["variant": "default"]),
                "s-default-full": ToneSpecElement(type: "Skeleton", props: ["variant": "default", "rounded": "full"]),
                "s-text": ToneSpecElement(type: "Skeleton", props: ["variant": "text", "lines": 6]),
                "s-circle": ToneSpecElement(type: "Skeleton", props: ["variant": "circle"]),
                "s-pill": ToneSpecElement(type: "Skeleton", props: ["variant": "pill"]),
            ]
        )
        let runtime = ToneRendererRuntime(spec: spec)
        XCTAssertTrue(runtime.violations.isEmpty)

        verifyViewBuildsAndLaysOut(
            ToneSpecView(runtime: runtime)
                .environment(\.colorScheme, .light)
                .environment(\.layoutDirection, .leftToRight),
            width: 360,
            height: 480
        )
        verifyViewBuildsAndLaysOut(
            ToneSpecView(runtime: runtime)
                .environment(\.colorScheme, .dark)
                .environment(\.layoutDirection, .rightToLeft),
            width: 360,
            height: 480
        )
    }
}
