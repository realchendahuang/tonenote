import { useRouter } from "@tanstack/react-router";
import * as React from "react";
import {
  getShowcaseSceneMeta,
  isShowcaseSceneId,
  type ShowcaseSceneId,
  ShowcaseStage,
} from "@/components/showcase-stage";
import { column } from "@/components/site/frame";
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
      document.title = isZh ? "示例 ｜ Tone UI" : "Examples — Tone UI";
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
      <main className={`${column} flex-1 px-6 py-6 sm:px-10 sm:py-8`}>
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
      </main>
    );
  }

  // Overview view: /{locale}/showcases — sleek minimal header, 85%+ viewport for the stage
  return (
    <main className={`${column} flex-1 px-6 py-8 sm:px-10 sm:py-10`}>
      <div className="space-y-5">
        <header className="flex items-end justify-between gap-4 border-b border-[var(--site-border)] pb-4">
          <h1 className="site-display text-[32px] leading-[1.06] tracking-[-0.01em] text-[var(--site-fg)] sm:text-[38px]">
            {isZh ? "示例" : "Examples"}
          </h1>
        </header>

        <ShowcaseStage
          scene={activeScene}
          onSelectScene={handleSelectScene}
          onOpenSceneRoute={handleOpenSceneRoute}
          fullscreen={fullscreen}
          onFullscreenChange={setFullscreen}
        />
      </div>
    </main>
  );
}
