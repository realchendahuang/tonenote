import {
  AlertCircle,
  Braces,
  Check,
  Code2,
  Command,
  FileCode2,
  FolderOpen,
  GitBranch,
  Layers,
  Package,
  Play,
  RotateCcw,
  Sliders,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type OdkLocale = "zh" | "en";
export type OdkHueId = "sky" | "lavender" | "sage" | "coral";
export type OdkIconSize = "xs" | "sm" | "md" | "lg";

export type OdkSyntaxTone =
  | "plain"
  | "sky"
  | "coral"
  | "sage"
  | "lavender"
  | "gold"
  | "cyan"
  | "muted"
  | "accent";

export interface OdkCodeToken {
  text: string;
  tone?: OdkSyntaxTone;
  italic?: boolean;
}

export interface OdkCodeLine {
  tokens: OdkCodeToken[];
  active?: boolean;
  cursor?: boolean;
  git?: "added" | "modified" | "deleted";
}

export interface OdkTreeFile {
  name: string;
  git?: "M" | "A" | "D";
  active?: boolean;
}

export function odkHueClass(hue: OdkHueId): string {
  return `odk-accent-${hue}`;
}

/**
 * Clean-room orbital proton/atom ring emblem built strictly from --odk-* tokens.
 */
export function OdkOrbitMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="6"
        fill="var(--odk-bg-deep)"
        stroke="var(--odk-border-strong)"
        strokeWidth="1.5"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="11"
        ry="5.2"
        transform="rotate(-32 18 18)"
        stroke="var(--odk-sky)"
        strokeWidth="1.8"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="11"
        ry="5.2"
        transform="rotate(32 18 18)"
        stroke="var(--odk-lavender)"
        strokeWidth="1.8"
      />
      <circle cx="18" cy="18" r="2.7" fill="var(--odk-sage)" />
      <circle cx="27.2" cy="12.4" r="1.8" fill="var(--odk-coral)" />
    </svg>
  );
}

