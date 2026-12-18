import Foundation
import Observation
#if canImport(Combine)
import Combine
#endif

// MARK: - Catalog Types (59 Standard Tone GenUI Components across 8 Categories)

public enum ToneComponentCategory: String, CaseIterable, Sendable, Codable, Hashable {
    case layout
    case feedback
    case input
    case navigation
    case data
    case charts
    case overlay
    case ai
}

public enum ToneActionRisk: String, CaseIterable, Sendable, Codable, Hashable {
    case read
    case write
    case destructive
}

public struct ToneComponentDefinition: Sendable, Equatable, Hashable {
    public let name: String
    public let category: ToneComponentCategory
    public let description: String
    public let whenToUse: String
    public let avoidWhen: String?
    public let slots: [String]
    public let events: [String]
    public let bindableProps: [String]

    public init(
        name: String,
        category: ToneComponentCategory,
        description: String,
        whenToUse: String,
        avoidWhen: String? = nil,
        slots: [String] = [],
        events: [String] = [],
        bindableProps: [String] = []
    ) {
        self.name = name
        self.category = category
        self.description = description
        self.whenToUse = whenToUse
        self.avoidWhen = avoidWhen
        self.slots = slots
        self.events = events
        self.bindableProps = bindableProps
    }
}

public struct ToneActionDefinition: Sendable, Equatable, Hashable {
    public let name: String
    public let description: String
    public let risk: ToneActionRisk
    public let whenToUse: String?

    public init(
        name: String,
        description: String,
        risk: ToneActionRisk = .write,
        whenToUse: String? = nil
    ) {
        self.name = name
        self.description = description
        self.risk = risk
        self.whenToUse = whenToUse
    }
}

/// Extensible Generative UI catalog declaring allowed components, actions, and custom pure functions.
public struct ToneCatalog: Sendable {
    public let name: String
    public let version: String
    public let description: String
    public let components: [String: ToneComponentDefinition]
    public let actions: [String: ToneActionDefinition]
    public let customFunctions: [String: TonePureFunction]

    public init(
        name: String,
        version: String = "1.2.1",
        description: String = "Tone UI (TN-BRAND-111) Generative UI Catalog",
        components: [String: ToneComponentDefinition],
        actions: [String: ToneActionDefinition],
        customFunctions: [String: TonePureFunction] = [:]
    ) {
        self.name = name
        self.version = version
        self.description = description
        self.components = components
        self.actions = actions
        self.customFunctions = customFunctions
    }

    public func hasComponent(_ name: String) -> Bool {
        components[name] != nil
    }

    public func hasAction(_ name: String) -> Bool {
        actions[name] != nil
    }

    public func actionRisk(for name: String) -> ToneActionRisk? {
        actions[name]?.risk
    }

    public func components(in category: ToneComponentCategory) -> [ToneComponentDefinition] {
        components.values
            .filter { $0.category == category }
            .sorted { $0.name < $1.name }
    }

    public var allComponentNames: [String] {
        components.keys.sorted()
    }

    /// Returns a new extended `ToneCatalog` with component/action/function additions, overrides, or removals.
    public func extend(
        name: String? = nil,
        version: String? = nil,
        addComponents: [ToneComponentDefinition] = [],
        overrideComponents: [ToneComponentDefinition] = [],
        removeComponents: [String] = [],
        addActions: [ToneActionDefinition] = [],
        removeActions: [String] = [],
        addFunctions: [String: TonePureFunction] = [:]
    ) -> ToneCatalog {
        var nextComponents = components
        for removeName in removeComponents {
            nextComponents.removeValue(forKey: removeName)
        }
        for comp in addComponents {
            nextComponents[comp.name] = comp
        }
        for comp in overrideComponents {
            nextComponents[comp.name] = comp
        }

        var nextActions = actions
        for removeAction in removeActions {
            nextActions.removeValue(forKey: removeAction)
        }
        for act in addActions {
            nextActions[act.name] = act
        }

        var nextFunctions = customFunctions
        for (fnName, fnImpl) in addFunctions {
            nextFunctions[fnName] = fnImpl
        }

        return ToneCatalog(
            name: name ?? self.name,
            version: version ?? self.version,
            description: self.description,
            components: nextComponents,
            actions: nextActions,
            customFunctions: nextFunctions
        )
    }

