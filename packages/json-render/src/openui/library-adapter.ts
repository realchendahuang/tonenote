/**
 * Layer 1 — Zero-dependency OpenUI Library Adapter for Tone UI (`TN-BRAND-111`).
 *
 * Bridges all 58 standard Tone UI React components and 37+ Vue 3 SFCs into any
 * `@openuidev/react-lang` or `@openuidev/vue-lang` library via dependency injection,
 * with zero `@openuidev/*` runtime dependencies and strict output security hardening.
 */

import { z } from "zod";
import type { ToneCatalog } from "../catalog.ts";
import {
  FORBIDDEN_OBJECT_KEYS,
  FORBIDDEN_PROP_KEYS,
  MAX_SPEC_DEPTH,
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
  ToneOpenUILibraryManifest,
  ToneOpenUIManifestComponent,
  ToneOpenUIPositionalParam,
} from "./types.ts";

// ── Canonical 58-Component Groups & Rules (Blueprint Section 2 & 5) ──────────

export const TONE_OPENUI_GROUPS: readonly OpenUIComponentGroup[] = [
  {
    name: "Layout",
    components: ["Card", "Stack", "Text", "Label", "Separator", "Collapsible"],
    notes: [
      "- Use Card(children, title?, description?) as the primary structured container; never apply glass blur to ordinary layout Cards.",
      "- Use Stack(children, direction?, gap?, align?, justify?, wrap?) for horizontal/vertical rhythm instead of deeply nesting Cards.",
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
      "Select",
      "SegmentedControl",
    ],
    notes: [
      "- Place interactive inputs inside Form(children, title?, submitLabel?) when collecting structured user input.",
      "- Use SegmentedControl for 2-5 short mutually exclusive modes; use Select for 5+ predefined choices.",
      "- Use Switch for immediate binary toggles and Checkbox for form consent or checklists.",
    ],
  },
  {
    name: "Navigation",
    components: ["Tabs", "Accordion", "Breadcrumb"],
    notes: [
      "- Use Tabs(items, value?, defaultValue?, children?) to organize sibling detail panels.",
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
      "- All charts accept inline numeric data arrays; wrap charts with ChartCard(children, title?, description?) for titled analytics blocks.",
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
  // Inputs (9)
  "Form",
  "Button",
  "Input",
  "Textarea",
  "Switch",
  "Checkbox",
  "Slider",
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
  "Tone UI (TN-BRAND-111) aesthetic: Radix Sand warm-neutral surfaces, Pure Ink Monochrome hierarchy, and 90/9/1 color restraint.",
  "Never place glass blur surfaces on ordinary layout Cards; use Card variant 'default' or 'subtle'.",
  "Never emit raw HTML tags, inline event handlers (onClick/onChange), dangerouslySetInnerHTML, or unsafe URL schemes (javascript:, data:, vbscript:).",
  "Every data table, timeline, and chart must pass inline array props (columns/rows/data/series/items) rather than fragmented per-cell nodes.",
  "Follow each component's positional parameter order strictly (containers take children first; leaf controls take primary label/content first).",
  "Use ConfirmDialog or ApprovalCard before triggering destructive operations.",
];

export const TONE_OPENUI_EXAMPLES: readonly string[] = [
  `Example 1 — Analytics Overview Card:
root = Card([kpis, chartCard], "Release Health", "Last 7 days production summary")
kpis = Stack([kpi1, kpi2], "horizontal", "md")
kpi1 = KpiCard("Requests", "1.42M", "+8.4%", "up")
kpi2 = KpiCard("P95 Latency", "118ms", "-12ms", "down")
chartCard = ChartCard([bar], "Daily Throughput", "Successful requests (K)")
bar = BarChart([{ label: "Mon", value: 180 }, { label: "Tue", value: 210 }, { label: "Wed", value: 245 }])`,

  `Example 2 — Interactive Form with Controls:
root = Card([form], "Deployment Settings", "Configure rollout parameters")
form = Form([envSelect, trafficSlider, canarySwitch, submitBtn], "Rollout Form")
envSelect = Select([{ value: "staging", label: "Staging" }, { value: "prod", label: "Production" }], "Environment", "staging")
trafficSlider = Slider(25, 0, 100, 5, "Canary Traffic %")
canarySwitch = Switch(true, "Auto-rollback on 5xx spike")
submitBtn = Button("Start Rollout", "primary")`,

  `Example 3 — AI Agent Trace with Approval Gate:
root = Stack([plan, approval, sources], "vertical", "md")
plan = AgentPlanCard("Database Migration Plan", [{ id: "1", title: "Snapshot primary", status: "done" }, { id: "2", title: "Apply schema diff", status: "running" }])
approval = ApprovalCard("Approve production migration", "Requires maintainer sign-off before executing DDL.", "destructive")
sources = SourcesBar([{ title: "Migration Runbook", url: "https://docs.example.com/runbook", sourceName: "Docs" }])`,
];

export const TONE_OPENUI_PROMPT_OPTIONS: OpenUIPromptOptions = {
  preamble:
    "You are generating declarative UI using Tone UI (TN-BRAND-111) components — calm, high-density Radix Sand surfaces with Pure Ink Monochrome contrast.",
  additionalRules: [...TONE_OPENUI_RULES],
  examples: [...TONE_OPENUI_EXAMPLES],
};

// ── Security Helpers (URL & Prop Sanitization) ───────────────────────────────

const INLINE_EVENT_PROP_RE = /^on[A-Z]/;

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
    return safeSteps.length > 0
      ? { ...sanitizePlainShallow(actionValue), steps: safeSteps }
      : undefined;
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

function sanitizePlainShallow(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(obj)) {
    if (FORBIDDEN_OBJECT_KEYS.has(key) || FORBIDDEN_PROP_KEYS.has(key)) continue;
    out[key] = obj[key];
  }
  return out;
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

  // Preserve parsed ElementNode objects untouched at child slots except recursive prop cleaning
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
    if (INLINE_EVENT_PROP_RE.test(key)) {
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

// ── Full 58-Component OpenUI Schema Blueprint (Positional Zod v4 Key Order) ──

interface ToneOpenUIComponentSpec {
  readonly name: string;
  readonly category: ToneComponentCategory;
  readonly description: string;
  readonly whenToUse: string;
  readonly slots: readonly string[];
  readonly bindableProps: readonly string[];
  readonly events: readonly string[];
  readonly supportsAction?: boolean;
  readonly buildProps: (helpers: {
    readonly reactive: <T extends z.ZodTypeAny>(schema: T) => T;
    readonly actionSchema: () => z.ZodTypeAny;
  }) => z.ZodObject<z.ZodRawShape>;
}

const semanticToneEnum = z.enum(["neutral", "info", "success", "warning", "destructive", "ai"]);
const badgeToneEnum = z.enum([
  "neutral",
  "accent",
  "info",
  "success",
  "warning",
  "destructive",
  "ai",
]);
const childrenField = () =>
  z.array(z.unknown()).optional().describe("Child OpenUI component nodes");

const chartPointSchema = z.object({
  label: z.string(),
  value: z.number(),
  series: z.string().optional(),
  color: z.string().optional(),
});

const chartSeriesSchema = z.object({
  key: z.string(),
  label: z.string(),
  values: z.array(z.number()).optional(),
  tone: z.string().optional(),
});

const defaultActionFallbackSchema = () =>
  z.union([
    z.string(),
    z.object({
      type: z.string(),
      url: z.string().optional(),
      message: z.string().optional(),
      params: z.record(z.string(), z.unknown()).optional(),
      steps: z.array(z.record(z.string(), z.unknown())).optional(),
    }),
  ]);

const TONE_OPENUI_58_SPECS: readonly ToneOpenUIComponentSpec[] = [
  // ── 1. Layout (6) ────────────────────────────────────────────────────────
  {
    name: "Card",
    category: "layout",
    description:
      "Structured ToneCard surface container. Positional: Card(children?, title?, description?, variant?, radius?, interactive?).",
    whenToUse: "Group cohesive form sections, KPI summaries, charts, or interactive panels.",
    slots: ["default"],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        children: childrenField(),
        title: z.string().optional().describe("Card heading"),
        description: z.string().optional().describe("Supporting description"),
        variant: z.enum(["default", "subtle"]).optional().describe("Opaque Tone surface hierarchy"),
        radius: z.enum(["md", "lg"]).optional().describe("Concentric outer radius"),
        interactive: z.boolean().optional().describe("Interactive hover elevation"),
      }),
  },
  {
    name: "Stack",
    category: "layout",
    description:
      "Flex layout container for vertical/horizontal rhythm. Positional: Stack(children?, direction?, gap?, align?, justify?, wrap?).",
    whenToUse: "Arrange sibling items horizontally or vertically with semantic Tone spacing.",
    slots: ["default"],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        children: childrenField(),
        direction: z.enum(["vertical", "horizontal"]).optional().describe("Flex axis"),
        gap: z.enum(["xs", "sm", "md", "lg"]).optional().describe("Semantic spacing step"),
        align: z.enum(["start", "center", "end", "stretch"]).optional(),
        justify: z.enum(["start", "between", "end"]).optional(),
        wrap: z.boolean().optional(),
      }),
  },
  {
    name: "Text",
    category: "layout",
    description: "Semantic Tone typography element. Positional: Text(content, variant?, as?).",
    whenToUse: "Display body prose, section headings, captions, muted metadata, or mono readouts.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        content: z.string().describe("Plain text content"),
        variant: z.enum(["body", "caption", "heading", "muted", "mono"]).optional(),
        as: z.enum(["p", "span", "h2", "h3"]).optional(),
      }),
  },
  {
    name: "Label",
    category: "layout",
    description:
      "Accessible form label. Positional: Label(text, htmlFor?, required?, optionalLabel?, disabled?).",
    whenToUse: "Label standalone control groups or read-only property clusters.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        text: z.string().min(1).describe("Accessible label text"),
        htmlFor: z.string().optional(),
        required: z.boolean().optional(),
        optionalLabel: z.string().optional(),
        disabled: z.boolean().optional(),
      }),
  },
  {
    name: "Separator",
    category: "layout",
    description:
      "Hairline section divider. Positional: Separator(orientation?, label?, decorative?).",
    whenToUse: "Separate distinct subsections inside a Card or Stack.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        orientation: z.enum(["horizontal", "vertical"]).optional(),
        label: z.string().optional(),
        decorative: z.boolean().optional(),
      }),
  },
  {
    name: "Collapsible",
    category: "layout",
    description:
      "Single expandable disclosure panel. Positional: Collapsible(trigger, children?, open?, defaultOpen?).",
    whenToUse: "Hide secondary configuration or diagnostic details behind one toggle.",
    slots: ["default"],
    bindableProps: ["open"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        trigger: z.string().min(1).describe("Disclosure heading"),
        children: childrenField(),
        open: reactive(z.boolean().optional()),
        defaultOpen: z.boolean().optional(),
      }),
  },

  // ── 2. Feedback (10) ─────────────────────────────────────────────────────
  {
    name: "Alert",
    category: "feedback",
    description:
      "Inline semantic feedback alert. Positional: Alert(title?, message?, tone?, dismissible?, children?).",
    whenToUse: "Surface validation warnings, errors, confirmations, or AI notes.",
    slots: ["default"],
    bindableProps: [],
    events: ["dismiss"],
    buildProps: () =>
      z.object({
        title: z.string().optional(),
        message: z.string().optional(),
        tone: semanticToneEnum.optional(),
        dismissible: z.boolean().optional(),
        children: childrenField(),
      }),
  },
  {
    name: "Callout",
    category: "feedback",
    description:
      "Editorial notice or cited callout block. Positional: Callout(title?, message?, tone?, cite?, collapsible?, open?, defaultOpen?, children?).",
    whenToUse: "Highlight tips, caveats, AI rationale notes, or cited quotes.",
    slots: ["default"],
    bindableProps: ["open"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        title: z.string().optional(),
        message: z.string().optional(),
        tone: semanticToneEnum.optional(),
        cite: z.string().optional(),
        collapsible: z.boolean().optional(),
        open: reactive(z.boolean().optional()),
        defaultOpen: z.boolean().optional(),
        children: childrenField(),
      }),
  },
  {
    name: "Banner",
    category: "feedback",
    description:
      "Full-width announcement strip. Positional: Banner(title?, message?, tone?, dismissible?, sticky?, children?).",
    whenToUse: "Communicate workspace-wide notices or maintenance status.",
    slots: ["default"],
    bindableProps: [],
    events: ["dismiss"],
    buildProps: () =>
      z.object({
        title: z.string().optional(),
        message: z.string().optional(),
        tone: semanticToneEnum.optional(),
        dismissible: z.boolean().optional(),
        sticky: z.boolean().optional(),
        children: childrenField(),
      }),
  },
  {
    name: "Badge",
    category: "feedback",
    description:
      "Chromeless 1.5px iconic status indicator or neutral chip. Positional: Badge(label, tone?, icon?).",
    whenToUse: "Show compact status indicators or neutral metadata tags.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        label: z.string().describe("Compact status or metadata label"),
        tone: badgeToneEnum.optional(),
        icon: z
          .enum([
            "check",
            "link",
            "pause",
            "clock",
            "info",
            "cpu",
            "shield",
            "sliders",
            "warning",
            "error",
            "up",
            "down",
            "none",
          ])
          .optional(),
      }),
  },
  {
    name: "Progress",
    category: "feedback",
    description:
      "Determinate or indeterminate progress bar. Positional: Progress(value?, max?, label?, tone?, showValue?, indeterminate?, size?).",
    whenToUse: "Track uploads, builds, or multi-step completion.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        value: z.number().min(0).optional(),
        max: z.number().positive().optional(),
        label: z.string().optional(),
        tone: badgeToneEnum.optional(),
        showValue: z.boolean().optional(),
        indeterminate: z.boolean().optional(),
        size: z.enum(["sm", "md"]).optional(),
      }),
  },
  {
    name: "Meter",
    category: "feedback",
    description:
      "Scalar quota & capacity gauge. Positional: Meter(value, min?, max?, label?, tone?, showValue?, segments?).",
    whenToUse: "Visualize storage, token budget, or resource utilization.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        value: z.number(),
        min: z.number().optional(),
        max: z.number().optional(),
        label: z.string().optional(),
        tone: z
          .enum([
            "neutral",
            "accent",
            "info",
            "success",
            "warning",
            "destructive",
            "ai",
            "usage",
            "completion",
          ])
          .optional(),
        showValue: z.boolean().optional(),
        segments: z.number().int().min(2).max(24).optional(),
      }),
  },
  {
    name: "Skeleton",
    category: "feedback",
    description: "Loading placeholder shimmer. Positional: Skeleton(variant?, lines?, rounded?).",
    whenToUse: "Reserve geometry while async content is streaming.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        variant: z.enum(["default", "text", "circle"]).optional(),
        lines: z.number().int().min(1).max(8).optional(),
        rounded: z.enum(["sm", "md", "lg", "full"]).optional(),
      }),
  },
  {
    name: "Kbd",
    category: "feedback",
    description: "Keyboard shortcut keycap. Positional: Kbd(keys, inverted?).",
    whenToUse: "Document keyboard shortcuts alongside hints or actions.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        keys: z.string().min(1),
        inverted: z.boolean().optional(),
      }),
  },
  {
    name: "Avatar",
    category: "feedback",
    description:
      "Identity & presence avatar. Positional: Avatar(name, src?, size?, shape?, status?).",
    whenToUse: "Represent users, reviewers, agents, or workspaces.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        name: z.string().min(1),
        src: z.string().optional(),
        size: z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
        shape: z.enum(["circle", "squircle"]).optional(),
        status: z.enum(["online", "busy", "away", "offline"]).optional(),
      }),
  },
  {
    name: "StatusView",
    category: "feedback",
    description:
      "Empty, error, or completion status block. Positional: StatusView(title, description?, tone?, actionLabel?, children?).",
    whenToUse: "Display structured empty states, access notices, or completion confirmations.",
    slots: ["default"],
    bindableProps: [],
    events: ["action"],
    buildProps: () =>
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        tone: semanticToneEnum.optional(),
        actionLabel: z.string().optional(),
        children: childrenField(),
      }),
  },

  // ── 3. Inputs (9) ────────────────────────────────────────────────────────
  {
    name: "Form",
    category: "input",
    description:
      "Validated form container. Positional: Form(children?, title?, description?, submitLabel?, name?).",
    whenToUse: "Collect multi-field user input with declarative validation and submit handling.",
    slots: ["default"],
    bindableProps: [],
    events: ["submit", "reset"],
    buildProps: () =>
      z.object({
        children: childrenField(),
        title: z.string().optional(),
        description: z.string().optional(),
        submitLabel: z.string().optional(),
        name: z.string().optional(),
      }),
  },
  {
    name: "Button",
    category: "input",
    description:
      "Interactive ToneButton with tactile bevel. Positional: Button(label, variant?, size?, action?, disabled?, loading?, type?).",
    whenToUse: "Trigger state updates, form submissions, or declared host actions.",
    slots: [],
    bindableProps: [],
    events: ["press"],
    supportsAction: true,
    buildProps: ({ actionSchema }) =>
      z.object({
        label: z.string().min(1),
        variant: z
          .enum(["primary", "secondary", "ghost", "destructive", "link", "accent"])
          .optional(),
        size: z.enum(["xs", "sm", "md", "lg"]).optional(),
        action: actionSchema().optional(),
        disabled: z.boolean().optional(),
        loading: z.boolean().optional(),
        type: z.enum(["button", "submit", "reset"]).optional(),
      }),
  },
  {
    name: "Input",
    category: "input",
    description:
      "Single-line text input. Positional: Input(label?, value?, placeholder?, type?, name?, disabled?, error?).",
    whenToUse: "Collect free-form text, emails, search queries, or URLs.",
    slots: [],
    bindableProps: ["value"],
    events: ["change", "clear"],
    buildProps: ({ reactive }) =>
      z.object({
        label: z.string().optional(),
        value: reactive(z.string().optional()),
        placeholder: z.string().optional(),
        type: z.enum(["text", "email", "number", "password", "search", "url"]).optional(),
        name: z.string().optional(),
        disabled: z.boolean().optional(),
        error: z.union([z.string(), z.boolean()]).optional(),
      }),
  },
  {
    name: "Textarea",
    category: "input",
    description:
      "Multi-line text area. Positional: Textarea(label?, value?, placeholder?, rows?, name?, maxLength?, disabled?).",
    whenToUse: "Collect release notes, prompts, or multi-sentence feedback.",
    slots: [],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        label: z.string().optional(),
        value: reactive(z.string().optional()),
        placeholder: z.string().optional(),
        rows: z.number().int().min(1).max(24).optional(),
        name: z.string().optional(),
        maxLength: z.number().int().min(1).optional(),
        disabled: z.boolean().optional(),
      }),
  },
  {
    name: "Switch",
    category: "input",
    description:
      "Immediate boolean toggle. Positional: Switch(checked?, label?, description?, tone?, disabled?, name?).",
    whenToUse: "Toggle binary preferences or feature flags that apply immediately.",
    slots: [],
    bindableProps: ["checked"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        checked: reactive(z.boolean().optional()),
        label: z.string().optional(),
        description: z.string().optional(),
        tone: z.enum(["primary", "accent"]).optional(),
        disabled: z.boolean().optional(),
        name: z.string().optional(),
      }),
  },
  {
    name: "Checkbox",
    category: "input",
    description:
      "Boolean or tri-state checkbox. Positional: Checkbox(checked?, label?, description?, disabled?, required?, name?).",
    whenToUse: "Confirm checklists, prerequisites, or multi-select form options.",
    slots: [],
    bindableProps: ["checked"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        checked: reactive(z.union([z.boolean(), z.literal("indeterminate")]).optional()),
        label: z.string().optional(),
        description: z.string().optional(),
        disabled: z.boolean().optional(),
        required: z.boolean().optional(),
        name: z.string().optional(),
      }),
  },
  {
    name: "Slider",
    category: "input",
    description:
      "Continuous or stepped range slider. Positional: Slider(value?, min?, max?, step?, label?, showValue?, disabled?).",
    whenToUse: "Adjust bounded numeric parameters such as traffic %, temperature, or budgets.",
    slots: [],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        value: reactive(z.union([z.number(), z.tuple([z.number(), z.number()])]).optional()),
        min: z.number().optional(),
        max: z.number().optional(),
        step: z.number().positive().optional(),
        label: z.string().optional(),
        showValue: z.boolean().optional(),
        disabled: z.boolean().optional(),
      }),
  },
  {
    name: "Select",
    category: "input",
    description:
      "Single-choice dropdown menu. Positional: Select(options, label?, value?, placeholder?, disabled?, name?).",
    whenToUse: "Choose one value from 3+ predefined options.",
    slots: [],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              description: z.string().optional(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1),
        label: z.string().optional(),
        value: reactive(z.string().optional()),
        placeholder: z.string().optional(),
        disabled: z.boolean().optional(),
        name: z.string().optional(),
      }),
  },
  {
    name: "SegmentedControl",
    category: "input",
    description:
      "Compact mutually exclusive mode switch. Positional: SegmentedControl(options, value?, defaultValue?, size?, fullWidth?).",
    whenToUse: "Switch between 2-5 short sibling modes (e.g., Day/Week/Month).",
    slots: [],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        options: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1),
        value: reactive(z.string().optional()),
        defaultValue: z.string().optional(),
        size: z.enum(["sm", "md"]).optional(),
        fullWidth: z.boolean().optional(),
      }),
  },

  // ── 4. Navigation (3) ────────────────────────────────────────────────────
  {
    name: "Tabs",
    category: "navigation",
    description:
      "Accessible tabbed view container. Positional: Tabs(items, value?, defaultValue?, children?, orientation?).",
    whenToUse: "Organize sibling views or detail panes within one workspace.",
    slots: ["default"],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        items: z
          .array(
            z.object({
              value: z.string(),
              label: z.string(),
              badge: z.union([z.string(), z.number()]).optional(),
              disabled: z.boolean().optional(),
              content: z.string().optional(),
            })
          )
          .min(1),
        value: reactive(z.string().optional()),
        defaultValue: z.string().optional(),
        children: childrenField(),
        orientation: z.enum(["horizontal", "vertical"]).optional(),
      }),
  },
  {
    name: "Accordion",
    category: "navigation",
    description:
      "Multi-section progressive disclosure list. Positional: Accordion(items, type?, value?, defaultValue?).",
    whenToUse: "Present FAQs, grouped diagnostics, or collapsible policy sections.",
    slots: [],
    bindableProps: ["value"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        items: z
          .array(
            z.object({
              id: z.string().min(1),
              title: z.string().min(1),
              meta: z.string().optional(),
              content: z.string(),
              disabled: z.boolean().optional(),
            })
          )
          .min(1),
        type: z.enum(["single", "multiple"]).optional(),
        value: reactive(z.array(z.string()).optional()),
        defaultValue: z.array(z.string()).optional(),
      }),
  },
  {
    name: "Breadcrumb",
    category: "navigation",
    description: "Hierarchical location trail. Positional: Breadcrumb(items, maxItems?).",
    whenToUse: "Show parent/child drill-in paths.",
    slots: [],
    bindableProps: [],
    events: ["navigate"],
    buildProps: () =>
      z.object({
        items: z
          .array(
            z.object({
              label: z.string().min(1),
              href: z.string().optional(),
            })
          )
          .min(1),
        maxItems: z.number().int().min(3).optional(),
      }),
  },

  // ── 5. Data (6) ──────────────────────────────────────────────────────────
  {
    name: "KpiCard",
    category: "data",
    description:
      "Key performance indicator card with optional delta & sparkline. Positional: KpiCard(title, value, delta?, trend?, subtitle?, sparkline?).",
    whenToUse: "Highlight a headline metric with directional delta and optional trend.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        title: z.string().min(1),
        value: z.union([z.string(), z.number()]),
        delta: z.string().optional(),
        trend: z.enum(["up", "down", "neutral"]).optional(),
        subtitle: z.string().optional(),
        sparkline: z.array(z.number()).optional(),
      }),
  },
  {
    name: "DataTable",
    category: "data",
    description:
      "Structured sortable/filterable table with inline columns & rows. Positional: DataTable(columns, rows, caption?, searchable?, dense?).",
    whenToUse: "Present structured tabular datasets cleanly.",
    slots: [],
    bindableProps: [],
    events: ["rowClick", "sort"],
    buildProps: () =>
      z.object({
        columns: z
          .array(
            z.object({
              key: z.string().min(1),
              label: z.string().min(1),
              align: z.enum(["left", "center", "right"]).optional(),
              type: z.enum(["string", "number", "badge", "date", "url"]).optional(),
            })
          )
          .min(1),
        rows: z.array(z.record(z.string(), z.unknown())),
        caption: z.string().optional(),
        searchable: z.boolean().optional(),
        dense: z.boolean().optional(),
      }),
  },
  {
    name: "VirtualDataGrid",
    category: "data",
    description:
      "Virtualized high-row-count data grid. Positional: VirtualDataGrid(columns, rows, height?, rowHeight?).",
    whenToUse: "Display large datasets (>100 rows) with smooth scroll performance.",
    slots: [],
    bindableProps: [],
    events: ["rowClick"],
    buildProps: () =>
      z.object({
        columns: z
          .array(
            z.object({
              key: z.string().min(1),
              label: z.string().min(1),
              width: z.number().optional(),
              align: z.enum(["left", "center", "right"]).optional(),
            })
          )
          .min(1),
        rows: z.array(z.record(z.string(), z.unknown())),
        height: z.number().positive().optional(),
        rowHeight: z.number().positive().optional(),
      }),
  },
  {
    name: "CodeBlock",
    category: "data",
    description:
      "Syntax-aware monospace code block. Positional: CodeBlock(code, language?, title?, showLineNumbers?).",
    whenToUse: "Present source code, CLI snippets, JSON configs, or SQL queries.",
    slots: [],
    bindableProps: [],
    events: ["copy"],
    buildProps: () =>
      z.object({
        code: z.string(),
        language: z.string().optional(),
        title: z.string().optional(),
        showLineNumbers: z.boolean().optional(),
      }),
  },
  {
    name: "Markdown",
    category: "data",
    description: "Sanitized Markdown prose block. Positional: Markdown(content, dense?).",
    whenToUse: "Render rich formatted text with headings, lists, links, and inline code.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        content: z.string(),
        dense: z.boolean().optional(),
      }),
  },
  {
    name: "Timeline",
    category: "data",
    description: "Chronological activity or step timeline. Positional: Timeline(items, compact?).",
    whenToUse: "Show deployment events, audit history, or sequential steps.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        items: z
          .array(
            z.object({
              title: z.string().min(1),
              description: z.string().optional(),
              timestamp: z.string().optional(),
              tone: semanticToneEnum.optional(),
            })
          )
          .min(1),
        compact: z.boolean().optional(),
      }),
  },

  // ── 6. Charts (11) ───────────────────────────────────────────────────────
  {
    name: "ChartCard",
    category: "charts",
    description:
      "Titled frame wrapping one or more Tone chart visualizations. Positional: ChartCard(children?, title?, description?, footer?).",
    whenToUse: "Give any chart a consistent header, subtitle, and optional footnote.",
    slots: ["default"],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        children: childrenField(),
        title: z.string().optional(),
        description: z.string().optional(),
        footer: z.string().optional(),
      }),
  },
  {
    name: "BarChart",
    category: "charts",
    description:
      "Categorical bar chart (grouped/stacked/horizontal). Positional: BarChart(data, series?, variant?, orientation?, xLabel?, yLabel?, height?).",
    whenToUse: "Compare categorical magnitudes across periods or segments.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(z.record(z.string(), z.unknown())),
        series: z.array(chartSeriesSchema).optional(),
        variant: z.enum(["grouped", "stacked"]).optional(),
        orientation: z.enum(["vertical", "horizontal"]).optional(),
        xLabel: z.string().optional(),
        yLabel: z.string().optional(),
        height: z.number().positive().optional(),
      }),
  },
  {
    name: "LineAreaChart",
    category: "charts",
    description:
      "Time-series line or area chart. Positional: LineAreaChart(data, series?, area?, smooth?, xLabel?, yLabel?, height?).",
    whenToUse: "Visualize continuous trends over time.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(z.record(z.string(), z.unknown())),
        series: z.array(chartSeriesSchema).optional(),
        area: z.boolean().optional(),
        smooth: z.boolean().optional(),
        xLabel: z.string().optional(),
        yLabel: z.string().optional(),
        height: z.number().positive().optional(),
      }),
  },
  {
    name: "DonutChart",
    category: "charts",
    description:
      "Proportional donut/pie chart. Positional: DonutChart(data, centerLabel?, centerValue?, showLegend?, height?).",
    whenToUse: "Show part-to-whole distribution across 2-7 slices.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(chartPointSchema),
        centerLabel: z.string().optional(),
        centerValue: z.union([z.string(), z.number()]).optional(),
        showLegend: z.boolean().optional(),
        height: z.number().positive().optional(),
      }),
  },
  {
    name: "Sparkline",
    category: "charts",
    description: "Compact inline trend sparkline. Positional: Sparkline(data, tone?, height?).",
    whenToUse: "Embed minimal trend lines inside compact tables or metric rows.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(z.number()),
        tone: badgeToneEnum.optional(),
        height: z.number().positive().optional(),
      }),
  },
  {
    name: "BreakdownBar",
    category: "charts",
    description:
      "Single horizontal stacked proportional breakdown bar. Positional: BreakdownBar(items, showLegend?, unit?).",
    whenToUse: "Show compact percentage/storage splits across categories.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        items: z.array(
          z.object({
            label: z.string(),
            value: z.number(),
            tone: z.string().optional(),
          })
        ),
        showLegend: z.boolean().optional(),
        unit: z.string().optional(),
      }),
  },
  {
    name: "ComboChart",
    category: "charts",
    description:
      "Combined bar + line dual-metric chart. Positional: ComboChart(data, barKey, lineKey, xKey?, height?).",
    whenToUse: "Correlate volume bars with a rate/percentage overlay line.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(z.record(z.string(), z.unknown())),
        barKey: z.string(),
        lineKey: z.string(),
        xKey: z.string().optional(),
        height: z.number().positive().optional(),
      }),
  },
  {
    name: "HeatmapGrid",
    category: "charts",
    description:
      "Calendar/activity intensity heatmap grid. Positional: HeatmapGrid(data, title?, max?).",
    whenToUse: "Visualize daily activity density or commit streaks.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        data: z.array(
          z.object({
            date: z.string(),
            value: z.number(),
            label: z.string().optional(),
          })
        ),
        title: z.string().optional(),
        max: z.number().positive().optional(),
      }),
  },
  {
    name: "MatrixHeatmap",
    category: "charts",
    description:
      "2D row × column correlation/latency matrix heatmap. Positional: MatrixHeatmap(rows, columns, values, unit?).",
    whenToUse: "Compare intensity across two categorical axes.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        rows: z.array(z.string()),
        columns: z.array(z.string()),
        values: z.array(z.array(z.number())),
        unit: z.string().optional(),
      }),
  },
  {
    name: "FunnelChart",
    category: "charts",
    description:
      "Stage-by-stage conversion funnel chart. Positional: FunnelChart(stages, showConversion?).",
    whenToUse: "Visualize conversion drop-off across ordered pipeline stages.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        stages: z.array(
          z.object({
            label: z.string(),
            value: z.number(),
          })
        ),
        showConversion: z.boolean().optional(),
      }),
  },
  {
    name: "RadialGauge",
    category: "charts",
    description:
      "Circular radial gauge / ring indicator. Positional: RadialGauge(value, max?, label?, unit?, tone?).",
    whenToUse: "Highlight a single bounded score, SLA attainment, or quota ratio.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        value: z.number(),
        max: z.number().positive().optional(),
        label: z.string().optional(),
        unit: z.string().optional(),
        tone: badgeToneEnum.optional(),
      }),
  },

  // ── 7. Overlays (4) ──────────────────────────────────────────────────────
  {
    name: "Dialog",
    category: "overlay",
    description:
      "Modal dialog overlay. Positional: Dialog(title, children?, description?, open?, triggerLabel?).",
    whenToUse: "Present focused detail inspection or secondary workflows in a modal.",
    slots: ["default"],
    bindableProps: ["open"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        title: z.string().min(1),
        children: childrenField(),
        description: z.string().optional(),
        open: reactive(z.boolean().optional()),
        triggerLabel: z.string().optional(),
      }),
  },
  {
    name: "Sheet",
    category: "overlay",
    description:
      "Slide-over side sheet panel. Positional: Sheet(title, children?, side?, description?, open?, triggerLabel?).",
    whenToUse: "Inspect rich detail or edit settings without leaving the main canvas.",
    slots: ["default"],
    bindableProps: ["open"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        title: z.string().min(1),
        children: childrenField(),
        side: z.enum(["right", "left", "top", "bottom"]).optional(),
        description: z.string().optional(),
        open: reactive(z.boolean().optional()),
        triggerLabel: z.string().optional(),
      }),
  },
  {
    name: "Drawer",
    category: "overlay",
    description:
      "Bottom drawer tray. Positional: Drawer(title, children?, description?, open?, triggerLabel?).",
    whenToUse: "Surface secondary details or mobile-friendly sheet panels from the bottom edge.",
    slots: ["default"],
    bindableProps: ["open"],
    events: ["change"],
    buildProps: ({ reactive }) =>
      z.object({
        title: z.string().min(1),
        children: childrenField(),
        description: z.string().optional(),
        open: reactive(z.boolean().optional()),
        triggerLabel: z.string().optional(),
      }),
  },
  {
    name: "ConfirmDialog",
    category: "overlay",
    description:
      "Explicit confirmation dialog for impactful actions. Positional: ConfirmDialog(title, description?, confirmLabel?, cancelLabel?, tone?, open?, action?).",
    whenToUse: "Gate irreversible or high-risk actions with explicit user confirmation.",
    slots: [],
    bindableProps: ["open"],
    events: ["confirm", "cancel"],
    supportsAction: true,
    buildProps: ({ reactive, actionSchema }) =>
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        confirmLabel: z.string().optional(),
        cancelLabel: z.string().optional(),
        tone: z.enum(["neutral", "warning", "destructive"]).optional(),
        open: reactive(z.boolean().optional()),
        action: actionSchema().optional(),
      }),
  },

  // ── 8. AI (9) ────────────────────────────────────────────────────────────
  {
    name: "ReasoningPanel",
    category: "ai",
    description:
      "Collapsible AI chain-of-thought / reasoning trace. Positional: ReasoningPanel(content, title?, durationMs?, defaultOpen?).",
    whenToUse: "Present model reasoning transparently without cluttering the primary answer.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        content: z.string(),
        title: z.string().optional(),
        durationMs: z.number().nonnegative().optional(),
        defaultOpen: z.boolean().optional(),
      }),
  },
  {
    name: "SourcesBar",
    category: "ai",
    description:
      "Inline citation strip for verified external/internal references. Positional: SourcesBar(items, label?).",
    whenToUse: "Attach clickable citations backed by safe http/https URLs.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        items: z.array(
          z.object({
            title: z.string().min(1),
            url: z.string().optional(),
            sourceName: z.string().optional(),
          })
        ),
        label: z.string().optional(),
      }),
  },
  {
    name: "DiffViewer",
    category: "ai",
    description:
      "Structured code or config diff preview. Positional: DiffViewer(before, after, filename?, language?).",
    whenToUse: "Review proposed file edits or configuration changes before applying.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        before: z.string(),
        after: z.string(),
        filename: z.string().optional(),
        language: z.string().optional(),
      }),
  },
  {
    name: "ToolTrace",
    category: "ai",
    description: "Multi-step tool execution timeline. Positional: ToolTrace(steps, title?).",
    whenToUse: "Show an ordered trace of agent tool invocations and timings.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        steps: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            status: z.enum(["pending", "running", "completed", "error"]),
            durationMs: z.number().optional(),
            summary: z.string().optional(),
          })
        ),
        title: z.string().optional(),
      }),
  },
  {
    name: "ToolCallCard",
    category: "ai",
    description:
      "Single tool call argument & result inspector. Positional: ToolCallCard(name, status?, args?, result?, error?).",
    whenToUse: "Inspect the input arguments and returned payload of one tool invocation.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        name: z.string().min(1),
        status: z.enum(["pending", "running", "completed", "error"]).optional(),
        args: z.record(z.string(), z.unknown()).optional(),
        result: z.unknown().optional(),
        error: z.string().optional(),
      }),
  },
  {
    name: "AgentPlanCard",
    category: "ai",
    description:
      "Structured agent execution checklist. Positional: AgentPlanCard(title, steps, status?).",
    whenToUse: "Display multi-step agent plans with live step completion status.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        title: z.string().min(1),
        steps: z.array(
          z.object({
            id: z.string(),
            title: z.string(),
            status: z.enum(["pending", "running", "done", "failed", "skipped"]),
            detail: z.string().optional(),
          })
        ),
        status: z.enum(["planning", "running", "completed", "failed"]).optional(),
      }),
  },
  {
    name: "TokenMeter",
    category: "ai",
    description:
      "Context window & token consumption gauge. Positional: TokenMeter(used, limit, label?, breakdown?).",
    whenToUse: "Surface prompt/completion token budgets cleanly.",
    slots: [],
    bindableProps: [],
    events: [],
    buildProps: () =>
      z.object({
        used: z.number().nonnegative(),
        limit: z.number().positive(),
        label: z.string().optional(),
        breakdown: z
          .array(
            z.object({
              label: z.string(),
              tokens: z.number().nonnegative(),
            })
          )
          .optional(),
      }),
  },
  {
    name: "ApprovalCard",
    category: "ai",
    description:
      "Human-in-the-loop (HITL) approval gate card. Positional: ApprovalCard(title, description?, risk?, approveLabel?, rejectLabel?, action?).",
    whenToUse: "Request explicit user approval prior to write or destructive agent actions.",
    slots: [],
    bindableProps: [],
    events: ["approve", "reject"],
    supportsAction: true,
    buildProps: ({ actionSchema }) =>
      z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        risk: z.enum(["safe", "confirm", "destructive"]).optional(),
        approveLabel: z.string().optional(),
        rejectLabel: z.string().optional(),
        action: actionSchema().optional(),
      }),
  },
  {
    name: "ContextTray",
    category: "ai",
    description:
      "Attached context files, records, or memories tray. Positional: ContextTray(items, title?).",
    whenToUse: "Display active context attachments included in the agent prompt.",
    slots: [],
    bindableProps: [],
    events: ["remove"],
    buildProps: () =>
      z.object({
        items: z.array(
          z.object({
            id: z.string(),
            label: z.string(),
            kind: z.enum(["file", "url", "snippet", "tool", "memory"]).optional(),
            url: z.string().optional(),
            meta: z.string().optional(),
          })
        ),
        title: z.string().optional(),
      }),
  },
];

