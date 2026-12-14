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

function handlePointerDown() {
  if (!props.disabled) {
    dragging.value = true;
  }
}

function handlePointerEnd() {
  dragging.value = false;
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
        corner-shape: round;
        background-color: var(--tone-control-track);
        overflow: hidden;
        pointer-events: none;
      "
    >
      <div
        class="tone-slider-range"
        :style="{
          width: `${pct}%`,
          height: '100%',
          borderRadius: 'inherit',
          backgroundColor: 'var(--tone-control-accent)',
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
        left: `${pct}%`,
        top: '50%',
        width: '1.125rem',
        height: '1.125rem',
        marginLeft: '-0.5625rem',
        marginTop: '-0.5625rem',
        borderRadius: 'var(--tone-radius-pill)',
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
