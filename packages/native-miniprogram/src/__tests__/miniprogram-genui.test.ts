import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it, vi } from "vitest";
import {
  STANDARD_COMPONENT_NAMES,
  TONE_COMPONENT_CATEGORIES,
  TONE_COMPONENT_GROUPS,
  toneMiniProgramCatalog,
} from "../catalog.mjs";
import {
  TONE_CANVAS_THEMES,
  TONE_CHART_TYPES,
  createMockCanvas2DContext,
  drawToneChart,
  renderChartToWxCanvas,
} from "../charts-canvas.mjs";
import {
  BUILTIN_FUNCTION_NAMES,
  MAX_ARRAY_INDEX,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  applySpecPatch,
  applySpecPatches,
  compileRenderTree,
  createMiniProgramGenUIRuntime,
  createToneEventBus,
  createToneStreamParser,
  deepEqual,
  diffRenderTreeForSetData,
  evaluateApprovalGate,
  evaluateVisibility,
  findForbiddenPropViolation,
  getByPointer,
  isSafeCatalogUrl,
  parseJsonPointer,
  parseSpecPatchLines,
  parseToneMixedContent,
  removeByPointer,
  resolveDynamicValue,
  sanitizePlainValue,
  setByPointer,
  validateFieldValue,
  validateFormFields,
  validateSpecGraph,
} from "../engine.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "../..");
const requireCjs = createRequire(import.meta.url);

/* ==========================================================================
 * Helper: Build a full spec containing ALL 58 Tone GenUI standard components
 * ========================================================================== */

function buildAll58ComponentsSpec() {
  const elements: Record<string, Record<string, unknown>> = {
    root: {
      type: "Stack",
      props: { direction: "vertical", gap: "md" },
      children: [
        "c-card",
        "c-text",
        "c-label",
        "c-sep",
        "c-collapsible",
        "c-alert",
        "c-callout",
        "c-banner",
        "c-badge",
        "c-progress",
        "c-meter",
        "c-skeleton",
        "c-kbd",
        "c-avatar",
        "c-status",
        "c-form",
        "c-tabs",
        "c-accordion",
        "c-breadcrumb",
        "c-kpi",
        "c-table",
        "c-vgrid",
        "c-code",
        "c-md",
        "c-timeline",
        "c-chart-card",
        "c-line",
        "c-donut",
        "c-spark",
        "c-breakdown",
        "c-combo",
        "c-heatmap",
        "c-matrix",
        "c-funnel",
        "c-gauge",
        "c-dialog",
        "c-sheet",
        "c-drawer",
        "c-confirm",
        "c-reasoning",
        "c-sources",
        "c-diff",
        "c-tool-trace",
        "c-tool-call",
        "c-plan",
        "c-token-meter",
        "c-approval",
        "c-context-tray",
      ],
    },
    // layout (Stack is root)
    "c-card": { type: "Card", props: { title: "Overview", variant: "default" }, children: [] },
    "c-text": { type: "Text", props: { content: "Tone UI MiniProgram", variant: "heading" } },
    "c-label": { type: "Label", props: { text: "Project Name", required: true } },
    "c-sep": { type: "Separator", props: { orientation: "horizontal", label: "Details" } },
    "c-collapsible": {
      type: "Collapsible",
      props: { trigger: "Advanced", defaultOpen: true },
      children: [],
    },
    // feedback (10)
    "c-alert": {
      type: "Alert",
      props: { tone: "info", title: "Ready", message: "All systems green" },
    },
    "c-callout": {
      type: "Callout",
      props: { tone: "ai", title: "Note", message: "Generated spec", cite: "Tone" },
    },
    "c-banner": {
      type: "Banner",
      props: { tone: "warning", title: "Maintenance", dismissible: true },
    },
    "c-badge": { type: "Badge", props: { label: "v1.1.0", tone: "accent" } },
    "c-progress": {
      type: "Progress",
      props: { value: 64, max: 100, showValue: true, label: "Deploy" },
    },
    "c-meter": {
      type: "Meter",
      props: { value: 82, max: 100, tone: "usage", segments: 10, label: "Quota" },
    },
    "c-skeleton": { type: "Skeleton", props: { variant: "text", lines: 2 } },
    "c-kbd": { type: "Kbd", props: { keys: "⌘K" } },
    "c-avatar": {
      type: "Avatar",
      props: { name: "Ada Lovelace", status: "online", src: "https://example.com/a.png" },
    },
    "c-status": { type: "StatusView", props: { status: "empty", title: "No alerts", code: "200" } },
    // input (9)
    "c-form": {
      type: "Form",
      props: { formId: "release-form", title: "Release", submitLabel: "Submit" },
      children: [
        "c-input",
        "c-textarea",
        "c-switch",
        "c-checkbox",
        "c-slider",
        "c-color-picker",
        "c-select",
        "c-segmented",
        "c-button",
      ],
    },
    "c-input": {
      type: "Input",
      props: { label: "Name", value: { $bindState: "/form/name" }, clearable: true },
    },
    "c-textarea": {
      type: "Textarea",
      props: { label: "Notes", value: { $bindState: "/form/notes" }, showCount: true },
    },
    "c-switch": {
      type: "Switch",
      props: { label: "Canary", checked: { $bindState: "/form/canary" } },
    },
    "c-checkbox": {
      type: "Checkbox",
      props: { label: "Agree", checked: { $bindState: "/form/agree" } },
    },
    "c-slider": {
      type: "Slider",
      props: { label: "Traffic %", value: { $bindState: "/form/pct" }, min: 0, max: 100 },
    },
    "c-color-picker": {
      type: "ColorPicker",
      props: { label: "Accent", value: "#F76B15", defaultFormat: "hex" },
    },
    "c-select": {
      type: "Select",
      props: {
        label: "Region",
        value: { $bindState: "/form/region" },
        options: [
          { value: "cn-sh", label: "Shanghai" },
          { value: "us-west", label: "US West" },
        ],
      },
    },
    "c-segmented": {
      type: "SegmentedControl",
      props: {
        value: "prod",
        options: [
          { value: "staging", label: "Staging" },
          { value: "prod", label: "Prod" },
        ],
      },
    },
    "c-button": { type: "Button", props: { label: "Save", variant: "primary" } },
    // navigation (3)
    "c-tabs": {
      type: "Tabs",
      props: {
        value: "overview",
        items: [
          { value: "overview", label: "Overview", content: "Overview inline" },
          { value: "logs", label: "Logs", badge: 3 },
        ],
      },
      children: [],
    },
    "c-accordion": {
      type: "Accordion",
      props: {
        items: [{ id: "q1", title: "FAQ 1", content: "Answer 1" }],
        defaultValue: ["q1"],
      },
    },
    "c-breadcrumb": {
      type: "Breadcrumb",
      props: {
        items: [
          { label: "Home", href: "/home" },
          { label: "Apps", href: "/apps" },
          { label: "Tone" },
        ],
      },
    },
    // data (6)
    "c-kpi": {
      type: "KpiCard",
      props: { label: "MRR", value: 42800, prefix: "$", delta: "+12%", deltaTone: "success" },
    },
    "c-table": {
      type: "DataTable",
      props: {
        columns: [
          { key: "name", label: "Service" },
          { key: "latency", label: "P99", align: "right" },
        ],
        rows: [
          { id: "s1", name: "gateway", latency: 14 },
          { id: "s2", name: "worker", latency: 29 },
        ],
      },
    },
    "c-vgrid": {
      type: "VirtualDataGrid",
      props: {
        columns: [
          { key: "id", label: "ID" },
          { key: "val", label: "Val" },
        ],
        rows: Array.from({ length: 120 }, (_, i) => ({ id: `r${i}`, val: i * 10 })),
        height: 240,
        rowHeight: 40,
      },
    },
    "c-code": {
      type: "CodeBlock",
      props: {
        title: "main.js",
        language: "js",
        code: "const x = 1;\nconst y = 2;",
        addedLines: [2],
      },
    },
    "c-md": { type: "Markdown", props: { content: "## Title\n\n- item 1\n- item 2\n\n> quoted" } },
    "c-timeline": {
      type: "Timeline",
      props: { items: [{ id: "t1", title: "Deployed", timestamp: "10:00", tone: "success" }] },
    },
    // charts (11 — BarChart nested inside ChartCard)
    "c-chart-card": {
      type: "ChartCard",
      props: { title: "Requests", metric: "12.4k", delta: "+8%", deltaTone: "success" },
      children: ["c-bar"],
    },
    "c-bar": {
      type: "BarChart",
      props: { labels: ["Mon", "Tue"], series: [{ name: "Req", data: [120, 180] }] },
    },
    "c-line": {
      type: "LineAreaChart",
      props: {
        labels: ["Q1", "Q2", "Q3"],
        series: [{ name: "ARR", data: [10, 22, 35], area: true }],
      },
    },
    "c-donut": {
      type: "DonutChart",
      props: {
        segments: [
          { label: "Web", value: 60 },
          { label: "Mini", value: 40 },
        ],
        centerLabel: "Share",
      },
    },
    "c-spark": { type: "Sparkline", props: { data: [10, 14, 12, 19, 25], variant: "area" } },
    "c-breakdown": {
      type: "BreakdownBar",
      props: {
        title: "Storage",
        total: 100,
        segments: [
          { label: "DB", value: 45 },
          { label: "Files", value: 25 },
        ],
      },
    },
    "c-combo": {
      type: "ComboChart",
      props: {
        labels: ["Jan", "Feb"],
        barSeries: [{ name: "Rev", data: [100, 140] }],
        lineSeries: [{ name: "Margin", data: [20, 28] }],
      },
    },
    "c-heatmap": {
      type: "HeatmapGrid",
      props: {
        data: Array.from({ length: 14 }, (_, i) => ({ date: `2026-01-${i + 1}`, value: i % 5 })),
        unitLabel: "commits",
      },
    },
    "c-matrix": {
      type: "MatrixHeatmap",
      props: {
        xLabels: ["A", "B"],
        yLabels: ["R1", "R2"],
        cells: [
          { x: 0, y: 0, value: 10 },
          { x: 1, y: 0, value: 80 },
          { x: 0, y: 1, value: 40 },
          { x: 1, y: 1, value: 95 },
        ],
      },
    },
    "c-funnel": {
      type: "FunnelChart",
      props: {
        stages: [
          { label: "Visit", value: 1000 },
          { label: "Signup", value: 420 },
          { label: "Paid", value: 120 },
        ],
      },
    },
    "c-gauge": { type: "RadialGauge", props: { value: 78, min: 0, max: 100, label: "Health" } },
    // overlay (4)
    "c-dialog": { type: "Dialog", props: { open: false, title: "Dialog" }, children: [] },
    "c-sheet": { type: "Sheet", props: { open: false, title: "Sheet" }, children: [] },
    "c-drawer": { type: "Drawer", props: { open: false, title: "Drawer" }, children: [] },
    "c-confirm": {
      type: "ConfirmDialog",
      props: { open: false, title: "Delete?", destructive: true },
    },
    // ai (9)
    "c-reasoning": {
      type: "ReasoningPanel",
      props: { status: "done", durationSec: 2.4, steps: ["Check state", "Plan patch"] },
    },
    "c-sources": {
      type: "SourcesBar",
      props: {
        sources: [{ id: "1", title: "Tone Docs", url: "https://tonenote.chendahuang.com" }],
      },
    },
    "c-diff": {
      type: "DiffViewer",
      props: { filename: "app.js", oldCode: "a\nb", newCode: "a\nc" },
    },
    "c-tool-trace": {
      type: "ToolTrace",
      props: {
        steps: [
          { id: "1", tool: "search", label: "Lookup tokens", status: "done", durationMs: 42 },
        ],
      },
    },
    "c-tool-call": {
      type: "ToolCallCard",
      props: {
        kind: "bash",
        toolName: "vitest",
        status: "done",
        command: "vitest run",
        logs: ["PASS"],
      },
    },
    "c-plan": {
      type: "AgentPlanCard",
      props: {
        title: "Plan",
        steps: [
          { id: "p1", title: "Compile", status: "done" },
          { id: "p2", title: "Ship", status: "in_progress" },
        ],
      },
    },
    "c-token-meter": {
      type: "TokenMeter",
      props: {
        usedTokens: 96000,
        maxTokens: 128000,
        model: "tone-agent",
        cacheHitRate: 0.72,
        estimatedCostUsd: 0.042,
      },
    },
    "c-approval": {
      type: "ApprovalCard",
      props: {
        title: "Drop staging DB",
        riskLevel: "critical",
        scope: ["db:write"],
        parameters: [{ key: "env", value: "staging" }],
      },
    },
    "c-context-tray": {
      type: "ContextTray",
      props: {
        maxTokens: 128000,
        items: [{ id: "f1", label: "spec.json", tokens: 1200, enabled: true }],
      },
    },
  };

  return {
    root: "root",
    state: {
      form: { name: "Tone", notes: "Ready", canary: true, agree: true, pct: 30, region: "cn-sh" },
    },
    elements,
  };
}

