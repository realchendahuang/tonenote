<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";

export interface ToneDropdownMenuItem {
  id: string;
  label: string;
  tone?: "default" | "destructive";
  disabled?: boolean;
  shortcut?: string;
}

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
    items: readonly ToneDropdownMenuItem[];
    triggerLabel?: string;
  }>(),
  {
    triggerLabel: "Menu",
  }
);

const emit = defineEmits<{
  select: [id: string];
}>();

const open = ref(false);
const activeIndex = ref(-1);
const rootRef = ref<HTMLElement | null>(null);
const triggerRef = ref<HTMLButtonElement | null>(null);
const itemRefs = ref<Array<HTMLButtonElement | null>>([]);
const menuId = useId();

function findFirstEnabled(): number {
  return props.items.findIndex((item) => !item.disabled);
}

function findLastEnabled(): number {
  for (let i = props.items.length - 1; i >= 0; i -= 1) {
    if (!props.items[i]?.disabled) return i;
  }
  return -1;
}

function findNextEnabled(start: number, step: 1 | -1): number {
  const len = props.items.length;
  if (len === 0) return -1;
  const base = start >= 0 && start < len ? start : step === 1 ? -1 : len;
  for (let offset = 1; offset <= len; offset += 1) {
    const candidate = (((base + step * offset) % len) + len) % len;
    if (!props.items[candidate]?.disabled) return candidate;
  }
  return -1;
}

function focusItem(idx: number) {
  if (idx < 0 || idx >= props.items.length) return;
  activeIndex.value = idx;
  itemRefs.value[idx]?.focus();
}

function openMenu(initialIdx?: number) {
  open.value = true;
  const targetIdx =
    initialIdx !== undefined && initialIdx >= 0 && !props.items[initialIdx]?.disabled
      ? initialIdx
      : findFirstEnabled();
  activeIndex.value = targetIdx;
  void nextTick(() => {
    if (open.value && targetIdx >= 0) {
      itemRefs.value[targetIdx]?.focus();
    }
  });
}

function closeMenu(restoreFocus = false) {
  if (!open.value) return;
  open.value = false;
  activeIndex.value = -1;
  if (restoreFocus) {
    const focusTarget =
      triggerRef.value ?? rootRef.value?.querySelector<HTMLElement>("button, [tabindex]");
    focusTarget?.focus();
  }
}

function toggle() {
  if (open.value) {
    closeMenu(false);
  } else {
    openMenu();
  }
}

function handleTriggerKeyDown(e: KeyboardEvent) {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    openMenu(findFirstEnabled());
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    openMenu(findLastEnabled());
  }
}

function handleMenuKeyDown(e: KeyboardEvent) {
  if (e.isComposing || e.keyCode === 229) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    focusItem(findNextEnabled(activeIndex.value, 1));
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    focusItem(findNextEnabled(activeIndex.value, -1));
  } else if (e.key === "Home") {
    e.preventDefault();
    focusItem(findFirstEnabled());
  } else if (e.key === "End") {
    e.preventDefault();
    focusItem(findLastEnabled());
  } else if (e.key === "Tab") {
    closeMenu(false);
  }
}

function handleSelect(item: ToneDropdownMenuItem) {
  if (item.disabled) return;
  closeMenu(true);
  emit("select", item.id);
}

function handleOutsideClick(e: MouseEvent) {
  if (!open.value) return;
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
    closeMenu(false);
  }
}

const overlayLayer: VueOverlayLayer = {
  close: () => closeMenu(true),
  trapFocus: false,
};

watch(open, (next) => {
  if (typeof document === "undefined") return;
  if (next) {
    registerOverlayLayer(document, overlayLayer);
  } else {
    unregisterOverlayLayer(document, overlayLayer);
  }
});

onMounted(() => {
  if (typeof document !== "undefined") {
    document.addEventListener("mousedown", handleOutsideClick);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("mousedown", handleOutsideClick);
    unregisterOverlayLayer(document, overlayLayer);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block">
    <slot name="trigger" :open="open" :toggle="toggle">
      <button
        ref="triggerRef"
        type="button"
        class="tone-btn"
        data-variant="secondary"
        aria-haspopup="menu"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="menuId"
        @click="toggle"
        @keydown="handleTriggerKeyDown"
      >
        {{ props.triggerLabel }}
      </button>
    </slot>
    <div
      v-if="open"
      :id="menuId"
      role="menu"
      class="tone-menu-content tone-popup-motion"
      data-state="open"
      data-tone-glass="floating"
      style="position: absolute; top: calc(100% + 6px); left: 0; z-index: var(--tone-z-popover, 60)"
      @keydown="handleMenuKeyDown"
    >
      <button
        v-for="(item, idx) in props.items"
        :key="item.id"
        :ref="
          (el) => {
            itemRefs[idx] = el as HTMLButtonElement | null;
          }
        "
        type="button"
        role="menuitem"
        class="tone-menu-item tone-focus"
        :tabindex="idx === activeIndex ? 0 : -1"
        :data-highlighted="idx === activeIndex && !item.disabled ? 'true' : undefined"
        :data-tone="item.tone === 'destructive' ? 'destructive' : undefined"
        :disabled="item.disabled"
        @mouseenter="!item.disabled && (activeIndex = idx)"
        @click="handleSelect(item)"
      >
        <span>{{ item.label }}</span>
        <kbd v-if="item.shortcut" class="tone-kbd">{{ item.shortcut }}</kbd>
      </button>
    </div>
  </div>
</template>
