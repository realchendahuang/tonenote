/**
 * DingTalk Interactive Card native compiler.
 *
 * Anti-LCD native mappings:
 * - `config`, `header`, `contents` structured card document
 * - `markdown` rich narrative, code blocks, diffs, timelines, chart ASCII summaries
 * - `section` KPI & approval key-value field grids
 * - `action` grouped interactive buttons with callback `value` payloads
 * - `divider` native horizontal rules
 * - `table` native DingTalk `meta` + `data` tables (`DataTable` / `VirtualDataGrid`)
 * - `form` native input/textarea/select/checkbox/submit container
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
  ToneChannelCompileOptions,
  ToneChannelCompileResult,
  ToneChannelCompiler,
  ToneChannelPromptOptions,
  ToneChannelValidationIssue,
  ToneChannelValidationResult,
} from "./types.ts";

// ── DingTalk Interactive Card Types ──────────────────────────────────────────

export interface DingTalkMarkdownBlock {
  readonly type: "markdown";
  readonly id: string;
  readonly text: string;
}

export interface DingTalkSectionBlock {
  readonly type: "section";
  readonly id: string;
  readonly text?: {
    readonly type: "markdown";
    readonly text: string;
  };
  readonly fields?: readonly {
    readonly title: string;
    readonly value: string;
  }[];
}

export interface DingTalkButtonItem {
  readonly type: "button";
  readonly id: string;
  readonly label: {
    readonly type: "text";
    readonly text: string;
  };
  readonly status: "primary" | "normal" | "warning" | "danger";
  readonly disabled?: boolean;
  readonly actionType: "callback" | "openUrl";
  readonly url?: string;
  readonly value?: Readonly<Record<string, unknown>>;
}

export interface DingTalkActionBlock {
  readonly type: "action";
  readonly id: string;
  readonly actions: readonly DingTalkButtonItem[];
}

export interface DingTalkDividerBlock {
  readonly type: "divider";
  readonly id: string;
}

export interface DingTalkTableBlock {
  readonly type: "table";
  readonly id: string;
  readonly data: {
    readonly meta: readonly {
      readonly aliasName: string;
      readonly dataType: "STRING" | "NUMBER";
      readonly alias: string;
    }[];
    readonly data: readonly Readonly<Record<string, string>>[];
  };
}

export type DingTalkFormField =
  | {
      readonly type: "textInput";
      readonly name: string;
      readonly label?: string;
      readonly placeholder?: string;
      readonly defaultValue?: string;
      readonly multiline?: boolean;
      readonly required?: boolean;
      readonly error?: string;
    }
  | {
      readonly type: "select";
      readonly name: string;
      readonly label?: string;
      readonly defaultValue?: string;
      readonly options: readonly { readonly label: string; readonly value: string }[];
      readonly error?: string;
    }
  | {
      readonly type: "checkbox";
      readonly name: string;
      readonly label: string;
      readonly checked: boolean;
      readonly error?: string;
    };

export interface DingTalkFormBlock {
  readonly type: "form";
  readonly id: string;
  readonly name: string;
  readonly elements: readonly DingTalkFormField[];
  readonly submitButton: {
    readonly label: string;
    readonly status: "primary" | "normal" | "danger";
    readonly value: Readonly<Record<string, unknown>>;
  };
}

export type DingTalkCardElement =
  | DingTalkMarkdownBlock
  | DingTalkSectionBlock
  | DingTalkActionBlock
  | DingTalkDividerBlock
  | DingTalkTableBlock
  | DingTalkFormBlock;

export interface DingTalkCardPayload {
  readonly config: {
    readonly autoLayout: boolean;
    readonly enableForward: boolean;
    readonly updateMulti: boolean;
  };
  readonly header: {
    readonly title: {
      readonly type: "text";
      readonly text: string;
    };
    readonly subtitle?: {
      readonly type: "text";
      readonly text: string;
    };
    readonly color?: "blue" | "green" | "orange" | "red" | "purple" | "grey";
  };
  readonly contents: readonly DingTalkCardElement[];
}

export interface DingTalkCompileOptions extends ToneChannelCompileOptions {
  readonly autoLayout?: boolean;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function mapToneToColor(tone: string | undefined): DingTalkCardPayload["header"]["color"] {
  switch (tone) {
    case "success":
      return "green";
    case "warning":
    case "medium":
      return "orange";
    case "destructive":
    case "danger":
    case "high":
    case "critical":
      return "red";
    case "ai":
      return "purple";
    case "info":
      return "blue";
    default:
      return "grey";
  }
}

function mapButtonStatus(variant: string | undefined): DingTalkButtonItem["status"] {
  switch (variant) {
    case "primary":
    case "accent":
      return "primary";
    case "destructive":
      return "danger";
    default:
      return "normal";
  }
}

function extractFormFieldFromNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext
): DingTalkFormField | null {
  const p = node.props;
  const err = ctx.getFieldError(node) ?? (typeof p.error === "string" ? p.error : undefined);

  if (node.type === "Input" || node.type === "Textarea") {
    const label = asOptionalString(p.label);
    const binding = ctx.registerControlBinding(node, "value", label);
    ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    return {
      type: "textInput",
      name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
      ...(label ? { label } : {}),
      ...(asOptionalString(p.placeholder) ? { placeholder: asOptionalString(p.placeholder) } : {}),
      ...(asOptionalString(p.value) !== undefined
        ? { defaultValue: asOptionalString(p.value) }
        : {}),
      ...(node.type === "Textarea" ? { multiline: true } : {}),
      ...(node.validateRule?.required ? { required: true } : {}),
      ...(err ? { error: err } : {}),
    };
  }

  if (node.type === "Select" || node.type === "SegmentedControl") {
    const label = asOptionalString(p.label);
    const binding = ctx.registerControlBinding(node, "value", label);
    ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    const options = extractOptions(p).map((o) => ({ label: o.label, value: o.value }));
    return {
      type: "select",
      name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
      ...(label ? { label } : {}),
      ...(asOptionalString(p.value ?? p.defaultValue)
        ? { defaultValue: asOptionalString(p.value ?? p.defaultValue) }
        : {}),
      options,
      ...(err ? { error: err } : {}),
    };
  }

  if (node.type === "Switch" || node.type === "Checkbox") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "checked", label);
    ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    return {
      type: "checkbox",
      name: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
      label,
      checked: p.checked === true,
      ...(err ? { error: err } : {}),
    };
  }

  if (node.type === "Slider") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    return {
      type: "textInput",
      name: binding?.bindingId ?? node.elementKey,
      label: `${label} (${asNumber(p.min) ?? 0}-${asNumber(p.max) ?? 100})`,
      defaultValue: asString(p.value, "0"),
      ...(err ? { error: err } : {}),
    };
  }

  if (node.type === "ColorPicker") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    return {
      type: "textInput",
      name: binding?.bindingId ?? node.elementKey,
      label,
      defaultValue: asOptionalString(p.value) ?? asOptionalString(p.defaultValue) ?? "#0B7FFF",
      ...(err ? { error: err } : {}),
    };
  }

  return null;
}

function collectFormFields(
  nodes: readonly ToneResolvedNode[],
  ctx: ToneChannelWalkContext,
  fieldsOut: DingTalkFormField[],
  extraContents: DingTalkCardElement[],
  submitInfo: { label?: string; actionId?: string; status?: "primary" | "normal" | "danger" }
): void {
  for (const child of nodes) {
    if (child.blocked) continue;
    const field = extractFormFieldFromNode(child, ctx);
    if (field) {
      fieldsOut.push(field);
      continue;
    }
    if (child.type === "Button") {
      const label = asString(child.props.label, "Submit");
      const act = ctx.registerAction(child, "press", { label });
      if (child.props.type === "submit" || !submitInfo.actionId) {
        submitInfo.label = label;
        submitInfo.actionId = act?.actionId;
        submitInfo.status = child.props.variant === "destructive" ? "danger" : "primary";
      } else {
        extraContents.push(...compileDingTalkNode(child, ctx, false));
      }
      continue;
    }
    if (child.type === "Stack" || child.type === "Card") {
      collectFormFields(child.children, ctx, fieldsOut, extraContents, submitInfo);
      continue;
    }
    extraContents.push(...compileDingTalkNode(child, ctx, false));
  }
}

function compileDingTalkNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  isRootCard: boolean
): DingTalkCardElement[] {
  if (node.blocked) return [];
  const p = node.props;
  const id = node.instanceKey;

  if (node.type === "Card") {
    const out: DingTalkCardElement[] = [];
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title || desc) {
        out.push({
          type: "markdown",
          id: `${id}_hdr`,
          text: [title ? `### ${title}` : "", desc ?? ""].filter(Boolean).join("\n"),
        });
      }
    }
    for (const c of node.children) out.push(...compileDingTalkNode(c, ctx, false));
    return out;
  }

  if (node.type === "Stack") {
    // Group horizontal sibling KPI cards into a single DingTalk `section.fields`
    if (
      p.direction === "horizontal" &&
      node.children.length > 1 &&
      node.children.every((c) => c.type === "KpiCard")
    ) {
      return [
        {
          type: "section",
          id,
          fields: node.children.map((kpi) => {
            const label =
              asOptionalString(kpi.props.label) ?? asOptionalString(kpi.props.title) ?? "KPI";
            const value = `${asString(kpi.props.prefix)}${asString(kpi.props.value, "—")}${asString(kpi.props.suffix)}`;
            const delta = asOptionalString(kpi.props.delta);
            return {
              title: label,
              value: delta ? `${value} (${delta})` : value,
            };
          }),
        },
      ];
    }

    // Group sibling Buttons into a single DingTalk `action` block
    if (node.children.length > 0 && node.children.every((c) => c.type === "Button")) {
      const buttons: DingTalkButtonItem[] = [];
      for (const btn of node.children) {
        const compiled = compileDingTalkNode(btn, ctx, false);
        for (const el of compiled) {
          if (el.type === "action") buttons.push(...el.actions);
        }
      }
      return buttons.length > 0 ? [{ type: "action", id, actions: buttons }] : [];
    }

    return node.children.flatMap((c) => compileDingTalkNode(c, ctx, false));
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const text = asString(p.content ?? p.markdown ?? p.text);
    if (!text) return [];
    const formatted =
      p.variant === "heading" || p.as === "h2" || p.as === "h3"
        ? `### ${text}`
        : p.variant === "mono"
          ? `\`${text}\``
          : text;
    return [{ type: "markdown", id, text: formatted }];
  }

  if (node.type === "Label") {
    const text = asString(p.text);
    return text ? [{ type: "markdown", id, text: `**${text}${p.required ? " *" : ""}**` }] : [];
  }

  if (node.type === "Separator") {
    return [{ type: "divider", id }];
  }

  if (node.type === "Collapsible") {
    const title = asOptionalString(p.trigger) ?? "Details";
    const out: DingTalkCardElement[] = [
      { type: "markdown", id: `${id}_hdr`, text: `**▸ ${title}**` },
    ];
    for (const c of node.children) out.push(...compileDingTalkNode(c, ctx, false));
    return out;
  }

  if (
    node.type === "Alert" ||
    node.type === "Callout" ||
    node.type === "Banner" ||
    node.type === "StatusView"
  ) {
    const title = asOptionalString(p.title) ?? asOptionalString(p.status);
    const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
    const text = [title ? `> **${title}**` : "", msg ? `> ${msg}` : ""].filter(Boolean).join("\n");
    const out: DingTalkCardElement[] = text ? [{ type: "markdown", id, text }] : [];
    for (const c of node.children) out.push(...compileDingTalkNode(c, ctx, false));
    return out;
  }

  if (node.type === "Badge") {
    const label = asString(p.label);
    return label ? [{ type: "markdown", id, text: `\`[${label}]\`` }] : [];
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const pct =
      max > min ? Math.round(Math.max(0, Math.min(1, (val - min) / (max - min))) * 100) : 0;
    const label = asOptionalString(p.label) ?? node.type;
    return [{ type: "section", id, fields: [{ title: label, value: `${pct}% (${val}/${max})` }] }];
  }

  if (node.type === "Skeleton") {
    return [{ type: "markdown", id, text: "_Loading…_" }];
  }

  if (node.type === "Kbd") {
    return [{ type: "markdown", id, text: `\`${asString(p.keys)}\`` }];
  }

  if (node.type === "Avatar") {
    ctx.safeUrl(p.src, node);
    return [{ type: "markdown", id, text: `**${asString(p.name, "User")}**` }];
  }

  if (node.type === "Form") {
    const formName = asOptionalString(p.id) ?? asOptionalString(p.formId) ?? node.elementKey;
    const formFields: DingTalkFormField[] = [];
    const extra: DingTalkCardElement[] = [];
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    const submitInfo: {
      label?: string;
      actionId?: string;
      status?: "primary" | "normal" | "danger";
    } = {
      label: asOptionalString(p.submitLabel) ?? "Submit",
      actionId: submitAct?.actionId,
      status: "primary",
    };
    collectFormFields(node.children, ctx, formFields, extra, submitInfo);
    const out: DingTalkCardElement[] = [
      ...extra,
      {
        type: "form",
        id,
        name: formName,
        elements: formFields,
        submitButton: {
          label: submitInfo.label ?? "Submit",
          status: submitInfo.status ?? "primary",
          value: {
            ...(submitInfo.actionId ? { actionId: submitInfo.actionId } : {}),
            formId: formName,
          },
        },
      },
    ];
    return out;
  }

  if (node.type === "Button") {
    const label = asString(p.label, "Action");
    const act = ctx.registerAction(node, "press", { label });
    const safeHref = ctx.safeUrl(p.href ?? p.url, node);
    const btn: DingTalkButtonItem = {
      type: "button",
      id,
      label: { type: "text", text: label },
      status: mapButtonStatus(asOptionalString(p.variant)),
      ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
      actionType: !act && safeHref ? "openUrl" : "callback",
      ...(!act && safeHref ? { url: safeHref } : {}),
      ...(act
        ? { value: { actionId: act.actionId, elementKey: node.elementKey, risk: act.risk } }
        : {}),
    };
    return [{ type: "action", id: `${id}_actions`, actions: [btn] }];
  }

  // Standalone input controls outside Form -> wrap in lightweight single-field form
  const standaloneField = extractFormFieldFromNode(node, ctx);
  if (standaloneField) {
    return [
      {
        type: "form",
        id,
        name: standaloneField.name,
        elements: [standaloneField],
        submitButton: {
          label: "Update",
          status: "normal",
          value: { bindingId: standaloneField.name },
        },
      },
    ];
  }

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
    const out: DingTalkCardElement[] = [];
    if (items.length > 0) {
      out.push({
        type: "action",
        id: `${id}_tabs`,
        actions: items.slice(0, 6).map((item, idx) => {
          const val = asOptionalString(item.value) ?? `tab_${idx}`;
          const lbl = asOptionalString(item.label) ?? `Tab ${idx + 1}`;
          return {
            type: "button",
            id: `${id}_tab_${idx}`,
            label: { type: "text", text: lbl },
            status: val === activeVal ? "primary" : "normal",
            actionType: "callback",
            value: {
              ...(act ? { actionId: act.actionId } : {}),
              ...(binding ? { bindingId: binding.bindingId, statePath: binding.statePath } : {}),
              value: val,
            },
          };
        }),
      });
    }
    const activeItem = items.find((item) => asOptionalString(item.value) === activeVal) ?? items[0];
    if (activeItem && asOptionalString(activeItem.content)) {
      out.push({
        type: "markdown",
        id: `${id}_content`,
        text: asOptionalString(activeItem.content)!,
      });
    }
    for (const c of node.children.filter((ch) => !ch.slot || !activeVal || ch.slot === activeVal)) {
      out.push(...compileDingTalkNode(c, ctx, false));
    }
    return out;
  }

  if (node.type === "Accordion") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    return items.map((item, idx) => ({
      type: "section",
      id: `${id}_${idx}`,
      text: {
        type: "markdown",
        text: `**${asString(item.title, `Section ${idx + 1}`)}**\n${asString(item.content)}`,
      },
    }));
  }

  if (node.type === "Breadcrumb") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const trail = items
      .map((item) => {
        const label = asString(item.label);
        const href = ctx.safeUrl(item.href, node);
        return href ? `[${label}](${href})` : label;
      })
      .join(" / ");
    return trail ? [{ type: "markdown", id, text: trail }] : [];
  }

  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
    const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    return [
      {
        type: "section",
        id,
        fields: [{ title: label, value: delta ? `${val} (${delta})` : val }],
      },
    ];
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) {
      return [{ type: "markdown", id, text: "_Empty table_" }];
    }
    const cols = extracted.columns.slice(0, 8);
    if (extracted.columns.length > 8) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `DingTalk table columns truncated from ${extracted.columns.length} to 8.`,
        elementKey: node.elementKey,
        componentType: node.type,
      });
    }
    const dataRows = extracted.rows.slice(0, 30).map((row) => {
      const rec: Record<string, string> = {};
      cols.forEach((col, ci) => {
        rec[col.key] = row[ci] ?? "—";
      });
      return rec;
    });
    return [
      {
        type: "table",
        id,
        data: {
          meta: cols.map((col) => ({
            aliasName: col.label,
            dataType: "STRING",
            alias: col.key,
          })),
          data: dataRows,
        },
      },
    ];
  }

  if (node.type === "CodeBlock") {
    const lang = asOptionalString(p.language) ?? "";
    const title = asOptionalString(p.title);
    const code = asString(p.code ?? p.content);
    return [
      {
        type: "markdown",
        id,
        text: `${title ? `**${title}**\n` : ""}\`\`\`${lang}\n${code}\n\`\`\``,
      },
    ];
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const lines = items.map(
      (item) =>
        `- **${asString(item.title)}**${asOptionalString(item.time) ? ` (${asOptionalString(item.time)})` : ""}${asOptionalString(item.detail) ? `: ${asOptionalString(item.detail)}` : ""}`
    );
    return lines.length > 0 ? [{ type: "markdown", id, text: lines.join("\n") }] : [];
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      const title = asOptionalString(p.title);
      const out: DingTalkCardElement[] = title
        ? [{ type: "markdown", id: `${id}_title`, text: `**${title}**` }]
        : [];
      for (const c of node.children) out.push(...compileDingTalkNode(c, ctx, false));
      return out;
    }
    const summary = ctx.registerChart(node);
    ctx.warn({
      code: "DEGRADED_COMPONENT",
      message: `DingTalk Interactive Card renders "${node.type}" as structured summary + bar visualization.`,
      elementKey: node.elementKey,
      componentType: node.type,
      degradedTo: "markdown",
    });
    const text = summary.asciiBars
      ? `**${summary.title ?? node.type}**\n\`\`\`\n${summary.asciiBars}\n\`\`\``
      : `**${summary.summaryText}**`;
    return [{ type: "markdown", id, text }];
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    const out: DingTalkCardElement[] = [
      {
        type: "section",
        id: `${id}_meta`,
        text: { type: "markdown", text: `**${title}** (Risk: \`${risk}\`)` },
        ...(params.length > 0
          ? {
              fields: params.map((param) => ({
                title: asString(param.key),
                value: asString(param.value),
              })),
            }
          : {}),
      },
    ];
    const actions: DingTalkButtonItem[] = [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    if (approveAct) {
      actions.push({
        type: "button",
        id: `${id}_approve`,
        label: { type: "text", text: asOptionalString(p.approveLabel) ?? "Approve" },
        status: risk === "critical" || risk === "high" ? "danger" : "primary",
        actionType: "callback",
        value: { actionId: approveAct.actionId, decision: "approve" },
      });
    }
    if (rejectAct) {
      actions.push({
        type: "button",
        id: `${id}_reject`,
        label: { type: "text", text: asOptionalString(p.rejectLabel) ?? "Reject" },
        status: "normal",
        actionType: "callback",
        value: { actionId: rejectAct.actionId, decision: "reject" },
      });
    }
    if (actions.length > 0) out.push({ type: "action", id: `${id}_actions`, actions });
    return out;
  }

  if (node.type === "DiffViewer") {
    const filename = asOptionalString(p.filename) ?? "diff";
    const oldLines = asString(p.oldCode ?? p.before)
      .split("\n")
      .filter(Boolean)
      .map((l) => `- ${l}`);
    const newLines = asString(p.newCode ?? p.after)
      .split("\n")
      .filter(Boolean)
      .map((l) => `+ ${l}`);
    return [
      {
        type: "markdown",
        id,
        text: `**${filename}**\n\`\`\`diff\n${[...oldLines, ...newLines].join("\n")}\n\`\`\``,
      },
    ];
  }

  if (node.type === "SourcesBar") {
    const sources = Array.isArray(p.sources) ? p.sources.filter(isPlainObject) : [];
    const links = sources.map((src, i) => {
      const lbl = asOptionalString(src.title) ?? `Source ${i + 1}`;
      const href = ctx.safeUrl(src.url ?? src.href, node);
      return href ? `[${lbl}](${href})` : lbl;
    });
    return links.length > 0
      ? [{ type: "markdown", id, text: `Sources: ${links.join(" · ")}` }]
      : [];
  }

  if (
    node.type === "ReasoningPanel" ||
    node.type === "ToolTrace" ||
    node.type === "AgentPlanCard" ||
    node.type === "ToolCallCard" ||
    node.type === "TokenMeter" ||
    node.type === "ContextTray"
  ) {
    const title = asOptionalString(p.title) ?? asOptionalString(p.toolName) ?? node.type;
    const steps = Array.isArray(p.steps)
      ? p.steps
          .map((s) =>
            isPlainObject(s) ? `- ${asString(s.label ?? s.title ?? s.tool)}` : `- ${asString(s)}`
          )
          .join("\n")
      : "";
    const detail =
      asOptionalString(p.content) ??
      steps ??
      (p.usedTokens !== undefined
        ? `${asString(p.usedTokens)}/${asString(p.maxTokens)} tokens`
        : "");
    return [{ type: "markdown", id, text: `**${title}**${detail ? `\n${detail}` : ""}` }];
  }

  // Dialog / Sheet / Drawer / ConfirmDialog / Fallback
  const title = asOptionalString(p.title) ?? asOptionalString(p.label) ?? node.type;
  const body =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  const out: DingTalkCardElement[] = [
    {
      type: "markdown",
      id,
      text: [title ? `**${title}**` : "", body ?? ""].filter(Boolean).join("\n"),
    },
  ];
  for (const c of node.children) out.push(...compileDingTalkNode(c, ctx, false));
  return out;
}

// ── Public Compiler, Validator & Prompt ──────────────────────────────────────

export function compileToDingTalkCard(
  spec: ToneSpec,
  options?: DingTalkCompileOptions
): ToneChannelCompileResult<DingTalkCardPayload> {
  return walkToneSpecForChannel("dingtalk", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const contents = root ? compileDingTalkNode(root, ctx, root.type === "Card") : [];
    const safeContents: DingTalkCardElement[] =
      contents.length > 0 ? contents : [{ type: "markdown", id: "empty_body", text: header.title }];

    return {
      config: {
        autoLayout: options?.autoLayout ?? true,
        enableForward: true,
        updateMulti: true,
      },
      header: {
        title: { type: "text", text: truncateText(header.title, 80) },
        ...(header.subtitle
          ? { subtitle: { type: "text", text: truncateText(header.subtitle, 100) } }
          : {}),
        color: mapToneToColor(header.tone),
      },
      contents: safeContents,
    };
  });
}

export function validateDingTalkCard(payload: DingTalkCardPayload): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload?.config || typeof payload.config.autoLayout !== "boolean") {
    issues.push({
      code: "MISSING_CONFIG",
      path: "/config",
      message: "DingTalk card requires a `config` object.",
      severity: "error",
    });
  }
  if (!payload?.header?.title?.text) {
    issues.push({
      code: "MISSING_HEADER",
      path: "/header/title",
      message: "DingTalk card requires `header.title.text`.",
      severity: "error",
    });
  }
  if (!Array.isArray(payload?.contents) || payload.contents.length === 0) {
    issues.push({
      code: "EMPTY_CONTENTS",
      path: "/contents",
      message: "DingTalk card `contents` must contain at least one component.",
      severity: "error",
    });
  } else {
    payload.contents.forEach((el, idx) => {
      if (el.type === "action") {
        if (el.actions.length === 0) {
          issues.push({
            code: "EMPTY_ACTIONS",
            path: `/contents/${idx}/actions`,
            message: "DingTalk `action` block must contain at least one button.",
            severity: "error",
          });
        }
        for (const btn of el.actions) {
          if (btn.actionType === "openUrl" && (!btn.url || !isSafeCatalogUrl(btn.url))) {
            issues.push({
              code: "UNSAFE_URL",
              path: `/contents/${idx}`,
              message: `Unsafe URL blocked in DingTalk button "${btn.id}".`,
              severity: "error",
            });
          }
        }
      }
      if (el.type === "table" && el.data.meta.length === 0) {
        issues.push({
          code: "EMPTY_TABLE_META",
          path: `/contents/${idx}/data/meta`,
          message: "DingTalk `table` requires at least one column in `data.meta`.",
          severity: "error",
        });
      }
    });
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "dingtalk",
    issues,
  };
}

export function dingtalkPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "dingtalk",
      title: "DingTalk Interactive Card",
      nativePrimitives: ["markdown", "section", "action", "divider", "table", "form"],
      recommendedComponents: [
        "Card",
        "Stack",
        "Text",
        "Separator",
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
        "KpiCard",
        "DataTable",
        "BarChart",
        "Timeline",
        "ApprovalCard",
      ],
      constraints: [
        "Group buttons inside `Stack` so they compile into a single DingTalk `action` button bar.",
        "Keep `DataTable` columns <= 8 and rows <= 30 for mobile DingTalk readability.",
        "Wrap editable controls (`Input`, `Textarea`, `Select`, `Switch`, `Checkbox`) in `Form` for single-submit roundtrips.",
      ],
    },
    options
  );
}

export const dingtalkChannelCompiler: ToneChannelCompiler<
  DingTalkCardPayload,
  DingTalkCompileOptions
> = {
  id: "dingtalk",
  name: "DingTalk Interactive Card",
  compile: compileToDingTalkCard,
  validate: validateDingTalkCard,
  prompt: dingtalkPrompt,
};
