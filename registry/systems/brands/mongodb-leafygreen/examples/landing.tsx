import {
  Activity,
  ArrowRight,
  Check,
  Cloud,
  Compass,
  Copy,
  Cpu,
  Database,
  Globe,
  Layers,
  Play,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AtlasDocumentMark,
  LfgBadge,
  LfgButton,
  LfgIcon,
  LfgSegmentedControl,
} from "../primitives";

type HeroTab = "bson" | "vector" | "multicloud";

interface HeroSnippet {
  label: { zh: string; en: string };
  file: string;
  tag: string;
  latency: string;
  code: string;
  result: string;
}

const HERO_SNIPPETS: Record<HeroTab, HeroSnippet> = {
  bson: {
    label: { zh: "BSON 文档模型", en: "BSON Document" },
    file: "commerce.orders.insertOne",
    tag: "ACID · Schema v7",
    latency: "2.4 ms",
    code: `db.orders.insertOne({
  _id: ObjectId("673a91e4f02b8c0014a7"),
  tenant: "eu-retail-04",
  currency: "EUR",
  items: [
    { sku: "NVME-4TB", qty: 2, unitCents: 28900 },
    { sku: "NIC-100G", qty: 1, unitCents: 44000 }
  ],
  shipping: { region: "eu-central-1", priority: "express" },
  createdAt: ISODate("2026-11-24T03:18:00Z")
});`,
    result: `{ acknowledged: true, insertedId: ObjectId("673a91e4f02b8c0014a7"), writeConcern: "majority" }`,
  },
  vector: {
    label: { zh: "$vectorSearch", en: "$vectorSearch" },
    file: "catalog.embeddings.aggregate",
    tag: "HNSW · 1536d",
    latency: "4.1 ms",
    code: `db.catalog_embeddings.aggregate([
  {
    $vectorSearch: {
      index: "hnsw_cosine_v3",
      path: "embedding",
      queryVector: [0.021, -0.148, 0.392, /* ...1536 dims */],
      filter: { inStock: true, region: "eu-central" },
      numCandidates: 120,
      limit: 5
    }
  },
  { $project: { sku: 1, title: 1, score: { $meta: "vectorSearchScore" } } }
]);`,
    result: `5 documents matched · Recall@5 99.1% · top score 0.964 (pre-filtered)`,
  },
  multicloud: {
    label: { zh: "多云全局集群", en: "Multi-Cloud" },
    file: "atlas.cluster.config.json",
    tag: "AWS + GCP + Azure",
    latency: "99.995% SLA",
    code: `{
  "clusterName": "atlas-global-prod",
  "clusterType": "GEOSHARDED",
  "replicationSpecs": [
    { "provider": "AWS",   "region": "US_EAST_1",      "priority": 7, "nodes": 3 },
    { "provider": "GCP",   "region": "EUROPE_WEST_3",  "priority": 6, "nodes": 2 },
    { "provider": "AZURE", "region": "JAPAN_EAST",     "priority": 5, "nodes": 2 }
  ]
}`,
    result: `Global Writes active · 0ms local read routing across 3 cloud providers`,
  },
};

interface CloudNode {
  id: string;
  provider: "AWS" | "GCP" | "Azure";
  region: string;
  city: { zh: string; en: string };
  role: "PRIMARY" | "ELECTABLE" | "READ-ONLY";
  lag: string;
  iops: string;
  x: number;
  y: number;
}

const INITIAL_NODES: CloudNode[] = [
  {
    id: "aws",
    provider: "AWS",
    region: "us-east-1",
    city: { zh: "弗吉尼亚北部", en: "N. Virginia" },
    role: "PRIMARY",
    lag: "0 ms",
    iops: "24,400 IOPS",
    x: 112,
    y: 44,
  },
  {
    id: "gcp",
    provider: "GCP",
    region: "europe-west3",
    city: { zh: "法兰克福", en: "Frankfurt" },
    role: "ELECTABLE",
    lag: "14 ms",
    iops: "18,120 IOPS",
    x: 274,
    y: 126,
  },
  {
    id: "azure",
    provider: "Azure",
    region: "japaneast",
    city: { zh: "东京东部", en: "Tokyo East" },
    role: "READ-ONLY",
    lag: "38 ms",
    iops: "12,680 IOPS",
    x: 428,
    y: 58,
  },
];

export default function MongoDbLeafyGreenLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [heroTab, setHeroTab] = React.useState<HeroTab>("vector");
  const [nodes, setNodes] = React.useState<CloudNode[]>(INITIAL_NODES);
  const [selectedNodeId, setSelectedNodeId] = React.useState("aws");
  const [electing, setElecting] = React.useState(false);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const activeSnippet = HERO_SNIPPETS[heroTab];
  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const handleStepDown = () => {
    setElecting(true);
    window.setTimeout(() => {
      setNodes((prev) => {
        const curPrimaryIdx = prev.findIndex((n) => n.role === "PRIMARY");
        const nextPrimaryIdx = curPrimaryIdx === 0 ? 1 : 0;
        const nextNodes = prev.map((n, idx) => ({
          ...n,
          role:
            idx === nextPrimaryIdx
              ? ("PRIMARY" as const)
              : idx === 2
                ? ("READ-ONLY" as const)
                : ("ELECTABLE" as const),
          lag: idx === nextPrimaryIdx ? "0 ms" : idx === 2 ? "34 ms" : "12 ms",
        }));
        setSelectedNodeId(nextNodes[nextPrimaryIdx].id);
        return nextNodes;
      });
      setElecting(false);
    }, 450);
  };

  const handleCopyCli = () => {
    const cmd = "atlas deployments setup atlas-local --type local";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1200);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Edge-to-Edge Atlas Platform Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2.5">
              <AtlasDocumentMark className="h-7 w-7" />
              <span className="lfg-serif text-base font-semibold tracking-[-0.02em]">
                {isZh ? "Atlas 数据平台" : "Atlas Data Platform"}
              </span>
            </div>
            <nav
              aria-label="Primary navigation"
              style={{ color: "var(--lfg-ink-secondary)" }}
              className="hidden items-center gap-5 text-xs font-medium md:flex"
            >
              <a href="#products" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "产品矩阵" : "Products"}
              </a>
              <a href="#atlas" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "Atlas 云数据库" : "Atlas Cloud"}
              </a>
              <a href="#vector" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "向量检索" : "Vector Search"}
              </a>
              <a href="#docs" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "开发者文档" : "Docs"}
              </a>
              <a href="#pricing" onClick={(e) => e.preventDefault()} className="hover:opacity-80">
                {isZh ? "定价" : "Pricing"}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <LfgButton variant="ghost" size="sm">
              {isZh ? "登录" : "Sign In"}
            </LfgButton>
            <LfgButton variant="primary" size="sm">
              <span>{isZh ? "免费启动 Atlas" : "Try Free"}</span>
              <LfgIcon icon={ArrowRight} size="xs" />
            </LfgButton>
          </div>
        </div>
      </header>

      {/* Editorial Value-Serif Hero Split with Forest-Slate Live Terminal */}
      <section
        style={{
          borderColor: "var(--lfg-divider)",
        }}
        className="border-b px-4 pt-10 pb-12 sm:px-6 sm:pt-14 lg:px-8"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2">
              <LfgBadge tone="spring" dot pulse>
                {isZh ? "Atlas 8.0 · 向量与流处理引擎" : "Atlas 8.0 · Vector & Streams"}
              </LfgBadge>
            </div>

            <h1 className="lfg-serif text-3xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-4xl lg:text-[42px]">
              {isZh ? (
                <>
                  用面向开发者的
                  <span style={{ color: "var(--lfg-spring-ink)" }}>文档数据模型</span>
                  ，更快构建 AI 应用。
                </>
              ) : (
                <>
                  Build faster with the{" "}
                  <span style={{ color: "var(--lfg-spring-ink)" }}>
                    developer data platform
                  </span>{" "}
                  made for modern apps.
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--lfg-ink-secondary)" }}
              className="text-sm leading-relaxed sm:text-[15px]"
            >
              {isZh
                ? "在同一个全球分布式文档数据库内统一业务事务、HNSW 向量召回、全文检索与实时流处理，无需拼接脆弱的数据同步管道。"
                : "Unify operational transactions, pre-filtered HNSW vector search, full-text indexing, and real-time stream processing inside one multi-cloud document engine."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <LfgButton variant="primary" size="lg">
                <LfgIcon icon={Database} size="sm" />
                <span>{isZh ? "部署免费集群" : "Start Free Cluster"}</span>
              </LfgButton>
              <LfgButton variant="default" size="lg" onClick={handleCopyCli}>
                <LfgIcon icon={copiedCmd ? Check : Copy} size="sm" />
                <span className="lfg-mono text-xs">
                  {copiedCmd
                    ? isZh
                      ? "已复制 CLI 命令"
                      : "Copied CLI Command"
                    : "atlas deployments setup"}
                </span>
              </LfgButton>
            </div>

            <div
              style={{ borderColor: "var(--lfg-divider)" }}
              className="grid grid-cols-3 gap-4 border-t pt-4"
            >
              {[
                { val: "115+", label: isZh ? "全球云区域" : "Cloud Regions" },
                { val: "99.995%", label: isZh ? "多云高可用 SLA" : "Multi-Cloud SLA" },
                { val: "< 4ms", label: isZh ? "p95 索引读取" : "p95 Index Read" },
              ].map((m) => (
                <div key={m.label} className="min-w-0">
                  <div
                    style={{ color: "var(--lfg-spring-ink)" }}
                    className="lfg-mono lfg-tabular text-base font-bold sm:text-lg"
                  >
                    {m.val}
                  </div>
                  <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[11px]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Forest-Slate BSON / $vectorSearch / Multi-Cloud Terminal */}
          <div className="min-w-0 lg:col-span-7">
            <div
              style={{
                backgroundColor: "#001e2b",
                borderColor: "#3d4f58",
                borderRadius: "var(--lfg-radius-lg)",
                boxShadow: "var(--lfg-shadow-elevated)",
                color: "#f9fbfa",
              }}
              className="overflow-hidden border"
            >
              {/* Terminal Top Switcher */}
              <div
                style={{ backgroundColor: "#112733", borderColor: "#2a3e49" }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["bson", "vector", "multicloud"] as const).map((t) => {
                    const active = heroTab === t;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setHeroTab(t)}
                        style={{
                          backgroundColor: active ? "#00ed64" : "#1c2d38",
                          color: active ? "#001e2b" : "#c1c7c6",
                          borderRadius: "var(--lfg-radius-sm)",
                        }}
                        className="lfg-btn-motion lfg-focus-ring cursor-pointer px-2.5 py-1 text-xs font-semibold"
                      >
                        {HERO_SNIPPETS[t].label[isZh ? "zh" : "en"]}
                      </button>
                    );
                  })}
                </div>
                <span style={{ color: "#9fb1ad" }} className="lfg-mono text-[11px]">
                  {activeSnippet.file}
                </span>
              </div>

              {/* Code Viewport */}
              <div className="overflow-x-auto bg-[#081822] p-4 sm:p-5">
                <pre
                  style={{ fontFamily: "var(--lfg-font-mono)", color: "#e3fcf7" }}
                  className="text-xs leading-relaxed"
                >
                  {activeSnippet.code}
                </pre>
              </div>

              {/* Terminal Status Footer */}
              <div
                style={{ backgroundColor: "#112733", borderColor: "#2a3e49" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2 text-xs">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#00ed64]" />
                  <span style={{ color: "#c1c7c6" }} className="lfg-mono truncate text-[11px]">
                    {activeSnippet.result}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span
                    style={{
                      backgroundColor: "#00684a",
                      color: "#ffffff",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="lfg-mono px-2 py-0.5 text-[10px] font-semibold"
                  >
                    {activeSnippet.tag}
                  </span>
                  <span
                    style={{ color: "#00ed64" }}
                    className="lfg-mono lfg-tabular text-[11px] font-semibold"
                  >
                    {activeSnippet.latency}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Multi-Cloud Replica Topology (AWS / GCP / Azure) */}
      <section id="atlas" className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <div
                style={{ color: "var(--lfg-spring-ink)" }}
                className="lfg-mono text-[11px] font-semibold tracking-wider uppercase"
              >
                {isZh ? "跨云高可用架构" : "MULTI-CLOUD REPLICA TOPOLOGY"}
              </div>
              <h2 className="lfg-serif text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                {isZh
                  ? "横跨 AWS、GCP 与 Azure 的零停机副本集"
                  : "Zero-downtime replica sets spanning AWS, GCP, and Azure"}
              </h2>
            </div>

            <LfgButton variant="forest" size="sm" loading={electing} onClick={handleStepDown}>
              {!electing ? <LfgIcon icon={Play} size="xs" /> : null}
              <span>{isZh ? "演练主节点故障切换" : "Simulate Primary Election"}</span>
            </LfgButton>
          </div>

          <div
            style={{
              backgroundColor: "var(--lfg-surface)",
              borderColor: "var(--lfg-border)",
              borderRadius: "var(--lfg-radius-md)",
              boxShadow: "var(--lfg-shadow-card)",
            }}
            className="grid gap-0 overflow-hidden border lg:grid-cols-12"
          >
            {/* SVG Topology Map */}
            <div
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-divider)",
              }}
              className="border-b p-4 sm:p-6 lg:col-span-8 lg:border-r lg:border-b-0"
            >
              <svg
                viewBox="0 0 540 176"
                className="h-44 w-full sm:h-48"
                role="img"
                aria-label="Multi-cloud replica set topology across AWS, GCP, and Azure"
              >
                {/* Replication mesh paths */}
                <path
                  d="M 112 44 Q 190 95 274 126"
                  fill="none"
                  stroke="var(--lfg-spring-ink)"
                  strokeWidth="1.8"
                />
                <path
                  d="M 112 44 Q 270 18 428 58"
                  fill="none"
                  stroke="var(--lfg-blue)"
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
                <path
                  d="M 274 126 Q 360 110 428 58"
                  fill="none"
                  stroke="var(--lfg-border-strong)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />

                {nodes.map((node) => {
                  const isSel = node.id === selectedNode.id;
                  const isPrimary = node.role === "PRIMARY";
                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        x={node.x - 74}
                        y={node.y - 26}
                        width="148"
                        height="52"
                        rx="8"
                        fill={isSel ? "var(--lfg-surface-elevated)" : "var(--lfg-surface)"}
                        stroke={
                          isPrimary
                            ? "var(--lfg-spring)"
                            : isSel
                              ? "var(--lfg-blue)"
                              : "var(--lfg-border-strong)"
                        }
                        strokeWidth={isSel ? "2" : "1.2"}
                      />
                      <circle
                        cx={node.x - 58}
                        cy={node.y - 8}
                        r="4"
                        fill={isPrimary ? "var(--lfg-spring)" : "var(--lfg-blue)"}
                      />
                      <text
                        x={node.x - 48}
                        y={node.y - 4}
                        fill={isPrimary ? "var(--lfg-spring-ink)" : "var(--lfg-ink)"}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="var(--lfg-font-mono)"
                      >
                        {node.provider} · {node.role}
                      </text>
                      <text
                        x={node.x - 58}
                        y={node.y + 13}
                        fill="var(--lfg-ink-muted)"
                        fontSize="9"
                        fontFamily="var(--lfg-font-mono)"
                      >
                        {node.region} ({node.lag})
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Selected Cloud Node Inspector */}
            <div className="flex flex-col justify-between gap-4 p-5 lg:col-span-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <LfgBadge
                    tone={selectedNode.role === "PRIMARY" ? "spring" : "blue"}
                    dot
                    pulse={selectedNode.role === "PRIMARY"}
                  >
                    {selectedNode.role}
                  </LfgBadge>
                  <span
                    style={{ color: "var(--lfg-ink-muted)" }}
                    className="lfg-mono text-xs font-semibold"
                  >
                    {selectedNode.provider}
                  </span>
                </div>

                <div>
                  <h3 className="lfg-serif text-lg font-semibold">
                    {selectedNode.city[isZh ? "zh" : "en"]} ({selectedNode.region})
                  </h3>
                  <p
                    style={{ color: "var(--lfg-ink-secondary)" }}
                    className="mt-1 text-xs leading-relaxed"
                  >
                    {selectedNode.role === "PRIMARY"
                      ? isZh
                        ? "当前主写节点，承载强一致写入与 Oplog 流式复制广播，支持自动选举无缝切换。"
                        : "Active primary handling majority writes and streaming oplog entries to cross-cloud secondaries."
                      : isZh
                        ? "跨云只读/可选举副本，为当地用户提供低延迟就近读与区域灾备接管能力。"
                        : "Cross-cloud replica serving low-latency local analytical reads and regional failover."}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-code)",
                      borderColor: "var(--lfg-border)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[10px]">
                      {isZh ? "复制延迟" : "Oplog Lag"}
                    </div>
                    <div className="lfg-mono lfg-tabular mt-0.5 text-sm font-semibold">
                      {selectedNode.lag}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-code)",
                      borderColor: "var(--lfg-border)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <div style={{ color: "var(--lfg-ink-muted)" }} className="text-[10px]">
                      {isZh ? "持续吞吐" : "Sustained IOPS"}
                    </div>
                    <div className="lfg-mono lfg-tabular mt-0.5 text-sm font-semibold">
                      {selectedNode.iops}
                    </div>
                  </div>
                </div>
              </div>

              <LfgSegmentedControl
                value={selectedNode.id}
                onChange={setSelectedNodeId}
                ariaLabel="Cloud region nodes"
                options={nodes.map((n) => ({ value: n.id, label: `${n.provider} ${n.region}` }))}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Developer Capability Bento */}
      <section id="products" className="px-4 pt-2 pb-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div className="space-y-1">
            <div
              style={{ color: "var(--lfg-spring-ink)" }}
              className="lfg-mono text-[11px] font-semibold tracking-wider uppercase"
            >
              {isZh ? "统一开发者能力矩阵" : "UNIFIED DEVELOPER PLATFORM"}
            </div>
            <h2 className="lfg-serif text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              {isZh
                ? "从灵活文档到实时流处理与向量 AI，一套查询语言全覆盖"
                : "One query API from operational documents to vector AI and streams"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-12">
            {/* Large Bento Card 1: Document Model */}
            <article
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="flex flex-col justify-between gap-4 border p-5 md:col-span-7"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--lfg-surface-green)",
                      color: "var(--lfg-spring-ink)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <LfgIcon icon={Database} size="md" />
                  </span>
                  <LfgBadge tone="spring">JSON / BSON</LfgBadge>
                </div>
                <h3 className="lfg-serif text-xl font-semibold">
                  {isZh ? "文档数据模型 (Document Model)" : "Document Model"}
                </h3>
                <p
                  style={{ color: "var(--lfg-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "数据结构与应用程序对象天然对齐，支持多文档 ACID 事务、在线 Schema 演进与复合 B-Tree 索引，告别复杂跨表 JOIN。"
                    : "Store data the way your application objects work—complete with multi-document ACID transactions, live schema validation, and compound indexes."}
                </p>
              </div>
              <div
                style={{
                  backgroundColor: "var(--lfg-surface-code)",
                  borderColor: "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[11px]"
              >
                <span className="lfg-mono" style={{ color: "var(--lfg-spring-ink)" }}>
                  {`{ tenantId: 1, "items.sku": 1 }`}
                </span>
                <span style={{ color: "var(--lfg-ink-muted)" }} className="lfg-mono">
                  IXSCAN · 0 table joins
                </span>
              </div>
            </article>

            {/* Bento Card 2: Atlas Vector Search */}
            <article
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="flex flex-col justify-between gap-4 border p-5 md:col-span-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--lfg-purple-soft)",
                      color: "var(--lfg-purple-ink)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <LfgIcon icon={Sparkles} size="md" />
                  </span>
                  <LfgBadge tone="purple">RAG · HNSW</LfgBadge>
                </div>
                <h3 className="lfg-serif text-xl font-semibold">
                  {isZh ? "Atlas 向量检索" : "Atlas Vector Search"}
                </h3>
                <p
                  style={{ color: "var(--lfg-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "在业务文档旁直接托管高维向量索引，使用预过滤 $vectorSearch 消除外部向量库双写同步延迟。"
                    : "Index high-dimensional embeddings alongside operational records and execute pre-filtered $vectorSearch with zero dual-write sync drift."}
                </p>
              </div>
              <div className="space-y-1.5">
                {[
                  { doc: "kb_architecture_v4", score: 96 },
                  { doc: "vector_quantization", score: 92 },
                ].map((hit) => (
                  <div key={hit.doc} className="flex items-center gap-2 text-[11px]">
                    <span className="lfg-mono w-32 truncate">{hit.doc}</span>
                    <div
                      style={{
                        backgroundColor: "var(--lfg-surface-elevated)",
                        borderRadius: "var(--lfg-radius-pill)",
                      }}
                      className="h-1.5 flex-1 overflow-hidden"
                    >
                      <div
                        style={{ width: `${hit.score}%`, backgroundColor: "var(--lfg-purple)" }}
                        className="h-full"
                      />
                    </div>
                    <span
                      className="lfg-mono lfg-tabular"
                      style={{ color: "var(--lfg-purple-ink)" }}
                    >
                      0.{hit.score}
                    </span>
                  </div>
                ))}
              </div>
            </article>

            {/* Bento Card 3: Stream Processing */}
            <article
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="flex flex-col justify-between gap-4 border p-5 md:col-span-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--lfg-blue-soft)",
                      color: "var(--lfg-blue-ink)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <LfgIcon icon={Activity} size="md" />
                  </span>
                  <LfgBadge tone="blue">Kafka + Change Streams</LfgBadge>
                </div>
                <h3 className="lfg-serif text-xl font-semibold">
                  {isZh ? "实时流处理 (Stream Processing)" : "Stream Processing"}
                </h3>
                <p
                  style={{ color: "var(--lfg-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "用熟悉的聚合管道语法持续消费 Kafka 与 Change Streams 事件，在滑动时间窗内完成异常检测与物化视图写回。"
                    : "Process high-velocity Kafka and Change Streams events using standard aggregation stages with tumbling windows and continuous materialized views."}
                </p>
              </div>
              <div
                className="flex items-center gap-2 text-[11px]"
                style={{ color: "var(--lfg-blue-ink)" }}
              >
                <LfgIcon icon={Zap} size="xs" />
                <span className="lfg-mono">142,000 events/sec · $tumblingWindow</span>
              </div>
            </article>

            {/* Bento Card 4: MongoDB Compass */}
            <article
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="flex flex-col justify-between gap-4 border p-5 md:col-span-7"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--lfg-surface-green)",
                      color: "var(--lfg-spring-ink)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <LfgIcon icon={Compass} size="md" />
                  </span>
                  <LfgBadge tone="neutral">Desktop GUI + mongosh</LfgBadge>
                </div>
                <h3 className="lfg-serif text-xl font-semibold">
                  {isZh ? "Compass 可视化工作台" : "Compass Visual Studio"}
                </h3>
                <p
                  style={{ color: "var(--lfg-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh
                    ? "可视化浏览 BSON 文档结构分布、交互式编排多阶段聚合管道、审查 explain() 索引命中并一键导出 Node.js / Python / Go 代码。"
                    : "Inspect BSON schema distributions visually, compose multi-stage aggregation pipelines interactively, audit explain() plans, and export driver code in one click."}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { icon: Layers, text: isZh ? "Schema 分布剖析" : "Schema Sampling" },
                  { icon: Terminal, text: isZh ? "内置 mongosh" : "Embedded mongosh" },
                  { icon: Cpu, text: isZh ? "Explain 性能剖析" : "Visual Explain" },
                  { icon: Cloud, text: isZh ? "多云集群直连" : "Direct SRV Connect" },
                ].map((chip) => (
                  <span
                    key={chip.text}
                    style={{
                      backgroundColor: "var(--lfg-surface-elevated)",
                      borderColor: "var(--lfg-border)",
                      color: "var(--lfg-ink-secondary)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium"
                  >
                    <LfgIcon icon={chip.icon} size="xs" />
                    <span>{chip.text}</span>
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Full Multi-Column Developer Platform Footer */}
      <footer
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="border-t px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <AtlasDocumentMark className="h-7 w-7" />
                <span className="lfg-serif text-base font-semibold">
                  {isZh ? "Atlas 开发者数据平台" : "Atlas Developer Data Platform"}
                </span>
              </div>
              <p
                style={{ color: "var(--lfg-ink-muted)" }}
                className="max-w-xs text-xs leading-relaxed"
              >
                {isZh
                  ? "专为高弹性文档存储、混合向量检索与多云高可用集群构建的现代数据基础设施。"
                  : "Modern multi-cloud data infrastructure engineered for flexible documents, hybrid vector search, and global resilience."}
              </p>
              <div className="flex items-center gap-2">
                <LfgBadge tone="spring" dot>
                  {isZh ? "全球集群运行正常" : "All Regions Operational"}
                </LfgBadge>
              </div>
            </div>

            {[
              {
                heading: isZh ? "核心产品" : "Products",
                links: isZh
                  ? ["Atlas 云数据库", "Vector Search", "Stream Processing", "Compass 桌面端"]
                  : ["Atlas Database", "Vector Search", "Stream Processing", "Compass GUI"],
              },
              {
                heading: isZh ? "开发者资源" : "Developers",
                links: isZh
                  ? ["聚合管道手册", "驱动 SDK 文档", "性能顾问指南", "Atlas CLI"]
                  : ["Aggregation Docs", "Driver SDKs", "Performance Advisor", "Atlas CLI"],
              },
              {
                heading: isZh ? "企业与安全" : "Security",
                links: isZh
                  ? ["PrivateLink 专线", "KMS 静态加密", "SOC 2 & ISO 27001", "多云 SLA 保障"]
                  : ["PrivateLink", "KMS Encryption", "SOC 2 & ISO 27001", "Global SLA"],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <div className="text-xs font-semibold">{col.heading}</div>
                <ul className="space-y-1.5">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#footer"
                        onClick={(e) => e.preventDefault()}
                        style={{ color: "var(--lfg-ink-muted)" }}
                        className="text-xs hover:underline"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--lfg-divider)", color: "var(--lfg-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-[11px]"
          >
            <span className="inline-flex items-center gap-1.5">
              <LfgIcon icon={Globe} size="xs" />
              <span>
                {isZh
                  ? "AWS · Google Cloud · Microsoft Azure 多云可用"
                  : "Available on AWS, Google Cloud, and Microsoft Azure"}
              </span>
            </span>
            <span className="lfg-mono">Engine 8.0 · WiredTiger · LeafyGreen UI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
