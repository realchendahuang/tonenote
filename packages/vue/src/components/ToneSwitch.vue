<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";

const props = withDefaults(
  defineProps<{
    modelValue?: boolean;
    disabled?: boolean;
    size?: "sm" | "md" | "lg";
    tone?: "default" | "accent" | "primary" | "success" | "danger";
    label?: string;
  }>(),
  {
    modelValue: false,
    disabled: false,
    size: "md",
    tone: "accent",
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
  <button
    type="button"
    role="switch"
    class="tone-switch tone-touch-target"
    :disabled="disabled"
    :aria-checked="modelValue ? 'true' : 'false'"
    :aria-label="label"
    :data-size="size"
    :data-tone="tone"
    :data-state="modelValue ? 'checked' : 'unchecked'"
    :data-disabled="disabled ? 'true' : undefined"
    @click="toggle"
  >
    <span class="tone-switch-thumb" />
  </button>
</template>
