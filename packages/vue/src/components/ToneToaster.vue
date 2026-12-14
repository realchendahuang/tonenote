<script setup lang="ts">
export interface ToneToastRecord {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "success" | "danger" | "error";
}

withDefaults(
  defineProps<{
    toasts: readonly ToneToastRecord[];
    dismissLabel?: string;
  }>(),
  {
    dismissLabel: "Dismiss",
  }
);

const emit = defineEmits<{
  dismiss: [id: string];
}>();
</script>

<template>
  <div class="tone-toast-viewport" aria-live="polite" aria-atomic="false">
    <div
      v-for="item in toasts"
      :key="item.id"
      class="tone-toast-item"
      role="status"
      data-state="open"
      :data-variant="item.variant ?? 'default'"
    >
      <div
        style="display: flex; align-items: flex-start; justify-content: space-between; gap: 0.75rem"
      >
        <div style="min-width: 0; flex: 1">
          <div style="font-weight: 500; color: var(--tone-ink)">{{ item.title }}</div>
          <div
            v-if="item.description"
            class="tone-ink-secondary"
            style="margin-top: 0.125rem; font-size: var(--tone-text-sm)"
          >
            {{ item.description }}
          </div>
        </div>
        <button
          type="button"
          class="tone-btn"
          data-variant="ghost"
          data-size="icon-sm"
          :aria-label="dismissLabel"
          @click="emit('dismiss', item.id)"
        >
          ✕
        </button>
      </div>
    </div>
  </div>
</template>
