import {
  AlertCircle,
  Check,
  CloudRain,
  Droplets,
  FileCode2,
  Leaf,
  RotateCcw,
  Sprout,
  Sun,
  Trees,
} from "lucide-react";
import * as React from "react";

export type EvfLocale = "zh" | "en";
export type EvfIconSize = "xs" | "sm" | "md" | "lg";
export type EvfBadgeTone =
  | "sage"
  | "aqua"
  | "blue"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "neutral";
export type EvfYamlTone =
  | "plain"
  | "sage"
  | "aqua"
  | "blue"
  | "yellow"
  | "orange"
  | "red"
  | "purple"
  | "muted";

export interface EvfYamlToken {
  text: string;
  tone?: EvfYamlTone;
}

export interface EvfYamlLine {
  tokens: EvfYamlToken[];
}

/**
 * Clean-room Bryophyte Field Herbarium pressed-fern emblem.
 */
export function EvfHerbariumMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="var(--evf-bg-deep)"
        stroke="var(--evf-rule-strong)"
        strokeWidth="1.4"
      />
      <path d="M18 28V9" stroke="var(--evf-ink)" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M18 23C13 22 10 19 8.5 16C12.5 16.5 15.5 18.5 18 20.5Z" fill="var(--evf-sage)" />
      <path
        d="M18 17.5C13.8 16.5 11.2 14 10 11.5C13.5 12 16 13.8 18 15.5Z"
        fill="var(--evf-aqua)"
      />
      <path d="M18 22C23 21 26 18 27.5 15C23.5 15.5 20.5 17.5 18 19.5Z" fill="var(--evf-aqua)" />
      <path
        d="M18 16.5C22.2 15.5 24.8 13 26 10.5C22.5 11 20 12.8 18 14.5Z"
        fill="var(--evf-sage)"
      />
      <circle cx="18" cy="8.5" r="2" fill="var(--evf-yellow)" />
    </svg>
  );
}

