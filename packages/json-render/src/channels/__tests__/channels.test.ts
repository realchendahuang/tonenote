import { describe, expect, it, vi } from "vitest";
import {
  TONE_SAND_CANVAS_SCHEMA,
  TONE_STATUS_SCHEMA,
} from "../../../../tokens/src/schema/palettes.ts";
import type { ToneSpec } from "../../core/index.ts";
import {
  compileToDingTalkCard,
  compileToDiscordV2,
  compileToEmailHtml,
  compileToFeishuCard,
  compileToSlackBlockKit,
  compileToTeamsAdaptiveCard,
  compileToTelegramMessage,
  compileToWeComCard,
  createDiscordStreamDebouncer,
  createMemoryChannelStore,
  createSlackStreamDebouncer,
  createTelegramCallbackRegistry,
  createToneChannelEngine,
  decodeTelegramCallbackData,
  dingtalkChannelCompiler,
  DISCORD_IS_COMPONENTS_V2,
  discordChannelCompiler,
  DiscordComponentType,
  emailChannelCompiler,
  encodeTelegramCallbackData,
  escapeHtml,
  escapeMarkdown,
  feishuChannelCompiler,
  getToneChannelCompiler,
  sanitizeChannelUrl,
  slackChannelCompiler,
  teamsChannelCompiler,
  TELEGRAM_MAX_CALLBACK_DATA_BYTES,
  telegramChannelCompiler,
  TONE_CHANNEL_COMPILERS,
  TONE_CHANNEL_COMPONENTS,
  utf8ByteLength,
  validateDingTalkCard,
  validateDiscordV2Payload,
  validateEmailHtml,
  validateFeishuCard,
  validateSlackPayload,
  validateTeamsAdaptiveCard,
  validateTelegramPayload,
  validateWeComCard,
  WECOM_MAX_BUTTONS,
  WECOM_MAX_HORIZONTAL_CONTENT,
  WECOM_MAX_JUMP_LINKS,
  WECOM_MAX_SELECT_LIST,
  wecomChannelCompiler,
  type ToneChannelId,
} from "../index.ts";

// ── Shared Rich Fixture Spec (Dashboard + Charts + Table + Form + Repeat + $fn) ─

const COMPLEX_OPS_SPEC: ToneSpec = {
  root: "root-card",
  state: {
    env: "production",
    notifyOnCall: true,
    email: "ops@tonenote.dev",
    note: "Canary rollout looks healthy.",
    showWarning: true,
    items: [
      { id: "r1", region: "us-east", latency: 42 },
      { id: "r2", region: "eu-west", latency: 68 },
    ],
  },
  elements: {
    "root-card": {
      type: "Card",
      props: {
        title: { $template: "Release Control · ${/env}" },
        description: "Multi-region canary dashboard & rollout form",
      },
      children: [
        "kpi-row",
        "alert-banner",
        "latency-chart",
        "region-table",
        "repeat-list",
        "details-collapse",
        "rollout-form",
        "code-diff",
        "event-timeline",
        "sources-bar",
        "action-row",
      ],
    },
    "kpi-row": {
      type: "Stack",
      props: { direction: "horizontal", gap: "md" },
      children: ["kpi-rev", "kpi-err"],
    },
    "kpi-rev": {
      type: "KpiCard",
      props: {
        label: "Avg Latency",
        value: { $fn: "avg", args: [{ $state: "/items" }, "latency"] },
        suffix: "ms",
        delta: "-8.4%",
        deltaTone: "success",
      },
    },
    "kpi-err": {
      type: "KpiCard",
      props: {
        label: "Regions",
        value: { $fn: "count", args: [{ $state: "/items" }] },
        delta: "Healthy",
        deltaTone: "success",
      },
    },
    "alert-banner": {
      type: "Callout",
      visible: { $state: "/showWarning", eq: true },
      props: {
        tone: { $cond: { $state: "/notifyOnCall" }, $then: "warning", $else: "info" },
        title: "Canary Window Active",
        message: "Review metrics before promoting to 100% traffic.",
        cite: "SRE Runbook #42",
      },
    },
    "latency-chart": {
      type: "BarChart",
      props: {
        title: "P95 Latency by Service",
        labels: ["API", "Auth", "Search", "Billing"],
        series: [{ name: "P95 (ms)", data: [42, 28, 95, 51] }],
      },
    },
    "region-table": {
      type: "DataTable",
      props: {
        columns: [
          { key: "service", label: "Service" },
          { key: "status", label: "Status" },
          { key: "p95", label: "P95" },
        ],
        rows: [
          { service: "gateway", status: "OK", p95: "42ms" },
          { service: "worker", status: "Degraded", p95: "118ms" },
        ],
      },
    },
    "repeat-list": {
      type: "Text",
      repeat: { statePath: "/items", key: "id" },
      props: {
        content: { $template: "Region #${$index}: ${$item/region} (${$item/latency}ms)" },
        variant: "caption",
      },
    },
    "details-collapse": {
      type: "Collapsible",
      props: { trigger: "Deployment Diagnostics", defaultOpen: false },
      children: ["diag-code"],
    },
    "diag-code": {
      type: "CodeBlock",
      props: {
        title: "rollout.sh",
        language: "bash",
        code: "kubectl rollout status deploy/web --namespace=prod",
      },
    },
    "rollout-form": {
      type: "Form",
      props: { id: "canary-form", submitLabel: "Promote Release" },
      on: {
        submit: {
          action: "submitForm",
          params: {
            formId: "canary-form",
            payload: { email: { $state: "/email" }, env: { $state: "/env" } },
          },
        },
      },
      children: ["email-input", "env-select", "notify-switch", "note-textarea", "submit-btn"],
    },
    "email-input": {
      type: "Input",
      props: {
        label: "Approver Email",
        type: "email",
        placeholder: "ops@company.com",
        value: { $bindState: "/email" },
      },
      validate: { required: "Approver email is required.", email: "Must be a valid email." },
    },
    "env-select": {
      type: "Select",
      props: {
        label: "Environment",
        value: { $bindState: "/env" },
        options: [
          { value: "staging", label: "Staging" },
          { value: "production", label: "Production" },
        ],
      },
    },
    "notify-switch": {
      type: "Switch",
      props: {
        label: "Notify On-Call",
        checked: { $bindState: "/notifyOnCall" },
      },
    },
    "note-textarea": {
      type: "Textarea",
      props: {
        label: "Release Note",
        value: { $bindState: "/note" },
      },
    },
    "submit-btn": {
      type: "Button",
      props: { label: "Promote Release", variant: "primary", type: "submit" },
      on: {
        press: {
          action: "submitForm",
          params: { formId: "canary-form" },
        },
      },
    },
    "code-diff": {
      type: "DiffViewer",
      props: {
        filename: "config.toml",
        oldCode: "replicas = 2",
        newCode: "replicas = 6",
      },
    },
    "event-timeline": {
      type: "Timeline",
      props: {
        items: [
          { id: "t1", title: "Build Passed", time: "10:02", tone: "success" },
          { id: "t2", title: "Canary 25%", time: "10:15", detail: "Zero 5xx", tone: "info" },
        ],
      },
    },
    "sources-bar": {
      type: "SourcesBar",
      props: {
        sources: [
          { title: "Runbook", url: "https://tonenote.chendahuang.com/docs" },
          { title: "Bad Link", url: "javascript:alert(1)" },
        ],
      },
    },
    "action-row": {
      type: "Stack",
      props: { direction: "horizontal" },
      children: ["toggle-btn", "delete-btn"],
    },
    "toggle-btn": {
      type: "Button",
      props: { label: "Toggle Warning", variant: "secondary" },
      on: {
        press: { action: "toggleState", params: { statePath: "/showWarning" } },
      },
    },
    "delete-btn": {
      type: "Button",
      props: { label: "Destroy Cluster", variant: "destructive" },
      on: {
        press: {
          action: "deleteResource",
          params: { resourceType: "cluster", resourceId: "prod-us-east-1" },
        },
      },
    },
  },
};

