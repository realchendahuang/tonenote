/* ==========================================================================
 * Tone UI · RFC 2119 Brand House UI Compliance Rule Engine
 *
 * Shared deterministic redline checks consumed by Remote MCP (`audit_ui_compliance`),
 * CI scripts, and unit tests. Separates mandatory `MUST` failures from advisory
 * `SHOULD` warnings.
 * ========================================================================== */

export type Rfc2119Level = "MUST" | "SHOULD";

export interface ComplianceRuleViolation {
  ruleId: string;
  level: Rfc2119Level;
  pattern: string;
  message: string;
}

export interface AuditBrandRulesInput {
  slug: string;
  css?: string;
  code?: string;
}

export interface AuditBrandRulesResult {
  passed: boolean;
  mustCount: number;
  shouldCount: number;
  violations: ComplianceRuleViolation[];
}

/**
 * Strips `/* ... *\/` block comments, `// ...` line comments, and `<!-- ... -->`
 * HTML/Vue/Svelte template comments while preserving string literals (`"..."`, `'...'`, `` `...` ``)
 * and unquoted URI schemes (`https://`, `http://`, etc.) so URLs never mask redline violations.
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

/**
 * Extracts `className=...`, `class=...`, `:class=...`, and `v-bind:class=...` attribute expressions
 * (quoted strings, template literals, and `{...}` blocks) across TSX, Vue SFC, Svelte, and HTML
 * so multi-line arrays and template literals are checked without cross-element false positives.
 */
function findClassNameExpressions(source: string): string[] {
  const results: string[] = [];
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
          results.push(source.slice(valStart, i + 1));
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
            results.push(source.slice(valStart, i + 1));
            break;
          }
        }
        i++;
      }
    }
  }
  return results;
}

/**
 * Extracts top-level styling attributes (`className`, `class`, `style`, `fontSize`, `font-size`)
 * per JSX/HTML opening tag, ignoring nested JSX elements passed via unrelated props.
 */
