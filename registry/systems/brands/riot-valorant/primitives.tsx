import {
  AlertCircle,
  CheckCircle2,
  Crosshair,
  Info,
  Lock,
  Radio,
  Shield,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room APEX-5 Protocol 45-degree angular tactical emblem SVG (zero Riot/VALORANT trademarks).
 */
export function ProtocolVMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <polygon points="0,0 32,0 32,24 24,32 0,32" fill="var(--vlr-primary)" />
      <polygon points="6,8 12,8 17,21 13,21" fill="var(--vlr-ink-on-primary)" />
      <polygon points="20,8 26,8 21,18 17,18" fill="var(--vlr-ink-on-primary)" />
    </svg>
  );
}

/**
 * Sharp angular tactical operative crest & backdrop visual (zero trademark IP).
 */
export function ValorantOperativeArt({
  operativeId,
  className = "h-full w-full",
}: {
  operativeId: string;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const accents: Record<string, { primary: string; secondary: string }> = {
    kestrel: { primary: "#ff4655", secondary: "#5ce1d6" },
    veil: { primary: "#a78bfa", secondary: "#5ce1d6" },
    bastion: { primary: "#f5c04f", secondary: "#38bdf8" },
    pulse: { primary: "#38bdf8", secondary: "#ff4655" },
    rift: { primary: "#4adea8", secondary: "#f5c04f" },
  };
  const pal = accents[operativeId] ?? accents.kestrel;

  return (
    <svg
      viewBox="0 0 360 190"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f1923" />
          <stop offset="60%" stopColor="#182534" />
          <stop offset="100%" stopColor="#0c141d" />
        </linearGradient>
      </defs>
      <rect width="360" height="190" fill={`url(#${uid}-bg)`} />
      {/* Tactical blueprint grid */}
      <g stroke="#2c3f54" strokeWidth="1" opacity="0.55">
        <line x1="0" y1="48" x2="360" y2="48" />
        <line x1="0" y1="96" x2="360" y2="96" />
        <line x1="0" y1="144" x2="360" y2="144" />
        <line x1="90" y1="0" x2="90" y2="190" />
        <line x1="180" y1="0" x2="180" y2="190" />
        <line x1="270" y1="0" x2="270" y2="190" />
      </g>
      {/* Kinetic diagonal slash */}
      <polygon points="196,0 320,0 242,190 144,190" fill={pal.primary} opacity="0.2" />
      <line x1="176" y1="190" x2="294" y2="0" stroke={pal.primary} strokeWidth="2.5" />
      <line
        x1="212"
        y1="190"
        x2="330"
        y2="0"
        stroke={pal.secondary}
        strokeWidth="1.2"
        opacity="0.7"
      />
      {/* Operative angular crest silhouette */}
      <polygon
        points="248,26 306,58 292,144 236,164 198,118 214,44"
        fill="#0f1923"
        stroke={pal.primary}
        strokeWidth="2"
      />
      <polygon points="234,64 274,64 264,122 244,122" fill={pal.primary} opacity="0.88" />
      <polygon points="220,92 292,76 286,96 226,110" fill={pal.secondary} opacity="0.75" />
      <rect x="18" y="18" width="44" height="4" fill={pal.primary} />
      <rect x="18" y="26" width="22" height="2" fill={pal.secondary} />
    </svg>
  );
}

/**
 * Clean-room sharp angular weapon blueprint silhouette for Night Market & Store cards.
 */
export function ValorantWeaponArt({
  kind,
  accent = "#ff4655",
  className = "h-14 w-full",
}: {
  kind: "rifle" | "smg" | "sidearm" | "blade" | "sniper" | "shotgun";
  accent?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 200 64" fill="none" className={`block ${className}`} aria-hidden="true">
      <line
        x1="8"
        y1="54"
        x2="192"
        y2="54"
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {kind === "rifle" && (
        <>
          <polygon
            points="22,26 154,26 176,30 176,34 148,34 134,42 98,42 92,50 80,50 84,38 56,38 42,48 22,48"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <polygon points="74,20 124,20 120,26 78,26" fill={accent} />
          <rect x="108" y="34" width="12" height="15" transform="skewX(-12)" fill={accent} />
        </>
      )}
      {kind === "smg" && (
        <>
          <polygon
            points="44,24 144,24 162,28 162,34 136,34 128,42 92,42 84,50 72,50 76,38 44,38"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect x="104" y="34" width="9" height="17" fill={accent} />
          <rect x="64" y="19" width="34" height="5" fill={accent} />
        </>
      )}
      {kind === "sidearm" && (
        <>
          <polygon
            points="62,22 142,22 146,32 104,32 94,50 74,50 82,34 62,34"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect x="76" y="25" width="54" height="4" fill={accent} />
        </>
      )}
      {kind === "blade" && (
        <>
          <polygon
            points="36,44 138,14 166,18 144,32 54,48"
            fill="currentColor"
            fillOpacity="0.9"
          />
          <polygon points="104,24 160,17 142,28" fill={accent} />
          <circle cx="44" cy="45" r="7" stroke={accent} strokeWidth="2.5" />
        </>
      )}
      {kind === "sniper" && (
        <>
          <polygon
            points="14,28 188,28 188,33 136,33 122,40 84,40 76,48 64,48 68,38 34,38 14,44"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect x="74" y="16" width="52" height="8" fill={accent} />
          <rect x="148" y="33" width="3" height="14" fill={accent} />
        </>
      )}
      {kind === "shotgun" && (
        <>
          <polygon
            points="28,26 164,26 168,36 124,36 112,44 68,44 54,50 28,50"
            fill="currentColor"
            fillOpacity="0.88"
          />
          <rect x="92" y="34" width="46" height="6" fill={accent} />
        </>
      )}
    </svg>
  );
}

export function ValorantSpinner({
  size = 14,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`vlr-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function ValorantSkeleton({ className = "" }: { className?: string }) {
  return <div className={`vlr-skeleton ${className}`} aria-hidden="true" />;
}

export type ValorantButtonVariant =
  | "crimson"
  | "tactical"
  | "teal"
  | "outline"
  | "ghost"
  | "danger";
export type ValorantButtonSize = "xs" | "sm" | "md" | "lg";

export interface ValorantButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ValorantButtonVariant;
  size?: ValorantButtonSize;
  loading?: boolean;
}

export function ValorantButton({
  variant = "crimson",
  size = "sm",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  style,
  children,
  ...rest
}: ValorantButtonProps) {
  const isDisabled = disabled || loading;
  const [hovered, setHovered] = React.useState(false);

  const sizeClass: Record<ValorantButtonSize, string> = {
    xs: "h-7 px-2.5 text-[11px] gap-1.5",
    sm: "h-8 px-3.5 text-xs gap-1.5",
    md: "h-10 px-5 text-[13px] gap-2",
    lg: "h-11 px-6 text-sm gap-2",
  };

  if (variant === "tactical") {
    return (
      <span
        style={{
          borderColor: hovered && !isDisabled ? "var(--vlr-primary)" : "var(--vlr-border-strong)",
        }}
        className="vlr-ctrl inline-flex border p-1"
      >
        <button
          type={type}
          disabled={isDisabled}
          aria-busy={loading || undefined}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          style={{
            fontFamily: "var(--vlr-font-display)",
            backgroundColor:
              hovered && !isDisabled ? "var(--vlr-primary-hover)" : "var(--vlr-primary)",
            color: "var(--vlr-ink-on-primary)",
            ...style,
          }}
          className={`vlr-ctrl vlr-focus vlr-chamfer-sm inline-flex items-center justify-center font-semibold tracking-[0.08em] whitespace-nowrap uppercase ${
            sizeClass[size]
          } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}
          {...rest}
        >
          {loading && <ValorantSpinner size={13} />}
          {children}
        </button>
      </span>
    );
  }

  const getVariantStyle = (): React.CSSProperties => {
    switch (variant) {
      case "crimson":
        return {
          backgroundColor:
            hovered && !isDisabled ? "var(--vlr-primary-hover)" : "var(--vlr-primary)",
          color: "var(--vlr-ink-on-primary)",
          borderColor: "transparent",
        };
      case "teal":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vlr-teal-hover)" : "var(--vlr-teal)",
          color: "var(--vlr-ink-on-teal)",
          borderColor: "transparent",
        };
      case "outline":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vlr-bg-hover)" : "var(--vlr-bg-card)",
          color: "var(--vlr-ink)",
          borderColor: hovered && !isDisabled ? "var(--vlr-primary)" : "var(--vlr-border-strong)",
        };
      case "ghost":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vlr-bg-hover)" : "transparent",
          color: "var(--vlr-ink)",
          borderColor: "transparent",
        };
      case "danger":
        return {
          backgroundColor: hovered && !isDisabled ? "var(--vlr-danger-hover)" : "var(--vlr-danger)",
          color: "var(--vlr-ink-on-danger)",
          borderColor: "transparent",
        };
    }
  };

  const chamferClass =
    variant === "crimson" || variant === "teal" || variant === "danger" ? "vlr-chamfer-sm" : "";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        fontFamily: "var(--vlr-font-display)",
        borderRadius: "var(--vlr-radius-none)",
        ...getVariantStyle(),
        ...style,
      }}
      className={`vlr-ctrl vlr-focus ${chamferClass} inline-flex items-center justify-center border font-semibold tracking-[0.06em] whitespace-nowrap uppercase ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"} ${className}`}
      {...rest}
    >
      {loading && <ValorantSpinner size={13} />}
      {children}
    </button>
  );
}

