/* ==========================================================================
 * Tone UI Skill CLI — Interactive Steps & Playwright-Compatible Selector Engine
 *
 * Pure-string browser helpers (immune to esbuild minification renaming!):
 *   - Supports 11 actions + 3 aliases: click, hover, dblclick/doubleclick, drag,
 *     type, fill, select, waitfor, key/press, scroll, wait/sleep
 *   - Supports CSS, text=..., :has-text(...), :text-is(...), >> nth=k, auto-quoted
 *     numeric attribute selectors [data-id=0842]
 *   - High-precision diagnostics: hiddenReason(), blocker/disabled warnings,
 *     iframe & open shadowRoot counters, Levenshtein text suggestions
 * ========================================================================== */

import process from "node:process";
import { type CdpPageSession, sleep } from "./cdp-client.ts";
import { findClosestChoice, levenshteinDistance, safeFileStem } from "./workspace.ts";

export type StepAction =
  | "click"
  | "hover"
  | "dblclick"
  | "drag"
  | "type"
  | "fill"
  | "select"
  | "waitfor"
  | "key"
  | "scroll"
  | "wait";

export interface ParsedSelector {
  kind: "css" | "text" | "has-text";
  value: string;
  css?: string;
}

export interface ParsedStep {
  action: StepAction;
  raw: string;
  selector?: ParsedSelector;
  params: {
    dx?: number;
    dy?: number;
    text?: string;
    value?: string;
    ms?: number;
    key?: string;
    modifiers?: string[];
  };
}

export interface StepGroup {
  name: string | null;
  reportName: string;
  id: string;
  steps: ParsedStep[];
}

export interface LocatedElement {
  x: number;
  y: number;
  warnings: string[];
}

const ACTIONS: readonly StepAction[] = [
  "click",
  "hover",
  "dblclick",
  "drag",
  "type",
  "fill",
  "select",
  "waitfor",
  "key",
  "scroll",
  "wait",
];

const ALIASES: Readonly<Record<string, StepAction>> = {
  doubleclick: "dblclick",
  press: "key",
  sleep: "wait",
};

const VALID_MODIFIERS = new Set(["Alt", "Control", "Meta", "Shift", "ControlOrMeta"]);

export const CDP_VIRTUAL_KEY_CODES: Readonly<Record<string, number>> = {
  ArrowUp: 38,
  ArrowDown: 40,
  ArrowLeft: 37,
  ArrowRight: 39,
  Enter: 13,
  Escape: 27,
  Tab: 9,
  " ": 32,
  Space: 32,
  Home: 36,
  End: 35,
  PageUp: 33,
  PageDown: 34,
  Backspace: 8,
  Delete: 46,
};

const KEYS = CDP_VIRTUAL_KEY_CODES;

