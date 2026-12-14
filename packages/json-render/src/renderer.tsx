import * as React from "react";
import {
  findForbiddenPropViolation,
  type ToneActionRisk,
  type ToneCatalog,
  type ToneValidationCode,
} from "./catalog.ts";
import { type ToneRegistry } from "./registry.tsx";
import {
  applySpecPatch,
  applySpecPatches,
  deepEqual,
  escapePointerSegment,
  evaluateVisibility,
  getByPointer,
  isBindStateRef,
  isForbiddenObjectKey,
  isPlainObject,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  normalizeActionTrigger,
  parseJsonPointer,
  removeByPointer,
  resolveDynamicValue,
  setByPointer,
  type ActionBinding,
  type ToneSpec,
  type ToneSpecPatch,
} from "./spec.ts";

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
}

export type ToneActionHandler<TParams = Record<string, unknown>> = (
  params: TParams,
  context: ToneActionContext
) => void | Promise<void>;

export interface ToneSpecRendererProps<TCatalog extends ToneCatalog = ToneCatalog> {
  readonly spec: ToneSpec;
  readonly registry: ToneRegistry<TCatalog>;
  readonly state?: Readonly<Record<string, unknown>>;
  readonly onStateChange?: (
    nextState: Readonly<Record<string, unknown>>,
    changes: readonly ToneStateChange[]
  ) => void;
  readonly actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
  /**
   * Async or synchronous human-in-the-loop approval gate invoked whenever a
   * catalog action marked `risk: "destructive"` is triggered from generated UI.
   * Destructive actions fail closed unless approved here (or explicitly opted out).
   */
  readonly onApprovalRequired?: ToneApprovalHandler;
  /**
   * Opt-out escape hatch for automated/sandboxed environments only.
   * Defaults to `false` so destructive actions never execute silently without `onApprovalRequired`.
   */
  readonly allowDestructiveWithoutApproval?: boolean;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly renderBlocked?: (violation: ToneValidationViolation) => React.ReactNode;
}

interface ActionOrigin {
  readonly elementKey?: string;
  readonly eventName?: string;
}

const MAX_WATCH_CASCADE_DEPTH = 10;

function deepMergePlainObjects(
  base: Record<string, unknown>,
  override: Readonly<Record<string, unknown>>,
  depth = 0
): Record<string, unknown> {
  if (depth > MAX_SPEC_DEPTH) return { ...base };
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(base)) {
    if (isForbiddenObjectKey(key)) continue;
    out[key] = base[key];
  }
  for (const key of Object.keys(override)) {
    if (isForbiddenObjectKey(key)) continue;
    const value = override[key];
    const existing = out[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      out[key] = deepMergePlainObjects(existing, value, depth + 1);
    } else {
      out[key] = clonePlainValue(value, depth + 1);
    }
  }
  return out;
}

function mergeInitialState(
  specState: Readonly<Record<string, unknown>> | undefined,
  externalState: Readonly<Record<string, unknown>> | undefined
): Record<string, unknown> {
  let merged: Record<string, unknown> = {};
  if (isPlainObject(specState)) {
    merged = deepMergePlainObjects(merged, specState, 0);
  }
  if (isPlainObject(externalState)) {
    merged = deepMergePlainObjects(merged, externalState, 0);
  }
  return merged;
}

function clonePlainValue(value: unknown, depth = 0): unknown {
  if (depth > MAX_SPEC_DEPTH) return undefined;
  if (Array.isArray(value)) {
    return value.map((item) => clonePlainValue(item, depth + 1));
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value)) {
      if (isForbiddenObjectKey(k)) continue;
      out[k] = clonePlainValue(value[k], depth + 1);
    }
    return out;
  }
  return value;
}

interface StateDiffOp {
  readonly kind: "set" | "remove";
  readonly path: string;
  readonly value?: unknown;
}