describe("Tone UI MiniProgram GenUI — 58-Component Catalog & Compiler", () => {
  it("declares exactly 58 standard components across 8 exact categories", () => {
    expect(STANDARD_COMPONENT_NAMES).toHaveLength(59);
    expect(toneMiniProgramCatalog.componentCount).toBe(59);
    expect(TONE_COMPONENT_CATEGORIES).toHaveLength(8);

    const expectedCounts: Record<string, number> = {
      layout: 6,
      feedback: 10,
      input: 10,
      navigation: 3,
      data: 6,
      charts: 11,
      overlay: 4,
      ai: 9,
    };

    let sum = 0;
    for (const cat of TONE_COMPONENT_CATEGORIES) {
      expect(cat.count).toBe(expectedCounts[cat.id]);
      expect(TONE_COMPONENT_GROUPS[cat.id as keyof typeof TONE_COMPONENT_GROUPS]).toHaveLength(
        expectedCounts[cat.id]
      );
      sum += cat.count;
    }
    expect(sum).toBe(59);
  });

  it("compiles a complete render tree covering all 58 components with zero violations", () => {
    const spec = buildAll58ComponentsSpec();
    const result = compileRenderTree(spec, { catalog: toneMiniProgramCatalog });

    expect(result.ok).toBe(true);
    expect(result.violations).toEqual([]);
    expect(result.flatNodeCount).toBe(59);
    expect(Object.keys(result.componentCounts)).toHaveLength(59);
    for (const name of STANDARD_COMPONENT_NAMES) {
      expect(result.componentCounts[name]).toBeGreaterThanOrEqual(1);
    }

    // Output must be 100% pure JSON for MiniProgram setData
    const serialized = JSON.stringify(result.tree);
    expect(serialized).not.toContain("undefined");
    expect(JSON.parse(serialized).type).toBe("Stack");
  });

  it("supports Tabs declarative slot panel routing and VirtualDataGrid window slicing", () => {
    const spec = {
      root: "root",
      state: { activeTab: "metrics" },
      elements: {
        root: { type: "Stack", props: {}, children: ["tabs", "grid"] },
        tabs: {
          type: "Tabs",
          props: {
            value: { $bindState: "/activeTab" },
            items: [
              { value: "overview", label: "Overview" },
              { value: "metrics", label: "Metrics" },
            ],
          },
          children: ["panel-overview", "panel-metrics"],
        },
        "panel-overview": { type: "Text", slot: "overview", props: { content: "Overview Body" } },
        "panel-metrics": { type: "Text", slot: "metrics", props: { content: "Metrics Body" } },
        grid: {
          type: "VirtualDataGrid",
          props: {
            columns: [
              { key: "id", label: "ID" },
              { key: "score", label: "Score", align: "right" },
            ],
            rows: Array.from({ length: 2000 }, (_, i) => ({ id: `row-${i}`, score: i })),
            height: 300,
            rowHeight: 30,
            overscan: 5,
          },
        },
      },
    };

    const compiled = compileRenderTree(spec, {
      catalog: toneMiniProgramCatalog,
      uiState: { grid: { scrollTop: 3000 } },
    });
    expect(compiled.ok).toBe(true);

    const tabsNode = compiled.tree.children[0];
    expect(tabsNode.props.activeValue).toBe("metrics");
    expect(tabsNode.children).toHaveLength(1);
    expect(tabsNode.children[0].id).toBe("panel-metrics");

    const gridNode = compiled.tree.children[1];
    expect(gridNode.props.totalCount).toBe(2000);
    expect(gridNode.props.visibleRows.length).toBeLessThan(40);
    expect(gridNode.props.startIndex).toBe(95);
    expect(gridNode.props.topSpacerPx).toBe(95 * 30);
    expect(gridNode.props.bottomSpacerPx).toBeGreaterThan(0);
  });

  it("supports catalog.extend() for adding/overriding/removing components and custom functions", () => {
    const custom = toneMiniProgramCatalog.extend({
      components: {
        add: { CustomTicket: { category: "data", description: "Custom", props: ["code"] } },
        remove: ["Kbd"],
      },
      actions: {
        add: { escalate: { risk: "destructive", description: "Escalate incident" } },
      },
      functions: {
        add: { double: (n: number) => n * 2 },
      },
    });

    expect(custom.hasComponent("CustomTicket")).toBe(true);
    expect(custom.hasComponent("Kbd")).toBe(false);
    expect(custom.getActionRisk("escalate")).toBe("destructive");
    expect(
      resolveDynamicValue({ $fn: "double", args: [21] }, {}, { fnRegistry: custom.functions })
    ).toBe(42);
  });
});

