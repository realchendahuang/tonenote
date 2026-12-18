/**
 * Discord Components V2 native compiler + streaming rate-limit debouncer
 * (`createDiscordStreamDebouncer`, default 1200ms).
 *
 * Strictly uses Discord Components V2 protocol:
 * - `flags: 32768` (`IS_COMPONENTS_V2 = 1 << 15`)
 * - Native V2 component types:
 *   - `1` (`ACTION_ROW`), `2` (`BUTTON`), `3` (`STRING_SELECT`),
 *   - `9` (`SECTION`), `10` (`TEXT_DISPLAY`), `14` (`SEPARATOR`), `17` (`CONTAINER`)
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
  createChannelStreamDebouncer,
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

// ── Discord Components V2 Protocol Constants ─────────────────────────────────

export const DISCORD_IS_COMPONENTS_V2 = 32768 as const; // 1 << 15
export const DISCORD_DEFAULT_DEBOUNCE_MS = 1200;
export const DISCORD_MAX_TOTAL_COMPONENTS = 40;
export const DISCORD_MAX_SELECT_OPTIONS = 25;
export const DISCORD_MAX_CUSTOM_ID_LEN = 100;

export const DiscordComponentType = {
  ACTION_ROW: 1,
  BUTTON: 2,
  STRING_SELECT: 3,
  SECTION: 9,
  TEXT_DISPLAY: 10,
  SEPARATOR: 14,
  CONTAINER: 17,
} as const;

export const DiscordButtonStyle = {
  PRIMARY: 1,
  SECONDARY: 2,
  SUCCESS: 3,
  DANGER: 4,
  LINK: 5,
} as const;

export interface DiscordTextDisplayComponent {
  readonly type: typeof DiscordComponentType.TEXT_DISPLAY;
  readonly content: string;
}

export interface DiscordSeparatorComponent {
  readonly type: typeof DiscordComponentType.SEPARATOR;
  readonly divider: boolean;
  readonly spacing: 1 | 2;
}

export interface DiscordButtonComponent {
  readonly type: typeof DiscordComponentType.BUTTON;
  readonly style: 1 | 2 | 3 | 4 | 5;
  readonly label: string;
  readonly custom_id?: string;
  readonly url?: string;
  readonly disabled?: boolean;
}

export interface DiscordStringSelectComponent {
  readonly type: typeof DiscordComponentType.STRING_SELECT;
  readonly custom_id: string;
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly options: readonly {
    readonly label: string;
    readonly value: string;
    readonly description?: string;
    readonly default?: boolean;
  }[];
}

export interface DiscordActionRowComponent {
  readonly type: typeof DiscordComponentType.ACTION_ROW;
  readonly components: readonly (DiscordButtonComponent | DiscordStringSelectComponent)[];
}

export interface DiscordSectionComponent {
  readonly type: typeof DiscordComponentType.SECTION;
  readonly components: readonly DiscordTextDisplayComponent[];
  readonly accessory: DiscordButtonComponent;
}

export type DiscordContainerChild =
  | DiscordTextDisplayComponent
  | DiscordSeparatorComponent
  | DiscordActionRowComponent
  | DiscordSectionComponent;

export interface DiscordContainerComponent {
  readonly type: typeof DiscordComponentType.CONTAINER;
  readonly accent_color?: number;
  readonly spoiler?: boolean;
  readonly components: readonly DiscordContainerChild[];
}

export type DiscordTopLevelComponent = DiscordContainerComponent | DiscordContainerChild;

export interface DiscordComponentsV2Payload {
  readonly flags: typeof DISCORD_IS_COMPONENTS_V2;
  readonly components: readonly DiscordTopLevelComponent[];
}

export interface DiscordCompileOptions extends ToneChannelCompileOptions {
  readonly accentColor?: number;
}

// ── Accent Mapping (aligned to Tone Status Palette) ──────────────────────────

function mapToneToDiscordAccent(tone: string | undefined): number {
  switch (tone) {
    case "success":
      return 0x1a7e64;
    case "warning":
    case "medium":
      return 0xb87700;
    case "destructive":
    case "danger":
    case "high":
    case "critical":
      return 0xce2d32;
    case "info":
      return 0x2563a8;
    case "ai":
      return 0x5b5bd6;
    default:
      return 0x1a1a17;
  }
}

function mapButtonStyle(variant: string | undefined): 1 | 2 | 3 | 4 {
  switch (variant) {
    case "primary":
    case "accent":
      return DiscordButtonStyle.PRIMARY;
    case "destructive":
      return DiscordButtonStyle.DANGER;
    default:
      return DiscordButtonStyle.SECONDARY;
  }
}

function buildDiscordButton(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext
): DiscordButtonComponent {
  const p = node.props;
  const label = truncateText(asString(p.label, "Action"), 80);
  const act = ctx.registerAction(node, "press", { label });
  const safeHref = ctx.safeUrl(p.href ?? p.url, node);
  if (!act && safeHref) {
    return {
      type: DiscordComponentType.BUTTON,
      style: DiscordButtonStyle.LINK,
      label,
      url: safeHref,
      ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
    };
  }
  return {
    type: DiscordComponentType.BUTTON,
    style: mapButtonStyle(asOptionalString(p.variant)),
    label,
    custom_id: truncateText(act?.actionId ?? `btn_${node.elementKey}`, DISCORD_MAX_CUSTOM_ID_LEN),
    ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
  };
}

function compileDiscordChildren(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  isRootCard: boolean
): DiscordContainerChild[] {
  if (node.blocked) return [];
  const p = node.props;

  if (node.type === "Card") {
    const out: DiscordContainerChild[] = [];
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title || desc) {
        out.push({
          type: DiscordComponentType.TEXT_DISPLAY,
          content: [title ? `### ${title}` : "", desc ?? ""].filter(Boolean).join("\n"),
        });
      }
    }
    for (const c of node.children) out.push(...compileDiscordChildren(c, ctx, false));
    return out;
  }

  if (node.type === "Stack") {
    // Pair a Text/KpiCard + single Button into a native Discord V2 `section` with accessory!
    if (
      p.direction === "horizontal" &&
      node.children.length === 2 &&
      (node.children[0]!.type === "Text" || node.children[0]!.type === "KpiCard") &&
      node.children[1]!.type === "Button"
    ) {
      const textNode = node.children[0]!;
      const btnNode = node.children[1]!;
      const content =
        textNode.type === "KpiCard"
          ? `**${asOptionalString(textNode.props.label) ?? "KPI"}**\n${asString(textNode.props.prefix)}${asString(textNode.props.value, "—")}${asString(textNode.props.suffix)}${asOptionalString(textNode.props.delta) ? ` (${asOptionalString(textNode.props.delta)})` : ""}`
          : asString(textNode.props.content, "Info");
      return [
        {
          type: DiscordComponentType.SECTION,
          components: [{ type: DiscordComponentType.TEXT_DISPLAY, content }],
          accessory: buildDiscordButton(btnNode, ctx),
        },
      ];
    }

    // Group consecutive Buttons into ActionRows (max 5 per row)
    if (node.children.length > 0 && node.children.every((c) => c.type === "Button")) {
      const rows: DiscordActionRowComponent[] = [];
      for (let i = 0; i < node.children.length; i += 5) {
        const chunk = node.children.slice(i, i + 5).map((b) => buildDiscordButton(b, ctx));
        rows.push({ type: DiscordComponentType.ACTION_ROW, components: chunk });
      }
      return rows;
    }

    return node.children.flatMap((c) => compileDiscordChildren(c, ctx, false));
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    if (!content) return [];
    const formatted =
      p.variant === "heading" || p.as === "h2" || p.as === "h3"
        ? `### ${content}`
        : p.variant === "mono"
          ? `\`${content}\``
          : p.variant === "muted" || p.variant === "caption"
            ? `-# ${content}`
            : content;
    return [{ type: DiscordComponentType.TEXT_DISPLAY, content: formatted }];
  }

  if (node.type === "Label") {
    const text = asOptionalString(p.text);
    return text
      ? [
          {
            type: DiscordComponentType.TEXT_DISPLAY,
            content: `**${text}${p.required ? " *" : ""}**`,
          },
        ]
      : [];
  }

  if (node.type === "Separator") {
    return [{ type: DiscordComponentType.SEPARATOR, divider: true, spacing: 1 }];
  }

  if (
    node.type === "Alert" ||
    node.type === "Callout" ||
    node.type === "Banner" ||
    node.type === "StatusView"
  ) {
    const title = asOptionalString(p.title) ?? asOptionalString(p.status);
    const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
    const lines = [title ? `> **${title}**` : "", msg ? `> ${msg}` : ""].filter(Boolean);
    const out: DiscordContainerChild[] =
      lines.length > 0
        ? [{ type: DiscordComponentType.TEXT_DISPLAY, content: lines.join("\n") }]
        : [];
    for (const c of node.children) out.push(...compileDiscordChildren(c, ctx, false));
    return out;
  }

  if (node.type === "Badge") {
    const label = asOptionalString(p.label);
    return label ? [{ type: DiscordComponentType.TEXT_DISPLAY, content: `\`${label}\`` }] : [];
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const pct =
      max > min ? Math.round(Math.max(0, Math.min(1, (val - min) / (max - min))) * 100) : 0;
    const filled = Math.round((pct / 100) * 12);
    const label = asOptionalString(p.label) ?? node.type;
    return [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: `**${label}**: \`${"█".repeat(filled)}${"░".repeat(12 - filled)} ${pct}%\``,
      },
    ];
  }

  if (node.type === "Kbd") {
    return [{ type: DiscordComponentType.TEXT_DISPLAY, content: `\`${asString(p.keys)}\`` }];
  }

  if (node.type === "Avatar") {
    ctx.safeUrl(p.src, node);
    return [
      { type: DiscordComponentType.TEXT_DISPLAY, content: `**${asString(p.name, "User")}**` },
    ];
  }

  if (node.type === "Skeleton") {
    return [{ type: DiscordComponentType.TEXT_DISPLAY, content: "-# Loading…" }];
  }

  if (node.type === "Button") {
    return [
      {
        type: DiscordComponentType.ACTION_ROW,
        components: [buildDiscordButton(node, ctx)],
      },
    ];
  }

  if (node.type === "Select" || node.type === "SegmentedControl" || node.type === "Tabs") {
    const label = asOptionalString(p.label);
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    const options = extractOptions(p);
    if (options.length > DISCORD_MAX_SELECT_OPTIONS) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `Discord string_select options truncated from ${options.length} to ${DISCORD_MAX_SELECT_OPTIONS}.`,
        elementKey: node.elementKey,
        componentType: node.type,
      });
    }
    const selected = asOptionalString(p.value ?? p.defaultValue);
    const out: DiscordContainerChild[] = [];
    if (label) {
      out.push({ type: DiscordComponentType.TEXT_DISPLAY, content: `**${label}**` });
    }
    if (options.length > 0) {
      out.push({
        type: DiscordComponentType.ACTION_ROW,
        components: [
          {
            type: DiscordComponentType.STRING_SELECT,
            custom_id: truncateText(
              act?.actionId ?? binding?.bindingId ?? node.elementKey,
              DISCORD_MAX_CUSTOM_ID_LEN
            ),
            ...(asOptionalString(p.placeholder)
              ? { placeholder: truncateText(asOptionalString(p.placeholder)!, 100) }
              : {}),
            ...(asBoolean(p.disabled, false) ? { disabled: true } : {}),
            options: options.slice(0, DISCORD_MAX_SELECT_OPTIONS).map((o) => ({
              label: truncateText(o.label, 100),
              value: truncateText(o.value, 100),
              ...(o.description ? { description: truncateText(o.description, 100) } : {}),
              ...(selected && o.value === selected ? { default: true } : {}),
            })),
          },
        ],
      });
    }
    if (node.type === "Tabs") {
      for (const c of node.children.filter((ch) => !ch.slot || !selected || ch.slot === selected)) {
        out.push(...compileDiscordChildren(c, ctx, false));
      }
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
    return [
      {
        type: DiscordComponentType.SECTION,
        components: [
          {
            type: DiscordComponentType.TEXT_DISPLAY,
            content: `${checked ? "☑️" : "⬜"} **${label}**`,
          },
        ],
        accessory: {
          type: DiscordComponentType.BUTTON,
          style: checked ? DiscordButtonStyle.SUCCESS : DiscordButtonStyle.SECONDARY,
          label: checked ? "On" : "Off",
          custom_id: truncateText(
            act?.actionId ?? binding?.bindingId ?? node.elementKey,
            DISCORD_MAX_CUSTOM_ID_LEN
          ),
        },
      },
    ];
  }

  if (
    node.type === "Input" ||
    node.type === "Textarea" ||
    node.type === "Slider" ||
    node.type === "ColorPicker"
  ) {
    const label = asOptionalString(p.label) ?? node.elementKey;
    ctx.registerControlBinding(node, "value", label);
    const val = asOptionalString(p.value) ?? asOptionalString(p.placeholder) ?? "—";
    const err = ctx.getFieldError(node);
    ctx.warn({
      code: "DEGRADED_COMPONENT",
      message: `Discord message components require Modal for free text; rendered ${node.type} "${node.elementKey}" as text_display readout.`,
      elementKey: node.elementKey,
      componentType: node.type,
      degradedTo: "text_display",
    });
    return [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: `**${label}**: ${val}${err ? `\n-# ⚠ ${err}` : ""}`,
      },
    ];
  }

  if (node.type === "Form") {
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    const children = node.children.flatMap((c) => compileDiscordChildren(c, ctx, false));
    if (submitAct) {
      children.push({
        type: DiscordComponentType.ACTION_ROW,
        components: [
          {
            type: DiscordComponentType.BUTTON,
            style: DiscordButtonStyle.PRIMARY,
            label: truncateText(asOptionalString(p.submitLabel) ?? "Submit", 80),
            custom_id: truncateText(submitAct.actionId, DISCORD_MAX_CUSTOM_ID_LEN),
          },
        ],
      });
    }
    return children;
  }

  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
    const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    return [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: `-# ${label}\n**${val}**${delta ? ` \`${delta}\`` : ""}`,
      },
    ];
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) return [];
    const headerLine = extracted.columns.map((c) => c.label).join(" | ");
    const sepLine = extracted.columns.map(() => "---").join(" | ");
    const rowLines = extracted.rows.slice(0, 15).map((r) => r.join(" | "));
    return [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: `\`\`\`\n${[headerLine, sepLine, ...rowLines].join("\n")}\n\`\`\``,
      },
    ];
  }

  if (node.type === "CodeBlock" || node.type === "DiffViewer") {
    const lang = node.type === "DiffViewer" ? "diff" : (asOptionalString(p.language) ?? "");
    const title = asOptionalString(p.title) ?? asOptionalString(p.filename);
    const code =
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
    return [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: `${title ? `**${title}**\n` : ""}\`\`\`${lang}\n${code}\n\`\`\``,
      },
    ];
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const lines = items.map(
      (i) =>
        `• **${asString(i.title)}**${asOptionalString(i.time) ? ` *(${asOptionalString(i.time)})*` : ""}${asOptionalString(i.detail) ? ` — ${asOptionalString(i.detail)}` : ""}`
    );
    return lines.length > 0
      ? [{ type: DiscordComponentType.TEXT_DISPLAY, content: lines.join("\n") }]
      : [];
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      const out: DiscordContainerChild[] = [];
      if (asOptionalString(p.title)) {
        out.push({
          type: DiscordComponentType.TEXT_DISPLAY,
          content: `**${asOptionalString(p.title)}**`,
        });
      }
      for (const c of node.children) out.push(...compileDiscordChildren(c, ctx, false));
      return out;
    }
    const summary = ctx.registerChart(node);
    const content = summary.asciiBars
      ? `**${summary.title ?? node.type}**\n\`\`\`\n${summary.asciiBars}\n\`\`\``
      : `**${summary.summaryText}**`;
    return [{ type: DiscordComponentType.TEXT_DISPLAY, content }];
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    const lines = [
      `### 🛡️ ${title}`,
      `-# Risk: \`${risk}\``,
      ...params.map((param) => `**${asString(param.key)}**: ${asString(param.value)}`),
    ];
    const out: DiscordContainerChild[] = [
      { type: DiscordComponentType.TEXT_DISPLAY, content: lines.join("\n") },
    ];
    const buttons: DiscordButtonComponent[] = [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    if (approveAct) {
      buttons.push({
        type: DiscordComponentType.BUTTON,
        style:
          risk === "critical" || risk === "high"
            ? DiscordButtonStyle.DANGER
            : DiscordButtonStyle.SUCCESS,
        label: truncateText(asOptionalString(p.approveLabel) ?? "Approve", 80),
        custom_id: truncateText(approveAct.actionId, DISCORD_MAX_CUSTOM_ID_LEN),
      });
    }
    if (rejectAct) {
      buttons.push({
        type: DiscordComponentType.BUTTON,
        style: DiscordButtonStyle.SECONDARY,
        label: truncateText(asOptionalString(p.rejectLabel) ?? "Reject", 80),
        custom_id: truncateText(rejectAct.actionId, DISCORD_MAX_CUSTOM_ID_LEN),
      });
    }
    if (buttons.length > 0) {
      out.push({ type: DiscordComponentType.ACTION_ROW, components: buttons });
    }
    return out;
  }

  if (node.type === "Breadcrumb" || node.type === "SourcesBar") {
    const items = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
    const links = items.filter(isPlainObject).map((item, idx) => {
      const lbl =
        asOptionalString(item.label) ?? asOptionalString(item.title) ?? `Source ${idx + 1}`;
      const href = ctx.safeUrl(item.href ?? item.url, node);
      return href ? `[${lbl}](${href})` : lbl;
    });
    return links.length > 0
      ? [{ type: DiscordComponentType.TEXT_DISPLAY, content: `-# ${links.join(" · ")}` }]
      : [];
  }

  const title =
    asOptionalString(p.title) ??
    asOptionalString(p.trigger) ??
    asOptionalString(p.toolName) ??
    node.type;
  const detail =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  const out: DiscordContainerChild[] = [
    {
      type: DiscordComponentType.TEXT_DISPLAY,
      content: [title ? `**${title}**` : "", detail ?? ""].filter(Boolean).join("\n"),
    },
  ];
  for (const c of node.children) out.push(...compileDiscordChildren(c, ctx, false));
  return out;
}

// ── Public Compiler, Debouncer, Validator & Prompt ───────────────────────────

export function compileToDiscordV2(
  spec: ToneSpec,
  options?: DiscordCompileOptions
): ToneChannelCompileResult<DiscordComponentsV2Payload> {
  return walkToneSpecForChannel("discord", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const children: DiscordContainerChild[] = [
      {
        type: DiscordComponentType.TEXT_DISPLAY,
        content: header.subtitle
          ? `## ${header.title}\n-# ${header.subtitle}`
          : `## ${header.title}`,
      },
      { type: DiscordComponentType.SEPARATOR, divider: true, spacing: 1 },
    ];

    if (root) {
      children.push(...compileDiscordChildren(root, ctx, root.type === "Card"));
    }

    // Enforce Discord Components V2 recursive total component budget (<= 40 including container)
    const budgetedChildren: DiscordContainerChild[] = [];
    let usedBudget = 1; // 1 for outer CONTAINER
    let truncated = false;
    for (const child of children) {
      const cost = countDiscordComponents([child]);
      if (usedBudget + cost > DISCORD_MAX_TOTAL_COMPONENTS) {
        truncated = true;
        break;
      }
      budgetedChildren.push(child);
      usedBudget += cost;
    }
    if (truncated) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `Discord Components V2 container truncated to stay within ${DISCORD_MAX_TOTAL_COMPONENTS} total nested components.`,
      });
    }

    const container: DiscordContainerComponent = {
      type: DiscordComponentType.CONTAINER,
      accent_color: options?.accentColor ?? mapToneToDiscordAccent(header.tone),
      components: budgetedChildren,
    };

    return {
      flags: DISCORD_IS_COMPONENTS_V2,
      components: [container],
    };
  });
}

/**
 * Rate-limit protective streaming debouncer for Discord message edits.
 * Defaults to 1200ms trailing debounce with 3600ms maxWait.
 */
