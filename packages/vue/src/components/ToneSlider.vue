<script setup lang="ts">
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    modelValue: number;
    min?: number;
    max?: number;
    step?: number;
    disabled?: boolean;
    ariaLabel?: string;
  }>(),
  {
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
    ariaLabel: "Slider",
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: number];
}>();

const dragging = ref(false);
const focused = ref(false);

const pct = computed(() => {
  const span = props.max - props.min;
  if (span <= 0) return 0;
  return Math.max(0, Math.min(100, ((props.modelValue - props.min) / span) * 100));
});

function onInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", Number(target.value));
}

function handlePointerDown(event: PointerEvent) {
  if (!props.disabled) {
    dragging.value = true;
    const el = event.currentTarget as HTMLInputElement | null;
    if (el && typeof el.setPointerCapture === "function") {
      try {
        el.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic or unsupported pointerId in tests/non-pointer devices
      }
    }
  }
}

function handlePointerEnd(event: PointerEvent) {
  dragging.value = false;
  const el = event.currentTarget as HTMLInputElement | null;
  if (el && typeof el.releasePointerCapture === "function") {
    try {
      if (el.hasPointerCapture?.(event.pointerId)) {
        el.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release failures when capture was not held
    }
  }
}
</script>

<template>
  <div
    class="tone-slider"
    :data-disabled="disabled ? 'true' : undefined"
    :data-dragging="dragging ? 'true' : undefined"
    :style="{
      opacity: disabled ? 'var(--tone-opacity-disabled, 0.45)' : undefined,
    }"
  >
    <div
      class="tone-slider-track"
      aria-hidden="true"
      style="
        position: relative;
        width: 100%;
        height: 0.375rem;
        border-radius: var(--tone-radius-pill);
        corner-shape: superellipse(1.06);
        background-color: var(--tone-control-track);
        overflow: hidden;
        pointer-events: none;
      "
    >
      <div
        class="tone-slider-range"
        style="
          height: 100%;
          border-radius: inherit;
          corner-shape: inherit;
          background-color: var(--tone-control-accent);
        "
        :style="{
          width: `${pct}%`,
        }"
      />
    </div>
    <span
      class="tone-slider-thumb"
      aria-hidden="true"
      :data-dragging="dragging ? 'true' : undefined"
      :data-focused="focused ? 'true' : undefined"
      :style="{
        position: 'absolute',
        insetInlineStart: `${pct}%`,
        top: '50%',
        width: '1.125rem',
        height: '1.125rem',
        marginInlineStart: '-0.5625rem',
        marginTop: '-0.5625rem',
        borderRadius: 'var(--tone-radius-pill)',
        cornerShape: 'round',
        pointerEvents: 'none',
        borderColor: focused ? 'var(--tone-control-accent)' : undefined,
        boxShadow: focused ? 'var(--tone-shadow-focus)' : undefined,
      }"
    />
    <input
      type="range"
      class="tone-slider-input"
      :value="modelValue"
      :min="min"
      :max="max"
      :step="step"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :aria-valuemin="min"
      :aria-valuemax="max"
      :aria-valuenow="modelValue"
      :style="{
        position: 'absolute',
        inset: '0',
        width: '100%',
        height: '100%',
        margin: '0',
        opacity: '0',
        cursor: disabled ? 'not-allowed' : 'pointer',
      }"
      @input="onInput"
      @pointerdown="handlePointerDown"
      @pointerup="handlePointerEnd"
      @pointercancel="handlePointerEnd"
      @focus="focused = true"
      @blur="
        focused = false;
        dragging = false;
      "
    />
  </div>
</template>
