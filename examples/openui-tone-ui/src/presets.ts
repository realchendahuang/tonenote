import type {
  OpenUIElementNode,
  OpenUIParseResult,
} from "../../../packages/json-render/src/openui/index.ts";

export interface OpenUIPresetDefinition {
  readonly id: "analytics" | "rollout-form" | "agent-approval";
  readonly title: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly parseResult: OpenUIParseResult;
}

function node(
  typeName: string,
  props: Record<string, unknown> = {},
  statementId?: string
): OpenUIElementNode {
  return {
    type: "element",
    typeName,
    props,
    partial: false,
    ...(statementId ? { statementId } : {}),
  };
}

export const OPENUI_PRESETS: readonly OpenUIPresetDefinition[] = [
  {
    id: "analytics",
    title: "Analytics Dashboard",
    summary:
      "Converts OpenUI CardHeader, KpiCard, BarChartCompiled, Table, TagBlock, and an OpenUrl action (with a blocked javascript: URL) into a hardened ToneSpec.",
    highlights: [
      "CardHeader -> Card",
      "BarChartCompiled -> BarChart",
      "Table -> DataTable",
      "TagBlock -> Stack + Badge",
      "OpenUrl XSS guardrail",
    ],
    parseResult: {
      root: node(
        "Card",
        {
          children: [
            node("CardHeader", {
              title: "Edge Gateway Telemetry (Last 5 Days)",
              subtitle: "Zero-prompt-change OpenUI ParseResult converted to canonical ToneSpec",
            }),
            node("Stack", {
              direction: "row",
              gap: "md",
              children: [
                node("KpiCard", {
                  label: "Total Requests",
                  value: "1.42M",
                  delta: "+12.4%",
                  trend: "up",
                  comparison: "vs. prior 5d",
                }),
                node("KpiCard", {
                  label: "P95 Latency",
                  value: "38 ms",
                  delta: "-6.1%",
                  trend: "up",
                  comparison: "SLO < 50 ms",
                }),
                node("KpiCard", {
                  label: "Error Rate",
                  value: "0.04%",
                  delta: "+0.01%",
                  trend: "down",
                  comparison: "budget 0.10%",
                }),
              ],
            }),
            node("BarChartCompiled", {
              labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
              series: [
                {
                  id: "requests",
                  label: "Requests (k)",
                  data: [182, 214, 248, 231, 276],
                },
              ],
            }),
            node("Table", {
              columns: [
                { key: "region", label: "Region" },
                { key: "p95", label: "P95 Latency", align: "right" },
                { key: "cacheHit", label: "Cache Hit", align: "right" },
                { key: "status", label: "Status" },
              ],
              rows: [
                { region: "ap-northeast-1", p95: "31 ms", cacheHit: "99.4%", status: "Healthy" },
                { region: "us-east-1", p95: "37 ms", cacheHit: "99.1%", status: "Healthy" },
                { region: "eu-central-1", p95: "44 ms", cacheHit: "98.6%", status: "Watch" },
              ],
            }),
            node("TagBlock", {
              tags: [
                { text: "Zero Drift 58/58", variant: "success" },
                { text: "Radix Sand", variant: "neutral" },
                { text: "P95 < 50ms", variant: "info" },
              ],
            }),
            node("Buttons", {
              buttons: [
                node("Button", {
                  label: "Open Tone Docs (Safe URL Only)",
                  variant: "secondary",
                  action: {
                    steps: [
                      { type: "open_url", url: "javascript:alert('xss')" },
                      { type: "open_url", url: "https://tonenote.chendahuang.com/en/ai" },
                    ],
                  },
                }),
              ],
            }),
          ],
        },
        "analytics_root"
      ),
      meta: { incomplete: false, statementCount: 12 },
    },
  },
  {
    id: "rollout-form",
    title: "Deployment Rollout Form",
    summary:
      "Converts OpenUI Form, FormControl, Callout, Input, Select, Slider, Switch, and Buttons into reactive ToneSpec with live state bindings.",
    highlights: [
      "Form + FormControl -> Tone Form",
      "Callout -> Tone Callout",
      "Live $bindState controls",
      "Zero regex ReDoS rules",
    ],
    parseResult: {
      root: node(
        "Card",
        {
          children: [
            node("CardHeader", {
              title: "Canary Rollout Configuration",
              subtitle: "Interactive OpenUI form controls bound directly to ToneRendererRuntime",
            }),
            node("Callout", {
              variant: "warning",
              title: "Production traffic gate active",
              description:
                "Canary percentages above 30% automatically require an on-call reviewer approval.",
            }),
            node("Form", {
              title: "Canary rollout parameters",
              fields: [
                node("FormControl", {
                  label: "Service identifier",
                  input: node("Input", {
                    name: "service",
                    placeholder: "edge-router-v2",
                    value: "edge-router-v2",
                  }),
                }),
                node("FormControl", {
                  label: "Primary rollout region",
                  input: node("Select", {
                    name: "region",
                    value: "ap-northeast-1",
                    options: [
                      { value: "ap-northeast-1", label: "Tokyo (ap-northeast-1)" },
                      { value: "us-east-1", label: "Virginia (us-east-1)" },
                      { value: "eu-central-1", label: "Frankfurt (eu-central-1)" },
                    ],
                  }),
                }),
                node("FormControl", {
                  label: "Canary traffic share (%)",
                  input: node("Slider", {
                    name: "traffic",
                    min: 0,
                    max: 100,
                    step: 5,
                    value: 25,
                  }),
                }),
                node("FormControl", {
                  label: "Auto-rollback on P95 regression",
                  input: node("Switch", {
                    name: "autoRollback",
                    checked: true,
                  }),
                }),
              ],
              buttons: [
                node("Button", {
                  label: "Start Canary Rollout",
                  variant: "primary",
                }),
                node("Button", {
                  label: "Reset Draft",
                  variant: "secondary",
                }),
              ],
            }),
          ],
        },
        "rollout_root"
      ),
      stateDeclarations: {
        $service: "edge-router-v2",
        $region: "ap-northeast-1",
        $traffic: 25,
        $autoRollback: true,
      },
      meta: { incomplete: false, statementCount: 10 },
    },
  },
  {
    id: "agent-approval",
    title: "AI Agent Approval Trace",
    summary:
      "Demonstrates Tone UI AI workbench components (ReasoningPanel, ToolTrace, TokenMeter, SourcesBar, ApprovalCard) converted from OpenUI AST.",
    highlights: [
      "ReasoningPanel + ToolTrace",
      "TokenMeter budget readout",
      "SourcesBar safe URL links",
      "Fail-closed ApprovalCard",
    ],
    parseResult: {
      root: node(
        "Card",
        {
          children: [
            node("CardHeader", {
              title: "Autonomous Schema Migration Review",
              subtitle: "Agent trace + human-in-the-loop approval gate before touching production",
            }),
            node("ReasoningPanel", {
              title: "Migration safety verification",
              status: "done",
              durationSec: 4,
              content:
                "Verified table lock profile on orders_2026: CREATE INDEX CONCURRENTLY avoids ACCESS EXCLUSIVE locks and stays within 8% IOPS overhead.",
            }),
            node("ToolTrace", {
              title: "Executed verification tools",
              steps: [
                {
                  id: "step-1",
                  tool: "pg_schema_diff",
                  label: "Inspected orders_2026 index cardinality (4.8M rows)",
                  status: "done",
                },
                {
                  id: "step-2",
                  tool: "lock_audit",
                  label: "Confirmed zero blocking DDL statements",
                  status: "done",
                },
                {
                  id: "step-3",
                  tool: "snapshot_guard",
                  label: "Verified point-in-time recovery checkpoint",
                  status: "done",
                },
              ],
            }),
            node("TokenMeter", {
              model: "tone-agent-v1",
              usedTokens: 4820,
              maxTokens: 32000,
              cacheHitRate: 78,
              estimatedCostUsd: 0.014,
            }),
            node("SourcesBar", {
              sources: [
                {
                  id: "src-1",
                  index: 1,
                  title: "PostgreSQL CREATE INDEX CONCURRENTLY",
                  domain: "postgresql.org",
                  url: "https://www.postgresql.org/docs/current/sql-createindex.html",
                  excerpt: "Builds the index without taking locks that prevent concurrent writes.",
                },
                {
                  id: "src-2",
                  index: 2,
                  title: "Tone UI GenUI Approval Gate Spec",
                  domain: "tonenote.chendahuang.com",
                  url: "https://tonenote.chendahuang.com/en/ai",
                  excerpt: "Destructive actions fail closed until explicitly approved by a human.",
                },
              ],
            }),
            node("ApprovalCard", {
              title: "Run CREATE INDEX CONCURRENTLY on prod-primary",
              scope: ["prod-primary", "table: orders_2026", "idx_orders_tenant_created"],
              riskLevel: "high",
              status: "pending",
              parameters: [
                {
                  key: "statement",
                  value:
                    "CREATE INDEX CONCURRENTLY idx_orders_tenant_created ON orders_2026(tenant_id, created_at)",
                  description: "Non-blocking online index creation",
                },
              ],
            }),
          ],
        },
        "approval_root"
      ),
      meta: { incomplete: false, statementCount: 8 },
    },
  },
];

