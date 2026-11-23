import { Cpu, Database, Globe, Layers, Play, Sparkles } from "lucide-react";
import * as React from "react";
import {
  CanopyBracketMark,
  LfgBadge,
  LfgButton,
  LfgCallout,
  LfgCard,
  LfgIcon,
} from "../primitives";

type ClusterTier = "dedicated" | "serverless" | "vector";

interface TierSpec {
  title: { zh: string; en: string };
  headline: { zh: string; en: string };
  desc: { zh: string; en: string };
  opsSec: string;
  p95: string;
  storage: string;
  nodes: { id: string; role: string; region: string; lag: string; primary?: boolean }[];
}

const TIER_SPECS: Record<ClusterTier, TierSpec> = {
  dedicated: {
    title: { zh: "专用分片 M40", en: "Dedicated M40" },
    headline: {
      zh: "全球三节点副本集，毫秒级文档读写。",
      en: "Global 3-node replica sets with sub-5ms document reads.",
    },
    desc: {
      zh: "为高吞吐交易与实时分析构建的隔离计算节点，支持零停机在线分片扩容与点时间恢复。",
      en: "Isolated compute tiers built for transactional throughput, zero-downtime resharding, and PITR.",
    },
    opsSec: "42,800/s",
    p95: "3.4 ms",
    storage: "1.4 TB NVMe",
    nodes: [
      { id: "n1", role: "PRIMARY", region: "eu-central-1", lag: "0 ms", primary: true },
      { id: "n2", role: "SECONDARY", region: "eu-west-1", lag: "11 ms" },
      { id: "n3", role: "SECONDARY", region: "us-east-1", lag: "74 ms" },
    ],
  },
  serverless: {
    title: { zh: "弹性无服务器", en: "Serverless" },
    headline: {
      zh: "按文档读写单元自动伸缩，闲时零浪费。",
      en: "Auto-scaling document compute that breathes with traffic.",
    },
    desc: {
      zh: "无需预估分片容量，突发流量自动拉起只读计算副本并保持严格一致的 JSON Schema 校验。",
      en: "Eliminate capacity guesswork with elastic read replicas and strict JSON Schema validation.",
    },
    opsSec: "11,240/s",
    p95: "6.1 ms",
    storage: "248 GB Elastic",
    nodes: [
      { id: "n1", role: "PRIMARY", region: "ap-northeast-1", lag: "0 ms", primary: true },
      { id: "n2", role: "READ-POOL", region: "ap-southeast-1", lag: "19 ms" },
      { id: "n3", role: "ARCHIVE", region: "ap-northeast-2", lag: "32 ms" },
    ],
  },
  vector: {
    title: { zh: "向量检索节点", en: "Vector Search" },
    headline: {
      zh: "在同一文档库内统一运行业务过滤与 HNSW 向量召回。",
      en: "Unify operational filters and HNSW vector recall in one engine.",
    },
    desc: {
      zh: "避免外部向量库双写漂移，在 $vectorSearch 阶段直接联合元数据索引完成混合召回。",
      en: "Avoid external vector sync drift by running pre-filtered $vectorSearch right beside live documents.",
    },
    opsSec: "18,650/s",
    p95: "4.8 ms",
    storage: "612 GB + HNSW",
    nodes: [
      { id: "n1", role: "PRIMARY", region: "us-west-2", lag: "0 ms", primary: true },
      { id: "n2", role: "VECTOR-01", region: "us-west-2", lag: "6 ms" },
      { id: "n3", role: "VECTOR-02", region: "us-east-1", lag: "42 ms" },
    ],
  },
};

export default function MongoDbLeafyGreenLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<ClusterTier>("dedicated");
  const [activeNodeId, setActiveNodeId] = React.useState("n1");
  const [failoverSim, setFailoverSim] = React.useState(false);

  const spec = TIER_SPECS[tier];
  const activeNode = spec.nodes.find((n) => n.id === activeNodeId) ?? spec.nodes[0];

  const handleTier = (next: ClusterTier) => {
    setTier(next);
    setActiveNodeId("n1");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top CanopyDoc Navigation Bar */}
        <header
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
            borderRadius: "var(--lfg-radius-md)",
            boxShadow: "var(--lfg-shadow-card)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <CanopyBracketMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="lfg-serif text-base font-semibold">
                  {isZh ? "翠冠文档库 · CanopyDoc Cloud" : "CanopyDoc Cloud"}
                </span>
                <LfgBadge tone="spring" dot pulse>
                  CLUSTER LIVE
                </LfgBadge>
              </div>
              <p style={{ color: "var(--lfg-ink-muted)" }} className="truncate text-[11px]">
                {isZh
                  ? "深林岩蓝分布式文档引擎 · 副本集与混合向量检索"
                  : "Forest-slate distributed document engine · replica sets & hybrid vector search"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(["dedicated", "serverless", "vector"] as const).map((t) => (
              <LfgBadge
                key={t}
                tone={tier === t ? "spring" : "neutral"}
                interactive
                selected={tier === t}
                onClick={() => handleTier(t)}
              >
                {TIER_SPECS[t].title[isZh ? "zh" : "en"]}
              </LfgBadge>
            ))}
          </div>
        </header>

        {/* Editorial Serif Hero & Interactive Replica Topology */}
        <div className="grid gap-4 lg:grid-cols-12">
          <section
            style={{
              backgroundColor: "var(--lfg-surface)",
              borderColor: "var(--lfg-border)",
              borderRadius: "var(--lfg-radius-lg)",
              boxShadow: "var(--lfg-shadow-elevated)",
            }}
            className="lfg-panel-in flex min-w-0 flex-col justify-between gap-5 border p-5 sm:p-6 lg:col-span-7"
          >
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <LfgBadge tone="spring">{spec.title[isZh ? "zh" : "en"]}</LfgBadge>
                <LfgBadge tone="purple">BSON v7.2</LfgBadge>
              </div>

              <h1 className="lfg-serif text-2xl leading-[1.15] font-semibold tracking-[-0.02em] sm:text-3xl">
                {spec.headline[isZh ? "zh" : "en"]}
              </h1>

              <p style={{ color: "var(--lfg-ink-secondary)" }} className="text-sm leading-relaxed">
                {spec.desc[isZh ? "zh" : "en"]}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: isZh ? "峰值吞吐" : "Throughput", value: spec.opsSec },
                { label: isZh ? "读取延迟 p95" : "Read p95", value: spec.p95 },
                { label: isZh ? "引擎存储" : "Storage", value: spec.storage },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    backgroundColor: "var(--lfg-surface-code)",
                    borderColor: "var(--lfg-border)",
                    borderRadius: "var(--lfg-radius-sm)",
                  }}
                  className="min-w-0 border p-3"
                >
                  <div style={{ color: "var(--lfg-ink-muted)" }} className="truncate text-[11px]">
                    {m.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lfg-font-mono)", color: "var(--lfg-spring-ink)" }}
                    className="lfg-tabular mt-1 truncate text-sm font-semibold sm:text-base"
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <LfgButton
                variant="spring"
                loading={failoverSim}
                onClick={() => {
                  setFailoverSim(true);
                  window.setTimeout(() => setFailoverSim(false), 480);
                }}
              >
                {!failoverSim && <LfgIcon icon={Play} size="sm" />}
                {isZh ? "演练主从切换" : "Test Failover"}
              </LfgButton>
              <LfgButton variant="forest" onClick={() => handleTier("vector")}>
                <LfgIcon icon={Sparkles} size="sm" />
                {isZh ? "查看向量检索" : "Inspect Vector Tier"}
              </LfgButton>
            </div>
          </section>

          {/* Right: 3-Node Replica Set Interactive Topology */}
          <LfgCard
            title={isZh ? "三节点副本集实时拓扑" : "3-Node Replica Set Topology"}
            serifTitle
            right={
              <LfgBadge tone="spring" dot pulse>
                {activeNode.role}
              </LfgBadge>
            }
            className="lg:col-span-5"
            bodyClassName="space-y-3.5 p-4"
          >
            <div
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-sm)",
              }}
              className="border p-3"
            >
              <svg
                viewBox="0 0 260 132"
                className="h-32 w-full"
                role="img"
                aria-label="Replica set topology"
              >
                <line
                  x1="130"
                  y1="34"
                  x2="58"
                  y2="100"
                  stroke="var(--lfg-spring-ink)"
                  strokeWidth="1.5"
                />
                <line
                  x1="130"
                  y1="34"
                  x2="202"
                  y2="100"
                  stroke="var(--lfg-blue-ink)"
                  strokeWidth="1.5"
                />
                <line
                  x1="58"
                  y1="100"
                  x2="202"
                  y2="100"
                  stroke="var(--lfg-border-strong)"
                  strokeWidth="1.2"
                  strokeDasharray="4 3"
                />
                {[
                  { node: spec.nodes[0], x: 130, y: 34 },
                  { node: spec.nodes[1], x: 58, y: 100 },
                  { node: spec.nodes[2], x: 202, y: 100 },
                ].map(({ node, x, y }) => {
                  const sel = node.id === activeNode.id;
                  return (
                    <g
                      key={node.id}
                      onClick={() => setActiveNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={x - 46}
                        y={y - 18}
                        width="92"
                        height="36"
                        rx="6"
                        fill={sel ? "var(--lfg-surface-elevated)" : "var(--lfg-surface)"}
                        stroke={
                          node.primary
                            ? "var(--lfg-spring)"
                            : sel
                              ? "var(--lfg-blue)"
                              : "var(--lfg-border-strong)"
                        }
                        strokeWidth={sel ? "2" : "1.2"}
                      />
                      <text
                        x={x}
                        y={y - 1}
                        textAnchor="middle"
                        fill={node.primary ? "var(--lfg-spring-ink)" : "var(--lfg-ink)"}
                        fontSize="8.5"
                        fontWeight="700"
                        fontFamily="var(--lfg-font-mono)"
                      >
                        {node.role}
                      </text>
                      <text
                        x={x}
                        y={y + 11}
                        textAnchor="middle"
                        fill="var(--lfg-ink-muted)"
                        fontSize="7.5"
                        fontFamily="var(--lfg-font-mono)"
                      >
                        {node.region}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {spec.nodes.map((n) => (
                <LfgBadge
                  key={n.id}
                  tone={n.primary ? "spring" : "blue"}
                  interactive
                  selected={n.id === activeNode.id}
                  onClick={() => setActiveNodeId(n.id)}
                >
                  {n.region}
                </LfgBadge>
              ))}
            </div>

            <LfgCallout tone="spring" title={`${activeNode.role} · ${activeNode.region}`}>
              {isZh
                ? `复制延迟 ${activeNode.lag} · Oplog 窗口 48h · TLS 1.3 端到端加密已启用。`
                : `Replication lag ${activeNode.lag} · 48h oplog window · TLS 1.3 enforced.`}
            </LfgCallout>
          </LfgCard>
        </div>

        {/* Bottom 3-Pillar Architecture Strip */}
        <div
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
            borderRadius: "var(--lfg-radius-md)",
            boxShadow: "var(--lfg-shadow-card)",
          }}
          className="grid gap-4 border p-4 sm:grid-cols-3"
        >
          {[
            {
              icon: Database,
              title: isZh ? "灵活文档与强模式校验" : "Flexible BSON + Schema Rules",
              desc: isZh
                ? "原生嵌套文档模型搭配按集合配置的 JSON Schema 严格守卫。"
                : "Native nested documents paired with collection-level JSON Schema validators.",
            },
            {
              icon: Globe,
              title: isZh ? "跨区低延迟读写隔离" : "Multi-Region Read Isolation",
              desc: isZh
                ? "将分析型聚合自动路由至就近只读节点，保障主库写延迟平稳。"
                : "Route analytical aggregations to local secondaries without touching primary writes.",
            },
            {
              icon: Cpu,
              title: isZh ? "统一向量与全文检索引擎" : "Unified Vector & Lexical Search",
              desc: isZh
                ? "同一条 $vectorSearch 管道即可融合语义向量与结构化过滤条件。"
                : "Combine HNSW embeddings and structured metadata filters in one pipeline.",
            },
          ].map((item) => (
            <div key={item.title} className="flex min-w-0 items-start gap-2.5">
              <span
                style={{
                  backgroundColor: "var(--lfg-spring-soft)",
                  color: "var(--lfg-spring-ink)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
              >
                <LfgIcon icon={item.icon} size="sm" />
              </span>
              <div className="min-w-0">
                <div className="text-xs font-semibold">{item.title}</div>
                <p style={{ color: "var(--lfg-ink-muted)" }} className="mt-0.5 text-[11px]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{ color: "var(--lfg-ink-muted)", fontFamily: "var(--lfg-font-mono)" }}
          className="flex items-center justify-between px-1 text-[10px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <LfgIcon icon={Layers} size="xs" />
            CANOPYDOC-CLOUD · WIRED-ENGINE 7.2
          </span>
          <span>FOREST-SLATE #001E2B</span>
        </div>
      </div>
    </div>
  );
}
