import Foundation

// MARK: - Security Policy (Forbidden Props & URL Allowlist)

public let FORBIDDEN_PROP_KEYS: Set<String> = [
    "dangerouslySetInnerHTML",
    "innerHTML",
    "outerHTML",
    "srcDoc",
    "srcdoc",
    "__proto__",
    "constructor",
    "prototype",
    "render",
    "asChild",
]

public let URL_PROP_KEYS: Set<String> = [
    "href",
    "src",
    "action",
    "formAction",
    "to",
    "url",
]

public enum ToneSecurityPolicy {
    public static let forbiddenObjectKeys: Set<String> = ["__proto__", "constructor", "prototype"]

    /// Checks whether a prop key matches inline DOM event handlers (`onClick`, `onclick`, `onerror`, `ONMOUSEOVER`, etc.).
    public static func isInlineEventProp(_ key: String) -> Bool {
        let scalars = key.unicodeScalars
        guard scalars.count >= 3 else { return false }
        var iterator = scalars.makeIterator()
        guard let first = iterator.next(),
              let second = iterator.next(),
              let third = iterator.next()
        else {
            return false
        }
        let isO = first.value == 0x6F || first.value == 0x4F // 'o' | 'O'
        let isN = second.value == 0x6E || second.value == 0x4E // 'n' | 'N'
        let isAsciiAlpha = (third.value >= 0x41 && third.value <= 0x5A) ||
            (third.value >= 0x61 && third.value <= 0x7A)
        return isO && isN && isAsciiAlpha
    }

    /// Strips ASCII control characters (`0x00...0x1F`, `0x7F`) before URL inspection so obfuscated
    /// schemes like `java\tscript:alert(1)` cannot bypass validation.
    public static func stripAsciiControlChars(_ raw: String) -> String {
        var out = ""
        out.reserveCapacity(raw.count)
        for scalar in raw.unicodeScalars {
            if scalar.value > 0x1F && scalar.value != 0x7F {
                out.unicodeScalars.append(scalar)
            }
        }
        return out
    }

    /// Strict allowlist URL validator.
    /// Permits only `http:`, `https:`, `mailto:`, `tel:`, and safe relative paths (`/foo`, `#hash`, `./`, `../`).
    /// Blocks `javascript:`, `data:`, `vbscript:`, protocol-relative `//evil.com`, and control-char bypasses.
    public static func isSafeCatalogUrl(_ raw: String) -> Bool {
        let normalized = stripAsciiControlChars(raw).trimmingCharacters(in: .whitespacesAndNewlines)
        if normalized.isEmpty { return true }

        // Safe relative URLs: "/..." (not "//..." or "/\..."), "#...", "./...", "../..."
        if normalized.hasPrefix("/") {
            return !normalized.hasPrefix("//") && !normalized.hasPrefix("/\\")
        }
        if normalized.hasPrefix("#") || normalized.hasPrefix("./") || normalized.hasPrefix("../") {
            return true
        }

        let lower = normalized.lowercased()
        let allowedSchemes = ["https:", "http:", "mailto:", "tel:"]
        return allowedSchemes.contains { lower.hasPrefix($0) }
    }

