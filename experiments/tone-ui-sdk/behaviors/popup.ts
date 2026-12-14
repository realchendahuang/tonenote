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

/**
 * Composed popup behavior combining `createDismissable` + `createFocusRecovery`:
 * Manages controlled/uncontrolled open state, trigger `aria-expanded`/`aria-controls`,
 * content `data-state="open"|"closed"`, placement metadata, LIFO Escape & outside-pointer
 * dismissal, and safe focus capture/restoration.
 */
export function createPopup(options: PopupOptions = {}): PopupBehavior {
  const baseId = options.id ?? createToneId("popup");
  const triggerId = `${baseId}-trigger`;
  const contentId = `${baseId}-content`;
  const haspopup = options.haspopup ?? "listbox";
  const placement: PopupPlacement = options.placement ?? "bottom-start";
  const sideOffset = options.sideOffset ?? 6;
  const restoreFocusOnClose = options.restoreFocusOnClose ?? true;
  const placementMeta = parsePlacement(placement, sideOffset);
  const doc = options.ownerDocument ?? (typeof document !== "undefined" ? document : undefined);

  let controlledOpen: boolean | undefined = options.open;
  let triggerElement: HTMLElement | null = null;
  let contentElement: HTMLElement | null = null;

  const store = createToneStore<PopupStoreState>({
    open: controlledOpen ?? options.defaultOpen ?? false,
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

  function applyOpenEffects(nextOpen: boolean, reason: PopupChangeReason): void {
    if (nextOpen) {
      const active = doc?.activeElement;
      const targetToCapture =
        active instanceof HTMLElement && active !== doc?.body ? active : triggerElement;
      focusRecovery.capture(targetToCapture);
      dismissable.activate();
    } else {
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

  // Activate dismissable immediately if initialized open.
  if (isOpen()) {
    dismissable.activate();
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
    },
    setContentElement(el) {
      contentElement = el;
    },
    getTriggerElement: () => triggerElement,
    getContentElement: () => contentElement,
    getPlacementMeta: () => placementMeta,
    getTriggerProps() {
      const currentlyOpen = isOpen();
      return {
        id: triggerId,
        "aria-expanded": currentlyOpen ? "true" : "false",
        "aria-controls": contentId,
        "aria-haspopup": haspopup,
        "data-state": currentlyOpen ? "open" : "closed",
        "data-placement": placementMeta.placement,
        onClick: () => {
          toggle("trigger");
        },
      };
    },
    getContentProps() {
      const currentlyOpen = isOpen();
      return {
        id: contentId,
        "aria-labelledby": triggerId,
        "data-state": currentlyOpen ? "open" : "closed",
        "data-placement": placementMeta.placement,
        "data-side": placementMeta.side,
        "data-align": placementMeta.align,
        hidden: !currentlyOpen,
      };
    },
    subscribe(listener) {
      return store.subscribe((next) => listener(next.open));
    },
    destroy() {
      dismissable.destroy();
      focusRecovery.destroy();
      triggerElement = null;
      contentElement = null;
      store.destroy();
    },
  };
}
