/**
 * Layer 3 — Zero-dependency AG-UI SSE parser & Tone GenUI runtime adapter.
 *
 * Capabilities:
 * - Zero external dependencies (no `@ag-ui/*` runtime install).
 * - Incremental SSE parser handling arbitrary chunk splits, split CRLF, multi-line
 *   `data:` fields, `: heartbeat` comments, and `[DONE]` sentinels.
 * - Automatic piping of `TEXT_MESSAGE_CONTENT` / `TEXT_MESSAGE_CHUNK` into
 *   `createToneStreamParser` (Markdown + fenced `tone-ui` GenUI) and optional
 *   `ToneRendererRuntime`.
 * - Prototype-pollution-safe `STATE_SNAPSHOT` and RFC 6902 `STATE_DELTA` sync
 *   directly into `ToneRendererRuntime`.
 * - Built-in `argsEmittedSoFar` prefix deduplication fixing OpenAI Responses API's
 *   snapshot-style full-argument re-emission bug.
 * - One-call `consumeStream(ReadableStream<Uint8Array | string> | AsyncIterable)`.
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  MAX_ARRAY_INDEX,
  createToneStreamParser,
  deepEqual,
  escapePointerSegment,
  getByPointer,
  isPlainObject,
  parseJsonPointer,
  parseStrictArrayIndex,
  removeByPointer,
  replaceAtSegments,
  sanitizePlainValue,
  setByPointer,
  type ToneRendererRuntime,
  type ToneStreamParser,
  type ToneStreamParserOptions,
  type ToneStreamSnapshot,
} from "../core/index.ts";
import {
  AGUIEventType,
  type AgUiAdapterError,
  type AgUiAdapterSnapshot,
  type AgUiCustomEvent,
  type AgUiEvent,
  type AgUiJsonPatchOp,
  type AgUiMessage,
  type AgUiRunStatus,
  type AgUiSseDiagnostic,
  type AgUiToolCallState,
} from "./types.ts";

// ── Known AG-UI Event Type Guard ─────────────────────────────────────────────

const VALID_AGUI_EVENT_TYPES: ReadonlySet<string> = new Set(Object.values(AGUIEventType));

export function isAgUiEvent(value: unknown): value is AgUiEvent {
  return (
    isPlainObject(value) && typeof value.type === "string" && VALID_AGUI_EVENT_TYPES.has(value.type)
  );
}

// ── Zero-Dependency Streaming SSE Parser ─────────────────────────────────────

export interface AgUiSseParserOptions {
  readonly onDiagnostic?: (diagnostic: AgUiSseDiagnostic) => void;
}

export interface AgUiSseParser {
  push(chunk: string): AgUiEvent[];
  end(): AgUiEvent[];
  reset(): void;
  getDiagnostics(): readonly AgUiSseDiagnostic[];
}

export interface ParseAgUiSseChunkResult {
  readonly events: readonly AgUiEvent[];
  readonly remainder: string;
  readonly diagnostics: readonly AgUiSseDiagnostic[];
}

function isBalancedCompleteJsonObject(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) return false;
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i]!;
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
      if (depth < 0) return false;
    }
  }
  return depth === 0 && !inString;
}

/**
 * Parses a raw JSON payload from an SSE `data:` frame into a safe `AgUiEvent`,
 * preserving `STATE_DELTA` path strings so security checks can explicitly flag
 * forbidden segments while stripping `__proto__`/`constructor`/`prototype` keys
 * on arbitrary objects.
 */
function parseSseDataPayload(
  rawData: string,
  diagnostics: AgUiSseDiagnostic[],
  onDiagnostic?: (diagnostic: AgUiSseDiagnostic) => void
): AgUiEvent | null {
  const trimmed = rawData.trim();
  if (!trimmed || trimmed === "[DONE]") return null;

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch (err) {
    const diag: AgUiSseDiagnostic = {
      code: "INVALID_JSON",
      message: err instanceof Error ? err.message : "Malformed AG-UI SSE JSON payload.",
      raw: trimmed,
    };
    diagnostics.push(diag);
    onDiagnostic?.(diag);
    return null;
  }

  if (!isAgUiEvent(parsed)) {
    const diag: AgUiSseDiagnostic = {
      code: "INVALID_EVENT",
      message: `JSON payload is not a recognized AG-UI event (type="${isPlainObject(parsed) ? String(parsed.type) : typeof parsed}").`,
      raw: trimmed,
    };
    diagnostics.push(diag);
    onDiagnostic?.(diag);
    return null;
  }

  // Note: preserve raw snapshot keys temporarily if needed? No — sanitize immediately
  // except keep STATE_DELTA path strings untouched (they are string values, not keys).
  // However, for STATE_SNAPSHOT we also want adapter to notice & report prototype-pollution attempts,
  // so we return the parsed object after verifying it's a plain object and let the adapter
  // inspect & strip forbidden keys explicitly with full error telemetry.
  return parsed;
}

