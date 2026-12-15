import Foundation

// MARK: - JSONValue

/// Strongly-typed, `Sendable`, `Codable` JSON value used across Tone GenUI specs, state trees,
/// RFC 6902 patches, and expression evaluation.
public enum JSONValue: Sendable, Equatable, Hashable {
    case null
    case bool(Bool)
    case number(Double)
    case string(String)
    case array([JSONValue])
    case object([String: JSONValue])

    public var isNull: Bool {
        if case .null = self { return true }
        return false
    }

    public var boolValue: Bool? {
        if case .bool(let v) = self { return v }
        return nil
    }

    public var doubleValue: Double? {
        if case .number(let v) = self, v.isFinite { return v }
        return nil
    }

    public var intValue: Int? {
        guard case .number(let v) = self, v.isFinite else { return nil }
        return Int(exactly: v.rounded(.towardZero))
    }

    public var stringValue: String? {
        if case .string(let v) = self { return v }
        return nil
    }

    public var arrayValue: [JSONValue]? {
        if case .array(let v) = self { return v }
        return nil
    }

    public var objectValue: [String: JSONValue]? {
        if case .object(let v) = self { return v }
        return nil
    }

    /// JavaScript-aligned truthiness for visibility conditions and conditionals.
    public var isTruthy: Bool {
        switch self {
        case .null:
            return false
        case .bool(let v):
            return v
        case .number(let v):
            return v != 0 && !v.isNaN
        case .string(let v):
            return !v.isEmpty
        case .array, .object:
            return true
        }
    }

    /// Human-readable scalar interpolation representation used by `$template` and `join`.
    public var displayString: String {
        switch self {
        case .null:
            return ""
        case .bool(let v):
            return v ? "true" : "false"
        case .number(let v):
            if v.isFinite && v.rounded(.towardZero) == v && abs(v) < 1e15 {
                return String(Int64(v))
            }
            return String(v)
        case .string(let v):
            return v
        case .array, .object:
            let encoder = JSONEncoder()
            encoder.outputFormatting = [.sortedKeys]
            if let data = try? encoder.encode(self), let text = String(data: data, encoding: .utf8) {
                return text
            }
            return ""
        }
    }

    public subscript(key: String) -> JSONValue? {
        guard case .object(let dict) = self else { return nil }
        return dict[key]
    }

    public subscript(index: Int) -> JSONValue? {
        guard case .array(let arr) = self, index >= 0, index < arr.count else { return nil }
        return arr[index]
    }
}

extension JSONValue: Codable {
    public init(from decoder: Decoder) throws {
        let container = try decoder.singleValueContainer()
        if container.decodeNil() {
            self = .null
        } else if let bool = try? container.decode(Bool.self) {
            self = .bool(bool)
        } else if let int = try? container.decode(Int.self) {
            self = .number(Double(int))
        } else if let double = try? container.decode(Double.self) {
            self = .number(double)
        } else if let string = try? container.decode(String.self) {
            self = .string(string)
        } else if let array = try? container.decode([JSONValue].self) {
            self = .array(array)
        } else if let object = try? container.decode([String: JSONValue].self) {
            self = .object(object)
        } else {
            throw DecodingError.dataCorruptedError(
                in: container,
                debugDescription: "Unsupported JSON value encountered."
            )
        }
    }

    public func encode(to encoder: Encoder) throws {
        var container = encoder.singleValueContainer()
        switch self {
        case .null:
            try container.encodeNil()
        case .bool(let v):
            try container.encode(v)
        case .number(let v):
            if v.isFinite && v.rounded(.towardZero) == v && abs(v) <= Double(Int.max / 2) {
                try container.encode(Int(v))
            } else {
                try container.encode(v)
            }
        case .string(let v):
            try container.encode(v)
        case .array(let arr):
            try container.encode(arr)
        case .object(let dict):
            try container.encode(dict)
        }
    }
}

extension JSONValue: ExpressibleByNilLiteral {
    public init(nilLiteral: ()) { self = .null }
}

extension JSONValue: ExpressibleByBooleanLiteral {
    public init(booleanLiteral value: Bool) { self = .bool(value) }
}

extension JSONValue: ExpressibleByIntegerLiteral {
    public init(integerLiteral value: Int) { self = .number(Double(value)) }
}

extension JSONValue: ExpressibleByFloatLiteral {
    public init(floatLiteral value: Double) { self = .number(value) }
}

extension JSONValue: ExpressibleByStringLiteral {
    public init(stringLiteral value: String) { self = .string(value) }
}

