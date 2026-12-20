package com.tone.ui.genui.compose

import androidx.compose.material3.Text
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.ui.ImageComposeScene
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.ToneCatalog
import com.tone.ui.genui.core.ToneRendererRuntime
import com.tone.ui.genui.core.ToneSpec
import com.tone.ui.genui.core.ToneSpecElement
import com.tone.ui.genui.core.jsonArr
import com.tone.ui.genui.core.jsonObj
import kotlinx.serialization.json.JsonPrimitive
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

class ToneComposeGenUITest {

    @Test
    fun composeRegistryCoversAll58StandardCatalogComponents() {
        val catalogNames = ToneCatalog.Standard.components.keys
        val composeNames = ToneComposeRegistry.Standard.registeredTypes()

        assertEquals(59, catalogNames.size)
        assertEquals(59, composeNames.size)
        assertEquals(catalogNames, composeNames, "Compose registry must match all 59 catalog components 1:1")
    }

    @Test
    fun composeRegistrySupportsCustomComponentOverridesAndExtensions() {
        val extended = ToneComposeRegistry.Standard.register("CustomBadge") { ctx ->
            Text(text = ctx.props.str("label") ?: "Custom")
        }
        assertTrue(extended.has("CustomBadge"))
        assertEquals(59, extended.registeredTypes().size)
    }

    @Test
    fun toneThemeTokensAlignWithPureNeutralAndMonotonicDarkElevation() {
        // Pure Architectural Neutral Light surface hierarchy (aligned with packages/tokens/src/schema/palettes.ts)
        assertEquals(androidx.compose.ui.graphics.Color(0xFFFFFFFF), ToneTokens.LightColors.bg)
        assertEquals(androidx.compose.ui.graphics.Color(0xFFF4F4F5), ToneTokens.LightColors.stage)
        assertEquals(androidx.compose.ui.graphics.Color(0xFFFAFAFA), ToneTokens.LightColors.subtle)
        assertEquals(androidx.compose.ui.graphics.Color(0xFFF4F4F5), ToneTokens.LightColors.recessed)
        assertEquals(androidx.compose.ui.graphics.Color(0xFFE8E8EB), ToneTokens.LightColors.border)
        assertEquals(ToneTokens.LightColors.bg, ToneLightExtendedColors.bg)
        assertEquals(ToneTokens.LightColors.surface, ToneLightExtendedColors.surface)
        assertEquals(ToneTokens.LightColors.stage, ToneLightExtendedColors.stage)

        // Strictly monotonic Dark luminance: bg < recessed < subtle < surface < popover < stage
        fun luma(c: androidx.compose.ui.graphics.Color): Float =
            0.2126f * c.red + 0.7152f * c.green + 0.0722f * c.blue

        val dark = ToneDarkExtendedColors
        assertTrue(luma(dark.bg) < luma(dark.recessed))
        assertTrue(luma(dark.recessed) < luma(dark.subtle))
        assertTrue(luma(dark.subtle) < luma(dark.surface))
        assertTrue(luma(dark.surface) < luma(dark.popover))
        assertTrue(luma(dark.popover) < luma(dark.stage))

        // Polarity discipline: colored semantic solids never pair with inverting onPrimary
        val dangerDark = resolveToneSemanticPalette("destructive", dark)
        assertEquals(dark.onDanger, dangerDark.onSolid)
        val warnLight = resolveToneSemanticPalette("warning", ToneLightExtendedColors)
        assertEquals(ToneLightExtendedColors.onWarning, warnLight.onSolid)

        // Concentric nested corner radius math
        assertEquals(10.dp, ToneTokens.Radius.concentricRadius(16.dp, 6.dp))
        assertEquals(2.dp, ToneTokens.Radius.concentricRadius(4.dp, 6.dp))
    }

