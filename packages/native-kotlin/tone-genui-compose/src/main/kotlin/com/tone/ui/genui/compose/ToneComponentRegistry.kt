package com.tone.ui.genui.compose

import androidx.compose.runtime.Composable
import com.tone.ui.genui.core.ToneRendererRuntime
import com.tone.ui.genui.core.ToneSpecElement
import com.tone.ui.genui.core.asBooleanOrNull
import com.tone.ui.genui.core.asDoubleOrNull
import com.tone.ui.genui.core.asIntOrNull
import com.tone.ui.genui.core.asStringOrNull
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonObject

/**
 * Context delivered to every Tone GenUI `@Composable` component renderer.
 */
public data class ToneRenderContext(
    val elementKey: String,
    val element: ToneSpecElement,
    val props: JsonObject,
    val bindings: Map<String, (JsonElement) -> Unit>,
    val fieldError: String?,
    val emit: (eventName: String, payload: JsonObject?) -> Unit,
    val runtime: ToneRendererRuntime,
    val isStreaming: Boolean,
    val childrenIds: List<String>,
    val renderChild: @Composable (childId: String) -> Unit,
    val renderChildren: @Composable () -> Unit,
    val renderChildrenForSlot: @Composable (slotName: String?) -> Unit,
) {
    public fun bind(propName: String, value: JsonElement) {
        bindings[propName]?.invoke(value)
    }
}

public typealias ToneComponentRenderer = @Composable (ToneRenderContext) -> Unit

/**
 * Registry mapping Tone GenUI component names to Jetpack Compose `@Composable` renderers.
 * Ships with all 59 standard Tone GenUI components and supports custom component overrides/extensions.
 */
