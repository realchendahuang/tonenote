"use client";

import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  FileCode2,
  Layers,
  Loader2,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneBadge,
  ToneButton,
  ToneCopyButton,
  ToneHoverCard,
  ToneInput,
  TonePopover,
  ToneSegmentedControl,
  useReducedMotion,
  useToneLocale,
} from "../primitives";

/* ==========================================================================
 * 4. AI-Native / Agent Production 6-Piece Suite
 *    ToneReasoningPanel, ToneCitationChip + ToneSourcesBar, ToneDiffViewer,
 *    ToneAgentTree, ToneTokenMeter, ToneAgentPlanCard
 * ========================================================================== */

/* --- 4.1 ToneReasoningPanel --- */

export interface ToneReasoningPanelProps {
  status: "thinking" | "done";
  title?: string;
  durationSec?: number;
  steps?: ReadonlyArray<string>;
  content?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneReasoningPanel({
  status,
  title,
  durationSec = 0,
  steps,
  content,
  defaultOpen,
  open: controlledOpen,
  onOpenChange,
  locale: localeProp,
  className = "",
}: ToneReasoningPanelProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [internalOpen, setInternalOpen] = React.useState<boolean>(
    defaultOpen ?? status === "thinking"
  );
  const [elapsed, setElapsed] = React.useState<number>(durationSec);
  const prevStatusRef = React.useRef(status);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  React.useEffect(() => {
    setElapsed(durationSec);
  }, [durationSec, status]);

  React.useEffect(() => {
    if (status !== "thinking") return;
    const start = Date.now() - durationSec * 1000;
    const timer = window.setInterval(() => {
      setElapsed(Math.max(0.1, (Date.now() - start) / 1000));
    }, 100);
    return () => window.clearInterval(timer);
  }, [status, durationSec]);

  React.useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;
    if (controlledOpen !== undefined) return;
    if (status === "thinking" && prev !== "thinking") {
      setInternalOpen(true);
    } else if (status === "done" && prev === "thinking") {
      const t = window.setTimeout(() => setInternalOpen(false), 240);
      return () => window.clearTimeout(t);
    }
  }, [status, controlledOpen]);

  const headerLabel =
    title ??
    (status === "thinking"
      ? isZh
        ? `深度推理中 · ${elapsed.toFixed(1)}s`
        : `Reasoning · ${elapsed.toFixed(1)}s`
      : isZh
        ? `已思考 ${elapsed.toFixed(1)} 秒`
        : `Thought for ${elapsed.toFixed(1)}s`);

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          {status === "thinking" ? (
            <Sparkles
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink)]"
            />
          ) : (
            <Check
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
          )}
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className={`tone-tabular truncate font-medium ${
              status === "thinking" ? "tone-shimmer-text" : "text-[var(--tone-ink-secondary)]"
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="reasoning-body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="tone-scrollbar max-h-[360px] overflow-y-auto px-4 py-3">
              <div className="space-y-2 border-l-2 border-[var(--tone-border)] pl-3.5">
                {steps && steps.length > 0 && (
                  <ol className="space-y-1.5">
                    {steps.map((step, idx) => (
                      <li
                        key={idx}
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="leading-relaxed text-[var(--tone-ink-muted)]"
                      >
                        <span className="tone-tabular mr-1.5 text-[var(--tone-ink-faint)]">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {content && (
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {content}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.2 ToneCitationChip + ToneSourcesBar --- */

export interface ToneCitationSource {
  id: string;
  index: number;
  title: string;
  domain: string;
  url?: string;
  excerpt: string;
  confidence?: number;
  publishedAt?: string;
}

export interface ToneCitationChipProps {
  source: ToneCitationSource;
  showDomain?: boolean;
  onSelect?: (source: ToneCitationSource) => void;
  className?: string;
}

export function ToneCitationChip({
  source,
  showDomain = false,
  onSelect,
  className = "",
}: ToneCitationChipProps) {
  return (
    <ToneHoverCard
      side="top"
      align="start"
      className="w-72"
      trigger={
        <button
          type="button"
          onClick={() => onSelect?.(source)}
          style={{ fontSize: "var(--tone-text-2xs)" }}
          className={`tone-focus tone-tabular mx-0.5 inline-flex h-[18px] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 align-baseline font-semibold text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] ${className}`}
        >
          <span>[{source.index}]</span>
          {showDomain && <span className="max-w-[90px] truncate font-normal">{source.domain}</span>}
        </button>
      }
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="line-clamp-2 font-semibold text-[var(--tone-ink)]"
            >
              {source.title}
            </div>
            <div
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-faint)]"
            >
              {source.domain}
              {source.publishedAt ? ` · ${source.publishedAt}` : ""}
            </div>
          </div>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              aria-label={source.title}
              className="tone-focus shrink-0 rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </a>
          )}
        </div>
        <p
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="line-clamp-3 border-l-2 border-[var(--tone-border)] pl-2.5 leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {source.excerpt}
        </p>
        {source.confidence !== undefined && (
          <div
            style={{ fontSize: "var(--tone-text-2xs)" }}
            className="tone-tabular flex items-center justify-between text-[var(--tone-ink-faint)]"
          >
            <span>Source #{source.index}</span>
            <span>Match {source.confidence}%</span>
          </div>
        )}
      </div>
    </ToneHoverCard>
  );
}

export interface ToneSourcesBarProps {
  sources: ReadonlyArray<ToneCitationSource>;
  defaultExpanded?: boolean;
  onSelectSource?: (source: ToneCitationSource) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneSourcesBar({
  sources,
  defaultExpanded = false,
  onSelectSource,
  locale: localeProp,
  className = "",
}: ToneSourcesBarProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  if (sources.length === 0) return null;

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? `来源 (${sources.length})` : `Sources (${sources.length})`}
          </span>
          <div className="hidden min-w-0 items-center gap-1 overflow-hidden sm:flex">
            {sources.slice(0, 3).map((s) => (
              <span
                key={s.id}
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                className="truncate rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {s.domain}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="sources-list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
              {sources.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => onSelectSource?.(src)}
                  className="tone-focus tone-hover-card flex cursor-pointer flex-col items-start gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="tone-tabular truncate font-semibold text-[var(--tone-ink)]"
                    >
                      [{src.index}] {src.title}
                    </span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-faint)]"
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-2xs)",
                    }}
                    className="text-[var(--tone-ink-faint)]"
                  >
                    {src.domain}
                  </span>
                  <p
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {src.excerpt}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.3 ToneDiffViewer --- */

export interface ToneDiffLine {
  kind: "context" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface ToneDiffHunk {
  id: string;
  header: string;
  lines: ReadonlyArray<ToneDiffLine>;
  decision?: "pending" | "accepted" | "rejected";
}

export interface ToneDiffViewerProps {
  filename: string;
  language?: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
  viewMode?: "unified" | "split";
  defaultViewMode?: "unified" | "split";
  onViewModeChange?: (mode: "unified" | "split") => void;
  onDecision?: (hunkId: string, decision: "accepted" | "rejected" | "pending") => void;
  onApplyAll?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

function buildSplitRows(
  lines: ReadonlyArray<ToneDiffLine>
): Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> {
  const rows: Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.kind === "context") {
      rows.push({ left: cur, right: cur });
      i += 1;
      continue;
    }
    const dels: ToneDiffLine[] = [];
    const adds: ToneDiffLine[] = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") dels.push(lines[i]);
      else adds.push(lines[i]);
      i += 1;
    }
    const count = Math.max(dels.length, adds.length);
    for (let j = 0; j < count; j++) {
      rows.push({ left: dels[j] ?? null, right: adds[j] ?? null });
    }
  }
  return rows;
}

export function ToneDiffViewer({
  filename,
  language,
  hunks,
  viewMode: controlledMode,
  defaultViewMode = "unified",
  onViewModeChange,
  onDecision,
  onApplyAll,
  locale: localeProp,
  className = "",
}: ToneDiffViewerProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [internalMode, setInternalMode] = React.useState<"unified" | "split">(defaultViewMode);
  const [internalDecisions, setInternalDecisions] = React.useState<
    Record<string, "pending" | "accepted" | "rejected">
  >({});

  const mode = controlledMode ?? internalMode;
  const setMode = (next: "unified" | "split") => {
    if (!controlledMode) setInternalMode(next);
    onViewModeChange?.(next);
  };

  const getDecision = (hunk: ToneDiffHunk): "pending" | "accepted" | "rejected" =>
    hunk.decision ?? internalDecisions[hunk.id] ?? "pending";

  const handleDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setInternalDecisions((prev) => ({ ...prev, [hunkId]: decision }));
    onDecision?.(hunkId, decision);
  };

  const stats = React.useMemo(() => {
    let adds = 0;
    let dels = 0;
    for (const h of hunks) {
      for (const l of h.lines) {
        if (l.kind === "add") adds += 1;
        else if (l.kind === "del") dels += 1;
      }
    }
    return { adds, dels };
  }, [hunks]);

  const pendingCount = hunks.filter((h) => getDecision(h) === "pending").length;

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* File Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode2
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <code
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {filename}
          </code>
          {language && <ToneBadge tone="outline">{language}</ToneBadge>}
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular inline-flex shrink-0 items-center gap-1.5"
          >
            <span style={{ color: "var(--tone-success-ink)" }}>+{stats.adds}</span>
            <span style={{ color: "var(--tone-danger-ink)" }}>-{stats.dels}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<"unified" | "split">
            ariaLabel="Diff view mode"
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { value: "unified", label: "Unified" },
              { value: "split", label: "Side-by-Side" },
            ]}
          />
          {pendingCount > 0 && (
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() => {
                hunks.forEach((h) => {
                  if (getDecision(h) === "pending") handleDecision(h.id, "accepted");
                });
                onApplyAll?.();
              }}
            >
              <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "全部接受" : "Accept all"}</span>
            </ToneButton>
          )}
        </div>
      </div>

      {/* Hunks */}
      <div className="divide-y divide-[var(--tone-border)]">
        {hunks.map((hunk) => {
          const decision = getDecision(hunk);
          const splitRows = mode === "split" ? buildSplitRows(hunk.lines) : [];

          return (
            <div key={hunk.id} className="min-w-0">
              {/* Hunk Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-3.5 py-1.5">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {hunk.header}
                </code>

                <div className="flex shrink-0 items-center gap-1.5">
                  {decision === "pending" ? (
                    <>
                      <ToneButton
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "rejected")}
                      >
                        <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "拒绝" : "Reject"}</span>
                      </ToneButton>
                      <ToneButton
                        variant="primary"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "accepted")}
                      >
                        <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "接受" : "Accept"}</span>
                      </ToneButton>
                    </>
                  ) : (
                    <div className="inline-flex items-center gap-2">
                      <ToneBadge
                        variant="plain"
                        tone={decision === "accepted" ? "success" : "danger"}
                        dot
                      >
                        {decision === "accepted"
                          ? isZh
                            ? "已接受"
                            : "Accepted"
                          : isZh
                            ? "已拒绝"
                            : "Rejected"}
                      </ToneBadge>
                      <ToneButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "pending")}
                      >
                        <RotateCcw size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "撤销" : "Undo"}</span>
                      </ToneButton>
                    </div>
                  )}
                </div>
              </div>

              {/* Code Lines */}
              <div
                style={{
                  fontFamily: "var(--tone-font-mono)",
                  fontSize: "var(--tone-text-xs)",
                  opacity: decision === "rejected" ? 0.52 : 1,
                }}
                className="tone-scrollbar overflow-x-auto transition-opacity"
              >
                {mode === "unified" ? (
                  <div className="min-w-[460px]">
                    {hunk.lines.map((line, lIdx) => {
                      const isAdd = line.kind === "add";
                      const isDel = line.kind === "del";
                      return (
                        <div
                          key={lIdx}
                          style={{
                            backgroundColor: isAdd
                              ? "var(--tone-success-soft)"
                              : isDel
                                ? "var(--tone-danger-soft)"
                                : "transparent",
                            borderLeft: isAdd
                              ? "2px solid var(--tone-success)"
                              : isDel
                                ? "2px solid var(--tone-danger)"
                                : "2px solid transparent",
                          }}
                          className="grid grid-cols-[40px_40px_18px_minmax(0,1fr)] items-baseline px-2 py-0.5 leading-5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {line.oldLine ?? ""}
                          </span>
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {line.newLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color: isAdd
                                ? "var(--tone-success-ink)"
                                : isDel
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {isAdd ? "+" : isDel ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {line.content}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    {splitRows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] leading-5"
                      >
                        {/* Left (Old) */}
                        <div
                          style={{
                            backgroundColor:
                              row.left?.kind === "del" ? "var(--tone-danger-soft)" : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {row.left?.oldLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color:
                                row.left?.kind === "del"
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.left?.kind === "del" ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.left?.content ?? ""}
                          </span>
                        </div>

                        {/* Right (New) */}
                        <div
                          style={{
                            backgroundColor:
                              row.right?.kind === "add"
                                ? "var(--tone-success-soft)"
                                : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {row.right?.newLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color:
                                row.right?.kind === "add"
                                  ? "var(--tone-success-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.right?.kind === "add" ? "+" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.right?.content ?? ""}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --- 4.4 ToneAgentTree --- */

export interface ToneAgentTreeNode {
  id: string;
  name: string;
  role?: string;
  status: "queued" | "running" | "done" | "error";
  startMs: number;
  durationMs: number;
  tokens?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
  children?: ReadonlyArray<ToneAgentTreeNode>;
}

export interface ToneAgentTreeProps {
  nodes: ReadonlyArray<ToneAgentTreeNode>;
  totalDurationMs?: number;
  defaultExpandedIds?: ReadonlyArray<string>;
  selectedNodeId?: string | null;
  onSelectNode?: (node: ToneAgentTreeNode | null) => void;
  locale?: "zh" | "en";
  className?: string;
}

function collectMaxEndMs(nodes: ReadonlyArray<ToneAgentTreeNode>): number {
  let maxEnd = 1;
  for (const n of nodes) {
    maxEnd = Math.max(maxEnd, n.startMs + n.durationMs);
    if (n.children) maxEnd = Math.max(maxEnd, collectMaxEndMs(n.children));
  }
  return maxEnd;
}

function collectDefaultExpanded(nodes: ReadonlyArray<ToneAgentTreeNode>): string[] {
  const ids: string[] = [];
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      ids.push(n.id, ...collectDefaultExpanded(n.children));
    }
  }
  return ids;
}

export function ToneAgentTree({
  nodes,
  totalDurationMs,
  defaultExpandedIds,
  selectedNodeId: controlledSelected,
  onSelectNode,
  locale: localeProp,
  className = "",
}: ToneAgentTreeProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = React.useState<Set<string>>(
    () => new Set(defaultExpandedIds ?? collectDefaultExpanded(nodes))
  );
  const [internalSelected, setInternalSelected] = React.useState<string | null>(null);

  const selectedId = controlledSelected !== undefined ? controlledSelected : internalSelected;
  const totalMs = totalDurationMs ?? collectMaxEndMs(nodes);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelect = (node: ToneAgentTreeNode) => {
    const next = selectedId === node.id ? null : node;
    if (controlledSelected === undefined) setInternalSelected(next?.id ?? null);
    onSelectNode?.(next);
  };

  const statusDotColor: Record<ToneAgentTreeNode["status"], string> = {
    queued: "var(--tone-ink-faint)",
    running: "var(--tone-accent)",
    done: "var(--tone-success)",
    error: "var(--tone-danger)",
  };

  const renderNode = (node: ToneAgentTreeNode, depth: number) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = expanded.has(node.id);
    const isSelected = selectedId === node.id;
    const leftPct = Math.min(96, (node.startMs / totalMs) * 100);
    const widthPct = Math.max(3, Math.min(100 - leftPct, (node.durationMs / totalMs) * 100));
    const hasPayload = node.input !== undefined || node.output !== undefined || Boolean(node.error);

    return (
      <div key={node.id} className="space-y-1">
        <div
          style={{
            backgroundColor: isSelected ? "var(--tone-bg-selected)" : "transparent",
          }}
          className="group flex flex-col gap-1.5 rounded-[var(--tone-radius-lg)] px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)] sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Left Tree Node */}
          <div
            className="flex min-w-0 flex-1 items-center gap-1.5"
            style={{ paddingLeft: `${depth * 18}px` }}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-label={isExpanded ? "Collapse branch" : "Expand branch"}
                onClick={() => toggleExpand(node.id)}
                className="tone-focus flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)] hover:text-[var(--tone-ink)]"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={TONE_SPRING_SNAPPY}
                >
                  <ChevronRight size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </motion.span>
              </button>
            ) : (
              <span className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={() => handleSelect(node)}
              className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${node.status === "running" ? "animate-pulse" : ""}`}
                style={{ backgroundColor: statusDotColor[node.status] }}
              />
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="truncate font-medium text-[var(--tone-ink)]"
              >
                {node.name}
              </span>
              {node.role && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="hidden shrink-0 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] sm:inline-block"
                >
                  {node.role}
                </span>
              )}
              {node.tokens !== undefined && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="tone-tabular hidden shrink-0 text-[var(--tone-ink-faint)] md:inline"
                >
                  {node.tokens.toLocaleString()} tok
                </span>
              )}
            </button>
          </div>

          {/* Right Waterfall Timing Bar */}
          <button
            type="button"
            onClick={() => handleSelect(node)}
            className="tone-focus flex w-full shrink-0 cursor-pointer items-center gap-2.5 sm:w-52"
          >
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
              <motion.span
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: TONE_EASE_OUT }}
                style={{
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  transformOrigin: "left center",
                  backgroundColor:
                    node.status === "error"
                      ? "var(--tone-danger)"
                      : node.status === "running"
                        ? "var(--tone-chart-4)"
                        : depth === 0
                          ? "var(--tone-chart-1)"
                          : "var(--tone-chart-2)",
                }}
                className="absolute inset-y-0 rounded-full"
              />
            </div>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="tone-tabular w-12 shrink-0 text-right text-[var(--tone-ink-muted)]"
            >
              {node.durationMs >= 1000
                ? `${(node.durationMs / 1000).toFixed(1)}s`
                : `${node.durationMs}ms`}
            </span>
          </button>
        </div>

        {/* Inline Input / Output JSON Inspector */}
        <AnimatePresence initial={false}>
          {isSelected && hasPayload && (
            <motion.div
              key={`inspector-${node.id}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
              className="overflow-hidden"
              style={{ paddingLeft: `${Math.min(48, depth * 18 + 24)}px` }}
            >
              <div className="my-1 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-2xs)" }}
                    className="font-semibold tracking-[0.04em] text-[var(--tone-ink-muted)] uppercase"
                  >
                    {isZh ? "输入 / 输出检查器" : "Input / Output Inspector"}
                  </span>
                  <ToneCopyButton
                    value={JSON.stringify(
                      { input: node.input, output: node.output, error: node.error },
                      null,
                      2
                    )}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {node.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Input
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.input, null, 2)}
                      </pre>
                    </div>
                  )}
                  {node.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Output
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.output, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
                {node.error && (
                  <div
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-2xs)",
                      color: "var(--tone-danger-ink)",
                      backgroundColor: "var(--tone-danger-soft)",
                    }}
                    className="rounded-[var(--tone-radius-md)] px-2.5 py-1.5"
                  >
                    {node.error}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-2.5 pb-2">
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="font-semibold text-[var(--tone-ink)]"
        >
          {isZh ? "Multi-Agent 执行树" : "Multi-Agent Execution Tree"}
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
          className="tone-tabular text-[var(--tone-ink-faint)]"
        >
          {isZh ? "总耗时" : "Total"} {(totalMs / 1000).toFixed(2)}s
        </span>
      </div>
      <div className="space-y-0.5">{nodes.map((n) => renderNode(n, 0))}</div>
    </div>
  );
}

/* --- 4.5 ToneTokenMeter --- */

export interface ToneTokenBreakdown {
  system: number;
  history: number;
  files: number;
  output: number;
}

export interface ToneTokenMeterProps {
  usedTokens: number;
  maxTokens: number;
  breakdown?: ToneTokenBreakdown;
  cacheHitRate?: number;
  estimatedCostUsd?: number;
  tokensPerSec?: number;
  model?: string;
  align?: "start" | "center" | "end";
  locale?: "zh" | "en";
  className?: string;
}

function formatCompactTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}k`;
  return String(n);
}

export function ToneTokenMeter({
  usedTokens,
  maxTokens,
  breakdown,
  cacheHitRate,
  estimatedCostUsd,
  tokensPerSec,
  model,
  align = "end",
  locale: localeProp,
  className = "",
}: ToneTokenMeterProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const pct = Math.max(0, Math.min(100, Math.round((usedTokens / Math.max(1, maxTokens)) * 100)));
  const ringR = 6.5;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - pct / 100);
  const toneColor =
    pct >= 85 ? "var(--tone-danger)" : pct >= 68 ? "var(--tone-warning)" : "var(--tone-chart-1)";

  const segs = React.useMemo(() => {
    const b = breakdown ?? {
      system: Math.round(usedTokens * 0.14),
      history: Math.round(usedTokens * 0.32),
      files: Math.round(usedTokens * 0.42),
      output: Math.max(0, usedTokens - Math.round(usedTokens * 0.88)),
    };
    return [
      {
        id: "system",
        label: isZh ? "系统提示" : "System",
        tokens: b.system,
        color: "var(--tone-chart-1)",
      },
      {
        id: "history",
        label: isZh ? "对话历史" : "History",
        tokens: b.history,
        color: "var(--tone-chart-2)",
      },
      {
        id: "files",
        label: isZh ? "上下文文件" : "Files",
        tokens: b.files,
        color: "var(--tone-chart-4)",
      },
      {
        id: "output",
        label: isZh ? "模型输出" : "Output",
        tokens: b.output,
        color: "var(--tone-chart-3)",
      },
    ];
  }, [breakdown, usedTokens, isZh]);

  return (
    <TonePopover
      align={align}
      className="w-72 p-3.5"
      trigger={
        <button
          type="button"
          className={`tone-focus tone-pressable tone-tabular inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink)] transition-colors hover:border-[var(--tone-border-hover)] ${className}`}
          style={{ fontSize: "var(--tone-text-xs)" }}
        >
          <svg
            width={16}
            height={16}
            viewBox="0 0 18 18"
            className="shrink-0 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={9}
              cy={9}
              r={ringR}
              fill="none"
              stroke="var(--tone-bg-muted)"
              strokeWidth={2.2}
            />
            <circle
              cx={9}
              cy={9}
              r={ringR}
              fill="none"
              stroke={toneColor}
              strokeWidth={2.2}
              strokeDasharray={ringC}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="font-semibold">{pct}%</span>
          <span className="text-[var(--tone-ink-muted)]">
            {formatCompactTokens(usedTokens)} / {formatCompactTokens(maxTokens)}
          </span>
          {estimatedCostUsd !== undefined && (
            <span className="hidden border-l border-[var(--tone-border)] pl-2 text-[var(--tone-ink-faint)] sm:inline">
              ${estimatedCostUsd.toFixed(3)}
            </span>
          )}
        </button>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "上下文用量" : "Context Usage"}
          </span>
          {model && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {model}
            </span>
          )}
        </div>

        {/* Segmented Proportion Bar */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          {segs.map((s) => {
            const w = Math.max(0, (s.tokens / Math.max(1, maxTokens)) * 100);
            return (
              <span
                key={s.id}
                style={{ width: `${w}%`, backgroundColor: s.color }}
                className="h-full transition-[width] duration-300"
              />
            );
          })}
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div
              key={s.id}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular flex items-center justify-between text-[var(--tone-ink-secondary)]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span>{s.label}</span>
              </span>
              <span className="font-medium text-[var(--tone-ink)]">
                {formatCompactTokens(s.tokens)}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Telemetry Strip */}
        {(cacheHitRate !== undefined ||
          estimatedCostUsd !== undefined ||
          tokensPerSec !== undefined) && (
          <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border)] pt-2.5 text-center">
            {cacheHitRate !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "缓存命中" : "Cache"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {cacheHitRate}%
                </div>
              </div>
            )}
            {estimatedCostUsd !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "预估费用" : "Cost"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  ${estimatedCostUsd.toFixed(3)}
                </div>
              </div>
            )}
            {tokensPerSec !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "吞吐" : "Speed"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {tokensPerSec} t/s
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </TonePopover>
  );
}

