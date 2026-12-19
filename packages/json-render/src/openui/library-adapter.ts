/**
 * Layer 1 — Zero-dependency OpenUI Library Adapter for Tone UI (`TN-BRAND-111`).
 *
 * Bridges all 58 standard Tone UI React components and 37+ Vue 3 SFCs into any
 * `@openuidev/react-lang` or `@openuidev/vue-lang` library via dependency injection,
 * with zero `@openuidev/*` runtime dependencies, zero-drift schemas sourced directly
 * from `toneCatalog`, real topological `.ref` unions for container slots, and
 * strict output security hardening.
 */

import { z } from "zod";
import { toneCatalog, type ToneCatalog, type ToneComponentDefinition } from "../catalog.ts";
import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  MAX_SPEC_DEPTH,
  isInlineEventHandlerProp,
  isPlainObject,
  isSafeCatalogUrl,
  type ToneComponentCategory,
} from "../core/index.ts";
import type {
  OpenUIComponentGroup,
  OpenUIComponentPromptSpec,
  OpenUIComponentRenderProps,
  OpenUIDefinedComponent,
  OpenUIFactory,
  OpenUILibrary,
  OpenUILibraryDefinition,
  OpenUILibraryJSONSchema,
  OpenUILibrarySpec,
  OpenUIPromptOptions,
  OpenUISecurityBlockEvent,
  OpenUIStateFieldLike,
  OpenUITriggerActionFn,
  ToneOpenUILibraryManifest,
  ToneOpenUIManifestComponent,
  ToneOpenUIPositionalParam,
} from "./types.ts";

// ── Canonical 58-Component Groups & Rules (Zero-Drift with toneCatalog) ─────

export const TONE_OPENUI_GROUPS: readonly OpenUIComponentGroup[] = [
  {
    name: "Layout",
    components: ["Card", "Stack", "Text", "Label", "Separator", "Collapsible"],
    notes: [
      "- Use Card(children?, title?, description?) as the primary structured container; never apply glass blur to ordinary layout Cards.",
      "- Use Stack(children?, direction?, gap?, align?, justify?, wrap?) for horizontal/vertical rhythm instead of deeply nesting Cards.",
      "- Use Collapsible for a single disclosure section; use Accordion for multi-section FAQs.",
    ],
  },
  {
    name: "Feedback",
    components: [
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
    ],
    notes: [
      "- Follow Tone 90/9/1 color restraint: prefer neutral monochrome defaults; reserve destructive strictly for irreversible errors/actions.",
      "- Use Badge for chromeless 1.5px iconic status indicators (zero pastel pill clutter).",
      "- Use Meter for static capacity/quota gauges and Progress for ongoing async tasks.",
    ],
  },
  {
    name: "Inputs",
    components: [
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
    ],
    notes: [
      "- Place interactive inputs inside Form(children?, formId?, title?, description?, submitLabel?) when collecting structured user input.",
      "- Use SegmentedControl for 2-5 short mutually exclusive modes; use Select for 5+ predefined choices.",
      "- Use Switch for immediate binary toggles and Checkbox for form consent or checklists.",
    ],
  },
  {
    name: "Navigation",
    components: ["Tabs", "Accordion", "Breadcrumb"],
    notes: [
      "- Use Tabs(children?, items, value?, defaultValue?) to organize sibling detail panels.",
      "- Use Breadcrumb(items) exclusively with safe relative or https URLs.",
    ],
  },
  {
    name: "Data",
    components: ["KpiCard", "DataTable", "VirtualDataGrid", "CodeBlock", "Markdown", "Timeline"],
    notes: [
      "- Always pass tabular rows, columns, and timeline items as inline arrays (never split each cell into fragmented child components).",
      "- Use VirtualDataGrid for large datasets (>100 rows) and DataTable for standard summary tables.",
    ],
  },
  {
    name: "Charts",
    components: [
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
    ],
    notes: [
      "- All charts accept inline numeric data arrays; wrap charts with ChartCard(children?, title, subtitle?) for titled analytics blocks.",
      "- Use BreakdownBar for compact 1D proportional splits and RadialGauge for single-KPI completion rings.",
    ],
  },
  {
    name: "Overlays",
    components: ["Dialog", "Sheet", "Drawer", "ConfirmDialog"],
    notes: [
      "- Reserve ConfirmDialog for destructive or high-impact user confirmations.",
      "- Use Sheet for side inspection panels and Drawer for mobile-friendly bottom trays.",
    ],
  },
  {
    name: "AI",
    components: [
      "ReasoningPanel",
      "SourcesBar",
      "DiffViewer",
      "ToolTrace",
      "ToolCallCard",
      "AgentPlanCard",
      "TokenMeter",
      "ApprovalCard",
      "ContextTray",
    ],
    notes: [
      "- Use ApprovalCard for human-in-the-loop (HITL) approval gates before write/destructive tool calls.",
      "- Use SourcesBar with verified http/https citations only; unsafe schemes are blocked automatically.",
    ],
  },
];

export const TONE_OPENUI_COMPONENT_NAMES: readonly string[] = TONE_OPENUI_GROUPS.flatMap(
  (group) => group.components
);

const CANONICAL_NAME_SET: ReadonlySet<string> = new Set(TONE_OPENUI_COMPONENT_NAMES);

/**
 * Core 37+ components backed directly by Vue 3 SFCs in `@tone-ui/vue`
 * (plus thin layout/data compositions).
 */
export const TONE_OPENUI_VUE_CORE_COMPONENTS: readonly string[] = [
  // Layout (6)
  "Card",
  "Stack",
  "Text",
  "Label",
  "Separator",
  "Collapsible",
  // Feedback (10)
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
  // Inputs (10)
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
  // Navigation (3)
  "Tabs",
  "Accordion",
  "Breadcrumb",
  // Data (5)
  "KpiCard",
  "DataTable",
  "CodeBlock",
  "Markdown",
  "Timeline",
  // Overlays (4)
  "Dialog",
  "Sheet",
  "Drawer",
  "ConfirmDialog",
  // Charts & AI core (2)
  "ChartCard",
  "SourcesBar",
];

export const TONE_OPENUI_RULES: readonly string[] = [
  "Tone UI (TN-BRAND-111) aesthetic: Pure Architectural Neutral surfaces, Pure Ink Monochrome hierarchy, and 90/9/1 color restraint.",
  "Never place glass blur surfaces on ordinary layout Cards; use Card variant 'default' or 'subtle'.",
  "Never emit raw HTML tags, inline event handlers (onClick/onChange), dangerouslySetInnerHTML, or unsafe URL schemes (javascript:, data:, vbscript:).",
  "Every data table, timeline, and chart must pass inline array props (columns/rows/labels/series/segments/items) rather than fragmented per-cell nodes.",
  "Follow each component's positional parameter order strictly (containers take children first; leaf controls follow canonical toneCatalog prop order).",
  "Use ConfirmDialog or ApprovalCard before triggering destructive operations.",
];

