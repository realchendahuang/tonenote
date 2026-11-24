import { CheckCircle2, Cpu, Send, ShieldAlert, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  ASTRO_STATUS_META,
  type AstroStatus,
  AstroBadge,
  AstroButton,
  AstroClock,
  AstroPanel,
  AstroStatusSymbol,
  OtnMark,
} from "../primitives";

interface SubsystemMetric {
  id: string;
  name: { zh: string; en: string };
  status: AstroStatus;
  value: string;
  limit: string;
}

interface VehicleTelemetry {
  id: string;
  name: string;
  overall: AstroStatus;
  subsystems: SubsystemMetric[];
}

const VEHICLES: VehicleTelemetry[] = [
  {
    id: "OTN-309",
    name: "LEO-Recon-09",
    overall: "critical",
    subsystems: [
      {
        id: "adcs",
        name: { zh: "姿态控制 ADCS", en: "Attitude ADCS" },
        status: "critical",
        value: "SAFE-HOLD",
        limit: "ERR 2.4°",
      },
      {
        id: "eps",
        name: { zh: "电源母线 EPS", en: "Power Bus EPS" },
        status: "normal",
        value: "28.4 V",
        limit: "27–29 V",
      },
      {
        id: "thm",
        name: { zh: "热控回路 THM", en: "Thermal Loop" },
        status: "caution",
        value: "+37.8 °C",
        limit: "< +40 °C",
      },
      {
        id: "rf",
        name: { zh: "S 波段应答机", en: "S-Band Transponder" },
        status: "normal",
        value: "-84 dBm",
        limit: "> -98 dBm",
      },
    ],
  },
  {
    id: "OTN-402",
    name: "LEO-Relay-02",
    overall: "normal",
    subsystems: [
      {
        id: "adcs",
        name: { zh: "姿态控制 ADCS", en: "Attitude ADCS" },
        status: "normal",
        value: "NADIR 0.02°",
        limit: "< 0.10°",
      },
      {
        id: "eps",
        name: { zh: "电源母线 EPS", en: "Power Bus EPS" },
        status: "normal",
        value: "28.6 V",
        limit: "27–29 V",
      },
      {
        id: "thm",
        name: { zh: "热控回路 THM", en: "Thermal Loop" },
        status: "normal",
        value: "+24.1 °C",
        limit: "< +40 °C",
      },
      {
        id: "rf",
        name: { zh: "X 波段数传", en: "X-Band Payload" },
        status: "normal",
        value: "148 Mbps",
        limit: "NOMINAL",
      },
    ],
  },
  {
    id: "OTN-701",
    name: "LEO-Weather-01",
    overall: "serious",
    subsystems: [
      {
        id: "adcs",
        name: { zh: "姿态控制 ADCS", en: "Attitude ADCS" },
        status: "normal",
        value: "SUN-LOCK",
        limit: "< 0.10°",
      },
      {
        id: "eps",
        name: { zh: "电源母线 EPS", en: "Power Bus EPS" },
        status: "standby",
        value: "SHUNT RDY",
        limit: "BAT 94%",
      },
      {
        id: "thm",
        name: { zh: "热控回路 THM", en: "Thermal Loop" },
        status: "normal",
        value: "+21.9 °C",
        limit: "< +40 °C",
      },
      {
        id: "rf",
        name: { zh: "S 波段链路", en: "S-Band Downlink" },
        status: "serious",
        value: "SNR 6.8 dB",
        limit: "> 10 dB",
      },
    ],
  },
];

interface CommandLogEntry {
  seq: string;
  vehicle: string;
  opcode: string;
  label: { zh: string; en: string };
  status: "verified" | "uplinking";
  timeUtc: string;
}

const PRESET_COMMANDS = [
  {
    opcode: "CMD_ADCS_REACQ_STAR",
    zh: "重捕获星敏感器基准",
    en: "Reacquire Star Tracker Reference",
  },
  {
    opcode: "CMD_RF_SWITCH_REDUNDANT",
    zh: "切换至冗余 S 波段通道 B",
    en: "Switch to Redundant S-Band Chain B",
  },
  {
    opcode: "CMD_THM_OPEN_LOUVER_2",
    zh: "开启 2 号辐射散热百叶",
    en: "Open Radiator Louver Bank 2",
  },
];

