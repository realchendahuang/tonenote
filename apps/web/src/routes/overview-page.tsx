import {
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ChevronDown, ChevronUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { GeometryScene } from "@/components/home/scene-geometry";
import {
  type HomeSceneProps,
  SCENE_CATALOG,
  type SceneId,
  SILKY_EASE,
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

const SILKY_SCENE_SPRING = {
  type: "spring" as const,
  stiffness: 175,
  damping: 27,
  mass: 0.94,
};

interface DeckState {
  index: number;
  beat: number;
  direction: 1 | -1;
}

function resolveSceneFromHash(rawHash: string): number {
  const hash = rawHash.replace(/^#/, "");
  if (hash === "start") return SCENE_CATALOG.length - 1;
  const canonicalId = SCENE_HASH_ALIASES[hash] ?? hash;
  const idx = SCENE_CATALOG.findIndex((scene) => scene.id === canonicalId);
  return idx >= 0 ? idx : 0;
}

function resolveInitialScene(): number {
  if (typeof window === "undefined") return 0;
  return resolveSceneFromHash(window.location.hash);
}

function isEditableOrInteractiveArrowTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return Boolean(
    target.closest(
      '[role="slider"], [role="tablist"], [role="listbox"], [role="grid"], [role="radiogroup"]'
    )
  );
}

function findScrollableVerticalAncestor(
  target: EventTarget | null,
  boundary: HTMLElement
): HTMLElement | null {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== boundary) {
    if (node.scrollHeight > node.clientHeight + 2) {
      const oy = window.getComputedStyle(node).overflowY;
      if (oy === "auto" || oy === "scroll") {
        return node;
      }
    }
    node = node.parentElement;
  }
  return null;
}

function SceneLoadingFallback() {
  return (
    <div className="flex min-h-[320px] w-full items-center justify-center">
      <span
        aria-hidden="true"
        className="tone-spinner size-4 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
      />
    </div>
  );
}
function isTouchSwipeBlockedTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return Boolean(target.closest("[data-no-scene-swipe]"));
}

