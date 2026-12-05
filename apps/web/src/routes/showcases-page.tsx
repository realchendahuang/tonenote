import { useRouter } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import * as React from "react";
import {
  getShowcaseSceneMeta,
  isShowcaseSceneId,
  SHOWCASE_SCENE_ICONS,
  SHOWCASE_SCENES,
  type ShowcaseSceneId,
  ShowcaseStage,
} from "@/components/showcase-stage";
import { useGallery } from "@/state/gallery-store";

export function ShowcasesPage({ initialScene }: { initialScene?: string }) {
  const router = useRouter();
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const hasInitialScene = isShowcaseSceneId(initialScene);
  const [activeScene, setActiveScene] = React.useState<ShowcaseSceneId>(
    hasInitialScene ? initialScene : "landing"
  );
  const [fullscreen, setFullscreen] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (isShowcaseSceneId(initialScene)) {
      setActiveScene(initialScene);
    }
  }, [initialScene]);

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    if (hasInitialScene) {
      const meta = getShowcaseSceneMeta(activeScene);
      document.title = `${meta.title[locale]} · Tone UI`;
    } else {
      document.title = isZh ? "样板房 · Tone UI" : "Showcases · Tone UI";
    }
  }, [activeScene, hasInitialScene, isZh, locale]);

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

  // Scene-focused view: /{locale}/showcases/$scene
  if (hasInitialScene) {
    const activeMeta = getShowcaseSceneMeta(activeScene);
    const ActiveIcon = SHOWCASE_SCENE_ICONS[activeScene];

    return (
      <div className="space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void router.navigate({ href: `/${locale}/showcases` })}
              className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-sm font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{isZh ? "样板房" : "Showcases"}</span>
            </button>
            <span className="h-4 w-px bg-[var(--tone-border)]" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]">
                <ActiveIcon className="h-4 w-4" />
              </span>
              <h1 className="text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
                {activeMeta.title[locale]}
              </h1>
            </div>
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

  // Overview view: /{locale}/showcases — zero duplicate cards, zero duplicate fullscreen buttons
  return (
    <div className="space-y-6">
      <header className="flex items-baseline justify-between gap-4 border-b border-[var(--tone-border)] pb-5">
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
          {isZh ? "样板房" : "Showcases"}
        </h1>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 text-xs font-medium text-[var(--tone-ink-muted)]"
        >
          {SHOWCASE_SCENES.length} {isZh ? "场景" : "scenes"}
        </span>
      </header>

      <ShowcaseStage
        scene={activeScene}
        onSelectScene={handleSelectScene}
        onOpenSceneRoute={handleOpenSceneRoute}
        fullscreen={fullscreen}
        onFullscreenChange={setFullscreen}
      />
    </div>
  );
}
