import { Check, Copy, GitBranch, Play, Terminal } from "lucide-react";
import * as React from "react";
import {
  AegisFacetMark,
  BlpButton,
  BlpIcon,
  BlpInputGroup,
  BlpPanel,
  BlpTag,
  type BlpIntent,
} from "../primitives";

interface GraphNode {
  id: string;
  label: string;
  rid: string;
  x: number;
  y: number;
  intent: BlpIntent;
  latency: string;
  digest: string;
  summary: { zh: string; en: string };
}

interface QueryPreset {
  id: string;
  label: { zh: string; en: string };
  dsl: string;
  nodes: GraphNode[];
  edges: { from: string; to: string; label: string }[];
  events: { ts: string; actor: string; action: string; intent: BlpIntent }[];
}

const QUERY_PRESETS: QueryPreset[] = [
  {
    id: "vessel-lineage",
    label: { zh: "货轮延迟血缘", en: "Vessel Drift Lineage" },
    dsl: 'MATCH (v:VesselTrack {rid: "rid.vessel.8841"})-[:FEEDS*1..3]->(b:TerminalBerth) RETURN lineage',
    nodes: [
      {
        id: "ais",
        label: "AIS-09",
        rid: "rid.sensor.ais09",
        x: 56,
        y: 80,
        intent: "primary",
        latency: "4.1 ms",
        digest: "sha256:884e01",
        summary: {
          zh: "原始 AIS 岸基接收流，420 msg/s 稳定注入。",
          en: "Raw coastal AIS receiver feed streaming at 420 msg/s.",
        },
      },
      {
        id: "vessel",
        label: "KESTREL",
        rid: "rid.vessel.8841",
        x: 168,
        y: 44,
        intent: "warning",
        latency: "12.4 ms",
        digest: "sha256:9b41e2",
        summary: {
          zh: "风浪修正航速偏离基线 -2.1 节，触发泊位重算。",
          en: "Swell-adjusted speed -2.1 kn below baseline; berth ETA recalculation active.",
        },
      },
      {
        id: "weather",
        label: "SWELL-ML",
        rid: "rid.model.swell4",
        x: 168,
        y: 118,
        intent: "indigo",
        latency: "21.8 ms",
        digest: "sha256:40ac77",
        summary: {
          zh: "合成气象波浪预测模型 v4.2，提供置信区间输出。",
          en: "Synthetic ocean-swell model v4.2 publishing bounded ETA intervals.",
        },
      },
      {
        id: "berth",
        label: "BERTH-04",
        rid: "rid.port.rot04",
        x: 288,
        y: 80,
        intent: "success",
        latency: "6.2 ms",
        digest: "sha256:552b19",
        summary: {
          zh: "鹿特丹 N-04 泊位调度队列已吸收延迟窗口并锁定冷链换装。",
          en: "Berth N-04 slot schedule updated and cold-chain transfer window locked.",
        },
      },
    ],
    edges: [
      { from: "ais", to: "vessel", label: "TRACK" },
      { from: "ais", to: "weather", label: "OBS" },
      { from: "vessel", to: "berth", label: "ETA" },
      { from: "weather", to: "berth", label: "ADJ" },
    ],
    events: [
      {
        ts: "14:32:08Z",
        actor: "pipeline/ais-fusion",
        action: "COMMIT sha256:9b41e2 (412 rows)",
        intent: "primary",
      },
      {
        ts: "14:32:09Z",
        actor: "model/swell-v4",
        action: "EMIT delta=+4.3h conf=0.984",
        intent: "warning",
      },
      {
        ts: "14:32:10Z",
        actor: "policy/tier2-guard",
        action: "VERIFY column-masking PASS",
        intent: "success",
      },
    ],
  },
  {
    id: "quarantine-trace",
    label: { zh: "隔离管道溯源", en: "Quarantined Feed Trace" },
    dsl: 'MATCH (p:TelemetryFeed {state: "QUARANTINED"})<-[:WRITES]-(s:Connector) RETURN audit',
    nodes: [
      {
        id: "conn",
        label: "CONN-AP2",
        rid: "rid.conn.apac02",
        x: 56,
        y: 80,
        intent: "primary",
        latency: "9.4 ms",
        digest: "sha256:12fa09",
        summary: {
          zh: "亚太边缘采集连接器，检测到 3 个未声明数值列。",
          en: "APAC edge ingest connector reporting 3 undeclared numeric columns.",
        },
      },
      {
        id: "schema",
        label: "SCHEMA-CHK",
        rid: "rid.gate.sch11",
        x: 168,
        y: 44,
        intent: "danger",
        latency: "2.3 ms",
        digest: "sha256:c109fa",
        summary: {
          zh: "严格模式校验失败：缺少强制签名头 x-aegis-digest。",
          en: "Strict schema gate failed: missing mandatory x-aegis-digest header.",
        },
      },
      {
        id: "vault",
        label: "HOLD-QUEUE",
        rid: "rid.queue.iso7",
        x: 168,
        y: 118,
        intent: "warning",
        latency: "3.1 ms",
        digest: "sha256:ee820c",
        summary: {
          zh: "隔离缓冲区已封存 1,284 条未入库事件以供人工复核。",
          en: "Isolation buffer holding 1,284 unmerged events for operator review.",
        },
      },
      {
        id: "audit",
        label: "AUDIT-LOG",
        rid: "rid.audit.sec01",
        x: 288,
        y: 80,
        intent: "success",
        latency: "1.9 ms",
        digest: "sha256:77bc90",
        summary: {
          zh: "不可变安全审计日志已记录阻断原因与操作员告警。",
          en: "Immutable security ledger recorded quarantine event and operator alert.",
        },
      },
    ],
    edges: [
      { from: "conn", to: "schema", label: "INGEST" },
      { from: "conn", to: "vault", label: "BUFFER" },
      { from: "schema", to: "audit", label: "DENY" },
      { from: "vault", to: "audit", label: "SEAL" },
    ],
    events: [
      {
        ts: "14:29:44Z",
        actor: "gate/schema-strict",
        action: "REJECT missing x-aegis-digest",
        intent: "danger",
      },
      {
        ts: "14:29:44Z",
        actor: "queue/isolation-7",
        action: "SEAL 1,284 events",
        intent: "warning",
      },
      {
        ts: "14:29:45Z",
        actor: "ledger/sec-audit",
        action: "APPEND block #884192",
        intent: "success",
      },
    ],
  },
];

