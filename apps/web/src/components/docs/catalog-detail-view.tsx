import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { TONE_COMPONENT_CONTRACTS, type Locale } from "@tonenote/core";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Code2, Copy, FileText } from "lucide-react";
import * as React from "react";
import {
  ORDERED_COMPONENT_INDEX,
  ORDERED_PATTERN_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
  getComponentIndexCategory,
  getPatternCategory,
  type CatalogKind,
  type ComponentCatalogIndexEntry,
} from "@/components/docs/catalog-index";
import {
  CATALOG_META_PILL_CLS,
  loadCatalogChunk,
  resolvedCatalogBySlug,
} from "@/components/docs/catalog-loader";
import type { ComponentDocEntry } from "@/components/docs/catalog/types";
import { SiteInstallCommand } from "@/components/site/code";
import {
  CONTENT_DETAIL_COL,
  ContentDetailHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { DocPreviewFrame, DocsShell, DocsToc } from "@/components/site/docs-shell";
import { InlineText } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { PlainLink } from "@/components/site/plain-link";
import { copyTextWithFallback } from "@/lib/clipboard";
import { CATALOG_CHUNK_TO_CONTENT_SECTION, useLocaleCopy } from "@/lib/i18n";
import { resolveManifestPropDescription } from "@/lib/i18n/manifest-props";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
} from "@/lib/locale-url";
import { getComponentIndexCategoryLabel, getPatternCategoryLabel } from "@/lib/taxonomy";
import { useGallery } from "@/state/gallery-store";

interface RelatedTarget {
  slug: string;
  label: string;
}

interface FlagshipDemosModule {
  CenteredHairlineGrid: React.ComponentType;
  FLAGSHIP_LIQUID_DEMOS: Record<
    string,
    {
      source: string;
      Component: React.ComponentType<{ locale: Locale }>;
    }
  >;
}

const FLAGSHIP_DEMO_SLUGS = new Set<string>([
  ...LIQUID_GLASS_SHOWCASE.map((item) => item.slug),
  "badge",
  "table",
]);

let flagshipDemosPromise: Promise<FlagshipDemosModule> | null = null;
let resolvedFlagshipDemos: FlagshipDemosModule | null = null;

function loadFlagshipDemosModule(): Promise<FlagshipDemosModule> {
  if (resolvedFlagshipDemos) return Promise.resolve(resolvedFlagshipDemos);
  if (!flagshipDemosPromise) {
    flagshipDemosPromise = import("@/components/site/liquid-demos")
      .then((m) => {
        const mod: FlagshipDemosModule = {
          CenteredHairlineGrid: m.CenteredHairlineGrid,
          FLAGSHIP_LIQUID_DEMOS: m.FLAGSHIP_LIQUID_DEMOS,
        };
        resolvedFlagshipDemos = mod;
        return mod;
      })
      .catch((err) => {
        flagshipDemosPromise = null;
        throw err;
      });
  }
  return flagshipDemosPromise;
}

export function preloadCatalogSlug(slug: string): void {
  const entry = findComponentIndexEntry(slug);
  if (!entry) return;
  void loadCatalogChunk(entry.chunk).catch(() => {});
  if (FLAGSHIP_DEMO_SLUGS.has(entry.slug) || GRID_BACKDROP_SLUGS.has(entry.slug)) {
    void loadFlagshipDemosModule().catch(() => {});
  }
}

export async function preloadCatalogDetailPrerenderData(
  slug: string | undefined,
  expectedKind: CatalogKind
): Promise<void> {
  if (!slug) return;
  const entry = findComponentIndexEntry(slug);
  if (!entry || getCatalogKind(entry) !== expectedKind) return;
  const tasks: Promise<unknown>[] = [loadCatalogChunk(entry.chunk)];
  if (FLAGSHIP_DEMO_SLUGS.has(entry.slug) || GRID_BACKDROP_SLUGS.has(entry.slug)) {
    tasks.push(loadFlagshipDemosModule());
  }
  if (entry.chunk === "editorial-blocks" && entry.slug.endsWith("-block")) {
    tasks.push(
      import("@/components/docs/catalog/editorial-blocks-entries").then((m) =>
        m.preloadHeavyDemosBlocks()
      )
    );
  }
  if (
    entry.chunk === "ai" &&
    (entry.slug === "stream-markdown" || entry.slug === "inline-review")
  ) {
    tasks.push(
      import("@/components/docs/catalog/ai-entries").then((m) => m.preloadHeavyDemosStream())
    );
  }
  if (entry.chunk === "ai" && entry.slug === "agent-graph") {
    tasks.push(
      import("@/components/docs/catalog/ai-entries").then((m) => m.preloadHeavyDemosAgentGraph())
    );
  }
  if (entry.chunk === "form" && entry.slug === "rich-text-editor") {
    tasks.push(
      import("@/components/docs/catalog/form-entries").then((m) => m.preloadHeavyDemosRichText())
    );
  }
  if (entry.chunk === "data" && entry.slug === "virtual-data-grid") {
    tasks.push(
      import("@/components/docs/catalog/data-entries").then((m) => m.preloadHeavyDemosDataGrid())
    );
  }
  await Promise.all(tasks);
}

