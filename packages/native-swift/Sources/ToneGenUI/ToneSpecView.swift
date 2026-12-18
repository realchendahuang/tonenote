import SwiftUI
import ToneGenUICore

// MARK: - Render Budget Tracker (MAX_RENDER_NODES = 500)

@MainActor
final class ToneRenderBudget {
    private var ordinalByPath: [String: Int] = [:]
    let limit: Int

    init(limit: Int = ToneSecurityLimits.maxRenderNodes) {
        self.limit = limit
    }

    /// Idempotent per render-tree path: repeated SwiftUI `body` evaluations for the same node
    /// reuse its assigned ordinal instead of exhausting the budget on redraws.
    func allow(path: String) -> Bool {
        if let existing = ordinalByPath[path] {
            return existing <= limit
        }
        let next = ordinalByPath.count + 1
        ordinalByPath[path] = next
        return next <= limit
    }
}

// MARK: - Component Render Context & Custom Override Registry

/// Context provided to every built-in and custom SwiftUI component renderer inside `ToneSpecView`.
@MainActor
public struct ToneComponentRenderContext {
    public let elementKey: String
    public let element: ToneSpecElement
    public let props: [String: JSONValue]
    public let bindPaths: [String: String]
    public let runtime: ToneRendererRuntime
    public let evalContext: ToneEvalContext
    public let fieldError: String?

    private let childRenderer: @MainActor (String) -> AnyView
    private let childrenIds: [String]

    init(
        elementKey: String,
        element: ToneSpecElement,
        props: [String: JSONValue],
        bindPaths: [String: String],
        runtime: ToneRendererRuntime,
        evalContext: ToneEvalContext,
        fieldError: String?,
        childrenIds: [String],
        childRenderer: @escaping @MainActor (String) -> AnyView
    ) {
        self.elementKey = elementKey
        self.element = element
        self.props = props
        self.bindPaths = bindPaths
        self.runtime = runtime
        self.evalContext = evalContext
        self.fieldError = fieldError
        self.childrenIds = childrenIds
        self.childRenderer = childRenderer
    }

    // MARK: - Typed Prop Accessors

    public func string(_ key: String) -> String? {
        guard let val = props[key], !val.isNull else { return nil }
        return val.stringValue ?? val.displayString
    }

    public func bool(_ key: String) -> Bool? {
        props[key]?.boolValue
    }

    public func double(_ key: String) -> Double? {
        props[key]?.doubleValue
    }

    public func int(_ key: String) -> Int? {
        props[key]?.intValue
    }

    public func array(_ key: String) -> [JSONValue]? {
        props[key]?.arrayValue
    }

    public func object(_ key: String) -> [String: JSONValue]? {
        props[key]?.objectValue
    }

    public func isBound(_ prop: String) -> Bool {
        bindPaths[prop] != nil
    }

    public func setBound(_ prop: String, to value: JSONValue) {
        if let path = bindPaths[prop] {
            runtime.setState(at: path, value: value)
        }
    }

    public func emit(_ eventName: String, payload: [String: JSONValue]? = nil) {
        let ctxSnapshot = evalContext
        Task { @MainActor in
            _ = await runtime.emit(
                eventName: eventName,
                for: elementKey,
                payload: payload,
                repeatContext: ctxSnapshot
            )
        }
    }

    // MARK: - Child Rendering & Slot Routing (for Tabs, Card, Stack, Form, Overlay)

    public var childIDs: [String] { childrenIds }

    public func renderChild(_ id: String) -> AnyView {
        childRenderer(id)
    }

    public func renderChildren() -> [AnyView] {
        childrenIds.map { childRenderer($0) }
    }

    /// Renders child elements whose `element.slot` matches `slotName` (used for `Tabs` declarative panel routing).
    public func renderChildren(forSlot slotName: String) -> [AnyView] {
        childrenIds.compactMap { id in
            guard let child = runtime.spec.elements[id], child.slot == slotName else {
                return nil
            }
            return childRenderer(id)
        }
    }

