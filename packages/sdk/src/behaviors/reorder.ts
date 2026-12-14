import { createToneStore, isImeComposingEvent } from "../store.ts";

export type ReorderOrientation = "vertical" | "horizontal";
export type ReorderMethod = "keyboard" | "pointer" | "programmatic";

export interface ReorderItem {
  id: string;
  label?: string;
  disabled?: boolean;
}

export interface ReorderChangeMeta<TItem extends ReorderItem> {
  item: TItem;
  fromIndex: number;
  toIndex: number;
  method: ReorderMethod;
  announcement: string;
}

export interface ReorderOptions<TItem extends ReorderItem = ReorderItem> {
  items: readonly TItem[];
  orientation?: ReorderOrientation;
  onReorder?: (items: readonly TItem[], meta: ReorderChangeMeta<TItem>) => void;
  ownerDocument?: Document;
}

export interface ReorderState<TItem extends ReorderItem = ReorderItem> extends Record<
  string,
  unknown
> {
  items: readonly TItem[];
  draggingId: string | null;
  overIndex: number | null;
  liveAnnouncement: string;
}

export interface ReorderItemProps {
  "data-index": number;
  "data-dragging"?: "true";
  "data-reorder-over"?: "true";
  "data-disabled"?: "true";
  "aria-disabled"?: "true";
  "aria-roledescription": "sortable";
  onKeyDown: (event: KeyboardEvent) => void;
  onPointerDown: (event: PointerEvent) => void;
}

export interface ReorderLiveRegionProps {
  role: "status";
  "aria-live": "polite";
  "aria-atomic": "true";
  textContent: string;
}

export interface ReorderBehavior<TItem extends ReorderItem = ReorderItem> {
  getItems: () => readonly TItem[];
  setItems: (items: readonly TItem[]) => void;
  getDraggingId: () => string | null;
  getOverIndex: () => number | null;
  getLiveAnnouncement: () => string;
  registerItem: (id: string, element: HTMLElement | null) => () => void;
  move: (fromIndex: number, toIndex: number, method?: ReorderMethod) => readonly TItem[];
  moveUp: (id: string, method?: ReorderMethod) => readonly TItem[];
  moveDown: (id: string, method?: ReorderMethod) => readonly TItem[];
  handleKeyDown: (id: string, event: KeyboardEvent) => boolean;
  startPointerDrag: (id: string, event: PointerEvent) => boolean;
  cancelDrag: () => void;
  getItemProps: (id: string) => ReorderItemProps;
  getLiveRegionProps: () => ReorderLiveRegionProps;
  subscribe: (listener: (state: ReorderState<TItem>) => void) => () => void;
  destroy: () => void;
}

/**
 * Atomic list reorder behavior supporting accessible keyboard reordering
 * (`Alt+ArrowUp`/`Alt+ArrowDown` or `Alt+ArrowLeft`/`Alt+ArrowRight`, `Alt+Home`/`Alt+End`),
 * pointer drag-and-drop with live DOM midpoint hit-testing, Escape cancellation,
 * and polite ARIA live-region announcements.
 */
