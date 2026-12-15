import {
  getToneDensity,
  getToneMode,
  setToneDensity,
  setToneFontSize,
  setToneMode,
  setToneMotionMode,
  setToneSurfaceMode,
  type ToneColorMode,
  type ToneDensity,
  type ToneFontSize,
  type ToneSurfaceMode,
} from "@tonenote/core/dom-state";
import { formatToneNumber } from "@tonenote/core/format";
import { createToneIndicatorTracker, resolveToneMotionMode } from "@tonenote/core/motion";
import {
  isToneViewTransitionSupported,
  resolveToneNavDirection,
  startToneViewTransition,
} from "@tonenote/core/navigation";
import { isToneSoundEnabled, setToneSoundEnabled, triggerToneSound } from "@tonenote/core/sound";
import { mountToneSpec } from "./genui.ts";

export interface ToneToastOptions {
  variant?: "default" | "info" | "success" | "warning" | "destructive" | "ai";
  duration?: number;
  dismissLabel?: string;
}

export interface ToneDomHandle {
  destroy: () => void;
}

/** Displays a non-blocking Tone toast inside `.tone-toast-viewport` (zero framework runtime). */
export function toneToast(message: string, options?: ToneToastOptions): () => void {
  if (typeof document === "undefined") return () => {};
  const variant = options?.variant ?? "default";
  const duration = options?.duration ?? 3600;

  let viewport = document.querySelector<HTMLElement>(".tone-toast-viewport");
  if (!viewport) {
    viewport = document.createElement("div");
    viewport.className = "tone-toast-viewport";
    viewport.setAttribute("aria-live", "polite");
    document.body.appendChild(viewport);
  }

  const item = document.createElement("div");
  item.className = "tone-toast-item";
  item.setAttribute("role", variant === "destructive" ? "alert" : "status");
  item.setAttribute("data-variant", variant);
  item.setAttribute("data-state", "open");
  item.setAttribute("data-tone-glass", "floating");

  const textSpan = document.createElement("span");
  textSpan.textContent = message;
  item.appendChild(textSpan);

  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    item.setAttribute("data-state", "closed");
    const delay = resolveToneMotionMode() === "instant" ? 0 : 160;
    if (delay === 0) {
      item.remove();
    } else {
      window.setTimeout(() => item.remove(), delay);
    }
  };

  const dismissBtn = document.createElement("button");
  dismissBtn.type = "button";
  dismissBtn.className = "tone-overlay-close";
  dismissBtn.setAttribute("aria-label", options?.dismissLabel ?? "Close");
  const svgNs = "http://www.w3.org/2000/svg";
  const closeSvg = document.createElementNS(svgNs, "svg");
  closeSvg.setAttribute("width", "14");
  closeSvg.setAttribute("height", "14");
  closeSvg.setAttribute("viewBox", "0 0 24 24");
  closeSvg.setAttribute("fill", "none");
  closeSvg.setAttribute("stroke", "currentColor");
  closeSvg.setAttribute("stroke-width", "1.5");
  closeSvg.setAttribute("stroke-linecap", "round");
  closeSvg.setAttribute("stroke-linejoin", "round");
  closeSvg.setAttribute("aria-hidden", "true");
  const pathA = document.createElementNS(svgNs, "path");
  pathA.setAttribute("d", "M18 6 6 18");
  const pathB = document.createElementNS(svgNs, "path");
  pathB.setAttribute("d", "m6 6 12 12");
  closeSvg.appendChild(pathA);
  closeSvg.appendChild(pathB);
  dismissBtn.appendChild(closeSvg);
  dismissBtn.addEventListener("click", close);
  item.appendChild(dismissBtn);

  viewport.appendChild(item);

  if (duration > 0) {
    window.setTimeout(close, duration);
  }
  return close;
}

const boundTabs = new WeakSet<HTMLElement>();
const boundAccordions = new WeakSet<HTMLElement>();
const boundToggles = new WeakSet<HTMLElement>();
const boundCollapseTriggers = new WeakSet<HTMLElement>();
const boundDialogTriggers = new WeakSet<HTMLElement>();
const boundPopoverTriggers = new WeakSet<HTMLElement>();

