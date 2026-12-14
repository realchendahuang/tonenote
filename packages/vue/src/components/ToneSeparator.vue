<script setup lang="ts">
withDefaults(
  defineProps<{
    orientation?: "horizontal" | "vertical";
  }>(),
  {
    orientation: "horizontal",
  }
);
</script>

<template>
  <div
    role="separator"
    class="tone-separator"
    :aria-orientation="orientation"
    :data-orientation="orientation"
  />
</template>
