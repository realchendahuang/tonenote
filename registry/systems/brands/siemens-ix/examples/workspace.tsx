import { Check, Cpu, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  SmxAppShell,
  SmxBadge,
  type SmxBadgeTone,
  SmxButton,
  SmxPanel,
  SmxTelemetryTrendSvg,
} from "../primitives";

interface PlcNode {
  tag: string;
  device: { zh: string; en: string };
  line: "HALL-A" | "HALL-B" | "UTILITY";
  severity: "alarm" | "warning" | "mint" | "info";
  address: string;
  cycleMs: string;
  reading: string;
  series: number[];
  diagNote: { zh: string; en: string };
}

const PLC_NODES: PlcNode[] = [
  {
    tag: "PLC-A101",
    device: { zh: "1 号汽轮机调速器", en: "Turbine-01 Speed Governor" },
    line: "HALL-A",
    severity: "mint",
    address: "DB101.DBD04",
    cycleMs: "4.2 ms",
    reading: "3,000 RPM",
    series: [84, 85, 86, 86, 87, 86, 87, 88],
    diagNote: {
      zh: "PID 跟踪误差 < 0.02%，全部双冗余通道健康",
      en: "PID error < 0.02%; dual-redundant channels healthy",
    },
  },
  {
    tag: "PLC-A204",
    device: { zh: "2 号燃机前轴承监测", en: "Turbine-02 Bearing Monitor" },
    line: "HALL-A",
    severity: "warning",
    address: "DB204.DBW18",
    cycleMs: "6.8 ms",
    reading: "94.2 °C",
    series: [72, 75, 78, 82, 86, 90, 93, 94],
    diagNote: {
      zh: "油膜温度高于 90 °C 预警线，建议提高冷却流量",
      en: "Oil film temp above 90 °C warning; raise lube cooling",
    },
  },
  {
    tag: "PLC-B409",
    device: { zh: "4 号压缩机防喘振阀", en: "Compressor-04 Anti-Surge PLC" },
    line: "HALL-B",
    severity: "alarm",
    address: "DB409.DBX01",
    cycleMs: "2.1 ms",
    reading: "TRIPPED",
    series: [68, 74, 84, 95, 98, 42, 18, 12],
    diagNote: {
      zh: "振动峰值 9.4 mm/s 触发紧急联锁停机，需现场复核",
      en: "Vibration 9.4 mm/s triggered hard interlock trip",
    },
  },
  {
    tag: "PLC-U712",
    device: { zh: "7 号循环水变频泵", en: "Cooling Skid-07 VFD Controller" },
    line: "UTILITY",
    severity: "mint",
    address: "DB712.DBD20",
    cycleMs: "8.5 ms",
    reading: "48.0 Hz",
    series: [64, 65, 66, 65, 67, 66, 66, 67],
    diagNote: {
      zh: "闭式回路进出口温差稳定在 7.7 °C",
      en: "Closed-loop delta-T nominal at 7.7 °C",
    },
  },
  {
    tag: "PLC-U730",
    device: { zh: "辅助变电站谐波仪", en: "Substation Harmonic Analyzer" },
    line: "UTILITY",
    severity: "info",
    address: "DB730.DBD08",
    cycleMs: "12.0 ms",
    reading: "THD 1.4%",
    series: [28, 30, 29, 31, 30, 28, 29, 30],
    diagNote: {
      zh: "计划于本周日 02:00 进行固件安全补丁升级",
      en: "Scheduled firmware patch window Sunday 02:00",
    },
  },
];

const SEV_LABELS: Record<PlcNode["severity"], { zh: string; en: string; tone: SmxBadgeTone }> = {
  alarm: { zh: "Critical", en: "Critical", tone: "alarm" },
  warning: { zh: "Warning", en: "Warning", tone: "warning" },
  info: { zh: "Info", en: "Info", tone: "info" },
  mint: { zh: "Nominal", en: "Nominal", tone: "mint" },
};