    @Test
    fun rendersAll58ComponentsHeadlesslyInLightAndDarkComposeScenes() {
        val elements = LinkedHashMap<String, ToneSpecElement>()
        val childIds = mutableListOf<String>()

        fun addNode(id: String, type: String, props: kotlinx.serialization.json.JsonObject = jsonObj(), children: List<String>? = null, slot: String? = null) {
            elements[id] = ToneSpecElement(type = type, props = props, children = children, slot = slot)
            if (slot == null) childIds.add(id)
        }

        // Layout (6)
        addNode("n-card", "Card", jsonObj("title" to JsonPrimitive("Overview"), "description" to JsonPrimitive("Card body")))
        addNode("n-stack", "Stack", jsonObj("direction" to JsonPrimitive("horizontal"), "gap" to JsonPrimitive("sm")))
        addNode("n-text", "Text", jsonObj("content" to JsonPrimitive("Tone GenUI Compose"), "variant" to JsonPrimitive("heading")))
        addNode("n-label", "Label", jsonObj("text" to JsonPrimitive("API Key"), "required" to JsonPrimitive(true)))
        addNode("n-sep", "Separator", jsonObj("label" to JsonPrimitive("Section")))
        addNode("n-col", "Collapsible", jsonObj("trigger" to JsonPrimitive("Advanced"), "defaultOpen" to JsonPrimitive(true)))

        // Feedback (10)
        addNode("n-alert", "Alert", jsonObj("tone" to JsonPrimitive("info"), "title" to JsonPrimitive("Heads up"), "message" to JsonPrimitive("All green")))
        addNode("n-callout", "Callout", jsonObj("tone" to JsonPrimitive("ai"), "title" to JsonPrimitive("Rationale"), "message" to JsonPrimitive("Pure static")))
        addNode("n-banner", "Banner", jsonObj("tone" to JsonPrimitive("warning"), "title" to JsonPrimitive("Maintenance")))
        addNode("n-badge", "Badge", jsonObj("label" to JsonPrimitive("Active"), "tone" to JsonPrimitive("success")))
        addNode("n-progress", "Progress", jsonObj("value" to JsonPrimitive(72), "label" to JsonPrimitive("Build"), "showValue" to JsonPrimitive(true)))
        addNode("n-meter", "Meter", jsonObj("value" to JsonPrimitive(64), "label" to JsonPrimitive("Quota"), "segments" to JsonPrimitive(10)))
        addNode("n-skel", "Skeleton", jsonObj("variant" to JsonPrimitive("text"), "lines" to JsonPrimitive(2)))
        addNode("n-kbd", "Kbd", jsonObj("keys" to JsonPrimitive("⌘K")))
        addNode("n-avatar", "Avatar", jsonObj("name" to JsonPrimitive("Ada Lovelace"), "status" to JsonPrimitive("online")))
        addNode("n-status", "StatusView", jsonObj("status" to JsonPrimitive("success"), "title" to JsonPrimitive("Deployed")))

        // Input (9)
        addNode("n-form", "Form", jsonObj("title" to JsonPrimitive("Config"), "submitLabel" to JsonPrimitive("Save")))
        addNode("n-btn", "Button", jsonObj("label" to JsonPrimitive("Deploy"), "variant" to JsonPrimitive("primary")))
        addNode("n-input", "Input", jsonObj("label" to JsonPrimitive("Name"), "value" to jsonObj("\$bindState" to JsonPrimitive("/name"))))
        addNode("n-ta", "Textarea", jsonObj("label" to JsonPrimitive("Notes"), "value" to JsonPrimitive("Release v1.1"), "showCount" to JsonPrimitive(true)))
        addNode("n-switch", "Switch", jsonObj("label" to JsonPrimitive("Canary"), "checked" to JsonPrimitive(true)))
        addNode("n-check", "Checkbox", jsonObj("label" to JsonPrimitive("Approve"), "checked" to JsonPrimitive(true)))
        addNode("n-slider", "Slider", jsonObj("label" to JsonPrimitive("Traffic %"), "value" to JsonPrimitive(25)))
        addNode("n-color-picker", "ColorPicker", jsonObj("label" to JsonPrimitive("Accent"), "value" to JsonPrimitive("#F76B15"), "defaultFormat" to JsonPrimitive("hex")))
        addNode("n-select", "Select", jsonObj("label" to JsonPrimitive("Region"), "value" to JsonPrimitive("us"), "options" to jsonArr(jsonObj("value" to JsonPrimitive("us"), "label" to JsonPrimitive("US West")))))
        addNode("n-seg", "SegmentedControl", jsonObj("value" to JsonPrimitive("day"), "options" to jsonArr(jsonObj("value" to JsonPrimitive("day"), "label" to JsonPrimitive("Day")), jsonObj("value" to JsonPrimitive("week"), "label" to JsonPrimitive("Week")))))

        // Navigation (3) — with Tabs slot panel routing!
        elements["tab-panel-a"] = ToneSpecElement(type = "Text", props = jsonObj("content" to JsonPrimitive("Overview Tab Panel")), slot = "overview")
        elements["tab-panel-b"] = ToneSpecElement(type = "Text", props = jsonObj("content" to JsonPrimitive("Logs Tab Panel")), slot = "logs")
        addNode(
            "n-tabs",
            "Tabs",
            jsonObj(
                "defaultValue" to JsonPrimitive("overview"),
                "items" to jsonArr(
                    jsonObj("value" to JsonPrimitive("overview"), "label" to JsonPrimitive("Overview")),
                    jsonObj("value" to JsonPrimitive("logs"), "label" to JsonPrimitive("Logs"), "badge" to JsonPrimitive(3)),
                ),
            ),
            children = listOf("tab-panel-a", "tab-panel-b"),
        )
        addNode("n-acc", "Accordion", jsonObj("items" to jsonArr(jsonObj("id" to JsonPrimitive("q1"), "title" to JsonPrimitive("FAQ"), "content" to JsonPrimitive("Answer")))))
        addNode("n-bc", "Breadcrumb", jsonObj("items" to jsonArr(jsonObj("label" to JsonPrimitive("Home"), "href" to JsonPrimitive("/")), jsonObj("label" to JsonPrimitive("GenUI")))))

        // Data (6)
        addNode("n-kpi", "KpiCard", jsonObj("label" to JsonPrimitive("Latency"), "value" to JsonPrimitive("42ms"), "delta" to JsonPrimitive("-8%"), "sparkline" to jsonArr(JsonPrimitive(50), JsonPrimitive(46), JsonPrimitive(42))))
        addNode("n-table", "DataTable", jsonObj("columns" to jsonArr(JsonPrimitive("svc"), JsonPrimitive("p99")), "rows" to jsonArr(jsonObj("svc" to JsonPrimitive("api"), "p99" to JsonPrimitive(18)))))
        addNode("n-vgrid", "VirtualDataGrid", jsonObj("height" to JsonPrimitive(160), "columns" to jsonArr(JsonPrimitive("id"), JsonPrimitive("status")), "rows" to jsonArr(jsonObj("id" to JsonPrimitive("r1"), "status" to JsonPrimitive("ok")))))
        addNode("n-code", "CodeBlock", jsonObj("language" to JsonPrimitive("kotlin"), "code" to JsonPrimitive("val x = 42")))
        addNode("n-md", "Markdown", jsonObj("content" to JsonPrimitive("## Heading\n- **Bold** `code` [Safe](https://tone.dev)")))
        addNode("n-tl", "Timeline", jsonObj("items" to jsonArr(jsonObj("title" to JsonPrimitive("Started"), "timestamp" to JsonPrimitive("10:00"), "tone" to JsonPrimitive("success")))))

        // Charts (11)
        addNode("n-ccard", "ChartCard", jsonObj("title" to JsonPrimitive("Analytics"), "badge" to JsonPrimitive("7d")))
        addNode("n-bar", "BarChart", jsonObj("data" to jsonArr(jsonObj("label" to JsonPrimitive("Mon"), "value" to JsonPrimitive(12)), jsonObj("label" to JsonPrimitive("Tue"), "value" to JsonPrimitive(28)))))
        addNode("n-line", "LineAreaChart", jsonObj("data" to jsonArr(JsonPrimitive(10), JsonPrimitive(24), JsonPrimitive(18), JsonPrimitive(35))))
        addNode("n-donut", "DonutChart", jsonObj("centerLabel" to JsonPrimitive("Total"), "data" to jsonArr(jsonObj("label" to JsonPrimitive("Web"), "value" to JsonPrimitive(60)), jsonObj("label" to JsonPrimitive("Native"), "value" to JsonPrimitive(40)))))
        addNode("n-spark", "Sparkline", jsonObj("data" to jsonArr(JsonPrimitive(4), JsonPrimitive(9), JsonPrimitive(7), JsonPrimitive(14))))
        addNode("n-bbar", "BreakdownBar", jsonObj("segments" to jsonArr(jsonObj("label" to JsonPrimitive("OK"), "value" to JsonPrimitive(85)), jsonObj("label" to JsonPrimitive("Err"), "value" to JsonPrimitive(15)))))
        addNode("n-combo", "ComboChart", jsonObj("data" to jsonArr(jsonObj("bar" to JsonPrimitive(20), "line" to JsonPrimitive(5)), jsonObj("bar" to JsonPrimitive(35), "line" to JsonPrimitive(9)))))
        addNode("n-hgrid", "HeatmapGrid", jsonObj("columns" to JsonPrimitive(7), "data" to jsonArr(JsonPrimitive(0), JsonPrimitive(2), JsonPrimitive(5), JsonPrimitive(9), JsonPrimitive(4), JsonPrimitive(1), JsonPrimitive(7))))
        addNode("n-mheat", "MatrixHeatmap", jsonObj("rows" to jsonArr(JsonPrimitive("R1"), JsonPrimitive("R2")), "columns" to jsonArr(JsonPrimitive("C1"), JsonPrimitive("C2")), "data" to jsonArr(jsonArr(JsonPrimitive(0.2), JsonPrimitive(0.9)), jsonArr(JsonPrimitive(0.7), JsonPrimitive(0.4)))))
        addNode("n-funnel", "FunnelChart", jsonObj("stages" to jsonArr(jsonObj("label" to JsonPrimitive("Visit"), "value" to JsonPrimitive(1000)), jsonObj("label" to JsonPrimitive("Signup"), "value" to JsonPrimitive(320)))))
        addNode("n-gauge", "RadialGauge", jsonObj("label" to JsonPrimitive("Score"), "value" to JsonPrimitive(84)))

        // Overlay (4 — inline=true for headless scene rendering)
        addNode("n-dlg", "Dialog", jsonObj("title" to JsonPrimitive("Details"), "open" to JsonPrimitive(true), "inline" to JsonPrimitive(true)))
        addNode("n-sheet", "Sheet", jsonObj("title" to JsonPrimitive("Filters"), "open" to JsonPrimitive(true), "inline" to JsonPrimitive(true)))
        addNode("n-drawer", "Drawer", jsonObj("title" to JsonPrimitive("Inspector"), "open" to JsonPrimitive(true), "inline" to JsonPrimitive(true)))
        addNode("n-confirm", "ConfirmDialog", jsonObj("title" to JsonPrimitive("Delete?"), "destructive" to JsonPrimitive(true), "open" to JsonPrimitive(true), "inline" to JsonPrimitive(true)))

        // AI (9)
        addNode("n-reason", "ReasoningPanel", jsonObj("title" to JsonPrimitive("Thinking"), "steps" to jsonArr(JsonPrimitive("Inspect state"), JsonPrimitive("Emit patch")), "defaultOpen" to JsonPrimitive(true)))
        addNode("n-sources", "SourcesBar", jsonObj("sources" to jsonArr(jsonObj("title" to JsonPrimitive("Spec"), "domain" to JsonPrimitive("tone.dev"), "url" to JsonPrimitive("https://tone.dev")))))
        addNode("n-diff", "DiffViewer", jsonObj("filename" to JsonPrimitive("Main.kt"), "diff" to JsonPrimitive("-val old = 1\n+val next = 2")))
        addNode("n-trace", "ToolTrace", jsonObj("steps" to jsonArr(jsonObj("name" to JsonPrimitive("search"), "status" to JsonPrimitive("success"), "durationMs" to JsonPrimitive(38)))))
        addNode("n-tcard", "ToolCallCard", jsonObj("name" to JsonPrimitive("deploy"), "status" to JsonPrimitive("success"), "args" to jsonObj("env" to JsonPrimitive("prod"))))
        addNode("n-plan", "AgentPlanCard", jsonObj("steps" to jsonArr(jsonObj("title" to JsonPrimitive("Compile"), "status" to JsonPrimitive("completed")), jsonObj("title" to JsonPrimitive("Test"), "status" to JsonPrimitive("in_progress")))))
        addNode("n-token", "TokenMeter", jsonObj("used" to JsonPrimitive(24500), "limit" to JsonPrimitive(128000), "costUsd" to JsonPrimitive(0.0412)))
        addNode("n-approve", "ApprovalCard", jsonObj("action" to JsonPrimitive("deleteResource"), "risk" to JsonPrimitive("destructive"), "description" to JsonPrimitive("Permanent action")))
        addNode("n-ctx", "ContextTray", jsonObj("items" to jsonArr(jsonObj("id" to JsonPrimitive("f1"), "label" to JsonPrimitive("ToneSpec.kt"), "kind" to JsonPrimitive("file")))))

        elements["root-all"] = ToneSpecElement(type = "Stack", props = jsonObj("direction" to JsonPrimitive("vertical")), children = childIds)

        val spec = ToneSpec(root = "root-all", elements = elements, state = jsonObj("name" to JsonPrimitive("Tone")))
        assertTrue(ToneCatalog.Standard.validateSpec(spec).isOk)

        // Render in both Light and Dark headless Compose scenes (verifies zero runtime Compose crashes across all 58 components!)
        for (darkMode in listOf(false, true)) {
            val runtime = ToneRendererRuntime(initialSpec = spec)
            val scene = ImageComposeScene(width = 800, height = 1200) {
                ToneTheme(darkTheme = darkMode) {
                    ToneSpecView(runtime = runtime)
                }
            }
            val bitmap = scene.render()
            assertEquals(800, bitmap.width)
            assertEquals(1200, bitmap.height)
            scene.close()
        }
    }

