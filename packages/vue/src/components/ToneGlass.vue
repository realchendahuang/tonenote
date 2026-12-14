<script setup lang="ts">
withDefaults(
  defineProps<{
    tier?: "substrate" | "vessel" | "lens" | "floating";
  }>(),
  {
    tier: "floating",
  }
);
</script>

<template>
  <div :class="['tone-glass', `tone-glass-${tier}`]" :data-tone-glass="tier">
    <slot />
  </div>
</template>