// ── 1. Security Helpers & 8-Channel Matrix Verification ──────────────────────

describe("Channel core security helpers & 58-component roster", () => {
  it("exposes all 58 canonical Tone UI components and all 8 channel compilers", () => {
    expect(TONE_CHANNEL_COMPONENTS.size).toBe(59);
    const ids: ToneChannelId[] = [
      "feishu",
      "dingtalk",
      "wecom",
      "slack",
      "discord",
      "teams",
      "telegram",
      "email",
    ];
    expect(Object.keys(TONE_CHANNEL_COMPILERS).sort()).toEqual([...ids].sort());
    for (const id of ids) {
      expect(getToneChannelCompiler(id).id).toBe(id);
    }
  });

  it("blocks dangerous URL schemes including control-char smuggling and escapes HTML/Markdown", () => {
    const blocked: string[] = [];
    expect(sanitizeChannelUrl("https://tonenote.chendahuang.com/r", (u) => blocked.push(u))).toBe(
      "https://tonenote.chendahuang.com/r"
    );
    expect(sanitizeChannelUrl("mailto:ops@example.com", (u) => blocked.push(u))).toBe(
      "mailto:ops@example.com"
    );
    expect(sanitizeChannelUrl("javascript:alert(1)", (u) => blocked.push(u))).toBeUndefined();
    expect(sanitizeChannelUrl("java\tscript:alert(1)", (u) => blocked.push(u))).toBeUndefined();
    expect(
      sanitizeChannelUrl("data:text/html,<script>x</script>", (u) => blocked.push(u))
    ).toBeUndefined();
    expect(sanitizeChannelUrl("vbscript:msgbox(1)", (u) => blocked.push(u))).toBeUndefined();
    expect(blocked).toHaveLength(4);

    expect(escapeHtml(`<script>alert("x"&'y')</script>`)).toBe(
      "&lt;script&gt;alert(&quot;x&quot;&amp;&#39;y&#39;)&lt;/script&gt;"
    );
    expect(escapeMarkdown("*bold* [link](url)")).toContain("\\*bold\\*");
  });
});

// ── 2. Channel-by-Channel High-Fidelity Native Compilation & Validation ──────

