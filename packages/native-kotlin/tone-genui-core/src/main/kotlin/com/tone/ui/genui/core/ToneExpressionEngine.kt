package com.tone.ui.genui.core

import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.doubleOrNull
import java.math.BigDecimal
import java.math.RoundingMode
import java.text.NumberFormat
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.OffsetDateTime
import java.time.ZoneOffset
import java.time.format.DateTimeFormatter
import java.util.Currency
import java.util.Locale
import kotlin.math.abs
import kotlin.math.ceil
import kotlin.math.floor

public typealias TonePureFunction = (args: List<JsonElement>) -> JsonElement

/**
 * Whitelisted pure function registry with 18 built-in deterministic calculation & formatting functions
 * plus safe extensibility. Strictly zero eval, zero user RegExp, zero prototype traversal.
 */
public class ToneFunctionRegistry private constructor(
    private val functions: Map<String, TonePureFunction>,
) {
    public fun has(name: String): Boolean = functions.containsKey(name)

    public fun names(): Set<String> = functions.keys

    public fun invoke(name: String, args: List<JsonElement>): JsonElement {
        if (isForbiddenObjectKey(name)) {
            throw SecurityException("Forbidden function name \"$name\".")
        }
        val fn = functions[name]
            ?: throw IllegalArgumentException("Unknown pure function \"$name\".")
        return fn(args)
    }

    public fun withFunctions(
        add: Map<String, TonePureFunction> = emptyMap(),
        remove: Set<String> = emptySet(),
    ): ToneFunctionRegistry {
        val next = LinkedHashMap(functions)
        for (name in remove) next.remove(name)
        for ((name, fn) in add) {
            if (isForbiddenObjectKey(name)) {
                throw SecurityException("Cannot register forbidden function name \"$name\".")
            }
            next[name] = fn
        }
        return ToneFunctionRegistry(next)
    }

    public companion object {
        public val Builtin: ToneFunctionRegistry = ToneFunctionRegistry(createBuiltinFunctions())

        private fun extractField(element: JsonElement, pathOrKey: String?): JsonElement {
            if (pathOrKey.isNullOrEmpty()) return element
            if (pathOrKey.startsWith("/")) {
                return getByPointer(element, pathOrKey) ?: JsonNull
            }
            if (isForbiddenObjectKey(pathOrKey)) {
                throw SecurityException("Forbidden field key \"$pathOrKey\".")
            }
            return (element as? JsonObject)?.get(pathOrKey) ?: JsonNull
        }

        private fun collectNumbers(args: List<JsonElement>): List<Double> {
            if (args.isEmpty()) return emptyList()
            val first = args[0]
            return if (first is JsonArray) {
                val fieldPath = args.getOrNull(1).asStringOrNull()
                first.mapNotNull { item ->
                    extractField(item, fieldPath).asDoubleOrNull()?.takeIf { it.isFinite() }
                }
            } else {
                args.mapNotNull { it.asDoubleOrNull()?.takeIf { n -> n.isFinite() } }
            }
        }

        private fun toNumericJson(value: Double): JsonElement {
            if (!value.isFinite()) return JsonNull
            val asLong = value.toLong()
            return if (asLong.toDouble() == value && value in Long.MIN_VALUE.toDouble()..Long.MAX_VALUE.toDouble()) {
                JsonPrimitive(asLong)
            } else {
                JsonPrimitive(value)
            }
        }

        private fun compareJsonElements(a: JsonElement, b: JsonElement): Int {
            val ad = a.asDoubleOrNull()
            val bd = b.asDoubleOrNull()
            if (ad != null && bd != null) return ad.compareTo(bd)
            return a.toDisplayString().compareTo(b.toDisplayString())
        }

        private fun parseLocaleTag(tag: String?): Locale =
            if (tag.isNullOrBlank()) Locale.US else Locale.forLanguageTag(tag)

        private fun createBuiltinFunctions(): Map<String, TonePureFunction> = linkedMapOf(
            // 1. count
            "count" to { args ->
                val target = args.firstOrNull()
                val n = when (target) {
                    null, JsonNull -> 0
                    is JsonArray -> target.size
                    is JsonObject -> target.size
                    is JsonPrimitive -> if (target.isString) target.content.length else 1
                }
                JsonPrimitive(n)
            },
            // 2. sum
            "sum" to { args ->
                val nums = collectNumbers(args)
                toNumericJson(nums.sum())
            },
            // 3. avg
            "avg" to { args ->
                val nums = collectNumbers(args)
                if (nums.isEmpty()) JsonPrimitive(0) else toNumericJson(nums.sum() / nums.size)
            },
            // 4. min
            "min" to { args ->
                val nums = collectNumbers(args)
                nums.minOrNull()?.let(::toNumericJson) ?: JsonNull
            },
            // 5. max
            "max" to { args ->
                val nums = collectNumbers(args)
                nums.maxOrNull()?.let(::toNumericJson) ?: JsonNull
            },
            // 6. first
            "first" to { args ->
                val arr = args.firstOrNull() as? JsonArray
                arr?.firstOrNull() ?: JsonNull
            },
            // 7. last
            "last" to { args ->
                val arr = args.firstOrNull() as? JsonArray
                arr?.lastOrNull() ?: JsonNull
            },
            // 8. filter
            "filter" to { args ->
                val arr = args.firstOrNull() as? JsonArray ?: JsonArray(emptyList())
                if (args.size < 2) {
                    JsonArray(arr.filter { it.isTruthy() })
                } else {
                    val fieldPath = args[1].asStringOrNull()
                    when (args.size) {
                        2 -> JsonArray(arr.filter { extractField(it, fieldPath).isTruthy() })
                        3 -> {
                            val expected = args[2]
                            JsonArray(arr.filter { deepEqual(extractField(it, fieldPath), expected) })
                        }
                        else -> {
                            val op = args[2].asStringOrNull()?.lowercase() ?: "eq"
                            val expected = args[3]
                            JsonArray(
                                arr.filter { item ->
                                    val actual = extractField(item, fieldPath)
                                    when (op) {
                                        "eq", "==" -> deepEqual(actual, expected)
                                        "neq", "!=" -> !deepEqual(actual, expected)
                                        "gt", ">" -> compareNumeric(actual, expected) { l, r -> l > r }
                                        "gte", ">=" -> compareNumeric(actual, expected) { l, r -> l >= r }
                                        "lt", "<" -> compareNumeric(actual, expected) { l, r -> l < r }
                                        "lte", "<=" -> compareNumeric(actual, expected) { l, r -> l <= r }
                                        "contains" -> actual.toDisplayString()
                                            .contains(expected.toDisplayString(), ignoreCase = true)
                                        "in" -> (expected as? JsonArray)?.any { deepEqual(actual, it) } == true
                                        else -> false
                                    }
                                }
                            )
                        }
                    }
                }
            },
            // 9. sort
            "sort" to { args ->
                val arr = args.firstOrNull() as? JsonArray ?: JsonArray(emptyList())
                val arg1 = args.getOrNull(1).asStringOrNull()
                val arg2 = args.getOrNull(2).asStringOrNull()
                val (fieldPath, dir) = if (arg2 == null && (arg1 == "asc" || arg1 == "desc")) {
                    null to arg1
                } else {
                    arg1 to (arg2?.lowercase() ?: "asc")
                }
                val sorted = arr.sortedWith { a, b ->
                    val cmp = compareJsonElements(extractField(a, fieldPath), extractField(b, fieldPath))
                    if (dir == "desc") -cmp else cmp
                }
                JsonArray(sorted)
            },
            // 10. round
            "round" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) JsonNull
                else {
                    val decimals = (args.getOrNull(1).asIntOrNull() ?: 0).coerceIn(0, 10)
                    val bd = BigDecimal.valueOf(n).setScale(decimals, RoundingMode.HALF_UP)
                    if (decimals == 0) JsonPrimitive(bd.toLong()) else JsonPrimitive(bd.toDouble())
                }
            },
            // 11. abs
            "abs" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) JsonNull else toNumericJson(abs(n))
            },
            // 12. floor
            "floor" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) JsonNull else toNumericJson(floor(n))
            },
            // 13. ceil
            "ceil" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) JsonNull else toNumericJson(ceil(n))
            },
            // 14. formatNumber
            "formatNumber" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) {
                    JsonPrimitive("")
                } else {
                    val decimals = args.getOrNull(1).asIntOrNull()
                    val locale = parseLocaleTag(args.getOrNull(2).asStringOrNull())
                    val nf = NumberFormat.getNumberInstance(locale).apply {
                        isGroupingUsed = true
                        if (decimals != null) {
                            val clamped = decimals.coerceIn(0, 8)
                            minimumFractionDigits = clamped
                            maximumFractionDigits = clamped
                        } else {
                            maximumFractionDigits = 2
                        }
                    }
                    JsonPrimitive(nf.format(n))
                }
            },
            // 15. formatCurrency
            "formatCurrency" to { args ->
                val n = args.firstOrNull().asDoubleOrNull()
                if (n == null || !n.isFinite()) {
                    JsonPrimitive("")
                } else {
                    val currencyCode = args.getOrNull(1).asStringOrNull()?.uppercase()?.ifBlank { "USD" } ?: "USD"
                    val locale = parseLocaleTag(args.getOrNull(2).asStringOrNull())
                    val formatted = runCatching {
                        val cf = NumberFormat.getCurrencyInstance(locale)
                        cf.currency = Currency.getInstance(currencyCode)
                        cf.format(n)
                    }.getOrElse {
                        val nf = NumberFormat.getNumberInstance(Locale.US).apply {
                            minimumFractionDigits = 2
                            maximumFractionDigits = 2
                        }
                        "$currencyCode ${nf.format(n)}"
                    }
                    JsonPrimitive(formatted)
                }
            },
            // 16. formatDate
            "formatDate" to { args ->
                val raw = args.firstOrNull()
                val style = args.getOrNull(1).asStringOrNull() ?: "yyyy-MM-dd"
                val instant: Instant? = when (raw) {
                    is JsonPrimitive -> {
                        val epoch = raw.doubleOrNull?.toLong()
                        if (!raw.isString && epoch != null) {
                            // Heuristic: seconds vs millis
                            if (abs(epoch) < 10_000_000_000L) Instant.ofEpochSecond(epoch)
                            else Instant.ofEpochMilli(epoch)
                        } else {
                            parseIsoInstant(raw.content)
                        }
                    }
                    else -> null
                }
                if (instant == null) {
                    JsonPrimitive(raw?.toDisplayString() ?: "")
                } else {
                    val dt = instant.atOffset(ZoneOffset.UTC)
                    val pattern = when (style.lowercase()) {
                        "iso" -> "yyyy-MM-dd'T'HH:mm:ss'Z'"
                        "short" -> "yyyy-MM-dd"
                        "medium" -> "MMM d, yyyy"
                        "long" -> "MMMM d, yyyy"
                        "datetime" -> "yyyy-MM-dd HH:mm"
                        else -> style
                    }
                    val formatted = runCatching {
                        DateTimeFormatter.ofPattern(pattern, Locale.US).format(dt)
                    }.getOrElse {
                        DateTimeFormatter.ISO_LOCAL_DATE.format(dt)
                    }
                    JsonPrimitive(formatted)
                }
            },
            // 17. join
            "join" to { args ->
                val arr = args.firstOrNull() as? JsonArray ?: JsonArray(emptyList())
                val sep = args.getOrNull(1).asStringOrNull() ?: ", "
                JsonPrimitive(arr.joinToString(sep) { it.toDisplayString() })
            },
            // 18. coalesce
            "coalesce" to { args ->
                args.firstOrNull { it !is JsonNull } ?: JsonNull
            },
        )

        private fun compareNumeric(
            left: JsonElement,
            right: JsonElement,
            pred: (Double, Double) -> Boolean,
        ): Boolean {
            val l = left.asDoubleOrNull() ?: return false
            val r = right.asDoubleOrNull() ?: return false
            return l.isFinite() && r.isFinite() && pred(l, r)
        }

        private fun parseIsoInstant(raw: String): Instant? {
            val s = raw.trim()
            if (s.isEmpty()) return null
            return runCatching { Instant.parse(s) }.getOrNull()
                ?: runCatching { OffsetDateTime.parse(s).toInstant() }.getOrNull()
                ?: runCatching { LocalDateTime.parse(s).toInstant(ZoneOffset.UTC) }.getOrNull()
                ?: runCatching { LocalDate.parse(s).atStartOfDay().toInstant(ZoneOffset.UTC) }.getOrNull()
        }
    }
}

