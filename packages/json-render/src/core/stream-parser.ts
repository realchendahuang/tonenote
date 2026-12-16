/**
 * True incremental streaming parser for Tone GenUI (`@tone-ui/json-render`).
 *
 * Capabilities:
 * - Line-buffered ingestion supporting arbitrary chunk boundaries (including 1-char splits & split CRLF).
 * - Pure RFC 6902 JSONL patch streams, full JSON specs (single-line or pretty-printed),
 *   and mixed Markdown + fenced ` ```tone-ui ` / ` ```json-patch ` / ` ```jsonl ` streams.
 * - Single-line error isolation: malformed lines record structured diagnostics without aborting the stream.
 * - Strict streaming convergence: final snapshot is 100% identical regardless of chunking.
 * - `consumeToneSpecReadableStream` Web Streams / AsyncIterable adapter with observability telemetry.
 */

import { countSpecComponentUsage } from "./events.ts";
import {
  applySpecPatch,
  applySpecPatches,
  isToneSpecDocument,
  isToneSpecPatch,
  sanitizePlainValue,
} from "./spec-engine.ts";
import type {
  ToneGenUIEventBus,
  ToneMarkdownStreamSegment,
  ToneSpec,
  ToneSpecPatch,
  ToneSpecStreamSegment,
  ToneStreamDiagnostic,
  ToneStreamFormat,
  ToneStreamSegment,
  ToneStreamSnapshot,
} from "./types.ts";

export const DEFAULT_TONE_FENCE_TAGS: readonly string[] = [
  "tone-ui",
  "json-patch",
  "jsonl",
  "tone-spec",
];

export const DEFAULT_MAX_STREAM_BUFFER_BYTES = 2 * 1024 * 1024;

export interface ToneStreamParserOptions {
  readonly initialSpec?: ToneSpec;
  readonly format?: ToneStreamFormat;
  readonly fenceTags?: readonly string[];
  readonly eventBus?: ToneGenUIEventBus;
  readonly streamId?: string;
  readonly now?: () => number;
  /** Maximum buffered bytes allowed for an unterminated line or multi-line JSON block (default: 2 MiB). */
  readonly maxBufferBytes?: number;
}

export interface ToneStreamParser {
  push(chunk: string): ToneStreamSnapshot;
  end(): ToneStreamSnapshot;
  applyPatch(patch: ToneSpecPatch): ToneStreamSnapshot;
  applyPatches(patches: readonly ToneSpecPatch[]): ToneStreamSnapshot;
  reset(nextInitialSpec?: ToneSpec): ToneStreamSnapshot;
  getSnapshot(): ToneStreamSnapshot;
  subscribe(listener: (snapshot: ToneStreamSnapshot) => void): () => void;
}

export interface ConsumeToneStreamOptions extends ToneStreamParserOptions {
  readonly onUpdate?: (snapshot: ToneStreamSnapshot) => void;
  readonly signal?: AbortSignal;
}

function createEmptySpec(): ToneSpec {
  return { root: "", elements: {} };
}

function cloneInitialSpec(spec?: ToneSpec): ToneSpec {
  if (!spec) return createEmptySpec();
  return sanitizePlainValue(spec) as ToneSpec;
}

function scanJsonBalance(
  text: string,
  initialDepth = 0,
  initialInString = false,
  initialEscaped = false
): { readonly depth: number; readonly inString: boolean; readonly escaped: boolean } {
  let depth = initialDepth;
  let inString = initialInString;
  let escaped = initialEscaped;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i]!;
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === "\\") {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
    } else if (ch === "{" || ch === "[") {
      depth += 1;
    } else if (ch === "}" || ch === "]") {
      depth -= 1;
    }
  }

  return { depth, inString, escaped };
}

