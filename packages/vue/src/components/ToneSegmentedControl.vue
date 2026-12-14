<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { ref } from "vue";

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

const buttonRefs = ref<HTMLButtonElement[]>([]);

function select(value: string, focusIdx?: number) {
  emit("update:modelValue", value);
  triggerToneSound("tick");
  if (focusIdx !== undefined) {
    buttonRefs.value[focusIdx]?.focus();
  }
}

function handleKeyDown(e: KeyboardEvent, idx: number) {
  const enabled = props.options.map((opt, i) => (opt.disabled ? -1 : i)).filter((i) => i >= 0);
  if (enabled.length === 0) return;

  const pos = enabled.indexOf(idx);
  let nextIdx = -1;
  if (e.key === "ArrowRight") nextIdx = enabled[(pos + 1) % enabled.length]!;
  else if (e.key === "ArrowLeft") nextIdx = enabled[(pos - 1 + enabled.length) % enabled.length]!;
  else if (e.key === "Home") nextIdx = enabled[0]!;
  else if (e.key === "End") nextIdx = enabled[enabled.length - 1]!;

  if (nextIdx >= 0) {
    e.preventDefault();
    select(props.options[nextIdx]!.value, nextIdx);
  }
}
</script>

<template>
  <div class="tone-segmented" role="radiogroup" :aria-label="ariaLabel">
    <button
      v-for="(opt, idx) in options"
      :key="opt.value"
      ref="buttonRefs"
      type="button"
      role="radio"
      class="tone-segmented-item tone-focus"
      :disabled="opt.disabled"
      :aria-checked="modelValue === opt.value ? 'true' : 'false'"
      :data-state="modelValue === opt.value ? 'active' : 'inactive'"
      :tabindex="modelValue === opt.value ? 0 : -1"
      @click="select(opt.value)"
      @keydown="handleKeyDown($event, idx)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>
