<script setup lang="ts">
export type ToneGlassTier = "bar" | "floating";

withDefaults(
  defineProps<{
    tier?: ToneGlassTier;
  }>(),
  {
    tier: "floating",
  }
);
</script>

<template>
  <div :class="`tone-glass-${tier}`" :data-tone-glass="tier">
    <slot />
  </div>
</template>
