/**
 * W3C WebMCP & `@tone-ui/sdk` Runtime Agent bidirectional bridge for `@tone-ui/json-render`.
 *
 * Design principles:
 * - Zero runtime dependency on `@tone-ui/sdk` or React/Vue (uses structural duck-typing
 *   aligned 1:1 with `TonePrimitiveInstance` and `ToneAgent` so live instances attach with zero casts).
 * - Explicit opt-in at the Surface level via `attachToneSpecToAgent(runtime, agent, options)`
 *   or framework-agnostic `createToneSpecPrimitiveAdapter(runtime, options)`.
 * - Risk taxonomy mapping via `mapToneActionRiskToPrimitiveRisk` (`read -> safe`,
 *   `write -> confirm`, `destructive -> destructive`).
 * - Fail-closed unified approval gate: destructive actions triggered by either UI users or
 *   WebMCP/Agent tools MUST pass explicit human approval (`ToneAgent.approve()` or
 *   `onApprovalRequired`) with zero bypass paths.
 */

import {
  findForbiddenPropViolation,
  isForbiddenObjectKey,
  isPlainObject,
  mapToneActionRiskToPrimitiveRisk,
  parseJsonPointer,
  type ActionBinding,
  type ToneActionRisk,
  type ToneApprovalHandler,
  type ToneApprovalRequest,
  type ToneCatalogLike,
  type ToneFormValidationResult,
  type TonePrimitiveActionRisk,
  type ToneRendererRuntime,
  type ToneRendererRuntimeSnapshot,
  type ToneResolvedNode,
  type ToneValidationViolation,
} from "./core/index.ts";

// ── Structural Duck-Typed `@tone-ui/sdk` Contracts (Zero Hard Coupling) ─────

export type ToneAgentFrameworkLike = "react" | "vue" | "solid" | "vanilla" | "headless";
export type ToneAgentActionSourceLike = "agent" | "user";

export interface ToneStoreLike<TState extends Record<string, unknown>> {
  get: () => TState;
  set: (patch: Partial<TState> | ((prev: TState) => Partial<TState> | TState)) => TState;
  subscribe: (listener: (next: TState, prev: TState) => void) => () => void;
  destroy: () => void;
}

export interface TonePrimitiveAgentOptionItemLike {
  value: string;
  label: string;
  disabled?: boolean;
  selected?: boolean;
  highlighted?: boolean;
}

export interface TonePrimitiveAgentActionLike {
  description: string;
  risk: TonePrimitiveActionRisk;
  inputSchema?: Record<string, unknown>;
  execute: (args: Record<string, unknown>, meta: { source: ToneAgentActionSourceLike }) => unknown;
}

export interface TonePrimitiveAgentDescriptorLike {
  label: string;
  getStatus: () => string;
  getValue: () => unknown;
  getDisplayValue?: () => string;
  getOptions?: () => readonly TonePrimitiveAgentOptionItemLike[];
  actions: Record<string, TonePrimitiveAgentActionLike>;
}

export interface ToneSlotPropsLike {
  id?: string;
  role?: string;
  className?: string;
  "data-slot"?: string;
  "data-state"?: string;
  [attr: `data-${string}`]: string | number | boolean | undefined;
  [attr: `aria-${string}`]: string | number | boolean | undefined;
  ref?: (element: HTMLElement | null) => void;
}

export interface ToneAgentAttachOptionsLike {
  ref?: string;
  label?: string;
  framework?: ToneAgentFrameworkLike;
  getRootElement?: () => HTMLElement | null;
}

export interface ToneAgentAuditEntryLike {
  id?: string;
  timestamp: string;
  source: ToneAgentActionSourceLike;
  ref: string;
  action: string;
  status: "executed" | "awaiting_approval" | "approved" | "rejected" | "denied" | "error";
  reason?: string;
}

export interface ToneAgentAttachableLike {
  readonly id: string;
  readonly name: string;
  subscribe(listener: () => void): () => void;
  isDestroyed(): boolean;
  getState(): Record<string, unknown>;
  getOptions(): Record<string, unknown>;
  getSlotElement(slot: string): HTMLElement | null;
  getAgentDescriptor(): TonePrimitiveAgentDescriptorLike | null;
}

export interface ToneAgentLike {
  attach: (instance: ToneAgentAttachableLike, options?: ToneAgentAttachOptionsLike) => () => void;
  getAuditLog?: () => readonly ToneAgentAuditEntryLike[];
  subscribe?: (listener: () => void) => () => void;
}

