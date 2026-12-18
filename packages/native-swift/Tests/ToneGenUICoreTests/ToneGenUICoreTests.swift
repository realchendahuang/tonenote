import XCTest
@testable import ToneGenUICore

final class ToneGenUICoreTests: XCTestCase {

    // MARK: - 1. 58-Component Standard Catalog & Extension

    func testStandardCatalogHasExact58ComponentsAcross8Categories() {
        let catalog = ToneCatalog.standard
        XCTAssertEqual(catalog.components.count, 59)

        let expectedGroups: [ToneComponentCategory: [String]] = [
            .layout: ["Card", "Stack", "Text", "Label", "Separator", "Collapsible"],
            .feedback: ["Alert", "Callout", "Banner", "Badge", "Progress", "Meter", "Skeleton", "Kbd", "Avatar", "StatusView"],
            .input: ["Form", "Button", "Input", "Textarea", "Switch", "Checkbox", "Slider", "ColorPicker", "Select", "SegmentedControl"],
            .navigation: ["Tabs", "Accordion", "Breadcrumb"],
            .data: ["KpiCard", "DataTable", "VirtualDataGrid", "CodeBlock", "Markdown", "Timeline"],
            .charts: ["ChartCard", "BarChart", "LineAreaChart", "DonutChart", "Sparkline", "BreakdownBar", "ComboChart", "HeatmapGrid", "MatrixHeatmap", "FunnelChart", "RadialGauge"],
            .overlay: ["Dialog", "Sheet", "Drawer", "ConfirmDialog"],
            .ai: ["ReasoningPanel", "SourcesBar", "DiffViewer", "ToolTrace", "ToolCallCard", "AgentPlanCard", "TokenMeter", "ApprovalCard", "ContextTray"],
        ]

        var total = 0
        for (category, expectedNames) in expectedGroups {
            let actual = catalog.components(in: category).map(\.name).sorted()
            XCTAssertEqual(actual, expectedNames.sorted(), "Mismatch in category \(category.rawValue)")
            total += actual.count
        }
        XCTAssertEqual(total, 59)
    }

    func testCatalogExtendAddOverrideRemove() throws {
        let customComp = ToneComponentDefinition(
            name: "MapWidget",
            category: .data,
            description: "Custom map widget",
            whenToUse: "Show geospatial coordinates."
        )
        let customAction = ToneActionDefinition(
            name: "exportCsv",
            description: "Exports table rows",
            risk: .read
        )
        let extended = ToneCatalog.standard.extend(
            name: "Extended Catalog",
            addComponents: [customComp],
            removeComponents: ["Skeleton"],
            addActions: [customAction],
            removeActions: ["trackChange"],
            addFunctions: [
                "double": { args in
                    .number((args.first?.doubleValue ?? 0) * 2)
                },
            ]
        )

        XCTAssertEqual(extended.components.count, 59) // +1 -1
        XCTAssertTrue(extended.hasComponent("MapWidget"))
        XCTAssertFalse(extended.hasComponent("Skeleton"))
        XCTAssertTrue(extended.hasAction("exportCsv"))
        XCTAssertFalse(extended.hasAction("trackChange"))

        let ctx = ToneEvalContext(customFunctions: extended.customFunctions)
        let fnExpr: JSONValue = ["$fn": "double", "args": [21]]
        let result = try resolveDynamicValue(fnExpr, context: ctx)
        XCTAssertEqual(result, .number(42))
    }

    // MARK: - 2. RFC 6901 JSON Pointer & Prototype Pollution Protection

    func testJsonPointerReadWriteRemoveAndEscaping() throws {
        let initial: JSONValue = [
            "user": ["name": "Ada", "a/b": "slash", "t~0": "tilde"],
            "items": ["first", "second"],
        ]

        XCTAssertEqual(try getByPointer(initial, pointer: "/user/name"), .string("Ada"))
        XCTAssertEqual(try getByPointer(initial, pointer: "/user/a~1b"), .string("slash"))
        XCTAssertEqual(try getByPointer(initial, pointer: "/user/t~00"), .string("tilde"))
        XCTAssertEqual(try getByPointer(initial, pointer: "/items/1"), .string("second"))

        let appended = try setByPointer(initial, pointer: "/items/-", value: "third")
        XCTAssertEqual(try getByPointer(appended, pointer: "/items/2"), .string("third"))

        let removed = try removeByPointer(appended, pointer: "/items/0")
        XCTAssertEqual(try getByPointer(removed, pointer: "/items/0"), .string("second"))
    }

