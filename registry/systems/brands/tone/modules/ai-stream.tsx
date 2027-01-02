"use client";

import { useChat, type UseChatOptions } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { diffWordsWithSpace } from "diff";
import { Check, Cpu, ExternalLink, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { Streamdown, type StreamdownProps } from "streamdown";
import { ToneCitationChip } from "./citation-chip";
import { toneCn } from "./cn";
import {
  formatToneNumber,
  sanitizeToneSafeHref,
  triggerToneSound,
  type ToneLocale,
} from "./format";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import { triggerToneHaptic, useToneLocale, useToneMotionMode } from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";

/* ==========================================================================
 * Tone UI v1.0 — AI Streaming Markdown & Inline Review Ecosystem Slice
 *   ToneStreamMarkdown (Streamdown wrapper), ToneInlineReview
 * ========================================================================== */

/* --- 1. ToneStreamMarkdown (Zero-Flicker Streaming Markdown via Streamdown) --- */

export interface ToneStreamCitation {
  id: string;
  index: number;
  title: string;
  domain: string;
  url?: string;
  excerpt: string;
  confidence?: number;
  publishedAt?: string;
}

export interface ToneStreamMarkdownProps extends Omit<StreamdownProps, "children" | "className"> {
  /** Markdown content string */
  children?: string;
  /** Alternative prop alias for markdown string content */
  content?: string;
  /** Typography scale: `"sm"` for chat & side panels (default), `"base"` for longform */
  size?: "sm" | "base";
  /** Optional inline citation sources; renders `[1]` / `[^1]` markers as interactive hover-card badges */
  citations?: ReadonlyArray<ToneStreamCitation>;
  /** Called when the user clicks an inline citation chip */
  onSelectCitation?: (source: ToneStreamCitation) => void;
  locale?: ToneLocale;
  className?: string;
}

const CITATION_SKIP_TAGS = new Set([
  "code",
  "pre",
  "a",
  "kbd",
  "script",
  "style",
  "textarea",
  "svg",
]);

const INLINE_CITATION_RE = /\[\^?(\d+)\]/g;

function injectStreamCitations(
  node: React.ReactNode,
  citationMap: ReadonlyMap<number, ToneStreamCitation>,
  onSelect?: (source: ToneStreamCitation) => void,
  keyPrefix = "c",
  locale: ToneLocale = "en"
): React.ReactNode {
  if (typeof node === "string") {
    INLINE_CITATION_RE.lastIndex = 0;
    if (!INLINE_CITATION_RE.test(node)) return node;
    INLINE_CITATION_RE.lastIndex = 0;

    const parts: React.ReactNode[] = [];
    let lastIdx = 0;
    let match: RegExpExecArray | null = null;
    let matchCount = 0;

    while ((match = INLINE_CITATION_RE.exec(node)) !== null) {
      const idxNum = Number.parseInt(match[1] ?? "", 10);
      const source = citationMap.get(idxNum);
      if (!source) continue;

      if (match.index > lastIdx) {
        parts.push(node.slice(lastIdx, match.index));
      }
      parts.push(
        <ToneCitationChip
          key={`${keyPrefix}-${source.id}-${matchCount}`}
          source={source}
          onSelect={(src) => {
            triggerToneHaptic("selection");
            triggerToneSound("tick");
            onSelect?.(src);
          }}
          locale={locale}
        />
      );
      lastIdx = match.index + match[0].length;
      matchCount += 1;
    }

    if (matchCount === 0) return node;
    if (lastIdx < node.length) parts.push(node.slice(lastIdx));
    return parts;
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) =>
      injectStreamCitations(child, citationMap, onSelect, `${keyPrefix}-${idx}`, locale)
    );
  }

  if (React.isValidElement(node)) {
    if (node.type === ToneCitationChip) return node;
    if (typeof node.type === "string" && CITATION_SKIP_TAGS.has(node.type)) {
      return node;
    }
    const elementProps = node.props as {
      children?: React.ReactNode;
      "data-streamdown"?: string;
    };
    const streamdownTag = elementProps["data-streamdown"];
    if (streamdownTag === "inline-code" || streamdownTag === "code-block") {
      return node;
    }
    if (elementProps.children === undefined) return node;

    const nextChildren = injectStreamCitations(
      elementProps.children,
      citationMap,
      onSelect,
      `${keyPrefix}-el`,
      locale
    );
    if (nextChildren === elementProps.children) return node;
    return React.cloneElement(node, undefined, nextChildren);
  }

  return node;
}

