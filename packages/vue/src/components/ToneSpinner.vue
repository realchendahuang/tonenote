<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: "sm" | "md" | "lg";
    label?: string;
  }>(),
  {
    size: "md",
    label: "Loading",
  }
);
</script>

<template>
  <span class="tone-spinner" role="status" :data-size="size" :aria-label="label" />
</template>
