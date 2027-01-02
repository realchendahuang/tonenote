<script setup lang="ts">
withDefaults(
  defineProps<{
    orientation?: "horizontal" | "vertical";
    variant?: "solid" | "dashed" | "fade";
  }>(),
  {
    orientation: "horizontal",
    variant: "solid",
  }
);
</script>

<template>
  <div
    role="separator"
    class="tone-separator"
    :aria-orientation="orientation"
    :data-orientation="orientation"
    :data-variant="variant !== 'solid' ? variant : undefined"
  />
</template>
