<script setup lang="ts">
import { ref, watch } from "vue";

export type ToneAlertTone = "neutral" | "info" | "success" | "warning" | "destructive" | "ai";

const props = withDefaults(
  defineProps<{
    tone?: ToneAlertTone;
    title?: string;
    dismissible?: boolean;
    dismissLabel?: string;
  }>(),
  {
    tone: "neutral",
    dismissible: false,
    dismissLabel: "Close",
  }
);

const emit = defineEmits<{ dismiss: [] }>();
const dismissed = ref(false);

watch(
  () => [props.title, props.tone],
  () => {
    dismissed.value = false;
  }
);

function handleDismiss() {
  dismissed.value = true;
  emit("dismiss");
}
</script>

<template>
  <div
    v-if="!dismissed"
    class="tone-alert tone-alert-surface"
    :role="props.tone === 'destructive' ? 'alert' : 'status'"
    :data-tone="tone"
  >
    <span class="tone-alert-icon" aria-hidden="true">
      <svg
        v-if="tone === 'success'"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
      <svg
        v-else-if="tone === 'warning'"
        width="15"
        height="15"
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
        v-else-if="tone === 'destructive'"
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </svg>
      <svg
        v-else-if="tone === 'ai'"
        width="15"
        height="15"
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
        width="15"
        height="15"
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
    <div style="flex: 1; min-width: 0">
      <p v-if="title" class="tone-alert-title">{{ title }}</p>
      <div class="tone-alert-body">
        <slot />
      </div>
    </div>
    <button
      v-if="dismissible"
      type="button"
      class="tone-overlay-close"
      :aria-label="dismissLabel"
      @click="handleDismiss"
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
</template>