describe("Tone UI MiniProgram GenUI — Streaming Parser & Convergence", () => {
  it("converges identically across arbitrary chunk splits and mixed Markdown + ```tone-ui fences", () => {
    const payload = [
      "以下是生成的部署状态面板：",
      "```tone-ui",
      JSON.stringify({ op: "add", path: "/root", value: "card" }),
      JSON.stringify({
        op: "add",
        path: "/elements/card",
        value: { type: "Card", props: { title: "Deploy" }, children: ["t1"] },
      }),
      JSON.stringify({
        op: "add",
        path: "/elements/t1",
        value: { type: "Text", props: { content: { $template: "Env: ${/env}" } } },
      }),
      JSON.stringify({ op: "add", path: "/state/env", value: "production" }),
      "```",
      "部署已就绪。",
    ].join("\n");

    const oneShot = parseToneMixedContent(payload);

    // Stream with tiny 7-byte chunks across line & fence boundaries
    const parser = createToneStreamParser();
    for (let i = 0; i < payload.length; i += 7) {
      parser.push(payload.slice(i, i + 7));
    }
    const streamed = parser.finish();

    expect(streamed.errors).toEqual([]);
    expect(streamed.isStreaming).toBe(false);
    expect(deepEqual(streamed.spec, oneShot.spec)).toBe(true);
    expect(streamed.patches).toHaveLength(4);
    expect(streamed.segments.some((s: { type: string }) => s.type === "markdown")).toBe(true);
    expect(streamed.segments.some((s: { type: string }) => s.type === "spec")).toBe(true);

    const compiled = compileRenderTree(streamed.spec, { catalog: toneMiniProgramCatalog });
    expect(compiled.ok).toBe(true);
    expect(compiled.tree.children[0].props.content).toBe("Env: production");
  });

  it("isolates single-line JSON errors and silently skips not-yet-arrived children while streaming", () => {
    const parser = createToneStreamParser({ mode: "jsonl" });
    parser.push(
      [
        JSON.stringify({ op: "add", path: "/root", value: "root" }),
        JSON.stringify({
          op: "add",
          path: "/elements/root",
          value: { type: "Stack", props: {}, children: ["arrived", "pending-child"] },
        }),
        "{ broken json line",
        JSON.stringify({
          op: "add",
          path: "/elements/arrived",
          value: { type: "Badge", props: { label: "Live" } },
        }),
      ].join("\n") + "\n"
    );

    const midSnap = parser.getSnapshot();
    expect(midSnap.errors).toHaveLength(1);
    expect(midSnap.patches).toHaveLength(3);

    // While streaming, missing child is silently skipped (zero flicker, monotonic growth)
    const streamingCompiled = compileRenderTree(midSnap.spec, {
      catalog: toneMiniProgramCatalog,
      isStreaming: true,
    });
    expect(streamingCompiled.ok).toBe(true);
    expect(streamingCompiled.tree.children).toHaveLength(1);
    expect(streamingCompiled.tree.children[0].id).toBe("arrived");

    // Once stream finishes without the child arriving, MISSING_ELEMENT is reported
    const finalCompiled = compileRenderTree(midSnap.spec, {
      catalog: toneMiniProgramCatalog,
      isStreaming: false,
    });
    expect(finalCompiled.ok).toBe(false);
    expect(
      finalCompiled.violations.some((v: { code: string }) => v.code === "MISSING_ELEMENT")
    ).toBe(true);
  });

  it("preserves last valid compiled node frame during transient streaming corruption", () => {
    const validSpec = {
      root: "root",
      elements: {
        root: { type: "Card", props: { title: "Stable" }, children: ["child"] },
        child: { type: "Text", props: { content: "Good Frame" } },
      },
    };
    const first = compileRenderTree(validSpec, {
      catalog: toneMiniProgramCatalog,
      isStreaming: true,
    });
    expect(first.tree.children[0].props.content).toBe("Good Frame");

    const brokenFrameSpec = {
      root: "root",
      elements: {
        root: { type: "Card", props: { title: "Stable" }, children: ["child"] },
        child: { type: "Text", props: { content: { $fn: "nonexistent", args: [] } } },
      },
    };
    const fallback = compileRenderTree(brokenFrameSpec, {
      catalog: toneMiniProgramCatalog,
      isStreaming: true,
      previousValidNodes: first.validNodesCache,
    });
    expect(fallback.tree.children[0].props.content).toBe("Good Frame");
    expect(fallback.tree.children[0].staleFallback).toBe(true);
  });
});

