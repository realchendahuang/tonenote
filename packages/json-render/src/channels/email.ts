/**
 * Email Inline-CSS safe static HTML compiler (`theme: "light" | "dark"`).
 *
 * Single-source palette guarantee:
 * - Directly imports Pure Architectural Neutral canvas & semantic status palettes from
 *   `packages/tokens/src/schema/palettes.ts` (zero hand-typed color drift).
 * - Strictly honors Tone polarity discipline (`onPrimary` on inverting primary,
 *   `onSolid` on non-inverting status surfaces).
 *
 * Security & email-client invariants:
 * - 100% Table-based layout + inline CSS (Outlook / Gmail / Apple Mail safe)
 * - Strictly zero `<script>`, zero `<iframe>`, zero inline `on*` event attrs
 * - Every text/code/diff/table/attribute escaped through `escapeHtml`
 * - Every URL validated through `isSafeCatalogUrl`
 */

import {
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_SAND_CANVAS_SCHEMA,
  TONE_STATUS_SCHEMA,
  type ToneSchemaCanvasPolarity,
  type ToneStatusGroupTokens,
  type ToneStatusPolaritySchema,
} from "@tone-ui/tokens";
import { isPlainObject, type ToneResolvedNode, type ToneSpec } from "../core/index.ts";
import {
  asNumber,
  asOptionalString,
  asString,
  buildChannelPrompt,
  escapeHtml,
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
  ToneChannelTheme,
  ToneChannelValidationIssue,
  ToneChannelValidationResult,
} from "./types.ts";

// ── Email Payload & Theme Types ──────────────────────────────────────────────

export interface EmailHtmlPayload {
  readonly subject: string;
  readonly preheader?: string;
  readonly theme: ToneChannelTheme;
  readonly html: string;
  readonly text: string;
}

export interface EmailCompileOptions extends ToneChannelCompileOptions {
  readonly theme?: ToneChannelTheme;
  readonly subject?: string;
  readonly preheader?: string;
  /** Optional safe base URL (`https://...`) used to turn interactive button actions into clickable links. */
  readonly actionBaseUrl?: string;
  readonly maxWidthPx?: number;
}

interface EmailPalette {
  readonly theme: ToneChannelTheme;
  readonly canvas: ToneSchemaCanvasPolarity;
  readonly status: ToneStatusPolaritySchema;
  readonly accent: (typeof TONE_DEFAULT_ACCENT_SCHEMA)[ToneChannelTheme];
}

const FONT_SANS =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
const FONT_MONO =
  "ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono','Courier New',monospace";

export function getEmailThemePalette(theme: ToneChannelTheme = "light"): EmailPalette {
  return {
    theme,
    canvas: TONE_SAND_CANVAS_SCHEMA[theme],
    status: TONE_STATUS_SCHEMA[theme],
    accent: TONE_DEFAULT_ACCENT_SCHEMA[theme],
  };
}

function resolveStatusTokens(
  palette: EmailPalette,
  tone: string | undefined
): ToneStatusGroupTokens | null {
  switch (tone) {
    case "success":
      return palette.status.success;
    case "warning":
    case "medium":
      return palette.status.warning;
    case "destructive":
    case "danger":
    case "high":
    case "critical":
      return palette.status.danger;
    case "info":
      return palette.status.info;
    case "ai":
      return palette.status.ai;
    default:
      return null;
  }
}

function wrapRow(innerHtml: string, paddingBottom = 14): string {
  return `<tr><td style="padding:0 0 ${paddingBottom}px 0;">${innerHtml}</td></tr>`;
}

