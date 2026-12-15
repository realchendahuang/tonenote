package com.tone.ui.genui.core

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import java.util.concurrent.CopyOnWriteArrayList

public data class ToneActionContext(
    val state: JsonObject,
    val getState: (pointer: String) -> JsonElement?,
    val setState: (pointer: String, value: JsonElement) -> Unit,
    val dispatch: suspend (binding: ActionBinding, eventPayload: JsonObject?) -> Boolean,
)

public fun interface ToneActionHandler {
    public suspend fun handle(params: JsonObject, context: ToneActionContext)
}

public data class ToneRuntimeSnapshot(
    val spec: ToneSpec,
    val state: JsonObject,
    val isStreaming: Boolean,
    val fieldErrors: Map<String, String>,
    val diagnostics: List<ToneStreamDiagnostic>,
    val violations: List<ToneValidationViolation>,
    val segments: List<ToneStreamSegment>,
    val revision: Long,
)

/**
 * Framework-agnostic reactive Tone GenUI runtime.
 *
 * Manages:
 * - Live reactive `ToneSpec` & state (`StateFlow<ToneRuntimeSnapshot>`)
 * - Streaming ingestion via [ToneStreamParser]
 * - Watch cascade triggers (bounded by [MAX_WATCH_CASCADE_DEPTH])
 * - Declarative form validation & submit gating (zero model regex)
 * - Catalog-enforced action dispatch with fail-closed `destructive` approval gate
 * - Zero-dependency observability event callbacks
 */
