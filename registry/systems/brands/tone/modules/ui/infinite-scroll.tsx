"use client";

import { RotateCw } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useToneLocale } from "../runtime";
import { ToneButton } from "./button";
import { ToneSpinner } from "./spinner";

export interface ToneInfiniteScrollProps extends React.HTMLAttributes<HTMLDivElement> {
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
 * `IntersectionObserver` with in-flight deduplication, caught-error retry latching (preventing
 * unhandled rejections & observer retry loops), and quiet end-of-feed rail.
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
      style,
      ...rest
    },
    ref
  ) {
    const isZh = isToneZhLocale(useToneLocale(localeProp));
    const sentinelRef = React.useRef<HTMLDivElement | null>(null);
    const inFlightRef = React.useRef(false);
    const mountedRef = React.useRef(true);
    const [internalLoading, setInternalLoading] = React.useState(false);
    const [internalError, setInternalError] = React.useState<string | null>(null);

    React.useEffect(() => {
      mountedRef.current = true;
      return () => {
        mountedRef.current = false;
      };
    }, []);

    React.useEffect(() => {
      if (!hasMore) setInternalError(null);
    }, [hasMore]);

    React.useEffect(() => {
      if (error === false || error === null) setInternalError(null);
    }, [error]);

    const isLoading = controlledLoading ?? internalLoading;
    const effectiveError =
      error !== undefined && error !== null && error !== false ? error : internalError;
    const hasError = Boolean(effectiveError);
    const errorMessage =
      typeof effectiveError === "string" && effectiveError.trim().length > 0
        ? effectiveError
        : null;

    const triggerLoad = React.useCallback(
      async (isManualRetry = false) => {
        if (disabled || !hasMore || isLoading || inFlightRef.current) return;
        if (hasError && !isManualRetry) return;
        inFlightRef.current = true;
        if (isManualRetry) setInternalError(null);
        if (controlledLoading === undefined) setInternalLoading(true);
        try {
          await onLoadMore();
        } catch (err) {
          if (mountedRef.current) {
            const msg = err instanceof Error && err.message.trim().length > 0 ? err.message : "";
            setInternalError(msg || "__failed__");
          }
        } finally {
          inFlightRef.current = false;
          if (mountedRef.current && controlledLoading === undefined) setInternalLoading(false);
        }
      },
      [disabled, hasMore, isLoading, hasError, controlledLoading, onLoadMore]
    );

    React.useEffect(() => {
      if (disabled || !hasMore || isLoading || hasError) return;
      const el = sentinelRef.current;
      if (!el || typeof IntersectionObserver === "undefined") return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            void triggerLoad(false);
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

    const displayError =
      errorMessage && errorMessage !== "__failed__"
        ? errorMessage
        : (retryLabel ?? (isZh ? "加载失败，点击重试" : "Failed · Tap to retry"));

    return (
      <div
        ref={setRefs}
        data-slot="infinite-scroll"
        data-tone-infinite-scroll="true"
        data-state={isLoading ? "loading" : hasError ? "error" : hasMore ? "idle" : "end"}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "flex min-h-[48px] w-full items-center justify-center px-4 py-4 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
        {...rest}
      >
        {isLoading ? (
          <span
            key="loading"
            role="status"
            aria-live="polite"
            className="tone-swap-in inline-flex items-center gap-2 text-[var(--tone-ink-muted)]"
          >
            <ToneSpinner size="sm" />
            <span>{loadingLabel ?? (isZh ? "加载中…" : "Loading…")}</span>
          </span>
        ) : hasError ? (
          <div
            key="error"
            className="tone-rise-in flex flex-wrap items-center justify-center gap-2"
          >
            <span role="alert" className="sr-only">
              {displayError}
            </span>
            <ToneButton variant="secondary" size="sm" onClick={() => void triggerLoad(true)}>
              <RotateCw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{displayError}</span>
            </ToneButton>
          </div>
        ) : !hasMore ? (
          <div
            key="end"
            role="status"
            aria-live="polite"
            className="tone-rise-in flex w-full max-w-[260px] items-center gap-3"
          >
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
            <span className="shrink-0">{endLabel ?? (isZh ? "已经到底了" : "No more items")}</span>
            <span aria-hidden="true" className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
          </div>
        ) : (
          <span key="idle" className="tone-swap-in inline-flex">
            <ToneButton variant="ghost" size="sm" onClick={() => void triggerLoad(true)}>
              {loadMoreLabel ?? (isZh ? "加载更多" : "Load more")}
            </ToneButton>
          </span>
        )}
      </div>
    );
  }
);

ToneInfiniteScroll.displayName = "ToneInfiniteScroll";

export const InfiniteScroll = ToneInfiniteScroll;
