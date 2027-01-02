import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { TONE_COMPONENT_CONTRACTS, type Locale } from "@tonenote/core";
import * as React from "react";
import {
  ORDERED_COMPONENT_INDEX,
  ORDERED_PATTERN_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
  type CatalogKind,
  type ComponentCatalogIndexEntry,
} from "@/components/docs/catalog-index";
import { loadCatalogChunk, resolvedCatalogBySlug } from "@/components/docs/catalog-loader";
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
import { CATALOG_CHUNK_TO_CONTENT_SECTION, useLocaleCopy } from "@/lib/i18n";
import { resolveManifestPropDescription } from "@/lib/i18n/manifest-props";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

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
        <ContentDetailHeader title={displayName} />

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
