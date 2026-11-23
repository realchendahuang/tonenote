import {
  AlertCircle,
  Check,
  Compass,
  Cpu,
  Radio,
  RotateCcw,
  ShieldCheck,
  Snowflake,
  Terminal,
  Thermometer,
  Wind,
} from "lucide-react";
import * as React from "react";

export type NraLocale = "zh" | "en";
export type NraIconSize = "xs" | "sm" | "md" | "lg";
export type NraBadgeTone = "frost" | "green" | "amber" | "orange" | "red" | "purple" | "neutral";
export type NraYamlTone =
  | "plain"
  | "frost"
  | "glacier"
  | "green"
  | "amber"
  | "orange"
  | "purple"
  | "muted";

export interface NraYamlToken {
  text: string;
  tone?: NraYamlTone;
}

export interface NraYamlLine {
  tokens: NraYamlToken[];
}

/**
 * Clean-room Svalbard Field Desk polar compass emblem.
 */
export function NraCompassMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="6"
        fill="var(--nra-bg-deep)"
        stroke="var(--nra-rule-strong)"
        strokeWidth="1.4"
      />
      <circle
        cx="18"
        cy="18"
        r="10.5"
        stroke="var(--nra-frost)"
        strokeWidth="1.3"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M18 6.5L21.2 18L18 29.5L14.8 18L18 6.5Z"
        fill="var(--nra-frost-soft)"
        stroke="var(--nra-frost)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M18 6.5L21.2 18H14.8L18 6.5Z" fill="var(--nra-frost)" fillOpacity="0.82" />
      <circle
        cx="18"
        cy="18"
        r="2"
        fill="var(--nra-bg-deep)"
        stroke="var(--nra-aurora-green)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