    /// Renders child elements that have no `slot` or `slot == "default"`.
    public func renderDefaultSlotChildren() -> [AnyView] {
        childrenIds.compactMap { id in
            guard let child = runtime.spec.elements[id] else {
                // During streaming, keep childRenderer call so silent skip applies cleanly.
                return childRenderer(id)
            }
            if child.slot == nil || child.slot == "default" {
                return childRenderer(id)
            }
            return nil
        }
    }

    public func hasSlottedChildren() -> Bool {
        childrenIds.contains { id in
            if let slot = runtime.spec.elements[id]?.slot, !slot.isEmpty, slot != "default" {
                return true
            }
            return false
        }
    }
}

public typealias ToneCustomComponentBuilder = @MainActor (ToneComponentRenderContext) -> AnyView

/// Registry allowing host apps to override any of the 59 built-in components or add custom catalog renderers.
@MainActor
public struct ToneComponentRegistry {
    private var overrides: [String: ToneCustomComponentBuilder]

    public init(overrides: [String: ToneCustomComponentBuilder] = [:]) {
        self.overrides = overrides
    }

    public mutating func register(_ type: String, builder: @escaping ToneCustomComponentBuilder) {
        overrides[type] = builder
    }

    public func builder(for type: String) -> ToneCustomComponentBuilder? {
        overrides[type]
    }
}

// MARK: - Top-Level ToneSpecView

/// Recursive SwiftUI GenUI renderer backed by `ToneRendererRuntime` and the 59-component Tone catalog.
public struct ToneSpecView: View {
    public let runtime: ToneRendererRuntime
    public let customComponents: ToneComponentRegistry

    public init(
        runtime: ToneRendererRuntime,
        customComponents: ToneComponentRegistry = ToneComponentRegistry()
    ) {
        self.runtime = runtime
        self.customComponents = customComponents
    }

    public var body: some View {
        let budget = ToneRenderBudget()
        if runtime.spec.root.isEmpty {
            if runtime.isStreaming {
                EmptyView()
            } else {
                ToneFallbackNoticeView(
                    title: "Empty Spec",
                    message: "No root element specified in ToneSpec."
                )
            }
        } else {
            ToneElementNodeView(
                elementKey: runtime.spec.root,
                nodePath: runtime.spec.root,
                runtime: runtime,
                customComponents: customComponents,
                evalContext: runtime.rootEvalContext,
                ancestors: [],
                depth: 0,
                budget: budget,
                skipRepeat: false
            )
        }
    }
}

/// Renders mixed Markdown prose + `ToneSpec` UI segments produced by `ToneStreamParser`.
public struct ToneStreamSegmentsView: View {
    public let runtime: ToneRendererRuntime
    public let customComponents: ToneComponentRegistry

    public init(
        runtime: ToneRendererRuntime,
        customComponents: ToneComponentRegistry = ToneComponentRegistry()
    ) {
        self.runtime = runtime
        self.customComponents = customComponents
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: ToneDesignTokens.Spacing.space3) {
            ForEach(Array(runtime.streamSegments.enumerated()), id: \.offset) { _, segment in
                switch segment {
                case .markdown(let text):
                    ToneMarkdownContentView(markdown: text)
                case .uiSpec(let segSpec):
                    ToneSegmentSpecView(
                        spec: segSpec,
                        parentRuntime: runtime,
                        customComponents: customComponents
                    )
                }
            }
        }
    }
}

// MARK: - Per-Segment Spec Host (Isolates Multi-Fence Stream Specs)

private struct ToneSegmentSpecView: View {
    let spec: ToneSpec
    let parentRuntime: ToneRendererRuntime
    let customComponents: ToneComponentRegistry

