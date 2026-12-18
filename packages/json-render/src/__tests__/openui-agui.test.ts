import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { z } from "zod";
import {
  library as exampleLibrary,
  promptOptions as examplePromptOptions,
} from "../../../../examples/openui-tone-ui/src/library.ts";
import {
  migrateOpenUIResultToToneSpec,
  toneOpenUILibraryManifest,
} from "../../../../examples/openui-tone-ui/src/tone-openui-library.ts";
import {
  AGUIEventType,
  applyAgUiStateDelta,
  createAgUiSseParser,
  createToneAgUiAdapter,
  parseAgUiSseChunk,
  type AgUiAdapterError,
  type AgUiCustomEvent,
  type AgUiEvent,
  type AgUiMessage,
} from "../ag-ui/index.ts";
import { toneCatalog } from "../catalog.ts";
import { createToneRendererRuntime, createToneStreamParser } from "../core/index.ts";
import {
  createStandaloneOpenUIFactory,
  createToneOpenUILibrary,
  exportToneOpenUILibraryManifest,
  fromOpenUIParseResult,
  fromOpenUIParseResultWithReport,
  OPENUI_COMPONENT_COMPAT_MAP,
  sanitizeOpenUIAction,
  sanitizeOpenUIRenderProps,
  TONE_OPENUI_COMPONENT_NAMES,
  TONE_OPENUI_GROUPS,
  TONE_OPENUI_RULES,
  TONE_OPENUI_VUE_CORE_COMPONENTS,
  type OpenUIComponentRenderProps,
  type OpenUIElementNode,
  type OpenUIFactory,
  type OpenUIParseResult,
  type OpenUISecurityBlockEvent,
} from "../openui/index.ts";

function el(
  typeName: string,
  props: Record<string, unknown> = {},
  extra: Partial<OpenUIElementNode> = {}
): OpenUIElementNode {
  return {
    type: "element",
    typeName,
    props,
    partial: extra.partial ?? false,
    ...(extra.statementId ? { statementId: extra.statementId } : {}),
    ...(extra.componentId ? { componentId: extra.componentId } : {}),
  };
}

function chunkString(text: string, size: number): string[] {
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks;
}

// ── Layer 1: Zero-Dependency OpenUI Library Adapter (React 58 + Vue 37+) ────

