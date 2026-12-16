/**
 * Framework-agnostic, zero-React-dependency Core Renderer Runtime for Tone GenUI.
 *
 * Unifies:
 * - Spec & reactive liveState management (`getSnapshot()` / `subscribe()`)
 * - Streaming-safe rendering (silently skips unarrived children while `isStreaming`, reports `MISSING_ELEMENT` once settled)
 * - `$repeat` list expansion with frozen `$item` / `$index` closures per row
 * - Whitelisted `$fn` evaluation & declarative `visible` conditions
 * - Declarative `validate` rules, field registration, and `Form` submit validation gate
 * - Watchers with `MAX_WATCH_CASCADE_DEPTH` loop protection
 * - Security guardrails (`MAX_SPEC_DEPTH`, `MAX_RENDER_NODES`, `CYCLE_DETECTED`, `FORBIDDEN_PROP_KEYS`, `isSafeCatalogUrl`)
 * - Serialized action queue & fail-closed `destructive` human approval gate
 * - Observability event bus integration
 */

import { createToneGenUIEventBus } from "./events.ts";
import {
  createToneFunctionRegistry,
  defaultToneFunctionRegistry,
  type ToneFunctionRegistry,
} from "./functions.ts";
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
  normalizeActionTrigger,
  parseJsonPointer,
  removeByPointer,
  resolveDynamicValueWithContext,
  setByPointer,
} from "./spec-engine.ts";
import {
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  MAX_WATCH_CASCADE_DEPTH,
  mapToneActionRiskToPrimitiveRisk,
  type ActionBinding,
  type FieldValidationRule,
  type RepeatItemScope,
  type ToneActionContext,
  type ToneActionHandler,
  type ToneApprovalDecision,
  type ToneApprovalHandler,
  type ToneApprovalRequest,
  type ToneCatalogLike,
  type ToneFieldValidationResult,
  type ToneFunctionMap,
  type ToneFormValidationResult,
  type ToneGenUIEventBus,
  type ToneRegisteredFormField,
  type ToneSpec,
  type ToneSpecElement,
  type ToneSpecPatch,
  type ToneStateChange,
  type ToneValidationViolation,
} from "./types.ts";
import {
  findForbiddenPropViolation,
  validateFieldValidationRule,
  validateFieldValue,
  validateForm as validateFormFields,
} from "./validation.ts";

export interface ToneActionOrigin {
  readonly elementKey?: string;
  readonly instanceKey?: string;
  readonly eventName?: string;
  readonly formScopeKey?: string;
  readonly repeat?: RepeatItemScope;
  /** Optional per-dispatch approval gate override (`null` forces fail-closed APPROVAL_REQUIRED without mutating runtime options). */
  readonly approvalHandler?: ToneApprovalHandler | null;
}

export interface ToneResolvedNode {
  readonly instanceKey: string;
  readonly elementKey: string;
  readonly type: string;
  readonly slot?: string;
  readonly repeatKey?: string;
  readonly repeatIndex?: number;
  readonly formScopeKey?: string;
  readonly props: Readonly<Record<string, unknown>>;
  readonly bindings: Readonly<Record<string, (nextValue: unknown) => void>>;
  readonly bindPaths: Readonly<Record<string, string>>;
  readonly emit: (eventName: string, eventPayload?: Record<string, unknown>) => Promise<void>;
  readonly validationError?: string;
  readonly validateRule?: FieldValidationRule;
  readonly children: readonly ToneResolvedNode[];
  readonly blocked?: ToneValidationViolation;
}

export interface ToneRendererRuntimeSnapshot {
  readonly version: number;
  readonly spec: ToneSpec;
  readonly state: Readonly<Record<string, unknown>>;
  readonly isStreaming: boolean;
  readonly tree: ToneResolvedNode | null;
  readonly rootViolation: ToneValidationViolation | null;
  readonly fieldErrors: Readonly<Record<string, string>>;
  readonly registeredFields: readonly ToneRegisteredFormField[];
  readonly violations: readonly ToneValidationViolation[];
}

export interface ToneRendererRuntimeOptions {
  readonly spec: ToneSpec;
  readonly catalog: ToneCatalogLike;
  readonly initialState?: Readonly<Record<string, unknown>>;
  readonly isStreaming?: boolean;
  readonly actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
  readonly functions?: ToneFunctionMap | ToneFunctionRegistry;
  readonly onStateChange?: (
    nextState: Readonly<Record<string, unknown>>,
    changes: readonly ToneStateChange[]
  ) => void;
  readonly onApprovalRequired?: ToneApprovalHandler;
  readonly allowDestructiveWithoutApproval?: boolean;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly eventBus?: ToneGenUIEventBus;
  readonly now?: () => number;
}

export interface ToneRendererRuntime {
  readonly events: ToneGenUIEventBus;
  getSnapshot(): ToneRendererRuntimeSnapshot;
  subscribe(listener: () => void): () => void;
  setSpec(nextSpec: ToneSpec, options?: { readonly isStreaming?: boolean }): void;
  applyPatch(patch: ToneSpecPatch): ToneSpec;
  applyPatches(patches: readonly ToneSpecPatch[]): ToneSpec;
  setStreaming(isStreaming: boolean): void;
  getState(pointer?: string): unknown;
  setState(statePath: string, value: unknown): void;
  /**
   * Synchronizes state pushed by an external protocol (e.g. AG-UI `STATE_SNAPSHOT` / `STATE_DELTA`)
   * without marking paths as user-dirty, preserving full key removal semantics.
   */
  syncExternalState(
    nextState: Readonly<Record<string, unknown>>,
    changes?: readonly ToneStateChange[]
  ): void;
  resetDirtyPaths(statePath?: string): void;
  getDirtyPaths(): ReadonlySet<string>;
  dispatchAction(
    binding: ActionBinding,
    eventPayload?: Record<string, unknown>,
    origin?: ToneActionOrigin
  ): Promise<void>;
  registerField(field: ToneRegisteredFormField): () => void;
  validateField(fieldKey: string): ToneFieldValidationResult;
  validateForm(scopeElementKey?: string): ToneFormValidationResult;
  clearFieldErrors(fieldKey?: string): void;
  getApprovalHandler(): ToneApprovalHandler | undefined;
  updateOptions(
    partial: Partial<
      Pick<
        ToneRendererRuntimeOptions,
        | "actionHandlers"
        | "onStateChange"
        | "onApprovalRequired"
        | "allowDestructiveWithoutApproval"
        | "onValidationError"
      >
    >
  ): void;
  isDisposed(): boolean;
  dispose(): void;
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
    if (!Object.hasOwn(next, key)) {
      const path = `${prefix}/${escapePointerSegment(key)}`;
      ops.push({ kind: "remove", path });
    }
  }

  return ops;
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

