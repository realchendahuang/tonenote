import { createToneId, createToneStore } from "../store.ts";
import { createDismissable, type DismissableBehavior, type DismissReason } from "./dismissable.ts";
import { createFocusRecovery, type FocusRecoveryBehavior } from "./focus-recovery.ts";

export type PopupSide = "top" | "bottom" | "left" | "right";
export type PopupAlign = "start" | "center" | "end";
export type PopupPlacement = PopupSide | `${PopupSide}-start` | `${PopupSide}-end`;

export type PopupChangeReason =
  | "trigger"
  | "escape"
  | "pointer-outside"
  | "selection"
  | "programmatic"
  | "agent";

export interface PopupPlacementMeta {
  placement: PopupPlacement;
  side: PopupSide;
  align: PopupAlign;
  sideOffset: number;
}

export interface PopupPositionResult extends PopupPlacementMeta {
  x: number;
  y: number;
  flipped: boolean;
  shifted: boolean;
  strategy: "fixed" | "absolute";
}

export interface PopupViewportSize {
  width: number;
  height: number;
}

export interface PopupOptions {
  /** Base ID used for trigger/content ARIA relationships (`aria-controls`, `aria-labelledby`). */
  id?: string;
  /** Uncontrolled initial open state (default: false). */
  defaultOpen?: boolean;
  /** Controlled open state. */
  open?: boolean;
  /** Dynamic controlled open getter. */
  getControlledOpen?: () => boolean | undefined;
  /** Fired whenever open state transitions. */
  onOpenChange?: (open: boolean, reason: PopupChangeReason) => void;
  /** Floating surface placement metadata (default: "bottom-start"). */
  placement?: PopupPlacement;
  /** Distance offset from anchor in px (default: 6). */
  sideOffset?: number;
  /** Viewport edge collision margin in px (default: 8). */
  collisionPadding?: number;
  /** Flip to opposite side when overflowing the viewport (default: true). */
  flip?: boolean;
  /** Shift along the cross axis to remain inside the viewport (default: true). */
  shift?: boolean;
  /** Positioning strategy (default: "fixed"). */
  strategy?: "fixed" | "absolute";
  /** Optional custom viewport dimensions resolver (useful for custom scroll containers & tests). */
  getViewport?: () => PopupViewportSize;
  /** ARIA `aria-haspopup` value for trigger (default: "listbox"). */
  haspopup?: "listbox" | "menu" | "dialog" | "grid" | "tree" | "true";
  /** Dismiss on Escape (default: true). */
  dismissOnEscape?: boolean;
  /** Dismiss on pointerdown outside trigger & content (default: true). */
  dismissOnPointerOutside?: boolean;
  /** Restore focus to previous activeElement / trigger on close (default: true). */
  restoreFocusOnClose?: boolean;
  /** Optional dismiss guard forwarded to `createDismissable`. */
  shouldDismiss?: (reason: DismissReason, event: Event) => boolean;
  /** Target document (defaults to global `document`). */
  ownerDocument?: Document;
}

interface PopupStoreState extends Record<string, unknown> {
  open: boolean;
  x: number;
  y: number;
  placement: PopupPlacement;
  side: PopupSide;
  align: PopupAlign;
  flipped: boolean;
  shifted: boolean;
}

export interface PopupTriggerProps {
  id: string;
  "aria-expanded": "true" | "false";
  "aria-controls": string;
  "aria-haspopup": "listbox" | "menu" | "dialog" | "grid" | "tree" | "true";
  "data-state": "open" | "closed";
  "data-placement": PopupPlacement;
  onClick: () => void;
}

export interface PopupContentProps {
  id: string;
  "aria-labelledby": string;
  "data-state": "open" | "closed";
  "data-placement": PopupPlacement;
  "data-side": PopupSide;
  "data-align": PopupAlign;
  "data-flipped"?: "true";
  "data-shifted"?: "true";
  style: Record<string, string | number | undefined>;
  hidden: boolean;
}