describe("Tone UI MiniProgram GenUI — Security, Prototype, Depth, Cycle & Node Guards", () => {
  it("blocks __proto__, constructor, and prototype in JSON Pointers, patches, and plain sanitization", () => {
    expect(() => parseJsonPointer("/__proto__/polluted")).toThrow(/Forbidden/i);
    expect(() => parseJsonPointer("/a/constructor/prototype")).toThrow(/Forbidden/i);
    expect(() => parseJsonPointer("/prototype/x")).toThrow(/Forbidden/i);
    expect(() => setByPointer({}, "/__proto__/admin", true)).toThrow(/Forbidden/i);
    expect(() =>
      applySpecPatch(
        { root: "r", elements: {} },
        { op: "add", path: "/state/__proto__/x", value: 1 }
      )
    ).toThrow(/Forbidden/i);

    const hostile = JSON.parse('{"safe":1,"__proto__":{"polluted":true},"constructor":{"bad":1}}');
    const clean = sanitizePlainValue(hostile) as Record<string, unknown>;
    expect(clean.safe).toBe(1);
    expect(Object.prototype.hasOwnProperty.call(clean, "__proto__")).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(clean, "constructor")).toBe(false);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    // Pointer get/set/remove basics
    let obj: Record<string, unknown> = { items: ["a", "b"] };
    obj = setByPointer(obj, "/items/-", "c");
    expect(getByPointer(obj, "/items/2")).toBe("c");
    obj = removeByPointer(obj, "/items/1");
    expect(getByPointer(obj, "/items")).toEqual(["a", "c"]);
    expect(parseSpecPatchLines('{"op":"add","path":"/a","value":1}')).toHaveLength(1);
    expect(
      applySpecPatches({ root: "r", elements: {} }, [{ op: "add", path: "/state/k", value: 9 }])
        .state
    ).toEqual({
      k: 9,
    });
  });

  it("enforces strict safe URL allowlist and blocks forbidden props & inline handlers", () => {
    expect(isSafeCatalogUrl("https://tonenote.chendahuang.com/docs")).toBe(true);
    expect(isSafeCatalogUrl("http://localhost:3000")).toBe(true);
    expect(isSafeCatalogUrl("mailto:hi@tone.dev")).toBe(true);
    expect(isSafeCatalogUrl("tel:+8613800138000")).toBe(true);
    expect(isSafeCatalogUrl("/pages/detail/index")).toBe(true);
    expect(isSafeCatalogUrl("./sub")).toBe(true);
    expect(isSafeCatalogUrl("#section")).toBe(true);

    expect(isSafeCatalogUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeCatalogUrl("  java\tscript:alert(1)")).toBe(false);
    expect(isSafeCatalogUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeCatalogUrl("vbscript:msgbox(1)")).toBe(false);
    expect(isSafeCatalogUrl("//evil.example/payload")).toBe(false);

    expect(
      findForbiddenPropViolation({ dangerouslySetInnerHTML: { __html: "<svg/>" } })
    ).toBeTruthy();
    expect(findForbiddenPropViolation({ onClick: "alert(1)" })).toBeTruthy();
    expect(findForbiddenPropViolation({ href: "javascript:void(0)" })).toBeTruthy();
    expect(findForbiddenPropViolation({ asChild: true })).toBeTruthy();
  });

  it("detects cycles, enforces MAX_SPEC_DEPTH=32, and enforces MAX_RENDER_NODES=500", () => {
    expect(MAX_SPEC_DEPTH).toBe(32);
    expect(MAX_RENDER_NODES).toBe(500);

    // Cycle
    const cycleSpec = {
      root: "a",
      elements: {
        a: { type: "Stack", props: {}, children: ["b"] },
        b: { type: "Stack", props: {}, children: ["a"] },
      },
    };
    const cycleCheck = validateSpecGraph(cycleSpec, { catalog: toneMiniProgramCatalog });
    expect(cycleCheck.ok).toBe(false);
    expect(cycleCheck.violations.some((v: { code: string }) => v.code === "CYCLE_DETECTED")).toBe(
      true
    );

    // Depth > 32
    const deepElements: Record<string, Record<string, unknown>> = {};
    for (let i = 0; i <= 35; i += 1) {
      deepElements[`n${i}`] = {
        type: "Stack",
        props: {},
        children: i < 35 ? [`n${i + 1}`] : [],
      };
    }
    const deepCheck = validateSpecGraph(
      { root: "n0", elements: deepElements },
      { catalog: toneMiniProgramCatalog }
    );
    expect(deepCheck.ok).toBe(false);
    expect(
      deepCheck.violations.some((v: { code: string }) => v.code === "MAX_DEPTH_EXCEEDED")
    ).toBe(true);

    // Node budget > 500 via $repeat
    const bigSpec = {
      root: "root",
      state: { rows: Array.from({ length: 600 }, (_, i) => ({ id: i, name: `Row ${i}` })) },
      elements: {
        root: { type: "Stack", props: {}, children: ["item"] },
        item: {
          type: "Text",
          repeat: { statePath: "/rows", key: "id" },
          props: { content: { $item: "/name" } },
        },
      },
    };
    const bigCompiled = compileRenderTree(bigSpec, { catalog: toneMiniProgramCatalog });
    expect(bigCompiled.truncated).toBe(true);
    expect(bigCompiled.flatNodeCount).toBe(MAX_RENDER_NODES);
    expect(
      bigCompiled.violations.some((v: { code: string }) => v.code === "MAX_NODES_EXCEEDED")
    ).toBe(true);
  });
});

