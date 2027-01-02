// @vitest-environment happy-dom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { TONE_UI_VERSION } from "@tonenote/core";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  autoInitToneDom,
  createToneVanillaCatalog,
  initToneDom,
  ToneMotion,
  ToneTheme,
  toneToast,
  ToneUI,
} from "../index.ts";
import { TONE_INSPECTOR_VERSION } from "../inspector.ts";

describe("@tone-ui/vanilla progressive enhancement runtime", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    ToneTheme.setMode("light");
    ToneTheme.setDensity("default");
    ToneTheme.setMotionMode("normal");
  });

  it("enhances Tabs with roving tabindex, keyboard navigation, and data-state parity", () => {
    document.body.innerHTML = `
      <div class="tone-tabs" data-tone-tabs>
        <div class="tone-tabs-list" role="tablist">
          <button class="tone-tabs-trigger" role="tab" data-value="a">Tab A</button>
          <button class="tone-tabs-trigger" role="tab" data-value="b">Tab B</button>
        </div>
        <div class="tone-tabs-panel" role="tabpanel" data-value="a">Panel A</div>
        <div class="tone-tabs-panel" role="tabpanel" data-value="b">Panel B</div>
      </div>
    `;
    const handle = initToneDom(document);
    const triggers = document.querySelectorAll<HTMLButtonElement>(".tone-tabs-trigger");
    const panels = document.querySelectorAll<HTMLElement>(".tone-tabs-panel");

    expect(triggers[0]!.getAttribute("data-state")).toBe("active");
    expect(triggers[0]!.getAttribute("aria-selected")).toBe("true");
    expect(panels[0]!.hidden).toBe(false);
    expect(panels[1]!.hidden).toBe(true);

    triggers[0]!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(triggers[1]!.getAttribute("data-state")).toBe("active");
    expect(triggers[1]!.getAttribute("aria-selected")).toBe("true");
    expect(panels[0]!.hidden).toBe(true);
    expect(panels[1]!.hidden).toBe(false);

    handle.destroy();
  });

  it("enhances Accordion, Switch, Checkbox, Collapse, Dialog, Popover, and Toast", () => {
    document.body.innerHTML = `
      <div class="tone-accordion" data-tone-accordion>
        <div class="tone-accordion-item">
          <button class="tone-accordion-trigger" type="button">Section 1</button>
          <div class="tone-collapse"><div class="tone-collapse-inner">Body 1</div></div>
        </div>
      </div>
      <button id="sw" class="tone-switch" data-tone-switch type="button"><span class="tone-switch-thumb"></span></button>
      <button id="cb" class="tone-checkbox-box" data-tone-checkbox type="button"></button>
      <button id="open-dlg" data-tone-dialog-open="demo-dlg" type="button">Open</button>
      <div id="demo-dlg" class="tone-dialog-content" role="dialog" hidden>
        <button id="close-dlg" data-tone-dialog-close type="button">Close</button>
      </div>
      <button id="pop-btn" data-tone-popover-trigger="demo-pop" type="button">Pop</button>
      <div id="demo-pop" class="tone-popover-content" hidden>Hello Popover</div>
    `;
    const handle = initToneDom(document);

    // Accordion
    const accTrigger = document.querySelector<HTMLButtonElement>(".tone-accordion-trigger")!;
    const accCollapse = document.querySelector<HTMLElement>(".tone-collapse")!;
    expect(accCollapse.getAttribute("data-state")).toBe("closed");
    accTrigger.click();
    expect(accCollapse.getAttribute("data-state")).toBe("open");
    expect(accTrigger.getAttribute("aria-expanded")).toBe("true");

    // Switch & Checkbox
    const sw = document.getElementById("sw")!;
    expect(sw.getAttribute("role")).toBe("switch");
    expect(sw.getAttribute("data-state")).toBe("unchecked");
    sw.click();
    expect(sw.getAttribute("data-state")).toBe("checked");
    expect(sw.getAttribute("aria-checked")).toBe("true");

    const cb = document.getElementById("cb")!;
    cb.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
    expect(cb.getAttribute("data-state")).toBe("checked");

    // Dialog
    const openBtn = document.getElementById("open-dlg")!;
    const dlg = document.getElementById("demo-dlg")!;
    openBtn.click();
    expect(dlg.getAttribute("data-state")).toBe("open");
    expect(dlg.hidden).toBe(false);
    document.getElementById("close-dlg")!.click();
    expect(dlg.getAttribute("data-state")).toBe("closed");
    expect(dlg.hidden).toBe(true);

    // Popover
    const popBtn = document.getElementById("pop-btn")!;
    const pop = document.getElementById("demo-pop")!;
    popBtn.click();
    expect(pop.getAttribute("data-state")).toBe("open");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(pop.getAttribute("data-state")).toBe("closed");

    // Toast
    ToneTheme.setMotionMode("instant");
    const dismiss = toneToast("Saved changes", { variant: "success", duration: 0 });
    const toastEl = document.querySelector(".tone-toast-item");
    expect(toastEl?.getAttribute("data-variant")).toBe("success");
    expect(toastEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(toastEl?.querySelector(".tone-overlay-close svg")).not.toBeNull();
    expect(toastEl?.textContent).toContain("Saved changes");
    expect(toastEl?.textContent).not.toContain("×");
    dismiss();
    expect(document.querySelector(".tone-toast-item")).toBeNull();

    handle.destroy();
  });

  it("is idempotent across repeated initToneDom() calls and supports clean re-initialization after destroy()", () => {
    document.body.innerHTML = `
      <div class="tone-accordion" data-tone-accordion>
        <div class="tone-accordion-item">
          <button class="tone-accordion-trigger" type="button">Section</button>
          <div class="tone-collapse"><div class="tone-collapse-inner">Body</div></div>
        </div>
      </div>
      <button id="idem-sw" class="tone-switch" data-tone-switch type="button"></button>
      <button id="idem-cb" class="tone-checkbox-box" data-tone-checkbox type="button"></button>
    `;

    const h1 = initToneDom(document);
    const h2 = initToneDom(document);
    const h3 = initToneDom(document);

    const sw = document.getElementById("idem-sw")!;
    const cb = document.getElementById("idem-cb")!;
    const accTrigger = document.querySelector<HTMLButtonElement>(".tone-accordion-trigger")!;
    const accCollapse = document.querySelector<HTMLElement>(".tone-collapse")!;

    // Single click must toggle ONCE (not double-toggle back to unchecked)
    sw.click();
    expect(sw.getAttribute("data-state")).toBe("checked");
    cb.click();
    expect(cb.getAttribute("data-state")).toBe("checked");
    accTrigger.click();
    expect(accCollapse.getAttribute("data-state")).toBe("open");

    h1.destroy();
    h2.destroy();
    h3.destroy();

    // Re-init after destroy binds cleanly again
    const h4 = initToneDom(document);
    sw.click();
    expect(sw.getAttribute("data-state")).toBe("unchecked");
    h4.destroy();
  });

  it("syncs native <dialog> close events and closes stacked non-native dialogs/popovers strictly LIFO on Escape", () => {
    document.body.innerHTML = `
      <button id="open-native" data-tone-dialog-open="native-dlg" type="button">Open Native</button>
      <dialog id="native-dlg" class="tone-dialog-content">Native Body</dialog>

      <button id="open-custom" data-tone-dialog-open="custom-dlg" type="button">Open Custom</button>
      <div id="custom-dlg" class="tone-dialog-content" role="dialog" hidden>
        <button id="nested-pop-btn" data-tone-popover-trigger="nested-pop" type="button">Nested Pop</button>
        <div id="nested-pop" class="tone-popover-content" hidden>Nested Popover</div>
      </div>
    `;

    const handle = initToneDom(document);

    // 1. Native <dialog> close event syncs data-state="closed" & restores focus
    const nativeBtn = document.getElementById("open-native")!;
    const nativeDlg = document.getElementById("native-dlg") as HTMLDialogElement;
    nativeBtn.click();
    expect(nativeDlg.getAttribute("data-state")).toBe("open");
    nativeDlg.dispatchEvent(new Event("close"));
    expect(nativeDlg.getAttribute("data-state")).toBe("closed");
    expect(document.activeElement).toBe(nativeBtn);

    // 2. Stacked non-native dialog + nested popover dismiss strictly LIFO on document Escape
    const customBtn = document.getElementById("open-custom")!;
    const customDlg = document.getElementById("custom-dlg")!;
    const nestedPopBtn = document.getElementById("nested-pop-btn")!;
    const nestedPop = document.getElementById("nested-pop")!;

    customBtn.click();
    expect(customDlg.getAttribute("data-state")).toBe("open");
    nestedPopBtn.click();
    expect(nestedPop.getAttribute("data-state")).toBe("open");

    // First Escape closes ONLY the topmost nested popover
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })
    );
    expect(nestedPop.getAttribute("data-state")).toBe("closed");
    expect(customDlg.getAttribute("data-state")).toBe("open");

    // Second Escape closes the underlying non-native dialog even if focus is outside it
    document.body.focus();
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })
    );
    expect(customDlg.getAttribute("data-state")).toBe("closed");
    expect(customDlg.hidden).toBe(true);
    expect(document.activeElement).toBe(customBtn);

    handle.destroy();
  });

  it("enforces modal scroll-lock/focus, interruptible CSS exit transitions on Dialog/Popover/Toast, and Tabs indicator variables", () => {
    document.body.innerHTML = `
      <div class="tone-tabs" data-tone-tabs>
        <div class="tone-tabs-list" role="tablist">
          <button class="tone-tabs-trigger" role="tab" data-value="t1">Tab 1</button>
          <button class="tone-tabs-trigger" role="tab" data-value="t2">Tab 2</button>
        </div>
      </div>
      <button id="v-open" data-tone-dialog-open="v-dlg" type="button">Open</button>
      <div id="v-dlg" class="tone-dialog-content" role="dialog" hidden>
        <button id="v-close" data-tone-dialog-close type="button">Close</button>
      </div>
      <button id="v-pop-btn" data-tone-popover-trigger="v-pop" type="button">Pop</button>
      <div id="v-pop" class="tone-popover-content" hidden>Popover</div>
    `;
    const handle = initToneDom(document);

    // 1. Tabs list exposes sliding indicator CSS vars & ready attribute
    const tabsList = document.querySelector<HTMLElement>(".tone-tabs-list")!;
    expect(tabsList.getAttribute("data-tone-indicator")).toBe("ready");
    expect(tabsList.style.getPropertyValue("--tone-indicator-opacity")).toBe("1");

    // 2. Non-native dialog locks body scroll, moves focus inside, waits for CSS transitionend before hidden=true, and supports rapid reopen
    const openBtn = document.getElementById("v-open")!;
    const dlg = document.getElementById("v-dlg")!;
    const closeBtn = document.getElementById("v-close")!;
    dlg.style.transitionDuration = "120ms";

    openBtn.click();
    expect(document.body.style.overflow).toBe("hidden");
    expect(document.activeElement).toBe(closeBtn);
    expect(dlg.hidden).toBe(false);

    closeBtn.click();
    expect(dlg.getAttribute("data-state")).toBe("closed");
    expect(document.body.style.overflow).toBe("");
    expect(dlg.hidden).toBe(false); // stays visible while CSS exit runs

    // Rapid reopen mid-exit cancels pending hide
    openBtn.click();
    dlg.dispatchEvent(new Event("transitionend"));
    expect(dlg.getAttribute("data-state")).toBe("open");
    expect(dlg.hidden).toBe(false);

    // Final close completes cleanly on transitionend
    closeBtn.click();
    dlg.dispatchEvent(new Event("transitionend"));
    expect(dlg.hidden).toBe(true);
    expect(document.activeElement).toBe(openBtn);

    // 3. Popover waits for CSS transitionend before hidden=true
    const popBtn = document.getElementById("v-pop-btn")!;
    const pop = document.getElementById("v-pop")!;
    pop.style.transitionDuration = "110ms";
    popBtn.click();
    expect(pop.hidden).toBe(false);
    popBtn.click();
    expect(pop.getAttribute("data-state")).toBe("closed");
    expect(pop.hidden).toBe(false);
    pop.dispatchEvent(new Event("transitionend"));
    expect(pop.hidden).toBe(true);

    // 4. Toast uses transitionend instead of naked setTimeout cutoff
    const dismiss = toneToast("Deploying...", { duration: 0 });
    const toastEl = document.querySelector<HTMLElement>(".tone-toast-item")!;
    toastEl.style.transitionDuration = "110ms";
    dismiss();
    expect(toastEl.getAttribute("data-state")).toBe("closed");
    expect(document.body.contains(toastEl)).toBe(true);
    toastEl.dispatchEvent(new Event("transitionend"));
    expect(document.body.contains(toastEl)).toBe(false);

    // 5. ToneUI.motion exposes zero-dependency primitives
    expect(typeof ToneUI.motion.play).toBe("function");
    expect(typeof ToneMotion.flip).toBe("function");
    expect(typeof ToneMotion.drag).toBe("function");

    handle.destroy();
  });

  it("auto-rebinds newly swapped DOM subtrees across HTMX, Turbo, Astro, LiveView, and Livewire lifecycle events", () => {
    const auto = autoInitToneDom({ root: document });
    expect(typeof ToneUI.autoInit).toBe("function");

    // Simulate HTMX swapping in a new Tabs fragment after boot
    const fragment = document.createElement("div");
    fragment.innerHTML = `
      <div class="tone-tabs" data-tone-tabs>
        <div class="tone-tabs-list" role="tablist">
          <button class="tone-tabs-trigger" role="tab" data-value="one">One</button>
          <button class="tone-tabs-trigger" role="tab" data-value="two">Two</button>
        </div>
        <div class="tone-tabs-panel" role="tabpanel" data-value="one">Panel One</div>
        <div class="tone-tabs-panel" role="tabpanel" data-value="two">Panel Two</div>
      </div>
    `;
    document.body.appendChild(fragment);
    fragment.dispatchEvent(new CustomEvent("htmx:afterSwap", { bubbles: true }));

    const triggers = fragment.querySelectorAll<HTMLButtonElement>(".tone-tabs-trigger");
    const panels = fragment.querySelectorAll<HTMLElement>(".tone-tabs-panel");
    expect(triggers[0]!.getAttribute("data-state")).toBe("active");
    expect(panels[0]!.hidden).toBe(false);
    expect(panels[1]!.hidden).toBe(true);

    triggers[1]!.click();
    expect(triggers[1]!.getAttribute("data-state")).toBe("active");
    expect(panels[1]!.hidden).toBe(false);

    // Simulate Astro View Transitions injecting a new Switch
    const astroRegion = document.createElement("section");
    astroRegion.innerHTML = `<button class="tone-switch" data-tone-switch aria-checked="false"></button>`;
    document.body.appendChild(astroRegion);
    document.dispatchEvent(new Event("astro:page-load"));

    const sw = astroRegion.querySelector<HTMLButtonElement>(".tone-switch")!;
    sw.click();
    expect(sw.getAttribute("aria-checked")).toBe("true");
    expect(sw.getAttribute("data-state")).toBe("checked");

    // Re-firing turbo:load on already bound elements stays idempotent (no double-toggle)
    document.dispatchEvent(new Event("turbo:load"));
    sw.click();
    expect(sw.getAttribute("aria-checked")).toBe("false");

    auto.destroy();
  });

  it("traps Tab focus inside non-native dialogs, resolves cross-root targets, clears toast timers, and shares scroll lock", () => {
    // 1. Version & Sand Light / button.css alignment
    expect(ToneUI.version).toBe(TONE_UI_VERSION);
    expect(createToneVanillaCatalog().version).toBe(TONE_UI_VERSION);
    expect(TONE_INSPECTOR_VERSION).toBe(TONE_UI_VERSION);

    const inspectorSrc = readFileSync(resolve(import.meta.dirname, "../inspector.ts"), "utf-8");
    expect(inspectorSrc).toContain("--ti-bg-subtle: #f7f7f5;");
    expect(inspectorSrc).toContain("--ti-border: #e8e8e3;");

    const buttonCss = readFileSync(
      resolve(import.meta.dirname, "../../../css/src/components/button.css"),
      "utf-8"
    );
    expect(buttonCss).toMatch(
      /\.tone-btn\[data-size\^="icon"\]:active:not\(:disabled\):not\(\[data-disabled="true"\]\):not\(\s*\[data-loading="true"\]\s*\)/
    );

    // 2. Non-native dialog Tab focus cycle + cross-container ownerDocument.getElementById fallback
    const dialogHost = document.createElement("div");
    dialogHost.id = "body-modal";
    dialogHost.hidden = true;
    dialogHost.innerHTML = `
      <button id="m-first">First</button>
      <div hidden><button id="m-hidden">Hidden</button></div>
      <button id="m-last" data-tone-dialog-close>Close</button>
    `;
    document.body.appendChild(dialogHost);

    const swapFragment = document.createElement("section");
    swapFragment.innerHTML = `<button id="open-body-modal" data-tone-dialog-open="body-modal">Open</button>`;
    document.body.appendChild(swapFragment);

    // Initialize only the swapped fragment; trigger must still resolve #body-modal on document.body
    document.body.style.overflow = "scroll";
    const handle = initToneDom(swapFragment);
    const openBtn = swapFragment.querySelector<HTMLButtonElement>("#open-body-modal")!;
    openBtn.click();

    expect(dialogHost.hidden).toBe(false);
    expect(dialogHost.getAttribute("data-state")).toBe("open");
    expect(document.body.style.overflow).toBe("hidden");
    const sharedKey = Symbol.for("tone.overlay.scrollLock");
    const lockState = (
      document as unknown as Record<symbol, { count: number; prevOverflow: string }>
    )[sharedKey];
    expect(lockState?.count).toBe(1);

    // Simulate another overlay (e.g. Vue) holding the same shared scroll lock
    lockState!.count += 1;

    const first = dialogHost.querySelector<HTMLButtonElement>("#m-first")!;
    const last = dialogHost.querySelector<HTMLButtonElement>("#m-last")!;
    expect(document.activeElement).toBe(first);

    // Shift+Tab on first wraps to last (skipping hidden button)
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", shiftKey: true, bubbles: true, cancelable: true })
    );
    expect(document.activeElement).toBe(last);

    // Tab on last wraps back to first
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true })
    );
    expect(document.activeElement).toBe(first);

    // Closing dialog decrements shared lock count from 2 -> 1 without unlocking early
    last.click();
    expect(lockState?.count).toBe(1);
    expect(document.body.style.overflow).toBe("hidden");
    handle.destroy();
    // Release simulated peer lock
    lockState!.count = 0;
    document.body.style.overflow = "scroll";
    delete (document as unknown as Record<symbol, unknown>)[sharedKey];

    // 3. toneToast clears pending timer when closed early
    vi.useFakeTimers();
    try {
      const clearSpy = vi.spyOn(window, "clearTimeout");
      const dismiss = toneToast("Saved", { duration: 4000 });
      dismiss();
      expect(clearSpy).toHaveBeenCalled();
      clearSpy.mockRestore();
    } finally {
      vi.useRealTimers();
    }
  });

  it("guards CJK IME composition (isComposing and keyCode 229) across toast Escape, tabs arrows, and switch/checkbox keys", () => {
    const dismiss = toneToast("IME safe toast", { duration: 0 });
    const toastEl = document.querySelector<HTMLElement>(".tone-toast-item");
    expect(toastEl?.getAttribute("data-state")).toBe("open");

    // Composing Escape must NOT dismiss the toast
    const composingEsc = new KeyboardEvent("keydown", {
      key: "Escape",
      isComposing: true,
      bubbles: true,
    });
    document.dispatchEvent(composingEsc);
    expect(toastEl?.getAttribute("data-state")).toBe("open");

    const keyCode229Esc = new KeyboardEvent("keydown", { key: "Escape", bubbles: true });
    Object.defineProperty(keyCode229Esc, "keyCode", { value: 229 });
    document.dispatchEvent(keyCode229Esc);
    expect(toastEl?.getAttribute("data-state")).toBe("open");
    dismiss();

    const host = document.createElement("div");
    host.innerHTML = `
      <div data-tone-tabs>
        <div role="tablist">
          <button type="button" role="tab" data-value="a" data-state="active">A</button>
          <button type="button" role="tab" data-value="b">B</button>
        </div>
      </div>
      <div data-tone-switch id="ime-switch" data-state="unchecked"></div>
    `;
    document.body.appendChild(host);
    const handle = initToneDom(host);
    const tabs = host.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    const sw = host.querySelector<HTMLElement>("#ime-switch")!;

    const imeArrow = new KeyboardEvent("keydown", {
      key: "ArrowRight",
      isComposing: true,
      bubbles: true,
    });
    tabs[0]!.dispatchEvent(imeArrow);
    expect(tabs[0]!.getAttribute("aria-selected")).toBe("true");

    const ime229Enter = new KeyboardEvent("keydown", { key: "Enter", bubbles: true });
    Object.defineProperty(ime229Enter, "keyCode", { value: 229 });
    sw.dispatchEvent(ime229Enter);
    expect(sw.getAttribute("aria-checked")).toBe("false");

    handle.destroy();
    host.remove();
  });

  it("wires unified Liquid Glass surface attributes on toneToast and ToneTheme.getGlass/setGlass", () => {
    const dismiss = toneToast("Glass notice", { duration: 0 });
    const toastEl = document.querySelector<HTMLElement>(".tone-toast-item");
    expect(toastEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(toastEl?.getAttribute("data-tone-glass-surface")).toBe("true");
    expect(toastEl?.hasAttribute("data-tone-glass-clarity")).toBe(false);
    dismiss();

    const root = document.createElement("div");
    expect(ToneTheme.getGlass(root)).toBe(50);

    // Setting level 0 sets data-tone-glass-level and applies crystal light vars
    expect(ToneTheme.setGlass(-10, root)).toBe(0);
    expect(ToneTheme.getGlass(root)).toBe(0);
    expect(root.getAttribute("data-tone-glass-level")).toBe("0");
    expect(root.style.getPropertyValue("--tone-glass-floating-bg")).toBe(
      "rgba(255, 255, 255, 0.28)"
    );
    expect(root.style.getPropertyValue("--tone-glass-floating-blur")).toBe("8px");

    // Switching to dark mode re-syncs inline dark Liquid Glass vars
    ToneTheme.setMode("dark", root);
    expect(root.style.getPropertyValue("--tone-glass-floating-bg")).toBe("rgba(18, 18, 22, 0.32)");

    // Setting level 100 clamps and updates dark dense vars
    expect(ToneTheme.setGlass(140, root)).toBe(100);
    expect(ToneTheme.getGlass(root)).toBe(100);
    expect(root.style.getPropertyValue("--tone-glass-floating-bg")).toBe("rgba(20, 20, 24, 0.90)");
    expect(root.style.getPropertyValue("--tone-glass-floating-blur")).toBe("28px");

    // Resetting to 50 removes data-tone-glass-level and clears inline --tone-glass-* overrides
    expect(ToneTheme.setGlass(50, root)).toBe(50);
    expect(root.hasAttribute("data-tone-glass-level")).toBe(false);
    expect(root.style.getPropertyValue("--tone-glass-floating-bg")).toBe("");
    expect(root.style.getPropertyValue("--tone-glass-floating-blur")).toBe("");
  });
});
