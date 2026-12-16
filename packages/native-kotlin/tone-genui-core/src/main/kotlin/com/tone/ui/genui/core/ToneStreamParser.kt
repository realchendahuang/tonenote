package com.tone.ui.genui.core

import kotlinx.serialization.json.JsonObject

public sealed interface ToneStreamSegment {
    public data class Markdown(val text: String) : ToneStreamSegment
    public data class Spec(
        val spec: ToneSpec,
        val isStreaming: Boolean,
        val fenceTag: String? = null,
    ) : ToneStreamSegment
}

public data class ToneStreamSnapshot(
    val spec: ToneSpec,
    val segments: List<ToneStreamSegment>,
    val diagnostics: List<ToneStreamDiagnostic>,
    val appliedPatches: Int,
    val isStreaming: Boolean,
    val hasSpec: Boolean,
)

/**
 * Incremental line-buffered streaming parser for Tone GenUI.
 *
 * Supports:
 * 1. Pure RFC 6902 JSONL patch streams
 * 2. Standalone complete JSON `ToneSpec` documents (single-line or multi-line pretty-printed)
 * 3. Mixed Markdown + fenced blocks (` ```tone-ui `, ` ```json-patch `, ` ```jsonl `, ` ```json `)
 *
 * Guarantees single-line error isolation (invalid lines emit diagnostics without aborting the stream)
 * and deterministic chunk-boundary convergence (feeding 1 byte/char at a time converges identically
 * to feeding the entire payload at once).
 */