export const TONE_OPENUI_EXAMPLES: readonly string[] = [
  `Example 1 — Analytics Overview Card:
root = Card([kpis, chartCard], "Release Health", "Last 7 days production summary")
kpis = Stack([kpi1, kpi2], "horizontal", "md")
kpi1 = KpiCard("Requests", "1.42M", null, null, null, "+8.4%", "success")
kpi2 = KpiCard("P95 Latency", "118ms", null, null, null, "-12ms", "success")
chartCard = ChartCard([bar], "Daily Throughput", "Successful requests (K)")
bar = BarChart(["Mon", "Tue", "Wed"], [{ id: "req", label: "Requests", data: [180, 210, 245] }])`,

  `Example 2 — Interactive Form with Controls:
root = Card([form], "Deployment Settings", "Configure rollout parameters")
form = Form([envSelect, trafficSlider, canarySwitch, submitBtn], "rollout-form", "Rollout Form")
envSelect = Select("Environment", "staging", [{ value: "staging", label: "Staging" }, { value: "prod", label: "Production" }])
trafficSlider = Slider(25, 0, 100, 5, "Canary Traffic %")
canarySwitch = Switch(true, "Auto-rollback on 5xx spike")
submitBtn = Button("Start Rollout", "primary")`,

  `Example 3 — AI Agent Trace with Approval Gate:
root = Stack([plan, approval, sources], "vertical", "md")
plan = AgentPlanCard("Database Migration Plan", [{ id: "1", title: "Snapshot primary", status: "done" }, { id: "2", title: "Apply schema diff", status: "in_progress" }])
approval = ApprovalCard("Approve production migration", ["db:primary DDL alter table"], "high")
sources = SourcesBar([{ id: "s1", index: 1, title: "Migration Runbook", domain: "docs.example.com", url: "https://docs.example.com/runbook", excerpt: "Standard zero-downtime DDL rollout checklist." }])`,
];

export const TONE_OPENUI_PROMPT_OPTIONS: OpenUIPromptOptions = {
  preamble:
    "You are generating declarative UI using Tone UI (TN-BRAND-111) components — calm, high-density Pure Architectural Neutral surfaces with Pure Ink Monochrome contrast.",
  additionalRules: [...TONE_OPENUI_RULES],
  examples: [...TONE_OPENUI_EXAMPLES],
};

// ── Security Helpers (URL & Prop Sanitization) ───────────────────────────────

const URL_LIKE_PROP_KEYS: ReadonlySet<string> = new Set([
  "href",
  "src",
  "url",
  "to",
  "formAction",
  "bgImageSrc",
  "avatarSrc",
  "imageUrl",
  "link",
  "avatar",
]);

function isOpenUrlActionType(type: unknown): boolean {
  if (typeof type !== "string") return false;
  const normalized = type.trim().toLowerCase().replace(/[_-]/g, "");
  return normalized === "openurl";
}

/**
 * Validates and sanitizes an OpenUI action expression or `ActionPlan`.
 * Blocks `javascript:`, `data:`, `vbscript:`, and control-char URL smuggling
 * inside `open_url` / `OpenUrl` steps — closing OpenUI's unsafe `window.open` gap.
 */
export function sanitizeOpenUIAction(
  actionValue: unknown,
  componentName: string,
  onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void
): unknown {
  if (actionValue === null || actionValue === undefined) return undefined;

  if (typeof actionValue === "string") {
    if (!isSafeCatalogUrl(actionValue)) {
      onSecurityBlock?.({
        source: "library-adapter",
        component: componentName,
        reason: "UNSAFE_URL",
        path: "action",
        detail: `Blocked unsafe action URL "${actionValue}".`,
      });
      return undefined;
    }
    return actionValue;
  }

  if (!isPlainObject(actionValue)) return undefined;

  // Case 1: ActionPlan { steps: ActionStep[] }
  if (Array.isArray(actionValue.steps)) {
    const safeSteps: unknown[] = [];
    for (let i = 0; i < actionValue.steps.length; i += 1) {
      const step = actionValue.steps[i];
      if (!isPlainObject(step)) continue;
      if (isOpenUrlActionType(step.type)) {
        const candidateUrl =
          typeof step.url === "string"
            ? step.url
            : isPlainObject(step.params) && typeof step.params.url === "string"
              ? step.params.url
              : undefined;
        if (candidateUrl !== undefined && !isSafeCatalogUrl(candidateUrl)) {
          onSecurityBlock?.({
            source: "library-adapter",
            component: componentName,
            reason: "UNSAFE_URL",
            path: `action.steps[${i}].url`,
            detail: `Blocked unsafe OpenUrl action step URL "${candidateUrl}".`,
          });
          continue;
        }
      }
      safeSteps.push(
        sanitizeOpenUIValue(step, componentName, `action.steps[${i}]`, 1, onSecurityBlock)
      );
    }
    if (safeSteps.length === 0) return undefined;
    const siblingActionFields: Record<string, unknown> = {};
    for (const key of Object.keys(actionValue)) {
      if (key === "steps") continue;
      siblingActionFields[key] = actionValue[key];
    }
    const sanitizedSiblings = sanitizeOpenUIValue(
      siblingActionFields,
      componentName,
      "action",
      1,
      onSecurityBlock
    );
    return {
      ...(isPlainObject(sanitizedSiblings) ? sanitizedSiblings : {}),
      steps: safeSteps,
    };
  }

  // Case 2: Single action object { type: "open_url" | "OpenUrl", url?, params?: { url? } }
  if (isOpenUrlActionType(actionValue.type)) {
    const candidateUrl =
      typeof actionValue.url === "string"
        ? actionValue.url
        : isPlainObject(actionValue.params) && typeof actionValue.params.url === "string"
          ? actionValue.params.url
          : undefined;
    if (candidateUrl !== undefined && !isSafeCatalogUrl(candidateUrl)) {
      onSecurityBlock?.({
        source: "library-adapter",
        component: componentName,
        reason: "UNSAFE_URL",
        path: "action.url",
        detail: `Blocked unsafe OpenUrl action URL "${candidateUrl}".`,
      });
      return undefined;
    }
  }

  return sanitizeOpenUIValue(actionValue, componentName, "action", 1, onSecurityBlock);
}

function sanitizeOpenUIValue(
  value: unknown,
  componentName: string,
  path: string,
  depth: number,
  onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void
): unknown {
  if (depth > MAX_SPEC_DEPTH) return undefined;
  if (value === null || value === undefined) return value;

  if (Array.isArray(value)) {
    return value.map((item, idx) =>
      sanitizeOpenUIValue(item, componentName, `${path}[${idx}]`, depth + 1, onSecurityBlock)
    );
  }

  if (!isPlainObject(value)) return value;

  const out: Record<string, unknown> = {};
  for (const key of Object.keys(value)) {
    const keyPath = path ? `${path}.${key}` : key;
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      onSecurityBlock?.({
        source: "library-adapter",
        component: componentName,
        reason: "FORBIDDEN_KEY",
        path: keyPath,
        detail: `Stripped prototype-pollution key "${key}".`,
      });
      continue;
    }
    if (FORBIDDEN_PROP_KEYS.has(key)) {
      onSecurityBlock?.({
        source: "library-adapter",
        component: componentName,
        reason: "FORBIDDEN_PROP",
        path: keyPath,
        detail: `Stripped forbidden prop "${key}".`,
      });
      continue;
    }
    if (isInlineEventHandlerProp(key)) {
      onSecurityBlock?.({
        source: "library-adapter",
        component: componentName,
        reason: "FORBIDDEN_PROP",
        path: keyPath,
        detail: `Stripped inline event handler prop "${key}".`,
      });
      continue;
    }

    const raw = value[key];

    if (key === "action") {
      const safeAction = sanitizeOpenUIAction(raw, componentName, onSecurityBlock);
      if (safeAction !== undefined) {
        out[key] = safeAction;
      }
      continue;
    }

    if (URL_LIKE_PROP_KEYS.has(key) && typeof raw === "string") {
      if (!isSafeCatalogUrl(raw)) {
        onSecurityBlock?.({
          source: "library-adapter",
          component: componentName,
          reason: "UNSAFE_URL",
          path: keyPath,
          detail: `Blocked unsafe URL scheme in prop "${keyPath}": "${raw}".`,
        });
        continue;
      }
      out[key] = raw;
      continue;
    }

    out[key] = sanitizeOpenUIValue(raw, componentName, keyPath, depth + 1, onSecurityBlock);
  }

  return out;
}