    var body: some View {
        let segRuntime = ToneRendererRuntime(
            spec: spec,
            externalState: parentRuntime.state,
            catalog: parentRuntime.catalog,
            isStreaming: parentRuntime.isStreaming,
            actionHandlers: parentRuntime.actionHandlers,
            customFunctions: parentRuntime.customFunctions,
            onApprovalRequired: parentRuntime.onApprovalRequired,
            onStateChange: parentRuntime.onStateChange,
            onTelemetry: parentRuntime.onTelemetry
        )
        segRuntime.allowDestructiveWithoutApproval = parentRuntime.allowDestructiveWithoutApproval
        return ToneSpecView(runtime: segRuntime, customComponents: customComponents)
    }
}

// MARK: - Recursive Node View (Streaming Tolerance, Cycle/Depth/Budget Guards, $repeat, Error Fallback)

struct ToneElementNodeView: View {
    let elementKey: String
    let nodePath: String
    let runtime: ToneRendererRuntime
    let customComponents: ToneComponentRegistry
    let evalContext: ToneEvalContext
    let ancestors: Set<String>
    let depth: Int
    let budget: ToneRenderBudget
    let skipRepeat: Bool

    var body: some View {
        // 1. Cycle protection
        if ancestors.contains(elementKey) {
            ToneFallbackNoticeView(
                title: "Cycle Blocked",
                message: "Detected cyclic reference to element \"\(elementKey)\"."
            )
        }
        // 2. Depth protection (MAX_SPEC_DEPTH = 32)
        else if depth > ToneSecurityLimits.maxSpecDepth {
            ToneFallbackNoticeView(
                title: "Depth Limit Reached",
                message: "Element \"\(elementKey)\" exceeded max nesting depth (\(ToneSecurityLimits.maxSpecDepth))."
            )
        }
        // 3. Render budget protection (MAX_RENDER_NODES = 500, idempotent per tree path)
        else if !budget.allow(path: nodePath) {
            ToneFallbackNoticeView(
                title: "Render Budget Reached",
                message: "Stopped rendering after \(ToneSecurityLimits.maxRenderNodes) nodes."
            )
        }
        // 4. Streaming tolerance: silently skip unarrived children while streaming
        else if let element = runtime.spec.elements[elementKey] {
            if !skipRepeat, let repeatSpec = element.repeatSpec {
                repeatBody(element: element, repeatSpec: repeatSpec)
            } else if !evaluateVisibility(element.visible, context: evalContext) {
                EmptyView()
            } else {
                renderResolvedElement(element)
            }
        } else if runtime.isStreaming {
            EmptyView()
        } else {
            ToneFallbackNoticeView(
                title: "Missing Element",
                message: "Element \"\(elementKey)\" was not found in spec."
            )
        }
    }

    @ViewBuilder
    private func repeatBody(element: ToneSpecElement, repeatSpec: RepeatSpec) -> some View {
        if let expansions = try? expandRepeat(spec: repeatSpec, baseKey: elementKey, context: evalContext) {
            ForEach(expansions, id: \.key) { item in
                ToneElementNodeView(
                    elementKey: elementKey,
                    nodePath: "\(nodePath)[\(item.key)]",
                    runtime: runtime,
                    customComponents: customComponents,
                    evalContext: item.frozenContext,
                    ancestors: ancestors,
                    depth: depth,
                    budget: budget,
                    skipRepeat: true
                )
            }
        } else {
            ToneFallbackNoticeView(
                title: "Repeat Error",
                message: "Invalid repeat statePath \"\(repeatSpec.statePath)\" on \"\(elementKey)\"."
            )
        }
    }