public class ToneComposeRegistry(
    private val renderers: Map<String, ToneComponentRenderer> = StandardRenderers,
) {
    public fun get(type: String): ToneComponentRenderer? = renderers[type]

    public fun has(type: String): Boolean = renderers.containsKey(type)

    public fun registeredTypes(): Set<String> = renderers.keys

    public fun withOverrides(overrides: Map<String, ToneComponentRenderer>): ToneComposeRegistry {
        if (overrides.isEmpty()) return this
        val merged = LinkedHashMap(renderers)
        merged.putAll(overrides)
        return ToneComposeRegistry(merged)
    }

    public fun register(type: String, renderer: ToneComponentRenderer): ToneComposeRegistry =
        withOverrides(mapOf(type to renderer))

    public companion object {
        public val StandardRenderers: Map<String, ToneComponentRenderer> = linkedMapOf(
            // 1. Layout (6)
            "Card" to { ctx -> ToneCardView(ctx) },
            "Stack" to { ctx -> ToneStackView(ctx) },
            "Text" to { ctx -> ToneTextView(ctx) },
            "Label" to { ctx -> ToneLabelView(ctx) },
            "Separator" to { ctx -> ToneSeparatorView(ctx) },
            "Collapsible" to { ctx -> ToneCollapsibleView(ctx) },

            // 2. Feedback (10)
            "Alert" to { ctx -> ToneAlertView(ctx) },
            "Callout" to { ctx -> ToneCalloutView(ctx) },
            "Banner" to { ctx -> ToneBannerView(ctx) },
            "Badge" to { ctx -> ToneBadgeView(ctx) },
            "Progress" to { ctx -> ToneProgressView(ctx) },
            "Meter" to { ctx -> ToneMeterView(ctx) },
            "Skeleton" to { ctx -> ToneSkeletonView(ctx) },
            "Kbd" to { ctx -> ToneKbdView(ctx) },
            "Avatar" to { ctx -> ToneAvatarView(ctx) },
            "StatusView" to { ctx -> ToneStatusView(ctx) },

            // 3. Input (10)
            "Form" to { ctx -> ToneFormView(ctx) },
            "Button" to { ctx -> ToneButtonView(ctx) },
            "Input" to { ctx -> ToneInputView(ctx) },
            "Textarea" to { ctx -> ToneTextareaView(ctx) },
            "Switch" to { ctx -> ToneSwitchView(ctx) },
            "Checkbox" to { ctx -> ToneCheckboxView(ctx) },
            "Slider" to { ctx -> ToneSliderView(ctx) },
            "ColorPicker" to { ctx -> ToneColorPickerView(ctx) },
            "Select" to { ctx -> ToneSelectView(ctx) },
            "SegmentedControl" to { ctx -> ToneSegmentedControlView(ctx) },

            // 4. Navigation (3)
            "Tabs" to { ctx -> ToneTabsView(ctx) },
            "Accordion" to { ctx -> ToneAccordionView(ctx) },
            "Breadcrumb" to { ctx -> ToneBreadcrumbView(ctx) },

            // 5. Data (6)
            "KpiCard" to { ctx -> ToneKpiCardView(ctx) },
            "DataTable" to { ctx -> ToneDataTableView(ctx) },
            "VirtualDataGrid" to { ctx -> ToneVirtualDataGridView(ctx) },
            "CodeBlock" to { ctx -> ToneCodeBlockView(ctx) },
            "Markdown" to { ctx -> ToneMarkdownView(ctx) },
            "Timeline" to { ctx -> ToneTimelineView(ctx) },

            // 6. Charts (11)
            "ChartCard" to { ctx -> ToneChartCardView(ctx) },
            "BarChart" to { ctx -> ToneBarChartView(ctx) },
            "LineAreaChart" to { ctx -> ToneLineAreaChartView(ctx) },
            "DonutChart" to { ctx -> ToneDonutChartView(ctx) },
            "Sparkline" to { ctx -> ToneSparklineView(ctx) },
            "BreakdownBar" to { ctx -> ToneBreakdownBarView(ctx) },
            "ComboChart" to { ctx -> ToneComboChartView(ctx) },
            "HeatmapGrid" to { ctx -> ToneHeatmapGridView(ctx) },
            "MatrixHeatmap" to { ctx -> ToneMatrixHeatmapView(ctx) },
            "FunnelChart" to { ctx -> ToneFunnelChartView(ctx) },
            "RadialGauge" to { ctx -> ToneRadialGaugeView(ctx) },

            // 7. Overlay (4)
            "Dialog" to { ctx -> ToneDialogView(ctx) },
            "Sheet" to { ctx -> ToneSheetView(ctx) },
            "Drawer" to { ctx -> ToneDrawerView(ctx) },
            "ConfirmDialog" to { ctx -> ToneConfirmDialogView(ctx) },

            // 8. AI (9)
            "ReasoningPanel" to { ctx -> ToneReasoningPanelView(ctx) },
            "SourcesBar" to { ctx -> ToneSourcesBarView(ctx) },
            "DiffViewer" to { ctx -> ToneDiffViewerView(ctx) },
            "ToolTrace" to { ctx -> ToneToolTraceView(ctx) },
            "ToolCallCard" to { ctx -> ToneToolCallCardView(ctx) },
            "AgentPlanCard" to { ctx -> ToneAgentPlanCardView(ctx) },
            "TokenMeter" to { ctx -> ToneTokenMeterView(ctx) },
            "ApprovalCard" to { ctx -> ToneApprovalCardView(ctx) },
            "ContextTray" to { ctx -> ToneContextTrayView(ctx) },
        )

        public val Standard: ToneComposeRegistry = ToneComposeRegistry(StandardRenderers)
    }
}

// ── Shared Null-Safe Prop Accessors ──────────────────────────────────────────

internal fun JsonObject.str(key: String, default: String? = null): String? =
    this[key].asStringOrNull() ?: default

internal fun JsonObject.bool(key: String, default: Boolean = false): Boolean =
    this[key].asBooleanOrNull() ?: default

internal fun JsonObject.dbl(key: String, default: Double? = null): Double? =
    this[key].asDoubleOrNull() ?: default

internal fun JsonObject.int(key: String, default: Int? = null): Int? =
    this[key].asIntOrNull() ?: default

internal fun JsonObject.arr(key: String): JsonArray =
    (this[key] as? JsonArray) ?: JsonArray(emptyList())

internal fun JsonObject.obj(key: String): JsonObject? =
    this[key] as? JsonObject

internal fun JsonObject.strList(key: String): List<String> =
    arr(key).mapNotNull { it.asStringOrNull() }

internal fun JsonObject.dblList(key: String): List<Double> =
    arr(key).mapNotNull { it.asDoubleOrNull() }
