<script setup lang="ts">
import { computed, onUnmounted, ref, useId, watch } from "vue";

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
const rootRef = ref<HTMLElement | null>(null);
const tipId = useId();

function handleDocKeyDown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === "Escape" && open.value) {
    open.value = false;
  }
}

function handleDocClick(e: Event) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    open.value = false;
  }
}

function isCoarsePointer(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

function handleTriggerClick() {
  if (isCoarsePointer()) {
    open.value = !open.value;
  }
}

watch(open, (next) => {
  if (typeof document === "undefined") return;
  if (next) {
    document.addEventListener("keydown", handleDocKeyDown);
    document.addEventListener("click", handleDocClick);
  } else {
    document.removeEventListener("keydown", handleDocKeyDown);
    document.removeEventListener("click", handleDocClick);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("keydown", handleDocKeyDown);
    document.removeEventListener("click", handleDocClick);
  }
});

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
    ref="rootRef"
    style="position: relative; display: inline-flex"
    @mouseenter="open = true"
    @mouseleave="open = false"
    @focusin="open = true"
    @focusout="open = false"
    @click="handleTriggerClick"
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
        style="
          display: inline-block;
          max-width: min(18rem, calc(100vw - 2rem));
          white-space: normal;
          overflow-wrap: break-word;
        "
      >
        {{ content }}
      </span>
    </span>
  </span>
</template>