    func testJsonPointerBlocksPrototypePollutionKeys() {
        let dangerousPaths = [
            "/__proto__/polluted",
            "/state/constructor/prototype",
            "/a/prototype/x",
        ]
        for path in dangerousPaths {
            XCTAssertThrowsError(try parseJsonPointer(path), "Should block \(path)") { error in
                guard case ToneCoreError.forbiddenKey = error else {
                    XCTFail("Expected forbiddenKey for \(path), got \(error)")
                    return
                }
            }
        }

        let dirty: JSONValue = [
            "safe": "ok",
            "__proto__": ["admin": true],
            "constructor": "evil",
            "nested": ["prototype": "bad", "good": 1],
        ]
        let cleaned = try? sanitizeJSONValue(dirty)
        XCTAssertEqual(cleaned?["safe"], .string("ok"))
        XCTAssertNil(cleaned?["__proto__"])
        XCTAssertNil(cleaned?["constructor"])
        XCTAssertNil(cleaned?["nested"]?["prototype"])
        XCTAssertEqual(cleaned?["nested"]?["good"], .number(1))
    }

    // MARK: - 3. RFC 6902 Patch & Arbitrary-Chunk Streaming Parser Convergence

    func testStreamingParserArbitraryChunkConvergence() throws {
        let jsonl = """
        {"op":"add","path":"/root","value":"root-card"}
        {"op":"add","path":"/state","value":{"title":"Deploy v2","ok":true}}
        {"op":"add","path":"/elements/root-card","value":{"type":"Card","props":{"title":{"$state":"/title"}},"children":[]}}
        {"op":"add","path":"/elements/status-badge","value":{"type":"Badge","props":{"label":"Ready","tone":"success"}}}
        {"op":"add","path":"/elements/root-card/children/-","value":"status-badge"}
        {"op":"replace","path":"/state/title","value":"Deploy v2.1"}
        """

        let batchPatches = try parseSpecPatchLines(jsonl)
        let batchSpec = try applySpecPatches(ToneSpec(), patches: batchPatches)

        // Verify convergence across arbitrary chunk sizes (1 char, 3 chars, 7 chars, 17 chars, 64 chars)
        for chunkSize in [1, 3, 7, 17, 64] {
            let parser = ToneStreamParser()
            var idx = jsonl.startIndex
            while idx < jsonl.endIndex {
                let end = jsonl.index(idx, offsetBy: chunkSize, limitedBy: jsonl.endIndex) ?? jsonl.endIndex
                parser.push(String(jsonl[idx..<end]))
                idx = end
            }
            let finalUpdate = parser.finish()
            XCTAssertFalse(finalUpdate.isStreaming)
            XCTAssertTrue(parser.errors.isEmpty, "Unexpected errors for chunkSize \(chunkSize): \(parser.errors)")
            XCTAssertTrue(
                ToneStreamParser.verifyConvergence(streamed: finalUpdate.spec, batch: batchSpec),
                "Streamed spec diverged for chunkSize \(chunkSize)"
            )
        }
    }

    func testStreamingParserMarkdownWithToneUIFenceAndSingleLineErrorIsolation() {
        let mixedStream = """
        Here is your live deployment summary:

        ```tone-ui
        {"op":"add","path":"/root","value":"card1"}
        {"op":"add","path":"/elements/card1","value":{"type":"Card","props":{"title":"Summary"},"children":["txt1"]}}
        { this line is intentionally broken json }
        {"op":"add","path":"/elements/txt1","value":{"type":"Text","props":{"content":"All systems green"}}}
        ```

        Let me know if you want to promote to production.
        """

        let parser = ToneStreamParser()
        // Feed in 5-character chunks
        var idx = mixedStream.startIndex
        while idx < mixedStream.endIndex {
            let end = mixedStream.index(idx, offsetBy: 5, limitedBy: mixedStream.endIndex) ?? mixedStream.endIndex
            parser.push(String(mixedStream[idx..<end]))
            idx = end
        }
        let final = parser.finish()

        XCTAssertEqual(final.spec.root, "card1")
        XCTAssertEqual(final.spec.elements.count, 2)
        XCTAssertEqual(final.spec.elements["txt1"]?.props["content"], .string("All systems green"))
        XCTAssertEqual(parser.errors.count, 1, "Broken JSON line should be isolated as 1 error")
        XCTAssertEqual(final.segments.count, 3) // markdown, uiSpec, markdown
        if case .markdown(let leading) = final.segments[0] {
            XCTAssertTrue(leading.contains("live deployment summary"))
        } else {
            XCTFail("Expected leading markdown segment")
        }
        if case .uiSpec(let uiSpec) = final.segments[1] {
            XCTAssertEqual(uiSpec.root, "card1")
        } else {
            XCTFail("Expected uiSpec segment")
        }
        if case .markdown(let trailing) = final.segments[2] {
            XCTAssertTrue(trailing.contains("promote to production"))
        } else {
            XCTFail("Expected trailing markdown segment")
        }
    }

