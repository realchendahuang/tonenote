/**
 * Deterministic PRNG-driven stream chunker (`mulberry32`) and batch-vs-stream
 * convergence verifier for Tone GenUI DevTools.
 *
 * Pure offline, zero external dependencies.
 */

import {
  createToneStreamParser,
  deepEqual,
  isPlainObject,
  MAX_SPEC_DEPTH,
  parseToneSpecStream,
  type ToneSpec,
  type ToneStreamParserOptions,
  type ToneStreamSnapshot,
} from "../core/index.ts";

export type ToneChunkStrategy = "llm-like" | "fixed-24" | "per-line" | "per-char";

export const TONE_CHUNK_STRATEGIES: readonly ToneChunkStrategy[] = [
  "llm-like",
  "fixed-24",
  "per-line",
  "per-char",
];

export interface ToneStreamChunk {
  readonly index: number;
  readonly text: string;
  readonly byteOffset: number;
  readonly byteLength: number;
  readonly delayMs: number;
  readonly cumulativeDelayMs: number;
}

export interface ToneChunkerOptions {
  readonly fixedSize?: number;
  readonly baseDelayMs?: number;
}

export interface ToneConvergenceDiff {
  readonly path: string;
  readonly streamed: unknown;
  readonly batch: unknown;
  readonly reason: string;
}

export interface ToneStreamTimelineEntry {
  readonly chunkIndex: number;
  readonly chunkText: string;
  readonly bytes: number;
  readonly delayMs: number;
  readonly cumulativeDelayMs: number;
  readonly cumulativeBytes: number;
  readonly elementCount: number;
  readonly patchCount: number;
  readonly diagnosticCount: number;
  readonly hasSpec: boolean;
  readonly root: string;
  readonly specSnapshot: ToneSpec;
}

export interface ToneStreamConvergenceResult {
  readonly status: "converged" | "diverged";
  readonly converged: boolean;
  readonly strategy: ToneChunkStrategy;
  readonly seed: number;
  readonly chunkCount: number;
  readonly totalBytes: number;
  readonly totalSimulatedMs: number;
  readonly streamedSnapshot: ToneStreamSnapshot;
  readonly batchSnapshot: ToneStreamSnapshot;
  readonly diffs: readonly ToneConvergenceDiff[];
  readonly timeline: readonly ToneStreamTimelineEntry[];
  readonly chunks: readonly ToneStreamChunk[];
}

/**
 * Deterministic 32-bit PRNG (Mulberry32) yielding uniform floats in `[0, 1)`.
 */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function defaultBaseDelay(strategy: ToneChunkStrategy): number {
  switch (strategy) {
    case "llm-like":
      return 28;
    case "fixed-24":
      return 20;
    case "per-line":
      return 45;
    case "per-char":
      return 6;
  }
}

function splitLinesPreservingTerminators(input: string): string[] {
  const lines: string[] = [];
  let start = 0;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (ch === "\r") {
      if (input[i + 1] === "\n") {
        lines.push(input.slice(start, i + 2));
        i += 1;
        start = i + 1;
      } else {
        lines.push(input.slice(start, i + 1));
        start = i + 1;
      }
    } else if (ch === "\n") {
      lines.push(input.slice(start, i + 1));
      start = i + 1;
    }
  }
  if (start < input.length) {
    lines.push(input.slice(start));
  }
  return lines;
}

/**
 * Splits a raw Spec / JSONL / Markdown+fence string into deterministic replay chunks
 * according to one of 4 strategies:
 * - `llm-like`: mulberry32-driven bursty token slices + realistic jitter & occasional pause
 * - `fixed-24`: exact 24-character slices (configurable via `options.fixedSize`)
 * - `per-line`: one line per chunk preserving original `\n` / `\r\n` terminators
 * - `per-char`: one Unicode code point per chunk
 */
