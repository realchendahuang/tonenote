import {
  AlertCircle,
  BookMarked,
  Check,
  Code2,
  Coffee,
  Command,
  Copy,
  Cpu,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  Palette,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type CtpLocale = "zh" | "en";
export type CtpFlavourId = "latte" | "frappe" | "macchiato" | "mocha";
export type CtpAccentId =
  | "mauve"
  | "pink"
  | "blue"
  | "peach"
  | "sapphire"
  | "green"
  | "teal"
  | "lavender";
export type CtpIconSize = "xs" | "sm" | "md" | "lg";

export type CtpSyntaxTone =
  | "plain"
  | "mauve"
  | "pink"
  | "blue"
  | "peach"
  | "sapphire"
  | "green"
  | "teal"
  | "yellow"
  | "lavender"
  | "muted"
  | "accent";

export interface CtpCodeToken {
  text: string;
  tone?: CtpSyntaxTone;
}

export interface CtpCodeLine {
  tokens: CtpCodeToken[];
}

export interface CtpFlavourSpec {
  id: CtpFlavourId;
  name: string;
  zh: string;
  roast: { zh: string; en: string };
  base: string;
  mantle: string;
  crust: string;
  text: string;
  baseVar: string;
  mantleVar: string;
  crustVar: string;
  textVar: string;
}

export const CTP_FLAVOURS: readonly CtpFlavourSpec[] = [
  {
    id: "latte",
    name: "Latte",
    zh: "拿铁",
    roast: { zh: "浅烘日间", en: "Light Roast" },
    base: "#eff1f5",
    mantle: "#e6e9ef",
    crust: "#dce0e8",
    text: "#4c4f69",
    baseVar: "--ctp-flavour-latte-base",
    mantleVar: "--ctp-flavour-latte-mantle",
    crustVar: "--ctp-flavour-latte-crust",
    textVar: "--ctp-flavour-latte-text",
  },
  {
    id: "frappe",
    name: "Frappé",
    zh: "冰沙",
    roast: { zh: "柔雾中暗", en: "Muted Dusk" },
    base: "#303446",
    mantle: "#292c3c",
    crust: "#232634",
    text: "#c6d0f5",
    baseVar: "--ctp-flavour-frappe-base",
    mantleVar: "--ctp-flavour-frappe-mantle",
    crustVar: "--ctp-flavour-frappe-crust",
    textVar: "--ctp-flavour-frappe-text",
  },
  {
    id: "macchiato",
    name: "Macchiato",
    zh: "玛奇朵",
    roast: { zh: "暮色深烘", en: "Velvet Twilight" },
    base: "#24273a",
    mantle: "#1e2030",
    crust: "#181926",
    text: "#cad3f5",
    baseVar: "--ctp-flavour-macchiato-base",
    mantleVar: "--ctp-flavour-macchiato-mantle",
    crustVar: "--ctp-flavour-macchiato-crust",
    textVar: "--ctp-flavour-macchiato-text",
  },
  {
    id: "mocha",
    name: "Mocha",
    zh: "摩卡",
    roast: { zh: "午夜浓缩", en: "Midnight Espresso" },
    base: "#1e1e2e",
    mantle: "#181825",
    crust: "#11111b",
    text: "#cdd6f4",
    baseVar: "--ctp-flavour-mocha-base",
    mantleVar: "--ctp-flavour-mocha-mantle",
    crustVar: "--ctp-flavour-mocha-crust",
    textVar: "--ctp-flavour-mocha-text",
  },
];

export interface CtpAccent14Spec {
  id: string;
  name: string;
  zh: string;
  cssVar: string;
  tintId?: CtpAccentId;
  hexByFlavour: Record<CtpFlavourId, string>;
}

export const CTP_ACCENTS_14: readonly CtpAccent14Spec[] = [
  {
    id: "rosewater",
    name: "Rosewater",
    zh: "玫瑰露",
    cssVar: "--ctp-rosewater",
    hexByFlavour: {
      latte: "#dc8a78",
      frappe: "#f2d5cf",
      macchiato: "#f4dbd6",
      mocha: "#f5e0dc",
    },
  },
  {
    id: "flamingo",
    name: "Flamingo",
    zh: "火烈鸟",
    cssVar: "--ctp-flamingo",
    hexByFlavour: {
      latte: "#dd7878",
      frappe: "#eebebe",
      macchiato: "#f0c6c6",
      mocha: "#f2cdcd",
    },
  },
  {
    id: "pink",
    name: "Pink",
    zh: "樱花粉",
    cssVar: "--ctp-pink",
    tintId: "pink",
    hexByFlavour: {
      latte: "#ea76cb",
      frappe: "#f4b8e4",
      macchiato: "#f5bde6",
      mocha: "#f5c2e7",
    },
  },
  {
    id: "mauve",
    name: "Mauve",
    zh: "锦葵紫",
    cssVar: "--ctp-mauve",
    tintId: "mauve",
    hexByFlavour: {
      latte: "#8839ef",
      frappe: "#ca9ee6",
      macchiato: "#c6a0f6",
      mocha: "#cba6f7",
    },
  },
  {
    id: "red",
    name: "Red",
    zh: "莓果红",
    cssVar: "--ctp-red",
    hexByFlavour: {
      latte: "#d20f39",
      frappe: "#e78284",
      macchiato: "#ed8796",
      mocha: "#f38ba8",
    },
  },
  {
    id: "maroon",
    name: "Maroon",
    zh: "栗子红",
    cssVar: "--ctp-maroon",
    hexByFlavour: {
      latte: "#e64553",
      frappe: "#ea999c",
      macchiato: "#ee99a0",
      mocha: "#eba0ac",
    },
  },
  {
    id: "peach",
    name: "Peach",
    zh: "蜜桃橙",
    cssVar: "--ctp-peach",
    tintId: "peach",
    hexByFlavour: {
      latte: "#fe640b",
      frappe: "#ef9f76",
      macchiato: "#f5a97f",
      mocha: "#fab387",
    },
  },
  {
    id: "yellow",
    name: "Yellow",
    zh: "奶油黄",
    cssVar: "--ctp-yellow",
    hexByFlavour: {
      latte: "#df8e1d",
      frappe: "#e5c890",
      macchiato: "#eed49f",
      mocha: "#f9e2af",
    },
  },
  {
    id: "green",
    name: "Green",
    zh: "薄荷绿",
    cssVar: "--ctp-green",
    tintId: "green",
    hexByFlavour: {
      latte: "#40a02b",
      frappe: "#a6d189",
      macchiato: "#a6da95",
      mocha: "#a6e3a1",
    },
  },
  {
    id: "teal",
    name: "Teal",
    zh: "青瓷绿",
    cssVar: "--ctp-teal",
    tintId: "teal",
    hexByFlavour: {
      latte: "#179299",
      frappe: "#81c8be",
      macchiato: "#8bd5ca",
      mocha: "#94e2d5",
    },
  },
  {
    id: "sky",
    name: "Sky",
    zh: "晴空青",
    cssVar: "--ctp-sky",
    hexByFlavour: {
      latte: "#04a5e5",
      frappe: "#99d1db",
      macchiato: "#91d7e3",
      mocha: "#89dceb",
    },
  },
  {
    id: "sapphire",
    name: "Sapphire",
    zh: "蓝宝石",
    cssVar: "--ctp-sapphire",
    tintId: "sapphire",
    hexByFlavour: {
      latte: "#209fb5",
      frappe: "#85c1dc",
      macchiato: "#7dc4e4",
      mocha: "#74c7ec",
    },
  },
  {
    id: "blue",
    name: "Blue",
    zh: "矢车菊蓝",
    cssVar: "--ctp-blue",
    tintId: "blue",
    hexByFlavour: {
      latte: "#1e66f5",
      frappe: "#8caaee",
      macchiato: "#8aadf4",
      mocha: "#89b4fa",
    },
  },
  {
    id: "lavender",
    name: "Lavender",
    zh: "薰衣草",
    cssVar: "--ctp-lavender",
    tintId: "lavender",
    hexByFlavour: {
      latte: "#7287fd",
      frappe: "#babbf1",
      macchiato: "#b7bdf8",
      mocha: "#b4befe",
    },
  },
];

export function ctpAccentClass(accent: CtpAccentId): string {
  return `ctp-accent-${accent}`;
}

export function ctpFlavourClass(flavour: CtpFlavourId | null): string {
  return flavour ? `ctp-flavour-${flavour}` : "";
}

/**
 * Mirrors host Light (Latte) / Dark (Mocha) automatically until the user clicks
 * any of the 4 official flavours (Latte, Frappé, Macchiato, Mocha).
 */
export function useCtpFlavourState() {
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [hostDark, setHostDark] = React.useState(true);
  const [override, setOverride] = React.useState<CtpFlavourId | null>(null);
  const lastHostDarkRef = React.useRef<boolean | null>(null);

  React.useEffect(() => {
    if (typeof document === "undefined") return;

    const host =
      rootRef.current?.closest<HTMLElement>("[data-tn-brand], [data-tn-mode]") ??
      document.querySelector<HTMLElement>('[data-tn-brand="catppuccin-pastel"]') ??
      document.documentElement;

    const readDark = () => {
      const modeAttr = host.getAttribute("data-tn-mode");
      if (modeAttr === "dark") return true;
      if (modeAttr === "light") return false;
      if (host.classList.contains("dark")) return true;
      return (
        host !== document.documentElement && document.documentElement.classList.contains("dark")
      );
    };

    const sync = () => {
      const nextDark = readDark();
      if (lastHostDarkRef.current !== null && lastHostDarkRef.current !== nextDark) {
        setOverride(null);
      }
      lastHostDarkRef.current = nextDark;
      setHostDark(nextDark);
    };

    sync();
    const observer = new MutationObserver(sync);
    observer.observe(host, {
      attributes: true,
      attributeFilter: ["class", "data-tn-mode"],
    });
    if (host !== document.documentElement && !host.hasAttribute("data-tn-mode")) {
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }
    return () => observer.disconnect();
  }, []);

  const activeFlavour: CtpFlavourId = override ?? (hostDark ? "mocha" : "latte");

  return {
    rootRef,
    flavour: activeFlavour,
    flavourClass: ctpFlavourClass(override),
    setFlavour: (next: CtpFlavourId) => setOverride(next),
  };
}

/**
 * Cozy LatteBox Café steaming terminal-cup emblem.
 */
export function CtpLatteMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="30"
        height="30"
        rx="9"
        fill="var(--ctp-bg-surface1)"
        stroke="var(--ctp-accent)"
        strokeWidth="1.6"
      />
      <path
        d="M13 11.5C13 9.5 15 9.5 15 7.5"
        stroke="var(--ctp-peach)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18 11.5C18 9.5 20 9.5 20 7.5"
        stroke="var(--ctp-pink)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="9"
        y="14"
        width="16"
        height="13"
        rx="3.5"
        fill="var(--ctp-bg-crust)"
        stroke="var(--ctp-accent)"
        strokeWidth="1.5"
      />
      <path
        d="M25 16.5H27C28.4 16.5 29.5 17.6 29.5 19V20.5C29.5 21.9 28.4 23 27 23H25"
        stroke="var(--ctp-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13 18.5L15.8 20.5L13 22.5"
        stroke="var(--ctp-green)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="17.5"
        y1="22.5"
        x2="21.5"
        y2="22.5"
        stroke="var(--ctp-blue)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const CTP_ICON_SPEC: Record<CtpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.7 },
  md: { px: 18, stroke: 1.7 },
  lg: { px: 22, stroke: 1.6 },
};