export function createDiscordStreamDebouncer<TInput = DiscordComponentsV2Payload>(
  options: Omit<ToneChannelDebouncerOptions<TInput>, "intervalMs"> & {
    readonly intervalMs?: number;
  }
): ToneChannelStreamDebouncer<TInput> {
  return createChannelStreamDebouncer<TInput>({
    ...options,
    intervalMs: options.intervalMs ?? DISCORD_DEFAULT_DEBOUNCE_MS,
    maxWaitMs: options.maxWaitMs ?? (options.intervalMs ?? DISCORD_DEFAULT_DEBOUNCE_MS) * 3,
  });
}

function countDiscordComponents(components: readonly unknown[]): number {
  let count = 0;
  for (const item of components) {
    if (!isPlainObject(item)) continue;
    count += 1;
    if (Array.isArray(item.components)) {
      count += countDiscordComponents(item.components);
    }
    if (isPlainObject(item.accessory)) {
      count += 1;
    }
  }
  return count;
}

export function validateDiscordV2Payload(
  payload: DiscordComponentsV2Payload
): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || payload.flags !== DISCORD_IS_COMPONENTS_V2) {
    issues.push({
      code: "MISSING_V2_FLAG",
      path: "/flags",
      message: `Discord Components V2 requires \`flags: ${DISCORD_IS_COMPONENTS_V2}\` (IS_COMPONENTS_V2).`,
      severity: "error",
    });
  }
  if (!Array.isArray(payload?.components) || payload.components.length === 0) {
    issues.push({
      code: "EMPTY_COMPONENTS",
      path: "/components",
      message: "Discord Components V2 payload requires a non-empty `components` array.",
      severity: "error",
    });
    return { valid: false, channel: "discord", issues };
  }
  const total = countDiscordComponents(payload.components);
  if (total > DISCORD_MAX_TOTAL_COMPONENTS) {
    issues.push({
      code: "COMPONENT_LIMIT_EXCEEDED",
      path: "/components",
      message: `Discord Components V2 total component count (${total}) exceeds limit (${DISCORD_MAX_TOTAL_COMPONENTS}).`,
      severity: "error",
    });
  }

  const checkComponent = (comp: unknown, path: string): void => {
    if (!isPlainObject(comp)) return;
    if (comp.type === DiscordComponentType.BUTTON) {
      if (comp.style === DiscordButtonStyle.LINK) {
        if (typeof comp.url !== "string" || !isSafeCatalogUrl(comp.url)) {
          issues.push({
            code: "UNSAFE_URL",
            path,
            message: `Unsafe or missing URL in Discord link button.`,
            severity: "error",
          });
        }
      } else if (
        typeof comp.custom_id !== "string" ||
        comp.custom_id.length > DISCORD_MAX_CUSTOM_ID_LEN
      ) {
        issues.push({
          code: "INVALID_CUSTOM_ID",
          path,
          message: `Discord button custom_id must be 1..${DISCORD_MAX_CUSTOM_ID_LEN} characters.`,
          severity: "error",
        });
      }
    }
    if (comp.type === DiscordComponentType.STRING_SELECT) {
      if (
        !Array.isArray(comp.options) ||
        comp.options.length === 0 ||
        comp.options.length > DISCORD_MAX_SELECT_OPTIONS
      ) {
        issues.push({
          code: "INVALID_SELECT_OPTIONS",
          path,
          message: `Discord string_select must have 1..${DISCORD_MAX_SELECT_OPTIONS} options.`,
          severity: "error",
        });
      }
    }
    if (Array.isArray(comp.components)) {
      comp.components.forEach((child, idx) => checkComponent(child, `${path}/components/${idx}`));
    }
    if (isPlainObject(comp.accessory)) {
      checkComponent(comp.accessory, `${path}/accessory`);
    }
  };
  payload.components.forEach((c, idx) => checkComponent(c, `/components/${idx}`));

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "discord",
    issues,
  };
}

export function discordPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "discord",
      title: "Discord Components V2",
      nativePrimitives: [
        "container (17)",
        "section (9)",
        "text_display (10)",
        "separator (14)",
        "action_row (1)",
        "button (2)",
        "string_select (3)",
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
        "Button",
        "Select",
        "SegmentedControl",
        "Switch",
        "Tabs",
        "KpiCard",
        "DataTable",
        "BarChart",
        "ApprovalCard",
        "SourcesBar",
      ],
      constraints: [
        "Keep total nested V2 components <= 40 and `Select` options <= 25.",
        "Pair a `Text` or `KpiCard` + single `Button` inside horizontal `Stack` to emit a native Discord V2 `section` with accessory.",
        "Debounce streaming edits at >= 1200ms via `createDiscordStreamDebouncer` to respect Discord message edit rate limits.",
      ],
    },
    options
  );
}

export const discordChannelCompiler: ToneChannelCompiler<
  DiscordComponentsV2Payload,
  DiscordCompileOptions
> = {
  id: "discord",
  name: "Discord Components V2",
  compile: compileToDiscordV2,
  validate: validateDiscordV2Payload,
  prompt: discordPrompt,
};
