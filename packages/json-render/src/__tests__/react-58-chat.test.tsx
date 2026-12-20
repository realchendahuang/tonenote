// @vitest-environment happy-dom

import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
  defineToneCatalog,
  TONE_STANDARD_COMPONENT_GROUPS,
  toneCatalog,
  toneCoreCatalog,
  type ToneComponentCategory,
} from "../catalog.ts";
import {
  createToneGenUITools,
  createTonePromptToolResult,
  deserializeToneMessageState,
  serializeToneMessageState,
  shouldContinueAfterTonePrompt,
  ToneGenUIMessage,
  type ToneChatActionContinueEvent,
  type TonePromptSubmissionPayload,
} from "../chat.tsx";
import {
  createToneGenUIEventBus,
  estimatePromptTokens,
  type ToneSpec,
  type ToneValidationViolation,
} from "../core/index.ts";
import {
  createToneRegistry,
  toneCoreRegistry,
  toneRegistry,
  type ToneComponentRenderContext,
} from "../registry.tsx";
import { ToneSpecRenderer, useToneSpecStream } from "../renderer.tsx";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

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

function makeByteStream(text: string, chunkBytes = 12): ReadableStream<Uint8Array> {
  const bytes = new TextEncoder().encode(text);
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (let i = 0; i < bytes.length; i += chunkBytes) {
        controller.enqueue(bytes.slice(i, i + chunkBytes));
      }
      controller.close();
    },
  });
}