function renderHorizontalBarRows(
  points: readonly { readonly label: string; readonly value: number }[],
  palette: EmailPalette,
  unit?: string,
  fillColor?: string
): string {
  const sliced = points.slice(0, 12);
  const maxVal = Math.max(...sliced.map((p) => Math.abs(p.value)), 1);
  const barColor = fillColor ?? palette.canvas.primary;
  const rows = sliced
    .map((pt) => {
      const pct = Math.max(2, Math.min(100, Math.round((Math.abs(pt.value) / maxVal) * 100)));
      return [
        `<tr>`,
        `<td style="padding:4px 10px 4px 0;width:30%;font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkSecondary};white-space:nowrap;">${escapeHtml(truncateText(pt.label, 24))}</td>`,
        `<td style="padding:4px 8px;width:52%;">`,
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.recessed};border-radius:4px;">`,
        `<tr><td style="width:${pct}%;height:10px;background-color:${barColor};border-radius:4px;font-size:1px;line-height:1px;">&nbsp;</td><td style="height:10px;font-size:1px;line-height:1px;">&nbsp;</td></tr>`,
        `</table>`,
        `</td>`,
        `<td align="right" style="padding:4px 0 4px 8px;width:18%;font-family:${FONT_MONO};font-size:12px;color:${palette.canvas.ink};white-space:nowrap;">${escapeHtml(`${pt.value}${unit ? ` ${unit}` : ""}`)}</td>`,
        `</tr>`,
      ].join("");
    })
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`;
}

function renderKpiCellHtml(node: ToneResolvedNode, palette: EmailPalette): string {
  const p = node.props;
  const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "Metric";
  const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
  const delta = asOptionalString(p.delta);
  const comparison = asOptionalString(p.comparison);
  const deltaTokens =
    p.deltaTone === "success"
      ? palette.status.success
      : p.deltaTone === "danger"
        ? palette.status.danger
        : null;
  const deltaColor = deltaTokens ? deltaTokens.ink : palette.canvas.inkMuted;

  return [
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.subtle};border:1px solid ${palette.canvas.border};border-radius:8px;">`,
    `<tr><td style="padding:12px 14px;">`,
    `<div style="font-family:${FONT_SANS};font-size:12px;font-weight:500;color:${palette.canvas.inkMuted};margin:0 0 4px 0;">${escapeHtml(label)}</div>`,
    `<div style="font-family:${FONT_SANS};font-size:22px;font-weight:600;line-height:1.2;color:${palette.canvas.ink};font-variant-numeric:tabular-nums;">${escapeHtml(val)}</div>`,
    delta
      ? `<div style="font-family:${FONT_SANS};font-size:12px;font-weight:600;color:${deltaColor};margin-top:4px;">${escapeHtml(delta)}${comparison ? ` <span style="font-weight:400;color:${palette.canvas.inkFaint};">${escapeHtml(comparison)}</span>` : ""}</div>`
      : "",
    `</td></tr>`,
    `</table>`,
  ].join("");
}

function renderButtonHtml(
  label: string,
  variant: string | undefined,
  href: string | undefined,
  palette: EmailPalette
): string {
  let bg = palette.canvas.surface;
  let color = palette.canvas.ink;
  let border = `1px solid ${palette.canvas.borderStrong}`;

  if (variant === "primary") {
    bg = palette.canvas.primary;
    color = palette.canvas.onPrimary;
    border = `1px solid ${palette.canvas.primary}`;
  } else if (variant === "accent") {
    bg = palette.accent.solid;
    color = palette.accent.onAccent;
    border = `1px solid ${palette.accent.solid}`;
  } else if (variant === "destructive") {
    // Polarity discipline: non-inverting status surface MUST pair with onSolid, never onPrimary
    bg = palette.status.danger.solid;
    color = palette.status.danger.onSolid;
    border = `1px solid ${palette.status.danger.solid}`;
  } else if (variant === "ghost" || variant === "link") {
    bg = "transparent";
    color = palette.canvas.ink;
    border = "1px solid transparent";
  }

  const innerStyle = `display:inline-block;padding:9px 16px;font-family:${FONT_SANS};font-size:13px;font-weight:600;line-height:1.2;color:${color};text-decoration:${variant === "link" ? "underline" : "none"};border-radius:6px;background-color:${bg};border:${border};`;
  const content = href
    ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="${innerStyle}">${escapeHtml(label)}</a>`
    : `<span style="${innerStyle}">${escapeHtml(label)}</span>`;

  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="display:inline-table;margin:0 8px 6px 0;"><tr><td>${content}</td></tr></table>`;
}

// ── Node Compiler ────────────────────────────────────────────────────────────

function compileEmailNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  palette: EmailPalette,
  options: EmailCompileOptions | undefined,
  isRootCard: boolean
): string {
  if (node.blocked) return "";
  const p = node.props;

  const resolveActionLink = (
    actionId: string | undefined,
    explicitHref: unknown
  ): string | undefined => {
    const safeExplicit = ctx.safeUrl(explicitHref, node);
    if (safeExplicit) return safeExplicit;
    if (actionId && options?.actionBaseUrl) {
      const safeBase = ctx.safeUrl(options.actionBaseUrl, node);
      if (safeBase) {
        const sep = safeBase.includes("?") ? "&" : "?";
        return `${safeBase}${sep}actionId=${encodeURIComponent(actionId)}`;
      }
    }
    return undefined;
  };

  if (node.type === "Card") {
    const title = asOptionalString(p.title);
    const desc = asOptionalString(p.description);
    const childrenHtml = node.children
      .map((c) => compileEmailNode(c, ctx, palette, options, false))
      .filter(Boolean)
      .join("");
    if (isRootCard) return childrenHtml;

    const bg = p.variant === "subtle" ? palette.canvas.subtle : palette.canvas.surface;
    const headerBlock =
      title || desc
        ? [
            `<tr><td style="padding:0 0 10px 0;">`,
            title
              ? `<div style="font-family:${FONT_SANS};font-size:15px;font-weight:600;color:${palette.canvas.ink};margin:0 0 2px 0;">${escapeHtml(title)}</div>`
              : "",
            desc
              ? `<div style="font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.inkMuted};margin:0;">${escapeHtml(desc)}</div>`
              : "",
            `</td></tr>`,
          ].join("")
        : "";

    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${bg};border:1px solid ${palette.canvas.border};border-radius:10px;"><tr><td style="padding:16px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${headerBlock}${childrenHtml}</table></td></tr></table>`
    );
  }

  if (node.type === "Stack") {
    if (p.direction === "horizontal" && node.children.length > 1) {
      if (node.children.every((c) => c.type === "KpiCard")) {
        const visibleKpis = node.children.slice(0, 4);
        const pct = Math.floor(100 / visibleKpis.length);
        const cells = visibleKpis
          .map(
            (kpi, idx) =>
              `<td valign="top" width="${pct}%" style="padding:${idx === 0 ? "0 6px 0 0" : idx === visibleKpis.length - 1 ? "0 0 0 6px" : "0 6px"};">${renderKpiCellHtml(kpi, palette)}</td>`
          )
          .join("");
        return wrapRow(
          `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${cells}</tr></table>`
        );
      }

      if (node.children.every((c) => c.type === "Button")) {
        const btns = node.children
          .map((btn) => {
            const label = asString(btn.props.label, "Action");
            const act = ctx.registerAction(btn, "press", { label });
            const href = resolveActionLink(act?.actionId, btn.props.href ?? btn.props.url);
            return renderButtonHtml(label, asOptionalString(btn.props.variant), href, palette);
          })
          .join("");
        return wrapRow(`<div>${btns}</div>`);
      }

      const colPct = Math.floor(100 / node.children.length);
      const cols = node.children
        .map((child, idx) => {
          const inner = compileEmailNode(child, ctx, palette, options, false);
          return `<td valign="top" width="${colPct}%" style="padding:${idx === 0 ? "0 6px 0 0" : "0 0 0 6px"};"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${inner}</table></td>`;
        })
        .join("");
      return wrapRow(
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>${cols}</tr></table>`
      );
    }

    return node.children
      .map((c) => compileEmailNode(c, ctx, palette, options, false))
      .filter(Boolean)
      .join("");
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    if (!content) return "";
    const variant = asOptionalString(p.variant);
    let style = `font-family:${FONT_SANS};font-size:14px;line-height:1.6;color:${palette.canvas.inkSecondary};margin:0;`;
    if (variant === "heading" || p.as === "h2" || p.as === "h3") {
      style = `font-family:${FONT_SANS};font-size:16px;font-weight:600;line-height:1.35;color:${palette.canvas.ink};margin:0;`;
    } else if (variant === "muted" || variant === "caption") {
      style = `font-family:${FONT_SANS};font-size:12px;line-height:1.5;color:${palette.canvas.inkMuted};margin:0;`;
    } else if (variant === "mono") {
      style = `font-family:${FONT_MONO};font-size:12px;line-height:1.5;color:${palette.canvas.ink};background-color:${palette.canvas.recessed};padding:2px 6px;border-radius:4px;`;
    }
    const formatted = escapeHtml(content).replace(/\n/g, "<br />");
    return wrapRow(`<div style="${style}">${formatted}</div>`, 10);
  }

  if (node.type === "Label") {
    const text = asOptionalString(p.text);
    if (!text) return "";
    return wrapRow(
      `<div style="font-family:${FONT_SANS};font-size:12px;font-weight:600;color:${palette.canvas.ink};">${escapeHtml(text)}${p.required ? `<span style="color:${palette.status.danger.ink};"> *</span>` : ""}</div>`,
      6
    );
  }

  if (node.type === "Separator") {
    const label = asOptionalString(p.label);
    if (label) {
      return wrapRow(
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-bottom:1px solid ${palette.canvas.border};height:1px;font-size:1px;">&nbsp;</td><td style="padding:0 10px;font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkFaint};white-space:nowrap;">${escapeHtml(label)}</td><td style="border-bottom:1px solid ${palette.canvas.border};height:1px;font-size:1px;">&nbsp;</td></tr></table>`,
        14
      );
    }
    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="border-top:1px solid ${palette.canvas.border};font-size:1px;line-height:1px;">&nbsp;</td></tr></table>`,
      14
    );
  }

  if (
    node.type === "Alert" ||
    node.type === "Callout" ||
    node.type === "Banner" ||
    node.type === "StatusView"
  ) {
    const statusTok = resolveStatusTokens(palette, asOptionalString(p.tone));
    const bg = statusTok ? statusTok.soft : palette.canvas.subtle;
    const borderCol = statusTok ? statusTok.border : palette.canvas.border;
    const leftAccent = statusTok ? statusTok.base : palette.canvas.borderStrong;
    const titleColor = statusTok ? statusTok.ink : palette.canvas.ink;
    const title = asOptionalString(p.title) ?? asOptionalString(p.status);
    const msg = asOptionalString(p.message) ?? asOptionalString(p.description);
    const cite = asOptionalString(p.cite);
    const childHtml = node.children
      .map((c) => compileEmailNode(c, ctx, palette, options, false))
      .filter(Boolean)
      .join("");

    return wrapRow(
      [
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${bg};border:1px solid ${borderCol};border-left:3px solid ${leftAccent};border-radius:6px;">`,
        `<tr><td style="padding:12px 14px;">`,
        title
          ? `<div style="font-family:${FONT_SANS};font-size:13px;font-weight:600;color:${titleColor};margin:0 0 ${msg ? "4px" : "0"} 0;">${escapeHtml(title)}</div>`
          : "",
        msg
          ? `<div style="font-family:${FONT_SANS};font-size:13px;line-height:1.5;color:${palette.canvas.inkSecondary};margin:0;">${escapeHtml(msg)}</div>`
          : "",
        cite
          ? `<div style="font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkMuted};margin-top:6px;">— ${escapeHtml(cite)}</div>`
          : "",
        childHtml
          ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">${childHtml}</table>`
          : "",
        `</td></tr></table>`,
      ].join("")
    );
  }

  if (node.type === "Badge") {
    const label = asOptionalString(p.label);
    if (!label) return "";
    const statusTok = resolveStatusTokens(palette, asOptionalString(p.tone));
    const fg = statusTok ? statusTok.ink : palette.canvas.inkSecondary;
    const bg = statusTok ? statusTok.soft : palette.canvas.subtle;
    const border = statusTok ? statusTok.border : palette.canvas.border;
    return wrapRow(
      `<span style="display:inline-block;padding:2px 8px;font-family:${FONT_SANS};font-size:12px;font-weight:500;color:${fg};background-color:${bg};border:1px solid ${border};border-radius:999px;">${escapeHtml(label)}</span>`,
      8
    );
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const min = asNumber(p.min) ?? 0;
    const max = asNumber(p.max) ?? 100;
    const val = asNumber(p.value) ?? 0;
    const pct =
      max > min ? Math.round(Math.max(0, Math.min(1, (val - min) / (max - min))) * 100) : 0;
    const label = asOptionalString(p.label) ?? node.type;
    const statusTok = resolveStatusTokens(palette, asOptionalString(p.tone));
    const fill = statusTok ? statusTok.solid : palette.canvas.primary;
    return wrapRow(
      [
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">`,
        `<tr><td style="font-family:${FONT_SANS};font-size:12px;font-weight:600;color:${palette.canvas.ink};padding-bottom:4px;">${escapeHtml(label)}</td><td align="right" style="font-family:${FONT_MONO};font-size:12px;color:${palette.canvas.inkMuted};padding-bottom:4px;">${pct}%</td></tr>`,
        `<tr><td colspan="2"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.recessed};border-radius:4px;"><tr><td style="width:${Math.max(2, pct)}%;height:8px;background-color:${fill};border-radius:4px;font-size:1px;line-height:1px;">&nbsp;</td><td style="height:8px;font-size:1px;line-height:1px;">&nbsp;</td></tr></table></td></tr>`,
        `</table>`,
      ].join("")
    );
  }

  if (node.type === "Kbd") {
    return wrapRow(
      `<span style="display:inline-block;padding:2px 6px;font-family:${FONT_MONO};font-size:12px;color:${palette.canvas.ink};background-color:${palette.canvas.subtle};border:1px solid ${palette.canvas.borderStrong};border-radius:4px;">${escapeHtml(asString(p.keys))}</span>`,
      8
    );
  }

  if (node.type === "Avatar") {
    const name = asString(p.name, "User");
    const safeSrc = ctx.safeUrl(p.src, node);
    const imgPart = safeSrc
      ? `<img src="${escapeHtml(safeSrc)}" alt="${escapeHtml(name)}" width="28" height="28" style="border-radius:999px;vertical-align:middle;margin-right:8px;" />`
      : "";
    return wrapRow(
      `<div style="font-family:${FONT_SANS};font-size:13px;font-weight:600;color:${palette.canvas.ink};">${imgPart}${escapeHtml(name)}</div>`,
      8
    );
  }

  if (node.type === "Skeleton") {
    return wrapRow(
      `<div style="height:14px;background-color:${palette.canvas.recessed};border-radius:4px;">&nbsp;</div>`,
      10
    );
  }

  if (node.type === "Button") {
    const label = asString(p.label, "Action");
    const act = ctx.registerAction(node, "press", { label });
    const href = resolveActionLink(act?.actionId, p.href ?? p.url);
    return wrapRow(renderButtonHtml(label, asOptionalString(p.variant), href, palette), 10);
  }

  if (node.type === "KpiCard") {
    return wrapRow(renderKpiCellHtml(node, palette));
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) return "";
    const ths = extracted.columns
      .map(
        (col) =>
          `<th align="left" style="padding:8px 10px;font-family:${FONT_SANS};font-size:12px;font-weight:500;color:${palette.canvas.inkMuted};background-color:${palette.canvas.subtle};border-bottom:1px solid ${palette.canvas.borderStrong};">${escapeHtml(col.label)}</th>`
      )
      .join("");
    const trs = extracted.rows
      .slice(0, 50)
      .map((row, rIdx) => {
        const rowBg = rIdx % 2 === 1 ? palette.canvas.subtle : palette.canvas.surface;
        const tds = extracted.columns
          .map(
            (_, ci) =>
              `<td style="padding:8px 10px;font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.inkSecondary};background-color:${rowBg};border-bottom:1px solid ${palette.canvas.border};">${escapeHtml(row[ci] ?? "—")}</td>`
          )
          .join("");
        return `<tr>${tds}</tr>`;
      })
      .join("");
    return wrapRow(
      `<table role="table" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${palette.canvas.border};border-radius:8px;border-collapse:separate;overflow:hidden;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`
    );
  }

  if (node.type === "CodeBlock") {
    const title = asOptionalString(p.title);
    const lang = asOptionalString(p.language);
    const code = asString(p.code ?? p.content);
    const headerRow =
      title || lang
        ? `<tr><td style="padding:6px 12px;background-color:${palette.canvas.subtle};border-bottom:1px solid ${palette.canvas.border};font-family:${FONT_MONO};font-size:12px;color:${palette.canvas.inkMuted};">${escapeHtml(title ?? lang ?? "code")}</td></tr>`
        : "";
    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.recessed};border:1px solid ${palette.canvas.border};border-radius:8px;">${headerRow}<tr><td style="padding:12px;"><pre style="margin:0;font-family:${FONT_MONO};font-size:12px;line-height:1.55;color:${palette.canvas.ink};white-space:pre-wrap;word-break:break-word;">${escapeHtml(code)}</pre></td></tr></table>`
    );
  }

  if (node.type === "DiffViewer") {
    const filename = asOptionalString(p.filename) ?? "Changes";
    const oldLines = asString(p.oldCode ?? p.before ?? p.original)
      .split("\n")
      .filter((l) => l.length > 0);
    const newLines = asString(p.newCode ?? p.after ?? p.modified)
      .split("\n")
      .filter((l) => l.length > 0);
    const diffRows = [
      ...oldLines.map(
        (line) =>
          `<tr><td style="padding:3px 10px;background-color:${palette.status.danger.soft};color:${palette.status.danger.ink};font-family:${FONT_MONO};font-size:12px;white-space:pre-wrap;">- ${escapeHtml(line)}</td></tr>`
      ),
      ...newLines.map(
        (line) =>
          `<tr><td style="padding:3px 10px;background-color:${palette.status.success.soft};color:${palette.status.success.ink};font-family:${FONT_MONO};font-size:12px;white-space:pre-wrap;">+ ${escapeHtml(line)}</td></tr>`
      ),
    ].join("");
    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid ${palette.canvas.border};border-radius:8px;"><tr><td style="padding:6px 10px;background-color:${palette.canvas.subtle};border-bottom:1px solid ${palette.canvas.border};font-family:${FONT_MONO};font-size:12px;font-weight:600;color:${palette.canvas.ink};">${escapeHtml(filename)}</td></tr>${diffRows}</table>`
    );
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    if (items.length === 0) return "";
    const rows = items
      .map((item) => {
        const tok = resolveStatusTokens(palette, asOptionalString(item.tone));
        const dotColor = tok ? tok.solid : palette.canvas.primary;
        const title = asString(item.title, "Event");
        const time = asOptionalString(item.time);
        const detail = asOptionalString(item.detail);
        return [
          `<tr>`,
          `<td valign="top" width="18" style="padding:4px 8px 10px 0;"><span style="display:inline-block;width:8px;height:8px;border-radius:999px;background-color:${dotColor};"></span></td>`,
          `<td valign="top" style="padding:0 0 10px 0;">`,
          `<div style="font-family:${FONT_SANS};font-size:13px;font-weight:600;color:${palette.canvas.ink};">${escapeHtml(title)}${time ? ` <span style="font-weight:400;font-size:12px;color:${palette.canvas.inkFaint};">${escapeHtml(time)}</span>` : ""}</div>`,
          detail
            ? `<div style="font-family:${FONT_SANS};font-size:12px;line-height:1.45;color:${palette.canvas.inkMuted};margin-top:2px;">${escapeHtml(detail)}</div>`
            : "",
          `</td></tr>`,
        ].join("");
      })
      .join("");
    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}</table>`
    );
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      const title = asOptionalString(p.title);
      const metric = asOptionalString(p.metric);
      const childrenHtml = node.children
        .map((c) => compileEmailNode(c, ctx, palette, options, false))
        .filter(Boolean)
        .join("");
      const hdr = title
        ? `<tr><td style="padding:0 0 8px 0;font-family:${FONT_SANS};font-size:14px;font-weight:600;color:${palette.canvas.ink};">${escapeHtml(title)}${metric ? ` <span style="font-family:${FONT_MONO};color:${palette.canvas.inkMuted};">${escapeHtml(metric)}</span>` : ""}</td></tr>`
        : "";
      return wrapRow(
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.surface};border:1px solid ${palette.canvas.border};border-radius:8px;"><tr><td style="padding:14px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${hdr}${childrenHtml}</table></td></tr></table>`
      );
    }

    const summary = ctx.registerChart(node);
    const pts = summary.series[0]?.points ?? [];
    const barTable = renderHorizontalBarRows(pts, palette, summary.unit);
    return wrapRow(
      [
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.subtle};border:1px solid ${palette.canvas.border};border-radius:8px;">`,
        `<tr><td style="padding:14px;">`,
        `<div style="font-family:${FONT_SANS};font-size:13px;font-weight:600;color:${palette.canvas.ink};margin:0 0 8px 0;">${escapeHtml(summary.title ?? node.type)}</div>`,
        pts.length > 0
          ? barTable
          : `<div style="font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkMuted};">${escapeHtml(summary.summaryText)}</div>`,
        `</td></tr></table>`,
      ].join("")
    );
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const statusTok = resolveStatusTokens(palette, risk) ?? palette.status.warning;
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    const paramRows = params
      .map(
        (param) =>
          `<tr><td style="padding:4px 8px 4px 0;font-family:${FONT_SANS};font-size:12px;font-weight:600;color:${palette.canvas.inkMuted};">${escapeHtml(asString(param.key))}</td><td style="padding:4px 0;font-family:${FONT_MONO};font-size:12px;color:${palette.canvas.ink};">${escapeHtml(asString(param.value))}</td></tr>`
      )
      .join("");
    const btns = [
      approveAct
        ? renderButtonHtml(
            asOptionalString(p.approveLabel) ?? "Approve",
            risk === "critical" || risk === "high" ? "destructive" : "primary",
            resolveActionLink(approveAct.actionId, undefined),
            palette
          )
        : "",
      rejectAct
        ? renderButtonHtml(
            asOptionalString(p.rejectLabel) ?? "Reject",
            "secondary",
            resolveActionLink(rejectAct.actionId, undefined),
            palette
          )
        : "",
    ].join("");
    return wrapRow(
      [
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${statusTok.soft};border:1px solid ${statusTok.border};border-left:3px solid ${statusTok.base};border-radius:8px;">`,
        `<tr><td style="padding:14px;">`,
        `<div style="font-family:${FONT_SANS};font-size:14px;font-weight:600;color:${statusTok.ink};margin:0 0 8px 0;">${escapeHtml(title)} (${escapeHtml(risk)})</div>`,
        paramRows
          ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:10px;">${paramRows}</table>`
          : "",
        btns ? `<div>${btns}</div>` : "",
        `</td></tr></table>`,
      ].join("")
    );
  }

  if (node.type === "Breadcrumb" || node.type === "SourcesBar") {
    const items = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
    const parts = items.filter(isPlainObject).map((item, idx) => {
      const lbl = escapeHtml(
        asOptionalString(item.label) ?? asOptionalString(item.title) ?? `Link ${idx + 1}`
      );
      const href = ctx.safeUrl(item.href ?? item.url, node);
      return href
        ? `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" style="color:${palette.status.info.ink};text-decoration:underline;">${lbl}</a>`
        : lbl;
    });
    return parts.length > 0
      ? wrapRow(
          `<div style="font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkMuted};">${parts.join(" &middot; ")}</div>`,
          10
        )
      : "";
  }

  if (
    node.type === "Input" ||
    node.type === "Textarea" ||
    node.type === "Select" ||
    node.type === "SegmentedControl" ||
    node.type === "Switch" ||
    node.type === "Checkbox" ||
    node.type === "Slider" ||
    node.type === "ColorPicker"
  ) {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const isBool = node.type === "Switch" || node.type === "Checkbox";
    ctx.registerControlBinding(node, isBool ? "checked" : "value", label);
    let displayVal: string;
    if (isBool) {
      displayVal = p.checked === true ? "Enabled" : "Disabled";
    } else if (node.type === "Select" || node.type === "SegmentedControl") {
      const val = asOptionalString(p.value ?? p.defaultValue);
      const opts = extractOptions(p);
      displayVal = opts.find((o) => o.value === val)?.label ?? val ?? "—";
    } else {
      displayVal = asOptionalString(p.value) ?? asOptionalString(p.placeholder) ?? "—";
    }
    const err = ctx.getFieldError(node);
    return wrapRow(
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:1px solid ${palette.canvas.border};"><tr><td style="padding:6px 0;font-family:${FONT_SANS};font-size:12px;font-weight:500;color:${palette.canvas.inkMuted};width:38%;">${escapeHtml(label)}</td><td style="padding:6px 0;font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.ink};">${escapeHtml(displayVal)}${err ? `<div style="font-size:12px;color:${palette.status.danger.ink};margin-top:2px;">${escapeHtml(err)}</div>` : ""}</td></tr></table>`,
      6
    );
  }

  if (node.type === "Tabs") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    const activeVal =
      asOptionalString(p.value) ??
      asOptionalString(p.defaultValue) ??
      (items[0] ? asOptionalString(items[0].value) : undefined);
    const activeItem = items.find((i) => asOptionalString(i.value) === activeVal) ?? items[0];
    const parts: string[] = [];
    if (activeItem && asOptionalString(activeItem.content)) {
      parts.push(
        wrapRow(
          `<div style="font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.inkSecondary};">${escapeHtml(asOptionalString(activeItem.content)!)}</div>`
        )
      );
    }
    for (const c of node.children.filter((ch) => !ch.slot || !activeVal || ch.slot === activeVal)) {
      parts.push(compileEmailNode(c, ctx, palette, options, false));
    }
    return parts.join("");
  }

  if (node.type === "Accordion") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    return items
      .map((item) =>
        wrapRow(
          `<div style="padding:10px 12px;background-color:${palette.canvas.subtle};border:1px solid ${palette.canvas.border};border-radius:6px;"><div style="font-family:${FONT_SANS};font-size:13px;font-weight:600;color:${palette.canvas.ink};margin-bottom:4px;">${escapeHtml(asString(item.title))}</div><div style="font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.inkSecondary};">${escapeHtml(asString(item.content))}</div></div>`,
          8
        )
      )
      .join("");
  }

  if (node.type === "Form") {
    ctx.registerAction(node, "submit", { label: asOptionalString(p.submitLabel) ?? "Submit" });
    return node.children
      .map((c) => compileEmailNode(c, ctx, palette, options, false))
      .filter(Boolean)
      .join("");
  }

  // Collapsible / Overlay / AI / Fallback
  const title =
    asOptionalString(p.title) ?? asOptionalString(p.trigger) ?? asOptionalString(p.toolName);
  const detail =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  const childrenHtml = node.children
    .map((c) => compileEmailNode(c, ctx, palette, options, false))
    .filter(Boolean)
    .join("");
  const own =
    title || detail
      ? wrapRow(
          `<div style="font-family:${FONT_SANS};font-size:13px;color:${palette.canvas.inkSecondary};">${title ? `<strong style="color:${palette.canvas.ink};">${escapeHtml(title)}</strong>` : ""}${title && detail ? "<br />" : ""}${detail ? escapeHtml(detail) : ""}</div>`,
          8
        )
      : "";
  return `${own}${childrenHtml}`;
}