    func testStreamingParserFullPrettyPrintedJSONSpec() {
        let prettySpec = """
        {
          "root": "stack-1",
          "state": { "count": 3 },
          "elements": {
            "stack-1": {
              "type": "Stack",
              "props": { "direction": "vertical" },
              "children": ["t-1"]
            },
            "t-1": {
              "type": "Text",
              "props": { "content": "Hello" }
            }
          }
        }
        """

        let parser = ToneStreamParser()
        var idx = prettySpec.startIndex
        while idx < prettySpec.endIndex {
            let end = prettySpec.index(idx, offsetBy: 9, limitedBy: prettySpec.endIndex) ?? prettySpec.endIndex
            parser.push(String(prettySpec[idx..<end]))
            idx = end
        }
        let result = parser.finish()
        XCTAssertTrue(parser.errors.isEmpty)
        XCTAssertEqual(result.spec.root, "stack-1")
        XCTAssertEqual(result.spec.elements.count, 2)
        XCTAssertEqual(result.spec.state?["count"], .number(3))
    }

    // MARK: - 4. All 18 Whitelisted Pure Functions & Expression Evaluator

    func testAll18WhitelistedPureFunctions() throws {
        XCTAssertEqual(ToneBuiltInFunctions.allNames.count, 18)

        let orders: JSONValue = [
            ["name": "B", "price": 30, "active": true],
            ["name": "A", "price": 10, "active": false],
            ["name": "C", "price": 20, "active": true],
        ]
        let ctx = ToneEvalContext(state: [
            "orders": orders,
            "nums": [10, 20, 30, 40],
            "tags": ["swift", "tone", "genui"],
        ])

        // 1. count
        XCTAssertEqual(try resolveDynamicValue(["$fn": "count", "args": [["$state": "/orders"]]], context: ctx), .number(3))
        // 2. sum
        XCTAssertEqual(try resolveDynamicValue(["$fn": "sum", "args": [["$state": "/orders"], "/price"]], context: ctx), .number(60))
        // 3. avg
        XCTAssertEqual(try resolveDynamicValue(["$fn": "avg", "args": [["$state": "/nums"]]], context: ctx), .number(25))
        // 4. min
        XCTAssertEqual(try resolveDynamicValue(["$fn": "min", "args": [["$state": "/nums"]]], context: ctx), .number(10))
        // 5. max
        XCTAssertEqual(try resolveDynamicValue(["$fn": "max", "args": [["$state": "/nums"]]], context: ctx), .number(40))
        // 6. first
        XCTAssertEqual(try resolveDynamicValue(["$fn": "first", "args": [["$state": "/tags"]]], context: ctx), .string("swift"))
        // 7. last
        XCTAssertEqual(try resolveDynamicValue(["$fn": "last", "args": [["$state": "/tags"]]], context: ctx), .string("genui"))
        // 8. filter (3-arg equality + 4-arg operator parity with JS/Kotlin)
        let activeOrders = try resolveDynamicValue(["$fn": "filter", "args": [["$state": "/orders"], "/active", true]], context: ctx)
        XCTAssertEqual(activeOrders.arrayValue?.count, 2)
        let priceyOrders = try resolveDynamicValue(["$fn": "filter", "args": [["$state": "/orders"], "/price", "gt", 20]], context: ctx)
        XCTAssertEqual(priceyOrders.arrayValue?.count, 1)
        // 9. sort
        let sortedOrders = try resolveDynamicValue(["$fn": "sort", "args": [["$state": "/orders"], "/price", "asc"]], context: ctx)
        XCTAssertEqual(sortedOrders.arrayValue?.first?["name"], .string("A"))
        let sortedDesc = try resolveDynamicValue(["$fn": "sort", "args": [["$state": "/orders"], "/price", "desc"]], context: ctx)
        XCTAssertEqual(sortedDesc.arrayValue?.first?["name"], .string("B"))
        // 10. round
        XCTAssertEqual(try resolveDynamicValue(["$fn": "round", "args": [3.14159, 2]], context: ctx), .number(3.14))
        // 11. abs
        XCTAssertEqual(try resolveDynamicValue(["$fn": "abs", "args": [-42.5]], context: ctx), .number(42.5))
        // 12. floor
        XCTAssertEqual(try resolveDynamicValue(["$fn": "floor", "args": [3.9]], context: ctx), .number(3))
        // 13. ceil
        XCTAssertEqual(try resolveDynamicValue(["$fn": "ceil", "args": [3.1]], context: ctx), .number(4))
        // 14. formatNumber
        XCTAssertEqual(try resolveDynamicValue(["$fn": "formatNumber", "args": [1234567.89, 2]], context: ctx), .string("1,234,567.89"))
        // 15. formatCurrency
        XCTAssertEqual(try resolveDynamicValue(["$fn": "formatCurrency", "args": [1234.5, "USD"]], context: ctx), .string("$1,234.50"))
        XCTAssertEqual(try resolveDynamicValue(["$fn": "formatCurrency", "args": [-99, "CNY", 0]], context: ctx), .string("-¥99"))
        // 16. formatDate
        XCTAssertEqual(try resolveDynamicValue(["$fn": "formatDate", "args": ["2026-12-15T09:30:00Z", "date"]], context: ctx), .string("2026-12-15"))
        XCTAssertEqual(try resolveDynamicValue(["$fn": "formatDate", "args": ["2026-12-15T09:30:00Z", "medium"]], context: ctx), .string("Dec 15, 2026"))
        // 17. join
        XCTAssertEqual(try resolveDynamicValue(["$fn": "join", "args": [["$state": "/tags"], " / "]], context: ctx), .string("swift / tone / genui"))
        // 18. coalesce (returns first non-null value, matching JS/Kotlin/MiniProgram)
        XCTAssertEqual(try resolveDynamicValue(["$fn": "coalesce", "args": [.null, "fallback", "later"]], context: ctx), .string("fallback"))
        XCTAssertEqual(try resolveDynamicValue(["$fn": "coalesce", "args": [.null, "", "fallback"]], context: ctx), .string(""))

        // Unknown function must be rejected
        XCTAssertThrowsError(try resolveDynamicValue(["$fn": "eval", "args": ["1+1"]], context: ctx)) { err in
            XCTAssertEqual(err as? ToneCoreError, .unknownFunction("eval"))
        }
    }

