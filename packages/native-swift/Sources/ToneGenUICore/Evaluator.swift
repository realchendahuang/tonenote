import Foundation

// MARK: - Pure Function Registry (18 Whitelisted Pure Functions)

public typealias TonePureFunction = @Sendable ([JSONValue]) -> JSONValue

public enum ToneBuiltInFunctions {
    /// All 18 whitelisted pure calculation & formatting functions (zero eval, zero RegExp, zero prototype traversal).
    public static let allNames: Set<String> = [
        "count", "sum", "avg", "min", "max",
        "first", "last", "filter", "sort",
        "round", "abs", "floor", "ceil",
        "formatNumber", "formatCurrency", "formatDate",
        "join", "coalesce",
    ]

    public static func evaluate(name: String, args: [JSONValue]) -> JSONValue? {
        switch name {
        case "count":
            return fnCount(args)
        case "sum":
            return fnSum(args)
        case "avg":
            return fnAvg(args)
        case "min":
            return fnMin(args)
        case "max":
            return fnMax(args)
        case "first":
            return fnFirst(args)
        case "last":
            return fnLast(args)
        case "filter":
            return fnFilter(args)
        case "sort":
            return fnSort(args)
        case "round":
            return fnRound(args)
        case "abs":
            return fnAbs(args)
        case "floor":
            return fnFloor(args)
        case "ceil":
            return fnCeil(args)
        case "formatNumber":
            return fnFormatNumber(args)
        case "formatCurrency":
            return fnFormatCurrency(args)
        case "formatDate":
            return fnFormatDate(args)
        case "join":
            return fnJoin(args)
        case "coalesce":
            return fnCoalesce(args)
        default:
            return nil
        }
    }

    // MARK: - Collection & Aggregation Helpers

    private static func extractNumbers(from args: [JSONValue]) -> [Double] {
        guard let first = args.first else { return [] }
        if case .array(let items) = first {
            let fieldPointer = args.count > 1 ? args[1].stringValue : nil
            return items.compactMap { item in
                let target: JSONValue?
                if let fieldPointer {
                    target = extractField(item, field: fieldPointer)
                } else {
                    target = item
                }
                return target?.doubleValue
            }
        }
        return args.compactMap { $0.doubleValue }
    }

    private static func extractField(_ item: JSONValue, field: String) -> JSONValue? {
        if field.isEmpty { return item }
        let pointer = field.hasPrefix("/") ? field : "/\(escapePointerSegment(field))"
        return (try? getByPointer(item, pointer: pointer)) ?? nil
    }

    // MARK: - 18 Functions

    private static func fnCount(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first else { return .number(0) }
        switch first {
        case .array(let arr): return .number(Double(arr.count))
        case .object(let dict): return .number(Double(dict.count))
        case .string(let str): return .number(Double(str.count))
        case .null: return .number(0)
        default: return .number(1)
        }
    }

    private static func fnSum(_ args: [JSONValue]) -> JSONValue {
        let nums = extractNumbers(from: args)
        return .number(nums.reduce(0, +))
    }

    private static func fnAvg(_ args: [JSONValue]) -> JSONValue {
        let nums = extractNumbers(from: args)
        guard !nums.isEmpty else { return .number(0) }
        return .number(nums.reduce(0, +) / Double(nums.count))
    }

    private static func fnMin(_ args: [JSONValue]) -> JSONValue {
        let nums = extractNumbers(from: args)
        guard let m = nums.min() else { return .null }
        return .number(m)
    }

    private static func fnMax(_ args: [JSONValue]) -> JSONValue {
        let nums = extractNumbers(from: args)
        guard let m = nums.max() else { return .null }
        return .number(m)
    }

    private static func fnFirst(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first, case .array(let arr) = first else { return .null }
        return arr.first ?? .null
    }

    private static func fnLast(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first, case .array(let arr) = first else { return .null }
        return arr.last ?? .null
    }

