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

const pages = computed(() => {
  const total = Math.max(1, Math.floor(props.totalPages));
  return Array.from({ length: total }, (_, i) => i + 1);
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
      class="tone-pagination-item tone-focus"
      :disabled="page <= 1"
      :aria-label="prevLabel"
      @click="goTo(page - 1)"
    >
      ←
    </button>
    <button
      v-for="n in pages"
      :key="n"
      type="button"
      class="tone-pagination-item tone-focus"
      :aria-current="n === page ? 'page' : undefined"
      :data-state="n === page ? 'active' : 'inactive'"
      @click="goTo(n)"
    >
      {{ n }}
    </button>
    <button
      type="button"
      class="tone-pagination-item tone-focus"
      :disabled="page >= totalPages"
      :aria-label="nextLabel"
      @click="goTo(page + 1)"
    >
      →
    </button>
  </nav>
</template>