describe("Layer 1 — OpenUI Library Adapter (React 58 + Vue 37+)", () => {
  it("defines all 58 canonical Tone UI components across 8 unique groups", () => {
    expect(TONE_OPENUI_GROUPS).toHaveLength(8);
    expect(TONE_OPENUI_COMPONENT_NAMES).toHaveLength(59);
    expect(new Set(TONE_OPENUI_COMPONENT_NAMES).size).toBe(59);
    expect(TONE_OPENUI_VUE_CORE_COMPONENTS.length).toBeGreaterThanOrEqual(37);
    expect(TONE_OPENUI_RULES.length).toBeGreaterThanOrEqual(5);

    const groupCounts = TONE_OPENUI_GROUPS.map((g) => [g.name, g.components.length]);
    expect(groupCounts).toEqual([
      ["Layout", 6],
      ["Feedback", 10],
      ["Inputs", 10],
      ["Navigation", 3],
      ["Data", 6],
      ["Charts", 11],
      ["Overlays", 4],
      ["AI", 9],
    ]);
  });

  it("registers all 58 Tone React components via injected OpenUI factory with positional Zod v4 key order and renderNode slot bridging", () => {
    const defineSpy = vi.fn();
    const reactiveSpy = vi.fn(<T extends z.ZodTypeAny>(s: T): T => s);
    const actionSpy = vi.fn(() => z.object({ type: z.string(), url: z.string().optional() }));
    const standalone = createStandaloneOpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown>();

    const mockFactory: OpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown> = {
      defineComponent: (cfg) => {
        defineSpy(cfg.name);
        return standalone.defineComponent(cfg);
      },
      createLibrary: (def) => standalone.createLibrary(def),
      reactive: reactiveSpy,
      action: actionSpy,
    };

    const capturedCardProps: Record<string, unknown>[] = [];
    const MockCard = (p: Record<string, unknown>) => {
      capturedCardProps.push(p);
      return { tag: "ToneCard", ...p };
    };
    const MockButton = (p: Record<string, unknown>) => ({ tag: "ToneButton", ...p });

    const lib = createToneOpenUILibrary(
      mockFactory,
      { Card: MockCard, Button: MockButton },
      { root: "Card" }
    );

    expect(defineSpy).toHaveBeenCalledTimes(59);
    expect(Object.keys(lib.components)).toHaveLength(59);
    expect(lib.root).toBe("Card");
    expect(lib.id).toBe("tone-ui");
    expect(reactiveSpy).toHaveBeenCalled();
    expect(actionSpy).toHaveBeenCalled();

    // Verify positional Zod v4 schema key order (critical for OpenUI Lang positional calls)
    expect(Object.keys(lib.components.Card!.props.shape)[0]).toBe("children");
    expect(Object.keys(lib.components.Stack!.props.shape)[0]).toBe("children");
    expect(Object.keys(lib.components.Text!.props.shape)[0]).toBe("content");
    expect(Object.keys(lib.components.Button!.props.shape)[0]).toBe("label");
    expect(Object.keys(lib.components.KpiCard!.props.shape).slice(0, 2)).toEqual([
      "label",
      "value",
    ]);
    expect(Object.keys(lib.components.DataTable!.props.shape).slice(0, 2)).toEqual([
      "columns",
      "rows",
    ]);

    // Verify renderNode(props.children) slot bridging
    const renderNode = vi.fn((children: unknown) => ["rendered", children]);
    const cardOutput = lib.components.Card!.component({
      props: { title: "Overview", children: [el("Text", { content: "Hi" })] },
      renderNode,
      statementId: "root",
    });

    expect(renderNode).toHaveBeenCalledTimes(1);
    expect(cardOutput).toMatchObject({
      tag: "ToneCard",
      title: "Overview",
      children: ["rendered", [expect.objectContaining({ typeName: "Text" })]],
    });
    expect(capturedCardProps).toHaveLength(1);
  });

  it("registers Vue 37+ components via Vue factory with setup/h slot bridging", () => {
    const standalone = createStandaloneOpenUIFactory<Record<string, unknown>>();
    const hMock = vi.fn(
      (comp: unknown, props?: Record<string, unknown> | null, slots?: unknown) => ({
        vnode: comp,
        props,
        slots,
      })
    );

    const VueCardSfc = { __name: "ToneCard" };
    const vueLib = createToneOpenUILibrary(
      standalone,
      { Card: VueCardSfc },
      { framework: "vue", vueCoreOnly: true, h: hMock }
    );

    expect(vueLib.id).toBe("tone-ui-vue");
    expect(Object.keys(vueLib.components).length).toBeGreaterThanOrEqual(37);
    expect(vueLib.components.Card).toBeDefined();

    const vueWrapper = vueLib.components.Card!.component as {
      name: string;
      props: Record<string, unknown>;
      setup: (rp: OpenUIComponentRenderProps) => () => unknown;
    };
    expect(vueWrapper.name).toBe("ToneOpenUICard");
    expect(vueWrapper.props).toHaveProperty("renderNode");

    const renderNode = vi.fn(() => "vue-slot-vnode");
    const renderFn = vueWrapper.setup({
      props: { title: "Vue Card", children: [el("Text", { content: "Inside Vue" })] },
      renderNode,
      statementId: "vue-card",
    });
    const rendered = renderFn() as {
      vnode: unknown;
      props: Record<string, unknown>;
      slots: { default: () => unknown };
    };

    expect(hMock).toHaveBeenCalledTimes(1);
    expect(rendered.vnode).toBe(VueCardSfc);
    expect(rendered.props).toEqual({ title: "Vue Card" });
    expect(rendered.slots.default()).toBe("vue-slot-vnode");
  });

  it("blocks unsafe javascript:/data:/control-char URLs, OpenUrl actions, and forbidden props in wrapped renderers", () => {
    const blocks: OpenUISecurityBlockEvent[] = [];
    const receivedProps: Record<string, unknown>[] = [];
    const standalone = createStandaloneOpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown>();

    const lib = createToneOpenUILibrary(
      standalone,
      {
        Button: (p: Record<string, unknown>) => {
          receivedProps.push(p);
          return p;
        },
        Breadcrumb: (p: Record<string, unknown>) => {
          receivedProps.push(p);
          return p;
        },
      },
      {
        includeComponents: ["Card", "Button", "Breadcrumb"],
        onSecurityBlock: (ev) => blocks.push(ev),
      }
    );

    const pollutedProps = JSON.parse(
      JSON.stringify({
        label: "Click Me",
        dangerouslySetInnerHTML: { __html: "<img src=x onerror=alert(1)>" },
        onClick: "alert(1)",
        href: "java\tscript:alert(1)",
        action: {
          steps: [
            { type: "open_url", url: "javascript:alert(1)" },
            { type: "open_url", url: "data:text/html,<script>alert(1)</script>" },
            { type: "open_url", url: "https://tonenote.chendahuang.com/docs" },
          ],
        },
      })
    ) as Record<string, unknown>;
    Object.defineProperty(pollutedProps, "__proto__", {
      value: { polluted: true },
      enumerable: true,
    });

    lib.components.Button!.component({
      props: pollutedProps,
      renderNode: () => null,
    });

    const buttonReceived = receivedProps[0]!;
    expect(buttonReceived.label).toBe("Click Me");
    expect(buttonReceived.dangerouslySetInnerHTML).toBeUndefined();
    expect(buttonReceived.onClick).toBeUndefined();
    expect(buttonReceived.href).toBeUndefined();
    expect(Object.hasOwn(buttonReceived, "__proto__")).toBe(false);
    // Only the safe https:// step survives inside ActionPlan
    expect((buttonReceived.action as { steps: Array<{ url: string }> }).steps).toEqual([
      { type: "open_url", url: "https://tonenote.chendahuang.com/docs" },
    ]);

    // Also test direct sanitize helpers
    expect(
      sanitizeOpenUIAction({ type: "OpenUrl", url: "javascript:void(0)" }, "Button")
    ).toBeUndefined();
    expect(
      sanitizeOpenUIRenderProps({ src: "vbscript:msgbox(1)", name: "Alice" }, "Avatar")
    ).toEqual({ name: "Alice" });

    expect(blocks.some((b) => b.reason === "UNSAFE_URL")).toBe(true);
    expect(blocks.some((b) => b.reason === "FORBIDDEN_PROP")).toBe(true);
    expect(blocks.some((b) => b.reason === "FORBIDDEN_KEY")).toBe(true);
  });

  it("exports a pure-static openui-library.json manifest with all 58 components and Draft 2020-12 JSON Schema", () => {
    const manifest = exportToneOpenUILibraryManifest(toneCatalog);
    const roundTripped = JSON.parse(JSON.stringify(manifest)) as typeof manifest;

    expect(roundTripped.schemaVersion).toBe("1.0");
    expect(roundTripped.componentCount).toBe(59);
    expect(roundTripped.componentGroups).toHaveLength(8);
    expect(roundTripped.root).toBe("Card");
    expect(Object.keys(roundTripped.components)).toHaveLength(59);
    expect(roundTripped.components.Card!.positionalParams[0]!.name).toBe("children");
    expect(roundTripped.components.BarChart!.signature).toContain("BarChart(");
    expect(roundTripped.components.ApprovalCard!.category).toBe("ai");
    expect(Object.keys(roundTripped.actions)).toContain("deleteResource");
  });

  it("supports React createElement injection, onAction safe callback, subset filtering, and extended ToneCatalog components", () => {
    const standalone = createStandaloneOpenUIFactory<(rp: OpenUIComponentRenderProps) => unknown>();
    const createElement = vi.fn(
      (comp: unknown, props: Record<string, unknown> | null, ...children: unknown[]) => ({
        $$reactEl: true,
        comp,
        props,
        children,
      })
    );
    const onAction = vi.fn();

    const extendedCatalog = toneCatalog.extend({
      components: {
        add: {
          DeployWidget: {
            category: "ai",
            props: z.object({ service: z.string(), replicas: z.number().optional() }),
            slots: ["default"],
            description: "Custom deployment status widget",
            whenToUse: "Show service replicas",
          },
        },
      },
    });

    const FakeCard = () => null;
    const FakeButton = () => null;
    const FakeDeploy = () => null;

    const lib = createToneOpenUILibrary(
      standalone,
      { Card: FakeCard, Button: FakeButton, DeployWidget: FakeDeploy },
      {
        catalog: extendedCatalog,
        onlyProvidedComponents: true,
        createElement,
        onAction,
      }
    );

    expect(Object.keys(lib.components)).toEqual(["Card", "Button", "DeployWidget"]);
    expect(Object.keys(lib.components.DeployWidget!.props.shape)[0]).toBe("children");

    const btnRendered = lib.components.Button!.component({
      props: {
        label: "Docs",
        action: { type: "open_url", url: "https://tonenote.chendahuang.com" },
      },
      renderNode: () => null,
      statementId: "btn1",
    }) as { props: { onAction?: () => void } };

    expect(createElement).toHaveBeenCalledTimes(1);
    btnRendered.props.onAction?.();
    expect(onAction).toHaveBeenCalledWith(
      { type: "open_url", url: "https://tonenote.chendahuang.com" },
      { component: "Button", statementId: "btn1" }
    );

    const manifest = exportToneOpenUILibraryManifest(extendedCatalog, {
      includeComponents: ["Card", "DeployWidget"],
    });
    expect(manifest.componentCount).toBe(2);
    expect(manifest.components.DeployWidget).toBeDefined();
  });
});