/**
 * Creates a stateful, zero-dependency Server-Sent Events (`data: {...}\n\n`) parser
 * for AG-UI streams. Safely handles arbitrary chunk boundaries (including 1-byte
 * splits and split CRLF), `: heartbeat` comment lines, `[DONE]` sentinels, and
 * malformed-line error isolation.
 */
export function createAgUiSseParser(options?: AgUiSseParserOptions): AgUiSseParser {
  const onDiagnostic = options?.onDiagnostic;
  let pendingRaw = "";
  let dataLines: string[] = [];
  let diagnostics: AgUiSseDiagnostic[] = [];

  const flushDataBlock = (out: AgUiEvent[]): void => {
    if (dataLines.length === 0) return;
    const lines = dataLines;
    dataLines = [];

    const joined = lines.join("\n").trim();
    if (!joined || joined === "[DONE]") return;

    if (lines.length === 1) {
      const ev = parseSseDataPayload(joined, diagnostics, onDiagnostic);
      if (ev) out.push(ev);
      return;
    }

    // First try standard SSE multi-line joined data
    try {
      const parsed = JSON.parse(joined) as unknown;
      if (isAgUiEvent(parsed)) {
        out.push(parsed);
        return;
      }
    } catch {
      // Fall through: server may have emitted consecutive `data:` lines without blank separators
    }

    let anyParsed = false;
    for (const singleLine of lines) {
      const trimmed = singleLine.trim();
      if (!trimmed || trimmed === "[DONE]") continue;
      try {
        const parsed = JSON.parse(trimmed) as unknown;
        if (isAgUiEvent(parsed)) {
          out.push(parsed);
          anyParsed = true;
          continue;
        }
      } catch {
        // Fall through
      }
      const ev = parseSseDataPayload(trimmed, diagnostics, onDiagnostic);
      if (ev) {
        out.push(ev);
        anyParsed = true;
      }
    }

    if (!anyParsed && lines.length > 0) {
      // Already recorded diagnostics in loop above
    }
  };

  const processLine = (rawLine: string, out: AgUiEvent[]): void => {
    // Blank line terminates the active SSE event frame
    if (rawLine.length === 0) {
      flushDataBlock(out);
      return;
    }

    // Comment / heartbeat line (e.g. `: keep-alive`, `: ping`)
    if (rawLine.startsWith(":")) {
      return;
    }

    // Parse SSE field
    const colonIdx = rawLine.indexOf(":");
    const field = colonIdx === -1 ? rawLine : rawLine.slice(0, colonIdx);
    let value = colonIdx === -1 ? "" : rawLine.slice(colonIdx + 1);
    if (value.startsWith(" ")) {
      value = value.slice(1);
    }

    if (field === "data") {
      // If a previous `data:` line already formed a complete balanced JSON object
      // and the server omitted the blank line separator, emit it immediately for zero latency.
      if (dataLines.length > 0 && isBalancedCompleteJsonObject(dataLines.join("\n"))) {
        flushDataBlock(out);
      }
      dataLines.push(value);
      return;
    }

    // Other standard SSE fields (`event`, `id`, `retry`) are recognized and ignored cleanly
  };

  const push = (chunk: string): AgUiEvent[] => {
    const out: AgUiEvent[] = [];
    if (!chunk) return out;

    const combined = pendingRaw + chunk;
    const hasTrailingCr = combined.endsWith("\r");
    const processable = hasTrailingCr ? combined.slice(0, -1) : combined;
    const normalized = processable.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    const parts = normalized.split("\n");
    const tail = parts.pop() ?? "";
    pendingRaw = hasTrailingCr ? `${tail}\r` : tail;

    for (const line of parts) {
      processLine(line, out);
    }
    return out;
  };

  const end = (): AgUiEvent[] => {
    const out: AgUiEvent[] = [];
    if (pendingRaw.length > 0) {
      const remaining = pendingRaw.replace(/\r\n/g, "\n").replace(/\r/g, "");
      pendingRaw = "";
      if (remaining.length > 0) {
        processLine(remaining, out);
      }
    }
    flushDataBlock(out);
    return out;
  };

  const reset = (): void => {
    pendingRaw = "";
    dataLines = [];
    diagnostics = [];
  };

  return {
    push,
    end,
    reset,
    getDiagnostics: () => [...diagnostics],
  };
}

/**
 * Stateless helper to parse an SSE text chunk (returning parsed `events`,
 * unparsed trailing `remainder` when a frame is split mid-line, and `diagnostics`).
 */
