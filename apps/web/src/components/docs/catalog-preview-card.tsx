import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import type {
  LocalizedComponentDetailRoute,
  LocalizedPatternDetailRoute,
  LocalizedSystemTopicRoute,
} from "@/lib/locale-url";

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
 * IntersectionObserver (`rootMargin: "200px"`), keeping scroll performance smooth.
 */
export function LiveTileStage({
  ready = true,
  onReveal,
  children,
  className,
  role,
  "aria-label": ariaLabel,
}: {
  ready?: boolean;
  onReveal?: () => void;
  children: React.ReactNode;
  className?: string;
  role?: React.AriaRole;
  "aria-label"?: string;
}) {
  const [shown, setShown] = React.useState(false);
  const ref = React.useRef<HTMLDivElement | null>(null);
  const onRevealRef = React.useRef(onReveal);
  onRevealRef.current = onReveal;
  const motionMode = useToneMotionMode();
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeLiveTile(el, () => {
      setShown(true);
      onRevealRef.current?.();
    });
  }, []);

  return (
    <div ref={ref} role={role} aria-label={ariaLabel} className={className}>
      {shown ? (
        ready ? (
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

export type CatalogPreviewCardRoute =
  | LocalizedComponentDetailRoute
  | LocalizedPatternDetailRoute
  | LocalizedSystemTopicRoute;

export interface CatalogPreviewCardProps {
  to: CatalogPreviewCardRoute;
  /** Route param slug — maps to `{ name: slug }` when `params` is omitted. */
  slug?: string;
  /** Explicit route params (e.g. `{ topic: topic.slug }` for `/system/$topic`). */
  params?: Record<string, string>;
  title: string;
  stageAriaLabel: string;
  linkAriaLabel: string;
  className?: string;
  stageClassName: string;
  ready?: boolean;
  onReveal?: () => void;
  onPreload?: () => void;
  children: React.ReactNode;
}

/**
 * Shared catalog preview card enforcing strict zero-nesting separation:
 * - Stage zone: interactive `<div role="group">` with no route navigation or `pointer-events-none`.
 * - Footer zone: sole `<Link>` (`min-h-[48px]`, `group/link`) so hovering the stage never nudges the arrow.
 */
export function CatalogPreviewCard({
  to,
  slug,
  params,
  title,
  stageAriaLabel,
  linkAriaLabel,
  className = "",
  stageClassName,
  ready = true,
  onReveal,
  onPreload,
  children,
}: CatalogPreviewCardProps) {
  const resolvedParams = params ?? (slug ? { name: slug } : undefined);
  return (
    <article
      onPointerEnter={onPreload}
      className={`tone-card tone-hover-card flex min-w-0 flex-col overflow-hidden [content-visibility:auto] ${className}`}
    >
      <LiveTileStage
        role="group"
        aria-label={stageAriaLabel}
        ready={ready}
        onReveal={onReveal}
        className={`relative flex w-full shrink-0 cursor-default items-center justify-center overflow-hidden bg-[var(--tone-bg-stage)] ${stageClassName}`}
      >
        {children}
      </LiveTileStage>

      <Link
        to={to as never}
        params={resolvedParams as never}
        aria-label={linkAriaLabel}
        onPointerEnter={onPreload}
        onFocus={onPreload}
        className="tone-focus group/link flex min-h-[48px] shrink-0 items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] px-4 py-2.5 transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-subtle)]"
      >
        <span className="min-w-0 flex-1 truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {title}
        </span>
        <ArrowRight
          className="tone-rtl-flip size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover/link:translate-x-0.5 group-hover/link:text-[var(--tone-ink)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </Link>
    </article>
  );
}