const EVF_ICON_SPEC: Record<EvfIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function EvfIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: EvfIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = EVF_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function EvfLoader({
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
      className={`evf-mono inline-flex items-center gap-2 text-xs text-[var(--evf-sage-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`evf-dew-spin shrink-0 ${dim}`}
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

export interface EvfButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "sage" | "aqua" | "yellow" | "danger" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function EvfButton({
  variant = "sage",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: EvfButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<EvfButtonProps["variant"]>, string> = {
    sage: "border border-[var(--evf-sage-fill)] bg-[var(--evf-sage-fill)] text-[var(--evf-on-sage)] hover:opacity-90 active:scale-[0.99]",
    aqua: "border border-[var(--evf-aqua-fill)] bg-[var(--evf-aqua-fill)] text-[var(--evf-on-aqua)] hover:opacity-90 active:scale-[0.99]",
    yellow:
      "border border-[var(--evf-yellow-fill)] bg-[var(--evf-yellow-fill)] text-[var(--evf-on-yellow)] hover:opacity-90 active:scale-[0.99]",
    danger:
      "border border-[var(--evf-red-fill)] bg-[var(--evf-red-fill)] text-[var(--evf-on-red)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)] text-[var(--evf-ink)] hover:border-[var(--evf-sage)] hover:text-[var(--evf-sage-text)]",
    outline:
      "border border-[var(--evf-rule-strong)] bg-transparent text-[var(--evf-ink)] hover:border-[var(--evf-sage)] hover:text-[var(--evf-sage-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--evf-radius-ctrl)" }}
      className={[
        "evf-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <EvfLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function EvfBadge({
  tone = "sage",
  children,
  className = "",
}: {
  tone?: EvfBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<EvfBadgeTone, string> = {
    sage: "border-[var(--evf-sage)]/45 bg-[var(--evf-sage-soft)] text-[var(--evf-sage-text)]",
    aqua: "border-[var(--evf-aqua)]/45 bg-[var(--evf-aqua-soft)] text-[var(--evf-aqua-text)]",
    blue: "border-[var(--evf-blue)]/45 bg-[var(--evf-blue-soft)] text-[var(--evf-blue-text)]",
    yellow:
      "border-[var(--evf-yellow)]/45 bg-[var(--evf-yellow-soft)] text-[var(--evf-yellow-text)]",
    orange:
      "border-[var(--evf-orange)]/45 bg-[var(--evf-orange-soft)] text-[var(--evf-orange-text)]",
    red: "border-[var(--evf-red)]/45 bg-[var(--evf-red-soft)] text-[var(--evf-red-text)]",
    purple:
      "border-[var(--evf-purple)]/45 bg-[var(--evf-purple-soft)] text-[var(--evf-purple-text)]",
    neutral:
      "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)] text-[var(--evf-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--evf-radius-pill)" }}
      className={`evf-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface EvfInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function EvfInput({ label, hint, error, id, className = "", ...props }: EvfInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--evf-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--evf-radius-ctrl)" }}
        className={[
          "evf-transition h-10 w-full border px-3 text-sm text-[var(--evf-ink)] placeholder:text-[var(--evf-ink-muted)]",
          error
            ? "border-[var(--evf-red)] bg-[var(--evf-red-soft)]"
            : "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-deep)] hover:border-[var(--evf-sage)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--evf-red-text)]"
        >
          <EvfIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--evf-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function EvfToggle({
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
        <div className="text-sm font-medium text-[var(--evf-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--evf-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--evf-radius-pill)" }}
        className={[
          "evf-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--evf-sage-fill)] bg-[var(--evf-sage-fill)]"
            : "border-[var(--evf-rule-strong)] bg-[var(--evf-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--evf-radius-pill)" }}
          className={[
            "evf-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--evf-on-sage)]"
              : "translate-x-0.5 bg-[var(--evf-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function EvfTabs<T extends string>({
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
      style={{ borderRadius: "var(--evf-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--evf-radius-ctrl)" }}
            className={[
              "evf-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--evf-bg-surface)] text-[var(--evf-sage-text)] ring-1 ring-[var(--evf-sage)]/45"
                : "text-[var(--evf-ink-sub)] hover:text-[var(--evf-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const EVF_YAML_TONE: Record<EvfYamlTone, string> = {
  plain: "text-[var(--evf-ink)]",
  sage: "text-[var(--evf-sage-text)]",
  aqua: "text-[var(--evf-aqua-text)]",
  blue: "text-[var(--evf-blue-text)]",
  yellow: "text-[var(--evf-yellow-text)]",
  orange: "text-[var(--evf-orange-text)]",
  red: "text-[var(--evf-red-text)]",
  purple: "text-[var(--evf-purple-text)]",
  muted: "text-[var(--evf-ink-muted)]",
};

export function EvfYamlWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: EvfYamlLine[];
}) {
  return (
    <div className="evf-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--evf-rule)] bg-[var(--evf-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <EvfIcon icon={FileCode2} size="xs" className="text-[var(--evf-sage-text)]" />
          <span className="evf-mono truncate text-xs font-medium text-[var(--evf-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="evf-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--evf-sage-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="evf-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--evf-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={EVF_YAML_TONE[tok.tone ?? "plain"]}>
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

export default function EverforestMossPrimitives({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [loading, setLoading] = React.useState(false);
  const [softContrast, setSoftContrast] = React.useState(true);
  const [voucherCode, setVoucherCode] = React.useState("BRY-104");
  const [voucherError, setVoucherError] = React.useState("");
  const [replayKey, setReplayKey] = React.useState(0);

  const checkVoucher = (val: string) => {
    setVoucherCode(val);
    if (!/^BRY-[0-9]{3,}$/i.test(val.trim())) {
      setVoucherError(
        isZh
          ? "标本编号须符合 BRY- 加三位数字格式（如 BRY-104）。"
          : "Accession code must match BRY- followed by 3+ digits (e.g. BRY-104)."
      );
    } else {
      setVoucherError("");
    }
  };

  const runSave = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  };

  const SWATCHES = [
    { token: "--evf-bg", label: "Canvas" },
    { token: "--evf-bg-surface", label: "Surface" },
    { token: "--evf-bg-elevated", label: "Elevated" },
    { token: "--evf-sage", label: "Sage" },
    { token: "--evf-aqua", label: "Aqua" },
    { token: "--evf-blue", label: "Stream" },
    { token: "--evf-yellow", label: "Amber" },
    { token: "--evf-orange", label: "Bark" },
    { token: "--evf-red", label: "Terracotta" },
  ];

  const YAML_LINES: EvfYamlLine[] = [
    { tokens: [{ text: "# everforest-moss.yaml · Base16 botanical tokens", tone: "muted" }] },
    {
      tokens: [
        { text: "scheme", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: '"Everforest Moss"', tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "dark_bg", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#2D353B"', tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "light_bg", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#FDF6E3"', tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "accent", tone: "blue" },
        { text: ": ", tone: "muted" },
        { text: '"#A7C080"', tone: "sage" },
        { text: "  # sage", tone: "muted" },
      ],
    },
  ];

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="evf-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <EvfHerbariumMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="evf-display text-xl font-semibold text-[var(--evf-ink)]">
                  {isZh ? "常青苔林原语实验室" : "Everforest Moss Primitives Lab"}
                </h1>
                <EvfBadge tone="sage">TN-BRAND-119</EvfBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--evf-ink-sub)]">
                {isZh
                  ? "炭松暖暗与软羊皮纸双极性色阶、七态护眼控件与 1.6px 植物志图标。"
                  : "Warm charcoal-pine & soft parchment tokens, 7-state accessible controls, and 1.6px botanical icons."}
              </p>
            </div>
          </div>
          <EvfTabs
            value={tab}
            onChange={setTab}
            items={[
              { id: "palette", label: isZh ? "林地色板" : "Palette" },
              { id: "controls", label: isZh ? "七态控件" : "Controls" },
              { id: "motion", label: isZh ? "图标与动效" : "Motion" },
            ]}
          />
        </header>

        {tab === "palette" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="evf-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "林地与羊皮纸九阶色板" : "Canopy & Parchment Swatches"}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                    className="min-w-0 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-2.5"
                  >
                    <div
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderRadius: "var(--evf-radius-ctrl)",
                      }}
                      className="h-9 w-full border border-[var(--evf-rule-strong)]"
                    />
                    <div className="mt-2 truncate text-xs font-medium text-[var(--evf-ink)]">
                      {sw.label}
                    </div>
                    <div className="evf-mono truncate text-[10.5px] text-[var(--evf-ink-muted)]">
                      {sw.token}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="min-w-0 space-y-4 lg:col-span-5">
              <EvfYamlWindow filename="everforest-moss.yaml" tag="BASE16" lines={YAML_LINES} />
              <div className="evf-card space-y-2.5 p-4">
                <div className="evf-mono text-[11px] uppercase tracking-[0.1em] text-[var(--evf-ink-muted)]">
                  {isZh ? "林地语义徽章" : "Forest Semantic Badges"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <EvfBadge tone="sage">{isZh ? "苔原稳态" : "Sage Healthy"}</EvfBadge>
                  <EvfBadge tone="aqua">{isZh ? "林泉高湿" : "Aqua Moist"}</EvfBadge>
                  <EvfBadge tone="blue">{isZh ? "溪流标本" : "Riparian"}</EvfBadge>
                  <EvfBadge tone="yellow">{isZh ? "枯叶标注" : "Amber Note"}</EvfBadge>
                  <EvfBadge tone="orange">{isZh ? "孢子期" : "Spore Stage"}</EvfBadge>
                  <EvfBadge tone="red">{isZh ? "干旱警示" : "Arid Alert"}</EvfBadge>
                  <EvfBadge tone="purple">{isZh ? "珍稀种" : "Rare Taxon"}</EvfBadge>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="evf-card min-w-0 space-y-4 p-5">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "护眼按钮与加载态" : "Eye-Comfort Buttons & States"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <EvfButton variant="sage" loading={loading} onClick={runSave}>
                  <EvfIcon icon={Leaf} size="xs" />
                  {isZh ? "归档标本" : "Archive"}
                </EvfButton>
                <EvfButton variant="aqua">{isZh ? "湿度校准" : "Calibrate"}</EvfButton>
                <EvfButton variant="yellow">{isZh ? "加注标签" : "Annotate"}</EvfButton>
                <EvfButton variant="surface">{isZh ? "次级表面" : "Surface"}</EvfButton>
                <EvfButton variant="outline">{isZh ? "描边" : "Outline"}</EvfButton>
                <EvfButton variant="danger">{isZh ? "移出样本" : "Discard"}</EvfButton>
                <EvfButton variant="sage" disabled>
                  {isZh ? "禁用" : "Disabled"}
                </EvfButton>
              </div>
              <div className="border-t border-[var(--evf-rule)] pt-4">
                <EvfToggle
                  checked={softContrast}
                  onChange={setSoftContrast}
                  label={isZh ? "柔和低眩光长读模式" : "Soft Low-Glare Reading Mode"}
                  description={
                    isZh
                      ? "优先保持暖羊皮纸与暖米字阶，避免深夜纯白刺眼。"
                      : "Maintains warm cream inks and soft moss borders for multi-hour reading."
                  }
                />
              </div>
            </section>

            <section className="evf-card min-w-0 space-y-4 p-5">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "标本编号实时校验" : "Accession Code Validation"}
              </h2>
              <EvfInput
                label={isZh ? "馆藏编号（编辑触发赤陶告警）" : "Accession ID (Edit to Test Error)"}
                value={voucherCode}
                onChange={(e) => checkVoucher(e.target.value)}
                error={voucherError}
                hint={
                  isZh
                    ? "输入非 BRY- 数字编号即可预览 aria-invalid 与赤陶红报错。"
                    : "Remove the BRY- prefix to preview accessible Terracotta error alert."
                }
              />
              <div className="flex flex-wrap gap-2">
                <EvfButton size="sm" variant="surface" onClick={() => checkVoucher("BAD")}>
                  {isZh ? "触发报错" : "Trigger Error"}
                </EvfButton>
                <EvfButton size="sm" variant="outline" onClick={() => checkVoucher("BRY-104")}>
                  <EvfIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效编号" : "Restore Valid"}
                </EvfButton>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="evf-card min-w-0 space-y-4 p-5">
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "1.6px 植物志图标组" : "1.6px Botanical Icon Suite"}
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Leaf, label: "Frond" },
                  { icon: Sprout, label: "Moss" },
                  { icon: Trees, label: "Canopy" },
                  { icon: Droplets, label: "Dew" },
                  { icon: CloudRain, label: "Mist" },
                  { icon: Sun, label: "Dappled" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-3"
                  >
                    <EvfIcon icon={item.icon} size="md" className="text-[var(--evf-sage-text)]" />
                    <span className="evf-mono text-[10.5px] text-[var(--evf-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="evf-card min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "林荫落叶缓停演示" : "Canopy Settle Motion Lab"}
                </h2>
                <EvfButton size="sm" variant="surface" onClick={() => setReplayKey((k) => k + 1)}>
                  <EvfIcon icon={Check} size="xs" />
                  {isZh ? "重播" : "Replay"}
                </EvfButton>
              </div>
              <div
                key={replayKey}
                className="evf-canopy-settle evf-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--evf-ink)]">
                    {isZh ? "380ms 林地柔缓落定" : "380ms Unhurried Canopy Settle"}
                  </div>
                  <p className="evf-mono mt-1 text-xs text-[var(--evf-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <EvfLoader size="sm" label={isZh ? "压制标本" : "Pressing"} />
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
