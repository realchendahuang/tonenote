<script setup lang="ts">
withDefaults(
  defineProps<{
    attached?: boolean;
    orientation?: "horizontal" | "vertical";
    ariaLabel?: string;
  }>(),
  {
    attached: false,
    orientation: "horizontal",
    ariaLabel: undefined,
  }
);
</script>

<template>
  <div
    role="group"
    class="tone-btn-group"
    :aria-label="ariaLabel"
    :data-attached="attached ? 'true' : undefined"
    :data-orientation="orientation"
  >
    <slot />
  </div>
</template>
