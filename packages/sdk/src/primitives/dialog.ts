import type { VanillaSlotNode } from "../adapters/vanilla.ts";
import {
  createApprovalGate,
  createControllableState,
  createDismissable,
  createFocusRecovery,
  createFocusTrap,
  type ApprovalDecisionOptions,
  type ApprovalGateBehavior,
  type ApprovalRecord,
  type ApprovalRequestHandle,
  type ApprovalRequestInput,
  type ApprovalStatus,
  type DismissableBehavior,
  type FocusRecoveryBehavior,
  type FocusTrapBehavior,
} from "../behaviors/index.ts";
import { defineTonePrimitive, type SlotProps } from "../primitive.ts";

export type ToneDialogReason =
  | "trigger"
  | "escape"
  | "pointer-outside"
  | "close-button"
  | "approve"
  | "reject"
  | "approval-request"
  | "programmatic"
  | "agent";

export interface ToneDialogOptions extends Record<string, unknown> {
  label: string;
  title: string;
  description: string;
  role: "dialog" | "alertdialog";
  defaultOpen: boolean;
  open?: boolean;
  dismissOnEscape: boolean;
  dismissOnPointerOutside: boolean;
  closeOnApprove: boolean;
  closeOnReject: boolean;
  rejectPendingOnClose: boolean;
  triggerLabel: string;
  approveLabel: string;
  rejectLabel: string;
  closeLabel: string;
  onOpenChange?: (open: boolean, reason: ToneDialogReason) => void;
  onApprove?: (record: ApprovalRecord) => void;
  onReject?: (record: ApprovalRecord) => void;
}

export interface ToneDialogState extends Record<string, unknown> {
  open: boolean;
  title: string;
  description: string;
  approvalStatus: "idle" | ApprovalStatus;
  activeApproval: ApprovalRecord | null;
  pendingCount: number;
}