describe("Feishu Interactive Card JSON 2.0 compiler", () => {
  it("compiles complex dashboard + form + VChart + table + collapsible into valid Card 2.0", () => {
    const res = compileToFeishuCard(COMPLEX_OPS_SPEC);
    expect(res.channel).toBe("feishu");
    expect(res.payload.schema).toBe("2.0");
    expect(res.payload.header.title.content).toBe("Release Control · production");

    const validation = validateFeishuCard(res.payload);
    expect(validation.valid).toBe(true);
    expect(validation.issues).toHaveLength(0);

    const tags = res.payload.body.elements.map((e) => e.tag);
    expect(tags).toContain("column_set");
    expect(tags).toContain("chart");
    expect(tags).toContain("table");
    expect(tags).toContain("collapsible_panel");
    expect(tags).toContain("form");

    // Verify native VChart mapping
    const chartEl = res.payload.body.elements.find((e) => e.tag === "chart");
    expect(chartEl?.tag).toBe("chart");
    if (chartEl?.tag === "chart") {
      expect(chartEl.chart_spec.type).toBe("bar");
    }

    // Verify dynamic $fn, $repeat, $state, bindings, actions, charts, and unsafe URL warning
    expect(res.charts).toHaveLength(1);
    expect(Object.keys(res.actions).length).toBeGreaterThanOrEqual(4);
    expect(Object.keys(res.bindings).length).toBeGreaterThanOrEqual(4);
    expect(res.warnings.some((w) => w.code === "UNSAFE_URL_BLOCKED")).toBe(true);
    const jsonStr = JSON.stringify(res.payload);
    expect(jsonStr).toContain("55ms"); // avg(42, 68)
    expect(jsonStr).toContain("Region #0: us-east (42ms)");
    expect(jsonStr).toContain("Region #1: eu-west (68ms)");
    expect(jsonStr).not.toContain("javascript:alert(1)");
  });

  it("maps DonutChart, FunnelChart, RadialGauge, and LineAreaChart to native VChart types", () => {
    const chartSpec: ToneSpec = {
      root: "root",
      elements: {
        root: { type: "Stack", props: {}, children: ["c1", "c2", "c3", "c4"] },
        c1: {
          type: "DonutChart",
          props: {
            title: "Traffic",
            segments: [
              { label: "Web", value: 70 },
              { label: "iOS", value: 30 },
            ],
          },
        },
        c2: {
          type: "FunnelChart",
          props: {
            title: "Signup",
            stages: [
              { label: "Visit", value: 1000 },
              { label: "Paid", value: 120 },
            ],
          },
        },
        c3: {
          type: "RadialGauge",
          props: { title: "CPU", value: 72, min: 0, max: 100 },
        },
        c4: {
          type: "LineAreaChart",
          props: {
            title: "QPS",
            labels: ["T1", "T2"],
            series: [{ name: "API", data: [120, 180] }],
          },
        },
      },
    };
    const res = compileToFeishuCard(chartSpec);
    const vchartTypes = res.payload.body.elements
      .filter((e) => e.tag === "chart")
      .map((e) => (e.tag === "chart" ? e.chart_spec.type : ""));
    expect(vchartTypes).toEqual(["pie", "funnel", "gauge", "area"]);
    expect(validateFeishuCard(res.payload).valid).toBe(true);
  });
});

describe("DingTalk Interactive Card compiler", () => {
  it("compiles sections, tables, forms, and action buttons into valid DingTalk card", () => {
    const res = compileToDingTalkCard(COMPLEX_OPS_SPEC);
    expect(res.channel).toBe("dingtalk");
    expect(validateDingTalkCard(res.payload).valid).toBe(true);
    expect(res.payload.header.title.text).toBe("Release Control · production");

    const types = res.payload.contents.map((c) => c.type);
    expect(types).toContain("section");
    expect(types).toContain("table");
    expect(types).toContain("form");
    expect(types).toContain("action");

    const formEl = res.payload.contents.find((c) => c.type === "form");
    if (formEl?.type === "form") {
      expect(formEl.elements.some((f) => f.type === "textInput")).toBe(true);
      expect(formEl.elements.some((f) => f.type === "select")).toBe(true);
      expect(formEl.elements.some((f) => f.type === "checkbox")).toBe(true);
    }
  });
});

