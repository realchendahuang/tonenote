package com.tone.ui.genui.core

import kotlinx.coroutines.test.runTest
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue

class ToneGenUICoreTest {

    // ── 1. 58-Component Catalog & Extension ──────────────────────────────────

    @Test
    fun standardCatalogContainsAll58ComponentsAcross8Categories() {
        val catalog = ToneCatalog.Standard
        assertEquals(59, catalog.components.size)

        val expectedByCategory = mapOf(
            ToneComponentCategory.LAYOUT to listOf("Card", "Stack", "Text", "Label", "Separator", "Collapsible"),
            ToneComponentCategory.FEEDBACK to listOf("Alert", "Callout", "Banner", "Badge", "Progress", "Meter", "Skeleton", "Kbd", "Avatar", "StatusView"),
            ToneComponentCategory.INPUT to listOf("Form", "Button", "Input", "Textarea", "Switch", "Checkbox", "Slider", "ColorPicker", "Select", "SegmentedControl"),
            ToneComponentCategory.NAVIGATION to listOf("Tabs", "Accordion", "Breadcrumb"),
            ToneComponentCategory.DATA to listOf("KpiCard", "DataTable", "VirtualDataGrid", "CodeBlock", "Markdown", "Timeline"),
            ToneComponentCategory.CHARTS to listOf("ChartCard", "BarChart", "LineAreaChart", "DonutChart", "Sparkline", "BreakdownBar", "ComboChart", "HeatmapGrid", "MatrixHeatmap", "FunnelChart", "RadialGauge"),
            ToneComponentCategory.OVERLAY to listOf("Dialog", "Sheet", "Drawer", "ConfirmDialog"),
            ToneComponentCategory.AI to listOf("ReasoningPanel", "SourcesBar", "DiffViewer", "ToolTrace", "ToolCallCard", "AgentPlanCard", "TokenMeter", "ApprovalCard", "ContextTray"),
        )

        for ((category, names) in expectedByCategory) {
            val actual = catalog.componentsByCategory(category).map { it.name }
            assertEquals(names.size, actual.size, "Category $category count mismatch")
            assertEquals(names.toSet(), actual.toSet(), "Category $category component names mismatch")
        }
    }

    @Test
    fun catalogExtendImmutablyAddsOverridesAndRemoves() {
        val custom = ToneCatalog.Standard.extend(
            name = "Custom App Catalog",
            addComponents = listOf(
                ToneComponentSpec("StockTicker", ToneComponentCategory.DATA, "Live equity ticker"),
            ),
            removeComponents = setOf("Kbd"),
            addActions = listOf(
                ToneActionSpec("placeOrder", "Places an order", ToneActionRisk.DESTRUCTIVE),
            ),
            addFunctions = mapOf(
                "doubleIt" to { args -> JsonPrimitive((args.firstOrNull().asDoubleOrNull() ?: 0.0) * 2.0) },
            ),
        )

        assertTrue(custom.hasComponent("StockTicker"))
        assertFalse(custom.hasComponent("Kbd"))
        assertEquals(59, custom.components.size) // +1 -1
        assertEquals(ToneActionRisk.DESTRUCTIVE, custom.getActionRisk("placeOrder"))
        assertEquals(JsonPrimitive(14.0), custom.functions.invoke("doubleIt", listOf(JsonPrimitive(7))))

        // Standard catalog stays unmodified
        assertFalse(ToneCatalog.Standard.hasComponent("StockTicker"))
        assertTrue(ToneCatalog.Standard.hasComponent("Kbd"))
    }

    // ── 2. RFC 6901 Pointer, Prototype Protection & RFC 6902 Patch ───────────

    @Test
    fun jsonPointerBlocksPrototypePollutionSegments() {
        assertFailsWith<SecurityException> { parseJsonPointer("/__proto__/polluted") }
        assertFailsWith<SecurityException> { parseJsonPointer("/user/constructor/name") }
        assertFailsWith<SecurityException> { parseJsonPointer("/a/prototype/b") }
        assertFailsWith<IllegalArgumentException> { parseJsonPointer("relative/path") }

        assertEquals(listOf("a/b", "c~d"), parseJsonPointer("/a~1b/c~0d"))
    }