export function parseAgUiSseChunk(
  chunk: string,
  options?: AgUiSseParserOptions & { readonly flush?: boolean }
): ParseAgUiSseChunkResult {
  const diagnostics: AgUiSseDiagnostic[] = [];
  const parser = createAgUiSseParser({
    onDiagnostic: (diag) => {
      diagnostics.push(diag);
      options?.onDiagnostic?.(diag);
    },
  });

  if (options?.flush) {
    const events = [...parser.push(chunk), ...parser.end()];
    return { events, remainder: "", diagnostics };
  }

  // Split at the last newline so callers feeding incremental buffers can preserve `remainder`
  const lastNewline = Math.max(chunk.lastIndexOf("\n"), chunk.lastIndexOf("\r"));
  if (lastNewline === -1) {
    return { events: [], remainder: chunk, diagnostics: [] };
  }
  const completePart = chunk.slice(0, lastNewline + 1);
  const remainder = chunk.slice(lastNewline + 1);
  const events = [...parser.push(completePart), ...parser.end()];
  return { events, remainder, diagnostics };
}

// ── Prototype-Pollution-Safe RFC 6902 State Delta Engine ─────────────────────

function hasForbiddenKeysDeep(value: unknown, depth = 0): string | null {
  if (depth > 32 || value === null || value === undefined || typeof value !== "object") {
    return null;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const hit = hasForbiddenKeysDeep(item, depth + 1);
      if (hit) return hit;
    }
    return null;
  }
  if (!isPlainObject(value)) return null;
  for (const key of Object.keys(value)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) return key;
    const hit = hasForbiddenKeysDeep(value[key], depth + 1);
    if (hit) return hit;
  }
  return null;
}

function normalizeChangedPointer(pointer: string): string {
  const segments = parseJsonPointer(pointer);
  if (segments.length > 0 && segments[segments.length - 1] === "-") {
    const parentSegments = segments.slice(0, -1);
    return parentSegments.length === 0
      ? ""
      : `/${parentSegments.map(escapePointerSegment).join("/")}`;
  }
  return pointer;
}

function addValueAtPointer(
  root: Record<string, unknown>,
  pointer: string,
  value: unknown
): Record<string, unknown> {
  const segments = parseJsonPointer(pointer);
  if (segments.length === 0) {
    if (!isPlainObject(value)) {
      throw new Error("Root state replacement must be a plain object.");
    }
    return { ...value };
  }

  // Check if parent container is an array for RFC 6902 splice-insert semantics
  const parentPointer =
    segments.length === 1 ? "" : `/${segments.slice(0, -1).map(escapePointerSegment).join("/")}`;
  const lastSeg = segments[segments.length - 1]!;
  const parent = parentPointer === "" ? root : getByPointer(root, parentPointer);

  if (Array.isArray(parent)) {
    const nextArr = [...parent];
    if (lastSeg === "-") {
      if (nextArr.length > MAX_ARRAY_INDEX) {
        throw new Error(
          `Array length exceeds MAX_ARRAY_INDEX (${MAX_ARRAY_INDEX}) for RFC 6902 add.`
        );
      }
      nextArr.push(value);
    } else {
      const idx = parseStrictArrayIndex(lastSeg);
      if (idx < 0 || idx > nextArr.length || nextArr.length > MAX_ARRAY_INDEX) {
        throw new Error(`Array index "${lastSeg}" out of bounds for RFC 6902 add.`);
      }
      nextArr.splice(idx, 0, value);
    }
    return setByPointer(root, parentPointer, nextArr);
  }

  return setByPointer(root, pointer, value);
}

export interface ApplyAgUiStateDeltaResult {
  readonly state: Record<string, unknown>;
  readonly changedPaths: readonly string[];
  readonly errors: readonly AgUiAdapterError[];
}

/**
 * Applies an AG-UI RFC 6902 `STATE_DELTA` array immutably and safely, blocking
 * `__proto__`, `constructor`, and `prototype` paths/keys.
 */
