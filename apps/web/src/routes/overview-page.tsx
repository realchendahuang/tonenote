import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import type { Locale } from "@tonenote/core";
import { motion } from "motion/react";
import * as React from "react";
import { GeometryScene } from "@/components/home/scene-geometry";
import {
  type HomeSceneProps,
  SCENE_CATALOG,
  type SceneCatalogEntry,
  type SceneId,
} from "@/components/home/scene-kit";
import { column } from "@/components/site/frame";
import { useGallery } from "@/state/gallery-store";

const loadFoundationsScenes = () => import("@/components/home/scenes-foundations");
const loadControlsScenes = () => import("@/components/home/scenes-controls");
const loadFluidScenes = () => import("@/components/home/scenes-fluid");
const loadSystemsScenes = () => import("@/components/home/scenes-systems");

const LazyColorScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.ColorScene }))
);
const LazyTypographyScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.TypographyScene }))
);
const LazyMaterialScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.MaterialScene }))
);
const LazyElevationScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.ElevationScene }))
);

const LazyIconsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.IconsScene }))
);
const LazyInstrumentsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.InstrumentsScene }))
);
const LazyTactileScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.TactileScene }))
);
const LazyKeypadScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.KeypadScene }))
);
const LazyInputsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.InputsScene }))
);

const LazyFluidDockScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.FluidDockScene }))
);
const LazyFluidTrayScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.FluidTrayScene }))
);
const LazySpatialScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.SpatialScene }))
);
const LazyGesturesScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.GesturesScene }))
);

const LazyChartsScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.ChartsScene }))
);
const LazyTelemetryScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.TelemetryScene }))
);
const LazyAiGovernanceScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.AiGovernanceScene }))
);
const LazyAiWorkbenchScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.AiWorkbenchScene }))
);

function preloadSceneByIndex(idx: number): void {
  const entry = SCENE_CATALOG[idx];
  if (!entry || entry.id === "geometry") return;
  switch (entry.act) {
    case 1:
      void loadFoundationsScenes();
      break;
    case 2:
      void loadControlsScenes();
      break;
    case 3:
      void loadFluidScenes();
      break;
    case 4:
      void loadSystemsScenes();
      break;
  }
}

const SCENE_COMPONENTS: Record<SceneId, React.ComponentType<HomeSceneProps>> = {
  geometry: GeometryScene,
  color: LazyColorScene,
  typography: LazyTypographyScene,
  material: LazyMaterialScene,
  elevation: LazyElevationScene,
  icons: LazyIconsScene,
  instruments: LazyInstrumentsScene,
  tactile: LazyTactileScene,
  keypad: LazyKeypadScene,
  inputs: LazyInputsScene,
  "fluid-dock": LazyFluidDockScene,
  "fluid-tray": LazyFluidTrayScene,
  spatial: LazySpatialScene,
  gestures: LazyGesturesScene,
  charts: LazyChartsScene,
  telemetry: LazyTelemetryScene,
  "ai-governance": LazyAiGovernanceScene,
  "ai-workbench": LazyAiWorkbenchScene,
};

const SCENE_HASH_ALIASES: Record<string, SceneId> = {
  fluid: "fluid-dock",
  approval: "ai-governance",
  ai: "ai-workbench",
  precision: "spatial",
};

const CARD_SUPER_CORNER_STYLE = {
  cornerShape: "superellipse(1.75)",
} as React.CSSProperties;

function resolveSceneFromHash(rawHash: string): number {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return -1;
  if (hash === "start") return SCENE_CATALOG.length - 1;
  const canonicalId = SCENE_HASH_ALIASES[hash] ?? hash;
  return SCENE_CATALOG.findIndex((scene) => scene.id === canonicalId);
}

function SceneLoadingFallback() {
  return (
    <div className="flex min-h-[280px] w-full items-center justify-center sm:min-h-[380px]">
      <span
        aria-hidden="true"
        className="tone-spinner size-4 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
      />
    </div>
  );
}