    @Test
    fun rfc6902PatchAppliesAddReplaceRemoveAndAppendsChildren() {
        val patches = parseSpecPatchLines(
            """
            // Comment line ignored
            {"op":"add","path":"/root","value":"root-card"}
            {"op":"add","path":"/elements/root-card","value":{"type":"Card","props":{"title":"Release"}}}
            {"op":"add","path":"/elements/title-txt","value":{"type":"Text","props":{"content":"v1.0"}}}
            {"op":"add","path":"/elements/root-card/children/-","value":"title-txt"}
            {"op":"replace","path":"/elements/title-txt/props/content","value":"v1.1"}
            {"op":"add","path":"/state","value":{"count":1,"temp":"drop"}}
            {"op":"remove","path":"/state/temp"}
            """.trimIndent()
        )
        val spec = applySpecPatches(ToneSpec.Empty, patches)
        assertEquals("root-card", spec.root)
        assertEquals(listOf("title-txt"), spec.elements["root-card"]?.children)
        assertEquals("v1.1", spec.elements["title-txt"]?.props?.get("content").asStringOrNull())
        assertEquals(1, spec.state?.get("count").asIntOrNull())
        assertNull(spec.state?.get("temp"))
    }

    // ── 3. Streaming Parser: Arbitrary Chunking Convergence & Error Isolation ─

    @Test
    fun streamParserConvergesIdenticallyAcrossArbitraryChunkSizes() {
        val payload = """
            Here is your live metrics summary:

            ```tone-ui
            {"op":"add","path":"/root","value":"root"}
            {"op":"add","path":"/elements/root","value":{"type":"Card","props":{"title":"Metrics"}}}
            {"op":"add","path":"/elements/kpi","value":{"type":"KpiCard","props":{"label":"MRR","value":"$42k"}}}
            {"op":"add","path":"/elements/root/children/-","value":"kpi"}
            {"op":"add","path":"/state","value":{"region":"us-west"}}
            ```

            Let me know if you want a breakdown.
        """.trimIndent()

        fun parseWithChunkSize(step: Int): ToneStreamSnapshot {
            val parser = ToneStreamParser()
            var i = 0
            while (i < payload.length) {
                val end = (i + step).coerceAtMost(payload.length)
                parser.feed(payload.substring(i, end))
                i = end
            }
            return parser.finish()
        }

        val whole = parseWithChunkSize(payload.length)
        for (chunkSize in listOf(1, 2, 3, 7, 19, 53)) {
            val streamed = parseWithChunkSize(chunkSize)
            assertEquals(whole.spec, streamed.spec, "Spec diverged for chunkSize=$chunkSize")
            assertEquals(whole.segments, streamed.segments, "Segments diverged for chunkSize=$chunkSize")
            assertEquals(0, streamed.diagnostics.size)
            assertEquals(5, streamed.appliedPatches)
        }

        assertEquals(3, whole.segments.size)
        assertTrue(whole.segments[0] is ToneStreamSegment.Markdown)
        assertTrue(whole.segments[1] is ToneStreamSegment.Spec)
        assertTrue(whole.segments[2] is ToneStreamSegment.Markdown)
        assertEquals("root", whole.spec.root)
        assertEquals(listOf("kpi"), whole.spec.elements["root"]?.children)
    }

    @Test
    fun streamParserIsolatesSingleLineErrorsWithoutAbortingStream() {
        val stream = """
            {"op":"add","path":"/root","value":"card"}
            {broken json line that should be isolated}
            {"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Resilient"}}}
            {"op":"remove","path":"/elements/does_not_exist"}
            {"op":"add","path":"/elements/t1","value":{"type":"Text","props":{"content":"Still alive"}}}
            {"op":"add","path":"/elements/card/children/-","value":"t1"}
        """.trimIndent()

        val parser = ToneStreamParser()
        for (ch in stream) {
            parser.feed(ch.toString())
        }
        val finalSnap = parser.finish()

        assertEquals(2, finalSnap.diagnostics.size)
        assertEquals("card", finalSnap.spec.root)
        assertEquals("Resilient", finalSnap.spec.elements["card"]?.props?.get("title").asStringOrNull())
        assertEquals("Still alive", finalSnap.spec.elements["t1"]?.props?.get("content").asStringOrNull())
        assertEquals(listOf("t1"), finalSnap.spec.elements["card"]?.children)
    }