// ── Public Compiler, Security Validator & Prompt ─────────────────────────────

export function compileToEmailHtml(
  spec: ToneSpec,
  options?: EmailCompileOptions
): ToneChannelCompileResult<EmailHtmlPayload> {
  const theme: ToneChannelTheme = options?.theme ?? "light";
  const palette = getEmailThemePalette(theme);
  const maxWidth = options?.maxWidthPx ?? 600;

  return walkToneSpecForChannel("email", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const subject = options?.subject ?? header.title;
    const preheader = options?.preheader ?? header.subtitle;
    const bodyRows = root
      ? compileEmailNode(root, ctx, palette, options, root.type === "Card")
      : "";

    const html = [
      `<!DOCTYPE html>`,
      `<html lang="en" xmlns="http://www.w3.org/1999/xhtml">`,
      `<head>`,
      `<meta charset="utf-8" />`,
      `<meta name="viewport" content="width=device-width,initial-scale=1.0" />`,
      `<meta name="color-scheme" content="${theme}" />`,
      `<title>${escapeHtml(subject)}</title>`,
      `</head>`,
      `<body style="margin:0;padding:0;background-color:${palette.canvas.bg};color:${palette.canvas.ink};font-family:${FONT_SANS};-webkit-font-smoothing:antialiased;">`,
      preheader
        ? `<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escapeHtml(preheader)}</div>`
        : "",
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${palette.canvas.bg};padding:24px 12px;">`,
      `<tr><td align="center">`,
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:${maxWidth}px;background-color:${palette.canvas.surface};border:1px solid ${palette.canvas.border};border-radius:12px;">`,
      `<tr><td style="padding:24px 24px 16px 24px;border-bottom:1px solid ${palette.canvas.border};">`,
      `<div style="font-family:${FONT_SANS};font-size:18px;font-weight:600;line-height:1.3;color:${palette.canvas.ink};margin:0;">${escapeHtml(header.title)}</div>`,
      header.subtitle
        ? `<div style="font-family:${FONT_SANS};font-size:13px;line-height:1.5;color:${palette.canvas.inkMuted};margin-top:4px;">${escapeHtml(header.subtitle)}</div>`
        : "",
      `</td></tr>`,
      `<tr><td style="padding:20px 24px 10px 24px;">`,
      `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${bodyRows}</table>`,
      `</td></tr>`,
      `<tr><td style="padding:12px 24px 18px 24px;border-top:1px solid ${palette.canvas.border};font-family:${FONT_SANS};font-size:12px;color:${palette.canvas.inkFaint};">Rendered with Tone UI (Neutral · ${theme})</td></tr>`,
      `</table>`,
      `</td></tr></table>`,
      `</body>`,
      `</html>`,
    ]
      .filter(Boolean)
      .join("");

    const text = [header.title, header.subtitle ?? "", ...ctx.fallbackLines]
      .filter(Boolean)
      .join("\n");

    return {
      subject,
      ...(preheader ? { preheader } : {}),
      theme,
      html,
      text,
    };
  });
}