// ── Expression Type Guards ───────────────────────────────────────────────────

public fun isStateRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$state"].asStringOrNull()?.startsWith("/") == true

public fun isBindStateRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$bindState"].asStringOrNull()?.startsWith("/") == true

public fun isEventRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$event"].asStringOrNull()?.startsWith("/") == true

public fun isTemplateRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$template"] is JsonPrimitive && (value["\$template"] as JsonPrimitive).isString

public fun isCondExpr(value: JsonElement?): Boolean =
    value is JsonObject &&
        value.containsKey("\$cond") &&
        value.containsKey("\$then") &&
        value.keys.all { it == "\$cond" || it == "\$then" || it == "\$else" }

public fun isItemRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$item"] is JsonPrimitive && (value["\$item"] as JsonPrimitive).isString

public fun isIndexRef(value: JsonElement?): Boolean =
    value is JsonObject && value.size == 1 && value["\$index"].asBooleanOrNull() == true

public fun isFnExpr(value: JsonElement?): Boolean =
    value is JsonObject &&
        value["\$fn"] is JsonPrimitive &&
        (value["\$fn"] as JsonPrimitive).isString &&
        value.keys.all { it == "\$fn" || it == "args" }

public fun isDynamicExpression(value: JsonElement?): Boolean =
    isStateRef(value) ||
        isBindStateRef(value) ||
        isEventRef(value) ||
        isTemplateRef(value) ||
        isCondExpr(value) ||
        isItemRef(value) ||
        isIndexRef(value) ||
        isFnExpr(value)

