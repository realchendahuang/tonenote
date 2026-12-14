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

export interface ToneToastOptions {
  variant?: "default" | "success" | "danger" | "error";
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
  item.setAttribute("role", variant === "danger" || variant === "error" ? "alert" : "status");
  item.setAttribute("data-variant", variant);
  item.setAttribute("data-state", "open");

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
  dismissBtn.className = "tone-btn";
  dismissBtn.setAttribute("data-variant", "ghost");
  dismissBtn.setAttribute("data-size", "xs");
  dismissBtn.setAttribute("aria-label", options?.dismissLabel ?? "Close");
  dismissBtn.textContent = "×";
  dismissBtn.addEventListener("click", close);
  item.appendChild(dismissBtn);

  viewport.appendChild(item);

  if (duration > 0) {
    window.setTimeout(close, duration);
  }
  return close;
}

function bindTabs(root: ParentNode, cleanups: Array<() => void>): void {
  root.querySelectorAll<HTMLElement>("[data-tone-tabs]").forEach((tabsEl) => {
    const list = tabsEl.querySelector<HTMLElement>('[role="tablist"], .tone-tabs-list');
    const triggers = Array.from(
      tabsEl.querySelectorAll<HTMLElement>('[role="tab"], .tone-tabs-trigger')
    );
    const panels = Array.from(
      tabsEl.querySelectorAll<HTMLElement>('[role="tabpanel"], .tone-tabs-panel')
    );
    if (triggers.length === 0) return;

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
    const targetId = trigger.getAttribute("data-tone-collapse-trigger");
    if (!targetId) return;
    const panel = root.querySelector<HTMLElement>(`#${CSS.escape(targetId)}`);
    if (!panel) return;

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
    const dialogId = btn.getAttribute("data-tone-dialog-open");
    if (!dialogId) return;
    const dialog = root.querySelector<HTMLElement>(`#${CSS.escape(dialogId)}`);
    if (!dialog) return;

    const openDialog = () => {
      dialog.setAttribute("data-state", "open");
      dialog.hidden = false;
      if (dialog instanceof HTMLDialogElement && typeof dialog.showModal === "function") {
        if (!dialog.open) dialog.showModal();
      }
      triggerToneSound("pop");
    };

    const closeDialog = () => {
      dialog.setAttribute("data-state", "closed");
      if (dialog instanceof HTMLDialogElement && typeof dialog.close === "function") {
        if (dialog.open) dialog.close();
      } else {
        dialog.hidden = true;
      }
      btn.focus();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dialog.getAttribute("data-state") === "open") {
        closeDialog();
      }
    };

    btn.addEventListener("click", openDialog);
    dialog.addEventListener("keydown", onKeyDown);
    const closeBtns = Array.from(dialog.querySelectorAll<HTMLElement>("[data-tone-dialog-close]"));
    for (const closeBtn of closeBtns) {
      closeBtn.addEventListener("click", closeDialog);
    }

    cleanups.push(() => {
      btn.removeEventListener("click", openDialog);
      dialog.removeEventListener("keydown", onKeyDown);
      for (const closeBtn of closeBtns) {
        closeBtn.removeEventListener("click", closeDialog);
      }
    });
  });

  root.querySelectorAll<HTMLElement>("[data-tone-popover-trigger]").forEach((trigger) => {
    const popId = trigger.getAttribute("data-tone-popover-trigger");
    if (!popId) return;
    const content = root.querySelector<HTMLElement>(`#${CSS.escape(popId)}`);
    if (!content) return;

    const setOpen = (open: boolean) => {
      const state = open ? "open" : "closed";
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
      trigger.setAttribute("data-state", state);
      content.setAttribute("data-state", state);
      content.hidden = !open;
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
    const onDocKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && content.getAttribute("data-state") === "open") {
        setOpen(false);
        trigger.focus();
      }
    };
    trigger.addEventListener("click", onClick);
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onDocKey);
    cleanups.push(() => {
      trigger.removeEventListener("click", onClick);
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onDocKey);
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
  version: "12.0.0",
  init: initToneDom,
  toast: toneToast,
  formatNumber: formatToneNumber,
  theme: ToneTheme,
  sound: ToneSound,
  viewTransition: ToneViewTransition,
};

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
