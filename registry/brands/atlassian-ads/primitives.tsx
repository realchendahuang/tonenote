import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Compass,
  Info,
  Play,
  Plus,
  RotateCcw,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room RelaySprint Workspace chevron mark (zero Atlassian/Jira/Confluence logos).
 */
export function RelaySprintMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--ads-blue)" />
      <path
        d="M8.5 11.5L15 16L8.5 20.5"
        stroke="var(--ads-ink-on-blue)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 11.5L23 16L16.5 20.5"
        stroke="var(--ads-ink-on-blue)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.82"
      />
    </svg>
  );
}

export type AdsIconSize = "xs" | "sm" | "md" | "lg";

const ADS_ICON_SPECS: Record<AdsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function AdsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AdsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ADS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function AdsSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="ads-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AdsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ads-radius-xs)" }}
      className={`ads-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type AdsButtonVariant = "primary" | "default" | "subtle" | "danger";
export type AdsButtonSize = "sm" | "md" | "lg";

export interface AdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: AdsButtonVariant;
  size?: AdsButtonSize;
  loading?: boolean;
}

/**
 * Compact 3px-radius ADS workspace button.
 */
export function AdsButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: AdsButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--ads-blue)",
          color: "var(--ads-ink-on-blue)",
          border: "1px solid transparent",
        }
      : variant === "default"
        ? {
            backgroundColor: "var(--ads-bg-neutral)",
            color: "var(--ads-ink)",
            border: "1px solid transparent",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--ads-red)",
              color: "var(--ads-ink-on-bold)",
              border: "1px solid transparent",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--ads-ink-secondary)",
              border: "1px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--ads-radius-xs)",
        fontFamily: "var(--ads-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`ads-btn-motion ads-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <AdsSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export type AdsElevation = "sunken" | "default" | "raised" | "overlay";

export function AdsSurface({
  elevation = "default",
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { elevation?: AdsElevation }) {
  const map: Record<AdsElevation, React.CSSProperties> = {
    sunken: {
      backgroundColor: "var(--ads-bg-sunken)",
      border: "1px solid var(--ads-border)",
      borderRadius: "var(--ads-radius-md)",
    },
    default: {
      backgroundColor: "var(--ads-bg)",
      border: "1px solid var(--ads-border)",
      borderRadius: "var(--ads-radius-md)",
    },
    raised: {
      backgroundColor: "var(--ads-bg-raised)",
      boxShadow: "var(--ads-shadow-raised)",
      borderRadius: "var(--ads-radius-sm)",
    },
    overlay: {
      backgroundColor: "var(--ads-bg-overlay)",
      boxShadow: "var(--ads-shadow-overlay)",
      borderRadius: "var(--ads-radius-md)",
    },
  };
  return (
    <div style={{ ...map[elevation], ...style }} className={className} {...rest}>
      {children}
    </div>
  );
}

export type AdsLozengeAppearance =
  | "default"
  | "inprogress"
  | "success"
  | "moved"
  | "removed"
  | "new";

/**
 * Signature Atlassian uppercase semantic Lozenge badge (subtle & bold variants).
 */
export function AdsLozenge({
  appearance = "default",
  isBold = false,
  className = "",
  children,
}: {
  appearance?: AdsLozengeAppearance;
  isBold?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const subtleMap: Record<AdsLozengeAppearance, { bg: string; fg: string }> = {
    default: { bg: "var(--ads-bg-neutral)", fg: "var(--ads-ink-secondary)" },
    inprogress: { bg: "var(--ads-blue-soft)", fg: "var(--ads-blue-ink)" },
    success: { bg: "var(--ads-green-soft)", fg: "var(--ads-green-ink)" },
    moved: { bg: "var(--ads-amber-soft)", fg: "var(--ads-amber-ink)" },
    removed: { bg: "var(--ads-red-soft)", fg: "var(--ads-red-ink)" },
    new: { bg: "var(--ads-purple-soft)", fg: "var(--ads-purple-ink)" },
  };
  const boldMap: Record<AdsLozengeAppearance, { bg: string; fg: string }> = {
    default: { bg: "var(--ads-bold-neutral)", fg: "var(--ads-ink-on-bold)" },
    inprogress: { bg: "var(--ads-blue)", fg: "var(--ads-ink-on-blue)" },
    success: { bg: "var(--ads-green)", fg: "var(--ads-ink-on-bold)" },
    moved: { bg: "var(--ads-amber)", fg: "var(--ads-ink-on-amber)" },
    removed: { bg: "var(--ads-red)", fg: "var(--ads-ink-on-bold)" },
    new: { bg: "var(--ads-purple)", fg: "var(--ads-ink-on-bold)" },
  };
  const colors = isBold ? boldMap[appearance] : subtleMap[appearance];
  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderRadius: "var(--ads-radius-xs)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className={`inline-flex items-center px-1.5 py-0.5 text-[10px] leading-tight font-bold tracking-[0.04em] whitespace-nowrap uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export type AdsBannerTone = "info" | "success" | "warning" | "error" | "discovery";

export function AdsBanner({
  tone = "info",
  title,
  children,
}: {
  tone?: AdsBannerTone;
  title: string;
  children: React.ReactNode;
}) {
  const map: Record<
    AdsBannerTone,
    {
      bg: string;
      ink: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    }
  > = {
    info: { bg: "var(--ads-blue-soft)", ink: "var(--ads-blue-ink)", icon: Info },
    success: { bg: "var(--ads-green-soft)", ink: "var(--ads-green-ink)", icon: CheckCircle2 },
    warning: { bg: "var(--ads-amber-soft)", ink: "var(--ads-amber-ink)", icon: AlertTriangle },
    error: { bg: "var(--ads-red-soft)", ink: "var(--ads-red-ink)", icon: AlertCircle },
    discovery: { bg: "var(--ads-purple-soft)", ink: "var(--ads-purple-ink)", icon: Compass },
  };
  const s = map[tone];
  return (
    <div
      style={{
        backgroundColor: s.bg,
        color: s.ink,
        borderRadius: "var(--ads-radius-md)",
      }}
      className="flex items-start gap-2.5 px-3.5 py-3 text-xs"
    >
      <AdsIcon icon={s.icon} size="sm" className="mt-0.5" />
      <div className="min-w-0 space-y-0.5">
        <div className="font-bold">{title}</div>
        <div style={{ color: "var(--ads-ink-secondary)" }} className="leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export function AdsTextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  disabled = false,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  mono?: boolean;
}) {
  const errId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--ads-ink-secondary)" }}
        className="block text-xs font-bold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--ads-bg-neutral)" : "var(--ads-bg)",
          border: "1.5px solid var(--ads-border-strong)",
          borderRadius: "var(--ads-radius-sm)",
        }}
        className={`ads-input-shell flex items-center px-2.5 py-1.5 ${error ? "ads-input-error" : ""} ${
          disabled ? "opacity-55" : ""
        }`}
      >
        <input
          id={id}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--ads-ink)",
            fontFamily: mono ? "var(--ads-font-mono)" : "var(--ads-font-sans)",
          }}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--ads-red-ink)" }}
          className="flex items-center gap-1.5 text-[11px] font-bold"
        >
          <AdsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--ads-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AdsSwitch({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="ads-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] py-1 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--ads-ink)" }} className="text-xs font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--ads-green)" : "var(--ads-border-strong)",
          borderRadius: "var(--ads-radius-pill)",
        }}
        className="ads-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: "var(--ads-bg)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="ads-btn-motion inline-flex h-4 w-4 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={10} style={{ color: "var(--ads-green-ink)" }} /> : null}
        </span>
      </span>
    </button>
  );
}

