package com.tone.ui.genui.core

import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.doubleOrNull
import kotlin.math.abs

public fun isForbiddenObjectKey(key: String): Boolean =
    FORBIDDEN_POINTER_SEGMENTS.contains(key)

public fun escapePointerSegment(segment: String): String =
    segment.replace("~", "~0").replace("/", "~1")

public fun unescapePointerSegment(segment: String): String =
    segment.replace("~1", "/").replace("~0", "~")

/**
 * Parses an RFC 6901 array index segment strictly (`"0"` or `[1-9][0-9]*`, `<= MAX_ARRAY_INDEX`).
 */
private fun parseStrictArrayIndex(segment: String): Int {
    if (segment.isEmpty()) return -1
    if (segment.length > 1 && segment[0] == '0') return -1
    for (ch in segment) {
        if (ch !in '0'..'9') return -1
    }
    val idx = segment.toIntOrNull() ?: return -1
    if (idx < 0 || idx > MAX_ARRAY_INDEX) return -1
    return idx
}

/**
 * Parses an RFC 6901 JSON Pointer into unescaped path segments.
 * Rejects prototype-pollution segments (`__proto__`, `constructor`, `prototype`)
 * and excessive nesting depth (`> MAX_SPEC_DEPTH`).
 */
public fun parseJsonPointer(pointer: String): List<String> {
    if (pointer.isEmpty()) return emptyList()
    if (!pointer.startsWith("/")) {
        throw IllegalArgumentException("Invalid JSON Pointer \"$pointer\": must start with \"/\".")
    }
    val segments = pointer.substring(1).split("/").map(::unescapePointerSegment)
    if (segments.size > MAX_SPEC_DEPTH) {
        throw IllegalArgumentException("JSON Pointer \"$pointer\" exceeds maximum depth limit ($MAX_SPEC_DEPTH).")
    }
    for (segment in segments) {
        if (isForbiddenObjectKey(segment)) {
            throw SecurityException("Forbidden JSON Pointer segment \"$segment\" in \"$pointer\".")
        }
    }
    return segments
}

/**
 * Recursively strips forbidden prototype-pollution keys and caps JSON nesting depth.
 */
public fun sanitizeJsonElement(
    value: JsonElement,
    depth: Int = 0,
    maxDepth: Int = MAX_SPEC_DEPTH,
): JsonElement {
    if (depth > maxDepth) {
        throw IllegalArgumentException("Maximum JSON nesting depth exceeded (limit: $maxDepth).")
    }
    return when (value) {
        is JsonArray -> JsonArray(value.map { sanitizeJsonElement(it, depth + 1, maxDepth) })
        is JsonObject -> JsonObject(
            buildMap {
                for ((k, v) in value) {
                    if (isForbiddenObjectKey(k)) continue
                    put(k, sanitizeJsonElement(v, depth + 1, maxDepth))
                }
            }
        )
        else -> value
    }
}

public fun getByPointer(root: JsonElement?, pointer: String): JsonElement? {
    if (root == null) return null
    val segments = parseJsonPointer(pointer)
    var current: JsonElement = root
    for (segment in segments) {
        current = when (current) {
            is JsonArray -> {
                val idx = parseStrictArrayIndex(segment)
                if (idx < 0 || idx >= current.size) return null
                current[idx]
            }
            is JsonObject -> {
                if (!current.containsKey(segment)) return null
                current[segment] ?: return null
            }
            else -> return null
        }
    }
    return current
}

private fun setAtSegments(
    current: JsonElement?,
    segments: List<String>,
    index: Int,
    value: JsonElement,
): JsonElement {
    if (index >= segments.size) return value
    val segment = segments[index]
    if (current is JsonArray) {
        val nextList = current.toMutableList()
        if (segment == "-") {
            if (index != segments.lastIndex) {
                throw IllegalArgumentException("Array append token \"-\" is only valid as the final path segment.")
            }
            if (nextList.size >= MAX_ARRAY_INDEX) {
                throw IllegalArgumentException("Array length exceeds maximum limit ($MAX_ARRAY_INDEX).")
            }
            nextList.add(value)
            return JsonArray(nextList)
        }
        val idx = parseStrictArrayIndex(segment)
        if (idx < 0 || idx > nextList.size || idx >= MAX_ARRAY_INDEX) {
            throw IllegalArgumentException("Invalid or out-of-bounds array index \"$segment\".")
        }
        if (idx == nextList.size) {
            nextList.add(setAtSegments(null, segments, index + 1, value))
        } else {
            nextList[idx] = setAtSegments(nextList[idx], segments, index + 1, value)
        }
        return JsonArray(nextList)
    }

    val base = (current as? JsonObject)?.toMutableMap() ?: LinkedHashMap()
    base[segment] = setAtSegments(base[segment], segments, index + 1, value)
    return JsonObject(base)
}

public fun setByPointer(root: JsonObject, pointer: String, value: JsonElement): JsonObject {
    val segments = parseJsonPointer(pointer)
    val safeValue = sanitizeJsonElement(value)
    if (segments.isEmpty()) {
        return safeValue as? JsonObject
            ?: throw IllegalArgumentException("Root state replacement must be a JSON object.")
    }
    return setAtSegments(root, segments, 0, safeValue) as JsonObject
}