    @Test
    fun rendersStreamingPartialRepeatAndCycleFallbackGracefully() {
        // Streaming partial tree with unarrived child silently skips without crash
        val partialSpec = ToneSpec(
            root = "card",
            state = jsonObj(
                "tasks" to jsonArr(
                    jsonObj("id" to JsonPrimitive("t1"), "title" to JsonPrimitive("Build core")),
                    jsonObj("id" to JsonPrimitive("t2"), "title" to JsonPrimitive("Render charts")),
                )
            ),
            elements = mapOf(
                "card" to ToneSpecElement(type = "Card", props = jsonObj("title" to JsonPrimitive("Tasks")), children = listOf("task-row", "not-arrived-yet")),
                "task-row" to ToneSpecElement(
                    type = "Text",
                    props = jsonObj("content" to jsonObj("\$template" to JsonPrimitive("#\${\$index}: \${\$item/title}"))),
                    repeat = com.tone.ui.genui.core.RepeatSpec(statePath = "/tasks", key = "id"),
                ),
            ),
        )
        val streamingRuntime = ToneRendererRuntime(initialSpec = partialSpec, initialStreaming = true)
        val streamScene = ImageComposeScene(width = 600, height = 400) {
            ToneTheme(darkTheme = false) {
                ToneSpecView(runtime = streamingRuntime)
            }
        }
        val streamBmp = streamScene.render()
        assertEquals(600, streamBmp.width)
        streamScene.close()

        // Cycle renders blocked fallback card safely without StackOverflowError
        val cyclicSpec = ToneSpec(
            root = "a",
            elements = mapOf(
                "a" to ToneSpecElement(type = "Stack", children = listOf("b")),
                "b" to ToneSpecElement(type = "Stack", children = listOf("a")),
            ),
        )
        val cyclicScene = ImageComposeScene(width = 600, height = 400) {
            ToneTheme(darkTheme = true) {
                ToneSpecView(spec = cyclicSpec)
            }
        }
        val cyclicBmp = cyclicScene.render()
        assertEquals(600, cyclicBmp.width)
        cyclicScene.close()
    }