export interface TonePrimitiveInstanceLike<
  TOptions extends Record<string, unknown> = Record<string, unknown>,
  TState extends Record<string, unknown> = Record<string, unknown>,
  TApi extends Record<string, unknown> = Record<string, unknown>,
> {
  readonly id: string;
  readonly name: string;
  readonly store: ToneStoreLike<TState>;
  readonly api: TApi;
  readonly slotNames: readonly string[];
  getOptions: () => TOptions;
  updateOptions: (patch: Partial<TOptions>) => void;
  getState: () => TState;
  subscribe: (listener: () => void) => () => void;
  getSlotProps: (slot: string, params?: unknown) => ToneSlotPropsLike;
  getSlotElement: (slot: string) => HTMLElement | null;
  setSlotElement: (slot: string, element: HTMLElement | null) => void;
  getAgentDescriptor: () => TonePrimitiveAgentDescriptorLike | null;
  isDestroyed: () => boolean;
  destroy: () => void;
}

// ── Surface Snapshot & Action Contracts ─────────────────────────────────────

export interface ToneSpecBindableFieldInfo {
  readonly elementKey: string;
  readonly instanceKey: string;
  readonly componentType: string;
  readonly propKey: string;
  readonly statePath: string;
  readonly label?: string;
  readonly value: unknown;
  readonly error?: string;
  readonly required: boolean;
  readonly formScopeKey?: string;
}

export interface ToneSpecSurfaceActionInfo {
  readonly name: string;
  readonly description: string;
  readonly risk: ToneActionRisk;
  readonly primitiveRisk: TonePrimitiveActionRisk;
  readonly inputSchema?: Record<string, unknown>;
}

export interface ToneSpecSurfaceSnapshot extends Record<string, unknown> {
  readonly root: string;
  readonly version: number;
  readonly isStreaming: boolean;
  readonly state: Readonly<Record<string, unknown>>;
  readonly renderedComponentCount: number;
  readonly componentCounts: Readonly<Record<string, number>>;
  readonly validation: {
    readonly valid: boolean;
    readonly errorCount: number;
    readonly errors: Readonly<Record<string, string>>;
    readonly violations: readonly ToneValidationViolation[];
  };
  readonly bindableFields: readonly ToneSpecBindableFieldInfo[];
  readonly actions: readonly ToneSpecSurfaceActionInfo[];
}

export interface ToneSpecActionDeclaration {
  readonly description?: string;
  readonly risk?: ToneActionRisk;
  readonly inputSchema?: Record<string, unknown>;
}

export interface ToneSpecPrimitiveAdapterOptions {
  /** Optional stable instance ID (auto-generated when omitted). */
  readonly id?: string;
  /** Human-readable Surface label exposed in ToneAgent & WebMCP tool descriptions. */
  readonly label?: string;
  /** Catalog declaring actions, risks, and optional JSON Schemas (`toJsonSchema`). */
  readonly catalog?: ToneCatalogLike & {
    readonly toJsonSchema?: () => {
      readonly actions?: Readonly<
        Record<
          string,
          {
            readonly description?: string;
            readonly risk?: ToneActionRisk;
            readonly paramsSchema?: Record<string, unknown>;
          }
        >
      >;
    };
  };
  /** Optional explicit action descriptors when `catalog` is omitted or extended. */
  readonly actions?: Readonly<Record<string, ToneSpecActionDeclaration>>;
  /** Risk level assigned to the built-in `setField` tool (default: `"confirm"`). */
  readonly setFieldRisk?: TonePrimitiveActionRisk;
  /**
   * When `false` (default), `setField` only writes to JSON Pointer paths explicitly bound
   * via `$bindState` in the currently rendered Spec tree (prevents arbitrary state tampering).
   */
  readonly allowUnboundFieldWrites?: boolean;
  /**
   * Optional unified approval handler wired onto the runtime so both UI user triggers and
   * WebMCP/Agent triggers share one fail-closed gate.
   */
  readonly onApprovalRequired?: ToneApprovalHandler;
  /** Optional root DOM element resolver for ToneAgent DOM telemetry. */
  readonly getRootElement?: () => HTMLElement | null;
}

export interface AttachToneSpecToAgentOptions extends ToneSpecPrimitiveAdapterOptions {
  /** Stable ToneAgent ref used to prefix WebMCP tool names (default: `"genui"`). */
  readonly ref?: string;
  /** Hosting framework identifier reported in `agent.snapshot()` (default: `"headless"`). */
  readonly framework?: ToneAgentFrameworkLike;
}

