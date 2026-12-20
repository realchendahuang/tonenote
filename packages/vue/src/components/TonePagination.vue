<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    page: number;
    totalPages: number;
    ariaLabel?: string;
    prevLabel?: string;
    nextLabel?: string;
  }>(),
  {
    ariaLabel: "Pagination",
    prevLabel: "Previous",
    nextLabel: "Next",
  }
);

const emit = defineEmits<{
  "update:page": [page: number];
}>();

const tokens = computed<Array<number | "ellipsis-start" | "ellipsis-end">>(() => {
  const total = Math.max(1, Math.floor(props.totalPages));
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const current = Math.min(Math.max(1, props.page), total);
  const out: Array<number | "ellipsis-start" | "ellipsis-end"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push("ellipsis-start");
  for (let p = start; p <= end; p++) out.push(p);
  if (end < total - 1) out.push("ellipsis-end");
  out.push(total);
  return out;
});

function goTo(target: number) {
  const clamped = Math.min(Math.max(1, target), Math.max(1, props.totalPages));
  if (clamped !== props.page) {
    emit("update:page", clamped);
  }
}
</script>

<template>
  <nav class="tone-pagination" :aria-label="ariaLabel">
    <button
      type="button"
      class="tone-pagination-item tone-pagination-nav tone-focus tone-touch-target"
      :disabled="page <= 1"
      :aria-label="prevLabel"
      @click="goTo(page - 1)"
    >
      <svg
        class="tone-rtl-flip"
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
        <path d="m15 18-6-6 6-6" />
      </svg>
    </button>
    <template v-for="tok in tokens" :key="String(tok)">
      <span
        v-if="tok === 'ellipsis-start' || tok === 'ellipsis-end'"
        class="tone-pagination-ellipsis"
        aria-hidden="true"
      >
        …
      </span>
      <button
        v-else
        type="button"
        class="tone-pagination-item tone-focus tone-touch-target"
        :aria-current="tok === page ? 'page' : undefined"
        :data-state="tok === page ? 'active' : 'inactive'"
        @click="goTo(tok)"
      >
        {{ tok }}
      </button>
    </template>
    <button
      type="button"
      class="tone-pagination-item tone-pagination-nav tone-focus tone-touch-target"
      :disabled="page >= totalPages"
      :aria-label="nextLabel"
      @click="goTo(page + 1)"
    >
      <svg
        class="tone-rtl-flip"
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
        <path d="m9 18 6-6-6-6" />
      </svg>
    </button>
  </nav>
</template>
