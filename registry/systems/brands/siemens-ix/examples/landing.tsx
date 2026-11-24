import {
  Activity,
  AlertTriangle,
  Check,
  Cpu,
  Factory,
  Gauge,
  Info,
  ShieldAlert,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  type PidNodeId,
  SmxAppShell,
  SmxBadge,
  type SmxBadgeTone,
  SmxButton,
  SmxEventListItem,
  SmxPanel,
  SmxPidTopologySvg,
  SmxTelemetryTrendSvg,
} from "../primitives";

interface PlantUnit {
  id: PidNodeId;
  name: { zh: string; en: string };
  line: string;
  tone: SmxBadgeTone;
  statusLabel: { zh: string; en: string };
  metric: string;
  subMetric: string;
  loadPct: number;
  trend: number[];
  eff: number[];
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
    trend: [82, 84, 86, 89, 90, 91, 90, 92, 91],
    eff: [68, 69, 71, 72, 72, 73, 73, 74, 73],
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
    trend: [74, 76, 79, 82, 85, 86, 84, 83, 82],
    eff: [64, 64, 65, 63, 62, 61, 61, 62, 62],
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
    trend: [72, 75, 81, 88, 96, 52, 24, 15, 12],
    eff: [66, 65, 62, 54, 42, 20, 14, 12, 12],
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
    trend: [65, 67, 66, 68, 69, 68, 67, 68, 68],
    eff: [78, 78, 79, 79, 80, 79, 80, 80, 80],
  },
];

