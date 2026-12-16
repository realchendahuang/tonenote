import { Maximize2, Minimize2 } from "lucide-react";
import * as React from "react";
import { z } from "zod";
import { ToneStreamMarkdown } from "../../../registry/systems/brands/tone/modules/ai-stream.tsx";
import {
  createToneDiffHunks,
  ToneArtifactCanvas,
  type ToneArtifactVersion,
} from "../../../registry/systems/brands/tone/modules/ai.tsx";
import { toneCn } from "../../../registry/systems/brands/tone/modules/cn.ts";
import { ToneBadge } from "../../../registry/systems/brands/tone/modules/ui/badge.tsx";
import { ToneButton } from "../../../registry/systems/brands/tone/modules/ui/button.tsx";
import { toneCatalog, type ToneCatalog } from "./catalog.ts";
import {
  isForbiddenObjectKey,
  isPlainObject,
  parseToneSpecStream,
  sanitizePlainValue,
  type ToneActionHandler,
  type ToneApprovalHandler,
  type ToneGenUIEventBus,
  type ToneSpec,
  type ToneStateChange,
  type ToneStreamSegment,
  type ToneValidationViolation,
} from "./core/index.ts";
import { toneRegistry, type ToneRegistry } from "./registry.tsx";
import { ToneSpecRenderer } from "./renderer.tsx";

// ── State Persistence Contracts ──────────────────────────────────────────────

export interface TonePromptSubmissionRecord {
  readonly promptId: string;
  readonly status: "submitted" | "cancelled";
  readonly formState: Readonly<Record<string, unknown>>;
  readonly submittedAt: number;
}

export interface TonePersistedMessageState {
  readonly version: 1;
  readonly messageId: string;
  readonly statesBySegment: Readonly<Record<string, Readonly<Record<string, unknown>>>>;
  readonly promptSubmissions?: Readonly<Record<string, TonePromptSubmissionRecord>>;
  readonly updatedAt: number;
}

/**
 * Serializes interactive `ToneGenUIMessage` state (bound control values & HITL
 * prompt submissions) into a sanitized JSON string safe for storage/hydration.
 */
export function serializeToneMessageState(state: TonePersistedMessageState): string {
  const sanitizedStates: Record<string, Record<string, unknown>> = {};
  if (isPlainObject(state.statesBySegment)) {
    for (const [segId, segState] of Object.entries(state.statesBySegment)) {
      if (isForbiddenObjectKey(segId)) continue;
      if (isPlainObject(segState)) {
        sanitizedStates[segId] = sanitizePlainValue(segState) as Record<string, unknown>;
      }
    }
  }

  let sanitizedPrompts: Record<string, TonePromptSubmissionRecord> | undefined;
  if (state.promptSubmissions && isPlainObject(state.promptSubmissions)) {
    sanitizedPrompts = {};
    for (const [promptId, rec] of Object.entries(state.promptSubmissions)) {
      if (isForbiddenObjectKey(promptId)) continue;
      if (!isPlainObject(rec)) continue;
      sanitizedPrompts[promptId] = {
        promptId: typeof rec.promptId === "string" ? rec.promptId : promptId,
        status: rec.status === "cancelled" ? "cancelled" : "submitted",
        formState: isPlainObject(rec.formState)
          ? (sanitizePlainValue(rec.formState) as Record<string, unknown>)
          : {},
        submittedAt: typeof rec.submittedAt === "number" ? rec.submittedAt : Date.now(),
      };
    }
  }

  const payload: TonePersistedMessageState = {
    version: 1,
    messageId: state.messageId,
    statesBySegment: sanitizedStates,
    ...(sanitizedPrompts ? { promptSubmissions: sanitizedPrompts } : {}),
    updatedAt: typeof state.updatedAt === "number" ? state.updatedAt : Date.now(),
  };

  return JSON.stringify(payload);
}

/**
 * Safely restores a serialized `TonePersistedMessageState`, stripping any
 * prototype-pollution keys and returning `null` for malformed payloads.
 */
