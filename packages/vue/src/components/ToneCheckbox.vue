<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    label?: string;
  }>(),
  {
    modelValue: false,
    indeterminate: false,
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

function toggle() {
  if (props.disabled) return;
  const next = !props.modelValue;
  triggerToneSound(next ? "toggle-on" : "toggle-off");
  emit("update:modelValue", next);
}
</script>

<template>
  <label class="tone-checkbox" :data-disabled="disabled ? 'true' : undefined">
    <button
      type="button"
      role="checkbox"
      class="tone-checkbox-box"
      :disabled="disabled"
      :aria-checked="indeterminate ? 'mixed' : modelValue ? 'true' : 'false'"
      :data-state="indeterminate ? 'indeterminate' : modelValue ? 'checked' : 'unchecked'"
      :data-disabled="disabled ? 'true' : undefined"
      @click="toggle"
    >
      <svg
        v-if="indeterminate"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.25"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M5 12h14" />
      </svg>
      <svg
        v-else-if="modelValue"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.25"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </button>
    <span v-if="label || $slots.default">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
