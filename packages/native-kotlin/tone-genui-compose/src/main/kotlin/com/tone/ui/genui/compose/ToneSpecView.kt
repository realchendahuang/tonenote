package com.tone.ui.genui.compose

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.key
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.tone.ui.genui.core.ActionBinding
import com.tone.ui.genui.core.MAX_RENDER_NODES
import com.tone.ui.genui.core.MAX_SPEC_DEPTH
import com.tone.ui.genui.core.ToneActionHandler
import com.tone.ui.genui.core.ToneApprovalHandler
import com.tone.ui.genui.core.ToneCatalog
import com.tone.ui.genui.core.ToneGenUIEvent
import com.tone.ui.genui.core.ToneRendererRuntime
import com.tone.ui.genui.core.ToneRepeatScope
import com.tone.ui.genui.core.ToneSpec
import com.tone.ui.genui.core.ToneSpecElement
import com.tone.ui.genui.core.ToneValidationCode
import com.tone.ui.genui.core.ToneValidationViolation
import com.tone.ui.genui.core.asStringOrNull
import com.tone.ui.genui.core.evaluateVisibility
import com.tone.ui.genui.core.findForbiddenPropViolation
import com.tone.ui.genui.core.freezeRepeatClosure
import com.tone.ui.genui.core.getByPointer
import com.tone.ui.genui.core.isBindStateRef
import com.tone.ui.genui.core.parseJsonPointer
import com.tone.ui.genui.core.resolveDynamicValue
import kotlinx.coroutines.launch
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject

private class RenderBudgetTracker(private val limit: Int = MAX_RENDER_NODES) {
    private val ordinalByPath = HashMap<String, Int>()

    /**
     * Idempotent per render-tree path so partial Compose recompositions preserve each node's
     * deterministic ordinal while enforcing `MAX_RENDER_NODES` across the full tree.
     */
    fun allow(path: String): Boolean {
        val ordinal = ordinalByPath.getOrPut(path) { ordinalByPath.size + 1 }
        return ordinal <= limit
    }
}

/**
 * Primary Jetpack Compose Generative UI renderer bound to a live [ToneRendererRuntime].
 *
 * Features:
 * - Streaming tolerance: silently skips not-yet-arrived child IDs while `isStreaming == true`
 * - Strict cycle detection, `MAX_SPEC_DEPTH` (32), and `MAX_RENDER_NODES` (500) budget enforcement
 * - Per-node prop/expression error isolation with graceful Tone fallback card
 * - `$repeat` list expansion with `$item` / `$index` closure capture
 * - Named `slot` child routing (for `Tabs` panels and custom slots)
 * - Live declarative form validation errors under bound inputs
 * - Custom `@Composable` overrides via [customComponents] or [registry]
 */
@Composable
public fun ToneSpecView(
    runtime: ToneRendererRuntime,
    modifier: Modifier = Modifier,
    registry: ToneComposeRegistry = ToneComposeRegistry.Standard,
    customComponents: Map<String, ToneComponentRenderer> = emptyMap(),
    renderBlocked: (@Composable (ToneValidationViolation) -> Unit)? = null,
) {
    val snapshot by runtime.snapshot.collectAsState()
    val effectiveRegistry = remember(registry, customComponents) {
        registry.withOverrides(customComponents)
    }
    val budget = remember(snapshot.spec, snapshot.state) { RenderBudgetTracker(MAX_RENDER_NODES) }

    Box(modifier = modifier) {
        val rootKey = snapshot.spec.root
        if (rootKey.isBlank()) {
            if (!snapshot.isStreaming) {
                ToneBlockedFallback(
                    violation = ToneValidationViolation(
                        code = ToneValidationCode.INVALID_SPEC,
                        message = "Spec has no root element.",
                    ),
                    renderBlocked = renderBlocked,
                )
            }
        } else {
            ToneSpecElementNode(
                elementKey = rootKey,
                nodePath = rootKey,
                spec = snapshot.spec,
                state = snapshot.state,
                fieldErrors = snapshot.fieldErrors,
                isStreaming = snapshot.isStreaming,
                runtime = runtime,
                registry = effectiveRegistry,
                ancestors = emptyList(),
                depth = 0,
                budget = budget,
                repeatScope = null,
                renderBlocked = renderBlocked,
            )
        }
    }
}

