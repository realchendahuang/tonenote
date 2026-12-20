<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "default" | "circle" | "pill";
    width?: string;
    height?: string;
  }>(),
  {
    variant: "default",
    width: "100%",
    height: "1rem",
  }
);
</script>

<template>
  <span
    class="tone-skeleton"
    :data-variant="variant"
    aria-hidden="true"
    :style="{ width, height }"
  />
</template>