/**
 * Deeply sanitizes props received from an OpenUI runtime before handing them to
 * a Tone UI React or Vue component. Strips prototype pollution keys, forbidden DOM
 * injection props, inline `on*` props, and any non-allowlisted URLs / `OpenUrl` actions.
 */
export function sanitizeOpenUIRenderProps(
  rawProps: Record<string, unknown> | undefined,
  componentName: string,
  onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void
): Record<string, unknown> {
  if (!rawProps || typeof rawProps !== "object") return {};
  const cleaned = sanitizeOpenUIValue(rawProps, componentName, "", 0, onSecurityBlock);
  return isPlainObject(cleaned) ? cleaned : {};
}

// ── Zero-Drift Topological Schema Builder (100% from toneCatalog) ────────────

const ACTION_SUPPORTED_COMPONENTS: ReadonlySet<string> = new Set([
  "Button",
  "ConfirmDialog",
  "ApprovalCard",
]);

/**
 * Acyclic topological container tiers so every container's `children` slot
 * holds a real Zod v4 `z.union([...childRefs])` built from prior `defineComponent().ref`
 * schemas — ensuring `@openuidev/lang-core`'s `signature.ts` prints real component
 * names and `extend.ts`'s `slotUnion()` detects every container slot for `library.extend()`.
 */
const CONTAINER_TIER_MAP: Readonly<Record<string, number>> = {
  // Tier 1: Leaf-hosting content containers
  Alert: 1,
  Callout: 1,
  Banner: 1,
  Collapsible: 1,
  ChartCard: 1,
  // Tier 2: Layout container (hosts leaves + Tier 1 containers)
  Stack: 2,
  // Tier 3: Form container (hosts leaves + Tier 1 + Stack)
  Form: 3,
  // Tier 4: Tab container (hosts leaves + Tier 1..3)
  Tabs: 4,
  // Tier 5: Primary Card & custom slot containers (hosts leaves + Tier 1..4)
  Card: 5,
  // Tier 6: Overlays (hosts leaves + Tier 1..5 including Card)
  Dialog: 6,
  Sheet: 6,
  Drawer: 6,
};

function getComponentTier(name: string, hasChildrenSlot: boolean): number {
  if (!hasChildrenSlot) return 0;
  return CONTAINER_TIER_MAP[name] ?? 5;
}

function defaultActionFallbackSchema(): z.ZodTypeAny {
  return z.union([
    z.string(),
    z.object({
      type: z.string(),
      url: z.string().optional(),
      message: z.string().optional(),
      params: z.record(z.string(), z.unknown()).optional(),
      steps: z.array(z.record(z.string(), z.unknown())).optional(),
    }),
  ]);
}

function cloneZodFieldSchema(schema: z.ZodTypeAny): z.ZodTypeAny {
  const cloneable = schema as { clone?: () => z.ZodTypeAny };
  if (typeof cloneable.clone === "function") {
    return cloneable.clone();
  }
  return schema;
}

function buildChildrenSlotField(childRefs: readonly z.ZodTypeAny[]): z.ZodTypeAny {
  if (childRefs.length >= 1) {
    // Zod v4 z.union supports 1+ members and exposes `_zod.def.type === "union"` + `options`,
    // matching `@openuidev/lang-core`'s `extend.ts` `slotUnion()` contract even on minimal subsets.
    const childUnion = z.union(
      childRefs as unknown as readonly [z.ZodTypeAny, z.ZodTypeAny, ...z.ZodTypeAny[]]
    );
    return z.array(childUnion).optional().describe("Child OpenUI component nodes");
  }
  // Degenerate subset with zero lower-tier components (e.g. includeComponents: ["Card"])
  return z
    .array(z.record(z.string(), z.unknown()))
    .optional()
    .describe("Child OpenUI component nodes");
}

function buildComponentSchemaFromCatalog(
  name: string,
  compDef: ToneComponentDefinition,
  options: {
    readonly childRefs: readonly z.ZodTypeAny[];
    readonly reactive?: <T extends z.ZodTypeAny>(schema: T) => z.ZodTypeAny;
    readonly actionSchema?: () => z.ZodTypeAny;
  }
): z.ZodObject<z.ZodRawShape> {
  const baseShape = compDef.props.shape as Record<string, z.ZodTypeAny>;
  const bindableSet = new Set(compDef.bindableProps ?? []);
  const hasChildrenSlot = (compDef.slots?.length ?? 0) > 0;
  const supportsAction = ACTION_SUPPORTED_COMPONENTS.has(name);

  const nextShape: Record<string, z.ZodTypeAny> = {};

  if (hasChildrenSlot && !Object.hasOwn(baseShape, "children")) {
    nextShape.children = buildChildrenSlotField(options.childRefs);
  }

  for (const [key, fieldSchema] of Object.entries(baseShape)) {
    if (bindableSet.has(key) && options.reactive) {
      // Clone field schema before marking reactive so toneCatalog's base schema is never mutated.
      nextShape[key] = options.reactive(cloneZodFieldSchema(fieldSchema));
    } else {
      nextShape[key] = fieldSchema;
    }
  }

  if (supportsAction && !Object.hasOwn(baseShape, "action")) {
    const buildAction = options.actionSchema ?? defaultActionFallbackSchema;
    nextShape.action = buildAction().optional().describe("Optional OpenUI Action() trigger");
  }

  return z.object(nextShape);
}

// ── Framework Bridges (React 58 + Vue 37+) ───────────────────────────────────

export type ToneOpenUIFramework = "react" | "vue";

export type ToneOpenUIComponentTargetMode = "auto" | "raw" | "registry";

export type ToneReactCreateElement = (
  component: unknown,
  props: Record<string, unknown> | null,
  ...children: unknown[]
) => unknown;

export type ToneVueH = (
  component: unknown,
  props?: Record<string, unknown> | null,
  children?: unknown
) => unknown;

export interface ToneOpenUIComponentAdapterContext {
  readonly componentName: string;
  readonly framework: ToneOpenUIFramework;
  readonly props: Record<string, unknown>;
  readonly rawProps: Record<string, unknown>;
  readonly children: unknown;
  readonly hasChildrenSlot: boolean;
  readonly statementId?: string;
  readonly bindableProps: readonly string[];
  readonly triggerAction?: () => void;
  readonly stateField?: OpenUIStateFieldLike;
  readonly targetComponent: unknown;
}

export interface ToneOpenUIComponentAdapterResult {
  readonly props: Record<string, unknown>;
  readonly children?: unknown;
}

export type ToneOpenUIComponentAdapter = (
  ctx: ToneOpenUIComponentAdapterContext
) => ToneOpenUIComponentAdapterResult;

