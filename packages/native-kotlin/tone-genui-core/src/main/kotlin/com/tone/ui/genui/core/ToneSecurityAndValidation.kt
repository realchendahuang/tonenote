package com.tone.ui.genui.core

import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.doubleOrNull

private fun stripAsciiControlChars(raw: String): String {
    val sb = StringBuilder(raw.length)
    for (ch in raw) {
        val code = ch.code
        if (code > 0x1F && code != 0x7F) {
            sb.append(ch)
        }
    }
    return sb.toString()
}

/**
 * Strict allowlist URL validator.
 * Strips ASCII control characters (`\u0000-\u001f`, `\u007f`) so `java\tscript:` cannot bypass,
 * and allows only `https:`, `http:`, `mailto:`, `tel:`, and relative paths (`/`, `#`, `./`, `../`).
 * Blocks protocol-relative `//`, `javascript:`, `data:`, `vbscript:`, etc.
 */
public fun isSafeCatalogUrl(raw: String): Boolean {
    val normalized = stripAsciiControlChars(raw).trim()
    if (normalized.isEmpty()) return true

    // Relative paths: `/foo` (but NOT `//evil.com` or `/\evil.com`), `#anchor`, `./foo`, `../foo`
    if (normalized.startsWith("#")) return true
    if (normalized.startsWith("./") || normalized.startsWith("../")) return true
    if (normalized.startsWith("/") && !normalized.startsWith("//") && !normalized.startsWith("/\\")) return true

    val lower = normalized.lowercase()
    return lower.startsWith("https:") ||
        lower.startsWith("http:") ||
        lower.startsWith("mailto:") ||
        lower.startsWith("tel:")
}

/**
 * Validates a user-entered URL field value: must pass [isSafeCatalogUrl] AND contain a valid
 * host (for http/https), recipient (for mailto), phone characters (for tel), or safe relative path.
 */
public fun isValidSafeUrlFieldValue(raw: String): Boolean {
    val normalized = stripAsciiControlChars(raw).trim()
    if (normalized.isEmpty()) return false
    if (!isSafeCatalogUrl(normalized)) return false
    if (normalized.startsWith("/") || normalized.startsWith("./") || normalized.startsWith("../") || normalized.startsWith("#")) {
        return true
    }
    val lower = normalized.lowercase()
    return when {
        lower.startsWith("https://") || lower.startsWith("http://") -> {
            val afterScheme = normalized.substringAfter("://")
            val authority = afterScheme.substringBefore('/').substringBefore('?').substringBefore('#')
            authority.isNotEmpty() && !authority.any { it.isWhitespace() }
        }
        lower.startsWith("mailto:") -> {
            val address = normalized.substring(7).substringBefore('?').trim()
            address.isNotEmpty() && isValidEmailAddress(address)
        }
        lower.startsWith("tel:") -> {
            val digits = normalized.substring(4).trim()
            digits.any { it.isDigit() }
        }
        else -> false
    }
}

private fun isInlineEventPropKey(key: String): Boolean =
    key.length >= 3 &&
        (key[0] == 'o' || key[0] == 'O') &&
        (key[1] == 'n' || key[1] == 'N') &&
        (key[2] in 'A'..'Z' || key[2] in 'a'..'z')

/**
 * Recursively scans a JSON prop structure for forbidden keys (`dangerouslySetInnerHTML`,
 * `innerHTML`, `outerHTML`, `srcDoc`, `srcdoc`, `__proto__`, `constructor`, `prototype`,
 * `render`, `asChild`), inline `on*` handlers, unsafe URL schemes, and excessive depth.
 */
public fun findForbiddenPropViolation(
    value: JsonElement,
    path: String = "",
    depth: Int = 0,
    maxDepth: Int = MAX_SPEC_DEPTH,
): String? {
    if (depth > maxDepth) {
        return "Maximum prop nesting depth exceeded (limit: $maxDepth) at \"${path.ifEmpty { "(root)" }}\"."
    }
    return when (value) {
        is JsonArray -> {
            for (i in value.indices) {
                val hit = findForbiddenPropViolation(value[i], "$path[$i]", depth + 1, maxDepth)
                if (hit != null) return hit
            }
            null
        }
        is JsonObject -> {
            for ((key, entry) in value) {
                val keyPath = if (path.isEmpty()) key else "$path.$key"
                if (FORBIDDEN_PROP_KEYS.contains(key)) {
                    return "Forbidden prop \"$keyPath\" is blocked by catalog security policy."
                }
                if (isInlineEventPropKey(key)) {
                    return "Inline event prop \"$keyPath\" is blocked; declare events under element.on instead."
                }
                if (URL_PROP_KEYS.contains(key) && entry is JsonPrimitive && entry.isString) {
                    if (!isSafeCatalogUrl(entry.content)) {
                        return "Unsafe URL scheme in prop \"$keyPath\" is blocked by catalog security policy."
                    }
                }
                val nested = findForbiddenPropViolation(entry, keyPath, depth + 1, maxDepth)
                if (nested != null) return nested
            }
            null
        }
        else -> null
    }
}

/**
 * Deterministic, linear-time structural email check (zero RegExp / zero ReDoS risk).
 */