    func testDynamicExpressionsVisibilityAndRepeatFreezing() throws {
        let ctx = ToneEvalContext(
            state: [
                "score": 85,
                "threshold": 70,
                "env": "prod",
                "tasks": [
                    ["id": "t1", "title": "Build"],
                    ["id": "t2", "title": "Test"],
                ],
            ],
            eventPayload: ["value": "updated"]
        )

        // State-to-state comparison & $and
        let vis: VisibilityCondition = .and([
            .stateRule(StateVisibilityRule(statePath: "/score", gt: ["$state": "/threshold"])),
            .stateRule(StateVisibilityRule(statePath: "/env", eq: "prod")),
        ])
        XCTAssertTrue(evaluateVisibility(vis, context: ctx))

        // $cond + $template + $event
        let condExpr: JSONValue = [
            "$cond": ["$state": "/score", "gte": 80],
            "$then": ["$template": "Pass (${/score})"],
            "$else": "Retry",
        ]
        XCTAssertEqual(try resolveDynamicValue(condExpr, context: ctx), .string("Pass (85)"))
        XCTAssertEqual(try resolveDynamicValue(["$event": "/value"], context: ctx), .string("updated"))

        // $repeat expansion & frozen context
        let expansions = try expandRepeat(
            spec: RepeatSpec(statePath: "/tasks", key: "id"),
            baseKey: "task-row",
            context: ctx
        )
        XCTAssertEqual(expansions.count, 2)
        XCTAssertEqual(expansions[0].key, "task-row::t1")
        XCTAssertEqual(expansions[1].key, "task-row::t2")
        XCTAssertEqual(try resolveDynamicValue(["$item": "/title"], context: expansions[1].frozenContext), .string("Test"))
        XCTAssertEqual(try resolveDynamicValue(["$index": true], context: expansions[1].frozenContext), .number(1))
        XCTAssertEqual(
            try resolveDynamicValue(["$template": "#${$index}: ${$item/title}"], context: expansions[0].frozenContext),
            .string("#0: Build")
        )
    }

    // MARK: - 5. Declarative Form Validation & Security Guardrails

