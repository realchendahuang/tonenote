import {
  createToneRendererRuntime,
  createToneStreamParser,
  findForbiddenPropViolation,
  isForbiddenObjectKey,
  isPlainObject,
  validateToneSpecDocument,
  type ActionBinding,
  type ToneActionHandler,
  type ToneActionRisk,
  type ToneApprovalHandler,
  type ToneCatalogLike,
  type ToneFieldValidationResult,
  type ToneFormValidationResult,
  type ToneFunctionMap,
  type ToneGenUIEventBus,
  type ToneRendererRuntime,
  type ToneRendererRuntimeSnapshot,
  type ToneResolvedNode,
  type ToneSpec,
  type ToneSpecPatch,
  type ToneStateChange,
  type ToneStreamFormat,
  type ToneStreamSnapshot,
  type ToneValidationViolation,
} from "@tone-ui/json-render/core";
import {
  computed,
  onScopeDispose,
  shallowRef,
  toValue,
  watch,
  type ComputedRef,
  type MaybeRefOrGetter,
  type ShallowRef,
} from "vue";

const TONE_VUE_CATALOG_VERSION = "1.3.0";

export const TONE_VUE_BUILTIN_COMPONENTS: readonly string[] = [
  // Blueprint 59 standard components
  "Card",
  "Stack",
  "Text",
  "Label",
  "Separator",
  "Collapsible",
  "Alert",
  "Callout",
  "Banner",
  "Badge",
  "Progress",
  "Meter",
  "Skeleton",
  "Kbd",
  "Avatar",
  "StatusView",
  "Form",
  "Button",
  "Input",
  "Textarea",
  "Switch",
  "Checkbox",
  "Slider",
  "ColorPicker",
  "Select",
  "SegmentedControl",
  "Tabs",
  "Accordion",
  "Breadcrumb",
  "KpiCard",
  "DataTable",
  "VirtualDataGrid",
  "CodeBlock",
  "Markdown",
  "Timeline",
  "ChartCard",
  "BarChart",
  "LineAreaChart",
  "DonutChart",
  "Sparkline",
  "BreakdownBar",
  "ComboChart",
  "HeatmapGrid",
  "MatrixHeatmap",
  "FunnelChart",
  "RadialGauge",
  "Dialog",
  "Sheet",
  "Drawer",
  "ConfirmDialog",
  "ReasoningPanel",
  "SourcesBar",
  "DiffViewer",
  "ToolTrace",
  "ToolCallCard",
  "AgentPlanCard",
  "TokenMeter",
  "ApprovalCard",
  "ContextTray",
  // Additional Vue 3 SFC direct mappings
  "ButtonGroup",
  "Collapse",
  "DropdownMenu",
  "Field",
  "Glass",
  "Pagination",
  "Popover",
  "Prose",
  "ScrollArea",
  "Spinner",
  "Toaster",
  "Tooltip",
] as const;

const BUILTIN_VUE_ACTIONS: Readonly<
  Record<string, { readonly description: string; readonly risk: ToneActionRisk }>
> = {
  setState: { description: "Updates a shared state path.", risk: "write" },
  toggleState: { description: "Toggles a boolean state path.", risk: "write" },
  resetState: { description: "Resets state to initial snapshot.", risk: "write" },
  submitForm: { description: "Submits validated form payload.", risk: "write" },
  notify: { description: "Emits a host notification.", risk: "read" },
  trackChange: { description: "Reports reactive state changes.", risk: "read" },
  navigate: { description: "Requests non-destructive navigation.", risk: "read" },
  deleteResource: { description: "Permanently deletes a remote resource.", risk: "destructive" },
};

