import { Filter, Layers, RotateCcw, Search, Shield, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  AegisFacetMark,
  BlpButton,
  BlpCallout,
  BlpIcon,
  BlpInputGroup,
  BlpPanel,
  BlpTag,
  type BlpIntent,
} from "../primitives";

type EntityStatus = "all" | "nominal" | "watch" | "quarantined";

interface OntologyRow {
  rid: string;
  name: string;
  objectType: string;
  sector: string;
  clearance: "TIER-1" | "TIER-2" | "TIER-3";
  status: Exclude<EntityStatus, "all">;
  confidence: string;
  updatedAt: string;
  lineageHash: string;
  notes: { zh: string; en: string };
}

const ONTOLOGY_ROWS: OntologyRow[] = [
  {
    rid: "rid.vessel.8841",
    name: "MV Kestrel Horizon",
    objectType: "VesselTrack",
    sector: "NPAC-04",
    clearance: "TIER-2",
    status: "watch",
    confidence: "98.4%",
    updatedAt: "14:32:08Z",
    lineageHash: "sha256:9b41e2a7",
    notes: {
      zh: "AIS 应答间隔拉长至 180s，风浪修正模型预测抵港延误 4.3 小时。",
      en: "AIS polling cadence stretched to 180s; swell model estimates +4.3h berth ETA slip.",
    },
  },
  {
    rid: "rid.substation.021",
    name: "Westline 220kV Bus-B",
    objectType: "GridAsset",
    sector: "WEST-GRID",
    clearance: "TIER-1",
    status: "nominal",
    confidence: "99.9%",
    updatedAt: "14:33:51Z",
    lineageHash: "sha256:3d18c40f",
    notes: {
      zh: "母线频率 50.01Hz，无功补偿器在线，最近 24h 零保护动作。",
      en: "Bus frequency holding at 50.01Hz; reactive banks online with zero relay trips in 24h.",
    },
  },
  {
    rid: "rid.batch.409c",
    name: "Cryo Lot 409-C",
    objectType: "ColdChainLot",
    sector: "EU-ZRH",
    clearance: "TIER-2",
    status: "nominal",
    confidence: "99.6%",
    updatedAt: "14:31:19Z",
    lineageHash: "sha256:7f90ab12",
    notes: {
      zh: "双探头温度曲线 -72.4°C 一致，机场中转仓交接签章已验真。",
      en: "Dual cryogenic probes aligned at -72.4°C; tarmac vault handoff signature verified.",
    },
  },
  {
    rid: "rid.pipeline.772",
    name: "Ingest Relay Delta-7",
    objectType: "TelemetryFeed",
    sector: "APAC-02",
    clearance: "TIER-3",
    status: "quarantined",
    confidence: "71.2%",
    updatedAt: "14:29:44Z",
    lineageHash: "sha256:c109fa88",
    notes: {
      zh: "检测到上游字段模式漂移与摘要签名不符，已自动移入隔离审阅队列。",
      en: "Upstream schema drift and digest mismatch detected; isolated pending operator sign-off.",
    },
  },
  {
    rid: "rid.port.rot04",
    name: "Rotterdam Berth N-04",
    objectType: "TerminalBerth",
    sector: "EU-WEST",
    clearance: "TIER-1",
    status: "watch",
    confidence: "96.1%",
    updatedAt: "14:30:02Z",
    lineageHash: "sha256:552b19de",
    notes: {
      zh: "岸桥 3 号机例行检修中，未来 6 小时吞吐率下降约 18%。",
      en: "Gantry crane #3 in scheduled inspection; projected throughput reduced 18% for 6h.",
    },
  },
  {
    rid: "rid.sensor.ais09",
    name: "Coastal Receiver AIS-09",
    objectType: "SensorNode",
    sector: "NPAC-04",
    clearance: "TIER-2",
    status: "nominal",
    confidence: "99.2%",
    updatedAt: "14:34:00Z",
    lineageHash: "sha256:884e01bc",
    notes: {
      zh: "帧率 420 msg/s，丢包率 0.02%，冗余电源健康。",
      en: "Streaming 420 msg/s at 0.02% packet loss with healthy redundant power.",
    },
  },
];

function statusToIntent(status: Exclude<EntityStatus, "all">): BlpIntent {
  if (status === "nominal") return "success";
  if (status === "watch") return "warning";
  return "danger";
}

