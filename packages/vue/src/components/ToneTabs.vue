<script setup lang="ts">
import { createToneIndicatorTracker } from "@tonenote/core/motion";
import { triggerToneSound } from "@tonenote/core/sound";
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";

export interface ToneTabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

const props = defineProps<{
  modelValue: string;
  items: readonly ToneTabItem[];
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const baseId = useId();
const listRef = ref<HTMLElement | null>(null);
const triggerRefs = ref<HTMLButtonElement[]>([]);
let indicatorTracker: { sync: () => void; destroy: () => void } | null = null;

onMounted(() => {
  if (listRef.value) {
    indicatorTracker = createToneIndicatorTracker(listRef.value);
  }
});

onUnmounted(() => {
  indicatorTracker?.destroy();
  indicatorTracker = null;
});

watch(
  () => [props.modelValue, props.items.length],
  () => {
    void nextTick(() => indicatorTracker?.sync());
  }
);

function selectTab(value: string, focusIndex?: number) {
  emit("update:modelValue", value);
  triggerToneSound("tick");
  if (focusIndex !== undefined) {
    triggerRefs.value[focusIndex]?.focus();
  }
}

function handleKeyDown(e: KeyboardEvent, idx: number) {
  const enabledIndices = props.items
    .map((item, i) => (item.disabled ? -1 : i))
    .filter((i) => i >= 0);
  if (enabledIndices.length === 0) return;

  const pos = enabledIndices.indexOf(idx);
  let targetIdx = -1;
  if (e.key === "ArrowRight") {
    targetIdx = enabledIndices[(pos + 1) % enabledIndices.length]!;
  } else if (e.key === "ArrowLeft") {
    targetIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length]!;
  } else if (e.key === "Home") {
    targetIdx = enabledIndices[0]!;
  } else if (e.key === "End") {
    targetIdx = enabledIndices[enabledIndices.length - 1]!;
  }

  if (targetIdx >= 0) {
    e.preventDefault();
    selectTab(props.items[targetIdx]!.value, targetIdx);
  }
}
</script>

<template>
  <div class="tone-tabs" data-orientation="horizontal">
    <div ref="listRef" class="tone-tabs-list" role="tablist">
      <button
        v-for="(item, idx) in items"
        :key="item.value"
        :id="`${baseId}-tab-${item.value}`"
        ref="triggerRefs"
        type="button"
        role="tab"
        class="tone-tabs-trigger"
        :disabled="item.disabled"
        :aria-selected="modelValue === item.value ? 'true' : 'false'"
        :aria-controls="`${baseId}-panel-${item.value}`"
        :data-state="modelValue === item.value ? 'active' : 'inactive'"
        :tabindex="modelValue === item.value ? 0 : -1"
        @click="selectTab(item.value)"
        @keydown="handleKeyDown($event, idx)"
      >
        {{ item.label }}
      </button>
    </div>

    <div
      v-for="item in items"
      :key="item.value"
      :id="`${baseId}-panel-${item.value}`"
      role="tabpanel"
      class="tone-tabs-panel"
      :aria-labelledby="`${baseId}-tab-${item.value}`"
      :data-state="modelValue === item.value ? 'active' : 'inactive'"
      :hidden="modelValue !== item.value"
    >
      <slot :name="item.value" :active="modelValue === item.value" />
    </div>
  </div>
</template>
