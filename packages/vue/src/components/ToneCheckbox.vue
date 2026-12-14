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
      <span v-if="indeterminate" aria-hidden="true">−</span>
      <span v-else-if="modelValue" aria-hidden="true">✓</span>
    </button>
    <span v-if="label || $slots.default">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