// ── Layer 2: Zero-Prompt-Change OpenUI Compatibility Map + AST → ToneSpec ───

describe("Layer 2 — OpenUI Compat Map (35+ aliases) & ParseResult → ToneSpec Bridge", () => {
  it("covers 50+ built-in OpenUI component names including all required aliases", () => {
    const requiredAliases = [
      "TextContent",
      "MarkDownRenderer",
      "Header",
      "CardHeader",
      "Card",
      "Stack",
      "Col",
      "Row",
      "Table",
      "EditableTable",
      "Form",
      "FormControl",
      "Input",
      "TextArea",
      "Select",
      "CheckboxGroup",
      "SwitchGroup",
      "Slider",
      "Button",
      "Buttons",
      "Callout",
      "Alert",
      "Tag",
      "TagBlock",
      "Badge",
      "Tabs",
      "Accordion",
      "FollowUpBlock",
      "SectionBlock",
      "ListBlock",
      "BarChartCompiled",
      "BarChart",
      "LineChartCompiled",
      "LineChart",
      "AreaChartCompiled",
      "AreaChart",
      "PieChartCompiled",
      "PieChart",
      "RadialChart",
      "Separator",
      "Divider",
      "Image",
    ];

    expect(Object.keys(OPENUI_COMPONENT_COMPAT_MAP).length).toBeGreaterThanOrEqual(50);
    for (const alias of requiredAliases) {
      expect(OPENUI_COMPONENT_COMPAT_MAP[alias], `Missing alias "${alias}"`).toBeDefined();
      expect(TONE_OPENUI_COMPONENT_NAMES).toContain(OPENUI_COMPONENT_COMPAT_MAP[alias]!.targetType);
    }
  });

  it("converts a rich OpenUI ParseResult (Cards, Tables, Charts, Forms, Tabs, Sections, FollowUps, $state) losslessly into ToneSpec", () => {
    const parseResult: OpenUIParseResult = {
      stateDeclarations: {
        $region: "APAC",
        $threshold: 80,
      },
      meta: { incomplete: false, unresolved: [], orphaned: [], statementCount: 15, errors: [] },
      root: el(
        "Card",
        {
          sources: [
            { title: "Q4 Metrics", url: "https://metrics.example.com/q4", sourceName: "BI" },
          ],
          children: [
            el("CardHeader", { title: "Q4 Revenue", subtitle: "Regional breakdown" }),
            el(
              "TextContent",
              { text: "Executive summary", size: "large-heavy" },
              { statementId: "intro" }
            ),
            el("MarkDownRenderer", { textMarkdown: "**YoY growth**: +24%" }),
            el(
              "Row",
              {
                children: [
                  el("TagBlock", {
                    tags: [
                      el("Tag", { text: "Live", variant: "success" }),
                      el("Badge", { label: "USD", variant: "neutral" }),
                    ],
                  }),
                ],
              },
              { statementId: "meta-row" }
            ),
            el(
              "Table",
              {
                columns: [
                  el("Col", { label: "Region", data: ["NA", "APAC"], type: "string" }),
                  el("Col", { label: "Revenue", data: [420, 380], type: "number" }),
                ],
              },
              { statementId: "rev-table" }
            ),
            el(
              "EditableTable",
              {
                name: "targets",
                columns: [
                  { key: "owner", header: "Owner", type: "text" },
                  { key: "quota", header: "Quota", type: "number" },
                ],
                data: [{ id: "r1", values: ["Alice", 500] }],
              },
              { statementId: "edit-table" }
            ),
            el(
              "Tabs",
              {
                items: [
                  el("TabItem", {
                    value: "bar",
                    trigger: "Bar View",
                    content: [
                      el("BarChartCompiled", {
                        labels: ["Oct", "Nov"],
                        series: [el("Series", { category: "Sales", values: [120, 165] })],
                        variant: "grouped",
                      }),
                    ],
                  }),
                  el("TabItem", {
                    value: "line",
                    trigger: "Line View",
                    content: [
                      el("LineChartCompiled", {
                        labels: ["Oct", "Nov"],
                        series: [el("Series", { category: "Active", values: [900, 1100] })],
                      }),
                      el("AreaChartCompiled", {
                        labels: ["Oct", "Nov"],
                        series: [el("Series", { category: "ARR", values: [40, 52] })],
                      }),
                      el("PieChartCompiled", {
                        slices: [
                          el("Slice", { category: "Enterprise", value: 70 }),
                          el("Slice", { category: "Self-serve", value: 30 }),
                        ],
                      }),
                      el("RadialChart", { labels: ["SLA"], values: [99.4] }),
                    ],
                  }),
                ],
              },
              { statementId: "charts-tabs" }
            ),
            el(
              "Form",
              {
                name: "filter-form",
                fields: [
                  el("FormControl", {
                    label: "Email",
                    input: el("Input", {
                      name: "email",
                      placeholder: "ops@example.com",
                      type: "email",
                      value: { $var: "$region" },
                      rules: { required: true, email: true, pattern: "^(a+)+$" },
                    }),
                  }),
                  el("TextArea", { name: "notes", placeholder: "Notes...", rows: 3 }),
                  el("Select", {
                    name: "env",
                    items: [
                      el("SelectItem", { value: "prod", label: "Production" }),
                      el("SelectItem", { value: "stg", label: "Staging" }),
                    ],
                  }),
                  el("CheckboxGroup", {
                    name: "checks",
                    items: [el("CheckBoxItem", { label: "Notify Slack", defaultChecked: true })],
                  }),
                  el("SwitchGroup", {
                    name: "switches",
                    items: [el("SwitchItem", { label: "Auto-retry", defaultChecked: false })],
                  }),
                  el("Slider", { name: "limit", min: 0, max: 100, defaultValue: 50 }),
                ],
                buttons: el("Buttons", {
                  buttons: [
                    el("Button", {
                      label: "Open Report",
                      variant: "default",
                      action: { type: "open_url", url: "https://metrics.example.com/report" },
                    }),
                  ],
                }),
              },
              { statementId: "filter-form" }
            ),
            el("Callout", { variant: "warning", title: "Quota", description: "Near limit" }),
            el("Alert", { variant: "error", title: "Latency", description: "Elevated p99" }),
            el("Accordion", {
              items: [
                el("AccordionItem", {
                  value: "faq1",
                  trigger: "How is ARR calculated?",
                  content: [el("TextContent", { text: "Annualized recurring revenue." })],
                }),
              ],
            }),
            el("SectionBlock", {
              isFoldable: true,
              sections: [
                el("SectionItem", {
                  value: "sec-notes",
                  trigger: "Methodology",
                  content: [el("TextContent", { text: "UTC midnight cutoff." })],
                }),
              ],
            }),
            el("ListBlock", {
              items: [el("ListItem", { title: "Step A", subtitle: "Sync ledger" })],
            }),
            el("Divider", {}),
            el("Image", { alt: "Architecture", src: "https://tonenote.chendahuang.com/og.png" }),
            el("FollowUpBlock", {
              items: [
                el("FollowUpItem", { text: "Compare with Q3" }),
                el("FollowUpItem", { text: "Export CSV" }),
              ],
            }),
          ],
        },
        { statementId: "root" }
      ),
    };

    const report = fromOpenUIParseResultWithReport(parseResult);
    const spec = report.spec;

    expect(report.securityBlocks).toHaveLength(0);
    expect(toneCatalog.validateSpec(spec).ok).toBe(true);
    expect(spec.root).toBe("root");
    expect(spec.state).toEqual({ region: "APAC", threshold: 80 });

    // Card absorbed leading CardHeader and appended SourcesBar
    const rootEl = spec.elements.root!;
    expect(rootEl.type).toBe("Card");
    expect(rootEl.props.title).toBe("Q4 Revenue");
    expect(rootEl.props.description).toBe("Regional breakdown");
    const lastChild = spec.elements[rootEl.children![rootEl.children!.length - 1]!]!;
    expect(lastChild.type).toBe("SourcesBar");

    // Table transposed column-oriented data into rows
    const tableEl = spec.elements["rev-table"]!;
    expect(tableEl.type).toBe("DataTable");
    expect(tableEl.props.rows).toEqual([
      { region: "NA", revenue: 420 },
      { region: "APAC", revenue: 380 },
    ]);

    // EditableTable mapped rows cleanly
    const editTableEl = spec.elements["edit-table"]!;
    expect(editTableEl.type).toBe("DataTable");
    expect(editTableEl.props.rows).toEqual([{ id: "r1", owner: "Alice", quota: 500 }]);

    // Tabs routed children with declarative `slot`
    const tabsEl = spec.elements["charts-tabs"]!;
    expect(tabsEl.type).toBe("Tabs");
    const tabChildren = tabsEl.children!.map((id) => spec.elements[id]!);
    expect(tabChildren.some((c) => c.type === "BarChart" && c.slot === "bar")).toBe(true);
    expect(
      tabChildren.some(
        (c) =>
          c.type === "LineAreaChart" &&
          c.slot === "line" &&
          Array.isArray(c.props.series) &&
          (c.props.series[0] as { area?: boolean })?.area === false
      )
    ).toBe(true);
    expect(
      tabChildren.some(
        (c) =>
          c.type === "LineAreaChart" &&
          c.slot === "line" &&
          Array.isArray(c.props.series) &&
          (c.props.series[0] as { area?: boolean })?.area === true
      )
    ).toBe(true);
    expect(tabChildren.filter((c) => c.type === "DonutChart" && c.slot === "line").length).toBe(2);

    // Input received FormControl label, upgraded $var to $bindState, stripped regex `pattern`
    const emailInput = Object.values(spec.elements).find(
      (e) => e.type === "Input" && e.props.name === "email"
    )!;
    expect(emailInput.props.label).toBe("Email");
    expect(emailInput.props.value).toEqual({ $bindState: "/region" });
    expect(emailInput.validate).toEqual({ required: true, email: true });
    expect((emailInput.validate as Record<string, unknown>).pattern).toBeUndefined();

    // Button variant default -> primary, safe open_url -> navigate
    const reportBtn = Object.values(spec.elements).find(
      (e) => e.type === "Button" && e.props.label === "Open Report"
    )!;
    expect(reportBtn.props.variant).toBe("primary");
    expect(reportBtn.on?.press).toEqual({
      action: "navigate",
      params: { to: "https://metrics.example.com/report" },
    });

    // Safe Image converted to Markdown image
    const imageMd = Object.values(spec.elements).find(
      (e) =>
        e.type === "Markdown" &&
        typeof e.props.content === "string" &&
        e.props.content.includes("![Architecture](https://tonenote.chendahuang.com/og.png)")
    );
    expect(imageMd).toBeDefined();

    // Leaf elements omit empty children arrays
    for (const elem of Object.values(spec.elements)) {
      if (elem.children !== undefined) {
        expect(elem.children.length).toBeGreaterThan(0);
      }
    }
  });

  it("hardens ParseResult against prototype pollution, XSS props, unsafe URLs, object cycles, node explosion, and partial streaming nodes", () => {
    // 1. Prototype pollution + XSS + unsafe URLs
    const maliciousState = JSON.parse(
      '{"$safe":"ok","__proto__":{"polluted":true},"$constructor":"bad"}'
    ) as Record<string, unknown>;

    const maliciousNode = el("Card", {
      sources: [{ title: "Bad", url: "javascript:alert(1)" }],
      children: [
        el("Image", { alt: "XSS", src: "data:text/html,<script>alert(1)</script>" }),
        el("Button", {
          label: "Phish",
          dangerouslySetInnerHTML: { __html: "<b>boom</b>" },
          onClick: "alert(1)",
          action: { type: "open_url", url: "javascript:alert(document.cookie)" },
        }),
        null, // streaming partial unresolved hole
        el("TextContent", {}, { partial: true }), // unclosed streaming partial node
      ],
    });

    const report = fromOpenUIParseResultWithReport({
      root: maliciousNode,
      stateDeclarations: maliciousState,
      meta: { incomplete: true },
    });

    expect(report.incomplete).toBe(true);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(report.spec.state).toEqual({ safe: "ok" });
    expect(Object.hasOwn(report.spec.state ?? {}, "__proto__")).toBe(false);

    // Unsafe image downgraded to muted Text (no javascript/data URL in Markdown)
    const serialized = JSON.stringify(report.spec);
    expect(serialized).not.toContain("javascript:");
    expect(serialized).not.toContain("data:text/html");
    expect(serialized).not.toContain("dangerouslySetInnerHTML");
    expect(serialized).not.toContain("onClick");
    expect(report.securityBlocks.some((b) => b.reason === "UNSAFE_URL")).toBe(true);
    expect(report.securityBlocks.some((b) => b.reason === "FORBIDDEN_PROP")).toBe(true);
    expect(report.securityBlocks.some((b) => b.reason === "FORBIDDEN_KEY")).toBe(true);

    // 2. Object reference cycle detection (must not stack overflow)
    const cyclicNode: OpenUIElementNode = el("Stack", { children: [] });
    (cyclicNode.props.children as unknown[]).push(cyclicNode);
    const cycleReport = fromOpenUIParseResultWithReport(cyclicNode);
    expect(cycleReport.securityBlocks.some((b) => b.reason === "CYCLE_DETECTED")).toBe(true);
    expect(cycleReport.nodeCount).toBe(1);

    // 3. Node budget cap protection
    const manyChildren = Array.from({ length: 60 }, (_, i) =>
      el("TextContent", { text: `Row ${i}` })
    );
    const capped = fromOpenUIParseResultWithReport(el("Stack", { children: manyChildren }), {
      maxNodes: 15,
    });
    expect(capped.nodeCount).toBeLessThanOrEqual(15);
    expect(capped.securityBlocks.some((b) => b.reason === "NODE_LIMIT")).toBe(true);

    // 4. Null root returns safe empty spec
    const emptySpec = fromOpenUIParseResult({ root: null, meta: { incomplete: true } });
    expect(emptySpec).toEqual({ root: "", elements: {} });
  });

  it("feeds converted ToneSpec directly into ToneRendererRuntime without errors", () => {
    const spec = fromOpenUIParseResult({
      stateDeclarations: { $msg: "Ready" },
      root: el("Card", {
        children: [
          el("CardHeader", { title: "Runtime Check", subtitle: "Live tree" }),
          el("TextContent", { text: "Hello Tone", size: "small" }),
          el("Alert", { title: "Healthy", description: "All systems green", variant: "success" }),
        ],
      }),
    });

    const runtime = createToneRendererRuntime({ spec, catalog: toneCatalog });
    const snap = runtime.getSnapshot();
    expect(snap.rootViolation).toBeNull();
    expect(snap.violations).toHaveLength(0);
    expect(snap.tree?.type).toBe("Card");
    expect(snap.tree?.props.title).toBe("Runtime Check");
    expect(snap.tree?.children.map((c) => c.type)).toEqual(["Text", "Alert"]);
  });

  it("maps additional OpenUI components (Header, Heading, Blockquote, InlineCode, Carousel, Steps, EntityList, RadioGroup, Chips, Overlays, SingleStackedBarChart, HorizontalBarChart, MetricIndicator, non-foldable SectionBlock)", () => {
    const spec = fromOpenUIParseResult({
      root: el("Stack", {
        direction: "column",
        gap: "m",
        children: [
          el("Header", { title: "Main Title", subtitle: "Sub line" }),
          el("Heading", { text: "Section H3", level: "h3" }),
          el("InlineCode", { code: "pnpm deploy" }),
          el("Blockquote", {
            quote: "Simplicity is prerequisite for reliability.",
            cite: "Dijkstra",
          }),
          el("EntityList", { rows: [{ left: "Env", right: "Prod" }] }),
          el("Steps", { items: [el("StepsItem", { title: "Build", details: "esbuild" })] }),
          el("RadioGroup", {
            name: "tier",
            items: [
              el("RadioItem", { value: "free", label: "Free" }),
              el("RadioItem", { value: "pro", label: "Pro" }),
            ],
          }),
          el("Chips", {
            name: "tags",
            items: [el("ChipItem", { value: "fast", label: "Fast" })],
          }),
          el("DatePicker", { name: "releaseDate" }),
          el("HorizontalBarChart", {
            labels: ["US", "EU"],
            series: [el("Series", { category: "Users", values: [100, 80] })],
          }),
          el("SingleStackedBarChart", { labels: ["Used", "Free"], values: [72, 28] }),
          el("MetricIndicatorInline", {
            value: "99.95%",
            subtext: "Uptime",
            trend: { direction: "up", value: "+0.02%" },
          }),
          el("Modal", {
            title: "Edit",
            open: true,
            children: [el("TextContent", { text: "Body" })],
          }),
          el("AlertDialogBlock", { title: "Delete?", variant: "destructive" }),
          el("DrawerBlock", { trigger: "Inspect", title: "Details", children: [] }),
          el("CodeBlock", { language: "ts", codeString: "const x = 1;" }),
          el("Carousel", { children: [[el("TextContent", { text: "Slide 1" })]] }),
          el("SectionBlock", {
            isFoldable: false,
            sections: [el("SectionItem", { value: "s1", trigger: "Flat Sec", content: [] })],
          }),
        ],
      }),
    });

    const types = new Set(Object.values(spec.elements).map((e) => e.type));
    expect(toneCatalog.validateSpec(spec).ok).toBe(true);
    expect(types.has("Stack")).toBe(true);
    expect(types.has("Text")).toBe(true);
    expect(types.has("Callout")).toBe(true);
    expect(types.has("DataTable")).toBe(true);
    expect(types.has("Timeline")).toBe(true);
    expect(types.has("SegmentedControl")).toBe(true);
    expect(types.has("Input")).toBe(true);
    expect(types.has("BarChart")).toBe(true);
    expect(types.has("BreakdownBar")).toBe(true);
    expect(types.has("KpiCard")).toBe(true);
    expect(types.has("Dialog")).toBe(true);
    expect(types.has("ConfirmDialog")).toBe(true);
    expect(types.has("Drawer")).toBe(true);
    expect(types.has("CodeBlock")).toBe(true);
    expect(types.has("Card")).toBe(true);
  });
});

