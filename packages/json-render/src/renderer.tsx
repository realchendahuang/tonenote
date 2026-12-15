import * as React from "react";
import {
  findForbiddenPropViolation,
  type ToneActionRisk,
  type ToneCatalog,
  type ToneValidationCode,
} from "./catalog.ts";
import {
  applySpecPatch,
  applySpecPatches,
  createToneFunctionRegistry,
  createToneRendererRuntime,
  createToneStreamParser,
  deepEqual,
  defaultToneFunctionRegistry,
  escapePointerSegment,
  getByPointer,
  isForbiddenObjectKey,
  isPlainObject,
  mapToneActionRiskToPrimitiveRisk,
  MAX_SPEC_DEPTH,
  normalizeActionTrigger,
  resolveDynamicValueWithContext,
  type ActionBinding,
  type RepeatItemScope,
  type ToneActionContext,
  type ToneActionHandler,
  type ToneApprovalDecision,
  type ToneApprovalHandler,
  type ToneApprovalRequest,
  type ToneFunctionMap,
  type ToneFunctionRegistry,
  type ToneGenUIEventBus,
  type ToneRendererRuntime,
  type ToneResolvedNode,
  type ToneSpec,
  type ToneSpecPatch,
  type ToneStateChange,
  type ToneStreamDiagnostic,
  type ToneStreamFormat,
  type ToneStreamSegment,
  type ToneStreamSnapshot,
  type ToneValidationViolation,
} from "./core/index.ts";
import { type ToneRegistry } from "./registry.tsx";
import { attachToneSpecToAgent, type ToneAgentLike } from "./webmcp.ts";

export type {
  ToneActionContext,
  ToneActionHandler,
  ToneApprovalDecision,
  ToneApprovalHandler,
  ToneApprovalRequest,
  ToneStateChange,
  ToneValidationViolation,
};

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
  /**
   * While `true`, unarrived root or child IDs are silently skipped (monotonic
   * zero-flash streaming). Once `false`, missing references report `MISSING_ELEMENT`.
   */
  readonly isStreaming?: boolean;
  /** Optional zero-dependency local observability event bus. */
  readonly eventBus?: ToneGenUIEventBus;
  /** Optional custom whitelisted pure `$fn` functions. */
  readonly functions?: ToneFunctionMap;
  /** Optional callback receiving the live `ToneRendererRuntime` instance (e.g. for WebMCP/DevTools). */
  readonly onRuntimeReady?: (runtime: ToneRendererRuntime) => void;
  /** Explicit opt-in `@tone-ui/sdk` `ToneAgent` / W3C WebMCP bridge to attach this rendered Surface. */
  readonly agent?: ToneAgentLike;
  /** Stable Surface ref prefix exposed in `ToneAgent` & WebMCP tools (default: `"genui"`). */
  readonly agentRef?: string;
  /** Human-readable Surface label exposed in `ToneAgent` & WebMCP tool descriptions. */
  readonly agentLabel?: string;
  /** Optional fallback when a node crashes on its very first render before any valid frame exists. */
  readonly renderNodeError?: (error: Error, elementKey: string) => React.ReactNode;
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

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

function collectResetPaths(
  current: Readonly<Record<string, unknown>>,
  target: Readonly<Record<string, unknown>>,
  prefix = "",
  depth = 0
): Array<{ readonly path: string; readonly value: unknown }> {
  if (depth > MAX_SPEC_DEPTH) return [];
  const ops: Array<{ readonly path: string; readonly value: unknown }> = [];
  for (const key of Object.keys(target)) {
    if (isForbiddenObjectKey(key)) continue;
    const path = `${prefix}/${escapePointerSegment(key)}`;
    const prevVal = current[key];
    const nextVal = target[key];
    if (deepEqual(prevVal, nextVal)) continue;
    if (isPlainObject(prevVal) && isPlainObject(nextVal)) {
      ops.push(...collectResetPaths(prevVal, nextVal, path, depth + 1));
    } else {
      ops.push({ path, value: clonePlainValue(nextVal, depth + 1) });
    }
  }
  for (const key of Object.keys(current)) {
    if (isForbiddenObjectKey(key)) continue;
    if (!Object.hasOwn(target, key)) {
      ops.push({ path: `${prefix}/${escapePointerSegment(key)}`, value: undefined });
    }
  }
  return ops;
}

