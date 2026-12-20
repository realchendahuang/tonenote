<script setup lang="ts">
const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
const SAFE_RELATIVE_URL_RE = /^(?:\/(?![/\\])|#|\.\.?\/)/;

function normalizeSafeCatalogUrl(raw: string): string | undefined {
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code > 0x1f && code !== 0x7f) {
      out += raw[i];
    }
  }
  const normalized = out.trim();
  if (normalized.length === 0) return undefined;
  if (SAFE_RELATIVE_URL_RE.test(normalized) || ALLOWED_URL_SCHEME_RE.test(normalized)) {
    return normalized;
  }
  return undefined;
}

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
