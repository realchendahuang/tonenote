/**
 * Feishu (Lark) Interactive Card JSON 2.0 native compiler.
 *
 * Anti-LCD native mappings:
 * - `schema: "2.0"` with `header`, `body.elements`, and `config`
 * - `Card`/`Stack(horizontal)` -> `column_set` / `div`
 * - `KpiCard` -> `div` fields + emphasis markdown
 * - `DataTable` / `VirtualDataGrid` -> native `table`
 * - All 11 Tone chart components -> native VChart `chart` (`chart_spec`)
 * - `Form` -> native `form` container; `Input`/`Textarea` -> `input`;
 *   `Select`/`SegmentedControl`/`Tabs` -> `select_static`;
 *   `Switch`/`Checkbox` -> `checker`; `Button` -> `button` with callback `value`
 * - `Collapsible`/`Accordion`/`ReasoningPanel`/`ToolTrace`/`ToolCallCard` -> `collapsible_panel`
 * - `Separator` -> `hr`
 */

import {
  isPlainObject,
  isSafeCatalogUrl,
  type ToneResolvedNode,
  type ToneSpec,
} from "../core/index.ts";
import {
  asBoolean,
  asNumber,
  asOptionalString,
  asString,
  buildChannelPrompt,
  extractCardHeader,
  extractOptions,
  extractTableData,
  TONE_CHART_COMPONENT_TYPES,
  truncateText,
  walkToneSpecForChannel,
  type ToneChannelWalkContext,
} from "./core.ts";
import type {
  ToneChannelChartSummary,
  ToneChannelCompileOptions,
  ToneChannelCompileResult,
  ToneChannelCompiler,
  ToneChannelPromptOptions,
  ToneChannelValidationIssue,
  ToneChannelValidationResult,
} from "./types.ts";

// ── Feishu Card JSON 2.0 Types ───────────────────────────────────────────────

export type FeishuHeaderTemplate =
  | "blue"
  | "wathet"
  | "turquoise"
  | "green"
  | "yellow"
  | "orange"
  | "red"
  | "carmine"
  | "violet"
  | "purple"
  | "indigo"
  | "grey"
  | "default";

export interface FeishuPlainText {
  readonly tag: "plain_text";
  readonly content: string;
}

export interface FeishuLarkMdText {
  readonly tag: "lark_md";
  readonly content: string;
}

export type FeishuBehavior =
  | {
      readonly type: "callback";
      readonly value: Readonly<Record<string, unknown>>;
    }
  | {
      readonly type: "open_url";
      readonly default_url: string;
    };

export interface FeishuMarkdownElement {
  readonly tag: "markdown";
  readonly content: string;
}

export interface FeishuDivField {
  readonly is_short: boolean;
  readonly text: FeishuLarkMdText | FeishuPlainText;
}

export interface FeishuDivElement {
  readonly tag: "div";
  readonly text?: FeishuLarkMdText | FeishuPlainText;
  readonly fields?: readonly FeishuDivField[];
}

export interface FeishuHrElement {
  readonly tag: "hr";
}

export interface FeishuButtonElement {
  readonly tag: "button";
  readonly text: FeishuPlainText;
  readonly type: "primary" | "default" | "danger" | "primary_filled" | "danger_filled" | "text";
  readonly disabled?: boolean;
  readonly form_action_type?: "submit" | "reset";
  readonly name?: string;
  readonly value?: Readonly<Record<string, unknown>>;
  readonly behaviors?: readonly FeishuBehavior[];
}

export interface FeishuInputElement {
  readonly tag: "input";
  readonly name: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly input_type?: "text" | "multiline_text" | "password";
  readonly default_value?: string;
  readonly placeholder?: FeishuPlainText;
  readonly label?: FeishuPlainText;
  readonly behaviors?: readonly FeishuBehavior[];
}

export interface FeishuSelectStaticElement {
  readonly tag: "select_static";
  readonly name: string;
  readonly disabled?: boolean;
  readonly placeholder?: FeishuPlainText;
  readonly initial_option?: string;
  readonly options: readonly {
    readonly text: FeishuPlainText;
    readonly value: string;
  }[];
  readonly behaviors?: readonly FeishuBehavior[];
}

export interface FeishuCheckerElement {
  readonly tag: "checker";
  readonly name: string;
  readonly checked: boolean;
  readonly disabled?: boolean;
  readonly text: FeishuPlainText;
  readonly behaviors?: readonly FeishuBehavior[];
}

export interface FeishuTableElement {
  readonly tag: "table";
  readonly page_size: number;
  readonly row_height: "low" | "medium";
  readonly header_style: {
    readonly bold: boolean;
    readonly background_style: "grey" | "none";
  };
  readonly columns: readonly {
    readonly name: string;
    readonly display_name: string;
    readonly data_type: "text" | "number" | "lark_md";
    readonly width: string;
  }[];
  readonly rows: readonly Readonly<Record<string, string>>[];
}

export interface FeishuChartElement {
  readonly tag: "chart";
  readonly aspect_ratio: "16:9" | "4:3" | "2:1";
  readonly color_theme?: "brand" | "rainbow" | "complementary" | "converse";
  readonly chart_spec: Readonly<Record<string, unknown>>;
}

export interface FeishuCollapsiblePanelElement {
  readonly tag: "collapsible_panel";
  readonly expanded: boolean;
  readonly header: {
    readonly title: FeishuPlainText;
  };
  readonly border?: {
    readonly color: string;
    readonly corner_radius: string;
  };
  readonly elements: readonly FeishuCardElement[];
}

