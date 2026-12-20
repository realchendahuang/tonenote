<script setup lang="ts">
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: "default" | "text" | "circle" | "pill";
    rounded?: "sm" | "md" | "lg" | "full";
    lines?: number;
    width?: string;
    height?: string;
  }>(),
  {
    variant: "default",
    rounded: "md",
    lines: 3,
    width: "100%",
  }
);

const RADIUS_MAP = {
  sm: "var(--tone-radius-sm)",
  md: "var(--tone-radius-md)",
  lg: "var(--tone-radius-lg)",
  full: "var(--tone-radius-pill)",
} as const;

const resolvedVariant = computed(() =>
  props.variant === "default" && props.rounded === "full" ? "pill" : props.variant
);

const lineCount = computed(() => {
  const safe = Number.isFinite(props.lines) ? props.lines : 3;
  return Math.max(1, Math.min(8, Math.round(safe)));
});

const singleStyle = computed<Record<string, string>>(() => {
  const style: Record<string, string> = {
    width: props.width,
    height: props.height ?? "1rem",
  };
  if (resolvedVariant.value === "pill") {
    style.borderRadius = RADIUS_MAP.full;
  } else if (resolvedVariant.value === "default") {
    style.borderRadius = RADIUS_MAP[props.rounded];
  }
  return style;
});

function lineStyle(index: number): Record<string, string> {
  return {
    "--tone-skel-delay": `${Math.min(index, 5) * 90}ms`,
    width: index === lineCount.value - 1 && lineCount.value > 1 ? "75%" : "100%",
    height: props.height ?? "0.875rem",
    borderRadius: RADIUS_MAP[props.rounded],
  };
}
</script>

<template>
  <div
    v-if="variant === 'text'"
    data-slot="skeleton"
    data-variant="text"
    aria-hidden="true"
    :style="{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width }"
  >
    <span
      v-for="idx in lineCount"
      :key="idx"
      class="tone-skeleton"
      :data-variant="rounded === 'full' ? 'pill' : undefined"
      :style="lineStyle(idx - 1)"
    />
  </div>
  <span
    v-else
    class="tone-skeleton"
    data-slot="skeleton"
    :data-variant="resolvedVariant"
    aria-hidden="true"
    :style="singleStyle"
  />
</template>