function collectStateDiffs(
  prevObj: Readonly<Record<string, unknown>> | undefined,
  nextObj: Readonly<Record<string, unknown>> | undefined,
  prefix = "",
  depth = 0
): StateDiffOp[] {
  if (depth > MAX_SPEC_DEPTH) return [];
  const prev = isPlainObject(prevObj) ? prevObj : {};
  const next = isPlainObject(nextObj) ? nextObj : {};
  const ops: StateDiffOp[] = [];

  for (const key of Object.keys(next)) {
    if (isForbiddenObjectKey(key)) continue;
    const path = `${prefix}/${escapePointerSegment(key)}`;
    const prevVal = prev[key];
    const nextVal = next[key];
    if (deepEqual(prevVal, nextVal)) continue;
    if (isPlainObject(prevVal) && isPlainObject(nextVal)) {
      ops.push(...collectStateDiffs(prevVal, nextVal, path, depth + 1));
    } else {
      ops.push({ kind: "set", path, value: clonePlainValue(nextVal, depth + 1) });
    }
  }

  for (const key of Object.keys(prev)) {
    if (isForbiddenObjectKey(key)) continue;
    if (!Object.prototype.hasOwnProperty.call(next, key)) {
      const path = `${prefix}/${escapePointerSegment(key)}`;
      ops.push({ kind: "remove", path });
    }
  }

  return ops;
}

function collectVisibleWatchers(
  spec: ToneSpec,
  state: Record<string, unknown>
): Array<{
  readonly elementKey: string;
  readonly watchPath: string;
  readonly bindings: readonly ActionBinding[];
}> {
  const result: Array<{
    readonly elementKey: string;
    readonly watchPath: string;
    readonly bindings: readonly ActionBinding[];
  }> = [];
  const visited = new Set<string>();

  const walk = (elementKey: string) => {
    if (visited.has(elementKey)) return;
    visited.add(elementKey);
    const element = spec.elements[elementKey];
    if (!element) return;
    if (!evaluateVisibility(element.visible, state)) return;

    if (element.watch) {
      for (const [watchPath, trigger] of Object.entries(element.watch)) {
        result.push({
          elementKey,
          watchPath,
          bindings: normalizeActionTrigger(trigger),
        });
      }
    }

    if (element.children) {
      for (const childKey of element.children) {
        walk(childKey);
      }
    }
  };

  if (spec.root) {
    walk(spec.root);
  }
  return result;
}