/* --- 4.6 ToneAgentPlanCard --- */

export type TonePlanStepStatus = "pending" | "in_progress" | "done" | "skipped";

export interface ToneAgentPlanStep {
  id: string;
  title: string;
  detail?: string;
  status: TonePlanStepStatus;
}

export interface ToneAgentPlanCardProps {
  title?: string;
  steps: ReadonlyArray<ToneAgentPlanStep>;
  onToggleStep?: (id: string) => void;
  onAddStep?: (title: string) => void;
  onRemoveStep?: (id: string) => void;
  editable?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAgentPlanCard({
  title,
  steps,
  onToggleStep,
  onAddStep,
  onRemoveStep,
  editable = false,
  locale: localeProp,
  className = "",
}: ToneAgentPlanCardProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const [newStepTitle, setNewStepTitle] = React.useState("");

  const doneCount = steps.filter((s) => s.status === "done").length;
  const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;

  const submitNewStep = () => {
    const t = newStepTitle.trim();
    if (!t || !onAddStep) return;
    onAddStep(t);
    setNewStepTitle("");
  };

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Header + Hairline Progress */}
      <div className="space-y-2.5 border-b border-[var(--tone-border)] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Layers
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "执行计划" : "Execution Plan")}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
          >
            {doneCount} / {steps.length}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          <motion.div
            className="h-full rounded-full bg-[var(--tone-primary)]"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_GENTLE}
          />
        </div>
      </div>

      {/* Step Checklist */}
      <div className="p-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {steps.map((step) => {
            const isDone = step.status === "done";
            const isRunning = step.status === "in_progress";
            const isSkipped = step.status === "skipped";

            return (
              <motion.div
                key={step.id}
                layout="position"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                transition={TONE_SPRING_TACTILE}
                style={{
                  backgroundColor: isRunning ? "var(--tone-bg-subtle)" : "transparent",
                  borderColor: isRunning ? "var(--tone-border)" : "transparent",
                }}
                className="group flex items-start justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                <button
                  type="button"
                  onClick={() => onToggleStep?.(step.id)}
                  className="tone-focus flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                >
                  {/* Status Indicator */}
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: isDone
                        ? "var(--tone-primary)"
                        : isRunning
                          ? "var(--tone-accent)"
                          : "var(--tone-border-strong)",
                      backgroundColor: isDone ? "var(--tone-primary)" : "transparent",
                    }}
                  >
                    {isDone ? (
                      <svg
                        width={10}
                        height={10}
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M2.5 6.2L5 8.7L9.5 3.5"
                          stroke="var(--tone-ink-on-primary)"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
                        />
                      </svg>
                    ) : isRunning ? (
                      <Loader2
                        size={10}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="tone-spinner"
                        style={{ color: "var(--tone-accent)" }}
                      />
                    ) : null}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className={[
                          "font-medium transition-colors",
                          isDone || isSkipped
                            ? "line-through text-[var(--tone-ink-faint)]"
                            : "text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {step.title}
                      </span>
                      {isRunning && (
                        <span
                          style={{ fontSize: "var(--tone-text-2xs)" }}
                          className="tone-shimmer-text font-medium"
                        >
                          {isZh ? "执行中" : "Running"}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="mt-0.5 text-[var(--tone-ink-muted)]"
                      >
                        {step.detail}
                      </p>
                    )}
                  </div>
                </button>

                {editable && onRemoveStep && (
                  <button
                    type="button"
                    aria-label={isZh ? "移除步骤" : "Remove step"}
                    onClick={() => onRemoveStep(step.id)}
                    className="tone-focus tone-touch-target shrink-0 cursor-pointer rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-faint)] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] focus-visible:opacity-100"
                  >
                    <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Optional Add Step Row */}
      {editable && onAddStep && (
        <div className="flex items-center gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
          <ToneInput
            value={newStepTitle}
            onChange={(e) => setNewStepTitle(e.target.value)}
            placeholder={
              isZh ? "添加新执行步骤，回车确认..." : "Add a plan step and press Enter..."
            }
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === "Enter") {
                e.preventDefault();
                submitNewStep();
              }
            }}
          />
          <ToneButton
            variant="outline"
            size="sm"
            onClick={submitNewStep}
            disabled={!newStepTitle.trim()}
          >
            <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "添加" : "Add"}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}