export interface AgUiSseDemoFrame {
  readonly id: string;
  readonly label: string;
  readonly sseChunk: string;
}

const STREAMED_TONE_PATCHES = [
  '{"op":"add","path":"/root","value":"live_card"}',
  '{"op":"add","path":"/elements/live_card","value":{"type":"Card","props":{"title":"Cluster Health Snapshot","description":"Streamed incrementally over AG-UI SSE"},"children":["live_kpis","live_alert"]}}',
  '{"op":"add","path":"/elements/live_kpis","value":{"type":"Stack","props":{"direction":"horizontal","gap":"md"},"children":["kpi_status","kpi_p95"]}}',
  '{"op":"add","path":"/elements/kpi_status","value":{"type":"KpiCard","props":{"label":"Cluster Status","value":{"$state":"/cluster/status"},"delta":"12/12 nodes","deltaTone":"success"}}}',
  '{"op":"add","path":"/elements/kpi_p95","value":{"type":"KpiCard","props":{"label":"Live P95","value":{"$template":"${/cluster/p95Ms} ms"},"delta":"-4 ms","deltaTone":"success"}}}',
  '{"op":"add","path":"/elements/live_alert","value":{"type":"Callout","props":{"tone":"success","title":"All regions within SLO","message":"Verified via fetch_cluster_health tool call and RFC 6902 STATE_DELTA."}}}',
];

