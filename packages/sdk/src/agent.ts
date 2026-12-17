import type {
  PrimitiveActionRisk,
  PrimitiveAgentOptionItem,
  TonePrimitiveInstance,
} from "./primitive.ts";
import { createToneId } from "./store.ts";

export type ToneAgentFramework = "react" | "vue" | "solid" | "vanilla" | "headless";
export type ToneAgentActionSource = "agent" | "user";

export interface ToneAgentAttachOptions {
  /** Stable reference identifier used in `snapshot()`, `query()`, and `act()`. */
  ref?: string;
  /** Optional display label override for this mounted instance. */
  label?: string;
  /** Framework adapter hosting this mounted primitive instance. */
  framework?: ToneAgentFramework;
  /** Optional root DOM element resolver (falls back to `instance.getSlotElement("root")`). */
  getRootElement?: () => HTMLElement | null;
}

export interface ToneAgentDomTelemetry {
  connected: boolean;
  rootSlot: string | null;
  rootState: string | null;
  triggerExpanded: string | null;
  contentState: string | null;
}

export interface ToneAgentSnapshotAction {
  name: string;
  description: string;
  risk: PrimitiveActionRisk;
  inputSchema?: Record<string, unknown>;
}

export interface ToneAgentSnapshotNode {
  ref: string;
  id: string;
  primitive: string;
  framework: ToneAgentFramework;
  label: string;
  status: string;
  state: Record<string, unknown>;
  value: unknown;
  displayValue?: string;
  options?: readonly PrimitiveAgentOptionItem[];
  actions: readonly ToneAgentSnapshotAction[];
  dom: ToneAgentDomTelemetry;
}

export interface ToneAgentQueryFilter {
  ref?: string;
  primitive?: string;
  framework?: ToneAgentFramework;
  status?: string;
  labelIncludes?: string;
  optionIncludes?: string;
  hasAction?: string;
}

export interface ToneAgentQueryMatch extends ToneAgentSnapshotNode {
  matchedOptions?: readonly PrimitiveAgentOptionItem[];
}

export interface ToneAgentActStep {
  ref: string;
  action: string;
  args?: Record<string, unknown>;
}

export interface ToneAgentInterceptContext {
  step: ToneAgentActStep;
  source: ToneAgentActionSource;
  node: ToneAgentSnapshotNode;
  risk: PrimitiveActionRisk;
}

export type ToneAgentInterceptDecision =
  | "allow"
  | { decision: "allow" }
  | { decision: "deny"; reason?: string }
  | { decision: "require_approval"; reason?: string };

export interface ToneAgentPendingApproval {
  approvalId: string;
  ref: string;
  primitive: string;
  label: string;
  action: string;
  args: Record<string, unknown>;
  risk: PrimitiveActionRisk;
  reason: string;
  status: "pending" | "approved" | "rejected";
}

export interface ToneAgentStepResult {
  ref: string;
  action: string;
  status: "executed" | "awaiting_approval" | "denied" | "error";
  output?: unknown;
  approval?: ToneAgentPendingApproval;
  error?: string;
}

export interface ToneAgentActResult {
  ok: boolean;
  source: ToneAgentActionSource;
  results: readonly ToneAgentStepResult[];
  snapshot: readonly ToneAgentSnapshotNode[];
}

export interface ToneAgentAuditEntry {
  id: string;
  timestamp: string;
  source: ToneAgentActionSource;
  ref: string;
  action: string;
  status: "executed" | "awaiting_approval" | "approved" | "rejected" | "denied" | "error";
  reason?: string;
}

export interface ToneAgentOptions {
  /** Optional intercept/approval hook invoked before executing every action step. */
  beforeAct?: (ctx: ToneAgentInterceptContext) => ToneAgentInterceptDecision;
  /** Optional risk levels that automatically pause for approval when `source === "agent"`. */
  requireApprovalForRisks?: readonly PrimitiveActionRisk[];
}

/** W3C WebMCP tool definition registered on `navigator.modelContext`. */
export interface WebMCPToolDefinition {
  name: string;
  description: string;
  inputSchema?: Record<string, unknown>;
  annotations?: {
    readOnlyHint?: boolean;
    destructiveHint?: boolean;
    idempotentHint?: boolean;
  };
  execute: (args: Record<string, unknown>, client?: unknown) => unknown;
}