/**
 * Convenience overload that constructs and remembers a [ToneRendererRuntime] from a static [ToneSpec].
 */
@Composable
public fun ToneSpecView(
    spec: ToneSpec,
    modifier: Modifier = Modifier,
    initialState: JsonObject = JsonObject(emptyMap()),
    isStreaming: Boolean = false,
    catalog: ToneCatalog = ToneCatalog.Standard,
    registry: ToneComposeRegistry = ToneComposeRegistry.Standard,
    customComponents: Map<String, ToneComponentRenderer> = emptyMap(),
    actionHandlers: Map<String, ToneActionHandler> = emptyMap(),
    onApprovalRequired: ToneApprovalHandler? = null,
    onEvent: ((ToneGenUIEvent) -> Unit)? = null,
    renderBlocked: (@Composable (ToneValidationViolation) -> Unit)? = null,
) {
    val runtime = remember(catalog) {
        ToneRendererRuntime(
            initialSpec = spec,
            initialState = initialState,
            catalog = catalog,
            actionHandlers = actionHandlers,
            onApprovalRequired = onApprovalRequired,
            onEvent = onEvent,
            initialStreaming = isStreaming,
        )
    }
    remember(spec, isStreaming) {
        runtime.setSpec(spec, isStreaming = isStreaming)
        true
    }
    ToneSpecView(
        runtime = runtime,
        modifier = modifier,
        registry = registry,
        customComponents = customComponents,
        renderBlocked = renderBlocked,
    )
}

private data class ResolvedNodeData(
    val props: JsonObject,
    val bindings: Map<String, (JsonElement) -> Unit>,
)

@Composable
private fun ToneSpecElementNode(
    elementKey: String,
    nodePath: String,
    spec: ToneSpec,
    state: JsonObject,
    fieldErrors: Map<String, String>,
    isStreaming: Boolean,
    runtime: ToneRendererRuntime,
    registry: ToneComposeRegistry,
    ancestors: List<String>,
    depth: Int,
    budget: RenderBudgetTracker,
    repeatScope: ToneRepeatScope?,
    renderBlocked: (@Composable (ToneValidationViolation) -> Unit)?,
) {
    // 1. Cycle protection
    if (ancestors.contains(elementKey)) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.CYCLE_DETECTED,
                elementKey = elementKey,
                message = "Circular element reference detected at \"$elementKey\".",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // 2. Depth protection
    if (depth > MAX_SPEC_DEPTH) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.INVALID_SPEC,
                elementKey = elementKey,
                message = "Maximum spec render depth exceeded (limit: $MAX_SPEC_DEPTH) at \"$elementKey\".",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // 3. Node render budget protection (anti-DAG explosion, idempotent per render path)
    if (!budget.allow(nodePath)) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.INVALID_SPEC,
                elementKey = elementKey,
                message = "Maximum spec rendered element budget exceeded (limit: $MAX_RENDER_NODES).",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // 4. Lookup element (streaming silently skips missing child IDs)
    val element = spec.elements[elementKey]
    if (element == null) {
        if (isStreaming) return
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.MISSING_ELEMENT,
                elementKey = elementKey,
                message = "Element \"$elementKey\" does not exist in spec.elements.",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // 5. Handle element-level `repeat` expansion with per-item closure capture
    val repeat = element.repeat
    if (repeat != null) {
        val repeatedElement = element.copy(repeat = null)
        val scopes = runtime.resolveRepeatScopes(repeat, repeatScope)
        Column(verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space2)) {
            for ((stableKey, itemScope) in scopes) {
                key("$elementKey#$stableKey") {
                    ToneSingleElementRender(
                        elementKey = elementKey,
                        nodePath = "$nodePath[$stableKey]",
                        element = repeatedElement,
                        spec = spec,
                        state = state,
                        fieldErrors = fieldErrors,
                        isStreaming = isStreaming,
                        runtime = runtime,
                        registry = registry,
                        ancestors = ancestors,
                        depth = depth,
                        budget = budget,
                        repeatScope = itemScope,
                        renderBlocked = renderBlocked,
                    )
                }
            }
        }
        return
    }

    ToneSingleElementRender(
        elementKey = elementKey,
        nodePath = nodePath,
        element = element,
        spec = spec,
        state = state,
        fieldErrors = fieldErrors,
        isStreaming = isStreaming,
        runtime = runtime,
        registry = registry,
        ancestors = ancestors,
        depth = depth,
        budget = budget,
        repeatScope = repeatScope,
        renderBlocked = renderBlocked,
    )
}

