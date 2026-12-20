<script setup lang="ts">
import { createToneIndicatorTracker } from "@tonenote/core/motion";
import { triggerToneSound } from "@tonenote/core/sound";
import { computed, nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";

export interface ToneTabItem {
  value: string;
  label: string;
  disabled?: boolean;
}

const props = defineProps<{
  modelValue: string;
  items: readonly ToneTabItem[];
  ariaLabel?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const baseId = useId();
const listRef = ref<HTMLElement | null>(null);
const triggerRefs = ref<Array<HTMLButtonElement | null>>([]);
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

const tabStopIndex = computed(() => {
  const activeIdx = props.items.findIndex(
    (item) => !item.disabled && item.value === props.modelValue
  );
  if (activeIdx >= 0) return activeIdx;
  return props.items.findIndex((item) => !item.disabled);
});

function isRtlContext(el: HTMLElement | null): boolean {
  if (!el) return false;
  if (el.closest('[dir="rtl"]')) return true;
  if (el.closest('[dir="ltr"]')) return false;
  return typeof window !== "undefined" && window.getComputedStyle(el).direction === "rtl";
}

function handleKeyDown(e: KeyboardEvent, idx: number) {
  if (e.isComposing || e.keyCode === 229) return;
  const enabledIndices = props.items
    .map((item, i) => (item.disabled ? -1 : i))
    .filter((i) => i >= 0);
  if (enabledIndices.length === 0) return;

  const rtl = isRtlContext(listRef.value);
  const pos = Math.max(0, enabledIndices.indexOf(idx));
  let targetIdx = -1;
  if (e.key === "ArrowRight") {
    targetIdx =
      enabledIndices[(pos + (rtl ? -1 : 1) + enabledIndices.length) % enabledIndices.length]!;
  } else if (e.key === "ArrowLeft") {
    targetIdx =
      enabledIndices[(pos + (rtl ? 1 : -1) + enabledIndices.length) % enabledIndices.length]!;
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
    <div ref="listRef" class="tone-tabs-list" role="tablist" :aria-label="props.ariaLabel">
      <button
        v-for="(item, idx) in items"
        :key="item.value"
        :id="`${baseId}-tab-${item.value}`"
        :ref="
          (el) => {
            triggerRefs[idx] = el as HTMLButtonElement | null;
          }
        "
        type="button"
        role="tab"
        class="tone-tabs-trigger tone-touch-target"
        :disabled="item.disabled"
        :aria-selected="modelValue === item.value ? 'true' : 'false'"
        :aria-controls="`${baseId}-panel-${item.value}`"
        :data-state="modelValue === item.value ? 'active' : 'inactive'"
        :tabindex="tabStopIndex === idx ? 0 : -1"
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