const NRA_ICON_SPEC: Record<NraIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function NraIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NraIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NRA_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function NraLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`nra-mono inline-flex items-center gap-2 text-xs text-[var(--nra-frost-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`nra-beacon-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.2"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface NraButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "frost" | "fjord" | "green" | "danger" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function NraButton({
  variant = "frost",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: NraButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<NraButtonProps["variant"]>, string> = {
    frost:
      "border border-[var(--nra-frost-fill)] bg-[var(--nra-frost-fill)] text-[var(--nra-on-frost)] hover:opacity-90 active:scale-[0.99]",
    fjord:
      "border border-[var(--nra-fjord-fill)] bg-[var(--nra-fjord-fill)] text-[var(--nra-on-fjord)] hover:opacity-90 active:scale-[0.99]",
    green:
      "border border-[var(--nra-aurora-green-fill)] bg-[var(--nra-aurora-green-fill)] text-[var(--nra-on-green)] hover:opacity-90 active:scale-[0.99]",
    danger:
      "border border-[var(--nra-aurora-red-fill)] bg-[var(--nra-aurora-red-fill)] text-[var(--nra-on-red)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)] text-[var(--nra-ink)] hover:border-[var(--nra-frost)] hover:text-[var(--nra-frost-text)]",
    outline:
      "border border-[var(--nra-rule-strong)] bg-transparent text-[var(--nra-ink)] hover:border-[var(--nra-frost)] hover:text-[var(--nra-frost-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--nra-radius-ctrl)" }}
      className={[
        "nra-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NraLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function NraBadge({
  tone = "frost",
  children,
  className = "",
}: {
  tone?: NraBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<NraBadgeTone, string> = {
    frost: "border-[var(--nra-frost)]/40 bg-[var(--nra-frost-soft)] text-[var(--nra-frost-text)]",
    green:
      "border-[var(--nra-aurora-green)]/40 bg-[var(--nra-aurora-green-soft)] text-[var(--nra-aurora-green-text)]",
    amber:
      "border-[var(--nra-aurora-amber)]/45 bg-[var(--nra-aurora-amber-soft)] text-[var(--nra-aurora-amber-text)]",
    orange:
      "border-[var(--nra-aurora-orange)]/45 bg-[var(--nra-aurora-orange-soft)] text-[var(--nra-aurora-orange-text)]",
    red: "border-[var(--nra-aurora-red)]/45 bg-[var(--nra-aurora-red-soft)] text-[var(--nra-aurora-red-text)]",
    purple:
      "border-[var(--nra-aurora-purple)]/45 bg-[var(--nra-aurora-purple-soft)] text-[var(--nra-aurora-purple-text)]",
    neutral:
      "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)] text-[var(--nra-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--nra-radius-pill)" }}
      className={`nra-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface NraInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function NraInput({ label, hint, error, id, className = "", ...props }: NraInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--nra-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--nra-radius-ctrl)" }}
        className={[
          "nra-transition h-10 w-full border px-3 text-sm text-[var(--nra-ink)] placeholder:text-[var(--nra-ink-muted)]",
          error
            ? "border-[var(--nra-aurora-red)] bg-[var(--nra-aurora-red-soft)]"
            : "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-deep)] hover:border-[var(--nra-frost)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--nra-aurora-red-text)]"
        >
          <NraIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--nra-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function NraToggle({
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
    <div className="flex min-w-0 items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--nra-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--nra-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--nra-radius-pill)" }}
        className={[
          "nra-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--nra-frost-fill)] bg-[var(--nra-frost-fill)]"
            : "border-[var(--nra-rule-strong)] bg-[var(--nra-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--nra-radius-pill)" }}
          className={[
            "nra-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--nra-on-frost)]"
              : "translate-x-0.5 bg-[var(--nra-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function NraTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderRadius: "var(--nra-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--nra-radius-ctrl)" }}
            className={[
              "nra-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--nra-bg-surface)] text-[var(--nra-frost-text)] ring-1 ring-[var(--nra-frost)]/45"
                : "text-[var(--nra-ink-sub)] hover:text-[var(--nra-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nra-frost)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const NRA_YAML_TONE_CLASS: Record<NraYamlTone, string> = {
  plain: "text-[var(--nra-ink)]",
  frost: "text-[var(--nra-frost-text)]",
  glacier: "text-[var(--nra-glacier-text)]",
  green: "text-[var(--nra-aurora-green-text)]",
  amber: "text-[var(--nra-aurora-amber-text)]",
  orange: "text-[var(--nra-aurora-orange-text)]",
  purple: "text-[var(--nra-aurora-purple-text)]",
  muted: "text-[var(--nra-ink-muted)]",
};

export function NraYamlWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: NraYamlLine[];
}) {
  return (
    <div className="nra-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <NraIcon icon={Terminal} size="xs" className="text-[var(--nra-frost-text)]" />
          <span className="nra-mono truncate text-xs font-medium text-[var(--nra-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="nra-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--nra-frost-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="nra-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--nra-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={NRA_YAML_TONE_CLASS[tok.tone ?? "plain"]}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const SWATCH_FAMILIES = [
  {
    id: "surfaces",
    zh: "Polar Night / Snow Storm 表面阶梯",
    en: "Polar Night & Snow Storm Surfaces",
    items: [
      { token: "--nra-bg-deep", label: "Deep Well" },
      { token: "--nra-bg", label: "Canvas Base" },
      { token: "--nra-bg-surface", label: "Card Surface" },
      { token: "--nra-bg-elevated", label: "Elevated Track" },
    ],
  },
  {
    id: "accents",
    zh: "Frost 冰川焦点与 Aurora 极光语义",
    en: "Frost Focus & Aurora Semantics",
    items: [
      { token: "--nra-frost", label: "Frost Nord8" },
      { token: "--nra-fjord", label: "Fjord Nord10" },
      { token: "--nra-aurora-green", label: "Aurora Green" },
      { token: "--nra-aurora-amber", label: "Aurora Amber" },
      { token: "--nra-aurora-orange", label: "Aurora Orange" },
      { token: "--nra-aurora-red", label: "Aurora Red" },
      { token: "--nra-aurora-purple", label: "Aurora Purple" },
    ],
  },
];

export default function NordArcticPrimitives({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [simLoading, setSimLoading] = React.useState(false);
  const [lowPower, setLowPower] = React.useState(true);
  const [stationCode, setStationCode] = React.useState("SVB-78N");
  const [codeError, setCodeError] = React.useState("");
  const [driftKey, setDriftKey] = React.useState(0);

  const handleValidateCode = (val: string) => {
    setStationCode(val);
    if (!/^SVB-[A-Z0-9]{2,}$/i.test(val.trim())) {
      setCodeError(
        isZh
          ? "站点编号须符合 SVB- 前缀格式（如 SVB-78N）。"
          : "Station code must start with SVB- (e.g. SVB-78N)."
      );
    } else {
      setCodeError("");
    }
  };

  const triggerSync = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 700);
  };

  const SAMPLE_YAML: NraYamlLine[] = [
    { tokens: [{ text: "# tinted-theming Base16 Nord Arctic mapping", tone: "muted" }] },
    {
      tokens: [
        { text: "scheme", tone: "frost" },
        { text: ": ", tone: "muted" },
        { text: '"Nord Arctic"', tone: "green" },
      ],
    },
    {
      tokens: [
        { text: "base00", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"2E3440"', tone: "amber" },
        { text: "  # Polar Night 0", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "base0D", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"88C0D0"', tone: "frost" },
        { text: "  # Frost Cyan", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "base0B", tone: "glacier" },
        { text: ": ", tone: "muted" },
        { text: '"A3BE8C"', tone: "green" },
        { text: "  # Aurora Sage", tone: "muted" },
      ],
    },
  ];

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* Header */}
        <header className="nra-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <NraCompassMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="nra-display text-xl font-bold text-[var(--nra-ink)]">
                  {isZh ? "北欧极地原语实验室" : "Nord Arctic Primitives Lab"}
                </h1>
                <NraBadge tone="frost">TN-BRAND-117</NraBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--nra-ink-sub)]">
                {isZh
                  ? "Polar Night 深极夜与 Snow Storm 浅风雪双极性 Token、七态控件与 1.5px 极简气象图标。"
                  : "Dual-mode Polar Night & Snow Storm tokens, 7-state boundaries, and 1.5px meteorological iconography."}
              </p>
            </div>
          </div>
          <NraTabs
            value={activeTab}
            onChange={setActiveTab}
            items={[
              { id: "palette", label: isZh ? "色板体系" : "Palette" },
              { id: "controls", label: isZh ? "七态控件" : "Controls" },
              { id: "motion", label: isZh ? "图标与动效" : "Icons & Motion" },
            ]}
          />
        </header>

        {activeTab === "palette" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="nra-card min-w-0 space-y-5 p-5 lg:col-span-7">
              {SWATCH_FAMILIES.map((fam) => (
                <div key={fam.id} className="space-y-2.5">
                  <h2 className="nra-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--nra-frost-text)]">
                    {isZh ? fam.zh : fam.en}
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {fam.items.map((sw) => (
                      <div
                        key={sw.token}
                        style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                        className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-2.5"
                      >
                        <div
                          style={{
                            backgroundColor: `var(${sw.token})`,
                            borderRadius: "var(--nra-radius-ctrl)",
                          }}
                          className="h-9 w-full border border-[var(--nra-rule-strong)]"
                        />
                        <div className="mt-2 truncate text-xs font-medium text-[var(--nra-ink)]">
                          {sw.label}
                        </div>
                        <div className="nra-mono truncate text-[10.5px] text-[var(--nra-ink-muted)]">
                          {sw.token}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="min-w-0 space-y-4 lg:col-span-5">
              <NraYamlWindow filename="nord-arctic.yaml" tag="BASE16" lines={SAMPLE_YAML} />
              <div className="nra-card space-y-2.5 p-4">
                <div className="nra-mono text-[11px] uppercase tracking-[0.1em] text-[var(--nra-ink-muted)]">
                  {isZh ? "Aurora 语义胶囊" : "Aurora Semantic Pills"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <NraBadge tone="frost">{isZh ? "冰霜激活" : "Frost Active"}</NraBadge>
                  <NraBadge tone="green">{isZh ? "传感正常" : "Nominal"}</NraBadge>
                  <NraBadge tone="amber">{isZh ? "风速警戒" : "Wind Watch"}</NraBadge>
                  <NraBadge tone="orange">{isZh ? "热漂移" : "Thermal Drift"}</NraBadge>
                  <NraBadge tone="red">{isZh ? "暴雪阻断" : "Blizzard Alert"}</NraBadge>
                  <NraBadge tone="purple">{isZh ? "电离层峰" : "Ionosphere"}</NraBadge>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {activeTab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="nra-card min-w-0 space-y-4 p-5">
              <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                {isZh ? "动作按钮与加载态" : "Action Buttons & Loading States"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <NraButton variant="frost" onClick={triggerSync} loading={simLoading}>
                  <NraIcon icon={Radio} size="xs" />
                  {isZh ? "同步观测站" : "Sync Station"}
                </NraButton>
                <NraButton variant="fjord">{isZh ? "导出 Base16" : "Export Base16"}</NraButton>
                <NraButton variant="green">
                  <NraIcon icon={Check} size="xs" />
                  {isZh ? "校准确认" : "Verify"}
                </NraButton>
                <NraButton variant="surface">{isZh ? "次级面板" : "Surface"}</NraButton>
                <NraButton variant="outline">{isZh ? "细线描边" : "Outline"}</NraButton>
                <NraButton variant="danger">{isZh ? "中断链路" : "Abort Link"}</NraButton>
                <NraButton variant="frost" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </NraButton>
              </div>
              <div className="border-t border-[var(--nra-rule)] pt-4">
                <NraToggle
                  checked={lowPower}
                  onChange={setLowPower}
                  label={isZh ? "极夜低功耗休眠采样" : "Polar-Night Low-Power Sampling"}
                  description={
                    isZh
                      ? "在 -25°C 以下自动将采样周期拉长至 15 分钟以保护蓄电池。"
                      : "Automatically spaces readings to 15-minute intervals below -25°C."
                  }
                />
              </div>
            </section>

            <section className="nra-card min-w-0 space-y-4 p-5">
              <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                {isZh ? "表单校验与无障碍报错" : "Validated Input & Error Boundary"}
              </h2>
              <NraInput
                label={
                  isZh ? "观测站编号（可编辑触发校验）" : "Station Identifier (Edit to Test Error)"
                }
                value={stationCode}
                onChange={(e) => handleValidateCode(e.target.value)}
                error={codeError}
                hint={
                  isZh
                    ? "输入非 SVB- 前缀文本即可预览 aria-invalid 与 Aurora 红报错态。"
                    : "Clear or remove the SVB- prefix to preview aria-invalid and Aurora Red alert state."
                }
              />
              <div className="flex flex-wrap gap-2">
                <NraButton
                  size="sm"
                  variant="surface"
                  onClick={() => handleValidateCode("INVALID")}
                >
                  {isZh ? "触发错误态" : "Trigger Error"}
                </NraButton>
                <NraButton
                  size="sm"
                  variant="outline"
                  onClick={() => handleValidateCode("SVB-78N")}
                >
                  <NraIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效值" : "Restore Valid"}
                </NraButton>
              </div>
            </section>
          </div>
        ) : null}

        {activeTab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="nra-card min-w-0 space-y-4 p-5">
              <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                {isZh ? "1.5px 极地气象图标矩阵" : "1.5px Meteorological Icon Matrix"}
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Snowflake, label: "Frost" },
                  { icon: Compass, label: "Bearing" },
                  { icon: Thermometer, label: "Temp" },
                  { icon: Wind, label: "Katabatic" },
                  { icon: Radio, label: "HF Radio" },
                  { icon: ShieldCheck, label: "Nominal" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-3"
                  >
                    <NraIcon icon={item.icon} size="md" className="text-[var(--nra-frost-text)]" />
                    <span className="nra-mono text-[10.5px] text-[var(--nra-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="nra-card min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="nra-display text-base font-semibold text-[var(--nra-ink)]">
                  {isZh ? "零回弹冰面缓移演示" : "Glacial Glide Motion Lab"}
                </h2>
                <NraButton size="sm" variant="surface" onClick={() => setDriftKey((k) => k + 1)}>
                  <NraIcon icon={Cpu} size="xs" />
                  {isZh ? "重播落定" : "Replay Settle"}
                </NraButton>
              </div>
              <div
                key={driftKey}
                className="nra-frost-settle nra-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--nra-ink)]">
                    {isZh ? "360ms 极地静谧落定曲线" : "360ms Critically Damped Arctic Settle"}
                  </div>
                  <p className="nra-mono mt-1 text-xs text-[var(--nra-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <NraLoader size="sm" label={isZh ? "同步中" : "Sync"} />
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