const DANGEROUS_EMAIL_PATTERNS: ReadonlyArray<{
  readonly code: string;
  readonly re: RegExp;
  readonly message: string;
}> = [
  {
    code: "FORBIDDEN_SCRIPT_TAG",
    re: /<\s*script\b/i,
    message: "Email HTML must never contain `<script>` tags.",
  },
  {
    code: "FORBIDDEN_IFRAME_TAG",
    re: /<\s*(?:iframe|object|embed)\b/i,
    message: "Email HTML must never contain `<iframe>`, `<object>`, or `<embed>` tags.",
  },
  {
    code: "FORBIDDEN_INLINE_HANDLER",
    re: /<[a-z][^>]*\s+on[a-z]+\s*=/i,
    message: "Email HTML must never contain inline `on*=` event handlers.",
  },
  {
    code: "UNSAFE_URL_SCHEME",
    re: /<[a-z][^>]*(?:href|src)\s*=\s*["']\s*(?:javascript|vbscript|data):/i,
    message: "Email HTML contains a forbidden URL scheme (`javascript:`, `vbscript:`, or `data:`).",
  },
];

export function validateEmailHtml(payload: EmailHtmlPayload): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload?.subject || payload.subject.trim().length === 0) {
    issues.push({
      code: "MISSING_SUBJECT",
      path: "/subject",
      message: "Email payload requires a non-empty `subject`.",
      severity: "error",
    });
  }
  if (!payload?.html || payload.html.trim().length === 0) {
    issues.push({
      code: "EMPTY_HTML",
      path: "/html",
      message: "Email payload requires non-empty `html`.",
      severity: "error",
    });
    return { valid: false, channel: "email", issues };
  }

  for (const check of DANGEROUS_EMAIL_PATTERNS) {
    if (check.re.test(payload.html)) {
      issues.push({
        code: check.code,
        path: "/html",
        message: check.message,
        severity: "error",
      });
    }
  }

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "email",
    issues,
  };
}

