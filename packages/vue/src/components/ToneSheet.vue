<script setup lang="ts">
import { toneExit, type ToneExitHandle } from "@tonenote/core/web";
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";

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
const SCROLL_LOCK_KEY = Symbol.for("tone.vue.scrollLock");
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

function getFocusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SEL)).filter(
    (el) => !el.hidden && el.getAttribute("aria-hidden") !== "true" && !el.hasAttribute("inert")
  );
}

function ensureOverlayKeyListener(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  if (host[OVERLAY_BOUND_KEY]) return;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.isComposing || e.keyCode === 229) return;
    const stack = getOverlayStack(doc);
    const top = stack[stack.length - 1];
    if (!top) return;
    if (e.key === "Escape") {
      e.preventDefault();
      top.close();
      return;
    }
    if (e.key === "Tab" && top.trapFocus && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const container = top.getContainer?.();
      if (!container || !container.isConnected) return;
      const focusables = getFocusables(container);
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
        (idx === -1 || idx >= focusables.length - 1 ? focusables[0] : focusables[idx + 1])?.focus();
      }
    }
  };
  doc.addEventListener("keydown", onKeyDown, true);
  host[OVERLAY_BOUND_KEY] = onKeyDown;
}

function releaseOverlayKeyListenerIfEmpty(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const stack = getOverlayStack(doc);
  if (stack.length > 0) return;
  const listener = host[OVERLAY_BOUND_KEY] as ((e: KeyboardEvent) => void) | undefined;
  if (listener) {
    doc.removeEventListener("keydown", listener, true);
    delete host[OVERLAY_BOUND_KEY];
  }
}

function lockBodyScroll(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const state = (host[SCROLL_LOCK_KEY] as { count: number; prevOverflow: string } | undefined) ?? {
    count: 0,
    prevOverflow: "",
  };
  if (state.count === 0 && doc.body) {
    state.prevOverflow = doc.body.style.overflow;
    doc.body.style.overflow = "hidden";
  }
  state.count += 1;
  host[SCROLL_LOCK_KEY] = state;
}

function unlockBodyScroll(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const state = host[SCROLL_LOCK_KEY] as { count: number; prevOverflow: string } | undefined;
  if (!state || state.count <= 0) return;
  state.count -= 1;
  if (state.count === 0) {
    if (doc.body) {
      doc.body.style.overflow = state.prevOverflow;
    }
    delete host[SCROLL_LOCK_KEY];
  }
}

const props = withDefaults(
  defineProps<{
    open?: boolean;
    side?: "right" | "left";
    title?: string;
    closeOnBackdrop?: boolean;
    closeLabel?: string;
  }>(),
  {
    open: false,
    side: "right",
    closeOnBackdrop: true,
    closeLabel: "Close",
  }
);

const emit = defineEmits<{
  "update:open": [value: boolean];
}>();

const titleId = useId();
const contentRef = ref<HTMLElement | null>(null);
const rendered = ref(props.open);
const visualState = ref<"open" | "closed">(props.open ? "open" : "closed");
let exitHandle: ToneExitHandle | null = null;
let previousActiveEl: HTMLElement | null = null;
let layerActive = false;

function close() {
  emit("update:open", false);
}

const layer: VueOverlayLayer = {
  close,
  getContainer: () => contentRef.value,
  trapFocus: true,
};

function activateOverlay() {
  if (typeof document === "undefined" || layerActive) return;
  layerActive = true;
  const active = document.activeElement;
  previousActiveEl = active instanceof HTMLElement && active !== document.body ? active : null;
  const stack = getOverlayStack(document);
  const existing = stack.indexOf(layer);
  if (existing !== -1) stack.splice(existing, 1);
  stack.push(layer);
  ensureOverlayKeyListener(document);
  lockBodyScroll(document);
  void nextTick(() => {
    const container = contentRef.value;
    if (!container || !props.open) return;
    const focusables = getFocusables(container);
    (focusables[0] ?? container).focus();
  });
}

function deactivateOverlay() {
  if (typeof document === "undefined" || !layerActive) return;
  layerActive = false;
  const stack = getOverlayStack(document);
  const idx = stack.indexOf(layer);
  if (idx !== -1) stack.splice(idx, 1);
  releaseOverlayKeyListenerIfEmpty(document);
  unlockBodyScroll(document);
  const restoreTarget = previousActiveEl;
  previousActiveEl = null;
  if (restoreTarget && restoreTarget.isConnected) {
    restoreTarget.focus();
  }
}

watch(
  () => props.open,
  (next) => {
    exitHandle?.cancel();
    exitHandle = null;
    if (next) {
      rendered.value = true;
      visualState.value = "open";
      activateOverlay();
    } else {
      deactivateOverlay();
      if (!rendered.value) return;
      visualState.value = "closed";
      void nextTick(() => {
        if (props.open) return;
        const el = contentRef.value;
        if (!el) {
          rendered.value = false;
          return;
        }
        exitHandle = toneExit(el, {
          cssDriven: true,
          onComplete: () => {
            exitHandle = null;
            if (!props.open) rendered.value = false;
          },
        });
      });
    }
  }
);

onMounted(() => {
  if (props.open) {
    rendered.value = true;
    visualState.value = "open";
    activateOverlay();
  }
});

onUnmounted(() => {
  exitHandle?.cancel();
  exitHandle = null;
  deactivateOverlay();
});
</script>

<template>
  <Teleport to="body">
    <template v-if="rendered">
      <div
        class="tone-dialog-backdrop tone-scrim-motion"
        :data-state="visualState"
        @click="closeOnBackdrop && close()"
      />
      <div
        ref="contentRef"
        class="tone-sheet-content tone-drawer-motion"
        role="dialog"
        aria-modal="true"
        tabindex="-1"
        :aria-labelledby="title ? titleId : undefined"
        :data-side="side"
        :data-swipe-direction="side"
        :data-state="visualState"
        data-tone-glass="floating"
      >
        <div v-if="title || $slots.header" class="tone-dialog-header">
          <slot name="header">
            <h2 :id="titleId" class="tone-dialog-title">{{ title }}</h2>
          </slot>
          <button type="button" class="tone-overlay-close" :aria-label="closeLabel" @click="close">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <div style="flex: 1; overflow-y: auto">
          <slot />
        </div>
        <div v-if="$slots.footer" class="tone-dialog-footer">
          <slot name="footer" />
        </div>
      </div>
    </template>
  </Teleport>
</template>
