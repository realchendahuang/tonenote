import { getFocusableElements, isElementDisabled, isElementHidden } from "../store.ts";

export type FocusTrapInitialFocus =
  | "first"
  | "container"
  | HTMLElement
  | (() => HTMLElement | null | undefined);

export interface FocusTrapOptions {
  /** Modal container element (or getter) inside which Tab cycling is trapped. */
  container?: HTMLElement | null | (() => HTMLElement | null | undefined);
  /** Automatically move focus inside the container when activated (default: true). */
  autoFocus?: boolean;
  /** Target element focused on activation (default: "first"). */
  initialFocus?: FocusTrapInitialFocus;
  /** Redirect focus back inside the container if focus escapes via script/click (default: true). */
  containFocus?: boolean;
  /** Target document (defaults to global `document`). */
  ownerDocument?: Document;
}

export interface FocusTrapBehavior {
  activate: () => void;
  deactivate: () => void;
  isActive: () => boolean;
  setContainer: (element: HTMLElement | null) => void;
  getContainer: () => HTMLElement | null;
  getFocusableElements: () => readonly HTMLElement[];
  focusFirst: () => HTMLElement | null;
  focusLast: () => HTMLElement | null;
  handleKeyDown: (event: KeyboardEvent) => boolean;
  destroy: () => void;
}

interface InternalFocusTrapLayer {
  doc: Document;
  containFocus: boolean;
  resolveContainer: () => HTMLElement | null;
  handleKeyDown: (event: KeyboardEvent) => boolean;
  focusFirst: () => HTMLElement | null;
}

const focusTrapStacksByDocument = new WeakMap<Document, InternalFocusTrapLayer[]>();
const boundFocusTrapDocuments = new WeakSet<Document>();

function getFocusTrapStack(doc: Document): InternalFocusTrapLayer[] {
  let stack = focusTrapStacksByDocument.get(doc);
  if (!stack) {
    stack = [];
    focusTrapStacksByDocument.set(doc, stack);
  }
  return stack;
}

function handleDocumentFocusTrapKeyDown(event: KeyboardEvent): void {
  const doc = event.currentTarget as Document | null;
  if (!doc) return;
  const stack = getFocusTrapStack(doc);
  const top = stack[stack.length - 1];
  if (!top) return;
  top.handleKeyDown(event);
}

function handleDocumentFocusTrapFocusIn(event: FocusEvent): void {
  const doc = event.currentTarget as Document | null;
  if (!doc) return;
  const stack = getFocusTrapStack(doc);
  const top = stack[stack.length - 1];
  if (!top || !top.containFocus) return;
  const container = top.resolveContainer();
  if (!container || !container.isConnected) return;
  const target = event.target;
  if (target instanceof Node && container.contains(target)) {
    return;
  }
  top.focusFirst();
}

function attachFocusTrapDocumentListeners(doc: Document): void {
  if (boundFocusTrapDocuments.has(doc)) return;
  boundFocusTrapDocuments.add(doc);
  doc.addEventListener("keydown", handleDocumentFocusTrapKeyDown, true);
  doc.addEventListener("focusin", handleDocumentFocusTrapFocusIn, true);
}

function detachFocusTrapDocumentListenersIfEmpty(doc: Document): void {
  const stack = focusTrapStacksByDocument.get(doc);
  if (!stack || stack.length > 0) return;
  if (!boundFocusTrapDocuments.has(doc)) return;
  boundFocusTrapDocuments.delete(doc);
  doc.removeEventListener("keydown", handleDocumentFocusTrapKeyDown, true);
  doc.removeEventListener("focusin", handleDocumentFocusTrapFocusIn, true);
}

/** Exposes current active focus-trap layer depth (for stacked modal verification and diagnostics). */
export function getFocusTrapStackSize(ownerDocument?: Document): number {
  const doc = ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  if (!doc) return 0;
  return getFocusTrapStack(doc).length;
}

function focusElement(el: HTMLElement): HTMLElement {
  if (el.tabIndex < 0 && !el.hasAttribute("tabindex")) {
    el.setAttribute("tabindex", "-1");
  }
  el.focus();
  return el;
}

/**
 * Atomic modal focus-trap behavior:
 * Cycles `Tab` and `Shift+Tab` exclusively through visible, enabled focusable
 * descendants inside a container, falling back to the container itself when empty,
 * and guarding against focus escaping outside the active modal boundary.
 */
