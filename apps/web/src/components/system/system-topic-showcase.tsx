import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { GeometryScene } from "@/components/home/scene-geometry";
import { SCENE_CATALOG, type HomeSceneProps, type SceneId } from "@/components/home/scene-kit";
import { useLocaleCopy } from "@/lib/i18n/content-engine";

/* ==========================================================================
 * System Topic Embedded Interactive Stages
 *
 * Reunites Tone UI's 23 signature interactive craft stages directly inside
 * their canonical `/guidelines/$topic` specification detail pages—one concern per
 * page, zero duplicate gallery chrome, sync-first SSG & hover preloading.
 * ========================================================================== */

type SceneComponent = React.ComponentType<HomeSceneProps>;
type SceneChunkKey =
  | "geometry"
  | "foundations"
  | "controls"
  | "fluid"
  | "systems"
  | "order"
  | "resilience";

const ORDER_SCENE_IDS = new Set<SceneId>([
  "dark-density",
  "transitions-loading",
  "feedback-acoustics",
]);

type SceneCatalogItem = (typeof SCENE_CATALOG)[number];

function resolveSceneChunkKey(scene: SceneCatalogItem): SceneChunkKey {
  if (scene.id === "geometry") return "geometry";
  if (ORDER_SCENE_IDS.has(scene.id)) return "order";
  switch (scene.act) {
    case 1:
      return "foundations";
    case 2:
      return "controls";
    case 3:
      return "fluid";
    case 4:
      return "systems";
    case 5:
      return "resilience";
  }
}

const resolvedSceneComponents = new Map<SceneId, SceneComponent>([["geometry", GeometryScene]]);
const pendingSceneChunks = new Map<SceneChunkKey, Promise<void>>();

async function loadSceneChunk(key: SceneChunkKey): Promise<void> {
  if (key === "geometry") return;
  let pending = pendingSceneChunks.get(key);
  if (!pending) {
    pending = (async () => {
      switch (key) {
        case "foundations": {
          const m = await import("@/components/home/scenes-foundations");
          resolvedSceneComponents.set("color", m.ColorScene);
          resolvedSceneComponents.set("typography", m.TypographyScene);
          resolvedSceneComponents.set("material", m.MaterialScene);
          resolvedSceneComponents.set("elevation", m.ElevationScene);
          break;
        }
        case "controls": {
          const m = await import("@/components/home/scenes-controls");
          resolvedSceneComponents.set("icons", m.IconsScene);
          resolvedSceneComponents.set("instruments", m.InstrumentsScene);
          resolvedSceneComponents.set("tactile", m.TactileScene);
          resolvedSceneComponents.set("keypad", m.KeypadScene);
          resolvedSceneComponents.set("inputs", m.InputsScene);
          break;
        }
        case "fluid": {
          const m = await import("@/components/home/scenes-fluid");
          resolvedSceneComponents.set("fluid-dock", m.FluidDockScene);
          resolvedSceneComponents.set("fluid-tray", m.FluidTrayScene);
          resolvedSceneComponents.set("spatial", m.SpatialScene);
          resolvedSceneComponents.set("gestures", m.GesturesScene);
          break;
        }
        case "order": {
          const m = await import("@/components/home/scenes-order");
          resolvedSceneComponents.set("dark-density", m.DarkDensityScene);
          resolvedSceneComponents.set("transitions-loading", m.TransitionsLoadingScene);
          resolvedSceneComponents.set("feedback-acoustics", m.FeedbackAcousticsScene);
          break;
        }
        case "systems": {
          const m = await import("@/components/home/scenes-systems");
          resolvedSceneComponents.set("charts", m.ChartsScene);
          resolvedSceneComponents.set("telemetry", m.TelemetryScene);
          resolvedSceneComponents.set("ai-governance", m.AiGovernanceScene);
          resolvedSceneComponents.set("ai-workbench", m.AiWorkbenchScene);
          break;
        }
        case "resilience": {
          const m = await import("@/components/home/scenes-resilience");
          resolvedSceneComponents.set("resilience-i18n", m.ResilienceI18nScene);
          resolvedSceneComponents.set("platforms-audit", m.PlatformsAuditScene);
          break;
        }
      }
    })().catch((err) => {
      pendingSceneChunks.delete(key);
      throw err;
    });
    pendingSceneChunks.set(key, pending);
  }
  return pending;
}

