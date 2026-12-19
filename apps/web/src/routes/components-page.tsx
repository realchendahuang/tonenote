import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSheet } from "@registry/systems/brands/tone/modules/ui/sheet";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { Link } from "@tanstack/react-router";
import { TONE_COMPONENT_CONTRACTS, type Locale } from "@tonenote/core";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  FileText,
  Grid2x2,
  LayoutList,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_CATEGORIES,
  findComponentIndexEntry,
  matchesComponentIndexQuery,
  type CatalogChunkId,
  type ComponentCatalogIndexEntry,
  type ComponentCategoryId,
} from "@/components/docs/catalog-index";
import type { ComponentDocEntry } from "@/components/docs/catalog/types";
import { SiteInstallCommand } from "@/components/site/code";
import { DocPreviewFrame, DocsShell, DocsToc } from "@/components/site/docs-shell";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { PlainLink } from "@/components/site/plain-link";
import { copyTextWithFallback } from "@/components/system/system-stage-primitives";
import {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  ensureContentLocale,
  hasLoadedContentDictionary,
  needsContentLocale,
  useLocaleCopy,
} from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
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
      tempo?: boolean;
      Component: React.ComponentType<{ locale: Locale }>;
    }
  >;
}

const FLAGSHIP_DEMO_SLUGS = new Set<string>([
  ...LIQUID_GLASS_SHOWCASE.map((item) => item.slug),
  "badge",
  "table",
]);

const catalogChunkCache = new Map<CatalogChunkId, Promise<readonly ComponentDocEntry[]>>();
const resolvedCatalogChunks = new Map<CatalogChunkId, readonly ComponentDocEntry[]>();
const resolvedCatalogBySlug = new Map<string, ComponentDocEntry>();
let flagshipDemosPromise: Promise<FlagshipDemosModule> | null = null;
let resolvedFlagshipDemos: FlagshipDemosModule | null = null;

type SpecimenBentoWallComponent = React.ComponentType<{
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}>;
let specimenBentoWallPromise: Promise<SpecimenBentoWallComponent> | null = null;
let resolvedSpecimenBentoWall: SpecimenBentoWallComponent | null = null;

function loadSpecimenBentoWall(): Promise<SpecimenBentoWallComponent> {
  if (resolvedSpecimenBentoWall) return Promise.resolve(resolvedSpecimenBentoWall);
  if (!specimenBentoWallPromise) {
    specimenBentoWallPromise = import("@/components/docs/specimen-bento-wall")
      .then((m) => {
        resolvedSpecimenBentoWall = m.SpecimenBentoWall;
        return m.SpecimenBentoWall;
      })
      .catch((err) => {
        specimenBentoWallPromise = null;
        throw err;
      });
  }
  return specimenBentoWallPromise;
}

const LazySpecimenBentoWall = React.lazy(() =>
  loadSpecimenBentoWall().then((comp) => ({ default: comp }))
);

function SyncFirstSpecimenBentoWall(props: {
  locale: Locale;
  onPreloadSlug?: (slug: string) => void;
}) {
  if (resolvedSpecimenBentoWall) {
    const SyncWall = resolvedSpecimenBentoWall;
    return <SyncWall {...props} />;
  }
  return (
    <React.Suspense fallback={<div aria-hidden="true" className="min-h-[420px] w-full" />}>
      <LazySpecimenBentoWall {...props} />
    </React.Suspense>
  );
}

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

