import * as React from "react";
import { Activity, AlertTriangle, Cpu, Factory, Gauge, Info, ShieldAlert, Zap } from "lucide-react";
import { SmxBadge, type SmxBadgeTone, SmxButton, SmxPanel, TurbineMark } from "../primitives";

interface PlantUnit {
  id: string;
  name: { zh: string; en: string };
  line: string;
  tone: SmxBadgeTone;
  statusLabel: { zh: string; en: string };
  metric: string;
  subMetric: string;
  loadPct: number;
  bars: number[];
}

const UNITS: PlantUnit[] = [
  {
    id: "TURB-01",
    name: { zh: "1 号超临界汽轮机", en: "Steam Turbine Unit 01" },
    line: "HALL-A · BAY 01",
    tone: "mint",
    statusLabel: { zh: "标称发电", en: "NOMINAL" },
    metric: "184.2 MW",
    subMetric: "3,000 RPM · 142.6 bar",
    loadPct: 91,
    bars: [84, 86, 89, 90, 91, 90, 92, 91],
  },
  {
    id: "TURB-02",
    name: { zh: "2 号联合循环燃气轮机", en: "Combined-Cycle Turbine 02" },
    line: "HALL-A · BAY 02",
    tone: "warning",
    statusLabel: { zh: "轴承温升", en: "BEARING WARN" },
    metric: "162.8 MW",
    subMetric: "2,998 RPM · 94.2 °C",
    loadPct: 82,
    bars: [76, 78, 80, 81, 84, 85, 83, 82],
  },
  {
    id: "COMP-04",
    name: { zh: "4 号高压离心压缩机", en: "Centrifugal Compressor 04" },
    line: "HALL-B · LINE 04",
    tone: "alarm",
    statusLabel: { zh: "喘振联锁", en: "SURGE ALARM" },
    metric: "0.0 MW",
    subMetric: "TRIPPED · VIB 9.4 mm/s",
    loadPct: 12,
    bars: [72, 74, 79, 86, 95, 42, 16, 12],
  },
  {
    id: "COOL-07",
    name: { zh: "7 号闭式循环冷却泵组", en: "Closed-Loop Cooling Skid 07" },
    line: "UTILITY · LOOP 07",
    tone: "mint",
    statusLabel: { zh: "稳定循环", en: "RUNNING" },
    metric: "4,820 m³/h",
    subMetric: "18.4 °C IN · 26.1 °C OUT",
    loadPct: 68,
    bars: [65, 67, 66, 68, 69, 68, 67, 68],
  },
];

