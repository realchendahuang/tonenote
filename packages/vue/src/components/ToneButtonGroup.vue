<script setup lang="ts">
withDefaults(
  defineProps<{
    attached?: boolean;
    orientation?: "horizontal" | "vertical";
  }>(),
  {
    attached: false,
    orientation: "horizontal",
  }
);
</script>

<template>
  <div
    role="group"
    class="tone-btn-group"
    :data-attached="attached ? 'true' : undefined"
    :data-orientation="orientation"
  >
    <slot />
  </div>
</template>