function loadCatalogChunk(chunk: CatalogChunkId): Promise<readonly ComponentDocEntry[]> {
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

function preloadComponentSlug(slug: string): void {
  const entry = findComponentIndexEntry(slug);
  if (!entry) return;
  void loadCatalogChunk(entry.chunk).catch(() => {});
  if (FLAGSHIP_DEMO_SLUGS.has(entry.slug) || GRID_BACKDROP_SLUGS.has(entry.slug)) {
    void loadFlagshipDemosModule().catch(() => {});
  }
}

export async function preloadComponentsPrerenderData(slug?: string): Promise<void> {
  if (!slug) {
    await loadSpecimenBentoWall();
    return;
  }
  const entry = findComponentIndexEntry(slug);
  if (!entry) return;
  const tasks: Promise<unknown>[] = [loadCatalogChunk(entry.chunk)];
  if (FLAGSHIP_DEMO_SLUGS.has(entry.slug) || GRID_BACKDROP_SLUGS.has(entry.slug)) {
    tasks.push(loadFlagshipDemosModule());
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
]);

const RELATED_COMPONENTS: Record<string, readonly RelatedTarget[]> = {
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

function resolveRelatedComponents(slug: string): readonly ComponentCatalogIndexEntry[] {
  const entries: ComponentCatalogIndexEntry[] = [];
  for (const item of RELATED_COMPONENTS[slug] ?? []) {
    if (item.slug === slug) continue;
    const found = findComponentIndexEntry(item.slug);
    if (found) entries.push(found);
  }
  return entries;
}

/* ==========================================================================
 * Manifest Props Merger
 * ========================================================================== */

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

interface ToneManifestPayload {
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

/* ==========================================================================
 * /components Index Gallery
 * ========================================================================== */

/**
 * A tile's demo is put up when the tile nears the screen, so the page stays
 * still while it arrives and the tiles below it do not move.
 */
function LiveTileStage({
  ready = true,
  onReveal,
  children,
  className,
}: {
  ready?: boolean;
  onReveal?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [shown, setShown] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const onRevealRef = React.useRef(onReveal);
  onRevealRef.current = onReveal;
  const motionMode = useToneMotionMode();
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      onRevealRef.current?.();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          onRevealRef.current?.();
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {shown ? (
        ready ? (
          <motion.div
            key="live-tile-ready"
            initial={motionMode === "instant" ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={fadeTransition}
            className="flex w-full max-w-full items-center justify-center"
          >
            {children}
          </motion.div>
        ) : (
          children
        )
      ) : null}
    </div>
  );
}

const DOC_H2 =
  "scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)] pt-6 text-[length:var(--tone-text-xl-plus)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]";

const META_PILL_CLS =
  "tone-touch-target tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]";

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
  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      disabled={loading}
      aria-busy={loading || undefined}
      className={META_PILL_CLS}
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
      <span>
        {loading
          ? t("正在复制…", "Copying…")
          : done
            ? t("已复制", "Copied")
            : failed
              ? t("复制失败", "Copy failed")
              : t("复制给 AI", "Copy for AI")}
      </span>
    </button>
  );
}

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const VALID_CATEGORY_IDS = React.useMemo(
    () => new Set<string>(COMPONENT_CATEGORIES.map((c) => c.id)),
    []
  );

  const readFiltersFromUrl = React.useCallback(() => {
    if (typeof window === "undefined") {
      return {
        q: "",
        cat: "all" as "all" | ComponentCategoryId,
        view: "preview" as "preview" | "index",
      };
    }
    const params = new URLSearchParams(window.location.search);
    const rawQ = params.get("q") ?? "";
    const rawCat = params.get("cat") ?? "all";
    const rawView = params.get("view") ?? "preview";
    return {
      q: rawQ,
      cat: (VALID_CATEGORY_IDS.has(rawCat) ? rawCat : "all") as "all" | ComponentCategoryId,
      view: (rawView === "index" ? "index" : "preview") as "preview" | "index",
    };
  }, [VALID_CATEGORY_IDS]);

  const [query, setQuery] = React.useState(() => readFiltersFromUrl().q);
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentCategoryId>(
    () => readFiltersFromUrl().cat
  );
  const [viewMode, setViewMode] = React.useState<"preview" | "index">(
    () => readFiltersFromUrl().view
  );
  const [, setChunkVersion] = React.useState(0);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (selectedCategory !== "all") url.searchParams.set("cat", selectedCategory);
    else url.searchParams.delete("cat");
    if (viewMode !== "preview") url.searchParams.set("view", viewMode);
    else url.searchParams.delete("view");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [query, selectedCategory, viewMode]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = () => {
      const next = readFiltersFromUrl();
      setQuery(next.q);
      setSelectedCategory(next.cat);
      setViewMode(next.view);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [readFiltersFromUrl]);

  React.useEffect(() => {
    document.title = t("组件 ｜ Tone UI", "Components — Tone UI");
  }, [t]);

  const visibleCategories = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_CATALOG_INDEX.filter((item) => item.category === cat.id).length,
    })).filter((g) => g.total > 0);
  }, []);

  const filteredGroups = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return COMPONENT_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = COMPONENT_CATALOG_INDEX.filter(
          (item) =>
            item.category === cat.id &&
            (matchesComponentIndexQuery(item, query) ||
              (normalizedQuery.length > 0 &&
                t(item.nameZh, item.name).toLowerCase().includes(normalizedQuery)))
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [query, selectedCategory, t]);

  const mountedRef = React.useRef(true);
  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureChunkLoaded = React.useCallback(
    (chunk: CatalogChunkId) => {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (needsContentLocale(locale) && !hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
      if (resolvedCatalogChunks.has(chunk)) return;
      void loadCatalogChunk(chunk)
        .then(() => {
          if (mountedRef.current) {
            setChunkVersion((v) => v + 1);
          }
        })
        .catch(() => {});
    },
    [locale]
  );

  React.useEffect(() => {
    if (!needsContentLocale(locale)) return;
    for (const chunk of resolvedCatalogChunks.keys()) {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (!hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
    }
  }, [locale]);

  // Only eagerly load chunks when the user narrows to a specific category or search query;
  // in default "All" preview mode, chunks load lazily as tiles enter the viewport via LiveTileStage.
  const activeFilteredChunks = React.useMemo(() => {
    if (viewMode !== "preview") return [] as CatalogChunkId[];
    if (selectedCategory === "all" && !query.trim()) {
      return [] as CatalogChunkId[];
    }
    const seen = new Set<CatalogChunkId>();
    for (const group of filteredGroups) {
      for (const item of group.items) {
        seen.add(item.chunk);
      }
    }
    return Array.from(seen);
  }, [filteredGroups, query, selectedCategory, viewMode]);

  React.useEffect(() => {
    for (const chunk of activeFilteredChunks) {
      ensureChunkLoaded(chunk);
    }
  }, [activeFilteredChunks, ensureChunkLoaded]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters = Boolean(query.trim()) || selectedCategory !== "all";

  const scrollCatalogTopIfPast = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("system-catalog");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 110) {
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant";
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const handleCategoryChange = (next: "all" | ComponentCategoryId) => {
    setSelectedCategory(next);
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  return (
    <DocsShell onPreloadSlug={preloadComponentSlug}>
      <div className="min-w-0 flex-1">
        <article className="mx-auto flex w-full max-w-[1040px] min-w-0 flex-col gap-5 py-6 md:py-7">
          {/* Restrained Single-Row Header: Title + Search + Preview/Index Switch + For AI */}
          <header className="flex flex-col gap-3 border-b border-[var(--tone-border)] pb-3.5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-baseline gap-2.5">
              <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(36px*var(--tone-font-scale,1))]">
                {t("组件", "Components")}
              </h1>
              <span className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {matchedCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="w-full min-w-0 sm:w-52">
                <ToneInput
                  locale={locale}
                  type="search"
                  size="sm"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onClear={() => setQuery("")}
                  clearable
                  leadingIcon={
                    <Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  }
                  placeholder={t("搜索组件…", "Search…")}
                  aria-label={t("搜索组件", "Search components")}
                />
              </div>

              <ToneSegmentedControl<"preview" | "index">
                ariaLabel={t("展示方式", "View mode")}
                size="sm"
                value={viewMode}
                onChange={setViewMode}
                options={[
                  {
                    value: "preview",
                    label: t("预览", "Preview"),
                    icon: <Grid2x2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  },
                  {
                    value: "index",
                    label: t("索引", "Index"),
                    icon: <LayoutList className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                  },
                ]}
              />

              <PlainLink to={getLocalizedAiRoute(locale)} className={META_PILL_CLS}>
                <span>{t("给 AI 用", "For AI")}</span>
              </PlainLink>
            </div>
          </header>

          {/* First-Screen Poster-Grade Interactive Specimen Wall */}
          {viewMode === "preview" && !hasActiveFilters ? (
            <SyncFirstSpecimenBentoWall locale={locale} onPreloadSlug={preloadComponentSlug} />
          ) : null}

          {/* Sticky Category Switcher — Restrained Overlay Glass Bar on Scroll */}
          <div className="tone-glass-bar sticky top-[calc(4rem+var(--tone-safe-top)+8px)] z-[var(--tone-z-sticky)] flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] px-2.5 py-1.5">
            <div className="max-w-full min-w-0 flex-1">
              <ToneSegmentedControl<"all" | ComponentCategoryId>
                ariaLabel={t("组件分类", "Component categories")}
                size="sm"
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="tone-no-scrollbar tone-scroll-fade-r max-w-full flex-nowrap overflow-x-auto py-0.5 pe-6 sm:flex-wrap sm:overflow-visible sm:[mask-image:none] sm:pe-0"
                options={[
                  { value: "all", label: t("全部", "All") },
                  ...visibleCategories.map(({ category, total }) => ({
                    value: category.id,
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span>{t(category.labelZh, category.labelEn)}</span>
                        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {total}
                        </span>
                      </span>
                    ),
                  })),
                ]}
              />
            </div>

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="tone-touch-target tone-focus tone-pressable ms-auto inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                <span>{t("重置", "Reset")}</span>
              </button>
            ) : null}
          </div>

          {/* Clean Catalog Grid */}
          <section
            id="system-catalog"
            aria-label={t("组件目录", "Component catalog")}
            className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)]"
          >
            {matchedCount === 0 ? (
              <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] px-6 py-14 text-center text-sm text-[var(--tone-ink-muted)]">
                <p>{t("没有匹配的组件", "No matching components")}</p>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    {t("重置筛选", "Reset filters")}
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="space-y-9">
                {filteredGroups.map(({ category, items }) => (
                  <div key={category.id} className="min-w-0 space-y-3">
                    <div className="flex items-baseline justify-between border-b border-[var(--tone-border)] pb-2.5">
                      <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t(category.labelZh, category.labelEn)}
                      </h2>
                      <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {items.length}
                      </span>
                    </div>

                    {viewMode === "index" ? (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item, idx) => (
                          <Link
                            key={item.slug}
                            to={detailRoute}
                            params={{ name: item.slug }}
                            onPointerEnter={() => preloadComponentSlug(item.slug)}
                            onFocus={() => preloadComponentSlug(item.slug)}
                            className="tone-card tone-hover-card tone-focus group flex min-w-0 items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--tone-bg-subtle)]"
                          >
                            <div className="flex min-w-0 items-baseline gap-2.5">
                              <span className="tone-tabular shrink-0 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                                {t(item.nameZh, item.name)}
                              </span>
                            </div>
                            <ArrowRight
                              className="tone-rtl-flip size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => {
                          const docEntry = resolvedCatalogBySlug.get(item.slug);
                          return (
                            <article
                              key={item.slug}
                              className="tone-card tone-hover-card group flex min-w-0 flex-col overflow-hidden"
                            >
                              <LiveTileStage
                                ready={Boolean(docEntry)}
                                onReveal={() => ensureChunkLoaded(item.chunk)}
                                className="relative flex min-h-[184px] w-full flex-1 items-center justify-center bg-[var(--tone-bg-stage)] px-5 py-6"
                              >
                                {docEntry ? (
                                  docEntry.renderThumbnail ? (
                                    docEntry.renderThumbnail(locale)
                                  ) : (
                                    docEntry.renderDemo(locale)
                                  )
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    className="tone-skeleton h-16 w-32 rounded-[var(--tone-radius-md)]"
                                  />
                                )}
                              </LiveTileStage>

                              <Link
                                to={detailRoute}
                                params={{ name: item.slug }}
                                onPointerEnter={() => preloadComponentSlug(item.slug)}
                                onFocus={() => preloadComponentSlug(item.slug)}
                                className="tone-focus group/link flex min-h-[44px] items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] px-4 py-3 transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-subtle)]"
                              >
                                <span className="flex min-w-0 items-baseline gap-2">
                                  <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                                    {t(item.nameZh, item.name)}
                                  </span>
                                  {locale !== "en" ? (
                                    <span className="hidden truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink-muted)] sm:inline">
                                      {item.name}
                                    </span>
                                  ) : null}
                                </span>
                                <ArrowRight
                                  className="tone-rtl-flip size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover/link:translate-x-0.5 group-hover/link:text-[var(--tone-ink)]"
                                  strokeWidth={1.5}
                                  absoluteStrokeWidth
                                />
                              </Link>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </article>
      </div>
    </DocsShell>
  );
}

function UnknownComponentView({ slug, locale }: { slug: string; locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  React.useEffect(() => {
    document.title = t("未找到组件 ｜ Tone UI", "Component Not Found — Tone UI");
  }, [t]);

  return (
    <DocsShell>
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-6 py-20">
          <p className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-faint)]">
            404
          </p>
          <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
            {t("没有找到该组件", "Component not found")}
          </h1>
          <p className="mt-2 font-mono text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            /components/{slug}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PlainLink
              to={getLocalizedComponentsRoute(locale)}
              className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {t("浏览全部组件", "All Components")}
            </PlainLink>
            <PlainLink
              to={getLocalizedSystemRoute(locale)}
              className="tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {t("设计系统", "Design System")}
            </PlainLink>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  const { locale } = useGallery();
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  const indexEntry = findComponentIndexEntry(initialComponent);
  if (!indexEntry) {
    return <UnknownComponentView slug={initialComponent} locale={locale} />;
  }
  return <ComponentDetailView entry={indexEntry} />;
}

/* ==========================================================================
 * Component Detail View — Exact liquidglass.onemorethink.dev DocArticle Layout
 * ========================================================================== */

function ComponentDetailView({ entry: indexEntry }: { entry: ComponentCatalogIndexEntry }) {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const entrySection = CATALOG_CHUNK_TO_CONTENT_SECTION[indexEntry.chunk];
  const tEntry = useLocaleCopy(entrySection, locale);
  const displayName = t(indexEntry.nameZh, indexEntry.name);

  const relatedComponents = React.useMemo(
    () => resolveRelatedComponents(indexEntry.slug),
    [indexEntry.slug]
  );
  const hasGridBackdrop = GRID_BACKDROP_SLUGS.has(indexEntry.slug);

  const [query, setQuery] = React.useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = React.useState(false);
  const [collapsedCats, setCollapsedCats] = React.useState<Record<string, boolean>>({});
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
    setCollapsedCats((prev) =>
      prev[indexEntry.category] ? { ...prev, [indexEntry.category]: false } : prev
    );
  }, [indexEntry.category, indexEntry.slug]);

  React.useEffect(() => {
    document.title = t("{nameZh} — 组件 ｜ Tone UI", "{name} — Components | Tone UI", {
      name: displayName,
      nameZh: displayName,
    });
  }, [displayName, t]);

  // Synchronously resolve cached catalog chunks so View Transitions never flash a skeleton.
  // Only flagship showcase components block on `liquid-demos.tsx`.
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

  // Enrich props & verified doc/GitHub links from cached /r/tone/manifest.json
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
      const hasDesc = Boolean(p.descriptionZh || p.descriptionEn);
      if (hasDesc && p.required) return 0;
      if (hasDesc) return 1;
      if (p.required) return 2;
      return 3;
    };
    return [...raw].sort((a, b) => rank(a) - rank(b));
  }, [activeDocEntry, manifestEntry]);

  const visibleProps = React.useMemo(() => {
    if (showAllProps || mergedProps.length <= 8) return mergedProps;
    const described = mergedProps.filter((p) => Boolean(p.descriptionZh || p.descriptionEn));
    if (described.length > 8) {
      return described;
    }
    return mergedProps.slice(0, 8);
  }, [mergedProps, showAllProps]);

  const mobileGroups = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return COMPONENT_CATEGORIES.map((category) => ({
      category,
      items: COMPONENT_CATALOG_INDEX.filter(
        (item) =>
          item.category === category.id &&
          (matchesComponentIndexQuery(item, query) ||
            (normalizedQuery.length > 0 &&
              t(item.nameZh, item.name).toLowerCase().includes(normalizedQuery)))
      ),
    })).filter((g) => g.items.length > 0);
  }, [query, t]);

  const activeIndex = COMPONENT_CATALOG_INDEX.findIndex((item) => item.slug === indexEntry.slug);
  const prevEntry: ComponentCatalogIndexEntry | null =
    activeIndex > 0 ? COMPONENT_CATALOG_INDEX[activeIndex - 1] : null;
  const nextEntry: ComponentCatalogIndexEntry | null =
    activeIndex >= 0 && activeIndex < COMPONENT_CATALOG_INDEX.length - 1
      ? COMPONENT_CATALOG_INDEX[activeIndex + 1]
      : null;

  const indexRoute = getLocalizedComponentsRoute(locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const toggleCategory = (id: string) => {
    setCollapsedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const tocItems = React.useMemo(
    () => [
      { id: "preview", label: t("预览", "Preview") },
      { id: "installation", label: t("安装", "Installation") },
      { id: "api", label: "API" },
    ],
    [t]
  );

  const renderMobileNav = (onSelectItem?: () => void) => (
    <div className="min-w-0 space-y-4">
      <ToneInput
        locale={locale}
        type="search"
        size="sm"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onClear={() => setQuery("")}
        clearable
        leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
        placeholder={t("搜索组件…", "Search components…")}
        aria-label={t("搜索组件", "Search components")}
      />

      <PlainLink
        to={indexRoute}
        onClick={onSelectItem}
        className="tone-focus flex min-h-[40px] items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Grid2x2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          <span>{t("全部组件", "All Components")}</span>
        </span>
      </PlainLink>

      <nav aria-label={t("组件目录", "Component catalog")} className="space-y-2">
        {mobileGroups.length === 0 ? (
          <div className="space-y-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-6 text-center text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
            <p>{t("没有匹配的组件", "No matching components")}</p>
            <ToneButton size="sm" variant="secondary" onClick={() => setQuery("")}>
              {t("清除搜索", "Clear search")}
            </ToneButton>
          </div>
        ) : (
          mobileGroups.map(({ category, items }) => {
            const isCollapsed = !query.trim() && (collapsedCats[category.id] ?? false);
            return (
              <div key={category.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  className="tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-2 py-1 text-left text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-muted)]"
                >
                  <span>{t(category.labelZh, category.labelEn)}</span>
                  <ChevronDown
                    className={`size-3 transition-transform duration-[var(--tone-dur-micro)] ${isCollapsed ? "-rotate-90" : ""}`}
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </button>

                <ToneCollapse open={!isCollapsed}>
                  <ul className="space-y-0.5 pt-0.5">
                    {items.map((item) => {
                      const active = item.slug === indexEntry.slug;
                      return (
                        <li key={item.slug}>
                          <Link
                            to={detailRoute}
                            params={{ name: item.slug }}
                            activeOptions={{ exact: true }}
                            onClick={onSelectItem}
                            onPointerEnter={() => preloadComponentSlug(item.slug)}
                            onFocus={() => preloadComponentSlug(item.slug)}
                            aria-current={active ? "page" : undefined}
                            className={`tone-focus flex items-center rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-[length:var(--tone-text-caption)] transition-colors duration-[var(--tone-dur-micro)] ${
                              active
                                ? "tone-nav-item-active"
                                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                            }`}
                          >
                            <span className="truncate">{t(item.nameZh, item.name)}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </ToneCollapse>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );

  const FlagshipComponent = flagshipDemo?.Component;
  const demoCode = flagshipDemo?.source ?? activeDocEntry?.code ?? "";
  const isWaitingForFlagship = needsFlagship && !FlagshipComponent;

  return (
    <DocsShell activeSlug={indexEntry.slug} onPreloadSlug={preloadComponentSlug}>
      <div className="flex min-w-0 flex-1 gap-12">
        <article className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-8 md:py-14">
          {/* Mobile Component Switcher Bar + Drawer Sheet */}
          <div className="tone-no-print flex max-w-full min-w-0 items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="tone-focus tone-pressable flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-left text-[length:var(--tone-text-caption)]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <SlidersHorizontal
                  className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="truncate font-medium text-[var(--tone-ink)]">{displayName}</span>
              </span>
              <ChevronDown
                className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </button>

            <PlainLink
              to={indexRoute}
              aria-label={t("全部组件", "All components")}
              className="tone-focus tone-pressable inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Grid2x2 className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </PlainLink>

            <ToneSheet
              open={mobileSheetOpen}
              onClose={() => setMobileSheetOpen(false)}
              side="bottom"
              title={t("组件目录", "Components")}
              locale={locale}
            >
              <div className="pb-6">{renderMobileNav(() => setMobileSheetOpen(false))}</div>
            </ToneSheet>
          </div>

          {/* Editorial Doc Header */}
          <header className="flex flex-col gap-3 pb-2">
            <div className="flex items-center justify-between gap-4">
              <h1 className="tone-display-heading text-[length:calc(36px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(40px*var(--tone-font-scale,1))]">
                {displayName}
              </h1>

              <div className="tone-no-print flex shrink-0 items-center gap-1">
                {prevEntry && (
                  <PlainLink
                    to={detailRoute}
                    params={{ name: prevEntry.slug }}
                    onPointerEnter={() => preloadComponentSlug(prevEntry.slug)}
                    onFocus={() => preloadComponentSlug(prevEntry.slug)}
                    aria-label={`${t("上一个", "Previous")}: ${t(prevEntry.nameZh, prevEntry.name)}`}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ArrowLeft
                      className="tone-rtl-flip size-4"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </PlainLink>
                )}
                {nextEntry && (
                  <PlainLink
                    to={detailRoute}
                    params={{ name: nextEntry.slug }}
                    onPointerEnter={() => preloadComponentSlug(nextEntry.slug)}
                    onFocus={() => preloadComponentSlug(nextEntry.slug)}
                    aria-label={`${t("下一个", "Next")}: ${t(nextEntry.nameZh, nextEntry.name)}`}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ArrowRight
                      className="tone-rtl-flip size-4"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </PlainLink>
                )}
              </div>
            </div>

            <div className="tone-no-print -ms-2 flex flex-wrap items-center gap-x-2 gap-y-1">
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
                  className={META_PILL_CLS}
                >
                  <FileText
                    aria-hidden="true"
                    className="size-3.5 shrink-0"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                  <span>{resolvedRegistryItem}.md</span>
                  <ArrowUpRight
                    className="size-3 opacity-70"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </a>
              ) : null}
              <a
                href={manifestItemMeta?.githubUrl ?? GITHUB_TONE_MODULES_URL}
                target="_blank"
                rel="noreferrer"
                className={META_PILL_CLS}
              >
                <Code2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
                <span>{t("GitHub 源码", "GitHub")}</span>
                <ArrowUpRight className="size-3 opacity-70" strokeWidth={1.5} absoluteStrokeWidth />
              </a>
            </div>
          </header>

          {/* Live Preview & Code Frame */}
          <section id="preview" className="scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]">
            <DocPreviewFrame
              key={indexEntry.slug}
              filename={`${indexEntry.slug}.tsx`}
              code={demoCode}
              locale={locale}
              tempo={flagshipDemo?.tempo}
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
                    {t("组件示例模块加载失败，请重试。", "Failed to load component preview.")}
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

          {/* Compact Related Components Links */}
          {relatedComponents.length > 0 ? (
            <div className="tone-no-print flex flex-wrap items-center gap-2">
              {relatedComponents.map((target) => (
                <PlainLink
                  key={target.slug}
                  to={detailRoute}
                  params={{ name: target.slug }}
                  onPointerEnter={() => preloadComponentSlug(target.slug)}
                  onFocus={() => preloadComponentSlug(target.slug)}
                  className={META_PILL_CLS}
                >
                  <span>{t(target.nameZh, target.name)}</span>
                  <ArrowRight
                    className="tone-rtl-flip size-3"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </PlainLink>
              ))}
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
                          {t("此组件暂无可配置属性", "No configurable props documented.")}
                        </td>
                      </tr>
                    ) : (
                      visibleProps.map((prop) => {
                        const desc =
                          prop.descriptionZh && prop.descriptionEn
                            ? tEntry(prop.descriptionZh, prop.descriptionEn)
                            : prop.descriptionEn
                              ? tEntry(prop.descriptionEn, prop.descriptionEn)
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
                                  {desc}
                                </p>
                              ) : null}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] text-[var(--tone-info-ink)]">
                              {prop.type}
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
                    className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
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

          {/* Prev / Next Editorial Pagination Cards */}
          <nav
            aria-label={t("上一个 / 下一个组件", "Component pagination")}
            className="tone-no-print mt-7 grid grid-cols-2 gap-3 text-[length:var(--tone-text-caption)]"
          >
            {prevEntry ? (
              <PlainLink
                to={detailRoute}
                params={{ name: prevEntry.slug }}
                onPointerEnter={() => preloadComponentSlug(prevEntry.slug)}
                onFocus={() => preloadComponentSlug(prevEntry.slug)}
                className="tone-focus tone-hover-card flex min-w-0 flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 hover:bg-[var(--tone-bg-subtle)]"
              >
                <span className="flex items-center gap-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                  <ArrowLeft
                    className="tone-rtl-flip size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                  <span>{t("上一个", "Previous")}</span>
                </span>
                <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t(prevEntry.nameZh, prevEntry.name)}
                </span>
              </PlainLink>
            ) : (
              <PlainLink
                to={indexRoute}
                className="tone-focus tone-hover-card flex min-w-0 flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 hover:bg-[var(--tone-bg-subtle)]"
              >
                <span className="flex items-center gap-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                  <ArrowLeft
                    className="tone-rtl-flip size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                  <span>{t("返回", "Back")}</span>
                </span>
                <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t("全部组件", "All components")}
                </span>
              </PlainLink>
            )}

            {nextEntry ? (
              <PlainLink
                to={detailRoute}
                params={{ name: nextEntry.slug }}
                onPointerEnter={() => preloadComponentSlug(nextEntry.slug)}
                onFocus={() => preloadComponentSlug(nextEntry.slug)}
                className="tone-focus tone-hover-card flex min-w-0 flex-col items-end gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-end hover:bg-[var(--tone-bg-subtle)]"
              >
                <span className="flex items-center gap-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
                  <span>{t("下一个", "Next")}</span>
                  <ArrowRight
                    className="tone-rtl-flip size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </span>
                <span className="truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {t(nextEntry.nameZh, nextEntry.name)}
                </span>
              </PlainLink>
            ) : (
              <span />
            )}
          </nav>
        </article>

        {/* Right Sticky On-This-Page TOC */}
        <DocsToc items={tocItems} locale={locale} />
      </div>
    </DocsShell>
  );
}