    @Test
    fun streamParserHandlesPrettyPrintedFullJsonSpec() {
        val pretty = """
            {
              "root": "root-stack",
              "state": { "ok": true },
              "elements": {
                "root-stack": {
                  "type": "Stack",
                  "props": { "direction": "vertical" },
                  "children": ["msg"]
                },
                "msg": {
                  "type": "Text",
                  "props": { "content": "Hello" }
                }
              }
            }
        """.trimIndent()

        val parser = ToneStreamParser()
        var idx = 0
        while (idx < pretty.length) {
            parser.feed(pretty.substring(idx, (idx + 5).coerceAtMost(pretty.length)))
            idx += 5
        }
        val snap = parser.finish()
        assertEquals(0, snap.diagnostics.size)
        assertEquals("root-stack", snap.spec.root)
        assertEquals("Hello", snap.spec.elements["msg"]?.props?.get("content").asStringOrNull())
    }

    // ── 4. Security Intercepts: URLs, Forbidden Props, Cycles, Depth & Budget ─

    @Test
    fun safeUrlAllowlistBlocksDangerousSchemesAndControlCharBypasses() {
        assertTrue(isSafeCatalogUrl("https://tonenote.chendahuang.com/docs"))
        assertTrue(isSafeCatalogUrl("http://localhost:3000"))
        assertTrue(isSafeCatalogUrl("mailto:team@example.com"))
        assertTrue(isSafeCatalogUrl("tel:+15551234567"))
        assertTrue(isSafeCatalogUrl("/settings/profile"))
        assertTrue(isSafeCatalogUrl("#section-2"))
        assertTrue(isSafeCatalogUrl("./relative"))
        assertTrue(isSafeCatalogUrl("../parent"))
        assertTrue(isSafeCatalogUrl(""))

        assertFalse(isSafeCatalogUrl("javascript:alert(1)"))
        assertFalse(isSafeCatalogUrl("JAVASCRIPT:alert(1)"))
        assertFalse(isSafeCatalogUrl("java\tscript:alert(1)"))
        assertFalse(isSafeCatalogUrl("java\u0000script:alert(1)"))
        assertFalse(isSafeCatalogUrl("data:text/html,<script>alert(1)</script>"))
        assertFalse(isSafeCatalogUrl("vbscript:msgbox(1)"))
        assertFalse(isSafeCatalogUrl("//evil.example.com/phish"))
    }

    @Test
    fun forbiddenPropKeysAndInlineEventHandlersAreBlocked() {
        for (badKey in FORBIDDEN_PROP_KEYS) {
            val props = JsonObject(mapOf(badKey to JsonPrimitive("x")))
            assertNotNull(findForbiddenPropViolation(props), "Should block $badKey")
        }
        assertNotNull(findForbiddenPropViolation(jsonObj("onClick" to JsonPrimitive("alert(1)"))))
        assertNotNull(findForbiddenPropViolation(jsonObj("href" to JsonPrimitive("javascript:void(0)"))))
        assertNull(findForbiddenPropViolation(jsonObj("label" to JsonPrimitive("Safe"), "href" to JsonPrimitive("https://example.com"))))
    }

