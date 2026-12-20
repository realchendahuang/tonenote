<script setup lang="ts">
import { computed, useSlots } from "vue";

export type ToneBadgeTone =
  | "neutral"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "ai";

const props = withDefaults(
  defineProps<{
    tone?: ToneBadgeTone;
    size?: "sm" | "md";
    radius?: "default" | "pill";
    /** Set `false` to hide the automatic semantic 1.5px linear micro-icon. */
    showIcon?: boolean;
  }>(),
  {
    tone: "neutral",
    size: "sm",
    radius: "default",
    showIcon: true,
  }
);

const slots = useSlots();
const hasCustomIcon = computed(() => Boolean(slots.icon));
const isSemantic = computed(() => props.tone !== "neutral");
const isIconic = computed(() => isSemantic.value || hasCustomIcon.value);
const showDefaultIcon = computed(() => props.showIcon && isSemantic.value && !hasCustomIcon.value);
const iconPx = computed(() => (props.size === "md" ? 14 : 13));
</script>

<template>
  <span
    class="tone-badge"
    data-slot="badge"
    :data-tone="tone"
    :data-size="size"
    :data-radius="radius === 'pill' ? 'pill' : undefined"
    :data-iconic="isIconic ? 'true' : undefined"
  >
    <span v-if="hasCustomIcon" class="tone-badge-icon" aria-hidden="true">
      <slot name="icon" />
    </span>
    <span v-else-if="showDefaultIcon" class="tone-badge-icon" aria-hidden="true">
      <!-- success: Check -->
      <svg
        v-if="tone === 'success'"
        :width="iconPx"
        :height="iconPx"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      <!-- warning: AlertTriangle -->
      <svg
        v-else-if="tone === 'warning'"
        :width="iconPx"
        :height="iconPx"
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
      <!-- destructive: XCircle -->
      <svg
        v-else-if="tone === 'destructive'"
        :width="iconPx"
        :height="iconPx"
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
      <!-- ai: Cpu -->
      <svg
        v-else-if="tone === 'ai'"
        :width="iconPx"
        :height="iconPx"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <rect width="16" height="16" x="4" y="4" rx="2" />
        <rect width="6" height="6" x="9" y="9" rx="1" />
        <path d="M15 2v2" />
        <path d="M15 20v2" />
        <path d="M2 15h2" />
        <path d="M2 9h2" />
        <path d="M20 15h2" />
        <path d="M20 9h2" />
        <path d="M9 2v2" />
        <path d="M9 20v2" />
      </svg>
      <!-- accent: SlidersHorizontal -->
      <svg
        v-else-if="tone === 'accent'"
        :width="iconPx"
        :height="iconPx"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <line x1="21" x2="14" y1="4" y2="4" />
        <line x1="10" x2="3" y1="4" y2="4" />
        <line x1="21" x2="12" y1="12" y2="12" />
        <line x1="8" x2="3" y1="12" y2="12" />
        <line x1="21" x2="16" y1="20" y2="20" />
        <line x1="12" x2="3" y1="20" y2="20" />
        <line x1="14" x2="14" y1="2" y2="6" />
        <line x1="8" x2="8" y1="10" y2="14" />
        <line x1="16" x2="16" y1="18" y2="22" />
      </svg>
      <!-- info (default): Info -->
      <svg
        v-else
        :width="iconPx"
        :height="iconPx"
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
    <slot />
  </span>
</template>
