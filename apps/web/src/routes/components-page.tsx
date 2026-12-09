import { ToneSheet } from "@registry/systems/brands/tone/modules/ui/sheet";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import {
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
  Sparkles,
  X,
} from "lucide-react";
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
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

interface RelatedTarget {
  slug: string;
  label: string;
}

type LocaleProviderComponent = React.ComponentType<{
  locale?: "zh" | "en";
  children: React.ReactNode;
}>;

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

const catalogChunkCache = new Map<CatalogChunkId, Promise<readonly ComponentDocEntry[]>>();
let fullCatalogMapPromise: Promise<Map<string, ComponentDocEntry>> | null = null;
let flagshipDemosPromise: Promise<FlagshipDemosModule> | null = null;
let primitivesLocaleProviderPromise: Promise<LocaleProviderComponent> | null = null;

function loadCatalogChunk(chunk: CatalogChunkId): Promise<readonly ComponentDocEntry[]> {
  let promise = catalogChunkCache.get(chunk);
  if (!promise) {
    switch (chunk) {
      case "core":
        promise = import("@/components/docs/catalog/core-entries").then((m) => m.CORE_ENTRIES);
        break;
      case "form":
        promise = import("@/components/docs/catalog/form-entries").then((m) => m.FORM_ENTRIES);
        break;
      case "overlay":
        promise = import("@/components/docs/catalog/overlay-entries").then(
          (m) => m.OVERLAY_ENTRIES
        );
        break;
      case "navigation":
        promise = import("@/components/docs/catalog/navigation-entries").then(
          (m) => m.NAVIGATION_ENTRIES
        );
        break;
      case "feedback":
        promise = import("@/components/docs/catalog/feedback-entries").then(
          (m) => m.FEEDBACK_ENTRIES
        );
        break;
      case "data":
        promise = import("@/components/docs/catalog/data-entries").then((m) => m.DATA_ENTRIES);
        break;
      case "patterns":
        promise = import("@/components/docs/catalog/patterns-entries").then(
          (m) => m.PATTERNS_ENTRIES
        );
        break;
      case "ai":
        promise = import("@/components/docs/catalog/ai-entries").then((m) => m.AI_ENTRIES);
        break;
      case "fluid-mobile":
        promise = import("@/components/docs/catalog/fluid-mobile-entries").then(
          (m) => m.FLUID_MOBILE_ENTRIES
        );
        break;
      case "editorial-blocks":
        promise = import("@/components/docs/catalog/editorial-blocks-entries").then(
          (m) => m.EDITORIAL_BLOCKS_ENTRIES
        );
        break;
    }
    catalogChunkCache.set(chunk, promise);
  }
  return promise;
}

function loadFullCatalogMap(): Promise<Map<string, ComponentDocEntry>> {
  if (!fullCatalogMapPromise) {
    fullCatalogMapPromise = import("@/components/docs/component-catalog").then(
      (m) => new Map(m.COMPONENT_CATALOG.map((entry) => [entry.slug, entry]))
    );
  }
  return fullCatalogMapPromise;
}

function loadFlagshipDemosModule(): Promise<FlagshipDemosModule> {
  if (!flagshipDemosPromise) {
    flagshipDemosPromise = import("@/components/site/liquid-demos").then((m) => ({
      CenteredHairlineGrid: m.CenteredHairlineGrid,
      FLAGSHIP_LIQUID_DEMOS: m.FLAGSHIP_LIQUID_DEMOS,
    }));
  }
  return flagshipDemosPromise;
}

function loadPrimitivesLocaleProvider(): Promise<LocaleProviderComponent> {
  if (!primitivesLocaleProviderPromise) {
    primitivesLocaleProviderPromise = import("@registry/systems/brands/tone/primitives").then(
      (m) => m.ToneLocaleProvider
    );
  }
  return primitivesLocaleProviderPromise;
}

let cachedManifestValue: ToneManifestPayload | null = null;
let cachedManifestPromise: Promise<ToneManifestPayload | null> | null = null;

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
  "liquid-action-button",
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

function resolveRelatedComponents(slug: string): readonly RelatedTarget[] {
  return (RELATED_COMPONENTS[slug] ?? []).filter(
    (item) => item.slug !== slug && Boolean(findComponentIndexEntry(item.slug))
  );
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
function LiveTileStage({ children, className }: { children: React.ReactNode; className?: string }) {
  const [shown, setShown] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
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
      {shown ? children : null}
    </div>
  );
}

