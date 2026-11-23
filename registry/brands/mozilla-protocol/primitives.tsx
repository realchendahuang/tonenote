import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Check,
  EyeOff,
  Globe,
  Play,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room OpenWeb Commons open-bracket globe emblem (zero Mozilla/Firefox fox logos).
 */
export function OpenWebCommonsMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--moz-highlight-bg)" />
      <path
        d="M11 10L6.5 16L11 22"
        stroke="var(--moz-highlight-fg)"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <path
        d="M21 10L25.5 16L21 22"
        stroke="var(--moz-highlight-fg)"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <rect x="13.5" y="13.5" width="5" height="5" fill="var(--moz-violet)" />
      <rect x="24" y="4" width="4" height="4" fill="var(--moz-coral)" />
    </svg>
  );
}

export type MozIconSize = "xs" | "sm" | "md" | "lg";

const MOZ_ICON_SPECS: Record<MozIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.85 },
};

export function MozIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MozIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = MOZ_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function MozSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="moz-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.26" strokeWidth="2.2" />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function MozSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--moz-radius-xs)" }}
      className={`moz-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Iconic Protocol Black-Highlight Slab Strip for Zilla Slab editorial punch.
 */
export function MozSlabStrip({
  tone = "ink",
  children,
  className = "",
}: {
  tone?: "ink" | "violet" | "coral" | "blue";
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "violet"
      ? { backgroundColor: "var(--moz-violet)", color: "var(--moz-ink-on-violet)" }
      : tone === "coral"
        ? { backgroundColor: "var(--moz-coral)", color: "var(--moz-ink-on-coral)" }
        : tone === "blue"
          ? { backgroundColor: "var(--moz-blue)", color: "var(--moz-ink-on-blue)" }
          : { backgroundColor: "var(--moz-highlight-bg)", color: "var(--moz-highlight-fg)" };

  return (
    <span
      style={{
        fontFamily: "var(--moz-font-slab)",
        borderRadius: "var(--moz-radius-xs)",
        ...toneStyle,
      }}
      className={`inline-block px-2.5 py-0.5 font-bold ${className}`}
    >
      {children}
    </span>
  );
}

export type MozButtonVariant = "violet" | "blue" | "coral" | "secondary" | "ghost" | "danger";
export type MozButtonSize = "sm" | "md" | "lg";

export interface MozButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: MozButtonVariant;
  size?: MozButtonSize;
  loading?: boolean;
}

export function MozButton({
  variant = "violet",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: MozButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-5 text-sm gap-2"
        : "h-10 px-4 text-xs sm:text-sm gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "violet"
      ? {
          backgroundColor: "var(--moz-violet)",
          color: "var(--moz-ink-on-violet)",
          border: "2px solid var(--moz-violet)",
        }
      : variant === "blue"
        ? {
            backgroundColor: "var(--moz-blue)",
            color: "var(--moz-ink-on-blue)",
            border: "2px solid var(--moz-blue)",
          }
        : variant === "coral"
          ? {
              backgroundColor: "var(--moz-coral)",
              color: "var(--moz-ink-on-coral)",
              border: "2px solid var(--moz-coral)",
            }
          : variant === "secondary"
            ? {
                backgroundColor: "var(--moz-bg-card)",
                color: "var(--moz-ink)",
                border: "2px solid var(--moz-border-strong)",
              }
            : variant === "danger"
              ? {
                  backgroundColor: "var(--moz-danger-soft)",
                  color: "var(--moz-danger-ink)",
                  border: "2px solid var(--moz-border-danger)",
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--moz-blue-ink)",
                  border: "2px solid transparent",
                };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--moz-radius-sm)",
        fontFamily: "var(--moz-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`moz-btn-motion moz-focus-ring inline-flex items-center justify-center font-bold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <MozSpinner size={14} /> : null}
      {children}
    </button>
  );
}

export type MozTagTone = "neutral" | "violet" | "coral" | "blue" | "positive" | "warning";