const SPEC_BY_NAME: ReadonlyMap<string, ToneOpenUIComponentSpec> = new Map(
  TONE_OPENUI_58_SPECS.map((spec) => [spec.name, spec])
);

// ── Framework Bridges (React 58 + Vue 37+) ───────────────────────────────────

export type ToneOpenUIFramework = "react" | "vue";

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

export interface CreateToneOpenUILibraryOptions {
  /** Target UI framework bridge (`"react"` default for 58 components, `"vue"` for 37+ SFCs). */
  readonly framework?: ToneOpenUIFramework;
  /** Optional ToneCatalog to inherit/merge custom Zod schemas and actions from. */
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

const identityReactive = <T extends z.ZodTypeAny>(s: T): T => s;

function buildReactComponentWrapper(
  componentName: string,
  hasChildrenSlot: boolean,
  targetComponent: unknown,
  options: CreateToneOpenUILibraryOptions
): (renderProps: OpenUIComponentRenderProps) => unknown {
  const { createElement, onSecurityBlock, onAction } = options;

  return function ToneOpenUIReactBridge({ props, renderNode, statementId }) {
    const safeProps = sanitizeOpenUIRenderProps(props, componentName, onSecurityBlock);
    const rawChildren = safeProps.children;
    if ("children" in safeProps) {
      delete safeProps.children;
    }

    const renderedChildren =
      hasChildrenSlot && rawChildren !== undefined ? renderNode(rawChildren) : undefined;

    if (onAction && safeProps.action !== undefined) {
      const boundAction = safeProps.action;
      safeProps.onAction = () => onAction(boundAction, { component: componentName, statementId });
    }

    if (targetComponent === undefined || targetComponent === null) {
      return {
        $$toneFallback: true,
        component: componentName,
        statementId,
        props: safeProps,
        children: renderedChildren,
      };
    }

    if (createElement) {
      return renderedChildren !== undefined
        ? createElement(targetComponent, safeProps, renderedChildren)
        : createElement(targetComponent, safeProps);
    }

    if (typeof targetComponent === "function") {
      const invoke = targetComponent as (p: Record<string, unknown>) => unknown;
      return invoke(
        renderedChildren !== undefined ? { ...safeProps, children: renderedChildren } : safeProps
      );
    }

    return {
      component: targetComponent,
      props: safeProps,
      children: renderedChildren,
    };
  };
}

function buildVueComponentWrapper(
  componentName: string,
  hasChildrenSlot: boolean,
  targetComponent: unknown,
  factory: OpenUIFactory,
  options: CreateToneOpenUILibraryOptions
): Record<string, unknown> {
  const { h, onSecurityBlock, onAction } = options;
  const renderPropDecl = factory.componentRenderProps ?? DEFAULT_VUE_COMPONENT_RENDER_PROPS;

  return {
    name: `ToneOpenUI${componentName}`,
    props: renderPropDecl,
    setup(renderProps: OpenUIComponentRenderProps) {
      return () => {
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
          hasChildrenSlot && rawChildren !== undefined
            ? renderProps.renderNode(rawChildren)
            : undefined;

        if (onAction && safeProps.action !== undefined) {
          const boundAction = safeProps.action;
          safeProps.onAction = () =>
            onAction(boundAction, {
              component: componentName,
              statementId: renderProps.statementId,
            });
        }

        if (targetComponent === undefined || targetComponent === null) {
          return {
            $$toneVueFallback: true,
            component: componentName,
            statementId: renderProps.statementId,
            props: safeProps,
            children: renderedChildren,
          };
        }

        if (h) {
          return renderedChildren !== undefined
            ? h(targetComponent, safeProps, { default: () => renderedChildren })
            : h(targetComponent, safeProps);
        }

        if (typeof targetComponent === "function") {
          const invoke = targetComponent as (
            p: Record<string, unknown>,
            ctx?: { slots?: { default?: () => unknown } }
          ) => unknown;
          return invoke(
            safeProps,
            renderedChildren !== undefined
              ? { slots: { default: () => renderedChildren } }
              : undefined
          );
        }

        return {
          component: targetComponent,
          props: safeProps,
          slots: renderedChildren !== undefined ? { default: renderedChildren } : undefined,
        };
      };
    },
  };
}

function buildComponentPropsSchema(
  spec: ToneOpenUIComponentSpec,
  factory: OpenUIFactory,
  catalog?: ToneCatalog
): z.ZodObject<z.ZodRawShape> {
  const reactiveHelper = factory.reactive ?? (<T extends z.ZodTypeAny>(schema: T): T => schema);
  const actionHelper = factory.action ?? defaultActionFallbackSchema;

  // Use custom catalog override if present AND not one of the 58 built-in definitions
  // (or augment catalog's schema with a leading `children` slot for positional ergonomics).
  if (catalog && catalog.hasComponent(spec.name)) {
    const built = spec.buildProps({ reactive: reactiveHelper, actionSchema: actionHelper });
    return built;
  }

  return spec.buildProps({ reactive: reactiveHelper, actionSchema: actionHelper });
}

function buildCustomCatalogComponentSchema(
  name: string,
  catalog: ToneCatalog
): z.ZodObject<z.ZodRawShape> {
  const def = catalog.components[name]!;
  const hasSlot = (def.slots?.length ?? 0) > 0;
  if (!hasSlot) return def.props;
  const shape = def.props.shape as z.ZodRawShape;
  if ("children" in shape) return def.props;
  return z.object({
    children: childrenField(),
    ...shape,
  });
}

/**
 * Registers Tone UI's 58 standard components (React) or 37+ Vue 3 SFCs into an
 * OpenUI `Library` using dependency injection (`@openuidev/react-lang` or `@openuidev/vue-lang`).
 *
 * Zero `@openuidev/*` runtime dependency: pass the factory imported by the host app.
 */
export function createToneOpenUILibrary<C = unknown>(
  factory: OpenUIFactory<C>,
  componentsMap: Readonly<Record<string, unknown>> = {},
  options: CreateToneOpenUILibraryOptions = {}
): OpenUILibrary<C> {
  const framework: ToneOpenUIFramework = options.framework ?? "react";
  const catalog = options.catalog;

  // Determine candidate component names in canonical order
  const baseNames: string[] =
    framework === "vue" &&
    options.vueCoreOnly &&
    !options.includeComponents &&
    !options.includeGroups
      ? [...TONE_OPENUI_VUE_CORE_COMPONENTS]
      : [...TONE_OPENUI_COMPONENT_NAMES];

  // Append any extra custom components from an extended ToneCatalog
  if (catalog) {
    for (const name of Object.keys(catalog.components)) {
      if (!SPEC_BY_NAME.has(name) && !baseNames.includes(name)) {
        baseNames.push(name);
      }
    }
  }

  const groupFilter =
    options.includeGroups && options.includeGroups.length > 0
      ? new Set<ToneComponentCategory>(options.includeGroups)
      : null;
  const nameFilter =
    options.includeComponents && options.includeComponents.length > 0
      ? new Set<string>(options.includeComponents)
      : null;

  const selectedNames = baseNames.filter((name) => {
    if (options.onlyProvidedComponents && !Object.hasOwn(componentsMap, name)) {
      return false;
    }
    const spec = SPEC_BY_NAME.get(name);
    const category = spec?.category ?? catalog?.components[name]?.category;
    const inGroup = groupFilter ? Boolean(category && groupFilter.has(category)) : false;
    const inName = nameFilter ? nameFilter.has(name) : false;
    if (groupFilter && nameFilter) return inGroup || inName;
    if (groupFilter) return inGroup;
    if (nameFilter) return inName;
    return true;
  });

  const definedComponents: OpenUIDefinedComponent<z.ZodObject<z.ZodRawShape>, C>[] = [];

  for (const name of selectedNames) {
    const spec = SPEC_BY_NAME.get(name);
    const catalogComp = catalog?.components[name];
    const propsSchema = spec
      ? buildComponentPropsSchema(spec, factory as OpenUIFactory, catalog)
      : buildCustomCatalogComponentSchema(name, catalog!);
    const hasChildrenSlot = spec ? spec.slots.length > 0 : (catalogComp?.slots?.length ?? 0) > 0;
    const description =
      spec?.description ?? catalogComp?.description ?? `Tone UI ${name} component.`;

    const targetComponent = Object.hasOwn(componentsMap, name) ? componentsMap[name] : undefined;

    const wrapped =
      framework === "vue"
        ? buildVueComponentWrapper(
            name,
            hasChildrenSlot,
            targetComponent,
            factory as OpenUIFactory,
            options
          )
        : buildReactComponentWrapper(name, hasChildrenSlot, targetComponent, options);

    const defined = factory.defineComponent({
      name,
      props: propsSchema,
      description,
      component: wrapped as C,
    });
    definedComponents.push(defined);
  }

  const selectedSet = new Set(selectedNames);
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
  const customMembers = selectedNames.filter((n) => !SPEC_BY_NAME.has(n));
  if (customMembers.length > 0) {
    filteredGroups.push({
      name: "Custom",
      components: customMembers,
    });
  }

  const requestedRoot = options.root ?? "Card";
  const resolvedRoot = selectedSet.has(requestedRoot) ? requestedRoot : selectedNames[0];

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
    const items = isPlainObject(schema.items)
      ? formatSimpleJsonSchemaType(schema.items)
      : "unknown";
    return `${items}[]`;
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
 * covering all 58 Tone UI components (plus any custom components/actions from `catalog`).
 */
export function exportToneOpenUILibraryManifest(
  catalog?: ToneCatalog,
  options: ExportToneOpenUIManifestOptions = {}
): ToneOpenUILibraryManifest {
  const groupFilter =
    options.includeGroups && options.includeGroups.length > 0
      ? new Set<ToneComponentCategory>(options.includeGroups)
      : null;
  const nameFilter =
    options.includeComponents && options.includeComponents.length > 0
      ? new Set<string>(options.includeComponents)
      : null;

  const components: Record<string, ToneOpenUIManifestComponent> = {};
  const allNames: string[] = [...TONE_OPENUI_COMPONENT_NAMES];
  if (catalog) {
    for (const name of Object.keys(catalog.components)) {
      if (!SPEC_BY_NAME.has(name) && !allNames.includes(name)) {
        allNames.push(name);
      }
    }
  }

  for (const name of allNames) {
    const spec = SPEC_BY_NAME.get(name);
    const catalogComp = catalog?.components[name];
    const category: ToneComponentCategory = spec?.category ?? catalogComp?.category ?? "layout";

    const inGroup = groupFilter ? groupFilter.has(category) : false;
    const inName = nameFilter ? nameFilter.has(name) : false;
    if (groupFilter && nameFilter) {
      if (!inGroup && !inName) continue;
    } else if (groupFilter && !inGroup) {
      continue;
    } else if (nameFilter && !inName) {
      continue;
    }

    const zodSchema = spec
      ? spec.buildProps({ reactive: identityReactive, actionSchema: defaultActionFallbackSchema })
      : buildCustomCatalogComponentSchema(name, catalog!);

    const rawJsonSchema = z.toJSONSchema(zodSchema, { target: "draft-2020-12" }) as Record<
      string,
      unknown
    >;
    const jsonSchema: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rawJsonSchema)) {
      if (k === "$schema") continue;
      jsonSchema[k] = v;
    }

    const positionalParams = extractPositionalParams(zodSchema, jsonSchema);
    const signature = formatOpenUISignature(name, positionalParams);

    components[name] = {
      name,
      category,
      description: spec?.description ?? catalogComp?.description ?? `Tone UI ${name}`,
      whenToUse: spec?.whenToUse ?? catalogComp?.whenToUse ?? "",
      slots: spec?.slots ?? catalogComp?.slots ?? [],
      bindableProps: spec?.bindableProps ?? catalogComp?.bindableProps ?? [],
      events: spec?.events ?? catalogComp?.events ?? [],
      signature,
      positionalParams,
      jsonSchema,
    };
  }