export interface FeishuColumn {
  readonly tag: "column";
  readonly width: "weighted" | "auto";
  readonly weight?: number;
  readonly vertical_align?: "top" | "center" | "bottom";
  readonly elements: readonly FeishuCardElement[];
}

export interface FeishuColumnSetElement {
  readonly tag: "column_set";
  readonly flex_mode: "none" | "stretch" | "flow" | "bisect" | "trisect";
  readonly horizontal_spacing?: string;
  readonly columns: readonly FeishuColumn[];
}

export interface FeishuFormElement {
  readonly tag: "form";
  readonly name: string;
  readonly elements: readonly FeishuCardElement[];
}

export type FeishuCardElement =
  | FeishuMarkdownElement
  | FeishuDivElement
  | FeishuHrElement
  | FeishuButtonElement
  | FeishuInputElement
  | FeishuSelectStaticElement
  | FeishuCheckerElement
  | FeishuTableElement
  | FeishuChartElement
  | FeishuCollapsiblePanelElement
  | FeishuColumnSetElement
  | FeishuFormElement;

export interface FeishuCardPayload {
  readonly schema: "2.0";
  readonly config: {
    readonly wide_screen_mode: boolean;
    readonly update_multi: boolean;
    readonly enable_forward: boolean;
    readonly summary: {
      readonly content: string;
    };
  };
  readonly header: {
    readonly title: FeishuPlainText;
    readonly subtitle?: FeishuPlainText;
    readonly template: FeishuHeaderTemplate;
  };
  readonly body: {
    readonly direction: "vertical";
    readonly padding: string;
    readonly elements: readonly FeishuCardElement[];
  };
}

export interface FeishuCompileOptions extends ToneChannelCompileOptions {
  readonly headerTemplate?: FeishuHeaderTemplate;
  readonly wideScreenMode?: boolean;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function mapToneToHeaderTemplate(tone: string | undefined): FeishuHeaderTemplate {
  switch (tone) {
    case "success":
      return "green";
    case "warning":
    case "medium":
      return "orange";
    case "destructive":
    case "danger":
    case "critical":
    case "high":
      return "red";
    case "info":
      return "blue";
    case "ai":
      return "purple";
    default:
      return "wathet";
  }
}

function mapButtonVariant(variant: string | undefined): FeishuButtonElement["type"] {
  switch (variant) {
    case "primary":
    case "accent":
      return "primary_filled";
    case "destructive":
      return "danger_filled";
    case "ghost":
    case "link":
      return "text";
    default:
      return "default";
  }
}

function tonePrefix(tone: string | undefined): string {
  switch (tone) {
    case "success":
      return "✅";
    case "warning":
      return "⚠️";
    case "destructive":
    case "danger":
      return "🚨";
    case "ai":
      return "✦";
    case "info":
      return "ℹ️";
    default:
      return "•";
  }
}

function buildVChartSpec(
  node: ToneResolvedNode,
  summary: ToneChannelChartSummary
): Record<string, unknown> {
  const titleObj = summary.title ? { visible: true, text: summary.title } : undefined;
  const primaryPoints = summary.series[0]?.points ?? [];

  if (node.type === "DonutChart" || node.type === "BreakdownBar") {
    return {
      type: "pie",
      ...(titleObj ? { title: titleObj } : {}),
      outerRadius: 0.8,
      innerRadius: node.type === "DonutChart" ? 0.55 : 0.4,
      valueField: "value",
      categoryField: "label",
      data: [{ values: primaryPoints.map((p) => ({ label: p.label, value: p.value })) }],
      legends: { visible: true, orient: "bottom" },
    };
  }

  if (node.type === "FunnelChart") {
    return {
      type: "funnel",
      ...(titleObj ? { title: titleObj } : {}),
      categoryField: "label",
      valueField: "value",
      data: [{ values: primaryPoints.map((p) => ({ label: p.label, value: p.value })) }],
    };
  }

  if (node.type === "RadialGauge") {
    const val = asNumber(node.props.value) ?? 0;
    const min = asNumber(node.props.min) ?? 0;
    const max = asNumber(node.props.max) ?? 100;
    const ratio = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0;
    return {
      type: "gauge",
      ...(titleObj ? { title: titleObj } : {}),
      categoryField: "label",
      valueField: "value",
      startAngle: -200,
      endAngle: 20,
      data: [{ values: [{ label: summary.title ?? "Gauge", value: Number(ratio.toFixed(4)) }] }],
    };
  }

  if (node.type === "LineAreaChart" || node.type === "Sparkline") {
    const values = summary.series.flatMap((s) =>
      s.points.map((p) => ({ x: p.label, y: p.value, series: s.name }))
    );
    return {
      type: node.props.variant === "bars" ? "bar" : "area",
      ...(titleObj ? { title: titleObj } : {}),
      xField: "x",
      yField: "y",
      seriesField: "series",
      data: [{ values }],
      legends: { visible: summary.series.length > 1 },
    };
  }

  // BarChart, ComboChart, HeatmapGrid, MatrixHeatmap, ChartCard -> VChart bar
  const values = summary.series.flatMap((s) =>
    s.points.map((p) => ({ x: p.label, y: p.value, series: s.name }))
  );
  return {
    type: "bar",
    ...(titleObj ? { title: titleObj } : {}),
    direction: node.props.orientation === "horizontal" ? "horizontal" : "vertical",
    xField: node.props.orientation === "horizontal" ? "y" : "x",
    yField: node.props.orientation === "horizontal" ? "x" : "y",
    seriesField: "series",
    stack: asBoolean(node.props.stacked, false),
    data: [{ values }],
    legends: { visible: summary.series.length > 1 },
  };
}

function renderProgressBarText(ratio: number): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  const filled = Math.round(clamped * 12);
  return `${"█".repeat(filled)}${"░".repeat(12 - filled)} ${Math.round(clamped * 100)}%`;
}