function extractJsxTagStylingBlocks(source: string): string[] {
  const results: string[] = [];
  const startRe = /<([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/g;
  let m: RegExpExecArray | null;
  while ((m = startRe.exec(source)) !== null) {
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
          results.push(parts.join(" "));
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
 * Evaluates submitted CSS and TSX/JSX snippets against Tone UI's RFC 2119
 * Brand House design-system redlines (`docs/05-brand-design-system-spec.md`).
 */
export function auditBrandComplianceRules(input: AuditBrandRulesInput): AuditBrandRulesResult {
  const isTone = input.slug.trim().toLowerCase() === "tone";
  const cssClean = stripComments(input.css ?? "");
  const codeClean = stripComments(input.code ?? "");
  const combined = `${cssClean}\n${codeClean}`;
  const violations: ComplianceRuleViolation[] = [];

  // TONE-001 (MUST): Ban transition-all / transition: all
  if (/\btransition-all\b|\btransition\s*:\s*all\b/i.test(combined)) {
    violations.push({
      ruleId: "TONE-001",
      level: "MUST",
      pattern: "transition-all",
      message:
        "MUST NOT use `transition-all`; animate only explicit properties such as `transition-colors` or `transition-[background-color,border-color,color,box-shadow,transform]`.",
    });
  }

  // TONE-002 (MUST, Tone UI): Ban Serif/Songti UI shortcuts & Cal Sans
  if (
    isTone &&
    /\bfont-serif\b|\bCal\s+Sans\b|\bSongti\b|\bSTSong\b|\bSimSun\b|\bNoto\s+Serif\b/i.test(
      combined
    )
  ) {
    violations.push({
      ruleId: "TONE-002",
      level: "MUST",
      pattern: "banned-font-family",
      message:
        "MUST NOT use serif/Songti fonts or `Cal Sans` in Tone UI product interfaces; consume `--tone-font-sans` (Inter v4.1 + MiSans VF / HarmonyOS Sans / OPPO Sans 4.0), `--tone-font-display` (Instrument Sans), or `--tone-font-mono` (IBM Plex Mono).",
    });
  }

  // TONE-010 (MUST, Tone UI): Ban hotlinking tonenote.chendahuang.com/fonts/* in downstream apps
  if (isTone && /tonenote\.chendahuang\.com\/fonts\//i.test(combined)) {
    violations.push({
      ruleId: "TONE-010",
      level: "MUST",
      pattern: "font-hotlink",
      message:
        "MUST NOT hotlink `tonenote.chendahuang.com/fonts/*` (same-origin site assets only); bundle fonts locally inside your own project via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json` (`@fontsource-variable/instrument-sans`, `inter-ui`, `@luzixu/mi-sans` / `@luzixu/harmonyos-sans` / `@luzixu/oppo-sans`, `@ibm/plex-mono`).",
    });
  }

  // TONE-003 (MUST, Tone UI): Ban heavy 700-900 font-weight bloat
  if (
    isTone &&
    /\bfont-(?:bold|extrabold|black)\b|\bfont-weight\s*:\s*(?:800|900)\b/i.test(combined)
  ) {
    violations.push({
      ruleId: "TONE-003",
      level: "MUST",
      pattern: "heavy-font-weight",
      message:
        "MUST keep Tone UI weights disciplined at `400 / 500 / 600`; avoid `font-bold`, `font-extrabold`, `font-black`, or `font-weight: 800/900`.",
    });
  }

  // TONE-004 (MUST): Ban raw outline-none without focus-visible recovery
  const hasRawOutlineNone = /\boutline-none\b|\boutline\s*:\s*(?:none|0)\b/i.test(combined);
  const hasFocusVisibleRecovery =
    /focus-visible:|focus-visible\b|\btone-focus\b|\btone-input-focus\b|--tone-shadow-focus/i.test(
      combined
    );
  if (hasRawOutlineNone && !hasFocusVisibleRecovery) {
    violations.push({
      ruleId: "TONE-004",
      level: "MUST",
      pattern: "unguarded-outline-none",
      message:
        "MUST NOT strip keyboard focus with `outline-none` without `:focus-visible` recovery; apply `.tone-focus` or `var(--tone-shadow-focus)`.",
    });
  }

  // TONE-005 (MUST, Tone UI): Ban arbitrary giant z-index values instead of --tone-z-*
  if (
    isTone &&
    /\bz-\[\s*(?:99|999|9999|[1-9]\d{2,})\s*\]|\bz-index\s*:\s*(?:[1-9]\d{2,})\b/i.test(combined)
  ) {
    violations.push({
      ruleId: "TONE-005",
      level: "MUST",
      pattern: "arbitrary-z-index",
      message:
        "MUST consume Tone UI's 8-step layering tokens (`--tone-z-base` 0 through `--tone-z-tooltip` 80) instead of arbitrary `z-[999]` / `z-index: 9999`.",
    });
  }

  // TONE-006 (MUST, Tone UI): Ban direct Tier-1 primitive neutral color tokens in product code
  if (isTone && /var\(\s*--tone-neutral-[0-9]+\b/.test(codeClean)) {
    violations.push({
      ruleId: "TONE-006",
      level: "MUST",
      pattern: "primitive-neutral-leak",
      message:
        "MUST consume Tier-2 semantic tokens (`--tone-bg-*`, `--tone-ink-*`, `--tone-border-*`) instead of raw Tier-1 `--tone-neutral-*` primitives in product UI.",
    });
  }

  // TONE-007 (SHOULD, Tone UI): Warn when raw backdrop-blur is used outside ToneGlass / overlay chrome
  const hasRawBackdropBlur = /\bbackdrop-blur(?:-[a-z0-9[\]]+)?\b/i.test(codeClean);
  const hasOverlayGlassContext =
    /\bToneGlass\b|\btone-glass\b|dialog|popover|sheet|drawer|command|header|dock|tooltip|toast/i.test(
      codeClean
    );
  if (isTone && hasRawBackdropBlur && !hasOverlayGlassContext) {
    violations.push({
      ruleId: "TONE-007",
      level: "SHOULD",
      pattern: "layout-glass-spam",
      message:
        "SHOULD reserve `backdrop-blur` / `ToneGlass` strictly for floating overlays (headers, docks, popovers, dialogs, command palettes); keep layout cards crisp opaque `--tone-bg-surface`.",
    });
  }

  // TONE-008 (MUST, Tone UI): Ban deprecated WebGL2 liquid glass APIs & attributes removed in v12.0
  if (
    isTone &&
    /\b(?:ToneLiquidLayer|ToneLiquidPopup|ToneLiquidSurface|ToneLiquidLens|ToneLiquidCheckbox|ToneLiquidSlider|ToneLiquidSwitch|toneSweepPage|toneGatherPage|toneLeanPage|tonePullPage|getToneLiquidEngine)\b|\bdata-tone-glass-(?:skip|pick|item|preset|shadow)\b/.test(
      combined
    )
  ) {
    violations.push({
      ruleId: "TONE-008",
      level: "MUST",
      pattern: "deprecated-webgl2-glass",
      message:
        "MUST NOT use removed WebGL2 liquid-glass components or `data-tone-glass-skip/pick` attributes; use pure CSS `<ToneGlass>` (overlays only) and standard atomic components.",
    });
  }

  // TONE-009 (MUST, Tone UI): Enforce hard 12px typography floor & ban AI-slop micro uppercase eyebrows
  if (isTone) {
    const sub12TwRe =
      /(?:^|[^a-zA-Z0-9_-])text-\[\s*(?:length\s*:\s*)?(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*\]/i;
    const sub12CssRe =
      /(?:^|[^a-zA-Z0-9_-])font-size\s*:\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)px|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\b/i;
    const sub12SvgAttrRe =
      /(?:^|[^a-zA-Z0-9_-])font-size\s*=\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])/i;
    const sub12JsRe =
      /(?:^|[^a-zA-Z0-9_-])fontSize\s*(?::|=)\s*(?:\{\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z])|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["'])\s*\}|["']\s*(?:(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?:px)?|0?\.(?:[0-6]\d*|7[0-4]\d*)rem)\s*["']|(?:(?:1[01]|[0-9])(?:\.\d+)?|\.\d+)(?![0-9.%a-zA-Z]))/;

    const hasSub12PxFontSize =
      sub12TwRe.test(combined) ||
      sub12CssRe.test(combined) ||
      sub12SvgAttrRe.test(combined) ||
      sub12JsRe.test(codeClean);

    // Match deprecated `--tone-text-2xs` usage while ignoring CSS custom property declarations (`--tone-text-2xs: ...`)
    const hasDeprecated2xsUsage = /--tone-text-2xs(?![a-zA-Z0-9_-])(?!\s*:)/.test(combined);

    // Match micro-text ALL-CAPS tracked eyebrows (`text-xs` / `12px` / `0.75rem` / `--tone-text-xs` + `uppercase` + `tracking-*`)
    const tinyEyebrowSizeRe =
      /(?:^|[^a-zA-Z0-9_-])(?:text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*\]|fontSize\s*(?::|=)\s*(?:\{\s*(?:12(?:\.0+)?(?![0-9.%a-zA-Z])|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["'])\s*\}|["']\s*(?:12(?:\.0+)?(?:px)?|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*["']|12(?:\.0+)?(?![0-9.%a-zA-Z]))|font-size\s*:\s*(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\b)/;
    const uppercaseRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
    const trackingRe = /(?:^|[^a-zA-Z0-9_-])tracking-/;
    const isMicroEyebrow = (chunk: string) =>
      tinyEyebrowSizeRe.test(chunk) && uppercaseRe.test(chunk) && trackingRe.test(chunk);
    const hasMicroUppercaseEyebrow =
      combined.split(/\r?\n/).some(isMicroEyebrow) ||
      findClassNameExpressions(codeClean).some(isMicroEyebrow) ||
      extractJsxTagStylingBlocks(codeClean).some(isMicroEyebrow);

    if (hasSub12PxFontSize || hasDeprecated2xsUsage || hasMicroUppercaseEyebrow) {
      violations.push({
        ruleId: "TONE-009",
        level: "MUST",
        pattern: "micro-typography-floor",
        message:
          "MUST enforce Tone UI's 12px typography floor and ban AI-slop eyebrows: MUST NOT use sub-12px font sizes (`< 12px` / deprecated `--tone-text-2xs`) or stack `uppercase` + `tracking-*` onto `text-xs` / `12px` labels. Use `--tone-text-base` (15px) / `--tone-text-caption` (14px) for primary copy and `--tone-text-sm` (13px) for secondary UI.",
      });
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

    // 1. Check CSS leaf rule blocks (blocks with no nested `{`)
    let hasPolarityMismatch = false;
    for (const block of cssClean.matchAll(/\{([^{}]+)\}/g)) {
      const body = block[1] ?? "";
      if (coloredSurfaceCssRe.test(body) && invertingPrimaryTokenRe.test(body)) {
        hasPolarityMismatch = true;
        break;
      }
    }

    // 2. Check individual string literals in code (strip ${...} from template literals so
    //    opposite ternary branches inside template expressions never cross-contaminate)
    if (!hasPolarityMismatch && codeClean) {
      const staticLiteralChunks: string[] = [];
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
          staticLiteralChunks.push(codeClean.slice(start, i));
          continue;
        }
        if (ch === "`") {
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
                    staticLiteralChunks.push(codeClean.slice(innerStart, i + 1));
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
          if (staticParts) staticLiteralChunks.push(staticParts);
          continue;
        }
        i++;
      }

      for (const literal of staticLiteralChunks) {
        if (
          (coloredSurfaceTwRe.test(literal) || coloredSurfaceCssRe.test(literal)) &&
          invertingPrimaryTokenRe.test(literal)
        ) {
          hasPolarityMismatch = true;
          break;
        }
      }
    }

    // 3. Check inline style objects `{ backgroundColor: "var(--tone-accent...)", color: "var(--tone-ink-on-primary)" }`
    if (!hasPolarityMismatch && codeClean) {
      for (const objMatch of codeClean.matchAll(/\{[^{}]+\}/g)) {
        const obj = objMatch[0];
        if (
          /background(?:Color)?\s*:\s*["']var\(\s*(?:--tone-control-accent|--tone-(?:accent|danger|success|warning|info|ai)(?:-solid|-active|-hover)?)\b/.test(
            obj
          ) &&
          invertingPrimaryTokenRe.test(obj)
        ) {
          hasPolarityMismatch = true;
          break;
        }
      }
    }

    if (hasPolarityMismatch) {
      violations.push({
        ruleId: "TONE-016",
        level: "MUST",
        pattern: "polarity-token-mismatch",
        message:
          "MUST NOT pair inverting `--tone-ink-on-primary` or `--tone-bevel-primary` with non-inverting colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`, `--tone-warning*`, `--tone-info*`, `--tone-ai*`); use `--tone-ink-on-accent` / `--tone-ink-on-danger` and `--tone-bevel-solid` instead.",
      });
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
