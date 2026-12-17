<script setup lang="ts">
import { toneExit, type ToneExitHandle } from "@tonenote/core/web";
import {
  computed,
  nextTick,
  onMounted,
  onUnmounted,
  ref,
  useId,
  watch,
  type CSSProperties,
} from "vue";
import {
  registerOverlayLayer,
  unregisterOverlayLayer,
  type VueOverlayLayer,
} from "../composables/useToneOverlayStack.ts";

const FOCUSABLE_CHILD_SEL = 'button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';

const props = withDefaults(
  defineProps<{
    side?: "top" | "right" | "bottom" | "left";
    triggerLabel?: string;
  }>(),
  {
    side: "bottom",
    triggerLabel: "Toggle popover",
  }
);

const open = ref(false);
const rendered = ref(false);
const visualState = ref<"open" | "closed">("closed");
const rootRef = ref<HTMLElement | null>(null);
const triggerWrapRef = ref<HTMLElement | null>(null);
const contentRef = ref<HTMLElement | null>(null);
const hasFocusableChild = ref(true);
const contentId = useId();
let exitHandle: ToneExitHandle | null = null;

const positionStyle = computed<CSSProperties>(() => {
  switch (props.side) {
    case "top":
      return {
        position: "absolute",
        bottom: "calc(100% + 6px)",
        left: "0",
        zIndex: "var(--tone-z-popover, 60)",
      };
    case "left":
      return {
        position: "absolute",
        right: "calc(100% + 6px)",
        top: "0",
        zIndex: "var(--tone-z-popover, 60)",
      };
    case "right":
      return {
        position: "absolute",
        left: "calc(100% + 6px)",
        top: "0",
        zIndex: "var(--tone-z-popover, 60)",
      };
    case "bottom":
    default:
      return {
        position: "absolute",
        top: "calc(100% + 6px)",
        left: "0",
        zIndex: "var(--tone-z-popover, 60)",
      };
  }
});

function focusTrigger() {
  const child = triggerWrapRef.value?.querySelector<HTMLElement>(FOCUSABLE_CHILD_SEL);
  (child ?? triggerWrapRef.value)?.focus();
}

function closePopover(restoreFocus = false) {
  if (!open.value) return;
  open.value = false;
  if (restoreFocus) {
    focusTrigger();
  }
}

let toggledBySlot = false;

function syncTriggerAria() {
  const child = triggerWrapRef.value?.querySelector<HTMLElement>(FOCUSABLE_CHILD_SEL);
  hasFocusableChild.value = Boolean(child);
  if (child) {
    child.setAttribute("aria-expanded", open.value ? "true" : "false");
    child.setAttribute("aria-controls", contentId);
  }
}

function toggle() {
  toggledBySlot = true;
  open.value = !open.value;
  queueMicrotask(() => {
    toggledBySlot = false;
  });
}

function handleWrapClick() {
  if (toggledBySlot) {
    toggledBySlot = false;
    return;
  }
  open.value = !open.value;
}

function handleTriggerKeyDown(e: KeyboardEvent) {
  if (hasFocusableChild.value) return;
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggle();
  }
}

function handleOutside(e: Event) {
  if (open.value && rootRef.value && !rootRef.value.contains(e.target as Node)) {
    closePopover(false);
  }
}

const overlayLayer: VueOverlayLayer = {
  close: () => closePopover(true),
  trapFocus: false,
};

watch(open, (next) => {
  syncTriggerAria();
  exitHandle?.cancel();
  exitHandle = null;
  if (next) {
    rendered.value = true;
    visualState.value = "open";
    if (typeof document !== "undefined") {
      registerOverlayLayer(document, overlayLayer);
    }
  } else {
    if (typeof document !== "undefined") {
      unregisterOverlayLayer(document, overlayLayer);
    }
    if (!rendered.value) return;
    visualState.value = "closed";
    void nextTick(() => {
      if (open.value) return;
      const el = contentRef.value;
      if (!el) {
        rendered.value = false;
        return;
      }
      const handle = toneExit(el, {
        cssDriven: true,
        onComplete: () => {
          exitHandle = null;
          if (!open.value) rendered.value = false;
        },
      });
      if (!handle.sync) exitHandle = handle;
    });
  }
});

onMounted(() => {
  syncTriggerAria();
  if (typeof document !== "undefined") {
    document.addEventListener("click", handleOutside);
  }
});

onUnmounted(() => {
  exitHandle?.cancel();
  exitHandle = null;
  if (typeof document !== "undefined") {
    document.removeEventListener("click", handleOutside);
    unregisterOverlayLayer(document, overlayLayer);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block">
    <span
      ref="triggerWrapRef"
      :role="hasFocusableChild ? undefined : 'button'"
      :tabindex="hasFocusableChild ? undefined : 0"
      :aria-expanded="hasFocusableChild ? undefined : open ? 'true' : 'false'"
      :aria-controls="hasFocusableChild ? undefined : contentId"
      style="display: inline-flex"
      @click="handleWrapClick"
      @keydown="handleTriggerKeyDown"
    >
      <slot
        name="trigger"
        :open="open"
        :toggle="toggle"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="contentId"
      >
        <button
          type="button"
          class="tone-btn"
          data-variant="secondary"
          :aria-expanded="open ? 'true' : 'false'"
          :aria-controls="contentId"
          @click="toggle"
        >
          {{ triggerLabel }}
        </button>
      </slot>
    </span>
    <div v-if="rendered" :style="positionStyle">
      <div
        :id="contentId"
        ref="contentRef"
        class="tone-popover-content tone-popup-motion"
        :data-state="visualState"
        :data-side="side"
        data-tone-glass="floating"
      >
        <slot :close="() => closePopover(true)" />
      </div>
    </div>
  </div>
</template>