// ── Node Compiler ────────────────────────────────────────────────────────────

function compileFeishuNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  isRootCard: boolean
): FeishuCardElement[] {
  if (node.blocked) return [];
  const p = node.props;

  // ── Layout ──
  if (node.type === "Card") {
    const out: FeishuCardElement[] = [];
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title || desc) {
        const md = [title ? `**${title}**` : "", desc ?? ""].filter(Boolean).join("\n");
        out.push({ tag: "markdown", content: md });
      }
    }
    for (const child of node.children) {
      out.push(...compileFeishuNode(child, ctx, false));
    }
    return out;
  }

  if (node.type === "Stack") {
    const isHorizontal = p.direction === "horizontal";
    if (isHorizontal && node.children.length > 1) {
      const columns: FeishuColumn[] = [];
      for (const child of node.children) {
        const compiled = compileFeishuNode(child, ctx, false);
        if (compiled.length > 0) {
          columns.push({
            tag: "column",
            width: "weighted",
            weight: 1,
            vertical_align: "top",
            elements: compiled,
          });
        }
      }
      if (columns.length > 0) {
        return [
          {
            tag: "column_set",
            flex_mode: columns.length === 2 ? "bisect" : columns.length === 3 ? "trisect" : "flow",
            horizontal_spacing: "8px",
            columns,
          },
        ];
      }
      return [];
    }
    return node.children.flatMap((c) => compileFeishuNode(c, ctx, false));
  }

  if (node.type === "Text") {
    const content = asString(p.content);
    if (!content) return [];
    const variant = asOptionalString(p.variant);
    const formatted =
      variant === "heading" || p.as === "h2" || p.as === "h3"
        ? `**${content}**`
        : variant === "mono"
          ? `\`${content}\``
          : variant === "muted" || variant === "caption"
            ? `<font color='grey'>${content}</font>`
            : content;
    return [{ tag: "markdown", content: formatted }];
  }

  if (node.type === "Label") {
    const text = asString(p.text);
    const req = p.required ? " *" : "";
    return text ? [{ tag: "markdown", content: `**${text}${req}**` }] : [];
  }

  if (node.type === "Separator") {
    const label = asOptionalString(p.label);
    return label
      ? [{ tag: "hr" }, { tag: "markdown", content: `<font color='grey'>${label}</font>` }]
      : [{ tag: "hr" }];
  }

  if (node.type === "Collapsible") {
    const title = asOptionalString(p.trigger) ?? "Details";
    const expanded = asBoolean(p.open ?? p.defaultOpen, false);
    const childElements = node.children.flatMap((c) => compileFeishuNode(c, ctx, false));
    return [
      {
        tag: "collapsible_panel",
        expanded,
        header: { title: { tag: "plain_text", content: title } },
        border: { color: "grey", corner_radius: "6px" },
        elements:
          childElements.length > 0
            ? childElements
            : [{ tag: "markdown", content: "_Empty section_" }],
      },
    ];
  }

  // ── Feedback ──
  if (node.type === "Alert" || node.type === "Callout" || node.type === "Banner") {
    const icon = tonePrefix(asOptionalString(p.tone));
    const title = asOptionalString(p.title);
    const msg = asOptionalString(p.message);
    const cite = asOptionalString(p.cite);
    const parts = [
      title ? `${icon} **${title}**` : icon,
      msg ?? "",
      cite ? `— _${cite}_` : "",
    ].filter(Boolean);
    const out: FeishuCardElement[] = [{ tag: "markdown", content: parts.join("\n") }];
    for (const c of node.children) out.push(...compileFeishuNode(c, ctx, false));
    return out;
  }

  if (node.type === "Badge") {
    const label = asString(p.label);
    const tone = asOptionalString(p.tone);
    return label ? [{ tag: "markdown", content: `${tonePrefix(tone)} **${label}**` }] : [];
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const ratio = max > min ? (val - min) / (max - min) : 0;
    const label = asOptionalString(p.label) ?? node.type;
    const bar = p.indeterminate ? "⏳ In progress..." : renderProgressBarText(ratio);
    return [{ tag: "markdown", content: `**${label}**: \`${bar}\`` }];
  }

  if (node.type === "Skeleton") {
    return [{ tag: "markdown", content: "<font color='grey'>Loading…</font>" }];
  }

  if (node.type === "Kbd") {
    const keys = asString(p.keys);
    return keys ? [{ tag: "markdown", content: `\`${keys}\`` }] : [];
  }

  if (node.type === "Avatar") {
    const name = asString(p.name, "User");
    const status = asOptionalString(p.status);
    ctx.safeUrl(p.src, node);
    return [
      {
        tag: "markdown",
        content: `👤 **${name}**${status ? ` (${status})` : ""}`,
      },
    ];
  }

  if (node.type === "StatusView") {
    const title = asOptionalString(p.title) ?? asOptionalString(p.status) ?? "Status";
    const desc = asOptionalString(p.description);
    const code = asOptionalString(p.code);
    const md = [`**${title}**${code ? ` (\`${code}\`)` : ""}`, desc ?? ""]
      .filter(Boolean)
      .join("\n");
    return [{ tag: "markdown", content: md }];
  }

  // ── Inputs & Controls ──
  if (node.type === "Form") {
    const formName = asOptionalString(p.id) ?? asOptionalString(p.formId) ?? node.elementKey;
    const childElements = node.children.flatMap((c) => compileFeishuNode(c, ctx, false));
    const hasSubmitBtn = childElements.some(
      (el) => el.tag === "button" && el.form_action_type === "submit"
    );
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    const elements: FeishuCardElement[] = [...childElements];
    if (!hasSubmitBtn && submitAct) {
      elements.push({
        tag: "button",
        name: `${formName}_submit`,
        text: { tag: "plain_text", content: asOptionalString(p.submitLabel) ?? "Submit" },
        type: "primary_filled",
        form_action_type: "submit",
        value: { actionId: submitAct.actionId, formId: formName },
        behaviors: [
          { type: "callback", value: { actionId: submitAct.actionId, formId: formName } },
        ],
      });
    }
    return [
      {
        tag: "form",
        name: formName,
        elements: elements.length > 0 ? elements : [{ tag: "markdown", content: "_Empty form_" }],
      },
    ];
  }

  if (node.type === "Button") {
    const label = asString(p.label, "Action");
    const variant = asOptionalString(p.variant);
    const isSubmit = p.type === "submit";
    const act = ctx.registerAction(node, "press", { label });
    const safeHref = ctx.safeUrl(p.href ?? p.url, node);
    const behaviors: FeishuBehavior[] = [];
    if (act) {
      behaviors.push({
        type: "callback",
        value: {
          actionId: act.actionId,
          elementKey: node.elementKey,
          risk: act.risk,
        },
      });
    } else if (safeHref) {
      behaviors.push({ type: "open_url", default_url: safeHref });
    }
    return [
      {
        tag: "button",
        name: node.elementKey,
        text: { tag: "plain_text", content: label },
        type: mapButtonVariant(variant),
        ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
        ...(isSubmit ? { form_action_type: "submit" as const } : {}),
        ...(act ? { value: { actionId: act.actionId, elementKey: node.elementKey } } : {}),
        ...(behaviors.length > 0 ? { behaviors } : {}),
      },
    ];
  }

  if (node.type === "Input" || node.type === "Textarea") {
    const label = asOptionalString(p.label);
    const placeholder = asOptionalString(p.placeholder);
    const defaultVal = asOptionalString(p.value);
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    const err = ctx.getFieldError(node) ?? (typeof p.error === "string" ? p.error : undefined);
    const inputEl: FeishuInputElement = {
      tag: "input",
      name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
      ...(node.validateRule?.required ? { required: true } : {}),
      ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
      input_type:
        node.type === "Textarea" ? "multiline_text" : p.type === "password" ? "password" : "text",
      ...(defaultVal !== undefined ? { default_value: defaultVal } : {}),
      ...(placeholder ? { placeholder: { tag: "plain_text", content: placeholder } } : {}),
      ...(label ? { label: { tag: "plain_text", content: label } } : {}),
      ...(act
        ? {
            behaviors: [
              {
                type: "callback",
                value: {
                  actionId: act.actionId,
                  ...(binding
                    ? { bindingId: binding.bindingId, statePath: binding.statePath }
                    : {}),
                },
              },
            ],
          }
        : {}),
    };
    return err
      ? [inputEl, { tag: "markdown", content: `<font color='red'>⚠ ${err}</font>` }]
      : [inputEl];
  }

  if (node.type === "Select" || node.type === "SegmentedControl") {
    const label = asOptionalString(p.label);
    const options = extractOptions(p);
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    const err = ctx.getFieldError(node);
    const out: FeishuCardElement[] = [];
    if (label) {
      out.push({ tag: "markdown", content: `**${label}**` });
    }
    if (options.length > 0) {
      out.push({
        tag: "select_static",
        name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
        ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
        ...(asOptionalString(p.placeholder)
          ? { placeholder: { tag: "plain_text", content: asOptionalString(p.placeholder)! } }
          : {}),
        ...(asOptionalString(p.value ?? p.defaultValue)
          ? { initial_option: asOptionalString(p.value ?? p.defaultValue) }
          : {}),
        options: options.map((o) => ({
          text: { tag: "plain_text", content: o.label },
          value: o.value,
        })),
        ...(act
          ? {
              behaviors: [
                {
                  type: "callback",
                  value: {
                    actionId: act.actionId,
                    ...(binding
                      ? { bindingId: binding.bindingId, statePath: binding.statePath }
                      : {}),
                  },
                },
              ],
            }
          : {}),
      });
    }
    if (err) {
      out.push({ tag: "markdown", content: `<font color='red'>⚠ ${err}</font>` });
    }
    return out;
  }

  if (node.type === "Switch" || node.type === "Checkbox") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const checked = p.checked === true;
    const binding = ctx.registerControlBinding(node, "checked", label);
    const act = ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    const err = ctx.getFieldError(node);
    const checker: FeishuCheckerElement = {
      tag: "checker",
      name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
      checked,
      ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
      text: { tag: "plain_text", content: label },
      ...(act
        ? {
            behaviors: [
              {
                type: "callback",
                value: {
                  actionId: act.actionId,
                  ...(binding
                    ? { bindingId: binding.bindingId, statePath: binding.statePath }
                    : {}),
                },
              },
            ],
          }
        : {}),
    };
    return err
      ? [checker, { tag: "markdown", content: `<font color='red'>⚠ ${err}</font>` }]
      : [checker];
  }

  if (node.type === "Slider") {
    const label = asOptionalString(p.label) ?? "Value";
    const val = Array.isArray(p.value) ? p.value.join(" – ") : asString(p.value, "0");
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    ctx.registerControlBinding(node, "value", label);
    ctx.warn({
      code: "DEGRADED_COMPONENT",
      message:
        "Feishu Card 2.0 lacks native range slider; degraded Slider to numeric input/readout.",
      elementKey: node.elementKey,
      componentType: "Slider",
      degradedTo: "input",
    });
    return [
      {
        tag: "input",
        name: node.elementKey,
        default_value: val,
        label: { tag: "plain_text", content: `${label} (${min}–${max})` },
        input_type: "text",
      },
    ];
  }

  if (node.type === "ColorPicker") {
    const label = asOptionalString(p.label) ?? "Color";
    const val = asOptionalString(p.value) ?? asOptionalString(p.defaultValue) ?? "#0B7FFF";
    ctx.registerControlBinding(node, "value", label);
    ctx.warn({
      code: "DEGRADED_COMPONENT",
      message:
        "Feishu Card 2.0 lacks native wide-gamut color picker; degraded ColorPicker to color text input.",
      elementKey: node.elementKey,
      componentType: "ColorPicker",
      degradedTo: "input",
    });
    return [
      {
        tag: "input",
        name: node.elementKey,
        default_value: val,
        label: { tag: "plain_text", content: label },
        placeholder: { tag: "plain_text", content: "#0B7FFF / oklch(...)" },
        input_type: "text",
      },
    ];
  }

  // ── Navigation ──
  if (node.type === "Tabs") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const activeVal =
      asOptionalString(p.value) ??
      asOptionalString(p.defaultValue) ??
      (items[0] ? asOptionalString(items[0].value) : undefined);
    const binding = ctx.registerControlBinding(node, "value", "Tab");
    const act = ctx.registerAction(node, "change", {
      label: "Switch Tab",
      bindStatePath: binding?.statePath,
    });
    const out: FeishuCardElement[] = [];
    if (items.length > 0) {
      out.push({
        tag: "select_static",
        name: binding?.bindingId ?? `${node.elementKey}_tabs`,
        ...(activeVal ? { initial_option: activeVal } : {}),
        options: items.map((item, idx) => ({
          text: {
            tag: "plain_text",
            content: asOptionalString(item.label) ?? `Tab ${idx + 1}`,
          },
          value: asOptionalString(item.value) ?? `tab_${idx}`,
        })),
        ...(act
          ? {
              behaviors: [
                {
                  type: "callback",
                  value: {
                    actionId: act.actionId,
                    ...(binding
                      ? { bindingId: binding.bindingId, statePath: binding.statePath }
                      : {}),
                  },
                },
              ],
            }
          : {}),
      });
    }
    const activeItem = items.find((item) => asOptionalString(item.value) === activeVal) ?? items[0];
    if (activeItem && asOptionalString(activeItem.content)) {
      out.push({ tag: "markdown", content: asOptionalString(activeItem.content)! });
    }
    const matchingChildren = node.children.filter(
      (c) => !c.slot || !activeVal || c.slot === activeVal
    );
    for (const c of matchingChildren) out.push(...compileFeishuNode(c, ctx, false));
    return out;
  }

  if (node.type === "Accordion") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const openValues = new Set(
      Array.isArray(p.value)
        ? p.value.map((v) => asString(v))
        : Array.isArray(p.defaultValue)
          ? p.defaultValue.map((v) => asString(v))
          : []
    );
    return items.map((item, idx) => {
      const id = asOptionalString(item.id) ?? `item_${idx}`;
      const title = asOptionalString(item.title) ?? `Section ${idx + 1}`;
      const content = asString(item.content);
      return {
        tag: "collapsible_panel",
        expanded: openValues.has(id),
        header: { title: { tag: "plain_text", content: title } },
        border: { color: "grey", corner_radius: "6px" },
        elements: [{ tag: "markdown", content: content || "_Empty_" }],
      };
    });
  }

  if (node.type === "Breadcrumb") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const parts = items.map((item) => {
      const label = asString(item.label, "Page");
      const href = ctx.safeUrl(item.href, node);
      return href ? `[${label}](${href})` : `**${label}**`;
    });
    return parts.length > 0 ? [{ tag: "markdown", content: parts.join(" / ") }] : [];
  }

  // ── Data ──
  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "Metric";
    const value = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    const comparison = asOptionalString(p.comparison);
    const lines = [
      `<font color='grey'>${label}</font>`,
      `**${value}**${delta ? `  (${delta})` : ""}`,
      comparison ? `<font color='grey'>${comparison}</font>` : "",
    ].filter(Boolean);
    return [
      {
        tag: "div",
        fields: [
          {
            is_short: true,
            text: { tag: "lark_md", content: lines.join("\n") },
          },
        ],
      },
    ];
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) {
      return [{ tag: "markdown", content: "_Empty table_" }];
    }
    const maxCols = 10;
    const cols = extracted.columns.slice(0, maxCols);
    if (extracted.columns.length > maxCols) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `Feishu table columns truncated from ${extracted.columns.length} to ${maxCols}.`,
        elementKey: node.elementKey,
        componentType: node.type,
      });
    }
    const rows = extracted.rows.slice(0, 50).map((row) => {
      const rec: Record<string, string> = {};
      cols.forEach((col, ci) => {
        rec[col.key] = row[ci] ?? "—";
      });
      return rec;
    });
    return [
      {
        tag: "table",
        page_size: Math.min(10, Math.max(1, rows.length)),
        row_height: "low",
        header_style: { bold: true, background_style: "grey" },
        columns: cols.map((col) => ({
          name: col.key,
          display_name: col.label,
          data_type: "text",
          width: "auto",
        })),
        rows,
      },
    ];
  }

  if (node.type === "CodeBlock") {
    const code = asString(p.code ?? p.content);
    const lang = asOptionalString(p.language) ?? "";
    const title = asOptionalString(p.title);
    const prefix = title ? `**${title}**\n` : "";
    return [{ tag: "markdown", content: `${prefix}\`\`\`${lang}\n${code}\n\`\`\`` }];
  }

  if (node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    return content ? [{ tag: "markdown", content }] : [];
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const lines = items.map((item) => {
      const time = asOptionalString(item.time);
      const title = asString(item.title, "Event");
      const detail = asOptionalString(item.detail);
      return `${tonePrefix(asOptionalString(item.tone))} **${title}**${time ? ` · _${time}_` : ""}${detail ? `\n  ${detail}` : ""}`;
    });
    return lines.length > 0 ? [{ tag: "markdown", content: lines.join("\n") }] : [];
  }

  // ── Charts (11 Tone charts -> Native Feishu VChart `chart`) ──
  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    const out: FeishuCardElement[] = [];
    if (node.type === "ChartCard") {
      const title = asOptionalString(p.title);
      const metric = asOptionalString(p.metric);
      const delta = asOptionalString(p.delta);
      if (title || metric) {
        out.push({
          tag: "markdown",
          content: [
            title ? `**${title}**` : "",
            metric ? `${metric}${delta ? ` (${delta})` : ""}` : "",
          ]
            .filter(Boolean)
            .join(" · "),
        });
      }
      if (node.children.length > 0) {
        for (const c of node.children) out.push(...compileFeishuNode(c, ctx, false));
        return out;
      }
    }
    const summary = ctx.registerChart(node);
    const chartSpec = buildVChartSpec(node, summary);
    out.push({
      tag: "chart",
      aspect_ratio: "16:9",
      color_theme: "brand",
      chart_spec: chartSpec,
    });
    return out;
  }

  // ── Overlay ──
  if (
    node.type === "Dialog" ||
    node.type === "Sheet" ||
    node.type === "Drawer" ||
    node.type === "ConfirmDialog"
  ) {
    const title = asOptionalString(p.title) ?? node.type;
    const desc = asOptionalString(p.description) ?? asOptionalString(p.message);
    const out: FeishuCardElement[] = [
      {
        tag: "markdown",
        content: [`**${title}**`, desc ?? ""].filter(Boolean).join("\n"),
      },
    ];
    for (const c of node.children) out.push(...compileFeishuNode(c, ctx, false));
    if (node.type === "ConfirmDialog") {
      const confirmAct = ctx.registerAction(node, "confirm", {
        label: asOptionalString(p.confirmLabel) ?? "Confirm",
      });
      const cancelAct = ctx.registerAction(node, "cancel", {
        label: asOptionalString(p.cancelLabel) ?? "Cancel",
      });
      const cols: FeishuColumn[] = [];
      if (confirmAct) {
        cols.push({
          tag: "column",
          width: "weighted",
          weight: 1,
          elements: [
            {
              tag: "button",
              text: { tag: "plain_text", content: asOptionalString(p.confirmLabel) ?? "Confirm" },
              type: p.destructive ? "danger_filled" : "primary_filled",
              value: { actionId: confirmAct.actionId },
              behaviors: [{ type: "callback", value: { actionId: confirmAct.actionId } }],
            },
          ],
        });
      }
      if (cancelAct) {
        cols.push({
          tag: "column",
          width: "weighted",
          weight: 1,
          elements: [
            {
              tag: "button",
              text: { tag: "plain_text", content: asOptionalString(p.cancelLabel) ?? "Cancel" },
              type: "default",
              value: { actionId: cancelAct.actionId },
              behaviors: [{ type: "callback", value: { actionId: cancelAct.actionId } }],
            },
          ],
        });
      }
      if (cols.length > 0) {
        out.push({ tag: "column_set", flex_mode: "bisect", columns: cols });
      }
    }
    return out;
  }

  // ── AI Components ──
  if (node.type === "ReasoningPanel") {
    const title = asOptionalString(p.title) ?? "Reasoning";
    const steps = Array.isArray(p.steps) ? p.steps.map((s) => `- ${asString(s)}`).join("\n") : "";
    const content = asOptionalString(p.content) ?? steps;
    return [
      {
        tag: "collapsible_panel",
        expanded: asBoolean(p.open ?? p.defaultOpen, false),
        header: { title: { tag: "plain_text", content: title } },
        border: { color: "grey", corner_radius: "6px" },
        elements: [{ tag: "markdown", content: content || "_Thinking…_" }],
      },
    ];
  }

  if (node.type === "SourcesBar") {
    const sources = Array.isArray(p.sources) ? p.sources.filter(isPlainObject) : [];
    const links = sources.map((src, i) => {
      const label = asOptionalString(src.title) ?? asOptionalString(src.label) ?? `Source ${i + 1}`;
      const href = ctx.safeUrl(src.url ?? src.href, node);
      return href ? `[${label}](${href})` : label;
    });
    return links.length > 0
      ? [{ tag: "markdown", content: `**Sources**: ${links.join(" · ")}` }]
      : [];
  }

  if (node.type === "DiffViewer") {
    const filename = asOptionalString(p.filename) ?? "diff";
    const oldCode = asOptionalString(p.oldCode ?? p.before ?? p.original);
    const newCode = asOptionalString(p.newCode ?? p.after ?? p.modified);
    const diffLines: string[] = [];
    if (oldCode) {
      for (const line of oldCode.split("\n")) diffLines.push(`- ${line}`);
    }
    if (newCode) {
      for (const line of newCode.split("\n")) diffLines.push(`+ ${line}`);
    }
    return [
      {
        tag: "markdown",
        content: `**${filename}**\n\`\`\`diff\n${diffLines.join("\n")}\n\`\`\``,
      },
    ];
  }

  if (node.type === "ToolTrace" || node.type === "AgentPlanCard") {
    const title = asOptionalString(p.title) ?? node.type;
    const steps = Array.isArray(p.steps) ? p.steps.filter(isPlainObject) : [];
    const lines = steps.map((s, idx) => {
      const label =
        asOptionalString(s.label) ??
        asOptionalString(s.title) ??
        asOptionalString(s.tool) ??
        `Step ${idx + 1}`;
      const status = asOptionalString(s.status) ?? "pending";
      return `- [${status}] ${label}`;
    });
    return [
      {
        tag: "collapsible_panel",
        expanded: asBoolean(p.defaultOpen, true),
        header: { title: { tag: "plain_text", content: title } },
        elements: [{ tag: "markdown", content: lines.join("\n") || "_No steps_" }],
      },
    ];
  }

  if (node.type === "ToolCallCard") {
    const toolName = asOptionalString(p.toolName) ?? "tool";
    const status = asOptionalString(p.status) ?? "done";
    const cmd = asOptionalString(p.command) ?? asOptionalString(p.query);
    return [
      {
        tag: "collapsible_panel",
        expanded: asBoolean(p.expanded ?? p.defaultExpanded, false),
        header: { title: { tag: "plain_text", content: `${toolName} (${status})` } },
        elements: [{ tag: "markdown", content: cmd ? `\`${cmd}\`` : `Status: **${status}**` }],
      },
    ];
  }

  if (node.type === "TokenMeter") {
    const used = asNumber(p.usedTokens) ?? 0;
    const max = asNumber(p.maxTokens) ?? 1;
    const model = asOptionalString(p.model);
    return [
      {
        tag: "markdown",
        content: `**Tokens${model ? ` (${model})` : ""}**: ${used}/${max} · \`${renderProgressBarText(used / Math.max(1, max))}\``,
      },
    ];
  }

  if (node.type === "ContextTray") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const names = items.map((i) => asOptionalString(i.label) ?? asOptionalString(i.name) ?? "item");
    return [
      {
        tag: "markdown",
        content: `**Context (${items.length})**: ${names.join(", ") || "Empty"}`,
      },
    ];
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    const out: FeishuCardElement[] = [
      {
        tag: "div",
        text: { tag: "lark_md", content: `🛡️ **${title}** · Risk: \`${risk}\`` },
        ...(params.length > 0
          ? {
              fields: params.map((param) => ({
                is_short: true,
                text: {
                  tag: "lark_md" as const,
                  content: `**${asString(param.key)}**\n${asString(param.value)}`,
                },
              })),
            }
          : {}),
      },
    ];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    const cols: FeishuColumn[] = [];
    if (approveAct) {
      cols.push({
        tag: "column",
        width: "weighted",
        weight: 1,
        elements: [
          {
            tag: "button",
            text: { tag: "plain_text", content: asOptionalString(p.approveLabel) ?? "Approve" },
            type: risk === "critical" || risk === "high" ? "danger_filled" : "primary_filled",
            value: { actionId: approveAct.actionId, decision: "approve" },
            behaviors: [
              { type: "callback", value: { actionId: approveAct.actionId, decision: "approve" } },
            ],
          },
        ],
      });
    }
    if (rejectAct) {
      cols.push({
        tag: "column",
        width: "weighted",
        weight: 1,
        elements: [
          {
            tag: "button",
            text: { tag: "plain_text", content: asOptionalString(p.rejectLabel) ?? "Reject" },
            type: "default",
            value: { actionId: rejectAct.actionId, decision: "reject" },
            behaviors: [
              { type: "callback", value: { actionId: rejectAct.actionId, decision: "reject" } },
            ],
          },
        ],
      });
    }
    if (cols.length > 0) {
      out.push({ tag: "column_set", flex_mode: "bisect", columns: cols });
    }
    return out;
  }

  // Fallback degradation for custom/unrecognized components
  const title = asOptionalString(p.title) ?? asOptionalString(p.label) ?? node.type;
  const body =
    asOptionalString(p.content) ?? asOptionalString(p.message) ?? asOptionalString(p.description);
  const out: FeishuCardElement[] = [
    { tag: "markdown", content: body ? `**${title}**\n${body}` : `**${title}**` },
  ];
  for (const child of node.children) out.push(...compileFeishuNode(child, ctx, false));
  return out;
}

