<script setup lang="ts">
import { toneExit, type ToneExitHandle } from "@tonenote/core/web";
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";
import {
  ensureOverlayKeyListener,
  getFocusables,
  getOverlayStack,
  lockBodyScroll,
  releaseOverlayKeyListenerIfEmpty,
  unlockBodyScroll,
  type VueOverlayLayer,
} from "../composables/useToneOverlayStack.ts";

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
