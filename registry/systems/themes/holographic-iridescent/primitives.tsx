import {
  AlertCircle,
  AudioWaveform,
  Award,
  Compass,
  Disc3,
  Gem,
  Headphones,
  Layers,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Sliders,
  Sparkles,
  Volume2,
} from "lucide-react";
import * as React from "react";

export type HlgLocale = "zh" | "en";
export type HlgAngleId = "prism" | "opal";
export type HlgIconSize = "xs" | "sm" | "md" | "lg";
export type HlgBadgeTone =
  | "angle"
  | "prism"
  | "iris"
  | "opal"
  | "mint"
  | "warn"
  | "danger"
  | "muted";
export type HlgSealState = "verified" | "refracting" | "quarantined";

export interface HlgSpectrumBand {
  id: string;
  label: string;
  hz: string;
  value: number;
}

export function hlgAngleClass(angle: HlgAngleId): string {
  return `hlg-angle-${angle}`;
}

const ICON_SCALE: Record<HlgIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.55 },
  sm: { size: 16, strokeWidth: 1.5 },
  md: { size: 18, strokeWidth: 1.45 },
  lg: { size: 22, strokeWidth: 1.4 },
};

/**
 * PRISMA PRESS dispersive prism studio emblem.
 */
export function HlgPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="PRISMA PRESS Dispersive Prism Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        stroke="var(--hlg-border-strong)"
        strokeWidth="1.1"
        strokeDasharray="3 2"
      />
      <line x1="3" y1="20" x2="12" y2="17" stroke="var(--hlg-ink)" strokeWidth="1.3" />
      <polygon
        points="18,7 27,24 9,24"
        fill="var(--hlg-angle-soft)"
        stroke="var(--hlg-angle)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line
        x1="23"
        y1="16"
        x2="33"
        y2="12"
        stroke="var(--hlg-prism)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="18.5"
        x2="33.5"
        y2="18.5"
        stroke="var(--hlg-iris)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="25"
        y1="21"
        x2="33"
        y2="25"
        stroke="var(--hlg-opal)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Spectral prism container with refractive border and subtle behind-surface foil sheen.
 */
