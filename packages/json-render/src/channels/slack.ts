/**
 * Slack Block Kit native compiler + Modal View extractor + Tier-3 rate-limit
 * streaming debouncer (`createSlackStreamDebouncer`, default 500ms).
 *
 * Anti-LCD native mappings:
 * - `header`, `section` (with `fields` KPI grid), `divider`, `context`, `actions`, `input`, `table`
 * - Automatic Slack Modal View (`type: "modal"`) extraction when `Form` or editable controls exist
 * - Strict `escapeSlackMrkdwn` + `isSafeCatalogUrl` enforcement
 */

import {
  isPlainObject,
  isSafeCatalogUrl,
  type ToneResolvedNode,
  type ToneSpec,
} from "../core/index.ts";
import {
  asNumber,
  asOptionalString,
  asString,
  buildChannelPrompt,
  createChannelStreamDebouncer,
  escapeSlackMrkdwn,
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
  ToneChannelDebouncerOptions,
  ToneChannelPromptOptions,
  ToneChannelStreamDebouncer,
  ToneChannelValidationIssue,
  ToneChannelValidationResult,
} from "./types.ts";

// ── Slack Block Kit Limits & Types ───────────────────────────────────────────

export const SLACK_MAX_BLOCKS = 50;
export const SLACK_MAX_HEADER_CHARS = 150;
export const SLACK_MAX_SECTION_FIELDS = 10;
export const SLACK_MAX_ACTIONS = 25;
export const SLACK_DEFAULT_DEBOUNCE_MS = 500;

export interface SlackPlainText {
  readonly type: "plain_text";
  readonly text: string;
  readonly emoji?: boolean;
}

export interface SlackMrkdwnText {
  readonly type: "mrkdwn";
  readonly text: string;
}

export interface SlackHeaderBlock {
  readonly type: "header";
  readonly block_id?: string;
  readonly text: SlackPlainText;
}

export interface SlackSectionBlock {
  readonly type: "section";
  readonly block_id?: string;
  readonly text?: SlackMrkdwnText;
  readonly fields?: readonly SlackMrkdwnText[];
}

export interface SlackDividerBlock {
  readonly type: "divider";
  readonly block_id?: string;
}

export interface SlackContextBlock {
  readonly type: "context";
  readonly block_id?: string;
  readonly elements: readonly (SlackMrkdwnText | SlackPlainText)[];
}

export interface SlackButtonElement {
  readonly type: "button";
  readonly action_id: string;
  readonly text: SlackPlainText;
  readonly value?: string;
  readonly style?: "primary" | "danger";
  readonly url?: string;
}

export interface SlackStaticSelectElement {
  readonly type: "static_select";
  readonly action_id: string;
  readonly placeholder?: SlackPlainText;
  readonly initial_option?: {
    readonly text: SlackPlainText;
    readonly value: string;
  };
  readonly options: readonly {
    readonly text: SlackPlainText;
    readonly value: string;
  }[];
}

export interface SlackCheckboxesElement {
  readonly type: "checkboxes";
  readonly action_id: string;
  readonly options: readonly {
    readonly text: SlackPlainText;
    readonly value: string;
  }[];
  readonly initial_options?: readonly {
    readonly text: SlackPlainText;
    readonly value: string;
  }[];
}

export interface SlackPlainTextInputElement {
  readonly type: "plain_text_input";
  readonly action_id: string;
  readonly placeholder?: SlackPlainText;
  readonly initial_value?: string;
  readonly multiline?: boolean;
}

export type SlackActionElement =
  | SlackButtonElement
  | SlackStaticSelectElement
  | SlackCheckboxesElement;

export interface SlackActionsBlock {
  readonly type: "actions";
  readonly block_id?: string;
  readonly elements: readonly SlackActionElement[];
}

export interface SlackInputBlock {
  readonly type: "input";
  readonly block_id: string;
  readonly label: SlackPlainText;
  readonly optional?: boolean;
  readonly hint?: SlackPlainText;
  readonly element: SlackPlainTextInputElement | SlackStaticSelectElement | SlackCheckboxesElement;
}

export interface SlackTableCell {
  readonly type: "raw_text";
  readonly text: string;
}