    /// Recursively scans a JSON prop object for forbidden keys, inline `on*` handlers,
    /// unsafe URL schemes, or excessive nesting depth.
    public static func findForbiddenPropViolation(
        _ value: JSONValue,
        path: String = "",
        depth: Int = 0,
        maxDepth: Int = ToneSecurityLimits.maxSpecDepth
    ) -> String? {
        if depth > maxDepth {
            return "Maximum prop nesting depth exceeded (limit: \(maxDepth)) at \"\(path.isEmpty ? "(root)" : path)\"."
        }

        switch value {
        case .array(let items):
            for (idx, item) in items.enumerated() {
                if let hit = findForbiddenPropViolation(
                    item,
                    path: "\(path)[\(idx)]",
                    depth: depth + 1,
                    maxDepth: maxDepth
                ) {
                    return hit
                }
            }
            return nil
        case .object(let dict):
            for (key, entry) in dict {
                let keyPath = path.isEmpty ? key : "\(path).\(key)"
                if FORBIDDEN_PROP_KEYS.contains(key) {
                    return "Forbidden prop \"\(keyPath)\" is blocked by catalog security policy."
                }
                if isInlineEventProp(key) {
                    return "Inline event prop \"\(keyPath)\" is blocked; declare events under element.on instead."
                }
                if URL_PROP_KEYS.contains(key), case .string(let rawUrl) = entry, !isSafeCatalogUrl(rawUrl) {
                    return "Unsafe URL scheme in prop \"\(keyPath)\" is blocked by catalog security policy."
                }
                if let nested = findForbiddenPropViolation(
                    entry,
                    path: keyPath,
                    depth: depth + 1,
                    maxDepth: maxDepth
                ) {
                    return nested
                }
            }
            return nil
        default:
            return nil
        }
    }
}

/// Top-level convenience mirror of `ToneSecurityPolicy.isSafeCatalogUrl`.
public func isSafeCatalogUrl(_ raw: String) -> Bool {
    ToneSecurityPolicy.isSafeCatalogUrl(raw)
}

// MARK: - Declarative Form Field Validation Engine (Zero Model RegExp)

public struct FieldValidationResult: Sendable, Equatable, Hashable {
    public let isValid: Bool
    public let message: String?
    public let failedRule: String?

    public static let valid = FieldValidationResult(isValid: true, message: nil, failedRule: nil)

    public init(isValid: Bool, message: String?, failedRule: String?) {
        self.isValid = isValid
        self.message = message
        self.failedRule = failedRule
    }
}

/// Validates a single field value against a declarative `FieldValidationRule` without ever compiling model-supplied regexes.
public func validateFieldValue(
    _ value: JSONValue?,
    rule: FieldValidationRule
) -> FieldValidationResult {
    if let req = rule.required, req.enabled {
        if isEmptyValue(value) {
            return FieldValidationResult(
                isValid: false,
                message: req.message ?? "This field is required.",
                failedRule: "required"
            )
        }
    } else if isBlankOptional(value) {
        return .valid
    }

    guard let unwrapped = value else {
        return .valid
    }

    if let minLen = rule.minLength {
        guard let len = lengthOf(unwrapped), len >= minLen.value else {
            return FieldValidationResult(
                isValid: false,
                message: minLen.message ?? "Must be at least \(minLen.value) characters.",
                failedRule: "minLength"
            )
        }
    }

    if let maxLen = rule.maxLength {
        guard let len = lengthOf(unwrapped), len <= maxLen.value else {
            return FieldValidationResult(
                isValid: false,
                message: maxLen.message ?? "Must be at most \(maxLen.value) characters.",
                failedRule: "maxLength"
            )
        }
    }

    if let minRule = rule.min {
        guard let num = numericValueOf(unwrapped), num >= minRule.value else {
            return FieldValidationResult(
                isValid: false,
                message: minRule.message ?? "Must be at least \(formatConstraintNumber(minRule.value)).",
                failedRule: "min"
            )
        }
    }

    if let maxRule = rule.max {
        guard let num = numericValueOf(unwrapped), num <= maxRule.value else {
            return FieldValidationResult(
                isValid: false,
                message: maxRule.message ?? "Must be at most \(formatConstraintNumber(maxRule.value)).",
                failedRule: "max"
            )
        }
    }

    if let emailRule = rule.email, emailRule.enabled {
        guard case .string(let text) = unwrapped, isValidStructuralEmail(text) else {
            return FieldValidationResult(
                isValid: false,
                message: emailRule.message ?? "Please enter a valid email address.",
                failedRule: "email"
            )
        }
    }

    if let urlRule = rule.safeUrl, urlRule.enabled {
        guard case .string(let text) = unwrapped, isValidSafeUrlInput(text) else {
            return FieldValidationResult(
                isValid: false,
                message: urlRule.message ?? "Please enter a valid safe URL (http, https, mailto, tel, or relative path).",
                failedRule: "safeUrl"
            )
        }
    }

    return .valid
}

