/**
 * Zero-dependency open-source observability event bus and prompt token estimator
 * for Tone GenUI (`@tone-ui/json-render`). Zero network telemetry, 100% local.
 */

import {
  FORBIDDEN_OBJECT_KEYS,
  type ToneGenUIEvent,
  type ToneGenUIEventBus,
  type ToneGenUIEventMap,
  type ToneGenUIEventType,
  type ToneGenUIObservabilityStats,
  type ToneSpec,
} from "./types.ts";

export interface ToneGenUIEventBusOptions {
  readonly maxHistory?: number;
  readonly onListenerError?: (error: unknown, event: ToneGenUIEvent) => void;
}

/**
 * Counts element occurrences grouped by component `type` in a `ToneSpec`.
 */
export function countSpecComponentUsage(spec: ToneSpec | undefined): Record<string, number> {
  const usage: Record<string, number> = {};
  if (!spec || typeof spec.elements !== "object" || spec.elements === null) {
    return usage;
  }
  for (const key of Object.keys(spec.elements)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
    const el = spec.elements[key];
    if (!el || typeof el.type !== "string" || FORBIDDEN_OBJECT_KEYS.has(el.type)) continue;
    usage[el.type] = (usage[el.type] ?? 0) + 1;
  }
  return usage;
}

/**
 * Zero-dependency deterministic token estimator for LLM prompts.
 * Calibrated to ~4 ASCII chars/token and ~0.8 tokens per CJK/wide character.
 */
export function estimatePromptTokens(text: string): number {
  if (!text || text.length === 0) return 0;

  let cjkCount = 0;
  let otherCount = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (
      (code >= 0x2e80 && code <= 0x9fff) ||
      (code >= 0xac00 && code <= 0xd7af) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xff00 && code <= 0xffef)
    ) {
      cjkCount += 1;
    } else {
      otherCount += 1;
    }
  }

  return Math.ceil(otherCount / 4 + cjkCount * 0.8);
}

/**
 * Creates a zero-dependency local observability event bus tracking streaming latency
 * (TTFT, total duration), chunk/error counts, component usage distribution,
 * action dispatches, approval decisions, and render violations.
 */
export function createToneGenUIEventBus(options?: ToneGenUIEventBusOptions): ToneGenUIEventBus {
  const maxHistory = Math.max(0, options?.maxHistory ?? 200);
  const typedListeners = new Map<
    ToneGenUIEventType,
    Set<(payload: ToneGenUIEventMap[ToneGenUIEventType]) => void>
  >();
  const anyListeners = new Set<(event: ToneGenUIEvent) => void>();
  const history: ToneGenUIEvent[] = [];

  let totalStreams = 0;
  let settledStreams = 0;
  let ttftSumMs = 0;
  let ttftCount = 0;
  let durationSumMs = 0;
  let totalStreamErrors = 0;
  let totalRenderErrors = 0;
  let approvalsRequested = 0;
  let approvalsApproved = 0;
  let approvalsRejected = 0;
  const componentUsage: Record<string, number> = {};
  const actionDispatches: Record<string, number> = {};

  const recordMetrics = (event: ToneGenUIEvent): void => {
    switch (event.type) {
      case "stream:start":
        totalStreams += 1;
        break;
      case "stream:ttft":
        ttftSumMs += event.payload.ttftMs;
        ttftCount += 1;
        break;
      case "stream:settled":
        settledStreams += 1;
        durationSumMs += event.payload.durationMs;
        totalStreamErrors += event.payload.errorCount;
        for (const [comp, count] of Object.entries(event.payload.componentUsage)) {
          if (FORBIDDEN_OBJECT_KEYS.has(comp)) continue;
          componentUsage[comp] = (componentUsage[comp] ?? 0) + count;
        }
        break;
      case "action:dispatch":
        if (
          event.payload.status === "started" &&
          !FORBIDDEN_OBJECT_KEYS.has(event.payload.action)
        ) {
          actionDispatches[event.payload.action] =
            (actionDispatches[event.payload.action] ?? 0) + 1;
        }
        break;
      case "approval:request":
        approvalsRequested += 1;
        break;
      case "approval:decision":
        if (event.payload.approved) approvalsApproved += 1;
        else approvalsRejected += 1;
        break;
      case "render:error":
        totalRenderErrors += 1;
        break;
      default:
        break;
    }
  };

  const emit = <K extends ToneGenUIEventType>(type: K, payload: ToneGenUIEventMap[K]): void => {
    const event = { type, payload } as unknown as ToneGenUIEvent;
    recordMetrics(event);

    if (maxHistory > 0) {
      history.push(event);
      if (history.length > maxHistory) {
        history.splice(0, history.length - maxHistory);
      }
    }

    const listeners = typedListeners.get(type);
    if (listeners) {
      for (const listener of Array.from(listeners)) {
        try {
          listener(payload);
        } catch (err) {
          options?.onListenerError?.(err, event);
        }
      }
    }

    for (const listener of Array.from(anyListeners)) {
      try {
        listener(event);
      } catch (err) {
        options?.onListenerError?.(err, event);
      }
    }
  };

  const on = <K extends ToneGenUIEventType>(
    type: K,
    listener: (payload: ToneGenUIEventMap[K]) => void
  ): (() => void) => {
    let bucket = typedListeners.get(type);
    if (!bucket) {
      bucket = new Set();
      typedListeners.set(type, bucket);
    }
    const wrapped = listener as (payload: ToneGenUIEventMap[ToneGenUIEventType]) => void;
    bucket.add(wrapped);
    return () => {
      bucket?.delete(wrapped);
    };
  };

  const once = <K extends ToneGenUIEventType>(
    type: K,
    listener: (payload: ToneGenUIEventMap[K]) => void
  ): (() => void) => {
    const unsubscribe = on(type, (payload) => {
      unsubscribe();
      listener(payload);
    });
    return unsubscribe;
  };

  const onAny = (listener: (event: ToneGenUIEvent) => void): (() => void) => {
    anyListeners.add(listener);
    return () => {
      anyListeners.delete(listener);
    };
  };

  const getHistory = (): readonly ToneGenUIEvent[] => [...history];

  const getStats = (): ToneGenUIObservabilityStats => ({
    totalStreams,
    settledStreams,
    avgTtftMs: ttftCount > 0 ? ttftSumMs / ttftCount : null,
    avgDurationMs: settledStreams > 0 ? durationSumMs / settledStreams : null,
    totalStreamErrors,
    totalRenderErrors,
    componentUsage: { ...componentUsage },
    actionDispatches: { ...actionDispatches },
    approvalsRequested,
    approvalsApproved,
    approvalsRejected,
  });

  const clearHistory = (): void => {
    history.length = 0;
  };

  const clear = (): void => {
    typedListeners.clear();
    anyListeners.clear();
    history.length = 0;
    totalStreams = 0;
    settledStreams = 0;
    ttftSumMs = 0;
    ttftCount = 0;
    durationSumMs = 0;
    totalStreamErrors = 0;
    totalRenderErrors = 0;
    approvalsRequested = 0;
    approvalsApproved = 0;
    approvalsRejected = 0;
    for (const k of Object.keys(componentUsage)) delete componentUsage[k];
    for (const k of Object.keys(actionDispatches)) delete actionDispatches[k];
  };

  return {
    on,
    once,
    onAny,
    emit,
    getHistory,
    getStats,
    clearHistory,
    clear,
  };
}