/** W3C WebMCP `navigator.modelContext` browser contract. */
export interface WebMCPModelContext {
  registerTool: (tool: WebMCPToolDefinition) => void;
  unregisterTool: (name: string) => void;
}

export interface WebMCPSyncOptions {
  /** Prefix applied to registered WebMCP tool names (default: `"tone_ui"`). */
  prefix?: string;
  /** Register read-only `${prefix}_snapshot` & `${prefix}_query` discovery tools (default: true). */
  includeDiscoveryTools?: boolean;
  /** Register per-instance executable action tools (default: true). */
  includeActionTools?: boolean;
}

export interface WebMCPSyncHandle {
  /** Reconciles attached primitive tools against `modelContext` immediately. */
  sync: () => readonly string[];
  /** Lists all currently registered WebMCP tool names managed by this handle. */
  getRegisteredTools: () => readonly string[];
  /** Unregisters all managed WebMCP tools and stops watching future mounts/unmounts. */
  dispose: () => void;
}

export interface ToneAgentAttachableInstance {
  readonly id: string;
  readonly name: string;
  subscribe(listener: () => void): () => void;
  isDestroyed(): boolean;
  getState(): Record<string, unknown>;
  getOptions(): Record<string, unknown>;
  getSlotElement(slot: string): HTMLElement | null;
  getAgentDescriptor(): ReturnType<TonePrimitiveInstance["getAgentDescriptor"]>;
}

export interface ToneAgent {
  /** Attaches directly to a live mounted primitive instance (React, Vue, Vanilla, or headless). */
  attach: (instance: ToneAgentAttachableInstance, options?: ToneAgentAttachOptions) => () => void;
  /** Reads live state, values, labels, DOM telemetry, and actions from all mounted instances. */
  snapshot: () => readonly ToneAgentSnapshotNode[];
  /** Filters live mounted instances and their live options. */
  query: (filter?: ToneAgentQueryFilter) => readonly ToneAgentQueryMatch[];
  /** Executes ordered action steps against live mounted primitive instances. */
  act: (payload: {
    steps: readonly ToneAgentActStep[];
    source?: ToneAgentActionSource;
  }) => ToneAgentActResult;
  /** Approves and executes a previously intercepted pending action on the live instance. */
  approve: (approvalId: string) => ToneAgentStepResult;
  /** Rejects a pending approval without mutating live DOM/state. */
  reject: (approvalId: string) => ToneAgentPendingApproval | null;
  getPendingApprovals: () => readonly ToneAgentPendingApproval[];
  getAuditLog: () => readonly ToneAgentAuditEntry[];
  getAttachedRefs: () => readonly string[];
  /** Monotonic state/attachment revision for tear-free React/Vue subscriptions. */
  getVersion: () => number;
  /** Subscribes to attachment, state, approval, or audit changes. */
  subscribe: (listener: () => void) => () => void;
  /** Synchronizes live mounted primitives & actions to W3C WebMCP (`navigator.modelContext`). */
  syncToWebMCP: (
    modelContext?: WebMCPModelContext | null,
    options?: WebMCPSyncOptions
  ) => WebMCPSyncHandle;
}

interface AttachedEntry {
  ref: string;
  labelOverride?: string;
  framework: ToneAgentFramework;
  instance: ToneAgentAttachableInstance;
  getRootElement?: () => HTMLElement | null;
  unsubscribeInstance: () => void;
}

interface StoredPendingApproval {
  record: ToneAgentPendingApproval;
  step: ToneAgentActStep;
  source: ToneAgentActionSource;
}

function sanitizeToolToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function resolveDefaultModelContext(): WebMCPModelContext | null {
  if (typeof navigator === "undefined") return null;
  const candidate = (navigator as Navigator & { modelContext?: WebMCPModelContext }).modelContext;
  if (
    candidate &&
    typeof candidate.registerTool === "function" &&
    typeof candidate.unregisterTool === "function"
  ) {
    return candidate;
  }
  return null;
}

function readDomTelemetry(entry: AttachedEntry): ToneAgentDomTelemetry {
  const rootEl = entry.getRootElement?.() ?? entry.instance.getSlotElement("root");
  const triggerEl = entry.instance.getSlotElement("trigger");
  const contentEl = entry.instance.getSlotElement("content");

  return {
    connected: Boolean(rootEl?.isConnected || triggerEl?.isConnected),
    rootSlot: rootEl?.getAttribute("data-slot") ?? null,
    rootState: rootEl?.getAttribute("data-state") ?? null,
    triggerExpanded: triggerEl?.getAttribute("aria-expanded") ?? null,
    contentState: contentEl?.getAttribute("data-state") ?? null,
  };
}

