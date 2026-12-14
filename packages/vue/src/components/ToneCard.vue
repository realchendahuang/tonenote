<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "default" | "subtle" | "soft" | "outline" | "glass";
    radius?: "md" | "lg" | "xl" | "2xl";
    elevated?: boolean;
    interactive?: boolean;
  }>(),
  {
    variant: "default",
    radius: "lg",
    elevated: false,
    interactive: false,
  }
);
</script>

<template>
  <div
    class="tone-card"
    :data-variant="variant"
    :data-radius="radius"
    :data-elevated="elevated ? 'true' : undefined"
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
