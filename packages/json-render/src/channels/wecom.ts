/**
 * WeCom (Enterprise WeChat) Template Card native compiler.
 *
 * Supports all 4 official template card types:
 * - `text_notice`: rich structured summary + emphasis KPI + horizontal KV list + jump links
 * - `button_interaction`: interactive buttons with `key` callbacks
 * - `vote_interaction`: checkbox / switch multi-choice submission
 * - `multiple_interaction`: dropdown `select_list` + submit button
 *
 * Strictly enforces official WeCom field limits with graceful truncation warnings:
 * - `horizontal_content_list <= 6`
 * - `button_list <= 6`
 * - `jump_list <= 3`
 * - `select_list <= 3` (each `option_list <= 10`)
 * - `checkbox.option_list <= 20`
 * - `sub_title_text <= 112` chars
 */

import {
  isPlainObject,
  isSafeCatalogUrl,
  type ToneResolvedNode,
  type ToneSpec,
} from "../core/index.ts";
import {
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

// ── Official WeCom Limits ────────────────────────────────────────────────────

export const WECOM_MAX_HORIZONTAL_CONTENT = 6;
export const WECOM_MAX_BUTTONS = 6;
export const WECOM_MAX_JUMP_LINKS = 3;
export const WECOM_MAX_SELECT_LIST = 3;
export const WECOM_MAX_SELECT_OPTIONS = 10;
export const WECOM_MAX_CHECKBOX_OPTIONS = 20;
export const WECOM_MAX_SUBTITLE_CHARS = 112;

// ── WeCom Template Card Types ────────────────────────────────────────────────

export type WeComCardType =
  | "text_notice"
  | "button_interaction"
  | "vote_interaction"
  | "multiple_interaction";

export interface WeComHorizontalContentItem {
  readonly type?: 0 | 1;
  readonly keyname: string;
  readonly value: string;
  readonly url?: string;
}

export interface WeComJumpItem {
  readonly type: 1;
  readonly title: string;
  readonly url: string;
}

export interface WeComButtonItem {
  readonly text: string;
  readonly style: 1 | 2 | 3 | 4;
  readonly key: string;
}

export interface WeComSelectItem {
  readonly question_key: string;
  readonly title: string;
  readonly selected_id?: string;
  readonly option_list: readonly {
    readonly id: string;
    readonly text: string;
  }[];
}

export interface WeComCheckboxGroup {
  readonly question_key: string;
  readonly mode: 0 | 1;
  readonly option_list: readonly {
    readonly id: string;
    readonly text: string;
    readonly is_checked?: boolean;
  }[];
}

export interface WeComTemplateCardBody {
  readonly card_type: WeComCardType;
  readonly task_id?: string;
  readonly main_title: {
    readonly title: string;
    readonly desc?: string;
  };
  readonly emphasis_content?: {
    readonly title: string;
    readonly desc: string;
  };
  readonly quote_area?: {
    readonly type: 0 | 1;
    readonly url?: string;
    readonly title: string;
    readonly quote_text: string;
  };
  readonly sub_title_text?: string;
  readonly horizontal_content_list?: readonly WeComHorizontalContentItem[];
  readonly jump_list?: readonly WeComJumpItem[];
  readonly card_action?: {
    readonly type: 1;
    readonly url: string;
  };
  readonly button_list?: readonly WeComButtonItem[];
  readonly checkbox?: WeComCheckboxGroup;
  readonly select_list?: readonly WeComSelectItem[];
  readonly submit_button?: {
    readonly text: string;
    readonly key: string;
  };
}

export interface WeComCardPayload {
  readonly msgtype: "template_card";
  readonly template_card: WeComTemplateCardBody;
}

export interface WeComCompileOptions extends ToneChannelCompileOptions {
  readonly cardType?: WeComCardType;
  readonly taskId?: string;
}

// ── Collector ────────────────────────────────────────────────────────────────

interface WeComAccumulator {
  emphasis?: { readonly title: string; readonly desc: string };
  quote?: { readonly title: string; readonly quote_text: string; readonly url?: string };
  subtitleParts: string[];
  horizontalItems: WeComHorizontalContentItem[];
  jumpItems: WeComJumpItem[];
  buttons: WeComButtonItem[];
  selects: WeComSelectItem[];
  checkboxOptions: Array<{
    readonly id: string;
    readonly text: string;
    readonly is_checked?: boolean;
  }>;
  checkboxQuestionKey?: string;
  submitButton?: { readonly text: string; readonly key: string };
}

function mapButtonStyle(variant: string | undefined): 1 | 2 | 3 | 4 {
  switch (variant) {
    case "primary":
    case "accent":
      return 1; // Primary blue
    case "destructive":
      return 3; // Danger red
    case "ghost":
    case "link":
      return 4; // Subtle
    default:
      return 2; // Secondary neutral
  }
}

function collectWeComNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  acc: WeComAccumulator
): void {
  if (node.blocked) return;
  const p = node.props;

  switch (node.type) {
    case "KpiCard": {
      const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "Metric";
      const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
      const delta = asOptionalString(p.delta);
      const displayVal = delta ? `${val} (${delta})` : val;
      if (!acc.emphasis) {
        acc.emphasis = {
          title: truncateText(val, 24),
          desc: truncateText(delta ? `${label} · ${delta}` : label, 30),
        };
      } else {
        acc.horizontalItems.push({
          keyname: truncateText(label, 12),
          value: truncateText(displayVal, 30),
        });
      }
      return;
    }

    case "Alert":
    case "Callout":
    case "Banner":
    case "StatusView": {
      const title = asOptionalString(p.title) ?? asOptionalString(p.status) ?? "Notice";
      const text = asOptionalString(p.message) ?? asOptionalString(p.description) ?? "";
      if (!acc.quote && (title || text)) {
        acc.quote = {
          title: truncateText(title, 26),
          quote_text: truncateText(text || title, 60),
        };
      } else if (text) {
        acc.subtitleParts.push(`${title}: ${text}`);
      }
      break;
    }

    case "Text":
    case "Markdown": {
      const content =
        asOptionalString(p.content) ?? asOptionalString(p.markdown) ?? asOptionalString(p.text);
      if (content) acc.subtitleParts.push(content);
      return;
    }

    case "Badge": {
      const label = asOptionalString(p.label);
      if (label) {
        acc.horizontalItems.push({
          keyname: "Status",
          value: truncateText(label, 24),
        });
      }
      return;
    }

    case "Progress":
    case "Meter": {
      const label = asOptionalString(p.label) ?? node.type;
      const val = asString(p.value, "0");
      const max = asString(p.max, "100");
      acc.horizontalItems.push({
        keyname: truncateText(label, 12),
        value: `${val}/${max}`,
      });
      return;
    }

    case "Button": {
      const label = asString(p.label, "Action");
      const act = ctx.registerAction(node, "press", { label });
      const safeHref = ctx.safeUrl(p.href ?? p.url, node);
      if (p.type === "submit" && act && !acc.submitButton) {
        acc.submitButton = { text: truncateText(label, 18), key: act.actionId };
      } else if (act) {
        acc.buttons.push({
          text: truncateText(label, 18),
          style: mapButtonStyle(asOptionalString(p.variant)),
          key: act.actionId,
        });
      } else if (safeHref) {
        acc.jumpItems.push({
          type: 1,
          title: truncateText(label, 18),
          url: safeHref,
        });
      }
      return;
    }

    case "Select":
    case "SegmentedControl":
    case "Tabs": {
      const label = asOptionalString(p.label) ?? "Select";
      const binding = ctx.registerControlBinding(node, "value", label);
      const act = ctx.registerAction(node, "change", {
        label,
        bindStatePath: binding?.statePath,
      });
      const options = extractOptions(p);
      if (options.length > WECOM_MAX_SELECT_OPTIONS) {
        ctx.warn({
          code: "TRUNCATED_LIST",
          message: `WeCom select_list options truncated from ${options.length} to ${WECOM_MAX_SELECT_OPTIONS}.`,
          elementKey: node.elementKey,
          componentType: node.type,
        });
      }
      if (options.length > 0) {
        acc.selects.push({
          question_key: binding?.bindingId ?? act?.actionId ?? node.elementKey,
          title: truncateText(label, 18),
          ...(asOptionalString(p.value ?? p.defaultValue)
            ? { selected_id: asOptionalString(p.value ?? p.defaultValue) }
            : {}),
          option_list: options.slice(0, WECOM_MAX_SELECT_OPTIONS).map((o) => ({
            id: o.value,
            text: truncateText(o.label, 20),
          })),
        });
      }
      break;
    }

    case "Switch":
    case "Checkbox": {
      const label = asOptionalString(p.label) ?? node.elementKey;
      const binding = ctx.registerControlBinding(node, "checked", label);
      ctx.registerAction(node, "change", {
        label,
        bindStatePath: binding?.statePath,
      });
      if (!acc.checkboxQuestionKey) {
        acc.checkboxQuestionKey = binding?.bindingId ?? node.elementKey;
      }
      acc.checkboxOptions.push({
        id: binding?.bindingId ?? node.elementKey,
        text: truncateText(label, 24),
        is_checked: p.checked === true,
      });
      return;
    }

    case "Input":
    case "Textarea":
    case "Slider":
    case "ColorPicker": {
      const label = asOptionalString(p.label) ?? node.elementKey;
      ctx.registerControlBinding(node, "value", label);
      const val = asOptionalString(p.value) ?? asOptionalString(p.placeholder) ?? "—";
      const err = ctx.getFieldError(node);
      acc.horizontalItems.push({
        keyname: truncateText(label, 12),
        value: truncateText(err ? `${val} (⚠ ${err})` : val, 30),
      });
      ctx.warn({
        code: "DEGRADED_COMPONENT",
        message: `WeCom template_card has no free-text input; degraded ${node.type} "${node.elementKey}" to horizontal_content_list.`,
        elementKey: node.elementKey,
        componentType: node.type,
        degradedTo: "horizontal_content_list",
      });
      return;
    }

    case "Form": {
      const submitAct = ctx.registerAction(node, "submit", {
        label: asOptionalString(p.submitLabel) ?? "Submit",
      });
      if (submitAct && !acc.submitButton) {
        acc.submitButton = {
          text: truncateText(asOptionalString(p.submitLabel) ?? "Submit", 18),
          key: submitAct.actionId,
        };
      }
      break;
    }

    case "DataTable":
    case "VirtualDataGrid": {
      const extracted = extractTableData(p);
      extracted.rows.forEach((row, idx) => {
        const keyname = row[0] ?? `Row ${idx + 1}`;
        const value = row.slice(1).join(" · ") || keyname;
        acc.horizontalItems.push({
          keyname: truncateText(keyname, 12),
          value: truncateText(value, 30),
        });
      });
      ctx.warn({
        code: "DEGRADED_COMPONENT",
        message: `WeCom template_card degraded ${node.type} into horizontal_content_list rows.`,
        elementKey: node.elementKey,
        componentType: node.type,
        degradedTo: "horizontal_content_list",
      });
      return;
    }

    case "Breadcrumb":
    case "SourcesBar": {
      const list = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
      for (const entry of list) {
        if (!isPlainObject(entry)) continue;
        const lbl = asOptionalString(entry.label) ?? asOptionalString(entry.title);
        const href = ctx.safeUrl(entry.href ?? entry.url, node);
        if (lbl && href) {
          acc.jumpItems.push({ type: 1, title: truncateText(lbl, 18), url: href });
        }
      }
      return;
    }

    case "ApprovalCard": {
      const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
      for (const param of params) {
        acc.horizontalItems.push({
          keyname: truncateText(asString(param.key), 12),
          value: truncateText(asString(param.value), 30),
        });
      }
      const approveAct = ctx.registerAction(node, "approve", {
        label: asOptionalString(p.approveLabel) ?? "Approve",
      });
      const rejectAct = ctx.registerAction(node, "reject", {
        label: asOptionalString(p.rejectLabel) ?? "Reject",
      });
      if (approveAct) {
        acc.buttons.push({
          text: truncateText(asOptionalString(p.approveLabel) ?? "Approve", 18),
          style: p.riskLevel === "critical" || p.riskLevel === "high" ? 3 : 1,
          key: approveAct.actionId,
        });
      }
      if (rejectAct) {
        acc.buttons.push({
          text: truncateText(asOptionalString(p.rejectLabel) ?? "Reject", 18),
          style: 2,
          key: rejectAct.actionId,
        });
      }
      return;
    }

    default: {
      if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
        if (node.type === "ChartCard" && node.children.length > 0) {
          break;
        }
        const summary = ctx.registerChart(node);
        acc.subtitleParts.push(summary.summaryText);
        if (summary.series[0]) {
          for (const pt of summary.series[0].points) {
            acc.horizontalItems.push({
              keyname: truncateText(pt.label, 12),
              value: truncateText(`${pt.value}${summary.unit ? ` ${summary.unit}` : ""}`, 30),
            });
          }
        }
        return;
      }
      const label = asOptionalString(p.title) ?? asOptionalString(p.label);
      const desc =
        asOptionalString(p.description) ??
        asOptionalString(p.content) ??
        asOptionalString(p.message);
      if (label && desc) {
        acc.horizontalItems.push({
          keyname: truncateText(label, 12),
          value: truncateText(desc, 30),
        });
      } else if (desc) {
        acc.subtitleParts.push(desc);
      }
      break;
    }
  }

  for (const child of node.children) {
    collectWeComNode(child, ctx, acc);
  }
}