public class ToneStreamParser(
    initialSpec: ToneSpec = ToneSpec.Empty,
) {
    private enum class Mode {
        AUTO,
        IN_FENCE,
        RAW_JSONL,
    }

    private var initialBaseSpec: ToneSpec = initialSpec
    private var currentSpec: ToneSpec = initialSpec
    private var hasSpec: Boolean = initialSpec.root.isNotEmpty() || initialSpec.elements.isNotEmpty()
    private var isStreaming: Boolean = true
    private var appliedPatches: Int = 0
    private var lineNumber: Int = 0

    private val lineBuffer = StringBuilder()
    private val markdownAccumulator = StringBuilder()
    private val multiLineJsonBuffer = StringBuilder()
    private var multiLineStartLine: Int = 0

    private val segments = mutableListOf<ToneStreamSegment>()
    private val diagnostics = mutableListOf<ToneStreamDiagnostic>()

    private var mode: Mode = Mode.AUTO
    private var activeFenceTag: String? = null
    private var activeFenceSpecIndex: Int? = null
    private var sawPatchLineInCurrentBlock: Boolean = false
    private var sawNonJsonProse: Boolean = false

    public fun reset(baseSpec: ToneSpec = initialBaseSpec) {
        initialBaseSpec = baseSpec
        currentSpec = baseSpec
        hasSpec = baseSpec.root.isNotEmpty() || baseSpec.elements.isNotEmpty()
        isStreaming = true
        appliedPatches = 0
        lineNumber = 0
        lineBuffer.setLength(0)
        markdownAccumulator.setLength(0)
        multiLineJsonBuffer.setLength(0)
        multiLineStartLine = 0
        segments.clear()
        diagnostics.clear()
        mode = Mode.AUTO
        activeFenceTag = null
        activeFenceSpecIndex = null
        sawPatchLineInCurrentBlock = false
        sawNonJsonProse = false
    }

    public fun feed(chunk: String): ToneStreamSnapshot {
        if (chunk.isEmpty()) return snapshot()
        for (ch in chunk) {
            if (ch == '\r') continue
            if (ch == '\n') {
                val completeLine = lineBuffer.toString()
                lineBuffer.setLength(0)
                lineNumber += 1
                processLine(completeLine, lineNumber)
            } else {
                lineBuffer.append(ch)
            }
        }
        return snapshot()
    }

    public fun finish(): ToneStreamSnapshot {
        if (lineBuffer.isNotEmpty()) {
            val remaining = lineBuffer.toString()
            lineBuffer.setLength(0)
            lineNumber += 1
            processLine(remaining, lineNumber)
        }
        flushMultiLineJsonIfPending(forceDiagnostic = true)
        flushMarkdownIfPending()
        if (activeFenceSpecIndex != null) {
            updateActiveFenceSpecSegment(streaming = false)
            activeFenceSpecIndex = null
        }
        isStreaming = false
        mode = Mode.AUTO
        activeFenceTag = null
        return snapshot()
    }

    public fun snapshot(): ToneStreamSnapshot {
        val outSegments = mutableListOf<ToneStreamSegment>()
        outSegments.addAll(segments)
        if (markdownAccumulator.isNotEmpty()) {
            outSegments.add(ToneStreamSegment.Markdown(markdownAccumulator.toString()))
        }
        val fenceIdx = activeFenceSpecIndex
        if (outSegments.isEmpty() && hasSpec) {
            outSegments.add(ToneStreamSegment.Spec(currentSpec, isStreaming = isStreaming))
        } else if (fenceIdx != null && fenceIdx < outSegments.size) {
            outSegments[fenceIdx] = ToneStreamSegment.Spec(
                spec = currentSpec,
                isStreaming = isStreaming,
                fenceTag = activeFenceTag,
            )
        }
        return ToneStreamSnapshot(
            spec = currentSpec,
            segments = outSegments,
            diagnostics = diagnostics.toList(),
            appliedPatches = appliedPatches,
            isStreaming = isStreaming,
            hasSpec = hasSpec,
        )
    }

    private fun processLine(rawLine: String, currentLineNumber: Int) {
        val trimmed = rawLine.trim()

        if (mode == Mode.IN_FENCE) {
            if (isClosingFence(trimmed)) {
                flushMultiLineJsonIfPending(forceDiagnostic = true)
                updateActiveFenceSpecSegment(streaming = false)
                activeFenceSpecIndex = null
                activeFenceTag = null
                sawPatchLineInCurrentBlock = false
                mode = Mode.AUTO
                return
            }
            processSpecLine(rawLine, trimmed, currentLineNumber, inFence = true)
            updateActiveFenceSpecSegment(streaming = true)
            return
        }

        // Check for opening UI fence
        val fenceTag = extractSpecFenceTag(trimmed)
        if (fenceTag != null) {
            flushMultiLineJsonIfPending(forceDiagnostic = true)
            flushMarkdownIfPending()
            mode = Mode.IN_FENCE
            activeFenceTag = fenceTag
            sawPatchLineInCurrentBlock = false
            activeFenceSpecIndex = segments.size
            segments.add(ToneStreamSegment.Spec(currentSpec, isStreaming = true, fenceTag = fenceTag))
            return
        }

        // If we are in raw JSONL / multi-line JSON mode or haven't seen markdown prose yet
        if (mode == Mode.RAW_JSONL) {
            processSpecLine(rawLine, trimmed, currentLineNumber, inFence = false)
            return
        }

        // Mode.AUTO: decide if this line initiates raw JSON/JSONL or is Markdown prose
        if (multiLineJsonBuffer.isNotEmpty()) {
            processSpecLine(rawLine, trimmed, currentLineNumber, inFence = false)
            return
        }

        if (!sawNonJsonProse && (trimmed.startsWith("{") || trimmed.startsWith("//"))) {
            if (trimmed.startsWith("//")) return
            mode = Mode.RAW_JSONL
            processSpecLine(rawLine, trimmed, currentLineNumber, inFence = false)
            return
        }

        if (trimmed.isNotEmpty()) {
            sawNonJsonProse = true
        }
        if (markdownAccumulator.isNotEmpty()) {
            markdownAccumulator.append('\n')
        }
        markdownAccumulator.append(rawLine)
    }

    private fun processSpecLine(
        rawLine: String,
        trimmed: String,
        currentLineNumber: Int,
        inFence: Boolean,
    ) {
        if (trimmed.isEmpty() || trimmed.startsWith("//")) return

        // If a multi-line JSON object is buffered, check if the incoming line looks like a fresh JSONL patch.
        if (multiLineJsonBuffer.isNotEmpty() && looksLikeStandalonePatchLine(trimmed)) {
            flushMultiLineJsonIfPending(forceDiagnostic = true)
        }

        // If not currently accumulating multi-line JSON, try single-line parse first.
        if (multiLineJsonBuffer.isEmpty()) {
            if (tryConsumeSingleJsonObject(trimmed, currentLineNumber)) {
                return
            }
            // If we already know this stream is JSONL patches, isolate the broken line immediately.
            if (sawPatchLineInCurrentBlock || looksLikeStandalonePatchLine(trimmed) || isBalancedSingleLineJsonAttempt(trimmed)) {
                diagnostics.add(
                    ToneStreamDiagnostic(
                        lineNumber = currentLineNumber,
                        rawLine = rawLine,
                        message = "Failed to parse JSONL line at line $currentLineNumber.",
                    )
                )
                return
            }
            // Otherwise, begin buffering a multi-line JSON ToneSpec document.
            if (trimmed.startsWith("{")) {
                multiLineStartLine = currentLineNumber
                multiLineJsonBuffer.append(rawLine)
                tryConsumeMultiLineBuffer()
                return
            }
            // Non-JSON line inside a fence or raw JSONL stream -> isolated diagnostic
            if (inFence || mode == Mode.RAW_JSONL) {
                diagnostics.add(
                    ToneStreamDiagnostic(
                        lineNumber = currentLineNumber,
                        rawLine = rawLine,
                        message = "Unexpected non-JSON content at line $currentLineNumber.",
                    )
                )
            }
            return
        }

        // Continue accumulating multi-line JSON
        multiLineJsonBuffer.append('\n').append(rawLine)
        tryConsumeMultiLineBuffer()
    }

    private fun tryConsumeSingleJsonObject(trimmed: String, currentLineNumber: Int): Boolean {
        if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) return false
        val parsed = runCatching { ToneJson.parseToJsonElement(trimmed) }.getOrNull() as? JsonObject
            ?: return false
        return applyParsedObject(parsed, trimmed, currentLineNumber)
    }

    private fun tryConsumeMultiLineBuffer(): Boolean {
        val candidate = multiLineJsonBuffer.toString().trim()
        if (!candidate.startsWith("{") || !candidate.endsWith("}")) return false
        val parsed = runCatching { ToneJson.parseToJsonElement(candidate) }.getOrNull() as? JsonObject
            ?: return false
        multiLineJsonBuffer.setLength(0)
        return applyParsedObject(parsed, candidate, multiLineStartLine)
    }

    private fun flushMultiLineJsonIfPending(forceDiagnostic: Boolean) {
        if (multiLineJsonBuffer.isEmpty()) return
        val candidate = multiLineJsonBuffer.toString().trim()
        multiLineJsonBuffer.setLength(0)
        val parsed = runCatching { ToneJson.parseToJsonElement(candidate) }.getOrNull() as? JsonObject
        if (parsed != null && applyParsedObject(parsed, candidate, multiLineStartLine)) {
            return
        }
        if (forceDiagnostic && candidate.isNotEmpty()) {
            diagnostics.add(
                ToneStreamDiagnostic(
                    lineNumber = multiLineStartLine,
                    rawLine = candidate,
                    message = "Incomplete or invalid JSON block starting at line $multiLineStartLine.",
                )
            )
        }
    }

    private fun applyParsedObject(
        obj: JsonObject,
        rawSource: String,
        currentLineNumber: Int,
    ): Boolean {
        // Case 1: RFC 6902 patch object (`op` + `path`)
        val op = obj["op"].asStringOrNull()
        val path = obj["path"].asStringOrNull()
        if (op != null && path != null) {
            sawPatchLineInCurrentBlock = true
            val patch = ToneSpecPatch(op = op, path = path, value = obj["value"])
            val applied = runCatching { applySpecPatch(currentSpec, patch) }
            if (applied.isSuccess) {
                currentSpec = applied.getOrThrow()
                hasSpec = true
                appliedPatches += 1
            } else {
                diagnostics.add(
                    ToneStreamDiagnostic(
                        lineNumber = currentLineNumber,
                        rawLine = rawSource,
                        message = applied.exceptionOrNull()?.message
                            ?: "Patch application failed at line $currentLineNumber.",
                    )
                )
            }
            return true
        }

        // Case 2: Complete ToneSpec JSON (`root` + `elements`)
        if (obj.containsKey("root") && obj.containsKey("elements")) {
            val decoded = runCatching {
                val safe = sanitizeJsonElement(obj)
                ToneJson.decodeFromJsonElement(ToneSpec.serializer(), safe)
            }
            if (decoded.isSuccess) {
                currentSpec = decoded.getOrThrow()
                hasSpec = true
                appliedPatches += 1
            } else {
                diagnostics.add(
                    ToneStreamDiagnostic(
                        lineNumber = currentLineNumber,
                        rawLine = rawSource,
                        message = decoded.exceptionOrNull()?.message
                            ?: "Invalid ToneSpec JSON at line $currentLineNumber.",
                    )
                )
            }
            return true
        }

        diagnostics.add(
            ToneStreamDiagnostic(
                lineNumber = currentLineNumber,
                rawLine = rawSource,
                message = "JSON object at line $currentLineNumber is neither an RFC 6902 patch nor a ToneSpec.",
            )
        )
        return true
    }

    private fun flushMarkdownIfPending() {
        val text = markdownAccumulator.toString()
        markdownAccumulator.setLength(0)
        if (text.isNotEmpty()) {
            segments.add(ToneStreamSegment.Markdown(text))
        }
    }

    private fun updateActiveFenceSpecSegment(streaming: Boolean) {
        val idx = activeFenceSpecIndex ?: return
        if (idx in segments.indices) {
            segments[idx] = ToneStreamSegment.Spec(
                spec = currentSpec,
                isStreaming = streaming,
                fenceTag = activeFenceTag,
            )
        }
    }

    private companion object {
        private val SUPPORTED_FENCE_TAGS = setOf("tone-ui", "json-patch", "jsonl", "json")

        fun extractSpecFenceTag(trimmedLine: String): String? {
            if (!trimmedLine.startsWith("```")) return null
            val tag = trimmedLine.removePrefix("```").trim().lowercase()
            return tag.takeIf { SUPPORTED_FENCE_TAGS.contains(it) }
        }

        fun isClosingFence(trimmedLine: String): Boolean =
            trimmedLine == "```"

        fun looksLikeStandalonePatchLine(trimmedLine: String): Boolean =
            trimmedLine.startsWith("{") && trimmedLine.contains("\"op\"")

        fun isBalancedSingleLineJsonAttempt(trimmedLine: String): Boolean =
            trimmedLine.startsWith("{") && trimmedLine.endsWith("}")
    }
}
