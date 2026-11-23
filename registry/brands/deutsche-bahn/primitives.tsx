import * as React from "react";
import { AlertCircle, Check, Play, RotateCcw, TrainFront } from "lucide-react";

/**
 * Clean-room EuroRail Express twin-track civic mark.
 * Zero Deutsche Bahn corporate trademark logos.
 */
export function EuroRailMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--dbx-pulse-bar)" />
      <rect x="4" y="4" width="24" height="24" rx="2" stroke="#ffffff" strokeWidth="1.8" />
      <path
        d="M9 12.5H20L23 16L20 19.5H9"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="9"
        y1="16"
        x2="18.5"
        y2="16"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type DbxTrainClass = "ICE" | "IC" | "RE" | "S";

export function DbxTrainClassPill({
  trainClass,
  number,
}: {
  trainClass: DbxTrainClass;
  number?: string;
}) {
  const styles: Record<DbxTrainClass, { bg: string; fg: string; border: string }> = {
    ICE: { bg: "var(--dbx-pulse-bar)", fg: "#ffffff", border: "var(--dbx-pulse-bar)" },
    IC: { bg: "var(--dbx-bg-elevated)", fg: "var(--dbx-ink)", border: "var(--dbx-border-strong)" },
    RE: { bg: "var(--dbx-info-soft)", fg: "var(--dbx-info-ink)", border: "var(--dbx-info)" },
    S: { bg: "var(--dbx-ontime-soft)", fg: "var(--dbx-ontime-ink)", border: "var(--dbx-ontime)" },
  };
  const s = styles[trainClass];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-mono)",
      }}
      className="dbx-tabular inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      <span>{trainClass}</span>
      {number ? <span>{number}</span> : null}
    </span>
  );
}

export function DbxPlatformBadge({
  platform,
  changed = false,
}: {
  platform: string;
  changed?: boolean;
}) {
  return (
    <span
      style={{
        backgroundColor: changed ? "var(--dbx-pulse-bar)" : "var(--dbx-platform-bg)",
        color: changed ? "#ffffff" : "var(--dbx-platform-fg)",
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-mono)",
      }}
      className="dbx-tabular inline-flex items-center px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {platform}
    </span>
  );
}

export function DbxDelayBadge({
  delayMin,
  locale = "zh",
}: {
  delayMin: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const delayed = delayMin > 0;
  return (
    <span
      style={{
        backgroundColor: delayed ? "var(--dbx-delay-soft)" : "var(--dbx-ontime-soft)",
        color: delayed ? "var(--dbx-delay-ink)" : "var(--dbx-ontime-ink)",
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-mono)",
      }}
      className="dbx-tabular inline-flex items-center px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {delayed ? `+${delayMin} min` : isZh ? "准点" : "On time"}
    </span>
  );
}

export function DbxSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="dbx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DbxSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--dbx-radius-sm)" }}
      className={`dbx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type DbxButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface DbxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DbxButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function DbxButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: DbxButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--dbx-cta-bg)",
          color: "var(--dbx-cta-fg)",
          borderColor: "var(--dbx-cta-bg)",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--dbx-platform-bg)",
            color: "var(--dbx-platform-fg)",
            borderColor: "var(--dbx-platform-bg)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--dbx-bg-surface)",
              color: "var(--dbx-ink)",
              borderColor: "var(--dbx-border-strong)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--dbx-ink)",
              borderColor: "transparent",
            };

  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs gap-1.5" : "px-4 py-2 text-sm gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-sans)",
        ...style,
      }}
      className={[
        "dbx-motion inline-flex min-w-0 cursor-pointer items-center justify-center border font-bold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--dbx-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dbx-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DbxSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface DbxTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function DbxTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: DbxTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-bold text-[var(--dbx-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--dbx-bg-surface)",
          borderColor: error ? "var(--dbx-border-error)" : "var(--dbx-border-strong)",
          borderRadius: "var(--dbx-radius-sm)",
          color: "var(--dbx-ink)",
        }}
        className={`dbx-input-ring dbx-motion w-full border px-3 py-2 text-sm font-medium outline-none ${
          error ? "dbx-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--dbx-pulse-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <AlertCircle size={14} strokeWidth={1.85} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--dbx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DbxCard({
  pulseBar = false,
  className = "",
  children,
}: {
  pulseBar?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-surface)",
        borderColor: "var(--dbx-border)",
        borderRadius: "var(--dbx-radius-md)",
        boxShadow: "var(--dbx-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${pulseBar ? "dbx-pulse-bar" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function DbxSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--dbx-cta-bg)" : "var(--dbx-bg-subtle)",
        borderColor: checked ? "var(--dbx-cta-bg)" : "var(--dbx-border-strong)",
        borderRadius: "var(--dbx-radius-pill)",
      }}
      className="dbx-motion relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dbx-bg-canvas)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--dbx-cta-fg)" : "var(--dbx-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "var(--dbx-radius-pill)",
        }}
        className="dbx-motion block h-4 w-4"
      />
    </button>
  );
}

