<script setup lang="ts">
import { ref, useId } from "vue";

withDefaults(
  defineProps<{
    content: string;
    side?: "top" | "right" | "bottom" | "left";
  }>(),
  {
    side: "top",
  }
);

const open = ref(false);
const tipId = useId();
</script>

<template>
  <span
    style="position: relative; display: inline-flex"
    @mouseenter="open = true"
    @mouseleave="open = false"
    @focusin="open = true"
    @focusout="open = false"
    @keydown.escape="open = false"
  >
    <span :aria-describedby="open ? tipId : undefined">
      <slot />
    </span>
    <span
      v-if="open"
      :id="tipId"
      role="tooltip"
      class="tone-tooltip-content tone-popup-motion"
      data-state="open"
      :data-side="side"
      style="position: absolute; bottom: calc(100% + 6px); left: 50%; transform: translateX(-50%)"
    >
      {{ content }}
    </span>
  </span>
</template>
