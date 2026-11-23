import * as React from "react";
import {
  AudioWaveform,
  Barcode,
  CheckCircle2,
  Cpu,
  Disc3,
  Layers,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Zap,
} from "lucide-react";

export type Y2kLocale = "zh" | "en";
export type Y2kMaterial = "chrome" | "holo" | "acid";

/**
 * Clean-room sharp 8-point Y2K Starburst SVG with multi-stop Liquid Chrome gradient.
 */
export function Y2kStarburstSvg({
  size = 28,
  variant = "chrome",
  className = "",
}: {
  size?: number;
  variant?: "chrome" | "acid" | "pink";
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const gradId = `y2k-star-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          {variant === "acid" ? (
            <>
              <stop offset="0%" stopColor="#eaff80" />
              <stop offset="50%" stopColor="#ccff00" />
              <stop offset="100%" stopColor="#84b800" />
            </>
          ) : variant === "pink" ? (
            <>
              <stop offset="0%" stopColor="#ff9bd0" />
              <stop offset="48%" stopColor="#ff2e97" />
              <stop offset="100%" stopColor="#9d0f56" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="28%" stopColor="#b4c0d0" />
              <stop offset="52%" stopColor="#2e3746" />
              <stop offset="78%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#ffffff" />
            </>
          )}
        </linearGradient>
      </defs>
      <path
        d="M32 2L37.4 23.2L53.2 10.8L40.8 26.6L62 32L40.8 37.4L53.2 53.2L37.4 40.8L32 62L26.6 40.8L10.8 53.2L23.2 37.4L2 32L23.2 26.6L10.8 10.8L26.6 23.2L32 2Z"
        fill={`url(#${gradId})`}
        stroke="#0b0c10"
        strokeWidth="1.5"
        strokeLinejoin="miter"
      />
      <circle cx="32" cy="32" r="4.5" fill="#0b0c10" />
      <circle cx="32" cy="32" r="2" fill="#ccff00" />
    </svg>
  );
}

/**
 * Clean-room tilted Y2K Orbital Ring + Chrome Sparkle Emblem SVG.
 */
export function Y2kOrbitalSvg({
  size = 34,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const ringId = `y2k-orb-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <linearGradient id={ringId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#b4c0d0" />
          <stop offset="52%" stopColor="#2e3746" />
          <stop offset="78%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="10.5"
        transform="rotate(-24 32 32)"
        stroke={`url(#${ringId})`}
        strokeWidth="4.2"
      />
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="10.5"
        transform="rotate(-24 32 32)"
        stroke="#0b0c10"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <circle cx="32" cy="32" r="9.5" fill={`url(#${ringId})`} stroke="#0b0c10" strokeWidth="1.4" />
      <path
        d="M52 10L53.7 15.3L59 17L53.7 18.7L52 24L50.3 18.7L45 17L50.3 15.3L52 10Z"
        fill="#ccff00"
        stroke="#0b0c10"
        strokeWidth="1.2"
      />
    </svg>
  );
}

/**
 * Deterministic sharp SVG barcode strip for millennium catalog tags and VIP passes.
 */
export function Y2kBarcodeStrip({
  code = "Y2K-043-2000",
  compact = false,
  className = "",
}: {
  code?: string;
  compact?: boolean;
  className?: string;
}) {
  const bars = React.useMemo(() => {
    const seed = code || "Y2K-043";
    const list: { x: number; w: number }[] = [];
    let cursor = 2;
    for (let i = 0; i < 34; i += 1) {
      const ch = seed.charCodeAt(i % seed.length);
      const w = ((ch + i * 7) % 3) + 1.2;
      const gap = ((ch + i * 3) % 2) + 1.4;
      if (cursor + w > 158) break;
      list.push({ x: cursor, w });
      cursor += w + gap;
    }
    return list;
  }, [code]);

  return (
    <div
      className={`inline-flex max-w-full flex-col gap-1 rounded-md border border-[var(--y2k-border-strong)] bg-[var(--y2k-barcode-bg)] px-2.5 py-1.5 text-[var(--y2k-barcode-ink)] ${className}`}
    >
      <svg
        viewBox="0 0 160 28"
        className={`w-full max-w-[164px] ${compact ? "h-5" : "h-7"}`}
        aria-hidden="true"
      >
        {bars.map((bar, idx) => (
          <rect
            key={idx}
            x={bar.x}
            y={1}
            width={bar.w}
            height={26}
            fill="var(--y2k-barcode-ink)"
          />
        ))}
      </svg>
      <span className="y2k-font-mono truncate text-center text-[10px] font-bold tracking-[0.16em] text-[var(--y2k-barcode-ink)]">
        {code}
      </span>
    </div>
  );
}

/**
 * Interactive Liquid Silver Chrome / Iridescent Holographic Foil Millennium CD Platter.
 */
export function Y2kChromeDisc({
  material = "chrome",
  spinning = true,
  size = 184,
  label = "TN-043 // Y2K",
  className = "",
}: {
  material?: Y2kMaterial;
  spinning?: boolean;
  size?: number;
  label?: string;
  className?: string;
}) {
  const discSurface =
    material === "holo"
      ? "conic-gradient(from 30deg, #e9d5ff, #bae6fd, #a5f3fc, #ccff00, #fbcfe8, #93c5fd, #e9d5ff)"
      : material === "acid"
        ? "conic-gradient(from 0deg, #ffffff, #ccff00, #2e3746, #e2e8f0, #ff2e97, #b4c0d0, #ffffff)"
        : "conic-gradient(from 15deg, #ffffff, #b4c0d0, #2e3746, #e2e8f0, #ffffff, #64748b, #e2e8f0, #ffffff)";

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative mx-auto flex shrink-0 items-center justify-center ${className}`}
    >
      {/* Outer Orbital Aura Ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[var(--y2k-border-strong)] opacity-60"
      />
      {/* Rotating Metallic Platter */}
      <div
        style={{
          background: discSurface,
          animationPlayState: spinning ? "running" : "paused",
          boxShadow:
            "inset 0 0 0 2px rgba(255,255,255,0.85), inset 0 0 24px rgba(11,12,16,0.38), 0 18px 36px -12px rgba(11,12,16,0.55)",
        }}
        className="y2k-disc-spin relative flex h-full w-full items-center justify-center rounded-full border-2 border-[var(--y2k-obsidian)]"
      >
        {/* Micro Data Grooves */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-full border border-[var(--y2k-obsidian-groove)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-full border border-white/55"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-9 rounded-full border border-[var(--y2k-obsidian-groove)]"
        />
        {/* Inner Clamping Hub */}
        <div className="flex h-[38%] w-[38%] items-center justify-center rounded-full border-2 border-[var(--y2k-obsidian)] bg-[var(--y2k-obsidian-hub)] shadow-inner">
          <div className="flex h-[46%] w-[46%] items-center justify-center rounded-full border border-white/75 bg-[var(--y2k-bg)]" />
        </div>
      </div>

      {/* Stationary Center Stamp Pill */}
      <div className="pointer-events-none absolute bottom-2 rounded-full border border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.12em] text-[var(--y2k-ink-on-acid)] shadow-sm">
        <span className="y2k-font-mono">{label}</span>
      </div>
    </div>
  );
}

/**
 * Root Y2K Obsidian Dark / Brushed-Silver Light Canvas Shell.
 */
export function Y2kShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`y2k-root relative min-h-full w-full overflow-x-hidden ${className}`}>
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Multi-Stop Liquid Chrome / Holographic Foil Beveled Frame Container.
 */
export function Y2kChromeFrame({
  title,
  code,
  material = "chrome",
  headerRight,
  children,
  className = "",
}: {
  title: string;
  code?: string;
  material?: Y2kMaterial;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const frameCls =
    material === "holo"
      ? "y2k-frame-holo"
      : material === "acid"
        ? "y2k-frame-acid"
        : "y2k-frame-chrome";

  return (
    <section className={`${frameCls} min-w-0 ${className}`}>
      <div className="y2k-frame-inner flex h-full min-w-0 flex-col overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--y2k-border)] bg-[var(--y2k-surface)] px-3.5 py-2.5 sm:px-4">
          <div className="flex min-w-0 items-center gap-2">
            <Y2kStarburstSvg
              size={20}
              variant={material === "acid" ? "acid" : material === "holo" ? "pink" : "chrome"}
            />
            {code ? (
              <span className="y2k-font-mono shrink-0 rounded border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] px-1.5 py-0.5 text-[10px] font-bold tracking-[0.08em] text-[var(--y2k-ink)]">
                {code}
              </span>
            ) : null}
            <h2 className="y2k-font-display truncate text-xs font-extrabold tracking-[0.04em] uppercase text-[var(--y2k-ink)] sm:text-sm">
              {title}
            </h2>
          </div>
          {headerRight ? <div className="flex shrink-0 flex-wrap items-center gap-1.5">{headerRight}</div> : null}
        </div>
        <div className="min-w-0 flex-1 p-3.5 sm:p-5">{children}</div>
      </div>
    </section>
  );
}

/**
 * Liquid-Chrome Orbital Loading Spinner (prefers-reduced-motion safe).
 */
export function Y2kLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const px = size === "xs" ? 13 : size === "md" ? 20 : 16;
  return (
    <span
      role="status"
      aria-live="polite"
      className={`y2k-font-mono inline-flex shrink-0 items-center gap-1.5 ${className}`}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        className="y2k-loader-spin shrink-0"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="2.6"
        />
        <path
          d="M12 3a9 9 0 0 1 8.49 6"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span className="text-[11px] font-bold uppercase">{label}</span> : null}
    </span>
  );
}

/**
 * Signature Y2K Action Button with strict inline-flex alignment & AA+ contrast.
 */
export interface Y2kButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "acid" | "chrome" | "holo" | "pink" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Y2kButton({
  variant = "acid",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: Y2kButtonProps) {
  const variantCls =
    variant === "chrome"
      ? "y2k-btn-chrome"
      : variant === "holo"
        ? "y2k-btn-holo"
        : variant === "pink"
          ? "y2k-btn-pink"
          : variant === "ghost"
            ? "y2k-btn-ghost"
            : "y2k-btn-acid";

  const sizeCls =
    size === "sm"
      ? "px-3 py-1.5 text-xs"
      : size === "lg"
        ? "px-5 py-2.5 text-sm"
        : "px-4 py-2 text-xs sm:text-[13px]";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        variantCls,
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 rounded-full font-bold tracking-[0.02em] whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--y2k-acid)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <Y2kLoader size="xs" /> : null}
      {children}
    </button>
  );
}

/**
 * High-Contrast Metallic Input Field with accessible validation error & focus-visible ring.
 */
export interface Y2kInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string | null;
}

export function Y2kInput({
  id,
  label,
  helper,
  error,
  className = "",
  ...props
}: Y2kInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-bold text-[var(--y2k-ink)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError ? errId : undefined}
        className={[
          "y2k-font-mono w-full rounded-lg border bg-[var(--y2k-surface-elevated)] px-3 py-2 text-xs font-bold text-[var(--y2k-ink)] placeholder:text-[var(--y2k-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--y2k-acid)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          hasError ? "border-[var(--y2k-err)]" : "border-[var(--y2k-border-strong)]",
        ].join(" ")}
        {...props}
      />
      {hasError ? (
        <p
          id={errId}
          role="alert"
          className="y2k-font-mono rounded-lg border border-[var(--y2k-err)] bg-[var(--y2k-err-bg)] px-2.5 py-1 text-[11px] font-bold text-[var(--y2k-err)]"
        >
          {error}
        </p>
      ) : helper ? (
        <p className="text-[11px] text-[var(--y2k-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

/**
 * High-Contrast Y2K Chrome / Holo / Acid / Pink Pill Badge.
 */
export function Y2kPillBadge({
  variant = "chrome",
  children,
  className = "",
}: {
  variant?: "chrome" | "holo" | "acid" | "pink" | "outline";
  children: React.ReactNode;
  className?: string;
}) {
  const cls =
    variant === "acid"
      ? "border border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] text-[var(--y2k-ink-on-acid)]"
      : variant === "pink"
        ? "border border-white/30 bg-[var(--y2k-pink-deep)] text-[var(--y2k-ink-on-pink)]"
        : variant === "holo"
          ? "y2k-surface-holo border border-[var(--y2k-obsidian)]/40 text-[var(--y2k-ink-on-chrome)]"
          : variant === "outline"
            ? "border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] text-[var(--y2k-ink)]"
            : "y2k-btn-chrome";

  return (
    <span
      className={`y2k-font-mono inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold tracking-[0.05em] uppercase whitespace-nowrap ${cls} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Overflow-Safe Acid Lime Millennium Ticker Ribbon (#ccff00 bg + #0b0c10 ink).
 */
export function Y2kAcidTicker({
  items,
  paused = false,
}: {
  items: string[];
  paused?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="w-full overflow-hidden rounded-lg border border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] py-1.5 text-[var(--y2k-ink-on-acid)] shadow-[var(--y2k-shadow-acid)]">
      <div
        style={{ animationPlayState: paused ? "paused" : "running" }}
        className="y2k-ticker-track items-center gap-6 px-3"
      >
        {doubled.map((item, idx) => (
          <span
            key={idx}
            className="y2k-font-mono inline-flex shrink-0 items-center gap-2 text-[11px] font-bold tracking-[0.09em] uppercase text-[var(--y2k-ink-on-acid)]"
          >
            <Zap size={12} strokeWidth={2.4} />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * Shared Live Material Switcher Header (Liquid Chrome / Holo Foil / Acid Trim).
 */
export function Y2kMaterialToolbar({
  material,
  onMaterialChange,
  locale = "zh",
  title,
}: {
  material: Y2kMaterial;
  onMaterialChange: (next: Y2kMaterial) => void;
  locale?: Y2kLocale;
  title?: string;
}) {
  const isZh = locale === "zh";

  const modes: { id: Y2kMaterial; zh: string; en: string }[] = [
    { id: "chrome", zh: "液态银铬", en: "Liquid Chrome" },
    { id: "holo", zh: "全息虹彩箔", en: "Holo Foil" },
    { id: "acid", zh: "酸性限定", en: "Acid Trim" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] px-3.5 py-2.5 shadow-[var(--y2k-shadow-chrome)]">
      <div className="flex min-w-0 items-center gap-2.5">
        <Y2kOrbitalSvg size={30} />
        <span className="y2k-font-display truncate text-xs font-extrabold tracking-[0.04em] uppercase text-[var(--y2k-ink)] sm:text-sm">
          {title ?? (isZh ? "Y2K 酸性铬金 // CHROME 2000" : "Y2K CHROME & ACID // 2000")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        {modes.map((m) => (
          <Y2kButton
            key={m.id}
            size="sm"
            variant={
              material === m.id
                ? m.id === "holo"
                  ? "holo"
                  : m.id === "acid"
                    ? "acid"
                    : "chrome"
                : "ghost"
            }
            onClick={() => onMaterialChange(m.id)}
          >
            <Layers size={12} />
            <span>{isZh ? m.zh : m.en}</span>
          </Y2kButton>
        ))}
      </div>
    </div>
  );
}

/**
 * Primitives Lab Showcase (TN-BRAND-043):
 * Chrome vs Holographic Foil Swatch Lab, Starburst/Orbital/Barcode SVG Badge Kit,
 * Acid & Hyper-Pink AA Contrast Checker, and 180ms Metallic Shimmer Motion Lab.
 */
export default function Y2kChromePrimitivesDemo({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  const [material, setMaterial] = React.useState<Y2kMaterial>("chrome");
  const [angle, setAngle] = React.useState<number>(135);
  const [shimmerRunId, setShimmerRunId] = React.useState<number>(0);
  const [discSpinning, setDiscSpinning] = React.useState<boolean>(true);
  const [serialIdx, setSerialIdx] = React.useState<number>(0);
  const [demoLoading, setDemoLoading] = React.useState<boolean>(false);
  const [demoCatalogCode, setDemoCatalogCode] = React.useState<string>("CA-");

  const SERIALS = ["Y2K-043-2000", "CHRM-88-HOLO", "ACID-99-CLUB"];
  const activeSerial = SERIALS[serialIdx];

  const liveChromeCss = `linear-gradient(${angle}deg, #ffffff 0%, #b4c0d0 28%, #2e3746 52%, #e2e8f0 78%, #ffffff 100%)`;
  const liveHoloCss = `linear-gradient(${angle}deg, #e9d5ff 0%, #bae6fd 24%, #a5f3fc 46%, #d9f99d 72%, #fbcfe8 100%)`;

  const CONTRAST_PAIRS = [
    {
      id: "acid",
      bg: "#ccff00",
      fg: "#0b0c10",
      ratio: "17.4:1 AAA",
      zh: "酸性绿底 + 黑曜石字",
      en: "Acid Lime + #0b0c10 Ink",
      ruleZh: "强制黑字，永不配白字",
      ruleEn: "Always black ink on acid",
    },
    {
      id: "pink",
      bg: "#c8156e",
      fg: "#ffffff",
      ratio: "5.54:1 AA",
      zh: "深超粉底 + 纯白字",
      en: "Deep Hyper Pink + White",
      ruleZh: "实体按钮标定 AA 级对比",
      ruleEn: "Calibrated AA solid CTA",
    },
    {
      id: "chrome",
      bg: "linear-gradient(180deg, #ffffff 0%, #e4eaf3 46%, #b8c4d4 54%, #eef2f8 100%)",
      fg: "#0b0c10",
      ratio: "10.5:1 AAA",
      zh: "拉丝铬金胶囊 + 黑字",
      en: "Chrome Pill + #0b0c10",
      ruleZh: "抬高液态银中段确保锐利",
      ruleEn: "Lifted mid-stop silver pill",
    },
    {
      id: "holo",
      bg: "linear-gradient(135deg, #e9d5ff 0%, #bae6fd 35%, #d9f99d 70%, #fbcfe8 100%)",
      fg: "#0b0c10",
      ratio: "11.8:1 AAA",
      zh: "全息虹彩箔 + 黑字",
      en: "Holo Foil + #0b0c10 Ink",
      ruleZh: "全息亮箔严配高对比黑字",
      ruleEn: "High-contrast obsidian ink",
    },
  ];

  const ICON_SPECIMENS = [
    { icon: Disc3, zh: "光碟", en: "Disc" },
    { icon: AudioWaveform, zh: "声波", en: "Wave" },
    { icon: Barcode, zh: "条码", en: "Code" },
    { icon: Cpu, zh: "芯片", en: "Core" },
    { icon: Radio, zh: "频段", en: "Synth" },
    { icon: Zap, zh: "高压", en: "Acid" },
  ];

  return (
    <Y2kShell>
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <Y2kMaterialToolbar
          material={material}
          onMaterialChange={setMaterial}
          locale={locale}
          title={
            isZh
              ? "TN-BRAND-043 // Y2K 酸性铬金原语实验室"
              : "TN-BRAND-043 // Y2K CHROME & ACID PRIMITIVES LAB"
          }
        />

        {/* Hero Spec Masthead */}
        <Y2kChromeFrame
          code="SPEC // 043"
          title={
            isZh
              ? "液态银铬、全息虹彩箔与酸性几何图形规范"
              : "Liquid Chrome, Holographic Foil & Acid Graphics Specification"
          }
          material={material}
          headerRight={
            <Y2kPillBadge variant="acid">
              <Sparkles size={11} />
              <span>WCAG AA+</span>
            </Y2kPillBadge>
          }
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <Y2kPillBadge variant="chrome">LIQUID CHROME</Y2kPillBadge>
                <Y2kPillBadge variant="holo">HOLOGRAPHIC FOIL</Y2kPillBadge>
                <Y2kPillBadge variant="pink">HYPER PINK AA</Y2kPillBadge>
              </div>
              <h1 className="y2k-font-display text-xl font-extrabold tracking-[-0.02em] text-[var(--y2k-ink)] sm:text-3xl">
                {isZh
                  ? "千禧液态金属折光与高压酸性视觉原语"
                  : "Millennium Metallic Chrome & High-Voltage Acid Primitives"}
              </h1>
              <p className="max-w-[68ch] text-xs leading-relaxed text-[var(--y2k-ink-secondary)] sm:text-sm">
                {isZh
                  ? "暗色模式立于 #0a0b0f 黑曜石网格，亮色模式切至 #eceef3 拉丝银铝底色；所有液态银铬边框、全息虹彩箔、酸性荧光绿 #ccff00 与深超粉 #c8156e 均经过 >= 4.5:1 对比度校准。"
                  : "Anchored on #0a0b0f Obsidian Dark and #eceef3 Brushed-Silver Light; every liquid chrome bezel, holographic foil card, #ccff00 acid CTA, and #c8156e hyper-pink control enforces >= 4.5:1 AA legibility."}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <Y2kStarburstSvg size={44} variant="chrome" />
              <Y2kOrbitalSvg size={48} />
              <Y2kStarburstSvg size={36} variant="acid" />
            </div>
          </div>
        </Y2kChromeFrame>

        {/* SECTION 01 & 02: Chrome vs Holo Swatch Lab + SVG Badge Kit */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 01 Chrome vs Holographic Foil Swatch Lab */}
          <Y2kChromeFrame
            code="LAB // 01"
            title={
              isZh ? "01 液态铬金 vs 全息虹彩箔材质实验室" : "01 Chrome vs Holographic Foil Swatch Lab"
            }
            material={material}
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0 space-y-2 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3">
                  <div
                    style={{ background: liveChromeCss }}
                    className="flex h-24 items-end justify-between rounded-lg border border-[var(--y2k-obsidian)] p-2.5 shadow-inner"
                  >
                    <span className="y2k-font-mono rounded bg-[var(--y2k-obsidian)] px-2 py-0.5 text-[10px] font-bold text-white">
                      LIQUID CHROME
                    </span>
                    <span className="y2k-font-mono rounded bg-[var(--y2k-acid)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--y2k-ink-on-acid)]">
                      {angle}°
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[var(--y2k-ink)]">
                    {isZh ? "多段液态银铬（地平线反光）" : "Multi-Stop Liquid Silver Chrome"}
                  </div>
                  <p className="text-[11px] text-[var(--y2k-ink-muted)]">
                    {isZh
                      ? "含 #2e3746 深金属折光腰线，专用于金属框、光碟与徽章。"
                      : "Includes a #2e3746 specular horizon dip for bezels, discs & emblems."}
                  </p>
                </div>

                <div className="min-w-0 space-y-2 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3">
                  <div
                    style={{ background: liveHoloCss }}
                    className="flex h-24 items-end justify-between rounded-lg border border-[var(--y2k-obsidian)] p-2.5 shadow-inner"
                  >
                    <span className="y2k-font-mono rounded bg-[var(--y2k-obsidian)] px-2 py-0.5 text-[10px] font-bold text-[var(--y2k-acid)]">
                      HOLO FOIL
                    </span>
                    <span className="y2k-font-mono rounded bg-[var(--y2k-plate-card-bg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--y2k-ink-on-chrome)]">
                      {angle}°
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[var(--y2k-ink)]">
                    {isZh ? "全息虹彩激光箔" : "Iridescent Holographic Foil"}
                  </div>
                  <p className="text-[11px] text-[var(--y2k-ink-muted)]">
                    {isZh
                      ? "紫蓝青柠粉五段虹彩箔面，始终搭配 #0b0c10 高反差黑字。"
                      : "5-stop prismatic sheen always paired with #0b0c10 obsidian ink."}
                  </p>
                </div>
              </div>

              {/* Specular Angle Slider */}
              <div className="space-y-1.5 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="y2k-angle-slider" className="font-bold text-[var(--y2k-ink)]">
                    {isZh ? "实时金属折光角度 (Specular Angle)" : "Live Metallic Specular Angle"}
                  </label>
                  <span className="y2k-font-mono font-bold text-[var(--y2k-acid-ink)]">
                    {angle}deg
                  </span>
                </div>
                <input
                  id="y2k-angle-slider"
                  type="range"
                  min={0}
                  max={360}
                  value={angle}
                  onChange={(e) => setAngle(Number(e.target.value))}
                  style={{ accentColor: "#c8156e" }}
                  className="w-full cursor-pointer"
                />
                <pre className="y2k-font-mono mt-2 rounded-lg border border-[var(--y2k-border)] bg-[var(--y2k-surface-recessed)] p-2.5 text-[11px] leading-relaxed whitespace-pre-wrap break-words text-[var(--y2k-ink-secondary)]">
                  {material === "holo" ? liveHoloCss : liveChromeCss}
                </pre>
              </div>
            </div>
          </Y2kChromeFrame>

          {/* 02 Starburst / Orbital / Barcode / Chrome-Pill SVG Badge Kit */}
          <Y2kChromeFrame
            code="LAB // 02"
            title={
              isZh ? "02 星芒、轨道、条码与铬金胶囊套件" : "02 Starburst, Orbital, Barcode & Chrome-Pill Kit"
            }
            material={material}
            headerRight={
              <Y2kButton
                size="sm"
                variant="chrome"
                onClick={() => setSerialIdx((i) => (i + 1) % SERIALS.length)}
              >
                <Barcode size={13} />
                <span>{isZh ? "切换序列码" : "Cycle Serial"}</span>
              </Y2kButton>
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Custom SVG Vector Marks */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3 text-center">
                  <Y2kStarburstSvg size={42} variant="chrome" />
                  <span className="y2k-font-mono text-[11px] font-bold text-[var(--y2k-ink)]">
                    {isZh ? "液态星芒 SVG" : "Chrome Starburst"}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3 text-center">
                  <Y2kOrbitalSvg size={46} />
                  <span className="y2k-font-mono text-[11px] font-bold text-[var(--y2k-ink)]">
                    {isZh ? "千禧轨道环 SVG" : "Orbital Ring"}
                  </span>
                </div>
                <div className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-2.5 text-center">
                  <Y2kBarcodeStrip code={activeSerial} compact />
                </div>
              </div>

              {/* Action Pill Variants */}
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3">
                <Y2kButton size="sm" variant="acid">
                  <Zap size={13} />
                  <span>{isZh ? "酸性主按钮" : "Acid Primary"}</span>
                </Y2kButton>
                <Y2kButton size="sm" variant="chrome">
                  <Disc3 size={13} />
                  <span>{isZh ? "液态铬胶囊" : "Chrome Pill"}</span>
                </Y2kButton>
                <Y2kButton size="sm" variant="holo">
                  <Sparkles size={13} />
                  <span>{isZh ? "全息虹彩箔" : "Holo Foil"}</span>
                </Y2kButton>
                <Y2kButton size="sm" variant="pink">
                  <Radio size={13} />
                  <span>{isZh ? "超粉 AA 按钮" : "Hyper Pink"}</span>
                </Y2kButton>
              </div>

              {/* 2px Sharp Geometric Icon Grid */}
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {ICON_SPECIMENS.map((item) => (
                  <div
                    key={item.en}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-lg border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-2.5"
                  >
                    <item.icon size={18} strokeWidth={2} className="text-[var(--y2k-ink)]" />
                    <span className="truncate text-[10px] font-bold text-[var(--y2k-ink-secondary)]">
                      {isZh ? item.zh : item.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Y2kChromeFrame>
        </div>

        {/* SECTION 03 & 04: Acid Contrast Checker + 180ms Metallic Shimmer Motion Lab */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* 03 Acid Contrast Checker */}
          <Y2kChromeFrame
            code="LAB // 03"
            title={
              isZh ? "03 酸性绿与超粉 WCAG AA 对比度检验" : "03 Acid & Hyper-Pink WCAG AA Contrast Checker"
            }
            material={material}
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CONTRAST_PAIRS.map((pair) => (
                  <div
                    key={pair.id}
                    style={{ background: pair.bg, color: pair.fg }}
                    className="flex min-w-0 flex-col justify-between gap-2 rounded-xl border border-[var(--y2k-obsidian)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold">{isZh ? pair.zh : pair.en}</span>
                      <span className="y2k-font-mono shrink-0 rounded bg-[var(--y2k-obsidian)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--y2k-acid)]">
                        {pair.ratio}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
                      <CheckCircle2 size={13} />
                      <span>{isZh ? pair.ruleZh : pair.ruleEn}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3 text-xs">
                <div className="inline-flex items-center gap-1.5 font-bold text-[var(--y2k-pink-ink)]">
                  <ShieldAlert size={14} />
                  <span>
                    {isZh
                      ? "[防翻车红线] 亮色银底严禁直接用 #ccff00 排文字"
                      : "[ANTI-SLOP] Never set #ccff00 body text on light silver"}
                  </span>
                </div>
                <p className="mt-1 leading-relaxed text-[var(--y2k-ink-secondary)]">
                  {isZh
                    ? "酸性绿仅在黑曜石暗底作文字高亮，或在任意主题下作实心背景并强制配 #0b0c10 黑字；亮色银底的绿字标签改用 --y2k-acid-ink (#3c5900)。"
                    : "Use #ccff00 as text only on dark obsidian, or as a solid fill strictly paired with #0b0c10 ink. On brushed-silver light surfaces, use --y2k-acid-ink (#3c5900)."}
                </p>
              </div>
            </div>
          </Y2kChromeFrame>

          {/* 04 180ms Metallic Shimmer Motion Lab */}
          <Y2kChromeFrame
            code="LAB // 04"
            title={
              isZh ? "04 180ms 极速金属扫光与光碟动效实验室" : "04 180ms Metallic Shimmer Motion Lab"
            }
            material={material}
            headerRight={
              <Y2kButton
                size="sm"
                variant="acid"
                onClick={() => setShimmerRunId((id) => id + 1)}
              >
                <RotateCcw size={13} />
                <span>{isZh ? "重播 180ms 扫光" : "Replay 180ms Shimmer"}</span>
              </Y2kButton>
            }
            className="min-w-0 lg:col-span-6"
          >
            <div className="space-y-4">
              {/* Shimmer Strip */}
              <div className="y2k-shimmer-stage relative overflow-hidden rounded-xl border border-[var(--y2k-obsidian)] p-4">
                <span
                  key={shimmerRunId}
                  aria-hidden="true"
                  className="y2k-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="y2k-font-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--y2k-acid)]">
                      METALLIC SPECULAR FLASH · 180MS
                    </div>
                    <div className="y2k-font-display mt-1 text-sm font-extrabold text-white">
                      {isZh
                        ? "金属利落缓动 cubic-bezier(0.2, 0.9, 0.3, 1)"
                        : "Crisp Metal Curve · cubic-bezier(0.2, 0.9, 0.3, 1)"}
                    </div>
                  </div>
                  <Y2kButton
                    size="sm"
                    variant="chrome"
                    onClick={() => setDiscSpinning((s) => !s)}
                  >
                    {discSpinning ? <Pause size={13} /> : <Play size={13} />}
                    <span>
                      {discSpinning
                        ? isZh
                          ? "暂停光碟"
                          : "Pause Disc"
                        : isZh
                          ? "旋转光碟"
                          : "Spin Disc"}
                    </span>
                  </Y2kButton>
                </div>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-4 sm:flex-row">
                <Y2kChromeDisc
                  material={material}
                  spinning={discSpinning}
                  size={120}
                  label={material.toUpperCase()}
                />
                <div className="min-w-0 flex-1 space-y-2 text-xs">
                  <div className="font-bold text-[var(--y2k-ink)]">
                    {isZh ? "工业克制动效法则" : "Industrial Motion Restraint"}
                  </div>
                  <p className="leading-relaxed text-[var(--y2k-ink-secondary)]">
                    {isZh
                      ? "180ms 金属扫光仅在交互触发或焦点切换时疾掠而过，光碟恒速 9000ms 微旋并自动尊重系统 prefers-reduced-motion 偏好。"
                      : "Keep 180ms metallic shimmers scoped to explicit interactions, maintain steady 9000ms disc rotation, and honor prefers-reduced-motion automatically."}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    <Y2kPillBadge variant="outline">140ms SNAP</Y2kPillBadge>
                    <Y2kPillBadge variant="outline">180ms SHIMMER</Y2kPillBadge>
                    <Y2kPillBadge variant="acid">REDUCED-MOTION SAFE</Y2kPillBadge>
                  </div>
                </div>
              </div>
            </div>
          </Y2kChromeFrame>
        </div>

        {/* SECTION 05: Boundary States Showcase (Loading, Disabled, Validation Error) */}
        <Y2kChromeFrame
          code="LAB // 05"
          title={
            isZh
              ? "05 加载、禁用与表单错误边界态"
              : "05 Loading, Disabled & Input Validation States"
          }
          material={material}
        >
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-4 lg:col-span-6">
              <div className="y2k-font-mono text-[11px] font-bold uppercase text-[var(--y2k-ink-muted)]">
                {isZh ? "加载与禁用按钮态" : "LOADING & DISABLED CONTROLS"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Y2kButton
                  size="sm"
                  variant="acid"
                  loading={demoLoading}
                  onClick={() => {
                    setDemoLoading(true);
                    window.setTimeout(() => setDemoLoading(false), 1200);
                  }}
                >
                  <span>
                    {demoLoading
                      ? isZh
                        ? "光碟烧录中…"
                        : "Mastering…"
                      : isZh
                        ? "触发加载态"
                        : "Trigger Loading"}
                  </span>
                </Y2kButton>
                <Y2kButton size="sm" variant="pink" loading>
                  <span>{isZh ? "校验条码中" : "Verifying"}</span>
                </Y2kButton>
                <Y2kButton size="sm" variant="chrome" disabled>
                  <span>{isZh ? "已锁定禁用" : "Disabled"}</span>
                </Y2kButton>
                <Y2kLoader
                  size="sm"
                  label={isZh ? "同步母带" : "SYNCING"}
                  className="text-[var(--y2k-pink-ink)]"
                />
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-4 lg:col-span-6">
              <Y2kInput
                label={isZh ? "厂牌发行目录号校验态 (Error State)" : "Catalog Serial Validation"}
                value={demoCatalogCode}
                onChange={(e) => setDemoCatalogCode(e.target.value)}
                placeholder="CA-2000"
                error={
                  !/^CA-\d{4}$/.test(demoCatalogCode.trim())
                    ? isZh
                      ? "格式须为 CA- 加 4 位数字（例如 CA-2000）"
                      : "Format must match CA-#### (e.g. CA-2000)"
                    : null
                }
                helper={isZh ? "目录号格式有效：已匹配实体压制档" : "Valid pressing catalog serial"}
              />
            </div>
          </div>
        </Y2kChromeFrame>
      </div>
    </Y2kShell>
  );
}