const LIKELY_PATCH_LINE_RE = /^\{\s*"op"\s*:/;
const FENCE_OPEN_RE = /^`{3,}\s*([^\s`]*)\s*$/;
const FENCE_CLOSE_RE = /^`{3,}\s*$/;

let streamCounter = 0;
function nextStreamId(): string {
  streamCounter += 1;
  return `tone-stream-${streamCounter}`;
}

export function createToneStreamParser(options?: ToneStreamParserOptions): ToneStreamParser {
  const configuredFormat: ToneStreamFormat = options?.format ?? "auto";
  const fenceTagSet = new Set(
    (options?.fenceTags ?? DEFAULT_TONE_FENCE_TAGS).map((t) => t.toLowerCase())
  );
  const eventBus = options?.eventBus;
  const now = options?.now ?? (() => Date.now());
  const baseInitialSpec = options?.initialSpec;
  const maxBufferBytes =
    typeof options?.maxBufferBytes === "number" &&
    Number.isFinite(options.maxBufferBytes) &&
    options.maxBufferBytes > 0
      ? Math.floor(options.maxBufferBytes)
      : DEFAULT_MAX_STREAM_BUFFER_BYTES;

  const listeners = new Set<(snapshot: ToneStreamSnapshot) => void>();

  let streamId = options?.streamId ?? nextStreamId();
  let startedAt: number | null = null;
  let ttftMs: number | null = null;
  let totalBytes = 0;
  let chunkCount = 0;
  let lineCount = 0;

  let currentSpec: ToneSpec = cloneInitialSpec(baseInitialSpec);
  let hasSpec = Boolean(
    baseInitialSpec && (baseInitialSpec.root || Object.keys(baseInitialSpec.elements).length > 0)
  );
  let allPatches: ToneSpecPatch[] = [];
  let diagnostics: ToneStreamDiagnostic[] = [];
  let segments: ToneStreamSegment[] = [];

  let isStreaming = false;
  let isSettled = false;

  let detectedMode: "undecided" | "jsonl" | "json" | "mixed" =
    configuredFormat === "auto" ? "undecided" : configuredFormat;

  // Line buffering state (chunked array to avoid O(N^2) concatenation on 1-char streams)
  let pendingChunks: string[] = [];
  let pendingBytes = 0;
  let pendingOverflowed = false;
  let inSpecFence = false;
  let inForeignFence = false;
  let activeFenceTag: string | undefined;
  let activeSpecSegmentIndex = -1;
  let activeSpecBlockPatchCount = 0;
  let segmentCounter = 0;

  // Multi-line JSON accumulator (line array + byte counter to avoid O(N^2) string copies)
  let multiLineJsonLines: string[] = [];
  let multiLineJsonBytes = 0;
  let multiLineStartLine = 0;
  let multiLineDepth = 0;
  let multiLineInString = false;
  let multiLineEscaped = false;

  const getPendingRaw = (): string => {
    if (pendingChunks.length === 0) return "";
    if (pendingChunks.length === 1) return pendingChunks[0]!;
    const joined = pendingChunks.join("");
    pendingChunks = [joined];
    return joined;
  };

  const setPendingRaw = (value: string): void => {
    if (value.length === 0) {
      pendingChunks = [];
      pendingBytes = 0;
      return;
    }
    pendingChunks = [value];
    pendingBytes = value.length;
  };

  const resetMultiLineBuffer = (): void => {
    multiLineJsonLines = [];
    multiLineJsonBytes = 0;
    multiLineStartLine = 0;
    multiLineDepth = 0;
    multiLineInString = false;
    multiLineEscaped = false;
  };

  // Markdown lines buffered before deciding mode
  let leadingBlankLines: string[] = [];

  let cachedSnapshot: ToneStreamSnapshot | null = null;

  const invalidateSnapshot = (): void => {
    cachedSnapshot = null;
  };

  const appendMarkdownLine = (line: string): void => {
    const last = segments[segments.length - 1];
    if (last && last.kind === "markdown") {
      segments[segments.length - 1] = {
        ...last,
        text: `${last.text}\n${line}`,
      };
    } else {
      segmentCounter += 1;
      const seg: ToneMarkdownStreamSegment = {
        kind: "markdown",
        id: `md-${segmentCounter}`,
        text: line,
      };
      segments.push(seg);
    }
  };

  const ensureActiveSpecSegment = (fenceTag?: string): number => {
    if (activeSpecSegmentIndex >= 0 && segments[activeSpecSegmentIndex]?.kind === "spec") {
      return activeSpecSegmentIndex;
    }
    segmentCounter += 1;
    const isFirstSpecBlock = !segments.some((s) => s.kind === "spec");
    const segSpec = isFirstSpecBlock ? currentSpec : createEmptySpec();
    const seg: ToneSpecStreamSegment = {
      kind: "spec",
      id: `spec-${segmentCounter}`,
      ...(fenceTag ? { fenceTag } : {}),
      spec: segSpec,
      patches: [],
      isComplete: false,
    };
    segments.push(seg);
    activeSpecSegmentIndex = segments.length - 1;
    activeSpecBlockPatchCount = 0;
    return activeSpecSegmentIndex;
  };

  const updateActiveSpecSegment = (
    nextSpec: ToneSpec,
    addedPatches: readonly ToneSpecPatch[],
    markComplete?: boolean
  ): void => {
    const idx = ensureActiveSpecSegment(activeFenceTag);
    const existing = segments[idx] as ToneSpecStreamSegment;
    segments[idx] = {
      ...existing,
      spec: nextSpec,
      patches: addedPatches.length > 0 ? [...existing.patches, ...addedPatches] : existing.patches,
      isComplete: markComplete ?? existing.isComplete,
    };
  };

  const applyParsedPayload = (parsed: unknown, lineNumber: number, raw: string): void => {
    const segIdx = ensureActiveSpecSegment(activeFenceTag);
    const seg = segments[segIdx] as ToneSpecStreamSegment;
    let workingSpec = seg.spec;
    const appliedPatches: ToneSpecPatch[] = [];

    if (isToneSpecPatch(parsed)) {
      try {
        workingSpec = applySpecPatch(workingSpec, parsed);
        appliedPatches.push(parsed);
        allPatches.push(parsed);
        currentSpec = workingSpec;
        hasSpec = true;
        activeSpecBlockPatchCount += 1;
        updateActiveSpecSegment(workingSpec, appliedPatches);
      } catch (err) {
        diagnostics.push({
          code: "PATCH_APPLY_ERROR",
          message: err instanceof Error ? err.message : "Failed to apply JSON Patch.",
          line: lineNumber,
          raw,
        });
      }
      return;
    }

    if (isToneSpecDocument(parsed)) {
      try {
        workingSpec = sanitizePlainValue(parsed) as ToneSpec;
        currentSpec = workingSpec;
        hasSpec = true;
        updateActiveSpecSegment(workingSpec, []);
      } catch (err) {
        diagnostics.push({
          code: "INVALID_SPEC",
          message: err instanceof Error ? err.message : "Failed to sanitize ToneSpec document.",
          line: lineNumber,
          raw,
        });
      }
      return;
    }

    if (Array.isArray(parsed)) {
      let anyValid = false;
      for (const entry of parsed) {
        if (!isToneSpecPatch(entry)) {
          diagnostics.push({
            code: "INVALID_PATCH",
            message: "Array entry is not a valid RFC 6902 JSON Patch operation.",
            line: lineNumber,
            raw,
          });
          continue;
        }
        try {
          workingSpec = applySpecPatch(workingSpec, entry);
          appliedPatches.push(entry);
          allPatches.push(entry);
          anyValid = true;
        } catch (err) {
          diagnostics.push({
            code: "PATCH_APPLY_ERROR",
            message: err instanceof Error ? err.message : "Failed to apply JSON Patch from array.",
            line: lineNumber,
            raw,
          });
        }
      }
      if (anyValid) {
        currentSpec = workingSpec;
        hasSpec = true;
        activeSpecBlockPatchCount += appliedPatches.length;
        updateActiveSpecSegment(workingSpec, appliedPatches);
      }
      return;
    }

    diagnostics.push({
      code: "INVALID_PATCH",
      message: "JSON object is neither a valid RFC 6902 patch nor a ToneSpec document.",
      line: lineNumber,
      raw,
    });
  };

  const flushMultiLineBuffer = (): void => {
    if (multiLineJsonLines.length === 0) return;
    const raw = multiLineJsonLines.join("\n");
    const startLine = multiLineStartLine;
    resetMultiLineBuffer();

    try {
      const parsed = JSON.parse(raw) as unknown;
      applyParsedPayload(parsed, startLine, raw);
    } catch (err) {
      diagnostics.push({
        code: "INVALID_JSON",
        message: err instanceof Error ? err.message : "Malformed JSON payload.",
        line: startLine,
        raw,
      });
    }
  };

  const processSpecLine = (rawLine: string, lineNumber: number): void => {
    const trimmed = rawLine.trim();

    if (multiLineJsonLines.length > 0) {
      if (multiLineJsonBytes + rawLine.length + 1 > maxBufferBytes) {
        diagnostics.push({
          code: "INVALID_JSON",
          message: `Multi-line JSON payload exceeded maxBufferBytes (${maxBufferBytes}).`,
          line: multiLineStartLine,
        });
        resetMultiLineBuffer();
        return;
      }
      multiLineJsonLines.push(rawLine);
      multiLineJsonBytes += rawLine.length + 1;
      const state = scanJsonBalance(rawLine, multiLineDepth, multiLineInString, multiLineEscaped);
      multiLineDepth = state.depth;
      multiLineInString = state.inString;
      multiLineEscaped = state.escaped;
      if (multiLineDepth <= 0 && !multiLineInString) {
        flushMultiLineBuffer();
      }
      return;
    }

    if (trimmed.length === 0 || trimmed.startsWith("//")) {
      return;
    }

    // Strict JSONL mode or lines clearly structured as single-line patches
    // isolate errors per line so one malformed patch never swallows subsequent valid patches.
    const forceSingleLine =
      configuredFormat === "jsonl" ||
      activeFenceTag === "json-patch" ||
      activeFenceTag === "jsonl" ||
      activeSpecBlockPatchCount > 0 ||
      LIKELY_PATCH_LINE_RE.test(trimmed);

    if (forceSingleLine) {
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        applyParsedPayload(parsed, lineNumber, trimmed);
      } catch (err) {
        diagnostics.push({
          code: "INVALID_JSON",
          message: err instanceof Error ? err.message : "Malformed JSONL line.",
          line: lineNumber,
          raw: trimmed,
        });
      }
      return;
    }

    // Try single-line JSON first
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      applyParsedPayload(parsed, lineNumber, trimmed);
      return;
    } catch {
      // Check whether this starts a balanced multi-line JSON document/array
      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        const balance = scanJsonBalance(trimmed);
        if (balance.depth > 0 || balance.inString) {
          if (rawLine.length > maxBufferBytes) {
            diagnostics.push({
              code: "INVALID_JSON",
              message: `Multi-line JSON payload exceeded maxBufferBytes (${maxBufferBytes}).`,
              line: lineNumber,
            });
            return;
          }
          multiLineJsonLines = [rawLine];
          multiLineJsonBytes = rawLine.length;
          multiLineStartLine = lineNumber;
          multiLineDepth = balance.depth;
          multiLineInString = balance.inString;
          multiLineEscaped = balance.escaped;
          return;
        }
      }

      diagnostics.push({
        code: "INVALID_JSON",
        message: "Malformed JSON line.",
        line: lineNumber,
        raw: trimmed,
      });
    }
  };

  const processLine = (rawLine: string): void => {
    lineCount += 1;
    const trimmed = rawLine.trim();

    // Pure JSON / JSONL explicit format never treats markdown fences as prose
    if (configuredFormat === "jsonl" || configuredFormat === "json") {
      if (FENCE_OPEN_RE.test(trimmed) || FENCE_CLOSE_RE.test(trimmed)) {
        // Ignore accidental wrapping fences in pure json/jsonl mode
        return;
      }
      processSpecLine(rawLine, lineCount);
      return;
    }

    // Inside an active Tone UI spec fence
    if (inSpecFence) {
      if (FENCE_CLOSE_RE.test(trimmed)) {
        flushMultiLineBuffer();
        if (activeSpecSegmentIndex >= 0 && segments[activeSpecSegmentIndex]?.kind === "spec") {
          const existing = segments[activeSpecSegmentIndex] as ToneSpecStreamSegment;
          segments[activeSpecSegmentIndex] = { ...existing, isComplete: true };
        }
        inSpecFence = false;
        activeFenceTag = undefined;
        activeSpecSegmentIndex = -1;
        activeSpecBlockPatchCount = 0;
        return;
      }
      processSpecLine(rawLine, lineCount);
      return;
    }

    // Inside a non-Tone markdown code block (e.g. ```ts, ```bash)
    if (inForeignFence) {
      appendMarkdownLine(rawLine);
      if (FENCE_CLOSE_RE.test(trimmed)) {
        inForeignFence = false;
      }
      return;
    }

    // Auto-detect stream mode on first meaningful line
    if (detectedMode === "undecided") {
      if (trimmed.length === 0) {
        leadingBlankLines.push(rawLine);
        return;
      }

      const fenceMatch = FENCE_OPEN_RE.exec(trimmed);
      if (fenceMatch) {
        const tag = (fenceMatch[1] ?? "").toLowerCase();
        if (fenceTagSet.has(tag)) {
          detectedMode = "mixed";
          leadingBlankLines = [];
          inSpecFence = true;
          activeFenceTag = tag;
          ensureActiveSpecSegment(tag);
          return;
        }
        detectedMode = "mixed";
        for (const blank of leadingBlankLines) appendMarkdownLine(blank);
        leadingBlankLines = [];
        inForeignFence = true;
        appendMarkdownLine(rawLine);
        return;
      }

      if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
        detectedMode = "jsonl";
        leadingBlankLines = [];
        processSpecLine(rawLine, lineCount);
        return;
      }

      detectedMode = "mixed";
      for (const blank of leadingBlankLines) appendMarkdownLine(blank);
      leadingBlankLines = [];
      appendMarkdownLine(rawLine);
      return;
    }

    if (detectedMode === "jsonl" || detectedMode === "json") {
      processSpecLine(rawLine, lineCount);
      return;
    }

    // Mixed Markdown + Tone UI fences
    const fenceMatch = FENCE_OPEN_RE.exec(trimmed);
    if (fenceMatch) {
      const tag = (fenceMatch[1] ?? "").toLowerCase();
      if (fenceTagSet.has(tag)) {
        inSpecFence = true;
        activeFenceTag = tag;
        ensureActiveSpecSegment(tag);
        return;
      }
      inForeignFence = true;
      appendMarkdownLine(rawLine);
      return;
    }

    appendMarkdownLine(rawLine);
  };

  const buildSnapshot = (): ToneStreamSnapshot => {
    if (cachedSnapshot) return cachedSnapshot;

    // Include live partial markdown preview when streaming outside fences
    // (only when it cannot be the start of a fence opener, guaranteeing zero flicker and exact convergence).
    let effectiveSegments: ToneStreamSegment[] = segments;
    const currentPendingRaw = pendingBytes > 0 ? getPendingRaw() : "";
    if (
      !isSettled &&
      detectedMode === "mixed" &&
      !inSpecFence &&
      currentPendingRaw.length > 0 &&
      !currentPendingRaw.trimStart().startsWith("`")
    ) {
      const previewText = currentPendingRaw.endsWith("\r")
        ? currentPendingRaw.slice(0, -1)
        : currentPendingRaw;
      if (previewText.length > 0) {
        const last = segments[segments.length - 1];
        if (last && last.kind === "markdown") {
          effectiveSegments = [
            ...segments.slice(0, -1),
            { ...last, text: `${last.text}\n${previewText}` },
          ];
        } else {
          effectiveSegments = [
            ...segments,
            { kind: "markdown", id: `md-${segmentCounter + 1}`, text: previewText },
          ];
        }
      }
    }

    const markdown = effectiveSegments
      .filter((s): s is ToneMarkdownStreamSegment => s.kind === "markdown")
      .map((s) => s.text)
      .join("\n\n");

    cachedSnapshot = {
      spec: currentSpec,
      patches: [...allPatches],
      segments: [...effectiveSegments],
      markdown,
      diagnostics: [...diagnostics],
      isStreaming,
      isSettled,
      hasSpec,
      chunkCount,
      lineCount,
    };
    return cachedSnapshot;
  };

  const notify = (): ToneStreamSnapshot => {
    invalidateSnapshot();
    const snap = buildSnapshot();
    for (const listener of Array.from(listeners)) {
      listener(snap);
    }
    return snap;
  };

  const push = (chunk: string): ToneStreamSnapshot => {
    if (isSettled) {
      isSettled = false;
    }

    const timestamp = now();
    if (!isStreaming) {
      isStreaming = true;
      startedAt = timestamp;
      eventBus?.emit("stream:start", {
        timestamp,
        streamId,
        format: configuredFormat,
      });
    }

    if (chunk.length > 0) {
      chunkCount += 1;
      totalBytes += chunk.length;
      if (ttftMs === null && startedAt !== null) {
        ttftMs = Math.max(0, timestamp - startedAt);
        eventBus?.emit("stream:ttft", {
          timestamp,
          streamId,
          ttftMs,
          firstChunkBytes: chunk.length,
        });
      }
    }

    const prevPatchCount = allPatches.length;
    const prevDiagCount = diagnostics.length;

    const hasLineBreak = chunk.includes("\n") || chunk.includes("\r");
    if (!hasLineBreak && !(pendingBytes > 0 && getPendingRaw().endsWith("\r"))) {
      if (chunk.length > 0) {
        if (pendingOverflowed || pendingBytes + chunk.length > maxBufferBytes) {
          if (!pendingOverflowed) {
            pendingOverflowed = true;
            setPendingRaw("");
            diagnostics.push({
              code: "INVALID_JSON",
              message: `Stream line exceeded maxBufferBytes (${maxBufferBytes}) and was dropped.`,
              line: lineCount + 1,
            });
          }
        } else {
          pendingChunks.push(chunk);
          pendingBytes += chunk.length;
        }
      }
    } else {
      const prefix = pendingOverflowed ? "" : getPendingRaw();
      const combined = prefix + chunk;
      // Hold a trailing CR so CRLF split across chunk boundaries normalizes identically
      const hasTrailingCr = combined.endsWith("\r");
      const processable = hasTrailingCr ? combined.slice(0, -1) : combined;
      const normalized = processable.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
      const parts = normalized.split("\n");
      const tail = parts.pop() ?? "";

      for (let idx = 0; idx < parts.length; idx += 1) {
        const line = parts[idx]!;
        if (idx === 0 && pendingOverflowed) {
          pendingOverflowed = false;
          lineCount += 1;
          continue;
        }
        if (line.length > maxBufferBytes) {
          lineCount += 1;
          diagnostics.push({
            code: "INVALID_JSON",
            message: `Stream line exceeded maxBufferBytes (${maxBufferBytes}) and was dropped.`,
            line: lineCount,
          });
          continue;
        }
        processLine(line);
      }

      const nextPending = hasTrailingCr ? `${tail}\r` : tail;
      if (nextPending.length > maxBufferBytes) {
        pendingOverflowed = true;
        setPendingRaw("");
        diagnostics.push({
          code: "INVALID_JSON",
          message: `Stream line exceeded maxBufferBytes (${maxBufferBytes}) and was dropped.`,
          line: lineCount + 1,
        });
      } else {
        setPendingRaw(nextPending);
      }
    }

    if (chunk.length > 0) {
      eventBus?.emit("stream:chunk", {
        timestamp,
        streamId,
        chunkIndex: chunkCount,
        bytes: chunk.length,
        patchCount: allPatches.length - prevPatchCount,
        diagnosticCount: diagnostics.length - prevDiagCount,
      });
    }

    return notify();
  };

  const end = (): ToneStreamSnapshot => {
    const timestamp = now();
    if (startedAt === null) {
      startedAt = timestamp;
      eventBus?.emit("stream:start", {
        timestamp,
        streamId,
        format: configuredFormat,
      });
    }

    if (!pendingOverflowed && pendingBytes > 0) {
      const remaining = getPendingRaw().replace(/\r\n/g, "\n").replace(/\r/g, "");
      setPendingRaw("");
      if (remaining.length > 0) {
        processLine(remaining);
      }
    } else if (pendingOverflowed) {
      pendingOverflowed = false;
      setPendingRaw("");
    }

    flushMultiLineBuffer();

    if (inSpecFence) {
      diagnostics.push({
        code: "UNCLOSED_FENCE",
        message: `Spec fence "\`\`\`${activeFenceTag ?? "tone-ui"}" was not closed before end of stream.`,
        line: lineCount,
      });
      inSpecFence = false;
      activeFenceTag = undefined;
    }

    if (activeSpecSegmentIndex >= 0 && segments[activeSpecSegmentIndex]?.kind === "spec") {
      const existing = segments[activeSpecSegmentIndex] as ToneSpecStreamSegment;
      segments[activeSpecSegmentIndex] = { ...existing, isComplete: true };
      activeSpecSegmentIndex = -1;
    }

    isStreaming = false;
    isSettled = true;

    const snap = notify();

    const durationMs = startedAt !== null ? Math.max(0, timestamp - startedAt) : 0;
    const componentUsage = countSpecComponentUsage(currentSpec);
    eventBus?.emit("stream:settled", {
      timestamp,
      streamId,
      durationMs,
      ttftMs,
      totalBytes,
      chunkCount,
      patchCount: allPatches.length,
      errorCount: diagnostics.length,
      diagnostics: [...diagnostics],
      componentUsage,
      elementCount: Object.keys(currentSpec.elements ?? {}).length,
    });

    return snap;
  };

  const reset = (nextInitialSpec?: ToneSpec): ToneStreamSnapshot => {
    streamId = options?.streamId ?? nextStreamId();
    startedAt = null;
    ttftMs = null;
    totalBytes = 0;
    chunkCount = 0;
    lineCount = 0;

    const targetSpec = nextInitialSpec ?? baseInitialSpec;
    currentSpec = cloneInitialSpec(targetSpec);
    hasSpec = Boolean(
      targetSpec && (targetSpec.root || Object.keys(targetSpec.elements).length > 0)
    );
    allPatches = [];
    diagnostics = [];
    segments = [];
    isStreaming = false;
    isSettled = false;
    detectedMode = configuredFormat === "auto" ? "undecided" : configuredFormat;
    setPendingRaw("");
    pendingOverflowed = false;
    inSpecFence = false;
    inForeignFence = false;
    activeFenceTag = undefined;
    activeSpecSegmentIndex = -1;
    activeSpecBlockPatchCount = 0;
    segmentCounter = 0;
    resetMultiLineBuffer();
    leadingBlankLines = [];
    return notify();
  };

  const applyManualPatches = (patches: readonly ToneSpecPatch[]): ToneStreamSnapshot => {
    if (patches.length === 0) return buildSnapshot();
    const nextSpec = applySpecPatches(currentSpec, patches);
    currentSpec = nextSpec;
    allPatches.push(...patches);
    hasSpec = Boolean(nextSpec.root || Object.keys(nextSpec.elements).length > 0);
    if (activeSpecSegmentIndex >= 0 && segments[activeSpecSegmentIndex]?.kind === "spec") {
      updateActiveSpecSegment(nextSpec, patches);
    }
    return notify();
  };

  const applyManualPatch = (patch: ToneSpecPatch): ToneStreamSnapshot => {
    return applyManualPatches([patch]);
  };

  const subscribe = (listener: (snapshot: ToneStreamSnapshot) => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    push,
    end,
    applyPatch: applyManualPatch,
    applyPatches: applyManualPatches,
    reset,
    getSnapshot: buildSnapshot,
    subscribe,
  };
}