export function createFocusTrap(options: FocusTrapOptions = {}): FocusTrapBehavior {
  const autoFocus = options.autoFocus ?? true;
  const initialFocus = options.initialFocus ?? "first";
  const containFocus = options.containFocus ?? true;
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);

  let manualContainer: HTMLElement | null =
    typeof options.container === "function" ? null : (options.container ?? null);
  let active = false;
  let destroyed = false;
  let activeLayer: InternalFocusTrapLayer | null = null;

  function resolveContainer(): HTMLElement | null {
    if (manualContainer && manualContainer.isConnected) {
      return manualContainer;
    }
    if (typeof options.container === "function") {
      return options.container() ?? null;
    }
    return manualContainer;
  }

  function listFocusables(): HTMLElement[] {
    const container = resolveContainer();
    if (!container || !container.isConnected) return [];
    return getFocusableElements(container);
  }

  function focusFirst(): HTMLElement | null {
    const container = resolveContainer();
    if (!container) return null;
    const focusables = listFocusables();
    const target = focusables[0] ?? container;
    return focusElement(target);
  }

  function focusLast(): HTMLElement | null {
    const container = resolveContainer();
    if (!container) return null;
    const focusables = listFocusables();
    const target = focusables[focusables.length - 1] ?? container;
    return focusElement(target);
  }

  function focusInitialTarget(): void {
    const container = resolveContainer();
    if (!container) return;

    if (initialFocus === "container") {
      focusElement(container);
      return;
    }

    if (initialFocus !== "first") {
      const explicit = typeof initialFocus === "function" ? initialFocus() : initialFocus;
      if (
        explicit &&
        explicit.isConnected &&
        container.contains(explicit) &&
        !isElementDisabled(explicit) &&
        !isElementHidden(explicit, container)
      ) {
        focusElement(explicit);
        return;
      }
    }

    focusFirst();
  }

  function handleKeyDown(event: KeyboardEvent): boolean {
    if (!active || event.key !== "Tab" || event.altKey || event.ctrlKey || event.metaKey) {
      return false;
    }

    const container = resolveContainer();
    if (!container || !container.isConnected) return false;

    const focusables = listFocusables();
    if (focusables.length === 0) {
      event.preventDefault();
      focusElement(container);
      return true;
    }

    const first = focusables[0]!;
    const last = focusables[focusables.length - 1]!;
    const activeEl = (container.ownerDocument ?? doc)?.activeElement as HTMLElement | null;
    const currentIndex = activeEl ? focusables.indexOf(activeEl) : -1;

    if (event.shiftKey) {
      if (currentIndex <= 0) {
        event.preventDefault();
        focusElement(last);
        return true;
      }
      event.preventDefault();
      focusElement(focusables[currentIndex - 1]!);
      return true;
    }

    if (currentIndex === -1 || currentIndex >= focusables.length - 1) {
      event.preventDefault();
      focusElement(first);
      return true;
    }
    event.preventDefault();
    focusElement(focusables[currentIndex + 1]!);
    return true;
  }

  function activate(): void {
    if (destroyed || active) return;
    active = true;
    const targetDoc = resolveContainer()?.ownerDocument ?? doc;
    if (targetDoc) {
      const layer: InternalFocusTrapLayer = {
        doc: targetDoc,
        containFocus,
        resolveContainer,
        handleKeyDown,
        focusFirst,
      };
      activeLayer = layer;
      const stack = getFocusTrapStack(targetDoc);
      const existingIndex = stack.indexOf(layer);
      if (existingIndex !== -1) {
        stack.splice(existingIndex, 1);
      }
      stack.push(layer);
      attachFocusTrapDocumentListeners(targetDoc);
    }
    if (autoFocus) {
      focusInitialTarget();
    }
  }

  function deactivate(): void {
    if (!active) return;
    active = false;
    if (activeLayer) {
      const layer = activeLayer;
      activeLayer = null;
      const stack = getFocusTrapStack(layer.doc);
      const index = stack.indexOf(layer);
      if (index !== -1) {
        stack.splice(index, 1);
      }
      detachFocusTrapDocumentListenersIfEmpty(layer.doc);
    }
  }

  return {
    activate,
    deactivate,
    isActive: () => active,
    setContainer(element) {
      manualContainer = element;
      if (active && element && autoFocus) {
        const activeEl = (element.ownerDocument ?? doc)?.activeElement;
        if (!(activeEl instanceof Node) || !element.contains(activeEl)) {
          focusInitialTarget();
        }
      }
    },
    getContainer: resolveContainer,
    getFocusableElements: listFocusables,
    focusFirst,
    focusLast,
    handleKeyDown,
    destroy() {
      deactivate();
      destroyed = true;
      manualContainer = null;
    },
  };
}