// ── Public Compiler, Validator & Prompt ──────────────────────────────────────

export function compileToWeComCard(
  spec: ToneSpec,
  options?: WeComCompileOptions
): ToneChannelCompileResult<WeComCardPayload> {
  return walkToneSpecForChannel("wecom", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const acc: WeComAccumulator = {
      subtitleParts: [],
      horizontalItems: [],
      jumpItems: [],
      buttons: [],
      selects: [],
      checkboxOptions: [],
    };
    if (root) {
      collectWeComNode(root, ctx, acc);
    }

    // Strict WeCom field count caps with warning telemetry
    if (acc.horizontalItems.length > WECOM_MAX_HORIZONTAL_CONTENT) {
      ctx.warn({
        code: "FIELD_LIMIT_EXCEEDED",
        message: `WeCom horizontal_content_list truncated from ${acc.horizontalItems.length} to ${WECOM_MAX_HORIZONTAL_CONTENT}.`,
      });
    }
    const horizontalList = acc.horizontalItems.slice(0, WECOM_MAX_HORIZONTAL_CONTENT);

    if (acc.buttons.length > WECOM_MAX_BUTTONS) {
      ctx.warn({
        code: "FIELD_LIMIT_EXCEEDED",
        message: `WeCom button_list truncated from ${acc.buttons.length} to ${WECOM_MAX_BUTTONS}.`,
      });
    }
    const buttonList = acc.buttons.slice(0, WECOM_MAX_BUTTONS);

    if (acc.jumpItems.length > WECOM_MAX_JUMP_LINKS) {
      ctx.warn({
        code: "FIELD_LIMIT_EXCEEDED",
        message: `WeCom jump_list truncated from ${acc.jumpItems.length} to ${WECOM_MAX_JUMP_LINKS}.`,
      });
    }
    const jumpList = acc.jumpItems.slice(0, WECOM_MAX_JUMP_LINKS);

    if (acc.selects.length > WECOM_MAX_SELECT_LIST) {
      ctx.warn({
        code: "FIELD_LIMIT_EXCEEDED",
        message: `WeCom select_list truncated from ${acc.selects.length} to ${WECOM_MAX_SELECT_LIST}.`,
      });
    }
    const selectList = acc.selects.slice(0, WECOM_MAX_SELECT_LIST);

    if (acc.checkboxOptions.length > WECOM_MAX_CHECKBOX_OPTIONS) {
      ctx.warn({
        code: "FIELD_LIMIT_EXCEEDED",
        message: `WeCom checkbox.option_list truncated from ${acc.checkboxOptions.length} to ${WECOM_MAX_CHECKBOX_OPTIONS}.`,
      });
    }
    const checkboxOptions = acc.checkboxOptions.slice(0, WECOM_MAX_CHECKBOX_OPTIONS);

    // Choose optimal WeCom card_type based on detected controls
    const cardType: WeComCardType =
      options?.cardType ??
      (selectList.length > 0
        ? "multiple_interaction"
        : checkboxOptions.length > 0 && buttonList.length === 0
          ? "vote_interaction"
          : buttonList.length > 0
            ? "button_interaction"
            : "text_notice");

    const subtitleText =
      acc.subtitleParts.length > 0
        ? truncateText(acc.subtitleParts.join(" · "), WECOM_MAX_SUBTITLE_CHARS)
        : undefined;

    const baseCard: WeComTemplateCardBody = {
      card_type: cardType,
      ...(options?.taskId || options?.messageId
        ? { task_id: options?.taskId ?? options?.messageId }
        : {}),
      main_title: {
        title: truncateText(header.title, 36),
        ...(header.subtitle ? { desc: truncateText(header.subtitle, 44) } : {}),
      },
      ...(cardType === "text_notice" && acc.emphasis ? { emphasis_content: acc.emphasis } : {}),
      ...(acc.quote
        ? {
            quote_area: {
              type: acc.quote.url ? (1 as const) : (0 as const),
              ...(acc.quote.url ? { url: acc.quote.url } : {}),
              title: acc.quote.title,
              quote_text: acc.quote.quote_text,
            },
          }
        : {}),
      ...(subtitleText ? { sub_title_text: subtitleText } : {}),
      ...(horizontalList.length > 0 &&
      (cardType === "text_notice" || cardType === "button_interaction")
        ? { horizontal_content_list: horizontalList }
        : {}),
      ...(jumpList.length > 0 && cardType === "text_notice" ? { jump_list: jumpList } : {}),
      ...(jumpList[0] && cardType === "text_notice"
        ? { card_action: { type: 1 as const, url: jumpList[0].url } }
        : {}),
      ...(cardType === "button_interaction"
        ? {
            button_list:
              buttonList.length > 0
                ? buttonList
                : [{ text: "Confirm", style: 1 as const, key: "confirm" }],
          }
        : {}),
      ...(cardType === "vote_interaction"
        ? {
            checkbox: {
              question_key: acc.checkboxQuestionKey ?? "vote_options",
              mode: checkboxOptions.length > 1 ? (1 as const) : (0 as const),
              option_list: checkboxOptions,
            },
            submit_button: acc.submitButton ?? { text: "Submit", key: "submit_vote" },
          }
        : {}),
      ...(cardType === "multiple_interaction"
        ? {
            select_list: selectList,
            submit_button: acc.submitButton ?? { text: "Submit", key: "submit_select" },
          }
        : {}),
    };

    return {
      msgtype: "template_card",
      template_card: baseCard,
    };
  });
}