export function applyAgUiStateDelta(
  currentState: Readonly<Record<string, unknown>>,
  ops: readonly AgUiJsonPatchOp[]
): ApplyAgUiStateDeltaResult {
  let state: Record<string, unknown> = sanitizePlainValue(currentState) as Record<string, unknown>;
  const changedPaths: string[] = [];
  const errors: AgUiAdapterError[] = [];

  for (const op of ops) {
    if (!isPlainObject(op) || typeof op.path !== "string") {
      errors.push({
        code: "STATE_PATCH_ERROR",
        message: "Malformed RFC 6902 patch operation in STATE_DELTA.",
        detail: op,
      });
      continue;
    }

    // Validate path segments against prototype pollution
    try {
      parseJsonPointer(op.path);
    } catch (err) {
      errors.push({
        code: "FORBIDDEN_STATE_PATH",
        message: err instanceof Error ? err.message : `Forbidden state delta path "${op.path}".`,
        detail: op,
      });
      continue;
    }

    if ("from" in op && typeof op.from === "string") {
      try {
        parseJsonPointer(op.from);
      } catch (err) {
        errors.push({
          code: "FORBIDDEN_STATE_PATH",
          message:
            err instanceof Error ? err.message : `Forbidden state delta source "${op.from}".`,
          detail: op,
        });
        continue;
      }
    }

    try {
      if (op.op === "add") {
        const forbiddenKey = hasForbiddenKeysDeep(op.value);
        if (forbiddenKey) {
          errors.push({
            code: "FORBIDDEN_STATE_PATH",
            message: `Blocked prototype-pollution key "${forbiddenKey}" inside STATE_DELTA value.`,
            detail: op,
          });
        }
        const safeValue = sanitizePlainValue(op.value);
        state = addValueAtPointer(state, op.path, safeValue);
        changedPaths.push(normalizeChangedPointer(op.path));
      } else if (op.op === "replace") {
        const forbiddenKey = hasForbiddenKeysDeep(op.value);
        if (forbiddenKey) {
          errors.push({
            code: "FORBIDDEN_STATE_PATH",
            message: `Blocked prototype-pollution key "${forbiddenKey}" inside STATE_DELTA value.`,
            detail: op,
          });
        }
        const safeValue = sanitizePlainValue(op.value);
        const replaceSegments = parseJsonPointer(op.path);
        if (replaceSegments.length === 0) {
          if (!isPlainObject(safeValue)) {
            throw new Error("Root state replacement must be a plain object.");
          }
          state = { ...safeValue };
        } else {
          state = replaceAtSegments(state, replaceSegments, 0, safeValue) as Record<
            string,
            unknown
          >;
        }
        changedPaths.push(op.path);
      } else if (op.op === "remove") {
        state = removeByPointer(state, op.path);
        changedPaths.push(op.path);
      } else if (op.op === "copy") {
        const copied = sanitizePlainValue(getByPointer(state, op.from));
        state = addValueAtPointer(state, op.path, copied);
        changedPaths.push(normalizeChangedPointer(op.path));
      } else if (op.op === "move") {
        const moved = sanitizePlainValue(getByPointer(state, op.from));
        const withoutSource = removeByPointer(state, op.from);
        const withTarget = addValueAtPointer(withoutSource, op.path, moved);
        state = withTarget;
        changedPaths.push(op.from, normalizeChangedPointer(op.path));
      } else if (op.op === "test") {
        const actual = getByPointer(state, op.path);
        if (!deepEqual(actual, op.value)) {
          errors.push({
            code: "STATE_PATCH_ERROR",
            message: `RFC 6902 test op failed at "${op.path}".`,
            detail: op,
          });
          // RFC 6902 §4.6: failed test op aborts the entire patch document atomically
          return { state: currentState, changedPaths: [], errors };
        }
      } else {
        errors.push({
          code: "STATE_PATCH_ERROR",
          message: `Unsupported RFC 6902 op "${String((op as { op?: unknown }).op)}".`,
          detail: op,
        });
      }
    } catch (err) {
      errors.push({
        code: "STATE_PATCH_ERROR",
        message:
          err instanceof Error ? err.message : `Failed to apply STATE_DELTA op at "${op.path}".`,
        detail: op,
      });
    }
  }

  return { state, changedPaths, errors };
}

// ── Unified Tone AG-UI Runtime Adapter ───────────────────────────────────────

export interface ToneAgUiAdapterOptions {
  /** Optional `ToneRendererRuntime` synced with streamed GenUI specs and AG-UI state events. */
  readonly runtime?: ToneRendererRuntime;
  /** Optional pre-configured `ToneStreamParser`. Defaults to an internal `createToneStreamParser()`. */
  readonly streamParser?: ToneStreamParser;
  /** Options forwarded when creating the internal `ToneStreamParser`. */
  readonly streamParserOptions?: ToneStreamParserOptions;
  /** Automatically feed `TEXT_MESSAGE_CONTENT` / `TEXT_MESSAGE_CHUNK` into `streamParser` (default `true`). */
  readonly autoFeedStreamParser?: boolean;
  /** Automatically sync parsed `ToneSpec` updates into `runtime.setSpec(...)` (default `true`). */
  readonly syncSpecToRuntime?: boolean;
  /** Invoked for every parsed/ingested AG-UI event. */
  readonly onEvent?: (event: AgUiEvent) => void;
  /** Invoked whenever an assistant/text message starts, receives deltas, or finishes. */
  readonly onMessage?: (
    message: AgUiMessage,
    meta: { readonly delta: string; readonly isComplete: boolean }
  ) => void;
  /** Invoked on tool call lifecycle transitions (`start`, `args`, `end`, `result`). */
  readonly onToolCall?: (
    toolCall: AgUiToolCallState,
    meta: { readonly phase: "start" | "args" | "end" | "result"; readonly delta?: string }
  ) => void;
  /** Invoked when `STATE_SNAPSHOT` or `STATE_DELTA` mutates state. */
  readonly onStateChange?: (
    nextState: Readonly<Record<string, unknown>>,
    changedPaths: readonly string[]
  ) => void;
  /** Invoked on `CUSTOM` AG-UI events. */
  readonly onCustom?: (event: AgUiCustomEvent) => void;
  /** Invoked on `RUN_ERROR`, SSE parse failures, or blocked unsafe state paths. */
  readonly onError?: (error: AgUiAdapterError) => void;
}