private fun addAtSegments(
    current: JsonElement?,
    segments: List<String>,
    index: Int,
    value: JsonElement,
): JsonElement {
    val segment = segments[index]
    val isLast = index == segments.lastIndex

    if (current is JsonArray) {
        val nextList = current.toMutableList()
        if (segment == "-") {
            if (!isLast) {
                throw IllegalArgumentException("Array append token \"-\" must be the final segment.")
            }
            if (nextList.size >= MAX_ARRAY_INDEX) {
                throw IllegalArgumentException("Array length exceeds maximum limit ($MAX_ARRAY_INDEX).")
            }
            nextList.add(value)
            return JsonArray(nextList)
        }
        val idx = parseStrictArrayIndex(segment)
        if (idx < 0 || idx > nextList.size || idx >= MAX_ARRAY_INDEX) {
            throw IllegalArgumentException("Array index \"$segment\" out of bounds for add.")
        }
        if (isLast) {
            if (nextList.size >= MAX_ARRAY_INDEX) {
                throw IllegalArgumentException("Array length exceeds maximum limit ($MAX_ARRAY_INDEX).")
            }
            nextList.add(idx, value)
            return JsonArray(nextList)
        }
        if (idx == nextList.size) {
            throw IllegalArgumentException("Array index \"$segment\" out of bounds for nested add.")
        }
        nextList[idx] = addAtSegments(nextList[idx], segments, index + 1, value)
        return JsonArray(nextList)
    }

    val nextObj = (current as? JsonObject)?.toMutableMap() ?: LinkedHashMap()
    if (isLast) {
        nextObj[segment] = value
        return JsonObject(nextObj)
    }
    nextObj[segment] = addAtSegments(nextObj[segment], segments, index + 1, value)
    return JsonObject(nextObj)
}

private fun replaceAtSegments(
    current: JsonElement?,
    segments: List<String>,
    index: Int,
    value: JsonElement,
): JsonElement {
    val segment = segments[index]
    val isLast = index == segments.lastIndex

    return when (current) {
        is JsonArray -> {
            val idx = parseStrictArrayIndex(segment)
            if (idx < 0 || idx >= current.size) {
                throw IllegalArgumentException("Array index \"$segment\" out of bounds for replace.")
            }
            val nextList = current.toMutableList()
            nextList[idx] = if (isLast) value else replaceAtSegments(nextList[idx], segments, index + 1, value)
            JsonArray(nextList)
        }
        is JsonObject -> {
            if (!current.containsKey(segment)) {
                throw IllegalArgumentException("Target property \"$segment\" does not exist for replace.")
            }
            val nextObj = current.toMutableMap()
            nextObj[segment] = if (isLast) value else replaceAtSegments(nextObj[segment], segments, index + 1, value)
            JsonObject(nextObj)
        }
        else -> throw IllegalArgumentException("Cannot replace segment \"$segment\" on non-container value.")
    }
}

private fun removeAtSegments(
    current: JsonElement?,
    segments: List<String>,
    index: Int,
): JsonElement {
    val segment = segments[index]
    val isLast = index == segments.lastIndex

    return when (current) {
        is JsonArray -> {
            val idx = parseStrictArrayIndex(segment)
            if (idx < 0 || idx >= current.size) {
                throw IllegalArgumentException("Array index \"$segment\" out of bounds for remove.")
            }
            val nextList = current.toMutableList()
            if (isLast) {
                nextList.removeAt(idx)
            } else {
                nextList[idx] = removeAtSegments(nextList[idx], segments, index + 1)
            }
            JsonArray(nextList)
        }
        is JsonObject -> {
            if (!current.containsKey(segment)) {
                throw IllegalArgumentException("Property \"$segment\" does not exist for remove.")
            }
            val nextObj = current.toMutableMap()
            if (isLast) {
                nextObj.remove(segment)
            } else {
                nextObj[segment] = removeAtSegments(nextObj[segment], segments, index + 1)
            }
            JsonObject(nextObj)
        }
        else -> throw IllegalArgumentException("Cannot remove segment \"$segment\" from non-container value.")
    }
}

public fun removeByPointer(root: JsonObject, pointer: String): JsonObject {
    val segments = parseJsonPointer(pointer)
    if (segments.isEmpty()) {
        throw IllegalArgumentException("Cannot remove the root document.")
    }
    return removeAtSegments(root, segments, 0) as JsonObject
}