interface StreamCitationContextValue {
  citationMap: ReadonlyMap<number, ToneStreamCitation>;
  onSelectRef: React.RefObject<((source: ToneStreamCitation) => void) | undefined>;
  customComponentsRef: React.RefObject<StreamdownProps["components"] | undefined>;
  locale: ToneLocale;
}

const StreamCitationContext = React.createContext<StreamCitationContextValue | null>(null);

function renderStreamCitedTag(
  BaseComp: unknown,
  fallbackTag: "p" | "li" | "td" | "blockquote",
  rawProps: Record<string, unknown>,
  enhancedChildren: React.ReactNode,
  fallbackClassName?: string
): React.ReactNode {
  if (BaseComp) {
    return React.createElement(BaseComp as React.ElementType, rawProps, enhancedChildren);
  }
  const { node: _node, className: propClassName, ...domProps } = rawProps;
  return React.createElement(
    fallbackTag,
    fallbackClassName
      ? {
          ...domProps,
          className: toneCn(
            fallbackClassName,
            typeof propClassName === "string" ? propClassName : undefined
          ),
        }
      : { ...domProps, className: propClassName },
    enhancedChildren
  );
}

type StreamdownComponentsMap = NonNullable<StreamdownProps["components"]>;

function createStreamCitedComponent<K extends "p" | "li" | "td" | "blockquote">(
  tag: K,
  keyPrefix: string,
  defaultBaseComp?: StreamdownComponentsMap[K],
  fallbackClassName?: string
): StreamdownComponentsMap[K] {
  const StreamCitedElement = ({
    children,
    ...props
  }: React.JSX.IntrinsicElements[K] & { node?: unknown }) => {
    const ctx = React.useContext(StreamCitationContext);
    const enhanced =
      ctx && ctx.citationMap.size > 0
        ? injectStreamCitations(
            children,
            ctx.citationMap,
            (src) => ctx.onSelectRef.current?.(src),
            keyPrefix,
            ctx.locale
          )
        : children;
    const resolvedBase = ctx?.customComponentsRef.current?.[tag] ?? defaultBaseComp;
    return renderStreamCitedTag(
      resolvedBase,
      tag,
      props as Record<string, unknown>,
      enhanced,
      fallbackClassName
    );
  };
  return StreamCitedElement as StreamdownComponentsMap[K];
}

const TONE_STREAMDOWN_BLOCKQUOTE_CLASS =
  "my-3 border-s-2 border-[var(--tone-border-strong)] ps-3.5 text-[var(--tone-ink-secondary)]";

const TONE_STREAMDOWN_COMPONENTS: NonNullable<StreamdownProps["components"]> = {
  blockquote: ({ children, node: _node, className, ...props }) => (
    <blockquote className={toneCn(TONE_STREAMDOWN_BLOCKQUOTE_CLASS, className)} {...props}>
      {children}
    </blockquote>
  ),
  hr: ({ node: _node, className, ...props }) => (
    <hr
      className={toneCn("my-4 border-0 border-t border-[var(--tone-border)]", className)}
      {...props}
    />
  ),
};

const TONE_STREAMDOWN_CITED_COMPONENTS: NonNullable<StreamdownProps["components"]> = {
  ...TONE_STREAMDOWN_COMPONENTS,
  p: createStreamCitedComponent("p", "p"),
  li: createStreamCitedComponent("li", "li"),
  td: createStreamCitedComponent("td", "td"),
  blockquote: createStreamCitedComponent(
    "blockquote",
    "bq",
    TONE_STREAMDOWN_COMPONENTS.blockquote,
    TONE_STREAMDOWN_BLOCKQUOTE_CLASS
  ),
};

const DEFAULT_TONE_STREAM_CONTROLS: StreamdownProps["controls"] = {
  code: { copy: true, download: false },
  table: true,
  mermaid: true,
};