interface VanillaDismissEntry {
  close: () => void;
}

const dismissStacksByDoc = new WeakMap<Document, VanillaDismissEntry[]>();
const boundDismissDocs = new WeakSet<Document>();

function getVanillaDismissStack(doc: Document): VanillaDismissEntry[] {
  let stack = dismissStacksByDoc.get(doc);
  if (!stack) {
    stack = [];
    dismissStacksByDoc.set(doc, stack);
  }
  return stack;
}

function handleVanillaEscapeKey(e: KeyboardEvent): void {
  const doc = e.currentTarget as Document | null;
  if (!doc || e.key !== "Escape" || e.defaultPrevented || e.isComposing || e.keyCode === 229) {
    return;
  }
  const stack = getVanillaDismissStack(doc);
  const top = stack[stack.length - 1];
  if (!top) return;
  e.preventDefault();
  top.close();
}

function pushVanillaDismiss(doc: Document, entry: VanillaDismissEntry): void {
  const stack = getVanillaDismissStack(doc);
  const existing = stack.indexOf(entry);
  if (existing !== -1) stack.splice(existing, 1);
  stack.push(entry);
  if (!boundDismissDocs.has(doc)) {
    boundDismissDocs.add(doc);
    doc.addEventListener("keydown", handleVanillaEscapeKey, true);
  }
}

function popVanillaDismiss(doc: Document, entry: VanillaDismissEntry): void {
  const stack = getVanillaDismissStack(doc);
  const idx = stack.indexOf(entry);
  if (idx !== -1) stack.splice(idx, 1);
  if (stack.length === 0 && boundDismissDocs.has(doc)) {
    boundDismissDocs.delete(doc);
    doc.removeEventListener("keydown", handleVanillaEscapeKey, true);
  }
}

function bindTabs(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-tabs]").forEach((tabsEl) => {
    if (boundTabs.has(tabsEl)) return;
    const list = tabsEl.querySelector<HTMLElement>('[role="tablist"], .tone-tabs-list');
    const triggers = Array.from(
      tabsEl.querySelectorAll<HTMLElement>('[role="tab"], .tone-tabs-trigger')
    );
    const panels = Array.from(
      tabsEl.querySelectorAll<HTMLElement>('[role="tabpanel"], .tone-tabs-panel')
    );
    if (triggers.length === 0) return;
    boundTabs.add(tabsEl);
    cleanups.push(() => boundTabs.delete(tabsEl));

    const activate = (targetValue: string, moveFocus = false) => {
      for (const trigger of triggers) {
        const val = trigger.getAttribute("data-value") ?? trigger.id;
        const isActive = val === targetValue;
        trigger.setAttribute("aria-selected", isActive ? "true" : "false");
        trigger.setAttribute("data-state", isActive ? "active" : "inactive");
        trigger.tabIndex = isActive ? 0 : -1;
        if (isActive && moveFocus) trigger.focus();
      }
      for (const panel of panels) {
        const val = panel.getAttribute("data-value") ?? panel.getAttribute("aria-labelledby");
        const isActive = val === targetValue;
        panel.setAttribute("data-state", isActive ? "active" : "inactive");
        panel.hidden = !isActive;
      }
    };

    const initial =
      triggers.find(
        (t) =>
          t.getAttribute("data-state") === "active" || t.getAttribute("aria-selected") === "true"
      ) ?? triggers[0]!;
    activate(initial.getAttribute("data-value") ?? initial.id);

    const tracker = list ? createToneIndicatorTracker(list) : null;
    if (tracker) cleanups.push(() => tracker.destroy());

    for (let idx = 0; idx < triggers.length; idx += 1) {
      const trigger = triggers[idx]!;
      const onClick = () => {
        activate(trigger.getAttribute("data-value") ?? trigger.id);
        tracker?.sync();
        triggerToneSound("tick");
      };
      const onKeyDown = (e: KeyboardEvent) => {
        let nextIdx = -1;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % triggers.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + triggers.length) % triggers.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = triggers.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const next = triggers[nextIdx]!;
          activate(next.getAttribute("data-value") ?? next.id, true);
          tracker?.sync();
        }
      };
      trigger.addEventListener("click", onClick);
      trigger.addEventListener("keydown", onKeyDown);
      cleanups.push(() => {
        trigger.removeEventListener("click", onClick);
        trigger.removeEventListener("keydown", onKeyDown);
      });
    }
  });
}

