import { createToneId } from "../store.ts";
import { createControllableState } from "./controllable-state.ts";

export interface DisclosureOptions {
  /** Base ID used to link `aria-controls` and `aria-labelledby`. */
  id?: string;
  /** Controlled open state. */
  open?: boolean;
  /** Uncontrolled initial open state (default: false). */
  defaultOpen?: boolean;
  /** Dynamic getter for external controlled open state. */
  getControlledOpen?: () => boolean | undefined;
  /** Disables user toggling when true. */
  disabled?: boolean;
  /** Fired whenever open state transitions. */
  onOpenChange?: (open: boolean) => void;
}

export interface DisclosureTriggerProps {
  id: string;
  type: "button";
  disabled: boolean;
  "aria-expanded": "true" | "false";
  "aria-controls": string;
  "aria-disabled"?: "true";
  "data-state": "open" | "closed";
  "data-disabled"?: "true";
  onClick: () => void;
}

export interface DisclosureContentProps {
  id: string;
  "aria-labelledby": string;
  "data-state": "open" | "closed";
  hidden: boolean;
}

export interface DisclosureBehavior {
  readonly triggerId: string;
  readonly contentId: string;
  isOpen: () => boolean;
  isControlled: () => boolean;
  isDisabled: () => boolean;
  open: () => boolean;
  close: () => boolean;
  toggle: () => boolean;
  setOpen: (next: boolean) => boolean;
  setDisabled: (disabled: boolean) => void;
  syncControlled: (nextOpen: boolean | undefined) => void;
  getTriggerProps: () => DisclosureTriggerProps;
  getContentProps: () => DisclosureContentProps;
  subscribe: (listener: (open: boolean) => void) => () => void;
  destroy: () => void;
}

/**
 * Atomic disclosure (expand/collapse) behavior:
 * Wires controlled/uncontrolled visibility with WCAG `aria-expanded`,
 * `aria-controls`, `aria-labelledby`, and `data-state="open"|"closed"`.
 */
export function createDisclosure(options: DisclosureOptions = {}): DisclosureBehavior {
  const baseId = options.id ?? createToneId("disclosure");
  const triggerId = `${baseId}-trigger`;
  const contentId = `${baseId}-content`;
  let disabled = options.disabled ?? false;

  const openState = createControllableState<boolean>({
    value: options.open,
    defaultValue: options.defaultOpen ?? false,
    getControlledValue: options.getControlledOpen,
    onChange: (next) => {
      options.onOpenChange?.(next);
    },
  });

  function setOpen(next: boolean): boolean {
    if (disabled) return openState.get();
    return openState.set(next);
  }

  return {
    triggerId,
    contentId,
    isOpen: () => openState.get(),
    isControlled: () => openState.isControlled(),
    isDisabled: () => disabled,
    open: () => setOpen(true),
    close: () => setOpen(false),
    toggle: () => setOpen(!openState.get()),
    setOpen,
    setDisabled(nextDisabled) {
      disabled = nextDisabled;
    },
    syncControlled: (nextOpen) => openState.syncControlled(nextOpen),
    getTriggerProps() {
      const isCurrentlyOpen = openState.get();
      return {
        id: triggerId,
        type: "button",
        disabled,
        "aria-expanded": isCurrentlyOpen ? "true" : "false",
        "aria-controls": contentId,
        "aria-disabled": disabled ? "true" : undefined,
        "data-state": isCurrentlyOpen ? "open" : "closed",
        "data-disabled": disabled ? "true" : undefined,
        onClick: () => {
          if (!disabled) {
            setOpen(!openState.get());
          }
        },
      };
    },
    getContentProps() {
      const isCurrentlyOpen = openState.get();
      return {
        id: contentId,
        "aria-labelledby": triggerId,
        "data-state": isCurrentlyOpen ? "open" : "closed",
        hidden: !isCurrentlyOpen,
      };
    },
    subscribe: (listener) => openState.subscribe((next) => listener(next)),
    destroy: () => openState.destroy(),
  };
}