/** Zero-dependency fallback catalog covering all 59 Blueprint components + all 38 Vue SFCs. */
export function createToneVueCatalog(options?: {
  readonly extraComponents?: readonly string[];
  readonly extraActions?: Readonly<
    Record<string, { readonly description: string; readonly risk?: ToneActionRisk }>
  >;
}): ToneCatalogLike {
  const allowed = new Set<string>([
    ...TONE_VUE_BUILTIN_COMPONENTS,
    ...(options?.extraComponents ?? []),
  ]);
  const actions: Record<string, { readonly description: string; readonly risk: ToneActionRisk }> = {
    ...BUILTIN_VUE_ACTIONS,
  };
  if (options?.extraActions) {
    for (const [k, v] of Object.entries(options.extraActions)) {
      if (isForbiddenObjectKey(k)) continue;
      actions[k] = { description: v.description, risk: v.risk ?? "write" };
    }
  }

  const catalog: ToneCatalogLike = {
    name: "Tone Vue 3 GenUI Catalog",
    version: TONE_VUE_CATALOG_VERSION,
    actions,
    hasComponent: (name) => allowed.has(name),
    hasAction: (name) => Object.hasOwn(actions, name),
    getActionRisk: (name) => (Object.hasOwn(actions, name) ? actions[name]?.risk : undefined),
    validateProps: (componentType, props) => {
      if (!allowed.has(componentType)) {
        return {
          ok: false,
          code: "UNKNOWN_COMPONENT",
          message: `Component "${componentType}" is not allowed by catalog.`,
          issues: [],
        };
      }
      if (!isPlainObject(props)) {
        return {
          ok: false,
          code: "INVALID_PROPS",
          message: `Props for "${componentType}" must be a plain object.`,
          issues: [],
        };
      }
      const forbidden = findForbiddenPropViolation(props);
      if (forbidden) {
        return { ok: false, code: "FORBIDDEN_PROP", message: forbidden, issues: [forbidden] };
      }
      return { ok: true, data: props };
    },
    validateActionParams: (actionName, params) => {
      if (!Object.hasOwn(actions, actionName)) {
        return {
          ok: false,
          code: "UNKNOWN_ACTION",
          message: `Action "${actionName}" is not declared in catalog.`,
          issues: [],
        };
      }
      if (!isPlainObject(params)) {
        return {
          ok: false,
          code: "INVALID_ACTION_PARAMS",
          message: `Action params for "${actionName}" must be a plain object.`,
          issues: [],
        };
      }
      const forbidden = findForbiddenPropViolation(params);
      if (forbidden) {
        return { ok: false, code: "FORBIDDEN_PROP", message: forbidden, issues: [forbidden] };
      }
      return { ok: true, data: params };
    },
    validateSpec: (spec) => validateToneSpecDocument(spec, catalog),
  };

  return catalog;
}

export interface UseToneSpecRuntimeOptions {
  readonly spec?: MaybeRefOrGetter<ToneSpec | undefined>;
  readonly catalog?: ToneCatalogLike;
  readonly initialState?: Readonly<Record<string, unknown>>;
  readonly isStreaming?: MaybeRefOrGetter<boolean | undefined>;
  readonly streamFormat?: ToneStreamFormat;
  readonly actionHandlers?: Readonly<Record<string, ToneActionHandler>>;
  readonly functions?: ToneFunctionMap;
  readonly onStateChange?: (
    nextState: Readonly<Record<string, unknown>>,
    changes: readonly ToneStateChange[]
  ) => void;
  readonly onApprovalRequired?: ToneApprovalHandler;
  readonly allowDestructiveWithoutApproval?: boolean;
  readonly onValidationError?: (violation: ToneValidationViolation) => void;
  readonly eventBus?: ToneGenUIEventBus;
}

export interface UseToneSpecRuntimeResult {
  readonly runtime: ToneRendererRuntime;
  readonly events: ToneGenUIEventBus;
  readonly snapshot: ShallowRef<ToneRendererRuntimeSnapshot>;
  readonly streamSnapshot: ShallowRef<ToneStreamSnapshot | null>;
  readonly spec: ComputedRef<ToneSpec>;
  readonly state: ComputedRef<Readonly<Record<string, unknown>>>;
  readonly tree: ComputedRef<ToneResolvedNode | null>;
  readonly isStreaming: ComputedRef<boolean>;
  readonly fieldErrors: ComputedRef<Readonly<Record<string, string>>>;
  readonly violations: ComputedRef<readonly ToneValidationViolation[]>;
  readonly rootViolation: ComputedRef<ToneValidationViolation | null>;
  setSpec: (nextSpec: ToneSpec, options?: { readonly isStreaming?: boolean }) => void;
  applyPatch: (patch: ToneSpecPatch) => ToneSpec;
  applyPatches: (patches: readonly ToneSpecPatch[]) => ToneSpec;
  setStreaming: (streaming: boolean) => void;
  pushChunk: (chunk: string) => ToneStreamSnapshot;
  finishStream: () => ToneStreamSnapshot;
  resetStream: (nextInitialSpec?: ToneSpec) => ToneStreamSnapshot;
  getState: (pointer?: string) => unknown;
  setState: (statePath: string, value: unknown) => void;
  dispatchAction: (binding: ActionBinding, eventPayload?: Record<string, unknown>) => Promise<void>;
  validateField: (fieldKey: string) => ToneFieldValidationResult;
  validateForm: (scopeElementKey?: string) => ToneFormValidationResult;
  clearFieldErrors: (fieldKey?: string) => void;
  dispose: () => void;
}

