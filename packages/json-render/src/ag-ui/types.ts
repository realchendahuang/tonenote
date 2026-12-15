/**
 * Zero-dependency AG-UI (Agent-User Interaction) Protocol event types.
 *
 * Full coverage of the standard AG-UI wire protocol without depending on
 * `@ag-ui/core` or any third-party SDK.
 */

import type { ToneStreamSnapshot } from "../core/index.ts";

export const AGUIEventType = {
  RUN_STARTED: "RUN_STARTED",
  RUN_FINISHED: "RUN_FINISHED",
  RUN_ERROR: "RUN_ERROR",
  STEP_STARTED: "STEP_STARTED",
  STEP_FINISHED: "STEP_FINISHED",
  TEXT_MESSAGE_START: "TEXT_MESSAGE_START",
  TEXT_MESSAGE_CONTENT: "TEXT_MESSAGE_CONTENT",
  TEXT_MESSAGE_END: "TEXT_MESSAGE_END",
  TEXT_MESSAGE_CHUNK: "TEXT_MESSAGE_CHUNK",
  TOOL_CALL_START: "TOOL_CALL_START",
  TOOL_CALL_ARGS: "TOOL_CALL_ARGS",
  TOOL_CALL_END: "TOOL_CALL_END",
  TOOL_CALL_RESULT: "TOOL_CALL_RESULT",
  TOOL_CALL_CHUNK: "TOOL_CALL_CHUNK",
  STATE_SNAPSHOT: "STATE_SNAPSHOT",
  STATE_DELTA: "STATE_DELTA",
  MESSAGES_SNAPSHOT: "MESSAGES_SNAPSHOT",
  CUSTOM: "CUSTOM",
  RAW: "RAW",
} as const;

export type AgUiEventTypeName = (typeof AGUIEventType)[keyof typeof AGUIEventType];

export interface AgUiBaseEvent {
  readonly type: AgUiEventTypeName;
  readonly timestamp?: number;
  readonly rawEvent?: unknown;
}

export interface AgUiRunStartedEvent extends AgUiBaseEvent {
  readonly type: "RUN_STARTED";
  readonly threadId?: string;
  readonly runId?: string;
}

export interface AgUiRunFinishedEvent extends AgUiBaseEvent {
  readonly type: "RUN_FINISHED";
  readonly threadId?: string;
  readonly runId?: string;
  readonly result?: unknown;
}

export interface AgUiRunErrorEvent extends AgUiBaseEvent {
  readonly type: "RUN_ERROR";
  readonly message: string;
  readonly code?: string;
  readonly error?: unknown;
}

export interface AgUiStepStartedEvent extends AgUiBaseEvent {
  readonly type: "STEP_STARTED";
  readonly stepName: string;
}

export interface AgUiStepFinishedEvent extends AgUiBaseEvent {
  readonly type: "STEP_FINISHED";
  readonly stepName: string;
}

export type AgUiMessageRole =
  | "assistant"
  | "user"
  | "system"
  | "developer"
  | "tool"
  | (string & {});

export interface AgUiTextMessageStartEvent extends AgUiBaseEvent {
  readonly type: "TEXT_MESSAGE_START";
  readonly messageId: string;
  readonly role?: AgUiMessageRole;
}

export interface AgUiTextMessageContentEvent extends AgUiBaseEvent {
  readonly type: "TEXT_MESSAGE_CONTENT";
  readonly messageId: string;
  readonly delta: string;
}

export interface AgUiTextMessageEndEvent extends AgUiBaseEvent {
  readonly type: "TEXT_MESSAGE_END";
  readonly messageId: string;
}

export interface AgUiTextMessageChunkEvent extends AgUiBaseEvent {
  readonly type: "TEXT_MESSAGE_CHUNK";
  readonly messageId?: string;
  readonly role?: AgUiMessageRole;
  readonly delta?: string;
}

export interface AgUiToolCallStartEvent extends AgUiBaseEvent {
  readonly type: "TOOL_CALL_START";
  readonly toolCallId: string;
  readonly toolCallName: string;
  readonly parentMessageId?: string;
}

export interface AgUiToolCallArgsEvent extends AgUiBaseEvent {
  readonly type: "TOOL_CALL_ARGS";
  readonly toolCallId: string;
  readonly delta: string;
}

export interface AgUiToolCallEndEvent extends AgUiBaseEvent {
  readonly type: "TOOL_CALL_END";
  readonly toolCallId: string;
}