    /// `filter(array, fieldPointerOrKey, expectedOrOp?, expectedValue?)`
    /// - With 2 args: keeps items where field is truthy.
    /// - With 3 args: keeps items where field == expectedValue.
    /// - With 4 args: keeps items where `field <op> expectedValue` (`eq`, `neq`, `gt`, `gte`, `lt`, `lte`, `contains`, `startsWith`, `endsWith`, `in`).
    private static func fnFilter(_ args: [JSONValue]) -> JSONValue {
        guard args.count >= 2, case .array(let arr) = args[0] else {
            return .array([])
        }
        guard let field = args[1].stringValue else {
            return .array(arr.filter { $0.isTruthy })
        }
        if args.count >= 4, let op = args[2].stringValue {
            let rhs = args[3]
            return .array(arr.filter { item in
                let lhs = extractField(item, field: field) ?? .null
                switch op {
                case "eq", "==", "===":
                    return lhs == rhs
                case "neq", "!=", "!==":
                    return lhs != rhs
                case "gt", ">":
                    guard let a = lhs.doubleValue, let b = rhs.doubleValue else { return false }
                    return a > b
                case "gte", ">=":
                    guard let a = lhs.doubleValue, let b = rhs.doubleValue else { return false }
                    return a >= b
                case "lt", "<":
                    guard let a = lhs.doubleValue, let b = rhs.doubleValue else { return false }
                    return a < b
                case "lte", "<=":
                    guard let a = lhs.doubleValue, let b = rhs.doubleValue else { return false }
                    return a <= b
                case "contains":
                    if case .string(let s) = lhs, case .string(let sub) = rhs {
                        return s.contains(sub)
                    }
                    if case .array(let list) = lhs {
                        return list.contains(rhs)
                    }
                    return false
                case "startsWith":
                    if case .string(let s) = lhs, case .string(let prefix) = rhs {
                        return s.hasPrefix(prefix)
                    }
                    return false
                case "endsWith":
                    if case .string(let s) = lhs, case .string(let suffix) = rhs {
                        return s.hasSuffix(suffix)
                    }
                    return false
                case "in":
                    if case .array(let list) = rhs {
                        return list.contains(lhs)
                    }
                    return false
                default:
                    return false
                }
            })
        }
        if args.count >= 3 {
            let expected = args[2]
            return .array(arr.filter { item in
                extractField(item, field: field) == expected
            })
        }
        return .array(arr.filter { item in
            (extractField(item, field: field) ?? .null).isTruthy
        })
    }

    /// `sort(array, fieldPointerOrKey?, direction?)` where direction is `"asc"` (default) or `"desc"`.
    private static func fnSort(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first, case .array(let arr) = first else {
            return .array([])
        }
        var field: String?
        var descending = false

        if args.count == 2, let secondStr = args[1].stringValue {
            let lower = secondStr.lowercased()
            if lower == "asc" || lower == "desc" {
                descending = lower == "desc"
            } else {
                field = secondStr
            }
        } else if args.count >= 3 {
            field = args[1].stringValue
            if let dir = args[2].stringValue?.lowercased() {
                descending = dir == "desc"
            }
        }

        let sorted = arr.sorted { lhs, rhs in
            let a = field.flatMap { extractField(lhs, field: $0) } ?? lhs
            let b = field.flatMap { extractField(rhs, field: $0) } ?? rhs
            let cmp = compareJSONValues(a, b)
            return descending ? (cmp > 0) : (cmp < 0)
        }
        return .array(sorted)
    }

    private static func compareJSONValues(_ a: JSONValue, _ b: JSONValue) -> Int {
        if let na = a.doubleValue, let nb = b.doubleValue {
            if na < nb { return -1 }
            if na > nb { return 1 }
            return 0
        }
        let sa = a.displayString
        let sb = b.displayString
        if sa < sb { return -1 }
        if sa > sb { return 1 }
        return 0
    }

