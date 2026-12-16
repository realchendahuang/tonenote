/**
 * Zero-cloud-dependency pure Web Standard `TransformStream` streaming self-healing
 * middleware (`createToneRepairStream`) + pure repair prompt builder (`buildToneRepairPrompt`).
 *
 * Behavior:
 * 1. Streams text/markdown and JSONL patch lines downstream immediately with minimal latency.
 * 2. Withholds only the closing fence (e.g. ```` ``` ````) and trailing text (or EOF for unfenced JSONL).
 * 3. On stream end, validates locally in ~0ms using `createToneStreamParser` + `catalog.validateSpec`.
 * 4. If valid -> immediately releases withheld tail and closes (zero extra round-trips).
 * 5. If invalid and `onRepair` is supplied -> invokes `onRepair(diagnostics, spec)` and seamlessly
 *    injects returned RFC 6902 patch lines INSIDE the closing fence before releasing tail & closing.
 */

import { isToneSpecPatch } from "./spec-engine.ts";
import { createToneStreamParser, DEFAULT_TONE_FENCE_TAGS } from "./stream-parser.ts";
import type { ToneCatalogLike, ToneSpec, ToneSpecPatch } from "./types.ts";

export interface ToneRepairDiagnostic {
  readonly source: "parser" | "catalog";
  readonly code: string;
  readonly message: string;
  readonly line?: number;
  readonly raw?: string;
}

export type ToneRepairOutput = string | readonly ToneSpecPatch[] | null | undefined;

export type ToneRepairHandler = (
  diagnostics: readonly ToneRepairDiagnostic[],
  spec: ToneSpec
) => ToneRepairOutput | Promise<ToneRepairOutput>;

export interface ToneRepairStreamOptions {
  readonly catalog: ToneCatalogLike;
  readonly onRepair?: ToneRepairHandler;
  readonly fenceTag?: string;
  readonly fenceTags?: readonly string[];
  readonly maxRepairAttempts?: number;
  readonly onDiagnostics?: (
    diagnostics: readonly ToneRepairDiagnostic[],
    spec: ToneSpec,
    repaired: boolean
  ) => void;
}