describe("WeCom Template Card compiler & strict field-limit protection", () => {
  it("compiles text_notice, button_interaction, vote_interaction, and multiple_interaction validly", () => {
    const noticeSpec: ToneSpec = {
      root: "root",
      elements: {
        root: { type: "Card", props: { title: "Daily Digest" }, children: ["kpi", "call"] },
        kpi: { type: "KpiCard", props: { label: "ARR", value: "$1.2M", delta: "+14%" } },
        call: { type: "Callout", props: { title: "Highlight", message: "All SLAs green." } },
      },
    };
    const notice = compileToWeComCard(noticeSpec);
    expect(notice.payload.msgtype).toBe("template_card");
    expect(notice.payload.template_card.card_type).toBe("text_notice");
    expect(notice.payload.template_card.emphasis_content?.title).toBe("$1.2M");
    expect(notice.payload.template_card.quote_area?.title).toBe("Highlight");
    expect(validateWeComCard(notice.payload).valid).toBe(true);

    const voteSpec: ToneSpec = {
      root: "root",
      elements: {
        root: { type: "Card", props: { title: "Checklist" }, children: ["c1", "c2"] },
        c1: { type: "Checkbox", props: { label: "Tests Passed", checked: true } },
        c2: { type: "Checkbox", props: { label: "Security Reviewed", checked: false } },
      },
    };
    const vote = compileToWeComCard(voteSpec);
    expect(vote.payload.template_card.card_type).toBe("vote_interaction");
    expect(vote.payload.template_card.checkbox?.option_list).toHaveLength(2);
    expect(validateWeComCard(vote.payload).valid).toBe(true);

    const multi = compileToWeComCard(COMPLEX_OPS_SPEC);
    expect(multi.payload.template_card.card_type).toBe("multiple_interaction");
    expect(validateWeComCard(multi.payload).valid).toBe(true);
  });

  it("enforces horizontal_content_list <= 6, button_list <= 6, jump_list <= 3, select_list <= 3 with warnings", () => {
    const overflowSpec: ToneSpec = {
      root: "root",
      elements: {
        root: {
          type: "Card",
          props: { title: "Overflow Guard" },
          children: [
            "k1",
            "k2",
            "k3",
            "k4",
            "k5",
            "k6",
            "k7",
            "k8",
            "k9",
            "b1",
            "b2",
            "b3",
            "b4",
            "b5",
            "b6",
            "b7",
            "b8",
          ],
        },
        ...Object.fromEntries(
          Array.from({ length: 9 }, (_, i) => [
            `k${i + 1}`,
            { type: "KpiCard", props: { label: `Metric ${i + 1}`, value: `${i + 1}` } },
          ])
        ),
        ...Object.fromEntries(
          Array.from({ length: 8 }, (_, i) => [
            `b${i + 1}`,
            {
              type: "Button",
              props: { label: `Btn ${i + 1}` },
              on: { press: { action: "notify", params: { title: `B${i + 1}` } } },
            },
          ])
        ),
      },
    };

    const res = compileToWeComCard(overflowSpec, { cardType: "button_interaction" });
    expect(res.payload.template_card.horizontal_content_list?.length).toBeLessThanOrEqual(
      WECOM_MAX_HORIZONTAL_CONTENT
    );
    expect(res.payload.template_card.button_list?.length).toBeLessThanOrEqual(WECOM_MAX_BUTTONS);
    expect(
      res.warnings.filter((w) => w.code === "FIELD_LIMIT_EXCEEDED").length
    ).toBeGreaterThanOrEqual(2);
    expect(validateWeComCard(res.payload).valid).toBe(true);

    // Direct malformed payload exceeding WeCom hard caps must fail validation
    const malformed = validateWeComCard({
      msgtype: "template_card",
      template_card: {
        card_type: "button_interaction",
        main_title: { title: "Bad" },
        horizontal_content_list: Array.from(
          { length: WECOM_MAX_HORIZONTAL_CONTENT + 1 },
          (_, i) => ({
            keyname: `k${i}`,
            value: `v${i}`,
          })
        ),
        button_list: Array.from({ length: WECOM_MAX_BUTTONS + 1 }, (_, i) => ({
          text: `b${i}`,
          style: 1 as const,
          key: `k${i}`,
        })),
        jump_list: Array.from({ length: WECOM_MAX_JUMP_LINKS + 1 }, (_, i) => ({
          type: 1 as const,
          title: `j${i}`,
          url: "https://example.com",
        })),
        select_list: Array.from({ length: WECOM_MAX_SELECT_LIST + 1 }, (_, i) => ({
          question_key: `q${i}`,
          title: `Q${i}`,
          option_list: [{ id: "a", text: "A" }],
        })),
      },
    });
    expect(malformed.valid).toBe(false);
    expect(malformed.issues.length).toBeGreaterThanOrEqual(4);
  });
});

describe("Slack Block Kit compiler, Modal extractor & 500ms stream debouncer", () => {
  it("compiles blocks + native table + extracted Modal View and passes validation", () => {
    const res = compileToSlackBlockKit(COMPLEX_OPS_SPEC);
    expect(validateSlackPayload(res.payload).valid).toBe(true);

    const blockTypes = res.payload.blocks.map((b) => b.type);
    expect(blockTypes).toContain("header");
    expect(blockTypes).toContain("section");
    expect(blockTypes).toContain("table");
    expect(blockTypes).toContain("input");
    expect(blockTypes).toContain("actions");
    expect(blockTypes).toContain("context");

    // Modal View auto-extraction
    expect(res.payload.modal).toBeDefined();
    expect(res.payload.modal?.type).toBe("modal");
    expect(res.payload.modal?.blocks.length).toBeGreaterThanOrEqual(3);
  });

  it("debounces rapid streaming updates at default 500ms to prevent Tier 3 rate limits", async () => {
    vi.useFakeTimers();
    const flushed: string[] = [];
    const debouncer = createSlackStreamDebouncer<string>({
      onFlush: (val) => {
        flushed.push(val);
      },
    });

    debouncer.push("frame-1");
    vi.advanceTimersByTime(200);
    debouncer.push("frame-2");
    vi.advanceTimersByTime(200);
    debouncer.push("frame-3");
    expect(flushed).toHaveLength(0);

    vi.advanceTimersByTime(500);
    expect(flushed).toEqual(["frame-3"]);
    expect(debouncer.flushCount).toBe(1);
    vi.useRealTimers();
  });
});

describe("Discord Components V2 compiler & 1200ms stream debouncer", () => {
  it("emits flags=32768 (IS_COMPONENTS_V2) with container, text_display, separator, section, button, string_select", () => {
    const res = compileToDiscordV2(COMPLEX_OPS_SPEC);
    expect(res.payload.flags).toBe(DISCORD_IS_COMPONENTS_V2);
    expect(res.payload.flags).toBe(32768);
    expect(validateDiscordV2Payload(res.payload).valid).toBe(true);

    const rootContainer = res.payload.components[0];
    expect(rootContainer?.type).toBe(DiscordComponentType.CONTAINER);
    if (rootContainer?.type === DiscordComponentType.CONTAINER) {
      const childTypes = rootContainer.components.map((c) => c.type);
      expect(childTypes).toContain(DiscordComponentType.TEXT_DISPLAY);
      expect(childTypes).toContain(DiscordComponentType.SEPARATOR);
      expect(childTypes).toContain(DiscordComponentType.SECTION);
      expect(childTypes).toContain(DiscordComponentType.ACTION_ROW);
    }

    // Reject missing V2 flag
    const bad = validateDiscordV2Payload({
      flags: 0 as unknown as typeof DISCORD_IS_COMPONENTS_V2,
      components: [],
    });
    expect(bad.valid).toBe(false);
  });

  it("debounces streaming updates at default 1200ms", () => {
    vi.useFakeTimers();
    const flushed: number[] = [];
    const debouncer = createDiscordStreamDebouncer<number>({
      onFlush: (val) => {
        flushed.push(val);
      },
    });

    debouncer.push(1);
    vi.advanceTimersByTime(900);
    debouncer.push(2);
    expect(flushed).toHaveLength(0);

    vi.advanceTimersByTime(1200);
    expect(flushed).toEqual([2]);
    vi.useRealTimers();
  });
});

