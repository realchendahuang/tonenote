<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?:
      | "neutral"
      | "primary"
      | "accent"
      | "success"
      | "warning"
      | "danger"
      | "destructive"
      | "info"
      | "ai"
      | "outline";
    size?: "sm" | "md";
    dot?: boolean;
  }>(),
  {
    variant: "neutral",
    size: "sm",
    dot: false,
  }
);
</script>

<template>
  <span class="tone-badge" :data-variant="variant" :data-size="size">
    <span v-if="dot" class="tone-badge-dot" aria-hidden="true" />
    <slot />
  </span>
</template>
