<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";
import {
  registerOverlayLayer,
  unregisterOverlayLayer,
  type VueOverlayLayer,
} from "../composables/useToneOverlayStack.ts";

export interface ToneDropdownMenuItem {
  id: string;
  label: string;
  tone?: "default" | "destructive";
  disabled?: boolean;
  shortcut?: string;
}

const props = withDefaults(
  defineProps<{
    items: readonly ToneDropdownMenuItem[];
    triggerLabel?: string;
    ariaLabel?: string;
  }>(),
  {
    triggerLabel: "Menu",
    ariaLabel: undefined,
  }
);

const emit = defineEmits<{
  select: [id: string];
}>();

const open = ref(false);
const alignEnd = ref(false);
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

function isRtlContext(el: HTMLElement | null): boolean {
  if (!el) return false;
  if (el.closest('[dir="rtl"]')) return true;
  if (typeof window !== "undefined") {
    return window.getComputedStyle(el).direction === "rtl";
  }
  return false;
}

function openMenu(initialIdx?: number) {
  if (typeof window !== "undefined" && rootRef.value) {
    const rect = rootRef.value.getBoundingClientRect();
    const minMenuWidth = 192;
    const rtl = isRtlContext(rootRef.value);
    alignEnd.value = rtl
      ? rect.right < minMenuWidth && window.innerWidth - rect.left >= minMenuWidth
      : window.innerWidth - rect.left < minMenuWidth && rect.right >= minMenuWidth;
  } else {
    alignEnd.value = false;
  }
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
  if (e.isComposing || e.keyCode === 229) return;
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
        class="tone-btn tone-pressable tone-touch-target"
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
      :aria-label="props.ariaLabel"
      class="tone-menu-content tone-popup-motion"
      data-state="open"
      data-tone-glass="floating"
      :style="{
        position: 'absolute',
        top: 'calc(100% + 6px)',
        ...(alignEnd ? { insetInlineEnd: '0' } : { insetInlineStart: '0' }),
        maxWidth: 'calc(100vw - 1.5rem)',
        zIndex: 'var(--tone-z-popover, 60)',
      }"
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