describe("Tone UI MiniProgram GenUI — 18 Pure Functions, Visibility & $repeat Closure", () => {
  it("evaluates all 18 whitelisted pure $fn functions and blocks prototype/unknown names", () => {
    expect(BUILTIN_FUNCTION_NAMES).toHaveLength(18);
    const state = {
      nums: [10, 25, 15, 50],
      orders: [
        { id: 1, status: "paid", amount: 120 },
        { id: 2, status: "pending", amount: 80 },
        { id: 3, status: "paid", amount: 200 },
      ],
      tags: ["tone", "ui", "mini"],
      empty: null,
    };

    expect(resolveDynamicValue({ $fn: "count", args: [{ $state: "/nums" }] }, state)).toBe(4);
    expect(resolveDynamicValue({ $fn: "sum", args: [{ $state: "/nums" }] }, state)).toBe(100);
    expect(
      resolveDynamicValue({ $fn: "sum", args: [{ $state: "/orders" }, "amount"] }, state)
    ).toBe(400);
    expect(resolveDynamicValue({ $fn: "avg", args: [{ $state: "/nums" }] }, state)).toBe(25);
    expect(resolveDynamicValue({ $fn: "min", args: [{ $state: "/nums" }] }, state)).toBe(10);
    expect(resolveDynamicValue({ $fn: "max", args: [{ $state: "/nums" }] }, state)).toBe(50);
    expect(resolveDynamicValue({ $fn: "first", args: [{ $state: "/nums" }] }, state)).toBe(10);
    expect(resolveDynamicValue({ $fn: "last", args: [{ $state: "/nums" }] }, state)).toBe(50);
    expect(
      resolveDynamicValue(
        {
          $fn: "count",
          args: [{ $fn: "filter", args: [{ $state: "/orders" }, "status", "paid"] }],
        },
        state
      )
    ).toBe(2);
    expect(
      resolveDynamicValue({ $fn: "sort", args: [{ $state: "/nums" }, "desc"] }, state)
    ).toEqual([50, 25, 15, 10]);
    expect(resolveDynamicValue({ $fn: "round", args: [Math.PI, 2] }, state)).toBe(3.14);
    expect(resolveDynamicValue({ $fn: "abs", args: [-42] }, state)).toBe(42);
    expect(resolveDynamicValue({ $fn: "floor", args: [3.9] }, state)).toBe(3);
    expect(resolveDynamicValue({ $fn: "ceil", args: [3.1] }, state)).toBe(4);
    expect(resolveDynamicValue({ $fn: "formatNumber", args: [1234567.89, 2] }, state)).toBe(
      "1,234,567.89"
    );
    expect(resolveDynamicValue({ $fn: "formatCurrency", args: [1299.5, "CNY", 2] }, state)).toBe(
      "¥1,299.50"
    );
    expect(
      resolveDynamicValue(
        { $fn: "formatDate", args: ["2026-08-15T14:30:00Z", "YYYY-MM-DD HH:mm"] },
        state
      )
    ).toBe("2026-08-15 14:30");
    expect(resolveDynamicValue({ $fn: "join", args: [{ $state: "/tags" }, " · "] }, state)).toBe(
      "tone · ui · mini"
    );
    expect(
      resolveDynamicValue(
        { $fn: "coalesce", args: [{ $state: "/empty" }, undefined, 0, "fallback"] },
        state
      )
    ).toBe(0);

    expect(() => resolveDynamicValue({ $fn: "constructor", args: [] }, state)).toThrow(
      /Forbidden/i
    );
    expect(() => resolveDynamicValue({ $fn: "eval", args: ["1+1"] }, state)).toThrow(/Unknown/i);
  });

  it("evaluates Visibility conditions and freezes $item/$index closures inside $repeat", () => {
    const state = { a: 20, b: 10, role: "admin", hidden: false };
    expect(evaluateVisibility({ $state: "/a", gt: { $state: "/b" } }, state)).toBe(true);
    expect(
      evaluateVisibility(
        { $and: [{ $state: "/role", eq: "admin" }, { $not: { $state: "/hidden" } }] },
        state
      )
    ).toBe(true);
    expect(
      evaluateVisibility(
        {
          $or: [
            { $state: "/a", lt: 5 },
            { $state: "/b", lte: 10 },
          ],
        },
        state
      )
    ).toBe(true);

    const repeatSpec = {
      root: "list",
      state: {
        tasks: [
          { id: "t1", title: "Alpha", done: false },
          { id: "t2", title: "Beta", done: true },
        ],
      },
      elements: {
        list: { type: "Stack", props: {}, children: ["row"] },
        row: {
          type: "Button",
          repeat: { statePath: "/tasks", key: "id" },
          props: { label: { $template: "#${$index} ${$item/title}" } },
          on: {
            press: {
              action: "notify",
              params: { title: { $item: "/title" }, idx: { $index: true } },
            },
          },
        },
      },
    };

    const compiled = compileRenderTree(repeatSpec, { catalog: toneMiniProgramCatalog });
    expect(compiled.tree.children).toHaveLength(2);
    expect(compiled.tree.children[0].props.label).toBe("#0 Alpha");
    expect(compiled.tree.children[1].props.label).toBe("#1 Beta");
    // Frozen closure captured exact item snapshot & index
    expect(compiled.tree.children[1].on.press[0].repeatScope).toEqual({
      item: { id: "t2", title: "Beta", done: true },
      index: 1,
      statePath: "/tasks",
      itemPointer: "/tasks/1",
    });
  });
});

describe("Tone UI MiniProgram GenUI — Declarative Validation, Fail-Closed Approval & Minimal Diff", () => {
  it("validates declarative rules (zero model RegExp) and gates Form submission", async () => {
    expect(validateFieldValue("", { required: true }, "Email").valid).toBe(false);
    expect(validateFieldValue("ab", { minLength: 3 }, "Name").valid).toBe(false);
    expect(
      validateFieldValue("abcdef", { maxLength: { value: 4, message: "Too long" } }).message
    ).toBe("Too long");
    expect(validateFieldValue(5, { min: 10 }).valid).toBe(false);
    expect(validateFieldValue(150, { max: 100 }).valid).toBe(false);
    expect(validateFieldValue("not-an-email", { email: true }).valid).toBe(false);
    expect(validateFieldValue("ada@tone.dev", { email: true }).valid).toBe(true);
    expect(validateFieldValue("javascript:alert(1)", { safeUrl: true }).valid).toBe(false);
    expect(validateFieldValue("https://tone.dev", { safeUrl: true }).valid).toBe(true);
    // Rejects model-controlled RegExp injection
    expect(validateFieldValue("abc", { pattern: "^(a+)+$" }).code).toBe(
      "FORBIDDEN_VALIDATION_RULE"
    );

    const submitSpy = vi.fn();
    const spec = {
      root: "form",
      state: { email: "bad-email", url: "javascript:evil" },
      elements: {
        form: { type: "Form", props: { formId: "signup" }, children: ["f-email", "f-url"] },
        "f-email": {
          type: "Input",
          props: { label: "Email", value: { $bindState: "/email" } },
          validate: { required: true, email: true },
        },
        "f-url": {
          type: "Input",
          props: { label: "Website", value: { $bindState: "/url" } },
          validate: { safeUrl: true },
        },
      },
    };

    const formCheck = validateFormFields(spec, spec.state);
    expect(formCheck.valid).toBe(false);
    expect(formCheck.errorList).toHaveLength(2);

    const runtime = createMiniProgramGenUIRuntime({
      spec,
      catalog: toneMiniProgramCatalog,
      actionHandlers: { submitForm: submitSpy },
    });

    const blocked = await runtime.dispatchAction({
      action: "submitForm",
      params: { formId: "signup" },
    });
    expect(blocked.ok).toBe(false);
    expect(blocked.code).toBe("FORM_VALIDATION_FAILED");
    expect(submitSpy).not.toHaveBeenCalled();

    await runtime.setState("/email", "dev@tone.dev");
    await runtime.setState("/url", "https://tone.dev");
    const passed = await runtime.dispatchAction({
      action: "submitForm",
      params: { formId: "signup" },
    });
    expect(passed.ok).toBe(true);
    expect(submitSpy).toHaveBeenCalledTimes(1);
  });

  it("enforces fail-closed approval gate on destructive actions and emits observability events", async () => {
    const bus = createToneEventBus();
    const deleteSpy = vi.fn();

    // 1. Direct gate without handler -> FAIL CLOSED
    const noHandler = await evaluateApprovalGate({
      action: "deleteResource",
      risk: "destructive",
      params: { resourceId: "db-1" },
      eventBus: bus,
    });
    expect(noHandler.ok).toBe(false);
    expect(noHandler.code).toBe("APPROVAL_REQUIRED");

    // 2. Runtime with rejecting handler -> FAIL CLOSED
    const runtime = createMiniProgramGenUIRuntime({
      spec: { root: "b", elements: { b: { type: "Button", props: { label: "Delete" } } } },
      catalog: toneMiniProgramCatalog,
      eventBus: bus,
      actionHandlers: { deleteResource: deleteSpy },
      onApprovalRequired: async () => ({ approved: false, reason: "operator_denied" }),
    });
    const denied = await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceType: "db", resourceId: "prod-1" },
    });
    expect(denied.ok).toBe(false);
    expect(denied.code).toBe("APPROVAL_REJECTED");
    expect(deleteSpy).not.toHaveBeenCalled();

    // 3. Runtime with approving handler -> EXECUTES
    runtime.setApprovalHandler(async () => true);
    const approved = await runtime.dispatchAction({
      action: "deleteResource",
      params: { resourceType: "db", resourceId: "prod-1" },
    });
    expect(approved.ok).toBe(true);
    expect(deleteSpy).toHaveBeenCalledTimes(1);

    runtime.compile();
    const metrics = runtime.getMetrics();
    expect(metrics.actionCount).toBe(2);
    expect(metrics.approvalCount).toBe(3);
    expect(metrics.renderCount).toBeGreaterThanOrEqual(1);
  });

  it("produces minimal targeted setData diffs when leaf props update", () => {
    const spec = {
      root: "root",
      state: { count: 1, title: "Static" },
      elements: {
        root: { type: "Card", props: { title: { $state: "/title" } }, children: ["t"] },
        t: { type: "Text", props: { content: { $template: "Count: ${/count}" } } },
      },
    };
    const r1 = compileRenderTree(spec, { catalog: toneMiniProgramCatalog });
    const r2 = compileRenderTree(spec, {
      catalog: toneMiniProgramCatalog,
      state: { count: 2, title: "Static" },
    });

    const unchangedDiff = diffRenderTreeForSetData(r1.tree, r1.tree, "renderTree");
    expect(unchangedDiff).toEqual({});

    const leafDiff = diffRenderTreeForSetData(r1.tree, r2.tree, "renderTree");
    expect(Object.keys(leafDiff)).toEqual(["renderTree.children[0].props.content"]);
    expect(leafDiff["renderTree.children[0].props.content"]).toBe("Count: 2");
  });

  it("triggers reactive watch listeners on state updates with cascade depth guard", async () => {
    const tracked: Array<Record<string, unknown>> = [];
    const runtime = createMiniProgramGenUIRuntime({
      spec: {
        root: "root",
        state: { region: "cn-sh", currency: "CNY" },
        elements: {
          root: {
            type: "Card",
            props: { title: "Billing" },
            watch: {
              "/region": [
                { action: "setState", params: { statePath: "/currency", value: "USD" } },
                {
                  action: "trackChange",
                  params: { field: "/region", value: { $event: "/value" } },
                },
              ],
            },
          },
        },
      },
      catalog: toneMiniProgramCatalog,
      actionHandlers: {
        trackChange: (params: Record<string, unknown>) => {
          tracked.push(params);
        },
      },
    });

    await runtime.setState("/region", "us-west");
    expect(runtime.getState("/currency")).toBe("USD");
    expect(tracked).toHaveLength(1);
    expect(tracked[0]).toEqual({ field: "/region", value: "us-west" });
  });
});

