import * as React from "react";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Smartphone,
  Sun,
} from "lucide-react";
import {
  appendCjkRulesToCss,
  renderDesignMd,
  renderSkillMd,
  type BrandSceneId,
  type ColorMode,
} from "@tonenote/core";
import { tonenoteBundle } from "@tonenote/core/generated";
import { useGallery } from "@/state/gallery-store";
import { getGalleryCopy } from "@/lib/i18n";
import { AppShell } from "@/components/app-shell";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";

const VALID_SCENES: BrandSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

function resolveSceneId(input?: string): BrandSceneId {
  if (input && VALID_SCENES.includes(input as BrandSceneId)) {
    return input as BrandSceneId;
  }
  return "landing";
}

export function BrandDetailPage({
  slug,
  initialView = "fullscreen",
  initialScene,
  initialMode,
}: {
  slug: string;
  initialView?: "fullscreen" | "detail";
  initialScene?: string;
  initialMode?: string;
}) {
  const router = useRouter();
  const { locale, setLocale, cjkEnabled, setCjkEnabled, openDeliveryFor } = useGallery();
  const copy = getGalleryCopy(locale);

  const brand = React.useMemo(
    () => tonenoteBundle.brands.find((b) => b.manifest.slug === slug),
    [slug]
  );

  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(initialView !== "detail");
  const [activeScene, setActiveScene] = React.useState<BrandSceneId>(() =>
    resolveSceneId(initialScene)
  );
  const [previewMode, setPreviewMode] = React.useState<ColorMode>(() =>
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (brand?.manifest.defaultMode ?? "light")
  );
  const [stageTab, setStageTab] = React.useState<"preview" | "source">("preview");
  const [viewport, setViewport] = React.useState<"desktop" | "mobile">("desktop");
  const [selectedPackFile, setSelectedPackFile] = React.useState<string>("SKILL.md");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const syncUrlParams = React.useCallback(
    (next: { scene?: BrandSceneId; mode?: ColorMode; fullscreen?: boolean }) => {
      if (!brand) return;
      const nextScene = next.scene ?? activeScene;
      const nextMode = next.mode ?? previewMode;
      const nextFullscreen = next.fullscreen ?? isFullscreen;

      const params = new URLSearchParams();
      if (!nextFullscreen) params.set("view", "detail");
      if (nextScene !== "landing") params.set("scene", nextScene);
      if (nextMode !== brand.manifest.defaultMode) params.set("mode", nextMode);

      const query = params.toString();
      const basePath = router.state.location.pathname;
      const href = query ? `${basePath}?${query}` : basePath;
      void router.navigate({ href, replace: true });
    },
    [activeScene, brand, isFullscreen, previewMode, router]
  );

  const handleSelectScene = React.useCallback(
    (nextScene: BrandSceneId) => {
      setActiveScene(nextScene);
      syncUrlParams({ scene: nextScene });
    },
    [syncUrlParams]
  );

  const handleSelectMode = React.useCallback(
    (nextMode: ColorMode) => {
      setPreviewMode(nextMode);
      syncUrlParams({ mode: nextMode });
    },
    [syncUrlParams]
  );

  const handleSetFullscreen = React.useCallback(
    (nextFullscreen: boolean) => {
      setIsFullscreen(nextFullscreen);
      syncUrlParams({ fullscreen: nextFullscreen });
    },
    [syncUrlParams]
  );

  React.useEffect(() => {
    if (brand) {
      setStageTab("preview");
      setViewport("desktop");
      setSelectedPackFile("SKILL.md");
    }
  }, [brand?.manifest.slug]);

  React.useEffect(() => {
    if (!brand) return;
    setIsFullscreen(initialView !== "detail");
    setActiveScene(resolveSceneId(initialScene));
    setPreviewMode(
      initialMode === "dark" || initialMode === "light"
        ? initialMode
        : brand.manifest.defaultMode
    );
  }, [brand, initialView, initialScene, initialMode]);

  React.useEffect(() => {
    if (brand) {
      document.title =
        locale === "zh"
          ? `${brand.manifest.name.zh} ｜ ToneNote · 氛围手册`
          : `${brand.manifest.name.en} — ToneNote`;
    }
  }, [brand, locale]);

  // Allow pressing Escape in fullscreen mode to smoothly minimize into the detail/source gallery
  React.useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleSetFullscreen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSetFullscreen, isFullscreen]);

  if (!brand) {
    return (
      <AppShell>
        <div className="space-y-4 py-20 text-center">
          <p className="text-sm text-[var(--gallery-muted)]">Not found: {slug}</p>
          <Link to="/$lang" params={{ lang: locale }} className="text-xs underline">
            {copy.actions.back}
          </Link>
        </div>
      </AppShell>
    );
  }

  const m = brand.manifest;
  const activeSceneMeta = m.scenes.find((s) => s.id === activeScene) ?? m.scenes[0];
  const activeSceneSource =
    activeScene === "primitives"
      ? brand.primitivesCode
      : (brand.examples[activeScene] ?? "");

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.cherrybook.cc";

  const iframeSrc = `/${locale}/brands/${m.slug}/preview/${activeScene}?mode=${previewMode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;

  const packFiles: Array<{ path: string; rawUrl: string; content: string }> = [
    {
      path: "SKILL.md",
      rawUrl: `/packs/${m.slug}/SKILL.md${cjkEnabled ? "?cjk=1" : ""}`,
      content: renderSkillMd(brand, { origin, includeCjk: cjkEnabled }),
    },
    {
      path: "DESIGN.md",
      rawUrl: `/packs/${m.slug}/DESIGN.md${cjkEnabled ? "?cjk=1" : ""}`,
      content: renderDesignMd(brand, { includeCjk: cjkEnabled }),
    },
    {
      path: "tokens.css",
      rawUrl: `/packs/${m.slug}/tokens.css${cjkEnabled ? "?cjk=1" : ""}`,
      content: appendCjkRulesToCss(brand.tokensCss, cjkEnabled),
    },
    {
      path: "primitives.tsx",
      rawUrl: `/packs/${m.slug}/primitives.tsx`,
      content: brand.primitivesCode,
    },
    ...m.scenes
      .filter((s) => s.id !== "primitives")
      .map((s) => ({
        path: s.file,
        rawUrl: `/packs/${m.slug}/${s.file}`,
        content: brand.examples[s.id] ?? "",
      })),
  ];

  const activePackEntry =
    packFiles.find((f) => f.path === selectedPackFile) ?? packFiles[0];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // ignore
    }
  };

  /* =========================================================================
   * Default Immersive Fullscreen Stage (Clicking a brand card opens here first)
   * Click "Minimize" (or press Esc) to shrink back into the full detail & source view.
   * ========================================================================= */
  if (isFullscreen) {
    return (
      <div className="relative min-h-screen w-full">
        {viewport === "mobile" ? (
          <div className="flex min-h-screen w-full items-center justify-center bg-[var(--gallery-bg)] px-4 py-10 pb-24">
            <div className="w-[390px] max-w-full overflow-hidden rounded-[28px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-center border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] py-2.5">
                <span className="h-1 w-14 rounded-full bg-[var(--gallery-border-strong)]" />
              </div>
              <iframe
                key={`fs-${iframeSrc}`}
                src={iframeSrc}
                title={`${m.name[locale]} ${activeSceneMeta.title[locale]} (390px mobile preview)`}
                className="block h-[760px] w-full border-0"
              />
            </div>
          </div>
        ) : (
          <BrandPreviewFrame
            brand={brand}
            sceneId={activeScene}
            mode={previewMode}
            locale={locale}
            cjkEnabled={cjkEnabled}
            className="min-h-screen"
          />
        )}

        {/* Single-Row Floating Control Pill — Back, Scenes, Theme, Viewport, Language, Minimize, AI */}
        <div className="fixed right-3 bottom-3 left-3 z-50 mx-auto flex max-w-fit flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-black/15 bg-white/92 px-2.5 py-1.5 text-xs text-[#121211] shadow-xl backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-auto">
          <Link
            to="/$lang"
            params={{ lang: locale }}
            aria-label={copy.actions.back}
            title={copy.actions.back}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 font-medium text-black/75 hover:bg-black/5 hover:text-black"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{m.name[locale]}</span>
          </Link>

          <span className="h-3.5 w-px shrink-0 bg-black/15" />

          <div className="flex shrink-0 items-center gap-0.5">
            {m.scenes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => handleSelectScene(s.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 ${
                  s.id === activeScene
                    ? "bg-[#121211] text-white"
                    : "text-black/65 hover:bg-black/5"
                }`}
              >
                {s.title[locale]}
              </button>
            ))}
          </div>

          <span className="h-3.5 w-px shrink-0 bg-black/15" />

          <button
            type="button"
            onClick={() => handleSelectMode(previewMode === "dark" ? "light" : "dark")}
            aria-label={previewMode === "dark" ? "Light preview mode" : "Dark preview mode"}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
          >
            {previewMode === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <div className="hidden shrink-0 items-center gap-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-label="Viewport desktop"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                viewport === "desktop" ? "bg-black/10 text-black" : "text-black/55 hover:bg-black/5"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-label="Viewport mobile"
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                viewport === "mobile" ? "bg-black/10 text-black" : "text-black/55 hover:bg-black/5"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
            aria-label="Toggle language"
            className="inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium text-black/75 hover:bg-black/5 hover:text-black"
          >
            {locale === "zh" ? "EN" : "中"}
          </button>

          <button
            type="button"
            onClick={() => handleSetFullscreen(false)}
            aria-label={copy.actions.minimize}
            title={copy.actions.minimize}
            className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[11px] font-medium text-black/75 hover:bg-black/5 hover:text-black"
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span>{copy.actions.minimize}</span>
          </button>

          <button
            type="button"
            onClick={() => openDeliveryFor(m.slug)}
            className="inline-flex shrink-0 whitespace-nowrap items-center rounded-full bg-[#121211] px-2.5 py-1 text-[11px] font-medium text-white hover:opacity-90 sm:px-3"
          >
            <span>{copy.actions.useWithAi}</span>
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================================
   * Minimized Museum Detail & Source Explorer View
   * ========================================================================= */
  return (
    <AppShell>
      <div className="space-y-10 sm:space-y-12">
        {/* Quiet Brand Header */}
        <section className="space-y-3.5">
          <Link
            to="/$lang"
            params={{ lang: locale }}
            className="inline-block text-xs text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)]"
          >
            {copy.actions.back}
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-medium tracking-[-0.025em] text-[var(--gallery-ink)] sm:text-4xl">
                {m.name[locale]}
              </h1>
              <p className="mt-2 text-sm text-[var(--gallery-muted)]">{m.tagline[locale]}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setStageTab("preview");
                  handleSetFullscreen(true);
                }}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{copy.actions.fullscreen}</span>
              </button>

              <button
                type="button"
                onClick={() => openDeliveryFor(m.slug)}
                className="inline-flex h-8.5 items-center rounded-[8px] bg-[var(--gallery-ink)] px-4 text-xs font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
              >
                {copy.actions.useWithAi}
              </button>
            </div>
          </div>
        </section>

        {/* Single-Row Stage Toolbar + Frameless Preview */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gallery-border)] pb-3">
            {/* Scene Tabs — quiet underline indicator */}
            <div className="flex flex-wrap items-center gap-5">
              {m.scenes.map((scene) => {
                const active = scene.id === activeScene;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelectScene(scene.id)}
                    className={`relative -mb-[13px] pb-3 text-xs transition-colors ${
                      active
                        ? "border-b border-[var(--gallery-ink)] font-medium text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    {scene.title[locale]}
                  </button>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleSelectMode("light")}
                  aria-label="Light preview mode"
                  className={`rounded-[6px] p-1.5 transition-colors ${
                    previewMode === "light"
                      ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectMode("dark")}
                  aria-label="Dark preview mode"
                  className={`rounded-[6px] p-1.5 transition-colors ${
                    previewMode === "dark"
                      ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
              </div>

              {stageTab === "preview" ? (
                <div className="hidden items-center gap-1 sm:flex">
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-label="Viewport desktop"
                    className={`rounded-[6px] p-1.5 transition-colors ${
                      viewport === "desktop"
                        ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-label="Viewport mobile"
                    className={`rounded-[6px] p-1.5 transition-colors ${
                      viewport === "mobile"
                        ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}

              <div className="flex items-center gap-3 sm:border-l sm:border-[var(--gallery-border)] sm:pl-4">
                <button
                  type="button"
                  onClick={() => setStageTab("preview")}
                  className={`transition-colors ${
                    stageTab === "preview"
                      ? "font-medium text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {copy.detail.preview}
                </button>
                <button
                  type="button"
                  onClick={() => setStageTab("source")}
                  className={`transition-colors ${
                    stageTab === "source"
                      ? "font-medium text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {copy.detail.source}
                </button>
              </div>
            </div>
          </div>

          {/* Preview Stage OR Source Code */}
          {stageTab === "preview" ? (
            viewport === "mobile" ? (
              /* True 390px viewport iframe so @media breakpoints & vw fluid scales match real mobile devices */
              <div className="flex justify-center py-2">
                <div className="w-[390px] max-w-full overflow-hidden rounded-[28px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_18px_48px_-20px_rgba(0,0,0,0.22)]">
                  <div className="flex items-center justify-center border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] py-2.5">
                    <span className="h-1 w-14 rounded-full bg-[var(--gallery-border-strong)]" />
                  </div>
                  <iframe
                    key={iframeSrc}
                    src={iframeSrc}
                    title={`${m.name[locale]} ${activeSceneMeta.title[locale]} (390px mobile preview)`}
                    className="block h-[760px] w-full border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-transparent">
                <BrandPreviewFrame
                  brand={brand}
                  sceneId={activeScene}
                  mode={previewMode}
                  locale={locale}
                  cjkEnabled={cjkEnabled}
                />
              </div>
            )
          ) : (
            <div className="overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                <span className="font-mono text-[var(--gallery-muted)]">
                  {activeSceneMeta.file}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={`/packs/${m.slug}/${activeSceneMeta.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.actions.openRaw}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("scene-source", activeSceneSource)}
                    className="inline-flex items-center gap-1 text-[var(--gallery-ink)]"
                  >
                    {copiedKey === "scene-source" ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>
                      {copiedKey === "scene-source" ? copy.actions.copied : copy.actions.copy}
                    </span>
                  </button>
                </div>
              </div>
              <pre className="max-h-[620px] overflow-auto p-6 font-mono text-xs leading-relaxed text-[var(--gallery-secondary)]">
                {activeSceneSource}
              </pre>
            </div>
          )}
        </section>

        {/* Context Pack Explorer */}
        <section className="space-y-5 pt-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium tracking-tight">{copy.detail.contextTitle}</h2>

            <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]">
              <input
                type="checkbox"
                checked={cjkEnabled}
                onChange={(e) => setCjkEnabled(e.target.checked)}
                className="accent-[var(--gallery-ink)]"
              />
              <span>{copy.detail.cjkLabel}</span>
            </label>
          </div>

          <div className="grid overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] lg:grid-cols-[220px_1fr]">
            <aside className="space-y-1 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-3 lg:border-r lg:border-b-0">
              {packFiles.map((file) => {
                const active = file.path === activePackEntry.path;
                return (
                  <button
                    key={file.path}
                    type="button"
                    onClick={() => setSelectedPackFile(file.path)}
                    className={`flex w-full items-center rounded-[8px] px-3 py-2 text-left font-mono text-xs transition-colors ${
                      active
                        ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-surface)]"
                        : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)]"
                    }`}
                  >
                    <span className="truncate">{file.path}</span>
                  </button>
                );
              })}
            </aside>

            <div className="min-w-0">
              <div className="flex items-center justify-between border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                <span className="font-mono text-[var(--gallery-muted)]">
                  {m.slug}/{activePackEntry.path}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={activePackEntry.rawUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.actions.openRaw}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("pack-file", activePackEntry.content)}
                    className="inline-flex items-center gap-1 text-[var(--gallery-ink)]"
                  >
                    {copiedKey === "pack-file" ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>
                      {copiedKey === "pack-file" ? copy.actions.copied : copy.actions.copy}
                    </span>
                  </button>
                </div>
              </div>
              <pre className="max-h-[440px] overflow-auto p-6 font-mono text-xs leading-relaxed text-[var(--gallery-secondary)]">
                {activePackEntry.content}
              </pre>
            </div>
          </div>
        </section>

        {/* Quiet Editorial Colophon (No Card Box) */}
        <section className="space-y-6 border-t border-[var(--gallery-border)] pt-10">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-xs font-medium text-[var(--gallery-ink)]">
                {copy.detail.attributionTitle}
              </h2>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--gallery-muted)]">
                {m.attribution.disclaimer}
              </p>
            </div>

            <div className="flex flex-wrap gap-4 text-xs text-[var(--gallery-muted)]">
              {m.attribution.referenceUrls.map((url) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--gallery-ink)]"
                >
                  <span>{new URL(url).hostname}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--gallery-border)] text-[var(--gallery-muted)]">
                  <th className="py-2 pr-6 font-medium">{copy.detail.colReference}</th>
                  <th className="py-2 pr-6 font-medium">{copy.detail.colImplementation}</th>
                  <th className="py-2 font-medium">{copy.detail.colRationale}</th>
                </tr>
              </thead>
              <tbody>
                {m.attribution.fontStrategy.map((row) => (
                  <tr
                    key={row.reference}
                    className="border-b border-[var(--gallery-border)]/70 last:border-b-0"
                  >
                    <td className="py-2.5 pr-6 text-[var(--gallery-ink)]">{row.reference}</td>
                    <td className="py-2.5 pr-6 font-mono text-[11px] text-[var(--gallery-secondary)]">
                      {row.implementation}
                    </td>
                    <td className="py-2.5 text-[var(--gallery-muted)]">{row.rationale}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {m.iconStrategy || m.motionSignature ? (
            <div className="space-y-3 border-t border-[var(--gallery-border)]/70 pt-6">
              <h3 className="text-xs font-medium text-[var(--gallery-ink)]">
                {copy.detail.iconMotionTitle}
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {m.iconStrategy ? (
                  <dl className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.iconLibrary}</dt>
                      <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                        {m.iconStrategy.library} · {m.iconStrategy.strokeWidth}px ({m.iconStrategy.sizeScale})
                      </dd>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.iconActive}</dt>
                      <dd className="text-[var(--gallery-secondary)]">{m.iconStrategy.activeTreatment}</dd>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.iconSpot}</dt>
                      <dd className="text-[var(--gallery-secondary)]">{m.iconStrategy.spotIllustration}</dd>
                    </div>
                  </dl>
                ) : null}

                {m.motionSignature ? (
                  <dl className="space-y-2.5 text-xs">
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.motionPersonality}</dt>
                      <dd className="font-medium text-[var(--gallery-ink)]">
                        {m.motionSignature.personality[locale]}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.motionCurves}</dt>
                      <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                        {m.motionSignature.primaryCurve} · {m.motionSignature.springPhysics}
                      </dd>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] gap-3">
                      <dt className="text-[var(--gallery-muted)]">{copy.detail.motionRestraint}</dt>
                      <dd className="text-[var(--gallery-secondary)]">{m.motionSignature.restraintRule}</dd>
                    </div>
                  </dl>
                ) : null}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </AppShell>
  );
}