function buildSnapshotNode(entry: AttachedEntry): ToneAgentSnapshotNode {
  const descriptor = entry.instance.getAgentDescriptor();
  const state = entry.instance.getState();

  const actions: ToneAgentSnapshotAction[] = descriptor
    ? Object.entries(descriptor.actions).map(([name, handler]) => ({
        name,
        description: handler.description,
        risk: handler.risk,
        inputSchema: handler.inputSchema,
      }))
    : [];

  return {
    ref: entry.ref,
    id: entry.instance.id,
    primitive: entry.instance.name,
    framework: entry.framework,
    label: entry.labelOverride ?? descriptor?.label ?? entry.instance.name,
    status: descriptor?.getStatus() ?? (state.open === true ? "open" : "idle"),
    state: { ...state },
    value: descriptor?.getValue(),
    displayValue: descriptor?.getDisplayValue?.(),
    options: descriptor?.getOptions?.(),
    actions,
    dom: readDomTelemetry(entry),
  };
}

/**
 * Synchronizes a live `ToneAgent` with a W3C WebMCP `modelContext`
 * (`navigator.modelContext.registerTool` / `unregisterTool`), exposing both
 * read-only discovery tools and live DOM-mutating primitive action tools.
 */
export function syncToWebMCP(
  agent: ToneAgent,
  modelContext?: WebMCPModelContext | null,
  options: WebMCPSyncOptions = {}
): WebMCPSyncHandle {
  const resolvedCtx = modelContext === undefined ? resolveDefaultModelContext() : modelContext;
  if (!resolvedCtx) {
    return {
      sync: () => [],
      getRegisteredTools: () => [],
      dispose: () => {},
    };
  }
  const ctx: WebMCPModelContext = resolvedCtx;

  const prefix = sanitizeToolToken(options.prefix ?? "tone_ui") || "tone_ui";
  const includeDiscoveryTools = options.includeDiscoveryTools ?? true;
  const includeActionTools = options.includeActionTools ?? true;

  const registered = new Map<string, string>();
  let disposed = false;

  function computeDesiredTools(): Map<string, { signature: string; tool: WebMCPToolDefinition }> {
    const desired = new Map<string, { signature: string; tool: WebMCPToolDefinition }>();

    if (includeDiscoveryTools) {
      const snapshotName = `${prefix}_snapshot`;
      desired.set(snapshotName, {
        signature: "discovery:snapshot",
        tool: {
          name: snapshotName,
          description: "Inspect live mounted Tone UI primitives, values, options, and DOM state.",
          inputSchema: { type: "object", properties: {} },
          annotations: { readOnlyHint: true, idempotentHint: true },
          execute: () => ({ nodes: agent.snapshot() }),
        },
      });

      const queryName = `${prefix}_query`;
      desired.set(queryName, {
        signature: "discovery:query",
        tool: {
          name: queryName,
          description:
            "Filter mounted Tone UI primitives by ref, label, primitive, framework, or option.",
          inputSchema: {
            type: "object",
            properties: {
              ref: { type: "string" },
              primitive: { type: "string" },
              framework: {
                type: "string",
                enum: ["react", "vue", "solid", "vanilla", "headless"],
              },
              status: { type: "string" },
              labelIncludes: { type: "string" },
              optionIncludes: { type: "string" },
              hasAction: { type: "string" },
            },
          },
          annotations: { readOnlyHint: true, idempotentHint: true },
          execute: (args) => ({ matches: agent.query(args as ToneAgentQueryFilter) }),
        },
      });
    }

    if (includeActionTools) {
      for (const node of agent.snapshot()) {
        const refToken = sanitizeToolToken(node.ref);
        for (const action of node.actions) {
          const actionToken = sanitizeToolToken(action.name);
          const baseToolName = `${prefix}_${refToken}_${actionToken}`;
          let toolName = baseToolName;
          let collisionIdx = 2;
          while (desired.has(toolName)) {
            toolName = `${baseToolName}_${collisionIdx}`;
            collisionIdx += 1;
          }
          const signature = `${node.id}:${node.label}:${action.name}:${action.risk}:${action.description}`;
          desired.set(toolName, {
            signature,
            tool: {
              name: toolName,
              description: `[${node.label} (${node.framework})] ${action.description}`,
              inputSchema: action.inputSchema ?? { type: "object", properties: {} },
              annotations: {
                readOnlyHint: action.risk === "safe",
                destructiveHint: action.risk === "destructive",
              },
              execute: (args) =>
                agent.act({
                  source: "agent",
                  steps: [{ ref: node.ref, action: action.name, args }],
                }),
            },
          });
        }
      }
    }

    return desired;
  }

  function sync(): readonly string[] {
    if (disposed) return [];
    const desired = computeDesiredTools();

    // Unregister tools for detached primitives or renamed refs.
    for (const name of Array.from(registered.keys())) {
      if (!desired.has(name)) {
        ctx.unregisterTool(name);
        registered.delete(name);
      }
    }

    // Register new or updated tools.
    for (const [name, entry] of desired.entries()) {
      const existingSig = registered.get(name);
      if (existingSig !== entry.signature) {
        if (existingSig !== undefined) {
          ctx.unregisterTool(name);
        }
        ctx.registerTool(entry.tool);
        registered.set(name, entry.signature);
      }
    }

    return Array.from(registered.keys());
  }

  sync();

  const unsubscribe = agent.subscribe(() => {
    sync();
  });

  return {
    sync,
    getRegisteredTools: () => Array.from(registered.keys()),
    dispose() {
      if (disposed) return;
      disposed = true;
      unsubscribe();
      for (const name of Array.from(registered.keys())) {
        ctx.unregisterTool(name);
      }
      registered.clear();
    },
  };
}