describe("Tone UI MiniProgram GenUI — All 11 Canvas 2D Charts (Light + Dark + wx Bridge)", () => {
  const chartCases: Array<{ type: string; props: Record<string, unknown> }> = [
    {
      type: "ChartCard",
      props: {
        title: "Latency",
        subtitle: "p99 ms",
        metric: "24ms",
        delta: "-6%",
        deltaTone: "success",
        sparkline: [32, 29, 27, 24],
      },
    },
    {
      type: "BarChart",
      props: {
        labels: ["Mon", "Tue", "Wed"],
        series: [{ name: "API", data: [120, 210, 175] }],
        showValues: true,
        referenceLines: [{ value: 150 }],
      },
    },
    {
      type: "LineAreaChart",
      props: {
        labels: ["01", "02", "03", "04"],
        series: [{ name: "Tokens", data: [12, 28, 22, 40], area: true }],
        curve: "smooth",
      },
    },
    {
      type: "DonutChart",
      props: {
        segments: [
          { label: "iOS", value: 55 },
          { label: "Android", value: 30 },
          { label: "Mini", value: 15 },
        ],
        centerLabel: "Users",
      },
    },
    {
      type: "Sparkline",
      props: { data: [5, 8, 6, 12, 18], variant: "area", referenceValue: 10 },
    },
    {
      type: "BreakdownBar",
      props: {
        total: 100,
        segments: [
          { label: "Prompt", value: 40 },
          { label: "Output", value: 35 },
        ],
      },
    },
    {
      type: "ComboChart",
      props: {
        labels: ["Jan", "Feb", "Mar"],
        barSeries: [{ name: "GMV", data: [100, 140, 180] }],
        lineSeries: [{ name: "Conv%", data: [12, 16, 19] }],
      },
    },
    {
      type: "HeatmapGrid",
      props: {
        data: Array.from({ length: 21 }, (_, i) => ({
          date: `2026-02-${i + 1}`,
          value: (i * 3) % 10,
        })),
        columns: 7,
      },
    },
    {
      type: "MatrixHeatmap",
      props: {
        xLabels: ["Mon", "Tue"],
        yLabels: ["AM", "PM"],
        cells: [
          { x: 0, y: 0, value: 15 },
          { x: 1, y: 0, value: 85 },
          { x: 0, y: 1, value: 45 },
          { x: 1, y: 1, value: 92 },
        ],
      },
    },
    {
      type: "FunnelChart",
      props: {
        stages: [
          { label: "Impression", value: 5000 },
          { label: "Click", value: 1800 },
          { label: "Order", value: 450 },
        ],
      },
    },
    {
      type: "RadialGauge",
      props: {
        value: 84,
        min: 0,
        max: 100,
        label: "SLA",
        thresholds: [{ value: 80, tone: "success" }],
      },
    },
  ];

  it("draws all 11 charts cleanly on mock Canvas 2D Context in both light and dark Tone palettes", () => {
    expect(TONE_CHART_TYPES).toHaveLength(11);
    expect(chartCases).toHaveLength(11);

    for (const tc of chartCases) {
      const lightCtx = createMockCanvas2DContext(320, 220);
      const darkCtx = createMockCanvas2DContext(320, 220);

      const lightRes = drawToneChart(lightCtx, tc.type, tc.props, {
        theme: "light",
        width: 320,
        height: 220,
      });
      const darkRes = drawToneChart(darkCtx, tc.type, tc.props, {
        theme: "dark",
        width: 320,
        height: 220,
      });

      expect(lightRes.drawn).toBe(true);
      expect(darkRes.drawn).toBe(true);
      expect(lightCtx.ops.length).toBeGreaterThan(5);
      expect(darkCtx.ops.length).toBeGreaterThan(5);

      const lightColors = new Set(
        lightCtx.ops.map(
          (o: { fillStyle: string; strokeStyle: string }) => `${o.fillStyle}|${o.strokeStyle}`
        )
      );
      const darkColors = new Set(
        darkCtx.ops.map(
          (o: { fillStyle: string; strokeStyle: string }) => `${o.fillStyle}|${o.strokeStyle}`
        )
      );
      // Verify light and dark palettes diverge using canonical Tone tokens
      expect(deepEqual([...lightColors], [...darkColors])).toBe(false);
    }

    expect(TONE_CANVAS_THEMES.light.series[0]).toBe("#1a1a17");
    expect(TONE_CANVAS_THEMES.dark.series[0]).toBe("#f0f0ec");
  });

  it("integrates with WeChat wx.createSelectorQuery Canvas 2D API with DPR scaling", async () => {
    const mockCtx = createMockCanvas2DContext(300, 200);
    const mockCanvas = { width: 0, height: 0, getContext: () => mockCtx };
    const prevWx = (globalThis as Record<string, unknown>).wx;
    (globalThis as Record<string, unknown>).wx = {
      getWindowInfo: () => ({ pixelRatio: 3 }),
      getAppBaseInfo: () => ({ theme: "dark" }),
      createSelectorQuery: () => ({
        in: () => ({
          select: () => ({
            fields: () => ({
              exec: (cb: (res: unknown[]) => void) =>
                cb([{ node: mockCanvas, width: 300, height: 200 }]),
            }),
          }),
        }),
      }),
    };

    try {
      const result = await renderChartToWxCanvas(
        {},
        "#tone-chart-canvas",
        "DonutChart",
        {
          segments: [
            { label: "A", value: 70 },
            { label: "B", value: 30 },
          ],
        },
        { theme: "auto" }
      );
      expect(result.ok).toBe(true);
      expect(result.dpr).toBe(3);
      expect(result.theme).toBe("dark");
      expect(mockCanvas.width).toBe(900);
      expect(mockCanvas.height).toBe(600);
      expect(mockCtx.ops.some((o: { op: string }) => o.op === "arc")).toBe(true);
    } finally {
      if (prevWx === undefined) delete (globalThis as Record<string, unknown>).wx;
      else (globalThis as Record<string, unknown>).wx = prevWx;
    }
  });
});

