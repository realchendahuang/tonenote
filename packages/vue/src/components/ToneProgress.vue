<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    value?: number;
    max?: number;
    variant?: "default" | "accent" | "success" | "warning" | "danger";
    size?: "md" | "lg";
    label?: string;
  }>(),
  {
    value: 0,
    max: 100,
    variant: "default",
    size: "md",
  }
);

const pct = computed(() => {
  if (props.max <= 0) return 0;
  return Math.max(0, Math.min(100, (props.value / props.max) * 100));
});
</script>

<template>
  <div
    class="tone-progress"
    role="progressbar"
    :aria-valuenow="value"
    :aria-valuemin="0"
    :aria-valuemax="max"
    :aria-label="label"
    :data-variant="variant"
    :data-size="size"
  >
    <div class="tone-progress-bar" :style="{ width: `${pct}%` }" />
  </div>
</template>