export default function SiemensIxLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedUnitId, setSelectedUnitId] = React.useState<PidNodeId>("TURB-01");
  const [severityView, setSeverityView] = React.useState<"all" | "alarm" | "warning" | "mint">(
    "all"
  );
  const [polling, setPolling] = React.useState(false);
  const [pollStatus, setPollStatus] = React.useState<string | null>(null);
  const [ackedEvents, setAckedEvents] = React.useState<Record<string, boolean>>({});

  const selectedUnit = UNITS.find((u) => u.id === selectedUnitId) ?? UNITS[0];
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
    }, 560);
  };

  return (
    <SmxAppShell
      locale={locale}
      activeSection="overview"
      subtitle="COMBINED-CYCLE POWER BLOCK 04 · OPC-UA v4.2"
      headerActions={
        <SmxButton variant="primary" size="sm" loading={polling} onClick={handlePollNow}>
          <Activity size={13} />
          <span>
            {polling
              ? isZh
                ? "轮询 PLC 中…"
                : "Polling PLC…"
              : isZh
                ? "同步全厂快照"
                : "Sync Snapshot"}
          </span>
        </SmxButton>
      }
    >
      <div className="space-y-5">
        {/* Plant-Wide KPI Bar (ix-kpi style) */}
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              icon: Zap,
              label: isZh ? "全厂实时并网出力" : "GRID NET OUTPUT",
              val: "347.0 MW",
              delta: "+2.4%",
              tone: "var(--smx-mint-ink)",
            },
            {
              icon: Gauge,
              label: isZh ? "蒸汽母管压力" : "HEADER PRESSURE",
              val: "142.6 bar",
              delta: "NOMINAL",
              tone: "var(--smx-teal-ink)",
            },
            {
              icon: Factory,
              label: isZh ? "综合设备效率 (OEE)" : "PLANT OEE",
              val: "94.6%",
              delta: "148 DAYS",
              tone: "var(--smx-mint-ink)",
            },
            {
              icon: ShieldAlert,
              label: isZh ? "活跃硬联锁告警" : "ACTIVE INTERLOCKS",
              val: "01 CRI · 01 WRN",
              delta: "HALL-B",
              tone: "var(--smx-alarm-ink)",
            },
          ].map((kpi) => (
            <div
              key={kpi.label}
              style={{
                backgroundColor: "var(--smx-bg-surface)",
                borderColor: "var(--smx-border)",
                borderRadius: "var(--smx-radius-md)",
              }}
              className="flex flex-col justify-between gap-2 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2 text-[10.5px] font-bold tracking-[0.05em] text-[var(--smx-ink-muted)] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <kpi.icon size={13} className="text-[var(--smx-teal-ink)]" />
                  <span>{kpi.label}</span>
                </span>
                <span style={{ color: kpi.tone }} className="font-mono">
                  {kpi.delta}
                </span>
              </div>
              <div className="smx-tabular font-mono text-xl font-bold text-[var(--smx-ink)]">
                {kpi.val}
              </div>
            </div>
          ))}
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

        {/* Interactive P&ID Topology + Live Dual-Channel SCADA Waveform */}
        <div className="grid gap-5 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-6">
            <SmxPanel
              title={
                isZh ? "联合循环 P&ID 工艺拓扑（点击机组切换曲线）" : "COMBINED-CYCLE P&ID TOPOLOGY"
              }
              subtitle={isZh ? `当前选中：${selectedUnit.id}` : `Selected unit: ${selectedUnit.id}`}
              action={
                <SmxBadge tone={selectedUnit.tone} liveDot={selectedUnit.tone === "mint"}>
                  {isZh ? selectedUnit.statusLabel.zh : selectedUnit.statusLabel.en}
                </SmxBadge>
              }
            >
              <SmxPidTopologySvg selectedUnit={selectedUnitId} onSelectUnit={setSelectedUnitId} />
            </SmxPanel>
          </div>

          <div className="min-w-0 xl:col-span-6">
            <SmxPanel
              title={`${selectedUnit.id} · ${isZh ? "实时负荷与热效率曲线" : "LOAD & EFFICIENCY TREND"}`}
              subtitle={selectedUnit.subMetric}
              action={
                <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-teal-ink)]">
                  {selectedUnit.metric}
                </span>
              }
            >
              <SmxTelemetryTrendSvg
                primaryPoints={selectedUnit.trend}
                secondaryPoints={selectedUnit.eff}
                unitLabel={selectedUnit.id === "COOL-07" ? "M3/H" : "MW"}
              />
            </SmxPanel>
          </div>
        </div>

        {/* Severity Filter Strip + Live Plant Unit Matrix + Alarm Event List */}
        <div className="grid gap-5 xl:grid-cols-12">
          <div className="min-w-0 space-y-4 xl:col-span-7">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                {
                  key: "all" as const,
                  icon: Info,
                  label: isZh ? "全部机组" : "All Units",
                  count: "04",
                  border: "var(--smx-info)",
                  bg: "var(--smx-info-soft)",
                  ink: "var(--smx-info-ink)",
                },
                {
                  key: "alarm" as const,
                  icon: ShieldAlert,
                  label: "Critical",
                  count: "01",
                  border: "var(--smx-alarm)",
                  bg: "var(--smx-alarm-soft)",
                  ink: "var(--smx-alarm-ink)",
                },
                {
                  key: "warning" as const,
                  icon: AlertTriangle,
                  label: "Warning",
                  count: "01",
                  border: "var(--smx-warning)",
                  bg: "var(--smx-warning-soft)",
                  ink: "var(--smx-warning-ink)",
                },
                {
                  key: "mint" as const,
                  icon: Cpu,
                  label: "Nominal",
                  count: "02",
                  border: "var(--smx-mint)",
                  bg: "var(--smx-mint-soft)",
                  ink: "var(--smx-mint-ink)",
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
                    className="smx-relay flex cursor-pointer items-center justify-between border border-l-4 px-3 py-2 text-left text-xs font-bold"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <strip.icon size={13} />
                      <span>{strip.label}</span>
                    </span>
                    <span className="smx-tabular font-mono">{strip.count}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {visibleUnits.map((unit) => {
                const isSel = unit.id === selectedUnitId;
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedUnitId(unit.id)}
                    style={{
                      backgroundColor: isSel ? "var(--smx-bg-elevated)" : "var(--smx-bg-surface)",
                      borderColor: isSel ? "var(--smx-teal)" : "var(--smx-border)",
                      borderRadius: "var(--smx-radius-md)",
                    }}
                    className="smx-relay cursor-pointer space-y-2.5 border p-4 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--smx-teal-ink)]">
                        {unit.id}
                      </span>
                      <SmxBadge tone={unit.tone} liveDot={unit.tone === "mint"}>
                        {isZh ? unit.statusLabel.zh : unit.statusLabel.en}
                      </SmxBadge>
                    </div>
                    <div className="text-sm font-bold text-[var(--smx-ink)]">
                      {isZh ? unit.name.zh : unit.name.en}
                    </div>
                    <div className="smx-tabular flex items-baseline justify-between font-mono text-xs">
                      <span className="text-lg font-bold text-[var(--smx-ink)]">{unit.metric}</span>
                      <span className="text-[var(--smx-ink-muted)]">LOAD {unit.loadPct}%</span>
                    </div>
                    <div className="font-mono text-[11px] text-[var(--smx-ink-muted)]">
                      {unit.subMetric}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live SCADA Alarm Event List (ix-event-list) */}
          <div className="min-w-0 xl:col-span-5">
            <SmxPanel
              title={isZh ? "实时告警与事件流 (ix-event-list)" : "LIVE ALARM & EVENT LIST"}
              subtitle="OPC-UA SUBSCRIPTION · LIVE"
            >
              <div className="space-y-2.5">
                {[
                  {
                    id: "EV-901",
                    tone: "alarm" as const,
                    ts: "14:19:42",
                    src: "COMP-04 · DB409",
                    msg: isZh
                      ? "喘振保护联锁跳闸（轴振峰值 9.4 mm/s）"
                      : "Anti-surge hard interlock trip (vibration 9.4 mm/s)",
                  },
                  {
                    id: "EV-902",
                    tone: "warning" as const,
                    ts: "14:16:08",
                    src: "TURB-02 · DB204",
                    msg: isZh
                      ? "前轴承油膜温升越限（94.2 °C / 阈值 90 °C）"
                      : "Front bearing oil film above 90 °C threshold (94.2 °C)",
                  },
                  {
                    id: "EV-903",
                    tone: "mint" as const,
                    ts: "14:12:00",
                    src: "TURB-01 · DB101",
                    msg: isZh
                      ? "超临界主蒸汽压力稳态锁定在 142.6 bar"
                      : "Supercritical main steam locked at 142.6 bar",
                  },
                  {
                    id: "EV-904",
                    tone: "info" as const,
                    ts: "14:05:19",
                    src: "SUB-730 · FW",
                    msg: isZh
                      ? "周日 02:00 计划窗口已排期固件签名校验"
                      : "Firmware verification window queued Sunday 02:00",
                  },
                ].map((ev) => {
                  const acked = Boolean(ackedEvents[ev.id]);
                  return (
                    <SmxEventListItem
                      key={ev.id}
                      tone={acked ? "mint" : ev.tone}
                      timestamp={ev.ts}
                      source={ev.src}
                      message={ev.msg}
                      action={
                        ev.tone === "alarm" || ev.tone === "warning" ? (
                          acked ? (
                            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[var(--smx-mint-ink)]">
                              <Check size={12} />
                              ACK
                            </span>
                          ) : (
                            <SmxButton
                              variant={ev.tone === "alarm" ? "alarm" : "secondary"}
                              size="sm"
                              onClick={() => setAckedEvents((prev) => ({ ...prev, [ev.id]: true }))}
                            >
                              ACK
                            </SmxButton>
                          )
                        ) : undefined
                      }
                    />
                  );
                })}
              </div>
            </SmxPanel>
          </div>
        </div>
      </div>
    </SmxAppShell>
  );
}