extension JSONValue: ExpressibleByArrayLiteral {
    public init(arrayLiteral elements: JSONValue...) { self = .array(elements) }
}

extension JSONValue: ExpressibleByDictionaryLiteral {
    public init(dictionaryLiteral elements: (String, JSONValue)...) {
        var dict: [String: JSONValue] = [:]
        dict.reserveCapacity(elements.count)
        for (k, v) in elements {
            dict[k] = v
        }
        self = .object(dict)
    }
}

// MARK: - Dynamic Expressions ($state, $bindState, $event, $template, $cond, $item, $index, $fn)

/// Declarative dynamic value expressions supported anywhere inside ToneSpec element props and action params.
public indirect enum ToneDynamicValue: Sendable, Equatable, Hashable {
    case stateRef(String)
    case bindState(String)
    case eventRef(String)
    case template(String)
    case cond(condition: VisibilityCondition, thenValue: JSONValue, elseValue: JSONValue?)
    case itemRef(String)
    case indexRef
    case fnExpr(name: String, args: [JSONValue])
    case literal(JSONValue)

    /// Attempts to recognize a Tone dynamic expression from a raw `JSONValue`.
    /// Returns `nil` if the value is a plain static value (or non-expression object).
    public static func parseExpression(from value: JSONValue) -> ToneDynamicValue? {
        guard case .object(let dict) = value else { return nil }

        if dict.count == 1 {
            if case .string(let path) = dict["$state"], path.hasPrefix("/") {
                return .stateRef(path)
            }
            if case .string(let path) = dict["$bindState"], path.hasPrefix("/") {
                return .bindState(path)
            }
            if case .string(let path) = dict["$event"], path.hasPrefix("/") {
                return .eventRef(path)
            }
            if case .string(let tpl) = dict["$template"] {
                return .template(tpl)
            }
            if case .string(let path) = dict["$item"], path.isEmpty || path.hasPrefix("/") {
                return .itemRef(path)
            }
            if case .bool(true) = dict["$index"] {
                return .indexRef
            }
        }

        if let condRaw = dict["$cond"], let thenVal = dict["$then"] {
            let validKeys = dict.keys.allSatisfy { $0 == "$cond" || $0 == "$then" || $0 == "$else" }
            if validKeys, let condition = VisibilityCondition.fromJSONValue(condRaw) {
                return .cond(condition: condition, thenValue: thenVal, elseValue: dict["$else"])
            }
        }

        if case .string(let fnName) = dict["$fn"], !fnName.isEmpty {
            let validKeys = dict.keys.allSatisfy { $0 == "$fn" || $0 == "args" }
            if validKeys {
                if let argsRaw = dict["args"] {
                    guard case .array(let args) = argsRaw else { return nil }
                    return .fnExpr(name: fnName, args: args)
                }
                return .fnExpr(name: fnName, args: [])
            }
        }

        return nil
    }

    public static func isDynamicExpression(_ value: JSONValue) -> Bool {
        parseExpression(from: value) != nil
    }

    public static func bindStatePath(from value: JSONValue) -> String? {
        if case .bindState(let path) = parseExpression(from: value) {
            return path
        }
        return nil
    }

    public func toJSONValue() -> JSONValue {
        switch self {
        case .stateRef(let path):
            return .object(["$state": .string(path)])
        case .bindState(let path):
            return .object(["$bindState": .string(path)])
        case .eventRef(let path):
            return .object(["$event": .string(path)])
        case .template(let tpl):
            return .object(["$template": .string(tpl)])
        case .cond(let condition, let thenValue, let elseValue):
            var dict: [String: JSONValue] = [
                "$cond": condition.toJSONValue(),
                "$then": thenValue,
            ]
            if let elseValue {
                dict["$else"] = elseValue
            }
            return .object(dict)
        case .itemRef(let path):
            return .object(["$item": .string(path)])
        case .indexRef:
            return .object(["$index": .bool(true)])
        case .fnExpr(let name, let args):
            return .object(["$fn": .string(name), "args": .array(args)])
        case .literal(let raw):
            return raw
        }
    }
}

extension ToneDynamicValue: Codable {
    public init(from decoder: Decoder) throws {
        let raw = try JSONValue(from: decoder)
        if let parsed = ToneDynamicValue.parseExpression(from: raw) {
            self = parsed
        } else {
            self = .literal(raw)
        }
    }

    public func encode(to encoder: Encoder) throws {
        try toJSONValue().encode(to: encoder)
    }
}

