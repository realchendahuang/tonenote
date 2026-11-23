import { Activity, Cpu, RotateCcw, Search, Signal } from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwFrame,
  ArwGauge,
  ArwIcon,
  ArwInput,
  ArwTabs,
  type ArwLocale,
} from "../primitives";

type RelayStatus = "all" | "nominal" | "amber" | "offline";

interface RelayNode {
  id: string;
  designation: string;
  sector: string;
  status: Exclude<RelayStatus, "all">;
  latencyMs: number;
  loadPct: number;
  protocol: string;
  notes: { zh: string; en: string };
}

const RELAYS: RelayNode[] = [
  {
    id: "r1",
    designation: "HEL-L1-ALPHA",
    sector: "SEC-01 // LAGRANGE",
    status: "nominal",
    latencyMs: 11.4,
    loadPct: 74,
    protocol: "Q-SYNC v4",
    notes: {
      zh: "主量子中继阵列运行平稳，所有八边形加密帧校验零丢包。",
      en: "Primary quantum relay steady with zero dropped chamfer telemetry frames.",
    },
  },
  {
    id: "r2",
    designation: "HEL-P4-SOLAR",
    sector: "SEC-04 // CORONA",
    status: "amber",
    latencyMs: 38.2,
    loadPct: 91,
    protocol: "A-BEAM v2",
    notes: {
      zh: "太阳风粒子干扰导致载荷偏高，已自动切换至太阳琥珀冗余信道。",
      en: "Solar particle flux elevated throughput; rerouted via solar-amber redundant path.",
    },
  },
  {
    id: "r3",
    designation: "HEL-O9-ZENITH",
    sector: "SEC-09 // APOGEE",
    status: "nominal",
    latencyMs: 16.8,
    loadPct: 58,
    protocol: "Q-SYNC v4",
    notes: {
      zh: "远地点深空光学收发器锁定，信道信噪比 42.6 dB。",
      en: "Apogee optical transceiver locked at 42.6 dB signal-to-noise ratio.",
    },
  },
  {
    id: "r4",
    designation: "HEL-D2-UMBRA",
    sector: "SEC-12 // ECLIPSE",
    status: "offline",
    latencyMs: 0,
    loadPct: 0,
    protocol: "STANDBY",
    notes: {
      zh: "轨道食区休眠窗口，预计 14 分钟后重新点亮电光青信标。",
      en: "Scheduled eclipse hibernation; cyan carrier re-ignition in 14 minutes.",
    },
  },
  {
    id: "r5",
    designation: "HEL-K7-VANGUARD",
    sector: "SEC-07 // PERIGEE",
    status: "amber",
    latencyMs: 24.9,
    loadPct: 84,
    protocol: "A-BEAM v2",
    notes: {
      zh: "近地点高并发下传任务进行中，建议监控热散热曲线。",
      en: "High-volume perigee downlink in progress; monitor thermal dissipation.",
    },
  },
];

