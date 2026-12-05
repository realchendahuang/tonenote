import { useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  LayoutDashboard,
  Maximize2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  getShowcaseSceneMeta,
  isShowcaseSceneId,
  SHOWCASE_SCENES,
  type ShowcaseSceneId,
  ShowcaseStage,
} from "@/components/showcase-stage";
import { useGallery } from "@/state/gallery-store";

const SCENE_ICONS: Record<ShowcaseSceneId, React.ComponentType<{ className?: string }>> = {
  landing: Sparkles,
  workspace: LayoutDashboard,
  "content-or-chat": Bot,
  "auth-and-settings": ShieldCheck,
};

export function ShowcasesPage({ initialScene }: { initialScene?: string }) {
  const router = useRouter();
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const hasInitialScene = isShowcaseSceneId(initialScene);
  const [activeScene, setActiveScene] = React.useState<ShowcaseSceneId>(
    hasInitialScene ? initialScene : "landing"
  );
  const [fullscreen, setFullscreen] = React.useState<boolean>(false);
  const stageAnchorRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (isShowcaseSceneId(initialScene)) {
      setActiveScene(initialScene);
    }
  }, [initialScene]);

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    if (hasInitialScene) {
      const meta = getShowcaseSceneMeta(activeScene);
      document.title = isZh
        ? `${meta.title.zh} · Tone UI 样板房`
        : `${meta.title.en} · Tone UI Showcases`;
    } else {
      document.title = isZh ? "样板房 · Tone UI" : "Showcases · Tone UI";
    }
  }, [activeScene, hasInitialScene, isZh]);

  const handleSelectScene = React.useCallback(
    (nextScene: ShowcaseSceneId) => {
      setActiveScene(nextScene);
      if (hasInitialScene) {
        void router.navigate({
          href: `/${locale}/showcases/${nextScene}`,
          replace: true,
        });
      }
    },
    [hasInitialScene, locale, router]
  );

  const handleOpenSceneRoute = React.useCallback(
    (sceneId: ShowcaseSceneId) => {
      void router.navigate({ href: `/${locale}/showcases/${sceneId}` });
    },
    [locale, router]
  );

  const handleJumpToStage = React.useCallback((sceneId?: ShowcaseSceneId) => {
    if (sceneId) {
      setActiveScene(sceneId);
    }
    stageAnchorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const handleOpenComponentDoc = React.useCallback(
    (componentId: string) => {
      void router.navigate({ href: `/${locale}/components/${componentId}` });
    },
    [locale, router]
  );

  // Scene-focused view: /{locale}/showcases/$scene
  if (hasInitialScene) {
    const activeMeta = getShowcaseSceneMeta(activeScene);
    const ActiveIcon = SCENE_ICONS[activeScene];

    return (
      <div className="space-y-6">
        <header className="flex flex-col gap-4 border-b border-[var(--tone-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => void router.navigate({ href: `/${locale}/showcases` })}
              className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{isZh ? "返回全部样板房" : "All Showcases"}</span>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]">
                <ActiveIcon className="h-4 w-4" />
              </span>
              <h1 className="tone-display-heading text-[length:var(--tone-text-2xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-3xl)]">
                {activeMeta.title[locale]}
              </h1>
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--tone-ink-muted)]"
              >
                {activeMeta.index} / 04
              </span>
            </div>

            <p className="max-w-2xl text-[length:var(--tone-text-base)] text-[var(--tone-ink-secondary)]">
              {activeMeta.summary[locale]}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void router.navigate({ href: `/${locale}/components` })}
              className="tone-surface tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
            >
              <span>{isZh ? "浏览组件库" : "Components"}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
            </button>
          </div>
        </header>

        <ShowcaseStage
          scene={activeScene}
          onSelectScene={handleSelectScene}
          fullscreen={fullscreen}
          onFullscreenChange={setFullscreen}
        />
      </div>
    );
  }

  // Overview view: /{locale}/showcases
  return (
    <div className="space-y-12">
      {/* Page Hero */}
      <header className="flex flex-col gap-5 border-b border-[var(--tone-border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="text-[11px] tracking-[0.12em] text-[var(--tone-ink-faint)] uppercase"
          >
            {isZh ? "TONE UI · 4 大生产级样板房" : "TONE UI · 4 PRODUCTION SHOWCASES"}
          </p>
          <h1 className="tone-display-heading text-[length:var(--tone-text-3xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-4xl)]">
            {isZh ? "100% 组件驱动的真实界面样本" : "100% Component-Driven Real Interfaces"}
          </h1>
          <p className="text-[length:var(--tone-text-base)] leading-relaxed text-[var(--tone-ink-secondary)]">
            {isZh
              ? "从产品官网、效率工作台到 AI 智能对话与认证设置，4 个场景完全由 Tone UI 标准组件与语义 Token 拼装，支持桌面/平板/移动端视口、明暗双色、CJK 混排与源码即时查阅。"
              : "From product landings and admin workspaces to AI workbenches and auth settings—four complete interfaces assembled exclusively from Tone UI components with live viewport, theme, CJK, and source inspection."}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleJumpToStage()}
            className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] transition-colors hover:bg-[var(--tone-primary-hover)]"
          >
            <span>{isZh ? "进入实时交互舞台" : "Launch Live Stage"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="tone-surface tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
          >
            <Maximize2 className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
            <span>{isZh ? "全屏沉浸预览" : "Fullscreen Stage"}</span>
          </button>
        </div>
      </header>

      {/* 4 Showcase Overview Cards */}
      <section aria-label={isZh ? "样板房总览卡片" : "Showcase overview cards"}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SHOWCASE_SCENES.map((scene) => {
            const Icon = SCENE_ICONS[scene.id];
            const isSelected = activeScene === scene.id;

            return (
              <article
                key={scene.id}
                className={[
                  "group flex flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border bg-[var(--tone-bg-surface)] p-5 transition-colors duration-[var(--tone-dur-control)]",
                  isSelected
                    ? "border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-sm)]"
                    : "border-[var(--tone-border)] hover:border-[var(--tone-border-hover)]",
                ].join(" ")}
              >
                <div className="space-y-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-[length:var(--tone-text-lg)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                            {scene.title[locale]}
                          </h2>
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className="text-[11px] text-[var(--tone-ink-faint)]"
                          >
                            {scene.index}
                          </span>
                        </div>
                        <p className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                          {scene.subtitle[locale]}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenSceneRoute(scene.id)}
                      aria-label={
                        isZh ? `打开 ${scene.title.zh} 专属页` : `Open ${scene.title.en} page`
                      }
                      className="tone-surface tone-focus tone-pressable inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-secondary)]">
                    {scene.summary[locale]}
                  </p>

                  {/* Feature Highlights */}
                  <div className="flex flex-wrap gap-1.5">
                    {scene.highlights[locale].map((highlight) => (
                      <span
                        key={highlight}
                        className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--tone-ink-secondary)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Core Tone Component Tags */}
                  <div className="space-y-1.5 border-t border-[var(--tone-border-subtle)] pt-3.5">
                    <p className="text-[11px] font-medium text-[var(--tone-ink-faint)]">
                      {isZh ? "核心 Tone 组件" : "Core Tone Components"}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {scene.components.map((comp) => (
                        <button
                          key={comp.id}
                          type="button"
                          onClick={() => handleOpenComponentDoc(comp.id)}
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-focus inline-flex h-6 cursor-pointer items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 text-[11px] text-[var(--tone-ink-muted)] transition-colors hover:border-[var(--tone-border-strong)] hover:text-[var(--tone-ink)]"
                        >
                          {comp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenSceneRoute(scene.id)}
                    className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[12px] font-medium text-[var(--tone-ink-on-primary)] transition-colors hover:bg-[var(--tone-primary-hover)]"
                  >
                    <span>{isZh ? "打开专属舞台" : "Open Showcase"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleJumpToStage(scene.id)}
                    className="tone-surface tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[12px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <span>{isZh ? "在下方预览" : "Preview Below"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveScene(scene.id);
                      setFullscreen(true);
                    }}
                    className="tone-focus tone-pressable ml-auto inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-[12px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>{isZh ? "全屏" : "Fullscreen"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Embedded Live Stage */}
      <div ref={stageAnchorRef} className="scroll-mt-20 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-[length:var(--tone-text-xl)] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
              {isZh ? "实时交互舞台" : "Live Interactive Stage"}
            </h2>
            <p className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
              {isZh
                ? "直接切换 4 大场景、桌面/平板/移动视口、Light/Dark、CJK 混排，或查看完整 TSX 源码。"
                : "Switch scenes, viewports, light/dark modes, CJK typography, or inspect the complete TSX source."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleOpenSceneRoute(activeScene)}
            className="tone-focus inline-flex cursor-pointer items-center gap-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "在独立路由打开当前场景" : "Open scene route"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <ShowcaseStage
          scene={activeScene}
          onSelectScene={handleSelectScene}
          fullscreen={fullscreen}
          onFullscreenChange={setFullscreen}
        />
      </div>
    </div>
  );
}