// MARK: - VisibilityCondition

public struct StateVisibilityRule: Sendable, Equatable, Hashable, Codable {
    public let statePath: String
    public let not: Bool?
    public let eq: JSONValue?
    public let neq: JSONValue?
    public let gt: JSONValue?
    public let gte: JSONValue?
    public let lt: JSONValue?
    public let lte: JSONValue?

    public init(
        statePath: String,
        not: Bool? = nil,
        eq: JSONValue? = nil,
        neq: JSONValue? = nil,
        gt: JSONValue? = nil,
        gte: JSONValue? = nil,
        lt: JSONValue? = nil,
        lte: JSONValue? = nil
    ) {
        self.statePath = statePath
        self.not = not
        self.eq = eq
        self.neq = neq
        self.gt = gt
        self.gte = gte
        self.lt = lt
        self.lte = lte
    }

    private enum CodingKeys: String, CodingKey {
        case statePath = "$state"
        case not, eq, neq, gt, gte, lt, lte
    }

    public func toJSONValue() -> JSONValue {
        var dict: [String: JSONValue] = ["$state": .string(statePath)]
        if let not { dict["not"] = .bool(not) }
        if let eq { dict["eq"] = eq }
        if let neq { dict["neq"] = neq }
        if let gt { dict["gt"] = gt }
        if let gte { dict["gte"] = gte }
        if let lt { dict["lt"] = lt }
        if let lte { dict["lte"] = lte }
        return .object(dict)
    }
}

public indirect enum VisibilityCondition: Sendable, Equatable, Hashable {
    case boolean(Bool)
    case stateRule(StateVisibilityRule)
    case and([VisibilityCondition])
    case or([VisibilityCondition])
    case not(VisibilityCondition)
    case all([VisibilityCondition])

    public static func fromJSONValue(_ value: JSONValue) -> VisibilityCondition? {
        switch value {
        case .bool(let flag):
            return .boolean(flag)
        case .array(let items):
            var parsed: [VisibilityCondition] = []
            parsed.reserveCapacity(items.count)
            for item in items {
                guard let cond = fromJSONValue(item) else { return nil }
                parsed.append(cond)
            }
            return .all(parsed)
        case .object(let dict):
            if case .array(let list) = dict["$and"] {
                let sub = list.compactMap { fromJSONValue($0) }
                guard sub.count == list.count else { return nil }
                return .and(sub)
            }
            if case .array(let list) = dict["$or"] {
                let sub = list.compactMap { fromJSONValue($0) }
                guard sub.count == list.count else { return nil }
                return .or(sub)
            }
            if let innerRaw = dict["$not"], let inner = fromJSONValue(innerRaw) {
                return .not(inner)
            }
            if case .string(let path) = dict["$state"] {
                return .stateRule(
                    StateVisibilityRule(
                        statePath: path,
                        not: dict["not"]?.boolValue,
                        eq: dict["eq"],
                        neq: dict["neq"],
                        gt: dict["gt"],
                        gte: dict["gte"],
                        lt: dict["lt"],
                        lte: dict["lte"]
                    )
                )
            }
            return nil
        default:
            return nil
        }
    }

    public func toJSONValue() -> JSONValue {
        switch self {
        case .boolean(let flag):
            return .bool(flag)
        case .stateRule(let rule):
            return rule.toJSONValue()
        case .and(let items):
            return .object(["$and": .array(items.map { $0.toJSONValue() })])
        case .or(let items):
            return .object(["$or": .array(items.map { $0.toJSONValue() })])
        case .not(let inner):
            return .object(["$not": inner.toJSONValue()])
        case .all(let items):
            return .array(items.map { $0.toJSONValue() })
        }
    }
}

extension VisibilityCondition: Codable {
    public init(from decoder: Decoder) throws {
        let raw = try JSONValue(from: decoder)
        guard let parsed = VisibilityCondition.fromJSONValue(raw) else {
            throw DecodingError.dataCorrupted(
                DecodingError.Context(
                    codingPath: decoder.codingPath,
                    debugDescription: "Invalid VisibilityCondition JSON structure."
                )
            )
        }
        self = parsed
    }

    public func encode(to encoder: Encoder) throws {
        try toJSONValue().encode(to: encoder)
    }
}

// MARK: - RepeatSpec

public struct RepeatSpec: Sendable, Equatable, Hashable, Codable {
    public let statePath: String
    public let key: String?