const DOC_H2 =
  "scroll-mt-24 pt-6 text-[length:var(--text-title)] font-semibold tracking-[-0.02em] text-[var(--site-fg)]";

const META_PILL_CLS =
  "press inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--site-border)] bg-[var(--site-bg)] px-2.5 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]";

const GITHUB_TONE_MODULES_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone/modules";

function CopyAiSourcePill({
  componentName,
  exportName,
  registryItem,
  docPath,
  fallbackCode,
  isZh,
}: {
  componentName: string;
  exportName: string;
  registryItem: string;
  docPath: string | null;
  fallbackCode: string;
  isZh: boolean;
}) {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done">("idle");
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
          payload = isZh
            ? `请严格基于以下 Tone UI ${componentName}（${exportName}）最新组件文档与源码实现当前界面，并遵循 ${origin}/packs/tone/SKILL.md 中的视觉与交互红线：\n\n${md}`
            : `Implement this UI using the exact Tone UI ${componentName} (${exportName}) documentation and source below, following ${origin}/packs/tone/SKILL.md:\n\n${md}`;
        }
      } catch {
        // Fall back to prompt + inline demo code below.
      }
    }

    if (!payload) {
      const refLine = docPath
        ? isZh
          ? `2. 完整文档与源码：${origin}${docPath}`
          : `2. Docs & Source: ${origin}${docPath}`
        : isZh
          ? `2. 组件索引与源码包：${origin}/r/tone/llms.txt · ${origin}/r/tone/${registryItem}.json`
          : `2. Component index & registry item: ${origin}/r/tone/llms.txt · ${origin}/r/tone/${registryItem}.json`;
      payload = isZh
        ? `请使用 Tone UI 的 ${componentName}（${exportName}）组件实现当前界面：\n1. 规范：${origin}/packs/tone/SKILL.md\n${refLine}\n\n\`\`\`tsx\n${fallbackCode}\n\`\`\``
        : `Implement this UI with Tone UI's ${componentName} (${exportName}):\n1. Rules: ${origin}/packs/tone/SKILL.md\n${refLine}\n\n\`\`\`tsx\n${fallbackCode}\n\`\`\``;
    }

    try {
      await navigator.clipboard.writeText(payload);
    } catch {
      setStatus("idle");
      return;
    }
    setStatus("done");
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setStatus("idle"), 1600);
  };

  const done = status === "done";
  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      disabled={status === "loading"}
      className={META_PILL_CLS}
    >
      <span aria-hidden="true" className="icon-swap">
        <Sparkles className="size-3.5" strokeWidth={1.6} data-shown={!done} />
        <Check className="size-3.5 text-[var(--kind-new)]" strokeWidth={1.75} data-shown={done} />
      </span>
      <span>
        {done
          ? isZh
            ? "已复制完整源码"
            : "Copied full context"
          : isZh
            ? "复制给 AI（含源码）"
            : "Copy for AI (with code)"}
      </span>
    </button>
  );
}

function CopyAiPromptPill({
  componentName,
  exportName,
  registryItem,
  docPath,
  isZh,
}: {
  componentName: string;
  exportName: string;
  registryItem: string;
  docPath: string | null;
  isZh: boolean;
}) {
  const [done, setDone] = React.useState(false);
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
  const docRefLineZh = docPath
    ? `2. 读取该组件最新 Props 与完整源码：${origin}${docPath}`
    : `2. 读取组件索引与源码定义：${origin}/r/tone/llms.txt · ${origin}/r/tone/${registryItem}.json`;
  const docRefLineEn = docPath
    ? `2. Fetch exact Props & full TSX source: ${origin}${docPath}`
    : `2. Fetch component index & registry source: ${origin}/r/tone/llms.txt · ${origin}/r/tone/${registryItem}.json`;
  const prompt = isZh
    ? [
        `请使用 Tone UI 的 ${componentName}（${exportName}）组件实现当前界面：`,
        `1. 读取设计红线：${origin}/packs/tone/SKILL.md`,
        docRefLineZh,
        "直接复用文档里的真实源码和 --tone-* 语义变量，不要凭记忆重写。",
      ].join("\n")
    : [
        `Implement this UI using Tone UI's ${componentName} (${exportName}) component:`,
        `1. Read design rules: ${origin}/packs/tone/SKILL.md`,
        docRefLineEn,
        "Reuse the real source code and --tone-* tokens instead of guessing.",
      ].join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
    } catch {
      return;
    }
    setDone(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setDone(false), 1400);
  };

  return (
    <button type="button" onClick={handleCopy} className={META_PILL_CLS}>
      <span aria-hidden="true" className="icon-swap">
        <Copy className="size-3.5" strokeWidth={1.6} data-shown={!done} />
        <Check className="size-3.5 text-[var(--kind-new)]" strokeWidth={1.75} data-shown={done} />
      </span>
      <span>
        {done ? (isZh ? "已复制提示词" : "Copied prompt") : isZh ? "复制提示词" : "Copy prompt"}
      </span>
    </button>
  );
}