export function HlgPrismCard({
  active = false,
  shimmer = false,
  className = "",
  children,
}: {
  active?: boolean;
  shimmer?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${active ? "hlg-prism-card-active" : "hlg-prism-card"} overflow-hidden p-4 sm:p-5 ${className}`}
    >
      {shimmer ? <div aria-hidden="true" className="hlg-prism-shimmer hlg-foil-pan" /> : null}
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Angle-responsive holographic foil reflection card.
 * Pointer hover or controlled incidence angle smoothly shifts the specular foil sheen
 * and rotates the prismatic hairline border gradient around the opaque sleeve surface.
 */
export function HlgFoilTiltCard({
  angleDeg = 45,
  onAngleChange,
  interactive = true,
  shimmer = true,
  className = "",
  children,
}: {
  angleDeg?: number;
  onAngleChange?: (nextDeg: number) => void;
  interactive?: boolean;
  shimmer?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [pointerSpot, setPointerSpot] = React.useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 35,
    active: false,
  });

  const clampedDeg = Math.max(15, Math.min(165, Math.round(angleDeg)));
  const borderDeg = Math.round(85 + clampedDeg * 1.1);
  const sheenSpotX = pointerSpot.active
    ? pointerSpot.x
    : Math.round(((clampedDeg - 15) / 150) * 80 + 10);
  const sheenSpotY = pointerSpot.active
    ? pointerSpot.y
    : Math.round(30 + Math.sin((clampedDeg * Math.PI) / 180) * 28);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    setPointerSpot({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      active: true,
    });
    if (onAngleChange) {
      const nextAngle = Math.round(15 + relX * 150);
      onAngleChange(nextAngle);
    }
  };

  const handlePointerLeave = () => {
    if (!interactive) return;
    setPointerSpot((prev) => ({ ...prev, active: false }));
  };

  const borderGradient = `linear-gradient(${borderDeg}deg, var(--hlg-prism) 0%, var(--hlg-iris) 36%, var(--hlg-opal) 70%, var(--hlg-mint) 100%)`;
  const sheenGradient = shimmer
    ? `radial-gradient(ellipse 68% 58% at ${sheenSpotX}% ${sheenSpotY}%, var(--hlg-prism-soft) 0%, var(--hlg-iris-soft) 38%, var(--hlg-opal-soft) 68%, transparent 100%)`
    : "none";

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        border: "1.5px solid transparent",
        borderRadius: "var(--hlg-radius-panel)",
        background: `linear-gradient(var(--hlg-bg-card), var(--hlg-bg-card)) padding-box, ${borderGradient} border-box`,
        boxShadow: "var(--hlg-angle-halo), var(--hlg-shadow-panel)",
      }}
      className={`hlg-transition relative isolate overflow-hidden p-4 sm:p-5 ${className}`}
    >
      {shimmer ? (
        <div
          aria-hidden="true"
          className="hlg-foil-sheen"
          style={{
            backgroundImage: sheenGradient,
            opacity: pointerSpot.active ? 0.95 : 0.72,
          }}
        />
      ) : null}
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Pure-SVG iridescent 180g holographic vinyl record with angle-shifted groove reflections.
 */
export function HlgVinylDisc({
  spinning = true,
  foilAngleDeg = 45,
  catalogCode = "PRSM-042",
  rpm = "45 RPM",
  className = "h-36 w-36",
}: {
  spinning?: boolean;
  foilAngleDeg?: number;
  catalogCode?: string;
  rpm?: string;
  className?: string;
}) {
  const uid = React.useId().replaceAll(":", "");
  const foilGradId = `hlg-vfoil-${uid}`;
  const sheenGradId = `hlg-vsheen-${uid}`;
  const sheenRotation = Math.round(foilAngleDeg - 45);

  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={className}
      role="img"
      aria-label={`Holographic vinyl disc ${catalogCode} ${rpm}`}
    >
      <defs>
        <linearGradient
          id={foilGradId}
          x1="0"
          y1="0"
          x2="180"
          y2="180"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--hlg-prism)" />
          <stop offset="36%" stopColor="var(--hlg-iris)" />
          <stop offset="70%" stopColor="var(--hlg-opal)" />
          <stop offset="100%" stopColor="var(--hlg-mint)" />
        </linearGradient>
        <linearGradient
          id={sheenGradId}
          x1="20"
          y1="18"
          x2="160"
          y2="162"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--hlg-prism)" stopOpacity="0.42" />
          <stop offset="48%" stopColor="var(--hlg-iris)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--hlg-opal)" stopOpacity="0.38" />
        </linearGradient>
      </defs>

      {/* Base vinyl platter */}
      <circle
        cx="90"
        cy="90"
        r="84"
        fill="var(--hlg-bg-deep)"
        stroke={`url(#${foilGradId})`}
        strokeWidth="1.6"
      />

      {/* Angle-responsive specular reflection wedges */}
      <g transform={`rotate(${sheenRotation} 90 90)`}>
        <path d="M90 90 L38 24 A84 84 0 0 1 114 10 Z" fill={`url(#${sheenGradId})`} />
        <path d="M90 90 L142 156 A84 84 0 0 1 66 170 Z" fill={`url(#${sheenGradId})`} />
      </g>

      {/* Concentric spinning grooves and foil label */}
      <g className={spinning ? "hlg-vinyl-spin" : "hlg-vinyl-spin hlg-vinyl-paused"}>
        <circle
          cx="90"
          cy="90"
          r="76"
          stroke="var(--hlg-prism)"
          strokeWidth="0.7"
          strokeOpacity="0.36"
        />
        <circle
          cx="90"
          cy="90"
          r="68"
          stroke="var(--hlg-iris)"
          strokeWidth="0.65"
          strokeOpacity="0.32"
        />
        <circle
          cx="90"
          cy="90"
          r="60"
          stroke="var(--hlg-opal)"
          strokeWidth="0.65"
          strokeOpacity="0.3"
        />
        <circle
          cx="90"
          cy="90"
          r="52"
          stroke="var(--hlg-mint)"
          strokeWidth="0.65"
          strokeOpacity="0.32"
        />
        <circle
          cx="90"
          cy="90"
          r="44"
          stroke="var(--hlg-border-strong)"
          strokeWidth="0.8"
          strokeDasharray="10 6"
          strokeOpacity="0.55"
        />

        {/* Foil spindle center label */}
        <circle
          cx="90"
          cy="90"
          r="30"
          fill="var(--hlg-bg-card)"
          stroke={`url(#${foilGradId})`}
          strokeWidth="1.5"
        />
        <polygon
          points="90,69 105,96 75,96"
          fill="var(--hlg-angle-soft)"
          stroke={`url(#${foilGradId})`}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <text
          x="90"
          y="108"
          textAnchor="middle"
          fill="var(--hlg-ink)"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="var(--hlg-font-mono)"
        >
          {catalogCode}
        </text>
        <text
          x="90"
          y="115"
          textAnchor="middle"
          fill="var(--hlg-ink-muted)"
          fontSize="5.5"
          fontWeight="600"
          fontFamily="var(--hlg-font-mono)"
        >
          {rpm}
        </text>
      </g>

      {/* Stationary spindle center */}
      <circle
        cx="90"
        cy="90"
        r="4.2"
        fill="var(--hlg-bg-deep)"
        stroke="var(--hlg-angle)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Iridescent spatial audio spectrum meter with live harmonic waveform SVG and selectable frequency bands.
 */
export function HlgSpectrumMeter({
  bands,
  spatialWidth = 76,
  playing = true,
  locale = "zh",
  activeBandId,
  onBandSelect,
}: {
  bands: HlgSpectrumBand[];
  spatialWidth?: number;
  playing?: boolean;
  locale?: HlgLocale;
  activeBandId?: string;
  onBandSelect?: (id: string) => void;
}) {
  const isZh = locale === "zh";
  const uid = React.useId().replaceAll(":", "");
  const waveGradId = `hlg-wave-${uid}`;
  const areaGradId = `hlg-area-${uid}`;

  const safeBands =
    bands.length > 0
      ? bands
      : [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 68 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 74 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 62 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 84 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 78 },
        ];

  const width = 320;
  const height = 88;
  const padX = 16;
  const step = safeBands.length > 1 ? (width - padX * 2) / (safeBands.length - 1) : 0;

  const points = safeBands.map((band, idx) => {
    const clamped = Math.max(8, Math.min(100, band.value));
    const x = padX + idx * step;
    const y = height - 14 - (clamped / 100) * (height - 28);
    return { x, y, band };
  });

  const linePath = points
    .map((pt, idx) => {
      if (idx === 0) return `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      const prev = points[idx - 1];
      const cx = ((prev.x + pt.x) / 2).toFixed(1);
      return `C ${cx} ${prev.y.toFixed(1)}, ${cx} ${pt.y.toFixed(1)}, ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
    })
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - 8} L ${points[0].x.toFixed(1)} ${height - 8} Z`;

  const avgLevel = Math.round(safeBands.reduce((acc, b) => acc + b.value, 0) / safeBands.length);
  const headroomDb = (-16 + (avgLevel / 100) * 11).toFixed(1);
  const toneTokens = [
    "var(--hlg-prism)",
    "var(--hlg-iris)",
    "var(--hlg-opal)",
    "var(--hlg-mint)",
    "var(--hlg-angle)",
  ];

  return (
    <div className="hlg-chamber space-y-3 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HlgIcon icon={AudioWaveform} size="xs" className="text-[var(--hlg-angle-text)]" />
          <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
            {isZh ? "空间声场谐波光谱仪" : "SPATIAL HARMONIC SPECTRUM"}
          </span>
        </div>
        <div className="hlg-mono flex items-center gap-2 text-[10.5px] font-semibold">
          <span className="text-[var(--hlg-mint-text)]">
            {playing ? (isZh ? "实时信号" : "LIVE SIGNAL") : isZh ? "监听暂停" : "PAUSED"}
          </span>
          <span className="text-[var(--hlg-ink-muted)]">·</span>
          <span className="text-[var(--hlg-angle-text)]">
            {headroomDb} LUFS · {spatialWidth}% {isZh ? "声场" : "FIELD"}
          </span>
        </div>
      </div>

      {/* SVG Prismatic Harmonic Curve + Vertical Band Bars */}
      <svg
        viewBox={`0 0 ${width} ${height}`}
        fill="none"
        className="h-24 w-full"
        role="img"
        aria-label={isZh ? "空间声场频率光谱" : "Spatial audio frequency spectrum"}
      >
        <defs>
          <linearGradient
            id={waveGradId}
            x1="0"
            y1="0"
            x2={width}
            y2="0"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--hlg-prism)" />
            <stop offset="38%" stopColor="var(--hlg-iris)" />
            <stop offset="72%" stopColor="var(--hlg-opal)" />
            <stop offset="100%" stopColor="var(--hlg-mint)" />
          </linearGradient>
          <linearGradient
            id={areaGradId}
            x1="0"
            y1="0"
            x2="0"
            y2={height}
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="var(--hlg-prism)" stopOpacity="0.22" />
            <stop offset="65%" stopColor="var(--hlg-iris)" stopOpacity="0.08" />
            <stop offset="100%" stopColor="var(--hlg-opal)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Reference dB Grid Lines */}
        <line
          x1="8"
          y1="22"
          x2={width - 8}
          y2="22"
          stroke="var(--hlg-border-faint)"
          strokeWidth="1"
        />
        <line
          x1="8"
          y1="48"
          x2={width - 8}
          y2="48"
          stroke="var(--hlg-border-faint)"
          strokeWidth="1"
        />
        <line x1="8" y1="74" x2={width - 8} y2="74" stroke="var(--hlg-border)" strokeWidth="1" />

        {/* Harmonic fill & smooth spline */}
        <path d={areaPath} fill={`url(#${areaGradId})`} />
        <path
          d={linePath}
          stroke={`url(#${waveGradId})`}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeOpacity={playing ? 0.95 : 0.45}
        />

        {/* Band nodes & vertical harmonic pillars */}
        {points.map((pt, idx) => {
          const stroke = toneTokens[idx % toneTokens.length];
          const isSelected = activeBandId === pt.band.id;
          return (
            <g key={pt.band.id}>
              <line
                x1={pt.x}
                y1={pt.y + 4}
                x2={pt.x}
                y2={height - 10}
                stroke={stroke}
                strokeWidth={isSelected ? "4.5" : "3"}
                strokeLinecap="round"
                strokeOpacity={playing ? 0.6 : 0.28}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isSelected ? "4.5" : "3.2"}
                fill="var(--hlg-bg-card)"
                stroke={stroke}
                strokeWidth="1.8"
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive Band Pills */}
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
        {safeBands.map((band) => {
          const isSelected = activeBandId === band.id;
          return (
            <button
              key={band.id}
              type="button"
              onClick={() => onBandSelect?.(band.id)}
              className={`hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-2 py-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                isSelected
                  ? "border-[var(--hlg-angle)] bg-[var(--hlg-bg-active)]"
                  : "border-[var(--hlg-border-faint)] bg-[var(--hlg-bg-card)] hover:border-[var(--hlg-border-strong)]"
              }`}
            >
              <div className="hlg-mono flex items-center justify-between gap-1 text-[9.5px] font-semibold text-[var(--hlg-ink-muted)]">
                <span>{band.label}</span>
                <span className="text-[var(--hlg-angle-text)]">{band.value}%</span>
              </div>
              <div className="hlg-mono mt-0.5 text-[10px] text-[var(--hlg-ink-sub)]">{band.hz}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Embossed micro-guilloché holographic collector edition seal.
 */
export function HlgAuthSeal({
  serial = "PRSM-042",
  peakNm = 485,
  refractiveIndex = 1.54,
  state = "verified",
  orbit = true,
  locale = "zh",
  editionSpec = "180G FOIL",
}: {
  serial?: string;
  peakNm?: number;
  refractiveIndex?: number;
  state?: HlgSealState;
  orbit?: boolean;
  locale?: HlgLocale;
  editionSpec?: string;
}) {
  const isZh = locale === "zh";
  const ringStroke =
    state === "quarantined"
      ? "var(--hlg-danger)"
      : state === "refracting"
        ? "var(--hlg-warn)"
        : "var(--hlg-mint)";

  const stateTone: HlgBadgeTone =
    state === "quarantined" ? "danger" : state === "refracting" ? "warn" : "mint";

  const stateLabel =
    state === "quarantined"
      ? isZh
        ? "封存留档"
        : "VAULTED"
      : state === "refracting"
        ? isZh
          ? "压制检验中"
          : "PRESSING"
        : isZh
          ? "典藏真品印"
          : "MINTED SEAL";

  return (
    <div className="hlg-chamber relative isolate flex flex-col items-center p-4">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
          {isZh ? "典藏全息防伪箔印" : "EDITION FOIL SEAL"}
        </span>
        <HlgBadge tone={stateTone}>{stateLabel}</HlgBadge>
      </div>

      <svg
        viewBox="0 0 180 180"
        fill="none"
        className="mt-2 h-40 w-40"
        role="img"
        aria-label={`Edition foil seal ${serial} peak ${peakNm} nm`}
      >
        <g className={orbit ? "hlg-seal-orbit" : ""}>
          <circle
            cx="90"
            cy="90"
            r="76"
            stroke="var(--hlg-prism)"
            strokeWidth="1.2"
            strokeDasharray="6 4"
            strokeOpacity="0.72"
          />
          <circle
            cx="90"
            cy="90"
            r="68"
            stroke="var(--hlg-iris)"
            strokeWidth="1"
            strokeDasharray="2 5"
            strokeOpacity="0.65"
          />
        </g>

        <circle cx="90" cy="90" r="58" stroke={ringStroke} strokeWidth="1.8" />
        <circle
          cx="90"
          cy="90"
          r="46"
          fill="var(--hlg-bg-card)"
          stroke="var(--hlg-opal)"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />

        <polygon
          points="90,54 118,104 62,104"
          fill="var(--hlg-angle-soft)"
          stroke="var(--hlg-angle)"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <line
          x1="90"
          y1="54"
          x2="90"
          y2="104"
          stroke="var(--hlg-iris)"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <text
          x="90"
          y="121"
          textAnchor="middle"
          fill="var(--hlg-ink)"
          fontSize="10"
          fontWeight="700"
          fontFamily="var(--hlg-font-mono)"
        >
          {serial}
        </text>
        <text
          x="90"
          y="134"
          textAnchor="middle"
          fill="var(--hlg-ink-muted)"
          fontSize="8"
          fontWeight="600"
          fontFamily="var(--hlg-font-mono)"
        >
          {peakNm} NM · n={refractiveIndex.toFixed(2)}
        </text>
      </svg>

      <div className="mt-1 grid w-full grid-cols-2 gap-2 border-t border-[var(--hlg-border-faint)] pt-2.5 text-center">
        <div>
          <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)] uppercase">
            {isZh ? "箔面主峰" : "FOIL PEAK"}
          </div>
          <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-angle-text)]">
            {peakNm} nm
          </div>
        </div>
        <div>
          <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)] uppercase">
            {isZh ? "压片规格" : "PRESS SPEC"}
          </div>
          <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-mint-text)]">
            {editionSpec}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Visible-spectrum (380-700 nm) thin-film foil dispersion bar.
 */
export function HlgDispersionBar({
  peakNm,
  filmThicknessNm,
  incidenceDeg,
  locale = "zh",
}: {
  peakNm: number;
  filmThicknessNm: number;
  incidenceDeg: number;
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  const clampedNm = Math.max(380, Math.min(700, peakNm));
  const markerPct = ((clampedNm - 380) / (700 - 380)) * 100;

  return (
    <div className="hlg-deck space-y-2 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
          {isZh ? "箔面折射光谱带 (380–700 NM)" : "FOIL DISPERSION BAND (380–700 NM)"}
        </span>
        <span className="hlg-mono text-[11.5px] font-bold text-[var(--hlg-angle-text)]">
          λ={clampedNm} nm · d={filmThicknessNm} nm · θ={incidenceDeg}°
        </span>
      </div>
      <div className="relative py-1">
        <div
          style={{ backgroundImage: "var(--hlg-active-border-grad)" }}
          className="h-2.5 w-full rounded-[var(--hlg-radius-pill)]"
          aria-hidden="true"
        />
        <span
          aria-hidden="true"
          style={{ left: `calc(${markerPct.toFixed(1)}% - 6px)` }}
          className="hlg-transition absolute top-0 h-4.5 w-3 rounded-[4px] border-2 border-[var(--hlg-ink)] bg-[var(--hlg-bg-card)]"
        />
      </div>
      <div className="hlg-mono flex justify-between text-[10px] text-[var(--hlg-ink-muted)]">
        <span>380 nm</span>
        <span>485 nm</span>
        <span>590 nm</span>
        <span>700 nm</span>
      </div>
    </div>
  );
}

/**
 * Live Foil Incidence Angle Switcher (45-deg Prism vs. 135-deg Opal).
 */
export function HlgAngleSwitcher({
  angle,
  onChange,
  locale = "zh",
}: {
  angle: HlgAngleId;
  onChange: (next: HlgAngleId) => void;
  locale?: HlgLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      className="hlg-deck inline-flex flex-wrap items-center gap-1 p-1"
      role="group"
      aria-label={isZh ? "箔面入射角切换" : "Foil Incidence Angle Switch"}
    >
      <button
        type="button"
        aria-pressed={angle === "prism"}
        onClick={() => onChange("prism")}
        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
          angle === "prism"
            ? "bg-[var(--hlg-prism-fill)] text-[var(--hlg-on-prism)]"
            : "text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
        }`}
      >
        {isZh ? "45° 棱镜青" : "45° PRISM"}
      </button>
      <button
        type="button"
        aria-pressed={angle === "opal"}
        onClick={() => onChange("opal")}
        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
          angle === "opal"
            ? "bg-[var(--hlg-opal-fill)] text-[var(--hlg-on-opal)]"
            : "text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
        }`}
      >
        {isZh ? "135° 蛋白石" : "135° OPAL"}
      </button>
    </div>
  );
}

export function HlgIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HlgIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return <Icon size={cfg.size} strokeWidth={cfg.strokeWidth} className={className} />;
}

export function HlgSpinner({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      className={`hlg-spinner-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.28" />
      <path
        d="M8 2 A6 6 0 0 1 14 8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HlgBadge({
  tone = "angle",
  className = "",
  children,
}: {
  tone?: HlgBadgeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<HlgBadgeTone, React.CSSProperties> = {
    angle: {
      backgroundColor: "var(--hlg-angle-soft)",
      color: "var(--hlg-angle-text)",
      borderColor: "var(--hlg-angle)",
    },
    prism: {
      backgroundColor: "var(--hlg-prism-soft)",
      color: "var(--hlg-prism-text)",
      borderColor: "var(--hlg-prism)",
    },
    iris: {
      backgroundColor: "var(--hlg-iris-soft)",
      color: "var(--hlg-iris-text)",
      borderColor: "var(--hlg-iris)",
    },
    opal: {
      backgroundColor: "var(--hlg-opal-soft)",
      color: "var(--hlg-opal-text)",
      borderColor: "var(--hlg-opal)",
    },
    mint: {
      backgroundColor: "var(--hlg-mint-soft)",
      color: "var(--hlg-mint-text)",
      borderColor: "var(--hlg-mint)",
    },
    warn: {
      backgroundColor: "var(--hlg-warn-soft)",
      color: "var(--hlg-warn-text)",
      borderColor: "var(--hlg-warn)",
    },
    danger: {
      backgroundColor: "var(--hlg-danger-soft)",
      color: "var(--hlg-danger-text)",
      borderColor: "var(--hlg-danger)",
    },
    muted: {
      backgroundColor: "var(--hlg-bg-surface)",
      color: "var(--hlg-ink-sub)",
      borderColor: "var(--hlg-border)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`hlg-mono inline-flex items-center gap-1.5 rounded-[var(--hlg-radius-pill)] border px-2.5 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface HlgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "danger";
  loading?: boolean;
}

export function HlgButton({
  variant = "primary",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: HlgButtonProps) {
  const isDisabled = disabled || loading;

  const variantClass =
    variant === "primary"
      ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)] hover:bg-[var(--hlg-angle-hover)]"
      : variant === "danger"
        ? "border-[var(--hlg-danger)] bg-[var(--hlg-danger-fill)] text-[var(--hlg-on-danger)] hover:bg-[var(--hlg-danger-hover)]"
        : variant === "ghost"
          ? "border-transparent bg-transparent text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-angle-soft)] hover:text-[var(--hlg-angle-text)]"
          : "border-[var(--hlg-border-strong)] bg-[var(--hlg-bg-card)] text-[var(--hlg-ink)] hover:border-[var(--hlg-angle)] hover:bg-[var(--hlg-angle-soft)] hover:text-[var(--hlg-angle-text)]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`hlg-transition inline-flex items-center justify-center gap-1.5 rounded-[var(--hlg-radius-ctrl)] border px-3.5 py-2 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-45 ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <HlgSpinner /> : null}
      {children}
    </button>
  );
}

export interface HlgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

export function HlgInput({ id, label, helper, error, className = "", ...rest }: HlgInputProps) {
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="hlg-mono block text-[11px] font-semibold tracking-[0.06em] text-[var(--hlg-ink-sub)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        className={`hlg-mono hlg-transition w-full rounded-[var(--hlg-radius-ctrl)] border bg-[var(--hlg-bg-deep)] px-3 py-2 text-[13px] text-[var(--hlg-ink)] placeholder:text-[var(--hlg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] disabled:cursor-not-allowed disabled:opacity-45 ${
          error ? "border-[var(--hlg-danger)]" : "border-[var(--hlg-border-strong)]"
        } ${className}`}
        {...rest}
      />
      {error ? (
        <div
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--hlg-danger-text)]"
        >
          <HlgIcon icon={AlertCircle} size="xs" className="shrink-0" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <div className="text-[11.5px] text-[var(--hlg-ink-muted)]">{helper}</div>
      ) : null}
    </div>
  );
}

export function HlgToggle({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="hlg-deck flex items-center justify-between gap-3 px-3.5 py-2.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--hlg-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11.5px] text-[var(--hlg-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`hlg-transition relative inline-flex h-6 w-11 shrink-0 items-center rounded-[var(--hlg-radius-pill)] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] disabled:cursor-not-allowed disabled:opacity-45 ${
          checked
            ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)]"
            : "border-[var(--hlg-border-strong)] bg-[var(--hlg-bg-deep)]"
        }`}
      >
        <span
          className={`hlg-transition h-4 w-4 rounded-full ${
            checked
              ? "translate-x-5 bg-[var(--hlg-on-angle)]"
              : "translate-x-0 bg-[var(--hlg-ink-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

export function HlgTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div role="tablist" className="hlg-deck inline-flex flex-wrap items-center gap-1 p-1">
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-3 py-1.5 text-[11.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
              selected
                ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)]"
                : "border-transparent bg-transparent text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-card)] hover:text-[var(--hlg-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