function setAccordionItemOpen(item: HTMLElement, open: boolean): void {
  const trigger = item.querySelector<HTMLElement>(".tone-accordion-trigger");
  const collapse = item.querySelector<HTMLElement>(".tone-collapse");
  const state = open ? "open" : "closed";
  item.setAttribute("data-state", state);
  trigger?.setAttribute("data-state", state);
  trigger?.setAttribute("aria-expanded", open ? "true" : "false");
  collapse?.setAttribute("data-state", state);
  collapse?.setAttribute("data-open", open ? "true" : "false");
}

function bindAccordions(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-accordion]").forEach((accEl) => {
    if (boundAccordions.has(accEl)) return;
    boundAccordions.add(accEl);
    cleanups.push(() => boundAccordions.delete(accEl));
    const multiple = accEl.getAttribute("data-multiple") === "true";
    const items = Array.from(accEl.querySelectorAll<HTMLElement>(".tone-accordion-item"));

    for (const item of items) {
      const trigger = item.querySelector<HTMLElement>(".tone-accordion-trigger");
      if (!trigger) continue;
      const initialOpen =
        item.getAttribute("data-state") === "open" ||
        trigger.getAttribute("aria-expanded") === "true";
      setAccordionItemOpen(item, initialOpen);

      const onClick = () => {
        const isOpen = item.getAttribute("data-state") === "open";
        if (!multiple && !isOpen) {
          for (const other of items) {
            if (other !== item) setAccordionItemOpen(other, false);
          }
        }
        setAccordionItemOpen(item, !isOpen);
        triggerToneSound("tick");
      };
      trigger.addEventListener("click", onClick);
      cleanups.push(() => trigger.removeEventListener("click", onClick));
    }
  });
}

function bindSwitchesAndCheckboxes(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-switch], [data-tone-checkbox]").forEach((el) => {
    if (boundToggles.has(el)) return;
    boundToggles.add(el);
    cleanups.push(() => boundToggles.delete(el));
    const isSwitch = el.hasAttribute("data-tone-switch");
    if (!el.getAttribute("role")) {
      el.setAttribute("role", isSwitch ? "switch" : "checkbox");
    }
    const syncState = (checked: boolean) => {
      el.setAttribute("aria-checked", checked ? "true" : "false");
      el.setAttribute("data-state", checked ? "checked" : "unchecked");
    };
    const initial =
      el.getAttribute("data-state") === "checked" || el.getAttribute("aria-checked") === "true";
    syncState(initial);

    const toggle = () => {
      if (el.hasAttribute("disabled") || el.getAttribute("data-disabled") === "true") return;
      const next = el.getAttribute("aria-checked") !== "true";
      syncState(next);
      triggerToneSound(next ? "toggle-on" : "toggle-off");
      el.dispatchEvent(
        new CustomEvent("tone:change", { bubbles: true, detail: { checked: next } })
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === " " || (isSwitch && e.key === "Enter")) {
        e.preventDefault();
        toggle();
      }
    };
    el.addEventListener("click", toggle);
    el.addEventListener("keydown", onKeyDown);
    cleanups.push(() => {
      el.removeEventListener("click", toggle);
      el.removeEventListener("keydown", onKeyDown);
    });
  });
}

