import {
  AlertCircle,
  BatteryCharging,
  Gauge,
  Globe,
  HelpCircle,
  Lock,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Original Voltaic Motors geometric V-crest emblem (zero Tesla T-logo or trademarks).
 */
export function VoltaicMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--tsl-solid-bg)" />
      <path d="M8.5 9.5L16 23.5L23.5 9.5H19.4L16 16.4L12.6 9.5H8.5Z" fill="var(--tsl-solid-fg)" />
      <rect x="13" y="6.5" width="6" height="1.8" rx="0.9" fill="var(--tsl-electric)" />
    </svg>
  );
}

/**
 * Minimalist Tesla.com-style global navigation bar with centered categories.
 */
export function TeslaHeader({
  activeNav = "vehicles",
  onSelectNav,
  darkStage = false,
  locale = "zh",
}: {
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  darkStage?: boolean;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const items = [
    { id: "vehicles", label: isZh ? "车型" : "Vehicles" },
    { id: "energy", label: isZh ? "能源" : "Energy" },
    { id: "charging", label: isZh ? "充电" : "Charging" },
    { id: "discover", label: isZh ? "探索" : "Discover" },
    { id: "shop", label: isZh ? "商城" : "Shop" },
  ];

  const inkColor = darkStage ? "var(--tsl-stage-ink)" : "var(--tsl-ink)";
  const mutedColor = darkStage ? "var(--tsl-stage-muted)" : "var(--tsl-ink-secondary)";
  const borderColor = darkStage ? "var(--tsl-stage-border)" : "var(--tsl-border)";

  return (
    <header
      style={{
        backgroundColor: darkStage ? "var(--tsl-stage-bg)" : "var(--tsl-bg-canvas)",
        borderColor,
        color: inkColor,
      }}
      className="border-b px-4 py-3 sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <div className="flex shrink-0 items-center gap-2.5">
          <VoltaicMark className="h-6 w-6" />
          <span
            style={{ fontFamily: "var(--tsl-font-display)", color: inkColor }}
            className="text-xs font-semibold tracking-[0.28em] uppercase"
          >
            VOLTAIC
          </span>
        </div>

        <nav aria-label={isZh ? "主导航" : "Primary"} className="hidden items-center gap-1 md:flex">
          {items.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav?.(item.id)}
                style={{
                  backgroundColor: active
                    ? darkStage
                      ? "rgba(255,255,255,0.12)"
                      : "var(--tsl-bg-subtle)"
                    : "transparent",
                  color: active ? inkColor : mutedColor,
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="tsl-btn cursor-pointer px-3 py-1.5 text-xs font-medium hover:opacity-90"
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5" style={{ color: mutedColor }}>
          <span className="hidden items-center gap-1 text-[11px] font-medium sm:inline-flex">
            <HelpCircle size={15} strokeWidth={1.65} />
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium">
            <Globe size={15} strokeWidth={1.65} />
            <span>{isZh ? "CN" : "US"}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium">
            <User size={15} strokeWidth={1.65} />
          </span>
        </div>
      </div>
    </header>
  );
}

/**
 * Studio-lit aerodynamic fastback EV profile SVG for showroom configurator & cockpit.
 */
export function VoltaicSilhouette({
  bodyColor = "#3e6ae1",
  wheelAccent = "var(--tsl-electric)",
  wheelVariant = "aero",
  darkStage = false,
  className = "w-full max-w-lg",
}: {
  bodyColor?: string;
  wheelAccent?: string;
  wheelVariant?: "aero" | "turbine";
  darkStage?: boolean;
  className?: string;
}) {
  const groundStroke = darkStage ? "rgba(255,255,255,0.16)" : "var(--tsl-border-strong)";
  const tireRimStroke = darkStage ? "#f4f6f9" : "var(--tsl-ink)";
  const wheelWellBg = darkStage ? "#07090d" : "var(--tsl-bg-canvas)";
  const glassStroke = darkStage ? "rgba(255,255,255,0.4)" : "var(--tsl-ink-muted)";
  const uid = React.useId().replace(/:/g, "");

  return (
    <svg
      viewBox="0 0 420 148"
      fill="none"
      className={`h-auto shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor={bodyColor} stopOpacity="0.92" />
          <stop offset="52%" stopColor={bodyColor} stopOpacity="0.58" />
          <stop offset="100%" stopColor={bodyColor} stopOpacity="0.88" />
        </linearGradient>
        <radialGradient id={`floor-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={bodyColor} stopOpacity={darkStage ? "0.28" : "0.14"} />
          <stop offset="100%" stopColor={bodyColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* Soft studio reflection beneath chassis */}
      <ellipse cx="212" cy="122" rx="176" ry="14" fill={`url(#floor-${uid})`} />
      <line x1="22" y1="120" x2="398" y2="120" stroke={groundStroke} strokeWidth="1.2" />

      {/* Sculpted aerodynamic fastback body */}
      <path
        d="M32 96 C38 78, 72 67, 118 46 C164 25, 232 24, 294 50 C328 63, 366 70, 384 86 L388 99 L374 109 H48 L32 96 Z"
        fill={`url(#body-${uid})`}
        stroke={bodyColor}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Overhead studio specular highlight along roofline */}
      <path
        d="M116 49 C164 29, 230 28, 290 52"
        stroke="#ffffff"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Panoramic all-glass greenhouse canopy */}
      <path
        d="M112 64 C150 38, 222 36, 278 62 L262 66 H112 Z"
        fill={`url(#glass-${uid})`}
        stroke={glassStroke}
        strokeWidth="1.2"
      />
      {/* B-pillar flush divider */}
      <line x1="196" y1="42" x2="192" y2="65" stroke={glassStroke} strokeWidth="1.4" />

      {/* Flush shoulder crease & aero door handles */}
      <path
        d="M54 81 C138 73, 258 72, 364 82"
        stroke="#ffffff"
        strokeOpacity="0.34"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <rect x="172" y="74" width="12" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.65" />
      <rect x="234" y="74" width="12" height="2.4" rx="1.2" fill="#ffffff" fillOpacity="0.65" />

      {/* Front LED blade headlamp & rear lightbar accent */}
      <path d="M352 79 L378 84" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M36 86 L54 84" stroke="#ff4d5e" strokeWidth="2.6" strokeLinecap="round" />

      {/* Front & Rear Aero / Forged Turbine Wheels */}
      {[106, 316].map((cx) => (
        <g key={cx}>
          <circle
            cx={cx}
            cy="107"
            r="24"
            fill={wheelWellBg}
            stroke={tireRimStroke}
            strokeWidth="3.2"
          />
          <circle
            cx={cx}
            cy="107"
            r={wheelVariant === "turbine" ? 16 : 14}
            fill="none"
            stroke={wheelAccent}
            strokeWidth={wheelVariant === "turbine" ? "2.2" : "1.8"}
            strokeDasharray={wheelVariant === "turbine" ? "6 3" : undefined}
          />
          <circle
            cx={cx}
            cy="107"
            r="7"
            fill="none"
            stroke={tireRimStroke}
            strokeWidth="1.2"
            strokeOpacity="0.6"
          />
          {/* Caliper hint */}
          <path
            d={`M${cx - 11} 102 A12 12 0 0 0 ${cx - 11} 112`}
            stroke="#e31937"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx={cx} cy="107" r="3" fill={tireRimStroke} />
        </g>
      ))}
    </svg>
  );
}

/**
 * Center-touchscreen left-pane top-down Autopilot / FSD lane visualization SVG.
 */
export function AutopilotLaneViz({
  gear = "D",
  speedKmh = 92,
  autosteer = true,
  onToggleAutosteer,
  locale = "zh",
}: {
  gear?: "P" | "R" | "N" | "D";
  speedKmh?: number;
  autosteer?: boolean;
  onToggleAutosteer?: () => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const isParked = gear === "P";
  const displaySpeed = isParked ? 0 : speedKmh;

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-elevated)",
        borderColor: "var(--tsl-border)",
        borderRadius: "var(--tsl-radius-md)",
      }}
      className="flex h-full flex-col justify-between gap-3 border p-4"
    >
      {/* Top Speedometer, PRND Strip & Limit Sign */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.14em]">
            {(["P", "R", "N", "D"] as const).map((g) => (
              <span
                key={g}
                style={{
                  color: gear === g ? "var(--tsl-ink)" : "var(--tsl-ink-muted)",
                  opacity: gear === g ? 1 : 0.45,
                }}
              >
                {g}
              </span>
            ))}
          </div>
          <div
            style={{ fontFamily: "var(--tsl-font-display)", color: "var(--tsl-ink)" }}
            className="tsl-tabular mt-1 text-4xl leading-none font-semibold tracking-[-0.04em]"
          >
            {displaySpeed}
          </div>
          <div className="mt-0.5 font-mono text-[10px] tracking-[0.1em] uppercase text-[var(--tsl-ink-muted)]">
            km/h
          </div>
        </div>

        <div className="flex flex-col items-end gap-1.5">
          {/* Speed Limit Sign */}
          <div
            style={{
              backgroundColor: "var(--tsl-bg-canvas)",
              borderColor: "var(--tsl-border-strong)",
              borderRadius: "var(--tsl-radius-sm)",
            }}
            className="flex flex-col items-center border px-2 py-1 text-center leading-none"
          >
            <span className="font-mono text-[7.5px] font-semibold tracking-[0.06em] uppercase text-[var(--tsl-ink-muted)]">
              MAX
            </span>
            <span className="tsl-tabular mt-0.5 font-mono text-xs font-bold text-[var(--tsl-ink)]">
              120
            </span>
          </div>

          {onToggleAutosteer ? (
            <button
              type="button"
              onClick={onToggleAutosteer}
              style={{
                backgroundColor: autosteer ? "var(--tsl-electric-soft)" : "var(--tsl-bg-subtle)",
                borderColor: autosteer ? "var(--tsl-electric)" : "var(--tsl-border)",
                color: autosteer ? "var(--tsl-electric)" : "var(--tsl-ink-muted)",
                borderRadius: "var(--tsl-radius-sm)",
              }}
              className="tsl-btn cursor-pointer border px-2 py-0.5 font-mono text-[10px] font-semibold"
            >
              {autosteer ? (isZh ? "FSD 已激活" : "FSD ON") : isZh ? "手动驾驶" : "MANUAL"}
            </button>
          ) : null}
        </div>
      </div>

      {/* Top-Down Multi-Lane Vector Road Visualization */}
      <svg
        viewBox="0 0 200 184"
        className="mx-auto h-44 w-full max-w-[220px]"
        role="img"
        aria-label={isZh ? "俯视辅助驾驶车道可视化" : "Top-down Autopilot lane visualization"}
      >
        {/* Adjacent highway lane dividers */}
        <line
          x1="56"
          y1="8"
          x2="24"
          y2="176"
          stroke="var(--tsl-border-strong)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <line
          x1="144"
          y1="8"
          x2="176"
          y2="176"
          stroke="var(--tsl-border-strong)"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />

        {/* Active Autosteer center lane path & flanking blue guard rails */}
        {!isParked && autosteer ? (
          <>
            <path
              d="M84 166 L94 18 L106 18 L116 166 Z"
              fill="var(--tsl-electric)"
              fillOpacity="0.16"
            />
            <line
              x1="66"
              y1="172"
              x2="82"
              y2="16"
              stroke="var(--tsl-electric)"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
            <line
              x1="134"
              y1="172"
              x2="118"
              y2="16"
              stroke="var(--tsl-electric)"
              strokeWidth="1.8"
              strokeOpacity="0.65"
            />
            <line
              x1="100"
              y1="120"
              x2="100"
              y2="24"
              stroke="var(--tsl-electric)"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </>
        ) : null}

        {/* Lead vehicle ahead */}
        {!isParked ? (
          <g>
            <rect
              x="89"
              y="26"
              width="22"
              height="34"
              rx="6"
              fill="var(--tsl-bg-subtle)"
              stroke="var(--tsl-ink-muted)"
              strokeWidth="1.3"
            />
            <rect x="93" y="34" width="14" height="14" rx="2.5" fill="var(--tsl-bg-canvas)" />
          </g>
        ) : null}

        {/* Adjacent lane SUV wireframe */}
        <g opacity="0.62">
          <rect
            x="140"
            y="64"
            width="20"
            height="34"
            rx="5"
            fill="var(--tsl-bg-subtle)"
            stroke="var(--tsl-border-strong)"
            strokeWidth="1.2"
          />
        </g>

        {/* Ego Vehicle Top-Down Vector Fastback */}
        <g>
          <rect
            x="82"
            y="108"
            width="36"
            height="60"
            rx="11"
            fill="var(--tsl-solid-bg)"
            stroke="var(--tsl-border-strong)"
            strokeWidth="1.2"
          />
          {/* Panoramic glass roof */}
          <rect
            x="88"
            y="121"
            width="24"
            height="28"
            rx="6"
            fill="var(--tsl-bg-surface)"
            stroke="var(--tsl-ink-muted)"
            strokeWidth="1"
          />
          {/* Subtle headlights cone */}
          {!isParked ? (
            <path
              d="M86 108 L78 86 H96 Z M114 108 L122 86 H104 Z"
              fill="var(--tsl-electric)"
              fillOpacity="0.16"
            />
          ) : null}
        </g>
      </svg>

      {/* Bottom Assist Status Strip */}
      <div className="flex items-center justify-between border-t border-[var(--tsl-border)] pt-2.5 text-[11px] text-[var(--tsl-ink-muted)]">
        <span>
          {isParked
            ? isZh
              ? "驻车锁止 · 环视就绪"
              : "Parked · Cameras Ready"
            : autosteer
              ? isZh
                ? "自动辅助转向 · 车道居中"
                : "Autosteer · Lane Centered"
              : isZh
                ? "主动紧急制动待命"
                : "AEB Standby"}
        </span>
        <span className="tsl-tabular font-mono font-semibold text-[var(--tsl-electric)]">
          {isParked ? "0 m" : "42 m"}
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive Solar Roof + Powerwall 3 + Home + Vehicle + Grid power-flow schematic.
 */
export function EnergyEcosystemFlowSvg({
  solarKw = 7.4,
  homeKw = 2.6,
  powerwallSoc = 88,
  evChargingKw = 3.2,
  locale = "zh",
}: {
  solarKw?: number;
  homeKw?: number;
  powerwallSoc?: number;
  evChargingKw?: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const gridNetKw = Number((solarKw - homeKw - evChargingKw).toFixed(1));
  const exporting = gridNetKw >= 0;

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-elevated)",
        borderColor: "var(--tsl-border)",
        borderRadius: "var(--tsl-radius-md)",
      }}
      className="border p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[var(--tsl-ink)]">
          {isZh ? "Solar + Powerwall 3 实时家庭能源流向" : "Solar + Powerwall 3 Live Energy Flow"}
        </span>
        <span className="tsl-tabular font-mono text-[11px] font-semibold text-[var(--tsl-charge-ink)]">
          {exporting
            ? isZh
              ? `余电上网 +${gridNetKw} kW`
              : `Exporting +${gridNetKw} kW`
            : isZh
              ? `电网补充 ${Math.abs(gridNetKw)} kW`
              : `Grid Import ${Math.abs(gridNetKw)} kW`}
        </span>
      </div>

      <svg
        viewBox="0 0 420 176"
        className="h-44 w-full"
        role="img"
        aria-label={
          isZh ? "家庭光储充实时能量流向图" : "Home solar, Powerwall, EV, and grid power flow"
        }
      >
        {/* Connecting flow buses */}
        <line x1="210" y1="48" x2="210" y2="74" stroke="var(--tsl-solar)" strokeWidth="2.4" />
        <line x1="112" y1="94" x2="168" y2="94" stroke="var(--tsl-charge)" strokeWidth="2.4" />
        <line x1="252" y1="94" x2="308" y2="94" stroke="var(--tsl-electric)" strokeWidth="2.4" />
        <line
          x1="210"
          y1="116"
          x2="210"
          y2="136"
          stroke={exporting ? "var(--tsl-charge)" : "var(--tsl-ink-muted)"}
          strokeWidth="2"
          strokeDasharray="4 3"
        />

        {/* Top Node: Solar Roof */}
        <rect
          x="150"
          y="8"
          width="120"
          height="40"
          rx="4"
          fill="var(--tsl-solar-soft)"
          stroke="var(--tsl-solar)"
          strokeWidth="1.4"
        />
        <text
          x="210"
          y="24"
          textAnchor="middle"
          fill="var(--tsl-ink-muted)"
          fontSize="9.5"
          fontWeight="600"
        >
          {isZh ? "光伏屋顶 SOLAR" : "SOLAR ROOF"}
        </text>
        <text
          x="210"
          y="40"
          textAnchor="middle"
          fill="var(--tsl-ink)"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--tsl-font-mono)"
        >
          {solarKw.toFixed(1)} kW
        </text>

        {/* Left Node: Powerwall 3 */}
        <rect
          x="12"
          y="70"
          width="100"
          height="48"
          rx="4"
          fill="var(--tsl-charge-soft)"
          stroke="var(--tsl-charge)"
          strokeWidth="1.4"
        />
        <text
          x="62"
          y="88"
          textAnchor="middle"
          fill="var(--tsl-ink-muted)"
          fontSize="9"
          fontWeight="600"
        >
          POWERWALL 3
        </text>
        <text
          x="62"
          y="106"
          textAnchor="middle"
          fill="var(--tsl-charge-ink)"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--tsl-font-mono)"
        >
          {powerwallSoc}%
        </text>

        {/* Center Node: Home Load */}
        <rect
          x="168"
          y="74"
          width="84"
          height="42"
          rx="4"
          fill="var(--tsl-bg-surface)"
          stroke="var(--tsl-border-strong)"
          strokeWidth="1.5"
        />
        <text
          x="210"
          y="90"
          textAnchor="middle"
          fill="var(--tsl-ink-muted)"
          fontSize="9"
          fontWeight="600"
        >
          {isZh ? "家庭负载" : "HOME"}
        </text>
        <text
          x="210"
          y="106"
          textAnchor="middle"
          fill="var(--tsl-ink)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="var(--tsl-font-mono)"
        >
          {homeKw.toFixed(1)} kW
        </text>

        {/* Right Node: Wall Connector / EV */}
        <rect
          x="308"
          y="70"
          width="100"
          height="48"
          rx="4"
          fill="var(--tsl-electric-soft)"
          stroke="var(--tsl-electric)"
          strokeWidth="1.4"
        />
        <text
          x="358"
          y="88"
          textAnchor="middle"
          fill="var(--tsl-ink-muted)"
          fontSize="9"
          fontWeight="600"
        >
          {isZh ? "家充桩 EV" : "WALL CONN."}
        </text>
        <text
          x="358"
          y="106"
          textAnchor="middle"
          fill="var(--tsl-electric)"
          fontSize="13"
          fontWeight="700"
          fontFamily="var(--tsl-font-mono)"
        >
          {evChargingKw.toFixed(1)} kW
        </text>

        {/* Bottom Node: Utility Grid */}
        <rect
          x="150"
          y="136"
          width="120"
          height="32"
          rx="4"
          fill="var(--tsl-bg-subtle)"
          stroke="var(--tsl-border)"
          strokeWidth="1.2"
        />
        <text
          x="210"
          y="156"
          textAnchor="middle"
          fill="var(--tsl-ink-secondary)"
          fontSize="10"
          fontWeight="600"
          fontFamily="var(--tsl-font-mono)"
        >
          {isZh ? "电网 GRID · " : "GRID · "}
          {gridNetKw >= 0 ? `+${gridNetKw}` : gridNetKw} kW
        </text>
      </svg>
    </div>
  );
}

