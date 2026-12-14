/* ==========================================================================
 * Tone UI · RFC 2119 Brand House UI Compliance Rule Engine
 *
 * Shared deterministic redline checks consumed by Remote MCP (`audit_ui_compliance`),
 * `/api/audit`, `tone.mjs audit`, CI scripts, and unit tests.
 * Separates mandatory `MUST` failures from advisory `SHOULD` warnings, and reports
 * exact line numbers, offending code snippets, and matched tokens.
 * ========================================================================== */

export type Rfc2119Level = "MUST" | "SHOULD";

export interface ComplianceRuleViolation {
  ruleId: string;
  level: Rfc2119Level;
  pattern: string;
  message: string;
  line?: number;
  snippet?: string;
  matches?: string[];
}

export interface AuditRuleCatalogEntry {
  readonly id: string;
  readonly level: Rfc2119Level;
  readonly pattern: string;
  readonly summary: string;
}

export const TONE_AUDIT_RULES_CATALOG: readonly AuditRuleCatalogEntry[] = [
  {
    id: "TONE-001",
    level: "MUST",
    pattern: "transition-all",
    summary: "Ban transition-all / transition: all",
  },
  {
    id: "TONE-002",
    level: "MUST",
    pattern: "banned-font-family",
    summary: "Ban serif/Songti UI shortcuts and Cal Sans",
  },
  {
    id: "TONE-003",
    level: "MUST",
    pattern: "heavy-font-weight",
    summary: "Enforce 3-tier weight charter (400 / 500 / 600 only)",
  },
  {
    id: "TONE-004",
    level: "MUST",
    pattern: "unguarded-outline-none",
    summary: "Require :focus-visible recovery whenever outline-none is used",
  },
  {
    id: "TONE-005",
    level: "MUST",
    pattern: "arbitrary-z-index",
    summary: "Consume --tone-z-* tokens instead of arbitrary large z-index",
  },
  {
    id: "TONE-006",
    level: "MUST",
    pattern: "primitive-neutral-leak",
    summary: "Consume Tier-2 semantic tokens instead of raw --tone-neutral-*",
  },
  {
    id: "TONE-007",
    level: "SHOULD",
    pattern: "layout-glass-spam",
    summary: "Reserve backdrop-blur / ToneGlass strictly for floating overlays",
  },
  {
    id: "TONE-008",
    level: "MUST",
    pattern: "deprecated-webgl2-glass",
    summary: "Ban removed WebGL2 liquid-glass APIs and attributes",
  },
  {
    id: "TONE-009",
    level: "MUST",
    pattern: "micro-typography-floor",
    summary: "Enforce 12px typography floor and ban micro uppercase tracked eyebrows",
  },
  {
    id: "TONE-010",
    level: "MUST",
    pattern: "font-hotlink",
    summary: "Ban hotlinking tonenote.chendahuang.com/fonts/*",
  },
  {
    id: "TONE-011",
    level: "MUST",
    pattern: "tailwind-default-palette",
    summary:
      "Ban unmigrated Tailwind default palette utilities (gray/slate/zinc/blue/bg-white/text-black) in favor of --tone-* semantic tokens",
  },
  {
    id: "TONE-012",
    level: "MUST",
    pattern: "double-dimming",
    summary: "Ban stacking opacity-* / alpha dimming onto --tone-ink-muted or --tone-ink-faint",
  },
  {
    id: "TONE-013",
    level: "MUST",
    pattern: "ai-slop-redundant-copy",
    summary:
      "Ban AI-slop microcopy: 12px <p> captions, 01 · numbered eyebrows, uppercase tracked headers, and show-and-tell filler subtitles",
  },
  {
    id: "TONE-014",
    level: "MUST",
    pattern: "legacy-radix-or-aschild",
    summary: "Ban @radix-ui/* imports and Radix asChild (use @base-ui/react render prop)",
  },
  {
    id: "TONE-015",
    level: "MUST",
    pattern: "hardcoded-color-literal",
    summary:
      "Ban hardcoded #hex / rgb() / hsl() colors in Tailwind arbitrary classes, inline styles, and non-token CSS declarations",
  },
  {
    id: "TONE-016",
    level: "MUST",
    pattern: "polarity-token-mismatch",
    summary: "Isolate inverting --tone-ink-on-primary / --tone-bevel-primary from colored surfaces",
  },
  {
    id: "TONE-017",
    level: "MUST",
    pattern: "undefined-tone-var",
    summary: "Detect hallucinated or undefined var(--tone-*) references not declared in tokens.css",
  },
] as const;

export interface AuditBrandRulesInput {
  slug: string;
  css?: string;
  code?: string;
  /** Optional declared CSS custom property set (e.g. from tokens.css) to enable TONE-017 undefined var(--tone-*) checks. */
  declaredVars?: ReadonlySet<string>;
}

export interface AuditBrandRulesResult {
  passed: boolean;
  mustCount: number;
  shouldCount: number;
  violations: ComplianceRuleViolation[];
}

interface LocatedSpan {
  text: string;
  index: number;
}

interface ViolationLocation {
  line?: number;
  snippet?: string;
  matches?: string[];
}

const RUNTIME_CSS_VARS_ALLOWLIST = new Set([
  "--anchor-width",
  "--anchor-height",
  "--available-width",
  "--available-height",
  "--transform-origin",
  "--collapsible-panel-height",
  "--collapsible-panel-width",
  "--accordion-panel-height",
  "--accordion-panel-width",
  "--drawer-swipe-movement-x",
  "--drawer-swipe-movement-y",
  "--drawer-snap-point-offset",
  "--tone-keyboard-inset",
  "--tone-radius-concentric",
]);

/**
 * Strips `/* ... *\/` block comments, `// ...` line comments, and `<!-- ... -->`
 * HTML/Vue/Svelte template comments while preserving newlines and string literals
 * (`"..."`, `'...'`, `` `...` ``) and unquoted URI schemes (`https://`, `http://`, etc.)
 * so line numbers stay 1:1 aligned and URLs never mask redline violations.
 */
