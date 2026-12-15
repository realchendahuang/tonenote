<script setup lang="ts">
import {
  computed,
  defineComponent,
  getCurrentInstance,
  h,
  onErrorCaptured,
  onMounted,
  onUpdated,
  ref,
  shallowRef,
  watch,
  type Component,
  type PropType,
  type VNode,
} from "vue";
import { MAX_SPEC_DEPTH, type ToneResolvedNode } from "../../../json-render/src/core/index.ts";
import { defaultToneVueRegistry, type ToneVueRegistry } from "./registry.ts";

defineOptions({ name: "ToneSpecNode" });

const props = withDefaults(
  defineProps<{
    node: ToneResolvedNode;
    registry?: ToneVueRegistry;
    depth?: number;
  }>(),
  {
    depth: 0,
  }
);

const emit = defineEmits<{
  "node-error": [payload: { elementKey: string; type: string; error: string }];
}>();

const activeRegistry = computed(() => props.registry ?? defaultToneVueRegistry);
const capturedError = ref<string | null>(null);
const fallbackFailed = ref(false);
const lastValidNode = shallowRef<ToneResolvedNode | null>(null);

watch(
  () => props.node,
  () => {
    capturedError.value = null;
    fallbackFailed.value = false;
  }
);

function recordValidFrame() {
  if (!capturedError.value && !props.node.blocked && props.depth <= MAX_SPEC_DEPTH) {
    lastValidNode.value = props.node;
  }
}

onMounted(recordValidFrame);
onUpdated(recordValidFrame);

onErrorCaptured((err) => {
  const message = err instanceof Error ? err.message : String(err);
  if (capturedError.value !== null) {
    fallbackFailed.value = true;
  } else {
    capturedError.value = message;
  }
  emit("node-error", {
    elementKey: props.node.elementKey,
    type: props.node.type,
    error: message,
  });
  return false;
});

const hasPreservedFrame = computed(
  () =>
    capturedError.value !== null &&
    !fallbackFailed.value &&
    lastValidNode.value !== null &&
    lastValidNode.value !== props.node
);

const selfComponent = getCurrentInstance()?.type as Component;

const ToneSpecNodeBody = defineComponent({
  name: "ToneSpecNodeBody",
  props: {
    targetNode: { type: Object as PropType<ToneResolvedNode>, required: true },
    targetRegistry: { type: Object as PropType<ToneVueRegistry>, required: true },
    currentDepth: { type: Number, required: true },
  },
  setup(bodyProps) {
    return (): VNode => {
      const target = bodyProps.targetNode;
      const renderer = bodyProps.targetRegistry.get(target.type);
      if (!renderer) {
        return h(
          "div",
          {
            class: "tone-alert tone-alert-surface",
            role: "alert",
            "data-tone": "destructive",
            "data-tone-genui-blocked": "UNKNOWN_COMPONENT",
            "data-spec-key": target.elementKey,
          },
          `No Vue renderer registered for "${target.type}".`
        );
      }

      const renderNode = (child: ToneResolvedNode): VNode =>
        h(selfComponent, {
          key: child.instanceKey,
          node: child,
          registry: bodyProps.targetRegistry,
          depth: bodyProps.currentDepth + 1,
          onNodeError: (payload: { elementKey: string; type: string; error: string }) =>
            emit("node-error", payload),
        });

      const renderChildren = (children?: readonly ToneResolvedNode[]): VNode[] =>
        (children ?? target.children).map((child) => renderNode(child));

      return renderer({
        node: target,
        renderNode,
        renderChildren,
      });
    };
  },
});
</script>

<template>
  <div
    v-if="node.blocked"
    class="tone-alert tone-alert-surface"
    role="alert"
    data-tone="destructive"
    :data-tone-genui-blocked="node.blocked.code"
    :data-spec-key="node.elementKey"
  >
    <div class="tone-alert-title">Blocked ({{ node.blocked.code }})</div>
    <div class="tone-alert-body">{{ node.blocked.message }}</div>
  </div>

  <div
    v-else-if="depth > MAX_SPEC_DEPTH"
    class="tone-alert tone-alert-surface"
    role="alert"
    data-tone="destructive"
    data-tone-genui-blocked="INVALID_SPEC"
    :data-spec-key="node.elementKey"
  >
    Maximum spec render depth exceeded (limit: {{ MAX_SPEC_DEPTH }}).
  </div>

  <div
    v-else-if="hasPreservedFrame && lastValidNode"
    data-tone-error-fallback="preserved"
    :data-spec-key="node.elementKey"
  >
    <ToneSpecNodeBody
      :target-node="lastValidNode"
      :target-registry="activeRegistry"
      :current-depth="depth"
    />
  </div>

  <div
    v-else-if="capturedError !== null"
    class="tone-alert tone-alert-surface"
    role="alert"
    data-tone="destructive"
    data-tone-error-fallback="boundary"
    :data-spec-key="node.elementKey"
  >
    <div class="tone-alert-title">Component render error ({{ node.type }})</div>
    <div class="tone-alert-body">{{ capturedError }}</div>
  </div>

  <ToneSpecNodeBody
    v-else
    :target-node="node"
    :target-registry="activeRegistry"
    :current-depth="depth"
  />
</template>