export function deserializeToneMessageState(raw: string): TonePersistedMessageState | null {
  if (typeof raw !== "string" || raw.trim().length === 0) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }

  if (!isPlainObject(parsed)) return null;
  if (parsed.version !== 1) return null;
  if (typeof parsed.messageId !== "string" || parsed.messageId.length === 0) return null;
  if (!isPlainObject(parsed.statesBySegment)) return null;

  try {
    const statesBySegment: Record<string, Readonly<Record<string, unknown>>> = {};
    for (const [segId, segState] of Object.entries(parsed.statesBySegment)) {
      if (isForbiddenObjectKey(segId)) continue;
      if (isPlainObject(segState)) {
        statesBySegment[segId] = sanitizePlainValue(segState) as Record<string, unknown>;
      }
    }

    let promptSubmissions: Record<string, TonePromptSubmissionRecord> | undefined;
    if (isPlainObject(parsed.promptSubmissions)) {
      promptSubmissions = {};
      for (const [key, entry] of Object.entries(parsed.promptSubmissions)) {
        if (isForbiddenObjectKey(key)) continue;
        if (!isPlainObject(entry)) continue;
        promptSubmissions[key] = {
          promptId: typeof entry.promptId === "string" ? entry.promptId : key,
          status: entry.status === "cancelled" ? "cancelled" : "submitted",
          formState: isPlainObject(entry.formState)
            ? (sanitizePlainValue(entry.formState) as Record<string, unknown>)
            : {},
          submittedAt: typeof entry.submittedAt === "number" ? entry.submittedAt : 0,
        };
      }
    }

    return {
      version: 1,
      messageId: parsed.messageId,
      statesBySegment,
      ...(promptSubmissions ? { promptSubmissions } : {}),
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : 0,
    };
  } catch {
    return null;
  }
}

// ── Vercel AI SDK Tool Adapters: `present` (Non-Blocking) vs `prompt` (HITL Blocking) ──

const TONE_SPEC_ELEMENT_SCHEMA = z.object({
  type: z.string().min(1),
  props: z.record(z.string(), z.unknown()),
  children: z.array(z.string()).optional(),
  visible: z.unknown().optional(),
  repeat: z
    .object({
      statePath: z.string().startsWith("/"),
      key: z.string().optional(),
    })
    .optional(),
  validate: z.record(z.string(), z.unknown()).optional(),
  slot: z.string().optional(),
  on: z.record(z.string(), z.unknown()).optional(),
  watch: z.record(z.string(), z.unknown()).optional(),
});

const TONE_SPEC_TOOL_SCHEMA = z.object({
  root: z.string().min(1),
  elements: z.record(z.string(), TONE_SPEC_ELEMENT_SCHEMA),
  state: z.record(z.string(), z.unknown()).optional(),
});

export const tonePresentToolInputSchema = z.object({
  title: z.string().optional().describe("Display title shown on the card or Artifact Canvas"),
  summary: z.string().optional().describe("Concise textual summary accompanying the UI"),
  spec: TONE_SPEC_TOOL_SCHEMA.describe("Flat ToneSpec ({ root, elements, state })"),
  openInCanvas: z.boolean().optional().describe("Hint to open directly in ToneArtifactCanvas"),
});

export const tonePromptToolInputSchema = z.object({
  promptId: z
    .string()
    .min(1)
    .describe("Stable identifier correlating the HITL form prompt with its submitted state"),
  title: z.string().optional().describe("Prompt heading explaining what input is requested"),
  instructions: z.string().optional().describe("Guidance for the human user filling out the form"),
  submitAction: z
    .string()
    .optional()
    .describe('Catalog action name that completes this prompt (default "submitForm")'),
  spec: TONE_SPEC_TOOL_SCHEMA.describe(
    "Interactive ToneSpec containing validated form fields and a submit action"
  ),
});

export interface TonePresentToolInput {
  readonly title?: string;
  readonly summary?: string;
  readonly spec: ToneSpec;
  readonly openInCanvas?: boolean;
}

export interface TonePromptToolInput {
  readonly promptId: string;
  readonly title?: string;
  readonly instructions?: string;
  readonly submitAction?: string;
  readonly spec: ToneSpec;
}

export type TonePresentToolResult =
  | {
      readonly kind: "present";
      readonly status: "presented";
      readonly blocking: false;
      readonly title?: string;
      readonly summary?: string;
      readonly openInCanvas?: boolean;
      readonly spec: ToneSpec;
    }
  | {
      readonly kind: "present";
      readonly status: "validation_error";
      readonly blocking: false;
      readonly code: string;
      readonly message: string;
      readonly issues: readonly string[];
    };

