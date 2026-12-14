<script setup lang="ts">
import { computed } from "vue";

export type ToneProgressTone =
  | "neutral"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "ai";

const props = withDefaults(
  defineProps<{
    value?: number;
    max?: number;
    tone?: ToneProgressTone;
    size?: "md" | "lg";
    label?: string;
  }>(),
  {
    value: 0,
    max: 100,
    tone: "neutral",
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
    :data-tone="tone"
    :data-size="size"
  >
    <div class="tone-progress-bar" :style="{ width: `${pct}%` }" />
  </div>
</template>
