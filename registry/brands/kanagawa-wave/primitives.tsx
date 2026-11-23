import {
  AlertCircle,
  Brush,
  Check,
  Code2,
  Compass,
  Layers,
  Palette,
  RotateCcw,
  ScrollText,
  Waves,
} from "lucide-react";
import * as React from "react";

export type KnwLocale = "zh" | "en";
export type KnwIconSize = "xs" | "sm" | "md" | "lg";
export type KnwBadgeTone = "wave" | "spring" | "carp" | "red" | "green" | "violet" | "neutral";
export type KnwLuaTone =
  | "plain"
  | "wave"
  | "spring"
  | "carp"
  | "red"
  | "green"
  | "violet"
  | "muted";

export interface KnwLuaToken {
  text: string;
  tone?: KnwLuaTone;
}

export interface KnwLuaLine {
  tokens: KnwLuaToken[];
}

/**
 * Clean-room Fugaku Wave Studio indigo crest & vermilion hanko emblem.
 */
export function KnwWaveMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="4"
        fill="var(--knw-bg-deep)"
        stroke="var(--knw-rule-strong)"
        strokeWidth="1.4"
      />
      <circle cx="25.5" cy="11" r="3" fill="var(--knw-carp)" />
      <path
        d="M5 27C10 17 16 13 22 14.5C24.5 15 25.5 17 24 18.5C22 16.8 19.2 17.5 17.6 19.6C16.2 21.5 18.4 24 22.8 24.5C26 24.9 28.8 24 31 24.8V29H5V27Z"
        fill="var(--knw-wave-soft)"
        stroke="var(--knw-wave)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="6.5" y="6.5" width="6" height="6" rx="1" fill="var(--knw-red-fill)" />
    </svg>
  );
}