export interface TonePromptToolResult {
  readonly kind: "prompt";
  readonly status: "submitted" | "cancelled";
  readonly blocking: true;
  readonly promptId: string;
  readonly formId?: string;
  readonly formState: Readonly<Record<string, unknown>>;
  readonly submittedAt: number;
}

export interface TonePresentToolDefinition {
  readonly kind: "present";
  readonly blocking: false;
  readonly description: string;
  readonly inputSchema: typeof tonePresentToolInputSchema;
  readonly parameters: typeof tonePresentToolInputSchema;
  readonly execute: (input: TonePresentToolInput) => Promise<TonePresentToolResult>;
}

/**
 * HITL blocking prompt tool definition: intentionally omits `execute` so
 * Vercel AI SDK / agent loops pause until the human submits the generated form
 * and the client posts back `TonePromptToolResult` (`addToolResult`).
 */
export interface TonePromptToolDefinition {
  readonly kind: "prompt";
  readonly blocking: true;
  readonly description: string;
  readonly inputSchema: typeof tonePromptToolInputSchema;
  readonly parameters: typeof tonePromptToolInputSchema;
  readonly execute?: undefined;
}

export interface ToneGenUIToolsBundle {
  readonly present: TonePresentToolDefinition;
  readonly prompt: TonePromptToolDefinition;
}

export interface CreateToneGenUIToolsOptions {
  readonly catalog?: ToneCatalog;
  readonly onPresent?: (result: TonePresentToolResult) => void | Promise<void>;
  readonly presentDescription?: string;
  readonly promptDescription?: string;
}

/**
 * Builds canonical dual-semantics Generative UI tools natively compatible with
 * Vercel AI SDK (`streamText` / `generateText` / `useChat`):
 * - `present`: non-blocking rich UI display (executes immediately after catalog validation)
 * - `prompt`: HITL blocking interactive form collection (omits `execute`, suspending the
 *   agent turn until the user submits the form and `formState` is returned)
 */
export function createToneGenUITools(options?: CreateToneGenUIToolsOptions): ToneGenUIToolsBundle {
  const catalog = options?.catalog ?? toneCatalog;

  const present: TonePresentToolDefinition = {
    kind: "present",
    blocking: false,
    description:
      options?.presentDescription ??
      "Render a non-blocking interactive Tone UI view (dashboards, charts, tables, summaries, diffs) directly in the conversation without pausing for user submission.",
    inputSchema: tonePresentToolInputSchema,
    parameters: tonePresentToolInputSchema,
    execute: async (input: TonePresentToolInput): Promise<TonePresentToolResult> => {
      const sanitizedSpec = sanitizePlainValue(input.spec) as ToneSpec;
      const check = catalog.validateSpec(sanitizedSpec);
      const result: TonePresentToolResult = check.ok
        ? {
            kind: "present",
            status: "presented",
            blocking: false,
            ...(input.title ? { title: input.title } : {}),
            ...(input.summary ? { summary: input.summary } : {}),
            ...(input.openInCanvas !== undefined ? { openInCanvas: input.openInCanvas } : {}),
            spec: check.data,
          }
        : {
            kind: "present",
            status: "validation_error",
            blocking: false,
            code: check.code,
            message: check.message,
            issues: check.issues,
          };

      await options?.onPresent?.(result);
      return result;
    },
  };

  const prompt: TonePromptToolDefinition = {
    kind: "prompt",
    blocking: true,
    description:
      options?.promptDescription ??
      "Pause the agent turn and render a human-in-the-loop (HITL) Tone UI form to collect structured inputs or approvals from the user. Execution resumes automatically once the user submits `formState`.",
    inputSchema: tonePromptToolInputSchema,
    parameters: tonePromptToolInputSchema,
  };

  return { present, prompt };
}

/**
 * Creates a sanitized tool result payload for resolving a pending HITL `prompt`
 * tool call (pass directly to Vercel AI SDK `addToolResult` / `addToolOutput`).
 */