function stripComments(input: string): string {
  let out = "";
  let i = 0;
  const len = input.length;

  while (i < len) {
    const ch = input[i]!;
    const next = i + 1 < len ? input[i + 1] : "";

    // Preserve string literals verbatim (with backslash escape handling)
    if (ch === '"' || ch === "'" || ch === "`") {
      const quote = ch;
      out += ch;
      i++;
      while (i < len) {
        const c = input[i]!;
        out += c;
        if (c === "\\" && i + 1 < len) {
          i++;
          out += input[i]!;
          i++;
          continue;
        }
        i++;
        if (c === quote) break;
      }
      continue;
    }

    // Strip HTML / Vue / Svelte template comments <!-- ... --> (preserve newlines)
    if (ch === "<" && next === "!" && i + 3 < len && input[i + 2] === "-" && input[i + 3] === "-") {
      i += 4;
      out += " ";
      while (i < len) {
        if (input[i] === "-" && i + 2 < len && input[i + 1] === "-" && input[i + 2] === ">") {
          i += 3;
          break;
        }
        if (input[i] === "\n") out += "\n";
        i++;
      }
      continue;
    }

    // Strip block comments /* ... */ (preserve newlines so line-scoped checks stay accurate)
    if (ch === "/" && next === "*") {
      i += 2;
      out += " ";
      while (i < len) {
        if (input[i] === "*" && input[i + 1] === "/") {
          i += 2;
          break;
        }
        if (input[i] === "\n") out += "\n";
        i++;
      }
      continue;
    }

    // Strip line comments // ... unless preceded by ':' (e.g. unquoted CSS url(https://...))
    if (ch === "/" && next === "/" && (i === 0 || input[i - 1] !== ":")) {
      out += " ";
      i += 2;
      while (i < len && input[i] !== "\n") {
        i++;
      }
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

function lineNumberAt(source: string, index: number): number {
  let line = 1;
  const limit = Math.min(Math.max(0, index), source.length);
  for (let i = 0; i < limit; i++) {
    if (source[i] === "\n") line++;
  }
  return line;
}

function lineSnippetAt(source: string, lineNumber: number): string {
  const lines = source.split(/\r?\n/);
  const raw = (lines[lineNumber - 1] ?? "").trim();
  return raw.length > 140 ? `${raw.slice(0, 137)}...` : raw;
}

function locateRegexInSources(
  sources: ReadonlyArray<string>,
  re: RegExp,
  maxMatches = 5
): ViolationLocation {
  const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
  const globalRe = new RegExp(re.source, flags);
  const collected: string[] = [];
  const seen = new Set<string>();
  let firstLine: number | undefined;
  let firstSnippet: string | undefined;

  for (const src of sources) {
    if (!src) continue;
    globalRe.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = globalRe.exec(src)) !== null) {
      const token = (m[1] ?? m[0]).trim();
      if (firstLine === undefined) {
        firstLine = lineNumberAt(src, m.index);
        firstSnippet = lineSnippetAt(src, firstLine);
      }
      if (token && !seen.has(token)) {
        seen.add(token);
        if (collected.length < maxMatches) {
          collected.push(token);
        }
      }
      if (m[0].length === 0) globalRe.lastIndex++;
    }
  }

  return {
    ...(firstLine !== undefined ? { line: firstLine } : {}),
    ...(firstSnippet ? { snippet: firstSnippet } : {}),
    ...(collected.length > 0 ? { matches: collected } : {}),
  };
}

/**
 * Extracts `className=...`, `class=...`, `:class=...`, and `v-bind:class=...` attribute expressions
 * (quoted strings, template literals, and `{...}` blocks) across TSX, Vue SFC, Svelte, and HTML
 * with starting character offsets so exact line numbers can be reported.
 */
function findClassNameExpressions(source: string): LocatedSpan[] {
  const results: LocatedSpan[] = [];
  const attrRe = /(?:^|[\s<])(?:v-bind:class|:class|className|class)\s*=\s*/g;
  let m: RegExpExecArray | null;
  while ((m = attrRe.exec(source)) !== null) {
    const valStart = m.index + m[0].length;
    const first = source[valStart];
    if (first === '"' || first === "'") {
      let i = valStart + 1;
      while (i < source.length) {
        if (source[i] === "\\") {
          i += 2;
          continue;
        }
        if (source[i] === first) {
          results.push({ text: source.slice(valStart, i + 1), index: valStart });
          break;
        }
        i++;
      }
    } else if (first === "{") {
      let i = valStart + 1;
      let depth = 1;
      let quote: '"' | "'" | "`" | null = null;
      while (i < source.length && depth > 0) {
        const ch = source[i]!;
        if (quote) {
          if (ch === "\\") {
            i += 2;
            continue;
          }
          if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          quote = ch;
        } else if (ch === "{") {
          depth++;
        } else if (ch === "}") {
          depth--;
          if (depth === 0) {
            results.push({ text: source.slice(valStart, i + 1), index: valStart });
            break;
          }
        }
        i++;
      }
    }
  }
  return results;
}

interface JsTagStylingBlock {
  tagName: string;
  text: string;
  index: number;
  endIndex: number;
}

/**
 * Extracts top-level styling attributes (`className`, `class`, `style`, `fontSize`, `font-size`)
 * per JSX/HTML opening tag, ignoring nested JSX elements passed via unrelated props.
 */
function extractJsxTagStylingBlocks(source: string): JsTagStylingBlock[] {
  const results: JsTagStylingBlock[] = [];
  const startRe = /<([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/g;
  let m: RegExpExecArray | null;
  while ((m = startRe.exec(source)) !== null) {
    const tagName = m[1]!;
    let i = m.index + m[0].length;
    let braceDepth = 0;
    let quote: '"' | "'" | "`" | null = null;
    const parts: string[] = [];

    while (i < source.length) {
      const ch = source[i]!;
      if (quote) {
        if (ch === "\\") {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
        i++;
        continue;
      }
      if (ch === "{") {
        braceDepth++;
        i++;
        continue;
      }
      if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
        i++;
        continue;
      }
      if (ch === ">" && braceDepth === 0) {
        if (parts.length > 0) {
          results.push({
            tagName,
            text: parts.join(" "),
            index: m.index,
            endIndex: i + 1,
          });
        }
        break;
      }
      if (braceDepth === 0) {
        const prev = i > 0 ? source[i - 1]! : "";
        if (/[\s/]/.test(prev)) {
          const rest = source.slice(i);
          const attrMatch =
            /^(?:v-bind:class|:class|v-bind:style|:style|className|class|style|fontSize|font-size)\s*=\s*/.exec(
              rest
            );
          if (attrMatch) {
            const attrStart = i;
            let j = i + attrMatch[0].length;
            const first = source[j];
            if (first === '"' || first === "'") {
              j++;
              while (j < source.length) {
                if (source[j] === "\\") {
                  j += 2;
                  continue;
                }
                if (source[j] === first) {
                  j++;
                  break;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
            if (first === "{") {
              j++;
              let depth = 1;
              let q: '"' | "'" | "`" | null = null;
              while (j < source.length && depth > 0) {
                const c = source[j]!;
                if (q) {
                  if (c === "\\") {
                    j += 2;
                    continue;
                  }
                  if (c === q) q = null;
                } else if (c === '"' || c === "'" || c === "`") {
                  q = c;
                } else if (c === "{") {
                  depth++;
                } else if (c === "}") {
                  depth--;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
          }
        }
      }
      i++;
    }
  }
  return results;
}

/**
 * Masks CSS custom property declarations (`--foo: ...;`) while preserving newlines
 * so hardcoded-color checks inspect real CSS property declarations without false positives
 * on token definitions.
 */
function maskCssCustomPropertyDeclarations(css: string): string {
  return css.replace(/--[a-zA-Z0-9_-]+\s*:[^;{}]+;?/g, (match) => match.replace(/[^\n]/g, " "));
}

/**
 * Masks `@media print { ... }` blocks while preserving newlines because print stylesheets
 * intentionally strip color to pure `#fff` / `#000` paper ink.
 */
function maskPrintMediaBlocks(css: string): string {
  let out = "";
  let i = 0;
  const len = css.length;
  while (i < len) {
    if (css[i] === "@") {
      const m = /^@media\s+print\b[^{]*\{/i.exec(css.slice(i));
      if (m) {
        let j = i + m[0].length;
        let depth = 1;
        while (j < len && depth > 0) {
          if (css[j] === "{") depth++;
          else if (css[j] === "}") depth--;
          j++;
        }
        out += css.slice(i, j).replace(/[^\n]/g, " ");
        i = j;
        continue;
      }
    }
    out += css[i]!;
    i++;
  }
  return out;
}

function findClosestToneToken(
  unknownVar: string,
  declaredVars: ReadonlySet<string>
): string | undefined {
  const clean = unknownVar.toLowerCase();
  // Common LLM hallucinations -> canonical Tone UI semantic tokens
  const aliasMap: Record<string, string> = {
    "--tone-text": "--tone-ink",
    "--tone-text-primary": "--tone-ink",
    "--tone-text-secondary": "--tone-ink-secondary",
    "--tone-text-muted": "--tone-ink-muted",
    "--tone-text-subtle": "--tone-ink-muted",
    "--tone-text-faint": "--tone-ink-faint",
    "--tone-foreground": "--tone-ink",
    "--tone-background": "--tone-bg",
    "--tone-surface": "--tone-bg-surface",
    "--tone-card": "--tone-bg-surface",
    "--tone-bg-elevated": "--tone-bg-surface",
    "--tone-bg-muted": "--tone-bg-subtle",
    "--tone-border-color": "--tone-border",
    "--tone-border-default": "--tone-border",
    "--tone-primary-foreground": "--tone-ink-on-primary",
    "--tone-accent-foreground": "--tone-ink-on-accent",
  };
  const direct = aliasMap[clean];
  if (direct && declaredVars.has(direct)) return direct;

  const parts = clean
    .replace(/^--tone-/, "")
    .split("-")
    .filter(Boolean);
  const last = parts[parts.length - 1] ?? "";
  let best: string | undefined;
  let bestScore = 0;
  for (const candidate of declaredVars) {
    if (!candidate.startsWith("--tone-")) continue;
    let score = 0;
    for (const part of parts) {
      if (candidate.includes(part)) score += 2;
    }
    if (last && candidate.endsWith(`-${last}`)) score += 3;
    if (score > bestScore) {
      bestScore = score;
      best = candidate;
    }
  }
  return bestScore >= 2 ? best : undefined;
}

function stripIgnoredComplianceBlocks(input: string): string {
  // 1. Block ignore: /* tone-compliance-ignore:start */ ... /* tone-compliance-ignore:end */
  let out = input.replace(
    /\/\*\s*tone-compliance-ignore:start\s*\*\/[\s\S]*?\/\*\s*tone-compliance-ignore:end\s*\*\//g,
    (block) => block.replace(/[^\n]/g, " ")
  );
  // 2. Single-line ignore: // tone-compliance-ignore-next-line or /* tone-compliance-ignore-next-line */
  const lines = out.split("\n");
  for (let i = 0; i < lines.length - 1; i++) {
    if (/(?:\/\/|\/\*)\s*tone-compliance-ignore-next-line\b/.test(lines[i]!)) {
      lines[i + 1] = " ";
    }
  }
  out = lines.join("\n");
  return out;
}

/**
 * Evaluates submitted CSS and TSX/JSX/Vue/Svelte/HTML snippets against Tone UI's RFC 2119
 * Brand House design-system redlines (`docs/05-brand-design-system-spec.md`).
 */
export function auditBrandComplianceRules(input: AuditBrandRulesInput): AuditBrandRulesResult {
  const isTone = input.slug.trim().toLowerCase() === "tone";
  const cssClean = stripComments(stripIgnoredComplianceBlocks(input.css ?? ""));
  const codeClean = stripComments(stripIgnoredComplianceBlocks(input.code ?? ""));
  const combined = `${cssClean}\n${codeClean}`;
  const sources = [cssClean, codeClean].filter(Boolean);
  const violations: ComplianceRuleViolation[] = [];

  const classExprs = codeClean ? findClassNameExpressions(codeClean) : [];
  const jsxStylingBlocks = codeClean ? extractJsxTagStylingBlocks(codeClean) : [];

  const pushViolation = (
    ruleId: string,
    level: Rfc2119Level,
    pattern: string,
    message: string,
    loc?: ViolationLocation
  ) => {
    violations.push({
      ruleId,
      level,
      pattern,
      message,
      ...(loc?.line !== undefined ? { line: loc.line } : {}),
      ...(loc?.snippet ? { snippet: loc.snippet } : {}),
      ...(loc?.matches && loc.matches.length > 0 ? { matches: loc.matches } : {}),
    });
  };

  // TONE-001 (MUST): Ban transition-all / transition: all
  const transitionAllRe = /\btransition-all\b|\btransition\s*:\s*all\b/i;
  if (transitionAllRe.test(combined)) {
    pushViolation(
      "TONE-001",
      "MUST",
      "transition-all",
      "MUST NOT use `transition-all`; animate only explicit properties such as `transition-colors` or `transition-[background-color,border-color,color,box-shadow,transform]`.",
      locateRegexInSources(sources, transitionAllRe)
    );
  }

  // TONE-002 (MUST, Tone UI): Ban Serif/Songti UI shortcuts & Cal Sans
  const bannedFontRe =
    /\bfont-serif\b|\bCal\s+Sans\b|\bSongti\b|\bSTSong\b|\bSimSun\b|\bNoto\s+Serif\b/i;
  if (isTone && bannedFontRe.test(combined)) {
    pushViolation(
      "TONE-002",
      "MUST",
      "banned-font-family",
      "MUST NOT use serif/Songti fonts or `Cal Sans` in Tone UI product interfaces; consume `--tone-font-sans` (Inter v4.1 + MiSans VF / HarmonyOS Sans / OPPO Sans 4.0), `--tone-font-display` (Instrument Sans), or `--tone-font-mono` (IBM Plex Mono).",
      locateRegexInSources(sources, bannedFontRe)
    );
  }

  // TONE-010 (MUST, Tone UI): Ban hotlinking tonenote.chendahuang.com/fonts/* in downstream apps
  const fontHotlinkRe = /tonenote\.chendahuang\.com\/fonts\//i;
  if (isTone && fontHotlinkRe.test(combined)) {
    pushViolation(
      "TONE-010",
      "MUST",
      "font-hotlink",
      "MUST NOT hotlink `tonenote.chendahuang.com/fonts/*` (same-origin site assets only); bundle fonts locally inside your own project via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json` (`@fontsource-variable/instrument-sans`, `inter-ui`, `@luzixu/mi-sans` / `@luzixu/harmonyos-sans` / `@luzixu/oppo-sans`, `@ibm/plex-mono`).",
      locateRegexInSources(sources, fontHotlinkRe)
    );
  }

  // TONE-003 (MUST, Tone UI): Ban heavy 700-900 font-weight bloat
  const heavyWeightRe = /\bfont-(?:bold|extrabold|black)\b|\bfont-weight\s*:\s*(?:800|900)\b/i;
  if (isTone && heavyWeightRe.test(combined)) {
    pushViolation(
      "TONE-003",
      "MUST",
      "heavy-font-weight",
      "MUST keep Tone UI weights disciplined at `400 / 500 / 600`; avoid `font-bold`, `font-extrabold`, `font-black`, or `font-weight: 800/900`.",
      locateRegexInSources(sources, heavyWeightRe)
    );
  }

  // TONE-004 (MUST): Ban raw outline-none without focus-visible recovery
  const rawOutlineNoneRe = /\boutline-none\b|\boutline\s*:\s*(?:none|0)\b/i;
  const hasRawOutlineNone = rawOutlineNoneRe.test(combined);
  const hasFocusVisibleRecovery =
    /focus-visible:|focus-visible\b|\btone-focus\b|\btone-input-focus\b|--tone-shadow-focus/i.test(
      combined
    );
  if (hasRawOutlineNone && !hasFocusVisibleRecovery) {
    pushViolation(
      "TONE-004",
      "MUST",
      "unguarded-outline-none",
      "MUST NOT strip keyboard focus with `outline-none` without `:focus-visible` recovery; apply `.tone-focus` or `var(--tone-shadow-focus)`.",
      locateRegexInSources(sources, rawOutlineNoneRe)
    );
  }

  // TONE-005 (MUST, Tone UI): Ban arbitrary giant z-index values instead of --tone-z-*
  const giantZRe = /\bz-\[\s*(?:99|999|9999|[1-9]\d{2,})\s*\]|\bz-index\s*:\s*(?:[1-9]\d{2,})\b/i;
  if (isTone && giantZRe.test(combined)) {
    pushViolation(
      "TONE-005",
      "MUST",
      "arbitrary-z-index",
      "MUST consume Tone UI's 8-step layering tokens (`--tone-z-base` 0 through `--tone-z-tooltip` 80) instead of arbitrary `z-[999]` / `z-index: 9999`.",
      locateRegexInSources(sources, giantZRe)
    );
  }

  // TONE-006 (MUST, Tone UI): Ban direct Tier-1 primitive neutral color tokens in product code
  const primitiveNeutralRe = /var\(\s*--tone-neutral-[0-9]+\b/;
  if (isTone && primitiveNeutralRe.test(codeClean)) {
    pushViolation(
      "TONE-006",
      "MUST",
      "primitive-neutral-leak",
      "MUST consume Tier-2 semantic tokens (`--tone-bg-*`, `--tone-ink-*`, `--tone-border-*`) instead of raw Tier-1 `--tone-neutral-*` primitives in product UI.",
      locateRegexInSources([codeClean], primitiveNeutralRe)
    );
  }

  // TONE-007 (SHOULD, Tone UI): Warn when raw backdrop-blur is used outside ToneGlass / overlay chrome
  const rawBackdropBlurRe = /\bbackdrop-blur(?:-[a-z0-9[\]]+)?\b/i;
  const hasRawBackdropBlur = rawBackdropBlurRe.test(codeClean);
  const hasOverlayGlassContext =
    /\bToneGlass\b|\btone-glass\b|dialog|popover|sheet|drawer|command|header|dock|tooltip|toast/i.test(
      codeClean
    );
  if (isTone && hasRawBackdropBlur && !hasOverlayGlassContext) {
    pushViolation(
      "TONE-007",
      "SHOULD",
      "layout-glass-spam",
      "SHOULD reserve `backdrop-blur` / `ToneGlass` strictly for floating overlays (headers, docks, popovers, dialogs, command palettes); keep layout cards crisp opaque `--tone-bg-surface`.",
      locateRegexInSources([codeClean], rawBackdropBlurRe)
    );
  }

  // TONE-008 (MUST, Tone UI): Ban deprecated WebGL2 liquid glass APIs & attributes removed in v12.0
  const webgl2Re =
    /\b(?:ToneLiquidLayer|ToneLiquidPopup|ToneLiquidSurface|ToneLiquidLens|ToneLiquidCheckbox|ToneLiquidSlider|ToneLiquidSwitch|toneSweepPage|toneGatherPage|toneLeanPage|tonePullPage|getToneLiquidEngine)\b|\bdata-tone-glass-(?:skip|pick|item|preset|shadow)\b/;
  if (isTone && webgl2Re.test(combined)) {
    pushViolation(
      "TONE-008",
      "MUST",
      "deprecated-webgl2-glass",
      "MUST NOT use removed WebGL2 liquid-glass components or `data-tone-glass-skip/pick` attributes; use pure CSS `<ToneGlass>` (overlays only) and standard atomic components.",
      locateRegexInSources(sources, webgl2Re)
    );
  }

  // TONE-009 (MUST, Tone UI): Enforce hard 12px typography floor & ban AI-slop micro uppercase eyebrows
  if (isTone) {
    const sub12TwRe =
      /(?:^|[^a-zA-Z0-9_-])(text-\[\s*(?:length\s*:\s*)?(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*\])/i;
    const sub12CssRe =
      /(?:^|[^a-zA-Z0-9_-])(font-size\s*:\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem))\b/i;
    const sub12SvgAttrRe =
      /(?:^|[^a-zA-Z0-9_-])(font-size\s*=\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["']))/i;
    const sub12JsRe =
      /(?:^|[^a-zA-Z0-9_-])(fontSize\s*(?::|=)\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["']|(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])))/;

    const deprecated2xsRe = /(--tone-text-2xs)(?![a-zA-Z0-9_-])(?!\s*:)/;

    const tinyEyebrowSizeRe =
      /(?:^|[^a-zA-Z0-9_-])(?:text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*\]|fontSize\s*(?::|=)\s*(?:\{\s*(?:12(?:\.0+)?(?![0-9.%a-zA-Z])|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["'])\s*\}|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["']|12(?:\.0+)?(?![0-9.%a-zA-Z]))|font-size\s*:\s*(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\b)/;
    const uppercaseRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
    const trackingRe = /(?:^|[^a-zA-Z0-9_-])tracking-/;
    const isMicroEyebrow = (chunk: string) =>
      tinyEyebrowSizeRe.test(chunk) && uppercaseRe.test(chunk) && trackingRe.test(chunk);

    let loc009: ViolationLocation | undefined;
    if (sub12TwRe.test(combined)) loc009 = locateRegexInSources(sources, sub12TwRe);
    else if (sub12CssRe.test(combined)) loc009 = locateRegexInSources(sources, sub12CssRe);
    else if (sub12SvgAttrRe.test(combined)) loc009 = locateRegexInSources(sources, sub12SvgAttrRe);
    else if (sub12JsRe.test(codeClean)) loc009 = locateRegexInSources([codeClean], sub12JsRe);
    else if (deprecated2xsRe.test(combined))
      loc009 = locateRegexInSources(sources, deprecated2xsRe);
    else {
      const badExpr = classExprs.find((e) => isMicroEyebrow(e.text));
      const badBlock = jsxStylingBlocks.find((b) => isMicroEyebrow(b.text));
      if (badExpr) {
        const line = lineNumberAt(codeClean, badExpr.index);
        loc009 = {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: ["uppercase + tracking-*"],
        };
      } else if (badBlock) {
        const line = lineNumberAt(codeClean, badBlock.index);
        loc009 = {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: ["uppercase + tracking-*"],
        };
      } else {
        for (const src of sources) {
          const lines = src.split(/\r?\n/);
          const idx = lines.findIndex(isMicroEyebrow);
          if (idx !== -1) {
            loc009 = {
              line: idx + 1,
              snippet: lineSnippetAt(src, idx + 1),
              matches: ["uppercase + tracking-*"],
            };
            break;
          }
        }
      }
    }

    if (loc009) {
      pushViolation(
        "TONE-009",
        "MUST",
        "micro-typography-floor",
        "MUST enforce Tone UI's 12px typography floor and ban AI-slop eyebrows: MUST NOT use sub-12px font sizes (`< 12px` / deprecated `--tone-text-2xs`) or stack `uppercase` + `tracking-*` onto `text-xs` / `12px` labels. Use `--tone-text-base` (15px) / `--tone-text-caption` (14px) for primary copy and `--tone-text-sm` (13px) for secondary UI.",
        loc009
      );
    }
  }

  // TONE-011 (MUST, Tone UI): Ban unmigrated Tailwind default palette classes (catches half-migrated UI)
  if (isTone && (classExprs.length > 0 || cssClean)) {
    const twDefaultPaletteRe =
      /(?:^|[\s"'`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled|group-hover|peer-checked):)*(?:(?:bg|text|border|ring|outline|divide|fill|stroke|from|via|to|placeholder|decoration|accent|caret)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)(?:\/\d{1,3})?|(?:bg-white|bg-black|text-black|border-white|border-black)(?!\/)))(?=$|[\s"'`,;)])/g;
    const paletteMatches: string[] = [];
    const seenPalette = new Set<string>();
    let firstPaletteLine: number | undefined;
    let firstPaletteSnippet: string | undefined;

    for (const expr of classExprs) {
      twDefaultPaletteRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = twDefaultPaletteRe.exec(expr.text)) !== null) {
        const cls = m[1]!;
        if (firstPaletteLine === undefined) {
          firstPaletteLine = lineNumberAt(codeClean, expr.index + m.index);
          firstPaletteSnippet = lineSnippetAt(codeClean, firstPaletteLine);
        }
        if (!seenPalette.has(cls)) {
          seenPalette.add(cls);
          if (paletteMatches.length < 6) paletteMatches.push(cls);
        }
      }
    }

    if (cssClean) {
      const applyRe = /@apply\s+([^;{}]+);/g;
      let am: RegExpExecArray | null;
      while ((am = applyRe.exec(cssClean)) !== null) {
        twDefaultPaletteRe.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = twDefaultPaletteRe.exec(am[1]!)) !== null) {
          const cls = m[1]!;
          if (firstPaletteLine === undefined) {
            firstPaletteLine = lineNumberAt(cssClean, am.index + m.index);
            firstPaletteSnippet = lineSnippetAt(cssClean, firstPaletteLine);
          }
          if (!seenPalette.has(cls)) {
            seenPalette.add(cls);
            if (paletteMatches.length < 6) paletteMatches.push(cls);
          }
        }
      }
    }

    if (paletteMatches.length > 0) {
      pushViolation(
        "TONE-011",
        "MUST",
        "tailwind-default-palette",
        `MUST replace unmigrated Tailwind default color utilities (${paletteMatches.join(", ")}) with Tone UI semantic tokens (\`bg-[var(--tone-bg-surface)]\`, \`text-[var(--tone-ink-secondary)]\`, \`border-[var(--tone-border)]\`, etc.) so no half-migrated surfaces remain.`,
        {
          line: firstPaletteLine,
          snippet: firstPaletteSnippet,
          matches: paletteMatches,
        }
      );
    }
  }

  // TONE-012 (MUST, Tone UI): Zero Double-Dimming (never stack opacity-* or alpha modifier on muted/faint ink)
  if (isTone && classExprs.length > 0) {
    const mutedFaintInkRe = /--tone-ink-(?:muted|faint)\b/;
    const staticDimOpacityRe =
      /(?:^|[\s"'`])(opacity-(?:10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90))(?=$|[\s"'`])/;
    const mutedAlphaModifierRe =
      /(text-\[var\(\s*--tone-ink-(?:muted|faint)\s*\)\]\/(?:10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90))\b/;

    let doubleDimLoc: ViolationLocation | undefined;
    for (const expr of classExprs) {
      const alphaMatch = mutedAlphaModifierRe.exec(expr.text);
      if (alphaMatch) {
        const line = lineNumberAt(codeClean, expr.index + alphaMatch.index);
        doubleDimLoc = {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: [alphaMatch[1]!],
        };
        break;
      }
      if (mutedFaintInkRe.test(expr.text)) {
        const opMatch = staticDimOpacityRe.exec(expr.text);
        if (opMatch) {
          const line = lineNumberAt(codeClean, expr.index + opMatch.index);
          doubleDimLoc = {
            line,
            snippet: lineSnippetAt(codeClean, line),
            matches: [opMatch[1]!],
          };
          break;
        }
      }
    }

    if (doubleDimLoc) {
      pushViolation(
        "TONE-012",
        "MUST",
        "double-dimming",
        "MUST NOT stack `opacity-*` or alpha dimming onto `--tone-ink-muted` / `--tone-ink-faint` (breaks WCAG AA contrast); use the exact 4-tier ink ladder or `--tone-ink-disabled` for disabled states.",
        doubleDimLoc
      );
    }
  }

  // TONE-013 (MUST, Tone UI): Ban AI-slop redundant microcopy, 12px <p> captions, 01 · numbered eyebrows,
  // wide-tracked uppercase labels, and show-and-tell filler subtitles
  if (isTone && codeClean) {
    let slopLoc: ViolationLocation | undefined;
    let slopDetail = "";

    // 1. `<p>` paragraphs using 12px / text-xs / --tone-text-xs (12px is strictly for badges, <kbd>, chart ticks)
    const pMicroSizeRe =
      /(?:^|[^a-zA-Z0-9_-])(text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*\])/;
    for (const block of jsxStylingBlocks) {
      if (block.tagName.toLowerCase() === "p") {
        const sizeMatch = pMicroSizeRe.exec(block.text);
        if (sizeMatch) {
          const line = lineNumberAt(codeClean, block.index);
          slopLoc = {
            line,
            snippet: lineSnippetAt(codeClean, line),
            matches: [`<p ${sizeMatch[1]}>`],
          };
          slopDetail =
            "Do not use `text-xs` / `12px` on `<p>` paragraphs or explanatory captions (12px is strictly for standalone badges, `<kbd>`, and chart ticks); delete filler subtitles or raise essential body copy to `14px–15px` (`--tone-text-caption` / `--tone-text-base`).";
          break;
        }
      }
    }

    // 2. Wide-tracked uppercase labels on non-compact sizes (`text-sm uppercase tracking-wider/widest`)
    if (!slopLoc) {
      const uppercaseWordRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
      const wideTrackRe =
        /(?:^|[^a-zA-Z0-9_-])(tracking-(?:wider|widest)|tracking-\[\s*0?\.(?:0[7-9]|[1-9]\d*)em\s*\])/;
      for (const expr of classExprs) {
        if (uppercaseWordRe.test(expr.text)) {
          const trackMatch = wideTrackRe.exec(expr.text);
          if (trackMatch) {
            const line = lineNumberAt(codeClean, expr.index);
            slopLoc = {
              line,
              snippet: lineSnippetAt(codeClean, line),
              matches: [`uppercase ${trackMatch[1]}`],
            };
            slopDetail =
              "Remove ALL-CAPS wide-tracked eyebrows (`uppercase tracking-wider/widest`); use plain-case headings or let whitespace separate sections.";
            break;
          }
        }
      }
    }

    // 3. Decorative numbered eyebrow prefixes (`01 · OVERVIEW`, `02 • SETTINGS`)
    if (!slopLoc) {
      const numberedEyebrowRe =
        /<(?:span|p|div|h[1-6]|label)\b[^>]*>\s*((?:0[1-9]|1[0-9])\s*[·•|]\s*[A-Za-z\u4e00-\u9fff][^<\n]{1,42})\s*<\/(?:span|p|div|h[1-6]|label)>/;
      const numMatch = numberedEyebrowRe.exec(codeClean);
      if (numMatch) {
        const line = lineNumberAt(codeClean, numMatch.index);
        slopLoc = {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: [numMatch[1]!.trim()],
        };
        slopDetail =
          "Remove decorative numbered eyebrow prefixes (`01 · XXX`); use a direct heading or plain 1–3 word noun label.";
      }
    }

    // 4. Classic AI-slop "show-and-tell" / manual filler subtitles in JSX text or subtitle/description props
    if (!slopLoc) {
      const fillerCopyRe =
        /(?:>|(?:subtitle|description|helperText|caption)\s*=\s*["'])\s*([^<"'{\n]{0,24}(?:在这里(?:管理|配置|查看|设置|调整|编辑)|点击下方(?:按钮)?以|快速(?:浏览|查看|管理|了解)您?的|用于(?:管理|配置|控制)您?的|查看和管理您?的|自定义您?的[^<"'{\n]{0,16}(?:偏好|设置)|(?:Manage|Configure|Customize|View and manage|Control)\s+your\s+[^<"'{\n]{0,40}\b(?:here|settings|preferences|workspace|account)\b|Try clicking below|How this looks (?:in|on)|Click (?:below|here) to)[^<"'{\n]{0,36})/i;
      const fillerMatch = fillerCopyRe.exec(codeClean);
      if (fillerMatch) {
        const line = lineNumberAt(codeClean, fillerMatch.index);
        slopLoc = {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: [fillerMatch[1]!.trim()],
        };
        slopDetail =
          'Remove redundant AI-slop filler subtitles ("Manage your settings here", "在这里管理您的…", "点击下方…"); show, do not tell.';
      }
    }

    if (slopLoc) {
      pushViolation(
        "TONE-013",
        "MUST",
        "ai-slop-redundant-copy",
        `MUST NOT include AI-slop microcopy or filler subtitles: ${slopDetail}`,
        slopLoc
      );
    }
  }

  // TONE-014 (MUST, Tone UI): Ban legacy @radix-ui/* imports and Radix asChild polymorphism
  if (isTone && codeClean) {
    const radixRe = /from\s+["'](@radix-ui\/[^"']+)["']|\b(asChild)(?=\s*(?:=|>|\/>|\s))/;
    if (radixRe.test(codeClean)) {
      pushViolation(
        "TONE-014",
        "MUST",
        "legacy-radix-or-aschild",
        'MUST NOT import `@radix-ui/*` or use Radix `asChild` in Tone UI; use `@base-ui/react` and Base UI\'s explicit `render` prop (`render={<a href="..." />}`).',
        locateRegexInSources([codeClean], radixRe)
      );
    }
  }

  // TONE-015 (MUST, Tone UI): Ban hardcoded #hex / rgb() / hsl() colors in Tailwind arbitrary classes,
  // JSX inline style objects, and non-token CSS declarations
  if (isTone) {
    const twArbitraryColorRe =
      /(?:^|[\s"'`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled):)*(?:bg|text|border|ring|outline|fill|stroke|from|via|to|placeholder|decoration|accent|caret)-\[\s*(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?)\([^)\]]+\))\s*\])(?=$|[\s"'`,;)])/gi;
    const cssPropColorRe =
      /(?:^|[;{\s])(?:background(?:-color)?|color|border(?:-(?:top|right|bottom|left))?-color|outline-color|fill|stroke)\s*:\s*[^;{}]*(#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[^)]+\)|\bhsla?\(\s*[^)]+\))/gi;
    const inlineStyleColorRe =
      /style\s*=\s*\{\{[^}]*?(?:backgroundColor|background|color|borderColor|fill|stroke)\s*:\s*["'](#[0-9a-fA-F]{3,8}|rgba?\([^"']+\)|hsla?\([^"']+\))["']/gi;

    const hardcodedMatches: string[] = [];
    const seenHardcoded = new Set<string>();
    let firstHardcodedLine: number | undefined;
    let firstHardcodedSnippet: string | undefined;

    const recordHardcoded = (src: string, index: number, token: string) => {
      const normalized = token.trim();
      // Ignore pure transparent rgba(0,0,0,0) or non-color 5/7-digit hex fragments
      if (/^rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0(?:\.0+)?\s*\)$/i.test(normalized)) return;
      if (normalized.startsWith("#")) {
        const hexLen = normalized.length - 1;
        if (hexLen !== 3 && hexLen !== 4 && hexLen !== 6 && hexLen !== 8) return;
      }
      if (firstHardcodedLine === undefined) {
        firstHardcodedLine = lineNumberAt(src, index);
        firstHardcodedSnippet = lineSnippetAt(src, firstHardcodedLine);
      }
      if (!seenHardcoded.has(normalized)) {
        seenHardcoded.add(normalized);
        if (hardcodedMatches.length < 6) hardcodedMatches.push(normalized);
      }
    };

    for (const expr of classExprs) {
      twArbitraryColorRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = twArbitraryColorRe.exec(expr.text)) !== null) {
        recordHardcoded(codeClean, expr.index + m.index, m[1]!);
      }
    }

    if (codeClean) {
      inlineStyleColorRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = inlineStyleColorRe.exec(codeClean)) !== null) {
        recordHardcoded(codeClean, m.index, m[1]!);
      }
    }

    const isToneTokenDefinitionSheet =
      /--tone-bg\s*:/.test(cssClean) && /--tone-ink\s*:/.test(cssClean);
    if (cssClean && !isToneTokenDefinitionSheet) {
      const nonTokenCss = maskPrintMediaBlocks(maskCssCustomPropertyDeclarations(cssClean));
      cssPropColorRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = cssPropColorRe.exec(nonTokenCss)) !== null) {
        recordHardcoded(cssClean, m.index, m[1]!);
      }
    }

    if (hardcodedMatches.length > 0) {
      pushViolation(
        "TONE-015",
        "MUST",
        "hardcoded-color-literal",
        `MUST NOT hardcode color literals (${hardcodedMatches.join(", ")}) in UI styles; consume semantic \`--tone-*\` CSS variables from \`tokens.css\`.`,
        {
          line: firstHardcodedLine,
          snippet: firstHardcodedSnippet,
          matches: hardcodedMatches,
        }
      );
    }
  }

  // TONE-016 (MUST, Tone UI): Polarity token isolation — never pair inverting `--tone-ink-on-primary`
  // or `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, etc.)
  if (isTone) {
    const coloredSurfaceCssRe =
      /background(?:-color)?\s*:[^;{}]*var\(\s*(?:--tone-control-accent|--tone-(?:accent|danger|success|warning|info|ai)(?:-solid|-active|-hover)?)\b/i;
    const coloredSurfaceTwRe =
      /\bbg-\[var\(\s*(?:--tone-control-accent|--tone-(?:accent|danger|success|warning|info|ai)(?:-solid|-active|-hover)?)(?:\s*,|\s*\))/i;
    const invertingPrimaryTokenRe = /--tone-(?:ink-on-primary|bevel-primary)\b/;

    let polarityLoc: ViolationLocation | undefined;

    // 1. Check CSS leaf rule blocks (blocks with no nested `{`)
    for (const block of cssClean.matchAll(/\{([^{}]+)\}/g)) {
      const body = block[1] ?? "";
      if (coloredSurfaceCssRe.test(body) && invertingPrimaryTokenRe.test(body)) {
        const line = lineNumberAt(cssClean, block.index ?? 0);
        polarityLoc = { line, snippet: lineSnippetAt(cssClean, line) };
        break;
      }
    }

    // 2. Check individual string literals in code (strip ${...} from template literals so
    //    opposite ternary branches inside template expressions never cross-contaminate)
    if (!polarityLoc && codeClean) {
      const staticLiteralChunks: LocatedSpan[] = [];
      let i = 0;
      const len = codeClean.length;
      while (i < len) {
        const ch = codeClean[i]!;
        if (ch === '"' || ch === "'") {
          const quote = ch;
          const start = i;
          i++;
          while (i < len) {
            if (codeClean[i] === "\\") {
              i += 2;
              continue;
            }
            if (codeClean[i] === quote) {
              i++;
              break;
            }
            i++;
          }
          staticLiteralChunks.push({ text: codeClean.slice(start, i), index: start });
          continue;
        }
        if (ch === "`") {
          const tplStart = i;
          let staticParts = "";
          i++;
          while (i < len) {
            if (codeClean[i] === "\\") {
              staticParts += codeClean.slice(i, i + 2);
              i += 2;
              continue;
            }
            if (codeClean[i] === "`") {
              i++;
              break;
            }
            if (codeClean[i] === "$" && codeClean[i + 1] === "{") {
              // Skip past ${...} while still harvesting nested quoted strings inside it
              i += 2;
              let depth = 1;
              let innerQuote: '"' | "'" | null = null;
              let innerStart = -1;
              while (i < len && depth > 0) {
                const c = codeClean[i]!;
                if (innerQuote) {
                  if (c === "\\") {
                    i += 2;
                    continue;
                  }
                  if (c === innerQuote) {
                    staticLiteralChunks.push({
                      text: codeClean.slice(innerStart, i + 1),
                      index: innerStart,
                    });
                    innerQuote = null;
                  }
                } else if (c === '"' || c === "'") {
                  innerQuote = c;
                  innerStart = i;
                } else if (c === "{") {
                  depth++;
                } else if (c === "}") {
                  depth--;
                }
                i++;
              }
              staticParts += " ";
              continue;
            }
            staticParts += codeClean[i]!;
            i++;
          }
          if (staticParts) staticLiteralChunks.push({ text: staticParts, index: tplStart });
          continue;
        }
        i++;
      }

      for (const literal of staticLiteralChunks) {
        if (
          (coloredSurfaceTwRe.test(literal.text) || coloredSurfaceCssRe.test(literal.text)) &&
          invertingPrimaryTokenRe.test(literal.text)
        ) {
          const line = lineNumberAt(codeClean, literal.index);
          polarityLoc = { line, snippet: lineSnippetAt(codeClean, line) };
          break;
        }
      }
    }

    // 3. Check inline style objects `{ backgroundColor: "var(--tone-accent...)", color: "var(--tone-ink-on-primary)" }`
    if (!polarityLoc && codeClean) {
      for (const objMatch of codeClean.matchAll(/\{[^{}]+\}/g)) {
        const obj = objMatch[0];
        if (
          /background(?:Color)?\s*:\s*["']var\(\s*(?:--tone-control-accent|--tone-(?:accent|danger|success|warning|info|ai)(?:-solid|-active|-hover)?)\b/.test(
            obj
          ) &&
          invertingPrimaryTokenRe.test(obj)
        ) {
          const line = lineNumberAt(codeClean, objMatch.index ?? 0);
          polarityLoc = { line, snippet: lineSnippetAt(codeClean, line) };
          break;
        }
      }
    }

    if (polarityLoc) {
      pushViolation(
        "TONE-016",
        "MUST",
        "polarity-token-mismatch",
        "MUST NOT pair inverting `--tone-ink-on-primary` or `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`); use `--tone-ink-on-accent` / `--tone-ink-on-danger` and `--tone-bevel-solid` instead.",
        polarityLoc
      );
    }
  }

  // TONE-017 (MUST, Tone UI): Detect undefined/hallucinated `var(--tone-*)` references when declaredVars is provided
  if (isTone && input.declaredVars && input.declaredVars.size > 0) {
    const localDeclared = new Set<string>(input.declaredVars);
    for (const m of cssClean.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)) {
      localDeclared.add(m[1]!);
    }
    const unknownTokens: string[] = [];
    const seenUnknown = new Set<string>();
    const suggestionParts: string[] = [];
    let firstUnknownLine: number | undefined;
    let firstUnknownSnippet: string | undefined;
    const toneVarRefRe = /var\(\s*(--tone-[a-zA-Z0-9_-]+)(?:\s*,[^)]*)?\)/g;

    for (const src of sources) {
      toneVarRefRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = toneVarRefRe.exec(src)) !== null) {
        const varName = m[1]!;
        if (localDeclared.has(varName) || RUNTIME_CSS_VARS_ALLOWLIST.has(varName)) continue;
        if (firstUnknownLine === undefined) {
          firstUnknownLine = lineNumberAt(src, m.index);
          firstUnknownSnippet = lineSnippetAt(src, firstUnknownLine);
        }
        if (!seenUnknown.has(varName)) {
          seenUnknown.add(varName);
          if (unknownTokens.length < 6) {
            unknownTokens.push(varName);
            const hint = findClosestToneToken(varName, localDeclared);
            suggestionParts.push(hint ? `\`${varName}\` -> \`${hint}\`` : `\`${varName}\``);
          }
        }
      }
    }

    if (unknownTokens.length > 0) {
      pushViolation(
        "TONE-017",
        "MUST",
        "undefined-tone-var",
        `MUST NOT reference undefined/hallucinated Tone UI CSS variable(s): ${suggestionParts.join(", ")}. Verify exact token names in \`tokens.css\`.`,
        {
          line: firstUnknownLine,
          snippet: firstUnknownSnippet,
          matches: unknownTokens,
        }
      );
    }
  }

  const mustCount = violations.filter((v) => v.level === "MUST").length;
  const shouldCount = violations.filter((v) => v.level === "SHOULD").length;

  return {
    passed: mustCount === 0,
    mustCount,
    shouldCount,
    violations,
  };
}