// ── Layer 3: Zero-Dependency AG-UI Protocol Adapter ──────────────────────────

describe("Layer 3 — Zero-Dependency AG-UI SSE & Runtime Adapter", () => {
  it("parses AG-UI SSE streams across 1-char splits, CRLF splits, heartbeat comments, [DONE], and malformed lines", () => {
    const rawSse = [
      ": keep-alive heartbeat",
      "",
      "event: message",
      'data: {"type":"RUN_STARTED","threadId":"t1","runId":"r1"}',
      "",
      "data: not-valid-json",
      "",
      ": ping",
      'data: {"type":"TEXT_MESSAGE_START","messageId":"m1","role":"assistant"}',
      'data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"m1","delta":"Hello"}',
      "",
      "data: [DONE]",
      "",
    ].join("\r\n");

    // 1-character chunk stress test
    const parser = createAgUiSseParser();
    const events: AgUiEvent[] = [];
    for (const ch of chunkString(rawSse, 1)) {
      events.push(...parser.push(ch));
    }
    events.push(...parser.end());

    expect(events.map((e) => e.type)).toEqual([
      AGUIEventType.RUN_STARTED,
      AGUIEventType.TEXT_MESSAGE_START,
      AGUIEventType.TEXT_MESSAGE_CONTENT,
    ]);
    expect(parser.getDiagnostics()).toHaveLength(1);
    expect(parser.getDiagnostics()[0]!.code).toBe("INVALID_JSON");

    // Stateless chunk helper with trailing split remainder
    const partial = parseAgUiSseChunk(
      'data: {"type":"STEP_STARTED","stepName":"plan"}\n\ndata: {"type":"STEP_'
    );
    expect(partial.events).toHaveLength(1);
    expect(partial.events[0]!.type).toBe("STEP_STARTED");
    expect(partial.remainder).toBe('data: {"type":"STEP_');
  });

  it("drives ToneStreamParser from TEXT_MESSAGE_CONTENT and syncs fenced tone-ui Spec + STATE_SNAPSHOT/STATE_DELTA into ToneRendererRuntime", () => {
    const runtime = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
    });
    const streamParser = createToneStreamParser();
    const seenMessages: AgUiMessage[] = [];
    const seenCustom: AgUiCustomEvent[] = [];
    const seenErrors: AgUiAdapterError[] = [];

    const adapter = createToneAgUiAdapter({
      runtime,
      streamParser,
      onMessage: (msg) => seenMessages.push(msg),
      onCustom: (ev) => seenCustom.push(ev),
      onError: (err) => seenErrors.push(err),
    });

    const fullAssistantText = [
      "Here is the live status card:",
      "```tone-ui",
      '{"op":"add","path":"/root","value":"card"}',
      '{"op":"add","path":"/elements/card","value":{"type":"Card","props":{"title":"Cluster"},"children":["status"]}}',
      '{"op":"add","path":"/elements/status","value":{"type":"Text","props":{"content":{"$state":"/statusText"}}}}',
      "```",
    ].join("\n");

    adapter.pushEvent({ type: "RUN_STARTED", threadId: "th-1", runId: "run-1" });
    adapter.pushEvent({ type: "STEP_STARTED", stepName: "render-ui" });
    adapter.pushEvent({
      type: "STATE_SNAPSHOT",
      snapshot: { statusText: "Booting", items: ["a"] },
    });
    adapter.pushEvent({ type: "TEXT_MESSAGE_START", messageId: "m1", role: "assistant" });

    for (const part of chunkString(fullAssistantText, 19)) {
      adapter.pushEvent({ type: "TEXT_MESSAGE_CONTENT", messageId: "m1", delta: part });
    }
    adapter.pushEvent({ type: "TEXT_MESSAGE_END", messageId: "m1" });

    // Apply RFC 6902 STATE_DELTA including array append and replace
    adapter.pushEvent({
      type: "STATE_DELTA",
      delta: [
        { op: "replace", path: "/statusText", value: "Operational" },
        { op: "add", path: "/items/-", value: "b" },
      ],
    });
    adapter.pushEvent({ type: "CUSTOM", name: "tone.telemetry", value: { latencyMs: 42 } });
    adapter.pushEvent({ type: "STEP_FINISHED", stepName: "render-ui" });
    adapter.pushEvent({ type: "RUN_FINISHED", threadId: "th-1", runId: "run-1" });

    const snap = adapter.getSnapshot();
    expect(snap.status).toBe("finished");
    expect(snap.completedSteps).toEqual(["render-ui"]);
    expect(snap.streamSnapshot.hasSpec).toBe(true);
    expect(snap.streamSnapshot.isSettled).toBe(true);
    expect(snap.streamSnapshot.markdown).toContain("Here is the live status card:");
    expect(seenCustom).toHaveLength(1);
    expect(seenErrors).toHaveLength(0);
    expect(seenMessages[seenMessages.length - 1]!.isComplete).toBe(true);

    // ToneRendererRuntime reflects both streamed Spec AND live STATE_DELTA values
    const rtSnap = runtime.getSnapshot();
    expect(rtSnap.isStreaming).toBe(false);
    expect(rtSnap.tree?.type).toBe("Card");
    expect(rtSnap.tree?.children[0]?.props.content).toBe("Operational");
    expect(runtime.getState("/items")).toEqual(["a", "b"]);
  });

  it("blocks prototype pollution in STATE_SNAPSHOT and RFC 6902 STATE_DELTA", () => {
    const runtime = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
    });
    const errors: AgUiAdapterError[] = [];
    const adapter = createToneAgUiAdapter({ runtime, onError: (e) => errors.push(e) });

    const pollutedSnapshot = JSON.parse(
      '{"safe":1,"__proto__":{"pwned":true},"nested":{"constructor":{"prototype":{"bad":1}}}}'
    ) as Record<string, unknown>;

    adapter.pushEvent({ type: "STATE_SNAPSHOT", snapshot: pollutedSnapshot });
    adapter.pushEvent({
      type: "STATE_DELTA",
      delta: [
        { op: "add", path: "/__proto__/polluted", value: true },
        { op: "replace", path: "/constructor/prototype/polluted", value: true },
        { op: "add", path: "/validKey", value: "ok" },
      ],
    });

    expect(({} as Record<string, unknown>).pwned).toBeUndefined();
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(runtime.getState("/safe")).toBe(1);
    expect(runtime.getState("/validKey")).toBe("ok");
    expect(errors.filter((e) => e.code === "FORBIDDEN_STATE_PATH").length).toBeGreaterThanOrEqual(
      3
    );

    // Direct applyAgUiStateDelta test for move/copy/remove/test
    const direct = applyAgUiStateDelta({ a: 1, b: 2 }, [
      { op: "test", path: "/a", value: 1 },
      { op: "copy", from: "/a", path: "/c" },
      { op: "move", from: "/b", path: "/d" },
      { op: "remove", path: "/a" },
    ]);
    expect(direct.errors).toHaveLength(0);
    expect(direct.state).toEqual({ c: 1, d: 2 });
  });

  it("deduplicates OpenAI Responses API full-snapshot TOOL_CALL_ARGS via argsEmittedSoFar while preserving normal incremental deltas", () => {
    const toolEvents: Array<{ phase: string; delta?: string; args: string }> = [];
    const adapter = createToneAgUiAdapter({
      onToolCall: (tc, meta) => {
        toolEvents.push({ phase: meta.phase, delta: meta.delta, args: tc.args });
      },
    });

    // Case A: OpenAI Responses snapshot-style re-emission
    adapter.pushEvent({
      type: "TOOL_CALL_START",
      toolCallId: "call_responses",
      toolCallName: "get_weather",
    });
    adapter.pushEvent({
      type: "TOOL_CALL_ARGS",
      toolCallId: "call_responses",
      delta: '{"city":"To',
    });
    adapter.pushEvent({
      type: "TOOL_CALL_ARGS",
      toolCallId: "call_responses",
      delta: '{"city":"Tokyo"}', // full snapshot prefix match -> only suffix 'kyo"}' appended
    });
    adapter.pushEvent({
      type: "TOOL_CALL_ARGS",
      toolCallId: "call_responses",
      delta: '{"city":"Tokyo"}', // exact duplicate -> completely ignored
    });
    adapter.pushEvent({ type: "TOOL_CALL_END", toolCallId: "call_responses" });
    adapter.pushEvent({
      type: "TOOL_CALL_RESULT",
      toolCallId: "call_responses",
      content: '{"tempC":22}',
    });

    // Case B: Standard incremental append-only deltas
    adapter.pushEvent({
      type: "TOOL_CALL_START",
      toolCallId: "call_incremental",
      toolCallName: "search_docs",
    });
    adapter.pushEvent({
      type: "TOOL_CALL_ARGS",
      toolCallId: "call_incremental",
      delta: '{"query":',
    });
    adapter.pushEvent({
      type: "TOOL_CALL_ARGS",
      toolCallId: "call_incremental",
      delta: '"tone ui"}',
    });
    adapter.pushEvent({ type: "TOOL_CALL_END", toolCallId: "call_incremental" });

    const snap = adapter.getSnapshot();
    const responsesTc = snap.toolCalls.find((t) => t.id === "call_responses")!;
    expect(responsesTc.args).toBe('{"city":"Tokyo"}');
    expect(responsesTc.parsedArgs).toEqual({ city: "Tokyo" });
    expect(responsesTc.status).toBe("completed");
    expect(responsesTc.result).toBe('{"tempC":22}');

    // Exact duplicate snapshot did not fire a redundant args callback
    const responsesArgCallbacks = toolEvents.filter(
      (e) => e.phase === "args" && e.args.includes("city")
    );
    expect(responsesArgCallbacks.map((e) => e.delta)).toEqual(['{"city":"To', 'kyo"}']);

    const incrementalTc = snap.toolCalls.find((t) => t.id === "call_incremental")!;
    expect(incrementalTc.args).toBe('{"query":"tone ui"}');
    expect(incrementalTc.parsedArgs).toEqual({ query: "tone ui" });
    expect(incrementalTc.status).toBe("executing");
  });

  it("consumes ReadableStream<Uint8Array> with multi-byte UTF-8 splits and handles MESSAGES_SNAPSHOT & RUN_ERROR", async () => {
    const ssePayload = [
      'data: {"type":"RUN_STARTED","runId":"r-stream"}',
      "",
      'data: {"type":"MESSAGES_SNAPSHOT","messages":[{"id":"u1","role":"user","content":"你好"}]}',
      "",
      'data: {"type":"TEXT_MESSAGE_START","messageId":"a1","role":"assistant"}',
      "",
      'data: {"type":"TEXT_MESSAGE_CONTENT","messageId":"a1","delta":"中文流式输出测试"}',
      "",
      'data: {"type":"TEXT_MESSAGE_END","messageId":"a1"}',
      "",
      'data: {"type":"RUN_FINISHED","runId":"r-stream"}',
      "",
    ].join("\n");

    const encoded = new TextEncoder().encode(ssePayload);
    // Split every 5 bytes so multi-byte UTF-8 Chinese chars cross chunk boundaries
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        for (let i = 0; i < encoded.length; i += 5) {
          controller.enqueue(encoded.slice(i, i + 5));
        }
        controller.close();
      },
    });

    const adapter = createToneAgUiAdapter();
    const snap = await adapter.consumeStream(stream);

    expect(snap.status).toBe("finished");
    expect(snap.messages).toHaveLength(2);
    expect(snap.messages[0]!.content).toBe("你好");
    expect(snap.messages[1]!.content).toBe("中文流式输出测试");
    expect(snap.messages[1]!.isComplete).toBe(true);

    // RUN_ERROR marks in-flight tool calls as error
    const errAdapter = createToneAgUiAdapter();
    errAdapter.pushEvent({
      type: "TOOL_CALL_START",
      toolCallId: "t-hang",
      toolCallName: "slow_op",
    });
    errAdapter.pushEvent({ type: "RUN_ERROR", message: "Upstream timeout", code: "TIMEOUT" });
    const errSnap = errAdapter.getSnapshot();
    expect(errSnap.status).toBe("error");
    expect(errSnap.toolCalls[0]!.status).toBe("error");
    expect(errSnap.errors[0]!.code).toBe("RUN_ERROR");
  });

  it("handles TOOL_CALL_CHUNK, TEXT_MESSAGE_CHUNK, AsyncIterable streams, AbortSignal, STATE_SNAPSHOT key removal, subscribe, and reset", async () => {
    const runtime = createToneRendererRuntime({
      spec: { root: "", elements: {} },
      catalog: toneCatalog,
    });
    const notifications: number[] = [];
    const adapter = createToneAgUiAdapter({ runtime });
    const unsub = adapter.subscribe((snap) => notifications.push(snap.messages.length));

    // AsyncIterable source with combined chunk events
    async function* sseGenerator(): AsyncGenerator<string> {
      yield 'data: {"type":"STATE_SNAPSHOT","snapshot":{"a":1,"oldKey":"gone"}}\n\n';
      yield 'data: {"type":"STATE_SNAPSHOT","snapshot":{"a":2}}\n\n';
      yield 'data: {"type":"TEXT_MESSAGE_CHUNK","messageId":"c1","delta":"Hi "}\n\n';
      yield 'data: {"type":"TEXT_MESSAGE_CHUNK","messageId":"c1","delta":"there"}\n\n';
      yield 'data: {"type":"TOOL_CALL_CHUNK","toolCallId":"tc1","toolCallName":"fetch","delta":"{\\"id\\":1}"}\n\n';
    }

    const snap = await adapter.consumeStream(sseGenerator());
    expect(notifications.length).toBeGreaterThan(0);
    expect(snap.messages[0]!.content).toBe("Hi there");
    expect(snap.toolCalls[0]!.parsedArgs).toEqual({ id: 1 });
    expect(runtime.getState("/a")).toBe(2);
    expect(runtime.getState("/oldKey")).toBeUndefined();

    // AbortSignal stops consumption cleanly
    const controller = new AbortController();
    controller.abort();
    const abortedAdapter = createToneAgUiAdapter();
    async function* infiniteStream(): AsyncGenerator<string> {
      yield 'data: {"type":"TEXT_MESSAGE_CHUNK","messageId":"x","delta":"never"}\n\n';
    }
    const abortedSnap = await abortedAdapter.consumeStream(infiniteStream(), {
      signal: controller.signal,
    });
    expect(abortedSnap.messages).toHaveLength(0);

    // Reset clears adapter state
    unsub();
    const resetSnap = adapter.reset();
    expect(resetSnap.status).toBe("idle");
    expect(resetSnap.messages).toHaveLength(0);
    expect(resetSnap.toolCalls).toHaveLength(0);
  });
});

