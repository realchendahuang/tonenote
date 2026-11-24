import { Activity, Crosshair, Eye, Minus, Plus, Radar, Radio, Shield, Zap } from "lucide-react";
import * as React from "react";
import {
  HudBadge,
  HudButton,
  HudChamferPanel,
  HudIcon,
  HudReticleMark,
  HudTelemetryBar,
  type HudTone,
} from "../primitives";

type Locale = "zh" | "en";

interface SectorWaypoint {
  id: string;
  sector: string;
  x: number;
  y: number;
  bearing: string;
  altKm: string;
  status: "nominal" | "caution" | "alert";
  zhName: string;
  enName: string;
}

const WAYPOINTS: SectorWaypoint[] = [
  {
    id: "wp-a1",
    sector: "SEC-A1",
    x: 56,
    y: 52,
    bearing: "312°",
    altKm: "412 KM",
    status: "nominal",
    zhName: "北极中继浮标",
    enName: "Polar Relay Buoy",
  },
  {
    id: "wp-b2",
    sector: "SEC-B2",
    x: 148,
    y: 78,
    bearing: "042°",
    altKm: "398 KM",
    status: "nominal",
    zhName: "先锋侦察无人机",
    enName: "Vanguard Recon UAV",
  },
  {
    id: "wp-c1",
    sector: "SEC-C1",
    x: 84,
    y: 142,
    bearing: "218°",
    altKm: "426 KM",
    status: "caution",
    zhName: "太阳翼温控节点",
    enName: "Thermal Array Node",
  },
  {
    id: "wp-c3",
    sector: "SEC-C3",
    x: 204,
    y: 132,
    bearing: "118°",
    altKm: "389 KM",
    status: "alert",
    zhName: "边界未识别回波",
    enName: "Perimeter Echo 07",
  },
];

interface PowerRail {
  id: string;
  zh: string;
  en: string;
  pct: number;
  tone: HudTone;
}

interface TickerEvent {
  id: string;
  time: string;
  kind: "lock" | "warn" | "info";
  zh: string;
  en: string;
}

