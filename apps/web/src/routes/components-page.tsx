import { ToneSheet } from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  Copy,
  FileText,
  Grid2x2,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  findComponentEntry,
  matchesComponentQuery,
  type ComponentCategoryId,
  type ComponentDocEntry,
} from "@/components/docs/component-catalog";
import { formatShadcnAddCommand } from "@/components/docs/install-command";
import { SiteInstallCommand } from "@/components/site/code";
import {
  DocPreviewFrame,
  DocsShell,
  DocsToc,
  LiquidComponentGrid,
} from "@/components/site/docs-shell";
import { CenteredHairlineGrid, FLAGSHIP_LIQUID_DEMOS } from "@/components/site/liquid-demos";
import { getLocalizedComponentDetailRoute, getLocalizedComponentsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type ScenarioId = "saas" | "ai" | "analytics" | "mobile" | "portal";

interface ScenarioKitSpec {
  id: ScenarioId;
  icon: React.ComponentType<{ className?: string }>;
  titleZh: string;
  titleEn: string;
  matches: (entry: ComponentDocEntry) => boolean;
}

const SCENARIO_KITS: readonly ScenarioKitSpec[] = [
  {
    id: "saas",
    icon: Briefcase,
    titleZh: "SaaS 工作台",
    titleEn: "SaaS Workspace",
    matches: (e) =>
      e.category === "patterns" ||
      e.category === "form" ||
      e.category === "overlay" ||
      [
        "button",
        "button-group",
        "split-button",
        "inline-edit",
        "badge",
        "card",
        "tabs",
        "sidebar-nav",
        "split-pane",
        "app-shell",
        "page-header",
        "settings-section",
        "data-table",
        "descriptions",
        "empty-state",
        "toaster",
        "settings-workspace-block",
        "auth-glass-block",
        "issue-workspace-block",
        "billing-team-block",
        "onboarding-wizard-block",
      ].includes(e.slug),
  },
  {
    id: "ai",
    icon: Sparkles,
    titleZh: "AI Agent 工作台",
    titleEn: "AI Agent Studio",
    matches: (e) =>
      e.category === "ai" ||
      [
        "command-dialog",
        "fluid-tray",
        "dynamic-pill",
        "selection-toolbar",
        "mention-input",
        "slash-menu",
        "code-block",
        "copy-button",
        "stateful-button",
        "ai-workspace-block",
        "agent-studio-block",
      ].includes(e.slug),
  },
  {
    id: "analytics",
    icon: BarChart3,
    titleZh: "数据与 BI 看板",
    titleEn: "Analytics & BI",
    matches: (e) =>
      e.category === "data" ||
      [
        "filter-bar",
        "date-picker",
        "date-range-picker",
        "time-picker",
        "date-time-picker",
        "segmented-control",
        "tabs",
        "progress",
        "progress-ring",
        "meter",
        "analytics-dashboard-block",
      ].includes(e.slug),
  },
  {
    id: "mobile",
    icon: Smartphone,
    titleZh: "跨端与移动应用",
    titleEn: "Mobile & Adaptive",
    matches: (e) =>
      e.category === "mobile" ||
      e.category === "fluid" ||
      [
        "sheet",
        "drawer",
        "dialog",
        "lightbox",
        "carousel",
        "select",
        "dropdown-menu",
        "context-menu",
        "app-shell",
        "auth-glass-block",
        "onboarding-wizard-block",
      ].includes(e.slug),
  },
  {
    id: "portal",
    icon: BookOpen,
    titleZh: "内容门户与文档",
    titleEn: "Docs & Portal",
    matches: (e) =>
      e.category === "editorial" ||
      [
        "prose",
        "code-block",
        "callout",
        "toc",
        "accordion",
        "breadcrumb",
        "navigation-menu",
        "scroll-header",
        "progressive-blur",
        "image-compare",
        "editorial-portal-block",
        "knowledge-docs-block",
      ].includes(e.slug),
  },
];

interface RelatedTarget {
  slug: string;
  label: string;
}

const COMPONENT_SLUG_ALIASES: Record<string, string> = {
  toast: "toaster",
};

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
    (item) => item.slug !== slug && Boolean(findComponentEntry(item.slug))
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

interface ToneManifestPayload {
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
  docEntry: ComponentDocEntry,
  manifestEntry: ToneManifestComponentEntry | null
): MergedPropRow[] {
  const docByName = new Map(docEntry.props.map((p) => [p.name, p]));
  const manifestProps = manifestEntry?.props ?? [];

  if (manifestProps.length === 0) {
    return docEntry.props.map((p) => ({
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

const GLASS_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/glass.json";

function CopyInstallPill({ command, isZh }: { command: string; isZh: boolean }) {
  const [done, setDone] = React.useState(false);
  const timerRef = React.useRef<number>(0);

  React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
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
        {done ? (isZh ? "已复制命令" : "Copied") : isZh ? "复制安装命令" : "Copy install"}
      </span>
    </button>
  );
}

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentCategoryId>(
    "all"
  );
  const [selectedScenario, setSelectedScenario] = React.useState<ScenarioId | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "组件 ｜ Tone UI" : "Components — Tone UI";
  }, [isZh]);

  const activeScenarioObj = React.useMemo(
    () => SCENARIO_KITS.find((s) => s.id === selectedScenario) ?? null,
    [selectedScenario]
  );

  const visibleCategories = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_CATALOG.filter(
        (item) =>
          item.category === cat.id && (!activeScenarioObj || activeScenarioObj.matches(item))
      ).length,
    })).filter((g) => g.total > 0);
  }, [activeScenarioObj]);

  const filteredGroups = React.useMemo(() => {
    return COMPONENT_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = COMPONENT_CATALOG.filter(
          (item) =>
            item.category === cat.id &&
            matchesComponentQuery(item, query) &&
            (!activeScenarioObj || activeScenarioObj.matches(item))
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [activeScenarioObj, query, selectedCategory]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters =
    Boolean(query.trim()) || selectedCategory !== "all" || selectedScenario !== null;

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedScenario(null);
  };

  return (
    <DocsShell>
      <div className="min-w-0 flex-1">
        <article className="mx-auto flex w-full max-w-[980px] min-w-0 flex-col gap-10 py-10 md:py-14">
          {/* Editorial Docs Header */}
          <header className="flex flex-col gap-4 pb-2">
            <h1 className="site-display text-[36px] leading-[1.05] tracking-[-0.01em] text-[var(--site-fg)] sm:text-[42px]">
              {isZh ? "组件" : "Components"}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <CopyInstallPill
                command={formatShadcnAddCommand(GLASS_REGISTRY_URL, "pnpm")}
                isZh={isZh}
              />
              <a href="#install-glass" className={META_PILL_CLS}>
                <span>{isZh ? "安装" : "Installation"}</span>
              </a>
              <a href="/r/tone/llms.txt" className={META_PILL_CLS}>
                <FileText className="size-3.5" strokeWidth={1.6} />
                <span className="font-mono">llms.txt</span>
              </a>
              <a href="#system-catalog" className={META_PILL_CLS}>
                <span>{isZh ? "全部组件" : "Full catalog"}</span>
              </a>
            </div>
          </header>

          {/* 16 Flagship Live WebGL2 Liquid Glass Tiles */}
          <section id="liquid-glass" aria-label={isZh ? "液态玻璃组件" : "Liquid Glass components"}>
            <LiquidComponentGrid locale={locale} />
          </section>

          {/* One-Command Install */}
          <section id="install-glass" className="flex scroll-mt-24 flex-col gap-4">
            <h2 className={DOC_H2}>{isZh ? "安装" : "Installation"}</h2>
            <SiteInstallCommand registryUrl={GLASS_REGISTRY_URL} locale={locale} />
          </section>

          {/* Full Component System Catalog */}
          <section
            id="system-catalog"
            aria-label={isZh ? "完整组件目录" : "Full system catalog"}
            className="flex scroll-mt-24 flex-col gap-6 border-t border-[var(--site-border)] pt-10"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="text-[length:var(--text-title)] font-semibold tracking-[-0.02em] text-[var(--site-fg)]">
                {isZh ? "完整组件体系" : "Full system catalog"}
              </h2>

              <div className="relative w-full min-w-0 sm:w-64">
                <Search className="pointer-events-none absolute top-1/2 left-3 z-10 size-3.5 -translate-y-1/2 text-[var(--site-faint)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索组件…" : "Search components…"}
                  aria-label={isZh ? "搜索组件" : "Search components"}
                  className="h-9 w-full min-w-0 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] pr-3 pl-9 text-[length:var(--text-ui)] text-[var(--site-fg)] placeholder:text-[var(--site-faint)] focus-visible:outline-2 focus-visible:outline-[var(--site-ring)]"
                />
              </div>
            </div>

            {/* Clean Category & Scenario Filters */}
            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`inline-flex h-7 press cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[length:var(--text-caption)] font-medium transition-colors ${
                    selectedCategory === "all"
                      ? "border-[var(--site-border-strong)] bg-[var(--site-muted)] text-[var(--site-fg)]"
                      : "border-[var(--site-border)] text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                  }`}
                >
                  <span>{isZh ? "全部" : "All"}</span>
                </button>

                {visibleCategories.map(({ category }) => {
                  const active = selectedCategory === category.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() =>
                        setSelectedCategory((prev) => (prev === category.id ? "all" : category.id))
                      }
                      className={`inline-flex h-7 press cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[length:var(--text-caption)] font-medium transition-colors ${
                        active
                          ? "border-[var(--site-border-strong)] bg-[var(--site-muted)] text-[var(--site-fg)]"
                          : "border-[var(--site-border)] text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                      }`}
                    >
                      <span>{isZh ? category.labelZh : category.labelEn}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {SCENARIO_KITS.map((kit) => {
                  const Icon = kit.icon;
                  const active = selectedScenario === kit.id;
                  return (
                    <button
                      key={kit.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedScenario((prev) => (prev === kit.id ? null : kit.id));
                        setSelectedCategory("all");
                      }}
                      className={`inline-flex h-7 press cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 text-[length:var(--text-caption)] font-medium transition-colors ${
                        active
                          ? "border-[var(--site-border-strong)] bg-[var(--site-muted)] text-[var(--site-fg)]"
                          : "border-[var(--site-border)] text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                      }`}
                    >
                      <Icon className="size-3 opacity-80" />
                      <span>{isZh ? kit.titleZh : kit.titleEn}</span>
                    </button>
                  );
                })}

                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="ml-auto inline-flex h-7 press cursor-pointer items-center gap-1 rounded-lg px-2 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                  >
                    <X className="size-3" />
                    <span>{isZh ? "清空" : "Reset"}</span>
                  </button>
                ) : null}
              </div>
            </div>

            {matchedCount === 0 ? (
              <div className="space-y-3 rounded-2xl border border-[var(--site-border)] bg-[var(--site-stage)] px-6 py-14 text-center text-[length:var(--text-body-sm)] text-[var(--site-muted-fg)]">
                <p>{isZh ? "没有匹配的组件" : "No matching components"}</p>
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex h-8 press cursor-pointer items-center rounded-full border border-[var(--site-border)] bg-[var(--site-bg)] px-3.5 text-[length:var(--text-caption)] font-medium text-[var(--site-fg)]"
                  >
                    {isZh ? "重置筛选" : "Reset filters"}
                  </button>
                ) : null}
              </div>
            ) : (
              <div className="space-y-10">
                {filteredGroups.map(({ category, items }) => (
                  <div key={category.id} className="min-w-0 space-y-3.5">
                    <div className="border-b border-[var(--site-border)] pb-2">
                      <h3 className="text-[length:var(--text-ui)] font-semibold text-[var(--site-fg)]">
                        {isZh ? category.labelZh : category.labelEn}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item) => (
                        <article
                          key={item.slug}
                          className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] bg-[var(--site-stage)]"
                        >
                          <LiveTileStage className="relative flex h-[196px] w-full items-center justify-center overflow-hidden p-4">
                            {item.renderDemo(locale)}
                          </LiveTileStage>

                          <Link
                            to={detailRoute}
                            params={{ name: item.slug }}
                            className="group/link flex items-center justify-between gap-3 px-5 pt-2 pb-4"
                          >
                            <span className="min-w-0 flex-1 truncate text-[15px] font-semibold tracking-[-0.015em] text-[var(--site-fg)]">
                              {item.name}
                            </span>
                            <span
                              aria-hidden="true"
                              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--site-fg)]/[0.06] text-[var(--site-fg)] transition-[background-color,translate] duration-150 group-hover/link:bg-[var(--site-fg)]/[0.11] motion-safe:group-hover/link:translate-x-0.5"
                            >
                              <ArrowRight className="size-3.5" strokeWidth={1.75} />
                            </span>
                          </Link>
                        </article>
                      ))}
                    </div>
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

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  return <ComponentDetailView slug={initialComponent} />;
}