    @Test
    fun catalogValidatorDetectsCyclesDepthBudgetAndStreamingMissingChildren() {
        // Streaming tolerates missing child; finalized reports MISSING_ELEMENT
        val partialSpec = ToneSpec(
            root = "card",
            elements = mapOf(
                "card" to ToneSpecElement(type = "Card", children = listOf("pending-child")),
            ),
        )
        assertTrue(ToneCatalog.Standard.validateSpec(partialSpec, isStreaming = true).isOk)
        val finalized = ToneCatalog.Standard.validateSpec(partialSpec, isStreaming = false)
        assertTrue(finalized is ToneValidationResult.Err && finalized.code == ToneValidationCode.MISSING_ELEMENT)

        // Cycle detection
        val cyclicSpec = ToneSpec(
            root = "a",
            elements = mapOf(
                "a" to ToneSpecElement(type = "Stack", children = listOf("b")),
                "b" to ToneSpecElement(type = "Stack", children = listOf("a")),
            ),
        )
        val cycleRes = ToneCatalog.Standard.validateSpec(cyclicSpec)
        assertTrue(cycleRes is ToneValidationResult.Err && cycleRes.code == ToneValidationCode.CYCLE_DETECTED)

        // Depth > MAX_SPEC_DEPTH (32)
        val deepElements = LinkedHashMap<String, ToneSpecElement>()
        for (i in 0..MAX_SPEC_DEPTH + 2) {
            val child = if (i < MAX_SPEC_DEPTH + 2) listOf("n${i + 1}") else null
            deepElements["n$i"] = ToneSpecElement(type = "Stack", children = child)
        }
        val deepRes = ToneCatalog.Standard.validateSpec(ToneSpec(root = "n0", elements = deepElements))
        assertTrue(deepRes is ToneValidationResult.Err && deepRes.code == ToneValidationCode.INVALID_SPEC)

        // Node budget > MAX_RENDER_NODES (500) via diamond DAG
        val dagElements = LinkedHashMap<String, ToneSpecElement>()
        for (i in 0 until 10) {
            dagElements["d$i"] = ToneSpecElement(type = "Stack", children = listOf("d${i + 1}", "d${i + 1}"))
        }
        dagElements["d10"] = ToneSpecElement(type = "Text", props = jsonObj("content" to JsonPrimitive("leaf")))
        val dagRes = ToneCatalog.Standard.validateSpec(ToneSpec(root = "d0", elements = dagElements))
        assertTrue(dagRes is ToneValidationResult.Err && dagRes.code == ToneValidationCode.INVALID_SPEC)
    }

    // ── 5. All 18 Built-in Whitelisted Pure Functions ────────────────────────

    @Test
    fun all18BuiltinPureFunctionsWorkDeterministically() {
        val fns = ToneFunctionRegistry.Builtin
        assertEquals(18, fns.names().size)

        val items = jsonArr(
            jsonObj("name" to JsonPrimitive("B"), "score" to JsonPrimitive(20), "active" to JsonPrimitive(true)),
            jsonObj("name" to JsonPrimitive("A"), "score" to JsonPrimitive(10), "active" to JsonPrimitive(false)),
            jsonObj("name" to JsonPrimitive("C"), "score" to JsonPrimitive(30), "active" to JsonPrimitive(true)),
        )
        val nums = jsonArr(JsonPrimitive(10), JsonPrimitive(20), JsonPrimitive(30))

        // 1. count
        assertEquals(3, fns.invoke("count", listOf(items)).asIntOrNull())
        // 2. sum
        assertEquals(60.0, fns.invoke("sum", listOf(items, JsonPrimitive("/score"))).asDoubleOrNull())
        // 3. avg
        assertEquals(20.0, fns.invoke("avg", listOf(nums)).asDoubleOrNull())
        // 4. min
        assertEquals(10.0, fns.invoke("min", listOf(items, JsonPrimitive("/score"))).asDoubleOrNull())
        // 5. max
        assertEquals(30.0, fns.invoke("max", listOf(items, JsonPrimitive("/score"))).asDoubleOrNull())
        // 6. first
        assertEquals("B", (fns.invoke("first", listOf(items)) as JsonObject)["name"].asStringOrNull())
        // 7. last
        assertEquals("C", (fns.invoke("last", listOf(items)) as JsonObject)["name"].asStringOrNull())
        // 8. filter
        val filtered = fns.invoke("filter", listOf(items, JsonPrimitive("/score"), JsonPrimitive("gt"), JsonPrimitive(15))) as JsonArray
        assertEquals(2, filtered.size)
        // 9. sort
        val sorted = fns.invoke("sort", listOf(items, JsonPrimitive("/name"), JsonPrimitive("asc"))) as JsonArray
        assertEquals("A", (sorted[0] as JsonObject)["name"].asStringOrNull())
        // 10. round
        assertEquals(3.14, fns.invoke("round", listOf(JsonPrimitive(3.14159), JsonPrimitive(2))).asDoubleOrNull())
        // 11. abs
        assertEquals(42.0, fns.invoke("abs", listOf(JsonPrimitive(-42))).asDoubleOrNull())
        // 12. floor
        assertEquals(3.0, fns.invoke("floor", listOf(JsonPrimitive(3.9))).asDoubleOrNull())
        // 13. ceil
        assertEquals(4.0, fns.invoke("ceil", listOf(JsonPrimitive(3.1))).asDoubleOrNull())
        // 14. formatNumber
        assertEquals("12,345.68", fns.invoke("formatNumber", listOf(JsonPrimitive(12345.678), JsonPrimitive(2))).asStringOrNull())
        // 15. formatCurrency
        assertEquals("$1,234.50", fns.invoke("formatCurrency", listOf(JsonPrimitive(1234.5), JsonPrimitive("USD"), JsonPrimitive("en-US"))).asStringOrNull())
        // 16. formatDate
        assertEquals("2026-12-15", fns.invoke("formatDate", listOf(JsonPrimitive("2026-12-15T10:30:00Z"), JsonPrimitive("short"))).asStringOrNull())
        // 17. join
        assertEquals("a | b | c", fns.invoke("join", listOf(jsonArr(JsonPrimitive("a"), JsonPrimitive("b"), JsonPrimitive("c")), JsonPrimitive(" | "))).asStringOrNull())
        // 18. coalesce
        assertEquals("fallback", fns.invoke("coalesce", listOf(JsonNull, JsonPrimitive("fallback"), JsonPrimitive("later"))).asStringOrNull())

        // Security: reject forbidden & unknown names
        assertFailsWith<SecurityException> { fns.invoke("__proto__", emptyList()) }
        assertFailsWith<IllegalArgumentException> { fns.invoke("eval", listOf(JsonPrimitive("1+1"))) }
    }

