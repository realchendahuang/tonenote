"use client";

import { FileIcon } from "@react-symbols/icons/utils";
import {
  Background,
  BackgroundVariant,
  type Edge as FlowEdge,
  Handle,
  MarkerType,
  MiniMap,
  type Node as FlowNode,
  type NodeProps as FlowNodeProps,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { diffWordsWithSpace, structuredPatch } from "diff";
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  Eye,
  FileDiff,
  Globe,
  Layers,
  ListTree,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  Monitor,
  Pin,
  Plus,
  RotateCcw,
  Scissors,
  Search,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Square,
  Terminal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  UnfoldVertical,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { triggerToneSound } from "./format";
import { ToneGlass } from "./glass";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
} from "./motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneCodeBlock, type ToneCodeLanguage } from "./ui/code-block";
import { ToneCopyButton } from "./ui/copy-button";
import { ToneHoverCard } from "./ui/hover-card";
import { ToneInput } from "./ui/input";
import { TonePopover } from "./ui/popover";
import { ToneCollapse } from "./ui/presence";
import { ToneSegmentedControl } from "./ui/segmented-control";
import { ToneSelect } from "./ui/select";
import { ToneTooltip } from "./ui/tooltip";

function normalizePct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const pct = value > 0 && value <= 1 ? value * 100 : value;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

