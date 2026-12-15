/**
 * Shared types, normalized interaction primitives, message store contracts,
 * and compiler interfaces for `@tone-ui/json-render/channels`.
 *
 * Zero external runtime dependencies — builds exclusively on `../core/`.
 */

import type {
  ActionBinding,
  ActionTrigger,
  FieldValidationRule,
  ToneActionContext,
  ToneActionHandler,
  ToneActionRisk,
  ToneApprovalHandler,
  ToneApprovalRequest,
  ToneCatalogLike,
  ToneComponentCategory,
  ToneFunctionMap,
  ToneFunctionRegistry,
  ToneSpec,
  ToneSpecPatch,
  ToneValidationViolation,
} from "../core/index.ts";

// ── Channel Identifiers & Metadata ───────────────────────────────────────────

export type ToneChannelId =
  | "feishu"
  | "dingtalk"
  | "wecom"
  | "slack"
  | "discord"
  | "teams"
  | "telegram"
  | "email";

export type ToneChannelTheme = "light" | "dark";

export interface ToneChannelValidationIssue {
  readonly code: string;
  readonly path: string;
  readonly message: string;
  readonly severity: "error" | "warning";
}

export interface ToneChannelValidationResult {
  readonly valid: boolean;
  readonly channel: ToneChannelId;
  readonly issues: readonly ToneChannelValidationIssue[];
}

// ── Side-Effect Contracts Produced Alongside Native Platform Payloads ────────

export interface ToneChannelActionRecord {
  readonly actionId: string;
  readonly elementKey: string;
  readonly instanceKey: string;
  readonly componentType: string;
  readonly eventName: string;
  readonly label?: string;
  readonly trigger: ActionTrigger;
  readonly bindings: readonly ActionBinding[];
  readonly resolvedParamsPreview?: Readonly<Record<string, unknown>>;
  readonly risk: ToneActionRisk;
  readonly formScopeKey?: string;
  readonly bindStatePath?: string;
  readonly repeatKey?: string;
  readonly repeatIndex?: number;
}

export interface ToneChannelBindingRecord {
  readonly bindingId: string;
  readonly elementKey: string;
  readonly instanceKey: string;
  readonly componentType: string;
  readonly propName: string;
  readonly statePath: string;
  readonly value: unknown;
  readonly label?: string;
  readonly formScopeKey?: string;
  readonly validateRule?: FieldValidationRule;
  readonly validationError?: string;
}

export interface ToneChannelChartSeriesSummary {
  readonly name: string;
  readonly points: readonly { readonly label: string; readonly value: number }[];
}

export interface ToneChannelChartSummary {
  readonly chartId: string;
  readonly elementKey: string;
  readonly componentType: string;
  readonly title?: string;
  readonly unit?: string;
  readonly total?: number;
  readonly min?: number;
  readonly max?: number;
  readonly series: readonly ToneChannelChartSeriesSummary[];
  readonly summaryText: string;
  readonly asciiBars: string;
  readonly svgPreview: string;
}

export interface ToneChannelWarning {
  readonly code:
    | "DEGRADED_COMPONENT"
    | "TRUNCATED_LIST"
    | "UNSAFE_URL_BLOCKED"
    | "UNSUPPORTED_FEATURE"
    | "FIELD_LIMIT_EXCEEDED"
    | "CALLBACK_DATA_HASHED"
    | "BLOCKED_NODE";
  readonly message: string;
  readonly elementKey?: string;
  readonly componentType?: string;
  readonly degradedTo?: string;
}

export interface ToneChannelCompileResult<TPayload = unknown> {
  readonly channel: ToneChannelId;
  readonly payload: TPayload;
  readonly actions: Readonly<Record<string, ToneChannelActionRecord>>;
  readonly bindings: Readonly<Record<string, ToneChannelBindingRecord>>;
  readonly charts: readonly ToneChannelChartSummary[];
  readonly warnings: readonly ToneChannelWarning[];
  readonly state: Readonly<Record<string, unknown>>;
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly violations: readonly ToneValidationViolation[];
  readonly fallbackText: string;
}