export function ToneStreamMarkdown({
  children,
  content,
  mode = "streaming",
  isAnimating = false,
  caret,
  parseIncompleteMarkdown = true,
  controls = DEFAULT_TONE_STREAM_CONTROLS,
  codeBlockMaxHeight = 360,
  tableMaxHeight = 280,
  lineNumbers = false,
  size = "sm",
  citations,
  onSelectCitation,
  locale,
  components,
  className = "",
  ...rest
}: ToneStreamMarkdownProps) {
  const activeLocale = useToneLocale(locale);
  const markdown = children ?? content ?? "";
  const onSelectCitationRef = React.useRef(onSelectCitation);
  onSelectCitationRef.current = onSelectCitation;
  const customComponentsRef = React.useRef(components);
  customComponentsRef.current = components;

  const citationMap = React.useMemo(() => {
    const map = new Map<number, ToneStreamCitation>();
    if (citations) {
      for (const src of citations) {
        map.set(src.index, src);
      }
    }
    return map;
  }, [citations]);

  const hasCitations = citationMap.size > 0;

  const citationContextValue = React.useMemo<StreamCitationContextValue>(
    () => ({
      citationMap,
      onSelectRef: onSelectCitationRef,
      customComponentsRef,
      locale: activeLocale,
    }),
    [citationMap, activeLocale]
  );

  const mergedComponents = React.useMemo<NonNullable<StreamdownProps["components"]>>(() => {
    if (!components) {
      return hasCitations ? TONE_STREAMDOWN_CITED_COMPONENTS : TONE_STREAMDOWN_COMPONENTS;
    }

    const base: NonNullable<StreamdownProps["components"]> = {
      ...TONE_STREAMDOWN_COMPONENTS,
      ...components,
    };

    if (!hasCitations) return base;

    return {
      ...base,
      p: TONE_STREAMDOWN_CITED_COMPONENTS.p,
      li: TONE_STREAMDOWN_CITED_COMPONENTS.li,
      td: TONE_STREAMDOWN_CITED_COMPONENTS.td,
      blockquote: TONE_STREAMDOWN_CITED_COMPONENTS.blockquote,
    };
  }, [components, hasCitations]);

  return (
    <div
      data-tone-stream-markdown="true"
      data-streaming={isAnimating ? "true" : "false"}
      style={{
        fontSize: size === "sm" ? "var(--tone-text-caption)" : "var(--tone-text-base)",
      }}
      className={toneCn(
        "tone-prose min-w-0 max-w-none text-[var(--tone-ink)]",
        "[&_[data-streamdown=link]]:font-medium [&_[data-streamdown=link]]:text-[var(--tone-accent-ink)] [&_[data-streamdown=link]]:underline [&_[data-streamdown=link]]:decoration-[var(--tone-border-strong)] [&_[data-streamdown=link]]:underline-offset-[3px] [&_[data-streamdown=link]]:transition-colors [&_[data-streamdown=link]]:duration-[var(--tone-dur-control)] [&_[data-streamdown=link]:hover]:decoration-[var(--tone-accent-ink)]",
        "[&_[data-streamdown=inline-code]]:rounded-[var(--tone-radius-sm)] [&_[data-streamdown=inline-code]]:border [&_[data-streamdown=inline-code]]:border-[var(--tone-border)] [&_[data-streamdown=inline-code]]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=inline-code]]:px-1.5 [&_[data-streamdown=inline-code]]:py-0.5 [&_[data-streamdown=inline-code]]:font-mono [&_[data-streamdown=inline-code]]:text-[0.86em] [&_[data-streamdown=inline-code]]:text-[var(--tone-ink)]",
        "[&_[data-streamdown=code-block]]:my-3 [&_[data-streamdown=code-block]]:gap-0 [&_[data-streamdown=code-block]]:overflow-hidden [&_[data-streamdown=code-block]]:rounded-[var(--tone-radius-xl)] [&_[data-streamdown=code-block]]:border [&_[data-streamdown=code-block]]:border-[var(--tone-border)] [&_[data-streamdown=code-block]]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=code-block]]:p-0",
        "[&_[data-streamdown=code-block-header]]:h-9 [&_[data-streamdown=code-block-header]]:border-b [&_[data-streamdown=code-block-header]]:border-[var(--tone-border-subtle)] [&_[data-streamdown=code-block-header]]:px-3.5 [&_[data-streamdown=code-block-header]]:text-[var(--tone-ink-muted)]",
        "[&_[data-streamdown=code-block-actions]]:border-0 [&_[data-streamdown=code-block-actions]]:bg-transparent [&_[data-streamdown=code-block-actions]]:px-1 [&_[data-streamdown=code-block-actions]]:py-0.5 [&_[data-streamdown=code-block-actions]]:backdrop-blur-none [&_[data-streamdown=code-block-actions]_button]:text-[var(--tone-ink-muted)] [&_[data-streamdown=code-block-actions]_button:hover]:text-[var(--tone-ink)] [&_[data-streamdown=code-block-actions]_button]:[@media(hover:none),(pointer:coarse)]:min-h-[44px] [&_[data-streamdown=code-block-actions]_button]:[@media(hover:none),(pointer:coarse)]:min-w-[44px]",
        "[&_[data-streamdown=code-block-body]]:rounded-none [&_[data-streamdown=code-block-body]]:border-0 [&_[data-streamdown=code-block-body]]:bg-[var(--tone-bg-surface)] [&_[data-streamdown=code-block-body]]:p-3.5 [&_[data-streamdown=code-block-body]]:text-[length:var(--tone-text-sm)]",
        "[&_[data-streamdown=table-wrapper]]:my-3 [&_[data-streamdown=table-wrapper]]:gap-0 [&_[data-streamdown=table-wrapper]]:overflow-hidden [&_[data-streamdown=table-wrapper]]:rounded-[var(--tone-radius-lg)] [&_[data-streamdown=table-wrapper]]:border [&_[data-streamdown=table-wrapper]]:border-[var(--tone-border)] [&_[data-streamdown=table-wrapper]]:bg-[var(--tone-bg-surface)] [&_[data-streamdown=table-wrapper]]:p-0 [&_[data-streamdown=table-wrapper]>div:first-child]:border-b [&_[data-streamdown=table-wrapper]>div:first-child]:border-[var(--tone-border-subtle)] [&_[data-streamdown=table-wrapper]>div:first-child]:bg-[var(--tone-bg-subtle)] [&_[data-streamdown=table-wrapper]>div:first-child]:px-2 [&_[data-streamdown=table-wrapper]>div:first-child]:py-1 [&_[data-streamdown=table-wrapper]>div:last-child]:rounded-none [&_[data-streamdown=table-wrapper]>div:last-child]:border-0 [&_[data-streamdown=table-wrapper]>div:last-child]:bg-transparent [&_[data-streamdown=table-wrapper]_button]:text-[var(--tone-ink-muted)] [&_[data-streamdown=table-wrapper]_button:hover]:text-[var(--tone-ink)] [&_[data-streamdown=table-wrapper]_button]:[@media(hover:none),(pointer:coarse)]:min-h-[44px] [&_[data-streamdown=table-wrapper]_button]:[@media(hover:none),(pointer:coarse)]:min-w-[44px]",
        "[&_pre]:m-0 [&_pre]:rounded-none [&_pre]:border-0 [&_pre]:bg-transparent [&_pre]:p-0 [&_pre]:text-[length:var(--tone-text-sm)] [&_pre]:text-[var(--tone-ink)]",
        "[&_table]:m-0 [&_table]:w-full [&_table]:border-collapse [&_table]:divide-[var(--tone-border)] [&_tbody]:divide-[var(--tone-border-subtle)] [&_tbody_tr]:transition-colors [&_tbody_tr]:duration-[var(--tone-dur-control)] [&_tbody_tr:hover]:bg-[var(--tone-bg-hover)] [&_tr]:border-[var(--tone-border-subtle)] [&_th]:border-b [&_th]:border-[var(--tone-border)] [&_th]:bg-[var(--tone-bg-subtle)] [&_th]:px-3 [&_th]:py-2 [&_th]:text-start [&_th]:text-[length:var(--tone-text-sm)] [&_th]:font-semibold [&_th]:text-[var(--tone-ink-secondary)] [&_td]:border-b [&_td]:border-[var(--tone-border-subtle)] [&_td]:px-3 [&_td]:py-2 [&_td]:text-[length:var(--tone-text-caption)]",
        className
      )}
    >
      <StreamCitationContext.Provider value={citationContextValue}>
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
      </StreamCitationContext.Provider>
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
  locale?: ToneLocale;
  className?: string;
}

interface InlineDiffPart {
  kind: "equal" | "removed" | "added";
  value: string;
}

function computeInlineDiffParts(original: string, proposed: string): InlineDiffPart[] {
  if (original === proposed) {
    return original ? [{ kind: "equal", value: original }] : [];
  }
  return diffWordsWithSpace(original, proposed).map((part) => ({
    kind: part.added ? "added" : part.removed ? "removed" : "equal",
    value: part.value,
  }));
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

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

  const diffParts = React.useMemo(
    () => computeInlineDiffParts(original, proposed),
    [original, proposed]
  );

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
      data-slot="card"
      data-tone-inline-review-status={currentStatus}
      className={toneCn("tone-card overflow-hidden", className)}
    >
      {/* Top Meta Bar: Status / Confidence / Source */}
      <div
        className={toneCn(
          "flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]",
          compact ? "px-3 py-2" : "px-4 py-2.5"
        )}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span
            key={currentStatus}
            className="tone-swap-in inline-flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
          >
            <Cpu
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-ink-secondary)]"
            />
            <span>
              {currentStatus === "pending"
                ? isZh
                  ? "建议"
                  : "Suggestion"
                : currentStatus === "accepted"
                  ? isZh
                    ? "已应用"
                    : "Applied"
                  : isZh
                    ? "已撤回"
                    : "Reverted"}
            </span>
          </span>

          {normalizedConfidence !== null && (
            <ToneBadge tone={confidenceTone} className="tone-tabular">
              {isZh ? "置信度" : "Conf."}{" "}
              {formatToneNumber(normalizedConfidence, { locale: activeLocale, decimals: 0 })}%
            </ToneBadge>
          )}

          {(() => {
            if (!source) return null;
            const safeSourceHref = sanitizeToneSafeHref(source.href);
            return safeSourceHref ? (
              <a
                href={safeSourceHref}
                target="_blank"
                rel="noreferrer noopener"
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="group/src tone-focus tone-pressable tone-touch-target inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <span className="max-w-[160px] truncate">{source.label}</span>
                <ExternalLink
                  size={11}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-safe:group-hover/src:translate-x-0.5 motion-safe:group-hover/src:-translate-y-0.5 rtl:motion-safe:group-hover/src:-translate-x-0.5"
                />
              </a>
            ) : (
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="inline-flex max-w-[180px] items-center truncate rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {source.label}
              </span>
            );
          })()}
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
            <ToneButton variant="secondary" size="sm" onClick={handleRevert}>
              <RotateCcw size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "撤回" : "Undo"}</span>
            </ToneButton>
          ) : (
            <ToneButton variant="secondary" size="sm" onClick={handleAccept}>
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
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: -2,
                    transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="leading-[1.68] text-[var(--tone-ink)]"
          >
            {currentStatus === "pending" ? (
              diffParts.map((part, idx) =>
                part.kind === "removed" ? (
                  <del
                    key={idx}
                    className="mx-0.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1 py-0.5 text-[var(--tone-danger-ink)] line-through decoration-[var(--tone-danger)]/60"
                  >
                    {part.value}
                  </del>
                ) : part.kind === "added" ? (
                  <ins
                    key={idx}
                    className="mx-0.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1 py-0.5 text-[var(--tone-success-ink)] no-underline"
                  >
                    {part.value}
                  </ins>
                ) : (
                  <span key={idx}>{part.value}</span>
                )
              )
            ) : currentStatus === "accepted" ? (
              <span>{proposed}</span>
            ) : (
              <span className="text-[var(--tone-ink-secondary)]">{original}</span>
            )}
          </motion.p>
        </AnimatePresence>

        {rationale && (
          <p
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="mt-2 border-t border-[var(--tone-border-subtle)] pt-2 text-[var(--tone-ink-muted)]"
          >
            {rationale}
          </p>
        )}
      </div>
    </div>
  );
}