export interface CreateToneOpenUILibraryOptions {
  /** Target UI framework bridge (`"react"` default for 58 components, `"vue"` for 37+ SFCs). */
  readonly framework?: ToneOpenUIFramework;
  /** Optional ToneCatalog to inherit/merge custom Zod schemas and actions from (defaults to `toneCatalog`). */
  readonly catalog?: ToneCatalog;
  /** Library root component name (default `"Card"`). */
  readonly root?: string;
  /** Library identifier (default `"tone-ui"` or `"tone-ui-vue"`). */
  readonly id?: string;
  /** Subset by canonical Tone component category. */
  readonly includeGroups?: readonly ToneComponentCategory[];
  /** Explicit component name allowlist. */
  readonly includeComponents?: readonly string[];
  /** When `framework === "vue"`, restrict to the 37+ Vue Core SFC set if no explicit list is given. */
  readonly vueCoreOnly?: boolean;
  /** When true, only register components present in `componentsMap`. */
  readonly onlyProvidedComponents?: boolean;
  /**
   * Controls whether entries in `componentsMap` are invoked as `toneRegistry` adapters
   * (`{ props, children, bindings, emit, elementKey }`) or raw `Tone*` components.
   * Defaults to `"auto"` (detects `Tone*Adapter` functions automatically).
   */
  readonly targetMode?: ToneOpenUIComponentTargetMode;
  /** Optional custom adapter transforming sanitized props & children before invoking `targetComponent`. */
  readonly componentAdapter?: ToneOpenUIComponentAdapter;
  /** Optional `React.createElement` function for React bridge rendering. */
  readonly createElement?: ToneReactCreateElement;
  /** Optional Vue `h` hyperscript function for Vue 3 bridge rendering. */
  readonly h?: ToneVueH;
  /** Optional callback invoked whenever unsafe URLs, OpenUrl actions, or forbidden props are blocked. */
  readonly onSecurityBlock?: (event: OpenUISecurityBlockEvent) => void;
  /** Optional safe action interceptor invoked when a wrapped component triggers an OpenUI action. */
  readonly onAction?: (
    action: unknown,
    context: { readonly component: string; readonly statementId?: string }
  ) => void;
}

const DEFAULT_VUE_COMPONENT_RENDER_PROPS = {
  props: { required: true },
  renderNode: { required: true },
  statementId: { required: false },
} as const;

const REACT_FORWARD_REF_SYMBOL = Symbol.for("react.forward_ref");
const REGISTRY_ADAPTER_NAME_RE = /^Tone[A-Z]\w*Adapter$/;
const ACTION_EMIT_EVENTS: ReadonlySet<string> = new Set([
  "press",
  "confirm",
  "approve",
  "approveAlways",
  "submit",
]);

function isToneRegistryAdapterTarget(
  targetComponent: unknown,
  targetMode: ToneOpenUIComponentTargetMode
): boolean {
  if (targetMode === "registry") return true;
  if (targetMode === "raw") return false;
  if (typeof targetComponent !== "function") return false;
  const tagged = (targetComponent as { __toneRegistryAdapter?: boolean }).__toneRegistryAdapter;
  if (tagged === true) return true;
  return REGISTRY_ADAPTER_NAME_RE.test(targetComponent.name);
}

function isReactForwardRefComponent(targetComponent: unknown): boolean {
  return (
    typeof targetComponent === "object" &&
    targetComponent !== null &&
    (targetComponent as { $$typeof?: unknown }).$$typeof === REACT_FORWARD_REF_SYMBOL
  );
}

function resolveActionUserMessage(
  componentName: string,
  safeProps: Record<string, unknown>
): string {
  const candidates = [
    safeProps.label,
    safeProps.confirmLabel,
    safeProps.approveLabel,
    safeProps.title,
    safeProps.text,
  ];
  for (const candidate of candidates) {
    if (typeof candidate === "string" && candidate.trim().length > 0) {
      return candidate;
    }
  }
  return componentName;
}

function unwrapFormName(raw: unknown): string | undefined {
  if (typeof raw === "string") return raw;
  if (isPlainObject(raw) && typeof raw.value === "string") return raw.value;
  return undefined;
}

function createSafeActionHandler(params: {
  readonly componentName: string;
  readonly safeProps: Record<string, unknown>;
  readonly statementId?: string;
  readonly boundAction: unknown;
  readonly triggerAction?: OpenUITriggerActionFn;
  readonly formName?: unknown;
  readonly onAction?: CreateToneOpenUILibraryOptions["onAction"];
}): (() => void) | undefined {
  const { componentName, safeProps, statementId, boundAction, triggerAction, formName, onAction } =
    params;
  if (boundAction === undefined) return undefined;
  if (!triggerAction && !onAction) return undefined;

  return () => {
    if (triggerAction) {
      const userMessage = resolveActionUserMessage(componentName, safeProps);
      const resolvedFormName = unwrapFormName(formName);
      const actionPayload = isPlainObject(boundAction)
        ? (boundAction as { readonly type?: string; readonly params?: Record<string, unknown> })
        : typeof boundAction === "string"
          ? { type: "open_url", params: { url: boundAction } }
          : undefined;
      void triggerAction(userMessage, resolvedFormName, actionPayload);
    }
    onAction?.(boundAction, { component: componentName, statementId });
  };
}

function wireRawStateFieldCallback(
  componentName: string,
  props: Record<string, unknown>,
  primaryProp: string,
  stateField: OpenUIStateFieldLike
): void {
  if (stateField.value !== undefined) {
    props[primaryProp] = stateField.value;
  }

  if (componentName === "Input" || componentName === "Textarea") {
    props.onChange = (ev: unknown) => {
      const next =
        ev && typeof ev === "object" && "target" in ev
          ? (ev as { target?: { value?: unknown } }).target?.value
          : ev;
      stateField.setValue(next);
    };
  } else if (componentName === "Switch" || componentName === "Checkbox") {
    props.onCheckedChange = (next: unknown) => stateField.setValue(next);
  } else if (
    componentName === "Slider" ||
    componentName === "Select" ||
    componentName === "Accordion"
  ) {
    props.onValueChange = (next: unknown) => stateField.setValue(next);
  } else if (
    componentName === "SegmentedControl" ||
    componentName === "Tabs" ||
    componentName === "ColorPicker"
  ) {
    props.onChange = (next: unknown) => stateField.setValue(next);
  } else if (
    componentName === "Collapsible" ||
    componentName === "Dialog" ||
    componentName === "Sheet" ||
    componentName === "Drawer" ||
    componentName === "ConfirmDialog" ||
    componentName === "Callout" ||
    componentName === "ReasoningPanel"
  ) {
    props.onOpenChange = (next: unknown) => stateField.setValue(next);
  } else if (componentName === "ToolCallCard") {
    props.onExpandedChange = (next: unknown) => stateField.setValue(next);
  } else if (componentName === "BreakdownBar") {
    props.onActiveChange = (next: unknown) => stateField.setValue(next);
  }
}

