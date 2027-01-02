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
  /** Crisp, drop-in mechanical repair instruction for AI agents (never requires guessing). */
  fixHint?: string;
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
    level: "MUST",
    pattern: "layout-glass-spam",
    summary:
      'Reserve glass strictly for floating overlays (.tone-glass-bar / .tone-glass-floating / .tone-glass-pill-active); ban layout-card glass, .tone-glass-vessel, tier="vessel", preset="card", and raw backdrop-blur outside overlays',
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
      "Ban AI-slop microcopy: 12px <p> captions, 01 · numbered eyebrows, uppercase tracked headers, show-and-tell filler subtitles, and cliché dummy placeholders (Acme / Lorem ipsum / 示例标题 / name@company.com)",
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
  {
    id: "TONE-018",
    level: "MUST",
    pattern: "tailwind-default-geometry",
    summary:
      "Enforce Apple G² continuous geometry (MUST in all modes): ban raw Tailwind radii (rounded-xs..4xl, rounded-[Npx]), inline/CSS borderRadius pixel literals, stale superellipse(1.35), and non-circular rounded-full capsules; replace default Tailwind shadows (shadow-xs..2xl) with --tone-shadow-* tokens",
  },
  {
    id: "TONE-019",
    level: "SHOULD",
    pattern: "styled-raw-native-control",
    summary:
      "Adopt Tone* components over heavily hand-styled native controls and blocking alert/confirm/prompt dialogs (use ToneToaster + Undo or ToneConfirmDialog), and guard Enter-to-submit inputs with CJK IME isComposing checks",
  },
  {
    id: "TONE-020",
    level: "SHOULD",
    pattern: "nested-border-wireframe",
    summary:
      "Eliminate nested bordered rounded containers (border-in-border wireframe cards) and vertical-centering jump hazards (my-auto / place-items-center / items-center / justify-center) on containers wrapping ToneTabs, ToneCollapsible, ToneAccordion, ToneCollapse, or role=tablist",
  },
  {
    id: "TONE-021",
    level: "MUST",
    pattern: "banned-hodgepodge-variant",
    summary:
      "Ban retired multi-skin variants, non-card ToneCard radii (only md|lg allowed), and backdoor props across Button, Card, Badge, Accordion, Tabs/Segmented/ToggleGroup/Toolbar, Input/Select, Glass, and Dialog/Popover",
  },
  {
    id: "TONE-022",
    level: "MUST",
    pattern: "no-primitive-skin-hack",
    summary:
      "Ban deep [data-slot]/[role] skin override selectors, consumer-side hand-rolled .tone-glass-pill-active fake switchers on <button>, and manual gray-track/solid-block role=tablist switchers",
  },
  {
    id: "TONE-023",
    level: "MUST",
    pattern: "no-neon-glow-or-inline-blur",
    summary:
      "Ban neon colored drop-shadow(0 0 ...) glows and inline backdropFilter/WebkitBackdropFilter double-blur hacks",
  },
  {
    id: "TONE-024",
    level: "MUST",
    pattern: "no-pastel-status-or-dot-slop",
    summary:
      "Ban pastel status boxes (--tone-*-soft + --tone-*-border on inline tags/badges/notices), retired .tone-badge-dot / <ToneBadge dot>, pulsing status dots, and Sparkles/Wand2 AI tropes; use 1.5px optical linear micro-icons",
  },
] as const;

export interface RuntimeAuditRuleCatalogEntry {
  readonly id: string;
  readonly layer: "visual" | "motion";
  readonly severity: "error" | "warn";
  readonly pattern: string;
  readonly summary: string;
}

/**
 * Layer 2 — 16 Real-Browser Runtime Visual DOM/CSS Guards (`TONE-VIS-*`).
 * Mirrors `TONE_INSPECTOR_RULE_IDS` in `packages/vanilla/src/inspector.ts` 1:1.
 */
export const TONE_VISUAL_AUDIT_RULES_CATALOG: readonly RuntimeAuditRuleCatalogEntry[] = [
  {
    id: "TONE-VIS-TOKENS",
    layer: "visual",
    severity: "error",
    pattern: "missing-root-tokens",
    summary:
      "Require :root to resolve --tone-bg, --tone-bg-surface, and --tone-ink semantic variables",
  },
  {
    id: "TONE-VIS-FONT",
    layer: "visual",
    severity: "error",
    pattern: "computed-banned-font",
    summary: "Reject computed serif, Songti, Arial, or Cal Sans UI font stacks",
  },
  {
    id: "TONE-VIS-CONTRAST",
    layer: "visual",
    severity: "error",
    pattern: "hit-stack-wcag-contrast",
    summary:
      "Enforce real WCAG 2.1 AA contrast (4.5:1 normal / 3.0:1 large) via Range + elementsFromPoint hit-stack backdrop, oklch() parsing, and ::placeholder checks",
  },
  {
    id: "TONE-VIS-TYPOGRAPHY",
    layer: "visual",
    severity: "error",
    pattern: "computed-typography-floor",
    summary:
      "Enforce computed >= 12px floor, 400/500/600 weights only, and zero micro ALL-CAPS eyebrows (exempting zero-size & scaled-down elements)",
  },
  {
    id: "TONE-VIS-NESTED-CARD",
    layer: "visual",
    severity: "error",
    pattern: "nested-bordered-surfaces",
    summary:
      "Detect nested visible bordered/shadowed cards (exempting single-side inset seams & Dark --tone-specular-top) and excessive unframed card walls",
  },
  {
    id: "TONE-VIS-RAW-CONTROL",
    layer: "visual",
    severity: "warn",
    pattern: "unmigrated-native-control",
    summary: "Detect native unstyled form controls that bypass Tone UI tokens or .tone-app floor",
  },
  {
    id: "TONE-VIS-OVERFLOW",
    layer: "visual",
    severity: "error",
    pattern: "horizontal-viewport-overflow",
    summary:
      "Reject horizontal page overflow (> viewportWidth + 2px) and report top-3 widest offending selectors",
  },
  {
    id: "TONE-VIS-DARK-ELEVATION",
    layer: "visual",
    severity: "error",
    pattern: "dark-elevation-monotonicity",
    summary:
      "Verify Dark Mode obsidian elevation rises monotonically from ground to elevated layers with zero white-card glare",
  },
  {
    id: "TONE-VIS-STATUS-SLOP",
    layer: "visual",
    severity: "error",
    pattern: "runtime-status-dots-and-pastel-pills",
    summary:
      "Catch rendered status dots, pulsing indicators, pastel colored status capsules, and repeated icon-badge circles",
  },
  {
    id: "TONE-VIS-WEIGHT-BALANCE",
    layer: "visual",
    severity: "warn",
    pattern: "heavy-weight-overuse",
    summary:
      "Flag pages where >= 35% of copy is >= 600 weight, >= 75% is >= 500 weight, or >= 3 oversized heavy display numbers compete on screen",
  },
  {
    id: "TONE-VIS-STUCK",
    layer: "visual",
    severity: "error",
    pattern: "stuck-opacity-or-broken-image",
    summary:
      "Catch above-the-fold visible content stuck at alpha < 0.05 (orphaned reveals) and broken images with naturalWidth === 0",
  },
  {
    id: "TONE-VIS-MOBILE-ERGONOMICS",
    layer: "visual",
    severity: "error",
    pattern: "mobile-input-zoom-and-nav-density",
    summary:
      "On mobile viewports (<= 480px), reject < 16px text inputs (iOS auto-zoom) and overcrowded fixed bottom navigation bars",
  },
  {
    id: "TONE-VIS-DIALOG-ACTIONS",
    layer: "visual",
    severity: "error",
    pattern: "clipped-dialog-submit-actions",
    summary:
      "Verify open form dialogs keep primary submit/footer actions visible inside the viewport and unclipped by inner scroll containers",
  },
  {
    id: "TONE-VIS-TRACK-PROPORTION",
    layer: "visual",
    severity: "warn",
    pattern: "chunky-slider-or-progress-track",
    summary:
      "Flag overly thick slider (> 6.5px) and progress/meter (> 10.5px) inner tracks that break Tone UI hairline proportion",
  },
  {
    id: "TONE-VIS-TIGHT-LEADING",
    layer: "visual",
    severity: "warn",
    pattern: "cramped-multiline-leading",
    summary:
      "Flag multiline prose with tight line-height (< 1.4 CJK or < 1.3 Latin) that degrades reading comfort",
  },
  {
    id: "TONE-VIS-BILINGUAL-LEAK",
    layer: "visual",
    severity: "warn",
    pattern: "untranslated-prose-leak",
    summary:
      "Detect untranslated English sentences leaked inside zh-CN prose outside code blocks and explicit [lang] subtrees",
  },
  {
    id: "TONE-VIS-G2",
    layer: "visual",
    severity: "error",
    pattern: "apple-g2-continuous-curvature",
    summary:
      "Enforce Apple G² --tone-g2-scale optical compensation, superellipse(1.75) rectangular corners, superellipse(1.06) capsules, and round 1:1 circles in live Chromium DOM",
  },
] as const;

/**
 * Layer 3 — 12 Real-Browser Runtime Motion Accident Guards (`TONE-MOT-001`..`012`).
 * Mirrors `TONE_MOTION_RULE_IDS` in `scripts/motion-audit-core/rules.ts` 1:1.
 */
export const TONE_MOTION_AUDIT_RULES_CATALOG: readonly RuntimeAuditRuleCatalogEntry[] = [
  {
    id: "TONE-MOT-001",
    layer: "motion",
    severity: "error",
    pattern: "scale-from-zero",
    summary: "Reject scale(0) or near-zero pop-in entrances on UI panels and overlays",
  },
  {
    id: "TONE-MOT-002",
    layer: "motion",
    severity: "error",
    pattern: "non-uniform-scale",
    summary:
      "Reject aspect-distorting non-uniform scale transforms (>= 1.35x ratio) on content containers",
  },
  {
    id: "TONE-MOT-003",
    layer: "motion",
    severity: "error",
    pattern: "scroll-flash-replay",
    summary:
      "Reject scroll reveals that flash visible before hiding and replaying entrance animations",
  },
  {
    id: "TONE-MOT-004",
    layer: "motion",
    severity: "error",
    pattern: "reduced-motion-ignored",
    summary:
      "Enforce prefers-reduced-motion: reduce eliminates spatial transform/scale motion across page load, overlays, and actions",
  },
  {
    id: "TONE-MOT-005",
    layer: "motion",
    severity: "error",
    pattern: "overlay-missing-enter-or-exit",
    summary:
      "Verify dialogs, popovers, sheets, and drawers cleanly transition both entry and exit without abrupt unmount snaps",
  },
  {
    id: "TONE-MOT-006",
    layer: "motion",
    severity: "error",
    pattern: "overlay-rapid-toggle-stuck",
    summary:
      "Verify rapid open/close toggling (60ms cadence) never leaves overlays stuck visible or orphaned",
  },
  {
    id: "TONE-MOT-007",
    layer: "motion",
    severity: "error",
    pattern: "instant-mode-motion-leak",
    summary:
      'Verify data-tone-motion="instant" collapses all non-infinite UI transitions and animations to true 0ms',
  },
  {
    id: "TONE-MOT-008",
    layer: "motion",
    severity: "warn",
    pattern: "overlay-timer-desync",
    summary:
      "Flag hardcoded setTimeout unmounts that cut off CSS/WAAPI exit animations > 30ms early",
  },
  {
    id: "TONE-MOT-009",
    layer: "motion",
    severity: "warn",
    pattern: "runtime-transition-all-or-layout-props",
    summary:
      "Flag live stylesheets or animations transitioning all or layout-reflow properties (width, height, top, left, right, bottom, inset)",
  },
  {
    id: "TONE-MOT-010",
    layer: "motion",
    severity: "warn",
    pattern: "overlay-a11y-focus-scroll-esc-anchor",
    summary:
      "Verify modal focus trap/return, body scroll lock, Escape dismissal, and anchored popover positioning",
  },
  {
    id: "TONE-MOT-011",
    layer: "motion",
    severity: "warn",
    pattern: "motion-feel-accidents",
    summary:
      "Flag slower-than-enter exits, uninterruptible loops, missing press feedback, or main-thread script-driven motion",
  },
  {
    id: "TONE-MOT-012",
    layer: "motion",
    severity: "warn",
    pattern: "interactive-motion-jank-and-reduced-rules",
    summary:
      "Flag missing @media (prefers-reduced-motion) rules, Long Animation Frames (LoAF) jank, static motion films, or runtime errors",
  },
] as const;

export const TONE_TOTAL_AUDIT_RULE_COUNT =
  TONE_AUDIT_RULES_CATALOG.length +
  TONE_VISUAL_AUDIT_RULES_CATALOG.length +
  TONE_MOTION_AUDIT_RULES_CATALOG.length;

export type AuditComplianceMode = "standard" | "align";

export interface AuditBrandRulesInput {
  slug: string;
  css?: string;
  code?: string;
  /** Optional relative or absolute file path for context-aware checks (e.g. primitive internals vs consumer code). */
  filePath?: string;
  /** Optional declared CSS custom property set (e.g. from tokens.css) to enable TONE-017 undefined var(--tone-*) checks. */
  declaredVars?: ReadonlySet<string>;
  /**
   * Audit strictness mode:
   * - `"standard"` (default): evaluates `TONE-001`..`TONE-017`, `TONE-018` Apple G² continuous geometry (radii, capsules, `superellipse`, raw `borderRadius`), and `TONE-021`..`TONE-024` (`MUST` structural locks).
   * - `"align"`: enforces all 24 rules, escalating `TONE-018` shadows and `TONE-019`..`TONE-020` to `MUST`.
   */
  mode?: AuditComplianceMode;
  /**
   * When `true` in `"standard"` mode, also evaluates `TONE-018` default Tailwind shadows and `TONE-019`..`TONE-020` as `SHOULD` advisories (G² geometry remains `MUST`).
   * Always enabled (at `MUST` severity) when `mode === "align"`.
   */
  includeAlignmentRules?: boolean;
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
  fixHint?: string;
}