    /// Standard Tone GenUI 2.0 Catalog covering all **59 standard components** across 8 categories.
    public static let standard: ToneCatalog = {
        let defs: [ToneComponentDefinition] = [
            // ── 1. Layout (6) ──────────────────────────────────────────────
            ToneComponentDefinition(
                name: "Card",
                category: .layout,
                description: "Opaque warm-neutral structured container card.",
                whenToUse: "Group cohesive form sections, status summaries, or interactive panels.",
                avoidWhen: "Avoid glass blur on ordinary cards; use Stack for simple spacing.",
                slots: ["default"]
            ),
            ToneComponentDefinition(
                name: "Stack",
                category: .layout,
                description: "Vertical or horizontal layout stack with semantic Tone spacing.",
                whenToUse: "Arrange children vertically or horizontally with consistent gaps.",
                slots: ["default"]
            ),
            ToneComponentDefinition(
                name: "Text",
                category: .layout,
                description: "Read-only semantic typography element styled with Tone text tokens.",
                whenToUse: "Render reactive state text, headings, captions, or monospace values."
            ),
            ToneComponentDefinition(
                name: "Label",
                category: .layout,
                description: "Standalone accessible field label with optional required indicator.",
                whenToUse: "Label standalone input groups or read-only metadata pairs."
            ),
            ToneComponentDefinition(
                name: "Separator",
                category: .layout,
                description: "Hairline horizontal or vertical section divider.",
                whenToUse: "Separate distinct subsections inside a Card or Stack."
            ),
            ToneComponentDefinition(
                name: "Collapsible",
                category: .layout,
                description: "Single expandable progressive-disclosure container.",
                whenToUse: "Hide secondary configuration or diagnostic detail on demand.",
                slots: ["default"],
                events: ["change"],
                bindableProps: ["open"]
            ),

            // ── 2. Feedback (10) ───────────────────────────────────────────
            ToneComponentDefinition(
                name: "Alert",
                category: .feedback,
                description: "Inline semantic feedback alert banner.",
                whenToUse: "Surface validation warnings, errors, confirmations, or AI notes.",
                slots: ["default"],
                events: ["dismiss"]
            ),
            ToneComponentDefinition(
                name: "Callout",
                category: .feedback,
                description: "Editorial notice callout with optional citation and collapse.",
                whenToUse: "Highlight tips, caveats, AI rationale notes, or cited quotes.",
                slots: ["default"],
                events: ["change"],
                bindableProps: ["open"]
            ),
            ToneComponentDefinition(
                name: "Banner",
                category: .feedback,
                description: "Full-width top announcement strip.",
                whenToUse: "Communicate workspace-wide notices or environment status.",
                slots: ["default"],
                events: ["dismiss"]
            ),
            ToneComponentDefinition(
                name: "Badge",
                category: .feedback,
                description: "Chromeless iconic inline status indicator or neutral metadata chip.",
                whenToUse: "Display concise status indicators or neutral metadata labels."
            ),
            ToneComponentDefinition(
                name: "Progress",
                category: .feedback,
                description: "Determinate or indeterminate task progress bar.",
                whenToUse: "Track uploads, builds, or streaming task progress."
            ),
            ToneComponentDefinition(
                name: "Meter",
                category: .feedback,
                description: "Scalar quota and capacity gauge with optional discrete segments and thresholds.",
                whenToUse: "Visualize storage, token quota, or resource utilization."
            ),
            ToneComponentDefinition(
                name: "Skeleton",
                category: .feedback,
                description: "Shimmer placeholder geometry while asynchronous content streams.",
                whenToUse: "Reserve layout bounds prior to data arrival."
            ),
            ToneComponentDefinition(
                name: "Kbd",
                category: .feedback,
                description: "Keyboard shortcut keycap indicator.",
                whenToUse: "Display keyboard shortcuts alongside actions or hints."
            ),
            ToneComponentDefinition(
                name: "Avatar",
                category: .feedback,
                description: "Identity avatar supporting image, deterministic initials, and presence indicator.",
                whenToUse: "Represent users, reviewers, agents, or workspaces."
            ),
            ToneComponentDefinition(
                name: "StatusView",
                category: .feedback,
                description: "Empty, loading, error, or success full-block status placeholder view.",
                whenToUse: "Communicate empty collections, completion states, or recoverable errors.",
                slots: ["default"],
                events: ["action"]
            ),

            // ── 3. Input (9) ───────────────────────────────────────────────
            ToneComponentDefinition(
                name: "Form",
                category: .input,
                description: "Declarative form container enforcing field validation before submission.",
                whenToUse: "Wrap validated inputs and submit button to gate form submission.",
                slots: ["default"],
                events: ["submit", "reset"]
            ),
            ToneComponentDefinition(
                name: "Button",
                category: .input,
                description: "Interactive button with 6 Tone variants and loading state.",
                whenToUse: "Trigger actions, form submission, or state updates.",
                events: ["press"]
            ),
            ToneComponentDefinition(
                name: "Input",
                category: .input,
                description: "Single-line text input with two-way state binding and validation error display.",
                whenToUse: "Collect names, emails, URLs, numbers, or search queries.",
                events: ["change", "clear"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "Textarea",
                category: .input,
                description: "Multi-line text editor with optional character counter and validation display.",
                whenToUse: "Collect release notes, prompts, or multi-sentence descriptions.",
                events: ["change"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "Switch",
                category: .input,
                description: "Immediate boolean toggle control.",
                whenToUse: "Toggle binary preferences or feature flags.",
                events: ["change"],
                bindableProps: ["checked"]
            ),
            ToneComponentDefinition(
                name: "Checkbox",
                category: .input,
                description: "Boolean or tri-state checkbox control.",
                whenToUse: "Confirm checklist prerequisites or consent items in forms.",
                events: ["change"],
                bindableProps: ["checked"]
            ),
            ToneComponentDefinition(
                name: "Slider",
                category: .input,
                description: "Continuous or stepped numeric slider with readout and ticks.",
                whenToUse: "Adjust bounded numeric parameters such as traffic %, budget, or temperature.",
                events: ["change"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "ColorPicker",
                category: .input,
                description: "Wide-gamut HEX / RGB / OKLCH color picker with swatches and format switcher.",
                whenToUse: "Pick or inspect brand accent colors, chart tints, or theme tokens.",
                events: ["change", "formatChange"],
                bindableProps: ["value", "format"]
            ),
            ToneComponentDefinition(
                name: "Select",
                category: .input,
                description: "Single-choice dropdown menu picker.",
                whenToUse: "Choose one option from a predefined list of 3+ values.",
                events: ["change"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "SegmentedControl",
                category: .input,
                description: "Compact mutually exclusive segmented mode switcher.",
                whenToUse: "Switch between 2–5 short sibling modes.",
                events: ["change"],
                bindableProps: ["value"]
            ),

            // ── 4. Navigation (3) ──────────────────────────────────────────
            ToneComponentDefinition(
                name: "Tabs",
                category: .navigation,
                description: "Tabbed navigation supporting inline content and declarative slot-routed child panels.",
                whenToUse: "Organize sibling views or detail panes within a workspace.",
                slots: ["default"],
                events: ["change"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "Accordion",
                category: .navigation,
                description: "Multi-section single or multiple-open progressive disclosure list.",
                whenToUse: "Present FAQs, grouped diagnostics, or policy sections.",
                events: ["change"],
                bindableProps: ["value"]
            ),
            ToneComponentDefinition(
                name: "Breadcrumb",
                category: .navigation,
                description: "Hierarchical ancestor location trail with optional middle collapse.",
                whenToUse: "Show drill-in hierarchy and jump back to parent scopes.",
                events: ["navigate"]
            ),

            // ── 5. Data (6) ────────────────────────────────────────────────
            ToneComponentDefinition(
                name: "KpiCard",
                category: .data,
                description: "Key performance metric card with delta indicator and optional inline sparkline.",
                whenToUse: "Highlight headline numeric KPIs and period-over-period trends."
            ),
            ToneComponentDefinition(
                name: "DataTable",
                category: .data,
                description: "Structured sortable data table driven by inline columns and rows props.",
                whenToUse: "Display structured multi-column records with sorting and row actions.",
                events: ["rowPress", "sort"]
            ),
            ToneComponentDefinition(
                name: "VirtualDataGrid",
                category: .data,
                description: "Virtualized high-row-count data grid backed by SwiftUI LazyVStack.",
                whenToUse: "Display large datasets smoothly with filtering, sticky headers, and selection.",
                events: ["rowPress", "select"]
            ),
            ToneComponentDefinition(
                name: "CodeBlock",
                category: .data,
                description: "Monospace syntax-styled code viewer with line numbers and copy action.",
                whenToUse: "Present source snippets, configs, SQL, or shell commands.",
                events: ["copy"]
            ),
            ToneComponentDefinition(
                name: "Markdown",
                category: .data,
                description: "Structured Markdown prose renderer supporting headings, lists, code, quotes, and safe links.",
                whenToUse: "Render rich formatted explanations or documentation inline."
            ),
            ToneComponentDefinition(
                name: "Timeline",
                category: .data,
                description: "Chronological vertical activity timeline with status dots and timestamps.",
                whenToUse: "Show audit logs, deployment stages, or incident events."
            ),

            // ── 6. Charts (11) ─────────────────────────────────────────────
            ToneComponentDefinition(
                name: "ChartCard",
                category: .charts,
                description: "Structured card wrapper for charts with title, subtitle, metric summary, and legend.",
                whenToUse: "Frame one or more chart visualizations consistently.",
                slots: ["default"]
            ),
            ToneComponentDefinition(
                name: "BarChart",
                category: .charts,
                description: "Native SwiftUI Canvas vertical or horizontal bar chart.",
                whenToUse: "Compare discrete categorical metrics across groups or series."
            ),
            ToneComponentDefinition(
                name: "LineAreaChart",
                category: .charts,
                description: "Native SwiftUI Canvas multi-series line and shaded area chart.",
                whenToUse: "Visualize time-series trends and multi-series trajectories."
            ),
            ToneComponentDefinition(
                name: "DonutChart",
                category: .charts,
                description: "Native SwiftUI Canvas donut/ring proportion chart with center readout.",
                whenToUse: "Show part-to-whole composition across 2–8 categories."
            ),
            ToneComponentDefinition(
                name: "Sparkline",
                category: .charts,
                description: "Compact inline trend sparkline rendered via Canvas.",
                whenToUse: "Embed mini trend lines inside KPI cards or table cells."
            ),
            ToneComponentDefinition(
                name: "BreakdownBar",
                category: .charts,
                description: "Horizontal proportional stacked breakdown bar with legend.",
                whenToUse: "Show composition shares compactly on a single horizontal rail."
            ),
            ToneComponentDefinition(
                name: "ComboChart",
                category: .charts,
                description: "Combined Canvas bar + overlay line dual-metric chart.",
                whenToUse: "Correlate volume bars against a rate or target trend line."
            ),
            ToneComponentDefinition(
                name: "HeatmapGrid",
                category: .charts,
                description: "Calendar / activity intensity heatmap cell grid rendered via Canvas.",
                whenToUse: "Visualize daily activity density or periodic patterns."
            ),
            ToneComponentDefinition(
                name: "MatrixHeatmap",
                category: .charts,
                description: "2D labeled row × column intensity matrix heatmap.",
                whenToUse: "Compare correlation matrices, cohorts, or latency grids."
            ),
            ToneComponentDefinition(
                name: "FunnelChart",
                category: .charts,
                description: "Tapered stage conversion funnel chart with step drop-off rates.",
                whenToUse: "Visualize acquisition, onboarding, or pipeline conversion stages."
            ),
            ToneComponentDefinition(
                name: "RadialGauge",
                category: .charts,
                description: "Arc radial gauge meter with threshold indicator and center KPI.",
                whenToUse: "Display bounded scores, SLA compliance, or health indices."
            ),

            // ── 7. Overlay (4) ─────────────────────────────────────────────
            ToneComponentDefinition(
                name: "Dialog",
                category: .overlay,
                description: "Floating modal dialog with Tone overlay glass surface.",
                whenToUse: "Present focused forms or detail views over the current workspace.",
                slots: ["default"],
                events: ["close", "change"],
                bindableProps: ["open"]
            ),
            ToneComponentDefinition(
                name: "Sheet",
                category: .overlay,
                description: "Sliding inspector or bottom sheet surface with Tone overlay glass.",
                whenToUse: "Show contextual editors or detail drawers without leaving the page.",
                slots: ["default"],
                events: ["close", "change"],
                bindableProps: ["open"]
            ),
            ToneComponentDefinition(
                name: "Drawer",
                category: .overlay,
                description: "Edge-docked sliding panel supporting left, right, or bottom placement.",
                whenToUse: "Present secondary navigation, filters, or inspection panels.",
                slots: ["default"],
                events: ["close", "change"],
                bindableProps: ["open"]
            ),
            ToneComponentDefinition(
                name: "ConfirmDialog",
                category: .overlay,
                description: "Explicit confirmation dialog with confirm/cancel actions and semantic risk tone.",
                whenToUse: "Gate irreversible or high-impact user decisions.",
                slots: ["default"],
                events: ["confirm", "cancel", "change"],
                bindableProps: ["open"]
            ),

            // ── 8. AI (9) ──────────────────────────────────────────────────
            ToneComponentDefinition(
                name: "ReasoningPanel",
                category: .ai,
                description: "Collapsible AI reasoning trace disclosure panel with streaming state.",
                whenToUse: "Present chain-of-thought or reasoning summaries progressively.",
                events: ["change"],
                bindableProps: ["open"]
            ),
            ToneComponentDefinition(
                name: "SourcesBar",
                category: .ai,
                description: "Horizontal citation sources bar with safe-URL chips and index badges.",
                whenToUse: "Attribute grounded web, file, or knowledge base citations.",
                events: ["select"]
            ),
            ToneComponentDefinition(
                name: "DiffViewer",
                category: .ai,
                description: "Structured code/text diff viewer highlighting added and removed hunks.",
                whenToUse: "Review proposed AI code edits or configuration changes."
            ),
            ToneComponentDefinition(
                name: "ToolTrace",
                category: .ai,
                description: "Chronological multi-step agent tool execution trace list.",
                whenToUse: "Inspect multiple tool calls, durations, and statuses in sequence."
            ),
            ToneComponentDefinition(
                name: "ToolCallCard",
                category: .ai,
                description: "Single tool call inspection card with status, arguments, output, and latency.",
                whenToUse: "Highlight a single tool invocation and its structured result.",
                events: ["retry"]
            ),
            ToneComponentDefinition(
                name: "AgentPlanCard",
                category: .ai,
                description: "Multi-step agent execution plan card with progress and per-step status.",
                whenToUse: "Communicate planned and active steps in an autonomous workflow."
            ),
            ToneComponentDefinition(
                name: "TokenMeter",
                category: .ai,
                description: "Context window and token budget gauge showing prompt/completion/cache breakdown.",
                whenToUse: "Surface live LLM token consumption and remaining context capacity."
            ),
            ToneComponentDefinition(
                name: "ApprovalCard",
                category: .ai,
                description: "Human-in-the-loop approval card for high-risk or destructive agent actions.",
                whenToUse: "Request explicit user approval before executing sensitive actions.",
                events: ["approve", "reject"]
            ),
            ToneComponentDefinition(
                name: "ContextTray",
                category: .ai,
                description: "Attached context item tray showing files, docs, or URLs with removable chips.",
                whenToUse: "Display active context attachments fed into an AI session.",
                events: ["remove", "select"]
            ),
        ]

        var componentMap: [String: ToneComponentDefinition] = [:]
        componentMap.reserveCapacity(defs.count)
        for def in defs {
            componentMap[def.name] = def
        }

        let actionDefs: [ToneActionDefinition] = [
            ToneActionDefinition(
                name: "setState",
                description: "Updates a shared state value at a JSON Pointer path.",
                risk: .write,
                whenToUse: "Mutate local UI state directly from a button or watch trigger."
            ),
            ToneActionDefinition(
                name: "toggleState",
                description: "Inverts a boolean state value at a JSON Pointer path.",
                risk: .write,
                whenToUse: "Toggle visibility flags or booleans."
            ),
            ToneActionDefinition(
                name: "resetState",
                description: "Resets a specific state path or restores the initial state snapshot.",
                risk: .write,
                whenToUse: "Clear form inputs or revert staged edits."
            ),
            ToneActionDefinition(
                name: "submitForm",
                description: "Validates form fields and dispatches a structured form submission.",
                risk: .write,
                whenToUse: "Submit validated form payloads to host application handlers."
            ),
            ToneActionDefinition(
                name: "notify",
                description: "Emits a non-destructive host notification event.",
                risk: .read,
                whenToUse: "Inform the user of completed actions or threshold crossings."
            ),
            ToneActionDefinition(
                name: "trackChange",
                description: "Reports reactive state transitions from watch listeners.",
                risk: .read,
                whenToUse: "Audit or synchronize dependent state changes."
            ),
            ToneActionDefinition(
                name: "navigate",
                description: "Requests non-destructive navigation to another safe route or scope.",
                risk: .read,
                whenToUse: "Navigate via Breadcrumb or secondary links."
            ),
            ToneActionDefinition(
                name: "deleteResource",
                description: "Permanently deletes a host resource. Always gated by fail-closed human approval.",
                risk: .destructive,
                whenToUse: "Wire explicit destructive actions requiring user approval."
            ),
        ]

        var actionMap: [String: ToneActionDefinition] = [:]
        actionMap.reserveCapacity(actionDefs.count)
        for act in actionDefs {
            actionMap[act.name] = act
        }

        return ToneCatalog(
            name: "Tone UI Generative Catalog",
            version: "1.2.1",
            description: "Tone UI (TN-BRAND-111) 59-component constrained Generative UI catalog.",
            components: componentMap,
            actions: actionMap
        )
    }()
}

// MARK: - State Change, Approval Gate & Observability Events

public struct ToneStateChange: Sendable, Equatable {
    public let path: String
    public let previousValue: JSONValue?
    public let value: JSONValue?

    public init(path: String, previousValue: JSONValue?, value: JSONValue?) {
        self.path = path
        self.previousValue = previousValue
        self.value = value
    }
}

public struct ToneApprovalRequest: Sendable, Equatable {
    public let action: String
    public let risk: ToneActionRisk
    public let params: [String: JSONValue]
    public let description: String
    public let elementKey: String?
    public let eventName: String?
    public let state: [String: JSONValue]

    public init(
        action: String,
        risk: ToneActionRisk,
        params: [String: JSONValue],
        description: String,
        elementKey: String? = nil,
        eventName: String? = nil,
        state: [String: JSONValue] = [:]
    ) {
        self.action = action
        self.risk = risk
        self.params = params
        self.description = description
        self.elementKey = elementKey
        self.eventName = eventName
        self.state = state
    }
}

public struct ToneApprovalDecision: Sendable, Equatable {
    public let approved: Bool
    public let reason: String?

    public init(approved: Bool, reason: String? = nil) {
        self.approved = approved
        self.reason = reason
    }

    public static func approve(reason: String? = nil) -> ToneApprovalDecision {
        ToneApprovalDecision(approved: true, reason: reason)
    }

    public static func reject(reason: String? = nil) -> ToneApprovalDecision {
        ToneApprovalDecision(approved: false, reason: reason)
    }
}

public typealias ToneApprovalHandler = @Sendable (ToneApprovalRequest) async -> ToneApprovalDecision

public struct ToneActionResult: Sendable, Equatable {
    public let executed: Bool
    public let violation: ToneValidationViolation?

    public init(executed: Bool, violation: ToneValidationViolation? = nil) {
        self.executed = executed
        self.violation = violation
    }
}

public enum ToneTelemetryEvent: Sendable, Equatable {
    case specLoaded(elementCount: Int)
    case streamStarted
    case streamChunk(bytes: Int, patchesApplied: Int, lineErrors: Int)
    case streamCompleted(totalPatches: Int, totalErrors: Int, ttftMs: Double?, totalDurationMs: Double)
    case patchApplied(op: TonePatchOperation, path: String)
    case stateChanged(path: String)
    case actionDispatched(action: String, risk: ToneActionRisk, elementKey: String?)
    case actionBlocked(action: String, code: ToneValidationCode, reason: String)
    case approvalRequested(action: String, elementKey: String?)
    case approvalResolved(action: String, approved: Bool, reason: String?)
    case validationFailed(violationCount: Int)
    case formValidated(formKey: String, valid: Bool, errorCount: Int)
    case renderError(elementKey: String, message: String)
}

public struct ToneObservabilitySnapshot: Sendable, Equatable {
    public let totalPatches: Int
    public let errorCount: Int
    public let actionCount: Int
    public let blockedActionCount: Int
    public let approvalCount: Int
    public let componentCounts: [String: Int]
    public let ttftMs: Double?
    public let totalDurationMs: Double?

    public init(
        totalPatches: Int,
        errorCount: Int,
        actionCount: Int,
        blockedActionCount: Int,
        approvalCount: Int,
        componentCounts: [String: Int],
        ttftMs: Double?,
        totalDurationMs: Double?
    ) {
        self.totalPatches = totalPatches
        self.errorCount = errorCount
        self.actionCount = actionCount
        self.blockedActionCount = blockedActionCount
        self.approvalCount = approvalCount
        self.componentCounts = componentCounts
        self.ttftMs = ttftMs
        self.totalDurationMs = totalDurationMs
    }
}

public typealias ToneActionHandler = @MainActor @Sendable ([String: JSONValue], ToneRendererRuntime) async -> Void

// MARK: - ToneRendererRuntime

/// MainActor-isolated reactive GenUI runtime supporting SwiftUI `@Observable` and `ObservableObject`,
/// RFC 6902 streaming patches, expression evaluation, form validation, observability telemetry,
/// and fail-closed human approval gating for `destructive` actions.
@MainActor
@Observable
public final class ToneRendererRuntime {
    #if canImport(Combine)
    @ObservationIgnored
    public let objectWillChange = ObservableObjectPublisher()
    #endif

    public private(set) var spec: ToneSpec
    public private(set) var state: [String: JSONValue]
    public private(set) var initialState: [String: JSONValue]
    public private(set) var isStreaming: Bool
    public var catalog: ToneCatalog
    public private(set) var fieldErrors: [String: String] = [:]
    public private(set) var violations: [ToneValidationViolation] = []
    public private(set) var pendingApproval: ToneApprovalRequest?
    public private(set) var telemetryEvents: [ToneTelemetryEvent] = []
    public private(set) var streamSegments: [ToneStreamSegment] = []
    public private(set) var streamLineErrors: [ToneStreamLineError] = []

    /// Optional observability callback invoked synchronously on every runtime event.
    @ObservationIgnored
    public var onTelemetry: ((ToneTelemetryEvent) -> Void)?

    /// Optional callback invoked whenever reactive state changes.
    @ObservationIgnored
    public var onStateChange: (([String: JSONValue], [ToneStateChange]) -> Void)?

    /// Human-in-the-loop approval gate for actions with `risk == .destructive`.
    /// Defaults to `nil` (fail-closed: destructive actions are blocked unless approved).
    @ObservationIgnored
    public var onApprovalRequired: ToneApprovalHandler?

    /// Explicit opt-out for sandboxed tests only. Defaults to `false` (strict fail-closed).
    public var allowDestructiveWithoutApproval: Bool = false

    /// Registered host action handlers keyed by action name.
    @ObservationIgnored
    public var actionHandlers: [String: ToneActionHandler]

    /// Additional runtime pure functions merged on top of `catalog.customFunctions`.
    @ObservationIgnored
    public var customFunctions: [String: TonePureFunction]

    @ObservationIgnored
    private let streamParser = ToneStreamParser()
    @ObservationIgnored
    private var streamStartTime: Date?
    @ObservationIgnored
    private var firstRenderableTime: Date?
    @ObservationIgnored
    private var totalStreamDurationMs: Double?
    @ObservationIgnored
    private var totalPatchCounter: Int = 0
    @ObservationIgnored
    private var actionCounter: Int = 0
    @ObservationIgnored
    private var blockedActionCounter: Int = 0
    @ObservationIgnored
    private var approvalCounter: Int = 0
    @ObservationIgnored
    private var activeWatchCascadeDepth: Int = 0

    public init(
        spec: ToneSpec = ToneSpec(),
        externalState: [String: JSONValue]? = nil,
        catalog: ToneCatalog = .standard,
        isStreaming: Bool = false,
        actionHandlers: [String: ToneActionHandler] = [:],
        customFunctions: [String: TonePureFunction] = [:],
        onApprovalRequired: ToneApprovalHandler? = nil,
        onStateChange: (([String: JSONValue], [ToneStateChange]) -> Void)? = nil,
        onTelemetry: ((ToneTelemetryEvent) -> Void)? = nil
    ) {
        self.spec = spec
        let merged = Self.mergeState(specState: spec.state, externalState: externalState)
        self.state = merged
        self.initialState = merged
        self.catalog = catalog
        self.isStreaming = isStreaming
        self.actionHandlers = actionHandlers
        self.customFunctions = customFunctions
        self.onApprovalRequired = onApprovalRequired
        self.onStateChange = onStateChange
        self.onTelemetry = onTelemetry
        self.violations = validateSpecGraph(spec, catalog: catalog, isStreaming: isStreaming)
    }

    // MARK: - Evaluation Context

    public var rootEvalContext: ToneEvalContext {
        var mergedFunctions = catalog.customFunctions
        for (k, v) in customFunctions {
            mergedFunctions[k] = v
        }
        return ToneEvalContext(
            state: state,
            eventPayload: nil,
            repeatItem: nil,
            repeatIndex: nil,
            customFunctions: mergedFunctions
        )
    }

    // MARK: - Spec Loading & Patching

    public func load(
        spec nextSpec: ToneSpec,
        externalState: [String: JSONValue]? = nil,
        isStreaming: Bool = false
    ) {
        notifyWillChange()
        self.spec = nextSpec
        self.isStreaming = isStreaming
        let merged = Self.mergeState(specState: nextSpec.state, externalState: externalState)
        self.state = merged
        self.initialState = merged
        self.fieldErrors = [:]
        self.violations = validateSpecGraph(nextSpec, catalog: catalog, isStreaming: isStreaming)
        recordTelemetry(.specLoaded(elementCount: nextSpec.elements.count))
        if !violations.isEmpty {
            recordTelemetry(.validationFailed(violationCount: violations.count))
        }
    }

    public func apply(patch: ToneSpecPatch) throws {
        let updated = try applySpecPatch(spec, patch: patch)
        let prevSpecState = spec.state
        notifyWillChange()
        self.spec = updated
        if let specState = updated.state, updated.state != prevSpecState {
            self.state = Self.mergeState(specState: specState, externalState: self.state)
        }
        totalPatchCounter += 1
        self.violations = validateSpecGraph(updated, catalog: catalog, isStreaming: isStreaming)
        recordTelemetry(.patchApplied(op: patch.op, path: patch.path))
    }

    public func apply(patches: [ToneSpecPatch]) throws {
        for patch in patches {
            try apply(patch: patch)
        }
    }

    // MARK: - Streaming Ingestion

    public func beginStream(initialSpec: ToneSpec = ToneSpec()) {
        notifyWillChange()
        streamParser.reset(initialSpec: initialSpec)
        self.spec = initialSpec
        self.isStreaming = true
        self.streamSegments = []
        self.streamLineErrors = []
        self.fieldErrors = [:]
        self.streamStartTime = Date()
        self.firstRenderableTime = nil
        self.totalStreamDurationMs = nil
        recordTelemetry(.streamStarted)
    }

    @discardableResult
    public func ingestStreamChunk(_ chunk: String) -> ToneStreamUpdate {
        if streamStartTime == nil {
            beginStream(initialSpec: spec)
        }
        let update = streamParser.push(chunk)
        notifyWillChange()
        self.spec = update.spec
        if let specState = update.spec.state {
            self.initialState = Self.mergeState(specState: specState, externalState: self.initialState)
            self.state = Self.mergeState(specState: specState, externalState: self.state)
        }
        self.streamSegments = update.segments
        self.streamLineErrors = streamParser.errors
        self.isStreaming = true
        self.totalPatchCounter += update.appliedPatches
        if firstRenderableTime == nil && !update.spec.root.isEmpty && update.spec.elements[update.spec.root] != nil {
            firstRenderableTime = Date()
        }
        self.violations = validateSpecGraph(update.spec, catalog: catalog, isStreaming: true)
        recordTelemetry(
            .streamChunk(
                bytes: chunk.utf8.count,
                patchesApplied: update.appliedPatches,
                lineErrors: update.newErrors.count
            )
        )
        return update
    }

    @discardableResult
    public func finishStream() -> ToneStreamUpdate {
        let update = streamParser.finish()
        notifyWillChange()
        self.spec = update.spec
        if let specState = update.spec.state {
            self.initialState = Self.mergeState(specState: specState, externalState: self.initialState)
            self.state = Self.mergeState(specState: specState, externalState: self.state)
        }
        self.streamSegments = update.segments
        self.streamLineErrors = streamParser.errors
        self.isStreaming = false
        self.totalPatchCounter += update.appliedPatches
        self.violations = validateSpecGraph(update.spec, catalog: catalog, isStreaming: false)

        let now = Date()
        let ttftMs: Double? = {
            guard let start = streamStartTime, let first = firstRenderableTime else { return nil }
            return first.timeIntervalSince(start) * 1000.0
        }()
        let totalMs = (streamStartTime.map { now.timeIntervalSince($0) * 1000.0 }) ?? 0.0
        self.totalStreamDurationMs = totalMs

        recordTelemetry(
            .streamCompleted(
                totalPatches: streamParser.appliedPatchCount,
                totalErrors: streamParser.errors.count,
                ttftMs: ttftMs,
                totalDurationMs: totalMs
            )
        )
        if !violations.isEmpty {
            recordTelemetry(.validationFailed(violationCount: violations.count))
        }
        return update
    }

    // MARK: - Reactive State Operations

    public func getState(at pointer: String) -> JSONValue? {
        (try? getByPointer(state, pointer: pointer)) ?? nil
    }

    public func setState(at pointer: String, value: JSONValue) {
        let previous = getState(at: pointer)
        guard previous != value else { return }
        guard let nextState = try? setByPointer(state, pointer: pointer, value: value) else {
            return
        }
        notifyWillChange()
        self.state = nextState
        clearFieldErrorsBound(to: pointer)
        let change = ToneStateChange(path: pointer, previousValue: previous, value: value)
        onStateChange?(nextState, [change])
        recordTelemetry(.stateChanged(path: pointer))
        triggerWatchers(for: pointer, previousValue: previous, newValue: value)
    }

    public func toggleState(at pointer: String) {
        let current = getState(at: pointer)?.boolValue ?? false
        setState(at: pointer, value: .bool(!current))
    }

    public func resetState(at pointer: String? = nil, value: JSONValue? = nil) {
        if let pointer {
            if let explicit = value {
                setState(at: pointer, value: explicit)
            } else if let initialVal = (try? getByPointer(initialState, pointer: pointer)) ?? nil {
                setState(at: pointer, value: initialVal)
            } else if let removed = try? removeByPointer(state, pointer: pointer) {
                let prev = getState(at: pointer)
                notifyWillChange()
                self.state = removed
                onStateChange?(removed, [ToneStateChange(path: pointer, previousValue: prev, value: nil)])
                recordTelemetry(.stateChanged(path: pointer))
            }
            return
        }
        notifyWillChange()
        self.state = initialState
        self.fieldErrors = [:]
        onStateChange?(initialState, [ToneStateChange(path: "", previousValue: nil, value: .object(initialState))])
        recordTelemetry(.stateChanged(path: ""))
    }

    // MARK: - Declarative Form Validation Gate

    /// Validates all declarative field rules under `formElementKey`, updates `fieldErrors`,
    /// and returns `true` only when every visible field passes.
    @discardableResult
    public func validateForm(elementKey formElementKey: String) -> Bool {
        let errors = validateFormFields(
            spec: spec,
            rootElementKey: formElementKey,
            context: rootEvalContext
        )
        notifyWillChange()
        // Merge errors for descendants of this form while clearing resolved ones.
        let descendants = collectSubtreeKeys(from: formElementKey)
        for key in descendants {
            fieldErrors.removeValue(forKey: key)
        }
        for (key, msg) in errors {
            fieldErrors[key] = msg
        }
        let valid = errors.isEmpty
        recordTelemetry(.formValidated(formKey: formElementKey, valid: valid, errorCount: errors.count))
        return valid
    }

    public func clearFieldErrors() {
        notifyWillChange()
        fieldErrors = [:]
    }

    // MARK: - Action Dispatch & Destructive Fail-Closed Approval Gate

    @discardableResult
    public func dispatch(
        binding: ActionBinding,
        eventPayload: [String: JSONValue]? = nil,
        elementKey: String? = nil,
        eventName: String? = nil,
        repeatContext: ToneEvalContext? = nil
    ) async -> ToneActionResult {
        guard let actionDef = catalog.actions[binding.action] else {
            let violation = ToneValidationViolation(
                code: .unknownAction,
                message: "Action \"\(binding.action)\" is not declared in catalog \"\(catalog.name)\".",
                elementKey: elementKey,
                actionName: binding.action
            )
            recordViolation(violation)
            blockedActionCounter += 1
            recordTelemetry(.actionBlocked(action: binding.action, code: .unknownAction, reason: violation.message))
            return ToneActionResult(executed: false, violation: violation)
        }

        let evalCtx = (repeatContext ?? rootEvalContext)
            .withState(state)
            .withEventPayload(eventPayload)

        let resolvedParams: [String: JSONValue]
        if let rawParams = binding.params {
            if let forbidden = ToneSecurityPolicy.findForbiddenPropViolation(.object(rawParams)) {
                let violation = ToneValidationViolation(
                    code: .forbiddenProp,
                    message: forbidden,
                    elementKey: elementKey,
                    actionName: binding.action
                )
                recordViolation(violation)
                blockedActionCounter += 1
                recordTelemetry(.actionBlocked(action: binding.action, code: .forbiddenProp, reason: forbidden))
                return ToneActionResult(executed: false, violation: violation)
            }
            do {
                let resolvedVal = try resolveDynamicValue(.object(rawParams), context: evalCtx)
                resolvedParams = resolvedVal.objectValue ?? [:]
            } catch {
                let violation = ToneValidationViolation(
                    code: .invalidActionParams,
                    message: "Failed to resolve params for action \"\(binding.action)\": \(error.localizedDescription)",
                    elementKey: elementKey,
                    actionName: binding.action
                )
                recordViolation(violation)
                blockedActionCounter += 1
                recordTelemetry(.actionBlocked(action: binding.action, code: .invalidActionParams, reason: violation.message))
                return ToneActionResult(executed: false, violation: violation)
            }
        } else {
            resolvedParams = [:]
        }

        // Re-check resolved params for unsafe URLs produced via dynamic expressions.
        if let forbiddenAfterResolve = ToneSecurityPolicy.findForbiddenPropViolation(.object(resolvedParams)) {
            let violation = ToneValidationViolation(
                code: .forbiddenProp,
                message: forbiddenAfterResolve,
                elementKey: elementKey,
                actionName: binding.action
            )
            recordViolation(violation)
            blockedActionCounter += 1
            recordTelemetry(.actionBlocked(action: binding.action, code: .forbiddenProp, reason: forbiddenAfterResolve))
            return ToneActionResult(executed: false, violation: violation)
        }

        // Form validation gate when `submitForm` targets a Form element (or is emitted by one).
        if binding.action == "submitForm" {
            let targetFormKey = resolvedParams["formElementKey"]?.stringValue
                ?? elementKey.flatMap { findEnclosingFormKey(for: $0) }
            if let formKey = targetFormKey, !validateForm(elementKey: formKey) {
                let violation = ToneValidationViolation(
                    code: .invalidProps,
                    message: "Form \"\(formKey)\" failed declarative field validation.",
                    elementKey: formKey,
                    actionName: binding.action
                )
                blockedActionCounter += 1
                recordTelemetry(.actionBlocked(action: binding.action, code: .invalidProps, reason: violation.message))
                return ToneActionResult(executed: false, violation: violation)
            }
        }

        // Fail-closed human approval gate for destructive actions.
        if actionDef.risk == .destructive && !allowDestructiveWithoutApproval {
            guard let approvalHandler = onApprovalRequired else {
                let violation = ToneValidationViolation(
                    code: .approvalRequired,
                    message: "Destructive action \"\(binding.action)\" blocked (fail-closed): no onApprovalRequired handler configured.",
                    elementKey: elementKey,
                    actionName: binding.action
                )
                recordViolation(violation)
                blockedActionCounter += 1
                recordTelemetry(.actionBlocked(action: binding.action, code: .approvalRequired, reason: violation.message))
                return ToneActionResult(executed: false, violation: violation)
            }

            let request = ToneApprovalRequest(
                action: binding.action,
                risk: actionDef.risk,
                params: resolvedParams,
                description: actionDef.description,
                elementKey: elementKey,
                eventName: eventName,
                state: state
            )
            notifyWillChange()
            pendingApproval = request
            approvalCounter += 1
            recordTelemetry(.approvalRequested(action: binding.action, elementKey: elementKey))

            let decision = await approvalHandler(request)
            notifyWillChange()
            pendingApproval = nil
            recordTelemetry(.approvalResolved(action: binding.action, approved: decision.approved, reason: decision.reason))

            if !decision.approved {
                let reason = decision.reason ?? "User rejected destructive action \"\(binding.action)\"."
                let violation = ToneValidationViolation(
                    code: .approvalRejected,
                    message: reason,
                    elementKey: elementKey,
                    actionName: binding.action
                )
                recordViolation(violation)
                blockedActionCounter += 1
                recordTelemetry(.actionBlocked(action: binding.action, code: .approvalRejected, reason: reason))
                return ToneActionResult(executed: false, violation: violation)
            }
        }

        // Execute built-in state mutations.
        switch binding.action {
        case "setState":
            if let path = resolvedParams["statePath"]?.stringValue, let val = resolvedParams["value"] {
                setState(at: path, value: val)
            }
        case "toggleState":
            if let path = resolvedParams["statePath"]?.stringValue {
                toggleState(at: path)
            }
        case "resetState":
            resetState(
                at: resolvedParams["statePath"]?.stringValue,
                value: resolvedParams["value"]
            )
        default:
            break
        }

        // Execute host custom handler if registered.
        if let handler = actionHandlers[binding.action] {
            await handler(resolvedParams, self)
        }

        actionCounter += 1
        recordTelemetry(.actionDispatched(action: binding.action, risk: actionDef.risk, elementKey: elementKey))
        return ToneActionResult(executed: true, violation: nil)
    }

    /// Emits a component event (e.g. `"press"`, `"change"`, `"submit"`) and dispatches its declared `element.on` actions.
    @discardableResult
    public func emit(
        eventName: String,
        for elementKey: String,
        payload: [String: JSONValue]? = nil,
        repeatContext: ToneEvalContext? = nil
    ) async -> [ToneActionResult] {
        guard let element = spec.elements[elementKey],
              let trigger = element.on?[eventName] else {
            return []
        }
        var results: [ToneActionResult] = []
        for binding in trigger.bindings {
            let result = await dispatch(
                binding: binding,
                eventPayload: payload,
                elementKey: elementKey,
                eventName: eventName,
                repeatContext: repeatContext
            )
            results.append(result)
        }
        return results
    }

    public func reportRenderError(elementKey: String, message: String) {
        recordTelemetry(.renderError(elementKey: elementKey, message: message))
    }

    // MARK: - Observability Snapshot

    public func computeObservabilitySnapshot() -> ToneObservabilitySnapshot {
        var counts: [String: Int] = [:]
        for el in spec.elements.values {
            counts[el.type, default: 0] += 1
        }
        let ttftMs: Double? = {
            guard let start = streamStartTime, let first = firstRenderableTime else { return nil }
            return first.timeIntervalSince(start) * 1000.0
        }()
        return ToneObservabilitySnapshot(
            totalPatches: totalPatchCounter,
            errorCount: violations.count + streamLineErrors.count,
            actionCount: actionCounter,
            blockedActionCount: blockedActionCounter,
            approvalCount: approvalCounter,
            componentCounts: counts,
            ttftMs: ttftMs,
            totalDurationMs: totalStreamDurationMs
        )
    }

    // MARK: - Private Helpers

    private func notifyWillChange() {
        #if canImport(Combine)
        objectWillChange.send()
        #endif
    }

    private static let maxHistoryCount = 500

    private func recordTelemetry(_ event: ToneTelemetryEvent) {
        telemetryEvents.append(event)
        if telemetryEvents.count > Self.maxHistoryCount {
            telemetryEvents.removeFirst(telemetryEvents.count - Self.maxHistoryCount)
        }
        onTelemetry?(event)
    }

    private func recordViolation(_ violation: ToneValidationViolation) {
        notifyWillChange()
        violations.append(violation)
        if violations.count > Self.maxHistoryCount {
            violations.removeFirst(violations.count - Self.maxHistoryCount)
        }
    }

    private func clearFieldErrorsBound(to pointer: String) {
        guard !fieldErrors.isEmpty else { return }
        for (key, el) in spec.elements where fieldErrors[key] != nil {
            for propVal in el.props.values {
                if ToneDynamicValue.bindStatePath(from: propVal) == pointer {
                    fieldErrors.removeValue(forKey: key)
                    break
                }
            }
        }
    }

    private func collectSubtreeKeys(from rootKey: String) -> [String] {
        var result: [String] = []
        var visited: Set<String> = []
        func walk(_ key: String) {
            guard !visited.contains(key) else { return }
            visited.insert(key)
            result.append(key)
            if let children = spec.elements[key]?.children {
                for child in children { walk(child) }
            }
        }
        walk(rootKey)
        return result
    }

    private func findEnclosingFormKey(for elementKey: String) -> String? {
        if spec.elements[elementKey]?.type == "Form" {
            return elementKey
        }
        // Build reverse parent lookup from root.
        var parentMap: [String: String] = [:]
        for (parentKey, el) in spec.elements {
            if let children = el.children {
                for child in children {
                    parentMap[child] = parentKey
                }
            }
        }
        var current = parentMap[elementKey]
        var guardDepth = 0
        while let parent = current, guardDepth < ToneSecurityLimits.maxSpecDepth {
            if spec.elements[parent]?.type == "Form" {
                return parent
            }
            current = parentMap[parent]
            guardDepth += 1
        }
        return nil
    }

    private func triggerWatchers(for changedPath: String, previousValue: JSONValue?, newValue: JSONValue?) {
        guard activeWatchCascadeDepth < ToneSecurityLimits.maxWatchCascadeDepth else { return }
        let ctx = rootEvalContext
        var matched: [(String, [ActionBinding])] = []

        var visited: Set<String> = []
        func walk(_ key: String) {
            guard !visited.contains(key) else { return }
            visited.insert(key)
            guard let el = spec.elements[key] else { return }
            guard evaluateVisibility(el.visible, context: ctx) else { return }
            if let watchMap = el.watch, let trigger = watchMap[changedPath] {
                matched.append((key, trigger.bindings))
            }
            if let children = el.children {
                for child in children { walk(child) }
            }
        }
        if !spec.root.isEmpty {
            walk(spec.root)
        }

        guard !matched.isEmpty else { return }
        let payload: [String: JSONValue] = [
            "path": .string(changedPath),
            "value": newValue ?? .null,
            "previousValue": previousValue ?? .null,
        ]
        activeWatchCascadeDepth += 1
        let depthSnapshot = activeWatchCascadeDepth
        Task { @MainActor [weak self] in
            guard let self else { return }
            defer {
                if self.activeWatchCascadeDepth == depthSnapshot {
                    self.activeWatchCascadeDepth = max(0, self.activeWatchCascadeDepth - 1)
                }
            }
            for (elKey, bindings) in matched {
                for binding in bindings {
                    _ = await self.dispatch(
                        binding: binding,
                        eventPayload: payload,
                        elementKey: elKey,
                        eventName: "watch:\(changedPath)"
                    )
                }
            }
        }
    }

    private static func mergeState(
        specState: [String: JSONValue]?,
        externalState: [String: JSONValue]?
    ) -> [String: JSONValue] {
        var merged: [String: JSONValue] = [:]
        if let specState {
            merged = deepMerge(merged, specState, depth: 0)
        }
        if let externalState {
            merged = deepMerge(merged, externalState, depth: 0)
        }
        return merged
    }

    private static func deepMerge(
        _ base: [String: JSONValue],
        _ override: [String: JSONValue],
        depth: Int
    ) -> [String: JSONValue] {
        guard depth <= ToneSecurityLimits.maxSpecDepth else { return base }
        var out: [String: JSONValue] = [:]
        for (k, v) in base where !isForbiddenObjectKey(k) {
            out[k] = v
        }
        for (k, v) in override where !isForbiddenObjectKey(k) {
            if case .object(let existingDict) = out[k], case .object(let nextDict) = v {
                out[k] = .object(deepMerge(existingDict, nextDict, depth: depth + 1))
            } else if let sanitized = try? sanitizeJSONValue(v, depth: depth + 1) {
                out[k] = sanitized
            }
        }
        return out
    }
}

#if canImport(Combine)
extension ToneRendererRuntime: @MainActor ObservableObject {}
#endif