export function chunkStreamInput(
  input: string,
  strategy: ToneChunkStrategy = "llm-like",
  seed = 42,
  options?: ToneChunkerOptions
): ToneStreamChunk[] {
  if (!input || input.length === 0) {
    return [];
  }

  const rng = mulberry32(seed);
  const baseDelay = Math.max(0, options?.baseDelayMs ?? defaultBaseDelay(strategy));
  const rawSegments: Array<{ readonly text: string; readonly delayMs: number }> = [];

  if (strategy === "per-char") {
    for (const ch of Array.from(input)) {
      rawSegments.push({ text: ch, delayMs: baseDelay });
    }
  } else if (strategy === "per-line") {
    for (const line of splitLinesPreservingTerminators(input)) {
      rawSegments.push({ text: line, delayMs: baseDelay });
    }
  } else if (strategy === "fixed-24") {
    const size = Math.max(1, Math.floor(options?.fixedSize ?? 24));
    for (let offset = 0; offset < input.length; offset += size) {
      rawSegments.push({ text: input.slice(offset, offset + size), delayMs: baseDelay });
    }
  } else {
    // llm-like: bursty token lengths + jittered inter-token latency
    let offset = 0;
    while (offset < input.length) {
      const burstRoll = rng();
      let len: number;
      if (burstRoll < 0.2) {
        // Short single/sub-token slice (1..3 chars)
        len = 1 + Math.floor(rng() * 3);
      } else if (burstRoll < 0.78) {
        // Typical LLM token slice (3..9 chars)
        len = 3 + Math.floor(rng() * 7);
      } else {
        // Multi-token flush burst (10..22 chars)
        len = 10 + Math.floor(rng() * 13);
      }

      // Avoid splitting a UTF-16 surrogate pair in half
      let end = Math.min(input.length, offset + len);
      if (end < input.length) {
        const prevCode = input.charCodeAt(end - 1);
        const nextCode = input.charCodeAt(end);
        if (prevCode >= 0xd800 && prevCode <= 0xdbff && nextCode >= 0xdc00 && nextCode <= 0xdfff) {
          end += 1;
        }
      }

      const latencyRoll = rng();
      let delayMs: number;
      if (latencyRoll < 0.12) {
        // Occasional model stall / pause
        delayMs = Math.round(baseDelay * (2.4 + rng() * 2.6));
      } else if (latencyRoll < 0.38) {
        // Fast token burst
        delayMs = Math.max(1, Math.round(baseDelay * (0.2 + rng() * 0.45)));
      } else {
        // Normal jitter
        delayMs = Math.max(1, Math.round(baseDelay * (0.65 + rng() * 1.1)));
      }

      rawSegments.push({
        text: input.slice(offset, end),
        delayMs: baseDelay === 0 ? 0 : delayMs,
      });
      offset = end;
    }
  }

  const chunks: ToneStreamChunk[] = [];
  let byteOffset = 0;
  let cumulativeDelayMs = 0;

  for (let i = 0; i < rawSegments.length; i += 1) {
    const seg = rawSegments[i]!;
    const byteLength = seg.text.length;
    cumulativeDelayMs += seg.delayMs;
    chunks.push({
      index: i,
      text: seg.text,
      byteOffset,
      byteLength,
      delayMs: seg.delayMs,
      cumulativeDelayMs,
    });
    byteOffset += byteLength;
  }

  return chunks;
}

const MAX_CONVERGENCE_DIFFS = 50;

function collectDeepDiffs(
  streamed: unknown,
  batch: unknown,
  path: string,
  out: ToneConvergenceDiff[],
  depth = 0
): void {
  if (out.length >= MAX_CONVERGENCE_DIFFS) return;
  if (deepEqual(streamed, batch)) return;

  if (depth > MAX_SPEC_DEPTH) {
    out.push({
      path,
      streamed,
      batch,
      reason: "Values differ beyond maximum comparison depth.",
    });
    return;
  }

  if (Array.isArray(streamed) && Array.isArray(batch)) {
    const maxLen = Math.max(streamed.length, batch.length);
    if (streamed.length !== batch.length) {
      out.push({
        path: `${path}.length`,
        streamed: streamed.length,
        batch: batch.length,
        reason: `Array length mismatch (streamed=${streamed.length}, batch=${batch.length}).`,
      });
    }
    for (let i = 0; i < maxLen && out.length < MAX_CONVERGENCE_DIFFS; i += 1) {
      if (i >= streamed.length) {
        out.push({
          path: `${path}[${i}]`,
          streamed: undefined,
          batch: batch[i],
          reason: "Missing array element in streamed output.",
        });
      } else if (i >= batch.length) {
        out.push({
          path: `${path}[${i}]`,
          streamed: streamed[i],
          batch: undefined,
          reason: "Extra array element in streamed output.",
        });
      } else {
        collectDeepDiffs(streamed[i], batch[i], `${path}[${i}]`, out, depth + 1);
      }
    }
    return;
  }

  if (isPlainObject(streamed) && isPlainObject(batch)) {
    const keys = new Set([...Object.keys(streamed), ...Object.keys(batch)]);
    for (const key of Array.from(keys).sort()) {
      if (out.length >= MAX_CONVERGENCE_DIFFS) break;
      const childPath = path ? `${path}.${key}` : key;
      const inStreamed = Object.hasOwn(streamed, key);
      const inBatch = Object.hasOwn(batch, key);
      if (!inStreamed) {
        out.push({
          path: childPath,
          streamed: undefined,
          batch: batch[key],
          reason: `Property "${key}" missing in streamed output.`,
        });
      } else if (!inBatch) {
        out.push({
          path: childPath,
          streamed: streamed[key],
          batch: undefined,
          reason: `Unexpected property "${key}" present in streamed output.`,
        });
      } else {
        collectDeepDiffs(streamed[key], batch[key], childPath, out, depth + 1);
      }
    }
    return;
  }

  out.push({
    path,
    streamed,
    batch,
    reason: "Primitive or type mismatch between streamed and batch outputs.",
  });
}

