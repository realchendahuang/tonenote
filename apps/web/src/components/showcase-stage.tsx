import type { ColorMode, Locale, SystemSceneId } from "@tonenote/core";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Code2,
  Copy,
  Eye,
  Languages,
  LayoutDashboard,
  ListChecks,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
} from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import {
  type HudSceneItem,
  PreviewFloatingHud,
  type PreviewViewportMode,
  ViewportDeviceFrame,
} from "@/components/preview-hud";
import { fetchPackText } from "@/lib/pack-client";
import { isBrandOverlayOrInputFocused } from "@/lib/preview-utils";
import { useGallery } from "@/state/gallery-store";

export type ShowcaseSceneId =
  | "landing"
  | "workspace"
  | "content-or-chat"
  | "auth-and-settings"
  | "issues"
  | "docs"
  | "mobile";

export type RegistryShowcaseSceneId =
  | "landing"
  | "workspace"
  | "content-or-chat"
  | "auth-and-settings";

export interface ShowcaseSceneMeta {
  id: ShowcaseSceneId;
  kind: "registry" | "local";
  file: string;
  urlPath: string;
  title: { zh: string; en: string };
}

export const TONE_FONT_IMPORT_URLS: readonly string[] = [];

export const SHOWCASE_SCENES: readonly ShowcaseSceneMeta[] = [
  {
    id: "landing",
    kind: "registry",
    file: "examples/landing.tsx",
    urlPath: "tone.ui",
    title: { zh: "产品官网", en: "Landing" },
  },
  {
    id: "workspace",
    kind: "registry",
    file: "examples/workspace.tsx",
    urlPath: "app.tone.ui/overview",
    title: { zh: "工作台", en: "Workspace" },
  },
  {
    id: "content-or-chat",
    kind: "registry",
    file: "examples/content-or-chat.tsx",
    urlPath: "ai.tone.ui/session",
    title: { zh: "AI 工作台", en: "AI Workbench" },
  },
  {
    id: "auth-and-settings",
    kind: "registry",
    file: "examples/auth-and-settings.tsx",
    urlPath: "app.tone.ui/account",
    title: { zh: "登录与设置", en: "Auth & Settings" },
  },
  {
    id: "issues",
    kind: "local",
    file: "showcases/issues-showcase.tsx",
    urlPath: "app.tone.ui/issues",
    title: { zh: "Issue 追踪", en: "Issues" },
  },
  {
    id: "docs",
    kind: "local",
    file: "showcases/docs-showcase.tsx",
    urlPath: "docs.tone.ui/spec",
    title: { zh: "协作文档", en: "Docs" },
  },
  {
    id: "mobile",
    kind: "local",
    file: "showcases/mobile-showcase.tsx",
    urlPath: "mobile.tone.ui",
    title: { zh: "移动端玻璃", en: "Mobile" },
  },
];

export const SHOWCASE_SCENE_ICONS: Record<
  ShowcaseSceneId,
  React.ComponentType<{ className?: string }>
> = {
  landing: Sparkles,
  workspace: LayoutDashboard,
  "content-or-chat": Bot,
  "auth-and-settings": ShieldCheck,
  issues: ListChecks,
  docs: BookOpen,
  mobile: Smartphone,
};

const LOCAL_SCENE_COMPONENTS: Record<
  "issues" | "docs" | "mobile",
  React.LazyExoticComponent<React.ComponentType<{ locale?: Locale }>>
> = {
  issues: React.lazy(() => import("@/components/showcases/issues-showcase")),
  docs: React.lazy(() => import("@/components/showcases/docs-showcase")),
  mobile: React.lazy(() => import("@/components/showcases/mobile-showcase")),
};

const LOCAL_SCENE_RAW_LOADERS: Record<
  "issues" | "docs" | "mobile",
  () => Promise<{ default: string }>
> = {
  issues: () => import("@/components/showcases/issues-showcase.tsx?raw"),
  docs: () => import("@/components/showcases/docs-showcase.tsx?raw"),
  mobile: () => import("@/components/showcases/mobile-showcase.tsx?raw"),
};

const STAGE_MAT_STYLE: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--tone-ink) 9%, transparent) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