/* --- 3. Vercel AI SDK Bridge (fromAiSdkMessages + useToneAiChat) --- */

export interface ToneNormalizedAiToolPart {
  type: string;
  toolCallId?: string;
  toolName?: string;
  state?: string;
  input?: unknown;
  output?: unknown;
  errorText?: string;
}

export interface ToneNormalizedAiFilePart {
  url?: string;
  mediaType?: string;
  filename?: string;
}

export interface ToneNormalizedAiSourcePart {
  kind: "url" | "document";
  sourceId?: string;
  title?: string;
  url?: string;
  mediaType?: string;
  filename?: string;
}

export interface ToneNormalizedAiMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  reasoning?: string;
  toolParts?: ToneNormalizedAiToolPart[];
  files?: ToneNormalizedAiFilePart[];
  sources?: ToneNormalizedAiSourcePart[];
}

/**
 * Extracts concatenated text, reasoning, tool invocations, files, and source citations
 * from a Vercel AI SDK `UIMessage`.
 */
export function extractAiSdkMessageText(message: UIMessage): {
  content: string;
  reasoning?: string;
  toolParts?: ToneNormalizedAiToolPart[];
  files?: ToneNormalizedAiFilePart[];
  sources?: ToneNormalizedAiSourcePart[];
} {
  const textParts: string[] = [];
  const reasoningParts: string[] = [];
  const toolParts: ToneNormalizedAiToolPart[] = [];
  const files: ToneNormalizedAiFilePart[] = [];
  const sources: ToneNormalizedAiSourcePart[] = [];

  for (const part of message.parts ?? []) {
    const raw = part as Record<string, unknown>;
    const type = typeof raw.type === "string" ? raw.type : "";
    if (type === "text" && typeof raw.text === "string") {
      textParts.push(raw.text);
    } else if (type === "reasoning" && typeof raw.text === "string") {
      reasoningParts.push(raw.text);
    } else if (type === "file") {
      files.push({
        url: typeof raw.url === "string" ? raw.url : undefined,
        mediaType: typeof raw.mediaType === "string" ? raw.mediaType : undefined,
        filename: typeof raw.filename === "string" ? raw.filename : undefined,
      });
    } else if (type === "source-url") {
      sources.push({
        kind: "url",
        sourceId: typeof raw.sourceId === "string" ? raw.sourceId : undefined,
        title: typeof raw.title === "string" ? raw.title : undefined,
        url: typeof raw.url === "string" ? raw.url : undefined,
      });
    } else if (type === "source-document") {
      sources.push({
        kind: "document",
        sourceId: typeof raw.sourceId === "string" ? raw.sourceId : undefined,
        title: typeof raw.title === "string" ? raw.title : undefined,
        mediaType: typeof raw.mediaType === "string" ? raw.mediaType : undefined,
        filename: typeof raw.filename === "string" ? raw.filename : undefined,
      });
    } else if (type.startsWith("tool-") || type === "dynamic-tool") {
      toolParts.push({
        type,
        toolCallId: typeof raw.toolCallId === "string" ? raw.toolCallId : undefined,
        toolName:
          typeof raw.toolName === "string"
            ? raw.toolName
            : type.startsWith("tool-")
              ? type.slice(5)
              : undefined,
        state: typeof raw.state === "string" ? raw.state : undefined,
        input: raw.input,
        output: raw.output,
        errorText: typeof raw.errorText === "string" ? raw.errorText : undefined,
      });
    }
  }

  return {
    content: textParts.join(""),
    reasoning: reasoningParts.length > 0 ? reasoningParts.join("\n") : undefined,
    toolParts: toolParts.length > 0 ? toolParts : undefined,
    files: files.length > 0 ? files : undefined,
    sources: sources.length > 0 ? sources : undefined,
  };
}