export function createReorder<TItem extends ReorderItem = ReorderItem>(
  options: ReorderOptions<TItem>
): ReorderBehavior<TItem> {
  const orientation: ReorderOrientation = options.orientation ?? "vertical";
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  const elements = new Map<string, HTMLElement>();

  const store = createToneStore<ReorderState<TItem>>({
    items: [...options.items],
    draggingId: null,
    overIndex: null,
    liveAnnouncement: "",
  });

  let dragOriginIndex: number | null = null;
  let activeDragCleanup: (() => void) | null = null;

  function formatAnnouncement(item: TItem, toIndex: number, total: number): string {
    const label = item.label ?? item.id;
    return `Moved ${label} to position ${toIndex + 1} of ${total}.`;
  }

  function move(
    fromIndex: number,
    toIndex: number,
    method: ReorderMethod = "programmatic"
  ): readonly TItem[] {
    const current = store.get().items;
    if (
      fromIndex < 0 ||
      fromIndex >= current.length ||
      toIndex < 0 ||
      toIndex >= current.length ||
      fromIndex === toIndex
    ) {
      return current;
    }

    const moving = current[fromIndex];
    if (!moving || moving.disabled) {
      return current;
    }

    const next = [...current];
    next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moving);

    const announcement = formatAnnouncement(moving, toIndex, next.length);
    store.set({
      items: next,
      liveAnnouncement: announcement,
    });

    options.onReorder?.(next, {
      item: moving,
      fromIndex,
      toIndex,
      method,
      announcement,
    });

    return next;
  }

  function moveByDelta(id: string, delta: -1 | 1, method: ReorderMethod): readonly TItem[] {
    const current = store.get().items;
    const fromIndex = current.findIndex((item) => item.id === id);
    if (fromIndex === -1) return current;
    const targetIndex = fromIndex + delta;
    if (targetIndex < 0 || targetIndex >= current.length) return current;
    return move(fromIndex, targetIndex, method);
  }

  function moveUp(id: string, method: ReorderMethod = "programmatic"): readonly TItem[] {
    return moveByDelta(id, -1, method);
  }

  function moveDown(id: string, method: ReorderMethod = "programmatic"): readonly TItem[] {
    return moveByDelta(id, 1, method);
  }

  function handleKeyDown(id: string, event: KeyboardEvent): boolean {
    if (!event.altKey || event.ctrlKey || event.metaKey || isImeComposingEvent(event)) {
      return false;
    }

    const current = store.get().items;
    const index = current.findIndex((item) => item.id === id);
    if (index === -1 || current[index]?.disabled) return false;

    const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
    const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";

    if (event.key === prevKey) {
      event.preventDefault();
      move(index, Math.max(0, index - 1), "keyboard");
      return true;
    }
    if (event.key === nextKey) {
      event.preventDefault();
      move(index, Math.min(current.length - 1, index + 1), "keyboard");
      return true;
    }
    if (event.key === "Home") {
      event.preventDefault();
      move(index, 0, "keyboard");
      return true;
    }
    if (event.key === "End") {
      event.preventDefault();
      move(index, current.length - 1, "keyboard");
      return true;
    }
    return false;
  }

  function computeOverIndexFromPointer(clientX: number, clientY: number): number {
    const current = store.get().items;
    if (current.length === 0) return 0;

    let targetIndex = current.length - 1;
    for (let i = 0; i < current.length; i += 1) {
      const item = current[i]!;
      const el = elements.get(item.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const midpoint =
        orientation === "vertical" ? rect.top + rect.height / 2 : rect.left + rect.width / 2;
      const pointerPos = orientation === "vertical" ? clientY : clientX;
      if (pointerPos < midpoint) {
        targetIndex = i;
        break;
      }
    }
    return targetIndex;
  }

  function clearDragListeners(): void {
    activeDragCleanup?.();
    activeDragCleanup = null;
    dragOriginIndex = null;
  }

  function cancelDrag(): void {
    const draggingId = store.get().draggingId;
    clearDragListeners();
    if (draggingId) {
      const item = store.get().items.find((entry) => entry.id === draggingId);
      store.set({
        draggingId: null,
        overIndex: null,
        liveAnnouncement: `Cancelled reordering ${item?.label ?? draggingId}.`,
      });
    }
  }

  function startPointerDrag(id: string, event: PointerEvent): boolean {
    if (typeof event.button === "number" && event.button !== 0) {
      return false;
    }
    const current = store.get().items;
    const fromIndex = current.findIndex((item) => item.id === id);
    if (fromIndex === -1 || current[fromIndex]?.disabled) {
      return false;
    }

    clearDragListeners();
    dragOriginIndex = fromIndex;
    const label = current[fromIndex]!.label ?? id;
    store.set({
      draggingId: id,
      overIndex: fromIndex,
      liveAnnouncement: `Picked up ${label} at position ${fromIndex + 1} of ${current.length}.`,
    });

    const targetDoc = elements.get(id)?.ownerDocument ?? doc;
    if (!targetDoc) return true;

    const onPointerMove = (moveEvent: Event): void => {
      const pe = moveEvent as PointerEvent;
      const overIndex = computeOverIndexFromPointer(pe.clientX, pe.clientY);
      if (store.get().overIndex !== overIndex) {
        store.set({ overIndex });
      }
    };

    const onPointerUp = (): void => {
      const origin = dragOriginIndex;
      const targetIndex = store.get().overIndex;
      clearDragListeners();
      store.set({ draggingId: null, overIndex: null });
      if (origin !== null && targetIndex !== null && origin !== targetIndex) {
        move(origin, targetIndex, "pointer");
      }
    };

    const onKeyDown = (keyEvent: KeyboardEvent): void => {
      if (keyEvent.key === "Escape") {
        keyEvent.preventDefault();
        cancelDrag();
      }
    };

    targetDoc.addEventListener("pointermove", onPointerMove);
    targetDoc.addEventListener("pointerup", onPointerUp);
    targetDoc.addEventListener("pointercancel", cancelDrag);
    targetDoc.addEventListener("keydown", onKeyDown, true);

    activeDragCleanup = () => {
      targetDoc.removeEventListener("pointermove", onPointerMove);
      targetDoc.removeEventListener("pointerup", onPointerUp);
      targetDoc.removeEventListener("pointercancel", cancelDrag);
      targetDoc.removeEventListener("keydown", onKeyDown, true);
    };

    return true;
  }

  function registerItem(id: string, element: HTMLElement | null): () => void {
    if (element) {
      elements.set(id, element);
    } else {
      elements.delete(id);
    }
    return () => {
      if (elements.get(id) === element) {
        elements.delete(id);
      }
    };
  }

  function getItemProps(id: string): ReorderItemProps {
    const state = store.get();
    const index = state.items.findIndex((item) => item.id === id);
    const item = index !== -1 ? state.items[index] : undefined;
    const disabled = Boolean(item?.disabled);

    return {
      "data-index": index,
      "data-dragging": state.draggingId === id ? "true" : undefined,
      "data-reorder-over":
        state.overIndex === index && state.draggingId !== null ? "true" : undefined,
      "data-disabled": disabled ? "true" : undefined,
      "aria-disabled": disabled ? "true" : undefined,
      "aria-roledescription": "sortable",
      onKeyDown: (event: KeyboardEvent) => {
        handleKeyDown(id, event);
      },
      onPointerDown: (event: PointerEvent) => {
        startPointerDrag(id, event);
      },
    };
  }

  return {
    getItems: () => store.get().items,
    setItems(items) {
      store.set({ items: [...items] });
    },
    getDraggingId: () => store.get().draggingId,
    getOverIndex: () => store.get().overIndex,
    getLiveAnnouncement: () => store.get().liveAnnouncement,
    registerItem,
    move,
    moveUp,
    moveDown,
    handleKeyDown,
    startPointerDrag,
    cancelDrag,
    getItemProps,
    getLiveRegionProps: () => ({
      role: "status",
      "aria-live": "polite",
      "aria-atomic": "true",
      textContent: store.get().liveAnnouncement,
    }),
    subscribe: (listener) => store.subscribe((next) => listener(next)),
    destroy() {
      clearDragListeners();
      elements.clear();
      store.destroy();
    },
  };
}
