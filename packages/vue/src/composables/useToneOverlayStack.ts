/**
 * Shared Vue 3 overlay stack, Escape/Tab focus-trap arbitration, and ref-counted
 * body scroll lock for Tone UI overlay SFCs (Dialog, Sheet, Drawer, Popover, Select, DropdownMenu).
 */

export interface VueOverlayLayer {
  close: () => void;
  getContainer?: () => HTMLElement | null;
  trapFocus?: boolean;
}

interface ToneVueDocumentHost extends Document {
  [key: symbol]: unknown;
}

const OVERLAY_STACK_KEY = Symbol.for("tone.overlay.stack");
const OVERLAY_BOUND_KEY = Symbol.for("tone.overlay.bound");
const SCROLL_LOCK_KEY = Symbol.for("tone.overlay.scrollLock");

export const FOCUSABLE_SEL =
  'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,iframe,[tabindex]:not([tabindex="-1"]),[contenteditable=""],[contenteditable="true"]';

export function getOverlayStack(doc: Document): VueOverlayLayer[] {
  const host = doc as ToneVueDocumentHost;
  let stack = host[OVERLAY_STACK_KEY] as VueOverlayLayer[] | undefined;
  if (!stack) {
    stack = [];
    host[OVERLAY_STACK_KEY] = stack;
  }
  return stack;
}

function isHiddenInSubtree(el: HTMLElement, boundary: HTMLElement): boolean {
  let cur: HTMLElement | null = el;
  const view = el.ownerDocument?.defaultView ?? (typeof window !== "undefined" ? window : null);
  while (cur) {
    if (cur.hidden || cur.getAttribute("aria-hidden") === "true" || cur.hasAttribute("inert")) {
      return true;
    }
    if (cur.style?.display === "none" || cur.style?.visibility === "hidden") {
      return true;
    }
    if (view && typeof view.getComputedStyle === "function") {
      const cs = view.getComputedStyle(cur);
      if (cs.display === "none" || cs.visibility === "hidden") {
        return true;
      }
    }
    if (cur === boundary) break;
    cur = cur.parentElement;
  }
  return false;
}

export function getFocusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SEL)).filter(
    (el) => !isHiddenInSubtree(el, container)
  );
}

export function ensureOverlayKeyListener(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  if (host[OVERLAY_BOUND_KEY]) return;
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.defaultPrevented || e.isComposing || e.keyCode === 229) return;
    const stack = getOverlayStack(doc);
    const top = stack[stack.length - 1];
    if (!top) return;
    if (e.key === "Escape") {
      e.preventDefault();
      top.close();
      return;
    }
    if (e.key === "Tab" && top.trapFocus && !e.altKey && !e.ctrlKey && !e.metaKey) {
      const container = top.getContainer?.();
      if (!container || !container.isConnected) return;
      const focusables = getFocusables(container);
      if (focusables.length === 0) {
        e.preventDefault();
        container.focus();
        return;
      }
      const active = doc.activeElement as HTMLElement | null;
      const idx = active ? focusables.indexOf(active) : -1;
      e.preventDefault();
      if (e.shiftKey) {
        (idx <= 0 ? focusables[focusables.length - 1] : focusables[idx - 1])?.focus();
      } else {
        (idx === -1 || idx >= focusables.length - 1 ? focusables[0] : focusables[idx + 1])?.focus();
      }
    }
  };
  doc.addEventListener("keydown", onKeyDown, true);
  host[OVERLAY_BOUND_KEY] = onKeyDown;
}

export function releaseOverlayKeyListenerIfEmpty(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const stack = getOverlayStack(doc);
  if (stack.length > 0) return;
  const listener = host[OVERLAY_BOUND_KEY] as ((e: KeyboardEvent) => void) | undefined;
  if (listener) {
    doc.removeEventListener("keydown", listener, true);
    delete host[OVERLAY_BOUND_KEY];
  }
}

export function registerOverlayLayer(doc: Document, layer: VueOverlayLayer): void {
  const stack = getOverlayStack(doc);
  const existing = stack.indexOf(layer);
  if (existing !== -1) stack.splice(existing, 1);
  stack.push(layer);
  ensureOverlayKeyListener(doc);
}

export function unregisterOverlayLayer(doc: Document, layer: VueOverlayLayer): void {
  const stack = getOverlayStack(doc);
  const idx = stack.indexOf(layer);
  if (idx !== -1) stack.splice(idx, 1);
  releaseOverlayKeyListenerIfEmpty(doc);
}

export function lockBodyScroll(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const state = (host[SCROLL_LOCK_KEY] as { count: number; prevOverflow: string } | undefined) ?? {
    count: 0,
    prevOverflow: "",
  };
  if (state.count === 0 && doc.body) {
    state.prevOverflow = doc.body.style.overflow;
    doc.body.style.overflow = "hidden";
  }
  state.count += 1;
  host[SCROLL_LOCK_KEY] = state;
}

export function unlockBodyScroll(doc: Document): void {
  const host = doc as ToneVueDocumentHost;
  const state = host[SCROLL_LOCK_KEY] as { count: number; prevOverflow: string } | undefined;
  if (!state || state.count <= 0) return;
  state.count -= 1;
  if (state.count === 0) {
    if (doc.body) {
      doc.body.style.overflow = state.prevOverflow;
    }
    delete host[SCROLL_LOCK_KEY];
  }
}