export interface SlackTableBlock {
  readonly type: "table";
  readonly block_id?: string;
  readonly rows: readonly (readonly SlackTableCell[])[];
}

export type SlackBlock =
  | SlackHeaderBlock
  | SlackSectionBlock
  | SlackDividerBlock
  | SlackContextBlock
  | SlackActionsBlock
  | SlackInputBlock
  | SlackTableBlock;

export interface SlackModalView {
  readonly type: "modal";
  readonly callback_id: string;
  readonly title: SlackPlainText;
  readonly submit: SlackPlainText;
  readonly close: SlackPlainText;
  readonly blocks: readonly SlackBlock[];
}

export interface SlackPayload {
  readonly text: string;
  readonly blocks: readonly SlackBlock[];
  readonly modal?: SlackModalView;
}

export interface SlackCompileOptions extends ToneChannelCompileOptions {
  readonly includeModal?: boolean;
}

// ── Node Compiler ────────────────────────────────────────────────────────────

interface SlackBuildAcc {
  blocks: SlackBlock[];
  modalBlocks: SlackBlock[];
  modalCallbackId?: string;
  modalSubmitLabel?: string;
}

function makePlainText(raw: string, maxLen = 75): SlackPlainText {
  return { type: "plain_text", text: truncateText(raw, maxLen), emoji: true };
}

function makeMrkdwn(raw: string, maxLen = 3000): SlackMrkdwnText {
  return { type: "mrkdwn", text: truncateText(raw, maxLen) };
}

function compileSlackNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  acc: SlackBuildAcc,
  isRootCard: boolean
): void {
  if (node.blocked) return;
  const p = node.props;

  if (node.type === "Card") {
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title || desc) {
        acc.blocks.push({
          type: "section",
          text: makeMrkdwn(
            [title ? `*${escapeSlackMrkdwn(title)}*` : "", desc ? escapeSlackMrkdwn(desc) : ""]
              .filter(Boolean)
              .join("\n")
          ),
        });
      }
    }
    for (const c of node.children) compileSlackNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Stack") {
    // Group sibling KpiCards into a single Slack `section.fields` (<= 10)
    if (node.children.length > 1 && node.children.every((c) => c.type === "KpiCard")) {
      const fields = node.children.slice(0, SLACK_MAX_SECTION_FIELDS).map((kpi) => {
        const label =
          asOptionalString(kpi.props.label) ?? asOptionalString(kpi.props.title) ?? "KPI";
        const val = `${asString(kpi.props.prefix)}${asString(kpi.props.value, "—")}${asString(kpi.props.suffix)}`;
        const delta = asOptionalString(kpi.props.delta);
        return makeMrkdwn(
          `*${escapeSlackMrkdwn(label)}*\n${escapeSlackMrkdwn(val)}${delta ? ` (${escapeSlackMrkdwn(delta)})` : ""}`
        );
      });
      acc.blocks.push({ type: "section", block_id: node.elementKey, fields });
      return;
    }

    // Group sibling Buttons into a single Slack `actions` block
    if (node.children.length > 0 && node.children.every((c) => c.type === "Button")) {
      const buttons: SlackButtonElement[] = [];
      for (const btn of node.children.slice(0, SLACK_MAX_ACTIONS)) {
        const compiledBtn = buildSlackButton(btn, ctx);
        if (compiledBtn) buttons.push(compiledBtn);
      }
      if (buttons.length > 0) {
        acc.blocks.push({ type: "actions", block_id: node.elementKey, elements: buttons });
      }
      return;
    }

    for (const c of node.children) compileSlackNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    if (!content) return;
    if (p.variant === "heading" || p.as === "h2" || p.as === "h3") {
      acc.blocks.push({ type: "header", text: makePlainText(content, SLACK_MAX_HEADER_CHARS) });
    } else if (p.variant === "muted" || p.variant === "caption") {
      acc.blocks.push({ type: "context", elements: [makeMrkdwn(escapeSlackMrkdwn(content))] });
    } else if (p.variant === "mono") {
      acc.blocks.push({ type: "section", text: makeMrkdwn(`\`${escapeSlackMrkdwn(content)}\``) });
    } else {
      acc.blocks.push({ type: "section", text: makeMrkdwn(escapeSlackMrkdwn(content)) });
    }
    return;
  }

  if (node.type === "Label") {
    const text = asOptionalString(p.text);
    if (text) {
      acc.blocks.push({
        type: "context",
        elements: [makeMrkdwn(`*${escapeSlackMrkdwn(text)}${p.required ? " *" : ""}*`)],
      });
    }
    return;
  }

  if (node.type === "Separator") {
    acc.blocks.push({ type: "divider" });
    return;
  }

  if (
    node.type === "Alert" ||
    node.type === "Callout" ||
    node.type === "Banner" ||
    node.type === "StatusView"
  ) {
    const title = asOptionalString(p.title) ?? asOptionalString(p.status);
    const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
    const prefix =
      p.tone === "destructive"
        ? "🚨 "
        : p.tone === "warning"
          ? "⚠️ "
          : p.tone === "success"
            ? "✅ "
            : "ℹ️ ";
    const text = [
      title ? `${prefix}*${escapeSlackMrkdwn(title)}*` : prefix.trim(),
      msg ? escapeSlackMrkdwn(msg) : "",
    ]
      .filter(Boolean)
      .join("\n");
    acc.blocks.push({ type: "section", text: makeMrkdwn(text) });
    for (const c of node.children) compileSlackNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Badge") {
    const label = asOptionalString(p.label);
    if (label) {
      acc.blocks.push({
        type: "context",
        elements: [makeMrkdwn(`\`${escapeSlackMrkdwn(label)}\``)],
      });
    }
    return;
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const pct =
      max > min ? Math.round(Math.max(0, Math.min(1, (val - min) / (max - min))) * 100) : 0;
    const filled = Math.round((pct / 100) * 10);
    const bar = `${"█".repeat(filled)}${"░".repeat(10 - filled)} ${pct}%`;
    const label = asOptionalString(p.label) ?? node.type;
    acc.blocks.push({
      type: "context",
      elements: [makeMrkdwn(`*${escapeSlackMrkdwn(label)}*: \`${bar}\``)],
    });
    return;
  }

  if (node.type === "Kbd") {
    acc.blocks.push({
      type: "context",
      elements: [makeMrkdwn(`\`${escapeSlackMrkdwn(asString(p.keys))}\``)],
    });
    return;
  }

  if (node.type === "Avatar") {
    ctx.safeUrl(p.src, node);
    acc.blocks.push({
      type: "context",
      elements: [makeMrkdwn(`*${escapeSlackMrkdwn(asString(p.name, "User"))}*`)],
    });
    return;
  }

  if (node.type === "Skeleton") {
    acc.blocks.push({ type: "context", elements: [makeMrkdwn("_Loading…_")] });
    return;
  }

  if (node.type === "Form") {
    const formId = asOptionalString(p.id) ?? asOptionalString(p.formId) ?? node.elementKey;
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    if (!acc.modalCallbackId) {
      acc.modalCallbackId = submitAct?.actionId ?? formId;
      acc.modalSubmitLabel = asOptionalString(p.submitLabel) ?? "Submit";
    }
    for (const c of node.children) compileSlackNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Button") {
    const btn = buildSlackButton(node, ctx);
    if (btn) {
      acc.blocks.push({ type: "actions", block_id: `${node.elementKey}_act`, elements: [btn] });
    }
    return;
  }

  if (
    node.type === "Input" ||
    node.type === "Textarea" ||
    node.type === "Slider" ||
    node.type === "ColorPicker"
  ) {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    const err = ctx.getFieldError(node) ?? (typeof p.error === "string" ? p.error : undefined);
    const inputBlock: SlackInputBlock = {
      type: "input",
      block_id: binding?.bindingId ?? node.elementKey,
      label: makePlainText(label, 75),
      optional: !node.validateRule?.required,
      ...(err ? { hint: makePlainText(`Error: ${err}`, 150) } : {}),
      element: {
        type: "plain_text_input",
        action_id: act?.actionId ?? binding?.bindingId ?? node.elementKey,
        ...(asOptionalString(p.placeholder)
          ? { placeholder: makePlainText(asOptionalString(p.placeholder)!, 150) }
          : {}),
        ...(asOptionalString(p.value) !== undefined
          ? { initial_value: asOptionalString(p.value) }
          : {}),
        ...(node.type === "Textarea" ? { multiline: true } : {}),
      },
    };
    acc.blocks.push(inputBlock);
    acc.modalBlocks.push(inputBlock);
    return;
  }

  if (node.type === "Select" || node.type === "SegmentedControl") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    const options = extractOptions(p).slice(0, 100);
    if (options.length === 0) return;
    const slackOptions = options.map((o) => ({
      text: makePlainText(o.label, 75),
      value: truncateText(o.value, 75),
    }));
    const selectedVal = asOptionalString(p.value ?? p.defaultValue);
    const initialOption = selectedVal
      ? slackOptions.find((o) => o.value === selectedVal)
      : undefined;
    const selectEl: SlackStaticSelectElement = {
      type: "static_select",
      action_id: act?.actionId ?? binding?.bindingId ?? node.elementKey,
      ...(asOptionalString(p.placeholder)
        ? { placeholder: makePlainText(asOptionalString(p.placeholder)!, 150) }
        : {}),
      ...(initialOption ? { initial_option: initialOption } : {}),
      options: slackOptions,
    };
    const inputBlock: SlackInputBlock = {
      type: "input",
      block_id: binding?.bindingId ?? node.elementKey,
      label: makePlainText(label, 75),
      optional: !node.validateRule?.required,
      element: selectEl,
    };
    acc.blocks.push({
      type: "actions",
      block_id: `${node.elementKey}_sel`,
      elements: [selectEl],
    });
    acc.modalBlocks.push(inputBlock);
    return;
  }

  if (node.type === "Switch" || node.type === "Checkbox") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "checked", label);
    const act = ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    const opt = { text: makePlainText(label, 75), value: "true" };
    const checkboxEl: SlackCheckboxesElement = {
      type: "checkboxes",
      action_id: act?.actionId ?? binding?.bindingId ?? node.elementKey,
      options: [opt],
      ...(p.checked === true ? { initial_options: [opt] } : {}),
    };
    acc.blocks.push({
      type: "actions",
      block_id: `${node.elementKey}_chk`,
      elements: [checkboxEl],
    });
    acc.modalBlocks.push({
      type: "input",
      block_id: binding?.bindingId ?? node.elementKey,
      label: makePlainText(label, 75),
      optional: !node.validateRule?.required,
      element: checkboxEl,
    });
    return;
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
    if (items.length > 0) {
      acc.blocks.push({
        type: "actions",
        block_id: `${node.elementKey}_tabs`,
        elements: items.slice(0, 5).map((item, idx) => {
          const val = asOptionalString(item.value) ?? `tab_${idx}`;
          const lbl = asOptionalString(item.label) ?? `Tab ${idx + 1}`;
          return {
            type: "button",
            action_id: `${act?.actionId ?? node.elementKey}_t${idx}`,
            text: makePlainText(lbl, 75),
            value: val,
            ...(val === activeVal ? { style: "primary" as const } : {}),
          };
        }),
      });
    }
    const activeItem = items.find((i) => asOptionalString(i.value) === activeVal) ?? items[0];
    if (activeItem && asOptionalString(activeItem.content)) {
      acc.blocks.push({
        type: "section",
        text: makeMrkdwn(escapeSlackMrkdwn(asOptionalString(activeItem.content)!)),
      });
    }
    for (const c of node.children.filter((ch) => !ch.slot || !activeVal || ch.slot === activeVal)) {
      compileSlackNode(c, ctx, acc, false);
    }
    return;
  }

  if (node.type === "Accordion" || node.type === "Collapsible") {
    if (node.type === "Collapsible") {
      acc.blocks.push({
        type: "section",
        text: makeMrkdwn(`*▸ ${escapeSlackMrkdwn(asOptionalString(p.trigger) ?? "Details")}*`),
      });
      for (const c of node.children) compileSlackNode(c, ctx, acc, false);
    } else {
      const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
      for (const item of items) {
        acc.blocks.push({
          type: "section",
          text: makeMrkdwn(
            `*${escapeSlackMrkdwn(asString(item.title))}*\n${escapeSlackMrkdwn(asString(item.content))}`
          ),
        });
      }
    }
    return;
  }

  if (node.type === "Breadcrumb" || node.type === "SourcesBar") {
    const items = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
    const parts = items.filter(isPlainObject).map((item, i) => {
      const lbl = escapeSlackMrkdwn(
        asOptionalString(item.label) ?? asOptionalString(item.title) ?? `Item ${i + 1}`
      );
      const href = ctx.safeUrl(item.href ?? item.url, node);
      return href ? `<${href}|${lbl}>` : lbl;
    });
    if (parts.length > 0) {
      acc.blocks.push({
        type: "context",
        elements: [makeMrkdwn(parts.join(node.type === "Breadcrumb" ? " / " : " · "))],
      });
    }
    return;
  }

  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
    const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    acc.blocks.push({
      type: "section",
      fields: [
        makeMrkdwn(
          `*${escapeSlackMrkdwn(label)}*\n${escapeSlackMrkdwn(val)}${delta ? ` (${escapeSlackMrkdwn(delta)})` : ""}`
        ),
      ],
    });
    return;
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) return;
    const headerRow: SlackTableCell[] = extracted.columns.slice(0, 10).map((col) => ({
      type: "raw_text",
      text: col.label,
    }));
    const bodyRows: SlackTableCell[][] = extracted.rows.slice(0, 40).map((row) =>
      extracted.columns.slice(0, 10).map((_, ci) => ({
        type: "raw_text",
        text: row[ci] ?? "—",
      }))
    );
    acc.blocks.push({
      type: "table",
      block_id: node.elementKey,
      rows: [headerRow, ...bodyRows],
    });
    return;
  }

  if (node.type === "CodeBlock" || node.type === "DiffViewer") {
    const title = asOptionalString(p.title) ?? asOptionalString(p.filename);
    const body =
      node.type === "DiffViewer"
        ? [
            ...asString(p.oldCode ?? p.before)
              .split("\n")
              .filter(Boolean)
              .map((l) => `- ${l}`),
            ...asString(p.newCode ?? p.after)
              .split("\n")
              .filter(Boolean)
              .map((l) => `+ ${l}`),
          ].join("\n")
        : asString(p.code ?? p.content);
    acc.blocks.push({
      type: "section",
      text: makeMrkdwn(
        `${title ? `*${escapeSlackMrkdwn(title)}*\n` : ""}\`\`\`\n${escapeSlackMrkdwn(body)}\n\`\`\``
      ),
    });
    return;
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const lines = items.map(
      (item) =>
        `• *${escapeSlackMrkdwn(asString(item.title))}*${asOptionalString(item.time) ? ` (${escapeSlackMrkdwn(asOptionalString(item.time)!)})` : ""}${asOptionalString(item.detail) ? ` — ${escapeSlackMrkdwn(asOptionalString(item.detail)!)}` : ""}`
    );
    if (lines.length > 0) {
      acc.blocks.push({ type: "section", text: makeMrkdwn(lines.join("\n")) });
    }
    return;
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      const title = asOptionalString(p.title);
      if (title)
        acc.blocks.push({ type: "section", text: makeMrkdwn(`*${escapeSlackMrkdwn(title)}*`) });
      for (const c of node.children) compileSlackNode(c, ctx, acc, false);
      return;
    }
    const summary = ctx.registerChart(node);
    const content = summary.asciiBars
      ? `*${escapeSlackMrkdwn(summary.title ?? node.type)}*\n\`\`\`\n${escapeSlackMrkdwn(summary.asciiBars)}\n\`\`\``
      : `*${escapeSlackMrkdwn(summary.summaryText)}*`;
    acc.blocks.push({ type: "section", text: makeMrkdwn(content) });
    return;
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    acc.blocks.push({
      type: "section",
      text: makeMrkdwn(`🛡️ *${escapeSlackMrkdwn(title)}* · Risk: \`${escapeSlackMrkdwn(risk)}\``),
      ...(params.length > 0
        ? {
            fields: params
              .slice(0, SLACK_MAX_SECTION_FIELDS)
              .map((param) =>
                makeMrkdwn(
                  `*${escapeSlackMrkdwn(asString(param.key))}*\n${escapeSlackMrkdwn(asString(param.value))}`
                )
              ),
          }
        : {}),
    });
    const btns: SlackButtonElement[] = [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    if (approveAct) {
      btns.push({
        type: "button",
        action_id: approveAct.actionId,
        text: makePlainText(asOptionalString(p.approveLabel) ?? "Approve", 75),
        value: approveAct.actionId,
        style: risk === "critical" || risk === "high" ? "danger" : "primary",
      });
    }
    if (rejectAct) {
      btns.push({
        type: "button",
        action_id: rejectAct.actionId,
        text: makePlainText(asOptionalString(p.rejectLabel) ?? "Reject", 75),
        value: rejectAct.actionId,
      });
    }
    if (btns.length > 0) {
      acc.blocks.push({ type: "actions", block_id: `${node.elementKey}_approval`, elements: btns });
    }
    return;
  }

  // AI / Overlay / Fallback
  const title =
    asOptionalString(p.title) ??
    asOptionalString(p.toolName) ??
    asOptionalString(p.label) ??
    node.type;
  const detail =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  acc.blocks.push({
    type: "section",
    text: makeMrkdwn(
      [title ? `*${escapeSlackMrkdwn(title)}*` : "", detail ? escapeSlackMrkdwn(detail) : ""]
        .filter(Boolean)
        .join("\n")
    ),
  });
  for (const c of node.children) compileSlackNode(c, ctx, acc, false);
}

