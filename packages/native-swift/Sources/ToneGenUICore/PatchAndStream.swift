import Foundation

// MARK: - RFC 6902 Patch Application on ToneSpec

/// Immutably applies a single RFC 6902 JSON Patch (`add`, `replace`, `remove`) to a `ToneSpec`.
public func applySpecPatch(_ spec: ToneSpec, patch: ToneSpecPatch) throws -> ToneSpec {
    // Validate pointer eagerly so prototype-pollution paths fail before any mutation.
    let segments = try parseJsonPointer(patch.path)
    if segments.isEmpty && patch.op == .remove {
        throw ToneCoreError.cannotRemoveRoot
    }
    var doc = try spec.toJSONValue()
    // Ensure `/elements` and `/state` containers exist when targeted via add.
    if patch.op == .add, let first = segments.first, (first == "elements" || first == "state") {
        if case .object(var rootDict) = doc, rootDict[first] == nil {
            rootDict[first] = .object([:])
            doc = .object(rootDict)
        }
    }
    let nextDoc = try applyJSONPatch(doc, patch: patch)
    return try ToneSpec.fromJSONValue(nextDoc)
}

/// Applies an ordered list of RFC 6902 patches to a `ToneSpec`.
public func applySpecPatches(_ spec: ToneSpec, patches: [ToneSpecPatch]) throws -> ToneSpec {
    var next = spec
    for patch in patches {
        next = try applySpecPatch(next, patch: patch)
    }
    return next
}

/// Parses newline-delimited RFC 6902 JSON Patch lines (strict mode; throws on invalid line).
public func parseSpecPatchLines(_ jsonl: String) throws -> [ToneSpecPatch] {
    var patches: [ToneSpecPatch] = []
    let decoder = JSONDecoder()
    for rawLine in jsonl.split(separator: "\n", omittingEmptySubsequences: false) {
        let line = rawLine.trimmingCharacters(in: .whitespacesAndNewlines)
        if line.isEmpty || line.hasPrefix("//") { continue }
        guard let data = line.data(using: .utf8) else {
            throw ToneCoreError.invalidPatch("Line is not valid UTF-8.")
        }
        do {
            let patch = try decoder.decode(ToneSpecPatch.self, from: data)
            _ = try parseJsonPointer(patch.path)
            patches.append(patch)
        } catch let err as ToneCoreError {
            throw err
        } catch {
            throw ToneCoreError.invalidPatch("Malformed JSON Patch line: \(line)")
        }
    }
    return patches
}

// MARK: - Incremental Streaming Parser (Chunked JSONL, Full JSON, Markdown + ```tone-ui Fences)

public struct ToneStreamLineError: Sendable, Equatable, Hashable {
    public let lineNumber: Int
    public let rawLine: String
    public let message: String

    public init(lineNumber: Int, rawLine: String, message: String) {
        self.lineNumber = lineNumber
        self.rawLine = rawLine
        self.message = message
    }
}

public enum ToneStreamSegment: Sendable, Equatable, Hashable {
    case markdown(String)
    case uiSpec(ToneSpec)
}

public struct ToneStreamUpdate: Sendable, Equatable {
    public let spec: ToneSpec
    public let appliedPatches: Int
    public let newErrors: [ToneStreamLineError]
    public let isStreaming: Bool
    public let segments: [ToneStreamSegment]

    public init(
        spec: ToneSpec,
        appliedPatches: Int,
        newErrors: [ToneStreamLineError],
        isStreaming: Bool,
        segments: [ToneStreamSegment]
    ) {
        self.spec = spec
        self.appliedPatches = appliedPatches
        self.newErrors = newErrors
        self.isStreaming = isStreaming
        self.segments = segments
    }
}

/// Incremental, line-buffered streaming parser for Tone GenUI.
///
/// Supports:
/// - Arbitrary chunk boundaries (including 1-byte/1-character splits)
/// - Pure RFC 6902 JSONL patch streams
/// - Complete single-line or multi-line pretty-printed JSON `ToneSpec` documents
/// - Mixed Markdown prose interleaved with ` ```tone-ui ` (or ` ```tone-ui-jsonl `) code fences
/// - Single-line error isolation (malformed lines are recorded in `errors` without halting subsequent patches)
public final class ToneStreamParser {
    private enum FenceState: Equatable {
        case none
        case toneUI
        case otherCodeBlock
    }

