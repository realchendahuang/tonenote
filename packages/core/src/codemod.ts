/* ==========================================================================
 * Tone UI · Deterministic Tailwind-to-Tone Codemod Engine
 *
 * 100% pure TypeScript (zero Node fs, zero React/Vue/Svelte runtime deps).
 * Mechanically migrates repetitive Tailwind default palette, radius, shadow,
 * heavy font-weight, and `transition-all` utilities inside class attributes,
 * class composition calls (`cn`/`clsx`/`twMerge`/`cva`), and CSS `@apply`
 * directives while preserving comments, ignored blocks, non-class code,
 * `dark:*` color overrides, and existing `--tone-*` utilities.
 * ========================================================================== */

export interface ToneCodemodReplacement {
  from: string;
  to: string;
  count: number;
}

export interface ToneCodemodResult {
  code: string;
  changed: boolean;
  replacements: ToneCodemodReplacement[];
}

interface TextSpan {
  start: number;
  end: number;
}

interface UtilityMapping {
  to: string;
  /** Color tokens skip `dark:*` prefixes because Tone semantic tokens auto-adapt to dark mode. */
  isColor: boolean;
}

const EXACT_UTILITY_MAP: ReadonlyMap<string, UtilityMapping> = new Map([
  // Surfaces & neutrals
  ["bg-white", { to: "bg-[var(--tone-bg-surface)]", isColor: true }],
  ["bg-gray-50", { to: "bg-[var(--tone-bg)]", isColor: true }],
  ["bg-slate-50", { to: "bg-[var(--tone-bg)]", isColor: true }],
  ["bg-zinc-50", { to: "bg-[var(--tone-bg)]", isColor: true }],
  ["bg-neutral-50", { to: "bg-[var(--tone-bg)]", isColor: true }],
  ["bg-gray-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-slate-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-zinc-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-neutral-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-gray-200", { to: "bg-[var(--tone-bg-muted)]", isColor: true }],
  ["bg-slate-200", { to: "bg-[var(--tone-bg-muted)]", isColor: true }],
  ["bg-zinc-200", { to: "bg-[var(--tone-bg-muted)]", isColor: true }],
  ["bg-neutral-200", { to: "bg-[var(--tone-bg-muted)]", isColor: true }],

  // AI-slop indigo/violet/purple/blue primaries -> Pure Architectural Neutral primary/accent tokens
  ["bg-indigo-600", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-indigo-500", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-violet-600", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-violet-500", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-purple-600", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-purple-500", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-blue-600", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-blue-500", { to: "bg-[var(--tone-primary)]", isColor: true }],
  ["bg-indigo-700", { to: "bg-[var(--tone-primary-hover)]", isColor: true }],
  ["bg-violet-700", { to: "bg-[var(--tone-primary-hover)]", isColor: true }],
  ["bg-purple-700", { to: "bg-[var(--tone-primary-hover)]", isColor: true }],
  ["bg-blue-700", { to: "bg-[var(--tone-primary-hover)]", isColor: true }],

  ["text-indigo-600", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-indigo-500", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-violet-600", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-violet-500", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-purple-600", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-purple-500", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-blue-600", { to: "text-[var(--tone-accent-ink)]", isColor: true }],
  ["text-blue-500", { to: "text-[var(--tone-accent-ink)]", isColor: true }],

  ["border-indigo-500", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-indigo-600", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-violet-500", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-violet-600", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-purple-500", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-purple-600", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-blue-500", { to: "border-[var(--tone-border-strong)]", isColor: true }],
  ["border-blue-600", { to: "border-[var(--tone-border-strong)]", isColor: true }],

  ["ring-indigo-500", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-indigo-600", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-violet-500", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-violet-600", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-purple-500", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-purple-600", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-blue-500", { to: "ring-[var(--tone-ring)]", isColor: true }],
  ["ring-blue-600", { to: "ring-[var(--tone-ring)]", isColor: true }],

  // Common pastel status boxes -> calm neutral recessed surface (honors P0-05 90/9/1 zero pastel boxes)
  ["bg-green-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-emerald-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-red-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-rose-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-yellow-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-amber-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-blue-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-sky-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-indigo-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-violet-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-purple-50", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-green-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-emerald-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-red-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-rose-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-yellow-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-amber-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-blue-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-sky-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-indigo-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-violet-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],
  ["bg-purple-100", { to: "bg-[var(--tone-bg-subtle)]", isColor: true }],

  // Pastel status borders & inks
  ["border-green-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-emerald-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-red-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-rose-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-yellow-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-amber-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-blue-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-indigo-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-violet-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-purple-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["text-green-600", { to: "text-[var(--tone-success-ink)]", isColor: true }],
  ["text-green-700", { to: "text-[var(--tone-success-ink)]", isColor: true }],
  ["text-emerald-600", { to: "text-[var(--tone-success-ink)]", isColor: true }],
  ["text-emerald-700", { to: "text-[var(--tone-success-ink)]", isColor: true }],
  ["text-red-600", { to: "text-[var(--tone-danger-ink)]", isColor: true }],
  ["text-red-700", { to: "text-[var(--tone-danger-ink)]", isColor: true }],
  ["text-rose-600", { to: "text-[var(--tone-danger-ink)]", isColor: true }],
  ["text-rose-700", { to: "text-[var(--tone-danger-ink)]", isColor: true }],
  ["text-amber-600", { to: "text-[var(--tone-warning-ink)]", isColor: true }],
  ["text-amber-700", { to: "text-[var(--tone-warning-ink)]", isColor: true }],
  ["text-yellow-700", { to: "text-[var(--tone-warning-ink)]", isColor: true }],

  // Ink 4-tier ladder
  ["text-black", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-gray-900", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-gray-950", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-slate-900", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-slate-950", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-zinc-900", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-zinc-950", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-neutral-900", { to: "text-[var(--tone-ink)]", isColor: true }],
  ["text-neutral-950", { to: "text-[var(--tone-ink)]", isColor: true }],

  ["text-gray-600", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-gray-700", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-slate-600", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-slate-700", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-zinc-600", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-zinc-700", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-neutral-600", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],
  ["text-neutral-700", { to: "text-[var(--tone-ink-secondary)]", isColor: true }],

  ["text-gray-400", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-gray-500", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-slate-400", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-slate-500", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-zinc-400", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-zinc-500", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-neutral-400", { to: "text-[var(--tone-ink-muted)]", isColor: true }],
  ["text-neutral-500", { to: "text-[var(--tone-ink-muted)]", isColor: true }],

  // Warm hairlines
  ["border-gray-100", { to: "border-[var(--tone-border-subtle)]", isColor: true }],
  ["border-slate-100", { to: "border-[var(--tone-border-subtle)]", isColor: true }],
  ["border-zinc-100", { to: "border-[var(--tone-border-subtle)]", isColor: true }],
  ["border-neutral-100", { to: "border-[var(--tone-border-subtle)]", isColor: true }],
  ["border-gray-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-gray-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-slate-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-slate-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-zinc-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-zinc-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-neutral-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-neutral-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["divide-gray-200", { to: "divide-[var(--tone-border)]", isColor: true }],
  ["divide-slate-200", { to: "divide-[var(--tone-border)]", isColor: true }],
  ["divide-zinc-200", { to: "divide-[var(--tone-border)]", isColor: true }],
  ["divide-neutral-200", { to: "divide-[var(--tone-border)]", isColor: true }],

  // Geometry (squircle radius tokens)
  ["rounded-xs", { to: "rounded-[var(--tone-radius-sm)]", isColor: false }],
  ["rounded-sm", { to: "rounded-[var(--tone-radius-sm)]", isColor: false }],
  ["rounded-md", { to: "rounded-[var(--tone-radius-sm)]", isColor: false }],
  ["rounded-lg", { to: "rounded-[var(--tone-radius-md)]", isColor: false }],
  ["rounded-xl", { to: "rounded-[var(--tone-radius-lg)]", isColor: false }],
  ["rounded-2xl", { to: "rounded-[var(--tone-radius-xl)]", isColor: false }],
  ["rounded-3xl", { to: "rounded-[var(--tone-radius-xl)]", isColor: false }],
  ["rounded-4xl", { to: "rounded-[var(--tone-radius-xl)]", isColor: false }],

  // Elevation shadows
  ["shadow-xs", { to: "shadow-[var(--tone-shadow-xs)]", isColor: false }],
  ["shadow-sm", { to: "shadow-[var(--tone-shadow-xs)]", isColor: false }],
  ["shadow-md", { to: "shadow-[var(--tone-shadow-card)]", isColor: false }],
  ["shadow-lg", { to: "shadow-[var(--tone-shadow-card)]", isColor: false }],
  ["shadow-xl", { to: "shadow-[var(--tone-shadow-popover)]", isColor: false }],
  ["shadow-2xl", { to: "shadow-[var(--tone-shadow-popover)]", isColor: false }],

  // Weight charter & explicit transitions
  ["font-bold", { to: "font-semibold", isColor: false }],
  ["font-extrabold", { to: "font-semibold", isColor: false }],
  ["font-black", { to: "font-semibold", isColor: false }],
  ["font-[700]", { to: "font-semibold", isColor: false }],
  ["font-[800]", { to: "font-semibold", isColor: false }],
  ["font-[900]", { to: "font-semibold", isColor: false }],
  ["transition-all", { to: "transition-colors", isColor: false }],
]);

const CODEMOD_SUB12_TEXT_RE = /^text-\[(?:length:)?(\d+(?:\.\d+)?|\.\d+)(px|rem)\](\/\S+)?$/i;
const CODEMOD_DIR_RADIUS_RE =
  /^rounded-(t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-(xs|sm|md|lg|xl|2xl|3xl|4xl)$/;
const CODEMOD_PX_RADIUS_RE =
  /^rounded(?:-(t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee))?-\[(\d+(?:\.\d+)?|\.\d+)(px|rem|em)\]$/i;

function mapRadiusScaleToToneVar(scale: string): string {
  switch (scale) {
    case "xs":
    case "sm":
    case "md":
      return "var(--tone-radius-sm)";
    case "lg":
      return "var(--tone-radius-md)";
    case "xl":
      return "var(--tone-radius-lg)";
    default:
      return "var(--tone-radius-xl)";
  }
}

function mapRawLengthToToneRadiusVar(value: number, unit: string): string | null {
  const normalizedUnit = unit.toLowerCase();
  const px = normalizedUnit === "rem" || normalizedUnit === "em" ? value * 16 : value;
  if (!Number.isFinite(px) || px <= 0) return null;
  if (px >= 999) return "var(--tone-radius-pill)";
  if (px <= 7) return "var(--tone-radius-sm)";
  if (px <= 13) return "var(--tone-radius-md)";
  if (px <= 19) return "var(--tone-radius-lg)";
  return "var(--tone-radius-xl)";
}

const CLASS_HELPER_NAMES = new Set(["cn", "clsx", "twMerge", "cva"]);

/**
 * Computes byte-index mask (`1` = ignored/comment, `0` = active code) covering
 * `tone-compliance-ignore` regions and JS/CSS/HTML comments while keeping
 * string literals and unquoted URI schemes (`https://`) unmasked.
 */
function buildIgnoredMask(source: string): Uint8Array {
  const len = source.length;
  const mask = new Uint8Array(len);

  const markRange = (start: number, end: number) => {
    const s = Math.max(0, start);
    const e = Math.min(len, end);
    for (let k = s; k < e; k++) mask[k] = 1;
  };

  // 1. Explicit compliance ignore blocks
  const ignoreBlockRe =
    /\/\*\s*tone-compliance-ignore:start\s*\*\/[\s\S]*?\/\*\s*tone-compliance-ignore:end\s*\*\//g;
  let m: RegExpExecArray | null;
  while ((m = ignoreBlockRe.exec(source)) !== null) {
    markRange(m.index, m.index + m[0].length);
  }

  // 2. Single-line compliance ignore directives (+ the entire next line)
  let lineStart = 0;
  while (lineStart < len) {
    const nl = source.indexOf("\n", lineStart);
    const lineEnd = nl === -1 ? len : nl + 1;
    const lineText = source.slice(lineStart, lineEnd);
    if (/(?:\/\/|\/\*)\s*tone-compliance-ignore-next-line\b/.test(lineText) && lineEnd < len) {
      const nextNl = source.indexOf("\n", lineEnd);
      const nextLineEnd = nextNl === -1 ? len : nextNl + 1;
      markRange(lineEnd, nextLineEnd);
    }
    lineStart = lineEnd;
  }

  // 3. Regular comments (outside string literals)
  let i = 0;
  while (i < len) {
    if (mask[i] === 1) {
      i++;
      continue;
    }
    const ch = source[i]!;
    const next = i + 1 < len ? source[i + 1] : "";

    if (ch === '"' || ch === "'") {
      // Skip English apostrophes in JSX/HTML prose (e.g. `Don't`, `user's`)
      if (ch === "'" && i > 0 && /[A-Za-z0-9]/.test(source[i - 1]!)) {
        i++;
        continue;
      }
      const quote = ch;
      let j = i + 1;
      let closed = false;
      while (j < len) {
        if (source[j] === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (source[j] === "\n") break;
        if (source[j] === quote) {
          closed = true;
          j++;
          break;
        }
        j++;
      }
      i = closed ? j : i + 1;
      continue;
    }

    if (ch === "`") {
      i++;
      while (i < len) {
        if (source[i] === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        if (source[i] === "`") {
          i++;
          break;
        }
        i++;
      }
      continue;
    }

    if (ch === "<" && next === "!" && source.slice(i, i + 4) === "<!--") {
      const end = source.indexOf("-->", i + 4);
      const closeEnd = end === -1 ? len : end + 3;
      markRange(i, closeEnd);
      i = closeEnd;
      continue;
    }

    if (ch === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      const closeEnd = end === -1 ? len : end + 2;
      markRange(i, closeEnd);
      i = closeEnd;
      continue;
    }

    if (ch === "/" && next === "/" && (i === 0 || source[i - 1] !== ":")) {
      const nl = source.indexOf("\n", i + 2);
      const lineEnd = nl === -1 ? len : nl;
      markRange(i, lineEnd);
      i = lineEnd;
      continue;
    }

    i++;
  }

  return mask;
}

/**
 * Collects quoted string literal interiors and static template-literal segments
 * inside a JS/TS expression slice `[start, end)`, skipping comments and ignored bytes.
 */
function collectStringSpansInExpression(
  source: string,
  mask: Uint8Array,
  start: number,
  end: number,
  out: TextSpan[]
): void {
  let i = start;
  while (i < end) {
    if (mask[i] === 1) {
      i++;
      continue;
    }
    const ch = source[i]!;
    if (ch === '"' || ch === "'") {
      const quote = ch;
      const bodyStart = i + 1;
      i++;
      while (i < end) {
        if (source[i] === "\\" && i + 1 < end) {
          i += 2;
          continue;
        }
        if (source[i] === quote) {
          if (i > bodyStart) out.push({ start: bodyStart, end: i });
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (ch === "`") {
      i++;
      let segStart = i;
      while (i < end) {
        if (source[i] === "\\" && i + 1 < end) {
          i += 2;
          continue;
        }
        if (source[i] === "`") {
          if (i > segStart) out.push({ start: segStart, end: i });
          i++;
          break;
        }
        if (source[i] === "$" && i + 1 < end && source[i + 1] === "{") {
          if (i > segStart) out.push({ start: segStart, end: i });
          i += 2;
          const exprStart = i;
          let depth = 1;
          let q: '"' | "'" | "`" | null = null;
          while (i < end && depth > 0) {
            const c = source[i]!;
            if (q) {
              if (c === "\\" && i + 1 < end) {
                i += 2;
                continue;
              }
              if (c === q) q = null;
            } else if (c === '"' || c === "'" || c === "`") {
              q = c;
            } else if (c === "{") {
              depth++;
            } else if (c === "}") {
              depth--;
              if (depth === 0) break;
            }
            i++;
          }
          collectStringSpansInExpression(source, mask, exprStart, i, out);
          if (i < end && source[i] === "}") i++;
          segStart = i;
          continue;
        }
        i++;
      }
      continue;
    }
    i++;
  }
}

/**
 * Collects static class portions and quoted strings inside Svelte `{...}` interpolations
 * within a quoted `class="..."` / `className="..."` attribute interior `[start, end)`.
 */
function collectStaticAttributeSpans(
  source: string,
  mask: Uint8Array,
  start: number,
  end: number,
  out: TextSpan[]
): void {
  let i = start;
  let segStart = start;
  while (i < end) {
    if (source[i] === "\\" && i + 1 < end) {
      i += 2;
      continue;
    }
    if (source[i] === "{") {
      if (i > segStart) out.push({ start: segStart, end: i });
      i++;
      const exprStart = i;
      let depth = 1;
      let q: '"' | "'" | "`" | null = null;
      while (i < end && depth > 0) {
        const c = source[i]!;
        if (q) {
          if (c === "\\" && i + 1 < end) {
            i += 2;
            continue;
          }
          if (c === q) q = null;
        } else if (c === '"' || c === "'" || c === "`") {
          q = c;
        } else if (c === "{") {
          depth++;
        } else if (c === "}") {
          depth--;
          if (depth === 0) break;
        }
        i++;
      }
      collectStringSpansInExpression(source, mask, exprStart, i, out);
      if (i < end && source[i] === "}") i++;
      segStart = i;
      continue;
    }
    i++;
  }
  if (end > segStart) out.push({ start: segStart, end });
}

function findCssApplySpans(source: string, mask: Uint8Array): TextSpan[] {
  const spans: TextSpan[] = [];
  const re = /@apply\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source)) !== null) {
    if (mask[m.index] === 1) continue;
    let i = m.index + m[0].length;
    const bodyStart = i;
    while (i < source.length) {
      if (mask[i] === 1) {
        i++;
        continue;
      }
      const ch = source[i]!;
      if (ch === ";" || ch === "}" || ch === "{") break;
      i++;
    }
    if (i > bodyStart) {
      spans.push({ start: bodyStart, end: i });
    }
  }
  return spans;
}

function findCodeClassSpans(source: string, mask: Uint8Array): TextSpan[] {
  const spans: TextSpan[] = [];
  const len = source.length;

  // 1. HTML / JSX / Vue / Svelte class attributes
  const attrRe = /(?:^|[\s<])(v-bind:class|:class|className|class)\s*=\s*/g;
  let m: RegExpExecArray | null;
  while ((m = attrRe.exec(source)) !== null) {
    const attrName = m[1]!;
    const attrNameStart = m.index + m[0].indexOf(attrName);
    if (mask[attrNameStart] === 1) continue;

    const valStart = m.index + m[0].length;
    if (valStart >= len || mask[valStart] === 1) continue;
    const first = source[valStart]!;

    if (first === '"' || first === "'") {
      let i = valStart + 1;
      while (i < len) {
        if (source[i] === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        if (source[i] === first) break;
        i++;
      }
      if (i > valStart + 1) {
        if (attrName === ":class" || attrName === "v-bind:class") {
          collectStringSpansInExpression(source, mask, valStart + 1, i, spans);
        } else {
          collectStaticAttributeSpans(source, mask, valStart + 1, i, spans);
        }
      }
    } else if (first === "{") {
      let i = valStart + 1;
      let depth = 1;
      let q: '"' | "'" | "`" | null = null;
      while (i < len && depth > 0) {
        if (mask[i] === 1 && !q) {
          i++;
          continue;
        }
        const ch = source[i]!;
        if (q) {
          if (ch === "\\" && i + 1 < len) {
            i += 2;
            continue;
          }
          if (ch === q) q = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          q = ch;
        } else if (ch === "{") {
          depth++;
        } else if (ch === "}") {
          depth--;
          if (depth === 0) break;
        }
        i++;
      }
      collectStringSpansInExpression(source, mask, valStart + 1, i, spans);
    }
  }

  // 2. Class composition helper calls (`cn(...)`, `clsx(...)`, `twMerge(...)`, `cva(...)`)
  let i = 0;
  while (i < len) {
    if (mask[i] === 1) {
      i++;
      continue;
    }
    const ch = source[i]!;
    // Skip top-level string literals so we don't match `cn(` inside ordinary text
    if (ch === '"' || ch === "'") {
      if (ch === "'" && i > 0 && /[A-Za-z0-9]/.test(source[i - 1]!)) {
        i++;
        continue;
      }
      const quote = ch;
      let j = i + 1;
      let closed = false;
      while (j < len) {
        if (source[j] === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (source[j] === "\n") break;
        if (source[j] === quote) {
          closed = true;
          j++;
          break;
        }
        j++;
      }
      i = closed ? j : i + 1;
      continue;
    }
    if (ch === "`") {
      i++;
      while (i < len) {
        if (source[i] === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        if (source[i] === "`") {
          i++;
          break;
        }
        i++;
      }
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      const prev = i > 0 ? source[i - 1]! : "";
      const idStart = i;
      while (i < len && /[A-Za-z0-9_$]/.test(source[i]!)) i++;
      const ident = source.slice(idStart, i);
      if (CLASS_HELPER_NAMES.has(ident) && prev !== "." && !/[A-Za-z0-9_$]/.test(prev)) {
        let j = i;
        while (j < len && /\s/.test(source[j]!)) j++;
        if (source[j] === "(") {
          const argsStart = j + 1;
          j++;
          let depth = 1;
          let q: '"' | "'" | "`" | null = null;
          while (j < len && depth > 0) {
            if (mask[j] === 1 && !q) {
              j++;
              continue;
            }
            const c = source[j]!;
            if (q) {
              if (c === "\\" && j + 1 < len) {
                j += 2;
                continue;
              }
              if (c === q) q = null;
            } else if (c === '"' || c === "'" || c === "`") {
              q = c;
            } else if (c === "(") {
              depth++;
            } else if (c === ")") {
              depth--;
              if (depth === 0) break;
            }
            j++;
          }
          collectStringSpansInExpression(source, mask, argsStart, j, spans);
          i = j + 1;
        }
      }
      continue;
    }
    i++;
  }

  return normalizeNonOverlappingSpans(spans);
}

function normalizeNonOverlappingSpans(rawSpans: TextSpan[]): TextSpan[] {
  if (rawSpans.length <= 1) return rawSpans;
  const sorted = [...rawSpans].sort((a, b) => a.start - b.start || b.end - a.end);
  const merged: TextSpan[] = [];
  for (const span of sorted) {
    if (span.end <= span.start) continue;
    const prev = merged[merged.length - 1];
    if (!prev || span.start >= prev.end) {
      merged.push({ start: span.start, end: span.end });
    } else if (span.end > prev.end) {
      // Clip to avoid overlapping slices
      merged.push({ start: prev.end, end: span.end });
    }
  }
  return merged;
}

/**
 * Splits a Tailwind utility token into `(variantPrefix, baseUtility)` while respecting
 * arbitrary brackets like `data-[state=open]:bg-white` or `bg-[var(--tone-bg)]`.
 */
function splitVariantPrefix(token: string): { prefix: string; base: string; hasDark: boolean } {
  let bracketDepth = 0;
  let lastColon = -1;
  let hasDark = false;
  let segStart = 0;

  for (let i = 0; i < token.length; i++) {
    const ch = token[i]!;
    if (ch === "[") {
      bracketDepth++;
    } else if (ch === "]") {
      if (bracketDepth > 0) bracketDepth--;
    } else if (ch === ":" && bracketDepth === 0) {
      const segment = token.slice(segStart, i);
      if (segment === "dark") hasDark = true;
      lastColon = i;
      segStart = i + 1;
    }
  }

  if (lastColon === -1) {
    return { prefix: "", base: token, hasDark: false };
  }
  return {
    prefix: token.slice(0, lastColon + 1),
    base: token.slice(lastColon + 1),
    hasDark,
  };
}

const CODEMOD_CAPSULE_SIGNAL_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:px-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|gap-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|min-w-(?!0(?=$|[\s"'`,;)]))(?:[0-9.]+|\[[^\]]+\]))(?=$|[\s"'`,;)])/;
const CODEMOD_SQUARE_SIZE_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:size-(?:[0-9.]+|\[[^\]]+\])|aspect-square|tone-corner-round)(?=$|[\s"'`,;)])/;
const CODEMOD_WIDTH_DIM_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*w-([0-9.]+|\[[^\]]+\])(?=$|[\s"'`,;)])/g;
const CODEMOD_HEIGHT_DIM_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*h-([0-9.]+|\[[^\]]+\])(?=$|[\s"'`,;)])/g;
const CODEMOD_STALE_SUPERELLIPSE_135_RE = /\bsuperellipse\(\s*1\.35\s*\)/gi;
const CODEMOD_CODE_STALE_SUPERELLIPSE_135_RE =
  /((?<![A-Za-z0-9_-])(?:corner-shape|cornerShape|--tone-corner-shape(?:-[a-z0-9-]+)?)["']?\s*[:=]\s*["'`]?[^"'`;}\n]*?)(\bsuperellipse\(\s*1\.35\s*\))/gi;

function isNonCircularPillClassSpan(text: string): boolean {
  if (!CODEMOD_CAPSULE_SIGNAL_RE.test(text)) return false;
  if (CODEMOD_SQUARE_SIZE_RE.test(text)) return false;
  const widths = new Set<string>();
  CODEMOD_WIDTH_DIM_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = CODEMOD_WIDTH_DIM_RE.exec(text)) !== null) {
    widths.add(m[1]!);
  }
  if (widths.size > 0) {
    CODEMOD_HEIGHT_DIM_RE.lastIndex = 0;
    while ((m = CODEMOD_HEIGHT_DIM_RE.exec(text)) !== null) {
      if (widths.has(m[1]!)) return false;
    }
  }
  return true;
}

function recordReplacement(
  counts: Map<string, ToneCodemodReplacement>,
  from: string,
  to: string
): void {
  const key = `${from}\0${to}`;
  const existing = counts.get(key);
  if (existing) {
    existing.count += 1;
  } else {
    counts.set(key, { from, to, count: 1 });
  }
}

const SLOP_PRIMARY_BG_BASES = new Set([
  "bg-indigo-600",
  "bg-indigo-500",
  "bg-violet-600",
  "bg-violet-500",
  "bg-purple-600",
  "bg-purple-500",
  "bg-blue-600",
  "bg-blue-500",
]);

function hasNonDarkSlopPrimaryBg(text: string): boolean {
  for (const raw of text.split(/\s+/)) {
    if (!raw || raw.includes("--tone-")) continue;
    const { base, hasDark } = splitVariantPrefix(raw);
    if (hasDark) continue;
    const core = base.startsWith("!") ? base.slice(1) : base;
    if (SLOP_PRIMARY_BG_BASES.has(core)) return true;
  }
  return false;
}

function transformClassSpanText(text: string, counts: Map<string, ToneCodemodReplacement>): string {
  const rewritePillRoundedFull = isNonCircularPillClassSpan(text);
  // When an AI-slop indigo/violet/purple/blue CTA background migrates to inverting `--tone-primary`
  // (`#09090b` Light / `#fafafa` Dark), pair any sibling `text-white` with `--tone-ink-on-primary`
  // so Dark Mode never renders white text on a white primary button.
  const pairWhiteOnConvertedPrimary = hasNonDarkSlopPrimaryBg(text);
  return text.replace(/\S+/g, (token) => {
    // Upgrade stale arbitrary `[corner-shape:superellipse(1.35)]` class utilities first
    if (/superellipse\(\s*1\.35\s*\)/i.test(token)) {
      const upgraded = token.replace(CODEMOD_STALE_SUPERELLIPSE_135_RE, "superellipse(1.06)");
      if (upgraded !== token) {
        recordReplacement(counts, token, upgraded);
        return upgraded;
      }
    }

    // Never rewrite existing `--tone-*` arbitrary utilities
    if (token.includes("--tone-")) return token;

    const { prefix, base, hasDark } = splitVariantPrefix(token);
    const important = base.startsWith("!") ? "!" : "";
    const core = important ? base.slice(1) : base;

    if (core === "rounded-full" && rewritePillRoundedFull) {
      const replacement = `${prefix}${important}rounded-[var(--tone-radius-pill)]`;
      recordReplacement(counts, token, replacement);
      return replacement;
    }

    if (core === "text-white" && pairWhiteOnConvertedPrimary && !hasDark) {
      const replacement = `${prefix}${important}text-[var(--tone-ink-on-primary)]`;
      recordReplacement(counts, token, replacement);
      return replacement;
    }

    const sub12Match = CODEMOD_SUB12_TEXT_RE.exec(core);
    if (sub12Match) {
      const numeric = Number.parseFloat(sub12Match[1]!);
      const unit = sub12Match[2]!.toLowerCase();
      const slash = sub12Match[3] ?? "";
      const isSubFloor =
        Number.isFinite(numeric) &&
        numeric > 0 &&
        ((unit === "px" && numeric < 12) || (unit === "rem" && numeric < 0.75));
      if (isSubFloor) {
        const replacement = `${prefix}${important}text-[12px]${slash}`;
        if (replacement !== token) {
          recordReplacement(counts, token, replacement);
          return replacement;
        }
      }
    }

    const dirRadiusMatch = CODEMOD_DIR_RADIUS_RE.exec(core);
    if (dirRadiusMatch) {
      const replacement = `${prefix}${important}rounded-${dirRadiusMatch[1]}-[${mapRadiusScaleToToneVar(dirRadiusMatch[2]!)}]`;
      if (replacement !== token) {
        recordReplacement(counts, token, replacement);
        return replacement;
      }
    }

    const pxRadiusMatch = CODEMOD_PX_RADIUS_RE.exec(core);
    if (pxRadiusMatch) {
      const mappedVar = mapRawLengthToToneRadiusVar(
        Number.parseFloat(pxRadiusMatch[2]!),
        pxRadiusMatch[3]!
      );
      if (mappedVar) {
        const dirPart = pxRadiusMatch[1] ? `-${pxRadiusMatch[1]}` : "";
        const replacement = `${prefix}${important}rounded${dirPart}-[${mappedVar}]`;
        if (replacement !== token) {
          recordReplacement(counts, token, replacement);
          return replacement;
        }
      }
    }

    const mapping = EXACT_UTILITY_MAP.get(core);
    if (!mapping) return token;
    if (mapping.isColor && hasDark) return token;

    const replacement = `${prefix}${important}${mapping.to}`;
    if (replacement === token) return token;

    recordReplacement(counts, token, replacement);
    return replacement;
  });
}

/**
 * Replaces stale `superellipse(1.35)` capsule curves with Apple G² `superellipse(1.06)`
 * across unmasked CSS and code `corner-shape` / `cornerShape` / `--tone-corner-shape` contexts.
 */
function upgradeStaleSuperellipse135(
  source: string,
  mask: Uint8Array,
  isCss: boolean,
  counts: Map<string, ToneCodemodReplacement>
): string {
  if (!/superellipse\(\s*1\.35\s*\)/i.test(source)) return source;

  let out = "";
  let i = 0;
  const len = source.length;
  while (i < len) {
    if (mask[i] === 1) {
      let maskedEnd = i + 1;
      while (maskedEnd < len && mask[maskedEnd] === 1) maskedEnd++;
      out += source.slice(i, maskedEnd);
      i = maskedEnd;
      continue;
    }
    let activeEnd = i + 1;
    while (activeEnd < len && mask[activeEnd] === 0) activeEnd++;
    const chunk = source.slice(i, activeEnd);
    if (isCss) {
      out += chunk.replace(CODEMOD_STALE_SUPERELLIPSE_135_RE, (matched) => {
        recordReplacement(counts, matched, "superellipse(1.06)");
        return "superellipse(1.06)";
      });
    } else {
      out += chunk.replace(
        CODEMOD_CODE_STALE_SUPERELLIPSE_135_RE,
        (_full, lead: string, stale: string) => {
          recordReplacement(counts, stale, "superellipse(1.06)");
          return `${lead}superellipse(1.06)`;
        }
      );
    }
    i = activeEnd;
  }
  return out;
}

/**
 * Deterministically migrates repetitive Tailwind default colors, radii, shadows,
 * heavy font weights, `transition-all`, stale `superellipse(1.35)` curves, and
 * unambiguous non-circular `rounded-full` capsules to Tone UI semantic tokens (`--tone-*`).
 */
export function applyToneCodemod(content: string, ext: string): ToneCodemodResult {
  if (!content) {
    return { code: content, changed: false, replacements: [] };
  }

  const normalizedExt = ext.trim().toLowerCase().replace(/^\./, "");
  const isCss = normalizedExt === "css";
  const mask = buildIgnoredMask(content);
  const spans = isCss ? findCssApplySpans(content, mask) : findCodeClassSpans(content, mask);

  const counts = new Map<string, ToneCodemodReplacement>();
  let out = "";
  let cursor = 0;

  for (const span of spans) {
    // Skip any span that begins inside an ignored region
    if (span.start < cursor) continue;
    out += content.slice(cursor, span.start);

    // Split around any masked bytes inside the span (e.g. inline comments in @apply)
    let subStart = span.start;
    while (subStart < span.end) {
      if (mask[subStart] === 1) {
        let maskedEnd = subStart + 1;
        while (maskedEnd < span.end && mask[maskedEnd] === 1) maskedEnd++;
        out += content.slice(subStart, maskedEnd);
        subStart = maskedEnd;
      } else {
        let activeEnd = subStart + 1;
        while (activeEnd < span.end && mask[activeEnd] === 0) activeEnd++;
        const rawChunk = content.slice(subStart, activeEnd);
        out += transformClassSpanText(rawChunk, counts);
        subStart = activeEnd;
      }
    }

    cursor = span.end;
  }

  out += content.slice(cursor);

  // Recompute ignored mask only when needed for the stale superellipse(1.35) pass
  if (/superellipse\(\s*1\.35\s*\)/i.test(out)) {
    const nextMask = out === content ? mask : buildIgnoredMask(out);
    out = upgradeStaleSuperellipse135(out, nextMask, isCss, counts);
  }

  const replacements = [...counts.values()].sort(
    (a, b) => b.count - a.count || a.from.localeCompare(b.from)
  );

  return {
    code: out,
    changed: out !== content,
    replacements,
  };
}