// ── Public Compiler, Validator & Prompt ──────────────────────────────────────

export function compileToFeishuCard(
  spec: ToneSpec,
  options?: FeishuCompileOptions
): ToneChannelCompileResult<FeishuCardPayload> {
  return walkToneSpecForChannel("feishu", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const elements = root ? compileFeishuNode(root, ctx, root.type === "Card") : [];
    const safeElements: FeishuCardElement[] =
      elements.length > 0 ? elements : [{ tag: "markdown", content: header.title }];

    return {
      schema: "2.0",
      config: {
        wide_screen_mode: options?.wideScreenMode ?? true,
        update_multi: true,
        enable_forward: true,
        summary: {
          content: truncateText(
            header.subtitle ? `${header.title} — ${header.subtitle}` : header.title,
            120
          ),
        },
      },
      header: {
        title: { tag: "plain_text", content: truncateText(header.title, 100) },
        ...(header.subtitle
          ? { subtitle: { tag: "plain_text", content: truncateText(header.subtitle, 100) } }
          : {}),
        template: options?.headerTemplate ?? mapToneToHeaderTemplate(header.tone),
      },
      body: {
        direction: "vertical",
        padding: "12px",
        elements: safeElements,
      },
    };
  });
}

export function validateFeishuCard(payload: FeishuCardPayload): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || payload.schema !== "2.0") {
    issues.push({
      code: "INVALID_SCHEMA",
      path: "/schema",
      message: 'Feishu Interactive Card 2.0 must set `schema: "2.0"`.',
      severity: "error",
    });
  }
  if (!payload?.header?.title?.content) {
    issues.push({
      code: "MISSING_HEADER",
      path: "/header/title",
      message: "Feishu Card 2.0 header title is required.",
      severity: "error",
    });
  }
  if (!Array.isArray(payload?.body?.elements) || payload.body.elements.length === 0) {
    issues.push({
      code: "EMPTY_BODY",
      path: "/body/elements",
      message: "Feishu Card 2.0 `body.elements` must contain at least one element.",
      severity: "error",
    });
  }

  let totalElements = 0;
  const visit = (elements: readonly FeishuCardElement[], basePath: string): void => {
    for (let i = 0; i < elements.length; i += 1) {
      totalElements += 1;
      const el = elements[i]!;
      const p = `${basePath}/${i}`;
      if (el.tag === "select_static" && (!Array.isArray(el.options) || el.options.length === 0)) {
        issues.push({
          code: "EMPTY_SELECT_OPTIONS",
          path: p,
          message: "Feishu `select_static` must include at least one option.",
          severity: "error",
        });
      }
      if (el.tag === "table" && (!Array.isArray(el.columns) || el.columns.length === 0)) {
        issues.push({
          code: "EMPTY_TABLE_COLUMNS",
          path: p,
          message: "Feishu `table` must define at least one column.",
          severity: "error",
        });
      }
      if (
        el.tag === "chart" &&
        (!isPlainObject(el.chart_spec) || typeof el.chart_spec.type !== "string")
      ) {
        issues.push({
          code: "INVALID_CHART_SPEC",
          path: p,
          message: "Feishu `chart` must include a VChart `chart_spec.type`.",
          severity: "error",
        });
      }
      if (el.tag === "button" && Array.isArray(el.behaviors)) {
        for (const b of el.behaviors) {
          if (b.type === "open_url" && !isSafeCatalogUrl(b.default_url)) {
            issues.push({
              code: "UNSAFE_URL",
              path: p,
              message: `Unsafe URL blocked in Feishu button behavior: "${b.default_url}".`,
              severity: "error",
            });
          }
        }
      }
      if (el.tag === "column_set") {
        el.columns.forEach((col, ci) => visit(col.elements, `${p}/columns/${ci}/elements`));
      } else if (el.tag === "collapsible_panel" || el.tag === "form") {
        visit(el.elements, `${p}/elements`);
      }
    }
  };
  if (Array.isArray(payload?.body?.elements)) {
    visit(payload.body.elements, "/body/elements");
  }
  if (totalElements > 200) {
    issues.push({
      code: "ELEMENT_LIMIT_EXCEEDED",
      path: "/body/elements",
      message: `Feishu Card 2.0 element count (${totalElements}) exceeds recommended 200-element limit.`,
      severity: "warning",
    });
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "feishu",
    issues,
  };
}

