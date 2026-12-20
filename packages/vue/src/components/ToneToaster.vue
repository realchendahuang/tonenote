<script setup lang="ts">
export interface ToneToastRecord {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "info" | "success" | "warning" | "destructive" | "ai";
  actionLabel?: string;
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
  action: [id: string];
}>();

function resolveIconColor(variant?: ToneToastRecord["variant"]): string {
  if (variant === "warning") return "var(--tone-warning)";
  if (variant === "destructive") return "var(--tone-danger)";
  return "var(--tone-ink-secondary)";
}
</script>

<template>
  <div class="tone-toast-viewport" aria-atomic="false">
    <div
      v-for="item in toasts"
      :key="item.id"
      class="tone-toast-item"
      :role="item.variant === 'destructive' ? 'alert' : 'status'"
      :aria-live="item.variant === 'destructive' ? 'assertive' : 'polite'"
      aria-atomic="true"
      data-state="open"
      data-tone-glass="floating"
      :data-variant="item.variant ?? 'default'"
    >
      <div
        style="
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
          width: 100%;
        "
      >
        <div style="display: flex; align-items: flex-start; gap: 0.5rem; min-width: 0; flex: 1">
          <span
            class="tone-toast-icon"
            aria-hidden="true"
            :style="{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: item.description ? '0.125rem' : '0.0625rem',
              color: resolveIconColor(item.variant),
            }"
          >
            <svg
              v-if="item.variant === 'success'"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <svg
              v-else-if="item.variant === 'warning'"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </svg>
            <svg
              v-else-if="item.variant === 'destructive'"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m15 9-6 6" />
              <path d="m9 9 6 6" />
            </svg>
            <svg
              v-else-if="item.variant === 'ai'"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <rect width="16" height="16" x="4" y="4" rx="2" />
              <rect width="6" height="6" x="9" y="9" rx="1" />
              <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
            </svg>
            <svg
              v-else
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          </span>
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
        </div>
        <div style="display: inline-flex; align-items: center; gap: 0.25rem; flex-shrink: 0">
          <button
            v-if="item.actionLabel"
            type="button"
            class="tone-btn tone-pressable tone-touch-target"
            data-variant="ghost"
            data-size="xs"
            @click="emit('action', item.id)"
          >
            {{ item.actionLabel }}
          </button>
          <button
            type="button"
            class="tone-overlay-close"
            :aria-label="dismissLabel"
            @click="emit('dismiss', item.id)"
          >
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
      </div>
    </div>
  </div>
</template>