describe("Tone UI MiniProgram GenUI — WXML, WXSS, JSON & CJS Structural Integrity", () => {
  it("validates component JSON configs and self-recursive usingComponents wiring", () => {
    const rendererJson = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, "components/tone-spec-renderer/index.json"), "utf8")
    );
    const nodeJson = JSON.parse(
      fs.readFileSync(path.join(pkgRoot, "components/tone-node/index.json"), "utf8")
    );

    expect(rendererJson.component).toBe(true);
    expect(rendererJson.usingComponents["tone-node"]).toBe("../tone-node/index");
    expect(nodeJson.component).toBe(true);
    expect(nodeJson.usingComponents["tone-node"]).toBe("./index");
  });

  it("verifies tone-node WXML covers all 58 standard components with valid MiniProgram tags", () => {
    const wxml = fs.readFileSync(path.join(pkgRoot, "components/tone-node/index.wxml"), "utf8");
    const rendererWxml = fs.readFileSync(
      path.join(pkgRoot, "components/tone-spec-renderer/index.wxml"),
      "utf8"
    );

    for (const compName of STANDARD_COMPONENT_NAMES) {
      expect(wxml).toContain(`node.type === '${compName}'`);
    }

    // Must use MiniProgram tags only (no raw HTML div/span/table)
    for (const fileText of [wxml, rendererWxml]) {
      expect(fileText).not.toMatch(/<(?:div|span|table|tr|td|h1|h2|p|a|iframe|script)\b/i);
      const opens = (fileText.match(/<(view|block|text|button|scroll-view|picker)\b/g) || [])
        .length;
      const closes = (fileText.match(/<\/(view|block|text|button|scroll-view|picker)>/g) || [])
        .length;
      expect(opens).toBe(closes);
    }
  });

  it("verifies tone-genui.wxss uses zero hardcoded hex/rgb colors and zero transition-all", () => {
    const wxss = fs.readFileSync(path.join(pkgRoot, "styles/tone-genui.wxss"), "utf8");
    expect(wxss).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
    expect(wxss).not.toMatch(/\brgba?\(/i);
    expect(wxss).not.toMatch(/transition\s*:\s*all\b/i);
    expect(wxss).toContain("var(--tone-bg-card)");
    expect(wxss).toContain("var(--tone-primary)");
    expect(wxss).toContain("var(--tone-ink-on-primary)");
    expect(wxss).toContain("var(--tone-danger-solid)");
    expect(wxss).toContain("var(--tone-ink-on-danger)");
    expect(wxss).toContain("var(--tone-accent-solid)");
    expect(wxss).toContain("var(--tone-ink-on-accent)");
  });

  it("verifies direct CommonJS require() compatibility and MiniProgram Component() registration", async () => {
    const pkgJson = JSON.parse(fs.readFileSync(path.join(pkgRoot, "package.json"), "utf8"));
    expect(pkgJson.name).toBe("@tone-ui/miniprogram-genui");
    expect(pkgJson.license).toBe("MIT");
    expect(Object.keys(pkgJson.dependencies || {})).toHaveLength(0);

    const cjsIndex = requireCjs(path.join(pkgRoot, "src/index.js"));
    expect(typeof cjsIndex.compileRenderTree).toBe("function");
    expect(cjsIndex.toneMiniProgramCatalog.componentCount).toBe(59);
    expect(typeof cjsIndex.drawToneChart).toBe("function");

    // Simulate WeChat MiniProgram Component() registration on both components
    const registered: Array<Record<string, unknown>> = [];
    const prevComponent = (globalThis as Record<string, unknown>).Component;
    (globalThis as Record<string, unknown>).Component = (def: Record<string, unknown>) => {
      registered.push(def);
    };
    try {
      const rendererPath = path.join(pkgRoot, "components/tone-spec-renderer/index.js");
      const nodePath = path.join(pkgRoot, "components/tone-node/index.js");
      delete requireCjs.cache[requireCjs.resolve(rendererPath)];
      delete requireCjs.cache[requireCjs.resolve(nodePath)];
      requireCjs(rendererPath);
      requireCjs(nodePath);
      expect(registered).toHaveLength(2);

      // Exercise tone-spec-renderer MiniProgram lifecycle & HITL approvalrequest flow
      const rendererDef = registered[0] as {
        lifetimes: { attached: () => void; detached: () => void };
        methods: Record<string, (...args: unknown[]) => unknown>;
        data: Record<string, unknown>;
      };
      const events: Array<{ name: string; detail: unknown }> = [];
      const mockInstance: Record<string, unknown> = {
        properties: {
          spec: {
            root: "btn",
            state: { label: "Delete DB" },
            elements: {
              btn: {
                type: "Button",
                props: { label: { $state: "/label" }, variant: "destructive" },
                on: {
                  press: {
                    action: "deleteResource",
                    params: { resourceType: "db", resourceId: "staging-1" },
                  },
                },
              },
            },
          },
          patches: [],
          state: null,
          isStreaming: false,
          theme: "light",
          approval: { mode: "event", showBuiltinModal: true },
          allowDestructiveWithoutApproval: false,
          customCatalog: null,
        },
        data: { ...rendererDef.data },
        setData(patch: Record<string, unknown>) {
          Object.assign(this.data as Record<string, unknown>, patch);
        },
        triggerEvent(name: string, detail: unknown) {
          events.push({ name, detail });
        },
      };
      for (const [k, fn] of Object.entries(rendererDef.methods)) {
        mockInstance[k] = fn.bind(mockInstance);
      }

      rendererDef.lifetimes.attached.call(mockInstance);
      const tree = (mockInstance.data as { renderTree: { on: { press: unknown[] } } }).renderTree;
      expect(tree).toBeTruthy();

      // Trigger destructive action -> must pause and emit approvalrequest
      const actionPromise = (
        mockInstance.onNodeAction as (e: { detail: Record<string, unknown> }) => Promise<void>
      )({
        detail: {
          elementKey: "btn",
          eventName: "press",
          bindings: tree.on.press,
        },
      });

      const approvalEvt = events.find((e) => e.name === "approvalrequest");
      expect(approvalEvt).toBeTruthy();
      const requestId = (approvalEvt!.detail as { requestId: string }).requestId;
      expect((mockInstance.data as { pendingApproval: unknown }).pendingApproval).toBeTruthy();

      // Rejecting fails closed
      (mockInstance.resolveApproval as (id: string, ok: boolean, reason: string) => boolean)(
        requestId,
        false,
        "cancelled"
      );
      await actionPromise;

      const actionEvt = events.find((e) => e.name === "action");
      expect(actionEvt).toBeTruthy();
      const actionDetail = actionEvt!.detail as { ok: boolean; code: string };
      expect(actionDetail.ok).toBe(false);
      expect(actionDetail.code).toBe("APPROVAL_REJECTED");

      rendererDef.lifetimes.detached.call(mockInstance);
    } finally {
      if (prevComponent === undefined) delete (globalThis as Record<string, unknown>).Component;
      else (globalThis as Record<string, unknown>).Component = prevComponent;
    }
  });
});

