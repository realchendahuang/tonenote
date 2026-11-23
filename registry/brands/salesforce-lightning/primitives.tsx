import {
  AlertCircle,
  Briefcase,
  Building2,
  Check,
  Headphones,
  Play,
  RotateCcw,
  UserCheck,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room SummitLine CRM horizon-peak mark (zero Salesforce clouds or mascots).
 */
export function SummitLineMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--lds-brand)" />
      <path
        d="M5.5 22.5L13 11.5L18.2 18.2L21.8 13.5L26.5 22.5H5.5Z"
        stroke="var(--lds-ink-on-brand)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="22.5" cy="9.2" r="2.1" fill="var(--lds-ink-on-brand)" />
    </svg>
  );
}

export type LdsIconSize = "xs" | "sm" | "md" | "lg";

const LDS_ICON_SPECS: Record<LdsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function LdsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: LdsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = LDS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function LdsSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="lds-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function LdsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--lds-radius-xs)" }}
      className={`lds-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type LdsObjectType = "account" | "opportunity" | "contact" | "case";

/**
 * Clean-room color-coded CRM object entity badge (replaces CC-BY-ND-4.0 SLDS icons).
 */
export function LdsObjectBadge({
  object,
  size = "md",
}: {
  object: LdsObjectType;
  size?: "sm" | "md" | "lg";
}) {
  const map: Record<
    LdsObjectType,
    {
      bg: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    }
  > = {
    account: { bg: "var(--lds-obj-account)", icon: Building2 },
    opportunity: { bg: "var(--lds-obj-opportunity)", icon: Briefcase },
    contact: { bg: "var(--lds-obj-contact)", icon: UserCheck },
    case: { bg: "var(--lds-obj-case)", icon: Headphones },
  };
  const cfg = map[object];
  const dim = size === "sm" ? "h-6 w-6" : size === "lg" ? "h-9 w-9" : "h-7 w-7";
  const iconSz: LdsIconSize = size === "sm" ? "xs" : size === "lg" ? "md" : "sm";
  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: "var(--lds-ink-on-brand)",
        borderRadius: "var(--lds-radius-sm)",
      }}
      className={`inline-flex shrink-0 items-center justify-center ${dim}`}
    >
      <LdsIcon icon={cfg.icon} size={iconSz} />
    </span>
  );
}

export type LdsButtonVariant = "brand" | "neutral" | "outline" | "destructive";
export type LdsButtonSize = "sm" | "md" | "lg";

export interface LdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LdsButtonVariant;
  size?: LdsButtonSize;
  loading?: boolean;
}

export function LdsButton({
  variant = "brand",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: LdsButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3.5 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "brand"
      ? {
          backgroundColor: "var(--lds-brand)",
          color: "var(--lds-ink-on-brand)",
          border: "1px solid transparent",
        }
      : variant === "outline"
        ? {
            backgroundColor: "var(--lds-surface)",
            color: "var(--lds-brand-ink)",
            border: "1px solid var(--lds-brand-ink)",
          }
        : variant === "destructive"
          ? {
              backgroundColor: "var(--lds-red-soft)",
              color: "var(--lds-red-ink)",
              border: "1px solid var(--lds-border-danger)",
            }
          : {
              backgroundColor: "var(--lds-surface)",
              color: "var(--lds-ink)",
              border: "1px solid var(--lds-border)",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--lds-radius-xs)",
        fontFamily: "var(--lds-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`lds-btn-motion lds-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <LdsSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function LdsCard({
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      style={{
        backgroundColor: "var(--lds-surface)",
        border: "1px solid var(--lds-border)",
        borderRadius: "var(--lds-radius-md)",
        boxShadow: "var(--lds-shadow-card)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type LdsBadgeTone = "brand" | "green" | "amber" | "red" | "neutral";

export function LdsBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: LdsBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const map: Record<LdsBadgeTone, { bg: string; fg: string; dotColor: string }> = {
    brand: {
      bg: "var(--lds-brand-soft)",
      fg: "var(--lds-brand-ink)",
      dotColor: "var(--lds-brand)",
    },
    green: {
      bg: "var(--lds-green-soft)",
      fg: "var(--lds-green-ink)",
      dotColor: "var(--lds-green)",
    },
    amber: {
      bg: "var(--lds-amber-soft)",
      fg: "var(--lds-amber-ink)",
      dotColor: "var(--lds-amber)",
    },
    red: { bg: "var(--lds-red-soft)", fg: "var(--lds-red-ink)", dotColor: "var(--lds-red)" },
    neutral: {
      bg: "var(--lds-surface-alt)",
      fg: "var(--lds-ink-secondary)",
      dotColor: "var(--lds-ink-muted)",
    },
  };
  const s = map[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderRadius: "var(--lds-radius-pill)",
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {dot ? (
        <span
          style={{ backgroundColor: s.dotColor }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "lds-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Signature SLDS Stage Path Stepper with live stage selection & Mark Complete CTA.
 */
export function LdsPathStepper({
  stages,
  activeIndex,
  onSelect,
  onComplete,
  completeLabel,
}: {
  stages: readonly string[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  onComplete: () => void;
  completeLabel: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="grid min-w-0 flex-1 grid-cols-2 gap-1 sm:grid-cols-5">
        {stages.map((stage, idx) => {
          const isDone = idx < activeIndex;
          const isCurrent = idx === activeIndex;
          const bg = isDone
            ? "var(--lds-green)"
            : isCurrent
              ? "var(--lds-brand)"
              : "var(--lds-bg-sky)";
          const fg = isDone
            ? "var(--lds-ink-on-green)"
            : isCurrent
              ? "var(--lds-ink-on-brand)"
              : "var(--lds-brand-ink)";
          const radius =
            idx === 0
              ? "9999px 4px 4px 9999px"
              : idx === stages.length - 1
                ? "4px 9999px 9999px 4px"
                : "4px";
          return (
            <button
              key={stage}
              type="button"
              onClick={() => onSelect(idx)}
              style={{
                backgroundColor: bg,
                color: fg,
                borderRadius: radius,
                transition: "background-color var(--lds-dur-path) var(--lds-ease-standard)",
              }}
              className="lds-focus-ring flex cursor-pointer items-center justify-center gap-1 px-2 py-1.5 text-[11px] font-bold whitespace-nowrap"
            >
              {isDone ? <Check size={11} /> : null}
              <span className="truncate">{stage}</span>
            </button>
          );
        })}
      </div>
      <LdsButton variant="brand" size="sm" onClick={onComplete}>
        <LdsIcon icon={Check} size="xs" />
        <span>{completeLabel}</span>
      </LdsButton>
    </div>
  );
}

export function LdsTextField({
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
        style={{ color: "var(--lds-ink-secondary)" }}
        className="block text-xs font-bold"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--lds-surface-alt)" : "var(--lds-surface)",
          border: "1px solid var(--lds-border)",
          borderRadius: "var(--lds-radius-xs)",
        }}
        className={`lds-input-shell flex items-center px-3 py-1.5 ${error ? "lds-input-error" : ""} ${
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
            color: "var(--lds-ink)",
            fontFamily: mono ? "var(--lds-font-mono)" : "var(--lds-font-sans)",
          }}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--lds-red-ink)" }}
          className="flex items-center gap-1.5 text-[11px] font-bold"
        >
          <LdsIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function LdsSwitch({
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
      className="lds-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[4px] py-1 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--lds-ink)" }} className="text-xs font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--lds-brand)" : "var(--lds-border)",
          borderRadius: "var(--lds-radius-pill)",
        }}
        className="lds-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: "var(--lds-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="lds-btn-motion inline-flex h-4 w-4 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={10} style={{ color: "var(--lds-brand-ink)" }} /> : null}
        </span>
      </span>
    </button>
  );
}

export default function LightningPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const stages = isZh
    ? ["线索发掘", "资质确认", "方案报价", "商务谈判", "赢单成交"]
    : ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"];
  const [stageIdx, setStageIdx] = React.useState(2);
  const [saving, setSaving] = React.useState(false);
  const [terrCode, setTerrCode] = React.useState("APAC-ENT-01");
  const [terrErr, setTerrErr] = React.useState<string | null>(null);
  const [omniLive, setOmniLive] = React.useState(true);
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
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Sky-Blue Utility Bar Strip */}
        <div
          style={{
            backgroundColor: "var(--lds-bg-sky)",
            border: "1px solid var(--lds-border)",
            borderRadius: "var(--lds-radius-sm)",
            color: "var(--lds-brand-ink)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-bold"
        >
          <div className="flex items-center gap-2">
            <SummitLineMark className="h-6 w-6" />
            <span>
              {isZh
                ? "Salesforce Lightning · 原语与 Path 步进条实验室"
                : "Salesforce Lightning · Primitives & Stage Path Lab"}
            </span>
          </div>
          <LdsBadge tone="green" dot pulse>
            {isZh ? "Omni-Channel 在线" : "Omni-Channel Online"}
          </LdsBadge>
        </div>

        {/* Interactive Stage Path Stepper Lab */}
        <LdsCard className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <LdsObjectBadge object="opportunity" size="md" />
              <div>
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "商机阶段 PATH 步进条" : "SALES PIPELINE PATH STEPPER"}
                </div>
                <h2 className="text-sm font-bold">
                  {isZh
                    ? "点击任意阶段或右侧按钮推进成交进度"
                    : "Click any stage or Mark Complete to progress"}
                </h2>
              </div>
            </div>
            <LdsBadge tone={stageIdx === stages.length - 1 ? "green" : "brand"}>
              {stages[stageIdx]}
            </LdsBadge>
          </div>
          <LdsPathStepper
            stages={stages}
            activeIndex={stageIdx}
            onSelect={setStageIdx}
            onComplete={() => setStageIdx((i) => (i + 1) % stages.length)}
            completeLabel={isZh ? "标记阶段完成" : "Mark Stage Complete"}
          />
        </LdsCard>

        {/* Multi-Object Badges + Buttons + 7-State Field */}
        <div className="grid gap-5 lg:grid-cols-12">
          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <h2 className="text-sm font-bold">
              {isZh
                ? "多对象实体图标徽章（净室开源替换）"
                : "Multi-Object Entity Badges (Clean-Room)"}
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
                  { obj: "account", label: isZh ? "客户 Account" : "Account" },
                  { obj: "opportunity", label: isZh ? "商机 Opp" : "Opportunity" },
                  { obj: "contact", label: isZh ? "联系人 Contact" : "Contact" },
                  { obj: "case", label: isZh ? "工单 Case" : "Service Case" },
                ] as const
              ).map((item) => (
                <div
                  key={item.obj}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="flex items-center gap-2 p-2.5"
                >
                  <LdsObjectBadge object={item.obj} size="sm" />
                  <span className="truncate text-xs font-bold">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--lds-border-subtle)] pt-3">
              <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "4px CRM 操作按钮家族" : "4px CRM Action Button Family"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <LdsButton
                  variant="brand"
                  loading={saving}
                  onClick={() => {
                    setSaving(true);
                    window.setTimeout(() => setSaving(false), 680);
                  }}
                >
                  {saving
                    ? isZh
                      ? "同步商机…"
                      : "Syncing…"
                    : isZh
                      ? "新建商机"
                      : "New Opportunity"}
                </LdsButton>
                <LdsButton variant="outline">{isZh ? "关注记录" : "Follow"}</LdsButton>
                <LdsButton variant="neutral">{isZh ? "克隆" : "Clone"}</LdsButton>
                <LdsButton variant="destructive">{isZh ? "归档" : "Archive"}</LdsButton>
                <LdsButton variant="brand" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </LdsButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--lds-border-subtle)] pt-3">
              <LdsBadge tone="brand" dot>
                Cloud Blue
              </LdsBadge>
              <LdsBadge tone="green" dot>
                {isZh ? "赢单成交" : "Closed Won"}
              </LdsBadge>
              <LdsBadge tone="amber" dot>
                {isZh ? "审批待签" : "Approval Pending"}
              </LdsBadge>
              <LdsBadge tone="red" dot>
                {isZh ? "SLA 预警" : "SLA Escalated"}
              </LdsBadge>
            </div>
          </LdsCard>

          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
            <h2 className="text-sm font-bold">
              {isZh ? "七态输入校验与骨架加载" : "7-State Input Validation & Skeletons"}
            </h2>
            <LdsTextField
              id="lds-prim-terr"
              label={isZh ? "战区路由编码 (Territory Code)" : "Territory Routing Code"}
              value={terrCode}
              onChange={(e) => {
                const next = e.target.value;
                setTerrCode(next);
                if (!/^[A-Z]{2,5}-[A-Z]{2,4}-\d{2}$/.test(next.trim())) {
                  setTerrErr(
                    isZh
                      ? "编码须符合 REGION-SEG-00 格式（如 APAC-ENT-01）。"
                      : "Must match REGION-SEG-00 format (e.g. APAC-ENT-01)."
                  );
                } else {
                  setTerrErr(null);
                }
              }}
              mono
              error={terrErr}
              hint={
                isZh
                  ? "输入非规范格式可测试无障碍报错态"
                  : "Enter an invalid code to preview accessible alert"
              }
            />
            <LdsSwitch
              checked={omniLive}
              onChange={setOmniLive}
              label={isZh ? "启用全渠道自动派单" : "Omni-Channel Auto-Routing"}
            />
            <div className="space-y-1.5 border-t border-[var(--lds-border-subtle)] pt-3">
              <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px] font-bold">
                {isZh ? "记录头骨架占位" : "Record Header Skeleton"}
              </div>
              <LdsSkeleton className="h-5 w-3/4" />
              <LdsSkeleton className="h-4 w-full" />
            </div>
          </LdsCard>
        </div>

        {/* Motion Lab */}
        <LdsCard className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold">
                {isZh ? "CRM 动效曲线台" : "Enterprise CRM Motion Lab"}
              </h2>
              <p
                style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                className="text-[11px]"
              >
                cubic-bezier(0.2, 0, 0, 1) · 120ms / 180ms / 200ms
              </p>
            </div>
            <LdsButton variant="neutral" size="sm" onClick={replayMotion}>
              <LdsIcon icon={raceOn ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </LdsButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "列表选中与按钮 (120ms)" : "Split-List Select (120ms)",
                ms: 120,
                color: "var(--lds-brand)",
              },
              {
                label: isZh ? "Path 阶段完成 (180ms)" : "Stage Path Fill (180ms)",
                ms: 180,
                color: "var(--lds-green)",
              },
              {
                label: isZh ? "详情记录切换 (200ms)" : "Record Pane Reveal (200ms)",
                ms: 200,
                color: "var(--lds-obj-opportunity)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  border: "1px solid var(--lds-border-subtle)",
                  borderRadius: "var(--lds-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-bold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--lds-surface)" }}
                  className="h-2 w-full overflow-hidden rounded-full border border-[var(--lds-border-subtle)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: t.color,
                      transition: `width ${t.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </LdsCard>
      </div>
    </div>
  );
}