    private static func fnRound(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .null }
        let decimals = max(0, min(10, args.count > 1 ? (args[1].intValue ?? 0) : 0))
        let factor = pow(10.0, Double(decimals))
        return .number((n * factor).rounded() / factor)
    }

    private static func fnAbs(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .null }
        return .number(Swift.abs(n))
    }

    private static func fnFloor(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .null }
        return .number(Foundation.floor(n))
    }

    private static func fnCeil(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .null }
        return .number(Foundation.ceil(n))
    }

    private static func fnFormatNumber(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .string("") }
        let formatter = NumberFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.numberStyle = .decimal
        formatter.usesGroupingSeparator = true
        formatter.groupingSeparator = ","
        formatter.decimalSeparator = "."
        if args.count > 1, let decimals = args[1].intValue {
            let clamped = max(0, min(10, decimals))
            formatter.minimumFractionDigits = clamped
            formatter.maximumFractionDigits = clamped
        } else {
            formatter.minimumFractionDigits = 0
            formatter.maximumFractionDigits = 2
        }
        return .string(formatter.string(from: NSNumber(value: n)) ?? String(n))
    }

    private static func fnFormatCurrency(_ args: [JSONValue]) -> JSONValue {
        guard let n = args.first?.doubleValue else { return .string("") }
        let currency = (args.count > 1 ? args[1].stringValue : nil)?.uppercased() ?? "USD"
        let decimals = max(0, min(6, args.count > 2 ? (args[2].intValue ?? 2) : 2))

        let symbol: String
        switch currency {
        case "USD": symbol = "$"
        case "CNY", "JPY": symbol = "¥"
        case "EUR": symbol = "€"
        case "GBP": symbol = "£"
        case "KRW": symbol = "₩"
        default: symbol = "\(currency) "
        }

        let formatter = NumberFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.numberStyle = .decimal
        formatter.usesGroupingSeparator = true
        formatter.groupingSeparator = ","
        formatter.decimalSeparator = "."
        formatter.minimumFractionDigits = decimals
        formatter.maximumFractionDigits = decimals

        let absVal = Swift.abs(n)
        let formatted = formatter.string(from: NSNumber(value: absVal)) ?? String(absVal)
        return .string(n < 0 ? "-\(symbol)\(formatted)" : "\(symbol)\(formatted)")
    }

    private static func fnFormatDate(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first else { return .string("") }
        let style = (args.count > 1 ? args[1].stringValue : nil)?.lowercased() ?? "date"

        let date: Date?
        if let ts = first.doubleValue {
            // Heuristic: values > 10_000_000_000 are epoch milliseconds; otherwise epoch seconds.
            let seconds = abs(ts) > 10_000_000_000 ? ts / 1000.0 : ts
            date = Date(timeIntervalSince1970: seconds)
        } else if let str = first.stringValue {
            date = parseISO8601Date(str)
        } else {
            date = nil
        }

        guard let resolvedDate = date else {
            return .string(first.displayString)
        }

        let df = DateFormatter()
        df.locale = Locale(identifier: "en_US_POSIX")
        df.timeZone = TimeZone(secondsFromGMT: 0)
        switch style {
        case "iso":
            df.dateFormat = "yyyy-MM-dd'T'HH:mm:ss'Z'"
        case "short":
            df.dateFormat = "MM/dd/yy"
        case "medium":
            df.dateFormat = "MMM d, yyyy"
        case "long":
            df.dateFormat = "MMMM d, yyyy"
        case "time":
            df.dateFormat = "HH:mm:ss"
        case "datetime":
            df.dateFormat = "yyyy-MM-dd HH:mm"
        default:
            df.dateFormat = "yyyy-MM-dd"
        }
        return .string(df.string(from: resolvedDate))
    }

    private static func parseISO8601Date(_ str: String) -> Date? {
        let isoFrac = ISO8601DateFormatter()
        isoFrac.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        if let d = isoFrac.date(from: str) { return d }

        let iso = ISO8601DateFormatter()
        iso.formatOptions = [.withInternetDateTime]
        if let d = iso.date(from: str) { return d }

        let dateOnly = DateFormatter()
        dateOnly.locale = Locale(identifier: "en_US_POSIX")
        dateOnly.timeZone = TimeZone(secondsFromGMT: 0)
        dateOnly.dateFormat = "yyyy-MM-dd"
        return dateOnly.date(from: str)
    }

    private static func fnJoin(_ args: [JSONValue]) -> JSONValue {
        guard let first = args.first, case .array(let arr) = first else {
            return .string("")
        }
        let separator = (args.count > 1 ? args[1].stringValue : nil) ?? ", "
        return .string(arr.map(\.displayString).joined(separator: separator))
    }

    private static func fnCoalesce(_ args: [JSONValue]) -> JSONValue {
        for arg in args {
            if case .null = arg {
                continue
            }
            return arg
        }
        return .null
    }
}