export function MozTag({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: MozTagTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneStyle: React.CSSProperties =
    tone === "violet"
      ? { backgroundColor: "var(--moz-violet-soft)", color: "var(--moz-violet-ink)" }
      : tone === "coral"
        ? { backgroundColor: "var(--moz-coral-soft)", color: "var(--moz-coral-ink)" }
        : tone === "blue"
          ? { backgroundColor: "var(--moz-blue-soft)", color: "var(--moz-blue-ink)" }
          : tone === "positive"
            ? { backgroundColor: "var(--moz-positive-soft)", color: "var(--moz-positive-ink)" }
            : tone === "warning"
              ? { backgroundColor: "var(--moz-warning-soft)", color: "var(--moz-warning-ink)" }
              : { backgroundColor: "var(--moz-bg-wash)", color: "var(--moz-ink-secondary)" };

  return (
    <span
      style={{
        borderRadius: "var(--moz-radius-xs)",
        fontFamily: "var(--moz-font-mono)",
        ...toneStyle,
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold tracking-tight uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function MozCard({
  accent,
  interactive = false,
  hardShadow = false,
  className = "",
  style,
  children,
}: {
  accent?: "violet" | "coral" | "blue" | "ink";
  interactive?: boolean;
  hardShadow?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const accentColor =
    accent === "violet"
      ? "var(--moz-violet)"
      : accent === "coral"
        ? "var(--moz-coral)"
        : accent === "blue"
          ? "var(--moz-blue)"
          : accent === "ink"
            ? "var(--moz-border-strong)"
            : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-card)",
        border: "2px solid var(--moz-border-strong)",
        borderTopWidth: accentColor ? "5px" : "2px",
        borderTopColor: accentColor ?? "var(--moz-border-strong)",
        borderRadius: "var(--moz-radius-md)",
        boxShadow: hardShadow ? "var(--moz-shadow-hard)" : "var(--moz-shadow-card)",
        ...style,
      }}
      className={`min-w-0 ${interactive ? "moz-card-lift" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export interface MozTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
  error?: string | null;
}

export function MozTextField({
  label,
  helper,
  error,
  id,
  disabled,
  className = "",
  ...rest
}: MozTextFieldProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={inputId}
        style={{ color: "var(--moz-ink)" }}
        className="block text-xs font-bold tracking-tight"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--moz-bg-wash)" : "var(--moz-bg-card)",
          border: "2px solid var(--moz-border-strong)",
          borderRadius: "var(--moz-radius-sm)",
        }}
        className={`moz-input-ring px-3 py-2 ${error ? "moz-input-error" : ""} ${
          disabled ? "opacity-55" : ""
        }`}
      >
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--moz-ink)",
            fontFamily: "var(--moz-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:opacity-60 disabled:cursor-not-allowed"
          {...rest}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--moz-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs font-semibold"
        >
          <MozIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p style={{ color: "var(--moz-ink-muted)" }} className="text-xs">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function MozSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--moz-ink)" }} className="text-sm font-bold">
          {label}
        </div>
        {description ? (
          <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--moz-violet)" : "var(--moz-bg-wash)",
          border: "2px solid var(--moz-border-strong)",
          borderRadius: "var(--moz-radius-pill)",
        }}
        className={`moz-btn-motion moz-focus-ring relative inline-flex h-7 w-12 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--moz-ink-on-violet)" : "var(--moz-ink)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--moz-dur-snap) var(--moz-ease-sharp)",
          }}
          className="block h-5 w-5 rounded-full"
        />
      </button>
    </div>
  );
}

/* ==========================================================================
 * Clean-Room Editorial Zine SVG Plates (Zero Mozilla / Firefox Fox Logos)
 * ========================================================================== */