const FENCE_OPEN_RE = /^`{3,}\s*([^\s`]*)\s*$/;
const FENCE_CLOSE_RE = /^`{3,}\s*$/;

/**
 * Pure helper that formats structured stream & catalog validation diagnostics
 * into a concise LLM repair prompt requesting minimal RFC 6902 JSONL patches.
 */
export function buildToneRepairPrompt(
  diagnostics: readonly ToneRepairDiagnostic[],
  spec: ToneSpec
): string {
  const lines: string[] = [
    "Fix the following Tone UI spec validation error(s) by emitting ONLY minimal RFC 6902 JSONL patch lines (`add`, `replace`, or `remove`).",
    "Do NOT regenerate valid elements or wrap output in prose. Output one JSON Patch object per line.",
    "",
    "## Validation Diagnostics",
  ];

  if (diagnostics.length === 0) {
    lines.push("- (no diagnostics)");
  } else {
    diagnostics.forEach((diag, idx) => {
      const loc = diag.line !== undefined ? ` (line ${diag.line})` : "";
      lines.push(`${idx + 1}. [${diag.code}]${loc}: ${diag.message}`);
    });
  }

  lines.push("", "## Current Spec Snapshot", "```json", JSON.stringify(spec), "```");
  return lines.join("\n");
}

function normalizeRepairOutputToJsonl(output: ToneRepairOutput): string {
  if (!output) return "";
  if (Array.isArray(output)) {
    const serialized: string[] = [];
    for (const item of output) {
      if (isToneSpecPatch(item)) {
        serialized.push(JSON.stringify(item));
      }
    }
    return serialized.join("\n");
  }
  if (typeof output === "string") {
    const cleanedLines: string[] = [];
    for (const rawLine of output.replace(/\r\n/g, "\n").split("\n")) {
      const trimmed = rawLine.trim();
      if (!trimmed) continue;
      if (FENCE_OPEN_RE.test(trimmed) || FENCE_CLOSE_RE.test(trimmed)) continue;
      cleanedLines.push(trimmed);
    }
    return cleanedLines.join("\n");
  }
  return "";
}

function collectValidationDiagnostics(
  parserDiagnostics: readonly {
    readonly code: string;
    readonly message: string;
    readonly line?: number;
    readonly raw?: string;
  }[],
  spec: ToneSpec,
  hasSpec: boolean,
  catalog: ToneCatalogLike
): ToneRepairDiagnostic[] {
  const out: ToneRepairDiagnostic[] = [];
  for (const diag of parserDiagnostics) {
    out.push({
      source: "parser",
      code: diag.code,
      message: diag.message,
      ...(diag.line !== undefined ? { line: diag.line } : {}),
      ...(diag.raw !== undefined ? { raw: diag.raw } : {}),
    });
  }

  if (hasSpec) {
    const validation = catalog.validateSpec(spec);
    if (!validation.ok) {
      if (validation.issues.length > 0) {
        for (const issue of validation.issues) {
          out.push({
            source: "catalog",
            code: validation.code,
            message: issue,
          });
        }
      } else {
        out.push({
          source: "catalog",
          code: validation.code,
          message: validation.message,
        });
      }
    }
  }

  return out;
}

/**
 * Creates a pure Web Standard `TransformStream<string, string>` that forwards
 * streamed chunks in real time, withholds the closing fence / EOF for zero-latency
 * local spec validation, and optionally splices self-healing RFC 6902 patch lines
 * before releasing the closing fence.
 */
export function createToneRepairStream(
  options: ToneRepairStreamOptions
): TransformStream<string, string> {
  const { catalog, onRepair, onDiagnostics } = options;
  const maxRepairAttempts = Math.max(0, options.maxRepairAttempts ?? 1);

  const effectiveFenceTags = options.fenceTags
    ? options.fenceTags
    : options.fenceTag
      ? [options.fenceTag, ...DEFAULT_TONE_FENCE_TAGS]
      : DEFAULT_TONE_FENCE_TAGS;
  const fenceTagSet = new Set(effectiveFenceTags.map((t) => t.toLowerCase()));

  const parser = createToneStreamParser({ fenceTags: effectiveFenceTags });

  let lineBuffer = "";
  let inSpecFence = false;
  let inForeignFence = false;
  let fenceClosed = false;
  let sawAnyFence = false;
  let heldTail = "";
  let lastForwardedEndsWithNewline = true;

  const forwardText = (
    controller: TransformStreamDefaultController<string>,
    text: string
  ): void => {
    if (text.length === 0) return;
    controller.enqueue(text);
    lastForwardedEndsWithNewline = text.endsWith("\n");
  };

  const processCompleteLine = (
    lineWithNewline: string,
    controller: TransformStreamDefaultController<string>
  ): void => {
    const trimmed = lineWithNewline.trim();

    if (fenceClosed) {
      // Multi-spec mixed stream: if a new spec fence opens later in the same stream,
      // flush the previously held closing fence + trailing markdown and track the latest block.
      const nextFenceMatch = FENCE_OPEN_RE.exec(trimmed);
      if (nextFenceMatch) {
        const nextTag = (nextFenceMatch[1] ?? "").toLowerCase();
        if (fenceTagSet.has(nextTag)) {
          if (heldTail.length > 0) {
            forwardText(controller, heldTail);
            heldTail = "";
          }
          fenceClosed = false;
          inSpecFence = true;
          sawAnyFence = true;
          forwardText(controller, lineWithNewline);
          return;
        }
      }
      heldTail += lineWithNewline;
      return;
    }

    if (inSpecFence) {
      if (FENCE_CLOSE_RE.test(trimmed)) {
        inSpecFence = false;
        fenceClosed = true;
        heldTail += lineWithNewline;
        return;
      }
      forwardText(controller, lineWithNewline);
      return;
    }

    if (inForeignFence) {
      forwardText(controller, lineWithNewline);
      if (FENCE_CLOSE_RE.test(trimmed)) {
        inForeignFence = false;
      }
      return;
    }

    const fenceMatch = FENCE_OPEN_RE.exec(trimmed);
    if (fenceMatch) {
      const tag = (fenceMatch[1] ?? "").toLowerCase();
      if (fenceTagSet.has(tag)) {
        inSpecFence = true;
        sawAnyFence = true;
        forwardText(controller, lineWithNewline);
        return;
      }
      inForeignFence = true;
      forwardText(controller, lineWithNewline);
      return;
    }

    forwardText(controller, lineWithNewline);
  };

  return new TransformStream<string, string>({
    transform(chunk, controller) {
      if (typeof chunk !== "string" || chunk.length === 0) return;

      parser.push(chunk);

      const combined = lineBuffer + chunk;
      const hasTrailingCr = combined.endsWith("\r");
      const processable = hasTrailingCr ? combined.slice(0, -1) : combined;
      const normalized = processable.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

      let startIdx = 0;
      while (true) {
        const nlIdx = normalized.indexOf("\n", startIdx);
        if (nlIdx === -1) break;
        const lineWithNewline = normalized.slice(startIdx, nlIdx + 1);
        processCompleteLine(lineWithNewline, controller);
        startIdx = nlIdx + 1;
      }

      const remaining = normalized.slice(startIdx);
      lineBuffer = hasTrailingCr ? `${remaining}\r` : remaining;

      // Flush non-fence partial prose immediately when outside spec fences and not starting with backtick
      if (
        !fenceClosed &&
        !inSpecFence &&
        !inForeignFence &&
        lineBuffer.length > 0 &&
        !lineBuffer.endsWith("\r") &&
        !lineBuffer.trimStart().startsWith("`") &&
        !lineBuffer.trimStart().startsWith("{") &&
        !lineBuffer.trimStart().startsWith("[")
      ) {
        forwardText(controller, lineBuffer);
        lineBuffer = "";
      }
    },

    async flush(controller) {
      if (lineBuffer.length > 0) {
        const remaining = lineBuffer.replace(/\r\n/g, "\n").replace(/\r/g, "");
        lineBuffer = "";
        if (fenceClosed) {
          heldTail += remaining;
        } else if (inSpecFence && FENCE_CLOSE_RE.test(remaining.trim())) {
          inSpecFence = false;
          fenceClosed = true;
          heldTail += remaining;
        } else {
          forwardText(controller, remaining);
        }
      }

      const initialSnapshot = parser.end();
      let currentSpec = initialSnapshot.spec;
      let diagnostics = collectValidationDiagnostics(
        initialSnapshot.diagnostics,
        currentSpec,
        initialSnapshot.hasSpec,
        catalog
      );

      if (diagnostics.length === 0) {
        onDiagnostics?.([], currentSpec, false);
        if (heldTail.length > 0) {
          forwardText(controller, heldTail);
        }
        return;
      }

      let repaired = false;
      if (onRepair && maxRepairAttempts > 0) {
        for (let attempt = 0; attempt < maxRepairAttempts; attempt += 1) {
          if (diagnostics.length === 0) break;
          const repairOutput = await onRepair(diagnostics, currentSpec);
          const jsonl = normalizeRepairOutputToJsonl(repairOutput);
          if (!jsonl) break;

          // Validate repair output locally BEFORE forwarding downstream so broken
          // repair strings never corrupt the downstream parser stream.
          const verifyParser = createToneStreamParser({
            initialSpec: currentSpec,
            format: "jsonl",
          });
          verifyParser.push(jsonl);
          const nextSnap = verifyParser.end();
          const validJsonl =
            nextSnap.patches.length > 0
              ? nextSnap.patches.map((p) => JSON.stringify(p)).join("\n")
              : nextSnap.diagnostics.length === 0
                ? jsonl
                : "";
          if (!validJsonl) {
            diagnostics = collectValidationDiagnostics(
              nextSnap.diagnostics,
              nextSnap.spec,
              true,
              catalog
            );
            continue;
          }

          const prefix = lastForwardedEndsWithNewline ? "" : "\n";
          forwardText(controller, `${prefix}${validJsonl}\n`);
          repaired = true;

          currentSpec = nextSnap.spec;
          diagnostics = collectValidationDiagnostics(
            nextSnap.diagnostics,
            currentSpec,
            true,
            catalog
          );
        }
      }

      onDiagnostics?.(diagnostics, currentSpec, repaired);

      if (heldTail.length > 0) {
        forwardText(controller, heldTail);
      } else if (sawAnyFence && inSpecFence) {
        const prefix = lastForwardedEndsWithNewline ? "" : "\n";
        forwardText(controller, `${prefix}\`\`\`\n`);
      }
    },
  });
}
