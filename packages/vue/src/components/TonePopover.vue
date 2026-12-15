<script setup lang="ts">
import { toneExit, type ToneExitHandle } from "@tonenote/core/web";
import { computed, nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";

interface VueOverlayLayer {
  close: () => void;
  getContainer?: () => HTMLElement | null;
  trapFocus?: boolean;
}

interface ToneVueDocumentHost extends Document {
  [key: symbol]: unknown;
}

const OVERLAY_STACK_KEY = Symbol.for("tone.vue.overlayStack");
const OVERLAY_BOUND_KEY = Symbol.for("tone.vue.overlayBound");
const FOCUSABLE_CHILD_SEL = 'button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
const FOCUSABLE_SEL =
  'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,iframe,[tabindex]:not([tabindex="-1"]),[contenteditable=""],[contenteditable="true"]';

function getOverlayStack(doc: Document): VueOverlayLayer[] {
  const host = doc as ToneVueDocumentHost;
  let stack = host[OVERLAY_STACK_KEY] as VueOverlayLayer[] | undefined;
  if (!stack) {
    stack = [];
    host[OVERLAY_STACK_KEY] = stack;
  }
  return stack;
}

function registerOverlayLayer(doc: Document, layer: VueOverlayLayer): void {
  const stack = getOverlayStack(doc);
  const existing = stack.indexOf(layer);
  if (existing !== -1) stack.splice(existing, 1);
  stack.push(layer);
  const host = doc as ToneVueDocumentHost;
  if (!host[OVERLAY_BOUND_KEY]) {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const top = getOverlayStack(doc)[getOverlayStack(doc).length - 1];
      if (!top) return;
      if (e.key === "Escape") {
        e.preventDefault();
        top.close();
        return;
      }
      if (e.key === "Tab" && top.trapFocus && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const container = top.getContainer?.();
        if (!container || !container.isConnected) return;
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(FOCUSABLE_SEL)
        ).filter(
          (el) =>
            !el.hidden && el.getAttribute("aria-hidden") !== "true" && !el.hasAttribute("inert")
        );
        if (focusables.length === 0) {
          e.preventDefault();
          container.focus();
          return;
        }
        const active = doc.activeElement as HTMLElement | null;
        const idx = active ? focusables.indexOf(active) : -1;
        e.preventDefault();
        if (e.shiftKey) {
          (idx <= 0 ? focusables[focusables.length - 1] : focusables[idx - 1])?.focus();
        } else {
          (idx === -1 || idx >= focusables.length - 1
            ? focusables[0]
            : focusables[idx + 1]
          )?.focus();
        }
      }
    };
    doc.addEventListener("keydown", onKeyDown, true);
    host[OVERLAY_BOUND_KEY] = onKeyDown;
  }
}

function unregisterOverlayLayer(doc: Document, layer: VueOverlayLayer): void {
  const stack = getOverlayStack(doc);
  const idx = stack.indexOf(layer);
  if (idx !== -1) stack.splice(idx, 1);
  if (stack.length === 0) {
    const host = doc as ToneVueDocumentHost;
    const listener = host[OVERLAY_BOUND_KEY] as ((e: KeyboardEvent) => void) | undefined;
    if (listener) {
      doc.removeEventListener("keydown", listener, true);
      delete host[OVERLAY_BOUND_KEY];
    }
  }
}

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

const positionStyle = computed<Record<string, string>>(() => {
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

function toggle() {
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
      exitHandle = toneExit(el, {
        cssDriven: true,
        onComplete: () => {
          exitHandle = null;
          if (!open.value) rendered.value = false;
        },
      });
    });
  }
});

onMounted(() => {
  if (triggerWrapRef.value) {
    hasFocusableChild.value = Boolean(triggerWrapRef.value.querySelector(FOCUSABLE_CHILD_SEL));
  }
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
      :aria-expanded="open ? 'true' : 'false'"
      :aria-controls="contentId"
      style="display: inline-flex"
      @click="toggle"
      @keydown="handleTriggerKeyDown"
    >
      <slot name="trigger" :open="open" :toggle="toggle">
        <button type="button" class="tone-btn" data-variant="secondary">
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