private func isEmptyValue(_ value: JSONValue?) -> Bool {
    guard let value else { return true }
    switch value {
    case .null:
        return true
    case .string(let s):
        return s.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    case .bool(let b):
        return !b
    case .array(let arr):
        return arr.isEmpty
    case .number, .object:
        return false
    }
}

private func isBlankOptional(_ value: JSONValue?) -> Bool {
    guard let value else { return true }
    switch value {
    case .null:
        return true
    case .string(let s):
        return s.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    default:
        return false
    }
}

private func lengthOf(_ value: JSONValue) -> Int? {
    switch value {
    case .string(let s): return s.count
    case .array(let arr): return arr.count
    default: return nil
    }
}

private func numericValueOf(_ value: JSONValue) -> Double? {
    switch value {
    case .number(let n) where n.isFinite:
        return n
    case .string(let s):
        let trimmed = s.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty, let parsed = Double(trimmed), parsed.isFinite else {
            return nil
        }
        return parsed
    default:
        return nil
    }
}

private func formatConstraintNumber(_ n: Double) -> String {
    if n.rounded(.towardZero) == n && abs(n) < 1e15 {
        return String(Int64(n))
    }
    return String(n)
}

/// Deterministic, O(n), ReDoS-free structural email validator (no RegExp).
private func isValidStructuralEmail(_ raw: String) -> Bool {
    let trimmed = raw.trimmingCharacters(in: .whitespacesAndNewlines)
    guard trimmed.count >= 5, trimmed.count <= 254 else { return false }
    for scalar in trimmed.unicodeScalars {
        if scalar.value <= 0x20 || scalar.value == 0x7F {
            return false
        }
    }
    let parts = trimmed.split(separator: "@", omittingEmptySubsequences: false)
    guard parts.count == 2 else { return false }
    let local = parts[0]
    let domain = parts[1]
    guard !local.isEmpty, local.count <= 64, !local.hasPrefix("."), !local.hasSuffix("."), !local.contains("..") else {
        return false
    }
    guard !domain.isEmpty, domain.count <= 253, domain.contains("."), !domain.hasPrefix("."), !domain.hasSuffix(".") else {
        return false
    }
    let labels = domain.split(separator: ".", omittingEmptySubsequences: false)
    guard labels.count >= 2 else { return false }
    for (idx, label) in labels.enumerated() {
        guard !label.isEmpty, label.count <= 63, !label.hasPrefix("-"), !label.hasSuffix("-") else { return false }
        let isTld = idx == labels.count - 1
        if isTld && label.count < 2 { return false }
        for scalar in label.unicodeScalars {
            let v = scalar.value
            let isAlpha = (v >= 0x41 && v <= 0x5A) || (v >= 0x61 && v <= 0x7A)
            let isDigit = (v >= 0x30 && v <= 0x39)
            if isTld {
                if !isAlpha { return false }
            } else if !isAlpha && !isDigit && v != 0x2D {
                return false
            }
        }
    }
    return true
}

/// Validates a user-entered URL input: must satisfy `isSafeCatalogUrl` AND look like a valid URL/path.
private func isValidSafeUrlInput(_ raw: String) -> Bool {
    let trimmed = ToneSecurityPolicy.stripAsciiControlChars(raw).trimmingCharacters(in: .whitespacesAndNewlines)
    guard !trimmed.isEmpty else { return false }
    guard isSafeCatalogUrl(trimmed) else { return false }
    if trimmed.hasPrefix("/") || trimmed.hasPrefix("./") || trimmed.hasPrefix("../") || trimmed.hasPrefix("#") {
        return true
    }
    if let url = URL(string: trimmed), let scheme = url.scheme?.lowercased() {
        switch scheme {
        case "http", "https":
            return !(url.host?.isEmpty ?? true)
        case "mailto":
            return trimmed.count > "mailto:".count
        case "tel":
            return trimmed.count > "tel:".count
        default:
            return false
        }
    }
    return false
}

