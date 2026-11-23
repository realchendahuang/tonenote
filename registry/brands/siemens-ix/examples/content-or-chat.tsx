import * as React from "react";
import { CheckCircle2, Cpu, Sliders, Terminal } from "lucide-react";
import { SmxBadge, SmxButton, SmxPanel, TurbineMark } from "../primitives";

interface DevicePreset {
  id: string;
  name: { zh: string; en: string };
  register: string;
  baseValve: number;
  basePressure: number;
  baseRpm: number;
}

const DEVICES: DevicePreset[] = [
  {
    id: "TURB-01",
    name: { zh: "1 号汽轮机", en: "Steam Turbine T-01" },
    register: "DB101.DBD04",
    baseValve: 78,
    basePressure: 142,
    baseRpm: 3000,
  },
  {
    id: "COMP-04",
    name: { zh: "4 号压缩机", en: "Gas Compressor C-04" },
    register: "DB409.DBD12",
    baseValve: 62,
    basePressure: 96,
    baseRpm: 2650,
  },
  {
    id: "COOL-07",
    name: { zh: "7 号冷却泵", en: "Cooling Loop L-07" },
    register: "DB712.DBD20",
    baseValve: 68,
    basePressure: 44,
    baseRpm: 1480,
  },
];

interface WriteRecord {
  id: string;
  device: string;
  register: string;
  summary: string;
  time: string;
}

export default function SiemensIxParameterInspectorExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [deviceId, setDeviceId] = React.useState("TURB-01");
  const [valvePct, setValvePct] = React.useState(78);
  const [pressureBar, setPressureBar] = React.useState(142);
  const [committing, setCommitting] = React.useState(false);
  const [auditLog, setAuditLog] = React.useState<WriteRecord[]>([
    {
      id: "WR-901",
      device: "TURB-01",
      register: "DB101.DBD04",
      summary: "VALVE 78% · 142 bar",
      time: "14:12:08",
    },
  ]);

  const device = DEVICES.find((d) => d.id === deviceId) ?? DEVICES[0];

  const handleSelectDevice = (d: DevicePreset) => {
    setDeviceId(d.id);
    setValvePct(d.baseValve);
    setPressureBar(d.basePressure);
  };

  const estimatedMw = ((valvePct / 100) * (pressureBar / 140) * 212).toFixed(1);
  const bearingTemp = Math.round(64 + valvePct * 0.28 + (pressureBar > 155 ? 12 : 0));
  const thermalTone = bearingTemp >= 95 ? "alarm" : bearingTemp >= 88 ? "warning" : "mint";

  const handleCommit = () => {
    setCommitting(true);
    window.setTimeout(() => {
      setAuditLog((prev) => [
        {
          id: `WR-${902 + prev.length}`,
          device: device.id,
          register: device.register,
          summary: `VALVE ${valvePct}% · ${pressureBar} bar (${estimatedMw} MW)`,
          time: "14:22:31",
        },
        ...prev,
      ]);
      setCommitting(false);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        color: "var(--smx-ink)",
        fontFamily: "var(--smx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Unit Switcher */}
        <div
          style={{
            backgroundColor: "var(--smx-bg-header)",
            borderColor: "var(--smx-border)",
            borderRadius: "var(--smx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <TurbineMark className="h-7 w-7" />
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[var(--smx-teal-ink)] uppercase">
                {isZh ? "PLC 设备参数检视与 PID 调优台" : "DEVICE PARAMETER & PID SETPOINT TUNER"}
              </div>
              <div className="text-sm font-bold text-[var(--smx-ink)]">
                {device.id} · {isZh ? device.name.zh : device.name.en}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DEVICES.map((d) => {
              const active = d.id === device.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => handleSelectDevice(d)}
                  style={{
                    backgroundColor: active ? "var(--smx-teal)" : "var(--smx-bg-canvas)",
                    color: active ? "var(--smx-ink-on-teal)" : "var(--smx-ink-secondary)",
                    borderColor: active ? "var(--smx-teal)" : "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="smx-relay cursor-pointer border px-2.5 py-1 font-mono text-xs font-bold"
                >
                  {d.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Calculated Telemetry Strip */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div
            style={{
              backgroundColor: "var(--smx-bg-surface)",
              borderColor: "var(--smx-border)",
              borderRadius: "var(--smx-radius-md)",
            }}
            className="border p-4"
          >
            <div className="font-mono text-[10px] text-[var(--smx-ink-muted)]">
              ESTIMATED OUTPUT
            </div>
            <div className="smx-tabular mt-1 font-mono text-2xl font-bold text-[var(--smx-teal-ink)]">
              {estimatedMw} MW
            </div>
          </div>
          <div
            style={{
              backgroundColor: "var(--smx-bg-surface)",
              borderColor: "var(--smx-border)",
              borderRadius: "var(--smx-radius-md)",
            }}
            className="border p-4"
          >
            <div className="font-mono text-[10px] text-[var(--smx-ink-muted)]">
              SYNCHRONOUS SPEED
            </div>
            <div className="smx-tabular mt-1 font-mono text-2xl font-bold text-[var(--smx-ink)]">
              {device.baseRpm.toLocaleString("en-US")} RPM
            </div>
          </div>
          <div
            style={{
              backgroundColor: "var(--smx-bg-surface)",
              borderColor:
                thermalTone === "alarm"
                  ? "var(--smx-alarm)"
                  : thermalTone === "warning"
                    ? "var(--smx-warning)"
                    : "var(--smx-border)",
              borderRadius: "var(--smx-radius-md)",
            }}
            className="flex items-center justify-between border p-4"
          >
            <div>
              <div className="font-mono text-[10px] text-[var(--smx-ink-muted)]">BEARING TEMP</div>
              <div className="smx-tabular mt-1 font-mono text-2xl font-bold text-[var(--smx-ink)]">
                {bearingTemp} °C
              </div>
            </div>
            <SmxBadge tone={thermalTone} liveDot={thermalTone === "mint"}>
              {thermalTone === "alarm"
                ? isZh
                  ? "超温告警"
                  : "CRITICAL"
                : thermalTone === "warning"
                  ? isZh
                    ? "接近上限"
                    : "WARNING"
                  : isZh
                    ? "标称区间"
                    : "NOMINAL"}
            </SmxBadge>
          </div>
        </div>

        {/* Sliders + Write Audit Log */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <SmxPanel
              title={isZh ? "PID 实时设定点调节" : "LIVE PID SETPOINT CONTROLS"}
              subtitle={device.register}
            >
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="smx-tabular flex items-center justify-between text-xs">
                    <label
                      htmlFor="smx-valve-slider"
                      className="flex items-center gap-1.5 font-bold"
                    >
                      <Sliders size={13} className="text-[var(--smx-teal-ink)]" />
                      <span>{isZh ? "主进气调门开度" : "Main Inlet Valve Aperture"}</span>
                    </label>
                    <span className="font-mono font-bold text-[var(--smx-teal-ink)]">
                      {valvePct}%
                    </span>
                  </div>
                  <input
                    id="smx-valve-slider"
                    type="range"
                    min={20}
                    max={100}
                    value={valvePct}
                    onChange={(e) => setValvePct(Number(e.target.value))}
                    className="w-full accent-[var(--smx-teal)]"
                  />
                </div>

                <div className="space-y-2">
                  <div className="smx-tabular flex items-center justify-between text-xs">
                    <label htmlFor="smx-press-slider" className="font-bold">
                      {isZh ? "母管蒸汽压力目标" : "Steam Header Pressure Target"}
                    </label>
                    <span className="font-mono font-bold text-[var(--smx-mint-ink)]">
                      {pressureBar} bar
                    </span>
                  </div>
                  <input
                    id="smx-press-slider"
                    type="range"
                    min={40}
                    max={175}
                    value={pressureBar}
                    onChange={(e) => setPressureBar(Number(e.target.value))}
                    className="w-full accent-[var(--smx-teal)]"
                  />
                </div>

                <SmxButton
                  variant={thermalTone === "alarm" ? "alarm" : "primary"}
                  loading={committing}
                  onClick={handleCommit}
                  className="w-full"
                >
                  <Cpu size={14} />
                  <span>
                    {committing
                      ? isZh
                        ? "正在通过 OPC-UA 写入…"
                        : "Committing via OPC-UA…"
                      : isZh
                        ? `写入 ${device.register} 设定点`
                        : `Commit Setpoint to ${device.register}`}
                  </span>
                </SmxButton>
              </div>
            </SmxPanel>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <SmxPanel title={isZh ? "寄存器写入审计日志" : "OPC-UA WRITE AUDIT LOG"}>
              <div className="space-y-2.5">
                {auditLog.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--smx-bg-canvas)",
                      borderColor: "var(--smx-border)",
                      borderRadius: "var(--smx-radius-sm)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 border p-3"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="font-bold text-[var(--smx-teal-ink)]">{item.id}</span>
                        <span className="font-semibold text-[var(--smx-ink)]">{item.device}</span>
                        <span className="text-[11px] text-[var(--smx-ink-muted)]">
                          {item.register}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-[var(--smx-ink-secondary)]">
                        <Terminal size={12} />
                        <span>{item.summary}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="smx-tabular font-mono text-[11px] text-[var(--smx-ink-muted)]">
                        {item.time}
                      </span>
                      <SmxBadge tone="mint">
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 size={11} />
                          OK
                        </span>
                      </SmxBadge>
                    </div>
                  </div>
                ))}
              </div>
            </SmxPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
