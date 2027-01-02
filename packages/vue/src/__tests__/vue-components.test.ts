// @vitest-environment happy-dom
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick } from "vue";
import {
  getFocusables,
  lockBodyScroll,
  unlockBodyScroll,
} from "../composables/useToneOverlayStack.ts";
import {
  ToneAccordion,
  ToneAlert,
  ToneBadge,
  ToneBanner,
  ToneBreadcrumb,
  ToneButton,
  ToneCallout,
  ToneCard,
  ToneCheckbox,
  ToneCollapse,
  ToneColorPicker,
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneField,
  ToneGlass,
  ToneInput,
  ToneKbd,
  ToneMeter,
  TonePagination,
  TonePopover,
  ToneProgress,
  ToneScrollArea,
  ToneSegmentedControl,
  ToneSelect,
  ToneSeparator,
  ToneSheet,
  ToneSkeleton,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
  ToneTextarea,
  ToneToaster,
  ToneTooltip,
} from "../index.ts";

describe("@tone-ui/vue SFC components (Tone DOM Contract v1)", () => {
  it("renders foundational Vue 3 primitives with unified data-* contract attributes", () => {
    const btn = mount(ToneButton, {
      props: { variant: "accent", size: "lg", loading: true },
      slots: { default: "Save changes" },
    });
    expect(btn.classes()).toContain("tone-btn");
    expect(btn.attributes("data-variant")).toBe("accent");
    expect(btn.attributes("data-size")).toBe("lg");
    expect(btn.attributes("data-loading")).toBe("true");
    expect(btn.attributes("aria-busy")).toBe("true");
    expect(btn.find(".tone-btn-spinner").exists()).toBe(true);

    const card = mount(ToneCard, {
      props: { variant: "subtle", radius: "lg", interactive: true },
      slots: { header: "Settings", default: "Body copy" },
    });
    expect(card.classes()).toContain("tone-card");
    expect(card.classes()).toContain("tone-card-subtle");
    expect(card.attributes("data-slot")).toBe("card");
    expect(card.attributes("data-variant")).toBe("subtle");
    expect(card.attributes("data-radius")).toBe("lg");
    expect(card.attributes("data-interactive")).toBe("true");

    const badge = mount(ToneBadge, {
      props: { tone: "success" },
      slots: { default: "Live" },
    });
    expect(badge.attributes("data-tone")).toBe("success");
    expect(badge.attributes("data-iconic")).toBe("true");
    expect(badge.attributes("data-variant")).toBeUndefined();
    expect(badge.find(".tone-badge-icon svg").exists()).toBe(true);
    expect(badge.find(".tone-badge-dot").exists()).toBe(false);

    const alert = mount(ToneAlert, {
      props: { tone: "destructive", title: "Failed", dismissible: true },
      slots: { default: "Retry later" },
    });
    expect(alert.classes()).toContain("tone-alert-surface");
    expect(alert.attributes("role")).toBe("alert");
    expect(alert.attributes("data-tone")).toBe("destructive");
    expect(alert.find(".tone-overlay-close svg").exists()).toBe(true);

    const callout = mount(ToneCallout, {
      props: { tone: "info", title: "Note", dismissible: true },
      slots: { default: "Detail" },
    });
    expect(callout.classes()).toContain("tone-alert-surface");
    expect(callout.attributes("role")).toBe("note");
    expect(callout.attributes("data-tone")).toBe("info");
    expect(callout.find(".tone-overlay-close svg").exists()).toBe(true);

    const banner = mount(ToneBanner, {
      props: { tone: "warning", dismissible: true },
      slots: { default: "Maintenance" },
    });
    expect(banner.attributes("role")).toBe("region");
    expect(banner.attributes("data-tone")).toBe("warning");
    expect(banner.find(".tone-overlay-close svg").exists()).toBe(true);
    expect(banner.text()).not.toContain("×");

    const field = mount(ToneField, {
      props: { label: "Email", error: "Invalid address" },
      slots: { default: "<input class='tone-input' />" },
    });
    expect(field.find(".tone-field-error").text()).toBe("Invalid address");

    const progress = mount(ToneProgress, { props: { value: 65, max: 100, tone: "accent" } });
    expect(progress.attributes("role")).toBe("progressbar");
    expect(progress.attributes("aria-valuenow")).toBe("65");
    expect(progress.attributes("data-tone")).toBe("accent");

    const meter = mount(ToneMeter, { props: { value: 40, min: 0, max: 100, tone: "info" } });
    expect(meter.attributes("role")).toBe("meter");
    expect(meter.attributes("data-tone")).toBe("info");

    const glass = mount(ToneGlass, { props: { tier: "floating" }, slots: { default: "Overlay" } });
    expect(glass.classes()).toContain("tone-glass-floating");
    expect(glass.classes()).not.toContain("tone-glass");
    expect(glass.attributes("data-tone-glass")).toBe("floating");
    expect(glass.attributes("data-tone-glass-surface")).toBe("true");
    expect(glass.attributes("data-tone-glass-radius")).toBe("lg");
    expect(glass.attributes("data-tone-glass-clarity")).toBeUndefined();

    const glassPill = mount(ToneGlass, {
      props: { tier: "floating", rounded: "pill", interactive: true },
      slots: { default: "Glass Pill" },
    });
    expect(glassPill.classes()).toContain("tone-glass-floating");
    expect(glassPill.classes()).toContain("tone-glass-interactive");
    expect(glassPill.attributes("data-tone-glass-clarity")).toBeUndefined();
    expect(glassPill.attributes("data-tone-glass-radius")).toBe("pill");

    const glassCompatMedia = mount(ToneGlass, {
      props: { media: true },
      slots: { default: "Compat Media" },
    });
    expect(glassCompatMedia.classes()).toContain("tone-glass-floating");
    expect(glassCompatMedia.classes()).not.toContain("tone-glass-media");
    expect(glassCompatMedia.attributes("data-tone-glass-surface")).toBe("true");
    expect(glassCompatMedia.attributes("data-tone-glass-clarity")).toBeUndefined();
    expect(glassCompatMedia.attributes("data-tone-glass-mode")).toBe("media");

    const glassBar = mount(ToneGlass, { props: { tier: "bar" }, slots: { default: "Top Bar" } });
    expect(glassBar.classes()).toContain("tone-glass-bar");
    expect(glassBar.classes()).not.toContain("tone-glass");
    expect(glassBar.attributes("data-tone-glass-surface")).toBe("true");
    expect(glassBar.attributes("data-tone-glass-clarity")).toBeUndefined();

    const collapse = mount(ToneCollapse, { props: { open: true }, slots: { default: "Expanded" } });
    expect(collapse.attributes("data-state")).toBe("open");
    expect(collapse.attributes("data-open")).toBe("true");
  });

  it("guards CJK IME composition on ToneInput and handles invalid state on ToneTextarea", async () => {
    const input = mount(ToneInput, { props: { modelValue: "中文" } });
    await input.trigger("keydown", { key: "Enter", isComposing: true });
    expect(input.emitted("submit")).toBeUndefined();
    await input.trigger("keydown", { key: "Enter", isComposing: false });
    expect(input.emitted("submit")?.[0]).toEqual(["中文"]);

    const ta = mount(ToneTextarea, { props: { modelValue: "hello", invalid: true } });
    expect(ta.attributes("aria-invalid")).toBe("true");
    expect(ta.attributes("data-invalid")).toBe("true");
  });

  it("handles keyboard navigation & WAI-ARIA states on interactive Vue primitives", async () => {
    const tabs = mount(ToneTabs, {
      props: {
        modelValue: "one",
        items: [
          { value: "one", label: "One" },
          { value: "two", label: "Two" },
        ],
      },
    });
    const triggers = tabs.findAll('[role="tab"]');
    expect(triggers[0]!.attributes("data-state")).toBe("active");
    await triggers[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(tabs.emitted("update:modelValue")?.[0]).toEqual(["two"]);

    const acc = mount(ToneAccordion, {
      props: { items: [{ value: "a", title: "Alpha", content: "Body A" }] },
    });
    await acc.find(".tone-accordion-trigger").trigger("click");
    expect(acc.find(".tone-accordion-item").attributes("data-state")).toBe("open");

    const sw = mount(ToneSwitch, { props: { modelValue: false } });
    expect(sw.attributes("data-state")).toBe("unchecked");
    await sw.trigger("click");
    expect(sw.emitted("update:modelValue")?.[0]).toEqual([true]);

    const cb = mount(ToneCheckbox, { props: { modelValue: false, label: "Agree" } });
    await cb.find('[role="checkbox"]').trigger("click");
    expect(cb.emitted("update:modelValue")?.[0]).toEqual([true]);

    const sel = mount(ToneSelect, {
      props: {
        modelValue: "vue",
        options: [
          { value: "react", label: "React" },
          { value: "vue", label: "Vue" },
        ],
      },
    });
    await sel.find('[role="combobox"]').trigger("click");
    expect(sel.find('[role="listbox"]').exists()).toBe(true);
    await sel.findAll('[role="option"]')[0]!.trigger("click");
    expect(sel.emitted("update:modelValue")?.[0]).toEqual(["react"]);

    const dlg = mount(ToneDialog, {
      props: { open: true, title: "Confirm" },
      slots: { default: "Dialog body" },
      attachTo: document.body,
    });
    const dialogEl = document.body.querySelector('[role="dialog"]');
    expect(dialogEl?.getAttribute("data-state")).toBe("open");
    expect(dialogEl?.getAttribute("aria-modal")).toBe("true");
    expect(dialogEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(dialogEl?.querySelector(".tone-overlay-close svg")).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(dlg.emitted("update:open")?.[0]).toEqual([false]);
    dlg.unmount();

    const pop = mount(TonePopover, {
      props: { side: "top" },
      slots: { trigger: "<button>Trigger</button>", default: "Popover content" },
    });
    await pop.find("button").trigger("click");
    const popContent = pop.find(".tone-popover-content");
    expect(popContent.attributes("data-state")).toBe("open");
    expect(popContent.attributes("data-side")).toBe("top");
    expect(popContent.attributes("data-tone-glass")).toBe("floating");

    const tip = mount(ToneTooltip, {
      props: { content: "Help text", side: "bottom" },
      slots: { default: "<button type='button'>Hover</button>" },
    });
    await tip.trigger("mouseenter");
    const tipEl = tip.find('[role="tooltip"]');
    expect(tipEl.text()).toBe("Help text");
    expect(tipEl.attributes("data-side")).toBe("bottom");
    expect(tipEl.attributes("style")).not.toContain("transform");
  });

  it("supports high-frequency navigation, form, and overlay Vue 3 adapters (Breadcrumb, Pagination, SegmentedControl, Slider, Sheet, Drawer, DropdownMenu, Toaster)", async () => {
    const bc = mount(ToneBreadcrumb, {
      props: { items: [{ label: "Home", href: "/" }, { label: "Components" }] },
    });
    expect(bc.find('[aria-current="page"]').text()).toBe("Components");

    const pag = mount(TonePagination, { props: { page: 2, totalPages: 4 } });
    expect(pag.find('[aria-current="page"]').text()).toBe("2");
    expect(pag.findAll(".tone-pagination-nav svg")).toHaveLength(2);
    expect(pag.text()).not.toContain("←");
    expect(pag.text()).not.toContain("→");
    await pag.findAll(".tone-pagination-item")[3]!.trigger("click");
    expect(pag.emitted("update:page")?.[0]).toEqual([3]);

    const pagLong = mount(TonePagination, { props: { page: 6, totalPages: 12 } });
    expect(pagLong.findAll(".tone-pagination-ellipsis")).toHaveLength(2);

    const seg = mount(ToneSegmentedControl, {
      props: {
        modelValue: "compact",
        options: [
          { value: "compact", label: "Compact" },
          { value: "default", label: "Default" },
        ],
      },
    });
    expect(seg.attributes("data-tone-indicator")).toBe("ready");
    expect(seg.attributes("style")).toContain("--tone-indicator-opacity: 1");
    await seg.findAll('[role="radio"]')[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(seg.emitted("update:modelValue")?.[0]).toEqual(["default"]);

    const slider = mount(ToneSlider, { props: { modelValue: 40, min: 0, max: 100 } });
    expect(slider.find('input[type="range"]').attributes("aria-valuenow")).toBe("40");
    expect(slider.find(".tone-slider-track").exists()).toBe(true);
    expect(slider.find(".tone-slider-thumb").exists()).toBe(true);

    const menu = mount(ToneDropdownMenu, {
      props: {
        triggerLabel: "Actions",
        items: [
          { id: "copy", label: "Copy" },
          { id: "delete", label: "Delete", tone: "destructive" },
        ],
      },
    });
    expect(menu.find("button").attributes("data-variant")).toBe("secondary");
    await menu.find("button").trigger("click");
    const menuEl = menu.find('[role="menu"]');
    expect(menuEl.exists()).toBe(true);
    expect(menuEl.classes()).toContain("tone-popup-motion");
    expect(menuEl.attributes("data-tone-glass")).toBe("floating");
    expect(menuEl.attributes("style")).toContain("--tone-z-popover, 60");
    const deleteItem = menu.findAll('[role="menuitem"]')[1]!;
    expect(deleteItem.attributes("data-tone")).toBe("destructive");
    await deleteItem.trigger("click");
    expect(menu.emitted("select")?.[0]).toEqual(["delete"]);

    const sheet = mount(ToneSheet, {
      props: { open: true, title: "Inspector", side: "right" },
      attachTo: document.body,
    });
    const sheetEl = document.body.querySelector('.tone-sheet-content[data-side="right"]');
    expect(sheetEl).not.toBeNull();
    expect(sheetEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(sheetEl?.querySelector(".tone-overlay-close svg")).not.toBeNull();
    expect(sheetEl?.textContent).not.toContain("✕");
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(sheet.emitted("update:open")?.[0]).toEqual([false]);
    sheet.unmount();

    const drawer = mount(ToneDrawer, {
      props: { open: true, title: "Mobile Drawer" },
      attachTo: document.body,
    });
    const drawerEl = document.body.querySelector(".tone-drawer-content");
    expect(drawerEl).not.toBeNull();
    expect(drawerEl?.getAttribute("data-tone-glass")).toBe("floating");
    expect(drawerEl?.querySelector(".tone-overlay-close svg")).not.toBeNull();
    expect(drawerEl?.textContent).not.toContain("✕");
    drawer.unmount();

    const toaster = mount(ToneToaster, {
      props: {
        toasts: [{ id: "t1", title: "Deployed", description: "Version live", variant: "success" }],
      },
    });
    const toastEl = toaster.find('[role="status"]');
    expect(toastEl.attributes("data-variant")).toBe("success");
    expect(toastEl.attributes("data-tone-glass")).toBe("floating");
    expect(toaster.find(".tone-overlay-close svg").exists()).toBe(true);
    expect(toaster.text()).not.toContain("✕");
    await toaster.find("button").trigger("click");
    expect(toaster.emitted("dismiss")?.[0]).toEqual(["t1"]);
  });

  it("enforces LIFO Escape, focus trap, scroll lock, and focus recovery on stacked Vue overlays", async () => {
    const launcher = document.createElement("button");
    launcher.textContent = "Launch";
    document.body.appendChild(launcher);
    launcher.focus();

    const dlg = mount(ToneDialog, {
      props: { open: true, title: "Outer Dialog" },
      slots: { default: '<button id="dlg-ok" type="button">OK</button>' },
      attachTo: document.body,
    });
    await nextTick();
    expect(document.body.style.overflow).toBe("hidden");

    const sheet = mount(ToneSheet, {
      props: { open: true, title: "Inner Sheet" },
      slots: { default: '<button id="sheet-act" type="button">Action</button>' },
      attachTo: document.body,
    });
    await nextTick();

    // First Escape closes ONLY the topmost Sheet, not the underlying Dialog
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })
    );
    expect(sheet.emitted("update:open")?.[0]).toEqual([false]);
    expect(dlg.emitted("update:open")).toBeUndefined();

    // Tab cycles inside active top overlay
    const sheetAction = document.getElementById("sheet-act")!;
    sheetAction.focus();
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Tab", bubbles: true, cancelable: true })
    );
    expect(
      document.body.querySelector(".tone-sheet-content")?.contains(document.activeElement)
    ).toBe(true);

    sheet.unmount();
    // Scroll lock remains held by still-open outer Dialog
    expect(document.body.style.overflow).toBe("hidden");

    // Second Escape now closes outer Dialog
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true })
    );
    expect(dlg.emitted("update:open")?.[0]).toEqual([false]);
    dlg.unmount();

    // Scroll lock released & focus restored to original launcher
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(launcher);
    launcher.remove();
  });

  it("guards ToneSelect empty options/disabled skipping/aria-activedescendant, ToneDropdownMenu arrows, TonePopover keyboard trigger, and WCAG 1.4.13 ToneTooltip", async () => {
    // 1. ToneSelect empty array & disabled skipping + aria-activedescendant
    const emptySel = mount(ToneSelect, { props: { options: [] } });
    await emptySel.find('[role="combobox"]').trigger("keydown", { key: "ArrowDown" });
    await emptySel.find('[role="combobox"]').trigger("keydown", { key: "ArrowDown" });
    expect(emptySel.find('[role="combobox"]').attributes("aria-activedescendant")).toBeUndefined();
    emptySel.unmount();

    const sel = mount(ToneSelect, {
      props: {
        options: [
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta", disabled: true },
          { value: "c", label: "Charlie" },
        ],
      },
    });
    const combo = sel.find('[role="combobox"]');
    await combo.trigger("keydown", { key: "ArrowDown" });
    const firstActive = combo.attributes("aria-activedescendant");
    expect(firstActive).toBeTruthy();
    // ArrowDown must skip disabled "b" and land on "c"
    await combo.trigger("keydown", { key: "ArrowDown" });
    const nextActive = combo.attributes("aria-activedescendant");
    expect(nextActive).not.toBe(firstActive);
    await combo.trigger("keydown", { key: "Enter" });
    expect(sel.emitted("update:modelValue")?.[0]).toEqual(["c"]);
    sel.unmount();

    // 2. ToneDropdownMenu ArrowDown/ArrowUp/Home/End navigation skipping disabled items
    const menu = mount(ToneDropdownMenu, {
      props: {
        items: [
          { id: "edit", label: "Edit" },
          { id: "locked", label: "Locked", disabled: true },
          { id: "delete", label: "Delete", tone: "destructive" },
        ],
      },
      attachTo: document.body,
    });
    await menu.find("button").trigger("keydown", { key: "ArrowDown" });
    await nextTick();
    const menuItems = menu.findAll('[role="menuitem"]');
    expect(document.activeElement).toBe(menuItems[0]!.element);
    await menu.find('[role="menu"]').trigger("keydown", { key: "ArrowDown" });
    expect(document.activeElement).toBe(menuItems[2]!.element);
    await menu.find('[role="menu"]').trigger("keydown", { key: "Home" });
    expect(document.activeElement).toBe(menuItems[0]!.element);
    menu.unmount();

    // 3. TonePopover makes non-button trigger keyboard-focusable and activatable
    const pop = mount(TonePopover, {
      slots: { trigger: "<span>Info label</span>", default: "Details" },
    });
    await nextTick();
    const triggerWrap = pop.find('[role="button"]');
    expect(triggerWrap.exists()).toBe(true);
    expect(triggerWrap.attributes("tabindex")).toBe("0");
    await triggerWrap.trigger("keydown", { key: "Enter" });
    expect(pop.find(".tone-popover-content").exists()).toBe(true);
    pop.unmount();

    // 4. ToneTooltip keeps tooltip hoverable (WCAG 1.4.13 — no pointer-events: none)
    const tip = mount(ToneTooltip, {
      props: { content: "Hoverable hint", side: "top" },
      slots: { default: "<button type='button'>Info</button>" },
    });
    await tip.trigger("mouseenter");
    const tipEl = tip.find('[role="tooltip"]');
    expect(tipEl.exists()).toBe(true);
    expect(tipEl.element.parentElement?.getAttribute("style")).not.toContain(
      "pointer-events: none"
    );
    tip.unmount();
  });

  it("preserves interruptible CSS exit transitions on Vue overlays, swipe direction attrs, and Tabs indicator tracker", async () => {
    // 1. ToneDialog keeps DOM mounted during CSS exit transition and supports rapid reopen interruption
    const dlg = mount(ToneDialog, {
      props: { open: true, title: "Animated Dialog" },
      slots: { default: "Body" },
      attachTo: document.body,
    });
    const dlgEl = document.body.querySelector<HTMLElement>(".tone-dialog-content")!;
    expect(dlgEl).not.toBeNull();
    dlgEl.style.transitionDuration = "120ms";

    await dlg.setProps({ open: false });
    await nextTick();
    // Still mounted in closed state while CSS exit transition runs (no overlay-no-exit flash)
    expect(document.body.querySelector(".tone-dialog-content")?.getAttribute("data-state")).toBe(
      "closed"
    );

    // Rapid reopen mid-exit cancels pending unmount (no overlay-rapid-stuck)
    await dlg.setProps({ open: true });
    await nextTick();
    dlgEl.dispatchEvent(new Event("transitionend"));
    await nextTick();
    expect(document.body.querySelector(".tone-dialog-content")?.getAttribute("data-state")).toBe(
      "open"
    );

    // Clean close finishes on transitionend
    await dlg.setProps({ open: false });
    await nextTick();
    dlgEl.dispatchEvent(new Event("transitionend"));
    await nextTick();
    expect(document.body.querySelector(".tone-dialog-content")).toBeNull();
    dlg.unmount();

    // 2. ToneSheet & ToneDrawer carry directional data-swipe-direction & CSS exit lifecycle
    const sheet = mount(ToneSheet, {
      props: { open: true, side: "left", title: "Left Sheet" },
      attachTo: document.body,
    });
    const sheetEl = document.body.querySelector<HTMLElement>(".tone-sheet-content")!;
    expect(sheetEl.getAttribute("data-swipe-direction")).toBe("left");
    sheetEl.style.transitionDuration = "160ms";
    await sheet.setProps({ open: false });
    await nextTick();
    expect(document.body.querySelector(".tone-sheet-content")?.getAttribute("data-state")).toBe(
      "closed"
    );
    sheetEl.dispatchEvent(new Event("transitionend"));
    await nextTick();
    expect(document.body.querySelector(".tone-sheet-content")).toBeNull();
    sheet.unmount();

    const drawer = mount(ToneDrawer, {
      props: { open: true, title: "Bottom Drawer" },
      attachTo: document.body,
    });
    const drawerEl = document.body.querySelector<HTMLElement>(".tone-drawer-content")!;
    expect(drawerEl.getAttribute("data-swipe-direction")).toBe("down");
    drawer.unmount();

    // 3. TonePopover waits for CSS transitionend before unmounting
    const pop = mount(TonePopover, {
      slots: { trigger: "<button type='button'>Open</button>", default: "Pop body" },
    });
    await pop.find("button").trigger("click");
    const popEl = pop.find(".tone-popover-content").element as HTMLElement;
    popEl.style.transitionDuration = "110ms";
    await pop.find("button").trigger("click");
    await nextTick();
    expect(pop.find(".tone-popover-content").exists()).toBe(true);
    expect(pop.find(".tone-popover-content").attributes("data-state")).toBe("closed");
    popEl.dispatchEvent(new Event("transitionend"));
    await nextTick();
    expect(pop.find(".tone-popover-content").exists()).toBe(false);
    pop.unmount();

    // 4. ToneTabs attaches sliding indicator CSS vars
    const tabs = mount(ToneTabs, {
      props: {
        modelValue: "a",
        items: [
          { value: "a", label: "Alpha" },
          { value: "b", label: "Beta" },
        ],
      },
    });
    const listEl = tabs.find(".tone-tabs-list").element as HTMLElement;
    expect(listEl.getAttribute("data-tone-indicator")).toBe("ready");
    expect(listEl.style.getPropertyValue("--tone-indicator-opacity")).toBe("1");
    tabs.unmount();
  });

  it("TonePopover avoids double-toggle with #trigger='{ toggle }' and keeps ARIA off generic span", async () => {
    const pop = mount(TonePopover, {
      slots: {
        trigger: `<template #trigger="{ open, toggle }">
          <button type="button" class="custom-trigger" @click="toggle">Toggle ({{ open }})</button>
        </template>`,
        default: "<div class='pop-inner'>Popover content</div>",
      },
    });
    await nextTick();

    const wrapperSpan = pop.find("span").element as HTMLElement;
    const triggerBtn = pop.find("button.custom-trigger").element as HTMLElement;

    // Generic <span> must NOT carry role, aria-expanded, or aria-controls when child is focusable
    expect(wrapperSpan.getAttribute("role")).toBeNull();
    expect(wrapperSpan.getAttribute("aria-expanded")).toBeNull();
    expect(wrapperSpan.getAttribute("aria-controls")).toBeNull();
    expect(triggerBtn.getAttribute("aria-expanded")).toBe("false");
    expect(triggerBtn.getAttribute("aria-controls")).toBeTruthy();

    // Clicking custom button calling toggle() must open once (not double-toggle back to closed)
    await pop.find("button.custom-trigger").trigger("click");
    await nextTick();
    expect(pop.find(".tone-popover-content").exists()).toBe(true);
    expect(triggerBtn.getAttribute("aria-expanded")).toBe("true");

    // Clicking again closes once
    await pop.find("button.custom-trigger").trigger("click");
    await nextTick();
    expect(triggerBtn.getAttribute("aria-expanded")).toBe("false");
    pop.unmount();
  });

  it("useToneOverlayStack filters hidden ancestors and shares Symbol.for scroll lock counter", () => {
    const container = document.createElement("div");
    container.innerHTML = `
      <button id="visible-btn">Visible</button>
      <div hidden><button id="hidden-ancestor-btn">Hidden</button></div>
      <div inert><button id="inert-ancestor-btn">Inert</button></div>
      <div aria-hidden="true"><button id="aria-hidden-btn">AriaHidden</button></div>
      <div style="display: none"><button id="display-none-btn">DisplayNone</button></div>
    `;
    document.body.appendChild(container);
    const focusables = getFocusables(container);
    expect(focusables.map((el) => el.id)).toEqual(["visible-btn"]);
    container.remove();

    // Shared document-level Symbol.for("tone.overlay.scrollLock") counter
    document.body.style.overflow = "auto";
    lockBodyScroll(document);
    expect(document.body.style.overflow).toBe("hidden");
    const sharedKey = Symbol.for("tone.overlay.scrollLock");
    const state = (document as unknown as Record<symbol, { count: number; prevOverflow: string }>)[
      sharedKey
    ];
    expect(state?.count).toBe(1);
    unlockBodyScroll(document);
    expect(document.body.style.overflow).toBe("auto");
  });

  it("blocks unsafe hrefs in ToneBreadcrumb, makes ToneField controlId reactive, resets ToneAlert dismissed, and honors defaultPrevented on Escape", async () => {
    const bc = mount(ToneBreadcrumb, {
      props: {
        items: [
          { label: "Evil", href: "javascript:alert(1)" },
          { label: "Safe", href: "https://example.com\r\n/ok" },
          { label: "Current" },
        ],
      },
    });
    const links = bc.findAll("a");
    expect(links).toHaveLength(1);
    expect(links[0]!.attributes("href")).toBe("https://example.com/ok");
    bc.unmount();

    const field = mount(ToneField, {
      props: { id: "first-id", label: "Name" },
      slots: { default: '<input type="text" />' },
    });
    expect(field.find("label").attributes("for")).toBe("first-id");
    await field.setProps({ id: "second-id" });
    expect(field.find("label").attributes("for")).toBe("second-id");
    field.unmount();

    const alert = mount(ToneAlert, {
      props: { title: "First warning", tone: "warning", dismissible: true },
    });
    await alert.find("button").trigger("click");
    expect(alert.find(".tone-alert").exists()).toBe(false);
    await alert.setProps({ title: "New warning" });
    expect(alert.find(".tone-alert").exists()).toBe(true);
    alert.unmount();

    // Shared overlay stack key honors e.defaultPrevented
    const dlg = mount(ToneDialog, {
      props: { open: true, title: "Prevented Esc" },
      attachTo: document.body,
    });
    await nextTick();
    const esc = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    esc.preventDefault();
    document.dispatchEvent(esc);
    expect(dlg.emitted("update:open")).toBeUndefined();
    dlg.unmount();
  });

  it("renders ToneColorPicker, opens popover, switches HEX/RGB/OKLCH formats, and emits updated values", async () => {
    const picker = mount(ToneColorPicker, {
      props: {
        modelValue: "#F76B15",
        defaultFormat: "hex",
        showAlpha: false,
      },
      attachTo: document.body,
    });

    const trigger = picker.find(".tone-color-picker-trigger");
    expect(trigger.text()).toContain("#F76B15");

    await trigger.trigger("click");
    await nextTick();

    const radios = picker.findAll('[role="radio"]');
    expect(radios).toHaveLength(3);
    expect(radios[0]!.attributes("aria-checked")).toBe("true");

    await radios[1]!.trigger("click");
    await nextTick();
    expect(radios[1]!.attributes("aria-checked")).toBe("true");
    expect(trigger.text()).toContain("rgb(247, 107, 21)");
    expect(picker.emitted("update:format")?.[0]).toEqual(["rgb"]);

    await radios[2]!.trigger("click");
    await nextTick();
    expect(radios[2]!.attributes("aria-checked")).toBe("true");
    expect(trigger.text()).toMatch(/^oklch\(/);

    const input = picker.find<HTMLInputElement>(".tone-color-picker-input");
    await input.setValue("#0B7FFF");
    await input.trigger("keydown.enter");
    await nextTick();

    const emitted = picker.emitted("update:modelValue");
    expect(emitted).toBeTruthy();
    expect(emitted![emitted!.length - 1]![0]).toMatch(/^oklch\(/);

    // Single-format restriction hides format switcher cleanly
    const single = mount(ToneColorPicker, {
      props: {
        modelValue: "#F76B15",
        formats: ["hex"],
      },
      attachTo: document.body,
    });
    await single.find(".tone-color-picker-trigger").trigger("click");
    await nextTick();
    expect(single.findAll('[role="radio"]')).toHaveLength(0);

    picker.unmount();
    single.unmount();
  });

  it("guards CJK IME composition on ToneTextarea/ToneColorPicker/ToneSelect, supports pill/touch contracts, and exposes close on Drawer/Sheet footers", async () => {
    // 1. ToneTextarea CJK IME guard on Cmd/Ctrl+Enter and submitOnEnter
    const ta = mount(ToneTextarea, { props: { modelValue: "你好", submitOnEnter: true } });
    await ta.trigger("keydown", { key: "Enter", isComposing: true });
    expect(ta.emitted("submit")).toBeUndefined();
    await ta.trigger("keydown", { key: "Enter", metaKey: true, isComposing: true });
    expect(ta.emitted("submit")).toBeUndefined();
    await ta.trigger("keydown", { key: "Enter", shiftKey: true, isComposing: false });
    expect(ta.emitted("submit")).toBeUndefined();
    await ta.trigger("keydown", { key: "Enter", isComposing: false });
    expect(ta.emitted("submit")?.[0]).toEqual(["你好"]);
    ta.unmount();

    // 2. ToneColorPicker CJK IME guard on Enter + popup motion class
    const picker = mount(ToneColorPicker, {
      props: { modelValue: "#F76B15", defaultFormat: "hex", showAlpha: false },
      attachTo: document.body,
    });
    await picker.find(".tone-color-picker-trigger").trigger("click");
    await nextTick();
    expect(picker.find(".tone-color-picker-popover").classes()).toContain("tone-popup-motion");
    const colorInput = picker.find<HTMLInputElement>(".tone-color-picker-input");
    await colorInput.setValue("#00AAFF");
    await colorInput.trigger("keydown", { key: "Enter", isComposing: true });
    expect(picker.emitted("update:modelValue")).toBeUndefined();
    await colorInput.trigger("keydown", { key: "Enter", isComposing: false });
    expect(picker.emitted("update:modelValue")?.[0]).toEqual(["#00AAFF"]);
    picker.unmount();

    // 3. ToneSelect size, invalid, id & CJK IME guard
    const sel = mount(ToneSelect, {
      props: {
        id: "region-select",
        size: "lg",
        invalid: true,
        options: [
          { value: "tokyo", label: "Tokyo" },
          { value: "kyoto", label: "Kyoto" },
        ],
      },
    });
    const combo = sel.find('[role="combobox"]');
    expect(combo.attributes("id")).toBe("region-select");
    expect(combo.attributes("data-size")).toBe("lg");
    expect(combo.attributes("aria-invalid")).toBe("true");
    await combo.trigger("keydown", { key: "Enter", isComposing: true });
    expect(sel.find('[role="listbox"]').exists()).toBe(false);
    sel.unmount();

    // 4. ToneDrawer footer receives :close slot prop and dismisses on Esc
    const drawer = mount(ToneDrawer, {
      props: { open: true, title: "Settings" },
      slots: {
        footer: `<template #footer="{ close }"><button class="drawer-cancel" @click="close">Cancel</button></template>`,
      },
      attachTo: document.body,
    });
    await nextTick();
    const cancelBtn = document.body.querySelector<HTMLButtonElement>(".drawer-cancel");
    expect(cancelBtn).not.toBeNull();
    cancelBtn!.click();
    await nextTick();
    expect(drawer.emitted("update:open")?.[0]).toEqual([false]);
    drawer.unmount();

    // 5. ToneToaster supports Forgiving Recovery Undo action
    const toaster = mount(ToneToaster, {
      props: {
        toasts: [{ id: "undo-1", title: "Removed stop", actionLabel: "Undo" }],
      },
    });
    await toaster.find('button[data-variant="ghost"]').trigger("click");
    expect(toaster.emitted("action")?.[0]).toEqual(["undo-1"]);
    toaster.unmount();
  });

  it("supports ToneSkeleton variant, rounded, and staggered text lines parity", () => {
    const def = mount(ToneSkeleton);
    expect(def.classes()).toContain("tone-skeleton");
    expect(def.attributes("data-slot")).toBe("skeleton");
    expect(def.attributes("data-variant")).toBe("default");
    expect(def.attributes("aria-hidden")).toBe("true");
    expect(def.attributes("style")).toContain("width: 100%");
    expect(def.attributes("style")).toContain("height: 1rem");
    def.unmount();

    const fullDefault = mount(ToneSkeleton, { props: { rounded: "full" } });
    expect(fullDefault.attributes("data-variant")).toBe("pill");
    expect(fullDefault.attributes("style")).toContain("border-radius: var(--tone-radius-pill)");
    fullDefault.unmount();

    const pill = mount(ToneSkeleton, {
      props: { variant: "pill", width: "5rem", height: "1.5rem" },
    });
    expect(pill.attributes("data-variant")).toBe("pill");
    expect(pill.attributes("style")).toContain("width: 5rem");
    expect(pill.attributes("style")).toContain("height: 1.5rem");
    pill.unmount();

    const circle = mount(ToneSkeleton, {
      props: { variant: "circle", width: "2.5rem", height: "2.5rem" },
    });
    expect(circle.attributes("data-variant")).toBe("circle");
    expect(circle.attributes("style")).not.toContain("border-radius");
    circle.unmount();

    const text = mount(ToneSkeleton, { props: { variant: "text", lines: 12 } });
    expect(text.attributes("data-slot")).toBe("skeleton");
    expect(text.attributes("data-variant")).toBe("text");
    expect(text.attributes("aria-hidden")).toBe("true");
    const bars = text.findAll(".tone-skeleton");
    expect(bars).toHaveLength(8);
    expect(bars[0]!.attributes("style")).toContain("--tone-skel-delay: 0ms");
    expect(bars[1]!.attributes("style")).toContain("--tone-skel-delay: 90ms");
    expect(bars[5]!.attributes("style")).toContain("--tone-skel-delay: 450ms");
    expect(bars[7]!.attributes("style")).toContain("--tone-skel-delay: 450ms");
    expect(bars[7]!.attributes("style")).toContain("width: 75%");
    text.unmount();

    const oneLine = mount(ToneSkeleton, { props: { variant: "text", lines: 0 } });
    const singleBars = oneLine.findAll(".tone-skeleton");
    expect(singleBars).toHaveLength(1);
    expect(singleBars[0]!.attributes("style")).toContain("width: 100%");
    oneLine.unmount();
  });

  it("maintains React Rounds 1-4 cross-framework prop & data-* parity across Button, Input, Textarea, Select, Switch, Separator & Kbd", () => {
    const iconXs = mount(ToneButton, { props: { size: "icon-xs" }, slots: { default: "+" } });
    expect(iconXs.attributes("data-size")).toBe("icon-xs");
    expect(iconXs.classes()).toContain("tone-press-icon");
    iconXs.unmount();

    const softInput = mount(ToneInput, { props: { size: "sm", surface: "soft" } });
    expect(softInput.attributes("data-size")).toBe("sm");
    expect(softInput.attributes("data-surface")).toBe("soft");
    softInput.unmount();

    const underlineTa = mount(ToneTextarea, { props: { size: "lg", surface: "underline" } });
    expect(underlineTa.attributes("data-size")).toBe("lg");
    expect(underlineTa.attributes("data-surface")).toBe("underline");
    underlineTa.unmount();

    const softSelect = mount(ToneSelect, {
      props: {
        size: "sm",
        surface: "soft",
        options: [{ value: "a", label: "Alpha" }],
      },
    });
    expect(softSelect.find(".tone-select-trigger").attributes("data-surface")).toBe("soft");
    softSelect.unmount();

    const successSwitch = mount(ToneSwitch, {
      props: { modelValue: true, size: "sm", tone: "success" },
    });
    expect(successSwitch.attributes("data-tone")).toBe("success");
    expect(successSwitch.attributes("data-size")).toBe("sm");
    successSwitch.unmount();

    const fadeSep = mount(ToneSeparator, { props: { variant: "fade" } });
    expect(fadeSep.attributes("data-variant")).toBe("fade");
    fadeSep.unmount();

    const solidKbd = mount(ToneKbd, {
      props: { variant: "solid", size: "md" },
      slots: { default: "⌘K" },
    });
    expect(solidKbd.attributes("data-variant")).toBe("solid");
    expect(solidKbd.attributes("data-size")).toBe("md");
    solidKbd.unmount();
  });

  it("enforces Round 6 Vue parity: interactive Card IME/keyboard activation, ScrollArea inset focus, RTL logical overlay anchors & Sheet logical sides", async () => {
    // 1. ToneCard interactive focus + Enter/Space click activation + CJK IME suppression
    let cardClicks = 0;
    const card = mount(ToneCard, {
      props: { interactive: true },
      attrs: {
        onClick: () => {
          cardClicks += 1;
        },
      },
      slots: { default: "Interactive card" },
    });
    expect(card.classes()).toContain("tone-focus");
    expect(card.attributes("tabindex")).toBe("0");

    // Composing Enter must NOT trigger click
    const composingEnter = new KeyboardEvent("keydown", {
      key: "Enter",
      isComposing: true,
      bubbles: true,
      cancelable: true,
    });
    card.element.dispatchEvent(composingEnter);
    expect(cardClicks).toBe(0);

    const key229Space = new KeyboardEvent("keydown", {
      key: " ",
      bubbles: true,
      cancelable: true,
    });
    Object.defineProperty(key229Space, "keyCode", { value: 229 });
    card.element.dispatchEvent(key229Space);
    expect(cardClicks).toBe(0);

    // Real Enter triggers click
    card.element.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true })
    );
    expect(cardClicks).toBe(1);
    card.unmount();

    // 2. ToneScrollArea carries tabindex="0" + tone-focus + tone-focus-inset
    const scrollArea = mount(ToneScrollArea, { slots: { default: "Scrollable body" } });
    expect(scrollArea.attributes("tabindex")).toBe("0");
    expect(scrollArea.classes()).toContain("tone-focus");
    expect(scrollArea.classes()).toContain("tone-focus-inset");
    scrollArea.unmount();

    // 3. ToneDropdownMenu & TonePopover use logical insetInlineStart/insetInlineEnd
    const menu = mount(ToneDropdownMenu, {
      props: { items: [{ id: "a", label: "Alpha" }] },
    });
    await menu.find("button").trigger("click");
    await nextTick();
    const menuStyle = menu.find('[role="menu"]').attributes("style") ?? "";
    expect(menuStyle).toMatch(/inset-inline-(?:start|end):\s*0/);
    expect(menuStyle).not.toMatch(/(?:^|;\s*)(?:left|right):\s*0/);
    menu.unmount();

    const pop = mount(TonePopover, {
      props: { side: "bottom", triggerLabel: "Open popover" },
      slots: { default: "Body" },
    });
    await pop.find("button").trigger("click");
    await nextTick();
    const popStyle =
      pop.find(".tone-popover-content").element.parentElement?.getAttribute("style") ?? "";
    expect(popStyle).toMatch(/inset-inline-(?:start|end):\s*0/);
    pop.unmount();

    const picker = mount(ToneColorPicker, {
      props: { modelValue: "#006fca", side: "bottom" },
    });
    await picker.find(".tone-color-picker-trigger").trigger("click");
    await nextTick();
    const pickerStyle = picker.find(".tone-color-picker-popover").attributes("style") ?? "";
    expect(pickerStyle).toMatch(/inset-inline-(?:start|end):\s*0/);
    picker.unmount();

    // 4. ToneSheet supports logical side="start" / side="end"
    const sheet = mount(ToneSheet, {
      props: { open: true, side: "end", title: "RTL Sheet" },
      slots: { default: "Sheet body" },
    });
    await nextTick();
    const sheetEl = document.body.querySelector<HTMLElement>(
      '.tone-sheet-content[data-side="end"]'
    );
    expect(sheetEl).not.toBeNull();
    sheet.unmount();
  });
});