export interface ConsumeAgUiStreamOptions {
  readonly signal?: AbortSignal;
}

export interface ToneAgUiAdapter {
  readonly streamParser: ToneStreamParser;
  pushEvent(event: AgUiEvent): AgUiAdapterSnapshot;
  pushSseChunk(chunk: string): AgUiAdapterSnapshot;
  end(): AgUiAdapterSnapshot;
  consumeStream(
    stream: ReadableStream<Uint8Array | string> | AsyncIterable<Uint8Array | string>,
    options?: ConsumeAgUiStreamOptions
  ): Promise<AgUiAdapterSnapshot>;
  getSnapshot(): AgUiAdapterSnapshot;
  subscribe(listener: (snapshot: AgUiAdapterSnapshot) => void): () => void;
  reset(): AgUiAdapterSnapshot;
}

function isReadableStreamLike(
  input: ReadableStream<Uint8Array | string> | AsyncIterable<Uint8Array | string>
): input is ReadableStream<Uint8Array | string> {
  return typeof (input as ReadableStream<Uint8Array | string>).getReader === "function";
}

function tryParseJsonObject(raw: string): Record<string, unknown> | undefined {
  const trimmed = raw.trim();
  if (!trimmed.startsWith("{") || !trimmed.endsWith("}")) return undefined;
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (isPlainObject(parsed)) {
      return sanitizePlainValue(parsed) as Record<string, unknown>;
    }
  } catch {
    // Still streaming partial JSON
  }
  return undefined;
}

/**
 * Creates a zero-dependency AG-UI event & SSE stream adapter wired directly to
 * `createToneStreamParser` and `ToneRendererRuntime`.
 */