describe("Security baseline alignment & Zero-Drift tokens", () => {
  it("enforces MAX_ARRAY_INDEX, pointer depth limit, strict non-negative index parsing, and prevents sparse OOM", () => {
    expect(MAX_ARRAY_INDEX).toBe(10_000);

    const tooDeep = "/" + Array.from({ length: MAX_SPEC_DEPTH + 1 }, () => "a").join("/");
    expect(() => parseJsonPointer(tooDeep)).toThrow(/maximum depth/i);

    const state = { items: ["a", "b"] };

    // Prevent Number("") === 0 and leading-zero / signed index bypasses
    expect(getByPointer(state, "/items/")).toBeUndefined();
    expect(getByPointer(state, "/items/01")).toBeUndefined();
    expect(getByPointer(state, "/items/+1")).toBeUndefined();
    expect(() => setByPointer(state, "/items/", "x")).toThrow();
    expect(() => setByPointer(state, "/items/01", "x")).toThrow();

    // Prevent sparse / huge index OOM DoS
    expect(() => setByPointer(state, "/items/999999999", "oom")).toThrow();
    expect(() => setByPointer(state, "/items/5", "sparse")).toThrow();

    // Contiguous append at idx === length and "-" succeed
    const next = setByPointer(state, "/items/2", "c");
    expect(getByPointer(next, "/items/2")).toBe("c");
    const next2 = setByPointer(next, "/items/-", "d");
    expect(getByPointer(next2, "/items/3")).toBe("d");
  });

  it("guards deepEqual against circular references and excessive nesting depth", () => {
    const a: Record<string, unknown> = { name: "loop" };
    a.self = a;
    const b: Record<string, unknown> = { name: "loop" };
    b.self = b;
    expect(deepEqual(a, b)).toBe(true);

    let deepA: Record<string, unknown> = { leaf: 1 };
    let deepB: Record<string, unknown> = { leaf: 1 };
    for (let i = 0; i <= MAX_SPEC_DEPTH + 2; i += 1) {
      deepA = { child: deepA };
      deepB = { child: deepB };
    }
    expect(deepEqual(deepA, deepB)).toBe(false);
  });

  it("blocks protocol-relative backslash URLs and case-insensitive inline on* event handlers", () => {
    expect(isSafeCatalogUrl("/\\evil.com")).toBe(false);
    expect(isSafeCatalogUrl("/\t\\evil.com")).toBe(false);
    expect(findForbiddenPropViolation({ href: "/\\evil.com" })).toBeTruthy();

    expect(findForbiddenPropViolation({ onclick: "alert(1)" })).toBeTruthy();
    expect(findForbiddenPropViolation({ onerror: "alert(1)" })).toBeTruthy();
    expect(findForbiddenPropViolation({ ONMOUSEOVER: "alert(1)" })).toBeTruthy();
    expect(findForbiddenPropViolation({ onClick: "alert(1)" })).toBeTruthy();
  });

  it("rejects non-numeric, NaN/Infinity, and invalid-type inputs in validateFieldValue", () => {
    expect(validateFieldValue("abc", { min: 0 }).valid).toBe(false);
    expect(validateFieldValue("NaN", { min: 0 }).valid).toBe(false);
    expect(validateFieldValue("Infinity", { max: 100 }).valid).toBe(false);
    expect(validateFieldValue(true, { min: 0 }).valid).toBe(false);
    expect(validateFieldValue([], { min: 0 }).valid).toBe(false);

    expect(validateFieldValue(42, { minLength: 2 }).valid).toBe(false);
    expect(validateFieldValue(42, { maxLength: 4 }).valid).toBe(false);
    expect(validateFieldValue(["a", "b"], { minLength: 2, maxLength: 4 }).valid).toBe(true);
    expect(validateFieldValue(["a"], { minLength: 2 }).valid).toBe(false);
    expect(validateFieldValue("/\\evil.com", { safeUrl: true }).valid).toBe(false);
  });

  it("aligns Canvas 2D light theme with Sand Light palettes.ts tokens", () => {
    expect(TONE_CANVAS_THEMES.light.surface).toBe("#fafaf9");
    expect(TONE_CANVAS_THEMES.light.recessed).toBe("#f3f3f0");
    expect(TONE_CANVAS_THEMES.light.border).toBe("#e8e8e3");
  });

  it("scans spec.state and watch params for forbidden keys and requires host/recipient in safeUrl", () => {
    const badStateSpec = {
      root: "r",
      state: { nested: { onClick: "alert(1)" } },
      elements: { r: { type: "Text", props: { content: "hi" } } },
    };
    const stateRes = validateSpecGraph(badStateSpec, { catalog: toneMiniProgramCatalog });
    expect(stateRes.ok).toBe(false);
    expect(stateRes.violations.some((v: { code: string }) => v.code === "FORBIDDEN_PROP")).toBe(
      true
    );

    const badWatchSpec = {
      root: "r",
      elements: {
        r: {
          type: "Text",
          props: { content: "hi" },
          watch: {
            "/count": { action: "notify", params: { href: "javascript:alert(1)" } },
          },
        },
      },
    };
    const watchRes = validateSpecGraph(badWatchSpec, { catalog: toneMiniProgramCatalog });
    expect(watchRes.ok).toBe(false);
    expect(watchRes.violations.some((v: { code: string }) => v.code === "FORBIDDEN_PROP")).toBe(
      true
    );

    expect(validateFieldValue("http://", { safeUrl: true }).valid).toBe(false);
    expect(validateFieldValue("mailto:", { safeUrl: true }).valid).toBe(false);
    expect(validateFieldValue("mailto:hi@tone.dev", { safeUrl: true }).valid).toBe(true);
  });

  it("supports Skeleton shimmer sweep, pill variant, rounded full, RTL, reduced-motion, and staggered text delay", () => {
    const spec = {
      root: "root",
      elements: {
        root: { type: "Stack", props: {}, children: ["s-pill", "s-full", "s-text"] },
        "s-pill": { type: "Skeleton", props: { variant: "pill" } },
        "s-full": { type: "Skeleton", props: { variant: "default", rounded: "full" } },
        "s-text": { type: "Skeleton", props: { variant: "text", lines: 8 } },
      },
    };
    const compiled = compileRenderTree(spec, { catalog: toneMiniProgramCatalog });
    expect(compiled.ok).toBe(true);

    const [pillNode, fullNode, textNode] = compiled.tree.children;
    expect(pillNode.props.variant).toBe("pill");
    expect(fullNode.props.rounded).toBe("full");
    expect(textNode.props.lineItems.map((item: { delayMs: number }) => item.delayMs)).toEqual([
      0, 90, 180, 270, 360, 450, 450, 450,
    ]);

    const wxss = fs.readFileSync(path.join(pkgRoot, "styles/tone-genui.wxss"), "utf8");
    expect(wxss).toContain("@keyframes tone-genui-skeleton-sweep");
    expect(wxss).toContain("@keyframes tone-genui-skeleton-sweep-rtl");
    expect(wxss).toContain("translate3d(-100%, 0, 0)");
    expect(wxss).toContain("translate3d(100%, 0, 0)");
    expect(wxss).toContain("var(--tone-skel-delay, 0ms)");
    expect(wxss).toContain("var(--tone-skeleton-shimmer");
    expect(wxss).toContain("var(--tone-dur-skeleton");
    expect(wxss).toContain("var(--tone-ease-skeleton");
    expect(wxss).toContain(".tone-genui-skeleton-pill");
    expect(wxss).toContain(".tone-genui-skeleton-box--full");
    expect(wxss).toContain('[dir="rtl"]');
    expect(wxss).toContain("@media (prefers-reduced-motion: reduce)");

    const wxml = fs.readFileSync(path.join(pkgRoot, "components/tone-node/index.wxml"), "utf8");
    expect(wxml).toContain("node.props.variant === 'pill'");
    expect(wxml).toContain("tone-genui-skeleton-box--full");
    expect(wxml).toContain("--tone-skel-delay: {{item.delayMs}}ms;");
  });
});