describe("Microsoft Teams Adaptive Cards 1.5 compiler", () => {
  it("compiles version 1.5 AdaptiveCard with ColumnSet, Table, Input.*, Action.Submit, and ShowCard", () => {
    const res = compileToTeamsAdaptiveCard(COMPLEX_OPS_SPEC);
    expect(res.payload.type).toBe("AdaptiveCard");
    expect(res.payload.version).toBe("1.5");
    expect(validateTeamsAdaptiveCard(res.payload).valid).toBe(true);

    const bodyTypes = res.payload.body.map((el) => el.type);
    expect(bodyTypes).toContain("TextBlock");
    expect(bodyTypes).toContain("ColumnSet");
    expect(bodyTypes).toContain("Table");
    expect(bodyTypes).toContain("Input.Text");
    expect(bodyTypes).toContain("Input.ChoiceSet");
    expect(bodyTypes).toContain("Input.Toggle");
    expect(bodyTypes).toContain("ActionSet");
    expect(bodyTypes).toContain("FactSet");
  });
});

describe("Telegram Bot Rich Message + 64-byte callback_data codec", () => {
  it("enforces hard 64-byte UTF-8 cap with stateless compact encoding and deterministic hash fallback", () => {
    const registry = createTelegramCallbackRegistry();

    // Case 1: short payload -> stateless compact encoding (<= 64 bytes)
    const shortEnc = encodeTelegramCallbackData({ actionId: "act_ok", value: "yes" }, registry);
    expect(shortEnc.hashed).toBe(false);
    expect(shortEnc.bytes).toBeLessThanOrEqual(TELEGRAM_MAX_CALLBACK_DATA_BYTES);
    expect(decodeTelegramCallbackData(shortEnc.data)).toEqual({
      actionId: "act_ok",
      value: "yes",
    });

    // Case 2: multi-byte CJK + long actionId exceeding 64 UTF-8 bytes -> hashed to 20 bytes
    const longPayload = {
      actionId: "act_very_long_production_cluster_deployment_approval_button_press",
      value: "确认发布到亚太与欧美多区域生产集群_v2026_12_15",
    };
    expect(utf8ByteLength(`t1:${longPayload.actionId}|${longPayload.value}`)).toBeGreaterThan(
      TELEGRAM_MAX_CALLBACK_DATA_BYTES
    );
    const hashedEnc = encodeTelegramCallbackData(longPayload, registry);
    expect(hashedEnc.hashed).toBe(true);
    expect(hashedEnc.bytes).toBeLessThanOrEqual(TELEGRAM_MAX_CALLBACK_DATA_BYTES);
    expect(hashedEnc.data.startsWith("t1h:")).toBe(true);
    expect(decodeTelegramCallbackData(hashedEnc.data, registry)).toEqual(longPayload);

    // Case 3: exact 64-byte boundary stays unhashed; 65-byte hashes
    const exact64 = encodeTelegramCallbackData({ actionId: "a".repeat(61) }, registry); // "t1:" (3) + 61 = 64
    expect(exact64.bytes).toBe(64);
    expect(exact64.hashed).toBe(false);

    const over65 = encodeTelegramCallbackData({ actionId: "a".repeat(62) }, registry); // 3 + 62 = 65 -> hash!
    expect(over65.hashed).toBe(true);
    expect(over65.bytes).toBeLessThanOrEqual(64);
  });

  it("compiles complex spec with HTML escaping and validates every button <= 64 bytes", () => {
    const res = compileToTelegramMessage(COMPLEX_OPS_SPEC);
    expect(res.payload.parse_mode).toBe("HTML");
    expect(validateTelegramPayload(res.payload).valid).toBe(true);
    expect(res.payload.text).not.toContain("javascript:alert(1)");
    expect(res.payload.reply_markup?.inline_keyboard.length).toBeGreaterThan(0);

    // Reject oversized callback_data in validator
    const bad = validateTelegramPayload({
      parse_mode: "HTML",
      text: "Hello",
      disable_web_page_preview: true,
      reply_markup: {
        inline_keyboard: [[{ text: "Too big", callback_data: "x".repeat(65) }]],
      },
      callbackRegistry: {},
    });
    expect(bad.valid).toBe(false);
    expect(bad.issues.some((i) => i.code === "CALLBACK_DATA_TOO_LARGE")).toBe(true);
  });
});