@Composable
private fun ToneSingleElementRender(
    elementKey: String,
    nodePath: String,
    element: ToneSpecElement,
    spec: ToneSpec,
    state: JsonObject,
    fieldErrors: Map<String, String>,
    isStreaming: Boolean,
    runtime: ToneRendererRuntime,
    registry: ToneComposeRegistry,
    ancestors: List<String>,
    depth: Int,
    budget: RenderBudgetTracker,
    repeatScope: ToneRepeatScope?,
    renderBlocked: (@Composable (ToneValidationViolation) -> Unit)?,
) {
    // Visibility evaluation
    val visible = runCatching {
        evaluateVisibility(element.visible, state, repeatScope, runtime.catalog.functions)
    }.getOrDefault(false)
    if (!visible) return

    // Allowlist check (catalog + Compose renderer registry)
    val renderer = if (runtime.catalog.hasComponent(element.type)) {
        registry.get(element.type)
    } else {
        null
    }
    if (renderer == null) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.UNKNOWN_COMPONENT,
                elementKey = elementKey,
                componentType = element.type,
                message = "Component \"${element.type}\" is not registered in catalog/renderer.",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // Raw security scan before resolution
    val rawViolation = findForbiddenPropViolation(element.props)
    if (rawViolation != null) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.FORBIDDEN_PROP,
                elementKey = elementKey,
                componentType = element.type,
                message = rawViolation,
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    // Safe expression & binding resolution (node exception isolation)
    val resolvedResult = runCatching {
        resolveElementPropsAndBindings(
            rawProps = element.props,
            state = state,
            repeatScope = repeatScope,
            runtime = runtime,
        )
    }
    if (resolvedResult.isFailure) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.INVALID_PROPS,
                elementKey = elementKey,
                componentType = element.type,
                message = resolvedResult.exceptionOrNull()?.message
                    ?: "Failed to resolve props for \"$elementKey\".",
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    val resolvedData = resolvedResult.getOrThrow()

    // Post-resolution security check (blocks e.g. `$state` injecting `javascript:` into href/url)
    val postViolation = findForbiddenPropViolation(resolvedData.props)
    if (postViolation != null) {
        ToneBlockedFallback(
            violation = ToneValidationViolation(
                code = ToneValidationCode.FORBIDDEN_PROP,
                elementKey = elementKey,
                componentType = element.type,
                message = postViolation,
            ),
            renderBlocked = renderBlocked,
        )
        return
    }

    val coroutineScope = rememberCoroutineScope()
    val nextAncestors = ancestors + elementKey
    val childIds = element.children ?: emptyList()

    // Closure-captured event emitter (freezes $item / $index per repeat iteration!)
    val frozenScope = repeatScope
    val emit: (String, JsonObject?) -> Unit = { eventName, payload ->
        val triggers = element.on?.get(eventName) ?: emptyList()
        if (triggers.isNotEmpty()) {
            coroutineScope.launch {
                for (binding in triggers) {
                    val bindingParams = binding.params
                    val frozenBinding = if (frozenScope != null && bindingParams != null) {
                        val frozenParams = freezeRepeatClosure(bindingParams, frozenScope) as? JsonObject
                        ActionBinding(action = binding.action, params = frozenParams)
                    } else {
                        binding
                    }
                    runtime.dispatchAction(
                        binding = frozenBinding,
                        eventPayload = payload,
                        repeatScope = frozenScope,
                        elementKey = elementKey,
                        eventName = eventName,
                    )
                }
            }
        }
    }

    val renderChildFn: @Composable (String) -> Unit = { childId ->
        ToneSpecElementNode(
            elementKey = childId,
            nodePath = "$nodePath/$childId",
            spec = spec,
            state = state,
            fieldErrors = fieldErrors,
            isStreaming = isStreaming,
            runtime = runtime,
            registry = registry,
            ancestors = nextAncestors,
            depth = depth + 1,
            budget = budget,
            repeatScope = repeatScope,
            renderBlocked = renderBlocked,
        )
    }

    val renderChildrenFn: @Composable () -> Unit = {
        for (idx in childIds.indices) {
            val childId = childIds[idx]
            key("$childId#$idx") {
                renderChildFn(childId)
            }
        }
    }

    val renderChildrenForSlotFn: @Composable (String?) -> Unit = { targetSlot ->
        for (idx in childIds.indices) {
            val childId = childIds[idx]
            val childEl = spec.elements[childId]
            if (childEl == null) {
                if (!isStreaming) {
                    key("$childId#$idx") { renderChildFn(childId) }
                }
            } else if (childEl.slot == targetSlot) {
                key("$childId#$idx") { renderChildFn(childId) }
            }
        }
    }

    val ctx = ToneRenderContext(
        elementKey = elementKey,
        element = element,
        props = resolvedData.props,
        bindings = resolvedData.bindings,
        fieldError = fieldErrors[elementKey],
        emit = emit,
        runtime = runtime,
        isStreaming = isStreaming,
        childrenIds = childIds,
        renderChild = renderChildFn,
        renderChildren = renderChildrenFn,
        renderChildrenForSlot = renderChildrenForSlotFn,
    )

    renderer(ctx)
}

