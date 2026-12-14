import { createToneStore, isElementDisabled } from "../store.ts";

export type RovingOrientation = "vertical" | "horizontal" | "both";

export interface RovingItem {
  id: string;
  disabled?: boolean;
}

export interface RovingFocusOptions {
  /** Initial list of navigable items. */
  items?: readonly RovingItem[];
  /** Initial active item ID (defaults to first enabled item). */
  initialActiveId?: string | null;
  /** Navigation axes: vertical (Up/Down), horizontal (Left/Right), or both. */
  orientation?: RovingOrientation;
  /** Wrap around at ends (default: true). */
  loop?: boolean;
  /** Focus registered DOM element when navigating via keyboard (default: true). */
  focusOnMove?: boolean;
  /** Callback fired whenever activeId changes. */
  onActiveChange?: (activeId: string | null) => void;
}

export interface RovingFocusState extends Record<string, unknown> {
  activeId: string | null;
}

export interface RovingItemProps {
  tabIndex: 0 | -1;
  "data-highlighted"?: "true";
  "data-disabled"?: "true";
  "aria-disabled"?: "true";
  onFocus: () => void;
  onKeyDown: (event: KeyboardEvent) => void;
}

export interface RovingFocusBehavior {
  getActiveId: () => string | null;
  setActiveId: (id: string | null, opts?: { focus?: boolean }) => string | null;
  setItems: (items: readonly RovingItem[]) => string | null;
  getItems: () => readonly RovingItem[];
  registerItem: (id: string, element: HTMLElement | null) => () => void;
  getItemElement: (id: string) => HTMLElement | null;
  getItemElements: () => readonly HTMLElement[];
  moveNext: (opts?: { focus?: boolean }) => string | null;
  movePrev: (opts?: { focus?: boolean }) => string | null;
  moveFirst: (opts?: { focus?: boolean }) => string | null;
  moveLast: (opts?: { focus?: boolean }) => string | null;
  handleKeyDown: (event: KeyboardEvent, opts?: { focus?: boolean }) => boolean;
  getItemProps: (id: string) => RovingItemProps;
  subscribe: (listener: (activeId: string | null) => void) => () => void;
  destroy: () => void;
}

function findFirstEnabled(items: readonly RovingItem[]): RovingItem | null {
  for (const item of items) {
    if (!item.disabled) return item;
  }
  return null;
}

function findLastEnabled(items: readonly RovingItem[]): RovingItem | null {
  for (let i = items.length - 1; i >= 0; i -= 1) {
    const item = items[i];
    if (item && !item.disabled) return item;
  }
  return null;
}

/**
 * Atomic roving-tabindex focus manager:
 * Maintains a single Tab stop (`tabindex="0"` on the active item, `"-1"` on all others)
 * and handles ArrowUp / ArrowDown / ArrowLeft / ArrowRight / Home / End navigation
 * while skipping disabled items.
 */