    // ── 6. Visibility, Expressions & $repeat Closure Capture ─────────────────

    @Test
    fun visibilityExpressionsAndRepeatClosureWorkCorrectly() {
        val state = jsonObj(
            "a" to JsonPrimitive(10),
            "b" to JsonPrimitive(5),
            "role" to JsonPrimitive("admin"),
            "items" to jsonArr(
                jsonObj("id" to JsonPrimitive("i1"), "title" to JsonPrimitive("Alpha"), "price" to JsonPrimitive(12)),
                jsonObj("id" to JsonPrimitive("i2"), "title" to JsonPrimitive("Beta"), "price" to JsonPrimitive(25)),
            ),
        )

        // State-to-state comparison & logical operators
        val cond = jsonObj(
            "\$and" to jsonArr(
                jsonObj("\$state" to JsonPrimitive("/a"), "gt" to jsonObj("\$state" to JsonPrimitive("/b"))),
                jsonObj("\$state" to JsonPrimitive("/role"), "eq" to JsonPrimitive("admin")),
            )
        )
        assertTrue(evaluateVisibility(cond, state))

        // $cond + $fn + $template
        val dynamic = jsonObj(
            "\$cond" to cond,
            "\$then" to jsonObj(
                "\$fn" to JsonPrimitive("sum"),
                "args" to jsonArr(jsonObj("\$state" to JsonPrimitive("/items")), JsonPrimitive("/price")),
            ),
            "\$else" to JsonPrimitive(0),
        )
        assertEquals(37.0, resolveDynamicValue(dynamic, state).asDoubleOrNull())

        // $repeat closure capture freezes $item and $index
        val runtime = ToneRendererRuntime(initialState = state)
        val scopes = runtime.resolveRepeatScopes(RepeatSpec(statePath = "/items", key = "id"))
        assertEquals(2, scopes.size)
        assertEquals("i2", scopes[1].first)

        val actionParamsTemplate = jsonObj(
            "selectedId" to jsonObj("\$item" to JsonPrimitive("/id")),
            "selectedIndex" to jsonObj("\$index" to JsonPrimitive(true)),
            "liveRole" to jsonObj("\$state" to JsonPrimitive("/role")),
        )
        val frozen = freezeRepeatClosure(actionParamsTemplate, scopes[1].second) as JsonObject
        // Even if state later updates /role, selectedId and selectedIndex remain permanently frozen
        val laterState = setByPointer(state, "/role", JsonPrimitive("viewer"))
        val resolvedLater = resolveDynamicValue(frozen, laterState) as JsonObject
        assertEquals("i2", resolvedLater["selectedId"].asStringOrNull())
        assertEquals(1, resolvedLater["selectedIndex"].asIntOrNull())
        assertEquals("viewer", resolvedLater["liveRole"].asStringOrNull())
    }