export default function AtlassianPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [boldLozenges, setBoldLozenges] = React.useState(false);
  const [creating, setCreating] = React.useState(false);
  const [projKey, setProjKey] = React.useState("RS");
  const [projErr, setProjErr] = React.useState<string | null>(null);
  const [autoAssign, setAutoAssign] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const replayMotion = () => {
    setRaceOn(false);
    setRaceRun((c) => c + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <AdsSurface
          elevation="default"
          className="flex flex-wrap items-center justify-between gap-3 p-4"
        >
          <div className="flex items-center gap-3">
            <RelaySprintMark className="h-8 w-8" />
            <div>
              <h1 className="text-base font-bold tracking-[-0.02em] sm:text-lg">
                {isZh
                  ? "Atlassian Design System · 原语与海拔实验室"
                  : "Atlassian Design System · Primitives & Elevation Lab"}
              </h1>
              <p style={{ color: "var(--ads-ink-muted)" }} className="text-xs">
                {isZh
                  ? "四级表面海拔（Sunken / Default / Raised / Overlay）、六态 Lozenge 与 3px 敏捷控件。"
                  : "Four-tier surface elevations (Sunken / Default / Raised / Overlay), semantic Lozenges, and 3px agile controls."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <AdsLozenge appearance="inprogress" isBold>
              #0C66E4
            </AdsLozenge>
            <AdsLozenge appearance="success">{isZh ? "WCAG AA 达标" : "WCAG AA"}</AdsLozenge>
          </div>
        </AdsSurface>

        {/* Elevation Ladder */}
        <AdsSurface elevation="default" className="space-y-3 p-4 sm:p-5">
          <h2 className="text-sm font-bold">
            {isZh ? "四级表面海拔令牌阶梯" : "Four-Tier Surface Elevation Ladder"}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                {
                  elev: "sunken",
                  title: "Sunken",
                  token: "--ads-bg-sunken",
                  desc: isZh ? "看板泳道与侧边导航底槽" : "Kanban columns & sidebar wells",
                },
                {
                  elev: "default",
                  title: "Default",
                  token: "--ads-bg",
                  desc: isZh ? "工程 RFC 与页面主画布" : "Wiki canvas & root shells",
                },
                {
                  elev: "raised",
                  title: "Raised",
                  token: "--ads-bg-raised",
                  desc: isZh ? "可拖拽任务卡片与指标卡" : "Draggable issue cards",
                },
                {
                  elev: "overlay",
                  title: "Overlay",
                  token: "--ads-bg-overlay",
                  desc: isZh ? "详情浮层与快捷菜单" : "Detail sheets & popovers",
                },
              ] as const
            ).map((item) => (
              <AdsSurface key={item.elev} elevation={item.elev} className="space-y-1 p-3.5">
                <div className="text-xs font-bold">{item.title}</div>
                <div
                  style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                  className="text-[11px] font-semibold"
                >
                  {item.token}
                </div>
                <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px]">
                  {item.desc}
                </div>
              </AdsSurface>
            ))}
          </div>
        </AdsSurface>

        {/* Lozenge Matrix + Buttons + 7-State Form */}
        <div className="grid gap-5 lg:grid-cols-12">
          <AdsSurface elevation="default" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">
                {isZh ? "语义 Lozenge 状态徽章矩阵" : "Semantic Lozenge Status Matrix"}
              </h2>
              <AdsButton variant="default" size="sm" onClick={() => setBoldLozenges((v) => !v)}>
                {boldLozenges
                  ? isZh
                    ? "切换至 Subtle 浅底"
                    : "Switch to Subtle"
                  : isZh
                    ? "切换至 Bold 强对比"
                    : "Switch to Bold"}
              </AdsButton>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <AdsLozenge appearance="default" isBold={boldLozenges}>
                {isZh ? "待排期 TO DO" : "TO DO"}
              </AdsLozenge>
              <AdsLozenge appearance="inprogress" isBold={boldLozenges}>
                {isZh ? "进行中 IN PROGRESS" : "IN PROGRESS"}
              </AdsLozenge>
              <AdsLozenge appearance="success" isBold={boldLozenges}>
                {isZh ? "已发布 DONE" : "DONE"}
              </AdsLozenge>
              <AdsLozenge appearance="moved" isBold={boldLozenges}>
                {isZh ? "已迁移 MOVED" : "MOVED"}
              </AdsLozenge>
              <AdsLozenge appearance="removed" isBold={boldLozenges}>
                {isZh ? "已阻塞 BLOCKED" : "BLOCKED"}
              </AdsLozenge>
              <AdsLozenge appearance="new" isBold={boldLozenges}>
                {isZh ? "新提案 NEW RFC" : "NEW RFC"}
              </AdsLozenge>
            </div>

            <div className="space-y-2 border-t border-[var(--ads-border)] pt-3">
              <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "3px 敏捷工作区按钮家族" : "3px Workspace Button Family"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <AdsButton
                  variant="primary"
                  loading={creating}
                  onClick={() => {
                    setCreating(true);
                    window.setTimeout(() => setCreating(false), 680);
                  }}
                >
                  <AdsIcon icon={Plus} size="xs" />
                  <span>
                    {creating
                      ? isZh
                        ? "创建任务中…"
                        : "Creating…"
                      : isZh
                        ? "新建事项"
                        : "Create Issue"}
                  </span>
                </AdsButton>
                <AdsButton variant="default">{isZh ? "筛选器" : "Filters"}</AdsButton>
                <AdsButton variant="subtle">{isZh ? "清空" : "Clear"}</AdsButton>
                <AdsButton variant="danger">{isZh ? "归档冲刺" : "Archive"}</AdsButton>
                <AdsButton variant="primary" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </AdsButton>
              </div>
            </div>

            <AdsBanner
              tone="discovery"
              title={isZh ? "协作提示条 (Section Message)" : "Discovery Callout"}
            >
              {isZh
                ? "Sprint 24 已绑定工程 RFC-09，看板卡片推进时自动回写发布说明。"
                : "Sprint 24 is linked to RFC-09; moving issue cards updates release notes automatically."}
            </AdsBanner>
          </AdsSurface>

          <AdsSurface elevation="default" className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <h2 className="text-sm font-bold">
              {isZh ? "七态输入校验与骨架屏" : "7-State Input Validation & Skeleton"}
            </h2>
            <AdsTextField
              id="ads-prim-key"
              label={isZh ? "项目前缀键 (Project Key)" : "Project Key"}
              value={projKey}
              onChange={(e) => {
                const next = e.target.value;
                setProjKey(next);
                if (!/^[A-Z]{2,6}$/.test(next.trim())) {
                  setProjErr(
                    isZh
                      ? "项目键必须为 2–6 位大写英文字母（如 RS、PLAT）。"
                      : "Project key must be 2–6 uppercase letters (e.g. RS, PLAT)."
                  );
                } else {
                  setProjErr(null);
                }
              }}
              mono
              error={projErr}
              hint={
                isZh
                  ? "输入小写字母可立即预览 inline 报错态"
                  : "Type lowercase text to inspect inline validation alert"
              }
            />
            <AdsSwitch
              checked={autoAssign}
              onChange={setAutoAssign}
              label={isZh ? "合并 PR 自动流转至 Done" : "Auto-Transition to Done on Merge"}
            />
            <div className="space-y-1.5 border-t border-[var(--ads-border)] pt-3">
              <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "卡片加载骨架" : "Issue Card Skeleton"}
              </div>
              <AdsSkeleton className="h-5 w-2/3" />
              <AdsSkeleton className="h-4 w-full" />
            </div>
          </AdsSurface>
        </div>

        {/* Motion Lab */}
        <AdsSurface elevation="default" className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold">
                {isZh ? "敏捷看板动效曲线台" : "Board Motion Curve Lab"}
              </h2>
              <p
                style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                className="text-[11px]"
              >
                cubic-bezier(0.2, 0, 0, 1) · 110ms / 160ms / 200ms
              </p>
            </div>
            <AdsButton variant="default" size="sm" onClick={replayMotion}>
              <AdsIcon icon={raceOn ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </AdsButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "按钮与筛选微动效 (110ms)" : "Button & Chip Snap (110ms)",
                ms: 110,
                color: "var(--ads-blue)",
              },
              {
                label: isZh ? "卡片泳道推进 (160ms)" : "Card Promotion (160ms)",
                ms: 160,
                color: "var(--ads-green)",
              },
              {
                label: isZh ? "详情抽屉展开 (200ms)" : "Detail Sheet Reveal (200ms)",
                ms: 200,
                color: "var(--ads-purple)",
              },
            ].map((t) => (
              <AdsSurface
                key={`${t.label}-${raceRun}`}
                elevation="sunken"
                className="space-y-2 p-3"
              >
                <div className="text-xs font-bold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--ads-bg)" }}
                  className="h-2 w-full overflow-hidden rounded-[3px] border border-[var(--ads-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: t.color,
                      transition: `width ${t.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full"
                  />
                </div>
              </AdsSurface>
            ))}
          </div>
        </AdsSurface>
      </div>
    </div>
  );
}