function buildSlackButton(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext
): SlackButtonElement | null {
  const p = node.props;
  const label = asString(p.label, "Action");
  const act = ctx.registerAction(node, "press", { label });
  const safeHref = ctx.safeUrl(p.href ?? p.url, node);
  const style: SlackButtonElement["style"] =
    p.variant === "destructive"
      ? "danger"
      : p.variant === "primary" || p.variant === "accent"
        ? "primary"
        : undefined;
  return {
    type: "button",
    action_id: act?.actionId ?? `btn_${node.elementKey}`,
    text: makePlainText(label, 75),
    ...(act ? { value: act.actionId } : {}),
    ...(style ? { style } : {}),
    ...(!act && safeHref ? { url: safeHref } : {}),
  };
}

// ── Public Compiler, Debouncer, Validator & Prompt ───────────────────────────

export function compileToSlackBlockKit(
  spec: ToneSpec,
  options?: SlackCompileOptions
): ToneChannelCompileResult<SlackPayload> {
  return walkToneSpecForChannel("slack", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const acc: SlackBuildAcc = { blocks: [], modalBlocks: [] };

    acc.blocks.push({
      type: "header",
      text: makePlainText(header.title, SLACK_MAX_HEADER_CHARS),
    });
    if (header.subtitle) {
      acc.blocks.push({
        type: "context",
        elements: [makeMrkdwn(escapeSlackMrkdwn(header.subtitle))],
      });
    }

    if (root) {
      compileSlackNode(root, ctx, acc, root.type === "Card");
    }

    if (acc.blocks.length > SLACK_MAX_BLOCKS) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `Slack Block Kit payload truncated from ${acc.blocks.length} to ${SLACK_MAX_BLOCKS} blocks.`,
      });
    }
    const blocks = acc.blocks.slice(0, SLACK_MAX_BLOCKS);

    const includeModal = options?.includeModal !== false;
    const modal: SlackModalView | undefined =
      includeModal && acc.modalBlocks.length > 0
        ? {
            type: "modal",
            callback_id: acc.modalCallbackId ?? options?.messageId ?? "tone_form_modal",
            title: makePlainText(header.title, 24),
            submit: makePlainText(acc.modalSubmitLabel ?? "Submit", 24),
            close: makePlainText("Cancel", 24),
            blocks: acc.modalBlocks.slice(0, SLACK_MAX_BLOCKS),
          }
        : undefined;

    return {
      text: truncateText(
        header.subtitle ? `${header.title}: ${header.subtitle}` : header.title,
        300
      ),
      blocks,
      ...(modal ? { modal } : {}),
    };
  });
}

