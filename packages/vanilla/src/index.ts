import {
  clampToneGlass,
  DEFAULT_TONE_GLASS,
  deriveToneGlassVars,
  TONE_UI_VERSION,
} from "@tonenote/core";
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
import {
  computeAspectRatioDelta,
  toneDrag,
  toneEnter,
  toneExit,
  toneFlip,
  toneMorphClip,
  tonePlay,
  tonePress,
  toneRubberBand,
  toneSpring,
  toneStagger,
  type ToneExitHandle,
} from "@tonenote/core/web";
import { mountToneSpec } from "./genui.ts";

export interface ToneToastOptions {
  variant?: "default" | "info" | "success" | "warning" | "destructive" | "ai";
  duration?: number;
  dismissLabel?: string;
}

export interface ToneDomHandle {
  destroy: () => void;
}

export interface ToneAutoInitOptions {
  /** Root node to bind initially (defaults to `document`). */
  root?: ParentNode;
  /** Re-bind newly swapped DOM fragments on HTMX, Hotwire Turbo, Astro, Phoenix LiveView, and Livewire events (default `true`). */
  observeSwaps?: boolean;
  /** Additional custom DOM swap event names to observe on `document`. */
  swapEvents?: readonly string[];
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
  item.setAttribute("data-tone-glass-surface", "true");

  const textSpan = document.createElement("span");
  textSpan.textContent = message;
  item.appendChild(textSpan);

  let closed = false;
  let timerId: number | null = null;
  let exitHandle: ToneExitHandle | null = null;
  let remainingMs = duration;
  let startedAt = 0;
  let paused = false;

  const pauseTimer = () => {
    if (closed || paused || duration <= 0 || timerId === null) return;
    paused = true;
    window.clearTimeout(timerId);
    timerId = null;
    remainingMs = Math.max(0, remainingMs - (Date.now() - startedAt));
  };

  const resumeTimer = () => {
    if (closed || !paused || duration <= 0) return;
    paused = false;
    if (remainingMs <= 0) {
      close();
      return;
    }
    startedAt = Date.now();
    timerId = window.setTimeout(close, remainingMs);
  };

  const onEscape = (e: KeyboardEvent) => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === "Escape") close();
  };

  const close = () => {
    if (closed) return;
    closed = true;
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    document.removeEventListener("keydown", onEscape);
    item.removeEventListener("mouseenter", pauseTimer);
    item.removeEventListener("mouseleave", resumeTimer);
    item.removeEventListener("focusin", pauseTimer);
    item.removeEventListener("focusout", resumeTimer);
    exitHandle?.cancel();
    item.setAttribute("data-state", "closed");
    exitHandle = toneExit(item, {
      cssDriven: true,
      onComplete: () => {
        exitHandle = null;
        item.remove();
      },
    });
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

  document.addEventListener("keydown", onEscape);
  item.addEventListener("mouseenter", pauseTimer);
  item.addEventListener("mouseleave", resumeTimer);
  item.addEventListener("focusin", pauseTimer);
  item.addEventListener("focusout", resumeTimer);

  if (duration > 0) {
    startedAt = Date.now();
    timerId = window.setTimeout(close, duration);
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
  trapFocus?: boolean;
  getContainer?: () => HTMLElement | null;
}

const SHARED_OVERLAY_STACK_KEY = Symbol.for("tone.overlay.stack");
const SHARED_OVERLAY_BOUND_KEY = Symbol.for("tone.overlay.bound");
const SHARED_SCROLL_LOCK_KEY = Symbol.for("tone.overlay.scrollLock");
interface SharedScrollLockState {
  count: number;
  prevOverflow: string;
}
type ToneOverlayDocumentHost = Document & {
  [SHARED_OVERLAY_STACK_KEY]?: VanillaDismissEntry[];
  [SHARED_OVERLAY_BOUND_KEY]?: (e: KeyboardEvent) => void;
  [SHARED_SCROLL_LOCK_KEY]?: SharedScrollLockState;
};
const VANILLA_FOCUSABLE_SEL =
  'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,iframe,[tabindex]:not([tabindex="-1"]),[contenteditable=""],[contenteditable="true"]';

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

function getVanillaFocusables(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(VANILLA_FOCUSABLE_SEL)).filter(
    (el) => !isHiddenInSubtree(el, container)
  );
}