describe("@tone-ui/json-render Wave 2: 58 React Components, Core Runtime Renderer & Chat GenUI Loop", () => {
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

  describe("1. Full 58-component Catalog & Registry parity across all 8 canonical categories", () => {
    it("registers exactly 58 standard Tone components matching blueprint group counts and mounts every single one in DOM", () => {
      const expectedCounts: Record<ToneComponentCategory, number> = {
        layout: 6,
        feedback: 10,
        input: 10,
        navigation: 3,
        data: 6,
        charts: 11,
        overlay: 4,
        ai: 9,
      };

      const allNames = Object.keys(toneCatalog.components);
      expect(allNames).toHaveLength(59);
      expect(Object.keys(toneCoreCatalog.components)).toHaveLength(26);
      expect(Object.keys(toneRegistry.components)).toHaveLength(59);
      expect(Object.keys(toneCoreRegistry.components)).toHaveLength(26);

      // Verify exact group membership & counts
      for (const [cat, expectedCount] of Object.entries(expectedCounts) as Array<
        [ToneComponentCategory, number]
      >) {
        const actual = allNames
          .filter(
            (name) =>
              toneCatalog.components[name as keyof typeof toneCatalog.components].category === cat
          )
          .sort();
        const canonical = [...TONE_STANDARD_COMPONENT_GROUPS[cat]].sort();
        expect(actual).toEqual(canonical);
        expect(actual).toHaveLength(expectedCount);
      }

      // Prompt size & compression benchmarks
      const coreCompact = toneCoreCatalog.prompt();
      const fullCompact = toneCatalog.prompt();
      const fullVerbose = toneCatalog.prompt({ format: "verbose" });
      expect(coreCompact.length).toBeLessThanOrEqual(10_000);
      expect(estimatePromptTokens(coreCompact)).toBeLessThanOrEqual(2_500);
      expect(1 - fullCompact.length / fullVerbose.length).toBeGreaterThanOrEqual(0.65);

      const aiAndChartsPrompt = toneCatalog.prompt({ includeGroups: ["charts", "ai"] });
      expect(aiAndChartsPrompt).toContain("#### [charts]");
      expect(aiAndChartsPrompt).toContain("#### [ai]");
      expect(aiAndChartsPrompt).toContain("### RadialGauge");
      expect(aiAndChartsPrompt).toContain("### ContextTray");
      expect(aiAndChartsPrompt).not.toContain("### Accordion");

      // Synchronized JSON Schema & A2UI 1.0 exports for all 58 components
      const jsonSchema = toneCatalog.toJsonSchema();
      const a2ui = toneCatalog.toA2UICatalog();
      expect(Object.keys(jsonSchema.components)).toHaveLength(59);
      expect(Object.keys(a2ui.components)).toHaveLength(59);
      expect(a2ui.$defs.Component.oneOf).toHaveLength(59);

      // Build one spec exercising ALL 58 real Tone React components!
      const all58Spec: ToneSpec = {
        root: "root-card",
        state: {
          q: "tone-genui",
          notes: "All 58 components live",
          flag: true,
          agree: true,
          pct: 64,
          region: "us-east",
          mode: "live",
          tab: "data",
          faq: ["f1"],
          openDetails: true,
          activeSegment: "web",
          dialogOpen: false,
          sheetOpen: false,
          drawerOpen: false,
          confirmOpen: false,
          approvalStatus: "pending",
          reasoningOpen: true,
          diffMode: "unified",
        },
        elements: {
          "root-card": {
            type: "Card",
            props: { title: "Tone GenUI 58-Component Showcase", variant: "default" },
            children: ["main-stack"],
          },
          "main-stack": {
            type: "Stack",
            props: { direction: "vertical", gap: "md" },
            children: [
              // Layout + Feedback (16)
              "s-text",
              "s-label",
              "s-sep",
              "s-collapsible",
              "s-alert",
              "s-callout",
              "s-banner",
              "s-badge",
              "s-progress",
              "s-meter",
              "s-skeleton",
              "s-kbd",
              "s-avatar",
              "s-status-view",
              // Input (9)
              "s-form",
              // Navigation (3)
              "s-tabs",
              "s-accordion",
              "s-breadcrumb",
              // Data (6)
              "s-kpi",
              "s-datatable",
              "s-vgrid",
              "s-codeblock",
              "s-markdown",
              "s-timeline",
              // Charts (11)
              "s-chart-card",
              "s-line-chart",
              "s-donut",
              "s-sparkline",
              "s-breakdown",
              "s-combo",
              "s-heatmap",
              "s-matrix",
              "s-funnel",
              "s-gauge",
              // Overlay (4)
              "s-dialog",
              "s-sheet",
              "s-drawer",
              "s-confirm",
              // AI (9)
              "s-reasoning",
              "s-sources",
              "s-diff",
              "s-tool-trace",
              "s-tool-call",
              "s-plan",
              "s-token-meter",
              "s-approval",
              "s-context-tray",
            ],
          },
          "s-text": {
            type: "Text",
            props: { content: "Telemetry active", variant: "heading", as: "h2" },
          },
          "s-label": { type: "Label", props: { text: "Cluster Label", required: true } },
          "s-sep": { type: "Separator", props: { label: "Feedback" } },
          "s-collapsible": {
            type: "Collapsible",
            props: { trigger: "Runtime Details", open: { $bindState: "/openDetails" } },
            children: ["s-collapsible-text"],
          },
          "s-collapsible-text": {
            type: "Text",
            props: { content: "Zero-Drift Engine", variant: "mono" },
          },
          "s-alert": {
            type: "Alert",
            props: { tone: "info", title: "Ready", message: "Checks passed." },
          },
          "s-callout": {
            type: "Callout",
            props: { tone: "neutral", title: "Tip", message: "Inline props only." },
          },
          "s-banner": {
            type: "Banner",
            props: { tone: "success", title: "Live", message: "v1.1 active." },
          },
          "s-badge": {
            type: "Badge",
            props: { label: "58 Components", tone: "success", icon: "check" },
          },
          "s-progress": { type: "Progress", props: { label: "Build", value: 80, max: 100 } },
          "s-meter": { type: "Meter", props: { label: "Quota", value: 64, min: 0, max: 100 } },
          "s-skeleton": { type: "Skeleton", props: { variant: "text", lines: 2 } },
          "s-kbd": { type: "Kbd", props: { keys: "⌘K" } },
          "s-avatar": { type: "Avatar", props: { name: "Grace Hopper", status: "online" } },
          "s-status-view": {
            type: "StatusView",
            props: {
              status: "empty",
              title: "No anomalies detected",
              compact: true,
              primaryActionLabel: "Refresh",
            },
          },
          "s-form": {
            type: "Form",
            props: { formId: "showcase-form", title: "Config", submitLabel: "Apply" },
            children: [
              "s-input",
              "s-textarea",
              "s-switch",
              "s-checkbox",
              "s-slider",
              "s-color-picker",
              "s-select",
              "s-segmented",
              "s-button",
            ],
          },
          "s-input": { type: "Input", props: { label: "Name", value: { $bindState: "/q" } } },
          "s-textarea": {
            type: "Textarea",
            props: { label: "Notes", value: { $bindState: "/notes" } },
          },
          "s-switch": {
            type: "Switch",
            props: { label: "Canary", checked: { $bindState: "/flag" } },
          },
          "s-checkbox": {
            type: "Checkbox",
            props: { label: "Verified", checked: { $bindState: "/agree" } },
          },
          "s-slider": {
            type: "Slider",
            props: { label: "Traffic", min: 0, max: 100, value: { $bindState: "/pct" } },
          },
          "s-color-picker": {
            type: "ColorPicker",
            props: { label: "Brand Accent", defaultValue: "#F76B15", defaultFormat: "hex" },
          },
          "s-select": {
            type: "Select",
            props: {
              label: "Region",
              value: { $bindState: "/region" },
              options: [
                { value: "us-east", label: "US East" },
                { value: "eu-west", label: "EU West" },
              ],
            },
          },
          "s-segmented": {
            type: "SegmentedControl",
            props: {
              value: { $bindState: "/mode" },
              options: [
                { value: "preview", label: "Preview" },
                { value: "live", label: "Live" },
              ],
            },
          },
          "s-button": { type: "Button", props: { label: "Ping", variant: "secondary" } },
          "s-tabs": {
            type: "Tabs",
            props: {
              value: { $bindState: "/tab" },
              items: [
                { value: "data", label: "Data", content: "Inline tab panel" },
                { value: "ops", label: "Ops" },
              ],
            },
          },
          "s-accordion": {
            type: "Accordion",
            props: {
              value: { $bindState: "/faq" },
              items: [{ id: "f1", title: "Architecture", content: "Pure static zero-drift." }],
            },
          },
          "s-breadcrumb": {
            type: "Breadcrumb",
            props: { items: [{ label: "Tone" }, { label: "GenUI" }] },
          },
          "s-kpi": {
            type: "KpiCard",
            props: {
              label: "Throughput",
              value: 4280,
              suffix: " req/s",
              delta: "+12.4%",
              deltaTone: "success",
              sparkline: [3200, 3600, 3900, 4280],
            },
          },
          "s-datatable": {
            type: "DataTable",
            props: {
              columns: [
                { id: "service", header: "Service", sortable: true },
                { id: "latency", header: "P95 (ms)", align: "right", sortable: true },
              ],
              rows: [
                { id: "svc-1", service: "edge-gateway", latency: 18 },
                { id: "svc-2", service: "planner-api", latency: 42 },
              ],
              pageSize: 5,
            },
          },
          "s-vgrid": {
            type: "VirtualDataGrid",
            props: {
              columns: [
                { id: "node", header: "Node", size: 160 },
                { id: "cpu", header: "CPU %", numeric: true, size: 100 },
              ],
              rows: [
                { id: "n1", node: "iad-01", cpu: 34 },
                { id: "n2", node: "fra-02", cpu: 51 },
              ],
              height: 220,
            },
          },
          "s-codeblock": {
            type: "CodeBlock",
            props: {
              title: "spec.json",
              language: "json",
              code: '{\n  "root": "card"\n}',
              highlight: false,
            },
          },
          "s-markdown": {
            type: "Markdown",
            props: { content: "**Zero-Drift** Markdown with `inline code`." },
          },
          "s-timeline": {
            type: "Timeline",
            props: {
              items: [
                { id: "e1", title: "Spec validated", time: "10:00", tone: "success", badge: "OK" },
                { id: "e2", title: "Deployed", time: "10:02", tone: "info" },
              ],
            },
          },
          "s-chart-card": {
            type: "ChartCard",
            props: {
              title: "Requests by Region",
              metric: "14.2k",
              delta: "+8.1%",
              tableData: {
                headers: ["Region", "Req"],
                rows: [
                  ["US", 8200],
                  ["EU", 6000],
                ],
              },
            },
            children: ["s-bar-chart"],
          },
          "s-bar-chart": {
            type: "BarChart",
            props: {
              labels: ["US", "EU", "AP"],
              series: [{ id: "req", label: "Requests", data: [8200, 6000, 4100] }],
              height: 180,
            },
          },
          "s-line-chart": {
            type: "LineAreaChart",
            props: {
              labels: ["Mon", "Tue", "Wed"],
              series: [{ id: "p95", label: "P95", data: [24, 21, 19], area: true }],
              height: 180,
            },
          },
          "s-donut": {
            type: "DonutChart",
            props: {
              centerLabel: "Total",
              centerValue: "100%",
              segments: [
                { id: "ok", label: "2xx", value: 96 },
                { id: "err", label: "5xx", value: 4 },
              ],
            },
          },
          "s-sparkline": {
            type: "Sparkline",
            props: { data: [10, 14, 13, 18, 22], variant: "area" },
          },
          "s-breakdown": {
            type: "BreakdownBar",
            props: {
              title: "Traffic Mix",
              activeId: { $bindState: "/activeSegment" },
              segments: [
                { id: "web", label: "Web", value: 65 },
                { id: "mobile", label: "Mobile", value: 35 },
              ],
            },
          },
          "s-combo": {
            type: "ComboChart",
            props: {
              labels: ["Q1", "Q2", "Q3"],
              barSeries: [{ id: "vol", label: "Volume", data: [120, 160, 210] }],
              lineSeries: [{ id: "conv", label: "Conv %", data: [4.1, 4.8, 5.2] }],
            },
          },
          "s-heatmap": {
            type: "HeatmapGrid",
            props: {
              unitLabel: "deploys",
              data: [
                { date: "2026-06-01", count: 3 },
                { date: "2026-06-02", count: 7 },
                { date: "2026-06-03", count: 1 },
              ],
            },
          },
          "s-matrix": {
            type: "MatrixHeatmap",
            props: {
              xLabels: ["US", "EU"],
              yLabels: ["API", "Edge"],
              cells: [
                { x: 0, y: 0, value: 18 },
                { x: 1, y: 0, value: 31 },
                { x: 0, y: 1, value: 9 },
                { x: 1, y: 1, value: 14 },
              ],
              unitLabel: "ms",
            },
          },
          "s-funnel": {
            type: "FunnelChart",
            props: {
              stages: [
                { id: "visit", label: "Visited", value: 1000 },
                { id: "signup", label: "Signed Up", value: 420 },
                { id: "active", label: "Activated", value: 260 },
              ],
            },
          },
          "s-gauge": {
            type: "RadialGauge",
            props: { value: 99.4, min: 0, max: 100, label: "SLA", variant: "semi" },
          },
          "s-dialog": {
            type: "Dialog",
            props: { open: { $bindState: "/dialogOpen" }, title: "Inspect Dialog" },
          },
          "s-sheet": {
            type: "Sheet",
            props: { open: { $bindState: "/sheetOpen" }, title: "Inspect Sheet", side: "right" },
          },
          "s-drawer": {
            type: "Drawer",
            props: { open: { $bindState: "/drawerOpen" }, title: "Inspect Drawer" },
          },
          "s-confirm": {
            type: "ConfirmDialog",
            props: {
              open: { $bindState: "/confirmOpen" },
              title: "Confirm Purge",
              destructive: true,
            },
          },
          "s-reasoning": {
            type: "ReasoningPanel",
            props: {
              status: "done",
              title: "Analyzed 3 telemetry signals",
              durationSec: 1.4,
              steps: ["Checked latency p95", "Verified zero error spikes"],
              open: { $bindState: "/reasoningOpen" },
            },
          },
          "s-sources": {
            type: "SourcesBar",
            props: {
              defaultExpanded: true,
              sources: [
                {
                  id: "src-1",
                  index: 1,
                  title: "Tone UI Architecture Guide",
                  domain: "tonenote.chendahuang.com",
                  url: "https://tonenote.chendahuang.com",
                  excerpt: "Pure static zero-drift design system tokens.",
                },
              ],
            },
          },
          "s-diff": {
            type: "DiffViewer",
            props: {
              filename: "config.ts",
              language: "ts",
              oldCode: "export const retries = 1;\n",
              newCode: "export const retries = 3;\n",
              viewMode: { $bindState: "/diffMode" },
            },
          },
          "s-tool-trace": {
            type: "ToolTrace",
            props: {
              title: "2 tool steps",
              steps: [
                {
                  id: "t1",
                  tool: "read_metrics",
                  label: "Fetched latency",
                  status: "done",
                  durationMs: 42,
                },
                {
                  id: "t2",
                  tool: "validate_spec",
                  label: "Spec valid",
                  status: "done",
                  durationMs: 8,
                },
              ],
            },
          },
          "s-tool-call": {
            type: "ToolCallCard",
            props: {
              kind: "sql",
              toolName: "query_metrics",
              title: "Top endpoints",
              status: "success",
              query: "SELECT service, p95 FROM metrics LIMIT 2",
              sqlResult: {
                columns: ["service", "p95"],
                rows: [
                  ["edge", 18],
                  ["api", 42],
                ],
              },
            },
          },
          "s-plan": {
            type: "AgentPlanCard",
            props: {
              title: "Rollout Plan",
              steps: [
                { id: "p1", title: "Validate tokens", status: "done" },
                { id: "p2", title: "Promote canary", status: "in_progress" },
              ],
            },
          },
          "s-token-meter": {
            type: "TokenMeter",
            props: { usedTokens: 12400, maxTokens: 128000, model: "tone-agent-1" },
          },
          "s-approval": {
            type: "ApprovalCard",
            props: {
              title: "Promote Release v1.1",
              riskLevel: "medium",
              scope: ["cluster: prod-us-east"],
              parameters: [{ key: "canary", value: "50%" }],
              status: { $bindState: "/approvalStatus" },
            },
          },
          "s-context-tray": {
            type: "ContextTray",
            props: {
              title: "Active Context",
              maxTokens: 64000,
              items: [
                {
                  id: "c1",
                  category: "system",
                  label: "Tone Catalog Prompt",
                  tokens: 2200,
                  pinned: true,
                },
                { id: "c2", category: "file", label: "charts.tsx", tokens: 4800, enabled: true },
              ],
            },
          },
        },
      };

      // Assert EVERY SINGLE ONE of the 58 catalog types appears in all58Spec!
      const usedTypes = new Set(Object.values(all58Spec.elements).map((el) => el.type));
      expect(Array.from(usedTypes).sort()).toEqual(allNames.sort());

      expect(toneCatalog.validateSpec(all58Spec).ok).toBe(true);

      const violations: ToneValidationViolation[] = [];
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={all58Spec}
            registry={toneRegistry}
            onValidationError={(v) => violations.push(v)}
          />
        );
      });

      expect(violations).toEqual([]);

      // Spot-check real DOM output across every new category
      expect(container.querySelector('[data-spec-key="s-status-view"]')?.textContent).toContain(
        "No anomalies detected"
      );
      expect(container.querySelector('[data-spec-key="s-form"]')?.tagName).toBe("FORM");
      expect(container.querySelector('[data-spec-key="s-kpi"]')?.textContent).toContain("4,280");
      expect(container.querySelector('[data-spec-key="s-datatable"]')?.textContent).toContain(
        "edge-gateway"
      );
      expect(container.querySelector('[data-spec-key="s-vgrid"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-codeblock"]')?.textContent).toContain(
        "spec.json"
      );
      expect(container.querySelector('[data-spec-key="s-markdown"]')?.textContent).toContain(
        "Zero-Drift"
      );
      expect(container.querySelector('[data-spec-key="s-timeline"]')?.textContent).toContain(
        "Spec validated"
      );
      expect(container.querySelector('[data-spec-key="s-chart-card"]')?.textContent).toContain(
        "Requests by Region"
      );
      expect(container.querySelector('[data-spec-key="s-bar-chart"] svg')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-line-chart"] svg')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-donut"] svg')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-sparkline"] svg')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-breakdown"]')?.textContent).toContain(
        "Traffic Mix"
      );
      expect(container.querySelector('[data-spec-key="s-combo"] svg')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-heatmap"] [role="grid"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-matrix"] [role="grid"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-funnel"]')?.textContent).toContain(
        "Activated"
      );
      expect(container.querySelector('[data-spec-key="s-gauge"] [role="meter"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-dialog"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-sheet"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-drawer"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-confirm"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-reasoning"]')?.textContent).toContain(
        "Analyzed 3 telemetry signals"
      );
      expect(container.querySelector('[data-spec-key="s-sources"]')?.textContent).toContain(
        "Tone UI Architecture Guide"
      );
      expect(container.querySelector('[data-spec-key="s-diff"]')?.textContent).toContain(
        "config.ts"
      );
      expect(container.querySelector('[data-spec-key="s-tool-trace"]')?.textContent).toContain(
        "read_metrics"
      );
      expect(container.querySelector('[data-spec-key="s-tool-call"]')?.textContent).toContain(
        "Top endpoints"
      );
      expect(container.querySelector('[data-spec-key="s-plan"]')?.textContent).toContain(
        "Rollout Plan"
      );
      expect(container.querySelector('[data-spec-key="s-token-meter"]')).not.toBeNull();
      expect(container.querySelector('[data-spec-key="s-approval"]')?.textContent).toContain(
        "Promote Release v1.1"
      );
      expect(container.querySelector('[data-spec-key="s-context-tray"]')?.textContent).toContain(
        "Tone Catalog Prompt"
      );
    });
  });

  describe("2. Tabs declarative slot routing & fallback", () => {
    it("routes slotted child elements into matching ToneTabPanel instances and switches panels live", () => {
      const spec: ToneSpec = {
        root: "tabs-root",
        state: { activeTab: "metrics" },
        elements: {
          "tabs-root": {
            type: "Tabs",
            props: {
              ariaLabel: "Service Views",
              value: { $bindState: "/activeTab" },
              items: [
                { value: "metrics", label: "Metrics" },
                { value: "settings", label: "Settings" },
              ],
            },
            children: ["metrics-panel-kpi", "settings-panel-text", "shared-footer-badge"],
          },
          "metrics-panel-kpi": {
            type: "KpiCard",
            slot: "metrics",
            props: { label: "Error Rate", value: "0.02%" },
          },
          "settings-panel-text": {
            type: "Text",
            slot: "settings",
            props: { content: "Auto-healing enabled for prod." },
          },
          "shared-footer-badge": {
            type: "Badge",
            props: { label: "Unslotted Fallback Footer", tone: "neutral" },
          },
        },
      };

      act(() => {
        root.render(<ToneSpecRenderer spec={spec} registry={toneRegistry} />);
      });

      // Initially "metrics" tab is active -> KpiCard visible in active panel, settings panel not mounted yet
      const activePanel1 = container.querySelector('[role="tabpanel"][tabindex="0"]');
      expect(
        activePanel1?.querySelector('[data-spec-key="metrics-panel-kpi"]')?.textContent
      ).toContain("Error Rate");
      expect(container.querySelector('[data-spec-key="settings-panel-text"]')).toBeNull();
      // Unslotted fallback child still renders
      expect(container.querySelector('[data-spec-key="shared-footer-badge"]')?.textContent).toBe(
        "Unslotted Fallback Footer"
      );

      // Click Settings tab -> switches active panel to settings and hides metrics panel
      const settingsTab = Array.from(
        container.querySelectorAll<HTMLButtonElement>('[role="tab"]')
      ).find((b) => b.textContent?.includes("Settings"));
      expect(settingsTab).toBeDefined();

      act(() => {
        settingsTab?.click();
      });

      const activePanel2 = container.querySelector('[role="tabpanel"][tabindex="0"]');
      expect(
        activePanel2?.querySelector('[data-spec-key="settings-panel-text"]')?.textContent
      ).toBe("Auto-healing enabled for prod.");
      expect(activePanel2?.querySelector('[data-spec-key="metrics-panel-kpi"]')).toBeNull();
    });
  });

  describe("3. Form validation gate & fieldError propagation across all form controls", () => {
    it("intercepts invalid Form submit, renders fieldError on Input/Textarea/Select/Checkbox/Switch/Slider, clears live, and submits when valid", () => {
      const submitSpy = vi.fn();

      const spec: ToneSpec = {
        root: "signup-form",
        state: {
          email: "not-an-email",
          bio: "hi",
          region: "",
          consent: false,
          enableAlerts: false,
          budget: 5,
        },
        elements: {
          "signup-form": {
            type: "Form",
            props: {
              formId: "onboarding",
              title: "Workspace Onboarding",
              submitLabel: "Create Workspace",
            },
            on: {
              submit: {
                action: "submitForm",
                params: {
                  formId: "onboarding",
                  payload: {
                    email: { $state: "/email" },
                    bio: { $state: "/bio" },
                    region: { $state: "/region" },
                    consent: { $state: "/consent" },
                    enableAlerts: { $state: "/enableAlerts" },
                    budget: { $state: "/budget" },
                  },
                },
              },
            },
            children: ["f-email", "f-bio", "f-region", "f-consent", "f-alerts", "f-budget"],
          },
          "f-email": {
            type: "Input",
            props: { label: "Work Email", value: { $bindState: "/email" } },
            validate: { required: true, email: "Enter a valid work email." },
          },
          "f-bio": {
            type: "Textarea",
            props: { label: "Description", value: { $bindState: "/bio" } },
            validate: { minLength: { value: 5, message: "Description needs 5+ chars." } },
          },
          "f-region": {
            type: "Select",
            props: {
              label: "Region",
              value: { $bindState: "/region" },
              options: [
                { value: "us-east", label: "US East" },
                { value: "eu-west", label: "EU West" },
              ],
            },
            validate: { required: "Select a deployment region." },
          },
          "f-consent": {
            type: "Checkbox",
            props: { label: "Accept SLA", checked: { $bindState: "/consent" } },
            validate: { required: "SLA acceptance is required." },
          },
          "f-alerts": {
            type: "Switch",
            props: { label: "Enable Alerts", checked: { $bindState: "/enableAlerts" } },
            validate: { required: "Alerts must be enabled." },
          },
          "f-budget": {
            type: "Slider",
            props: { label: "Monthly Budget", min: 0, max: 100, value: { $bindState: "/budget" } },
            validate: { min: { value: 20, message: "Budget must be at least 20." } },
          },
        },
      };

      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            actionHandlers={{ submitForm: submitSpy }}
          />
        );
      });

      const submitBtn = container.querySelector<HTMLButtonElement>('button[type="submit"]');
      expect(submitBtn).not.toBeNull();

      // First submit must be intercepted and show errors on ALL 6 controls!
      act(() => {
        submitBtn?.click();
      });

      expect(submitSpy).not.toHaveBeenCalled();
      expect(
        container.querySelector('[data-slot="tone-form-validation-summary"]')?.textContent
      ).toContain("6 highlighted validation errors");
      expect(container.querySelector('[data-spec-key="f-email"]')?.textContent).toContain(
        "Enter a valid work email."
      );
      expect(container.querySelector('[data-spec-key="f-bio"]')?.textContent).toContain(
        "Description needs 5+ chars."
      );
      expect(container.querySelector('[data-spec-key="f-region"]')?.textContent).toContain(
        "Select a deployment region."
      );
      expect(container.querySelector('[data-spec-key="f-consent"]')?.textContent).toContain(
        "SLA acceptance is required."
      );
      expect(container.querySelector('[data-spec-key="f-alerts"]')?.textContent).toContain(
        "Alerts must be enabled."
      );
      expect(container.querySelector('[data-spec-key="f-budget"]')?.textContent).toContain(
        "Budget must be at least 20."
      );

      // Fix every field via live DOM interaction
      act(() => {
        setNativeInputValue(
          container.querySelector<HTMLInputElement>('[data-spec-key="f-email"] input')!,
          "ops@tonenote.dev"
        );
        setNativeTextareaValue(
          container.querySelector<HTMLTextAreaElement>('[data-spec-key="f-bio"] textarea')!,
          "Production analytics cluster"
        );
        container
          .querySelector<HTMLButtonElement>(
            '[data-spec-key="f-region"] button[aria-haspopup="listbox"]'
          )
          ?.click();
      });
      const euOpt = Array.from(document.body.querySelectorAll<HTMLElement>('[role="option"]')).find(
        (el) => el.textContent?.includes("EU West")
      );
      act(() => {
        euOpt?.click();
        container
          .querySelector('[data-spec-key="f-consent"] [role="checkbox"]')
          ?.closest("label")
          ?.click();
        container
          .querySelector('[data-spec-key="f-alerts"] [role="switch"]')
          ?.closest("label")
          ?.click();
        setNativeInputValue(
          container.querySelector<HTMLInputElement>(
            '[data-spec-key="f-budget"] input[type="range"]'
          )!,
          "50"
        );
      });

      // Live revalidation should have cleared all field errors before re-submitting!
      expect(container.querySelector('[data-slot="tone-field-error"]')).toBeNull();

      // Re-submit succeeds!
      act(() => {
        submitBtn?.click();
      });

      expect(submitSpy).toHaveBeenCalledTimes(1);
      expect(submitSpy.mock.calls[0]?.[0]).toEqual({
        formId: "onboarding",
        payload: {
          email: "ops@tonenote.dev",
          bio: "Production analytics cluster",
          region: "eu-west",
          consent: true,
          enableAlerts: true,
          budget: 50,
        },
      });
    });
  });

  describe("4. $repeat rendering, frozen $item/$index closures, ElementErrorBoundary, React.memo & isStreaming", () => {
    it("renders $repeat rows with solidified $item/$index closures for click actions", () => {
      const inspected: Array<Record<string, unknown>> = [];

      const spec: ToneSpec = {
        root: "rows-card",
        state: {
          deployments: [
            { id: "dep-1", name: "Edge Proxy", active: true },
            { id: "dep-skip", name: "Archived", active: false },
            { id: "dep-2", name: "Search Index", active: true },
          ],
        },
        elements: {
          "rows-card": {
            type: "Card",
            props: { title: "Deployments" },
            children: ["dep-row"],
          },
          "dep-row": {
            type: "Stack",
            repeat: { statePath: "/deployments", key: "id" },
            visible: { $item: "/active", eq: true },
            props: { direction: "horizontal", gap: "sm" },
            children: ["dep-label", "dep-btn"],
          },
          "dep-label": {
            type: "Text",
            props: { content: { $template: "#${$index} ${$item/name}" } },
          },
          "dep-btn": {
            type: "Button",
            props: { label: { $template: "Inspect ${$item/id}" }, size: "sm" },
            on: {
              press: {
                action: "notify",
                params: {
                  title: { $item: "/id" },
                  message: { $template: "row=${$index}:${$item/name}" },
                },
              },
            },
          },
        },
      };

      const bus = createToneGenUIEventBus();
      act(() => {
        root.render(
          <ToneSpecRenderer
            spec={spec}
            registry={toneRegistry}
            eventBus={bus}
            actionHandlers={{
              notify: (params) => {
                inspected.push(params);
              },
            }}
          />
        );
      });

      const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>("button"));
      expect(buttons).toHaveLength(2);
      expect(container.textContent).toContain("#0 Edge Proxy");
      expect(container.textContent).toContain("#2 Search Index");
      expect(container.textContent).not.toContain("Archived");

      act(() => {
        buttons[1]?.click();
        buttons[0]?.click();
      });

      expect(inspected).toEqual([
        { title: "dep-2", message: "row=2:Search Index" },
        { title: "dep-1", message: "row=0:Edge Proxy" },
      ]);
      expect(bus.getStats().actionDispatches.notify).toBe(2);
    });

    it("retains lastValidChildren via ElementErrorBoundary when a node throws and recovers automatically on the next valid spec", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      try {
        const customCatalog = defineToneCatalog({
          name: "Crash Test Catalog",
          components: {
            Box: {
              category: "layout",
              props: z.object({}),
              slots: ["default"],
              description: "Test wrapper box.",
              whenToUse: "Wrap crash test nodes.",
            },
            FragileWidget: {
              category: "feedback",
              props: z.object({
                label: z.string(),
                shouldCrash: z.boolean().optional(),
              }),
              description: "Widget that throws when shouldCrash is true.",
              whenToUse: "Verify per-node error boundary retention.",
            },
          },
          actions: {},
        });

        function FragileWidgetImpl({
          props,
          elementKey,
        }: ToneComponentRenderContext<{ label: string; shouldCrash?: boolean }>) {
          if (props.shouldCrash) {
            throw new Error("Simulated streaming crash");
          }
          return <span data-spec-key={elementKey}>{props.label}</span>;
        }

        const customRegistry = createToneRegistry(customCatalog, {
          Box: ({ children, elementKey }) => <div data-spec-key={elementKey}>{children}</div>,
          FragileWidget: FragileWidgetImpl,
        });

        const violations: ToneValidationViolation[] = [];
        const bus = createToneGenUIEventBus();

        const makeSpec = (
          shouldCrash: boolean,
          widgetLabel: string,
          siblingLabel: string
        ): ToneSpec => ({
          root: "box",
          elements: {
            box: { type: "Box", props: {}, children: ["fragile", "sibling"] },
            fragile: { type: "FragileWidget", props: { label: widgetLabel, shouldCrash } },
            sibling: { type: "FragileWidget", props: { label: siblingLabel, shouldCrash: false } },
          },
        });

        // Frame 1: Healthy mount
        act(() => {
          root.render(
            <ToneSpecRenderer
              spec={makeSpec(false, "Valid Frame v1", "Sibling v1")}
              registry={customRegistry}
              eventBus={bus}
              onValidationError={(v) => violations.push(v)}
            />
          );
        });
        expect(container.querySelector('[data-spec-key="fragile"]')?.textContent).toBe(
          "Valid Frame v1"
        );

        // Frame 2: Fragile throws -> retains "Valid Frame v1" (zero white screen!) while sibling updates!
        act(() => {
          root.render(
            <ToneSpecRenderer
              spec={makeSpec(true, "Broken Frame v2", "Sibling v2")}
              registry={customRegistry}
              eventBus={bus}
              onValidationError={(v) => violations.push(v)}
            />
          );
        });
        expect(container.querySelector('[data-spec-key="fragile"]')?.textContent).toBe(
          "Valid Frame v1"
        );
        expect(container.querySelector('[data-spec-key="sibling"]')?.textContent).toBe(
          "Sibling v2"
        );
        expect(violations.some((v) => v.message.includes("Simulated streaming crash"))).toBe(true);
        expect(bus.getStats().totalRenderErrors).toBeGreaterThanOrEqual(1);

        // Frame 3: Fixed patch arrives -> automatically recovers!
        act(() => {
          root.render(
            <ToneSpecRenderer
              spec={makeSpec(false, "Recovered Frame v3", "Sibling v3")}
              registry={customRegistry}
              eventBus={bus}
              onValidationError={(v) => violations.push(v)}
            />
          );
        });
        expect(container.querySelector('[data-spec-key="fragile"]')?.textContent).toBe(
          "Recovered Frame v3"
        );
        expect(container.querySelector('[data-spec-key="sibling"]')?.textContent).toBe(
          "Sibling v3"
        );
      } finally {
        consoleErrorSpy.mockRestore();
      }
    });

    it("memoizes unchanged subtrees across streaming updates and ignores streaming transients", () => {
      let stableRenders = 0;
      const memoCatalog = defineToneCatalog({
        name: "Memo Test Catalog",
        components: {
          Box: {
            category: "layout",
            props: z.object({}),
            slots: ["default"],
            description: "Wrapper container.",
            whenToUse: "Group memoized children.",
          },
          CounterLeaf: {
            category: "feedback",
            props: z.object({ text: z.string() }),
            description: "Counts renders.",
            whenToUse: "Verify React.memo structural skipping.",
          },
        },
        actions: {},
      });

      const memoRegistry = createToneRegistry(memoCatalog, {
        Box: ({ children, elementKey }) => <div data-spec-key={elementKey}>{children}</div>,
        CounterLeaf: ({ props, elementKey }) => {
          if (elementKey === "stable-leaf") stableRenders += 1;
          return <span data-spec-key={elementKey}>{props.text}</span>;
        },
      });

      const spec1: ToneSpec = {
        root: "box",
        elements: {
          box: { type: "Box", props: {}, children: ["stable-leaf"] },
          "stable-leaf": { type: "CounterLeaf", props: { text: "Immutable" } },
        },
      };

      act(() => {
        root.render(<ToneSpecRenderer spec={spec1} registry={memoRegistry} isStreaming={true} />);
      });
      expect(stableRenders).toBe(1);

      // Append a sibling while streaming -> stable-leaf props/structure unchanged => 0 extra renders!
      const spec2: ToneSpec = {
        root: "box",
        elements: {
          box: { type: "Box", props: {}, children: ["stable-leaf", "new-leaf"] },
          "stable-leaf": { type: "CounterLeaf", props: { text: "Immutable" } },
          "new-leaf": { type: "CounterLeaf", props: { text: "Streamed Sibling" } },
        },
      };
      act(() => {
        root.render(<ToneSpecRenderer spec={spec2} registry={memoRegistry} isStreaming={true} />);
      });
      expect(stableRenders).toBe(1);
      expect(container.querySelector('[data-spec-key="new-leaf"]')?.textContent).toBe(
        "Streamed Sibling"
      );

      // Stream settles (`isStreaming: false`) -> stable-leaf still skips re-rendering!
      act(() => {
        root.render(<ToneSpecRenderer spec={spec2} registry={memoRegistry} isStreaming={false} />);
      });
      expect(stableRenders).toBe(1);
    });

    it("silently skips unarrived children while isStreaming=true, reports MISSING_ELEMENT after settle, and consumes ReadableStream via useToneSpecStream", async () => {
      const violations: ToneValidationViolation[] = [];
      const streamRef: { current: ReturnType<typeof useToneSpecStream> | null } = { current: null };

      function StreamHost() {
        const stream = useToneSpecStream();
        streamRef.current = stream;
        if (!stream.hasSpec && !stream.isSettled) return null;
        return (
          <ToneSpecRenderer
            spec={stream.spec}
            registry={toneRegistry}
            isStreaming={stream.isStreaming}
            onValidationError={(v) => violations.push(v)}
          />
        );
      }

      act(() => {
        root.render(<StreamHost />);
      });

      // Push partial spec referencing an unarrived child `"late-badge"` while streaming
      act(() => {
        streamRef.current?.pushChunk('{"op":"add","path":"/root","value":"card"}\n');
        streamRef.current?.pushChunk(
          '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Live Stream"},"children":["first-badge","late-badge"]}}\n'
        );
        streamRef.current?.pushChunk(
          '{"op":"add","path":"/elements/first-badge","value":{"type":"Badge","props":{"label":"Arrived","tone":"success"}}}\n'
        );
      });

      expect(streamRef.current?.isStreaming).toBe(true);
      expect(container.querySelector('[data-spec-key="first-badge"]')?.textContent).toBe("Arrived");
      // Unarrived `"late-badge"` MUST be silently skipped while streaming!
      expect(violations).toEqual([]);

      // Finish stream WITHOUT `"late-badge"` arriving -> now MISSING_ELEMENT fires!
      act(() => {
        streamRef.current?.finish();
      });
      expect(streamRef.current?.isStreaming).toBe(false);
      expect(
        violations.some((v) => v.code === "MISSING_ELEMENT" && v.elementKey === "late-badge")
      ).toBe(true);

      // Now reset and consume a mixed Markdown + ```tone-ui ReadableStream<Uint8Array>
      violations.length = 0;
      const mixedPayload = [
        "Streaming intro prose.",
        "```tone-ui",
        '{"op":"add","path":"/root","value":"done-badge"}',
        '{"op":"add","path":"/elements/done-badge","value":{"type":"Badge","props":{"label":"Streamed OK","tone":"ai"}}}',
        "```",
        "Trailing summary.",
      ].join("\n");

      await act(async () => {
        streamRef.current?.reset();
        await streamRef.current?.consumeStream(makeByteStream(mixedPayload, 9));
      });

      expect(streamRef.current?.isSettled).toBe(true);
      expect(streamRef.current?.diagnostics).toEqual([]);
      expect(streamRef.current?.segments).toHaveLength(3);
      expect(streamRef.current?.markdown).toContain("Streaming intro prose.");
      expect(container.querySelector('[data-spec-key="done-badge"]')?.textContent).toBe(
        "Streamed OK"
      );
    });
  });

  describe("5. ToneGenUIMessage (Markdown + Inline GenUI + ArtifactCanvas + State Persistence + Action Continuation) & present/prompt Dual Tools", () => {
    it("renders mixed Markdown + GenUI, expands to ToneArtifactCanvas (Preview/Code/Diff/Version), persists state safely, and forwards actions to continue chat", async () => {
      const persistedSnapshots: string[] = [];
      const continuedActions: ToneChatActionContinueEvent[] = [];

      const v1Spec: ToneSpec = {
        root: "panel",
        state: { note: "Initial draft" },
        elements: {
          panel: {
            type: "Card",
            props: { title: "Release Note" },
            children: ["note-input", "continue-btn"],
          },
          "note-input": {
            type: "Input",
            props: { label: "Summary", value: { $bindState: "/note" } },
          },
          "continue-btn": {
            type: "Button",
            props: { label: "Ask Agent to Polish", variant: "primary" },
            on: {
              press: {
                action: "notify",
                params: { title: "polish", message: { $state: "/note" } },
              },
            },
          },
        },
      };

      const v2Spec: ToneSpec = {
        ...v1Spec,
        elements: {
          ...v1Spec.elements,
          panel: {
            type: "Card",
            props: { title: "Release Note v2" },
            children: ["note-input", "continue-btn"],
          },
        },
      };

      const mixedContent = [
        "Here is your **interactive release card**:",
        "```tone-ui",
        JSON.stringify(v2Spec),
        "```",
        "Adjust the summary or expand into the canvas.",
      ].join("\n");

      act(() => {
        root.render(
          <ToneGenUIMessage
            messageId="msg-42"
            title="Release Artifact"
            content={mixedContent}
            versions={[
              { id: "v1", label: "v1", spec: v1Spec, summary: "Draft 1" },
              { id: "v2", label: "v2", spec: v2Spec, summary: "Draft 2" },
            ]}
            onPersistState={(serialized) => persistedSnapshots.push(serialized)}
            onActionContinue={(event) => {
              continuedActions.push(event);
            }}
          />
        );
      });

      // Mixed Markdown + inline GenUI both mounted
      expect(container.querySelectorAll('[data-slot="tone-genui-markdown"]')).toHaveLength(2);
      expect(container.textContent).toContain("interactive release card");
      expect(container.textContent).toContain("Adjust the summary");

      // Edit bound Input -> persists serialized state
      const inputEl = container.querySelector<HTMLInputElement>(
        '[data-spec-key="note-input"] input'
      );
      expect(inputEl?.value).toBe("Initial draft");
      act(() => {
        setNativeInputValue(inputEl!, "Updated in chat");
      });
      expect(persistedSnapshots.length).toBeGreaterThanOrEqual(1);

      const savedSerialized = persistedSnapshots.at(-1)!;
      const parsed = deserializeToneMessageState(savedSerialized);
      expect(parsed?.messageId).toBe("msg-42");
      expect(parsed?.statesBySegment["spec-2"]?.note).toBe("Updated in chat");

      // Prototype-pollution safety on serialize / deserialize
      const hostileJson =
        '{"version":1,"messageId":"evil","statesBySegment":{"s1":{"ok":1,"__proto__":{"polluted":true}}},"updatedAt":1}';
      const cleanHydrated = deserializeToneMessageState(hostileJson);
      expect(cleanHydrated?.statesBySegment.s1?.ok).toBe(1);
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      expect(deserializeToneMessageState("{broken")).toBeNull();
      expect(
        serializeToneMessageState({
          version: 1,
          messageId: "m1",
          statesBySegment: { s1: { ok: true } },
          updatedAt: 100,
        })
      ).toContain('"messageId":"m1"');

      // Click Action button -> forwards to onActionContinue with live state!
      await act(async () => {
        container.querySelector<HTMLButtonElement>('[data-spec-key="continue-btn"]')?.click();
        await flushMicrotasks();
      });
      expect(continuedActions).toHaveLength(1);
      expect(continuedActions[0]).toEqual(
        expect.objectContaining({
          messageId: "msg-42",
          action: "notify",
          params: { title: "polish", message: "Updated in chat" },
        })
      );

      // Expand into ToneArtifactCanvas -> switch to Code (Spec JSON), Diff, and Version views
      await act(async () => {
        document.documentElement.dataset.toneMotion = "instant";
        await flushMicrotasks();
      });
      const expandBtn = container.querySelector<HTMLButtonElement>(
        '[data-slot="tone-genui-expand-canvas"]'
      );
      expect(expandBtn).not.toBeNull();
      act(() => {
        expandBtn?.click();
      });
      expect(container.querySelector('[data-slot="tone-genui-artifact-canvas"]')).not.toBeNull();

      // Switch to Code view inside ToneArtifactCanvas to inspect Spec JSON
      const canvasEl = container.querySelector('[data-slot="tone-genui-artifact-canvas"]')!;
      const codeTabBtn = Array.from(
        canvasEl.querySelectorAll<HTMLButtonElement>('[role="radio"]')
      ).find((b) => b.textContent?.includes("Code") || b.textContent?.includes("代码"));
      expect(codeTabBtn).toBeDefined();
      await act(async () => {
        codeTabBtn?.click();
        await new Promise((r) => setTimeout(r, 40));
      });
      expect(codeTabBtn?.getAttribute("aria-checked")).toBe("true");
      expect(canvasEl.textContent).toContain("v2.tone-spec.json");

      // Switch to Diff view (computed via createToneDiffHunks between v1 and v2!)
      const diffTabBtn = Array.from(
        canvasEl.querySelectorAll<HTMLButtonElement>('[role="radio"]')
      ).find((b) => b.textContent?.includes("Diff") || b.textContent?.includes("差异"));
      expect(diffTabBtn).toBeDefined();
      await act(async () => {
        diffTabBtn?.click();
        await new Promise((r) => setTimeout(r, 40));
      });
      expect(diffTabBtn?.getAttribute("aria-checked")).toBe("true");
      expect(canvasEl.textContent).toContain("v2.tone-spec.json");

      // Collapse canvas back to inline view
      act(() => {
        expandBtn?.click();
      });
      expect(container.querySelector('[data-slot="tone-genui-artifact-canvas"]')).toBeNull();

      // Remount a fresh ToneGenUIMessage (simulating reload) with persistedState -> restores "Updated in chat"!
      act(() => {
        root.render(
          <ToneGenUIMessage
            key="reloaded-msg-42"
            messageId="msg-42"
            content={mixedContent}
            persistedState={savedSerialized}
          />
        );
      });
      expect(
        container.querySelector<HTMLInputElement>('[data-spec-key="note-input"] input')?.value
      ).toBe("Updated in chat");

      await act(async () => {
        delete document.documentElement.dataset.toneMotion;
        await flushMicrotasks();
      });
    });

    it("distinguishes non-blocking `present` vs HITL blocking `prompt` tools and drives end-to-end form submission continuation", async () => {
      const tools = createToneGenUITools({ catalog: toneCatalog });

      // 1. `present` is non-blocking with executable spec validation
      expect(tools.present.kind).toBe("present");
      expect(tools.present.blocking).toBe(false);
      expect(typeof tools.present.execute).toBe("function");

      const validPresentSpec: ToneSpec = {
        root: "kpi",
        elements: { kpi: { type: "KpiCard", props: { label: "Uptime", value: "99.98%" } } },
      };
      const presentOk = await tools.present.execute({
        title: "SLA Summary",
        spec: validPresentSpec,
      });
      expect(presentOk.status).toBe("presented");
      expect(presentOk.blocking).toBe(false);

      const presentBad = await tools.present.execute({
        spec: { root: "x", elements: { x: { type: "FakeHtml", props: {} } } },
      });
      expect(presentBad.status).toBe("validation_error");
      if (presentBad.status === "validation_error") {
        expect(presentBad.code).toBe("UNKNOWN_COMPONENT");
      }

      // 2. `prompt` is HITL blocking (intentionally omits `execute` so agent pauses!)
      expect(tools.prompt.kind).toBe("prompt");
      expect(tools.prompt.blocking).toBe(true);
      expect(tools.prompt.execute).toBeUndefined();

      // 3. Render HITL `prompt` form inside ToneGenUIMessage -> submit -> auto-resolve formState
      const submissions: TonePromptSubmissionPayload[] = [];
      const promptSpec: ToneSpec = {
        root: "approval-form",
        state: { approverEmail: "", cluster: "prod-us" },
        elements: {
          "approval-form": {
            type: "Form",
            props: { formId: "deploy-approval", submitLabel: "Approve & Continue" },
            on: {
              submit: {
                action: "submitForm",
                params: {
                  formId: "deploy-approval",
                  payload: {
                    approverEmail: { $state: "/approverEmail" },
                    cluster: { $state: "/cluster" },
                  },
                },
              },
            },
            children: ["approver-input"],
          },
          "approver-input": {
            type: "Input",
            props: { label: "Approver Email", value: { $bindState: "/approverEmail" } },
            validate: { required: "Approver email is required.", email: true },
          },
        },
      };

      act(() => {
        root.render(
          <ToneGenUIMessage
            messageId="msg-prompt-1"
            toolMode="prompt"
            promptId="prompt-deploy-1"
            title="Deployment Sign-Off"
            spec={promptSpec}
            onPromptSubmit={(payload) => {
              submissions.push(payload);
            }}
          />
        );
      });

      expect(container.textContent).toContain("Awaiting input");

      // Submit invalid -> blocked!
      const submitBtn = container.querySelector<HTMLButtonElement>('button[type="submit"]');
      act(() => {
        submitBtn?.click();
      });
      expect(submissions).toHaveLength(0);
      expect(container.textContent).toContain("Approver email is required.");

      // Fill valid email & submit -> resolves HITL prompt!
      act(() => {
        setNativeInputValue(
          container.querySelector<HTMLInputElement>('[data-spec-key="approver-input"] input')!,
          "lead@tonenote.dev"
        );
      });
      await act(async () => {
        submitBtn?.click();
        await flushMicrotasks();
      });

      expect(submissions).toHaveLength(1);
      const sub = submissions[0]!;
      expect(sub.promptId).toBe("prompt-deploy-1");
      expect(sub.formState).toEqual({
        approverEmail: "lead@tonenote.dev",
        cluster: "prod-us",
      });
      expect(sub.toolResult.kind).toBe("prompt");
      expect(sub.toolResult.status).toBe("submitted");
      expect(container.textContent).toContain("Submitted");

      // 4. Verify `shouldContinueAfterTonePrompt` for Vercel AI SDK v5 `parts` & v4 `toolInvocations`
      // Non-blocking `present` only -> MUST NOT re-trigger automatic prompt continuation
      expect(
        shouldContinueAfterTonePrompt({
          messages: [
            {
              role: "assistant",
              parts: [{ type: "tool-present", state: "output-available", output: presentOk }],
            },
          ],
        })
      ).toBe(false);

      // Pending HITL `prompt` -> MUST pause (returns false)
      expect(
        shouldContinueAfterTonePrompt({
          messages: [
            {
              role: "assistant",
              parts: [{ type: "tool-prompt", state: "input-available" }],
            },
          ],
        })
      ).toBe(false);

      // Resolved HITL `prompt` (AI SDK v5 parts) -> MUST continue (returns true)
      expect(
        shouldContinueAfterTonePrompt({
          messages: [
            {
              role: "assistant",
              parts: [{ type: "tool-prompt", state: "output-available", output: sub.toolResult }],
            },
          ],
        })
      ).toBe(true);

      // Mixed: one resolved + one still pending -> MUST wait (returns false)
      expect(
        shouldContinueAfterTonePrompt([
          {
            role: "assistant",
            toolInvocations: [
              {
                toolName: "prompt",
                state: "result",
                result: createTonePromptToolResult("p1", { ok: true }),
              },
              { toolName: "prompt", state: "call" },
            ],
          },
        ])
      ).toBe(false);

      // Resolved HITL `prompt` (AI SDK v4 toolInvocations) -> returns true
      expect(
        shouldContinueAfterTonePrompt([
          {
            role: "assistant",
            toolInvocations: [
              {
                toolName: "prompt",
                state: "result",
                result: sub.toolResult,
              },
            ],
          },
        ])
      ).toBe(true);
    });
  });
});