/**
 * Rate-limit protective streaming debouncer for Slack `chat.update` (Tier 3 ~50/min).
 * Defaults to 500ms trailing debounce with 1500ms maxWait.
 */
export function createSlackStreamDebouncer<TInput = SlackPayload>(
  options: Omit<ToneChannelDebouncerOptions<TInput>, "intervalMs"> & {
    readonly intervalMs?: number;
  }
): ToneChannelStreamDebouncer<TInput> {
  return createChannelStreamDebouncer<TInput>({
    ...options,
    intervalMs: options.intervalMs ?? SLACK_DEFAULT_DEBOUNCE_MS,
    maxWaitMs: options.maxWaitMs ?? (options.intervalMs ?? SLACK_DEFAULT_DEBOUNCE_MS) * 3,
  });
}

export function validateSlackPayload(payload: SlackPayload): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || !Array.isArray(payload.blocks) || payload.blocks.length === 0) {
    issues.push({
      code: "EMPTY_BLOCKS",
      path: "/blocks",
      message: "Slack Block Kit payload requires a non-empty `blocks` array.",
      severity: "error",
    });
    return { valid: false, channel: "slack", issues };
  }
  if (payload.blocks.length > SLACK_MAX_BLOCKS) {
    issues.push({
      code: "BLOCK_LIMIT_EXCEEDED",
      path: "/blocks",
      message: `Slack message exceeds max ${SLACK_MAX_BLOCKS} blocks (${payload.blocks.length}).`,
      severity: "error",
    });
  }
  payload.blocks.forEach((b, idx) => {
    if (b.type === "header" && b.text.text.length > SLACK_MAX_HEADER_CHARS) {
      issues.push({
        code: "HEADER_TOO_LONG",
        path: `/blocks/${idx}/text`,
        message: `Slack header exceeds ${SLACK_MAX_HEADER_CHARS} chars.`,
        severity: "error",
      });
    }
    if (b.type === "section" && b.fields && b.fields.length > SLACK_MAX_SECTION_FIELDS) {
      issues.push({
        code: "SECTION_FIELDS_LIMIT",
        path: `/blocks/${idx}/fields`,
        message: `Slack section.fields exceeds max ${SLACK_MAX_SECTION_FIELDS}.`,
        severity: "error",
      });
    }
    if (b.type === "actions") {
      if (b.elements.length > SLACK_MAX_ACTIONS) {
        issues.push({
          code: "ACTIONS_LIMIT",
          path: `/blocks/${idx}/elements`,
          message: `Slack actions block exceeds max ${SLACK_MAX_ACTIONS} elements.`,
          severity: "error",
        });
      }
      for (const el of b.elements) {
        if (el.type === "button" && el.url && !isSafeCatalogUrl(el.url)) {
          issues.push({
            code: "UNSAFE_URL",
            path: `/blocks/${idx}/elements`,
            message: `Unsafe URL blocked in Slack button: "${el.url}".`,
            severity: "error",
          });
        }
      }
    }
  });
  if (payload.modal && payload.modal.title.text.length > 24) {
    issues.push({
      code: "MODAL_TITLE_TOO_LONG",
      path: "/modal/title",
      message: "Slack Modal title must be <= 24 characters.",
      severity: "error",
    });
  }
  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "slack",
    issues,
  };
}

export function slackPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "slack",
      title: "Slack Block Kit",
      nativePrimitives: [
        "header",
        "section",
        "divider",
        "context",
        "actions",
        "input",
        "table",
        "modal",
      ],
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
        "Checkbox",
        "Switch",
        "Button",
        "Tabs",
        "KpiCard",
        "DataTable",
        "BarChart",
        "ApprovalCard",
        "SourcesBar",
      ],
      constraints: [
        "Keep total message blocks <= 50 and section KPI field groups <= 10.",
        "Wrap form inputs in `Form` — the compiler automatically extracts a Slack Modal View (`views.open`) alongside inline blocks.",
        "Debounce streaming `chat.update` edits at >= 500ms via `createSlackStreamDebouncer` to stay within Tier 3 rate limits.",
      ],
    },
    options
  );
}

export const slackChannelCompiler: ToneChannelCompiler<SlackPayload, SlackCompileOptions> = {
  id: "slack",
  name: "Slack Block Kit",
  compile: compileToSlackBlockKit,
  validate: validateSlackPayload,
  prompt: slackPrompt,
};
