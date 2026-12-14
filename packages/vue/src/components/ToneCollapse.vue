<script setup lang="ts">
withDefaults(
  defineProps<{
    open?: boolean;
  }>(),
  {
    open: false,
  }
);
</script>

<template>
  <div
    class="tone-collapse"
    :data-open="open ? 'true' : 'false'"
    :data-state="open ? 'open' : 'closed'"
    :aria-hidden="!open ? 'true' : undefined"
    :inert="!open ? true : undefined"
  >
    <div class="tone-collapse-inner">
      <slot />
    </div>
  </div>
</template>
