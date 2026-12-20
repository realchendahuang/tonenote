<script setup lang="ts">
import { triggerToneSound } from "@tonenote/core/sound";

export type ToneButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "destructive"
  | "link"
  | "accent";

export type ToneButtonSize = "xs" | "sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg";

const props = withDefaults(
  defineProps<{
    variant?: ToneButtonVariant;
    size?: ToneButtonSize;
    radius?: "default" | "pill";
    type?: "button" | "submit" | "reset";
    loading?: boolean;
    disabled?: boolean;
    sound?: boolean;
  }>(),
  {
    variant: "primary",
    size: "md",
    radius: "default",
    type: "button",
    loading: false,
    disabled: false,
    sound: true,
  }
);

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

function handleClick(event: MouseEvent) {
  if (props.disabled || props.loading) {
    event.preventDefault();
    return;
  }
  if (props.sound) {
    triggerToneSound("tick");
  }
  emit("click", event);
}
</script>

<template>
  <button
    :type="type"
    :class="['tone-btn', 'tone-pressable', variant !== 'link' ? 'tone-touch-target' : undefined]"
    :disabled="disabled || loading"
    :data-variant="variant"
    :data-size="size"
    :data-radius="radius === 'pill' ? 'pill' : undefined"
    :data-loading="loading ? 'true' : undefined"
    :data-disabled="disabled || loading ? 'true' : undefined"
    :aria-busy="loading ? 'true' : undefined"
    @click="handleClick"
  >
    <span class="tone-btn-label">
      <slot />
    </span>
    <span v-if="loading" class="tone-btn-spinner" aria-hidden="true">
      <span class="tone-spinner" data-size="sm" />
    </span>
  </button>
</template>