export function isShowcaseSceneId(value?: string): value is ShowcaseSceneId {
  return SHOWCASE_SCENES.some((item) => item.id === value);
}

export function isRegistrySceneId(value: ShowcaseSceneId): value is RegistryShowcaseSceneId {
  return (
    value === "landing" ||
    value === "workspace" ||
    value === "content-or-chat" ||
    value === "auth-and-settings"
  );
}

export function getShowcaseSceneMeta(sceneId: ShowcaseSceneId): ShowcaseSceneMeta {
  return SHOWCASE_SCENES.find((item) => item.id === sceneId) ?? SHOWCASE_SCENES[0]!;
}

const HUD_SCENES: readonly HudSceneItem<ShowcaseSceneId>[] = SHOWCASE_SCENES.map((scene) => ({
  id: scene.id,
  title: scene.title,
}));

function LocalSceneHost({
  scene,
  mode,
  locale,
  cjkEnabled,
  contained,
  className = "",
}: {
  scene: "issues" | "docs" | "mobile";
  mode: ColorMode;
  locale: Locale;
  cjkEnabled: boolean;
  contained?: boolean;
  className?: string;
}) {
  const Component = LOCAL_SCENE_COMPONENTS[scene];
  return (
    <div
      data-tn-brand="tone"
      data-tn-mode={mode}
      data-theme={mode}
      data-tone-mode={mode}
      style={contained ? { contain: "layout paint" } : undefined}
      className={[
        mode === "dark" ? "dark" : "",
        cjkEnabled ? "tn-prose-cjk" : "",
        "relative flex min-h-full w-full flex-col overflow-x-clip bg-[var(--tone-bg)] text-[var(--tone-ink)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <React.Suspense
        fallback={
          <div
            role="status"
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="flex min-h-[420px] w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]"
          >
            tone/{scene}
          </div>
        }
      >
        <Component locale={locale} />
      </React.Suspense>
    </div>
  );
}

export interface ShowcaseStageProps {
  scene: ShowcaseSceneId;
  onSelectScene: (scene: ShowcaseSceneId) => void;
  onOpenSceneRoute?: (scene: ShowcaseSceneId) => void;
  fullscreen?: boolean;
  onFullscreenChange?: (next: boolean) => void;
  initialMode?: ColorMode;
  showSourceByDefault?: boolean;
}

export function ShowcaseStage({
  scene,
  onSelectScene,
  onOpenSceneRoute,
  fullscreen = false,
  onFullscreenChange,
  initialMode,
  showSourceByDefault = false,
}: ShowcaseStageProps) {
  const {
    locale,
    setLocale,
    mode: siteMode,
    cjkEnabled,
    setCjkEnabled,
    openDeliveryFor,
  } = useGallery();
  const isZh = locale === "zh";

  const [mode, setMode] = React.useState<ColorMode>(initialMode ?? siteMode);
  const [viewport, setViewport] = React.useState<PreviewViewportMode>("desktop");
  const [activeTab, setActiveTab] = React.useState<"preview" | "source">(
    showSourceByDefault ? "source" : "preview"
  );
  const [hudCollapsed, setHudCollapsed] = React.useState<boolean>(false);

  const [sourceCache, setSourceCache] = React.useState<Record<string, string>>({});
  const [sourceLoading, setSourceLoading] = React.useState<boolean>(false);
  const [sourceError, setSourceError] = React.useState<string | null>(null);
  const [copiedSource, setCopiedSource] = React.useState<boolean>(false);
  const tablistRef = React.useRef<HTMLDivElement | null>(null);

  // Sync stage color mode automatically whenever the user toggles global site polarity
  React.useEffect(() => {
    setMode(siteMode);
  }, [siteMode]);

  // Keep active scene tab visible inside horizontally scrollable mobile tablist
  React.useEffect(() => {
    const container = tablistRef.current;
    if (!container || container.scrollWidth <= container.clientWidth) return;
    const activeBtn = container.querySelector<HTMLButtonElement>('[aria-selected="true"]');
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - Math.max(0, (container.clientWidth - activeBtn.offsetWidth) / 2);
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [scene]);

  const activeMeta = getShowcaseSceneMeta(scene);
  const sourceText = sourceCache[scene] ?? "";

  // Fetch scene source lazily when user opens Source tab
  React.useEffect(() => {
    if (activeTab !== "source") return;
    if (sourceCache[scene]) {
      setSourceError(null);
      return;
    }

    let active = true;
    setSourceLoading(true);
    setSourceError(null);

    const loader = isRegistrySceneId(scene)
      ? fetchPackText(`/packs/tone/${activeMeta.file}`)
      : LOCAL_SCENE_RAW_LOADERS[scene]().then((mod) => mod.default);

    loader
      .then((text) => {
        if (!active) return;
        setSourceCache((prev) => ({ ...prev, [scene]: text }));
        setSourceLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setSourceError(err instanceof Error ? err.message : "Failed to load source file");
        setSourceLoading(false);
      });

    return () => {
      active = false;
    };
  }, [activeMeta.file, activeTab, scene, sourceCache]);

  // Keyboard shortcuts while in fullscreen immersive stage
  React.useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (isBrandOverlayOrInputFocused()) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onFullscreenChange?.(false);
        return;
      }
      if (event.key === "m" || event.key === "M") {
        event.preventDefault();
        setMode((prev) => (prev === "dark" ? "light" : "dark"));
        return;
      }
      const idx = Number(event.key) - 1;
      if (idx >= 0 && idx < SHOWCASE_SCENES.length) {
        event.preventDefault();
        onSelectScene(SHOWCASE_SCENES[idx]!.id);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [fullscreen, onFullscreenChange, onSelectScene]);

  const handleCopySource = React.useCallback(() => {
    if (!sourceText || typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(sourceText).then(() => {
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 1800);
    });
  }, [sourceText]);

  const deliveryScene: SystemSceneId = isRegistrySceneId(scene) ? scene : "landing";
  const iframeSrc = isRegistrySceneId(scene)
    ? `/${locale}/brands/tone/preview/${scene}?embed=1&mode=${mode}&cjk=${
        cjkEnabled ? "1" : "0"
      }&lang=${locale}`
    : undefined;
  const iframeKey = `tone-${scene}-${mode}-${cjkEnabled ? "cjk" : "raw"}-${locale}-${viewport}`;
  const iframeTitle = `Tone UI · ${activeMeta.title[locale]} (${viewport})`;

  const renderSceneContent = (isContained: boolean) => {
    if (isRegistrySceneId(scene)) {
      return (
        <BrandPreviewFrame
          slug="tone"
          fontImportUrls={TONE_FONT_IMPORT_URLS}
          sceneId={scene}
          mode={mode}
          locale={locale}
          cjkEnabled={cjkEnabled}
          contained={isContained}
          className={isContained ? "min-h-full" : "min-h-dvh"}
        />
      );
    }
    return (
      <LocalSceneHost
        scene={scene}
        mode={mode}
        locale={locale}
        cjkEnabled={cjkEnabled}
        contained={isContained}
        className={isContained ? "min-h-full" : "min-h-dvh"}
      />
    );
  };

  // Fullscreen immersive overlay
  if (fullscreen) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={
          isZh ? `全屏预览：${activeMeta.title.zh}` : `Fullscreen: ${activeMeta.title.en}`
        }
        data-tone-mode={mode === "dark" ? "dark" : "light"}
        className={[
          mode === "dark" ? "dark" : "",
          "fixed inset-0 z-50 overflow-y-auto bg-[var(--tone-bg)] text-[var(--tone-ink)]",
        ].join(" ")}
      >
        {viewport === "desktop" ? (
          renderSceneContent(false)
        ) : isRegistrySceneId(scene) ? (
          <ViewportDeviceFrame
            viewport={viewport}
            mode={mode}
            title={`Tone UI · ${activeMeta.title[locale]}`}
            iframeSrc={iframeSrc}
            iframeTitle={iframeTitle}
            iframeKey={iframeKey}
          />
        ) : (
          <ViewportDeviceFrame
            viewport={viewport}
            mode={mode}
            title={`Tone UI · ${activeMeta.title[locale]}`}
          >
            {renderSceneContent(true)}
          </ViewportDeviceFrame>
        )}

        <PreviewFloatingHud<ShowcaseSceneId>
          systemName="Tone UI"
          locale={locale}
          mode={mode}
          viewport={viewport}
          scenes={HUD_SCENES}
          activeScene={scene}
          getSceneLabel={(_id, fullTitle) => fullTitle}
          backLabel={isZh ? "退出全屏" : "Exit Fullscreen"}
          modeHint={isZh ? "明暗 (M)" : "Theme (M)"}
          collapsed={hudCollapsed}
          onSetCollapsed={setHudCollapsed}
          onSelectScene={onSelectScene}
          onToggleMode={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
          onSelectViewport={setViewport}
          onToggleLocale={() => setLocale(locale === "zh" ? "en" : "zh")}
          onOpenDelivery={() => openDeliveryFor("tone", deliveryScene)}
          onExitFullscreen={() => onFullscreenChange?.(false)}
          onInspectSpec={() => {
            onFullscreenChange?.(false);
            setActiveTab("source");
          }}
        />
      </div>
    );
  }

  return (
    <section aria-label={isZh ? "样板房舞台" : "Showcase stage"} className="space-y-4">
      {/* Two-Tier Unified Stage Control Bar: Row 1 = 7 Scene Tabs (Zero Clipping) · Row 2 = View/Viewport/Actions */}
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        {/* Row 1: Full-Width 7-Scene Navigation */}
        <div
          ref={tablistRef}
          role="tablist"
          aria-label={isZh ? "场景切换" : "Scene switcher"}
          className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-[var(--tone-border-subtle)] px-2 py-2 sm:flex-wrap sm:overflow-visible"
        >
          {SHOWCASE_SCENES.map((item) => {
            const active = item.id === scene;
            const Icon = SHOWCASE_SCENE_ICONS[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectScene(item.id)}
                className={[
                  "tone-focus tone-pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <Icon className="h-3.5 w-3.5 shrink-0 opacity-85" />
                <span>{item.title[locale]}</span>
              </button>
            );
          })}
        </div>

        {/* Row 2: Left = Preview/Source + Viewport · Right = Theme · CJK · Open · AI · Single Fullscreen */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--tone-bg-subtle)]/55 px-2.5 py-2">
          <div className="flex items-center gap-1.5">
            {/* Preview / Source */}
            <div
              role="group"
              aria-label={isZh ? "视图切换" : "View mode"}
              className="inline-flex items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5"
            >
              <button
                type="button"
                onClick={() => setActiveTab("preview")}
                aria-pressed={activeTab === "preview"}
                className={[
                  "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  activeTab === "preview"
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>{isZh ? "预览" : "Preview"}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("source")}
                aria-pressed={activeTab === "source"}
                className={[
                  "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  activeTab === "source"
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>{isZh ? "源码" : "Source"}</span>
              </button>
            </div>

            {/* Viewport Switcher */}
            {activeTab === "preview" ? (
              <div
                role="group"
                aria-label={isZh ? "视口尺寸" : "Viewport size"}
                className="hidden items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5 sm:inline-flex"
              >
                {(
                  [
                    { id: "desktop", icon: Monitor, label: isZh ? "桌面端" : "Desktop" },
                    { id: "tablet", icon: Tablet, label: isZh ? "平板 768px" : "Tablet 768px" },
                    {
                      id: "mobile",
                      icon: Smartphone,
                      label: isZh ? "移动端 390px" : "Mobile 390px",
                    },
                  ] as const
                ).map(({ id, icon: Icon, label }) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewport(id)}
                    aria-label={label}
                    aria-pressed={viewport === id}
                    title={label}
                    className={[
                      "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                      viewport === id
                        ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex items-center gap-1.5">
            {/* Local Stage Light / Dark Override */}
            <button
              type="button"
              onClick={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
              aria-label={isZh ? "切换舞台明暗" : "Toggle stage color mode"}
              title={mode === "dark" ? (isZh ? "切换亮色" : "Light") : isZh ? "切换暗色" : "Dark"}
              className="tone-surface tone-focus tone-pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            {/* CJK Toggle */}
            <button
              type="button"
              onClick={() => setCjkEnabled((prev) => !prev)}
              aria-pressed={cjkEnabled}
              aria-label={isZh ? "CJK 混排" : "CJK typography"}
              title={isZh ? "CJK 混排" : "CJK typography"}
              className={[
                "tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border px-2 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                cjkEnabled
                  ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>CJK</span>
            </button>

            {/* Open Standalone Route (when on index view) */}
            {onOpenSceneRoute ? (
              <button
                type="button"
                onClick={() => onOpenSceneRoute(scene)}
                aria-label={isZh ? "独立页打开" : "Open scene page"}
                title={isZh ? "独立页打开" : "Open scene page"}
                className="tone-surface tone-focus tone-pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            ) : null}

            {/* AI Delivery */}
            <button
              type="button"
              onClick={() => openDeliveryFor("tone", deliveryScene)}
              aria-label={isZh ? "交付 AI" : "Use with AI"}
              title={isZh ? "交付 AI" : "Use with AI"}
              className="tone-surface tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{isZh ? "交付 AI" : "Use with AI"}</span>
            </button>

            {/* Single Fullscreen Trigger */}
            {onFullscreenChange ? (
              <button
                type="button"
                onClick={() => onFullscreenChange(!fullscreen)}
                aria-label={isZh ? "全屏" : "Fullscreen"}
                title={isZh ? "全屏" : "Fullscreen"}
                className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-xs font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)] transition-colors hover:bg-[var(--tone-primary-hover)]"
              >
                {fullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">{isZh ? "全屏" : "Fullscreen"}</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Stage Canvas (Recessed Dot-Matrix Mat + Elevated Window Frame) or Source Panel */}
      {activeTab === "preview" ? (
        <div
          data-tone-mode={mode === "dark" ? "dark" : "light"}
          className={[
            mode === "dark" ? "dark" : "",
            "overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-sm)]",
          ].join(" ")}
        >
          {viewport === "desktop" ? (
            <div style={STAGE_MAT_STYLE} className="p-2.5 sm:p-4">
              <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-md)]">
                {/* Refined Window Chrome Bar */}
                <div className="flex h-9 items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] px-3.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--tone-border-strong)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--tone-border-strong)]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--tone-border-strong)]" />
                  </div>

                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="flex h-6 max-w-[260px] flex-1 items-center justify-center truncate rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-[11px] text-[var(--tone-ink-muted)]"
                  >
                    {activeMeta.urlPath}
                  </div>

                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="hidden text-[10px] tracking-wider text-[var(--tone-ink-faint)] uppercase sm:inline"
                  >
                    {mode}
                  </span>
                </div>

                {/* Live Interactive Viewport */}
                <div className="tone-scrollbar h-[74vh] max-h-[820px] min-h-[560px] overflow-x-clip overflow-y-auto">
                  {renderSceneContent(true)}
                </div>
              </div>
            </div>
          ) : isRegistrySceneId(scene) ? (
            <ViewportDeviceFrame
              embedded
              viewport={viewport}
              mode={mode}
              title={activeMeta.urlPath}
              iframeSrc={iframeSrc}
              iframeTitle={iframeTitle}
              iframeKey={iframeKey}
            />
          ) : (
            <ViewportDeviceFrame
              embedded
              viewport={viewport}
              mode={mode}
              title={activeMeta.urlPath}
            >
              {renderSceneContent(true)}
            </ViewportDeviceFrame>
          )}
        </div>
      ) : (
        <div className="overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4 text-[var(--tone-ink-muted)]" />
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-xs font-medium text-[var(--tone-ink)]"
              >
                {activeMeta.file}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopySource}
              disabled={!sourceText}
              className="tone-surface tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {copiedSource ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedSource ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
            </button>
          </div>

          <div className="tone-scrollbar max-h-[72vh] overflow-auto bg-[var(--tone-bg)] p-4">
            {sourceLoading ? (
              <p
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="py-12 text-center text-xs text-[var(--tone-ink-muted)]"
              >
                {isZh ? "加载中…" : "Loading..."}
              </p>
            ) : sourceError ? (
              <p className="py-12 text-center text-xs text-[var(--tone-danger-ink)]">
                {sourceError}
              </p>
            ) : (
              <pre
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[12.5px] leading-[1.68] text-[var(--tone-ink-secondary)]"
              >
                <code>{sourceText}</code>
              </pre>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
