<script setup lang="ts">
import { computed, useId } from "vue";

const props = defineProps<{
  label?: string;
  error?: string;
  id?: string;
}>();

const fallbackId = useId();
const controlId = computed(() => props.id ?? fallbackId);
const errorId = computed(() => `${controlId.value}-error`);
</script>

<template>
  <div class="tone-field" :data-invalid="error ? 'true' : undefined">
    <label v-if="label" :for="controlId" class="tone-label">{{ label }}</label>
    <slot :id="controlId" :error-id="error ? errorId : undefined" :invalid="Boolean(error)" />
    <p v-if="error" :id="errorId" class="tone-field-error" role="alert">{{ error }}</p>
  </div>
</template>