/**
 * Production runtime Agent Bridge + W3C WebMCP host:
 * Attaches directly to live mounted primitive instances (React 19, Vue 3, Vanilla DOM,
 * or headless), exposing `snapshot()`, `query()`, `act({ steps, source })`, approval gating,
 * audit logging, and live `syncToWebMCP(modelContext)` registration.
 */
const FORBIDDEN_AGENT_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const MAX_AUDIT_LOG_ENTRIES = 500;
const MAX_PENDING_APPROVALS = 200;

function sanitizeAgentValue(val: unknown, depth: number): unknown {
  if (depth > 16 || val === null || typeof val !== "object") {
    return val;
  }
  if (Array.isArray(val)) {
    return val.map((item) => sanitizeAgentValue(item, depth + 1));
  }
  const proto = Object.getPrototypeOf(val) as unknown;
  if (proto === Object.prototype || proto === null) {
    return sanitizeAgentArgs(val as Record<string, unknown>, depth + 1);
  }
  return val;
}

function sanitizeAgentArgs(
  raw: Record<string, unknown> | undefined,
  depth = 0
): Record<string, unknown> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw) || depth > 16) {
    return {};
  }
  const clean: Record<string, unknown> = {};
  for (const key of Object.keys(raw)) {
    if (FORBIDDEN_AGENT_KEYS.has(key)) continue;
    clean[key] = sanitizeAgentValue(raw[key], depth);
  }
  return clean;
}

