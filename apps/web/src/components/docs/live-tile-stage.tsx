import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { motion } from "motion/react";
import * as React from "react";

const sharedTileCallbacks = new Map<Element, () => void>();
let sharedTileObserver: IntersectionObserver | null = null;

function observeLiveTile(el: Element, onVisible: () => void): () => void {
  if (typeof IntersectionObserver === "undefined") {
    onVisible();
    return () => {};
  }
  if (!sharedTileObserver) {
    sharedTileObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const cb = sharedTileCallbacks.get(entry.target);
          sharedTileCallbacks.delete(entry.target);
          sharedTileObserver?.unobserve(entry.target);
          cb?.();
        }
        if (sharedTileCallbacks.size === 0 && sharedTileObserver) {
          sharedTileObserver.disconnect();
          sharedTileObserver = null;
        }
      },
      { rootMargin: "200px" }
    );
  }
  sharedTileCallbacks.set(el, onVisible);
  sharedTileObserver.observe(el);
  return () => {
    sharedTileCallbacks.delete(el);
    sharedTileObserver?.unobserve(el);
    if (sharedTileCallbacks.size === 0 && sharedTileObserver) {
      sharedTileObserver.disconnect();
      sharedTileObserver = null;
    }
  };
}

/**
 * Mounts a tile's live preview when it approaches the viewport via one shared
 * IntersectionObserver (`rootMargin: "200px"`), keeping scroll performance smooth
 * and initial bundles lean.
 */
export function LiveTileStage({
  ready = true,
  eager = false,
  onReveal,
  children,
  className,
  role,
  inert,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
}: {
  ready?: boolean;
  eager?: boolean;
  onReveal?: () => void;
  children: React.ReactNode;
  className?: string;
  role?: React.AriaRole;
  inert?: boolean;
  "aria-label"?: string;
  "aria-hidden"?: React.AriaAttributes["aria-hidden"];
}) {
  const [shown, setShown] = React.useState(eager);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const onRevealRef = React.useRef(onReveal);
  onRevealRef.current = onReveal;
  const motionMode = useToneMotionMode();
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });

  React.useEffect(() => {
    if (eager) {
      onRevealRef.current?.();
      return;
    }
    const el = ref.current;
    if (!el) return;
    return observeLiveTile(el, () => {
      setShown(true);
      onRevealRef.current?.();
    });
  }, [eager]);

  const visible = eager || shown;

  return (
    <div
      ref={ref}
      role={role}
      inert={inert}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      className={className}
    >
      {visible ? (
        eager ? (
          <div className="flex h-full w-full max-w-full items-center justify-center">
            {children}
          </div>
        ) : ready ? (
          <motion.div
            key="live-tile-ready"
            initial={motionMode === "instant" ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={fadeTransition}
            className="flex h-full w-full max-w-full items-center justify-center"
          >
            {children}
          </motion.div>
        ) : (
          children
        )
      ) : null}
    </div>
  );
}