function unquote(text: string): string {
  return /^(["'])[\s\S]*\1$/.test(text) ? text.slice(1, -1).replace(/\\(["'\\])/g, "$1") : text;
}

/**
 * Splits a steps/mark string by `;` (or whitespace when `words=true`) only outside
 * quoted strings and selector brackets/parentheses.
 */
export function splitOutside(text: string, words = false): string[] {
  const parts: string[] = [];
  let start = 0;
  let quote: string | null = null;
  let outerQuote: string | null = null;
  const stack: string[] = [];

  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (c === "\\") {
      i++;
      continue;
    }
    if (outerQuote) {
      if (!quote && stack.length === 0 && c === outerQuote) {
        outerQuote = null;
        continue;
      }
      if (quote) {
        if (c === quote) quote = null;
        continue;
      }
      if (c === "[" || c === "(") {
        stack.push(c);
        continue;
      }
      if (c === "]" || c === ")") {
        stack.pop();
        continue;
      }
      if (stack.length > 0 && (c === '"' || c === "'")) {
        quote = c;
      }
      continue;
    }
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }

    const quoteStarts = (c === '"' || c === "'") && (i === 0 || /[\s=(]/.test(text[i - 1]!));
    const prefix = text.slice(start, i).trim();
    const selectorQuote = words
      ? parts.length === 0 && !prefix
      : /^(?:click|hover|dblclick|doubleclick|drag|type|fill|select|waitfor)$/.test(prefix) ||
        /^(?:\d+\s*=\s*)?$/.test(prefix);

    if (quoteStarts) {
      if (selectorQuote) outerQuote = c;
      else quote = c;
      continue;
    }
    if (c === "[" || c === "(") {
      stack.push(c);
    } else if (c === "]" || c === ")") {
      if (stack.pop() !== (c === "]" ? "[" : "(")) {
        throw new Error(`Unmatched bracket in "${text}"; e.g. click [aria-label="Save"]`);
      }
    } else if (stack.length === 0 && (words ? /\s/.test(c) : c === ";")) {
      const slice = text.slice(start, i).trim();
      if (slice) parts.push(slice);
      start = i + 1;
    }
  }

  if (quote || outerQuote || stack.length > 0) {
    throw new Error(`Unclosed quote or bracket in "${text}"; e.g. click [aria-label="Save"]`);
  }
  const rest = text.slice(start).trim();
  if (rest) parts.push(rest);
  return parts;
}

export function parseSelector(source: string): ParsedSelector {
  const value = unquote(source.trim());
  if (!value) {
    throw new Error(`Missing selector in "${source}"; e.g. click .open`);
  }
  if (value.startsWith("text=")) {
    return { kind: "text", value: unquote(value.slice(5).trim()) };
  }
  const match = /^(.*):has-text\(\s*(["'])([\s\S]*)\2\s*\)$/.exec(value);
  if (match) {
    return {
      kind: "has-text",
      css: match[1]!.trim() || "*",
      value: unquote(match[2]! + match[3]! + match[2]!),
    };
  }
  return { kind: "css", value };
}

export function parseSteps(inputText: string): StepGroup {
  let text = inputText;
  let name: string | null = null;
  let quote: string | null = null;
  const stack: string[] = [];
  let split: { prefix: string; rest: string } | null = null;
  const allActionTokens = [...ACTIONS, ...Object.keys(ALIASES)];

  for (let i = 0; i < text.length; i++) {
    const c = text[i]!;
    if (c === "\\") {
      i++;
      continue;
    }
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'") {
      quote = c;
      continue;
    }
    if (c === "[" || c === "(") {
      stack.push(c);
      continue;
    }
    if (c === "]" || c === ")") {
      stack.pop();
      continue;
    }
    if (stack.length > 0 || c !== ":" || !/\s/.test(text[i + 1] ?? "")) continue;
    const prefix = text.slice(0, i).trim();
    const rest = text.slice(i + 1).trimStart();
    const first = /^(\S+)/.exec(rest)?.[1] ?? "";
    const normalized = ALIASES[first] ?? first.replace(/^(wait|sleep)\d[\s\S]*$/, "$1");
    if (
      prefix &&
      ((ACTIONS as readonly string[]).includes(normalized) ||
        allActionTokens.some((tok) => levenshteinDistance(first, tok) <= 2))
    ) {
      split = { prefix, rest };
      break;
    }
  }

  if (split) {
    name = split.prefix;
    text = split.rest;
  }

  const steps: ParsedStep[] = splitOutside(text).map((raw, idx) => {
    const match = /^(\S+)(?:\s+([\s\S]*))?$/.exec(raw);
    const rawCmd = match?.[1] ?? "";
    let tail = match?.[2] ?? "";
    let actionCandidate: string = ALIASES[rawCmd] ?? rawCmd;
    if (/^(?:wait|sleep)\d/.test(actionCandidate)) {
      tail = actionCandidate.replace(/^(?:wait|sleep)/, "");
      actionCandidate = "wait";
    }
    if (!(ACTIONS as readonly string[]).includes(actionCandidate)) {
      const suggestion = findClosestChoice(actionCandidate, allActionTokens);
      throw new Error(
        `Step ${idx + 1}: unknown action "${raw}"${suggestion ? ` (did you mean "${suggestion}"?)` : ""}. Valid actions: ${ACTIONS.join(", ")}`
      );
    }
    const action = actionCandidate as StepAction;
    const bad = (example: string): never => {
      throw new Error(`Step ${idx + 1}: invalid parameters in "${raw}"; e.g. ${example}`);
    };

    const step: ParsedStep = { action, raw, params: {} };
    if (action === "click" || action === "hover" || action === "dblclick" || action === "waitfor") {
      if (!tail) bad(`${action} .open`);
      step.selector = parseSelector(tail);
    } else if (action === "drag") {
      const m =
        /^([\s\S]+?)\s+([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s+([+-]?(?:\d+(?:\.\d*)?|\.\d+))$/.exec(tail);
      if (!m) bad("drag .card 240 0");
      step.selector = parseSelector(m![1]!);
      step.params = { dx: Number(m![2]), dy: Number(m![3]) };
    } else if (action === "type" || action === "fill" || action === "select") {
      const tokens = splitOutside(tail, true);
      if (tokens.length < 2) bad(`${action} #field "hello world"`);
      step.selector = parseSelector(tokens[0]!);
      const argValue = unquote(tail.slice(tokens[0]!.length).trim());
      step.params = action === "select" ? { value: argValue } : { text: argValue };
    } else if (action === "wait") {
      const m = /^(\d+(?:\.\d+)?)(ms|s)?$/.exec(tail);
      if (!m) bad("wait 450ms");
      step.params = { ms: Number(m![1]) * (m![2] === "s" ? 1_000 : 1) };
    } else if (action === "scroll") {
      if (!tail || !Number.isFinite(Number(tail))) bad("scroll 400");
      step.params = { dy: Number(tail) };
    } else {
      const keys = unquote(tail).split("+");
      const mods = keys.slice(0, -1);
      const lastKey = keys.at(-1);
      if (!tail || /\s/.test(tail) || mods.some((k) => !VALID_MODIFIERS.has(k)) || !lastKey) {
        bad("key ControlOrMeta+A");
      }
      step.params = { key: lastKey!, modifiers: mods };
    }
    return step;
  });

  return { name, reportName: name ?? "", id: name ? safeFileStem(name, "group") : "", steps };
}

export function assignUniqueGroupIds(groups: StepGroup[]): StepGroup[] {
  const names = groups.map((g, i) => g.name || (groups.length > 1 ? String(i + 1) : ""));
  if (new Set(names).size !== names.length) {
    throw new Error(
      `Duplicate step group names: ${names.join(", ")}. Give each --steps group a unique prefix.`
    );
  }
  const used = new Set<string>();
  return groups.map((group, idx) => {
    const reportName = names[idx]!;
    if (!reportName) return { ...group, reportName: "", id: "" };
    const base = safeFileStem(reportName, "group");
    let stem = base;
    let n = 2;
    while (used.has(stem.toLowerCase())) {
      stem = `${base}-${n++}`;
    }
    used.add(stem.toLowerCase());
    return { ...group, reportName, id: stem };
  });
}

/**
 * Self-contained browser-side selector + visibility diagnostics bundle.
 * Written as raw JS source so esbuild minification never renames internal helpers.
 */
export const BROWSER_FINDER_BUNDLE = `(() => {
  function hiddenReason(el) {
    const describe = (e) => e.tagName.toLowerCase() + (e.id ? "#" + e.id : "");
    for (let e = el; e; e = e.parentElement) {
      const style = getComputedStyle(e);
      const owner = e === el ? "" : "hidden by ancestor " + describe(e) + ": ";
      if (style.display === "none") return owner + "display:none";
      if (e === el && (style.visibility === "hidden" || style.visibility === "collapse")) {
        let visOwner = e;
        while (visOwner.parentElement && getComputedStyle(visOwner.parentElement).visibility === style.visibility) {
          visOwner = visOwner.parentElement;
        }
        return (visOwner === el ? "" : "hidden by ancestor " + describe(visOwner) + ": ") + "visibility:" + style.visibility;
      }
      if (Number(style.opacity) === 0) return owner + "opacity:0";
      if (style.contentVisibility === "hidden") return owner + "content-visibility:hidden";
      if (e !== el && e.tagName === "DETAILS" && !e.open && !e.querySelector(":scope > summary")?.contains(el)) {
        return "hidden by ancestor " + describe(e) + ": closed <details>";
      }
    }
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return "zero size (" + r.width + "x" + r.height + "px)";
    if (typeof el.checkVisibility === "function" && !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) {
      return "hidden by browser layout or ancestor";
    }
    return null;
  }

  function compatibleSelector(selector) {
    if (selector.kind === "text") return selector;
    const source = selector.kind === "has-text" ? selector.css : selector.value;
    const received = selector.kind === "has-text" ? selector.css + ":has-text(" + JSON.stringify(selector.value) + ")" : source;
    const filters = [];
    const legacyText = selector.kind === "has-text" ? selector.value : null;
    let css = "";
    let nth;
    let depth = 0;

    const unsupported = () => {
      const val = (filters[0] && filters[0].value) ?? legacyText ?? "Save";
      const err = new Error("Unsupported selector syntax: " + received);
      err.selectorExample = filters.length || legacyText !== null
        ? "text=" + JSON.stringify(val)
        : ((!depth && css.trim()) || ".item") + " >> nth=1";
      throw err;
    };

    const quotedEnd = (start) => {
      for (let i = start + 1; i < source.length; i++) {
        if (source[i] === "\\\\") { i++; continue; }
        if (source[i] === source[start]) return i;
      }
      unsupported();
    };

    for (let i = 0; i < source.length;) {
      const c = source[i];
      if (c === "\\\\") { css += source.slice(i, i + 2); i += 2; continue; }
      if (c === '"' || c === "'") { const end = quotedEnd(i); css += source.slice(i, end + 1); i = end + 1; continue; }
      if (c === "[") {
        let end = i + 1;
        for (; end < source.length && source[end] !== "]"; end++) {
          if (source[end] === "\\\\") end++;
          else if (source[end] === '"' || source[end] === "'") end = quotedEnd(end);
        }
        const attr = source.slice(i, end + 1);
        css += attr.replace(
          /^(\\[\\s*[^\\s~|^$*!=\\]]+\\s*[~|^$*]?=\\s*)(\\d[^\\s"'\\\\\\[\\]]*)(\\s*(?:[is]\\s*)?\\])$/,
          (_, prefix, value, suffix) => prefix + JSON.stringify(value) + suffix
        );
        i = end + 1;
        continue;
      }
      if (source.startsWith(">>", i)) {
        if (depth || legacyText !== null) unsupported();
        const m = /^>>\\s*nth\\s*=\\s*(-?\\d+)\\s*$/.exec(source.slice(i));
        if (!m || !Number.isSafeInteger(Number(m[1]))) unsupported();
        nth = Number(m[1]);
        break;
      }
      const pseudo = /^:(has-text|text-is)\\(/.exec(source.slice(i));
      if (pseudo) {
        let end = i + pseudo[0].length;
        const start = end;
        for (; end < source.length && source[end] !== ")"; end++) {
          if (source[end] === "\\\\") end++;
          else if (source[end] === '"' || source[end] === "'") end = quotedEnd(end);
          else if (source[end] === "(") unsupported();
        }
        if (end >= source.length) unsupported();
        const argument = source.slice(start, end).trim();
        const quoted = /^("|')[\\s\\S]*\\1$/.test(argument);
        if (!quoted && /["']/.test(argument)) unsupported();
        const val = quoted ? argument.slice(1, -1).replace(/\\\\(["'\\\\])/g, "$1") : argument;
        filters.push({ exact: pseudo[1] === "text-is", value: val });
        if (depth) unsupported();
        i = end + 1;
        continue;
      }
      if (filters.length && depth === 0 && /[\\s>+~,]/.test(c) && source.slice(i).trim() && !source.slice(i).trimStart().startsWith(">>")) {
        unsupported();
      }
      if (c === "(") depth++;
      if (c === ")") depth--;
      css += c;
      i++;
    }
    if (legacyText !== null) filters.push({ exact: false, value: legacyText });
    if (!filters.length) return { kind: "css", value: css.trim(), ...(nth === undefined ? {} : { nth }) };
    return { kind: "filtered-text", css: css.trim() || "*", value: filters[0].value, filters, ...(nth === undefined ? {} : { nth }) };
  }

  function findElements(rawSelector, includeHidden = false) {
    const selector = compatibleSelector(rawSelector);
    const getText = (el) =>
      (includeHidden && hiddenReason(el)
        ? el.textContent
        : typeof el.innerText === "string"
          ? el.innerText
          : el.textContent || ""
      ).trim().replace(/\\s+/g, " ");
    let all = [...document.querySelectorAll(selector.kind === "css" ? selector.value : selector.css || "*")];
    if (selector.kind === "filtered-text") {
      all = all.filter((el) =>
        !el.closest("script,style,template,noscript,head") &&
        selector.filters.every((f) => {
          const wanted = f.value.trim().replace(/\\s+/g, " ");
          return f.exact ? getText(el) === wanted : getText(el).includes(wanted);
        })
      );
      if (selector.css === "*") {
        all.sort((a, b) => {
          const depth = (el) => { let n = 0; for (; el; el = el.parentElement) n++; return n; };
          return depth(b) - depth(a);
        });
      }
    }
    if (selector.nth !== undefined) {
      const idx = selector.nth < 0 ? all.length + selector.nth : selector.nth;
      all = idx >= 0 && idx < all.length ? [all[idx]] : [];
    }
    const visible = all.filter((el) => !hiddenReason(el));
    if (selector.kind === "css" || selector.kind === "filtered-text") {
      return includeHidden ? all : visible;
    }
    const wanted = selector.value.trim().replace(/\\s+/g, " ");
    const matchPool = (pool) => {
      const cleanPool = pool.filter((el) => !el.closest("script,style,template,noscript,head"));
      let found = cleanPool.filter((el) => getText(el) === wanted);
      if (!found.length) found = cleanPool.filter((el) => getText(el).includes(wanted));
      const depth = (el) => { let n = 0; for (; el; el = el.parentElement) n++; return n; };
      const interactiveSel = "button,a,[role=button],input,label,summary,[tabindex]";
      found.sort((a, b) => depth(b) - depth(a) || Number(b.matches(interactiveSel)) - Number(a.matches(interactiveSel)));
      return found;
    };
    return includeHidden ? matchPool(all) : matchPool(visible).slice(0, 1);
  }

  return { findElements, hiddenReason };
})()`;

interface LocateRawResult {
  x?: number;
  y?: number;
  warnings?: string[];
  invalid?: boolean;
  detail?: string;
  selectorExample?: string;
  missing?: boolean;
  count?: number;
  reasons?: string[];
  hints?: string[];
  suggestion?: string;
  opener?: string | null;
  iframes?: number;
  shadowRoots?: number;
}

export async function locateElement(
  session: CdpPageSession,
  selector: ParsedSelector,
  context: string,
  options: { scroll?: boolean; action?: string } = {}
): Promise<LocatedElement> {
  const scroll = options.scroll ?? true;
  const action = options.action ?? "click";
  const checkBlocker =
    scroll && (action === "click" || action === "dblclick" || action === "hover");

  const result = await session.evaluate<LocateRawResult>(`((selector) => {
    const { findElements: find, hiddenReason: reason } = ${BROWSER_FINDER_BUNDLE};
    let found, usable;
    try {
      found = find(selector, true);
      usable = find(selector, false);
    } catch (error) {
      return { invalid: true, detail: error.message, selectorExample: error.selectorExample };
    }
    const el = usable[0];
    if (el) {
      let r = el.getBoundingClientRect();
      if (${scroll} && (r.bottom <= 0 || r.right <= 0 || r.top >= innerHeight || r.left >= innerWidth)) {
        el.scrollIntoView({ block: "center", inline: "center" });
        r = el.getBoundingClientRect();
      }
      const x = Math.max(1, Math.min(innerWidth - 1, r.left + r.width / 2));
      const y = Math.max(1, Math.min(innerHeight - 1, r.top + r.height / 2));
      const warnings = [];
      if (${checkBlocker}) {
        const identify = (node) => {
          const tag = node.localName;
          if (node.id) return tag + "#" + node.id;
          const cls = [...node.classList].slice(0, 2).map((c) => "." + c).join("");
          return tag + cls;
        };
        const top = document.elementFromPoint(x, y);
        if (top && top !== el && !el.contains(top)) {
          warnings.push("center blocked by " + identify(top) + " (action still dispatched)");
        }
        const disabled = [];
        if (el.hasAttribute("disabled") || el.matches(":disabled")) disabled.push("disabled");
        if (el.getAttribute("aria-disabled")?.toLowerCase() === "true") disabled.push('aria-disabled="true"');
        if (getComputedStyle(el).pointerEvents === "none") disabled.push("pointer-events:none");
        if (disabled.length) {
          warnings.push("target is disabled (" + disabled.join(", ") + "; action still dispatched)");
        }
      }
      return { x, y, warnings };
    }

    const hints = [];
    const suggestions = [];
    if (selector.kind !== "css") {
      const dist = (a, b) => {
        let row = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 0; i < a.length; i++) {
          const next = [i + 1];
          for (let j = 0; j < b.length; j++) next.push(Math.min(next[j] + 1, row[j + 1] + 1, row[j] + (a[i] !== b[j] ? 1 : 0)));
          row = next;
        }
        return row[b.length];
      };
      const texts = [...new Set(
        [...document.querySelectorAll("body *")]
          .filter((e) => !reason(e))
          .map((e) => (typeof e.innerText === "string" ? e.innerText : e.textContent || "").trim().replace(/\\s+/g, " "))
          .filter((t) => t && t.length < 120)
      )];
      const wanted = selector.value.trim().replace(/\\s+/g, " ");
      texts.sort((a, b) => Number(b.includes(wanted) || wanted.includes(b)) - Number(a.includes(wanted) || wanted.includes(a)) || dist(a, wanted) - dist(b, wanted));
      hints.push(...texts.slice(0, 4).map((t) => "visible text " + JSON.stringify(t)));
      suggestions.push(...texts.slice(0, 4).map((t) => "text=" + JSON.stringify(t)));
    }
    const closed = found[0]?.closest("details:not([open])");
    const summary = closed?.querySelector(":scope > summary");
    const opener = summary && !reason(summary) ? (closed.id ? "#" + CSS.escape(closed.id) + " > summary" : "details:not([open]) > summary") : null;
    let iframes = 0, shadowRoots = 0;
    if (!found.length) {
      const roots = [document];
      for (let i = 0; i < roots.length; i++) {
        for (const e of roots[i].querySelectorAll("*")) {
          if (e.localName === "iframe") iframes++;
          if (e.shadowRoot) { shadowRoots++; roots.push(e.shadowRoot); }
        }
      }
    }
    return {
      opener,
      missing: !found.length,
      count: found.length,
      reasons: [...new Set(found.map(reason))].slice(0, 5),
      hints: hints.slice(0, 5),
      suggestion: suggestions[0],
      iframes,
      shadowRoots,
    };
  })(${JSON.stringify(selector)})`);

  const source =
    selector.kind === "css"
      ? selector.value
      : selector.kind === "text"
        ? `text=${selector.value}`
        : `${selector.css}:has-text(${JSON.stringify(selector.value)})`;

  if (result.invalid) {
    throw new Error(
      `${context}: invalid selector "${source}" (${result.detail ?? "CSS syntax error"})${result.selectorExample ? `; try ${result.selectorExample}` : ""}`
    );
  }
  if (result.missing) {
    const scope =
      result.iframes || result.shadowRoots
        ? ` (searched main document only; page has ${result.iframes ?? 0} iframe(s) and ${result.shadowRoots ?? 0} open shadow root(s))`
        : "";
    const hintText = result.hints?.length ? `; hints: ${result.hints.join("; ")}` : "";
    throw new Error(`${context}: element not found for ${source}${hintText}${scope}`);
  }
  if (result.count && result.x === undefined) {
    const hintText = result.opener ? `; try click ${result.opener} first` : "";
    throw new Error(
      `${context}: matched ${result.count} element(s) for ${source}, but all are hidden (${(result.reasons ?? []).join("; ")})${hintText}`
    );
  }

  for (const warning of result.warnings ?? []) {
    session.problems.push(`${context}: ${warning}`);
  }

  return {
    x: result.x!,
    y: result.y!,
    warnings: result.warnings ?? [],
  };
}

export async function runSteps(
  session: CdpPageSession,
  steps: readonly ParsedStep[],
  options: { timeoutScale?: number } = {}
): Promise<void> {
  const timeoutScale = Math.max(1, options.timeoutScale ?? 1);
  const mouse = (type: string, x: number, y: number, extra: Record<string, unknown> = {}) =>
    session.send("Input.dispatchMouseEvent", {
      type,
      x,
      y,
      button: "left",
      pointerType: "mouse",
      ...extra,
    });

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i]!;
    const context = `step ${i + 1} (${step.raw})`;
    const prevCtx = session.context;
    session.context = `${prevCtx} / ${context}`;
    try {
      const { action, selector, params } = step;
      if (action === "wait") {
        await sleep(params.ms ?? 0);
        continue;
      }
      if (action === "waitfor") {
        const deadline = Date.now() + 5_000 * timeoutScale;
        while (true) {
          try {
            await locateElement(session, selector!, context, { scroll: false, action });
            break;
          } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            if (
              (!msg.includes("not found") && !msg.includes("all are hidden")) ||
              Date.now() >= deadline
            ) {
              throw error;
            }
            await sleep(100);
          }
        }
        continue;
      }
      if (action === "click" || action === "hover" || action === "dblclick" || action === "drag") {
        const pt = await locateElement(session, selector!, context, { scroll: true, action });
        await mouse("mouseMoved", pt.x, pt.y);
        if (action === "hover") {
          await sleep(200);
          continue;
        }
        await mouse("mousePressed", pt.x, pt.y, { clickCount: 1, buttons: 1 });
        if (action === "drag") {
          const dx = params.dx ?? 0;
          const dy = params.dy ?? 0;
          for (let n = 1; n <= 24; n++) {
            await mouse("mouseMoved", pt.x + (dx * n) / 24, pt.y + (dy * n) / 24, { buttons: 1 });
            await sleep(16);
          }
          await mouse("mouseReleased", pt.x + dx, pt.y + dy, { clickCount: 1 });
        } else {
          await mouse("mouseReleased", pt.x, pt.y, { clickCount: 1 });
          if (action === "dblclick") {
            await mouse("mousePressed", pt.x, pt.y, { clickCount: 2 });
            await mouse("mouseReleased", pt.x, pt.y, { clickCount: 2 });
          }
        }
        await sleep(120);
        continue;
      }
      if (action === "type" || action === "fill" || action === "select") {
        await locateElement(session, selector!, context, { scroll: true, action });
        await session.evaluate(`(() => {
          const { findElements } = ${BROWSER_FINDER_BUNDLE};
          const el = findElements(${JSON.stringify(selector)}, false)[0];
          if (!el) throw new Error(${JSON.stringify(`${context}: target vanished before ${action}`)});
          el.focus();
          ${
            action === "select"
              ? `if (!(el instanceof HTMLSelectElement)) throw new Error(${JSON.stringify(`${context}: select requires a native <select>`)});
                 const wanted = ${JSON.stringify(params.value ?? "")};
                 const opt = [...el.options].find((o) => o.value === wanted) || [...el.options].find((o) => o.textContent.trim() === wanted);
                 if (!opt) throw new Error(${JSON.stringify(`${context}: option not found: ${params.value ?? ""}`)});
                 el.value = opt.value;
                 el.dispatchEvent(new Event("input", { bubbles: true }));
                 el.dispatchEvent(new Event("change", { bubbles: true }));`
              : action === "fill"
                ? `const nextVal = ${JSON.stringify(params.text ?? "")};
                   if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
                     const proto = el instanceof HTMLInputElement ? HTMLInputElement.prototype : HTMLTextAreaElement.prototype;
                     const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
                     if (setter) { setter.call(el, ""); setter.call(el, nextVal); }
                     else el.value = nextVal;
                   } else if (el.isContentEditable) {
                     el.replaceChildren();
                     el.textContent = nextVal;
                     const range = document.createRange();
                     range.selectNodeContents(el);
                     range.collapse(false);
                     const sel = getSelection();
                     sel?.removeAllRanges();
                     sel?.addRange(range);
                   } else {
                     throw new Error(${JSON.stringify(`${context}: fill requires input, textarea, or contenteditable`)});
                   }
                   el.dispatchEvent(new Event("input", { bubbles: true, composed: true }));
                   el.dispatchEvent(new Event("change", { bubbles: true }));`
                : ""
          }
          return true;
        })()`);
        if (action === "type") {
          await session.send("Input.insertText", { text: params.text ?? "" });
        }
        await sleep(120);
        continue;
      }
      if (action === "key") {
        const modMask = (params.modifiers ?? []).reduce((mask, mod) => {
          const bit =
            mod === "Alt"
              ? 1
              : mod === "Control"
                ? 2
                : mod === "Meta"
                  ? 4
                  : mod === "Shift"
                    ? 8
                    : process.platform === "darwin"
                      ? 4
                      : 2;
          return mask | bit;
        }, 0);
        const rawKey = params.key ?? "";
        const key = rawKey === "Space" ? " " : rawKey;
        const vk = KEYS[rawKey] ?? key.toUpperCase().charCodeAt(0);
        const code = /^[a-z]$/i.test(key)
          ? `Key${key.toUpperCase()}`
          : /^\d$/.test(key)
            ? `Digit${key}`
            : rawKey;
        const payload: Record<string, unknown> = {
          key,
          code,
          windowsVirtualKeyCode: vk,
          modifiers: modMask,
        };
        await session.send("Input.dispatchKeyEvent", {
          type: "keyDown",
          ...payload,
          ...(modMask & 4 && key.toLowerCase() === "a" ? { commands: ["selectAll"] } : {}),
        });
        await session.send("Input.dispatchKeyEvent", { type: "keyUp", ...payload });
        await sleep(80);
        continue;
      }
      if (action === "scroll") {
        await session.evaluate(`(window.scrollBy(0, ${params.dy ?? 0}), true)`);
        await sleep(200);
      }
    } finally {
      session.context = prevCtx;
    }
  }
}