    @ViewBuilder
    private func renderResolvedElement(_ element: ToneSpecElement) -> some View {
        if !runtime.catalog.hasComponent(element.type) && customComponents.builder(for: element.type) == nil {
            ToneFallbackNoticeView(
                title: "Unknown Component",
                message: "\"\(element.type)\" is not registered in the active Tone catalog."
            )
        } else if let rawViolation = ToneSecurityPolicy.findForbiddenPropViolation(.object(element.props)) {
            ToneFallbackNoticeView(title: "Blocked Prop", message: rawViolation)
        } else {
            switch resolvePropsSafely(element.props) {
            case .failure(let err):
                ToneFallbackNoticeView(
                    title: "Expression Error",
                    message: "[\(elementKey)] \(err.localizedDescription)"
                )
            case .success(let (resolvedProps, bindPaths)):
                if let resolvedViolation = ToneSecurityPolicy.findForbiddenPropViolation(.object(resolvedProps)) {
                    ToneFallbackNoticeView(title: "Unsafe Value Blocked", message: resolvedViolation)
                } else {
                    let nextAncestors = ancestors.union([elementKey])
                    let ctx = ToneComponentRenderContext(
                        elementKey: elementKey,
                        element: element,
                        props: resolvedProps,
                        bindPaths: bindPaths,
                        runtime: runtime,
                        evalContext: evalContext,
                        fieldError: runtime.fieldErrors[elementKey],
                        childrenIds: element.children ?? [],
                        childRenderer: { childId in
                            AnyView(
                                ToneElementNodeView(
                                    elementKey: childId,
                                    nodePath: "\(nodePath)/\(childId)",
                                    runtime: runtime,
                                    customComponents: customComponents,
                                    evalContext: evalContext,
                                    ancestors: nextAncestors,
                                    depth: depth + 1,
                                    budget: budget,
                                    skipRepeat: false
                                )
                            )
                        }
                    )
                    dispatchComponent(type: element.type, ctx: ctx)
                }
            }
        }
    }

    private func resolvePropsSafely(
        _ rawProps: [String: JSONValue]
    ) -> Result<([String: JSONValue], [String: String]), Error> {
        do {
            return .success(try resolveElementProps(rawProps, context: evalContext))
        } catch {
            runtime.reportRenderError(elementKey: elementKey, message: error.localizedDescription)
            return .failure(error)
        }
    }

