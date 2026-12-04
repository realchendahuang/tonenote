"use client";

import { Check, ExternalLink, RotateCcw, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { Streamdown, type StreamdownProps } from "streamdown";
import {
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_SNAPPY,
  ToneBadge,
  ToneButton,
  formatToneNumber,
  toneCn,
  triggerToneHaptic,
  triggerToneSound,
  useReducedMotion,
  useToneLocale,
} from "../primitives";

/* ==========================================================================
 * Tone UI v12.0 — AI Streaming Markdown & Inline Review Ecosystem Slice
 *   ToneStreamMarkdown (Streamdown wrapper), ToneInlineReview
 * ========================================================================== */

/* --- 1. ToneStreamMarkdown (Zero-Flicker Streaming Markdown via Streamdown) --- */

export interface ToneStreamMarkdownProps extends Omit<StreamdownProps, "children" | "className"> {
  /** Markdown content string */
  children?: string;
  /** Alternative prop alias for markdown string content */
  content?: string;
  /** Typography scale: `"sm"` for chat & side panels (default), `"base"` for longform */
  size?: "sm" | "base";
  className?: string;
}

const TONE_STREAMDOWN_COMPONENTS: NonNullable<StreamdownProps["components"]> = {
  a: ({ href, children, ...props }) => (
    <a
      href={href}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noreferrer noopener" : undefined}
      className="font-medium text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-[3px] transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-accent)]"
      {...props}
    >
      {children}
    </a>
  ),
  blockquote: ({ children, ...props }) => (
    <blockquote
      className="my-3 border-l-2 border-[var(--tone-border-strong)] pl-3.5 text-[var(--tone-ink-secondary)]"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: (props) => <hr className="my-4 border-0 border-t border-[var(--tone-border)]" {...props} />,
};

export function ToneStreamMarkdown({
  children,
  content,
  mode = "streaming",
  isAnimating = false,
  caret,
  parseIncompleteMarkdown = true,
  controls = true,
  codeBlockMaxHeight = 360,
  tableMaxHeight = 280,
  lineNumbers = false,
  size = "sm",
  components,
  className = "",
  ...rest
}: ToneStreamMarkdownProps) {
  const markdown = children ?? content ?? "";
  const mergedComponents = React.useMemo(
    () =>
      components ? { ...TONE_STREAMDOWN_COMPONENTS, ...components } : TONE_STREAMDOWN_COMPONENTS,
    [components]
  );

  return (
    <div
      data-tone-stream-markdown="true"
      data-streaming={isAnimating ? "true" : "false"}
      style={{
        fontSize: size === "sm" ? "var(--tone-text-sm)" : "var(--tone-text-base)",
      }}
      className={toneCn(
        "tone-prose min-w-0 max-w-none text-[var(--tone-ink)]",
        "[&_[data-streamdown=inline-code]]:rounded-[var(--tone-radius-xs)] [&_[data-streamdown=inline-code]]:border [&_[data-streamdown=inline-code]]:border-[var(--tone-border)] [&_[data-streamdown=inline-code]]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=inline-code]]:px-1.5 [&_[data-streamdown=inline-code]]:py-0.5 [&_[data-streamdown=inline-code]]:font-mono [&_[data-streamdown=inline-code]]:text-[0.86em] [&_[data-streamdown=inline-code]]:text-[var(--tone-ink)]",
        "[&_[data-streamdown=code-block]]:my-3 [&_[data-streamdown=code-block]]:gap-0 [&_[data-streamdown=code-block]]:overflow-hidden [&_[data-streamdown=code-block]]:rounded-[var(--tone-radius-xl)] [&_[data-streamdown=code-block]]:border [&_[data-streamdown=code-block]]:border-[var(--tone-border)] [&_[data-streamdown=code-block]]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=code-block]]:p-0",
        "[&_[data-streamdown=code-block-header]]:h-9 [&_[data-streamdown=code-block-header]]:border-b [&_[data-streamdown=code-block-header]]:border-[var(--tone-border-subtle)] [&_[data-streamdown=code-block-header]]:px-3.5 [&_[data-streamdown=code-block-header]]:text-[var(--tone-ink-muted)]",
        "[&_[data-streamdown=code-block-actions]]:border-0 [&_[data-streamdown=code-block-actions]]:bg-transparent [&_[data-streamdown=code-block-actions]]:px-1 [&_[data-streamdown=code-block-actions]]:py-0.5 [&_[data-streamdown=code-block-actions]]:backdrop-blur-none [&_[data-streamdown=code-block-actions]_button]:text-[var(--tone-ink-muted)] [&_[data-streamdown=code-block-actions]_button:hover]:text-[var(--tone-ink)]",
        "[&_[data-streamdown=code-block-body]]:tone-scrollbar [&_[data-streamdown=code-block-body]]:rounded-none [&_[data-streamdown=code-block-body]]:border-0 [&_[data-streamdown=code-block-body]]:bg-[var(--tone-bg-surface)] [&_[data-streamdown=code-block-body]]:p-3.5 [&_[data-streamdown=code-block-body]]:text-[length:var(--tone-text-xs)]",
        "[&_[data-streamdown=table-wrapper]]:my-3 [&_[data-streamdown=table-wrapper]]:gap-0 [&_[data-streamdown=table-wrapper]]:overflow-hidden [&_[data-streamdown=table-wrapper]]:rounded-[var(--tone-radius-lg)] [&_[data-streamdown=table-wrapper]]:border [&_[data-streamdown=table-wrapper]]:border-[var(--tone-border)] [&_[data-streamdown=table-wrapper]]:bg-[var(--tone-bg-surface)] [&_[data-streamdown=table-wrapper]]:p-0 [&_[data-streamdown=table-wrapper]>div:first-child]:border-b [&_[data-streamdown=table-wrapper]>div:first-child]:border-[var(--tone-border-subtle)] [&_[data-streamdown=table-wrapper]>div:first-child]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=table-wrapper]>div:first-child]:px-2 [&_[data-streamdown=table-wrapper]>div:first-child]:py-1 [&_[data-streamdown=table-wrapper]>div:last-child]:rounded-none [&_[data-streamdown=table-wrapper]>div:last-child]:border-0 [&_[data-streamdown=table-wrapper]>div:last-child]:bg-transparent [&_[data-streamdown=table-wrapper]_button]:text-[var(--tone-ink-muted)] [&_[data-streamdown=table-wrapper]_button:hover]:text-[var(--tone-ink)]",
        "[&_pre]:m-0 [&_pre]:rounded-none [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_pre]:text-[length:var(--tone-text-xs)] [&_pre]:text-[var(--tone-ink)]",
        "[&_table]:m-0 [&_table]:w-full [&_table]:border-collapse [&_table]:divide-[var(--tone-border)] [&_tbody]:divide-[var(--tone-border-subtle)] [&_tr]:border-[var(--tone-border-subtle)] [&_th]:border-b [&_th]:border-[var(--tone-border)] [&_th]:bg-[var(--tone-bg-subtle)] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-[length:var(--tone-text-xs)] [&_th]:font-semibold [&_th]:text-[var(--tone-ink-secondary)] [&_td]:border-b [&_td]:border-[var(--tone-border-subtle)] [&_td]:px-3 [&_td]:py-2 [&_td]:text-[length:var(--tone-text-xs)]",
        className
      )}
    >
      <Streamdown
        mode={mode}
        isAnimating={isAnimating}
        caret={caret}
        parseIncompleteMarkdown={parseIncompleteMarkdown}
        controls={controls}
        codeBlockMaxHeight={codeBlockMaxHeight}
        tableMaxHeight={tableMaxHeight}
        lineNumbers={lineNumbers}
        components={mergedComponents}
        {...rest}
      >
        {markdown}
      </Streamdown>
    </div>
  );
}

/* --- 2. ToneInlineReview (AI Inline Sentence Diff & Instant Undo Bar) --- */

export type ToneInlineReviewStatus = "pending" | "accepted" | "reverted";

export interface ToneInlineReviewSource {
  label: string;
  href?: string;
}

export interface ToneInlineReviewProps {
  /** Original baseline text */
  original: string;
  /** AI-proposed replacement text */
  proposed: string;
  /** Confidence score (0..1 or 0..100) rendered as a subtle tabular micro-badge */
  confidence?: number;
  /** Optional citation / provenance source chip */
  source?: ToneInlineReviewSource;
  /** Controlled review status */
  status?: ToneInlineReviewStatus;
  /** Uncontrolled initial status (default `"pending"`) */
  defaultStatus?: ToneInlineReviewStatus;
  /** Called whenever status changes */
  onStatusChange?: (status: ToneInlineReviewStatus) => void;
  /** Called when the user accepts the proposed change */
  onAccept?: (proposed: string) => void;
  /** Called when the user reverts / undoes back to original */
  onRevert?: (original: string) => void;
  /** Optional concise 1-line rationale */
  rationale?: React.ReactNode;
  /** Compact inline strip density */
  compact?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

interface InlineDiffSegments {
  prefix: string;
  removed: string;
  added: string;
  suffix: string;
}

function tokenizeInlineDiff(text: string): string[] {
  return text.match(/\s+|[A-Za-z0-9_]+|./gu) ?? [];
}

function computeInlineDiff(original: string, proposed: string): InlineDiffSegments {
  if (original === proposed) {
    return { prefix: original, removed: "", added: "", suffix: "" };
  }

  const origTokens = tokenizeInlineDiff(original);
  const propTokens = tokenizeInlineDiff(proposed);

  let start = 0;
  const minLen = Math.min(origTokens.length, propTokens.length);
  while (start < minLen && origTokens[start] === propTokens[start]) {
    start += 1;
  }

  let origEnd = origTokens.length;
  let propEnd = propTokens.length;
  while (
    origEnd > start &&
    propEnd > start &&
    origTokens[origEnd - 1] === propTokens[propEnd - 1]
  ) {
    origEnd -= 1;
    propEnd -= 1;
  }

  return {
    prefix: origTokens.slice(0, start).join(""),
    removed: origTokens.slice(start, origEnd).join(""),
    added: propTokens.slice(start, propEnd).join(""),
    suffix: origTokens.slice(origEnd).join(""),
  };
}

export function ToneInlineReview({
  original,
  proposed,
  confidence,
  source,
  status: controlledStatus,
  defaultStatus = "pending",
  onStatusChange,
  onAccept,
  onRevert,
  rationale,
  compact = false,
  locale,
  className = "",
}: ToneInlineReviewProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const [uncontrolledStatus, setUncontrolledStatus] =
    React.useState<ToneInlineReviewStatus>(defaultStatus);
  const currentStatus = controlledStatus ?? uncontrolledStatus;

  const updateStatus = React.useCallback(
    (next: ToneInlineReviewStatus) => {
      if (controlledStatus === undefined) {
        setUncontrolledStatus(next);
      }
      onStatusChange?.(next);
    },
    [controlledStatus, onStatusChange]
  );

  const handleAccept = React.useCallback(() => {
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    updateStatus("accepted");
    onAccept?.(proposed);
  }, [updateStatus, onAccept, proposed]);

  const handleRevert = React.useCallback(() => {
    triggerToneHaptic("impact-light");
    triggerToneSound("toggle-off");
    updateStatus("reverted");
    onRevert?.(original);
  }, [updateStatus, onRevert, original]);

  const diff = React.useMemo(() => computeInlineDiff(original, proposed), [original, proposed]);

  const normalizedConfidence = React.useMemo(() => {
    if (confidence === undefined || !Number.isFinite(confidence)) return null;
    const pct = confidence <= 1 && confidence >= 0 ? confidence * 100 : confidence;
    return Math.max(0, Math.min(100, Math.round(pct)));
  }, [confidence]);

  const confidenceTone: "success" | "warning" | "neutral" =
    normalizedConfidence === null
      ? "neutral"
      : normalizedConfidence >= 85
        ? "success"
        : normalizedConfidence >= 60
          ? "warning"
          : "neutral";

  return (
    <div
      data-tone-inline-review-status={currentStatus}
      className={toneCn("tone-card overflow-hidden rounded-[var(--tone-radius-xl)]", className)}
    >
      {/* Top Meta Bar: Status / Confidence / Source */}
      <div
        className={toneCn(
          "flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]",
          compact ? "px-3 py-2" : "px-4 py-2.5"
        )}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]">
            <Sparkles
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-accent)]"
            />
            <span>
              {currentStatus === "pending"
                ? isZh
                  ? "建议修改"
                  : "Suggested Edit"
                : currentStatus === "accepted"
                  ? isZh
                    ? "已应用修改"
                    : "Edit Applied"
                  : isZh
                    ? "已恢复原文"
                    : "Reverted to Original"}
            </span>
          </span>

          {normalizedConfidence !== null && (
            <ToneBadge variant="pill" tone={confidenceTone} dot className="tone-tabular">
              {isZh ? "置信度" : "Conf."}{" "}
              {formatToneNumber(normalizedConfidence, { locale: activeLocale, decimals: 0 })}%
            </ToneBadge>
          )}

          {source &&
            (source.href ? (
              <a
                href={source.href}
                target="_blank"
                rel="noreferrer noopener"
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <span className="max-w-[160px] truncate">{source.label}</span>
                <ExternalLink size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </a>
            ) : (
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="inline-flex max-w-[180px] items-center truncate rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {source.label}
              </span>
            ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {currentStatus === "pending" ? (
            <>
              <ToneButton variant="ghost" size="sm" onClick={handleRevert}>
                <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "忽略" : "Dismiss"}</span>
              </ToneButton>
              <ToneButton variant="primary" size="sm" onClick={handleAccept}>
                <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "接受" : "Accept"}</span>
              </ToneButton>
            </>
          ) : currentStatus === "accepted" ? (
            <ToneButton variant="outline" size="sm" onClick={handleRevert}>
              <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "一键撤回" : "Undo"}</span>
            </ToneButton>
          ) : (
            <ToneButton variant="outline" size="sm" onClick={handleAccept}>
              <Check size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "重新应用" : "Re-apply"}</span>
            </ToneButton>
          )}
        </div>
      </div>

      {/* Inline Sentence-Level Diff Surface */}
      <div className={compact ? "px-3 py-2.5" : "px-4 py-3.5"}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={currentStatus}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, y: -2, transition: { duration: 0.1, ease: TONE_EASE_OUT } }
            }
            transition={reduced ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="leading-[1.68] text-[var(--tone-ink)]"
          >
            {currentStatus === "pending" ? (
              <>
                <span>{diff.prefix}</span>
                {diff.removed && (
                  <del className="mx-0.5 rounded-[var(--tone-radius-xs)] bg-[var(--tone-danger-soft)] px-1 py-0.5 text-[var(--tone-danger-ink)] line-through decoration-[var(--tone-danger)]/60">
                    {diff.removed}
                  </del>
                )}
                {diff.added && (
                  <ins className="mx-0.5 rounded-[var(--tone-radius-xs)] bg-[var(--tone-success-soft)] px-1 py-0.5 text-[var(--tone-success-ink)] no-underline">
                    {diff.added}
                  </ins>
                )}
                <span>{diff.suffix}</span>
              </>
            ) : currentStatus === "accepted" ? (
              <span>{proposed}</span>
            ) : (
              <span className="text-[var(--tone-ink-secondary)]">{original}</span>
            )}
          </motion.p>
        </AnimatePresence>

        {rationale && (
          <p
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="mt-2 border-t border-[var(--tone-border-subtle)] pt-2 text-[var(--tone-ink-muted)]"
          >
            {rationale}
          </p>
        )}
      </div>
    </div>
  );
}