private fun resolveElementPropsAndBindings(
    rawProps: JsonObject,
    state: JsonObject,
    repeatScope: ToneRepeatScope?,
    runtime: ToneRendererRuntime,
): ResolvedNodeData {
    val resolvedMap = LinkedHashMap<String, JsonElement>()
    val bindings = LinkedHashMap<String, (JsonElement) -> Unit>()

    for ((propKey, rawValue) in rawProps) {
        if (isBindStateRef(rawValue)) {
            val pointer = (rawValue as JsonObject)["\$bindState"].asStringOrNull()
                ?: error("Invalid \$bindState pointer on prop \"$propKey\".")
            parseJsonPointer(pointer)
            bindings[propKey] = { nextValue -> runtime.setState(pointer, nextValue) }
            resolvedMap[propKey] = getByPointer(state, pointer) ?: JsonNull
        } else {
            resolvedMap[propKey] = resolveDynamicValue(
                value = rawValue,
                state = state,
                eventPayload = null,
                repeatScope = repeatScope,
                functions = runtime.catalog.functions,
            )
        }
    }
    return ResolvedNodeData(props = JsonObject(resolvedMap), bindings = bindings)
}

@Composable
internal fun ToneBlockedFallback(
    violation: ToneValidationViolation,
    renderBlocked: (@Composable (ToneValidationViolation) -> Unit)?,
) {
    if (renderBlocked != null) {
        renderBlocked(violation)
        return
    }
    val colors = ToneTheme.colors
    val shape = RoundedCornerShape(ToneTokens.Radius.md)
    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.dangerSoft, shape)
            .border(1.dp, colors.dangerBorder, shape)
            .padding(ToneTokens.Spacing.space3),
        verticalArrangement = Arrangement.spacedBy(ToneTokens.Spacing.space1),
    ) {
        Text(
            text = "Blocked · ${violation.code.name}",
            color = colors.dangerInk,
            fontSize = ToneTokens.Typography.sizeSm,
            fontWeight = FontWeight.SemiBold,
        )
        Text(
            text = violation.message,
            color = colors.inkSecondary,
            fontSize = ToneTokens.Typography.sizeXs,
        )
    }
}
