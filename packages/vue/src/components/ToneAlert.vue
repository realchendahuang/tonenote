<script setup lang="ts">
import { ref } from "vue";

const props = withDefaults(
  defineProps<{
    variant?: "neutral" | "info" | "success" | "warning" | "danger" | "destructive" | "ai";
    title?: string;
    dismissible?: boolean;
    dismissLabel?: string;
  }>(),
  {
    variant: "neutral",
    dismissible: false,
    dismissLabel: "Close",
  }
);

const emit = defineEmits<{ dismiss: [] }>();
const dismissed = ref(false);

function handleDismiss() {
  dismissed.value = true;
  emit("dismiss");
}
</script>

<template>
  <div
    v-if="!dismissed"
    class="tone-alert"
    :role="props.variant === 'danger' || props.variant === 'destructive' ? 'alert' : 'status'"
    :data-variant="variant"
  >
    <div style="flex: 1; min-width: 0">
      <p v-if="title" class="tone-alert-title">{{ title }}</p>
      <div class="tone-alert-body">
        <slot />
      </div>
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="tone-btn"
      data-variant="ghost"
      data-size="xs"
      :aria-label="dismissLabel"
      @click="handleDismiss"
    >
      ×
    </button>
  </div>
</template>
