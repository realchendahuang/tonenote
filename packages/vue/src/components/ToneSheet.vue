<script setup lang="ts">
import { onMounted, onUnmounted, useId } from "vue";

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

function close() {
  emit("update:open", false);
}

function handleKeyDown(e: KeyboardEvent) {
  if (e.key === "Escape" && props.open) {
    close();
  }
}

onMounted(() => {
  if (typeof document !== "undefined") {
    document.addEventListener("keydown", handleKeyDown);
  }
});

onUnmounted(() => {
  if (typeof document !== "undefined") {
    document.removeEventListener("keydown", handleKeyDown);
  }
});
</script>

<template>
  <Teleport to="body">
    <template v-if="open">
      <div
        class="tone-dialog-backdrop tone-scrim-motion"
        data-state="open"
        @click="closeOnBackdrop && close()"
      />
      <div
        class="tone-sheet-content tone-drawer-motion"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? titleId : undefined"
        :data-side="side"
        data-state="open"
      >
        <div v-if="title || $slots.header" class="tone-dialog-header">
          <slot name="header">
            <h2 :id="titleId" class="tone-dialog-title">{{ title }}</h2>
          </slot>
          <button
            type="button"
            class="tone-btn"
            data-variant="ghost"
            data-size="icon-sm"
            :aria-label="closeLabel"
            @click="close"
          >
            ✕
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