// ── Visibility Condition Engine ──────────────────────────────────────────────

private fun resolveItemPath(item: JsonElement, rawPath: String): JsonElement {
    if (rawPath.isEmpty()) return item
    if (rawPath.startsWith("/")) return getByPointer(item, rawPath) ?: JsonNull
    val normalized = "/$rawPath"
    return getByPointer(item, normalized) ?: JsonNull
}

public fun evaluateVisibility(
    condition: JsonElement?,
    state: JsonObject,
    repeatScope: ToneRepeatScope? = null,
    functions: ToneFunctionRegistry = ToneFunctionRegistry.Builtin,
    depth: Int = 0,
): Boolean {
    if (depth > MAX_SPEC_DEPTH) return false
    if (condition == null || condition is JsonNull) return true

    if (condition is JsonPrimitive) {
        return condition.booleanOrNull ?: false
    }

    if (condition is JsonArray) {
        return condition.all { evaluateVisibility(it, state, repeatScope, functions, depth + 1) }
    }

    if (condition !is JsonObject) return false

    condition["\$and"]?.let { andNode ->
        return andNode is JsonArray && andNode.all {
            evaluateVisibility(it, state, repeatScope, functions, depth + 1)
        }
    }
    condition["\$or"]?.let { orNode ->
        return orNode is JsonArray && orNode.any {
            evaluateVisibility(it, state, repeatScope, functions, depth + 1)
        }
    }
    condition["\$not"]?.let { notNode ->
        return !evaluateVisibility(notNode, state, repeatScope, functions, depth + 1)
    }

    val statePath = condition["\$state"].asStringOrNull()
    val itemPath = condition["\$item"].asStringOrNull()
    val hasFn = condition.containsKey("\$fn")

    val left: JsonElement? = when {
        statePath != null -> getByPointer(state, statePath)
        itemPath != null && repeatScope != null -> resolveItemPath(repeatScope.item, itemPath)
        hasFn -> resolveDynamicValue(condition, state, null, repeatScope, functions, depth + 1)
        else -> return false
    }

    val hasOperator = condition.containsKey("eq") ||
        condition.containsKey("neq") ||
        condition.containsKey("gt") ||
        condition.containsKey("gte") ||
        condition.containsKey("lt") ||
        condition.containsKey("lte")

    var result = if (!hasOperator) {
        left.isTruthy()
    } else {
        var acc = true
        fun resolveRight(opKey: String): JsonElement? {
            val raw = condition[opKey] ?: return null
            return resolveDynamicValue(raw, state, null, repeatScope, functions, depth + 1)
        }
        fun numCompare(opKey: String, pred: (Double, Double) -> Boolean): Boolean {
            val l = left.asDoubleOrNull() ?: return false
            val r = resolveRight(opKey).asDoubleOrNull() ?: return false
            return l.isFinite() && r.isFinite() && pred(l, r)
        }

        if (condition.containsKey("eq")) {
            acc = acc && deepEqual(left ?: JsonNull, resolveRight("eq") ?: JsonNull)
        }
        if (condition.containsKey("neq")) {
            acc = acc && !deepEqual(left ?: JsonNull, resolveRight("neq") ?: JsonNull)
        }
        if (condition.containsKey("gt")) {
            acc = acc && numCompare("gt") { l, r -> l > r }
        }
        if (condition.containsKey("gte")) {
            acc = acc && numCompare("gte") { l, r -> l >= r }
        }
        if (condition.containsKey("lt")) {
            acc = acc && numCompare("lt") { l, r -> l < r }
        }
        if (condition.containsKey("lte")) {
            acc = acc && numCompare("lte") { l, r -> l <= r }
        }
        acc
    }

    if (condition["not"].asBooleanOrNull() == true) {
        result = !result
    }
    return result
}

