import Foundation

// MARK: - Security Limits & Forbidden Keys

public enum ToneSecurityLimits {
    public static let maxSpecDepth: Int = 32
    public static let maxRenderNodes: Int = 500
    public static let maxWatchCascadeDepth: Int = 10
    public static let maxArrayIndex: Int = 10_000
}

public let FORBIDDEN_POINTER_SEGMENTS: Set<String> = [
    "__proto__",
    "constructor",
    "prototype",
]

public func isForbiddenObjectKey(_ key: String) -> Bool {
    FORBIDDEN_POINTER_SEGMENTS.contains(key)
}

// MARK: - Core Errors

public enum ToneCoreError: Error, LocalizedError, Sendable, Equatable {
    case invalidPointer(String)
    case forbiddenKey(key: String, pointer: String)
    case maxDepthExceeded(limit: Int)
    case invalidArrayIndex(String)
    case propertyNotFound(String)
    case cannotRemoveRoot
    case invalidRootReplacement
    case invalidPatch(String)
    case unknownFunction(String)
    case invalidArguments(String)

    public var errorDescription: String? {
        switch self {
        case .invalidPointer(let pointer):
            return "Invalid JSON Pointer \"\(pointer)\": must be empty or start with \"/\"."
        case .forbiddenKey(let key, let pointer):
            return "Forbidden JSON Pointer or object key \"\(key)\" blocked in \"\(pointer)\"."
        case .maxDepthExceeded(let limit):
            return "Maximum JSON nesting depth exceeded (limit: \(limit))."
        case .invalidArrayIndex(let seg):
            return "Invalid or out-of-bounds array index \"\(seg)\"."
        case .propertyNotFound(let seg):
            return "Target property \"\(seg)\" does not exist."
        case .cannotRemoveRoot:
            return "Cannot remove the root document."
        case .invalidRootReplacement:
            return "Root document replacement must be a JSON object."
        case .invalidPatch(let msg):
            return "Invalid RFC 6902 patch: \(msg)"
        case .unknownFunction(let name):
            return "Function \"\(name)\" is not in the whitelisted pure function registry."
        case .invalidArguments(let msg):
            return "Invalid arguments: \(msg)"
        }
    }
}

// MARK: - RFC 6901 JSON Pointer Utilities

public func escapePointerSegment(_ segment: String) -> String {
    segment
        .replacingOccurrences(of: "~", with: "~0")
        .replacingOccurrences(of: "/", with: "~1")
}

public func unescapePointerSegment(_ segment: String) -> String {
    segment
        .replacingOccurrences(of: "~1", with: "/")
        .replacingOccurrences(of: "~0", with: "~")
}

/// Parses an RFC 6901 array index segment strictly (`"0"` or `[1-9][0-9]*`, `<= maxArrayIndex`).
private func parseStrictArrayIndex(_ segment: String) -> Int? {
    guard !segment.isEmpty else { return nil }
    let scalars = segment.unicodeScalars
    if scalars.count > 1, scalars.first == "0" {
        return nil
    }
    for scalar in scalars {
        guard scalar.value >= 0x30 && scalar.value <= 0x39 else {
            return nil
        }
    }
    guard let idx = Int(segment), idx >= 0, idx <= ToneSecurityLimits.maxArrayIndex else {
        return nil
    }
    return idx
}

/// Parses an RFC 6901 JSON Pointer (e.g. `"/form/user/name"`) into unescaped segments.
/// Strictly blocks prototype-pollution segments (`__proto__`, `constructor`, `prototype`)
/// and excessive nesting depth (`> maxSpecDepth`).
public func parseJsonPointer(_ pointer: String) throws -> [String] {
    if pointer.isEmpty { return [] }
    guard pointer.hasPrefix("/") else {
        throw ToneCoreError.invalidPointer(pointer)
    }
    let rawSegments = pointer.dropFirst().split(separator: "/", omittingEmptySubsequences: false)
    guard rawSegments.count <= ToneSecurityLimits.maxSpecDepth else {
        throw ToneCoreError.maxDepthExceeded(limit: ToneSecurityLimits.maxSpecDepth)
    }
    var segments: [String] = []
    segments.reserveCapacity(rawSegments.count)
    for raw in rawSegments {
        let unescaped = unescapePointerSegment(String(raw))
        if isForbiddenObjectKey(unescaped) {
            throw ToneCoreError.forbiddenKey(key: unescaped, pointer: pointer)
        }
        segments.append(unescaped)
    }
    return segments
}

