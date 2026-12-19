// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import { ToneSparkline } from "../../../../registry/systems/brands/tone/modules/charts.tsx";
import { ToneNumberKeyboard } from "../../../../registry/systems/brands/tone/modules/ui/number-keyboard.tsx";
import { resolveToneNavDirection as resolveRegistryNavDirection } from "../../../../registry/systems/brands/tone/modules/ui/page-transition.tsx";
import { subscribeToneVisualViewport as subscribeRegistryVisualViewport } from "../../../../registry/systems/brands/tone/modules/visual-viewport.ts";
import { toneCoreCatalog } from "../catalog.ts";
import {
  applySpecPatch,
  applySpecPatches,
  createToneRegistry,
  defineToneCatalog,
  evaluateVisibility,
  isSafeCatalogUrl,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  parseSpecPatchLines,
  toneCatalog,
  toneRegistry,
  ToneSpecRenderer,
  useToneSpecStream,
  type ToneApprovalRequest,
  type ToneSpec,
  type ToneStateChange,
  type ToneValidationViolation,
} from "../index.ts";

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
  // Under Vitest + happy-dom, `esm-env` resolves BROWSER=false so `@number-flow/react` skips
  // customElements.define("number-flow-react"); define a minimal element so dynamic ToneMeter /
  // ToneProgress value updates exercise `getSnapshotBeforeUpdate` cleanly without crashing.
  if (typeof customElements !== "undefined" && !customElements.get("number-flow-react")) {
    class HappyDomNumberFlowElement extends HTMLElement {
      willUpdate(): void {}
      didUpdate(): void {}
    }
    customElements.define("number-flow-react", HappyDomNumberFlowElement);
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

function setNativeTextareaValue(textarea: HTMLTextAreaElement, value: string): void {
  const descriptor = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value");
  descriptor?.set?.call(textarea, value);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
  textarea.dispatchEvent(new Event("change", { bubbles: true }));
}

async function flushMicrotasks(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
}

describe("@tone-ui/json-render: production catalog, A2UI 1.0 export, real Tone UI renderer & security", () => {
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

  describe("1. defineToneCatalog, prompt(), toJsonSchema() & Google A2UI 1.0 toA2UICatalog()", () => {
    it("declares 26 components (24 real Tone UI components + Stack/Text) with scenario guidance & risk-classified actions", () => {
      const componentNames = Object.keys(toneCatalog.components);
      expect(componentNames.length).toBeGreaterThanOrEqual(24);
      expect(componentNames).toEqual(
        expect.arrayContaining([
          "Card",
          "Stack",
          "Text",
          "Label",
          "Separator",
          "Collapsible",
          "Alert",
          "Callout",
          "Banner",
          "Badge",
          "Progress",
          "Meter",
          "Skeleton",
          "Kbd",
          "Avatar",
          "Button",
          "Input",
          "Textarea",
          "Switch",
          "Checkbox",
          "Slider",
          "Select",
          "SegmentedControl",
          "Tabs",
          "Accordion",
          "Breadcrumb",
        ])
      );

      for (const name of componentNames) {
        const def = toneCatalog.components[name as keyof typeof toneCatalog.components];
        expect(def.description.length).toBeGreaterThan(10);
        expect(def.whenToUse.length).toBeGreaterThan(10);
        expect(def.avoidWhen?.length).toBeGreaterThan(10);
      }

      // Action risk classification covers all three risk tiers
      expect(toneCatalog.getActionRisk("notify")).toBe("read");
      expect(toneCatalog.getActionRisk("navigate")).toBe("read");
      expect(toneCatalog.getActionRisk("setState")).toBe("write");
      expect(toneCatalog.getActionRisk("submitForm")).toBe("write");
      expect(toneCatalog.getActionRisk("deleteResource")).toBe("destructive");
      expect(toneCatalog.getActionRisk("nonExistent")).toBeUndefined();

      const prompt = toneCatalog.prompt();
      expect(prompt).toContain("Tone UI Generative Catalog (v1.3.0)");
      expect(prompt).toContain("### Card");
      expect(prompt).toContain("### Textarea");
      expect(prompt).toContain("### Checkbox");
      expect(prompt).toContain("### Slider");
      expect(prompt).toContain("### SegmentedControl");
      expect(prompt).toContain("### Tabs");
      expect(prompt).toContain("### Accordion");
      expect(prompt).toContain("### Collapsible");
      expect(prompt).toContain("### Callout");
      expect(prompt).toContain("### Banner");
      expect(prompt).toContain("### Progress");
      expect(prompt).toContain("### Meter");
      expect(prompt).toContain("### Skeleton");
      expect(prompt).toContain("### Kbd");
      expect(prompt).toContain("### Avatar");
      expect(prompt).toContain("### Breadcrumb");
      expect(prompt).toContain("When to use:");
      expect(prompt).toContain("Avoid when:");
      expect(prompt).toContain("Risk: destructive (requires human approval");
      expect(prompt).toContain("$bindState");
      expect(prompt).toContain("RFC 6902");
      expect(prompt).toContain("dangerouslySetInnerHTML");
    });

    it("exports synchronized toJsonSchema() and Google A2UI 1.0 Draft 2020-12 toA2UICatalog() from one Zod source of truth", () => {
      const jsonSchema = toneCatalog.toJsonSchema();
      const a2ui = toneCatalog.toA2UICatalog({
        catalogId: "urn:tone-ui:a2ui:catalog:tone-v1",
      });

      expect(a2ui.$schema).toBe("https://json-schema.org/draft/2020-12/schema");
      expect(a2ui.a2uiVersion).toBe("1.0");
      expect(a2ui.catalogId).toBe("urn:tone-ui:a2ui:catalog:tone-v1");
      expect(a2ui.version).toBe("1.3.0");

      // Exact 1:1 component and action parity between both exports
      expect(Object.keys(a2ui.components)).toEqual(Object.keys(jsonSchema.components));
      expect(Object.keys(a2ui.actions)).toEqual(Object.keys(jsonSchema.actions));
      expect(a2ui.$defs.Component.oneOf).toHaveLength(Object.keys(jsonSchema.components).length);

      // Verify A2UI Draft 2020-12 structure on concrete components
      const buttonA2UI = a2ui.components.Button;
      expect(buttonA2UI).toBeDefined();
      expect(buttonA2UI?.additionalProperties).toBe(false);
      expect(buttonA2UI?.required).toEqual(expect.arrayContaining(["id", "component", "label"]));
      expect(buttonA2UI?.properties.component).toEqual(
        expect.objectContaining({ const: "Button" })
      );
      expect(buttonA2UI?.["x-tone-avoidWhen"]).toBeTruthy();

      // Bindable props support A2UI DataBinding $ref alongside exact Zod prop schema
      const inputA2UI = a2ui.components.Input;
      expect(inputA2UI?.["x-tone-bindableProps"]).toContain("value");
      expect(inputA2UI?.properties.value).toEqual(
        expect.objectContaining({
          anyOf: expect.arrayContaining([
            expect.objectContaining({ type: "string" }),
            { $ref: "#/$defs/DataBinding" },
          ]),
        })
      );

      // Container components declare children in A2UI schema
      expect(a2ui.components.Card?.properties.children).toEqual(
        expect.objectContaining({ type: "array" })
      );
      expect(a2ui.components.Tabs?.properties.children).toEqual(
        expect.objectContaining({ type: "array" })
      );

      // Actions carry risk metadata and Draft 2020-12 parameter schemas
      expect(a2ui.actions.deleteResource?.risk).toBe("destructive");
      expect(a2ui.actions.deleteResource?.parameters).toEqual(
        expect.objectContaining({
          type: "object",
          required: expect.arrayContaining(["resourceType", "resourceId"]),
          additionalProperties: false,
        })
      );
      expect(a2ui.actions.deleteResource?.parameters).not.toHaveProperty("$schema");
    });

    it("dynamically reflects custom catalog components and actions in prompt() and toA2UICatalog()", () => {
      const customCatalog = defineToneCatalog({
        name: "Incident Console Catalog",
        version: "2.1.0",
        rules: ["Always include severity on incident notices."],
        components: {
          IncidentBanner: {
            category: "feedback",
            props: z.object({
              severity: z.enum(["sev1", "sev2", "sev3"]).describe("Incident severity tier"),
              summary: z.string().describe("One-line incident summary"),
            }),
            description: "High-contrast operational incident banner.",
            whenToUse: "Highlight an active production outage.",
            avoidWhen: "Avoid for routine informational updates.",
          },
        },
        actions: {
          pageOncall: {
            risk: "destructive",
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
      expect(prompt).toContain("Avoid for routine informational updates.");
      expect(prompt).toContain("### pageOncall");
      expect(prompt).toContain("Risk: destructive");
      expect(prompt).toContain("Escalate sev1 incidents immediately.");

      const customA2UI = customCatalog.toA2UICatalog();
      expect(customA2UI.components.IncidentBanner?.properties.severity).toEqual(
        expect.objectContaining({ enum: ["sev1", "sev2", "sev3"] })
      );
      expect(customA2UI.actions.pageOncall?.risk).toBe("destructive");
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

      const danglingChildSpec: ToneSpec = {
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["missing-node"] },
        },
      };
      const danglingRes = toneCatalog.validateSpec(danglingChildSpec);
      expect(danglingRes.ok).toBe(false);
      if (!danglingRes.ok) expect(danglingRes.code).toBe("MISSING_ELEMENT");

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

  describe("2. All 26 registered components mount genuine Tone UI DOM nodes", () => {
    it("mounts every single component in toneRegistry cleanly with authentic Tone UI DOM signatures", () => {
      const violations: ToneValidationViolation[] = [];

      const fullCatalogSpec: ToneSpec = {
        root: "showcase-card",
        state: {
          inputVal: "tone-release",
          notesVal: "Canary verified across regions.",
          enabled: true,
          accepted: false,
          trafficPct: 45,
          region: "us-east",
          density: "comfortable",
          activeTab: "overview",
          openFaq: ["sec-1"],
          detailsOpen: true,
        },
        elements: {
          "showcase-card": {
            type: "Card",
            props: {
              title: "Full Tone UI Showcase",
              description: "Mounts all 26 production catalog primitives.",
              variant: "default",
            },
            children: ["main-stack"],
          },
          "main-stack": {
            type: "Stack",
            props: { direction: "vertical", gap: "md" },
            children: [
              "nav-breadcrumb",
              "top-banner",
              "heading-text",
              "identity-row",
              "standalone-label",
              "primary-input",
              "notes-textarea",
              "feature-switch",
              "consent-checkbox",
              "traffic-slider",
              "region-select",
              "density-segmented",
              "workspace-tabs",
              "policy-accordion",
              "advanced-collapsible",
              "mid-separator",
              "tip-callout",
              "status-alert",
              "deploy-progress",
              "quota-meter",
              "loading-skeleton",
              "action-button",
            ],
          },
          "nav-breadcrumb": {
            type: "Breadcrumb",
            props: {
              ariaLabel: "Workspace path",
              items: [
                { label: "Workspaces" },
                { label: "Tone UI", href: "/workspaces/tone" },
                { label: "Release v1" },
              ],
            },
          },
          "top-banner": {
            type: "Banner",
            props: {
              tone: "info",
              title: "Release Window",
              message: "Production deploys are open.",
            },
          },
          "heading-text": {
            type: "Text",
            props: { content: "All 26 catalog entries active", variant: "heading", as: "h2" },
          },
          "identity-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm" },
            children: ["owner-avatar", "status-badge", "shortcut-kbd"],
          },
          "owner-avatar": {
            type: "Avatar",
            props: {
              name: "Ada Lovelace",
              size: "md",
              shape: "squircle",
              status: "online",
            },
          },
          "status-badge": {
            type: "Badge",
            props: { label: "Production Ready", tone: "success", icon: "check" },
          },
          "shortcut-kbd": {
            type: "Kbd",
            props: { keys: "⌘K" },
          },
          "standalone-label": {
            type: "Label",
            props: { text: "Deployment Checklist", required: true },
          },
          "primary-input": {
            type: "Input",
            props: {
              label: "Release Slug",
              value: { $bindState: "/inputVal" },
              clearable: true,
            },
          },
          "notes-textarea": {
            type: "Textarea",
            props: {
              label: "Release Notes",
              value: { $bindState: "/notesVal" },
              rows: 3,
              maxLength: 200,
              showCount: true,
            },
          },
          "feature-switch": {
            type: "Switch",
            props: {
              label: "Enable Auto Canary",
              checked: { $bindState: "/enabled" },
            },
          },
          "consent-checkbox": {
            type: "Checkbox",
            props: {
              label: "Confirm rollback plan verified",
              checked: { $bindState: "/accepted" },
            },
          },
          "traffic-slider": {
            type: "Slider",
            props: {
              label: "Canary Traffic",
              min: 0,
              max: 100,
              step: 5,
              value: { $bindState: "/trafficPct" },
              showValue: true,
            },
          },
          "region-select": {
            type: "Select",
            props: {
              label: "Primary Region",
              value: { $bindState: "/region" },
              options: [
                { value: "us-east", label: "US East" },
                { value: "eu-west", label: "EU West" },
              ],
            },
          },
          "density-segmented": {
            type: "SegmentedControl",
            props: {
              ariaLabel: "Density",
              value: { $bindState: "/density" },
              options: [
                { value: "compact", label: "Compact" },
                { value: "comfortable", label: "Comfortable" },
              ],
            },
          },
          "workspace-tabs": {
            type: "Tabs",
            props: {
              ariaLabel: "Workspace sections",
              value: { $bindState: "/activeTab" },
              items: [
                { value: "overview", label: "Overview", content: "Overview panel body" },
                { value: "logs", label: "Logs", badge: 3, content: "Streaming logs body" },
              ],
            },
          },
          "policy-accordion": {
            type: "Accordion",
            props: {
              value: { $bindState: "/openFaq" },
              items: [
                { id: "sec-1", title: "Zero-Drift Tokens", content: "All styles use --tone-*." },
                { id: "sec-2", title: "Approval Policy", content: "Destructive actions pause." },
              ],
            },
          },
          "advanced-collapsible": {
            type: "Collapsible",
            props: {
              trigger: "Advanced Diagnostics",
              open: { $bindState: "/detailsOpen" },
            },
            children: ["collapsible-body"],
          },
          "collapsible-body": {
            type: "Text",
            props: { content: "Trace ID: tone-9f31", variant: "mono" },
          },
          "mid-separator": {
            type: "Separator",
            props: { orientation: "horizontal", label: "Telemetry" },
          },
          "tip-callout": {
            type: "Callout",
            props: {
              tone: "info",
              title: "Semantic Polarity",
              message: "Prefer --tone-ink-on-accent on colored surfaces.",
            },
          },
          "status-alert": {
            type: "Alert",
            props: {
              tone: "success",
              title: "Healthy",
              message: "All probes are passing.",
            },
          },
          "deploy-progress": {
            type: "Progress",
            props: {
              label: "Rollout Progress",
              value: { $state: "/trafficPct" },
              max: 100,
              showValue: true,
              tone: "accent",
            },
          },
          "quota-meter": {
            type: "Meter",
            props: {
              label: "Token Budget",
              value: 74,
              min: 0,
              max: 100,
              tone: "usage",
              segments: 10,
              thresholds: [{ value: 85, tone: "destructive", label: "Hard cap" }],
            },
          },
          "loading-skeleton": {
            type: "Skeleton",
            props: { variant: "text", lines: 2 },
          },
          "action-button": {
            type: "Button",
            props: { label: "Deploy Now", variant: "primary" },
          },
        },
      };

      // Confirm our showcase spec covers EVERY core 26 catalog component (58-component full showcase is tested in react-58-chat.test.tsx)
      const usedTypes = new Set(Object.values(fullCatalogSpec.elements).map((el) => el.type));
      expect(Array.from(usedTypes).sort()).toEqual(Object.keys(toneCoreCatalog.components).sort());

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={fullCatalogSpec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      expect(violations).toEqual([]);

      // Verify authentic Tone UI DOM signatures across every rendered component
      expect(
        container.querySelector('[data-spec-key="showcase-card"]')?.getAttribute("data-variant")
      ).toBe("default");
      expect(
        container.querySelector('[data-spec-key="nav-breadcrumb"] [aria-current="page"]')
          ?.textContent
      ).toContain("Release v1");
      expect(container.querySelector('[data-spec-key="top-banner"]')?.getAttribute("role")).toBe(
        "region"
      );
      expect(container.querySelector('[data-spec-key="heading-text"]')?.tagName).toBe("H2");
      expect(
        container.querySelector('[data-spec-key="owner-avatar"] [role="img"]')?.textContent
      ).toBe("AL");
      expect(
        container.querySelector('[data-spec-key="status-badge"]')?.getAttribute("data-tone")
      ).toBe("success");
      expect(container.querySelector('[data-spec-key="shortcut-kbd"]')?.tagName).toBe("KBD");
      expect(container.querySelector('[data-spec-key="shortcut-kbd"]')?.textContent).toBe("⌘K");
      expect(container.querySelector('[data-spec-key="standalone-label"]')?.tagName).toBe("LABEL");
      expect(container.querySelector('[data-spec-key="standalone-label"]')?.textContent).toContain(
        "*"
      );
      expect(
        container.querySelector('[data-spec-key="primary-input"] [data-tone-input-root]')
      ).not.toBeNull();
      expect(
        container.querySelector<HTMLTextAreaElement>('[data-spec-key="notes-textarea"] textarea')
          ?.value
      ).toBe("Canary verified across regions.");
      expect(
        container
          .querySelector('[data-spec-key="feature-switch"] [role="switch"]')
          ?.getAttribute("aria-checked")
      ).toBe("true");
      expect(
        container
          .querySelector('[data-spec-key="consent-checkbox"] [role="checkbox"]')
          ?.getAttribute("aria-checked")
      ).toBe("false");
      expect(
        container.querySelector('[data-spec-key="traffic-slider"] input[type="range"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-spec-key="region-select"] button[aria-haspopup="listbox"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-spec-key="density-segmented"] [role="radiogroup"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-spec-key="workspace-tabs"] [role="tablist"]')
      ).not.toBeNull();
      expect(
        container.querySelector('[data-spec-key="workspace-tabs"] [role="tabpanel"]')?.textContent
      ).toContain("Overview panel body");
      expect(container.querySelector('[data-spec-key="policy-accordion"]')?.textContent).toContain(
        "All styles use --tone-*."
      );
      expect(
        container.querySelector('[data-spec-key="advanced-collapsible"]')?.textContent
      ).toContain("Trace ID: tone-9f31");
      expect(
        container.querySelector('[data-spec-key="mid-separator"]')?.getAttribute("aria-orientation")
      ).toBe("horizontal");
      expect(
        container.querySelector('[data-spec-key="tip-callout"]')?.getAttribute("data-tone")
      ).toBe("info");
      expect(container.querySelector('[data-spec-key="status-alert"]')?.getAttribute("role")).toBe(
        "status"
      );
      expect(
        container.querySelector('[data-spec-key="deploy-progress"]')?.getAttribute("role")
      ).toBe("progressbar");
      expect(
        container
          .querySelector('[data-spec-key="quota-meter"] [role="meter"]')
          ?.getAttribute("aria-valuenow")
      ).toBe("74");
      expect(
        container.querySelector('[data-spec-key="loading-skeleton"] .tone-skeleton')
      ).not.toBeNull();
      expect(
        container
          .querySelector('[data-spec-key="action-button"]')
          ?.getAttribute("data-tone-variant")
      ).toBe("primary");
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

  describe("3. Real user interactions & two-way $bindState across Input, Textarea, Switch, Checkbox, Select, Tabs, SegmentedControl & Button", () => {
    it("drives live DOM interactions on real Tone UI controls and syncs dependent elements & form submission", () => {
      const submittedPayloads: Array<Record<string, unknown>> = [];
      const navigatedEvents: Array<Record<string, unknown>> = [];

      const spec: ToneSpec = {
        root: "release-card",
        state: {
          release: {
            name: "tone-v1",
            notes: "Initial notes",
            autoRollout: false,
            verified: false,
            stage: "staging",
            region: "us-east",
            mode: "preview",
            tab: "config",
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
              "crumb-nav",
              "header-row",
              "mode-segmented",
              "section-tabs",
              "name-input",
              "notes-textarea",
              "region-select",
              "rollout-switch",
              "verified-checkbox",
              "summary-text",
              "action-row",
              "submitted-alert",
            ],
          },
          "crumb-nav": {
            type: "Breadcrumb",
            props: {
              items: [{ label: "Projects" }, { label: "Releases" }],
            },
            on: {
              navigate: {
                action: "navigate",
                params: { to: "/projects", label: { $event: "/label" } },
              },
            },
          },
          "header-row": {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm" },
            children: ["name-badge", "rollout-badge", "verified-badge", "mode-badge", "tab-badge"],
          },
          "name-badge": {
            type: "Badge",
            props: { label: { $state: "/release/name" }, tone: "info", icon: "info" },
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
          "verified-badge": {
            type: "Badge",
            props: {
              label: {
                $cond: { $state: "/release/verified" },
                $then: "Verified",
                $else: "Unverified",
              },
            },
          },
          "mode-badge": {
            type: "Badge",
            props: { label: { $state: "/release/mode" }, tone: "accent" },
          },
          "tab-badge": {
            type: "Badge",
            props: { label: { $state: "/release/tab" }, tone: "ai" },
          },
          "mode-segmented": {
            type: "SegmentedControl",
            props: {
              ariaLabel: "Deploy mode",
              value: { $bindState: "/release/mode" },
              options: [
                { value: "preview", label: "Preview" },
                { value: "canary", label: "Canary" },
                { value: "live", label: "Live" },
              ],
            },
          },
          "section-tabs": {
            type: "Tabs",
            props: {
              ariaLabel: "Release sections",
              value: { $bindState: "/release/tab" },
              items: [
                { value: "config", label: "Config", content: "Config controls active" },
                { value: "audit", label: "Audit", content: "Audit trail active" },
              ],
            },
          },
          "name-input": {
            type: "Input",
            props: {
              label: "Release Name",
              clearable: true,
              value: { $bindState: "/release/name" },
            },
          },
          "notes-textarea": {
            type: "Textarea",
            props: {
              label: "Changelog",
              value: { $bindState: "/release/notes" },
              showCount: true,
              maxLength: 120,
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
              checked: { $bindState: "/release/autoRollout" },
            },
          },
          "verified-checkbox": {
            type: "Checkbox",
            props: {
              label: "QA sign-off complete",
              checked: { $bindState: "/release/verified" },
            },
          },
          "summary-text": {
            type: "Text",
            props: {
              content: {
                $template:
                  "Target: ${/release/name} @ ${/release/region} [${/release/mode}/${/release/tab}] (${/release/stage}) — ${/release/notes}",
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
            props: { label: "Promote to Prod", variant: "secondary", size: "sm" },
            on: {
              press: {
                action: "setState",
                params: { statePath: "/release/stage", value: "production" },
              },
            },
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Ship Release", variant: "primary" },
            on: {
              press: {
                action: "submitForm",
                params: {
                  formId: "release-form",
                  payload: {
                    name: { $state: "/release/name" },
                    notes: { $state: "/release/notes" },
                    autoRollout: { $state: "/release/autoRollout" },
                    verified: { $state: "/release/verified" },
                    stage: { $state: "/release/stage" },
                    region: { $state: "/release/region" },
                    mode: { $state: "/release/mode" },
                    tab: { $state: "/release/tab" },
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
                $template: "Dispatched ${/release/name} to ${/release/region}.",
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
              navigate: (params) => {
                navigatedEvents.push(params);
              },
            }}
          />
        );
      });

      expect(violations).toEqual([]);

      // 1. ToneInput ($bindState)
      const inputEl = container.querySelector<HTMLInputElement>(
        '[data-spec-key="name-input"] input'
      );
      expect(inputEl?.value).toBe("tone-v1");
      act(() => {
        setNativeInputValue(inputEl!, "tone-v1.1");
      });
      expect(container.querySelector('[data-spec-key="name-badge"]')?.textContent).toBe(
        "tone-v1.1"
      );

      // 2. ToneTextarea ($bindState)
      const textareaEl = container.querySelector<HTMLTextAreaElement>(
        '[data-spec-key="notes-textarea"] textarea'
      );
      act(() => {
        setNativeTextareaValue(textareaEl!, "Added A2UI 1.0 schema export");
      });
      expect(textareaEl?.value).toBe("Added A2UI 1.0 schema export");

      // 3. ToneSwitch ($bindState)
      const switchLabel = container
        .querySelector('[data-spec-key="rollout-switch"] [role="switch"]')
        ?.closest("label");
      act(() => {
        switchLabel?.click();
      });
      expect(container.querySelector('[data-spec-key="rollout-badge"]')?.textContent).toBe(
        "Auto Rollout ON"
      );

      // 4. ToneCheckbox ($bindState)
      const checkboxLabel = container
        .querySelector('[data-spec-key="verified-checkbox"] [role="checkbox"]')
        ?.closest("label");
      act(() => {
        checkboxLabel?.click();
      });
      expect(
        container
          .querySelector('[data-spec-key="verified-checkbox"] [role="checkbox"]')
          ?.getAttribute("aria-checked")
      ).toBe("true");
      expect(container.querySelector('[data-spec-key="verified-badge"]')?.textContent).toBe(
        "Verified"
      );

      // 5. ToneSelect ($bindState)
      const selectTrigger = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="region-select"] button[aria-haspopup="listbox"]'
      );
      act(() => {
        selectTrigger?.click();
      });
      const tokyoOption = Array.from(
        document.body.querySelectorAll<HTMLElement>('[role="option"]')
      ).find((el) => el.textContent?.includes("Tokyo"));
      expect(tokyoOption).toBeDefined();
      act(() => {
        tokyoOption?.click();
      });
      expect(selectTrigger?.textContent).toContain("Tokyo");

      // 6. ToneSegmentedControl ($bindState)
      const canaryRadio = Array.from(
        container.querySelectorAll<HTMLButtonElement>(
          '[data-spec-key="mode-segmented"] [role="radio"]'
        )
      ).find((el) => el.textContent?.includes("Canary"));
      expect(canaryRadio).toBeDefined();
      act(() => {
        canaryRadio?.click();
      });
      expect(canaryRadio?.getAttribute("aria-checked")).toBe("true");
      expect(container.querySelector('[data-spec-key="mode-badge"]')?.textContent).toBe("canary");

      // 7. ToneTabs ($bindState)
      const auditTab = Array.from(
        container.querySelectorAll<HTMLButtonElement>('[data-spec-key="section-tabs"] [role="tab"]')
      ).find((el) => el.textContent?.includes("Audit"));
      expect(auditTab).toBeDefined();
      act(() => {
        auditTab?.click();
      });
      expect(auditTab?.getAttribute("aria-selected")).toBe("true");
      expect(container.querySelector('[data-spec-key="tab-badge"]')?.textContent).toBe("audit");
      expect(
        container.querySelector('[data-spec-key="section-tabs"] [role="tabpanel"][tabindex="0"]')
          ?.textContent
      ).toContain("Audit trail active");

      // 8. ToneBreadcrumb navigate action
      const projectsCrumb = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="crumb-nav"] button'
      );
      act(() => {
        projectsCrumb?.click();
      });
      expect(navigatedEvents).toEqual([{ to: "/projects", label: "Projects" }]);

      // 9. ToneButton built-in setState + custom submitForm
      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="promote-btn"]')?.click();
      });
      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="submit-btn"]')?.click();
      });

      expect(submittedPayloads).toEqual([
        {
          formId: "release-form",
          payload: {
            name: "tone-v1.1",
            notes: "Added A2UI 1.0 schema export",
            autoRollout: true,
            verified: true,
            stage: "production",
            region: "ap-tokyo",
            mode: "canary",
            tab: "audit",
          },
        },
      ]);
      expect(container.querySelector('[data-spec-key="submitted-alert"]')?.textContent).toContain(
        "Dispatched tone-v1.1 to ap-tokyo."
      );
    });

    it("drives two-way $bindState on ToneSlider, ToneAccordion, and ToneCollapsible in live DOM", () => {
      const stateSnapshots: Array<Readonly<Record<string, unknown>>> = [];

      const spec: ToneSpec = {
        root: "controls-card",
        state: {
          weight: 30,
          openSections: ["s1"],
          drawerOpen: false,
        },
        elements: {
          "controls-card": {
            type: "Card",
            props: { title: "Interactive Disclosure & Range Controls" },
            children: [
              "weight-slider",
              "weight-meter",
              "faq-accordion",
              "extra-collapsible",
              "state-text",
            ],
          },
          "weight-slider": {
            type: "Slider",
            props: {
              label: "Traffic Weight",
              min: 0,
              max: 100,
              step: 10,
              value: { $bindState: "/weight" },
            },
          },
          "weight-meter": {
            type: "Meter",
            props: {
              label: "Live Weight Meter",
              value: { $state: "/weight" },
              min: 0,
              max: 100,
              tone: "usage",
            },
          },
          "faq-accordion": {
            type: "Accordion",
            props: {
              type: "single",
              value: { $bindState: "/openSections" },
              items: [
                { id: "s1", title: "First Policy", content: "Policy one detail" },
                { id: "s2", title: "Second Policy", content: "Policy two detail" },
              ],
            },
          },
          "extra-collapsible": {
            type: "Collapsible",
            props: {
              trigger: "Show Raw Config",
              open: { $bindState: "/drawerOpen" },
            },
            children: ["drawer-content"],
          },
          "drawer-content": {
            type: "Text",
            props: { content: "Raw JSON payload ready", variant: "mono" },
          },
          "state-text": {
            type: "Text",
            props: {
              content: { $template: "weight=${/weight}|open=${/drawerOpen}" },
              variant: "caption",
            },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            onStateChange={(next) => stateSnapshots.push(next)}
          />
        );
      });

      // 1. ToneSlider range input change updates bound state and ToneMeter live
      const rangeInput = container.querySelector<HTMLInputElement>(
        '[data-spec-key="weight-slider"] input[type="range"]'
      );
      expect(rangeInput).not.toBeNull();
      act(() => {
        setNativeInputValue(rangeInput!, "70");
      });
      expect(
        container
          .querySelector('[data-spec-key="weight-meter"] [role="meter"]')
          ?.getAttribute("aria-valuenow")
      ).toBe("70");
      expect(container.querySelector('[data-spec-key="state-text"]')?.textContent).toBe(
        "weight=70|open=false"
      );

      // 2. ToneAccordion clicking Second Policy updates bound openSections array
      const secondTrigger = Array.from(
        container.querySelectorAll<HTMLButtonElement>('[data-spec-key="faq-accordion"] button')
      ).find((el) => el.textContent?.includes("Second Policy"));
      expect(secondTrigger).toBeDefined();
      act(() => {
        secondTrigger?.click();
      });
      expect(stateSnapshots.at(-1)?.openSections).toEqual(["s2"]);

      // 3. ToneCollapsible trigger toggles bound /drawerOpen boolean
      const collapsibleTrigger = container.querySelector<HTMLButtonElement>(
        '[data-spec-key="extra-collapsible"] button'
      );
      expect(collapsibleTrigger).not.toBeNull();
      act(() => {
        collapsibleTrigger?.click();
      });
      expect(container.querySelector('[data-spec-key="state-text"]')?.textContent).toBe(
        "weight=70|open=true"
      );
    });
  });

  describe("4. Conditional visibility (visible) & state-to-state comparisons", () => {
    it("evaluates all visibility operators including state-to-state comparisons", () => {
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

      const overAlert = container.querySelector('[data-spec-key="over-budget-alert"]');
      expect(overAlert).not.toBeNull();
      expect(overAlert?.getAttribute("role")).toBe("alert");
      expect(container.querySelector('[data-spec-key="within-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="guard-disabled-alert"]')).toBeNull();

      const switchLabel = container.querySelector('[role="switch"]')?.closest("label");
      act(() => {
        switchLabel?.click();
      });
      expect(container.querySelector('[data-spec-key="over-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="guard-disabled-alert"]')).not.toBeNull();

      act(() => {
        switchLabel?.click();
      });
      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="raise-limit-btn"]')?.click();
      });
      expect(container.querySelector('[data-spec-key="over-budget-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="within-budget-alert"]')).not.toBeNull();
    });
  });

  describe("5. Reactive watch listeners & cascade protection", () => {
    it("fires watch handlers only when watched paths change and ignores hidden watchers", () => {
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
                  params: { statePath: "/form/city", value: "" },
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
            props: { label: "Country Code", value: { $bindState: "/form/country" } },
          },
          "city-badge": {
            type: "Badge",
            props: { label: { $template: "City:${/form/city}" } },
          },
          "endpoint-text": {
            type: "Text",
            props: { content: { $state: "/form/endpoint" }, variant: "mono" },
          },
          "set-jp-btn": {
            type: "Button",
            props: { label: "Switch to JP" },
            on: {
              press: { action: "setState", params: { statePath: "/form/country", value: "JP" } },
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

      expect(trackSpy).not.toHaveBeenCalled();

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="set-jp-btn"]')?.click();
      });

      expect(trackSpy).toHaveBeenCalledTimes(1);
      expect(trackSpy.mock.calls[0]?.[0]).toEqual({
        field: "country",
        value: "JP",
        previousValue: "US",
        reason: "Country switched to JP",
      });
      expect(container.querySelector('[data-spec-key="city-badge"]')?.textContent).toBe("City:");
      expect(container.querySelector('[data-spec-key="endpoint-text"]')?.textContent).toBe(
        "https://JP.tone.dev"
      );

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

    it("halts cyclic watch cascades cleanly via cascade depth guard", () => {
      const violations: ToneValidationViolation[] = [];
      const spec: ToneSpec = {
        root: "loop-card",
        state: { a: false, b: false },
        elements: {
          "loop-card": {
            type: "Card",
            props: { title: "Cascade Guard" },
            children: ["kick-btn"],
            watch: {
              "/a": { action: "toggleState", params: { statePath: "/b" } },
              "/b": { action: "toggleState", params: { statePath: "/a" } },
            },
          },
          "kick-btn": {
            type: "Button",
            props: { label: "Start Loop" },
            on: {
              press: { action: "toggleState", params: { statePath: "/a" } },
            },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="kick-btn"]')?.click();
      });

      expect(
        violations.some(
          (v) => v.code === "INVALID_SPEC" && v.message.includes("Watch cascade depth exceeded")
        )
      ).toBe(true);
    });
  });

  describe("6. Destructive action human approval gating (onApprovalRequired)", () => {
    const destructiveSpec: ToneSpec = {
      root: "danger-card",
      state: { targetId: "dep-prod-42", deleted: false },
      elements: {
        "danger-card": {
          type: "Card",
          props: { title: "Danger Zone" },
          children: ["delete-btn", "deleted-alert"],
        },
        "delete-btn": {
          type: "Button",
          props: { label: "Delete Deployment", variant: "destructive" },
          on: {
            press: {
              action: "deleteResource",
              params: {
                resourceType: "deployment",
                resourceId: { $state: "/targetId" },
                reason: "Decommission legacy cluster",
              },
            },
          },
        },
        "deleted-alert": {
          type: "Alert",
          visible: { $state: "/deleted" },
          props: {
            tone: "destructive",
            title: "Deleted",
            message: { $template: "Removed ${/targetId}" },
          },
        },
      },
    };

    it("fails closed when onApprovalRequired is not configured", async () => {
      const deleteSpy = vi.fn();
      const violations: ToneValidationViolation[] = [];

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={destructiveSpec}
            registry={toneRegistry}
            actionHandlers={{ deleteResource: deleteSpy }}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="delete-btn"]')?.click();
        await flushMicrotasks();
      });

      expect(deleteSpy).not.toHaveBeenCalled();
      expect(violations).toHaveLength(1);
      expect(violations[0]?.code).toBe("APPROVAL_REQUIRED");
      expect(violations[0]?.actionName).toBe("deleteResource");
      expect(violations[0]?.elementKey).toBe("delete-btn");
    });

    it("pauses destructive execution until human approves via async onApprovalRequired", async () => {
      const deleteSpy = vi.fn((_params, ctx) => {
        ctx.setState("/deleted", true);
      });
      const approvalRequests: ToneApprovalRequest[] = [];
      let resolveApproval: ((decision: { approved: boolean; reason?: string }) => void) | null =
        null;

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={destructiveSpec}
            registry={toneRegistry}
            actionHandlers={{ deleteResource: deleteSpy }}
            onApprovalRequired={(request) => {
              approvalRequests.push(request);
              return new Promise((resolve) => {
                resolveApproval = resolve;
              });
            }}
          />
        );
      });

      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="delete-btn"]')?.click();
        await flushMicrotasks();
      });

      // Paused awaiting human decision: handler must NOT have run yet
      expect(approvalRequests).toHaveLength(1);
      expect(approvalRequests[0]).toEqual(
        expect.objectContaining({
          action: "deleteResource",
          risk: "destructive",
          elementKey: "delete-btn",
          eventName: "press",
          params: {
            resourceType: "deployment",
            resourceId: "dep-prod-42",
            reason: "Decommission legacy cluster",
          },
        })
      );
      expect(deleteSpy).not.toHaveBeenCalled();
      expect(container.querySelector('[data-spec-key="deleted-alert"]')).toBeNull();

      // Human clicks Approve
      await act(async () => {
        resolveApproval?.({ approved: true });
        await flushMicrotasks();
      });

      expect(deleteSpy).toHaveBeenCalledTimes(1);
      expect(container.querySelector('[data-spec-key="deleted-alert"]')?.textContent).toContain(
        "Removed dep-prod-42"
      );
    });

    it("blocks destructive execution and reports APPROVAL_REJECTED when human rejects", async () => {
      const deleteSpy = vi.fn();
      const violations: ToneValidationViolation[] = [];

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={destructiveSpec}
            registry={toneRegistry}
            actionHandlers={{ deleteResource: deleteSpy }}
            onValidationError={(v) => violations.push(v)}
            onApprovalRequired={() => ({
              approved: false,
              reason: "Operator aborted deletion",
            })}
          />
        );
      });

      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="delete-btn"]')?.click();
        await flushMicrotasks();
      });

      expect(deleteSpy).not.toHaveBeenCalled();
      expect(violations).toHaveLength(1);
      expect(violations[0]?.code).toBe("APPROVAL_REJECTED");
      expect(violations[0]?.message).toContain("Operator aborted deletion");
    });

    it("fails closed when onApprovalRequired throws and does not gate non-destructive actions", async () => {
      const deleteSpy = vi.fn();
      const notifySpy = vi.fn();
      const approvalSpy = vi.fn(() => {
        throw new Error("Approval service unreachable");
      });
      const violations: ToneValidationViolation[] = [];

      const mixedSpec: ToneSpec = {
        root: "box",
        elements: {
          box: {
            type: "Stack",
            props: { direction: "horizontal", gap: "sm" },
            children: ["safe-notify-btn", "danger-delete-btn"],
          },
          "safe-notify-btn": {
            type: "Button",
            props: { label: "Notify", variant: "secondary" },
            on: { press: { action: "notify", params: { title: "Ping" } } },
          },
          "danger-delete-btn": {
            type: "Button",
            props: { label: "Destroy", variant: "destructive" },
            on: {
              press: {
                action: "deleteResource",
                params: { resourceType: "apiKey", resourceId: "key-9" },
              },
            },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={mixedSpec}
            registry={toneRegistry}
            actionHandlers={{ notify: notifySpy, deleteResource: deleteSpy }}
            onApprovalRequired={approvalSpy}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      // Read-risk action executes directly without invoking onApprovalRequired
      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="safe-notify-btn"]')?.click();
        await flushMicrotasks();
      });
      expect(notifySpy).toHaveBeenCalledTimes(1);
      expect(approvalSpy).not.toHaveBeenCalled();

      // Destructive action fails closed when approval handler throws
      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="danger-delete-btn"]')?.click();
        await flushMicrotasks();
      });
      expect(approvalSpy).toHaveBeenCalledTimes(1);
      expect(deleteSpy).not.toHaveBeenCalled();
      expect(violations.some((v) => v.code === "APPROVAL_REJECTED")).toBe(true);
    });
  });

  describe("7. Progressive streaming via applySpecPatch (RFC 6902) & useToneSpecStream", () => {
    it("incrementally streams add/replace/remove patches onto mounted Tone UI while preserving user input", () => {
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

      const inputEl = container.querySelector<HTMLInputElement>("input");
      act(() => {
        setNativeInputValue(inputEl!, "User Edited Title");
      });

      const chunk1 = parseSpecPatchLines(`
        {"op":"add","path":"/elements/status-badge","value":{"type":"Badge","props":{"label":{"$template":"Status: \${/status} | \${/draft/title}"},"tone":"success","icon":"check"}}}
        {"op":"add","path":"/elements/stream-card/children/-","value":"status-badge"}
      `);
      const specAfterChunk1 = applySpecPatches(initialSpec, chunk1);

      act(() => {
        root.render(<ToneSpecRenderer spec={specAfterChunk1} registry={toneRegistry} />);
      });

      expect(container.querySelector('[data-spec-key="status-badge"]')?.textContent).toBe(
        "Status: streaming | User Edited Title"
      );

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

    it("merges external state, handles toggleState/resetState/clearable ToneInput, and patches via useToneSpecStream", () => {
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
            props: { label: "Query", clearable: true, value: { $bindState: "/form/query" } },
          },
          "role-text": {
            type: "Text",
            props: { content: { $template: "Role: ${/form/role} | Query: ${/form/query}" } },
          },
          "toggle-btn": {
            type: "Button",
            props: { label: "Toggle Advanced" },
            on: { press: { action: "toggleState", params: { statePath: "/advanced" } } },
          },
          "reset-btn": {
            type: "Button",
            props: { label: "Reset All", variant: "ghost" },
            on: { press: { action: "resetState", params: {} } },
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

      expect(container.querySelector('[data-spec-key="role-text"]')?.textContent).toBe(
        "Role: maintainer | Query: override"
      );

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="toggle-btn"]')?.click();
      });
      expect(container.querySelector('[data-spec-key="advanced-badge"]')).not.toBeNull();

      const clearBtn = container.querySelector<HTMLButtonElement>(
        'button[aria-label="清除"], button[aria-label="Clear"]'
      );
      expect(clearBtn).not.toBeNull();
      act(() => {
        clearBtn?.click();
      });
      expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("");

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="reset-btn"]')?.click();
      });
      expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("override");
      expect(container.querySelector('[data-spec-key="advanced-badge"]')).toBeNull();
      expect(changeLog.length).toBeGreaterThanOrEqual(3);

      act(() => {
        streamApi?.applyPatch({
          op: "replace",
          path: "/elements/card/props/title",
          value: "Patched via Hook",
        });
      });
      expect(container.querySelector("h3")?.textContent).toBe("Patched via Hook");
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

  describe("8. Strict catalog security boundary", () => {
    it("blocks unknown components, XSS props, javascript: URLs, inline handlers, prototype pollution, invalid enums, and rogue actions while preserving valid siblings", () => {
      const violations: ToneValidationViolation[] = [];
      const maliciousHandler = vi.fn();

      const protoPollutingProps = JSON.parse(
        '{"title":"Oops","__proto__":{"pwned":true}}'
      ) as Record<string, unknown>;

      const hostileSpec: ToneSpec = {
        root: "shell",
        state: {
          scheme: "javascript",
        },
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
              "js-url-avatar",
              "data-html-avatar",
              "data-html-crumb",
              "dynamic-js-crumb",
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
            props: { label: "Inline Handler", onClick: "alert(1)" },
          },
          "proto-card": {
            type: "Card",
            props: protoPollutingProps,
          },
          "js-url-avatar": {
            type: "Avatar",
            props: { name: "Evil", src: "javascript:alert(1)" },
          },
          "data-html-avatar": {
            type: "Avatar",
            props: {
              name: "DataHtml",
              src: "data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg==",
            },
          },
          "data-html-crumb": {
            type: "Breadcrumb",
            props: {
              items: [
                { label: "Inject", href: "data:text/html,<script>alert(1)</script>" },
                { label: "Now" },
              ],
            },
          },
          "dynamic-js-crumb": {
            type: "Breadcrumb",
            props: {
              items: [
                { label: "Home", href: { $template: "${/scheme}:alert(2)" } },
                { label: "Now" },
              ],
            },
          },
          "bad-enum-alert": {
            type: "Alert",
            props: { tone: "neon-rainbow", title: "Invalid Tone" },
          },
          "unknown-prop-card": {
            type: "Card",
            props: { title: "Extra Prop", unregisteredFlag: true },
          },
          "rogue-action-btn": {
            type: "Button",
            props: { label: "Trigger Rogue Action", variant: "secondary" },
            on: { press: { action: "execShell", params: { cmd: "id" } } },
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
            actionHandlers={{ execShell: maliciousHandler }}
          />
        );
      });

      expect(container.querySelector('[data-spec-key="safe-badge"]')?.textContent).toBe(
        "Safe Sibling Rendered"
      );
      expect(container.querySelector("script")).toBeNull();
      expect(container.querySelector("#xss-img")).toBeNull();
      expect(container.querySelector('[data-spec-key="xss-card"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="inline-handler-btn"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="proto-card"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="js-url-avatar"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="data-html-avatar"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="data-html-crumb"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="dynamic-js-crumb"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="bad-enum-alert"]')).toBeNull();
      expect(container.querySelector('[data-spec-key="unknown-prop-card"]')).toBeNull();
      expect(({} as Record<string, unknown>).pwned).toBeUndefined();

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="rogue-action-btn"]')?.click();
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
      expect(byElementOrAction.get("js-url-avatar")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("data-html-avatar")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("data-html-crumb")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("dynamic-js-crumb")?.code).toBe("FORBIDDEN_PROP");
      expect(byElementOrAction.get("bad-enum-alert")?.code).toBe("INVALID_PROPS");
      expect(byElementOrAction.get("unknown-prop-card")?.code).toBe("INVALID_PROPS");
      expect(byElementOrAction.get("cycle-a")?.code).toBe("CYCLE_DETECTED");
      const rogueViolation = violations.find((v) => v.actionName === "execShell");
      expect(rogueViolation?.code).toBe("UNKNOWN_ACTION");
      expect(rogueViolation?.elementKey).toBe("rogue-action-btn");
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
            on: { press: { action: "submitForm", params: { formId: "" } } },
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

      expect(container.querySelector('[data-blocked-code="UNKNOWN_COMPONENT"]')?.textContent).toBe(
        "Blocked:unknown-widget"
      );

      act(() => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="bad-params-btn"]')?.click();
        container.querySelector<HTMLButtonElement>('[data-spec-key="proto-state-btn"]')?.click();
      });

      expect(submitSpy).not.toHaveBeenCalled();
      expect(({} as Record<string, unknown>).pollutedState).toBeUndefined();
      expect(violations.some((v) => v.code === "INVALID_ACTION_PARAMS")).toBe(true);
      expect(violations.some((v) => v.code === "FORBIDDEN_PROP")).toBe(true);
    });

    it("enforces strict URL allowlist (blocking control-char javascript:, data:image/svg+xml, xhtml, text/javascript)", () => {
      // Allowed schemes and relative paths
      expect(isSafeCatalogUrl("https://tonenote.chendahuang.com/docs")).toBe(true);
      expect(isSafeCatalogUrl("http://localhost:3000/preview")).toBe(true);
      expect(isSafeCatalogUrl("mailto:team@example.com")).toBe(true);
      expect(isSafeCatalogUrl("tel:+14155550100")).toBe(true);
      expect(isSafeCatalogUrl("/workspaces/tone")).toBe(true);
      expect(isSafeCatalogUrl("#section-top")).toBe(true);
      expect(isSafeCatalogUrl("./sibling")).toBe(true);
      expect(isSafeCatalogUrl("../parent")).toBe(true);

      // Blocked XSS bypass payloads
      const blockedUrls = [
        "java\tscript:alert(1)",
        "java\nscript:alert(1)",
        "\u0001javascript:alert(1)",
        "data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9YWxlcnQoMSk+PC9zdmc+",
        "data:application/xhtml+xml,<html xmlns='http://www.w3.org/1999/xhtml'/>",
        "data:text/javascript,alert(1)",
        "vbscript:msgbox(1)",
        "file:///etc/passwd",
        "//evil.example/payload.js",
      ];

      for (const badUrl of blockedUrls) {
        expect(isSafeCatalogUrl(badUrl), `should block ${JSON.stringify(badUrl)}`).toBe(false);
        const propRes = toneCatalog.validateProps("Breadcrumb", {
          items: [{ label: "Home", href: badUrl }, { label: "Now" }],
        });
        expect(propRes.ok).toBe(false);
        if (!propRes.ok) {
          expect(propRes.code).toBe("FORBIDDEN_PROP");
        }
      }
    });

    it("blocks 26-node diamond DAG exponential DoS and deep nesting in both validateSpec and ToneSpecRenderer", () => {
      // Build a 26-level diamond DAG (only 27 elements in JSON, but 2^26 leaf expansions!)
      const dagElements: Record<string, ToneSpec["elements"][string]> = {};
      for (let i = 0; i < 26; i += 1) {
        dagElements[`n${i}`] = {
          type: "Stack",
          props: { direction: "vertical", gap: "xs" },
          children: [`n${i + 1}`, `n${i + 1}`],
        };
      }
      dagElements.n26 = {
        type: "Badge",
        props: { label: "Leaf", tone: "neutral" },
      };
      const dagSpec: ToneSpec = { root: "n0", elements: dagElements };

      const staticRes = toneCatalog.validateSpec(dagSpec);
      expect(staticRes.ok).toBe(false);
      if (!staticRes.ok) {
        expect(staticRes.code).toBe("INVALID_SPEC");
        expect(staticRes.message).toContain(String(MAX_RENDER_NODES));
      }

      const dagViolations: ToneValidationViolation[] = [];
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={dagSpec}
            registry={toneRegistry}
            onValidationError={(v) => dagViolations.push(v)}
          />
        );
      });
      expect(dagViolations.some((v) => v.code === "INVALID_SPEC")).toBe(true);
      expect(container.querySelectorAll('[data-slot="tone-stack"]').length).toBeLessThanOrEqual(
        MAX_RENDER_NODES
      );

      // Build a chain deeper than MAX_SPEC_DEPTH (32)
      const deepElements: Record<string, ToneSpec["elements"][string]> = {};
      for (let i = 0; i <= MAX_SPEC_DEPTH + 2; i += 1) {
        deepElements[`d${i}`] =
          i === MAX_SPEC_DEPTH + 2
            ? { type: "Text", props: { content: "Too deep" } }
            : { type: "Stack", props: {}, children: [`d${i + 1}`] };
      }
      const deepSpec: ToneSpec = { root: "d0", elements: deepElements };
      const deepCheck = toneCatalog.validateSpec(deepSpec);
      expect(deepCheck.ok).toBe(false);
      if (!deepCheck.ok) {
        expect(deepCheck.code).toBe("INVALID_SPEC");
        expect(deepCheck.message).toContain(String(MAX_SPEC_DEPTH));
      }
    });

    it("sanitizes __proto__/constructor/prototype in spec.state and applySpecPatch without crashing or polluting", () => {
      const hostileState = JSON.parse(
        '{"safe":"ok","__proto__":{"pollutedFromState":true},"nested":{"constructor":{"prototype":{"pollutedNested":true}},"ok":1}}'
      ) as Record<string, unknown>;

      const spec: ToneSpec = {
        root: "text",
        state: hostileState,
        elements: {
          text: { type: "Text", props: { content: { $state: "/safe" } } },
        },
      };

      const violations: ToneValidationViolation[] = [];
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      expect(container.textContent).toContain("ok");
      expect(({} as Record<string, unknown>).pollutedFromState).toBeUndefined();
      expect(({} as Record<string, unknown>).pollutedNested).toBeUndefined();

      // Updating spec.state via rerender with hostile keys must not throw inside useEffect
      const updatedState = JSON.parse(
        '{"safe":"updated","__proto__":{"pollutedUpdate":true}}'
      ) as Record<string, unknown>;
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={{ ...spec, state: updatedState }}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });
      expect(container.textContent).toContain("updated");
      expect(({} as Record<string, unknown>).pollutedUpdate).toBeUndefined();

      // applySpecPatch strips prototype-pollution keys inside patch.value
      const hostilePatchValue = JSON.parse(
        '{"label":"Clean","__proto__":{"pollutedPatch":true}}'
      ) as Record<string, unknown>;
      const patched = applySpecPatch(spec, {
        op: "add",
        path: "/state/extra",
        value: hostilePatchValue,
      });
      expect(Object.prototype.hasOwnProperty.call(patched.state?.extra ?? {}, "__proto__")).toBe(
        false
      );
      expect(({} as Record<string, unknown>).pollutedPatch).toBeUndefined();
    });

    it("catches missing required props and invalid static subfields during validateSpec with dynamic expressions", () => {
      const missingLabelSpec: ToneSpec = {
        root: "btn",
        elements: {
          btn: { type: "Button", props: { variant: "primary" } },
        },
      };
      const missingRes = toneCatalog.validateSpec(missingLabelSpec);
      expect(missingRes.ok).toBe(false);
      if (!missingRes.ok) {
        expect(missingRes.code).toBe("INVALID_PROPS");
        expect(missingRes.issues.some((i) => i.includes("label"))).toBe(true);
      }

      // Nested array containing a dynamic expression must still validate static sibling fields
      const partialDynamicSpec: ToneSpec = {
        root: "crumbs",
        elements: {
          crumbs: {
            type: "Breadcrumb",
            props: {
              items: [{ label: 12345 as unknown as string, href: { $state: "/home" } }],
            },
          },
        },
      };
      const partialRes = toneCatalog.validateSpec(partialDynamicSpec);
      expect(partialRes.ok).toBe(false);
      if (!partialRes.ok) {
        expect(partialRes.code).toBe("INVALID_PROPS");
        expect(partialRes.issues.some((i) => i.includes("items[0].label"))).toBe(true);
      }
    });

    it("forwards Sparkline responsive prop through catalog/registry and fixes ToneSparkline edge cases", () => {
      const sparkSpec: ToneSpec = {
        root: "spark",
        elements: {
          spark: {
            type: "Sparkline",
            props: {
              data: [10, 22, 18, 35, 29],
              responsive: true,
              interactive: true,
              labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              ariaLabel: "Weekly throughput",
            },
          },
        },
      };
      expect(toneCatalog.validateSpec(sparkSpec).ok).toBe(true);

      act(() => {
        root.render(<ToneSpecRenderer spec={sparkSpec} registry={toneRegistry} />);
      });
      const specHost = container.querySelector<HTMLElement>('[data-spec-key="spark"]');
      expect(specHost?.className).toContain("w-full");

      // ToneSparkline must NOT treat max-w-full / min-w-full as w-full responsive
      act(() => {
        root.render(
          <ToneSparkline
            data={[10, 20, 30, 40]}
            width={96}
            className="max-w-full min-w-full"
            ariaLabel="Fixed sparkline"
          />
        );
      });
      const fixedSvg = container.querySelector<SVGSVGElement>('svg[aria-label="Fixed sparkline"]');
      expect(fixedSvg).not.toBeNull();
      expect(fixedSvg?.getAttribute("width")).toBe("96");
      expect(container.querySelector("span.w-full")).toBeNull();

      // Interactive ToneSparkline: Home/End keys, IME guard, and clamped tooltip inside narrow container
      act(() => {
        root.render(
          <ToneSparkline
            data={[12, 48, 25, 91]}
            labels={["Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026"]}
            width={84}
            interactive
            animate={false}
            ariaLabel="Interactive spark"
          />
        );
      });
      const interactiveSvg = container.querySelector<SVGSVGElement>(
        'svg[aria-label="Interactive spark"]'
      )!;
      act(() => {
        interactiveSvg.focus();
        interactiveSvg.dispatchEvent(new KeyboardEvent("keydown", { key: "Home", bubbles: true }));
      });
      expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe("Jan 2026: 12");

      // IME composition must be ignored
      const imeEvent = new KeyboardEvent("keydown", { key: "End", bubbles: true });
      Object.defineProperty(imeEvent, "isComposing", { value: true });
      act(() => {
        interactiveSvg.dispatchEvent(imeEvent);
      });
      expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe("Jan 2026: 12");

      // Non-IME End jumps to last point and tooltip left is clamped >= 0 inside container width
      act(() => {
        interactiveSvg.dispatchEvent(new KeyboardEvent("keydown", { key: "End", bubbles: true }));
      });
      expect(container.querySelector('[aria-live="polite"]')?.textContent).toBe("Apr 2026: 91");
      const tip = container.querySelector<HTMLElement>(".tone-glass-floating");
      expect(tip).not.toBeNull();
      expect(Number.parseFloat(tip?.style.left || "0")).toBeGreaterThanOrEqual(0);
      expect(Number.parseFloat(tip?.style.maxWidth || "0")).toBeLessThanOrEqual(84);
    });

    it("ToneNumberKeyboard avoids stale closure during long-press delete and supports Enter/Space", () => {
      vi.useFakeTimers();
      try {
        function PinHarness() {
          const [pin, setPin] = React.useState("12345");
          // Intentionally non-functional closure capturing `pin` from current render
          const handleDelete = () => setPin(pin.slice(0, -1));
          return (
            <div>
              <output data-testid="pin">{pin}</output>
              <ToneNumberKeyboard
                inline
                open
                mode="sidebar"
                locale="en"
                onInput={(k) => setPin(pin + k)}
                onDelete={handleDelete}
              />
            </div>
          );
        }

        act(() => {
          root.render(<PinHarness />);
        });
        const deleteBtn = container.querySelector<HTMLButtonElement>(
          'button[aria-label="Delete"]'
        )!;
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("12345");

        // Holding pointerDown waits 420ms before first delete (prevents accidental inline scroll delete),
        // then interval ticks delete 2 more digits using fresh closure.
        act(() => {
          deleteBtn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, button: 0 }));
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("12345");
        act(() => {
          vi.advanceTimersByTime(420);
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("1234");
        act(() => {
          vi.advanceTimersByTime(75);
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("123");
        act(() => {
          vi.advanceTimersByTime(75);
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("12");
        act(() => {
          deleteBtn.dispatchEvent(new PointerEvent("pointerup", { bubbles: true }));
          // Trailing click synthesized after long-press release must not double-delete
          deleteBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("12");

        // Standard click (tap / mouse / VoiceOver / TalkBack / native button Enter/Space) deletes cleanly
        act(() => {
          deleteBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("1");
        act(() => {
          deleteBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(container.querySelector('[data-testid="pin"]')?.textContent).toBe("");
      } finally {
        vi.useRealTimers();
      }
    });

    it("keeps registry page-transition and visual-viewport modules in parity with core/web", () => {
      // Query/hash stripping and case-insensitive locale stripping
      expect(
        resolveRegistryNavDirection("/ZH/components?next=a/b/c", "/zh/components#overview")
      ).toBe("sibling");
      expect(
        resolveRegistryNavDirection("/EN/components?tab=1", "/en/components/button?view=code")
      ).toBe("forward");

      // Idempotent unsubscribe in visual-viewport protects global ref count
      const listeners = new Map<string, Set<EventListener>>();
      const mockVV = {
        height: 500,
        offsetTop: 0,
        addEventListener: (type: string, fn: EventListener) => {
          if (!listeners.has(type)) listeners.set(type, new Set());
          listeners.get(type)!.add(fn);
        },
        removeEventListener: (type: string, fn: EventListener) => {
          listeners.get(type)?.delete(fn);
        },
      };
      const origVV = Object.getOwnPropertyDescriptor(window, "visualViewport");
      const origInnerHeight = Object.getOwnPropertyDescriptor(window, "innerHeight");
      Object.defineProperty(window, "visualViewport", { configurable: true, value: mockVV });
      Object.defineProperty(window, "innerHeight", { configurable: true, value: 844 });
      try {
        const unsubA = subscribeRegistryVisualViewport(() => {});
        const unsubB = subscribeRegistryVisualViewport(() => {});
        expect(document.documentElement.style.getPropertyValue("--tone-keyboard-inset")).toBe(
          "344px"
        );
        // Calling unsubA twice must NOT decrement unsubB's ref count
        unsubA();
        unsubA();
        expect(document.documentElement.style.getPropertyValue("--tone-keyboard-inset")).toBe(
          "344px"
        );
        unsubB();
        expect(document.documentElement.style.getPropertyValue("--tone-keyboard-inset")).toBe(
          "0px"
        );
      } finally {
        if (origVV) Object.defineProperty(window, "visualViewport", origVV);
        else delete (window as { visualViewport?: unknown }).visualViewport;
        if (origInnerHeight) Object.defineProperty(window, "innerHeight", origInnerHeight);
      }
    });
  });
});
