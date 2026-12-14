// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
  applySpecPatch,
  applySpecPatches,
  createToneRegistry,
  defineToneCatalog,
  evaluateVisibility,
  parseSpecPatchLines,
  toneCatalog,
  toneRegistry,
  ToneSpecRenderer,
  useToneSpecStream,
  type ToneSpec,
  type ToneStateChange,
  type ToneValidationViolation,
} from "./index.ts";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// happy-dom v21's WAAPI Animation.cancel() rejects unobserved `finished` promises with AbortError
// on motion/react exit animations (e.g. ToneInput clearable button). Removing the partial stub
// matches apps/web/src/__tests__/tone-interactions.test.tsx so motion/react uses deterministic RAF.
const originalAnimateDescriptor =
  typeof Element !== "undefined"
    ? Object.getOwnPropertyDescriptor(Element.prototype, "animate")
    : undefined;

beforeAll(() => {
  if (typeof Element !== "undefined") {
    Object.defineProperty(Element.prototype, "animate", {
      configurable: true,
      writable: true,
      value: undefined,
    });
  }
});

afterAll(() => {
  if (typeof Element !== "undefined" && originalAnimateDescriptor) {
    Object.defineProperty(Element.prototype, "animate", originalAnimateDescriptor);
  }
});

function setNativeInputValue(input: HTMLInputElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value");
  descriptor?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));
}