/// Validates all descendant elements with `validate` rules under `rootElementKey` (typically a `Form`).
public func validateFormFields(
    spec: ToneSpec,
    rootElementKey: String,
    context: ToneEvalContext
) -> [String: String] {
    var errors: [String: String] = [:]
    var visited: Set<String> = []

    func walk(_ key: String, depth: Int) {
        guard depth <= ToneSecurityLimits.maxSpecDepth else { return }
        guard !visited.contains(key) else { return }
        visited.insert(key)

        guard let element = spec.elements[key] else { return }
        if !evaluateVisibility(element.visible, context: context) {
            return
        }

        if let rule = element.validate {
            let candidateRaw: JSONValue? =
                element.props["value"] ??
                element.props["checked"] ??
                element.props["open"]
            let resolved: JSONValue?
            if let candidateRaw {
                resolved = try? resolveDynamicValue(candidateRaw, context: context)
            } else {
                resolved = nil
            }
            let result = validateFieldValue(resolved, rule: rule)
            if !result.isValid, let msg = result.message {
                errors[key] = msg
            }
        }

        if let children = element.children {
            for child in children {
                walk(child, depth: depth + 1)
            }
        }
    }

    walk(rootElementKey, depth: 0)
    return errors
}

// MARK: - Spec Graph Validation (Cycle, Depth, Render Budget, Catalog Whitelist)

public enum ToneValidationCode: String, Sendable, Equatable, Hashable, Codable {
    case unknownComponent = "UNKNOWN_COMPONENT"
    case forbiddenProp = "FORBIDDEN_PROP"
    case invalidProps = "INVALID_PROPS"
    case unknownAction = "UNKNOWN_ACTION"
    case invalidActionParams = "INVALID_ACTION_PARAMS"
    case missingElement = "MISSING_ELEMENT"
    case cycleDetected = "CYCLE_DETECTED"
    case invalidSpec = "INVALID_SPEC"
    case approvalRequired = "APPROVAL_REQUIRED"
    case approvalRejected = "APPROVAL_REJECTED"
    case depthExceeded = "DEPTH_EXCEEDED"
    case renderBudgetExceeded = "RENDER_BUDGET_EXCEEDED"
}

public struct ToneValidationViolation: Sendable, Equatable, Hashable {
    public let code: ToneValidationCode
    public let message: String
    public let elementKey: String?
    public let componentType: String?
    public let actionName: String?
    public let issues: [String]

    public init(
        code: ToneValidationCode,
        message: String,
        elementKey: String? = nil,
        componentType: String? = nil,
        actionName: String? = nil,
        issues: [String] = []
    ) {
        self.code = code
        self.message = message
        self.elementKey = elementKey
        self.componentType = componentType
        self.actionName = actionName
        self.issues = issues.isEmpty ? [message] : issues
    }
}