export default function PalantirBlueprintWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<EntityStatus>("all");
  const [selectedRid, setSelectedRid] = React.useState<string>(ONTOLOGY_ROWS[0].rid);
  const [compactRows, setCompactRows] = React.useState(true);

  const filtered = ONTOLOGY_ROWS.filter((row) => {
    const matchesStatus = statusFilter === "all" || row.status === statusFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      row.rid.toLowerCase().includes(q) ||
      row.name.toLowerCase().includes(q) ||
      row.objectType.toLowerCase().includes(q) ||
      row.sector.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  const activeRow = filtered.find((r) => r.rid === selectedRid) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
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
        {/* 30px Dense Filter Toolbar */}
        <div
          style={{
            backgroundColor: "var(--blp-surface)",
            borderColor: "var(--blp-border)",
            borderRadius: "var(--blp-radius-md)",
            boxShadow: "var(--blp-shadow-card)",
          }}
          className="flex flex-col gap-2.5 border p-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <AegisFacetMark className="h-6 w-6" />
            <div className="min-w-[180px] flex-1 sm:max-w-xs">
              <BlpInputGroup
                leftIcon={Search}
                mono
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "检索 RID、名称或扇区..." : "Filter RID, entity, or sector..."}
                aria-label={isZh ? "筛选本体对象" : "Filter ontology entities"}
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--blp-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px]"
              >
                <BlpIcon icon={Filter} size="xs" />
              </span>
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All", intent: "default" },
                  { id: "nominal", label: isZh ? "正常" : "Nominal", intent: "success" },
                  { id: "watch", label: isZh ? "观察" : "Watch", intent: "warning" },
                  { id: "quarantined", label: isZh ? "隔离" : "Quarantined", intent: "danger" },
                ] as const
              ).map((chip) => (
                <BlpTag
                  key={chip.id}
                  intent={chip.intent}
                  dot={chip.id !== "all"}
                  interactive
                  selected={statusFilter === chip.id}
                  onClick={() => setStatusFilter(chip.id)}
                >
                  {chip.label}
                </BlpTag>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <BlpButton
              intent="default"
              active={compactRows}
              onClick={() => setCompactRows((v) => !v)}
            >
              <BlpIcon icon={SlidersHorizontal} size="sm" />
              {compactRows ? (isZh ? "30px 紧凑行" : "30px Dense") : isZh ? "舒适行高" : "Comfort"}
            </BlpButton>
            <BlpButton intent="minimal" onClick={resetFilters}>
              <BlpIcon icon={RotateCcw} size="sm" />
              {isZh ? "重置" : "Reset"}
            </BlpButton>
          </div>
        </div>

        {/* Split Table + Property Inspector */}
        <div className="grid gap-3.5 lg:grid-cols-12">
          <BlpPanel
            title={isZh ? "本体对象注册表" : "Ontology Object Registry"}
            rightElement={
              <BlpTag intent="primary">
                {filtered.length} / {ONTOLOGY_ROWS.length}
              </BlpTag>
            }
            className="lg:col-span-8"
            bodyClassName="p-0"
          >
            {filtered.length === 0 ? (
              <div className="space-y-3 p-5">
                <BlpCallout
                  intent="warning"
                  title={isZh ? "无匹配本体记录" : "Zero Matching Ontology Records"}
                >
                  {isZh
                    ? "当前搜索关键字与状态筛选组合未命中任何活跃实体。"
                    : "No active entities match the current search predicate and status filter."}
                </BlpCallout>
                <BlpButton intent="primary" onClick={resetFilters}>
                  <BlpIcon icon={RotateCcw} size="sm" />
                  {isZh ? "恢复全部记录" : "Reset All Filters"}
                </BlpButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--blp-surface-code)",
                        borderColor: "var(--blp-divider)",
                        color: "var(--blp-ink-muted)",
                      }}
                      className="border-b text-[10px] font-semibold tracking-wider uppercase"
                    >
                      <th className="px-3 py-2">RID</th>
                      <th className="px-3 py-2">{isZh ? "实体名称" : "Entity"}</th>
                      <th className="px-3 py-2">{isZh ? "类型" : "Type"}</th>
                      <th className="px-3 py-2">{isZh ? "状态" : "State"}</th>
                      <th className="px-3 py-2 text-right">{isZh ? "置信度" : "Conf."}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const isSelected = activeRow?.rid === row.rid;
                      return (
                        <tr
                          key={row.rid}
                          onClick={() => setSelectedRid(row.rid)}
                          style={{
                            backgroundColor: isSelected ? "var(--blp-primary-soft)" : "transparent",
                            borderColor: "var(--blp-divider)",
                          }}
                          className="blp-btn-motion cursor-pointer border-b last:border-b-0"
                        >
                          <td
                            style={{
                              fontFamily: "var(--blp-font-mono)",
                              color: "var(--blp-primary-ink)",
                            }}
                            className={`whitespace-nowrap px-3 font-medium ${compactRows ? "py-1.5" : "py-2.5"}`}
                          >
                            {row.rid}
                          </td>
                          <td className={`px-3 font-medium ${compactRows ? "py-1.5" : "py-2.5"}`}>
                            {row.name}
                          </td>
                          <td
                            style={{ color: "var(--blp-ink-secondary)" }}
                            className={`whitespace-nowrap px-3 ${compactRows ? "py-1.5" : "py-2.5"}`}
                          >
                            {row.objectType}
                          </td>
                          <td className={`px-3 ${compactRows ? "py-1.5" : "py-2.5"}`}>
                            <BlpTag intent={statusToIntent(row.status)} dot>
                              {row.status.toUpperCase()}
                            </BlpTag>
                          </td>
                          <td
                            style={{ fontFamily: "var(--blp-font-mono)" }}
                            className={`blp-tabular whitespace-nowrap px-3 text-right ${compactRows ? "py-1.5" : "py-2.5"}`}
                          >
                            {row.confidence}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </BlpPanel>

          {/* Right Split Object Property Inspector */}
          <BlpPanel
            title={isZh ? "属性检视抽屉" : "Object Property Inspector"}
            rightElement={
              activeRow ? <BlpTag intent="indigo">{activeRow.clearance}</BlpTag> : undefined
            }
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-3.5"
          >
            {activeRow ? (
              <>
                <div className="space-y-1">
                  <div className="text-sm font-semibold">{activeRow.name}</div>
                  <div
                    style={{
                      color: "var(--blp-primary-ink)",
                      fontFamily: "var(--blp-font-mono)",
                    }}
                    className="text-[11px]"
                  >
                    {activeRow.rid}
                  </div>
                </div>

                <dl
                  style={{
                    backgroundColor: "var(--blp-surface-code)",
                    borderColor: "var(--blp-border)",
                    borderRadius: "var(--blp-radius-sm)",
                  }}
                  className="divide-y border text-xs"
                >
                  {[
                    { k: isZh ? "对象类型" : "Object Type", v: activeRow.objectType },
                    { k: isZh ? "运行扇区" : "Sector", v: activeRow.sector },
                    { k: isZh ? "最近更新" : "Updated", v: activeRow.updatedAt },
                    { k: isZh ? "血缘摘要" : "Lineage SHA", v: activeRow.lineageHash },
                  ].map((item) => (
                    <div
                      key={item.k}
                      style={{ borderColor: "var(--blp-divider)" }}
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5"
                    >
                      <dt style={{ color: "var(--blp-ink-muted)" }}>{item.k}</dt>
                      <dd
                        style={{ fontFamily: "var(--blp-font-mono)" }}
                        className="blp-tabular truncate font-medium"
                      >
                        {item.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <BlpCallout
                  intent={
                    activeRow.status === "nominal"
                      ? "success"
                      : activeRow.status === "watch"
                        ? "warning"
                        : "danger"
                  }
                  title={isZh ? "分析员态势批注" : "Analyst Triage Note"}
                >
                  {activeRow.notes[isZh ? "zh" : "en"]}
                </BlpCallout>

                <div className="flex flex-wrap gap-2 pt-1">
                  <BlpButton intent="primary" size="sm">
                    <BlpIcon icon={Layers} size="xs" />
                    {isZh ? "打开图谱" : "Open Graph"}
                  </BlpButton>
                  <BlpButton intent="default" size="sm">
                    <BlpIcon icon={Shield} size="xs" />
                    {isZh ? "导出审计" : "Export Audit"}
                  </BlpButton>
                </div>
              </>
            ) : (
              <p style={{ color: "var(--blp-ink-muted)" }} className="text-xs">
                {isZh
                  ? "请在左侧选择一条实体记录。"
                  : "Select an entity row to inspect properties."}
              </p>
            )}
          </BlpPanel>
        </div>
      </div>
    </div>
  );
}
