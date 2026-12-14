import { createToneId, createToneStore } from "../store.ts";

export type ToastVariant = "default" | "info" | "success" | "warning" | "destructive" | "ai";
export type ToastDismissReason = "timeout" | "manual" | "undo" | "evicted";

export interface ToastUndoAction {
  label: string;
  onUndo: () => void;
}

export interface ToastInput {
  id?: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  /** Auto-dismiss timeout in ms (`0` or `Infinity` for persistent; defaults to queue default). */
  durationMs?: number;
  /** Optional undo action button & callback. */
  undo?: ToastUndoAction;
  /** Optional callback fired when this toast dismisses. */
  onDismiss?: (reason: ToastDismissReason) => void;
}

export interface ToastItem {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly variant: ToastVariant;
  readonly durationMs: number;
  readonly undo?: ToastUndoAction;
  readonly createdAt: number;
  readonly paused: boolean;
  readonly remainingMs: number;
}

export interface ToastQueueOptions {
  /** Maximum simultaneously visible toasts (default: 3). */
  maxVisible?: number;
  /** Maximum queued overflow toasts retained behind visible ones (default: 20). */
  maxQueue?: number;
  /** Default auto-dismiss duration in ms (default: 5000). */
  defaultDurationMs?: number;
  /** Fired whenever the visible/queued toast list changes. */
  onChange?: (visible: readonly ToastItem[], queued: readonly ToastItem[]) => void;
}

interface ToastQueueState extends Record<string, unknown> {
  visible: readonly ToastItem[];
  queued: readonly ToastItem[];
  pausedAll: boolean;
}

interface InternalTimerRecord {
  timer: ReturnType<typeof setTimeout> | null;
  startedAt: number | null;
  remainingMs: number;
  autoDismiss: boolean;
  paused: boolean;
  onDismiss?: (reason: ToastDismissReason) => void;
}

export interface ToastQueueBehavior {
  add: (input: ToastInput) => ToastItem;
  update: (
    id: string,
    patch: Partial<Pick<ToastInput, "title" | "description" | "variant">>
  ) => ToastItem | null;
  dismiss: (id: string, reason?: ToastDismissReason) => boolean;
  dismissAll: () => void;
  pause: (id?: string) => void;
  resume: (id?: string) => void;
  triggerUndo: (id: string) => boolean;
  isPaused: (id?: string) => boolean;
  getRemainingMs: (id: string) => number | null;
  getVisible: () => readonly ToastItem[];
  getQueued: () => readonly ToastItem[];
  getAll: () => readonly ToastItem[];
  subscribe: (
    listener: (visible: readonly ToastItem[], queued: readonly ToastItem[]) => void
  ) => () => void;
  destroy: () => void;
}

function isAutoDismissable(durationMs: number): boolean {
  return Number.isFinite(durationMs) && durationMs > 0;
}

/**
 * Bounded toast notification queue with exact-remaining-time pause/resume timers,
 * automatic promotion of queued overflow toasts, and first-class Undo actions.
 */
