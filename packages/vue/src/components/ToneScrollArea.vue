<script setup lang="ts">
withDefaults(
  defineProps<{
    hideScrollbar?: boolean;
  }>(),
  {
    hideScrollbar: false,
  }
);
</script>

<template>
  <div :class="['tone-scroll-area', hideScrollbar ? 'tone-no-scrollbar' : 'tone-scrollbar']">
    <slot />
  </div>
</template>
