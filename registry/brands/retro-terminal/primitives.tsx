import * as React from "react";
import {
  Activity,
  AlertTriangle,
  Cpu,
  HardDrive,
  KeyRound,
  Lock,
  Monitor,
  Network,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Zap,
} from "lucide-react";

export type TuiPhosphorMode = "green" | "amber" | "cyan";
export type TuiLocale = "zh" | "en";

const PHOSPHOR_CLASS: Record<TuiPhosphorMode, string> = {
  green: "tui-phosphor-green",
  amber: "tui-phosphor-amber",
  cyan: "tui-phosphor-cyan",
};

/**
 * Root Character-Cell TUI Shell:
 * Applies live phosphor palette (.tui-phosphor-{green,amber,cyan}) and optional
 * tasteful CRT raster scanline overlay (.tui-scanlines) with zero horizontal bleed.
 */
export function TuiShell({
  phosphor = "green",
  scanlines = true,
  children,
  className = "",
}: {
  phosphor?: TuiPhosphorMode;
  scanlines?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`tui-root ${PHOSPHOR_CLASS[phosphor]} relative min-h-full w-full overflow-x-hidden ${className}`}
    >
      {scanlines ? (
        <div
          aria-hidden="true"
          className="tui-scanlines pointer-events-none absolute inset-0 z-30"
        />
      ) : null}
      <div className="relative z-10 min-w-0">{children}</div>
    </div>
  );
}

/**
 * Compact Live Phosphor Color Mode & CRT Scanline Toolbar reusable across every TUI scene.
 */