export function createToastQueue(options: ToastQueueOptions = {}): ToastQueueBehavior {
  const maxVisible = Math.max(1, options.maxVisible ?? 3);
  const maxQueue = Math.max(0, options.maxQueue ?? 20);
  const defaultDurationMs = options.defaultDurationMs ?? 5000;

  const timers = new Map<string, InternalTimerRecord>();
  let destroyed = false;

  const store = createToneStore<ToastQueueState>({
    visible: [],
    queued: [],
    pausedAll: false,
  });

  function clearTimer(id: string): void {
    const rec = timers.get(id);
    if (rec && rec.timer !== null) {
      clearTimeout(rec.timer);
      rec.timer = null;
    }
  }

  function startTimer(id: string): void {
    if (destroyed) return;
    const rec = timers.get(id);
    if (!rec || rec.paused || !rec.autoDismiss) return;

    clearTimer(id);
    if (rec.remainingMs <= 0) {
      rec.remainingMs = 0;
      dismiss(id, "timeout");
      return;
    }
    rec.startedAt = Date.now();
    rec.timer = setTimeout(() => {
      rec.timer = null;
      rec.remainingMs = 0;
      dismiss(id, "timeout");
    }, rec.remainingMs);
  }

  function pauseSingleTimer(id: string): void {
    const rec = timers.get(id);
    if (!rec || rec.paused) return;
    if (rec.startedAt !== null && rec.autoDismiss) {
      const elapsed = Math.max(0, Date.now() - rec.startedAt);
      rec.remainingMs = Math.max(0, rec.remainingMs - elapsed);
    }
    rec.startedAt = null;
    rec.paused = true;
    clearTimer(id);
  }

  function resumeSingleTimer(id: string): void {
    const rec = timers.get(id);
    if (!rec || !rec.paused) return;
    rec.paused = false;
    if (rec.autoDismiss && rec.remainingMs <= 0) {
      dismiss(id, "timeout");
      return;
    }
    startTimer(id);
  }

  function syncSnapshot(
    visible: readonly ToastItem[],
    queued: readonly ToastItem[],
    pausedAll?: boolean
  ): void {
    const mappedVisible = visible.map((item) => {
      const rec = timers.get(item.id);
      if (!rec) return item;
      return {
        ...item,
        paused: rec.paused,
        remainingMs: rec.remainingMs,
      };
    });
    store.set({
      visible: mappedVisible,
      queued,
      ...(pausedAll !== undefined ? { pausedAll } : {}),
    });
    options.onChange?.(mappedVisible, queued);
  }

  function promoteFromQueue(
    visible: readonly ToastItem[],
    queued: readonly ToastItem[]
  ): { visible: ToastItem[]; queued: ToastItem[] } {
    const nextVisible = [...visible];
    const nextQueued = [...queued];
    const pausedAll = store.get().pausedAll;

    while (nextVisible.length < maxVisible && nextQueued.length > 0) {
      const promoted = nextQueued.shift()!;
      const rec = timers.get(promoted.id);
      if (rec) {
        rec.paused = pausedAll;
      }
      nextVisible.push({
        ...promoted,
        paused: pausedAll,
      });
      if (!pausedAll) {
        startTimer(promoted.id);
      }
    }

    return { visible: nextVisible, queued: nextQueued };
  }

  function add(input: ToastInput): ToastItem {
    const id = input.id ?? createToneId("toast");
    const durationMs = input.durationMs ?? defaultDurationMs;
    const pausedAll = store.get().pausedAll;

    // Clear any existing timer before replacing an active/queued toast with the same ID.
    if (timers.has(id)) {
      clearTimer(id);
    }

    const item: ToastItem = {
      id,
      title: input.title,
      description: input.description,
      variant: input.variant ?? "default",
      durationMs,
      undo: input.undo,
      createdAt: Date.now(),
      paused: pausedAll,
      remainingMs: durationMs,
    };

    timers.set(id, {
      timer: null,
      startedAt: null,
      remainingMs: durationMs,
      autoDismiss: isAutoDismissable(durationMs),
      paused: pausedAll,
      onDismiss: input.onDismiss,
    });

    const current = store.get();
    const existingVisibleIndex = current.visible.findIndex((entry) => entry.id === id);
    if (existingVisibleIndex !== -1) {
      const nextVisible = [...current.visible];
      nextVisible[existingVisibleIndex] = item;
      if (!pausedAll) {
        startTimer(id);
      }
      syncSnapshot(nextVisible, current.queued);
      return item;
    }

    const existingQueuedIndex = current.queued.findIndex((entry) => entry.id === id);
    if (existingQueuedIndex !== -1) {
      const nextQueued = [...current.queued];
      nextQueued[existingQueuedIndex] = item;
      syncSnapshot(current.visible, nextQueued);
      return item;
    }

    if (current.visible.length < maxVisible) {
      const nextVisible = [...current.visible, item];
      if (!pausedAll) {
        startTimer(id);
      }
      syncSnapshot(nextVisible, current.queued);
      return item;
    }

    const nextQueued = [...current.queued, item];
    while (nextQueued.length > maxQueue) {
      const evicted = nextQueued.shift();
      if (evicted) {
        const rec = timers.get(evicted.id);
        clearTimer(evicted.id);
        timers.delete(evicted.id);
        rec?.onDismiss?.("evicted");
      }
    }
    syncSnapshot(current.visible, nextQueued);
    return item;
  }

  function update(
    id: string,
    patch: Partial<Pick<ToastInput, "title" | "description" | "variant">>
  ): ToastItem | null {
    const current = store.get();
    let updated: ToastItem | null = null;

    const nextVisible = current.visible.map((item) => {
      if (item.id !== id) return item;
      updated = { ...item, ...patch };
      return updated;
    });
    const nextQueued = current.queued.map((item) => {
      if (item.id !== id) return item;
      updated = { ...item, ...patch };
      return updated;
    });

    if (updated) {
      syncSnapshot(nextVisible, nextQueued);
    }
    return updated;
  }

  function dismiss(id: string, reason: ToastDismissReason = "manual"): boolean {
    const current = store.get();
    const inVisible = current.visible.some((item) => item.id === id);
    const inQueued = current.queued.some((item) => item.id === id);
    if (!inVisible && !inQueued) return false;

    const rec = timers.get(id);
    clearTimer(id);
    timers.delete(id);

    const remainingVisible = current.visible.filter((item) => item.id !== id);
    const remainingQueued = current.queued.filter((item) => item.id !== id);
    const promoted = promoteFromQueue(remainingVisible, remainingQueued);
    syncSnapshot(promoted.visible, promoted.queued);
    rec?.onDismiss?.(reason);
    return true;
  }

  function dismissAll(): void {
    const all = [...store.get().visible, ...store.get().queued];
    for (const item of all) {
      const rec = timers.get(item.id);
      clearTimer(item.id);
      timers.delete(item.id);
      rec?.onDismiss?.("manual");
    }
    syncSnapshot([], []);
  }

  function pause(id?: string): void {
    const current = store.get();
    if (id !== undefined) {
      pauseSingleTimer(id);
      syncSnapshot(current.visible, current.queued);
      return;
    }
    for (const item of current.visible) {
      pauseSingleTimer(item.id);
    }
    syncSnapshot(current.visible, current.queued, true);
  }

  function resume(id?: string): void {
    if (id !== undefined) {
      resumeSingleTimer(id);
      const latest = store.get();
      syncSnapshot(latest.visible, latest.queued);
      return;
    }
    // Clear pausedAll BEFORE resuming timers so any toast that immediately times out
    // and promotes a queued toast hands the promoted item `pausedAll === false`.
    store.set({ pausedAll: false });
    const ids = store.get().visible.map((item) => item.id);
    for (const itemId of ids) {
      resumeSingleTimer(itemId);
    }
    const latest = store.get();
    syncSnapshot(latest.visible, latest.queued, false);
  }

  function triggerUndo(id: string): boolean {
    const current = store.get();
    const target =
      current.visible.find((item) => item.id === id) ??
      current.queued.find((item) => item.id === id);
    if (!target || !target.undo) return false;

    target.undo.onUndo();
    dismiss(id, "undo");
    return true;
  }

  function getRemainingMs(id: string): number | null {
    const rec = timers.get(id);
    if (!rec) return null;
    if (rec.paused || rec.startedAt === null || !rec.autoDismiss) {
      return rec.remainingMs;
    }
    return Math.max(0, rec.remainingMs - Math.max(0, Date.now() - rec.startedAt));
  }

  return {
    add,
    update,
    dismiss,
    dismissAll,
    pause,
    resume,
    triggerUndo,
    isPaused(id) {
      if (id !== undefined) {
        return timers.get(id)?.paused ?? false;
      }
      return store.get().pausedAll;
    },
    getRemainingMs,
    getVisible: () => store.get().visible,
    getQueued: () => store.get().queued,
    getAll: () => [...store.get().visible, ...store.get().queued],
    subscribe(listener) {
      return store.subscribe((next) => listener(next.visible, next.queued));
    },
    destroy() {
      destroyed = true;
      for (const id of Array.from(timers.keys())) {
        clearTimer(id);
      }
      timers.clear();
      store.destroy();
    },
  };
}