export interface PopupBehavior {
  readonly triggerId: string;
  readonly contentId: string;
  readonly dismissable: DismissableBehavior;
  readonly focusRecovery: FocusRecoveryBehavior;
  isOpen: () => boolean;
  isControlled: () => boolean;
  open: (reason?: PopupChangeReason) => boolean;
  close: (reason?: PopupChangeReason) => boolean;
  toggle: (reason?: PopupChangeReason) => boolean;
  syncControlled: (nextOpen: boolean | undefined) => void;
  setTriggerElement: (el: HTMLElement | null) => void;
  setContentElement: (el: HTMLElement | null) => void;
  getTriggerElement: () => HTMLElement | null;
  getContentElement: () => HTMLElement | null;
  getPlacementMeta: () => PopupPlacementMeta;
  /** Computes collision-aware flip/shift coordinates from live `getBoundingClientRect()`. */
  updatePosition: () => PopupPositionResult;
  getPosition: () => PopupPositionResult;
  getTriggerProps: () => PopupTriggerProps;
  getContentProps: () => PopupContentProps;
  subscribe: (listener: (open: boolean) => void) => () => void;
  destroy: () => void;
}

function parsePlacement(placement: PopupPlacement, sideOffset: number): PopupPlacementMeta {
  const [sidePart, alignPart] = placement.split("-") as [PopupSide, PopupAlign | undefined];
  return {
    placement,
    side: sidePart,
    align: alignPart ?? "center",
    sideOffset,
  };
}

function formatPlacement(side: PopupSide, align: PopupAlign): PopupPlacement {
  return align === "center" ? side : `${side}-${align}`;
}

function oppositeSide(side: PopupSide): PopupSide {
  switch (side) {
    case "top":
      return "bottom";
    case "bottom":
      return "top";
    case "left":
      return "right";
    case "right":
      return "left";
  }
}

function computeBaseCoords(
  triggerRect: DOMRect,
  contentRect: DOMRect,
  side: PopupSide,
  align: PopupAlign,
  sideOffset: number
): { x: number; y: number } {
  let x = 0;
  let y = 0;

  if (side === "bottom" || side === "top") {
    y =
      side === "bottom"
        ? triggerRect.bottom + sideOffset
        : triggerRect.top - contentRect.height - sideOffset;
    if (align === "start") {
      x = triggerRect.left;
    } else if (align === "end") {
      x = triggerRect.right - contentRect.width;
    } else {
      x = triggerRect.left + (triggerRect.width - contentRect.width) / 2;
    }
  } else {
    x =
      side === "right"
        ? triggerRect.right + sideOffset
        : triggerRect.left - contentRect.width - sideOffset;
    if (align === "start") {
      y = triggerRect.top;
    } else if (align === "end") {
      y = triggerRect.bottom - contentRect.height;
    } else {
      y = triggerRect.top + (triggerRect.height - contentRect.height) / 2;
    }
  }

  return { x, y };
}

/**
 * Composed popup behavior combining `createDismissable`, `createFocusRecovery`,
 * and viewport collision-aware flip/shift positioning via `getBoundingClientRect()`.
 */