export interface ToneSpecSurfaceApi extends Record<string, unknown> {
  readonly snapshot: () => ToneSpecSurfaceSnapshot;
  readonly setField: (
    statePath: string,
    value: unknown
  ) => {
    readonly ok: boolean;
    readonly statePath: string;
    readonly value: unknown;
    readonly state: Readonly<Record<string, unknown>>;
    readonly error?: string;
  };
  readonly validateForm: (scopeElementKey?: string) => ToneFormValidationResult;
  readonly dispatchCatalogAction: (
    actionName: string,
    params: Record<string, unknown>,
    options?: { readonly approvedByAgent?: boolean; readonly source?: ToneAgentActionSourceLike }
  ) => {
    readonly ok: boolean;
    readonly action: string;
    readonly risk: ToneActionRisk;
    readonly primitiveRisk: TonePrimitiveActionRisk;
    readonly params: Readonly<Record<string, unknown>>;
    readonly promise: Promise<void>;
  };
}

export type ToneSpecPrimitiveAdapter = TonePrimitiveInstanceLike<
  Record<string, unknown>,
  ToneSpecSurfaceSnapshot,
  ToneSpecSurfaceApi
>;

export interface ToneSpecAgentAttachment {
  readonly ref: string;
  readonly adapter: ToneSpecPrimitiveAdapter;
  readonly getSnapshot: () => ToneSpecSurfaceSnapshot;
  readonly detach: () => void;
  readonly destroy: () => void;
}

// ── Internal Helpers ────────────────────────────────────────────────────────

let surfaceIdCounter = 0;

function nextSurfaceId(): string {
  surfaceIdCounter += 1;
  return `tone-genui-surface-${surfaceIdCounter}`;
}

