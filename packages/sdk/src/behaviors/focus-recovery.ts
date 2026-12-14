import { isElementDisabled, isElementHidden } from "../store.ts";

export interface FocusRecoveryOptions {
  /** Fallback element used if the previously focused element is removed or disabled. */
  fallbackElement?: HTMLElement | null | (() => HTMLElement | null | undefined);
  /** Target document (defaults to global `document`). */
  ownerDocument?: Document;
}

export interface FocusRestoreOptions {
  fallback?: HTMLElement | null;
  preventScroll?: boolean;
}

export interface ActiveItemRemovalParams {
  /** Remaining item elements AFTER removal (or current items excluding removed element). */
  items: readonly HTMLElement[];
  /** Former index of the item that was removed. */
  removedIndex: number;
  /** Optional container fallback if no enabled items remain. */
  container?: HTMLElement | null;
}

export interface ObserveRemovalOptions {
  /** Selector matching focusable items inside the observed container. */
  itemSelector: string;
  /** Optional fallback element if the list becomes empty after removal. */
  getFallback?: () => HTMLElement | null | undefined;
}

export interface FocusRecoveryBehavior {
  /** Captures the currently active element (or an explicit target) before opening an overlay. */
  capture: (explicitTarget?: HTMLElement | null) => HTMLElement | null;
  /** Restores focus safely to the captured element or a connected enabled fallback. */
  restore: (options?: FocusRestoreOptions) => HTMLElement | null;
  /** Recovers focus synchronously when an active item at `removedIndex` is removed. */
  recoverFromRemoval: (params: ActiveItemRemovalParams) => HTMLElement | null;
  /** Watches a container via MutationObserver to recover focus if the active item is detached. */
  observeContainer: (container: HTMLElement, options: ObserveRemovalOptions) => () => void;
  /** Returns the currently captured previous activeElement (if any). */
  getPreviousElement: () => HTMLElement | null;
  destroy: () => void;
}

function isFocusableElement(el: HTMLElement | null | undefined): el is HTMLElement {
  if (!el || !el.isConnected) return false;
  if (isElementHidden(el)) return false;
  if (isElementDisabled(el)) return false;
  return true;
}

function focusSafely(el: HTMLElement, preventScroll = false): HTMLElement {
  if (el.tabIndex < 0 && !el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus({ preventScroll });
  return el;
}

/**
 * Atomic focus-recovery behavior:
 * 1) Records the previous `document.activeElement` on open and restores focus safely on close.
 * 2) Recovers focus to the nearest enabled sibling (or container/fallback) when an active item
 *    is removed from the DOM, preventing focus from dropping to `document.body`.
 */
export function createFocusRecovery(options: FocusRecoveryOptions = {}): FocusRecoveryBehavior {
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  let previousElement: HTMLElement | null = null;
  const cleanups = new Set<() => void>();

  function resolveFallback(override?: HTMLElement | null): HTMLElement | null {
    if (isFocusableElement(override)) return override;
    const configured =
      typeof options.fallbackElement === "function"
        ? options.fallbackElement()
        : options.fallbackElement;
    if (isFocusableElement(configured)) return configured;
    return null;
  }

  function capture(explicitTarget?: HTMLElement | null): HTMLElement | null {
    if (explicitTarget && explicitTarget.isConnected) {
      previousElement = explicitTarget;
      return previousElement;
    }
    const active = doc?.activeElement;
    if (active instanceof HTMLElement && active !== doc?.body && active !== doc?.documentElement) {
      previousElement = active;
      return previousElement;
    }
    previousElement = resolveFallback(null);
    return previousElement;
  }

  function restore(restoreOptions: FocusRestoreOptions = {}): HTMLElement | null {
    const preventScroll = restoreOptions.preventScroll ?? false;
    const candidate = previousElement;
    previousElement = null;

    if (isFocusableElement(candidate)) {
      return focusSafely(candidate, preventScroll);
    }

    const fallback = resolveFallback(restoreOptions.fallback);
    if (fallback) {
      return focusSafely(fallback, preventScroll);
    }
    return null;
  }

  function recoverFromRemoval(params: ActiveItemRemovalParams): HTMLElement | null {
    const { items, removedIndex, container } = params;
    const clampedIndex = Math.max(0, Math.min(removedIndex, items.length));

    // Prefer the item that shifted into `removedIndex` (next sibling), searching forward first.
    for (let i = clampedIndex; i < items.length; i += 1) {
      const candidate = items[i];
      if (isFocusableElement(candidate)) {
        return focusSafely(candidate);
      }
    }

    // Otherwise fall back to the nearest preceding enabled sibling.
    for (let i = Math.min(clampedIndex - 1, items.length - 1); i >= 0; i -= 1) {
      const candidate = items[i];
      if (isFocusableElement(candidate)) {
        return focusSafely(candidate);
      }
    }

    if (isFocusableElement(container)) {
      return focusSafely(container);
    }

    const fallback = resolveFallback(previousElement);
    if (fallback) {
      return focusSafely(fallback);
    }
    return null;
  }

  function observeContainer(
    container: HTMLElement,
    observeOptions: ObserveRemovalOptions
  ): () => void {
    let lastFocusedItem: HTMLElement | null = null;
    let lastFocusedIndex = -1;

    const getItems = (): HTMLElement[] =>
      Array.from(container.querySelectorAll<HTMLElement>(observeOptions.itemSelector));

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const items = getItems();
      const idx = items.indexOf(target);
      if (idx !== -1) {
        lastFocusedItem = target;
        lastFocusedIndex = idx;
      }
    };

    container.addEventListener("focusin", handleFocusIn);

    let observer: MutationObserver | null = null;
    if (typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(() => {
        if (!lastFocusedItem) return;
        const stillInside = lastFocusedItem.isConnected && container.contains(lastFocusedItem);
        if (
          stillInside &&
          !isElementDisabled(lastFocusedItem) &&
          !isElementHidden(lastFocusedItem)
        ) {
          return;
        }
        const remaining = getItems();
        const recovered = recoverFromRemoval({
          items: remaining,
          removedIndex: Math.max(0, lastFocusedIndex),
          container: observeOptions.getFallback?.() ?? container,
        });
        if (recovered) {
          const nextIdx = remaining.indexOf(recovered);
          lastFocusedItem = nextIdx !== -1 ? recovered : null;
          lastFocusedIndex = nextIdx;
        } else {
          lastFocusedItem = null;
          lastFocusedIndex = -1;
        }
      });
      observer.observe(container, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["disabled", "aria-disabled", "data-disabled", "hidden"],
      });
    }

    const cleanup = () => {
      container.removeEventListener("focusin", handleFocusIn);
      observer?.disconnect();
      cleanups.delete(cleanup);
    };
    cleanups.add(cleanup);
    return cleanup;
  }

  return {
    capture,
    restore,
    recoverFromRemoval,
    observeContainer,
    getPreviousElement: () => previousElement,
    destroy() {
      previousElement = null;
      for (const cleanup of Array.from(cleanups)) {
        cleanup();
      }
      cleanups.clear();
    },
  };
}