/**
 * Clean vector EV battery pack & charge-limit visualization SVG.
 */
export function EvBatteryGauge({
  currentSoc,
  chargeLimit,
  maxRangeKm = 628,
  charging = true,
  locale = "zh",
}: {
  currentSoc: number;
  chargeLimit: number;
  maxRangeKm?: number;
  charging?: boolean;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const clampedSoc = Math.max(0, Math.min(100, currentSoc));
  const clampedLimit = Math.max(50, Math.min(100, chargeLimit));
  const currentRange = Math.round((clampedSoc / 100) * maxRangeKm);
  const targetRange = Math.round((clampedLimit / 100) * maxRangeKm);

  return (
    <div className="min-w-0 space-y-2.5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span
            style={{ fontFamily: "var(--tsl-font-display)", color: "var(--tsl-ink)" }}
            className="tsl-tabular text-3xl font-semibold tracking-[-0.03em]"
          >
            {currentRange}
          </span>
          <span className="text-xs font-medium text-[var(--tsl-ink-muted)]">
            km · {clampedSoc}%
          </span>
        </div>
        <div
          style={{ fontFamily: "var(--tsl-font-mono)" }}
          className="tsl-tabular text-xs font-medium text-[var(--tsl-charge-ink)]"
        >
          {isZh
            ? `上限 ${clampedLimit}% (${targetRange} km)`
            : `Limit ${clampedLimit}% (${targetRange} km)`}
        </div>
      </div>

      {/* Vector Battery Pack Shell */}
      <svg
        viewBox="0 0 320 42"
        className="h-10 w-full"
        role="img"
        aria-label={`Battery ${clampedSoc}%, charge limit ${clampedLimit}%`}
      >
        <rect
          x="2"
          y="6"
          width="304"
          height="30"
          rx="4"
          fill="var(--tsl-bg-subtle)"
          stroke="var(--tsl-border-strong)"
          strokeWidth="1.5"
        />
        <rect x="308" y="14" width="8" height="14" rx="2" fill="var(--tsl-border-strong)" />
        <rect
          x="6"
          y="10"
          width={Math.max(4, (296 * clampedLimit) / 100)}
          height="22"
          rx="2"
          fill="var(--tsl-charge)"
          fillOpacity="0.18"
          style={{ transition: "width var(--tsl-dur-gauge) var(--tsl-ease-drive)" }}
        />
        <rect
          x="6"
          y="10"
          width={Math.max(4, (296 * clampedSoc) / 100)}
          height="22"
          rx="2"
          fill="var(--tsl-charge)"
          className={charging ? "tsl-charge-flow" : ""}
          style={{ transition: "width var(--tsl-dur-gauge) var(--tsl-ease-drive)" }}
        />
        <line
          x1={6 + 296 * 0.8}
          y1="6"
          x2={6 + 296 * 0.8}
          y2="36"
          stroke="var(--tsl-ink-muted)"
          strokeWidth="1"
          strokeDasharray="2 2"
        />
        <line
          x1={6 + (296 * clampedLimit) / 100}
          y1="2"
          x2={6 + (296 * clampedLimit) / 100}
          y2="40"
          stroke="var(--tsl-ink)"
          strokeWidth="2.5"
        />
      </svg>

      <div className="flex items-center justify-between text-[11px] font-medium text-[var(--tsl-ink-muted)]">
        <span>50%</span>
        <span>{isZh ? "推荐日常 80%" : "Daily 80%"}</span>
        <span>{isZh ? "长途 100%" : "Trip 100%"}</span>
      </div>
    </div>
  );
}

export type TeslaIconSize = "xs" | "sm" | "md" | "lg";

const TESLA_ICON_SPECS: Record<TeslaIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.55 },
};

