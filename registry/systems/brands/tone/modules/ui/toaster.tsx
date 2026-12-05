"use client";

import { Loader2, X } from "lucide-react";
import * as React from "react";
import { TONE_ICON_STROKE } from "../icons";
import { TonePortal, useIsomorphicLayoutEffect, useToneLocale } from "../portal";

export interface ToneToastItem {
  id: string;
  title: string;
  tone?: "neutral" | "info" | "success" | "warning" | "destructive";
  action?: { label: string; onClick: () => void };
  duration?: number;
  loading?: boolean;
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

  const add = (item: Omit<ToneToastItem, "id">): string => {
    const id = `tone-t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    toasts = [{ ...item, id, mounted: false, removing: false }, ...toasts].slice(0, 6);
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
    toasts = toasts.map((t) => {
      if (t.id !== id) return t;
      found = true;
      return { ...t, ...patch, removing: false };
    });
    if (!found) return;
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
  onMeasure,
  onDismiss,
}: {
  item: InternalToast;
  index: number;
  offset: number;
  expanded: boolean;
  onMeasure: (id: string, height: number) => void;
  onDismiss: (id: string) => void;
}) {
  const isZh = useToneLocale() === "zh";
  const ref = React.useRef<HTMLDivElement | null>(null);
  const dragRef = React.useRef<{ startX: number; startTime: number; active: boolean }>({
    startX: 0,
    startTime: 0,
    active: false,
  });

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (el) onMeasure(item.id, el.offsetHeight);
  }, [item.id, item.title, onMeasure]);

  const resetDrag = () => {
    dragRef.current.active = false;
    if (ref.current) {
      ref.current.style.transition = "";
      ref.current.style.transform = "";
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

  return (
    <div
      ref={ref}
      role="status"
      data-mounted={item.mounted ? "true" : "false"}
      data-expanded={expanded ? "true" : "false"}
      data-visible={visible ? "true" : "false"}
      data-removing={item.removing ? "true" : "false"}
      style={
        {
          "--tone-toast-index": index,
          "--tone-toast-offset": `${offset}px`,
          zIndex: 40 - index,
        } as React.CSSProperties
      }
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("button")) return;
        dragRef.current = { startX: e.clientX, startTime: performance.now(), active: true };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!dragRef.current.active || !ref.current) return;
        const dx = Math.max(-24, e.clientX - dragRef.current.startX);
        ref.current.style.transition = "none";
        ref.current.style.transform = `translate3d(${dx}px, ${expanded ? -offset : index * -10}px, 0)`;
      }}
      onPointerUp={(e) => {
        if (!dragRef.current.active || !ref.current) return;
        const dx = e.clientX - dragRef.current.startX;
        const dt = Math.max(1, performance.now() - dragRef.current.startTime);
        const velocity = Math.abs(dx) / dt;
        resetDrag();
        if (Math.abs(dx) > 72 || velocity > 0.11) {
          onDismiss(item.id);
        }
      }}
      onPointerCancel={resetDrag}
      className="tone-toast touch-pan-y select-none rounded-[var(--tone-radius-xl)] border px-3.5 py-2.5 text-[var(--tone-ink)]"
    >
      <div
        className={`flex items-center justify-between gap-2.5 transition-opacity duration-[var(--tone-dur-micro)] ${
          !expanded && index > 0 ? "opacity-0" : "opacity-100"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          {item.loading ? (
            <Loader2
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
              className="tone-spinner shrink-0 text-[var(--tone-ink-muted)]"
            />
          ) : (
            <span
              aria-hidden="true"
              style={{ backgroundColor: toneDot }}
              className="h-2 w-2 shrink-0 rounded-full"
            />
          )}
          <span className="truncate text-[length:var(--tone-text-caption)] font-medium">
            {item.title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {item.action && (
            <button
              type="button"
              onClick={() => {
                item.action?.onClick();
                onDismiss(item.id);
              }}
              className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] bg-[var(--tone-secondary)] px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-secondary-hover)]"
            >
              {item.action.label}
            </button>
          )}
          <button
            type="button"
            aria-label={isZh ? "关闭通知" : "Dismiss toast"}
            onClick={() => onDismiss(item.id)}
            className="tone-focus tone-touch-target cursor-pointer rounded p-0.5 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>
      </div>
    </div>
  );
}

export function ToneToaster({
  children,
  position = "bottom-right",
}: {
  children?: React.ReactNode;
  position?: "bottom-right" | "inline";
}) {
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

  React.useEffect(() => {
    if (position !== "inline") return;
    return () => {
      localStoreRef.current?.cleanup();
    };
  }, [position]);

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
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          handleLeave();
        }
      }}
      className={
        position === "inline" ? "tone-toast-stack h-16 w-full max-w-sm" : "tone-toast-stack h-14 w-full"
      }
    >
      {toasts.map((item, idx) => (
        <ToneToastRow
          key={item.id}
          item={item}
          index={idx}
          offset={offsets[item.id] ?? 0}
          expanded={expanded}
          onMeasure={handleMeasure}
          onDismiss={dismiss}
        />
      ))}
    </div>
  );

  return (
    <ToastContext.Provider value={ctxValue}>
      {children}
      {toasts.length > 0 &&
        (position === "inline" ? (
          stackEl
        ) : (
          <TonePortal>
            <div className="fixed right-4 bottom-[calc(5rem+var(--tone-safe-bottom))] z-[var(--tone-z-toast)] w-[min(340px,calc(100vw-2rem))]">
              {stackEl}
            </div>
          </TonePortal>
        ))}
    </ToastContext.Provider>
  );
}

export const Toaster = ToneToaster;