    @ViewBuilder
    private func dispatchComponent(type: String, ctx: ToneComponentRenderContext) -> some View {
        if let customBuilder = customComponents.builder(for: type) {
            customBuilder(ctx)
        } else {
            switch type {
            // ── 1. Layout (6) ──────────────────────────────────────────────
            case "Card": ToneCardView(ctx: ctx)
            case "Stack": ToneStackView(ctx: ctx)
            case "Text": ToneTextView(ctx: ctx)
            case "Label": ToneLabelView(ctx: ctx)
            case "Separator": ToneSeparatorView(ctx: ctx)
            case "Collapsible": ToneCollapsibleView(ctx: ctx)

            // ── 2. Feedback (10) ───────────────────────────────────────────
            case "Alert": ToneAlertView(ctx: ctx)
            case "Callout": ToneCalloutView(ctx: ctx)
            case "Banner": ToneBannerView(ctx: ctx)
            case "Badge": ToneBadgeView(ctx: ctx)
            case "Progress": ToneProgressView(ctx: ctx)
            case "Meter": ToneMeterView(ctx: ctx)
            case "Skeleton": ToneSkeletonView(ctx: ctx)
            case "Kbd": ToneKbdView(ctx: ctx)
            case "Avatar": ToneAvatarView(ctx: ctx)
            case "StatusView": ToneStatusView(ctx: ctx)

            // ── 3. Input (10) ──────────────────────────────────────────────
            case "Form": ToneFormView(ctx: ctx)
            case "Button": ToneButtonView(ctx: ctx)
            case "Input": ToneInputView(ctx: ctx)
            case "Textarea": ToneTextareaView(ctx: ctx)
            case "Switch": ToneSwitchView(ctx: ctx)
            case "Checkbox": ToneCheckboxView(ctx: ctx)
            case "Slider": ToneSliderView(ctx: ctx)
            case "ColorPicker": ToneColorPickerView(ctx: ctx)
            case "Select": ToneSelectView(ctx: ctx)
            case "SegmentedControl": ToneSegmentedControlView(ctx: ctx)

            // ── 4. Navigation (3) ──────────────────────────────────────────
            case "Tabs": ToneTabsView(ctx: ctx)
            case "Accordion": ToneAccordionView(ctx: ctx)
            case "Breadcrumb": ToneBreadcrumbView(ctx: ctx)

            // ── 5. Data (6) ────────────────────────────────────────────────
            case "KpiCard": ToneKpiCardView(ctx: ctx)
            case "DataTable": ToneDataTableView(ctx: ctx)
            case "VirtualDataGrid": ToneVirtualDataGridView(ctx: ctx)
            case "CodeBlock": ToneCodeBlockView(ctx: ctx)
            case "Markdown": ToneMarkdownView(ctx: ctx)
            case "Timeline": ToneTimelineView(ctx: ctx)

            // ── 6. Charts (11) ─────────────────────────────────────────────
            case "ChartCard": ToneChartCardView(ctx: ctx)
            case "BarChart": ToneBarChartView(ctx: ctx)
            case "LineAreaChart": ToneLineAreaChartView(ctx: ctx)
            case "DonutChart": ToneDonutChartView(ctx: ctx)
            case "Sparkline": ToneSparklineView(ctx: ctx)
            case "BreakdownBar": ToneBreakdownBarView(ctx: ctx)
            case "ComboChart": ToneComboChartView(ctx: ctx)
            case "HeatmapGrid": ToneHeatmapGridView(ctx: ctx)
            case "MatrixHeatmap": ToneMatrixHeatmapView(ctx: ctx)
            case "FunnelChart": ToneFunnelChartView(ctx: ctx)
            case "RadialGauge": ToneRadialGaugeView(ctx: ctx)

            // ── 7. Overlay (4) ─────────────────────────────────────────────
            case "Dialog": ToneDialogView(ctx: ctx)
            case "Sheet": ToneSheetView(ctx: ctx)
            case "Drawer": ToneDrawerView(ctx: ctx)
            case "ConfirmDialog": ToneConfirmDialogView(ctx: ctx)

            // ── 8. AI (9) ──────────────────────────────────────────────────
            case "ReasoningPanel": ToneReasoningPanelView(ctx: ctx)
            case "SourcesBar": ToneSourcesBarView(ctx: ctx)
            case "DiffViewer": ToneDiffViewerView(ctx: ctx)
            case "ToolTrace": ToneToolTraceView(ctx: ctx)
            case "ToolCallCard": ToneToolCallCardView(ctx: ctx)
            case "AgentPlanCard": ToneAgentPlanCardView(ctx: ctx)
            case "TokenMeter": ToneTokenMeterView(ctx: ctx)
            case "ApprovalCard": ToneApprovalCardView(ctx: ctx)
            case "ContextTray": ToneContextTrayView(ctx: ctx)

            default:
                ToneFallbackNoticeView(
                    title: "Unsupported Component",
                    message: "No SwiftUI view registered for \"\(type)\"."
                )
            }
        }
    }
}

// MARK: - Node Error / Guardrail Fallback View

struct ToneFallbackNoticeView: View {
    let title: String
    let message: String

    var body: some View {
        HStack(alignment: .top, spacing: ToneDesignTokens.Spacing.space2) {
            Image(systemName: "exclamationmark.triangle")
                .font(.system(size: 13, weight: .medium))
                .foregroundStyle(ToneDesignTokens.Colors.warningInk)
                .padding(.top, 2)
            VStack(alignment: .leading, spacing: 2) {
                Text(title)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeSm, weight: .semibold))
                    .foregroundStyle(ToneDesignTokens.Colors.ink)
                Text(message)
                    .font(ToneDesignTokens.Typography.sans(ToneDesignTokens.Typography.sizeXs))
                    .foregroundStyle(ToneDesignTokens.Colors.inkMuted)
            }
            Spacer(minLength: 0)
        }
        .padding(ToneDesignTokens.Spacing.space3)
        .background(
            ToneDesignTokens.Colors.warningSoft,
            in: RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: ToneDesignTokens.Radius.md, style: .continuous)
                .strokeBorder(ToneDesignTokens.Colors.warningBorder, lineWidth: 1)
        )
    }
}