    public init(statePath: String, key: String? = nil) {
        self.statePath = statePath
        self.key = key
    }
}

// MARK: - FieldValidationRule (Zero Model RegExp)

public struct BooleanRuleConstraint: Sendable, Equatable, Hashable {
    public let enabled: Bool
    public let message: String?

    public init(enabled: Bool, message: String? = nil) {
        self.enabled = enabled
        self.message = message
    }
}

extension BooleanRuleConstraint: Codable {
    public init(from decoder: Decoder) throws {
        let container = try decoder.singleValueContainer()
        if let flag = try? container.decode(Bool.self) {
            self.enabled = flag
            self.message = nil
        } else if let msg = try? container.decode(String.self) {
            self.enabled = true
            self.message = msg
        } else {
            throw DecodingError.typeMismatch(
                BooleanRuleConstraint.self,
                DecodingError.Context(
                    codingPath: decoder.codingPath,
                    debugDescription: "Expected boolean or custom error message string."
                )
            )
        }
    }

    public func encode(to encoder: Encoder) throws {
        var container = encoder.singleValueContainer()
        if let message, enabled {
            try container.encode(message)
        } else {
            try container.encode(enabled)
        }
    }
}

public struct NumericRuleConstraint<T: Codable & Sendable & Equatable & Hashable>: Sendable, Equatable, Hashable {
    public let value: T
    public let message: String?

    public init(value: T, message: String? = nil) {
        self.value = value
        self.message = message
    }
}

extension NumericRuleConstraint: Codable {
    private enum CodingKeys: String, CodingKey {
        case value, message
    }

    public init(from decoder: Decoder) throws {
        if let single = try? decoder.singleValueContainer(),
           let direct = try? single.decode(T.self) {
            self.value = direct
            self.message = nil
            return
        }
        let container = try decoder.container(keyedBy: CodingKeys.self)
        self.value = try container.decode(T.self, forKey: .value)
        self.message = try container.decodeIfPresent(String.self, forKey: .message)
    }

    public func encode(to encoder: Encoder) throws {
        if let message {
            var container = encoder.container(keyedBy: CodingKeys.self)
            try container.encode(value, forKey: .value)
            try container.encode(message, forKey: .message)
        } else {
            var container = encoder.singleValueContainer()
            try container.encode(value)
        }
    }
}

/// Declarative, ReDoS-safe field validation rule set (strictly forbids model-controlled regular expressions).
public struct FieldValidationRule: Sendable, Equatable, Hashable, Codable {
    public let required: BooleanRuleConstraint?
    public let minLength: NumericRuleConstraint<Int>?
    public let maxLength: NumericRuleConstraint<Int>?
    public let min: NumericRuleConstraint<Double>?
    public let max: NumericRuleConstraint<Double>?
    public let email: BooleanRuleConstraint?
    public let safeUrl: BooleanRuleConstraint?

    public init(
        required: BooleanRuleConstraint? = nil,
        minLength: NumericRuleConstraint<Int>? = nil,
        maxLength: NumericRuleConstraint<Int>? = nil,
        min: NumericRuleConstraint<Double>? = nil,
        max: NumericRuleConstraint<Double>? = nil,
        email: BooleanRuleConstraint? = nil,
        safeUrl: BooleanRuleConstraint? = nil
    ) {
        self.required = required
        self.minLength = minLength
        self.maxLength = maxLength
        self.min = min
        self.max = max
        self.email = email
        self.safeUrl = safeUrl
    }
}

// MARK: - Actions

public struct ActionBinding: Sendable, Equatable, Hashable, Codable {
    public let action: String
    public let params: [String: JSONValue]?

    public init(action: String, params: [String: JSONValue]? = nil) {
        self.action = action
        self.params = params
    }
}

public enum ActionTrigger: Sendable, Equatable, Hashable {
    case single(ActionBinding)
    case multiple([ActionBinding])

    public var bindings: [ActionBinding] {
        switch self {
        case .single(let binding): return [binding]
        case .multiple(let list): return list
        }
    }
}

extension ActionTrigger: Codable {
    public init(from decoder: Decoder) throws {
        let container = try decoder.singleValueContainer()
        if let list = try? container.decode([ActionBinding].self) {
            self = .multiple(list)
        } else {
            let single = try container.decode(ActionBinding.self)
            self = .single(single)
        }
    }

    public func encode(to encoder: Encoder) throws {
        var container = encoder.singleValueContainer()
        switch self {
        case .single(let binding):
            try container.encode(binding)
        case .multiple(let list):
            try container.encode(list)
        }
    }
}

