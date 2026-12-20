<script setup lang="ts">
export type ToneGlassTier = "bar" | "floating";

withDefaults(
  defineProps<{
    tier?: ToneGlassTier;
    media?: boolean;
  }>(),
  {
    tier: "floating",
    media: false,
  }
);
</script>

<template>
  <div
    :class="media ? 'tone-glass-media' : `tone-glass-${tier}`"
    :data-tone-glass="tier"
    :data-tone-glass-mode="media ? 'media' : undefined"
  >
    <slot />
  </div>
</template>