const KNW_ICON_SPEC: Record<KnwIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function KnwIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KnwIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = KNW_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function KnwLoader({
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
      className={`knw-mono inline-flex items-center gap-2 text-xs text-[var(--knw-wave-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`knw-seal-spin shrink-0 ${dim}`}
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

export interface KnwButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "wave" | "carp" | "hanko" | "green" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function KnwButton({
  variant = "wave",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: KnwButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<KnwButtonProps["variant"]>, string> = {
    wave: "border border-[var(--knw-wave-fill)] bg-[var(--knw-wave-fill)] text-[var(--knw-on-wave)] hover:opacity-90 active:scale-[0.99]",
    carp: "border border-[var(--knw-carp-fill)] bg-[var(--knw-carp-fill)] text-[var(--knw-on-carp)] hover:opacity-90 active:scale-[0.99]",
    hanko:
      "border border-[var(--knw-red-fill)] bg-[var(--knw-red-fill)] text-[var(--knw-on-red)] hover:opacity-90 active:scale-[0.99]",
    green:
      "border border-[var(--knw-green-fill)] bg-[var(--knw-green-fill)] text-[var(--knw-on-green)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)] text-[var(--knw-ink)] hover:border-[var(--knw-wave)] hover:text-[var(--knw-wave-text)]",
    outline:
      "border border-[var(--knw-rule-strong)] bg-transparent text-[var(--knw-ink)] hover:border-[var(--knw-wave)] hover:text-[var(--knw-wave-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--knw-radius-ctrl)" }}
      className={[
        "knw-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <KnwLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function KnwBadge({
  tone = "wave",
  children,
  className = "",
}: {
  tone?: KnwBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<KnwBadgeTone, string> = {
    wave: "border-[var(--knw-wave)]/45 bg-[var(--knw-wave-soft)] text-[var(--knw-wave-text)]",
    spring:
      "border-[var(--knw-spring-blue)]/45 bg-[var(--knw-spring-blue-soft)] text-[var(--knw-spring-blue-text)]",
    carp: "border-[var(--knw-carp)]/45 bg-[var(--knw-carp-soft)] text-[var(--knw-carp-text)]",
    red: "border-[var(--knw-red)]/45 bg-[var(--knw-red-soft)] text-[var(--knw-red-text)]",
    green: "border-[var(--knw-green)]/45 bg-[var(--knw-green-soft)] text-[var(--knw-green-text)]",
    violet:
      "border-[var(--knw-violet)]/45 bg-[var(--knw-violet-soft)] text-[var(--knw-violet-text)]",
    neutral:
      "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)] text-[var(--knw-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--knw-radius-pill)" }}
      className={`knw-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface KnwInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function KnwInput({ label, hint, error, id, className = "", ...props }: KnwInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--knw-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--knw-radius-ctrl)" }}
        className={[
          "knw-transition h-10 w-full border px-3 text-sm text-[var(--knw-ink)] placeholder:text-[var(--knw-ink-muted)]",
          error
            ? "border-[var(--knw-red)] bg-[var(--knw-red-soft)]"
            : "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-deep)] hover:border-[var(--knw-wave)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--knw-red-text)]"
        >
          <KnwIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--knw-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function KnwToggle({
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
        <div className="text-sm font-medium text-[var(--knw-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--knw-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--knw-radius-pill)" }}
        className={[
          "knw-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--knw-wave-fill)] bg-[var(--knw-wave-fill)]"
            : "border-[var(--knw-rule-strong)] bg-[var(--knw-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--knw-radius-pill)" }}
          className={[
            "knw-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--knw-on-wave)]"
              : "translate-x-0.5 bg-[var(--knw-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function KnwTabs<T extends string>({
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
      style={{ borderRadius: "var(--knw-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] p-1"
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
            style={{ borderRadius: "var(--knw-radius-ctrl)" }}
            className={[
              "knw-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--knw-bg-surface)] text-[var(--knw-wave-text)] ring-1 ring-[var(--knw-wave)]/45"
                : "text-[var(--knw-ink-sub)] hover:text-[var(--knw-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--knw-wave)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const KNW_LUA_TONE: Record<KnwLuaTone, string> = {
  plain: "text-[var(--knw-ink)]",
  wave: "text-[var(--knw-wave-text)]",
  spring: "text-[var(--knw-spring-blue-text)]",
  carp: "text-[var(--knw-carp-text)]",
  red: "text-[var(--knw-red-text)]",
  green: "text-[var(--knw-green-text)]",
  violet: "text-[var(--knw-violet-text)]",
  muted: "text-[var(--knw-ink-muted)]",
};

export function KnwLuaWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: KnwLuaLine[];
}) {
  return (
    <div className="knw-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--knw-rule)] bg-[var(--knw-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <KnwIcon icon={Code2} size="xs" className="text-[var(--knw-wave-text)]" />
          <span className="knw-mono truncate text-xs font-medium text-[var(--knw-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="knw-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--knw-carp-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="knw-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--knw-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={KNW_LUA_TONE[tok.tone ?? "plain"]}>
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

export default function KanagawaWavePrimitives({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [loading, setLoading] = React.useState(false);
  const [dimInactive, setDimInactive] = React.useState(true);
  const [plateId, setPlateId] = React.useState("KNW-036");
  const [plateError, setPlateError] = React.useState("");
  const [replayKey, setReplayKey] = React.useState(0);

  const checkPlate = (val: string) => {
    setPlateId(val);
    if (!/^KNW-[0-9]{3,}$/i.test(val.trim())) {
      setPlateError(
        isZh
          ? "版画编号须以 KNW- 开头并接三位数字（如 KNW-036）。"
          : "Plate number must begin with KNW- followed by 3+ digits (e.g. KNW-036)."
      );
    } else {
      setPlateError("");
    }
  };

  const handlePress = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  };

  const SWATCHES = [
    { token: "--knw-bg", label: "Sumi / Washi" },
    { token: "--knw-bg-surface", label: "Card Sheet" },
    { token: "--knw-bg-elevated", label: "Elevated" },
    { token: "--knw-wave", label: "Crystal Blue" },
    { token: "--knw-spring-blue", label: "Spring Blue" },
    { token: "--knw-carp", label: "Carp Yellow" },
    { token: "--knw-red", label: "Autumn Red" },
    { token: "--knw-green", label: "Spring Green" },
    { token: "--knw-violet", label: "Oni Violet" },
  ];

  const LUA_SAMPLE: KnwLuaLine[] = [
    { tokens: [{ text: "-- kanagawa.nvim mineral pigment setup", tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "wave" },
        { text: "(", tone: "plain" },
        { text: '"kanagawa"', tone: "green" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "wave" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  theme", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: '"wave"', tone: "carp" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "spring" },
        { text: " = { ", tone: "plain" },
        { text: "dark", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"wave"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "light", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"lotus"', tone: "carp" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="knw-card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3.5">
            <KnwWaveMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="knw-display text-xl font-semibold text-[var(--knw-ink)]">
                  {isZh ? "神奈川浪墨原语实验室" : "Kanagawa Wave Primitives Lab"}
                </h1>
                <KnwBadge tone="carp">TN-BRAND-120</KnwBadge>
              </div>
              <p className="mt-1 text-xs text-[var(--knw-ink-sub)]">
                {isZh
                  ? "Sumi Ink 松烟墨与 Lotus Washi 莲纸双极性矿物色板、七态控件与 1.5px 木刻图标。"
                  : "Sumi Ink & Lotus Washi mineral tokens, 7-state accessible controls, and 1.5px woodblock icons."}
              </p>
            </div>
          </div>
          <KnwTabs
            value={tab}
            onChange={setTab}
            items={[
              { id: "palette", label: isZh ? "矿物色板" : "Palette" },
              { id: "controls", label: isZh ? "七态控件" : "Controls" },
              { id: "motion", label: isZh ? "图标与动效" : "Motion" },
            ]}
          />
        </header>

        {tab === "palette" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="knw-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "浮世绘松烟与和纸色阶" : "Sumi Ink & Washi Mineral Ledger"}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                    className="min-w-0 border border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] p-2.5"
                  >
                    <div
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderRadius: "var(--knw-radius-ctrl)",
                      }}
                      className="h-9 w-full border border-[var(--knw-rule-strong)]"
                    />
                    <div className="mt-2 truncate text-xs font-medium text-[var(--knw-ink)]">
                      {sw.label}
                    </div>
                    <div className="knw-mono truncate text-[10.5px] text-[var(--knw-ink-muted)]">
                      {sw.token}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="min-w-0 space-y-4 lg:col-span-5">
              <KnwLuaWindow filename="kanagawa.lua" tag="NEOVIM" lines={LUA_SAMPLE} />
              <div className="knw-card space-y-2.5 p-4">
                <div className="knw-mono text-[11px] uppercase tracking-[0.1em] text-[var(--knw-ink-muted)]">
                  {isZh ? "矿物语义印章" : "Mineral Pigment Badges"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <KnwBadge tone="wave">{isZh ? "波蓝" : "Crystal Blue"}</KnwBadge>
                  <KnwBadge tone="spring">{isZh ? "春泉青" : "Spring Blue"}</KnwBadge>
                  <KnwBadge tone="carp">{isZh ? "锦鲤金" : "Carp Yellow"}</KnwBadge>
                  <KnwBadge tone="red">{isZh ? "秋朱印" : "Autumn Red"}</KnwBadge>
                  <KnwBadge tone="green">{isZh ? "新绿" : "Spring Green"}</KnwBadge>
                  <KnwBadge tone="violet">{isZh ? "鬼堇紫" : "Oni Violet"}</KnwBadge>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="knw-card min-w-0 space-y-4 p-5">
              <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "浪蓝与朱印动作按钮" : "Wave & Hanko Action Controls"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <KnwButton variant="wave" loading={loading} onClick={handlePress}>
                  <KnwIcon icon={Waves} size="xs" />
                  {isZh ? "套印校版" : "Proof Plate"}
                </KnwButton>
                <KnwButton variant="carp">{isZh ? "锦鲤金" : "Carp Gold"}</KnwButton>
                <KnwButton variant="hanko">{isZh ? "钤朱印" : "Hanko Seal"}</KnwButton>
                <KnwButton variant="green">{isZh ? "定版" : "Approve"}</KnwButton>
                <KnwButton variant="surface">{isZh ? "次级" : "Surface"}</KnwButton>
                <KnwButton variant="outline" disabled>
                  {isZh ? "禁用" : "Disabled"}
                </KnwButton>
              </div>
              <div className="border-t border-[var(--knw-rule)] pt-4">
                <KnwToggle
                  checked={dimInactive}
                  onChange={setDimInactive}
                  label={isZh ? "柔暗非活动分屏窗口" : "Dim Inactive Editor Splits"}
                  description={
                    isZh
                      ? "将非聚焦窗口降阶至 sumiInk0 深松烟墨，突出主阅读缓冲区。"
                      : "Recesses unfocused buffers to sumiInk0 so active prose stays unmistakable."
                  }
                />
              </div>
            </section>

            <section className="knw-card min-w-0 space-y-4 p-5">
              <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "木刻版号校验与报错态" : "Plate Registration Validation"}
              </h2>
              <KnwInput
                label={
                  isZh
                    ? "套色木刻版号（编辑触发朱红校验）"
                    : "Woodblock Plate ID (Edit to Test Error)"
                }
                value={plateId}
                onChange={(e) => checkPlate(e.target.value)}
                error={plateError}
                hint={
                  isZh
                    ? "输入非 KNW- 三位数字格式即可预览 aria-invalid 与秋朱红报错。"
                    : "Remove the KNW- prefix to preview accessible Autumn Red error state."
                }
              />
              <div className="flex flex-wrap gap-2">
                <KnwButton size="sm" variant="surface" onClick={() => checkPlate("ERR")}>
                  {isZh ? "触发校验错误" : "Trigger Error"}
                </KnwButton>
                <KnwButton size="sm" variant="outline" onClick={() => checkPlate("KNW-036")}>
                  <KnwIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效版号" : "Restore Valid"}
                </KnwButton>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="knw-card min-w-0 space-y-4 p-5">
              <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "1.5px 木刻工艺图标组" : "1.5px Printmaking Icon Suite"}
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Waves, label: "Wave" },
                  { icon: Brush, label: "Sumi" },
                  { icon: Layers, label: "Plates" },
                  { icon: Palette, label: "Mineral" },
                  { icon: ScrollText, label: "Washi" },
                  { icon: Compass, label: "Kento" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] p-3"
                  >
                    <KnwIcon icon={item.icon} size="md" className="text-[var(--knw-wave-text)]" />
                    <span className="knw-mono text-[10.5px] text-[var(--knw-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="knw-card min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                  {isZh ? "墨韵落纸缓停演示" : "Sumi Ink Settle Motion Lab"}
                </h2>
                <KnwButton size="sm" variant="surface" onClick={() => setReplayKey((k) => k + 1)}>
                  <KnwIcon icon={Check} size="xs" />
                  {isZh ? "重播" : "Replay"}
                </KnwButton>
              </div>
              <div
                key={replayKey}
                className="knw-ink-settle knw-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--knw-ink)]">
                    {isZh ? "380ms 浪峰落墨曲线" : "380ms Grounded Ink Settle"}
                  </div>
                  <p className="knw-mono mt-1 text-xs text-[var(--knw-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <KnwLoader size="sm" label={isZh ? "套色中" : "Inking"} />
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
