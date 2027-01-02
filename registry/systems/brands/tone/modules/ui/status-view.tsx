"use client";

import { AlertTriangle, Clock, FileQuestion, Inbox, ShieldAlert, WifiOff } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneEmptyIllustration, type ToneEmptyIllustrationVariant } from "../empty-state";
import { isToneZhLocale, type ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIconCopy } from "../icons";
import { useToneLocale } from "../runtime";
import { ToneButton } from "./button";

export type ToneStatusKind = "empty" | "404" | "403" | "500" | "offline" | "rate-limited";

export interface ToneStatusViewProps extends React.HTMLAttributes<HTMLDivElement> {
  status: ToneStatusKind;
  title?: string;
  description?: string;
  code?: string;
  traceId?: string;
  /** Override the architectural SVG illustration, or pass `false` to show the compact icon glyph. */
  illustration?: ToneEmptyIllustrationVariant | false;
  primaryAction?: { label: string; onClick: () => void; icon?: React.ReactNode };
  secondaryAction?: { label: string; onClick: () => void };
  compact?: boolean;
  locale?: ToneLocale;
  className?: string;
}

const STATUS_META: Record<
  ToneStatusKind,
  {
    code: string;
    illustration: ToneEmptyIllustrationVariant;
    titleZh: string;
    titleEn: string;
    descZh?: string;
    descEn?: string;
    icon: React.ComponentType<{
      size?: number;
      strokeWidth?: number;
      absoluteStrokeWidth?: boolean;
    }>;
  }
> = {
  empty: {
    code: "EMPTY",
    illustration: "empty",
    titleZh: "暂无记录",
    titleEn: "No records",
    icon: Inbox,
  },
  "404": {
    code: "404",
    illustration: "not-found",
    titleZh: "页面不存在",
    titleEn: "Not found",
    descZh: "路径无效或已移除",
    descEn: "Path not found or removed.",
    icon: FileQuestion,
  },
  "403": {
    code: "403",
    illustration: "forbidden",
    titleZh: "无权访问",
    titleEn: "Access restricted",
    descZh: "请联系管理员授权",
    descEn: "Contact an administrator for access.",
    icon: ShieldAlert,
  },
  "500": {
    code: "500",
    illustration: "error",
    titleZh: "服务异常",
    titleEn: "Service error",
    descZh: "请稍后重试",
    descEn: "Please try again later.",
    icon: AlertTriangle,
  },
  offline: {
    code: "OFFLINE",
    illustration: "offline",
    titleZh: "网络连接已断开",
    titleEn: "You are offline",
    descZh: "恢复连接后自动同步",
    descEn: "Syncs automatically when back online.",
    icon: WifiOff,
  },
  "rate-limited": {
    code: "429",
    illustration: "rate-limited",
    titleZh: "请求过于频繁",
    titleEn: "Rate limit exceeded",
    descZh: "请稍候重试",
    descEn: "Wait a moment and retry.",
    icon: Clock,
  },
};

export const ToneStatusView = React.forwardRef<HTMLDivElement, ToneStatusViewProps>(
  function ToneStatusView(
    {
      status,
      title,
      description,
      code,
      traceId,
      illustration,
      primaryAction,
      secondaryAction,
      compact = false,
      locale: localeProp,
      role: roleProp,
      style,
      className = "",
      ...rest
    },
    ref
  ) {
    const isZh = isToneZhLocale(useToneLocale(localeProp));
    const [copiedTrace, setCopiedTrace] = React.useState(false);
    const copyTimerRef = React.useRef<number | null>(null);
    const meta = STATUS_META[status];
    const IconComp = meta.icon;
    const resolvedIllustration: ToneEmptyIllustrationVariant | null =
      illustration === false ? null : (illustration ?? (compact ? null : meta.illustration));

    React.useEffect(
      () => () => {
        if (copyTimerRef.current !== null && typeof window !== "undefined") {
          window.clearTimeout(copyTimerRef.current);
        }
      },
      []
    );

    const displayTitle = title ?? (isZh ? meta.titleZh : meta.titleEn);
    const displayDesc = description ?? (isZh ? meta.descZh : meta.descEn);
    const displayCode = code ?? (status === "empty" ? undefined : meta.code);

    const resolvedRole =
      roleProp ??
      (status === "500" || status === "403" || status === "offline" || status === "rate-limited"
        ? "alert"
        : status === "404"
          ? "region"
          : "status");

    const copyTrace = async () => {
      if (!traceId) return;
      let ok = false;
      if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(traceId);
          ok = true;
        } catch {
          ok = false;
        }
      }
      if (!ok && typeof document !== "undefined") {
        try {
          const ta = document.createElement("textarea");
          ta.value = traceId;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.top = "-9999px";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          ok = document.execCommand("copy");
          ta.remove();
        } catch {
          ok = false;
        }
      }
      if (!ok) return;
      setCopiedTrace(true);
      if (typeof window !== "undefined") {
        if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => {
          copyTimerRef.current = null;
          setCopiedTrace(false);
        }, 1500);
      }
    };

    return (
      <div
        ref={ref}
        role={resolvedRole}
        aria-label={resolvedRole === "region" ? displayTitle : undefined}
        data-slot="status-view"
        data-status={status}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-empty-well flex flex-col items-center justify-center text-center",
          compact ? "px-4 py-6" : "px-6 py-10",
          className
        )}
        {...rest}
      >
        {resolvedIllustration ? (
          <div className="mb-3">
            <ToneEmptyIllustration variant={resolvedIllustration} />
          </div>
        ) : (
          <div className="mb-2.5 flex h-9 w-9 shrink-0 items-center justify-center text-[var(--tone-ink-secondary)]">
            <IconComp size={22} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </div>
        )}

        {displayCode && (
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular mb-1 font-medium text-[var(--tone-ink-muted)]"
          >
            {displayCode}
          </span>
        )}

        <h3 className="text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {displayTitle}
        </h3>

        {displayDesc && (
          <p className="tone-wrap-phrase mt-1.5 max-w-sm text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
            {displayDesc}
          </p>
        )}

        {traceId && (
          <ToneButton
            variant="secondary"
            size="xs"
            onClick={copyTrace}
            className="tone-touch-target mt-3 max-w-[min(100%,320px)]"
            style={{ fontFamily: "var(--tone-font-mono)" }}
            title={isZh ? `点击复制 Trace ID：${traceId}` : `Click to copy Trace ID: ${traceId}`}
          >
            <span className="shrink-0 text-[var(--tone-ink-muted)]">trace:</span>
            <span className="tone-tabular min-w-0 truncate">{traceId}</span>
            <ToneIconCopy
              size={12}
              active={copiedTrace}
              className={copiedTrace ? "shrink-0" : "shrink-0 text-[var(--tone-ink-muted)]"}
            />
          </ToneButton>
        )}

        {(primaryAction || secondaryAction) && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {secondaryAction && (
              <ToneButton variant="secondary" size="sm" onClick={secondaryAction.onClick}>
                {secondaryAction.label}
              </ToneButton>
            )}
            {primaryAction && (
              <ToneButton variant="primary" size="sm" onClick={primaryAction.onClick}>
                {primaryAction.icon}
                <span>{primaryAction.label}</span>
              </ToneButton>
            )}
          </div>
        )}
      </div>
    );
  }
);

ToneStatusView.displayName = "ToneStatusView";

export const StatusView = ToneStatusView;
export type StatusKind = ToneStatusKind;
export type StatusViewProps = ToneStatusViewProps;
