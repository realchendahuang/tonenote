package com.tone.ui.genui.core

import kotlinx.serialization.KSerializer
import kotlinx.serialization.Serializable
import kotlinx.serialization.descriptors.SerialDescriptor
import kotlinx.serialization.descriptors.buildClassSerialDescriptor
import kotlinx.serialization.encoding.Decoder
import kotlinx.serialization.encoding.Encoder
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonDecoder
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonEncoder
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.contentOrNull
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.intOrNull
import kotlinx.serialization.json.longOrNull

public const val MAX_SPEC_DEPTH: Int = 32
public const val MAX_RENDER_NODES: Int = 500
public const val MAX_WATCH_CASCADE_DEPTH: Int = 10
public const val MAX_ARRAY_INDEX: Int = 10_000

public val FORBIDDEN_POINTER_SEGMENTS: Set<String> = setOf(
    "__proto__",
    "constructor",
    "prototype",
)

public val FORBIDDEN_PROP_KEYS: Set<String> = setOf(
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
)

public val URL_PROP_KEYS: Set<String> = setOf(
    "href",
    "src",
    "action",
    "formAction",
    "to",
    "url",
)

public val ToneJson: Json = Json {
    ignoreUnknownKeys = true
    isLenient = false
    encodeDefaults = false
    explicitNulls = false
}

@Serializable
public enum class ToneComponentCategory(public val id: String) {
    LAYOUT("layout"),
    FEEDBACK("feedback"),
    INPUT("input"),
    NAVIGATION("navigation"),
    DATA("data"),
    CHARTS("charts"),
    OVERLAY("overlay"),
    AI("ai"),
}

@Serializable
public enum class ToneActionRisk(public val id: String) {
    READ("read"),
    WRITE("write"),
    DESTRUCTIVE("destructive"),
}

@Serializable
public enum class ToneValidationCode {
    UNKNOWN_COMPONENT,
    FORBIDDEN_PROP,
    INVALID_PROPS,
    UNKNOWN_ACTION,
    INVALID_ACTION_PARAMS,
    MISSING_ELEMENT,
    CYCLE_DETECTED,
    INVALID_SPEC,
    APPROVAL_REQUIRED,
    APPROVAL_REJECTED,
    VALIDATION_FAILED,
}

@Serializable
public data class RepeatSpec(
    val statePath: String,
    val key: String? = null,
)

@Serializable
public data class ActionBinding(
    val action: String,
    val params: JsonObject? = null,
)

/**
 * Custom serializer accepting either a single JSON ActionBinding object
 * or a JSON array of ActionBinding objects.
 */
public object ActionTriggerListSerializer : KSerializer<List<ActionBinding>> {
    override val descriptor: SerialDescriptor = buildClassSerialDescriptor("ActionTriggerList")

    override fun deserialize(decoder: Decoder): List<ActionBinding> {
        val jsonDecoder = decoder as? JsonDecoder
            ?: error("ActionTriggerListSerializer requires JsonDecoder")
        val elem = jsonDecoder.decodeJsonElement()
        return when (elem) {
            is JsonArray -> elem.map { jsonDecoder.json.decodeFromJsonElement(ActionBinding.serializer(), it) }
            is JsonObject -> listOf(jsonDecoder.json.decodeFromJsonElement(ActionBinding.serializer(), elem))
            else -> emptyList()
        }
    }

    override fun serialize(encoder: Encoder, value: List<ActionBinding>) {
        val jsonEncoder = encoder as? JsonEncoder
            ?: error("ActionTriggerListSerializer requires JsonEncoder")
        if (value.size == 1) {
            jsonEncoder.encodeJsonElement(
                jsonEncoder.json.encodeToJsonElement(ActionBinding.serializer(), value.first())
            )
        } else {
            val arr = JsonArray(
                value.map { jsonEncoder.json.encodeToJsonElement(ActionBinding.serializer(), it) }
            )
            jsonEncoder.encodeJsonElement(arr)
        }
    }
}

/**
 * Declarative field validation rule (strictly zero model-supplied RegExp).
 */
@Serializable
public data class FieldValidationRule(
    val required: JsonElement? = null,
    val minLength: JsonElement? = null,
    val maxLength: JsonElement? = null,
    val min: JsonElement? = null,
    val max: JsonElement? = null,
    val email: JsonElement? = null,
    val safeUrl: JsonElement? = null,
)

@Serializable
public data class ToneSpecElement(
    val type: String,
    val props: JsonObject = JsonObject(emptyMap()),
    val children: List<String>? = null,
    val visible: JsonElement? = null,
    val repeat: RepeatSpec? = null,
    val validate: FieldValidationRule? = null,
    val slot: String? = null,
    val on: Map<String, @Serializable(with = ActionTriggerListSerializer::class) List<ActionBinding>>? = null,
    val watch: Map<String, @Serializable(with = ActionTriggerListSerializer::class) List<ActionBinding>>? = null,
)

@Serializable
public data class ToneSpec(
    val root: String = "",
    val elements: Map<String, ToneSpecElement> = emptyMap(),
    val state: JsonObject? = null,
) {
    public companion object {
        public val Empty: ToneSpec = ToneSpec()

        public fun fromJson(rawJson: String): ToneSpec =
            ToneJson.decodeFromString(serializer(), rawJson)
    }

    public fun toJson(): String = ToneJson.encodeToString(serializer(), this)
}

@Serializable
public data class ToneSpecPatch(
    val op: String,
    val path: String,
    val value: JsonElement? = null,
)

