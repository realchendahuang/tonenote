/**
 * Framework-agnostic type contracts, security limits, and risk mappings for
 * `@tone-ui/json-render` Core Runtime (zero React / zero Zod runtime dependencies).
 */

export const MAX_SPEC_DEPTH = 32;
export const MAX_RENDER_NODES = 500;
export const MAX_WATCH_CASCADE_DEPTH = 10;
export const MAX_ARRAY_INDEX = 10_000;

export const FORBIDDEN_OBJECT_KEYS: ReadonlySet<string> = new Set([
  "__proto__",
  "constructor",
  "prototype",
]);

export const FORBIDDEN_PROP_KEYS: ReadonlySet<string> = new Set([
  "dangerouslySetInnerHTML",
  "innerHTML",
  "outerHTML",
  "srcDoc",
  "srcdoc",
  "__proto__",
  "constructor",
  "prototype",
  "render",
  "asChild",
]);

// ── Dynamic Expression & Spec Primitives ─────────────────────────────────────

export interface StateRef {
  readonly $state: string;
}

export interface BindStateRef {
  readonly $bindState: string;
}

export interface EventRef {
  readonly $event: string;
}

export interface TemplateRef {
  readonly $template: string;
}

/**
 * References the active item inside a `repeat` scope (`""` for the item itself,
 * or an RFC 6901 JSON Pointer such as `"/title"` for a nested field).
 */
export interface ItemRef {
  readonly $item: string;
}

/**
 * References the zero-based iteration index inside a `repeat` scope.
 */
export interface IndexRef {
  readonly $index: true;
}

/**
 * Whitelisted pure computation or formatting call (`$fn` name + evaluated `args`).
 * Never uses `eval`, `Function`, or model-supplied `RegExp`.
 */
export interface FnExpr {
  readonly $fn: string;
  readonly args: readonly unknown[];
}

export interface CondExpr {
  readonly $cond: VisibilityCondition;
  readonly $then: unknown;
  readonly $else?: unknown;
}

export interface RepeatSpec {
  readonly statePath: string;
  readonly key?: string;
}

/**
 * Declarative field validation rules (strictly zero model-controlled `RegExp`).
 */
export interface FieldValidationRule {
  readonly required?: boolean | string;
  readonly minLength?: number | { readonly value: number; readonly message?: string };
  readonly maxLength?: number | { readonly value: number; readonly message?: string };
  readonly min?: number | { readonly value: number; readonly message?: string };
  readonly max?: number | { readonly value: number; readonly message?: string };
  readonly email?: boolean | string;
  readonly safeUrl?: boolean | string;
}

export type VisibilityOperand = number | StateRef | ItemRef | IndexRef | FnExpr;

export interface StateVisibilityRule {
  readonly $state: string;
  readonly not?: boolean;
  readonly eq?: unknown;
  readonly neq?: unknown;
  readonly gt?: VisibilityOperand;
  readonly gte?: VisibilityOperand;
  readonly lt?: VisibilityOperand;
  readonly lte?: VisibilityOperand;
}

export interface ItemVisibilityRule {
  readonly $item: string;
  readonly not?: boolean;
  readonly eq?: unknown;
  readonly neq?: unknown;
  readonly gt?: VisibilityOperand;
  readonly gte?: VisibilityOperand;
  readonly lt?: VisibilityOperand;
  readonly lte?: VisibilityOperand;
}

export interface FnVisibilityRule {
  readonly $fn: string;
  readonly args: readonly unknown[];
  readonly not?: boolean;
  readonly eq?: unknown;
  readonly neq?: unknown;
  readonly gt?: VisibilityOperand;
  readonly gte?: VisibilityOperand;
  readonly lt?: VisibilityOperand;
  readonly lte?: VisibilityOperand;
}

export type VisibilityCondition =
  | boolean
  | StateVisibilityRule
  | ItemVisibilityRule
  | FnVisibilityRule
  | { readonly $and: readonly VisibilityCondition[] }
  | { readonly $or: readonly VisibilityCondition[] }
  | { readonly $not: VisibilityCondition }
  | readonly VisibilityCondition[];