export interface ToneChannelCompileOptions {
  /** Optional strict catalog; defaults to a zero-dependency 58-component Tone channel catalog. */
  readonly catalog?: ToneCatalogLike;
  /** Live state overlay merged atop `spec.state`. */
  readonly state?: Readonly<Record<string, unknown>>;
  /** Optional custom `$fn` pure functions. */
  readonly functions?: ToneFunctionMap | ToneFunctionRegistry;
  /** Pre-existing validation errors (e.g. after an in-place form submission failure). */
  readonly fieldErrors?: Readonly<Record<string, string>>;
  /** Optional action risk overrides when compiling without a full catalog. */
  readonly actionRisks?: Readonly<Record<string, ToneActionRisk>>;
  /** Visual polarity hint for channels supporting theming (Email / Feishu header / etc.). */
  readonly theme?: ToneChannelTheme;
  /** Optional logical title override for platform card headers. */
  readonly title?: string;
  /** Optional subtitle override for platform card headers. */
  readonly subtitle?: string;
  /** Optional locale hint for formatting fallbacks. */
  readonly locale?: string;
  /** Optional stable message/card identifier prefix for deterministic action IDs. */
  readonly messageId?: string;
}

export interface ToneChannelPromptOptions {
  readonly locale?: "zh" | "en";
  readonly includeGroups?: readonly ToneComponentCategory[];
  readonly extraRules?: readonly string[];
}

export interface ToneChannelCompiler<
  TPayload = unknown,
  TOptions extends ToneChannelCompileOptions = ToneChannelCompileOptions,
> {
  readonly id: ToneChannelId;
  readonly name: string;
  compile(spec: ToneSpec, options?: TOptions): ToneChannelCompileResult<TPayload>;
  validate(payload: TPayload): ToneChannelValidationResult;
  prompt(options?: ToneChannelPromptOptions): string;
}

// ── Normalized 3-Primitive Interaction & Zero-LLM In-Place Update Engine ─────

export interface ToneChannelInteractionEvent {
  readonly messageId: string;
  /** Primitive 1: Trigger a registered action (button, submit, approval, control event). */
  readonly actionId?: string;
  /** Primitive 2: Update a bound control value (single value or paired with bindingId/statePath). */
  readonly value?: unknown;
  /** Batch control values submitted together (e.g., Teams Action.Submit, Feishu/DingTalk/Slack forms). */
  readonly values?: Readonly<Record<string, unknown>>;
  /** Target binding identifier or JSON Pointer path for single-control value updates. */
  readonly bindingId?: string;
  readonly statePath?: string;
  /** Primitive 3: Direct RFC 6902 Spec patch(es) or state pointer patch map. */
  readonly patch?: ToneSpecPatch | readonly ToneSpecPatch[] | Readonly<Record<string, unknown>>;
  /** Optional explicit human approval confirmation for a destructive action. */
  readonly approval?: {
    readonly approved: boolean;
    readonly reason?: string;
    readonly token?: string;
  };
  /** Optional platform actor metadata (userId, channelId, teamId, etc.). */
  readonly actor?: Readonly<Record<string, unknown>>;
}

export interface ToneChannelPendingApproval {
  readonly token: string;
  readonly actionId: string;
  readonly action: string;
  readonly risk: ToneActionRisk;
  readonly params: Readonly<Record<string, unknown>>;
  readonly description: string;
  readonly elementKey?: string;
  readonly requestedAt: number;
}

export interface ToneChannelStoredMessage {
  readonly messageId: string;
  readonly channel: ToneChannelId;
  readonly version: number;
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly actions: Readonly<Record<string, ToneChannelActionRecord>>;
  readonly bindings: Readonly<Record<string, ToneChannelBindingRecord>>;
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly pendingApproval?: ToneChannelPendingApproval;
  readonly createdAt: number;
  readonly updatedAt: number;
}

export interface ToneChannelMessageStore {
  get(
    messageId: string
  ): ToneChannelStoredMessage | undefined | Promise<ToneChannelStoredMessage | undefined>;
  set(record: ToneChannelStoredMessage): void | Promise<void>;
  delete(messageId: string): boolean | Promise<boolean>;
  has(messageId: string): boolean | Promise<boolean>;
  list(): readonly ToneChannelStoredMessage[] | Promise<readonly ToneChannelStoredMessage[]>;
  clear(): void | Promise<void>;
}

