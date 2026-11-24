import {
  Activity,
  ChevronRight,
  Database,
  Gauge,
  Layers,
  Lock,
  Plus,
  Search,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  AtlasDocumentMark,
  LfgBadge,
  LfgBanner,
  LfgButton,
  LfgIcon,
  type LfgBadgeTone,
} from "../primitives";

type SidebarNavId = "deployments" | "vector" | "collections" | "triggers" | "advisor" | "network";

type IndexHealth = "all" | "optimal" | "vector" | "building" | "collscan";

interface CollectionRecord {
  id: string;
  db: string;
  name: string;
  region: string;
  docs: string;
  avgObjSize: string;
  storageSize: string;
  indexes: number;
  hitRatioPct: number;
  p95Ms: number;
  plan: "IXSCAN" | "VECTOR_HNSW" | "COLLSCAN";
  health: Exclude<IndexHealth, "all">;
  shardKey: string;
  indexDefs: string[];
  sampleBson: string;
  advisorNote: { zh: string; en: string };
}

const COLLECTIONS: CollectionRecord[] = [
  {
    id: "c1",
    db: "commerce",
    name: "orders_live",
    region: "eu-central-1",
    docs: "14,820,410",
    avgObjSize: "1.42 KB",
    storageSize: "48.2 GB",
    indexes: 6,
    hitRatioPct: 99.4,
    p95Ms: 2.9,
    plan: "IXSCAN",
    health: "optimal",
    shardKey: "{ tenantId: 1, orderId: 1 }",
    indexDefs: ["{ _id: 1 }", "{ tenantId: 1, createdAt: -1 }", "{ status: 1, region: 1 }"],
    sampleBson: `{
  "_id": ObjectId("673a91e4f02b8c0014a7"),
  "tenantId": "org_eu_04",
  "status": "CAPTURED",
  "totalCents": 101800,
  "itemsCount": 3,
  "createdAt": ISODate("2026-11-24T03:12:41Z")
}`,
    advisorNote: {
      zh: "全部热点读写均由复合索引覆盖，扫描键与返回文档几乎一一对应。",
      en: "All hot read paths use covered compound indexes with minimal keys examined per doc.",
    },
  },
  {
    id: "c2",
    db: "catalog",
    name: "embeddings_v3",
    region: "us-west-2",
    docs: "3,410,900",
    avgObjSize: "6.84 KB",
    storageSize: "61.8 GB",
    indexes: 4,
    hitRatioPct: 97.6,
    p95Ms: 4.3,
    plan: "VECTOR_HNSW",
    health: "vector",
    shardKey: "{ locale: 1, sku: 1 }",
    indexDefs: ["{ _id: 1 }", "hnsw_cosine_v3 (1536d, cosine)", "{ locale: 1, inStock: 1 }"],
    sampleBson: `{
  "_id": ObjectId("673a91e4f02b8c0018c2"),
  "sku": "VEC-CLOUD-902",
  "locale": "zh-CN",
  "inStock": true,
  "embedding": [0.0214, -0.1482, 0.3917, "...1533 more"]
}`,
    advisorNote: {
      zh: "1536 维 HNSW 向量索引运行在独立 Search Node 上，Recall@10 稳定在 98.4%。",
      en: "1536-dim HNSW vector index served on dedicated Search Nodes; Recall@10 steady at 98.4%.",
    },
  },
  {
    id: "c3",
    db: "telemetry",
    name: "iot_metrics",
    region: "ap-northeast-1",
    docs: "89,140,220",
    avgObjSize: "412 B",
    storageSize: "142.6 GB",
    indexes: 3,
    hitRatioPct: 81.2,
    p95Ms: 11.4,
    plan: "IXSCAN",
    health: "building",
    shardKey: "{ deviceId: 1, ts: 1 }",
    indexDefs: ["{ _id: 1 }", "{ deviceId: 1, ts: -1 }", "{ expireAt: 1 } (TTL 7d · 78%)"],
    sampleBson: `{
  "_id": ObjectId("673a91e4f02b8c0021f0"),
  "deviceId": "edge-gw-tokyo-19",
  "ts": ISODate("2026-11-24T03:17:58Z"),
  "tempC": 41.6,
  "packetLossPct": 0.02
}`,
    advisorNote: {
      zh: "正在从节点滚动构建 7 天 TTL 过期索引（78%），主节点写延迟未受影响。",
      en: "Rolling background build of 7-day TTL index at 78% on secondaries; zero write impact.",
    },
  },
  {
    id: "c4",
    db: "billing",
    name: "invoice_archive",
    region: "eu-west-1",
    docs: "2,190,040",
    avgObjSize: "2.15 KB",
    storageSize: "18.4 GB",
    indexes: 1,
    hitRatioPct: 42.8,
    p95Ms: 68.5,
    plan: "COLLSCAN",
    health: "collscan",
    shardKey: "{ accountId: 1 }",
    indexDefs: ["{ _id: 1 }"],
    sampleBson: `{
  "_id": ObjectId("673a91e4f02b8c0029d4"),
  "accountId": "acct_9941",
  "status": "OVERDUE",
  "issuedAt": ISODate("2026-10-18T00:00:00Z"),
  "amountUsd": 4280.0
}`,
    advisorNote: {
      zh: "Performance Advisor 捕获到 148 次/分钟的全表扫描，建议立即创建 { status: 1, issuedAt: -1 }。",
      en: "Performance Advisor captured 148 COLLSCANs/min; create { status: 1, issuedAt: -1 } immediately.",
    },
  },
];

