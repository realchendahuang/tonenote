import type { PrimitiveActionRisk } from "../primitive.ts";
import { createToneId, createToneStore } from "../store.ts";

export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface ApprovalRequestInput {
  id?: string;
  /** Human-readable title displayed in the approval surface. */
  title: string;
  /** Optional detailed rationale or diff preview. */
  description?: string;
  /** Action identifier being gated (e.g. `"delete_workspace"`). */
  action: string;
  /** Risk classification for UI styling & audit policy (default: "confirm"). */
  risk?: PrimitiveActionRisk;
  /** Optional structured action payload / arguments. */
  payload?: Record<string, unknown>;
  /** Actor that initiated the request (default: "agent"). */
  requestedBy?: "agent" | "user" | "system";
}

export interface ApprovalRecord {
  readonly id: string;
  readonly title: string;
  readonly description?: string;
  readonly action: string;
  readonly risk: PrimitiveActionRisk;
  readonly payload: Record<string, unknown>;
  readonly requestedBy: "agent" | "user" | "system";
  readonly status: ApprovalStatus;
  readonly createdAt: string;
  readonly resolvedAt?: string;
  readonly resolvedBy?: string;
  readonly note?: string;
}

export interface ApprovalDecisionOptions {
  resolvedBy?: string;
  note?: string;
}

export interface ApprovalRequestHandle {
  record: ApprovalRecord;
  wait: () => Promise<ApprovalRecord>;
}

export interface ApprovalGateOptions {
  onRequest?: (record: ApprovalRecord) => void;
  onResolve?: (record: ApprovalRecord) => void;
}

interface ApprovalGateState extends Record<string, unknown> {
  records: readonly ApprovalRecord[];
}

export interface ApprovalGateBehavior {
  request: (input: ApprovalRequestInput) => ApprovalRequestHandle;
  approve: (id: string, opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
  reject: (id: string, opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
  approveLatest: (opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
  rejectLatest: (opts?: ApprovalDecisionOptions) => ApprovalRecord | null;
  get: (id: string) => ApprovalRecord | null;
  getStatus: (id: string) => ApprovalStatus | null;
  getPending: () => readonly ApprovalRecord[];
  getResolved: () => readonly ApprovalRecord[];
  getLatestPending: () => ApprovalRecord | null;
  getAll: () => readonly ApprovalRecord[];
  subscribe: (listener: (records: readonly ApprovalRecord[]) => void) => () => void;
  destroy: () => void;
}

/**
 * Tone AI-Native human-in-the-loop approval gate (`pending -> approved | rejected`):
 * Pauses agent-initiated or high-risk actions behind an auditable, deterministic
 * state machine with both synchronous reads and awaitable decision promises.
 */
export function createApprovalGate(options: ApprovalGateOptions = {}): ApprovalGateBehavior {
  const store = createToneStore<ApprovalGateState>({
    records: [],
  });
  const waiters = new Map<string, Array<(record: ApprovalRecord) => void>>();
  const settledResults = new WeakMap<ApprovalRecord, ApprovalRecord>();
  let destroyed = false;

  function getRecord(id: string): ApprovalRecord | null {
    return store.get().records.find((record) => record.id === id) ?? null;
  }

  function request(input: ApprovalRequestInput): ApprovalRequestHandle {
    const id = input.id ?? createToneId("approval");
    const now = new Date().toISOString();

    if (destroyed) {
      const rejectedRecord: ApprovalRecord = {
        id,
        title: input.title,
        description: input.description,
        action: input.action,
        risk: input.risk ?? "confirm",
        payload: { ...input.payload },
        requestedBy: input.requestedBy ?? "agent",
        status: "rejected",
        createdAt: now,
        resolvedAt: now,
        resolvedBy: "system",
        note: "Approval gate has been destroyed.",
      };
      return {
        record: rejectedRecord,
        wait: () => Promise.resolve(rejectedRecord),
      };
    }

    const current = store.get().records;
    const existing = current.find((item) => item.id === id);
    if (existing && existing.status === "pending") {
      const superseded: ApprovalRecord = {
        ...existing,
        status: "rejected",
        resolvedAt: now,
        resolvedBy: "system",
        note: "Superseded by a newer approval request with the same id.",
      };
      settledResults.set(existing, superseded);
      const oldWaiters = waiters.get(id);
      if (oldWaiters) {
        waiters.delete(id);
        for (const resolve of oldWaiters) {
          resolve(superseded);
        }
      }
    }

    const record: ApprovalRecord = {
      id,
      title: input.title,
      description: input.description,
      action: input.action,
      risk: input.risk ?? "confirm",
      payload: { ...input.payload },
      requestedBy: input.requestedBy ?? "agent",
      status: "pending",
      createdAt: now,
    };

    const nextRecords = existing ? current.filter((item) => item.id !== id) : [...current];
    nextRecords.push(record);
    store.set({ records: nextRecords });
    options.onRequest?.(record);

    return {
      record,
      wait: () => {
        const settled = settledResults.get(record);
        if (settled) {
          return Promise.resolve(settled);
        }
        const latest = getRecord(id);
        if (latest && latest.status !== "pending") {
          return Promise.resolve(latest);
        }
        return new Promise<ApprovalRecord>((resolve) => {
          const list = waiters.get(id) ?? [];
          list.push(resolve);
          waiters.set(id, list);
        });
      },
    };
  }

  function resolveRecord(
    id: string,
    nextStatus: "approved" | "rejected",
    decisionOpts: ApprovalDecisionOptions = {}
  ): ApprovalRecord | null {
    const current = store.get().records;
    const index = current.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const existing = current[index]!;
    if (existing.status !== "pending") {
      return null;
    }

    const updated: ApprovalRecord = {
      ...existing,
      status: nextStatus,
      resolvedAt: new Date().toISOString(),
      resolvedBy: decisionOpts.resolvedBy ?? "human",
      note: decisionOpts.note,
    };

    const nextRecords = [...current];
    nextRecords[index] = updated;
    settledResults.set(existing, updated);
    store.set({ records: nextRecords });

    const pendingWaiters = waiters.get(id);
    if (pendingWaiters) {
      waiters.delete(id);
      for (const resolve of pendingWaiters) {
        resolve(updated);
      }
    }

    options.onResolve?.(updated);
    return updated;
  }

  function getPending(): readonly ApprovalRecord[] {
    return store.get().records.filter((record) => record.status === "pending");
  }

  function getLatestPending(): ApprovalRecord | null {
    const pending = getPending();
    return pending[pending.length - 1] ?? null;
  }

  return {
    request,
    approve: (id, opts) => resolveRecord(id, "approved", opts),
    reject: (id, opts) => resolveRecord(id, "rejected", opts),
    approveLatest(opts) {
      const latest = getLatestPending();
      return latest ? resolveRecord(latest.id, "approved", opts) : null;
    },
    rejectLatest(opts) {
      const latest = getLatestPending();
      return latest ? resolveRecord(latest.id, "rejected", opts) : null;
    },
    get: getRecord,
    getStatus: (id) => getRecord(id)?.status ?? null,
    getPending,
    getResolved: () => store.get().records.filter((record) => record.status !== "pending"),
    getLatestPending,
    getAll: () => store.get().records,
    subscribe: (listener) => store.subscribe((next) => listener(next.records)),
    destroy() {
      if (destroyed) return;
      destroyed = true;
      for (const pending of getPending()) {
        resolveRecord(pending.id, "rejected", {
          resolvedBy: "system",
          note: "Approval gate destroyed before decision.",
        });
      }
      waiters.clear();
      store.destroy();
    },
  };
}