function defaultRawComponentAdapter(
  ctx: ToneOpenUIComponentAdapterContext
): ToneOpenUIComponentAdapterResult {
  const nextProps: Record<string, unknown> = { ...ctx.props };
  let nextChildren = ctx.children;
  const isDomForwardRef = isReactForwardRefComponent(ctx.targetComponent);

  // Map canonical leaf text/label props into children for direct Tone* component rendering
  if (nextChildren === undefined) {
    if (
      (ctx.componentName === "Button" || ctx.componentName === "Badge") &&
      typeof nextProps.label === "string"
    ) {
      nextChildren = nextProps.label;
      if (isDomForwardRef) {
        delete nextProps.label;
      }
    } else if (ctx.componentName === "Label" && typeof nextProps.text === "string") {
      nextChildren = nextProps.text;
      if (isDomForwardRef) {
        delete nextProps.text;
      }
    } else if (ctx.componentName === "Kbd" && typeof nextProps.keys === "string") {
      nextChildren = nextProps.keys;
      if (isDomForwardRef) {
        delete nextProps.keys;
      }
    } else if (ctx.componentName === "Text" && typeof nextProps.content === "string") {
      nextChildren = nextProps.content;
      if (isDomForwardRef) {
        delete nextProps.content;
      }
    } else if (
      (ctx.componentName === "Alert" ||
        ctx.componentName === "Callout" ||
        ctx.componentName === "Banner") &&
      typeof nextProps.message === "string"
    ) {
      nextChildren = nextProps.message;
      if (isDomForwardRef) {
        delete nextProps.message;
      }
    }
  }

  // Wire sanitized OpenUI actions into native click/confirm/approve & onAction handlers
  if (ctx.triggerAction) {
    if (!isDomForwardRef) {
      nextProps.onAction = ctx.triggerAction;
    }
    if (ctx.componentName === "Button") {
      nextProps.onClick = ctx.triggerAction;
    } else if (ctx.componentName === "ConfirmDialog") {
      nextProps.onConfirm = ctx.triggerAction;
    } else if (ctx.componentName === "ApprovalCard") {
      nextProps.onApprove = ctx.triggerAction;
    }
    if (isDomForwardRef && "action" in nextProps) {
      delete nextProps.action;
    }
  }

  // Wire optional factory.useStateField binding onto the primary bindable prop
  if (ctx.stateField && ctx.bindableProps.length > 0) {
    wireRawStateFieldCallback(ctx.componentName, nextProps, ctx.bindableProps[0]!, ctx.stateField);
  }

  return { props: nextProps, children: nextChildren };
}

function buildReactComponentWrapper(
  componentName: string,
  meta: {
    readonly hasChildrenSlot: boolean;
    readonly bindableProps: readonly string[];
  },
  targetComponent: unknown,
  factory: OpenUIFactory,
  options: CreateToneOpenUILibraryOptions
): (renderProps: OpenUIComponentRenderProps) => unknown {
  const {
    createElement,
    onSecurityBlock,
    onAction,
    componentAdapter,
    targetMode = "auto",
  } = options;
  const isRegistryAdapter = isToneRegistryAdapterTarget(targetComponent, targetMode);
  const primaryBindProp = meta.bindableProps[0];

  return function ToneOpenUIReactBridge({ props, renderNode, statementId }) {
    // Call injected OpenUI hooks unconditionally in consistent order (guarded against non-Renderer test calls).
    let triggerActionFn: OpenUITriggerActionFn | undefined;
    if (factory.useTriggerAction) {
      try {
        triggerActionFn = factory.useTriggerAction();
      } catch {
        triggerActionFn = undefined;
      }
    }

    let formName: unknown;
    if (factory.useFormName) {
      try {
        formName = factory.useFormName();
      } catch {
        formName = undefined;
      }
    }

    const rawPropsRecord = isPlainObject(props) ? props : {};
    let stateField: OpenUIStateFieldLike | undefined;
    if (factory.useStateField && primaryBindProp) {
      const fieldName =
        typeof rawPropsRecord.name === "string" && rawPropsRecord.name.length > 0
          ? rawPropsRecord.name
          : (statementId ?? componentName);
      try {
        stateField = factory.useStateField(fieldName, rawPropsRecord[primaryBindProp]);
      } catch {
        stateField = undefined;
      }
    }

    const safeProps = sanitizeOpenUIRenderProps(props, componentName, onSecurityBlock);
    const rawChildren = safeProps.children;
    if ("children" in safeProps) {
      delete safeProps.children;
    }

    const renderedChildren =
      meta.hasChildrenSlot && rawChildren !== undefined ? renderNode(rawChildren) : undefined;

    const boundAction = safeProps.action;
    const actionHandler = createSafeActionHandler({
      componentName,
      safeProps,
      statementId,
      boundAction,
      triggerAction: triggerActionFn,
      formName,
      onAction,
    });

    if (targetComponent === undefined || targetComponent === null) {
      if (actionHandler) {
        safeProps.onAction = actionHandler;
      }
      return {
        $$toneFallback: true,
        component: componentName,
        statementId,
        props: safeProps,
        children: renderedChildren,
      };
    }

    // Mode A: ToneRegistry adapter (`Tone*Adapter` receiving `ToneComponentRenderContext`)
    if (isRegistryAdapter) {
      const canonicalProps: Record<string, unknown> = { ...safeProps };
      if ("action" in canonicalProps) {
        delete canonicalProps.action;
      }

      const bindings: Record<string, (nextValue: unknown) => void> = {};
      if (stateField && primaryBindProp) {
        if (stateField.value !== undefined) {
          canonicalProps[primaryBindProp] = stateField.value;
        }
        bindings[primaryBindProp] = (nextValue: unknown) => {
          stateField!.setValue(nextValue);
        };
      }

      const renderContext: Record<string, unknown> = {
        props: canonicalProps,
        children: renderedChildren,
        bindings,
        emit: (eventName: string) => {
          if (actionHandler && ACTION_EMIT_EVENTS.has(eventName)) {
            actionHandler();
          }
        },
        elementKey: statementId ?? `openui-${componentName}`,
      };

      if (createElement) {
        return createElement(targetComponent, renderContext);
      }
      if (typeof targetComponent === "function") {
        return (targetComponent as (ctx: Record<string, unknown>) => unknown)(renderContext);
      }
      return {
        component: targetComponent,
        props: renderContext,
      };
    }

    // Mode B: Raw Tone* component (or user-provided component / test mock)
    const adapterCtx: ToneOpenUIComponentAdapterContext = {
      componentName,
      framework: "react",
      props: safeProps,
      rawProps: rawPropsRecord,
      children: renderedChildren,
      hasChildrenSlot: meta.hasChildrenSlot,
      statementId,
      bindableProps: meta.bindableProps,
      triggerAction: actionHandler,
      stateField,
      targetComponent,
    };
    const defaultAdapted = defaultRawComponentAdapter(adapterCtx);
    const adapted = componentAdapter
      ? componentAdapter({
          ...adapterCtx,
          props: defaultAdapted.props,
          children: defaultAdapted.children,
        })
      : defaultAdapted;

    if (createElement) {
      return adapted.children !== undefined
        ? createElement(targetComponent, adapted.props, adapted.children)
        : createElement(targetComponent, adapted.props);
    }

    if (typeof targetComponent === "function") {
      const invoke = targetComponent as (p: Record<string, unknown>) => unknown;
      return invoke(
        adapted.children !== undefined
          ? { ...adapted.props, children: adapted.children }
          : adapted.props
      );
    }

    return {
      component: targetComponent,
      props: adapted.props,
      children: adapted.children,
    };
  };
}

