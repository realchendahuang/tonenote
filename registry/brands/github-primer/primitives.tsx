import * as React from "react";
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Columns2,
  FileCode2,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
  GitPullRequestDraft,
  KeyRound,
  MessageSquare,
  Play,
  Rows3,
  ShieldCheck,
  Terminal,
} from "lucide-react";

/**
 * Clean-room geometric git-branch fork emblem for ForgeHub / Primer study.
 * Zero proprietary GitHub Octocat logos or trademarks.
 */
export function PrimerForgeMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="6"
        fill="var(--prm-bg-subtle)"
        stroke="var(--prm-border)"
        strokeWidth="1.5"
      />
      <circle cx="9.5" cy="8.5" r="2.25" stroke="var(--prm-fg-strong)" strokeWidth="1.6" />
      <circle cx="18.5" cy="8.5" r="2.25" stroke="var(--prm-green-fg)" strokeWidth="1.6" />
      <circle cx="9.5" cy="19.5" r="2.25" stroke="var(--prm-fg-strong)" strokeWidth="1.6" />
      <path
        d="M9.5 10.75V17.25M18.5 10.75C18.5 14 14 14 9.5 15.25"
        stroke="var(--prm-fg-strong)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type PrimerIconSize = "xs" | "sm" | "md" | "lg";

const PRIMER_ICON_SPECS: Record<PrimerIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 20, stroke: 1.5 },
};

export function PrimerIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PrimerIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PRIMER_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export type PrimerSubTheme = "auto" | "dark-default" | "dark-dimmed" | "dark-hc";

export function PrimerThemeWrapper({
  theme = "auto",
  className = "",
  children,
}: {
  theme?: PrimerSubTheme;
  className?: string;
  children: React.ReactNode;
}) {
  const themeClass =
    theme === "dark-default"
      ? "prm-theme-dark-default"
      : theme === "dark-dimmed"
        ? "prm-theme-dark-dimmed"
        : theme === "dark-hc"
          ? "prm-theme-dark-hc"
          : "";

  return (
    <div
      style={{
        backgroundColor: "var(--prm-bg)",
        color: "var(--prm-fg)",
        fontFamily: "var(--prm-font-sans)",
      }}
      className={`min-h-full w-full overflow-x-hidden ${themeClass} ${className}`}
    >
      {children}
    </div>
  );
}

export function PrimerThemeSwitcher({
  value,
  onChange,
  locale = "zh",
}: {
  value: PrimerSubTheme;
  onChange: (next: PrimerSubTheme) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const options: {
    id: PrimerSubTheme;
    label: string;
    swatch: string;
    border: string;
  }[] = [
    {
      id: "auto",
      label: isZh ? "跟随模式" : "Auto",
      swatch: "linear-gradient(135deg, #ffffff 50%, #0d1117 50%)",
      border: "#8b949e",
    },
    {
      id: "dark-default",
      label: "Default #0d1117",
      swatch: "#0d1117",
      border: "#3d444d",
    },
    {
      id: "dark-dimmed",
      label: "Dimmed #212830",
      swatch: "#212830",
      border: "#3d444d",
    },
    {
      id: "dark-hc",
      label: isZh ? "高对比 #010409" : "High Contrast #010409",
      swatch: "#010409",
      border: "#b7bdc8",
    },
  ];

  return (
    <div
      role="group"
      aria-label="Primer dark theme switcher"
      style={{
        backgroundColor: "var(--prm-bg-subtle)",
        borderColor: "var(--prm-border)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-[6px] border p-1"
    >
      {options.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--prm-bg)" : "transparent",
              color: active ? "var(--prm-fg-strong)" : "var(--prm-fg-muted)",
              borderColor: active ? "var(--prm-border)" : "transparent",
              fontFamily: "var(--prm-font-sans)",
            }}
            className="prm-btn prm-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] border px-2 py-1 text-[11.5px] font-medium whitespace-nowrap"
          >
            <span
              aria-hidden="true"
              style={{ background: opt.swatch, borderColor: opt.border }}
              className="h-2.5 w-2.5 shrink-0 rounded-full border"
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function PrimerCounter({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        backgroundColor: "var(--prm-bg-neutral-muted)",
        color: "var(--prm-fg)",
        fontFamily: "var(--prm-font-sans)",
      }}
      className="prm-tabular inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] leading-4 font-semibold"
    >
      {children}
    </span>
  );
}

export function PrimerSpinner({
  size = "sm",
  label = "Loading",
  className = "",
}: {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}) {
  const dims =
    size === "lg"
      ? { width: 28, height: 28, borderWidth: 3 }
      : size === "md"
        ? { width: 18, height: 18, borderWidth: 2 }
        : { width: 14, height: 14, borderWidth: 2 };
  return (
    <span
      role="status"
      aria-label={label}
      style={dims}
      className={`prm-spinner shrink-0 ${className}`}
    />
  );
}

export function PrimerSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`prm-skeleton ${className}`} />;
}