export default function SiemensIxWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [lineFilter, setLineFilter] = React.useState<"ALL" | PlcNode["line"]>("ALL");
  const [sevFilter, setSevFilter] = React.useState<"ALL" | PlcNode["severity"]>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedTag, setSelectedTag] = React.useState("PLC-B409");
  const [ackLoading, setAckLoading] = React.useState(false);
  const [ackedTags, setAckedTags] = React.useState<Record<string, boolean>>({});

  const visible = PLC_NODES.filter((n) => {
    if (lineFilter !== "ALL" && n.line !== lineFilter) return false;
    if (sevFilter !== "ALL" && n.severity !== sevFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      n.tag.toLowerCase().includes(q) ||
      n.address.toLowerCase().includes(q) ||
      n.device.en.toLowerCase().includes(q) ||
      n.device.zh.includes(q)
    );
  });

  const activeNode = visible.find((n) => n.tag === selectedTag) ?? visible[0] ?? PLC_NODES[0];

  const handleReset = () => {
    setLineFilter("ALL");
    setSevFilter("ALL");
    setQuery("");
  };

  const handleAck = () => {
    setAckLoading(true);
    window.setTimeout(() => {
      setAckedTags((prev) => ({ ...prev, [activeNode.tag]: true }));
      setAckLoading(false);
    }, 520);
  };

  return (
    <SmxAppShell
      locale={locale}
      activeSection="fleet"
      subtitle={
        isZh
          ? `在线 PLC 节点 ${visible.length} / ${PLC_NODES.length}`
          : `Active PLC Fleet · ${visible.length} of ${PLC_NODES.length} nodes`
      }
    >
      <div className="space-y-5">
        {/* Official ix-category-filter Style Toolbar */}
        <div
          style={{
            backgroundColor: "var(--smx-bg-surface)",
            borderColor: "var(--smx-border)",
            borderRadius: "var(--smx-radius-md)",
          }}
          className="space-y-3 border p-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "HALL-A", "HALL-B", "UTILITY"] as const).map((line) => (
                <button
                  key={line}
                  type="button"
                  onClick={() => setLineFilter(line)}
                  style={{
                    backgroundColor:
                      lineFilter === line ? "var(--smx-teal)" : "var(--smx-bg-canvas)",
                    color:
                      lineFilter === line ? "var(--smx-ink-on-teal)" : "var(--smx-ink-secondary)",
                    borderColor: lineFilter === line ? "var(--smx-teal)" : "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="smx-relay cursor-pointer border px-2.5 py-1 text-[11px] font-bold"
                >
                  {line === "ALL" ? (isZh ? "全部车间" : "All Halls") : line}
                </button>
              ))}
              <span className="mx-1 hidden h-4 w-px bg-[var(--smx-border)] sm:inline-block" />
              {(["ALL", "alarm", "warning", "mint", "info"] as const).map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSevFilter(sev)}
                  style={{
                    backgroundColor:
                      sevFilter === sev ? "var(--smx-bg-elevated)" : "var(--smx-bg-canvas)",
                    borderColor: sevFilter === sev ? "var(--smx-teal)" : "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="smx-relay cursor-pointer border px-2.5 py-1 text-[11px] font-semibold text-[var(--smx-ink)]"
                >
                  {sev === "ALL"
                    ? isZh
                      ? "全级别"
                      : "All Levels"
                    : isZh
                      ? SEV_LABELS[sev].zh
                      : SEV_LABELS[sev].en}
                </button>
              ))}
            </div>

            <div className="relative min-w-0 flex-1 sm:max-w-[240px]">
              <Search
                size={13}
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--smx-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索节点编号或 DB 地址…" : "Search tag or DB address…"}
                aria-label={isZh ? "搜索 PLC 设备" : "Search PLC nodes"}
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border-strong)",
                  borderRadius: "var(--smx-radius-md)",
                  color: "var(--smx-ink)",
                }}
                className="smx-input-ring w-full border py-1.5 pr-3 pl-8 text-xs outline-none"
              />
            </div>
          </div>
        </div>

        {/* Split Table + Live Waveform Node Inspector */}
        <div className="grid items-start gap-5 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-7">
            <SmxPanel title={isZh ? "PLC 节点实时状态表" : "ACTIVE PLC NODE INVENTORY"}>
              {visible.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-md)",
                  }}
                  className="flex flex-col items-center justify-center gap-3 border border-dashed px-4 py-10 text-center"
                >
                  <SlidersHorizontal size={22} className="text-[var(--smx-ink-muted)]" />
                  <div>
                    <div className="text-sm font-bold text-[var(--smx-ink)]">
                      {isZh ? "无匹配的 PLC 节点记录" : "No Matching PLC Nodes"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--smx-ink-muted)]">
                      {isZh
                        ? "当前车间、告警等级或关键词未命中节点，可一键恢复全量清单。"
                        : "Your active hall, severity, or search filters returned zero nodes."}
                    </p>
                  </div>
                  <SmxButton variant="primary" size="sm" onClick={handleReset}>
                    <RotateCcw size={13} />
                    <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                  </SmxButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--smx-border)] text-[10px] tracking-[0.06em] text-[var(--smx-ink-muted)] uppercase">
                        <th className="py-2 pr-3 font-semibold">{isZh ? "节点" : "Tag"}</th>
                        <th className="py-2 pr-3 font-semibold">{isZh ? "设备名称" : "Device"}</th>
                        <th className="py-2 pr-3 font-semibold">{isZh ? "状态" : "Severity"}</th>
                        <th className="py-2 pr-3 font-semibold">OPC-UA</th>
                        <th className="py-2 text-right font-semibold">
                          {isZh ? "实时读数" : "Reading"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--smx-border)]">
                      {visible.map((node) => {
                        const isSel = node.tag === activeNode.tag;
                        const sev = SEV_LABELS[node.severity];
                        return (
                          <tr
                            key={node.tag}
                            onClick={() => setSelectedTag(node.tag)}
                            style={{
                              backgroundColor: isSel ? "var(--smx-teal-soft)" : "transparent",
                            }}
                            className="smx-relay cursor-pointer hover:bg-[var(--smx-bg-hover)]"
                          >
                            <td className="py-2.5 pr-3 font-mono font-bold text-[var(--smx-teal-ink)]">
                              {node.tag}
                            </td>
                            <td className="py-2.5 pr-3">
                              <div className="font-semibold text-[var(--smx-ink)]">
                                {isZh ? node.device.zh : node.device.en}
                              </div>
                              <div className="font-mono text-[10px] text-[var(--smx-ink-muted)]">
                                {node.line} · {node.cycleMs}
                              </div>
                            </td>
                            <td className="py-2.5 pr-3">
                              <SmxBadge tone={sev.tone} liveDot={node.severity === "mint"}>
                                {isZh ? sev.zh : sev.en}
                              </SmxBadge>
                            </td>
                            <td className="py-2.5 pr-3 font-mono text-[11px] text-[var(--smx-ink-secondary)]">
                              {node.address}
                            </td>
                            <td className="smx-tabular py-2.5 text-right font-mono font-bold text-[var(--smx-ink)]">
                              {node.reading}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </SmxPanel>
          </div>

          <div className="min-w-0 xl:col-span-5">
            <SmxPanel
              elevated
              title={isZh ? "单机诊断与实时采样" : "NODE DIAGNOSTIC INSPECTOR"}
              subtitle={activeNode.tag}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[var(--smx-ink)]">
                      {isZh ? activeNode.device.zh : activeNode.device.en}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[var(--smx-ink-muted)]">
                      {activeNode.line} · {activeNode.address}
                    </div>
                  </div>
                  <SmxBadge
                    tone={SEV_LABELS[activeNode.severity].tone}
                    liveDot={activeNode.severity === "mint"}
                  >
                    {SEV_LABELS[activeNode.severity].en}
                  </SmxBadge>
                </div>

                {/* Live Node Signal Trend SVG */}
                <div
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="border p-2.5"
                >
                  <SmxTelemetryTrendSvg
                    primaryPoints={activeNode.series}
                    secondaryPoints={activeNode.series.map((v) => Math.max(10, v - 12))}
                    unitLabel={activeNode.tag}
                  />
                </div>

                <div
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="smx-tabular grid grid-cols-2 gap-3 border p-3 font-mono text-xs"
                >
                  <div>
                    <div className="text-[10px] text-[var(--smx-ink-muted)]">LIVE VALUE</div>
                    <div className="mt-0.5 font-bold text-[var(--smx-ink)]">
                      {activeNode.reading}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--smx-ink-muted)]">SCAN CYCLE</div>
                    <div className="mt-0.5 font-bold text-[var(--smx-teal-ink)]">
                      {activeNode.cycleMs}
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--smx-ink-secondary)]">
                  {isZh ? activeNode.diagNote.zh : activeNode.diagNote.en}
                </p>

                {ackedTags[activeNode.tag] ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--smx-mint-soft)",
                      color: "var(--smx-mint-ink)",
                      borderRadius: "var(--smx-radius-sm)",
                    }}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
                  >
                    <Check size={14} />
                    <span>{isZh ? "节点状态已确认签收" : "Node Diagnostic Acknowledged"}</span>
                  </div>
                ) : (
                  <SmxButton
                    variant={activeNode.severity === "alarm" ? "alarm" : "primary"}
                    loading={ackLoading}
                    onClick={handleAck}
                    className="w-full"
                  >
                    <Cpu size={14} />
                    <span>
                      {ackLoading
                        ? isZh
                          ? "正在写入确认位…"
                          : "Acknowledging…"
                        : activeNode.severity === "alarm"
                          ? isZh
                            ? "签收联锁告警并记录工单"
                            : "Acknowledge Interlock Alarm"
                          : isZh
                            ? "执行 PLC 自检诊断"
                            : "Run PLC Self-Diagnostic"}
                    </span>
                  </SmxButton>
                )}
              </div>
            </SmxPanel>
          </div>
        </div>
      </div>
    </SmxAppShell>
  );
}