    // ── 7. Declarative Form Validation Engine & Submit Gate ──────────────────

    @Test
    fun declarativeFormValidationGatesSubmitWithoutRegex() = runTest {
        val spec = ToneSpec(
            root = "form",
            state = jsonObj(
                "email" to JsonPrimitive("not-an-email"),
                "website" to JsonPrimitive("javascript:alert(1)"),
                "age" to JsonPrimitive(12),
                "bio" to JsonPrimitive("hi"),
            ),
            elements = mapOf(
                "form" to ToneSpecElement(type = "Form", children = listOf("f-email", "f-url", "f-age", "f-bio")),
                "f-email" to ToneSpecElement(
                    type = "Input",
                    props = jsonObj("label" to JsonPrimitive("Email"), "value" to jsonObj("\$bindState" to JsonPrimitive("/email"))),
                    validate = FieldValidationRule(required = JsonPrimitive(true), email = JsonPrimitive(true)),
                ),
                "f-url" to ToneSpecElement(
                    type = "Input",
                    props = jsonObj("label" to JsonPrimitive("Website"), "value" to jsonObj("\$bindState" to JsonPrimitive("/website"))),
                    validate = FieldValidationRule(safeUrl = JsonPrimitive(true)),
                ),
                "f-age" to ToneSpecElement(
                    type = "Input",
                    props = jsonObj("label" to JsonPrimitive("Age"), "value" to jsonObj("\$bindState" to JsonPrimitive("/age"))),
                    validate = FieldValidationRule(min = JsonPrimitive(18), max = JsonPrimitive(120)),
                ),
                "f-bio" to ToneSpecElement(
                    type = "Textarea",
                    props = jsonObj("label" to JsonPrimitive("Bio"), "value" to jsonObj("\$bindState" to JsonPrimitive("/bio"))),
                    validate = FieldValidationRule(minLength = JsonPrimitive(5), maxLength = JsonPrimitive(200)),
                ),
            ),
        )

        var submitted = false
        val runtime = ToneRendererRuntime(
            initialSpec = spec,
            actionHandlers = mapOf(
                "submitForm" to ToneActionHandler { _, _ -> submitted = true },
            ),
        )

        // Blocked on invalid fields
        val ok1 = runtime.dispatchAction(ActionBinding("submitForm"), elementKey = "form")
        assertFalse(ok1)
        assertFalse(submitted)
        assertEquals(4, runtime.fieldErrors.size)

        // Fix all fields -> submit passes and errors clear
        runtime.setStateValue("/email", "alice@tone.dev")
        runtime.setStateValue("/website", "https://tone.dev")
        runtime.setStateValue("/age", 28)
        runtime.setStateValue("/bio", "Building Tone GenUI on Compose.")
        assertTrue(runtime.fieldErrors.isEmpty())

        val ok2 = runtime.dispatchAction(ActionBinding("submitForm"), elementKey = "form")
        assertTrue(ok2)
        assertTrue(submitted)
    }

    // ── 8. Destructive Action Fail-Closed Gate & Observability Events ────────

