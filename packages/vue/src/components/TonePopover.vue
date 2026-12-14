<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId } from "vue";

withDefaults(
  defineProps<{
    side?: "top" | "right" | "bottom" | "left";
    glass?: boolean;
  }>(),
  {
    side: "bottom",
    glass: true,
  }
);

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);
const contentId = useId();

function handleOutside(e: Event) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false;
  }
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === "Escape" && open.value) {
    open.value = false;
  }
}

onMounted(() => {
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("click", handleOutside);
    document.removeEventListener("keydown", handleKeyDown);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block">
    <div :aria-expanded="open ? 'true' : 'false'" :aria-controls="contentId" @click="open = !open">
      <slot name="trigger" :open="open" />
    </div>
    <div
      v-if="open"
      :id="contentId"
      class="tone-popover-content tone-popup-motion"
      data-state="open"
      :data-side="side"
      :data-tone-glass="glass ? 'floating' : undefined"
      style="position: absolute; top: calc(100% + 6px); left: 0"
    >
      <slot :close="() => (open = false)" />
    </div>
  </div>
</template>