export interface ActionBinding {
  readonly action: string;
  readonly params?: Readonly<Record<string, unknown>>;
}

export type ActionTrigger = ActionBinding | readonly ActionBinding[];

export interface ToneSpecElement {
  readonly type: string;
  readonly props: Readonly<Record<string, unknown>>;
  readonly children?: readonly string[];
  readonly visible?: VisibilityCondition;
  readonly repeat?: RepeatSpec;
  readonly validate?: FieldValidationRule;
  readonly slot?: string;
  readonly on?: Readonly<Record<string, ActionTrigger>>;
  readonly watch?: Readonly<Record<string, ActionTrigger>>;
}

export interface ToneSpec {
  readonly root: string;
  readonly elements: Readonly<Record<string, ToneSpecElement>>;
  readonly state?: Readonly<Record<string, unknown>>;
}

export type ToneSpecPatch =
  | { readonly op: "add"; readonly path: string; readonly value: unknown }
  | { readonly op: "replace"; readonly path: string; readonly value: unknown }
  | { readonly op: "remove"; readonly path: string };

// ── Catalog, Risk & Validation Contracts ─────────────────────────────────────

export type ToneComponentCategory =
  | "layout"
  | "feedback"
  | "input"
  | "navigation"
  | "data"
  | "charts"
  | "overlay"
  | "ai";

export type ToneActionRisk = "read" | "write" | "destructive";

/**
 * Aligned 1:1 with `@tone-ui/sdk`'s `PrimitiveActionRisk` for WebMCP / Agent bridging.
 */
export type TonePrimitiveActionRisk = "safe" | "confirm" | "destructive";

export function mapToneActionRiskToPrimitiveRisk(risk: ToneActionRisk): TonePrimitiveActionRisk {
  if (risk === "read") return "safe";
  if (risk === "destructive") return "destructive";
  return "confirm";
}

export type ToneValidationCode =
  | "UNKNOWN_COMPONENT"
  | "FORBIDDEN_PROP"
  | "INVALID_PROPS"
  | "UNKNOWN_ACTION"
  | "INVALID_ACTION_PARAMS"
  | "MISSING_ELEMENT"
  | "CYCLE_DETECTED"
  | "INVALID_SPEC"
  | "APPROVAL_REQUIRED"
  | "APPROVAL_REJECTED"
  | "UNKNOWN_FUNCTION"
  | "INVALID_VALIDATION_RULE"
  | "FORM_VALIDATION_FAILED";

export type ToneValidationResult<T> =
  | { readonly ok: true; readonly data: T }
  | {
      readonly ok: false;
      readonly code: ToneValidationCode;
      readonly message: string;
      readonly issues: readonly string[];
    };

export interface ToneValidationViolation {
  readonly code: ToneValidationCode;
  readonly message: string;
  readonly elementKey?: string;
  readonly componentType?: string;
  readonly actionName?: string;
  readonly issues?: readonly string[];
}

export interface ToneStateChange {
  readonly path: string;
  readonly previousValue: unknown;
  readonly value: unknown;
}

export interface ToneApprovalRequest {
  readonly action: string;
  readonly risk: ToneActionRisk;
  readonly primitiveRisk?: TonePrimitiveActionRisk;
  readonly params: Readonly<Record<string, unknown>>;
  readonly description: string;
  readonly elementKey?: string;
  readonly eventName?: string;
  readonly state: Readonly<Record<string, unknown>>;
}

export type ToneApprovalDecision =
  | boolean
  | { readonly approved: boolean; readonly reason?: string };

export type ToneApprovalHandler = (
  request: ToneApprovalRequest
) => ToneApprovalDecision | Promise<ToneApprovalDecision>;

export interface ToneActionContext {
  readonly state: Readonly<Record<string, unknown>>;
  getState: (pointer?: string) => unknown;
  setState: (statePath: string, value: unknown) => void;
  dispatch: (binding: ActionBinding, eventPayload?: Record<string, unknown>) => Promise<void>;
  validateForm?: (scopeElementKey?: string) => ToneFormValidationResult;
}