function buildVueComponentWrapper(
  componentName: string,
  meta: {
    readonly hasChildrenSlot: boolean;
    readonly bindableProps: readonly string[];
  },
  targetComponent: unknown,
  factory: OpenUIFactory,
  options: CreateToneOpenUILibraryOptions
): Record<string, unknown> {
  const { h, onSecurityBlock, onAction, componentAdapter } = options;
  const renderPropDecl = factory.componentRenderProps ?? DEFAULT_VUE_COMPONENT_RENDER_PROPS;
  const primaryBindProp = meta.bindableProps[0];

  return {
    name: `ToneOpenUI${componentName}`,
    props: renderPropDecl,
    setup(renderProps: OpenUIComponentRenderProps) {
      let triggerActionFn: OpenUITriggerActionFn | undefined;
      if (factory.useTriggerAction) {
        try {
          triggerActionFn = factory.useTriggerAction();
        } catch {
          triggerActionFn = undefined;
        }
      }

      let formName: unknown;
      if (factory.useFormName) {
        try {
          formName = factory.useFormName();
        } catch {
          formName = undefined;
        }
      }

      let stateField: OpenUIStateFieldLike | undefined;
      if (factory.useStateField && primaryBindProp) {
        try {
          stateField = factory.useStateField(
            () => {
              const p = renderProps.props;
              return typeof p?.name === "string" && p.name.length > 0
                ? p.name
                : (renderProps.statementId ?? componentName);
            },
            () => renderProps.props?.[primaryBindProp]
          );
        } catch {
          stateField = undefined;
        }
      }

      return () => {
        const rawPropsRecord = isPlainObject(renderProps.props) ? renderProps.props : {};
        const safeProps = sanitizeOpenUIRenderProps(
          renderProps.props,
          componentName,
          onSecurityBlock
        );
        const rawChildren = safeProps.children;
        if ("children" in safeProps) {
          delete safeProps.children;
        }

        const renderedChildren =
          meta.hasChildrenSlot && rawChildren !== undefined
            ? renderProps.renderNode(rawChildren)
            : undefined;

        const actionHandler = createSafeActionHandler({
          componentName,
          safeProps,
          statementId: renderProps.statementId,
          boundAction: safeProps.action,
          triggerAction: triggerActionFn,
          formName,
          onAction,
        });

        if (targetComponent === undefined || targetComponent === null) {
          if (actionHandler) {
            safeProps.onAction = actionHandler;
          }
          return {
            $$toneVueFallback: true,
            component: componentName,
            statementId: renderProps.statementId,
            props: safeProps,
            children: renderedChildren,
          };
        }

        const adapterCtx: ToneOpenUIComponentAdapterContext = {
          componentName,
          framework: "vue",
          props: safeProps,
          rawProps: rawPropsRecord,
          children: renderedChildren,
          hasChildrenSlot: meta.hasChildrenSlot,
          statementId: renderProps.statementId,
          bindableProps: meta.bindableProps,
          triggerAction: actionHandler,
          stateField,
          targetComponent,
        };
        const defaultAdapted = defaultRawComponentAdapter(adapterCtx);
        const adapted = componentAdapter
          ? componentAdapter({
              ...adapterCtx,
              props: defaultAdapted.props,
              children: defaultAdapted.children,
            })
          : defaultAdapted;

        if (h) {
          return adapted.children !== undefined
            ? h(targetComponent, adapted.props, { default: () => adapted.children })
            : h(targetComponent, adapted.props);
        }

        if (typeof targetComponent === "function") {
          const invoke = targetComponent as (
            p: Record<string, unknown>,
            ctx?: { slots?: { default?: () => unknown } }
          ) => unknown;
          return invoke(
            adapted.props,
            adapted.children !== undefined
              ? { slots: { default: () => adapted.children } }
              : undefined
          );
        }

        return {
          component: targetComponent,
          props: adapted.props,
          slots: adapted.children !== undefined ? { default: adapted.children } : undefined,
        };
      };
    },
  };
}

// ── Public Library Registration Entry Point ──────────────────────────────────

function resolveComponentDef(
  name: string,
  sourceCatalog: ToneCatalog
): ToneComponentDefinition | undefined {
  if (Object.hasOwn(sourceCatalog.components, name)) {
    return sourceCatalog.components[name];
  }
  if (Object.hasOwn(toneCatalog.components, name)) {
    return toneCatalog.components[name as keyof typeof toneCatalog.components];
  }
  return undefined;
}

function collectCandidateNames(
  sourceCatalog: ToneCatalog,
  options: {
    readonly framework?: ToneOpenUIFramework;
    readonly vueCoreOnly?: boolean;
    readonly includeGroups?: readonly ToneComponentCategory[];
    readonly includeComponents?: readonly string[];
    readonly onlyProvidedComponents?: boolean;
    readonly componentsMap?: Readonly<Record<string, unknown>>;
  }
): string[] {
  const framework = options.framework ?? "react";
  const baseNames: string[] =
    framework === "vue" &&
    options.vueCoreOnly &&
    !options.includeComponents &&
    !options.includeGroups
      ? [...TONE_OPENUI_VUE_CORE_COMPONENTS]
      : [...TONE_OPENUI_COMPONENT_NAMES];

  // Append any extra custom components from an extended ToneCatalog
  for (const name of Object.keys(sourceCatalog.components)) {
    if (!CANONICAL_NAME_SET.has(name) && !baseNames.includes(name)) {
      baseNames.push(name);
    }
  }

  // Filter out components removed in a custom catalog (if sourceCatalog !== toneCatalog)
  const availableNames = baseNames.filter((name) => Object.hasOwn(sourceCatalog.components, name));

  const groupFilter =
    options.includeGroups && options.includeGroups.length > 0
      ? new Set<ToneComponentCategory>(options.includeGroups)
      : null;
  const nameFilter =
    options.includeComponents && options.includeComponents.length > 0
      ? new Set<string>(options.includeComponents)
      : null;

  return availableNames.filter((name) => {
    if (
      options.onlyProvidedComponents &&
      options.componentsMap &&
      !Object.hasOwn(options.componentsMap, name)
    ) {
      return false;
    }
    const compDef = sourceCatalog.components[name];
    const category = compDef?.category;
    const inGroup = groupFilter ? Boolean(category && groupFilter.has(category)) : false;
    const inName = nameFilter ? nameFilter.has(name) : false;
    if (groupFilter && nameFilter) return inGroup || inName;
    if (groupFilter) return inGroup;
    if (nameFilter) return inName;
    return true;
  });
}

/**
 * Registers Tone UI's 58 standard components (React) or 37+ Vue 3 SFCs into an
 * OpenUI `Library` using dependency injection (`@openuidev/react-lang` or `@openuidev/vue-lang`).
 *
 * Uses `toneCatalog` as the single source of truth (zero schema drift) and builds
 * components in topological order so every container's `children` prop receives a
 * real Zod v4 `z.union([...childRefs])` recognized by `@openuidev/lang-core`'s
 * `signature.ts` and `extend.ts`.
 *
 * Zero `@openuidev/*` runtime dependency: pass the factory imported by the host app.
 */
