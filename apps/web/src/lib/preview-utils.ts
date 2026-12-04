import type { Locale, SystemManifest, SystemSceneId } from "@tonenote/core";

export const COMPACT_SCENE_FALLBACKS: Record<SystemSceneId, { zh: string; en: string }> = {
  landing: { zh: "主页", en: "Landing" },
  workspace: { zh: "工作台", en: "Workspace" },
  "content-or-chat": { zh: "核心交互", en: "Core Scene" },
  "auth-and-settings": { zh: "认证与设置", en: "Auth & Settings" },
  primitives: { zh: "原语", en: "Primitives" },
};

export function measureVisualWidth(text: string): number {
  let width = 0;
  for (const ch of text) {
    width += ch.codePointAt(0)! > 0x2e7f ? 2 : 1;
  }
  return width;
}

export function getCompactSceneLabel(
  sceneId: SystemSceneId,
  rawTitle: string,
  locale: Locale,
  maxWidth = 14
): string {
  const trimmed = rawTitle.trim();
  if (trimmed && measureVisualWidth(trimmed) <= maxWidth) {
    return trimmed;
  }
  return COMPACT_SCENE_FALLBACKS[sceneId]?.[locale] ?? trimmed;
}

export const GENERIC_REF_HOSTS = new Set([
  "fonts.google.com",
  "en.wikipedia.org",
  "zh.wikipedia.org",
  "wikipedia.org",
]);

export function isGenericAggregatorUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (GENERIC_REF_HOSTS.has(host)) return true;
    if (host === "github.com" && parsed.pathname.toLowerCase().includes("awesome-design-md")) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function resolvePrimaryOfficialUrl(
  manifest: SystemManifest
): { url: string; host: string } | null {
  const candidates: string[] = [];
  if (manifest.openSource?.docsUrl) candidates.push(manifest.openSource.docsUrl);
  if (manifest.references) {
    for (const ref of manifest.references) {
      if (ref.kind === "official-docs") candidates.push(ref.url);
    }
  }
  for (const url of manifest.attribution.referenceUrls) {
    if (!isGenericAggregatorUrl(url)) candidates.push(url);
  }
  if (manifest.openSource?.repoUrl) candidates.push(manifest.openSource.repoUrl);

  for (const url of candidates) {
    try {
      const parsed = new URL(url);
      return { url, host: parsed.hostname.replace(/^www\./, "") };
    } catch {
      continue;
    }
  }
  return null;
}

export function isBrandOverlayOrInputFocused(): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement;
  if (active && active.closest("[data-tn-brand]")) {
    const tag = active.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      active.getAttribute("contenteditable") === "true" ||
      active.closest('[role="dialog"], [aria-modal="true"], [role="menu"], [role="listbox"]')
    ) {
      return true;
    }
  }
  return Boolean(
    document.querySelector('[data-tn-brand] [role="dialog"], [data-tn-brand] [aria-modal="true"]')
  );
}

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  if (typeof window === "undefined" || !content) return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