/**
 * Thin Vue 3 reactivity glue over `@tone-ui/json-render`'s framework-agnostic
 * `createToneRendererRuntime` & `createToneStreamParser`.
 */
export function useToneSpecRuntime(
  options: UseToneSpecRuntimeOptions = {}
): UseToneSpecRuntimeResult {
  const initialSpec: ToneSpec = toValue(options.spec) ?? { root: "", elements: {} };
  const initialStreaming = toValue(options.isStreaming) ?? false;
  const catalog = options.catalog ?? createToneVueCatalog();

  const runtime = createToneRendererRuntime({
    spec: initialSpec,
    catalog,
    initialState: options.initialState,
    isStreaming: initialStreaming,
    actionHandlers: options.actionHandlers,
    functions: options.functions,
    onStateChange: options.onStateChange,
    onApprovalRequired: options.onApprovalRequired,
    allowDestructiveWithoutApproval: options.allowDestructiveWithoutApproval,
    onValidationError: options.onValidationError,
    eventBus: options.eventBus,
  });

  const parser = createToneStreamParser({
    initialSpec,
    format: options.streamFormat,
    eventBus: runtime.events,
  });

  const snapshot = shallowRef<ToneRendererRuntimeSnapshot>(runtime.getSnapshot());
  const streamSnapshot = shallowRef<ToneStreamSnapshot | null>(null);

  const unsubscribe = runtime.subscribe(() => {
    snapshot.value = runtime.getSnapshot();
  });

  if (options.spec !== undefined) {
    watch(
      () => toValue(options.spec),
      (nextSpec) => {
        if (nextSpec) runtime.setSpec(nextSpec);
      }
    );
  }

  if (options.isStreaming !== undefined) {
    watch(
      () => toValue(options.isStreaming),
      (nextStreaming) => {
        if (nextStreaming !== undefined) runtime.setStreaming(nextStreaming);
      }
    );
  }

  const pushChunk = (chunk: string): ToneStreamSnapshot => {
    const next = parser.push(chunk);
    streamSnapshot.value = next;
    runtime.setSpec(next.spec, { isStreaming: true });
    return next;
  };

  const finishStream = (): ToneStreamSnapshot => {
    const next = parser.end();
    streamSnapshot.value = next;
    runtime.setSpec(next.spec, { isStreaming: false });
    return next;
  };

  const resetStream = (nextInitialSpec?: ToneSpec): ToneStreamSnapshot => {
    const next = parser.reset(nextInitialSpec);
    streamSnapshot.value = next;
    runtime.setSpec(next.spec, { isStreaming: false });
    return next;
  };

  const dispose = (): void => {
    unsubscribe();
    runtime.dispose();
  };

  onScopeDispose(dispose);

  return {
    runtime,
    events: runtime.events,
    snapshot,
    streamSnapshot,
    spec: computed(() => snapshot.value.spec),
    state: computed(() => snapshot.value.state),
    tree: computed(() => snapshot.value.tree),
    isStreaming: computed(() => snapshot.value.isStreaming),
    fieldErrors: computed(() => snapshot.value.fieldErrors),
    violations: computed(() => snapshot.value.violations),
    rootViolation: computed(() => snapshot.value.rootViolation),
    setSpec: (nextSpec, opts) => runtime.setSpec(nextSpec, opts),
    applyPatch: (patch) => runtime.applyPatch(patch),
    applyPatches: (patches) => runtime.applyPatches(patches),
    setStreaming: (streaming) => runtime.setStreaming(streaming),
    pushChunk,
    finishStream,
    resetStream,
    getState: (pointer) => runtime.getState(pointer),
    setState: (statePath, value) => runtime.setState(statePath, value),
    dispatchAction: (binding, eventPayload) => runtime.dispatchAction(binding, eventPayload),
    validateField: (fieldKey) => runtime.validateField(fieldKey),
    validateForm: (scopeElementKey) => runtime.validateForm(scopeElementKey),
    clearFieldErrors: (fieldKey) => runtime.clearFieldErrors(fieldKey),
    dispose,
  };
}