let cachedManifestValue: ToneManifestPayload | null = null;
let cachedManifestPromise: Promise<ToneManifestPayload | null> | null = null;

export function seedToneManifestForPrerender(manifest: ToneManifestPayload | null): void {
  cachedManifestValue = manifest;
  cachedManifestPromise = manifest ? Promise.resolve(manifest) : null;
}

function loadToneManifest(): Promise<ToneManifestPayload | null> {
  if (cachedManifestValue) return Promise.resolve(cachedManifestValue);
  if (!cachedManifestPromise) {
    cachedManifestPromise = fetch("/r/tone/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<ToneManifestPayload>) : null))
      .then((json) => {
        if (json) cachedManifestValue = json;
        else cachedManifestPromise = null;
        return json;
      })
      .catch(() => {
        cachedManifestPromise = null;
        return null;
      });
  }
  return cachedManifestPromise;
}

const AGGREGATE_REGISTRY_ITEMS = new Set(["primitives", "extensions", "all"]);

function toLocalDocPath(rawUrl: string): string {
  try {
    return new URL(rawUrl, "https://tonenote.chendahuang.com").pathname;
  } catch {
    return rawUrl;
  }
}

const GRID_BACKDROP_SLUGS = new Set([
  "button",
  "button-group",
  "split-button",
  "copy-button",
  "stateful-button",
  "badge",
  "input",
  "input-group",
  "textarea",
  "dialog",
  "confirm-dialog",
  "popover",
  "dropdown-menu",
  "context-menu",
  "select",
  "combobox",
  "command-dialog",
  "hover-card",
  "menubar",
  "navigation-menu",
  "sheet",
  "drawer",
  "glass",
  "dynamic-pill",
  "selection-toolbar",
  "tooltip",
  "slash-menu",
  "toaster",
]);

const POPUP_STAGE_SLUGS = new Set([
  "select",
  "dropdown-menu",
  "popover",
  "combobox",
  "context-menu",
  "tree-select",
  "cascader",
  "date-picker",
  "time-picker",
  "date-time-picker",
  "mention-input",
  "color-picker",
  "filter-bar",
]);

const RELATED_ITEMS: Record<string, readonly RelatedTarget[]> = {
  button: [
    { slug: "toggle", label: "Toggle" },
    { slug: "stateful-button", label: "Stateful Button" },
  ],
  dialog: [
    { slug: "confirm-dialog", label: "Confirm Dialog" },
    { slug: "sheet", label: "Sheet" },
  ],
  sheet: [
    { slug: "drawer", label: "Drawer" },
    { slug: "dialog", label: "Dialog" },
  ],
  select: [
    { slug: "combobox", label: "Combobox" },
    { slug: "radio-group", label: "Radio Group" },
  ],
  combobox: [
    { slug: "select", label: "Select" },
    { slug: "tag-input", label: "Tag Input" },
  ],
  tabs: [
    { slug: "segmented-control", label: "Segmented Control" },
    { slug: "navigation-menu", label: "Navigation Menu" },
  ],
  "segmented-control": [
    { slug: "tabs", label: "Tabs" },
    { slug: "toggle-group", label: "Toggle Group" },
  ],
  "data-table": [
    { slug: "virtual-data-grid", label: "Virtual Data Grid" },
    { slug: "table", label: "Table" },
  ],
  "virtual-data-grid": [{ slug: "data-table", label: "Data Table" }],
  glass: [
    { slug: "card", label: "Card" },
    { slug: "scroll-header", label: "Scroll Header" },
  ],
  card: [{ slug: "glass", label: "ToneGlass" }],
  "stream-markdown": [{ slug: "prose", label: "Prose" }],
  "empty-state": [{ slug: "status-view", label: "Status View" }],
  "split-button": [
    { slug: "button-group", label: "Button Group" },
    { slug: "dropdown-menu", label: "Dropdown Menu" },
  ],
  "time-picker": [{ slug: "date-time-picker", label: "Date Time Picker" }],
  "tree-select": [
    { slug: "cascader", label: "Cascader" },
    { slug: "tree-view", label: "Tree View" },
  ],
  callout: [{ slug: "alert", label: "Alert" }],
  "progress-ring": [
    { slug: "progress", label: "Progress" },
    { slug: "radial-gauge", label: "Radial Gauge" },
  ],
  "agent-graph": [{ slug: "agent-tree", label: "Agent Tree" }],
  "chat-thread": [{ slug: "chat-message", label: "Chat Message" }],
  "combo-chart": [{ slug: "bar-chart", label: "Bar Chart" }],
};

function resolveRelatedItems(
  entry: ComponentCatalogIndexEntry
): readonly ComponentCatalogIndexEntry[] {
  const entries: ComponentCatalogIndexEntry[] = [];
  const seen = new Set<string>([entry.slug]);
  for (const item of RELATED_ITEMS[entry.slug] ?? []) {
    if (seen.has(item.slug)) continue;
    const found = findComponentIndexEntry(item.slug);
    if (found) {
      seen.add(found.slug);
      entries.push(found);
    }
  }
  if (entries.length >= 2) return entries;
  const kind = getCatalogKind(entry);
  const siblings =
    kind === "pattern"
      ? ORDERED_PATTERN_INDEX.filter((c) => getPatternCategory(c) === getPatternCategory(entry))
      : ORDERED_COMPONENT_INDEX.filter(
          (c) => getComponentIndexCategory(c) === getComponentIndexCategory(entry)
        );
  const pos = siblings.findIndex((c) => c.slug === entry.slug);
  if (pos >= 0 && siblings.length > 1) {
    for (let offset = 1; offset < siblings.length && entries.length < 2; offset++) {
      const candidate = siblings[(pos + offset) % siblings.length];
      if (candidate && !seen.has(candidate.slug)) {
        seen.add(candidate.slug);
        entries.push(candidate);
      }
    }
  }
  return entries;
}

interface ToneManifestPropEntry {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  default?: string;
  description?: string;
}

interface ToneManifestComponentEntry {
  name?: string;
  installCommand?: string;
  registryItem?: string;
  category?: string;
  description?: string;
  props?: ToneManifestPropEntry[];
}

interface ToneManifestItemMeta {
  layer?: string;
  repoPath?: string;
  docUrl?: string;
  githubUrl?: string;
  githubRawUrl?: string;
}

export interface ToneManifestPayload {
  items?: Record<string, ToneManifestItemMeta>;
  components?: Record<string, ToneManifestComponentEntry> | ToneManifestComponentEntry[];
}

interface MergedPropRow {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  descriptionZh?: string;
  descriptionEn?: string;
}

function mergeComponentProps(
  docEntry: ComponentDocEntry | null,
  manifestEntry: ToneManifestComponentEntry | null
): MergedPropRow[] {
  const manualProps = docEntry?.props ?? [];
  const docByName = new Map(manualProps.map((p) => [p.name, p]));
  const manifestProps = manifestEntry?.props ?? [];

  if (manifestProps.length === 0) {
    return manualProps.map((p) => ({
      name: p.name,
      type: p.type,
      defaultValue: p.defaultValue,
      descriptionZh: p.descriptionZh,
      descriptionEn: p.descriptionEn,
    }));
  }

  const seen = new Set<string>();
  const rows: MergedPropRow[] = [];

  for (const mp of manifestProps) {
    if (!mp.name || seen.has(mp.name)) continue;
    seen.add(mp.name);
    const manual = docByName.get(mp.name);
    rows.push({
      name: mp.name,
      type: mp.type || manual?.type || "unknown",
      required: mp.required,
      defaultValue: mp.defaultValue ?? mp.default ?? manual?.defaultValue,
      descriptionZh: manual?.descriptionZh,
      descriptionEn: manual?.descriptionEn ?? mp.description,
    });
  }

  return rows;
}

export const DOC_H2 =
  "scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)] pt-6 text-[length:var(--tone-text-xl-plus)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]";

const GITHUB_TONE_MODULES_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone/modules";

function CopyAiSourcePill({
  componentName,
  exportName,
  registryItem,
  docPath,
  fallbackCode,
  locale,
}: {
  componentName: string;
  exportName: string;
  registryItem: string;
  docPath: string | null;
  fallbackCode: string;
  locale: Locale;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle");
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    setStatus("loading");
    const origin =
      typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
    let payload = "";
    if (docPath) {
      try {
        const res = await fetch(docPath);
        if (res.ok) {
          const md = await res.text();
          payload = t(
            "请基于下面 Tone UI {componentName}（{exportName}）的组件文档与源码实现当前界面，并遵守 {origin}/packs/tone/SKILL.md 里的设计规范：\n\n{md}",
            "Implement this UI using the exact Tone UI {componentName} ({exportName}) documentation and source below, following {origin}/packs/tone/SKILL.md:\n\n{md}",
            { componentName, exportName, origin, md }
          );
        }
      } catch {
        // Fall back to prompt + inline demo code below.
      }
    }

    if (!payload) {
      const refLine = docPath
        ? t("2. 完整文档与源码：{origin}{docPath}", "2. Docs & Source: {origin}{docPath}", {
            origin,
            docPath,
          })
        : t(
            "2. 组件索引与源码包：{origin}/r/tone/llms.txt · {origin2}/r/tone/{registryItem}.json",
            "2. Component index & registry item: {origin}/r/tone/llms.txt · {origin2}/r/tone/{registryItem}.json",
            { origin, origin2: origin, registryItem }
          );
      const trimmedCode = fallbackCode.trim();
      if (trimmedCode) {
        payload = t(
          "请使用 Tone UI 的 {componentName}（{exportName}）组件实现当前界面：\n1. 规范：{origin}/packs/tone/SKILL.md\n{refLine}\n\n```tsx\n{fallbackCode}\n```",
          "Implement this UI with Tone UI's {componentName} ({exportName}):\n1. Rules: {origin}/packs/tone/SKILL.md\n{refLine}\n\n```tsx\n{fallbackCode}\n```",
          { componentName, exportName, origin, refLine, fallbackCode: trimmedCode }
        );
      } else {
        payload = t(
          "请使用 Tone UI 的 {componentName}（{exportName}）组件实现当前界面：\n1. 规范：{origin}/packs/tone/SKILL.md\n{refLine}\n3. Registry：{origin}/r/tone/{registryItem}.json",
          "Implement this UI with Tone UI's {componentName} ({exportName}):\n1. Rules: {origin}/packs/tone/SKILL.md\n{refLine}\n3. Registry: {origin}/r/tone/{registryItem}.json",
          { componentName, exportName, origin, refLine, registryItem }
        );
      }
    }

    const ok = await copyTextWithFallback(payload);
    setStatus(ok ? "done" : "error");
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 1600);
  };

  const done = status === "done";
  const loading = status === "loading";
  const failed = status === "error";
  const idleLabel = t("复制给 AI", "Copy for AI");
  const loadingLabel = t("正在复制…", "Copying…");
  const doneLabel = t("已复制", "Copied");
  const failedLabel = t("复制失败", "Copy failed");
  const activeLabel = loading ? loadingLabel : done ? doneLabel : failed ? failedLabel : idleLabel;

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      disabled={loading}
      aria-busy={loading || undefined}
      className={CATALOG_META_PILL_CLS}
    >
      {loading ? (
        <ToneSpinner
          size="sm"
          role="presentation"
          aria-hidden="true"
          className="size-3.5 shrink-0"
        />
      ) : (
        <span aria-hidden="true" className="icon-swap">
          <Copy
            className="size-3.5"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={!done && !failed}
          />
          <Check
            className="size-3.5 text-[var(--tone-success-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={done}
          />
          <AlertCircle
            className="size-3.5 text-[var(--tone-danger-ink)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
            data-shown={failed}
          />
        </span>
      )}
      <span className="inline-grid items-center justify-items-start">
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {idleLabel}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {loadingLabel}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {doneLabel}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
        >
          {failedLabel}
        </span>
        <span className="col-start-1 row-start-1 whitespace-nowrap">{activeLabel}</span>
      </span>
    </button>
  );
}