// ── Dynamic Expression & Template Resolver ───────────────────────────────────

private val TEMPLATE_INTERPOLATION_REGEX = Regex("""\$\{([^}]+)\}""")

public fun interpolateTemplate(
    template: String,
    state: JsonObject,
    repeatScope: ToneRepeatScope? = null,
): String = TEMPLATE_INTERPOLATION_REGEX.replace(template) { match ->
    val expr = match.groupValues[1].trim()
    val resolved: JsonElement? = when {
        expr.startsWith("/") -> getByPointer(state, expr)
        expr == "\$index" && repeatScope != null -> JsonPrimitive(repeatScope.index)
        expr == "\$item" && repeatScope != null -> repeatScope.item
        expr.startsWith("\$item/") && repeatScope != null ->
            resolveItemPath(repeatScope.item, expr.removePrefix("\$item"))
        else -> return@replace match.value
    }
    resolved?.toDisplayString() ?: ""
}

/**
 * Recursively resolves `$state`, `$bindState`, `$event`, `$template`, `$cond`, `$item`, `$index`,
 * and whitelisted `$fn` expressions against live state, event payload, and optional `$repeat` scope.
 */
public fun resolveDynamicValue(
    value: JsonElement,
    state: JsonObject,
    eventPayload: JsonObject? = null,
    repeatScope: ToneRepeatScope? = null,
    functions: ToneFunctionRegistry = ToneFunctionRegistry.Builtin,
    depth: Int = 0,
): JsonElement {
    if (depth > MAX_SPEC_DEPTH) {
        throw IllegalArgumentException(
            "Maximum dynamic expression nesting depth exceeded (limit: $MAX_SPEC_DEPTH)."
        )
    }

    if (value is JsonObject) {
        if (isStateRef(value)) {
            val ptr = value["\$state"].asStringOrNull() ?: return JsonNull
            return getByPointer(state, ptr) ?: JsonNull
        }
        if (isBindStateRef(value)) {
            val ptr = value["\$bindState"].asStringOrNull() ?: return JsonNull
            return getByPointer(state, ptr) ?: JsonNull
        }
        if (isEventRef(value)) {
            val ptr = value["\$event"].asStringOrNull() ?: return JsonNull
            return eventPayload?.let { getByPointer(it, ptr) } ?: JsonNull
        }
        if (isTemplateRef(value)) {
            val tpl = value["\$template"].asStringOrNull() ?: return JsonPrimitive("")
            return JsonPrimitive(interpolateTemplate(tpl, state, repeatScope))
        }
        if (isItemRef(value)) {
            val path = value["\$item"].asStringOrNull() ?: return JsonNull
            return if (repeatScope != null) resolveItemPath(repeatScope.item, path) else JsonNull
        }
        if (isIndexRef(value)) {
            return if (repeatScope != null) JsonPrimitive(repeatScope.index) else JsonNull
        }
        if (isCondExpr(value)) {
            val cond = value["\$cond"]
            val branch = if (evaluateVisibility(cond, state, repeatScope, functions, depth + 1)) {
                value["\$then"] ?: JsonNull
            } else {
                value["\$else"] ?: JsonNull
            }
            return resolveDynamicValue(branch, state, eventPayload, repeatScope, functions, depth + 1)
        }
        if (isFnExpr(value)) {
            val fnName = value["\$fn"].asStringOrNull() ?: return JsonNull
            val rawArgs = (value["args"] as? JsonArray) ?: JsonArray(emptyList())
            val resolvedArgs = rawArgs.map { arg ->
                resolveDynamicValue(arg, state, eventPayload, repeatScope, functions, depth + 1)
            }
            return functions.invoke(fnName, resolvedArgs)
        }
    }

    return when (value) {
        is JsonArray -> JsonArray(
            value.map { resolveDynamicValue(it, state, eventPayload, repeatScope, functions, depth + 1) }
        )
        is JsonObject -> JsonObject(
            buildMap {
                for ((k, v) in value) {
                    if (isForbiddenObjectKey(k)) {
                        throw SecurityException("Forbidden object key \"$k\" is blocked during dynamic resolution.")
                    }
                    put(k, resolveDynamicValue(v, state, eventPayload, repeatScope, functions, depth + 1))
                }
            }
        )
        else -> value
    }
}