    public private(set) var currentSpec: ToneSpec
    public private(set) var isStreaming: Bool = true
    public private(set) var appliedPatchCount: Int = 0
    public private(set) var errors: [ToneStreamLineError] = []
    public private(set) var segments: [ToneStreamSegment] = []

    private var pendingLineBuffer: String = ""
    private var lineNumber: Int = 0
    private var fenceState: FenceState = .none
    private var hasSeenDirectJSON: Bool = false
    private var markdownAccumulator: String = ""
    private var jsonAccumulator: String = ""
    private var jsonAccumulatorStartLine: Int = 0
    private var jsonBraceDepth: Int = 0
    private var activeFenceSpecIndex: Int?

    public init(initialSpec: ToneSpec = ToneSpec()) {
        self.currentSpec = initialSpec
    }

    public func reset(initialSpec: ToneSpec = ToneSpec()) {
        self.currentSpec = initialSpec
        self.isStreaming = true
        self.appliedPatchCount = 0
        self.errors = []
        self.segments = []
        self.pendingLineBuffer = ""
        self.lineNumber = 0
        self.fenceState = .none
        self.hasSeenDirectJSON = false
        self.markdownAccumulator = ""
        self.jsonAccumulator = ""
        self.jsonAccumulatorStartLine = 0
        self.jsonBraceDepth = 0
        self.activeFenceSpecIndex = nil
    }

    /// Feeds an arbitrary chunk of streamed text into the parser and returns the incremental state snapshot.
    @discardableResult
    public func push(_ chunk: String) -> ToneStreamUpdate {
        let prevErrorCount = errors.count
        let prevPatchCount = appliedPatchCount

        pendingLineBuffer.append(chunk)

        while let newlineIndex = pendingLineBuffer.firstIndex(of: "\n") {
            let line = String(pendingLineBuffer[..<newlineIndex])
            pendingLineBuffer.removeSubrange(...newlineIndex)
            let cleaned = line.hasSuffix("\r") ? String(line.dropLast()) : line
            processCompleteLine(cleaned)
        }

        let newErrors = Array(errors.dropFirst(prevErrorCount))
        return ToneStreamUpdate(
            spec: currentSpec,
            appliedPatches: appliedPatchCount - prevPatchCount,
            newErrors: newErrors,
            isStreaming: isStreaming,
            segments: snapshotSegments()
        )
    }

    /// Flushes any trailing partial line and finalizes streaming mode (`isStreaming = false`).
    @discardableResult
    public func finish() -> ToneStreamUpdate {
        let prevErrorCount = errors.count
        let prevPatchCount = appliedPatchCount

        if !pendingLineBuffer.isEmpty {
            let trailing = pendingLineBuffer.hasSuffix("\r")
                ? String(pendingLineBuffer.dropLast())
                : pendingLineBuffer
            pendingLineBuffer = ""
            processCompleteLine(trailing)
        }

        flushPendingJSONAccumulator(finalizing: true)
        flushMarkdownAccumulator()
        isStreaming = false

        let newErrors = Array(errors.dropFirst(prevErrorCount))
        return ToneStreamUpdate(
            spec: currentSpec,
            appliedPatches: appliedPatchCount - prevPatchCount,
            newErrors: newErrors,
            isStreaming: false,
            segments: snapshotSegments()
        )
    }

    /// Verifies that a streamed `ToneSpec` converged identically to a batch-applied `ToneSpec`.
    public static func verifyConvergence(streamed: ToneSpec, batch: ToneSpec) -> Bool {
        streamed == batch
    }

    // MARK: - Internal Line Processing