export default function AstroCommandConsoleExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedVehicleId, setSelectedVehicleId] = React.useState("OTN-309");
  const [selectedCmd, setSelectedCmd] = React.useState(PRESET_COMMANDS[0].opcode);
  const [uplinking, setUplinking] = React.useState(false);
  const [logs, setLogs] = React.useState<CommandLogEntry[]>([
    {
      seq: "UL-1041",
      vehicle: "OTN-402",
      opcode: "CMD_SSR_DUMP_START",
      label: { zh: "启动固存高速下传", en: "Start Solid-State Recorder Dump" },
      status: "verified",
      timeUtc: "14:18:42Z",
    },
    {
      seq: "UL-1042",
      vehicle: "OTN-309",
      opcode: "CMD_TLM_HIGH_RATE",
      label: { zh: "切换高码率诊断遥测", en: "Enable High-Rate Diagnostic TLM" },
      status: "verified",
      timeUtc: "14:21:05Z",
    },
  ]);

  const vehicle = VEHICLES.find((v) => v.id === selectedVehicleId) ?? VEHICLES[0];

  const handleDispatch = () => {
    const cmd = PRESET_COMMANDS.find((c) => c.opcode === selectedCmd) ?? PRESET_COMMANDS[0];
    const seq = `UL-${1043 + logs.length}`;
    setUplinking(true);
    setLogs((prev) => [
      {
        seq,
        vehicle: vehicle.id,
        opcode: cmd.opcode,
        label: { zh: cmd.zh, en: cmd.en },
        status: "uplinking",
        timeUtc: "14:22:19Z",
      },
      ...prev,
    ]);

    window.setTimeout(() => {
      setLogs((prev) =>
        prev.map((item) => (item.seq === seq ? { ...item, status: "verified" } : item))
      );
      setUplinking(false);
    }, 700);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        color: "var(--ast-ink)",
        fontFamily: "var(--ast-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Console Header + Satellite Selector */}
        <div
          style={{
            backgroundColor: "var(--ast-bg-header)",
            borderColor: "var(--ast-border)",
            borderRadius: "var(--ast-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <OtnMark className="h-7 w-7" />
            <div>
              <div className="text-xs font-bold tracking-[0.06em] text-[var(--ast-accent)] uppercase">
                {isZh ? "遥测诊断与上行指令台" : "TELEMETRY TRIAGE & COMMAND UPLINK"}
              </div>
              <div className="text-sm font-bold text-[var(--ast-ink)]">
                {vehicle.id} · {vehicle.name}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {VEHICLES.map((v) => {
              const active = v.id === vehicle.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setSelectedVehicleId(v.id)}
                  style={{
                    backgroundColor: active ? "var(--ast-bg-elevated)" : "var(--ast-bg-canvas)",
                    borderColor: active ? "var(--ast-accent)" : "var(--ast-border)",
                    borderRadius: "var(--ast-radius-sm)",
                    fontFamily: "var(--ast-font-mono)",
                  }}
                  className="ast-tactical-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold text-[var(--ast-ink)]"
                >
                  <AstroStatusSymbol status={v.overall} size={12} />
                  <span>{v.id}</span>
                </button>
              );
            })}
            <AstroClock compact />
          </div>
        </div>

        {/* Subsystem 6-Tier Health Strip */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {vehicle.subsystems.map((sub) => {
            const meta = ASTRO_STATUS_META[sub.status];
            return (
              <div
                key={sub.id}
                style={{
                  backgroundColor: "var(--ast-bg-surface)",
                  borderColor:
                    sub.status === "critical" || sub.status === "serious"
                      ? meta.fillVar
                      : "var(--ast-border)",
                  borderRadius: "var(--ast-radius-md)",
                }}
                className="min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--ast-ink-secondary)]">
                    {isZh ? sub.name.zh : sub.name.en}
                  </span>
                  <AstroStatusSymbol status={sub.status} size={16} />
                </div>
                <div
                  style={{ fontFamily: "var(--ast-font-mono)" }}
                  className="ast-tabular text-lg font-bold text-[var(--ast-ink)]"
                >
                  {sub.value}
                </div>
                <div
                  style={{ fontFamily: "var(--ast-font-mono)", color: meta.inkVar }}
                  className="text-[11px] font-semibold"
                >
                  {isZh ? meta.label.zh : meta.label.en} · {sub.limit}
                </div>
              </div>
            );
          })}
        </div>

        {/* Split Command Queue Builder & Live Uplink Log */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <AstroPanel
              title={isZh ? "上行指令编排与发令" : "UPLINK COMMAND DISPATCH"}
              subtitle={isZh ? "仅限已过境锁定目标执行" : "Authorized for locked vehicle pass"}
            >
              <div className="space-y-3">
                {PRESET_COMMANDS.map((cmd) => {
                  const chosen = selectedCmd === cmd.opcode;
                  return (
                    <button
                      key={cmd.opcode}
                      type="button"
                      onClick={() => setSelectedCmd(cmd.opcode)}
                      style={{
                        backgroundColor: chosen ? "var(--ast-accent-soft)" : "var(--ast-bg-canvas)",
                        borderColor: chosen ? "var(--ast-accent)" : "var(--ast-border)",
                        borderRadius: "var(--ast-radius-md)",
                      }}
                      className="ast-tactical-transition flex w-full cursor-pointer flex-col gap-1 border p-3 text-left"
                    >
                      <span
                        style={{ fontFamily: "var(--ast-font-mono)" }}
                        className="text-xs font-bold text-[var(--ast-accent)]"
                      >
                        {cmd.opcode}
                      </span>
                      <span className="text-xs text-[var(--ast-ink-secondary)]">
                        {isZh ? cmd.zh : cmd.en}
                      </span>
                    </button>
                  );
                })}

                <div
                  style={{
                    backgroundColor: "var(--ast-bg-elevated)",
                    borderColor: "var(--ast-border)",
                    borderRadius: "var(--ast-radius-sm)",
                  }}
                  className="flex items-center justify-between border px-3 py-2 text-[11px]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[var(--ast-ink-muted)]">
                    <Cpu size={13} />
                    <span>{isZh ? "目标星载总线" : "Target Bus"}</span>
                  </span>
                  <span
                    style={{ fontFamily: "var(--ast-font-mono)" }}
                    className="font-bold text-[var(--ast-ink)]"
                  >
                    {vehicle.id} · CCSDS TC
                  </span>
                </div>

                <AstroButton
                  variant={vehicle.overall === "critical" ? "critical" : "primary"}
                  loading={uplinking}
                  onClick={handleDispatch}
                  className="w-full"
                >
                  {vehicle.overall === "critical" ? <ShieldAlert size={14} /> : <Send size={14} />}
                  <span>
                    {uplinking
                      ? isZh
                        ? "正在上行注入并等待回执…"
                        : "Uplinking & Awaiting ACK…"
                      : isZh
                        ? `向 ${vehicle.id} 注入指令`
                        : `Transmit Command to ${vehicle.id}`}
                  </span>
                </AstroButton>
              </div>
            </AstroPanel>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <AstroPanel
              title={isZh ? "上行队列与星上回执日志" : "COMMAND QUEUE & VERIFICATION LOG"}
              action={
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ast-status-normal-ink)]">
                  <Zap size={12} />
                  <span>{isZh ? "实时回执" : "LIVE ACK"}</span>
                </span>
              }
            >
              <div className="space-y-2.5">
                {logs.map((entry) => (
                  <div
                    key={entry.seq}
                    style={{
                      backgroundColor: "var(--ast-bg-canvas)",
                      borderColor: "var(--ast-border)",
                      borderRadius: "var(--ast-radius-md)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 border p-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--ast-font-mono)" }}
                          className="text-xs font-bold text-[var(--ast-accent)]"
                        >
                          {entry.seq}
                        </span>
                        <span
                          style={{ fontFamily: "var(--ast-font-mono)" }}
                          className="text-xs font-semibold text-[var(--ast-ink)]"
                        >
                          {entry.vehicle}
                        </span>
                        <code
                          style={{
                            backgroundColor: "var(--ast-bg-subtle)",
                            borderRadius: "var(--ast-radius-sm)",
                            fontFamily: "var(--ast-font-mono)",
                          }}
                          className="px-1.5 py-0.5 text-[10px] text-[var(--ast-ink-secondary)]"
                        >
                          {entry.opcode}
                        </code>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[var(--ast-ink-muted)]">
                        <Terminal size={12} />
                        <span>{isZh ? entry.label.zh : entry.label.en}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span
                        style={{ fontFamily: "var(--ast-font-mono)" }}
                        className="ast-tabular text-[11px] text-[var(--ast-ink-muted)]"
                      >
                        {entry.timeUtc}
                      </span>
                      {entry.status === "verified" ? (
                        <AstroBadge status="normal">
                          <span className="inline-flex items-center gap-1">
                            <CheckCircle2 size={11} />
                            {isZh ? "已核验" : "ACK OK"}
                          </span>
                        </AstroBadge>
                      ) : (
                        <AstroBadge status="standby">{isZh ? "上行中" : "TX..."}</AstroBadge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </AstroPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