export interface ToneDialogApi extends Record<string, unknown> {
  readonly focusTrap: FocusTrapBehavior;
  readonly dismissable: DismissableBehavior;
  readonly focusRecovery: FocusRecoveryBehavior;
  readonly approvalGate: ApprovalGateBehavior;
  open: (reason?: ToneDialogReason) => boolean;
  close: (reason?: ToneDialogReason) => boolean;
  toggle: (reason?: ToneDialogReason) => boolean;
  syncControlledOpen: (nextOpen: boolean | undefined) => void;
  requestApproval: (input: ApprovalRequestInput) => ApprovalRequestHandle;
  approve: (opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
  reject: (opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
}

export const DIALOG_SLOT_TAGS = {
  root: "div",
  trigger: "button",
  backdrop: "div",
  content: "div",
  title: "h2",
  description: "p",
  approve: "button",
  reject: "button",
  close: "button",
} as const;

export const DIALOG_REACT_TAGS = DIALOG_SLOT_TAGS;
export const DIALOG_VUE_TAGS = DIALOG_SLOT_TAGS;

export type ToneDialogSlotName = keyof typeof DIALOG_SLOT_TAGS;

export const DIALOG_VANILLA_TREE: VanillaSlotNode<
  ToneDialogState,
  ToneDialogApi,
  ToneDialogSlotName
> = {
  slot: "root",
  tag: "div",
  children: [
    { slot: "trigger", tag: "button" },
    { slot: "backdrop", tag: "div" },
    {
      slot: "content",
      tag: "div",
      children: [
        { slot: "title", tag: "h2" },
        { slot: "description", tag: "p" },
        { slot: "approve", tag: "button" },
        { slot: "reject", tag: "button" },
        { slot: "close", tag: "button" },
      ],
    },
  ],
};

/**
 * Scenario-composed modal & AI-Native approval Dialog primitive.
 *
 * Composes:
 * - `createFocusTrap` (Tab / Shift+Tab cycling inside modal content)
 * - `createDismissable` (LIFO Escape + outside pointerdown dismissal)
 * - `createFocusRecovery` (safe `activeElement` capture & restore)
 * - `createApprovalGate` (human-in-the-loop `pending -> approved | rejected`)
 */
export const ToneDialogPrimitive = defineTonePrimitive<
  ToneDialogOptions,
  ToneDialogState,
  ToneDialogApi,
  {
    root: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    trigger: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    backdrop: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    content: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    title: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    description: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    approve: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    reject: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
    close: (ctx: {
      id: string;
      name: string;
      options: ToneDialogOptions;
      state: ToneDialogState;
      api: ToneDialogApi;
    }) => SlotProps;
  }
>({
  name: "dialog",
  options: () => ({
    label: "Dialog",
    title: "Confirm action",
    description: "",
    role: "dialog",
    defaultOpen: false,
    dismissOnEscape: true,
    dismissOnPointerOutside: true,
    closeOnApprove: true,
    closeOnReject: true,
    rejectPendingOnClose: true,
    triggerLabel: "Open dialog",
    approveLabel: "Approve",
    rejectLabel: "Reject",
    closeLabel: "Close",
  }),
  state: (options) => ({
    open: options.open ?? options.defaultOpen,
    title: options.title,
    description: options.description,
    approvalStatus: "idle",
    activeApproval: null,
    pendingCount: 0,
  }),
  api: (ctx) => {
    const initialOpts = ctx.getOptions();
    let lastReason: ToneDialogReason = "programmatic";

    const focusRecovery = createFocusRecovery({
      fallbackElement: () => ctx.getSlotElement("trigger"),
    });

    const focusTrap = createFocusTrap({
      container: () => ctx.getSlotElement("content"),
      autoFocus: true,
      containFocus: true,
    });

    const approvalGate = createApprovalGate({
      onRequest: (record) => {
        ctx.setState({
          title: record.title,
          description: record.description ?? ctx.getOptions().description,
          approvalStatus: record.status,
          activeApproval: record,
          pendingCount: approvalGate.getPending().length,
        });
      },
      onResolve: (record) => {
        const nextPending = approvalGate.getLatestPending();
        ctx.setState({
          approvalStatus: nextPending ? "pending" : record.status,
          activeApproval: nextPending ?? record,
          pendingCount: approvalGate.getPending().length,
        });
        if (record.status === "approved") {
          ctx.getOptions().onApprove?.(record);
        } else if (record.status === "rejected") {
          ctx.getOptions().onReject?.(record);
        }
      },
    });

    const dismissable = createDismissable({
      dismissOnEscape: initialOpts.dismissOnEscape,
      dismissOnPointerOutside: initialOpts.dismissOnPointerOutside,
      getBoundaryElements: () => [ctx.getSlotElement("content")],
      onDismiss: (reason) => {
        close(reason);
      },
    });

    const openState = createControllableState<boolean>({
      value: initialOpts.open,
      defaultValue: initialOpts.defaultOpen,
      onChange: (nextOpen) => {
        ctx.getOptions().onOpenChange?.(nextOpen, lastReason);
      },
    });

    function applyOpenEffects(nextOpen: boolean, reason: ToneDialogReason): void {
      if (nextOpen) {
        const active = typeof document !== "undefined" ? document.activeElement : null;
        const target =
          active instanceof HTMLElement && active !== document.body
            ? active
            : ctx.getSlotElement("trigger");
        focusRecovery.capture(target);
        dismissable.activate();
        const contentEl = ctx.getSlotElement("content");
        if (contentEl) {
          contentEl.hidden = false;
          focusTrap.setContainer(contentEl);
        }
        focusTrap.activate();
      } else {
        focusTrap.deactivate();
        dismissable.deactivate();
        if (reason !== "approve" && reason !== "reject" && ctx.getOptions().rejectPendingOnClose) {
          const pending = approvalGate.getLatestPending();
          if (pending) {
            approvalGate.reject(pending.id, {
              resolvedBy: "user",
              note: `Dismissed via ${reason}`,
            });
          }
        }
        focusRecovery.restore({ fallback: ctx.getSlotElement("trigger") });
      }
    }

    function setOpen(nextOpen: boolean, reason: ToneDialogReason): boolean {
      const current = openState.get();
      if (current === nextOpen) return current;
      lastReason = reason;
      return openState.set(nextOpen);
    }

    function open(reason: ToneDialogReason = "programmatic"): boolean {
      return setOpen(true, reason);
    }

    function close(reason: ToneDialogReason = "programmatic"): boolean {
      return setOpen(false, reason);
    }

    function toggle(reason: ToneDialogReason = "trigger"): boolean {
      return setOpen(!openState.get(), reason);
    }

    function syncControlledOpen(nextOpen: boolean | undefined): void {
      lastReason = "programmatic";
      openState.syncControlled(nextOpen);
    }

    function requestApproval(input: ApprovalRequestInput): ApprovalRequestHandle {
      const handle = approvalGate.request(input);
      open("approval-request");
      return handle;
    }

    function approve(opts?: ApprovalDecisionOptions): ApprovalRecord | null {
      const resolved = approvalGate.approveLatest(opts);
      if (resolved && ctx.getOptions().closeOnApprove && approvalGate.getPending().length === 0) {
        close("approve");
      }
      return resolved;
    }

    function reject(opts?: ApprovalDecisionOptions): ApprovalRecord | null {
      const resolved = approvalGate.rejectLatest(opts);
      if (resolved && ctx.getOptions().closeOnReject && approvalGate.getPending().length === 0) {
        close("reject");
      }
      return resolved;
    }

    if (openState.get()) {
      dismissable.activate();
      focusTrap.activate();
    }

    const unsubOpen = openState.subscribe((nextOpen) => {
      ctx.setState({ open: nextOpen });
      applyOpenEffects(nextOpen, lastReason);
    });

    ctx.onCleanup(() => {
      unsubOpen();
      focusTrap.destroy();
      dismissable.destroy();
      focusRecovery.destroy();
      approvalGate.destroy();
      openState.destroy();
    });

    return {
      focusTrap,
      dismissable,
      focusRecovery,
      approvalGate,
      open,
      close,
      toggle,
      syncControlledOpen,
      requestApproval,
      approve,
      reject,
    };
  },
  syncOptions: ({ options, prevOptions, api, setState }) => {
    if (options.open !== prevOptions.open) {
      api.syncControlledOpen(options.open);
    }
    if (options.title !== prevOptions.title && !api.approvalGate.getLatestPending()) {
      setState({ title: options.title });
    }
    if (options.description !== prevOptions.description && !api.approvalGate.getLatestPending()) {
      setState({ description: options.description });
    }
  },
  slots: {
    root: ({ state }) => ({
      className: "tone-dialog",
      "data-state": state.open ? "open" : "closed",
      "data-approval-status": state.approvalStatus,
    }),

    trigger: ({ id, state, options, api }) => ({
      id: `${id}-trigger`,
      type: "button",
      className: "tone-btn tone-pressable",
      "aria-haspopup": "dialog",
      "aria-expanded": state.open ? "true" : "false",
      "aria-controls": `${id}-content`,
      "data-state": state.open ? "open" : "closed",
      textContent: options.triggerLabel,
      onClick: () => {
        api.open("trigger");
      },
    }),

    backdrop: ({ state, options, api }) => ({
      className: "tone-dialog-backdrop",
      "data-state": state.open ? "open" : "closed",
      hidden: !state.open,
      onPointerDown: () => {
        if (options.dismissOnPointerOutside) {
          api.close("pointer-outside");
        }
      },
    }),

    content: ({ id, state, options, api }) => ({
      id: `${id}-content`,
      role: options.role,
      className: "tone-dialog-content",
      tabIndex: -1,
      "aria-modal": "true",
      "aria-labelledby": `${id}-title`,
      "aria-describedby": `${id}-description`,
      "data-state": state.open ? "open" : "closed",
      "data-approval-status": state.approvalStatus,
      "data-tone-glass": "floating",
      hidden: !state.open,
      ref: (el) => {
        api.focusTrap.setContainer(el);
      },
    }),

    title: ({ id, state }) => ({
      id: `${id}-title`,
      className: "tone-dialog-title",
      textContent: state.title,
    }),

    description: ({ id, state }) => ({
      id: `${id}-description`,
      className: "tone-dialog-description",
      textContent: state.description,
    }),

    approve: ({ state, options, api }) => ({
      type: "button",
      className: "tone-btn tone-pressable",
      "data-variant": "primary",
      "data-action": "approve",
      disabled: state.pendingCount === 0,
      textContent: options.approveLabel,
      onClick: () => {
        api.approve({ resolvedBy: "user" });
      },
    }),

    reject: ({ state, options, api }) => ({
      type: "button",
      className: "tone-btn tone-pressable",
      "data-variant": "destructive",
      "data-action": "reject",
      disabled: state.pendingCount === 0,
      textContent: options.rejectLabel,
      onClick: () => {
        api.reject({ resolvedBy: "user" });
      },
    }),

    close: ({ options, api }) => ({
      type: "button",
      className: "tone-btn tone-pressable",
      "data-variant": "ghost",
      "aria-label": options.closeLabel,
      textContent: options.closeLabel,
      onClick: () => {
        api.close("close-button");
      },
    }),
  },
  agent: ({ getOptions, getState, api }) => ({
    get label() {
      return getOptions().label;
    },
    getStatus: () => {
      const s = getState();
      return s.open ? (s.approvalStatus === "pending" ? "awaiting_approval" : "open") : "closed";
    },
    getValue: () => ({
      open: getState().open,
      approvalStatus: getState().approvalStatus,
      pendingCount: getState().pendingCount,
      activeApprovalId: getState().activeApproval?.id ?? null,
    }),
    getDisplayValue: () => getState().title,
    actions: {
      open: {
        description: "Open the dialog modal",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => ({ open: api.open("agent") }),
      },
      close: {
        description: "Close the dialog modal",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => ({ open: api.close("agent") }),
      },
      request_approval: {
        description: "Open the dialog with a human-in-the-loop approval request",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            title: { type: "string" },
            description: { type: "string" },
            action: { type: "string" },
            risk: { type: "string", enum: ["safe", "confirm", "destructive"] },
          },
          required: ["title", "action"],
        },
        execute: (args) => {
          const title = typeof args.title === "string" ? args.title : getOptions().title;
          const description = typeof args.description === "string" ? args.description : undefined;
          const action = typeof args.action === "string" ? args.action : "confirm_action";
          const risk =
            args.risk === "safe" || args.risk === "confirm" || args.risk === "destructive"
              ? args.risk
              : "confirm";
          const handle = api.requestApproval({ title, description, action, risk });
          return { approvalId: handle.record.id, status: handle.record.status };
        },
      },
      approve: {
        description: "Approve the active pending approval request in the dialog",
        risk: "confirm",
        inputSchema: {
          type: "object",
          properties: {
            note: { type: "string" },
          },
        },
        execute: (args) => {
          const note = typeof args.note === "string" ? args.note : undefined;
          const resolved = api.approve({ resolvedBy: "agent", note });
          return { approved: Boolean(resolved), record: resolved };
        },
      },
      reject: {
        description: "Reject the active pending approval request in the dialog",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            note: { type: "string" },
          },
        },
        execute: (args) => {
          const note = typeof args.note === "string" ? args.note : undefined;
          const resolved = api.reject({ resolvedBy: "agent", note });
          return { rejected: Boolean(resolved), record: resolved };
        },
      },
    },
  }),
});