function buildViolationFixHint(ruleId: string, matches?: readonly string[]): string {
  const joined = matches?.join(" ") ?? "";
  switch (ruleId) {
    case "TONE-001":
      return "Replace `transition-all` with `transition-colors` (or `transition-[background-color,border-color,color,box-shadow,transform]`), or run `tone.mjs fix <file> --write`.";
    case "TONE-002":
      return "Remove serif / Songti / Cal Sans font utilities and use `font-sans` (`--tone-font-sans`), `font-display` (`--tone-font-display`), or `font-mono` (`--tone-font-mono`).";
    case "TONE-003":
      return "Replace `font-bold` / `font-extrabold` / `font-black` / `700..900` with `font-semibold` (600) or `font-medium` (500), or run `tone.mjs fix <file> --write`.";
    case "TONE-004":
      return "Add `tone-focus` (or `focus-visible:outline-none focus-visible:shadow-[var(--tone-shadow-focus)]`) wherever `outline-none` is used.";
    case "TONE-005":
      return "Replace arbitrary z-index with semantic layer token: `z-[var(--tone-z-sticky)]` (20), `z-[var(--tone-z-popover)]` (50), `z-[var(--tone-z-modal)]` (60), or `z-[var(--tone-z-tooltip)]` (80).";
    case "TONE-006":
      return "Replace raw `var(--tone-neutral-*)` with Tier-2 semantic tokens: `var(--tone-bg)`, `var(--tone-bg-surface)`, `var(--tone-bg-subtle)`, `var(--tone-ink)`, `var(--tone-ink-secondary)`, or `var(--tone-border)`.";
    case "TONE-007":
      return 'Remove `variant="glass"` / `surface="glass"` / `backdrop-blur-*` / `.tone-glass-vessel` from layout cards & controls; use opaque `bg-[var(--tone-bg-surface)]` (reserve `.tone-glass-bar` / `.tone-glass-floating` for overlays only).';
    case "TONE-008":
      return 'Remove deprecated WebGL2 liquid-glass APIs (`ToneLiquid*`, `data-tone-glass-skip/pick/item/preset/shadow`) and use standard opaque Tone primitives or overlay-only `<ToneGlass tier="floating">`.';
    case "TONE-009":
      return "Raise sub-12px font sizes to `text-[12px]` (badges/kbd) or `text-[14px]` / `text-[15px]` (copy), and delete `uppercase tracking-*` micro eyebrows.";
    case "TONE-010":
      return 'Remove `tonenote.chendahuang.com/fonts/*` hotlinks and self-host via `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/fonts.json` (or `data-tone-font="system"`).';
    case "TONE-011":
      return "Run `tone.mjs fix <file> --write` to auto-migrate Tailwind palette classes to `--tone-*` tokens (`bg-[var(--tone-bg-surface)]`, `bg-[var(--tone-primary)]`, `text-[var(--tone-ink)]`, `border-[var(--tone-border)]`).";
    case "TONE-012":
      return "Remove `opacity-*` / alpha modifiers from `--tone-ink-muted` / `--tone-ink-faint`; use `text-[var(--tone-ink-muted)]` directly or `text-[var(--tone-ink-disabled)]` for disabled state.";
    case "TONE-013":
      return "Delete filler subtitles, `01 ·` numbered eyebrows, `uppercase tracking-wider`, and placeholder clichés (`Acme` / `Lorem ipsum`); raise essential `<p>` copy to `text-[14px]` (`--tone-text-caption`).";
    case "TONE-014":
      return 'Replace `@radix-ui/*` with `@base-ui/react` (or Tone UI primitives) and replace `asChild` with Base UI `render={<a href="..." />}`.';
    case "TONE-015":
      return "Replace hardcoded `#hex` / `rgb()` / `hsl()` literals with `--tone-*` tokens (`var(--tone-bg)`, `var(--tone-bg-surface)`, `var(--tone-ink)`, `var(--tone-primary)`, `var(--tone-border)`); inspect `tone.mjs tokens --slice colors`.";
    case "TONE-016":
      return "Replace `--tone-ink-on-primary` / `--tone-bevel-primary` on colored surfaces (`--tone-accent*`, `--tone-danger*`, `--tone-success*`) with `--tone-ink-on-accent` / `--tone-ink-on-danger` and `--tone-bevel-solid`.";
    case "TONE-017":
      return "Replace undefined `var(--tone-*)` with declared tokens; inspect valid slices via `tone.mjs tokens --slice colors` or `tone.mjs tokens --list`.";
    case "TONE-018":
      return "Run `tone.mjs fix <file> --write` to replace Tailwind default radii/shadows, upgrade `superellipse(1.35)` -> `superellipse(1.06)`, and swap non-circular `rounded-full` -> `rounded-[var(--tone-radius-pill)]`.";
    case "TONE-019": {
      const hints: string[] = [];
      if (/\b(?:alert|confirm|prompt)\b/i.test(joined)) {
        hints.push(
          "Replace blocking `alert()`/`confirm()`/`prompt()` with `toneToast` + Undo or `<ToneConfirmDialog />`."
        );
      }
      if (/onKeyDown|@keydown\.enter/i.test(joined)) {
        hints.push(
          "Guard Enter submit with `if (e.nativeEvent.isComposing || e.keyCode === 229) return;`."
        );
      }
      if (/<(?:button|input|select|textarea)>/i.test(joined) || hints.length === 0) {
        hints.push(
          "Replace heavily hand-styled native controls with `<ToneButton>`, `<ToneInput>`, `<ToneSelect>`, `<ToneTextarea>` (or `.tone-btn` / `.tone-input`)."
        );
      }
      return hints.join(" ");
    }
    case "TONE-020": {
      const hints: string[] = [];
      if (/>/.test(joined) && !/->/.test(joined)) {
        hints.push(
          'Remove the inner card border/shadow and use borderless recessed `bg-[var(--tone-bg-subtle)]` (or `<ToneCard variant="subtle">`).'
        );
      }
      if (/->/.test(joined)) {
        hints.push(
          "Replace vertical centering (`items-center` / `justify-center` / `my-auto`) around Tabs/Collapsible with top-anchoring (`items-start justify-start`)."
        );
      }
      return (
        hints.join(" ") ||
        'Remove nested bordered containers (`<ToneCard variant="subtle">` / `bg-[var(--tone-bg-subtle)]`) and top-anchor expandable regions (`items-start`).'
      );
    }
    case "TONE-021":
      return 'Use canonical variants only: ToneButton (`primary|secondary|ghost|destructive|link|accent`), ToneCard (`default|subtle`, radius `md|lg`), ToneBadge (`tone="neutral|accent|info|success|warning|destructive|ai"`, no `variant`/`dot`), ToneInput/Select (`default|ghost`).';
    case "TONE-022":
      return "Remove deep `[&_[data-slot=...]]` / `[&_[role=...]]` skin overrides and hand-rolled `.tone-glass-pill-active` buttons; use `<ToneTabs>`, `<ToneSegmentedControl>`, or `<ToneSelect>` directly.";
    case "TONE-023":
      return "Remove `drop-shadow(0 0 ...)` glows and inline `backdropFilter` styles; use `shadow-[var(--tone-shadow-card)]` or overlay-only `.tone-glass-floating`.";
    case "TONE-024":
      return 'Remove pastel status boxes (`--tone-*-soft` + `--tone-*-border`), `.tone-badge-dot`, pulsing dots, and `<Sparkles>`/`<Wand2>`; use `<ToneBadge tone="...">` or chromeless 1.5px linear icons.';
    default:
      return "Run `tone.mjs fix <file> --write` and inspect `tone.mjs plan` for canonical Tone UI tokens and components.";
  }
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
  "--tone-g2-scale",
  "--tone-radius-concentric",
  "--tone-page-max-w",
  "--tone-stack-gap",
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

    // Preserve string literals verbatim (with backslash escape handling),
    // while guarding against English prose apostrophes (e.g. `Don't` / `users'`)
    // in JSX/HTML text flipping string state across the rest of the file.
    if (ch === '"' || ch === "'" || ch === "`") {
      if (
        ch === "'" &&
        i > 0 &&
        /[A-Za-z0-9]/.test(input[i - 1]!) &&
        i + 1 < len &&
        /[A-Za-z]/.test(input[i + 1]!)
      ) {
        out += ch;
        i++;
        continue;
      }
      const quote = ch;
      out += ch;
      i++;
      while (i < len) {
        const c = input[i]!;
        // Single/double-quoted JS & CSS string literals cannot span unescaped newlines;
        // terminating on unescaped LF prevents an unmatched prose apostrophe from swallowing the file.
        if (quote !== "`" && c === "\n") {
          out += c;
          i++;
          break;
        }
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

interface LineOffsetIndex {
  readonly starts: number[];
}

const LINE_INDEX_CACHE = new Map<string, LineOffsetIndex>();
const MAX_LINE_INDEX_CACHE = 32;

function computeLineIndexCacheKey(source: string): string {
  // Compact 64-bit dual FNV-1a fingerprint so full source strings are never retained in cache keys.
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < source.length; i++) {
    const ch = source.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `${source.length}:${(h1 >>> 0).toString(36)}:${(h2 >>> 0).toString(36)}`;
}

function getLineOffsetIndex(source: string): LineOffsetIndex {
  const key = computeLineIndexCacheKey(source);
  const cached = LINE_INDEX_CACHE.get(key);
  if (cached) return cached;
  const starts: number[] = [0];
  for (let i = 0; i < source.length; i++) {
    if (source.charCodeAt(i) === 10) {
      starts.push(i + 1);
    }
  }
  const entry: LineOffsetIndex = { starts };
  if (LINE_INDEX_CACHE.size >= MAX_LINE_INDEX_CACHE) {
    const oldest = LINE_INDEX_CACHE.keys().next().value;
    if (oldest !== undefined) LINE_INDEX_CACHE.delete(oldest);
  }
  LINE_INDEX_CACHE.set(key, entry);
  return entry;
}

function lineNumberAt(source: string, index: number): number {
  const { starts } = getLineOffsetIndex(source);
  const clamped = Math.min(Math.max(0, index), source.length);
  let lo = 0;
  let hi = starts.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >>> 1;
    if (starts[mid]! <= clamped) {
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return Math.max(1, hi + 1);
}

function lineSnippetAt(source: string, lineNumber: number): string {
  const { starts } = getLineOffsetIndex(source);
  const idx = lineNumber - 1;
  if (idx < 0 || idx >= starts.length) return "";
  const start = starts[idx]!;
  let end = idx + 1 < starts.length ? starts[idx + 1]! - 1 : source.length;
  if (end > start && source.charCodeAt(end - 1) === 13) {
    end -= 1;
  }
  const raw = source.slice(start, end).trim();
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

const JSX_ATTR_NAME_STICKY_RE = /[A-Za-z_:@#][A-Za-z0-9_.:-]*/y;
const TAG_STYLE_ATTR_STICKY_RE =
  /(?:v-bind:class|:class|v-bind:style|:style|className|class|style|fontSize|font-size)\s*=\s*/y;

interface JsTagStylingBlock {
  tagName: string;
  text: string;
  rawTag: string;
  index: number;
  endIndex: number;
}

interface JsTagAttribute {
  name: string;
  normalizedName: string;
  rawValue: string;
  stringValue?: string;
  isBooleanShorthand: boolean;
  index: number;
}

interface JsOpeningTag {
  tagName: string;
  attrs: JsTagAttribute[];
  rawTag: string;
  index: number;
  endIndex: number;
}

function normalizeJsxAttrName(name: string): string {
  if (name.startsWith("v-bind:")) return name.slice("v-bind:".length);
  if (name.startsWith(":")) return name.slice(1);
  return name;
}

/**
 * Extracts JSX/Vue/HTML opening tags together with their top-level attributes only
 * (ignoring attributes inside nested JSX elements passed via prop expressions).
 */
function extractJsxOpeningTags(source: string): JsOpeningTag[] {
  const results: JsOpeningTag[] = [];
  const startRe = /<([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/g;
  const len = source.length;
  let m: RegExpExecArray | null;

  while ((m = startRe.exec(source)) !== null) {
    // Ignore TypeScript generics (`Array<Foo>`, `useState<string>`) and comparisons (`a<b`)
    const prevChar = m.index > 0 ? source[m.index - 1]! : "";
    if (/[A-Za-z0-9_$\])]/.test(prevChar)) continue;

    const tagName = m[1]!;
    let i = m.index + m[0].length;
    const attrs: JsTagAttribute[] = [];
    let closed = false;
    let aborted = false;

    while (i < len) {
      while (i < len && /\s/.test(source[i]!)) i++;
      if (i >= len) break;

      const ch = source[i]!;
      if (ch === ">") {
        i++;
        closed = true;
        break;
      }
      if (ch === "/" && source[i + 1] === ">") {
        i += 2;
        closed = true;
        break;
      }

      // JSX spread `{...props}`
      if (ch === "{") {
        i++;
        let depth = 1;
        let q: '"' | "'" | "`" | null = null;
        while (i < len && depth > 0) {
          const c = source[i]!;
          if (q) {
            if (c === "\\" && i + 1 < len) {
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
          }
          i++;
        }
        continue;
      }

      JSX_ATTR_NAME_STICKY_RE.lastIndex = i;
      const nameMatch = JSX_ATTR_NAME_STICKY_RE.exec(source);
      if (!nameMatch) {
        aborted = true;
        break;
      }

      const attrStart = i;
      const attrName = nameMatch[0];
      const normalizedName = normalizeJsxAttrName(attrName);
      i += attrName.length;

      let ws = i;
      while (ws < len && /\s/.test(source[ws]!)) ws++;

      if (source[ws] !== "=") {
        attrs.push({
          name: attrName,
          normalizedName,
          rawValue: "true",
          isBooleanShorthand: true,
          index: attrStart,
        });
        i = ws;
        continue;
      }

      i = ws + 1;
      while (i < len && /\s/.test(source[i]!)) i++;
      if (i >= len) {
        aborted = true;
        break;
      }

      const valStart = i;
      const first = source[i]!;
      if (first === '"' || first === "'") {
        i++;
        while (i < len) {
          if (source[i] === "\\" && i + 1 < len) {
            i += 2;
            continue;
          }
          if (source[i] === first) {
            i++;
            break;
          }
          i++;
        }
        const rawValue = source.slice(valStart, i);
        attrs.push({
          name: attrName,
          normalizedName,
          rawValue,
          stringValue: rawValue.slice(1, -1),
          isBooleanShorthand: false,
          index: attrStart,
        });
        continue;
      }

      if (first === "{") {
        i++;
        let depth = 1;
        let q: '"' | "'" | "`" | null = null;
        while (i < len && depth > 0) {
          const c = source[i]!;
          if (q) {
            if (c === "\\" && i + 1 < len) {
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
          }
          i++;
        }
        const rawValue = source.slice(valStart, i);
        const simpleStr = /^\{\s*(["'`])([^"'`\\$]*)\1\s*\}$/.exec(rawValue);
        attrs.push({
          name: attrName,
          normalizedName,
          rawValue,
          ...(simpleStr ? { stringValue: simpleStr[2]! } : {}),
          isBooleanShorthand: false,
          index: attrStart,
        });
        continue;
      }

      const unquoted = /^[^\s"'=<>`]+/.exec(source.slice(i));
      if (!unquoted) {
        aborted = true;
        break;
      }
      i += unquoted[0].length;
      attrs.push({
        name: attrName,
        normalizedName,
        rawValue: unquoted[0],
        stringValue: unquoted[0],
        isBooleanShorthand: false,
        index: attrStart,
      });
    }

    if (closed && !aborted) {
      results.push({
        tagName,
        attrs,
        rawTag: source.slice(m.index, i),
        index: m.index,
        endIndex: i,
      });
    }
  }

  return results;
}

/**
 * Checks whether an attribute value matches one of `banned`, supporting static string
 * literals (`variant="outline"`), simple JSX expressions (`variant={"outline"}`),
 * Vue bindings (`:variant="'outline'"`), and ternary branches (`variant={ok ? "primary" : "glass"}`)
 * while ignoring comparison operands (`mode === "glass" ? "primary" : "secondary"`).
 */
function findBannedAttrValue(attr: JsTagAttribute, banned: ReadonlySet<string>): string | null {
  const isVueBound = attr.name.startsWith(":") || attr.name.startsWith("v-bind:");
  if (attr.stringValue !== undefined) {
    if (banned.has(attr.stringValue)) return attr.stringValue;
    if (!isVueBound) return null;
  }

  const exprBody =
    attr.stringValue !== undefined
      ? attr.stringValue
      : attr.rawValue.startsWith("{") && attr.rawValue.endsWith("}")
        ? attr.rawValue.slice(1, -1)
        : attr.rawValue;

  const litRe = /(["'`])([^"'`\\$]*)\1/g;
  let m: RegExpExecArray | null;
  while ((m = litRe.exec(exprBody)) !== null) {
    const val = m[2]!;
    if (!banned.has(val)) continue;
    const before = exprBody.slice(0, m.index).trimEnd();
    if (/(?:===|!==|==|!=|\.includes\s*\(|\.indexOf\s*\()$/.test(before)) continue;
    return val;
  }

  return null;
}

/**
 * Returns the full source slice of a JSX/HTML element from its opening tag through its
 * matching closing tag (or just `rawTag` when self-closing), bounded for safety.
 */
function extractJsxElementSubtree(source: string, openTag: JsOpeningTag): string {
  if (/\/\s*>$/.test(openTag.rawTag) || VOID_HTML_TAGS.has(openTag.tagName.toLowerCase())) {
    return openTag.rawTag;
  }
  const escaped = openTag.tagName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tagTokenRe = new RegExp(`<(/?)${escaped}(?=[\\s/>])`, "g");
  const maxEnd = Math.min(source.length, openTag.endIndex + 12_000);
  const windowText = source.slice(openTag.endIndex, maxEnd);
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = tagTokenRe.exec(windowText)) !== null) {
    const isClose = m[1] === "/";
    if (isClose) {
      const closeEnd = windowText.indexOf(">", m.index + m[0].length);
      if (closeEnd === -1) break;
      depth--;
      if (depth === 0) {
        return source.slice(openTag.index, openTag.endIndex + closeEnd + 1);
      }
      tagTokenRe.lastIndex = closeEnd + 1;
    } else {
      // Find end of nested opening tag to check if self-closing
      let j = m.index + m[0].length;
      let braceDepth = 0;
      let quote: '"' | "'" | "`" | null = null;
      while (j < windowText.length) {
        const ch = windowText[j]!;
        if (quote) {
          if (ch === "\\" && j + 1 < windowText.length) {
            j += 2;
            continue;
          }
          if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'" || ch === "`") {
          quote = ch;
        } else if (ch === "{") {
          braceDepth++;
        } else if (ch === "}") {
          if (braceDepth > 0) braceDepth--;
        } else if (ch === ">" && braceDepth === 0) {
          break;
        }
        j++;
      }
      const nestedRaw = windowText.slice(m.index, j + 1);
      if (!/\/\s*>$/.test(nestedRaw)) {
        depth++;
      }
      tagTokenRe.lastIndex = j + 1;
    }
  }
  return openTag.rawTag;
}

const OVERLAY_GLASS_COMPONENTS = new Set([
  "ToneGlass",
  "ToneDialog",
  "TonePopover",
  "ToneSheet",
  "ToneDrawer",
  "ToneCommandDialog",
  "ToneTooltip",
  "ToneHoverCard",
  "ToneDropdownMenu",
  "ToneContextMenu",
  "ToneMenubar",
  "ToneFloatingBar",
  "ToneToaster",
  "ToneMobileHeader",
  "ToneBottomTabBar",
  "ToneFloatingDock",
  "ToneScrollHeader",
]);

const BANNED_BUTTON_TAGS = new Set(["ToneButton", "ToneSplitButton", "ToneStatefulButton"]);
const BANNED_BUTTON_VARIANTS = new Set([
  "outline",
  "soft",
  "soft-accent",
  "soft-danger",
  "glass",
  "seal",
  "danger",
]);
const BANNED_CARD_VARIANTS = new Set(["glass", "soft", "outline"]);
const BANNED_CARD_RADII = new Set(["none", "sm", "xl", "2xl", "3xl", "full"]);
const IME_TEXT_INPUT_TAGS = new Set([
  "input",
  "textarea",
  "ToneInput",
  "ToneTextarea",
  "TonePromptComposer",
  "ToneSearchInput",
  "ToneTagInput",
]);
const NON_TEXT_INPUT_TYPES = new Set([
  "checkbox",
  "radio",
  "button",
  "submit",
  "reset",
  "range",
  "color",
  "file",
  "hidden",
  "image",
]);
const BANNED_BADGE_TONES = new Set(["default", "secondary", "outline", "seal", "danger"]);
const BANNED_ACCORDION_VARIANTS = new Set(["glass", "cards", "bordered"]);
const SWITCHER_FAMILY_TAGS = new Set([
  "ToneTabs",
  "ToneSegmentedControl",
  "ToneToggleGroup",
  "ToneToolbar",
]);
const BANNED_SWITCHER_APPEARANCES = new Set(["solid"]);
const BANNED_SWITCHER_VARIANTS = new Set(["underline", "line"]);
const BANNED_SWITCHER_ROUNDED = new Set(["default"]);
const FORM_INPUT_FAMILY_TAGS = new Set([
  "ToneInput",
  "ToneTextarea",
  "ToneSelect",
  "ToneInputGroup",
]);
const BANNED_FORM_SURFACES = new Set(["glass", "subtle"]);
const BANNED_GLASS_TIERS = new Set(["vessel"]);
const BANNED_GLASS_PRESETS = new Set(["card"]);
const OVERLAY_SOLID_BACKDOOR_TAGS = new Set(["ToneDialog", "TonePopover"]);
const BANNED_OVERLAY_SURFACES = new Set(["solid"]);
const GLASS_ONLY_VALUE = new Set(["glass"]);

const TONE_PRIMITIVE_HEADER_RE = /\/\*\s*@tone-ui-primitive\s*\*\//;

export function hasTonePrimitiveHeader(code?: string): boolean {
  return Boolean(code && TONE_PRIMITIVE_HEADER_RE.test(code));
}

function isTonePrimitiveImplementationPath(filePath?: string, rawCode?: string): boolean {
  if (hasTonePrimitiveHeader(rawCode)) return true;
  if (!filePath) return false;
  const norm = filePath.replace(/\\/g, "/");
  return (
    /(?:^|\/)registry\/systems\/brands\/tone\/modules\/ui\/[^/]+\.tsx?$/.test(norm) ||
    /(?:^|\/)registry\/systems\/brands\/tone\/modules\/(?:mobile|shells|glass)\.tsx?$/.test(norm) ||
    /(?:^|\/)packages\/vue\/src\/components\/[^/]+\.vue$/.test(norm) ||
    /(?:^|\/)packages\/css\/src\/components\/[^/]+\.css$/.test(norm)
  );
}

export interface RawStyledControlHit {
  tag: "button" | "input" | "select" | "textarea";
  line: number;
  snippet: string;
  inputType?: string;
}

export interface NestedBorderCardHit {
  outerTag: string;
  innerTag: string;
  line: number;
  snippet: string;
}

export interface AlignmentSignalInspection {
  rawGeometryCount: number;
  rawGeometryMatches: string[];
  firstGeometryLine?: number;
  firstGeometrySnippet?: string;
  rawStyledControls: RawStyledControlHit[];
  nestedBorderCards: NestedBorderCardHit[];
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
            rawTag: source.slice(m.index, i + 1),
            index: m.index,
            endIndex: i + 1,
          });
        }
        break;
      }
      if (braceDepth === 0) {
        const prev = i > 0 ? source[i - 1]! : "";
        if (/[\s/]/.test(prev)) {
          TAG_STYLE_ATTR_STICKY_RE.lastIndex = i;
          const attrMatch = TAG_STYLE_ATTR_STICKY_RE.exec(source);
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

/**
 * Masks `@font-face { ... }` descriptor blocks while preserving newlines because
 * `font-weight: 700` / `700 900` inside `@font-face` defines a font-face weight range,
 * not a UI style rule applying heavy weight.
 */
function maskFontFaceBlocks(css: string): string {
  let out = "";
  let i = 0;
  const len = css.length;
  while (i < len) {
    if (css[i] === "@") {
      const m = /^@font-face\b[^{]*\{/i.exec(css.slice(i));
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

const NATIVE_CONTROL_TAGS = new Set(["button", "input", "select", "textarea"]);
const CARD_CONTAINER_TAGS = new Set([
  "div",
  "section",
  "article",
  "aside",
  "main",
  "form",
  "li",
  "ToneCard",
  "Card",
]);
const VOID_HTML_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
]);

const TW_RAW_RADIUS_RE =
  /(?:^|[\s"'`:!(])((?:(?:[a-z0-9_-]+(?:\[[^\]]+\])?|\[[^\]]+\]):)*rounded-(?:(?:t|b|l|r|s|e|tl|tr|bl|br|ss|se|es|ee)-)?(?:xs|sm|md|lg|xl|2xl|3xl|4xl|\[(?!0(?:px|rem|em)?\]|var\()(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)(?:_(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)?)*\]))(?=$|[\s"'`,;)])/g;

const TW_DEFAULT_SHADOW_RE =
  /(?:^|[\s"'`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled|group-hover|peer-checked):)*(?:shadow-(?:xs|sm|md|lg|xl|2xl)))(?=$|[\s"'`,;)])/g;

const INLINE_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])border(?:(?:Top|Bottom)(?:Left|Right)|(?:Start|End)(?:Start|End))?Radius\s*:\s*(?:["']((?!0(?:px|rem|em)?["']|1px["']|9999px["'])(?:(?:0(?:px|rem|em)?\s+){0,3}(?!0(?:px|rem|em)?(?=\s|["']))(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)(?:\s+(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)?){0,3}))["']|((?!0\b|1\b|9999\b)\d+(?:\.\d+)?)(?=\s*[,}\n]))/g;
const CSS_RAW_BORDER_RADIUS_RE =
  /(?<![A-Za-z0-9_-])border(?:-(?:(?:top|bottom)-(?:left|right)|(?:start|end)-(?:start|end)))?-radius\s*:\s*((?!0(?:px|rem|em)?(?=\s*[;!}])|1px(?=\s*[;!}])|9999px(?=\s*[;!}]))(?:(?:0(?:px|rem|em)?\s+){0,3}(?!0(?:px|rem|em)?(?=\s|[;!}]))(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)(?:\s+(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem|em)?){0,3}))(?=\s*[;!}])/gi;

const STALE_SUPERELLIPSE_135_RE = /\bsuperellipse\(\s*1\.35\s*\)/gi;
const CODE_STALE_SUPERELLIPSE_135_RE =
  /(?<![A-Za-z0-9_-])(?:corner-shape|cornerShape|--tone-corner-shape(?:-[a-z0-9-]+)?)["']?\s*[:=]\s*["'`]?[^"'`;}\n]*?(\bsuperellipse\(\s*1\.35\s*\))/gi;
const ROUNDED_FULL_TOKEN_RE =
  /(?:^|[\s"'`:!(])((?:(?:[a-z0-9_-]+(?:\[[^\]]+\])?|\[[^\]]+\]):)*rounded-full)(?=$|[\s"'`,;)])/;
const HORIZONTAL_CAPSULE_SIGNAL_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:px-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|gap-(?!0(?=$|[\s"'`,;)])|\[0(?:px|rem|em)?\])(?:[0-9.]+|\[[^\]]+\])|min-w-(?!0(?=$|[\s"'`,;)]))(?:[0-9.]+|\[[^\]]+\]))(?=$|[\s"'`,;)])/;
const SQUARE_CIRCLE_SIZE_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:size-(?:[0-9.]+|\[[^\]]+\])|aspect-square|tone-corner-round)(?=$|[\s"'`,;)])/;
const WIDTH_DIM_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*w-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;)])/g;
const HEIGHT_DIM_TOKEN_RE =
  /(?:^|[\s"'`:!(])(?:(?:sm|md|lg|xl|2xl):)*(?:max-)?h-([0-9.]+|full|\[[^\]]+\])(?=$|[\s"'`,;)])/g;

function hasSquareCircleSizing(classText: string): boolean {
  if (SQUARE_CIRCLE_SIZE_RE.test(classText)) return true;
  const widths = new Set<string>();
  WIDTH_DIM_TOKEN_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = WIDTH_DIM_TOKEN_RE.exec(classText)) !== null) {
    widths.add(m[1]!);
  }
  if (widths.size === 0) return false;
  HEIGHT_DIM_TOKEN_RE.lastIndex = 0;
  while ((m = HEIGHT_DIM_TOKEN_RE.exec(classText)) !== null) {
    if (widths.has(m[1]!)) return true;
  }
  return false;
}

function isNonCircularRoundedFullPill(classText: string): boolean {
  if (!ROUNDED_FULL_TOKEN_RE.test(classText)) return false;
  if (!HORIZONTAL_CAPSULE_SIGNAL_RE.test(classText)) return false;
  if (hasSquareCircleSizing(classText)) return false;
  return true;
}

interface G2GeometryAuditFindings {
  count: number;
  rawRadiusFound: boolean;
  stale135Found: boolean;
  nonCircularPillFound: boolean;
  matches: string[];
  firstLine?: number;
  firstSnippet?: string;
}

function findG2GeometryViolations(
  codeClean: string,
  cssClean: string,
  classExprs: readonly LocatedSpan[]
): G2GeometryAuditFindings {
  let count = 0;
  let rawRadiusFound = false;
  let stale135Found = false;
  let nonCircularPillFound = false;
  const matches: string[] = [];
  const seen = new Set<string>();
  let firstLine: number | undefined;
  let firstSnippet: string | undefined;

  const record = (src: string, index: number, label: string) => {
    count++;
    if (firstLine === undefined) {
      firstLine = lineNumberAt(src, index);
      firstSnippet = lineSnippetAt(src, firstLine);
    }
    if (!seen.has(label)) {
      seen.add(label);
      if (matches.length < 6) matches.push(label);
    }
  };

  if (cssClean) {
    STALE_SUPERELLIPSE_135_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = STALE_SUPERELLIPSE_135_RE.exec(cssClean)) !== null) {
      stale135Found = true;
      record(cssClean, m.index, "superellipse(1.35)");
    }

    CSS_RAW_BORDER_RADIUS_RE.lastIndex = 0;
    let rm: RegExpExecArray | null;
    while ((rm = CSS_RAW_BORDER_RADIUS_RE.exec(cssClean)) !== null) {
      rawRadiusFound = true;
      record(cssClean, rm.index, `border-radius: ${rm[1]}`);
    }

    const applyRe = /@apply\s+([^;{}]+);/g;
    let am: RegExpExecArray | null;
    while ((am = applyRe.exec(cssClean)) !== null) {
      TW_RAW_RADIUS_RE.lastIndex = 0;
      let trm: RegExpExecArray | null;
      while ((trm = TW_RAW_RADIUS_RE.exec(am[1]!)) !== null) {
        rawRadiusFound = true;
        record(cssClean, am.index + trm.index, trm[1]!);
      }
      if (isNonCircularRoundedFullPill(am[1]!)) {
        nonCircularPillFound = true;
        record(cssClean, am.index, "rounded-full (non-circular capsule)");
      }
    }
  }

  if (codeClean) {
    CODE_STALE_SUPERELLIPSE_135_RE.lastIndex = 0;
    let cm: RegExpExecArray | null;
    while ((cm = CODE_STALE_SUPERELLIPSE_135_RE.exec(codeClean)) !== null) {
      stale135Found = true;
      record(codeClean, cm.index, "superellipse(1.35)");
    }

    INLINE_RAW_BORDER_RADIUS_RE.lastIndex = 0;
    let bm: RegExpExecArray | null;
    while ((bm = INLINE_RAW_BORDER_RADIUS_RE.exec(codeClean)) !== null) {
      rawRadiusFound = true;
      record(codeClean, bm.index, `borderRadius: ${bm[1] ?? bm[2]}`);
    }

    for (const expr of classExprs) {
      TW_RAW_RADIUS_RE.lastIndex = 0;
      let trm: RegExpExecArray | null;
      while ((trm = TW_RAW_RADIUS_RE.exec(expr.text)) !== null) {
        rawRadiusFound = true;
        record(codeClean, expr.index + trm.index, trm[1]!);
      }

      STALE_SUPERELLIPSE_135_RE.lastIndex = 0;
      let sm: RegExpExecArray | null;
      while ((sm = STALE_SUPERELLIPSE_135_RE.exec(expr.text)) !== null) {
        stale135Found = true;
        record(codeClean, expr.index + sm.index, "superellipse(1.35)");
      }

      if (isNonCircularRoundedFullPill(expr.text)) {
        const rfMatch = ROUNDED_FULL_TOKEN_RE.exec(expr.text);
        nonCircularPillFound = true;
        record(
          codeClean,
          expr.index + (rfMatch?.index ?? 0),
          "rounded-full (non-circular capsule)"
        );
      }
    }
  }

  return {
    count,
    rawRadiusFound,
    stale135Found,
    nonCircularPillFound,
    matches,
    ...(firstLine !== undefined ? { firstLine } : {}),
    ...(firstSnippet ? { firstSnippet } : {}),
  };
}

const IME_ENTER_KEY_RE = /\.(?:key|code)\s*(?:===?|!==?)\s*["']Enter["']/;
const IME_SUBMIT_ACTION_RE =
  /\b(?:submit|onSubmit|send|onSend|handleSend|handleSubmit|handleEnter|handleConfirm|handleSave|handleSearch|handleAdd|handleCreate|handleCommit|addTag|commit|confirm|onConfirm|onEnter|onSearch|onSave|onAdd|requestSubmit|save|create|reply|post|apply|execute|runQuery|triggerSearch)\b/i;
const IME_SAFE_GUARD_RE =
  /\b(?:isComposing|isImeComposing|useToneIme|createToneIme|composingRef|isComposingRef|compositionRef|effectivelyComposing)\b|\b(?:keyCode|which)\s*(?:===?|!==?)\s*229\b|\b229\b/;
const VUE_ENTER_KEYDOWN_ATTR_RE = /^(?:@|v-on:)keydown\.enter(?:\.|$)/i;
const STANDARD_KEYDOWN_ATTRS = new Set([
  "onKeyDown",
  "onKeyPress",
  "on:keydown",
  "@keydown",
  "v-on:keydown",
]);

function extractLocalFunctionBody(codeClean: string, fnName: string): string | null {
  const escaped = fnName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const declRe = new RegExp(
    `(?:function\\s+${escaped}\\s*\\(|(?:const|let|var)\\s+${escaped}\\s*=\\s*(?:useCallback\\s*\\(\\s*)?(?:async\\s*)?(?:function\\s*)?\\()`,
    "g"
  );
  const match = declRe.exec(codeClean);
  if (!match) return null;

  const searchStart = match.index + match[0].length;
  const maxEnd = Math.min(codeClean.length, searchStart + 4_000);
  // Find parameter list closing paren, then scan the function body (block `{...}` or expression)
  let i = searchStart;
  let parenDepth = 1;
  let quote: '"' | "'" | "`" | null = null;
  while (i < maxEnd && parenDepth > 0) {
    const ch = codeClean[i]!;
    if (quote) {
      if (ch === "\\" && i + 1 < maxEnd) {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
    } else if (ch === "(") {
      parenDepth++;
    } else if (ch === ")") {
      parenDepth--;
    }
    i++;
  }

  // Advance past optional return type annotation & `=>`
  const bodyOpenIdx = codeClean.indexOf("{", i);
  const arrowIdx = codeClean.indexOf("=>", i);
  if (arrowIdx !== -1 && arrowIdx < maxEnd && (bodyOpenIdx === -1 || arrowIdx < bodyOpenIdx)) {
    let j = arrowIdx + 2;
    while (j < maxEnd && /\s/.test(codeClean[j]!)) j++;
    if (codeClean[j] !== "{") {
      const semi = codeClean.indexOf(";", j);
      const nl = codeClean.indexOf("\n", j);
      const end = semi !== -1 && semi < maxEnd ? semi : nl !== -1 && nl < maxEnd ? nl : maxEnd;
      return codeClean.slice(j, end);
    }
  }

  if (bodyOpenIdx === -1 || bodyOpenIdx >= maxEnd) return null;
  let k = bodyOpenIdx + 1;
  let braceDepth = 1;
  quote = null;
  while (k < maxEnd && braceDepth > 0) {
    const ch = codeClean[k]!;
    if (quote) {
      if (ch === "\\" && k + 1 < maxEnd) {
        k += 2;
        continue;
      }
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'" || ch === "`") {
      quote = ch;
    } else if (ch === "{") {
      braceDepth++;
    } else if (ch === "}") {
      braceDepth--;
    }
    k++;
  }
  return codeClean.slice(bodyOpenIdx, k);
}

interface ImeHandlerAuditFindings {
  hits: string[];
  firstLine?: number;
  firstSnippet?: string;
}

function findUnguardedImeEnterHandlers(
  codeClean: string,
  jsxOpeningTags: readonly JsOpeningTag[]
): ImeHandlerAuditFindings {
  const hits: string[] = [];
  let firstLine: number | undefined;
  let firstSnippet: string | undefined;

  for (const tag of jsxOpeningTags) {
    if (!IME_TEXT_INPUT_TAGS.has(tag.tagName)) continue;

    if (tag.tagName === "input") {
      const typeAttr = tag.attrs.find((a) => a.normalizedName === "type");
      const inputType = typeAttr?.stringValue?.trim().toLowerCase();
      if (inputType && NON_TEXT_INPUT_TYPES.has(inputType)) continue;
    }

    const hasCompositionAttrs = tag.attrs.some(
      (a) =>
        a.normalizedName === "onCompositionStart" ||
        a.name === "@compositionstart" ||
        a.name === "v-on:compositionstart"
    );

    for (const attr of tag.attrs) {
      const isVueEnterShorthand = VUE_ENTER_KEYDOWN_ATTR_RE.test(attr.name);
      const isStandardKeydown =
        STANDARD_KEYDOWN_ATTRS.has(attr.normalizedName) || STANDARD_KEYDOWN_ATTRS.has(attr.name);
      if (!isVueEnterShorthand && !isStandardKeydown) continue;

      let body = attr.rawValue;
      const bareIdentMatch =
        /^\{\s*(?:this\.)?([A-Za-z_$][A-Za-z0-9_$]*)\s*\}$/.exec(body) ??
        /^["']\s*([A-Za-z_$][A-Za-z0-9_$]*)(?:\s*\([^)]*\))?\s*["']$/.exec(body);
      if (bareIdentMatch) {
        const resolved = extractLocalFunctionBody(codeClean, bareIdentMatch[1]!);
        if (resolved) {
          body = `${body}\n${resolved}`;
        }
      }

      const checksEnter = isVueEnterShorthand || IME_ENTER_KEY_RE.test(body);
      const triggersSubmit = IME_SUBMIT_ACTION_RE.test(body);
      const hasSafeGuard =
        IME_SAFE_GUARD_RE.test(body) || (hasCompositionAttrs && /\bcomposing\b/i.test(body));

      if (checksEnter && triggersSubmit && !hasSafeGuard) {
        const line = lineNumberAt(codeClean, attr.index);
        if (firstLine === undefined) {
          firstLine = line;
          firstSnippet = lineSnippetAt(codeClean, line);
        }
        const hit = `<${tag.tagName} ${attr.name}>`;
        if (!hits.includes(hit)) hits.push(hit);
      }
    }
  }

  return {
    hits,
    ...(firstLine !== undefined ? { firstLine } : {}),
    ...(firstSnippet ? { firstSnippet } : {}),
  };
}

const TONE_CONTROL_CONTRACT_RE =
  /\btone-(?:btn|button|input|select|textarea|field|control|trigger|chip|tab|pill|switch|checkbox|radio|toggle|menu-item|nav-item|icon-btn)\b/;

function isHeavilyStyledRawNativeControl(block: JsTagStylingBlock): RawStyledControlHit | null {
  if (!NATIVE_CONTROL_TAGS.has(block.tagName)) return null;
  const tag = block.tagName as RawStyledControlHit["tag"];

  // Skip internal component definitions (`data-slot=...`) and hidden/sr-only controls
  if (/\bdata-slot\s*=/.test(block.rawTag)) return null;
  const inputType =
    tag === "input"
      ? /\btype\s*=\s*["']([a-zA-Z0-9_-]+)["']/i.exec(block.rawTag)?.[1]?.toLowerCase()
      : undefined;
  if (inputType === "hidden") return null;
  if (/(?:^|[\s"'`])(?:sr-only|hidden)(?=$|[\s"'`])/.test(block.text)) return null;

  // Skip controls already opting into Tone contract classes or sanctioned low-level trigger contract
  if (TONE_CONTROL_CONTRACT_RE.test(block.text)) return null;
  if (/\btone-focus\b/.test(block.text) && /\btone-(?:touch-target|pressable)\b/.test(block.text)) {
    return null;
  }

  // Classify resting visual styling categories
  const hasRestingBg = /(?:^|[\s"'`])bg-(?!transparent\b|none\b)/.test(block.text);
  const hasRestingBorder =
    /(?:^|[\s"'`])(?:border(?=$|[\s"'`])|border-(?!(?:0|none|t|r|b|l|x|y|s|e)\b)|ring-(?!(?:0|none)\b))/.test(
      block.text
    );
  const hasRadius = /(?:^|[\s"'`:])rounded(?=$|[\s"'`]|-(?!none\b))/.test(block.text);
  const hasBoxSizing = /(?:^|[\s"'`:])(?:p[xy]?-(?!0\b)|h-(?!auto\b)|min-h-)/.test(block.text);
  const hasShadow = /(?:^|[\s"'`:])shadow(?=$|[\s"'`]|-(?!none\b))/.test(block.text);
  const hasTypography = /(?:^|[\s"'`:])(?:text-|font-)/.test(block.text);
  const hasInlineBoxStyle =
    /\bstyle\s*=\s*\{\{[^}]*(?:background|border|padding|borderRadius)\b/i.test(block.text);

  const signalCount =
    Number(hasRestingBg) +
    Number(hasRestingBorder) +
    Number(hasRadius) +
    Number(hasBoxSizing) +
    Number(hasShadow) +
    Number(hasTypography);

  if (tag === "button") {
    const flagged =
      (signalCount >= 3 && (hasRestingBg || hasRestingBorder) && (hasBoxSizing || hasRadius)) ||
      (hasInlineBoxStyle && (hasRestingBg || hasRestingBorder || hasBoxSizing));
    if (!flagged) return null;
  } else {
    // `<input>`, `<select>`, `<textarea>`
    const flagged = signalCount >= 2 || hasInlineBoxStyle;
    if (!flagged) return null;
  }

  return {
    tag,
    line: 0,
    snippet: "",
    ...(inputType ? { inputType } : {}),
  };
}

function isBorderedRoundedCardTag(tagName: string, rawTag: string): boolean {
  if (!CARD_CONTAINER_TAGS.has(tagName)) return false;

  if (tagName === "ToneCard" || tagName === "Card") {
    if (
      /\bvariant\s*=\s*["'](?:subtle|ghost|flat|borderless|plain)["']/i.test(rawTag) ||
      /\b(?:borderless|border-0|border-none)\b/.test(rawTag)
    ) {
      return false;
    }
    return true;
  }

  const classSpans = findClassNameExpressions(rawTag);
  if (classSpans.length === 0) return false;
  const cls = classSpans.map((s) => s.text).join(" ");

  if (/\btone-card-nested\b/.test(cls) || /\bdata-nested\b/.test(rawTag)) return false;
  if (/(?:^|[\s"'`])border-(?:0|none)(?=$|[\s"'`])/.test(cls)) return false;

  const hasPerimeterBorder = /(?:^|[\s"'`:])border(?:-[1248])?(?=$|[\s"'`])/.test(cls);
  const hasBoxRadius = /(?:^|[\s"'`:])rounded-(?:sm|md|lg|xl|2xl|3xl|\[[^\]]+\])(?=$|[\s"'`])/.test(
    cls
  );

  return hasPerimeterBorder && hasBoxRadius;
}

interface BlockingNativeDialogFindings {
  hits: string[];
  firstLine?: number;
  firstSnippet?: string;
}

/**
 * Masks string literals (`"..."`, `'...'`, and static template segments of `` `...` ``)
 * with spaces while preserving newlines, character offsets, and `${...}` template
 * expressions so JS call detectors never match copy inside strings.
 */
function maskStringLiteralsPreserveOffsets(source: string): string {
  const chars = source.split("");
  const len = chars.length;
  let i = 0;

  const maskRange = (start: number, end: number) => {
    for (let k = start; k < end; k++) {
      if (chars[k] !== "\n" && chars[k] !== "\r") chars[k] = " ";
    }
  };

  while (i < len) {
    const ch = source[i]!;
    if (ch === '"' || ch === "'") {
      const quote = ch;
      const start = i;
      i++;
      while (i < len) {
        const c = source[i]!;
        if (c === "\n") break;
        if (c === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        i++;
        if (c === quote) break;
      }
      maskRange(start + 1, Math.max(start + 1, i - 1));
      continue;
    }
    if (ch === "`") {
      i++;
      let segStart = i;
      while (i < len) {
        const c = source[i]!;
        if (c === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        if (c === "`") {
          maskRange(segStart, i);
          i++;
          break;
        }
        if (c === "$" && source[i + 1] === "{") {
          maskRange(segStart, i);
          i += 2;
          let depth = 1;
          let innerQuote: '"' | "'" | null = null;
          let innerStart = -1;
          while (i < len && depth > 0) {
            const ic = source[i]!;
            if (innerQuote) {
              if (ic === "\\" && i + 1 < len) {
                i += 2;
                continue;
              }
              if (ic === innerQuote) {
                maskRange(innerStart + 1, i);
                innerQuote = null;
              }
            } else if (ic === '"' || ic === "'") {
              innerQuote = ic;
              innerStart = i;
            } else if (ic === "{") {
              depth++;
            } else if (ic === "}") {
              depth--;
            }
            i++;
          }
          segStart = i;
          continue;
        }
        i++;
      }
      continue;
    }
    i++;
  }

  return chars.join("");
}

function isUiTemplateFile(filePath: string | undefined, codeClean: string): boolean {
  if (filePath) {
    const lower = filePath.toLowerCase();
    if (/\.(?:tsx|jsx|vue|svelte|html|htm)$/.test(lower)) return true;
  }
  return (
    /<[A-Za-z][A-Za-z0-9._-]*(?:\s|\/?>)/.test(codeClean) ||
    /\b(?:onClick|onSubmit|onChange|addEventListener|@click|v-on:click)\b/.test(codeClean)
  );
}

/**
 * Detects blocking native browser dialogs (`window.alert/confirm/prompt`,
 * `globalThis.alert/confirm/prompt`, `self.alert/confirm/prompt`, and bare
 * `alert()`/`confirm()`/`prompt()` calls in React/Vue/TSX/Svelte/HTML UI files).
 */
function findBlockingNativeDialogs(
  codeClean: string,
  filePath?: string
): BlockingNativeDialogFindings {
  const hits: string[] = [];
  let firstLine: number | undefined;
  let firstSnippet: string | undefined;

  const record = (index: number, label: string) => {
    if (firstLine === undefined) {
      firstLine = lineNumberAt(codeClean, index);
      firstSnippet = lineSnippetAt(codeClean, firstLine);
    }
    if (!hits.includes(label)) hits.push(label);
  };

  const masked = maskStringLiteralsPreserveOffsets(codeClean);

  // 1. Qualified browser globals (`window.alert(`, `globalThis.confirm(`, `self.prompt(`)
  const qualifiedRe = /\b(window|globalThis|self)\.(alert|confirm|prompt)\s*\(/g;
  let m: RegExpExecArray | null;
  while ((m = qualifiedRe.exec(masked)) !== null) {
    record(m.index, `${m[1]}.${m[2]}()`);
  }

  // 2. Bare `alert(` / `confirm(` / `prompt(` in React/Vue/TSX/Svelte/HTML UI code
  if (isUiTemplateFile(filePath, codeClean)) {
    const locallyBound = new Set<string>();
    for (const fnName of ["alert", "confirm", "prompt"] as const) {
      const localDeclRe = new RegExp(
        `(?:\\b(?:function|const|let|var)\\s+(?:\\{[^}]*\\b)?${fnName}\\b|\\bimport\\s+[^{;]*\\{[^}]*\\b${fnName}\\b|\\bimport\\s+${fnName}\\b)`
      );
      if (localDeclRe.test(masked)) {
        locallyBound.add(fnName);
      }
    }

    const bareCallRe = /\b(alert|confirm|prompt)\(/g;
    while ((m = bareCallRe.exec(masked)) !== null) {
      const fnName = m[1]!;
      if (locallyBound.has(fnName)) continue;

      const idx = m.index;
      const beforeRaw = masked.slice(Math.max(0, idx - 32), idx);
      const beforeTrim = beforeRaw.trimEnd();
      const prevChar = beforeTrim.length > 0 ? beforeTrim[beforeTrim.length - 1]! : "";

      // Skip member access (`obj.confirm(` / `obj?.confirm(`), declarations, and method signatures
      if (prevChar === "." || prevChar === "@") continue;
      if (
        /\b(?:function|async|new|class|interface|type|get|set|public|private|protected)$/.test(
          beforeTrim
        )
      ) {
        continue;
      }

      // Require a valid JS statement/expression boundary before bare calls to exclude raw JSX prose
      const validBoundary =
        beforeTrim.length === 0 ||
        /[;{}(),!?:=&|]/.test(prevChar) ||
        beforeTrim.endsWith("=>") ||
        /\b(?:return|else|void|await|throw|case)$/.test(beforeTrim);
      if (!validBoundary) continue;

      // Skip TS/JS method declarations whose closing `)` is immediately followed by `:` or `{`
      let depth = 1;
      let j = idx + fnName.length + 1;
      while (j < masked.length && depth > 0) {
        if (masked[j] === "(") depth++;
        else if (masked[j] === ")") depth--;
        j++;
      }
      const afterClose = masked.slice(j, j + 16).trimStart();
      if (afterClose.startsWith("{") || (afterClose.startsWith(":") && !beforeTrim.includes("?"))) {
        continue;
      }

      record(idx, `${fnName}()`);
    }

    // 3. Inline HTML/Vue/Svelte event handler attributes (`@click="confirm('...')"`, `onclick="alert('...')"`)
    const inlineHandlerRe =
      /(?:^|[\s<])(?:@[a-zA-Z0-9_.:-]+|v-on:[a-zA-Z0-9_.:-]+|on[a-z]+)\s*=\s*(["'])([\s\S]*?)\1/g;
    while ((m = inlineHandlerRe.exec(codeClean)) !== null) {
      const attrVal = m[2] ?? "";
      const innerMatch =
        /(?:^|[\s;(!=&|?])((?:window\.|globalThis\.|self\.)?(?:alert|confirm|prompt))\s*\(/.exec(
          attrVal
        );
      if (innerMatch) {
        const callName = innerMatch[1]!;
        record(m.index + (innerMatch.index ?? 0), `${callName}()`);
      }
    }
  }

  return {
    hits,
    ...(firstLine !== undefined ? { firstLine } : {}),
    ...(firstSnippet ? { firstSnippet } : {}),
  };
}

interface VerticalCenteringJumpHit {
  containerTag: string;
  targetTag: string;
  hazard: string;
  line: number;
  snippet: string;
}

const ANCHOR_SENSITIVE_DISCLOSURE_TAGS = new Set([
  "ToneCollapsible",
  "ToneAccordion",
  "ToneCollapse",
]);

const ANCHOR_SENSITIVE_TABS_TAGS = new Set(["ToneTabs"]);

interface CenteringContainerFlags {
  hasMyAuto: boolean;
  placeCenterToken: string | null;
  hasFlexCol: boolean;
  hasJustifyCenter: boolean;
  hasItemsCenter: boolean;
  hasJustifyBetween: boolean;
  hasInlineFlex: boolean;
  isOutOfFlow: boolean;
}

/**
 * Extracts only top-level `className` / `class` / `:class` / `v-bind:class` attribute values
 * from a single JSX/HTML/Vue opening tag, ignoring nested JSX passed inside prop expressions
 * such as `actions={<div className="flex items-center">...</div>}`.
 */
function extractOwnClassText(rawTag: string): string {
  const openMatch = /^<[A-Za-z][A-Za-z0-9._-]*/.exec(rawTag);
  if (!openMatch) return "";
  let i = openMatch[0].length;
  const len = rawTag.length;
  const parts: string[] = [];

  while (i < len) {
    while (i < len && /\s/.test(rawTag[i]!)) i++;
    if (i >= len || rawTag[i] === ">" || (rawTag[i] === "/" && rawTag[i + 1] === ">")) break;

    // Skip JSX spread attributes `{...props}`
    if (rawTag[i] === "{") {
      let depth = 1;
      let quote: '"' | "'" | "`" | null = null;
      i++;
      while (i < len && depth > 0) {
        const ch = rawTag[i]!;
        if (quote) {
          if (ch === "\\" && i + 1 < len) {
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
        }
        i++;
      }
      continue;
    }

    const nameStart = i;
    while (i < len && /[A-Za-z0-9_.:@-]/.test(rawTag[i]!)) i++;
    const attrName = rawTag.slice(nameStart, i);
    if (!attrName) {
      i++;
      continue;
    }

    while (i < len && /\s/.test(rawTag[i]!)) i++;
    if (rawTag[i] !== "=") continue;
    i++;
    while (i < len && /\s/.test(rawTag[i]!)) i++;
    if (i >= len) break;

    const valStart = i;
    const first = rawTag[i]!;
    if (first === '"' || first === "'") {
      i++;
      while (i < len) {
        if (rawTag[i] === "\\" && i + 1 < len) {
          i += 2;
          continue;
        }
        if (rawTag[i] === first) {
          i++;
          break;
        }
        i++;
      }
    } else if (first === "{") {
      let depth = 1;
      let quote: '"' | "'" | "`" | null = null;
      i++;
      while (i < len && depth > 0) {
        const ch = rawTag[i]!;
        if (quote) {
          if (ch === "\\" && i + 1 < len) {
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
        }
        i++;
      }
    } else {
      while (i < len && !/[\s/>]/.test(rawTag[i]!)) i++;
    }

    if (
      attrName === "className" ||
      attrName === "class" ||
      attrName === ":class" ||
      attrName === "v-bind:class"
    ) {
      parts.push(rawTag.slice(valStart, i));
    }
  }

  return parts.join(" ");
}

function inspectCenteringClasses(rawTag: string, tagName: string): CenteringContainerFlags {
  const cls = extractOwnClassText(rawTag);
  const isFloatingTag =
    tagName === "ToneGlass" ||
    tagName === "ToneDialog" ||
    tagName === "TonePopover" ||
    tagName === "ToneSheet" ||
    tagName === "ToneDrawer";
  if (!cls) {
    return {
      hasMyAuto: false,
      placeCenterToken: null,
      hasFlexCol: false,
      hasJustifyCenter: false,
      hasItemsCenter: false,
      hasJustifyBetween: false,
      hasInlineFlex: false,
      isOutOfFlow: isFloatingTag,
    };
  }
  const bp = "(?:(?:sm|md|lg|xl|2xl):)?";
  const hasMyAuto = new RegExp(`(?:^|[\\s"'\`])${bp}my-auto(?=$|[\\s"'\`])`).test(cls);
  const placeMatch = new RegExp(
    `(?:^|[\\s"'\`])${bp}(place-items-center|place-content-center|content-center)(?=$|[\\s"'\`])`
  ).exec(cls);
  const hasFlexCol = new RegExp(`(?:^|[\\s"'\`])${bp}flex-col(?:-reverse)?(?=$|[\\s"'\`])`).test(
    cls
  );
  const hasJustifyCenter = new RegExp(`(?:^|[\\s"'\`])${bp}justify-center(?=$|[\\s"'\`])`).test(
    cls
  );
  const hasItemsCenter = new RegExp(`(?:^|[\\s"'\`])${bp}items-center(?=$|[\\s"'\`])`).test(cls);
  const hasJustifyBetween = new RegExp(`(?:^|[\\s"'\`])${bp}justify-between(?=$|[\\s"'\`])`).test(
    cls
  );
  const hasInlineFlex = new RegExp(`(?:^|[\\s"'\`])${bp}inline-flex(?=$|[\\s"'\`])`).test(cls);
  const isOutOfFlow =
    isFloatingTag || new RegExp(`(?:^|[\\s"'\`])${bp}(?:absolute|fixed)(?=$|[\\s"'\`])`).test(cls);
  return {
    hasMyAuto,
    placeCenterToken: placeMatch?.[1] ?? null,
    hasFlexCol,
    hasJustifyCenter,
    hasItemsCenter,
    hasJustifyBetween,
    hasInlineFlex,
    isOutOfFlow,
  };
}

function classifyVerticalJumpHazard(
  flags: CenteringContainerFlags,
  kind: "disclosure" | "tabs"
): string | null {
  if (flags.hasMyAuto) return "my-auto";
  if (flags.placeCenterToken) return flags.placeCenterToken;
  if (flags.hasFlexCol && flags.hasJustifyCenter) return "flex-col justify-center";
  if (flags.hasItemsCenter && flags.hasJustifyCenter && !flags.hasFlexCol) {
    return "items-center justify-center";
  }
  if (flags.hasItemsCenter && !flags.hasFlexCol) {
    if (kind === "disclosure") return "items-center";
    if (!flags.hasJustifyBetween && !flags.hasInlineFlex) return "items-center";
  }
  return null;
}

/**
 * Detects P1-09 vertical-centering anchor jump hazards (`my-auto`, `place-items-center`,
 * `items-center`, `flex-col justify-center`) on containers wrapping interactive
 * `ToneTabs`, `ToneCollapsible`, `ToneAccordion`, `ToneCollapse`, or `role="tablist"`.
 */
function detectVerticalCenteringJumpHazards(codeClean: string): VerticalCenteringJumpHit[] {
  const hits: VerticalCenteringJumpHit[] = [];
  const stack: Array<{ tagName: string; index: number; flags: CenteringContainerFlags }> = [];
  const len = codeClean.length;
  let i = 0;

  while (i < len) {
    const lt = codeClean.indexOf("<", i);
    if (lt === -1) break;

    if (codeClean[lt + 1] === "/") {
      const closeMatch = /^<\/([A-Za-z][A-Za-z0-9._-]*)\s*>/.exec(codeClean.slice(lt));
      if (closeMatch) {
        const closeName = closeMatch[1]!;
        for (let k = stack.length - 1; k >= Math.max(0, stack.length - 12); k--) {
          if (stack[k]!.tagName === closeName) {
            stack.length = k;
            break;
          }
        }
        i = lt + closeMatch[0].length;
        continue;
      }
      i = lt + 2;
      continue;
    }

    const prevChar = lt > 0 ? codeClean[lt - 1]! : "";
    if (/[A-Za-z0-9_$\])]/.test(prevChar)) {
      i = lt + 1;
      continue;
    }

    const openMatch = /^<([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/.exec(codeClean.slice(lt));
    if (!openMatch) {
      i = lt + 1;
      continue;
    }

    const tagName = openMatch[1]!;
    let j = lt + openMatch[0].length;
    let braceDepth = 0;
    let quote: '"' | "'" | "`" | null = null;
    let foundClose = false;

    while (j < len) {
      const ch = codeClean[j]!;
      if (quote) {
        if (ch === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
      } else if (ch === "{") {
        braceDepth++;
      } else if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
      } else if (ch === ">" && braceDepth === 0) {
        foundClose = true;
        break;
      }
      j++;
    }

    if (!foundClose) {
      i = lt + 1;
      continue;
    }

    const rawTag = codeClean.slice(lt, j + 1);
    const selfClosing = /\/\s*>$/.test(rawTag) || VOID_HTML_TAGS.has(tagName.toLowerCase());
    const ownFlags = inspectCenteringClasses(rawTag, tagName);
    const isDisclosureTarget = ANCHOR_SENSITIVE_DISCLOSURE_TAGS.has(tagName);
    const isTabsTarget =
      ANCHOR_SENSITIVE_TABS_TAGS.has(tagName) || /\brole\s*=\s*["']tablist["']/.test(rawTag);

    if (isDisclosureTarget || isTabsTarget) {
      const targetKind: "disclosure" | "tabs" = isDisclosureTarget ? "disclosure" : "tabs";
      const targetLabel =
        isTabsTarget && !ANCHOR_SENSITIVE_TABS_TAGS.has(tagName)
          ? `<${tagName} role="tablist">`
          : `<${tagName}>`;

      if (ownFlags.hasMyAuto) {
        const line = lineNumberAt(codeClean, lt);
        hits.push({
          containerTag: tagName,
          targetTag: targetLabel,
          hazard: "my-auto",
          line,
          snippet: lineSnippetAt(codeClean, line),
        });
      } else if (!ownFlags.isOutOfFlow) {
        const minIdx = Math.max(0, stack.length - 4);
        for (let k = stack.length - 1; k >= minIdx; k--) {
          const anc = stack[k]!;
          if (anc.flags.isOutOfFlow) break;
          const hazard = classifyVerticalJumpHazard(anc.flags, targetKind);
          if (hazard) {
            const line = lineNumberAt(codeClean, anc.index);
            hits.push({
              containerTag: anc.tagName,
              targetTag: targetLabel,
              hazard,
              line,
              snippet: lineSnippetAt(codeClean, line),
            });
            break;
          }
        }
      }
    }

    if (!selfClosing) {
      stack.push({ tagName, index: lt, flags: ownFlags });
    }

    i = j + 1;
  }

  return hits;
}

function detectNestedBorderCards(codeClean: string): NestedBorderCardHit[] {
  const hits: NestedBorderCardHit[] = [];
  const stack: Array<{ tagName: string; isBorderedCard: boolean }> = [];
  const len = codeClean.length;
  let i = 0;

  while (i < len) {
    const lt = codeClean.indexOf("<", i);
    if (lt === -1) break;

    // Closing tag `</TagName>` (check BEFORE generic guard since text like `A</div>` precedes `<`)
    if (codeClean[lt + 1] === "/") {
      const closeMatch = /^<\/([A-Za-z][A-Za-z0-9._-]*)\s*>/.exec(codeClean.slice(lt));
      if (closeMatch) {
        const closeName = closeMatch[1]!;
        for (let k = stack.length - 1; k >= Math.max(0, stack.length - 12); k--) {
          if (stack[k]!.tagName === closeName) {
            stack.length = k;
            break;
          }
        }
        i = lt + closeMatch[0].length;
        continue;
      }
      i = lt + 2;
      continue;
    }

    // Ignore comparisons or TypeScript generics (`Array<Foo>`, `useState<string>`)
    const prevChar = lt > 0 ? codeClean[lt - 1]! : "";
    if (/[A-Za-z0-9_$\])]/.test(prevChar)) {
      i = lt + 1;
      continue;
    }

    // Opening tag `<TagName ...>`
    const openMatch = /^<([A-Za-z][A-Za-z0-9._-]*)(?=[\s/>])/.exec(codeClean.slice(lt));
    if (!openMatch) {
      i = lt + 1;
      continue;
    }

    const tagName = openMatch[1]!;
    let j = lt + openMatch[0].length;
    let braceDepth = 0;
    let quote: '"' | "'" | "`" | null = null;
    let foundClose = false;

    while (j < len) {
      const ch = codeClean[j]!;
      if (quote) {
        if (ch === "\\" && j + 1 < len) {
          j += 2;
          continue;
        }
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") {
        quote = ch;
      } else if (ch === "{") {
        braceDepth++;
      } else if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
      } else if (ch === ">" && braceDepth === 0) {
        foundClose = true;
        break;
      }
      j++;
    }

    if (!foundClose) {
      i = lt + 1;
      continue;
    }

    const rawTag = codeClean.slice(lt, j + 1);
    const selfClosing = /\/\s*>$/.test(rawTag) || VOID_HTML_TAGS.has(tagName.toLowerCase());

    if (!selfClosing) {
      const isCard = isBorderedRoundedCardTag(tagName, rawTag);
      if (isCard) {
        // Check direct or shallow (<= 3 levels) bordered-card ancestor
        const minIdx = Math.max(0, stack.length - 3);
        for (let k = stack.length - 1; k >= minIdx; k--) {
          if (stack[k]!.isBorderedCard) {
            const line = lineNumberAt(codeClean, lt);
            hits.push({
              outerTag: stack[k]!.tagName,
              innerTag: tagName,
              line,
              snippet: lineSnippetAt(codeClean, line),
            });
            break;
          }
        }
      }
      stack.push({ tagName, isBorderedCard: isCard });
    }

    i = j + 1;
  }

  return hits;
}

function inspectAlignmentSignalsFromClean(
  codeClean: string,
  cssClean: string,
  classExprs: LocatedSpan[],
  jsxStylingBlocks: JsTagStylingBlock[]
): AlignmentSignalInspection {
  // 1. Apple G² continuous geometry (raw radii, stale superellipse(1.35), non-circular rounded-full pills)
  let rawGeometryCount = 0;
  const rawGeometryMatches: string[] = [];
  const seenGeom = new Set<string>();
  let firstGeometryLine: number | undefined;
  let firstGeometrySnippet: string | undefined;

  const g2Geom = findG2GeometryViolations(codeClean, cssClean, classExprs);
  if (g2Geom.count > 0) {
    rawGeometryCount += g2Geom.count;
    firstGeometryLine = g2Geom.firstLine;
    firstGeometrySnippet = g2Geom.firstSnippet;
    for (const hit of g2Geom.matches) {
      if (!seenGeom.has(hit)) {
        seenGeom.add(hit);
        if (rawGeometryMatches.length < 6) rawGeometryMatches.push(hit);
      }
    }
  }

  // 1b. Raw Tailwind default shadows (`shadow-xs..2xl`)
  for (const expr of classExprs) {
    TW_DEFAULT_SHADOW_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = TW_DEFAULT_SHADOW_RE.exec(expr.text)) !== null) {
      const cls = m[1]!;
      rawGeometryCount++;
      if (firstGeometryLine === undefined) {
        firstGeometryLine = lineNumberAt(codeClean, expr.index + m.index);
        firstGeometrySnippet = lineSnippetAt(codeClean, firstGeometryLine);
      }
      if (!seenGeom.has(cls)) {
        seenGeom.add(cls);
        if (rawGeometryMatches.length < 6) rawGeometryMatches.push(cls);
      }
    }
  }

  if (cssClean) {
    const applyRe = /@apply\s+([^;{}]+);/g;
    let am: RegExpExecArray | null;
    while ((am = applyRe.exec(cssClean)) !== null) {
      TW_DEFAULT_SHADOW_RE.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = TW_DEFAULT_SHADOW_RE.exec(am[1]!)) !== null) {
        const cls = m[1]!;
        rawGeometryCount++;
        if (firstGeometryLine === undefined) {
          firstGeometryLine = lineNumberAt(cssClean, am.index + m.index);
          firstGeometrySnippet = lineSnippetAt(cssClean, firstGeometryLine);
        }
        if (!seenGeom.has(cls)) {
          seenGeom.add(cls);
          if (rawGeometryMatches.length < 6) rawGeometryMatches.push(cls);
        }
      }
    }
  }

  // 2. Heavily hand-styled raw native controls (`<button>`, `<input>`, `<select>`, `<textarea>`)
  const rawStyledControls: RawStyledControlHit[] = [];
  for (const block of jsxStylingBlocks) {
    const hit = isHeavilyStyledRawNativeControl(block);
    if (hit) {
      const line = lineNumberAt(codeClean, block.index);
      rawStyledControls.push({
        ...hit,
        line,
        snippet: lineSnippetAt(codeClean, line),
      });
    }
  }

  // 3. Nested bordered rounded card wireframes
  const nestedBorderCards = codeClean ? detectNestedBorderCards(codeClean) : [];

  return {
    rawGeometryCount,
    rawGeometryMatches,
    ...(firstGeometryLine !== undefined ? { firstGeometryLine } : {}),
    ...(firstGeometrySnippet ? { firstGeometrySnippet } : {}),
    rawStyledControls,
    nestedBorderCards,
  };
}

/**
 * Extracts alignment signals (`TONE-018` raw Tailwind geometry, `TONE-019` heavily
 * hand-styled raw native controls, `TONE-020` nested border-in-border cards) from
 * raw code/CSS while honoring comments and `tone-compliance-ignore` directives.
 */
export function inspectAlignmentSignals(input: {
  code?: string;
  css?: string;
}): AlignmentSignalInspection {
  const cssClean = stripComments(stripIgnoredComplianceBlocks(input.css ?? ""));
  const codeClean = stripComments(stripIgnoredComplianceBlocks(input.code ?? ""));
  const classExprs = codeClean ? findClassNameExpressions(codeClean) : [];
  const jsxStylingBlocks = codeClean ? extractJsxTagStylingBlocks(codeClean) : [];
  return inspectAlignmentSignalsFromClean(codeClean, cssClean, classExprs, jsxStylingBlocks);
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
  const jsxOpeningTags = codeClean ? extractJsxOpeningTags(codeClean) : [];
  const isPrimitiveImpl = isTonePrimitiveImplementationPath(input.filePath, input.code);
  const isToneTokenDefinitionSheet =
    Boolean(cssClean) &&
    ((/--tone-bg\s*:/.test(cssClean) && /--tone-ink\s*:/.test(cssClean)) ||
      (/@theme\s+inline\b/.test(cssClean) && /--color-tone-bg\s*:/.test(cssClean)));

  const pushViolation = (
    ruleId: string,
    level: Rfc2119Level,
    pattern: string,
    message: string,
    loc?: ViolationLocation
  ) => {
    const fixHint = loc?.fixHint ?? buildViolationFixHint(ruleId, loc?.matches);
    violations.push({
      ruleId,
      level,
      pattern,
      message,
      ...(fixHint ? { fixHint } : {}),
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

  // TONE-003 (MUST, Tone UI): Ban heavy 700-900 font-weight bloat (exempt @font-face descriptors)
  const heavyWeightRe =
    /\bfont-(?:bold|extrabold|black)\b|\bfont-\[\s*(?:700|800|900)\s*\]|\bfont-weight\s*:\s*(?:700|800|900|bold)\b|\bfontWeight\s*:\s*(?:["']?(?:700|800|900|bold)["']?)\b/i;
  if (isTone) {
    const cssWithoutFontFace = cssClean ? maskFontFaceBlocks(cssClean) : "";
    const heavyWeightSources = [cssWithoutFontFace, codeClean].filter(Boolean);
    const heavyWeightCombined = `${cssWithoutFontFace}\n${codeClean}`;
    if (heavyWeightRe.test(heavyWeightCombined)) {
      pushViolation(
        "TONE-003",
        "MUST",
        "heavy-font-weight",
        "MUST keep Tone UI weights disciplined at `400 / 500 / 600`; avoid `font-bold`, `font-extrabold`, `font-black`, `font-[700..900]`, or `font-weight: 700/800/900/bold`.",
        locateRegexInSources(heavyWeightSources, heavyWeightRe)
      );
    }
  }

  // TONE-004 (MUST): Ban raw outline-none without scoped focus-visible recovery
  {
    const focusRecoveryRe =
      /focus-visible:|focus-visible\b|focus-within:|\btone-focus\b|\btone-input-focus\b|--tone-shadow-(?:focus|input-focus|danger-focus)/i;
    const outlineNoneTokenRe = /\boutline-none\b/i;
    const embeddedInputTagRe = /(?:^|\.)(?:input|textarea)$/i;
    const hasCompositeFocusHost = /focus-within:|\btone-input-focus\b/i.test(codeClean);
    let unguardedLine: number | undefined;
    let unguardedSnippet: string | undefined;
    const unguardedMatches: string[] = [];

    const recordUnguarded = (src: string, index: number, match = "outline-none") => {
      if (unguardedLine === undefined) {
        unguardedLine = lineNumberAt(src, index);
        unguardedSnippet = lineSnippetAt(src, unguardedLine);
      }
      if (unguardedMatches.length < 5) unguardedMatches.push(match);
    };

    // 1. Check each JSX/Vue/Svelte element class attribute individually (prevents file-wide bypass
    //    while allowing borderless transparent `<input>`/`<textarea>` nested inside a composite
    //    `focus-within:` / `tone-input-focus` / overlay search container).
    if (codeClean) {
      if (jsxOpeningTags.length > 0) {
        for (const tag of jsxOpeningTags) {
          const isEmbeddedInput = embeddedInputTagRe.test(tag.tagName);
          for (const attr of tag.attrs) {
            if (attr.normalizedName !== "className" && attr.normalizedName !== "class") continue;
            if (!outlineNoneTokenRe.test(attr.rawValue)) continue;
            if (focusRecoveryRe.test(attr.rawValue)) continue;
            if (
              isEmbeddedInput &&
              hasCompositeFocusHost &&
              /\bbg-transparent\b/.test(attr.rawValue)
            ) {
              continue;
            }
            recordUnguarded(codeClean, attr.index);
          }
        }
      } else if (classExprs.length > 0) {
        for (const expr of classExprs) {
          if (outlineNoneTokenRe.test(expr.text) && !focusRecoveryRe.test(expr.text)) {
            recordUnguarded(codeClean, expr.index);
          }
        }
      } else if (outlineNoneTokenRe.test(codeClean) && !focusRecoveryRe.test(codeClean)) {
        const loc = locateRegexInSources([codeClean], outlineNoneTokenRe);
        unguardedLine = loc.line;
        unguardedSnippet = loc.snippet;
        if (loc.matches) unguardedMatches.push(...loc.matches);
      }
    }

    // 2. Check CSS `outline: none` / `outline: 0` when stylesheet lacks focus-visible recovery
    const cssOutlineNoneRe = /\boutline\s*:\s*(?:none|0)\b/i;
    if (cssClean && cssOutlineNoneRe.test(cssClean) && !focusRecoveryRe.test(cssClean)) {
      const loc = locateRegexInSources([cssClean], cssOutlineNoneRe);
      if (unguardedLine === undefined) {
        unguardedLine = loc.line;
        unguardedSnippet = loc.snippet;
      }
      if (loc.matches) unguardedMatches.push(...loc.matches);
    }

    if (unguardedMatches.length > 0) {
      pushViolation(
        "TONE-004",
        "MUST",
        "unguarded-outline-none",
        "MUST NOT strip keyboard focus with `outline-none` without `:focus-visible` recovery; apply `.tone-focus` or `var(--tone-shadow-focus)`.",
        {
          ...(unguardedLine !== undefined ? { line: unguardedLine } : {}),
          ...(unguardedSnippet ? { snippet: unguardedSnippet } : {}),
          matches: Array.from(new Set(unguardedMatches)).slice(0, 5),
        }
      );
    }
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

  // TONE-007 (MUST, Tone UI): Enforce strict Overlay-Only Glass discipline.
  // Bans layout-card/input/badge/accordion/button glass (`variant="glass"`, `surface="glass"`,
  // `.tone-glass-vessel`, `<ToneGlass tier="vessel" | preset="card">`), and raw `backdrop-blur`
  // outside legitimate floating overlay primitives (`.tone-glass-bar` / `.tone-glass-floating` / `.tone-glass-pill-active`).
  if (isTone) {
    const glassSpamMatches: string[] = [];
    const seenGlassSpam = new Set<string>();
    let firstGlassLine: number | undefined;
    let firstGlassSnippet: string | undefined;

    const recordGlassSpam = (src: string, index: number, token: string) => {
      if (firstGlassLine === undefined) {
        firstGlassLine = lineNumberAt(src, index);
        firstGlassSnippet = lineSnippetAt(src, firstGlassLine);
      }
      if (token && !seenGlassSpam.has(token)) {
        seenGlassSpam.add(token);
        if (glassSpamMatches.length < 6) glassSpamMatches.push(token);
      }
    };

    // 1. `.tone-glass-vessel` class / selector anywhere in code or non-token CSS
    //    (ignore CSS custom property names such as `--tone-glass-vessel-*` and official Tone token definition sheets)
    if (codeClean) {
      const codeVesselClassRe = /(?<![A-Za-z0-9_-])tone-glass-vessel(?![A-Za-z0-9_-])/g;
      let m: RegExpExecArray | null;
      while ((m = codeVesselClassRe.exec(codeClean)) !== null) {
        recordGlassSpam(codeClean, m.index, m[0]);
      }
    }
    if (cssClean && !isToneTokenDefinitionSheet) {
      const cssVesselClassRe = /\.tone-glass-vessel(?![A-Za-z0-9_-])/g;
      let m: RegExpExecArray | null;
      while ((m = cssVesselClassRe.exec(cssClean)) !== null) {
        recordGlassSpam(cssClean, m.index, m[0]);
      }
    }

    // 2. CSS layout-card / button / badge / input glass variants
    if (cssClean) {
      const cssGlassVariantRe =
        /\.tone-(?:card|btn|badge|input|select|textarea)\[data-(?:variant|surface)\s*=\s*["']glass["']\]/g;
      let m: RegExpExecArray | null;
      while ((m = cssGlassVariantRe.exec(cssClean)) !== null) {
        recordGlassSpam(cssClean, m.index, m[0]);
      }
    }

    // 3. JSX/Vue component layout-glass props (`variant="glass"`, `surface="glass"`, `tier="vessel"`, `preset="card"`)
    for (const tag of jsxOpeningTags) {
      if (tag.tagName === "ToneGlass") {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "tier") {
            const bad = findBannedAttrValue(attr, BANNED_GLASS_TIERS);
            if (bad) recordGlassSpam(codeClean, attr.index, `<ToneGlass tier="${bad}">`);
          } else if (attr.normalizedName === "preset") {
            const bad = findBannedAttrValue(attr, BANNED_GLASS_PRESETS);
            if (bad) recordGlassSpam(codeClean, attr.index, `<ToneGlass preset="${bad}">`);
          }
        }
      } else if (tag.tagName.startsWith("Tone") && !OVERLAY_GLASS_COMPONENTS.has(tag.tagName)) {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "variant" || attr.normalizedName === "surface") {
            const bad = findBannedAttrValue(attr, GLASS_ONLY_VALUE);
            if (bad) {
              recordGlassSpam(
                codeClean,
                attr.index,
                `<${tag.tagName} ${attr.normalizedName}="${bad}">`
              );
            }
          }
        }
      }
    }

    // 4. Raw `backdrop-blur*` outside legitimate overlay chrome (scoped per element/classExpr
    //    so unrelated identifiers like `const headers = ...` elsewhere in the file cannot bypass;
    //    explicit blur-removal utilities like `backdrop-blur-none` / `backdrop-blur-0` are allowed)
    if (codeClean) {
      const rawBackdropBlurRe = /\bbackdrop-blur(?:-(?:[a-z0-9_.-]+|\[[^\]]+\]))?(?![a-z0-9_-])/gi;
      const zeroBackdropBlurRe = /^backdrop-blur-(?:none|0|\[0(?:px|rem|em)?\])$/i;
      const scopedGlassClassRe =
        /\btone-glass-(?:bar|floating|pill-active)\b|\btone-modal-scrim\b/i;
      const legitOverlayTagRe =
        /^(?:header|nav|dialog|ToneGlass|ToneDialog|ToneConfirmDialog|ToneSheet|ToneDrawer|TonePopover|ToneTooltip|ToneToast|ToneCommand|ToneFloatingDock)$/i;
      const legitOverlaySlotRe =
        /dialog|popover|sheet|drawer|command|header|dock|tooltip|toast|scrim|overlay/i;

      if (jsxOpeningTags.length > 0) {
        for (const tag of jsxOpeningTags) {
          const isLegitTag =
            legitOverlayTagRe.test(tag.tagName) ||
            tag.attrs.some(
              (a) =>
                (a.normalizedName === "role" &&
                  /^(?:dialog|alertdialog|tooltip|menu|status)$/i.test(
                    a.rawValue.replace(/^["']|["']$/g, "")
                  )) ||
                (a.normalizedName === "data-slot" && legitOverlaySlotRe.test(a.rawValue))
            );
          if (isLegitTag) continue;
          for (const attr of tag.attrs) {
            if (attr.normalizedName !== "className" && attr.normalizedName !== "class") continue;
            if (scopedGlassClassRe.test(attr.rawValue)) continue;
            rawBackdropBlurRe.lastIndex = 0;
            let m: RegExpExecArray | null;
            while ((m = rawBackdropBlurRe.exec(attr.rawValue)) !== null) {
              if (zeroBackdropBlurRe.test(m[0])) continue;
              recordGlassSpam(codeClean, attr.index + m.index, m[0]);
            }
          }
        }
      } else {
        rawBackdropBlurRe.lastIndex = 0;
        let m: RegExpExecArray | null;
        while ((m = rawBackdropBlurRe.exec(codeClean)) !== null) {
          if (zeroBackdropBlurRe.test(m[0])) continue;
          const line = lineNumberAt(codeClean, m.index);
          const snippet = lineSnippetAt(codeClean, line);
          if (!scopedGlassClassRe.test(snippet)) {
            recordGlassSpam(codeClean, m.index, m[0]);
          }
        }
      }
    }

    if (glassSpamMatches.length > 0) {
      pushViolation(
        "TONE-007",
        "MUST",
        "layout-glass-spam",
        `MUST reserve glass strictly for floating overlays (\`.tone-glass-bar\`, \`.tone-glass-floating\`, \`.tone-glass-pill-active\`); remove banned layout/control glass (${glassSpamMatches.join(", ")}) and keep cards, inputs, badges, buttons, and accordions crisp opaque surfaces.`,
        {
          line: firstGlassLine,
          snippet: firstGlassSnippet,
          matches: glassSpamMatches,
        }
      );
    }
  }

  // TONE-008 (MUST, Tone UI): Ban deprecated WebGL2 liquid glass APIs & attributes retired in v1.0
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
  // wide-tracked uppercase labels, and show-and-tell filler subtitles.
  // Evaluates all 4 sub-patterns without short-circuiting so agents receive complete matches per file,
  // while keeping the highest-priority hit's line/snippet (preserving single-violation Map ergonomics).
  if (isTone && codeClean) {
    let slopLoc: ViolationLocation | undefined;
    const slopDetails: string[] = [];
    const slopMatches: string[] = [];
    const seenSlopMatches = new Set<string>();
    const recordSlop013 = (loc: ViolationLocation, detail: string) => {
      if (!slopLoc) slopLoc = { ...loc };
      if (!slopDetails.includes(detail)) slopDetails.push(detail);
      for (const match of loc.matches ?? []) {
        if (match && !seenSlopMatches.has(match)) {
          seenSlopMatches.add(match);
          if (slopMatches.length < 8) slopMatches.push(match);
        }
      }
    };

    // 1. `<p>` paragraphs using 12px / text-xs / --tone-text-xs (12px is strictly for badges, <kbd>, chart ticks)
    const pMicroSizeRe =
      /(?:^|[^a-zA-Z0-9_-])(text-xs(?![a-zA-Z0-9_-])|text-\[\s*(?:length\s*:\s*)?(?:12(?:\.0+)?px|0?\.750*rem|var\(\s*--tone-text-xs\s*\))\s*\])/;
    for (const block of jsxStylingBlocks) {
      if (block.tagName.toLowerCase() === "p") {
        const sizeMatch = pMicroSizeRe.exec(block.text);
        if (sizeMatch) {
          const line = lineNumberAt(codeClean, block.index);
          recordSlop013(
            {
              line,
              snippet: lineSnippetAt(codeClean, line),
              matches: [`<p ${sizeMatch[1]}>`],
            },
            "Do not use `text-xs` / `12px` on `<p>` paragraphs or explanatory captions (12px is strictly for standalone badges, `<kbd>`, and chart ticks); delete filler subtitles or raise essential body copy to `14px–15px` (`--tone-text-caption` / `--tone-text-base`)."
          );
          break;
        }
      }
    }

    // 2. Wide-tracked uppercase labels on non-compact sizes (`text-sm uppercase tracking-wider/widest`)
    const uppercaseWordRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
    const wideTrackRe =
      /(?:^|[^a-zA-Z0-9_-])(tracking-(?:wider|widest)|tracking-\[\s*0?\.(?:0[7-9]|[1-9]\d*)em\s*\])/;
    for (const expr of classExprs) {
      if (uppercaseWordRe.test(expr.text)) {
        const trackMatch = wideTrackRe.exec(expr.text);
        if (trackMatch) {
          const line = lineNumberAt(codeClean, expr.index);
          recordSlop013(
            {
              line,
              snippet: lineSnippetAt(codeClean, line),
              matches: [`uppercase ${trackMatch[1]}`],
            },
            "Remove ALL-CAPS wide-tracked eyebrows (`uppercase tracking-wider/widest`); use plain-case headings or let whitespace separate sections."
          );
          break;
        }
      }
    }

    // 3. Decorative numbered eyebrow prefixes (`01 · OVERVIEW`, `02 • SETTINGS`)
    const numberedEyebrowRe =
      /<(?:span|p|div|h[1-6]|label)\b[^>]*>\s*((?:0[1-9]|1[0-9])\s*[·•|]\s*[A-Za-z\u4e00-\u9fff][^<\n]{1,42})\s*<\/(?:span|p|div|h[1-6]|label)>/;
    const numMatch = numberedEyebrowRe.exec(codeClean);
    if (numMatch) {
      const line = lineNumberAt(codeClean, numMatch.index);
      recordSlop013(
        {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: [numMatch[1]!.trim()],
        },
        "Remove decorative numbered eyebrow prefixes (`01 · XXX`); use a direct heading or plain 1–3 word noun label."
      );
    }

    // 4. Classic AI-slop "show-and-tell" / manual filler subtitles in JSX text or subtitle/description props
    const fillerCopyRe =
      /(?:>|(?:subtitle|description|helperText|caption)\s*=\s*["'])\s*([^<"'{\n]{0,24}(?:在这里(?:管理|配置|查看|设置|调整|编辑)|点击下方(?:按钮)?以|快速(?:浏览|查看|管理|了解)您?的|用于(?:管理|配置|控制)您?的|查看和管理您?的|自定义您?的[^<"'{\n]{0,16}(?:偏好|设置)|(?:Manage|Configure|Customize|View and manage|Control)\s+your\s+[^<"'{\n]{0,40}\b(?:here|settings|preferences|workspace|account)\b|Try clicking below|How this looks (?:in|on)|Click (?:below|here) to)[^<"'{\n]{0,36})/i;
    const fillerMatch = fillerCopyRe.exec(codeClean);
    if (fillerMatch) {
      const line = lineNumberAt(codeClean, fillerMatch.index);
      recordSlop013(
        {
          line,
          snippet: lineSnippetAt(codeClean, line),
          matches: [fillerMatch[1]!.trim()],
        },
        'Remove redundant AI-slop filler subtitles ("Manage your settings here", "在这里管理您的…", "点击下方…"); show, do not tell.'
      );
    }

    // 5. Cliché dummy placeholder copy (Acme / Lorem ipsum / 示例标题 / name@company.com)
    if (!isPrimitiveImpl) {
      const dummyPlaceholderRe =
        /(?:>|(?:placeholder|title|label|value)\s*=\s*["'])\s*([^<"'{\n]{0,40}(?:\bAcme(?:\s+(?:Inc|Corp|Studio|Co))?\b|\bLorem\s+ipsum\b|示例标题|name@company\.com)[^<"'{\n]{0,40})/i;
      const dummyMatch = dummyPlaceholderRe.exec(codeClean);
      if (dummyMatch) {
        const line = lineNumberAt(codeClean, dummyMatch.index);
        recordSlop013(
          {
            line,
            snippet: lineSnippetAt(codeClean, line),
            matches: [dummyMatch[1]!.trim()],
          },
          "Replace cliché dummy placeholders (`Acme`, `Lorem ipsum`, `示例标题`, `name@company.com`) with realistic, domain-coherent data."
        );
      }
    }

    if (slopLoc) {
      pushViolation(
        "TONE-013",
        "MUST",
        "ai-slop-redundant-copy",
        `MUST NOT include AI-slop microcopy or filler subtitles: ${slopDetails.join(" ")}`,
        {
          line: slopLoc.line,
          snippet: slopLoc.snippet,
          ...(slopMatches.length > 0 ? { matches: slopMatches } : {}),
        }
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

  // TONE-015 (MUST, Tone UI): Ban hardcoded #hex / rgb() / hsl() / oklch() / oklab() colors in
  // Tailwind arbitrary classes, JSX/Vue/Svelte inline styles, and non-token CSS declarations
  if (isTone) {
    const colorLiteralAtom = "(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab)\\([^)\\]]+\\))";
    const twArbitraryColorRe = new RegExp(
      `(?:^|[\\s"'\`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|focus-visible|active|disabled):)*(?:bg|text|border|ring|outline|fill|stroke|from|via|to|placeholder|decoration|accent|caret)-\\[\\s*${colorLiteralAtom}\\s*\\])(?=$|[\\s"'\`,;)])`,
      "gi"
    );
    const cssPropColorRe =
      /(?:^|[;{\s])(?:background(?:-color)?|color|border(?:-(?:top|right|bottom|left))?-color|outline-color|fill|stroke)\s*:\s*[^;{}]*(#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[^)]+\)|\bhsla?\(\s*[^)]+\)|\boklch\(\s*[^)]+\)|\boklab\(\s*[^)]+\))/gi;
    // Matches React `style={{ color: '#fff' }}` and Vue `:style="{ color: '#fff' }"`
    const inlineStyleObjColorRe =
      /(?::style|v-bind:style|style)\s*=\s*(?:\{\{|["']\{)[^}]*?(?:backgroundColor|background|color|borderColor|fill|stroke)\s*:\s*["'](#[0-9a-fA-F]{3,8}|rgba?\([^"']+\)|hsla?\([^"']+\)|oklch\([^"']+\)|oklab\([^"']+\))["']/gi;
    // Matches HTML / Svelte `style="color: #fff; background: oklch(...)"`
    const inlineStyleAttrColorRe =
      /(?<![A-Za-z0-9_:-])style\s*=\s*["'][^"']*?(?:background(?:-color)?|color|border(?:-(?:top|right|bottom|left))?-color|fill|stroke)\s*:\s*[^;"']*?(#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[^)]+\)|\bhsla?\(\s*[^)]+\)|\boklch\(\s*[^)]+\)|\boklab\(\s*[^)]+\))/gi;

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
      inlineStyleObjColorRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = inlineStyleObjColorRe.exec(codeClean)) !== null) {
        recordHardcoded(codeClean, m.index, m[1]!);
      }
      inlineStyleAttrColorRe.lastIndex = 0;
      while ((m = inlineStyleAttrColorRe.exec(codeClean)) !== null) {
        recordHardcoded(codeClean, m.index, m[1]!);
      }
    }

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
    // Match every `var(--tone-...)` occurrence (including nested fallback vars like `var(--tone-bg, var(--tone-fake))`)
    const toneVarRefRe = /var\(\s*(--tone-[a-zA-Z0-9_-]+)/g;

    for (const src of sources) {
      toneVarRefRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = toneVarRefRe.exec(src)) !== null) {
        // Skip dynamic template/SCSS interpolations such as `var(--tone-chart-seq-${level})`
        const tailIdx = m.index + m[0].length;
        if (src.startsWith("${", tailIdx) || src.startsWith("#{", tailIdx)) continue;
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
          fixHint: `Replace undefined variable(s): ${suggestionParts.join(", ")}; list valid tokens via \`tone.mjs tokens --slice colors\`.`,
        }
      );
    }
  }

  // TONE-021 (MUST, Tone UI): Ban retired hodgepodge variants & backdoor props across component families
  if (isTone && jsxOpeningTags.length > 0) {
    const hodgepodgeMatches: string[] = [];
    const seenHodgepodge = new Set<string>();
    let firstHodgepodgeLine: number | undefined;
    let firstHodgepodgeSnippet: string | undefined;

    const recordHodgepodge = (index: number, token: string) => {
      if (firstHodgepodgeLine === undefined) {
        firstHodgepodgeLine = lineNumberAt(codeClean, index);
        firstHodgepodgeSnippet = lineSnippetAt(codeClean, firstHodgepodgeLine);
      }
      if (!seenHodgepodge.has(token)) {
        seenHodgepodge.add(token);
        if (hodgepodgeMatches.length < 6) hodgepodgeMatches.push(token);
      }
    };

    for (const tag of jsxOpeningTags) {
      const name = tag.tagName;

      if (BANNED_BUTTON_TAGS.has(name)) {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "variant") {
            const bad = findBannedAttrValue(attr, BANNED_BUTTON_VARIANTS);
            if (bad) recordHodgepodge(attr.index, `<${name} variant="${bad}">`);
          }
        }
      } else if (name === "ToneCard") {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "variant") {
            const bad = findBannedAttrValue(attr, BANNED_CARD_VARIANTS);
            if (bad) recordHodgepodge(attr.index, `<ToneCard variant="${bad}">`);
          } else if (attr.normalizedName === "radius") {
            const bad = findBannedAttrValue(attr, BANNED_CARD_RADII);
            if (bad) recordHodgepodge(attr.index, `<ToneCard radius="${bad}">`);
          } else if (attr.normalizedName === "elevated") {
            recordHodgepodge(attr.index, `<ToneCard elevated>`);
          }
        }
      } else if (name === "ToneBadge") {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "variant") {
            recordHodgepodge(
              attr.index,
              attr.stringValue
                ? `<ToneBadge variant="${attr.stringValue}">`
                : `<ToneBadge variant=...>`
            );
          } else if (attr.normalizedName === "dot") {
            recordHodgepodge(attr.index, `<ToneBadge dot>`);
          } else if (attr.normalizedName === "tone") {
            const bad = findBannedAttrValue(attr, BANNED_BADGE_TONES);
            if (bad) recordHodgepodge(attr.index, `<ToneBadge tone="${bad}">`);
          }
        }
      } else if (name === "ToneAccordion") {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "variant") {
            const bad = findBannedAttrValue(attr, BANNED_ACCORDION_VARIANTS);
            if (bad) recordHodgepodge(attr.index, `<ToneAccordion variant="${bad}">`);
          }
        }
      } else if (SWITCHER_FAMILY_TAGS.has(name)) {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "appearance") {
            const bad = findBannedAttrValue(attr, BANNED_SWITCHER_APPEARANCES);
            if (bad) recordHodgepodge(attr.index, `<${name} appearance="${bad}">`);
          } else if (attr.normalizedName === "variant") {
            const bad = findBannedAttrValue(attr, BANNED_SWITCHER_VARIANTS);
            if (bad) recordHodgepodge(attr.index, `<${name} variant="${bad}">`);
          } else if (attr.normalizedName === "rounded") {
            const bad = findBannedAttrValue(attr, BANNED_SWITCHER_ROUNDED);
            if (bad) recordHodgepodge(attr.index, `<${name} rounded="${bad}">`);
          }
        }
      } else if (FORM_INPUT_FAMILY_TAGS.has(name)) {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "surface") {
            const bad = findBannedAttrValue(attr, BANNED_FORM_SURFACES);
            if (bad) recordHodgepodge(attr.index, `<${name} surface="${bad}">`);
          }
        }
      } else if (name === "ToneGlass") {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "tier") {
            const bad = findBannedAttrValue(attr, BANNED_GLASS_TIERS);
            if (bad) recordHodgepodge(attr.index, `<ToneGlass tier="${bad}">`);
          } else if (attr.normalizedName === "preset") {
            const bad = findBannedAttrValue(attr, BANNED_GLASS_PRESETS);
            if (bad) recordHodgepodge(attr.index, `<ToneGlass preset="${bad}">`);
          }
        }
      } else if (OVERLAY_SOLID_BACKDOOR_TAGS.has(name)) {
        for (const attr of tag.attrs) {
          if (attr.normalizedName === "surface") {
            const bad = findBannedAttrValue(attr, BANNED_OVERLAY_SURFACES);
            if (bad) recordHodgepodge(attr.index, `<${name} surface="${bad}">`);
          }
        }
      }
    }

    if (hodgepodgeMatches.length > 0) {
      pushViolation(
        "TONE-021",
        "MUST",
        "banned-hodgepodge-variant",
        `MUST NOT use retired multi-skin variants or backdoor props (${hodgepodgeMatches.join(", ")}); adopt Tone UI's unified single-opinion component charter (and use global \`data-tone-surface="solid"\` for opaque overlay fallback).`,
        {
          line: firstHodgepodgeLine,
          snippet: firstHodgepodgeSnippet,
          matches: hodgepodgeMatches,
        }
      );
    }
  }

  // TONE-022 (MUST, Tone UI): Ban primitive skin hacks & hand-rolled switchers in consumer code
  if (isTone && codeClean) {
    const hackMatches: string[] = [];
    const seenHacks = new Set<string>();
    let firstHackLine: number | undefined;
    let firstHackSnippet: string | undefined;

    const recordHack = (index: number, token: string) => {
      if (firstHackLine === undefined) {
        firstHackLine = lineNumberAt(codeClean, index);
        firstHackSnippet = lineSnippetAt(codeClean, firstHackLine);
      }
      if (!seenHacks.has(token)) {
        seenHacks.add(token);
        if (hackMatches.length < 6) hackMatches.push(token);
      }
    };

    // 1. Deep slot / role skin override selectors (`[&_[data-slot=...]]:bg-`, `[&_[role=combobox]]:border-`, etc.)
    const deepSlotSkinHackRe =
      /(?:^|[\s"'`])(\[&[^\]]*\[(?:data-slot|role)=[^\]]+\][^\]]*\]:(?:(?:hover|focus|focus-visible|active|dark|disabled|data-\[[^\]]+\]):)*(?:bg-|border(?:$|-|(?=\s|["'`]))|rounded(?:$|-|(?=\s|["'`]))|shadow(?:$|-|(?=\s|["'`]))|backdrop-)[^\s"'`,;]*)/g;
    for (const expr of classExprs) {
      deepSlotSkinHackRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = deepSlotSkinHackRe.exec(expr.text)) !== null) {
        recordHack(expr.index + m.index, m[1]!);
      }
    }

    // 2. Consumer-side `.tone-glass-pill-active` hand-rolled onto `<button>` (or `role="tab|radio|switch"`)
    //    Allowed inside Tone UI primitive implementation files (`modules/ui/*.tsx`, `modules/mobile.tsx`)
    //    and on route navigation `<Link>` / `<a>` elements.
    if (!isPrimitiveImpl) {
      const pillActiveRe = /\btone-glass-pill-active\b/;
      for (const tag of jsxOpeningTags) {
        const lower = tag.tagName.toLowerCase();
        const roleAttr = tag.attrs.find((a) => a.normalizedName === "role");
        const isSwitcherControl =
          lower === "button" ||
          roleAttr?.stringValue === "tab" ||
          roleAttr?.stringValue === "radio" ||
          roleAttr?.stringValue === "switch";
        if (!isSwitcherControl) continue;

        const ownPillMatch = pillActiveRe.exec(tag.rawTag);
        if (ownPillMatch) {
          recordHack(tag.index + ownPillMatch.index, `<${tag.tagName} .tone-glass-pill-active>`);
          continue;
        }
        const subtree = extractJsxElementSubtree(codeClean, tag);
        const childPillMatch = pillActiveRe.exec(subtree);
        if (childPillMatch) {
          recordHack(tag.index + childPillMatch.index, `<${tag.tagName}> .tone-glass-pill-active`);
        }
      }
    }

    // 3. Hand-rolled legacy gray-track (`--tone-control-track`) or solid-block (`bg-[var(--tone-primary)]`) tablist switchers
    const legacyTabTrackRe =
      /--tone-control-track\b|bg-\[var\(\s*--tone-primary\s*\)\]|background(?:Color)?\s*:\s*["']var\(\s*--tone-primary\s*\)["']/;
    for (const tag of jsxOpeningTags) {
      const roleAttr = tag.attrs.find((a) => a.normalizedName === "role");
      if (roleAttr?.stringValue === "tablist") {
        const subtree = extractJsxElementSubtree(codeClean, tag);
        const legacyMatch = legacyTabTrackRe.exec(subtree);
        if (legacyMatch) {
          recordHack(tag.index + legacyMatch.index, `role="tablist" + ${legacyMatch[0]}`);
        }
      } else if (roleAttr?.stringValue === "tab") {
        const legacyMatch = legacyTabTrackRe.exec(tag.rawTag);
        if (legacyMatch) {
          recordHack(tag.index + legacyMatch.index, `role="tab" + ${legacyMatch[0]}`);
        }
      }
    }

    if (hackMatches.length > 0) {
      pushViolation(
        "TONE-022",
        "MUST",
        "no-primitive-skin-hack",
        `MUST NOT override internal primitive slots or hand-roll fake switchers (${hackMatches.join(", ")}); use official Tone UI primitives (\`<ToneTabs>\`, \`<ToneSegmentedControl>\`, \`<ToneSelect>\`, etc.) directly without deep \`[&_[data-slot=...]]\` skin hacks or legacy \`--tone-control-track\`/\`bg-[var(--tone-primary)]\` tablists.`,
        {
          line: firstHackLine,
          snippet: firstHackSnippet,
          matches: hackMatches,
        }
      );
    }
  }

  // TONE-023 (MUST, Tone UI): Ban neon `drop-shadow(0 0 ...)` glows & inline `backdropFilter` double-blur hacks
  if (isTone) {
    const opticalMatches: string[] = [];
    const seenOptical = new Set<string>();
    let firstOpticalLine: number | undefined;
    let firstOpticalSnippet: string | undefined;

    const recordOptical = (src: string, index: number, token: string) => {
      if (firstOpticalLine === undefined) {
        firstOpticalLine = lineNumberAt(src, index);
        firstOpticalSnippet = lineSnippetAt(src, firstOpticalLine);
      }
      if (!seenOptical.has(token)) {
        seenOptical.add(token);
        if (opticalMatches.length < 6) opticalMatches.push(token);
      }
    };

    const neonDropShadowRe =
      /\bdrop-shadow\(\s*0(?:px)?\s+0(?:px)?\s+(?:[1-9]\d*(?:\.\d+)?|0?\.[1-9]\d*)(?:px|rem|em)[^)]*\)|\bdrop-shadow-\[\s*0(?:px)?[_+\s]+0(?:px)?[_+\s]+(?:[1-9]\d*(?:\.\d+)?|0?\.[1-9]\d*)(?:px|rem|em)[^\]]*\]/gi;
    for (const src of sources) {
      neonDropShadowRe.lastIndex = 0;
      let m: RegExpExecArray | null;
      while ((m = neonDropShadowRe.exec(src)) !== null) {
        recordOptical(src, m.index, m[0].trim());
      }
    }

    if (codeClean) {
      const inlineBackdropJsRe =
        /\b((?:WebkitB|b)ackdropFilter\s*:\s*(?!["']none["'])(?:`[^`]*`|"[^"]*"|'[^']*'|[A-Za-z0-9_.($]+))/g;
      let m: RegExpExecArray | null;
      while ((m = inlineBackdropJsRe.exec(codeClean)) !== null) {
        recordOptical(codeClean, m.index, m[1]!.trim());
      }

      const inlineBackdropHtmlRe =
        /\bstyle\s*=\s*["'][^"']*((?:-webkit-)?backdrop-filter\s*:\s*(?!none\b)[^;"']+)[^"']*["']/gi;
      while ((m = inlineBackdropHtmlRe.exec(codeClean)) !== null) {
        recordOptical(codeClean, m.index, m[1]!.trim());
      }
    }

    if (opticalMatches.length > 0) {
      pushViolation(
        "TONE-023",
        "MUST",
        "no-neon-glow-or-inline-blur",
        `MUST NOT use neon \`drop-shadow(0 0 ...)\` outer glows or inline \`backdropFilter\`/\`WebkitBackdropFilter\` double-blur styles (${opticalMatches.join(", ")}); rely strictly on Tone UI's shadow ladder and single-pass overlay glass classes.`,
        {
          line: firstOpticalLine,
          snippet: firstOpticalSnippet,
          matches: opticalMatches,
        }
      );
    }
  }

  // Alignment-focused rules (TONE-018..020):
  // Dormant in default "standard" mode for 100% backward compatibility with existing consumers;
  // enabled as SHOULD when `includeAlignmentRules: true`, and escalated to MUST when `mode: "align"`.
  const runAlignmentRules =
    isTone && (input.mode === "align" || input.includeAlignmentRules === true);
  // TONE-024 (MUST, Tone UI): Ban pastel status boxes, .tone-badge-dot, Sparkles/Wand2 AI clichés, and pulsing status dots
  if (isTone) {
    const slopHits: string[] = [];
    let firstSlopLine: number | undefined;
    let firstSlopSnippet: string | undefined;

    const recordSlop = (src: string, index: number, label: string) => {
      if (firstSlopLine === undefined) {
        firstSlopLine = lineNumberAt(src, index);
        firstSlopSnippet = lineSnippetAt(src, firstSlopLine);
      }
      if (!slopHits.includes(label)) slopHits.push(label);
    };

    const badgeDotCssRe = /\.tone-badge-dot\b/g;
    if (cssClean) {
      let m: RegExpExecArray | null;
      while ((m = badgeDotCssRe.exec(cssClean)) !== null) {
        recordSlop(cssClean, m.index, ".tone-badge-dot");
      }
    }
    if (codeClean) {
      const badgeDotCodeRe = /\btone-badge-dot\b/g;
      let m: RegExpExecArray | null;
      while ((m = badgeDotCodeRe.exec(codeClean)) !== null) {
        recordSlop(codeClean, m.index, ".tone-badge-dot");
      }

      // Ban <Sparkles /> and <Wand2 /> AI cliché icons in consumer / UI code
      // (exempting icon catalog registry files that explicitly document icon primitives)
      const normalizedPath = (input.filePath ?? "").replace(/\\/g, "/");
      const isIconCatalogFile = /(?:^|\/)(?:icons\.tsx|group-foundations-craft\.tsx)$/.test(
        normalizedPath
      );
      if (!isIconCatalogFile) {
        const aiClicheIconRe = /<(Sparkles|Wand2)\b/g;
        while ((m = aiClicheIconRe.exec(codeClean)) !== null) {
          recordSlop(codeClean, m.index, `<${m[1]}>`);
        }
      }

      // Ban pulsing tiny status dots (`h-1.5 w-1.5` / `h-2 w-2` / `size-1.5` / `size-2` + `rounded-full` + `animate-pulse`/`animate-ping`)
      for (const expr of classExprs) {
        const txt = expr.text;
        const hasTinyDotSize =
          /\b(?:h-1\.5\b[^]*\bw-1\.5\b|w-1\.5\b[^]*\bh-1\.5\b|h-2\b[^]*\bw-2\b|w-2\b[^]*\bh-2\b|size-1\.5\b|size-2\b)/.test(
            txt
          );
        if (
          hasTinyDotSize &&
          /\brounded-full\b/.test(txt) &&
          /\banimate-(?:pulse|ping)\b/.test(txt)
        ) {
          recordSlop(codeClean, expr.index, "pulsing-status-dot");
        }

        // Ban inline pastel status boxes (`bg-[var(--tone-*-soft)]` + `border-[var(--tone-*-border)]` on inline pill/badge spans)
        const hasSemanticSoftBg =
          /\bbg-\[var\(--tone-(?:success|warning|danger|info|ai)-soft\)\]/.test(txt);
        const hasSemanticBorder =
          /\bborder-\[var\(--tone-(?:success|warning|danger|info|ai)-border\)\]/.test(txt);
        if (hasSemanticSoftBg && hasSemanticBorder && /\binline-flex\b/.test(txt)) {
          recordSlop(codeClean, expr.index, "pastel-inline-status-box");
        }
      }
    }

    if (slopHits.length > 0) {
      pushViolation(
        "TONE-024",
        "MUST",
        "no-pastel-status-or-dot-slop",
        `MUST NOT use pastel status boxes, legacy status dots, pulsing indicator dots, or Sparkles/Wand2 AI cliché icons (${slopHits.join(", ")}); use chromeless 1.5px optical linear micro-icons (\`<ToneBadge tone="..."/>\` / \`<ToneStatusIcon />\` / \`<ToneSpinner />\`) with exception-only semantic hue.`,
        {
          line: firstSlopLine,
          snippet: firstSlopSnippet,
          matches: slopHits,
        }
      );
    }
  }

  const g2GeomStandalone = isTone
    ? findG2GeometryViolations(codeClean, cssClean, classExprs)
    : null;
  const imeHandlersStandalone =
    isTone && !isPrimitiveImpl && codeClean
      ? findUnguardedImeEnterHandlers(codeClean, jsxOpeningTags)
      : null;
  const blockingDialogsStandalone =
    isTone && !isPrimitiveImpl && codeClean
      ? findBlockingNativeDialogs(codeClean, input.filePath)
      : null;
  const verticalJumpHazardsStandalone =
    isTone && !isPrimitiveImpl && codeClean ? detectVerticalCenteringJumpHazards(codeClean) : [];

  if (runAlignmentRules) {
    const alignLevel: Rfc2119Level = input.mode === "align" ? "MUST" : "SHOULD";
    const signals = inspectAlignmentSignalsFromClean(
      codeClean,
      cssClean,
      classExprs,
      jsxStylingBlocks
    );

    // TONE-018: Apple G² geometry (MUST in all modes) + default Tailwind shadows (SHOULD in advisory, MUST in align)
    if (signals.rawGeometryMatches.length > 0) {
      const hasG2Violation = Boolean(g2GeomStandalone && g2GeomStandalone.count > 0);
      const geomLevel: Rfc2119Level = hasG2Violation ? "MUST" : alignLevel;
      const geomHints: string[] = [];
      if (g2GeomStandalone?.stale135Found) {
        geomHints.push("upgrade stale `superellipse(1.35)` to G² capsule `superellipse(1.06)`");
      }
      if (g2GeomStandalone?.nonCircularPillFound) {
        geomHints.push(
          "replace non-circular `rounded-full` capsules with `rounded-[var(--tone-radius-pill)]` (reserve `rounded-full` strictly for 1:1 circles)"
        );
      }
      const extraHint = geomHints.length > 0 ? ` (${geomHints.join("; ")})` : "";
      pushViolation(
        "TONE-018",
        geomLevel,
        "tailwind-default-geometry",
        `${geomLevel} replace raw Tailwind default geometry utilities or stale G² capsule styles (${signals.rawGeometryMatches.join(", ")}) with Tone UI radius/shadow tokens (\`rounded-[var(--tone-radius-md)]\`, \`rounded-[var(--tone-radius-pill)]\`, \`shadow-[var(--tone-shadow-card)]\`, etc.)${extraHint} or run \`tone.mjs fix --write\`.`,
        {
          line: signals.firstGeometryLine,
          snippet: signals.firstGeometrySnippet,
          matches: signals.rawGeometryMatches,
        }
      );
    }

    // TONE-019: Heavily hand-styled raw native controls, blocking alert/confirm/prompt dialogs (P1-10),
    // and Enter-to-submit text inputs missing CJK IME `isComposing` / `isImeComposing` guard (P1-11).
    // Official Tone UI primitives (`/* @tone-ui-primitive */` or repo module paths) intentionally wrap native controls.
    if (!isPrimitiveImpl) {
      const nativeControlParts: string[] = [];
      const nativeControlMatches: string[] = [];
      let nativeControlLine: number | undefined;
      let nativeControlSnippet: string | undefined;

      if (signals.rawStyledControls.length > 0) {
        const firstCtrl = signals.rawStyledControls[0]!;
        nativeControlLine = firstCtrl.line;
        nativeControlSnippet = firstCtrl.snippet;
        const uniqueTags = [...new Set(signals.rawStyledControls.map((c) => `<${c.tag}>`))];
        const suggestionMap: Record<RawStyledControlHit["tag"], string> = {
          button: "`<ToneButton>` / `.tone-btn`",
          input: "`<ToneInput>` / `.tone-input`",
          select: "`<ToneSelect>` / `.tone-select`",
          textarea: "`<ToneTextarea>` / `.tone-textarea`",
        };
        const suggestions = [
          ...new Set(signals.rawStyledControls.map((c) => suggestionMap[c.tag])),
        ].join(", ");
        nativeControlParts.push(
          `adopt Tone UI components or contract classes (${suggestions}) instead of heavily hand-styling raw native ${uniqueTags.join(", ")} controls`
        );
        nativeControlMatches.push(...uniqueTags);
      }

      if (blockingDialogsStandalone && blockingDialogsStandalone.hits.length > 0) {
        if (nativeControlLine === undefined) {
          nativeControlLine = blockingDialogsStandalone.firstLine;
          nativeControlSnippet = blockingDialogsStandalone.firstSnippet;
        }
        const callList = blockingDialogsStandalone.hits.map((h) => `\`${h}\``).join(", ");
        nativeControlParts.push(
          `replace blocking native ${callList} with \`ToneToaster\` + Undo (reversible) or \`ToneConfirmDialog\` / \`ToneAlertDialog\` (irreversible)`
        );
        for (const hit of blockingDialogsStandalone.hits) {
          if (!nativeControlMatches.includes(hit)) nativeControlMatches.push(hit);
        }
      }

      if (imeHandlersStandalone && imeHandlersStandalone.hits.length > 0) {
        if (nativeControlLine === undefined) {
          nativeControlLine = imeHandlersStandalone.firstLine;
          nativeControlSnippet = imeHandlersStandalone.firstSnippet;
        }
        for (const hit of imeHandlersStandalone.hits) {
          nativeControlParts.push(
            `guard CJK IME composition (\`e.nativeEvent.isComposing || e.keyCode === 229\` or \`isImeComposing(e)\`) before submitting on \`Enter\` inside \`${hit}\``
          );
          if (!nativeControlMatches.includes(hit)) nativeControlMatches.push(hit);
        }
      }

      if (nativeControlParts.length > 0) {
        pushViolation(
          "TONE-019",
          alignLevel,
          "styled-raw-native-control",
          `${alignLevel} ${nativeControlParts.join("; ")}.`,
          {
            line: nativeControlLine,
            snippet: nativeControlSnippet,
            matches: nativeControlMatches,
          }
        );
      }
    }

    // TONE-020: Nested bordered rounded containers & P1-09 vertical-centering jump hazards on Tabs/Collapsible containers
    if (signals.nestedBorderCards.length > 0 || verticalJumpHazardsStandalone.length > 0) {
      const containerParts: string[] = [];
      const containerMatches: string[] = [];
      let containerLine: number | undefined;
      let containerSnippet: string | undefined;

      if (signals.nestedBorderCards.length > 0) {
        const firstNested = signals.nestedBorderCards[0]!;
        containerLine = firstNested.line;
        containerSnippet = firstNested.snippet;
        containerParts.push(
          `NOT nest a bordered rounded container (\`<${firstNested.innerTag}>\`) inside another bordered container (\`<${firstNested.outerTag}>\`); use borderless recessed \`bg-[var(--tone-bg-subtle)]\` surface hierarchy instead`
        );
        containerMatches.push(`<${firstNested.outerTag}> > <${firstNested.innerTag}>`);
      }

      if (verticalJumpHazardsStandalone.length > 0) {
        const firstJump = verticalJumpHazardsStandalone[0]!;
        if (containerLine === undefined) {
          containerLine = firstJump.line;
          containerSnippet = firstJump.snippet;
        }
        containerParts.push(
          `NOT vertically center container \`<${firstJump.containerTag}>\` with \`${firstJump.hazard}\` around ${firstJump.targetTag} (P1-09: content height changes will shift the trigger vertically; top-anchor with \`items-start\` / \`justify-start\` / \`mb-auto\`)`
        );
        for (const hit of verticalJumpHazardsStandalone.slice(0, 4)) {
          const label = `${hit.hazard} -> ${hit.targetTag}`;
          if (!containerMatches.includes(label)) containerMatches.push(label);
        }
      }

      pushViolation(
        "TONE-020",
        alignLevel,
        "nested-border-wireframe",
        `${alignLevel} ${containerParts.join("; ")}.`,
        {
          line: containerLine,
          snippet: containerSnippet,
          matches: containerMatches,
        }
      );
    }
  } else {
    // Standard mode: Apple G² continuous geometry (`TONE-018`) is ALWAYS enforced as MUST;
    // P1-10 native dialogs, P1-11 CJK IME safety, and P1-09 vertical jump hazards remain SHOULD advisories.
    if (g2GeomStandalone && g2GeomStandalone.count > 0) {
      const hints: string[] = [];
      if (g2GeomStandalone.rawRadiusFound) {
        hints.push(
          "replace raw Tailwind or pixel border-radius literals with Tone UI G² tokens (`rounded-[var(--tone-radius-sm|md|lg|xl)]` / `var(--tone-radius-*)`)"
        );
      }
      if (g2GeomStandalone.stale135Found) {
        hints.push(
          "upgrade deprecated `superellipse(1.35)` to Apple G² capsule `superellipse(1.06)`"
        );
      }
      if (g2GeomStandalone.nonCircularPillFound) {
        hints.push(
          "replace non-circular `rounded-full` capsules with `rounded-[var(--tone-radius-pill)]` (reserve `rounded-full` strictly for 1:1 circles)"
        );
      }
      pushViolation(
        "TONE-018",
        "MUST",
        "tailwind-default-geometry",
        `MUST ${hints.join("; ")} (${g2GeomStandalone.matches.join(", ")}); run \`tone.mjs fix --write\` to autofix safely.`,
        {
          line: g2GeomStandalone.firstLine,
          snippet: g2GeomStandalone.firstSnippet,
          matches: g2GeomStandalone.matches,
        }
      );
    }

    const std019Parts: string[] = [];
    const std019Matches: string[] = [];
    let std019Line: number | undefined;
    let std019Snippet: string | undefined;

    if (blockingDialogsStandalone && blockingDialogsStandalone.hits.length > 0) {
      std019Line = blockingDialogsStandalone.firstLine;
      std019Snippet = blockingDialogsStandalone.firstSnippet;
      const callList = blockingDialogsStandalone.hits.map((h) => `\`${h}\``).join(", ");
      std019Parts.push(
        `replace blocking native ${callList} with \`ToneToaster\` + Undo (reversible) or \`ToneConfirmDialog\` / \`ToneAlertDialog\` (irreversible)`
      );
      std019Matches.push(...blockingDialogsStandalone.hits);
    }

    if (imeHandlersStandalone && imeHandlersStandalone.hits.length > 0) {
      if (std019Line === undefined) {
        std019Line = imeHandlersStandalone.firstLine;
        std019Snippet = imeHandlersStandalone.firstSnippet;
      }
      std019Parts.push(
        `guard CJK IME composition (\`e.nativeEvent.isComposing || e.keyCode === 229\` or \`isImeComposing(e)\`) before submitting on \`Enter\` inside ${imeHandlersStandalone.hits.map((h) => `\`${h}\``).join(", ")}`
      );
      for (const hit of imeHandlersStandalone.hits) {
        if (!std019Matches.includes(hit)) std019Matches.push(hit);
      }
    }

    if (std019Parts.length > 0) {
      pushViolation(
        "TONE-019",
        "SHOULD",
        "styled-raw-native-control",
        `SHOULD ${std019Parts.join("; ")}.`,
        {
          line: std019Line,
          snippet: std019Snippet,
          matches: std019Matches,
        }
      );
    }

    if (verticalJumpHazardsStandalone.length > 0) {
      const firstJump = verticalJumpHazardsStandalone[0]!;
      const matches = [
        ...new Set(verticalJumpHazardsStandalone.map((h) => `${h.hazard} -> ${h.targetTag}`)),
      ].slice(0, 6);
      pushViolation(
        "TONE-020",
        "SHOULD",
        "nested-border-wireframe",
        `SHOULD NOT vertically center container \`<${firstJump.containerTag}>\` with \`${firstJump.hazard}\` around ${firstJump.targetTag} (P1-09: content height changes will shift the trigger vertically; top-anchor with \`items-start\` / \`justify-start\` / \`mb-auto\`).`,
        {
          line: firstJump.line,
          snippet: firstJump.snippet,
          matches,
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