/**
 * Convenience one-shot parser backed by `createToneStreamParser` (guaranteed
 * identical output to arbitrary streaming chunk splits).
 */
export function parseToneSpecStream(
  text: string,
  options?: ToneStreamParserOptions
): ToneStreamSnapshot {
  const parser = createToneStreamParser(options);
  parser.push(text);
  return parser.end();
}

function isReadableStreamLike(
  input: ReadableStream<string | Uint8Array> | AsyncIterable<string | Uint8Array>
): input is ReadableStream<string | Uint8Array> {
  return typeof (input as ReadableStream<string | Uint8Array>).getReader === "function";
}

/**
 * Consumes a Web `ReadableStream<string | Uint8Array>` (or `AsyncIterable`) incrementally
 * through `createToneStreamParser`, handling split multi-byte UTF-8 chunks cleanly.
 */
export async function consumeToneSpecReadableStream(
  stream: ReadableStream<string | Uint8Array> | AsyncIterable<string | Uint8Array>,
  options?: ConsumeToneStreamOptions
): Promise<ToneStreamSnapshot> {
  const parser = createToneStreamParser(options);
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const unsubscribe = options?.onUpdate ? parser.subscribe(options.onUpdate) : undefined;

  try {
    if (isReadableStreamLike(stream)) {
      const reader = stream.getReader();
      try {
        while (true) {
          if (options?.signal?.aborted) {
            await reader.cancel().catch(() => {});
            break;
          }
          const { done, value } = await reader.read();
          if (done) break;
          if (value !== undefined) {
            const text =
              typeof value === "string" ? value : decoder.decode(value, { stream: true });
            if (text.length > 0) {
              parser.push(text);
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } else {
      for await (const chunk of stream) {
        if (options?.signal?.aborted) break;
        const text = typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
        if (text.length > 0) {
          parser.push(text);
        }
      }
    }

    const tail = decoder.decode();
    if (tail.length > 0) {
      parser.push(tail);
    }

    return parser.end();
  } finally {
    unsubscribe?.();
  }
}
