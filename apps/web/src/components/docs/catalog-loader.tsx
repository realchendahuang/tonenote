import type { CatalogChunkId } from "@/components/docs/catalog-index";
import type { ComponentDocEntry } from "@/components/docs/catalog/types";

export { LiveTileStage } from "@/components/docs/live-tile-stage";

export const CATALOG_META_PILL_CLS =
  "tone-touch-target tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]";

const catalogChunkCache = new Map<CatalogChunkId, Promise<readonly ComponentDocEntry[]>>();
export const resolvedCatalogChunks = new Map<CatalogChunkId, readonly ComponentDocEntry[]>();
export const resolvedCatalogBySlug = new Map<string, ComponentDocEntry>();

function importCatalogChunkRaw(chunk: CatalogChunkId): Promise<readonly ComponentDocEntry[]> {
  switch (chunk) {
    case "core":
      return import("@/components/docs/catalog/core-entries").then((m) => m.CORE_ENTRIES);
    case "form":
      return import("@/components/docs/catalog/form-entries").then((m) => m.FORM_ENTRIES);
    case "overlay":
      return import("@/components/docs/catalog/overlay-entries").then((m) => m.OVERLAY_ENTRIES);
    case "navigation":
      return import("@/components/docs/catalog/navigation-entries").then(
        (m) => m.NAVIGATION_ENTRIES
      );
    case "feedback":
      return import("@/components/docs/catalog/feedback-entries").then((m) => m.FEEDBACK_ENTRIES);
    case "data":
      return import("@/components/docs/catalog/data-entries").then((m) => m.DATA_ENTRIES);
    case "patterns":
      return import("@/components/docs/catalog/patterns-entries").then((m) => m.PATTERNS_ENTRIES);
    case "ai":
      return import("@/components/docs/catalog/ai-entries").then((m) => m.AI_ENTRIES);
    case "fluid-mobile":
      return import("@/components/docs/catalog/fluid-mobile-entries").then(
        (m) => m.FLUID_MOBILE_ENTRIES
      );
    case "editorial-blocks":
      return import("@/components/docs/catalog/editorial-blocks-entries").then(
        (m) => m.EDITORIAL_BLOCKS_ENTRIES
      );
  }
}

export function loadCatalogChunk(chunk: CatalogChunkId): Promise<readonly ComponentDocEntry[]> {
  const cached = resolvedCatalogChunks.get(chunk);
  if (cached) return Promise.resolve(cached);
  let promise = catalogChunkCache.get(chunk);
  if (!promise) {
    promise = importCatalogChunkRaw(chunk)
      .then((entries) => {
        resolvedCatalogChunks.set(chunk, entries);
        for (const entry of entries) {
          resolvedCatalogBySlug.set(entry.slug, entry);
        }
        return entries;
      })
      .catch((err) => {
        catalogChunkCache.delete(chunk);
        throw err;
      });
    catalogChunkCache.set(chunk, promise);
  }
  return promise;
}
