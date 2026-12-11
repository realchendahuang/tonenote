"use client";

import { Check, ShieldAlert, ShieldCheck } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { isImeComposing, useToneLocale } from "../portal";
import { ToneBadge } from "./badge";
import { ToneButton } from "./button";
import { ToneCheckbox } from "./checkbox";

export type ToneApprovalRiskLevel = "low" | "medium" | "high" | "critical";

export interface ToneApprovalParameter {
  key: string;
  value: string;
  editable?: boolean;
  description?: string;
}

export function ToneApprovalCard({
  title,
  scope = [],
  riskLevel,
  parameters = [],
  onParameterChange,
  status = "pending",
  onApprove,
  onApproveAlways,
  onReject,
  allowSessionToggle = false,
  alwaysApproveLabel,
  requireRejectReason = false,
  rejectReasonPlaceholder,
  approveLabel,
  rejectLabel,
  locale: localeProp,
  className = "",
}: {
  title: string;
  scope?: ReadonlyArray<string>;
  riskLevel?: ToneApprovalRiskLevel;
  parameters?: ReadonlyArray<ToneApprovalParameter>;
  onParameterChange?: (key: string, value: string) => void;
  status?: "pending" | "approved" | "rejected";
  onApprove?: () => void;
  onApproveAlways?: () => void;
  onReject?: (reason?: string) => void;
  allowSessionToggle?: boolean;
  alwaysApproveLabel?: string;
  requireRejectReason?: boolean;
  rejectReasonPlaceholder?: string;
  approveLabel?: string;
  rejectLabel?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [alwaysSession, setAlwaysSession] = React.useState(false);
  const [rejecting, setRejecting] = React.useState(false);
  const [rejectReason, setRejectReason] = React.useState("");

  const riskConfig = riskLevel
    ? {
        low: {
          label: isZh ? "低风险" : "Low risk",
          badgeTone: "neutral" as const,
          borderClass: "border-[var(--tone-border-strong)]",
          iconColor: "text-[var(--tone-success)]",
          isAlert: false,
        },
        medium: {
          label: isZh ? "中风险" : "Medium risk",
          badgeTone: "warning" as const,
          borderClass: "border-[var(--tone-warning)]",
          iconColor: "text-[var(--tone-warning)]",
          isAlert: false,
        },
        high: {
          label: isZh ? "高风险" : "High risk",
          badgeTone: "danger" as const,
          borderClass: "border-[var(--tone-danger)]",
          iconColor: "text-[var(--tone-danger)]",
          isAlert: true,
        },
        critical: {
          label: isZh ? "高危操作" : "Critical",
          badgeTone: "danger" as const,
          borderClass: "border-[var(--tone-danger)]",
          iconColor: "text-[var(--tone-danger)]",
          isAlert: true,
        },
      }[riskLevel]
    : null;

  const showSessionOption =
    status === "pending" && (allowSessionToggle || Boolean(onApproveAlways));

  return (
    <div
      className={toneCn(
        "space-y-3 rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg-surface)] p-4 text-[var(--tone-ink)]",
        riskConfig && riskLevel !== "low" ? riskConfig.borderClass : "border-[var(--tone-border)]",
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          {riskConfig?.isAlert ? (
            <ShieldAlert
              size={16}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className={
                status === "rejected"
                  ? "shrink-0 text-[var(--tone-ink-muted)]"
                  : `shrink-0 ${riskConfig.iconColor}`
              }
            />
          ) : (
            <ShieldCheck
              size={16}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className={
                status === "rejected"
                  ? "shrink-0 text-[var(--tone-ink-muted)]"
                  : `shrink-0 ${riskConfig?.iconColor ?? "text-[var(--tone-success)]"}`
              }
            />
          )}
          <span className="truncate text-[length:var(--tone-text-base)] font-semibold">
            {title}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {riskConfig && (
            <ToneBadge variant="soft" tone={riskConfig.badgeTone} dot={riskLevel === "critical"}>
              {riskConfig.label}
            </ToneBadge>
          )}
          {status !== "pending" && (
            <ToneBadge variant="plain" tone={status === "approved" ? "success" : "neutral"} dot>
              {status === "approved"
                ? isZh
                  ? "已批准"
                  : "Approved"
                : isZh
                  ? "已拒绝"
                  : "Declined"}
            </ToneBadge>
          )}
        </div>
      </div>

      {scope.length > 0 && (
        <ul
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="space-y-1 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
        >
          {scope.map((line, i) => (
            <li key={i} className="truncate">
              · {line}
            </li>
          ))}
        </ul>
      )}

      {parameters.length > 0 && (
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
          {parameters.map((param) => (
            <div
              key={param.key}
              className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-1.5 text-[length:var(--tone-text-sm)]"
            >
              <div className="min-w-0">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {param.key}
                </span>
                {param.description && (
                  <span className="ml-1.5 text-[var(--tone-ink-faint)]">{param.description}</span>
                )}
              </div>
              {param.editable && status === "pending" && onParameterChange ? (
                <input
                  type="text"
                  aria-label={param.key}
                  value={param.value}
                  onChange={(e) => onParameterChange(param.key, e.target.value)}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-focus h-8 min-w-[140px] flex-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-2.5 text-right text-[16px] text-[var(--tone-ink)] sm:h-7 sm:max-w-[240px] sm:text-[length:var(--tone-text-sm)]"
                />
              ) : (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular truncate font-medium text-[var(--tone-ink)]"
                >
                  {param.value}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {showSessionOption && (
        <div className="pt-0.5">
          <ToneCheckbox
            checked={alwaysSession}
            onCheckedChange={setAlwaysSession}
            label={
              alwaysApproveLabel ??
              (isZh ? "本次会话内始终允许同类操作" : "Always allow for this session")
            }
          />
        </div>
      )}

      {status === "pending" && rejecting && requireRejectReason && (
        <div className="flex flex-col gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 sm:flex-row sm:items-center">
          <input
            type="text"
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (e.key === "Enter") {
                e.preventDefault();
                onReject?.(rejectReason.trim() || undefined);
                setRejecting(false);
                setRejectReason("");
              } else if (e.key === "Escape") {
                setRejecting(false);
              }
            }}
            placeholder={
              rejectReasonPlaceholder ??
              (isZh ? "说明暂缓或修改建议（可选）..." : "Reason or guidance (optional)...")
            }
            className="tone-focus h-8 min-w-0 flex-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] px-3 text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
          />
          <div className="flex shrink-0 items-center gap-1.5">
            <ToneButton
              variant="destructive"
              size="sm"
              onClick={() => {
                onReject?.(rejectReason.trim() || undefined);
                setRejecting(false);
                setRejectReason("");
              }}
            >
              {isZh ? "确认暂缓" : "Confirm"}
            </ToneButton>
            <ToneButton
              variant="ghost"
              size="sm"
              onClick={() => {
                setRejecting(false);
                setRejectReason("");
              }}
            >
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
          </div>
        </div>
      )}

      {status === "pending" && !rejecting && (
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          <ToneButton
            variant={riskLevel === "critical" ? "destructive" : "primary"}
            size="sm"
            onClick={() => {
              if (alwaysSession && onApproveAlways) onApproveAlways();
              else onApprove?.();
            }}
          >
            <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{approveLabel ?? (isZh ? "允许执行" : "Approve")}</span>
          </ToneButton>
          <ToneButton
            variant="outline"
            size="sm"
            onClick={() => {
              if (requireRejectReason) {
                setRejecting(true);
              } else {
                onReject?.();
              }
            }}
          >
            <span>{rejectLabel ?? (isZh ? "暂缓" : "Decline")}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}