/// Recursively strips forbidden prototype-pollution keys and enforces max nesting depth.
public func sanitizeJSONValue(
    _ value: JSONValue,
    depth: Int = 0,
    maxDepth: Int = ToneSecurityLimits.maxSpecDepth
) throws -> JSONValue {
    if depth > maxDepth {
        throw ToneCoreError.maxDepthExceeded(limit: maxDepth)
    }
    switch value {
    case .array(let items):
        var out: [JSONValue] = []
        out.reserveCapacity(items.count)
        for item in items {
            out.append(try sanitizeJSONValue(item, depth: depth + 1, maxDepth: maxDepth))
        }
        return .array(out)
    case .object(let dict):
        var out: [String: JSONValue] = [:]
        out.reserveCapacity(dict.count)
        for (key, entry) in dict {
            if isForbiddenObjectKey(key) { continue }
            out[key] = try sanitizeJSONValue(entry, depth: depth + 1, maxDepth: maxDepth)
        }
        return .object(out)
    default:
        return value
    }
}

/// Reads a value from `root` at RFC 6901 `pointer`. Returns `nil` when path does not exist.
public func getByPointer(_ root: JSONValue, pointer: String) throws -> JSONValue? {
    let segments = try parseJsonPointer(pointer)
    var current: JSONValue = root
    for segment in segments {
        switch current {
        case .array(let arr):
            guard let idx = parseStrictArrayIndex(segment), idx < arr.count else {
                return nil
            }
            current = arr[idx]
        case .object(let dict):
            guard let next = dict[segment] else {
                return nil
            }
            current = next
        default:
            return nil
        }
    }
    return current
}

/// Convenience overload for reading from a `[String: JSONValue]` state dictionary.
public func getByPointer(_ state: [String: JSONValue], pointer: String) throws -> JSONValue? {
    try getByPointer(.object(state), pointer: pointer)
}

/// Immutably sets a value at RFC 6901 `pointer`, auto-creating intermediate objects.
public func setByPointer(_ root: JSONValue, pointer: String, value: JSONValue) throws -> JSONValue {
    let segments = try parseJsonPointer(pointer)
    let safeValue = try sanitizeJSONValue(value)
    if segments.isEmpty {
        guard case .object = safeValue else {
            throw ToneCoreError.invalidRootReplacement
        }
        return safeValue
    }
    return try setAtSegments(root, segments: segments, index: 0, value: safeValue)
}

public func setByPointer(
    _ state: [String: JSONValue],
    pointer: String,
    value: JSONValue
) throws -> [String: JSONValue] {
    let updated = try setByPointer(.object(state), pointer: pointer, value: value)
    guard case .object(let dict) = updated else {
        throw ToneCoreError.invalidRootReplacement
    }
    return dict
}

private func setAtSegments(
    _ current: JSONValue?,
    segments: [String],
    index: Int,
    value: JSONValue
) throws -> JSONValue {
    if index >= segments.count {
        return value
    }
    let segment = segments[index]
    let isLast = index == segments.count - 1

    if case .array(var arr) = current {
        if segment == "-" {
            guard isLast else {
                throw ToneCoreError.invalidArrayIndex("-")
            }
            guard arr.count < ToneSecurityLimits.maxArrayIndex else {
                throw ToneCoreError.invalidArrayIndex("-")
            }
            arr.append(value)
            return .array(arr)
        }
        guard let idx = parseStrictArrayIndex(segment),
              idx <= arr.count,
              idx < ToneSecurityLimits.maxArrayIndex
        else {
            throw ToneCoreError.invalidArrayIndex(segment)
        }
        if idx == arr.count {
            let nextVal = try setAtSegments(nil, segments: segments, index: index + 1, value: value)
            arr.append(nextVal)
        } else {
            arr[idx] = try setAtSegments(arr[idx], segments: segments, index: index + 1, value: value)
        }
        return .array(arr)
    }

    var dict: [String: JSONValue]
    if case .object(let existing) = current {
        dict = existing
    } else {
        dict = [:]
    }
    dict[segment] = try setAtSegments(dict[segment], segments: segments, index: index + 1, value: value)
    return .object(dict)
}

/// Immutably removes a value at RFC 6901 `pointer`.
public func removeByPointer(_ root: JSONValue, pointer: String) throws -> JSONValue {
    let segments = try parseJsonPointer(pointer)
    guard !segments.isEmpty else {
        throw ToneCoreError.cannotRemoveRoot
    }
    return try removeAtSegments(root, segments: segments, index: 0)
}

public func removeByPointer(
    _ state: [String: JSONValue],
    pointer: String
) throws -> [String: JSONValue] {
    let updated = try removeByPointer(.object(state), pointer: pointer)
    guard case .object(let dict) = updated else {
        throw ToneCoreError.invalidRootReplacement
    }
    return dict
}