    private func processCompleteLine(_ rawLine: String) {
        lineNumber += 1
        let trimmed = rawLine.trimmingCharacters(in: .whitespaces)

        // Check Markdown code fences
        if trimmed.hasPrefix("```") {
            switch fenceState {
            case .none:
                let tag = String(trimmed.dropFirst(3)).trimmingCharacters(in: .whitespaces).lowercased()
                if isToneUIFenceTag(tag) {
                    flushPendingJSONAccumulator(finalizing: true)
                    flushMarkdownAccumulator()
                    fenceState = .toneUI
                    activeFenceSpecIndex = nil
                } else {
                    fenceState = .otherCodeBlock
                    appendMarkdownLine(rawLine)
                }
                return
            case .toneUI:
                flushPendingJSONAccumulator(finalizing: true)
                syncActiveFenceSegment()
                fenceState = .none
                activeFenceSpecIndex = nil
                return
            case .otherCodeBlock:
                fenceState = .none
                appendMarkdownLine(rawLine)
                return
            }
        }

        switch fenceState {
        case .toneUI:
            processStructuredLine(rawLine, trimmed: trimmed)
            syncActiveFenceSegment()
        case .otherCodeBlock:
            appendMarkdownLine(rawLine)
        case .none:
            if !jsonAccumulator.isEmpty {
                // If a fresh top-level JSONL object begins while previous accumulator was broken/unclosed,
                // isolate the broken line as an error and parse the new line cleanly.
                if trimmed.hasPrefix("{\"op\"") || trimmed.hasPrefix("{ \"op\"") {
                    flushPendingJSONAccumulator(finalizing: true)
                    processStructuredLine(rawLine, trimmed: trimmed)
                } else {
                    processStructuredLine(rawLine, trimmed: trimmed)
                }
                return
            }

            if trimmed.isEmpty {
                if !hasSeenDirectJSON && !markdownAccumulator.isEmpty {
                    appendMarkdownLine("")
                }
                return
            }

            if trimmed.hasPrefix("//") && hasSeenDirectJSON {
                return
            }

            if trimmed.hasPrefix("{") {
                hasSeenDirectJSON = true
                flushMarkdownAccumulator()
                processStructuredLine(rawLine, trimmed: trimmed)
                syncDirectSpecSegment()
            } else if hasSeenDirectJSON {
                // Malformed non-JSON garbage line inside a direct JSONL stream: isolate as single-line error.
                errors.append(
                    ToneStreamLineError(
                        lineNumber: lineNumber,
                        rawLine: rawLine,
                        message: "Unexpected non-JSON line in Tone UI stream."
                    )
                )
            } else {
                appendMarkdownLine(rawLine)
            }
        }
    }

    private func isToneUIFenceTag(_ tag: String) -> Bool {
        tag == "tone-ui" || tag == "tone-ui-jsonl" || tag == "tone-spec" || tag == "tone-jsonl"
    }

    private func processStructuredLine(_ rawLine: String, trimmed: String) {
        if trimmed.isEmpty || trimmed.hasPrefix("//") {
            return
        }

        // If we're not accumulating yet, check whether this line is a self-contained single-line JSON object.
        if jsonAccumulator.isEmpty {
            let delta = braceBalanceDelta(trimmed)
            if delta == 0 && trimmed.hasPrefix("{") && trimmed.hasSuffix("}") {
                parseAndApplyJSONObject(trimmed, startLine: lineNumber)
                return
            }
            if trimmed.hasPrefix("{") && delta > 0 {
                jsonAccumulator = rawLine
                jsonAccumulatorStartLine = lineNumber
                jsonBraceDepth = delta
                return
            }
            // Clearly malformed line inside JSONL stream -> isolate single-line error.
            errors.append(
                ToneStreamLineError(
                    lineNumber: lineNumber,
                    rawLine: rawLine,
                    message: "Malformed JSON line."
                )
            )
            return
        }

        // Already accumulating multi-line JSON.
        // Detect if a brand-new JSONL patch line started because the previous line was truncated/corrupted.
        if trimmed.hasPrefix("{\"op\"") || trimmed.hasPrefix("{ \"op\"") {
            flushPendingJSONAccumulator(finalizing: true)
            processStructuredLine(rawLine, trimmed: trimmed)
            return
        }

        jsonAccumulator.append("\n")
        jsonAccumulator.append(rawLine)
        jsonBraceDepth += braceBalanceDelta(trimmed)

        if jsonBraceDepth <= 0 {
            let candidate = jsonAccumulator
            let start = jsonAccumulatorStartLine
            jsonAccumulator = ""
            jsonBraceDepth = 0
            parseAndApplyJSONObject(candidate, startLine: start)
        }
    }

    private func flushPendingJSONAccumulator(finalizing: Bool) {
        guard finalizing, !jsonAccumulator.isEmpty else { return }
        let candidate = jsonAccumulator
        let start = jsonAccumulatorStartLine
        jsonAccumulator = ""
        jsonBraceDepth = 0
        parseAndApplyJSONObject(candidate, startLine: start)
    }