/**
 * Shared editorial documentation detail view for both `/components/$name` and `/patterns/$name`.
 * Scopes sidebar, mobile drawer, pagination, titles, and back-links strictly to the active catalog kind.
 */
function toRouteTitleKey(raw: string): string {
  const url = new URL(raw, window.location.origin);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}|${url.searchParams.get("lang") ?? ""}`;
}

function shouldSyncDocumentTitle(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as Window & { __toneClientNavigated?: boolean };
  if (win.__toneClientNavigated) return true;
  try {
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    if (!navEntry?.name) return true;
    if (toRouteTitleKey(window.location.href) === toRouteTitleKey(navEntry.name)) return false;
    win.__toneClientNavigated = true;
    return true;
  } catch {
    return true;
  }
}

export function CatalogDetailView({
  entry: indexEntry,
  kind,
}: {
  entry: ComponentCatalogIndexEntry;
  kind: CatalogKind;
}) {
  const { locale } = useGallery();
  const isPattern = kind === "pattern";
  const t = useLocaleCopy("components-meta", locale);
  const entrySection = CATALOG_CHUNK_TO_CONTENT_SECTION[indexEntry.chunk];
  const tEntry = useLocaleCopy(entrySection, locale);
  const displayName = t(indexEntry.nameZh, indexEntry.name);

  const relatedItems = React.useMemo(() => resolveRelatedItems(indexEntry), [indexEntry]);
  const hasGridBackdrop = GRID_BACKDROP_SLUGS.has(indexEntry.slug);

  const [manifestData, setManifestData] = React.useState<ToneManifestPayload | null>(
    () => cachedManifestValue
  );
  const [showAllProps, setShowAllProps] = React.useState(false);
  const [chunkLoadError, setChunkLoadError] = React.useState(false);
  const [retryCount, setRetryCount] = React.useState(0);
  const [, setRuntimeTick] = React.useState(0);
  const needsFlagship = FLAGSHIP_DEMO_SLUGS.has(indexEntry.slug);

  React.useEffect(() => {
    setShowAllProps(false);
    setChunkLoadError(false);
  }, [indexEntry]);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = isPattern
      ? t("{nameZh} — 场景 ｜ Tone UI", "{name} — Patterns | Tone UI", {
          name: displayName,
          nameZh: displayName,
        })
      : t("{nameZh} — 组件 ｜ Tone UI", "{name} — Components | Tone UI", {
          name: displayName,
          nameZh: displayName,
        });
  }, [displayName, isPattern, t]);

  React.useEffect(() => {
    let cancelled = false;
    const hasDoc = resolvedCatalogBySlug.has(indexEntry.slug);
    const hasFlagship = Boolean(resolvedFlagshipDemos);

    if (!hasDoc) {
      void loadCatalogChunk(indexEntry.chunk)
        .then(() => {
          if (!cancelled) {
            setChunkLoadError(false);
            setRuntimeTick((tick) => tick + 1);
          }
        })
        .catch(() => {
          if (!cancelled) setChunkLoadError(true);
        });
    }

    if ((needsFlagship || hasGridBackdrop) && !hasFlagship) {
      void loadFlagshipDemosModule()
        .then(() => {
          if (!cancelled) {
            setChunkLoadError(false);
            setRuntimeTick((tick) => tick + 1);
          }
        })
        .catch(() => {
          if (!cancelled) setChunkLoadError(true);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [hasGridBackdrop, indexEntry.chunk, indexEntry.slug, needsFlagship, retryCount]);

  React.useEffect(() => {
    if (manifestData) return;
    let cancelled = false;
    void loadToneManifest().then((json) => {
      if (!cancelled && json) setManifestData(json);
    });
    return () => {
      cancelled = true;
    };
  }, [manifestData]);

  const activeDocEntry = resolvedCatalogBySlug.get(indexEntry.slug) ?? null;
  const isWideStage = Boolean(activeDocEntry?.wideStage);
  const flagshipModule = resolvedFlagshipDemos;
  const flagshipDemo = needsFlagship
    ? flagshipModule?.FLAGSHIP_LIQUID_DEMOS[indexEntry.slug]
    : undefined;
  const CenteredHairlineGrid = flagshipModule?.CenteredHairlineGrid;

  const manifestEntry = React.useMemo<ToneManifestComponentEntry | null>(() => {
    if (!manifestData?.components) return null;
    if (Array.isArray(manifestData.components)) {
      return (
        manifestData.components.find(
          (item) =>
            item.name?.toLowerCase() === indexEntry.exportName.toLowerCase() ||
            item.name?.toLowerCase() === indexEntry.slug.toLowerCase()
        ) ?? null
      );
    }
    return (
      manifestData.components[indexEntry.exportName] ??
      manifestData.components[indexEntry.slug] ??
      null
    );
  }, [indexEntry.exportName, indexEntry.slug, manifestData]);

  const resolvedRegistryItem = manifestData?.items?.[indexEntry.slug]
    ? indexEntry.slug
    : AGGREGATE_REGISTRY_ITEMS.has(indexEntry.registryItem)
      ? indexEntry.registryItem
      : indexEntry.slug;
  const manifestItemMeta = manifestData?.items?.[resolvedRegistryItem];
  const verifiedDocPath: string | null = manifestData
    ? manifestItemMeta?.docUrl
      ? toLocalDocPath(manifestItemMeta.docUrl)
      : null
    : AGGREGATE_REGISTRY_ITEMS.has(resolvedRegistryItem)
      ? null
      : `/r/tone/docs/${resolvedRegistryItem}.md`;
  const registryUrl = `https://tonenote.chendahuang.com/r/tone/${resolvedRegistryItem}.json`;

  const mergedProps = React.useMemo(() => {
    const raw = mergeComponentProps(activeDocEntry, manifestEntry);
    const rank = (p: MergedPropRow): number => {
      const hasLocalizedZh = Boolean(
        p.descriptionZh ||
        (p.descriptionEn &&
          resolveManifestPropDescription("zh", p.descriptionEn) !== p.descriptionEn)
      );
      if (hasLocalizedZh && p.required) return 0;
      if (hasLocalizedZh) return 1;
      if (p.descriptionEn && p.required) return 2;
      if (p.descriptionEn) return 3;
      if (p.required) return 4;
      return 5;
    };
    return [...raw].sort((a, b) => rank(a) - rank(b));
  }, [activeDocEntry, manifestEntry]);

  const visibleProps = React.useMemo(() => {
    if (showAllProps || mergedProps.length <= 8) return mergedProps;
    return mergedProps.slice(0, 8);
  }, [mergedProps, showAllProps]);

  const orderedIndex = isPattern ? ORDERED_PATTERN_INDEX : ORDERED_COMPONENT_INDEX;
  const activeIndex = orderedIndex.findIndex((item) => item.slug === indexEntry.slug);
  const prevEntry: ComponentCatalogIndexEntry | null =
    activeIndex > 0 ? orderedIndex[activeIndex - 1] : null;
  const nextEntry: ComponentCatalogIndexEntry | null =
    activeIndex >= 0 && activeIndex < orderedIndex.length - 1
      ? orderedIndex[activeIndex + 1]
      : null;

  const indexRoute = isPattern
    ? getLocalizedPatternsRoute(locale)
    : getLocalizedComponentsRoute(locale);
  const detailRoute = isPattern
    ? getLocalizedPatternDetailRoute(locale)
    : getLocalizedComponentDetailRoute(locale);
  const componentDetailRoute = getLocalizedComponentDetailRoute(locale);
  const patternDetailRoute = getLocalizedPatternDetailRoute(locale);

  const patternCategoryId = isPattern ? getPatternCategory(indexEntry) : null;
  const componentCategoryId = isPattern ? null : getComponentIndexCategory(indexEntry);
  const categoryId = patternCategoryId ?? componentCategoryId;
  const categoryLabel = patternCategoryId
    ? getPatternCategoryLabel(patternCategoryId, locale)
    : componentCategoryId
      ? getComponentIndexCategoryLabel(componentCategoryId, locale)
      : null;

  const tocItems = React.useMemo(
    () => [
      { id: "preview", label: t("预览", "Preview") },
      { id: "installation", label: t("安装", "Installation") },
      { id: "api", label: "API" },
    ],
    [t]
  );

  const allLabel = isPattern ? t("全部场景", "All Patterns") : t("全部组件", "All Components");
  const pagerFallbackCardCls =
    "tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer select-none flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";
  const relatedChipCls =
    "tone-touch-target tone-focus inline-flex h-8 cursor-pointer select-none items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-sm)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

  const FlagshipComponent = flagshipDemo?.Component;
  const demoCode = flagshipDemo?.source ?? activeDocEntry?.code ?? "";
  const isWaitingForFlagship = needsFlagship && !FlagshipComponent;

  return (
    <DocsShell
      activeSlug={indexEntry.slug}
      mode={isPattern ? "patterns" : "components"}
      onPreloadSlug={preloadCatalogSlug}
      mobileTitle={displayName}
    >
      <article className={CONTENT_DETAIL_COL(isWideStage)}>
        <ContentDetailHeader
          breadcrumb={
            categoryId && categoryLabel ? (
              <PlainLink
                to={indexRoute}
                search={{ cat: categoryId } as never}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="tone-rtl-flip size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span>{categoryLabel}</span>
              </PlainLink>
            ) : undefined
          }
          title={displayName}
          actions={
            <>
              {prevEntry ? (
                <PlainLink
                  to={detailRoute}
                  params={{ name: prevEntry.slug }}
                  onPointerEnter={() => preloadCatalogSlug(prevEntry.slug)}
                  onFocus={() => preloadCatalogSlug(prevEntry.slug)}
                  aria-label={`${t("上一个", "Previous")}: ${t(prevEntry.nameZh, prevEntry.name)}`}
                  className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <ArrowLeft
                    className="tone-rtl-flip size-4"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </PlainLink>
              ) : null}
              {nextEntry ? (
                <PlainLink
                  to={detailRoute}
                  params={{ name: nextEntry.slug }}
                  onPointerEnter={() => preloadCatalogSlug(nextEntry.slug)}
                  onFocus={() => preloadCatalogSlug(nextEntry.slug)}
                  aria-label={`${t("下一个", "Next")}: ${t(nextEntry.nameZh, nextEntry.name)}`}
                  className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <ArrowRight
                    className="tone-rtl-flip size-4"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </PlainLink>
              ) : null}
            </>
          }
          meta={
            <>
              <CopyAiSourcePill
                componentName={indexEntry.name}
                exportName={indexEntry.exportName}
                registryItem={resolvedRegistryItem}
                docPath={verifiedDocPath}
                fallbackCode={demoCode}
                locale={locale}
              />
              {verifiedDocPath ? (
                <a
                  href={verifiedDocPath}
                  target="_blank"
                  rel="noreferrer"
                  className={CATALOG_META_PILL_CLS}
                >
                  <FileText
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                  <span>{resolvedRegistryItem}.md</span>
                </a>
              ) : null}
              <a
                href={manifestItemMeta?.githubUrl ?? GITHUB_TONE_MODULES_URL}
                target="_blank"
                rel="noreferrer"
                className={CATALOG_META_PILL_CLS}
              >
                <Code2
                  aria-hidden="true"
                  className="size-3.5 shrink-0"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span>{t("GitHub 源码", "GitHub")}</span>
              </a>
            </>
          }
        />

        {/* Live Preview & Code Frame */}
        <section id="preview" className="scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]">
          <DocPreviewFrame
            key={indexEntry.slug}
            filename={`${indexEntry.slug}.tsx`}
            code={demoCode}
            locale={locale}
            wide={isWideStage}
          >
            {!isWaitingForFlagship && (FlagshipComponent || activeDocEntry) ? (
              FlagshipComponent ? (
                <FlagshipComponent locale={locale} />
              ) : activeDocEntry ? (
                <div
                  className={`relative isolate flex w-full justify-center ${
                    POPUP_STAGE_SLUGS.has(indexEntry.slug)
                      ? "min-h-[320px] items-start pt-6"
                      : "items-center"
                  }`}
                >
                  {hasGridBackdrop && CenteredHairlineGrid ? <CenteredHairlineGrid /> : null}
                  {activeDocEntry.renderDemo(locale)}
                </div>
              ) : null
            ) : chunkLoadError ? (
              <div
                role="alert"
                className="flex flex-col items-center justify-center gap-3 py-8 text-center"
              >
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {isPattern
                    ? t("场景示例模块加载失败，请重试。", "Failed to load pattern preview.")
                    : t("组件示例模块加载失败，请重试。", "Failed to load component preview.")}
                </p>
                <ToneButton
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setChunkLoadError(false);
                    setRetryCount((c) => c + 1);
                  }}
                >
                  {t("重新加载", "Retry")}
                </ToneButton>
              </div>
            ) : (
              <div
                role="status"
                aria-label={t("加载预览中", "Loading preview")}
                className="tone-skeleton h-24 w-48 rounded-[var(--tone-radius-md)]"
              />
            )}
          </DocPreviewFrame>
        </section>

        {/* Compact Related Links (routes dynamically to /components/$name or /patterns/$name) */}
        {relatedItems.length > 0 ? (
          <div className="tone-no-print flex flex-wrap items-center gap-2">
            <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("相关组件", "Related")}
            </span>
            {relatedItems.map((target) => {
              const targetRoute =
                getCatalogKind(target) === "pattern" ? patternDetailRoute : componentDetailRoute;
              return (
                <PlainLink
                  key={target.slug}
                  to={targetRoute}
                  params={{ name: target.slug }}
                  onPointerEnter={() => preloadCatalogSlug(target.slug)}
                  onFocus={() => preloadCatalogSlug(target.slug)}
                  className={relatedChipCls}
                >
                  <span>{t(target.nameZh, target.name)}</span>
                </PlainLink>
              );
            })}
          </div>
        ) : null}

        {/* Installation */}
        <section
          id="installation"
          className="flex scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)] flex-col gap-3"
        >
          <h2 className={DOC_H2}>{t("安装", "Installation")}</h2>
          <SiteInstallCommand
            registryUrl={registryUrl}
            componentSlug={indexEntry.slug}
            contract={TONE_COMPONENT_CONTRACTS[indexEntry.slug]}
            locale={locale}
          />
        </section>

        {/* API / Props Reference Table */}
        <section
          id="api"
          className="flex scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)] flex-col gap-3"
        >
          <h2 className={DOC_H2}>API</h2>

          <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
            <div className="tone-scrollbar overflow-x-auto">
              <table className="w-full min-w-[540px] border-collapse text-start">
                <thead>
                  <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                    <th scope="col" className="w-[44%] px-4 py-3 font-medium">
                      {t("属性", "Prop")}
                    </th>
                    <th scope="col" className="w-[34%] px-4 py-3 font-medium">
                      {t("类型", "Type")}
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      {t("默认值", "Default")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                  {visibleProps.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-8 text-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                      >
                        {t("暂无可配置属性", "No configurable props documented.")}
                      </td>
                    </tr>
                  ) : (
                    visibleProps.map((prop) => {
                      const desc =
                        prop.descriptionZh && prop.descriptionEn
                          ? tEntry(prop.descriptionZh, prop.descriptionEn)
                          : prop.descriptionEn
                            ? locale === "zh" || locale === "zh-tw"
                              ? resolveManifestPropDescription(locale, prop.descriptionEn)
                              : tEntry(prop.descriptionEn, prop.descriptionEn)
                            : prop.descriptionZh;
                      return (
                        <tr key={prop.name} className="align-top">
                          <td className="px-4 py-3.5">
                            <code className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                              {prop.name}
                              {prop.required ? (
                                <span
                                  aria-label={t("必填", "Required")}
                                  title={t("必填", "Required")}
                                  className="ms-0.5 text-[var(--tone-danger-ink)]"
                                >
                                  *
                                </span>
                              ) : null}
                            </code>
                            {desc ? (
                              <p className="mt-1 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-secondary)]">
                                <InlineText text={desc} />
                              </p>
                            ) : null}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-info-ink)]">
                            {prop.type.includes(" | ") && prop.type.length > 18 ? (
                              <span className="inline-flex flex-wrap gap-x-1 gap-y-0.5">
                                {prop.type.split(" | ").map((member, idx, arr) => (
                                  <span key={`${member}-${idx}`} className="whitespace-nowrap">
                                    {member}
                                    {idx < arr.length - 1 ? " |" : ""}
                                  </span>
                                ))}
                              </span>
                            ) : (
                              prop.type
                            )}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                            {prop.defaultValue ?? "—"}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {mergedProps.length > visibleProps.length || showAllProps ? (
              <div className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllProps((prev) => !prev)}
                  className="tone-touch-target tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  {showAllProps
                    ? t("只看主要属性", "Show core props only")
                    : t("展开全部 {length} 个属性", "Show all {length} props", {
                        length: mergedProps.length,
                      })}
                </button>
              </div>
            ) : null}
          </div>
        </section>

        <ContentPrevNextNav
          ariaLabel={
            isPattern
              ? t("上一个 / 下一个场景", "Pattern pagination")
              : t("上一个 / 下一个组件", "Component pagination")
          }
          prev={
            prevEntry
              ? {
                  label: t("上一个", "Previous"),
                  title: t(prevEntry.nameZh, prevEntry.name),
                  to: detailRoute,
                  params: { name: prevEntry.slug },
                  onPointerEnter: () => preloadCatalogSlug(prevEntry.slug),
                  onFocus: () => preloadCatalogSlug(prevEntry.slug),
                }
              : undefined
          }
          next={
            nextEntry
              ? {
                  label: t("下一个", "Next"),
                  title: t(nextEntry.nameZh, nextEntry.name),
                  to: detailRoute,
                  params: { name: nextEntry.slug },
                  onPointerEnter: () => preloadCatalogSlug(nextEntry.slug),
                  onFocus: () => preloadCatalogSlug(nextEntry.slug),
                }
              : undefined
          }
          prevFallback={
            <PlainLink to={indexRoute} className={`${pagerFallbackCardCls} items-start text-start`}>
              <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                {t("返回", "Back")}
              </span>
              <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {allLabel}
              </span>
            </PlainLink>
          }
          nextFallback={
            <PlainLink to={indexRoute} className={`${pagerFallbackCardCls} items-end text-end`}>
              <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                {t("返回", "Back")}
              </span>
              <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                {allLabel}
              </span>
            </PlainLink>
          }
        />
      </article>

      {/* Right Sticky On-This-Page TOC (omitted on wideStage workbenches for spacious layout) */}
      {!isWideStage ? <DocsToc items={tocItems} locale={locale} /> : null}
    </DocsShell>
  );
}
