// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from "vitest";
import { initToneDom, ToneTheme, toneToast } from "../index.ts";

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
});