function sanitizeAiSafeHref(raw?: string): string | undefined {
  if (!raw) return undefined;
  let cleaned = "";
  for (let i = 0; i < raw.length; i++) {
    const code = raw.charCodeAt(i);
    if (code >= 0x20 && code !== 0x7f) cleaned += raw[i];
  }
  cleaned = cleaned.trim();
  if (!cleaned) return undefined;
  if (
    cleaned.startsWith("#") ||
    cleaned.startsWith("?") ||
    cleaned.startsWith("./") ||
    cleaned.startsWith("../") ||
    (cleaned.startsWith("/") && !cleaned.startsWith("//"))
  ) {
    return cleaned;
  }
  try {
    const parsed = new URL(cleaned);
    if (
      parsed.protocol === "http:" ||
      parsed.protocol === "https:" ||
      parsed.protocol === "mailto:"
    ) {
      return cleaned;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function safeAiJsonStringify(value: unknown, maxChars = 64_000): string {
  const seen = new WeakSet();
  try {
    const result = JSON.stringify(
      value,
      (_key, val) => {
        if (typeof val === "bigint") return `${val.toString()}n`;
        if (typeof val === "object" && val !== null) {
          if (seen.has(val)) return "[Circular]";
          seen.add(val);
        }
        return val;
      },
      2
    );
    if (result === undefined) return "undefined";
    return result.length > maxChars
      ? `${result.slice(0, maxChars)}\n… [truncated ${result.length - maxChars} chars]`
      : result;
  } catch {
    try {
      const fallback = String(value);
      return fallback.length > maxChars
        ? `${fallback.slice(0, maxChars)}\n… [truncated]`
        : fallback;
    } catch {
      return "[Unserializable payload]";
    }
  }
}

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
  const motionMode = useToneMotionMode();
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
            style={{ fontSize: "var(--tone-text-caption)" }}
            className={`tone-tabular truncate font-medium ${
              status === "thinking" ? "tone-shimmer-text" : "text-[var(--tone-ink-secondary)]"
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <ToneCollapse open={isOpen} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="tone-scrollbar max-h-[360px] overflow-y-auto px-4 py-3">
            <div className="space-y-2 border-l-2 border-[var(--tone-border)] pl-3.5">
              {steps && steps.length > 0 && (
                <ol className="space-y-1.5">
                  {steps.map((step, idx) => (
                    <li
                      key={idx}
                      style={{ fontSize: "var(--tone-text-caption)" }}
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
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {content}
                </div>
              )}
            </div>
          </div>
        </div>
      </ToneCollapse>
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
  locale?: "zh" | "en";
  className?: string;
}

export function ToneCitationChip({
  source,
  showDomain = false,
  onSelect,
  locale: localeProp,
  className = "",
}: ToneCitationChipProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const safeUrl = sanitizeAiSafeHref(source.url);
  return (
    <ToneHoverCard
      side="top"
      align="start"
      className="w-72"
      trigger={
        <button
          type="button"
          onClick={() => onSelect?.(source)}
          style={{ fontSize: "var(--tone-text-sm)" }}
          className={`tone-focus tone-tabular mx-0.5 inline-flex h-[20px] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 align-baseline font-semibold text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] ${className}`}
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
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="line-clamp-2 font-semibold text-[var(--tone-ink)]"
            >
              {source.title}
            </div>
            <div
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-faint)]"
            >
              {source.domain}
              {source.publishedAt ? ` · ${source.publishedAt}` : ""}
            </div>
          </div>
          {safeUrl && (
            <a
              href={safeUrl}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={source.title}
              className="tone-focus shrink-0 rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </a>
          )}
        </div>
        <p
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="line-clamp-3 border-l-2 border-[var(--tone-border)] pl-2.5 leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {source.excerpt}
        </p>
        {source.confidence !== undefined && (
          <div
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular flex items-center justify-between text-[var(--tone-ink-faint)]"
          >
            <span>{isZh ? `来源 #${source.index}` : `Source #${source.index}`}</span>
            <span>
              {isZh
                ? `匹配度 ${normalizePct(source.confidence)}%`
                : `Match ${normalizePct(source.confidence)}%`}
            </span>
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
  const motionMode = useToneMotionMode();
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
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="tone-tabular font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? `来源 (${sources.length})` : `Sources (${sources.length})`}
          </span>
          <div className="hidden min-w-0 items-center gap-1 overflow-hidden sm:flex">
            {sources.slice(0, 3).map((s) => (
              <span
                key={s.id}
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                className="inline-block truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {s.domain}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <ToneCollapse open={expanded} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
            {sources.map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => onSelectSource?.(src)}
                className="group tone-focus tone-hover-card flex cursor-pointer flex-col items-start gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 text-left"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="tone-tabular truncate font-semibold text-[var(--tone-ink)]"
                  >
                    [{src.index}] {src.title}
                  </span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,transform] duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]"
                  />
                </div>
                <span
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    fontSize: "var(--tone-text-sm)",
                  }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {src.domain}
                </span>
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {src.excerpt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* --- 4.3 ToneDiffViewer (v2: Multi-File Tabs + Word-Level Highlight + Context Folding) --- */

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

export interface ToneDiffFile {
  id: string;
  filename: string;
  language?: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
}

export interface ToneDiffViewerProps {
  /** Single-file filename (optional when `files` is provided) */
  filename?: string;
  language?: string;
  /** Single-file hunks (optional when `files` is provided) */
  hunks?: ReadonlyArray<ToneDiffHunk>;
  /** Multi-file diff tabs; when provided, overrides single-file `filename`/`hunks` */
  files?: ReadonlyArray<ToneDiffFile>;
  /** Controlled active file id in multi-file mode */
  activeFileId?: string;
  /** Called when the user switches files in multi-file mode */
  onActiveFileChange?: (id: string) => void;
  /** Consecutive context line threshold before folding middle rows (default `6`, `0` disables folding) */
  collapseThreshold?: number;
  viewMode?: "unified" | "split";
  defaultViewMode?: "unified" | "split";
  onViewModeChange?: (mode: "unified" | "split") => void;
  onDecision?: (hunkId: string, decision: "accepted" | "rejected" | "pending") => void;
  /** Optional raw before/after text to auto-generate Myers diff hunks via `diff` (`structuredPatch`). */
  oldCode?: string;
  newCode?: string;
  onApplyAll?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

interface WordDiffSegment {
  text: string;
  changed: boolean;
}

/**
 * Generates structured `ToneDiffHunk[]` from two raw text buffers using Myers diff (`diff` `structuredPatch`).
 */
export function createToneDiffHunks(
  oldCode: string,
  newCode: string,
  options?: { filename?: string; context?: number }
): ToneDiffHunk[] {
  const file = options?.filename ?? "file";
  const patch = structuredPatch(file, file, oldCode, newCode, "", "", {
    context: options?.context ?? 3,
  });
  return patch.hunks.map((hunk, idx) => {
    let oldLine = hunk.oldStart;
    let newLine = hunk.newStart;
    const lines: ToneDiffLine[] = [];
    for (const raw of hunk.lines) {
      if (raw.startsWith("\\")) continue;
      const prefix = raw[0];
      const content = raw.slice(1);
      if (prefix === "+") {
        lines.push({ kind: "add", newLine: newLine++, content });
      } else if (prefix === "-") {
        lines.push({ kind: "del", oldLine: oldLine++, content });
      } else {
        lines.push({ kind: "context", oldLine: oldLine++, newLine: newLine++, content });
      }
    }
    return {
      id: `hunk-${idx + 1}`,
      header: `@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@`,
      lines,
    };
  });
}

function computeWordDiffPair(
  oldText: string,
  newText: string
): { oldSegs: WordDiffSegment[]; newSegs: WordDiffSegment[] } {
  if (oldText === newText) {
    return {
      oldSegs: [{ text: oldText, changed: false }],
      newSegs: [{ text: newText, changed: false }],
    };
  }
  const parts = diffWordsWithSpace(oldText, newText);
  const hasShared = parts.some((p) => !p.added && !p.removed && p.value.trim().length > 0);
  if (!hasShared) {
    return {
      oldSegs: [{ text: oldText, changed: false }],
      newSegs: [{ text: newText, changed: false }],
    };
  }
  const oldSegs: WordDiffSegment[] = [];
  const newSegs: WordDiffSegment[] = [];
  for (const part of parts) {
    if (part.removed) {
      oldSegs.push({ text: part.value, changed: true });
    } else if (part.added) {
      newSegs.push({ text: part.value, changed: true });
    } else {
      oldSegs.push({ text: part.value, changed: false });
      newSegs.push({ text: part.value, changed: false });
    }
  }
  return {
    oldSegs: oldSegs.length > 0 ? oldSegs : [{ text: "", changed: false }],
    newSegs: newSegs.length > 0 ? newSegs : [{ text: "", changed: false }],
  };
}

function computeInlineDiffMap(lines: ReadonlyArray<ToneDiffLine>): Map<number, WordDiffSegment[]> {
  const segMap = new Map<number, WordDiffSegment[]>();
  let i = 0;
  while (i < lines.length) {
    if (lines[i].kind === "context") {
      i += 1;
      continue;
    }
    const delIndices: number[] = [];
    const addIndices: number[] = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") delIndices.push(i);
      else addIndices.push(i);
      i += 1;
    }
    const pairCount = Math.min(delIndices.length, addIndices.length);
    for (let k = 0; k < pairCount; k += 1) {
      const delIdx = delIndices[k]!;
      const addIdx = addIndices[k]!;
      const { oldSegs, newSegs } = computeWordDiffPair(
        lines[delIdx]!.content,
        lines[addIdx]!.content
      );
      segMap.set(delIdx, oldSegs);
      segMap.set(addIdx, newSegs);
    }
  }
  return segMap;
}

type UnifiedDiffEntry =
  | { type: "line"; line: ToneDiffLine; lineIndex: number }
  | { type: "collapsed"; collapseKey: string; count: number };

function buildUnifiedDisplayEntries(
  lines: ReadonlyArray<ToneDiffLine>,
  hunkKey: string,
  collapseThreshold: number,
  expandedKeys: ReadonlySet<string>
): UnifiedDiffEntry[] {
  const entries: UnifiedDiffEntry[] = [];
  if (collapseThreshold <= 0) {
    lines.forEach((line, idx) => entries.push({ type: "line", line, lineIndex: idx }));
    return entries;
  }

  let i = 0;
  while (i < lines.length) {
    if (lines[i].kind !== "context") {
      entries.push({ type: "line", line: lines[i], lineIndex: i });
      i += 1;
      continue;
    }
    const runStart = i;
    while (i < lines.length && lines[i].kind === "context") {
      i += 1;
    }
    const runEnd = i;
    const runLen = runEnd - runStart;
    const collapseKey = `${hunkKey}::ctx::${runStart}`;
    if (runLen >= collapseThreshold && !expandedKeys.has(collapseKey)) {
      const keepHead = runStart === 0 ? 0 : 2;
      const keepTail = runEnd === lines.length ? 0 : 2;
      const hiddenStart = runStart + keepHead;
      const hiddenEnd = runEnd - keepTail;
      const hiddenCount = hiddenEnd - hiddenStart;
      if (hiddenCount >= 2) {
        for (let k = runStart; k < hiddenStart; k += 1) {
          entries.push({ type: "line", line: lines[k], lineIndex: k });
        }
        entries.push({ type: "collapsed", collapseKey, count: hiddenCount });
        for (let k = hiddenEnd; k < runEnd; k += 1) {
          entries.push({ type: "line", line: lines[k], lineIndex: k });
        }
        continue;
      }
    }
    for (let k = runStart; k < runEnd; k += 1) {
      entries.push({ type: "line", line: lines[k], lineIndex: k });
    }
  }
  return entries;
}

type SplitDiffEntry =
  | {
      type: "row";
      left: ToneDiffLine | null;
      leftSegments?: WordDiffSegment[];
      right: ToneDiffLine | null;
      rightSegments?: WordDiffSegment[];
    }
  | { type: "collapsed"; collapseKey: string; count: number };

function buildSplitRows(
  lines: ReadonlyArray<ToneDiffLine>,
  hunkKey: string,
  collapseThreshold: number,
  expandedKeys: ReadonlySet<string>,
  segMap: Map<number, WordDiffSegment[]>
): SplitDiffEntry[] {
  const entries: SplitDiffEntry[] = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.kind === "context") {
      const runStart = i;
      while (i < lines.length && lines[i].kind === "context") {
        i += 1;
      }
      const runEnd = i;
      const runLen = runEnd - runStart;
      const collapseKey = `${hunkKey}::ctx::${runStart}`;
      if (collapseThreshold > 0 && runLen >= collapseThreshold && !expandedKeys.has(collapseKey)) {
        const keepHead = runStart === 0 ? 0 : 2;
        const keepTail = runEnd === lines.length ? 0 : 2;
        const hiddenStart = runStart + keepHead;
        const hiddenEnd = runEnd - keepTail;
        const hiddenCount = hiddenEnd - hiddenStart;
        if (hiddenCount >= 2) {
          for (let k = runStart; k < hiddenStart; k += 1) {
            entries.push({ type: "row", left: lines[k], right: lines[k] });
          }
          entries.push({ type: "collapsed", collapseKey, count: hiddenCount });
          for (let k = hiddenEnd; k < runEnd; k += 1) {
            entries.push({ type: "row", left: lines[k], right: lines[k] });
          }
          continue;
        }
      }
      for (let k = runStart; k < runEnd; k += 1) {
        entries.push({ type: "row", left: lines[k], right: lines[k] });
      }
      continue;
    }

    const dels: Array<{ line: ToneDiffLine; idx: number }> = [];
    const adds: Array<{ line: ToneDiffLine; idx: number }> = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") dels.push({ line: lines[i], idx: i });
      else adds.push({ line: lines[i], idx: i });
      i += 1;
    }
    const count = Math.max(dels.length, adds.length);
    for (let j = 0; j < count; j += 1) {
      const leftItem = dels[j] ?? null;
      const rightItem = adds[j] ?? null;
      entries.push({
        type: "row",
        left: leftItem?.line ?? null,
        leftSegments: leftItem ? segMap.get(leftItem.idx) : undefined,
        right: rightItem?.line ?? null,
        rightSegments: rightItem ? segMap.get(rightItem.idx) : undefined,
      });
    }
  }
  return entries;
}

function renderDiffLineContent(
  content: string,
  kind: "context" | "add" | "del",
  segments?: WordDiffSegment[]
): React.ReactNode {
  if (!segments || kind === "context") return content;
  return segments.map((seg, idx) =>
    seg.changed ? (
      <mark
        key={idx}
        style={{
          backgroundColor:
            kind === "add"
              ? "color-mix(in srgb, var(--tone-success) 24%, transparent)"
              : "color-mix(in srgb, var(--tone-danger) 24%, transparent)",
          color: kind === "add" ? "var(--tone-success-ink)" : "var(--tone-danger-ink)",
        }}
        className="rounded-[2px] px-0.5 text-inherit"
      >
        {seg.text}
      </mark>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    )
  );
}

function countFileDiffStats(hunks: ReadonlyArray<ToneDiffHunk>): { adds: number; dels: number } {
  let adds = 0;
  let dels = 0;
  for (const h of hunks) {
    for (const l of h.lines) {
      if (l.kind === "add") adds += 1;
      else if (l.kind === "del") dels += 1;
    }
  }
  return { adds, dels };
}

export function ToneDiffViewer({
  filename,
  language,
  hunks,
  oldCode,
  newCode,
  files,
  activeFileId: controlledFileId,
  onActiveFileChange,
  collapseThreshold = 6,
  viewMode: controlledMode,
  defaultViewMode = "unified",
  onViewModeChange,
  onDecision,
  onApplyAll,
  locale: localeProp,
  className = "",
}: ToneDiffViewerProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const motionMode = useToneMotionMode();
  const diffTabsId = React.useId();
  const [internalMode, setInternalMode] = React.useState<"unified" | "split">(defaultViewMode);
  const [internalDecisions, setInternalDecisions] = React.useState<
    Record<string, "pending" | "accepted" | "rejected">
  >({});
  const [internalFileId, setInternalFileId] = React.useState<string>(() => files?.[0]?.id ?? "");
  const [expandedContexts, setExpandedContexts] = React.useState<Set<string>>(() => new Set());

  const computedHunks = React.useMemo(() => {
    if (hunks && hunks.length > 0) return hunks;
    if (oldCode !== undefined && newCode !== undefined) {
      return createToneDiffHunks(oldCode, newCode, { filename });
    }
    return hunks ?? [];
  }, [hunks, oldCode, newCode, filename]);

  const hasMultiFiles = Boolean(files && files.length > 0);
  const activeFile: ToneDiffFile = React.useMemo(() => {
    if (files && files.length > 0) {
      const targetId = controlledFileId ?? internalFileId;
      return files.find((f) => f.id === targetId) ?? files[0]!;
    }
    return {
      id: "__single__",
      filename: filename ?? "untitled",
      language,
      hunks: computedHunks,
    };
  }, [files, controlledFileId, internalFileId, filename, language, computedHunks]);

  const activeHunks = activeFile.hunks;

  const selectFile = (id: string) => {
    if (controlledFileId === undefined) setInternalFileId(id);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onActiveFileChange?.(id);
  };

  const mode = controlledMode ?? internalMode;
  const setMode = (next: "unified" | "split") => {
    if (!controlledMode) setInternalMode(next);
    onViewModeChange?.(next);
  };

  const decisionKey = (hunkId: string) => `${activeFile.id}::${hunkId}`;

  const getDecision = (hunk: ToneDiffHunk): "pending" | "accepted" | "rejected" =>
    hunk.decision ?? internalDecisions[decisionKey(hunk.id)] ?? "pending";

  const handleDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setInternalDecisions((prev) => ({ ...prev, [decisionKey(hunkId)]: decision }));
    onDecision?.(hunkId, decision);
  };

  const expandContextBlock = (key: string) => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    setExpandedContexts((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  };

  const stats = React.useMemo(() => countFileDiffStats(activeHunks), [activeHunks]);
  const pendingCount = activeHunks.filter((h) => getDecision(h) === "pending").length;

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Optional Multi-File Tab Strip */}
      {hasMultiFiles && files && files.length > 1 && (
        <LayoutGroup id={diffTabsId}>
          <div
            role="tablist"
            aria-label={isZh ? "变更文件列表" : "Changed files"}
            className="tone-scrollbar flex items-center gap-1 overflow-x-auto border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-2.5 py-1.5"
          >
            {files.map((file) => {
              const isActive = file.id === activeFile.id;
              const fileStats = countFileDiffStats(file.hunks);
              const shortName = file.filename.split("/").pop() ?? file.filename;
              return (
                <button
                  key={file.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  title={file.filename}
                  onClick={() => selectFile(file.id)}
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className={toneCn(
                    "tone-focus relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 py-1 transition-colors duration-[var(--tone-dur-micro)]",
                    isActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`${diffTabsId}-file-pill`}
                      transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                      style={{ borderRadius: 8 }}
                      className="pointer-events-none absolute inset-0 border border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                    />
                  )}
                  <FileIcon
                    fileName={shortName}
                    autoAssign
                    aria-hidden="true"
                    className="relative z-10 h-3.5 w-3.5 shrink-0"
                  />
                  <span className="relative z-10 max-w-[160px] truncate">{shortName}</span>
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular relative z-10 inline-flex items-center gap-1"
                  >
                    <span style={{ color: "var(--tone-success-ink)" }}>+{fileStats.adds}</span>
                    <span style={{ color: "var(--tone-danger-ink)" }}>-{fileStats.dels}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      )}

      {/* File Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileIcon
            fileName={activeFile.filename.split("/").pop() ?? activeFile.filename}
            autoAssign
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0"
          />
          <code
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {activeFile.filename}
          </code>
          {activeFile.language && <ToneBadge tone="outline">{activeFile.language}</ToneBadge>}
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
                activeHunks.forEach((h) => {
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
        {activeHunks.map((hunk) => {
          const decision = getDecision(hunk);
          const hunkKey = `${activeFile.id}::${hunk.id}`;
          const segMap = computeInlineDiffMap(hunk.lines);
          const unifiedEntries =
            mode === "unified"
              ? buildUnifiedDisplayEntries(hunk.lines, hunkKey, collapseThreshold, expandedContexts)
              : [];
          const splitRows =
            mode === "split"
              ? buildSplitRows(hunk.lines, hunkKey, collapseThreshold, expandedContexts, segMap)
              : [];

          return (
            <div key={hunkKey} className="min-w-0">
              {/* Hunk Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-3.5 py-1.5">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
                  fontSize: "var(--tone-text-sm)",
                  opacity: decision === "rejected" ? 0.52 : 1,
                }}
                className="tone-scrollbar overflow-x-auto transition-opacity duration-[var(--tone-dur-micro)]"
              >
                {mode === "unified" ? (
                  <div className="min-w-[460px]">
                    {unifiedEntries.map((entry, eIdx) => {
                      if (entry.type === "collapsed") {
                        return (
                          <button
                            key={entry.collapseKey}
                            type="button"
                            onClick={() => expandContextBlock(entry.collapseKey)}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 font-sans text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <UnfoldVertical
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                            <span className="tone-tabular">
                              {isZh
                                ? `展开隐藏的 ${entry.count} 行上下文`
                                : `Expand ${entry.count} hidden lines`}
                            </span>
                          </button>
                        );
                      }

                      const { line, lineIndex } = entry;
                      const isAdd = line.kind === "add";
                      const isDel = line.kind === "del";
                      return (
                        <div
                          key={`${eIdx}-${lineIndex}`}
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
                            {renderDiffLineContent(line.content, line.kind, segMap.get(lineIndex))}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    {splitRows.map((row, rIdx) => {
                      if (row.type === "collapsed") {
                        return (
                          <button
                            key={row.collapseKey}
                            type="button"
                            onClick={() => expandContextBlock(row.collapseKey)}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 font-sans text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <UnfoldVertical
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                            <span className="tone-tabular">
                              {isZh
                                ? `展开隐藏的 ${row.count} 行上下文`
                                : `Expand ${row.count} hidden lines`}
                            </span>
                          </button>
                        );
                      }

                      return (
                        <div
                          key={rIdx}
                          className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] leading-5"
                        >
                          {/* Left (Old) */}
                          <div
                            style={{
                              backgroundColor:
                                row.left?.kind === "del"
                                  ? "var(--tone-danger-soft)"
                                  : "transparent",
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
                              {row.left
                                ? renderDiffLineContent(
                                    row.left.content,
                                    row.left.kind,
                                    row.leftSegments
                                  )
                                : ""}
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
                              {row.right
                                ? renderDiffLineContent(
                                    row.right.content,
                                    row.right.kind,
                                    row.rightSegments
                                  )
                                : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })}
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
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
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
                className="tone-focus flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)] hover:text-[var(--tone-ink)]"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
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
                className={`h-2 w-2 shrink-0 rounded-full ${node.status === "running" && !reduced ? "animate-pulse" : ""}`}
                style={{ backgroundColor: statusDotColor[node.status] }}
              />
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="truncate font-medium text-[var(--tone-ink)]"
              >
                {node.name}
              </span>
              {node.role && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="hidden shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] sm:inline-block"
                >
                  {node.role}
                </span>
              )}
              {node.tokens !== undefined && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
                transition={resolveToneTransition(
                  { duration: TONE_DURATIONS.roll, ease: TONE_EASE_OUT },
                  motionMode,
                  TONE_INSTANT_TRANSITION
                )}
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
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular w-12 shrink-0 text-right text-[var(--tone-ink-muted)]"
            >
              {node.durationMs >= 1000
                ? `${(node.durationMs / 1000).toFixed(1)}s`
                : `${node.durationMs}ms`}
            </span>
          </button>
        </div>

        {/* Inline Input / Output JSON Inspector */}
        <ToneCollapse open={isSelected && hasPayload} unmountOnExit>
          <div style={{ paddingLeft: `${Math.min(48, depth * 18 + 24)}px` }}>
            <div className="my-1 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-semibold text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "输入 / 输出检查器" : "Input / Output Inspector"}
                </span>
                <ToneCopyButton
                  value={safeAiJsonStringify({
                    input: node.input,
                    output: node.output,
                    error: node.error,
                  })}
                  label={isZh ? "复制 JSON" : "Copy JSON"}
                  copiedLabel={isZh ? "已复制" : "Copied"}
                  size="sm"
                />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {node.input !== undefined && (
                  <div className="space-y-1">
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-medium text-[var(--tone-ink-faint)]"
                    >
                      {isZh ? "输入" : "Input"}
                    </div>
                    <pre
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                    >
                      {safeAiJsonStringify(node.input)}
                    </pre>
                  </div>
                )}
                {node.output !== undefined && (
                  <div className="space-y-1">
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="font-medium text-[var(--tone-ink-faint)]"
                    >
                      {isZh ? "输出" : "Output"}
                    </div>
                    <pre
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                    >
                      {safeAiJsonStringify(node.output)}
                    </pre>
                  </div>
                )}
              </div>
              {node.error && (
                <div
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    fontSize: "var(--tone-text-sm)",
                    color: "var(--tone-danger-ink)",
                    backgroundColor: "var(--tone-danger-soft)",
                  }}
                  className="rounded-[var(--tone-radius-md)] px-2.5 py-1.5"
                >
                  {node.error}
                </div>
              )}
            </div>
          </div>
        </ToneCollapse>

        {/* Children */}
        {hasChildren && (
          <ToneCollapse open={isExpanded} unmountOnExit>
            <div className="space-y-1">
              {node.children!.map((child) => renderNode(child, depth + 1))}
            </div>
          </ToneCollapse>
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
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="font-semibold text-[var(--tone-ink)]"
        >
          {isZh ? "Multi-Agent 执行树" : "Multi-Agent Execution Tree"}
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
  /** Optional trigger inside the popover to open a full `ToneContextTray` */
  onOpenTray?: () => void;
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
  onOpenTray,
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
          className={`tone-focus tone-pressable tone-tabular inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] ${className}`}
          style={{ fontSize: "var(--tone-text-sm)" }}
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
              className="transition-[stroke-dashoffset,stroke] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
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
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "上下文用量" : "Context Usage"}
          </span>
          {model && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {model}
            </span>
          )}
        </div>

        {/* Segmented Proportion Bar (GPU-composited cumulative scaleX layers) */}
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          {(() => {
            let acc = 0;
            const layers = segs.map((s) => {
              acc += Math.max(0, s.tokens / Math.max(1, maxTokens));
              return { id: s.id, color: s.color, ratio: Math.min(1, acc) };
            });
            return layers.reverse().map((layer) => (
              <span
                key={layer.id}
                style={{
                  transform: `scaleX(${layer.ratio})`,
                  transformOrigin: "left center",
                  backgroundColor: layer.color,
                }}
                className="absolute inset-0 transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
              />
            ));
          })()}
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div
              key={s.id}
              style={{ fontSize: "var(--tone-text-sm)" }}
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
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "缓存命中" : "Cache"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {normalizePct(cacheHitRate)}%
                </div>
              </div>
            )}
            {estimatedCostUsd !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "预估费用" : "Cost"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  ${estimatedCostUsd.toFixed(3)}
                </div>
              </div>
            )}
            {tokensPerSec !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "吞吐" : "Speed"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {tokensPerSec} t/s
                </div>
              </div>
            )}
          </div>
        )}

        {onOpenTray && (
          <div className="border-t border-[var(--tone-border)] pt-2.5">
            <ToneButton
              variant="outline"
              size="sm"
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("tick");
                onOpenTray();
              }}
              className="w-full justify-center"
            >
              <SlidersHorizontal size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "管理上下文预算" : "Manage context budget"}</span>
            </ToneButton>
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
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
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
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "执行计划" : "Execution Plan")}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
          >
            {doneCount} / {steps.length}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          <motion.div
            className="h-full w-full rounded-full bg-[var(--tone-primary)]"
            style={{ transformOrigin: "left center" }}
            initial={false}
            animate={{ scaleX: pct / 100 }}
            transition={resolveToneTransition(TONE_SPRING_GENTLE, motionMode)}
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
                layout={reduced ? false : "position"}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduced
                    ? {
                        opacity: 0,
                        transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                      }
                    : {
                        opacity: 0,
                        y: -4,
                        transition: { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                      }
                }
                transition={resolveToneTransition(TONE_SPRING_TACTILE, motionMode)}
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
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
                            motionMode,
                            TONE_INSTANT_TRANSITION
                          )}
                        />
                      </svg>
                    ) : isRunning ? (
                      <Loader2
                        size={10}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="tone-spinner"
                        style={{ color: "var(--tone-accent-ink)" }}
                      />
                    ) : null}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-caption)" }}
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
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="tone-shimmer-text font-medium"
                        >
                          {isZh ? "执行中" : "Running"}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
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
                    className="tone-focus tone-touch-target tone-hover-reveal shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
              if (isImeComposing(e)) return;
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