    private func parseAndApplyJSONObject(_ jsonText: String, startLine: Int) {
        guard let data = jsonText.data(using: .utf8) else {
            errors.append(
                ToneStreamLineError(lineNumber: startLine, rawLine: jsonText, message: "Invalid UTF-8.")
            )
            return
        }

        let decoder = JSONDecoder()
        let rawValue: JSONValue
        do {
            rawValue = try decoder.decode(JSONValue.self, from: data)
        } catch {
            errors.append(
                ToneStreamLineError(
                    lineNumber: startLine,
                    rawLine: jsonText,
                    message: "JSON syntax error: \(error.localizedDescription)"
                )
            )
            return
        }

        guard case .object(let dict) = rawValue else {
            errors.append(
                ToneStreamLineError(
                    lineNumber: startLine,
                    rawLine: jsonText,
                    message: "Expected JSON object for ToneSpec or RFC 6902 patch."
                )
            )
            return
        }

        // Case 1: RFC 6902 JSON Patch object (`op` + `path`)
        if dict["op"] != nil && dict["path"] != nil {
            do {
                let patch = try decoder.decode(ToneSpecPatch.self, from: data)
                currentSpec = try applySpecPatch(currentSpec, patch: patch)
                appliedPatchCount += 1
            } catch {
                errors.append(
                    ToneStreamLineError(
                        lineNumber: startLine,
                        rawLine: jsonText,
                        message: "Patch application failed: \(error.localizedDescription)"
                    )
                )
            }
            return
        }

        // Case 2: Complete ToneSpec JSON document (`root` and/or `elements`)
        if dict["root"] != nil || dict["elements"] != nil {
            do {
                let sanitized = try sanitizeJSONValue(rawValue)
                let spec = try ToneSpec.fromJSONValue(sanitized)
                currentSpec = spec
                appliedPatchCount += 1
            } catch {
                errors.append(
                    ToneStreamLineError(
                        lineNumber: startLine,
                        rawLine: jsonText,
                        message: "Invalid ToneSpec document: \(error.localizedDescription)"
                    )
                )
            }
            return
        }

        errors.append(
            ToneStreamLineError(
                lineNumber: startLine,
                rawLine: jsonText,
                message: "JSON object is neither a ToneSpec nor an RFC 6902 patch."
            )
        )
    }

    private func braceBalanceDelta(_ text: String) -> Int {
        var delta = 0
        var inString = false
        var escaped = false
        for ch in text {
            if escaped {
                escaped = false
                continue
            }
            if ch == "\\" && inString {
                escaped = true
                continue
            }
            if ch == "\"" {
                inString.toggle()
                continue
            }
            if !inString {
                if ch == "{" {
                    delta += 1
                } else if ch == "}" {
                    delta -= 1
                }
            }
        }
        return delta
    }

    private func appendMarkdownLine(_ line: String) {
        if !markdownAccumulator.isEmpty {
            markdownAccumulator.append("\n")
        }
        markdownAccumulator.append(line)
    }

    private func flushMarkdownAccumulator() {
        let trimmed = markdownAccumulator.trimmingCharacters(in: .whitespacesAndNewlines)
        if !trimmed.isEmpty {
            segments.append(.markdown(markdownAccumulator))
        }
        markdownAccumulator = ""
    }

    private func syncActiveFenceSegment() {
        if let idx = activeFenceSpecIndex, idx < segments.count {
            segments[idx] = .uiSpec(currentSpec)
        } else if !currentSpec.root.isEmpty || !currentSpec.elements.isEmpty {
            activeFenceSpecIndex = segments.count
            segments.append(.uiSpec(currentSpec))
        }
    }

    private func syncDirectSpecSegment() {
        if let lastIndex = segments.indices.last, case .uiSpec = segments[lastIndex] {
            segments[lastIndex] = .uiSpec(currentSpec)
        } else if !currentSpec.root.isEmpty || !currentSpec.elements.isEmpty {
            segments.append(.uiSpec(currentSpec))
        }
    }

    private func snapshotSegments() -> [ToneStreamSegment] {
        var out = segments
        let trimmed = markdownAccumulator.trimmingCharacters(in: .whitespacesAndNewlines)
        if !trimmed.isEmpty {
            out.append(.markdown(markdownAccumulator))
        }
        return out
    }
}