export function createTonePromptToolResult(
  promptId: string,
  formState: Readonly<Record<string, unknown>>,
  options?: {
    readonly status?: "submitted" | "cancelled";
    readonly formId?: string;
    readonly submittedAt?: number;
  }
): TonePromptToolResult {
  return {
    kind: "prompt",
    status: options?.status ?? "submitted",
    blocking: true,
    promptId,
    ...(options?.formId ? { formId: options.formId } : {}),
    formState: sanitizePlainValue(formState) as Record<string, unknown>,
    submittedAt: options?.submittedAt ?? Date.now(),
  };
}

export interface ToneChatToolPartLike {
  readonly type?: string;
  readonly toolName?: string;
  readonly state?: string;
  readonly output?: unknown;
  readonly result?: unknown;
}

export interface ToneChatMessageLike {
  readonly role?: string;
  readonly parts?: ReadonlyArray<ToneChatToolPartLike>;
  readonly toolInvocations?: ReadonlyArray<{
    readonly toolName?: string;
    readonly state?: string;
    readonly result?: unknown;
  }>;
}

function isResolvedPromptOutput(output: unknown): boolean {
  if (!isPlainObject(output)) return false;
  if (
    output.kind === "prompt" &&
    (output.status === "submitted" || output.status === "cancelled")
  ) {
    return true;
  }
  return isPlainObject(output.formState);
}

function extractPromptToolEntries(
  message: ToneChatMessageLike,
  promptToolName: string
): Array<{ readonly resolved: boolean }> {
  const entries: Array<{ readonly resolved: boolean }> = [];

  if (Array.isArray(message.parts)) {
    for (const part of message.parts) {
      if (!part || typeof part !== "object") continue;
      const isPromptPart =
        part.type === `tool-${promptToolName}` ||
        ((part.type === "tool-invocation" || part.type === "dynamic-tool") &&
          part.toolName === promptToolName);
      if (!isPromptPart) continue;

      const resolvedState = part.state === "output-available" || part.state === "result";
      const payload = part.output ?? part.result;
      entries.push({
        resolved: resolvedState && isResolvedPromptOutput(payload),
      });
    }
  }

  if (Array.isArray(message.toolInvocations)) {
    for (const inv of message.toolInvocations) {
      if (!inv || inv.toolName !== promptToolName) continue;
      const resolvedState = inv.state === "result" || inv.state === "output-available";
      entries.push({
        resolved: resolvedState && isResolvedPromptOutput(inv.result),
      });
    }
  }

  return entries;
}

/**
 * Predicate compatible with Vercel AI SDK `useChat({ sendAutomaticallyWhen })`
 * (accepts either `{ messages }` or a raw message array). Returns `true` only
 * when the latest assistant message contains one or more HITL `prompt` tool calls
 * and EVERY `prompt` call has been resolved with submitted `formState`—preventing
 * non-blocking `present` calls or still-pending forms from triggering premature turns.
 */
export function shouldContinueAfterTonePrompt(
  input:
    | ReadonlyArray<ToneChatMessageLike>
    | { readonly messages: ReadonlyArray<ToneChatMessageLike> },
  options?: { readonly promptToolName?: string }
): boolean {
  const messages: readonly ToneChatMessageLike[] = Array.isArray(input)
    ? input
    : "messages" in input
      ? input.messages
      : [];
  if (!Array.isArray(messages) || messages.length === 0) return false;
  const last = messages[messages.length - 1];
  if (!last || last.role !== "assistant") return false;

  const promptToolName = options?.promptToolName ?? "prompt";
  const promptCalls = extractPromptToolEntries(last, promptToolName);
  if (promptCalls.length === 0) return false;
  return promptCalls.every((entry) => entry.resolved);
}

// ── ToneGenUIMessage Component ───────────────────────────────────────────────

export interface ToneGenUIArtifactVersion {
  readonly id: string;
  readonly label: string;
  readonly spec: ToneSpec;
  readonly timestamp?: string;
  readonly summary?: string;
}

export interface TonePromptSubmissionPayload {
  readonly promptId: string;
  readonly formId?: string;
  readonly formState: Readonly<Record<string, unknown>>;
  readonly submittedAt: number;
  readonly toolResult: TonePromptToolResult;
}