function isFunctionRegistry(value: unknown): value is ToneFunctionRegistry {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as ToneFunctionRegistry).evaluate === "function" &&
    typeof (value as ToneFunctionRegistry).has === "function"
  );
}

function buildFunctionRegistry(
  catalog: ToneCatalogLike,
  custom?: ToneFunctionMap | ToneFunctionRegistry
): ToneFunctionRegistry {
  let base = catalog.functions
    ? createToneFunctionRegistry(catalog.functions)
    : defaultToneFunctionRegistry;

  if (!custom) return base;
  if (isFunctionRegistry(custom)) {
    const merged: Record<
      string,
      ToneFunctionRegistry extends never
        ? never
        : ReturnType<ToneFunctionRegistry["toRecord"]>[string]
    > = {
      ...base.toRecord(),
      ...custom.toRecord(),
    };
    return createToneFunctionRegistry(merged, { includeBuiltins: false });
  }
  return base.extend({ add: custom });
}

function violationSignature(v: ToneValidationViolation): string {
  return `${v.code}:${v.elementKey ?? ""}:${v.componentType ?? ""}:${v.actionName ?? ""}:${v.message}`;
}

function normalizeDirtyPointer(pointer: string): string {
  if (pointer === "" || pointer === "/") return "";
  return pointer.endsWith("/") ? pointer.slice(0, -1) : pointer;
}

function isPathCoveredByDirty(path: string, dirty: ReadonlySet<string>): boolean {
  if (dirty.size === 0) return false;
  const normalized = normalizeDirtyPointer(path);
  if (dirty.has("") || dirty.has(normalized)) return true;
  for (const dirtyPath of dirty) {
    if (normalized.startsWith(`${dirtyPath}/`) || dirtyPath.startsWith(`${normalized}/`)) {
      return true;
    }
  }
  return false;
}