describe("Email Inline-CSS HTML compiler (Pure Architectural Neutral palettes + XSS/URL defenses)", () => {
  it("renders light and dark themes using single-source neutral palettes & rich components", () => {
    const light = compileToEmailHtml(COMPLEX_OPS_SPEC, {
      theme: "light",
      actionBaseUrl: "https://app.tonenote.dev/actions",
    });
    expect(light.payload.theme).toBe("light");
    expect(light.payload.html).toContain(TONE_SAND_CANVAS_SCHEMA.light.bg);
    expect(light.payload.html).toContain(TONE_SAND_CANVAS_SCHEMA.light.surface);
    expect(light.payload.html).toContain(TONE_STATUS_SCHEMA.light.danger.solid);
    expect(light.payload.html).toContain(TONE_STATUS_SCHEMA.light.danger.onSolid);
    expect(light.payload.html).toContain("P95 Latency by Service");
    expect(light.payload.html).toContain("config.toml");
    expect(light.payload.html).toContain("- replicas = 2");
    expect(light.payload.html).toContain("+ replicas = 6");
    expect(light.payload.html).toContain("Build Passed");
    expect(light.payload.html).toContain("https://app.tonenote.dev/actions?actionId=");
    expect(validateEmailHtml(light.payload).valid).toBe(true);

    const dark = compileToEmailHtml(COMPLEX_OPS_SPEC, { theme: "dark" });
    expect(dark.payload.theme).toBe("dark");
    expect(dark.payload.html).toContain(TONE_SAND_CANVAS_SCHEMA.dark.bg);
    expect(dark.payload.html).toContain(TONE_SAND_CANVAS_SCHEMA.dark.surface);
    expect(dark.payload.html).toContain(TONE_SAND_CANVAS_SCHEMA.dark.ink);
    expect(validateEmailHtml(dark.payload).valid).toBe(true);
  });

  it("neutralizes XSS tags, inline event handlers, and javascript:/data: URL attacks", () => {
    const attackSpec: ToneSpec = {
      root: "root",
      state: {
        badScheme: "javascript",
      },
      elements: {
        root: {
          type: "Card",
          props: { title: `<script>alert("xss")</script>Digest` },
          children: [
            "txt",
            "code",
            "diff",
            "btn-js",
            "btn-tab",
            "btn-dyn",
            "src-bad",
            "src-safe",
            "avatar",
          ],
        },
        txt: {
          type: "Text",
          props: { content: `<img src=x onerror=alert(1)> Hello` },
        },
        code: {
          type: "CodeBlock",
          props: { code: `<script>fetch("evil")</script>` },
        },
        diff: {
          type: "DiffViewer",
          props: {
            filename: `<svg onload=alert(1)>`,
            oldCode: `<script>old()</script>`,
            newCode: `<iframe src="evil"></iframe>`,
          },
        },
        "btn-js": {
          type: "Button",
          props: { label: "Click Me", href: "javascript:alert(document.cookie)" },
        },
        "btn-tab": {
          type: "Button",
          props: { label: "Smuggled", href: "java\tscript:alert(1)" },
        },
        "btn-dyn": {
          type: "Button",
          props: {
            label: "Dynamic Attack",
            href: { $template: "${/badScheme}:alert(99)" },
          },
        },
        "src-bad": {
          type: "SourcesBar",
          props: {
            sources: [{ title: "DataAttack", url: "data:text/html,<script>alert(1)</script>" }],
          },
        },
        "src-safe": {
          type: "SourcesBar",
          props: {
            sources: [{ title: "SafeDoc", url: "https://tonenote.chendahuang.com" }],
          },
        },
        avatar: {
          type: "Avatar",
          props: { name: "<b>Admin</b>", src: "javascript:evil()" },
        },
      },
    };

    const res = compileToEmailHtml(attackSpec);
    const html = res.payload.html;
    expect(html).not.toMatch(/<\s*script\b/i);
    expect(html).not.toMatch(/<\s*iframe\b/i);
    expect(html).not.toMatch(/<[a-z][^>]*\son[a-z]+\s*=/i);
    expect(html).not.toMatch(/<[a-z][^>]*(?:href|src)\s*=\s*["']\s*(?:javascript|data):/i);
    expect(html).toContain("&lt;script&gt;");
    expect(html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(html).toContain("https://tonenote.chendahuang.com");
    expect(
      res.warnings.filter((w) => w.code === "UNSAFE_URL_BLOCKED").length
    ).toBeGreaterThanOrEqual(4);
    expect(validateEmailHtml(res.payload).valid).toBe(true);

    // Direct unsafe HTML must be rejected by validator
    const badValidation = validateEmailHtml({
      subject: "Evil",
      theme: "light",
      html: `<html><body><script>alert(1)</script><img src="x" onerror="alert(1)" /><a href="javascript:void(0)">x</a></body></html>`,
      text: "Evil",
    });
    expect(badValidation.valid).toBe(false);
    expect(badValidation.issues.some((i) => i.code === "FORBIDDEN_SCRIPT_TAG")).toBe(true);
    expect(badValidation.issues.some((i) => i.code === "FORBIDDEN_INLINE_HANDLER")).toBe(true);
    expect(badValidation.issues.some((i) => i.code === "UNSAFE_URL_SCHEME")).toBe(true);
  });
});

// ── 3. Zero-LLM In-Place Interaction Engine & Destructive Approval Gate ──────

describe("createToneChannelEngine — 3-primitive zero-LLM in-place update loop", () => {
  it("handles state updates, form validation failure/recovery, RFC 6902 patch, and destructive approval gate with zero LLM calls", async () => {
    const store = createMemoryChannelStore();
    const actionLog: Array<{ action: string; params: Readonly<Record<string, unknown>> }> = [];

    const engine = createToneChannelEngine({
      compiler: feishuChannelCompiler,
      store,
      onAction: (ev) => {
        actionLog.push({ action: ev.action, params: ev.params });
      },
    });

    // 1. Publish initial card
    const pub = await engine.publish("msg-feishu-001", COMPLEX_OPS_SPEC);
    expect(pub.version).toBe(1);
    expect(pub.llmCalls).toBe(0);
    expect(validateFeishuCard(pub.compiled.payload).valid).toBe(true);

    const toggleActionId = Object.keys(pub.compiled.actions).find((id) =>
      id.includes("toggle-btn")
    )!;
    const submitActionId = Object.keys(pub.compiled.actions).find((id) =>
      id.includes("submit-btn")
    )!;
    const deleteActionId = Object.keys(pub.compiled.actions).find((id) =>
      id.includes("delete-btn")
    )!;
    expect(toggleActionId).toBeTruthy();
    expect(submitActionId).toBeTruthy();
    expect(deleteActionId).toBeTruthy();

    // 2. Primitive 1 (actionId): Toggle warning state in-place without calling any LLM
    const toggled = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      actionId: toggleActionId,
    });
    expect(toggled.status).toBe("updated");
    expect(toggled.llmCalls).toBe(0);
    expect(toggled.version).toBe(2);
    expect(toggled.state.showWarning).toBe(false);
    // Callout should now be hidden by visible condition!
    expect(JSON.stringify(toggled.compiled.payload)).not.toContain("Canary Window Active");

    // 3. Primitive 2 (values + actionId): Submit invalid email -> form validation blocks & shows inline error
    const invalidSubmit = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      values: { "email-input": "not-an-email" },
      actionId: submitActionId,
    });
    expect(invalidSubmit.status).toBe("validation_failed");
    expect(invalidSubmit.llmCalls).toBe(0);
    expect(Object.values(invalidSubmit.fieldErrors)).toContain("Must be a valid email.");
    expect(JSON.stringify(invalidSubmit.compiled.payload)).toContain("Must be a valid email.");
    expect(actionLog.some((a) => a.action === "submitForm")).toBe(false);

    // 4. Fix email value and resubmit -> validation passes, submitForm executes
    const validSubmit = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      values: { "email-input": "sre@tonenote.dev", "env-select": "staging" },
      actionId: submitActionId,
    });
    expect(validSubmit.status).toBe("updated");
    expect(validSubmit.llmCalls).toBe(0);
    expect(Object.keys(validSubmit.fieldErrors)).toHaveLength(0);
    expect(validSubmit.state.env).toBe("staging");
    expect(validSubmit.compiled.payload.header.title.content).toBe("Release Control · staging");
    expect(actionLog.some((a) => a.action === "submitForm")).toBe(true);

    // 5. Primitive 3 (patch): Apply direct RFC 6902 Spec patch in-place
    const patched = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      patch: {
        op: "replace",
        path: "/elements/root-card/props/description",
        value: "Patched live description",
      },
    });
    expect(patched.status).toBe("updated");
    expect(patched.llmCalls).toBe(0);
    expect(patched.compiled.payload.header.subtitle?.content).toBe("Patched live description");

    // 6. Prototype pollution patch attempt must be rejected
    const protoAttack = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      patch: { op: "add", path: "/state/__proto__/polluted", value: true },
    });
    expect(protoAttack.status).toBe("error");
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();

    // 7. Destructive action fail-closed approval interception (no handler -> blocked with pendingApproval token)
    const blockedDelete = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      actionId: deleteActionId,
    });
    expect(blockedDelete.status).toBe("approval_required");
    expect(blockedDelete.llmCalls).toBe(0);
    expect(blockedDelete.pendingApproval?.action).toBe("deleteResource");
    expect(actionLog.some((a) => a.action === "deleteResource")).toBe(false);

    // 8. Second-step explicit human confirmation with matching token executes deleteResource
    const confirmedDelete = await engine.handleInteraction({
      messageId: "msg-feishu-001",
      approval: {
        approved: true,
        token: blockedDelete.pendingApproval!.token,
      },
    });
    expect(confirmedDelete.status).toBe("updated");
    expect(confirmedDelete.llmCalls).toBe(0);
    expect(confirmedDelete.pendingApproval).toBeUndefined();
    expect(actionLog.some((a) => a.action === "deleteResource")).toBe(true);
  });

  it("supports programmatic onApprovalRequired reject and approve flows", async () => {
    const executed: string[] = [];
    let allow = false;
    const engine = createToneChannelEngine({
      compiler: teamsChannelCompiler,
      onApprovalRequired: () => ({ approved: allow, reason: allow ? "ok" : "Change freeze" }),
      onAction: (ev) => {
        executed.push(ev.action);
      },
    });

    const pub = await engine.publish("teams-msg-1", COMPLEX_OPS_SPEC);
    const deleteActionId = Object.keys(pub.compiled.actions).find((id) =>
      id.includes("delete-btn")
    )!;

    const rejected = await engine.handleInteraction({
      messageId: "teams-msg-1",
      actionId: deleteActionId,
    });
    expect(rejected.status).toBe("rejected");
    expect(executed).not.toContain("deleteResource");

    allow = true;
    const approved = await engine.handleInteraction({
      messageId: "teams-msg-1",
      actionId: deleteActionId,
    });
    expect(approved.status).toBe("updated");
    expect(executed).toContain("deleteResource");
  });
});

