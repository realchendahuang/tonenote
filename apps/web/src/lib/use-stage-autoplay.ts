import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import * as React from "react";

export interface UseStageAutoplayOptions {
  /** Unique anchor/demo identifier matched against `#<demoId>` or `?demo=<demoId>`. */
  demoId: string;
  /** Total frames in the choreography sequence (index 0..stepCount-1). */
  stepCount: number;
  /** Interval between steps in ms (default 1650ms). */
  intervalMs?: number;
  /** Delay before firing step 0 when auto-triggered (default 500ms). */
  initialDelayMs?: number;
  /** Optional container ref — pauses playback whenever scrolled out of viewport. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Called each time the choreography advances to a step index. */
  onStep: (stepIndex: number) => void;
}

export interface StageAutoplayControls {
  playing: boolean;
  canAutoplay: boolean;
  start: (options?: { loop?: boolean }) => void;
  stop: () => void;
  toggle: () => void;
}

function resolveInitialAutoplayMode(demoId: string): "loop" | "once" | null {
  if (typeof window === "undefined") return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const demoParam = params.get("demo")?.trim().toLowerCase();
    const hash = window.location.hash.replace(/^#/, "").trim().toLowerCase();
    const targetId = demoId.toLowerCase();

    if (demoParam === "play" || demoParam === "1" || demoParam === "true") {
      // If a hash is present, only auto-play the matching section; otherwise play the primary demo.
      if (!hash || hash === targetId) return "loop";
      return null;
    }
    if (demoParam === targetId) {
      return "loop";
    }
    if (hash && hash === targetId) {
      // Deep-link arrival from X/external link: run one clean guided showcase pass, then settle.
      return "once";
    }
  } catch {
    // Ignore URL parsing errors.
  }
  return null;
}

/**
 * Reusable, accessibility-first auto-demo controller for showcase and system spec stages.
 *
 * - Strictly honors `prefers-reduced-motion: reduce` and `data-tone-motion="instant"` (zero timers).
 * - Pauses automatically when hidden or scrolled out of viewport.
 * - Yields immediately on manual user interaction via `stop()`.
 */
export function useStageAutoplay({
  demoId,
  stepCount,
  intervalMs = 1650,
  initialDelayMs = 500,
  containerRef,
  onStep,
}: UseStageAutoplayOptions): StageAutoplayControls {
  const motionMode = useToneMotionMode();
  const canAutoplay = motionMode === "normal" && stepCount > 1;

  const [playing, setPlaying] = React.useState(false);
  const [inView, setInView] = React.useState(true);
  const loopRef = React.useRef(true);
  const stepRef = React.useRef(0);
  const onStepRef = React.useRef(onStep);
  onStepRef.current = onStep;

  const stop = React.useCallback(() => {
    setPlaying(false);
  }, []);

  const start = React.useCallback(
    (options?: { loop?: boolean }) => {
      if (!canAutoplay) return;
      loopRef.current = options?.loop ?? true;
      stepRef.current = 0;
      setPlaying(true);
    },
    [canAutoplay]
  );

  const toggle = React.useCallback(() => {
    if (!canAutoplay) return;
    setPlaying((prev) => {
      if (prev) return false;
      loopRef.current = true;
      stepRef.current = 0;
      return true;
    });
  }, [canAutoplay]);

  // Honor reduced/instant motion immediately.
  React.useEffect(() => {
    if (!canAutoplay) {
      setPlaying(false);
    }
  }, [canAutoplay]);

  // Trigger automatically when arriving via `?demo=play` or matching `#<demoId>` deep link.
  React.useEffect(() => {
    if (!canAutoplay) return;
    const syncTrigger = () => {
      const mode = resolveInitialAutoplayMode(demoId);
      if (mode === "loop") {
        loopRef.current = true;
        stepRef.current = 0;
        setPlaying(true);
      } else if (mode === "once") {
        loopRef.current = false;
        stepRef.current = 0;
        setPlaying(true);
      }
    };
    syncTrigger();
    window.addEventListener("hashchange", syncTrigger);
    return () => window.removeEventListener("hashchange", syncTrigger);
  }, [canAutoplay, demoId]);

  // Pause automatically when scrolled away from viewport.
  React.useEffect(() => {
    const node = containerRef?.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [containerRef]);

  // Step scheduler (pauses when tab is hidden or stage is out of view).
  React.useEffect(() => {
    if (!playing || !canAutoplay || !inView || typeof window === "undefined") return;

    let timerId: number | null = null;
    let cancelled = false;

    const scheduleNext = (delay: number) => {
      timerId = window.setTimeout(() => {
        if (cancelled) return;
        if (document.visibilityState === "hidden") {
          scheduleNext(intervalMs);
          return;
        }
        const current = stepRef.current;
        onStepRef.current(current);

        if (current + 1 >= stepCount) {
          if (loopRef.current) {
            stepRef.current = 0;
            scheduleNext(intervalMs);
          } else {
            setPlaying(false);
          }
          return;
        }
        stepRef.current = current + 1;
        scheduleNext(intervalMs);
      }, delay);
    };

    scheduleNext(initialDelayMs);

    return () => {
      cancelled = true;
      if (timerId !== null) window.clearTimeout(timerId);
    };
  }, [canAutoplay, inView, initialDelayMs, intervalMs, playing, stepCount]);

  return {
    playing,
    canAutoplay,
    start,
    stop,
    toggle,
  };
}
