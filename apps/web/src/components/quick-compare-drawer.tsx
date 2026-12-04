import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import {
  buildDualThemeComparisonCss,
  computeWcagContrast,
  extractBrandTokens,
  normalizeHexOrNull,
  type ColorMode,
  type ExtractedBrandTokens,
  type SystemSceneId,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  ArrowLeftRight,
  Check,
  Columns2,
  Copy,
  Download,
  ExternalLink,
  Moon,
  Sun,
  TableProperties,
  X,
} from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import { ToneStatusPill } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import { getLocalizedDetailRoute } from "@/lib/locale-url";
import {
  DEFAULT_SYSTEM_SCENES,
  loadSystemPack,
  type LoadedSystemTokenPack,
} from "@/lib/pack-client";
import { downloadTextFile } from "@/lib/preview-utils";
import { useGallery } from "@/state/gallery-store";

type CompareViewTab = "split" | "tokens";

function formatHexReadout(raw: string): string {
  const hex = normalizeHexOrNull(raw);
  return hex ? hex.toUpperCase() : raw;
}

function primaryFont(stack: string): string {
  return (stack.split(",")[0] ?? stack).trim().replace(/^["']|["']$/g, "");
}

export function QuickCompareDrawer() {
  const {
    locale,
    cjkEnabled,
    pinnedCompareSlugs,
    swapPinnedCompare,
    compareDrawerOpen,
    closeCompareDrawer,
  } = useGallery();
  const copy = getGalleryCopy(locale);

  const leftSlug = pinnedCompareSlugs[0];
  const rightSlug = pinnedCompareSlugs[1];

  const leftEntry = React.useMemo(
    () => tonenoteGalleryIndex.systems.find((s) => s.slug === leftSlug),
    [leftSlug]
  );
  const rightEntry = React.useMemo(
    () => tonenoteGalleryIndex.systems.find((s) => s.slug === rightSlug),
    [rightSlug]
  );

  const [activeScene, setActiveScene] = React.useState<SystemSceneId>("landing");
  const [mode, setMode] = React.useState<ColorMode>("light");
  const [viewTab, setViewTab] = React.useState<CompareViewTab>("split");
  const [leftPack, setLeftPack] = React.useState<LoadedSystemTokenPack | null>(null);
  const [rightPack, setRightPack] = React.useState<LoadedSystemTokenPack | null>(null);
  const [packsLoading, setPacksLoading] = React.useState<boolean>(false);
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!compareDrawerOpen || !leftSlug || !rightSlug) return;
    let active = true;
    setPacksLoading(true);
    Promise.all([loadSystemPack(leftSlug), loadSystemPack(rightSlug)])
      .then(([leftLoaded, rightLoaded]) => {
        if (!active) return;
        setLeftPack(leftLoaded);
        setRightPack(rightLoaded);
        setPacksLoading(false);
      })
      .catch(() => {
        if (active) setPacksLoading(false);
      });
    return () => {
      active = false;
    };
  }, [compareDrawerOpen, leftSlug, rightSlug]);

  const leftTokens = React.useMemo<ExtractedBrandTokens | null>(() => {
    if (!leftPack || leftPack.manifest.slug !== leftSlug) return null;
    try {
      return extractBrandTokens(leftPack, { includeCjk: cjkEnabled });
    } catch {
      return null;
    }
  }, [leftPack, leftSlug, cjkEnabled]);

  const rightTokens = React.useMemo<ExtractedBrandTokens | null>(() => {
    if (!rightPack || rightPack.manifest.slug !== rightSlug) return null;
    try {
      return extractBrandTokens(rightPack, { includeCjk: cjkEnabled });
    } catch {
      return null;
    }
  }, [rightPack, rightSlug, cjkEnabled]);

  const dualThemeCss = React.useMemo(() => {
    if (
      !leftPack ||
      !rightPack ||
      leftPack.manifest.slug !== leftSlug ||
      rightPack.manifest.slug !== rightSlug
    ) {
      return "";
    }
    try {
      return buildDualThemeComparisonCss(leftPack, rightPack, { includeCjk: cjkEnabled });
    } catch {
      return "";
    }
  }, [leftPack, rightPack, leftSlug, rightSlug, cjkEnabled]);

  const handleCopy = async (key: string, text: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  if (!compareDrawerOpen || !leftEntry || !rightEntry) return null;

  const leftPalette = leftTokens?.[mode] ?? null;
  const rightPalette = rightTokens?.[mode] ?? null;

  const colorDiffRows =
    leftPalette && rightPalette
      ? [
          {
            key: "background",
            label: copy.detail.semanticRoleNames.background,
            left: leftPalette.background,
            right: rightPalette.background,
          },
          {
            key: "card",
            label: copy.detail.semanticRoleNames.card,
            left: leftPalette.card,
            right: rightPalette.card,
          },
          {
            key: "foreground",
            label: copy.detail.semanticRoleNames.foreground,
            left: leftPalette.foreground,
            right: rightPalette.foreground,
            leftContrast: computeWcagContrast(
              leftPalette.foreground,
              leftPalette.background,
              leftPalette.background
            ),
            rightContrast: computeWcagContrast(
              rightPalette.foreground,
              rightPalette.background,
              rightPalette.background
            ),
          },
          {
            key: "mutedForeground",
            label: copy.detail.semanticRoleNames.mutedForeground,
            left: leftPalette.mutedForeground,
            right: rightPalette.mutedForeground,
            leftContrast: computeWcagContrast(
              leftPalette.mutedForeground,
              leftPalette.background,
              leftPalette.background
            ),
            rightContrast: computeWcagContrast(
              rightPalette.mutedForeground,
              rightPalette.background,
              rightPalette.background
            ),
          },
          {
            key: "primary",
            label: copy.detail.semanticRoleNames.primary,
            left: leftPalette.primary,
            right: rightPalette.primary,
            leftContrast: computeWcagContrast(
              leftPalette.primaryForeground,
              leftPalette.primary,
              leftPalette.background
            ),
            rightContrast: computeWcagContrast(
              rightPalette.primaryForeground,
              rightPalette.primary,
              rightPalette.background
            ),
          },
          {
            key: "primaryForeground",
            label: copy.detail.semanticRoleNames.primaryForeground,
            left: leftPalette.primaryForeground,
            right: rightPalette.primaryForeground,
          },
          {
            key: "accent",
            label: copy.detail.semanticRoleNames.accent,
            left: leftPalette.accent,
            right: rightPalette.accent,
          },
          {
            key: "border",
            label: copy.detail.semanticRoleNames.border,
            left: leftPalette.border,
            right: rightPalette.border,
          },
        ]
      : [];

  return (
    <Dialog.Root open={compareDrawerOpen} onOpenChange={(open) => !open && closeCompareDrawer()}>
      <Dialog.Portal>
        <Dialog.Overlay
          style={{ backgroundColor: "var(--tone-scrim)" }}
          className="tone-modal-scrim fixed inset-0 z-[1000]"
        />
        <Dialog.Content
          data-tone-mode={mode === "dark" ? "dark" : "light"}
          style={{
            backgroundColor: "var(--tone-bg)",
            color: "var(--tone-ink)",
            fontFamily: "var(--tone-font-sans)",
          }}
          className="fixed inset-0 z-[1001] flex flex-col overflow-hidden focus-visible:outline-none"
        >
          <Dialog.Title className="sr-only">{copy.compare.drawerTitle}</Dialog.Title>
          <Dialog.Description className="sr-only">
            {leftEntry.name[locale]} vs {rightEntry.name[locale]}
          </Dialog.Description>

          {/* Top Bar (Tone UI Glass Bar) */}
          <header className="tone-chrome-glass-bar z-20 flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-5">
            {/* Left: Pair Identity + Swap */}
            <div className="flex min-w-0 items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor:
                      leftEntry.swatches[2]?.hex ?? leftEntry.swatches[0]?.hex ?? "#09090b",
                  }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--tone-border-strong)]"
                />
                <span className="max-w-[110px] truncate sm:max-w-[150px]">
                  {leftEntry.name[locale]}
                </span>
              </span>

              <button
                type="button"
                onClick={swapPinnedCompare}
                aria-label={copy.compare.swapOrder}
                title={copy.compare.swapOrder}
                className="tone-surface tone-pressable tone-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
              </button>

              <span className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]">
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor:
                      rightEntry.swatches[2]?.hex ?? rightEntry.swatches[0]?.hex ?? "#09090b",
                  }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--tone-border-strong)]"
                />
                <span className="max-w-[110px] truncate sm:max-w-[150px]">
                  {rightEntry.name[locale]}
                </span>
              </span>
            </div>

            {/* Center: Shared Scene Switcher + Light/Dark + View Toggle */}
            <div className="tone-no-scrollbar flex flex-wrap items-center gap-2 overflow-x-auto">
              {viewTab === "split" ? (
                <div
                  role="tablist"
                  aria-label={locale === "zh" ? "共享场景" : "Shared scene"}
                  className="flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px]"
                >
                  {DEFAULT_SYSTEM_SCENES.map((scene) => {
                    const active = scene.id === activeScene;
                    return (
                      <button
                        key={scene.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveScene(scene.id)}
                        className={[
                          "tone-focus tone-pressable shrink-0 cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                          active
                            ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                            : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {scene.title[locale]}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div
                role="group"
                aria-label="Color mode"
                className="flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px]"
              >
                <button
                  type="button"
                  aria-pressed={mode === "light"}
                  aria-label={copy.detail.modeShort.light}
                  onClick={() => setMode("light")}
                  className={[
                    "tone-focus tone-pressable inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)]",
                    mode === "light"
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-pressed={mode === "dark"}
                  aria-label={copy.detail.modeShort.dark}
                  onClick={() => setMode("dark")}
                  className={[
                    "tone-focus tone-pressable inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)]",
                    mode === "dark"
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
              </div>

              <div
                role="tablist"
                aria-label={copy.compare.drawerTitle}
                className="flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewTab === "split"}
                  onClick={() => setViewTab("split")}
                  className={[
                    "tone-focus tone-pressable inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    viewTab === "split"
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Columns2 className="h-3 w-3" />
                  <span>{copy.compare.viewSplit}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewTab === "tokens"}
                  onClick={() => setViewTab("tokens")}
                  className={[
                    "tone-focus tone-pressable inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    viewTab === "tokens"
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <TableProperties className="h-3 w-3" />
                  <span>{copy.compare.viewTokens}</span>
                </button>
              </div>
            </div>

            {/* Right: Dual-Theme CSS Export + Close */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                disabled={!dualThemeCss}
                onClick={() => handleCopy("dual-css", dualThemeCss)}
                className="tone-surface tone-pressable tone-focus inline-flex h-7.5 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {copiedKey === "dual-css" ? (
                  <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span className="hidden sm:inline">
                  {copiedKey === "dual-css" ? copy.actions.copied : copy.compare.dualCssCopy}
                </span>
              </button>

              <button
                type="button"
                disabled={!dualThemeCss}
                onClick={() =>
                  downloadTextFile(
                    `${leftEntry.slug}-vs-${rightEntry.slug}.dual-theme.css`,
                    dualThemeCss,
                    "text/css;charset=utf-8"
                  )
                }
                className="tone-pressable tone-focus inline-flex h-7.5 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download className="h-3 w-3" />
                <span className="hidden md:inline">{copy.compare.dualCssDownload}</span>
              </button>

              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close"
                  className="tone-surface tone-pressable tone-focus inline-flex h-7.5 w-7.5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>
          </header>

          {/* Body: Side-by-Side Interactive Preview OR Token Diff & Dual CSS */}
          {viewTab === "split" ? (
            <div className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-[var(--tone-border)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
              {[
                { entry: leftEntry, pack: leftPack },
                { entry: rightEntry, pack: rightPack },
              ].map(({ entry, pack }) => (
                <div key={entry.slug} className="flex min-h-0 flex-col">
                  <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2 text-xs">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-semibold text-[var(--tone-ink)]">
                        {entry.name[locale]}
                      </span>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="shrink-0 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] text-[var(--tone-ink-muted)]"
                      >
                        {entry.defaultMode}
                      </span>
                    </div>

                    <Link
                      to={getLocalizedDetailRoute(locale, entry.kind)}
                      params={{ slug: entry.slug }}
                      search={{ view: "detail", scene: activeScene, mode }}
                      onClick={closeCompareDrawer}
                      className="tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] text-[11px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{copy.compare.openDetail}</span>
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </div>

                  <div className="tone-overscroll-contain min-h-0 flex-1 overflow-auto">
                    <BrandPreviewFrame
                      slug={entry.slug}
                      fontImportUrls={pack?.manifest.fontImportUrls ?? []}
                      sceneId={activeScene}
                      mode={mode}
                      locale={locale}
                      cjkEnabled={cjkEnabled}
                      contained={true}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="tone-overscroll-contain min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-8">
              <div className="mx-auto max-w-5xl space-y-6">
                {packsLoading || !leftTokens || !rightTokens ? (
                  <p
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="py-16 text-center text-xs text-[var(--tone-ink-muted)]"
                  >
                    {copy.compare.loadingSystems}
                  </p>
                ) : (
                  <>
                    {/* Semantic Color Diff Table */}
                    <section className="tone-card overflow-hidden">
                      <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-3 text-xs font-semibold text-[var(--tone-ink)]">
                        {copy.compare.sectionColors} ({copy.detail.modeShort[mode]})
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--tone-border)] text-[var(--tone-ink-muted)]">
                              <th className="px-5 py-2.5 font-medium">
                                {copy.compare.tokenRoleCol}
                              </th>
                              <th className="px-5 py-2.5 font-medium">{leftEntry.name[locale]}</th>
                              <th className="px-5 py-2.5 font-medium">{rightEntry.name[locale]}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {colorDiffRows.map((row) => (
                              <tr
                                key={row.key}
                                className="border-b border-[var(--tone-border-subtle)] last:border-b-0"
                              >
                                <td className="px-5 py-2.5 font-medium text-[var(--tone-ink-secondary)]">
                                  {row.label}
                                </td>
                                <td className="px-5 py-2.5">
                                  <div className="flex items-center gap-2">
                                    <span
                                      aria-hidden="true"
                                      style={{ backgroundColor: row.left }}
                                      className="h-4.5 w-4.5 shrink-0 rounded-[4px] border border-[var(--tone-border-strong)]"
                                    />
                                    <code
                                      style={{ fontFamily: "var(--tone-font-mono)" }}
                                      className="tone-tabular text-[11px] text-[var(--tone-ink)]"
                                    >
                                      {formatHexReadout(row.left)}
                                    </code>
                                    {row.leftContrast ? (
                                      <ToneStatusPill
                                        tone={
                                          row.leftContrast.passesAA
                                            ? "success"
                                            : row.leftContrast.passesAALarge
                                              ? "warning"
                                              : "danger"
                                        }
                                      >
                                        {row.leftContrast.formatted}
                                      </ToneStatusPill>
                                    ) : null}
                                  </div>
                                </td>
                                <td className="px-5 py-2.5">
                                  <div className="flex items-center gap-2">
                                    <span
                                      aria-hidden="true"
                                      style={{ backgroundColor: row.right }}
                                      className="h-4.5 w-4.5 shrink-0 rounded-[4px] border border-[var(--tone-border-strong)]"
                                    />
                                    <code
                                      style={{ fontFamily: "var(--tone-font-mono)" }}
                                      className="tone-tabular text-[11px] text-[var(--tone-ink)]"
                                    >
                                      {formatHexReadout(row.right)}
                                    </code>
                                    {row.rightContrast ? (
                                      <ToneStatusPill
                                        tone={
                                          row.rightContrast.passesAA
                                            ? "success"
                                            : row.rightContrast.passesAALarge
                                              ? "warning"
                                              : "danger"
                                        }
                                      >
                                        {row.rightContrast.formatted}
                                      </ToneStatusPill>
                                    ) : null}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </section>

                    {/* Typography & Radii Diff */}
                    <div className="grid gap-4 lg:grid-cols-2">
                      <section className="tone-card overflow-hidden">
                        <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-3 text-xs font-semibold text-[var(--tone-ink)]">
                          {copy.compare.sectionTypography}
                        </div>
                        <table className="w-full border-collapse text-left text-xs">
                          <tbody>
                            {(
                              [
                                {
                                  label: copy.detail.typeDisplayLabel,
                                  left: primaryFont(leftTokens.typography.display),
                                  right: primaryFont(rightTokens.typography.display),
                                },
                                {
                                  label: copy.detail.typeBodyLabel,
                                  left: primaryFont(leftTokens.typography.sans),
                                  right: primaryFont(rightTokens.typography.sans),
                                },
                                {
                                  label: copy.detail.typeMonoLabel,
                                  left: primaryFont(leftTokens.typography.mono),
                                  right: primaryFont(rightTokens.typography.mono),
                                },
                              ] as const
                            ).map((row) => (
                              <tr
                                key={row.label}
                                className="border-b border-[var(--tone-border-subtle)] last:border-b-0"
                              >
                                <td className="px-4 py-2.5 text-[var(--tone-ink-muted)]">
                                  {row.label}
                                </td>
                                <td
                                  style={{ fontFamily: "var(--tone-font-mono)" }}
                                  className="px-4 py-2.5 text-[11px] text-[var(--tone-ink)]"
                                >
                                  {row.left}
                                </td>
                                <td
                                  style={{ fontFamily: "var(--tone-font-mono)" }}
                                  className="px-4 py-2.5 text-[11px] text-[var(--tone-ink)]"
                                >
                                  {row.right}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </section>

                      <section className="tone-card overflow-hidden">
                        <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-3 text-xs font-semibold text-[var(--tone-ink)]">
                          {copy.compare.sectionRadii}
                        </div>
                        <table className="w-full border-collapse text-left text-xs">
                          <tbody>
                            {(
                              [
                                {
                                  label: copy.detail.radiiRoles.sm,
                                  left: leftTokens.radii.sm,
                                  right: rightTokens.radii.sm,
                                },
                                {
                                  label: copy.detail.radiiRoles.control,
                                  left: leftTokens.radii.control,
                                  right: rightTokens.radii.control,
                                },
                                {
                                  label: copy.detail.radiiRoles.card,
                                  left: leftTokens.radii.card,
                                  right: rightTokens.radii.card,
                                },
                                {
                                  label: copy.compare.defaultModeLabel,
                                  left: leftEntry.defaultMode,
                                  right: rightEntry.defaultMode,
                                },
                              ] as const
                            ).map((row) => (
                              <tr
                                key={row.label}
                                className="border-b border-[var(--tone-border-subtle)] last:border-b-0"
                              >
                                <td className="px-4 py-2.5 text-[var(--tone-ink-muted)]">
                                  {row.label}
                                </td>
                                <td
                                  style={{ fontFamily: "var(--tone-font-mono)" }}
                                  className="tone-tabular px-4 py-2.5 text-[11px] text-[var(--tone-ink)]"
                                >
                                  {row.left}
                                </td>
                                <td
                                  style={{ fontFamily: "var(--tone-font-mono)" }}
                                  className="tone-tabular px-4 py-2.5 text-[11px] text-[var(--tone-ink)]"
                                >
                                  {row.right}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </section>
                    </div>

                    {/* Dual-Theme Comparison CSS Preview */}
                    {dualThemeCss ? (
                      <section className="tone-card overflow-hidden">
                        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-3 text-xs">
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="font-medium text-[var(--tone-ink)]"
                          >
                            {copy.compare.dualCssTitle}
                          </span>
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="tone-tabular text-[10px] text-[var(--tone-ink-faint)]"
                          >
                            {(dualThemeCss.length / 1024).toFixed(1)} KB
                          </span>
                        </div>
                        <pre
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="max-h-[300px] overflow-auto bg-[var(--tone-bg-surface)] p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                        >
                          {dualThemeCss.slice(0, 12000) +
                            (dualThemeCss.length > 12000
                              ? "\n… (copy or download for complete dual-theme stylesheet)"
                              : "")}
                        </pre>
                      </section>
                    ) : null}
                  </>
                )}
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
