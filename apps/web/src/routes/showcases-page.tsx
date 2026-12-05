import { useRouter } from "@tanstack/react-router";
import * as React from "react";
import {
  getShowcaseSceneMeta,
  isShowcaseSceneId,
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

  const handleBackToIndex = React.useCallback(() => {
    void router.navigate({ href: `/${locale}/showcases` });
  }, [locale, router]);

  // Scene-focused view: /{locale}/showcases/$scene — zero redundant H1 chrome, full fold for live work
  if (hasInitialScene) {
    const activeMeta = getShowcaseSceneMeta(activeScene);
    return (
      <div className="space-y-2">
        <h1 className="sr-only">{activeMeta.title[locale]}</h1>
        <ShowcaseStage
          scene={activeScene}
          onSelectScene={handleSelectScene}
          onBackToIndex={handleBackToIndex}
          fullscreen={fullscreen}
          onFullscreenChange={setFullscreen}
        />
      </div>
    );
  }

  // Overview view: /{locale}/showcases — sleek minimal header, 85%+ viewport for the stage
  return (
    <div className="space-y-3.5">
      <header className="flex items-baseline justify-between gap-4 border-b border-[var(--tone-border)] pb-3">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-3xl">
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
