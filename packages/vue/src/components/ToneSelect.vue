<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { computed, onMounted, onUnmounted, ref, useId, watch } from "vue";
import {
  registerOverlayLayer,
  unregisterOverlayLayer,
  type VueOverlayLayer,
} from "../composables/useToneOverlayStack.ts";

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
    size?: "sm" | "md" | "lg";
    surface?: "default" | "soft" | "ghost" | "underline";
    disabled?: boolean;
    invalid?: boolean;
    id?: string;
    ariaLabel?: string;
  }>(),
  {
    placeholder: "Select…",
    size: "md",
    surface: "default",
    disabled: false,
    invalid: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const open = ref(false);
const highlightedIndex = ref(-1);
const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const listboxId = useId();

const selectedOption = computed(() => props.options.find((opt) => opt.value === props.modelValue));

function optionDomId(idx: number): string {
  return `${listboxId}-opt-${idx}`;
}

const activeDescendantId = computed(() => {
  if (!open.value) return undefined;
  const idx = highlightedIndex.value;
  if (idx < 0 || idx >= props.options.length) return undefined;
  if (props.options[idx]?.disabled) return undefined;
  return optionDomId(idx);
});

function findFirstEnabledIndex(): number {
  return props.options.findIndex((o) => !o.disabled);
}

function findLastEnabledIndex(): number {
  for (let i = props.options.length - 1; i >= 0; i -= 1) {
    if (!props.options[i]?.disabled) return i;
  }
  return -1;
}

function findNextEnabledIndex(start: number, step: 1 | -1): number {
  const len = props.options.length;
  if (len === 0) return -1;
  const base = start >= 0 && start < len ? start : step === 1 ? -1 : len;
  for (let offset = 1; offset <= len; offset += 1) {
    const candidate = (((base + step * offset) % len) + len) % len;
    if (!props.options[candidate]?.disabled) {
      return candidate;
    }
  }
  return -1;
}

function closeSelect(restoreFocus = false) {
  if (!open.value) return;
  open.value = false;
  if (restoreFocus) {
    triggerRef.value?.focus();
  }
}

const overlayLayer: VueOverlayLayer = {
  close: () => closeSelect(true),
  trapFocus: false,
};

function openSelect(preferredIdx?: number) {
  if (props.disabled) return;
  open.value = true;
  if (
    preferredIdx !== undefined &&
    preferredIdx >= 0 &&
    preferredIdx < props.options.length &&
    !props.options[preferredIdx]?.disabled
  ) {
    highlightedIndex.value = preferredIdx;
    return;
  }
  const currentIdx = props.options.findIndex((o) => o.value === props.modelValue && !o.disabled);
  highlightedIndex.value = currentIdx >= 0 ? currentIdx : findFirstEnabledIndex();
}

function toggleSelect() {
  if (props.disabled) return;
  if (open.value) {
    closeSelect(false);
  } else {
    openSelect();
  }
}

function selectOption(opt: ToneSelectOption) {
  if (opt.disabled) return;
  emit("update:modelValue", opt.value);
  closeSelect(true);
  triggerToneSound("tick");
}

function handleKeyDown(e: KeyboardEvent) {
  if (props.disabled || e.isComposing || e.keyCode === 229) return;
  if (
    !open.value &&
    (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")
  ) {
    e.preventDefault();
    openSelect(e.key === "ArrowUp" ? findLastEnabledIndex() : undefined);
    return;
  }
  if (!open.value) return;

  if (e.key === "Escape") {
    e.preventDefault();
    closeSelect(true);
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    highlightedIndex.value = findNextEnabledIndex(highlightedIndex.value, 1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    highlightedIndex.value = findNextEnabledIndex(highlightedIndex.value, -1);
  } else if (e.key === "Home") {
    e.preventDefault();
    highlightedIndex.value = findFirstEnabledIndex();
  } else if (e.key === "End") {
    e.preventDefault();
    highlightedIndex.value = findLastEnabledIndex();
  } else if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    const opt = highlightedIndex.value >= 0 ? props.options[highlightedIndex.value] : undefined;
    if (opt && !opt.disabled) selectOption(opt);
  } else if (e.key === "Tab") {
    closeSelect(false);
  }
}

function handleOutsideClick(e: Event) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    closeSelect(false);
  }
}

watch(open, (next) => {
  if (typeof document === "undefined") return;
  if (next) {
    registerOverlayLayer(document, overlayLayer);
  } else {
    unregisterOverlayLayer(document, overlayLayer);
  }
});

onMounted(() => {
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleOutsideClick);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("click", handleOutsideClick);
    unregisterOverlayLayer(document, overlayLayer);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block; width: 100%">
    <button
      :id="id"
      ref="triggerRef"
      type="button"
      role="combobox"
      class="tone-select-trigger"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="listboxId"
      :aria-activedescendant="activeDescendantId"
      :aria-invalid="invalid ? 'true' : undefined"
      :data-size="size"
      :data-surface="surface !== 'default' ? surface : undefined"
      :data-state="open ? 'open' : 'closed'"
      :data-invalid="invalid ? 'true' : undefined"
      :data-disabled="disabled ? 'true' : undefined"
      @click="toggleSelect"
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
      data-tone-glass="floating"
      style="
        position: absolute;
        top: calc(100% + 6px);
        inset-inline: 0;
        z-index: var(--tone-z-popover, 60);
      "
    >
      <div
        v-for="(opt, idx) in options"
        :id="optionDomId(idx)"
        :key="opt.value"
        role="option"
        class="tone-select-item"
        :aria-selected="opt.value === modelValue ? 'true' : 'false'"
        :aria-disabled="opt.disabled ? 'true' : undefined"
        :data-state="opt.value === modelValue ? 'checked' : 'unchecked'"
        :data-highlighted="idx === highlightedIndex && !opt.disabled ? 'true' : undefined"
        :data-disabled="opt.disabled ? 'true' : undefined"
        @mouseenter="!opt.disabled && (highlightedIndex = idx)"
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
          stroke-width="1.5"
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