    @Test
    fun destructiveActionsFailClosedWithoutApprovalAndHonorApprovalGate() = runTest {
        val deleteBinding = ActionBinding(
            action = "deleteResource",
            params = jsonObj(
                "resourceType" to JsonPrimitive("deployment"),
                "resourceId" to JsonPrimitive("dep-99"),
            ),
        )

        // Case A: No approval handler -> fail closed!
        var executedA = false
        val violationsA = mutableListOf<ToneValidationViolation>()
        val runtimeA = ToneRendererRuntime(
            actionHandlers = mapOf("deleteResource" to ToneActionHandler { _, _ -> executedA = true }),
            onValidationError = { violationsA.add(it) },
        )
        assertFalse(runtimeA.dispatchAction(deleteBinding))
        assertFalse(executedA)
        assertEquals(ToneValidationCode.APPROVAL_REQUIRED, violationsA.single().code)

        // Case B: Approval handler rejects -> blocked!
        var executedB = false
        val violationsB = mutableListOf<ToneValidationViolation>()
        val runtimeB = ToneRendererRuntime(
            actionHandlers = mapOf("deleteResource" to ToneActionHandler { _, _ -> executedB = true }),
            onApprovalRequired = ToneApprovalHandler { ToneApprovalDecision(approved = false, reason = "User declined") },
            onValidationError = { violationsB.add(it) },
        )
        assertFalse(runtimeB.dispatchAction(deleteBinding))
        assertFalse(executedB)
        assertEquals(ToneValidationCode.APPROVAL_REJECTED, violationsB.single().code)

        // Case C: Approval handler approves -> executes & emits observability events
        var executedC = false
        val events = mutableListOf<ToneGenUIEvent>()
        val runtimeC = ToneRendererRuntime(
            actionHandlers = mapOf("deleteResource" to ToneActionHandler { _, _ -> executedC = true }),
            onApprovalRequired = ToneApprovalHandler { ToneApprovalDecision(approved = true) },
            onEvent = { events.add(it) },
        )
        assertTrue(runtimeC.dispatchAction(deleteBinding))
        assertTrue(executedC)
        assertTrue(events.any { it is ToneGenUIEvent.ApprovalRequested })
        assertTrue(events.any { it is ToneGenUIEvent.ApprovalDecided && it.approved })
        assertTrue(events.any { it is ToneGenUIEvent.ActionDispatch && it.action == "deleteResource" })
    }

    @Test
    fun runtimeStreamEmitsObservabilityLifecycleEvents() {
        val events = mutableListOf<ToneGenUIEvent>()
        val runtime = ToneRendererRuntime(onEvent = { events.add(it) })

        runtime.beginStream()
        runtime.feedStreamChunk("{\"op\":\"add\",\"path\":\"/root\",\"value\":\"c\"}\n")
        runtime.feedStreamChunk("{\"op\":\"add\",\"path\":\"/elements/c\",\"value\":{\"type\":\"Card\",\"props\":{\"title\":\"Live\"}}}\n")
        runtime.finishStream()

        assertTrue(events.any { it is ToneGenUIEvent.StreamStart })
        assertTrue(events.any { it is ToneGenUIEvent.StreamTtft })
        assertTrue(events.any { it is ToneGenUIEvent.StreamChunk })
        val settled = events.filterIsInstance<ToneGenUIEvent.StreamSettled>().single()
        assertEquals(0, settled.errorCount)
        assertEquals(1, settled.componentCounts["Card"])
    }

    // ── 9. Security Baseline Alignment, Field Validation & Template Closure ──

    @Test
    fun jsonPointerEnforcesDepthLimitStrictIndicesAndPreventsSparseOom() {
        assertEquals(10_000, MAX_ARRAY_INDEX)
        assertEquals("1.2.1", ToneCatalog.Standard.version)

        val tooDeep = "/" + List(MAX_SPEC_DEPTH + 1) { "a" }.joinToString("/")
        assertFailsWith<IllegalArgumentException> { parseJsonPointer(tooDeep) }

        val state = jsonObj("items" to jsonArr(JsonPrimitive("a"), JsonPrimitive("b")))

        // Sparse huge index & out-of-bounds index must throw instead of allocating
        assertFailsWith<IllegalArgumentException> { setByPointer(state, "/items/999999999", JsonPrimitive("oom")) }
        assertFailsWith<IllegalArgumentException> { setByPointer(state, "/items/5", JsonPrimitive("sparse")) }
        assertFailsWith<IllegalArgumentException> { setByPointer(state, "/items/", JsonPrimitive("empty")) }
        assertFailsWith<IllegalArgumentException> { setByPointer(state, "/items/01", JsonPrimitive("leadingZero")) }

        // Strict index parsing on getByPointer
        assertNull(getByPointer(state, "/items/"))
        assertNull(getByPointer(state, "/items/01"))
        assertNull(getByPointer(state, "/items/+1"))

        // Contiguous next index and append token succeed
        val appended = setByPointer(state, "/items/2", JsonPrimitive("c"))
        assertEquals("c", getByPointer(appended, "/items/2").asStringOrNull())
    }

