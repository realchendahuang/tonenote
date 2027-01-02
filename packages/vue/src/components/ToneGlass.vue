<script setup lang="ts">
export type ToneGlassTier = "bar" | "floating";
export type ToneGlassClarity = "clear" | "regular" | "frosted" | "tinted";
export type ToneGlassRadius = "none" | "md" | "lg" | "xl" | "pill";

withDefaults(
  defineProps<{
    tier?: ToneGlassTier;
    clarity?: ToneGlassClarity;
    rounded?: ToneGlassRadius;
    interactive?: boolean;
    /** @deprecated Kept for backward compatibility; ToneGlass now always uses unified `.tone-glass-bar` / `.tone-glass-floating`. */
    media?: boolean;
  }>(),
  {
    tier: "floating",
    clarity: "regular",
    rounded: "lg",
    interactive: false,
    media: false,
  }
);
</script>

<template>
  <div
    :class="[`tone-glass-${tier}`, interactive ? 'tone-glass-interactive' : undefined]"
    data-tone-glass-surface="true"
    :data-tone-glass="tier"
    :data-tone-glass-clarity="clarity && clarity !== 'regular' ? clarity : undefined"
    :data-tone-glass-radius="rounded"
    :data-tone-glass-mode="media ? 'media' : undefined"
  >
    <slot />
  </div>
</template>
