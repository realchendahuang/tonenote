import { Activity, ArrowRight, Globe, Radio, Satellite, ShieldCheck, Signal } from "lucide-react";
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

interface GroundStation {
  code: string;
  name: { zh: string; en: string };
  region: { zh: string; en: string };
  status: AstroStatus;
  band: string;
  activePass: string;
  snrDb: string;
}

const STATIONS: GroundStation[] = [
  {
    code: "OTN-ARC-01",
    name: { zh: "极光北站 · Borealis", en: "Borealis Polar Station" },
    region: { zh: "78.2°N · 极轨主力站", en: "78.2°N · Polar Primary" },
    status: "normal",
    band: "X-Band · 8.21 GHz",
    activePass: "OTN-402 (EL 62.4°)",
    snrDb: "19.4 dB",
  },
  {
    code: "OTN-EQT-02",
    name: { zh: "子午赤道站 · Meridian", en: "Meridian Equatorial Hub" },
    region: { zh: "5.2°N · 同步轨道测控", en: "5.2°N · GEO Telemetry" },
    status: "caution",
    band: "S-Band · 2.24 GHz",
    activePass: "OTN-518 (EL 24.8°)",
    snrDb: "11.2 dB",
  },
  {
    code: "OTN-SOU-03",
    name: { zh: "南十字站 · Australis", en: "Australis Deep Link" },
    region: { zh: "35.4°S · 深空高增益阵", en: "35.4°S · High-Gain Array" },
    status: "standby",
    band: "Ka-Band · 26.1 GHz",
    activePass: "AOS in 00:08:42",
    snrDb: "Standby",
  },
  {
    code: "OTN-PAC-04",
    name: { zh: "太洋中继站 · Pelagic", en: "Pelagic Relay Dish" },
    region: { zh: "19.8°N · 太平洋弧段", en: "19.8°N · Pacific Arc" },
    status: "serious",
    band: "S-Band · 2.28 GHz",
    activePass: "OTN-701 (Rain Fade)",
    snrDb: "6.8 dB",
  },
];