export function TeslaIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TeslaIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TESLA_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function TeslaSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`tsl-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function TeslaSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--tsl-radius-sm)" }}
      className={`tsl-skeleton ${className}`}
    />
  );
}

export interface TeslaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "electric" | "solid" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Crisp 4px Flat Geometric EV Action Button with 7-state boundaries.
 */
export function TeslaButton({
  variant = "electric",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TeslaButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-11 px-6 text-sm gap-2"
        : "h-9.5 px-4 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<TeslaButtonProps["variant"]>, React.CSSProperties> = {
    electric: {
      backgroundColor: "var(--tsl-electric)",
      color: "var(--tsl-ink-on-electric)",
    },
    solid: {
      backgroundColor: "var(--tsl-solid-bg)",
      color: "var(--tsl-solid-fg)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--tsl-ink)",
      border: "1.5px solid var(--tsl-border-strong)",
    },
    ghost: {
      backgroundColor: "var(--tsl-bg-subtle)",
      color: "var(--tsl-ink)",
    },
    danger: {
      backgroundColor: "var(--tsl-danger-soft)",
      color: "var(--tsl-danger-ink)",
      border: "1px solid var(--tsl-border-danger)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--tsl-font-sans)",
        borderRadius: "var(--tsl-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "tsl-btn inline-flex min-w-0 select-none items-center justify-center font-semibold whitespace-nowrap cursor-pointer",
        "hover:opacity-90 active:opacity-80",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-40",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TeslaSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface TeslaTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function TeslaTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: TeslaTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-medium text-[var(--tsl-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--tsl-danger-soft)" : "var(--tsl-bg-subtle)",
          borderColor: error ? "var(--tsl-danger)" : "var(--tsl-border-strong)",
          borderRadius: "var(--tsl-radius-sm)",
          color: "var(--tsl-ink)",
        }}
        className={`tsl-btn tsl-input-focus w-full border px-3.5 py-2.5 text-sm font-medium outline-none disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "tsl-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--tsl-danger-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <TeslaIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--tsl-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type TeslaBadgeTone = "electric" | "charge" | "warning" | "danger" | "neutral";