export function createPopup(options: PopupOptions = {}): PopupBehavior {
  const baseId = options.id ?? createToneId("popup");
  const triggerId = `${baseId}-trigger`;
  const contentId = `${baseId}-content`;
  const haspopup = options.haspopup ?? "listbox";
  const preferredPlacement: PopupPlacement = options.placement ?? "bottom-start";
  const sideOffset = options.sideOffset ?? 6;
  const collisionPadding = options.collisionPadding ?? 8;
  const allowFlip = options.flip ?? true;
  const allowShift = options.shift ?? true;
  const strategy = options.strategy ?? "fixed";
  const restoreFocusOnClose = options.restoreFocusOnClose ?? true;
  const preferredMeta = parsePlacement(preferredPlacement, sideOffset);
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);

  let controlledOpen: boolean | undefined = options.open;
  let triggerElement: HTMLElement | null = null;
  let contentElement: HTMLElement | null = null;
  let destroyed = false;
  let positionRafId: number | null = null;
  let stopViewportTracking: (() => void) | null = null;

  const store = createToneStore<PopupStoreState>({
    open: controlledOpen ?? options.defaultOpen ?? false,
    x: 0,
    y: 0,
    placement: preferredMeta.placement,
    side: preferredMeta.side,
    align: preferredMeta.align,
    flipped: false,
    shifted: false,
  });

  const focusRecovery = createFocusRecovery({
    fallbackElement: () => triggerElement,
    ownerDocument: doc,
  });

  const dismissable = createDismissable({
    dismissOnEscape: options.dismissOnEscape ?? true,
    dismissOnPointerOutside: options.dismissOnPointerOutside ?? true,
    shouldDismiss: options.shouldDismiss,
    getBoundaryElements: () => [triggerElement, contentElement],
    ownerDocument: doc,
    onDismiss: (reason) => {
      close(reason);
    },
  });

  function readControlled(): boolean | undefined {
    const dynamic = options.getControlledOpen?.();
    return dynamic !== undefined ? dynamic : controlledOpen;
  }

  function isControlled(): boolean {
    return readControlled() !== undefined;
  }

  function isOpen(): boolean {
    const controlled = readControlled();
    return controlled !== undefined ? controlled : store.get().open;
  }

  function resolveViewport(): PopupViewportSize {
    if (options.getViewport) return options.getViewport();
    const win = doc?.defaultView ?? (typeof window !== "undefined" ? window : undefined);
    return {
      width: win?.innerWidth ?? 1024,
      height: win?.innerHeight ?? 768,
    };
  }

  function getPosition(): PopupPositionResult {
    const s = store.get();
    return {
      x: s.x,
      y: s.y,
      placement: s.placement,
      side: s.side,
      align: s.align,
      sideOffset,
      flipped: s.flipped,
      shifted: s.shifted,
      strategy,
    };
  }

  function updatePosition(): PopupPositionResult {
    if (!triggerElement || !contentElement) {
      return getPosition();
    }

    const triggerRect = triggerElement.getBoundingClientRect();
    const contentRect = contentElement.getBoundingClientRect();
    const viewport = resolveViewport();

    let side: PopupSide = preferredMeta.side;
    const align: PopupAlign = preferredMeta.align;
    let flipped = false;
    let shifted = false;

    let coords = computeBaseCoords(triggerRect, contentRect, side, align, sideOffset);

    if (allowFlip) {
      const overflowsMain =
        (side === "bottom" && coords.y + contentRect.height > viewport.height - collisionPadding) ||
        (side === "top" && coords.y < collisionPadding) ||
        (side === "right" && coords.x + contentRect.width > viewport.width - collisionPadding) ||
        (side === "left" && coords.x < collisionPadding);

      if (overflowsMain) {
        const altSide = oppositeSide(side);
        const altCoords = computeBaseCoords(triggerRect, contentRect, altSide, align, sideOffset);

        const spaceCurrent =
          side === "bottom"
            ? viewport.height - triggerRect.bottom - collisionPadding
            : side === "top"
              ? triggerRect.top - collisionPadding
              : side === "right"
                ? viewport.width - triggerRect.right - collisionPadding
                : triggerRect.left - collisionPadding;

        const spaceAlt =
          altSide === "bottom"
            ? viewport.height - triggerRect.bottom - collisionPadding
            : altSide === "top"
              ? triggerRect.top - collisionPadding
              : altSide === "right"
                ? viewport.width - triggerRect.right - collisionPadding
                : triggerRect.left - collisionPadding;

        if (spaceAlt > spaceCurrent) {
          side = altSide;
          coords = altCoords;
          flipped = true;
        }
      }
    }

    if (allowShift) {
      if (side === "top" || side === "bottom") {
        const minX = collisionPadding;
        const maxX = Math.max(minX, viewport.width - contentRect.width - collisionPadding);
        const clampedX = Math.min(Math.max(coords.x, minX), maxX);
        if (clampedX !== coords.x) {
          coords.x = clampedX;
          shifted = true;
        }
      } else {
        const minY = collisionPadding;
        const maxY = Math.max(minY, viewport.height - contentRect.height - collisionPadding);
        const clampedY = Math.min(Math.max(coords.y, minY), maxY);
        if (clampedY !== coords.y) {
          coords.y = clampedY;
          shifted = true;
        }
      }
    }

    const x = Math.round(coords.x);
    const y = Math.round(coords.y);
    const resolvedPlacement = formatPlacement(side, align);

    store.set({
      x,
      y,
      placement: resolvedPlacement,
      side,
      align,
      flipped,
      shifted,
    });

    contentElement.setAttribute("data-placement", resolvedPlacement);
    contentElement.setAttribute("data-side", side);
    contentElement.setAttribute("data-align", align);
    if (flipped) {
      contentElement.setAttribute("data-flipped", "true");
    } else {
      contentElement.removeAttribute("data-flipped");
    }
    if (shifted) {
      contentElement.setAttribute("data-shifted", "true");
    } else {
      contentElement.removeAttribute("data-shifted");
    }
    contentElement.style.position = strategy;
    contentElement.style.left = `${x}px`;
    contentElement.style.top = `${y}px`;
    contentElement.style.setProperty("--tone-popup-x", `${x}px`);
    contentElement.style.setProperty("--tone-popup-y", `${y}px`);

    return getPosition();
  }

  function cancelPendingPositionFrame(): void {
    if (positionRafId !== null) {
      const win = doc?.defaultView ?? (typeof window !== "undefined" ? window : undefined);
      if (win && typeof win.cancelAnimationFrame === "function") {
        win.cancelAnimationFrame(positionRafId);
      } else if (typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(positionRafId);
      }
      positionRafId = null;
    }
  }

  function schedulePositionUpdate(): void {
    if (destroyed || !isOpen()) return;
    const win = doc?.defaultView ?? (typeof window !== "undefined" ? window : undefined);
    const raf =
      win && typeof win.requestAnimationFrame === "function"
        ? win.requestAnimationFrame.bind(win)
        : typeof requestAnimationFrame === "function"
          ? requestAnimationFrame
          : null;
    if (!raf) {
      updatePosition();
      return;
    }
    if (positionRafId !== null) return;
    positionRafId = raf(() => {
      positionRafId = null;
      if (!destroyed && isOpen()) {
        updatePosition();
      }
    });
  }

  function onViewportChange(): void {
    if (!destroyed && isOpen()) {
      updatePosition();
    }
  }

  function startViewportTracking(): void {
    if (stopViewportTracking || !doc) return;
    const win = doc.defaultView ?? (typeof window !== "undefined" ? window : undefined);
    doc.addEventListener("scroll", onViewportChange, { capture: true, passive: true });
    win?.addEventListener("resize", onViewportChange, { passive: true });
    stopViewportTracking = () => {
      doc.removeEventListener("scroll", onViewportChange, true);
      win?.removeEventListener("resize", onViewportChange);
    };
  }

  function cleanupViewportTracking(): void {
    cancelPendingPositionFrame();
    stopViewportTracking?.();
    stopViewportTracking = null;
  }

  function applyOpenEffects(nextOpen: boolean, reason: PopupChangeReason): void {
    if (nextOpen) {
      const active = doc?.activeElement;
      const targetToCapture =
        active instanceof HTMLElement && active !== doc?.body ? active : triggerElement;
      focusRecovery.capture(targetToCapture);
      dismissable.activate();
      updatePosition();
      schedulePositionUpdate();
      startViewportTracking();
    } else {
      cleanupViewportTracking();
      dismissable.deactivate();
      if (restoreFocusOnClose) {
        const active = doc?.activeElement;
        const focusInsideContent =
          active instanceof Node && contentElement ? contentElement.contains(active) : false;
        const shouldRestore =
          reason !== "pointer-outside" || focusInsideContent || !active || active === doc?.body;
        if (shouldRestore) {
          focusRecovery.restore({ fallback: triggerElement });
        }
      }
    }
  }

  function setOpen(nextOpen: boolean, reason: PopupChangeReason): boolean {
    const current = isOpen();
    if (current === nextOpen) return current;

    if (!isControlled()) {
      store.set({ open: nextOpen });
      applyOpenEffects(nextOpen, reason);
    }
    options.onOpenChange?.(nextOpen, reason);
    return isOpen();
  }

  function open(reason: PopupChangeReason = "programmatic"): boolean {
    return setOpen(true, reason);
  }

  function close(reason: PopupChangeReason = "programmatic"): boolean {
    return setOpen(false, reason);
  }

  function toggle(reason: PopupChangeReason = "trigger"): boolean {
    return setOpen(!isOpen(), reason);
  }

  function syncControlled(nextOpen: boolean | undefined): void {
    const prev = isOpen();
    controlledOpen = nextOpen;
    if (nextOpen !== undefined) {
      store.set({ open: nextOpen });
      if (prev !== nextOpen) {
        applyOpenEffects(nextOpen, "programmatic");
      }
    }
  }

  // Activate dismissable and viewport tracking immediately if initialized open.
  if (isOpen()) {
    dismissable.activate();
    startViewportTracking();
  }

  return {
    triggerId,
    contentId,
    dismissable,
    focusRecovery,
    isOpen,
    isControlled,
    open,
    close,
    toggle,
    syncControlled,
    setTriggerElement(el) {
      triggerElement = el;
      if (el && contentElement && isOpen()) {
        updatePosition();
      }
    },
    setContentElement(el) {
      contentElement = el;
      if (el && triggerElement && isOpen()) {
        updatePosition();
      }
    },
    getTriggerElement: () => triggerElement,
    getContentElement: () => contentElement,
    getPlacementMeta() {
      const s = store.get();
      return {
        placement: s.placement,
        side: s.side,
        align: s.align,
        sideOffset,
      };
    },
    updatePosition,
    getPosition,
    getTriggerProps() {
      const currentlyOpen = isOpen();
      const s = store.get();
      return {
        id: triggerId,
        "aria-expanded": currentlyOpen ? "true" : "false",
        "aria-controls": contentId,
        "aria-haspopup": haspopup,
        "data-state": currentlyOpen ? "open" : "closed",
        "data-placement": s.placement,
        onClick: () => {
          toggle("trigger");
        },
      };
    },
    getContentProps() {
      const currentlyOpen = isOpen();
      const s = store.get();
      return {
        id: contentId,
        "aria-labelledby": triggerId,
        "data-state": currentlyOpen ? "open" : "closed",
        "data-placement": s.placement,
        "data-side": s.side,
        "data-align": s.align,
        "data-flipped": s.flipped ? "true" : undefined,
        "data-shifted": s.shifted ? "true" : undefined,
        style: {
          position: strategy,
          left: `${s.x}px`,
          top: `${s.y}px`,
          "--tone-popup-x": `${s.x}px`,
          "--tone-popup-y": `${s.y}px`,
        },
        hidden: !currentlyOpen,
      };
    },
    subscribe(listener) {
      return store.subscribe((next, prev) => {
        if (next.open !== prev.open) {
          listener(next.open);
        }
      });
    },
    destroy() {
      destroyed = true;
      cleanupViewportTracking();
      dismissable.destroy();
      focusRecovery.destroy();
      triggerElement = null;
      contentElement = null;
      store.destroy();
    },
  };
}
