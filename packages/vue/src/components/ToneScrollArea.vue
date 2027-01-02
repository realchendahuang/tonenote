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
  <div
    tabindex="0"
    :class="[
      'tone-scroll-area',
      'tone-focus',
      'tone-focus-inset',
      hideScrollbar ? 'tone-no-scrollbar' : 'tone-scrollbar',
    ]"
  >
    <slot />
  </div>
</template>