export interface AgUiToolCallResultEvent extends AgUiBaseEvent {
  readonly type: "TOOL_CALL_RESULT";
  readonly messageId?: string;
  readonly toolCallId: string;
  readonly content: string;
  readonly role?: "tool";
  readonly isError?: boolean;
  readonly error?: string;
}

export interface AgUiToolCallChunkEvent extends AgUiBaseEvent {
  readonly type: "TOOL_CALL_CHUNK";
  readonly toolCallId?: string;
  readonly toolCallName?: string;
  readonly parentMessageId?: string;
  readonly delta?: string;
}

export type AgUiJsonPatchOp =
  | { readonly op: "add"; readonly path: string; readonly value: unknown }
  | { readonly op: "replace"; readonly path: string; readonly value: unknown }
  | { readonly op: "remove"; readonly path: string }
  | { readonly op: "move"; readonly from: string; readonly path: string }
  | { readonly op: "copy"; readonly from: string; readonly path: string }
  | { readonly op: "test"; readonly path: string; readonly value: unknown };

export interface AgUiStateSnapshotEvent extends AgUiBaseEvent {
  readonly type: "STATE_SNAPSHOT";
  readonly snapshot: Readonly<Record<string, unknown>>;
}

export interface AgUiStateDeltaEvent extends AgUiBaseEvent {
  readonly type: "STATE_DELTA";
  readonly delta: readonly AgUiJsonPatchOp[];
}

export interface AgUiMessage {
  readonly id: string;
  readonly role: AgUiMessageRole;
  readonly content: string;
  readonly isComplete: boolean;
  readonly toolCallId?: string;
  readonly error?: string;
}

export interface AgUiMessagesSnapshotEvent extends AgUiBaseEvent {
  readonly type: "MESSAGES_SNAPSHOT";
  readonly messages: readonly Readonly<{
    readonly id: string;
    readonly role: AgUiMessageRole;
    readonly content?: string;
    readonly toolCallId?: string;
    readonly error?: string;
  }>[];
}

export interface AgUiCustomEvent extends AgUiBaseEvent {
  readonly type: "CUSTOM";
  readonly name: string;
  readonly value: unknown;
}

export interface AgUiRawEvent extends AgUiBaseEvent {
  readonly type: "RAW";
  readonly event: unknown;
  readonly source?: string;
}

export type AgUiEvent =
  | AgUiRunStartedEvent
  | AgUiRunFinishedEvent
  | AgUiRunErrorEvent
  | AgUiStepStartedEvent
  | AgUiStepFinishedEvent
  | AgUiTextMessageStartEvent
  | AgUiTextMessageContentEvent
  | AgUiTextMessageEndEvent
  | AgUiTextMessageChunkEvent
  | AgUiToolCallStartEvent
  | AgUiToolCallArgsEvent
  | AgUiToolCallEndEvent
  | AgUiToolCallResultEvent
  | AgUiToolCallChunkEvent
  | AgUiStateSnapshotEvent
  | AgUiStateDeltaEvent
  | AgUiMessagesSnapshotEvent
  | AgUiCustomEvent
  | AgUiRawEvent;

export type AgUiRunStatus = "idle" | "running" | "finished" | "error";

export type AgUiToolCallStatus = "streaming" | "executing" | "completed" | "error";

export interface AgUiToolCallState {
  readonly id: string;
  readonly name: string;
  readonly parentMessageId?: string;
  readonly args: string;
  /** Last accumulated raw argument string used to deduplicate snapshot-style updates (OpenAI Responses). */
  readonly argsEmittedSoFar: string;
  readonly parsedArgs?: Record<string, unknown>;
  readonly status: AgUiToolCallStatus;
  readonly result?: string;
  readonly error?: string;
}

export interface AgUiSseDiagnostic {
  readonly code: "INVALID_JSON" | "INVALID_EVENT";
  readonly message: string;
  readonly raw: string;
}

export interface AgUiAdapterError {
  readonly code: "RUN_ERROR" | "SSE_PARSE_ERROR" | "STATE_PATCH_ERROR" | "FORBIDDEN_STATE_PATH";
  readonly message: string;
  readonly detail?: unknown;
}

export interface AgUiAdapterSnapshot {
  readonly status: AgUiRunStatus;
  readonly threadId?: string;
  readonly runId?: string;
  readonly activeStep?: string;
  readonly completedSteps: readonly string[];
  readonly messages: readonly AgUiMessage[];
  readonly toolCalls: readonly AgUiToolCallState[];
  readonly state: Readonly<Record<string, unknown>>;
  readonly streamSnapshot: ToneStreamSnapshot;
  readonly errors: readonly AgUiAdapterError[];
}
