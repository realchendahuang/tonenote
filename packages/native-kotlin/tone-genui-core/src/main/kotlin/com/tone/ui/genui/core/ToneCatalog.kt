package com.tone.ui.genui.core

import kotlinx.serialization.json.JsonObject

public data class ToneComponentSpec(
    val name: String,
    val category: ToneComponentCategory,
    val description: String,
    val slots: List<String> = emptyList(),
    val events: List<String> = emptyList(),
    val bindableProps: List<String> = emptyList(),
)

public data class ToneActionSpec(
    val name: String,
    val description: String,
    val risk: ToneActionRisk = ToneActionRisk.WRITE,
)

/**
 * Constrained Tone UI Generative Catalog hosting all 59 standard components across 8 groups,
 * risk-classified actions, whitelisted pure functions, immutable extension (`extend`),
 * and full structural/security spec validation.
 */
public class ToneCatalog(
    public val name: String = "Tone UI Generative Catalog",
    public val version: String = "1.2.1",
    public val components: Map<String, ToneComponentSpec> = StandardComponents,
    public val actions: Map<String, ToneActionSpec> = StandardActions,
    public val functions: ToneFunctionRegistry = ToneFunctionRegistry.Builtin,
) {
    public fun hasComponent(type: String): Boolean = components.containsKey(type)

    public fun hasAction(actionName: String): Boolean = actions.containsKey(actionName)

    public fun getActionRisk(actionName: String): ToneActionRisk? = actions[actionName]?.risk

    public fun componentsByCategory(category: ToneComponentCategory): List<ToneComponentSpec> =
        components.values.filter { it.category == category }

    /**
     * Immutably extends the catalog by adding, overriding, or removing components, actions,
     * and custom `$fn` pure functions.
     */
    public fun extend(
        name: String = this.name,
        version: String = this.version,
        addComponents: List<ToneComponentSpec> = emptyList(),
        overrideComponents: List<ToneComponentSpec> = emptyList(),
        removeComponents: Set<String> = emptySet(),
        addActions: List<ToneActionSpec> = emptyList(),
        overrideActions: List<ToneActionSpec> = emptyList(),
        removeActions: Set<String> = emptySet(),
        addFunctions: Map<String, TonePureFunction> = emptyMap(),
        removeFunctions: Set<String> = emptySet(),
    ): ToneCatalog {
        val nextComponents = LinkedHashMap(components)
        for (rm in removeComponents) nextComponents.remove(rm)
        for (comp in addComponents) nextComponents[comp.name] = comp
        for (comp in overrideComponents) nextComponents[comp.name] = comp

        val nextActions = LinkedHashMap(actions)
        for (rm in removeActions) nextActions.remove(rm)
        for (act in addActions) nextActions[act.name] = act
        for (act in overrideActions) nextActions[act.name] = act

        val nextFunctions = functions.withFunctions(add = addFunctions, remove = removeFunctions)
        return ToneCatalog(
            name = name,
            version = version,
            components = nextComponents,
            actions = nextActions,
            functions = nextFunctions,
        )
    }

    /**
     * Validates props against catalog allowlist and security rules (`FORBIDDEN_PROP_KEYS`,
     * inline `on*`, unsafe URL schemes, nesting depth).
     */
    public fun validateProps(
        componentType: String,
        props: JsonObject,
    ): ToneValidationResult<JsonObject> {
        if (!hasComponent(componentType)) {
            return ToneValidationResult.Err(
                code = ToneValidationCode.UNKNOWN_COMPONENT,
                message = "Component \"$componentType\" is not registered in catalog \"$name\".",
                issues = listOf("Unknown component type \"$componentType\"."),
            )
        }
        val forbidden = findForbiddenPropViolation(props)
        if (forbidden != null) {
            return ToneValidationResult.Err(
                code = ToneValidationCode.FORBIDDEN_PROP,
                message = forbidden,
                issues = listOf(forbidden),
            )
        }
        return ToneValidationResult.Ok(props)
    }

    /**
     * Validates an entire [ToneSpec] for unknown components, forbidden props, unsafe URLs,
     * unknown actions, cycle detection, `MAX_SPEC_DEPTH`, `MAX_RENDER_NODES`, and missing elements.
     *
     * When [isStreaming] is `true`, not-yet-arrived child IDs are tolerated (monotonic growth);
     * once finalized (`isStreaming = false`), missing IDs are reported as `MISSING_ELEMENT`.
     */
    public fun validateSpec(
        spec: ToneSpec,
        isStreaming: Boolean = false,
    ): ToneValidationResult<ToneSpec> {
        if (spec.root.isBlank()) {
            return if (isStreaming && spec.elements.isEmpty()) {
                ToneValidationResult.Ok(spec)
            } else {
                ToneValidationResult.Err(
                    code = ToneValidationCode.INVALID_SPEC,
                    message = "Spec must define a non-empty `root` element ID.",
                    issues = listOf("Missing or empty `root`."),
                )
            }
        }

        if (!spec.elements.containsKey(spec.root)) {
            return if (isStreaming) {
                ToneValidationResult.Ok(spec)
            } else {
                ToneValidationResult.Err(
                    code = ToneValidationCode.MISSING_ELEMENT,
                    message = "Root element \"${spec.root}\" does not exist in spec.elements.",
                    issues = listOf("Root key \"${spec.root}\" not found."),
                )
            }
        }

        val issues = mutableListOf<String>()
        var firstCode = ToneValidationCode.INVALID_SPEC
        fun record(code: ToneValidationCode, msg: String) {
            if (issues.isEmpty()) firstCode = code
            issues.add(msg)
        }

        if (spec.state != null) {
            val stateViolation = findForbiddenPropViolation(spec.state, "state")
            if (stateViolation != null) {
                record(ToneValidationCode.FORBIDDEN_PROP, "[state] $stateViolation")
            }
        }

        for ((key, element) in spec.elements) {
            if (isForbiddenObjectKey(key)) {
                record(ToneValidationCode.FORBIDDEN_PROP, "Forbidden element key \"$key\".")
            }
            if (element.slot != null && isForbiddenObjectKey(element.slot)) {
                record(ToneValidationCode.FORBIDDEN_PROP, "[$key].slot uses forbidden key \"${element.slot}\".")
            }
            val propCheck = validateProps(element.type, element.props)
            if (propCheck is ToneValidationResult.Err) {
                record(propCheck.code, "[$key] ${propCheck.message}")
            }

            if (element.repeat != null) {
                runCatching { parseJsonPointer(element.repeat.statePath) }.onFailure { err ->
                    record(
                        ToneValidationCode.FORBIDDEN_PROP,
                        "[$key].repeat.statePath invalid: ${err.message}",
                    )
                }
                if (element.repeat.key != null && isForbiddenObjectKey(element.repeat.key)) {
                    record(
                        ToneValidationCode.FORBIDDEN_PROP,
                        "[$key].repeat.key uses forbidden key \"${element.repeat.key}\".",
                    )
                }
            }

            if (!isStreaming && element.children != null) {
                for (childId in element.children) {
                    if (!spec.elements.containsKey(childId)) {
                        record(
                            ToneValidationCode.MISSING_ELEMENT,
                            "[$key] references missing child element \"$childId\".",
                        )
                    }
                }
            }

            element.on?.forEach { (eventName, bindings) ->
                for (binding in bindings) {
                    if (!hasAction(binding.action)) {
                        record(
                            ToneValidationCode.UNKNOWN_ACTION,
                            "[$key].on.$eventName references undeclared action \"${binding.action}\".",
                        )
                    } else if (binding.params != null) {
                        val forbidden = findForbiddenPropViolation(binding.params)
                        if (forbidden != null) {
                            record(ToneValidationCode.FORBIDDEN_PROP, "[$key].on.$eventName $forbidden")
                        }
                    }
                }
            }

            element.watch?.forEach { (watchPath, bindings) ->
                runCatching { parseJsonPointer(watchPath) }.onFailure { err ->
                    record(
                        ToneValidationCode.INVALID_SPEC,
                        "[$key].watch[\"$watchPath\"] invalid pointer: ${err.message}",
                    )
                }
                for (binding in bindings) {
                    if (!hasAction(binding.action)) {
                        record(
                            ToneValidationCode.UNKNOWN_ACTION,
                            "[$key].watch[\"$watchPath\"] references undeclared action \"${binding.action}\".",
                        )
                    } else if (binding.params != null) {
                        val forbidden = findForbiddenPropViolation(binding.params)
                        if (forbidden != null) {
                            record(
                                ToneValidationCode.FORBIDDEN_PROP,
                                "[$key].watch[\"$watchPath\"] $forbidden",
                            )
                        }
                    }
                }
            }
        }

        // Graph check: cycles, MAX_SPEC_DEPTH, and MAX_RENDER_NODES (prevents diamond DAG blowup)
        val visiting = LinkedHashSet<String>()
        var expandedTotal = 0
        var depthViolationRecorded = false
        var budgetViolationRecorded = false

        fun inspectGraph(nodeId: String, depth: Int) {
            if (visiting.contains(nodeId)) {
                record(
                    ToneValidationCode.CYCLE_DETECTED,
                    "Cycle detected in spec.elements involving \"$nodeId\".",
                )
                return
            }
            if (depth > MAX_SPEC_DEPTH) {
                if (!depthViolationRecorded) {
                    depthViolationRecorded = true
                    record(
                        ToneValidationCode.INVALID_SPEC,
                        "Maximum spec nesting depth exceeded (limit: $MAX_SPEC_DEPTH) at \"$nodeId\".",
                    )
                }
                return
            }
            expandedTotal += 1
            if (expandedTotal > MAX_RENDER_NODES) {
                if (!budgetViolationRecorded) {
                    budgetViolationRecorded = true
                    record(
                        ToneValidationCode.INVALID_SPEC,
                        "Spec expands to more than $MAX_RENDER_NODES rendered elements.",
                    )
                }
                return
            }

            visiting.add(nodeId)
            val element = spec.elements[nodeId]
            element?.children?.forEach { childId ->
                if (spec.elements.containsKey(childId)) {
                    inspectGraph(childId, depth + 1)
                }
            }
            visiting.remove(nodeId)
        }

        inspectGraph(spec.root, 0)

        return if (issues.isNotEmpty()) {
            ToneValidationResult.Err(
                code = firstCode,
                message = issues.joinToString(" | "),
                issues = issues,
            )
        } else {
            ToneValidationResult.Ok(spec)
        }
    }

    public companion object {
        /**
         * All 59 standard Tone GenUI components grouped across 8 canonical categories.
         */
        public val StandardComponents: Map<String, ToneComponentSpec> = listOf(
            // ── 1. layout (6) ──────────────────────────────────────────────
            ToneComponentSpec("Card", ToneComponentCategory.LAYOUT, "Structured opaque surface container", slots = listOf("default")),
            ToneComponentSpec("Stack", ToneComponentCategory.LAYOUT, "Vertical or horizontal layout stack", slots = listOf("default")),
            ToneComponentSpec("Text", ToneComponentCategory.LAYOUT, "Semantic typography text node"),
            ToneComponentSpec("Label", ToneComponentCategory.LAYOUT, "Accessible form label"),
            ToneComponentSpec("Separator", ToneComponentCategory.LAYOUT, "Hairline horizontal or vertical divider"),
            ToneComponentSpec("Collapsible", ToneComponentCategory.LAYOUT, "Expandable disclosure panel", slots = listOf("default"), events = listOf("change"), bindableProps = listOf("open")),

            // ── 2. feedback (10) ───────────────────────────────────────────
            ToneComponentSpec("Alert", ToneComponentCategory.FEEDBACK, "Inline semantic feedback alert", slots = listOf("default"), events = listOf("dismiss")),
            ToneComponentSpec("Callout", ToneComponentCategory.FEEDBACK, "Semantic notice callout block", slots = listOf("default"), events = listOf("change"), bindableProps = listOf("open")),
            ToneComponentSpec("Banner", ToneComponentCategory.FEEDBACK, "Full-width top announcement strip", slots = listOf("default"), events = listOf("dismiss")),
            ToneComponentSpec("Badge", ToneComponentCategory.FEEDBACK, "Chromeless iconic status indicator or chip"),
            ToneComponentSpec("Progress", ToneComponentCategory.FEEDBACK, "Determinate or indeterminate progress bar"),
            ToneComponentSpec("Meter", ToneComponentCategory.FEEDBACK, "Scalar quota and capacity gauge"),
            ToneComponentSpec("Skeleton", ToneComponentCategory.FEEDBACK, "Loading geometry shimmer placeholder"),
            ToneComponentSpec("Kbd", ToneComponentCategory.FEEDBACK, "Keyboard shortcut keycap"),
            ToneComponentSpec("Avatar", ToneComponentCategory.FEEDBACK, "Identity and presence avatar"),
            ToneComponentSpec("StatusView", ToneComponentCategory.FEEDBACK, "Empty, loading, error, or success state view", slots = listOf("default")),

            // ── 3. input (10) ──────────────────────────────────────────────
            ToneComponentSpec("Form", ToneComponentCategory.INPUT, "Declarative validated form container", slots = listOf("default"), events = listOf("submit", "reset")),
            ToneComponentSpec("Button", ToneComponentCategory.INPUT, "6-variant Tone interactive button", events = listOf("press")),
            ToneComponentSpec("Input", ToneComponentCategory.INPUT, "Single-line text input", events = listOf("change", "clear"), bindableProps = listOf("value")),
            ToneComponentSpec("Textarea", ToneComponentCategory.INPUT, "Multi-line text area", events = listOf("change"), bindableProps = listOf("value")),
            ToneComponentSpec("Switch", ToneComponentCategory.INPUT, "Immediate boolean toggle switch", events = listOf("change"), bindableProps = listOf("checked")),
            ToneComponentSpec("Checkbox", ToneComponentCategory.INPUT, "Boolean or tri-state checkbox", events = listOf("change"), bindableProps = listOf("checked")),
            ToneComponentSpec("Slider", ToneComponentCategory.INPUT, "Continuous or range slider", events = listOf("change"), bindableProps = listOf("value")),
            ToneComponentSpec("ColorPicker", ToneComponentCategory.INPUT, "Wide-gamut HEX / RGB / OKLCH color picker", events = listOf("change", "formatChange"), bindableProps = listOf("value", "format")),
            ToneComponentSpec("Select", ToneComponentCategory.INPUT, "Single-choice dropdown selector", events = listOf("change"), bindableProps = listOf("value")),
            ToneComponentSpec("SegmentedControl", ToneComponentCategory.INPUT, "Compact mutually exclusive segmented switch", events = listOf("change"), bindableProps = listOf("value")),

            // ── 4. navigation (3) ──────────────────────────────────────────
            ToneComponentSpec("Tabs", ToneComponentCategory.NAVIGATION, "Tabbed navigation with slot panel routing", slots = listOf("default"), events = listOf("change"), bindableProps = listOf("value")),
            ToneComponentSpec("Accordion", ToneComponentCategory.NAVIGATION, "Multi-section progressive disclosure list", events = listOf("change"), bindableProps = listOf("value")),
            ToneComponentSpec("Breadcrumb", ToneComponentCategory.NAVIGATION, "Hierarchical location trail", events = listOf("navigate")),

            // ── 5. data (6) ────────────────────────────────────────────────
            ToneComponentSpec("KpiCard", ToneComponentCategory.DATA, "Metric card with tabular value and delta trend"),
            ToneComponentSpec("DataTable", ToneComponentCategory.DATA, "Structured sortable data table", events = listOf("rowClick", "sort")),
            ToneComponentSpec("VirtualDataGrid", ToneComponentCategory.DATA, "Virtualized high-volume data grid", events = listOf("rowClick", "sort", "select")),
            ToneComponentSpec("CodeBlock", ToneComponentCategory.DATA, "Monospace code block with language badge", events = listOf("copy")),
            ToneComponentSpec("Markdown", ToneComponentCategory.DATA, "Structured safe Markdown renderer", events = listOf("linkClick")),
            ToneComponentSpec("Timeline", ToneComponentCategory.DATA, "Chronological vertical activity timeline"),

            // ── 6. charts (11) ─────────────────────────────────────────────
            ToneComponentSpec("ChartCard", ToneComponentCategory.CHARTS, "Structured chart frame card", slots = listOf("default")),
            ToneComponentSpec("BarChart", ToneComponentCategory.CHARTS, "Vertical or horizontal grouped/stacked bar chart"),
            ToneComponentSpec("LineAreaChart", ToneComponentCategory.CHARTS, "Multi-series line and area chart"),
            ToneComponentSpec("DonutChart", ToneComponentCategory.CHARTS, "Donut / ring proportional breakdown chart"),
            ToneComponentSpec("Sparkline", ToneComponentCategory.CHARTS, "Compact inline trend sparkline"),
            ToneComponentSpec("BreakdownBar", ToneComponentCategory.CHARTS, "Horizontal proportional stacked bar"),
            ToneComponentSpec("ComboChart", ToneComponentCategory.CHARTS, "Combined bar and line overlay chart"),
            ToneComponentSpec("HeatmapGrid", ToneComponentCategory.CHARTS, "Calendar / activity intensity heatmap grid"),
            ToneComponentSpec("MatrixHeatmap", ToneComponentCategory.CHARTS, "2D row x column correlation matrix heatmap"),
            ToneComponentSpec("FunnelChart", ToneComponentCategory.CHARTS, "Conversion funnel stages visualization"),
            ToneComponentSpec("RadialGauge", ToneComponentCategory.CHARTS, "Arc radial quota/score gauge"),

            // ── 7. overlay (4) ─────────────────────────────────────────────
            ToneComponentSpec("Dialog", ToneComponentCategory.OVERLAY, "Overlay modal dialog", slots = listOf("default"), events = listOf("close"), bindableProps = listOf("open")),
            ToneComponentSpec("Sheet", ToneComponentCategory.OVERLAY, "Bottom or side sheet overlay", slots = listOf("default"), events = listOf("close"), bindableProps = listOf("open")),
            ToneComponentSpec("Drawer", ToneComponentCategory.OVERLAY, "Slide-over directional drawer", slots = listOf("default"), events = listOf("close"), bindableProps = listOf("open")),
            ToneComponentSpec("ConfirmDialog", ToneComponentCategory.OVERLAY, "Explicit confirm/cancel decision modal", events = listOf("confirm", "cancel"), bindableProps = listOf("open")),

            // ── 8. ai (9) ──────────────────────────────────────────────────
            ToneComponentSpec("ReasoningPanel", ToneComponentCategory.AI, "Collapsible AI reasoning trace panel", slots = listOf("default"), events = listOf("change"), bindableProps = listOf("open")),
            ToneComponentSpec("SourcesBar", ToneComponentCategory.AI, "Horizontal citation and source chips bar", events = listOf("select")),
            ToneComponentSpec("DiffViewer", ToneComponentCategory.AI, "Unified/split code diff viewer"),
            ToneComponentSpec("ToolTrace", ToneComponentCategory.AI, "Multi-step AI tool execution trace timeline"),
            ToneComponentSpec("ToolCallCard", ToneComponentCategory.AI, "Single tool invocation card with args/result", events = listOf("retry")),
            ToneComponentSpec("AgentPlanCard", ToneComponentCategory.AI, "Multi-step agent execution plan checklist"),
            ToneComponentSpec("TokenMeter", ToneComponentCategory.AI, "LLM token context and cost meter"),
            ToneComponentSpec("ApprovalCard", ToneComponentCategory.AI, "Human-in-the-loop approval card", events = listOf("approve", "reject")),
            ToneComponentSpec("ContextTray", ToneComponentCategory.AI, "Attached context items tray", events = listOf("remove", "select")),
        ).associateBy { it.name }

        public val StandardActions: Map<String, ToneActionSpec> = listOf(
            ToneActionSpec("setState", "Updates a shared state value at statePath.", ToneActionRisk.WRITE),
            ToneActionSpec("toggleState", "Inverts a boolean state value at statePath.", ToneActionRisk.WRITE),
            ToneActionSpec("resetState", "Resets a specific state path or full state snapshot.", ToneActionRisk.WRITE),
            ToneActionSpec("submitForm", "Validates and submits a declarative Form.", ToneActionRisk.WRITE),
            ToneActionSpec("notify", "Emits a host notification event.", ToneActionRisk.READ),
            ToneActionSpec("trackChange", "Reports reactive watch state transitions.", ToneActionRisk.READ),
            ToneActionSpec("navigate", "Navigates to a safe route or destination.", ToneActionRisk.READ),
            ToneActionSpec("openDialog", "Opens a dialog/sheet/drawer by statePath.", ToneActionRisk.WRITE),
            ToneActionSpec("closeDialog", "Closes a dialog/sheet/drawer by statePath.", ToneActionRisk.WRITE),
            ToneActionSpec("approveAction", "Approves a pending HITL approval request.", ToneActionRisk.WRITE),
            ToneActionSpec("rejectAction", "Rejects a pending HITL approval request.", ToneActionRisk.READ),
            ToneActionSpec("deleteResource", "Permanently deletes a host resource (requires approval).", ToneActionRisk.DESTRUCTIVE),
        ).associateBy { it.name }

        public val Standard: ToneCatalog = ToneCatalog()
    }
}