public fun deepEqual(a: JsonElement?, b: JsonElement?): Boolean {
    if (a == null && b == null) return true
    if (a == null || b == null) return false
    if (a is JsonNull && b is JsonNull) return true
    if (a is JsonPrimitive && b is JsonPrimitive) {
        if (a.isString && b.isString) return a.content == b.content
        if (a.isString != b.isString) return false
        val ab = a.booleanOrNull
        val bb = b.booleanOrNull
        if (ab != null || bb != null) return ab == bb
        val ad = a.doubleOrNull
        val bd = b.doubleOrNull
        if (ad != null && bd != null) return abs(ad - bd) <= 1e-12
        return a.content == b.content
    }
    if (a is JsonArray && b is JsonArray) {
        if (a.size != b.size) return false
        return a.indices.all { i -> deepEqual(a[i], b[i]) }
    }
    if (a is JsonObject && b is JsonObject) {
        if (a.size != b.size) return false
        return a.all { (k, v) -> b.containsKey(k) && deepEqual(v, b[k]) }
    }
    return false
}

/**
 * Applies a single RFC 6902 patch (`add`, `replace`, `remove`) immutably to a [ToneSpec].
 */
public fun applySpecPatch(spec: ToneSpec, patch: ToneSpecPatch): ToneSpec {
    val segments = parseJsonPointer(patch.path)
    val rootJson = ToneJson.encodeToJsonElement(ToneSpec.serializer(), spec) as JsonObject

    val nextJson: JsonElement = if (segments.isEmpty()) {
        when (patch.op) {
            "remove" -> throw IllegalArgumentException("Cannot remove the root spec document.")
            "add", "replace" -> {
                val value = patch.value as? JsonObject
                    ?: throw IllegalArgumentException("Root spec patch value must be a JSON object.")
                sanitizeJsonElement(value)
            }
            else -> throw IllegalArgumentException("Unsupported JSON Patch op: \"${patch.op}\".")
        }
    } else {
        when (patch.op) {
            "add" -> {
                val value = patch.value
                    ?: throw IllegalArgumentException("JSON Patch \"add\" requires a value.")
                val safeValue = sanitizeJsonElement(value)
                // Support appending to /elements/<id>/children/- even when children was omitted
                val preppedRoot = ensureChildrenArrayIfAppending(rootJson, segments)
                addAtSegments(preppedRoot, segments, 0, safeValue)
            }
            "replace" -> {
                val value = patch.value
                    ?: throw IllegalArgumentException("JSON Patch \"replace\" requires a value.")
                val safeValue = sanitizeJsonElement(value)
                replaceAtSegments(rootJson, segments, 0, safeValue)
            }
            "remove" -> removeAtSegments(rootJson, segments, 0)
            else -> throw IllegalArgumentException("Unsupported JSON Patch op: \"${patch.op}\".")
        }
    }

    return ToneJson.decodeFromJsonElement(ToneSpec.serializer(), nextJson)
}

private fun ensureChildrenArrayIfAppending(root: JsonObject, segments: List<String>): JsonObject {
    if (segments.size == 4 && segments[0] == "elements" && segments[2] == "children" && segments[3] == "-") {
        val elements = root["elements"] as? JsonObject ?: return root
        val elId = segments[1]
        val elObj = elements[elId] as? JsonObject ?: return root
        if (!elObj.containsKey("children")) {
            val updatedEl = JsonObject(elObj + ("children" to JsonArray(emptyList())))
            val updatedElements = JsonObject(elements + (elId to updatedEl))
            return JsonObject(root + ("elements" to updatedElements))
        }
    }
    return root
}

public fun applySpecPatches(spec: ToneSpec, patches: List<ToneSpecPatch>): ToneSpec =
    patches.fold(spec) { acc, patch -> applySpecPatch(acc, patch) }

/**
 * Parses a newline-delimited RFC 6902 JSON Patch stream (JSONL).
 */
public fun parseSpecPatchLines(jsonl: String): List<ToneSpecPatch> {
    val patches = mutableListOf<ToneSpecPatch>()
    for (rawLine in jsonl.lineSequence()) {
        val line = rawLine.trim()
        if (line.isEmpty() || line.startsWith("//")) continue
        val parsed = ToneJson.parseToJsonElement(line) as? JsonObject
            ?: throw IllegalArgumentException("Invalid JSON Patch line: $line")
        val op = parsed["op"].asStringOrNull()
        val path = parsed["path"].asStringOrNull()
        if (path == null || (op != "add" && op != "replace" && op != "remove")) {
            throw IllegalArgumentException("Invalid JSON Patch line: $line")
        }
        if ((op == "add" || op == "replace") && !parsed.containsKey("value")) {
            throw IllegalArgumentException("JSON Patch \"$op\" missing value: $line")
        }
        patches.add(ToneSpecPatch(op = op, path = path, value = parsed["value"]))
    }
    return patches
}

public fun deepMergeJsonObjects(
    base: JsonObject,
    override: JsonObject,
    depth: Int = 0,
): JsonObject {
    if (depth > MAX_SPEC_DEPTH) return base
    val out = LinkedHashMap<String, JsonElement>()
    for ((k, v) in base) {
        if (!isForbiddenObjectKey(k)) out[k] = v
    }
    for ((k, v) in override) {
        if (isForbiddenObjectKey(k)) continue
        val existing = out[k]
        out[k] = if (existing is JsonObject && v is JsonObject) {
            deepMergeJsonObjects(existing, v, depth + 1)
        } else {
            sanitizeJsonElement(v, depth + 1)
        }
    }
    return JsonObject(out)
}
