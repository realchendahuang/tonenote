import type {
  PrimitiveActionRisk,
  PrimitiveAgentOptionItem,
  TonePrimitiveInstance,
} from "./primitive.ts";
import { createToneId } from "./store.ts";

export type ToneAgentFramework = "react" | "vanilla" | "headless";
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

export interface ToneAgent {
  /** Attaches directly to a live mounted primitive instance (React, Vanilla, or headless). */
  attach: (
    instance: TonePrimitiveInstance<any, any, any, any>,
    options?: ToneAgentAttachOptions
  ) => () => void;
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
}

interface AttachedEntry {
  ref: string;
  labelOverride?: string;
  framework: ToneAgentFramework;
  instance: TonePrimitiveInstance<any, any, any, any>;
  getRootElement?: () => HTMLElement | null;
}

interface StoredPendingApproval {
  record: ToneAgentPendingApproval;
  step: ToneAgentActStep;
  source: ToneAgentActionSource;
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
 * Live runtime Agent Bridge inspired by Vercel UI SDK (`@ui-sdk/core/agent`):
 * Attaches directly to live mounted primitive instances (both React and Vanilla DOM),
 * exposing `snapshot()`, `query()`, and `act({ steps, source })` with optional
 * approval/intercept gating.
 */
export function createToneAgent(options: ToneAgentOptions = {}): ToneAgent {
  const entries = new Map<string, AttachedEntry>();
  const pendingApprovals = new Map<string, StoredPendingApproval>();
  const auditLog: ToneAgentAuditEntry[] = [];
  const requireApprovalForRisks = new Set<PrimitiveActionRisk>(
    options.requireApprovalForRisks ?? []
  );

  function recordAudit(
    source: ToneAgentActionSource,
    ref: string,
    action: string,
    status: ToneAgentAuditEntry["status"],
    reason?: string
  ): void {
    auditLog.push({
      timestamp: new Date().toISOString(),
      source,
      ref,
      action,
      status,
      reason,
    });
  }

  function attach(
    instance: TonePrimitiveInstance<any, any, any, any>,
    attachOptions: ToneAgentAttachOptions = {}
  ): () => void {
    const ref = attachOptions.ref ?? instance.id;
    const entry: AttachedEntry = {
      ref,
      labelOverride: attachOptions.label,
      framework: attachOptions.framework ?? "headless",
      instance,
      getRootElement: attachOptions.getRootElement,
    };
    entries.set(ref, entry);
    return () => {
      if (entries.get(ref) === entry) {
        entries.delete(ref);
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
    const handler = descriptor?.actions[step.action];
    if (!handler) {
      const error = `Unknown action "${step.action}" on ref "${step.ref}".`;
      recordAudit(source, step.ref, step.action, "error", error);
      return { ref: step.ref, action: step.action, status: "error", error };
    }

    try {
      const output = handler.execute(step.args ?? {}, { source });
      recordAudit(source, step.ref, step.action, "executed");
      return {
        ref: step.ref,
        action: step.action,
        status: "executed",
        output,
      };
    } catch (err) {
      const error = err instanceof Error ? err.message : String(err);
      recordAudit(source, step.ref, step.action, "error", error);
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
        continue;
      }

      const descriptor = entry.instance.getAgentDescriptor();
      const handler = descriptor?.actions[step.action];
      if (!handler) {
        const error = `Unknown action "${step.action}" on ref "${step.ref}".`;
        recordAudit(source, step.ref, step.action, "error", error);
        results.push({ ref: step.ref, action: step.action, status: "error", error });
        allExecuted = false;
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
        continue;
      }

      if (decision.decision === "require_approval") {
        const approvalId = createToneId("approval");
        const approval: ToneAgentPendingApproval = {
          approvalId,
          ref: step.ref,
          primitive: entry.instance.name,
          label: entry.labelOverride ?? descriptor?.label ?? entry.instance.name,
          action: step.action,
          args: { ...step.args },
          risk: handler.risk,
          reason:
            decision.reason ?? `Action "${step.action}" on "${step.ref}" requires human approval.`,
          status: "pending",
        };
        pendingApprovals.set(approvalId, { record: approval, step, source });
        recordAudit(source, step.ref, step.action, "awaiting_approval", approval.reason);
        results.push({
          ref: step.ref,
          action: step.action,
          status: "awaiting_approval",
          approval,
        });
        allExecuted = false;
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
      return {
        ref: stored.step.ref,
        action: stored.step.action,
        status: "error",
        error: `Attached primitive ref "${stored.step.ref}" is no longer mounted.`,
      };
    }

    stored.record.status = "approved";
    recordAudit(stored.source, stored.step.ref, stored.step.action, "approved");
    return executeDirect(entry, stored.step, stored.source);
  }

  function reject(approvalId: string): ToneAgentPendingApproval | null {
    const stored = pendingApprovals.get(approvalId);
    if (!stored || stored.record.status !== "pending") return null;
    stored.record.status = "rejected";
    recordAudit(stored.source, stored.step.ref, stored.step.action, "rejected");
    return stored.record;
  }

  return {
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
  };
}
