<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { ref, useId } from "vue";

export interface ToneAccordionItem {
  value: string;
  title: string;
  content?: string;
}

const props = withDefaults(
  defineProps<{
    items: readonly ToneAccordionItem[];
    defaultValue?: string[];
    multiple?: boolean;
  }>(),
  {
    defaultValue: () => [],
    multiple: false,
  }
);

const openValues = ref<string[]>([...props.defaultValue]);
const baseId = useId();

function isOpen(val: string) {
  return openValues.value.includes(val);
}

function toggle(val: string) {
  if (isOpen(val)) {
    openValues.value = openValues.value.filter((v) => v !== val);
  } else {
    openValues.value = props.multiple ? [...openValues.value, val] : [val];
  }
  triggerToneSound("tick");
}
</script>

<template>
  <div class="tone-accordion">
    <div
      v-for="item in items"
      :key="item.value"
      class="tone-accordion-item"
      :data-state="isOpen(item.value) ? 'open' : 'closed'"
    >
      <button
        type="button"
        class="tone-accordion-trigger"
        :aria-expanded="isOpen(item.value) ? 'true' : 'false'"
        :aria-controls="`${baseId}-acc-${item.value}`"
        :data-state="isOpen(item.value) ? 'open' : 'closed'"
        @click="toggle(item.value)"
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