function ComponentIndexGallery() {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentCategoryId>(
    "all"
  );
  const [viewMode, setViewMode] = React.useState<"index" | "preview">("index");
  const [previewRuntime, setPreviewRuntime] = React.useState<{
    catalogBySlug: Map<string, ComponentDocEntry>;
    PrimitivesLocaleProvider: LocaleProviderComponent;
  } | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "组件 ｜ Tone UI" : "Components — Tone UI";
  }, [isZh]);

  // Only load heavy component catalog demos & thumbnails when the user switches to Preview view.
  React.useEffect(() => {
    if (viewMode !== "preview" || previewRuntime) return;
    let cancelled = false;
    void Promise.all([loadFullCatalogMap(), loadPrimitivesLocaleProvider()]).then(
      ([catalogBySlug, PrimitivesLocaleProvider]) => {
        if (!cancelled) {
          setPreviewRuntime({ catalogBySlug, PrimitivesLocaleProvider });
        }
      }
    );
    return () => {
      cancelled = true;
    };
  }, [previewRuntime, viewMode]);

  const visibleCategories = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_CATALOG_INDEX.filter((item) => item.category === cat.id).length,
    })).filter((g) => g.total > 0);
  }, []);

  const filteredGroups = React.useMemo(() => {
    return COMPONENT_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = COMPONENT_CATALOG_INDEX.filter(
          (item) => item.category === cat.id && matchesComponentIndexQuery(item, query)
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [query, selectedCategory]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters = Boolean(query.trim()) || selectedCategory !== "all";

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
  };

  return (
    <DocsShell>
      <div className="min-w-0 flex-1">
        <article className="mx-auto flex w-full max-w-[980px] min-w-0 flex-col gap-7 py-10 md:py-14">
          {/* Restrained Single-Row Header: Title + Search + Index/Preview Switch + Install Pill */}
          <header className="flex flex-col gap-4 border-b border-[var(--site-border)] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-baseline gap-2.5">
              <h1 className="site-display text-[36px] leading-[1.05] tracking-[-0.02em] text-[var(--site-fg)] sm:text-[40px]">
                {isZh ? "组件" : "Components"}
              </h1>
              <span className="tone-tabular font-mono text-[13px] text-[var(--site-faint)]">
                {matchedCount}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full min-w-0 sm:w-52">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 z-10 size-3.5 -translate-y-1/2 text-[var(--site-faint)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索组件…" : "Search…"}
                  aria-label={isZh ? "搜索组件" : "Search components"}
                  className="tone-focus h-8 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] pr-3 pl-8 text-[16px] text-[var(--site-fg)] placeholder:text-[var(--site-faint)] sm:text-[13px]"
                />
              </div>

              <div
                role="group"
                aria-label={isZh ? "展示方式" : "View mode"}
                className="inline-flex h-8 items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-muted)] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setViewMode("index")}
                  aria-pressed={viewMode === "index"}
                  className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors ${
                    viewMode === "index"
                      ? "bg-[var(--site-surface)] text-[var(--site-fg)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                  }`}
                >
                  <LayoutList className="size-3.5" />
                  <span>{isZh ? "索引" : "Index"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("preview")}
                  aria-pressed={viewMode === "preview"}
                  className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors ${
                    viewMode === "preview"
                      ? "bg-[var(--site-surface)] text-[var(--site-fg)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                  }`}
                >
                  <Grid2x2 className="size-3.5" />
                  <span>{isZh ? "预览" : "Preview"}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => openDeliveryFor("tone")}
                className={META_PILL_CLS}
              >
                <Sparkles className="size-3.5" strokeWidth={1.6} />
                <span>{isZh ? "给 AI 用" : "For AI"}</span>
              </button>
            </div>
          </header>

          {/* Single-Row Clean Category Tabs (Horizontally scrollable on mobile, clean wrap on desktop) */}
          <div className="tone-no-scrollbar -mx-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-1 pb-0.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-md)] border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === "all"
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
              }`}
            >
              {isZh ? "全部" : "All"}
            </button>

            {visibleCategories.map(({ category, total }) => {
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === category.id ? "all" : category.id))
                  }
                  className={`tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                  }`}
                >
                  <span>{isZh ? category.labelZh : category.labelEn}</span>
                  <span className="tone-tabular font-mono text-[11px] opacity-60">{total}</span>
                </button>
              );
            })}

            {hasActiveFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="ml-auto inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium whitespace-nowrap text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
              >
                <X className="size-3" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </button>
            ) : null}
          </div>

          {/* Clean Catalog Grid */}
          <section
            id="system-catalog"
            aria-label={isZh ? "组件目录" : "Component catalog"}
            className="min-w-0"
          >
            {matchedCount === 0 ? (
              <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--site-border)] bg-[var(--site-stage)] px-6 py-14 text-center text-sm text-[var(--site-muted-fg)]">
                <p>{isZh ? "没有匹配的组件" : "No matching components"}</p>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] px-3.5 text-xs font-medium text-[var(--site-fg)]"
                  >
                    {isZh ? "重置筛选" : "Reset filters"}
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="space-y-9">
                {filteredGroups.map(({ category, items }) => (
                  <div key={category.id} className="min-w-0 space-y-3">
                    <div className="flex items-baseline justify-between border-b border-[var(--site-border)] pb-2">
                      <h2 className="text-[14px] font-semibold text-[var(--site-fg)]">
                        {isZh ? category.labelZh : category.labelEn}
                      </h2>
                      <span className="tone-tabular font-mono text-[11px] text-[var(--site-faint)]">
                        {items.length}
                      </span>
                    </div>

                    {viewMode === "index" ? (
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                          <Link
                            key={item.slug}
                            to={detailRoute}
                            params={{ name: item.slug }}
                            className="tone-card tone-focus group flex min-w-0 items-center justify-between gap-3 px-4 py-3.5 transition-[border-color,background-color,transform] duration-150 hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)]"
                          >
                            <div className="min-w-0">
                              <div className="truncate text-[14px] font-medium text-[var(--site-fg)]">
                                {isZh ? item.nameZh : item.name}
                              </div>
                              <div className="mt-0.5 truncate font-mono text-[11.5px] text-[var(--site-faint)]">
                                {isZh ? item.name : item.exportName}
                              </div>
                            </div>
                            <ArrowRight
                              className="size-3.5 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--site-fg)]"
                              strokeWidth={1.75}
                            />
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => {
                          const docEntry = previewRuntime?.catalogBySlug.get(item.slug);
                          const PrimitivesLocaleProvider = previewRuntime?.PrimitivesLocaleProvider;
                          return (
                            <article
                              key={item.slug}
                              className="tone-card group flex min-w-0 flex-col overflow-hidden"
                            >
                              <LiveTileStage className="relative flex min-h-[184px] w-full flex-1 items-center justify-center bg-[var(--site-stage)] px-5 py-6">
                                {docEntry && PrimitivesLocaleProvider ? (
                                  <PrimitivesLocaleProvider locale={locale}>
                                    <div className="flex w-full max-w-full items-center justify-center">
                                      {docEntry.renderThumbnail
                                        ? docEntry.renderThumbnail(locale)
                                        : docEntry.renderDemo(locale)}
                                    </div>
                                  </PrimitivesLocaleProvider>
                                ) : (
                                  <div
                                    aria-hidden="true"
                                    className="h-16 w-32 animate-pulse rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]"
                                  />
                                )}
                              </LiveTileStage>

                              <Link
                                to={detailRoute}
                                params={{ name: item.slug }}
                                className="group/link flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] px-4 py-3"
                              >
                                <div className="min-w-0">
                                  <div className="truncate text-[14px] font-medium text-[var(--site-fg)]">
                                    {isZh ? item.nameZh : item.name}
                                  </div>
                                  <div className="truncate font-mono text-[11px] text-[var(--site-faint)]">
                                    {isZh ? item.name : item.exportName}
                                  </div>
                                </div>
                                <ArrowRight
                                  className="size-3.5 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover/link:translate-x-0.5 group-hover/link:text-[var(--site-fg)]"
                                  strokeWidth={1.75}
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
  const isZh = locale === "zh";

  React.useEffect(() => {
    document.title = isZh ? "未找到组件 ｜ Tone UI" : "Component Not Found — Tone UI";
  }, [isZh]);

  return (
    <DocsShell>
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]/70 px-6 py-20">
          <p className="font-mono text-[13px] font-medium text-[var(--tone-ink-faint)]">404</p>
          <h1 className="site-display mt-2 text-[28px] leading-[1.15] text-[var(--site-fg)] sm:text-[34px]">
            {isZh ? "没有找到该组件" : "Component not found"}
          </h1>
          <p className="mt-2 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            /components/{slug}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              to={getLocalizedComponentsRoute(locale)}
              className="inline-flex h-9 press items-center rounded-[var(--tone-radius-md)] bg-[var(--site-fg)] px-4 text-[length:var(--text-ui)] font-medium text-[var(--site-bg)] hover:opacity-90"
            >
              {isZh ? "浏览全部组件" : "All Components"}
            </Link>
            <Link
              to={getLocalizedSystemRoute(locale)}
              className="inline-flex h-9 press items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--text-ui)] font-medium text-[var(--site-fg)] hover:bg-[var(--site-muted)]"
            >
              {isZh ? "设计系统" : "Design System"}
            </Link>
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
  const isZh = locale === "zh";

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
  const [detailRuntime, setDetailRuntime] = React.useState<{
    slug: string;
    docEntry: ComponentDocEntry | null;
    flagshipModule: FlagshipDemosModule | null;
    PrimitivesLocaleProvider: LocaleProviderComponent | null;
  } | null>(null);

  React.useEffect(() => {
    setShowAllProps(false);
    setCollapsedCats((prev) =>
      prev[indexEntry.category] ? { ...prev, [indexEntry.category]: false } : prev
    );
  }, [indexEntry.category, indexEntry.slug]);

  React.useEffect(() => {
    const zhLabel =
      indexEntry.nameZh === indexEntry.name
        ? indexEntry.name
        : `${indexEntry.nameZh} (${indexEntry.name})`;
    document.title = isZh
      ? `${zhLabel} — 组件 ｜ Tone UI`
      : `${indexEntry.name} — Components | Tone UI`;
  }, [indexEntry.name, indexEntry.nameZh, isZh]);

  // Load only the single catalog chunk needed for this component + flagship demos + PrimitivesLocaleProvider
  React.useEffect(() => {
    let cancelled = false;
    void Promise.all([
      loadCatalogChunk(indexEntry.chunk),
      loadFlagshipDemosModule(),
      loadPrimitivesLocaleProvider(),
    ]).then(([entries, flagshipModule, PrimitivesLocaleProvider]) => {
      if (cancelled) return;
      const docEntry = entries.find((item) => item.slug === indexEntry.slug) ?? null;
      setDetailRuntime({
        slug: indexEntry.slug,
        docEntry,
        flagshipModule,
        PrimitivesLocaleProvider,
      });
    });
    return () => {
      cancelled = true;
    };
  }, [indexEntry.chunk, indexEntry.slug]);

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

  const activeDocEntry = detailRuntime?.slug === indexEntry.slug ? detailRuntime.docEntry : null;
  const flagshipModule =
    detailRuntime?.slug === indexEntry.slug ? detailRuntime.flagshipModule : null;
  const PrimitivesLocaleProvider =
    detailRuntime?.slug === indexEntry.slug ? detailRuntime.PrimitivesLocaleProvider : null;
  const flagshipDemo = flagshipModule?.FLAGSHIP_LIQUID_DEMOS[indexEntry.slug];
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

  const resolvedRegistryItem = indexEntry.registryItem;
  const manifestItemMeta = manifestData?.items?.[resolvedRegistryItem];
  const verifiedDocPath: string | null = manifestData
    ? manifestItemMeta?.docUrl
      ? toLocalDocPath(manifestItemMeta.docUrl)
      : null
    : AGGREGATE_REGISTRY_ITEMS.has(resolvedRegistryItem)
      ? null
      : `/r/tone/docs/${resolvedRegistryItem}.md`;
  const registryUrl = `https://tonenote.chendahuang.com/r/tone/${resolvedRegistryItem}.json`;

  const mergedProps = React.useMemo(
    () => mergeComponentProps(activeDocEntry, manifestEntry),
    [activeDocEntry, manifestEntry]
  );

  const visibleProps = React.useMemo(() => {
    if (showAllProps || mergedProps.length <= 8) return mergedProps;
    const described = mergedProps.filter((p) => Boolean(p.descriptionZh || p.descriptionEn));
    if (described.length >= 4 && described.length < mergedProps.length) {
      return described;
    }
    return mergedProps.slice(0, 8);
  }, [mergedProps, showAllProps]);

  const mobileGroups = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((category) => ({
      category,
      items: COMPONENT_CATALOG_INDEX.filter(
        (item) => item.category === category.id && matchesComponentIndexQuery(item, query)
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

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
      { id: "preview", label: isZh ? "预览" : "Preview" },
      { id: "installation", label: isZh ? "安装" : "Installation" },
      { id: "api", label: isZh ? "API" : "API" },
    ],
    [isZh]
  );

  const renderMobileNav = (onSelectItem?: () => void) => (
    <div className="min-w-0 space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 z-10 size-3.5 -translate-y-1/2 text-[var(--site-faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isZh ? "搜索组件…" : "Search components…"}
          aria-label={isZh ? "搜索组件" : "Search components"}
          className="h-9 w-full min-w-0 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] pr-2.5 pl-8 text-[16px] text-[var(--site-fg)] placeholder:text-[var(--site-faint)] sm:text-[length:var(--text-ui)]"
        />
      </div>

      <Link
        to={indexRoute}
        onClick={onSelectItem}
        className="flex items-center justify-between rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] px-3 py-2 text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Grid2x2 className="size-3.5" />
          <span>{isZh ? "全部组件" : "All Components"}</span>
        </span>
      </Link>

      <nav aria-label={isZh ? "组件目录" : "Component catalog"} className="space-y-2">
        {mobileGroups.map(({ category, items }) => {
          const isCollapsed = !query.trim() && (collapsedCats[category.id] ?? false);
          return (
            <div key={category.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]"
              >
                <span>{isZh ? category.labelZh : category.labelEn}</span>
                <ChevronDown
                  className={`size-3 transition-transform ${isCollapsed ? "-rotate-90" : ""}`}
                />
              </button>

              {!isCollapsed ? (
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const active = item.slug === indexEntry.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={detailRoute}
                          params={{ name: item.slug }}
                          onClick={onSelectItem}
                          aria-current={active ? "page" : undefined}
                          className={`flex items-center rounded-lg px-2.5 py-1.5 text-[length:var(--text-ui)] ${
                            active
                              ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                              : "text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]"
                          }`}
                        >
                          <span className="truncate">{isZh ? item.nameZh : item.name}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>
    </div>
  );

  const FlagshipComponent = flagshipDemo?.Component;
  const demoCode = flagshipDemo?.source ?? activeDocEntry?.code ?? "";

  return (
    <DocsShell activeSlug={indexEntry.slug}>
      <div className="flex min-w-0 flex-1 gap-12">
        <article className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-8 md:py-14">
          {/* Mobile Component Switcher Bar + Drawer Sheet */}
          <div className="flex max-w-full min-w-0 items-center justify-between gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] px-3 text-left text-[length:var(--text-ui)]"
            >
              <span className="flex min-w-0 items-center gap-2">
                <SlidersHorizontal className="size-3.5 shrink-0 text-[var(--site-muted-fg)]" />
                <span className="truncate font-medium text-[var(--site-fg)]">
                  {indexEntry.name}
                </span>
              </span>
              <ChevronDown className="size-4 shrink-0 text-[var(--site-muted-fg)]" />
            </button>

            <Link
              to={indexRoute}
              aria-label={isZh ? "全部组件" : "All components"}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--site-border)] bg-[var(--site-surface)] text-[var(--site-muted-fg)]"
            >
              <Grid2x2 className="size-4" />
            </Link>

            <ToneSheet
              open={mobileSheetOpen}
              onClose={() => setMobileSheetOpen(false)}
              side="bottom"
              title={isZh ? "组件目录" : "Components"}
              locale={locale}
            >
              <div className="pb-6">{renderMobileNav(() => setMobileSheetOpen(false))}</div>
            </ToneSheet>
          </div>

          {/* Editorial Doc Header */}
          <header className="flex flex-col gap-3 pb-2">
            <div className="flex items-center justify-between gap-4">
              <h1 className="site-display text-[36px] leading-[1.05] tracking-[-0.01em] text-[var(--site-fg)] sm:text-[40px]">
                {indexEntry.name}
              </h1>

              <div className="flex shrink-0 items-center gap-1.5">
                {prevEntry && (
                  <Link
                    to={detailRoute}
                    params={{ name: prevEntry.slug }}
                    aria-label={`${isZh ? "上一个" : "Previous"}: ${prevEntry.name}`}
                    className="inline-flex size-8 press items-center justify-center rounded-lg border border-[var(--site-border)] text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                  >
                    <ArrowLeft className="size-3.5" strokeWidth={1.75} />
                  </Link>
                )}
                {nextEntry && (
                  <Link
                    to={detailRoute}
                    params={{ name: nextEntry.slug }}
                    aria-label={`${isZh ? "下一个" : "Next"}: ${nextEntry.name}`}
                    className="inline-flex size-8 press items-center justify-center rounded-lg border border-[var(--site-border)] text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                  >
                    <ArrowRight className="size-3.5" strokeWidth={1.75} />
                  </Link>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CopyAiSourcePill
                componentName={indexEntry.name}
                exportName={indexEntry.exportName}
                registryItem={resolvedRegistryItem}
                docPath={verifiedDocPath}
                fallbackCode={demoCode}
                isZh={isZh}
              />
              <CopyAiPromptPill
                componentName={indexEntry.name}
                exportName={indexEntry.exportName}
                registryItem={resolvedRegistryItem}
                docPath={verifiedDocPath}
                isZh={isZh}
              />
              {verifiedDocPath ? (
                <a
                  href={verifiedDocPath}
                  target="_blank"
                  rel="noreferrer"
                  className={META_PILL_CLS}
                >
                  <FileText aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={1.6} />
                  <span className="font-mono">{resolvedRegistryItem}.md</span>
                  <ArrowUpRight className="size-3" strokeWidth={1.75} />
                </a>
              ) : null}
              <a
                href={manifestItemMeta?.githubUrl ?? GITHUB_TONE_MODULES_URL}
                target="_blank"
                rel="noreferrer"
                className={META_PILL_CLS}
              >
                <Code2 className="size-3.5 shrink-0" strokeWidth={1.6} />
                <span>{isZh ? "GitHub 源码" : "GitHub"}</span>
                <ArrowUpRight className="size-3" strokeWidth={1.75} />
              </a>
            </div>
          </header>

          {/* Live Preview & Code Frame */}
          <section id="preview" className="scroll-mt-24">
            <DocPreviewFrame
              key={indexEntry.slug}
              filename={`${indexEntry.slug}.tsx`}
              code={demoCode}
              locale={locale}
              tempo={flagshipDemo?.tempo}
            >
              {PrimitivesLocaleProvider && (FlagshipComponent || activeDocEntry) ? (
                <PrimitivesLocaleProvider locale={locale}>
                  {FlagshipComponent ? (
                    <FlagshipComponent locale={locale} />
                  ) : activeDocEntry ? (
                    <div
                      className={`relative isolate flex w-full items-center justify-center ${
                        POPUP_STAGE_SLUGS.has(indexEntry.slug)
                          ? "min-h-[320px] items-start pt-6"
                          : ""
                      }`}
                    >
                      {hasGridBackdrop && CenteredHairlineGrid ? <CenteredHairlineGrid /> : null}
                      {activeDocEntry.renderDemo(locale)}
                    </div>
                  ) : null}
                </PrimitivesLocaleProvider>
              ) : (
                <div
                  role="status"
                  aria-label={isZh ? "加载预览中" : "Loading preview"}
                  className="h-24 w-48 animate-pulse rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]"
                />
              )}
            </DocPreviewFrame>
          </section>

          {/* Compact Related Components Links */}
          {relatedComponents.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2">
              {relatedComponents.map((target) => (
                <Link
                  key={target.slug}
                  to={detailRoute}
                  params={{ name: target.slug }}
                  className={META_PILL_CLS}
                >
                  <span>{target.label}</span>
                  <ArrowRight className="size-3" strokeWidth={1.75} />
                </Link>
              ))}
            </div>
          ) : null}

          {/* Installation */}
          <section id="installation" className="flex scroll-mt-24 flex-col gap-3">
            <h2 className={DOC_H2}>{isZh ? "安装" : "Installation"}</h2>
            <SiteInstallCommand registryUrl={registryUrl} locale={locale} />
          </section>

          {/* API / Props Reference Table */}
          <section id="api" className="flex scroll-mt-24 flex-col gap-3">
            <h2 className={DOC_H2}>{isZh ? "API" : "API"}</h2>

            <div className="overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-bg)]">
              <div className="tone-scrollbar overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--site-border)] text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
                      <th className="w-[44%] px-4 py-3 font-medium">{isZh ? "属性" : "Prop"}</th>
                      <th className="w-[34%] px-4 py-3 font-medium">{isZh ? "类型" : "Type"}</th>
                      <th className="px-4 py-3 font-medium">{isZh ? "默认值" : "Default"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--site-border)]">
                    {visibleProps.map((prop) => {
                      const desc = isZh
                        ? (prop.descriptionZh ?? prop.descriptionEn)
                        : (prop.descriptionEn ?? prop.descriptionZh);
                      return (
                        <tr key={prop.name} className="align-top">
                          <td className="px-4 py-3.5">
                            <code className="font-mono text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                              {prop.name}
                              {prop.required ? (
                                <span className="ml-0.5 text-[var(--tone-danger)]">*</span>
                              ) : null}
                            </code>
                            {desc ? (
                              <p className="mt-1 text-[length:var(--text-body-sm)] leading-relaxed text-[var(--site-muted-fg)]">
                                {desc}
                              </p>
                            ) : null}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-[length:var(--text-caption)] [overflow-wrap:anywhere] text-[var(--tok-tag)]">
                            {prop.type}
                          </td>
                          <td className="px-4 py-3.5 font-mono text-[length:var(--text-caption)] [overflow-wrap:anywhere] text-[var(--site-muted-fg)]">
                            {prop.defaultValue ?? "—"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {mergedProps.length > visibleProps.length || showAllProps ? (
                <div className="border-t border-[var(--site-border)] bg-[var(--site-stage)] px-4 py-2.5 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllProps((prev) => !prev)}
                    className="cursor-pointer text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)] transition-colors hover:text-[var(--site-fg)]"
                  >
                    {showAllProps
                      ? isZh
                        ? "收起次要属性"
                        : "Show core props only"
                      : isZh
                        ? `展开全部 ${mergedProps.length} 个属性`
                        : `Show all ${mergedProps.length} props`}
                  </button>
                </div>
              ) : null}
            </div>
          </section>

          {/* Prev / Next Editorial Pagination Cards */}
          <nav
            aria-label={isZh ? "上下组件导航" : "Component pagination"}
            className="mt-7 grid grid-cols-2 gap-3 text-[length:var(--text-ui)]"
          >
            {prevEntry ? (
              <Link
                to={detailRoute}
                params={{ name: prevEntry.slug }}
                className="flex flex-col gap-1 rounded-xl border border-[var(--site-border)] p-4 transition-colors hover:bg-[var(--site-muted)]"
              >
                <span className="flex items-center gap-1 text-[var(--site-muted-fg)]">
                  <ArrowLeft className="size-3.5" strokeWidth={1.75} />
                  <span>{isZh ? "上一个" : "Previous"}</span>
                </span>
                <span className="font-medium text-[var(--site-fg)]">{prevEntry.name}</span>
              </Link>
            ) : (
              <Link
                to={indexRoute}
                className="flex flex-col gap-1 rounded-xl border border-[var(--site-border)] p-4 transition-colors hover:bg-[var(--site-muted)]"
              >
                <span className="flex items-center gap-1 text-[var(--site-muted-fg)]">
                  <ArrowLeft className="size-3.5" strokeWidth={1.75} />
                  <span>{isZh ? "返回" : "Back"}</span>
                </span>
                <span className="font-medium text-[var(--site-fg)]">
                  {isZh ? "全部组件" : "All components"}
                </span>
              </Link>
            )}

            {nextEntry ? (
              <Link
                to={detailRoute}
                params={{ name: nextEntry.slug }}
                className="flex flex-col items-end gap-1 rounded-xl border border-[var(--site-border)] p-4 text-right transition-colors hover:bg-[var(--site-muted)]"
              >
                <span className="flex items-center gap-1 text-[var(--site-muted-fg)]">
                  <span>{isZh ? "下一个" : "Next"}</span>
                  <ArrowRight className="size-3.5" strokeWidth={1.75} />
                </span>
                <span className="font-medium text-[var(--site-fg)]">{nextEntry.name}</span>
              </Link>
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