export function createRovingFocus(options: RovingFocusOptions = {}): RovingFocusBehavior {
  const orientation: RovingOrientation = options.orientation ?? "both";
  const loop = options.loop ?? true;
  const focusOnMove = options.focusOnMove ?? true;

  let items: readonly RovingItem[] = [...(options.items ?? [])];
  const elements = new Map<string, HTMLElement>();

  const resolveInitialActive = (): string | null => {
    if (options.initialActiveId) {
      const found = items.find((item) => item.id === options.initialActiveId && !item.disabled);
      if (found) return found.id;
    }
    return findFirstEnabled(items)?.id ?? null;
  };

  const store = createToneStore<RovingFocusState>({
    activeId: resolveInitialActive(),
  });

  function syncDomTabIndices(activeId: string | null): void {
    const tabStopId = activeId ?? findFirstEnabled(items)?.id ?? null;
    for (const [id, el] of elements.entries()) {
      const item = items.find((candidate) => candidate.id === id);
      const disabled = item?.disabled ?? isElementDisabled(el);
      const isTabStop = !disabled && id === tabStopId;
      el.tabIndex = isTabStop ? 0 : -1;
      el.setAttribute("tabindex", isTabStop ? "0" : "-1");
    }
  }

  function focusElementById(id: string | null): void {
    if (!id) return;
    const el = elements.get(id);
    if (el && el.isConnected && !isElementDisabled(el)) {
      el.focus();
    }
  }

  function commitActive(nextId: string | null, shouldFocus: boolean): string | null {
    const prev = store.get().activeId;
    if (prev !== nextId) {
      store.set({ activeId: nextId });
      options.onActiveChange?.(nextId);
    }
    syncDomTabIndices(nextId);
    if (shouldFocus && nextId) {
      focusElementById(nextId);
    }
    return nextId;
  }

  function isEnabledById(id: string | null): boolean {
    if (!id) return false;
    const found = items.find((item) => item.id === id);
    return Boolean(found && !found.disabled);
  }

  function moveByStep(delta: 1 | -1, shouldFocus: boolean): string | null {
    if (items.length === 0) return commitActive(null, false);
    const currentId = store.get().activeId;
    const currentIndex = currentId ? items.findIndex((item) => item.id === currentId) : -1;

    if (currentIndex === -1) {
      const target = delta === 1 ? findFirstEnabled(items) : findLastEnabled(items);
      return commitActive(target?.id ?? null, shouldFocus);
    }

    const total = items.length;
    for (let step = 1; step <= total; step += 1) {
      const rawIndex = currentIndex + delta * step;
      if (!loop && (rawIndex < 0 || rawIndex >= total)) {
        return store.get().activeId;
      }
      const wrappedIndex = ((rawIndex % total) + total) % total;
      const candidate = items[wrappedIndex];
      if (candidate && !candidate.disabled) {
        return commitActive(candidate.id, shouldFocus);
      }
    }

    return store.get().activeId;
  }

  function moveFirst(opts?: { focus?: boolean }): string | null {
    const target = findFirstEnabled(items);
    return commitActive(target?.id ?? null, opts?.focus ?? focusOnMove);
  }

  function moveLast(opts?: { focus?: boolean }): string | null {
    const target = findLastEnabled(items);
    return commitActive(target?.id ?? null, opts?.focus ?? focusOnMove);
  }

  function moveNext(opts?: { focus?: boolean }): string | null {
    return moveByStep(1, opts?.focus ?? focusOnMove);
  }

  function movePrev(opts?: { focus?: boolean }): string | null {
    return moveByStep(-1, opts?.focus ?? focusOnMove);
  }

  function handleKeyDown(event: KeyboardEvent, opts?: { focus?: boolean }): boolean {
    const shouldFocus = opts?.focus ?? focusOnMove;
    const allowVertical = orientation === "vertical" || orientation === "both";
    const allowHorizontal = orientation === "horizontal" || orientation === "both";

    if (event.key === "ArrowDown" && allowVertical) {
      event.preventDefault();
      moveNext({ focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowUp" && allowVertical) {
      event.preventDefault();
      movePrev({ focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowRight" && allowHorizontal) {
      event.preventDefault();
      moveNext({ focus: shouldFocus });
      return true;
    }
    if (event.key === "ArrowLeft" && allowHorizontal) {
      event.preventDefault();
      movePrev({ focus: shouldFocus });
      return true;
    }
    if (event.key === "Home") {
      event.preventDefault();
      moveFirst({ focus: shouldFocus });
      return true;
    }
    if (event.key === "End") {
      event.preventDefault();
      moveLast({ focus: shouldFocus });
      return true;
    }
    return false;
  }

  function setItems(nextItems: readonly RovingItem[]): string | null {
    const prevItems = items;
    const prevActiveId = store.get().activeId;
    const prevIndex = prevActiveId ? prevItems.findIndex((item) => item.id === prevActiveId) : -1;

    items = [...nextItems];

    if (prevActiveId && isEnabledById(prevActiveId)) {
      syncDomTabIndices(prevActiveId);
      return prevActiveId;
    }

    // Active item was removed or became disabled: pick nearest surviving enabled item.
    if (prevIndex >= 0 && items.length > 0) {
      const clamped = Math.min(prevIndex, items.length - 1);
      for (let i = clamped; i < items.length; i += 1) {
        const candidate = items[i];
        if (candidate && !candidate.disabled) {
          return commitActive(candidate.id, false);
        }
      }
      for (let i = clamped - 1; i >= 0; i -= 1) {
        const candidate = items[i];
        if (candidate && !candidate.disabled) {
          return commitActive(candidate.id, false);
        }
      }
    }

    return commitActive(findFirstEnabled(items)?.id ?? null, false);
  }

  function setActiveId(id: string | null, opts?: { focus?: boolean }): string | null {
    if (id === null) {
      return commitActive(null, false);
    }
    if (!isEnabledById(id)) {
      return store.get().activeId;
    }
    return commitActive(id, opts?.focus ?? false);
  }

  function registerItem(id: string, element: HTMLElement | null): () => void {
    if (element) {
      elements.set(id, element);
      syncDomTabIndices(store.get().activeId);
    } else {
      elements.delete(id);
    }
    return () => {
      if (elements.get(id) === element) {
        elements.delete(id);
      }
    };
  }

  function getItemProps(id: string): RovingItemProps {
    const activeId = store.get().activeId;
    const item = items.find((candidate) => candidate.id === id);
    const disabled = Boolean(item?.disabled);
    const tabStopId = activeId ?? findFirstEnabled(items)?.id ?? null;
    const isTabStop = !disabled && tabStopId === id;
    const isHighlighted = !disabled && activeId === id;

    return {
      tabIndex: isTabStop ? 0 : -1,
      "data-highlighted": isHighlighted ? "true" : undefined,
      "data-disabled": disabled ? "true" : undefined,
      "aria-disabled": disabled ? "true" : undefined,
      onFocus: () => {
        if (!disabled) {
          setActiveId(id, { focus: false });
        }
      },
      onKeyDown: (event: KeyboardEvent) => {
        handleKeyDown(event);
      },
    };
  }

  return {
    getActiveId: () => store.get().activeId,
    setActiveId,
    setItems,
    getItems: () => items,
    registerItem,
    getItemElement: (id) => elements.get(id) ?? null,
    getItemElements: () =>
      items
        .map((item) => elements.get(item.id))
        .filter((el): el is HTMLElement => Boolean(el && el.isConnected)),
    moveNext,
    movePrev,
    moveFirst,
    moveLast,
    handleKeyDown,
    getItemProps,
    subscribe(listener) {
      return store.subscribe((next) => listener(next.activeId));
    },
    destroy() {
      elements.clear();
      store.destroy();
    },
  };
}