export function MozEditorialIllustration({
  variant,
  className = "h-36 w-full",
}: {
  variant: "shield" | "mesh" | "manifesto";
  className?: string;
}) {
  if (variant === "shield") {
    return (
      <svg
        viewBox="0 0 320 160"
        className={className}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="160" fill="#1C1B22" />
        <g stroke="#42414D" strokeWidth="1">
          <line x1="0" y1="40" x2="320" y2="40" />
          <line x1="0" y1="80" x2="320" y2="80" />
          <line x1="0" y1="120" x2="320" y2="120" />
          <line x1="80" y1="0" x2="80" y2="160" />
          <line x1="160" y1="0" x2="160" y2="160" />
          <line x1="240" y1="0" x2="240" y2="160" />
        </g>
        <circle
          cx="160"
          cy="80"
          r="54"
          fill="none"
          stroke="#7542E5"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
        <path
          d="M160 28 L204 46 V84 C204 110 185 128 160 138 C135 128 116 110 116 84 V46 Z"
          fill="#7542E5"
          stroke="#F9F9FA"
          strokeWidth="3"
        />
        <path
          d="M144 82 L156 94 L180 68"
          stroke="#FFFFFF"
          strokeWidth="5"
          fill="none"
          strokeLinecap="square"
        />
        <rect x="28" y="24" width="38" height="14" rx="2" fill="#FF4F5E" />
        <rect x="246" y="114" width="46" height="14" rx="2" fill="#0060DF" />
      </svg>
    );
  }

  if (variant === "mesh") {
    return (
      <svg
        viewBox="0 0 320 160"
        className={className}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect width="320" height="160" fill="#F2ECFF" />
        <path d="M44 120 L118 46 L204 108 L274 38" stroke="#000000" strokeWidth="3" fill="none" />
        <path d="M44 120 L204 108" stroke="#7542E5" strokeWidth="2.5" strokeDasharray="5 4" />
        <rect
          x="28"
          y="104"
          width="32"
          height="32"
          rx="4"
          fill="#0060DF"
          stroke="#000000"
          strokeWidth="2.5"
        />
        <rect
          x="102"
          y="30"
          width="32"
          height="32"
          rx="4"
          fill="#7542E5"
          stroke="#000000"
          strokeWidth="2.5"
        />
        <rect
          x="188"
          y="92"
          width="32"
          height="32"
          rx="4"
          fill="#FF4F5E"
          stroke="#000000"
          strokeWidth="2.5"
        />
        <rect x="258" y="22" width="32" height="32" rx="4" fill="#000000" />
        <circle cx="274" cy="38" r="6" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 160"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="320" height="160" fill="#FFEAED" />
      <rect x="24" y="24" width="176" height="34" rx="2" fill="#000000" />
      <rect x="24" y="68" width="236" height="28" rx="2" fill="#FF4F5E" />
      <rect x="24" y="106" width="132" height="28" rx="2" fill="#0060DF" />
      <circle cx="264" cy="112" r="28" fill="#7542E5" stroke="#000000" strokeWidth="3" />
      <path d="M254 112 H274 M264 102 V122" stroke="#FFFFFF" strokeWidth="3.5" />
    </svg>
  );
}

/* ==========================================================================
 * Default Export: Bilingual Primitives Lab (Zilla Slab + 7-State Boundaries)
 * ========================================================================== */

export default function MozillaProtocolPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [auditing, setAuditing] = React.useState(false);
  const [audited, setAudited] = React.useState(false);
  const [strictShield, setStrictShield] = React.useState(true);
  const [domainVal, setDomainVal] = React.useState("openweb-commons.org");
  const [domainErr, setDomainErr] = React.useState<string | null>(null);
  const [animKey, setAnimKey] = React.useState(0);

  const runAuditDemo = () => {
    setAuditing(true);
    window.setTimeout(() => {
      setAuditing(false);
      setAudited(true);
    }, 450);
  };

  const handleDomainChange = (val: string) => {
    setDomainVal(val);
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(val.trim())) {
      setDomainErr(
        isZh
          ? "请输入合法域名（例如 openweb-commons.org），不含空格或协议头。"
          : "Enter a valid bare hostname (e.g. openweb-commons.org) with no spaces."
      );
    } else {
      setDomainErr(null);
    }
  };

  const triad = [
    { token: "--moz-violet", name: "Protocol Violet", hex: "#7542E5 / #B895FF" },
    { token: "--moz-coral", name: "Firefox Coral", hex: "#FF4F5E / #FF6A75" },
    { token: "--moz-blue", name: "Open-Web Blue", hex: "#0060DF / #45A1FF" },
    {
      token: "--moz-highlight-bg",
      name: isZh ? "反白黑条" : "Slab Strip",
      hex: "#000000 / #F9F9FA",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-canvas)",
        color: "var(--moz-ink)",
        fontFamily: "var(--moz-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-8 sm:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header with Zilla Slab Highlight Strip */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            <OpenWebCommonsMark className="mt-1 h-9 w-9" />
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <MozTag tone="violet">TN-BRAND-096</MozTag>
                <MozTag tone="coral">ZILLA SLAB</MozTag>
                <MozTag tone="blue">4PX HARD EDGE</MozTag>
              </div>
              <h1 className="moz-slab-heading text-2xl font-bold sm:text-3xl">
                <MozSlabStrip key={animKey} className="moz-strip-slide">
                  {isZh ? "Mozilla Protocol 原语实验室" : "Mozilla Protocol Primitives Lab"}
                </MozSlabStrip>
              </h1>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "高性格粗衬线标题 · 电光紫 / 珊瑚红 / 开放网络蓝 · 锐利 4px 硬边出版卡片"
                  : "Expressive slab-serif typography · Protocol Violet / Coral / Open-Web Blue · Sharp 4px editorial cards"}
              </p>
            </div>
          </div>

          <MozButton
            variant="secondary"
            size="sm"
            onClick={() => {
              setAnimKey((k) => k + 1);
              setAudited(false);
            }}
          >
            <MozIcon icon={RotateCcw} size="xs" />
            {isZh ? "重播条幅动效" : "Replay Strip"}
          </MozButton>
        </div>

        {/* Protocol Triad Swatches */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {triad.map((item) => (
            <MozCard key={item.token} className="p-3.5">
              <div
                style={{
                  backgroundColor: `var(${item.token})`,
                  borderRadius: "var(--moz-radius-xs)",
                  border: "1px solid var(--moz-border)",
                }}
                className="mb-2.5 h-11 w-full"
              />
              <div className="text-xs font-bold">{item.name}</div>
              <div
                style={{ color: "var(--moz-ink-muted)", fontFamily: "var(--moz-font-mono)" }}
                className="mt-0.5 text-[11px]"
              >
                {item.hex}
              </div>
            </MozCard>
          ))}
        </div>

        {/* 7-State Triad Actions + Validated Fields */}
        <div className="grid gap-5 md:grid-cols-2">
          <MozCard accent="violet" hardShadow className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="moz-slab-heading text-lg font-bold">
                {isZh ? "三原色 4px 动作与七态边界" : "Vibrant Triad & 7-State Actions"}
              </h2>
              <MozTag tone="violet">2PX RULE</MozTag>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <MozButton variant="violet" loading={auditing} onClick={runAuditDemo}>
                <MozIcon icon={audited ? Check : ShieldCheck} size="xs" />
                {auditing
                  ? isZh
                    ? "护盾扫描中…"
                    : "Scanning…"
                  : audited
                    ? isZh
                      ? "护盾已核验"
                      : "Verified"
                    : isZh
                      ? "运行隐私护盾"
                      : "Run Shield Audit"}
              </MozButton>
              <MozButton variant="blue">
                <MozIcon icon={Globe} size="xs" />
                {isZh ? "开放标准" : "Open Standards"}
              </MozButton>
              <MozButton variant="coral">
                <MozIcon icon={ShieldAlert} size="xs" />
                {isZh ? "拦截追踪器" : "Block Trackers"}
              </MozButton>
              <MozButton variant="secondary">
                {isZh ? "阅读宣言" : "Read Charter"}
                <MozIcon icon={ArrowUpRight} size="xs" />
              </MozButton>
              <MozButton variant="danger" size="sm">
                {isZh ? "吊销凭证" : "Revoke"}
              </MozButton>
              <MozButton variant="violet" disabled>
                {isZh ? "禁用态" : "Disabled"}
              </MozButton>
              <MozButton variant="secondary" loading>
                {isZh ? "加载中" : "Loading"}
              </MozButton>
            </div>

            {/* Live Shield Sweep Motion Strip */}
            <div
              style={{
                backgroundColor: "var(--moz-bg-subtle)",
                border: "1px solid var(--moz-border)",
                borderRadius: "var(--moz-radius-sm)",
              }}
              className="space-y-2 p-3"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="flex items-center gap-1.5">
                  <MozIcon icon={Play} size="xs" />
                  {isZh
                    ? "护盾扫描动效轨 (.moz-shield-sweep)"
                    : "Shield Sweep Track (.moz-shield-sweep)"}
                </span>
                <span
                  style={{ color: "var(--moz-violet-ink)", fontFamily: "var(--moz-font-mono)" }}
                >
                  320ms
                </span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--moz-bg-wash)",
                  borderRadius: "var(--moz-radius-xs)",
                }}
                className="relative h-2 w-full overflow-hidden"
              >
                <div
                  style={{ backgroundColor: "var(--moz-violet)" }}
                  className="moz-shield-sweep absolute inset-y-0 w-1/2"
                />
              </div>
              <div className="grid grid-cols-3 gap-2 pt-1">
                <MozSkeleton className="h-3 w-full" />
                <MozSkeleton className="h-3 w-full" />
                <MozSkeleton className="h-3 w-full" />
              </div>
            </div>
          </MozCard>

          {/* Form Validation + Shield Switch */}
          <MozCard accent="blue" className="space-y-4 p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="moz-slab-heading text-lg font-bold">
                {isZh ? "域名审计校验与护盾开关" : "Audit Field Validation & Switches"}
              </h2>
              <MozTag tone="blue">ARIA-INVALID</MozTag>
            </div>

            <MozTextField
              label={
                isZh
                  ? "待审计网站域名（输入非法格式触发告警）"
                  : "Target Audit Domain (try invalid text)"
              }
              value={domainVal}
              onChange={(e) => handleDomainChange(e.target.value)}
              error={domainErr}
              helper={
                isZh
                  ? "实时检测跨站 Cookie、指纹采集与加密货币挖矿脚本。"
                  : "Audits cross-site cookies, fingerprinters, and cryptominers."
              }
            />

            <MozTextField
              label={
                isZh
                  ? "全局隐私控制信号头（禁用只读态）"
                  : "Global Privacy Control Header (disabled)"
              }
              value="Sec-GPC: 1 (Enforced)"
              disabled
              readOnly
            />

            <MozSwitch
              checked={strictShield}
              onChange={setStrictShield}
              label={
                isZh
                  ? "严格模式：阻断全部已知指纹脚本"
                  : "Strict Mode: Block all known fingerprinters"
              }
              description={
                isZh
                  ? "隔离第三方跨站存储并自动剥离 URL 追踪参数。"
                  : "Partitions cross-site storage and strips query tracking parameters."
              }
            />
          </MozCard>
        </div>

        {/* Zilla Slab Highlight Strip Showcase & Clean-Room Zine Plates */}
        <MozCard accent="coral" className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="moz-slab-heading text-lg font-bold">
                {isZh
                  ? "黑底反白条幅与硬边出版插画"
                  : "Black-Highlight Slab Strips & Editorial Plates"}
              </h2>
              <p style={{ color: "var(--moz-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "Protocol 标志性的出版宣言排版组合：Zilla Slab + 实色条幅 + 4px 锐角卡片。"
                  : "Signature Protocol editorial grammar: Zilla Slab display strips paired with sharp 4px illustrated cards."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <MozSlabStrip tone="ink" className="text-xs">
                {isZh ? "公共互联网" : "Public Web"}
              </MozSlabStrip>
              <MozSlabStrip tone="violet" className="text-xs">
                {isZh ? "默认隐私" : "Privacy First"}
              </MozSlabStrip>
              <MozSlabStrip tone="coral" className="text-xs">
                {isZh ? "拒绝追踪" : "Zero Trackers"}
              </MozSlabStrip>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {(
              [
                {
                  variant: "shield" as const,
                  icon: Shield,
                  title: isZh ? "实时护盾雷达" : "Shield Telemetry",
                  accent: "violet" as const,
                },
                {
                  variant: "mesh" as const,
                  icon: Terminal,
                  title: isZh ? "去中心协议网络" : "Open Protocol Mesh",
                  accent: "blue" as const,
                },
                {
                  variant: "manifesto" as const,
                  icon: BookOpen,
                  title: isZh ? "独立出版宣言" : "Civic Zine Press",
                  accent: "coral" as const,
                },
              ] as const
            ).map((card) => (
              <MozCard
                key={card.variant}
                accent={card.accent}
                interactive
                className="overflow-hidden"
              >
                <MozEditorialIllustration variant={card.variant} className="h-28 w-full" />
                <div className="flex items-center justify-between px-3 py-2.5 text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    <MozIcon icon={card.icon} size="xs" />
                    {card.title}
                  </span>
                  <MozIcon icon={EyeOff} size="xs" className="opacity-65" />
                </div>
              </MozCard>
            ))}
          </div>
        </MozCard>
      </div>
    </div>
  );
}