export function createToneRendererRuntime(
  options: ToneRendererRuntimeOptions
): ToneRendererRuntime {
  const { catalog } = options;
  const now = options.now ?? (() => Date.now());
  const eventBus = options.eventBus ?? createToneGenUIEventBus();
  const functionRegistry = buildFunctionRegistry(catalog, options.functions);

  let currentSpec: ToneSpec = options.spec;
  let prevSpecState: Readonly<Record<string, unknown>> | undefined = options.spec?.state;
  let isStreaming = options.isStreaming ?? false;

  let liveState: Record<string, unknown> = mergeInitialState(
    options.spec?.state,
    options.initialState
  );
  const initialStateSnapshot: Record<string, unknown> = clonePlainValue(liveState) as Record<
    string,
    unknown
  >;

  let actionHandlers = options.actionHandlers;
  let onStateChange = options.onStateChange;
  let onApprovalRequired = options.onApprovalRequired;
  let allowDestructiveWithoutApproval = options.allowDestructiveWithoutApproval ?? false;
  let onValidationError = options.onValidationError;

  let fieldErrors: Record<string, string> = {};
  const manualFields = new Map<string, ToneRegisteredFormField>();
  let discoveredFields: ToneRegisteredFormField[] = [];
  let emittedRenderViolations = new Set<string>();
  const dirtyPaths = new Set<string>();

  const markPathDirty = (statePath: string): void => {
    dirtyPaths.add(normalizeDirtyPointer(statePath));
  };

  const resetDirtyPaths = (statePath?: string): void => {
    if (statePath === undefined) {
      dirtyPaths.clear();
      return;
    }
    const normalized = normalizeDirtyPointer(statePath);
    if (normalized === "") {
      dirtyPaths.clear();
      return;
    }
    dirtyPaths.delete(normalized);
    for (const p of Array.from(dirtyPaths)) {
      if (p.startsWith(`${normalized}/`)) {
        dirtyPaths.delete(p);
      }
    }
  };

  const getDirtyPaths = (): ReadonlySet<string> => new Set(dirtyPaths);

  let version = 0;
  let disposed = false;
  const listeners = new Set<() => void>();
  let cachedSnapshot: ToneRendererRuntimeSnapshot | null = null;

  // Serialized action queue tail (null when idle so sync actions complete immediately in-band)
  let activeQueueTail: Promise<void> | null = null;

  const enqueueActionTask = (fn: () => void | Promise<void>): Promise<void> => {
    if (activeQueueTail !== null) {
      const task = activeQueueTail.then(() => fn());
      const settled = task.catch(() => {});
      activeQueueTail = settled;
      void settled.finally(() => {
        if (activeQueueTail === settled) {
          activeQueueTail = null;
        }
      });
      return task;
    }

    try {
      const result = fn();
      if (result !== undefined && typeof (result as Promise<void>).then === "function") {
        const task = Promise.resolve(result);
        const settled = task.catch(() => {});
        activeQueueTail = settled;
        void settled.finally(() => {
          if (activeQueueTail === settled) {
            activeQueueTail = null;
          }
        });
        return task;
      }
      return Promise.resolve();
    } catch (err) {
      return Promise.reject(err);
    }
  };

  const reportViolation = (violation: ToneValidationViolation, deduplicate = false): void => {
    if (deduplicate) {
      const sig = violationSignature(violation);
      if (emittedRenderViolations.has(sig)) return;
      emittedRenderViolations.add(sig);
    }
    eventBus.emit("render:error", {
      timestamp: now(),
      violation,
    });
    onValidationError?.(violation);
  };

  const getAllRegisteredFields = (): readonly ToneRegisteredFormField[] => {
    if (manualFields.size === 0) return discoveredFields;
    const byKey = new Map<string, ToneRegisteredFormField>();
    for (const f of discoveredFields) {
      byKey.set(f.fieldKey, f);
    }
    for (const [k, f] of manualFields.entries()) {
      byKey.set(k, f);
    }
    return Array.from(byKey.values());
  };

  const notify = (): void => {
    if (disposed) return;
    version += 1;
    cachedSnapshot = null;
    for (const listener of Array.from(listeners)) {
      listener();
    }
  };

  const collectVisibleWatchers = (
    spec: ToneSpec,
    state: Record<string, unknown>
  ): Array<{
    readonly elementKey: string;
    readonly watchPath: string;
    readonly bindings: readonly ActionBinding[];
    readonly repeat?: RepeatItemScope;
  }> => {
    const result: Array<{
      readonly elementKey: string;
      readonly watchPath: string;
      readonly bindings: readonly ActionBinding[];
      readonly repeat?: RepeatItemScope;
    }> = [];
    let visitedNodes = 0;

    const walk = (
      elementKey: string,
      ancestors: readonly string[],
      depth: number,
      repeat?: RepeatItemScope
    ): void => {
      if (depth > MAX_SPEC_DEPTH || visitedNodes > MAX_RENDER_NODES) return;
      if (ancestors.includes(elementKey)) return;
      if (!Object.hasOwn(spec.elements, elementKey)) return;
      const element = spec.elements[elementKey];
      if (!isPlainObject(element) || typeof element.type !== "string") return;

      if (element.repeat) {
        let items: unknown;
        try {
          items = getByPointer(state, element.repeat.statePath);
        } catch {
          return;
        }
        if (!Array.isArray(items)) return;
        for (let i = 0; i < items.length; i += 1) {
          if (visitedNodes > MAX_RENDER_NODES) break;
          const item = items[i];
          const keyField = element.repeat.key;
          const itemKey =
            keyField &&
            !isForbiddenObjectKey(keyField) &&
            isPlainObject(item) &&
            Object.hasOwn(item, keyField) &&
            (typeof item[keyField] === "string" || typeof item[keyField] === "number")
              ? String(item[keyField])
              : String(i);
          const scope: RepeatItemScope = {
            item,
            index: i,
            statePath: element.repeat.statePath,
            itemPointer: `${element.repeat.statePath}/${i}`,
            key: itemKey,
            parent: repeat,
          };
          walkSingle(elementKey, element, ancestors, depth, scope);
        }
        return;
      }

      walkSingle(elementKey, element, ancestors, depth, repeat);
    };

    const walkSingle = (
      elementKey: string,
      element: ToneSpecElement,
      ancestors: readonly string[],
      depth: number,
      repeat?: RepeatItemScope
    ): void => {
      visitedNodes += 1;
      if (visitedNodes > MAX_RENDER_NODES) return;
      let isVisible = false;
      try {
        isVisible = evaluateVisibility(element.visible, state, {
          repeat,
          functions: functionRegistry,
        });
      } catch {
        return;
      }
      if (!isVisible) {
        return;
      }

      if (element.watch) {
        for (const [watchPath, trigger] of Object.entries(element.watch)) {
          result.push({
            elementKey,
            watchPath,
            bindings: normalizeActionTrigger(trigger),
            repeat,
          });
        }
      }

      if (Array.isArray(element.children)) {
        const nextAncestors = [...ancestors, elementKey];
        for (const childKey of element.children) {
          if (typeof childKey !== "string") continue;
          walk(childKey, nextAncestors, depth + 1, repeat);
        }
      }
    };

    if (spec.root && isPlainObject(spec.elements)) {
      walk(spec.root, [], 0, undefined);
    }
    return result;
  };

  const commitStateTransition = (
    nextState: Record<string, unknown>,
    changes: readonly ToneStateChange[],
    cascadeDepth: number
  ): void => {
    if (disposed || changes.length === 0) return;
    const prevState = liveState;
    liveState = nextState;

    // Live-revalidate any fields with existing errors whose bound path just changed
    const changedPaths = new Set(changes.map((c) => c.path));
    let errorsMutated = false;
    const nextErrors = { ...fieldErrors };
    for (const field of getAllRegisteredFields()) {
      if (!field.statePath || !Object.hasOwn(nextErrors, field.fieldKey)) continue;
      const affected =
        changedPaths.has(field.statePath) ||
        Array.from(changedPaths).some(
          (p) => field.statePath!.startsWith(`${p}/`) || p.startsWith(`${field.statePath!}/`)
        );
      if (!affected) continue;
      let val: unknown;
      try {
        val = field.getValue ? field.getValue() : getByPointer(liveState, field.statePath);
      } catch {
        val = undefined;
      }
      const check = validateFieldValue(val, field.rule);
      if (check.valid) {
        delete nextErrors[field.fieldKey];
        errorsMutated = true;
      } else if (check.message && nextErrors[field.fieldKey] !== check.message) {
        nextErrors[field.fieldKey] = check.message;
        errorsMutated = true;
      }
    }
    if (errorsMutated) {
      fieldErrors = nextErrors;
    }

    notify();
    onStateChange?.(liveState, changes);

    const watchers = collectVisibleWatchers(currentSpec, liveState);
    for (const watcher of watchers) {
      let prevVal: unknown;
      let nextVal: unknown;
      try {
        prevVal = getByPointer(prevState, watcher.watchPath);
        nextVal = getByPointer(liveState, watcher.watchPath);
      } catch (err) {
        reportViolation({
          code: "FORBIDDEN_PROP",
          elementKey: watcher.elementKey,
          message:
            err instanceof Error ? err.message : `Invalid watch pointer "${watcher.watchPath}".`,
        });
        continue;
      }
      if (deepEqual(prevVal, nextVal)) continue;

      if (cascadeDepth >= MAX_WATCH_CASCADE_DEPTH) {
        reportViolation({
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
        void enqueueActionTask(() =>
          executeActionInternal(binding, watchPayload, cascadeDepth + 1, {
            elementKey: watcher.elementKey,
            eventName: `watch:${watcher.watchPath}`,
            repeat: watcher.repeat,
          })
        ).catch(() => {});
      }
    }
  };

  const updateStatePath = (
    statePath: string,
    nextValue: unknown,
    cascadeDepth = 0,
    markDirty = false
  ): void => {
    if (disposed) return;
    let prevValue: unknown;
    let nextState: Record<string, unknown>;
    try {
      parseJsonPointer(statePath);
      prevValue = getByPointer(liveState, statePath);
      if (markDirty) {
        markPathDirty(statePath);
      }
      if (deepEqual(prevValue, nextValue)) return;
      nextState = setByPointer(liveState, statePath, nextValue);
    } catch (err) {
      reportViolation({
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
  };

  const runValidateForm = (scopeElementKey?: string): ToneFormValidationResult => {
    // Ensure snapshot/discoveredFields are fresh before validating
    buildSnapshot();
    const fields = getAllRegisteredFields();
    const result = validateFormFields(
      fields,
      (pointer) => {
        try {
          return getByPointer(liveState, pointer);
        } catch {
          return undefined;
        }
      },
      scopeElementKey
    );

    const nextErrors: Record<string, string> = {};
    if (scopeElementKey) {
      // Preserve errors belonging to other form scopes
      for (const [k, v] of Object.entries(fieldErrors)) {
        const f = fields.find((entry) => entry.fieldKey === k);
        if (f && f.formScopeKey && f.formScopeKey !== scopeElementKey) {
          nextErrors[k] = v;
        }
      }
    }
    for (const [k, v] of Object.entries(result.errors)) {
      nextErrors[k] = v;
    }

    if (!deepEqual(fieldErrors, nextErrors)) {
      fieldErrors = nextErrors;
      notify();
    }

    return result;
  };

  const runValidateField = (fieldKey: string): ToneFieldValidationResult => {
    buildSnapshot();
    const field = getAllRegisteredFields().find(
      (f) => f.fieldKey === fieldKey || f.elementKey === fieldKey
    );
    if (!field) return { valid: true };
    let value: unknown;
    try {
      value = field.getValue
        ? field.getValue()
        : field.statePath
          ? getByPointer(liveState, field.statePath)
          : undefined;
    } catch {
      value = undefined;
    }
    const result = validateFieldValue(value, field.rule);
    const nextErrors = { ...fieldErrors };
    if (result.valid) {
      delete nextErrors[field.fieldKey];
    } else {
      nextErrors[field.fieldKey] = result.message ?? "Invalid value.";
    }
    if (!deepEqual(fieldErrors, nextErrors)) {
      fieldErrors = nextErrors;
      notify();
    }
    return result;
  };

  const executeActionInternal = (
    binding: ActionBinding,
    eventPayload?: Record<string, unknown>,
    cascadeDepth = 0,
    origin?: ToneActionOrigin
  ): void | Promise<void> => {
    if (disposed) return;
    const startTs = now();

    if (!catalog.hasAction(binding.action)) {
      reportViolation({
        code: "UNKNOWN_ACTION",
        actionName: binding.action,
        elementKey: origin?.elementKey,
        message: `Action "${binding.action}" is not declared in catalog "${catalog.name}".`,
      });
      return;
    }

    const risk = catalog.getActionRisk(binding.action) ?? "write";
    const primitiveRisk = mapToneActionRiskToPrimitiveRisk(risk);

    // Form submit validation gate before executing submitForm or Form on.submit actions
    const shouldValidateForm = binding.action === "submitForm" || origin?.eventName === "submit";
    if (shouldValidateForm) {
      buildSnapshot();
      const scope =
        origin?.formScopeKey ??
        (origin?.elementKey &&
        Object.hasOwn(currentSpec.elements, origin.elementKey) &&
        isPlainObject(currentSpec.elements[origin.elementKey]) &&
        currentSpec.elements[origin.elementKey]?.type === "Form"
          ? origin.elementKey
          : undefined);
      const relevantFields = getAllRegisteredFields().filter(
        (f) => !scope || !f.formScopeKey || f.formScopeKey === scope
      );
      if (relevantFields.length > 0) {
        const validation = runValidateForm(scope);
        if (!validation.valid) {
          const issues = validation.fields.map((f) => `${f.fieldKey}: ${f.message}`);
          reportViolation({
            code: "FORM_VALIDATION_FAILED",
            actionName: binding.action,
            elementKey: origin?.elementKey,
            message: `Form validation failed (${issues.length} field error(s)): ${issues.join("; ")}`,
            issues,
          });
          eventBus.emit("action:dispatch", {
            timestamp: now(),
            action: binding.action,
            risk,
            primitiveRisk,
            elementKey: origin?.elementKey,
            eventName: origin?.eventName,
            params: binding.params ?? {},
            status: "blocked",
            durationMs: Math.max(0, now() - startTs),
            error: "Form validation failed",
          });
          return;
        }
      }
    }

    const rawParams = binding.params ?? {};
    const forbidden = findForbiddenPropViolation(rawParams);
    if (forbidden) {
      reportViolation({
        code: "FORBIDDEN_PROP",
        actionName: binding.action,
        elementKey: origin?.elementKey,
        message: forbidden,
      });
      return;
    }

    let resolvedParams: unknown;
    try {
      resolvedParams = resolveDynamicValueWithContext(rawParams, liveState, {
        eventPayload,
        repeat: origin?.repeat,
        functions: functionRegistry,
      });
    } catch (err) {
      reportViolation({
        code: "FORBIDDEN_PROP",
        actionName: binding.action,
        elementKey: origin?.elementKey,
        message: err instanceof Error ? err.message : "Failed to resolve action params.",
      });
      return;
    }

    const validated = catalog.validateActionParams(binding.action, resolvedParams);
    if (!validated.ok) {
      reportViolation({
        code: validated.code,
        actionName: binding.action,
        elementKey: origin?.elementKey,
        message: validated.message,
        issues: validated.issues,
      });
      return;
    }

    eventBus.emit("action:dispatch", {
      timestamp: startTs,
      action: binding.action,
      risk,
      primitiveRisk,
      elementKey: origin?.elementKey,
      eventName: origin?.eventName,
      params: validated.data,
      status: "started",
    });

    const emitCompleted = (): void => {
      eventBus.emit("action:dispatch", {
        timestamp: now(),
        action: binding.action,
        risk,
        primitiveRisk,
        elementKey: origin?.elementKey,
        eventName: origin?.eventName,
        params: validated.data,
        status: "completed",
        durationMs: Math.max(0, now() - startTs),
      });
    };

    const emitError = (err: unknown): void => {
      const message = err instanceof Error ? err.message : "Action handler threw an error.";
      eventBus.emit("action:dispatch", {
        timestamp: now(),
        action: binding.action,
        risk,
        primitiveRisk,
        elementKey: origin?.elementKey,
        eventName: origin?.eventName,
        params: validated.data,
        status: "error",
        durationMs: Math.max(0, now() - startTs),
        error: message,
      });
    };

    const runActionBody = (): void | Promise<void> => {
      const context: ToneActionContext = {
        get state() {
          return liveState;
        },
        getState(pointer?: string) {
          if (!pointer) return liveState;
          return getByPointer(liveState, pointer);
        },
        setState(statePath: string, value: unknown) {
          updateStatePath(statePath, value, cascadeDepth, true);
        },
        dispatch(nextBinding: ActionBinding, nextEventPayload?: Record<string, unknown>) {
          return Promise.resolve(
            executeActionInternal(nextBinding, nextEventPayload, cascadeDepth + 1, origin)
          );
        },
        validateForm(scopeElementKey?: string) {
          return runValidateForm(scopeElementKey ?? origin?.formScopeKey);
        },
      };

      try {
        const isResetAction =
          binding.action === "resetState" ||
          binding.action === "resetForm" ||
          origin?.eventName === "reset";
        const resetScopePath =
          typeof validated.data.statePath === "string" ? validated.data.statePath : undefined;

        const customHandler = actionHandlers?.[binding.action];
        if (customHandler) {
          if (isResetAction) {
            resetDirtyPaths(resetScopePath);
          }
          const maybePromise = customHandler(validated.data, context);
          if (maybePromise && typeof (maybePromise as Promise<void>).then === "function") {
            return Promise.resolve(maybePromise).then(
              () => {
                emitCompleted();
              },
              (err) => {
                emitError(err);
                throw err;
              }
            );
          }
        } else if (binding.action === "setState") {
          const statePath = validated.data.statePath as string;
          updateStatePath(statePath, validated.data.value, cascadeDepth, true);
        } else if (binding.action === "toggleState") {
          const statePath = validated.data.statePath as string;
          const current = Boolean(getByPointer(liveState, statePath));
          updateStatePath(statePath, !current, cascadeDepth, true);
        } else if (binding.action === "resetState" || binding.action === "resetForm") {
          const statePath = resetScopePath;
          if (statePath) {
            resetDirtyPaths(statePath);
            const resetVal =
              validated.data.value !== undefined
                ? validated.data.value
                : clonePlainValue(getByPointer(initialStateSnapshot, statePath));
            updateStatePath(statePath, resetVal, cascadeDepth, false);
          } else {
            resetDirtyPaths();
            const nextState = clonePlainValue(initialStateSnapshot) as Record<string, unknown>;
            const diffs = collectStateDiffs(liveState, nextState);
            const changes: ToneStateChange[] = diffs.map((d) => ({
              path: d.path,
              previousValue: getByPointer(liveState, d.path),
              value: d.kind === "set" ? d.value : undefined,
            }));
            commitStateTransition(nextState, changes, cascadeDepth);
          }
        } else if (isResetAction) {
          resetDirtyPaths(resetScopePath);
        }

        emitCompleted();
      } catch (err) {
        emitError(err);
        throw err;
      }
    };

    if (risk === "destructive") {
      const effectiveApprovalHandler =
        origin && "approvalHandler" in origin
          ? (origin.approvalHandler ?? undefined)
          : onApprovalRequired;
      if (!effectiveApprovalHandler) {
        if (!allowDestructiveWithoutApproval) {
          reportViolation({
            code: "APPROVAL_REQUIRED",
            actionName: binding.action,
            elementKey: origin?.elementKey,
            message: `Destructive action "${binding.action}" was blocked because no onApprovalRequired handler is configured.`,
          });
          eventBus.emit("action:dispatch", {
            timestamp: now(),
            action: binding.action,
            risk,
            primitiveRisk,
            elementKey: origin?.elementKey,
            eventName: origin?.eventName,
            params: validated.data,
            status: "blocked",
            durationMs: Math.max(0, now() - startTs),
            error: "APPROVAL_REQUIRED",
          });
          return;
        }
        return runActionBody();
      }

      return (async () => {
        const approvalStart = now();
        const approvalRequest: ToneApprovalRequest = {
          action: binding.action,
          risk,
          primitiveRisk,
          params: validated.data,
          description: Object.hasOwn(catalog.actions, binding.action)
            ? (catalog.actions[binding.action]?.description ?? "")
            : "",
          elementKey: origin?.elementKey,
          eventName: origin?.eventName,
          state: liveState,
        };

        eventBus.emit("approval:request", {
          timestamp: approvalStart,
          action: binding.action,
          risk,
          primitiveRisk,
          elementKey: origin?.elementKey,
          eventName: origin?.eventName,
          params: validated.data,
        });

        let decision: { readonly approved: boolean; readonly reason?: string };
        try {
          const rawDecision = await effectiveApprovalHandler(approvalRequest);
          decision = normalizeApprovalDecision(rawDecision);
        } catch (err) {
          const reason =
            err instanceof Error
              ? `Approval gate threw for destructive action "${binding.action}": ${err.message}`
              : `Approval gate failed for destructive action "${binding.action}".`;
          eventBus.emit("approval:decision", {
            timestamp: now(),
            action: binding.action,
            risk,
            approved: false,
            reason,
            elementKey: origin?.elementKey,
            durationMs: Math.max(0, now() - approvalStart),
          });
          reportViolation({
            code: "APPROVAL_REJECTED",
            actionName: binding.action,
            elementKey: origin?.elementKey,
            message: reason,
          });
          eventBus.emit("action:dispatch", {
            timestamp: now(),
            action: binding.action,
            risk,
            primitiveRisk,
            elementKey: origin?.elementKey,
            eventName: origin?.eventName,
            params: validated.data,
            status: "blocked",
            durationMs: Math.max(0, now() - startTs),
            error: reason,
          });
          return;
        }

        eventBus.emit("approval:decision", {
          timestamp: now(),
          action: binding.action,
          risk,
          approved: decision.approved,
          reason: decision.reason,
          elementKey: origin?.elementKey,
          durationMs: Math.max(0, now() - approvalStart),
        });

        if (!decision.approved) {
          const reason = decision.reason
            ? `Destructive action "${binding.action}" rejected: ${decision.reason}`
            : `Destructive action "${binding.action}" was rejected by approval gate.`;
          reportViolation({
            code: "APPROVAL_REJECTED",
            actionName: binding.action,
            elementKey: origin?.elementKey,
            message: reason,
          });
          eventBus.emit("action:dispatch", {
            timestamp: now(),
            action: binding.action,
            risk,
            primitiveRisk,
            elementKey: origin?.elementKey,
            eventName: origin?.eventName,
            params: validated.data,
            status: "blocked",
            durationMs: Math.max(0, now() - startTs),
            error: reason,
          });
          return;
        }

        if (disposed) {
          return;
        }
        await runActionBody();
      })();
    }

    return runActionBody();
  };

  const dispatchAction = (
    binding: ActionBinding,
    eventPayload?: Record<string, unknown>,
    origin?: ToneActionOrigin
  ): Promise<void> => {
    if (disposed) return Promise.resolve();
    return enqueueActionTask(() => executeActionInternal(binding, eventPayload, 0, origin));
  };

  const makeBlockedNode = (
    instanceKey: string,
    elementKey: string,
    type: string,
    violation: ToneValidationViolation,
    violationsOut: ToneValidationViolation[]
  ): ToneResolvedNode => {
    violationsOut.push(violation);
    reportViolation(violation, true);
    return {
      instanceKey,
      elementKey,
      type,
      props: {},
      bindings: {},
      bindPaths: {},
      emit: async () => {},
      children: [],
      blocked: violation,
    };
  };

  const buildSnapshot = (): ToneRendererRuntimeSnapshot => {
    if (cachedSnapshot) return cachedSnapshot;

    const violationsOut: ToneValidationViolation[] = [];
    const nextDiscoveredFields: ToneRegisteredFormField[] = [];
    let renderedCount = 0;

    if (
      !currentSpec ||
      typeof currentSpec.root !== "string" ||
      !isPlainObject(currentSpec.elements)
    ) {
      const rootViolation: ToneValidationViolation = {
        code: "INVALID_SPEC",
        message: "Spec must provide a valid `root` string and `elements` record.",
      };
      violationsOut.push(rootViolation);
      reportViolation(rootViolation, true);
      discoveredFields = [];
      cachedSnapshot = {
        version,
        spec: currentSpec,
        state: liveState,
        isStreaming,
        tree: null,
        rootViolation,
        fieldErrors: { ...fieldErrors },
        registeredFields: getAllRegisteredFields(),
        violations: violationsOut,
      };
      return cachedSnapshot;
    }

    // While streaming, an empty root or unarrived root waits silently (monotonic zero-flash rendering)
    if (currentSpec.root === "" || !Object.hasOwn(currentSpec.elements, currentSpec.root)) {
      if (isStreaming) {
        discoveredFields = [];
        cachedSnapshot = {
          version,
          spec: currentSpec,
          state: liveState,
          isStreaming,
          tree: null,
          rootViolation: null,
          fieldErrors: { ...fieldErrors },
          registeredFields: getAllRegisteredFields(),
          violations: violationsOut,
        };
        return cachedSnapshot;
      }
      const rootViolation: ToneValidationViolation = {
        code: "MISSING_ELEMENT",
        elementKey: currentSpec.root,
        message: `Element "${currentSpec.root}" does not exist in spec.elements.`,
      };
      violationsOut.push(rootViolation);
      reportViolation(rootViolation, true);
      discoveredFields = [];
      cachedSnapshot = {
        version,
        spec: currentSpec,
        state: liveState,
        isStreaming,
        tree: null,
        rootViolation,
        fieldErrors: { ...fieldErrors },
        registeredFields: getAllRegisteredFields(),
        violations: violationsOut,
      };
      return cachedSnapshot;
    }

    let budgetViolation: ToneValidationViolation | null = null;

    const resolveSingleInstance = (
      elementKey: string,
      instanceKey: string,
      element: ToneSpecElement,
      ancestors: readonly string[],
      depth: number,
      formScopeKey: string | undefined,
      repeatScope: RepeatItemScope | undefined
    ): ToneResolvedNode | null => {
      renderedCount += 1;
      if (renderedCount > MAX_RENDER_NODES) {
        if (!budgetViolation) {
          budgetViolation = {
            code: "INVALID_SPEC",
            elementKey,
            message: `Maximum spec rendered element budget exceeded (limit: ${MAX_RENDER_NODES}) at "${elementKey}".`,
          };
        }
        return null;
      }

      let visible = false;
      try {
        visible = evaluateVisibility(element.visible, liveState, {
          repeat: repeatScope,
          functions: functionRegistry,
        });
      } catch (err) {
        return makeBlockedNode(
          instanceKey,
          elementKey,
          element.type,
          {
            code: "FORBIDDEN_PROP",
            elementKey,
            componentType: element.type,
            message:
              err instanceof Error
                ? err.message
                : `Invalid visibility expression on element "${elementKey}".`,
          },
          violationsOut
        );
      }
      if (!visible) {
        return null;
      }

      if (!catalog.hasComponent(element.type)) {
        return makeBlockedNode(
          instanceKey,
          elementKey,
          element.type,
          {
            code: "UNKNOWN_COMPONENT",
            elementKey,
            componentType: element.type,
            message: `Component "${element.type}" is not allowed by catalog "${catalog.name}".`,
          },
          violationsOut
        );
      }

      if (!isPlainObject(element.props)) {
        return makeBlockedNode(
          instanceKey,
          elementKey,
          element.type,
          {
            code: "INVALID_PROPS",
            elementKey,
            componentType: element.type,
            message: `Props for "${elementKey}" (${element.type}) must be a plain object.`,
          },
          violationsOut
        );
      }

      const rawForbidden = findForbiddenPropViolation(element.props);
      if (rawForbidden) {
        return makeBlockedNode(
          instanceKey,
          elementKey,
          element.type,
          {
            code: "FORBIDDEN_PROP",
            elementKey,
            componentType: element.type,
            message: rawForbidden,
          },
          violationsOut
        );
      }

      if (element.validate !== undefined) {
        const ruleIssue = validateFieldValidationRule(element.validate);
        if (ruleIssue) {
          return makeBlockedNode(
            instanceKey,
            elementKey,
            element.type,
            {
              code: "INVALID_VALIDATION_RULE",
              elementKey,
              componentType: element.type,
              message: ruleIssue,
            },
            violationsOut
          );
        }
      }

      const bindings: Record<string, (nextValue: unknown) => void> = {};
      const bindPaths: Record<string, string> = {};
      const resolvedProps: Record<string, unknown> = {};
      let primaryBindPath: string | undefined;

      for (const [propKey, rawValue] of Object.entries(element.props)) {
        if (isBindStateRef(rawValue)) {
          const pointer = rawValue.$bindState;
          try {
            parseJsonPointer(pointer);
          } catch (err) {
            return makeBlockedNode(
              instanceKey,
              elementKey,
              element.type,
              {
                code: "FORBIDDEN_PROP",
                elementKey,
                componentType: element.type,
                message:
                  err instanceof Error ? err.message : `Invalid $bindState pointer "${pointer}".`,
              },
              violationsOut
            );
          }
          bindPaths[propKey] = pointer;
          if (!primaryBindPath) primaryBindPath = pointer;
          bindings[propKey] = (nextValue: unknown) => {
            updateStatePath(pointer, nextValue, 0, true);
          };
          resolvedProps[propKey] = getByPointer(liveState, pointer);
        } else {
          try {
            resolvedProps[propKey] = resolveDynamicValueWithContext(rawValue, liveState, {
              repeat: repeatScope,
              functions: functionRegistry,
            });
          } catch (err) {
            return makeBlockedNode(
              instanceKey,
              elementKey,
              element.type,
              {
                code: "FORBIDDEN_PROP",
                elementKey,
                componentType: element.type,
                message:
                  err instanceof Error ? err.message : "Failed to resolve dynamic prop binding.",
              },
              violationsOut
            );
          }
        }
      }

      const validated = catalog.validateProps(element.type, resolvedProps, {
        allowDynamicExpressions: false,
      });

      if (!validated.ok) {
        return makeBlockedNode(
          instanceKey,
          elementKey,
          element.type,
          {
            code: validated.code,
            elementKey,
            componentType: element.type,
            message: validated.message,
            issues: validated.issues,
          },
          violationsOut
        );
      }

      const nextFormScopeKey = element.type === "Form" ? elementKey : formScopeKey;

      if (element.validate) {
        nextDiscoveredFields.push({
          fieldKey: instanceKey,
          elementKey,
          formScopeKey: nextFormScopeKey,
          statePath: primaryBindPath,
          rule: element.validate,
        });
      }

      // Solidify repeat scope closure for every emitted event on this instance
      const frozenRepeat = repeatScope;
      const frozenElementOn = element.on;
      const emit = async (
        eventName: string,
        eventPayload?: Record<string, unknown>
      ): Promise<void> => {
        const trigger = frozenElementOn?.[eventName];
        const actionBindings = normalizeActionTrigger(trigger);
        for (const binding of actionBindings) {
          await dispatchAction(binding, eventPayload, {
            elementKey,
            instanceKey,
            eventName,
            formScopeKey: nextFormScopeKey,
            repeat: frozenRepeat,
          });
        }
      };

      const nextAncestors = [...ancestors, elementKey];
      const childrenNodes: ToneResolvedNode[] = [];

      if (Array.isArray(element.children)) {
        for (let ci = 0; ci < element.children.length; ci += 1) {
          const childKey = element.children[ci];
          if (typeof childKey !== "string") continue;
          const expanded = resolveElementRef(
            childKey,
            `${instanceKey}/${childKey}#${ci}`,
            nextAncestors,
            depth + 1,
            nextFormScopeKey,
            repeatScope
          );
          for (const childNode of expanded) {
            childrenNodes.push(childNode);
          }
          if (budgetViolation) break;
        }
      }

      const currentFieldError = Object.hasOwn(fieldErrors, instanceKey)
        ? fieldErrors[instanceKey]
        : Object.hasOwn(fieldErrors, elementKey)
          ? fieldErrors[elementKey]
          : undefined;

      return {
        instanceKey,
        elementKey,
        type: element.type,
        ...(element.slot !== undefined ? { slot: element.slot } : {}),
        ...(repeatScope !== undefined
          ? { repeatKey: repeatScope.key, repeatIndex: repeatScope.index }
          : {}),
        ...(nextFormScopeKey !== undefined ? { formScopeKey: nextFormScopeKey } : {}),
        props: validated.data,
        bindings,
        bindPaths,
        emit,
        ...(currentFieldError !== undefined ? { validationError: currentFieldError } : {}),
        ...(element.validate !== undefined ? { validateRule: element.validate } : {}),
        children: childrenNodes,
      };
    };

    const resolveElementRef = (
      elementKey: string,
      baseInstanceKey: string,
      ancestors: readonly string[],
      depth: number,
      formScopeKey: string | undefined,
      parentRepeat: RepeatItemScope | undefined
    ): ToneResolvedNode[] => {
      if (budgetViolation) return [];

      if (ancestors.includes(elementKey)) {
        return [
          makeBlockedNode(
            baseInstanceKey,
            elementKey,
            "unknown",
            {
              code: "CYCLE_DETECTED",
              elementKey,
              message: `Circular element reference detected at "${elementKey}".`,
            },
            violationsOut
          ),
        ];
      }

      if (depth > MAX_SPEC_DEPTH) {
        return [
          makeBlockedNode(
            baseInstanceKey,
            elementKey,
            "unknown",
            {
              code: "INVALID_SPEC",
              elementKey,
              message: `Maximum spec render depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${elementKey}".`,
            },
            violationsOut
          ),
        ];
      }

      if (!Object.hasOwn(currentSpec.elements, elementKey)) {
        // Streaming monotonicity: silently skip unarrived children until stream settles
        if (isStreaming) {
          return [];
        }
        return [
          makeBlockedNode(
            baseInstanceKey,
            elementKey,
            "unknown",
            {
              code: "MISSING_ELEMENT",
              elementKey,
              message: `Element "${elementKey}" does not exist in spec.elements.`,
            },
            violationsOut
          ),
        ];
      }

      const rawElement = currentSpec.elements[elementKey];
      if (
        !isPlainObject(rawElement) ||
        typeof rawElement.type !== "string" ||
        rawElement.type.length === 0
      ) {
        return [
          makeBlockedNode(
            baseInstanceKey,
            elementKey,
            "unknown",
            {
              code: "INVALID_SPEC",
              elementKey,
              message: `Element "${elementKey}" must be a plain object with a valid string "type".`,
            },
            violationsOut
          ),
        ];
      }
      const element = rawElement as ToneSpecElement;

      if (element.repeat) {
        const repeatSpec = element.repeat;
        let sourceList: unknown;
        try {
          parseJsonPointer(repeatSpec.statePath);
          sourceList = getByPointer(liveState, repeatSpec.statePath);
        } catch (err) {
          return [
            makeBlockedNode(
              baseInstanceKey,
              elementKey,
              element.type,
              {
                code: "FORBIDDEN_PROP",
                elementKey,
                componentType: element.type,
                message:
                  err instanceof Error
                    ? err.message
                    : `Invalid repeat statePath "${repeatSpec.statePath}".`,
              },
              violationsOut
            ),
          ];
        }

        if (repeatSpec.key !== undefined && isForbiddenObjectKey(repeatSpec.key)) {
          return [
            makeBlockedNode(
              baseInstanceKey,
              elementKey,
              element.type,
              {
                code: "FORBIDDEN_PROP",
                elementKey,
                componentType: element.type,
                message: `Forbidden repeat key "${repeatSpec.key}" is blocked.`,
              },
              violationsOut
            ),
          ];
        }

        if (!Array.isArray(sourceList) || sourceList.length === 0) {
          return [];
        }

        const results: ToneResolvedNode[] = [];
        for (let i = 0; i < sourceList.length; i += 1) {
          if (budgetViolation) break;
          const item = sourceList[i];
          const keyField = repeatSpec.key;
          const itemKey =
            keyField &&
            isPlainObject(item) &&
            Object.hasOwn(item, keyField) &&
            (typeof item[keyField] === "string" || typeof item[keyField] === "number")
              ? String(item[keyField])
              : String(i);

          const scope: RepeatItemScope = {
            item,
            index: i,
            statePath: repeatSpec.statePath,
            itemPointer: `${repeatSpec.statePath}/${i}`,
            key: itemKey,
            parent: parentRepeat,
          };

          const rowInstanceKey = `${baseInstanceKey}[${itemKey}]`;
          const node = resolveSingleInstance(
            elementKey,
            rowInstanceKey,
            element,
            ancestors,
            depth,
            formScopeKey,
            scope
          );
          if (node) results.push(node);
        }
        return results;
      }

      const single = resolveSingleInstance(
        elementKey,
        baseInstanceKey,
        element,
        ancestors,
        depth,
        formScopeKey,
        parentRepeat
      );
      return single ? [single] : [];
    };

    const rootNodes = resolveElementRef(
      currentSpec.root,
      currentSpec.root,
      [],
      0,
      undefined,
      undefined
    );

    if (budgetViolation) {
      violationsOut.push(budgetViolation);
      reportViolation(budgetViolation, true);
      discoveredFields = nextDiscoveredFields;
      cachedSnapshot = {
        version,
        spec: currentSpec,
        state: liveState,
        isStreaming,
        tree: null,
        rootViolation: budgetViolation,
        fieldErrors: { ...fieldErrors },
        registeredFields: getAllRegisteredFields(),
        violations: violationsOut,
      };
      return cachedSnapshot;
    }

    discoveredFields = nextDiscoveredFields;
    cachedSnapshot = {
      version,
      spec: currentSpec,
      state: liveState,
      isStreaming,
      tree: rootNodes[0] ?? null,
      rootViolation: null,
      fieldErrors: { ...fieldErrors },
      registeredFields: getAllRegisteredFields(),
      violations: violationsOut,
    };
    return cachedSnapshot;
  };

  const applySpecStateDiffs = (
    nextSpecState: Readonly<Record<string, unknown>> | undefined
  ): void => {
    if (prevSpecState === nextSpecState) return;
    const diffs = collectStateDiffs(prevSpecState, nextSpecState);
    prevSpecState = nextSpecState;
    if (diffs.length === 0) return;

    let nextLive = liveState;
    const changes: ToneStateChange[] = [];
    for (const diff of diffs) {
      if (isPathCoveredByDirty(diff.path, dirtyPaths)) {
        continue;
      }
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
            // Already absent
          }
        }
      } catch (err) {
        reportViolation({
          code: "FORBIDDEN_PROP",
          message:
            err instanceof Error ? err.message : `Invalid spec.state pointer "${diff.path}".`,
        });
      }
    }

    if (changes.length > 0) {
      commitStateTransition(nextLive, changes, 0);
    }
  };

  const setSpec = (nextSpec: ToneSpec, opts?: { readonly isStreaming?: boolean }): void => {
    if (disposed) return;
    const prevStreaming = isStreaming;
    if (opts?.isStreaming !== undefined) {
      isStreaming = opts.isStreaming;
    }
    const specChanged = nextSpec !== currentSpec;
    currentSpec = nextSpec;
    if (specChanged || prevStreaming !== isStreaming) {
      emittedRenderViolations = new Set();
    }
    applySpecStateDiffs(nextSpec?.state);
    notify();
  };

  const applyPatchMethod = (patch: ToneSpecPatch): ToneSpec => {
    const next = applySpecPatch(currentSpec, patch);
    setSpec(next);
    return next;
  };

  const applyPatchesMethod = (patches: readonly ToneSpecPatch[]): ToneSpec => {
    const next = applySpecPatches(currentSpec, patches);
    setSpec(next);
    return next;
  };

  const setStreaming = (nextStreaming: boolean): void => {
    if (disposed || isStreaming === nextStreaming) return;
    isStreaming = nextStreaming;
    emittedRenderViolations = new Set();
    notify();
  };

  const getState = (pointer?: string): unknown => {
    if (!pointer) return liveState;
    return getByPointer(liveState, pointer);
  };

  const setState = (statePath: string, value: unknown): void => {
    updateStatePath(statePath, value, 0, true);
  };

  const syncExternalState = (
    nextState: Readonly<Record<string, unknown>>,
    explicitChanges?: readonly ToneStateChange[]
  ): void => {
    if (disposed) return;
    const sanitized = (clonePlainValue(nextState) ?? {}) as Record<string, unknown>;
    if (deepEqual(liveState, sanitized)) return;
    let changes: ToneStateChange[];
    if (explicitChanges && explicitChanges.length > 0) {
      changes = [...explicitChanges];
    } else {
      const diffs = collectStateDiffs(liveState, sanitized);
      changes = diffs.map((d) => {
        let prevVal: unknown;
        try {
          prevVal = getByPointer(liveState, d.path);
        } catch {
          prevVal = undefined;
        }
        return {
          path: d.path,
          previousValue: prevVal,
          value: d.kind === "set" ? d.value : undefined,
        };
      });
    }
    commitStateTransition(sanitized, changes, 0);
  };

  const registerField = (field: ToneRegisteredFormField): (() => void) => {
    if (disposed) return () => {};
    manualFields.set(field.fieldKey, field);
    notify();
    return () => {
      manualFields.delete(field.fieldKey);
      if (Object.hasOwn(fieldErrors, field.fieldKey)) {
        const nextErrors = { ...fieldErrors };
        delete nextErrors[field.fieldKey];
        fieldErrors = nextErrors;
      }
      notify();
    };
  };

  const clearFieldErrors = (fieldKey?: string): void => {
    if (disposed) return;
    if (fieldKey) {
      if (!Object.hasOwn(fieldErrors, fieldKey)) return;
      const next = { ...fieldErrors };
      delete next[fieldKey];
      fieldErrors = next;
      notify();
      return;
    }
    if (Object.keys(fieldErrors).length === 0) return;
    fieldErrors = {};
    notify();
  };

  const getApprovalHandler = (): ToneApprovalHandler | undefined => onApprovalRequired;

  const updateOptions: ToneRendererRuntime["updateOptions"] = (partial) => {
    if ("actionHandlers" in partial) actionHandlers = partial.actionHandlers;
    if ("onStateChange" in partial) onStateChange = partial.onStateChange;
    if ("onApprovalRequired" in partial) onApprovalRequired = partial.onApprovalRequired;
    if (
      "allowDestructiveWithoutApproval" in partial &&
      partial.allowDestructiveWithoutApproval !== undefined
    ) {
      allowDestructiveWithoutApproval = partial.allowDestructiveWithoutApproval;
    }
    if ("onValidationError" in partial) onValidationError = partial.onValidationError;
  };

  const subscribe = (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const isDisposed = (): boolean => disposed;

  const dispose = (): void => {
    disposed = true;
    listeners.clear();
    manualFields.clear();
    dirtyPaths.clear();
  };

  return {
    events: eventBus,
    getSnapshot: buildSnapshot,
    subscribe,
    setSpec,
    applyPatch: applyPatchMethod,
    applyPatches: applyPatchesMethod,
    setStreaming,
    getState,
    setState,
    syncExternalState,
    resetDirtyPaths,
    getDirtyPaths,
    dispatchAction,
    registerField,
    validateField: runValidateField,
    validateForm: runValidateForm,
    clearFieldErrors,
    getApprovalHandler,
    updateOptions,
    isDisposed,
    dispose,
  };
}