    func testDeclarativeFieldValidationRulesWithoutRegExp() throws {
        // Test Codable decoding of shorthand & object validation syntax
        let ruleJSON = """
        {
          "required": "Email is required",
          "minLength": { "value": 6, "message": "Too short" },
          "maxLength": 64,
          "email": true
        }
        """
        let rule = try JSONDecoder().decode(FieldValidationRule.self, from: Data(ruleJSON.utf8))

        let emptyRes = validateFieldValue(.string("   "), rule: rule)
        XCTAssertFalse(emptyRes.isValid)
        XCTAssertEqual(emptyRes.message, "Email is required")

        let shortRes = validateFieldValue(.string("a@b"), rule: rule)
        XCTAssertFalse(shortRes.isValid)
        XCTAssertEqual(shortRes.message, "Too short")

        let badEmail = validateFieldValue(.string("not-an-email"), rule: rule)
        XCTAssertFalse(badEmail.isValid)
        XCTAssertEqual(badEmail.failedRule, "email")

        let goodEmail = validateFieldValue(.string("ada@tonenote.dev"), rule: rule)
        XCTAssertTrue(goodEmail.isValid)

        // Numeric min / max
        let numRule = FieldValidationRule(
            min: NumericRuleConstraint(value: 10),
            max: NumericRuleConstraint(value: 100)
        )
        XCTAssertFalse(validateFieldValue(.number(5), rule: numRule).isValid)
        XCTAssertFalse(validateFieldValue(.number(120), rule: numRule).isValid)
        XCTAssertTrue(validateFieldValue(.number(50), rule: numRule).isValid)

        // safeUrl rule
        let urlRule = FieldValidationRule(safeUrl: BooleanRuleConstraint(enabled: true))
        XCTAssertFalse(validateFieldValue(.string("javascript:alert(1)"), rule: urlRule).isValid)
        XCTAssertTrue(validateFieldValue(.string("https://tonenote.chendahuang.com"), rule: urlRule).isValid)
    }

