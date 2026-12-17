<script setup lang="ts">
import type {
  ToneActionHandler,
  ToneApprovalHandler,
  ToneCatalogLike,
  ToneFunctionMap,
  ToneGenUIEventBus,
  ToneSpec,
  ToneStateChange,
  ToneStreamFormat,
  ToneValidationViolation,
} from "@tone-ui/json-render/core";
import { computed, watch } from "vue";
import { defaultToneVueRegistry, type ToneVueRegistry } from "./registry.ts";
import ToneSpecNode from "./ToneSpecNode.vue";
import { useToneSpecRuntime, type UseToneSpecRuntimeResult } from "./useToneSpecRuntime.ts";

defineOptions({ name: "ToneSpecRenderer" });

const props = withDefaults(
  defineProps<{
    spec?: ToneSpec;
    runtime?: UseToneSpecRuntimeResult;
    catalog?: ToneCatalogLike;
    registry?: ToneVueRegistry;
    initialState?: Readonly<Record<string, unknown>>;
    isStreaming?: boolean;
    streamFormat?: ToneStreamFormat;
    actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
    functions?: ToneFunctionMap;
    onStateChange?: (
      nextState: Readonly<Record<string, unknown>>,
      changes: readonly ToneStateChange[]
    ) => void;
    onApprovalRequired?: ToneApprovalHandler;
    allowDestructiveWithoutApproval?: boolean;
    onValidationError?: (violation: ToneValidationViolation) => void;
    eventBus?: ToneGenUIEventBus;
  }>(),
  {
    isStreaming: false,
    allowDestructiveWithoutApproval: false,
  }
);

const emit = defineEmits<{
  "node-error": [payload: { elementKey: string; type: string; error: string }];
}>();

let ownedRuntime: UseToneSpecRuntimeResult | null = null;

function ensureOwnedRuntime(): UseToneSpecRuntimeResult {
  if (!ownedRuntime) {
    ownedRuntime = useToneSpecRuntime({
      spec: () => props.spec,
      catalog: props.catalog,
      initialState: props.initialState,
      isStreaming: () => props.isStreaming,
      streamFormat: props.streamFormat,
      actionHandlers: props.actionHandlers,
      functions: props.functions,
      onStateChange: props.onStateChange,
      onApprovalRequired: props.onApprovalRequired,
      allowDestructiveWithoutApproval: props.allowDestructiveWithoutApproval,
      onValidationError: props.onValidationError,
      eventBus: props.eventBus,
    });
  }
  return ownedRuntime;
}

if (!props.runtime) {
  ensureOwnedRuntime();
}

watch(
  () => [
    props.actionHandlers,
    props.onStateChange,
    props.onApprovalRequired,
    props.allowDestructiveWithoutApproval,
    props.onValidationError,
  ],
  () => {
    ownedRuntime?.runtime.updateOptions({
      actionHandlers: props.actionHandlers,
      onStateChange: props.onStateChange,
      onApprovalRequired: props.onApprovalRequired,
      allowDestructiveWithoutApproval: props.allowDestructiveWithoutApproval,
      onValidationError: props.onValidationError,
    });
  }
);

const activeRuntime = computed<UseToneSpecRuntimeResult>(
  () => props.runtime ?? ensureOwnedRuntime()
);
const activeRegistry = computed<ToneVueRegistry>(() => props.registry ?? defaultToneVueRegistry);

const tree = computed(() => activeRuntime.value.tree.value);
const rootViolation = computed(() => activeRuntime.value.rootViolation.value);
const streaming = computed(() => activeRuntime.value.isStreaming.value);

defineExpose({
  runtime: activeRuntime,
  getState: (pointer?: string) => activeRuntime.value.getState(pointer),
  setState: (statePath: string, value: unknown) => activeRuntime.value.setState(statePath, value),
  validateForm: (scopeElementKey?: string) => activeRuntime.value.validateForm(scopeElementKey),
  validateField: (fieldKey: string) => activeRuntime.value.validateField(fieldKey),
  dispatchAction: (binding: {
    readonly action: string;
    readonly params?: Readonly<Record<string, unknown>>;
  }) => activeRuntime.value.dispatchAction(binding),
  pushChunk: (chunk: string) => activeRuntime.value.pushChunk(chunk),
  finishStream: () => activeRuntime.value.finishStream(),
});
</script>

<template>
  <div
    class="tone-genui-surface"
    data-slot="genui-surface"
    data-tone-genui="vue"
    :data-state="streaming ? 'streaming' : 'ready'"
  >
    <ToneSpecNode
      v-if="tree"
      :node="tree"
      :registry="activeRegistry"
      :depth="0"
      @node-error="emit('node-error', $event)"
    />
    <div
      v-else-if="rootViolation && !streaming"
      class="tone-alert tone-alert-surface"
      role="alert"
      data-tone="destructive"
      :data-tone-genui-blocked="rootViolation.code"
    >
      <div class="tone-alert-title">Invalid Spec ({{ rootViolation.code }})</div>
      <div class="tone-alert-body">{{ rootViolation.message }}</div>
    </div>
  </div>
</template>