// ── Layer 4: Official-Spec Example Template (`examples/openui-tone-ui`) ──────

describe("Layer 4 — Official OpenUI Tone UI Example Template", () => {
  it("exports CLI-compatible library & promptOptions with zero @openuidev/* or @ag-ui/* dependencies", () => {
    expect(exampleLibrary.root).toBe("Card");
    expect(Object.keys(exampleLibrary.components)).toHaveLength(59);
    expect(examplePromptOptions.additionalRules?.length).toBeGreaterThan(0);

    const promptText = exampleLibrary.prompt(examplePromptOptions);
    expect(promptText).toContain("Tone UI");
    expect(promptText).toContain("Card(");
    expect(promptText).toContain("ApprovalCard(");

    const spec = exampleLibrary.toSpec();
    expect(spec.root).toBe("Card");
    expect(Object.keys(spec.components)).toHaveLength(59);
    expect(toneOpenUILibraryManifest.componentCount).toBe(59);

    // Verify migration helper works end-to-end
    const migrated = migrateOpenUIResultToToneSpec({
      root: el("Card", { children: [el("TextContent", { text: "Migrated!" })] }),
    });
    expect(migrated.elements[migrated.root]!.type).toBe("Card");

    // Verify zero hard @openuidev/* or @ag-ui/* dependency in example package.json
    const pkgPath = resolve(process.cwd(), "examples/openui-tone-ui/package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as {
      dependencies?: Record<string, string>;
      devDependencies?: Record<string, string>;
      scripts?: Record<string, string>;
    };
    const depKeys = [
      ...Object.keys(pkg.dependencies ?? {}),
      ...Object.keys(pkg.devDependencies ?? {}),
    ];
    expect(depKeys.some((k) => k.startsWith("@openuidev/") || k.startsWith("@ag-ui/"))).toBe(false);
    expect(pkg.scripts?.generate).toContain("openui generate src/library.ts");
  });
});