public data class ToneValidationViolation(
    val code: ToneValidationCode,
    val message: String,
    val elementKey: String? = null,
    val componentType: String? = null,
    val actionName: String? = null,
    val issues: List<String> = emptyList(),
)

public sealed class ToneValidationResult<out T> {
    public data class Ok<T>(val data: T) : ToneValidationResult<T>()
    public data class Err(
        val code: ToneValidationCode,
        val message: String,
        val issues: List<String> = emptyList(),
    ) : ToneValidationResult<Nothing>()

    public val isOk: Boolean get() = this is Ok
}

public data class ToneStateChange(
    val path: String,
    val previousValue: JsonElement?,
    val value: JsonElement?,
)

public data class ToneApprovalRequest(
    val action: String,
    val risk: ToneActionRisk,
    val params: JsonObject,
    val description: String,
    val elementKey: String? = null,
    val eventName: String? = null,
    val state: JsonObject,
)

public data class ToneApprovalDecision(
    val approved: Boolean,
    val reason: String? = null,
)

public fun interface ToneApprovalHandler {
    public suspend fun requestApproval(request: ToneApprovalRequest): ToneApprovalDecision
}

public data class ToneStreamDiagnostic(
    val lineNumber: Int,
    val rawLine: String,
    val message: String,
)

public data class ToneRepeatScope(
    val item: JsonElement,
    val index: Int,
    val itemPath: String? = null,
)

public data class ToneFormValidationResult(
    val valid: Boolean,
    val errors: Map<String, String>,
)

public sealed interface ToneGenUIEvent {
    public val timestampMs: Long

    public data class StreamStart(
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class StreamTtft(
        val ttftMs: Long,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class StreamChunk(
        val chunkLength: Int,
        val patchCount: Int,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class StreamSettled(
        val elapsedMs: Long,
        val ttftMs: Long?,
        val errorCount: Int,
        val componentCounts: Map<String, Int>,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class ActionDispatch(
        val action: String,
        val risk: ToneActionRisk,
        val elementKey: String? = null,
        val eventName: String? = null,
        val params: JsonObject = JsonObject(emptyMap()),
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class ApprovalRequested(
        val request: ToneApprovalRequest,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class ApprovalDecided(
        val action: String,
        val approved: Boolean,
        val reason: String? = null,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class RenderError(
        val violation: ToneValidationViolation,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent

    public data class StateChanged(
        val changes: List<ToneStateChange>,
        override val timestampMs: Long = System.currentTimeMillis(),
    ) : ToneGenUIEvent
}

// ── Ergonomic JSON Helpers ───────────────────────────────────────────────────

public fun jsonObj(vararg pairs: Pair<String, JsonElement>): JsonObject =
    JsonObject(pairs.toMap())

public fun jsonArr(vararg elements: JsonElement): JsonArray =
    JsonArray(elements.toList())

public fun JsonElement?.asStringOrNull(): String? =
    (this as? JsonPrimitive)?.takeIf { it !is JsonNull }?.contentOrNull

public fun JsonElement?.asDoubleOrNull(): Double? {
    val prim = this as? JsonPrimitive ?: return null
    if (prim is JsonNull) return null
    return prim.doubleOrNull
}

public fun JsonElement?.asIntOrNull(): Int? {
    val prim = this as? JsonPrimitive ?: return null
    if (prim is JsonNull) return null
    return prim.intOrNull ?: prim.doubleOrNull?.toInt()
}

public fun JsonElement?.asLongOrNull(): Long? {
    val prim = this as? JsonPrimitive ?: return null
    if (prim is JsonNull) return null
    return prim.longOrNull ?: prim.doubleOrNull?.toLong()
}

public fun JsonElement?.asBooleanOrNull(): Boolean? {
    val prim = this as? JsonPrimitive ?: return null
    if (prim is JsonNull) return null
    return prim.booleanOrNull
}

public fun JsonElement?.isTruthy(): Boolean = when (this) {
    null, JsonNull -> false
    is JsonPrimitive -> {
        if (isString) content.isNotEmpty()
        else booleanOrNull ?: ((doubleOrNull ?: 0.0) != 0.0 && !(doubleOrNull?.isNaN() ?: true))
    }
    is JsonArray -> true
    is JsonObject -> true
}

public fun toJsonElement(value: Any?): JsonElement = when (value) {
    null -> JsonNull
    is JsonElement -> value
    is String -> JsonPrimitive(value)
    is Boolean -> JsonPrimitive(value)
    is Int -> JsonPrimitive(value)
    is Long -> JsonPrimitive(value)
    is Float -> if (value.isFinite()) JsonPrimitive(value) else JsonNull
    is Double -> if (value.isFinite()) JsonPrimitive(value) else JsonNull
    is Number -> JsonPrimitive(value.toDouble())
    is Map<*, *> -> JsonObject(
        buildMap {
            for ((k, v) in value) {
                val key = k?.toString() ?: continue
                if (!FORBIDDEN_POINTER_SEGMENTS.contains(key)) {
                    put(key, toJsonElement(v))
                }
            }
        }
    )
    is Iterable<*> -> JsonArray(value.map { toJsonElement(it) })
    is Array<*> -> JsonArray(value.map { toJsonElement(it) })
    else -> JsonPrimitive(value.toString())
}

public fun JsonElement.toDisplayString(): String = when (this) {
    JsonNull -> ""
    is JsonPrimitive -> if (isString) content else content
    else -> ToneJson.encodeToString(JsonElement.serializer(), this)
}
