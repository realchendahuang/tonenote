/**
 * Telegram Bot Rich Message (HTML mode) + Inline Keyboard native compiler.
 *
 * Key engineering invariants:
 * - Strict HTML escaping (`escapeTelegramHtml`) + only Telegram-whitelisted HTML tags
 *   (`<b>`, `<i>`, `<code>`, `<pre>`, `<blockquote>`, `<a href="...">`)
 * - Strict `isSafeCatalogUrl` allowlist on every hyperlink and `url` button
 * - Hard 64-byte UTF-8 `callback_data` codec:
 *   - `encodeTelegramCallbackData` / `decodeTelegramCallbackData`
 *   - Compact stateless encoding when UTF-8 bytes <= 64
 *   - Deterministic 64-bit FNV-1a hash fallback (`t1h:<16hex>`, 20 bytes) stored in
 *     a `TelegramCallbackRegistry` when raw payload exceeds 64 UTF-8 bytes
 */

import {
  isPlainObject,
  isSafeCatalogUrl,
  sanitizePlainValue,
  type ToneResolvedNode,
  type ToneSpec,
} from "../core/index.ts";
import {
  asOptionalString,
  asString,
  buildChannelPrompt,
  escapeTelegramHtml,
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

// ── Telegram Protocol Limits & Callback Codec ────────────────────────────────

export const TELEGRAM_MAX_TEXT_CHARS = 4096;
export const TELEGRAM_MAX_CALLBACK_DATA_BYTES = 64;

const utf8Encoder = new TextEncoder();

export function utf8ByteLength(raw: string): number {
  return utf8Encoder.encode(raw).length;
}

export interface TelegramCallbackPayload {
  readonly actionId: string;
  readonly value?: string;
  readonly extra?: Readonly<Record<string, string | number | boolean>>;
}

export interface TelegramCallbackRegistry {
  set(token: string, payload: TelegramCallbackPayload): void;
  get(token: string): TelegramCallbackPayload | undefined;
  entries(): Readonly<Record<string, TelegramCallbackPayload>>;
}

export function createTelegramCallbackRegistry(): TelegramCallbackRegistry {
  const map = new Map<string, TelegramCallbackPayload>();
  return {
    set(token: string, payload: TelegramCallbackPayload): void {
      map.set(token, payload);
    },
    get(token: string): TelegramCallbackPayload | undefined {
      return map.get(token);
    },
    entries(): Readonly<Record<string, TelegramCallbackPayload>> {
      const out: Record<string, TelegramCallbackPayload> = {};
      for (const [k, v] of map.entries()) out[k] = v;
      return out;
    },
  };
}

/**
 * Deterministic 64-bit FNV-1a (two independent 32-bit lanes) hex digest
 * producing a compact 16-char ASCII hash with zero crypto dependencies.
 */
function deterministicHash16(input: string): string {
  const bytes = utf8Encoder.encode(input);
  let h1 = 0x811c9dc5;
  let h2 = 0x050c5d1f;
  for (let i = 0; i < bytes.length; i += 1) {
    const b = bytes[i]!;
    h1 ^= b;
    h1 = Math.imul(h1, 0x01000193) >>> 0;
    h2 ^= b ^ ((i + 1) & 0xff);
    h2 = Math.imul(h2, 0x27d4eb2d) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`;
}

export interface EncodedTelegramCallback {
  readonly data: string;
  readonly bytes: number;
  readonly hashed: boolean;
}

/**
 * Encodes a Telegram `callback_data` payload while guaranteeing <= 64 UTF-8 bytes.
 * Uses compact stateless format (`t1:<actionId>` or `t1:<actionId>|<value>`) whenever
 * it fits in 64 bytes; automatically falls back to deterministic 20-byte hash token
 * (`t1h:<16hex>`) persisted into `registry` when larger.
 */
export function encodeTelegramCallbackData(
  payload: TelegramCallbackPayload,
  registry?: TelegramCallbackRegistry
): EncodedTelegramCallback {
  const hasExtra = payload.extra !== undefined && Object.keys(payload.extra).length > 0;
  let candidate: string;
  if (!hasExtra && !payload.actionId.includes("|")) {
    candidate =
      payload.value !== undefined
        ? `t1:${payload.actionId}|${payload.value}`
        : `t1:${payload.actionId}`;
  } else {
    candidate = `t1j:${JSON.stringify({
      a: payload.actionId,
      ...(payload.value !== undefined ? { v: payload.value } : {}),
      ...(hasExtra ? { e: payload.extra } : {}),
    })}`;
  }

  const candidateBytes = utf8ByteLength(candidate);
  if (candidateBytes <= TELEGRAM_MAX_CALLBACK_DATA_BYTES) {
    return { data: candidate, bytes: candidateBytes, hashed: false };
  }

  const canonical = JSON.stringify({
    actionId: payload.actionId,
    ...(payload.value !== undefined ? { value: payload.value } : {}),
    ...(hasExtra ? { extra: payload.extra } : {}),
  });
  const token = `t1h:${deterministicHash16(canonical)}`; // 20 ASCII bytes (always <= 64)
  registry?.set(token, payload);
  return { data: token, bytes: utf8ByteLength(token), hashed: true };
}

/**
 * Decodes a Telegram `callback_data` string produced by `encodeTelegramCallbackData`,
 * resolving hashed `t1h:<hash>` tokens via `registry` or a plain lookup record.
 */
export function decodeTelegramCallbackData(
  raw: string,
  registry?: TelegramCallbackRegistry | Readonly<Record<string, TelegramCallbackPayload>>
): TelegramCallbackPayload | undefined {
  if (typeof raw !== "string" || raw.length === 0) return undefined;

  if (raw.startsWith("t1h:")) {
    if (!registry) return undefined;
    if (typeof (registry as TelegramCallbackRegistry).get === "function") {
      return (registry as TelegramCallbackRegistry).get(raw);
    }
    const record = registry as Readonly<Record<string, TelegramCallbackPayload>>;
    return Object.hasOwn(record, raw) ? record[raw] : undefined;
  }

  if (raw.startsWith("t1j:")) {
    try {
      const parsed = JSON.parse(raw.slice(4)) as unknown;
      if (isPlainObject(parsed) && typeof parsed.a === "string") {
        return {
          actionId: parsed.a,
          ...(typeof parsed.v === "string" ? { value: parsed.v } : {}),
          ...(isPlainObject(parsed.e)
            ? { extra: sanitizePlainValue(parsed.e) as Record<string, string | number | boolean> }
            : {}),
        };
      }
    } catch {
      return undefined;
    }
  }

  if (raw.startsWith("t1:")) {
    const rest = raw.slice(3);
    const sepIdx = rest.indexOf("|");
    if (sepIdx === -1) {
      return { actionId: rest };
    }
    return {
      actionId: rest.slice(0, sepIdx),
      value: rest.slice(sepIdx + 1),
    };
  }

  return { actionId: raw };
}

// ── Telegram Payload Types ───────────────────────────────────────────────────

export interface TelegramInlineKeyboardButton {
  readonly text: string;
  readonly callback_data?: string;
  readonly url?: string;
}

export interface TelegramMessagePayload {
  readonly parse_mode: "HTML";
  readonly text: string;
  readonly disable_web_page_preview: boolean;
  readonly reply_markup?: {
    readonly inline_keyboard: readonly (readonly TelegramInlineKeyboardButton[])[];
  };
  readonly callbackRegistry: Readonly<Record<string, TelegramCallbackPayload>>;
}

export interface TelegramCompileOptions extends ToneChannelCompileOptions {
  readonly callbackRegistry?: TelegramCallbackRegistry;
}

// ── Node Compiler ────────────────────────────────────────────────────────────

interface TelegramAcc {
  lines: string[];
  keyboard: TelegramInlineKeyboardButton[][];
  registry: TelegramCallbackRegistry;
}

function makeCallbackBtn(
  label: string,
  payload: TelegramCallbackPayload,
  acc: TelegramAcc,
  ctx: ToneChannelWalkContext,
  node: ToneResolvedNode
): TelegramInlineKeyboardButton {
  const encoded = encodeTelegramCallbackData(payload, acc.registry);
  if (encoded.hashed) {
    ctx.warn({
      code: "CALLBACK_DATA_HASHED",
      message: `Telegram callback_data for "${payload.actionId}" exceeded 64 UTF-8 bytes and was hashed to "${encoded.data}" (${encoded.bytes} bytes).`,
      elementKey: node.elementKey,
      componentType: node.type,
    });
  }
  return {
    text: truncateText(label, 64),
    callback_data: encoded.data,
  };
}

function compileTelegramNode(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  acc: TelegramAcc,
  isRootCard: boolean
): void {
  if (node.blocked) return;
  const p = node.props;

  if (node.type === "Card") {
    if (!isRootCard) {
      const title = asOptionalString(p.title);
      const desc = asOptionalString(p.description);
      if (title) acc.lines.push(`<b>${escapeTelegramHtml(title)}</b>`);
      if (desc) acc.lines.push(`<i>${escapeTelegramHtml(desc)}</i>`);
    }
    for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Stack") {
    // Group horizontal sibling Buttons into a single inline keyboard row
    if (node.children.length > 0 && node.children.every((c) => c.type === "Button")) {
      const row: TelegramInlineKeyboardButton[] = [];
      for (const btn of node.children) {
        const compiled = buildTelegramButton(btn, ctx, acc);
        if (compiled) row.push(compiled);
      }
      if (row.length > 0) acc.keyboard.push(row);
      return;
    }
    for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Text" || node.type === "Markdown") {
    const content = asString(p.content ?? p.markdown ?? p.text);
    if (!content) return;
    const safe = escapeTelegramHtml(content);
    if (p.variant === "heading" || p.as === "h2" || p.as === "h3") {
      acc.lines.push(`<b>${safe}</b>`);
    } else if (p.variant === "mono") {
      acc.lines.push(`<code>${safe}</code>`);
    } else if (p.variant === "muted" || p.variant === "caption") {
      acc.lines.push(`<i>${safe}</i>`);
    } else {
      acc.lines.push(safe);
    }
    return;
  }

  if (node.type === "Label") {
    const text = asOptionalString(p.text);
    if (text) acc.lines.push(`<b>${escapeTelegramHtml(text)}${p.required ? " *" : ""}</b>`);
    return;
  }

  if (node.type === "Separator") {
    acc.lines.push("────────────");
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
    const body = [
      title ? `<b>${escapeTelegramHtml(title)}</b>` : "",
      msg ? escapeTelegramHtml(msg) : "",
    ]
      .filter(Boolean)
      .join("\n");
    if (body) acc.lines.push(`<blockquote>${body}</blockquote>`);
    for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
    return;
  }

  if (node.type === "Badge") {
    const label = asOptionalString(p.label);
    if (label) acc.lines.push(`<code>[${escapeTelegramHtml(label)}]</code>`);
    return;
  }

  if (node.type === "Progress" || node.type === "Meter") {
    const label = asOptionalString(p.label) ?? node.type;
    const val = Number(p.value ?? 0);
    const max = Number(p.max ?? 100);
    const pct = max > 0 ? Math.round(Math.max(0, Math.min(1, val / max)) * 100) : 0;
    const filled = Math.round((pct / 100) * 10);
    acc.lines.push(
      `<b>${escapeTelegramHtml(label)}</b>: <code>${"█".repeat(filled)}${"░".repeat(10 - filled)} ${pct}%</code>`
    );
    return;
  }

  if (node.type === "Kbd") {
    acc.lines.push(`<code>${escapeTelegramHtml(asString(p.keys))}</code>`);
    return;
  }

  if (node.type === "Avatar") {
    ctx.safeUrl(p.src, node);
    acc.lines.push(`👤 <b>${escapeTelegramHtml(asString(p.name, "User"))}</b>`);
    return;
  }

  if (node.type === "Skeleton") {
    acc.lines.push("<i>Loading…</i>");
    return;
  }

  if (node.type === "Button") {
    const btn = buildTelegramButton(node, ctx, acc);
    if (btn) acc.keyboard.push([btn]);
    return;
  }

  if (node.type === "Form") {
    const submitAct = ctx.registerAction(node, "submit", {
      label: asOptionalString(p.submitLabel) ?? "Submit",
    });
    for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
    if (submitAct) {
      acc.keyboard.push([
        makeCallbackBtn(
          asOptionalString(p.submitLabel) ?? "Submit",
          { actionId: submitAct.actionId },
          acc,
          ctx,
          node
        ),
      ]);
    }
    return;
  }

  if (node.type === "Select" || node.type === "SegmentedControl" || node.type === "Tabs") {
    const label = asOptionalString(p.label);
    const selected = asOptionalString(p.value ?? p.defaultValue);
    const binding = ctx.registerControlBinding(node, "value", label);
    const act = ctx.registerAction(node, "change", {
      label: label ?? node.elementKey,
      bindStatePath: binding?.statePath,
    });
    if (label) {
      acc.lines.push(
        `<b>${escapeTelegramHtml(label)}</b>${selected ? `: <code>${escapeTelegramHtml(selected)}</code>` : ""}`
      );
    }
    const options = extractOptions(p);
    if (options.length > 0 && act) {
      const row = options
        .slice(0, 6)
        .map((o) =>
          makeCallbackBtn(
            `${selected === o.value ? "● " : ""}${o.label}`,
            { actionId: act.actionId, value: o.value },
            acc,
            ctx,
            node
          )
        );
      // Wrap at 3 buttons per row for mobile ergonomics
      for (let i = 0; i < row.length; i += 3) {
        acc.keyboard.push(row.slice(i, i + 3));
      }
    }
    if (node.type === "Tabs") {
      for (const c of node.children.filter((ch) => !ch.slot || !selected || ch.slot === selected)) {
        compileTelegramNode(c, ctx, acc, false);
      }
    }
    return;
  }

  if (node.type === "Switch" || node.type === "Checkbox") {
    const label = asOptionalString(p.label) ?? node.elementKey;
    const checked = p.checked === true;
    const binding = ctx.registerControlBinding(node, "checked", label);
    const act = ctx.registerAction(node, "change", {
      label,
      bindStatePath: binding?.statePath,
    });
    acc.lines.push(`${checked ? "☑" : "☐"} <b>${escapeTelegramHtml(label)}</b>`);
    if (act) {
      acc.keyboard.push([
        makeCallbackBtn(
          `${checked ? "Disable" : "Enable"} ${label}`,
          { actionId: act.actionId, value: checked ? "false" : "true" },
          acc,
          ctx,
          node
        ),
      ]);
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
    ctx.registerControlBinding(node, "value", label);
    const val = asOptionalString(p.value) ?? asOptionalString(p.placeholder) ?? "—";
    const err = ctx.getFieldError(node);
    acc.lines.push(
      `<b>${escapeTelegramHtml(label)}</b>: <code>${escapeTelegramHtml(val)}</code>${err ? ` <i>(⚠ ${escapeTelegramHtml(err)})</i>` : ""}`
    );
    return;
  }

  if (node.type === "KpiCard") {
    const label = asOptionalString(p.label) ?? asOptionalString(p.title) ?? "KPI";
    const val = `${asString(p.prefix)}${asString(p.value, "—")}${asString(p.suffix)}`;
    const delta = asOptionalString(p.delta);
    acc.lines.push(
      `• <b>${escapeTelegramHtml(label)}</b>: <code>${escapeTelegramHtml(val)}</code>${delta ? ` (${escapeTelegramHtml(delta)})` : ""}`
    );
    return;
  }

  if (node.type === "DataTable" || node.type === "VirtualDataGrid") {
    const extracted = extractTableData(p);
    if (extracted.columns.length === 0) return;
    const header = extracted.columns.map((c) => c.label).join(" | ");
    const rows = extracted.rows.slice(0, 15).map((r) => r.join(" | "));
    acc.lines.push(`<pre>${escapeTelegramHtml([header, ...rows].join("\n"))}</pre>`);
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
    if (title) acc.lines.push(`<b>${escapeTelegramHtml(title)}</b>`);
    acc.lines.push(`<pre>${escapeTelegramHtml(body)}</pre>`);
    return;
  }

  if (node.type === "Timeline") {
    const items = Array.isArray(p.items) ? p.items.filter(isPlainObject) : [];
    for (const item of items) {
      const time = asOptionalString(item.time);
      const detail = asOptionalString(item.detail);
      acc.lines.push(
        `• <b>${escapeTelegramHtml(asString(item.title))}</b>${time ? ` <i>(${escapeTelegramHtml(time)})</i>` : ""}${detail ? ` — ${escapeTelegramHtml(detail)}` : ""}`
      );
    }
    return;
  }

  if (TONE_CHART_COMPONENT_TYPES.has(node.type)) {
    if (node.type === "ChartCard" && node.children.length > 0) {
      if (asOptionalString(p.title))
        acc.lines.push(`<b>${escapeTelegramHtml(asOptionalString(p.title)!)}</b>`);
      for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
      return;
    }
    const summary = ctx.registerChart(node);
    if (summary.title) acc.lines.push(`<b>${escapeTelegramHtml(summary.title)}</b>`);
    acc.lines.push(
      summary.asciiBars
        ? `<pre>${escapeTelegramHtml(summary.asciiBars)}</pre>`
        : escapeTelegramHtml(summary.summaryText)
    );
    return;
  }

  if (node.type === "ApprovalCard") {
    const title = asOptionalString(p.title) ?? "Approval Required";
    const risk = asOptionalString(p.riskLevel) ?? "high";
    const params = Array.isArray(p.parameters) ? p.parameters.filter(isPlainObject) : [];
    acc.lines.push(
      `🛡 <b>${escapeTelegramHtml(title)}</b> (<code>${escapeTelegramHtml(risk)}</code>)`
    );
    for (const param of params) {
      acc.lines.push(
        `• <b>${escapeTelegramHtml(asString(param.key))}</b>: <code>${escapeTelegramHtml(asString(param.value))}</code>`
      );
    }
    const row: TelegramInlineKeyboardButton[] = [];
    const approveAct = ctx.registerAction(node, "approve", {
      label: asOptionalString(p.approveLabel) ?? "Approve",
    });
    const rejectAct = ctx.registerAction(node, "reject", {
      label: asOptionalString(p.rejectLabel) ?? "Reject",
    });
    if (approveAct) {
      row.push(
        makeCallbackBtn(
          `✅ ${asOptionalString(p.approveLabel) ?? "Approve"}`,
          { actionId: approveAct.actionId, value: "approve" },
          acc,
          ctx,
          node
        )
      );
    }
    if (rejectAct) {
      row.push(
        makeCallbackBtn(
          `✖ ${asOptionalString(p.rejectLabel) ?? "Reject"}`,
          { actionId: rejectAct.actionId, value: "reject" },
          acc,
          ctx,
          node
        )
      );
    }
    if (row.length > 0) acc.keyboard.push(row);
    return;
  }

  if (node.type === "Breadcrumb" || node.type === "SourcesBar") {
    const items = Array.isArray(p.items) ? p.items : Array.isArray(p.sources) ? p.sources : [];
    const parts = items.filter(isPlainObject).map((item, idx) => {
      const lbl = escapeTelegramHtml(
        asOptionalString(item.label) ?? asOptionalString(item.title) ?? `Link ${idx + 1}`
      );
      const href = ctx.safeUrl(item.href ?? item.url, node);
      return href ? `<a href="${escapeTelegramHtml(href)}">${lbl}</a>` : lbl;
    });
    if (parts.length > 0) acc.lines.push(parts.join(" · "));
    return;
  }

  const title =
    asOptionalString(p.title) ?? asOptionalString(p.trigger) ?? asOptionalString(p.toolName);
  const detail =
    asOptionalString(p.description) ?? asOptionalString(p.message) ?? asOptionalString(p.content);
  if (title) acc.lines.push(`<b>${escapeTelegramHtml(title)}</b>`);
  if (detail) acc.lines.push(escapeTelegramHtml(detail));
  for (const c of node.children) compileTelegramNode(c, ctx, acc, false);
}

function buildTelegramButton(
  node: ToneResolvedNode,
  ctx: ToneChannelWalkContext,
  acc: TelegramAcc
): TelegramInlineKeyboardButton | null {
  const p = node.props;
  const label = asString(p.label, "Action");
  const act = ctx.registerAction(node, "press", { label });
  const safeHref = ctx.safeUrl(p.href ?? p.url, node);
  if (!act && safeHref) {
    return { text: truncateText(label, 64), url: safeHref };
  }
  return makeCallbackBtn(
    label,
    { actionId: act?.actionId ?? `btn_${node.elementKey}` },
    acc,
    ctx,
    node
  );
}

// ── Public Compiler, Validator & Prompt ──────────────────────────────────────

export function compileToTelegramMessage(
  spec: ToneSpec,
  options?: TelegramCompileOptions
): ToneChannelCompileResult<TelegramMessagePayload> {
  return walkToneSpecForChannel("telegram", spec, options, (root, ctx) => {
    const header = extractCardHeader(root, options);
    const registry = options?.callbackRegistry ?? createTelegramCallbackRegistry();
    const acc: TelegramAcc = {
      lines: [
        `<b>${escapeTelegramHtml(header.title)}</b>`,
        ...(header.subtitle ? [`<i>${escapeTelegramHtml(header.subtitle)}</i>`] : []),
      ],
      keyboard: [],
      registry,
    };

    if (root) {
      compileTelegramNode(root, ctx, acc, root.type === "Card");
    }

    const joined = acc.lines.join("\n");
    if (joined.length > TELEGRAM_MAX_TEXT_CHARS) {
      ctx.warn({
        code: "TRUNCATED_LIST",
        message: `Telegram message text truncated from ${joined.length} to ${TELEGRAM_MAX_TEXT_CHARS} chars.`,
      });
    }
    const text = truncateText(joined, TELEGRAM_MAX_TEXT_CHARS);

    return {
      parse_mode: "HTML",
      text,
      disable_web_page_preview: true,
      ...(acc.keyboard.length > 0 ? { reply_markup: { inline_keyboard: acc.keyboard } } : {}),
      callbackRegistry: registry.entries(),
    };
  });
}

export function validateTelegramPayload(
  payload: TelegramMessagePayload
): ToneChannelValidationResult {
  const issues: ToneChannelValidationIssue[] = [];
  if (!payload || payload.parse_mode !== "HTML") {
    issues.push({
      code: "INVALID_PARSE_MODE",
      path: "/parse_mode",
      message: 'Telegram Rich Message requires `parse_mode: "HTML"`.',
      severity: "error",
    });
  }
  if (!payload?.text || payload.text.length === 0) {
    issues.push({
      code: "EMPTY_TEXT",
      path: "/text",
      message: "Telegram message text must not be empty.",
      severity: "error",
    });
  } else if (payload.text.length > TELEGRAM_MAX_TEXT_CHARS) {
    issues.push({
      code: "TEXT_TOO_LONG",
      path: "/text",
      message: `Telegram message exceeds ${TELEGRAM_MAX_TEXT_CHARS} characters (${payload.text.length}).`,
      severity: "error",
    });
  }

  const rows = payload?.reply_markup?.inline_keyboard ?? [];
  rows.forEach((row, ri) => {
    row.forEach((btn, bi) => {
      if (btn.callback_data !== undefined) {
        const bytes = utf8ByteLength(btn.callback_data);
        if (bytes === 0 || bytes > TELEGRAM_MAX_CALLBACK_DATA_BYTES) {
          issues.push({
            code: "CALLBACK_DATA_TOO_LARGE",
            path: `/reply_markup/inline_keyboard/${ri}/${bi}/callback_data`,
            message: `Telegram callback_data must be 1..${TELEGRAM_MAX_CALLBACK_DATA_BYTES} UTF-8 bytes (got ${bytes}).`,
            severity: "error",
          });
        }
      }
      if (btn.url !== undefined && !isSafeCatalogUrl(btn.url)) {
        issues.push({
          code: "UNSAFE_URL",
          path: `/reply_markup/inline_keyboard/${ri}/${bi}/url`,
          message: `Unsafe URL blocked in Telegram inline button: "${btn.url}".`,
          severity: "error",
        });
      }
    });
  });

  return {
    valid: issues.every((i) => i.severity !== "error"),
    channel: "telegram",
    issues,
  };
}

export function telegramPrompt(options?: ToneChannelPromptOptions): string {
  return buildChannelPrompt(
    {
      channel: "telegram",
      title: "Telegram Bot Rich Message + Inline Keyboard",
      nativePrimitives: ["HTML formatting", "blockquote", "pre/code", "inline_keyboard"],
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
        "CodeBlock",
        "DiffViewer",
        "Timeline",
        "ApprovalCard",
        "SourcesBar",
      ],
      constraints: [
        "Keep message length concise (<= 4096 chars total) and prefer short button labels (<= 3 per row).",
        "Keep element keys short so `callback_data` stays stateless within Telegram's 64-byte UTF-8 cap (longer payloads automatically hash via callbackRegistry).",
        "Never emit raw HTML in text props — the compiler strictly escapes all content for Telegram HTML mode.",
      ],
    },
    options
  );
}

export const telegramChannelCompiler: ToneChannelCompiler<
  TelegramMessagePayload,
  TelegramCompileOptions
> = {
  id: "telegram",
  name: "Telegram Bot Rich Message + Inline Keyboard",
  compile: compileToTelegramMessage,
  validate: validateTelegramPayload,
  prompt: telegramPrompt,
};
