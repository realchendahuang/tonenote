"use client";

import { RotateCw } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";
import { ToneSpinner } from "./spinner";

export interface ToneInfiniteScrollProps {
  /** Whether additional pages can still be fetched. */
  hasMore: boolean;
  /** Async or sync loader invoked when the sentinel enters the trigger threshold. */
  onLoadMore: () => Promise<void> | void;
  /** Optional controlled loading state (falls back to internal promise tracking). */
  loading?: boolean;
  /** Error state or message that displays an inline retry control. */
  error?: boolean | string | null;
  /** Distance in px before the bottom edge at which loading pre-triggers (default `180`). */
  threshold?: number;
  /** Optional scroll container ref when scrolling inside a bounded overflow box. */
  scrollRootRef?: React.RefObject<HTMLElement | null>;
  loadingLabel?: string;
  endLabel?: string;
  retryLabel?: string;
  loadMoreLabel?: string;
  /** Pause automatic observer triggers (e.g. while a modal or parent refresh is active). */
  disabled?: boolean;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Viewport & container-aware infinite scroll sentinel (`ToneInfiniteScroll`) powered by
 * `IntersectionObserver` with in-flight deduplication, inline error retry, and quiet end-of-feed rail.
 */
export const ToneInfiniteScroll = React.forwardRef<HTMLDivElement, ToneInfiniteScrollProps>(
  function ToneInfiniteScroll(
    {
      hasMore,
      onLoadMore,
      loading: controlledLoading,
      error,
      threshold = 180,
      scrollRootRef,
      loadingLabel,
      endLabel,
      retryLabel,
      loadMoreLabel,
      disabled = false,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const sentinelRef = React.useRef<HTMLDivElement | null>(null);
    const inFlightRef = React.useRef(false);
    const [internalLoading, setInternalLoading] = React.useState(false);

    const isLoading = controlledLoading ?? internalLoading;
    const hasError = Boolean(error);
    const errorMessage = typeof error === "string" && error.trim().length > 0 ? error : null;

    const triggerLoad = React.useCallback(async () => {
      if (disabled || !hasMore || isLoading || inFlightRef.current) return;
      inFlightRef.current = true;
      if (controlledLoading === undefined) setInternalLoading(true);
      try {
        await onLoadMore();
      } finally {
        inFlightRef.current = false;
        if (controlledLoading === undefined) setInternalLoading(false);
      }
    }, [disabled, hasMore, isLoading, controlledLoading, onLoadMore]);

    React.useEffect(() => {
      if (disabled || !hasMore || isLoading || hasError) return;
      const el = sentinelRef.current;
      if (!el || typeof IntersectionObserver === "undefined") return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            void triggerLoad();
          }
        },
        {
          root: scrollRootRef?.current ?? null,
          rootMargin: `0px 0px ${Math.max(0, Math.round(threshold))}px 0px`,
        }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, [disabled, hasMore, isLoading, hasError, threshold, scrollRootRef, triggerLoad]);

    const setRefs = React.useCallback(
      (node: HTMLDivElement | null) => {
        sentinelRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    return (
      <div
        ref={setRefs}
        data-tone-infinite-scroll="true"
        role="status"
        aria-live="polite"
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "flex min-h-[48px] w-full items-center justify-center px-4 py-4 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]",
          className
        )}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2 text-[var(--tone-ink-muted)]">
            <ToneSpinner size="sm" />
            <span>{loadingLabel ?? (isZh ? "加载中…" : "Loading…")}</span>
          </span>
        ) : hasError ? (
          <button
            type="button"
            onClick={() => void triggerLoad()}
            className="tone-focus tone-touch-target tone-tap-highlight-none inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <RotateCw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>
              {errorMessage ??
                retryLabel ??
                (isZh ? "加载失败，点击重试" : "Failed · Tap to retry")}
            </span>
          </button>
        ) : !hasMore ? (
          <div className="flex w-full max-w-[260px] items-center gap-3">
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
            <span className="shrink-0">{endLabel ?? (isZh ? "已经到底了" : "No more items")}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void triggerLoad()}
            className="tone-focus tone-touch-target tone-tap-highlight-none inline-flex min-h-[36px] cursor-pointer items-center rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
          >
            {loadMoreLabel ?? (isZh ? "加载更多" : "Load more")}
          </button>
        )}
      </div>
    );
  }
);

ToneInfiniteScroll.displayName = "ToneInfiniteScroll";

export const InfiniteScroll = ToneInfiniteScroll;
