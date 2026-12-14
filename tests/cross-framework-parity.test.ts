// @vitest-environment happy-dom
(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
import { ToneAlert as ReactToneAlert } from "@registry/systems/brands/tone/modules/ui/alert";
import { ToneBadge as ReactToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton as ReactToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCard as ReactToneCard } from "@registry/systems/brands/tone/modules/ui/card";
import { mount } from "@vue/test-utils";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import { ToneAlert, ToneBadge, ToneButton, ToneCard } from "../packages/vue/src/index.ts";

function renderReactElement(element: React.ReactElement): {
  container: HTMLDivElement;
  unmount: () => void;
} {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(element);
  });
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
}

describe("Cross-Framework Tone DOM Contract v1 Parity (React 19 vs Vue 3 vs Vanilla HTML)", () => {
  it("emits identical data-variant, data-size, data-loading, and ARIA attributes across React, Vue 3, and HTML", () => {
    // 1. Button parity
    const vueBtn = mount(ToneButton, {
      props: { variant: "destructive", size: "sm", loading: true },
      slots: { default: "Delete" },
    });
    const reactBtn = renderReactElement(
      React.createElement(
        ReactToneButton,
        { variant: "destructive", size: "sm", loading: true },
        "Delete"
      )
    );
    const reactBtnEl = reactBtn.container.querySelector("button")!;
    const htmlBtn = document.createElement("button");
    htmlBtn.className = "tone-btn";
    htmlBtn.dataset.variant = "destructive";
    htmlBtn.dataset.size = "sm";
    htmlBtn.dataset.loading = "true";
    htmlBtn.setAttribute("aria-busy", "true");

    for (const el of [vueBtn.element, reactBtnEl, htmlBtn]) {
      expect(el.getAttribute("data-variant")).toBe("destructive");
      expect(el.getAttribute("data-size")).toBe("sm");
      expect(el.getAttribute("data-loading")).toBe("true");
      expect(el.getAttribute("aria-busy")).toBe("true");
    }
    reactBtn.unmount();

    // 2. Card parity
    const vueCard = mount(ToneCard, {
      props: { variant: "subtle", radius: "lg", interactive: true },
    });
    const reactCard = renderReactElement(
      React.createElement(
        ReactToneCard,
        { variant: "subtle", radius: "lg", interactive: true },
        "Hi"
      )
    );
    const reactCardEl = reactCard.container.firstElementChild!;
    for (const el of [vueCard.element, reactCardEl]) {
      expect(el.getAttribute("data-variant")).toBe("subtle");
      expect(el.getAttribute("data-radius")).toBe("lg");
      expect(el.getAttribute("data-interactive")).toBe("true");
    }
    reactCard.unmount();

    // 3. Badge & Alert parity (Iconic 1.5px Stroke + Calm Warm-Sand Notice Paper)
    const vueBadge = mount(ToneBadge, { props: { tone: "info" }, slots: { default: "Beta" } });
    const reactBadge = renderReactElement(
      React.createElement(ReactToneBadge, { tone: "info" }, "Beta")
    );
    const reactBadgeEl = reactBadge.container.firstElementChild!;
    expect(vueBadge.element.getAttribute("data-tone")).toBe("info");
    expect(reactBadgeEl.getAttribute("data-tone")).toBe("info");
    expect(vueBadge.element.getAttribute("data-iconic")).toBe("true");
    expect(reactBadgeEl.getAttribute("data-iconic")).toBe("true");
    expect(vueBadge.element.querySelector(".tone-badge-icon svg")).not.toBeNull();
    expect(reactBadgeEl.querySelector(".tone-badge-icon svg")).not.toBeNull();
    reactBadge.unmount();

    const vueAlert = mount(ToneAlert, {
      props: { tone: "destructive" },
      slots: { default: "Err" },
    });
    const reactAlert = renderReactElement(
      React.createElement(ReactToneAlert, { tone: "destructive" }, "Err")
    );
    expect(vueAlert.element.getAttribute("role")).toBe("alert");
    expect(reactAlert.container.firstElementChild!.getAttribute("role")).toBe("alert");
    expect(vueAlert.element.getAttribute("data-tone")).toBe("destructive");
    expect(reactAlert.container.firstElementChild!.getAttribute("data-tone")).toBe("destructive");
    reactAlert.unmount();
  });
});