function healthTone(h: Exclude<IndexHealth, "all">): LfgBadgeTone {
  if (h === "optimal") return "spring";
  if (h === "vector") return "purple";
  if (h === "building") return "blue";
  return "warn";
}

export default function MongoDbLeafyGreenWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navId, setNavId] = React.useState<SidebarNavId>("collections");
  const [query, setQuery] = React.useState("");
  const [healthFilter, setHealthFilter] = React.useState<IndexHealth>("all");
  const [selectedId, setSelectedId] = React.useState(COLLECTIONS[0].id);
  const [createdIndexes, setCreatedIndexes] = React.useState<string[]>([]);

  const sidebarItems: Array<{
    id: SidebarNavId;
    label: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    badge?: string;
    presetFilter?: IndexHealth;
  }> = [
    {
      id: "deployments",
      label: isZh ? "数据库部署" : "Database Deployments",
      icon: Database,
      badge: "M40",
      presetFilter: "all",
    },
    {
      id: "vector",
      label: isZh ? "搜索与向量检索" : "Search & Vector Search",
      icon: Sparkles,
      badge: "HNSW",
      presetFilter: "vector",
    },
    {
      id: "collections",
      label: isZh ? "集合与索引" : "Collections",
      icon: Layers,
      badge: String(COLLECTIONS.length),
      presetFilter: "all",
    },
    {
      id: "triggers",
      label: isZh ? "触发器与函数" : "Triggers",
      icon: Zap,
      badge: "12",
      presetFilter: "all",
    },
    {
      id: "advisor",
      label: isZh ? "性能顾问" : "Performance Advisor",
      icon: Gauge,
      badge: "1",
      presetFilter: "collscan",
    },
    {
      id: "network",
      label: isZh ? "网络访问" : "Network Access",
      icon: Lock,
      presetFilter: "all",
    },
  ];

  const handleNavClick = (item: (typeof sidebarItems)[number]) => {
    setNavId(item.id);
    if (item.presetFilter) {
      setHealthFilter(item.presetFilter);
    }
  };

  const filtered = COLLECTIONS.filter((c) => {
    const okHealth = healthFilter === "all" || c.health === healthFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      `${c.db}.${c.name}`.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.shardKey.toLowerCase().includes(q);
    return okHealth && okQuery;
  });

  const active = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const isIndexApplied = active ? createdIndexes.includes(active.id) : false;

  return (
    <div
      style={{
        backgroundColor: "var(--lfg-bg)",
        color: "var(--lfg-ink)",
        fontFamily: "var(--lfg-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Authentic Atlas Top Organization / Project Breadcrumb Bar */}
      <header
        style={{
          backgroundColor: "var(--lfg-surface)",
          borderColor: "var(--lfg-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6"
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs">
          <AtlasDocumentMark className="h-6 w-6" />
          <span className="font-semibold">Atlas</span>
          <span style={{ color: "var(--lfg-ink-muted)" }}>
            <LfgIcon icon={ChevronRight} size="xs" />
          </span>
          <span style={{ color: "var(--lfg-ink-secondary)" }} className="truncate font-medium">
            acme-data-org
          </span>
          <span style={{ color: "var(--lfg-ink-muted)" }}>
            <LfgIcon icon={ChevronRight} size="xs" />
          </span>
          <span
            style={{
              backgroundColor: "var(--lfg-surface-elevated)",
              borderColor: "var(--lfg-border)",
              borderRadius: "var(--lfg-radius-sm)",
            }}
            className="lfg-mono border px-2 py-0.5 text-[11px] font-semibold"
          >
            prod-commerce-eu
          </span>
          <LfgBadge tone="spring" dot pulse>
            Cluster0 · M40
          </LfgBadge>
        </div>

        <div className="flex items-center gap-2">
          <LfgButton variant="default" size="xs">
            <LfgIcon icon={Activity} size="xs" />
            <span>{isZh ? "实时指标" : "Metrics"}</span>
          </LfgButton>
          <LfgButton variant="primary" size="xs">
            <LfgIcon icon={Plus} size="xs" />
            <span>{isZh ? "创建集合" : "Create Collection"}</span>
          </LfgButton>
        </div>
      </header>

      {/* Main Atlas Shell: Left Sidebar Rail + Console Workspace */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Atlas Left Sidebar Navigation */}
        <aside
          aria-label="Atlas project navigation"
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
          }}
          className="shrink-0 border-b px-3 py-3 lg:w-60 lg:border-r lg:border-b-0 lg:py-4"
        >
          <div
            style={{ color: "var(--lfg-ink-muted)" }}
            className="mb-2 px-2.5 text-[10px] font-semibold tracking-wider uppercase"
          >
            {isZh ? "部署与数据服务" : "Deployment"}
          </div>
          <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {sidebarItems.map((item) => {
              const isCurrent = navId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  style={{
                    backgroundColor: isCurrent ? "var(--lfg-surface-green)" : "transparent",
                    color: isCurrent ? "var(--lfg-spring-ink)" : "var(--lfg-ink-secondary)",
                    borderLeftColor: isCurrent ? "var(--lfg-spring-ink)" : "transparent",
                    borderRadius: "var(--lfg-radius-sm)",
                  }}
                  className="lfg-btn-motion lfg-focus-ring flex shrink-0 cursor-pointer items-center justify-between gap-2 border-l-[3px] px-2.5 py-2 text-xs font-semibold whitespace-nowrap lg:w-full"
                >
                  <span className="flex items-center gap-2">
                    <LfgIcon icon={item.icon} size="sm" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge ? (
                    <span
                      style={{
                        backgroundColor: isCurrent
                          ? "var(--lfg-surface)"
                          : "var(--lfg-surface-elevated)",
                        color: isCurrent ? "var(--lfg-spring-ink)" : "var(--lfg-ink-muted)",
                        borderRadius: "var(--lfg-radius-pill)",
                      }}
                      className="lfg-mono lfg-tabular px-1.5 py-0.2 text-[10px]"
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Compact Cluster Health Footer inside Sidebar */}
          <div
            style={{
              backgroundColor: "var(--lfg-surface-code)",
              borderColor: "var(--lfg-border)",
              borderRadius: "var(--lfg-radius-sm)",
            }}
            className="mt-4 hidden space-y-1.5 border p-3 lg:block"
          >
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span>{isZh ? "副本集状态" : "Replica Set"}</span>
              <span className="lfg-mono" style={{ color: "var(--lfg-spring-ink)" }}>
                3/3 UP
              </span>
            </div>
            <div style={{ color: "var(--lfg-ink-muted)" }} className="lfg-mono text-[10px]">
              AWS eu-central-1 · v8.0.4
            </div>
            <div style={{ color: "var(--lfg-ink-muted)" }} className="lfg-mono text-[10px]">
              WiredTiger Cache: 99.1%
            </div>
          </div>
        </aside>

        {/* Main Console Area */}
        <main className="min-w-0 flex-1 space-y-4 p-4 sm:p-6">
          {/* Console Page Title & Telemetry Strip */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="min-w-0">
              <h1 className="lfg-serif text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                {isZh ? "集合与索引浏览器" : "Collections & Index Explorer"}
              </h1>
              <p style={{ color: "var(--lfg-ink-muted)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "审查各命名空间索引命中率、explain() 执行耗时与实时 BSON 文档模式。"
                  : "Inspect collection index coverage, explain-plan query latencies, and live BSON document schemas."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--lfg-surface)",
                  borderColor: "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="flex items-center gap-3 border px-3 py-1.5 text-xs"
              >
                <span style={{ color: "var(--lfg-ink-muted)" }}>{isZh ? "总存储" : "Storage"}</span>
                <span className="lfg-mono lfg-tabular font-semibold">271.0 GB</span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--lfg-surface)",
                  borderColor: "var(--lfg-border)",
                  borderRadius: "var(--lfg-radius-sm)",
                }}
                className="flex items-center gap-3 border px-3 py-1.5 text-xs"
              >
                <span style={{ color: "var(--lfg-ink-muted)" }}>
                  {isZh ? "平均命中" : "Index Hit"}
                </span>
                <span
                  style={{ color: "var(--lfg-spring-ink)" }}
                  className="lfg-mono lfg-tabular font-semibold"
                >
                  96.4%
                </span>
              </div>
            </div>
          </div>

          {/* Search & Plan Filter Toolbar */}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border-strong)",
                borderRadius: "var(--lfg-radius-sm)",
              }}
              className="lfg-input-shell flex h-9 min-w-[200px] flex-1 items-center gap-2 border px-3 sm:max-w-sm"
            >
              <span style={{ color: "var(--lfg-ink-muted)" }}>
                <LfgIcon icon={Search} size="sm" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "按命名空间、区域或分片键搜索..."
                    : "Find namespace, region, or shard key..."
                }
                aria-label={isZh ? "搜索集合" : "Search collections"}
                style={{ color: "var(--lfg-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部集合" : "All", tone: "neutral" },
                  { id: "optimal", label: "IXSCAN", tone: "spring" },
                  { id: "vector", label: "VECTOR", tone: "purple" },
                  { id: "building", label: "BUILDING", tone: "blue" },
                  { id: "collscan", label: "COLLSCAN", tone: "warn" },
                ] as const
              ).map((chip) => (
                <LfgBadge
                  key={chip.id}
                  tone={chip.tone}
                  dot={chip.id !== "all"}
                  interactive
                  selected={healthFilter === chip.id}
                  onClick={() => setHealthFilter(chip.id)}
                >
                  {chip.label}
                </LfgBadge>
              ))}
            </div>
          </div>

          {/* Collection Table + Right BSON Schema & Explain Plan Inspector */}
          <div className="grid gap-4 xl:grid-cols-12">
            {/* Table Panel */}
            <section
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="min-w-0 overflow-hidden border xl:col-span-7"
            >
              {filtered.length === 0 ? (
                <div className="space-y-3 p-6">
                  <LfgBanner
                    tone="blue"
                    title={isZh ? "当前命名空间查询无结果" : "No collections match this query"}
                  >
                    {isZh
                      ? "调整左侧索引计划筛选或清空命名空间关键字以浏览集群内的全部集合。"
                      : "Adjust your execution plan filter or clear the namespace query to browse all cluster collections."}
                  </LfgBanner>
                  <LfgButton
                    variant="default"
                    size="sm"
                    onClick={() => {
                      setQuery("");
                      setHealthFilter("all");
                    }}
                  >
                    {isZh ? "显示集群全部集合" : "Show all collections"}
                  </LfgButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--lfg-surface-elevated)",
                          borderColor: "var(--lfg-divider)",
                          color: "var(--lfg-ink-muted)",
                        }}
                        className="border-b text-[10px] font-semibold tracking-wider uppercase"
                      >
                        <th className="px-4 py-2.5">{isZh ? "命名空间" : "Namespace"}</th>
                        <th className="px-3 py-2.5">{isZh ? "执行计划" : "Plan"}</th>
                        <th className="px-3 py-2.5">{isZh ? "索引命中率" : "Index Hit"}</th>
                        <th className="px-3 py-2.5 text-right">
                          {isZh ? "p95 延迟" : "p95 Latency"}
                        </th>
                        <th className="px-4 py-2.5 text-right">{isZh ? "容量" : "Size"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const sel = active?.id === row.id;
                        const upgraded = createdIndexes.includes(row.id);
                        const effHit = upgraded ? 98.8 : row.hitRatioPct;
                        const effMs = upgraded ? 3.4 : row.p95Ms;
                        const effHealth = upgraded ? "optimal" : row.health;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              backgroundColor: sel ? "var(--lfg-surface-green)" : "transparent",
                              borderColor: "var(--lfg-divider)",
                            }}
                            className="lfg-btn-motion cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-4 py-3">
                              <div className="lfg-mono font-semibold">
                                <span style={{ color: "var(--lfg-ink-muted)" }}>{row.db}.</span>
                                <span>{row.name}</span>
                              </div>
                              <div
                                style={{ color: "var(--lfg-ink-muted)" }}
                                className="lfg-mono lfg-tabular mt-0.5 text-[10px]"
                              >
                                {row.docs} docs · {row.region}
                              </div>
                            </td>
                            <td className="px-3 py-3 whitespace-nowrap">
                              <LfgBadge tone={healthTone(effHealth)} dot>
                                {upgraded ? "IXSCAN" : row.plan}
                              </LfgBadge>
                            </td>
                            <td className="px-3 py-3">
                              <div className="flex items-center gap-2">
                                <div
                                  style={{
                                    backgroundColor: "var(--lfg-surface-code)",
                                    borderRadius: "var(--lfg-radius-pill)",
                                  }}
                                  className="h-1.5 w-16 overflow-hidden"
                                >
                                  <div
                                    style={{
                                      width: `${effHit}%`,
                                      backgroundColor:
                                        effHealth === "collscan"
                                          ? "var(--lfg-warn)"
                                          : effHealth === "vector"
                                            ? "var(--lfg-purple)"
                                            : effHealth === "building"
                                              ? "var(--lfg-blue)"
                                              : "var(--lfg-spring)",
                                    }}
                                    className="h-full"
                                  />
                                </div>
                                <span className="lfg-mono lfg-tabular text-[11px] font-medium">
                                  {effHit.toFixed(1)}%
                                </span>
                              </div>
                            </td>
                            <td
                              style={{
                                color: effMs > 25 ? "var(--lfg-warn-ink)" : "var(--lfg-spring-ink)",
                              }}
                              className="lfg-mono lfg-tabular px-3 py-3 text-right font-semibold whitespace-nowrap"
                            >
                              {effMs.toFixed(1)} ms
                            </td>
                            <td className="lfg-mono lfg-tabular px-4 py-3 text-right whitespace-nowrap">
                              {row.storageSize}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            {/* Right: Explain-Plan Latency + BSON Schema Preview */}
            <section
              style={{
                backgroundColor: "var(--lfg-surface)",
                borderColor: "var(--lfg-border)",
                borderRadius: "var(--lfg-radius-md)",
                boxShadow: "var(--lfg-shadow-card)",
              }}
              className="min-w-0 space-y-4 border p-4 xl:col-span-5"
            >
              {active ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="lfg-mono truncate text-sm font-semibold">
                        {active.db}.{active.name}
                      </div>
                      <div
                        style={{ color: "var(--lfg-ink-muted)" }}
                        className="lfg-mono mt-0.5 text-[11px]"
                      >
                        shardKey: {active.shardKey} · avgObj: {active.avgObjSize}
                      </div>
                    </div>
                    <LfgBadge tone={healthTone(isIndexApplied ? "optimal" : active.health)}>
                      {active.indexes + (isIndexApplied ? 1 : 0)} {isZh ? "个索引" : "Indexes"}
                    </LfgBadge>
                  </div>

                  {/* Live Explain-Plan Latency & Hit Ratio Meter */}
                  <div
                    style={{
                      backgroundColor: "var(--lfg-surface-code)",
                      borderColor: "var(--lfg-border)",
                      borderRadius: "var(--lfg-radius-sm)",
                    }}
                    className="space-y-2.5 border p-3"
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span>
                        {isZh ? "Explain 计划延迟分布" : "Explain Plan Latency & Hit Ratio"}
                      </span>
                      <span
                        style={{ color: "var(--lfg-spring-ink)" }}
                        className="lfg-mono lfg-tabular"
                      >
                        {(isIndexApplied ? 3.4 : active.p95Ms).toFixed(1)} ms p95
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {active.indexDefs.map((idxDef) => (
                        <span
                          key={idxDef}
                          style={{
                            backgroundColor: "var(--lfg-surface-elevated)",
                            borderColor: "var(--lfg-border)",
                            color: "var(--lfg-ink-secondary)",
                            borderRadius: "var(--lfg-radius-sm)",
                          }}
                          className="lfg-mono border px-2 py-0.5 text-[10px]"
                        >
                          {idxDef}
                        </span>
                      ))}
                      {isIndexApplied ? (
                        <span
                          style={{
                            backgroundColor: "var(--lfg-surface-green)",
                            borderColor: "var(--lfg-spring-ink)",
                            color: "var(--lfg-spring-ink)",
                            borderRadius: "var(--lfg-radius-sm)",
                          }}
                          className="lfg-mono border px-2 py-0.5 text-[10px] font-semibold"
                        >
                          {"{ status: 1, issuedAt: -1 }"}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  {/* Performance Advisor Banner */}
                  <LfgBanner
                    tone={
                      isIndexApplied
                        ? "spring"
                        : active.health === "collscan"
                          ? "warn"
                          : active.health === "building"
                            ? "blue"
                            : "spring"
                    }
                    title={isZh ? "Atlas 性能顾问" : "Atlas Performance Advisor"}
                    action={
                      active.health === "collscan" && !isIndexApplied ? (
                        <LfgButton
                          variant="primary"
                          size="xs"
                          onClick={() => setCreatedIndexes((prev) => [...prev, active.id])}
                        >
                          {isZh ? "应用索引" : "Create Index"}
                        </LfgButton>
                      ) : null
                    }
                  >
                    {isIndexApplied
                      ? isZh
                        ? "复合索引 { status: 1, issuedAt: -1 } 已在线构建完成，p95 延迟从 68.5ms 降至 3.4ms。"
                        : "Compound index { status: 1, issuedAt: -1 } deployed online; p95 dropped from 68.5ms to 3.4ms."
                      : active.advisorNote[isZh ? "zh" : "en"]}
                  </LfgBanner>

                  {/* BSON Document Schema Preview */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-semibold">
                      <span style={{ color: "var(--lfg-ink-secondary)" }}>
                        {isZh ? "采样 BSON 文档预览" : "Sample BSON Document"}
                      </span>
                      <span style={{ color: "var(--lfg-ink-muted)" }} className="lfg-mono">
                        Compass Schema
                      </span>
                    </div>
                    <pre
                      style={{
                        backgroundColor: "var(--lfg-surface-code)",
                        borderColor: "var(--lfg-border)",
                        borderRadius: "var(--lfg-radius-sm)",
                        color: "var(--lfg-ink)",
                        fontFamily: "var(--lfg-font-mono)",
                      }}
                      className="overflow-x-auto border p-3 text-[11px] leading-relaxed"
                    >
                      {active.sampleBson}
                    </pre>
                  </div>
                </>
              ) : null}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