export function OverviewPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [deckState, setDeckState] = React.useState<DeckState>(() => ({
    index: resolveInitialScene(),
    beat: 0,
    direction: 1,
  }));
  const [touchRubberY, setTouchRubberY] = React.useState(0);
  const activeIdx = deckState.index;
  const activeBeat = deckState.beat;
  const direction = deckState.direction;

  const deckRef = React.useRef<HTMLElement | null>(null);
  const railRef = React.useRef<HTMLElement | null>(null);
  const deckStateRef = React.useRef(deckState);
  deckStateRef.current = deckState;

  // Inertia-proof damped wheel stepper refs
  const lockedUntilRef = React.useRef(0);
  const wheelAccRef = React.useRef(0);
  const lastWheelTsRef = React.useRef(0);
  const lastAbsDeltaRef = React.useRef(0);
  const tailGuardActiveRef = React.useRef(false);

  // Directional intent-locked touch gesture state (prevents accidental slider/button misclicks)
  const touchGestureRef = React.useRef<{
    startX: number;
    startY: number;
    startTs: number;
    lock: "none" | "vertical" | "horizontal";
    blocked: boolean;
  } | null>(null);
  const suppressNextClickUntilRef = React.useRef(0);
  const railScrubPointerIdRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    document.title = "Tone UI";
  }, []);

  const goToScene = React.useCallback((nextIndex: number, nextBeat = 0) => {
    const clampedIdx = Math.max(0, Math.min(SCENE_CATALOG.length - 1, nextIndex));
    const maxBeat = SCENE_CATALOG[clampedIdx]!.beats - 1;
    const clampedBeat = Math.max(0, Math.min(maxBeat, nextBeat));
    setDeckState((prev) => {
      if (clampedIdx === prev.index && clampedBeat === prev.beat) return prev;
      const forward =
        clampedIdx > prev.index || (clampedIdx === prev.index && clampedBeat > prev.beat);
      return {
        index: clampedIdx,
        beat: clampedBeat,
        direction: forward ? 1 : -1,
      };
    });
  }, []);

  const stepDeck = React.useCallback((delta: 1 | -1): "beat" | "scene" | false => {
    const cur = deckStateRef.current;
    const curBeats = SCENE_CATALOG[cur.index]!.beats;

    if (delta === 1) {
      if (cur.beat < curBeats - 1) {
        setDeckState({ index: cur.index, beat: cur.beat + 1, direction: 1 });
        return "beat";
      }
      if (cur.index < SCENE_CATALOG.length - 1) {
        setDeckState({ index: cur.index + 1, beat: 0, direction: 1 });
        return "scene";
      }
      return false;
    }

    if (cur.beat > 0) {
      setDeckState({ index: cur.index, beat: cur.beat - 1, direction: -1 });
      return "beat";
    }
    if (cur.index > 0) {
      const prevIdx = cur.index - 1;
      const prevLastBeat = SCENE_CATALOG[prevIdx]!.beats - 1;
      setDeckState({ index: prevIdx, beat: prevLastBeat, direction: -1 });
      return "scene";
    }
    return false;
  }, []);

  const stepWholeScene = React.useCallback(
    (delta: 1 | -1) => {
      const next = deckStateRef.current.index + delta;
      if (next < 0 || next >= SCENE_CATALOG.length) return false;
      goToScene(next, 0);
      return true;
    },
    [goToScene]
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onHashChange = () => {
      const idx = resolveSceneFromHash(window.location.hash);
      goToScene(idx, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [goToScene]);

  // Damped beat-by-beat & scene-by-scene wheel/trackpad choreography
  React.useEffect(() => {
    const el = deckRef.current;
    if (!el || typeof window === "undefined") return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      if (e.target instanceof HTMLElement && e.target.closest("[data-no-scene-wheel]")) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 1) return;

      // Allow native scrolling when an inner stage container overflows (short viewports or 150-200% zoom)
      const scrollable = findScrollableVerticalAncestor(e.target, el);
      if (scrollable) {
        const atTop = scrollable.scrollTop <= 2;
        const atBottom =
          scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 2;
        if ((deltaY > 0 && !atBottom) || (deltaY < 0 && !atTop)) {
          return;
        }
      }

      e.preventDefault();

      const cur = deckStateRef.current;
      const maxBeat = SCENE_CATALOG[cur.index]!.beats - 1;
      if (deltaY > 0 && cur.index >= SCENE_CATALOG.length - 1 && cur.beat >= maxBeat) return;
      if (deltaY < 0 && cur.index <= 0 && cur.beat <= 0) return;

      const now = performance.now();
      const dt = now - lastWheelTsRef.current;
      const absDelta = Math.abs(deltaY);

      if (dt > 125) {
        wheelAccRef.current = 0;
        tailGuardActiveRef.current = false;
      }

      if (now < lockedUntilRef.current) {
        lastWheelTsRef.current = now;
        lastAbsDeltaRef.current = absDelta;
        tailGuardActiveRef.current = true;
        return;
      }

      if (tailGuardActiveRef.current) {
        if (dt < 80 && absDelta <= lastAbsDeltaRef.current * 1.15) {
          lastWheelTsRef.current = now;
          lastAbsDeltaRef.current = absDelta;
          return;
        }
        tailGuardActiveRef.current = false;
        wheelAccRef.current = 0;
      }

      lastWheelTsRef.current = now;
      lastAbsDeltaRef.current = absDelta;
      wheelAccRef.current += deltaY;

      if (Math.abs(wheelAccRef.current) >= 24) {
        const dir: 1 | -1 = wheelAccRef.current > 0 ? 1 : -1;
        wheelAccRef.current = 0;
        const kind = stepDeck(dir);
        if (kind) {
          lockedUntilRef.current = now + (kind === "beat" ? 340 : 480);
          tailGuardActiveRef.current = true;
        }
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [stepDeck]);

  // Directional intent-locked touch swipe (non-passive touchmove suppresses Safari pull-to-refresh
  // & accidental clicks on center widgets once vertical swipe intent is locked)
  React.useEffect(() => {
    const el = deckRef.current;
    if (!el || typeof window === "undefined") return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) {
        touchGestureRef.current = null;
        return;
      }
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) {
        touchGestureRef.current = null;
        return;
      }
      const touch = e.touches[0]!;
      touchGestureRef.current = {
        startX: touch.clientX,
        startY: touch.clientY,
        startTs: performance.now(),
        lock: "none",
        blocked: isTouchSwipeBlockedTarget(e.target),
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      const g = touchGestureRef.current;
      if (!g || g.blocked || e.touches.length !== 1) return;
      const touch = e.touches[0]!;
      const dx = touch.clientX - g.startX;
      const dy = touch.clientY - g.startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);

      if (g.lock === "none") {
        if (absX < 10 && absY < 10) return;
        if (absY >= absX * 1.2) {
          g.lock = "vertical";
        } else {
          g.lock = "horizontal";
          return;
        }
      }

      if (g.lock === "vertical") {
        if (e.cancelable) e.preventDefault();
        // Damped physical follow (max ±26px) so thumb feels immediate silky response
        const damped = Math.max(-26, Math.min(26, dy * 0.22));
        setTouchRubberY(damped);
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      const g = touchGestureRef.current;
      touchGestureRef.current = null;
      setTouchRubberY(0);
      if (!g || g.blocked || g.lock !== "vertical") return;

      const touch = e.changedTouches[0];
      if (!touch) return;
      const dy = touch.clientY - g.startY;
      const dt = Math.max(16, performance.now() - g.startTs);
      const velocity = Math.abs(dy) / dt;

      if (Math.abs(dy) >= 34 || (Math.abs(dy) >= 20 && velocity > 0.35)) {
        suppressNextClickUntilRef.current = Date.now() + 260;
        const dir: 1 | -1 = dy < 0 ? 1 : -1;
        stepDeck(dir);
      }
    };

    const onTouchCancel = () => {
      touchGestureRef.current = null;
      setTouchRubberY(0);
    };

    const onCaptureClick = (e: MouseEvent) => {
      if (Date.now() < suppressNextClickUntilRef.current) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchmove", onTouchMove, { passive: false });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchCancel, { passive: true });
    el.addEventListener("click", onCaptureClick, true);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchCancel);
      el.removeEventListener("click", onCaptureClick, true);
    };
  }, [stepDeck]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      const isPageKey = e.key === "PageDown" || e.key === "PageUp";
      if (!isPageKey && isEditableOrInteractiveArrowTarget(e.target)) return;
      if (
        isPageKey &&
        e.target instanceof HTMLElement &&
        (e.target.isContentEditable ||
          e.target.tagName === "INPUT" ||
          e.target.tagName === "TEXTAREA" ||
          e.target.tagName === "SELECT")
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (e.shiftKey) {
          stepWholeScene(1);
        } else {
          stepDeck(1);
        }
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        if (e.shiftKey) {
          stepWholeScene(-1);
        } else {
          stepDeck(-1);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepDeck, stepWholeScene]);

  // Right-edge vertical thumb scrubber (exact button-rect hit-test handles act gaps & non-uniform active tick)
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
      if (idx !== deckStateRef.current.index) {
        goToScene(idx, 0);
      }
    },
    [goToScene]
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
        if (parsed !== deckStateRef.current.index) {
          goToScene(parsed, 0);
        }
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

  const sceneVariants = React.useMemo(
    () => ({
      enter: (dir: 1 | -1) =>
        motionMode === "normal"
          ? { opacity: 0, y: dir > 0 ? 64 : -64, scale: 0.968 }
          : { opacity: 0, y: 0, scale: 1 },
      center: { opacity: 1, y: 0, scale: 1 },
      exit: (dir: 1 | -1) =>
        motionMode === "normal"
          ? {
              opacity: 0,
              y: dir > 0 ? -48 : 48,
              scale: 0.976,
              transition: { duration: 0.36, ease: SILKY_EASE },
            }
          : {
              opacity: 0,
              y: 0,
              scale: 1,
              transition:
                motionMode === "instant" ? TONE_INSTANT_TRANSITION : TONE_REDUCED_TRANSITION,
            },
    }),
    [motionMode]
  );

  const sceneEnterTransition = React.useMemo(() => {
    if (motionMode === "instant") return TONE_INSTANT_TRANSITION;
    if (motionMode === "reduced") return TONE_REDUCED_TRANSITION;
    return {
      opacity: { duration: 0.34, ease: SILKY_EASE },
      y: SILKY_SCENE_SPRING,
      scale: SILKY_SCENE_SPRING,
    };
  }, [motionMode]);

  const activeScene = SCENE_CATALOG[activeIdx]!;
  const activeSceneId = activeScene.id;
  const activeSceneBeats = activeScene.beats;
  const ActiveScene = SCENE_COMPONENTS[activeSceneId];
  const sceneNum = activeIdx + 1;
  const atStart = activeIdx === 0 && activeBeat === 0;
  const atEnd = activeIdx === SCENE_CATALOG.length - 1 && activeBeat === activeSceneBeats - 1;
  const sceneProps = { locale, beat: activeBeat, direction } as const;

  React.useEffect(() => {
    preloadSceneByIndex(activeIdx + 1);
  }, [activeIdx]);

  return (
    <main className="tone-vt-main flex flex-1 flex-col">
      {activeIdx !== 0 ? <h1 className="sr-only">Tone UI</h1> : null}
      {/* ── Full-Viewport 18-Scene Kinetic Beat Exhibition Deck ── */}
      <section
        ref={deckRef}
        id={activeSceneId}
        data-scene-act={activeScene.act}
        data-scene-index={activeIdx}
        data-scene-beat={activeBeat}
        aria-roledescription={isZh ? "展陈画廊" : "Exhibition deck"}
        aria-label={isZh ? "Tone UI 展陈" : "Tone UI exhibition"}
        className="relative flex w-full flex-1 flex-col"
      >
        <div
          className={`${column} relative flex h-[calc(100dvh-64px)] flex-col overflow-hidden bg-[var(--tone-bg)]`}
        >
          {/* Centered Single-Scene Stage with Silky Critically-Damped Choreography */}
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <motion.div
              animate={{ y: motionMode === "normal" ? touchRubberY : 0 }}
              transition={touchRubberY !== 0 ? TONE_INSTANT_TRANSITION : indicatorTransition}
              className="relative h-full w-full"
            >
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={activeSceneId}
                  custom={direction}
                  variants={sceneVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={sceneEnterTransition}
                  className="tone-no-scrollbar absolute inset-0 flex items-center justify-center overflow-y-auto py-3 pr-7 pl-4 sm:px-14 sm:py-8"
                >
                  <div className="w-full max-w-[1120px]">
                    <React.Suspense fallback={<SceneLoadingFallback />}>
                      <ActiveScene {...sceneProps} />
                    </React.Suspense>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>

            {/* Right-Edge Precision 18-Tick 4-Act Vernier Rail (Touch-Scrubbable on Mobile & Desktop) */}
            <nav
              ref={railRef}
              data-no-scene-swipe=""
              aria-label={isZh ? "展景切换" : "Scene navigation"}
              onPointerDown={onRailPointerDown}
              onPointerMove={onRailPointerMove}
              onPointerUp={onRailPointerEnd}
              onPointerCancel={onRailPointerEnd}
              className="absolute top-1/2 right-1 z-10 flex -translate-y-1/2 touch-none flex-col items-center select-none sm:right-4"
            >
              {SCENE_CATALOG.map((scene, idx) => {
                const active = idx === activeIdx;
                const prevAct = idx > 0 ? SCENE_CATALOG[idx - 1]!.act : scene.act;
                const hasActGap = scene.act !== prevAct;
                const label = isZh ? scene.labelZh : scene.labelEn;
                const fillRatio = active ? (activeBeat + 1) / scene.beats : 0;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    data-rail-index={idx}
                    aria-label={label}
                    aria-current={active ? "step" : undefined}
                    onPointerEnter={() => preloadSceneByIndex(idx)}
                    onFocus={() => preloadSceneByIndex(idx)}
                    onClick={() => goToScene(idx, 0)}
                    className={`tone-focus group inline-flex w-5 cursor-pointer items-center justify-center rounded-full py-[3px] sm:w-6${
                      hasActGap ? " mt-2" : ""
                    }`}
                  >
                    <motion.span
                      initial={false}
                      animate={{ height: active ? 20 : 4 }}
                      transition={indicatorTransition}
                      className={`relative block w-[3px] overflow-hidden rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                        active
                          ? "h-[20px] bg-[var(--tone-border-strong)]"
                          : "h-[4px] bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          initial={false}
                          animate={{ height: `${Math.round(fillRatio * 100)}%` }}
                          transition={indicatorTransition}
                          className="absolute inset-x-0 top-0 rounded-full bg-[var(--tone-ink)]"
                        />
                      )}
                    </motion.span>
                  </button>
                );
              })}
            </nav>

            {/* Desktop Whisper-Quiet Floating Vernier Counter + Intra-Scene Beat Detents */}
            <div className="pointer-events-none absolute bottom-6 left-8 z-10 hidden items-center gap-3 sm:inline-flex">
              <div className="tone-tabular inline-flex items-baseline gap-1 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                <span className="font-medium text-[var(--tone-ink)]">
                  {sceneNum < 10 ? "0" : ""}
                  <ToneRollingNumber value={sceneNum} locale={locale} />
                </span>
                <span>/</span>
                <span>{String(SCENE_CATALOG.length).padStart(2, "0")}</span>
              </div>

              {activeSceneBeats > 1 && (
                <div
                  role="group"
                  aria-label={isZh ? "景内节拍" : "Scene beats"}
                  className="pointer-events-auto inline-flex items-center gap-1.5"
                >
                  {Array.from({ length: activeSceneBeats }, (_, b) => {
                    const isCurrent = b === activeBeat;
                    return (
                      <button
                        key={b}
                        type="button"
                        aria-label={isZh ? `节拍 ${b + 1}` : `Beat ${b + 1}`}
                        aria-pressed={isCurrent}
                        onClick={() => goToScene(activeIdx, b)}
                        className="tone-focus inline-flex h-5 cursor-pointer items-center justify-center rounded-full px-0.5"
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
              )}
            </div>
          </div>

          {/* Mobile-Only Dedicated Zero-Misclick Thumb Navigation Bar (Non-Overlapping Flex Row) */}
          <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-4 pt-2 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden">
            <div className="flex items-center gap-3">
              <div className="tone-tabular inline-flex items-baseline gap-1 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                <span className="font-medium text-[var(--tone-ink)]">
                  {sceneNum < 10 ? "0" : ""}
                  <ToneRollingNumber value={sceneNum} locale={locale} />
                </span>
                <span>/</span>
                <span>{String(SCENE_CATALOG.length).padStart(2, "0")}</span>
              </div>

              {activeSceneBeats > 1 && (
                <div
                  role="group"
                  aria-label={isZh ? "景内节拍" : "Scene beats"}
                  className="inline-flex items-center gap-1.5"
                >
                  {Array.from({ length: activeSceneBeats }, (_, b) => {
                    const isCurrent = b === activeBeat;
                    return (
                      <button
                        key={b}
                        type="button"
                        aria-label={isZh ? `节拍 ${b + 1}` : `Beat ${b + 1}`}
                        aria-pressed={isCurrent}
                        onClick={() => goToScene(activeIdx, b)}
                        className="tone-focus inline-flex h-7 cursor-pointer items-center justify-center rounded-full px-1"
                      >
                        <motion.span
                          initial={false}
                          animate={{ width: isCurrent ? 18 : 5 }}
                          transition={indicatorTransition}
                          className={`block h-[3px] rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                            isCurrent ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border-strong)]"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="inline-flex items-center overflow-hidden rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <button
                type="button"
                disabled={atStart}
                aria-label={isZh ? "上一拍" : "Previous step"}
                onClick={() => stepDeck(-1)}
                className="tone-focus tone-pressable inline-flex h-10 w-11 cursor-pointer items-center justify-center text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronUp className="size-4" strokeWidth={1.75} absoluteStrokeWidth />
              </button>
              <span aria-hidden="true" className="h-4 w-px bg-[var(--tone-border)]" />
              <button
                type="button"
                disabled={atEnd}
                aria-label={isZh ? "下一拍" : "Next step"}
                onClick={() => stepDeck(1)}
                className="tone-focus tone-pressable inline-flex h-10 w-11 cursor-pointer items-center justify-center text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronDown className="size-4" strokeWidth={1.75} absoluteStrokeWidth />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