public fun isValidEmailAddress(raw: String): Boolean {
    val trimmed = raw.trim()
    if (trimmed.length < 5 || trimmed.length > 254) return false
    val atIdx = trimmed.indexOf('@')
    if (atIdx <= 0 || atIdx != trimmed.lastIndexOf('@') || atIdx == trimmed.lastIndex) return false

    val local = trimmed.substring(0, atIdx)
    val domain = trimmed.substring(atIdx + 1)
    if (local.length > 64 || domain.length < 3) return false
    if (local.startsWith('.') || local.endsWith('.') || local.contains("..")) return false
    if (local.any { it.isWhitespace() || it.code <= 0x1F || it.code == 0x7F }) return false

    if (domain.startsWith('.') || domain.endsWith('.') || domain.contains("..")) return false
    if (!domain.contains('.')) return false
    val labels = domain.split('.')
    if (labels.last().length < 2) return false
    for (label in labels) {
        if (label.isEmpty() || label.length > 63) return false
        if (label.startsWith('-') || label.endsWith('-')) return false
        if (!label.all { it.isLetterOrDigit() || it == '-' }) return false
    }
    return true
}

/**
 * Declarative form validation engine (strictly zero model-supplied RegExp).
 */
public object ToneFieldValidator {
    private data class BoundSpec(val value: Double, val message: String?)
    private data class FlagSpec(val enabled: Boolean, val message: String?)

    private fun parseFlag(elem: JsonElement?): FlagSpec {
        if (elem == null || elem is JsonNull) return FlagSpec(false, null)
        if (elem is JsonPrimitive) {
            if (elem.isString) {
                return FlagSpec(elem.content.isNotEmpty(), elem.content.ifEmpty { null })
            }
            return FlagSpec(elem.booleanOrNull == true, null)
        }
        return FlagSpec(false, null)
    }

    private fun parseBound(elem: JsonElement?): BoundSpec? {
        if (elem == null || elem is JsonNull) return null
        if (elem is JsonPrimitive) {
            val n = elem.doubleOrNull ?: return null
            return BoundSpec(n, null)
        }
        if (elem is JsonObject) {
            val n = elem["value"].asDoubleOrNull() ?: return null
            val msg = elem["message"].asStringOrNull()
            return BoundSpec(n, msg)
        }
        return null
    }

    private fun isValueEmpty(value: JsonElement?): Boolean = when (value) {
        null, JsonNull -> true
        is JsonPrimitive -> {
            if (value.isString) value.content.isBlank()
            else value.booleanOrNull == false
        }
        is JsonArray -> value.isEmpty()
        is JsonObject -> value.isEmpty()
    }

    private fun extractNumber(value: JsonElement?): Double? {
        val prim = value as? JsonPrimitive ?: return null
        if (prim is JsonNull) return null
        val parsed = if (prim.isString) {
            val trimmed = prim.content.trim()
            if (trimmed.isEmpty()) null else trimmed.toDoubleOrNull()
        } else {
            prim.doubleOrNull
        }
        return parsed?.takeIf { it.isFinite() }
    }

    public fun validateField(
        value: JsonElement?,
        rule: FieldValidationRule,
        fieldLabel: String? = null,
    ): String? {
        val name = fieldLabel?.takeIf { it.isNotBlank() } ?: "This field"

        // 1. required
        val req = parseFlag(rule.required)
        if (req.enabled && isValueEmpty(value)) {
            return req.message ?: "$name is required."
        }

        // Skip remaining checks if value is absent/empty and not required
        if (value == null || value is JsonNull) return null
        if (value is JsonPrimitive && value.isString && value.content.isBlank()) return null

        // 2. minLength
        parseBound(rule.minLength)?.let { bound ->
            val minLen = bound.value.toInt()
            val actualLen = when (value) {
                is JsonPrimitive -> if (value.isString) value.content.length else null
                is JsonArray -> value.size
                else -> null
            }
            if (actualLen == null || actualLen < minLen) {
                return bound.message ?: "$name must be at least $minLen characters."
            }
        }

        // 3. maxLength
        parseBound(rule.maxLength)?.let { bound ->
            val maxLen = bound.value.toInt()
            val actualLen = when (value) {
                is JsonPrimitive -> if (value.isString) value.content.length else null
                is JsonArray -> value.size
                else -> null
            }
            if (actualLen == null || actualLen > maxLen) {
                return bound.message ?: "$name must be at most $maxLen characters."
            }
        }

        // 4. min
        parseBound(rule.min)?.let { bound ->
            val num = extractNumber(value)
            if (num == null || !num.isFinite() || num < bound.value) {
                return bound.message ?: "$name must be at least ${formatCompactBound(bound.value)}."
            }
        }

        // 5. max
        parseBound(rule.max)?.let { bound ->
            val num = extractNumber(value)
            if (num == null || !num.isFinite() || num > bound.value) {
                return bound.message ?: "$name must be at most ${formatCompactBound(bound.value)}."
            }
        }

        // 6. email
        val emailFlag = parseFlag(rule.email)
        if (emailFlag.enabled) {
            val str = value.asStringOrNull()
            if (str == null || !isValidEmailAddress(str)) {
                return emailFlag.message ?: "$name must be a valid email address."
            }
        }

        // 7. safeUrl
        val urlFlag = parseFlag(rule.safeUrl)
        if (urlFlag.enabled) {
            val str = value.asStringOrNull()
            if (str == null || !isValidSafeUrlFieldValue(str)) {
                return urlFlag.message ?: "$name must be a safe URL (http, https, mailto, tel, or relative)."
            }
        }

        return null
    }

    public fun validateFields(
        fields: Map<String, Pair<JsonElement?, FieldValidationRule>>,
        labels: Map<String, String> = emptyMap(),
    ): ToneFormValidationResult {
        val errors = LinkedHashMap<String, String>()
        for ((key, pair) in fields) {
            val err = validateField(pair.first, pair.second, labels[key])
            if (err != null) {
                errors[key] = err
            }
        }
        return ToneFormValidationResult(valid = errors.isEmpty(), errors = errors)
    }

    private fun formatCompactBound(value: Double): String =
        if (value == value.toLong().toDouble()) value.toLong().toString() else value.toString()
}
