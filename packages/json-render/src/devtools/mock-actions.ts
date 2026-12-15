/**
 * Zero-backend JS Proxy mock action sandbox (`createMockActionHandler`) for
 * Tone GenUI DevTools.
 *
 * Allows interactive debugging of arbitrary declared catalog actions without a live server
 * while enforcing fail-closed approval for `destructive` actions and recording complete
 * invocation logs (params, risk level, approval outcome, duration).
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  isPlainObject,
  sanitizePlainValue,
  type ToneActionContext,
  type ToneActionHandler,
  type ToneActionRisk,
  type ToneApprovalDecision,
  type ToneApprovalHandler,
  type ToneApprovalRequest,
  type ToneCatalogLike,
} from "../core/index.ts";

export type ToneMockApprovalOutcome = "not-required" | "approved" | "rejected" | "blocked";

export type ToneMockActionStatus = "completed" | "rejected" | "blocked" | "error";

export interface ToneMockActionLogEntry {
  readonly id: string;
  readonly timestamp: number;
  readonly action: string;
  readonly risk: ToneActionRisk;
  readonly params: Readonly<Record<string, unknown>>;
  readonly approvalResult: ToneMockApprovalOutcome;
  readonly approvalReason?: string;
  readonly status: ToneMockActionStatus;
  readonly durationMs: number;
  readonly simulatedDelayMs: number;
  readonly result?: unknown;
  readonly error?: string;
  readonly overridden: boolean;
}

export type ToneMockActionOverride = (
  params: Record<string, unknown>,
  context: ToneActionContext
) => unknown;

export interface ToneMockActionHandlerOptions {
  /** Simulated async execution delay in ms (default `0`). */
  readonly delayMs?: number;
  /** Optional custom implementations for specific action names. */
  readonly overrides?: Readonly<Record<string, ToneMockActionOverride>>;
  /** Optional catalog reference used to resolve declared action risk levels. */
  readonly catalog?: Pick<ToneCatalogLike, "getActionRisk" | "actions">;
  /**
   * Fail-closed default (`false`): destructive actions are blocked unless approved via
   * `approvalHandler` or explicitly opting into `autoApproveDestructive: true`.
   */
  readonly autoApproveDestructive?: boolean;
  /** Optional custom approval handler invoked for destructive actions. */
  readonly approvalHandler?: ToneApprovalHandler;
  /** Optional listener invoked immediately whenever a log entry is recorded. */
  readonly onLog?: (entry: ToneMockActionLogEntry) => void;
  /** Optional clock override for deterministic tests. */
  readonly now?: () => number;
}

export interface ToneMockActionSandbox {
  /**
   * JS `Proxy` returning a mock `ToneActionHandler` for any declared or ad-hoc action name.
   * Built-in `setState` / `toggleState` / `resetState` still mutate runtime state cleanly
   * while recording full invocation logs.
   */
  readonly handlers: Readonly<Record<string, ToneActionHandler>>;
  /**
   * Matching `ToneApprovalHandler` to pass to `createToneRendererRuntime` / `ToneSpecRenderer`
   * so human approval outcomes are logged and correlated with action dispatches.
   */
  readonly onApprovalRequired: ToneApprovalHandler;
  /**
   * Programmatic invocation helper for testing or custom preview widgets.
   */
  invoke(
    actionName: string,
    params?: Record<string, unknown>,
    context?: Partial<ToneActionContext>,
    meta?: { readonly risk?: ToneActionRisk }
  ): Promise<ToneMockActionLogEntry>;
  getLogs(): readonly ToneMockActionLogEntry[];
  clearLogs(): void;
  subscribe(listener: (logs: readonly ToneMockActionLogEntry[]) => void): () => void;
  setDelayMs(delayMs: number): void;
  setAutoApproveDestructive(approved: boolean): void;
  setApprovalHandler(handler: ToneApprovalHandler | undefined): void;
}

interface PendingApprovalRecord {
  readonly approved: boolean;
  readonly reason?: string;
}

function normalizeDecision(decision: ToneApprovalDecision): PendingApprovalRecord {
  if (typeof decision === "boolean") {
    return { approved: decision };
  }
  if (isPlainObject(decision)) {
    return {
      approved: decision.approved,
      reason: typeof decision.reason === "string" ? decision.reason : undefined,
    };
  }
  return { approved: false };
}

function waitMs(ms: number): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function createNoopActionContext(partial?: Partial<ToneActionContext>): ToneActionContext {
  const baseState = partial?.state ?? {};
  return {
    state: baseState,
    getState: partial?.getState ?? (() => baseState),
    setState: partial?.setState ?? (() => {}),
    dispatch: partial?.dispatch ?? (async () => {}),
    validateForm: partial?.validateForm,
  };
}

/**
 * Creates a JS `Proxy`-backed offline mock action sandbox for GenUI debugging.
 */
