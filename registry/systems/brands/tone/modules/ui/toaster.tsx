"use client";

import { Loader2, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TonePortal, useIsomorphicLayoutEffect, useToneLocale } from "../portal";

export type ToneToastPosition =
  | "bottom-right"
  | "bottom-left"
  | "bottom-center"
  | "top-right"
  | "top-left"
  | "top-center"
  | "inline";

export interface ToneToastItem {
  id: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
  tone?: "neutral" | "info" | "success" | "warning" | "destructive";
  action?: { label: string; onClick: () => void };
  duration?: number;
  loading?: boolean;
  /** Set `false` to mute the optional Web Audio micro-acoustic cue even when globally enabled. */
  sound?: boolean;
}

export interface ToneToastPromiseMessages<T = unknown> {
  loading: string;
  success: string | ((data: T) => string);
  error: string | ((err: unknown) => string);
}

interface InternalToast extends ToneToastItem {
  mounted: boolean;
  removing: boolean;
}

interface ToastTimerEntry {
  timeoutId: number | null;
  remaining: number;
  startedAt: number;
}

function createToneToastStore() {
  let toasts: InternalToast[] = [];
  let paused = false;
  const listeners = new Set<() => void>();
  const timers = new Map<string, ToastTimerEntry>();
  const removeTimers = new Map<string, number>();

  const emit = () => {
    listeners.forEach((fn) => fn());
  };

  const clearTimer = (id: string) => {
    const entry = timers.get(id);
    if (entry?.timeoutId != null && typeof window !== "undefined") {
      window.clearTimeout(entry.timeoutId);
    }
    timers.delete(id);
  };

  const dismiss = (id?: string) => {
    if (id === undefined) {
      for (const t of toasts) clearTimer(t.id);
      if (typeof window !== "undefined") {
        removeTimers.forEach((rt) => window.clearTimeout(rt));
      }
      removeTimers.clear();
      toasts = [];
      emit();
      return;
    }
    clearTimer(id);
    toasts = toasts.map((t) => (t.id === id ? { ...t, removing: true } : t));
    emit();
    if (typeof window === "undefined") {
      toasts = toasts.filter((t) => t.id !== id);
      emit();
      return;
    }
    const prevRemove = removeTimers.get(id);
    if (prevRemove !== undefined) window.clearTimeout(prevRemove);
    const rt = window.setTimeout(() => {
      removeTimers.delete(id);
      toasts = toasts.filter((t) => t.id !== id);
      emit();
    }, 180);
    removeTimers.set(id, rt);
  };

  const scheduleDismiss = (id: string, ms: number) => {
    clearTimer(id);
    if (ms <= 0 || typeof window === "undefined") return;
    if (paused) {
      timers.set(id, { timeoutId: null, remaining: ms, startedAt: Date.now() });
      return;
    }
    const timeoutId = window.setTimeout(() => dismiss(id), ms);
    timers.set(id, { timeoutId, remaining: ms, startedAt: Date.now() });
  };

  const playToastCue = (tone?: ToneToastItem["tone"], sound?: boolean, loading?: boolean) => {
    if (sound === false || loading) return;
    if (tone === "success") triggerToneSound("confirm");
    else if (tone === "destructive") triggerToneSound("error");
    else triggerToneSound("pop");
  };

  const add = (item: Omit<ToneToastItem, "id">): string => {
    const id = `tone-t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nextList = [{ ...item, id, mounted: false, removing: false }, ...toasts];
    if (nextList.length > 6) {
      for (const evicted of nextList.slice(6)) {
        clearTimer(evicted.id);
        const rt = removeTimers.get(evicted.id);
        if (rt !== undefined && typeof window !== "undefined") {
          window.clearTimeout(rt);
        }
        removeTimers.delete(evicted.id);
      }
    }
    toasts = nextList.slice(0, 6);
    playToastCue(item.tone, item.sound, item.loading);
    emit();
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          toasts = toasts.map((t) => (t.id === id ? { ...t, mounted: true } : t));
          emit();
        });
      });
    } else {
      toasts = toasts.map((t) => (t.id === id ? { ...t, mounted: true } : t));
    }
    const dur = item.duration ?? (item.loading ? 0 : 4200);
    if (dur > 0) scheduleDismiss(id, dur);
    return id;
  };

  const update = (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => {
    let found = false;
    let updatedItem: InternalToast | null = null;
    toasts = toasts.map((t) => {
      if (t.id !== id) return t;
      found = true;
      updatedItem = { ...t, ...patch, removing: false };
      return updatedItem;
    });
    if (!found) return;
    if (patch.loading === false && updatedItem) {
      const nextToast = updatedItem as InternalToast;
      playToastCue(nextToast.tone, nextToast.sound, false);
    }
    emit();
    if (patch.duration !== undefined) {
      scheduleDismiss(id, patch.duration);
    } else if (patch.loading === false) {
      scheduleDismiss(id, 4200);
    }
  };

  const pauseAll = () => {
    if (paused || typeof window === "undefined") return;
    paused = true;
    const now = Date.now();
    timers.forEach((entry) => {
      if (entry.timeoutId !== null) {
        window.clearTimeout(entry.timeoutId);
        entry.timeoutId = null;
        entry.remaining = Math.max(0, entry.remaining - (now - entry.startedAt));
      }
    });
  };

  const resumeAll = () => {
    if (!paused || typeof window === "undefined") return;
    paused = false;
    const now = Date.now();
    timers.forEach((entry, id) => {
      if (entry.timeoutId === null && entry.remaining > 0) {
        const nextDelay = Math.max(600, entry.remaining);
        entry.startedAt = now;
        entry.remaining = nextDelay;
        entry.timeoutId = window.setTimeout(() => dismiss(id), nextDelay);
      }
    });
  };

  const cleanup = () => {
    if (typeof window !== "undefined") {
      timers.forEach((e) => {
        if (e.timeoutId !== null) window.clearTimeout(e.timeoutId);
      });
      removeTimers.forEach((rt) => window.clearTimeout(rt));
    }
    timers.clear();
    removeTimers.clear();
  };

  return {
    subscribe: (listener: () => void) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => toasts,
    add,
    update,
    dismiss,
    pauseAll,
    resumeAll,
    cleanup,
  };
}

const globalToastStore = createToneToastStore();

const EMPTY_TOASTS: InternalToast[] = [];

type ToneToastCallable = ((item: Omit<ToneToastItem, "id"> | string) => string) & {
  success: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  error: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  info: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  warning: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) => string;
  loading: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "loading">) => string;
  update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => void;
  dismiss: (id?: string) => void;
  promise: <T>(
    promiseOrFactory: Promise<T> | (() => Promise<T>),
    messages: ToneToastPromiseMessages<T>
  ) => Promise<T>;
};

/**
 * Imperative toast API backed by module-level external store (`useSyncExternalStore`).
 * Works both inside and outside React components alongside `<ToneToaster />`.
 */
export const toneToast: ToneToastCallable = Object.assign(
  (item: Omit<ToneToastItem, "id"> | string) =>
    globalToastStore.add(typeof item === "string" ? { title: item } : item),
  {
    success: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "success" }),
    error: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "destructive" }),
    info: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "info" }),
    warning: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "tone">) =>
      globalToastStore.add({ ...opts, title, tone: "warning" }),
    loading: (title: string, opts?: Omit<ToneToastItem, "id" | "title" | "loading">) =>
      globalToastStore.add({ duration: 0, ...opts, title, loading: true }),
    update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) =>
      globalToastStore.update(id, patch),
    dismiss: (id?: string) => globalToastStore.dismiss(id),
    promise: <T,>(
      promiseOrFactory: Promise<T> | (() => Promise<T>),
      messages: ToneToastPromiseMessages<T>
    ): Promise<T> => {
      const id = globalToastStore.add({
        title: messages.loading,
        tone: "info",
        loading: true,
        duration: 0,
      });
      const p = typeof promiseOrFactory === "function" ? promiseOrFactory() : promiseOrFactory;
      p.then(
        (data) => {
          const title =
            typeof messages.success === "function" ? messages.success(data) : messages.success;
          globalToastStore.update(id, {
            title,
            tone: "success",
            loading: false,
            duration: 4200,
          });
        },
        (err) => {
          const title =
            typeof messages.error === "function" ? messages.error(err) : messages.error;
          globalToastStore.update(id, {
            title,
            tone: "destructive",
            loading: false,
            duration: 5000,
          });
        }
      );
      return p;
    },
  }
);

interface ToastContextValue {
  toasts: InternalToast[];
  toast: (item: Omit<ToneToastItem, "id">) => string;
  dismiss: (id: string) => void;
  update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function useToneToast() {
  const ctx = React.useContext(ToastContext);
  const globalToasts = React.useSyncExternalStore(
    globalToastStore.subscribe,
    globalToastStore.getSnapshot,
    () => EMPTY_TOASTS
  );
  if (ctx) return ctx;
  return {
    toasts: globalToasts,
    toast: (item: Omit<ToneToastItem, "id">) => globalToastStore.add(item),
    dismiss: (id: string) => globalToastStore.dismiss(id),
    update: (id: string, patch: Partial<Omit<ToneToastItem, "id">>) =>
      globalToastStore.update(id, patch),
  };
}

function ToneToastRow({
  item,
  index,
  offset,
  expanded,
  isTop,
  isLeft,
  locale,
  onMeasure,
  onDismiss,
}: {
  item: InternalToast;
  index: number;
  offset: number;
  expanded: boolean;
  isTop: boolean;
  isLeft: boolean;
  locale?: ToneLocale;
  onMeasure: (id: string, height: number) => void;
  onDismiss: (id: string) => void;
}) {
  const isZh = useToneLocale(locale) === "zh";
  const ref = React.useRef<HTMLDivElement | null>(null);
  const dragRef = React.useRef<{
    pointerId: number;
    startX: number;
    startTime: number;
    active: boolean;
  }>({
    pointerId: -1,
    startX: 0,
    startTime: 0,
    active: false,
  });

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (el) onMeasure(item.id, el.offsetHeight);
  }, [item.id, item.title, item.description, onMeasure]);

  const computeTopTransform = () => {
    if (item.removing) {
      return `translate3d(${isLeft ? -24 : 24}px, ${offset}px, 0) scale(0.96)`;
    }
    if (!item.mounted) {
      return "translate3d(0, -100%, 0) scale(0.96)";
    }
    if (expanded) {
      return `translate3d(0, ${offset}px, 0) scale(1)`;
    }
    return `translate3d(0, ${index * 10}px, 0) scale(${Math.max(0.85, 1 - index * 0.05)})`;
  };

  const resetDrag = () => {
    dragRef.current.active = false;
    dragRef.current.pointerId = -1;
    if (ref.current) {
      ref.current.style.transition =
        "transform 280ms var(--tone-ease-spring-snappy), opacity 200ms ease-out";
      ref.current.style.opacity = "";
      ref.current.style.transform = isTop ? computeTopTransform() : "";
    }
  };

  const toneDot = {
    neutral: "var(--tone-ink)",
    info: "var(--tone-info)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    destructive: "var(--tone-danger)",
  }[item.tone ?? "neutral"];

  const visible = index < 3;
  const hasDescription = Boolean(item.description);

  const rowStyle: React.CSSProperties = {
    "--tone-toast-index": index,
    "--tone-toast-offset": `${offset}px`,
    zIndex: 40 - index,
    ...(item.removing
      ? {
          opacity: 0,
          filter: "blur(6px)",
          transition: "opacity 180ms ease-out, filter 180ms ease-out, transform 180ms ease-out",
        }
      : {}),
    ...(isTop
      ? {
          top: 0,
          bottom: "auto",
          transformOrigin: "top center",
          transform: computeTopTransform(),
        }
      : {}),
  } as React.CSSProperties;

  const isAlert = item.tone === "destructive";

  return (
    <div
      ref={ref}
      role={isAlert ? "alert" : "status"}
      aria-live={isAlert ? "assertive" : "polite"}
      aria-atomic="true"
      data-tone-glass-skip=""
      data-mounted={item.mounted ? "true" : "false"}
      data-expanded={expanded ? "true" : "false"}
      data-visible={visible ? "true" : "false"}
      data-removing={item.removing ? "true" : "false"}
      style={rowStyle}
      onPointerDown={(e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        if ((e.target as HTMLElement).closest("button")) return;
        dragRef.current = {
          pointerId: e.pointerId,
          startX: e.clientX,
          startTime: performance.now(),
          active: true,
        };
        try {
          e.currentTarget.setPointerCapture?.(e.pointerId);
        } catch {
          // Ignore synthetic pointer events
        }
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId || !ref.current) {
          return;
        }
        const rawDx = e.clientX - dragRef.current.startX;
        const dismissDir = isLeft ? -1 : 1;
        const aligned = rawDx * dismissDir;
        const dx = aligned < 0 ? Math.max(-20, aligned * 0.22) * dismissDir : rawDx;
        const yOffset = isTop
          ? expanded
            ? offset
            : index * 10
          : expanded
            ? -offset
            : index * -10;
        const fade = aligned > 0 ? Math.max(0.25, 1 - aligned / 220) : 1;
        ref.current.style.transition = "none";
        ref.current.style.opacity = String(fade);
        ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${yOffset}px, 0)`;
      }}
      onPointerUp={(e) => {
        if (!dragRef.current.active || dragRef.current.pointerId !== e.pointerId || !ref.current) {
          return;
        }
        const dx = e.clientX - dragRef.current.startX;
        const dt = Math.max(1, performance.now() - dragRef.current.startTime);
        const dismissDir = isLeft ? -1 : 1;
        const aligned = dx * dismissDir;
        const velocity = aligned / dt;
        try {
          if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.currentTarget.releasePointerCapture?.(e.pointerId);
          }
        } catch {
          // Ignore synthetic pointer events
        }
        resetDrag();
        if (aligned > 72 || (aligned > 24 && velocity > 0.22)) {
          onDismiss(item.id);
        }
      }}
      onPointerCancel={(e) => {
        if (dragRef.current.pointerId !== e.pointerId) return;
        try {
          if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.currentTarget.releasePointerCapture?.(e.pointerId);
          }
        } catch {
          // Ignore synthetic pointer events
        }
        resetDrag();
      }}
      className="tone-toast touch-pan-y overflow-visible select-none"
    >
      <div
        data-tone-glass-skip=""
        data-tone-glass-host=""
        data-tone-glass-shadow="css"
        data-tone-glass-preset="dialog"
        data-tone-glass-surface="true"
        className="tone-glass-floating relative overflow-visible rounded-[var(--tone-radius-lg)] border px-3.5 py-2.5 text-[var(--tone-ink)]"
      >
        <div
          className={`relative z-10 flex justify-between gap-2.5 transition-opacity duration-[var(--tone-dur-micro)] ${
            hasDescription ? "items-start" : "items-center"
          } ${!expanded && index > 0 ? "opacity-0" : "opacity-100"}`}
        >
          <div className={`flex min-w-0 gap-2 ${hasDescription ? "items-start" : "items-center"}`}>
            {item.loading ? (
              <Loader2
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                aria-hidden="true"
                className={`tone-spinner shrink-0 text-[var(--tone-ink-muted)] ${hasDescription ? "mt-0.5" : ""}`}
              />
            ) : item.icon ? (
              <span
                aria-hidden="true"
                className={`flex shrink-0 items-center justify-center text-[var(--tone-ink-secondary)] ${hasDescription ? "mt-0.5" : ""}`}
              >
                {item.icon}
              </span>
            ) : (
              <span
                aria-hidden="true"
                style={{ backgroundColor: toneDot }}
                className={`h-2 w-2 shrink-0 rounded-full ${hasDescription ? "mt-1.5" : ""}`}
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="truncate text-[length:var(--tone-text-caption)] font-medium">
                {item.title}
              </div>
              {item.description && (
                <div className="mt-0.5 line-clamp-2 text-[length:var(--tone-text-xs)] leading-snug text-[var(--tone-ink-muted)]">
                  {item.description}
                </div>
              )}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            {item.action && (
              <button
                type="button"
                data-tone-glass-item=""
                onClick={() => {
                  item.action?.onClick();
                  onDismiss(item.id);
                }}
                className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                {item.action.label}
              </button>
            )}
            <button
              type="button"
              aria-label={isZh ? "关闭通知" : "Dismiss toast"}
              onClick={() => onDismiss(item.id)}
              className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] p-0.5 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const TONE_TOAST_POSITION_CLASS: Record<Exclude<ToneToastPosition, "inline">, string> = {
  "bottom-right": "right-4 bottom-[calc(5rem+var(--tone-safe-bottom))]",
  "bottom-left": "left-4 bottom-[calc(5rem+var(--tone-safe-bottom))]",
  "bottom-center": "left-1/2 -translate-x-1/2 bottom-[calc(5rem+var(--tone-safe-bottom))]",
  "top-right": "right-4 top-[calc(1rem+var(--tone-safe-top,0px))]",
  "top-left": "left-4 top-[calc(1rem+var(--tone-safe-top,0px))]",
  "top-center": "left-1/2 -translate-x-1/2 top-[calc(1rem+var(--tone-safe-top,0px))]",
};

export function ToneToaster({
  children,
  position = "bottom-right",
  locale: localeProp,
  className = "",
}: {
  children?: React.ReactNode;
  position?: ToneToastPosition;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const localStoreRef = React.useRef<ReturnType<typeof createToneToastStore> | null>(null);
  if (position === "inline" && !localStoreRef.current) {
    localStoreRef.current = createToneToastStore();
  }
  const store = position === "inline" ? localStoreRef.current! : globalToastStore;

  const toasts = React.useSyncExternalStore(
    store.subscribe,
    store.getSnapshot,
    () => EMPTY_TOASTS
  );
  const [expanded, setExpanded] = React.useState(false);
  const [heights, setHeights] = React.useState<Record<string, number>>({});
  const stackWrapRef = React.useRef<HTMLDivElement | null>(null);

  const isTop = position.startsWith("top-");
  const isLeft = position.endsWith("-left");
  React.useEffect(() => {
    if (position !== "inline") return;
    return () => {
      localStoreRef.current?.cleanup();
    };
  }, [position]);

  React.useEffect(() => {
    setHeights((prev) => {
      const activeIds = new Set(toasts.map((t) => t.id));
      let changed = false;
      const next: Record<string, number> = {};
      for (const key of Object.keys(prev)) {
        if (activeIds.has(key)) {
          next[key] = prev[key]!;
        } else {
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [toasts]);

  const dismiss = React.useCallback((id: string) => store.dismiss(id), [store]);
  const toast = React.useCallback((item: Omit<ToneToastItem, "id">) => store.add(item), [store]);
  const update = React.useCallback(
    (id: string, patch: Partial<Omit<ToneToastItem, "id">>) => store.update(id, patch),
    [store]
  );

  const handleMeasure = React.useCallback((id: string, height: number) => {
    setHeights((prev) => (prev[id] === height ? prev : { ...prev, [id]: height }));
  }, []);

  const offsets = React.useMemo(() => {
    const map: Record<string, number> = {};
    let acc = 0;
    for (const item of toasts) {
      map[item.id] = acc;
      acc += (heights[item.id] ?? 44) + 10;
    }
    return map;
  }, [toasts, heights]);

  const ctxValue = React.useMemo(
    () => ({ toasts, toast, dismiss, update }),
    [toasts, toast, dismiss, update]
  );

  const handleEnter = () => {
    setExpanded(true);
    store.pauseAll();
  };

  const handleLeave = () => {
    setExpanded(false);
    store.resumeAll();
  };

  const stackEl = (
    <div
      ref={stackWrapRef}
      data-tone-glass-skip=""
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          handleLeave();
        }
      }}
      className={
        position === "inline" ? "tone-toast-stack isolate h-16 w-full max-w-sm" : "tone-toast-stack isolate h-14 w-full"
      }
    >
      {expanded && toasts.length > 1 && position !== "inline" && (
        <div
          aria-hidden="true"
          data-tone-glass-skip=""
          className={
            isTop
              ? "tone-edge-blur-top pointer-events-none fixed inset-x-0 top-0 -z-10 h-28"
              : "tone-edge-blur-bottom pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-28"
          }
        >
          <div className="tone-edge-blur-slice" />
          <div className="tone-edge-blur-slice" />
          <div className="tone-edge-blur-slice" />
          <div className="tone-edge-blur-slice" />
        </div>
      )}
      {toasts.map((item, idx) => (
        <ToneToastRow
          key={item.id}
          item={item}
          index={idx}
          offset={offsets[item.id] ?? 0}
          expanded={expanded}
          isTop={isTop}
          isLeft={isLeft}
          locale={locale}
          onMeasure={handleMeasure}
          onDismiss={dismiss}
        />
      ))}
    </div>
  );

  // Keep live region containers permanently mounted so assistive technologies register them
  // before the first toast arrives (preventing dropped initial announcements).
  return (
    <ToastContext.Provider value={ctxValue}>
      {children}
      {position === "inline" ? (
        <div
          role="region"
          aria-label={isZh ? "通知消息" : "Notifications"}
          aria-live="polite"
          className={toneCn(toasts.length === 0 && "sr-only", className)}
        >
          {toasts.length > 0 ? stackEl : null}
        </div>
      ) : (
        <TonePortal>
          <div
            role="region"
            aria-label={isZh ? "通知消息" : "Notifications"}
            aria-live="polite"
            className={toneCn(
              "fixed z-[var(--tone-z-toast)] w-[min(340px,calc(100vw-2rem))]",
              TONE_TOAST_POSITION_CLASS[position],
              toasts.length === 0 && "pointer-events-none h-0 overflow-hidden",
              className
            )}
          >
            {toasts.length > 0 ? stackEl : null}
          </div>
        </TonePortal>
      )}
    </ToastContext.Provider>
  );
}

export const Toaster = ToneToaster;
export type ToastPosition = ToneToastPosition;