export type ToneActionHandler<TParams = Record<string, unknown>> = (
  params: TParams,
  context: ToneActionContext
) => void | Promise<void>;

// ── Repeat Scope & Pure Functions ────────────────────────────────────────────

export interface RepeatItemScope {
  readonly item: unknown;
  readonly index: number;
  readonly statePath: string;
  readonly itemPointer: string;
  readonly key: string;
  readonly parent?: RepeatItemScope;
}

export interface ToneFunctionContext {
  readonly state: Readonly<Record<string, unknown>>;
  readonly repeat?: RepeatItemScope;
}

export type ToneFunctionImplementation = (
  args: readonly unknown[],
  context: ToneFunctionContext
) => unknown;

export interface ToneFunctionDefinition {
  readonly name: string;
  readonly description: string;
  readonly signature?: string;
  readonly minArgs?: number;
  readonly maxArgs?: number;
  readonly evaluate: ToneFunctionImplementation;
}

export type ToneFunctionMap = Readonly<
  Record<string, ToneFunctionDefinition | ToneFunctionImplementation>
>;

export interface ToneCatalogLike {
  readonly name: string;
  readonly version: string;
  readonly actions: Readonly<
    Record<string, { readonly description: string; readonly risk?: ToneActionRisk }>
  >;
  readonly functions?: Readonly<Record<string, ToneFunctionDefinition>>;
  hasComponent(name: string): boolean;
  hasAction(name: string): boolean;
  getActionRisk(actionName: string): ToneActionRisk | undefined;
  validateProps(
    componentType: string,
    props: unknown,
    options?: { readonly allowDynamicExpressions?: boolean }
  ): ToneValidationResult<Record<string, unknown>>;
  validateActionParams(
    actionName: string,
    params: unknown
  ): ToneValidationResult<Record<string, unknown>>;
  validateSpec(spec: ToneSpec): ToneValidationResult<ToneSpec>;
}

// ── Form Validation Contracts ────────────────────────────────────────────────

export interface ToneFieldValidationResult {
  readonly valid: boolean;
  readonly message?: string;
  readonly rule?: keyof FieldValidationRule;
}

export interface ToneFormFieldError {
  readonly fieldKey: string;
  readonly elementKey: string;
  readonly statePath?: string;
  readonly message: string;
  readonly rule?: keyof FieldValidationRule;
}

export interface ToneFormValidationResult {
  readonly valid: boolean;
  readonly errors: Readonly<Record<string, string>>;
  readonly fields: readonly ToneFormFieldError[];
}

export interface ToneRegisteredFormField {
  readonly fieldKey: string;
  readonly elementKey: string;
  readonly formScopeKey?: string;
  readonly statePath?: string;
  readonly rule: FieldValidationRule;
  readonly getValue?: () => unknown;
}

// ── Streaming Parser Contracts ───────────────────────────────────────────────

export type ToneStreamFormat = "auto" | "jsonl" | "json" | "mixed";

export type ToneStreamDiagnosticCode =
  | "INVALID_JSON"
  | "INVALID_PATCH"
  | "PATCH_APPLY_ERROR"
  | "INVALID_SPEC"
  | "UNCLOSED_FENCE"
  | "UNSUPPORTED_FORMAT";

export interface ToneStreamDiagnostic {
  readonly code: ToneStreamDiagnosticCode;
  readonly message: string;
  readonly line?: number;
  readonly raw?: string;
}

export interface ToneMarkdownStreamSegment {
  readonly kind: "markdown";
  readonly id: string;
  readonly text: string;
}

export interface ToneSpecStreamSegment {
  readonly kind: "spec";
  readonly id: string;
  readonly fenceTag?: string;
  readonly spec: ToneSpec;
  readonly patches: readonly ToneSpecPatch[];
  readonly isComplete: boolean;
}

export type ToneStreamSegment = ToneMarkdownStreamSegment | ToneSpecStreamSegment;