function sseData(payload: Record<string, unknown>): string {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

export const AGUI_SSE_DEMO_FRAMES: readonly AgUiSseDemoFrame[] = [
  {
    id: "f1",
    label: "RUN_STARTED",
    sseChunk: sseData({
      type: "RUN_STARTED",
      threadId: "thread_tone_demo_01",
      runId: "run_agui_2026",
    }),
  },
  {
    id: "f2",
    label: "STEP_STARTED (inspect_cluster)",
    sseChunk: sseData({
      type: "STEP_STARTED",
      stepName: "inspect_cluster",
    }),
  },
  {
    id: "f3",
    label: "TOOL_CALL_START (fetch_cluster_health)",
    sseChunk: sseData({
      type: "TOOL_CALL_START",
      toolCallId: "tc_cluster_1",
      toolCallName: "fetch_cluster_health",
    }),
  },
  {
    id: "f4",
    label: "TOOL_CALL_ARGS (chunk 1)",
    sseChunk: sseData({
      type: "TOOL_CALL_ARGS",
      toolCallId: "tc_cluster_1",
      delta: '{"region":"ap-northeast-1"',
    }),
  },
  {
    id: "f5",
    label: "TOOL_CALL_ARGS (OpenAI snapshot-style dedup)",
    sseChunk: sseData({
      type: "TOOL_CALL_ARGS",
      toolCallId: "tc_cluster_1",
      delta: '{"region":"ap-northeast-1","window":"5m"}',
    }),
  },
  {
    id: "f6",
    label: "TOOL_CALL_END + TOOL_CALL_RESULT",
    sseChunk:
      sseData({
        type: "TOOL_CALL_END",
        toolCallId: "tc_cluster_1",
      }) +
      sseData({
        type: "TOOL_CALL_RESULT",
        toolCallId: "tc_cluster_1",
        content: '{"status":"Operational","p95Ms":34,"healthyNodes":12}',
      }),
  },
  {
    id: "f7",
    label: "STATE_SNAPSHOT + STATE_DELTA (RFC 6902)",
    sseChunk:
      sseData({
        type: "STATE_SNAPSHOT",
        snapshot: {
          cluster: { status: "Checking", p95Ms: 42, healthyNodes: 11 },
        },
      }) +
      sseData({
        type: "STATE_DELTA",
        delta: [
          { op: "replace", path: "/cluster/status", value: "Operational" },
          { op: "replace", path: "/cluster/p95Ms", value: 34 },
          { op: "replace", path: "/cluster/healthyNodes", value: 12 },
        ],
      }),
  },
  {
    id: "f8",
    label: "TEXT_MESSAGE_START + Markdown intro",
    sseChunk:
      sseData({
        type: "TEXT_MESSAGE_START",
        messageId: "msg_agui_1",
        role: "assistant",
      }) +
      sseData({
        type: "TEXT_MESSAGE_CONTENT",
        messageId: "msg_agui_1",
        delta: "Cluster telemetry check completed for **ap-northeast-1**.\n\n```tone-ui\n",
      }),
  },
  {
    id: "f9",
    label: "TEXT_MESSAGE_CONTENT (RFC 6902 ToneSpec patches 1–3)",
    sseChunk: sseData({
      type: "TEXT_MESSAGE_CONTENT",
      messageId: "msg_agui_1",
      delta: `${STREAMED_TONE_PATCHES.slice(0, 3).join("\n")}\n`,
    }),
  },
  {
    id: "f10",
    label: "TEXT_MESSAGE_CONTENT (RFC 6902 ToneSpec patches 4–6)",
    sseChunk: sseData({
      type: "TEXT_MESSAGE_CONTENT",
      messageId: "msg_agui_1",
      delta: `${STREAMED_TONE_PATCHES.slice(3).join("\n")}\n\`\`\`\n`,
    }),
  },
  {
    id: "f11",
    label: "TEXT_MESSAGE_END + STEP_FINISHED + RUN_FINISHED",
    sseChunk:
      sseData({
        type: "TEXT_MESSAGE_END",
        messageId: "msg_agui_1",
      }) +
      sseData({
        type: "STEP_FINISHED",
        stepName: "inspect_cluster",
      }) +
      sseData({
        type: "RUN_FINISHED",
        threadId: "thread_tone_demo_01",
        runId: "run_agui_2026",
      }),
  },
];
