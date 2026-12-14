<script setup lang="ts">
export type ToneCardVariant = "default" | "subtle";
export type ToneCardRadius = "md" | "lg";

withDefaults(
  defineProps<{
    variant?: ToneCardVariant;
    radius?: ToneCardRadius;
    interactive?: boolean;
  }>(),
  {
    variant: "default",
    radius: "lg",
    interactive: false,
  }
);
</script>

<template>
  <div
    :class="['tone-card', variant === 'subtle' ? 'tone-card-subtle' : undefined]"
    data-slot="card"
    :data-variant="variant"
    :data-radius="radius"
    :data-interactive="interactive ? 'true' : undefined"
    :tabindex="interactive ? 0 : undefined"
  >
    <div v-if="$slots.header" class="tone-card-header">
      <slot name="header" />
    </div>
    <div class="tone-card-body">
      <slot />
    </div>
    <div v-if="$slots.footer" class="tone-card-footer">
      <slot name="footer" />
    </div>
  </div>
</template>