export type ValorantBadgeTone = "crimson" | "teal" | "amber" | "success" | "danger" | "neutral";

export function ValorantBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: ValorantBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: Record<ValorantBadgeTone, React.CSSProperties> = {
    crimson: {
      backgroundColor: "var(--vlr-primary-soft)",
      color: "var(--vlr-primary-ink)",
      borderColor: "var(--vlr-primary-border)",
    },
    teal: {
      backgroundColor: "var(--vlr-teal-soft)",
      color: "var(--vlr-teal-ink)",
      borderColor: "var(--vlr-teal-border)",
    },
    amber: {
      backgroundColor: "var(--vlr-amber-soft)",
      color: "var(--vlr-amber-ink)",
      borderColor: "var(--vlr-amber-border)",
    },
    success: {
      backgroundColor: "var(--vlr-success-soft)",
      color: "var(--vlr-success-ink)",
      borderColor: "var(--vlr-success-border)",
    },
    danger: {
      backgroundColor: "var(--vlr-danger-soft)",
      color: "var(--vlr-danger-ink)",
      borderColor: "var(--vlr-danger-border)",
    },
    neutral: {
      backgroundColor: "var(--vlr-bg-muted)",
      color: "var(--vlr-ink-secondary)",
      borderColor: "var(--vlr-border)",
    },
  };

  return (
    <span
      style={{
        fontFamily: "var(--vlr-font-mono)",
        borderRadius: "var(--vlr-radius-none)",
        ...toneStyle[tone],
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[10.5px] font-bold tracking-[0.06em] whitespace-nowrap uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function ValorantChamferCard({
  code,
  title,
  accent = "crimson",
  action,
  className = "",
  children,
}: {
  code?: string;
  title?: string;
  accent?: "crimson" | "teal" | "amber";
  action?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const accentColor =
    accent === "teal"
      ? "var(--vlr-teal)"
      : accent === "amber"
        ? "var(--vlr-amber)"
        : "var(--vlr-primary)";

  return (
    <section
      style={{
        backgroundColor: "var(--vlr-bg-card)",
        borderColor: "var(--vlr-border)",
        boxShadow: "var(--vlr-shadow-card)",
      }}
      className={`vlr-chamfer min-w-0 border ${className}`}
    >
      {(code || title || action) && (
        <div
          style={{ borderColor: "var(--vlr-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span style={{ backgroundColor: accentColor }} className="h-3.5 w-1 shrink-0" />
            {code && (
              <span
                style={{
                  color: "var(--vlr-ink-muted)",
                  fontFamily: "var(--vlr-font-mono)",
                }}
                className="text-[10.5px] font-bold tracking-[0.1em] uppercase"
              >
                {code}
              </span>
            )}
            {title && (
              <h3
                style={{
                  fontFamily: "var(--vlr-font-display)",
                  color: "var(--vlr-ink)",
                }}
                className="truncate text-base font-bold tracking-[0.04em] uppercase"
              >
                {title}
              </h3>
            )}
          </div>
          {action && <div className="flex shrink-0 items-center gap-2">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export interface OperativeProfile {
  id: string;
  code: string;
  codename: string;
  role: { zh: string; en: string };
  origin: string;
  ultPips: number;
  summary: { zh: string; en: string };
  abilities: Array<{ key: string; name: { zh: string; en: string }; cost: string }>;
}

export const APEX_OPERATIVES: OperativeProfile[] = [
  {
    id: "kestrel",
    code: "OP-01",
    codename: "KESTREL",
    role: { zh: "决斗突破", en: "DUELIST" },
    origin: "SEOUL // KR",
    ultPips: 7,
    summary: {
      zh: "高速矢量冲刺与高空瞬切干员，专精首杀开点与狭角爆破突破。",
      en: "High-velocity entry specialist built for vertical sightline breaks and rapid first-blood trades.",
    },
    abilities: [
      { key: "C", name: { zh: "气刃微步", en: "Vector Sidestep" }, cost: "200" },
      { key: "Q", name: { zh: "折跃升空", en: "Updraft Surge" }, cost: "150" },
      { key: "E", name: { zh: "零帧疾驰", en: "Zero-Frame Dash" }, cost: "FREE" },
      { key: "X", name: { zh: "红隼齐射", en: "Kestrel Barrage" }, cost: "7 PTS" },
    ],
  },
  {
    id: "veil",
    code: "OP-02",
    codename: "VEIL",
    role: { zh: "控场烟幕", en: "CONTROLLER" },
    origin: "OSLO // NO",
    ultPips: 7,
    summary: {
      zh: "相位暗影控图干员，可远程精准落烟封锁中路与包点交叉火力。",
      en: "Phase-shadow tactician deploying pinpoint orbital domes to fracture defensive crossfires.",
    },
    abilities: [
      { key: "C", name: { zh: "暗影步", en: "Shroud Step" }, cost: "100" },
      { key: "Q", name: { zh: "盲区震荡", en: "Eclipse Pulse" }, cost: "250" },
      { key: "E", name: { zh: "空投相位烟", en: "Phase Dome" }, cost: "FREE" },
      { key: "X", name: { zh: "全域折跃", en: "From Beyond" }, cost: "7 PTS" },
    ],
  },
  {
    id: "bastion",
    code: "OP-03",
    codename: "BASTION",
    role: { zh: "铁壁哨卫", en: "SENTINEL" },
    origin: "MUNICH // DE",
    ultPips: 8,
    summary: {
      zh: "激光绊线与声呐哨塔防守专家，单人锁死侧翼绕后与回防路线。",
      en: "Autonomous perimeter specialist securing flank lanes with laser tripwires and acoustic turrets.",
    },
    abilities: [
      { key: "C", name: { zh: "纳米蜂群", en: "Nano Swarm" }, cost: "200" },
      { key: "Q", name: { zh: "警报地雷", en: "Alarm Tether" }, cost: "200" },
      { key: "E", name: { zh: "双管哨塔", en: "Pulse Turret" }, cost: "FREE" },
      { key: "X", name: { zh: "全域封锁矩阵", en: "Sector Lockdown" }, cost: "8 PTS" },
    ],
  },
  {
    id: "pulse",
    code: "OP-04",
    codename: "PULSE",
    role: { zh: "情报先锋", en: "INITIATOR" },
    origin: "TORONTO // CA",
    ultPips: 8,
    summary: {
      zh: "声波侦察箭与电磁震荡干员，开局瞬间点亮掩体后方敌军坐标。",
      en: "Acoustic recon specialist pinging concealed anchors behind cover before site execution.",
    },
    abilities: [
      { key: "C", name: { zh: "侦察无人机", en: "Owl Recon" }, cost: "400" },
      { key: "Q", name: { zh: "电击弹头", en: "Arc Dart" }, cost: "150" },
      { key: "E", name: { zh: "声呐定位箭", en: "Sonar Bolt" }, cost: "FREE" },
      { key: "X", name: { zh: "轨道穿透射线", en: "Rail Piercer" }, cost: "8 PTS" },
    ],
  },
  {
    id: "rift",
    code: "OP-05",
    codename: "RIFT",
    role: { zh: "战术突破", en: "INITIATOR" },
    origin: "TOKYO // JP",
    ultPips: 6,
    summary: {
      zh: "空间折射闪光与镜像诱饵专家，撕裂高密度防守阵型并制造混乱。",
      en: "Dimensional flash and decoy specialist fracturing stacked site holds with curved blind arcs.",
    },
    abilities: [
      { key: "C", name: { zh: "光学诱饵", en: "Holo Decoy" }, cost: "200" },
      { key: "Q", name: { zh: "折射致盲", en: "Refract Flash" }, cost: "250" },
      { key: "E", name: { zh: "锚点信标", en: "Anchor Gate" }, cost: "FREE" },
      { key: "X", name: { zh: "相位奇点", en: "Dimensional Rift" }, cost: "6 PTS" },
    ],
  },
];

export function ValorantAgentCard({
  operative,
  selected,
  locked,
  onSelect,
  locale = "zh",
}: {
  operative: OperativeProfile;
  selected: boolean;
  locked: boolean;
  onSelect: () => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      style={{
        backgroundColor: selected ? "var(--vlr-bg-muted)" : "var(--vlr-bg-card)",
        borderColor: selected ? "var(--vlr-primary)" : "var(--vlr-border)",
      }}
      className="vlr-ctrl vlr-focus vlr-chamfer-sm min-w-0 cursor-pointer border p-3 text-left"
    >
      <div className="flex items-center justify-between gap-1.5">
        <span
          style={{
            fontFamily: "var(--vlr-font-mono)",
            color: selected ? "var(--vlr-primary-ink)" : "var(--vlr-ink-muted)",
          }}
          className="text-[10px] font-bold"
        >
          {operative.code}
        </span>
        {locked ? (
          <ValorantBadge tone="crimson">
            <Lock size={10} />
            <span>{isZh ? "已锁定" : "LOCK"}</span>
          </ValorantBadge>
        ) : (
          <span
            style={{
              fontFamily: "var(--vlr-font-mono)",
              color: "var(--vlr-ink-muted)",
            }}
            className="text-[10px] font-semibold"
          >
            {operative.ultPips}P
          </span>
        )}
      </div>
      <div
        style={{
          fontFamily: "var(--vlr-font-display)",
          color: "var(--vlr-ink)",
        }}
        className="mt-2 truncate text-xl leading-[1.1] font-bold tracking-[0.04em] uppercase"
      >
        {operative.codename}
      </div>
      <div
        style={{
          fontFamily: "var(--vlr-font-mono)",
          color: selected ? "var(--vlr-teal-ink)" : "var(--vlr-ink-muted)",
        }}
        className="mt-1 truncate text-[10.5px] font-semibold uppercase"
      >
        {isZh ? operative.role.zh : operative.role.en}
      </div>
      {/* Ultimate pips */}
      <div className="mt-2.5 flex items-center gap-1" aria-hidden="true">
        {Array.from({ length: operative.ultPips }).map((_, i) => (
          <span
            key={i}
            style={{
              backgroundColor:
                selected && i < 5 ? "var(--vlr-primary)" : "var(--vlr-border-strong)",
            }}
            className="h-1 flex-1"
          />
        ))}
      </div>
    </button>
  );
}

export interface ValorantInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function ValorantInput({
  label,
  hint,
  error,
  id,
  className = "",
  ...rest
}: ValorantInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{
            color: "var(--vlr-ink)",
            fontFamily: "var(--vlr-font-mono)",
          }}
          className="block text-[11px] font-bold tracking-[0.06em] uppercase"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          backgroundColor: "var(--vlr-bg-card)",
          color: "var(--vlr-ink)",
          borderColor: error ? "var(--vlr-danger)" : "var(--vlr-input)",
          borderRadius: "var(--vlr-radius-xs)",
          fontFamily: "var(--vlr-font-sans)",
        }}
        className={`vlr-ctrl vlr-focus w-full border px-3 py-2 text-[13px] ${
          error ? "vlr-input-error" : ""
        } ${className}`}
        {...rest}
      />
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--vlr-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-semibold"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--vlr-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ValorantSwitch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--vlr-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <div style={{ color: "var(--vlr-ink-muted)" }} className="mt-0.5 text-xs">
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--vlr-primary)" : "var(--vlr-bg-muted)",
          borderColor: checked ? "var(--vlr-primary)" : "var(--vlr-border-strong)",
        }}
        className="vlr-ctrl vlr-focus relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--vlr-ink-on-primary)" : "var(--vlr-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="vlr-ctrl block h-4 w-4"
        />
      </button>
    </div>
  );
}

export function ValorantTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (v: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--vlr-bg-muted)",
        borderColor: "var(--vlr-border)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--vlr-bg-card)" : "transparent",
              color: active ? "var(--vlr-ink)" : "var(--vlr-ink-muted)",
              borderBottomColor: active ? "var(--vlr-primary)" : "transparent",
              fontFamily: "var(--vlr-font-display)",
            }}
            className="vlr-ctrl vlr-focus cursor-pointer border-b-2 px-3 py-1 text-xs font-semibold tracking-[0.06em] whitespace-nowrap uppercase"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function ValorantAlert({
  tone = "crimson",
  title,
  children,
}: {
  tone?: "crimson" | "teal" | "amber" | "success" | "danger";
  title?: string;
  children: React.ReactNode;
}) {
  const palette = {
    crimson: {
      bg: "var(--vlr-primary-soft)",
      border: "var(--vlr-primary-border)",
      ink: "var(--vlr-primary-ink)",
      icon: <Zap size={15} className="mt-0.5 shrink-0" />,
    },
    teal: {
      bg: "var(--vlr-teal-soft)",
      border: "var(--vlr-teal-border)",
      ink: "var(--vlr-teal-ink)",
      icon: <Info size={15} className="mt-0.5 shrink-0" />,
    },
    amber: {
      bg: "var(--vlr-amber-soft)",
      border: "var(--vlr-amber-border)",
      ink: "var(--vlr-amber-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
    success: {
      bg: "var(--vlr-success-soft)",
      border: "var(--vlr-success-border)",
      ink: "var(--vlr-success-ink)",
      icon: <CheckCircle2 size={15} className="mt-0.5 shrink-0" />,
    },
    danger: {
      bg: "var(--vlr-danger-soft)",
      border: "var(--vlr-danger-border)",
      ink: "var(--vlr-danger-ink)",
      icon: <AlertCircle size={15} className="mt-0.5 shrink-0" />,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
      }}
      className="flex items-start gap-2.5 border border-l-4 px-3.5 py-2.5 text-xs leading-relaxed"
    >
      {palette.icon}
      <div className="min-w-0 space-y-0.5">
        {title && (
          <div
            style={{ fontFamily: "var(--vlr-font-display)" }}
            className="font-bold tracking-wider uppercase"
          >
            {title}
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
}

export default function ValorantPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState("kestrel");
  const [lockedId, setLockedId] = React.useState<string | null>("kestrel");
  const [tagId, setTagId] = React.useState("VANGUARD#8842");
  const [packetTelemetry, setPacketTelemetry] = React.useState(true);
  const [showSkeleton, setShowSkeleton] = React.useState(false);

  const tagError = !/^[^#\s]{2,}#[A-Z0-9]{3,5}$/i.test(tagId.trim())
    ? isZh
      ? "竞技 ID 须符合 NAME#0000 格式（例如 VANGUARD#8842）。"
      : "Tag ID must match NAME#0000 format (e.g., VANGUARD#8842)."
    : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--vlr-bg)",
        color: "var(--vlr-ink)",
        fontFamily: "var(--vlr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Header */}
        <div
          style={{
            backgroundColor: "var(--vlr-bg-card)",
            borderColor: "var(--vlr-border)",
          }}
          className="vlr-chamfer flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ProtocolVMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--vlr-font-mono)", color: "var(--vlr-primary-ink)" }}
                className="text-[10.5px] font-bold tracking-[0.12em] uppercase"
              >
                APEX-5 PROTOCOL // TN-BRAND-098
              </div>
              <h1
                style={{ fontFamily: "var(--vlr-font-display)" }}
                className="truncate text-xl font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "VALORANT 45° 切角战术原语实验室" : "Kinetic Tactical HUD Primitives Lab"}
              </h1>
            </div>
          </div>
          <ValorantBadge tone="teal">
            <Radio size={11} className="vlr-scan-pulse" />
            <span>128-TICK READY</span>
          </ValorantBadge>
        </div>

        {/* Operative Roster Selection Strip */}
        <ValorantChamferCard
          code="ROSTER-01"
          title={isZh ? "45° 切角特工选人锁定卡" : "45° Chamfered Agent-Select Roster"}
          action={
            <ValorantButton
              variant="tactical"
              size="xs"
              onClick={() => setLockedId(lockedId === selectedId ? null : selectedId)}
            >
              <Lock size={12} />
              <span>
                {lockedId === selectedId
                  ? isZh
                    ? "解除锁定"
                    : "UNLOCK"
                  : isZh
                    ? "确认锁定"
                    : "LOCK IN"}
              </span>
            </ValorantButton>
          }
        >
          <div className="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-3 lg:grid-cols-5">
            {APEX_OPERATIVES.map((op) => (
              <ValorantAgentCard
                key={op.id}
                operative={op}
                selected={selectedId === op.id}
                locked={lockedId === op.id}
                onSelect={() => setSelectedId(op.id)}
                locale={locale}
              />
            ))}
          </div>
        </ValorantChamferCard>

        {/* Actions & Inputs */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ValorantChamferCard
            code="ACT-02"
            title={isZh ? "切角按钮与攻防徽章体系" : "Chamfered Actions & Role Badges"}
          >
            <div className="space-y-4 p-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <ValorantButton variant="tactical" size="sm">
                  <Crosshair size={14} />
                  <span>{isZh ? "锁定进场" : "LOCK IN"}</span>
                </ValorantButton>
                <ValorantButton variant="crimson" size="sm">
                  <span>{isZh ? "光耀猩红" : "CRIMSON"}</span>
                </ValorantButton>
                <ValorantButton variant="teal" size="sm">
                  <Shield size={14} />
                  <span>{isZh ? "防守就绪" : "DEFEND"}</span>
                </ValorantButton>
                <ValorantButton variant="outline" size="sm">
                  <span>{isZh ? "战术描边" : "OUTLINE"}</span>
                </ValorantButton>
                <ValorantButton variant="ghost" size="sm">
                  <span>{isZh ? "幽灵键" : "GHOST"}</span>
                </ValorantButton>
                <ValorantButton variant="danger" size="sm">
                  <span>{isZh ? "发起投降" : "FORFEIT"}</span>
                </ValorantButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ValorantBadge tone="crimson">ATTACK // 07</ValorantBadge>
                <ValorantBadge tone="teal">DEFEND // 06</ValorantBadge>
                <ValorantBadge tone="amber">ULT READY</ValorantBadge>
                <ValorantBadge tone="success">14 MS PING</ValorantBadge>
                <ValorantBadge tone="danger">SPIKE PLANTED</ValorantBadge>
                <ValorantBadge tone="neutral">4,700 CR</ValorantBadge>
              </div>
            </div>
          </ValorantChamferCard>

          <ValorantChamferCard
            code="HUD-03"
            accent="teal"
            title={isZh ? "竞技 ID 校验与 HUD 遥测控制" : "Competitor Tag & Telemetry Controls"}
            action={
              <ValorantButton
                variant="outline"
                size="xs"
                onClick={() => setShowSkeleton((s) => !s)}
              >
                <SlidersHorizontal size={12} />
                <span>{showSkeleton ? (isZh ? "实时" : "LIVE") : isZh ? "加载态" : "LOADING"}</span>
              </ValorantButton>
            }
          >
            <div className="space-y-4 p-4">
              {showSkeleton ? (
                <div className="space-y-2.5">
                  <ValorantSkeleton className="h-4 w-32" />
                  <ValorantSkeleton className="h-9 w-full" />
                  <ValorantSkeleton className="h-12 w-full" />
                </div>
              ) : (
                <>
                  <ValorantInput
                    label={isZh ? "竞技通行证 ID" : "COMPETITOR TAG ID"}
                    value={tagId}
                    onChange={(e) => setTagId(e.target.value)}
                    error={tagError}
                    hint={
                      isZh
                        ? "跨区战绩与准星预设云端同步标识"
                        : "Cross-region career & crosshair sync tag"
                    }
                  />
                  <ValorantSwitch
                    checked={packetTelemetry}
                    onChange={setPacketTelemetry}
                    label={
                      isZh ? "开启 128-Tick 丢包与帧延迟图" : "Show 128-Tick Network & Frame Graph"
                    }
                    description={
                      isZh
                        ? "在 HUD 右上角以等宽数字实时显示延迟与抖动"
                        : "Renders tabular RTT and jitter telemetry in the top-right HUD corner"
                    }
                  />
                  <ValorantAlert
                    tone={packetTelemetry ? "teal" : "amber"}
                    title={isZh ? "服务器链路状态" : "SERVER ROUTING STATUS"}
                  >
                    {packetTelemetry
                      ? isZh
                        ? "TOKYO-01 节点已锁定：14 ms 往返延迟，0.0% 丢包率。"
                        : "TOKYO-01 locked at 14 ms RTT with 0.0% packet loss."
                      : isZh
                        ? "遥测叠层已隐藏，仅保留回合倒计时与经济显示。"
                        : "Network telemetry overlay hidden; keeping round clock and credits only."}
                  </ValorantAlert>
                </>
              )}
            </div>
          </ValorantChamferCard>
        </div>
      </div>
    </div>
  );
}