interface DesignSpecimenCardProps {
  scene: SceneCatalogEntry;
  sceneId: SceneId;
  index: number;
  hasActGap: boolean;
  locale: Locale;
  mounted: boolean;
  onRequestMount: (idx: number) => void;
  cardRef: (node: HTMLElement | null) => void;
}

const DesignSpecimenCard = React.memo(function DesignSpecimenCard({
  scene,
  sceneId,
  index,
  hasActGap,
  locale,
  mounted,
  onRequestMount,
  cardRef,
}: DesignSpecimenCardProps) {
  const isZh = locale === "zh";
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const [beatState, setBeatState] = React.useState<{ beat: number; direction: 1 | -1 }>({
    beat: 0,
    direction: 1,
  });
  const localRef = React.useRef<HTMLElement | null>(null);

  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      cardRef(node);
    },
    [cardRef]
  );

  // Pre-mount scenes smoothly as they approach the viewport so vertical scrolling stays jank-free
  React.useEffect(() => {
    if (mounted) return;
    const node = localRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      onRequestMount(index);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            preloadSceneByIndex(index);
            preloadSceneByIndex(index + 1);
            onRequestMount(index);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, mounted, onRequestMount]);

  const ActiveScene = SCENE_COMPONENTS[sceneId];
  const sceneCode = String(index + 1).padStart(2, "0");
  const caption = isZh ? scene.captionZh : scene.captionEn;
  const label = isZh ? scene.labelZh : scene.labelEn;

  const handleSelectBeat = (nextBeat: number) => {
    setBeatState((prev) => {
      if (nextBeat === prev.beat) return prev;
      return {
        beat: nextBeat,
        direction: nextBeat > prev.beat ? 1 : -1,
      };
    });
  };

  return (
    <article
      ref={setRefs}
      id={sceneId}
      data-scene-card={sceneId}
      data-scene-act={scene.act}
      data-scene-index={index}
      data-scene-beat={beatState.beat}
      aria-label={label}
      style={CARD_SUPER_CORNER_STYLE}
      className={`min-w-0 scroll-mt-24 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] sm:rounded-[28px] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)] ${
        hasActGap ? "mt-5 sm:mt-8" : ""
      }`}
    >
      {/* Top-Left Specimen Caption + Right-Aligned Optional Preset Dots */}
      <header className="flex items-start justify-between gap-3 rounded-t-[23px] border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-3.5 sm:items-center sm:gap-6 sm:rounded-t-[27px] sm:px-7 sm:py-4.5">
        <div className="flex min-w-0 items-baseline gap-2.5 sm:gap-3">
          <span
            aria-hidden="true"
            className="tone-tabular shrink-0 font-mono text-[12px] font-medium tracking-[0.04em] text-[var(--tone-ink-muted)]"
          >
            {sceneCode}
          </span>
          <h2 className="min-w-0 text-[14.5px] leading-snug font-medium tracking-[-0.01em] text-[var(--tone-ink)] sm:text-[15.5px]">
            {caption}
          </h2>
        </div>

        {scene.beats > 1 ? (
          <div
            role="group"
            aria-label={isZh ? `${label} 预设` : `${label} presets`}
            className="inline-flex shrink-0 items-center gap-1 pt-0.5 sm:pt-0"
          >
            {Array.from({ length: scene.beats }, (_, b) => {
              const isCurrent = b === beatState.beat;
              return (
                <button
                  key={b}
                  type="button"
                  aria-label={isZh ? `预设 ${b + 1}` : `Preset ${b + 1}`}
                  aria-pressed={isCurrent}
                  onClick={() => handleSelectBeat(b)}
                  className="tone-focus inline-flex h-6 cursor-pointer items-center justify-center rounded-full px-1"
                >
                  <motion.span
                    initial={false}
                    animate={{ width: isCurrent ? 18 : 5 }}
                    transition={indicatorTransition}
                    className={`block h-[3px] rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                      isCurrent
                        ? "bg-[var(--tone-ink)]"
                        : "bg-[var(--tone-border-strong)] hover:bg-[var(--tone-ink-muted)]"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ) : null}
      </header>

      {/* Recessed Interactive Component Stage */}
      <div className="min-w-0 rounded-b-[23px] bg-[var(--tone-bg-subtle)] px-3.5 py-4 sm:rounded-b-[27px] sm:px-7 sm:py-7 lg:px-8 lg:py-8">
        {mounted ? (
          sceneId === "geometry" ? (
            <GeometryScene locale={locale} beat={beatState.beat} direction={beatState.direction} />
          ) : (
            <React.Suspense fallback={<SceneLoadingFallback />}>
              <ActiveScene locale={locale} beat={beatState.beat} direction={beatState.direction} />
            </React.Suspense>
          )
        ) : (
          <SceneLoadingFallback />
        )}
      </div>
    </article>
  );
});

export function OverviewPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [activeIdx, setActiveIdx] = React.useState(0);
  // Scene 01 mounts synchronously (zero SSR fallback); Scene 02 mounts immediately after hydration
  // so the peeking top edge of Card 02 renders crisply on first paint.
  const [mountedIndices, setMountedIndices] = React.useState<ReadonlySet<number>>(
    () => new Set([0])
  );

  const cardRefs = React.useRef<Array<HTMLElement | null>>([]);
  const railRef = React.useRef<HTMLElement | null>(null);
  const railScrubPointerIdRef = React.useRef<number | null>(null);
  const activeIdxRef = React.useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  React.useEffect(() => {
    document.title = "Tone UI";
  }, []);

  const mountScene = React.useCallback((idx: number) => {
    setMountedIndices((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const mountSceneRange = React.useCallback((centerIdx: number) => {
    preloadSceneByIndex(centerIdx);
    preloadSceneByIndex(centerIdx + 1);
    setMountedIndices((prev) => {
      const candidates = [centerIdx - 1, centerIdx, centerIdx + 1].filter(
        (i) => i >= 0 && i < SCENE_CATALOG.length
      );
      if (candidates.every((i) => prev.has(i))) return prev;
      const next = new Set(prev);
      for (const i of candidates) next.add(i);
      return next;
    });
  }, []);

  // Immediately hydrate Card 02 (peeking in viewport) on client mount
  React.useEffect(() => {
    preloadSceneByIndex(1);
    mountScene(1);
  }, [mountScene]);

  const scrollToScene = React.useCallback(
    (idx: number, instant = false) => {
      const clamped = Math.max(0, Math.min(SCENE_CATALOG.length - 1, idx));
      mountSceneRange(clamped);
      setActiveIdx(clamped);
      const target = cardRefs.current[clamped];
      if (!target) return;
      target.scrollIntoView({
        behavior: instant || motionMode !== "normal" ? "auto" : "smooth",
        block: "center",
      });
    },
    [motionMode, mountSceneRange]
  );

  // Deep-link hash navigation (e.g. #color, #ai-workbench, #start)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const syncFromHash = (instant: boolean) => {
      const idx = resolveSceneFromHash(window.location.hash);
      if (idx >= 0) {
        scrollToScene(idx, instant);
      }
    };
    syncFromHash(true);
    const onHashChange = () => syncFromHash(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [scrollToScene]);

  // Track which card is closest to the upper-middle focal line during natural scrolling
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId: number | null = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      const focalY = window.innerHeight * 0.42;
      let nearestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < SCENE_CATALOG.length; i++) {
        const node = cardRefs.current[i];
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = i;
        }
      }

      if (nearestIdx !== activeIdxRef.current) {
        setActiveIdx(nearestIdx);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Right-edge vertical vernier rail scrubbing (desktop wide screens)
  const scrubRailToClientY = React.useCallback(
    (clientY: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const buttons = rail.querySelectorAll<HTMLButtonElement>("button[data-rail-index]");
      if (buttons.length === 0) return;

      let matchedIdx = -1;
      let nearestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i]!;
        const rect = button.getBoundingClientRect();
        const rawIdx = Number(button.dataset.railIndex);
        const sceneIdx = Number.isInteger(rawIdx) ? rawIdx : i;
        if (clientY >= rect.top && clientY <= rect.bottom) {
          matchedIdx = sceneIdx;
          break;
        }
        const centerY = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(clientY - centerY);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = sceneIdx;
        }
      }

      const idx = matchedIdx >= 0 ? matchedIdx : nearestIdx;
      if (idx !== activeIdxRef.current) {
        scrollToScene(idx, true);
      }
    },
    [scrollToScene]
  );

  const onRailPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    railScrubPointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture issues.
    }
    const targetButton =
      e.target instanceof HTMLElement
        ? e.target.closest<HTMLButtonElement>("button[data-rail-index]")
        : null;
    if (targetButton) {
      const parsed = Number(targetButton.dataset.railIndex);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < SCENE_CATALOG.length) {
        scrollToScene(parsed, false);
        return;
      }
    }
    scrubRailToClientY(e.clientY);
  };

  const onRailPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (railScrubPointerIdRef.current !== e.pointerId) return;
    scrubRailToClientY(e.clientY);
  };

  const onRailPointerEnd = (e: React.PointerEvent<HTMLElement>) => {
    if (railScrubPointerIdRef.current !== e.pointerId) return;
    railScrubPointerIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic pointer capture issues.
    }
  };

  return (
    <main className="tone-vt-main flex flex-1 flex-col bg-[var(--tone-bg)]">
      <h1 className="sr-only">Tone UI</h1>

      {/* ── Scrollable 18-Card Rounded Specimen Gallery ── */}
      <section
        aria-label={isZh ? "Tone UI 设计卡片展陈" : "Tone UI design specimen cards"}
        className={`${column} py-4 pb-16 sm:py-8 sm:pb-24`}
      >
        <div className="mx-auto flex w-full max-w-[1080px] flex-col gap-6 sm:gap-9">
          {SCENE_CATALOG.map((scene, idx) => {
            const prevAct = idx > 0 ? SCENE_CATALOG[idx - 1]!.act : scene.act;
            const hasActGap = idx > 0 && scene.act !== prevAct;
            return (
              <DesignSpecimenCard
                key={scene.id}
                scene={scene}
                sceneId={scene.id}
                index={idx}
                hasActGap={hasActGap}
                locale={locale}
                mounted={mountedIndices.has(idx)}
                onRequestMount={mountScene}
                cardRef={(node) => {
                  cardRefs.current[idx] = node;
                }}
              />
            );
          })}
        </div>
      </section>

      {/* Wide-Screen Floating 18-Tick 4-Act Quick Index Rail */}
      <nav
        ref={railRef}
        aria-label={isZh ? "设计卡片快速导航" : "Design card navigation"}
        onPointerDown={onRailPointerDown}
        onPointerMove={onRailPointerMove}
        onPointerUp={onRailPointerEnd}
        onPointerCancel={onRailPointerEnd}
        className="tone-no-print fixed top-1/2 right-4 z-10 hidden -translate-y-1/2 touch-none flex-col items-center select-none xl:flex"
      >
        {SCENE_CATALOG.map((scene, idx) => {
          const active = idx === activeIdx;
          const prevAct = idx > 0 ? SCENE_CATALOG[idx - 1]!.act : scene.act;
          const hasActGap = idx > 0 && scene.act !== prevAct;
          const label = isZh ? scene.labelZh : scene.labelEn;
          const caption = isZh ? scene.captionZh : scene.captionEn;
          return (
            <button
              key={scene.id}
              type="button"
              data-rail-index={idx}
              aria-label={label}
              aria-current={active ? "location" : undefined}
              title={`${String(idx + 1).padStart(2, "0")} · ${caption}`}
              onPointerEnter={() => preloadSceneByIndex(idx)}
              onFocus={() => preloadSceneByIndex(idx)}
              onClick={() => scrollToScene(idx, false)}
              className={`tone-focus group inline-flex w-6 cursor-pointer items-center justify-center rounded-full py-1 ${
                hasActGap ? "mt-2.5" : ""
              }`}
            >
              <motion.span
                initial={false}
                animate={{ height: active ? 20 : 4 }}
                transition={indicatorTransition}
                className={`block w-[3px] rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                  active
                    ? "h-[20px] bg-[var(--tone-ink)]"
                    : "h-[4px] bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