    @Test
    fun securityBlocksProtocolRelativeBackslashAndCaseInsensitiveInlineEvents() {
        assertFalse(isSafeCatalogUrl("/\\evil.com"))
        assertFalse(isSafeCatalogUrl("/\t\\evil.com"))
        assertNotNull(findForbiddenPropViolation(jsonObj("href" to JsonPrimitive("/\\evil.com"))))

        assertNotNull(findForbiddenPropViolation(jsonObj("onclick" to JsonPrimitive("alert(1)"))))
        assertNotNull(findForbiddenPropViolation(jsonObj("onerror" to JsonPrimitive("alert(1)"))))
        assertNotNull(findForbiddenPropViolation(jsonObj("ONMOUSEOVER" to JsonPrimitive("alert(1)"))))
        assertNotNull(findForbiddenPropViolation(jsonObj("onClick" to JsonPrimitive("alert(1)"))))
    }

    @Test
    fun fieldValidatorRejectsNonNumericNaNAndWrongTypes() {
        val numRule = FieldValidationRule(min = JsonPrimitive(0), max = JsonPrimitive(100))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive("abc"), numRule))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive("NaN"), numRule))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive("Infinity"), numRule))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive("-Infinity"), numRule))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive(true), numRule))
        assertNotNull(ToneFieldValidator.validateField(jsonObj("v" to JsonPrimitive(10)), numRule))
        assertNull(ToneFieldValidator.validateField(JsonPrimitive("42"), numRule))

        val lenRule = FieldValidationRule(minLength = JsonPrimitive(2), maxLength = JsonPrimitive(4))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive(42), lenRule))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive(true), lenRule))
        assertNotNull(ToneFieldValidator.validateField(jsonObj("a" to JsonPrimitive(1)), lenRule))
        assertNull(ToneFieldValidator.validateField(jsonArr(JsonPrimitive("a"), JsonPrimitive("b")), lenRule))
        assertNotNull(ToneFieldValidator.validateField(jsonArr(JsonPrimitive("a")), lenRule))

        val maxLenRule = FieldValidationRule(maxLength = JsonPrimitive(4))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive(42), maxLenRule))

        val urlRule = FieldValidationRule(safeUrl = JsonPrimitive(true))
        assertNotNull(ToneFieldValidator.validateField(JsonPrimitive("/\\evil.com"), urlRule))
    }

    @Test
    fun freezeRepeatClosureFreezesTemplateItemAndIndexWhilePreservingState() {
        val scope = ToneRepeatScope(
            item = jsonObj("id" to JsonPrimitive("row-2"), "title" to JsonPrimitive("Beta")),
            index = 1,
            itemPath = "/items/1",
        )
        val expr = jsonObj(
            "pureItemTemplate" to jsonObj("\$template" to JsonPrimitive("#\${\$index}: \${\$item/title}")),
            "mixedTemplate" to jsonObj("\$template" to JsonPrimitive("\${\$item/id} (\${/role})")),
        )
        val frozen = freezeRepeatClosure(expr, scope) as JsonObject
        val laterState = jsonObj("role" to JsonPrimitive("viewer"))
        val resolved = resolveDynamicValue(frozen, laterState) as JsonObject

        assertEquals("#1: Beta", resolved["pureItemTemplate"].asStringOrNull())
        assertEquals("row-2 (viewer)", resolved["mixedTemplate"].asStringOrNull())
    }
}