function resolveTargetById(root: ParentNode, trigger: HTMLElement, id: string): HTMLElement | null {
  return (
    root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) ??
    trigger.ownerDocument?.getElementById(id) ??
    null
  );
}

function lockVanillaScroll(doc: Document): void {
  const host = doc as ToneOverlayDocumentHost;
  let state = host[SHARED_SCROLL_LOCK_KEY];
  if (!state) {
    state = { count: 0, prevOverflow: "" };
    host[SHARED_SCROLL_LOCK_KEY] = state;
  }
  if (state.count === 0 && doc.body) {
    state.prevOverflow = doc.body.style.overflow;
    doc.body.style.overflow = "hidden";
  }
  state.count += 1;
}

function unlockVanillaScroll(doc: Document): void {
  const host = doc as ToneOverlayDocumentHost;
  const state = host[SHARED_SCROLL_LOCK_KEY];
  if (!state || state.count <= 0) return;
  state.count -= 1;
  if (state.count === 0) {
    if (doc.body) doc.body.style.overflow = state.prevOverflow;
    delete host[SHARED_SCROLL_LOCK_KEY];
  }
}

function getVanillaDismissStack(doc: Document): VanillaDismissEntry[] {
  const host = doc as ToneOverlayDocumentHost;
  let stack = host[SHARED_OVERLAY_STACK_KEY];
  if (!stack) {
    stack = [];
    host[SHARED_OVERLAY_STACK_KEY] = stack;
  }
  return stack;
}

function handleVanillaEscapeKey(e: KeyboardEvent): void {
  const doc = e.currentTarget as Document | null;
  if (!doc || e.defaultPrevented || e.isComposing || e.keyCode === 229) {
    return;
  }
  const stack = getVanillaDismissStack(doc);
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
    const focusables = getVanillaFocusables(container);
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
}

function pushVanillaDismiss(doc: Document, entry: VanillaDismissEntry): void {
  const host = doc as ToneOverlayDocumentHost;
  const stack = getVanillaDismissStack(doc);
  const existing = stack.indexOf(entry);
  if (existing !== -1) stack.splice(existing, 1);
  stack.push(entry);
  if (!host[SHARED_OVERLAY_BOUND_KEY]) {
    host[SHARED_OVERLAY_BOUND_KEY] = handleVanillaEscapeKey;
    doc.addEventListener("keydown", handleVanillaEscapeKey, true);
  }
}

