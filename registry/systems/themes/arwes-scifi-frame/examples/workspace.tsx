import { Activity, Cpu, Radio, RotateCcw, Search, Signal, Zap } from "lucide-react";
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
  snrDb: number;
  protocol: string;
  notes: { zh: string; en: string };
}

const INITIAL_RELAYS: RelayNode[] = [
  {
    id: "r1",
    designation: "HEL-L1-ALPHA",
    sector: "SEC-01 // LAGRANGE",
    status: "nominal",
    latencyMs: 11.4,
    loadPct: 74,
    snrDb: 44.2,
    protocol: "Q-SYNC v4",
    notes: {
      zh: "主量子中继阵列运行平稳，所有八边形加密帧校验零丢包。",
      en: "Primary quantum relay steady with zero dropped telemetry frames.",
    },
  },
  {
    id: "r2",
    designation: "HEL-P4-SOLAR",
    sector: "SEC-04 // CORONA",
    status: "amber",
    latencyMs: 38.2,
    loadPct: 91,
    snrDb: 28.4,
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
    snrDb: 42.6,
    protocol: "Q-SYNC v4",
    notes: {
      zh: "远地点深空光学收发器锁定，光束瞄准误差小于 0.02 毫弧度。",
      en: "Apogee optical transceiver locked within 0.02 mrad pointing accuracy.",
    },
  },
  {
    id: "r4",
    designation: "HEL-D2-UMBRA",
    sector: "SEC-12 // ECLIPSE",
    status: "offline",
    latencyMs: 0,
    loadPct: 0,
    snrDb: 0,
    protocol: "STANDBY",
    notes: {
      zh: "轨道食区休眠窗口，可手动发送诊断脉冲唤醒电光青载波信标。",
      en: "Scheduled eclipse hibernation; send a diagnostic pulse to re-ignite cyan carrier.",
    },
  },
  {
    id: "r5",
    designation: "HEL-K7-VANGUARD",
    sector: "SEC-07 // PERIGEE",
    status: "amber",
    latencyMs: 24.9,
    loadPct: 84,
    snrDb: 33.1,
    protocol: "A-BEAM v2",
    notes: {
      zh: "近地点高并发下传任务进行中，散热导轨温度稳定在安全阈值内。",
      en: "High-volume perigee downlink active; radiator array remains inside nominal envelope.",
    },
  },
  {
    id: "r6",
    designation: "HEL-Q3-POLARIS",
    sector: "SEC-11 // POLAR",
    status: "nominal",
    latencyMs: 8.4,
    loadPct: 66,
    snrDb: 46.8,
    protocol: "Q-SYNC v4",
    notes: {
      zh: "极轨低延迟主干链路就绪，承担全舰队时间基准授时。",
      en: "Low-latency polar backbone synchronized; broadcasting fleet epoch clock.",
    },
  },
];

function RelayWaveformSvg({ status, pulseSeq }: { status: RelayNode["status"]; pulseSeq: number }) {
  const stroke =
    status === "amber"
      ? "var(--arw-amber)"
      : status === "offline"
        ? "var(--arw-alert)"
        : "var(--arw-cyan)";

  const phaseOffset = (pulseSeq % 4) * 8;
  const pathD =
    status === "offline"
      ? "M 4 38 L 236 38"
      : status === "amber"
        ? `M 4 38 L ${28 + phaseOffset} 38 L ${42 + phaseOffset} 12 L ${56 + phaseOffset} 62 L ${72 + phaseOffset} 18 L ${90 + phaseOffset} 58 L ${112 + phaseOffset} 10 L ${132 + phaseOffset} 64 L ${156 + phaseOffset} 22 L ${180 + phaseOffset} 52 L 236 38`
        : `M 4 38 Q ${34 + phaseOffset} 14, ${64 + phaseOffset} 38 T ${124 + phaseOffset} 38 T ${184 + phaseOffset} 38 T 236 38`;

  return (
    <div
      style={{
        borderColor: "var(--arw-border-subtle)",
        backgroundColor: "var(--arw-bg-sunken)",
      }}
      className="border p-2.5"
    >
      <div className="arw-mono mb-1 flex items-center justify-between text-[10px] text-[var(--arw-ink-muted)]">
        <span>CARRIER WAVEFORM // LIVE</span>
        <span style={{ color: stroke }}>PULSE #{String(pulseSeq).padStart(2, "0")}</span>
      </div>
      <svg
        viewBox="0 0 240 76"
        fill="none"
        className="h-20 w-full"
        role="img"
        aria-label="Relay carrier signal waveform"
      >
        {[19, 38, 57].map((y) => (
          <line
            key={`wy-${y}`}
            x1="4"
            y1={y}
            x2="236"
            y2={y}
            stroke="var(--arw-border-subtle)"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
        ))}
        {[60, 120, 180].map((x) => (
          <line
            key={`wx-${x}`}
            x1={x}
            y1="6"
            x2={x}
            y2="70"
            stroke="var(--arw-border-subtle)"
            strokeOpacity="0.5"
            strokeWidth="0.8"
          />
        ))}
        <path d={pathD} stroke={stroke} strokeWidth="1.6" />
        <path
          d="M 4 38 Q 64 56, 124 38 T 236 38"
          stroke="var(--arw-nominal)"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
      </svg>
    </div>
  );
}

