<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: string;
    size?: "sm" | "md" | "lg";
    surface?: "default" | "soft" | "ghost" | "underline";
    placeholder?: string;
    rows?: number;
    disabled?: boolean;
    invalid?: boolean;
    id?: string;
    submitOnEnter?: boolean;
  }>(),
  {
    size: "md",
    surface: "default",
    rows: 3,
    disabled: false,
    invalid: false,
    submitOnEnter: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
  submit: [value: string];
}>();

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement;
  emit("update:modelValue", target.value);
}

function handleKeyDown(event: KeyboardEvent) {
  // CJK IME safety guard: never submit during active composition
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key !== "Enter") return;
  if (event.metaKey || event.ctrlKey || (props.submitOnEnter && !event.shiftKey)) {
    event.preventDefault();
    emit("submit", String(props.modelValue ?? ""));
  }
}
</script>

<template>
  <textarea
    :id="id"
    :value="modelValue"
    :placeholder="placeholder"
    :rows="rows"
    :disabled="disabled"
    class="tone-textarea"
    :data-size="size"
    :data-surface="surface !== 'default' ? surface : undefined"
    :data-invalid="invalid ? 'true' : undefined"
    :data-disabled="disabled ? 'true' : undefined"
    :aria-invalid="invalid ? 'true' : undefined"
    @input="handleInput"
    @keydown="handleKeyDown"
  />
</template>
