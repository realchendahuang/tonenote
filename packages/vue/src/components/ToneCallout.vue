<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: "neutral" | "info" | "success" | "warning" | "danger" | "destructive" | "ai";
    title?: string;
  }>(),
  {
    variant: "neutral",
  }
);
</script>

<template>
  <aside class="tone-callout" role="note" :data-variant="variant">
    <div style="flex: 1; min-width: 0">
      <p v-if="title" class="tone-callout-title">{{ title }}</p>
      <div class="tone-callout-body">
        <slot />
      </div>
    </div>
  </aside>
</template>