export default function DeutscheBahnPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [delayPush, setDelayPush] = React.useState(true);
  const [bookingRef, setBookingRef] = React.useState("ER-884210");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const refInvalid = !/^ER-\d{6}$/.test(bookingRef.trim());

  const runTransitMotion = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header with Signature DB Red Pulse Bar */}
        <DbxCard pulseBar className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <EuroRailMark className="h-8 w-8" />
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--dbx-pulse-ink)] uppercase">
                  {isZh
                    ? "欧陆高速铁路 EURORAIL · 原语实验室"
                    : "EURORAIL EXPRESS · PRIMITIVES LAB"}
                </div>
                <h1 className="text-lg font-extrabold tracking-[-0.02em] text-[var(--dbx-ink)] sm:text-xl">
                  {isZh
                    ? "脉搏红导视系统、站台徽章与 7 态边界验证"
                    : "Pulse Red Wayfinding, Platform Badges & 7-State Lab"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DbxTrainClassPill trainClass="ICE" number="594" />
              <DbxPlatformBadge platform="Gl. 7" />
              <DbxDelayBadge delayMin={4} locale={locale} />
            </div>
          </div>
        </DbxCard>

        {/* 1. Wayfinding Badges & Train Classifications */}
        <DbxCard className="space-y-4 p-5">
          <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
            {isZh
              ? "1. 车种等级、站台号 (Gl.) 与准点/晚点徽章"
              : "1. Train Classes, Platform (Gl.) & Punctuality Badges"}
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <DbxTrainClassPill trainClass="ICE" number="594" />
            <DbxTrainClassPill trainClass="IC" number="2024" />
            <DbxTrainClassPill trainClass="RE" number="4112" />
            <DbxTrainClassPill trainClass="S" number="8" />
            <DbxPlatformBadge platform="Gl. 7" />
            <DbxPlatformBadge platform="Gl. 14 !" changed />
            <DbxDelayBadge delayMin={0} locale={locale} />
            <DbxDelayBadge delayMin={4} locale={locale} />
            <DbxDelayBadge delayMin={18} locale={locale} />
          </div>
        </DbxCard>

        {/* 2. Buttons, Loading & Validated Booking Input */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DbxCard className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
                {isZh
                  ? "2. 4px 导视按钮与实时时刻表加载态"
                  : "2. 4px Wayfinding Buttons & Live Refresh"}
              </h2>
              <DbxButton variant="outline" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <TrainFront size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止刷新"
                      : "Stop Refresh"
                    : isZh
                      ? "模拟查票加载"
                      : "Simulate Search"}
                </span>
              </DbxButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DbxButton variant="primary" loading={simLoading}>
                <span>
                  {simLoading
                    ? isZh
                      ? "查询实时余票…"
                      : "Searching Trains…"
                    : isZh
                      ? "搜索联程车次"
                      : "Search Connections"}
                </span>
              </DbxButton>
              <DbxButton variant="secondary">
                <span>{isZh ? "站台大屏" : "Departure Board"}</span>
              </DbxButton>
              <DbxButton variant="outline">
                <span>{isZh ? "电子车票" : "My Tickets"}</span>
              </DbxButton>
              <DbxButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </DbxButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--dbx-bg-elevated)",
                borderColor: "var(--dbx-border)",
                borderRadius: "var(--dbx-radius-sm)",
              }}
              className="space-y-2 border p-3.5"
            >
              {simLoading ? (
                <>
                  <DbxSkeleton className="h-4 w-2/3" />
                  <DbxSkeleton className="h-3 w-1/2" />
                </>
              ) : (
                <div className="dbx-tabular flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-[var(--dbx-ink)]">
                    14:28 Frankfurt Hbf → 17:42 München Hbf
                  </span>
                  <DbxDelayBadge delayMin={0} locale={locale} />
                </div>
              )}
            </div>
          </DbxCard>

          <DbxCard className="space-y-4 p-5">
            <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
              {isZh ? "3. 电子票号校验与推送开关" : "3. Booking Reference Validation & Toggle"}
            </h2>
            <DbxTextField
              id="dbx-prim-ref"
              label={isZh ? "欧陆铁路订单号" : "EuroRail Booking Code"}
              value={bookingRef}
              onChange={(e) => setBookingRef(e.target.value.toUpperCase())}
              placeholder="ER-884210"
              error={
                refInvalid
                  ? isZh
                    ? "订单号格式错误：请输入 ER- 加六位数字（如 ER-884210）。"
                    : "Invalid booking code: enter ER- followed by 6 digits (e.g. ER-884210)."
                  : null
              }
              hint={
                isZh
                  ? '编辑订单号格式即可实时验证 aria-invalid 与 role="alert"'
                  : 'Modify format to trigger aria-invalid and role="alert"'
              }
            />

            <div
              style={{
                backgroundColor: "var(--dbx-bg-elevated)",
                borderColor: "var(--dbx-border)",
                borderRadius: "var(--dbx-radius-sm)",
              }}
              className="flex items-center justify-between gap-3 border p-3.5"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--dbx-ink)]">
                  {isZh ? "站台变更与晚点即时推送" : "Instant Platform & Delay Alerts"}
                </div>
                <div className="text-xs text-[var(--dbx-ink-muted)]">
                  {delayPush
                    ? isZh
                      ? "已启用 · 变更股道 Gl. 时立即提醒"
                      : "Active · Immediate push on platform reassignment"
                    : isZh
                      ? "已静默 · 仅在应用内查看"
                      : "Muted · In-app status updates only"}
                </div>
              </div>
              <DbxSwitch
                checked={delayPush}
                onChange={setDelayPush}
                label={isZh ? "站台变更与晚点即时推送" : "Instant Platform & Delay Alerts"}
              />
            </div>
          </DbxCard>
        </div>

        {/* 4. Civic Motion Scale */}
        <DbxCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
              {isZh
                ? "4. 导视动效节拍 (150ms / 280ms)"
                : "4. Civic Wayfinding Motion (150ms / 280ms)"}
            </h2>
            <div className="flex items-center gap-2">
              <DbxButton variant="primary" size="sm" onClick={runTransitMotion}>
                <Play size={12} />
                <span>{isZh ? "运行测试" : "Run Track"}</span>
              </DbxButton>
              <DbxButton variant="outline" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </DbxButton>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              { name: "Fast Snap (--dbx-dur-fast · 150ms)", ms: 150, fill: "var(--dbx-pulse-bar)" },
              {
                name: "Journey Reveal (--dbx-dur-slide · 280ms)",
                ms: 280,
                fill: "var(--dbx-platform-bg)",
              },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-border)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[var(--dbx-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--dbx-ink-muted)]">{track.ms}ms</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--dbx-bg-subtle)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.fill,
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 3}ms`,
                      transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--dbx-ink-muted)]">
            <Check size={14} className="text-[var(--dbx-ontime-ink)]" />
            <span>
              {isZh
                ? "所有发车时刻、+min 晚点数字与 Gl. 站台编号保持严格等宽静止。"
                : "Departure clocks, +min deltas, and Gl. platform numbers stay strictly stationary."}
            </span>
          </div>
        </DbxCard>
      </div>
    </div>
  );
}
