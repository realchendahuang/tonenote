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
  ["border-gray-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-gray-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-slate-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-slate-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-zinc-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-zinc-300", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-neutral-200", { to: "border-[var(--tone-border)]", isColor: true }],
  ["border-neutral-300", { to: "border-[var(--tone-border)]", isColor: true }],

  // Geometry (squircle radius tokens)
  ["rounded-md", { to: "rounded-[var(--tone-radius-sm)]", isColor: false }],
  ["rounded-lg", { to: "rounded-[var(--tone-radius-md)]", isColor: false }],
  ["rounded-xl", { to: "rounded-[var(--tone-radius-lg)]", isColor: false }],
  ["rounded-2xl", { to: "rounded-[var(--tone-radius-xl)]", isColor: false }],
  ["rounded-3xl", { to: "rounded-[var(--tone-radius-xl)]", isColor: false }],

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
  ["transition-all", { to: "transition-colors", isColor: false }],
]);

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

function transformClassSpanText(text: string, counts: Map<string, ToneCodemodReplacement>): string {
  return text.replace(/\S+/g, (token) => {
    // Never rewrite existing `--tone-*` arbitrary utilities
    if (token.includes("--tone-")) return token;

    const { prefix, base, hasDark } = splitVariantPrefix(token);
    const important = base.startsWith("!") ? "!" : "";
    const core = important ? base.slice(1) : base;
    const mapping = EXACT_UTILITY_MAP.get(core);
    if (!mapping) return token;
    if (mapping.isColor && hasDark) return token;

    const replacement = `${prefix}${important}${mapping.to}`;
    if (replacement === token) return token;

    const key = `${token}\0${replacement}`;
    const existing = counts.get(key);
    if (existing) {
      existing.count += 1;
    } else {
      counts.set(key, { from: token, to: replacement, count: 1 });
    }
    return replacement;
  });
}

/**
 * Deterministically migrates repetitive Tailwind default colors, radii, shadows,
 * heavy font weights, and `transition-all` inside class contexts to Tone UI
 * semantic tokens (`--tone-*`).
 */
export function applyToneCodemod(content: string, ext: string): ToneCodemodResult {
  if (!content) {
    return { code: content, changed: false, replacements: [] };
  }

  const normalizedExt = ext.trim().toLowerCase().replace(/^\./, "");
  const mask = buildIgnoredMask(content);
  const spans =
    normalizedExt === "css" ? findCssApplySpans(content, mask) : findCodeClassSpans(content, mask);

  if (spans.length === 0) {
    return { code: content, changed: false, replacements: [] };
  }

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

  const replacements = [...counts.values()].sort(
    (a, b) => b.count - a.count || a.from.localeCompare(b.from)
  );

  return {
    code: out,
    changed: out !== content,
    replacements,
  };
}