function bindCollapses(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-collapse-trigger]").forEach((trigger) => {
    if (boundCollapseTriggers.has(trigger)) return;
    const targetId = trigger.getAttribute("data-tone-collapse-trigger");
    if (!targetId) return;
    const panel = root.querySelector<HTMLElement>(`#${CSS.escape(targetId)}`);
    if (!panel) return;
    boundCollapseTriggers.add(trigger);
    cleanups.push(() => boundCollapseTriggers.delete(trigger));

    const sync = (open: boolean) => {
      const state = open ? "open" : "closed";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      trigger.setAttribute("data-state", state);
      panel.setAttribute("data-open", open ? "true" : "false");
      panel.setAttribute("data-state", state);
    };
    sync(panel.getAttribute("data-open") === "true" || panel.getAttribute("data-state") === "open");

    const onClick = () => {
      const next = panel.getAttribute("data-state") !== "open";
      sync(next);
    };
    trigger.addEventListener("click", onClick);
    cleanups.push(() => trigger.removeEventListener("click", onClick));
  });
}

function bindDialogsAndPopovers(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-dialog-open]").forEach((btn) => {
    if (boundDialogTriggers.has(btn)) return;
    const dialogId = btn.getAttribute("data-tone-dialog-open");
    if (!dialogId) return;
    const dialog = root.querySelector<HTMLElement>(`#${CSS.escape(dialogId)}`);
    if (!dialog) return;
    boundDialogTriggers.add(btn);

    const doc = dialog.ownerDocument ?? document;
    const isNativeDialog =
      typeof HTMLDialogElement !== "undefined" && dialog instanceof HTMLDialogElement;

    const dismissEntry: VanillaDismissEntry = {
      close: () => closeDialog(),
    };

    const syncClosedState = () => {
      dialog.setAttribute("data-state", "closed");
      if (!isNativeDialog) {
        dialog.hidden = true;
      }
      popVanillaDismiss(doc, dismissEntry);
      if (btn.isConnected) {
        btn.focus();
      }
    };

    const openDialog = () => {
      dialog.setAttribute("data-state", "open");
      dialog.hidden = false;
      if (isNativeDialog && typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        pushVanillaDismiss(doc, dismissEntry);
      }
      triggerToneSound("pop");
    };

    const closeDialog = () => {
      if (isNativeDialog && typeof dialog.close === "function" && dialog.open) {
        dialog.close();
        // Native `close` event listener syncs data-state & focus, and fallback syncs immediately
        // for environments where native `close` is not synchronously dispatched.
        if (dialog.getAttribute("data-state") !== "closed") {
          syncClosedState();
        }
        return;
      }
      syncClosedState();
    };

    const onNativeClose = () => {
      if (dialog.getAttribute("data-state") !== "closed") {
        syncClosedState();
      }
    };

    btn.addEventListener("click", openDialog);
    if (isNativeDialog) {
      dialog.addEventListener("close", onNativeClose);
    }
    const closeBtns = Array.from(dialog.querySelectorAll<HTMLElement>("[data-tone-dialog-close]"));
    for (const closeBtn of closeBtns) {
      closeBtn.addEventListener("click", closeDialog);
    }

    cleanups.push(() => {
      boundDialogTriggers.delete(btn);
      popVanillaDismiss(doc, dismissEntry);
      btn.removeEventListener("click", openDialog);
      if (isNativeDialog) {
        dialog.removeEventListener("close", onNativeClose);
      }
      for (const closeBtn of closeBtns) {
        closeBtn.removeEventListener("click", closeDialog);
      }
    });
  });

  root.querySelectorAll<HTMLElement>("[data-tone-popover-trigger]").forEach((trigger) => {
    if (boundPopoverTriggers.has(trigger)) return;
    const popId = trigger.getAttribute("data-tone-popover-trigger");
    if (!popId) return;
    const content = root.querySelector<HTMLElement>(`#${CSS.escape(popId)}`);
    if (!content) return;
    boundPopoverTriggers.add(trigger);

    const doc = content.ownerDocument ?? document;
    const dismissEntry: VanillaDismissEntry = {
      close: () => {
        setOpen(false);
        if (trigger.isConnected) trigger.focus();
      },
    };

    const setOpen = (open: boolean) => {
      const state = open ? "open" : "closed";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      trigger.setAttribute("data-state", state);
      content.setAttribute("data-state", state);
      content.hidden = !open;
      if (open) {
        pushVanillaDismiss(doc, dismissEntry);
      } else {
        popVanillaDismiss(doc, dismissEntry);
      }
    };
    setOpen(content.getAttribute("data-state") === "open");

    const onClick = (e: Event) => {
      e.stopPropagation();
      setOpen(content.getAttribute("data-state") !== "open");
    };
    const onDocClick = (e: Event) => {
      const target = e.target as Node | null;
      if (
        content.getAttribute("data-state") === "open" &&
        target &&
        !content.contains(target) &&
        !trigger.contains(target)
      ) {
        setOpen(false);
      }
    };
    trigger.addEventListener("click", onClick);
    doc.addEventListener("click", onDocClick);
    cleanups.push(() => {
      boundPopoverTriggers.delete(trigger);
      popVanillaDismiss(doc, dismissEntry);
      trigger.removeEventListener("click", onClick);
      doc.removeEventListener("click", onDocClick);
    });
  });
}