function buildRendererFunctionRegistry(
  catalog: ToneCatalog,
  custom?: ToneFunctionMap
): ToneFunctionRegistry {
  const base = catalog.functions
    ? createToneFunctionRegistry(catalog.functions)
    : defaultToneFunctionRegistry;
  if (!custom) return base;
  return base.extend({ add: custom });
}

// ── Per-node ElementErrorBoundary (retains lastValidChildren — zero white-screen) ──

interface ElementErrorBoundaryProps {
  readonly elementKey: string;
  readonly componentType: string;
  readonly resetSignature: string;
  readonly onError?: (error: Error, elementKey: string, componentType: string) => void;
  readonly fallback?: (error: Error, elementKey: string) => React.ReactNode;
  readonly children: React.ReactNode;
}

interface ElementErrorBoundaryState {
  readonly error: Error | null;
  readonly lastSignature: string;
}

/**
 * Isolated per-node error boundary that caches `lastValidChildren` after each
 * successful commit and retains the last valid frame if a subsequent streaming
 * patch or render throws—preventing white screens and automatically recovering
 * when the next valid patch arrives.
 */
export class ToneElementErrorBoundary extends React.Component<
  ElementErrorBoundaryProps,
  ElementErrorBoundaryState
> {
  private lastValidChildren: React.ReactNode = null;
  private hasValidFrame = false;

  constructor(props: ElementErrorBoundaryProps) {
    super(props);
    this.state = {
      error: null,
      lastSignature: props.resetSignature,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ElementErrorBoundaryState> {
    return { error };
  }

  static getDerivedStateFromProps(
    nextProps: ElementErrorBoundaryProps,
    prevState: ElementErrorBoundaryState
  ): Partial<ElementErrorBoundaryState> | null {
    if (prevState.error && nextProps.resetSignature !== prevState.lastSignature) {
      return { error: null, lastSignature: nextProps.resetSignature };
    }
    if (nextProps.resetSignature !== prevState.lastSignature) {
      return { lastSignature: nextProps.resetSignature };
    }
    return null;
  }

  override componentDidMount(): void {
    if (!this.state.error) {
      this.lastValidChildren = this.props.children;
      this.hasValidFrame = true;
    }
  }

  override componentDidUpdate(): void {
    if (!this.state.error) {
      this.lastValidChildren = this.props.children;
      this.hasValidFrame = true;
    }
  }

  override componentDidCatch(error: Error): void {
    this.props.onError?.(error, this.props.elementKey, this.props.componentType);
  }

  override render(): React.ReactNode {
    if (this.state.error) {
      if (this.hasValidFrame) {
        return <React.Fragment>{this.lastValidChildren}</React.Fragment>;
      }
      if (this.props.fallback) {
        return (
          <React.Fragment>
            {this.props.fallback(this.state.error, this.props.elementKey)}
          </React.Fragment>
        );
      }
      return null;
    }
    return this.props.children;
  }
}

// ── Structural Memo Comparison (ignores streaming transients) ────────────────

function areResolvedNodesStructurallyEqual(a: ToneResolvedNode, b: ToneResolvedNode): boolean {
  if (a === b) return true;
  if (
    a.instanceKey !== b.instanceKey ||
    a.elementKey !== b.elementKey ||
    a.type !== b.type ||
    a.slot !== b.slot ||
    a.repeatKey !== b.repeatKey ||
    a.repeatIndex !== b.repeatIndex ||
    a.formScopeKey !== b.formScopeKey ||
    a.validationError !== b.validationError
  ) {
    return false;
  }
  if (Boolean(a.blocked) !== Boolean(b.blocked)) return false;
  if (a.blocked && b.blocked) {
    if (
      a.blocked.code !== b.blocked.code ||
      a.blocked.message !== b.blocked.message ||
      a.blocked.elementKey !== b.blocked.elementKey
    ) {
      return false;
    }
  }
  if (!deepEqual(a.props, b.props)) return false;
  if (!deepEqual(a.bindPaths, b.bindPaths)) return false;
  if (a.children.length !== b.children.length) return false;
  for (let i = 0; i < a.children.length; i += 1) {
    if (!areResolvedNodesStructurallyEqual(a.children[i]!, b.children[i]!)) {
      return false;
    }
  }
  return true;
}

interface NodeRenderBridge {
  readonly getRuntime: () => ToneRendererRuntime;
  readonly getSpec: () => ToneSpec;
  readonly getInitialStateSnapshot: () => Record<string, unknown>;
  readonly getActionHandlers: () => Readonly<Record<string, ToneActionHandler>> | undefined;
  readonly getOnValidationError: () => ((violation: ToneValidationViolation) => void) | undefined;
  readonly getRenderBlocked: () =>
    | ((violation: ToneValidationViolation) => React.ReactNode)
    | undefined;
  readonly getRenderNodeError: () =>
    | ((error: Error, elementKey: string) => React.ReactNode)
    | undefined;
  readonly getFunctionRegistry: () => ToneFunctionRegistry;
  readonly dispatchNodeEvent: (
    node: ToneResolvedNode,
    eventName: string,
    eventPayload: Record<string, unknown> | undefined,
    frozenRepeat: RepeatItemScope | undefined
  ) => void;
}

interface MemoSpecNodeProps {
  readonly node: ToneResolvedNode;
  readonly registry: ToneRegistry;
  readonly bridge: NodeRenderBridge;
  readonly parentRepeat?: RepeatItemScope;
}

function buildResetSignature(node: ToneResolvedNode): string {
  try {
    return `${node.instanceKey}:${node.type}:${node.validationError ?? ""}:${JSON.stringify(node.props)}:${node.children.map((c) => c.instanceKey).join(",")}`;
  } catch {
    return `${node.instanceKey}:${node.type}:${node.validationError ?? ""}`;
  }
}

function resolveNodeRepeatScope(
  node: ToneResolvedNode,
  spec: ToneSpec,
  state: Readonly<Record<string, unknown>>,
  parentRepeat?: RepeatItemScope
): RepeatItemScope | undefined {
  if (node.repeatIndex === undefined) return parentRepeat;
  const element = Object.hasOwn(spec.elements, node.elementKey)
    ? spec.elements[node.elementKey]
    : undefined;
  if (!element?.repeat) return parentRepeat;

  let item: unknown;
  try {
    const source = getByPointer(state, element.repeat.statePath);
    if (Array.isArray(source)) {
      item = source[node.repeatIndex];
    }
  } catch {
    item = undefined;
  }

  return Object.freeze({
    item,
    index: node.repeatIndex,
    statePath: element.repeat.statePath,
    itemPointer: `${element.repeat.statePath}/${node.repeatIndex}`,
    key: node.repeatKey ?? String(node.repeatIndex),
    parent: parentRepeat,
  });
}

function SpecNodeInner({ node, registry, bridge, parentRepeat }: MemoSpecNodeProps) {
  if (node.blocked) {
    const renderBlocked = bridge.getRenderBlocked();
    return renderBlocked ? <>{renderBlocked(node.blocked)}</> : null;
  }

  const Component = registry.get(node.type);
  if (!Component) {
    const renderBlocked = bridge.getRenderBlocked();
    const violation: ToneValidationViolation = {
      code: "UNKNOWN_COMPONENT",
      elementKey: node.elementKey,
      componentType: node.type,
      message: `Component "${node.type}" has no implementation in registry for "${registry.catalog.name}".`,
    };
    return renderBlocked ? <>{renderBlocked(violation)}</> : null;
  }

  const runtime = bridge.getRuntime();
  const frozenRepeat = resolveNodeRepeatScope(
    node,
    bridge.getSpec(),
    runtime.getState() as Readonly<Record<string, unknown>>,
    parentRepeat
  );

  // Build children plus declarative slot groupings (e.g. Tabs slot routing)
  const renderedChildren: React.ReactNode[] = [];
  const slottedChildren: Record<string, React.ReactNode[]> = Object.create(null) as Record<
    string,
    React.ReactNode[]
  >;
  const unslottedChildren: React.ReactNode[] = [];
  let hasSlottedChildren = false;

  for (const childNode of node.children) {
    const childElement = (
      <MemoSpecNode
        key={childNode.instanceKey}
        node={childNode}
        registry={registry}
        bridge={bridge}
        parentRepeat={frozenRepeat}
      />
    );
    renderedChildren.push(childElement);
    if (childNode.slot !== undefined && !isForbiddenObjectKey(childNode.slot)) {
      hasSlottedChildren = true;
      if (!Object.hasOwn(slottedChildren, childNode.slot)) {
        slottedChildren[childNode.slot] = [];
      }
      slottedChildren[childNode.slot]!.push(childElement);
    } else {
      unslottedChildren.push(childElement);
    }
  }

  const emit = (eventName: string, eventPayload?: Record<string, unknown>) => {
    bridge.dispatchNodeEvent(node, eventName, eventPayload, frozenRepeat);
  };

  const resetSignature = buildResetSignature(node);

  return (
    <ToneElementErrorBoundary
      elementKey={node.elementKey}
      componentType={node.type}
      resetSignature={resetSignature}
      fallback={bridge.getRenderNodeError()}
      onError={(error, elementKey, componentType) => {
        const violation: ToneValidationViolation = {
          code: "INVALID_PROPS",
          elementKey,
          componentType,
          message: `Component "${componentType}" (${elementKey}) threw during render: ${error.message}`,
        };
        runtime.events.emit("render:error", {
          timestamp: Date.now(),
          violation,
        });
        bridge.getOnValidationError()?.(violation);
      }}
    >
      <Component
        props={node.props}
        bindings={node.bindings}
        emit={emit}
        elementKey={node.elementKey}
        instanceKey={node.instanceKey}
        slot={node.slot}
        fieldError={node.validationError}
        validateForm={(scope) => runtime.validateForm(scope)}
        clearFieldErrors={(fieldKey) => runtime.clearFieldErrors(fieldKey)}
        state={runtime.getState() as Readonly<Record<string, unknown>>}
        slottedChildren={hasSlottedChildren ? slottedChildren : undefined}
        unslottedChildren={hasSlottedChildren ? unslottedChildren : undefined}
      >
        {renderedChildren.length > 0 ? renderedChildren : undefined}
      </Component>
    </ToneElementErrorBoundary>
  );
}

const MemoSpecNode = React.memo(SpecNodeInner, (prev, next) => {
  if (prev.registry !== next.registry) return false;
  if (prev.bridge !== next.bridge) return false;
  if (prev.parentRepeat?.key !== next.parentRepeat?.key) return false;
  if (prev.parentRepeat?.index !== next.parentRepeat?.index) return false;
  if (!deepEqual(prev.parentRepeat?.item, next.parentRepeat?.item)) return false;
  return areResolvedNodesStructurallyEqual(prev.node, next.node);
});

/**
 * Executable Generative UI renderer backed by the framework-agnostic
 * `createToneRendererRuntime` core engine. Supports strict catalog enforcement,
 * monotonic zero-flash streaming (`isStreaming`), per-node `ToneElementErrorBoundary`
 * retaining the previous valid frame, structural memoization, `$repeat` list
 * expansion with frozen `$item`/`$index` closures, whitelisted `$fn` expressions,
 * declarative `Form` validation gates, Tabs `slot` routing, `watch` cascades,
 * observability `eventBus`, and fail-closed human approval gating.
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
  isStreaming = false,
  eventBus,
  functions,
  onRuntimeReady,
  agent,
  agentRef,
  agentLabel,
  renderNodeError,
}: ToneSpecRendererProps<TCatalog>) {
  const specRef = React.useRef(spec);
  specRef.current = spec;

  const actionHandlersRef = React.useRef(actionHandlers);
  actionHandlersRef.current = actionHandlers;

  const onStateChangeRef = React.useRef(onStateChange);
  onStateChangeRef.current = onStateChange;

  const onApprovalRequiredRef = React.useRef(onApprovalRequired);
  onApprovalRequiredRef.current = onApprovalRequired;

  const allowDestructiveRef = React.useRef(allowDestructiveWithoutApproval);
  allowDestructiveRef.current = allowDestructiveWithoutApproval;

  const onValidationErrorRef = React.useRef(onValidationError);
  onValidationErrorRef.current = onValidationError;

  const renderBlockedRef = React.useRef(renderBlocked);
  renderBlockedRef.current = renderBlocked;

  const renderNodeErrorRef = React.useRef(renderNodeError);
  renderNodeErrorRef.current = renderNodeError;

  const functionRegistry = React.useMemo(
    () => buildRendererFunctionRegistry(registry.catalog, functions),
    [registry.catalog, functions]
  );
  const functionRegistryRef = React.useRef(functionRegistry);
  functionRegistryRef.current = functionRegistry;

  const runtimeStateRef = React.useRef<{
    runtime: ToneRendererRuntime;
    catalog: ToneCatalog;
    eventBus: ToneGenUIEventBus | undefined;
    functions: ToneFunctionMap | undefined;
    initialStateSnapshot: Record<string, unknown>;
  } | null>(null);

  if (
    runtimeStateRef.current === null ||
    runtimeStateRef.current.catalog !== registry.catalog ||
    runtimeStateRef.current.eventBus !== eventBus ||
    runtimeStateRef.current.functions !== functions
  ) {
    if (runtimeStateRef.current) {
      runtimeStateRef.current.runtime.dispose();
    }
    const created = createToneRendererRuntime({
      spec,
      catalog: registry.catalog,
      initialState,
      isStreaming,
      actionHandlers,
      functions,
      onStateChange,
      onApprovalRequired,
      allowDestructiveWithoutApproval,
      onValidationError,
      eventBus,
    });
    const initialSnap = clonePlainValue(created.getState()) as Record<string, unknown>;
    runtimeStateRef.current = {
      runtime: created,
      catalog: registry.catalog,
      eventBus,
      functions,
      initialStateSnapshot: initialSnap,
    };
  }

  const runtime = runtimeStateRef.current.runtime;

  // Keep dynamic callback refs synchronized without triggering notifications
  runtime.updateOptions({
    actionHandlers,
    onStateChange,
    onApprovalRequired,
    allowDestructiveWithoutApproval,
    onValidationError,
  });

  // Synchronize spec & streaming state cleanly after render
  const lastSyncedSpecRef = React.useRef(spec);
  const lastSyncedStreamingRef = React.useRef(isStreaming);

  useIsomorphicLayoutEffect(() => {
    const specChanged = lastSyncedSpecRef.current !== spec;
    const streamChanged = lastSyncedStreamingRef.current !== isStreaming;
    if (specChanged || streamChanged) {
      lastSyncedSpecRef.current = spec;
      lastSyncedStreamingRef.current = isStreaming;
      if (specChanged) {
        runtime.setSpec(spec, { isStreaming });
      } else {
        runtime.setStreaming(isStreaming);
      }
    }
  }, [runtime, spec, isStreaming]);

  React.useEffect(() => {
    onRuntimeReady?.(runtime);
  }, [onRuntimeReady, runtime]);

  const hasApprovalHandler = typeof onApprovalRequired === "function";
  React.useEffect(() => {
    if (!agent) return;
    const attachment = attachToneSpecToAgent(runtime, agent, {
      ref: agentRef,
      label: agentLabel,
      framework: "react",
      catalog: registry.catalog,
      onApprovalRequired: hasApprovalHandler
        ? (request) => onApprovalRequiredRef.current?.(request) ?? false
        : undefined,
    });
    return () => {
      attachment.detach();
    };
  }, [agent, agentRef, agentLabel, runtime, registry.catalog, hasApprovalHandler]);

  React.useEffect(() => {
    return () => {
      runtime.dispose();
    };
  }, [runtime]);

  const inFlightAsyncRef = React.useRef<Promise<void> | null>(null);

  // Stable bridge for memoized child nodes so action handlers & runtime updates
  // never break structural memoization during streaming.
  const bridge = React.useMemo<NodeRenderBridge>(() => {
    const reportSyncViolation = (violation: ToneValidationViolation) => {
      const rt = runtimeStateRef.current!.runtime;
      rt.events.emit("render:error", { timestamp: Date.now(), violation });
      onValidationErrorRef.current?.(violation);
    };

    const executeSyncBinding = (
      binding: ActionBinding,
      eventPayload: Record<string, unknown> | undefined,
      node: ToneResolvedNode,
      eventName: string,
      frozenRepeat: RepeatItemScope | undefined
    ): void => {
      const rt = runtimeStateRef.current!.runtime;
      const catalog = runtimeStateRef.current!.catalog;
      const startTs = Date.now();

      if (!catalog.hasAction(binding.action)) {
        reportSyncViolation({
          code: "UNKNOWN_ACTION",
          actionName: binding.action,
          elementKey: node.elementKey,
          message: `Action "${binding.action}" is not declared in catalog "${catalog.name}".`,
        });
        return;
      }

      const risk: ToneActionRisk = catalog.getActionRisk(binding.action) ?? "write";
      const primitiveRisk = mapToneActionRiskToPrimitiveRisk(risk);

      // Destructive actions or queued async actions always execute via Core Runtime's
      // serialized queue & fail-closed human approval gate.
      if (risk === "destructive" || inFlightAsyncRef.current !== null) {
        const task = rt.dispatchAction(binding, eventPayload, {
          elementKey: node.elementKey,
          instanceKey: node.instanceKey,
          eventName,
          formScopeKey: node.formScopeKey,
          repeat: frozenRepeat,
        });
        inFlightAsyncRef.current = task.finally(() => {
          if (inFlightAsyncRef.current === task) {
            inFlightAsyncRef.current = null;
          }
        });
        return;
      }

      // Form submit validation gate before executing submitForm or Form on.submit
      const shouldValidateForm = binding.action === "submitForm" || eventName === "submit";
      if (shouldValidateForm) {
        const scope = node.type === "Form" ? node.elementKey : node.formScopeKey;
        const snap = rt.getSnapshot();
        const relevantFields = snap.registeredFields.filter(
          (f) => !scope || !f.formScopeKey || f.formScopeKey === scope
        );
        if (relevantFields.length > 0) {
          const validation = rt.validateForm(scope);
          if (!validation.valid) {
            const issues = validation.fields.map((f) => `${f.fieldKey}: ${f.message}`);
            reportSyncViolation({
              code: "FORM_VALIDATION_FAILED",
              actionName: binding.action,
              elementKey: node.elementKey,
              message: `Form validation failed (${issues.length} field error(s)): ${issues.join("; ")}`,
              issues,
            });
            rt.events.emit("action:dispatch", {
              timestamp: Date.now(),
              action: binding.action,
              risk,
              primitiveRisk,
              elementKey: node.elementKey,
              eventName,
              params: binding.params ?? {},
              status: "blocked",
              durationMs: Math.max(0, Date.now() - startTs),
              error: "Form validation failed",
            });
            return;
          }
        }
      }

      const rawParams = binding.params ?? {};
      const forbidden = findForbiddenPropViolation(rawParams);
      if (forbidden) {
        reportSyncViolation({
          code: "FORBIDDEN_PROP",
          actionName: binding.action,
          elementKey: node.elementKey,
          message: forbidden,
        });
        return;
      }

      let resolvedParams: unknown;
      try {
        resolvedParams = resolveDynamicValueWithContext(
          rawParams,
          rt.getState() as Readonly<Record<string, unknown>>,
          {
            eventPayload,
            repeat: frozenRepeat,
            functions: functionRegistryRef.current,
          }
        );
      } catch (err) {
        reportSyncViolation({
          code: "FORBIDDEN_PROP",
          actionName: binding.action,
          elementKey: node.elementKey,
          message: err instanceof Error ? err.message : "Failed to resolve action params.",
        });
        return;
      }

      const validated = catalog.validateActionParams(binding.action, resolvedParams);
      if (!validated.ok) {
        reportSyncViolation({
          code: validated.code as ToneValidationCode,
          actionName: binding.action,
          elementKey: node.elementKey,
          message: validated.message,
          issues: validated.issues,
        });
        return;
      }

      rt.events.emit("action:dispatch", {
        timestamp: startTs,
        action: binding.action,
        risk,
        primitiveRisk,
        elementKey: node.elementKey,
        eventName,
        params: validated.data,
        status: "started",
      });

      const actionContext: ToneActionContext = {
        get state() {
          return rt.getState() as Readonly<Record<string, unknown>>;
        },
        getState(pointer?: string) {
          return rt.getState(pointer);
        },
        setState(statePath: string, value: unknown) {
          rt.setState(statePath, value);
        },
        dispatch(nextBinding: ActionBinding, nextEventPayload?: Record<string, unknown>) {
          return rt.dispatchAction(nextBinding, nextEventPayload, {
            elementKey: node.elementKey,
            instanceKey: node.instanceKey,
            eventName,
            formScopeKey: node.formScopeKey,
            repeat: frozenRepeat,
          });
        },
        validateForm(scopeElementKey?: string) {
          return rt.validateForm(scopeElementKey ?? node.formScopeKey);
        },
      };

      const finishDispatch = (status: "completed" | "error", error?: string) => {
        rt.events.emit("action:dispatch", {
          timestamp: Date.now(),
          action: binding.action,
          risk,
          primitiveRisk,
          elementKey: node.elementKey,
          eventName,
          params: validated.data,
          status,
          durationMs: Math.max(0, Date.now() - startTs),
          ...(error ? { error } : {}),
        });
      };

      try {
        const customHandler = actionHandlersRef.current?.[binding.action];
        if (customHandler) {
          const maybePromise = customHandler(validated.data, actionContext);
          if (maybePromise && typeof (maybePromise as Promise<void>).then === "function") {
            const p = (maybePromise as Promise<void>).then(
              () => finishDispatch("completed"),
              (err) => {
                finishDispatch(
                  "error",
                  err instanceof Error ? err.message : "Action handler threw an error."
                );
              }
            );
            inFlightAsyncRef.current = p.finally(() => {
              if (inFlightAsyncRef.current === p) {
                inFlightAsyncRef.current = null;
              }
            });
            return;
          }
          finishDispatch("completed");
          return;
        }

        if (binding.action === "setState") {
          rt.setState(validated.data.statePath as string, validated.data.value);
          finishDispatch("completed");
          return;
        }

        if (binding.action === "toggleState") {
          const statePath = validated.data.statePath as string;
          const current = Boolean(rt.getState(statePath));
          rt.setState(statePath, !current);
          finishDispatch("completed");
          return;
        }

        if (binding.action === "resetState") {
          const statePath = validated.data.statePath as string | undefined;
          const snapshot = runtimeStateRef.current!.initialStateSnapshot;
          if (statePath) {
            const resetVal =
              validated.data.value !== undefined
                ? validated.data.value
                : clonePlainValue(getByPointer(snapshot, statePath));
            rt.setState(statePath, resetVal);
          } else {
            const currentState = rt.getState() as Readonly<Record<string, unknown>>;
            const ops = collectResetPaths(currentState, snapshot);
            for (const op of ops) {
              rt.setState(op.path, op.value);
            }
          }
          finishDispatch("completed");
          return;
        }

        finishDispatch("completed");
      } catch (err) {
        finishDispatch(
          "error",
          err instanceof Error ? err.message : "Action handler threw an error."
        );
      }
    };

    return {
      getRuntime: () => runtimeStateRef.current!.runtime,
      getSpec: () => specRef.current,
      getInitialStateSnapshot: () => runtimeStateRef.current!.initialStateSnapshot,
      getActionHandlers: () => actionHandlersRef.current,
      getOnValidationError: () => onValidationErrorRef.current,
      getRenderBlocked: () => renderBlockedRef.current,
      getRenderNodeError: () => renderNodeErrorRef.current,
      getFunctionRegistry: () => functionRegistryRef.current,
      dispatchNodeEvent(node, eventName, eventPayload, frozenRepeat) {
        const currentSpec = specRef.current;
        const element = Object.hasOwn(currentSpec.elements, node.elementKey)
          ? currentSpec.elements[node.elementKey]
          : undefined;
        const trigger = element?.on?.[eventName];
        const bindings = normalizeActionTrigger(trigger);
        for (const binding of bindings) {
          executeSyncBinding(binding, eventPayload, node, eventName, frozenRepeat);
        }
      },
    };
  }, []);

  const subscribeRuntime = React.useCallback(
    (listener: () => void) => runtime.subscribe(listener),
    [runtime]
  );
  const getRuntimeSnapshot = React.useCallback(() => runtime.getSnapshot(), [runtime]);

  const snapshot = React.useSyncExternalStore(
    subscribeRuntime,
    getRuntimeSnapshot,
    getRuntimeSnapshot
  );

  if (snapshot.rootViolation) {
    return renderBlocked ? <>{renderBlocked(snapshot.rootViolation)}</> : null;
  }

  if (!snapshot.tree) {
    return null;
  }

  return <MemoSpecNode node={snapshot.tree} registry={registry} bridge={bridge} />;
}

// ── Streaming Hook (100% backward compatible + full chunk/ReadableStream API) ──

export interface UseToneSpecStreamOptions {
  readonly format?: ToneStreamFormat;
  readonly fenceTags?: readonly string[];
  readonly eventBus?: ToneGenUIEventBus;
}

export interface UseToneSpecStreamReturn {
  readonly spec: ToneSpec;
  readonly isStreaming: boolean;
  readonly isSettled: boolean;
  readonly hasSpec: boolean;
  readonly segments: readonly ToneStreamSegment[];
  readonly markdown: string;
  readonly diagnostics: readonly ToneStreamDiagnostic[];
  readonly patches: readonly ToneSpecPatch[];
  applyPatch: (patch: ToneSpecPatch) => void;
  applyPatches: (patches: readonly ToneSpecPatch[]) => void;
  pushChunk: (chunk: string) => ToneStreamSnapshot;
  consumeStream: (
    readable: ReadableStream<string | Uint8Array> | AsyncIterable<string | Uint8Array>,
    signal?: AbortSignal
  ) => Promise<ToneStreamSnapshot>;
  finish: () => ToneStreamSnapshot;
  reset: (nextSpec?: ToneSpec) => void;
}

function isReadableStreamLike(
  input: ReadableStream<string | Uint8Array> | AsyncIterable<string | Uint8Array>
): input is ReadableStream<string | Uint8Array> {
  return typeof (input as ReadableStream<string | Uint8Array>).getReader === "function";
}

const DEFAULT_EMPTY_SPEC: ToneSpec = { root: "", elements: {} };

/**
 * Stateful React hook for streaming RFC 6902 patches, full JSON specs, or mixed
 * Markdown + ` ```tone-ui ` fenced streams into a live `ToneSpec`.
 */
export function useToneSpecStream(
  initialSpec: ToneSpec = DEFAULT_EMPTY_SPEC,
  options?: UseToneSpecStreamOptions
): UseToneSpecStreamReturn {
  const parserRef = React.useRef<ReturnType<typeof createToneStreamParser> | null>(null);
  if (parserRef.current === null) {
    parserRef.current = createToneStreamParser({
      initialSpec,
      format: options?.format,
      fenceTags: options?.fenceTags,
      eventBus: options?.eventBus,
    });
  }

  const [snapshot, setSnapshot] = React.useState<ToneStreamSnapshot>(() =>
    parserRef.current!.getSnapshot()
  );

  const applyPatch = React.useCallback((patch: ToneSpecPatch) => {
    setSnapshot((prev) => {
      const nextSpec = applySpecPatch(prev.spec, patch);
      return {
        ...prev,
        spec: nextSpec,
        patches: [...prev.patches, patch],
        hasSpec: Boolean(nextSpec.root || Object.keys(nextSpec.elements).length > 0),
      };
    });
  }, []);

  const applyPatches = React.useCallback((patches: readonly ToneSpecPatch[]) => {
    setSnapshot((prev) => {
      const nextSpec = applySpecPatches(prev.spec, patches);
      return {
        ...prev,
        spec: nextSpec,
        patches: [...prev.patches, ...patches],
        hasSpec: Boolean(nextSpec.root || Object.keys(nextSpec.elements).length > 0),
      };
    });
  }, []);

  const pushChunk = React.useCallback((chunk: string): ToneStreamSnapshot => {
    const next = parserRef.current!.push(chunk);
    setSnapshot(next);
    return next;
  }, []);

  const finish = React.useCallback((): ToneStreamSnapshot => {
    const next = parserRef.current!.end();
    setSnapshot(next);
    return next;
  }, []);

  const consumeStream = React.useCallback(
    async (
      readable: ReadableStream<string | Uint8Array> | AsyncIterable<string | Uint8Array>,
      signal?: AbortSignal
    ): Promise<ToneStreamSnapshot> => {
      const decoder = new TextDecoder("utf-8", { fatal: false });
      if (isReadableStreamLike(readable)) {
        const reader = readable.getReader();
        try {
          while (true) {
            if (signal?.aborted) {
              await reader.cancel().catch(() => {});
              break;
            }
            const { done, value } = await reader.read();
            if (done) break;
            if (value !== undefined) {
              const text =
                typeof value === "string" ? value : decoder.decode(value, { stream: true });
              if (text.length > 0) {
                const next = parserRef.current!.push(text);
                setSnapshot(next);
              }
            }
          }
        } finally {
          reader.releaseLock();
        }
      } else {
        for await (const chunk of readable) {
          if (signal?.aborted) break;
          const text = typeof chunk === "string" ? chunk : decoder.decode(chunk, { stream: true });
          if (text.length > 0) {
            const next = parserRef.current!.push(text);
            setSnapshot(next);
          }
        }
      }

      const trailing = decoder.decode();
      if (trailing.length > 0) {
        const next = parserRef.current!.push(trailing);
        setSnapshot(next);
      }

      const settled = parserRef.current!.end();
      setSnapshot(settled);
      return settled;
    },
    []
  );

  const reset = React.useCallback((nextSpec?: ToneSpec) => {
    const next = parserRef.current!.reset(nextSpec);
    setSnapshot(next);
  }, []);

  return {
    spec: snapshot.spec,
    isStreaming: snapshot.isStreaming,
    isSettled: snapshot.isSettled,
    hasSpec: snapshot.hasSpec,
    segments: snapshot.segments,
    markdown: snapshot.markdown,
    diagnostics: snapshot.diagnostics,
    patches: snapshot.patches,
    applyPatch,
    applyPatches,
    pushChunk,
    consumeStream,
    finish,
    reset,
  };
}
