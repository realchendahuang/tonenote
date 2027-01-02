/**
 * Zero-framework Vanilla DOM Generative UI Renderer for Tone UI (`@tone-ui/vanilla`).
 *
 * Driven by `@tone-ui/json-render`'s zero-dependency `createToneRendererRuntime` &
 * `createToneStreamParser`, rendering real Tone CSS / DOM Contract v1 elements
 * (`.tone-*`, `data-tone-*`, `data-slot`, `data-state`, WAI-ARIA) with:
 * - Keyed incremental DOM reconciliation by `instanceKey` (preserves input focus/caret)
 * - Zero `innerHTML` (100% DOM API + `textContent`) and zero hardcoded `#hex` colors
 * - Two-way form bindings (`$bindState`) + inline `.tone-field-error` validation display
 * - `$repeat` expansion, `Tabs` `slot` routing, streaming zero-flash unarrived child skipping
 * - Strict URL allowlist (`isSafeCatalogUrl`), prototype pollution protection, and
 *   fail-closed `destructive` human approval gate
 */

import {
  createToneRendererRuntime,
  createToneStreamParser,
  findForbiddenPropViolation,
  isForbiddenObjectKey,
  isPlainObject,
  isSafeCatalogUrl,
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
  type ToneStateChange,
  type ToneStreamFormat,
  type ToneStreamParser,
  type ToneStreamSnapshot,
  type ToneValidationViolation,
} from "@tone-ui/json-render/core";
import { TONE_UI_VERSION } from "@tonenote/core";
import { triggerToneSound } from "@tonenote/core/sound";

// ── Built-In Zero-Dependency Tone GenUI Catalog Fallback ────────────────────

export const TONE_VANILLA_STANDARD_COMPONENTS: readonly string[] = [
  // layout (6)
  "Card",
  "Stack",
  "Text",
  "Label",
  "Separator",
  "Collapsible",
  // feedback (10)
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
  // input (10)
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
  // navigation (3)
  "Tabs",
  "Accordion",
  "Breadcrumb",
  // data (6)
  "KpiCard",
  "DataTable",
  "VirtualDataGrid",
  "CodeBlock",
  "Markdown",
  "Timeline",
  // charts (11)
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
  // overlay (5)
  "Dialog",
  "Sheet",
  "Drawer",
  "ConfirmDialog",
  "Glass",
  // ai (9)
  "ReasoningPanel",
  "SourcesBar",
  "DiffViewer",
  "ToolTrace",
  "ToolCallCard",
  "AgentPlanCard",
  "TokenMeter",
  "ApprovalCard",
  "ContextTray",
] as const;

const BUILTIN_ACTIONS: Readonly<
  Record<string, { readonly description: string; readonly risk: ToneActionRisk }>
> = {
  setState: { description: "Updates a state path in shared GenUI state.", risk: "write" },
  toggleState: { description: "Toggles a boolean state path.", risk: "write" },
  resetState: { description: "Resets state to initial snapshot.", risk: "write" },
  submitForm: { description: "Submits validated form state to host handler.", risk: "write" },
  notify: { description: "Emits a host notification.", risk: "read" },
  trackChange: { description: "Reports reactive state changes.", risk: "read" },
  navigate: { description: "Requests non-destructive navigation.", risk: "read" },
  deleteResource: { description: "Permanently deletes a remote resource.", risk: "destructive" },
};

export interface ToneVanillaCatalogOptions {
  readonly extraComponents?: readonly string[];
  readonly extraActions?: Readonly<
    Record<string, { readonly description: string; readonly risk?: ToneActionRisk }>
  >;
}

/**
 * Zero-dependency `ToneCatalogLike` covering all 59 standard Tone GenUI components
 * and 8 standard actions (including `deleteResource: "destructive"`), enforcing
 * strict component allowlists, forbidden props, and URL safety without requiring Zod.
 */
export function createToneVanillaCatalog(options?: ToneVanillaCatalogOptions): ToneCatalogLike {
  const allowedComponents = new Set<string>([
    ...TONE_VANILLA_STANDARD_COMPONENTS,
    ...(options?.extraComponents ?? []),
  ]);
  const actions: Record<string, { readonly description: string; readonly risk: ToneActionRisk }> = {
    ...BUILTIN_ACTIONS,
  };
  if (options?.extraActions) {
    for (const [key, def] of Object.entries(options.extraActions)) {
      if (isForbiddenObjectKey(key)) continue;
      actions[key] = {
        description: def.description,
        risk: def.risk ?? "write",
      };
    }
  }

  const catalog: ToneCatalogLike = {
    name: "Tone Vanilla GenUI Catalog",
    version: TONE_UI_VERSION,
    actions,
    hasComponent: (name) => allowedComponents.has(name),
    hasAction: (name) => Object.hasOwn(actions, name),
    getActionRisk: (name) => (Object.hasOwn(actions, name) ? actions[name]?.risk : undefined),
    validateProps: (componentType, props) => {
      if (!allowedComponents.has(componentType)) {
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
        return {
          ok: false,
          code: "FORBIDDEN_PROP",
          message: forbidden,
          issues: [forbidden],
        };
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
        return {
          ok: false,
          code: "FORBIDDEN_PROP",
          message: forbidden,
          issues: [forbidden],
        };
      }
      return { ok: true, data: params };
    },
    validateSpec: (spec) => validateToneSpecDocument(spec, catalog),
  };

  return catalog;
}

// ── Public Contracts ────────────────────────────────────────────────────────

export interface ToneVanillaNodeRenderContext {
  readonly doc: Document;
  readonly node: ToneResolvedNode;
  readonly renderChild: (child: ToneResolvedNode) => HTMLElement;
  readonly onCleanup: (fn: () => void) => void;
}

export type ToneVanillaComponentRenderer = (ctx: ToneVanillaNodeRenderContext) => HTMLElement;

export interface MountToneSpecOptions {
  readonly spec?: ToneSpec;
  readonly catalog?: ToneCatalogLike;
  readonly initialState?: Readonly<Record<string, unknown>>;
  readonly isStreaming?: boolean;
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
  readonly customRenderers?: Readonly<Record<string, ToneVanillaComponentRenderer>>;
}

export interface ToneVanillaGenUIHandle {
  updateSpec: (nextSpec: ToneSpec, options?: { readonly isStreaming?: boolean }) => void;
  pushChunk: (chunk: string) => ToneStreamSnapshot;
  finishStream: () => ToneStreamSnapshot;
  setStreaming: (isStreaming: boolean) => void;
  getState: (pointer?: string) => unknown;
  setState: (statePath: string, value: unknown) => void;
  dispatchAction: (binding: ActionBinding, eventPayload?: Record<string, unknown>) => Promise<void>;
  validateForm: (scopeElementKey?: string) => ToneFormValidationResult;
  validateField: (fieldKey: string) => ToneFieldValidationResult;
  getSnapshot: () => ToneRendererRuntimeSnapshot;
  readonly runtime: ToneRendererRuntime;
  readonly events: ToneGenUIEventBus;
  destroy: () => void;
}

// ── Internal DOM Helpers ────────────────────────────────────────────────────

const SVG_NS = "http://www.w3.org/2000/svg";

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  return fallback;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asBoolean(value: unknown, fallback = false): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function asArray<T = Record<string, unknown>>(value: unknown): readonly T[] {
  return Array.isArray(value) ? (value as readonly T[]) : [];
}

function resolveFieldErrorText(node: ToneResolvedNode): string | undefined {
  if (node.validationError) return node.validationError;
  if (typeof node.props.error === "string" && node.props.error.length > 0) return node.props.error;
  return undefined;
}

function isFieldInvalid(node: ToneResolvedNode): boolean {
  return (
    Boolean(node.validationError) ||
    node.props.error === true ||
    typeof node.props.error === "string"
  );
}

function setOrRemoveAttr(el: Element, name: string, value: string | undefined | null): void {
  if (value === undefined || value === null || value === "") {
    el.removeAttribute(name);
  } else {
    el.setAttribute(name, value);
  }
}