export function CtpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CtpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CTP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function CtpLoader({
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
      className={`ctp-mono inline-flex items-center gap-2 text-xs text-[var(--ctp-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`ctp-brew-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.4"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface CtpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "accent"
    | "mauve"
    | "pink"
    | "blue"
    | "peach"
    | "sapphire"
    | "green"
    | "surface"
    | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function CtpButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CtpButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<CtpButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--ctp-accent-fill)] bg-[var(--ctp-accent-fill)] text-[var(--ctp-on-accent)] hover:opacity-90",
    mauve:
      "border border-[var(--ctp-mauve-fill)] bg-[var(--ctp-mauve-fill)] text-[var(--ctp-on-mauve)] hover:opacity-90",
    pink: "border border-[var(--ctp-pink-fill)] bg-[var(--ctp-pink-fill)] text-[var(--ctp-on-pink)] hover:opacity-90",
    blue: "border border-[var(--ctp-blue-fill)] bg-[var(--ctp-blue-fill)] text-[var(--ctp-on-blue)] hover:opacity-90",
    peach:
      "border border-[var(--ctp-peach-fill)] bg-[var(--ctp-peach-fill)] text-[var(--ctp-on-peach)] hover:opacity-90",
    sapphire:
      "border border-[var(--ctp-sapphire-fill)] bg-[var(--ctp-sapphire-fill)] text-[var(--ctp-on-sapphire)] hover:opacity-90",
    green:
      "border border-[var(--ctp-green-fill)] bg-[var(--ctp-green-fill)] text-[var(--ctp-on-green)] hover:opacity-90",
    surface:
      "border border-[var(--ctp-rule-strong)] bg-[var(--ctp-bg-surface1)] text-[var(--ctp-ink)] hover:border-[var(--ctp-accent)] hover:text-[var(--ctp-accent-text)]",
    outline:
      "border border-[var(--ctp-rule-strong)] bg-transparent text-[var(--ctp-ink)] hover:border-[var(--ctp-accent)] hover:text-[var(--ctp-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--ctp-radius-ctrl)" }}
      className={[
        "ctp-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CtpLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function CtpBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?:
    | "accent"
    | "mauve"
    | "pink"
    | "blue"
    | "peach"
    | "sapphire"
    | "green"
    | "teal"
    | "red"
    | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--ctp-accent)",
      backgroundColor: "var(--ctp-accent-soft)",
      color: "var(--ctp-accent-text)",
    },
    mauve: {
      borderColor: "var(--ctp-mauve)",
      backgroundColor: "var(--ctp-mauve-soft)",
      color: "var(--ctp-mauve-text)",
    },
    pink: {
      borderColor: "var(--ctp-pink)",
      backgroundColor: "var(--ctp-pink-soft)",
      color: "var(--ctp-pink-text)",
    },
    blue: {
      borderColor: "var(--ctp-blue)",
      backgroundColor: "var(--ctp-blue-soft)",
      color: "var(--ctp-blue-text)",
    },
    peach: {
      borderColor: "var(--ctp-peach)",
      backgroundColor: "var(--ctp-peach-soft)",
      color: "var(--ctp-peach-text)",
    },
    sapphire: {
      borderColor: "var(--ctp-sapphire)",
      backgroundColor: "var(--ctp-sapphire-soft)",
      color: "var(--ctp-sapphire-text)",
    },
    green: {
      borderColor: "var(--ctp-green)",
      backgroundColor: "var(--ctp-green-soft)",
      color: "var(--ctp-green-text)",
    },
    teal: {
      borderColor: "var(--ctp-teal)",
      backgroundColor: "var(--ctp-teal-soft)",
      color: "var(--ctp-teal-text)",
    },
    red: {
      borderColor: "var(--ctp-red)",
      backgroundColor: "var(--ctp-red-soft)",
      color: "var(--ctp-red-text)",
    },
    muted: {
      borderColor: "var(--ctp-rule-strong)",
      backgroundColor: "var(--ctp-bg-surface1)",
      color: "var(--ctp-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--ctp-radius-pill)", ...toneStyles[tone] }}
      className={`ctp-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface CtpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function CtpInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: CtpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="ctp-mono mb-1.5 block text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--ctp-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--ctp-red)" : "var(--ctp-rule-strong)",
          backgroundColor: "var(--ctp-bg-mantle)",
          color: "var(--ctp-ink)",
          borderRadius: "var(--ctp-radius-ctrl)",
        }}
        className={[
          "ctp-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--ctp-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "ctp-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--ctp-red-text)]"
        >
          <CtpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--ctp-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CtpToggle({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        borderColor: checked ? "var(--ctp-accent)" : "var(--ctp-rule-strong)",
        backgroundColor: checked ? "var(--ctp-accent-soft)" : "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-pill)",
      }}
      className="ctp-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ctp-accent-fill)" : "var(--ctp-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--ctp-dur-tap) var(--ctp-ease-velvet)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function CtpTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; count?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--ctp-rule)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-card)",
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
              backgroundColor: active ? "var(--ctp-accent-fill)" : "transparent",
              color: active ? "var(--ctp-on-accent)" : "var(--ctp-ink-sub)",
              borderRadius: "7px",
            }}
            className="ctp-transition ctp-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-75">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Live 4-Flavour Café Switcher (Latte / Frappé / Macchiato / Mocha).
 */
export function CtpFlavourSwitcher({
  value,
  onChange,
  locale = "zh",
}: {
  value: CtpFlavourId;
  onChange: (next: CtpFlavourId) => void;
  locale?: CtpLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 Catppuccin 四风味" : "Switch Catppuccin flavour"}
      style={{
        borderColor: "var(--ctp-rule)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-pill)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {CTP_FLAVOURS.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--ctp-bg-surface1)" : "transparent",
              borderColor: active ? "var(--ctp-accent)" : "transparent",
              color: active ? "var(--ctp-ink)" : "var(--ctp-ink-muted)",
              borderRadius: "var(--ctp-radius-pill)",
            }}
            className="ctp-transition ctp-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <span
              style={{
                backgroundColor: `var(${item.baseVar})`,
                borderColor: "var(--ctp-rule-strong)",
              }}
              className="h-3 w-3 shrink-0 rounded-full border"
              aria-hidden="true"
            />
            <span>{isZh ? `${item.name} ${item.zh}` : item.name}</span>
          </button>
        );
      })}
    </div>
  );
}

const ACCENT_PICKER_OPTIONS: {
  id: CtpAccentId;
  zh: string;
  en: string;
  swatchVar: string;
}[] = [
  { id: "mauve", zh: "锦葵紫", en: "Mauve", swatchVar: "var(--ctp-mauve)" },
  { id: "pink", zh: "樱花粉", en: "Pink", swatchVar: "var(--ctp-pink)" },
  { id: "blue", zh: "矢车菊蓝", en: "Blue", swatchVar: "var(--ctp-blue)" },
  { id: "peach", zh: "蜜桃橙", en: "Peach", swatchVar: "var(--ctp-peach)" },
  { id: "sapphire", zh: "蓝宝石", en: "Sapphire", swatchVar: "var(--ctp-sapphire)" },
  { id: "green", zh: "薄荷绿", en: "Green", swatchVar: "var(--ctp-green)" },
];

export function CtpAccentPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: CtpAccentId;
  onChange: (next: CtpAccentId) => void;
  locale?: CtpLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换粉彩主题主色" : "Select pastel accent"}
      style={{
        borderColor: "var(--ctp-rule)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-pill)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {ACCENT_PICKER_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--ctp-bg-surface1)" : "transparent",
              borderColor: active ? opt.swatchVar : "transparent",
              color: active ? "var(--ctp-ink)" : "var(--ctp-ink-muted)",
              borderRadius: "var(--ctp-radius-pill)",
            }}
            className="ctp-transition ctp-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <span
              style={{ backgroundColor: opt.swatchVar }}
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span>{isZh ? opt.zh : opt.en}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive 14-Accent Click-to-Copy Swatch Matrix reflecting active flavour hexes.
 */
export function CtpSwatchMatrix14({
  flavour,
  activeAccent,
  onSelectAccent,
  locale = "zh",
}: {
  flavour: CtpFlavourId;
  activeAccent?: CtpAccentId;
  onSelectAccent?: (accent: CtpAccentId) => void;
  locale?: CtpLocale;
}) {
  const isZh = locale === "zh";
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleClick = (sw: CtpAccent14Spec) => {
    const hex = sw.hexByFlavour[flavour];
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(hex);
    }
    setCopiedId(sw.id);
    window.setTimeout(() => setCopiedId((cur) => (cur === sw.id ? null : cur)), 1500);
    if (sw.tintId && onSelectAccent) {
      onSelectAccent(sw.tintId);
    }
  };

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
      {CTP_ACCENTS_14.map((sw) => {
        const hex = sw.hexByFlavour[flavour];
        const isCopied = copiedId === sw.id;
        const isCurrentAccent = sw.tintId !== undefined && sw.tintId === activeAccent;
        return (
          <button
            key={sw.id}
            type="button"
            onClick={() => handleClick(sw)}
            style={{
              borderColor: isCurrentAccent || isCopied ? `var(${sw.cssVar})` : "var(--ctp-rule)",
              backgroundColor: "var(--ctp-bg-surface)",
              borderRadius: "var(--ctp-radius-card)",
            }}
            className="ctp-transition group flex min-w-0 cursor-pointer flex-col gap-2 border p-2.5 text-left hover:border-[var(--ctp-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span
                style={{
                  backgroundColor: `var(${sw.cssVar})`,
                  borderColor: "var(--ctp-rule-strong)",
                }}
                className="h-6 w-full rounded-[6px] border"
                aria-hidden="true"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center justify-between gap-1">
                <span className="truncate text-xs font-bold text-[var(--ctp-ink)]">{sw.name}</span>
                <CtpIcon
                  icon={isCopied ? Check : Copy}
                  size="xs"
                  className={
                    isCopied
                      ? "text-[var(--ctp-green-text)]"
                      : "text-[var(--ctp-ink-muted)] opacity-60 group-hover:opacity-100"
                  }
                />
              </div>
              <div className="ctp-mono mt-0.5 flex items-center justify-between gap-1 text-[10px]">
                <span className="truncate text-[var(--ctp-ink-muted)]">
                  {isCopied ? (isZh ? "已复制" : "Copied") : hex}
                </span>
                {isZh ? <span className="truncate text-[var(--ctp-ink-sub)]">{sw.zh}</span> : null}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

const SYNTAX_COLOR: Record<CtpSyntaxTone, string> = {
  plain: "var(--ctp-ink)",
  mauve: "var(--ctp-mauve-text)",
  pink: "var(--ctp-pink-text)",
  blue: "var(--ctp-blue-text)",
  peach: "var(--ctp-peach-text)",
  sapphire: "var(--ctp-sapphire-text)",
  green: "var(--ctp-green-text)",
  teal: "var(--ctp-teal-text)",
  yellow: "var(--ctp-yellow-text)",
  lavender: "var(--ctp-lavender-text)",
  muted: "var(--ctp-ink-muted)",
  accent: "var(--ctp-accent-text)",
};

export function CtpCodeWindow({
  filename,
  badge,
  lines,
  showLineNumbers = true,
  footer,
  className = "",
}: {
  filename: string;
  badge?: string;
  lines: CtpCodeLine[];
  showLineNumbers?: boolean;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--ctp-rule-strong)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <div
        style={{
          borderColor: "var(--ctp-rule)",
          backgroundColor: "var(--ctp-bg-crust)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span
              style={{ backgroundColor: "var(--ctp-red)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--ctp-yellow)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--ctp-green)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
          </div>
          <span className="ctp-mono truncate text-xs font-semibold text-[var(--ctp-ink)]">
            {filename}
          </span>
        </div>
        {badge ? (
          <span className="ctp-mono text-[10px] font-semibold uppercase text-[var(--ctp-accent-text)]">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="overflow-x-auto px-4 py-3.5">
        <pre className="ctp-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="flex">
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--ctp-ink-muted)] opacity-70">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} style={{ color: SYNTAX_COLOR[tok.tone ?? "plain"] }}>
                    {tok.text}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
      </div>

      {footer ? (
        <div
          style={{
            borderColor: "var(--ctp-rule)",
            backgroundColor: "var(--ctp-bg-crust)",
          }}
          className="border-t px-3.5 py-2"
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Interactive Primitives Lab for Catppuccin Pastel (TN-THEME-048).
 */
export function CatppuccinPastelPrimitivesDemo({ locale = "zh" }: { locale?: CtpLocale } = {}) {
  const isZh = locale === "zh";
  const { rootRef, flavour, flavourClass, setFlavour } = useCtpFlavourState();
  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [showLineNumbers, setShowLineNumbers] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SAMPLE_LINES: CtpCodeLine[] = [
    {
      tokens: [{ text: `-- Catppuccin ${flavour} · 14-Accent Pastel Studio`, tone: "muted" }],
    },
    {
      tokens: [
        { text: "require", tone: "blue" },
        { text: "(", tone: "plain" },
        { text: '"catppuccin"', tone: "green" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "sapphire" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  flavour", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: `"${flavour}"`, tone: "green" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  accent", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: `"${accent}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  pink_highlight", tone: "pink" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "peach" },
        { text: ", ", tone: "muted" },
        { text: "card_radius", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: "10", tone: "peach" },
      ],
    },
    {
      tokens: [{ text: "})", tone: "plain" }],
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "tap",
      code: "130MS",
      label: isZh ? "按键微压反馈 (130ms)" : "Keycap Tap Detent (130ms)",
      spec: "130ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 130 * slowFactor,
      accent: "var(--ctp-accent-fill)",
    },
    {
      id: "glide",
      code: "220MS",
      label: isZh ? "四风味切换过渡 (220ms)" : "Flavour Cross-Fade (220ms)",
      spec: "220ms · --ctp-dur-glide · velvet ease",
      durationMs: 220 * slowFactor,
      accent: "var(--ctp-blue-fill)",
    },
    {
      id: "bloom",
      code: "340MS",
      label: isZh ? "同步提示柔滑浮现 (340ms)" : "Sync Toast Settle (340ms)",
      spec: "340ms · translateY(5px → 0) zero bounce",
      durationMs: 340 * slowFactor,
      accent: "var(--ctp-green-fill)",
    },
  ];

  return (
    <div
      ref={rootRef}
      className={`ctp-root ${flavourClass} ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}
    >
      <div className="mx-auto max-w-[1220px] space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Header with Live 4-Flavour + Accent Switchers */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="accent">
                <CtpIcon icon={Coffee} size="xs" />
                <span>CATPPUCCIN PASTEL</span>
              </CtpBadge>
              <CtpBadge tone="pink">4 FLAVOURS · 14 ACCENTS</CtpBadge>
            </div>
            <CtpFlavourSwitcher value={flavour} onChange={setFlavour} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--ctp-rule)" }}
            className="flex flex-wrap items-end justify-between gap-4 border-y py-5"
          >
            <div className="min-w-0">
              <h1 className="ctp-display text-2xl font-bold text-[var(--ctp-ink)] sm:text-3xl">
                {isZh ? "猫布奇诺粉彩 · 原语实验室" : "Catppuccin Pastel · Primitives Lab"}
              </h1>
              <p className="mt-1 text-xs text-[var(--ctp-ink-muted)]">
                {isZh
                  ? "Latte / Frappé / Macchiato / Mocha 四风味实时切换与全部 14 种粉彩主色。"
                  : "Live Latte, Frappé, Macchiato, and Mocha flavour canvases with all 14 canonical pastels."}
              </p>
            </div>
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>
        </header>

        {/* SECTION 01: Full 14-Accent Click-to-Copy Swatch Matrix */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "01 · 14 色粉彩点击复制矩阵" : "01 · 14-ACCENT CLICK-TO-COPY MATRIX"}
              </span>
              <h2 className="ctp-display mt-1 text-xl font-bold text-[var(--ctp-ink)]">
                {isZh
                  ? `当前风味：${flavour.toUpperCase()} — 点击色块复制色值并实时换色`
                  : `Active Flavour: ${flavour.toUpperCase()} — Click Any Swatch to Copy & Tint`}
              </h2>
            </div>
            <CtpBadge tone="blue">14 PASTELS</CtpBadge>
          </div>
          <CtpSwatchMatrix14
            flavour={flavour}
            activeAccent={accent}
            onSelectAccent={setAccent}
            locale={locale}
          />
        </section>

        {/* SECTION 02: Live Lua Buffer & 4-Flavour Reference Strips */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <span className="ctp-mono text-xs font-semibold text-[var(--ctp-ink)]">
                {isZh ? "02 · 实时语法缓冲窗" : "02 · LIVE SYNTAX BUFFER"}
              </span>
              <div className="inline-flex items-center gap-2">
                <span className="ctp-mono text-[10px] uppercase text-[var(--ctp-ink-muted)]">
                  {isZh ? "行号槽" : "LINE NUMBERS"}
                </span>
                <CtpToggle
                  checked={showLineNumbers}
                  onChange={setShowLineNumbers}
                  ariaLabel={isZh ? "切换代码行号显示" : "Toggle line numbers"}
                />
              </div>
            </div>
            <CtpCodeWindow
              filename="~/.config/nvim/lua/catppuccin.lua"
              badge={`${flavour.toUpperCase()} · ${accent.toUpperCase()}`}
              lines={SAMPLE_LINES}
              showLineNumbers={showLineNumbers}
              footer={
                <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--ctp-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--ctp-green-text)]">
                    <CtpIcon icon={GitBranch} size="xs" />
                    <span>main · lua 5.1</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--ctp-accent-text)]">
                    <span>UTF-8 · 10PX CARD</span>
                    <span
                      style={{ backgroundColor: "var(--ctp-accent)" }}
                      className="ctp-cursor-blink inline-block h-3 w-1.5"
                    />
                  </span>
                </div>
              }
            />
          </div>

          <div className="ctp-card flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <CtpLatteMark className="h-9 w-9 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--ctp-ink)]">
                    {isZh ? "四风味阶梯画布对比" : "4-Flavour Surface Ladder"}
                  </div>
                  <div className="ctp-mono text-[11px] text-[var(--ctp-accent-text)]">
                    .ctp-flavour-{flavour} · .ctp-accent-{accent}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {CTP_FLAVOURS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFlavour(item.id)}
                    style={{
                      backgroundColor: `var(${item.baseVar})`,
                      color: `var(${item.textVar})`,
                      borderColor:
                        flavour === item.id ? "var(--ctp-accent)" : "var(--ctp-rule-strong)",
                      borderRadius: "var(--ctp-radius-ctrl)",
                    }}
                    className="ctp-transition cursor-pointer border p-2.5 text-left"
                  >
                    <div className="ctp-mono text-xs font-bold">{item.name}</div>
                    <div className="ctp-mono text-[10px] opacity-80">{item.base}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              <CtpBadge tone="mauve">Mauve</CtpBadge>
              <CtpBadge tone="pink">Pink</CtpBadge>
              <CtpBadge tone="blue">Blue</CtpBadge>
              <CtpBadge tone="peach">Peach</CtpBadge>
              <CtpBadge tone="sapphire">Sapphire</CtpBadge>
              <CtpBadge tone="green">Green</CtpBadge>
            </div>
          </div>
        </section>

        {/* SECTION 03: Interactive Controls & 1.7px Icon Specimen */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="ctp-card min-w-0 space-y-5 p-5 lg:col-span-6">
            <div className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-ink-muted)]">
              {isZh ? "03 · 工作台按钮与表单校验" : "03 · WORKBENCH CONTROLS & INPUT STATES"}
            </div>
            <div className="flex flex-wrap gap-2">
              <CtpButton variant="accent">
                <CtpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "应用主色" : "Apply Accent"}</span>
              </CtpButton>
              <CtpButton variant="pink" onClick={() => setAccent("pink")}>
                <span>Pink</span>
              </CtpButton>
              <CtpButton variant="blue" onClick={() => setAccent("blue")}>
                <span>Blue</span>
              </CtpButton>
              <CtpButton variant="peach" onClick={() => setAccent("peach")}>
                <span>Peach</span>
              </CtpButton>
              <CtpButton variant="accent" loading>
                <span>{isZh ? "同步中..." : "Syncing..."}</span>
              </CtpButton>
              <CtpButton variant="outline" disabled>
                <span>{isZh ? "只读分支" : "Read-Only"}</span>
              </CtpButton>
            </div>

            <div style={{ borderColor: "var(--ctp-rule)" }} className="space-y-3 border-t pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CtpLoader
                  size="sm"
                  label={
                    isZh ? "正在渲染 Whiskers 主题模板..." : "Building Whiskers port templates..."
                  }
                />
                <CtpBadge tone="green">READY</CtpBadge>
              </div>
              <CtpInput
                label={isZh ? "同步仓库标识" : "SYNC VAULT HANDLE"}
                value="LTX-??"
                readOnly
                mono
                error={
                  isZh
                    ? "同步标识格式有误：请以 LTX- 开头并包含至少 4 位字符。"
                    : "Invalid handle: start with LTX- followed by at least 4 characters."
                }
              />
            </div>
          </div>

          <div className="ctp-card min-w-0 p-5 lg:col-span-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "1.7PX 开发者图标体系" : "1.7PX COZY DEVELOPER ICONS"}
              </span>
              <span className="ctp-mono text-[11px] font-semibold text-[var(--ctp-accent-text)]">
                STROKE 1.7PX
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
              {[
                { icon: Terminal, label: "SHELL" },
                { icon: Code2, label: "NVIM" },
                { icon: FileCode2, label: "DOTFILE" },
                { icon: GitBranch, label: "DELTA" },
                { icon: FolderGit2, label: "REPO" },
                { icon: Palette, label: "FLAVOUR" },
                { icon: Coffee, label: "MOCHA" },
                { icon: Command, label: "KEYMAP" },
                { icon: Cpu, label: "BTOP" },
                { icon: Layers, label: "TMUX" },
                { icon: BookMarked, label: "JOURNAL" },
                { icon: Settings2, label: "PREFS" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    borderColor: "var(--ctp-rule)",
                    backgroundColor: "var(--ctp-bg-mantle)",
                  }}
                  className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[8px] border py-3"
                >
                  <CtpIcon icon={item.icon} size="md" className="text-[var(--ctp-accent-text)]" />
                  <span className="ctp-mono text-[9px] text-[var(--ctp-ink-muted)]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: Velvet Motion Curves */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "04 · 丝绒动效节奏" : "04 · VELVET MOTION RHYTHM"}
              </span>
              <h2 className="ctp-display mt-1 text-xl font-bold text-[var(--ctp-ink)]">
                {isZh ? "柔滑换肤过渡曲线" : "Gentle Flavour Cross-Fade"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <CtpButton
                size="sm"
                variant={slowFactor === 2 ? "peach" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× COZY"}</span>
              </CtpButton>
              <CtpButton
                size="sm"
                variant="accent"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <CtpIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重播动效" : "Replay"}</span>
              </CtpButton>
            </div>
          </div>

          <div className="ctp-card divide-y overflow-hidden">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--ctp-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="ctp-mono text-xs font-semibold text-[var(--ctp-accent-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--ctp-ink)]">{track.label}</span>
                  </div>
                  <div className="ctp-mono mt-0.5 text-[11px] text-[var(--ctp-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-[8px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionOpen ? "84%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-[6px]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default CatppuccinPastelPrimitivesDemo;