export interface ToneChatActionContinueEvent {
  readonly messageId: string;
  readonly segmentId: string;
  readonly action: string;
  readonly params: Readonly<Record<string, unknown>>;
  readonly state: Readonly<Record<string, unknown>>;
}

export interface ToneGenUIMessageProps {
  readonly messageId?: string;
  /** Raw Markdown + ` ```tone-ui ` fenced stream content (parsed incrementally). */
  readonly content?: string;
  /** Pre-parsed segments (e.g. directly from `useToneSpecStream`). */
  readonly segments?: readonly ToneStreamSegment[];
  /** Direct standalone `ToneSpec` (e.g. from a `present` or `prompt` tool call). */
  readonly spec?: ToneSpec;
  /** Tool semantics mode: `"present"` (non-blocking) or `"prompt"` (HITL form collection). */
  readonly toolMode?: "present" | "prompt";
  /** Correlates HITL `prompt` form submissions. */
  readonly promptId?: string;
  /** Controlled HITL resolution flag (when already submitted in message history). */
  readonly promptResolved?: boolean;
  /** Invoked when a HITL `prompt` form is submitted with validated `formState`. */
  readonly onPromptSubmit?: (payload: TonePromptSubmissionPayload) => void | Promise<void>;
  /** Title displayed in the inline UI bar & expanded `ToneArtifactCanvas`. */
  readonly title?: string;
  /** Optional explicit spec version history for Diff & version switching inside `ToneArtifactCanvas`. */
  readonly versions?: readonly ToneGenUIArtifactVersion[];
  readonly isStreaming?: boolean;
  readonly registry?: ToneRegistry;
  readonly state?: Readonly<Record<string, unknown>>;
  readonly onStateChange?: (
    nextState: Readonly<Record<string, unknown>>,
    changes: readonly ToneStateChange[],
    segmentId: string
  ) => void;
  /** Previously serialized or structured message state for reload persistence. */
  readonly persistedState?: TonePersistedMessageState | string | null;
  /** Emitted whenever interactive UI state or prompt submissions change. */
  readonly onPersistState?: (serialized: string, parsed: TonePersistedMessageState) => void;
  readonly actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
  /** Action feedback loop callback enabling button clicks inside GenUI to continue the chat. */
  readonly onActionContinue?: (event: ToneChatActionContinueEvent) => void | Promise<void>;
  readonly onApprovalRequired?: ToneApprovalHandler;
  readonly allowDestructiveWithoutApproval?: boolean;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly eventBus?: ToneGenUIEventBus;
  /** Enables the one-click expand button to `ToneArtifactCanvas` (default `true`). */
  readonly enableArtifactCanvas?: boolean;
  readonly defaultCanvasOpen?: boolean;
  readonly locale?: "zh" | "en";
  readonly className?: string;
}

const BUILTIN_LOCAL_ACTIONS = new Set(["setState", "toggleState", "resetState"]);

/**
 * Conversational Generative UI message component uniting:
 * - Zero-flicker streaming Markdown (`ToneStreamMarkdown`)
 * - Inline reactive `ToneSpecRenderer` blocks from mixed fences or tool calls
 * - One-click expansion into `ToneArtifactCanvas` (Preview / Spec JSON / Diff / Version switching)
 * - Persistent interactive control state (`serializeToneMessageState` / `deserializeToneMessageState`)
 * - Action feedback continuation (`onActionContinue`) and HITL `prompt` form submission (`onPromptSubmit`)
 */