/**
 * Progressively enhances any plain HTML / server-rendered DOM tree matching Tone DOM Contract v1.
 * Safe to call multiple times; returns a `destroy()` cleanup handle.
 */
export function initToneDom(root: ParentNode = document): ToneDomHandle {
  const cleanups: Array<() => void> = [];
  if (typeof document === "undefined") {
    return { destroy: () => {} };
  }
  bindTabs(root, cleanups);
  bindAccordions(root, cleanups);
  bindSwitchesAndCheckboxes(root, cleanups);
  bindCollapses(root, cleanups);
  bindDialogsAndPopovers(root, cleanups);

  return {
    destroy: () => {
      for (const fn of cleanups) fn();
    },
  };
}

export const ToneTheme = {
  getMode: getToneMode,
  setMode: setToneMode,
  toggleMode: (root?: HTMLElement | null): ToneColorMode => {
    const next: ToneColorMode = getToneMode(root) === "dark" ? "light" : "dark";
    setToneMode(next, root);
    return next;
  },
  getDensity: getToneDensity,
  setDensity: (density: ToneDensity, root?: HTMLElement | null) => setToneDensity(density, root),
  setMotionMode: (mode: "normal" | "instant", root?: HTMLElement | null) =>
    setToneMotionMode(mode, root),
  setSurfaceMode: (surface: ToneSurfaceMode, root?: HTMLElement | null) =>
    setToneSurfaceMode(surface, root),
  setFontSize: (size: ToneFontSize, root?: HTMLElement | null) => setToneFontSize(size, root),
};

export const ToneSound = {
  isEnabled: isToneSoundEnabled,
  setEnabled: setToneSoundEnabled,
  play: triggerToneSound,
};

export const ToneViewTransition = {
  isSupported: isToneViewTransitionSupported,
  resolveDirection: resolveToneNavDirection,
  start: startToneViewTransition,
};

export const ToneUI = {
  version: "1.0.1",
  init: initToneDom,
  mountSpec: mountToneSpec,
  toast: toneToast,
  formatNumber: formatToneNumber,
  theme: ToneTheme,
  sound: ToneSound,
  viewTransition: ToneViewTransition,
};

export * from "./genui.ts";

export {
  formatToneNumber,
  getToneDensity,
  getToneMode,
  resolveToneMotionMode,
  resolveToneNavDirection,
  setToneDensity,
  setToneFontSize,
  setToneMode,
  setToneMotionMode,
  setToneSoundEnabled,
  setToneSurfaceMode,
  startToneViewTransition,
  triggerToneSound,
};

if (typeof window !== "undefined") {
  (window as unknown as { ToneUI?: typeof ToneUI }).ToneUI = ToneUI;
}