const DEMO_EQ_PRESETS: Record<"warm" | "prism" | "hall", HlgSpectrumBand[]> = {
  warm: [
    { id: "sub", label: "SUB", hz: "45 Hz", value: 82 },
    { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 86 },
    { id: "mid", label: "MID", hz: "1.2 kHz", value: 64 },
    { id: "air", label: "AIR", hz: "8.5 kHz", value: 58 },
    { id: "stage", label: "STAGE", hz: "16 kHz", value: 66 },
  ],
  prism: [
    { id: "sub", label: "SUB", hz: "45 Hz", value: 68 },
    { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 72 },
    { id: "mid", label: "MID", hz: "1.2 kHz", value: 78 },
    { id: "air", label: "AIR", hz: "8.5 kHz", value: 92 },
    { id: "stage", label: "STAGE", hz: "16 kHz", value: 88 },
  ],
  hall: [
    { id: "sub", label: "SUB", hz: "45 Hz", value: 74 },
    { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 68 },
    { id: "mid", label: "MID", hz: "1.2 kHz", value: 84 },
    { id: "air", label: "AIR", hz: "8.5 kHz", value: 76 },
    { id: "stage", label: "STAGE", hz: "16 kHz", value: 94 },
  ],
};

/**
 * Interactive Holographic Iridescent Primitives Showcase (Default Scene Export).
 */