    @Test
    fun rendersSkeletonVariantsInLightDarkRtlAndInspectionMode() {
        val spec = ToneSpec(
            root = "skel-root",
            elements = mapOf(
                "skel-root" to ToneSpecElement(
                    type = "Stack",
                    props = jsonObj("direction" to JsonPrimitive("vertical"), "gap" to JsonPrimitive("sm")),
                    children = listOf("s-default", "s-default-full", "s-text", "s-circle", "s-pill"),
                ),
                "s-default" to ToneSpecElement(type = "Skeleton", props = jsonObj("variant" to JsonPrimitive("default"))),
                "s-default-full" to ToneSpecElement(
                    type = "Skeleton",
                    props = jsonObj("variant" to JsonPrimitive("default"), "rounded" to JsonPrimitive("full")),
                ),
                "s-text" to ToneSpecElement(
                    type = "Skeleton",
                    props = jsonObj("variant" to JsonPrimitive("text"), "lines" to JsonPrimitive(6)),
                ),
                "s-circle" to ToneSpecElement(type = "Skeleton", props = jsonObj("variant" to JsonPrimitive("circle"))),
                "s-pill" to ToneSpecElement(type = "Skeleton", props = jsonObj("variant" to JsonPrimitive("pill"))),
            ),
        )
        assertTrue(ToneCatalog.Standard.validateSpec(spec).isOk)

        val configs = listOf(
            Triple(false, LayoutDirection.Ltr, false),
            Triple(true, LayoutDirection.Rtl, false),
            Triple(false, LayoutDirection.Ltr, true),
        )
        for ((darkMode, layoutDir, inspectionMode) in configs) {
            val scene = ImageComposeScene(width = 480, height = 400) {
                CompositionLocalProvider(
                    LocalLayoutDirection provides layoutDir,
                    LocalInspectionMode provides inspectionMode,
                ) {
                    ToneTheme(darkTheme = darkMode) {
                        ToneSpecView(spec = spec)
                    }
                }
            }
            val bitmap = scene.render()
            assertEquals(480, bitmap.width)
            assertEquals(400, bitmap.height)
            scene.close()
        }
    }
}