export function PrimerInput({
  id,
  label,
  helperText,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
}) {
  const errId = error ? `${id}-error` : undefined;
  return (
    <div className="space-y-1">
      {label ? (
        <label htmlFor={id} className="block text-xs font-medium text-[var(--prm-fg)]">
          {label}
        </label>
      ) : null}
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={errId}
        style={{
          backgroundColor: "var(--prm-bg)",
          borderColor: error ? "var(--prm-red-fg)" : "var(--prm-border)",
          color: "var(--prm-fg-strong)",
          fontFamily: "var(--prm-font-sans)",
        }}
        className={`prm-focus h-8.5 w-full rounded-[6px] border px-2.5 text-[13px] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      />
      {error ? (
        <p id={errId} role="alert" className="text-[11.5px] font-medium text-[var(--prm-red-fg)]">
          {error}
        </p>
      ) : helperText ? (
        <p className="text-[11.5px] text-[var(--prm-fg-muted)]">{helperText}</p>
      ) : null}
    </div>
  );
}

export interface PrimerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "default" | "danger" | "invisible";
  size?: "sm" | "md" | "lg";
  count?: number;
  loading?: boolean;
}

export function PrimerButton({
  variant = "default",
  size = "md",
  count,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: PrimerButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-[13px] gap-1.5";

  const variantStyle: Record<
    NonNullable<PrimerButtonProps["variant"]>,
    React.CSSProperties
  > = {
    primary: {
      backgroundColor: "var(--prm-green)",
      color: "var(--prm-on-color)",
      borderColor: "rgba(255, 255, 255, 0.14)",
      boxShadow: "var(--prm-btn-shadow)",
    },
    default: {
      backgroundColor: "var(--prm-btn-bg)",
      color: "var(--prm-fg)",
      borderColor: "var(--prm-btn-border)",
      boxShadow: "var(--prm-btn-shadow)",
    },
    danger: {
      backgroundColor: "var(--prm-btn-bg)",
      color: "var(--prm-red-fg)",
      borderColor: "var(--prm-btn-border)",
      boxShadow: "var(--prm-btn-shadow)",
    },
    invisible: {
      backgroundColor: "transparent",
      color: "var(--prm-fg)",
      borderColor: "transparent",
    },
  };

  const hoverClass =
    variant === "primary"
      ? "hover:brightness-110"
      : variant === "danger"
        ? "hover:bg-[var(--prm-red)] hover:text-[var(--prm-on-color)] hover:border-[var(--prm-red)]"
        : variant === "invisible"
          ? "hover:bg-[var(--prm-bg-hover)]"
          : "hover:bg-[var(--prm-btn-hover)]";

  return (
    <button
      type="button"
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--prm-font-sans)",
        ...variantStyle[variant],
        ...style,
      }}
      className={[
        "prm-btn inline-flex select-none items-center justify-center border font-medium whitespace-nowrap cursor-pointer",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        hoverClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <PrimerSpinner
          size="sm"
          className={variant === "primary" ? "!border-white/30 !border-t-white" : ""}
        />
      ) : null}
      {children}
      {count !== undefined ? <PrimerCounter>{count}</PrimerCounter> : null}
    </button>
  );
}

export type PrimerPullStatus = "open" | "merged" | "closed" | "draft";

export function PrimerStatePill({
  status,
  locale = "zh",
}: {
  status: PrimerPullStatus;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const specs: Record<
    PrimerPullStatus,
    {
      bg: string;
      border: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
      label: string;
    }
  > = {
    open: {
      bg: "var(--prm-green)",
      border: "var(--prm-green-border)",
      icon: GitPullRequest,
      label: isZh ? "Open · 开放" : "Open",
    },
    merged: {
      bg: "var(--prm-purple)",
      border: "var(--prm-purple-border)",
      icon: GitMerge,
      label: isZh ? "Merged · 已合并" : "Merged",
    },
    closed: {
      bg: "var(--prm-red)",
      border: "var(--prm-red-border)",
      icon: GitPullRequestClosed,
      label: isZh ? "Closed · 已关闭" : "Closed",
    },
    draft: {
      bg: "var(--prm-draft-bg)",
      border: "var(--prm-border-emphasis)",
      icon: GitPullRequestDraft,
      label: isZh ? "Draft · 草稿" : "Draft",
    },
  };

  const s = specs[status];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: "var(--prm-on-color)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs leading-5 font-semibold whitespace-nowrap"
    >
      <PrimerIcon icon={s.icon} size="xs" />
      <span>{s.label}</span>
    </span>
  );
}

export type PrimerLabelTone = "blue" | "green" | "purple" | "red" | "amber" | "neutral";

export function PrimerLabel({
  tone = "neutral",
  children,
}: {
  tone?: PrimerLabelTone;
  children: React.ReactNode;
}) {
  const map: Record<PrimerLabelTone, { bg: string; fg: string; border: string }> = {
    blue: {
      bg: "var(--prm-blue-muted)",
      fg: "var(--prm-blue-fg)",
      border: "var(--prm-blue-border)",
    },
    green: {
      bg: "var(--prm-green-muted)",
      fg: "var(--prm-green-fg)",
      border: "var(--prm-green-border)",
    },
    purple: {
      bg: "var(--prm-purple-muted)",
      fg: "var(--prm-purple-fg)",
      border: "var(--prm-purple-border)",
    },
    red: {
      bg: "var(--prm-red-muted)",
      fg: "var(--prm-red-fg)",
      border: "var(--prm-red-border)",
    },
    amber: {
      bg: "var(--prm-amber-muted)",
      fg: "var(--prm-amber-fg)",
      border: "var(--prm-amber-border)",
    },
    neutral: {
      bg: "var(--prm-bg-subtle)",
      fg: "var(--prm-fg-muted)",
      border: "var(--prm-border)",
    },
  };

  const t = map[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.fg,
        borderColor: t.border,
      }}
      className="inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] leading-4 font-semibold whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function PrimerKbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      style={{
        backgroundColor: "var(--prm-bg-subtle)",
        borderColor: "var(--prm-border)",
        color: "var(--prm-fg-muted)",
        fontFamily: "var(--prm-font-mono)",
        boxShadow: "inset 0 -1px 0 var(--prm-border)",
      }}
      className="inline-flex items-center rounded-[5px] border px-1.5 py-0.5 text-[11px] leading-none font-medium"
    >
      {children}
    </kbd>
  );
}

export function PrimerToggle({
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
        backgroundColor: checked ? "var(--prm-blue)" : "var(--prm-bg-subtle)",
        borderColor: checked ? "var(--prm-blue)" : "var(--prm-border-emphasis)",
      }}
      className="prm-btn prm-focus inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border p-0.5"
    >
      <span
        style={{ backgroundColor: checked ? "var(--prm-on-color)" : "var(--prm-fg-muted)" }}
        className={`block h-3.5 w-3.5 rounded-full transition-transform duration-100 ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export interface PrimerDiffLine {
  type: "hunk" | "context" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  text: string;
  highlight?: string;
}

export interface PrimerInlineComment {
  id: string;
  author: string;
  badge?: string;
  timeZh: string;
  timeEn: string;
  bodyZh: string;
  bodyEn: string;
}

function renderHighlightedCode(text: string, highlight?: string, wordBg?: string) {
  if (!highlight) return text;
  const idx = text.indexOf(highlight);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <span
        style={{ backgroundColor: wordBg }}
        className="rounded-[2px] px-0.5"
      >
        {highlight}
      </span>
      {text.slice(idx + highlight.length)}
    </>
  );
}

/**
 * Authentic GitHub Primer Code Diff Engine
 * Supports live Unified vs Split views, green + / red - gutters, word highlights,
 * and collapsible inline review comment threads.
 */
export function PrimerCodeDiffEngine({
  filePath,
  additions,
  deletions,
  lines,
  commentAfterIndex = 4,
  initialComments = [],
  defaultView = "unified",
  locale = "zh",
}: {
  filePath: string;
  additions: number;
  deletions: number;
  lines: PrimerDiffLine[];
  commentAfterIndex?: number;
  initialComments?: PrimerInlineComment[];
  defaultView?: "unified" | "split";
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"unified" | "split">(defaultView);
  const [collapsed, setCollapsed] = React.useState(false);
  const [resolved, setResolved] = React.useState(false);
  const [comments, setComments] =
    React.useState<PrimerInlineComment[]>(initialComments);
  const [replyText, setReplyText] = React.useState("");

  const submitReply = () => {
    const trimmed = replyText.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: "you",
        badge: isZh ? "评审者" : "Reviewer",
        timeZh: "刚刚",
        timeEn: "just now",
        bodyZh: trimmed,
        bodyEn: trimmed,
      },
    ]);
    setReplyText("");
  };

  // Pair lines for Split View
  const splitRows = React.useMemo(() => {
    const rows: { left?: PrimerDiffLine; right?: PrimerDiffLine; hunk?: string }[] = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.type === "hunk") {
        rows.push({ hunk: line.text });
        i++;
      } else if (line.type === "context") {
        rows.push({ left: line, right: line });
        i++;
      } else if (line.type === "del") {
        const dels: PrimerDiffLine[] = [];
        while (i < lines.length && lines[i].type === "del") {
          dels.push(lines[i]);
          i++;
        }
        const adds: PrimerDiffLine[] = [];
        while (i < lines.length && lines[i].type === "add") {
          adds.push(lines[i]);
          i++;
        }
        const count = Math.max(dels.length, adds.length);
        for (let k = 0; k < count; k++) {
          rows.push({ left: dels[k], right: adds[k] });
        }
      } else {
        rows.push({ right: line });
        i++;
      }
    }
    return rows;
  }, [lines]);

  const renderInlineThread = () => {
    if (comments.length === 0) return null;
    return (
      <div
        style={{
          backgroundColor: "var(--prm-bg)",
          borderColor: "var(--prm-border)",
        }}
        className="border-y p-3"
      >
        <div
          style={{
            backgroundColor: "var(--prm-bg)",
            borderColor: "var(--prm-border)",
          }}
          className="prm-reveal mx-auto max-w-3xl overflow-hidden rounded-[6px] border"
        >
          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 text-xs"
          >
            <div className="flex items-center gap-1.5 font-medium text-[var(--prm-fg)]">
              <PrimerIcon icon={MessageSquare} size="xs" className="text-[var(--prm-fg-muted)]" />
              <span>
                {isZh ? "行内代码评审线程" : "Inline review thread"} ({comments.length})
              </span>
              {resolved ? (
                <PrimerLabel tone="purple">
                  {isZh ? "已解决" : "Resolved"}
                </PrimerLabel>
              ) : null}
            </div>
            <PrimerButton
              variant="default"
              size="sm"
              onClick={() => setResolved((r) => !r)}
            >
              <PrimerIcon icon={Check} size="xs" />
              <span>
                {resolved
                  ? isZh
                    ? "重新打开"
                    : "Unresolve"
                  : isZh
                    ? "标记已解决"
                    : "Resolve conversation"}
              </span>
            </PrimerButton>
          </div>

          {!resolved ? (
            <div className="divide-y divide-[var(--prm-border-muted)]">
              {comments.map((c) => (
                <div key={c.id} className="space-y-1 px-3 py-2.5 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[var(--prm-fg-strong)]">
                      @{c.author}
                    </span>
                    {c.badge ? <PrimerLabel tone="neutral">{c.badge}</PrimerLabel> : null}
                    <span className="text-[11px] text-[var(--prm-fg-muted)]">
                      {isZh ? c.timeZh : c.timeEn}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[var(--prm-fg)]">
                    {isZh ? c.bodyZh : c.bodyEn}
                  </p>
                </div>
              ))}
              <div
                style={{ backgroundColor: "var(--prm-bg-subtle)" }}
                className="flex flex-wrap items-center gap-2 px-3 py-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") submitReply();
                  }}
                  placeholder={
                    isZh ? "输入行内评审回复，回车发送…" : "Reply to this review thread..."
                  }
                  style={{
                    backgroundColor: "var(--prm-bg)",
                    borderColor: "var(--prm-border)",
                    color: "var(--prm-fg)",
                  }}
                  className="prm-focus h-7 min-w-0 flex-1 rounded-[6px] border px-2.5 text-xs"
                />
                <PrimerButton variant="primary" size="sm" onClick={submitReply}>
                  {isZh ? "回复" : "Comment"}
                </PrimerButton>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prm-bg)",
        borderColor: "var(--prm-border)",
      }}
      className="min-w-0 overflow-hidden rounded-[6px] border"
    >
      {/* Diff File Header */}
      <div
        style={{
          backgroundColor: "var(--prm-bg-subtle)",
          borderColor: "var(--prm-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2"
      >
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle file diff"
            className="prm-focus cursor-pointer rounded-[4px] p-0.5 text-[var(--prm-fg-muted)] hover:text-[var(--prm-fg)]"
          >
            <PrimerIcon icon={collapsed ? ChevronRight : ChevronDown} size="xs" />
          </button>
          <span className="prm-tabular inline-flex items-center gap-1 text-xs font-semibold">
            <span style={{ color: "var(--prm-green-fg)" }}>+{additions}</span>
            <span style={{ color: "var(--prm-red-fg)" }}>−{deletions}</span>
          </span>
          <span
            style={{ fontFamily: "var(--prm-font-mono)" }}
            className="truncate text-xs font-medium text-[var(--prm-fg-strong)]"
          >
            {filePath}
          </span>
        </div>

        {/* Unified / Split Switcher */}
        <div
          role="group"
          aria-label="Diff layout mode"
          style={{
            backgroundColor: "var(--prm-bg)",
            borderColor: "var(--prm-border)",
          }}
          className="inline-flex shrink-0 items-center overflow-hidden rounded-[6px] border"
        >
          <button
            type="button"
            onClick={() => setView("unified")}
            style={{
              backgroundColor:
                view === "unified" ? "var(--prm-blue-muted)" : "transparent",
              color: view === "unified" ? "var(--prm-blue-fg)" : "var(--prm-fg-muted)",
            }}
            className="prm-btn prm-focus inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-[11.5px] font-medium"
          >
            <PrimerIcon icon={Rows3} size="xs" />
            <span>Unified</span>
          </button>
          <button
            type="button"
            onClick={() => setView("split")}
            style={{
              backgroundColor:
                view === "split" ? "var(--prm-blue-muted)" : "transparent",
              color: view === "split" ? "var(--prm-blue-fg)" : "var(--prm-fg-muted)",
              borderColor: "var(--prm-border)",
            }}
            className="prm-btn prm-focus inline-flex cursor-pointer items-center gap-1 border-l px-2.5 py-1 text-[11.5px] font-medium"
          >
            <PrimerIcon icon={Columns2} size="xs" />
            <span>Split</span>
          </button>
        </div>
      </div>

      {!collapsed ? (
        view === "unified" ? (
          <div className="w-full min-w-0 overflow-x-auto">
            <div
              style={{ fontFamily: "var(--prm-font-mono)" }}
              className="min-w-[540px] text-[12px] leading-[20px]"
            >
              {lines.map((line, idx) => {
                const isAdd = line.type === "add";
                const isDel = line.type === "del";
                const isHunk = line.type === "hunk";

                const rowBg = isAdd
                  ? "var(--prm-diff-add-line)"
                  : isDel
                    ? "var(--prm-diff-del-line)"
                    : isHunk
                      ? "var(--prm-diff-hunk-bg)"
                      : "transparent";

                const gutterBg = isAdd
                  ? "var(--prm-diff-add-gutter)"
                  : isDel
                    ? "var(--prm-diff-del-gutter)"
                    : isHunk
                      ? "var(--prm-diff-hunk-gutter)"
                      : "transparent";

                const sign = isAdd ? "+" : isDel ? "−" : isHunk ? "" : " ";

                return (
                  <React.Fragment key={idx}>
                    <div
                      style={{ backgroundColor: rowBg }}
                      className="flex items-stretch"
                    >
                      <span
                        style={{
                          backgroundColor: gutterBg,
                          color: isHunk
                            ? "var(--prm-diff-hunk-fg)"
                            : "var(--prm-fg-muted)",
                        }}
                        className="prm-tabular w-10 shrink-0 select-none px-2 text-right text-[11px]"
                      >
                        {isHunk ? "···" : line.oldLine ?? ""}
                      </span>
                      <span
                        style={{
                          backgroundColor: gutterBg,
                          color: isHunk
                            ? "var(--prm-diff-hunk-fg)"
                            : "var(--prm-fg-muted)",
                        }}
                        className="prm-tabular w-10 shrink-0 select-none border-r border-[var(--prm-border-muted)] px-2 text-right text-[11px]"
                      >
                        {isHunk ? "" : line.newLine ?? ""}
                      </span>
                      <span
                        style={{
                          color: isAdd
                            ? "var(--prm-diff-add-fg)"
                            : isDel
                              ? "var(--prm-diff-del-fg)"
                              : "var(--prm-fg-muted)",
                        }}
                        className="w-5 shrink-0 select-none text-center font-semibold"
                      >
                        {sign}
                      </span>
                      <span
                        style={{
                          color: isHunk ? "var(--prm-diff-hunk-fg)" : "var(--prm-fg)",
                        }}
                        className="min-w-0 flex-1 pr-3 whitespace-pre"
                      >
                        {renderHighlightedCode(
                          line.text,
                          line.highlight,
                          isAdd
                            ? "var(--prm-diff-add-word)"
                            : isDel
                              ? "var(--prm-diff-del-word)"
                              : undefined
                        )}
                      </span>
                    </div>
                    {idx === commentAfterIndex ? renderInlineThread() : null}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="w-full min-w-0 overflow-x-auto">
            <div
              style={{ fontFamily: "var(--prm-font-mono)" }}
              className="min-w-[680px] text-[11.5px] leading-[20px]"
            >
              {splitRows.map((row, rIdx) => {
                if (row.hunk) {
                  return (
                    <div
                      key={rIdx}
                      style={{
                        backgroundColor: "var(--prm-diff-hunk-bg)",
                        color: "var(--prm-diff-hunk-fg)",
                      }}
                      className="px-3 py-0.5 text-[11px]"
                    >
                      {row.hunk}
                    </div>
                  );
                }

                const lDel = row.left?.type === "del";
                const rAdd = row.right?.type === "add";

                return (
                  <div
                    key={rIdx}
                    className="grid grid-cols-2 divide-x divide-[var(--prm-border-muted)]"
                  >
                    {/* Old Left Side */}
                    <div
                      style={{
                        backgroundColor: lDel
                          ? "var(--prm-diff-del-line)"
                          : !row.left
                            ? "var(--prm-bg-subtle)"
                            : "transparent",
                      }}
                      className="flex min-w-0 items-stretch"
                    >
                      <span
                        style={{
                          backgroundColor: lDel
                            ? "var(--prm-diff-del-gutter)"
                            : "transparent",
                          color: "var(--prm-fg-muted)",
                        }}
                        className="prm-tabular w-9 shrink-0 select-none px-1.5 text-right text-[11px]"
                      >
                        {row.left?.oldLine ?? ""}
                      </span>
                      <span
                        style={{ color: lDel ? "var(--prm-diff-del-fg)" : "var(--prm-fg-muted)" }}
                        className="w-4 shrink-0 select-none text-center font-semibold"
                      >
                        {lDel ? "−" : " "}
                      </span>
                      <span className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-pre pr-2 text-[var(--prm-fg)]">
                        {row.left
                          ? renderHighlightedCode(
                              row.left.text,
                              row.left.highlight,
                              "var(--prm-diff-del-word)"
                            )
                          : ""}
                      </span>
                    </div>

                    {/* New Right Side */}
                    <div
                      style={{
                        backgroundColor: rAdd
                          ? "var(--prm-diff-add-line)"
                          : !row.right
                            ? "var(--prm-bg-subtle)"
                            : "transparent",
                      }}
                      className="flex min-w-0 items-stretch"
                    >
                      <span
                        style={{
                          backgroundColor: rAdd
                            ? "var(--prm-diff-add-gutter)"
                            : "transparent",
                          color: "var(--prm-fg-muted)",
                        }}
                        className="prm-tabular w-9 shrink-0 select-none px-1.5 text-right text-[11px]"
                      >
                        {row.right?.newLine ?? ""}
                      </span>
                      <span
                        style={{ color: rAdd ? "var(--prm-diff-add-fg)" : "var(--prm-fg-muted)" }}
                        className="w-4 shrink-0 select-none text-center font-semibold"
                      >
                        {rAdd ? "+" : " "}
                      </span>
                      <span className="min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-pre pr-2 text-[var(--prm-fg)]">
                        {row.right
                          ? renderHighlightedCode(
                              row.right.text,
                              row.right.highlight,
                              "var(--prm-diff-add-word)"
                            )
                          : ""}
                      </span>
                    </div>
                  </div>
                );
              })}
              {renderInlineThread()}
            </div>
          </div>
        )
      ) : null}
    </div>
  );
}

const DEMO_DIFF_LINES: PrimerDiffLine[] = [
  { type: "hunk", text: "@@ -18,5 +18,6 @@ export function resolveThemeTokens(mode: ThemeMode) {" },
  { type: "context", oldLine: 18, newLine: 18, text: "  const palette = THEME_REGISTRY[mode];" },
  {
    type: "del",
    oldLine: 19,
    text: '  return { bg: "#0d1117", focusRing: "1px dashed currentColor" };',
    highlight: "1px dashed currentColor",
  },
  {
    type: "add",
    newLine: 19,
    text: '  return { bg: palette.canvas, focusRing: "2px solid var(--prm-focus)" };',
    highlight: "2px solid var(--prm-focus)",
  },
  {
    type: "add",
    newLine: 20,
    text: "  // Aligns Dark Default (#0d1117), Dimmed (#212830), and HC (#010409)",
  },
  { type: "context", oldLine: 20, newLine: 21, text: "}" },
];

export default function GitHubPrimerPrimitivesDemo({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [subTheme, setSubTheme] = React.useState<PrimerSubTheme>("auto");
  const [focusDemoOn, setFocusDemoOn] = React.useState(true);
  const [selectedIcon, setSelectedIcon] = React.useState("pr");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceKey, setRaceKey] = React.useState(0);

  const replayMotion = () => {
    setRaceOn(false);
    setRaceKey((k) => k + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  const octicons = [
    { id: "pr", icon: GitPullRequest, label: "PullRequest" },
    { id: "merge", icon: GitMerge, label: "GitMerge" },
    { id: "branch", icon: GitBranch, label: "GitBranch" },
    { id: "commit", icon: GitCommitHorizontal, label: "Commit" },
    { id: "code", icon: FileCode2, label: "DiffBlob" },
    { id: "checks", icon: CheckCircle2, label: "Checks" },
    { id: "shield", icon: ShieldCheck, label: "Protection" },
    { id: "key", icon: KeyRound, label: "SSH Key" },
  ];

  const diffTokens = [
    { token: "--prm-diff-add-line", role: isZh ? "新增代码行背景" : "Addition line fill" },
    { token: "--prm-diff-add-gutter", role: isZh ? "新增行号槽 (+)" : "Addition gutter (+)" },
    { token: "--prm-diff-del-line", role: isZh ? "删除代码行背景" : "Deletion line fill" },
    { token: "--prm-diff-del-gutter", role: isZh ? "删除行号槽 (−)" : "Deletion gutter (−)" },
    { token: "--prm-diff-hunk-bg", role: isZh ? "Hunk 区块头" : "Hunk header strip" },
  ];

  const motionTracks = [
    {
      name: isZh ? "按钮态变 · 80ms (实测)" : "Primer Button Hover · 80ms",
      ms: 80,
      curve: "cubic-bezier(0.65, 0, 0.35, 1)",
      color: "var(--prm-green)",
    },
    {
      name: isZh ? "Diff / 主题切换 · 120ms" : "Diff / Theme Toggle · 120ms",
      ms: 120,
      curve: "cubic-bezier(0.65, 0, 0.35, 1)",
      color: "var(--prm-blue)",
    },
    {
      name: isZh ? "行内评论框展开 · 180ms" : "Inline Review Reveal · 180ms",
      ms: 180,
      curve: "cubic-bezier(0.33, 1, 0.68, 1)",
      color: "var(--prm-purple)",
    },
  ];

  return (
    <PrimerThemeWrapper theme={subTheme} className="px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header + Live 3-Mode Dark Theme Sub-Switcher */}
        <section
          style={{
            backgroundColor: "var(--prm-bg-subtle)",
            borderColor: "var(--prm-border)",
          }}
          className="space-y-4 rounded-[6px] border p-5"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <PrimerForgeMark className="h-6 w-6" />
                <span className="text-xs font-semibold text-[var(--prm-fg-muted)]">
                  {isZh ? "GitHub Primer 原语实验室" : "GitHub Primer Primitives Lab"}
                </span>
                <PrimerLabel tone="blue">6px Radii · 120ms</PrimerLabel>
              </div>
              <h1
                style={{ fontFamily: "var(--prm-font-display)" }}
                className="text-xl font-semibold tracking-[-0.02em] text-[var(--prm-fg-strong)] sm:text-2xl"
              >
                {isZh
                  ? "三档暗色主题矩阵、Diff 引擎与工程语义原语"
                  : "Tri-Mode Dark Theme Matrix, Diff Blob Tokens & Utilitarian Primitives"}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--prm-fg-muted)]">
                {isZh
                  ? "点击下方切换器，在同一页面内实时检验 Dark Default (#0d1117)、Dark Dimmed (#212830) 与 Dark High Contrast (#010409) 的画布、边框与 Diff 对比度。"
                  : "Toggle the live switcher below to compare Dark Default (#0d1117), Dark Dimmed (#212830), Dark High Contrast (#010409), and Crisp Light in real time."}
              </p>
            </div>
            <div className="shrink-0">
              <PrimerThemeSwitcher
                value={subTheme}
                onChange={setSubTheme}
                locale={locale}
              />
            </div>
          </div>
        </section>

        {/* 1. Diff Token Matrix + Live Diff Engine */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                {isZh
                  ? "1. 真实代码 Diff 引擎 (Unified / Split + 行内评论)"
                  : "1. Live Code Diff Engine (Unified / Split + Inline Thread)"}
              </h2>
              <span
                style={{ fontFamily: "var(--prm-font-mono)" }}
                className="text-[11px] text-[var(--prm-fg-muted)]"
              >
                --prm-diff-*
              </span>
            </div>

            <PrimerCodeDiffEngine
              filePath="packages/primitives/src/theme-resolver.ts"
              additions={2}
              deletions={1}
              lines={DEMO_DIFF_LINES}
              commentAfterIndex={3}
              locale={locale}
              initialComments={[
                {
                  id: "p1",
                  author: "kaito-dev",
                  badge: isZh ? "维护者" : "Maintainer",
                  timeZh: "4 分钟前",
                  timeEn: "4m ago",
                  bodyZh:
                    "改为 2px solid var(--prm-focus) 后，在 Dark High Contrast 下的键盘导航边界清晰度提升明显。",
                  bodyEn:
                    "Switching to 2px solid var(--prm-focus) gives crisp keyboard focus contrast across all 3 dark themes.",
                },
              ]}
            />
          </div>

          {/* Diff Token Swatch Matrix */}
          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 space-y-3 rounded-[6px] border p-4 lg:col-span-4"
          >
            <h3 className="text-sm font-semibold text-[var(--prm-fg-strong)]">
              {isZh ? "Diff 语义令牌矩阵" : "Diff Token Matrix"}
            </h3>
            <div className="space-y-2">
              {diffTokens.map((item) => (
                <div
                  key={item.token}
                  style={{
                    backgroundColor: "var(--prm-bg)",
                    borderColor: "var(--prm-border)",
                  }}
                  className="flex items-center gap-2.5 rounded-[6px] border px-2.5 py-2"
                >
                  <span
                    style={{
                      backgroundColor: `var(${item.token})`,
                      borderColor: "var(--prm-border)",
                    }}
                    className="h-5 w-7 shrink-0 rounded-[4px] border"
                  />
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--prm-font-mono)" }}
                      className="truncate text-[11px] font-medium text-[var(--prm-fg-strong)]"
                    >
                      {item.token}
                    </div>
                    <div className="truncate text-[11px] text-[var(--prm-fg-muted)]">
                      {item.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. State Pills, Buttons & 2px Keyboard Focus Rings */}
        <section className="grid gap-5 lg:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 space-y-4 rounded-[6px] border p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                {isZh ? "2. PR/Issue 状态胶囊与按钮层级" : "2. State Pills & Action Buttons"}
              </h2>
              <PrimerKbd>⌘ K</PrimerKbd>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <PrimerStatePill status="open" locale={locale} />
              <PrimerStatePill status="merged" locale={locale} />
              <PrimerStatePill status="closed" locale={locale} />
              <PrimerStatePill status="draft" locale={locale} />
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--prm-border)] pt-3.5">
              <PrimerButton variant="primary">
                <PrimerIcon icon={GitMerge} size="sm" />
                <span>{isZh ? "合并拉取请求" : "Merge pull request"}</span>
              </PrimerButton>
              <PrimerButton variant="default" count={14}>
                <PrimerIcon icon={Code2} size="sm" />
                <span>{isZh ? "代码评审" : "Review"}</span>
              </PrimerButton>
              <PrimerButton variant="danger">
                {isZh ? "删除分支" : "Delete branch"}
              </PrimerButton>
              <PrimerButton variant="invisible">
                {isZh ? "取消" : "Cancel"}
              </PrimerButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 space-y-4 rounded-[6px] border p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                  {isZh
                    ? "3. 键盘焦点环 (2px solid)"
                    : "3. Keyboard Focus Ring (2px solid)"}
                </h2>
                <p className="text-xs text-[var(--prm-fg-muted)]">
                  {isZh
                    ? "所有工程控件统一采用 2px 高对比焦点轮廓"
                    : "Consistent 2px solid --prm-focus outline on every control"}
                </p>
              </div>
              <PrimerToggle
                checked={focusDemoOn}
                onChange={setFocusDemoOn}
                ariaLabel="Toggle visible focus ring preview"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PrimerButton
                variant="default"
                className={focusDemoOn ? "prm-focus-ring-demo" : ""}
              >
                <PrimerIcon icon={GitBranch} size="sm" />
                <span>main</span>
              </PrimerButton>
              <input
                type="text"
                readOnly
                value="is:pr is:open review:approved"
                style={{
                  backgroundColor: "var(--prm-bg)",
                  borderColor: "var(--prm-border)",
                  color: "var(--prm-fg)",
                  fontFamily: "var(--prm-font-mono)",
                }}
                className={`h-8 min-w-0 flex-1 rounded-[6px] border px-2.5 text-xs ${
                  focusDemoOn ? "prm-focus-ring-demo" : ""
                }`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--prm-fg-muted)]">
              <PrimerKbd>g</PrimerKbd>
              <PrimerKbd>c</PrimerKbd>
              <span>{isZh ? "跳转代码树" : "Go to Code"}</span>
              <span className="opacity-40">·</span>
              <PrimerKbd>g</PrimerKbd>
              <PrimerKbd>p</PrimerKbd>
              <span>{isZh ? "跳转 Pull Requests" : "Go to Pull Requests"}</span>
            </div>
          </div>
        </section>

        {/* 4. Octicon-Calibrated 1.5px Icons & 5. Crisp 120ms Motion Lab */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 space-y-4 rounded-[6px] border p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                  {isZh ? "4. Octicon 1.5px 校准图标" : "4. Octicon-Calibrated 1.5px Icons"}
                </h2>
                <p className="text-xs text-[var(--prm-fg-muted)]">
                  {isZh
                    ? "16px 工程基准栅格，适配高密度代码树与评审工具栏"
                    : "16px baseline optical weight for dense code trees & PR headers"}
                </p>
              </div>
              <span
                style={{ fontFamily: "var(--prm-font-mono)" }}
                className="text-[11px] text-[var(--prm-fg-muted)]"
              >
                stroke=1.5
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {octicons.map((item) => {
                const active = item.id === selectedIcon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIcon(item.id)}
                    style={{
                      backgroundColor: active ? "var(--prm-bg)" : "transparent",
                      borderColor: active ? "var(--prm-blue-fg)" : "var(--prm-border)",
                    }}
                    className="prm-btn prm-focus flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-[6px] border px-2 py-2.5 text-center"
                  >
                    <PrimerIcon
                      icon={item.icon}
                      size="md"
                      className={
                        active ? "text-[var(--prm-blue-fg)]" : "text-[var(--prm-fg-muted)]"
                      }
                    />
                    <span
                      style={{ fontFamily: "var(--prm-font-mono)" }}
                      className="truncate text-[11px] text-[var(--prm-fg)]"
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--prm-bg-subtle)",
              borderColor: "var(--prm-border)",
            }}
            className="min-w-0 space-y-4 rounded-[6px] border p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
                  {isZh ? "5. 120ms 实用主义动效赛道" : "5. Crisp 120ms Utilitarian Motion Lab"}
                </h2>
                <p className="text-xs text-[var(--prm-fg-muted)]">
                  {isZh
                    ? "无回弹、无多余修饰：瞬间反馈优先"
                    : "Zero decorative overshoot; instant utilitarian confirmation"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <PrimerButton
                  variant="default"
                  size="sm"
                  onClick={() => setSlowMo((s) => !s)}
                >
                  {slowMo ? "4× Slow" : "1× Live"}
                </PrimerButton>
                <PrimerButton variant="primary" size="sm" onClick={replayMotion}>
                  <PrimerIcon icon={Play} size="xs" />
                  <span>{isZh ? "重播" : "Replay"}</span>
                </PrimerButton>
              </div>
            </div>

            <div key={raceKey} className="space-y-3">
              {motionTracks.map((track) => {
                const dur = slowMo ? track.ms * 4 : track.ms;
                return (
                  <div key={track.name} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-[var(--prm-fg)]">
                        {track.name}
                      </span>
                      <span
                        style={{ fontFamily: "var(--prm-font-mono)" }}
                        className="prm-tabular text-[11px] text-[var(--prm-fg-muted)]"
                      >
                        {dur}ms
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--prm-bg)",
                        borderColor: "var(--prm-border)",
                      }}
                      className="relative h-6 overflow-hidden rounded-[6px] border px-1"
                    >
                      <div
                        style={{
                          backgroundColor: track.color,
                          transform: raceOn ? "translateX(calc(100% + 160px))" : "translateX(0)",
                          transition: `transform ${dur}ms ${track.curve}`,
                          width: "42px",
                        }}
                        className="absolute top-1 bottom-1 left-1 rounded-[4px]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center gap-2 border-t border-[var(--prm-border)] pt-2.5 text-[11.5px] text-[var(--prm-fg-muted)]">
              <PrimerIcon icon={Terminal} size="xs" />
              <span style={{ fontFamily: "var(--prm-font-mono)" }}>
                cubic-bezier(0.65, 0, 0.35, 1)
              </span>
            </div>
          </div>
        </section>

        {/* 6. Boundary States: Loading, Skeleton & Validation Error */}
        <section
          style={{
            backgroundColor: "var(--prm-bg-subtle)",
            borderColor: "var(--prm-border)",
          }}
          className="grid gap-5 rounded-[6px] border p-5 md:grid-cols-2"
        >
          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
              {isZh ? "6. 加载态、骨架屏与禁用边界" : "6. Loading, Skeleton & Disabled States"}
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              <PrimerButton variant="primary" loading>
                {isZh ? "正在合并…" : "Merging…"}
              </PrimerButton>
              <PrimerButton variant="default" loading>
                {isZh ? "校验 CI…" : "Checking CI…"}
              </PrimerButton>
              <PrimerButton variant="default" disabled>
                {isZh ? "已锁定" : "Locked"}
              </PrimerButton>
            </div>
            <div className="space-y-2 border-t border-[var(--prm-border)] pt-3">
              <div className="flex items-center gap-2.5">
                <PrimerSpinner size="sm" />
                <PrimerSpinner size="md" />
                <span className="text-xs text-[var(--prm-fg-muted)]">
                  {isZh ? "6px 圆角代码行骨架占位" : "6px skeleton placeholders"}
                </span>
              </div>
              <PrimerSkeleton className="h-3.5 w-4/5" />
              <PrimerSkeleton className="h-3.5 w-3/5" />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-[15px] font-semibold text-[var(--prm-fg-strong)]">
              {isZh ? "表单校验错误态 (aria-invalid)" : "Validation Error State (aria-invalid)"}
            </h2>
            <PrimerInput
              id="prm-demo-branch"
              label={isZh ? "保护分支匹配模式" : "Branch protection pattern"}
              defaultValue="main..bad"
              readOnly
              error={
                isZh
                  ? "分支模式不得包含连续点号 `..` 或空白字符。"
                  : "Branch pattern cannot contain consecutive dots `..` or whitespace."
              }
            />
          </div>
        </section>
      </div>
    </PrimerThemeWrapper>
  );
}
