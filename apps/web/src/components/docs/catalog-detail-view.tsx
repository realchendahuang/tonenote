import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import type { Locale } from "@tonenote/core";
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
import {
  CONTENT_DETAIL_COL,
  ContentDetailHeader,
  ContentPrevNextNav,
} from "@/components/site/content-shell";
import { DocPreviewFrame, DocsShell } from "@/components/site/docs-shell";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { PlainLink } from "@/components/site/plain-link";
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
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

export interface ToneManifestPayload {
  items?: Record<
    string,
    {
      layer?: string;
      repoPath?: string;
      docUrl?: string;
      githubUrl?: string;
      githubRawUrl?: string;
    }
  >;
  components?:
    | Record<
        string,
        {
          name?: string;
          installCommand?: string;
          registryItem?: string;
          category?: string;
          description?: string;
        }
      >
    | Array<{
        name?: string;
        installCommand?: string;
        registryItem?: string;
        category?: string;
        description?: string;
      }>;
}

export function seedToneManifestForPrerender(_manifest: ToneManifestPayload | null): void {}

const TONE_SKILL_URL = "https://tonenote.chendahuang.com/packs/tone/SKILL.md";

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

/**
 * Shared AI-Native detail view for `/components/$name` and `/patterns/$name`:
 * Title -> Pure Interactive Preview Stage -> One-Line AI Prompt Card -> Prev/Next Navigation.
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
  const displayName = t(indexEntry.nameZh, indexEntry.name);

  const hasGridBackdrop = GRID_BACKDROP_SLUGS.has(indexEntry.slug);

  const [chunkLoadError, setChunkLoadError] = React.useState(false);
  const [retryCount, setRetryCount] = React.useState(0);
  const [, setRuntimeTick] = React.useState(0);
  const needsFlagship = FLAGSHIP_DEMO_SLUGS.has(indexEntry.slug);

  React.useEffect(() => {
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

  const activeDocEntry = resolvedCatalogBySlug.get(indexEntry.slug) ?? null;
  const isWideStage = Boolean(activeDocEntry?.wideStage);
  const flagshipModule = resolvedFlagshipDemos;
  const flagshipDemo = needsFlagship
    ? flagshipModule?.FLAGSHIP_LIQUID_DEMOS[indexEntry.slug]
    : undefined;
  const CenteredHairlineGrid = flagshipModule?.CenteredHairlineGrid;

  const apiUrl = `https://tonenote.chendahuang.com/r/tone/api/${indexEntry.slug}.md`;
  const aiPrompt = pickLocalized(locale, {
    zh: `请在当前项目中使用 Tone UI 的「${displayName}」（${indexEntry.exportName}），按需读取 ${apiUrl} 与 ${TONE_SKILL_URL} 完成接入与实现。`,
    "zh-tw": `請在目前專案中使用 Tone UI 的「${displayName}」（${indexEntry.exportName}），按需讀取 ${apiUrl} 與 ${TONE_SKILL_URL} 完成接入與實作。`,
    en: `Use Tone UI's ${displayName} (${indexEntry.exportName}) in this project — read ${apiUrl} and ${TONE_SKILL_URL} on demand to install and implement it.`,
    ja: `このプロジェクトで Tone UI の「${displayName}」（${indexEntry.exportName}）を使用してください。必要に応じて ${apiUrl} と ${TONE_SKILL_URL} を参照し、導入と実装を行ってください。`,
    ko: `이 프로젝트에서 Tone UI의 ${displayName}(${indexEntry.exportName})을(를) 사용하세요. 필요 시 ${apiUrl} 및 ${TONE_SKILL_URL}을(를) 참고해 설치와 구현을 진행하세요.`,
    fr: `Utilisez ${displayName} (${indexEntry.exportName}) de Tone UI dans ce projet — consultez ${apiUrl} et ${TONE_SKILL_URL} à la demande pour l'installer et l'implémenter.`,
    de: `Verwende ${displayName} (${indexEntry.exportName}) aus Tone UI in diesem Projekt — lies bei Bedarf ${apiUrl} und ${TONE_SKILL_URL} zur Installation und Umsetzung.`,
    es: `Usa ${displayName} (${indexEntry.exportName}) de Tone UI en este proyecto — consulta ${apiUrl} y ${TONE_SKILL_URL} bajo demanda para instalarlo e implementarlo.`,
    pt: `Use ${displayName} (${indexEntry.exportName}) do Tone UI neste projeto — consulte ${apiUrl} e ${TONE_SKILL_URL} sob demanda para instalar e implementar.`,
    ar: `استخدم ${displayName} (${indexEntry.exportName}) من Tone UI في هذا المشروع — راجع ${apiUrl} و${TONE_SKILL_URL} عند الحاجة للتثبيت والتنفيذ.`,
  });

  const copyPromptLabel = pickLocalized(locale, {
    zh: "复制 Prompt",
    "zh-tw": "複製 Prompt",
    en: "Copy Prompt",
    ja: "プロンプトをコピー",
    ko: "프롬프트 복사",
    fr: "Copier le prompt",
    de: "Prompt kopieren",
    es: "Copiar prompt",
    pt: "Copiar prompt",
    ar: "نسخ الأمر",
  });

  const copiedLabel = pickLocalized(locale, {
    zh: "已复制",
    "zh-tw": "已複製",
    en: "Copied",
    ja: "コピー済み",
    ko: "복사됨",
    fr: "Copié",
    de: "Kopiert",
    es: "Copiado",
    pt: "Copiado",
    ar: "تم النسخ",
  });

  const toneCopyLocale = locale === "zh" || locale === "zh-tw" ? "zh" : "en";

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

  const allLabel = isPattern ? t("全部场景", "All Patterns") : t("全部组件", "All Components");
  const pagerFallbackCardCls =
    "tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer select-none flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] hover:-translate-y-0.5 hover:border-[var(--tone-border-hover)] hover:shadow-[var(--tone-shadow-md)] active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100";

  const FlagshipComponent = flagshipDemo?.Component;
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

        {/* Pure Interactive Preview Stage */}
        <section id="preview" className="scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]">
          <DocPreviewFrame key={indexEntry.slug} wide={isWideStage}>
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

        {/* One-Line AI Prompt Card */}
        <section
          id="ai-prompt"
          className="scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:p-5"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <p className="min-w-0 flex-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.6] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)] [unicode-bidi:isolate]">
              {aiPrompt}
            </p>
            <ToneCopyButton
              value={aiPrompt}
              variant="primary"
              size="sm"
              label={copyPromptLabel}
              copiedLabel={copiedLabel}
              locale={toneCopyLocale}
              className="tone-touch-target w-full shrink-0 sm:w-auto"
            />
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
    </DocsShell>
  );
}