export default function AstroLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedBand, setSelectedBand] = React.useState<"ALL" | "S" | "X" | "Ka">("ALL");
  const [selectedSat, setSelectedSat] = React.useState<"OTN-402" | "OTN-518" | "OTN-701">(
    "OTN-402"
  );
  const [diagRunning, setDiagRunning] = React.useState(false);
  const [diagMessage, setDiagMessage] = React.useState<string | null>(null);

  const satTelemetry = {
    "OTN-402": {
      az: "142.4°",
      el: "62.4°",
      rate: "148 Mbps",
      los: "LOS T-04:18",
      maxEl: "68.5°",
      cx: 212,
      cy: 68,
    },
    "OTN-518": {
      az: "218.0°",
      el: "24.8°",
      rate: "64 Mbps",
      los: "LOS T-09:05",
      maxEl: "39.2°",
      cx: 128,
      cy: 76,
    },
    "OTN-701": {
      az: "088.6°",
      el: "41.5°",
      rate: "38 Mbps",
      los: "LOS T-02:44",
      maxEl: "54.0°",
      cx: 244,
      cy: 84,
    },
  }[selectedSat];

  const runLinkCheck = () => {
    setDiagRunning(true);
    setDiagMessage(null);
    window.setTimeout(() => {
      setDiagRunning(false);
      setDiagMessage(
        isZh
          ? "全网 4 座地面站信噪比巡检完成：3 站标称/待命，Pelagic 站存在雨衰告警。"
          : "4-station SNR sweep complete: 3 nominal/standby, Pelagic reports S-band rain fade."
      );
    }, 650);
  };

  const visibleStations =
    selectedBand === "ALL"
      ? STATIONS
      : STATIONS.filter((s) => s.band.startsWith(`${selectedBand}-`));

  const rollups: Array<{ label: { zh: string; en: string }; status: AstroStatus; count: string }> =
    [
      { label: { zh: "通信载荷", en: "COMMS" }, status: "normal", count: "24/24" },
      { label: { zh: "姿态飞轮", en: "ADCS" }, status: "normal", count: "24/24" },
      { label: { zh: "热控回路", en: "THERMAL" }, status: "caution", count: "23/24" },
      { label: { zh: "地面天线", en: "GROUND" }, status: "serious", count: "11/12" },
      { label: { zh: "备用链路", en: "BACKUP" }, status: "standby", count: "4 RDY" },
    ];

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        color: "var(--ast-ink)",
        fontFamily: "var(--ast-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Astro Global Status Bar */}
      <header
        style={{
          backgroundColor: "var(--ast-bg-header)",
          borderColor: "var(--ast-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <OtnMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-[0.02em] text-[var(--ast-ink)]">
                {isZh ? "轨道测控网 OTN" : "ORBITAL TELEMETRY NETWORK"}
              </div>
              <div className="text-[11px] text-[var(--ast-ink-muted)]">
                {isZh ? "第 4 班组 · LEO/GEO 联合地面段" : "SHIFT 04 · LEO / GEO GROUND SEGMENT"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rollups.map((item) => (
              <div
                key={item.label.en}
                style={{
                  backgroundColor: "var(--ast-bg-surface)",
                  borderColor: "var(--ast-border)",
                  borderRadius: "var(--ast-radius-sm)",
                }}
                className="inline-flex items-center gap-1.5 border px-2 py-1 text-[11px]"
              >
                <AstroStatusSymbol status={item.status} size={13} />
                <span className="font-semibold text-[var(--ast-ink-secondary)]">
                  {isZh ? item.label.zh : item.label.en}
                </span>
                <span
                  style={{ fontFamily: "var(--ast-font-mono)" }}
                  className="ast-tabular text-[var(--ast-ink-muted)]"
                >
                  {item.count}
                </span>
              </div>
            ))}
            <AstroClock />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero Operational Command Overview */}
        <section
          style={{
            backgroundColor: "var(--ast-bg-surface)",
            borderColor: "var(--ast-border)",
            borderRadius: "var(--ast-radius-md)",
            boxShadow: "var(--ast-shadow-panel)",
          }}
          className="grid gap-6 border p-5 lg:grid-cols-12 lg:p-6"
        >
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2">
              <AstroBadge status="normal">
                {isZh ? "全星座遥测锁定" : "CONSTELLATION LOCKED"}
              </AstroBadge>
              <span
                style={{ fontFamily: "var(--ast-font-mono)" }}
                className="ast-tabular text-xs text-[var(--ast-ink-muted)]"
              >
                24 SAT · 99.94% PASS SLA
              </span>
            </div>

            <h1 className="text-2xl leading-tight font-bold tracking-[-0.02em] text-[var(--ast-ink)] sm:text-3xl">
              {isZh
                ? "零歧义卫星地面测控与全天候轨道过境调度"
                : "Zero-Ambiguity Satellite Ground Control & Pass Operations"}
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-[var(--ast-ink-secondary)]">
              {isZh
                ? "全天候监测 24 颗低轨遥感与中轨中继卫星过境弧段，实时聚合全球地面天线阵信噪比、波束俯仰角与 CCSDS 遥测下行链路状态。"
                : "Continuous 24-vehicle LEO and MEO pass operations unifying polar and equatorial ground-station SNR telemetry, elevation tracking, and CCSDS downlink health."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <AstroButton variant="primary" loading={diagRunning} onClick={runLinkCheck}>
                <Activity size={14} />
                <span>
                  {diagRunning
                    ? isZh
                      ? "正在巡检地面链路…"
                      : "Sweeping Station Links…"
                    : isZh
                      ? "执行全网信噪比巡检"
                      : "Run Global SNR Sweep"}
                </span>
              </AstroButton>
              <AstroButton variant="outline" onClick={() => setSelectedBand("S")}>
                <span>{isZh ? "仅看 S 波段告警" : "Filter S-Band Alerts"}</span>
                <ArrowRight size={13} />
              </AstroButton>
            </div>

            {diagMessage ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--ast-accent-soft)",
                  borderColor: "var(--ast-accent)",
                  borderRadius: "var(--ast-radius-sm)",
                }}
                className="border px-3 py-2 text-xs text-[var(--ast-ink)]"
              >
                {diagMessage}
              </div>
            ) : null}
          </div>

          {/* Right: Interactive Orbital Pass Arc Telemetry Visualizer */}
          <div
            style={{
              backgroundColor: "var(--ast-bg-canvas)",
              borderColor: "var(--ast-border)",
              borderRadius: "var(--ast-radius-md)",
            }}
            className="flex min-w-0 flex-col justify-between border p-4 lg:col-span-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1">
                {(["OTN-402", "OTN-518", "OTN-701"] as const).map((sat) => {
                  const active = selectedSat === sat;
                  return (
                    <button
                      key={sat}
                      type="button"
                      onClick={() => setSelectedSat(sat)}
                      style={{
                        backgroundColor: active ? "var(--ast-accent)" : "var(--ast-bg-surface)",
                        color: active ? "var(--ast-ink-on-accent)" : "var(--ast-ink-secondary)",
                        borderColor: active ? "var(--ast-accent)" : "var(--ast-border)",
                        borderRadius: "var(--ast-radius-sm)",
                        fontFamily: "var(--ast-font-mono)",
                      }}
                      className="ast-tactical-transition cursor-pointer border px-2 py-0.5 text-[10px] font-bold"
                    >
                      {sat}
                    </button>
                  );
                })}
              </div>
              <span
                style={{ fontFamily: "var(--ast-font-mono)" }}
                className="ast-tabular text-[var(--ast-status-normal-ink)]"
              >
                {satTelemetry.los}
              </span>
            </div>

            <svg
              viewBox="0 0 320 140"
              className="my-3 h-auto w-full"
              role="img"
              aria-label={isZh ? "卫星轨道过境仰角示意" : "Orbital pass elevation schematic"}
            >
              <line
                x1="16"
                y1="118"
                x2="304"
                y2="118"
                stroke="var(--ast-border-strong)"
                strokeWidth="1"
              />
              <line
                x1="16"
                y1="72"
                x2="304"
                y2="72"
                stroke="var(--ast-border)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <path
                d="M24 118 Q160 -6 296 118"
                fill="none"
                stroke="var(--ast-border-strong)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <path
                d={`M24 118 Q160 -6 ${satTelemetry.cx} ${satTelemetry.cy}`}
                fill="none"
                stroke="var(--ast-accent)"
                strokeWidth="2.5"
              />
              <circle cx="24" cy="118" r="4" fill="var(--ast-status-standby)" />
              <circle cx="296" cy="118" r="4" fill="var(--ast-status-off)" />
              <circle
                cx={satTelemetry.cx}
                cy={satTelemetry.cy}
                r="5"
                fill="var(--ast-status-normal)"
              />
              <circle
                cx={satTelemetry.cx}
                cy={satTelemetry.cy}
                r="10"
                fill="none"
                stroke="var(--ast-status-normal)"
                strokeOpacity="0.4"
              />
              <text
                x="24"
                y="133"
                fill="var(--ast-ink-muted)"
                fontSize="9"
                fontFamily="var(--ast-font-mono)"
              >
                AOS 14:15Z
              </text>
              <text
                x="132"
                y="22"
                fill="var(--ast-ink-secondary)"
                fontSize="9"
                fontFamily="var(--ast-font-mono)"
              >
                MAX EL {satTelemetry.maxEl}
              </text>
              <text
                x="248"
                y="133"
                fill="var(--ast-ink-muted)"
                fontSize="9"
                fontFamily="var(--ast-font-mono)"
              >
                LOS 14:26Z
              </text>
            </svg>

            <div
              style={{ fontFamily: "var(--ast-font-mono)" }}
              className="ast-tabular grid grid-cols-3 gap-2 border-t border-[var(--ast-border)] pt-3 text-center text-xs"
            >
              <div>
                <div className="text-[10px] text-[var(--ast-ink-muted)]">AZIMUTH</div>
                <div className="font-bold text-[var(--ast-ink)]">{satTelemetry.az}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--ast-ink-muted)]">ELEVATION</div>
                <div className="font-bold text-[var(--ast-accent)]">{satTelemetry.el}</div>
              </div>
              <div>
                <div className="text-[10px] text-[var(--ast-ink-muted)]">DOWNLINK</div>
                <div className="font-bold text-[var(--ast-status-normal-ink)]">
                  {satTelemetry.rate}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ground Station Matrix */}
        <AstroPanel
          title={isZh ? "全球地面天线站链路矩阵" : "Global Ground Station Link Matrix"}
          subtitle={
            isZh
              ? "按频段筛选实时站网状态，点击频段标签切换视图。"
              : "Filter real-time ground dishes by RF carrier band."
          }
          action={
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "S", "X", "Ka"] as const).map((band) => (
                <button
                  key={band}
                  type="button"
                  onClick={() => setSelectedBand(band)}
                  style={{
                    backgroundColor:
                      selectedBand === band ? "var(--ast-accent)" : "var(--ast-bg-canvas)",
                    color:
                      selectedBand === band
                        ? "var(--ast-ink-on-accent)"
                        : "var(--ast-ink-secondary)",
                    borderColor: selectedBand === band ? "var(--ast-accent)" : "var(--ast-border)",
                    borderRadius: "var(--ast-radius-sm)",
                  }}
                  className="ast-tactical-transition cursor-pointer border px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ast-border-focus)]"
                >
                  {band === "ALL" ? (isZh ? "全部频段" : "All Bands") : `${band}-Band`}
                </button>
              ))}
            </div>
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleStations.map((st) => {
              const stMeta = ASTRO_STATUS_META[st.status];
              return (
                <div
                  key={st.code}
                  style={{
                    backgroundColor: "var(--ast-bg-elevated)",
                    borderColor: "var(--ast-border)",
                    borderRadius: "var(--ast-radius-md)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-3 border p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--ast-font-mono)" }}
                        className="text-[11px] text-[var(--ast-ink-muted)]"
                      >
                        {st.code}
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold text-[var(--ast-ink)]">
                        {isZh ? st.name.zh : st.name.en}
                      </div>
                    </div>
                    <AstroStatusSymbol status={st.status} size={18} />
                  </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex items-center gap-1.5 text-[var(--ast-ink-muted)]">
                      <Globe size={13} />
                      <span className="truncate">{isZh ? st.region.zh : st.region.en}</span>
                    </div>
                    <div
                      style={{ fontFamily: "var(--ast-font-mono)" }}
                      className="flex items-center gap-1.5 text-[var(--ast-ink-secondary)]"
                    >
                      <Radio size={13} className="text-[var(--ast-accent)]" />
                      <span className="truncate">{st.band}</span>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--ast-border)",
                      fontFamily: "var(--ast-font-mono)",
                    }}
                    className="ast-tabular flex items-center justify-between border-t pt-2.5 text-[11px]"
                  >
                    <span className="truncate text-[var(--ast-ink-secondary)]">
                      {st.activePass}
                    </span>
                    <span style={{ color: stMeta.inkVar }} className="font-bold">
                      {st.snrDb}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </AstroPanel>

        {/* Footer Telemetry Standards Bar */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            {
              icon: Satellite,
              title: isZh ? "24 颗在轨卫星同步追踪" : "24 Orbital Vehicles Tracked",
              desc: isZh
                ? "极轨遥感与中轨通信星座统一纳入单屏 UTC 时间轴。"
                : "LEO imaging and MEO relay fleets unified on one UTC pass grid.",
            },
            {
              icon: Signal,
              title: isZh ? "CCSDS 遥测帧零丢失校验" : "Zero-Drop CCSDS Telemetry",
              desc: isZh
                ? "每一帧均附带 CRC-16 校验与毫秒级时间标定。"
                : "Every downlink packet tagged with CRC-16 and sub-ms UTC stamp.",
            },
            {
              icon: ShieldCheck,
              title: isZh ? "双人复核指令上行锁" : "Two-Person Command Interlock",
              desc: isZh
                ? "关键变轨与载荷重启指令受六级告警状态自动门控。"
                : "Orbit maneuvers and payload resets gated by severity interlocks.",
            },
          ].map((item) => (
            <div
              key={item.title}
              style={{
                backgroundColor: "var(--ast-bg-surface)",
                borderColor: "var(--ast-border)",
                borderRadius: "var(--ast-radius-md)",
              }}
              className="flex items-start gap-3 border p-4"
            >
              <item.icon
                size={18}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-[var(--ast-accent)]"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--ast-ink)]">{item.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ast-ink-muted)]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
