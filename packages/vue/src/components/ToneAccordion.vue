<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { computed, ref, useId } from "vue";

export interface ToneAccordionItem {
  value: string;
  title: string;
  content?: string;
  disabled?: boolean;
}

const props = withDefaults(
  defineProps<{
    items: readonly ToneAccordionItem[];
    modelValue?: string[];
    defaultValue?: string[];
    multiple?: boolean;
  }>(),
  {
    modelValue: undefined,
    defaultValue: () => [],
    multiple: false,
  }
);

const emit = defineEmits<{
  "update:modelValue": [value: string[]];
}>();

const internalValues = ref<string[]>([...props.defaultValue]);
const triggerRefs = ref<Array<HTMLButtonElement | null>>([]);
const baseId = useId();

const openValues = computed(() =>
  props.modelValue !== undefined ? props.modelValue : internalValues.value
);

function setValues(next: string[]) {
  if (props.modelValue === undefined) {
    internalValues.value = next;
  }
  emit("update:modelValue", next);
}

function isOpen(val: string) {
  return openValues.value.includes(val);
}

function toggle(item: ToneAccordionItem) {
  if (item.disabled) return;
  const val = item.value;
  if (isOpen(val)) {
    setValues(openValues.value.filter((v) => v !== val));
  } else {
    setValues(props.multiple ? [...openValues.value, val] : [val]);
  }
  triggerToneSound("tick");
}

function handleKeyDown(e: KeyboardEvent, idx: number) {
  if (e.isComposing || e.keyCode === 229) return;
  const enabled = props.items.map((item, i) => (item.disabled ? -1 : i)).filter((i) => i >= 0);
  if (enabled.length === 0) return;
  const pos = Math.max(0, enabled.indexOf(idx));
  let targetIdx = -1;
  if (e.key === "ArrowDown") targetIdx = enabled[(pos + 1) % enabled.length]!;
  else if (e.key === "ArrowUp") targetIdx = enabled[(pos - 1 + enabled.length) % enabled.length]!;
  else if (e.key === "Home") targetIdx = enabled[0]!;
  else if (e.key === "End") targetIdx = enabled[enabled.length - 1]!;
  if (targetIdx >= 0) {
    e.preventDefault();
    triggerRefs.value[targetIdx]?.focus();
  }
}
</script>

<template>
  <div class="tone-accordion">
    <div
      v-for="(item, idx) in items"
      :key="item.value"
      class="tone-accordion-item"
      :data-state="isOpen(item.value) ? 'open' : 'closed'"
    >
      <button
        :ref="
          (el) => {
            triggerRefs[idx] = el as HTMLButtonElement | null;
          }
        "
        type="button"
        class="tone-accordion-trigger"
        :disabled="item.disabled"
        :aria-expanded="isOpen(item.value) ? 'true' : 'false'"
        :aria-controls="`${baseId}-acc-${item.value}`"
        :data-state="isOpen(item.value) ? 'open' : 'closed'"
        @click="toggle(item)"
        @keydown="handleKeyDown($event, idx)"
      >
        <span>{{ item.title }}</span>
        <span class="tone-accordion-chevron" aria-hidden="true">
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
        :id="`${baseId}-acc-${item.value}`"
        class="tone-collapse"
        :data-open="isOpen(item.value) ? 'true' : 'false'"
        :data-state="isOpen(item.value) ? 'open' : 'closed'"
      >
        <div class="tone-collapse-inner">
          <div class="tone-accordion-panel">
            <slot :name="item.value" :item="item">
              {{ item.content }}
            </slot>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