/* ==========================================================================
 * 4.7 ToneArtifactCanvas — Split / Dockable AI Artifact Collaboration Canvas
 * ========================================================================== */

export type ToneArtifactViewMode = "preview" | "code" | "diff" | "outline";
export type ToneArtifactViewport = "desktop" | "mobile";

export interface ToneArtifactOutlineItem {
  id: string;
  label: string;
  level?: 1 | 2 | 3;
  meta?: string;
}

export interface ToneArtifactVersion {
  id: string;
  label: string;
  timestamp?: string;
  summary?: string;
  preview?: React.ReactNode;
  code?: string;
  language?: string;
  filename?: string;
  hunks?: ReadonlyArray<ToneDiffHunk>;
  outline?: ReadonlyArray<ToneArtifactOutlineItem>;
}

export interface ToneArtifactCanvasProps {
  title: string;
  typeLabel?: string;
  subtitle?: string;
  versions?: ReadonlyArray<ToneArtifactVersion>;
  activeVersionId?: string;
  defaultVersionId?: string;
  onVersionChange?: (versionId: string) => void;
  viewMode?: ToneArtifactViewMode;
  defaultViewMode?: ToneArtifactViewMode;
  onViewModeChange?: (mode: ToneArtifactViewMode) => void;
  viewport?: ToneArtifactViewport;
  defaultViewport?: ToneArtifactViewport;
  onViewportChange?: (viewport: ToneArtifactViewport) => void;
  preview?: React.ReactNode;
  code?: string;
  language?: string;
  filename?: string;
  hunks?: ReadonlyArray<ToneDiffHunk>;
  outline?: ReadonlyArray<ToneArtifactOutlineItem>;
  onSelectOutline?: (item: ToneArtifactOutlineItem) => void;
  streaming?: boolean;
  surface?: "paper" | "glass";
  fullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
  onDownload?: (content: string, filename: string) => void;
  onClose?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

const TONE_CODE_LANGUAGES = new Set<ToneCodeLanguage>([
  "tsx",
  "ts",
  "jsx",
  "js",
  "css",
  "bash",
  "sh",
  "json",
  "text",
]);

function resolveToneCodeLanguage(lang?: string): ToneCodeLanguage {
  if (!lang) return "text";
  const normalized = lang.toLowerCase();
  if (normalized === "typescript") return "ts";
  if (normalized === "javascript") return "js";
  if (normalized === "shell") return "sh";
  if (TONE_CODE_LANGUAGES.has(normalized as ToneCodeLanguage)) {
    return normalized as ToneCodeLanguage;
  }
  return "text";
}

export function ToneArtifactCanvas({
  title,
  typeLabel,
  subtitle,
  versions,
  activeVersionId: controlledVersionId,
  defaultVersionId,
  onVersionChange,
  viewMode: controlledViewMode,
  defaultViewMode = "preview",
  onViewModeChange,
  viewport: controlledViewport,
  defaultViewport = "desktop",
  onViewportChange,
  preview,
  code,
  language,
  filename,
  hunks,
  outline,
  onSelectOutline,
  streaming = false,
  surface = "paper",
  fullscreen: controlledFullscreen,
  onFullscreenChange,
  onDownload,
  onClose,
  locale: localeProp,
  className = "",
}: ToneArtifactCanvasProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [internalVersionId, setInternalVersionId] = React.useState<string>(
    () => defaultVersionId ?? versions?.[versions.length - 1]?.id ?? ""
  );
  const [internalViewMode, setInternalViewMode] =
    React.useState<ToneArtifactViewMode>(defaultViewMode);
  const [internalViewport, setInternalViewport] =
    React.useState<ToneArtifactViewport>(defaultViewport);
  const [internalFullscreen, setInternalFullscreen] = React.useState(false);

  const activeVersion = React.useMemo<ToneArtifactVersion | null>(() => {
    if (!versions || versions.length === 0) return null;
    const id = controlledVersionId ?? internalVersionId;
    return versions.find((v) => v.id === id) ?? versions[versions.length - 1] ?? null;
  }, [versions, controlledVersionId, internalVersionId]);

  const effectivePreview = activeVersion?.preview ?? preview;
  const effectiveCode = activeVersion?.code ?? code;
  const effectiveLanguage = activeVersion?.language ?? language;
  const effectiveFilename = activeVersion?.filename ?? filename ?? `${title}.txt`;
  const effectiveHunks = activeVersion?.hunks ?? hunks;
  const effectiveOutline = activeVersion?.outline ?? outline;

  const availableModes = React.useMemo<ToneArtifactViewMode[]>(() => {
    const modes: ToneArtifactViewMode[] = [];
    if (effectivePreview !== undefined) modes.push("preview");
    if (effectiveCode !== undefined) modes.push("code");
    if (effectiveHunks && effectiveHunks.length > 0) modes.push("diff");
    if (effectiveOutline && effectiveOutline.length > 0) modes.push("outline");
    return modes.length > 0 ? modes : ["preview", "code"];
  }, [effectivePreview, effectiveCode, effectiveHunks, effectiveOutline]);

  const currentViewMode = controlledViewMode ?? internalViewMode;
  const activeViewMode: ToneArtifactViewMode = availableModes.includes(currentViewMode)
    ? currentViewMode
    : availableModes[0]!;

  const activeViewport = controlledViewport ?? internalViewport;
  const isFullscreen = controlledFullscreen ?? internalFullscreen;

  const setViewMode = (next: ToneArtifactViewMode) => {
    if (controlledViewMode === undefined) setInternalViewMode(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onViewModeChange?.(next);
  };

  const setViewport = (next: ToneArtifactViewport) => {
    if (controlledViewport === undefined) setInternalViewport(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onViewportChange?.(next);
  };

  const setVersionId = (next: string) => {
    if (controlledVersionId === undefined) setInternalVersionId(next);
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    onVersionChange?.(next);
  };

  const toggleFullscreen = () => {
    const next = !isFullscreen;
    if (controlledFullscreen === undefined) setInternalFullscreen(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onFullscreenChange?.(next);
  };

  const handleDownload = () => {
    const contentToSave = effectiveCode ?? "";
    triggerToneHaptic("selection");
    triggerToneSound("confirm");
    if (onDownload) {
      onDownload(contentToSave, effectiveFilename);
      return;
    }
    if (typeof window === "undefined" || !contentToSave) return;
    const blob = new Blob([contentToSave], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = effectiveFilename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  React.useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (controlledFullscreen === undefined) setInternalFullscreen(false);
        onFullscreenChange?.(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen, controlledFullscreen, onFullscreenChange]);

  const modeOptions = React.useMemo(
    () =>
      availableModes.map((m) => ({
        value: m,
        label:
          m === "preview"
            ? isZh
              ? "预览"
              : "Preview"
            : m === "code"
              ? isZh
                ? "代码"
                : "Code"
              : m === "diff"
                ? "Diff"
                : isZh
                  ? "大纲"
                  : "Outline",
        icon:
          m === "preview" ? (
            <Eye size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : m === "code" ? (
            <Code2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : m === "diff" ? (
            <FileDiff size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : (
            <ListTree size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ),
      })),
    [availableModes, isZh]
  );

  const versionOptions = React.useMemo(
    () =>
      (versions ?? []).map((v) => ({
        value: v.id,
        label: v.timestamp ? `${v.label} · ${v.timestamp}` : v.label,
      })),
    [versions]
  );

  const toolbarContent = (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
      {/* Left: Title + Type Badge + Streaming Indicator */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {title}
            </h3>
            {typeLabel && (
              <ToneBadge variant="soft" tone="ai">
                {typeLabel}
              </ToneBadge>
            )}
            {streaming && (
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] px-2 py-0.5 font-medium text-[var(--tone-accent-ink)]"
              >
                <span
                  className={toneCn(
                    "h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]",
                    !reduced && "animate-pulse"
                  )}
                />
                <span className="tone-shimmer-text">{isZh ? "生成中" : "Streaming"}</span>
              </span>
            )}
          </div>
          {(subtitle || activeVersion?.summary) && (
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
            >
              {activeVersion?.summary ?? subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: Version Picker + View Switcher + Viewport + Utility Actions */}
      <div className="flex flex-wrap items-center gap-2">
        {versionOptions.length > 0 && activeVersion && (
          <ToneSelect
            size="sm"
            value={activeVersion.id}
            onValueChange={setVersionId}
            options={versionOptions}
            ariaLabel={isZh ? "选择版本" : "Select version"}
            className="w-auto min-w-[104px]"
          />
        )}

        <ToneSegmentedControl<ToneArtifactViewMode>
          ariaLabel={isZh ? "画布视图模式" : "Canvas view mode"}
          size="sm"
          value={activeViewMode}
          onChange={setViewMode}
          options={modeOptions}
        />

        {activeViewMode === "preview" && (
          <div
            role="group"
            aria-label={isZh ? "视口宽度" : "Viewport width"}
            className="inline-flex items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5"
          >
            <ToneTooltip content={isZh ? "桌面视口" : "Desktop viewport"}>
              <button
                type="button"
                aria-pressed={activeViewport === "desktop"}
                aria-label={isZh ? "桌面视口" : "Desktop viewport"}
                onClick={() => setViewport("desktop")}
                className={toneCn(
                  "tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                  activeViewport === "desktop"
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                )}
              >
                <Monitor size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
            <ToneTooltip content={isZh ? "移动端 390px 模拟" : "Mobile 390px viewport"}>
              <button
                type="button"
                aria-pressed={activeViewport === "mobile"}
                aria-label={isZh ? "移动端 390px 模拟" : "Mobile 390px viewport"}
                onClick={() => setViewport("mobile")}
                className={toneCn(
                  "tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                  activeViewport === "mobile"
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                )}
              >
                <Smartphone size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
          </div>
        )}

        <div className="flex items-center gap-1 border-l border-[var(--tone-border-subtle)] pl-1.5">
          {effectiveCode && (
            <ToneCopyButton
              value={effectiveCode}
              label={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              variant="ghost"
              size="sm"
            />
          )}

          {(effectiveCode || onDownload) && (
            <ToneTooltip content={isZh ? "下载" : "Download"}>
              <button
                type="button"
                onClick={handleDownload}
                aria-label={isZh ? "下载 Artifact" : "Download artifact"}
                className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Download size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
          )}

          <ToneTooltip
            content={
              isFullscreen ? (isZh ? "退出全屏" : "Exit fullscreen") : isZh ? "全屏" : "Fullscreen"
            }
          >
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen
                  ? isZh
                    ? "退出全屏"
                    : "Exit fullscreen"
                  : isZh
                    ? "全屏查看"
                    : "Enter fullscreen"
              }
              className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              {isFullscreen ? (
                <Minimize2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              ) : (
                <Maximize2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              )}
            </button>
          </ToneTooltip>

          {onClose && (
            <ToneTooltip content={isZh ? "关闭" : "Close"}>
              <button
                type="button"
                onClick={() => {
                  triggerToneSound("tick");
                  onClose();
                }}
                aria-label={isZh ? "关闭画布" : "Close canvas"}
                className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      data-tone-artifact-canvas="true"
      data-streaming={streaming ? "true" : "false"}
      className={toneCn(
        "flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        isFullscreen && "fixed inset-4 z-[var(--tone-z-modal)] shadow-[var(--tone-shadow-lg)]",
        className
      )}
    >
      {/* Top Toolbar */}
      {surface === "glass" ? (
        <div className="border-b border-[var(--tone-border)] p-1.5">
          <ToneGlass
            preset="pill"
            interactive={!reduced}
            data-tone-glass-skip=""
            className="rounded-[var(--tone-radius-lg)]"
          >
            {toolbarContent}
          </ToneGlass>
        </div>
      ) : (
        <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
          {toolbarContent}
        </div>
      )}

      {/* Streaming Shimmer Bar */}
      {streaming && (
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full overflow-hidden bg-[var(--tone-accent-soft)]"
        >
          <motion.div
            initial={reduced ? { x: "0%" } : { x: "-100%" }}
            animate={reduced ? { x: "0%" } : { x: "200%" }}
            transition={
              motionMode === "instant"
                ? TONE_INSTANT_TRANSITION
                : reduced
                  ? TONE_REDUCED_TRANSITION
                  : { duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }
            }
            className="h-full w-1/2 bg-[var(--tone-accent)]"
          />
        </div>
      )}

      {/* Canvas Body */}
      <div
        className={toneCn(
          "tone-scrollbar min-h-[260px] flex-1 overflow-auto bg-[var(--tone-bg-recessed)] p-4",
          isFullscreen && "max-h-none"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeVersion?.id ?? "base"}-${activeViewMode}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduced
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: -4,
                    transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(
              { duration: TONE_DURATIONS.pageEnter, ease: TONE_EASE_OUT },
              motionMode
            )}
            className="h-full"
          >
            {activeViewMode === "preview" && (
              <div
                className={toneCn(
                  "mx-auto w-full transition-[max-width] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]",
                  activeViewport === "mobile" ? "max-w-[390px]" : "max-w-none"
                )}
              >
                {activeViewport === "mobile" ? (
                  <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)]">
                    <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2">
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        390px
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-14 rounded-full bg-[var(--tone-border-strong)]"
                      />
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="text-[var(--tone-ink-faint)]"
                      >
                        iOS
                      </span>
                    </div>
                    <div className="p-4">
                      {effectivePreview ?? (
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="py-8 text-center text-[var(--tone-ink-muted)]"
                        >
                          {isZh ? "暂无可预览内容" : "No preview content available"}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                    {effectivePreview ?? (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="py-8 text-center text-[var(--tone-ink-muted)]"
                      >
                        {isZh ? "暂无可预览内容" : "No preview content available"}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeViewMode === "code" && (
              <ToneCodeBlock
                title={effectiveFilename}
                code={effectiveCode ?? ""}
                language={resolveToneCodeLanguage(effectiveLanguage)}
                showLineNumbers
                locale={localeProp}
              />
            )}

            {activeViewMode === "diff" && effectiveHunks && effectiveHunks.length > 0 && (
              <ToneDiffViewer
                filename={effectiveFilename}
                language={effectiveLanguage}
                hunks={effectiveHunks}
                locale={localeProp}
              />
            )}

            {activeViewMode === "outline" && effectiveOutline && effectiveOutline.length > 0 && (
              <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
                <ul className="space-y-0.5">
                  {effectiveOutline.map((item) => {
                    const indent = ((item.level ?? 1) - 1) * 16;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            triggerToneHaptic("selection");
                            triggerToneSound("tick");
                            onSelectOutline?.(item);
                          }}
                          style={{ paddingLeft: `${10 + indent}px` }}
                          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span
                            style={{ fontSize: "var(--tone-text-caption)" }}
                            className={toneCn(
                              "truncate",
                              (item.level ?? 1) === 1
                                ? "font-semibold text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-secondary)]"
                            )}
                          >
                            {item.label}
                          </span>
                          {item.meta && (
                            <span
                              style={{
                                fontFamily: "var(--tone-font-mono)",
                                fontSize: "var(--tone-text-sm)",
                              }}
                              className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                            >
                              {item.meta}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 4.8 ToneChatThread — Production Conversation Stream with Smart Stick-to-Bottom
 * ========================================================================== */

export type ToneChatFeedback = "up" | "down" | null;

export interface ToneMessageBranch {
  current: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onChange?: (nextIndex: number) => void;
}

export interface ToneChatThreadMessage {
  id: string;
  role: "user" | "assistant" | "system";
  author?: string;
  timestamp?: string;
  content: React.ReactNode;
  copyText?: string;
  streaming?: boolean;
  status?: "normal" | "error" | "aborted";
  error?: string;
  branch?: ToneMessageBranch;
  feedback?: ToneChatFeedback;
  onFeedback?: (value: ToneChatFeedback) => void;
  onRegenerate?: () => void;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
}

export interface ToneChatThreadProps {
  messages: ReadonlyArray<ToneChatThreadMessage>;
  streaming?: boolean;
  /** Optional handler to stop/abort an active streaming generation */
  onStop?: () => void;
  /** Custom label for the stop button */
  stopLabel?: string;
  /** Distance from bottom (px) before auto-stick pauses (default `64`) */
  stickThreshold?: number;
  emptyState?: React.ReactNode;
  onFeedback?: (messageId: string, value: ToneChatFeedback) => void;
  onRegenerate?: (messageId: string) => void;
  locale?: "zh" | "en";
  className?: string;
  scrollClassName?: string;
}

export function ToneChatThread({
  messages,
  streaming = false,
  onStop,
  stopLabel,
  stickThreshold = 64,
  emptyState,
  onFeedback,
  onRegenerate,
  locale: localeProp,
  className = "",
  scrollClassName = "",
}: ToneChatThreadProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const pinnedRef = React.useRef(true);
  const lastScrollTopRef = React.useRef(0);
  const touchStartYRef = React.useRef<number | null>(null);
  const [isPinned, setIsPinned] = React.useState(true);
  const [internalFeedback, setInternalFeedback] = React.useState<Record<string, ToneChatFeedback>>(
    {}
  );

  const unpinImmediately = React.useCallback(() => {
    if (pinnedRef.current) {
      pinnedRef.current = false;
      setIsPinned(false);
    }
  }, []);

  const scrollToBottom = React.useCallback(
    (smooth = false) => {
      const el = scrollRef.current;
      if (!el) return;
      el.scrollTo({
        top: el.scrollHeight,
        behavior: smooth && !reduced ? "smooth" : "auto",
      });
      lastScrollTopRef.current = el.scrollHeight;
      pinnedRef.current = true;
      setIsPinned(true);
    },
    [reduced]
  );

  const handleScroll = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const prevTop = lastScrollTopRef.current;
    lastScrollTopRef.current = el.scrollTop;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    // Immediately unpin when user scrolls upward so high-frequency streaming never yanks them back
    if (el.scrollTop < prevTop - 2 && distance > 4) {
      unpinImmediately();
      return;
    }
    const nextPinned = distance <= stickThreshold;
    if (pinnedRef.current !== nextPinned) {
      pinnedRef.current = nextPinned;
      setIsPinned(nextPinned);
    }
  }, [stickThreshold, unpinImmediately]);

  const handleWheel = React.useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (e.deltaY < 0) {
        const el = scrollRef.current;
        if (el && el.scrollHeight > el.clientHeight) {
          unpinImmediately();
        }
      }
    },
    [unpinImmediately]
  );

  const handleTouchStart = React.useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchMove = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (touchStartYRef.current === null) return;
      const curY = e.touches[0]?.clientY;
      if (curY !== undefined && curY - touchStartYRef.current > 6) {
        const el = scrollRef.current;
        if (el && el.scrollHeight > el.clientHeight) {
          unpinImmediately();
        }
      }
    },
    [unpinImmediately]
  );

  // Stick to bottom on new messages or streaming resize while pinned
  React.useEffect(() => {
    if (pinnedRef.current) {
      scrollToBottom(false);
    }
  }, [messages.length, streaming, scrollToBottom]);

  React.useEffect(() => {
    const contentEl = contentRef.current;
    if (!contentEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (pinnedRef.current) {
        const scroller = scrollRef.current;
        if (scroller) {
          scroller.scrollTop = scroller.scrollHeight;
          lastScrollTopRef.current = scroller.scrollTop;
        }
      }
    });
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, []);

  const handleFeedbackToggle = (msg: ToneChatThreadMessage, target: "up" | "down") => {
    const current = msg.feedback !== undefined ? msg.feedback : (internalFeedback[msg.id] ?? null);
    const next: ToneChatFeedback = current === target ? null : target;
    if (msg.feedback === undefined) {
      setInternalFeedback((prev) => ({ ...prev, [msg.id]: next }));
    }
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    msg.onFeedback?.(next);
    onFeedback?.(msg.id, next);
  };

  const resolvedStopLabel = stopLabel ?? (isZh ? "停止生成" : "Stop generating");

  return (
    <div
      data-tone-chat-thread="true"
      className={toneCn(
        "relative flex min-h-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {streaming ? (isZh ? "助手正在生成回复" : "Assistant is generating a response") : ""}
      </div>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        role="log"
        aria-relevant="additions"
        className={toneCn(
          "tone-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4",
          scrollClassName
        )}
      >
        <div ref={contentRef} className="mx-auto flex w-full max-w-[740px] flex-col gap-5">
          {messages.length === 0 ? (
            (emptyState ?? (
              <div className="py-12 text-center">
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "开始一段新对话" : "Start a new conversation"}
                </p>
              </div>
            ))
          ) : (
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const isSystem = msg.role === "system";
                const isMsgStreaming =
                  Boolean(msg.streaming) ||
                  (streaming && msg.role === "assistant" && idx === messages.length - 1);
                const fb =
                  msg.feedback !== undefined ? msg.feedback : (internalFeedback[msg.id] ?? null);
                const canRegenerate = Boolean(msg.onRegenerate || onRegenerate);
                const showFooter =
                  !isSystem &&
                  !isMsgStreaming &&
                  (Boolean(msg.branch) ||
                    (!isUser &&
                      (Boolean(msg.copyText) || canRegenerate || Boolean(msg.actions) || true)));

                if (isSystem) {
                  return (
                    <div key={msg.id} className="flex justify-center">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 text-[var(--tone-ink-muted)]"
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <motion.article
                    key={msg.id}
                    data-role={msg.role}
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : isUser
                          ? { opacity: 0, y: 8, scale: 0.98 }
                          : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={resolveToneTransition(
                      { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
                      motionMode
                    )}
                    className={toneCn(
                      "flex flex-col gap-1.5",
                      isUser ? "items-end" : "items-start"
                    )}
                  >
                    {(msg.author || msg.timestamp) && (
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="flex items-center gap-2 px-1 text-[var(--tone-ink-faint)]"
                      >
                        {msg.author && (
                          <span className="font-medium text-[var(--tone-ink-secondary)]">
                            {msg.author}
                          </span>
                        )}
                        {msg.timestamp && <span className="tone-tabular">{msg.timestamp}</span>}
                      </div>
                    )}

                    {msg.meta && !isUser && <div className="w-full space-y-2">{msg.meta}</div>}

                    <div
                      className={toneCn(
                        isUser
                          ? "max-w-[85%] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-bubble)] px-4 py-2.5 text-[var(--tone-ink)]"
                          : "w-full text-[var(--tone-ink)]"
                      )}
                      style={{ fontSize: "var(--tone-text-base)" }}
                    >
                      {msg.content}
                      {msg.status === "aborted" && !isMsgStreaming && (
                        <div
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-muted)]"
                        >
                          <span>{isZh ? "已中止生成" : "Generation stopped"}</span>
                        </div>
                      )}
                      {(msg.status === "error" || msg.error) && !isMsgStreaming && (
                        <div
                          role="alert"
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="mt-2 flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] px-3 py-2 text-[var(--tone-danger-ink)]"
                        >
                          <AlertCircle
                            size={14}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                            className="shrink-0"
                          />
                          <span className="min-w-0 flex-1 break-words">
                            {msg.error ??
                              (isZh ? "生成失败，请重试。" : "Generation failed. Please retry.")}
                          </span>
                        </div>
                      )}
                      <AnimatePresence initial={false}>
                        {isMsgStreaming && (
                          <motion.div
                            key="streaming-strip"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={resolveToneTransition(
                              { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                              motionMode
                            )}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="mt-2 flex flex-wrap items-center gap-2 text-[var(--tone-accent-ink)]"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <span
                                className={toneCn(
                                  "h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]",
                                  !reduced && "animate-pulse"
                                )}
                              />
                              <span className="tone-shimmer-text font-medium">
                                {isZh ? "正在生成…" : "Generating…"}
                              </span>
                            </span>
                            {onStop && (
                              <button
                                type="button"
                                onClick={() => {
                                  triggerToneHaptic("impact-light");
                                  triggerToneSound("tick");
                                  onStop();
                                }}
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                              >
                                <Square size={9} fill="currentColor" strokeWidth={0} />
                                <span>{resolvedStopLabel}</span>
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <AnimatePresence initial={false}>
                      {showFooter && (
                        <motion.div
                          key="thread-footer"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          className="mt-0.5 flex flex-wrap items-center gap-1.5"
                        >
                          {/* Message Version Branch Switcher */}
                          {msg.branch && msg.branch.total > 1 && (
                            <div
                              role="group"
                              aria-label={isZh ? "消息分支版本" : "Message branch versions"}
                              className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1"
                            >
                              <button
                                type="button"
                                disabled={msg.branch.current <= 1}
                                aria-label={isZh ? "上一版本" : "Previous branch"}
                                onClick={() => {
                                  if (!msg.branch || msg.branch.current <= 1) return;
                                  triggerToneHaptic("selection");
                                  triggerToneSound("tick");
                                  msg.branch.onPrev?.();
                                  msg.branch.onChange?.(msg.branch.current - 1);
                                }}
                                className="tone-focus inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronLeft
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>
                              <span
                                style={{
                                  fontFamily: "var(--tone-font-mono)",
                                  fontSize: "var(--tone-text-sm)",
                                }}
                                className="tone-tabular px-1 font-medium text-[var(--tone-ink-secondary)]"
                              >
                                {msg.branch.current} / {msg.branch.total}
                              </span>
                              <button
                                type="button"
                                disabled={msg.branch.current >= msg.branch.total}
                                aria-label={isZh ? "下一版本" : "Next branch"}
                                onClick={() => {
                                  if (!msg.branch || msg.branch.current >= msg.branch.total) return;
                                  triggerToneHaptic("selection");
                                  triggerToneSound("tick");
                                  msg.branch.onNext?.();
                                  msg.branch.onChange?.(msg.branch.current + 1);
                                }}
                                className="tone-focus inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronRight
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>
                            </div>
                          )}

                          {!isUser && !isMsgStreaming && (
                            <>
                              {msg.copyText && (
                                <ToneCopyButton
                                  value={msg.copyText}
                                  label={isZh ? "复制" : "Copy"}
                                  copiedLabel={isZh ? "已复制" : "Copied"}
                                  variant="ghost"
                                  size="sm"
                                />
                              )}

                              <button
                                type="button"
                                aria-pressed={fb === "up"}
                                aria-label={isZh ? "有帮助" : "Helpful"}
                                onClick={() => handleFeedbackToggle(msg, "up")}
                                className={toneCn(
                                  "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-colors duration-[var(--tone-dur-micro)]",
                                  fb === "up"
                                    ? "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
                                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                <ThumbsUp
                                  size={13}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>

                              <button
                                type="button"
                                aria-pressed={fb === "down"}
                                aria-label={isZh ? "无帮助" : "Not helpful"}
                                onClick={() => handleFeedbackToggle(msg, "down")}
                                className={toneCn(
                                  "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-colors duration-[var(--tone-dur-micro)]",
                                  fb === "down"
                                    ? "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                <ThumbsDown
                                  size={13}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>

                              {canRegenerate && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    triggerToneHaptic("selection");
                                    triggerToneSound("tick");
                                    msg.onRegenerate?.();
                                    onRegenerate?.(msg.id);
                                  }}
                                  style={{ fontSize: "var(--tone-text-sm)" }}
                                  className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                >
                                  <RotateCcw
                                    size={12}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                  />
                                  <span>{isZh ? "重新生成" : "Regenerate"}</span>
                                </button>
                              )}

                              {msg.actions}
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Overlay Glass Floating "Jump to Latest" Pill */}
      <AnimatePresence>
        {!isPinned && (
          <motion.div
            key="jump-to-latest"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: 8,
                    scale: 0.94,
                    transition: { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
            className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex justify-center px-4"
          >
            <ToneGlass
              preset="clear"
              interactive={!reduced}
              data-tone-glass-skip=""
              className="pointer-events-auto"
            >
              <button
                type="button"
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("pop");
                  scrollToBottom(true);
                }}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3.5 py-1.5 font-medium text-[var(--tone-ink)]"
              >
                {streaming && (
                  <span
                    className={toneCn(
                      "h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]",
                      !reduced && "animate-pulse"
                    )}
                  />
                )}
                <span>{isZh ? "回到底部" : "Jump to latest"}</span>
                <ArrowDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================================================
 * 4.9 ToneToolCallCard — Structured Heavy Tool Execution Card
 * ========================================================================== */

export type ToneToolCallKind = "terminal" | "sql" | "search" | "screenshot" | "generic";
export type ToneToolCallStatus =
  | "queued"
  | "running"
  | "awaiting_approval"
  | "success"
  | "error"
  | "cancelled";

export interface ToneToolSearchResult {
  title: string;
  url?: string;
  domain?: string;
  snippet?: string;
}

export interface ToneToolSqlResult {
  columns: ReadonlyArray<string>;
  rows: ReadonlyArray<ReadonlyArray<string | number | boolean | null>>;
  rowCount?: number;
}

export interface ToneToolCallCardProps {
  kind?: ToneToolCallKind;
  toolName: string;
  title?: string;
  status: ToneToolCallStatus;
  durationMs?: number;
  command?: string;
  logs?: string | ReadonlyArray<string>;
  exitCode?: number;
  query?: string;
  sqlResult?: ToneToolSqlResult;
  searchQuery?: string;
  searchResults?: ReadonlyArray<ToneToolSearchResult>;
  url?: string;
  imageSrc?: string;
  imageAlt?: string;
  viewportLabel?: string;
  input?: unknown;
  output?: unknown;
  error?: string;
  /** Optional approval prompt message rendered when `status === "awaiting_approval"` */
  approvalReason?: string;
  /** Approve execution when `status === "awaiting_approval"` */
  onApprove?: () => void;
  /** Reject execution when `status === "awaiting_approval"` */
  onReject?: () => void;
  /** Cancel/abort an active tool execution when `status === "running"` or `"queued"` */
  onCancel?: () => void;
  /** Retry a failed or cancelled tool execution */
  onRetry?: () => void;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  locale?: "zh" | "en";
  className?: string;
}

function formatToolDuration(ms?: number): string | null {
  if (ms === undefined || !Number.isFinite(ms)) return null;
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`;
  return `${Math.round(ms)}ms`;
}

export function ToneToolCallCard({
  kind = "generic",
  toolName,
  title,
  status,
  durationMs,
  command,
  logs,
  exitCode,
  query,
  sqlResult,
  searchQuery,
  searchResults,
  url,
  imageSrc,
  imageAlt,
  viewportLabel,
  input,
  output,
  error,
  approvalReason,
  onApprove,
  onReject,
  onCancel,
  onRetry,
  defaultExpanded = true,
  expanded: controlledExpanded,
  onExpandedChange,
  locale: localeProp,
  className = "",
}: ToneToolCallCardProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded);
  const [ioOpen, setIoOpen] = React.useState(false);

  const isExpanded = controlledExpanded ?? internalExpanded;
  const setExpanded = (next: boolean) => {
    if (controlledExpanded === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const normalizedLogs = React.useMemo<string>(() => {
    if (!logs) return "";
    return typeof logs === "string" ? logs : logs.join("\n");
  }, [logs]);

  const hasStructuredIO = input !== undefined || output !== undefined;
  const formattedDuration = formatToolDuration(durationMs);
  const safeScreenshotUrl = sanitizeAiSafeHref(url);

  const serializedIO = React.useMemo(() => {
    if (!ioOpen || !hasStructuredIO) return null;
    return {
      combined: safeAiJsonStringify({ input, output }),
      inputStr: input !== undefined ? safeAiJsonStringify(input) : null,
      outputStr: output !== undefined ? safeAiJsonStringify(output) : null,
    };
  }, [ioOpen, hasStructuredIO, input, output]);

  const kindIcon =
    kind === "terminal" ? (
      <Terminal size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "sql" ? (
      <Database size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "search" ? (
      <Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "screenshot" ? (
      <Globe size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : (
      <Wrench size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    );

  const statusDotColor: Record<ToneToolCallStatus, string> = {
    queued: "var(--tone-ink-faint)",
    running: "var(--tone-accent)",
    awaiting_approval: "var(--tone-warning)",
    success: "var(--tone-success)",
    error: "var(--tone-danger)",
    cancelled: "var(--tone-ink-muted)",
  };

  const statusLabel: Record<ToneToolCallStatus, string> = {
    queued: isZh ? "排队中" : "Queued",
    running: isZh ? "运行中" : "Running",
    awaiting_approval: isZh ? "待审批" : "Needs approval",
    success: isZh ? "完成" : "Done",
    error: isZh ? "失败" : "Error",
    cancelled: isZh ? "已中止" : "Cancelled",
  };

  return (
    <div
      data-tone-tool-call={kind}
      data-status={status}
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Header Row */}
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          setExpanded(!isExpanded);
        }}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={toneCn(
              "h-2 w-2 shrink-0 rounded-full",
              status === "running" && !reduced && "animate-pulse"
            )}
            style={{ backgroundColor: statusDotColor[status] }}
          />
          <span className="shrink-0 text-[var(--tone-ink-muted)]">{kindIcon}</span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-caption)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {toolName}
          </span>
          {title && (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="hidden truncate text-[var(--tone-ink-muted)] sm:inline"
            >
              {title}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ToneBadge
            variant="plain"
            tone={
              status === "success"
                ? "success"
                : status === "error"
                  ? "danger"
                  : status === "awaiting_approval"
                    ? "warning"
                    : status === "running"
                      ? "accent"
                      : "neutral"
            }
          >
            {statusLabel[status]}
          </ToneBadge>
          {formattedDuration && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular text-[var(--tone-ink-faint)]"
            >
              {formattedDuration}
            </span>
          )}
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
            className="text-[var(--tone-ink-faint)]"
          >
            <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </motion.span>
        </div>
      </button>

      <ToneCollapse open={isExpanded} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="space-y-3 p-3.5">
            {/* 1. Terminal View */}
            {kind === "terminal" && (
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
                  <code
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="truncate text-[var(--tone-ink)]"
                  >
                    <span className="mr-1.5 text-[var(--tone-ink-faint)] select-none">$</span>
                    {command ?? toolName}
                  </code>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {exitCode !== undefined && (
                      <ToneBadge
                        variant="soft"
                        tone={exitCode === 0 ? "success" : "danger"}
                        className="tone-tabular font-mono"
                      >
                        exit {exitCode}
                      </ToneBadge>
                    )}
                    {(normalizedLogs || command) && (
                      <ToneCopyButton
                        value={normalizedLogs || command || ""}
                        label={isZh ? "复制" : "Copy"}
                        copiedLabel={isZh ? "已复制" : "Copied"}
                        variant="ghost"
                        size="sm"
                      />
                    )}
                  </div>
                </div>
                {normalizedLogs && (
                  <pre
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="tone-scrollbar max-h-52 overflow-auto px-3 py-2.5 leading-5 whitespace-pre text-[var(--tone-ink-secondary)]"
                  >
                    {normalizedLogs}
                  </pre>
                )}
              </div>
            )}

            {/* 2. SQL View */}
            {kind === "sql" && (
              <div className="space-y-2.5">
                {query && (
                  <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                    <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1">
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="font-semibold text-[var(--tone-ink-faint)]"
                      >
                        SQL
                      </span>
                      <ToneCopyButton
                        value={query}
                        label={isZh ? "复制" : "Copy"}
                        copiedLabel={isZh ? "已复制" : "Copied"}
                        variant="ghost"
                        size="sm"
                      />
                    </div>
                    <pre
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-scrollbar max-h-36 overflow-auto px-3 py-2 text-[var(--tone-ink)]"
                    >
                      {query}
                    </pre>
                  </div>
                )}

                {sqlResult && sqlResult.columns.length > 0 && (
                  <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
                    <div className="tone-scrollbar max-h-52 overflow-auto">
                      <table className="w-full border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                            {sqlResult.columns.map((col, idx) => (
                              <th
                                key={idx}
                                style={{
                                  fontFamily: "var(--tone-font-mono)",
                                  fontSize: "var(--tone-text-sm)",
                                }}
                                className="px-3 py-1.5 font-semibold whitespace-nowrap text-[var(--tone-ink-secondary)]"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                          {sqlResult.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-[var(--tone-bg-hover)]">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  style={{
                                    fontFamily: "var(--tone-font-mono)",
                                    fontSize: "var(--tone-text-sm)",
                                  }}
                                  className="tone-tabular px-3 py-1.5 whitespace-nowrap text-[var(--tone-ink)]"
                                >
                                  {cell === null ? (
                                    <span className="text-[var(--tone-ink-faint)]">NULL</span>
                                  ) : (
                                    String(cell)
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular flex items-center justify-between border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 text-[var(--tone-ink-faint)]"
                    >
                      <span>
                        {isZh
                          ? `返回 ${sqlResult.rowCount ?? sqlResult.rows.length} 行`
                          : `${sqlResult.rowCount ?? sqlResult.rows.length} rows`}
                      </span>
                      <span>{sqlResult.columns.length} cols</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Web Search View */}
            {kind === "search" && (
              <div className="space-y-2">
                {searchQuery && (
                  <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="truncate font-medium text-[var(--tone-ink)]"
                    >
                      “{searchQuery}”
                    </span>
                    {searchResults && (
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? `${searchResults.length} 条结果` : `${searchResults.length} hits`}
                      </span>
                    )}
                  </div>
                )}
                {searchResults && searchResults.length > 0 && (
                  <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
                    {searchResults.map((res, idx) => {
                      const safeResUrl = sanitizeAiSafeHref(res.url);
                      return (
                        <div
                          key={idx}
                          className="space-y-0.5 px-3 py-2 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            {safeResUrl ? (
                              <a
                                href={safeResUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="tone-focus truncate font-semibold text-[var(--tone-accent-ink)] hover:underline"
                              >
                                {res.title}
                              </a>
                            ) : (
                              <span
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate font-semibold text-[var(--tone-ink)]"
                              >
                                {res.title}
                              </span>
                            )}
                            {safeResUrl && (
                              <ArrowUpRight
                                size={12}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                                className="shrink-0 text-[var(--tone-ink-faint)]"
                              />
                            )}
                          </div>
                          {res.domain && (
                            <div
                              style={{
                                fontFamily: "var(--tone-font-mono)",
                                fontSize: "var(--tone-text-sm)",
                              }}
                              className="truncate text-[var(--tone-ink-faint)]"
                            >
                              {res.domain}
                            </div>
                          )}
                          {res.snippet && (
                            <p
                              style={{ fontSize: "var(--tone-text-caption)" }}
                              className="line-clamp-2 text-[var(--tone-ink-muted)]"
                            >
                              {res.snippet}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 4. Browser Screenshot View */}
            {kind === "screenshot" && (
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                    </span>
                    <code
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="truncate text-[var(--tone-ink-secondary)]"
                    >
                      {url ?? "about:blank"}
                    </code>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {viewportLabel && (
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        {viewportLabel}
                      </span>
                    )}
                    {safeScreenshotUrl && (
                      <a
                        href={safeScreenshotUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={isZh ? "新窗口打开" : "Open URL"}
                        className="tone-focus rounded-[var(--tone-radius-sm)] p-0.5 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowUpRight
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </a>
                    )}
                  </div>
                </div>
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt ?? title ?? toolName}
                    className="max-h-72 w-full object-cover object-top"
                  />
                ) : (
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="flex h-32 items-center justify-center text-[var(--tone-ink-faint)]"
                  >
                    {isZh ? "等待浏览器截图帧…" : "Waiting for browser frame…"}
                  </div>
                )}
              </div>
            )}

            {/* Approval / Cancel / Retry Action Strip */}
            {status === "awaiting_approval" && (onApprove || onReject || approvalReason) && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] px-3 py-2">
                <span
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="min-w-0 flex-1 text-[var(--tone-warning-ink)]"
                >
                  {approvalReason ??
                    (isZh
                      ? "此工具调用需要人工确认后执行。"
                      : "This tool call requires approval before execution.")}
                </span>
                <div className="flex shrink-0 items-center gap-1.5">
                  {onReject && (
                    <ToneButton variant="outline" size="sm" onClick={onReject}>
                      {isZh ? "拒绝" : "Reject"}
                    </ToneButton>
                  )}
                  {onApprove && (
                    <ToneButton variant="primary" size="sm" onClick={onApprove}>
                      {isZh ? "批准执行" : "Approve"}
                    </ToneButton>
                  )}
                </div>
              </div>
            )}

            {((status === "running" || status === "queued") && onCancel) ||
            ((status === "error" || status === "cancelled") && onRetry) ? (
              <div className="flex flex-wrap items-center justify-end gap-2">
                {(status === "running" || status === "queued") && onCancel && (
                  <ToneButton variant="outline" size="sm" onClick={onCancel}>
                    <Square size={10} fill="currentColor" strokeWidth={0} />
                    <span>{isZh ? "中止调用" : "Cancel"}</span>
                  </ToneButton>
                )}
                {(status === "error" || status === "cancelled") && onRetry && (
                  <ToneButton variant="outline" size="sm" onClick={onRetry}>
                    <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "重试" : "Retry"}</span>
                  </ToneButton>
                )}
              </div>
            ) : null}

            {/* Error Banner */}
            {error && (
              <div
                style={{
                  fontFamily: "var(--tone-font-mono)",
                  fontSize: "var(--tone-text-sm)",
                  backgroundColor: "var(--tone-danger-soft)",
                  color: "var(--tone-danger-ink)",
                }}
                className="flex items-start gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] px-3 py-2"
              >
                <AlertCircle
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="mt-0.5 shrink-0"
                />
                <span className="break-words">{error}</span>
              </div>
            )}

            {/* Collapsible Structured Input / Output Payload (Lazy Serialization) */}
            {hasStructuredIO && (
              <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]">
                <div className="flex items-center justify-between px-3 py-1.5">
                  <button
                    type="button"
                    aria-expanded={ioOpen}
                    onClick={() => setIoOpen((v) => !v)}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-focus flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronRight
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className={toneCn(
                        "transition-transform duration-[var(--tone-dur-micro)]",
                        ioOpen && "rotate-90"
                      )}
                    />
                    <span>{isZh ? "入参 / 出参 (JSON)" : "Parameters / Output (JSON)"}</span>
                  </button>
                  {serializedIO && (
                    <ToneCopyButton
                      value={serializedIO.combined}
                      label={isZh ? "复制 JSON" : "Copy JSON"}
                      copiedLabel={isZh ? "已复制" : "Copied"}
                      variant="ghost"
                      size="sm"
                    />
                  )}
                </div>
                <ToneCollapse open={Boolean(serializedIO)} unmountOnExit>
                  {serializedIO && (
                    <div className="grid grid-cols-1 gap-2 border-t border-[var(--tone-border-subtle)] p-2.5 sm:grid-cols-2">
                      {serializedIO.inputStr !== null && (
                        <div className="space-y-1">
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="font-medium text-[var(--tone-ink-faint)]"
                          >
                            {isZh ? "输入" : "Input"}
                          </div>
                          <pre
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                          >
                            {serializedIO.inputStr}
                          </pre>
                        </div>
                      )}
                      {serializedIO.outputStr !== null && (
                        <div className="space-y-1">
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="font-medium text-[var(--tone-ink-faint)]"
                          >
                            {isZh ? "输出" : "Output"}
                          </div>
                          <pre
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                          >
                            {serializedIO.outputStr}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </ToneCollapse>
              </div>
            )}
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* ==========================================================================
 * 4.10 ToneContextTray — Context Budget & Provenance Management Tray
 * ========================================================================== */

export type ToneContextItemCategory = "system" | "file" | "history" | "tool";

export interface ToneContextItem {
  id: string;
  category: ToneContextItemCategory;
  label: string;
  detail?: string;
  tokens: number;
  enabled?: boolean;
  pinned?: boolean;
  priority?: "high" | "normal" | "low";
}

export interface ToneContextTrayProps {
  items: ReadonlyArray<ToneContextItem>;
  maxTokens: number;
  title?: string;
  onToggleItem?: (id: string, enabled: boolean) => void;
  onRemoveItem?: (id: string) => void;
  onCompact?: () => void;
  onPrune?: () => void;
  compacting?: boolean;
  surface?: "paper" | "glass";
  locale?: "zh" | "en";
  className?: string;
}

const CONTEXT_CATEGORY_COLORS: Record<ToneContextItemCategory, string> = {
  system: "var(--tone-chart-1)",
  file: "var(--tone-chart-4)",
  history: "var(--tone-chart-2)",
  tool: "var(--tone-chart-7)",
};

export function ToneContextTray({
  items,
  maxTokens,
  title,
  onToggleItem,
  onRemoveItem,
  onCompact,
  onPrune,
  compacting = false,
  surface = "paper",
  locale: localeProp,
  className = "",
}: ToneContextTrayProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [filter, setFilter] = React.useState<"all" | ToneContextItemCategory>("all");

  const categoryLabels: Record<ToneContextItemCategory, string> = {
    system: isZh ? "系统" : "System",
    file: isZh ? "文件" : "File",
    history: isZh ? "历史" : "History",
    tool: isZh ? "工具" : "Tool",
  };

  const summary = React.useMemo(() => {
    const byCategory: Record<ToneContextItemCategory, number> = {
      system: 0,
      file: 0,
      history: 0,
      tool: 0,
    };
    let activeTokens = 0;
    let lowPriorityCount = 0;
    for (const item of items) {
      const enabled = item.enabled !== false;
      if (enabled) {
        activeTokens += item.tokens;
        byCategory[item.category] += item.tokens;
        if (item.priority === "low" && !item.pinned) lowPriorityCount += 1;
      }
    }
    const pct = Math.max(
      0,
      Math.min(100, Math.round((activeTokens / Math.max(1, maxTokens)) * 100))
    );
    return { activeTokens, byCategory, pct, lowPriorityCount };
  }, [items, maxTokens]);

  const visibleItems = React.useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [items, filter]
  );

  const categories: ReadonlyArray<ToneContextItemCategory> = ["system", "file", "history", "tool"];

  const trayInner = (
    <div className="flex flex-col">
      {/* Header & Budget Bar */}
      <div className="space-y-3 border-b border-[var(--tone-border)] px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <h3
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "上下文预算与来源" : "Context Budget & Sources")}
            </h3>
          </div>
          <span
            style={{
              fontFamily: "var(--tone-font-mono)",
              fontSize: "var(--tone-text-sm)",
              color:
                summary.pct >= 85
                  ? "var(--tone-danger-ink)"
                  : summary.pct >= 68
                    ? "var(--tone-warning-ink)"
                    : "var(--tone-ink-secondary)",
            }}
            className="tone-tabular font-semibold"
          >
            {formatCompactTokens(summary.activeTokens)} / {formatCompactTokens(maxTokens)} (
            {summary.pct}%)
          </span>
        </div>

        {/* Multi-Category Segmented Proportion Bar (GPU-composited cumulative scaleX layers) */}
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          {(() => {
            let acc = 0;
            const layers = categories.map((cat) => {
              acc += Math.max(0, summary.byCategory[cat] / Math.max(1, maxTokens));
              return { cat, ratio: Math.min(1, acc) };
            });
            return layers.reverse().map((layer) => (
              <span
                key={layer.cat}
                style={{
                  transform: `scaleX(${layer.ratio})`,
                  transformOrigin: "left center",
                  backgroundColor: CONTEXT_CATEGORY_COLORS[layer.cat],
                }}
                className="absolute inset-0 transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
              />
            ));
          })()}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            style={{ fontSize: "var(--tone-text-sm)" }}
            className={toneCn(
              "tone-focus tone-tabular inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 font-medium transition-colors duration-[var(--tone-dur-micro)]",
              filter === "all"
                ? "border-[var(--tone-border-strong)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
            )}
          >
            <span>{isZh ? "全部" : "All"}</span>
            <span>{items.length}</span>
          </button>
          {categories.map((cat) => {
            const count = items.filter((it) => it.category === cat).length;
            if (count === 0) return null;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className={toneCn(
                  "tone-focus tone-tabular inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  active
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[cat] }}
                />
                <span>{categoryLabels[cat]}</span>
                <span className="text-[var(--tone-ink-faint)]">
                  {formatCompactTokens(summary.byCategory[cat])}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Item List */}
      <div className="tone-scrollbar max-h-72 divide-y divide-[var(--tone-border-subtle)] overflow-y-auto px-2 py-1">
        {visibleItems.length === 0 ? (
          <div
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="py-8 text-center text-[var(--tone-ink-faint)]"
          >
            {isZh ? "当前分类暂无上下文条目" : "No context items in this category"}
          </div>
        ) : (
          visibleItems.map((item) => {
            const isEnabled = item.enabled !== false;
            const sharePct = Math.min(
              100,
              Math.max(2, Math.round((item.tokens / Math.max(1, maxTokens)) * 100))
            );
            return (
              <div
                key={item.id}
                data-tone-glass-item=""
                className={toneCn(
                  "group flex items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2 py-2 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]",
                  !isEnabled && "opacity-50"
                )}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  {onToggleItem ? (
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isEnabled}
                      aria-label={
                        isEnabled
                          ? isZh
                            ? `停用 ${item.label}`
                            : `Disable ${item.label}`
                          : isZh
                            ? `启用 ${item.label}`
                            : `Enable ${item.label}`
                      }
                      onClick={() => {
                        triggerToneHaptic("selection");
                        triggerToneSound("tick");
                        onToggleItem(item.id, !isEnabled);
                      }}
                      className="tone-focus mt-0.5 flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border transition-colors duration-[var(--tone-dur-micro)]"
                      style={{
                        borderColor: isEnabled
                          ? "var(--tone-primary)"
                          : "var(--tone-border-strong)",
                        backgroundColor: isEnabled ? "var(--tone-primary)" : "transparent",
                      }}
                    >
                      {isEnabled && (
                        <Check
                          size={10}
                          strokeWidth={2.2}
                          absoluteStrokeWidth
                          className="text-[var(--tone-ink-on-primary)]"
                        />
                      )}
                    </button>
                  ) : (
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[item.category] }}
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[item.category] }}
                      />
                      <span
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className={toneCn(
                          "truncate font-medium text-[var(--tone-ink)]",
                          !isEnabled && "line-through"
                        )}
                      >
                        {item.label}
                      </span>
                      {item.pinned && (
                        <Pin
                          size={11}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="shrink-0 text-[var(--tone-ink-faint)]"
                        />
                      )}
                      {item.priority === "low" && (
                        <ToneBadge variant="outline" tone="neutral">
                          {isZh ? "低优" : "Low"}
                        </ToneBadge>
                      )}
                    </div>
                    {item.detail && (
                      <div
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="mt-0.5 truncate text-[var(--tone-ink-faint)]"
                      >
                        {item.detail}
                      </div>
                    )}
                    <div className="mt-1.5 h-1 w-24 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                      <div
                        style={{
                          transform: `scaleX(${sharePct / 100})`,
                          transformOrigin: "left center",
                          backgroundColor: CONTEXT_CATEGORY_COLORS[item.category],
                        }}
                        className="h-full w-full rounded-full transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="tone-tabular font-medium text-[var(--tone-ink-secondary)]"
                  >
                    {formatCompactTokens(item.tokens)}
                  </span>
                  {onRemoveItem && !item.pinned && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除 ${item.label}` : `Remove ${item.label}`}
                      onClick={() => {
                        triggerToneHaptic("impact-light");
                        triggerToneSound("tick");
                        onRemoveItem(item.id);
                      }}
                      className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-danger-soft)] hover:text-[var(--tone-danger-ink)]"
                    >
                      <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Actions: Compact & Prune */}
      {(onCompact || onPrune) && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
          {onPrune ? (
            <ToneButton
              variant="outline"
              size="sm"
              onClick={() => {
                triggerToneHaptic("impact-light");
                triggerToneSound("tick");
                onPrune();
              }}
            >
              <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>
                {isZh
                  ? summary.lowPriorityCount > 0
                    ? `清理低优先级 (${summary.lowPriorityCount})`
                    : "清理低优先级"
                  : summary.lowPriorityCount > 0
                    ? `Prune low-priority (${summary.lowPriorityCount})`
                    : "Prune low-priority"}
              </span>
            </ToneButton>
          ) : (
            <span />
          )}

          {onCompact && (
            <ToneButton
              variant="primary"
              size="sm"
              loading={compacting}
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("confirm");
                onCompact();
              }}
            >
              <Scissors size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "压缩上下文" : "Compact context"}</span>
            </ToneButton>
          )}
        </div>
      )}
    </div>
  );

  if (surface === "glass") {
    return (
      <ToneGlass
        preset="dialog"
        data-tone-glass-skip=""
        data-tone-context-tray="true"
        className={toneCn("rounded-[var(--tone-radius-xl)]", className)}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)]">{trayInner}</div>
      </ToneGlass>
    );
  }

  return (
    <div
      data-tone-context-tray="true"
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {trayInner}
    </div>
  );
}

/* ==========================================================================
 * 4.11 ToneAgentGraph — Multi-Agent Parallel DAG Execution Topology
 * ========================================================================== */

export interface ToneAgentGraphNode {
  id: string;
  name: string;
  role?: string;
  status: "queued" | "running" | "done" | "error";
  /** Optional explicit column layer; auto-computed via topological BFS when omitted */
  layer?: number;
  durationMs?: number;
  tokens?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
}

export interface ToneAgentGraphEdge {
  id?: string;
  from: string;
  to: string;
  label?: string;
  critical?: boolean;
  retry?: boolean;
}

export interface ToneAgentGraphProps {
  nodes: ReadonlyArray<ToneAgentGraphNode>;
  edges: ReadonlyArray<ToneAgentGraphEdge>;
  title?: string;
  selectedNodeId?: string | null;
  onSelectNode?: (node: ToneAgentGraphNode | null) => void;
  defaultZoom?: number;
  /** Optional canvas height in px (auto-derived from DAG layout when omitted). */
  height?: number;
  /** Allow dragging agent nodes interactively across the canvas (default `true`). */
  draggable?: boolean;
  /** Show an opt-in Tone-themed React Flow minimap in the corner (default `false`). */
  showMiniMap?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

const DAG_NODE_W = 192;
const DAG_NODE_H = 74;
const DAG_COL_GAP = 78;
const DAG_ROW_GAP = 22;
const DAG_PAD_X = 24;
const DAG_PAD_Y = 24;

interface DagNodePosition {
  node: ToneAgentGraphNode;
  layer: number;
  x: number;
  y: number;
}

function computeDagLayout(
  nodes: ReadonlyArray<ToneAgentGraphNode>,
  edges: ReadonlyArray<ToneAgentGraphEdge>
): {
  positions: Map<string, DagNodePosition>;
  width: number;
  height: number;
} {
  const nodeMap = new Map<string, ToneAgentGraphNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));

  const inDegree = new Map<string, number>();
  const outgoing = new Map<string, string[]>();
  nodes.forEach((n) => {
    inDegree.set(n.id, 0);
    outgoing.set(n.id, []);
  });

  // Ignore retry back-edges during topological layering
  for (const edge of edges) {
    if (edge.retry) continue;
    if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to) || edge.from === edge.to) continue;
    outgoing.get(edge.from)!.push(edge.to);
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const computedLayer = new Map<string, number>();
  const queue: string[] = [];
  for (const n of nodes) {
    if ((inDegree.get(n.id) ?? 0) === 0) {
      queue.push(n.id);
      computedLayer.set(n.id, n.layer ?? 0);
    }
  }

  const visited = new Set<string>();
  while (queue.length > 0) {
    const cur = queue.shift()!;
    visited.add(cur);
    const curLayer = computedLayer.get(cur) ?? 0;
    for (const next of outgoing.get(cur) ?? []) {
      const nextNode = nodeMap.get(next);
      const candidate = nextNode?.layer !== undefined ? nextNode.layer : curLayer + 1;
      computedLayer.set(next, Math.max(computedLayer.get(next) ?? 0, candidate));
      const rem = (inDegree.get(next) ?? 1) - 1;
      inDegree.set(next, rem);
      if (rem === 0) queue.push(next);
    }
  }

  // Fallback for any nodes left in a non-retry cycle
  for (const n of nodes) {
    if (!visited.has(n.id)) {
      computedLayer.set(n.id, n.layer ?? 0);
    }
    if (n.layer !== undefined) {
      computedLayer.set(n.id, n.layer);
    }
  }

  const columns = new Map<number, ToneAgentGraphNode[]>();
  let maxLayer = 0;
  for (const n of nodes) {
    const layer = Math.max(0, computedLayer.get(n.id) ?? 0);
    maxLayer = Math.max(maxLayer, layer);
    const col = columns.get(layer) ?? [];
    col.push(n);
    columns.set(layer, col);
  }

  let maxColSize = 1;
  columns.forEach((col) => {
    maxColSize = Math.max(maxColSize, col.length);
  });

  const totalContentH = maxColSize * DAG_NODE_H + Math.max(0, maxColSize - 1) * DAG_ROW_GAP;
  const positions = new Map<string, DagNodePosition>();

  for (let layer = 0; layer <= maxLayer; layer += 1) {
    const col = columns.get(layer) ?? [];
    const colH = col.length * DAG_NODE_H + Math.max(0, col.length - 1) * DAG_ROW_GAP;
    const offsetY = Math.round((totalContentH - colH) / 2);
    const x = DAG_PAD_X + layer * (DAG_NODE_W + DAG_COL_GAP);
    col.forEach((node, rowIdx) => {
      const y = DAG_PAD_Y + offsetY + rowIdx * (DAG_NODE_H + DAG_ROW_GAP);
      positions.set(node.id, { node, layer, x, y });
    });
  }

  const width = Math.max(
    360,
    DAG_PAD_X * 2 + (maxLayer + 1) * DAG_NODE_W + Math.max(0, maxLayer) * DAG_COL_GAP
  );
  const height = Math.max(150, DAG_PAD_Y * 2 + totalContentH);
  return { positions, width, height };
}

const AGENT_GRAPH_STATUS_DOT_COLOR: Record<ToneAgentGraphNode["status"], string> = {
  queued: "var(--tone-ink-faint)",
  running: "var(--tone-accent)",
  done: "var(--tone-success)",
  error: "var(--tone-danger)",
};

const AGENT_GRAPH_STATUS_BADGE_TONE: Record<
  ToneAgentGraphNode["status"],
  "neutral" | "accent" | "success" | "danger"
> = {
  queued: "neutral",
  running: "accent",
  done: "success",
  error: "danger",
};

interface ToneAgentFlowNodeData extends Record<string, unknown> {
  agentNode: ToneAgentGraphNode;
  isSelected: boolean;
  reduced: boolean;
  onSelect: (node: ToneAgentGraphNode) => void;
}

type ToneAgentFlowNodeType = FlowNode<ToneAgentFlowNodeData, "toneAgent">;

function ToneAgentFlowNodeCard({ data }: FlowNodeProps<ToneAgentFlowNodeType>) {
  const { agentNode, isSelected, reduced, onSelect } = data;
  const dur = formatToolDuration(agentNode.durationMs);

  return (
    <div style={{ width: DAG_NODE_W, height: DAG_NODE_H }} className="relative">
      <Handle
        type="target"
        position={Position.Left}
        style={{
          width: 7,
          height: 7,
          border: "1.5px solid var(--tone-border-strong)",
          background: "var(--tone-bg-surface)",
        }}
      />
      <button
        type="button"
        onClick={() => onSelect(agentNode)}
        style={{
          width: DAG_NODE_W,
          height: DAG_NODE_H,
          borderColor: isSelected
            ? "var(--tone-accent)"
            : agentNode.status === "error"
              ? "var(--tone-danger-border)"
              : "var(--tone-border)",
        }}
        className={toneCn(
          "tone-focus flex cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg-surface)] px-3 py-2 text-left transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)]",
          isSelected ? "shadow-[var(--tone-shadow-sm)]" : "shadow-[var(--tone-shadow-xs)]"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              className={toneCn(
                "h-2 w-2 shrink-0 rounded-full",
                agentNode.status === "running" && !reduced && "animate-pulse"
              )}
              style={{ backgroundColor: AGENT_GRAPH_STATUS_DOT_COLOR[agentNode.status] }}
            />
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {agentNode.name}
            </span>
          </div>
          {agentNode.role && (
            <span
              style={{
                fontFamily: "var(--tone-font-mono)",
                fontSize: "var(--tone-text-sm)",
              }}
              className="inline-block max-w-[68px] shrink-0 truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
            >
              {agentNode.role}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: "var(--tone-font-mono)",
            fontSize: "var(--tone-text-sm)",
          }}
          className="tone-tabular flex items-center justify-between gap-2 text-[var(--tone-ink-faint)]"
        >
          <span>{dur ?? agentNode.status}</span>
          {agentNode.tokens !== undefined && (
            <span>{formatCompactTokens(agentNode.tokens)} tok</span>
          )}
        </div>
      </button>
      <Handle
        type="source"
        position={Position.Right}
        style={{
          width: 7,
          height: 7,
          border: "1.5px solid var(--tone-border-strong)",
          background: "var(--tone-bg-surface)",
        }}
      />
    </div>
  );
}

const TONE_AGENT_NODE_TYPES = {
  toneAgent: ToneAgentFlowNodeCard,
};

interface ToneFlowViewportController {
  zoomTo: (zoom: number, options?: { duration?: number }) => Promise<boolean> | void;
  setViewport: (
    viewport: { x: number; y: number; zoom: number },
    options?: { duration?: number }
  ) => Promise<boolean> | void;
}

export function ToneAgentGraph({
  nodes,
  edges,
  title,
  selectedNodeId: controlledSelected,
  onSelectNode,
  defaultZoom = 1,
  height: heightProp,
  draggable = true,
  showMiniMap = false,
  locale: localeProp,
  className = "",
}: ToneAgentGraphProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(null);
  const clampedInitialZoom = Math.max(0.6, Math.min(1.4, defaultZoom));
  const [zoom, setZoom] = React.useState<number>(clampedInitialZoom);
  const flowInstanceRef = React.useRef<ToneFlowViewportController | null>(null);

  const selectedId = controlledSelected !== undefined ? controlledSelected : internalSelectedId;
  const selectedNode = React.useMemo(
    () => (selectedId ? (nodes.find((n) => n.id === selectedId) ?? null) : null),
    [nodes, selectedId]
  );

  const layout = React.useMemo(() => computeDagLayout(nodes, edges), [nodes, edges]);

  const handleSelect = React.useCallback(
    (node: ToneAgentGraphNode) => {
      const next = selectedId === node.id ? null : node;
      if (controlledSelected === undefined) setInternalSelectedId(next?.id ?? null);
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      onSelectNode?.(next);
    },
    [selectedId, controlledSelected, onSelectNode]
  );

  const computedFlowNodes = React.useMemo<ToneAgentFlowNodeType[]>(() => {
    const out: ToneAgentFlowNodeType[] = [];
    for (const node of nodes) {
      const pos = layout.positions.get(node.id);
      if (!pos) continue;
      out.push({
        id: node.id,
        type: "toneAgent",
        position: { x: pos.x, y: pos.y },
        width: DAG_NODE_W,
        height: DAG_NODE_H,
        draggable,
        selected: selectedId === node.id,
        data: {
          agentNode: node,
          isSelected: selectedId === node.id,
          reduced,
          onSelect: handleSelect,
        },
      });
    }
    return out;
  }, [nodes, layout, draggable, selectedId, reduced, handleSelect]);

  const computedFlowEdges = React.useMemo<FlowEdge[]>(() => {
    const out: FlowEdge[] = [];
    edges.forEach((edge, idx) => {
      const src = layout.positions.get(edge.from);
      const dst = layout.positions.get(edge.to);
      if (!src || !dst) return;
      const isRetry = Boolean(edge.retry);
      const isActive =
        Boolean(edge.critical) || (src.node.status === "done" && dst.node.status === "running");
      const strokeColor = isRetry
        ? "var(--tone-warning)"
        : isActive
          ? "var(--tone-accent)"
          : "var(--tone-border-strong)";

      out.push({
        id: edge.id ?? `${edge.from}-${edge.to}-${idx}`,
        source: edge.from,
        target: edge.to,
        type: "default",
        animated: (isActive || isRetry) && !reduced,
        label: edge.label,
        labelStyle: {
          fill: "var(--tone-ink-muted)",
          fontSize: 13,
          fontFamily: "var(--tone-font-mono)",
        },
        labelBgStyle: {
          fill: "var(--tone-bg-surface)",
          stroke: "var(--tone-border)",
          strokeWidth: 1,
        },
        labelBgPadding: [6, 3],
        labelBgBorderRadius: 9,
        style: {
          stroke: strokeColor,
          strokeWidth: isActive ? 2 : 1.5,
          strokeDasharray: isRetry ? "4 4" : undefined,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
          width: 14,
          height: 14,
        },
      });
    });
    return out;
  }, [edges, layout, reduced]);

  const [flowNodes, setFlowNodes, onNodesChange] =
    useNodesState<ToneAgentFlowNodeType>(computedFlowNodes);
  const [flowEdges, setFlowEdges, onEdgesChange] = useEdgesState<FlowEdge>(computedFlowEdges);

  React.useEffect(() => {
    setFlowNodes((prev) => {
      const prevPosMap = new Map(prev.map((n) => [n.id, n.position]));
      return computedFlowNodes.map((n) => ({
        ...n,
        position: prevPosMap.get(n.id) ?? n.position,
      }));
    });
  }, [computedFlowNodes, setFlowNodes]);

  React.useEffect(() => {
    setFlowEdges(computedFlowEdges);
  }, [computedFlowEdges, setFlowEdges]);

  const adjustZoom = (delta: number) => {
    const next = Math.max(0.6, Math.min(1.4, Math.round((zoom + delta) * 100) / 100));
    setZoom(next);
    void flowInstanceRef.current?.zoomTo(next, { duration: reduced ? 0 : 160 });
  };

  const resetZoom = () => {
    setZoom(1);
    void flowInstanceRef.current?.setViewport(
      { x: 0, y: 0, zoom: 1 },
      { duration: reduced ? 0 : 180 }
    );
  };

  const canvasHeight = heightProp ?? Math.max(220, Math.min(440, layout.height + 24));

  return (
    <div
      data-tone-agent-graph="true"
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Top Toolbar with Zoom Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Sparkles
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {title ?? (isZh ? "Multi-Agent DAG 执行拓扑" : "Multi-Agent Execution DAG")}
          </span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
          >
            {nodes.length} {isZh ? "节点" : "nodes"}
          </span>
        </div>

        <div
          role="group"
          aria-label={isZh ? "拓扑缩放控制" : "Graph zoom controls"}
          className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5"
        >
          <button
            type="button"
            onClick={() => adjustZoom(-0.15)}
            disabled={zoom <= 0.6}
            aria-label={isZh ? "缩小" : "Zoom out"}
            className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-focus tone-tabular h-6 min-w-[44px] cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(0.15)}
            disabled={zoom >= 1.4}
            aria-label={isZh ? "放大" : "Zoom in"}
            className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Plus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>
      </div>

      {/* Interactive React Flow DAG Canvas */}
      <div
        style={{ height: canvasHeight }}
        className="relative w-full bg-[var(--tone-bg-recessed)]"
      >
        <ReactFlow<ToneAgentFlowNodeType, FlowEdge>
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={TONE_AGENT_NODE_TYPES}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onInit={(inst) => {
            flowInstanceRef.current = inst;
          }}
          onMoveEnd={(_evt, viewport) => {
            setZoom(Math.max(0.6, Math.min(1.4, Math.round(viewport.zoom * 100) / 100)));
          }}
          defaultViewport={{ x: 0, y: 0, zoom: clampedInitialZoom }}
          minZoom={0.6}
          maxZoom={1.4}
          width={layout.width}
          height={canvasHeight}
          nodesDraggable={draggable}
          nodesConnectable={false}
          elementsSelectable
          panOnDrag
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1}
            color="var(--tone-border)"
          />
          {showMiniMap && (
            <MiniMap
              pannable
              zoomable
              style={{
                backgroundColor: "var(--tone-bg-surface)",
                border: "1px solid var(--tone-border)",
                borderRadius: "var(--tone-radius-md)",
              }}
              nodeColor="var(--tone-border-strong)"
              maskColor="color-mix(in srgb, var(--tone-bg-recessed) 65%, transparent)"
            />
          )}
        </ReactFlow>
      </div>

      {/* Selected Node Inspector Drawer */}
      <ToneCollapse open={Boolean(selectedNode)} unmountOnExit>
        {selectedNode && (
          <div className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <div className="space-y-2.5 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="truncate font-semibold text-[var(--tone-ink)]"
                  >
                    {selectedNode.name}
                  </span>
                  {selectedNode.role && <ToneBadge tone="outline">{selectedNode.role}</ToneBadge>}
                  <ToneBadge
                    variant="soft"
                    tone={AGENT_GRAPH_STATUS_BADGE_TONE[selectedNode.status]}
                    dot
                  >
                    {selectedNode.status}
                  </ToneBadge>
                </div>

                <div className="flex items-center gap-1.5">
                  <ToneCopyButton
                    value={safeAiJsonStringify({
                      id: selectedNode.id,
                      name: selectedNode.name,
                      status: selectedNode.status,
                      input: selectedNode.input,
                      output: selectedNode.output,
                      error: selectedNode.error,
                    })}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                  <button
                    type="button"
                    aria-label={isZh ? "关闭检查器" : "Close inspector"}
                    onClick={() => handleSelect(selectedNode)}
                    className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </div>
              </div>

              {(selectedNode.input !== undefined || selectedNode.output !== undefined) && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedNode.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输入" : "Input"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(selectedNode.input)}
                      </pre>
                    </div>
                  )}
                  {selectedNode.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输出" : "Output"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(selectedNode.output)}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {selectedNode.error && (
                <div
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    fontSize: "var(--tone-text-sm)",
                    color: "var(--tone-danger-ink)",
                    backgroundColor: "var(--tone-danger-soft)",
                  }}
                  className="rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] px-2.5 py-1.5"
                >
                  {selectedNode.error}
                </div>
              )}
            </div>
          </div>
        )}
      </ToneCollapse>
    </div>
  );
}