/**
 * Converts an array of Vercel AI SDK `UIMessage` objects into Tone UI-ready message records
 * suitable for `ToneChatMessage`, `ToneStreamMarkdown`, `ToneToolTrace`, and `ToneSourcesBar`.
 */
export function fromAiSdkMessages(messages: ReadonlyArray<UIMessage>): ToneNormalizedAiMessage[] {
  return messages.map((msg) => {
    const { content, reasoning, toolParts, files, sources } = extractAiSdkMessageText(msg);
    const role: ToneNormalizedAiMessage["role"] =
      msg.role === "user" || msg.role === "assistant" || msg.role === "system"
        ? msg.role
        : "assistant";
    return {
      id: msg.id,
      role,
      content,
      ...(reasoning ? { reasoning } : {}),
      ...(toolParts ? { toolParts } : {}),
      ...(files ? { files } : {}),
      ...(sources ? { sources } : {}),
    };
  });
}

/**
 * Thin Tone UI wrapper around `@ai-sdk/react`'s `useChat` that exposes normalized
 * `toneMessages` alongside the full Vercel AI SDK chat helpers.
 */
export function useToneAiChat<UI_MESSAGE extends UIMessage = UIMessage>(
  options?: UseChatOptions<UI_MESSAGE>
) {
  const chat = useChat(options);
  const toneMessages = React.useMemo(() => fromAiSdkMessages(chat.messages), [chat.messages]);
  return {
    ...chat,
    toneMessages,
    isStreaming: chat.status === "streaming" || chat.status === "submitted",
  };
}
