import { isImeComposingEvent } from "../store.ts";

export type DismissReason = "escape" | "pointer-outside";

export interface DismissableOptions {
  /** Callback fired when this layer is dismissed by Escape or outside pointerdown. */
  onDismiss: (reason: DismissReason, event: Event) => void;
  /** Returns DOM boundary elements considered "inside" this layer. */
  getBoundaryElements?: () => readonly (HTMLElement | null | undefined)[];
  /** Dismiss on Escape when this layer is the topmost active layer (default: true). */
  dismissOnEscape?: boolean;
  /** Dismiss on pointerdown outside all boundary elements (default: true). */
  dismissOnPointerOutside?: boolean;
  /** Optional guard to suppress dismissal (e.g. while an inner input is composing). */
  shouldDismiss?: (reason: DismissReason, event: Event) => boolean;
  /** Target document (defaults to global `document`). */
  ownerDocument?: Document;
}

export interface DismissableBehavior {
  activate: () => void;
  deactivate: () => void;
  isActive: () => boolean;
  setBoundaryElements: (elements: readonly (HTMLElement | null | undefined)[]) => void;
  destroy: () => void;
}

interface InternalDismissLayer {
  doc: Document;
  onDismiss: (reason: DismissReason, event: Event) => void;
  getBoundaryElements: () => readonly (HTMLElement | null | undefined)[];
  dismissOnEscape: boolean;
  dismissOnPointerOutside: boolean;
  shouldDismiss?: (reason: DismissReason, event: Event) => boolean;
}

const stacksByDocument = new WeakMap<Document, InternalDismissLayer[]>();
const boundDocuments = new WeakSet<Document>();

function getStack(doc: Document): InternalDismissLayer[] {
  let stack = stacksByDocument.get(doc);
  if (!stack) {
    stack = [];
    stacksByDocument.set(doc, stack);
  }
  return stack;
}

function isEventInsideBoundaries(
  event: Event,
  boundaries: readonly (HTMLElement | null | undefined)[]
): boolean {
  const path = typeof event.composedPath === "function" ? event.composedPath() : [];
  const target = event.target instanceof Node ? event.target : null;

  for (const boundary of boundaries) {
    if (!boundary) continue;
    if (path.length > 0 && path.includes(boundary)) {
      return true;
    }
    if (target && (boundary === target || boundary.contains(target))) {
      return true;
    }
  }
  return false;
}

function handleDocumentKeyDown(event: KeyboardEvent): void {
  const doc = event.currentTarget as Document | null;
  if (!doc) return;
  if (event.key !== "Escape" || event.defaultPrevented || isImeComposingEvent(event)) {
    return;
  }

  const stack = getStack(doc);
  if (stack.length === 0) return;

  // Stack-ordered LIFO dismissal: only the topmost active layer responds to Escape.
  const top = stack[stack.length - 1];
  if (!top || !top.dismissOnEscape) return;
  if (top.shouldDismiss && !top.shouldDismiss("escape", event)) return;

  event.preventDefault();
  top.onDismiss("escape", event);
}

function handleDocumentPointerDown(event: Event): void {
  const doc = event.currentTarget as Document | null;
  if (!doc) return;
  const stack = getStack(doc);
  if (stack.length === 0) return;

  // Stack-ordered LIFO dismissal: inspect topmost active layer first.
  const top = stack[stack.length - 1];
  if (!top || !top.dismissOnPointerOutside) return;

  const boundaries = top.getBoundaryElements();
  if (isEventInsideBoundaries(event, boundaries)) {
    return;
  }
  if (top.shouldDismiss && !top.shouldDismiss("pointer-outside", event)) {
    return;
  }

  top.onDismiss("pointer-outside", event);
}

function attachDocumentListeners(doc: Document): void {
  if (boundDocuments.has(doc)) return;
  boundDocuments.add(doc);
  doc.addEventListener("keydown", handleDocumentKeyDown, true);
  doc.addEventListener("pointerdown", handleDocumentPointerDown, true);
}

function detachDocumentListenersIfEmpty(doc: Document): void {
  const stack = stacksByDocument.get(doc);
  if (!stack || stack.length > 0) return;
  if (!boundDocuments.has(doc)) return;
  boundDocuments.delete(doc);
  doc.removeEventListener("keydown", handleDocumentKeyDown, true);
  doc.removeEventListener("pointerdown", handleDocumentPointerDown, true);
}

/** Exposes current active dismissable layer depth (for verification and diagnostics). */
export function getDismissStackSize(ownerDocument?: Document): number {
  const doc = ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  if (!doc) return 0;
  return getStack(doc).length;
}

/**
 * Atomic dismissable-layer behavior providing LIFO stack-ordered Escape dismissal
 * and capture-phase pointerdown-outside dismissal with CJK IME safety.
 */
export function createDismissable(options: DismissableOptions): DismissableBehavior {
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);
  let manualBoundaries: readonly (HTMLElement | null | undefined)[] = [];
  let active = false;
  let destroyed = false;

  const layer: InternalDismissLayer | null = doc
    ? {
        doc,
        onDismiss: options.onDismiss,
        getBoundaryElements: () => [
          ...(options.getBoundaryElements?.() ?? []),
          ...manualBoundaries,
        ],
        dismissOnEscape: options.dismissOnEscape ?? true,
        dismissOnPointerOutside: options.dismissOnPointerOutside ?? true,
        shouldDismiss: options.shouldDismiss,
      }
    : null;

  function activate(): void {
    if (destroyed || !layer || active) return;
    active = true;
    const stack = getStack(layer.doc);
    const existingIndex = stack.indexOf(layer);
    if (existingIndex !== -1) {
      stack.splice(existingIndex, 1);
    }
    stack.push(layer);
    attachDocumentListeners(layer.doc);
  }

  function deactivate(): void {
    if (!layer || !active) return;
    active = false;
    const stack = getStack(layer.doc);
    const index = stack.indexOf(layer);
    if (index !== -1) {
      stack.splice(index, 1);
    }
    detachDocumentListenersIfEmpty(layer.doc);
  }

  return {
    activate,
    deactivate,
    isActive: () => active,
    setBoundaryElements(elements) {
      manualBoundaries = elements;
    },
    destroy() {
      deactivate();
      destroyed = true;
      manualBoundaries = [];
    },
  };
}