export function ToneGenUIMessage({
  messageId = "tone-genui-msg",
  content,
  segments: providedSegments,
  spec: directSpec,
  toolMode = "present",
  promptId,
  promptResolved,
  onPromptSubmit,
  title,
  versions: providedVersions,
  isStreaming = false,
  registry = toneRegistry as unknown as ToneRegistry,
  state: initialState,
  onStateChange,
  persistedState,
  onPersistState,
  actionHandlers,
  onActionContinue,
  onApprovalRequired,
  allowDestructiveWithoutApproval = false,
  onValidationError,
  eventBus,
  enableArtifactCanvas = true,
  defaultCanvasOpen = false,
  locale = "en",
  className = "",
}: ToneGenUIMessageProps) {
  const isZh = locale === "zh";
  const resolvedPromptId = promptId ?? `${messageId}-prompt`;

  // Hydrate persisted state once on mount (supports JSON string or structured object)
  const hydratedPersisted = React.useMemo<TonePersistedMessageState | null>(() => {
    if (!persistedState) return null;
    if (typeof persistedState === "string") {
      return deserializeToneMessageState(persistedState);
    }
    return persistedState;
  }, [persistedState]);

  const [segmentStates, setSegmentStates] = React.useState<
    Record<string, Readonly<Record<string, unknown>>>
  >(() => ({ ...hydratedPersisted?.statesBySegment }));

  const [promptSubmissions, setPromptSubmissions] = React.useState<
    Record<string, TonePromptSubmissionRecord>
  >(() => ({ ...hydratedPersisted?.promptSubmissions }));

  const segmentStatesRef = React.useRef(segmentStates);
  segmentStatesRef.current = segmentStates;
  const promptSubmissionsRef = React.useRef(promptSubmissions);
  promptSubmissionsRef.current = promptSubmissions;

  // Derive mixed Markdown + Spec segments from props
  const resolvedSegments = React.useMemo<readonly ToneStreamSegment[]>(() => {
    if (providedSegments) return providedSegments;
    if (typeof content === "string" && content.length > 0) {
      const parsed = parseToneSpecStream(content);
      if (parsed.segments.length > 0) return parsed.segments;
      if (parsed.hasSpec) {
        return [
          {
            kind: "spec",
            id: "spec-1",
            spec: parsed.spec,
            patches: parsed.patches,
            isComplete: !isStreaming,
          },
        ];
      }
      return [{ kind: "markdown", id: "md-1", text: content }];
    }
    if (directSpec) {
      return [
        {
          kind: "spec",
          id: "spec-direct",
          spec: directSpec,
          patches: [],
          isComplete: !isStreaming,
        },
      ];
    }
    return [];
  }, [providedSegments, content, directSpec, isStreaming]);

  const firstSpecSegmentId = React.useMemo(
    () => resolvedSegments.find((s) => s.kind === "spec")?.id ?? null,
    [resolvedSegments]
  );

  const [canvasSegmentId, setCanvasSegmentId] = React.useState<string | null>(() =>
    defaultCanvasOpen ? firstSpecSegmentId : null
  );

  // Track automatic spec version snapshots per segment for Canvas Diff & version switching
  const [autoVersionsBySegment, setAutoVersionsBySegment] = React.useState<
    Record<string, readonly ToneGenUIArtifactVersion[]>
  >({});

  React.useEffect(() => {
    if (providedVersions && providedVersions.length > 0) return;
    setAutoVersionsBySegment((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const seg of resolvedSegments) {
        if (seg.kind !== "spec" || !seg.spec.root) continue;
        const list = next[seg.id] ?? [];
        const latest = list[list.length - 1];
        const currJson = JSON.stringify(seg.spec);
        const latestJson = latest ? JSON.stringify(latest.spec) : null;
        if (currJson !== latestJson) {
          const verNum = list.length + 1;
          next[seg.id] = [
            ...list,
            {
              id: `v${verNum}`,
              label: `v${verNum}`,
              spec: seg.spec,
              summary: verNum === 1 ? "Initial spec" : `Update #${verNum}`,
            },
          ];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [resolvedSegments, providedVersions]);

  const emitPersist = React.useCallback(
    (
      nextStates: Record<string, Readonly<Record<string, unknown>>>,
      nextPrompts: Record<string, TonePromptSubmissionRecord>
    ) => {
      if (!onPersistState) return;
      const record: TonePersistedMessageState = {
        version: 1,
        messageId,
        statesBySegment: nextStates,
        ...(Object.keys(nextPrompts).length > 0 ? { promptSubmissions: nextPrompts } : {}),
        updatedAt: Date.now(),
      };
      onPersistState(serializeToneMessageState(record), record);
    },
    [messageId, onPersistState]
  );

  const handleSegmentStateChange = React.useCallback(
    (
      segmentId: string,
      nextState: Readonly<Record<string, unknown>>,
      changes: readonly ToneStateChange[]
    ) => {
      const updatedStates = {
        ...segmentStatesRef.current,
        [segmentId]: nextState,
      };
      segmentStatesRef.current = updatedStates;
      setSegmentStates(updatedStates);
      emitPersist(updatedStates, promptSubmissionsRef.current);
      onStateChange?.(nextState, changes, segmentId);
    },
    [emitPersist, onStateChange]
  );

  const buildSegmentActionHandlers = React.useCallback(
    (segmentId: string): Readonly<Record<string, ToneActionHandler>> => {
      const merged: Record<string, ToneActionHandler> = {};
      const declaredActionNames = Object.keys(registry.catalog.actions);

      for (const actionName of declaredActionNames) {
        const userHandler = actionHandlers?.[actionName];
        const isPromptSubmitAction = toolMode === "prompt" && actionName === "submitForm";

        if (
          !userHandler &&
          !isPromptSubmitAction &&
          (!onActionContinue || BUILTIN_LOCAL_ACTIONS.has(actionName))
        ) {
          continue;
        }

        merged[actionName] = async (params, ctx) => {
          if (userHandler) {
            await userHandler(params, ctx);
          }

          const liveSnapshot = sanitizePlainValue(ctx.state) as Record<string, unknown>;

          if (isPromptSubmitAction) {
            const submittedAt = Date.now();
            const formId = typeof params.formId === "string" ? params.formId : undefined;
            const formState = isPlainObject(params.payload)
              ? (sanitizePlainValue(params.payload) as Record<string, unknown>)
              : liveSnapshot;
            const toolResult = createTonePromptToolResult(resolvedPromptId, formState, {
              status: "submitted",
              formId,
              submittedAt,
            });
            const submissionRecord: TonePromptSubmissionRecord = {
              promptId: resolvedPromptId,
              status: "submitted",
              formState,
              submittedAt,
            };
            const nextPrompts = {
              ...promptSubmissionsRef.current,
              [resolvedPromptId]: submissionRecord,
            };
            promptSubmissionsRef.current = nextPrompts;
            setPromptSubmissions(nextPrompts);
            emitPersist(segmentStatesRef.current, nextPrompts);

            await onPromptSubmit?.({
              promptId: resolvedPromptId,
              formId,
              formState,
              submittedAt,
              toolResult,
            });
          }

          if (onActionContinue && !BUILTIN_LOCAL_ACTIONS.has(actionName)) {
            await onActionContinue({
              messageId,
              segmentId,
              action: actionName,
              params,
              state: liveSnapshot,
            });
          }
        };
      }

      return merged;
    },
    [
      actionHandlers,
      emitPersist,
      messageId,
      onActionContinue,
      onPromptSubmit,
      registry.catalog.actions,
      resolvedPromptId,
      toolMode,
    ]
  );

  const isPromptSubmitted =
    Boolean(promptResolved) || promptSubmissions[resolvedPromptId]?.status === "submitted";

  const renderSpecBlock = React.useCallback(
    (segmentId: string, spec: ToneSpec, segComplete: boolean) => {
      const mergedInitialState: Record<string, unknown> = {
        ...initialState,
        ...segmentStates[segmentId],
      };
      const handlers = buildSegmentActionHandlers(segmentId);
      return (
        <ToneSpecRenderer
          spec={spec}
          registry={registry}
          state={Object.keys(mergedInitialState).length > 0 ? mergedInitialState : undefined}
          isStreaming={isStreaming && !segComplete}
          onStateChange={(next, changes) => handleSegmentStateChange(segmentId, next, changes)}
          actionHandlers={handlers}
          onApprovalRequired={onApprovalRequired}
          allowDestructiveWithoutApproval={allowDestructiveWithoutApproval}
          onValidationError={onValidationError}
          eventBus={eventBus}
        />
      );
    },
    [
      allowDestructiveWithoutApproval,
      buildSegmentActionHandlers,
      eventBus,
      handleSegmentStateChange,
      initialState,
      isStreaming,
      onApprovalRequired,
      onValidationError,
      registry,
      segmentStates,
    ]
  );

  const activeCanvasSegment = canvasSegmentId
    ? resolvedSegments.find((s) => s.kind === "spec" && s.id === canvasSegmentId)
    : undefined;

  const canvasVersions = React.useMemo<ToneArtifactVersion[]>(() => {
    if (!activeCanvasSegment || activeCanvasSegment.kind !== "spec") return [];
    const sourceVersions: readonly ToneGenUIArtifactVersion[] =
      providedVersions && providedVersions.length > 0
        ? providedVersions
        : (autoVersionsBySegment[activeCanvasSegment.id] ?? [
            {
              id: "v1",
              label: "v1",
              spec: activeCanvasSegment.spec,
              summary: "Current spec",
            },
          ]);

    return sourceVersions.map((ver, idx) => {
      const code = JSON.stringify(ver.spec, null, 2);
      const prevCode = idx > 0 ? JSON.stringify(sourceVersions[idx - 1]!.spec, null, 2) : undefined;
      const hunks =
        prevCode !== undefined
          ? createToneDiffHunks(prevCode, code, { filename: `${ver.id}.tone-spec.json` })
          : undefined;
      return {
        id: ver.id,
        label: ver.label,
        timestamp: ver.timestamp,
        summary: ver.summary,
        code,
        language: "json",
        filename: `${ver.id}.tone-spec.json`,
        hunks,
        preview: renderSpecBlock(activeCanvasSegment.id, ver.spec, activeCanvasSegment.isComplete),
      };
    });
  }, [activeCanvasSegment, providedVersions, autoVersionsBySegment, renderSpecBlock]);

  return (
    <div
      data-slot="tone-genui-message"
      data-message-id={messageId}
      data-tool-mode={toolMode}
      className={toneCn("flex w-full min-w-0 flex-col gap-3", className)}
    >
      {resolvedSegments.map((segment) => {
        if (segment.kind === "markdown") {
          if (!segment.text.trim()) return null;
          return (
            <div key={segment.id} data-slot="tone-genui-markdown" className="min-w-0">
              <ToneStreamMarkdown
                content={segment.text}
                mode={isStreaming ? "streaming" : "static"}
                isAnimating={isStreaming}
                locale={locale}
              />
            </div>
          );
        }

        const isExpanded = canvasSegmentId === segment.id;
        return (
          <div
            key={segment.id}
            data-slot="tone-genui-spec-block"
            data-segment-id={segment.id}
            className="flex min-w-0 flex-col gap-2"
          >
            {(enableArtifactCanvas || title || toolMode === "prompt") && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="truncate text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                    {title ?? (isZh ? "交互界面" : "Interactive UI")}
                  </span>
                  {toolMode === "prompt" && (
                    <ToneBadge tone={isPromptSubmitted ? "success" : "warning"}>
                      {isPromptSubmitted
                        ? isZh
                          ? "已提交"
                          : "Submitted"
                        : isZh
                          ? "等待输入"
                          : "Awaiting input"}
                    </ToneBadge>
                  )}
                </div>
                {enableArtifactCanvas && (
                  <ToneButton
                    type="button"
                    variant="ghost"
                    size="xs"
                    sound={false}
                    data-slot="tone-genui-expand-canvas"
                    onClick={() => setCanvasSegmentId(isExpanded ? null : segment.id)}
                  >
                    {isExpanded ? (
                      <>
                        <Minimize2 size={13} strokeWidth={1.5} absoluteStrokeWidth />
                        <span>{isZh ? "收起画布" : "Collapse Canvas"}</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 size={13} strokeWidth={1.5} absoluteStrokeWidth />
                        <span>{isZh ? "展开画布" : "Expand Canvas"}</span>
                      </>
                    )}
                  </ToneButton>
                )}
              </div>
            )}

            {!isExpanded && (
              <div data-slot="tone-genui-inline-renderer" className="min-w-0">
                {renderSpecBlock(segment.id, segment.spec, segment.isComplete)}
              </div>
            )}
          </div>
        );
      })}

      {activeCanvasSegment && activeCanvasSegment.kind === "spec" && canvasVersions.length > 0 && (
        <div data-slot="tone-genui-artifact-canvas" className="min-w-0">
          <ToneArtifactCanvas
            title={title ?? (isZh ? "Tone GenUI 画布" : "Tone GenUI Artifact")}
            typeLabel="Tone Spec"
            versions={canvasVersions}
            defaultVersionId={canvasVersions[canvasVersions.length - 1]?.id}
            defaultViewMode="preview"
            streaming={isStreaming}
            locale={locale}
            onClose={() => setCanvasSegmentId(null)}
          />
        </div>
      )}
    </div>
  );
}