function stableSerialize(value: unknown, depth = 0): string {
  if (depth > 16) return '"[max-depth]"';
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => stableSerialize(item, depth + 1)).join(",")}]`;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj)
    .filter((k) => !isForbiddenObjectKey(k))
    .sort();
  return `{${keys
    .map((k) => `${JSON.stringify(k)}:${stableSerialize(obj[k], depth + 1)}`)
    .join(",")}}`;
}

function isLikelyDestructiveActionName(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    lower.includes("delete") ||
    lower.includes("destroy") ||
    lower.includes("remove") ||
    lower.includes("purge") ||
    lower.includes("drop") ||
    lower.includes("revoke")
  );
}

function walkResolvedTree(
  tree: ToneResolvedNode | null,
  runtime: ToneRendererRuntime
): {
  renderedComponentCount: number;
  componentCounts: Record<string, number>;
  bindableFields: ToneSpecBindableFieldInfo[];
} {
  let renderedComponentCount = 0;
  const componentCounts: Record<string, number> = {};
  const bindableFields: ToneSpecBindableFieldInfo[] = [];

  if (!tree) {
    return { renderedComponentCount, componentCounts, bindableFields };
  }

  const visit = (node: ToneResolvedNode): void => {
    if (node.blocked) return;
    renderedComponentCount += 1;
    if (!isForbiddenObjectKey(node.type)) {
      componentCounts[node.type] = (componentCounts[node.type] ?? 0) + 1;
    }

    const bindEntries = Object.entries(node.bindPaths);
    for (const [propKey, statePath] of bindEntries) {
      let currentValue: unknown;
      try {
        currentValue = runtime.getState(statePath);
      } catch {
        currentValue = undefined;
      }
      const rawLabel =
        typeof node.props.label === "string"
          ? node.props.label
          : typeof node.props.ariaLabel === "string"
            ? node.props.ariaLabel
            : typeof node.props.placeholder === "string"
              ? node.props.placeholder
              : undefined;

      bindableFields.push({
        elementKey: node.elementKey,
        instanceKey: node.instanceKey,
        componentType: node.type,
        propKey,
        statePath,
        ...(rawLabel ? { label: rawLabel } : {}),
        value: currentValue,
        ...(node.validationError ? { error: node.validationError } : {}),
        required: Boolean(node.validateRule?.required),
        ...(node.formScopeKey ? { formScopeKey: node.formScopeKey } : {}),
      });
    }

    for (const child of node.children) {
      visit(child);
    }
  };

  visit(tree);
  return { renderedComponentCount, componentCounts, bindableFields };
}

function collectDeclaredActions(
  runtime: ToneRendererRuntime,
  options: ToneSpecPrimitiveAdapterOptions
): ToneSpecSurfaceActionInfo[] {
  const byName = new Map<string, ToneSpecSurfaceActionInfo>();

  const catalog = options.catalog;
  if (catalog) {
    const jsonSchemaActions =
      typeof catalog.toJsonSchema === "function" ? catalog.toJsonSchema().actions : undefined;

    for (const [name, def] of Object.entries(catalog.actions)) {
      if (isForbiddenObjectKey(name)) continue;
      const risk: ToneActionRisk = catalog.getActionRisk(name) ?? def.risk ?? "write";
      const schemaEntry = jsonSchemaActions?.[name];
      byName.set(name, {
        name,
        description: def.description || schemaEntry?.description || `Dispatch "${name}" action.`,
        risk,
        primitiveRisk: mapToneActionRiskToPrimitiveRisk(risk),
        inputSchema: schemaEntry?.paramsSchema ?? {
          type: "object",
          properties: {},
          additionalProperties: true,
        },
      });
    }
  }

  if (options.actions) {
    for (const [name, def] of Object.entries(options.actions)) {
      if (isForbiddenObjectKey(name)) continue;
      const existing = byName.get(name);
      const risk: ToneActionRisk =
        def.risk ??
        existing?.risk ??
        (isLikelyDestructiveActionName(name) ? "destructive" : "write");
      byName.set(name, {
        name,
        description: def.description ?? existing?.description ?? `Dispatch "${name}" action.`,
        risk,
        primitiveRisk: mapToneActionRiskToPrimitiveRisk(risk),
        inputSchema: def.inputSchema ??
          existing?.inputSchema ?? {
            type: "object",
            properties: {},
            additionalProperties: true,
          },
      });
    }
  }

  // Fallback discovery from spec.elements[*].on when no catalog was supplied
  if (!catalog) {
    const spec = runtime.getSnapshot().spec;
    if (spec && isPlainObject(spec.elements)) {
      for (const el of Object.values(spec.elements)) {
        if (!el || !isPlainObject(el.on)) continue;
        for (const trigger of Object.values(el.on)) {
          const list = Array.isArray(trigger) ? trigger : [trigger];
          for (const item of list) {
            if (!isPlainObject(item) || typeof item.action !== "string") continue;
            if (isForbiddenObjectKey(item.action) || byName.has(item.action)) continue;
            const risk: ToneActionRisk = isLikelyDestructiveActionName(item.action)
              ? "destructive"
              : "write";
            byName.set(item.action, {
              name: item.action,
              description: `Dispatch "${item.action}" action declared in ToneSpec.`,
              risk,
              primitiveRisk: mapToneActionRiskToPrimitiveRisk(risk),
              inputSchema: { type: "object", properties: {}, additionalProperties: true },
            });
          }
        }
      }
    }
  }

  return Array.from(byName.values());
}

// ── Core Adapter Factory (Framework-Agnostic) ───────────────────────────────

interface InternalAgentApprovalContext {
  readonly verifyFreshAgentApproval: (actionName: string) => boolean;
}

function createToneSpecPrimitiveAdapterInternal(
  runtime: ToneRendererRuntime,
  options: ToneSpecPrimitiveAdapterOptions = {},
  approvalContext?: InternalAgentApprovalContext
): ToneSpecPrimitiveAdapter {
  const id = options.id && options.id.trim().length > 0 ? options.id : nextSurfaceId();
  const label = options.label ?? "Tone GenUI Surface";
  const setFieldRisk: TonePrimitiveActionRisk = options.setFieldRisk ?? "confirm";
  const allowUnboundFieldWrites = options.allowUnboundFieldWrites ?? false;

  const slotElements = new Map<string, HTMLElement>();
  const storeListeners = new Set<
    (next: ToneSpecSurfaceSnapshot, prev: ToneSpecSurfaceSnapshot) => void
  >();
  let destroyed = false;
  let currentOptions: Record<string, unknown> = {
    id,
    label,
    setFieldRisk,
    allowUnboundFieldWrites,
  };

  // One-time approval ticket map (strictly scoped to exact `{action}:{params}` pairs)
  const approvedTickets = new Map<string, number>();

  const consumeApprovedTicket = (request: ToneApprovalRequest): boolean => {
    const ticketKey = `${request.action}:${stableSerialize(request.params)}`;
    const count = approvedTickets.get(ticketKey) ?? 0;
    if (count > 0) {
      if (count === 1) approvedTickets.delete(ticketKey);
      else approvedTickets.set(ticketKey, count - 1);
      return true;
    }
    return false;
  };

  const ticketOnlyApprovalGate: ToneApprovalHandler = (request: ToneApprovalRequest) => {
    if (consumeApprovedTicket(request)) {
      return { approved: true, reason: "Approved via ToneAgent.approve()." };
    }
    return {
      approved: false,
      reason: "APPROVAL_REQUIRED: Destructive action blocked by fail-closed approval gate.",
    };
  };

  // If caller explicitly provided `options.onApprovalRequired`, install a shared
  // unified gate on runtime (preserving & restoring the prior runtime handler on destroy).
  const userApprovalHandler = options.onApprovalRequired;
  const previousRuntimeApprovalHandler = userApprovalHandler
    ? runtime.getApprovalHandler()
    : undefined;
  const unifiedApprovalGate: ToneApprovalHandler | undefined = userApprovalHandler
    ? async (request: ToneApprovalRequest) => {
        if (consumeApprovedTicket(request)) {
          return { approved: true, reason: "Approved via ToneAgent.approve()." };
        }
        return userApprovalHandler(request);
      }
    : undefined;
  if (unifiedApprovalGate) {
    runtime.updateOptions({ onApprovalRequired: unifiedApprovalGate });
  }

  const buildSurfaceSnapshot = (
    rtSnap: ToneRendererRuntimeSnapshot = runtime.getSnapshot()
  ): ToneSpecSurfaceSnapshot => {
    const walked = walkResolvedTree(rtSnap.tree, runtime);
    const errorCount = Object.keys(rtSnap.fieldErrors).length;
    const declaredActions = collectDeclaredActions(runtime, options);

    return {
      root: rtSnap.spec?.root ?? "",
      version: rtSnap.version,
      isStreaming: rtSnap.isStreaming,
      state: rtSnap.state,
      renderedComponentCount: walked.renderedComponentCount,
      componentCounts: walked.componentCounts,
      validation: {
        valid: errorCount === 0 && rtSnap.rootViolation === null,
        errorCount,
        errors: rtSnap.fieldErrors,
        violations: rtSnap.violations,
      },
      bindableFields: walked.bindableFields,
      actions: declaredActions,
    };
  };

  let lastSnapshot: ToneSpecSurfaceSnapshot = buildSurfaceSnapshot();

  const refreshSnapshot = (): ToneSpecSurfaceSnapshot => {
    const prev = lastSnapshot;
    const next = buildSurfaceSnapshot();
    lastSnapshot = next;
    for (const listener of Array.from(storeListeners)) {
      listener(next, prev);
    }
    return next;
  };

  const unsubscribeRuntime = runtime.subscribe(() => {
    if (destroyed) return;
    refreshSnapshot();
  });

  const setField: ToneSpecSurfaceApi["setField"] = (statePath: string, value: unknown) => {
    if (typeof statePath !== "string" || !statePath.startsWith("/")) {
      throw new Error(
        `Invalid statePath "${typeof statePath === "string" ? statePath : typeof statePath}": must be an RFC 6901 JSON Pointer starting with "/".`
      );
    }
    // Enforce RFC 6901 pointer & prototype-pollution guardrails
    parseJsonPointer(statePath);

    const forbidden = findForbiddenPropViolation(value, statePath);
    if (forbidden) {
      throw new Error(forbidden);
    }

    const snap = buildSurfaceSnapshot();
    if (!allowUnboundFieldWrites) {
      const isDeclaredBindable = snap.bindableFields.some((f) => f.statePath === statePath);
      if (!isDeclaredBindable) {
        throw new Error(
          `Field path "${statePath}" is not bound in the active GenUI surface (declared bindable paths: ${
            snap.bindableFields.map((f) => f.statePath).join(", ") || "none"
          }).`
        );
      }
    }

    runtime.setState(statePath, value);
    const updatedSnap = buildSurfaceSnapshot();
    const fieldError = updatedSnap.bindableFields.find((f) => f.statePath === statePath)?.error;
    return {
      ok: true,
      statePath,
      value: runtime.getState(statePath),
      state: updatedSnap.state,
      ...(fieldError ? { error: fieldError } : {}),
    };
  };

  const validateForm: ToneSpecSurfaceApi["validateForm"] = (scopeElementKey?: string) => {
    return runtime.validateForm(scopeElementKey);
  };

  const dispatchCatalogAction: ToneSpecSurfaceApi["dispatchCatalogAction"] = (
    actionName,
    params,
    dispatchOpts
  ) => {
    const forbidden = findForbiddenPropViolation(params);
    if (forbidden) {
      throw new Error(forbidden);
    }

    const declaredActions = collectDeclaredActions(runtime, options);
    const meta = declaredActions.find((a) => a.name === actionName);
    const risk: ToneActionRisk =
      meta?.risk ??
      options.catalog?.getActionRisk(actionName) ??
      (isLikelyDestructiveActionName(actionName) ? "destructive" : "write");
    const primitiveRisk = mapToneActionRiskToPrimitiveRisk(risk);
    const source: ToneAgentActionSourceLike = dispatchOpts?.source ?? "agent";

    // Pre-validate params synchronously if catalog is available so WebMCP callers get crisp errors
    let validatedParams: Record<string, unknown> = params;
    if (options.catalog) {
      if (!options.catalog.hasAction(actionName)) {
        throw new Error(
          `Action "${actionName}" is not declared in catalog "${options.catalog.name}".`
        );
      }
      const check = options.catalog.validateActionParams(actionName, params);
      if (!check.ok) {
        throw new Error(check.message);
      }
      validatedParams = check.data;
    }

    const approvedByAgent = dispatchOpts?.approvedByAgent === true;

    // ── Fail-Closed Unified Destructive Approval Gate ───────────────────────
    if (risk === "destructive" && !approvedByAgent) {
      if (!unifiedApprovalGate) {
        // Trigger runtime's fail-closed check using `approvalHandler: null`
        // (emits render:error APPROVAL_REQUIRED + action:dispatch blocked without mutating runtime options)
        // AND throw synchronously so ToneAgent / WebMCP never reports status: "executed".
        void runtime.dispatchAction({ action: actionName, params: validatedParams }, undefined, {
          eventName: source === "agent" ? "webmcp" : "user",
          approvalHandler: null,
        });
        throw new Error(
          `APPROVAL_REQUIRED: Destructive action "${actionName}" was blocked by fail-closed approval gate. Configure ToneAgent({ requireApprovalForRisks: ["destructive"] }) and call agent.approve(approvalId), or provide onApprovalRequired.`
        );
      }
      // When `options.onApprovalRequired` IS configured, delegate to the per-dispatch unified gate
      // (still strictly fail-closed: only executes if `onApprovalRequired` explicitly approves).
      const binding: ActionBinding = { action: actionName, params: validatedParams };
      const promise = runtime.dispatchAction(binding, undefined, {
        eventName: source === "agent" ? "webmcp" : "user",
        approvalHandler: unifiedApprovalGate,
      });
      return {
        ok: true,
        action: actionName,
        risk,
        primitiveRisk,
        params: validatedParams,
        promise,
      };
    }

    // ── Agent-Approved Destructive Execution or Non-Destructive Action ──────
    const binding: ActionBinding = { action: actionName, params: validatedParams };

    if (risk === "destructive" && approvedByAgent) {
      const ticketKey = `${actionName}:${stableSerialize(validatedParams)}`;
      approvedTickets.set(ticketKey, (approvedTickets.get(ticketKey) ?? 0) + 1);

      // Use per-dispatch approvalHandler (unified gate or scoped one-time ticket gate)
      // so runtime.updateOptions is never mutated and concurrent UI dispatches stay isolated.
      const promise = runtime.dispatchAction(binding, undefined, {
        eventName: "webmcp",
        approvalHandler: unifiedApprovalGate ?? ticketOnlyApprovalGate,
      });
      return {
        ok: true,
        action: actionName,
        risk,
        primitiveRisk,
        params: validatedParams,
        promise,
      };
    }

    // Read / Write non-destructive actions
    const promise = runtime.dispatchAction(binding, undefined, {
      eventName: source === "agent" ? "webmcp" : "user",
    });
    return {
      ok: true,
      action: actionName,
      risk,
      primitiveRisk,
      params: validatedParams,
      promise,
    };
  };

  const api: ToneSpecSurfaceApi = {
    snapshot: () => buildSurfaceSnapshot(),
    setField,
    validateForm,
    dispatchCatalogAction,
  };

  const store: ToneStoreLike<ToneSpecSurfaceSnapshot> = {
    get: () => buildSurfaceSnapshot(),
    set: () => buildSurfaceSnapshot(),
    subscribe: (listener) => {
      if (destroyed) return () => {};
      storeListeners.add(listener);
      return () => {
        storeListeners.delete(listener);
      };
    },
    destroy: () => {
      storeListeners.clear();
    },
  };

  const buildAgentDescriptor = (): TonePrimitiveAgentDescriptorLike => {
    const actions: Record<string, TonePrimitiveAgentActionLike> = {
      snapshot: {
        description:
          "Read live GenUI surface snapshot (root, reactive state, component counts, validation status, and bindable form fields).",
        risk: "safe",
        inputSchema: { type: "object", properties: {} },
        execute: () => buildSurfaceSnapshot(),
      },
      setField: {
        description:
          "Safely write a value to a bound GenUI form field identified by its RFC 6901 JSON Pointer `statePath`.",
        risk: setFieldRisk,
        inputSchema: {
          type: "object",
          required: ["statePath", "value"],
          properties: {
            statePath: {
              type: "string",
              description: "RFC 6901 JSON Pointer path of a bound form field (e.g. '/form/email').",
            },
            value: {
              description: "Next value to assign to the form field.",
            },
          },
        },
        execute: (args) => {
          const pathArg =
            typeof args.statePath === "string"
              ? args.statePath
              : typeof args.path === "string"
                ? args.path
                : "";
          return setField(pathArg, args.value);
        },
      },
      validateForm: {
        description:
          "Run declarative validation rules across all registered form fields (or an optional `scopeElementKey` Form) and return structured field errors.",
        risk: "safe",
        inputSchema: {
          type: "object",
          properties: {
            scopeElementKey: {
              type: "string",
              description: "Optional Form element key to scope validation.",
            },
          },
        },
        execute: (args) => {
          const scope =
            typeof args.scopeElementKey === "string" && args.scopeElementKey.length > 0
              ? args.scopeElementKey
              : undefined;
          return validateForm(scope);
        },
      },
    };

    const declaredActions = collectDeclaredActions(runtime, options);
    for (const actionInfo of declaredActions) {
      if (
        actionInfo.name === "snapshot" ||
        actionInfo.name === "setField" ||
        actionInfo.name === "validateForm"
      ) {
        continue;
      }
      actions[actionInfo.name] = {
        description: actionInfo.description,
        risk: actionInfo.primitiveRisk,
        inputSchema: actionInfo.inputSchema,
        execute: (args, meta) => {
          const isApproved =
            actionInfo.risk === "destructive"
              ? (approvalContext?.verifyFreshAgentApproval(actionInfo.name) ?? false)
              : false;
          return dispatchCatalogAction(actionInfo.name, isPlainObject(args) ? args : {}, {
            approvedByAgent: isApproved,
            source: meta.source,
          });
        },
      };
    }

    return {
      label,
      getStatus: () => {
        const snap = buildSurfaceSnapshot();
        if (snap.isStreaming) return "streaming";
        if (snap.validation.violations.length > 0) return "error";
        if (!snap.validation.valid) return "invalid";
        if (snap.renderedComponentCount === 0) return "empty";
        return "ready";
      },
      getValue: () => buildSurfaceSnapshot(),
      getDisplayValue: () => {
        const snap = buildSurfaceSnapshot();
        return `${snap.root || "(empty)"} (${snap.renderedComponentCount} components, ${snap.bindableFields.length} bound fields)`;
      },
      getOptions: () => {
        const snap = buildSurfaceSnapshot();
        return snap.bindableFields.map((field) => ({
          value: field.statePath,
          label: field.label ? `${field.label} (${field.statePath})` : field.statePath,
          selected: field.value !== undefined && field.value !== "",
        }));
      },
      actions,
    };
  };

  const getSlotElement = (slot: string): HTMLElement | null => {
    if (slot === "root") {
      return options.getRootElement?.() ?? slotElements.get("root") ?? null;
    }
    return slotElements.get(slot) ?? null;
  };

  const setSlotElement = (slot: string, element: HTMLElement | null): void => {
    if (element) slotElements.set(slot, element);
    else slotElements.delete(slot);
  };

  return {
    id,
    name: "genui-surface",
    store,
    api,
    slotNames: ["root"] as const,
    getOptions: () => ({ ...currentOptions }),
    updateOptions: (patch) => {
      if (destroyed) return;
      currentOptions = { ...currentOptions, ...patch };
    },
    getState: () => buildSurfaceSnapshot(),
    subscribe: (listener) => {
      if (destroyed) return () => {};
      const wrapped = () => listener();
      storeListeners.add(wrapped);
      return () => {
        storeListeners.delete(wrapped);
      };
    },
    getSlotProps: (slot) => ({
      id,
      "data-slot": slot === "root" ? "genui-surface" : `genui-surface-${slot}`,
      "data-state": buildSurfaceSnapshot().isStreaming ? "streaming" : "ready",
      ref: (el: HTMLElement | null) => {
        setSlotElement(slot, el);
      },
    }),
    getSlotElement,
    setSlotElement,
    getAgentDescriptor: () => (destroyed ? null : buildAgentDescriptor()),
    isDestroyed: () => destroyed,
    destroy: () => {
      if (destroyed) return;
      destroyed = true;
      unsubscribeRuntime();
      storeListeners.clear();
      slotElements.clear();
      approvedTickets.clear();
      if (unifiedApprovalGate && runtime.getApprovalHandler() === unifiedApprovalGate) {
        runtime.updateOptions({ onApprovalRequired: previousRuntimeApprovalHandler });
      }
    },
  };
}

/**
 * Wraps a framework-agnostic `ToneRendererRuntime` as a Surface-level
 * `@tone-ui/sdk` `TonePrimitiveInstance`-compatible adapter so React, Vue, Vanilla,
 * or headless hosts can attach it to `createToneAgent()` / W3C WebMCP.
 */
export function createToneSpecPrimitiveAdapter(
  runtime: ToneRendererRuntime,
  options: ToneSpecPrimitiveAdapterOptions = {}
): ToneSpecPrimitiveAdapter {
  return createToneSpecPrimitiveAdapterInternal(runtime, options);
}

/**
 * Explicitly opts a live `ToneRendererRuntime` into a `ToneAgent` (and therefore
 * automatically into W3C WebMCP `navigator.modelContext` via `agent.syncToWebMCP()`).
 *
 * Exposes Surface-level `snapshot`, safe `setField`, `validateForm`, and every
 * Catalog Action with risk mapped via `mapToneActionRiskToPrimitiveRisk` and a
 * unified fail-closed destructive approval gate.
 */
export function attachToneSpecToAgent(
  runtime: ToneRendererRuntime,
  agent: ToneAgentLike,
  options: AttachToneSpecToAgentOptions = {}
): ToneSpecAgentAttachment {
  const ref = options.ref && options.ref.trim().length > 0 ? options.ref : "genui";
  const consumedApprovedEntries = new WeakSet<ToneAgentAuditEntryLike>();
  const consumedApprovedIds = new Set<string>();

  const verifyFreshAgentApproval = (actionName: string): boolean => {
    if (typeof agent.getAuditLog !== "function") return false;
    const log = agent.getAuditLog();
    // `ToneAgent.approve()` records `{ id, ref, action, status: "approved" }` immediately
    // before synchronously calling `handler.execute()`. Inspect the trailing entry using
    // object identity / unique id (immune to bounded auditLog truncation).
    const lastIdx = log.length - 1;
    if (lastIdx < 0) return false;
    const latest = log[lastIdx];
    if (!latest) return false;
    if (consumedApprovedEntries.has(latest)) return false;
    if (latest.id && consumedApprovedIds.has(latest.id)) return false;
    if (latest.status === "approved" && latest.ref === ref && latest.action === actionName) {
      consumedApprovedEntries.add(latest);
      if (latest.id) {
        consumedApprovedIds.add(latest.id);
        if (consumedApprovedIds.size > 512) {
          const oldest = consumedApprovedIds.values().next().value;
          if (oldest !== undefined) consumedApprovedIds.delete(oldest);
        }
      }
      return true;
    }
    return false;
  };

  const adapter = createToneSpecPrimitiveAdapterInternal(runtime, options, {
    verifyFreshAgentApproval,
  });

  const detachFromAgent = agent.attach(adapter, {
    ref,
    label: options.label ?? "Tone GenUI Surface",
    framework: options.framework ?? "headless",
    getRootElement: options.getRootElement,
  });

  let detached = false;
  const detach = (): void => {
    if (detached) return;
    detached = true;
    detachFromAgent();
    adapter.destroy();
  };

  return {
    ref,
    adapter,
    getSnapshot: () => adapter.getState(),
    detach,
    destroy: detach,
  };
}
