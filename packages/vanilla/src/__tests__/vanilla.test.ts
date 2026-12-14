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
    expect(toastEl?.textContent).toContain("Saved changes");
    dismiss();
    expect(document.querySelector(".tone-toast-item")).toBeNull();

    handle.destroy();
  });
});