// MARK: - Evaluation Context

public struct ToneEvalContext: Sendable {
    public let state: [String: JSONValue]
    public let eventPayload: [String: JSONValue]?
    public let repeatItem: JSONValue?
    public let repeatIndex: Int?
    public let customFunctions: [String: TonePureFunction]

    public init(
        state: [String: JSONValue] = [:],
        eventPayload: [String: JSONValue]? = nil,
        repeatItem: JSONValue? = nil,
        repeatIndex: Int? = nil,
        customFunctions: [String: TonePureFunction] = [:]
    ) {
        self.state = state
        self.eventPayload = eventPayload
        self.repeatItem = repeatItem
        self.repeatIndex = repeatIndex
        self.customFunctions = customFunctions
    }

    /// Creates a new context freezing an iteration's `$item` and `$index` closure snapshot.
    public func freezingRepeat(item: JSONValue, index: Int) -> ToneEvalContext {
        ToneEvalContext(
            state: state,
            eventPayload: eventPayload,
            repeatItem: item,
            repeatIndex: index,
            customFunctions: customFunctions
        )
    }

    public func withEventPayload(_ payload: [String: JSONValue]?) -> ToneEvalContext {
        ToneEvalContext(
            state: state,
            eventPayload: payload,
            repeatItem: repeatItem,
            repeatIndex: repeatIndex,
            customFunctions: customFunctions
        )
    }

    public func withState(_ nextState: [String: JSONValue]) -> ToneEvalContext {
        ToneEvalContext(
            state: nextState,
            eventPayload: eventPayload,
            repeatItem: repeatItem,
            repeatIndex: repeatIndex,
            customFunctions: customFunctions
        )
    }
}

// MARK: - Visibility Evaluation

public func evaluateVisibility(
    _ condition: VisibilityCondition?,
    context: ToneEvalContext,
    depth: Int = 0
) -> Bool {
    guard depth <= ToneSecurityLimits.maxSpecDepth else { return false }
    guard let condition else { return true }

    switch condition {
    case .boolean(let flag):
        return flag
    case .all(let items), .and(let items):
        return items.allSatisfy { evaluateVisibility($0, context: context, depth: depth + 1) }
    case .or(let items):
        return items.contains { evaluateVisibility($0, context: context, depth: depth + 1) }
    case .not(let inner):
        return !evaluateVisibility(inner, context: context, depth: depth + 1)
    case .stateRule(let rule):
        let left: JSONValue
        if rule.statePath == "$index" {
            left = context.repeatIndex.map { .number(Double($0)) } ?? .null
        } else if rule.statePath.hasPrefix("$item") {
            let sub = String(rule.statePath.dropFirst("$item".count))
            left = resolveItemPath(sub, item: context.repeatItem)
        } else {
            left = ((try? getByPointer(context.state, pointer: rule.statePath)) ?? nil) ?? .null
        }

        let hasOperator =
            rule.eq != nil ||
            rule.neq != nil ||
            rule.gt != nil ||
            rule.gte != nil ||
            rule.lt != nil ||
            rule.lte != nil

        var result: Bool
        if !hasOperator {
            result = left.isTruthy
        } else {
            result = true
            if let eqOperand = rule.eq {
                let right = resolveOperand(eqOperand, context: context, depth: depth + 1)
                result = result && (left == right)
            }
            if let neqOperand = rule.neq {
                let right = resolveOperand(neqOperand, context: context, depth: depth + 1)
                result = result && (left != right)
            }
            if let gtOperand = rule.gt {
                let right = resolveOperand(gtOperand, context: context, depth: depth + 1)
                result = result && compareNumeric(left, right, >)
            }
            if let gteOperand = rule.gte {
                let right = resolveOperand(gteOperand, context: context, depth: depth + 1)
                result = result && compareNumeric(left, right, >=)
            }
            if let ltOperand = rule.lt {
                let right = resolveOperand(ltOperand, context: context, depth: depth + 1)
                result = result && compareNumeric(left, right, <)
            }
            if let lteOperand = rule.lte {
                let right = resolveOperand(lteOperand, context: context, depth: depth + 1)
                result = result && compareNumeric(left, right, <=)
            }
        }
        return rule.not == true ? !result : result
    }
}

