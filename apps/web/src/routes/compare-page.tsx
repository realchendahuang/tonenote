import { Link, useRouter } from "@tanstack/react-router";
import type { BrandSceneId, ColorMode } from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { ArrowLeftRight, Moon, Shuffle, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { CURATED_COMPARE_PAIRS } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type CompareTone = "auto" | ColorMode;

const VALID_SCENES: BrandSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

const SCENE_LABELS: Record<BrandSceneId, { zh: string; en: string }> = {
  landing: { zh: "落地页", en: "Landing" },
  workspace: { zh: "工作台", en: "Workspace" },
  "content-or-chat": { zh: "核心交互", en: "Core Scene" },
  "auth-and-settings": { zh: "登录与设置", en: "Auth & Settings" },
  primitives: { zh: "原语实验室", en: "Primitives" },
};

function resolveBrandSlug(candidate: string | undefined, fallback: string): string {
  if (candidate && tonenoteManifestIndex.brands.some((b) => b.slug === candidate)) {
    return candidate;
  }
  return fallback;
}

function resolveScene(candidate: string | undefined): BrandSceneId {
  if (candidate && VALID_SCENES.includes(candidate as BrandSceneId)) {
    return candidate as BrandSceneId;
  }
  return "landing";
}

function resolveTone(candidate: string | undefined): CompareTone {
  if (candidate === "light" || candidate === "dark" || candidate === "auto") {
    return candidate;
  }
  return "auto";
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

  const [slugA, setSlugA] = React.useState(() => resolveBrandSlug(initialA, "claude"));
  const [slugB, setSlugB] = React.useState(() => resolveBrandSlug(initialB, "bloomberg-quant"));
  const [sceneId, setSceneId] = React.useState<BrandSceneId>(() => resolveScene(initialScene));
  const [tone, setTone] = React.useState<CompareTone>(() => resolveTone(initialTone));

  React.useEffect(() => {
    if (initialA) setSlugA(resolveBrandSlug(initialA, "claude"));
  }, [initialA]);

  React.useEffect(() => {
    if (initialB) setSlugB(resolveBrandSlug(initialB, "bloomberg-quant"));
  }, [initialB]);

  React.useEffect(() => {
    if (initialScene) setSceneId(resolveScene(initialScene));
  }, [initialScene]);

  React.useEffect(() => {
    if (initialTone) setTone(resolveTone(initialTone));
  }, [initialTone]);

  const brandA = React.useMemo(
    () =>
      tonenoteManifestIndex.brands.find((b) => b.slug === slugA) ?? tonenoteManifestIndex.brands[0],
    [slugA]
  );
  const brandB = React.useMemo(
    () =>
      tonenoteManifestIndex.brands.find((b) => b.slug === slugB) ?? tonenoteManifestIndex.brands[1],
    [slugB]
  );

  React.useEffect(() => {
    document.title =
      locale === "zh"
        ? `${brandA.name.zh} vs ${brandB.name.zh} · ${copy.compare.title} ｜ ToneNote`
        : `${brandA.name.en} vs ${brandB.name.en} · ${copy.compare.title} — ToneNote`;
  }, [brandA.name, brandB.name, copy.compare.title, locale]);

  const syncUrl = React.useCallback(
    (nextA: string, nextB: string, nextScene: BrandSceneId, nextTone: CompareTone) => {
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
    const others = CURATED_COMPARE_PAIRS.filter(
      (p) => !(p.a === slugA && p.b === slugB) && !(p.a === slugB && p.b === slugA)
    );
    const pool = others.length > 0 ? others : CURATED_COMPARE_PAIRS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSlugA(pick.a);
    setSlugB(pick.b);
    syncUrl(pick.a, pick.b, sceneId, tone);
  };

  const handleSceneChange = (nextScene: BrandSceneId) => {
    setSceneId(nextScene);
    syncUrl(slugA, slugB, nextScene, tone);
  };

  const handleToneChange = (nextTone: CompareTone) => {
    setTone(nextTone);
    syncUrl(slugA, slugB, sceneId, nextTone);
  };

  const brandGroup = React.useMemo(
    () => tonenoteManifestIndex.brands.filter((b) => b.kind === "brand"),
    []
  );
  const movementGroup = React.useMemo(
    () => tonenoteManifestIndex.brands.filter((b) => b.kind === "movement"),
    []
  );

  const modeA: ColorMode = tone === "auto" ? brandA.defaultMode : tone;
  const modeB: ColorMode = tone === "auto" ? brandB.defaultMode : tone;

  const panels = [
    { key: "left", brand: brandA, mode: modeA },
    { key: "right", brand: brandB, mode: modeB },
  ] as const;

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
              <optgroup label={`${copy.home.filters.brand} (${brandGroup.length})`}>
                {brandGroup.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name[locale]} ·{" "}
                    {b.shortTag?.[locale] ?? copy.home.shortTags[b.slug] ?? b.slug}
                  </option>
                ))}
              </optgroup>
              <optgroup label={`${copy.home.filters.movement} (${movementGroup.length})`}>
                {movementGroup.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name[locale]} ·{" "}
                    {b.shortTag?.[locale] ?? copy.home.shortTags[b.slug] ?? b.slug}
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
              <optgroup label={`${copy.home.filters.brand} (${brandGroup.length})`}>
                {brandGroup.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name[locale]} ·{" "}
                    {b.shortTag?.[locale] ?? copy.home.shortTags[b.slug] ?? b.slug}
                  </option>
                ))}
              </optgroup>
              <optgroup label={`${copy.home.filters.movement} (${movementGroup.length})`}>
                {movementGroup.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {b.name[locale]} ·{" "}
                    {b.shortTag?.[locale] ?? copy.home.shortTags[b.slug] ?? b.slug}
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

        {/* Curated High-Contrast Preset Chips */}
        <div className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto pt-0.5 [&::-webkit-scrollbar]:hidden">
          <span className="inline-flex shrink-0 items-center gap-1 pr-1 font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-faint)] uppercase">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>{copy.compare.curatedLabel}</span>
          </span>
          {CURATED_COMPARE_PAIRS.map((pair) => {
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
      </section>

      {/* Split Live Interactive Comparison Stage */}
      <section className="grid gap-5 xl:grid-cols-2">
        {panels.map(({ key, brand, mode }) => {
          const shortTag = brand.shortTag?.[locale] ?? copy.home.shortTags[brand.slug] ?? "";
          const iframeSrc = `/${locale}/brands/${brand.slug}/preview/${sceneId}?mode=${mode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;
          return (
            <div
              key={`${key}:${brand.slug}`}
              className="flex min-w-0 flex-col overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/80 px-4 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center gap-1">
                    {brand.swatches.slice(0, 3).map((sw) => (
                      <span
                        key={sw.label}
                        title={`${sw.label} (${sw.hex})`}
                        style={{ backgroundColor: sw.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-black/15"
                      />
                    ))}
                  </div>
                  <span className="truncate text-xs font-medium text-[var(--gallery-ink)]">
                    {brand.name[locale]}
                  </span>
                  {shortTag ? (
                    <span className="hidden shrink-0 text-[11px] text-[var(--gallery-muted)] sm:inline">
                      {shortTag}
                    </span>
                  ) : null}
                  <span className="shrink-0 rounded-full border border-[var(--gallery-border)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--gallery-muted)] uppercase">
                    {mode}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openDeliveryFor(brand.slug, sceneId)}
                    className="rounded-full bg-[var(--gallery-ink)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
                  >
                    {copy.actions.useWithAi}
                  </button>
                  <Link
                    to="/$lang/brands/$slug"
                    params={{ lang: locale, slug: brand.slug }}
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
                  title={`${brand.name[locale]} · ${SCENE_LABELS[sceneId][locale]}`}
                  className="block h-full w-full border-0 bg-transparent"
                />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