export function createToneAgUiAdapter(options: ToneAgUiAdapterOptions = {}): ToneAgUiAdapter {
  const runtime = options.runtime;
  const streamParser = options.streamParser ?? createToneStreamParser(options.streamParserOptions);
  const autoFeedStreamParser = options.autoFeedStreamParser ?? true;
  const syncSpecToRuntime = options.syncSpecToRuntime ?? true;

  const listeners = new Set<(snapshot: AgUiAdapterSnapshot) => void>();

  let status: AgUiRunStatus = "idle";
  let threadId: string | undefined;
  let runId: string | undefined;
  let activeStep: string | undefined;
  let completedSteps: string[] = [];
  let messages: AgUiMessage[] = [];
  let messageIndexById = new Map<string, number>();
  let currentMessageId: string | null = null;
  let autoMessageCounter = 0;

  let toolCalls: AgUiToolCallState[] = [];
  let toolCallIndexById = new Map<string, number>();

  let state: Record<string, unknown> = runtime
    ? (sanitizePlainValue(runtime.getSnapshot().state) as Record<string, unknown>)
    : {};
  let errors: AgUiAdapterError[] = [];
  let cachedSnapshot: AgUiAdapterSnapshot | null = null;

  const recordError = (err: AgUiAdapterError): void => {
    errors.push(err);
    options.onError?.(err);
  };

  const sseParser = createAgUiSseParser({
    onDiagnostic: (diag) => {
      recordError({
        code: "SSE_PARSE_ERROR",
        message: diag.message,
        detail: diag,
      });
    },
  });

  const buildSnapshot = (): AgUiAdapterSnapshot => {
    if (cachedSnapshot) return cachedSnapshot;
    cachedSnapshot = {
      status,
      ...(threadId !== undefined ? { threadId } : {}),
      ...(runId !== undefined ? { runId } : {}),
      ...(activeStep !== undefined ? { activeStep } : {}),
      completedSteps: [...completedSteps],
      messages: [...messages],
      toolCalls: [...toolCalls],
      state,
      streamSnapshot: streamParser.getSnapshot(),
      errors: [...errors],
    };
    return cachedSnapshot;
  };

  const notify = (): AgUiAdapterSnapshot => {
    cachedSnapshot = null;
    const snap = buildSnapshot();
    for (const listener of Array.from(listeners)) {
      listener(snap);
    }
    return snap;
  };

  const syncRuntimeStatePaths = (
    nextState: Record<string, unknown>,
    _paths: readonly string[]
  ): void => {
    if (!runtime) return;
    // Sync full sanitized AG-UI state without marking paths user-dirty and preserving key removal
    runtime.syncExternalState(nextState);
  };

  const ensureMessage = (id: string, role: AgUiMessage["role"] = "assistant"): AgUiMessage => {
    const existingIdx = messageIndexById.get(id);
    if (existingIdx !== undefined) {
      return messages[existingIdx]!;
    }
    const created: AgUiMessage = {
      id,
      role,
      content: "",
      isComplete: false,
    };
    messageIndexById.set(id, messages.length);
    messages.push(created);
    currentMessageId = id;
    return created;
  };

  const updateMessageById = (
    id: string,
    updater: (msg: AgUiMessage) => AgUiMessage
  ): AgUiMessage => {
    const idx = messageIndexById.get(id);
    if (idx === undefined) {
      const created = updater(ensureMessage(id));
      const newIdx = messageIndexById.get(id)!;
      messages[newIdx] = created;
      return created;
    }
    const updated = updater(messages[idx]!);
    messages[idx] = updated;
    return updated;
  };

  const ensureToolCall = (
    toolCallId: string,
    toolCallName = "",
    parentMessageId?: string
  ): AgUiToolCallState => {
    const existingIdx = toolCallIndexById.get(toolCallId);
    if (existingIdx !== undefined) {
      const existing = toolCalls[existingIdx]!;
      if (!existing.name && toolCallName) {
        const updated: AgUiToolCallState = { ...existing, name: toolCallName };
        toolCalls[existingIdx] = updated;
        return updated;
      }
      return existing;
    }
    const created: AgUiToolCallState = {
      id: toolCallId,
      name: toolCallName,
      ...(parentMessageId ? { parentMessageId } : {}),
      args: "",
      argsEmittedSoFar: "",
      status: "streaming",
    };
    toolCallIndexById.set(toolCallId, toolCalls.length);
    toolCalls.push(created);
    return created;
  };

  /**
   * Appends tool-call argument chunks with `argsEmittedSoFar` prefix deduplication
   * so snapshot-style providers (e.g. OpenAI Responses API) never corrupt JSON by
   * re-sending accumulated prefixes on every delta.
   */
  const applyToolCallArgsDelta = (
    toolCallId: string,
    rawDelta: string,
    toolCallName?: string
  ): void => {
    if (!rawDelta) return;
    const current = ensureToolCall(toolCallId, toolCallName ?? "");
    const idx = toolCallIndexById.get(toolCallId)!;

    let effectiveDelta: string;
    let nextArgs: string;
    let nextEmittedSoFar: string;

    if (current.argsEmittedSoFar.length > 0 && rawDelta.startsWith(current.argsEmittedSoFar)) {
      effectiveDelta = rawDelta.slice(current.argsEmittedSoFar.length);
      if (effectiveDelta.length === 0) {
        // Exact duplicate snapshot — deduplicate silently
        return;
      }
      nextArgs = rawDelta;
      nextEmittedSoFar = rawDelta;
    } else {
      effectiveDelta = rawDelta;
      nextArgs = current.args + rawDelta;
      nextEmittedSoFar = current.argsEmittedSoFar + rawDelta;
    }

    const parsedArgs = tryParseJsonObject(nextArgs);
    const updated: AgUiToolCallState = {
      ...current,
      args: nextArgs,
      argsEmittedSoFar: nextEmittedSoFar,
      ...(parsedArgs !== undefined ? { parsedArgs } : {}),
    };
    toolCalls[idx] = updated;
    options.onToolCall?.(updated, { phase: "args", delta: effectiveDelta });
  };

  const ingestTextDelta = (messageId: string, role: AgUiMessage["role"], delta: string): void => {
    if (!delta) return;
    ensureMessage(messageId, role);
    const updated = updateMessageById(messageId, (msg) => ({
      ...msg,
      content: msg.content + delta,
    }));

    if (autoFeedStreamParser) {
      const snap: ToneStreamSnapshot = streamParser.push(delta);
      if (runtime && syncSpecToRuntime && snap.hasSpec) {
        runtime.setSpec(snap.spec, { isStreaming: true });
      }
    }

    options.onMessage?.(updated, { delta, isComplete: false });
  };

  const handleEvent = (event: AgUiEvent): void => {
    options.onEvent?.(event);

    switch (event.type) {
      case AGUIEventType.RUN_STARTED: {
        status = "running";
        if (event.threadId !== undefined) threadId = event.threadId;
        if (event.runId !== undefined) runId = event.runId;
        if (runtime && syncSpecToRuntime) {
          runtime.setStreaming(true);
        }
        break;
      }

      case AGUIEventType.RUN_FINISHED: {
        status = "finished";
        activeStep = undefined;
        if (autoFeedStreamParser) {
          const finalSnap = streamParser.end();
          if (runtime && syncSpecToRuntime) {
            if (finalSnap.hasSpec) {
              runtime.setSpec(finalSnap.spec, { isStreaming: false });
            } else {
              runtime.setStreaming(false);
            }
          }
        }
        break;
      }

      case AGUIEventType.RUN_ERROR: {
        status = "error";
        activeStep = undefined;
        // Clear any in-flight tool calls to errored state so UI doesn't spin forever
        toolCalls = toolCalls.map((tc) =>
          tc.status === "streaming" || tc.status === "executing"
            ? { ...tc, status: "error", error: event.message }
            : tc
        );
        if (autoFeedStreamParser) {
          const finalSnap = streamParser.end();
          if (runtime && syncSpecToRuntime) {
            if (finalSnap.hasSpec) {
              runtime.setSpec(finalSnap.spec, { isStreaming: false });
            } else {
              runtime.setStreaming(false);
            }
          }
        }
        recordError({
          code: "RUN_ERROR",
          message: event.message || "AG-UI run error",
          detail: event,
        });
        break;
      }

      case AGUIEventType.STEP_STARTED: {
        activeStep = event.stepName;
        break;
      }

      case AGUIEventType.STEP_FINISHED: {
        if (!completedSteps.includes(event.stepName)) {
          completedSteps.push(event.stepName);
        }
        if (activeStep === event.stepName) {
          activeStep = undefined;
        }
        break;
      }

      case AGUIEventType.TEXT_MESSAGE_START: {
        if (status === "idle") status = "running";
        const msg = ensureMessage(event.messageId, event.role ?? "assistant");
        currentMessageId = msg.id;
        options.onMessage?.(msg, { delta: "", isComplete: false });
        break;
      }

      case AGUIEventType.TEXT_MESSAGE_CONTENT: {
        if (status === "idle") status = "running";
        ingestTextDelta(event.messageId, "assistant", event.delta);
        break;
      }

      case AGUIEventType.TEXT_MESSAGE_CHUNK: {
        if (status === "idle") status = "running";
        const msgId =
          event.messageId ??
          currentMessageId ??
          (() => {
            autoMessageCounter += 1;
            return `agui-msg-${autoMessageCounter}`;
          })();
        if (event.delta) {
          ingestTextDelta(msgId, event.role ?? "assistant", event.delta);
        } else {
          ensureMessage(msgId, event.role ?? "assistant");
        }
        break;
      }

      case AGUIEventType.TEXT_MESSAGE_END: {
        const updated = updateMessageById(event.messageId, (msg) => ({
          ...msg,
          isComplete: true,
        }));
        if (currentMessageId === event.messageId) {
          currentMessageId = null;
        }
        options.onMessage?.(updated, { delta: "", isComplete: true });
        break;
      }

      case AGUIEventType.TOOL_CALL_START: {
        if (status === "idle") status = "running";
        const tc = ensureToolCall(event.toolCallId, event.toolCallName, event.parentMessageId);
        options.onToolCall?.(tc, { phase: "start" });
        break;
      }

      case AGUIEventType.TOOL_CALL_ARGS: {
        if (status === "idle") status = "running";
        applyToolCallArgsDelta(event.toolCallId, event.delta);
        break;
      }

      case AGUIEventType.TOOL_CALL_CHUNK: {
        if (status === "idle") status = "running";
        const callId = event.toolCallId;
        if (!callId) break;
        const existed = toolCallIndexById.has(callId);
        const tc = ensureToolCall(callId, event.toolCallName ?? "", event.parentMessageId);
        if (!existed) {
          options.onToolCall?.(tc, { phase: "start" });
        }
        if (event.delta) {
          applyToolCallArgsDelta(callId, event.delta, event.toolCallName);
        }
        break;
      }

      case AGUIEventType.TOOL_CALL_END: {
        const tc = ensureToolCall(event.toolCallId);
        const idx = toolCallIndexById.get(event.toolCallId)!;
        const parsedArgs = tc.parsedArgs ?? tryParseJsonObject(tc.args);
        const updated: AgUiToolCallState = {
          ...tc,
          status: tc.status === "completed" || tc.status === "error" ? tc.status : "executing",
          ...(parsedArgs !== undefined ? { parsedArgs } : {}),
        };
        toolCalls[idx] = updated;
        options.onToolCall?.(updated, { phase: "end" });
        break;
      }

      case AGUIEventType.TOOL_CALL_RESULT: {
        const tc = ensureToolCall(event.toolCallId);
        const idx = toolCallIndexById.get(event.toolCallId)!;
        const isErr =
          event.isError === true || (typeof event.error === "string" && event.error.length > 0);
        const updated: AgUiToolCallState = {
          ...tc,
          status: isErr ? "error" : "completed",
          result: event.content,
          ...(isErr ? { error: event.error ?? event.content } : {}),
        };
        toolCalls[idx] = updated;
        options.onToolCall?.(updated, { phase: "result" });
        break;
      }

      case AGUIEventType.STATE_SNAPSHOT: {
        if (!isPlainObject(event.snapshot)) {
          recordError({
            code: "STATE_PATCH_ERROR",
            message: "STATE_SNAPSHOT payload must be a plain object.",
            detail: event,
          });
          break;
        }
        const forbiddenKey = hasForbiddenKeysDeep(event.snapshot);
        if (forbiddenKey) {
          recordError({
            code: "FORBIDDEN_STATE_PATH",
            message: `Stripped prototype-pollution key "${forbiddenKey}" from STATE_SNAPSHOT.`,
            detail: event,
          });
        }
        const prevState = state;
        const nextState = sanitizePlainValue(event.snapshot) as Record<string, unknown>;
        state = nextState;

        const changedPaths: string[] = [];
        for (const key of Object.keys(nextState)) {
          const ptr = `/${escapePointerSegment(key)}`;
          if (!deepEqual(prevState[key], nextState[key])) {
            changedPaths.push(ptr);
          }
        }
        for (const oldKey of Object.keys(prevState)) {
          if (!Object.hasOwn(nextState, oldKey)) {
            changedPaths.push(`/${escapePointerSegment(oldKey)}`);
          }
        }

        if (runtime) {
          runtime.syncExternalState(nextState);
        }
        options.onStateChange?.(state, changedPaths);
        break;
      }

      case AGUIEventType.STATE_DELTA: {
        if (!Array.isArray(event.delta)) {
          recordError({
            code: "STATE_PATCH_ERROR",
            message: "STATE_DELTA payload must be an array of RFC 6902 operations.",
            detail: event,
          });
          break;
        }
        const applied = applyAgUiStateDelta(state, event.delta);
        for (const err of applied.errors) {
          recordError(err);
        }
        state = applied.state;
        if (applied.changedPaths.length > 0) {
          syncRuntimeStatePaths(state, applied.changedPaths);
          options.onStateChange?.(state, applied.changedPaths);
        }
        break;
      }

      case AGUIEventType.MESSAGES_SNAPSHOT: {
        if (!Array.isArray(event.messages)) break;
        messages = [];
        messageIndexById = new Map();
        for (const rawMsg of event.messages) {
          if (!isPlainObject(rawMsg) || typeof rawMsg.id !== "string") continue;
          const normalized: AgUiMessage = {
            id: rawMsg.id,
            role: typeof rawMsg.role === "string" ? rawMsg.role : "assistant",
            content: typeof rawMsg.content === "string" ? rawMsg.content : "",
            isComplete: true,
            ...(typeof rawMsg.toolCallId === "string" ? { toolCallId: rawMsg.toolCallId } : {}),
            ...(typeof rawMsg.error === "string" ? { error: rawMsg.error } : {}),
          };
          messageIndexById.set(normalized.id, messages.length);
          messages.push(normalized);
        }
        break;
      }

      case AGUIEventType.CUSTOM: {
        options.onCustom?.(event);
        break;
      }

      case AGUIEventType.RAW: {
        break;
      }
    }
  };

  const pushEvent = (event: AgUiEvent): AgUiAdapterSnapshot => {
    handleEvent(event);
    return notify();
  };

  const pushSseChunk = (chunk: string): AgUiAdapterSnapshot => {
    const events = sseParser.push(chunk);
    for (const ev of events) {
      handleEvent(ev);
    }
    return notify();
  };

  const end = (): AgUiAdapterSnapshot => {
    const trailingEvents = sseParser.end();
    for (const ev of trailingEvents) {
      handleEvent(ev);
    }
    if (autoFeedStreamParser && !streamParser.getSnapshot().isSettled) {
      const finalSnap = streamParser.end();
      if (runtime && syncSpecToRuntime) {
        if (finalSnap.hasSpec) {
          runtime.setSpec(finalSnap.spec, { isStreaming: false });
        } else {
          runtime.setStreaming(false);
        }
      }
    }
    if (status === "running") {
      status = "finished";
    }
    return notify();
  };

  const consumeStream = async (
    stream: ReadableStream<Uint8Array | string> | AsyncIterable<Uint8Array | string>,
    consumeOpts?: ConsumeAgUiStreamOptions
  ): Promise<AgUiAdapterSnapshot> => {
    const decoder = new TextDecoder("utf-8", { fatal: false });
    if (isReadableStreamLike(stream)) {
      const reader = stream.getReader();
      try {
        while (true) {
          if (consumeOpts?.signal?.aborted) {
            await reader.cancel().catch(() => {});
            break;
          }
          const { done, value } = await reader.read();
          if (done) break;
          if (value !== undefined) {
            const text =
              typeof value === "string" ? value : decoder.decode(value, { stream: true });
            if (text.length > 0) {
              pushSseChunk(text);
            }
          }
        }
      } finally {
        reader.releaseLock();
      }
    } else {
      for await (const chunk of stream) {
        if (consumeOpts?.signal?.aborted) break;
        const text = typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
        if (text.length > 0) {
          pushSseChunk(text);
        }
      }
    }

    const trailingBytes = decoder.decode();
    if (trailingBytes.length > 0) {
      pushSseChunk(trailingBytes);
    }
    return end();
  };

  const reset = (): AgUiAdapterSnapshot => {
    sseParser.reset();
    streamParser.reset();
    status = "idle";
    threadId = undefined;
    runId = undefined;
    activeStep = undefined;
    completedSteps = [];
    messages = [];
    messageIndexById = new Map();
    currentMessageId = null;
    autoMessageCounter = 0;
    toolCalls = [];
    toolCallIndexById = new Map();
    state = {};
    errors = [];
    return notify();
  };

  const subscribe = (listener: (snapshot: AgUiAdapterSnapshot) => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return {
    streamParser,
    pushEvent,
    pushSseChunk,
    end,
    consumeStream,
    getSnapshot: buildSnapshot,
    subscribe,
    reset,
  };
}