private func removeAtSegments(
    _ current: JSONValue,
    segments: [String],
    index: Int
) throws -> JSONValue {
    let segment = segments[index]
    let isLast = index == segments.count - 1

    switch current {
    case .array(var arr):
        guard let idx = parseStrictArrayIndex(segment), idx < arr.count else {
            throw ToneCoreError.invalidArrayIndex(segment)
        }
        if isLast {
            arr.remove(at: idx)
            return .array(arr)
        }
        arr[idx] = try removeAtSegments(arr[idx], segments: segments, index: index + 1)
        return .array(arr)
    case .object(var dict):
        guard let existing = dict[segment] else {
            throw ToneCoreError.propertyNotFound(segment)
        }
        if isLast {
            dict.removeValue(forKey: segment)
            return .object(dict)
        }
        dict[segment] = try removeAtSegments(existing, segments: segments, index: index + 1)
        return .object(dict)
    default:
        throw ToneCoreError.propertyNotFound(segment)
    }
}

// MARK: - RFC 6902 JSON Operations (add / replace / remove)

public func addByPointer(_ root: JSONValue, pointer: String, value: JSONValue) throws -> JSONValue {
    let segments = try parseJsonPointer(pointer)
    let safeValue = try sanitizeJSONValue(value)
    if segments.isEmpty {
        guard case .object = safeValue else {
            throw ToneCoreError.invalidRootReplacement
        }
        return safeValue
    }
    return try addAtSegments(root, segments: segments, index: 0, value: safeValue)
}

private func addAtSegments(
    _ current: JSONValue?,
    segments: [String],
    index: Int,
    value: JSONValue
) throws -> JSONValue {
    let segment = segments[index]
    let isLast = index == segments.count - 1

    if case .array(var arr) = current {
        if segment == "-" {
            guard isLast else {
                throw ToneCoreError.invalidArrayIndex("-")
            }
            guard arr.count < ToneSecurityLimits.maxArrayIndex else {
                throw ToneCoreError.invalidArrayIndex("-")
            }
            arr.append(value)
            return .array(arr)
        }
        guard let idx = parseStrictArrayIndex(segment),
              idx <= arr.count,
              idx < ToneSecurityLimits.maxArrayIndex
        else {
            throw ToneCoreError.invalidArrayIndex(segment)
        }
        if isLast {
            guard arr.count < ToneSecurityLimits.maxArrayIndex else {
                throw ToneCoreError.invalidArrayIndex(segment)
            }
            arr.insert(value, at: idx)
            return .array(arr)
        }
        guard idx < arr.count else {
            throw ToneCoreError.invalidArrayIndex(segment)
        }
        arr[idx] = try addAtSegments(arr[idx], segments: segments, index: index + 1, value: value)
        return .array(arr)
    }

    var dict: [String: JSONValue]
    if case .object(let existing) = current {
        dict = existing
    } else {
        dict = [:]
    }
    if isLast {
        dict[segment] = value
        return .object(dict)
    }
    dict[segment] = try addAtSegments(dict[segment], segments: segments, index: index + 1, value: value)
    return .object(dict)
}

public func replaceByPointer(_ root: JSONValue, pointer: String, value: JSONValue) throws -> JSONValue {
    let segments = try parseJsonPointer(pointer)
    let safeValue = try sanitizeJSONValue(value)
    if segments.isEmpty {
        guard case .object = safeValue else {
            throw ToneCoreError.invalidRootReplacement
        }
        return safeValue
    }
    return try replaceAtSegments(root, segments: segments, index: 0, value: safeValue)
}

private func replaceAtSegments(
    _ current: JSONValue,
    segments: [String],
    index: Int,
    value: JSONValue
) throws -> JSONValue {
    let segment = segments[index]
    let isLast = index == segments.count - 1

    switch current {
    case .array(var arr):
        guard let idx = parseStrictArrayIndex(segment), idx < arr.count else {
            throw ToneCoreError.invalidArrayIndex(segment)
        }
        arr[idx] = isLast
            ? value
            : try replaceAtSegments(arr[idx], segments: segments, index: index + 1, value: value)
        return .array(arr)
    case .object(var dict):
        guard let existing = dict[segment] else {
            throw ToneCoreError.propertyNotFound(segment)
        }
        dict[segment] = isLast
            ? value
            : try replaceAtSegments(existing, segments: segments, index: index + 1, value: value)
        return .object(dict)
    default:
        throw ToneCoreError.propertyNotFound(segment)
    }
}

public func applyJSONPatch(_ document: JSONValue, patch: ToneSpecPatch) throws -> JSONValue {
    switch patch.op {
    case .add:
        guard let val = patch.value else {
            throw ToneCoreError.invalidPatch("Missing value for add at \"\(patch.path)\".")
        }
        return try addByPointer(document, pointer: patch.path, value: val)
    case .replace:
        guard let val = patch.value else {
            throw ToneCoreError.invalidPatch("Missing value for replace at \"\(patch.path)\".")
        }
        return try replaceByPointer(document, pointer: patch.path, value: val)
    case .remove:
        return try removeByPointer(document, pointer: patch.path)
    }
}