describe("tone-json-render: catalog, prompt, real Tone UI renderer & security", () => {
  let container: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => {
      root.unmount();
    });
    container.remove();
  });

  describe("1. defineToneCatalog & catalog.prompt()", () => {
    it("generates constrained LLM system prompt directly from toneCatalog schema & scenarios", () => {
      const prompt = toneCatalog.prompt();

      expect(prompt).toContain("Tone UI Generative Catalog (v12.0.0)");
      expect(prompt).toContain("### Card");
      expect(prompt).toContain("### Button");
      expect(prompt).toContain("### Input");
      expect(prompt).toContain("### Switch");
      expect(prompt).toContain("### Select");
      expect(prompt).toContain("### Alert");
      expect(prompt).toContain("### Badge");
      expect(prompt).toContain("### Separator");
      expect(prompt).toContain("When to use:");
      expect(prompt).toContain('"destructive"');
      expect(prompt).toContain('"subtle"');
      expect(prompt).toContain("### setState");
      expect(prompt).toContain("### submitForm");
      expect(prompt).toContain("### trackChange");
      expect(prompt).toContain("$bindState");
      expect(prompt).toContain("RFC 6902");
      expect(prompt).toContain("dangerouslySetInnerHTML");

      const jsonSchema = toneCatalog.toJsonSchema();
      expect(Object.keys(jsonSchema.components)).toContain("Card");
      expect(Object.keys(jsonSchema.actions)).toContain("setState");
    });

    it("dynamically reflects custom catalog components and actions in catalog.prompt()", () => {
      const customCatalog = defineToneCatalog({
        name: "Incident Console Catalog",
        version: "2.1.0",
        rules: ["Always include severity on incident notices."],
        components: {
          IncidentBanner: {
            props: z.object({
              severity: z.enum(["sev1", "sev2", "sev3"]).describe("Incident severity tier"),
              summary: z.string().describe("One-line incident summary"),
            }),
            description: "High-contrast operational incident banner.",
            whenToUse: "Highlight an active production outage.",
          },
        },
        actions: {
          pageOncall: {
            params: z.object({
              team: z.string().describe("Target on-call rotation"),
            }),
            description: "Escalates the incident to the active on-call engineer.",
          },
        },
      });

      const prompt = customCatalog.prompt({
        mode: "chat",
        customRules: ["Escalate sev1 incidents immediately."],
      });

      expect(prompt).toContain("Incident Console Catalog (v2.1.0)");
      expect(prompt).toContain("### IncidentBanner");
      expect(prompt).toContain('"sev1" | "sev2" | "sev3"');
      expect(prompt).toContain("Highlight an active production outage.");
      expect(prompt).toContain("### pageOncall");
      expect(prompt).toContain("Escalate sev1 incidents immediately.");
      expect(prompt).not.toContain("### ToneCard");
    });

    it("validates specs statically and catches unknown components, unknown actions, dangling refs, and cycles", () => {
      const validSpec: ToneSpec = {
        root: "card",
        elements: {
          card: {
            type: "Card",
            props: { title: "Valid Card", variant: "default" },
            children: ["btn"],
          },
          btn: {
            type: "Button",
            props: { label: "Save", variant: "primary" },
            on: {
              press: { action: "setState", params: { statePath: "/saved", value: true } },
            },
          },
        },
      };

      expect(toneCatalog.validateSpec(validSpec).ok).toBe(true);

      const unknownCompSpec: ToneSpec = {
        root: "evil",
        elements: {
          evil: { type: "RawHtml", props: { html: "<b>bad</b>" } },
        },
      };
      const compRes = toneCatalog.validateSpec(unknownCompSpec);
      expect(compRes.ok).toBe(false);
      if (!compRes.ok) expect(compRes.code).toBe("UNKNOWN_COMPONENT");

      const unknownActionSpec: ToneSpec = {
        root: "btn",
        elements: {
          btn: {
            type: "Button",
            props: { label: "Exploit" },
            on: { press: { action: "execShell" } },
          },
        },
      };
      const actRes = toneCatalog.validateSpec(unknownActionSpec);
      expect(actRes.ok).toBe(false);
      if (!actRes.ok) expect(actRes.code).toBe("UNKNOWN_ACTION");

      const cyclicSpec: ToneSpec = {
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["b"] },
          b: { type: "Stack", props: {}, children: ["a"] },
        },
      };
      const cycleRes = toneCatalog.validateSpec(cyclicSpec);
      expect(cycleRes.ok).toBe(false);
      if (!cycleRes.ok) expect(cycleRes.code).toBe("CYCLE_DETECTED");
    });
  });

  describe("2. Real Tone UI DOM rendering, $bindState, actions & ToneSelect", () => {
    it("mounts genuine Tone UI React components and drives live DOM two-way $bindState + actions", () => {
      const submittedPayloads: Array<Record<string, unknown>> = [];
      const spec: ToneSpec = {
        root: "release-card",
        state: {
          release: {
            name: "tone-v12",
            autoRollout: false,
            stage: "staging",
            region: "us-east",
            submitted: false,
          },
        },
        elements: {
          "release-card": {
            type: "Card",
            props: {
              title: "Release Control",
              description: "Configure and verify a live deployment.",
              variant: "subtle",
            },
            children: ["form-stack"],
          },
          "form-stack": {
            type: "Stack",
            props: { direction: "vertical", gap: "md" },
            children: [
              "header-row",
              "name-input",
              "region-select",
              "rollout-switch",
              "divider",
              "summary-text",
              "action-row",
              "submitted-alert",
            ],
          },
          "header-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm" },
            children: ["name-badge", "rollout-badge", "stage-badge"],
          },
          "name-badge": {
            type: "Badge",
            props: {
              label: { $state: "/release/name" },
              tone: "info",
              variant: "soft",
              dot: true,
            },
          },
          "rollout-badge": {
            type: "Badge",
            props: {
              label: {
                $cond: { $state: "/release/autoRollout" },
                $then: "Auto Rollout ON",
                $else: "Manual Gate",
              },
              tone: {
                $cond: { $state: "/release/autoRollout" },
                $then: "success",
                $else: "warning",
              },
            },
          },
          "stage-badge": {
            type: "Badge",
            props: {
              label: { $state: "/release/stage" },
              tone: "accent",
            },
          },
          "name-input": {
            type: "Input",
            props: {
              label: "Release Name",
              placeholder: "Enter release slug",
              clearable: true,
              value: { $bindState: "/release/name" },
            },
          },
          "region-select": {
            type: "Select",
            props: {
              label: "Deploy Region",
              value: { $bindState: "/release/region" },
              options: [
                { value: "us-east", label: "US East" },
                { value: "eu-west", label: "EU West" },
                { value: "ap-tokyo", label: "Tokyo" },
              ],
            },
          },
          "rollout-switch": {
            type: "Switch",
            props: {
              label: "Automatic canary rollout",
              description: "Promote traffic automatically after health checks pass.",
              tone: "accent",
              checked: { $bindState: "/release/autoRollout" },
            },
          },
          divider: {
            type: "Separator",
            props: { orientation: "horizontal", label: "Preview" },
          },
          "summary-text": {
            type: "Text",
            props: {
              content: {
                $template: "Target: ${/release/name} @ ${/release/region} (${/release/stage})",
              },
              variant: "caption",
            },
          },
          "action-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm" },
            children: ["promote-btn", "submit-btn"],
          },
          "promote-btn": {
            type: "Button",
            props: { label: "Promote to Prod", variant: "outline", size: "sm" },
            on: {
              press: {
                action: "setState",
                params: { statePath: "/release/stage", value: "production" },
              },
            },
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Ship Release", variant: "primary", size: "md" },
            on: {
              press: {
                action: "submitForm",
                params: {
                  formId: "release-form",
                  payload: {
                    name: { $state: "/release/name" },
                    autoRollout: { $state: "/release/autoRollout" },
                    stage: { $state: "/release/stage" },
                    region: { $state: "/release/region" },
                  },
                },
              },
            },
          },
          "submitted-alert": {
            type: "Alert",
            visible: { $state: "/release/submitted" },
            props: {
              tone: "success",
              title: "Release Queued",
              message: {
                $template: "Dispatched ${/release/name} to ${/release/region} (${/release/stage}).",
              },
            },
          },
        },
      };

      const violations: ToneValidationViolation[] = [];
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
            actionHandlers={{
              submitForm: (params, ctx) => {
                submittedPayloads.push(params);
                ctx.setState("/release/submitted", true);
              },
            }}
          />
        );
      });

      expect(violations).toEqual([]);

      // Verify authentic Tone UI React component DOM signatures
      const cardEl = container.querySelector<HTMLElement>('[data-spec-key="release-card"]');
      expect(cardEl?.getAttribute("data-variant")).toBe("subtle");
      expect(cardEl?.style.getPropertyValue("--tone-parent-radius")).toBe("var(--tone-radius-lg)");
      expect(cardEl?.querySelector("h3")?.textContent).toBe("Release Control");

      const inputRoot = container.querySelector("[data-tone-input-root]");
      expect(inputRoot).not.toBeNull();
      const inputEl = container.querySelector<HTMLInputElement>("input[type='text']");
      expect(inputEl).not.toBeNull();
      expect(inputEl?.value).toBe("tone-v12");
      expect(inputEl?.className).toContain("tone-input-focus");

      const switchEl = container.querySelector<HTMLElement>('[role="switch"]');
      expect(switchEl).not.toBeNull();
      expect(switchEl?.className).toContain("tone-switch");
      expect(switchEl?.getAttribute("data-tone")).toBe("accent");
      expect(switchEl?.getAttribute("aria-checked")).toBe("false");

      const nameBadge = container.querySelector<HTMLElement>('[data-spec-key="name-badge"]');
      expect(nameBadge?.getAttribute("data-variant")).toBe("info");
      expect(nameBadge?.className).toContain("tone-tabular");
      expect(nameBadge?.textContent).toBe("tone-v12");

      const submitBtn = container.querySelector<HTMLButtonElement>('[data-spec-key="submit-btn"]');
      expect(submitBtn?.getAttribute("data-tone-variant")).toBe("primary");
      expect(submitBtn?.className).toContain("tone-pressable");
      expect(submitBtn?.querySelector(".tone-btn-label")?.textContent).toBe("Ship Release");

      const separatorEl = container.querySelector('[data-spec-key="divider"]');
      expect(separatorEl).not.toBeNull();
      expect(separatorEl?.getAttribute("aria-orientation")).toBe("horizontal");
      expect(separatorEl?.textContent).toContain("Preview");
      expect(container.querySelector('[data-spec-key="submitted-alert"]')).toBeNull();

      // 1. Type into real rendered ToneInput ($bindState)
      act(() => {
        setNativeInputValue(inputEl!, "tone-v12.4-rc1");
      });
      expect(inputEl?.value).toBe("tone-v12.4-rc1");
      expect(nameBadge?.textContent).toBe("tone-v12.4-rc1");
      expect(container.querySelector('[data-spec-key="summary-text"]')?.textContent).toBe(
        "Target: tone-v12.4-rc1 @ us-east (staging)"
      );

      // 2. Toggle real rendered ToneSwitch ($bindState) by clicking its wrapping ToneSwitch label
      const switchLabel = switchEl?.closest("label");
      expect(switchLabel).not.toBeNull();
      act(() => {
        switchLabel?.click();
      });
      expect(switchEl?.getAttribute("aria-checked")).toBe("true");
      const rolloutBadge = container.querySelector<HTMLElement>('[data-spec-key="rollout-badge"]');
      expect(rolloutBadge?.textContent).toBe("Auto Rollout ON");
      expect(rolloutBadge?.getAttribute("data-variant")).toBe("success");

      // 3. Open real ToneSelect (Base UI Select) and select "Tokyo" ($bindState)
      const selectTrigger = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="region-select"] button[aria-haspopup="listbox"]'
      );
      expect(selectTrigger).not.toBeNull();
      expect(selectTrigger?.textContent).toContain("US East");
      act(() => {
        selectTrigger?.click();
      });
      const options = Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]'));
      const tokyoOption = options.find((el) => el.textContent?.includes("Tokyo"));
      expect(tokyoOption).toBeDefined();
      act(() => {
        tokyoOption?.click();
      });
      expect(selectTrigger?.textContent).toContain("Tokyo");
      expect(container.querySelector('[data-spec-key="summary-text"]')?.textContent).toBe(
        "Target: tone-v12.4-rc1 @ ap-tokyo (staging)"
      );

      // 4. Click ToneButton wired to built-in setState
      const promoteBtn = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="promote-btn"]'
      );
      act(() => {
        promoteBtn?.click();
      });
      expect(container.querySelector('[data-spec-key="stage-badge"]')?.textContent).toBe(
        "production"
      );

      // 5. Click ToneButton wired to custom submitForm action
      act(() => {
        submitBtn?.click();
      });
      expect(submittedPayloads).toEqual([
        {
          formId: "release-form",
          payload: {
            name: "tone-v12.4-rc1",
            autoRollout: true,
            stage: "production",
            region: "ap-tokyo",
          },
        },
      ]);

      const alertEl = container.querySelector<HTMLElement>('[data-spec-key="submitted-alert"]');
      expect(alertEl).not.toBeNull();
      expect(alertEl?.getAttribute("role")).toBe("status");
      expect(alertEl?.getAttribute("data-variant")).toBe("success");
      expect(alertEl?.textContent).toContain("Dispatched tone-v12.4-rc1 to ap-tokyo (production).");
    });

    it("rejects out-of-catalog components when building a registry", () => {
      expect(() =>
        createToneRegistry(toneCatalog, {
          ...toneRegistry.components,
          UnknownThing: () => null,
        } as unknown as Parameters<typeof createToneRegistry<typeof toneCatalog>>[1])
      ).toThrow(/not declared in catalog/);
    });
  });

  describe("3. Conditional visibility (visible) & state-to-state comparisons", () => {
    it("evaluates all visibility operators including state-to-state comparison", () => {
      const state = {
        flag: true,
        empty: false,
        role: "admin",
        budget: { spent: 120, limit: 100, reserve: 120 },
      };

      expect(evaluateVisibility({ $state: "/flag" }, state)).toBe(true);
      expect(evaluateVisibility({ $state: "/flag", not: true }, state)).toBe(false);
      expect(evaluateVisibility({ $state: "/empty", not: true }, state)).toBe(true);
      expect(evaluateVisibility({ $state: "/role", eq: "admin" }, state)).toBe(true);
      expect(evaluateVisibility({ $state: "/role", neq: "guest" }, state)).toBe(true);
      expect(
        evaluateVisibility({ $state: "/budget/spent", gt: { $state: "/budget/limit" } }, state)
      ).toBe(true);
      expect(
        evaluateVisibility({ $state: "/budget/spent", gte: { $state: "/budget/reserve" } }, state)
      ).toBe(true);
      expect(
        evaluateVisibility({ $state: "/budget/limit", lt: { $state: "/budget/spent" } }, state)
      ).toBe(true);
      expect(
        evaluateVisibility({ $state: "/budget/spent", lte: { $state: "/budget/reserve" } }, state)
      ).toBe(true);
      expect(
        evaluateVisibility({ $state: "/budget/spent", lt: { $state: "/budget/limit" } }, state)
      ).toBe(false);
      expect(
        evaluateVisibility(
          {
            $and: [
              { $state: "/flag" },
              { $state: "/budget/spent", gt: { $state: "/budget/limit" } },
            ],
          },
          state
        )
      ).toBe(true);
      expect(
        evaluateVisibility({ $or: [{ $state: "/empty" }, { $state: "/role", eq: "admin" }] }, state)
      ).toBe(true);
      expect(evaluateVisibility({ $not: { $state: "/role", eq: "guest" } }, state)).toBe(true);
    });

    it("dynamically mounts and unmounts ToneAlert nodes in live DOM when state changes", () => {
      const spec: ToneSpec = {
        root: "root",
        state: {
          guardEnabled: true,
          budget: { spent: 140, limit: 100 },
        },
        elements: {
          root: {
            type: "Card",
            props: { title: "Budget Guard" },
            children: [
              "guard-switch",
              "guard-disabled-alert",
              "over-budget-alert",
              "within-budget-alert",
              "raise-limit-btn",
            ],
          },
          "guard-switch": {
            type: "Switch",
            props: {
              label: "Enable spend guard",
              checked: { $bindState: "/guardEnabled" },
            },
          },
          "guard-disabled-alert": {
            type: "Alert",
            visible: { $state: "/guardEnabled", not: true },
            props: {
              tone: "warning",
              title: "Guard Paused",
              message: "Threshold enforcement is temporarily paused.",
            },
          },
          "over-budget-alert": {
            type: "Alert",
            visible: [
              { $state: "/guardEnabled" },
              { $state: "/budget/spent", gt: { $state: "/budget/limit" } },
            ],
            props: {
              tone: "destructive",
              title: "Budget Exceeded",
              message: "Spent amount is greater than the configured limit.",
            },
          },
          "within-budget-alert": {
            type: "Alert",
            visible: [
              { $state: "/guardEnabled" },
              { $state: "/budget/spent", lte: { $state: "/budget/limit" } },
            ],
            props: {
              tone: "success",
              title: "Within Budget",
              message: "Spend is within limit.",
            },
          },
          "raise-limit-btn": {
            type: "Button",
            props: { label: "Raise Limit to 200", variant: "secondary" },
            on: {
              press: {
                action: "setState",
                params: { statePath: "/budget/limit", value: 200 },
              },
            },
          },
        },
      };

      act(() => {
        root.render(<ToneSpecRenderer spec={spec} registry={toneRegistry} />);
      });

      // Initially: guardEnabled=true & spent(140) > limit(100)
      const overAlert = container.querySelector('[data-spec-key="over-budget-alert"]');
      expect(overAlert).not.toBeNull();
      expect(overAlert?.getAttribute("role")).toBe("alert");
      expect(overAlert?.getAttribute("data-variant")).toBe("destructive");
      expect(container.querySelector('[data-spec-key="within-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="guard-disabled-alert"]')).toBeNull();

      // Toggle ToneSwitch off -> over-budget unmounts, guard-disabled mounts
      const switchEl = container.querySelector<HTMLElement>('[role="switch"]');
      const switchLabel = switchEl?.closest("label");
      expect(switchLabel).not.toBeNull();
      act(() => {
        switchLabel?.click();
      });
      expect(container.querySelector('[data-spec-key="over-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="guard-disabled-alert"]')).not.toBeNull();

      // Toggle ToneSwitch back on, then raise limit to 200 -> within-budget mounts
      act(() => {
        switchLabel?.click();
      });
      expect(container.querySelector('[data-spec-key="over-budget-alert"]')).not.toBeNull();

      const raiseBtn = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="raise-limit-btn"]'
      );
      act(() => {
        raiseBtn?.click();
      });
      expect(container.querySelector('[data-spec-key="over-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="within-budget-alert"]')).not.toBeNull();
    });
  });

  describe("4. watch listeners with resolved params & chained setState", () => {
    it("fires watch handlers only when watched paths change and resolves dynamic params", () => {
      const trackSpy = vi.fn();

      const spec: ToneSpec = {
        root: "root",
        state: {
          form: {
            country: "US",
            city: "San Francisco",
            endpoint: "https://us.tone.dev",
          },
          showHiddenWatcher: false,
        },
        elements: {
          root: {
            type: "Card",
            props: { title: "Region Watcher" },
            children: [
              "country-input",
              "city-badge",
              "endpoint-text",
              "set-jp-btn",
              "hidden-watcher",
            ],
            watch: {
              "/form/country": [
                {
                  action: "trackChange",
                  params: {
                    field: "country",
                    value: { $state: "/form/country" },
                    previousValue: { $event: "/previousValue" },
                    reason: { $template: "Country switched to ${/form/country}" },
                  },
                },
                {
                  action: "setState",
                  params: {
                    statePath: "/form/city",
                    value: "",
                  },
                },
                {
                  action: "setState",
                  params: {
                    statePath: "/form/endpoint",
                    value: { $template: "https://${/form/country}.tone.dev" },
                  },
                },
              ],
            },
          },
          "country-input": {
            type: "Input",
            props: {
              label: "Country Code",
              value: { $bindState: "/form/country" },
            },
          },
          "city-badge": {
            type: "Badge",
            props: {
              label: { $template: "City:${/form/city}" },
            },
          },
          "endpoint-text": {
            type: "Text",
            props: {
              content: { $state: "/form/endpoint" },
              variant: "mono",
            },
          },
          "set-jp-btn": {
            type: "Button",
            props: { label: "Switch to JP" },
            on: {
              press: {
                action: "setState",
                params: { statePath: "/form/country", value: "JP" },
              },
            },
          },
          "hidden-watcher": {
            type: "Text",
            visible: { $state: "/showHiddenWatcher" },
            props: { content: "Hidden" },
            watch: {
              "/form/country": {
                action: "trackChange",
                params: { field: "hidden-should-not-fire" },
              },
            },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            actionHandlers={{ trackChange: trackSpy }}
          />
        );
      });

      // Must NOT fire on initial mount
      expect(trackSpy).not.toHaveBeenCalled();
      expect(container.querySelector('[data-spec-key="city-badge"]')?.textContent).toBe(
        "City:San Francisco"
      );

      // Click button to change /form/country from "US" -> "JP"
      const switchBtn = container.querySelector<HTMLButtonElement>('[data-spec-key="set-jp-btn"]');
      act(() => {
        switchBtn?.click();
      });

      expect(trackSpy).toHaveBeenCalledTimes(1);
      expect(trackSpy.mock.calls[0]?.[0]).toEqual({
        field: "country",
        value: "JP",
        previousValue: "US",
        reason: "Country switched to JP",
      });

      // Chained watch setState cleared city and updated endpoint live in DOM
      expect(container.querySelector('[data-spec-key="city-badge"]')?.textContent).toBe("City:");
      expect(container.querySelector('[data-spec-key="endpoint-text"]')?.textContent).toBe(
        "https://JP.tone.dev"
      );

      // Typing into ToneInput triggers watch again with updated previousValue
      const inputEl = container.querySelector<HTMLInputElement>("input");
      act(() => {
        setNativeInputValue(inputEl!, "DE");
      });
      expect(trackSpy).toHaveBeenCalledTimes(2);
      expect(trackSpy.mock.calls[1]?.[0]).toEqual({
        field: "country",
        value: "DE",
        previousValue: "JP",
        reason: "Country switched to DE",
      });
    });
  });

  describe("5. Progressive streaming via applySpecPatch (RFC 6902)", () => {
    it("incrementally streams add/replace/remove patches onto a mounted Tone UI tree while preserving user input", () => {
      const initialSpec: ToneSpec = {
        root: "stream-card",
        state: {
          status: "streaming",
          draft: { title: "Initial draft" },
        },
        elements: {
          "stream-card": {
            type: "Card",
            props: { title: "Generating Workspace..." },
            children: ["loading-alert", "draft-input"],
          },
          "loading-alert": {
            type: "Alert",
            props: { tone: "ai", title: "Streaming", message: "Receiving UI patches..." },
          },
          "draft-input": {
            type: "Input",
            props: {
              label: "Draft Title",
              value: { $bindState: "/draft/title" },
            },
          },
        },
      };

      act(() => {
        root.render(<ToneSpecRenderer spec={initialSpec} registry={toneRegistry} />);
      });

      expect(container.querySelector("h3")?.textContent).toBe("Generating Workspace...");
      expect(container.querySelector('[data-spec-key="loading-alert"]')).not.toBeNull();

      // User types into ToneInput while stream is still in progress
      const inputEl = container.querySelector<HTMLInputElement>("input");
      act(() => {
        setNativeInputValue(inputEl!, "User Edited Title");
      });
      expect(inputEl?.value).toBe("User Edited Title");

      // Stream chunk 1 (JSONL): add a live Badge and append it to children via `-`
      const chunk1 = parseSpecPatchLines(`
        {"op":"add","path":"/elements/status-badge","value":{"type":"Badge","props":{"label":{"$template":"Status: \${/status} | \${/draft/title}"},"tone":"success","dot":true}}}
        {"op":"add","path":"/elements/stream-card/children/-","value":"status-badge"}
      `);
      const specAfterChunk1 = applySpecPatches(initialSpec, chunk1);

      act(() => {
        root.render(<ToneSpecRenderer spec={specAfterChunk1} registry={toneRegistry} />);
      });

      const statusBadge = container.querySelector('[data-spec-key="status-badge"]');
      expect(statusBadge).not.toBeNull();
      expect(statusBadge?.textContent).toBe("Status: streaming | User Edited Title");

      // Stream chunk 2: replace Card title & /state/status, and remove loading-alert
      const specAfterChunk2 = applySpecPatches(specAfterChunk1, [
        { op: "replace", path: "/elements/stream-card/props/title", value: "Workspace Ready" },
        { op: "replace", path: "/state/status", value: "ready" },
        { op: "remove", path: "/elements/stream-card/children/0" },
        { op: "remove", path: "/elements/loading-alert" },
      ]);

      act(() => {
        root.render(<ToneSpecRenderer spec={specAfterChunk2} registry={toneRegistry} />);
      });

      expect(container.querySelector("h3")?.textContent).toBe("Workspace Ready");
      expect(container.querySelector('[data-spec-key="loading-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="status-badge"]')?.textContent).toBe(
        "Status: ready | User Edited Title"
      );
      expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("User Edited Title");
    });

    it("blocks prototype-pollution paths in applySpecPatch", () => {
      const base: ToneSpec = {
        root: "card",
        elements: { card: { type: "Card", props: {} } },
      };

      expect(() =>
        applySpecPatch(base, { op: "add", path: "/__proto__/polluted", value: true })
      ).toThrow(/Forbidden JSON Pointer segment/);
      expect(() =>
        applySpecPatch(base, { op: "add", path: "/elements/constructor", value: {} })
      ).toThrow(/Forbidden JSON Pointer segment/);
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    });
  });

  describe("6. Strict catalog security boundary", () => {
    it("blocks unknown components, dangerouslySetInnerHTML, inline on* handlers, prototype pollution, invalid enums, and undeclared actions while keeping valid siblings alive", () => {
      const violations: ToneValidationViolation[] = [];
      const maliciousHandler = vi.fn();

      // Create an object with an own enumerable "__proto__" key just like JSON.parse would produce
      const protoPollutingProps = JSON.parse(
        '{"title":"Oops","__proto__":{"pwned":true}}'
      ) as Record<string, unknown>;

      const hostileSpec: ToneSpec = {
        root: "shell",
        elements: {
          shell: {
            type: "Stack",
            props: { direction: "vertical", gap: "sm" },
            children: [
              "safe-badge",
              "evil-script",
              "xss-card",
              "inline-handler-btn",
              "proto-card",
              "bad-enum-alert",
              "unknown-prop-card",
              "rogue-action-btn",
              "cycle-a",
            ],
          },
          "safe-badge": {
            type: "Badge",
            props: { label: "Safe Sibling Rendered", tone: "success" },
          },
          "evil-script": {
            type: "script",
            props: { src: "https://evil.example/xss.js" },
          },
          "xss-card": {
            type: "Card",
            props: {
              title: "XSS Attempt",
              dangerouslySetInnerHTML: {
                __html: '<img id="xss-img" src="x" onerror="alert(1)" />',
              },
            },
          },
          "inline-handler-btn": {
            type: "Button",
            props: {
              label: "Inline Handler",
              onClick: "alert(1)",
            },
          },
          "proto-card": {
            type: "Card",
            props: protoPollutingProps,
          },
          "bad-enum-alert": {
            type: "Alert",
            props: {
              tone: "neon-rainbow",
              title: "Invalid Tone",
            },
          },
          "unknown-prop-card": {
            type: "Card",
            props: {
              title: "Extra Prop",
              unregisteredFlag: true,
            },
          },
          "rogue-action-btn": {
            type: "Button",
            props: { label: "Trigger Rogue Action", variant: "outline" },
            on: {
              press: { action: "execShell", params: { cmd: "id" } },
            },
          },
          "cycle-a": {
            type: "Stack",
            props: {},
            children: ["cycle-b"],
          },
          "cycle-b": {
            type: "Stack",
            props: {},
            children: ["cycle-a"],
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={hostileSpec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
            actionHandlers={{
              execShell: maliciousHandler,
            }}
          />
        );
      });

      // Valid sibling renders cleanly despite hostile neighbors
      expect(container.querySelector('[data-spec-key="safe-badge"]')?.textContent).toBe(
        "Safe Sibling Rendered"
      );

      // Nothing malicious mounted into DOM
      expect(container.querySelector("script")).toBeNull();
      expect(container.querySelector("#xss-img")).toBeNull();
      expect(container.querySelector('[data-spec-key="xss-card"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="inline-handler-btn"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="proto-card"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="bad-enum-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="unknown-prop-card"]')).toBeNull();
      expect(({} as Record<string, unknown>).pwned).toBeUndefined();

      // Clicking button wired to undeclared action blocks execution and reports UNKNOWN_ACTION
      const rogueBtn = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="rogue-action-btn"]'
      );
      expect(rogueBtn).not.toBeNull();
      act(() => {
        rogueBtn?.click();
      });
      expect(maliciousHandler).not.toHaveBeenCalled();

      const byElementOrAction = new Map<string, ToneValidationViolation>();
      for (const v of violations) {
        byElementOrAction.set(v.elementKey ?? v.actionName ?? v.code, v);
      }

      expect(byElementOrAction.get("evil-script")?.code).toBe("UNKNOWN_COMPONENT");
      expect(byElementOrAction.get("xss-card")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("inline-handler-btn")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("proto-card")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("bad-enum-alert")?.code).toBe("INVALID_PROPS");
      expect(byElementOrAction.get("unknown-prop-card")?.code).toBe("INVALID_PROPS");
      expect(byElementOrAction.get("cycle-a")?.code).toBe("CYCLE_DETECTED");
      expect(byElementOrAction.get("execShell")?.code).toBe("UNKNOWN_ACTION");
    });

    it("blocks invalid action params and prototype-pollution setState paths and supports renderBlocked", () => {
      const violations: ToneValidationViolation[] = [];
      const submitSpy = vi.fn();

      const spec: ToneSpec = {
        root: "root",
        elements: {
          root: {
            type: "Stack",
            props: { direction: "vertical", gap: "sm" },
            children: ["bad-params-btn", "proto-state-btn", "unknown-widget"],
          },
          "bad-params-btn": {
            type: "Button",
            props: { label: "Bad Params" },
            on: {
              press: {
                action: "submitForm",
                params: { formId: "" }, // fails min(1)
              },
            },
          },
          "proto-state-btn": {
            type: "Button",
            props: { label: "Pollute State" },
            on: {
              press: {
                action: "setState",
                params: { statePath: "/__proto__/pollutedState", value: true },
              },
            },
          },
          "unknown-widget": {
            type: "IframeEmbed",
            props: { src: "https://example.com" },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
            actionHandlers={{ submitForm: submitSpy }}
            renderBlocked={(v) => <span data-blocked-code={v.code}>Blocked:{v.elementKey}</span>}
          />
        );
      });

      const blockedPlaceholder = container.querySelector('[data-blocked-code="UNKNOWN_COMPONENT"]');
      expect(blockedPlaceholder?.textContent).toBe("Blocked:unknown-widget");

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="bad-params-btn"]')?.click();
        container.querySelector<HTMLButtonElement>('[data-spec-key="proto-state-btn"]')?.click();
      });

      expect(submitSpy).not.toHaveBeenCalled();
      expect(({} as Record<string, unknown>).pollutedState).toBeUndefined();
      expect(violations.some((v) => v.code === "INVALID_ACTION_PARAMS")).toBe(true);
      expect(violations.some((v) => v.code === "FORBIDDEN_PROP")).toBe(true);
    });
  });

  describe("7. External initial state deep-merge, toggleState/resetState, clearable ToneInput & useToneSpecStream", () => {
    it("merges external state over spec.state, fires onStateChange, handles toggleState/resetState, and streams via useToneSpecStream", () => {
      const changeLog: Array<readonly ToneStateChange[]> = [];

      const initialSpec: ToneSpec = {
        root: "card",
        state: {
          form: { query: "seed", role: "maintainer" },
          advanced: false,
        },
        elements: {
          card: {
            type: "Card",
            props: { title: "Streamed Form" },
            children: ["query-input", "role-text", "toggle-btn", "reset-btn", "advanced-badge"],
          },
          "query-input": {
            type: "Input",
            props: {
              label: "Query",
              clearable: true,
              value: { $bindState: "/form/query" },
            },
          },
          "role-text": {
            type: "Text",
            props: {
              content: { $template: "Role: ${/form/role} | Query: ${/form/query}" },
            },
          },
          "toggle-btn": {
            type: "Button",
            props: { label: "Toggle Advanced" },
            on: {
              press: { action: "toggleState", params: { statePath: "/advanced" } },
            },
          },
          "reset-btn": {
            type: "Button",
            props: { label: "Reset All", variant: "ghost" },
            on: {
              press: { action: "resetState", params: {} },
            },
          },
          "advanced-badge": {
            type: "Badge",
            visible: { $state: "/advanced" },
            props: { label: "Advanced Enabled", tone: "ai" },
          },
        },
      };

      let streamApi: ReturnType<typeof useToneSpecStream> | null = null;
      function Host() {
        const stream = useToneSpecStream(initialSpec);
        streamApi = stream;
        return (
          <ToneSpecRenderer
            spec={stream.spec}
            registry={toneRegistry}
            state={{ form: { query: "override" } }}
            onStateChange={(_next, changes) => changeLog.push(changes)}
          />
        );
      }

      act(() => {
        root.render(<Host />);
      });

      // Deep merge preserved spec.state.form.role while overriding form.query
      expect(container.querySelector('[data-spec-key="role-text"]')?.textContent).toBe(
        "Role: maintainer | Query: override"
      );
      expect(container.querySelector('[data-spec-key="advanced-badge"]')).toBeNull();

      // toggleState mounts advanced-badge
      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="toggle-btn"]')?.click();
      });
      expect(container.querySelector('[data-spec-key="advanced-badge"]')).not.toBeNull();

      // Clearable ToneInput clears bound state to ""
      const clearBtn = container.querySelector<HTMLButtonElement>(
        'button[aria-label="清除"], button[aria-label="Clear"]'
      );
      expect(clearBtn).not.toBeNull();
      act(() => {
        clearBtn?.click();
      });
      expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("");

      // resetState restores initial merged snapshot ("override" & advanced=false)
      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="reset-btn"]')?.click();
      });
      expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("override");
      expect(container.querySelector('[data-spec-key="advanced-badge"]')).toBeNull();
      expect(changeLog.length).toBeGreaterThanOrEqual(3);

      // Live patch via useToneSpecStream hook
      act(() => {
        streamApi?.applyPatch({
          op: "replace",
          path: "/elements/card/props/title",
          value: "Patched via Hook",
        });
      });
      expect(container.querySelector("h3")?.textContent).toBe("Patched via Hook");
    });
  });
});