export function emailPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "email",
      title: "Email Inline-CSS Static HTML (Pure Architectural Neutral)",
      nativePrimitives: [
        "100% Table layout + Inline CSS",
        "KpiCard grid",
        "DataTable",
        "Horizontal Bar / Breakdown charts",
        "Callout / Alert",
        "Bulletproof Button",
        "CodeBlock",
        "DiffViewer",
        "Timeline",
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
        "Meter",
        "Button",
        "KpiCard",
        "DataTable",
        "BarChart",
        "BreakdownBar",
        "DonutChart",
        "FunnelChart",
        "CodeBlock",
        "DiffViewer",
        "Timeline",
        "ApprovalCard",
        "SourcesBar",
      ],
      constraints: [
        "Email is non-interactive at rest; prefer read-rich digests (`KpiCard`, `DataTable`, `BarChart`, `BreakdownBar`, `Callout`, `Timeline`, `DiffViewer`, `CodeBlock`) with safe HTTPS CTA buttons.",
        "Never include `<script>` or raw HTML strings in text props — every string is escaped and styled exclusively from the Tone UI neutral palette.",
      ],
    },
    options
  );
}

export const emailChannelCompiler: ToneChannelCompiler<EmailHtmlPayload, EmailCompileOptions> = {
  id: "email",
  name: "Email Inline-CSS Static HTML",
  compile: compileToEmailHtml,
  validate: validateEmailHtml,
  prompt: emailPrompt,
};
