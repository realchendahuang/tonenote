import {
  AlertCircle,
  Aperture,
  Check,
  Compass,
  Eye,
  Focus,
  Headphones,
  Layers,
  Maximize2,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  Volume2,
  Wind,
} from "lucide-react";
import * as React from "react";

export type VsnLocale = "zh" | "en";
export type VsnIconSize = "xs" | "sm" | "md" | "lg";
export type VsnBadgeTone = "neutral" | "accent" | "jade" | "amber" | "crimson";

export interface VsnOrnamentItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  badge?: string;
}

const ICON_SIZE_MAP: Record<VsnIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.7 },
  sm: { size: 16, strokeWidth: 1.6 },
  md: { size: 18, strokeWidth: 1.6 },
  lg: { size: 22, strokeWidth: 1.5 },
};

/**
 * Clean-room concentric optical aperture mark for Lumina Spatial Studio.
 */
export function VsnPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="11"
        fill="var(--vsn-glass-elevated)"
        stroke="var(--vsn-rim-top)"
        strokeWidth="1.25"
      />
      <circle
        cx="18"
        cy="18"
        r="9.5"
        stroke="var(--vsn-ink)"
        strokeWidth="1.4"
        strokeOpacity="0.88"
      />
      <circle
        cx="18"
        cy="18"
        r="5.2"
        fill="var(--vsn-accent-soft)"
        stroke="var(--vsn-accent)"
        strokeWidth="1.35"
      />
      <circle cx="18" cy="18" r="2" fill="var(--vsn-ink)" />
      <path
        d="M11 8.5C13.2 7.2 15.6 6.6 18 6.6"
        stroke="var(--vsn-rim-top)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function VsnIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: VsnIconSize;
  className?: string;
}) {
  const cfg = ICON_SIZE_MAP[size];
  return (
    <Icon
      size={cfg.size}
      strokeWidth={cfg.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function VsnLoader({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`vsn-aperture-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path
        d="M10 2.5A7.5 7.5 0 0 1 17.5 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Z1 primary spatial frosted glass window with 1px top-left specular rim and optional detached grabber bar.
 */
export function VsnGlassWindow({
  children,
  className = "",
  showGrabber = false,
  grabberLabel,
}: {
  children: React.ReactNode;
  className?: string;
  showGrabber?: boolean;
  grabberLabel?: string;
}) {
  return (
    <div className="min-w-0">
      <div className={`vsn-glass-window vsn-plane-settle ${className}`}>{children}</div>
      {showGrabber ? (
        <div
          className="mt-3 flex items-center justify-center gap-2.5"
          aria-label={grabberLabel ?? "Spatial window grabber"}
        >
          <span
            className="h-2.5 w-2.5 rounded-full border border-[var(--vsn-rim-edge)] bg-[var(--vsn-glass-pill)]"
            aria-hidden="true"
          />
          <span className="h-1.5 w-24 rounded-full bg-[var(--vsn-grabber-bg)]" aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
}

/**
 * Z2 elevated nested glass platter responding to hover & focus with serene gaze-focus specular glow.
 */
export function VsnGazeCard({
  children,
  active = false,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  className?: string;
  onClick?: () => void;
}) {
  const baseClasses = `vsn-glass-platter vsn-gaze-focus min-w-0 text-left ${
    active ? "ring-1 ring-[var(--vsn-accent)] border-[var(--vsn-rim-strong)]" : ""
  } ${className}`;

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`${baseClasses} w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)]`}
      >
        {children}
      </button>
    );
  }

  return <div className={baseClasses}>{children}</div>;
}

/**
 * Z3 detached floating bottom pill ornament bar.
 */
export function VsnOrnamentBar({
  items,
  activeId,
  onSelect,
  ariaLabel = "Spatial ornament navigation",
  className = "",
}: {
  items: VsnOrnamentItem[];
  activeId: string;
  onSelect: (id: string) => void;
  ariaLabel?: string;
  className?: string;
}) {
  return (
    <div className={`flex justify-center ${className}`}>
      <nav
        aria-label={ariaLabel}
        className="vsn-ornament-bar inline-flex max-w-full flex-wrap items-center justify-center gap-1 p-1.5"
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              aria-pressed={isActive}
              className={`inline-flex items-center gap-2 rounded-[var(--vsn-radius-pill)] px-3.5 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)] ${
                isActive
                  ? "vsn-transition bg-[var(--vsn-neutral-fill)] text-[var(--vsn-on-neutral)] shadow-sm hover:opacity-92"
                  : "vsn-gaze-focus text-[var(--vsn-ink-sub)] hover:bg-[var(--vsn-glass-elevated)] hover:text-[var(--vsn-ink)]"
              }`}
            >
              <VsnIcon icon={item.icon} size="sm" />
              <span>{item.label}</span>
              {item.badge ? (
                <span
                  className={`vsn-mono rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-[var(--vsn-on-neutral)]/15 text-[var(--vsn-on-neutral)]"
                      : "bg-[var(--vsn-glass-recessed)] text-[var(--vsn-ink-muted)]"
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

export interface VsnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "neutral" | "accent" | "glass" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function VsnButton({
  children,
  variant = "neutral",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: VsnButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3.5 text-xs gap-1.5" : "h-10 px-4.5 text-sm gap-2";
  const variantCls =
    variant === "neutral"
      ? "bg-[var(--vsn-neutral-fill)] text-[var(--vsn-on-neutral)] border border-transparent hover:opacity-92"
      : variant === "accent"
        ? "bg-[var(--vsn-accent-fill)] text-[var(--vsn-on-accent)] border border-transparent hover:opacity-92"
        : variant === "glass"
          ? "vsn-glass-platter vsn-gaze-focus text-[var(--vsn-ink)]"
          : "bg-transparent text-[var(--vsn-ink-sub)] border border-[var(--vsn-rim-edge)] hover:border-[var(--vsn-rim-strong)] hover:text-[var(--vsn-ink)]";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`vsn-transition inline-flex items-center justify-center rounded-[var(--vsn-radius-pill)] font-semibold active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${sizeCls} ${variantCls} ${className}`}
      {...rest}
    >
      {loading ? <VsnLoader className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

export function VsnBadge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  tone?: VsnBadgeTone;
  className?: string;
}) {
  const toneStyles: Record<VsnBadgeTone, string> = {
    neutral:
      "border-[var(--vsn-rim-edge)] bg-[var(--vsn-glass-recessed)] text-[var(--vsn-ink-sub)]",
    accent:
      "border-[var(--vsn-accent)]/40 bg-[var(--vsn-accent-soft)] text-[var(--vsn-accent-text)]",
    jade: "border-[var(--vsn-jade)]/40 bg-[var(--vsn-jade-soft)] text-[var(--vsn-jade-text)]",
    amber: "border-[var(--vsn-amber)]/40 bg-[var(--vsn-amber-soft)] text-[var(--vsn-amber-text)]",
    crimson:
      "border-[var(--vsn-crimson)]/40 bg-[var(--vsn-crimson-soft)] text-[var(--vsn-crimson-text)]",
  };
  return (
    <span
      className={`vsn-mono inline-flex items-center gap-1.5 rounded-[var(--vsn-radius-pill)] border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.04em] ${toneStyles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface VsnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
  error?: string;
}

export function VsnInput({ label, helper, error, id, className = "", ...props }: VsnInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={inputId} className="block text-xs font-medium text-[var(--vsn-ink-sub)]">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        className={`vsn-glass-recessed vsn-transition h-10 w-full px-3.5 text-sm text-[var(--vsn-ink)] placeholder:text-[var(--vsn-ink-muted)] hover:border-[var(--vsn-rim-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)] ${
          error ? "border-[var(--vsn-crimson)]" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--vsn-crimson-text)]"
        >
          <VsnIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--vsn-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function VsnToggle({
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
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--vsn-ink)]">{label}</div>
        {description ? (
          <div className="text-xs text-[var(--vsn-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`vsn-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)] ${
          checked
            ? "border-[var(--vsn-accent)] bg-[var(--vsn-accent-soft)]"
            : "border-[var(--vsn-rim-strong)] bg-[var(--vsn-glass-recessed)]"
        }`}
      >
        <span
          className={`vsn-transition h-4.5 w-4.5 rounded-full ${
            checked
              ? "translate-x-5 bg-[var(--vsn-accent-fill)]"
              : "translate-x-0 bg-[var(--vsn-ink-muted)]"
          }`}
        />
      </button>
    </div>
  );
}

export function VsnTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Spatial tab switcher",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="vsn-glass-recessed inline-flex max-w-full flex-wrap items-center gap-1 rounded-[var(--vsn-radius-pill)] p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={`vsn-transition rounded-[var(--vsn-radius-pill)] px-3.5 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vsn-accent)] ${
              active
                ? "bg-[var(--vsn-neutral-fill)] text-[var(--vsn-on-neutral)]"
                : "text-[var(--vsn-ink-sub)] hover:text-[var(--vsn-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

interface SwatchSpec {
  token: string;
  label: { zh: string; en: string };
  darkVal: string;
  lightVal: string;
}

const OPTICAL_SWATCHES: SwatchSpec[] = [
  {
    token: "--vsn-bg",
    label: { zh: "空间视场底", en: "Spatial Canvas" },
    darkVal: "#0E1217",
    lightVal: "#E6ECF2",
  },
  {
    token: "--vsn-bg-card",
    label: { zh: "磨砂基准面", en: "Calibrated Frost" },
    darkVal: "#1A2029",
    lightVal: "#F3F6FA",
  },
  {
    token: "--vsn-bg-surface",
    label: { zh: "抬升托盘层", en: "Elevated Platter" },
    darkVal: "#222934",
    lightVal: "#EDF1F7",
  },
  {
    token: "--vsn-neutral-fill",
    label: { zh: "纯明度激活", en: "Luminance Active" },
    darkVal: "#F0F4F8",
    lightVal: "#1C2633",
  },
  {
    token: "--vsn-accent-fill",
    label: { zh: "光学冰蓝", en: "Optical Sapphire" },
    darkVal: "#8CC4FF",
    lightVal: "#144B87",
  },
  {
    token: "--vsn-jade-fill",
    label: { zh: "校准翡翠", en: "Calibration Jade" },
    darkVal: "#5EE2B4",
    lightVal: "#0D5E48",
  },
];

export default function SpatialVisionGlassPrimitives({ locale = "zh" }: { locale?: VsnLocale }) {
  const isZh = locale === "zh";
  const [labTab, setLabTab] = React.useState<"controls" | "inputs" | "optics">("controls");
  const [ornamentId, setOrnamentId] = React.useState("home");
  const [blurLevel, setBlurLevel] = React.useState<16 | 24 | 32>(24);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [gazeGlowOn, setGazeGlowOn] = React.useState(true);
  const [passkey, setPasskey] = React.useState("LMN-9402-OPTIC");
  const [passkeyErr, setPasskeyErr] = React.useState<string | undefined>(undefined);

  const handleValidatePasskey = (val: string) => {
    setPasskey(val);
    if (!val.trim().startsWith("LMN-")) {
      setPasskeyErr(
        isZh
          ? "光学凭证须以 LMN- 开头（例如 LMN-9402-OPTIC）"
          : "Optic passkey must start with LMN- (e.g. LMN-9402-OPTIC)"
      );
    } else {
      setPasskeyErr(undefined);
    }
  };

  const ornamentItems: VsnOrnamentItem[] = [
    { id: "home", label: isZh ? "主页" : "Home", icon: Compass },
    { id: "depth", label: isZh ? "景深" : "Depth", icon: Layers, badge: "Z3" },
    { id: "gaze", label: isZh ? "凝视" : "Gaze", icon: Eye },
    { id: "audio", label: isZh ? "声景" : "Audio", icon: Headphones },
  ];

  const iconSuite = [
    Aperture,
    Eye,
    Focus,
    Layers,
    Compass,
    Headphones,
    Volume2,
    Sliders,
    Sparkles,
    Sun,
    Wind,
    ShieldCheck,
  ];

  return (
    <div className="vsn-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1180px] space-y-7">
        {/* Header Glass Window */}
        <VsnGlassWindow
          showGrabber
          grabberLabel={isZh ? "空间视窗悬浮抓手" : "Spatial window grabber"}
          className="p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <VsnPrismMark className="h-11 w-11 shrink-0" />
              <div className="min-w-0">
                <div className="vsn-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--vsn-ink-muted)]">
                  TN-BRAND-157 · LUMINA SPATIAL STUDIO
                </div>
                <h1 className="vsn-display text-2xl font-semibold text-[var(--vsn-ink)] sm:text-3xl">
                  {isZh ? "穹境空间磨砂玻璃 · 原语工坊" : "Spatial Vision Glass · Primitives Lab"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <VsnBadge tone="jade">{isZh ? "光学锁定 90Hz" : "OPTIC LOCK 90HZ"}</VsnBadge>
              <VsnBadge tone="accent">{`BLUR ${blurLevel}PX`}</VsnBadge>
            </div>
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--vsn-ink-sub)]">
            {isZh
              ? "采用三阶中性光学磨砂玻璃（backdrop-filter: blur(24px)）、1px 左上角镜面折射棱边、底部独立悬浮胶囊装饰条与凝视微光聚焦，区别于高饱和极光玻璃与桌面玻璃斜角。"
              : "Neutral multi-plane frosted glass (backdrop-filter: blur(24px)), crisp 1px top-left specular light rims, detached floating bottom pill ornament bars, and serene gaze-focus luminance — distinct from rainbow aurora or desktop Aero glass."}
          </p>

          {/* Z0-Z3 Depth & Live Blur Stack Visualizer */}
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div
              style={{ backdropFilter: `blur(${blurLevel}px) saturate(135%)` }}
              className="vsn-glass-platter p-4"
            >
              <div className="flex items-center justify-between">
                <span className="vsn-mono text-[11px] font-semibold text-[var(--vsn-accent-text)]">
                  Z1 · WINDOW
                </span>
                <VsnIcon icon={Maximize2} size="xs" className="text-[var(--vsn-ink-muted)]" />
              </div>
              <div className="mt-2 text-sm font-semibold text-[var(--vsn-ink)]">
                {isZh ? "28px 同心主玻璃窗" : "28px Concentric Window"}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--vsn-ink-muted)]">
                {isZh
                  ? "1px 左上角镜面棱边配双层环境漫反射阴影。"
                  : "1px top-left specular rim paired with soft ambient depth."}
              </p>
            </div>

            <VsnGazeCard active={gazeGlowOn} className="p-4">
              <div className="flex items-center justify-between">
                <span className="vsn-mono text-[11px] font-semibold text-[var(--vsn-jade-text)]">
                  Z2 · GAZE PLATTER
                </span>
                <VsnIcon icon={Eye} size="xs" className="text-[var(--vsn-jade-text)]" />
              </div>
              <div className="mt-2 text-sm font-semibold text-[var(--vsn-ink)]">
                {isZh ? "凝视微光悬停托盘" : "Gaze-Focus Specular Platter"}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--vsn-ink-muted)]">
                {isZh
                  ? "悬停或键盘聚焦唤醒柔和顶部中性径向光泽。"
                  : "Hover or keyboard focus illuminates calm top-down specular glow."}
              </p>
            </VsnGazeCard>

            <div className="vsn-glass-recessed flex flex-col justify-between p-4">
              <div className="flex items-center justify-between">
                <span className="vsn-mono text-[11px] font-semibold text-[var(--vsn-ink-sub)]">
                  Z3 · BLUR CALIBRATION
                </span>
                <span className="vsn-mono text-xs font-semibold text-[var(--vsn-ink)]">
                  {blurLevel}px
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {([16, 24, 32] as const).map((lvl) => (
                  <VsnButton
                    key={lvl}
                    size="sm"
                    variant={blurLevel === lvl ? "neutral" : "glass"}
                    onClick={() => setBlurLevel(lvl)}
                  >
                    {lvl}px
                  </VsnButton>
                ))}
              </div>
            </div>
          </div>
        </VsnGlassWindow>

        {/* Detached Floating Bottom Pill Ornament Demo */}
        <div className="space-y-2">
          <VsnOrnamentBar
            items={ornamentItems}
            activeId={ornamentId}
            onSelect={setOrnamentId}
            ariaLabel={isZh ? "穹境悬浮底部胶囊栏" : "Lumina floating bottom ornament bar"}
          />
          <div className="vsn-mono text-center text-[11px] text-[var(--vsn-ink-muted)]">
            {isZh
              ? `当前悬浮胶囊聚焦节点：${ornamentId.toUpperCase()} · 独立于主视窗底部悬浮`
              : `Active detached ornament capsule: ${ornamentId.toUpperCase()} · floating beneath primary window`}
          </div>
        </div>

        {/* Optical Swatch Ledger */}
        <VsnGlassWindow className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="vsn-display text-lg font-semibold text-[var(--vsn-ink)]">
              {isZh ? "双极光学材质色板（AA >= 5.05:1）" : "Dual-Polarity Optical Swatch Ledger"}
            </h2>
            <span className="vsn-mono text-[11px] text-[var(--vsn-ink-muted)]">
              OBSIDIAN DARK ↔ DAYLIGHT MIST
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {OPTICAL_SWATCHES.map((sw) => (
              <div key={sw.token} className="vsn-glass-platter min-w-0 p-3">
                <div
                  style={{ backgroundColor: `var(${sw.token})` }}
                  className="h-10 w-full rounded-[12px] border border-[var(--vsn-rim-edge)]"
                />
                <div className="mt-2.5 truncate text-xs font-semibold text-[var(--vsn-ink)]">
                  {isZh ? sw.label.zh : sw.label.en}
                </div>
                <div className="vsn-mono mt-0.5 truncate text-[10px] text-[var(--vsn-ink-muted)]">
                  {sw.token}
                </div>
                <div className="vsn-mono mt-1 text-[10px] text-[var(--vsn-ink-sub)]">
                  D:{sw.darkVal} / L:{sw.lightVal}
                </div>
              </div>
            ))}
          </div>
        </VsnGlassWindow>

        {/* Interactive 7-State Controls Workbench */}
        <VsnGlassWindow className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <VsnTabs
              value={labTab}
              onChange={setLabTab}
              ariaLabel={isZh ? "原语交互工坊标签" : "Primitives lab tabs"}
              items={[
                { id: "controls", label: isZh ? "胶囊按钮与状态" : "Pills & Badges" },
                { id: "inputs", label: isZh ? "输入框与校验态" : "Inputs & Alerts" },
                { id: "optics", label: isZh ? "图标与动效标尺" : "Icons & Motion" },
              ]}
            />
            <VsnToggle
              checked={gazeGlowOn}
              onChange={setGazeGlowOn}
              label={isZh ? "凝视高亮框" : "Gaze Ring"}
            />
          </div>

          {labTab === "controls" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <VsnButton variant="neutral">
                  <VsnIcon icon={Check} size="sm" />
                  {isZh ? "纯明度主胶囊" : "Luminance Primary"}
                </VsnButton>
                <VsnButton variant="accent">
                  <VsnIcon icon={Sparkles} size="sm" />
                  {isZh ? "光学冰蓝动作" : "Optical Sapphire"}
                </VsnButton>
                <VsnButton variant="glass">
                  <VsnIcon icon={Layers} size="sm" />
                  {isZh ? "磨砂玻璃次按钮" : "Frosted Glass"}
                </VsnButton>
                <VsnButton
                  variant="glass"
                  loading={loadingDemo}
                  onClick={() => {
                    setLoadingDemo(true);
                    window.setTimeout(() => setLoadingDemo(false), 900);
                  }}
                >
                  {isZh ? "触发光学加载" : "Trigger Loader"}
                </VsnButton>
                <VsnButton variant="ghost" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </VsnButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <VsnBadge tone="neutral">Z1 · FROST</VsnBadge>
                <VsnBadge tone="accent">OPTIC · SAPPHIRE</VsnBadge>
                <VsnBadge tone="jade">GAZE · CALIBRATED</VsnBadge>
                <VsnBadge tone="amber">PROXIMITY · 0.8M</VsnBadge>
                <VsnBadge tone="crimson">TRACKING · ALERT</VsnBadge>
              </div>
            </div>
          ) : null}

          {labTab === "inputs" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <VsnInput
                label={
                  isZh
                    ? "空间会话密匙（输入非 LMN- 触发错误态）"
                    : "Spatial Session Key (type non-LMN- for error)"
                }
                value={passkey}
                onChange={(e) => handleValidatePasskey(e.target.value)}
                error={passkeyErr}
                helper={
                  isZh
                    ? "支持键盘 focus-visible 轮廓与 aria-invalid 无障碍播报"
                    : "Supports keyboard focus-visible ring and aria-invalid alerts"
                }
              />
              <div className="vsn-glass-platter flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--vsn-ink)]">
                    {isZh ? "光学校验测试台" : "Validation State Actions"}
                  </span>
                  <VsnBadge tone={passkeyErr ? "crimson" : "jade"}>
                    {passkeyErr ? (isZh ? "校验未通过" : "INVALID") : isZh ? "校验通过" : "VALID"}
                  </VsnBadge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <VsnButton
                    size="sm"
                    variant="glass"
                    onClick={() => handleValidatePasskey("INVALID-001")}
                  >
                    {isZh ? "触发告警" : "Trigger Error"}
                  </VsnButton>
                  <VsnButton
                    size="sm"
                    variant="neutral"
                    onClick={() => handleValidatePasskey("LMN-9402-OPTIC")}
                  >
                    <VsnIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复有效密匙" : "Restore Valid"}
                  </VsnButton>
                </div>
              </div>
            </div>
          ) : null}

          {labTab === "optics" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="vsn-glass-platter space-y-3 p-4">
                <div className="vsn-mono text-xs font-semibold text-[var(--vsn-accent-text)]">
                  {isZh ? "1.6px 光学圆角图标族" : "1.6px Optical Rounded Icon Suite"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-[var(--vsn-ink)]">
                  {iconSuite.map((Icon, idx) => (
                    <span
                      key={idx}
                      className="vsn-glass-recessed inline-flex h-9 w-9 items-center justify-center rounded-full"
                    >
                      <VsnIcon icon={Icon} size="md" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="vsn-glass-platter space-y-3 p-4">
                <div className="vsn-mono text-xs font-semibold text-[var(--vsn-jade-text)]">
                  {isZh ? "空间动效与光学参数" : "Optical Motion & Blur Scale"}
                </div>
                <div className="vsn-mono space-y-1.5 text-xs text-[var(--vsn-ink-sub)]">
                  <div className="flex justify-between">
                    <span>--vsn-dur-gaze</span>
                    <span className="text-[var(--vsn-ink)]">150ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vsn-dur-panel</span>
                    <span className="text-[var(--vsn-accent-text)]">240ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vsn-dur-reveal</span>
                    <span className="text-[var(--vsn-jade-text)]">340ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vsn-blur-panel</span>
                    <span className="text-[var(--vsn-amber-text)]">24px saturate(135%)</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </VsnGlassWindow>
      </div>
    </div>
  );
}