const ODK_ICON_SPEC: Record<OdkIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function OdkIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: OdkIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ODK_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function OdkLoader({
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
      className={`odk-mono inline-flex items-center gap-2 text-xs text-[var(--odk-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`odk-orbit-spin shrink-0 ${dim}`}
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

export interface OdkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "sky" | "lavender" | "sage" | "coral" | "tray" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function OdkButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: OdkButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<OdkButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--odk-accent-fill)] bg-[var(--odk-accent-fill)] text-[var(--odk-on-accent)] hover:opacity-92",
    sky: "border border-[var(--odk-sky-fill)] bg-[var(--odk-sky-fill)] text-[var(--odk-on-sky)] hover:opacity-92",
    lavender:
      "border border-[var(--odk-lavender-fill)] bg-[var(--odk-lavender-fill)] text-[var(--odk-on-lavender)] hover:opacity-92",
    sage: "border border-[var(--odk-sage-fill)] bg-[var(--odk-sage-fill)] text-[var(--odk-on-sage)] hover:opacity-92",
    coral:
      "border border-[var(--odk-coral-fill)] bg-[var(--odk-coral-fill)] text-[var(--odk-on-coral)] hover:opacity-92",
    tray: "border border-[var(--odk-border-strong)] bg-[var(--odk-bg-surface)] text-[var(--odk-ink)] hover:border-[var(--odk-accent)] hover:text-[var(--odk-accent-text)]",
    outline:
      "border border-[var(--odk-border-strong)] bg-transparent text-[var(--odk-ink)] hover:border-[var(--odk-accent)] hover:text-[var(--odk-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--odk-radius-ctrl)" }}
      className={[
        "odk-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <OdkLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function OdkBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "sky" | "coral" | "sage" | "lavender" | "gold" | "cyan" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--odk-accent)",
      backgroundColor: "var(--odk-accent-soft)",
      color: "var(--odk-accent-text)",
    },
    sky: {
      borderColor: "var(--odk-sky)",
      backgroundColor: "var(--odk-sky-soft)",
      color: "var(--odk-sky-text)",
    },
    coral: {
      borderColor: "var(--odk-coral)",
      backgroundColor: "var(--odk-coral-soft)",
      color: "var(--odk-coral-text)",
    },
    sage: {
      borderColor: "var(--odk-sage)",
      backgroundColor: "var(--odk-sage-soft)",
      color: "var(--odk-sage-text)",
    },
    lavender: {
      borderColor: "var(--odk-lavender)",
      backgroundColor: "var(--odk-lavender-soft)",
      color: "var(--odk-lavender-text)",
    },
    gold: {
      borderColor: "var(--odk-gold)",
      backgroundColor: "var(--odk-gold-soft)",
      color: "var(--odk-gold-text)",
    },
    cyan: {
      borderColor: "var(--odk-cyan)",
      backgroundColor: "var(--odk-cyan-soft)",
      color: "var(--odk-cyan-text)",
    },
    muted: {
      borderColor: "var(--odk-border)",
      backgroundColor: "var(--odk-bg-surface)",
      color: "var(--odk-ink-muted)",
    },
  };

  return (
    <span
      style={{ ...toneStyles[tone], borderRadius: "var(--odk-radius-pill)" }}
      className={`odk-mono inline-flex items-center gap-1 border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.03em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface OdkInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function OdkInput({ label, helper, error, id, className = "", ...props }: OdkInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-semibold text-[var(--odk-ink)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        style={{
          borderRadius: "var(--odk-radius-ctrl)",
          borderColor: error ? "var(--odk-coral)" : "var(--odk-border-strong)",
          backgroundColor: "var(--odk-bg-deep)",
          color: "var(--odk-ink)",
        }}
        className={`odk-mono odk-transition h-10 w-full min-w-0 border px-3 text-xs placeholder:text-[var(--odk-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...props}
      />
      {error ? (
        <p
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--odk-coral-text)]"
        >
          <OdkIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--odk-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function OdkToggle({
  checked,
  onChange,
  label,
  hint,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{ borderRadius: "var(--odk-radius-card)" }}
      className="odk-transition flex w-full cursor-pointer items-center justify-between gap-3 border border-[var(--odk-border)] bg-[var(--odk-bg-surface)] px-3.5 py-2.5 text-left hover:border-[var(--odk-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)] disabled:cursor-not-allowed disabled:opacity-45"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold text-[var(--odk-ink)]">{label}</div>
        {hint ? <div className="mt-0.5 text-xs text-[var(--odk-ink-muted)]">{hint}</div> : null}
      </div>
      <span
        aria-hidden="true"
        style={{
          borderRadius: "var(--odk-radius-pill)",
          borderColor: checked ? "var(--odk-accent)" : "var(--odk-border-strong)",
          backgroundColor: checked ? "var(--odk-accent-soft)" : "var(--odk-bg-deep)",
        }}
        className="flex h-5 w-10 shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            borderRadius: "var(--odk-radius-pill)",
            backgroundColor: checked ? "var(--odk-accent-fill)" : "var(--odk-ink-muted)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="odk-transition h-3.5 w-3.5"
        />
      </span>
    </button>
  );
}

export function OdkTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Editor sections",
}: {
  items: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderRadius: "var(--odk-radius-card)" }}
      className="inline-flex flex-wrap items-center gap-1 border border-[var(--odk-border)] bg-[var(--odk-bg-surface)] p-1"
    >
      {items.map((item) => {
        const selected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            style={
              selected
                ? {
                    borderRadius: "var(--odk-radius-ctrl)",
                    backgroundColor: "var(--odk-accent-fill)",
                    color: "var(--odk-on-accent)",
                  }
                : {
                    borderRadius: "var(--odk-radius-ctrl)",
                    backgroundColor: "transparent",
                    color: "var(--odk-ink-sub)",
                  }
            }
            className="odk-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-semibold hover:text-[var(--odk-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="odk-mono text-[11px]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function OdkHuePicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: OdkHueId;
  onChange: (next: OdkHueId) => void;
  locale?: OdkLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: OdkHueId; label: string; dotVar: string }> = [
    { id: "sky", label: isZh ? "晴空蓝" : "Sky", dotVar: "var(--odk-sky)" },
    { id: "lavender", label: isZh ? "薰衣草" : "Lavender", dotVar: "var(--odk-lavender)" },
    { id: "sage", label: isZh ? "鼠尾草" : "Sage", dotVar: "var(--odk-sage)" },
    { id: "coral", label: isZh ? "珊瑚红" : "Coral", dotVar: "var(--odk-coral)" },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 One Dark 主色调" : "Switch One Dark accent hue"}
      className="inline-flex flex-wrap items-center gap-1.5"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              borderRadius: "var(--odk-radius-pill)",
              borderColor: active ? "var(--odk-accent)" : "var(--odk-border)",
              backgroundColor: active ? "var(--odk-accent-soft)" : "var(--odk-bg-card)",
              color: active ? "var(--odk-accent-text)" : "var(--odk-ink-sub)",
            }}
            className="odk-mono odk-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--odk-accent)]"
          >
            <span
              style={{ backgroundColor: opt.dotVar }}
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const SYNTAX_TONE_COLOR: Record<OdkSyntaxTone, string> = {
  plain: "var(--odk-ink)",
  sky: "var(--odk-sky-text)",
  coral: "var(--odk-coral-text)",
  sage: "var(--odk-sage-text)",
  lavender: "var(--odk-lavender-text)",
  gold: "var(--odk-gold-text)",
  cyan: "var(--odk-cyan-text)",
  muted: "var(--odk-ink-muted)",
  accent: "var(--odk-accent-text)",
};

/**
 * Authentic Atom / VS Code One Dark Workbench Pane with 2px Top-Border Tabs,
 * Optional Tree-View Sidebar, 3px Git Gutter Diff Bars, and Docked Status Bar.
 */
export function OdkWorkbenchPane({
  filename,
  secondaryTab = "base16-onedark.yaml",
  language = "TypeScript JSX",
  branch = "main*",
  lines,
  treeFiles,
  enableItalics = true,
  showTree = true,
}: {
  filename: string;
  secondaryTab?: string;
  language?: string;
  branch?: string;
  lines: OdkCodeLine[];
  treeFiles?: OdkTreeFile[];
  enableItalics?: boolean;
  showTree?: boolean;
}) {
  const defaultTree: OdkTreeFile[] = treeFiles ?? [
    { name: filename, git: "M", active: true },
    { name: "one-dark-ui.less", git: "A" },
    { name: "syntax-vars.less", git: "M" },
    { name: "keymap.cson" },
  ];

  return (
    <div
      style={{
        borderRadius: "var(--odk-radius-card)",
        borderColor: "var(--odk-border-strong)",
        backgroundColor: "var(--odk-bg-deep)",
      }}
      className="min-w-0 overflow-hidden border"
    >
      {/* Top Atom Tab Bar with 2px Accent Indicator */}
      <div
        style={{
          backgroundColor: "var(--odk-bg-deep)",
          borderColor: "var(--odk-border)",
        }}
        className="flex items-center justify-between gap-2 border-b pr-3"
      >
        <div className="flex min-w-0 items-center">
          <span
            style={{
              backgroundColor: "var(--odk-bg)",
              borderTopColor: "var(--odk-accent)",
              borderRightColor: "var(--odk-border)",
            }}
            className="odk-mono truncate border-t-2 border-r px-3.5 py-2 text-xs font-semibold text-[var(--odk-ink)]"
          >
            {filename}
          </span>
          <span className="odk-mono hidden truncate px-3 py-2 text-xs text-[var(--odk-ink-muted)] sm:inline">
            {secondaryTab}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span style={{ backgroundColor: "var(--odk-coral)" }} className="h-2 w-2 rounded-full" />
          <span style={{ backgroundColor: "var(--odk-gold)" }} className="h-2 w-2 rounded-full" />
          <span style={{ backgroundColor: "var(--odk-sage)" }} className="h-2 w-2 rounded-full" />
        </div>
      </div>

      {/* Main Split: Collapsible Tree-View + Code Buffer w/ Git Gutter */}
      <div style={{ backgroundColor: "var(--odk-bg)" }} className="flex min-w-0 items-stretch">
        {showTree ? (
          <aside
            aria-label="Project Tree View"
            style={{
              backgroundColor: "var(--odk-bg-deep)",
              borderColor: "var(--odk-border)",
            }}
            className="hidden w-40 shrink-0 flex-col border-r p-2.5 sm:flex"
          >
            <div className="odk-mono mb-2 flex items-center gap-1.5 text-[10px] font-bold tracking-[0.08em] text-[var(--odk-ink-muted)] uppercase">
              <OdkIcon icon={FolderOpen} size="xs" />
              <span>proton-lab</span>
            </div>
            <ul className="space-y-1">
              {defaultTree.map((file) => (
                <li
                  key={file.name}
                  style={{
                    borderRadius: "var(--odk-radius-ctrl)",
                    backgroundColor: file.active ? "var(--odk-bg-active)" : "transparent",
                  }}
                  className="odk-mono flex items-center justify-between gap-1 px-2 py-1 text-[11px]"
                >
                  <span
                    className={`truncate ${
                      file.active
                        ? "font-semibold text-[var(--odk-ink)]"
                        : file.git === "M"
                          ? "text-[var(--odk-gold-text)]"
                          : file.git === "A"
                            ? "text-[var(--odk-sage-text)]"
                            : "text-[var(--odk-ink-sub)]"
                    }`}
                  >
                    {file.name}
                  </span>
                  {file.git ? (
                    <span
                      className={`shrink-0 text-[10px] font-bold ${
                        file.git === "M"
                          ? "text-[var(--odk-gold-text)]"
                          : file.git === "A"
                            ? "text-[var(--odk-sage-text)]"
                            : "text-[var(--odk-coral-text)]"
                      }`}
                    >
                      {file.git}
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}

        {/* Scrollable Code Plane */}
        <div className="min-w-0 flex-1 overflow-x-auto py-3">
          <div className="odk-mono min-w-[360px] text-xs leading-[1.75]">
            {lines.map((line, idx) => (
              <div
                key={`${filename}-line-${idx}`}
                style={{
                  backgroundColor: line.active ? "var(--odk-bg-active)" : "transparent",
                }}
                className="flex items-center px-2.5"
              >
                {/* 3px Vertical Atom Git Diff Gutter */}
                <span
                  aria-hidden="true"
                  style={{
                    backgroundColor:
                      line.git === "added"
                        ? "var(--odk-sage)"
                        : line.git === "modified"
                          ? "var(--odk-gold)"
                          : line.git === "deleted"
                            ? "var(--odk-coral)"
                            : "transparent",
                  }}
                  className="mr-2 h-4 w-[3px] shrink-0 rounded-[1px]"
                />
                {/* Line Number */}
                <span className="mr-3 w-5 shrink-0 text-right text-[11px] text-[var(--odk-ink-muted)] select-none">
                  {idx + 1}
                </span>
                {/* Syntax Tokens */}
                <span className="whitespace-pre">
                  {line.tokens.map((tok, tIdx) => (
                    <span
                      key={`${idx}-${tIdx}-${tok.text}`}
                      style={{ color: SYNTAX_TONE_COLOR[tok.tone ?? "plain"] }}
                      className={enableItalics && tok.italic ? "italic" : undefined}
                    >
                      {tok.text}
                    </span>
                  ))}
                  {line.cursor ? (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: "var(--odk-accent)" }}
                      className="odk-caret-pulse ml-0.5 inline-block h-3.5 w-[2px] align-middle"
                    />
                  ) : null}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Docked Atom Status Bar */}
      <footer
        style={{
          backgroundColor: "var(--odk-bg-deep)",
          borderColor: "var(--odk-border)",
        }}
        className="odk-mono flex flex-wrap items-center justify-between gap-2 border-t px-3 py-1.5 text-[11px] text-[var(--odk-ink-muted)]"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--odk-accent-text)]">
            <OdkIcon icon={GitBranch} size="xs" />
            {branch}
          </span>
          <span>UTF-8 · LF</span>
        </div>
        <div className="flex items-center gap-3">
          <span>{language}</span>
          <span className="text-[var(--odk-sage-text)]">0 errors</span>
        </div>
      </footer>
    </div>
  );
}

/**
 * Interactive One Dark Atom Primitives Lab (default export).
 */
export default function OneDarkAtomPrimitivesLab({ locale = "zh" }: { locale?: OdkLocale }) {
  const isZh = locale === "zh";
  const [hue, setHue] = React.useState<OdkHueId>("sky");
  const [tab, setTab] = React.useState<"palette" | "controls" | "ide">("palette");
  const [enableItalics, setEnableItalics] = React.useState(true);
  const [showTree, setShowTree] = React.useState(true);
  const [pkgInput, setPkgInput] = React.useState("one-dark-syntax");
  const [pkgErr, setPkgErr] = React.useState("");
  const [publishing, setPublishing] = React.useState(false);

  const SWATCHES = [
    { token: "--odk-bg", label: isZh ? "主画布板岩 / 浅纸" : "One Dark Slate / Light" },
    { token: "--odk-bg-deep", label: isZh ? "Tree-View 侧栏槽" : "Sidebar & Tab Well" },
    { token: "--odk-bg-active", label: isZh ? "当前行选区" : "Active Line Band" },
    { token: "--odk-sky", label: isZh ? "晴空蓝 #61AFEF" : "One Sky #61AFEF" },
    { token: "--odk-coral", label: isZh ? "珊瑚红 #E06C75" : "One Coral #E06C75" },
    { token: "--odk-sage", label: isZh ? "鼠尾草 #98C379" : "One Sage #98C379" },
    { token: "--odk-lavender", label: isZh ? "薰衣草 #C678DD" : "One Lavender #C678DD" },
    { token: "--odk-gold", label: isZh ? "麦穗金 #E5C07B" : "One Gold #E5C07B" },
  ];

  const SAMPLE_LINES: OdkCodeLine[] = [
    {
      tokens: [{ text: "// base16-onedark.yaml · Atom One Dark Pro", tone: "muted", italic: true }],
    },
    {
      git: "added",
      tokens: [
        { text: "export ", tone: "lavender", italic: true },
        { text: "function ", tone: "lavender", italic: true },
        { text: "activateTheme", tone: "sky" },
        { text: "(", tone: "plain" },
        { text: "mode", tone: "coral" },
        { text: ": ", tone: "cyan" },
        { text: "OneDarkMode", tone: "gold" },
        { text: ") {", tone: "plain" },
      ],
    },
    {
      active: true,
      cursor: true,
      git: "modified",
      tokens: [
        { text: "  return ", tone: "lavender", italic: true },
        { text: `{ accent: `, tone: "plain" },
        { text: `"${hue}"`, tone: "sage" },
        { text: `, italics: `, tone: "plain" },
        { text: String(enableItalics), tone: "gold" },
        { text: " };", tone: "plain" },
      ],
    },
    {
      tokens: [{ text: "}", tone: "plain" }],
    },
  ];

  const triggerVerify = () => {
    if (!pkgInput.trim() || !/^[a-z0-9-]+$/.test(pkgInput.trim())) {
      setPkgErr(
        isZh
          ? "APM 包名仅允许小写字母、数字与短横线。"
          : "APM package slug must use lowercase kebab-case only."
      );
      return;
    }
    setPkgErr("");
    setPublishing(true);
    window.setTimeout(() => setPublishing(false), 620);
  };

  return (
    <div className={`odk-root ${odkHueClass(hue)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--odk-border)] pb-5">
          <div className="flex min-w-0 items-start gap-3">
            <OdkOrbitMark className="h-11 w-11 shrink-0" />
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <OdkBadge tone="accent">TN-BRAND-197 · ONE DARK PRO</OdkBadge>
                <OdkBadge tone="lavender">BASE16 YAML · MIT</OdkBadge>
                <OdkBadge tone="sage">WCAG AA &gt;= 4.58:1</OdkBadge>
              </div>
              <h1 className="odk-display text-2xl font-bold text-[var(--odk-ink)] sm:text-3xl">
                {isZh ? "One Dark Atom 原语实验室" : "One Dark Atom Primitives Lab"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <OdkHuePicker value={hue} onChange={setHue} locale={locale} />
            <OdkTabs
              value={tab}
              onChange={setTab}
              ariaLabel={isZh ? "原语分类" : "Primitive tabs"}
              items={[
                { id: "palette", label: isZh ? "六色光谱" : "6-Hue Slate" },
                { id: "controls", label: isZh ? "七态控件" : "7-State UI" },
                { id: "ide", label: isZh ? "IDE 视窗" : "IDE Pane" },
              ]}
            />
          </div>
        </div>

        {/* Row 1: IDE Pane + 6-Hue Swatch Ledger */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <OdkWorkbenchPane
              filename="proton-theme.ts"
              secondaryTab="one-dark-ui.less"
              lines={SAMPLE_LINES}
              enableItalics={enableItalics}
              showTree={showTree}
            />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <OdkToggle
                checked={enableItalics}
                onChange={setEnableItalics}
                label={isZh ? "One Dark Pro 斜体关键词" : "One Dark Pro Italics"}
                hint={
                  isZh ? "JetBrains Mono 真斜体注释与语法" : "JetBrains Mono true italic scopes"
                }
              />
              <OdkToggle
                checked={showTree}
                onChange={setShowTree}
                label={isZh ? "显示 Tree-View 侧栏" : "Show Tree-View Sidebar"}
                hint={isZh ? "含 Git M/A/D 状态着色" : "Includes Git M/A/D file badges"}
              />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="odk-card space-y-4 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                  {isZh ? "冷静板岩与六色光谱账本" : "Cool Slate & 6-Hue Swatch Ledger"}
                </h2>
                <OdkBadge tone="muted">#282C34 / #FAFAFA</OdkBadge>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {SWATCHES.map((sw) => (
                  <div key={sw.token} className="odk-tray flex items-center gap-2.5 p-2.5">
                    <span
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderColor: "var(--odk-border-strong)",
                      }}
                      className="h-7 w-7 shrink-0 rounded-[4px] border"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <div className="odk-mono truncate text-[11px] font-semibold text-[var(--odk-ink)]">
                        {sw.token}
                      </div>
                      <div className="truncate text-[11px] text-[var(--odk-ink-muted)]">
                        {sw.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <OdkBadge tone="sky">Sky</OdkBadge>
                <OdkBadge tone="coral">Coral</OdkBadge>
                <OdkBadge tone="sage">Sage</OdkBadge>
                <OdkBadge tone="lavender">Lavender</OdkBadge>
                <OdkBadge tone="gold">Gold</OdkBadge>
                <OdkBadge tone="cyan">Cyan</OdkBadge>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: 7-State Controls & 1.6px Icon Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="odk-card space-y-4 p-4 sm:p-5">
              <h2 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                {isZh ? "七态 IDE 控件与校验矩阵" : "7-State IDE Control Matrix"}
              </h2>
              <div className="flex flex-wrap gap-2">
                <OdkButton variant="accent" loading={publishing} onClick={triggerVerify}>
                  <OdkIcon icon={Play} size="xs" />
                  {isZh ? "校验 APM 包名" : "Verify Package"}
                </OdkButton>
                <OdkButton variant="lavender">Lavender CTA</OdkButton>
                <OdkButton variant="sage">Sage CTA</OdkButton>
                <OdkButton variant="coral">Coral Alert</OdkButton>
                <OdkButton variant="tray">Tray</OdkButton>
                <OdkButton variant="outline" disabled>
                  {isZh ? "已禁用" : "Disabled"}
                </OdkButton>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <OdkInput
                  label={isZh ? "APM 主题包标识 (kebab-case)" : "APM Package Slug (kebab-case)"}
                  value={pkgInput}
                  onChange={(e) => setPkgInput(e.target.value)}
                  error={pkgErr}
                  helper={
                    isZh
                      ? "输入大写字母并点击「校验 APM 包名」测试珊瑚红报错"
                      : "Type uppercase chars and click Verify Package to trigger alert state"
                  }
                />
                <div className="odk-tray flex items-center justify-between gap-2 p-3">
                  <OdkLoader
                    size="sm"
                    label={isZh ? "轨道加载器 (0.9s)" : "Orbital loader (0.9s)"}
                  />
                  <OdkButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setPkgInput("one-dark-syntax");
                      setPkgErr("");
                    }}
                  >
                    <OdkIcon icon={RotateCcw} size="xs" />
                    {isZh ? "重置" : "Reset"}
                  </OdkButton>
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="odk-card space-y-4 p-4 sm:p-5">
              <h2 className="odk-display text-sm font-bold text-[var(--odk-ink)]">
                {isZh ? "1.6px Octicon 风格开发图标" : "1.6px Developer Icon Scale"}
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { icon: FolderOpen, name: "Tree" },
                  { icon: GitBranch, name: "Branch" },
                  { icon: Command, name: "Palette" },
                  { icon: Package, name: "APM" },
                  { icon: Braces, name: "Scopes" },
                  { icon: Code2, name: "Syntax" },
                  { icon: FileCode2, name: "Buffer" },
                  { icon: Terminal, name: "Shell" },
                  { icon: Layers, name: "Panes" },
                  { icon: Sliders, name: "Prefs" },
                  { icon: Check, name: "Pass" },
                  { icon: AlertCircle, name: "Lint" },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="odk-tray flex flex-col items-center gap-1.5 p-2.5 text-[var(--odk-ink)]"
                  >
                    <OdkIcon icon={item.icon} size="md" />
                    <span className="odk-mono text-[10px] text-[var(--odk-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