export default function HolographicIridescentPrimitives({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [foilAngleDeg, setFoilAngleDeg] = React.useState(45);
  const [shimmerOn, setShimmerOn] = React.useState(true);
  const [discSpinning, setDiscSpinning] = React.useState(true);
  const [tab, setTab] = React.useState<"foil" | "seal" | "audio">("foil");
  const [eqPreset, setEqPreset] = React.useState<"warm" | "prism" | "hall">("prism");
  const [activeBandId, setActiveBandId] = React.useState("air");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [actionStatus, setActionStatus] = React.useState<string | null>(null);
  const [sealState, setSealState] = React.useState<HlgSealState>("verified");
  const [serialCode, setSerialCode] = React.useState("PRSM-042");

  const swatches = [
    { label: isZh ? "黑曜石唱台" : "Obsidian Canvas", varName: "--hlg-bg" },
    { label: isZh ? "典藏封套板" : "Sleeve Plate", varName: "--hlg-bg-card" },
    { label: isZh ? "棱镜青箔" : "Prism Cyan", varName: "--hlg-prism-fill" },
    { label: isZh ? "虹彩紫光" : "Iris Violet", varName: "--hlg-iris-fill" },
    { label: isZh ? "蛋白石玫" : "Opal Rose", varName: "--hlg-opal-fill" },
    { label: isZh ? "封签翠绿" : "Vault Mint", varName: "--hlg-mint-fill" },
  ];

  const iconItems = [
    { icon: Disc3, name: "VINYL" },
    { icon: AudioWaveform, name: "WAVE" },
    { icon: Gem, name: "PRISM" },
    { icon: Sparkles, name: "FOIL" },
    { icon: Headphones, name: "BINAURAL" },
    { icon: Radio, name: "MASTER" },
    { icon: ShieldCheck, name: "SEAL" },
    { icon: Layers, name: "PRESS" },
    { icon: Sliders, name: "MIXER" },
    { icon: Compass, name: "ANGLE" },
    { icon: Volume2, name: "STAGE" },
    { icon: Award, name: "EDITION" },
  ];

  const computedPeakNm = Math.round(
    395 + ((foilAngleDeg - 15) / 150) * 245 + (angle === "opal" ? 42 : 0)
  );
  const activeBands = DEMO_EQ_PRESETS[eqPreset];

  const triggerVerify = () => {
    setLoadingDemo(true);
    setSealState("refracting");
    setActionStatus(
      isZh ? "正在扫描全息箔印与母盘编号..." : "Scanning foil hologram & matrix serial..."
    );
    window.setTimeout(() => {
      setLoadingDemo(false);
      setSealState("verified");
      setActionStatus(
        isZh
          ? `版号 ${serialCode || "PRSM-042"} 箔印核验通过，主峰 ${computedPeakNm} nm。`
          : `Edition ${serialCode || "PRSM-042"} foil stamp verified at ${computedPeakNm} nm.`
      );
    }, 900);
  };

  const handleTogglePresetAngle = (deg: number) => {
    setFoilAngleDeg(deg);
    setAngle(deg >= 105 ? "opal" : "prism");
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <HlgPrismCard active shimmer={shimmerOn}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <HlgPrismMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                  PRISMA PRESS // HOLOGRAPHIC COMPONENT STUDIO
                </div>
                <h1 className="hlg-display text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                  {isZh ? "全息虹彩箔材与声场原语库" : "Holographic Foil & Audio Primitives"}
                </h1>
              </div>
            </div>
            <HlgAngleSwitcher
              angle={angle}
              onChange={(next) => {
                setAngle(next);
                setFoilAngleDeg(next === "prism" ? 45 : 135);
              }}
              locale={locale}
            />
          </div>
        </HlgPrismCard>

        {/* Row 1: Angle-Responsive Foil Reflection Card + Iridescent Spatial Spectrum Meter */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <HlgFoilTiltCard
              angleDeg={foilAngleDeg}
              onAngleChange={(deg) => setFoilAngleDeg(deg)}
              shimmer={shimmerOn}
              className="h-full"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-angle-text)] uppercase">
                  {isZh ? "01 · 倾角感应全息箔面卡片" : "01 · ANGLE-RESPONSIVE FOIL CARD"}
                </span>
                <HlgBadge tone="angle">θ = {foilAngleDeg}°</HlgBadge>
              </div>

              <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
                <HlgVinylDisc
                  spinning={discSpinning}
                  foilAngleDeg={foilAngleDeg}
                  catalogCode={serialCode || "PRSM-042"}
                  rpm="45 RPM"
                  className="h-32 w-32 shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "移动指针或切换光路倾角" : "Glide Pointer or Pick Foil Tilt"}
                  </div>
                  <p className="text-[12.5px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                    {isZh
                      ? "全息边框与底层高光随入射倾角实时偏转，模拟热压虹彩黑胶封套在展台灯光下的光泽流转。"
                      : "Prismatic rim and specular foil reflection pivot live with viewing angle, echoing embossed vinyl sleeves under gallery light."}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {[15, 45, 90, 135, 165].map((deg) => (
                      <button
                        key={deg}
                        type="button"
                        onClick={() => handleTogglePresetAngle(deg)}
                        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-2 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                          Math.abs(foilAngleDeg - deg) <= 10
                            ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)]"
                            : "border-[var(--hlg-border)] bg-[var(--hlg-bg-surface)] text-[var(--hlg-ink-sub)] hover:text-[var(--hlg-ink)]"
                        }`}
                      >
                        {deg}°
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hlg-border-faint)] pt-3">
                <span className="hlg-mono text-[11px] text-[var(--hlg-ink-muted)]">
                  {isZh ? "母盘压制 · 180G 虹彩箔" : "HALF-SPEED CUT · 180G FOIL"}
                </span>
                <HlgButton
                  variant="outline"
                  onClick={() => setDiscSpinning((prev) => !prev)}
                  className="px-2.5 py-1 text-[11px]"
                >
                  <HlgIcon icon={discSpinning ? Pause : Play} size="xs" />
                  <span>
                    {discSpinning
                      ? isZh
                        ? "暂停唱盘"
                        : "Pause Disc"
                      : isZh
                        ? "启动唱盘"
                        : "Spin Disc"}
                  </span>
                </HlgButton>
              </div>
            </HlgFoilTiltCard>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <HlgPrismCard active shimmer={shimmerOn} className="h-full space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                  {isZh ? "02 · 虹彩空间声场频谱仪" : "02 · IRIDESCENT SPECTRUM METER"}
                </span>
                <HlgTabs
                  value={eqPreset}
                  onChange={setEqPreset}
                  items={[
                    { id: "warm", label: isZh ? "模拟暖声" : "WARM" },
                    { id: "prism", label: isZh ? "棱镜空气" : "PRISM" },
                    { id: "hall", label: isZh ? "双耳厅堂" : "HALL" },
                  ]}
                />
              </div>

              <HlgSpectrumMeter
                bands={activeBands}
                spatialWidth={eqPreset === "hall" ? 94 : eqPreset === "prism" ? 82 : 68}
                playing={discSpinning}
                locale={locale}
                activeBandId={activeBandId}
                onBandSelect={setActiveBandId}
              />

              <HlgDispersionBar
                peakNm={computedPeakNm}
                filmThicknessNm={angle === "prism" ? 360 : 495}
                incidenceDeg={foilAngleDeg}
                locale={locale}
              />
            </HlgPrismCard>
          </div>
        </div>

        {/* Row 2: Swatch Ladder + Controls + Auth Seal & Icon Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HlgPrismCard shimmer={shimmerOn}>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "03 · 黑曜石与珠光箔彩色阶" : "03 · OBSIDIAN & PEARL FOIL SWATCHES"}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {swatches.map((sw) => (
                  <div key={sw.varName} className="hlg-deck flex items-center gap-2.5 p-2">
                    <span
                      className="h-7 w-7 shrink-0 rounded-[6px] border border-[var(--hlg-border-strong)]"
                      style={{ backgroundColor: `var(${sw.varName})` }}
                    />
                    <div className="min-w-0">
                      <div className="truncate text-[12px] font-semibold text-[var(--hlg-ink)]">
                        {sw.label}
                      </div>
                      <div className="hlg-mono truncate text-[10px] text-[var(--hlg-ink-muted)]">
                        {sw.varName}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </HlgPrismCard>

            <HlgPrismCard active shimmer={shimmerOn}>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "04 · 典藏控制台交互原语" : "04 · STUDIO INTERACTIVE CONTROLS"}
              </div>
              <div className="mt-3 space-y-4">
                <HlgTabs
                  value={tab}
                  onChange={setTab}
                  items={[
                    { id: "foil", label: isZh ? "箔面封套" : "FOIL SLEEVE" },
                    { id: "seal", label: isZh ? "防伪箔印" : "FOIL SEAL" },
                    { id: "audio", label: isZh ? "母带声场" : "SPATIAL MIX" },
                  ]}
                />

                <div className="flex flex-wrap items-center gap-2">
                  <HlgButton variant="primary" loading={loadingDemo} onClick={triggerVerify}>
                    {loadingDemo
                      ? isZh
                        ? "核验箔印中..."
                        : "VERIFYING..."
                      : isZh
                        ? "核验全息箔印"
                        : "VERIFY STAMP"}
                  </HlgButton>
                  <HlgButton
                    variant="outline"
                    onClick={() => {
                      setSealState("refracting");
                      setActionStatus(
                        isZh
                          ? "已切入压片复检状态，等待箔温校准。"
                          : "Switched seal into pressing inspection mode."
                      );
                    }}
                  >
                    {isZh ? "切换压制态" : "SET PRESSING"}
                  </HlgButton>
                  <HlgButton
                    variant="danger"
                    onClick={() => {
                      setSealState("quarantined");
                      setActionStatus(
                        isZh
                          ? "当前样本已移入封存档案柜。"
                          : "Current edition sample moved into vault archive."
                      );
                    }}
                  >
                    {isZh ? "封存样本" : "VAULT SAMPLE"}
                  </HlgButton>
                  <HlgButton variant="outline" disabled>
                    {isZh ? "已绝版" : "SOLD OUT"}
                  </HlgButton>
                </div>

                {actionStatus ? (
                  <div
                    role="status"
                    className="hlg-deck px-3 py-2 text-[12px] font-medium text-[var(--hlg-angle-text)]"
                  >
                    {actionStatus}
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-1.5">
                  <HlgBadge tone="prism">485 NM</HlgBadge>
                  <HlgBadge tone="iris">430 NM</HlgBadge>
                  <HlgBadge tone="opal">620 NM</HlgBadge>
                  <HlgBadge tone="mint">{isZh ? "已铸印" : "MINTED"}</HlgBadge>
                  <HlgBadge tone="warn">{isZh ? "压制中" : "PRESSING"}</HlgBadge>
                  <HlgBadge tone="danger">{isZh ? "已封存" : "VAULTED"}</HlgBadge>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <HlgInput
                    id="hlg-prim-serial"
                    label={isZh ? "典藏版号编码" : "EDITION CATALOG SERIAL"}
                    value={serialCode}
                    onChange={(e) => setSerialCode(e.target.value)}
                    helper={
                      isZh
                        ? "输入后实时同步至右侧全息箔印与唱盘轴心"
                        : "Syncs live to the foil seal and vinyl spindle label"
                    }
                  />
                  <HlgInput
                    id="hlg-prim-err"
                    label={isZh ? "版号校验示例" : "VALIDATION SAMPLE"}
                    value="OLD-009"
                    readOnly
                    error={
                      isZh
                        ? "格式无效：典藏版号须以 PRSM- 开头"
                        : "Invalid serial: catalog code must start with PRSM-"
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <HlgToggle
                    label={isZh ? "封套箔面流光" : "Foil Surface Sheen"}
                    description={
                      isZh
                        ? "控制卡片底层的柔和虹彩折射微光"
                        : "Toggle subtle prismatic foil sheen behind cards"
                    }
                    checked={shimmerOn}
                    onChange={setShimmerOn}
                  />
                  <HlgToggle
                    label={isZh ? "黑胶唱盘缓速旋转" : "Turntable Disc Spin"}
                    description={
                      isZh
                        ? "切换上方典藏唱盘与频谱实时流动"
                        : "Toggle vinyl platter rotation and live spectrum"
                    }
                    checked={discSpinning}
                    onChange={setDiscSpinning}
                  />
                </div>
              </div>
            </HlgPrismCard>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <HlgPrismCard active shimmer={shimmerOn}>
              <HlgAuthSeal
                serial={serialCode || "PRSM-042"}
                peakNm={computedPeakNm}
                refractiveIndex={angle === "prism" ? 1.54 : 1.62}
                state={sealState}
                orbit={discSpinning}
                locale={locale}
                editionSpec={tab === "audio" ? "24/192 KHZ" : "180G FOIL"}
              />
            </HlgPrismCard>

            <HlgPrismCard>
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                {isZh ? "05 · 1.5px 典藏与声学图标阵" : "05 · 1.5PX STUDIO & AUDIO ICONS"}
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {iconItems.map((item) => (
                  <div
                    key={item.name}
                    className="hlg-deck flex flex-col items-center justify-center gap-1 py-2.5"
                  >
                    <HlgIcon icon={item.icon} size="md" className="text-[var(--hlg-angle-text)]" />
                    <span className="hlg-mono text-[9.5px] font-semibold text-[var(--hlg-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