export function feishuPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "feishu",
      title: "Feishu Interactive Card JSON 2.0",
      nativePrimitives: [
        "column_set",
        "table",
        "chart (VChart)",
        "form",
        "input",
        "select_static",
        "checker",
        "button",
        "collapsible_panel",
        "hr",
      ],
      recommendedComponents: [
        "Card",
        "Stack",
        "Text",
        "Separator",
        "Collapsible",
        "Alert",
        "Callout",
        "Badge",
        "Progress",
        "Form",
        "Input",
        "Textarea",
        "Select",
        "Switch",
        "Checkbox",
        "Button",
        "Tabs",
        "Accordion",
        "KpiCard",
        "DataTable",
        "BarChart",
        "LineAreaChart",
        "DonutChart",
        "FunnelChart",
        "RadialGauge",
        "Timeline",
        "ApprovalCard",
        "ReasoningPanel",
      ],
      constraints: [
        "Keep total card elements <= 200 and DataTable columns <= 10 for crisp Feishu desktop & mobile layout.",
        "Use `Stack(direction='horizontal')` with 2-3 children for native `column_set` KPI grids.",
        "Use standard chart components (`BarChart`, `LineAreaChart`, `DonutChart`, `FunnelChart`, `RadialGauge`) — they compile directly to native VChart specs.",
      ],
    },
    options
  );
}

export const feishuChannelCompiler: ToneChannelCompiler<FeishuCardPayload, FeishuCompileOptions> = {
  id: "feishu",
  name: "Feishu Interactive Card JSON 2.0",
  compile: compileToFeishuCard,
  validate: validateFeishuCard,
  prompt: feishuPrompt,
};
