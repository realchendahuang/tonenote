<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId } from "vue";

export interface ToneDropdownMenuItem {
  id: string;
  label: string;
  tone?: "default" | "danger";
  disabled?: boolean;
  shortcut?: string;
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
const rootRef = ref<HTMLElement | null>(null);
const menuId = useId();

function toggle() {
  open.value = !open.value;
}

function handleSelect(item: ToneDropdownMenuItem) {
  if (item.disabled) return;
  open.value = false;
  emit("select", item.id);
}

function handleOutsideClick(e: MouseEvent) {
  if (!open.value) return;
  if (rootRef.value && !rootRef.value.contains(e.target as Node)) {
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
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("mousedown", handleOutsideClick);
    document.removeEventListener("keydown", handleKeyDown);
  }
});
</script>

<template>
  <div ref="rootRef" style="position: relative; display: inline-block">
    <slot name="trigger" :open="open" :toggle="toggle">
      <button
        type="button"
        class="tone-btn"
        data-variant="outline"
        aria-haspopup="menu"
        :aria-expanded="open ? 'true' : 'false'"
        :aria-controls="menuId"
        @click="toggle"
      >
        {{ props.triggerLabel }}
      </button>
    </slot>
    <div
      v-if="open"
      :id="menuId"
      role="menu"
      class="tone-menu-content"
      data-state="open"
      style="position: absolute; top: calc(100% + 6px); left: 0; z-index: var(--tone-z-popover, 40)"
    >
      <button
        v-for="item in props.items"
        :key="item.id"
        type="button"
        role="menuitem"
        class="tone-menu-item tone-focus"
        :data-tone="item.tone === 'danger' ? 'danger' : undefined"
        :disabled="item.disabled"
        @click="handleSelect(item)"
      >
        <span>{{ item.label }}</span>
        <kbd v-if="item.shortcut" class="tone-kbd">{{ item.shortcut }}</kbd>
      </button>
    </div>
  </div>
</template>