export type ToneChannelInteractionStatus =
  | "updated"
  | "approval_required"
  | "validation_failed"
  | "rejected"
  | "error";

export interface ToneChannelExecutedAction {
  readonly actionId?: string;
  readonly action: string;
  readonly risk: ToneActionRisk;
  readonly params: Readonly<Record<string, unknown>>;
  readonly elementKey?: string;
}

export type ToneChannelActionCallback = (
  event: {
    readonly messageId: string;
    readonly channel: ToneChannelId;
    readonly actionId?: string;
    readonly action: string;
    readonly risk: ToneActionRisk;
    readonly params: Readonly<Record<string, unknown>>;
    readonly elementKey?: string;
    readonly actor?: Readonly<Record<string, unknown>>;
  },
  context: ToneActionContext
) => void | Promise<void>;

export interface ToneChannelEngineOptions<
  TPayload = unknown,
  TOptions extends ToneChannelCompileOptions = ToneChannelCompileOptions,
> {
  readonly compiler: ToneChannelCompiler<TPayload, TOptions>;
  readonly store?: ToneChannelMessageStore;
  readonly catalog?: ToneCatalogLike;
  readonly compileOptions?: Omit<TOptions, "state" | "fieldErrors">;
  readonly actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
  readonly onAction?: ToneChannelActionCallback;
  readonly onApprovalRequired?: ToneApprovalHandler;
  readonly actionRisks?: Readonly<Record<string, ToneActionRisk>>;
  readonly functions?: ToneFunctionMap | ToneFunctionRegistry;
  readonly now?: () => number;
}

export interface ToneChannelPublishResult<TPayload = unknown> {
  readonly messageId: string;
  readonly channel: ToneChannelId;
  readonly version: number;
  readonly compiled: ToneChannelCompileResult<TPayload>;
  readonly state: Readonly<Record<string, unknown>>;
  readonly llmCalls: 0;
}

export interface ToneChannelInteractionResult<TPayload = unknown> {
  readonly messageId: string;
  readonly channel: ToneChannelId;
  readonly version: number;
  readonly status: ToneChannelInteractionStatus;
  readonly compiled: ToneChannelCompileResult<TPayload>;
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly violations: readonly ToneValidationViolation[];
  readonly executedActions: readonly ToneChannelExecutedAction[];
  readonly pendingApproval?: ToneChannelPendingApproval;
  readonly approvalRequest?: ToneApprovalRequest;
  readonly error?: string;
  /** Guaranteed zero-LLM in-place card refresh. */
  readonly llmCalls: 0;
}

export interface ToneChannelEngine<TPayload = unknown> {
  readonly channel: ToneChannelId;
  readonly store: ToneChannelMessageStore;
  publish(
    messageId: string,
    spec: ToneSpec,
    initialState?: Readonly<Record<string, unknown>>
  ): Promise<ToneChannelPublishResult<TPayload>>;
  handleInteraction(
    event: ToneChannelInteractionEvent
  ): Promise<ToneChannelInteractionResult<TPayload>>;
  recompile(messageId: string): Promise<ToneChannelPublishResult<TPayload> | undefined>;
  getRecord(messageId: string): Promise<ToneChannelStoredMessage | undefined>;
}

// ── Streaming Debouncer Contract (Slack / Discord Rate-Limit Protection) ────

export interface ToneChannelDebouncerOptions<TInput> {
  readonly intervalMs: number;
  readonly maxWaitMs?: number;
  readonly onFlush: (latest: TInput, flushCount: number) => void | Promise<void>;
  readonly setTimer?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>;
  readonly clearTimer?: (id: ReturnType<typeof setTimeout>) => void;
  readonly now?: () => number;
}

export interface ToneChannelStreamDebouncer<TInput> {
  push(value: TInput): void;
  flush(): Promise<void>;
  cancel(): void;
  readonly pending: boolean;
  readonly flushCount: number;
}