private func resolveOperand(_ operand: JSONValue, context: ToneEvalContext, depth: Int) -> JSONValue {
    if ToneDynamicValue.isDynamicExpression(operand) {
        return (try? resolveDynamicValue(operand, context: context, depth: depth)) ?? .null
    }
    return operand
}

private func compareNumeric(_ lhs: JSONValue, _ rhs: JSONValue, _ op: (Double, Double) -> Bool) -> Bool {
    guard let a = lhs.doubleValue, let b = rhs.doubleValue else { return false }
    return op(a, b)
}

private func resolveItemPath(_ path: String, item: JSONValue?) -> JSONValue {
    guard let item else { return .null }
    if path.isEmpty { return item }
    return ((try? getByPointer(item, pointer: path)) ?? nil) ?? .null
}

// MARK: - Dynamic Expression Resolution

/// Recursively resolves `$state`, `$bindState`, `$event`, `$template`, `$cond`, `$item`, `$index`, and `$fn`
/// expressions against live state, event payload, and frozen `$repeat` iteration context.
public func resolveDynamicValue(
    _ value: JSONValue,
    context: ToneEvalContext,
    depth: Int = 0
) throws -> JSONValue {
    guard depth <= ToneSecurityLimits.maxSpecDepth else {
        throw ToneCoreError.maxDepthExceeded(limit: ToneSecurityLimits.maxSpecDepth)
    }

    if let expr = ToneDynamicValue.parseExpression(from: value) {
        switch expr {
        case .stateRef(let path):
            return try getByPointer(context.state, pointer: path) ?? .null
        case .bindState(let path):
            return try getByPointer(context.state, pointer: path) ?? .null
        case .eventRef(let path):
            guard let payload = context.eventPayload else { return .null }
            return try getByPointer(payload, pointer: path) ?? .null
        case .itemRef(let path):
            guard let item = context.repeatItem else { return .null }
            if path.isEmpty { return item }
            return try getByPointer(item, pointer: path) ?? .null
        case .indexRef:
            guard let idx = context.repeatIndex else { return .null }
            return .number(Double(idx))
        case .template(let template):
            return .string(try interpolateTemplate(template, context: context))
        case .cond(let condition, let thenValue, let elseValue):
            let branch = evaluateVisibility(condition, context: context, depth: depth + 1)
                ? thenValue
                : (elseValue ?? .null)
            return try resolveDynamicValue(branch, context: context, depth: depth + 1)
        case .fnExpr(let name, let rawArgs):
            var evaluatedArgs: [JSONValue] = []
            evaluatedArgs.reserveCapacity(rawArgs.count)
            for arg in rawArgs {
                evaluatedArgs.append(try resolveDynamicValue(arg, context: context, depth: depth + 1))
            }
            if let custom = context.customFunctions[name] {
                return custom(evaluatedArgs)
            }
            if let builtInResult = ToneBuiltInFunctions.evaluate(name: name, args: evaluatedArgs) {
                return builtInResult
            }
            throw ToneCoreError.unknownFunction(name)
        case .literal(let raw):
            return raw
        }
    }

    switch value {
    case .array(let items):
        var out: [JSONValue] = []
        out.reserveCapacity(items.count)
        for item in items {
            out.append(try resolveDynamicValue(item, context: context, depth: depth + 1))
        }
        return .array(out)
    case .object(let dict):
        var out: [String: JSONValue] = [:]
        out.reserveCapacity(dict.count)
        for (key, entry) in dict {
            if isForbiddenObjectKey(key) {
                throw ToneCoreError.forbiddenKey(key: key, pointer: key)
            }
            out[key] = try resolveDynamicValue(entry, context: context, depth: depth + 1)
        }
        return .object(out)
    default:
        return value
    }
}