function popVanillaDismiss(doc: Document, entry: VanillaDismissEntry): void {
  const host = doc as ToneOverlayDocumentHost;
  const stack = getVanillaDismissStack(doc);
  const idx = stack.indexOf(entry);
  if (idx !== -1) stack.splice(idx, 1);
  if (stack.length === 0 && host[SHARED_OVERLAY_BOUND_KEY]) {
    const boundListener = host[SHARED_OVERLAY_BOUND_KEY];
    delete host[SHARED_OVERLAY_BOUND_KEY];
    doc.removeEventListener("keydown", boundListener, true);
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
        if (e.isComposing || e.keyCode === 229) return;
        const enabled = triggers
          .map((t, i) =>
            t.hasAttribute("disabled") || t.getAttribute("aria-disabled") === "true" ? -1 : i
          )
          .filter((i) => i >= 0);
        if (enabled.length === 0) return;
        const pos = Math.max(0, enabled.indexOf(idx));
        const rtl =
          Boolean(list?.closest('[dir="rtl"]') ?? trigger.closest('[dir="rtl"]')) ||
          (typeof window !== "undefined" &&
            list !== null &&
            window.getComputedStyle(list).direction === "rtl");
        let nextIdx = -1;
        if (e.key === "ArrowRight")
          nextIdx = enabled[(pos + (rtl ? -1 : 1) + enabled.length) % enabled.length]!;
        else if (e.key === "ArrowLeft")
          nextIdx = enabled[(pos + (rtl ? 1 : -1) + enabled.length) % enabled.length]!;
        else if (e.key === "ArrowDown") nextIdx = enabled[(pos + 1) % enabled.length]!;
        else if (e.key === "ArrowUp")
          nextIdx = enabled[(pos - 1 + enabled.length) % enabled.length]!;
        else if (e.key === "Home") nextIdx = enabled[0]!;
        else if (e.key === "End") nextIdx = enabled[enabled.length - 1]!;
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
    if (el.tagName !== "BUTTON" && !el.hasAttribute("tabindex")) {
      el.tabIndex = 0;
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
      if (e.isComposing || e.keyCode === 229) return;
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
    const panel = resolveTargetById(root, trigger, targetId);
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
    const dialog = resolveTargetById(root, btn, dialogId);
    if (!dialog) return;
    boundDialogTriggers.add(btn);

    const doc = dialog.ownerDocument ?? document;
    const isNativeDialog =
      typeof HTMLDialogElement !== "undefined" && dialog instanceof HTMLDialogElement;
    let activeExit: ToneExitHandle | null = null;
    let scrollLocked = false;

    const dismissEntry: VanillaDismissEntry = {
      close: () => closeDialog(),
      trapFocus: !isNativeDialog,
      getContainer: () => dialog,
    };

    const finishClosedState = (restoreFocus: boolean) => {
      activeExit = null;
      if (dialog.getAttribute("data-state") !== "closed") return;
      if (!isNativeDialog) {
        dialog.hidden = true;
      }
      if (restoreFocus && btn.isConnected) {
        btn.focus();
      }
    };

    const syncClosedState = () => {
      activeExit?.cancel();
      dialog.setAttribute("data-state", "closed");
      popVanillaDismiss(doc, dismissEntry);
      if (scrollLocked) {
        scrollLocked = false;
        unlockVanillaScroll(doc);
      }
      if (isNativeDialog) {
        if (btn.isConnected) btn.focus();
        return;
      }
      activeExit = toneExit(dialog, {
        cssDriven: true,
        onComplete: () => finishClosedState(true),
      });
      if (!activeExit.sync && btn.isConnected) {
        btn.focus();
      }
    };

    const openDialog = () => {
      activeExit?.cancel();
      activeExit = null;
      dialog.hidden = false;
      dialog.setAttribute("data-state", "open");
      if (isNativeDialog && typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      } else {
        pushVanillaDismiss(doc, dismissEntry);
        if (!scrollLocked) {
          scrollLocked = true;
          lockVanillaScroll(doc);
        }
        if (!dialog.hasAttribute("tabindex")) {
          dialog.setAttribute("tabindex", "-1");
        }
        const firstFocusable = getVanillaFocusables(dialog)[0] ?? null;
        (firstFocusable ?? dialog).focus();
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

    const onBackdropClick = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      if (dialog.getAttribute("data-close-on-backdrop") === "false") return;
      if (isNativeDialog) {
        const rect = dialog.getBoundingClientRect();
        const outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (!outside) return;
      }
      closeDialog();
    };

    btn.addEventListener("click", openDialog);
    if (isNativeDialog) {
      dialog.addEventListener("close", onNativeClose);
    }
    dialog.addEventListener("click", onBackdropClick);
    const closeBtns = Array.from(dialog.querySelectorAll<HTMLElement>("[data-tone-dialog-close]"));
    for (const closeBtn of closeBtns) {
      closeBtn.addEventListener("click", closeDialog);
    }

    cleanups.push(() => {
      activeExit?.cancel();
      activeExit = null;
      if (scrollLocked) {
        scrollLocked = false;
        unlockVanillaScroll(doc);
      }
      boundDialogTriggers.delete(btn);
      popVanillaDismiss(doc, dismissEntry);
      btn.removeEventListener("click", openDialog);
      if (isNativeDialog) {
        dialog.removeEventListener("close", onNativeClose);
      }
      dialog.removeEventListener("click", onBackdropClick);
      for (const closeBtn of closeBtns) {
        closeBtn.removeEventListener("click", closeDialog);
      }
    });
  });

  root.querySelectorAll<HTMLElement>("[data-tone-popover-trigger]").forEach((trigger) => {
    if (boundPopoverTriggers.has(trigger)) return;
    const popId = trigger.getAttribute("data-tone-popover-trigger");
    if (!popId) return;
    const content = resolveTargetById(root, trigger, popId);
    if (!content) return;
    boundPopoverTriggers.add(trigger);

    const doc = content.ownerDocument ?? document;
    let activeExit: ToneExitHandle | null = null;
    const dismissEntry: VanillaDismissEntry = {
      close: () => {
        setOpen(false);
        if (trigger.isConnected) trigger.focus();
      },
    };

    const setOpen = (open: boolean, initial = false) => {
      activeExit?.cancel();
      activeExit = null;
      const state = open ? "open" : "closed";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      trigger.setAttribute("data-state", state);
      content.setAttribute("data-state", state);
      if (open) {
        content.hidden = false;
        pushVanillaDismiss(doc, dismissEntry);
      } else {
        popVanillaDismiss(doc, dismissEntry);
        if (initial) {
          content.hidden = true;
        } else {
          activeExit = toneExit(content, {
            cssDriven: true,
            onComplete: () => {
              activeExit = null;
              if (content.getAttribute("data-state") === "closed") {
                content.hidden = true;
              }
            },
          });
        }
      }
    };
    setOpen(content.getAttribute("data-state") === "open", true);

    const onClick = (e: Event) => {
      e.stopPropagation();
      setOpen(content.getAttribute("data-state") !== "open");
    };
    let disposedPopover = false;
    const disposePopover = () => {
      if (disposedPopover) return;
      disposedPopover = true;
      activeExit?.cancel();
      activeExit = null;
      boundPopoverTriggers.delete(trigger);
      popVanillaDismiss(doc, dismissEntry);
      trigger.removeEventListener("click", onClick);
      doc.removeEventListener("click", onDocClick);
    };
    const onDocClick = (e: Event) => {
      if (!trigger.isConnected && !content.isConnected) {
        disposePopover();
        return;
      }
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
    cleanups.push(disposePopover);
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

const DEFAULT_HYPERMEDIA_SWAP_EVENTS = [
  "htmx:afterSwap",
  "htmx:load",
  "turbo:load",
  "turbo:frame-load",
  "turbo:render",
  "astro:page-load",
  "astro:after-swap",
  "phx:update",
  "phx:page-loading-stop",
  "livewire:navigated",
] as const;

/**
 * Automatically initializes Tone UI progressive DOM behaviors on page ready and
 * re-binds swapped fragments for HTMX, Hotwire Turbo, Astro View Transitions,
 * Phoenix LiveView, and Laravel Livewire (WeakSet-idempotent, zero double-binding).
 */
export function autoInitToneDom(options: ToneAutoInitOptions = {}): ToneDomHandle {
  if (typeof document === "undefined") {
    return { destroy: () => {} };
  }
  const root = options.root ?? document;
  const handlesByTarget = new Map<ParentNode, ToneDomHandle[]>();
  const docCleanups: Array<() => void> = [];

  const pruneDisconnectedTargets = () => {
    for (const [target, list] of Array.from(handlesByTarget.entries())) {
      if (target !== root && target !== document && target instanceof Node && !target.isConnected) {
        for (const handle of list) handle.destroy();
        handlesByTarget.delete(target);
      }
    }
  };

  const bindTarget = (target: ParentNode) => {
    pruneDisconnectedTargets();
    const existing = handlesByTarget.get(target);
    if (existing && existing.length > 0) {
      // Persistent connected containers (e.g. Turbo frames / LiveView roots) may receive
      // repeated swap events with newly inserted children; keep a single active handle
      // instead of accumulating unbounded handles on the same container.
      for (const prev of existing) prev.destroy();
    }
    const handle = initToneDom(target);
    handlesByTarget.set(target, [handle]);
  };

  if (document.readyState === "loading") {
    const onReady = () => bindTarget(root);
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
    docCleanups.push(() => document.removeEventListener("DOMContentLoaded", onReady));
  } else {
    bindTarget(root);
  }

  if (options.observeSwaps !== false) {
    const events = [...DEFAULT_HYPERMEDIA_SWAP_EVENTS, ...(options.swapEvents ?? [])];
    for (const eventName of events) {
      const listener = (event: Event) => {
        const customDetail = (event as CustomEvent<{ elt?: unknown; target?: unknown }>).detail;
        const candidate =
          (customDetail?.elt instanceof Element ? customDetail.elt : null) ??
          (customDetail?.target instanceof Element ? customDetail.target : null) ??
          (event.target instanceof Element || event.target instanceof Document
            ? event.target
            : null) ??
          root;
        bindTarget(candidate);
      };
      document.addEventListener(eventName, listener);
      docCleanups.push(() => document.removeEventListener(eventName, listener));
    }

    if (typeof MutationObserver !== "undefined") {
      const observeNode =
        root instanceof Document ? root.documentElement : root instanceof Node ? root : null;
      if (observeNode) {
        const observer = new MutationObserver((records) => {
          for (const rec of records) {
            if (rec.removedNodes.length > 0) {
              pruneDisconnectedTargets();
              break;
            }
          }
        });
        observer.observe(observeNode, { childList: true, subtree: true });
        docCleanups.push(() => observer.disconnect());
      }
    }
  }

  return {
    destroy: () => {
      for (const cleanup of docCleanups) cleanup();
      for (const list of handlesByTarget.values()) {
        for (const h of list) h.destroy();
      }
      docCleanups.length = 0;
      handlesByTarget.clear();
    },
  };
}

function syncVanillaGlassVars(level: number, target?: HTMLElement | null): number {
  const clamped = clampToneGlass(level);
  const el = target ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!el) return clamped;
  const derived = deriveToneGlassVars(clamped);
  if (clamped === DEFAULT_TONE_GLASS) {
    el.removeAttribute("data-tone-glass-level");
    for (const key of Object.keys(derived.lightVars)) {
      el.style.removeProperty(key);
    }
    return clamped;
  }
  el.setAttribute("data-tone-glass-level", String(clamped));
  const vars = getToneMode(el) === "dark" ? derived.darkVars : derived.lightVars;
  for (const [key, value] of Object.entries(vars)) {
    el.style.setProperty(key, value);
  }
  return clamped;
}

export const ToneTheme = {
  getMode: getToneMode,
  setMode: (mode: ToneColorMode, root?: HTMLElement | null) => {
    setToneMode(mode, root);
    const el = root ?? (typeof document !== "undefined" ? document.documentElement : null);
    if (el?.hasAttribute("data-tone-glass-level")) {
      syncVanillaGlassVars(Number(el.getAttribute("data-tone-glass-level")), el);
    }
  },
  toggleMode: (root?: HTMLElement | null): ToneColorMode => {
    const next: ToneColorMode = getToneMode(root) === "dark" ? "light" : "dark";
    ToneTheme.setMode(next, root);
    return next;
  },
  getDensity: getToneDensity,
  setDensity: (density: ToneDensity, root?: HTMLElement | null) => setToneDensity(density, root),
  setMotionMode: (mode: "normal" | "instant", root?: HTMLElement | null) =>
    setToneMotionMode(mode, root),
  setSurfaceMode: (surface: ToneSurfaceMode, root?: HTMLElement | null) =>
    setToneSurfaceMode(surface, root),
  getGlass: (target?: HTMLElement | null): number => {
    const el = target ?? (typeof document !== "undefined" ? document.documentElement : null);
    const raw = el?.getAttribute("data-tone-glass-level");
    if (raw === null || raw === undefined || raw.trim() === "") return DEFAULT_TONE_GLASS;
    return clampToneGlass(Number(raw));
  },
  setGlass: (level: number, target?: HTMLElement | null): number =>
    syncVanillaGlassVars(level, target),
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

export const ToneMotion = {
  spring: toneSpring,
  play: tonePlay,
  press: tonePress,
  enter: toneEnter,
  exit: toneExit,
  stagger: toneStagger,
  flip: toneFlip,
  morphClip: toneMorphClip,
  drag: toneDrag,
  rubberBand: toneRubberBand,
  aspectDelta: computeAspectRatioDelta,
};

export const ToneUI = {
  version: TONE_UI_VERSION,
  init: initToneDom,
  autoInit: autoInitToneDom,
  mountSpec: mountToneSpec,
  toast: toneToast,
  formatNumber: formatToneNumber,
  theme: ToneTheme,
  sound: ToneSound,
  motion: ToneMotion,
  viewTransition: ToneViewTransition,
};

export * from "./genui.ts";

export {
  computeAspectRatioDelta,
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
  toneDrag,
  toneEnter,
  toneExit,
  toneFlip,
  toneMorphClip,
  tonePlay,
  tonePress,
  toneRubberBand,
  toneSpring,
  toneStagger,
  triggerToneSound,
};

if (typeof window !== "undefined") {
  (window as unknown as { ToneUI?: typeof ToneUI }).ToneUI = ToneUI;
}