public class ToneRendererRuntime(
    initialSpec: ToneSpec = ToneSpec.Empty,
    initialState: JsonObject = JsonObject(emptyMap()),
    public val catalog: ToneCatalog = ToneCatalog.Standard,
    private val actionHandlers: Map<String, ToneActionHandler> = emptyMap(),
    private val onApprovalRequired: ToneApprovalHandler? = null,
    private val allowDestructiveWithoutApproval: Boolean = false,
    private val onValidationError: ((ToneValidationViolation) -> Unit)? = null,
    private val onStateChange: ((JsonObject, List<ToneStateChange>) -> Unit)? = null,
    onEvent: ((ToneGenUIEvent) -> Unit)? = null,
    initialStreaming: Boolean = false,
) {
    private val initialSnapshotState: JsonObject = mergeInitial(initialSpec.state, initialState)
    private val streamParser = ToneStreamParser(initialSpec)
    private val eventListeners = CopyOnWriteArrayList<(ToneGenUIEvent) -> Unit>()
    private val snapshotListeners = CopyOnWriteArrayList<(ToneRuntimeSnapshot) -> Unit>()

    private var streamStartedAtMs: Long? = null
    private var streamFirstTokenMs: Long? = null
    private var revisionCounter: Long = 0L

    private val _snapshot = MutableStateFlow(
        ToneRuntimeSnapshot(
            spec = initialSpec,
            state = initialSnapshotState,
            isStreaming = initialStreaming,
            fieldErrors = emptyMap(),
            diagnostics = emptyList(),
            violations = emptyList(),
            segments = if (initialSpec.root.isNotEmpty()) {
                listOf(ToneStreamSegment.Spec(initialSpec, isStreaming = initialStreaming))
            } else {
                emptyList()
            },
            revision = 0L,
        )
    )

    public val snapshot: StateFlow<ToneRuntimeSnapshot> = _snapshot.asStateFlow()

    public val currentSpec: ToneSpec get() = _snapshot.value.spec
    public val currentState: JsonObject get() = _snapshot.value.state
    public val isStreaming: Boolean get() = _snapshot.value.isStreaming
    public val fieldErrors: Map<String, String> get() = _snapshot.value.fieldErrors

    init {
        if (onEvent != null) {
            eventListeners.add(onEvent)
        }
    }

    public fun subscribeEvents(listener: (ToneGenUIEvent) -> Unit): () -> Unit {
        eventListeners.add(listener)
        return { eventListeners.remove(listener) }
    }

    public fun subscribe(listener: (ToneRuntimeSnapshot) -> Unit): () -> Unit {
        snapshotListeners.add(listener)
        return { snapshotListeners.remove(listener) }
    }

    private fun emitEvent(event: ToneGenUIEvent) {
        for (listener in eventListeners) {
            runCatching { listener(event) }
        }
    }

    private fun commitSnapshot(transform: (ToneRuntimeSnapshot) -> ToneRuntimeSnapshot) {
        revisionCounter += 1L
        val next = transform(_snapshot.value).copy(revision = revisionCounter)
        _snapshot.value = next
        for (listener in snapshotListeners) {
            runCatching { listener(next) }
        }
    }

    private fun recordViolation(violation: ToneValidationViolation) {
        commitSnapshot { cur -> cur.copy(violations = cur.violations + violation) }
        onValidationError?.invoke(violation)
        emitEvent(ToneGenUIEvent.RenderError(violation))
    }

    // ── Spec & Streaming Controls ────────────────────────────────────────────

    public fun setSpec(spec: ToneSpec, isStreaming: Boolean = false) {
        val mergedState = if (spec.state != null) {
            deepMergeJsonObjects(spec.state, currentState)
        } else {
            currentState
        }
        commitSnapshot { cur ->
            cur.copy(
                spec = spec,
                state = mergedState,
                isStreaming = isStreaming,
                segments = listOf(ToneStreamSegment.Spec(spec, isStreaming = isStreaming)),
            )
        }
    }

    public fun applyPatch(patch: ToneSpecPatch) {
        val nextSpec = applySpecPatch(currentSpec, patch)
        val nextState = if (nextSpec.state != null && !deepEqual(nextSpec.state, currentSpec.state)) {
            deepMergeJsonObjects(currentState, nextSpec.state)
        } else {
            currentState
        }
        commitSnapshot { cur ->
            cur.copy(spec = nextSpec, state = nextState)
        }
    }

    public fun applyPatches(patches: List<ToneSpecPatch>) {
        var accSpec = currentSpec
        for (p in patches) {
            accSpec = applySpecPatch(accSpec, p)
        }
        val nextState = if (accSpec.state != null && !deepEqual(accSpec.state, currentSpec.state)) {
            deepMergeJsonObjects(currentState, accSpec.state)
        } else {
            currentState
        }
        commitSnapshot { cur ->
            cur.copy(spec = accSpec, state = nextState)
        }
    }

    public fun beginStream(baseSpec: ToneSpec = ToneSpec.Empty) {
        streamParser.reset(baseSpec)
        streamStartedAtMs = System.currentTimeMillis()
        streamFirstTokenMs = null
        emitEvent(ToneGenUIEvent.StreamStart())
        commitSnapshot { cur ->
            cur.copy(
                spec = baseSpec,
                isStreaming = true,
                diagnostics = emptyList(),
                segments = emptyList(),
            )
        }
    }

    public fun feedStreamChunk(chunk: String): ToneStreamSnapshot {
        if (streamStartedAtMs == null) {
            streamStartedAtMs = System.currentTimeMillis()
            emitEvent(ToneGenUIEvent.StreamStart())
        }
        if (streamFirstTokenMs == null && chunk.isNotEmpty()) {
            val ttft = (System.currentTimeMillis() - (streamStartedAtMs ?: System.currentTimeMillis())).coerceAtLeast(0L)
            streamFirstTokenMs = ttft
            emitEvent(ToneGenUIEvent.StreamTtft(ttftMs = ttft))
        }
        val prevPatches = streamParser.snapshot().appliedPatches
        val parsed = streamParser.feed(chunk)
        val deltaPatches = (parsed.appliedPatches - prevPatches).coerceAtLeast(0)
        emitEvent(ToneGenUIEvent.StreamChunk(chunkLength = chunk.length, patchCount = deltaPatches))

        val nextState = if (parsed.spec.state != null && !deepEqual(parsed.spec.state, currentSpec.state)) {
            deepMergeJsonObjects(parsed.spec.state, currentState)
        } else {
            currentState
        }
        commitSnapshot { cur ->
            cur.copy(
                spec = parsed.spec,
                state = nextState,
                isStreaming = true,
                diagnostics = parsed.diagnostics,
                segments = parsed.segments,
            )
        }
        return parsed
    }

    public fun finishStream(): ToneStreamSnapshot {
        val parsed = streamParser.finish()
        val nextState = if (parsed.spec.state != null) {
            deepMergeJsonObjects(parsed.spec.state, currentState)
        } else {
            currentState
        }
        commitSnapshot { cur ->
            cur.copy(
                spec = parsed.spec,
                state = nextState,
                isStreaming = false,
                diagnostics = parsed.diagnostics,
                segments = parsed.segments,
            )
        }

        val elapsed = streamStartedAtMs?.let { (System.currentTimeMillis() - it).coerceAtLeast(0L) } ?: 0L
        val componentCounts = LinkedHashMap<String, Int>()
        for (el in parsed.spec.elements.values) {
            componentCounts[el.type] = (componentCounts[el.type] ?: 0) + 1
        }
        emitEvent(
            ToneGenUIEvent.StreamSettled(
                elapsedMs = elapsed,
                ttftMs = streamFirstTokenMs,
                errorCount = parsed.diagnostics.size,
                componentCounts = componentCounts,
            )
        )
        streamStartedAtMs = null
        return parsed
    }

    // ── State Management & Watch Cascade ─────────────────────────────────────

    public fun getState(pointer: String = ""): JsonElement? =
        if (pointer.isEmpty()) currentState else getByPointer(currentState, pointer)

    public fun setState(statePath: String, value: JsonElement) {
        updateStateInternal(statePath, value)
    }

    public fun setStateValue(statePath: String, value: Any?) {
        updateStateInternal(statePath, toJsonElement(value))
    }

    private fun updateStateInternal(statePath: String, value: JsonElement): List<ToneStateChange> {
        val prevVal = runCatching { getByPointer(currentState, statePath) }.getOrElse { err ->
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.FORBIDDEN_PROP,
                    message = err.message ?: "Invalid state pointer \"$statePath\".",
                )
            )
            return emptyList()
        }
        if (deepEqual(prevVal, value)) return emptyList()

        val nextState = runCatching { setByPointer(currentState, statePath, value) }.getOrElse { err ->
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.FORBIDDEN_PROP,
                    message = err.message ?: "Failed to update state pointer \"$statePath\".",
                )
            )
            return emptyList()
        }

        val changes = listOf(ToneStateChange(path = statePath, previousValue = prevVal, value = value))
        // Clear or re-validate field errors bound to this statePath
        val updatedErrors = revalidateErrorsForPath(statePath, nextState)
        commitSnapshot { cur ->
            cur.copy(state = nextState, fieldErrors = updatedErrors)
        }
        onStateChange?.invoke(nextState, changes)
        emitEvent(ToneGenUIEvent.StateChanged(changes))
        return changes
    }

    private fun revalidateErrorsForPath(statePath: String, nextState: JsonObject): Map<String, String> {
        val currentErrors = _snapshot.value.fieldErrors
        if (currentErrors.isEmpty()) return currentErrors
        val nextErrors = LinkedHashMap(currentErrors)
        for ((elKey, el) in currentSpec.elements) {
            if (!nextErrors.containsKey(elKey)) continue
            val boundPath = findBoundStatePath(el)
            if (boundPath == statePath && el.validate != null) {
                val valNow = getByPointer(nextState, statePath)
                val err = ToneFieldValidator.validateField(valNow, el.validate, el.props["label"].asStringOrNull())
                if (err == null) nextErrors.remove(elKey) else nextErrors[elKey] = err
            }
        }
        return nextErrors
    }

    // ── Declarative Form Validation ──────────────────────────────────────────

    private fun findBoundStatePath(element: ToneSpecElement): String? {
        for ((_, rawVal) in element.props) {
            if (isBindStateRef(rawVal)) {
                return (rawVal as JsonObject)["\$bindState"].asStringOrNull()
            }
        }
        return null
    }

    public fun validateField(elementKey: String): String? {
        val el = currentSpec.elements[elementKey] ?: return null
        val rule = el.validate ?: return null
        val boundPath = findBoundStatePath(el)
        val value = if (boundPath != null) {
            getByPointer(currentState, boundPath)
        } else {
            el.props["value"] ?: el.props["checked"]
        }
        val err = ToneFieldValidator.validateField(value, rule, el.props["label"].asStringOrNull())
        commitSnapshot { cur ->
            val next = LinkedHashMap(cur.fieldErrors)
            if (err == null) next.remove(elementKey) else next[elementKey] = err
            cur.copy(fieldErrors = next)
        }
        return err
    }

    /**
     * Validates all visible elements with declarative `validate` rules (scoped to [formElementKey]
     * subtree if supplied, otherwise the entire spec). Updates [fieldErrors] reactively.
     */
    public fun validateForm(formElementKey: String? = null): ToneFormValidationResult {
        val targetKeys = LinkedHashSet<String>()
        val startKey = formElementKey ?: currentSpec.root

        fun collectVisible(nodeId: String, visited: MutableSet<String>, depth: Int) {
            if (depth > MAX_SPEC_DEPTH || !visited.add(nodeId)) return
            val el = currentSpec.elements[nodeId] ?: return
            if (!evaluateVisibility(el.visible, currentState, null, catalog.functions)) return
            if (el.validate != null) targetKeys.add(nodeId)
            el.children?.forEach { childId -> collectVisible(childId, visited, depth + 1) }
        }

        if (startKey.isNotEmpty() && currentSpec.elements.containsKey(startKey)) {
            collectVisible(startKey, LinkedHashSet(), 0)
        } else {
            for ((k, el) in currentSpec.elements) {
                if (el.validate != null && evaluateVisibility(el.visible, currentState, null, catalog.functions)) {
                    targetKeys.add(k)
                }
            }
        }

        val fields = LinkedHashMap<String, Pair<JsonElement?, FieldValidationRule>>()
        val labels = LinkedHashMap<String, String>()
        for (key in targetKeys) {
            val el = currentSpec.elements[key] ?: continue
            val rule = el.validate ?: continue
            val boundPath = findBoundStatePath(el)
            val value = if (boundPath != null) {
                getByPointer(currentState, boundPath)
            } else {
                el.props["value"] ?: el.props["checked"]
            }
            fields[key] = value to rule
            el.props["label"].asStringOrNull()?.let { labels[key] = it }
        }

        val result = ToneFieldValidator.validateFields(fields, labels)
        commitSnapshot { cur ->
            val next = LinkedHashMap(cur.fieldErrors)
            for (key in targetKeys) next.remove(key)
            next.putAll(result.errors)
            cur.copy(fieldErrors = next)
        }

        if (!result.valid) {
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.VALIDATION_FAILED,
                    elementKey = formElementKey,
                    message = "Form validation failed (${result.errors.size} field(s)).",
                    issues = result.errors.entries.map { (k, msg) -> "$k: $msg" },
                )
            )
        }
        return result
    }

    // ── Action Dispatch & Destructive Approval Gate ──────────────────────────

    public suspend fun dispatchAction(
        binding: ActionBinding,
        eventPayload: JsonObject? = null,
        repeatScope: ToneRepeatScope? = null,
        elementKey: String? = null,
        eventName: String? = null,
        cascadeDepth: Int = 0,
    ): Boolean {
        if (!catalog.hasAction(binding.action)) {
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.UNKNOWN_ACTION,
                    actionName = binding.action,
                    elementKey = elementKey,
                    message = "Action \"${binding.action}\" is not declared in catalog \"${catalog.name}\".",
                )
            )
            return false
        }

        val rawParams = binding.params ?: JsonObject(emptyMap())
        val forbidden = findForbiddenPropViolation(rawParams)
        if (forbidden != null) {
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.FORBIDDEN_PROP,
                    actionName = binding.action,
                    elementKey = elementKey,
                    message = forbidden,
                )
            )
            return false
        }

        val resolvedParams = runCatching {
            resolveDynamicValue(
                value = rawParams,
                state = currentState,
                eventPayload = eventPayload,
                repeatScope = repeatScope,
                functions = catalog.functions,
            ) as? JsonObject ?: JsonObject(emptyMap())
        }.getOrElse { err ->
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.FORBIDDEN_PROP,
                    actionName = binding.action,
                    elementKey = elementKey,
                    message = err.message ?: "Failed to resolve action params.",
                )
            )
            return false
        }

        // Re-verify resolved URLs & keys (e.g. if `$state` held `javascript:...`)
        val resolvedForbidden = findForbiddenPropViolation(resolvedParams)
        if (resolvedForbidden != null) {
            recordViolation(
                ToneValidationViolation(
                    code = ToneValidationCode.FORBIDDEN_PROP,
                    actionName = binding.action,
                    elementKey = elementKey,
                    message = resolvedForbidden,
                )
            )
            return false
        }

        val risk = catalog.getActionRisk(binding.action) ?: ToneActionRisk.WRITE

        // Strict fail-closed human-in-the-loop approval gate for destructive actions
        if (risk == ToneActionRisk.DESTRUCTIVE) {
            val handler = onApprovalRequired
            if (handler == null) {
                if (!allowDestructiveWithoutApproval) {
                    recordViolation(
                        ToneValidationViolation(
                            code = ToneValidationCode.APPROVAL_REQUIRED,
                            actionName = binding.action,
                            elementKey = elementKey,
                            message = "Destructive action \"${binding.action}\" was blocked (fail-closed: no onApprovalRequired handler configured).",
                        )
                    )
                    emitEvent(
                        ToneGenUIEvent.ApprovalDecided(
                            action = binding.action,
                            approved = false,
                            reason = "No approval handler configured.",
                        )
                    )
                    return false
                }
            } else {
                val request = ToneApprovalRequest(
                    action = binding.action,
                    risk = risk,
                    params = resolvedParams,
                    description = catalog.actions[binding.action]?.description ?: "",
                    elementKey = elementKey,
                    eventName = eventName,
                    state = currentState,
                )
                emitEvent(ToneGenUIEvent.ApprovalRequested(request))

                val decision = runCatching { handler.requestApproval(request) }.getOrElse { err ->
                    val reason = "Approval gate threw for destructive action \"${binding.action}\": ${err.message}"
                    recordViolation(
                        ToneValidationViolation(
                            code = ToneValidationCode.APPROVAL_REJECTED,
                            actionName = binding.action,
                            elementKey = elementKey,
                            message = reason,
                        )
                    )
                    emitEvent(ToneGenUIEvent.ApprovalDecided(binding.action, approved = false, reason = reason))
                    return false
                }

                emitEvent(
                    ToneGenUIEvent.ApprovalDecided(
                        action = binding.action,
                        approved = decision.approved,
                        reason = decision.reason,
                    )
                )
                if (!decision.approved) {
                    recordViolation(
                        ToneValidationViolation(
                            code = ToneValidationCode.APPROVAL_REJECTED,
                            actionName = binding.action,
                            elementKey = elementKey,
                            message = decision.reason
                                ?: "Destructive action \"${binding.action}\" was rejected by user approval gate.",
                        )
                    )
                    return false
                }
            }
        }

        emitEvent(
            ToneGenUIEvent.ActionDispatch(
                action = binding.action,
                risk = risk,
                elementKey = elementKey,
                eventName = eventName,
                params = resolvedParams,
            )
        )

        // Execute built-in state actions first
        val prevState = currentState
        var executedBuiltin = false
        when (binding.action) {
            "setState" -> {
                val statePath = resolvedParams["statePath"].asStringOrNull()
                if (statePath != null) {
                    updateStateInternal(statePath, resolvedParams["value"] ?: JsonNull)
                    executedBuiltin = true
                }
            }
            "toggleState" -> {
                val statePath = resolvedParams["statePath"].asStringOrNull()
                if (statePath != null) {
                    val cur = getByPointer(currentState, statePath).isTruthy()
                    updateStateInternal(statePath, JsonPrimitive(!cur))
                    executedBuiltin = true
                }
            }
            "resetState" -> {
                val statePath = resolvedParams["statePath"].asStringOrNull()
                if (statePath == null) {
                    val prev = currentState
                    commitSnapshot { cur -> cur.copy(state = initialSnapshotState, fieldErrors = emptyMap()) }
                    val changes = listOf(ToneStateChange(path = "", previousValue = prev, value = initialSnapshotState))
                    onStateChange?.invoke(initialSnapshotState, changes)
                    emitEvent(ToneGenUIEvent.StateChanged(changes))
                } else {
                    val replacement = resolvedParams["value"]
                        ?: getByPointer(initialSnapshotState, statePath)
                        ?: JsonNull
                    updateStateInternal(statePath, replacement)
                }
                executedBuiltin = true
            }
            "openDialog" -> {
                val statePath = resolvedParams["statePath"].asStringOrNull()
                if (statePath != null) {
                    updateStateInternal(statePath, JsonPrimitive(true))
                    executedBuiltin = true
                }
            }
            "closeDialog" -> {
                val statePath = resolvedParams["statePath"].asStringOrNull()
                if (statePath != null) {
                    updateStateInternal(statePath, JsonPrimitive(false))
                    executedBuiltin = true
                }
            }
            "submitForm" -> {
                val validation = validateForm(elementKey)
                if (!validation.valid) {
                    return false
                }
            }
        }

        // Invoke custom host handler if registered
        val hostHandler = actionHandlers[binding.action]
        if (hostHandler != null) {
            val ctx = ToneActionContext(
                state = currentState,
                getState = { ptr -> getState(ptr) },
                setState = { ptr, v -> setState(ptr, v) },
                dispatch = { nextBinding, payload ->
                    dispatchAction(
                        binding = nextBinding,
                        eventPayload = payload,
                        repeatScope = repeatScope,
                        elementKey = elementKey,
                        eventName = eventName,
                        cascadeDepth = cascadeDepth + 1,
                    )
                },
            )
            hostHandler.handle(resolvedParams, ctx)
        } else if (!executedBuiltin && binding.action !in setOf("notify", "trackChange", "navigate", "submitForm", "approveAction", "rejectAction", "deleteResource")) {
            // Valid custom catalog action without host handler attached; still reported via observability
        }

        // Trigger watch listeners if state changed
        if (!deepEqual(prevState, currentState)) {
            triggerWatchers(prevState, currentState, cascadeDepth)
        }
        return true
    }

    private suspend fun triggerWatchers(
        prevState: JsonObject,
        nextState: JsonObject,
        cascadeDepth: Int,
    ) {
        val watchers = collectVisibleWatchers(currentSpec, nextState)
        for ((elKey, watchPath, bindings) in watchers) {
            val prevVal = runCatching { getByPointer(prevState, watchPath) }.getOrNull()
            val nextVal = runCatching { getByPointer(nextState, watchPath) }.getOrNull()
            if (deepEqual(prevVal, nextVal)) continue

            if (cascadeDepth >= MAX_WATCH_CASCADE_DEPTH) {
                recordViolation(
                    ToneValidationViolation(
                        code = ToneValidationCode.INVALID_SPEC,
                        elementKey = elKey,
                        message = "Watch cascade depth exceeded limit ($MAX_WATCH_CASCADE_DEPTH) on \"$watchPath\".",
                    )
                )
                continue
            }

            val payload = jsonObj(
                "path" to JsonPrimitive(watchPath),
                "value" to (nextVal ?: JsonNull),
                "previousValue" to (prevVal ?: JsonNull),
            )
            for (binding in bindings) {
                dispatchAction(
                    binding = binding,
                    eventPayload = payload,
                    elementKey = elKey,
                    eventName = "watch:$watchPath",
                    cascadeDepth = cascadeDepth + 1,
                )
            }
        }
    }

    private fun collectVisibleWatchers(
        spec: ToneSpec,
        state: JsonObject,
    ): List<Triple<String, String, List<ActionBinding>>> {
        val result = mutableListOf<Triple<String, String, List<ActionBinding>>>()
        val visited = LinkedHashSet<String>()

        fun walk(key: String) {
            if (!visited.add(key)) return
            val el = spec.elements[key] ?: return
            if (!evaluateVisibility(el.visible, state, null, catalog.functions)) return
            el.watch?.forEach { (watchPath, bindings) ->
                result.add(Triple(key, watchPath, bindings))
            }
            el.children?.forEach { childKey -> walk(childKey) }
        }

        if (spec.root.isNotEmpty()) walk(spec.root)
        return result
    }

    /**
     * Expands an element's `repeat` directive into immutable [ToneRepeatScope] instances.
     */
    public fun resolveRepeatScopes(
        repeat: RepeatSpec,
        parentScope: ToneRepeatScope? = null,
    ): List<Pair<String, ToneRepeatScope>> {
        val raw = runCatching {
            if (repeat.statePath.startsWith("/")) {
                getByPointer(currentState, repeat.statePath)
            } else if (parentScope != null && repeat.statePath.startsWith("\$item")) {
                val sub = repeat.statePath.removePrefix("\$item")
                if (sub.isEmpty()) parentScope.item else getByPointer(parentScope.item, sub)
            } else {
                null
            }
        }.getOrNull()

        val arr = raw as? JsonArray ?: return emptyList()
        return arr.mapIndexed { idx, item ->
            val stableKey = repeat.key?.let { keyName ->
                (item as? JsonObject)?.get(keyName).asStringOrNull()
            } ?: idx.toString()
            stableKey to ToneRepeatScope(
                item = item,
                index = idx,
                itemPath = "${repeat.statePath}/$idx",
            )
        }
    }

    private companion object {
        fun mergeInitial(specState: JsonObject?, externalState: JsonObject): JsonObject {
            var merged = JsonObject(emptyMap())
            if (specState != null) {
                merged = deepMergeJsonObjects(merged, specState)
            }
            if (externalState.isNotEmpty()) {
                merged = deepMergeJsonObjects(merged, externalState)
            }
            return merged
        }
    }
}