export function createToneOpenUILibrary<C = unknown>(
  factory: OpenUIFactory<C>,
  componentsMap: Readonly<Record<string, unknown>> = {},
  options: CreateToneOpenUILibraryOptions = {}
): OpenUILibrary<C> {
  const framework: ToneOpenUIFramework = options.framework ?? "react";
  const sourceCatalog: ToneCatalog = options.catalog ?? toneCatalog;

  const selectedNames = collectCandidateNames(sourceCatalog, {
    framework,
    vueCoreOnly: options.vueCoreOnly,
    includeGroups: options.includeGroups,
    includeComponents: options.includeComponents,
    onlyProvidedComponents: options.onlyProvidedComponents,
    componentsMap,
  });

  // Group selected components by acyclic topological tier (Tier 0 = leaves, Tiers 1..6 = containers)
  const namesByTier = new Map<number, string[]>();
  for (const name of selectedNames) {
    const compDef = resolveComponentDef(name, sourceCatalog);
    if (!compDef) continue;
    const hasChildrenSlot = (compDef.slots?.length ?? 0) > 0;
    const tier = getComponentTier(name, hasChildrenSlot);
    const list = namesByTier.get(tier) ?? [];
    list.push(name);
    namesByTier.set(tier, list);
  }

  const sortedTiers = Array.from(namesByTier.keys()).sort((a, b) => a - b);
  const definedByName = new Map<string, OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>>();
  const accumulatedRefs: z.ZodTypeAny[] = [];

  for (const tier of sortedTiers) {
    const tierNames = namesByTier.get(tier) ?? [];
    // Snapshot refs from all strictly lower tiers for this tier's container unions
    const lowerTierRefs = [...accumulatedRefs];
    const currentTierRefs: z.ZodTypeAny[] = [];

    for (const name of tierNames) {
      const compDef = resolveComponentDef(name, sourceCatalog)!;
      const hasChildrenSlot = (compDef.slots?.length ?? 0) > 0;
      const bindableProps = compDef.bindableProps ?? [];

      const propsSchema = buildComponentSchemaFromCatalog(name, compDef, {
        childRefs: lowerTierRefs,
        reactive: factory.reactive,
        actionSchema: factory.action,
      });

      const targetComponent = Object.hasOwn(componentsMap, name) ? componentsMap[name] : undefined;
      const wrapped =
        framework === "vue"
          ? buildVueComponentWrapper(
              name,
              { hasChildrenSlot, bindableProps },
              targetComponent,
              factory as OpenUIFactory,
              options
            )
          : buildReactComponentWrapper(
              name,
              { hasChildrenSlot, bindableProps },
              targetComponent,
              factory as OpenUIFactory,
              options
            );

      const defined = factory.defineComponent({
        name,
        props: propsSchema,
        description: compDef.description,
        component: wrapped as C,
      });

      definedByName.set(name, defined);
      currentTierRefs.push(defined.ref as unknown as z.ZodTypeAny);
    }

    accumulatedRefs.push(...currentTierRefs);
  }

  // Preserve original canonical selectedNames order in `library.components`
  const definedComponents = selectedNames
    .map((name) => definedByName.get(name))
    .filter((c): c is OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C> => c !== undefined);

  const selectedSet = new Set(definedComponents.map((c) => c.name));
  const filteredGroups: OpenUIComponentGroup[] = [];
  for (const group of TONE_OPENUI_GROUPS) {
    const members = group.components.filter((c) => selectedSet.has(c));
    if (members.length > 0) {
      filteredGroups.push({
        name: group.name,
        components: members,
        ...(group.notes ? { notes: [...group.notes] } : {}),
      });
    }
  }

  // Put any extra custom catalog components in a "Custom" group
  const customMembers = selectedNames.filter(
    (n) => selectedSet.has(n) && !CANONICAL_NAME_SET.has(n)
  );
  if (customMembers.length > 0) {
    filteredGroups.push({
      name: "Custom",
      components: customMembers,
    });
  }

  const requestedRoot = options.root ?? "Card";
  const resolvedRoot = selectedSet.has(requestedRoot) ? requestedRoot : definedComponents[0]?.name;

  const libDef: OpenUILibraryDefinition<C> = {
    id: options.id ?? (framework === "vue" ? "tone-ui-vue" : "tone-ui"),
    root: resolvedRoot,
    componentGroups: filteredGroups,
    components: definedComponents,
  };

  return factory.createLibrary(libDef);
}

// ── Static OpenUI Library Manifest Export (for openui-library.json / CLI) ────

function formatSimpleJsonSchemaType(schema: Record<string, unknown>): string {
  if (typeof schema.$ref === "string") {
    const defsPrefix = "#/$defs/";
    return schema.$ref.startsWith(defsPrefix) ? schema.$ref.slice(defsPrefix.length) : schema.$ref;
  }
  if (Array.isArray(schema.enum)) {
    return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  }
  if ("const" in schema) return JSON.stringify(schema.const);
  if (Array.isArray(schema.anyOf)) {
    return schema.anyOf
      .map((sub) => (isPlainObject(sub) ? formatSimpleJsonSchemaType(sub) : "unknown"))
      .join(" | ");
  }
  if (Array.isArray(schema.oneOf)) {
    return schema.oneOf
      .map((sub) => (isPlainObject(sub) ? formatSimpleJsonSchemaType(sub) : "unknown"))
      .join(" | ");
  }
  if (schema.type === "array") {
    if (Array.isArray(schema.prefixItems)) {
      const tupleItems = schema.prefixItems.map((sub) =>
        isPlainObject(sub) ? formatSimpleJsonSchemaType(sub) : "unknown"
      );
      return `[${tupleItems.join(", ")}]`;
    }
    const items = isPlainObject(schema.items)
      ? formatSimpleJsonSchemaType(schema.items)
      : "unknown";
    const isUnion =
      isPlainObject(schema.items) &&
      (Array.isArray(schema.items.anyOf) || Array.isArray(schema.items.oneOf));
    return isUnion ? `(${items})[]` : `${items}[]`;
  }
  if (schema.type === "object") return "object";
  if (typeof schema.type === "string") return schema.type;
  return "unknown";
}

function extractPositionalParams(
  zodObject: z.ZodObject<z.ZodRawShape>,
  jsonSchema: Record<string, unknown>
): readonly ToneOpenUIPositionalParam[] {
  const properties = isPlainObject(jsonSchema.properties) ? jsonSchema.properties : {};
  const requiredSet = new Set<string>(
    Array.isArray(jsonSchema.required) ? (jsonSchema.required as string[]) : []
  );

  // Preserve exact Zod raw shape key order (critical for OpenUI positional syntax)
  const keys = Object.keys(zodObject.shape as Record<string, unknown>);
  return keys.map((key) => {
    const propSchema = isPlainObject(properties[key])
      ? (properties[key] as Record<string, unknown>)
      : {};
    const description =
      typeof propSchema.description === "string" ? propSchema.description : undefined;
    return {
      name: key,
      required: requiredSet.has(key),
      type: formatSimpleJsonSchemaType(propSchema),
      ...(description ? { description } : {}),
    };
  });
}

function formatOpenUISignature(name: string, params: readonly ToneOpenUIPositionalParam[]): string {
  const args = params.map((p) => `${p.name}${p.required ? "" : "?"}: ${p.type}`);
  return `${name}(${args.join(", ")})`;
}

function buildLibraryDefsJsonSchema(
  componentsRecord: Readonly<Record<string, OpenUIDefinedComponent>>
): OpenUILibraryJSONSchema {
  const entries = Object.entries(componentsRecord);
  if (entries.length === 0) {
    return { $defs: {}, properties: {} };
  }

  const reg = z.registry<{ id: string }>();
  const combinedShape: Record<string, z.ZodTypeAny> = {};
  for (const [name, comp] of entries) {
    reg.add(comp.props, { id: name });
    combinedShape[name] = comp.props;
  }

  const combinedSchema = z.object(combinedShape);
  const raw = z.toJSONSchema(combinedSchema, {
    target: "draft-2020-12",
    metadata: reg,
    unrepresentable: "any",
  }) as Record<string, unknown>;

  const rawDefs = isPlainObject(raw.$defs) ? (raw.$defs as Record<string, unknown>) : {};
  const $defs: Record<string, Record<string, unknown>> = {};
  const properties: Record<string, unknown> = {};

  for (const [name, comp] of entries) {
    const rawDef = isPlainObject(rawDefs[name])
      ? (rawDefs[name] as Record<string, unknown>)
      : (z.toJSONSchema(comp.props, {
          target: "draft-2020-12",
          metadata: reg,
          unrepresentable: "any",
        }) as Record<string, unknown>);
    const cleaned: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rawDef)) {
      if (k === "$schema") continue;
      cleaned[k] = v;
    }
    if (comp.description) cleaned.description = comp.description;
    $defs[name] = cleaned;
    properties[name] = { $ref: `#/$defs/${name}` };
  }

  return { $defs, properties };
}

