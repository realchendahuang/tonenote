<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "default" | "subtle" | "solid" | "plain";
    size?: "xs" | "sm" | "md";
  }>(),
  {
    variant: "default",
    size: "sm",
  }
);
</script>

<template>
  <kbd
    class="tone-kbd"
    :data-variant="variant !== 'default' ? variant : undefined"
    :data-size="size !== 'sm' ? size : undefined"
  >
    <slot />
  </kbd>
</template>