  const includedSet = new Set(Object.keys(components));
  const componentGroups: OpenUIComponentGroup[] = [];
  for (const group of TONE_OPENUI_GROUPS) {
    const members = group.components.filter((c) => includedSet.has(c));
    if (members.length > 0) {
      componentGroups.push({
        name: group.name,
        components: members,
        ...(group.notes ? { notes: [...group.notes] } : {}),
      });
    }
  }
  const extraCustom = Object.keys(components).filter((n) => !SPEC_BY_NAME.has(n));
  if (extraCustom.length > 0) {
    componentGroups.push({ name: "Custom", components: extraCustom });
  }

  const actions: Record<
    string,
    {
      readonly description: string;
      readonly risk: string;
      readonly paramsSchema: Record<string, unknown>;
    }
  > = {};
  if (catalog) {
    for (const [actName, actDef] of Object.entries(catalog.actions)) {
      const rawParams = z.toJSONSchema(actDef.params, { target: "draft-2020-12" }) as Record<
        string,
        unknown
      >;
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
  }

  const requestedRoot = options.root ?? "Card";
  const resolvedRoot = includedSet.has(requestedRoot)
    ? requestedRoot
    : (Object.keys(components)[0] ?? "Card");

  return {
    schemaVersion: "1.0",
    id: options.id ?? "tone-ui",
    name: options.name ?? catalog?.name ?? "Tone UI OpenUI Library",
    version: options.version ?? catalog?.version ?? "1.1.0",
    root: resolvedRoot,
    generatedBy: "@tone-ui/json-render/openui",
    componentCount: Object.keys(components).length,
    componentGroups,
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

      const buildJSONSchema = (): OpenUILibraryJSONSchema => {
        const $defs: Record<string, Record<string, unknown>> = {};
        const properties: Record<string, unknown> = {};
        for (const [name, comp] of Object.entries(componentsRecord)) {
          const raw = z.toJSONSchema(comp.props, { target: "draft-2020-12" }) as Record<
            string,
            unknown
          >;
          const cleaned: Record<string, unknown> = {};
          for (const [k, v] of Object.entries(raw)) {
            if (k === "$schema") continue;
            cleaned[k] = v;
          }
          if (comp.description) cleaned.description = comp.description;
          $defs[name] = cleaned;
          properties[name] = { $ref: `#/$defs/${name}` };
        }
        return { $defs, properties };
      };

      const buildPromptSpecs = (): Record<string, OpenUIComponentPromptSpec> => {
        const specs: Record<string, OpenUIComponentPromptSpec> = {};
        for (const [name, comp] of Object.entries(componentsRecord)) {
          const raw = z.toJSONSchema(comp.props, { target: "draft-2020-12" }) as Record<
            string,
            unknown
          >;
          const params = extractPositionalParams(comp.props, raw);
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
