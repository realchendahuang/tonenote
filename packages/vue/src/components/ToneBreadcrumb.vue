<script setup lang="ts">
import { normalizeSafeCatalogUrl } from "@tone-ui/json-render/core";

export interface ToneBreadcrumbItem {
  label: string;
  href?: string;
}

withDefaults(
  defineProps<{
    items: readonly ToneBreadcrumbItem[];
    separator?: string;
    ariaLabel?: string;
  }>(),
  {
    separator: "/",
    ariaLabel: "Breadcrumb",
  }
);

function safeHref(raw?: string): string | undefined {
  return raw ? normalizeSafeCatalogUrl(raw) : undefined;
}
</script>

<template>
  <nav :aria-label="ariaLabel">
    <ol class="tone-breadcrumb">
      <li
        v-for="(item, idx) in items"
        :key="`${item.label}-${idx}`"
        style="display: inline-flex; align-items: center; gap: 0.375rem"
      >
        <a
          v-if="safeHref(item.href) && idx < items.length - 1"
          :href="safeHref(item.href)"
          class="tone-focus"
        >
          {{ item.label }}
        </a>
        <span v-else :aria-current="idx === items.length - 1 ? 'page' : undefined">
          {{ item.label }}
        </span>
        <span v-if="idx < items.length - 1" aria-hidden="true" class="tone-ink-faint">
          {{ separator }}
        </span>
      </li>
    </ol>
  </nav>
</template>
