<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: string | number;
    type?: string;
    size?: "sm" | "md" | "lg";
    surface?: "default" | "soft" | "ghost" | "underline";
    placeholder?: string;
    disabled?: boolean;
    invalid?: boolean;
    id?: string;
  }>(),
  {
    type: "text",
    size: "md",
    surface: "default",
    disabled: false,
    invalid: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  submit: [value: string];
}>();

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  emit("update:modelValue", target.value);
}

function handleKeyDown(event: KeyboardEvent) {
  // CJK IME safety guard: never submit during active composition
  if (event.key === "Enter" && !event.isComposing && event.keyCode !== 229) {
    emit("submit", String(props.modelValue ?? ""));
  }
}
</script>

<template>
  <input
    :id="id"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    class="tone-input"
    :data-size="size"
    :data-surface="surface !== 'default' ? surface : undefined"
    :data-invalid="invalid ? 'true' : undefined"
    :data-disabled="disabled ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    @input="handleInput"
    @keydown="handleKeyDown"
  />
</template>
