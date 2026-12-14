<script setup lang="ts">
withDefaults(
  defineProps<{
    forId?: string;
    disabled?: boolean;
  }>(),
  {
    disabled: false,
  }
);
</script>

<template>
  <label :for="forId" class="tone-label" :data-disabled="disabled ? 'true' : undefined">
    <slot />
  </label>
</template>