const SCENES_BY_TOPIC = new Map<string, readonly SceneCatalogItem[]>();
for (const scene of SCENE_CATALOG) {
  const existing = SCENES_BY_TOPIC.get(scene.systemTopic) ?? [];
  SCENES_BY_TOPIC.set(scene.systemTopic, [...existing, scene]);
}

export function getSystemTopicScenes(topicSlug: string): readonly SceneCatalogItem[] {
  return SCENES_BY_TOPIC.get(topicSlug) ?? [];
}

export async function preloadSystemTopicScenes(topicSlug: string): Promise<void> {
  const scenes = getSystemTopicScenes(topicSlug);
  if (scenes.length === 0) return;
  const keys = Array.from(new Set(scenes.map((scene) => resolveSceneChunkKey(scene))));
  await Promise.all(keys.map((key) => loadSceneChunk(key)));
}

function stripScenePrefix(label: string): string {
  return label
    .replace(/^第\s*\d+\s*景\s*·\s*/, "")
    .replace(/^Scene\s*\d+\s*·\s*/i, "")
    .replace(/^シーン\s*\d+\s*·\s*/, "")
    .trim();
}

export function SystemTopicShowcase({
  topicSlug,
  locale,
  className,
}: {
  topicSlug: string;
  locale: Locale;
  className?: string;
}): React.ReactElement | null {
  const t = useLocaleCopy("system-meta", locale);
  const scenes = React.useMemo(() => getSystemTopicScenes(topicSlug), [topicSlug]);
  const [, setReadyTick] = React.useState(0);
  const [loadError, setLoadError] = React.useState(false);
  const [retryTick, setRetryTick] = React.useState(0);

  const allResolved = scenes.every((scene) => resolvedSceneComponents.has(scene.id));

  React.useEffect(() => {
    setLoadError(false);
  }, [topicSlug]);

  React.useEffect(() => {
    if (scenes.length === 0 || allResolved) return;
    let cancelled = false;
    void preloadSystemTopicScenes(topicSlug)
      .then(() => {
        if (!cancelled) {
          setLoadError(false);
          setReadyTick((tick) => tick + 1);
        }
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [allResolved, retryTick, scenes.length, topicSlug]);

  if (scenes.length === 0) return null;

  return (
    <div className={["space-y-10", className ?? ""].filter(Boolean).join(" ")}>
      {scenes.map((scene) => {
        const SceneComp = resolvedSceneComponents.get(scene.id);
        const sceneTitle = stripScenePrefix(t(scene.labelZh, scene.labelEn));
        return (
          <section
            key={scene.id}
            id={scene.id}
            data-scene-card={scene.id}
            data-system-toc={sceneTitle}
            aria-label={sceneTitle}
            className="min-w-0 scroll-mt-[calc(7rem+var(--tone-safe-top)+1rem)] space-y-3 lg:scroll-mt-[calc(4rem+var(--tone-safe-top)+1.5rem)]"
          >
            <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {sceneTitle}
            </h2>
            {SceneComp ? (
              <SceneComp locale={locale} beat={0} direction={1} />
            ) : loadError ? (
              <div
                role="alert"
                className="flex h-[240px] w-full flex-col items-center justify-center gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-6 text-center"
              >
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("交互舞台加载失败，请重试。", "Failed to load interactive stage.")}
                </p>
                <ToneButton
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    setLoadError(false);
                    setRetryTick((tick) => tick + 1);
                  }}
                >
                  {t("重新加载", "Retry")}
                </ToneButton>
              </div>
            ) : (
              <div
                role="status"
                aria-label={t("正在加载交互舞台", "Loading stage")}
                className="tone-skeleton h-[340px] w-full rounded-[var(--tone-radius-lg)] sm:h-[420px]"
              />
            )}
          </section>
        );
      })}
    </div>
  );
}