export interface ToneStreamSnapshot {
  readonly spec: ToneSpec;
  readonly patches: readonly ToneSpecPatch[];
  readonly segments: readonly ToneStreamSegment[];
  readonly markdown: string;
  readonly diagnostics: readonly ToneStreamDiagnostic[];
  readonly isStreaming: boolean;
  readonly isSettled: boolean;
  readonly hasSpec: boolean;
  readonly chunkCount: number;
  readonly lineCount: number;
}

// ── Observability Event Bus Contracts ────────────────────────────────────────

export interface ToneGenUIEventMap {
  readonly "stream:start": {
    readonly timestamp: number;
    readonly streamId: string;
    readonly format: ToneStreamFormat;
  };
  readonly "stream:ttft": {
    readonly timestamp: number;
    readonly streamId: string;
    readonly ttftMs: number;
    readonly firstChunkBytes: number;
  };
  readonly "stream:chunk": {
    readonly timestamp: number;
    readonly streamId: string;
    readonly chunkIndex: number;
    readonly bytes: number;
    readonly patchCount: number;
    readonly diagnosticCount: number;
  };
  readonly "stream:settled": {
    readonly timestamp: number;
    readonly streamId: string;
    readonly durationMs: number;
    readonly ttftMs: number | null;
    readonly totalBytes: number;
    readonly chunkCount: number;
    readonly patchCount: number;
    readonly errorCount: number;
    readonly diagnostics: readonly ToneStreamDiagnostic[];
    readonly componentUsage: Readonly<Record<string, number>>;
    readonly elementCount: number;
  };
  readonly "action:dispatch": {
    readonly timestamp: number;
    readonly action: string;
    readonly risk: ToneActionRisk;
    readonly primitiveRisk: TonePrimitiveActionRisk;
    readonly elementKey?: string;
    readonly eventName?: string;
    readonly params: Readonly<Record<string, unknown>>;
    readonly status: "started" | "completed" | "blocked" | "error";
    readonly durationMs?: number;
    readonly error?: string;
  };
  readonly "approval:request": {
    readonly timestamp: number;
    readonly action: string;
    readonly risk: ToneActionRisk;
    readonly primitiveRisk: TonePrimitiveActionRisk;
    readonly elementKey?: string;
    readonly eventName?: string;
    readonly params: Readonly<Record<string, unknown>>;
  };
  readonly "approval:decision": {
    readonly timestamp: number;
    readonly action: string;
    readonly risk: ToneActionRisk;
    readonly approved: boolean;
    readonly reason?: string;
    readonly elementKey?: string;
    readonly durationMs: number;
  };
  readonly "render:error": {
    readonly timestamp: number;
    readonly violation: ToneValidationViolation;
  };
}

export type ToneGenUIEventType = keyof ToneGenUIEventMap;

export type ToneGenUIEvent<K extends ToneGenUIEventType = ToneGenUIEventType> = {
  readonly [P in K]: {
    readonly type: P;
    readonly payload: ToneGenUIEventMap[P];
  };
}[K];

export interface ToneGenUIObservabilityStats {
  readonly totalStreams: number;
  readonly settledStreams: number;
  readonly avgTtftMs: number | null;
  readonly avgDurationMs: number | null;
  readonly totalStreamErrors: number;
  readonly totalRenderErrors: number;
  readonly componentUsage: Readonly<Record<string, number>>;
  readonly actionDispatches: Readonly<Record<string, number>>;
  readonly approvalsRequested: number;
  readonly approvalsApproved: number;
  readonly approvalsRejected: number;
}

export interface ToneGenUIEventBus {
  on<K extends ToneGenUIEventType>(
    type: K,
    listener: (payload: ToneGenUIEventMap[K]) => void
  ): () => void;
  once<K extends ToneGenUIEventType>(
    type: K,
    listener: (payload: ToneGenUIEventMap[K]) => void
  ): () => void;
  onAny(listener: (event: ToneGenUIEvent) => void): () => void;
  emit<K extends ToneGenUIEventType>(type: K, payload: ToneGenUIEventMap[K]): void;
  getHistory(): readonly ToneGenUIEvent[];
  getStats(): ToneGenUIObservabilityStats;
  clearHistory(): void;
  clear(): void;
}