/// Validates a `ToneSpec` against a `ToneCatalog` and security invariants (cycles, max depth, render node budget).
public func validateSpecGraph(
    _ spec: ToneSpec,
    catalog: ToneCatalog,
    isStreaming: Bool = false
) -> [ToneValidationViolation] {
    var violations: [ToneValidationViolation] = []

    if spec.root.isEmpty {
        if !isStreaming {
            violations.append(
                ToneValidationViolation(
                    code: .invalidSpec,
                    message: "Spec root key is empty."
                )
            )
        }
        return violations
    }

    if spec.elements[spec.root] == nil {
        if !isStreaming {
            violations.append(
                ToneValidationViolation(
                    code: .missingElement,
                    message: "Root element \"\(spec.root)\" does not exist in spec.elements.",
                    elementKey: spec.root
                )
            )
        }
        return violations
    }

    if let specState = spec.state,
       let stateViolation = ToneSecurityPolicy.findForbiddenPropViolation(.object(specState), path: "state") {
        violations.append(
            ToneValidationViolation(
                code: .forbiddenProp,
                message: "[state] \(stateViolation)"
            )
        )
    }

    // 1. Validate every element's component registration, props safety, children references, and action declarations.
    for (key, element) in spec.elements {
        if ToneSecurityPolicy.forbiddenObjectKeys.contains(key) {
            violations.append(
                ToneValidationViolation(
                    code: .forbiddenProp,
                    message: "Forbidden element key \"\(key)\" is blocked by catalog security policy.",
                    elementKey: key
                )
            )
        }

        if let slot = element.slot, ToneSecurityPolicy.forbiddenObjectKeys.contains(slot) {
            violations.append(
                ToneValidationViolation(
                    code: .forbiddenProp,
                    message: "[\(key)].slot uses forbidden key \"\(slot)\".",
                    elementKey: key,
                    componentType: element.type
                )
            )
        }

        if let repeatSpec = element.repeatSpec {
            if !repeatSpec.statePath.hasPrefix("/") || (try? parseJsonPointer(repeatSpec.statePath)) == nil {
                violations.append(
                    ToneValidationViolation(
                        code: .invalidSpec,
                        message: "[\(key)].repeat.statePath \"\(repeatSpec.statePath)\" must be a safe JSON Pointer starting with \"/\".",
                        elementKey: key,
                        componentType: element.type
                    )
                )
            }
            if let repeatKey = repeatSpec.key, ToneSecurityPolicy.forbiddenObjectKeys.contains(repeatKey) {
                violations.append(
                    ToneValidationViolation(
                        code: .forbiddenProp,
                        message: "[\(key)].repeat.key uses forbidden key \"\(repeatKey)\".",
                        elementKey: key,
                        componentType: element.type
                    )
                )
            }
        }
        if !catalog.hasComponent(element.type) {
            violations.append(
                ToneValidationViolation(
                    code: .unknownComponent,
                    message: "[\(key)] Component \"\(element.type)\" is not registered in catalog \"\(catalog.name)\".",
                    elementKey: key,
                    componentType: element.type
                )
            )
        }

        if let forbidden = ToneSecurityPolicy.findForbiddenPropViolation(.object(element.props)) {
            violations.append(
                ToneValidationViolation(
                    code: .forbiddenProp,
                    message: "[\(key)] \(forbidden)",
                    elementKey: key,
                    componentType: element.type
                )
            )
        }

        if !isStreaming, let children = element.children {
            for childId in children where spec.elements[childId] == nil {
                violations.append(
                    ToneValidationViolation(
                        code: .missingElement,
                        message: "[\(key)] references missing child element \"\(childId)\".",
                        elementKey: key,
                        componentType: element.type
                    )
                )
            }
        }

        if let events = element.on {
            for (eventName, trigger) in events {
                for binding in trigger.bindings {
                    if !catalog.hasAction(binding.action) {
                        violations.append(
                            ToneValidationViolation(
                                code: .unknownAction,
                                message: "[\(key)].on.\(eventName) references undeclared action \"\(binding.action)\".",
                                elementKey: key,
                                actionName: binding.action
                            )
                        )
                    } else if let params = binding.params,
                              let forbidden = ToneSecurityPolicy.findForbiddenPropViolation(.object(params)) {
                        violations.append(
                            ToneValidationViolation(
                                code: .forbiddenProp,
                                message: "[\(key)].on.\(eventName) \(forbidden)",
                                elementKey: key,
                                actionName: binding.action
                            )
                        )
                    }
                }
            }
        }

        if let watchers = element.watch {
            for (watchPath, trigger) in watchers {
                if (try? parseJsonPointer(watchPath)) == nil || !watchPath.hasPrefix("/") {
                    violations.append(
                        ToneValidationViolation(
                            code: .invalidSpec,
                            message: "[\(key)].watch key \"\(watchPath)\" must be a safe JSON Pointer starting with \"/\".",
                            elementKey: key
                        )
                    )
                }
                for binding in trigger.bindings {
                    if !catalog.hasAction(binding.action) {
                        violations.append(
                            ToneValidationViolation(
                                code: .unknownAction,
                                message: "[\(key)].watch[\"\(watchPath)\"] references undeclared action \"\(binding.action)\".",
                                elementKey: key,
                                actionName: binding.action
                            )
                        )
                    } else if let params = binding.params,
                              let forbidden = ToneSecurityPolicy.findForbiddenPropViolation(.object(params)) {
                        violations.append(
                            ToneValidationViolation(
                                code: .forbiddenProp,
                                message: "[\(key)].watch[\"\(watchPath)\"] \(forbidden)",
                                elementKey: key,
                                actionName: binding.action
                            )
                        )
                    }
                }
            }
        }
    }

    // 2. Graph DFS: cycle detection, MAX_SPEC_DEPTH (32), and MAX_RENDER_NODES (500) diamond-DAG guard.
    struct NodeStats {
        let expandedNodes: Int
        let maxHeight: Int
    }

    var visiting: Set<String> = []
    var memo: [String: NodeStats] = [:]
    var depthViolationRecorded = false

    func inspect(_ nodeId: String, depth: Int) -> NodeStats {
        if visiting.contains(nodeId) {
            violations.append(
                ToneValidationViolation(
                    code: .cycleDetected,
                    message: "Cycle detected in spec.elements involving \"\(nodeId)\".",
                    elementKey: nodeId
                )
            )
            return NodeStats(expandedNodes: 1, maxHeight: 0)
        }
        if let cached = memo[nodeId] {
            if !depthViolationRecorded && depth + cached.maxHeight > ToneSecurityLimits.maxSpecDepth {
                depthViolationRecorded = true
                violations.append(
                    ToneValidationViolation(
                        code: .depthExceeded,
                        message: "Maximum spec nesting depth exceeded (limit: \(ToneSecurityLimits.maxSpecDepth)) at \"\(nodeId)\".",
                        elementKey: nodeId
                    )
                )
            }
            return cached
        }
        if !depthViolationRecorded && depth > ToneSecurityLimits.maxSpecDepth {
            depthViolationRecorded = true
            violations.append(
                ToneValidationViolation(
                    code: .depthExceeded,
                    message: "Maximum spec nesting depth exceeded (limit: \(ToneSecurityLimits.maxSpecDepth)) at \"\(nodeId)\".",
                    elementKey: nodeId
                )
            )
            return NodeStats(expandedNodes: 1, maxHeight: 0)
        }

        visiting.insert(nodeId)
        var expanded = 1
        var maxHeight = 0

        if let el = spec.elements[nodeId], let children = el.children {
            for childId in children where spec.elements[childId] != nil {
                let childStats = inspect(childId, depth: depth + 1)
                expanded = min(ToneSecurityLimits.maxRenderNodes + 1, expanded + childStats.expandedNodes)
                maxHeight = max(maxHeight, childStats.maxHeight + 1)
            }
        }

        visiting.remove(nodeId)
        let stats = NodeStats(expandedNodes: expanded, maxHeight: maxHeight)
        memo[nodeId] = stats
        return stats
    }

    let rootStats = inspect(spec.root, depth: 0)
    if rootStats.expandedNodes > ToneSecurityLimits.maxRenderNodes {
        violations.append(
            ToneValidationViolation(
                code: .renderBudgetExceeded,
                message: "Spec expands to more than \(ToneSecurityLimits.maxRenderNodes) rendered elements (possible DAG explosion).",
                elementKey: spec.root
            )
        )
    }

    return violations
}