/**
 * Freezes `$item` and `$index` references (including `${$item}`, `${$item/...}`, and `${$index}`
 * inside `$template` strings) for a specific `$repeat` iteration (closure capture). Preserves
 * `$state`, `$bindState`, `$event`, `$fn`, and `${/state/...}` template placeholders so live
 * reactivity stays intact while item identity is permanently bound.
 */
public fun freezeRepeatClosure(
    value: JsonElement,
    scope: ToneRepeatScope,
    depth: Int = 0,
): JsonElement {
    if (depth > MAX_SPEC_DEPTH) return value
    if (value is JsonObject) {
        if (isItemRef(value)) {
            val path = value["\$item"].asStringOrNull() ?: return JsonNull
            return resolveItemPath(scope.item, path)
        }
        if (isIndexRef(value)) {
            return JsonPrimitive(scope.index)
        }
        if (isTemplateRef(value)) {
            val tpl = value["\$template"].asStringOrNull() ?: return value
            var hasRemainingPlaceholder = false
            val frozenTpl = TEMPLATE_INTERPOLATION_REGEX.replace(tpl) { match ->
                val expr = match.groupValues[1].trim()
                when {
                    expr == "\$index" -> scope.index.toString()
                    expr == "\$item" -> scope.item.toDisplayString()
                    expr.startsWith("\$item/") ->
                        resolveItemPath(scope.item, expr.removePrefix("\$item")).toDisplayString()
                    else -> {
                        hasRemainingPlaceholder = true
                        match.value
                    }
                }
            }
            return if (hasRemainingPlaceholder) {
                JsonObject(mapOf("\$template" to JsonPrimitive(frozenTpl)))
            } else {
                JsonPrimitive(frozenTpl)
            }
        }
    }
    return when (value) {
        is JsonArray -> JsonArray(value.map { freezeRepeatClosure(it, scope, depth + 1) })
        is JsonObject -> JsonObject(
            buildMap {
                for ((k, v) in value) {
                    if (isForbiddenObjectKey(k)) continue
                    put(k, freezeRepeatClosure(v, scope, depth + 1))
                }
            }
        )
        else -> value
    }
}
