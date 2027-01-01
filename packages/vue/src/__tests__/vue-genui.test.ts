import type { ToneSpec } from "@tone-ui/json-render/core";
// @vitest-environment happy-dom
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import {
  createToneVueCatalog,
  createToneVueRegistry,
  defaultToneVueRegistry,
  TONE_VUE_SFC_MAP,
  ToneSpecRenderer,
  useToneSpecRuntime,
} from "../index.ts";

const flushAsync = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

describe("@tone-ui/vue GenUI runtime, 38 real SFCs registry & ToneSpecRenderer", () => {
  it("registers all 38 real Vue 3 SFCs and supports the full 59-component standard catalog", () => {
    expect(Object.keys(TONE_VUE_SFC_MAP)).toHaveLength(38);

    const standard58 = [
      // layout (6)
      "Card",
      "Stack",
      "Text",
      "Label",
      "Separator",
      "Collapsible",
      // feedback (10)
      "Alert",
      "Callout",
      "Banner",
      "Badge",
      "Progress",
      "Meter",
      "Skeleton",
      "Kbd",
      "Avatar",
      "StatusView",
      // input (9)
      "Form",
      "Button",
      "Input",
      "Textarea",
      "Switch",
      "Checkbox",
      "Slider",
      "ColorPicker",
      "Select",
      "SegmentedControl",
      // navigation (3)
      "Tabs",
      "Accordion",
      "Breadcrumb",
      // data (6)
      "KpiCard",
      "DataTable",
      "VirtualDataGrid",
      "CodeBlock",
      "Markdown",
      "Timeline",
      // charts (11)
      "ChartCard",
      "BarChart",
      "LineAreaChart",
      "DonutChart",
      "Sparkline",
      "BreakdownBar",
      "ComboChart",
      "HeatmapGrid",
      "MatrixHeatmap",
      "FunnelChart",
      "RadialGauge",
      // overlay (4)
      "Dialog",
      "Sheet",
      "Drawer",
      "ConfirmDialog",
      // ai (9)
      "ReasoningPanel",
      "SourcesBar",
      "DiffViewer",
      "ToolTrace",
      "ToolCallCard",
      "AgentPlanCard",
      "TokenMeter",
      "ApprovalCard",
      "ContextTray",
    ];
    expect(standard58).toHaveLength(59);
    for (const name of standard58) {
      expect(defaultToneVueRegistry.has(name), `Missing renderer for ${name}`).toBe(true);
    }

    // Mount a showcase Spec using real Vue SFCs and verify DOM Contract v1
    const wrapper = mount(ToneSpecRenderer, {
      props: {
        spec: {
          root: "card",
          state: { enabled: true, level: 70 },
          elements: {
            card: {
              type: "Card",
              props: { title: "Vue GenUI", variant: "subtle" },
              children: ["badge", "alert", "progress", "meter", "kbd", "sep", "acc", "bc"],
            },
            badge: { type: "Badge", props: { label: "Live", tone: "success" } },
            alert: {
              type: "Alert",
              props: { tone: "info", title: "Note", message: "All systems go" },
            },
            progress: {
              type: "Progress",
              props: { value: { $state: "/level" }, max: 100, tone: "accent" },
            },
            meter: { type: "Meter", props: { value: 45, max: 100, tone: "info" } },
            kbd: { type: "Kbd", props: { keys: "⌘K" } },
            sep: { type: "Separator", props: { orientation: "horizontal" } },
            acc: {
              type: "Accordion",
              props: { items: [{ id: "faq1", title: "FAQ 1", content: "Answer 1" }] },
            },
            bc: {
              type: "Breadcrumb",
              props: { items: [{ label: "Home", href: "/" }, { label: "GenUI" }] },
            },
          },
        } satisfies ToneSpec,
      },
    });

    expect(wrapper.find(".tone-card.tone-card-subtle").exists()).toBe(true);
    expect(wrapper.find('.tone-badge[data-tone="success"]').text()).toContain("Live");
    expect(wrapper.find('.tone-alert-surface[role="status"][data-tone="info"]').text()).toContain(
      "All systems go"
    );
    expect(wrapper.find('[role="progressbar"]').attributes("aria-valuenow")).toBe("70");
    expect(wrapper.find('[role="meter"]').attributes("aria-valuenow")).toBe("45");
    expect(wrapper.find(".tone-kbd").text()).toBe("⌘K");
    expect(wrapper.find(".tone-separator").exists()).toBe(true);
    expect(wrapper.find(".tone-accordion").exists()).toBe(true);
    expect(wrapper.find('.tone-breadcrumb [aria-current="page"]').text()).toBe("GenUI");

    wrapper.unmount();
  });

  it("supports two-way form bindings, Form validation gate, and live ToneField error rendering", async () => {
    const submitHandler = vi.fn();

    const wrapper = mount(ToneSpecRenderer, {
      props: {
        actionHandlers: { submitForm: submitHandler },
        spec: {
          root: "form",
          state: { form: { email: "", agree: false } },
          elements: {
            form: {
              type: "Form",
              props: { id: "profile-form" },
              children: ["email", "agree", "submit"],
              on: {
                submit: {
                  action: "submitForm",
                  params: {
                    formId: "profile-form",
                    payload: { email: { $state: "/form/email" }, agree: { $state: "/form/agree" } },
                  },
                },
              },
            },
            email: {
              type: "Input",
              props: {
                label: "Work Email",
                placeholder: "dev@tonenote.dev",
                value: { $bindState: "/form/email" },
              },
              validate: {
                required: "Email is required",
                email: "Invalid email format",
              },
            },
            agree: {
              type: "Switch",
              props: {
                label: "Subscribe",
                checked: { $bindState: "/form/agree" },
              },
            },
            submit: {
              type: "Button",
              props: { label: "Save", type: "submit", variant: "primary" },
            },
          },
        } satisfies ToneSpec,
      },
    });

    // Submit while empty -> blocked with inline ToneField error
    await wrapper.find("form.tone-form").trigger("submit");
    await flushAsync();
    await nextTick();

    expect(submitHandler).not.toHaveBeenCalled();
    expect(wrapper.find(".tone-field-error").text()).toBe("Email is required");
    expect(wrapper.find("input.tone-input").attributes("aria-invalid")).toBe("true");

    // Fill valid email + toggle switch
    await wrapper.find("input.tone-input").setValue("team@tonenote.dev");
    await wrapper.find('[role="switch"]').trigger("click");
    await nextTick();

    const vm = wrapper.vm as unknown as {
      getState: (pointer?: string) => unknown;
      validateForm: () => { valid: boolean };
    };
    expect(wrapper.find(".tone-field-error").exists()).toBe(false);
    expect(vm.getState("/form/email")).toBe("team@tonenote.dev");
    expect(vm.getState("/form/agree")).toBe(true);
    expect(vm.validateForm().valid).toBe(true);

    // Submit again -> succeeds!
    await wrapper.find("form.tone-form").trigger("submit");
    await flushAsync();
    expect(submitHandler).toHaveBeenCalledTimes(1);
    expect(submitHandler.mock.calls[0]![0]).toEqual({
      formId: "profile-form",
      payload: { email: "team@tonenote.dev", agree: true },
    });

    wrapper.unmount();
  });

  it("routes Tabs children declaratively by `slot` and expands `$repeat` rows with frozen closures", async () => {
    const notifyHandler = vi.fn();

    const wrapper = mount(ToneSpecRenderer, {
      props: {
        actionHandlers: { notify: notifyHandler },
        spec: {
          root: "tabs",
          state: {
            tab: "list",
            rows: [
              { id: "r1", name: "Alpha" },
              { id: "r2", name: "Beta" },
            ],
          },
          elements: {
            tabs: {
              type: "Tabs",
              props: {
                value: { $bindState: "/tab" },
                items: [
                  { value: "list", label: "Items" },
                  { value: "details", label: "Details" },
                ],
              },
              children: ["list-stack", "details-text"],
            },
            "list-stack": {
              type: "Stack",
              slot: "list",
              props: { direction: "vertical", gap: "sm" },
              children: ["row-btn"],
            },
            "row-btn": {
              type: "Button",
              repeat: { statePath: "/rows", key: "id" },
              props: {
                label: { $template: "${$index}: ${$item/name}" },
                variant: "secondary",
              },
              on: {
                press: {
                  action: "notify",
                  params: { title: { $item: "/name" }, message: { $template: "idx=${$index}" } },
                },
              },
            },
            "details-text": {
              type: "Text",
              slot: "details",
              props: { content: "Detailed panel content" },
            },
          },
        } satisfies ToneSpec,
      },
    });

    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels).toHaveLength(2);
    expect(panels[0]!.attributes("data-state")).toBe("active");
    expect(panels[1]!.attributes("data-state")).toBe("inactive");
    expect(panels[1]!.text()).toContain("Detailed panel content");

    const rowButtons = panels[0]!.findAll("button.tone-btn");
    expect(rowButtons).toHaveLength(2);
    expect(rowButtons[0]!.text()).toBe("0: Alpha");
    expect(rowButtons[1]!.text()).toBe("1: Beta");

    await rowButtons[1]!.trigger("click");
    await flushAsync();
    expect(notifyHandler).toHaveBeenCalledWith(
      { title: "Beta", message: "idx=1" },
      expect.anything()
    );

    // Switch tab via keyboard ArrowRight on real ToneTabs!
    const triggers = wrapper.findAll('[role="tab"]');
    await triggers[0]!.trigger("keydown", { key: "ArrowRight" });
    await nextTick();

    const tabsVm = wrapper.vm as unknown as { getState: (pointer?: string) => unknown };
    expect(tabsVm.getState("/tab")).toBe("details");
    expect(wrapper.findAll('[role="tabpanel"]')[1]!.attributes("data-state")).toBe("active");

    wrapper.unmount();
  });

  it("supports incremental streaming via useToneSpecRuntime (pushChunk/finishStream) with zero-flash missing child skipping and observability events", async () => {
    const onValidationError = vi.fn();

    const Host = defineComponent({
      setup() {
        const genui = useToneSpecRuntime({
          isStreaming: true,
          onValidationError,
        });
        return { genui };
      },
      render() {
        return h(ToneSpecRenderer, { runtime: this.genui });
      },
    });

    const wrapper = mount(Host);
    const { genui } = wrapper.vm;

    genui.pushChunk(
      `${JSON.stringify({ op: "replace", path: "/root", value: "root" })}\n` +
        `${JSON.stringify({
          op: "add",
          path: "/elements/root",
          value: { type: "Card", props: { title: "Streamed" }, children: ["pending-child"] },
        })}\n`
    );
    await nextTick();

    // Unarrived child is silently skipped without error alert
    expect(wrapper.find(".tone-card-title").text()).toBe("Streamed");
    expect(wrapper.find("[data-tone-genui-blocked]").exists()).toBe(false);
    expect(onValidationError).not.toHaveBeenCalled();

    // Child arrives & stream finishes
    genui.pushChunk(
      `${JSON.stringify({
        op: "add",
        path: "/elements/pending-child",
        value: { type: "Badge", props: { label: "Ready", tone: "ai" } },
      })}\n`
    );
    genui.finishStream();
    await nextTick();

    expect(wrapper.find(".tone-badge").text()).toContain("Ready");
    expect(genui.events.getStats().settledStreams).toBe(1);

    wrapper.unmount();
  });

  it("guards cycles, enforces fail-closed destructive approval, and isolates node render crashes while preserving the last valid frame via onErrorCaptured", async () => {
    // 1. Cycle protection + fail-closed destructive approval
    const deleteHandler = vi.fn();
    let approveDestructive = false;

    const cycleWrapper = mount(ToneSpecRenderer, {
      props: {
        actionHandlers: { deleteResource: deleteHandler },
        onApprovalRequired: async () => approveDestructive,
        spec: {
          root: "a",
          elements: {
            a: { type: "Stack", props: {}, children: ["b", "del-btn"] },
            b: { type: "Stack", props: {}, children: ["a"] },
            "del-btn": {
              type: "Button",
              props: { label: "Delete", variant: "destructive" },
              on: { press: { action: "deleteResource", params: { resourceId: "x1" } } },
            },
          },
        } satisfies ToneSpec,
      },
    });

    expect(cycleWrapper.find('[data-tone-genui-blocked="CYCLE_DETECTED"]').exists()).toBe(true);

    // Rejected destructive action does not run
    await cycleWrapper.find('button[data-variant="destructive"]').trigger("click");
    await flushAsync();
    expect(deleteHandler).not.toHaveBeenCalled();

    // Approved destructive action executes
    approveDestructive = true;
    await cycleWrapper.find('button[data-variant="destructive"]').trigger("click");
    await flushAsync();
    expect(deleteHandler).toHaveBeenCalledTimes(1);
    cycleWrapper.unmount();

    // 2. Node-level `onErrorCaptured` preserves previous valid frame & keeps siblings alive
    const CrashingWidget = defineComponent({
      props: { crash: Boolean, label: String },
      setup(props) {
        return () => {
          if (props.crash) {
            throw new Error("Simulated transient render crash");
          }
          return h("div", { class: "healthy-widget" }, props.label);
        };
      },
    });

    const customRegistry = createToneVueRegistry({
      FlakyWidget: ({ node }) =>
        h(CrashingWidget, {
          crash: Boolean(node.props.crash),
          label: typeof node.props.label === "string" ? node.props.label : "",
        }),
    });
    const customCatalog = createToneVueCatalog({ extraComponents: ["FlakyWidget"] });
    const capturedErrors: Array<{ elementKey: string; type: string; error: string }> = [];

    const specRef = ref<ToneSpec>({
      root: "stack",
      elements: {
        stack: { type: "Stack", props: {}, children: ["sibling", "flaky"] },
        sibling: { type: "Text", props: { content: "Sibling Stays Alive" } },
        flaky: { type: "FlakyWidget", props: { crash: false, label: "Healthy Frame 1" } },
      },
    });

    const Host = defineComponent({
      setup() {
        return () =>
          h(ToneSpecRenderer, {
            spec: specRef.value,
            catalog: customCatalog,
            registry: customRegistry,
            onNodeError: (payload: { elementKey: string; type: string; error: string }) => {
              capturedErrors.push(payload);
            },
          });
      },
    });

    const errWrapper = mount(Host);
    expect(errWrapper.find(".healthy-widget").text()).toBe("Healthy Frame 1");
    expect(errWrapper.text()).toContain("Sibling Stays Alive");

    // Trigger crash on update -> previous valid frame ("Healthy Frame 1") is preserved!
    specRef.value = {
      root: "stack",
      elements: {
        stack: { type: "Stack", props: {}, children: ["sibling", "flaky"] },
        sibling: { type: "Text", props: { content: "Sibling Stays Alive" } },
        flaky: { type: "FlakyWidget", props: { crash: true, label: "Broken Frame 2" } },
      },
    };
    await nextTick();
    await nextTick();

    expect(errWrapper.text()).toContain("Sibling Stays Alive");
    expect(errWrapper.find('[data-tone-error-fallback="preserved"]').exists()).toBe(true);
    expect(errWrapper.find(".healthy-widget").text()).toBe("Healthy Frame 1");
    expect(capturedErrors).toHaveLength(1);
    expect(capturedErrors[0]?.elementKey).toBe("flaky");

    // First-mount crash with no previous valid frame degrades cleanly to boundary alert
    const firstCrashWrapper = mount(ToneSpecRenderer, {
      props: {
        catalog: customCatalog,
        registry: customRegistry,
        spec: {
          root: "flaky",
          elements: {
            flaky: { type: "FlakyWidget", props: { crash: true, label: "Immediate Crash" } },
          },
        } satisfies ToneSpec,
      },
    });
    await nextTick();
    expect(firstCrashWrapper.find('[data-tone-error-fallback="boundary"]').exists()).toBe(true);
    expect(firstCrashWrapper.find('[data-tone-error-fallback="boundary"]').text()).toContain(
      "Simulated transient render crash"
    );

    errWrapper.unmount();
    firstCrashWrapper.unmount();
  });

  it("renders extended Vue SFC direct mappings and semantic charts/data/AI views cleanly", () => {
    const wrapper = mount(ToneSpecRenderer, {
      props: {
        spec: {
          root: "stack",
          elements: {
            stack: {
              type: "Stack",
              props: { direction: "vertical", gap: "sm" },
              children: [
                "callout",
                "banner",
                "textarea",
                "checkbox",
                "slider",
                "select",
                "segmented",
                "kpi",
                "table",
                "bar",
                "sources",
                "plan",
                "token-meter",
                "approval",
                "pagination",
                "spinner",
                "glass",
                "scroll",
              ],
            },
            callout: {
              type: "Callout",
              props: { tone: "info", title: "Tip", message: "Helpful note" },
            },
            banner: { type: "Banner", props: { tone: "warning", message: "Maintenance window" } },
            textarea: { type: "Textarea", props: { label: "Notes", value: "Draft" } },
            checkbox: { type: "Checkbox", props: { label: "Accept", checked: true } },
            slider: { type: "Slider", props: { label: "Weight", value: 30, min: 0, max: 100 } },
            select: {
              type: "Select",
              props: {
                label: "Region",
                value: "us",
                options: [
                  { value: "us", label: "US" },
                  { value: "eu", label: "EU" },
                ],
              },
            },
            segmented: {
              type: "SegmentedControl",
              props: {
                value: "day",
                options: [
                  { value: "day", label: "Day" },
                  { value: "week", label: "Week" },
                ],
              },
            },
            kpi: { type: "KpiCard", props: { label: "MRR", value: "$42k", delta: "+12%" } },
            table: {
              type: "DataTable",
              props: {
                columns: [{ key: "name", label: "Name" }],
                rows: [{ name: "Tone UI" }],
              },
            },
            bar: {
              type: "BarChart",
              props: {
                title: "Usage",
                data: [
                  { label: "Mon", value: 10 },
                  { label: "Tue", value: 25 },
                ],
              },
            },
            sources: {
              type: "SourcesBar",
              props: {
                sources: [
                  { title: "Docs", url: "https://tonenote.chendahuang.com" },
                  { title: "SafeFallback", url: "/guidelines/tokens" },
                ],
              },
            },
            plan: {
              type: "AgentPlanCard",
              props: {
                title: "Rollout",
                steps: [{ title: "Build", status: "done" }, { title: "Deploy" }],
              },
            },
            "token-meter": {
              type: "TokenMeter",
              props: { used: 1200, limit: 4000, label: "Tokens" },
            },
            approval: {
              type: "ApprovalCard",
              props: { title: "Confirm", description: "Proceed?", risk: "confirm" },
            },
            pagination: { type: "Pagination", props: { page: 2, totalPages: 5 } },
            spinner: { type: "Spinner", props: { size: "sm", label: "Syncing" } },
            glass: { type: "Glass", props: { tier: "floating" } },
            scroll: { type: "ScrollArea", props: {} },
          },
        } satisfies ToneSpec,
      },
    });

    expect(wrapper.find(".tone-callout").exists()).toBe(true);
    expect(wrapper.find(".tone-banner").exists()).toBe(true);
    expect(wrapper.find(".tone-textarea").exists()).toBe(true);
    expect(wrapper.find('[role="checkbox"]').exists()).toBe(true);
    expect(wrapper.find('input[type="range"]').exists()).toBe(true);
    expect(wrapper.find('[role="combobox"]').exists()).toBe(true);
    expect(wrapper.find('[role="radiogroup"]').exists()).toBe(true);
    expect(wrapper.find(".tone-table").text()).toContain("Tone UI");
    expect(wrapper.find('[data-tone-chart="BarChart"] svg').exists()).toBe(true);
    expect(wrapper.find(".tone-pagination").exists()).toBe(true);
    expect(wrapper.find(".tone-spinner").exists()).toBe(true);
    expect(wrapper.find(".tone-glass-floating").exists()).toBe(true);
    expect(wrapper.find(".tone-scroll-area").exists()).toBe(true);
    expect(wrapper.find('[data-slot="approval-card"]').exists()).toBe(true);
    expect(
      wrapper.find('[data-slot="sources-bar"] a[href="https://tonenote.chendahuang.com"]').exists()
    ).toBe(true);

    wrapper.unmount();
  });

  it("resists model-controlled prototype-key slots (toString/__proto__/constructor) in Accordion without crashing", () => {
    const wrapper = mount(ToneSpecRenderer, {
      props: {
        spec: {
          root: "acc",
          elements: {
            acc: {
              type: "Accordion",
              props: {
                items: [{ id: "faq-1", title: "FAQ 1", content: "Safe answer" }],
              },
              children: ["c-tostring", "c-proto", "c-ctor"],
            },
            "c-tostring": {
              type: "Text",
              slot: "toString",
              props: { content: "toString slot" },
            },
            "c-proto": {
              type: "Text",
              slot: "__proto__",
              props: { content: "proto slot" },
            },
            "c-ctor": {
              type: "Text",
              slot: "constructor",
              props: { content: "ctor slot" },
            },
          },
        } satisfies ToneSpec,
      },
    });

    expect(wrapper.text()).toContain("FAQ 1");
    wrapper.unmount();
  });

  it("enforces real validateSpec, renders canonical chart series/stages/gauge & ApprovalCard riskLevel/scope/parameters, and watches reactive actionHandlers", async () => {
    const catalog = createToneVueCatalog();
    expect(
      catalog.validateSpec({
        root: "x",
        elements: { x: { type: "EvilWidget", props: {} } },
      }).ok
    ).toBe(false);
    expect(
      catalog.validateSpec({
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["b"] },
          b: { type: "Stack", props: {}, children: ["a"] },
        },
      }).ok
    ).toBe(false);
    expect(
      catalog.validateSpec({
        root: "b",
        elements: { b: { type: "Button", props: { label: "x", onclick: "alert(1)" } } },
      }).ok
    ).toBe(false);

    const handlerV1 = vi.fn();
    const handlerV2 = vi.fn();
    const wrapper = mount(ToneSpecRenderer, {
      props: {
        actionHandlers: { notify: handlerV1 },
        spec: {
          root: "root",
          elements: {
            root: {
              type: "Stack",
              props: {},
              children: ["bar", "funnel", "gauge", "approval", "btn"],
            },
            bar: {
              type: "BarChart",
              props: {
                labels: ["Q1", "Q2", "Q3"],
                series: [{ id: "rev", label: "Revenue", data: [10, 25, 40] }],
              },
            },
            funnel: {
              type: "FunnelChart",
              props: {
                stages: [
                  { id: "s1", label: "Visits", value: 100 },
                  { id: "s2", label: "Signups", value: 35 },
                ],
              },
            },
            gauge: {
              type: "RadialGauge",
              props: { value: 75, min: 0, max: 100, label: "CPU" },
            },
            approval: {
              type: "ApprovalCard",
              props: {
                title: "Deploy prod",
                riskLevel: "critical",
                scope: ["cluster/us-east-1"],
                parameters: [{ key: "tag", value: "v1.2.0" }],
              },
            },
            btn: {
              type: "Button",
              props: { label: "Notify" },
              on: { press: { action: "notify", params: { title: "ping" } } },
            },
          },
        } satisfies ToneSpec,
      },
    });

    // Canonical BarChart/FunnelChart/RadialGauge render real SVG rects (never empty SVGs)
    expect(wrapper.findAll('[data-tone-chart="BarChart"] svg rect')).toHaveLength(3);
    expect(wrapper.findAll('[data-tone-chart="FunnelChart"] svg rect')).toHaveLength(2);
    expect(wrapper.findAll('[data-tone-chart="RadialGauge"] svg rect')).toHaveLength(2);

    // ApprovalCard reflects canonical riskLevel, scope, and parameters
    const approvalCard = wrapper.find('[data-slot="approval-card"]');
    expect(approvalCard.attributes("data-risk-level")).toBe("critical");
    expect(approvalCard.text()).toContain("cluster/us-east-1");
    expect(approvalCard.text()).toContain("v1.2.0");

    // Reactive actionHandlers prop update propagates to owned runtime
    await wrapper.find('[data-spec-key="btn"]').trigger("click");
    expect(handlerV1).toHaveBeenCalledTimes(1);

    await wrapper.setProps({ actionHandlers: { notify: handlerV2 } });
    await wrapper.find('[data-spec-key="btn"]').trigger("click");
    expect(handlerV2).toHaveBeenCalledTimes(1);

    wrapper.unmount();
  });

  it("forwards Skeleton variant, rounded, and lines props through the Vue GenUI registry", () => {
    const wrapper = mount(ToneSpecRenderer, {
      props: {
        spec: {
          root: "stack",
          elements: {
            stack: {
              type: "Stack",
              props: {},
              children: ["sk-text", "sk-pill", "sk-full"],
            },
            "sk-text": {
              type: "Skeleton",
              props: { variant: "text", lines: 4 },
            },
            "sk-pill": {
              type: "Skeleton",
              props: { variant: "pill", width: "6rem", height: "1.5rem" },
            },
            "sk-full": {
              type: "Skeleton",
              props: { rounded: "full" },
            },
          },
        } satisfies ToneSpec,
      },
    });

    const skText = wrapper.find('[data-spec-key="sk-text"]');
    expect(skText.attributes("data-slot")).toBe("skeleton");
    expect(skText.attributes("data-variant")).toBe("text");
    const bars = skText.findAll(".tone-skeleton");
    expect(bars).toHaveLength(4);
    expect(bars[3]!.attributes("style")).toContain("--tone-skel-delay: 270ms");
    expect(bars[3]!.attributes("style")).toContain("width: 75%");

    const skPill = wrapper.find('[data-spec-key="sk-pill"]');
    expect(skPill.attributes("data-variant")).toBe("pill");
    expect(skPill.attributes("style")).toContain("width: 6rem");

    const skFull = wrapper.find('[data-spec-key="sk-full"]');
    expect(skFull.attributes("data-variant")).toBe("pill");

    wrapper.unmount();
  });
});
