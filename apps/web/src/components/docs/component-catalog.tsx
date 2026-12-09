import { AI_ENTRIES } from "./catalog/ai-entries";
import { CORE_ENTRIES } from "./catalog/core-entries";
import { DATA_ENTRIES } from "./catalog/data-entries";
import { EDITORIAL_BLOCKS_ENTRIES } from "./catalog/editorial-blocks-entries";
import { FEEDBACK_ENTRIES } from "./catalog/feedback-entries";
import { FLUID_MOBILE_ENTRIES } from "./catalog/fluid-mobile-entries";
import { FORM_ENTRIES } from "./catalog/form-entries";
import { NAVIGATION_ENTRIES } from "./catalog/navigation-entries";
import { OVERLAY_ENTRIES } from "./catalog/overlay-entries";
import { PATTERNS_ENTRIES } from "./catalog/patterns-entries";
import {
  COMPONENT_CATEGORIES,
  matchesComponentQuery,
  type ComponentCategoryId,
  type ComponentCategorySpec,
  type ComponentDocEntry,
  type ComponentPropRow,
} from "./catalog/types";

export {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_SLUG_ALIASES,
  findComponentIndexEntry,
  matchesComponentIndexQuery,
  resolveComponentSlug,
  type CatalogChunkId,
  type ComponentCatalogIndexEntry,
} from "./catalog-index";
export {
  COMPONENT_CATEGORIES,
  matchesComponentQuery,
  type ComponentCategoryId,
  type ComponentCategorySpec,
  type ComponentDocEntry,
  type ComponentPropRow,
};

export const COMPONENT_CATALOG: readonly ComponentDocEntry[] = [
  ...CORE_ENTRIES,
  ...FORM_ENTRIES,
  ...OVERLAY_ENTRIES,
  ...NAVIGATION_ENTRIES,
  ...FEEDBACK_ENTRIES,
  ...DATA_ENTRIES,
  ...PATTERNS_ENTRIES,
  ...AI_ENTRIES,
  ...FLUID_MOBILE_ENTRIES,
  ...EDITORIAL_BLOCKS_ENTRIES,
];

export function findComponentEntry(slug: string | undefined): ComponentDocEntry | undefined {
  if (!slug) return undefined;
  return COMPONENT_CATALOG.find((item) => item.slug === slug);
}