export default function ArwesSciFiFrameWorkspace({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<RelayStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(RELAYS[0].id);

  const visible = RELAYS.filter((node) => {
    const matchStatus = filter === "all" || node.status === filter;
    const q = query.trim().toLowerCase();
    const matchQ =
      q.length === 0 ||
      node.designation.toLowerCase().includes(q) ||
      node.sector.toLowerCase().includes(q) ||
      node.protocol.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const activeNode = visible.find((r) => r.id === selectedId) ?? visible[0] ?? null;

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant="octa"
          title={
            isZh
              ? "轨道中继遥测矩阵 // TELEMETRY CONSOLE"
              : "ORBITAL RELAY MATRIX // TELEMETRY CONSOLE"
          }
          tag={`${visible.length} / ${RELAYS.length} NODES`}
        >
          <div className="space-y-4">
            {/* Filter & Search Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ArwTabs
                className="border-b-0 pb-0"
                value={filter}
                onChange={setFilter}
                options={[
                  { value: "all", label: isZh ? "全部节点" : "ALL" },
                  { value: "nominal", label: isZh ? "稳态" : "NOMINAL" },
                  { value: "amber", label: isZh ? "琥珀高载" : "AMBER" },
                  { value: "offline", label: isZh ? "休眠" : "OFFLINE" },
                ]}
              />
              <div className="relative w-full sm:w-64">
                <ArwInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  mono
                  placeholder={
                    isZh ? "筛选代号、扇区或协议..." : "Filter node, sector, protocol..."
                  }
                  aria-label={isZh ? "检索中继节点" : "Search relay nodes"}
                  className="pr-8"
                />
                <ArwIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute top-2.5 right-2.5 text-[var(--arw-ink-muted)]"
                />
              </div>
            </div>

            {/* Split Matrix & Node Diagnostics */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
                {visible.length === 0 ? (
                  <ArwFrame variant="nefrex" tone="amber" elevated>
                    <div className="flex flex-col items-center gap-3 py-8 text-center">
                      <ArwIcon icon={Signal} size="lg" className="text-[var(--arw-amber-text)]" />
                      <div className="arw-mono text-sm font-bold text-[var(--arw-ink)]">
                        {isZh ? "零匹配遥测节点" : "ZERO MATCHING RELAY NODES"}
                      </div>
                      <p className="max-w-sm text-xs text-[var(--arw-ink-muted)]">
                        {isZh
                          ? "当前过滤条件下未扫描到中继信标，点击下方按钮重置矩阵扫描。"
                          : "No relay beacons detected under active filters. Reset the matrix sweep below."}
                      </p>
                      <ArwButton
                        size="sm"
                        variant="amber"
                        onClick={() => {
                          setFilter("all");
                          setQuery("");
                        }}
                      >
                        <ArwIcon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "重置遥测过滤" : "RESET SWEEP"}</span>
                      </ArwButton>
                    </div>
                  </ArwFrame>
                ) : (
                  <div
                    style={{
                      borderColor: "var(--arw-border-subtle)",
                      backgroundColor: "var(--arw-bg-elevated)",
                    }}
                    className="overflow-x-auto border"
                  >
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            borderColor: "var(--arw-border-subtle)",
                            backgroundColor: "var(--arw-bg-sunken)",
                          }}
                          className="arw-mono border-b text-[10.5px] uppercase tracking-[0.06em] text-[var(--arw-cyan-text)]"
                        >
                          <th className="px-3 py-2.5">{isZh ? "中继代号" : "NODE ID"}</th>
                          <th className="px-3 py-2.5">{isZh ? "轨道扇区" : "SECTOR"}</th>
                          <th className="px-3 py-2.5">{isZh ? "状态" : "STATUS"}</th>
                          <th className="px-3 py-2.5 text-right">{isZh ? "延迟" : "PING"}</th>
                          <th className="px-3 py-2.5 text-right">{isZh ? "负载" : "LOAD"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visible.map((node) => {
                          const selected = activeNode?.id === node.id;
                          return (
                            <tr
                              key={node.id}
                              onClick={() => setSelectedId(node.id)}
                              style={{
                                borderColor: "var(--arw-border-subtle)",
                                backgroundColor: selected ? "var(--arw-cyan-soft)" : "transparent",
                              }}
                              className="cursor-pointer border-b hover:bg-[var(--arw-cyan-soft)]"
                            >
                              <td className="arw-mono px-3 py-2.5 font-bold text-[var(--arw-ink)]">
                                {node.designation}
                              </td>
                              <td className="arw-mono px-3 py-2.5 text-[11px] text-[var(--arw-ink-secondary)]">
                                {node.sector}
                              </td>
                              <td className="px-3 py-2.5">
                                <ArwBadge
                                  tone={
                                    node.status === "nominal"
                                      ? "nominal"
                                      : node.status === "amber"
                                        ? "amber"
                                        : "alert"
                                  }
                                >
                                  {node.status}
                                </ArwBadge>
                              </td>
                              <td className="arw-mono px-3 py-2.5 text-right text-[11px] text-[var(--arw-ink-secondary)]">
                                {node.latencyMs > 0 ? `${node.latencyMs} ms` : "—"}
                              </td>
                              <td className="arw-mono px-3 py-2.5 text-right text-[11px] font-bold text-[var(--arw-cyan-text)]">
                                {node.loadPct}%
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Right Diagnostics Drawer */}
              <div className="min-w-0 lg:col-span-4">
                {activeNode ? (
                  <ArwFrame
                    variant="nefrex"
                    tone={activeNode.status === "amber" ? "amber" : "cyan"}
                    title={activeNode.designation}
                    tag={activeNode.protocol}
                    elevated
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs text-[var(--arw-ink-secondary)]">
                        <ArwIcon icon={Cpu} size="xs" className="text-[var(--arw-cyan-text)]" />
                        <span className="arw-mono">{activeNode.sector}</span>
                      </div>

                      <ArwGauge
                        value={activeNode.loadPct}
                        tone={activeNode.status === "amber" ? "amber" : "nominal"}
                        label={isZh ? "当前信道负载" : "CHANNEL THROUGHPUT"}
                        scanning={activeNode.status !== "offline"}
                      />

                      <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                        {isZh ? activeNode.notes.zh : activeNode.notes.en}
                      </p>

                      <div
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="arw-mono flex items-center justify-between border px-3 py-2 text-[11px]"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[var(--arw-ink-muted)]">
                          <ArwIcon icon={Activity} size="xs" />
                          <span>LATENCY</span>
                        </span>
                        <span className="font-bold text-[var(--arw-ink)]">
                          {activeNode.latencyMs > 0 ? `${activeNode.latencyMs} ms` : "STANDBY"}
                        </span>
                      </div>
                    </div>
                  </ArwFrame>
                ) : null}
              </div>
            </div>
          </div>
        </ArwFrame>
      </div>
    </div>
  );
}