// MARK: - ToneSpecElement & ToneSpec

public struct ToneSpecElement: Sendable, Equatable, Hashable, Codable {
    public var type: String
    public var props: [String: JSONValue]
    public var children: [String]?
    public var visible: VisibilityCondition?
    public var repeatSpec: RepeatSpec?
    public var validate: FieldValidationRule?
    public var slot: String?
    public var on: [String: ActionTrigger]?
    public var watch: [String: ActionTrigger]?

    public init(
        type: String,
        props: [String: JSONValue] = [:],
        children: [String]? = nil,
        visible: VisibilityCondition? = nil,
        repeatSpec: RepeatSpec? = nil,
        validate: FieldValidationRule? = nil,
        slot: String? = nil,
        on: [String: ActionTrigger]? = nil,
        watch: [String: ActionTrigger]? = nil
    ) {
        self.type = type
        self.props = props
        self.children = children
        self.visible = visible
        self.repeatSpec = repeatSpec
        self.validate = validate
        self.slot = slot
        self.on = on
        self.watch = watch
    }

    private enum CodingKeys: String, CodingKey {
        case type, props, children, visible
        case repeatSpec = "repeat"
        case validate, slot, on, watch
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        self.type = try container.decode(String.self, forKey: .type)
        self.props = try container.decodeIfPresent([String: JSONValue].self, forKey: .props) ?? [:]
        self.children = try container.decodeIfPresent([String].self, forKey: .children)
        self.visible = try container.decodeIfPresent(VisibilityCondition.self, forKey: .visible)
        self.repeatSpec = try container.decodeIfPresent(RepeatSpec.self, forKey: .repeatSpec)
        self.validate = try container.decodeIfPresent(FieldValidationRule.self, forKey: .validate)
        self.slot = try container.decodeIfPresent(String.self, forKey: .slot)
        self.on = try container.decodeIfPresent([String: ActionTrigger].self, forKey: .on)
        self.watch = try container.decodeIfPresent([String: ActionTrigger].self, forKey: .watch)
    }
}

/// Standard Tone GenUI flat element map specification (`{ root, elements, state }`).
public struct ToneSpec: Sendable, Equatable, Hashable, Codable {
    public var root: String
    public var elements: [String: ToneSpecElement]
    public var state: [String: JSONValue]?

    public init(
        root: String = "",
        elements: [String: ToneSpecElement] = [:],
        state: [String: JSONValue]? = nil
    ) {
        self.root = root
        self.elements = elements
        self.state = state
    }

    private enum CodingKeys: String, CodingKey {
        case root, elements, state
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        self.root = try container.decodeIfPresent(String.self, forKey: .root) ?? ""
        self.elements = try container.decodeIfPresent([String: ToneSpecElement].self, forKey: .elements) ?? [:]
        self.state = try container.decodeIfPresent([String: JSONValue].self, forKey: .state)
    }

    public func toJSONValue() throws -> JSONValue {
        let data = try JSONEncoder().encode(self)
        return try JSONDecoder().decode(JSONValue.self, from: data)
    }

    public static func fromJSONValue(_ value: JSONValue) throws -> ToneSpec {
        let data = try JSONEncoder().encode(value)
        return try JSONDecoder().decode(ToneSpec.self, from: data)
    }
}

// MARK: - ToneSpecPatch (RFC 6902)

public enum TonePatchOperation: String, Sendable, Equatable, Hashable, Codable {
    case add
    case replace
    case remove
}

public struct ToneSpecPatch: Sendable, Equatable, Hashable, Codable {
    public let op: TonePatchOperation
    public let path: String
    public let value: JSONValue?

    public init(op: TonePatchOperation, path: String, value: JSONValue? = nil) {
        self.op = op
        self.path = path
        self.value = value
    }

    private enum CodingKeys: String, CodingKey {
        case op, path, value
    }

    public init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        self.op = try container.decode(TonePatchOperation.self, forKey: .op)
        self.path = try container.decode(String.self, forKey: .path)
        let hasValue = container.contains(.value)
        self.value = hasValue ? try container.decode(JSONValue.self, forKey: .value) : nil
        if (op == .add || op == .replace) && !hasValue {
            throw DecodingError.keyNotFound(
                CodingKeys.value,
                DecodingError.Context(
                    codingPath: decoder.codingPath,
                    debugDescription: "RFC 6902 '\(op.rawValue)' patch requires a 'value' field."
                )
            )
        }
    }
}