export function createMockActionHandler(
  options?: ToneMockActionHandlerOptions
): ToneMockActionSandbox {
  const now = options?.now ?? (() => Date.now());
  const overrides: Readonly<Record<string, ToneMockActionOverride>> = options?.overrides ?? {};
  const catalog = options?.catalog;

  let delayMs = Math.max(0, options?.delayMs ?? 0);
  let autoApproveDestructive = options?.autoApproveDestructive ?? false;
  let approvalHandler = options?.approvalHandler;

  const logs: ToneMockActionLogEntry[] = [];
  const listeners = new Set<(entries: readonly ToneMockActionLogEntry[]) => void>();
  const approvedTokens = new Map<string, PendingApprovalRecord[]>();
  let logSeq = 0;

  const nextLogId = (): string => {
    logSeq += 1;
    return `mock-act-${logSeq}`;
  };

  const resolveRisk = (actionName: string, explicitRisk?: ToneActionRisk): ToneActionRisk => {
    if (explicitRisk) return explicitRisk;
    const fromCatalog = catalog?.getActionRisk(actionName);
    if (fromCatalog) return fromCatalog;
    if (actionName === "deleteResource" || actionName.toLowerCase().startsWith("delete")) {
      return "destructive";
    }
    if (actionName === "notify" || actionName === "navigate" || actionName === "trackChange") {
      return "read";
    }
    return "write";
  };

  const pushLog = (entry: ToneMockActionLogEntry): ToneMockActionLogEntry => {
    logs.push(entry);
    options?.onLog?.(entry);
    const snapshot = [...logs];
    for (const listener of Array.from(listeners)) {
      listener(snapshot);
    }
    return entry;
  };

  const consumeApprovedToken = (actionName: string): PendingApprovalRecord | undefined => {
    const queue = approvedTokens.get(actionName);
    if (!queue || queue.length === 0) return undefined;
    const item = queue.shift();
    if (queue.length === 0) {
      approvedTokens.delete(actionName);
    }
    return item;
  };

  const evaluateApproval = async (
    request: ToneApprovalRequest,
    recordRejectionLog: boolean
  ): Promise<PendingApprovalRecord> => {
    const startTs = now();
    let decision: PendingApprovalRecord;

    if (approvalHandler) {
      try {
        decision = normalizeDecision(await approvalHandler(request));
      } catch (err) {
        decision = {
          approved: false,
          reason:
            err instanceof Error
              ? err.message
              : "Approval handler threw while evaluating destructive action.",
        };
      }
    } else if (autoApproveDestructive) {
      decision = {
        approved: true,
        reason: "Auto-approved by DevTools mock sandbox.",
      };
    } else {
      decision = {
        approved: false,
        reason:
          "Blocked by fail-closed DevTools sandbox (no approval granted for destructive action).",
      };
    }

    if (decision.approved) {
      const queue = approvedTokens.get(request.action) ?? [];
      queue.push(decision);
      approvedTokens.set(request.action, queue);
    } else if (recordRejectionLog) {
      const durationMs = Math.max(0, now() - startTs);
      pushLog({
        id: nextLogId(),
        timestamp: startTs,
        action: request.action,
        risk: request.risk,
        params: sanitizePlainValue(request.params) as Record<string, unknown>,
        approvalResult: "rejected",
        ...(decision.reason ? { approvalReason: decision.reason } : {}),
        status: "rejected",
        durationMs,
        simulatedDelayMs: 0,
        overridden: Object.hasOwn(overrides, request.action),
      });
    }

    return decision;
  };

  const onApprovalRequired: ToneApprovalHandler = async (request) => {
    const decision = await evaluateApproval(request, true);
    return decision;
  };

  const executeMockAction = async (
    actionName: string,
    rawParams: Record<string, unknown>,
    context: ToneActionContext,
    explicitRisk?: ToneActionRisk
  ): Promise<ToneMockActionLogEntry> => {
    const startTs = now();
    const risk = resolveRisk(actionName, explicitRisk);
    const safeParams = (isPlainObject(rawParams) ? sanitizePlainValue(rawParams) : {}) as Record<
      string,
      unknown
    >;
    const hasOverride = Object.hasOwn(overrides, actionName);

    let approvalResult: ToneMockApprovalOutcome = "not-required";
    let approvalReason: string | undefined;

    if (risk === "destructive") {
      const preApproved = consumeApprovedToken(actionName);
      if (preApproved) {
        approvalResult = "approved";
        approvalReason = preApproved.reason;
      } else {
        const directDecision = await evaluateApproval(
          {
            action: actionName,
            risk,
            params: safeParams,
            description: catalog?.actions[actionName]?.description ?? `Mock action ${actionName}`,
            state: context.state,
          },
          false
        );
        // Consume token if directDecision pushed one
        consumeApprovedToken(actionName);
        if (!directDecision.approved) {
          const durationMs = Math.max(0, now() - startTs);
          return pushLog({
            id: nextLogId(),
            timestamp: startTs,
            action: actionName,
            risk,
            params: safeParams,
            approvalResult: "rejected",
            ...(directDecision.reason ? { approvalReason: directDecision.reason } : {}),
            status: "rejected",
            durationMs,
            simulatedDelayMs: 0,
            overridden: hasOverride,
          });
        }
        approvalResult = "approved";
        approvalReason = directDecision.reason;
      }
    }

    const activeDelay = delayMs;
    if (activeDelay > 0) {
      await waitMs(activeDelay);
    }

    try {
      let result: unknown;
      if (hasOverride) {
        const overrideFn = overrides[actionName]!;
        result = await overrideFn(safeParams, context);
      } else if (actionName === "setState" && typeof safeParams.statePath === "string") {
        context.setState(safeParams.statePath, safeParams.value);
        result = { ok: true, statePath: safeParams.statePath, value: safeParams.value };
      } else if (actionName === "toggleState" && typeof safeParams.statePath === "string") {
        const currentVal = Boolean(context.getState(safeParams.statePath));
        const nextVal = !currentVal;
        context.setState(safeParams.statePath, nextVal);
        result = { ok: true, statePath: safeParams.statePath, value: nextVal };
      } else if (actionName === "resetState" && typeof safeParams.statePath === "string") {
        context.setState(safeParams.statePath, safeParams.value);
        result = { ok: true, statePath: safeParams.statePath, value: safeParams.value };
      } else {
        result = {
          mocked: true,
          action: actionName,
          receivedParams: safeParams,
        };
      }

      const durationMs = Math.max(0, now() - startTs);
      return pushLog({
        id: nextLogId(),
        timestamp: startTs,
        action: actionName,
        risk,
        params: safeParams,
        approvalResult,
        ...(approvalReason ? { approvalReason } : {}),
        status: "completed",
        durationMs,
        simulatedDelayMs: activeDelay,
        result,
        overridden: hasOverride,
      });
    } catch (err) {
      const durationMs = Math.max(0, now() - startTs);
      const message = err instanceof Error ? err.message : String(err);
      pushLog({
        id: nextLogId(),
        timestamp: startTs,
        action: actionName,
        risk,
        params: safeParams,
        approvalResult,
        ...(approvalReason ? { approvalReason } : {}),
        status: "error",
        durationMs,
        simulatedDelayMs: activeDelay,
        error: message,
        overridden: hasOverride,
      });
      throw err;
    }
  };

  const handlerCache = new Map<string, ToneActionHandler>();

  const getOrCreateHandler = (actionName: string): ToneActionHandler => {
    const existing = handlerCache.get(actionName);
    if (existing) return existing;

    const fn: ToneActionHandler = async (params, context) => {
      await executeMockAction(actionName, params, context);
    };
    handlerCache.set(actionName, fn);
    return fn;
  };

  const target: Record<string, ToneActionHandler> = {};
  const handlers = new Proxy<Record<string, ToneActionHandler>>(target, {
    get(_obj, prop) {
      if (typeof prop !== "string") return undefined;
      if (prop === "then" || prop === "toJSON" || FORBIDDEN_OBJECT_KEYS.has(prop)) {
        return undefined;
      }
      return getOrCreateHandler(prop);
    },
    has(_obj, prop) {
      if (typeof prop !== "string") return false;
      if (prop === "then" || prop === "toJSON" || FORBIDDEN_OBJECT_KEYS.has(prop)) {
        return false;
      }
      return true;
    },
    ownKeys() {
      const keys = new Set<string>(Object.keys(overrides));
      if (catalog?.actions) {
        for (const k of Object.keys(catalog.actions)) {
          if (!FORBIDDEN_OBJECT_KEYS.has(k)) keys.add(k);
        }
      }
      return Array.from(keys);
    },
    getOwnPropertyDescriptor(_obj, prop) {
      if (typeof prop !== "string" || prop === "then" || FORBIDDEN_OBJECT_KEYS.has(prop)) {
        return undefined;
      }
      return {
        configurable: true,
        enumerable: true,
        value: getOrCreateHandler(prop),
        writable: false,
      };
    },
  });

  return {
    handlers,
    onApprovalRequired,
    async invoke(actionName, params = {}, context, meta) {
      if (FORBIDDEN_OBJECT_KEYS.has(actionName)) {
        throw new Error(`Forbidden action name "${actionName}" is blocked.`);
      }
      return executeMockAction(actionName, params, createNoopActionContext(context), meta?.risk);
    },
    getLogs() {
      return [...logs];
    },
    clearLogs() {
      logs.length = 0;
      for (const listener of Array.from(listeners)) {
        listener([]);
      }
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    setDelayMs(nextDelayMs) {
      delayMs = Math.max(0, nextDelayMs);
    },
    setAutoApproveDestructive(approved) {
      autoApproveDestructive = approved;
    },
    setApprovalHandler(handler) {
      approvalHandler = handler;
    },
  };
}