/// Resolves all prop values on an element while preserving `$bindState` path mappings separately.
public func resolveElementProps(
    _ props: [String: JSONValue],
    context: ToneEvalContext
) throws -> (resolved: [String: JSONValue], bindPaths: [String: String]) {
    var resolved: [String: JSONValue] = [:]
    var bindPaths: [String: String] = [:]
    resolved.reserveCapacity(props.count)

    for (key, raw) in props {
        if isForbiddenObjectKey(key) {
            throw ToneCoreError.forbiddenKey(key: key, pointer: key)
        }
        if let bindPath = ToneDynamicValue.bindStatePath(from: raw) {
            bindPaths[key] = bindPath
        }
        resolved[key] = try resolveDynamicValue(raw, context: context, depth: 0)
    }
    return (resolved, bindPaths)
}

/// Interpolates `${/state/pointer}`, `${$item}`, `${$item/field}`, and `${$index}` tokens inside `$template`.
private func interpolateTemplate(_ template: String, context: ToneEvalContext) throws -> String {
    var result = ""
    var idx = template.startIndex
    while idx < template.endIndex {
        if template[idx] == "$",
           let next = template.index(idx, offsetBy: 1, limitedBy: template.endIndex),
           next < template.endIndex,
           template[next] == "{",
           let closeBrace = template[next...].firstIndex(of: "}") {
            let exprStart = template.index(after: next)
            let token = String(template[exprStart..<closeBrace])
            let resolved: JSONValue?
            if token == "$index" {
                resolved = context.repeatIndex.map { .number(Double($0)) }
            } else if token == "$item" {
                resolved = context.repeatItem
            } else if token.hasPrefix("$item/") {
                let subPointer = String(token.dropFirst("$item".count))
                resolved = context.repeatItem.flatMap { try? getByPointer($0, pointer: subPointer) }
            } else if token.hasPrefix("/") {
                resolved = try getByPointer(context.state, pointer: token)
            } else {
                // Keep unrecognized literal untouched.
                result.append(contentsOf: template[idx...closeBrace])
                idx = template.index(after: closeBrace)
                continue
            }
            if let resolved {
                result.append(resolved.displayString)
            }
            idx = template.index(after: closeBrace)
        } else {
            result.append(template[idx])
            idx = template.index(after: idx)
        }
    }
    return result
}

// MARK: - $repeat Expansion & Context Freezing

public struct ToneRepeatExpansion: Sendable {
    public let key: String
    public let index: Int
    public let item: JSONValue
    public let frozenContext: ToneEvalContext

    public init(key: String, index: Int, item: JSONValue, frozenContext: ToneEvalContext) {
        self.key = key
        self.index = index
        self.item = item
        self.frozenContext = frozenContext
    }
}

/// Expands an element's `repeat` specification against live state and freezes each item's
/// `$item` / `$index` iteration context so event bindings and children retain deterministic snapshots.
public func expandRepeat(
    spec: RepeatSpec,
    baseKey: String,
    context: ToneEvalContext
) throws -> [ToneRepeatExpansion] {
    guard let rawList = try getByPointer(context.state, pointer: spec.statePath),
          case .array(let items) = rawList else {
        return []
    }
    var seenKeys: Set<String> = []
    var expansions: [ToneRepeatExpansion] = []
    expansions.reserveCapacity(items.count)

    for (index, item) in items.enumerated() {
        let candidateKey: String
        if let keyField = spec.key, !keyField.isEmpty {
            let pointer = keyField.hasPrefix("/") ? keyField : "/\(escapePointerSegment(keyField))"
            if let extracted = try? getByPointer(item, pointer: pointer), !extracted.isNull {
                let suffix = extracted.displayString
                candidateKey = suffix.isEmpty ? "\(baseKey)#\(index)" : "\(baseKey)::\(suffix)"
            } else {
                candidateKey = "\(baseKey)#\(index)"
            }
        } else {
            candidateKey = "\(baseKey)#\(index)"
        }

        let uniqueKey: String
        if seenKeys.contains(candidateKey) {
            uniqueKey = "\(candidateKey)#\(index)"
        } else {
            uniqueKey = candidateKey
        }
        seenKeys.insert(uniqueKey)

        expansions.append(
            ToneRepeatExpansion(
                key: uniqueKey,
                index: index,
                item: item,
                frozenContext: context.freezingRepeat(item: item, index: index)
            )
        )
    }

    return expansions
}
