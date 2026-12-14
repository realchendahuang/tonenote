// @vitest-environment happy-dom
import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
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
  ToneDialog,
  ToneDrawer,
  ToneDropdownMenu,
  ToneField,
  ToneGlass,
  ToneInput,
  ToneMeter,
  TonePagination,
  TonePopover,
  ToneProgress,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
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
      props: { variant: "subtle", radius: "xl", interactive: true },
      slots: { header: "Settings", default: "Body copy" },
    });
    expect(card.classes()).toContain("tone-card");
    expect(card.attributes("data-variant")).toBe("subtle");
    expect(card.attributes("data-radius")).toBe("xl");
    expect(card.attributes("data-interactive")).toBe("true");

    const badge = mount(ToneBadge, {
      props: { variant: "success", dot: true },
      slots: { default: "Live" },
    });
    expect(badge.attributes("data-variant")).toBe("success");
    expect(badge.find(".tone-badge-dot").exists()).toBe(true);

    const alert = mount(ToneAlert, {
      props: { variant: "destructive", title: "Failed", dismissible: true },
      slots: { default: "Retry later" },
    });
    expect(alert.attributes("role")).toBe("alert");
    expect(alert.attributes("data-variant")).toBe("destructive");

    const callout = mount(ToneCallout, {
      props: { variant: "info", title: "Note" },
      slots: { default: "Detail" },
    });
    expect(callout.attributes("role")).toBe("note");

    const banner = mount(ToneBanner, {
      props: { variant: "warning" },
      slots: { default: "Maintenance" },
    });
    expect(banner.attributes("role")).toBe("region");

    const field = mount(ToneField, {
      props: { label: "Email", error: "Invalid address" },
      slots: { default: "<input class='tone-input' />" },
    });
    expect(field.find(".tone-field-error").text()).toBe("Invalid address");

    const progress = mount(ToneProgress, { props: { value: 65, max: 100, variant: "accent" } });
    expect(progress.attributes("role")).toBe("progressbar");
    expect(progress.attributes("aria-valuenow")).toBe("65");

    const meter = mount(ToneMeter, { props: { value: 40, min: 0, max: 100 } });
    expect(meter.attributes("role")).toBe("meter");

    const glass = mount(ToneGlass, { props: { tier: "floating" }, slots: { default: "Overlay" } });
    expect(glass.attributes("data-tone-glass")).toBe("floating");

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
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(dlg.emitted("update:open")?.[0]).toEqual([false]);
    dlg.unmount();

    const pop = mount(TonePopover, {
      slots: { trigger: "<button>Trigger</button>", default: "Popover content" },
    });
    await pop.find("button").trigger("click");
    expect(pop.find(".tone-popover-content").attributes("data-state")).toBe("open");

    const tip = mount(ToneTooltip, {
      props: { content: "Help text" },
      slots: { default: "<button type='button'>Hover</button>" },
    });
    await tip.trigger("mouseenter");
    expect(tip.find('[role="tooltip"]').text()).toBe("Help text");
  });

  it("supports high-frequency navigation, form, and overlay Vue 3 adapters (Breadcrumb, Pagination, SegmentedControl, Slider, Sheet, Drawer, DropdownMenu, Toaster)", async () => {
    const bc = mount(ToneBreadcrumb, {
      props: { items: [{ label: "Home", href: "/" }, { label: "Components" }] },
    });
    expect(bc.find('[aria-current="page"]').text()).toBe("Components");

    const pag = mount(TonePagination, { props: { page: 2, totalPages: 4 } });
    expect(pag.find('[aria-current="page"]').text()).toBe("2");
    await pag.findAll(".tone-pagination-item")[3]!.trigger("click");
    expect(pag.emitted("update:page")?.[0]).toEqual([3]);

    const seg = mount(ToneSegmentedControl, {
      props: {
        modelValue: "compact",
        options: [
          { value: "compact", label: "Compact" },
          { value: "default", label: "Default" },
        ],
      },
    });
    await seg.findAll('[role="radio"]')[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(seg.emitted("update:modelValue")?.[0]).toEqual(["default"]);

    const slider = mount(ToneSlider, { props: { modelValue: 40, min: 0, max: 100 } });
    expect(slider.find('input[type="range"]').attributes("aria-valuenow")).toBe("40");

    const menu = mount(ToneDropdownMenu, {
      props: {
        triggerLabel: "Actions",
        items: [
          { id: "copy", label: "Copy" },
          { id: "delete", label: "Delete", tone: "danger" },
        ],
      },
    });
    await menu.find("button").trigger("click");
    expect(menu.find('[role="menu"]').exists()).toBe(true);
    await menu.findAll('[role="menuitem"]')[1]!.trigger("click");
    expect(menu.emitted("select")?.[0]).toEqual(["delete"]);

    const sheet = mount(ToneSheet, {
      props: { open: true, title: "Inspector", side: "right" },
      attachTo: document.body,
    });
    expect(document.body.querySelector('.tone-sheet-content[data-side="right"]')).not.toBeNull();
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(sheet.emitted("update:open")?.[0]).toEqual([false]);
    sheet.unmount();

    const drawer = mount(ToneDrawer, {
      props: { open: true, title: "Mobile Drawer" },
      attachTo: document.body,
    });
    expect(document.body.querySelector(".tone-drawer-content")).not.toBeNull();
    drawer.unmount();

    const toaster = mount(ToneToaster, {
      props: {
        toasts: [{ id: "t1", title: "Deployed", description: "Version live", variant: "success" }],
      },
    });
    expect(toaster.find('[role="status"]').attributes("data-variant")).toBe("success");
    await toaster.find("button").trigger("click");
    expect(toaster.emitted("dismiss")?.[0]).toEqual(["t1"]);
  });
});