export function TuiPhosphorToolbar({
  phosphor,
  onPhosphorChange,
  scanlines,
  onScanlinesToggle,
  locale = "zh",
  sessionTitle,
}: {
  phosphor: TuiPhosphorMode;
  onPhosphorChange: (next: TuiPhosphorMode) => void;
  scanlines: boolean;
  onScanlinesToggle: () => void;
  locale?: TuiLocale;
  sessionTitle?: string;
}) {
  const isZh = locale === "zh";
  const modes: { id: TuiPhosphorMode; label: string; dot: string }[] = [
    { id: "green", label: "P31", dot: "#33ff66" },
    { id: "amber", label: "P3", dot: "#ffb000" },
    { id: "cyan", label: "VT", dot: "#38e8ff" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--tui-bg-header)",
        borderColor: "var(--tui-border)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 text-[11px]"
    >
      <div className="flex min-w-0 items-center gap-2">
        <span className="tui-reverse px-1.5 py-0.5 font-bold uppercase">
          TTY0
        </span>
        <span className="truncate font-semibold text-[var(--tui-ink)]">
          {sessionTitle ?? (isZh ? "krnl-tui // 字符栅格会话" : "krnl-tui // character-cell session")}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="hidden text-[10px] uppercase text-[var(--tui-ink-muted)] sm:inline">
          {isZh ? "磷光:" : "PHOSPHOR:"}
        </span>
        {modes.map((m) => {
          const active = phosphor === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => onPhosphorChange(m.id)}
              style={{
                borderColor: active ? "var(--tui-accent)" : "var(--tui-border-muted)",
                backgroundColor: active ? "var(--tui-accent)" : "transparent",
                color: active ? "var(--tui-accent-ink)" : "var(--tui-ink)",
              }}
              className="inline-flex cursor-pointer items-center gap-1 border px-1.5 py-0.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tui-accent)]"
            >
              <span
                style={{
                  backgroundColor: active ? "var(--tui-accent-ink)" : m.dot,
                }}
                className="inline-block h-1.5 w-1.5"
              />
              <span>{m.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onScanlinesToggle}
          style={{
            borderColor: scanlines ? "var(--tui-accent)" : "var(--tui-border-muted)",
            backgroundColor: scanlines ? "var(--tui-accent-dim)" : "transparent",
            color: scanlines ? "var(--tui-accent)" : "var(--tui-ink-muted)",
          }}
          className="cursor-pointer border px-1.5 py-0.5 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tui-accent)]"
        >
          {isZh
            ? `扫描线:${scanlines ? "开" : "关"}`
            : `CRT:${scanlines ? "ON" : "OFF"}`}
        </button>
      </div>
    </div>
  );
}

/**
 * Calibrated 1.75px square-cap mono icon wrapper over lucide-react.
 */
export function TuiIcon({
  icon: Icon,
  size = 15,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: number;
  className?: string;
}) {
  return (
    <Icon
      size={size}
      strokeWidth={1.75}
      className={`tui-icon-mono shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic Unicode Box-Drawing Frame (single-line ┌─┐│└─┘ or double-line ╔═╗║╚═╝).
 * Uses responsive CSS borders paired with Unicode corner headers so it NEVER overflows at 390px.
 */
export function TuiBox({
  title,
  rightMeta,
  variant = "single",
  active = false,
  children,
  className = "",
}: {
  title: string;
  rightMeta?: React.ReactNode;
  variant?: "single" | "double";
  active?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const isDouble = variant === "double";
  const prefix = isDouble ? "╔═" : "┌─";
  const suffix = isDouble ? "═╗" : "─┐";

  return (
    <div
      style={{
        backgroundColor: "var(--tui-bg-panel)",
        borderColor: active ? "var(--tui-accent)" : "var(--tui-border)",
        borderStyle: isDouble ? "double" : "solid",
        borderWidth: isDouble ? "3px" : "1px",
      }}
      className={`min-w-0 ${className}`}
    >
      <div
        style={{
          backgroundColor: active ? "var(--tui-accent-dim)" : "var(--tui-bg-header)",
          borderColor: active ? "var(--tui-accent)" : "var(--tui-border-muted)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-2.5 py-1.5 text-[11px]"
      >
        <div className="flex min-w-0 items-center gap-1.5 font-bold uppercase tracking-[0.04em]">
          <span style={{ color: "var(--tui-accent)" }} aria-hidden="true">
            {prefix}
          </span>
          <span className="tui-glow truncate text-[var(--tui-ink)]">[{title}]</span>
          <span style={{ color: "var(--tui-accent)" }} aria-hidden="true">
            {suffix}
          </span>
        </div>
        {rightMeta ? (
          <div className="shrink-0 text-[10px] text-[var(--tui-ink-muted)]">{rightMeta}</div>
        ) : null}
      </div>
      <div className="min-w-0 p-3">{children}</div>
    </div>
  );
}

/**
 * Bracketed Command Button with instant 0ms ANSI SGR 7 Reverse-Video inversion.
 */
export interface TuiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function TuiButton({
  variant = "outline",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TuiButtonProps) {
  const pad = size === "sm" ? "px-2 py-1 text-[11px]" : "px-3 py-1.5 text-xs";

  const variantClass: Record<NonNullable<TuiButtonProps["variant"]>, string> = {
    primary:
      "border border-[var(--tui-accent)] bg-[var(--tui-accent)] text-[var(--tui-accent-ink)] hover:opacity-90",
    outline:
      "border border-[var(--tui-border)] bg-transparent text-[var(--tui-ink)] hover:border-[var(--tui-accent)] hover:bg-[var(--tui-accent)] hover:text-[var(--tui-accent-ink)]",
    ghost:
      "border border-transparent bg-transparent text-[var(--tui-accent)] hover:border-[var(--tui-accent)] hover:bg-[var(--tui-accent)] hover:text-[var(--tui-accent-ink)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "0px" }}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-bold uppercase tracking-[0.05em] whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tui-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        pad,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TuiSpinner variant="braille" inheritColor /> : null}
      {children}
    </button>
  );
}

/**
 * Character-cell Terminal Input with accessible validation error alert.
 */
export interface TuiInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  prefix?: string;
  error?: string;
}

export function TuiInput({
  id,
  label,
  prefix,
  error,
  className = "",
  ...props
}: TuiInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-bold text-[var(--tui-ink)]">
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--tui-err)" : "var(--tui-border)",
          backgroundColor: "var(--tui-bg-alt)",
        }}
        className="flex items-center gap-2 border px-2.5 py-1.5 focus-within:border-[var(--tui-accent)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--tui-accent)]"
      >
        {prefix ? (
          <span style={{ color: "var(--tui-accent)" }} className="shrink-0 text-xs font-bold">
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`w-full min-w-0 bg-transparent text-xs font-bold text-[var(--tui-ink)] placeholder:text-[var(--tui-ink-muted)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: "var(--tui-err)" }}
          className="inline-flex items-start gap-1.5 text-[11px] font-bold"
        >
          <TuiIcon icon={AlertTriangle} size={13} className="mt-0.5" />
          <span>[ERR] {error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Terminal Severity & Status Tag ([OK], [INFO], [WARN], [ERR], [SYS]).
 */
export type TuiTagTone = "ok" | "info" | "warn" | "err" | "sys";

export function TuiTag({
  tone = "sys",
  children,
}: {
  tone?: TuiTagTone;
  children: React.ReactNode;
}) {
  const colorMap: Record<TuiTagTone, string> = {
    ok: "var(--tui-ok)",
    info: "var(--tui-info)",
    warn: "var(--tui-warn)",
    err: "var(--tui-err)",
    sys: "var(--tui-accent)",
  };

  return (
    <span
      style={{
        color: colorMap[tone],
        borderColor: colorMap[tone],
      }}
      className="inline-flex items-center border px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.04em] whitespace-nowrap"
    >
      [{children}]
    </span>
  );
}

/**
 * Authentic ASCII Block Progress Meter ([████████░░░░] 67%).
 */
export function TuiProgressBar({
  label,
  percent,
  blocks = 14,
  tone = "accent",
}: {
  label?: string;
  percent: number;
  blocks?: number;
  tone?: "accent" | "warn" | "err" | "info";
}) {
  const clamped = Math.max(0, Math.min(100, Math.round(percent)));
  const filled = Math.round((clamped / 100) * blocks);
  const empty = Math.max(0, blocks - filled);
  const barColor =
    tone === "warn"
      ? "var(--tui-warn)"
      : tone === "err"
        ? "var(--tui-err)"
        : tone === "info"
          ? "var(--tui-info)"
          : "var(--tui-accent)";

  return (
    <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 text-xs">
      {label ? (
        <span className="shrink-0 font-bold uppercase text-[var(--tui-ink-secondary)]">
          {label}
        </span>
      ) : null}
      <div className="flex items-center gap-1.5 whitespace-nowrap">
        <span className="text-[var(--tui-ink-muted)]">[</span>
        <span style={{ color: barColor }} className="tui-glow tracking-[-0.04em]">
          {"█".repeat(filled)}
        </span>
        <span className="tracking-[-0.04em] text-[var(--tui-border-muted)]">
          {"░".repeat(empty)}
        </span>
        <span className="text-[var(--tui-ink-muted)]">]</span>
        <span className="w-9 text-right font-bold text-[var(--tui-ink)]">
          {String(clamped).padStart(3, " ")}%
        </span>
      </div>
    </div>
  );
}

/**
 * Discrete-Step ASCII / Braille Terminal Spinner (120ms tick, zero smooth rotation).
 */
const SPINNER_FRAMES = {
  braille: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧"],
  ascii: ["|", "/", "-", "\\"],
  blocks: ["▖", "▘", "▝", "▗"],
};

export function TuiSpinner({
  variant = "braille",
  active = true,
  inheritColor = false,
  label,
}: {
  variant?: keyof typeof SPINNER_FRAMES;
  active?: boolean;
  inheritColor?: boolean;
  label?: string;
}) {
  const frames = SPINNER_FRAMES[variant];
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => {
      setIdx((i) => (i + 1) % frames.length);
    }, 120);
    return () => window.clearInterval(id);
  }, [active, frames.length]);

  return (
    <span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 text-xs font-bold">
      <span
        style={{ color: inheritColor ? "currentColor" : "var(--tui-accent)" }}
        className={inheritColor ? "" : "tui-glow"}
      >
        {frames[idx % frames.length]}
      </span>
      {label ? <span className={inheritColor ? "" : "text-[var(--tui-ink)]"}>{label}</span> : null}
    </span>
  );
}

/**
 * Clean-room ASCII & Block-Character Terminal Hardware Schematics.
 */
export type TuiGlyphKind = "crt" | "cpu" | "net" | "disk" | "lock" | "shell";

const ASCII_GLYPHS: Record<TuiGlyphKind, string> = {
  crt: `┌────────┐
│ >_  ok │
│ ▓▓▓░░░ │
└───┬┬───┘`,
  cpu: `  ┬ ┬ ┬
┌─┴─┴─┴─┐
│ CORE8 │
└─┬─┬─┬─┘`,
  net: `[N0]══╗
      ╠═[GW]
[N1]══╝`,
  disk: `╔════════╗
║ ▓▓▓▓░░ ║
║ /dev/0 ║
╚════════╝`,
  lock: `  ┌────┐
  │    │
┌─┴────┴─┐
│ ED25519│
└────────┘`,
  shell: `┌────────┐
│ $ _    │
│ [0] sh │
└────────┘`,
};

export function TuiAsciiGlyph({
  kind,
  className = "",
}: {
  kind: TuiGlyphKind;
  className?: string;
}) {
  return (
    <pre
      style={{ color: "var(--tui-accent)" }}
      className={`tui-glow m-0 overflow-x-auto text-[10px] leading-[1.2] font-bold ${className}`}
    >
      {ASCII_GLYPHS[kind]}
    </pre>
  );
}

/**
 * htop-style Keyboard Function Key Hint Chip ([F1] HELP).
 */
export function TuiKeyHint({
  keyLabel,
  actionLabel,
  active = false,
  onClick,
}: {
  keyLabel: string;
  actionLabel: string;
  active?: boolean;
  onClick?: () => void;
}) {
  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`inline-flex items-center text-[11px] font-bold uppercase whitespace-nowrap ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      <span
        style={{
          backgroundColor: active ? "var(--tui-accent)" : "var(--tui-bg-alt)",
          color: active ? "var(--tui-accent-ink)" : "var(--tui-ink)",
          borderColor: "var(--tui-border)",
        }}
        className="border px-1.5 py-0.5"
      >
        {keyLabel}
      </span>
      <span
        style={{
          backgroundColor: "var(--tui-accent)",
          color: "var(--tui-accent-ink)",
        }}
        className="px-1.5 py-0.5"
      >
        {actionLabel}
      </span>
    </Tag>
  );
}

export function TuiPrimitivesDemo({ locale = "zh" }: { locale?: TuiLocale } = {}) {
  const isZh = locale === "zh";

  // 1. Live Phosphor & CRT Scanline Lab
  const [phosphor, setPhosphor] = React.useState<TuiPhosphorMode>("green");
  const [scanlines, setScanlines] = React.useState(true);

  // 2. Interactive Controls & [Y/n] Switch
  const [confirmState, setConfirmState] = React.useState<"Y" | "n">("Y");
  const [boxStyle, setBoxStyle] = React.useState<"single" | "double">("double");

  // 3. ASCII Telemetry & Spinners
  const [loadPct, setLoadPct] = React.useState(74);
  const [spinnerKind, setSpinnerKind] = React.useState<keyof typeof SPINNER_FRAMES>("braille");
  const [spinnerActive, setSpinnerActive] = React.useState(true);

  // 4. Motion Lab
  const [typeRunId, setTypeRunId] = React.useState(0);

  const GLYPHS: { kind: TuiGlyphKind; title: string }[] = [
    { kind: "crt", title: "VT-CRT" },
    { kind: "cpu", title: "CPU-BUS" },
    { kind: "net", title: "MESH-GW" },
    { kind: "disk", title: "NVME-0" },
    { kind: "lock", title: "SSH-KEY" },
    { kind: "shell", title: "TTY-SH" },
  ];

  const SPARK_BARS = "▁▂▃▅▆▇█▆▅▃▄▆▇█▇▅";

  return (
    <TuiShell phosphor={phosphor} scanlines={scanlines}>
      <TuiPhosphorToolbar
        phosphor={phosphor}
        onPhosphorChange={setPhosphor}
        scanlines={scanlines}
        onScanlinesToggle={() => setScanlines((v) => !v)}
        locale={locale}
        sessionTitle={isZh ? "TN-BRAND-013 // 复古终端原语实验室" : "TN-BRAND-013 // RETRO TERMINAL PRIMITIVES LAB"}
      />

      <div className="mx-auto max-w-[1280px] space-y-6 px-4 py-6 sm:px-6">
        {/* Masthead Double-Line Box */}
        <TuiBox
          variant="double"
          active
          title={isZh ? "字符栅格 TUI 规范" : "CHARACTER-CELL TUI SPECIFICATION"}
          rightMeta={
            <span>
              PHOSPHOR: {phosphor.toUpperCase()} · CRT: {scanlines ? "ON" : "OFF"}
            </span>
          }
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <TuiTag tone="ok">RADIUS: 0PX</TuiTag>
                <TuiTag tone="info">MONO: 100%</TuiTag>
                <TuiTag tone="warn">STEPS() MOTION</TuiTag>
              </div>
              <h1 className="tui-glow text-xl font-bold uppercase tracking-[0.04em] sm:text-2xl">
                {isZh
                  ? ">_ 复古终端 / 三色磷光 CRT 与纸带亮色原语"
                  : ">_ RETRO TERMINAL / PHOSPHOR CRT & FANFOLD TUI"}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: "var(--tui-accent)" }}
                  className="tui-cursor-blink ml-1.5 inline-block h-[1em] w-[0.6em] align-middle"
                />
              </h1>
              <p className="mt-2 max-w-[74ch] text-xs leading-relaxed text-[var(--tui-ink-secondary)]">
                {isZh
                  ? "暗色模式支持 P31 磷光绿 (#33ff66)、P3 琥珀黄 (#ffb000) 与 VT 青蓝 (#38e8ff) 实时切换；切换亮色模式自动进入经典绿条点阵打印纸（#f3f2ea + #112217 墨字），双模式均保持高反差零溢出。"
                  : "Dark mode switches live across P31 Green (#33ff66), P3 Amber (#ffb000), and VT Cyan (#38e8ff); Light mode flips to authentic greenbar dot-matrix fanfold paper (#f3f2ea + #112217 ribbon ink)."}
              </p>
            </div>
            <div className="shrink-0">
              <TuiAsciiGlyph kind="crt" />
            </div>
          </div>
        </TuiBox>

        {/* SECTION 01: Live Phosphor Switcher & Unicode Frames */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TuiBox
            title={isZh ? "01 磷光色谱与扫描线控制" : "01 PHOSPHOR EMULSION & CRT SCANLINES"}
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "green", name: "P31 GREEN", hex: "#33FF66", zh: "P31 磷光绿" },
                    { id: "amber", name: "P3 AMBER", hex: "#FFB000", zh: "P3 琥珀黄" },
                    { id: "cyan", name: "VT CYAN", hex: "#38E8FF", zh: "VT 青蓝" },
                  ] as const
                ).map((p) => {
                  const active = phosphor === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPhosphor(p.id)}
                      style={{
                        borderColor: active ? "var(--tui-accent)" : "var(--tui-border)",
                        backgroundColor: active ? "var(--tui-accent)" : "var(--tui-bg-alt)",
                        color: active ? "var(--tui-accent-ink)" : "var(--tui-ink)",
                      }}
                      className="cursor-pointer border p-2.5 text-left"
                    >
                      <div className="text-[11px] font-bold">
                        {isZh ? p.zh : p.name}
                      </div>
                      <div className="mt-1 text-[10px] opacity-85">{p.hex}</div>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  borderColor: "var(--tui-border-muted)",
                  backgroundColor: "var(--tui-bg-alt)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border p-2.5 text-xs"
              >
                <div>
                  <div className="font-bold">
                    {isZh ? "CRT 光栅扫描线叠加层" : "CRT Raster Scanline Overlay"}
                  </div>
                  <div className="text-[11px] text-[var(--tui-ink-muted)]">
                    {isZh
                      ? "3px 轻量步进纹理 · opacity 0.55 · 永不损害可读性"
                      : "3px raster pitch · opacity 0.55 · preserves crisp legibility"}
                  </div>
                </div>
                <TuiButton
                  size="sm"
                  variant={scanlines ? "primary" : "outline"}
                  onClick={() => setScanlines((v) => !v)}
                >
                  {scanlines ? "[ SCANLINES: ON ]" : "[ SCANLINES: OFF ]"}
                </TuiButton>
              </div>

              {/* Unicode Box Drawing Specimen */}
              <div
                style={{
                  borderColor: "var(--tui-border-muted)",
                  backgroundColor: "var(--tui-bg)",
                }}
                className="overflow-x-auto border p-2.5"
              >
                <pre className="m-0 text-[11px] leading-[1.35] text-[var(--tui-ink-secondary)]">
{`┌─ SINGLE-LINE FRAME ──────┐   ╔═ DOUBLE-LINE FRAME ══════╗
│ ASCII + Unicode Box Grid │   ║ ANSI SGR 7 Reverse Video ║
│ 0px Radius · Tabular Fit │   ║ Light Fanfold / Dark CRT ║
└──────────────────────────┘   ╚══════════════════════════╝`}
                </pre>
              </div>
            </div>
          </TuiBox>

          {/* SECTION 02: Bracketed Controls, [Y/n] Prompt & Tags */}
          <TuiBox
            variant={boxStyle}
            title={isZh ? "02 反显控件与语义日志标签" : "02 REVERSE-VIDEO CONTROLS & TAGS"}
            rightMeta={
              <button
                type="button"
                onClick={() => setBoxStyle((s) => (s === "single" ? "double" : "single"))}
                className="cursor-pointer font-bold uppercase text-[var(--tui-accent)] underline"
              >
                {boxStyle === "double" ? "╔═╗ DOUBLE" : "┌─┐ SINGLE"}
              </button>
            }
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <TuiButton variant="primary">
                  <span>{isZh ? "[ 执行命令 ]" : "[ EXECUTE ]"}</span>
                </TuiButton>
                <TuiButton variant="outline">
                  <span>{isZh ? "[ 线框指令 ]" : "[ INSPECT ]"}</span>
                </TuiButton>
                <TuiButton variant="ghost">
                  <span>{isZh ? "[ --help ]" : "[ --help ]"}</span>
                </TuiButton>
                <TuiButton variant="primary" loading>
                  <span>{isZh ? "[ 握手中 ]" : "[ HANDSHAKE ]"}</span>
                </TuiButton>
                <TuiButton variant="outline" disabled>
                  <span>{isZh ? "[ 已锁定 ]" : "[ LOCKED ]"}</span>
                </TuiButton>
              </div>

              <TuiInput
                prefix="key>"
                label={isZh ? "SSH 私钥口令校验（Error 态示例）" : "SSH PASSPHRASE CHECK (ERROR STATE)"}
                value="123"
                readOnly
                error={
                  isZh
                    ? "口令长度不足：ED25519 私钥口令至少需要 6 位字符。"
                    : "Passphrase too short: ED25519 key requires at least 6 characters."
                }
              />

              <div className="flex flex-wrap items-center gap-2">
                <TuiTag tone="ok">OK 200</TuiTag>
                <TuiTag tone="info">INFO</TuiTag>
                <TuiTag tone="warn">WARN</TuiTag>
                <TuiTag tone="err">ERR</TuiTag>
                <TuiTag tone="sys">TTY0</TuiTag>
              </div>

              <div
                style={{
                  borderColor: "var(--tui-border-muted)",
                  backgroundColor: "var(--tui-bg-alt)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border p-2.5 text-xs"
              >
                <span>
                  {isZh
                    ? "应用当前配置到 ~/.tuirc ? [Y/n]"
                    : "Write changes to ~/.tuirc ? [Y/n]"}
                </span>
                <div className="flex items-center gap-1.5">
                  <TuiButton
                    size="sm"
                    variant={confirmState === "Y" ? "primary" : "outline"}
                    onClick={() => setConfirmState("Y")}
                  >
                    [ Y ]
                  </TuiButton>
                  <TuiButton
                    size="sm"
                    variant={confirmState === "n" ? "primary" : "outline"}
                    onClick={() => setConfirmState("n")}
                  >
                    [ n ]
                  </TuiButton>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <TuiKeyHint keyLabel="F1" actionLabel={isZh ? "帮助" : "HELP"} />
                <TuiKeyHint keyLabel="F2" actionLabel={isZh ? "磷光" : "THEME"} active />
                <TuiKeyHint keyLabel="Q" actionLabel={isZh ? "退出" : "QUIT"} />
              </div>
            </div>
          </TuiBox>
        </div>

        {/* SECTION 03: ASCII Progress Bars, Sparklines & Spinners */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TuiBox
            title={isZh ? "03 ASCII 进度条与旋转指示器" : "03 ASCII METERS, SPARKLINES & SPINNERS"}
            className="lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="space-y-2.5">
                <TuiProgressBar label="CPU0" percent={loadPct} />
                <TuiProgressBar
                  label="MEM "
                  percent={Math.min(100, Math.round(loadPct * 0.78))}
                  tone="info"
                />
                <TuiProgressBar
                  label="SWAP"
                  percent={Math.min(100, Math.round(loadPct * 0.42))}
                  tone="warn"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <label
                  htmlFor="tui-load-slider"
                  className="text-[11px] font-bold uppercase text-[var(--tui-ink-muted)]"
                >
                  {isZh ? "调节模拟负载:" : "ADJUST LOAD:"}
                </label>
                <input
                  id="tui-load-slider"
                  type="range"
                  min={5}
                  max={100}
                  value={loadPct}
                  onChange={(e) => setLoadPct(Number(e.target.value))}
                  style={{ accentColor: "var(--tui-accent)" }}
                  className="min-w-[120px] flex-1 cursor-pointer"
                />
                <span className="text-xs font-bold">{loadPct}%</span>
              </div>

              <div
                style={{
                  borderColor: "var(--tui-border-muted)",
                  backgroundColor: "var(--tui-bg-alt)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 border p-2.5"
              >
                <TuiSpinner
                  variant={spinnerKind}
                  active={spinnerActive}
                  label={
                    spinnerActive
                      ? isZh
                        ? "正在同步遥测流..."
                        : "STREAMING TELEMETRY..."
                      : isZh
                        ? "已暂停"
                        : "PAUSED"
                  }
                />
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["braille", "ascii", "blocks"] as const).map((k) => (
                    <TuiButton
                      key={k}
                      size="sm"
                      variant={spinnerKind === k ? "primary" : "outline"}
                      onClick={() => setSpinnerKind(k)}
                    >
                      {k}
                    </TuiButton>
                  ))}
                  <TuiButton
                    size="sm"
                    variant="outline"
                    onClick={() => setSpinnerActive((v) => !v)}
                  >
                    {spinnerActive ? "PAUSE" : "RUN"}
                  </TuiButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[var(--tui-ink-muted)]">
                  {isZh ? "UNICODE 脉冲波形:" : "UNICODE SPARKLINE:"}
                </span>
                <span
                  style={{ color: "var(--tui-accent)" }}
                  className="tui-glow text-base tracking-[0.08em]"
                >
                  {SPARK_BARS}
                </span>
              </div>
            </div>
          </TuiBox>

          {/* SECTION 04: Pixel / Mono Iconography & ASCII Hardware Schematics */}
          <TuiBox
            title={isZh ? "04 单色字符图标与 ASCII 示意图" : "04 MONO ICONOGRAPHY & ASCII GLYPHS"}
            className="lg:col-span-5"
          >
            <div className="mb-4 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {[
                { icon: Terminal, label: "SH" },
                { icon: Cpu, label: "CPU" },
                { icon: HardDrive, label: "DSK" },
                { icon: Network, label: "NET" },
                { icon: Activity, label: "IO" },
                { icon: KeyRound, label: "KEY" },
                { icon: Lock, label: "TLS" },
                { icon: Monitor, label: "CRT" },
                { icon: ShieldCheck, label: "GPG" },
                { icon: Zap, label: "IRQ" },
              ].map((ic) => (
                <div
                  key={ic.label}
                  style={{ borderColor: "var(--tui-border-muted)" }}
                  className="flex flex-col items-center gap-1 border py-2"
                >
                  <TuiIcon icon={ic.icon} size={16} />
                  <span className="text-[9px] text-[var(--tui-ink-muted)]">{ic.label}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {GLYPHS.map((g) => (
                <div
                  key={g.kind}
                  style={{
                    borderColor: "var(--tui-border-muted)",
                    backgroundColor: "var(--tui-bg)",
                  }}
                  className="border p-2"
                >
                  <div className="mb-1 text-[9px] font-bold text-[var(--tui-ink-muted)]">
                    {g.title}
                  </div>
                  <TuiAsciiGlyph kind={g.kind} />
                </div>
              ))}
            </div>
          </TuiBox>
        </div>

        {/* SECTION 05: Discrete steps() Motion Lab */}
        <TuiBox
          title={isZh ? "05 离散 steps() 步进动效实验室" : "05 DISCRETE STEPS() MOTION LAB"}
          rightMeta={
            <TuiButton
              size="sm"
              variant="primary"
              onClick={() => setTypeRunId((id) => id + 1)}
            >
              <TuiIcon icon={typeRunId > 0 ? RotateCcw : Play} size={12} />
              <span>{isZh ? "重播打字机" : "REPLAY TYPEWRITER"}</span>
            </TuiButton>
          }
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div
              style={{
                borderColor: "var(--tui-border-muted)",
                backgroundColor: "var(--tui-bg)",
              }}
              className="space-y-3 border p-3 md:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--tui-ink-muted)]">
                  CURSOR_BLINK // 1060ms steps(1, end)
                </span>
                <span className="font-bold">
                  READY&gt;{" "}
                  <span
                    style={{ backgroundColor: "var(--tui-accent)" }}
                    className="tui-cursor-blink inline-block h-3.5 w-2 align-middle"
                  />
                </span>
              </div>

              <div
                style={{ borderColor: "var(--tui-border-muted)" }}
                className="border-t pt-3"
              >
                <div className="mb-1 text-[10px] font-bold uppercase text-[var(--tui-ink-muted)]">
                  TYPEWRITER // 1200ms steps(18, end)
                </div>
                <div
                  key={typeRunId}
                  style={{ color: "var(--tui-accent)" }}
                  className="tui-typewriter-reveal tui-glow overflow-hidden whitespace-nowrap text-xs font-bold"
                >
                  {isZh
                    ? "$ krnl-ctl --verify --phosphor=ok  [DONE 14ms]"
                    : "$ krnl-ctl --verify --phosphor=ok  [DONE 14ms]"}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--tui-border-muted)" }}
                className="border-t pt-3"
              >
                <div className="mb-1 text-[10px] font-bold uppercase text-[var(--tui-ink-muted)]">
                  RASTER_BAR // 1200ms steps(12, end)
                </div>
                <div
                  style={{ borderColor: "var(--tui-border-muted)" }}
                  className="relative h-3 w-full overflow-hidden border"
                >
                  <span
                    key={`raster-${typeRunId}`}
                    style={{ backgroundColor: "var(--tui-accent)" }}
                    className="tui-raster-bar block h-full w-1/3"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 text-xs md:col-span-5">
              <div
                style={{ borderColor: "var(--tui-ok)" }}
                className="border border-l-4 p-2.5"
              >
                <div style={{ color: "var(--tui-ok)" }} className="font-bold">
                  {isZh ? "[DO] 离散步进时钟" : "[DO] DISCRETE STEPS() CLOCKWORK"}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--tui-ink-secondary)]">
                  {isZh
                    ? "仅用 0ms 反显切换、120ms 旋转步进与 steps(1,end) 光标闪烁；所有窗格框线保持绝对静止。"
                    : "Use 0ms reverse-video snaps, 120ms spinner ticks, and steps(1,end) cursor blink; keep frames stationary."}
                </p>
              </div>
              <div
                style={{ borderColor: "var(--tui-err)" }}
                className="border border-l-4 p-2.5"
              >
                <div style={{ color: "var(--tui-err)" }} className="font-bold">
                  {isZh ? "[DON'T] 禁止弹性与霓虹光晕泛滥" : "[DON'T] NO SPRINGS OR BLURRY BLOOM"}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--tui-ink-secondary)]">
                  {isZh
                    ? "绝不加入弹簧缩放、模糊阴影或高不透明度扫描线，避免破坏 12px 等宽字体的清晰度。"
                    : "Never apply spring bounce, drop shadows, or heavy opaque scanlines that blur 12px monospace glyphs."}
                </p>
              </div>
            </div>
          </div>
        </TuiBox>
      </div>
    </TuiShell>
  );
}

export default TuiPrimitivesDemo;