/* ==========================================================================
 * Component Detail View — Exact liquidglass.onemorethink.dev DocArticle Layout
 * ========================================================================== */

function ComponentDetailView({ slug }: { slug: string }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const resolvedSlug = COMPONENT_SLUG_ALIASES[slug] ?? slug;
  const activeEntry = React.useMemo(
    () => findComponentEntry(resolvedSlug) ?? COMPONENT_CATALOG[0],
    [resolvedSlug]
  );
  const relatedComponents = React.useMemo(
    () => resolveRelatedComponents(activeEntry.slug),
    [activeEntry.slug]
  );
  const flagshipDemo = FLAGSHIP_LIQUID_DEMOS[activeEntry.slug];
  const hasGridBackdrop = GRID_BACKDROP_SLUGS.has(activeEntry.slug);

  const [query, setQuery] = React.useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = React.useState(false);
  const [collapsedCats, setCollapsedCats] = React.useState<Record<string, boolean>>({});
  const [manifestData, setManifestData] = React.useState<ToneManifestPayload | null>(null);
  const [showAllProps, setShowAllProps] = React.useState(false);

  React.useEffect(() => {
    setShowAllProps(false);
    setCollapsedCats((prev) =>
      prev[activeEntry.category] ? { ...prev, [activeEntry.category]: false } : prev
    );
  }, [activeEntry.category, activeEntry.slug]);

  React.useEffect(() => {
    document.title = isZh
      ? `${activeEntry.name} — 组件 ｜ Tone UI`
      : `${activeEntry.name} — Components | Tone UI`;
  }, [activeEntry.name, isZh]);

  // Enrich props from /r/tone/manifest.json
  React.useEffect(() => {
    let cancelled = false;
    fetch("/r/tone/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<ToneManifestPayload>) : null))
      .then((json) => {
        if (!cancelled && json) setManifestData(json);
      })
      .catch(() => {
        // Static catalog metadata acts as fallback.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const manifestEntry = React.useMemo<ToneManifestComponentEntry | null>(() => {
    if (!manifestData?.components) return null;
    if (Array.isArray(manifestData.components)) {
      return (
        manifestData.components.find(
          (item) =>
            item.name?.toLowerCase() === activeEntry.exportName.toLowerCase() ||
            item.name?.toLowerCase() === activeEntry.slug.toLowerCase()
        ) ?? null
      );
    }
    return (
      manifestData.components[activeEntry.exportName] ??
      manifestData.components[activeEntry.slug] ??
      null
    );
  }, [activeEntry.exportName, activeEntry.slug, manifestData]);

  const resolvedRegistryItem = activeEntry.registryItem;
  const registryUrl = `https://tonenote.chendahuang.com/r/tone/${resolvedRegistryItem}.json`;

  const mergedProps = React.useMemo(
    () => mergeComponentProps(activeEntry, manifestEntry),
    [activeEntry, manifestEntry]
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
      items: COMPONENT_CATALOG.filter(
        (item) => item.category === category.id && matchesComponentQuery(item, query)
      ),
    })).filter((g) => g.items.length > 0);
  }, [query]);

  const activeIndex = COMPONENT_CATALOG.findIndex((item) => item.slug === activeEntry.slug);
  const prevEntry: ComponentDocEntry | null =
    activeIndex > 0 ? COMPONENT_CATALOG[activeIndex - 1] : null;
  const nextEntry: ComponentDocEntry | null =
    activeIndex >= 0 && activeIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[activeIndex + 1]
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
          className="h-9 w-full min-w-0 rounded-lg border border-[var(--site-border)] bg-[var(--site-surface)] pr-2.5 pl-8 text-[length:var(--text-ui)] text-[var(--site-fg)] placeholder:text-[var(--site-faint)]"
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
                    const active = item.slug === activeEntry.slug;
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
                          <span className="truncate">{item.name}</span>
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

  return (
    <DocsShell activeSlug={activeEntry.slug}>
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
                  {activeEntry.name}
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
                {activeEntry.name}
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
              <CopyInstallPill command={formatShadcnAddCommand(registryUrl, "pnpm")} isZh={isZh} />
              <a href="/r/tone/llms.txt" className={META_PILL_CLS}>
                <FileText className="size-3.5" strokeWidth={1.6} />
                <span>llms.txt</span>
              </a>
              <a
                href={`/r/tone/${resolvedRegistryItem}.json`}
                target="_blank"
                rel="noreferrer"
                className={META_PILL_CLS}
              >
                <span className="font-mono">{resolvedRegistryItem}.json</span>
                <ArrowUpRight className="size-3" strokeWidth={1.75} />
              </a>
            </div>
          </header>

          {/* Live Preview & Code Frame */}
          <section id="preview" className="scroll-mt-24">
            <DocPreviewFrame
              key={activeEntry.slug}
              filename={`${activeEntry.slug}.tsx`}
              code={flagshipDemo?.source ?? activeEntry.code}
              locale={locale}
              tempo={flagshipDemo?.tempo}
            >
              {FlagshipComponent ? (
                <FlagshipComponent locale={locale} />
              ) : (
                <div
                  className={`relative isolate flex w-full items-center ${
                    activeEntry.wideStage ? "justify-start" : "justify-center"
                  } ${POPUP_STAGE_SLUGS.has(activeEntry.slug) ? "min-h-[320px] items-start pt-6" : ""}`}
                >
                  {hasGridBackdrop ? <CenteredHairlineGrid /> : null}
                  {activeEntry.renderDemo(locale)}
                </div>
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

            <div className="overflow-x-auto rounded-xl border border-[var(--site-border)] bg-[var(--site-bg)]">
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