    func testSecurityUrlAllowlistForbiddenPropsDepthCycleAndBudget() {
        // Safe URLs
        XCTAssertTrue(isSafeCatalogUrl("https://tonenote.chendahuang.com/docs"))
        XCTAssertTrue(isSafeCatalogUrl("http://localhost:3000"))
        XCTAssertTrue(isSafeCatalogUrl("mailto:hi@tone.dev"))
        XCTAssertTrue(isSafeCatalogUrl("tel:+14155551234"))
        XCTAssertTrue(isSafeCatalogUrl("/settings/profile"))
        XCTAssertTrue(isSafeCatalogUrl("./local"))
        XCTAssertTrue(isSafeCatalogUrl("#section"))

        // Unsafe URLs
        XCTAssertFalse(isSafeCatalogUrl("javascript:alert(1)"))
        XCTAssertFalse(isSafeCatalogUrl("JAVA\tSCRIPT:alert(1)"))
        XCTAssertFalse(isSafeCatalogUrl("data:text/html,<script>alert(1)</script>"))
        XCTAssertFalse(isSafeCatalogUrl("vbscript:msgbox(1)"))
        XCTAssertFalse(isSafeCatalogUrl("//evil.example.com/phish"))

        // Forbidden prop keys & inline event handlers
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["dangerouslySetInnerHTML": "<svg/>"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["onClick": "alert(1)"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["href": "javascript:void(0)"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["asChild": true]))
        XCTAssertNil(ToneSecurityPolicy.findForbiddenPropViolation(["label": "Save", "href": "https://tone.dev"]))

        // Cycle detection
        let cyclicSpec = ToneSpec(
            root: "a",
            elements: [
                "a": ToneSpecElement(type: "Stack", children: ["b"]),
                "b": ToneSpecElement(type: "Stack", children: ["a"]),
            ]
        )
        let cycleViolations = validateSpecGraph(cyclicSpec, catalog: .standard)
        XCTAssertTrue(cycleViolations.contains { $0.code == .cycleDetected })

        // Depth limit (MAX_SPEC_DEPTH = 32)
        var deepElements: [String: ToneSpecElement] = [:]
        for i in 0...35 {
            deepElements["n\(i)"] = ToneSpecElement(
                type: "Stack",
                children: i < 35 ? ["n\(i + 1)"] : nil
            )
        }
        let deepSpec = ToneSpec(root: "n0", elements: deepElements)
        let depthViolations = validateSpecGraph(deepSpec, catalog: .standard)
        XCTAssertTrue(depthViolations.contains { $0.code == .depthExceeded })

        // Diamond DAG expansion budget (MAX_RENDER_NODES = 500)
        // 10 layers where each node references the next node twice -> 2^10 = 1024 > 500
        var dagElements: [String: ToneSpecElement] = [:]
        for i in 0..<10 {
            dagElements["d\(i)"] = ToneSpecElement(type: "Stack", children: ["d\(i + 1)", "d\(i + 1)"])
        }
        dagElements["d10"] = ToneSpecElement(type: "Text", props: ["content": "leaf"])
        let dagSpec = ToneSpec(root: "d0", elements: dagElements)
        let dagViolations = validateSpecGraph(dagSpec, catalog: .standard)
        XCTAssertTrue(dagViolations.contains { $0.code == .renderBudgetExceeded })

        // Streaming suppresses missing child error until finished
        let partialSpec = ToneSpec(
            root: "root",
            elements: ["root": ToneSpecElement(type: "Card", children: ["pending-child"])]
        )
        XCTAssertTrue(validateSpecGraph(partialSpec, catalog: .standard, isStreaming: true).isEmpty)
        XCTAssertTrue(validateSpecGraph(partialSpec, catalog: .standard, isStreaming: false).contains { $0.code == .missingElement })
    }

    // MARK: - 6. ToneRendererRuntime: Destructive Fail-Closed Gate, Form Gate & Telemetry

    @MainActor
    func testDestructiveActionFailClosedApprovalGate() async {
        var deletedIds: [String] = []
        let runtime = ToneRendererRuntime(
            spec: ToneSpec(
                root: "btn",
                elements: [
                    "btn": ToneSpecElement(
                        type: "Button",
                        props: ["label": "Delete Key", "variant": "destructive"],
                        on: [
                            "press": .single(
                                ActionBinding(
                                    action: "deleteResource",
                                    params: ["resourceType": "apiKey", "resourceId": "key_123"]
                                )
                            ),
                        ]
                    ),
                ]
            ),
            actionHandlers: [
                "deleteResource": { params, _ in
                    if let id = params["resourceId"]?.stringValue {
                        deletedIds.append(id)
                    }
                },
            ]
        )

        // 1. Fail-closed when no approval handler is set
        let blocked = await runtime.emit(eventName: "press", for: "btn")
        XCTAssertEqual(blocked.first?.executed, false)
        XCTAssertEqual(blocked.first?.violation?.code, .approvalRequired)
        XCTAssertTrue(deletedIds.isEmpty)

        // 2. Rejected by human approval gate
        runtime.onApprovalRequired = { _ in .reject(reason: "Not authorized") }
        let rejected = await runtime.emit(eventName: "press", for: "btn")
        XCTAssertEqual(rejected.first?.executed, false)
        XCTAssertEqual(rejected.first?.violation?.code, .approvalRejected)
        XCTAssertTrue(deletedIds.isEmpty)

        // 3. Approved by human approval gate -> executes
        runtime.onApprovalRequired = { req in
            XCTAssertEqual(req.action, "deleteResource")
            XCTAssertEqual(req.risk, .destructive)
            return .approve()
        }
        let approved = await runtime.emit(eventName: "press", for: "btn")
        XCTAssertEqual(approved.first?.executed, true)
        XCTAssertEqual(deletedIds, ["key_123"])

        let snapshot = runtime.computeObservabilitySnapshot()
        XCTAssertEqual(snapshot.actionCount, 1)
        XCTAssertEqual(snapshot.blockedActionCount, 2)
        XCTAssertEqual(snapshot.approvalCount, 2)
    }

    @MainActor
    func testFormValidationGateAndReactiveStateClearing() async {
        var submittedCount = 0
        let spec = ToneSpec(
            root: "form1",
            elements: [
                "form1": ToneSpecElement(
                    type: "Form",
                    props: ["title": "Sign Up"],
                    children: ["email-input", "submit-btn"]
                ),
                "email-input": ToneSpecElement(
                    type: "Input",
                    props: ["label": "Email", "value": ["$bindState": "/form/email"]],
                    validate: FieldValidationRule(
                        required: BooleanRuleConstraint(enabled: true, message: "Required"),
                        email: BooleanRuleConstraint(enabled: true, message: "Bad email")
                    )
                ),
                "submit-btn": ToneSpecElement(
                    type: "Button",
                    props: ["label": "Submit"],
                    on: [
                        "press": .single(
                            ActionBinding(action: "submitForm", params: ["formId": "signup"])
                        ),
                    ]
                ),
            ],
            state: ["form": ["email": "invalid"]]
        )

        let runtime = ToneRendererRuntime(
            spec: spec,
            actionHandlers: [
                "submitForm": { _, _ in submittedCount += 1 },
            ]
        )

        // Invalid email blocks submitForm and populates fieldErrors
        let firstAttempt = await runtime.emit(eventName: "press", for: "submit-btn")
        XCTAssertEqual(firstAttempt.first?.executed, false)
        XCTAssertEqual(runtime.fieldErrors["email-input"], "Bad email")
        XCTAssertEqual(submittedCount, 0)

        // Updating bound state automatically clears field error and allows submission
        runtime.setState(at: "/form/email", value: "user@tonenote.dev")
        XCTAssertNil(runtime.fieldErrors["email-input"])

        let secondAttempt = await runtime.emit(eventName: "press", for: "submit-btn")
        XCTAssertEqual(secondAttempt.first?.executed, true)
        XCTAssertEqual(submittedCount, 1)
    }

    @MainActor
    func testRuntimeStreamingIngestionWatchersAndTelemetry() async {
        var telemetryLog: [ToneTelemetryEvent] = []
        var watchedValues: [String] = []

        let runtime = ToneRendererRuntime(
            actionHandlers: [
                "trackChange": { params, _ in
                    if let val = params["value"]?.stringValue {
                        watchedValues.append(val)
                    }
                },
            ],
            onTelemetry: { event in
                telemetryLog.append(event)
            }
        )

        let stream = """
        {"op":"add","path":"/root","value":"root-card"}
        {"op":"add","path":"/state","value":{"region":"us","enabled":false}}
        {"op":"add","path":"/elements/root-card","value":{"type":"Card","props":{"title":"Watcher Test"},"watch":{"/region":{"action":"trackChange","params":{"field":"region","value":{"$event":"/value"}}}}}}
        """

        runtime.beginStream()
        for ch in stream {
            runtime.ingestStreamChunk(String(ch))
        }
        runtime.finishStream()

        XCTAssertFalse(runtime.isStreaming)
        XCTAssertEqual(runtime.spec.root, "root-card")
        XCTAssertTrue(runtime.violations.isEmpty)

        // Built-in toggleState, setState (triggers watcher), and resetState
        runtime.toggleState(at: "/enabled")
        XCTAssertEqual(runtime.getState(at: "/enabled"), .bool(true))

        runtime.setState(at: "/region", value: .string("eu"))
        // Allow MainActor watcher Task to execute
        try? await Task.sleep(nanoseconds: 30_000_000)
        XCTAssertEqual(watchedValues, ["eu"])

        runtime.resetState(at: "/region")
        XCTAssertEqual(runtime.getState(at: "/region"), .string("us"))

        let snapshot = runtime.computeObservabilitySnapshot()
        XCTAssertEqual(snapshot.totalPatches, 3)
        XCTAssertEqual(snapshot.componentCounts["Card"], 1)
        XCTAssertNotNil(snapshot.totalDurationMs)
        XCTAssertTrue(telemetryLog.contains {
            if case .streamCompleted = $0 { return true }
            return false
        })
    }

    // MARK: - 7. Security Baseline Alignment (OOM DoS, Backslash URL, Case-Insensitive Events, Field Validation)

    func testJsonPointerSecurityBoundsAndStrictIndexParsing() throws {
        XCTAssertEqual(ToneSecurityLimits.maxArrayIndex, 10_000)
        XCTAssertEqual(ToneCatalog.standard.version, "1.2.1")

        // Pointer depth > maxSpecDepth (32) must throw maxDepthExceeded
        let tooDeepPointer = "/" + Array(repeating: "a", count: ToneSecurityLimits.maxSpecDepth + 1).joined(separator: "/")
        XCTAssertThrowsError(try parseJsonPointer(tooDeepPointer)) { error in
            XCTAssertEqual(error as? ToneCoreError, .maxDepthExceeded(limit: ToneSecurityLimits.maxSpecDepth))
        }

        let state: JSONValue = ["items": ["a", "b"]]

        // Sparse huge index & out-of-bounds index must throw instead of allocating
        XCTAssertThrowsError(try setByPointer(state, pointer: "/items/999999999", value: "oom")) { error in
            guard case ToneCoreError.invalidArrayIndex = error else {
                XCTFail("Expected invalidArrayIndex, got \(error)")
                return
            }
        }
        XCTAssertThrowsError(try setByPointer(state, pointer: "/items/5", value: "sparse")) { error in
            guard case ToneCoreError.invalidArrayIndex = error else {
                XCTFail("Expected invalidArrayIndex, got \(error)")
                return
            }
        }

        // Strict non-negative integer parsing rejects empty segment, leading zeros, and signs
        XCTAssertNil(try getByPointer(state, pointer: "/items/"))
        XCTAssertNil(try getByPointer(state, pointer: "/items/01"))
        XCTAssertNil(try getByPointer(state, pointer: "/items/+1"))
        XCTAssertThrowsError(try setByPointer(state, pointer: "/items/", value: "x"))
        XCTAssertThrowsError(try setByPointer(state, pointer: "/items/01", value: "x"))

        // Contiguous append at idx == arr.count succeeds
        let next = try setByPointer(state, pointer: "/items/2", value: "c")
        XCTAssertEqual(try getByPointer(next, pointer: "/items/2"), .string("c"))
    }

    func testSecurityBackslashUrlAndCaseInsensitiveInlineEventHandlers() {
        XCTAssertFalse(isSafeCatalogUrl("/\\evil.com"))
        XCTAssertFalse(isSafeCatalogUrl("/\t\\evil.com"))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["href": "/\\evil.com"]))

        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["onclick": "alert(1)"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["onerror": "alert(1)"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["ONMOUSEOVER": "alert(1)"]))
        XCTAssertNotNil(ToneSecurityPolicy.findForbiddenPropViolation(["onClick": "alert(1)"]))
    }

    func testValidateFieldValueRejectsNonNumericNaNAndWrongTypes() {
        let numRule = FieldValidationRule(
            min: NumericRuleConstraint(value: 0),
            max: NumericRuleConstraint(value: 100)
        )
        XCTAssertFalse(validateFieldValue(.string("abc"), rule: numRule).isValid)
        XCTAssertEqual(validateFieldValue(.string("abc"), rule: numRule).failedRule, "min")
        XCTAssertFalse(validateFieldValue(.string("NaN"), rule: numRule).isValid)
        XCTAssertFalse(validateFieldValue(.string("Infinity"), rule: numRule).isValid)
        XCTAssertFalse(validateFieldValue(.string("-Infinity"), rule: numRule).isValid)
        XCTAssertFalse(validateFieldValue(.bool(true), rule: numRule).isValid)
        XCTAssertFalse(validateFieldValue(.object(["v": 10]), rule: numRule).isValid)

        let maxOnlyRule = FieldValidationRule(max: NumericRuleConstraint(value: 100))
        XCTAssertFalse(validateFieldValue(.string("NaN"), rule: maxOnlyRule).isValid)
        XCTAssertEqual(validateFieldValue(.string("NaN"), rule: maxOnlyRule).failedRule, "max")

        let lenRule = FieldValidationRule(
            minLength: NumericRuleConstraint(value: 2),
            maxLength: NumericRuleConstraint(value: 4)
        )
        XCTAssertFalse(validateFieldValue(.number(42), rule: lenRule).isValid)
        XCTAssertEqual(validateFieldValue(.number(42), rule: lenRule).failedRule, "minLength")
        XCTAssertFalse(validateFieldValue(.bool(true), rule: lenRule).isValid)
        XCTAssertFalse(validateFieldValue(.object(["a": 1]), rule: lenRule).isValid)
        XCTAssertTrue(validateFieldValue(.array(["a", "b"]), rule: lenRule).isValid)
        XCTAssertFalse(validateFieldValue(.array(["a"]), rule: lenRule).isValid)

        let maxLenOnlyRule = FieldValidationRule(maxLength: NumericRuleConstraint(value: 4))
        XCTAssertFalse(validateFieldValue(.number(42), rule: maxLenOnlyRule).isValid)
        XCTAssertEqual(validateFieldValue(.number(42), rule: maxLenOnlyRule).failedRule, "maxLength")

        let urlRule = FieldValidationRule(safeUrl: BooleanRuleConstraint(enabled: true))
        XCTAssertFalse(validateFieldValue(.string("/\\evil.com"), rule: urlRule).isValid)

        let emailRule = FieldValidationRule(email: BooleanRuleConstraint(enabled: true))
        XCTAssertFalse(validateFieldValue(.string("a..b@example.com"), rule: emailRule).isValid)
        XCTAssertFalse(validateFieldValue(.string("user@exam_ple.com"), rule: emailRule).isValid)
        XCTAssertFalse(validateFieldValue(.string("a@b.c0"), rule: emailRule).isValid)
        XCTAssertTrue(validateFieldValue(.string("dev@tone-ui.dev"), rule: emailRule).isValid)
    }

    @MainActor
    func testApplyPatchPreservesUserStateAndValidatesSpecState() throws {
        let initialSpec = ToneSpec(
            root: "r",
            elements: ["r": ToneSpecElement(type: "Text", props: ["content": .string("v1")])],
            state: ["draft": .string("initial"), "server": .string("v1")]
        )
        let runtime = ToneRendererRuntime(spec: initialSpec)
        runtime.setState(at: "/draft", value: .string("user-typed"))
        try runtime.apply(patch: ToneSpecPatch(op: .replace, path: "/elements/r/props/content", value: .string("v2")))
        XCTAssertEqual(runtime.getState(at: "/draft"), .string("user-typed"))

        try runtime.apply(patch: ToneSpecPatch(op: .replace, path: "/state/server", value: .string("v2")))
        XCTAssertEqual(runtime.getState(at: "/draft"), .string("user-typed"))

        let hostileStateSpec = ToneSpec(
            root: "r",
            elements: ["r": ToneSpecElement(type: "Text", props: ["content": .string("ok")])],
            state: ["bad": .object(["onClick": .string("alert(1)")])]
        )
        let violations = validateSpecGraph(hostileStateSpec, catalog: .standard)
        XCTAssertTrue(violations.contains(where: { $0.code == .forbiddenProp }))
    }
}