export default function TacticalHudWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  const [selectedWpId, setSelectedWpId] = React.useState<string>("wp-b2");
  const [powerRails, setPowerRails] = React.useState<PowerRail[]>([
    { id: "radar", zh: "相控阵雷达", en: "RADAR ARRAY", pct: 34, tone: "cyan" },
    { id: "prop", zh: "离子推进器", en: "PROPULSION", pct: 26, tone: "green" },
    { id: "comms", zh: "激光上行链路", en: "COMMS UPLINK", pct: 22, tone: "cyan" },
    { id: "shield", zh: "热控与护盾", en: "THERMAL SHIELD", pct: 18, tone: "amber" },
  ]);

  const [sensors, setSensors] = React.useState<Record<string, boolean>>({
    LIDAR: true,
    SAR: true,
    "IR-TRACK": true,
    IFF: false,
  });

  const [eventFilter, setEventFilter] = React.useState<"all" | "lock" | "warn">("all");
  const [events, setEvents] = React.useState<TickerEvent[]>([
    {
      id: "ev-1",
      time: "14:27:44",
      kind: "warn",
      zh: "SEC-C3 边界回波信号增强 +4.2 dB",
      en: "SEC-C3 perimeter echo amplitude +4.2 dB",
    },
    {
      id: "ev-2",
      time: "14:27:19",
      kind: "lock",
      zh: "UAV-04 已锁定 SEC-B2 矢量走廊",
      en: "UAV-04 locked onto SEC-B2 flight corridor",
    },
    {
      id: "ev-3",
      time: "14:26:52",
      kind: "info",
      zh: "SAR 合成孔径雷达自检通过 · 100%",
      en: "SAR aperture diagnostics verified · 100%",
    },
    {
      id: "ev-4",
      time: "14:26:10",
      kind: "lock",
      zh: "SEC-A1 北极中继时钟同步完成",
      en: "SEC-A1 polar relay atomic clock synchronized",
    },
  ]);

  const totalPower = powerRails.reduce((sum, r) => sum + r.pct, 0);
  const selectedWp = WAYPOINTS.find((w) => w.id === selectedWpId) ?? WAYPOINTS[0];

  const adjustPower = (id: string, delta: number) => {
    setPowerRails((prev) =>
      prev.map((rail) => {
        if (rail.id !== id) return rail;
        const next = Math.max(5, Math.min(60, rail.pct + delta));
        if (delta > 0 && totalPower + (next - rail.pct) > 100) return rail;
        return { ...rail, pct: next };
      })
    );
  };

  const dispatchReconPing = () => {
    const stamp = `14:28:${String(10 + (events.length % 49)).padStart(2, "0")}`;
    setEvents((prev) => [
      {
        id: `ev-${Date.now()}`,
        time: stamp,
        kind: selectedWp.status === "alert" ? "warn" : "lock",
        zh: `已向 ${selectedWp.sector} 发射定向侦察脉冲 · 方位 ${selectedWp.bearing}`,
        en: `Directed recon ping dispatched to ${selectedWp.sector} · BRG ${selectedWp.bearing}`,
      },
      ...prev,
    ]);
  };

  const visibleEvents = events.filter((e) =>
    eventFilter === "all" ? true : e.kind === eventFilter
  );

  return (
    <div className="hud-cockpit min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Cockpit Header */}
        <HudChamferPanel chamfer="sm" tone="cyan" innerClassName="px-4 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <HudReticleMark className="h-6 w-6 shrink-0 text-[var(--hud-ink)]" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="truncate text-sm font-bold tracking-[0.06em] text-[var(--hud-ink)] uppercase"
                >
                  {isZh ? "多扇区战术态势指挥舱" : "MULTI-SECTOR OPERATIONS COCKPIT"}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  GRID A1–C3 · REACTOR LOAD {totalPower}% · ACTIVE SENSORS{" "}
                  {Object.values(sensors).filter(Boolean).length}/4
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <HudBadge
                tone={
                  selectedWp.status === "alert"
                    ? "crimson"
                    : selectedWp.status === "caution"
                      ? "amber"
                      : "cyan"
                }
                pulse
              >
                {selectedWp.sector} LOCKED
              </HudBadge>
              <HudButton size="sm" variant="primary" onClick={dispatchReconPing}>
                <HudIcon icon={Radar} size="xs" />
                {isZh ? "扇区脉冲" : "RECON PING"}
              </HudButton>
            </div>
          </div>
        </HudChamferPanel>

        {/* 3-Zone Tactical Cockpit Grid (every child strictly min-w-0) */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Column: Power Allocation & Sensor Lock Toggles */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              code="PWR-BUS"
              title={isZh ? "子系统供能分配" : "POWER ALLOCATION"}
              rightSlot={
                <span className="font-mono text-[10px] font-bold text-[var(--hud-cyan-ink)] tabular-nums">
                  {totalPower}/100%
                </span>
              }
              innerClassName="space-y-3.5 p-4"
            >
              {powerRails.map((rail) => (
                <div key={rail.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-mono text-[10px] font-semibold text-[var(--hud-ink)]">
                      {isZh ? rail.zh : rail.en}
                    </span>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        aria-label={`${rail.en} -`}
                        onClick={() => adjustPower(rail.id, -5)}
                        className="flex h-5 w-5 items-center justify-center border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink)] hover:border-[var(--hud-cyan)]"
                      >
                        <HudIcon icon={Minus} size="xs" />
                      </button>
                      <span className="w-9 text-center font-mono text-[10px] font-bold text-[var(--hud-cyan-ink)] tabular-nums">
                        {rail.pct}%
                      </span>
                      <button
                        type="button"
                        aria-label={`${rail.en} +`}
                        onClick={() => adjustPower(rail.id, 5)}
                        className="flex h-5 w-5 items-center justify-center border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink)] hover:border-[var(--hud-cyan)]"
                      >
                        <HudIcon icon={Plus} size="xs" />
                      </button>
                    </div>
                  </div>
                  <HudTelemetryBar
                    label=""
                    value={rail.pct * 1.65}
                    segments={12}
                    unit=""
                    tone={rail.tone}
                  />
                </div>
              ))}
            </HudChamferPanel>

            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              code="SNS-LOCK"
              title={isZh ? "传感器阵列锁定" : "SENSOR LOCK TOGGLES"}
              rightSlot={<HudIcon icon={Zap} size="xs" className="text-[var(--hud-amber-ink)]" />}
              innerClassName="grid grid-cols-2 gap-2 p-3.5"
            >
              {Object.entries(sensors).map(([key, on]) => (
                <button
                  key={key}
                  type="button"
                  role="switch"
                  aria-checked={on}
                  onClick={() => setSensors((prev) => ({ ...prev, [key]: !prev[key] }))}
                  className={[
                    "hud-btn hud-chamfer-sm flex min-w-0 items-center justify-between gap-2 border px-2.5 py-2 text-left font-mono text-[11px]",
                    on
                      ? "border-[var(--hud-cyan-border)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                      : "border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink-muted)]",
                  ].join(" ")}
                >
                  <span className="truncate font-semibold">{key}</span>
                  <span
                    style={{
                      backgroundColor: on ? "var(--hud-cyan)" : "var(--hud-border)",
                    }}
                    className="h-2 w-2 shrink-0"
                  />
                </button>
              ))}
            </HudChamferPanel>
          </div>

          {/* Center Column: Interactive Live Vector Sector Map */}
          <div className="min-w-0 lg:col-span-5">
            <HudChamferPanel
              chamfer="md"
              tone={
                selectedWp.status === "alert"
                  ? "crimson"
                  : selectedWp.status === "caution"
                    ? "amber"
                    : "cyan"
              }
              reticles
              code="TAC-MAP"
              title={isZh ? "多扇区矢量态势图" : "LIVE VECTOR SECTOR MAP"}
              rightSlot={
                <span className="font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  SCALE 1:250K
                </span>
              }
              innerClassName="space-y-3 p-3.5"
            >
              <div className="border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] p-2">
                <svg
                  viewBox="0 0 260 190"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Multi-Sector Tactical Vector Map"
                >
                  {/* Sector Grid Dividers */}
                  <line
                    x1="86"
                    y1="0"
                    x2="86"
                    y2="190"
                    stroke="var(--hud-border-soft)"
                    strokeWidth="1"
                  />
                  <line
                    x1="173"
                    y1="0"
                    x2="173"
                    y2="190"
                    stroke="var(--hud-border-soft)"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="64"
                    x2="260"
                    y2="64"
                    stroke="var(--hud-border-soft)"
                    strokeWidth="1"
                  />
                  <line
                    x1="0"
                    y1="128"
                    x2="260"
                    y2="128"
                    stroke="var(--hud-border-soft)"
                    strokeWidth="1"
                  />

                  {/* Sector Labels */}
                  {[
                    { t: "A1", x: 8, y: 14 },
                    { t: "A2", x: 94, y: 14 },
                    { t: "A3", x: 181, y: 14 },
                    { t: "B1", x: 8, y: 78 },
                    { t: "B2", x: 94, y: 78 },
                    { t: "B3", x: 181, y: 78 },
                    { t: "C1", x: 8, y: 142 },
                    { t: "C2", x: 94, y: 142 },
                    { t: "C3", x: 181, y: 142 },
                  ].map((s) => (
                    <text
                      key={s.t}
                      x={s.x}
                      y={s.y}
                      fill="var(--hud-ink-muted)"
                      fontSize="8"
                      fontFamily="var(--hud-font-mono)"
                      opacity="0.7"
                    >
                      SEC-{s.t}
                    </text>
                  ))}

                  {/* Orbital Corridor Path */}
                  <path
                    d="M22 162 Q 112 96, 238 36"
                    fill="none"
                    stroke="var(--hud-cyan-border)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />

                  {/* Command Center Origin & Active Vector Line */}
                  <line
                    x1="130"
                    y1="96"
                    x2={selectedWp.x}
                    y2={selectedWp.y}
                    stroke={
                      selectedWp.status === "alert"
                        ? "var(--hud-crimson)"
                        : selectedWp.status === "caution"
                          ? "var(--hud-amber)"
                          : "var(--hud-cyan)"
                    }
                    strokeWidth="1.4"
                    strokeDasharray="3 2"
                  />
                  <polygon points="130,90 136,96 130,102 124,96" fill="var(--hud-cyan)" />

                  {/* Interactive Sector Waypoints */}
                  {WAYPOINTS.map((wp) => {
                    const active = wp.id === selectedWp.id;
                    const color =
                      wp.status === "alert"
                        ? "var(--hud-crimson)"
                        : wp.status === "caution"
                          ? "var(--hud-amber)"
                          : "var(--hud-cyan)";
                    return (
                      <g
                        key={wp.id}
                        onClick={() => setSelectedWpId(wp.id)}
                        className="cursor-pointer"
                      >
                        {active ? (
                          <rect
                            x={wp.x - 10}
                            y={wp.y - 10}
                            width="20"
                            height="20"
                            fill="none"
                            stroke={color}
                            strokeWidth="1.3"
                          />
                        ) : null}
                        <circle cx={wp.x} cy={wp.y} r="4" fill={color} />
                        <text
                          x={wp.x + 8}
                          y={wp.y - 6}
                          fill="var(--hud-ink)"
                          fontSize="8.5"
                          fontFamily="var(--hud-font-mono)"
                          fontWeight="700"
                        >
                          {wp.sector}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Waypoint Quick Buttons */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {WAYPOINTS.map((wp) => (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setSelectedWpId(wp.id)}
                    className={[
                      "hud-btn min-w-0 border px-2 py-1.5 font-mono text-[10px] font-semibold",
                      wp.id === selectedWp.id
                        ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                        : "border-[var(--hud-border-soft)] bg-[var(--hud-bg-elevated)] text-[var(--hud-ink-muted)] hover:text-[var(--hud-ink)]",
                    ].join(" ")}
                  >
                    {wp.sector}
                  </button>
                ))}
              </div>

              {/* Locked Sector Telemetry Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-elevated)] px-3 py-2.5 font-mono text-[11px] tabular-nums">
                <div className="min-w-0">
                  <div className="truncate font-bold text-[var(--hud-ink)]">
                    {isZh ? selectedWp.zhName : selectedWp.enName}
                  </div>
                  <div className="text-[10px] text-[var(--hud-ink-muted)]">
                    BRG {selectedWp.bearing} · ALT {selectedWp.altKm}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-[10px] text-[var(--hud-cyan-ink)]">
                  <HudIcon icon={Crosshair} size="xs" />
                  VECTOR LOCKED
                </span>
              </div>
            </HudChamferPanel>
          </div>

          {/* Right Column: Live Event Ticker */}
          <div className="min-w-0 lg:col-span-3">
            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              code="LOG-STRM"
              title={isZh ? "战术事件流" : "EVENT TICKER"}
              rightSlot={
                <HudIcon icon={Activity} size="xs" className="text-[var(--hud-cyan-ink)]" />
              }
              innerClassName="space-y-3 p-3.5"
            >
              <div className="grid grid-cols-3 gap-1.5">
                {(["all", "lock", "warn"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setEventFilter(f)}
                    className={[
                      "hud-btn min-w-0 border py-1 font-mono text-[10px] font-semibold uppercase",
                      eventFilter === f
                        ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                        : "border-[var(--hud-border-soft)] text-[var(--hud-ink-muted)] hover:text-[var(--hud-ink)]",
                    ].join(" ")}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {visibleEvents.slice(0, 6).map((ev) => (
                  <div
                    key={ev.id}
                    className="hud-lock-in space-y-1 border-l-2 bg-[var(--hud-bg-inset)] px-2.5 py-2 font-mono text-[11px]"
                    style={{
                      borderColor:
                        ev.kind === "warn"
                          ? "var(--hud-crimson)"
                          : ev.kind === "lock"
                            ? "var(--hud-cyan)"
                            : "var(--hud-green)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[9px] text-[var(--hud-ink-muted)] tabular-nums">
                      <span>{ev.time}Z</span>
                      <span className="uppercase">{ev.kind}</span>
                    </div>
                    <div className="leading-snug text-[var(--hud-ink-secondary)]">
                      {isZh ? ev.zh : ev.en}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--hud-border-soft)] pt-2.5 font-mono text-[10px] text-[var(--hud-ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <HudIcon icon={Eye} size="xs" />
                  {sensors.LIDAR ? "LIDAR:ON" : "LIDAR:OFF"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <HudIcon icon={Shield} size="xs" />
                  <HudIcon icon={Radio} size="xs" />
                  SYNC
                </span>
              </div>
            </HudChamferPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
