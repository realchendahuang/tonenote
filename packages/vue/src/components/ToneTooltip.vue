<script setup lang="ts">
import { computed, ref, useId } from "vue";

const props = withDefaults(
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

const positionStyle = computed<Record<string, string>>(() => {
  // WCAG 1.4.13 Hoverable Content: keep tooltip interactive (`pointer-events: auto`)
  // and bridge the 6px gap via padding so pointers moving into tooltip content stay open.
  const base = {
    position: "absolute",
    zIndex: "var(--tone-z-tooltip, 80)",
    pointerEvents: "auto",
  };
  switch (props.side) {
    case "bottom":
      return {
        ...base,
        top: "100%",
        paddingTop: "6px",
        left: "50%",
        transform: "translateX(-50%)",
      };
    case "left":
      return {
        ...base,
        right: "100%",
        paddingRight: "6px",
        top: "50%",
        transform: "translateY(-50%)",
      };
    case "right":
      return {
        ...base,
        left: "100%",
        paddingLeft: "6px",
        top: "50%",
        transform: "translateY(-50%)",
      };
    case "top":
    default:
      return {
        ...base,
        bottom: "100%",
        paddingBottom: "6px",
        left: "50%",
        transform: "translateX(-50%)",
      };
  }
});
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
    <span v-if="open" :style="positionStyle">
      <span
        :id="tipId"
        role="tooltip"
        class="tone-tooltip-content tone-popup-motion"
        data-state="open"
        :data-side="side"
        data-tone-glass="floating"
        style="display: inline-block; white-space: nowrap"
      >
        {{ content }}
      </span>
    </span>
  </span>
</template>