export function createToneAgent(options: ToneAgentOptions = {}): ToneAgent {
  const entries = new Map<string, AttachedEntry>();
  const pendingApprovals = new Map<string, StoredPendingApproval>();
  const auditLog: ToneAgentAuditEntry[] = [];
  const listeners = new Set<() => void>();
  const requireApprovalForRisks = new Set<PrimitiveActionRisk>(
    options.requireApprovalForRisks ?? []
  );
  let version = 0;

  function emitChange(): void {
    version += 1;
    for (const listener of Array.from(listeners)) {
      listener();
    }
  }

  function recordAudit(
    source: ToneAgentActionSource,
    ref: string,
    action: string,
    status: ToneAgentAuditEntry["status"],
    reason?: string
  ): void {
    auditLog.push({
      id: createToneId("audit"),
      timestamp: new Date().toISOString(),
      source,
      ref,
      action,
      status,
      reason,
    });
    if (auditLog.length > MAX_AUDIT_LOG_ENTRIES) {
      auditLog.splice(0, auditLog.length - MAX_AUDIT_LOG_ENTRIES);
    }
  }

  function attach(
    instance: ToneAgentAttachableInstance,
    attachOptions: ToneAgentAttachOptions = {}
  ): () => void {
    const ref = attachOptions.ref ?? instance.id;
    const prev = entries.get(ref);
    if (prev) {
      prev.unsubscribeInstance();
    }

    const unsubscribeInstance = instance.subscribe(() => {
      emitChange();
    });

    const entry: AttachedEntry = {
      ref,
      labelOverride: attachOptions.label,
      framework: attachOptions.framework ?? "headless",
      instance,
      getRootElement: attachOptions.getRootElement,
      unsubscribeInstance,
    };
    entries.set(ref, entry);
    emitChange();

    return () => {
      if (entries.get(ref) === entry) {
        entry.unsubscribeInstance();
        entries.delete(ref);
        emitChange();
      }
    };
  }

  function snapshot(): readonly ToneAgentSnapshotNode[] {
    const nodes: ToneAgentSnapshotNode[] = [];
    for (const entry of entries.values()) {
      if (entry.instance.isDestroyed()) continue;
      nodes.push(buildSnapshotNode(entry));
    }
    return nodes;
  }

  function query(filter: ToneAgentQueryFilter = {}): readonly ToneAgentQueryMatch[] {
    const labelNeedle = filter.labelIncludes?.trim().toLowerCase();
    const optionNeedle = filter.optionIncludes?.trim().toLowerCase();
    const matches: ToneAgentQueryMatch[] = [];

    for (const node of snapshot()) {
      if (filter.ref && node.ref !== filter.ref) continue;
      if (filter.primitive && node.primitive !== filter.primitive) continue;
      if (filter.framework && node.framework !== filter.framework) continue;
      if (filter.status && node.status !== filter.status) continue;
      if (labelNeedle && !node.label.toLowerCase().includes(labelNeedle)) continue;
      if (filter.hasAction && !node.actions.some((a) => a.name === filter.hasAction)) continue;

      if (optionNeedle) {
        const matchedOptions = (node.options ?? []).filter(
          (opt) =>
            opt.label.toLowerCase().includes(optionNeedle) ||
            opt.value.toLowerCase().includes(optionNeedle)
        );
        if (matchedOptions.length === 0) continue;
        matches.push({ ...node, matchedOptions });
        continue;
      }

      matches.push({ ...node });
    }

    return matches;
  }

  function executeDirect(
    entry: AttachedEntry,
    step: ToneAgentActStep,
    source: ToneAgentActionSource
  ): ToneAgentStepResult {
    const descriptor = entry.instance.getAgentDescriptor();
    const handler =
      descriptor && Object.hasOwn(descriptor.actions, step.action)
        ? descriptor.actions[step.action]
        : undefined;
    if (!handler) {
      const error = `Unknown action "${step.action}" on ref "${step.ref}".`;
      recordAudit(source, step.ref, step.action, "error", error);
      emitChange();
      return { ref: step.ref, action: step.action, status: "error", error };
    }

    try {
      const safeArgs = sanitizeAgentArgs(step.args);
      const output = handler.execute(safeArgs, { source });
      recordAudit(source, step.ref, step.action, "executed");
      emitChange();
      return {
        ref: step.ref,
        action: step.action,
        status: "executed",
        output,
      };
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      recordAudit(source, step.ref, step.action, "error", error);
      emitChange();
      return { ref: step.ref, action: step.action, status: "error", error };
    }
  }

  function evaluateIntercept(
    entry: AttachedEntry,
    step: ToneAgentActStep,
    source: ToneAgentActionSource,
    risk: PrimitiveActionRisk
  ): { decision: "allow" | "deny" | "require_approval"; reason?: string } {
    const node = buildSnapshotNode(entry);

    if (options.beforeAct) {
      const raw = options.beforeAct({ step, source, node, risk });
      if (raw === "allow") return { decision: "allow" };
      return raw;
    }

    if (source === "agent" && requireApprovalForRisks.has(risk)) {
      return {
        decision: "require_approval",
        reason: `Action "${step.action}" (${risk}) requires explicit approval before mutating live UI.`,
      };
    }

    return { decision: "allow" };
  }

  function act(payload: {
    steps: readonly ToneAgentActStep[];
    source?: ToneAgentActionSource;
  }): ToneAgentActResult {
    const source: ToneAgentActionSource = payload.source ?? "agent";
    const results: ToneAgentStepResult[] = [];
    let allExecuted = true;

    for (const step of payload.steps) {
      const entry = entries.get(step.ref);
      if (!entry || entry.instance.isDestroyed()) {
        const error = `Attached primitive ref "${step.ref}" not found.`;
        recordAudit(source, step.ref, step.action, "error", error);
        results.push({ ref: step.ref, action: step.action, status: "error", error });
        allExecuted = false;
        emitChange();
        continue;
      }

      const descriptor = entry.instance.getAgentDescriptor();
      const handler =
        descriptor && Object.hasOwn(descriptor.actions, step.action)
          ? descriptor.actions[step.action]
          : undefined;
      if (!handler) {
        const error = `Unknown action "${step.action}" on ref "${step.ref}".`;
        recordAudit(source, step.ref, step.action, "error", error);
        results.push({ ref: step.ref, action: step.action, status: "error", error });
        allExecuted = false;
        emitChange();
        continue;
      }

      const decision = evaluateIntercept(entry, step, source, handler.risk);
      if (decision.decision === "deny") {
        const reason = decision.reason ?? `Action "${step.action}" denied by intercept hook.`;
        recordAudit(source, step.ref, step.action, "denied", reason);
        results.push({
          ref: step.ref,
          action: step.action,
          status: "denied",
          error: reason,
        });
        allExecuted = false;
        emitChange();
        continue;
      }

      if (decision.decision === "require_approval") {
        const approvalId = createToneId("approval");
        const safeArgs = sanitizeAgentArgs(step.args);
        const approval: ToneAgentPendingApproval = {
          approvalId,
          ref: step.ref,
          primitive: entry.instance.name,
          label: entry.labelOverride ?? descriptor?.label ?? entry.instance.name,
          action: step.action,
          args: safeArgs,
          risk: handler.risk,
          reason:
            decision.reason ?? `Action "${step.action}" on "${step.ref}" requires human approval.`,
          status: "pending",
        };
        if (pendingApprovals.size >= MAX_PENDING_APPROVALS) {
          const oldestKey = pendingApprovals.keys().next().value;
          if (oldestKey !== undefined) pendingApprovals.delete(oldestKey);
        }
        pendingApprovals.set(approvalId, {
          record: approval,
          step: { ...step, args: safeArgs },
          source,
        });
        recordAudit(source, step.ref, step.action, "awaiting_approval", approval.reason);
        results.push({
          ref: step.ref,
          action: step.action,
          status: "awaiting_approval",
          approval,
        });
        allExecuted = false;
        emitChange();
        continue;
      }

      const stepResult = executeDirect(entry, step, source);
      if (stepResult.status !== "executed") {
        allExecuted = false;
      }
      results.push(stepResult);
    }

    return {
      ok: allExecuted,
      source,
      results,
      snapshot: snapshot(),
    };
  }

  function approve(approvalId: string): ToneAgentStepResult {
    const stored = pendingApprovals.get(approvalId);
    if (!stored || stored.record.status !== "pending") {
      return {
        ref: stored?.record.ref ?? "unknown",
        action: stored?.record.action ?? "unknown",
        status: "error",
        error: `Pending approval "${approvalId}" not found.`,
      };
    }

    const entry = entries.get(stored.step.ref);
    if (!entry || entry.instance.isDestroyed()) {
      pendingApprovals.delete(approvalId);
      recordAudit(
        stored.source,
        stored.step.ref,
        stored.step.action,
        "error",
        "Target primitive is no longer mounted."
      );
      emitChange();
      return {
        ref: stored.step.ref,
        action: stored.step.action,
        status: "error",
        error: `Attached primitive ref "${stored.step.ref}" is no longer mounted.`,
      };
    }

    stored.record.status = "approved";
    pendingApprovals.delete(approvalId);
    recordAudit(stored.source, stored.step.ref, stored.step.action, "approved");
    return executeDirect(entry, stored.step, stored.source);
  }

  function reject(approvalId: string): ToneAgentPendingApproval | null {
    const stored = pendingApprovals.get(approvalId);
    if (!stored || stored.record.status !== "pending") return null;
    stored.record.status = "rejected";
    pendingApprovals.delete(approvalId);
    recordAudit(stored.source, stored.step.ref, stored.step.action, "rejected");
    emitChange();
    return stored.record;
  }

  const agent: ToneAgent = {
    attach,
    snapshot,
    query,
    act,
    approve,
    reject,
    getPendingApprovals: () =>
      Array.from(pendingApprovals.values())
        .map((item) => item.record)
        .filter((record) => record.status === "pending"),
    getAuditLog: () => [...auditLog],
    getAttachedRefs: () => Array.from(entries.keys()),
    getVersion: () => version,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    syncToWebMCP(modelContext, syncOptions) {
      return syncToWebMCP(agent, modelContext, syncOptions);
    },
  };

  return agent;
}
