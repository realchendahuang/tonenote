<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";
import { onMounted, onUnmounted, useId, watch } from "vue";

const props = withDefaults(
  defineProps<{
    open?: boolean;
    title?: string;
    glass?: boolean;
    closeOnBackdrop?: boolean;
    closeLabel?: string;
  }>(),
  {
    open: false,
    glass: true,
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

watch(
  () => props.open,
  (next) => {
    if (next) triggerToneSound("pop");
  }
);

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
        class="tone-dialog-content tone-dialog-motion"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? titleId : undefined"
        data-state="open"
        :data-tone-glass="glass ? 'floating' : undefined"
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
            ×
          </button>
        </div>
        <div class="tone-dialog-body">
          <slot />
        </div>
        <div v-if="$slots.footer" class="tone-dialog-footer">
          <slot name="footer" :close="close" />
        </div>
      </div>
    </template>
  </Teleport>
</template>