function normalizeApprovalDecision(decision: ToneApprovalDecision): {
  readonly approved: boolean;
  readonly reason?: string;
} {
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

interface BlockedElementNoticeProps {
  readonly violation: ToneValidationViolation;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly renderBlocked?: (violation: ToneValidationViolation) => React.ReactNode;
}

function BlockedElementNotice({
  violation,
  onValidationError,
  renderBlocked,
}: BlockedElementNoticeProps) {
  const onValidationErrorRef = React.useRef(onValidationError);
  onValidationErrorRef.current = onValidationError;

  const signature = `${violation.code}:${violation.elementKey ?? ""}:${violation.componentType ?? ""}:${violation.message}`;
  const violationRef = React.useRef(violation);
  violationRef.current = violation;

  React.useEffect(() => {
    onValidationErrorRef.current?.(violationRef.current);
  }, [signature]);

  return renderBlocked ? <>{renderBlocked(violation)}</> : null;
}

/**
 * Pure pre-flight walk enforcing `MAX_SPEC_DEPTH` and `MAX_RENDER_NODES` over
 * the visible render graph before mounting React subtrees (prevents diamond-DAG
 * exponential expansion without mutating props during render).
 */
function detectRenderGraphLimit(
  spec: ToneSpec,
  state: Readonly<Record<string, unknown>>
): ToneValidationViolation | null {
  let visited = 0;
  const walk = (
    elementKey: string,
    ancestors: readonly string[],
    depth: number
  ): ToneValidationViolation | null => {
    if (ancestors.includes(elementKey)) return null;
    if (depth > MAX_SPEC_DEPTH) {
      return {
        code: "INVALID_SPEC",
        elementKey,
        message: `Maximum spec render depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${elementKey}".`,
      };
    }
    visited += 1;
    if (visited > MAX_RENDER_NODES) {
      return {
        code: "INVALID_SPEC",
        elementKey,
        message: `Maximum spec rendered element budget exceeded (limit: ${MAX_RENDER_NODES}) at "${elementKey}".`,
      };
    }
    const element = Object.prototype.hasOwnProperty.call(spec.elements, elementKey)
      ? spec.elements[elementKey]
      : undefined;
    if (!element || !evaluateVisibility(element.visible, state)) {
      return null;
    }
    if (!Array.isArray(element.children)) return null;
    const nextAncestors = [...ancestors, elementKey];
    for (const childKey of element.children) {
      if (typeof childKey !== "string") continue;
      const violation = walk(childKey, nextAncestors, depth + 1);
      if (violation) return violation;
    }
    return null;
  };
  return walk(spec.root, [], 0);
}

interface SpecElementNodeProps {
  readonly elementKey: string;
  readonly spec: ToneSpec;
  readonly registry: ToneRegistry;
  readonly state: Record<string, unknown>;
  readonly ancestors: readonly string[];
  readonly depth: number;
  readonly updateStatePath: (statePath: string, nextValue: unknown) => void;
  readonly dispatchAction: (
    binding: ActionBinding,
    eventPayload?: Record<string, unknown>,
    origin?: ActionOrigin
  ) => Promise<void>;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly renderBlocked?: (violation: ToneValidationViolation) => React.ReactNode;
}

function SpecElementNode({
  elementKey,
  spec,
  registry,
  state,
  ancestors,
  depth,
  updateStatePath,
  dispatchAction,
  onValidationError,
  renderBlocked,
}: SpecElementNodeProps) {
  if (ancestors.includes(elementKey)) {
    return (
      <BlockedElementNotice
        violation={{
          code: "CYCLE_DETECTED",
          elementKey,
          message: `Circular element reference detected at "${elementKey}".`,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  if (depth > MAX_SPEC_DEPTH) {
    return (
      <BlockedElementNotice
        violation={{
          code: "INVALID_SPEC",
          elementKey,
          message: `Maximum spec render depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${elementKey}".`,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  const element = Object.prototype.hasOwnProperty.call(spec.elements, elementKey)
    ? spec.elements[elementKey]
    : undefined;

  if (!element) {
    return (
      <BlockedElementNotice
        violation={{
          code: "MISSING_ELEMENT",
          elementKey,
          message: `Element "${elementKey}" does not exist in spec.elements.`,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  if (!evaluateVisibility(element.visible, state)) {
    return null;
  }

  const { catalog } = registry;
  const Component = catalog.hasComponent(element.type) ? registry.get(element.type) : undefined;
  if (!Component) {
    return (
      <BlockedElementNotice
        violation={{
          code: "UNKNOWN_COMPONENT",
          elementKey,
          componentType: element.type,
          message: `Component "${element.type}" is not allowed by catalog "${catalog.name}".`,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  if (!isPlainObject(element.props)) {
    return (
      <BlockedElementNotice
        violation={{
          code: "INVALID_PROPS",
          elementKey,
          componentType: element.type,
          message: `Props for "${elementKey}" (${element.type}) must be a plain object.`,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  const rawForbidden = findForbiddenPropViolation(element.props);
  if (rawForbidden) {
    return (
      <BlockedElementNotice
        violation={{
          code: "FORBIDDEN_PROP",
          elementKey,
          componentType: element.type,
          message: rawForbidden,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  const bindings: Record<string, (nextValue: unknown) => void> = {};
  const resolvedProps: Record<string, unknown> = {};

  for (const [propKey, rawValue] of Object.entries(element.props)) {
    if (isBindStateRef(rawValue)) {
      const pointer = rawValue.$bindState;
      try {
        parseJsonPointer(pointer);
      } catch (err) {
        return (
          <BlockedElementNotice
            violation={{
              code: "FORBIDDEN_PROP",
              elementKey,
              componentType: element.type,
              message:
                err instanceof Error ? err.message : `Invalid $bindState pointer "${pointer}".`,
            }}
            onValidationError={onValidationError}
            renderBlocked={renderBlocked}
          />
        );
      }
      bindings[propKey] = (nextValue: unknown) => {
        updateStatePath(pointer, nextValue);
      };
      resolvedProps[propKey] = getByPointer(state, pointer);
    } else {
      try {
        resolvedProps[propKey] = resolveDynamicValue(rawValue, state);
      } catch (err) {
        return (
          <BlockedElementNotice
            violation={{
              code: "FORBIDDEN_PROP",
              elementKey,
              componentType: element.type,
              message:
                err instanceof Error ? err.message : "Failed to resolve dynamic prop binding.",
            }}
            onValidationError={onValidationError}
            renderBlocked={renderBlocked}
          />
        );
      }
    }
  }

  const validated = catalog.validateProps(element.type, resolvedProps, {
    allowDynamicExpressions: false,
  });

  if (!validated.ok) {
    return (
      <BlockedElementNotice
        violation={{
          code: validated.code,
          elementKey,
          componentType: element.type,
          message: validated.message,
          issues: validated.issues,
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  const nextAncestors = [...ancestors, elementKey];
  const renderedChildren = element.children?.map((childKey, childIndex) => (
    <SpecElementNode
      key={`${childKey}#${childIndex}`}
      elementKey={childKey}
      spec={spec}
      registry={registry}
      state={state}
      ancestors={nextAncestors}
      depth={depth + 1}
      updateStatePath={updateStatePath}
      dispatchAction={dispatchAction}
      onValidationError={onValidationError}
      renderBlocked={renderBlocked}
    />
  ));

  const emit = (eventName: string, eventPayload?: Record<string, unknown>) => {
    const trigger = element.on?.[eventName];
    const actionBindings = normalizeActionTrigger(trigger);
    for (const binding of actionBindings) {
      void dispatchAction(binding, eventPayload, { elementKey, eventName });
    }
  };

  return (
    <Component props={validated.data} bindings={bindings} emit={emit} elementKey={elementKey}>
      {renderedChildren}
    </Component>
  );
}

/**
 * Executable Generative UI renderer that mounts a flat declarative `ToneSpec`
 * onto Tone UI's real React components with strict catalog enforcement, reactive
 * `$state` / `$bindState` bindings, `visible` evaluation, `on` actions, `watch`
 * listeners, and human-in-the-loop `onApprovalRequired` gating for destructive actions.
 */
export function ToneSpecRenderer<TCatalog extends ToneCatalog = ToneCatalog>({
  spec,
  registry,
  state: initialState,
  onStateChange,
  actionHandlers,
  onApprovalRequired,
  allowDestructiveWithoutApproval = false,
  onValidationError,
  renderBlocked,
}: ToneSpecRendererProps<TCatalog>) {
  const initialSnapshotRef = React.useRef<Record<string, unknown> | null>(null);
  const [liveState, setLiveState] = React.useState<Record<string, unknown>>(() => {
    const merged = mergeInitialState(spec.state, initialState);
    initialSnapshotRef.current = clonePlainValue(merged) as Record<string, unknown>;
    return merged;
  });

  const stateRef = React.useRef<Record<string, unknown>>(liveState);
  stateRef.current = liveState;

  const specRef = React.useRef<ToneSpec>(spec);
  specRef.current = spec;

  const prevSpecStateRef = React.useRef<Readonly<Record<string, unknown>> | undefined>(spec.state);
  const onStateChangeRef = React.useRef(onStateChange);
  onStateChangeRef.current = onStateChange;

  const actionHandlersRef = React.useRef(actionHandlers);
  actionHandlersRef.current = actionHandlers;

  const onApprovalRequiredRef = React.useRef(onApprovalRequired);
  onApprovalRequiredRef.current = onApprovalRequired;

  const allowDestructiveRef = React.useRef(allowDestructiveWithoutApproval);
  allowDestructiveRef.current = allowDestructiveWithoutApproval;

  const onValidationErrorRef = React.useRef(onValidationError);
  onValidationErrorRef.current = onValidationError;

  const dispatchActionRef = React.useRef<
    (
      binding: ActionBinding,
      eventPayload?: Record<string, unknown>,
      cascadeDepth?: number,
      origin?: ActionOrigin
    ) => Promise<void>
  >(async () => {});

  const commitStateTransition = React.useCallback(
    (
      nextState: Record<string, unknown>,
      changes: readonly ToneStateChange[],
      cascadeDepth: number
    ) => {
      if (changes.length === 0) return;
      const prevState = stateRef.current;
      stateRef.current = nextState;
      setLiveState(nextState);
      onStateChangeRef.current?.(nextState, changes);

      const watchers = collectVisibleWatchers(specRef.current, nextState);
      for (const watcher of watchers) {
        let prevVal: unknown;
        let nextVal: unknown;
        try {
          prevVal = getByPointer(prevState, watcher.watchPath);
          nextVal = getByPointer(nextState, watcher.watchPath);
        } catch (err) {
          onValidationErrorRef.current?.({
            code: "FORBIDDEN_PROP",
            elementKey: watcher.elementKey,
            message:
              err instanceof Error ? err.message : `Invalid watch pointer "${watcher.watchPath}".`,
          });
          continue;
        }
        if (deepEqual(prevVal, nextVal)) continue;

        if (cascadeDepth >= MAX_WATCH_CASCADE_DEPTH) {
          onValidationErrorRef.current?.({
            code: "INVALID_SPEC",
            elementKey: watcher.elementKey,
            message: `Watch cascade depth exceeded limit (${MAX_WATCH_CASCADE_DEPTH}) on "${watcher.watchPath}".`,
          });
          continue;
        }

        const watchPayload: Record<string, unknown> = {
          path: watcher.watchPath,
          value: nextVal,
          previousValue: prevVal,
        };
        for (const binding of watcher.bindings) {
          void dispatchActionRef.current(binding, watchPayload, cascadeDepth + 1, {
            elementKey: watcher.elementKey,
            eventName: `watch:${watcher.watchPath}`,
          });
        }
      }
    },
    []
  );

  const updateStatePath = React.useCallback(
    (statePath: string, nextValue: unknown, cascadeDepth = 0) => {
      let prevValue: unknown;
      let nextState: Record<string, unknown>;
      try {
        prevValue = getByPointer(stateRef.current, statePath);
        if (deepEqual(prevValue, nextValue)) return;
        nextState = setByPointer(stateRef.current, statePath, nextValue);
      } catch (err) {
        onValidationErrorRef.current?.({
          code: "FORBIDDEN_PROP",
          message: err instanceof Error ? err.message : `Invalid state pointer "${statePath}".`,
        });
        return;
      }

      commitStateTransition(
        nextState,
        [{ path: statePath, previousValue: prevValue, value: nextValue }],
        cascadeDepth
      );
    },
    [commitStateTransition]
  );

  const dispatchAction = React.useCallback(
    async (
      binding: ActionBinding,
      eventPayload?: Record<string, unknown>,
      cascadeDepth = 0,
      origin?: ActionOrigin
    ): Promise<void> => {
      const { catalog } = registry;
      if (!catalog.hasAction(binding.action)) {
        onValidationErrorRef.current?.({
          code: "UNKNOWN_ACTION",
          actionName: binding.action,
          elementKey: origin?.elementKey,
          message: `Action "${binding.action}" is not declared in catalog "${catalog.name}".`,
        });
        return;
      }

      const rawParams = binding.params ?? {};
      const forbidden = findForbiddenPropViolation(rawParams);
      if (forbidden) {
        onValidationErrorRef.current?.({
          code: "FORBIDDEN_PROP",
          actionName: binding.action,
          elementKey: origin?.elementKey,
          message: forbidden,
        });
        return;
      }

      let resolvedParams: unknown;
      try {
        resolvedParams = resolveDynamicValue(rawParams, stateRef.current, eventPayload);
      } catch (err) {
        onValidationErrorRef.current?.({
          code: "FORBIDDEN_PROP",
          actionName: binding.action,
          elementKey: origin?.elementKey,
          message: err instanceof Error ? err.message : "Failed to resolve action params.",
        });
        return;
      }

      const validated = catalog.validateActionParams(binding.action, resolvedParams);
      if (!validated.ok) {
        onValidationErrorRef.current?.({
          code: validated.code,
          actionName: binding.action,
          elementKey: origin?.elementKey,
          message: validated.message,
          issues: validated.issues,
        });
        return;
      }

      const risk = catalog.getActionRisk(binding.action) ?? "write";
      if (risk === "destructive") {
        const approvalHandler = onApprovalRequiredRef.current;
        if (!approvalHandler) {
          if (!allowDestructiveRef.current) {
            onValidationErrorRef.current?.({
              code: "APPROVAL_REQUIRED",
              actionName: binding.action,
              elementKey: origin?.elementKey,
              message: `Destructive action "${binding.action}" was blocked because no onApprovalRequired handler is configured.`,
            });
            return;
          }
        } else {
          const approvalRequest: ToneApprovalRequest = {
            action: binding.action,
            risk,
            params: validated.data,
            description: catalog.actions[binding.action]?.description ?? "",
            elementKey: origin?.elementKey,
            eventName: origin?.eventName,
            state: stateRef.current,
          };

          let decision: { readonly approved: boolean; readonly reason?: string };
          try {
            const rawDecision = await approvalHandler(approvalRequest);
            decision = normalizeApprovalDecision(rawDecision);
          } catch (err) {
            onValidationErrorRef.current?.({
              code: "APPROVAL_REJECTED",
              actionName: binding.action,
              elementKey: origin?.elementKey,
              message:
                err instanceof Error
                  ? `Approval gate threw for destructive action "${binding.action}": ${err.message}`
                  : `Approval gate failed for destructive action "${binding.action}".`,
            });
            return;
          }

          if (!decision.approved) {
            onValidationErrorRef.current?.({
              code: "APPROVAL_REJECTED",
              actionName: binding.action,
              elementKey: origin?.elementKey,
              message: decision.reason
                ? `Destructive action "${binding.action}" rejected: ${decision.reason}`
                : `Destructive action "${binding.action}" was rejected by approval gate.`,
            });
            return;
          }
        }
      }

      const context: ToneActionContext = {
        get state() {
          return stateRef.current;
        },
        getState(pointer?: string) {
          if (!pointer) return stateRef.current;
          return getByPointer(stateRef.current, pointer);
        },
        setState(statePath: string, value: unknown) {
          updateStatePath(statePath, value, cascadeDepth);
        },
        dispatch(nextBinding: ActionBinding, nextEventPayload?: Record<string, unknown>) {
          return dispatchActionRef.current(nextBinding, nextEventPayload, cascadeDepth + 1, origin);
        },
      };

      const customHandler = actionHandlersRef.current?.[binding.action];
      if (customHandler) {
        await customHandler(validated.data, context);
        return;
      }

      if (binding.action === "setState") {
        const statePath = validated.data.statePath as string;
        updateStatePath(statePath, validated.data.value, cascadeDepth);
        return;
      }

      if (binding.action === "toggleState") {
        const statePath = validated.data.statePath as string;
        const current = Boolean(getByPointer(stateRef.current, statePath));
        updateStatePath(statePath, !current, cascadeDepth);
        return;
      }

      if (binding.action === "resetState") {
        const statePath = validated.data.statePath as string | undefined;
        const snapshot = initialSnapshotRef.current ?? {};
        if (statePath) {
          const resetVal =
            validated.data.value !== undefined
              ? validated.data.value
              : clonePlainValue(getByPointer(snapshot, statePath));
          updateStatePath(statePath, resetVal, cascadeDepth);
        } else {
          const nextState = clonePlainValue(snapshot) as Record<string, unknown>;
          const diffs = collectStateDiffs(stateRef.current, nextState);
          const changes: ToneStateChange[] = diffs.map((d) => ({
            path: d.path,
            previousValue: getByPointer(stateRef.current, d.path),
            value: d.kind === "set" ? d.value : undefined,
          }));
          commitStateTransition(nextState, changes, cascadeDepth);
        }
      }
    },
    [commitStateTransition, registry, updateStatePath]
  );

  dispatchActionRef.current = dispatchAction;

  // Apply incremental `/state/...` diffs when `spec.state` is updated via `applySpecPatch`.
  React.useEffect(() => {
    const prevSpecState = prevSpecStateRef.current;
    const nextSpecState = spec.state;
    if (prevSpecState === nextSpecState) return;
    prevSpecStateRef.current = nextSpecState;

    const diffs = collectStateDiffs(prevSpecState, nextSpecState);
    if (diffs.length === 0) return;

    let nextLive = stateRef.current;
    const changes: ToneStateChange[] = [];
    for (const diff of diffs) {
      try {
        const previousValue = getByPointer(nextLive, diff.path);
        if (diff.kind === "set") {
          if (deepEqual(previousValue, diff.value)) continue;
          nextLive = setByPointer(nextLive, diff.path, diff.value);
          changes.push({ path: diff.path, previousValue, value: diff.value });
        } else {
          if (previousValue === undefined) continue;
          try {
            nextLive = removeByPointer(nextLive, diff.path);
            changes.push({ path: diff.path, previousValue, value: undefined });
          } catch {
            // Ignore already-absent path
          }
        }
      } catch (err) {
        onValidationErrorRef.current?.({
          code: "FORBIDDEN_PROP",
          message:
            err instanceof Error ? err.message : `Invalid spec.state pointer "${diff.path}".`,
        });
      }
    }

    if (changes.length > 0) {
      commitStateTransition(nextLive, changes, 0);
    }
  }, [spec.state, commitStateTransition]);

  const stableUpdateStatePath = React.useCallback(
    (statePath: string, nextValue: unknown) => {
      updateStatePath(statePath, nextValue, 0);
    },
    [updateStatePath]
  );

  const stableDispatchAction = React.useCallback(
    (binding: ActionBinding, eventPayload?: Record<string, unknown>, origin?: ActionOrigin) => {
      return dispatchAction(binding, eventPayload, 0, origin);
    },
    [dispatchAction]
  );

  if (!spec || typeof spec.root !== "string" || !isPlainObject(spec.elements)) {
    return (
      <BlockedElementNotice
        violation={{
          code: "INVALID_SPEC",
          message: "Spec must provide a valid `root` string and `elements` record.",
        }}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  const graphLimitViolation = detectRenderGraphLimit(spec, liveState);
  if (graphLimitViolation) {
    return (
      <BlockedElementNotice
        violation={graphLimitViolation}
        onValidationError={onValidationError}
        renderBlocked={renderBlocked}
      />
    );
  }

  return (
    <SpecElementNode
      elementKey={spec.root}
      spec={spec}
      registry={registry}
      state={liveState}
      ancestors={[]}
      depth={0}
      updateStatePath={stableUpdateStatePath}
      dispatchAction={stableDispatchAction}
      onValidationError={onValidationError}
      renderBlocked={renderBlocked}
    />
  );
}

/**
 * Stateful React hook for streaming RFC 6902 patches into a live `ToneSpec`.
 */
export function useToneSpecStream(initialSpec: ToneSpec): {
  readonly spec: ToneSpec;
  applyPatch: (patch: ToneSpecPatch) => void;
  applyPatches: (patches: readonly ToneSpecPatch[]) => void;
  reset: (nextSpec: ToneSpec) => void;
} {
  const [spec, setSpec] = React.useState<ToneSpec>(initialSpec);

  const applyPatch = React.useCallback((patch: ToneSpecPatch) => {
    setSpec((prev) => applySpecPatch(prev, patch));
  }, []);

  const applyPatches = React.useCallback((patches: readonly ToneSpecPatch[]) => {
    setSpec((prev) => applySpecPatches(prev, patches));
  }, []);

  const reset = React.useCallback((nextSpec: ToneSpec) => {
    setSpec(nextSpec);
  }, []);

  return { spec, applyPatch, applyPatches, reset };
}