export default function ArwesSciFiFrameWorkspace({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [relays, setRelays] = React.useState<RelayNode[]>(INITIAL_RELAYS);
  const [filter, setFilter] = React.useState<RelayStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_RELAYS[0].id);
  const [pulseSeq, setPulseSeq] = React.useState(1);
  const [lastPulseNote, setLastPulseNote] = React.useState<string>(
    isZh ? "就绪 · 点击诊断脉冲探测载波" : "READY · TRIGGER DIAGNOSTIC PULSE"
  );

  const visible = relays.filter((node) => {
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

  const onlineRelays = relays.filter((r) => r.status !== "offline");
  const avgLatency =
    onlineRelays.length > 0
      ? (onlineRelays.reduce((s, r) => s + r.latencyMs, 0) / onlineRelays.length).toFixed(1)
      : "0.0";
  const avgLoad = Math.round(relays.reduce((s, r) => s + r.loadPct, 0) / relays.length);

  function sendDiagnosticPulse() {
    if (!activeNode) return;
    setPulseSeq((n) => n + 1);
    setRelays((prev) =>
      prev.map((node) => {
        if (node.id !== activeNode.id) return node;
        if (node.status === "offline") {
          return {
            ...node,
            status: "nominal",
            latencyMs: 14.5,
            loadPct: 42,
            snrDb: 41.0,
            protocol: "Q-SYNC v4",
          };
        }
        const nextLoad =
          node.status === "amber"
            ? Math.max(64, node.loadPct - 12)
            : Math.min(96, node.loadPct + 6);
        const nextStatus: RelayNode["status"] = nextLoad <= 78 ? "nominal" : node.status;
        return {
          ...node,
          status: nextStatus,
          loadPct: nextLoad,
          snrDb: Number((node.snrDb + 0.8).toFixed(1)),
        };
      })
    );
    setLastPulseNote(
      isZh
        ? `脉冲 #${pulseSeq + 1} 已回传：${activeNode.designation} 载波同步已刷新`
        : `PULSE #${pulseSeq + 1} ACK: ${activeNode.designation} carrier refreshed`
    );
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant="octa"
          title={
            isZh
              ? "轨道中继遥测与舰队诊断矩阵 // FLEET TELEMETRY"
              : "ORBITAL RELAY & FLEET DIAGNOSTICS MATRIX"
          }
          tag={`${visible.length} / ${relays.length} NODES`}
        >
          <div className="space-y-5">
            {/* Top Fleet Telemetry Strip */}
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              <div
                style={{
                  borderColor: "var(--arw-border-subtle)",
                  backgroundColor: "var(--arw-bg-elevated)",
                }}
                className="border p-3"
              >
                <div className="arw-mono text-[10px] text-[var(--arw-ink-muted)]">
                  {isZh ? "在线中继节点" : "ONLINE RELAYS"}
                </div>
                <div className="arw-mono mt-1 text-lg font-bold text-[var(--arw-cyan-text)]">
                  {onlineRelays.length} / {relays.length}
                </div>
              </div>
              <div
                style={{
                  borderColor: "var(--arw-border-subtle)",
                  backgroundColor: "var(--arw-bg-elevated)",
                }}
                className="border p-3"
              >
                <div className="arw-mono text-[10px] text-[var(--arw-ink-muted)]">
                  {isZh ? "平均光束延迟" : "MEAN LATENCY"}
                </div>
                <div className="arw-mono mt-1 text-lg font-bold text-[var(--arw-nominal-text)]">
                  {avgLatency} ms
                </div>
              </div>
              <div
                style={{
                  borderColor: "var(--arw-border-subtle)",
                  backgroundColor: "var(--arw-bg-elevated)",
                }}
                className="border p-3"
              >
                <div className="arw-mono text-[10px] text-[var(--arw-ink-muted)]">
                  {isZh ? "全阵列平均载荷" : "FLEET LOAD"}
                </div>
                <div className="arw-mono mt-1 text-lg font-bold text-[var(--arw-amber-text)]">
                  {avgLoad}%
                </div>
              </div>
              <div
                style={{
                  borderColor: "var(--arw-border-subtle)",
                  backgroundColor: "var(--arw-bg-elevated)",
                }}
                className="border p-3"
              >
                <div className="arw-mono text-[10px] text-[var(--arw-ink-muted)]">
                  {isZh ? "诊断脉冲计数" : "DIAGNOSTIC PULSES"}
                </div>
                <div className="arw-mono mt-1 text-lg font-bold text-[var(--arw-ink)]">
                  #{String(pulseSeq).padStart(2, "0")}
                </div>
              </div>
            </div>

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

            {/* Split Matrix & Live Waveform Diagnostics */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                {visible.length === 0 ? (
                  <ArwFrame variant="nefrex" tone="amber" elevated>
                    <div className="flex flex-col items-center gap-3 py-10 text-center">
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
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs">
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
                          <th className="px-3 py-2.5 text-right">{isZh ? "信噪比" : "SNR"}</th>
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
                                {node.snrDb > 0 ? `${node.snrDb} dB` : "—"}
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

              {/* Right Diagnostics & Live Signal Waveform Inspector */}
              <div className="min-w-0 lg:col-span-5">
                {activeNode ? (
                  <ArwFrame
                    variant="nefrex"
                    tone={activeNode.status === "amber" ? "amber" : "cyan"}
                    title={activeNode.designation}
                    tag={activeNode.protocol}
                    elevated
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--arw-ink-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <ArwIcon icon={Cpu} size="xs" className="text-[var(--arw-cyan-text)]" />
                          <span className="arw-mono">{activeNode.sector}</span>
                        </span>
                        <span className="arw-mono text-[11px] text-[var(--arw-nominal-text)]">
                          {activeNode.snrDb > 0 ? `SNR ${activeNode.snrDb} dB` : "HIBERNATE"}
                        </span>
                      </div>

                      {/* Live SVG Carrier Waveform Monitor */}
                      <RelayWaveformSvg status={activeNode.status} pulseSeq={pulseSeq} />

                      <ArwGauge
                        value={activeNode.loadPct}
                        tone={activeNode.status === "amber" ? "amber" : "nominal"}
                        label={isZh ? "当前信道负载" : "CHANNEL THROUGHPUT"}
                        scanning={activeNode.status !== "offline"}
                      />

                      <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                        {isZh ? activeNode.notes.zh : activeNode.notes.en}
                      </p>

                      <div className="flex flex-wrap items-center gap-2">
                        <ArwButton
                          size="sm"
                          variant={activeNode.status === "amber" ? "amber" : "cyan"}
                          onClick={sendDiagnosticPulse}
                        >
                          <ArwIcon icon={Zap} size="xs" />
                          <span>
                            {activeNode.status === "offline"
                              ? isZh
                                ? "唤醒节点载波"
                                : "IGNITE CARRIER"
                              : isZh
                                ? "发射诊断脉冲"
                                : "SEND DIAGNOSTIC PULSE"}
                          </span>
                        </ArwButton>
                        <ArwButton
                          size="sm"
                          variant="ghost"
                          onClick={() => setRelays(INITIAL_RELAYS)}
                        >
                          <ArwIcon icon={RotateCcw} size="xs" />
                          <span>{isZh ? "复位阵列" : "RESET FLEET"}</span>
                        </ArwButton>
                      </div>

                      <div
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="arw-mono flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[10.5px]"
                      >
                        <span className="inline-flex items-center gap-1.5 text-[var(--arw-cyan-text)]">
                          <ArwIcon icon={Radio} size="xs" />
                          <span className="truncate">{lastPulseNote}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-[var(--arw-ink)]">
                          <ArwIcon icon={Activity} size="xs" />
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
