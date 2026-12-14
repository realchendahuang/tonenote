<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { computed, onMounted, onUnmounted, ref, useId } from "vue";

export interface ToneSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    modelValue?: string;
    options: readonly ToneSelectOption[];
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    placeholder: "Select…",
    disabled: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const open = ref(false);
const highlightedIndex = ref(0);
const rootRef = ref<HTMLElement | null>(null);
const listboxId = useId();

const selectedOption = computed(() => props.options.find((opt) => opt.value === props.modelValue));

function selectOption(opt: ToneSelectOption) {
  if (opt.disabled) return;
  emit("update:modelValue", opt.value);
  open.value = false;
  triggerToneSound("tick");
}

function handleKeyDown(e: KeyboardEvent) {
  if (props.disabled) return;
  if (!open.value && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    open.value = true;
    const currentIdx = props.options.findIndex((o) => o.value === props.modelValue);
    highlightedIndex.value = currentIdx >= 0 ? currentIdx : 0;
    return;
  }
  if (!open.value) return;

  if (e.key === "Escape") {
    e.preventDefault();
    open.value = false;
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    highlightedIndex.value = (highlightedIndex.value + 1) % props.options.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    highlightedIndex.value =
      (highlightedIndex.value - 1 + props.options.length) % props.options.length;
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    const opt = props.options[highlightedIndex.value];
    if (opt) selectOption(opt);
  }
}

function handleOutsideClick(e: Event) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false;
  }
}

onMounted(() => {
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleOutsideClick);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("click", handleOutsideClick);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block; width: 100%">
    <button
      type="button"
      role="combobox"
      class="tone-select-trigger"
      :disabled="disabled"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="listboxId"
      :data-state="open ? 'open' : 'closed'"
      :data-disabled="disabled ? 'true' : undefined"
      @click="open = !open"
      @keydown="handleKeyDown"
    >
      <span>{{ selectedOption?.label ?? placeholder }}</span>
      <span class="tone-select-chevron" aria-hidden="true">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </span>
    </button>

    <div
      v-if="open"
      :id="listboxId"
      role="listbox"
      class="tone-select-content tone-popup-motion"
      data-state="open"
      style="position: absolute; top: calc(100% + 6px); left: 0; right: 0"
    >
      <div
        v-for="(opt, idx) in options"
        :key="opt.value"
        role="option"
        class="tone-select-item"
        :aria-selected="opt.value === modelValue ? 'true' : 'false'"
        :data-state="opt.value === modelValue ? 'checked' : 'unchecked'"
        :data-highlighted="idx === highlightedIndex ? 'true' : undefined"
        :data-disabled="opt.disabled ? 'true' : undefined"
        @mouseenter="highlightedIndex = idx"
        @click="selectOption(opt)"
      >
        <span>{{ opt.label }}</span>
        <svg
          v-if="opt.value === modelValue"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </div>
    </div>
  </div>
</template>
