import { CheckCircle2, Cpu, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import { SmxAppShell, SmxBadge, SmxButton, SmxPanel, SmxTelemetryTrendSvg } from "../primitives";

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
  const [kpGain, setKpGain] = React.useState(1.8);
  const [committing, setCommitting] = React.useState(false);
  const [auditLog, setAuditLog] = React.useState<WriteRecord[]>([
    {
      id: "WR-901",
      device: "TURB-01",
      register: "DB101.DBD04",
      summary: "VALVE 78% · 142 bar · Kp 1.8",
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

  // Live step-response curve responding to valvePct & kpGain
  const responseSeries = React.useMemo(() => {
    const target = Math.min(96, Math.round(valvePct * 0.88 + (pressureBar - 40) * 0.08));
    const overshoot = Math.round((kpGain - 1) * 6);
    return [
      24,
      Math.min(98, Math.round(target * 0.62)),
      Math.min(99, target + overshoot),
      Math.max(15, target - Math.round(overshoot * 0.45)),
      Math.min(98, target + Math.round(overshoot * 0.2)),
      target,
      target,
      target,
    ];
  }, [valvePct, pressureBar, kpGain]);

  const setpointLine = responseSeries.map(() =>
    Math.min(96, Math.round(valvePct * 0.88 + (pressureBar - 40) * 0.08))
  );

  const handleCommit = () => {
    setCommitting(true);
    window.setTimeout(() => {
      setAuditLog((prev) => [
        {
          id: `WR-${902 + prev.length}`,
          device: device.id,
          register: device.register,
          summary: `VALVE ${valvePct}% · ${pressureBar} bar · Kp ${kpGain.toFixed(1)} (${estimatedMw} MW)`,
          time: "14:22:31",
        },
        ...prev,
      ]);
      setCommitting(false);
    }, 520);
  };

  return (
    <SmxAppShell
      locale={locale}
      activeSection="tuner"
      subtitle={`${device.id} · ${device.register} · CLOSED-LOOP PID`}
      headerActions={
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
      }
    >
      <div className="space-y-5">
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

        {/* Live PID Step Response Waveform */}
        <SmxPanel
          title={isZh ? "闭环 PID 阶跃响应实时仿真" : "CLOSED-LOOP PID STEP RESPONSE SIMULATION"}
          subtitle={`${device.id} · Kp=${kpGain.toFixed(1)} · SETPOINT ${valvePct}%`}
          action={<SmxBadge tone={thermalTone}>{estimatedMw} MW</SmxBadge>}
        >
          <SmxTelemetryTrendSvg
            primaryPoints={responseSeries}
            secondaryPoints={setpointLine}
            unitLabel="PID % RESPONSE"
          />
        </SmxPanel>

        {/* Sliders + Write Audit Log */}
        <div className="grid items-start gap-5 xl:grid-cols-12">
          <div className="min-w-0 xl:col-span-6">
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

                <div className="space-y-2">
                  <div className="smx-tabular flex items-center justify-between text-xs">
                    <label htmlFor="smx-kp-slider" className="font-bold">
                      {isZh ? "比例增益系数 (Kp)" : "Proportional Gain (Kp)"}
                    </label>
                    <span className="font-mono font-bold text-[var(--smx-ink)]">
                      {kpGain.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="smx-kp-slider"
                    type="range"
                    min={10}
                    max={30}
                    value={Math.round(kpGain * 10)}
                    onChange={(e) => setKpGain(Number(e.target.value) / 10)}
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

          <div className="min-w-0 xl:col-span-6">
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
    </SmxAppShell>
  );
}
