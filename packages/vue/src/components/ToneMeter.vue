<script setup lang="ts">
import { computed } from "vue";

export type ToneMeterTone =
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
    min?: number;
    max?: number;
    tone?: ToneMeterTone;
    size?: "md" | "lg";
    label?: string;
  }>(),
  {
    value: 0,
    min: 0,
    max: 100,
    tone: "neutral",
    size: "md",
  }
);

const pct = computed(() => {
  const span = props.max - props.min;
  if (span <= 0) return 0;
  return Math.max(0, Math.min(100, ((props.value - props.min) / span) * 100));
});
</script>

<template>
  <div
    class="tone-meter"
    role="meter"
    :aria-valuenow="value"
    :aria-valuemin="min"
    :aria-valuemax="max"
    :aria-label="label"
    :data-tone="tone"
    :data-size="size"
  >
    <div class="tone-meter-bar" :style="{ width: `${pct}%` }" />
  </div>
</template>