// ── 4. All 58 Components Smoke Matrix + All 8 Channel Prompts ────────────────

describe("All 58 Tone UI components smoke-compile cleanly across all 8 channels", () => {
  const allComponentNames = Array.from(TONE_CHANNEL_COMPONENTS);

  const buildPropsForComponent = (name: string): Record<string, unknown> => {
    switch (name) {
      case "Card":
        return { title: "Demo Card", description: "Subtitle" };
      case "Text":
      case "Markdown":
        return { content: `Sample ${name}` };
      case "Label":
        return { text: "Field Label", required: true };
      case "Collapsible":
        return { trigger: "More info" };
      case "Alert":
      case "Callout":
      case "Banner":
        return { tone: "info", title: name, message: "Sample message" };
      case "Badge":
        return { label: "Live", tone: "success" };
      case "Progress":
      case "Meter":
        return { label: name, value: 64, max: 100 };
      case "Kbd":
        return { keys: "⌘K" };
      case "Avatar":
        return { name: "Ada Lovelace" };
      case "StatusView":
        return { status: "empty", title: "No records", description: "Try adjusting filters." };
      case "Button":
        return { label: "Run", variant: "primary" };
      case "Input":
      case "Textarea":
        return { label: name, value: "hello", placeholder: "Type..." };
      case "Switch":
      case "Checkbox":
        return { label: name, checked: true };
      case "Slider":
        return { label: "Threshold", value: 40, min: 0, max: 100 };
      case "ColorPicker":
        return { label: "Accent Color", value: "#F76B15", defaultFormat: "hex" };
      case "Select":
      case "SegmentedControl":
        return {
          label: name,
          value: "a",
          options: [
            { value: "a", label: "Alpha" },
            { value: "b", label: "Beta" },
          ],
        };
      case "Tabs":
        return {
          value: "overview",
          items: [
            { value: "overview", label: "Overview", content: "Overview body" },
            { value: "logs", label: "Logs", content: "Logs body" },
          ],
        };
      case "Accordion":
        return { items: [{ id: "q1", title: "FAQ 1", content: "Answer 1" }] };
      case "Breadcrumb":
        return { items: [{ label: "Home", href: "https://example.com" }, { label: "Deploy" }] };
      case "KpiCard":
        return { label: "Uptime", value: "99.98%", delta: "+0.02%" };
      case "DataTable":
      case "VirtualDataGrid":
        return {
          columns: [
            { key: "name", label: "Name" },
            { key: "val", label: "Val" },
          ],
          rows: [{ name: "Row 1", val: "100" }],
        };
      case "CodeBlock":
        return { title: "snippet.ts", language: "ts", code: "const ok = true;" };
      case "Timeline":
        return { items: [{ id: "1", title: "Started", time: "09:00" }] };
      case "BarChart":
      case "LineAreaChart":
        return { title: name, labels: ["A", "B"], series: [{ name: "S1", data: [10, 20] }] };
      case "ComboChart":
        return {
          title: name,
          labels: ["A", "B"],
          barSeries: [{ name: "Bar", data: [10, 20] }],
          lineSeries: [{ name: "Line", data: [15, 25] }],
        };
      case "DonutChart":
      case "BreakdownBar":
        return {
          title: name,
          segments: [
            { label: "One", value: 60 },
            { label: "Two", value: 40 },
          ],
        };
      case "Sparkline":
        return { data: [1, 4, 3, 7] };
      case "HeatmapGrid":
        return { data: [{ date: "2026-12-01", count: 5 }] };
      case "MatrixHeatmap":
        return { xLabels: ["Mon"], yLabels: ["AM"], cells: [{ x: "Mon", y: "AM", value: 8 }] };
      case "FunnelChart":
        return {
          stages: [
            { label: "Lead", value: 100 },
            { label: "Won", value: 25 },
          ],
        };
      case "RadialGauge":
        return { label: "Load", value: 78, max: 100 };
      case "ChartCard":
        return { title: "Metrics", metric: "42ms" };
      case "Dialog":
      case "Sheet":
      case "Drawer":
      case "ConfirmDialog":
        return { open: true, title: name, description: "Overlay content" };
      case "ReasoningPanel":
        return { status: "done", title: "Thinking", steps: ["Step 1", "Step 2"] };
      case "SourcesBar":
        return { sources: [{ title: "Tone Docs", url: "https://tonenote.chendahuang.com" }] };
      case "DiffViewer":
        return { filename: "a.ts", oldCode: "a = 1", newCode: "a = 2" };
      case "ToolTrace":
        return {
          title: "Trace",
          steps: [{ id: "s1", tool: "search", label: "Search", status: "done" }],
        };
      case "ToolCallCard":
        return { toolName: "shell", status: "done", command: "pnpm test" };
      case "AgentPlanCard":
        return { title: "Plan", steps: [{ id: "p1", title: "Build", status: "done" }] };
      case "TokenMeter":
        return { usedTokens: 1200, maxTokens: 8000, model: "tone-v1" };
      case "ApprovalCard":
        return {
          title: "Approve Deploy",
          riskLevel: "high",
          parameters: [{ key: "target", value: "prod" }],
        };
      case "ContextTray":
        return { maxTokens: 8000, items: [{ id: "f1", label: "spec.json" }] };
      default:
        return {};
    }
  };

  const full58Spec: ToneSpec = {
    root: "root",
    elements: {
      root: {
        type: "Card",
        props: { title: "All 58 Tone Components Showcase" },
        children: allComponentNames.map((n) => `el_${n}`),
      },
      ...Object.fromEntries(
        allComponentNames.map((n) => [
          `el_${n}`,
          {
            type: n,
            props: buildPropsForComponent(n),
            ...(n === "Button"
              ? { on: { press: { action: "notify", params: { title: "Pressed" } } } }
              : {}),
          },
        ])
      ),
    },
  };

  const compilers = [
    feishuChannelCompiler,
    dingtalkChannelCompiler,
    wecomChannelCompiler,
    slackChannelCompiler,
    discordChannelCompiler,
    teamsChannelCompiler,
    telegramChannelCompiler,
    emailChannelCompiler,
  ];

  for (const compiler of compilers) {
    it(`compiles all 58 components validly and generates concise zh/en prompts for ${compiler.id}`, () => {
      const result = compiler.compile(full58Spec);
      const check = compiler.validate(result.payload as never);
      expect(check.valid).toBe(true);
      expect(result.fallbackText.length).toBeGreaterThan(0);

      const enPrompt = compiler.prompt({ locale: "en" });
      const zhPrompt = compiler.prompt({ locale: "zh", includeGroups: ["data", "charts"] });
      expect(enPrompt).toContain(compiler.id);
      expect(zhPrompt).toContain(compiler.id);
    });
  }
});