const VALID_WECOM_CARD_TYPES = new Set<WeComCardType>([
  "text_notice",
  "button_interaction",
  "vote_interaction",
  "multiple_interaction",
]);

export function validateWeComCard(payload: WeComCardPayload): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || payload.msgtype !== "template_card") {
    issues.push({
      code: "INVALID_MSGTYPE",
      path: "/msgtype",
      message: 'WeCom payload must set `msgtype: "template_card"`.',
      severity: "error",
    });
  }
  const card = payload?.template_card;
  if (!card || !VALID_WECOM_CARD_TYPES.has(card.card_type)) {
    issues.push({
      code: "INVALID_CARD_TYPE",
      path: "/template_card/card_type",
      message:
        "WeCom `card_type` must be text_notice, button_interaction, vote_interaction, or multiple_interaction.",
      severity: "error",
    });
    return { valid: false, channel: "wecom", issues };
  }
  if (!card.main_title?.title) {
    issues.push({
      code: "MISSING_MAIN_TITLE",
      path: "/template_card/main_title/title",
      message: "WeCom `main_title.title` is required.",
      severity: "error",
    });
  }
  if (
    card.horizontal_content_list &&
    card.horizontal_content_list.length > WECOM_MAX_HORIZONTAL_CONTENT
  ) {
    issues.push({
      code: "HORIZONTAL_LIMIT_EXCEEDED",
      path: "/template_card/horizontal_content_list",
      message: `WeCom horizontal_content_list exceeds strict limit (${WECOM_MAX_HORIZONTAL_CONTENT}).`,
      severity: "error",
    });
  }
  if (card.button_list && card.button_list.length > WECOM_MAX_BUTTONS) {
    issues.push({
      code: "BUTTON_LIMIT_EXCEEDED",
      path: "/template_card/button_list",
      message: `WeCom button_list exceeds strict limit (${WECOM_MAX_BUTTONS}).`,
      severity: "error",
    });
  }
  if (card.jump_list) {
    if (card.jump_list.length > WECOM_MAX_JUMP_LINKS) {
      issues.push({
        code: "JUMP_LIMIT_EXCEEDED",
        path: "/template_card/jump_list",
        message: `WeCom jump_list exceeds strict limit (${WECOM_MAX_JUMP_LINKS}).`,
        severity: "error",
      });
    }
    card.jump_list.forEach((j, idx) => {
      if (!isSafeCatalogUrl(j.url)) {
        issues.push({
          code: "UNSAFE_URL",
          path: `/template_card/jump_list/${idx}/url`,
          message: `Unsafe URL blocked in WeCom jump_list: "${j.url}".`,
          severity: "error",
        });
      }
    });
  }
  if (card.select_list) {
    if (card.select_list.length > WECOM_MAX_SELECT_LIST) {
      issues.push({
        code: "SELECT_LIMIT_EXCEEDED",
        path: "/template_card/select_list",
        message: `WeCom select_list exceeds strict limit (${WECOM_MAX_SELECT_LIST}).`,
        severity: "error",
      });
    }
    card.select_list.forEach((sel, idx) => {
      if (sel.option_list.length > WECOM_MAX_SELECT_OPTIONS) {
        issues.push({
          code: "SELECT_OPTION_LIMIT_EXCEEDED",
          path: `/template_card/select_list/${idx}/option_list`,
          message: `WeCom select option_list exceeds strict limit (${WECOM_MAX_SELECT_OPTIONS}).`,
          severity: "error",
        });
      }
    });
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "wecom",
    issues,
  };
}

export function wecomPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "wecom",
      title: "WeCom Template Card",
      nativePrimitives: [
        "text_notice",
        "button_interaction",
        "vote_interaction",
        "multiple_interaction",
        "emphasis_content",
        "quote_area",
        "horizontal_content_list",
      ],
      recommendedComponents: [
        "Card",
        "KpiCard",
        "Alert",
        "Callout",
        "Text",
        "Badge",
        "Button",
        "Select",
        "Checkbox",
        "Switch",
        "ApprovalCard",
        "SourcesBar",
      ],
      constraints: [
        "Strictly keep key-value items (`KpiCard`, table rows, parameters) <= 6 (`horizontal_content_list <= 6`).",
        "Strictly keep interactive buttons <= 6 (`button_list <= 6`) and external links <= 3 (`jump_list <= 3`).",
        "Avoid free-text `Input` fields on WeCom template_card; prefer `Select` (<= 3 dropdowns) or `Button` choices.",
      ],
    },
    options
  );
}

export const wecomChannelCompiler: ToneChannelCompiler<WeComCardPayload, WeComCompileOptions> = {
  id: "wecom",
  name: "WeCom Template Card",
  compile: compileToWeComCard,
  validate: validateWeComCard,
  prompt: wecomPrompt,
};