export default function SiemensIxLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [severityView, setSeverityView] = React.useState<"all" | "alarm" | "warning" | "mint">(
    "all"
  );
  const [polling, setPolling] = React.useState(false);
  const [pollStatus, setPollStatus] = React.useState<string | null>(null);

  const visibleUnits =
    severityView === "all" ? UNITS : UNITS.filter((u) => u.tone === severityView);

  const handlePollNow = () => {
    setPolling(true);
    setPollStatus(null);
    window.setTimeout(() => {
      setPolling(false);
      setPollStatus(
        isZh
          ? "OPC-UA 全厂 128 个 PLC 节点快照已同步（延迟 14 ms），COMP-04 仍处于喘振联锁待确认。"
          : "Synced 128 plant OPC-UA nodes (14 ms RTT); COMP-04 surge interlock awaits acknowledgement."
      );
    }, 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        color: "var(--smx-ink)",
        fontFamily: "var(--smx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Industrial SCADA Header */}
      <header
        style={{
          backgroundColor: "var(--smx-bg-header)",
          borderColor: "var(--smx-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <TurbineMark className="h-8 w-8" />
            <div>
              <div className="text-sm font-bold tracking-[0.03em] text-[var(--smx-ink)]">
                {isZh ? "透平智控台 TurbineOS SCADA" : "TURBINEOS SCADA SUITE"}
              </div>
              <div className="font-mono text-[11px] text-[var(--smx-ink-muted)]">
                PLANT MUNICH-NORTH · OPC-UA v4.2
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SmxBadge tone="mint" liveDot>
              {isZh ? "OEE 94.6%" : "OEE 94.6%"}
            </SmxBadge>
            <SmxButton variant="primary" size="sm" loading={polling} onClick={handlePollNow}>
              <Activity size={13} />
              <span>
                {polling
                  ? isZh
                    ? "轮询 PLC 中…"
                    : "Polling PLC…"
                  : isZh
                    ? "立即同步全厂快照"
                    : "Sync Plant Snapshot"}
              </span>
            </SmxButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Signature Alarm Severity Strip */}
        <div className="grid gap-2.5 sm:grid-cols-4">
          {[
            {
              key: "alarm" as const,
              icon: ShieldAlert,
              label: isZh ? "Critical 紧急停机" : "Critical Alarms",
              count: "01",
              bg: "var(--smx-alarm-soft)",
              border: "var(--smx-alarm)",
              ink: "var(--smx-alarm-ink)",
            },
            {
              key: "warning" as const,
              icon: AlertTriangle,
              label: isZh ? "Warning 越限预警" : "Active Warnings",
              count: "01",
              bg: "var(--smx-warning-soft)",
              border: "var(--smx-warning)",
              ink: "var(--smx-warning-ink)",
            },
            {
              key: "mint" as const,
              icon: Cpu,
              label: isZh ? "Nominal 标称运行" : "Nominal Running",
              count: "02",
              bg: "var(--smx-mint-soft)",
              border: "var(--smx-mint)",
              ink: "var(--smx-mint-ink)",
            },
            {
              key: "all" as const,
              icon: Info,
              label: isZh ? "显示全部机组" : "All Plant Units",
              count: "04",
              bg: "var(--smx-info-soft)",
              border: "var(--smx-info)",
              ink: "var(--smx-info-ink)",
            },
          ].map((strip) => {
            const active = severityView === strip.key;
            return (
              <button
                key={strip.key}
                type="button"
                onClick={() => setSeverityView(strip.key)}
                style={{
                  backgroundColor: strip.bg,
                  borderColor: strip.border,
                  color: strip.ink,
                  borderRadius: "var(--smx-radius-sm)",
                  boxShadow: active ? `0 0 0 1px ${strip.border}` : "none",
                }}
                className="smx-relay flex cursor-pointer items-center justify-between border border-l-4 px-3.5 py-2.5 text-left"
              >
                <span className="inline-flex items-center gap-2 text-xs font-bold">
                  <strip.icon size={15} />
                  <span>{strip.label}</span>
                </span>
                <span className="smx-tabular font-mono text-base font-bold">{strip.count}</span>
              </button>
            );
          })}
        </div>

        {pollStatus ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--smx-teal-soft)",
              borderColor: "var(--smx-teal)",
              borderRadius: "var(--smx-radius-sm)",
            }}
            className="border px-3.5 py-2 text-xs font-medium text-[var(--smx-ink)]"
          >
            {pollStatus}
          </div>
        ) : null}

        {/* High-Density PLC Machine Telemetry Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleUnits.map((unit) => (
            <SmxPanel
              key={unit.id}
              className="overflow-hidden"
              title={`${unit.id} · ${isZh ? unit.name.zh : unit.name.en}`}
              subtitle={unit.line}
              action={
                <SmxBadge tone={unit.tone} liveDot={unit.tone === "mint"}>
                  {isZh ? unit.statusLabel.zh : unit.statusLabel.en}
                </SmxBadge>
              }
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div
                      style={{ fontFamily: "var(--smx-font-mono)" }}
                      className="smx-tabular text-2xl font-bold text-[var(--smx-ink)]"
                    >
                      {unit.metric}
                    </div>
                    <div
                      style={{ fontFamily: "var(--smx-font-mono)" }}
                      className="smx-tabular mt-0.5 text-xs text-[var(--smx-ink-muted)]"
                    >
                      {unit.subMetric}
                    </div>
                  </div>
                  <div className="text-right font-mono text-xs">
                    <div className="text-[10px] text-[var(--smx-ink-muted)]">LOAD</div>
                    <div
                      style={{
                        color:
                          unit.tone === "alarm"
                            ? "var(--smx-alarm-ink)"
                            : unit.tone === "warning"
                              ? "var(--smx-warning-ink)"
                              : "var(--smx-mint-ink)",
                      }}
                      className="smx-tabular font-bold"
                    >
                      {unit.loadPct}%
                    </div>
                  </div>
                </div>

                {/* High-Density Telemetry Load Sparkbars */}
                <div
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="grid h-14 grid-cols-8 items-end gap-1.5 border p-2"
                >
                  {unit.bars.map((val, idx) => (
                    <div
                      key={idx}
                      style={{
                        height: `${val}%`,
                        backgroundColor:
                          unit.tone === "alarm"
                            ? "var(--smx-alarm)"
                            : unit.tone === "warning"
                              ? "var(--smx-warning)"
                              : idx >= 6
                                ? "var(--smx-mint)"
                                : "var(--smx-teal)",
                      }}
                      className="w-full"
                    />
                  ))}
                </div>
              </div>
            </SmxPanel>
          ))}
        </div>

        {/* Plant KPI Summary Footer */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: Zap,
              label: isZh ? "全厂实时并网出力" : "Grid Net Output",
              val: "347.0 MW",
            },
            {
              icon: Gauge,
              label: isZh ? "蒸汽母管压力" : "Header Steam Pressure",
              val: "142.6 bar",
            },
            {
              icon: Factory,
              label: isZh ? "连续安全生产天数" : "Zero-Trip Uptime",
              val: isZh ? "148 天 · 99.91%" : "148 Days · 99.91%",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                backgroundColor: "var(--smx-bg-surface)",
                borderColor: "var(--smx-border)",
                borderRadius: "var(--smx-radius-md)",
              }}
              className="flex items-center justify-between gap-3 border p-4"
            >
              <div className="flex items-center gap-2.5 text-xs text-[var(--smx-ink-secondary)]">
                <kpi.icon size={16} className="text-[var(--smx-teal-ink)]" />
                <span>{kpi.label}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-ink)]">
                {kpi.val}
              </span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
