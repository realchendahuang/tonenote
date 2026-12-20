<script setup lang="ts">
import { createToneIndicatorTracker } from "@tonenote/core/motion";
import { triggerToneSound } from "@tonenote/core/sound";
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";

export interface ToneSegmentedOption {
  value: string;
  label: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    modelValue: string;
    options: readonly ToneSegmentedOption[];
    ariaLabel?: string;
  }>(),
  {
    ariaLabel: "Segmented control",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const groupRef = ref<HTMLElement | null>(null);
const buttonRefs = ref<Array<HTMLButtonElement | null>>([]);
let indicatorTracker: { sync: () => void; destroy: () => void } | null = null;

onMounted(() => {
  if (groupRef.value) {
    indicatorTracker = createToneIndicatorTracker(groupRef.value);
  }
});

onUnmounted(() => {
  indicatorTracker?.destroy();
  indicatorTracker = null;
});

watch(
  () => [props.modelValue, props.options.length],
  () => {
    void nextTick(() => indicatorTracker?.sync());
  }
);

const tabStopIndex = computed(() => {
  const activeIdx = props.options.findIndex(
    (opt) => !opt.disabled && opt.value === props.modelValue
  );
  if (activeIdx >= 0) return activeIdx;
  return props.options.findIndex((opt) => !opt.disabled);
});

function isRtlContext(el: HTMLElement | null): boolean {
  if (!el) return false;
  if (el.closest('[dir="rtl"]')) return true;
  if (el.closest('[dir="ltr"]')) return false;
  return typeof window !== "undefined" && window.getComputedStyle(el).direction === "rtl";
}

function select(value: string, focusIdx?: number) {
  emit("update:modelValue", value);
  triggerToneSound("tick");
  if (focusIdx !== undefined) {
    buttonRefs.value[focusIdx]?.focus();
  }
}

function handleKeyDown(e: KeyboardEvent, idx: number) {
  if (e.isComposing || e.keyCode === 229) return;
  const enabled = props.options.map((opt, i) => (opt.disabled ? -1 : i)).filter((i) => i >= 0);
  if (enabled.length === 0) return;

  const rtl = isRtlContext(groupRef.value);
  const pos = Math.max(0, enabled.indexOf(idx));
  let nextIdx = -1;
  if (e.key === "ArrowRight")
    nextIdx = enabled[(pos + (rtl ? -1 : 1) + enabled.length) % enabled.length]!;
  else if (e.key === "ArrowLeft")
    nextIdx = enabled[(pos + (rtl ? 1 : -1) + enabled.length) % enabled.length]!;
  else if (e.key === "ArrowDown") nextIdx = enabled[(pos + 1) % enabled.length]!;
  else if (e.key === "ArrowUp") nextIdx = enabled[(pos - 1 + enabled.length) % enabled.length]!;
  else if (e.key === "Home") nextIdx = enabled[0]!;
  else if (e.key === "End") nextIdx = enabled[enabled.length - 1]!;

  if (nextIdx >= 0) {
    e.preventDefault();
    select(props.options[nextIdx]!.value, nextIdx);
  }
}
</script>

<template>
  <div ref="groupRef" class="tone-segmented" role="radiogroup" :aria-label="ariaLabel">
    <button
      v-for="(opt, idx) in options"
      :key="opt.value"
      :ref="
        (el) => {
          buttonRefs[idx] = el as HTMLButtonElement | null;
        }
      "
      type="button"
      role="radio"
      class="tone-segmented-item tone-focus tone-touch-target"
      :disabled="opt.disabled"
      :aria-checked="modelValue === opt.value ? 'true' : 'false'"
      :data-state="modelValue === opt.value ? 'active' : 'inactive'"
      :tabindex="tabStopIndex === idx ? 0 : -1"
      @click="select(opt.value)"
      @keydown="handleKeyDown($event, idx)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>