export interface ExportToneOpenUIManifestOptions {
  readonly id?: string;
  readonly name?: string;
  readonly version?: string;
  readonly root?: string;
  readonly includeGroups?: readonly ToneComponentCategory[];
  readonly includeComponents?: readonly string[];
}

/**
 * Generates a pure-static, JSON-serializable `openui-library.json` manifest
 * covering all 58 Tone UI components (plus any custom components/actions from `catalog`)
 * with 0/58 drift against `toneCatalog`.
 */
export function exportToneOpenUILibraryManifest(
  catalog?: ToneCatalog,
  options: ExportToneOpenUIManifestOptions = {}
): ToneOpenUILibraryManifest {
  const sourceCatalog: ToneCatalog = catalog ?? toneCatalog;
  const standalone = createStandaloneOpenUIFactory();

  const lib = createToneOpenUILibrary(
    standalone,
    {},
    {
      catalog: sourceCatalog,
      id: options.id ?? "tone-ui",
      root: options.root ?? "Card",
      includeGroups: options.includeGroups,
      includeComponents: options.includeComponents,
    }
  );

  const libraryJsonSchema = lib.toJSONSchema();
  const defs = libraryJsonSchema.$defs ?? {};
  const components: Record<string, ToneOpenUIManifestComponent> = {};

  for (const [name, definedComp] of Object.entries(lib.components)) {
    const compDef = resolveComponentDef(name, sourceCatalog);
    const category: ToneComponentCategory = compDef?.category ?? "layout";
    const jsonSchema = isPlainObject(defs[name]) ? (defs[name] as Record<string, unknown>) : {};

    const positionalParams = extractPositionalParams(definedComp.props, jsonSchema);
    const signature = formatOpenUISignature(name, positionalParams);

    components[name] = {
      name,
      category,
      description: compDef?.description ?? definedComp.description,
      whenToUse: compDef?.whenToUse ?? "",
      slots: compDef?.slots ? [...compDef.slots] : [],
      bindableProps: compDef?.bindableProps ? [...compDef.bindableProps] : [],
      events: compDef?.events ? [...compDef.events] : [],
      signature,
      positionalParams,
      jsonSchema,
    };
  }

  const actions: Record<
    string,
    {
      readonly description: string;
      readonly risk: string;
      readonly paramsSchema: Record<string, unknown>;
    }
  > = {};
  for (const [actName, actDef] of Object.entries(sourceCatalog.actions)) {
    const rawParams = z.toJSONSchema(actDef.params, {
      target: "draft-2020-12",
      unrepresentable: "any",
    }) as Record<string, unknown>;
    const paramsSchema: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rawParams)) {
      if (k === "$schema") continue;
      paramsSchema[k] = v;
    }
    actions[actName] = {
      description: actDef.description,
      risk: actDef.risk ?? "write",
      paramsSchema,
    };
  }

  return {
    schemaVersion: "1.0",
    id: options.id ?? "tone-ui",
    name: options.name ?? sourceCatalog.name ?? "Tone UI OpenUI Library",
    version: options.version ?? sourceCatalog.version ?? "1.3.0",
    root: lib.root ?? Object.keys(components)[0] ?? "Card",
    generatedBy: "@tone-ui/json-render/openui",
    componentCount: Object.keys(components).length,
    componentGroups: lib.componentGroups ?? [],
    rules: [...TONE_OPENUI_RULES],
    components,
    actions,
  };
}

// ── Zero-Dependency Standalone OpenUI Factory (for static generation / tests) ─

let standaloneLibCounter = 0;

/**
 * Pure zero-dependency implementation of `OpenUIFactory` that mirrors
 * `@openuidev/lang-core`'s `defineComponent` + `createLibrary` contracts.
 * Ideal for static CLI/manifest extraction (`openui generate`), docs, and unit tests
 * without installing `@openuidev/*`.
 */
export function createStandaloneOpenUIFactory<C = unknown>(): OpenUIFactory<C> {
  return {
    defineComponent<T extends z.ZodObject<z.ZodRawShape>>(config: {
      name: string;
      props: T;
      description: string;
      component: C;
    }): OpenUIDefinedComponent<T, C> {
      return {
        ...config,
        ref: config.props as unknown as OpenUIDefinedComponent<T, C>["ref"],
      };
    },
    createLibrary(input: OpenUILibraryDefinition<C>): OpenUILibrary<C> {
      standaloneLibCounter += 1;
      const __libraryId = `tone-openui-lib-${standaloneLibCounter}`;
      const componentsRecord: Record<
        string,
        OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>
      > = {};
      for (const comp of input.components) {
        componentsRecord[comp.name] = comp;
      }

      if (input.root && !Object.hasOwn(componentsRecord, input.root)) {
        throw new Error(
          `[createStandaloneOpenUIFactory] Root component "${input.root}" not found in components.`
        );
      }

      const buildJSONSchema = (): OpenUILibraryJSONSchema =>
        buildLibraryDefsJsonSchema(componentsRecord);

      const buildPromptSpecs = (): Record<string, OpenUIComponentPromptSpec> => {
        const schema = buildJSONSchema();
        const defs = schema.$defs ?? {};
        const specs: Record<string, OpenUIComponentPromptSpec> = {};
        for (const [name, comp] of Object.entries(componentsRecord)) {
          const defSchema = isPlainObject(defs[name])
            ? (defs[name] as Record<string, unknown>)
            : {};
          const params = extractPositionalParams(comp.props, defSchema);
          specs[name] = {
            signature: formatOpenUISignature(name, params),
            description: comp.description,
          };
        }
        return specs;
      };

      const library: OpenUILibrary<C> = {
        components: componentsRecord,
        componentGroups: input.componentGroups,
        root: input.root,
        id: input.id,
        __libraryId,
        toJSONSchema: buildJSONSchema,
        toSpec(): OpenUILibrarySpec {
          return {
            root: input.root,
            ...(input.id !== undefined ? { id: input.id } : {}),
            components: buildPromptSpecs(),
            componentGroups: input.componentGroups,
            schema: buildJSONSchema(),
          };
        },
        prompt(options?: OpenUIPromptOptions): string {
          const specs = buildPromptSpecs();
          const lines: string[] = [];
          if (options?.preamble) lines.push(options.preamble, "");
          if (input.root) lines.push(`Root component: ${input.root}`, "");
          lines.push("## Components");
          const groups = input.componentGroups ?? [
            { name: "All", components: Object.keys(componentsRecord) },
          ];
          for (const g of groups) {
            lines.push(`### ${g.name}`);
            for (const cName of g.components) {
              const s = specs[cName];
              if (!s) continue;
              lines.push(`- ${s.signature} — ${s.description}`);
            }
            if (g.notes) {
              for (const note of g.notes) lines.push(`  ${note}`);
            }
            lines.push("");
          }
          if (options?.additionalRules && options.additionalRules.length > 0) {
            lines.push("## Rules");
            for (const rule of options.additionalRules) lines.push(`- ${rule}`);
            lines.push("");
          }
          if (options?.examples && options.examples.length > 0) {
            lines.push("## Examples");
            for (const ex of options.examples) lines.push("```openui", ex, "```", "");
          }
          return lines.join("\n").trimEnd();
        },
      };

      return library;
    },
  };
}