function createSvgElement(
  doc: Document,
  tag: string,
  attrs: Record<string, string | number>
): SVGElement {
  const el = doc.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function createCloseSvg(doc: Document): SVGElement {
  const svg = createSvgElement(doc, "svg", {
    width: 14,
    height: 14,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": "1.5",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true",
  });
  svg.appendChild(createSvgElement(doc, "path", { d: "M18 6 6 18" }));
  svg.appendChild(createSvgElement(doc, "path", { d: "m6 6 12 12" }));
  return svg;
}

function reconcileChildren(parent: HTMLElement, desired: readonly HTMLElement[]): void {
  const desiredSet = new Set<Node>(desired);
  // Remove stale element children not in desired
  for (const existing of Array.from(parent.childNodes)) {
    if (!desiredSet.has(existing)) {
      parent.removeChild(existing);
    }
  }
  // Insert/reorder desired children cleanly without detaching already-in-place nodes
  for (let i = 0; i < desired.length; i += 1) {
    const target = desired[i]!;
    const current = parent.childNodes[i];
    if (current !== target) {
      parent.insertBefore(target, current ?? null);
    }
  }
}

function createBlockedElement(doc: Document, node: ToneResolvedNode): HTMLElement {
  const box = doc.createElement("div");
  box.className = "tone-alert tone-alert-surface";
  box.setAttribute("role", "alert");
  box.setAttribute("data-tone", "destructive");
  box.setAttribute("data-tone-genui-blocked", node.blocked?.code ?? "BLOCKED");
  box.setAttribute("data-spec-key", node.elementKey);

  const title = doc.createElement("div");
  title.className = "tone-alert-title";
  title.textContent = `Blocked (${node.blocked?.code ?? "VALIDATION_ERROR"})`;
  box.appendChild(title);

  const body = doc.createElement("div");
  body.className = "tone-alert-body";
  body.textContent = node.blocked?.message ?? "Element blocked by Tone GenUI policy.";
  box.appendChild(body);
  return box;
}

// ── Keyed Node Mounting & Patching ──────────────────────────────────────────

interface MountedNodeRecord {
  readonly type: string;
  readonly el: HTMLElement;
  nodeRef: ToneResolvedNode;
  patch: (
    nextNode: ToneResolvedNode,
    renderChild: (child: ToneResolvedNode) => HTMLElement
  ) => void;
  readonly cleanups: Array<() => void>;
}

const STACK_GAP_VAR: Record<string, string> = {
  xs: "var(--tone-space-1-5, 0.375rem)",
  sm: "var(--tone-space-2-5, 0.625rem)",
  md: "var(--tone-space-4, 1rem)",
  lg: "var(--tone-space-6, 1.5rem)",
};

const STACK_ALIGN_CSS: Record<string, string> = {
  start: "flex-start",
  center: "center",
  end: "flex-end",
  stretch: "stretch",
};

const STACK_JUSTIFY_CSS: Record<string, string> = {
  start: "flex-start",
  between: "space-between",
  end: "flex-end",
};

function createMountedRecord(
  doc: Document,
  initialNode: ToneResolvedNode,
  customRenderers: Readonly<Record<string, ToneVanillaComponentRenderer>> | undefined
): MountedNodeRecord {
  const cleanups: Array<() => void> = [];
  const onCleanup = (fn: () => void) => cleanups.push(fn);

  // Blocked security/validation node
  if (initialNode.blocked) {
    const el = createBlockedElement(doc, initialNode);
    return {
      type: "__blocked__",
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        const body = el.querySelector<HTMLElement>(".tone-alert-body");
        if (body) body.textContent = nextNode.blocked?.message ?? "Element blocked.";
      },
      cleanups,
    };
  }

  // Custom renderer override
  if (customRenderers && Object.hasOwn(customRenderers, initialNode.type)) {
    const renderer = customRenderers[initialNode.type]!;
    const wrapper = doc.createElement("div");
    wrapper.setAttribute("data-spec-key", initialNode.elementKey);
    wrapper.setAttribute("data-tone-custom", initialNode.type);
    const drainCleanups = () => {
      while (cleanups.length > 0) {
        const fn = cleanups.pop()!;
        fn();
      }
    };
    const rec: MountedNodeRecord = {
      type: initialNode.type,
      el: wrapper,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        drainCleanups();
        rec.nodeRef = nextNode;
        const rendered = renderer({ doc, node: nextNode, renderChild, onCleanup });
        reconcileChildren(wrapper, [rendered]);
      },
      cleanups,
    };
    return rec;
  }

  const type = initialNode.type;

  // ── 1. Input (focus-preserving keyed reconciliation) ────────────────────
  if (type === "Input") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const labelEl = doc.createElement("label");
    labelEl.className = "tone-label";
    const inputId = `tone-genui-input-${initialNode.instanceKey.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    labelEl.htmlFor = inputId;

    const inputEl = doc.createElement("input");
    inputEl.id = inputId;
    inputEl.className = "tone-input";
    inputEl.setAttribute("data-slot", "input");

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const label = asString(p.label);
        if (label) {
          labelEl.textContent = label;
          if (!labelEl.parentNode) field.insertBefore(labelEl, inputEl);
        } else if (labelEl.parentNode) {
          labelEl.remove();
        }

        const nextType = asString(p.type, "text");
        if (inputEl.type !== nextType) inputEl.type = nextType;
        inputEl.placeholder = asString(p.placeholder);
        inputEl.disabled = asBoolean(p.disabled);
        if (typeof p.name === "string") inputEl.name = p.name;
        setOrRemoveAttr(
          inputEl,
          "aria-label",
          typeof p.ariaLabel === "string" ? p.ariaLabel : undefined
        );
        setOrRemoveAttr(inputEl, "data-size", asString(p.size, "md"));

        const nextVal = p.value === undefined || p.value === null ? "" : asString(p.value);
        if (inputEl.value !== nextVal) {
          inputEl.value = nextVal;
        }

        const errText = resolveFieldErrorText(nextNode);
        const invalid = isFieldInvalid(nextNode);
        setOrRemoveAttr(field, "data-invalid", invalid ? "true" : undefined);
        setOrRemoveAttr(inputEl, "data-invalid", invalid ? "true" : undefined);
        setOrRemoveAttr(inputEl, "aria-invalid", invalid ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const onInput = () => {
      const nextVal = inputEl.value;
      rec.nodeRef.bindings.value?.(nextVal);
      void rec.nodeRef.emit("change", { value: nextVal });
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" && !e.isComposing && e.keyCode !== 229) {
        void rec.nodeRef.emit("submit", { value: inputEl.value });
      }
    };
    inputEl.addEventListener("input", onInput);
    inputEl.addEventListener("keydown", onKeyDown);
    onCleanup(() => {
      inputEl.removeEventListener("input", onInput);
      inputEl.removeEventListener("keydown", onKeyDown);
    });

    field.appendChild(inputEl);
    return rec;
  }

  // ── 2. Textarea (focus-preserving keyed reconciliation) ─────────────────
  if (type === "Textarea") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const labelEl = doc.createElement("label");
    labelEl.className = "tone-label";
    const taId = `tone-genui-ta-${initialNode.instanceKey.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    labelEl.htmlFor = taId;

    const taEl = doc.createElement("textarea");
    taEl.id = taId;
    taEl.className = "tone-textarea";
    taEl.setAttribute("data-slot", "textarea");

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const label = asString(p.label);
        if (label) {
          labelEl.textContent = label;
          if (!labelEl.parentNode) field.insertBefore(labelEl, taEl);
        } else if (labelEl.parentNode) {
          labelEl.remove();
        }
        taEl.placeholder = asString(p.placeholder);
        taEl.rows = asNumber(p.rows, 3);
        taEl.disabled = asBoolean(p.disabled);
        if (typeof p.maxLength === "number") taEl.maxLength = p.maxLength;
        const nextVal = p.value === undefined || p.value === null ? "" : asString(p.value);
        if (taEl.value !== nextVal) taEl.value = nextVal;

        const errText = resolveFieldErrorText(nextNode);
        const invalid = isFieldInvalid(nextNode);
        setOrRemoveAttr(field, "data-invalid", invalid ? "true" : undefined);
        setOrRemoveAttr(taEl, "data-invalid", invalid ? "true" : undefined);
        setOrRemoveAttr(taEl, "aria-invalid", invalid ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const onInput = () => {
      rec.nodeRef.bindings.value?.(taEl.value);
      void rec.nodeRef.emit("change", { value: taEl.value });
    };
    taEl.addEventListener("input", onInput);
    onCleanup(() => taEl.removeEventListener("input", onInput));

    field.appendChild(taEl);
    return rec;
  }

  // ── 3. Select (focus-preserving native select with Tone contract) ───────
  if (type === "Select") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const labelEl = doc.createElement("label");
    labelEl.className = "tone-label";
    const selId = `tone-genui-sel-${initialNode.instanceKey.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    labelEl.htmlFor = selId;

    const selectEl = doc.createElement("select");
    selectEl.id = selId;
    selectEl.className = "tone-select-trigger tone-input";
    selectEl.setAttribute("data-slot", "select");

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    let lastOptSig = "";

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const label = asString(p.label);
        if (label) {
          labelEl.textContent = label;
          if (!labelEl.parentNode) field.insertBefore(labelEl, selectEl);
        } else if (labelEl.parentNode) {
          labelEl.remove();
        }

        selectEl.disabled = asBoolean(p.disabled);
        setOrRemoveAttr(
          selectEl,
          "aria-label",
          typeof p.ariaLabel === "string" ? p.ariaLabel : undefined
        );

        const opts = asArray<{ value: string; label: string; disabled?: boolean }>(p.options);
        const placeholder = asString(p.placeholder);
        const optSig = JSON.stringify({ placeholder, opts });
        if (optSig !== lastOptSig) {
          lastOptSig = optSig;
          selectEl.textContent = "";
          if (placeholder) {
            const ph = doc.createElement("option");
            ph.value = "";
            ph.textContent = placeholder;
            ph.disabled = true;
            selectEl.appendChild(ph);
          }
          for (const opt of opts) {
            const optEl = doc.createElement("option");
            optEl.value = asString(opt.value);
            optEl.textContent = asString(opt.label, asString(opt.value));
            optEl.disabled = Boolean(opt.disabled);
            selectEl.appendChild(optEl);
          }
        }

        const nextVal = asString(p.value);
        if (selectEl.value !== nextVal) {
          selectEl.value = nextVal;
        }

        const errText = resolveFieldErrorText(nextNode);
        const invalid = isFieldInvalid(nextNode);
        setOrRemoveAttr(field, "data-invalid", invalid ? "true" : undefined);
        setOrRemoveAttr(selectEl, "aria-invalid", invalid ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const onChange = () => {
      rec.nodeRef.bindings.value?.(selectEl.value);
      void rec.nodeRef.emit("change", { value: selectEl.value });
    };
    selectEl.addEventListener("change", onChange);
    onCleanup(() => selectEl.removeEventListener("change", onChange));

    field.appendChild(selectEl);
    return rec;
  }

  // ── 4. Switch ───────────────────────────────────────────────────────────
  if (type === "Switch") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "switch-field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const row = doc.createElement("div");
    row.style.display = "inline-flex";
    row.style.alignItems = "center";
    row.style.gap = "var(--tone-space-2, 0.5rem)";

    const switchId = `tone-genui-switch-${initialNode.instanceKey.replace(/[^a-zA-Z0-9_-]/g, "_")}`;
    const btn = doc.createElement("button");
    btn.type = "button";
    btn.id = switchId;
    btn.className = "tone-switch";
    btn.setAttribute("role", "switch");
    btn.setAttribute("data-tone-switch", "");

    const thumb = doc.createElement("span");
    thumb.className = "tone-switch-thumb";
    btn.appendChild(thumb);

    const labelSpan = doc.createElement("label");
    labelSpan.className = "tone-label";
    labelSpan.htmlFor = btn.id;
    labelSpan.style.cursor = "pointer";

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    row.appendChild(btn);
    row.appendChild(labelSpan);
    field.appendChild(row);

    let localChecked = asBoolean(initialNode.props.checked);

    const syncVisual = () => {
      btn.setAttribute("aria-checked", localChecked ? "true" : "false");
      btn.setAttribute("data-state", localChecked ? "checked" : "unchecked");
    };

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        if (typeof p.checked === "boolean") localChecked = p.checked;
        btn.disabled = asBoolean(p.disabled);
        setOrRemoveAttr(btn, "data-tone", asString(p.tone, "accent"));
        setOrRemoveAttr(
          btn,
          "aria-label",
          typeof p.ariaLabel === "string" ? p.ariaLabel : asString(p.label) || undefined
        );
        syncVisual();
        labelSpan.textContent = asString(p.label);
        labelSpan.hidden = !p.label;

        const errText = resolveFieldErrorText(nextNode);
        setOrRemoveAttr(field, "data-invalid", isFieldInvalid(nextNode) ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const toggle = () => {
      if (btn.disabled) return;
      const next = !localChecked;
      localChecked = next;
      syncVisual();
      triggerToneSound(next ? "toggle-on" : "toggle-off");
      rec.nodeRef.bindings.checked?.(next);
      void rec.nodeRef.emit("change", { checked: next });
    };
    btn.addEventListener("click", toggle);
    onCleanup(() => btn.removeEventListener("click", toggle));

    return rec;
  }

  // ── 5. Checkbox ─────────────────────────────────────────────────────────
  if (type === "Checkbox") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "checkbox-field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const wrap = doc.createElement("div");
    wrap.className = "tone-checkbox";

    const box = doc.createElement("button");
    box.type = "button";
    box.className = "tone-checkbox-box";
    box.setAttribute("role", "checkbox");
    box.setAttribute("data-tone-checkbox", "");

    const labelSpan = doc.createElement("span");
    labelSpan.className = "tone-label";

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    wrap.appendChild(box);
    wrap.appendChild(labelSpan);
    field.appendChild(wrap);

    let localChecked: boolean | "indeterminate" =
      initialNode.props.checked === "indeterminate"
        ? "indeterminate"
        : asBoolean(initialNode.props.checked);

    const syncVisual = () => {
      const aria = localChecked === "indeterminate" ? "mixed" : localChecked ? "true" : "false";
      const state =
        localChecked === "indeterminate" ? "indeterminate" : localChecked ? "checked" : "unchecked";
      box.setAttribute("aria-checked", aria);
      box.setAttribute("data-state", state);
    };

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        if (p.checked === "indeterminate" || typeof p.checked === "boolean") {
          localChecked = p.checked;
        }
        box.disabled = asBoolean(p.disabled);
        setOrRemoveAttr(
          box,
          "aria-label",
          typeof p.ariaLabel === "string" ? p.ariaLabel : asString(p.label) || undefined
        );
        syncVisual();
        labelSpan.textContent = asString(p.label);
        labelSpan.hidden = !p.label;

        const errText = resolveFieldErrorText(nextNode);
        setOrRemoveAttr(field, "data-invalid", isFieldInvalid(nextNode) ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const toggle = () => {
      if (box.disabled) return;
      const next = localChecked !== true;
      localChecked = next;
      syncVisual();
      triggerToneSound(next ? "toggle-on" : "toggle-off");
      rec.nodeRef.bindings.checked?.(next);
      void rec.nodeRef.emit("change", { checked: next });
    };
    box.addEventListener("click", toggle);
    onCleanup(() => box.removeEventListener("click", toggle));

    return rec;
  }

  // ── 6. Slider ───────────────────────────────────────────────────────────
  if (type === "Slider") {
    const field = doc.createElement("div");
    field.className = "tone-field";
    field.setAttribute("data-slot", "slider-field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const header = doc.createElement("div");
    header.style.display = "flex";
    header.style.justifyContent = "space-between";
    header.style.alignItems = "center";

    const labelEl = doc.createElement("span");
    labelEl.className = "tone-label";
    const valueEl = doc.createElement("span");
    valueEl.style.fontVariantNumeric = "tabular-nums";
    valueEl.style.color = "var(--tone-ink-secondary)";
    header.appendChild(labelEl);
    header.appendChild(valueEl);

    const sliderWrap = doc.createElement("div");
    sliderWrap.className = "tone-slider";
    const rangeInput = doc.createElement("input");
    rangeInput.type = "range";
    rangeInput.className = "tone-slider-input";
    sliderWrap.appendChild(rangeInput);

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    field.appendChild(header);
    field.appendChild(sliderWrap);

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const min = asNumber(p.min, 0);
        const max = asNumber(p.max, 100);
        const step = asNumber(p.step, 1);
        const rawVal = Array.isArray(p.value) ? asNumber(p.value[0], min) : asNumber(p.value, min);

        labelEl.textContent = asString(p.label);
        valueEl.textContent = p.showValue ? String(rawVal) : "";
        header.hidden = !p.label && !p.showValue;

        rangeInput.min = String(min);
        rangeInput.max = String(max);
        rangeInput.step = String(step);
        rangeInput.disabled = asBoolean(p.disabled);
        setOrRemoveAttr(
          rangeInput,
          "aria-label",
          asString(p.ariaLabel, asString(p.label, "Slider"))
        );
        rangeInput.setAttribute("aria-valuenow", String(rawVal));
        if (Number(rangeInput.value) !== rawVal) {
          rangeInput.value = String(rawVal);
        }

        const errText = resolveFieldErrorText(nextNode);
        setOrRemoveAttr(field, "data-invalid", isFieldInvalid(nextNode) ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const onInput = () => {
      const next = Number(rangeInput.value);
      rangeInput.setAttribute("aria-valuenow", String(next));
      rec.nodeRef.bindings.value?.(next);
      void rec.nodeRef.emit("change", { value: next });
    };
    rangeInput.addEventListener("input", onInput);
    onCleanup(() => rangeInput.removeEventListener("input", onInput));

    return rec;
  }

  // ── 6b. ColorPicker ─────────────────────────────────────────────────────
  if (type === "ColorPicker") {
    const field = doc.createElement("div");
    field.className = "tone-field tone-color-picker";
    field.setAttribute("data-slot", "color-picker-field");
    field.setAttribute("data-spec-key", initialNode.elementKey);

    const labelEl = doc.createElement("label");
    labelEl.className = "tone-label";

    const row = doc.createElement("div");
    row.className = "tone-color-picker-input-row";

    const swatchWrap = doc.createElement("span");
    swatchWrap.className = "tone-color-picker-chip";
    swatchWrap.setAttribute("aria-hidden", "true");
    const swatchFill = doc.createElement("span");
    swatchFill.className = "tone-color-picker-chip-fill";
    swatchWrap.appendChild(swatchFill);

    const textInput = doc.createElement("input");
    textInput.type = "text";
    textInput.className = "tone-color-picker-input";

    row.appendChild(swatchWrap);
    row.appendChild(textInput);
    field.appendChild(row);

    const errorEl = doc.createElement("p");
    errorEl.className = "tone-field-error";
    errorEl.setAttribute("role", "alert");

    const rec: MountedNodeRecord = {
      type,
      el: field,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const labelText = asString(p.label);
        if (labelText) {
          labelEl.textContent = labelText;
          if (!labelEl.parentNode) field.insertBefore(labelEl, row);
        } else if (labelEl.parentNode) {
          labelEl.remove();
        }
        const rawVal = asString(p.value, asString(p.defaultValue, "#0B7FFF"));
        if (textInput.value !== rawVal) {
          textInput.value = rawVal;
        }
        swatchFill.style.backgroundColor = rawVal;
        textInput.disabled = asBoolean(p.disabled);
        setOrRemoveAttr(textInput, "aria-label", asString(p.ariaLabel, labelText || "ColorPicker"));
        const errText = resolveFieldErrorText(nextNode);
        setOrRemoveAttr(field, "data-invalid", isFieldInvalid(nextNode) ? "true" : undefined);
        if (errText) {
          errorEl.textContent = errText;
          if (!errorEl.parentNode) field.appendChild(errorEl);
        } else if (errorEl.parentNode) {
          errorEl.remove();
        }
      },
      cleanups,
    };

    const onInput = () => {
      const next = textInput.value;
      swatchFill.style.backgroundColor = next;
      rec.nodeRef.bindings.value?.(next);
      void rec.nodeRef.emit("change", { value: next });
    };
    textInput.addEventListener("input", onInput);
    onCleanup(() => textInput.removeEventListener("input", onInput));

    return rec;
  }

  // ── 7. Form ─────────────────────────────────────────────────────────────
  if (type === "Form") {
    const formEl = doc.createElement("form");
    formEl.className = "tone-form";
    formEl.setAttribute("data-slot", "form");
    formEl.setAttribute("data-spec-key", initialNode.elementKey);
    formEl.noValidate = true;

    const rec: MountedNodeRecord = {
      type,
      el: formEl,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        setOrRemoveAttr(
          formEl,
          "data-form-id",
          asString(nextNode.props.id ?? nextNode.props.formId) || undefined
        );
        reconcileChildren(
          formEl,
          nextNode.children.map((child) => renderChild(child))
        );
      },
      cleanups,
    };

    const onSubmit = (e: Event) => {
      e.preventDefault();
      const formId = asString(
        rec.nodeRef.props.id ?? rec.nodeRef.props.formId,
        rec.nodeRef.elementKey
      );
      void rec.nodeRef.emit("submit", { formId });
    };
    formEl.addEventListener("submit", onSubmit);
    onCleanup(() => formEl.removeEventListener("submit", onSubmit));

    return rec;
  }

  // ── 8. Button ───────────────────────────────────────────────────────────
  if (type === "Button") {
    const btn = doc.createElement("button");
    btn.className = "tone-btn tone-pressable";
    btn.setAttribute("data-slot", "button");
    btn.setAttribute("data-spec-key", initialNode.elementKey);

    const rec: MountedNodeRecord = {
      type,
      el: btn,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const btnType = p.type === "submit" || p.type === "reset" ? p.type : "button";
        btn.type = btnType;
        btn.setAttribute("data-variant", asString(p.variant, "primary"));
        btn.setAttribute("data-size", asString(p.size, "md"));
        const loading = asBoolean(p.loading);
        btn.disabled = asBoolean(p.disabled) || loading;
        setOrRemoveAttr(btn, "data-loading", loading ? "true" : undefined);
        setOrRemoveAttr(btn, "aria-busy", loading ? "true" : undefined);
        btn.textContent = asString(p.label, "Button");
      },
      cleanups,
    };

    const onClick = () => {
      if (btn.disabled) return;
      triggerToneSound("tick");
      void rec.nodeRef.emit("press");
    };
    btn.addEventListener("click", onClick);
    onCleanup(() => btn.removeEventListener("click", onClick));

    return rec;
  }

  // ── 9. Card ─────────────────────────────────────────────────────────────
  if (type === "Card") {
    const card = doc.createElement("div");
    card.setAttribute("data-slot", "card");
    card.setAttribute("data-spec-key", initialNode.elementKey);

    const header = doc.createElement("div");
    header.className = "tone-card-header";
    const titleEl = doc.createElement("div");
    titleEl.className = "tone-card-title";
    const descEl = doc.createElement("div");
    descEl.className = "tone-card-description";

    const body = doc.createElement("div");
    body.className = "tone-card-body";
    card.appendChild(body);

    const rec: MountedNodeRecord = {
      type,
      el: card,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const variant = asString(p.variant, "default");
        card.className = variant === "subtle" ? "tone-card tone-card-subtle" : "tone-card";
        card.setAttribute("data-variant", variant);
        card.setAttribute("data-radius", asString(p.radius, "lg"));
        setOrRemoveAttr(card, "data-interactive", asBoolean(p.interactive) ? "true" : undefined);

        const title = asString(p.title);
        const description = asString(p.description);
        if (title || description) {
          header.textContent = "";
          if (title) {
            titleEl.textContent = title;
            header.appendChild(titleEl);
          }
          if (description) {
            descEl.textContent = description;
            header.appendChild(descEl);
          }
          if (!header.parentNode) card.insertBefore(header, body);
        } else if (header.parentNode) {
          header.remove();
        }

        reconcileChildren(
          body,
          nextNode.children.map((child) => renderChild(child))
        );
      },
      cleanups,
    };

    return rec;
  }

  // ── 10. Stack ───────────────────────────────────────────────────────────
  if (type === "Stack") {
    const el = doc.createElement("div");
    el.className = "tone-stack";
    el.setAttribute("data-slot", "tone-stack");
    el.setAttribute("data-spec-key", initialNode.elementKey);

    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const dir = p.direction === "horizontal" ? "horizontal" : "vertical";
        const gap = asString(p.gap, "md");
        const align = asString(p.align, dir === "horizontal" ? "center" : "stretch");
        const justify = asString(p.justify, "start");

        el.setAttribute("data-direction", dir);
        el.setAttribute("data-gap", gap);
        el.style.display = "flex";
        el.style.flexDirection = dir === "horizontal" ? "row" : "column";
        el.style.gap = STACK_GAP_VAR[gap] ?? STACK_GAP_VAR.md!;
        el.style.alignItems = STACK_ALIGN_CSS[align] ?? "stretch";
        el.style.justifyContent = STACK_JUSTIFY_CSS[justify] ?? "flex-start";
        el.style.flexWrap = asBoolean(p.wrap) ? "wrap" : "nowrap";
        el.style.minWidth = "0";

        reconcileChildren(
          el,
          nextNode.children.map((child) => renderChild(child))
        );
      },
      cleanups,
    };
    return rec;
  }

  // ── 11. Text ────────────────────────────────────────────────────────────
  if (type === "Text") {
    const tagRaw = initialNode.props.as;
    const tag =
      tagRaw === "span" || tagRaw === "h2" || tagRaw === "h3" || tagRaw === "p" ? tagRaw : "p";
    const el = doc.createElement(tag);
    el.className = "tone-text";
    el.setAttribute("data-slot", "tone-text");
    el.setAttribute("data-spec-key", initialNode.elementKey);

    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const variant = asString(p.variant, "body");
        el.setAttribute("data-variant", variant);
        el.textContent = asString(p.content);
        el.style.fontFamily =
          variant === "mono" ? "var(--tone-font-mono)" : "var(--tone-font-sans)";
        el.style.color =
          variant === "muted"
            ? "var(--tone-ink-muted)"
            : variant === "caption" || variant === "mono"
              ? "var(--tone-ink-secondary)"
              : "var(--tone-ink)";
      },
      cleanups,
    };
    return rec;
  }

  // ── 12. Label ───────────────────────────────────────────────────────────
  if (type === "Label") {
    const el = doc.createElement("label");
    el.className = "tone-label";
    el.setAttribute("data-slot", "label");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        setOrRemoveAttr(el, "for", typeof p.htmlFor === "string" ? p.htmlFor : undefined);
        setOrRemoveAttr(el, "data-disabled", asBoolean(p.disabled) ? "true" : undefined);
        el.textContent = asString(p.text);
        if (asBoolean(p.required)) {
          const req = doc.createElement("span");
          req.style.color = "var(--tone-danger)";
          req.textContent = " *";
          el.appendChild(req);
        }
      },
      cleanups,
    };
    return rec;
  }

  // ── 13. Separator ───────────────────────────────────────────────────────
  if (type === "Separator") {
    const el = doc.createElement("div");
    el.className = "tone-separator";
    el.setAttribute("data-slot", "separator");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const orientation = p.orientation === "vertical" ? "vertical" : "horizontal";
        el.setAttribute("data-orientation", orientation);
        el.setAttribute("role", asBoolean(p.decorative) ? "none" : "separator");
        el.setAttribute("aria-orientation", orientation);
        if (typeof p.label === "string" && p.label.length > 0) {
          el.textContent = p.label;
        } else {
          el.textContent = "";
        }
      },
      cleanups,
    };
    return rec;
  }

  // ── 14. Collapsible ─────────────────────────────────────────────────────
  if (type === "Collapsible") {
    const wrap = doc.createElement("div");
    wrap.setAttribute("data-slot", "collapsible");
    wrap.setAttribute("data-spec-key", initialNode.elementKey);

    const trigger = doc.createElement("button");
    trigger.type = "button";
    trigger.className = "tone-accordion-trigger";

    const collapse = doc.createElement("div");
    collapse.className = "tone-collapse";
    const inner = doc.createElement("div");
    inner.className = "tone-collapse-inner";
    collapse.appendChild(inner);

    wrap.appendChild(trigger);
    wrap.appendChild(collapse);

    let localOpen = asBoolean(initialNode.props.open ?? initialNode.props.defaultOpen);
    const syncOpen = () => {
      const state = localOpen ? "open" : "closed";
      wrap.setAttribute("data-state", state);
      trigger.setAttribute("aria-expanded", localOpen ? "true" : "false");
      trigger.setAttribute("data-state", state);
      collapse.setAttribute("data-state", state);
      collapse.setAttribute("data-open", localOpen ? "true" : "false");
      collapse.hidden = !localOpen;
    };

    const rec: MountedNodeRecord = {
      type,
      el: wrap,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        if (typeof p.open === "boolean") localOpen = p.open;
        trigger.textContent = asString(p.trigger, "Details");
        syncOpen();
        reconcileChildren(
          inner,
          nextNode.children.map((c) => renderChild(c))
        );
      },
      cleanups,
    };

    const onClick = () => {
      localOpen = !localOpen;
      syncOpen();
      rec.nodeRef.bindings.open?.(localOpen);
      void rec.nodeRef.emit("change", { open: localOpen });
    };
    trigger.addEventListener("click", onClick);
    onCleanup(() => trigger.removeEventListener("click", onClick));

    return rec;
  }

  // ── 15. Tabs (with declarative `slot` routing + roving keyboard nav) ────
  if (type === "Tabs") {
    const root = doc.createElement("div");
    root.className = "tone-tabs";
    root.setAttribute("data-tone-tabs", "");
    root.setAttribute("data-slot", "tabs");
    root.setAttribute("data-spec-key", initialNode.elementKey);

    const list = doc.createElement("div");
    list.className = "tone-tabs-list";
    list.setAttribute("role", "tablist");
    root.appendChild(list);

    const panelsWrap = doc.createElement("div");
    panelsWrap.className = "tone-tabs-panels";
    root.appendChild(panelsWrap);

    let localActive = asString(
      initialNode.props.value ??
        initialNode.props.defaultValue ??
        asArray<{ value: string }>(initialNode.props.items)[0]?.value
    );

    const triggerByValue = new Map<string, HTMLButtonElement>();
    const panelByValue = new Map<string, HTMLElement>();
    let currentEnabledValues: string[] = [];

    const selectTab = (val: string, moveFocus = false) => {
      localActive = val;
      rec.nodeRef.bindings.value?.(val);
      void rec.nodeRef.emit("change", { value: val });
      triggerToneSound("tick");
      // Immediate DOM sync for uncontrolled usage
      for (const [triggerVal, trigger] of triggerByValue.entries()) {
        const isAct = triggerVal === localActive;
        trigger.setAttribute("aria-selected", isAct ? "true" : "false");
        trigger.setAttribute("data-state", isAct ? "active" : "inactive");
        trigger.tabIndex = isAct ? 0 : -1;
      }
      for (const [panelVal, panelEl] of panelByValue.entries()) {
        const isAct = panelVal === localActive;
        panelEl.setAttribute("data-state", isAct ? "active" : "inactive");
        panelEl.hidden = !isAct;
      }
      if (moveFocus) {
        triggerByValue.get(val)?.focus();
      }
    };

    const rec: MountedNodeRecord = {
      type,
      el: root,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const items = asArray<{
          value: string;
          label: string;
          disabled?: boolean;
          content?: string;
        }>(p.items);
        if (typeof p.value === "string" && p.value.length > 0) {
          localActive = p.value;
        } else if (!localActive && items[0]) {
          localActive = items[0].value;
        }

        // Sync tab triggers in place to preserve keyboard focus across patches
        currentEnabledValues = items.filter((it) => !it.disabled).map((it) => it.value);
        const activeValues = new Set(items.map((it) => it.value));
        const desiredTriggers: HTMLElement[] = [];
        for (const item of items) {
          let btn = triggerByValue.get(item.value);
          if (!btn) {
            const tabValue = item.value;
            btn = doc.createElement("button");
            btn.type = "button";
            btn.role = "tab";
            btn.className = "tone-tabs-trigger";
            btn.setAttribute("data-value", tabValue);
            btn.addEventListener("click", () => {
              if (!btn!.disabled) selectTab(tabValue);
            });
            btn.addEventListener("keydown", (e: KeyboardEvent) => {
              if (e.isComposing || e.keyCode === 229) return;
              const idx = currentEnabledValues.indexOf(tabValue);
              if (idx < 0 || currentEnabledValues.length === 0) return;
              const rtl =
                Boolean(list.closest('[dir="rtl"]') ?? btn?.closest('[dir="rtl"]')) ||
                (typeof window !== "undefined" &&
                  window.getComputedStyle(list).direction === "rtl");
              let nextIdx = -1;
              if (e.key === "ArrowRight")
                nextIdx =
                  (idx + (rtl ? -1 : 1) + currentEnabledValues.length) %
                  currentEnabledValues.length;
              else if (e.key === "ArrowLeft")
                nextIdx =
                  (idx + (rtl ? 1 : -1) + currentEnabledValues.length) %
                  currentEnabledValues.length;
              else if (e.key === "ArrowDown") nextIdx = (idx + 1) % currentEnabledValues.length;
              else if (e.key === "ArrowUp")
                nextIdx = (idx - 1 + currentEnabledValues.length) % currentEnabledValues.length;
              else if (e.key === "Home") nextIdx = 0;
              else if (e.key === "End") nextIdx = currentEnabledValues.length - 1;
              if (nextIdx >= 0) {
                e.preventDefault();
                selectTab(currentEnabledValues[nextIdx]!, true);
              }
            });
            triggerByValue.set(tabValue, btn);
          }
          const isAct = item.value === localActive;
          btn.setAttribute("aria-selected", isAct ? "true" : "false");
          btn.setAttribute("data-state", isAct ? "active" : "inactive");
          btn.tabIndex = isAct ? 0 : -1;
          btn.disabled = Boolean(item.disabled);
          btn.textContent = item.label;
          desiredTriggers.push(btn);
        }
        reconcileChildren(list, desiredTriggers);
        for (const val of Array.from(triggerByValue.keys())) {
          if (!activeValues.has(val)) triggerByValue.delete(val);
        }

        // Route children by `child.slot === item.value`
        const slottedMap = new Map<string, ToneResolvedNode[]>();
        const unslotted: ToneResolvedNode[] = [];
        for (const child of nextNode.children) {
          if (child.slot) {
            const bucket = slottedMap.get(child.slot) ?? [];
            bucket.push(child);
            slottedMap.set(child.slot, bucket);
          } else {
            unslotted.push(child);
          }
        }

        const desiredPanels: HTMLElement[] = [];
        for (const item of items) {
          let panel = panelByValue.get(item.value);
          if (!panel) {
            panel = doc.createElement("div");
            panel.role = "tabpanel";
            panel.className = "tone-tabs-panel";
            panel.setAttribute("data-value", item.value);
            panelByValue.set(item.value, panel);
          }
          const isAct = item.value === localActive;
          panel.setAttribute("data-state", isAct ? "active" : "inactive");
          panel.hidden = !isAct;

          const routed = slottedMap.get(item.value) ?? [];
          const panelChildren: HTMLElement[] = [];
          if (typeof item.content === "string" && item.content.length > 0) {
            const contentP = doc.createElement("p");
            contentP.className = "tone-text";
            contentP.textContent = item.content;
            panelChildren.push(contentP);
          }
          for (const child of routed) {
            panelChildren.push(renderChild(child));
          }
          if (isAct && unslotted.length > 0 && routed.length === 0) {
            for (const child of unslotted) {
              panelChildren.push(renderChild(child));
            }
          }
          reconcileChildren(panel, panelChildren);
          desiredPanels.push(panel);
        }
        reconcileChildren(panelsWrap, desiredPanels);
        for (const val of Array.from(panelByValue.keys())) {
          if (!activeValues.has(val)) panelByValue.delete(val);
        }
      },
      cleanups,
    };
    return rec;
  }

  // ── 16. SegmentedControl ────────────────────────────────────────────────
  if (type === "SegmentedControl") {
    const root = doc.createElement("div");
    root.className = "tone-segmented";
    root.setAttribute("role", "radiogroup");
    root.setAttribute("data-slot", "segmented-control");
    root.setAttribute("data-spec-key", initialNode.elementKey);

    let localValue = asString(
      initialNode.props.value ??
        initialNode.props.defaultValue ??
        asArray<{ value: string }>(initialNode.props.options)[0]?.value
    );
    const btnByValue = new Map<string, HTMLButtonElement>();

    const syncSegmentedStates = () => {
      for (const [val, btn] of btnByValue.entries()) {
        const active = val === localValue;
        btn.setAttribute("aria-checked", active ? "true" : "false");
        btn.setAttribute("data-state", active ? "active" : "inactive");
      }
    };

    const rec: MountedNodeRecord = {
      type,
      el: root,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        setOrRemoveAttr(root, "aria-label", asString(p.ariaLabel, "Segmented control"));
        const opts = asArray<{ value: string; label: string; disabled?: boolean }>(p.options);
        if (typeof p.value === "string") localValue = p.value;

        const activeValues = new Set(opts.map((o) => o.value));
        const desiredButtons: HTMLElement[] = [];
        for (const opt of opts) {
          let btn = btnByValue.get(opt.value);
          if (!btn) {
            const optValue = opt.value;
            btn = doc.createElement("button");
            btn.type = "button";
            btn.role = "radio";
            btn.className = "tone-segmented-item tone-focus";
            btn.addEventListener("click", () => {
              if (btn!.disabled) return;
              localValue = optValue;
              syncSegmentedStates();
              triggerToneSound("tick");
              rec.nodeRef.bindings.value?.(optValue);
              void rec.nodeRef.emit("change", { value: optValue });
            });
            btnByValue.set(optValue, btn);
          }
          const active = opt.value === localValue;
          btn.setAttribute("aria-checked", active ? "true" : "false");
          btn.setAttribute("data-state", active ? "active" : "inactive");
          btn.disabled = Boolean(opt.disabled);
          btn.textContent = opt.label;
          desiredButtons.push(btn);
        }
        reconcileChildren(root, desiredButtons);
        for (const val of Array.from(btnByValue.keys())) {
          if (!activeValues.has(val)) btnByValue.delete(val);
        }
      },
      cleanups,
    };
    return rec;
  }

  // ── 17. Accordion ───────────────────────────────────────────────────────
  if (type === "Accordion") {
    const root = doc.createElement("div");
    root.className = "tone-accordion";
    root.setAttribute("data-tone-accordion", "");
    root.setAttribute("data-slot", "accordion");
    root.setAttribute("data-spec-key", initialNode.elementKey);

    let openIds = new Set<string>(
      asArray<string>(initialNode.props.value ?? initialNode.props.defaultValue)
    );
    let allowMultiple =
      initialNode.props.type === "multiple" || initialNode.props.multiple === true;
    const itemElsById = new Map<
      string,
      {
        itemEl: HTMLElement;
        trigger: HTMLButtonElement;
        collapse: HTMLElement;
        panel: HTMLElement;
      }
    >();

    const syncAccordionStates = () => {
      for (const [id, parts] of itemElsById.entries()) {
        const isOpen = openIds.has(id);
        const state = isOpen ? "open" : "closed";
        parts.itemEl.setAttribute("data-state", state);
        parts.trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        parts.trigger.setAttribute("data-state", state);
        parts.collapse.setAttribute("data-state", state);
        parts.collapse.setAttribute("data-open", isOpen ? "true" : "false");
        parts.collapse.hidden = !isOpen;
      }
    };

    const rec: MountedNodeRecord = {
      type,
      el: root,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        allowMultiple = p.type === "multiple" || p.multiple === true;
        if (Array.isArray(p.value)) openIds = new Set(p.value.map(String));

        const items = asArray<{ id?: string; value?: string; title: string; content?: string }>(
          p.items
        );
        const activeIds = new Set<string>();
        const desiredItems: HTMLElement[] = [];
        for (const item of items) {
          const id = asString(item.id ?? item.value, item.title);
          activeIds.add(id);
          let parts = itemElsById.get(id);
          if (!parts) {
            const itemEl = doc.createElement("div");
            itemEl.className = "tone-accordion-item";

            const trigger = doc.createElement("button");
            trigger.type = "button";
            trigger.className = "tone-accordion-trigger";
            trigger.addEventListener("click", () => {
              if (openIds.has(id)) {
                openIds.delete(id);
              } else {
                if (!allowMultiple) openIds.clear();
                openIds.add(id);
              }
              syncAccordionStates();
              const nextVal = Array.from(openIds);
              triggerToneSound("tick");
              rec.nodeRef.bindings.value?.(nextVal);
              void rec.nodeRef.emit("change", { value: nextVal });
            });

            const collapse = doc.createElement("div");
            collapse.className = "tone-collapse";
            const inner = doc.createElement("div");
            inner.className = "tone-collapse-inner";
            const panel = doc.createElement("div");
            panel.className = "tone-accordion-panel";
            inner.appendChild(panel);
            collapse.appendChild(inner);

            itemEl.appendChild(trigger);
            itemEl.appendChild(collapse);
            parts = { itemEl, trigger, collapse, panel };
            itemElsById.set(id, parts);
          }
          parts.trigger.textContent = item.title;
          parts.panel.textContent = asString(item.content);
          desiredItems.push(parts.itemEl);
        }
        reconcileChildren(root, desiredItems);
        for (const existingId of Array.from(itemElsById.keys())) {
          if (!activeIds.has(existingId)) itemElsById.delete(existingId);
        }
        syncAccordionStates();
      },
      cleanups,
    };
    return rec;
  }

  // ── 18. Breadcrumb (strict URL allowlist) ───────────────────────────────
  if (type === "Breadcrumb") {
    const nav = doc.createElement("nav");
    nav.className = "tone-breadcrumb";
    nav.setAttribute("data-slot", "breadcrumb");
    nav.setAttribute("data-spec-key", initialNode.elementKey);

    const rec: MountedNodeRecord = {
      type,
      el: nav,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        nav.setAttribute("aria-label", asString(p.ariaLabel, "Breadcrumb"));
        const items = asArray<{ label: string; href?: string }>(p.items);
        nav.textContent = "";
        const ol = doc.createElement("ol");
        ol.style.display = "inline-flex";
        ol.style.alignItems = "center";
        ol.style.gap = "var(--tone-space-1-5, 0.375rem)";
        ol.style.listStyle = "none";
        ol.style.padding = "0";
        ol.style.margin = "0";

        items.forEach((item, idx) => {
          const li = doc.createElement("li");
          const isLast = idx === items.length - 1;
          if (!isLast && item.href && isSafeCatalogUrl(item.href)) {
            const a = doc.createElement("a");
            a.className = "tone-focus";
            a.href = item.href;
            a.textContent = item.label;
            a.addEventListener("click", (e) => {
              e.preventDefault();
              void rec.nodeRef.emit("navigate", { to: item.href, label: item.label });
            });
            li.appendChild(a);
          } else {
            const span = doc.createElement("span");
            if (isLast) span.setAttribute("aria-current", "page");
            span.textContent = item.label;
            li.appendChild(span);
          }
          ol.appendChild(li);
          if (!isLast) {
            const sep = doc.createElement("span");
            sep.className = "tone-ink-faint";
            sep.setAttribute("aria-hidden", "true");
            sep.textContent = "/";
            ol.appendChild(sep);
          }
        });
        nav.appendChild(ol);
      },
      cleanups,
    };
    return rec;
  }

  // ── 19. Feedback: Alert / Callout / Banner ──────────────────────────────
  if (type === "Alert" || type === "Callout" || type === "Banner") {
    const el = doc.createElement("div");
    el.setAttribute("data-slot", type.toLowerCase());
    el.setAttribute("data-spec-key", initialNode.elementKey);
    let dismissed = false;

    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        el.hidden = dismissed;
        const tone = asString(p.tone, "neutral");
        el.setAttribute("data-tone", tone);
        el.className =
          type === "Alert"
            ? "tone-alert tone-alert-surface"
            : type === "Callout"
              ? "tone-callout tone-alert-surface"
              : "tone-banner";
        el.setAttribute(
          "role",
          type === "Alert" ? "alert" : type === "Callout" ? "note" : "region"
        );

        const children: HTMLElement[] = [];
        if (typeof p.title === "string" && p.title.length > 0) {
          const t = doc.createElement("div");
          t.className = type === "Callout" ? "tone-callout-title" : "tone-alert-title";
          t.textContent = p.title;
          children.push(t);
        }
        if (typeof p.message === "string" && p.message.length > 0) {
          const b = doc.createElement("div");
          b.className = type === "Callout" ? "tone-callout-body" : "tone-alert-body";
          b.textContent = p.message;
          children.push(b);
        }
        for (const c of nextNode.children) {
          children.push(renderChild(c));
        }
        if (asBoolean(p.dismissible)) {
          const closeBtn = doc.createElement("button");
          closeBtn.type = "button";
          closeBtn.className = "tone-overlay-close";
          closeBtn.setAttribute("aria-label", "Close");
          closeBtn.appendChild(createCloseSvg(doc));
          closeBtn.addEventListener("click", () => {
            dismissed = true;
            el.hidden = true;
            void rec.nodeRef.emit("dismiss");
          });
          children.push(closeBtn);
        }
        reconcileChildren(el, children);
      },
      cleanups,
    };
    return rec;
  }

  // ── 20. Badge / Progress / Meter / Skeleton / Kbd / Avatar / StatusView ─
  if (type === "Badge") {
    const el = doc.createElement("span");
    el.className = "tone-badge";
    el.setAttribute("data-slot", "badge");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    const rec: MountedNodeRecord = {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        el.setAttribute("data-tone", asString(nextNode.props.tone, "neutral"));
        el.textContent = asString(nextNode.props.label);
      },
      cleanups,
    };
    return rec;
  }

  if (type === "Progress" || type === "Meter" || type === "TokenMeter") {
    const isProgress = type === "Progress";
    const wrap = doc.createElement("div");
    wrap.className = "tone-field";
    wrap.setAttribute("data-slot", type.toLowerCase());
    wrap.setAttribute("data-spec-key", initialNode.elementKey);

    const track = doc.createElement("div");
    track.className = isProgress ? "tone-progress" : "tone-meter";
    track.setAttribute("role", isProgress ? "progressbar" : "meter");

    const bar = doc.createElement("div");
    bar.className = isProgress ? "tone-progress-bar" : "tone-meter-bar";
    track.appendChild(bar);

    const caption = doc.createElement("div");
    caption.className = "tone-label";
    wrap.appendChild(caption);
    wrap.appendChild(track);

    const rec: MountedNodeRecord = {
      type,
      el: wrap,
      nodeRef: initialNode,
      patch: (nextNode) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const min = asNumber(p.min, 0);
        const max = asNumber(p.max ?? p.limit ?? p.budget, 100);
        const val = asNumber(p.value ?? p.used ?? p.tokens, 0);
        const pct = max > min ? Math.max(0, Math.min(100, ((val - min) / (max - min)) * 100)) : 0;

        track.setAttribute("data-tone", asString(p.tone, "neutral"));
        track.setAttribute("aria-valuenow", String(val));
        track.setAttribute("aria-valuemin", String(min));
        track.setAttribute("aria-valuemax", String(max));
        bar.style.width = `${pct}%`;

        const labelText = asString(p.label);
        caption.textContent =
          type === "TokenMeter"
            ? `${labelText || "Tokens"}: ${val} / ${max}`
            : p.showValue
              ? `${labelText ? `${labelText} ` : ""}${Math.round(pct)}%`
              : labelText;
        caption.hidden = !caption.textContent;
      },
      cleanups,
    };
    return rec;
  }

  if (type === "Skeleton") {
    const el = doc.createElement("div");
    el.setAttribute("data-slot", "skeleton");
    el.setAttribute("aria-hidden", "true");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    const radiusMap: Record<string, string> = {
      sm: "var(--tone-radius-sm)",
      md: "var(--tone-radius-md)",
      lg: "var(--tone-radius-lg)",
      full: "var(--tone-radius-pill)",
    };
    return {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        const p = nextNode.props;
        const rawVariant = asString(p.variant, "default");
        const rounded = asString(p.rounded, "");
        const resolvedVariant =
          rawVariant === "text" || rawVariant === "circle" || rawVariant === "pill"
            ? rawVariant
            : rounded === "full"
              ? "pill"
              : "default";
        el.setAttribute("data-variant", resolvedVariant);

        if (resolvedVariant === "text") {
          el.className = "";
          el.style.display = "flex";
          el.style.flexDirection = "column";
          el.style.gap = "0.5rem";
          el.style.borderRadius = "";
          const count = Math.max(1, Math.min(8, Math.round(asNumber(p.lines, 3))));
          const lineRadius = rounded && radiusMap[rounded] ? radiusMap[rounded] : "";
          el.replaceChildren();
          for (let idx = 0; idx < count; idx += 1) {
            const bar = doc.createElement("div");
            bar.className = "tone-skeleton";
            if (rounded === "full") {
              bar.setAttribute("data-variant", "pill");
            }
            bar.style.setProperty("--tone-skel-delay", `${Math.min(idx, 5) * 90}ms`);
            bar.style.height = "0.875rem";
            bar.style.width = idx === count - 1 && count > 1 ? "75%" : "100%";
            if (lineRadius) {
              bar.style.borderRadius = lineRadius;
            }
            if (rounded === "full") {
              bar.style.setProperty("corner-shape", "superellipse(1.06)");
            } else {
              bar.style.removeProperty("corner-shape");
            }
            el.appendChild(bar);
          }
          return;
        }

        el.replaceChildren();
        el.className = "tone-skeleton";
        el.style.display = "";
        el.style.flexDirection = "";
        el.style.gap = "";
        if (resolvedVariant === "pill") {
          el.style.borderRadius = radiusMap.full!;
          el.style.setProperty("corner-shape", "superellipse(1.06)");
        } else if (resolvedVariant === "circle") {
          el.style.borderRadius = "";
          el.style.setProperty("corner-shape", "round");
        } else if (rounded && radiusMap[rounded]) {
          el.style.borderRadius = radiusMap[rounded];
          el.style.removeProperty("corner-shape");
        } else {
          el.style.borderRadius = "";
          el.style.removeProperty("corner-shape");
        }
      },
      cleanups,
    };
  }

  if (type === "Kbd") {
    const el = doc.createElement("kbd");
    el.className = "tone-kbd";
    el.setAttribute("data-spec-key", initialNode.elementKey);
    return {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        el.textContent = asString(nextNode.props.keys);
      },
      cleanups,
    };
  }

  if (type === "Avatar") {
    const el = doc.createElement("span");
    el.className = "tone-avatar";
    el.setAttribute("data-slot", "avatar");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    return {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode) => {
        const p = nextNode.props;
        const name = asString(p.name, "?");
        const src = typeof p.src === "string" ? p.src : "";
        el.setAttribute("data-size", asString(p.size, "md"));
        el.setAttribute("data-shape", asString(p.shape, "circle"));
        el.textContent = "";
        if (src && isSafeCatalogUrl(src)) {
          const img = doc.createElement("img");
          img.src = src;
          img.alt = name;
          img.style.width = "100%";
          img.style.height = "100%";
          img.style.objectFit = "cover";
          el.appendChild(img);
        } else {
          const initials = name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part[0]?.toUpperCase() ?? "")
            .join("");
          el.textContent = initials || "?";
        }
      },
      cleanups,
    };
  }

  // ── 21. Overlay: Dialog / Sheet / Drawer / ConfirmDialog ────────────────
  if (type === "Dialog" || type === "Sheet" || type === "Drawer" || type === "ConfirmDialog") {
    const backdrop = doc.createElement("div");
    backdrop.className = "tone-dialog-backdrop";
    backdrop.setAttribute("data-slot", type.toLowerCase());
    backdrop.setAttribute("data-spec-key", initialNode.elementKey);

    const surface = doc.createElement("div");
    surface.className =
      type === "Sheet"
        ? "tone-sheet-content"
        : type === "Drawer"
          ? "tone-drawer-content"
          : "tone-dialog-content";
    surface.setAttribute("role", "dialog");
    surface.setAttribute("aria-modal", "true");
    surface.setAttribute("data-tone-glass", "floating");
    surface.setAttribute("data-tone-glass-surface", "true");

    const titleEl = doc.createElement("h3");
    titleEl.className = "tone-dialog-title";
    const descEl = doc.createElement("p");
    descEl.className = "tone-text";
    const bodyEl = doc.createElement("div");
    bodyEl.className = "tone-card-body";
    const footerEl = doc.createElement("div");
    footerEl.className = "tone-card-footer";

    surface.appendChild(titleEl);
    surface.appendChild(descEl);
    surface.appendChild(bodyEl);
    surface.appendChild(footerEl);
    backdrop.appendChild(surface);

    const rec: MountedNodeRecord = {
      type,
      el: backdrop,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        rec.nodeRef = nextNode;
        const p = nextNode.props;
        const open = asBoolean(p.open, false);
        const state = open ? "open" : "closed";
        backdrop.hidden = !open;
        backdrop.setAttribute("data-state", state);
        surface.setAttribute("data-state", state);
        const clarity = asString(p.clarity);
        if (clarity === "clear" || clarity === "frosted" || clarity === "tinted") {
          surface.setAttribute("data-tone-glass-clarity", clarity);
        } else {
          surface.removeAttribute("data-tone-glass-clarity");
        }
        titleEl.textContent = asString(p.title);
        titleEl.hidden = !p.title;
        descEl.textContent = asString(p.description ?? p.message);
        descEl.hidden = !descEl.textContent;

        reconcileChildren(
          bodyEl,
          nextNode.children.map((c) => renderChild(c))
        );

        footerEl.textContent = "";
        if (type === "ConfirmDialog") {
          const cancelBtn = doc.createElement("button");
          cancelBtn.type = "button";
          cancelBtn.className = "tone-btn";
          cancelBtn.setAttribute("data-variant", "secondary");
          cancelBtn.textContent = asString(p.cancelLabel, "Cancel");
          cancelBtn.addEventListener("click", () => {
            rec.nodeRef.bindings.open?.(false);
            void rec.nodeRef.emit("cancel");
          });

          const confirmBtn = doc.createElement("button");
          confirmBtn.type = "button";
          confirmBtn.className = "tone-btn";
          confirmBtn.setAttribute(
            "data-variant",
            p.tone === "destructive" || p.destructive ? "destructive" : "primary"
          );
          confirmBtn.textContent = asString(p.confirmLabel, "Confirm");
          confirmBtn.addEventListener("click", () => {
            void rec.nodeRef.emit("confirm");
          });
          footerEl.appendChild(cancelBtn);
          footerEl.appendChild(confirmBtn);
          footerEl.hidden = false;
        } else {
          footerEl.hidden = true;
        }
      },
      cleanups,
    };
    return rec;
  }

  // ── 21b. Unified Pure-CSS Liquid Glass Container ────────────────────────
  if (type === "Glass") {
    const el = doc.createElement("div");
    el.setAttribute("data-slot", "glass");
    el.setAttribute("data-spec-key", initialNode.elementKey);
    el.setAttribute("data-tone-glass-surface", "true");
    return {
      type,
      el,
      nodeRef: initialNode,
      patch: (nextNode, renderChild) => {
        const p = nextNode.props;
        const tier = p.tier === "bar" ? "bar" : "floating";
        const interactive = asBoolean(p.interactive, false);
        const clarity = asString(p.clarity);
        const rounded = asString(p.rounded, "lg");
        el.className = interactive
          ? `tone-glass-${tier} tone-glass-interactive`
          : `tone-glass-${tier}`;
        el.setAttribute("data-tone-glass", tier);
        el.setAttribute("data-tone-glass-radius", rounded);
        if (clarity === "clear" || clarity === "frosted" || clarity === "tinted") {
          el.setAttribute("data-tone-glass-clarity", clarity);
        } else {
          el.removeAttribute("data-tone-glass-clarity");
        }
        reconcileChildren(
          el,
          nextNode.children.map((c) => renderChild(c))
        );
      },
      cleanups,
    };
  }

  // ── 22. Data, Charts, AI & Semantic Extended Views (Zero Hardcoded Hex) ─
  const genericContainer = doc.createElement("div");
  genericContainer.setAttribute("data-slot", type.toLowerCase());
  genericContainer.setAttribute("data-spec-key", initialNode.elementKey);

  const rec: MountedNodeRecord = {
    type,
    el: genericContainer,
    nodeRef: initialNode,
    patch: (nextNode, renderChild) => {
      rec.nodeRef = nextNode;
      renderSemanticExtendedComponent(doc, genericContainer, nextNode, renderChild);
    },
    cleanups,
  };
  return rec;
}

function renderSemanticExtendedComponent(
  doc: Document,
  el: HTMLElement,
  node: ToneResolvedNode,
  renderChild: (child: ToneResolvedNode) => HTMLElement
): void {
  const p = node.props;
  el.textContent = "";

  switch (node.type) {
    case "KpiCard": {
      el.className = "tone-card";
      const header = doc.createElement("div");
      header.className = "tone-card-header";
      header.textContent = asString(p.label ?? p.title, "Metric");
      const body = doc.createElement("div");
      body.className = "tone-card-body";
      const val = doc.createElement("div");
      val.style.fontSize = "var(--tone-text-2xl, 1.5rem)";
      val.style.fontWeight = "600";
      val.style.fontVariantNumeric = "tabular-nums";
      val.style.color = "var(--tone-ink)";
      val.textContent = asString(p.value);
      body.appendChild(val);
      if (p.delta !== undefined) {
        const delta = doc.createElement("span");
        delta.className = "tone-badge";
        delta.setAttribute("data-tone", asString(p.trendTone ?? p.tone, "neutral"));
        delta.textContent = asString(p.delta);
        body.appendChild(delta);
      }
      el.appendChild(header);
      el.appendChild(body);
      return;
    }

    case "DataTable":
    case "VirtualDataGrid": {
      el.className = "tone-scroll-area tone-scrollbar";
      const table = doc.createElement("table");
      table.className = "tone-table";
      table.style.width = "100%";
      table.style.borderCollapse = "collapse";

      const rawCols = asArray<
        string | { key?: string; id?: string; label?: string; header?: string }
      >(p.columns);
      const cols = rawCols.map((c, idx) =>
        typeof c === "string"
          ? { key: c, label: c }
          : {
              key: asString(c.key ?? c.id, String(idx)),
              label: asString(c.label ?? c.header ?? c.key, String(idx)),
            }
      );
      const rows = asArray(p.rows ?? p.data);

      const thead = doc.createElement("thead");
      const htr = doc.createElement("tr");
      for (const col of cols) {
        const th = doc.createElement("th");
        th.textContent = col.label;
        th.style.textAlign = "left";
        th.style.borderBottom = "1px solid var(--tone-border)";
        th.style.padding = "var(--tone-space-2, 0.5rem)";
        htr.appendChild(th);
      }
      thead.appendChild(htr);
      table.appendChild(thead);

      const tbody = doc.createElement("tbody");
      for (const row of rows) {
        const tr = doc.createElement("tr");
        for (const col of cols) {
          const td = doc.createElement("td");
          td.style.padding = "var(--tone-space-2, 0.5rem)";
          td.style.borderBottom = "1px solid var(--tone-border-subtle, var(--tone-border))";
          const cellVal =
            !isForbiddenObjectKey(col.key) && isPlainObject(row) && Object.hasOwn(row, col.key)
              ? row[col.key]
              : "";
          td.textContent = asString(cellVal);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      el.appendChild(table);
      return;
    }

    case "CodeBlock": {
      el.className = "tone-card tone-card-subtle";
      const pre = doc.createElement("pre");
      pre.style.fontFamily = "var(--tone-font-mono)";
      pre.style.margin = "0";
      pre.style.overflowX = "auto";
      const code = doc.createElement("code");
      code.textContent = asString(p.code ?? p.content);
      pre.appendChild(code);
      el.appendChild(pre);
      return;
    }

    case "Markdown": {
      el.className = "tone-prose";
      const lines = asString(p.content ?? p.markdown).split(/\n{2,}/);
      for (const block of lines) {
        const para = doc.createElement("p");
        para.textContent = block.trim();
        el.appendChild(para);
      }
      return;
    }

    case "SourcesBar": {
      el.className = "tone-stack";
      el.style.display = "flex";
      el.style.flexWrap = "wrap";
      el.style.gap = "var(--tone-space-1-5, 0.375rem)";
      const sources = asArray<{ title?: string; label?: string; url?: string; href?: string }>(
        p.sources ?? p.items
      );
      for (const src of sources) {
        const href = asString(src.url ?? src.href);
        const text = asString(src.title ?? src.label, href || "Source");
        if (href && isSafeCatalogUrl(href)) {
          const a = doc.createElement("a");
          a.className = "tone-badge tone-focus";
          a.href = href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = text;
          el.appendChild(a);
        } else {
          const span = doc.createElement("span");
          span.className = "tone-badge";
          span.textContent = text;
          el.appendChild(span);
        }
      }
      return;
    }

    case "ApprovalCard": {
      const riskLevel = asString(p.riskLevel ?? p.risk, "medium").toLowerCase();
      const isHighRisk =
        riskLevel === "high" || riskLevel === "critical" || riskLevel === "destructive";
      const badgeTone = isHighRisk ? "destructive" : riskLevel === "low" ? "neutral" : "warning";

      el.className = "tone-card";
      el.setAttribute("data-slot", "approval-card");
      el.setAttribute("data-risk-level", riskLevel);
      const header = doc.createElement("div");
      header.className = "tone-card-header";
      const titleEl = doc.createElement("span");
      titleEl.className = "tone-card-title";
      titleEl.textContent = asString(p.title, "Approval Required");
      const riskBadge = doc.createElement("span");
      riskBadge.className = "tone-badge";
      riskBadge.setAttribute("data-tone", badgeTone);
      riskBadge.textContent = riskLevel;
      header.appendChild(titleEl);
      header.appendChild(riskBadge);

      const body = doc.createElement("div");
      body.className = "tone-card-body";
      const summaryText = asString(p.description ?? p.summary);
      if (summaryText) {
        const desc = doc.createElement("p");
        desc.className = "tone-text";
        desc.textContent = summaryText;
        body.appendChild(desc);
      }
      const scope = asArray<string>(p.scope).filter((s) => typeof s === "string" && s.length > 0);
      if (scope.length > 0) {
        const ul = doc.createElement("ul");
        ul.setAttribute("data-slot", "approval-scope");
        for (const line of scope) {
          const li = doc.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        }
        body.appendChild(ul);
      }
      const parameters = asArray<{ key?: string; value?: string }>(p.parameters).filter(
        (entry) => isPlainObject(entry) && typeof entry.key === "string"
      );
      if (parameters.length > 0) {
        const dl = doc.createElement("dl");
        dl.setAttribute("data-slot", "approval-parameters");
        for (const param of parameters) {
          const dt = doc.createElement("dt");
          dt.className = "tone-label";
          dt.textContent = asString(param.key);
          const dd = doc.createElement("dd");
          dd.className = "tone-text";
          dd.textContent = asString(param.value);
          dl.appendChild(dt);
          dl.appendChild(dd);
        }
        body.appendChild(dl);
      }

      const footer = doc.createElement("div");
      footer.className = "tone-card-footer";
      const rejectBtn = doc.createElement("button");
      rejectBtn.type = "button";
      rejectBtn.className = "tone-btn";
      rejectBtn.setAttribute("data-variant", "secondary");
      rejectBtn.textContent = asString(p.rejectLabel, "Reject");
      rejectBtn.addEventListener("click", () => void node.emit("reject"));
      const approveBtn = doc.createElement("button");
      approveBtn.type = "button";
      approveBtn.className = "tone-btn";
      approveBtn.setAttribute("data-variant", isHighRisk ? "destructive" : "primary");
      approveBtn.textContent = asString(p.approveLabel, "Approve");
      approveBtn.addEventListener("click", () => void node.emit("approve"));
      footer.appendChild(rejectBtn);
      footer.appendChild(approveBtn);
      el.appendChild(header);
      el.appendChild(body);
      el.appendChild(footer);
      return;
    }

    case "ChartCard": {
      el.className = "tone-card";
      if (p.title) {
        const header = doc.createElement("div");
        header.className = "tone-card-header";
        header.textContent = asString(p.title);
        el.appendChild(header);
      }
      const body = doc.createElement("div");
      body.className = "tone-card-body";
      for (const c of node.children) body.appendChild(renderChild(c));
      el.appendChild(body);
      return;
    }

    case "BarChart":
    case "LineAreaChart":
    case "DonutChart":
    case "Sparkline":
    case "BreakdownBar":
    case "ComboChart":
    case "HeatmapGrid":
    case "MatrixHeatmap":
    case "FunnelChart":
    case "RadialGauge": {
      el.className = "tone-card tone-card-subtle";
      el.setAttribute("data-tone-chart", node.type);
      const title = asString(p.title ?? p.label ?? p.ariaLabel);
      if (title) {
        const h = doc.createElement("div");
        h.className = "tone-label";
        h.textContent = title;
        el.appendChild(h);
      }

      const svg = createSvgElement(doc, "svg", {
        viewBox: "0 0 240 80",
        width: "100%",
        height: "80",
        role: "img",
        "aria-label": title || node.type,
      });

      if (node.type === "RadialGauge" && typeof p.value === "number" && Number.isFinite(p.value)) {
        const min = asNumber(p.min, 0);
        const max = asNumber(p.max, 100);
        const ratio = Math.max(0, Math.min(1, (p.value - min) / Math.max(1e-6, max - min)));
        svg.appendChild(
          createSvgElement(doc, "rect", {
            x: 10,
            y: 32,
            width: 220,
            height: 16,
            rx: 8,
            fill: "var(--tone-bg-subtle, rgba(0,0,0,0.08))",
          })
        );
        svg.appendChild(
          createSvgElement(doc, "rect", {
            x: 10,
            y: 32,
            width: Math.max(4, ratio * 220),
            height: 16,
            rx: 8,
            fill: "var(--tone-accent, currentColor)",
          })
        );
        el.appendChild(svg);
        return;
      }

      let nums: number[] = [];
      const series = asArray(p.series);
      const barSeries = asArray(p.barSeries);
      const lineSeries = asArray(p.lineSeries);
      const primarySeries = series[0] ?? barSeries[0] ?? lineSeries[0];
      if (isPlainObject(primarySeries) && Array.isArray(primarySeries.data)) {
        nums = (primarySeries.data as unknown[]).map((d) =>
          typeof d === "number"
            ? Number.isFinite(d)
              ? d
              : 0
            : isPlainObject(d)
              ? asNumber(d.value ?? d.y ?? d.count, 0)
              : 0
        );
      } else {
        const data = asArray<Record<string, unknown> | number>(
          p.stages ?? p.cells ?? p.segments ?? p.data ?? p.items ?? p.values
        );
        nums = data.map((d) =>
          typeof d === "number"
            ? Number.isFinite(d)
              ? d
              : 0
            : asNumber(d.value ?? d.y ?? d.count, 0)
        );
      }
      if (nums.length === 0 && typeof p.value === "number" && Number.isFinite(p.value)) {
        nums = [p.value];
      }

      const maxVal = Math.max(1, ...nums.map((v) => Math.abs(v)));
      if (nums.length > 0) {
        const step = 220 / nums.length;
        nums.forEach((v, i) => {
          const h = Math.max(2, (Math.max(0, v) / maxVal) * 64);
          svg.appendChild(
            createSvgElement(doc, "rect", {
              x: 10 + i * step,
              y: 72 - h,
              width: Math.max(4, step - 4),
              height: h,
              rx: 2,
              fill: "var(--tone-accent, currentColor)",
            })
          );
        });
      }
      el.appendChild(svg);
      return;
    }

    default: {
      // StatusView, Timeline, ReasoningPanel, DiffViewer, ToolTrace, ToolCallCard, AgentPlanCard, ContextTray
      el.className = "tone-card";
      if (p.title) {
        const h = doc.createElement("div");
        h.className = "tone-card-header";
        h.textContent = asString(p.title);
        el.appendChild(h);
      }
      const body = doc.createElement("div");
      body.className = "tone-card-body";
      const summaryText = asString(p.description ?? p.message ?? p.summary ?? p.content);
      if (summaryText) {
        const pEl = doc.createElement("p");
        pEl.className = "tone-text";
        pEl.textContent = summaryText;
        body.appendChild(pEl);
      }
      const items = asArray<Record<string, unknown> | string>(p.items ?? p.steps ?? p.traces);
      if (items.length > 0) {
        const ul = doc.createElement("ul");
        for (const item of items) {
          const li = doc.createElement("li");
          li.textContent =
            typeof item === "string"
              ? item
              : asString(item.title ?? item.label ?? item.name ?? item.tool, "");
          ul.appendChild(li);
        }
        body.appendChild(ul);
      }
      for (const c of node.children) {
        body.appendChild(renderChild(c));
      }
      el.appendChild(body);
    }
  }
}

// ── Public Mount Entry Point ────────────────────────────────────────────────

/**
 * Mounts a zero-framework, reactive Tone GenUI surface into `container` using
 * `@tone-ui/json-render`'s Core Runtime & Stream Parser with Tone CSS / DOM Contract v1.
 */
export function mountToneSpec(
  container: HTMLElement,
  options: MountToneSpecOptions = {}
): ToneVanillaGenUIHandle {
  const doc = container.ownerDocument ?? document;
  const catalog = options.catalog ?? createToneVanillaCatalog();
  const initialSpec: ToneSpec = options.spec ?? { root: "", elements: {} };

  const runtime = createToneRendererRuntime({
    spec: initialSpec,
    catalog,
    initialState: options.initialState,
    isStreaming: options.isStreaming,
    actionHandlers: options.actionHandlers,
    functions: options.functions,
    onStateChange: options.onStateChange,
    onApprovalRequired: options.onApprovalRequired,
    allowDestructiveWithoutApproval: options.allowDestructiveWithoutApproval,
    onValidationError: options.onValidationError,
    eventBus: options.eventBus,
  });

  const streamParser: ToneStreamParser = createToneStreamParser({
    initialSpec,
    format: options.streamFormat,
    eventBus: runtime.events,
  });

  const rootHost = doc.createElement("div");
  rootHost.className = "tone-genui-surface";
  rootHost.setAttribute("data-slot", "genui-surface");
  rootHost.setAttribute("data-tone-genui", "vanilla");
  container.appendChild(rootHost);

  const mountedNodes = new Map<string, MountedNodeRecord>();
  let destroyed = false;

  const renderSnapshot = (snapshot: ToneRendererRuntimeSnapshot): void => {
    if (destroyed) return;
    rootHost.setAttribute("data-state", snapshot.isStreaming ? "streaming" : "ready");

    const seenKeys = new Set<string>();

    const renderNode = (node: ToneResolvedNode): HTMLElement => {
      const cacheKey = node.blocked ? `${node.instanceKey}::__blocked__` : node.instanceKey;
      seenKeys.add(cacheKey);
      let record = mountedNodes.get(cacheKey);
      const expectedType = node.blocked ? "__blocked__" : node.type;
      if (!record || record.type !== expectedType) {
        if (record) {
          for (const cleanup of record.cleanups) cleanup();
        }
        record = createMountedRecord(doc, node, options.customRenderers);
        mountedNodes.set(cacheKey, record);
      }
      record.patch(node, renderNode);
      return record.el;
    };

    if (snapshot.tree) {
      const rootEl = renderNode(snapshot.tree);
      reconcileChildren(rootHost, [rootEl]);
    } else if (snapshot.rootViolation && !snapshot.isStreaming) {
      const errBox = doc.createElement("div");
      errBox.className = "tone-alert tone-alert-surface";
      errBox.setAttribute("role", "alert");
      errBox.setAttribute("data-tone", "destructive");
      errBox.setAttribute("data-tone-genui-blocked", snapshot.rootViolation.code);
      errBox.textContent = snapshot.rootViolation.message;
      reconcileChildren(rootHost, [errBox]);
    } else {
      reconcileChildren(rootHost, []);
    }

    // Dispose records no longer in tree
    for (const [key, record] of Array.from(mountedNodes.entries())) {
      if (!seenKeys.has(key)) {
        for (const cleanup of record.cleanups) cleanup();
        mountedNodes.delete(key);
      }
    }
  };

  renderSnapshot(runtime.getSnapshot());
  const unsubscribe = runtime.subscribe(() => {
    renderSnapshot(runtime.getSnapshot());
  });

  return {
    updateSpec(nextSpec, opts) {
      if (destroyed) return;
      runtime.setSpec(nextSpec, opts);
    },
    pushChunk(chunk) {
      if (destroyed) return streamParser.getSnapshot();
      const snap = streamParser.push(chunk);
      runtime.setSpec(snap.spec, { isStreaming: true });
      return snap;
    },
    finishStream() {
      if (destroyed) return streamParser.getSnapshot();
      const snap = streamParser.end();
      runtime.setSpec(snap.spec, { isStreaming: false });
      return snap;
    },
    setStreaming(isStreaming) {
      if (destroyed) return;
      runtime.setStreaming(isStreaming);
    },
    getState: (pointer) => runtime.getState(pointer),
    setState: (statePath, value) => runtime.setState(statePath, value),
    dispatchAction: (binding, eventPayload) => runtime.dispatchAction(binding, eventPayload),
    validateForm: (scopeElementKey) => runtime.validateForm(scopeElementKey),
    validateField: (fieldKey) => runtime.validateField(fieldKey),
    getSnapshot: () => runtime.getSnapshot(),
    runtime,
    events: runtime.events,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      unsubscribe();
      for (const record of mountedNodes.values()) {
        for (const cleanup of record.cleanups) cleanup();
      }
      mountedNodes.clear();
      runtime.dispose();
      rootHost.remove();
    },
  };
}
