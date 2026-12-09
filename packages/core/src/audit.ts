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

function stripComments(input: string): string {
  return input.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/[^\n]*/g, " ");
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
        "MUST NOT use serif/Songti fonts or `Cal Sans` in Tone UI product interfaces; consume `--tone-font-sans` (Geist + Tone CJK Sans) or `--tone-font-mono`.",
    });
  }

  // TONE-003 (MUST, Tone UI): Ban heavy 800-900 font-weight bloat
  if (isTone && /\bfont-(?:extrabold|black)\b|\bfont-weight\s*:\s*(?:800|900)\b/i.test(combined)) {
    violations.push({
      ruleId: "TONE-003",
      level: "MUST",
      pattern: "heavy-font-weight",
      message:
        "MUST keep Tone UI weights disciplined at `400 / 500 / 600`; avoid `font-extrabold`, `font-black`, or `font-weight: 800/900`.",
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

  const mustCount = violations.filter((v) => v.level === "MUST").length;
  const shouldCount = violations.filter((v) => v.level === "SHOULD").length;

  return {
    passed: mustCount === 0,
    mustCount,
    shouldCount,
    violations,
  };
}
