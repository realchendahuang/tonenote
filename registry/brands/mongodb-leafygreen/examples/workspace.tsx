import { Database, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  CanopyBracketMark,
  LfgBadge,
  LfgButton,
  LfgCallout,
  LfgCard,
  LfgIcon,
  type LfgBadgeTone,
} from "../primitives";

type IndexHealth = "all" | "optimal" | "building" | "collscan";

interface CollectionItem {
  id: string;
  namespace: string;
  region: string;
  docs: string;
  size: string;
  indexes: number;
  coveragePct: number;
  health: Exclude<IndexHealth, "all">;
  shardKey: string;
  note: { zh: string; en: string };
}

const COLLECTIONS: CollectionItem[] = [
  {
    id: "c1",
    namespace: "commerce.orders_live",
    region: "eu-central-1",
    docs: "14,820,410",
    size: "48.2 GB",
    indexes: 6,
    coveragePct: 99,
    health: "optimal",
    shardKey: "{ tenantId: 1, orderId: 1 }",
    note: {
      zh: "全部高频查询均命中复合 IXSCAN 索引，平均耗时 3.1ms。",
      en: "All hot read paths covered by compound IXSCAN indexes; mean latency 3.1ms.",
    },
  },
  {
    id: "c2",
    namespace: "catalog.embeddings_v3",
    region: "us-west-2",
    docs: "3,410,900",
    size: "61.8 GB",
    indexes: 4,
    coveragePct: 96,
    health: "optimal",
    shardKey: "{ locale: 1, sku: 1 }",
    note: {
      zh: "HNSW 1536 维向量索引在线服务中，召回率 Recall@10 = 98.2%。",
      en: "1536-dim HNSW vector index active online; Recall@10 holding at 98.2%.",
    },
  },
  {
    id: "c3",
    namespace: "telemetry.iot_events",
    region: "ap-northeast-1",
    docs: "89,140,220",
    size: "142.6 GB",
    indexes: 3,
    coveragePct: 78,
    health: "building",
    shardKey: "{ deviceId: 1, ts: 1 }",
    note: {
      zh: "从节点正在后台构建 TTL 7 天过期索引（进度 78%），不影响主库写入。",
      en: "Rolling background build of 7d TTL index at 78% on secondaries; zero write impact.",
    },
  },
  {
    id: "c4",
    namespace: "billing.invoice_archive",
    region: "eu-west-1",
    docs: "2,190,040",
    size: "18.4 GB",
    indexes: 1,
    coveragePct: 44,
    health: "collscan",
    shardKey: "{ accountId: 1 }",
    note: {
      zh: "检测到按 status + issuedAt 排序触发全表扫描，建议立即创建覆盖复合索引。",
      en: "Frequent COLLSCAN detected on status + issuedAt sorts; add compound index.",
    },
  },
];

function healthTone(h: Exclude<IndexHealth, "all">): LfgBadgeTone {
  if (h === "optimal") return "spring";
  if (h === "building") return "blue";
  return "warn";
}

export default function MongoDbLeafyGreenWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [healthFilter, setHealthFilter] = React.useState<IndexHealth>("all");
  const [selectedId, setSelectedId] = React.useState(COLLECTIONS[0].id);

  const filtered = COLLECTIONS.filter((c) => {
    const okHealth = healthFilter === "all" || c.health === healthFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      c.namespace.toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q) ||
      c.shardKey.toLowerCase().includes(q);
    return okHealth && okQuery;
  });

  const active = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setQuery("");
    setHealthFilter("all");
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
      <div className="mx-auto max-w-6xl space-y-4">
        <div
          style={{
            backgroundColor: "var(--lfg-surface)",
            borderColor: "var(--lfg-border)",
            borderRadius: "var(--lfg-radius-md)",
            boxShadow: "var(--lfg-shadow-card)",
          }}
          className="flex flex-col gap-3 border p-3.5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
            <CanopyBracketMark className="h-6 w-6" />
            <div
              style={{
                backgroundColor: "var(--lfg-surface-code)",
                borderColor: "var(--lfg-border-strong)",
                borderRadius: "var(--lfg-radius-sm)",
              }}
              className="lfg-input-shell flex h-8 min-w-[180px] flex-1 items-center gap-2 border px-2.5 sm:max-w-xs"
            >
              <span style={{ color: "var(--lfg-ink-muted)" }}>
                <LfgIcon icon={Search} size="sm" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "筛选集合、区域或分片键..." : "Filter namespace, region, shard key..."
                }
                aria-label={isZh ? "搜索文档集合" : "Search collections"}
                style={{ color: "var(--lfg-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All", tone: "neutral" },
                  { id: "optimal", label: "IXSCAN", tone: "spring" },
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

          <LfgButton variant="secondary" size="sm" onClick={resetAll}>
            <LfgIcon icon={RotateCcw} size="xs" />
            {isZh ? "重置筛选" : "Reset"}
          </LfgButton>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <LfgCard
            title={isZh ? "分片集合与索引覆盖" : "Sharded Collections & Index Coverage"}
            serifTitle
            right={
              <LfgBadge tone="spring">
                {filtered.length} / {COLLECTIONS.length}
              </LfgBadge>
            }
            className="lg:col-span-8"
            bodyClassName="p-0"
          >
            {filtered.length === 0 ? (
              <div className="space-y-3 p-5">
                <LfgCallout
                  tone="warn"
                  title={isZh ? "未找到匹配的文档集合" : "No Matching Collections"}
                >
                  {isZh
                    ? "当前关键字与索引状态筛选条件下无匹配集合。"
                    : "Zero collections match the active namespace search and index health filter."}
                </LfgCallout>
                <LfgButton variant="spring" size="sm" onClick={resetAll}>
                  <LfgIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复全部集合" : "Reset All Filters"}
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
                      <th className="px-3.5 py-2.5">{isZh ? "命名空间" : "Namespace"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "区域" : "Region"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "索引健康" : "Index"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "覆盖率" : "Coverage"}</th>
                      <th className="px-3.5 py-2.5 text-right">{isZh ? "存储" : "Size"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const sel = active?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: sel ? "var(--lfg-spring-soft)" : "transparent",
                            borderColor: "var(--lfg-divider)",
                          }}
                          className="lfg-btn-motion cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-3.5 py-2.5">
                            <div
                              style={{ fontFamily: "var(--lfg-font-mono)" }}
                              className="font-semibold"
                            >
                              {row.namespace}
                            </div>
                            <div
                              style={{
                                color: "var(--lfg-ink-muted)",
                                fontFamily: "var(--lfg-font-mono)",
                              }}
                              className="lfg-tabular text-[10px]"
                            >
                              {row.docs} docs · {row.indexes} idx
                            </div>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--lfg-font-mono)",
                              color: "var(--lfg-ink-secondary)",
                            }}
                            className="whitespace-nowrap px-3.5 py-2.5"
                          >
                            {row.region}
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5">
                            <LfgBadge tone={healthTone(row.health)} dot>
                              {row.health.toUpperCase()}
                            </LfgBadge>
                          </td>
                          <td className="px-3.5 py-2.5">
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
                                    width: `${row.coveragePct}%`,
                                    backgroundColor:
                                      row.health === "collscan"
                                        ? "var(--lfg-warn)"
                                        : row.health === "building"
                                          ? "var(--lfg-blue)"
                                          : "var(--lfg-spring)",
                                  }}
                                  className="h-full"
                                />
                              </div>
                              <span
                                style={{ fontFamily: "var(--lfg-font-mono)" }}
                                className="lfg-tabular text-[11px]"
                              >
                                {row.coveragePct}%
                              </span>
                            </div>
                          </td>
                          <td
                            style={{ fontFamily: "var(--lfg-font-mono)" }}
                            className="lfg-tabular whitespace-nowrap px-3.5 py-2.5 text-right font-medium"
                          >
                            {row.size}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </LfgCard>

          <LfgCard
            title={isZh ? "集合分片与索引详情" : "Shard & Index Details"}
            serifTitle
            right={
              active ? (
                <LfgBadge tone={healthTone(active.health)}>{active.region}</LfgBadge>
              ) : undefined
            }
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-4"
          >
            {active ? (
              <>
                <div>
                  <div
                    style={{ fontFamily: "var(--lfg-font-mono)" }}
                    className="text-sm font-semibold"
                  >
                    {active.namespace}
                  </div>
                  <div
                    style={{ color: "var(--lfg-ink-muted)", fontFamily: "var(--lfg-font-mono)" }}
                    className="mt-1 text-[11px]"
                  >
                    shardKey: {active.shardKey}
                  </div>
                </div>

                <LfgCallout
                  tone={
                    active.health === "optimal"
                      ? "spring"
                      : active.health === "building"
                        ? "blue"
                        : "warn"
                  }
                  title={isZh ? "性能顾问建议" : "Performance Advisor"}
                >
                  {active.note[isZh ? "zh" : "en"]}
                </LfgCallout>

                <LfgButton variant="forest" size="sm">
                  <LfgIcon icon={Database} size="xs" />
                  {isZh ? "创建推荐复合索引" : "Build Suggested Index"}
                </LfgButton>
              </>
            ) : (
              <p style={{ color: "var(--lfg-ink-muted)" }} className="text-xs">
                {isZh
                  ? "选择左侧集合以查看分片与索引信息。"
                  : "Select a collection to inspect index health."}
              </p>
            )}
          </LfgCard>
        </div>
      </div>
    </div>
  );
}