const BADGE_MAP: Record<TeslaBadgeTone, { bg: string; color: string; dot: string }> = {
  electric: {
    bg: "var(--tsl-electric-soft)",
    color: "var(--tsl-electric)",
    dot: "var(--tsl-electric)",
  },
  charge: {
    bg: "var(--tsl-charge-soft)",
    color: "var(--tsl-charge-ink)",
    dot: "var(--tsl-charge)",
  },
  warning: {
    bg: "var(--tsl-warning-soft)",
    color: "var(--tsl-warning-ink)",
    dot: "var(--tsl-warning)",
  },
  danger: {
    bg: "var(--tsl-danger-soft)",
    color: "var(--tsl-danger-ink)",
    dot: "var(--tsl-danger)",
  },
  neutral: {
    bg: "var(--tsl-bg-subtle)",
    color: "var(--tsl-ink-secondary)",
    dot: "var(--tsl-ink-muted)",
  },
};

export function TeslaBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: TeslaBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--tsl-radius-sm)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.01em] whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "tsl-charge-flow" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function TeslaSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--tsl-electric)" : "var(--tsl-bg-subtle)",
        borderColor: checked ? "var(--tsl-electric)" : "var(--tsl-border-strong)",
      }}
      className="tsl-btn inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{ backgroundColor: checked ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-muted)" }}
        className={`block h-4.5 w-4.5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function TeslaCard({
  elevated = false,
  className = "",
  children,
}: {
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--tsl-bg-elevated)" : "var(--tsl-bg-surface)",
        borderColor: "var(--tsl-border)",
        borderRadius: "var(--tsl-radius-md)",
        boxShadow: "var(--tsl-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export type DriveMode = "chill" | "standard" | "track";

export function TeslaDriveSelector({
  value,
  onChange,
  locale = "zh",
}: {
  value: DriveMode;
  onChange: (mode: DriveMode) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const modes: { id: DriveMode; zh: string; en: string }[] = [
    { id: "chill", zh: "舒适 Chill", en: "Chill" },
    { id: "standard", zh: "标准 Standard", en: "Standard" },
    { id: "track", zh: "赛道 Track", en: "Track" },
  ];
  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-subtle)",
        borderRadius: "var(--tsl-radius-sm)",
      }}
      className="grid grid-cols-3 gap-1 p-1"
    >
      {modes.map((m) => {
        const active = m.id === value;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            style={{
              backgroundColor: active ? "var(--tsl-electric)" : "transparent",
              color: active ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
              borderRadius: "var(--tsl-radius-sm)",
            }}
            className="tsl-btn cursor-pointer px-2 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tsl-border-focus)]"
          >
            {isZh ? m.zh : m.en}
          </button>
        );
      })}
    </div>
  );
}

export default function TeslaPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driveMode, setDriveMode] = React.useState<DriveMode>("standard");
  const [chargeLimit, setChargeLimit] = React.useState(85);
  const [simLoading, setSimLoading] = React.useState(false);
  const [sentryOn, setSentryOn] = React.useState(true);
  const [autosteer, setAutosteer] = React.useState(true);
  const [pinCode, setPinCode] = React.useState("12A");
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const pinError =
    pinCode.trim().length === 0
      ? isZh
        ? "请输入 4 位数字驾驶密码。"
        : "Enter a 4-digit numeric PIN-to-Drive."
      : !/^\d{4}$/.test(pinCode.trim())
        ? isZh
          ? "PIN 驾驶密码必须为 4 位纯数字（例如 2048）。"
          : "PIN-to-Drive must be exactly 4 digits (e.g. 2048)."
        : null;

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header */}
        <TeslaCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <VoltaicMark className="h-6 w-6" />
                <TeslaBadge tone="electric" dot>
                  {isZh ? "伏特电驱 · 原语实验室" : "Voltaic Motors · HMI Primitives"}
                </TeslaBadge>
                <TeslaBadge tone="charge" dot pulse>
                  250 kW Supercharge
                </TeslaBadge>
              </div>
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="text-xl font-semibold tracking-[-0.025em] text-[var(--tsl-ink)] sm:text-2xl"
              >
                {isZh
                  ? "极简电驱 HMI 原语、4px 扁平操作键与俯视车道可视化"
                  : "Ultra-Reductive EV Primitives, 4px Flat Actions & Lane Visualization"}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--tsl-ink-secondary)]">
                {isZh
                  ? "座舱默认 #000000 / #14171d / #1f232b 暗黑表面与日间 #ffffff / #f4f4f4 极简白，搭配电驱蓝主控按钮、俯视车道可视化与 7 态校验边界。"
                  : "Pitch-black #000000 / #14171d / #1f232b cabin surfaces and daylight #ffffff / #f4f4f4 polarity with 4px Electric Blue controls, lane visualization, and full 7-state boundaries."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <TeslaButton variant="ghost" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <TeslaIcon icon={RefreshCw} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止唤醒"
                      : "Stop Wake"
                    : isZh
                      ? "模拟车辆唤醒"
                      : "Simulate Wake"}
                </span>
              </TeslaButton>
            </div>
          </div>
        </TeslaCard>

        {/* Row 1: 4px Flat Button Matrix + Interactive SVG Charge Limit */}
        <section className="grid gap-5 lg:grid-cols-12">
          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <h2 className="text-sm font-semibold text-[var(--tsl-ink)]">
              {isZh ? "1. 4px 扁平几何按钮与状态边界" : "1. 4px Flat Geometric Buttons & States"}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <TeslaButton variant="electric" loading={simLoading}>
                <TeslaIcon icon={Zap} size="xs" />
                <span>{isZh ? "立即预订" : "Order Now"}</span>
              </TeslaButton>
              <TeslaButton variant="solid" loading={simLoading}>
                <span>{isZh ? "远程解锁" : "Unlock Vehicle"}</span>
              </TeslaButton>
              <TeslaButton variant="outline">
                <span>{isZh ? "试驾预约" : "Demo Drive"}</span>
              </TeslaButton>
              <TeslaButton variant="ghost">
                <span>{isZh ? "能耗详情" : "Energy"}</span>
              </TeslaButton>
              <TeslaButton variant="danger" size="sm">
                <TeslaIcon icon={Lock} size="xs" />
                <span>{isZh ? "紧急断电" : "Stop Charge"}</span>
              </TeslaButton>
              <TeslaButton variant="electric" disabled>
                <span>{isZh ? "离线禁用" : "Offline"}</span>
              </TeslaButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--tsl-border)] pt-3.5">
              <TeslaBadge tone="electric" dot>
                {isZh ? "自动辅助驾驶就绪" : "Autopilot Ready"}
              </TeslaBadge>
              <TeslaBadge tone="charge" dot pulse>
                {isZh ? "超充中 242 kW" : "Charging 242 kW"}
              </TeslaBadge>
              <TeslaBadge tone="warning" dot>
                {isZh ? "电池预热中" : "Preconditioning"}
              </TeslaBadge>
              <TeslaBadge tone="danger" dot>
                {isZh ? "哨兵告警" : "Sentry Alert"}
              </TeslaBadge>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[var(--tsl-border)] pt-3.5">
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                  {isZh ? "哨兵守卫模式 (Sentry Mode)" : "Sentry Guard Mode"}
                </div>
                <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                  {isZh
                    ? "驻车期间持续监控车身周围异常活动"
                    : "Continuous perimeter monitoring while parked"}
                </div>
              </div>
              <TeslaSwitch
                checked={sentryOn}
                onChange={setSentryOn}
                ariaLabel={isZh ? "哨兵模式开关" : "Toggle Sentry Mode"}
              />
            </div>
          </TeslaCard>

          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={BatteryCharging} size="sm" className="text-[var(--tsl-charge)]" />
                <span>
                  {isZh ? "2. SVG 续航与充电上限滑块" : "2. SVG Range & Charge-Limit Slider"}
                </span>
              </h2>
              <span
                style={{ fontFamily: "var(--tsl-font-mono)" }}
                className="tsl-tabular text-xs font-semibold text-[var(--tsl-electric)]"
              >
                {chargeLimit}%
              </span>
            </div>

            <EvBatteryGauge currentSoc={74} chargeLimit={chargeLimit} locale={locale} />

            <input
              type="range"
              min={50}
              max={100}
              step={5}
              value={chargeLimit}
              onChange={(e) => setChargeLimit(Number(e.target.value))}
              aria-label={isZh ? "调整充电上限百分比" : "Adjust charge limit percentage"}
              style={{ accentColor: "var(--tsl-electric)" }}
              className="w-full cursor-pointer"
            />
          </TeslaCard>
        </section>

        {/* Row 2: Autopilot Top-Down Lane Viz + Validation & Motion Tracks */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <AutopilotLaneViz
              gear="D"
              speedKmh={108}
              autosteer={autosteer}
              onToggleAutosteer={() => setAutosteer((v) => !v)}
              locale={locale}
            />
          </div>

          <TeslaCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[var(--tsl-ink)]">
                {isZh ? "3. PIN 驾驶校验报错与遥测骨架" : "3. PIN-to-Drive Validation & Skeleton"}
              </h2>
              <button
                type="button"
                onClick={() => setPinCode(pinError ? "2048" : "12A")}
                className="cursor-pointer text-xs font-semibold text-[var(--tsl-electric)] hover:underline"
              >
                {pinError
                  ? isZh
                    ? "填入合法 PIN"
                    : "Fill valid PIN"
                  : isZh
                    ? "触发校验报错"
                    : "Trigger error"}
              </button>
            </div>

            <TeslaTextField
              id="tsl-lab-pin"
              label={isZh ? "4 位 PIN 驾驶密码" : "4-Digit PIN-to-Drive"}
              value={pinCode}
              onChange={(e) => setPinCode(e.target.value)}
              error={pinError}
              hint={
                isZh
                  ? "挂入 D/R 挡前必须在中央触控屏验证此 4 位安全码。"
                  : "Required on center touchscreen before shifting into Drive or Reverse."
              }
            />

            <div className="space-y-3 border-t border-[var(--tsl-border)] pt-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-ink)]">
                  <TeslaIcon icon={Gauge} size="sm" className="text-[var(--tsl-electric)]" />
                  <span>
                    {isZh ? "4. 驾驶模式与无回弹动效轨" : "4. Drive Modes & Damped HMI Motion"}
                  </span>
                </h2>
                <TeslaButton variant="ghost" size="sm" onClick={replayMotion}>
                  <TeslaIcon icon={motionActive ? RotateCcw : Play} size="xs" />
                  <span>{isZh ? "重放" : "Replay"}</span>
                </TeslaButton>
              </div>

              <TeslaDriveSelector value={driveMode} onChange={setDriveMode} locale={locale} />

              <div className="space-y-2 pt-1">
                {[
                  { label: isZh ? "4px 触控响应 · 140ms" : "4px Touch Snap · 140ms", ms: 140 },
                  { label: isZh ? "驾驶模式切换 · 240ms" : "Drive Mode Shift · 240ms", ms: 240 },
                  { label: isZh ? "充电条插值 · 320ms" : "Battery Gauge Sweep · 320ms", ms: 320 },
                ].map((track) => (
                  <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-[var(--tsl-ink-muted)]">
                      <span>{track.label}</span>
                      <span className="font-mono">{track.ms}ms</span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--tsl-bg-subtle)",
                        borderRadius: "var(--tsl-radius-sm)",
                      }}
                      className="h-2 w-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: motionActive ? "100%" : "8%",
                          backgroundColor: "var(--tsl-electric)",
                          transition: `width ${track.ms}ms var(--tsl-ease-drive)`,
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--tsl-border)] pt-3 text-[11px] text-[var(--tsl-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <TeslaIcon icon={ShieldCheck} size="xs" className="text-[var(--tsl-charge)]" />
                <span>{isZh ? "云端车辆遥测同步骨架" : "Live Telemetry Sync Skeleton"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--tsl-electric)]">
                <TeslaSpinner size={11} />
                <span>{isZh ? "连接车辆" : "Waking vehicle"}</span>
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <TeslaSkeleton className="h-7" />
              <TeslaSkeleton className="h-7" />
              <TeslaSkeleton className="h-7" />
            </div>
          </TeslaCard>
        </section>
      </div>
    </div>
  );
}