export default function PalantirBlueprintContentOrChat({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [presetIdx, setPresetIdx] = React.useState(0);
  const preset = QUERY_PRESETS[presetIdx];
  const [dslInput, setDslInput] = React.useState(preset.dsl);
  const [selectedNodeId, setSelectedNodeId] = React.useState(preset.nodes[1].id);
  const [executing, setExecuting] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const selectedNode = preset.nodes.find((n) => n.id === selectedNodeId) ?? preset.nodes[0];

  const handleSelectPreset = (idx: number) => {
    setPresetIdx(idx);
    setDslInput(QUERY_PRESETS[idx].dsl);
    setSelectedNodeId(QUERY_PRESETS[idx].nodes[1].id);
  };

  const handleRun = () => {
    setExecuting(true);
    window.setTimeout(() => setExecuting(false), 450);
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--blp-bg)",
        color: "var(--blp-ink)",
        fontFamily: "var(--blp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-3.5">
        {/* DSL Query Header Panel */}
        <BlpPanel
          title={isZh ? "本体图谱查询与血缘追踪台" : "Ontology Graph Query & Lineage Console"}
          rightElement={
            <div className="flex flex-wrap items-center gap-1.5">
              {QUERY_PRESETS.map((p, idx) => (
                <BlpTag
                  key={p.id}
                  intent={idx === presetIdx ? "primary" : "default"}
                  interactive
                  selected={idx === presetIdx}
                  onClick={() => handleSelectPreset(idx)}
                >
                  {p.label[isZh ? "zh" : "en"]}
                </BlpTag>
              ))}
            </div>
          }
          bodyClassName="space-y-3 p-3.5"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <BlpInputGroup
                leftIcon={Terminal}
                mono
                value={dslInput}
                onChange={(e) => setDslInput(e.target.value)}
                aria-label={isZh ? "本体图谱查询 DSL" : "Ontology graph DSL query"}
              />
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <BlpButton intent="default" onClick={handleCopy}>
                <BlpIcon icon={copied ? Check : Copy} size="sm" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制 DSL" : "Copy"}
              </BlpButton>
              <BlpButton intent="primary" loading={executing} onClick={handleRun}>
                {!executing && <BlpIcon icon={Play} size="sm" />}
                {isZh ? "执行追踪" : "Run Trace"}
              </BlpButton>
            </div>
          </div>
        </BlpPanel>

        {/* Directed SVG Graph + Node Inspector */}
        <div className="grid gap-3.5 lg:grid-cols-12">
          <BlpPanel
            title={isZh ? "有向本体血缘图（点击节点检视）" : "Directed Lineage Graph (Click Node)"}
            rightElement={
              <BlpTag intent="success" dot>
                {preset.nodes.length} NODES · {preset.edges.length} EDGES
              </BlpTag>
            }
            className="lg:col-span-7"
            bodyClassName="p-3.5"
          >
            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
                boxShadow: "var(--blp-shadow-inset)",
              }}
              className="overflow-x-auto border p-2.5"
            >
              <svg
                viewBox="0 0 344 162"
                className="h-44 w-full min-w-[300px]"
                role="img"
                aria-label="Directed ontology lineage graph"
              >
                {[30, 60, 90, 120, 150].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={y}
                    x2="344"
                    y2={y}
                    stroke="var(--blp-grid-line)"
                    strokeWidth="1"
                  />
                ))}
                {preset.edges.map((edge) => {
                  const a = preset.nodes.find((n) => n.id === edge.from);
                  const b = preset.nodes.find((n) => n.id === edge.to);
                  if (!a || !b) return null;
                  const activeEdge = a.id === selectedNode.id || b.id === selectedNode.id;
                  return (
                    <g key={`${edge.from}-${edge.to}`}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={activeEdge ? "var(--blp-primary-ink)" : "var(--blp-border-strong)"}
                        strokeWidth={activeEdge ? "1.8" : "1.2"}
                      />
                      <text
                        x={(a.x + b.x) / 2}
                        y={(a.y + b.y) / 2 - 5}
                        textAnchor="middle"
                        fill="var(--blp-ink-muted)"
                        fontSize="7.5"
                        fontFamily="var(--blp-font-mono)"
                      >
                        {edge.label}
                      </text>
                    </g>
                  );
                })}
                {preset.nodes.map((node) => {
                  const isSel = node.id === selectedNode.id;
                  const strokeColor =
                    node.intent === "danger"
                      ? "var(--blp-danger)"
                      : node.intent === "warning"
                        ? "var(--blp-warning)"
                        : node.intent === "success"
                          ? "var(--blp-success)"
                          : node.intent === "indigo"
                            ? "var(--blp-indigo)"
                            : "var(--blp-primary)";
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x - 42}
                        y={node.y - 18}
                        width="84"
                        height="36"
                        rx="3"
                        fill={isSel ? "var(--blp-surface-elevated)" : "var(--blp-surface)"}
                        stroke={isSel ? "var(--blp-border-focus)" : strokeColor}
                        strokeWidth={isSel ? "2" : "1.3"}
                      />
                      <text
                        x={node.x}
                        y={node.y - 1}
                        textAnchor="middle"
                        fill="var(--blp-ink)"
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="var(--blp-font-mono)"
                      >
                        {node.label}
                      </text>
                      <text
                        x={node.x}
                        y={node.y + 11}
                        textAnchor="middle"
                        fill="var(--blp-ink-muted)"
                        fontSize="7.5"
                        fontFamily="var(--blp-font-mono)"
                      >
                        {node.latency}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </BlpPanel>

          {/* Right: Selected Node Telemetry & Lineage Audit */}
          <BlpPanel
            title={isZh ? "节点血缘详情与审计流" : "Node Telemetry & Audit Stream"}
            rightElement={<BlpTag intent={selectedNode.intent}>{selectedNode.label}</BlpTag>}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-3.5"
          >
            <div className="flex items-center gap-2.5">
              <AegisFacetMark className="h-6 w-6" />
              <div className="min-w-0">
                <div className="text-xs font-semibold">{selectedNode.label}</div>
                <div
                  style={{ color: "var(--blp-primary-ink)", fontFamily: "var(--blp-font-mono)" }}
                  className="truncate text-[11px]"
                >
                  {selectedNode.rid} · {selectedNode.digest}
                </div>
              </div>
            </div>

            <p style={{ color: "var(--blp-ink-secondary)" }} className="text-xs leading-relaxed">
              {selectedNode.summary[isZh ? "zh" : "en"]}
            </p>

            <div
              style={{
                backgroundColor: "var(--blp-surface-code)",
                borderColor: "var(--blp-border)",
                borderRadius: "var(--blp-radius-sm)",
              }}
              className="space-y-2 border p-2.5"
            >
              <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                <BlpIcon icon={GitBranch} size="xs" />
                {isZh ? "不可变血缘事件流" : "Immutable Lineage Events"}
              </div>
              <div className="space-y-1.5">
                {preset.events.map((ev) => (
                  <div
                    key={`${ev.ts}-${ev.actor}`}
                    style={{ borderColor: "var(--blp-divider)" }}
                    className="flex flex-col gap-0.5 border-b pb-1.5 last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          color: "var(--blp-ink-muted)",
                          fontFamily: "var(--blp-font-mono)",
                        }}
                        className="blp-tabular text-[10px]"
                      >
                        {ev.ts} · {ev.actor}
                      </span>
                      <BlpTag intent={ev.intent}>{ev.intent.toUpperCase()}</BlpTag>
                    </div>
                    <div
                      style={{ fontFamily: "var(--blp-font-mono)" }}
                      className="truncate text-[11px]"
                    >
                      {ev.action}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </BlpPanel>
        </div>
      </div>
    </div>
  );
}