function extractCanonicalSnapshot(snapshot: ToneStreamSnapshot): Readonly<Record<string, unknown>> {
  return {
    spec: snapshot.spec,
    patches: snapshot.patches,
    segments: snapshot.segments,
    markdown: snapshot.markdown,
    diagnostics: snapshot.diagnostics,
    hasSpec: snapshot.hasSpec,
    isSettled: snapshot.isSettled,
    lineCount: snapshot.lineCount,
  };
}

/**
 * Pure verification helper that feeds `input` through `createToneStreamParser` chunk-by-chunk
 * using `(strategy, seed)` and asserts strict structural equivalence against a single-shot
 * batch parse (`parseToneSpecStream`).
 */
export function verifyStreamConvergence(
  input: string,
  strategy: ToneChunkStrategy = "llm-like",
  seed = 42,
  parserOptions?: Omit<ToneStreamParserOptions, "now"> & ToneChunkerOptions
): ToneStreamConvergenceResult {
  const chunks = chunkStreamInput(input, strategy, seed, {
    fixedSize: parserOptions?.fixedSize,
    baseDelayMs: parserOptions?.baseDelayMs,
  });

  let simulatedNow = 0;
  const parser = createToneStreamParser({
    initialSpec: parserOptions?.initialSpec,
    format: parserOptions?.format,
    fenceTags: parserOptions?.fenceTags,
    eventBus: parserOptions?.eventBus,
    streamId: parserOptions?.streamId,
    now: () => simulatedNow,
  });

  const timeline: ToneStreamTimelineEntry[] = [];
  let cumulativeBytes = 0;

  for (const chunk of chunks) {
    simulatedNow = chunk.cumulativeDelayMs;
    const snap = parser.push(chunk.text);
    cumulativeBytes += chunk.byteLength;
    timeline.push({
      chunkIndex: chunk.index,
      chunkText: chunk.text,
      bytes: chunk.byteLength,
      delayMs: chunk.delayMs,
      cumulativeDelayMs: chunk.cumulativeDelayMs,
      cumulativeBytes,
      elementCount: Object.keys(snap.spec.elements ?? {}).length,
      patchCount: snap.patches.length,
      diagnosticCount: snap.diagnostics.length,
      hasSpec: snap.hasSpec,
      root: snap.spec.root,
      specSnapshot: snap.spec,
    });
  }

  const streamedSnapshot = parser.end();
  const batchSnapshot = parseToneSpecStream(input, {
    initialSpec: parserOptions?.initialSpec,
    format: parserOptions?.format,
    fenceTags: parserOptions?.fenceTags,
    now: () => 0,
  });

  const diffs: ToneConvergenceDiff[] = [];
  collectDeepDiffs(
    extractCanonicalSnapshot(streamedSnapshot),
    extractCanonicalSnapshot(batchSnapshot),
    "snapshot",
    diffs,
    0
  );

  const converged = diffs.length === 0;
  return {
    status: converged ? "converged" : "diverged",
    converged,
    strategy,
    seed,
    chunkCount: chunks.length,
    totalBytes: input.length,
    totalSimulatedMs: simulatedNow,
    streamedSnapshot,
    batchSnapshot,
    diffs,
    timeline,
    chunks,
  };
}

/**
 * Convenience helper running convergence checks across all 4 deterministic strategies.
 */
export function verifyAllChunkStrategies(
  input: string,
  seed = 42,
  parserOptions?: Omit<ToneStreamParserOptions, "now"> & ToneChunkerOptions
): readonly ToneStreamConvergenceResult[] {
  return TONE_CHUNK_STRATEGIES.map((strategy) =>
    verifyStreamConvergence(input, strategy, seed, parserOptions)
  );
}
