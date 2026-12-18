/**
 * Microsoft Teams Adaptive Cards 1.5 native compiler.
 *
 * Anti-LCD native mappings:
 * - `type: "AdaptiveCard"`, `version: "1.5"`, `$schema`
 * - `TextBlock`, `Container`, `ColumnSet`, `FactSet`, native 1.5 `Table`
 * - Native inline inputs: `Input.Text`, `Input.ChoiceSet`, `Input.Toggle` (with `isRequired` + `errorMessage`)
 * - `ActionSet` + `Action.Submit` (batch-submitting all card inputs) + `Action.OpenUrl` + `Action.ShowCard`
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
  extractCardHeader,
  extractOptions,
  extractTableData,
  TONE_CHART_COMPONENT_TYPES,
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

// ── Microsoft Teams Adaptive Cards 1.5 Types ─────────────────────────────────

export const TEAMS_ADAPTIVE_CARD_SCHEMA =
  "http://adaptivecards.io/schemas/adaptive-card.json" as const;

export interface TeamsTextBlock {
  readonly type: "TextBlock";
  readonly text: string;
  readonly wrap: true;
  readonly size?: "small" | "default" | "medium" | "large" | "extraLarge";
  readonly weight?: "lighter" | "default" | "bolder";
  readonly color?: "default" | "dark" | "light" | "accent" | "good" | "warning" | "attention";
  readonly isSubtle?: boolean;
  readonly fontType?: "default" | "monospace";
  readonly separator?: boolean;
}

export interface TeamsFactSet {
  readonly type: "FactSet";
  readonly facts: readonly { readonly title: string; readonly value: string }[];
}

export interface TeamsTableCell {
  readonly type: "TableCell";
  readonly items: readonly TeamsTextBlock[];
}

export interface TeamsTableRow {
  readonly type: "TableRow";
  readonly cells: readonly TeamsTableCell[];
}

export interface TeamsTable {
  readonly type: "Table";
  readonly firstRowAsHeader: boolean;
  readonly showGridLines: boolean;
  readonly columns: readonly { readonly width: number }[];
  readonly rows: readonly TeamsTableRow[];
}

export interface TeamsInputText {
  readonly type: "Input.Text";
  readonly id: string;
  readonly label?: string;
  readonly placeholder?: string;
  readonly value?: string;
  readonly isMultiline?: boolean;
  readonly isRequired?: boolean;
  readonly errorMessage?: string;
  readonly style?: "text" | "email" | "url" | "password";
}

export interface TeamsInputChoiceSet {
  readonly type: "Input.ChoiceSet";
  readonly id: string;
  readonly label?: string;
  readonly value?: string;
  readonly style?: "compact" | "expanded";
  readonly isRequired?: boolean;
  readonly errorMessage?: string;
  readonly choices: readonly { readonly title: string; readonly value: string }[];
}

export interface TeamsInputToggle {
  readonly type: "Input.Toggle";
  readonly id: string;
  readonly title: string;
  readonly value: "true" | "false";
  readonly valueOn: "true";
  readonly valueOff: "false";
}

export interface TeamsActionSubmit {
  readonly type: "Action.Submit";
  readonly title: string;
  readonly style?: "default" | "positive" | "destructive";
  readonly data: Readonly<Record<string, unknown>>;
}

export interface TeamsActionOpenUrl {
  readonly type: "Action.OpenUrl";
  readonly title: string;
  readonly url: string;
}

export interface TeamsActionShowCard {
  readonly type: "Action.ShowCard";
  readonly title: string;
  readonly card: TeamsAdaptiveCardPayload;
}

export type TeamsAction = TeamsActionSubmit | TeamsActionOpenUrl | TeamsActionShowCard;

export interface TeamsActionSet {
  readonly type: "ActionSet";
  readonly actions: readonly TeamsAction[];
}

export interface TeamsColumn {
  readonly type: "Column";
  readonly width: "stretch" | "auto";
  readonly items: readonly TeamsCardElement[];
}

export interface TeamsColumnSet {
  readonly type: "ColumnSet";
  readonly columns: readonly TeamsColumn[];
}

export interface TeamsContainer {
  readonly type: "Container";
  readonly style?: "default" | "emphasis" | "good" | "attention" | "warning" | "accent";
  readonly bleed?: boolean;
  readonly separator?: boolean;
  readonly items: readonly TeamsCardElement[];
}

export type TeamsCardElement =
  | TeamsTextBlock
  | TeamsFactSet
  | TeamsTable
  | TeamsInputText
  | TeamsInputChoiceSet
  | TeamsInputToggle
  | TeamsActionSet
  | TeamsColumnSet
  | TeamsContainer;

export interface TeamsAdaptiveCardPayload {
  readonly $schema: typeof TEAMS_ADAPTIVE_CARD_SCHEMA;
  readonly type: "AdaptiveCard";
  readonly version: "1.5";
  readonly msteams?: {
    readonly width?: "Full";
  };
  readonly body: readonly TeamsCardElement[];
  readonly actions?: readonly TeamsAction[];
}

export interface TeamsCompileOptions extends ToneChannelCompileOptions {
  readonly fullWidth?: boolean;
}

// ── Helpers ──────────────────────────────────────────────────────────────────

function mapToneToContainerStyle(tone: string | undefined): TeamsContainer["style"] {
  switch (tone) {
    case "success":
      return "good";
    case "warning":
    case "medium":
      return "warning";
    case "destructive":
    case "danger":
    case "high":
    case "critical":
      return "attention";
    case "info":
    case "ai":
      return "accent";
    default:
      return "emphasis";
  }
}

function mapActionStyle(variant: string | undefined): TeamsActionSubmit["style"] {
  if (variant === "destructive") return "destructive";
  if (variant === "primary" || variant === "accent") return "positive";
  return "default";
}

function makeText(
  text: string,
  extra?: Partial<Omit<TeamsTextBlock, "type" | "text" | "wrap">>
): TeamsTextBlock {
  return {
    type: "TextBlock",
    text,
    wrap: true,
    ...extra,
  };
}

function buildTeamsAction(node: ToneResolvedNode, ctx: ToneChannelWalkContext): TeamsAction {
  const p = node.props;
  const label = asString(p.label, "Action");
  const act = ctx.registerAction(node, "press", { label });
  const safeHref = ctx.safeUrl(p.href ?? p.url, node);
  if (!act && safeHref) {
    return { type: "Action.OpenUrl", title: label, url: safeHref };
  }
  return {
    type: "Action.Submit",
    title: label,
    style: mapActionStyle(asOptionalString(p.variant)),
    data: {
      actionId: act?.actionId ?? `act_${node.elementKey}`,
      elementKey: node.elementKey,
      ...(act ? { risk: act.risk } : {}),
      ...(node.formScopeKey ? { formId: node.formScopeKey } : {}),
    },
  };
}

function compileTeamsNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  isRootCard: boolean
): TeamsCardElement[] {
  if (node.blocked) return [];
  const p = node.props;

  if (node.type === "Card") {
    const items: TeamsCardElement[] = [];
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title) items.push(makeText(title, { size: "medium", weight: "bolder" }));
      if (desc) items.push(makeText(desc, { isSubtle: true, size: "small" }));
    }
    for (const c of node.children) items.push(...compileTeamsNode(c, ctx, false));
    if (isRootCard) return items;
    return [
      {
        type: "Container",
        style: p.variant === "subtle" ? "emphasis" : "default",
        items: items.length > 0 ? items : [makeText("Card")],
      },
    ];
  }

  if (node.type === "Stack") {
    if (p.direction === "horizontal" && node.children.length > 1) {
      if (node.children.every((c) => c.type === "Button")) {
        return [
          {
            type: "ActionSet",
            actions: node.children.map((btn) => buildTeamsAction(btn, ctx)),
          },
        ];
      }
      const columns: TeamsColumn[] = [];
      for (const c of node.children) {
        const compiled = compileTeamsNode(c, ctx, false);
        if (compiled.length > 0) {
          columns.push({ type: "Column", width: "stretch", items: compiled });
        }
      }
      return columns.length > 0 ? [{ type: "ColumnSet", columns }] : [];
    }
    return node.children.flatMap((c) => compileTeamsNode(c, ctx, false));
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    if (!content) return [];
    const variant = asOptionalString(p.variant);
    return [
      makeText(content, {
        ...(variant === "heading" || p.as === "h2" || p.as === "h3"
          ? { size: "medium", weight: "bolder" }
          : {}),
        ...(variant === "muted" || variant === "caption" ? { isSubtle: true, size: "small" } : {}),
        ...(variant === "mono" ? { fontType: "monospace" } : {}),
      }),
    ];
  }

  if (node.type === "Label") {
    const text = asOptionalString(p.text);
    return text
      ? [makeText(`${text}${p.required ? " *" : ""}`, { weight: "bolder", size: "small" })]
      : [];
  }

  if (node.type === "Separator") {
    const label = asOptionalString(p.label);
    return [makeText(label ?? " ", { separator: true, isSubtle: true, size: "small" })];
  }

  if (node.type === "Collapsible") {
    const trigger = asOptionalString(p.trigger) ?? "Show details";
    const childItems = node.children.flatMap((c) => compileTeamsNode(c, ctx, false));
    return [
      {
        type: "ActionSet",
        actions: [
          {
            type: "Action.ShowCard",
            title: trigger,
            card: {
              $schema: TEAMS_ADAPTIVE_CARD_SCHEMA,
              type: "AdaptiveCard",
              version: "1.5",
              body:
                childItems.length > 0 ? childItems : [makeText("No details", { isSubtle: true })],
            },
          },
        ],
      },
    ];
  }

  if (
    node.type === "Alert" ||
    node.type === "Callout" ||
    node.type === "Banner" ||
    node.type === "StatusView"
  ) {
    const title = asOptionalString(p.title) ?? asOptionalString(p.status);
    const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
    const items: TeamsCardElement[] = [];
    if (title) items.push(makeText(title, { weight: "bolder" }));
    if (msg) items.push(makeText(msg));
    for (const c of node.children) items.push(...compileTeamsNode(c, ctx, false));
    return [
      {
        type: "Container",
        style: mapToneToContainerStyle(asOptionalString(p.tone)),
        bleed: true,
        items: items.length > 0 ? items : [makeText("Notice")],
      },
    ];
  }

  if (node.type === "Badge") {
    const label = asOptionalString(p.label);
    return label
      ? [makeText(`[${label}]`, { weight: "bolder", size: "small", color: "accent" })]
      : [];
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const pct =
      max > min ? Math.round(Math.max(0, Math.min(1, (val - min) / (max - min))) * 100) : 0;
    return [
      {
        type: "FactSet",
        facts: [
          { title: asOptionalString(p.label) ?? node.type, value: `${pct}% (${val}/${max})` },
        ],
      },
    ];
  }

  if (node.type === "Kbd") {
    return [makeText(asString(p.keys), { fontType: "monospace", size: "small" })];
  }

  if (node.type === "Avatar") {
    ctx.safeUrl(p.src, node);
    return [makeText(asString(p.name, "User"), { weight: "bolder" })];
  }

  if (node.type === "Skeleton") {
    return [makeText("Loading…", { isSubtle: true })];
  }

  if (node.type === "Form") {
    const formId = asOptionalString(p.id) ?? asOptionalString(p.formId) ?? node.elementKey;
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    const items = node.children.flatMap((c) => compileTeamsNode(c, ctx, false));
    const hasSubmitAction = items.some(
      (el) => el.type === "ActionSet" && el.actions.some((a) => a.type === "Action.Submit")
    );
    if (!hasSubmitAction && submitAct) {
      items.push({
        type: "ActionSet",
        actions: [
          {
            type: "Action.Submit",
            title: asOptionalString(p.submitLabel) ?? "Submit",
            style: "positive",
            data: { actionId: submitAct.actionId, formId },
          },
        ],
      });
    }
    return items;
  }

  if (node.type === "Button") {
    return [{ type: "ActionSet", actions: [buildTeamsAction(node, ctx)] }];
  }

  if (
    node.type === "Input" ||
    node.type === "Textarea" ||
    node.type === "Slider" ||
    node.type === "ColorPicker"
  ) {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    ctx.registerAction(node, "change", { label, bindStatePath: binding?.statePath });
    const err = ctx.getFieldError(node) ?? (typeof p.error === "string" ? p.error : undefined);
    const inputStyle: TeamsInputText["style"] =
      p.type === "email"
        ? "email"
        : p.type === "url"
          ? "url"
          : p.type === "password"
            ? "password"
            : "text";
    return [
      {
        type: "Input.Text",
        id: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
        label,
        ...(asOptionalString(p.placeholder)
          ? { placeholder: asOptionalString(p.placeholder) }
          : {}),
        ...(asOptionalString(p.value) !== undefined ? { value: asOptionalString(p.value) } : {}),
        ...(node.type === "Textarea" ? { isMultiline: true } : {}),
        ...(node.validateRule?.required ? { isRequired: true } : {}),
        ...(err ? { errorMessage: err } : {}),
        style: inputStyle,
      },
    ];
  }

  if (node.type === "Select" || node.type === "SegmentedControl") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "value", label);
    ctx.registerAction(node, "change", { label, bindStatePath: binding?.statePath });
    const err = ctx.getFieldError(node);
    const choices = extractOptions(p).map((o) => ({ title: o.label, value: o.value }));
    return [
      {
        type: "Input.ChoiceSet",
        id: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
        label,
        ...(asOptionalString(p.value ?? p.defaultValue)
          ? { value: asOptionalString(p.value ?? p.defaultValue) }
          : {}),
        style: node.type === "SegmentedControl" ? "expanded" : "compact",
        ...(node.validateRule?.required ? { isRequired: true } : {}),
        ...(err ? { errorMessage: err } : {}),
        choices,
      },
    ];
  }

  if (node.type === "Switch" || node.type === "Checkbox") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const binding = ctx.registerControlBinding(node, "checked", label);
    ctx.registerAction(node, "change", { label, bindStatePath: binding?.statePath });
    return [
      {
        type: "Input.Toggle",
        id: binding?.bindingId ?? asOptionalString(p.name) ?? node.elementKey,
        title: label,
        value: p.checked === true ? "true" : "false",
        valueOn: "true",
        valueOff: "false",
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
    const out: TeamsCardElement[] = [];
    if (items.length > 0) {
      out.push({
        type: "ActionSet",
        actions: items.map((item, idx) => {
          const val = asOptionalString(item.value) ?? `tab_${idx}`;
          const lbl = asOptionalString(item.label) ?? `Tab ${idx + 1}`;
          return {
            type: "Action.Submit",
            title: lbl,
            style: val === activeVal ? "positive" : "default",
            data: {
              ...(act ? { actionId: act.actionId } : {}),
              ...(binding ? { bindingId: binding.bindingId, statePath: binding.statePath } : {}),
              value: val,
            },
          };
        }),
      });
    }
    const activeItem = items.find((i) => asOptionalString(i.value) === activeVal) ?? items[0];
    if (activeItem && asOptionalString(activeItem.content)) {
      out.push(makeText(asOptionalString(activeItem.content)!));
    }
    for (const c of node.children.filter((ch) => !ch.slot || !activeVal || ch.slot === activeVal)) {
      out.push(...compileTeamsNode(c, ctx, false));
    }
    return out;
  }

  if (node.type === "Accordion") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    return [
      {
        type: "ActionSet",
        actions: items.map((item, idx) => ({
          type: "Action.ShowCard",
          title: asOptionalString(item.title) ?? `Section ${idx + 1}`,
          card: {
            $schema: TEAMS_ADAPTIVE_CARD_SCHEMA,
            type: "AdaptiveCard",
            version: "1.5",
            body: [makeText(asString(item.content))],
          },
        })),
      },
    ];
  }

  if (node.type === "Breadcrumb" || node.type === "SourcesBar") {
    const items = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
    const links = items.filter(isPlainObject).map((item, idx) => {
      const lbl = asOptionalString(item.label) ?? asOptionalString(item.title) ?? `Link ${idx + 1}`;
      const href = ctx.safeUrl(item.href ?? item.url, node);
      return href ? `[${lbl}](${href})` : lbl;
    });
    return links.length > 0 ? [makeText(links.join(" · "), { size: "small", isSubtle: true })] : [];
  }

  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
    const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    return [
      {
        type: "Container",
        style: "emphasis",
        items: [
          makeText(label, { size: "small", isSubtle: true }),
          makeText(val, { size: "large", weight: "bolder" }),
          ...(delta
            ? [
                makeText(delta, {
                  size: "small",
                  color:
                    p.deltaTone === "success"
                      ? "good"
                      : p.deltaTone === "danger"
                        ? "attention"
                        : "default",
                }),
              ]
            : []),
        ],
      },
    ];
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) return [];
    const cols = extracted.columns.slice(0, 8);
    const headerRow: TeamsTableRow = {
      type: "TableRow",
      cells: cols.map((col) => ({
        type: "TableCell",
        items: [makeText(col.label, { weight: "bolder", size: "small" })],
      })),
    };
    const dataRows: TeamsTableRow[] = extracted.rows.slice(0, 30).map((row) => ({
      type: "TableRow",
      cells: cols.map((_, ci) => ({
        type: "TableCell",
        items: [makeText(row[ci] ?? "—", { size: "small" })],
      })),
    }));
    return [
      {
        type: "Table",
        firstRowAsHeader: true,
        showGridLines: true,
        columns: cols.map(() => ({ width: 1 })),
        rows: [headerRow, ...dataRows],
      },
    ];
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
    return [
      {
        type: "Container",
        style: "emphasis",
        items: [
          ...(title ? [makeText(title, { weight: "bolder", size: "small" })] : []),
          makeText(body, { fontType: "monospace", size: "small" }),
        ],
      },
    ];
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    return items.length > 0
      ? [
          {
            type: "FactSet",
            facts: items.map((i) => ({
              title: asOptionalString(i.time) ?? asString(i.title),
              value: [asString(i.title), asOptionalString(i.detail)].filter(Boolean).join(" — "),
            })),
          },
        ]
      : [];
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      const out: TeamsCardElement[] = [];
      if (asOptionalString(p.title))
        out.push(makeText(asOptionalString(p.title)!, { weight: "bolder" }));
      for (const c of node.children) out.push(...compileTeamsNode(c, ctx, false));
      return out;
    }
    const summary = ctx.registerChart(node);
    const facts = (summary.series[0]?.points ?? []).slice(0, 10).map((pt) => ({
      title: pt.label,
      value: `${pt.value}${summary.unit ? ` ${summary.unit}` : ""}`,
    }));
    return [
      {
        type: "Container",
        style: "emphasis",
        items: [
          makeText(summary.title ?? node.type, { weight: "bolder" }),
          ...(facts.length > 0
            ? [{ type: "FactSet" as const, facts }]
            : [makeText(summary.summaryText)]),
        ],
      },
    ];
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    const actions: TeamsAction[] = [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    if (approveAct) {
      actions.push({
        type: "Action.Submit",
        title: asOptionalString(p.approveLabel) ?? "Approve",
        style: risk === "critical" || risk === "high" ? "destructive" : "positive",
        data: { actionId: approveAct.actionId, decision: "approve" },
      });
    }
    if (rejectAct) {
      actions.push({
        type: "Action.Submit",
        title: asOptionalString(p.rejectLabel) ?? "Reject",
        style: "default",
        data: { actionId: rejectAct.actionId, decision: "reject" },
      });
    }
    return [
      {
        type: "Container",
        style: risk === "critical" || risk === "high" ? "attention" : "warning",
        bleed: true,
        items: [
          makeText(`${title} (Risk: ${risk})`, { weight: "bolder" }),
          ...(params.length > 0
            ? [
                {
                  type: "FactSet" as const,
                  facts: params.map((param) => ({
                    title: asString(param.key),
                    value: asString(param.value),
                  })),
                },
              ]
            : []),
          ...(actions.length > 0 ? [{ type: "ActionSet" as const, actions }] : []),
        ],
      },
    ];
  }

  const title = asOptionalString(p.title) ?? asOptionalString(p.toolName) ?? node.type;
  const detail =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  const out: TeamsCardElement[] = [makeText([title, detail].filter(Boolean).join(" — "))];
  for (const c of node.children) out.push(...compileTeamsNode(c, ctx, false));
  return out;
}

// ── Public Compiler, Validator & Prompt ──────────────────────────────────────

export function compileToTeamsAdaptiveCard(
  spec: ToneSpec,
  options?: TeamsCompileOptions
): ToneChannelCompileResult<TeamsAdaptiveCardPayload> {
  return walkToneSpecForChannel("teams", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const body: TeamsCardElement[] = [
      makeText(header.title, { size: "large", weight: "bolder" }),
      ...(header.subtitle ? [makeText(header.subtitle, { isSubtle: true, size: "small" })] : []),
    ];

    if (root) {
      body.push(...compileTeamsNode(root, ctx, root.type === "Card"));
    }

    return {
      $schema: TEAMS_ADAPTIVE_CARD_SCHEMA,
      type: "AdaptiveCard",
      version: "1.5",
      ...(options?.fullWidth !== false ? { msteams: { width: "Full" } } : {}),
      body,
    };
  });
}

export function validateTeamsAdaptiveCard(
  payload: TeamsAdaptiveCardPayload
): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || payload.type !== "AdaptiveCard") {
    issues.push({
      code: "INVALID_TYPE",
      path: "/type",
      message: 'Microsoft Teams card must set `type: "AdaptiveCard"`.',
      severity: "error",
    });
  }
  if (payload?.version !== "1.5") {
    issues.push({
      code: "INVALID_VERSION",
      path: "/version",
      message: 'Microsoft Teams Adaptive Card must target `version: "1.5"`.',
      severity: "error",
    });
  }
  if (!Array.isArray(payload?.body) || payload.body.length === 0) {
    issues.push({
      code: "EMPTY_BODY",
      path: "/body",
      message: "Adaptive Card `body` must contain at least one element.",
      severity: "error",
    });
  }

  const checkElement = (el: unknown, path: string): void => {
    if (!isPlainObject(el)) return;
    if (el.type === "Input.ChoiceSet" && (!Array.isArray(el.choices) || el.choices.length === 0)) {
      issues.push({
        code: "EMPTY_CHOICES",
        path,
        message: "Adaptive Card `Input.ChoiceSet` requires at least one choice.",
        severity: "error",
      });
    }
    if (el.type === "ActionSet" && Array.isArray(el.actions)) {
      el.actions.forEach((act, ai) => {
        if (isPlainObject(act) && act.type === "Action.OpenUrl") {
          if (typeof act.url !== "string" || !isSafeCatalogUrl(act.url)) {
            issues.push({
              code: "UNSAFE_URL",
              path: `${path}/actions/${ai}`,
              message: "Unsafe URL blocked in Adaptive Card Action.OpenUrl.",
              severity: "error",
            });
          }
        }
      });
    }
    if (el.type === "Container" && Array.isArray(el.items)) {
      el.items.forEach((child, idx) => checkElement(child, `${path}/items/${idx}`));
    }
    if (el.type === "ColumnSet" && Array.isArray(el.columns)) {
      el.columns.forEach((col, ci) => {
        if (isPlainObject(col) && Array.isArray(col.items)) {
          col.items.forEach((child, idx) =>
            checkElement(child, `${path}/columns/${ci}/items/${idx}`)
          );
        }
      });
    }
  };
  if (Array.isArray(payload?.body)) {
    payload.body.forEach((el, idx) => checkElement(el, `/body/${idx}`));
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "teams",
    issues,
  };
}

export function teamsPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "teams",
      title: "Microsoft Teams Adaptive Cards 1.5",
      nativePrimitives: [
        "TextBlock",
        "Container",
        "ColumnSet",
        "FactSet",
        "Table",
        "Input.Text",
        "Input.ChoiceSet",
        "Input.Toggle",
        "ActionSet",
        "Action.Submit",
        "Action.ShowCard",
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
        "SegmentedControl",
        "Switch",
        "Checkbox",
        "Button",
        "Tabs",
        "Accordion",
        "KpiCard",
        "DataTable",
        "BarChart",
        "Timeline",
        "ApprovalCard",
      ],
      constraints: [
        "Teams Adaptive Cards 1.5 natively batch-submit every `Input.*` via `Action.Submit` — wrap inputs in `Form` for clean validation.",
        "Use `DataTable` with <= 8 columns and <= 30 rows to map directly into native 1.5 `Table`.",
        "Use `Collapsible` or `Accordion` for progressive disclosure via native `Action.ShowCard`.",
      ],
    },
    options
  );
}

export const teamsChannelCompiler: ToneChannelCompiler<
  TeamsAdaptiveCardPayload,
  TeamsCompileOptions
> = {
  id: "teams",
  name: "Microsoft Teams Adaptive Cards 1.5",
  compile: compileToTeamsAdaptiveCard,
  validate: validateTeamsAdaptiveCard,
  prompt: teamsPrompt,
};
