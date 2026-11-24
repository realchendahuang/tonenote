import { Link, useRouter } from "@tanstack/react-router";
import {
  buildDualThemeComparisonCss,
  computeWcagContrast,
  extractBrandTokens,
  normalizeHexOrNull,
  type ColorMode,
  type ExtractedBrandTokens,
  type SystemKind,
  type SystemManifest,
  type SystemSceneId,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  ArrowLeftRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Moon,
  Shuffle,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { loadSystemPack } from "@/lib/pack-client";
import {
  classifyComparePair,
  CURATED_COMPARE_PAIRS,
  type ComparePairGroup,
} from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type CompareTone = "auto" | ColorMode;
type CuratedGroupFilter = "all" | ComparePairGroup;

const VALID_SCENES: SystemSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

const SCENE_LABELS: Record<SystemSceneId, { zh: string; en: string }> = {
  landing: { zh: "落地页", en: "Landing" },
  workspace: { zh: "工作台", en: "Workspace" },
  "content-or-chat": { zh: "核心交互", en: "Core Scene" },
  "auth-and-settings": { zh: "登录与设置", en: "Auth & Settings" },
  primitives: { zh: "原语实验室", en: "Primitives" },
};

function resolveSystemSlug(candidate: string | undefined, fallback: string): string {
  if (candidate && tonenoteGalleryIndex.systems.some((s) => s.slug === candidate)) {
    return candidate;
  }
  return fallback;
}

function resolveScene(candidate: string | undefined): SystemSceneId {
  if (candidate && VALID_SCENES.includes(candidate as SystemSceneId)) {
    return candidate as SystemSceneId;
  }
  return "landing";
}

function resolveTone(candidate: string | undefined): CompareTone {
  if (candidate === "light" || candidate === "dark" || candidate === "auto") {
    return candidate;
  }
  return "auto";
}

function primaryFontFamily(stack: string): string {
  const first = stack.split(",")[0]?.trim() ?? stack;
  return first.replace(/^["']|["']$/g, "");
}

function downloadCssFile(filename: string, content: string) {
  if (typeof window === "undefined" || !content) return;
  const blob = new Blob([content], { type: "text/css;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

interface LoadedComparePack {
  slug: string;
  manifest: SystemManifest;
  tokensCss: string;
}

export function ComparePage({
  initialA,
  initialB,
  initialScene,
  initialTone,
}: {
  initialA?: string;
  initialB?: string;
  initialScene?: string;
  initialTone?: string;
}) {
  const { locale, cjkEnabled, openDeliveryFor } = useGallery();
  const copy = getGalleryCopy(locale);
  const router = useRouter();

  const [slugA, setSlugA] = React.useState(() => resolveSystemSlug(initialA, "claude"));
  const [slugB, setSlugB] = React.useState(() => resolveSystemSlug(initialB, "linear"));
  const [sceneId, setSceneId] = React.useState<SystemSceneId>(() => resolveScene(initialScene));
  const [tone, setTone] = React.useState<CompareTone>(() => resolveTone(initialTone));
  const [curatedGroup, setCuratedGroup] = React.useState<CuratedGroupFilter>("all");

  React.useEffect(() => {
    if (initialA) setSlugA(resolveSystemSlug(initialA, "claude"));
  }, [initialA]);

  React.useEffect(() => {
    if (initialB) setSlugB(resolveSystemSlug(initialB, "linear"));
  }, [initialB]);

  React.useEffect(() => {
    if (initialScene) setSceneId(resolveScene(initialScene));
  }, [initialScene]);

  React.useEffect(() => {
    if (initialTone) setTone(resolveTone(initialTone));
  }, [initialTone]);

  const systemA = React.useMemo(
    () =>
      tonenoteGalleryIndex.systems.find((s) => s.slug === slugA) ?? tonenoteGalleryIndex.systems[0],
    [slugA]
  );
  const systemB = React.useMemo(
    () =>
      tonenoteGalleryIndex.systems.find((s) => s.slug === slugB) ?? tonenoteGalleryIndex.systems[1],
    [slugB]
  );

  const kindBySlug = React.useMemo(
    () => new Map<string, SystemKind>(tonenoteGalleryIndex.systems.map((s) => [s.slug, s.kind])),
    []
  );

  const visibleCuratedPairs = React.useMemo(() => {
    if (curatedGroup === "all") return CURATED_COMPARE_PAIRS;
    return CURATED_COMPARE_PAIRS.filter(
      (pair) => classifyComparePair(pair, kindBySlug) === curatedGroup
    );
  }, [curatedGroup, kindBySlug]);

  React.useEffect(() => {
    document.title =
      locale === "zh"
        ? `${systemA.name.zh} vs ${systemB.name.zh} · ${copy.compare.title} ｜ ToneNote`
        : `${systemA.name.en} vs ${systemB.name.en} · ${copy.compare.title} — ToneNote`;
  }, [systemA.name, systemB.name, copy.compare.title, locale]);

  const syncUrl = React.useCallback(
    (nextA: string, nextB: string, nextScene: SystemSceneId, nextTone: CompareTone) => {
      void router.navigate({
        to: "/$lang/compare",
        params: { lang: locale },
        search: {
          a: nextA,
          b: nextB,
          scene: nextScene,
          tone: nextTone === "auto" ? undefined : nextTone,
        },
        replace: true,
      });
    },
    [locale, router]
  );

  const handleSelectA = (nextA: string) => {
    setSlugA(nextA);
    syncUrl(nextA, slugB, sceneId, tone);
  };

  const handleSelectB = (nextB: string) => {
    setSlugB(nextB);
    syncUrl(slugA, nextB, sceneId, tone);
  };

  const handleSwap = () => {
    setSlugA(slugB);
    setSlugB(slugA);
    syncUrl(slugB, slugA, sceneId, tone);
  };

  const handleShuffle = () => {
    const source = visibleCuratedPairs.length > 0 ? visibleCuratedPairs : CURATED_COMPARE_PAIRS;
    const others = source.filter(
      (p) => !(p.a === slugA && p.b === slugB) && !(p.a === slugB && p.b === slugA)
    );
    const pool = others.length > 0 ? others : source;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSlugA(pick.a);
    setSlugB(pick.b);
    syncUrl(pick.a, pick.b, sceneId, tone);
  };

  const handleSceneChange = (nextScene: SystemSceneId) => {
    setSceneId(nextScene);
    syncUrl(slugA, slugB, nextScene, tone);
  };

  const handleToneChange = (nextTone: CompareTone) => {
    setTone(nextTone);
    syncUrl(slugA, slugB, sceneId, nextTone);
  };

  const brandGroup = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "brand"),
    []
  );
  const themeGroup = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "theme"),
    []
  );

  const modeA: ColorMode = tone === "auto" ? systemA.defaultMode : tone;
  const modeB: ColorMode = tone === "auto" ? systemB.defaultMode : tone;

  const [packPair, setPackPair] = React.useState<{
    left: LoadedComparePack;
    right: LoadedComparePack;
  } | null>(null);
  const [diffLoading, setDiffLoading] = React.useState(false);
  const [dualCopied, setDualCopied] = React.useState(false);
  const [showDualCss, setShowDualCss] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    setDiffLoading(true);
    Promise.all([loadSystemPack(slugA), loadSystemPack(slugB)])
      .then(([leftPack, rightPack]) => {
        if (!active) return;
        setPackPair({
          left: { slug: slugA, manifest: leftPack.manifest, tokensCss: leftPack.tokensCss },
          right: { slug: slugB, manifest: rightPack.manifest, tokensCss: rightPack.tokensCss },
        });
        setDiffLoading(false);
      })
      .catch(() => {
        if (active) setDiffLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slugA, slugB]);

  const tokenDiffData = React.useMemo<{
    left: ExtractedBrandTokens;
    right: ExtractedBrandTokens;
    dualCss: string;
  } | null>(() => {
    if (!packPair || packPair.left.slug !== slugA || packPair.right.slug !== slugB) {
      return null;
    }
    const leftPack = { manifest: packPair.left.manifest, tokensCss: packPair.left.tokensCss };
    const rightPack = { manifest: packPair.right.manifest, tokensCss: packPair.right.tokensCss };
    return {
      left: extractBrandTokens(leftPack, { includeCjk: cjkEnabled }),
      right: extractBrandTokens(rightPack, { includeCjk: cjkEnabled }),
      dualCss: buildDualThemeComparisonCss(leftPack, rightPack, { includeCjk: cjkEnabled }),
    };
  }, [cjkEnabled, packPair, slugA, slugB]);

  const rightThemeAttr = systemB.slug === systemA.slug ? `${systemB.slug}-alt` : systemB.slug;

  const handleCopyDualCss = async () => {
    if (!tokenDiffData) return;
    try {
      await navigator.clipboard.writeText(tokenDiffData.dualCss);
      setDualCopied(true);
      window.setTimeout(() => setDualCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const panels = [
    { key: "left", system: systemA, mode: modeA },
    { key: "right", system: systemB, mode: modeB },
  ] as const;

  const curatedGroupOptions: Array<{ id: CuratedGroupFilter; label: string }> = [
    { id: "all", label: copy.compare.curatedGroups.all },
    { id: "brand", label: copy.compare.curatedGroups.brand },
    { id: "theme", label: copy.compare.curatedGroups.theme },
    { id: "cross", label: copy.compare.curatedGroups.cross },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-medium tracking-[-0.02em] text-[var(--gallery-ink)] sm:text-3xl">
              {copy.compare.title}
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--gallery-muted)] sm:text-[13px]">
              {copy.compare.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3.5 text-xs font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.05)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            <Shuffle className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.compare.shuffle}</span>
          </button>
        </div>
      </section>

      {/* Dual System Pickers + Scene & Tone Controls */}
      <section className="space-y-3 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4">
        <div className="grid items-end gap-3 md:grid-cols-[1fr_auto_1fr]">
          <label className="min-w-0 space-y-1.5">
            <span className="block font-mono text-[10px] tracking-[0.1em] text-[var(--gallery-muted)] uppercase">
              {copy.compare.leftLabel}
            </span>
            <select
              value={slugA}
              onChange={(e) => handleSelectA(e.target.value)}
              aria-label={copy.compare.leftLabel}
              className="h-9.5 w-full rounded-[10px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)]"
            >
              <optgroup label={copy.home.galleries.brand}>
                {brandGroup.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                  </option>
                ))}
              </optgroup>
              <optgroup label={copy.home.galleries.theme}>
                {themeGroup.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          <button
            type="button"
            onClick={handleSwap}
            title={copy.compare.swap}
            aria-label={copy.compare.swap}
            className="inline-flex h-9.5 items-center justify-center gap-1.5 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="md:hidden">{copy.compare.swap}</span>
          </button>

          <label className="min-w-0 space-y-1.5">
            <span className="block font-mono text-[10px] tracking-[0.1em] text-[var(--gallery-muted)] uppercase">
              {copy.compare.rightLabel}
            </span>
            <select
              value={slugB}
              onChange={(e) => handleSelectB(e.target.value)}
              aria-label={copy.compare.rightLabel}
              className="h-9.5 w-full rounded-[10px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)]"
            >
              <optgroup label={copy.home.galleries.brand}>
                {brandGroup.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                  </option>
                ))}
              </optgroup>
              <optgroup label={copy.home.galleries.theme}>
                {themeGroup.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                  </option>
                ))}
              </optgroup>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gallery-border)] pt-3">
          {/* Synchronized Scene Switcher */}
          <div
            role="tablist"
            aria-label={locale === "zh" ? "对比场景" : "Compare scene"}
            className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
          >
            {VALID_SCENES.map((id) => {
              const active = sceneId === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSceneChange(id)}
                  className={[
                    "rounded-full px-3 py-1 text-xs font-medium transition-all duration-150",
                    active
                      ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {SCENE_LABELS[id][locale]}
                </button>
              );
            })}
          </div>

          {/* Synchronized Tone Switcher */}
          <div
            role="group"
            aria-label={copy.home.polarityLabel}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
          >
            {(
              [
                { id: "auto", label: copy.compare.modeAuto, icon: null },
                {
                  id: "light",
                  label: copy.compare.modeLight,
                  icon: <Sun className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />,
                },
                {
                  id: "dark",
                  label: copy.compare.modeDark,
                  icon: <Moon className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />,
                },
              ] as const
            ).map((opt) => {
              const active = tone === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleToneChange(opt.id)}
                  className={[
                    "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150",
                    active
                      ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {opt.icon}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Curated Pair Group Switcher + Preset Chips */}
        <div className="space-y-2 border-t border-[var(--gallery-border)]/70 pt-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex shrink-0 items-center gap-1 pr-1 font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-faint)] uppercase">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>{copy.compare.curatedLabel}</span>
            </span>
            {curatedGroupOptions.map((opt) => {
              const active = curatedGroup === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCuratedGroup(opt.id)}
                  className={[
                    "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                    active
                      ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto pt-0.5 [&::-webkit-scrollbar]:hidden">
            {visibleCuratedPairs.map((pair) => {
              const active =
                (pair.a === slugA && pair.b === slugB) || (pair.a === slugB && pair.b === slugA);
              return (
                <button
                  key={`${pair.a}:${pair.b}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setSlugA(pair.a);
                    setSlugB(pair.b);
                    syncUrl(pair.a, pair.b, sceneId, tone);
                  }}
                  className={[
                    "shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors",
                    active
                      ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {pair.label[locale]}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Split Live Interactive Comparison Stage */}
      <section className="grid gap-5 xl:grid-cols-2">
        {panels.map(({ key, system, mode }) => {
          const shortTag = system.shortTag?.[locale] ?? "";
          const routeSeg = system.kind === "theme" ? "themes" : "brands";
          const detailRoute =
            system.kind === "theme" ? "/$lang/themes/$slug" : "/$lang/brands/$slug";
          const iframeSrc = `/${locale}/${routeSeg}/${system.slug}/preview/${sceneId}?mode=${mode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;
          return (
            <div
              key={`${key}:${system.slug}`}
              className="flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/80 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center gap-1">
                    {system.swatches.slice(0, 3).map((sw) => (
                      <span
                        key={sw.label}
                        title={`${sw.label} (${sw.hex})`}
                        style={{ backgroundColor: sw.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                      />
                    ))}
                  </div>
                  <span className="truncate text-xs font-medium text-[var(--gallery-ink)]">
                    {system.name[locale]}
                  </span>
                  {shortTag ? (
                    <span className="hidden shrink-0 text-[11px] text-[var(--gallery-muted)] sm:inline">
                      {shortTag}
                    </span>
                  ) : null}
                  <span className="shrink-0 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-1.5 py-0.5 text-[10px] text-[var(--gallery-muted)]">
                    {system.kind === "theme"
                      ? copy.home.galleries.theme
                      : copy.home.galleries.brand}
                  </span>
                  <span className="shrink-0 rounded-full border border-[var(--gallery-border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--gallery-muted)] uppercase">
                    {mode}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openDeliveryFor(system.slug, sceneId)}
                    className="rounded-full bg-[var(--gallery-ink)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
                  >
                    {copy.actions.useWithAi}
                  </button>
                  <Link
                    to={detailRoute}
                    params={{ lang: locale, slug: system.slug }}
                    search={{ scene: sceneId, mode }}
                    className="rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.compare.openSystem}
                  </Link>
                </div>
              </div>

              <div className="h-[680px] w-full bg-[var(--gallery-bg)]">
                <iframe
                  key={`${key}-${iframeSrc}`}
                  src={iframeSrc}
                  title={`${system.name[locale]} · ${SCENE_LABELS[sceneId][locale]}`}
                  className="block h-full w-full border-0 bg-transparent"
                />
              </div>
            </div>
          );
        })}
      </section>

      {/* Token Diff & Dual-Theme Comparison Export */}
      <section className="min-w-0 space-y-4 overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base font-medium tracking-[-0.01em] text-[var(--gallery-ink)]">
              {copy.compare.tokenDiffTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--gallery-muted)]">
              {copy.compare.tokenDiffSubtitle(systemA.slug, rightThemeAttr)}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!tokenDiffData}
              onClick={handleCopyDualCss}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-3.5 text-xs font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {dualCopied ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{dualCopied ? copy.actions.copied : copy.compare.copyDualCss}</span>
            </button>

            <button
              type="button"
              disabled={!tokenDiffData}
              onClick={() =>
                tokenDiffData &&
                downloadCssFile(
                  `tonenote-${systemA.slug}-vs-${rightThemeAttr}.css`,
                  tokenDiffData.dualCss
                )
              }
              className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.compare.downloadDualCss}</span>
            </button>
          </div>
        </div>

        {diffLoading && !tokenDiffData ? (
          <p className="py-4 font-mono text-xs text-[var(--gallery-muted)]">
            {copy.compare.loadingDiff}
          </p>
        ) : tokenDiffData ? (
          <>
            <div className="grid gap-4 md:grid-cols-2">
              {(
                [
                  {
                    side: "left",
                    system: systemA,
                    mode: modeA,
                    themeAttr: systemA.slug,
                    tokens: tokenDiffData.left,
                  },
                  {
                    side: "right",
                    system: systemB,
                    mode: modeB,
                    themeAttr: rightThemeAttr,
                    tokens: tokenDiffData.right,
                  },
                ] as const
              ).map(({ side, system, mode, themeAttr, tokens }) => {
                const pal = tokens[mode];
                const contrast = computeWcagContrast(pal.foreground, pal.background);
                const swatchItems = [
                  { label: "Canvas", value: pal.background },
                  { label: "Surface", value: pal.card },
                  { label: "Ink", value: pal.foreground },
                  { label: "Primary", value: pal.primary },
                  { label: "Muted", value: pal.mutedForeground },
                  { label: "Border", value: pal.border },
                ];

                return (
                  <div
                    key={`${side}-${system.slug}`}
                    className="min-w-0 space-y-3 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)]/70 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="truncate text-xs font-medium text-[var(--gallery-ink)]">
                          {system.name[locale]}
                        </span>
                        <code className="shrink-0 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--gallery-muted)]">
                          data-theme=&quot;{themeAttr}&quot;
                        </code>
                      </div>

                      <Link
                        to="/$lang/playground"
                        params={{ lang: locale }}
                        search={{ base: system.slug, mode }}
                        className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
                      >
                        <Sliders className="h-3 w-3" aria-hidden="true" />
                        <span>{copy.compare.openPlayground}</span>
                      </Link>
                    </div>

                    {/* Semantic Swatches */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--gallery-muted)]">
                        <span className="tracking-[0.08em] uppercase">
                          {copy.compare.swatchesLabel} ({mode})
                        </span>
                        <span>
                          {copy.compare.contrastLabel}: {contrast.formatted} ({contrast.grade})
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                        {swatchItems.map((sw) => (
                          <div
                            key={sw.label}
                            className="flex min-w-0 items-center gap-2 rounded-[9px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-1.5"
                          >
                            <span
                              aria-hidden="true"
                              style={{ backgroundColor: sw.value }}
                              className="h-4 w-4 shrink-0 rounded-[4px] border border-black/15"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[10px] text-[var(--gallery-muted)]">
                                {sw.label}
                              </p>
                              <p className="truncate font-mono text-[10px] font-medium text-[var(--gallery-ink)]">
                                {normalizeHexOrNull(sw.value) ?? sw.value}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Radii & Typography */}
                    <div className="grid gap-2 border-t border-[var(--gallery-border)] pt-2.5 sm:grid-cols-2">
                      <div className="min-w-0 space-y-1">
                        <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                          {copy.compare.radiiLabel}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[var(--gallery-ink)]">
                          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5">
                            <span
                              aria-hidden="true"
                              className="h-2.5 w-2.5 border border-current"
                              style={{ borderRadius: tokens.radii.control }}
                            />
                            ctrl {tokens.radii.control}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-[6px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5">
                            <span
                              aria-hidden="true"
                              className="h-2.5 w-2.5 border border-current"
                              style={{ borderRadius: tokens.radii.card }}
                            />
                            card {tokens.radii.card}
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 space-y-1">
                        <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                          {copy.compare.fontsLabel}
                        </span>
                        <p className="truncate font-mono text-[11px] text-[var(--gallery-ink)]">
                          {primaryFontFamily(tokens.typography.display)} ·{" "}
                          {primaryFontFamily(tokens.typography.sans)} ·{" "}
                          {primaryFontFamily(tokens.typography.mono)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expandable Dual-Theme CSS Preview */}
            <div className="border-t border-[var(--gallery-border)] pt-3">
              <button
                type="button"
                aria-expanded={showDualCss}
                onClick={() => setShowDualCss((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--gallery-secondary)] transition-colors hover:text-[var(--gallery-ink)]"
              >
                {showDualCss ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {showDualCss ? copy.compare.previewCssHide : copy.compare.previewCssShow}
                </span>
                <span className="text-[11px] text-[var(--gallery-faint)]">
                  ({tokenDiffData.dualCss.split("\n").length} lines ·{" "}
                  {(tokenDiffData.dualCss.length / 1024).toFixed(1)} KB)
                </span>
              </button>

              {showDualCss ? (
                <pre className="mt-2.5 max-h-72 overflow-x-auto overflow-y-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--gallery-ink)]">
                  <code>{tokenDiffData.dualCss}</code>
                </pre>
              ) : null}
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}
