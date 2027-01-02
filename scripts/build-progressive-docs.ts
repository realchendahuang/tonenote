/* ==========================================================================
 * Tone UI · 100% Pure-Static 4-Level Progressive Disclosure Retrieval Builder
 *
 * Emits the complete L0 -> L1 -> L2 retrieval tree under `apps/web/public/r/tone/`
 * directly from the real built manifest, AST-extracted component specs, and
 * single-source `tokens.css` (zero hardcoded inventories, zero drift):
 *   - L0 Entrypoints: `start.md` (<= 2.5 KB), `lite.md` (<= 4.5 KB)
 *   - L1 Lightweight Cards (~1–4 KB):
 *       `guides/{align,genui,review-dispatch,critic,ux-walkthrough,multi-agent,workdir}.md`
 *       `stacks/{react,vue,svelte,html,docs,desktop,native}.md`
 *       `index/{intents,layout,forms,data,feedback,navigation,ai,blocks}.md`
 *       `tokens/{core,typography,elevation,motion}.md` (`core.md` < 1.5 KB)
 *       `rules/{color,typography,layout,copy,motion,a11y}.md`
 *       `recipes/index.md`
 *   - L2 Slim Pull-on-Demand Cards:
 *       `api/<slug>.md` for EVERY manifest item (AST Props + minimal usage + 2 guardrails + L3 link; strips 20–90 KB source)
 *       `recipes/{settings,dashboard,list-detail,auth,modal-form,landing,ai-chat,pricing}.md`
 *       `retrieval-map.json` (compact machine-readable paths, modular token/style slices, categories, byte sizes)
 * ========================================================================== */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SYSTEM_TOPICS } from "../apps/web/src/components/system/system-topics.ts";
import { TONE_PRINCIPLES } from "../packages/core/src/principles.ts";
import {
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_STATUS_SCHEMA,
} from "../packages/tokens/src/schema/palettes.ts";
import { extractCssRootAndDarkVars } from "./_shared/css.ts";
import { pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";
import { escapeMdCell } from "./_shared/markdown.ts";

export const PROGRESSIVE_DOC_BUDGETS = {
  /** Single-source slim SKILL.md ceiling (<= 4 KB) */
  skillMaxBytes: 4096,
  /** Slim SKILL.md YAML frontmatter ceiling (<= 1.5 KB for rich bilingual triggers + read-only allowed-tools) */
  skillFrontmatterMaxBytes: 1536,
  /** Online packs/tone/SKILL.md ceiling (<= 4.5 KB) */
  packSkillMaxBytes: 4608,
  /** Compact v2 slug-index.json ceiling (<= 26 KB) */
  slugIndexMaxBytes: 26624,
  /** STRICT <= 2.0 KB (2048 B) */
  startMaxBytes: 2048,
  /** STRICT <= 4.0 KB (4096 B) */
  liteMaxBytes: 4096,
  /** STRICT < 1.5 KB (1536 B) */
  coreTokensMaxBytes: 1536,
  /** L1 guide / stack / rule / token card ceiling (<= 3.5 KB) */
  l1CardMaxBytes: 3584,
  /** L1 intent & auto-generated scenario index card ceiling (<= 4.0 KB) */
  l1IndexMaxBytes: 4096,
  /** L2 golden recipe ceiling (<= 4.0 KB) */
  recipeMaxBytes: 4096,
  /** L2 slim api/<slug>.md ceiling (<= 3.5 KB, no full TSX source) */
  apiMaxBytes: 3584,
  /** Modular /packs/tone/tokens/<slice>.{css,json} slice ceiling (<= 12 KB) */
  tokenSliceMaxBytes: 12288,
  /** Single-shot `tone.mjs plan` blueprint ceiling (<= 6 KB) */
  cliPlanMaxBytes: 6144,
  /** Per-turn CLI hard caps (enforced by tone.mjs BudgetedOutputGuard) */
  cliApiMaxItems: 4,
  cliApiMaxBytes: 10240,
  cliRecipeMaxItems: 1,
  cliL1MaxItems: 2,
  cliL1MaxBytes: 8192,
  cliL3MaxBytes: 16384,
} as const;

export const PROGRESSIVE_INDEX_CATEGORIES = [
  "layout",
  "forms",
  "data",
  "feedback",
  "navigation",
  "ai",
  "blocks",
] as const;

export type ProgressiveIndexCategory = (typeof PROGRESSIVE_INDEX_CATEGORIES)[number];

export const PROGRESSIVE_GUIDE_SLUGS = [
  "align",
  "genui",
  "review-dispatch",
  "critic",
  "ux-walkthrough",
  "multi-agent",
  "workdir",
] as const;

export type ProgressiveGuideSlug = (typeof PROGRESSIVE_GUIDE_SLUGS)[number];

export interface EmbeddedOfflineDocsSnapshot {
  start: string;
  lite: string;
  guides: Record<ProgressiveGuideSlug, string>;
  recipes: Record<ProgressiveRecipeSlug, string>;
}
export const PROGRESSIVE_STACK_SLUGS = [
  "react",
  "vue",
  "svelte",
  "html",
  "docs",
  "desktop",
  "native",
] as const;
export const PROGRESSIVE_TOKEN_SLUGS = ["core", "typography", "elevation", "motion"] as const;
export const PROGRESSIVE_RULE_SLUGS = [
  "color",
  "typography",
  "layout",
  "copy",
  "motion",
  "a11y",
] as const;
export const PROGRESSIVE_RECIPE_SLUGS = [
  "settings",
  "dashboard",
  "list-detail",
  "auth",
  "modal-form",
  "landing",
  "ai-chat",
  "pricing",
] as const;

export type ProgressiveRecipeSlug = (typeof PROGRESSIVE_RECIPE_SLUGS)[number];

export const PACK_TOKEN_SLICE_IDS = [
  "colors",
  "geometry",
  "typography",
  "elevation",
  "glass",
  "motion",
] as const;

export type PackTokenSliceId = (typeof PACK_TOKEN_SLICE_IDS)[number];

export const PACK_STYLE_SLICE_IDS = [
  "00-layers",
  "01-tokens",
  "02-base-typography",
  "02b-prose",
  "02c-layout-utilities",
  "03-surfaces-glass",
  "04-controls-tactile",
  "05-motion-transitions",
  "06-prose-code",
  "07-a11y-print",
] as const;

export type PackStyleSliceId = (typeof PACK_STYLE_SLICE_IDS)[number];

export interface ProgressiveDocComponentProp {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  description?: string;
}

export interface ProgressiveDocComponentSpec {
  name: string;
  source: string;
  kind: "component" | "icon" | "hook" | "provider" | "motion" | "constant" | "utility";
  category: string;
  layer: string;
  registryItem: string;
  description: string;
  propsType?: string;
  props: ProgressiveDocComponentProp[];
  installCommand: string;
}

export interface ProgressiveDocItemSpec {
  name: string;
  type?: string;
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies?: string[];
  layer: string;
  repoPath: string;
  /** Canonical local module import path derived from `/r/tone/<slug>.json` `files[0].path` (e.g. `@/components/ui/button`). */
  importPath?: string;
  extractedFrom?: string;
}

export interface BuildProgressiveDocsOptions {
  toneRegistryDir: string;
  tokensCss: string;
  items: ReadonlyArray<ProgressiveDocItemSpec>;
  components: ReadonlyArray<ProgressiveDocComponentSpec>;
  contentHash: string;
  version: string;
  origin: string;
  githubRepoBase: string;
}

export interface RetrievalFileEntry {
  path: string;
  bytes: number;
  category?: string;
  layer?: string;
}

export interface ProgressiveRetrievalMap {
  schemaVersion: "1.0.0";
  version: string;
  contentHash: string;
  origin: string;
  inspectorUrl: string;
  principlesUrl: string;
  planCommand: string;
  scaffoldCommand: string;
  systemSpecs: ReadonlyArray<{
    slug: string;
    group: string;
    path: string;
    titleEn: string;
  }>;
  slices: {
    tokensIndex: string;
    tokenSlices: ReadonlyArray<{
      id: PackTokenSliceId;
      cssPath: string;
      jsonPath: string;
    }>;
    stylesIndex: string;
    styleSlices: ReadonlyArray<{
      id: PackStyleSliceId;
      cssPath: string;
    }>;
  };
  budgets: typeof PROGRESSIVE_DOC_BUDGETS;
  levels: {
    L0: {
      start: RetrievalFileEntry;
      lite: RetrievalFileEntry;
    };
    L1: {
      guides: RetrievalFileEntry[];
      stacks: RetrievalFileEntry[];
      index: RetrievalFileEntry[];
      tokens: RetrievalFileEntry[];
      rules: RetrievalFileEntry[];
      recipesIndex: RetrievalFileEntry;
    };
    L2: {
      recipes: RetrievalFileEntry[];
      apiBase: string;
      apiCount: number;
      apiTotalBytes: number;
      apiMaxObservedBytes: number;
      api: Record<string, RetrievalFileEntry>;
    };
    L3: {
      docsBase: string;
      fullManifest: string;
      llmsTxt: string;
      fullDesignSpec: string;
    };
  };
}

function byteSize(text: string): number {
  return Buffer.byteLength(text, "utf-8");
}

function compactSummary(raw: string, maxLen = 112): string {
  const clean = raw
    .replace(/\s+/g, " ")
    .replace(/^Tone UI\s+/i, "")
    .trim();
  const firstSentence = clean.split(/(?<=[.。])\s+/)[0] ?? clean;
  const candidate = firstSentence.length <= maxLen ? firstSentence : clean;
  if (candidate.length <= maxLen) return candidate.replace(/\.$/, "");
  const slice = candidate.slice(0, maxLen - 1);
  // Prefer breaking at a complete clause/word boundary rather than slicing mid-word.
  const wordEnd = Math.max(
    slice.lastIndexOf(" "),
    slice.lastIndexOf("，"),
    slice.lastIndexOf("；")
  );
  const safeSlice = wordEnd >= Math.floor(maxLen * 0.55) ? slice.slice(0, wordEnd) : slice;
  return `${safeSlice.replace(/[\s,;:.—–-]+$/, "")}…`;
}

export function parseTokensByMode(tokensCss: string): {
  light: Map<string, string>;
  dark: Map<string, string>;
} {
  return extractCssRootAndDarkVars(tokensCss);
}

function tokenVal(map: Map<string, string>, name: string, fallback = "—"): string {
  const val = map.get(name);
  if (!val) return fallback;
  return val.length > 44 ? `${val.slice(0, 43)}…` : val;
}

function resolveItemImportPath(item: ProgressiveDocItemSpec): string | null {
  if (item.importPath) return item.importPath;
  if (item.name === "base" || item.name === "fonts" || item.type === "registry:style") {
    return null;
  }
  if (item.repoPath.includes("/modules/ui/")) {
    return `@/components/ui/${item.name}`;
  }
  if (item.type === "registry:lib") {
    const libName = item.name === "utils" ? "tone-cn" : `tone-${item.name}`;
    return `@/lib/${libName}`;
  }
  return `@/components/tone/${item.name}`;
}

const SLUG_CATEGORY_OVERRIDES: Readonly<Record<string, ProgressiveIndexCategory>> = {
  // Navigation & menus
  tabs: "navigation",
  "segmented-control": "navigation",
  pagination: "navigation",
  breadcrumb: "navigation",
  menubar: "navigation",
  "navigation-menu": "navigation",
  "sidebar-nav": "navigation",
  toc: "navigation",
  "dropdown-menu": "navigation",
  "context-menu": "navigation",
  "command-dialog": "navigation",
  "shortcut-sheet": "navigation",
  "index-bar": "navigation",
  "infinite-scroll": "navigation",
  // Feedback & overlays
  dialog: "feedback",
  "confirm-dialog": "feedback",
  sheet: "feedback",
  drawer: "feedback",
  popover: "feedback",
  tooltip: "feedback",
  "hover-card": "feedback",
  "floating-bar": "feedback",
  // Forms
  "filter-bar": "forms",
  "preset-tile": "forms",
  "wheel-picker": "forms",
  "number-keyboard": "forms",
  "slide-to-confirm": "forms",
  "rich-text-editor": "forms",
  "field-group": "forms",
  // Data display & charts
  "list-cell": "data",
  "indexed-list": "data",
  "data-grid": "data",
  "virtual-data-grid": "data",
  charts: "data",
  "chart-sync-provider": "data",
  // Layout & foundations
  card: "layout",
  separator: "layout",
  "aspect-ratio": "layout",
  "scroll-area": "layout",
  "split-pane": "layout",
  "spatial-stage": "layout",
  base: "layout",
  fonts: "layout",
  shells: "layout",
  mobile: "layout",
  fluid: "layout",
  glass: "layout",
  "glass-pill": "layout",
  // Blocks, SaaS patterns & editorial sections
  blocks: "blocks",
  patterns: "blocks",
  editorial: "blocks",
};

export function classifyProgressiveIndexCategory(
  item: ProgressiveDocItemSpec,
  specs: ReadonlyArray<ProgressiveDocComponentSpec>
): ProgressiveIndexCategory {
  const override = SLUG_CATEGORY_OVERRIDES[item.name];
  if (override) return override;
  if (item.layer === "L4" || item.name.endsWith("-block")) return "blocks";

  const cats = new Set(specs.map((s) => s.category));
  if (cats.has("blocks") || cats.has("patterns") || cats.has("editorial")) return "blocks";
  if (cats.has("ai-workbench") || item.name === "ai" || item.name === "ai-stream") return "ai";
  if (cats.has("forms")) return "forms";
  if (cats.has("charts") || cats.has("data-display")) return "data";
  if (cats.has("feedback") || cats.has("overlays")) return "feedback";
  if (cats.has("navigation")) return "navigation";
  return "layout";
}

function buildStartMd(origin: string, version: string): string {
  const displayVer = `v${version.split(".").slice(0, 2).join(".")}`;
  const p0Compact: Record<string, string> = {
    "P0-01": "Cut non-essentials.",
    "P0-02": "1 concern/screen.",
    "P0-03": "Work first; silent defaults.",
    "P0-04":
      "Space>borders; overlay glass; G² MUST (`superellipse(1.75)`, `--tone-radius-pill` `1.06`, `rounded-full` 1:1, `rounded-[inherit]`).",
    "P0-05": "1 CTA; 90/9/1; no glow.",
    "P0-06": "Icons/form first.",
    "P0-07": "No filler/`01 ·`/`Acme`; `<Verb> <Obj>`.",
  };
  const p1Compact: Record<string, string> = {
    "P1-08": "`⌘K`/`Esc`/`Delete`≠`Remove`",
    "P1-09": "`<=250ms` top-align `tabular-nums`",
    "P1-10": "No `alert`/`confirm`, Undo",
    "P1-11": "AA `>=12px` `.tone-focus` `44px` `16px` IME",
  };
  const p0Lines = TONE_PRINCIPLES.filter((p) => p.tier === "p0")
    .map((p) => `${p.index + 1}. **${p.code} ${p.enName}**: ${p0Compact[p.code] ?? p.enRule}`)
    .join("\n");
  const p1Line = TONE_PRINCIPLES.filter((p) => p.tier === "p1")
    .map((p) => `**${p.code}** ${p1Compact[p.code] ?? p.enName}`)
    .join(" · ");

  return `# Tone UI (${displayVer}) — L0 Start Router

> ${origin} · **NEVER** dump \`tokens.css\`/\`DESIGN.md\`/\`docs/*\`/47KB \`/r/tone/llms.txt\`. Web: \`/r/tone/retrieval-map.json\`.

## P0 Conflict Precedence (Veto)
${p0Lines}
- ${p1Line}

## Task Triage
- **Micro-edit**: Edit (+ \`api/<slug>.md\`); skip critic.
- **New screen**: \`tone.mjs plan "<goal>"\` (<=6KB) + \`tone.mjs scaffold <archetype>\` or \`/r/tone/recipes/index.md\` + \`api/<slug>.md\` (<=4) -> \`audit --fix --write\` -> \`guides/review-dispatch.md\` (small: \`/r/tone/lite.md\`).
- **Align**: \`/r/tone/guides/align.md\` + \`/r/tone/guides/workdir.md\` + \`stacks/<id>.md\`.
- **Audit/Team**: \`/r/tone/guides/review-dispatch.md\` (\`--role reviewer\`) · \`/r/tone/guides/multi-agent.md\`.
- **Internals**: \`/r/tone/docs/<slug>.md\` (\`--internals\`) + \`/packs/tone/DESIGN.md\`.

## Endpoints
- **L1/Slices**: \`/r/tone/index/intents.md\` · \`/r/tone/tokens/{core,typography,elevation,motion}.md\` · \`/packs/tone/{tokens,styles}/index.json\` · \`stacks/*\` · \`rules/*\` · \`guides/genui.md\`
- **L2/Gate**: \`/r/tone/api/<slug>.md\` · \`/r/tone/principles.json\` · \`${origin}/packs/tone/tone-inspector.js\` · \`tone.mjs plan|scaffold|tokens --slice|css --slice|api|recipe|audit --fix --align|verify --motion|handoff\`
`;
}

function buildLiteMd(
  origin: string,
  light: Map<string, string>,
  dark: Map<string, string>
): string {
  const core10: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", "Canvas"],
    ["--tone-bg-surface", "Card / panel"],
    ["--tone-bg-subtle", "Recessed fill"],
    ["--tone-ink", "Headings & body"],
    ["--tone-ink-secondary", "Nav & labels"],
    ["--tone-ink-muted", "Timestamps"],
    ["--tone-border", "Hairline"],
    ["--tone-primary", "Primary CTA"],
    ["--tone-accent", "1% accent"],
    ["--tone-danger", "Error / delete"],
  ];

  const tokenRows = core10
    .map(
      ([name, role]) =>
        `| \`${name}\` | \`${tokenVal(light, name)}\` | \`${tokenVal(dark, name)}\` | ${role} |`
    )
    .join("\n");

  return `# Tone UI — L0 Lite Floor ("Golden 15")

> Fast-model menu: 15 components, 10 tokens, or \`.tone-app\` floor. Base: \`${origin}\`

## 0. 11 Principles (P0 Veto · P1 Floor — \`/r/tone/principles.json\`)
1. **P0-01** Cut non-essentials. 2. **P0-02** 1 concern/screen. 3. **P0-03** Work first; silent defaults. 4. **P0-04** Space > borders; overlay glass; G² corners. 5. **P0-05** 1 CTA; 90/9/1. 6. **P0-06** Icons/form first. 7. **P0-07** No filler/\`01 ·\`; \`<Verb> <Obj>\`.
8. **P1-08** \`⌘K\`/\`Esc\`/\`Delete\`≠\`Remove\`. 9. **P1-09** \`<=250ms\`, top-align, \`tabular-nums\`. 10. **P1-10** No \`alert\`/\`confirm\`, Undo. 11. **P1-11** AA, \`>=12px\`, \`.tone-focus\`, \`44px\`, \`16px\` mobile, IME.

## 1. Bare-HTML Floor
Load \`${origin}/packs/tone/tone.css\` + \`<div class="tone-app">\`. Bare \`h1-h4\`, \`button\`, \`input\`, \`select\`, \`textarea\`, \`table\`, \`dialog\` inherit Tone surfaces, \`400/500/600\`, \`>=12px\`, focus rings, Light/Dark & nested-card healing. Slots: \`.tone-page\`, \`.tone-stack\`, \`.tone-settings-group\`, \`.tone-metric-grid\`, \`.tone-toolbar\`, \`.tone-empty-state\`.

## 2. Core 10 Tokens
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
${tokenRows}

Geometry (G² MUST): \`--tone-radius-{sm,md,lg,xl}\` (\`--tone-g2-scale: 1.55\`, \`superellipse(1.75)\`, \`r<=0.42*min\`), \`--tone-radius-pill\` (\`superellipse(1.06)\`), \`rounded-full\` (1:1), \`rounded-[inherit]\`, \`--tone-shadow-card\`.

## 3. Golden 15 Components (\`/r/tone/api/<slug>.md\`, zero \`@radix-ui/*\`)
1. [\`button\`](/r/tone/api/button.md): \`<ToneButton variant="primary" loading={busy}>Save</ToneButton>\`
2. [\`input\`](/r/tone/api/input.md): \`<ToneInput value={q} onChange={onChange} clearable />\`
3. [\`field\`](/r/tone/api/field.md): \`<ToneField label="Site" required error={err}><ToneInput /></ToneField>\`
4. [\`select\`](/r/tone/api/select.md): \`<ToneSelect value={role} onValueChange={setRole} options={opts} />\`
5. [\`switch\`](/r/tone/api/switch.md): \`<ToneSwitch checked={on} onCheckedChange={setOn} label="Alerts" />\`
6. [\`checkbox\`](/r/tone/api/checkbox.md): \`<ToneCheckbox checked={ok} onCheckedChange={setOk} label="Require SSO" />\`
7. [\`card\`](/r/tone/api/card.md): \`<ToneCard><ToneCardHeader><ToneCardTitle>Billing</ToneCardTitle></ToneCardHeader><ToneCardContent>{body}</ToneCardContent></ToneCard>\`
8. [\`badge\`](/r/tone/api/badge.md): \`<ToneBadge tone="success">Active</ToneBadge>\`
9. [\`tabs\`](/r/tone/api/tabs.md): \`<ToneTabs items={items} value={tab} onChange={setTab} />\`
10. [\`dialog\`](/r/tone/api/dialog.md): \`<ToneDialog open={open} onClose={close} title="Invite" footer={<ToneButton>Send</ToneButton>}>{form}</ToneDialog>\`
11. [\`dropdown-menu\`](/r/tone/api/dropdown-menu.md): \`<ToneDropdownMenu trigger={<ToneButton variant="secondary">Actions</ToneButton>} items={items} />\`
12. [\`table\`](/r/tone/api/table.md): \`<ToneTable><ToneTableHeader>...</ToneTableHeader><ToneTableBody>...</ToneTableBody></ToneTable>\`
13. [\`kpi-card\`](/r/tone/api/kpi-card.md): \`<ToneKpiCard label="Published docs" value="1,482" delta="+1.83%" />\`
14. [\`empty-state\`](/r/tone/api/empty-state.md): \`<ToneEmptyState title="No sites" action={<ToneButton>Add site</ToneButton>} />\`
15. [\`toaster\`](/r/tone/api/toaster.md): \`<ToneToaster />\` + \`toneToast.success("Saved")\`

**Next**: GenUI (\`@tone-ui/json-render\`): \`/r/tone/catalog.json\` · Screens: \`/r/tone/recipes/index.md\` · Inspector: \`${origin}/packs/tone/tone-inspector.js\`
`;
}

function buildAlignGuideMd(origin: string): string {
  return `# Tone UI — 4-Phase Anti-Laziness Alignment (Path C)

> Migrate existing apps/repos. Skip for Path A micro-edits. Keep process artifacts in \`.tone/\` ([workdir.md](/r/tone/guides/workdir.md)).

## Phase 1 — Foundation + Full Inventory (Before Page Edits)
1. **CSS & Self-Hosted Fonts**: Load \`${origin}/packs/tone/tone.css\` + \`tailwind-v4.css\`, install self-hosted fonts via \`npx shadcn@latest add ${origin}/r/tone/fonts.json\` (never hotlink \`tonenote.chendahuang.com/fonts/*\`), add \`tone-app\` on root.
2. **Enumerate Every UI/Style File**: Run \`tone.mjs principles\` (if unfamiliar) + \`tone.mjs scan src/ --write-plan\` (auto-writes \`.tone/.gitignore\`) then \`tone.mjs fix src/ --write\` for mechanical Tailwind-to-Tone cleanup. Zero-shell: write a numbered \`[ ]\` file checklist first.

## Phase 2 — Anchor Page (Prove Standard Once)
Migrate 1 primary screen 100% end-to-end:
- Pull slim L2 \`${origin}/r/tone/api/<slug>.md\` (<= 4/turn; never L3 \`docs/<slug>.md\`).
- Replace hand-styled \`<button>\`, \`<input>\`, \`<select>\`, \`<textarea>\`, and modal divs with \`Tone*\` or \`.tone-*\` DOM contracts.
- Eliminate all Tailwind default palettes (\`bg-white\`, \`bg-gray-*\`, \`text-slate-*\`), default radii/shadows (use G² \`--tone-radius-*\`, \`--tone-radius-pill\` capsules, \`rounded-full\` strictly for 1:1 circles), and hardcoded \`#hex\`/\`rgb()\`.
- Verify Light + Dark across Desktop & Mobile before batch rollout.

## Phase 3 — Scoped Batch Rollout (1–3 Files Per Turn)
Order: **Shared UI -> App shell & nav -> Feature pages -> Overlays**.
- Limit each turn to **1–3 files**; zero half-migrated files. Lookup slugs via \`tone.mjs index intents\` ([intents.md](/r/tone/index/intents.md)).

## Phase 4 — Copy Diet, Functional Reality Check & Verification
1. **Copy Diet (Subtraction)**: Delete ALL-CAPS eyebrows, \`01 ·\` prefixes, \`<p className="text-xs">\`, filler subtitles, and \`Acme\`/\`1,000\`/\`2h ago\` dummies.
2. **Functional Reality Check (4 Checks on Interactive UI)**:
   - **Save & Reload**: Verify persistence after reload (or label local simulation).
   - **Toast Clearance**: Trigger \`ToneToaster\` and confirm bottom actions stay clickable.
   - **Edit Pre-fill & Sync**: Open an existing record, verify real pre-fill and cross-view sync.
   - **Failure & Retry**: Force one failure; verify inline error, preserved input, duplicate-free retry. *(No browser -> \`交互未经浏览器验证\`.)*
3. **Static & Runtime Gate**: Run \`tone.mjs audit src/ --align --receipt\` until \`MUST: 0\` & zero-migration = \`0\`, plus \`tone.mjs verify <url> --review-pack --motion\` (or \`${origin}/packs/tone/tone-inspector.js\`).
4. **Blind Review & Delivery**: Build a sanitized handoff via \`tone.mjs handoff --to reviewer --mode unscored\` (follow [review-dispatch.md](/r/tone/guides/review-dispatch.md); **never pre-read \`critic.md\`**) and validate the JSON verdict via \`tone.mjs handoff --validate-verdict\`. Confirm \`.tone/\` zero-leak; deliver 5-item summary + <= 3 numbered next steps (1st marked \`推荐\`).
- **Next**: \`tone.mjs stack <react|vue|svelte|html>\` · \`tone.mjs scan src/ --write-plan\` · \`tone.mjs handoff --to reviewer --mode unscored\`
`;
}

const GENUI_GROUP_ORDER = [
  "layout",
  "feedback",
  "input",
  "navigation",
  "data",
  "charts",
  "overlay",
  "ai",
] as const;

type GenUiGroupKey = (typeof GENUI_GROUP_ORDER)[number];

interface GenUiGuideStats {
  readonly total: number;
  readonly coreTotal: number;
  readonly vueCount: number;
  readonly groups: Record<GenUiGroupKey, number>;
}

const PROGRESSIVE_REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function countCatalogCategoriesInSource(filePath: string): Partial<Record<GenUiGroupKey, number>> {
  const counts: Partial<Record<GenUiGroupKey, number>> = {};
  if (!existsSync(filePath)) return counts;
  const source = readFileSync(filePath, "utf-8");
  for (const m of source.matchAll(/^ {4}category:\s*"([a-z]+)"/gm)) {
    const key = m[1] as GenUiGroupKey;
    if ((GENUI_GROUP_ORDER as readonly string[]).includes(key)) {
      counts[key] = (counts[key] ?? 0) + 1;
    }
  }
  return counts;
}

function resolveGenUiGuideStats(): GenUiGuideStats {
  const coreCounts = countCatalogCategoriesInSource(
    join(PROGRESSIVE_REPO_ROOT, "packages/json-render/src/catalog.ts")
  );
  const extCounts = countCatalogCategoriesInSource(
    join(PROGRESSIVE_REPO_ROOT, "packages/json-render/src/catalog-extended.ts")
  );
  const groups: Record<GenUiGroupKey, number> = {
    layout: 0,
    feedback: 0,
    input: 0,
    navigation: 0,
    data: 0,
    charts: 0,
    overlay: 0,
    ai: 0,
  };
  let coreTotal = 0;
  let total = 0;
  for (const key of GENUI_GROUP_ORDER) {
    const coreVal = coreCounts[key] ?? 0;
    const extVal = extCounts[key] ?? 0;
    groups[key] = coreVal + extVal;
    coreTotal += coreVal;
    total += groups[key];
  }
  const vueCompDir = join(PROGRESSIVE_REPO_ROOT, "packages/vue/src/components");
  const vueCount = existsSync(vueCompDir)
    ? readdirSync(vueCompDir).filter((name) => name.endsWith(".vue")).length
    : 0;
  return { total, coreTotal, vueCount, groups };
}

function buildGenUiGuideMd(origin: string): string {
  const stats = resolveGenUiGuideStats();
  const groupSummary = GENUI_GROUP_ORDER.map((key) => `\`${key}\` (${stats.groups[key]})`).join(
    ", "
  );
  return `# Tone UI — Constrained Generative UI (\`@tone-ui/json-render\`)

> ${stats.total}-component zero-drift GenUI runtime · Base: \`${origin}\` · Catalogs: \`/r/tone/{catalog,a2ui-catalog,openui-library}.json\` · Principles: \`/r/tone/principles.json\`

## 1. ${stats.total}-Component Catalog & Compact Prompt
- **${GENUI_GROUP_ORDER.length} Groups**: ${groupSummary}.
- **Compact Prompt**: \`catalog.prompt({ includeGroups, includeComponents })\` embeds the 11-principle Tone rules and single-line TS signatures with feature-gated pruning; \`toneCoreCatalog\` (${stats.coreTotal} core components) fits in ~2.2K tokens.

## 2. Streaming, Fault Isolation & User-Edit Shield
- **Flat Element Map + RFC 6902 JSONL**: \`{ root, elements, state }\` streamed via \`add\`/\`replace\`/\`remove\` patches or Markdown \`tone-ui\` fences; unarrived children skip silently.
- **Per-Node Last-Valid-Frame**: \`ToneElementErrorBoundary\` retains \`lastValidChildren\` on malformed streaming frames (zero white-screen) and recovers on the next valid patch.
- **\`dirtyPaths\` Shield**: \`createToneRendererRuntime\` protects user-edited state paths from late streaming \`spec.state\` patches (\`resetDirtyPaths()\` clears on explicit reset).
- **Repair & Safety**: \`createToneRepairStream\` (Web \`TransformStream\`), \`$repeat\` (\`$item\`/\`$index\`), 18 pure \`$fn\` helpers, zero-RegExp form validation, allowlisted URLs, fail-closed \`destructive\` approval.

## 3. Chat HITL, W3C WebMCP & Offline DevTools
- **Chat HITL**: \`ToneGenUIMessage\` + \`createToneGenUITools\` (\`present\` for read-only cards; \`prompt\` for blocking HITL form collection + \`serializeToneMessageState\`).
- **W3C WebMCP**: Opt-in via \`<ToneSpecRenderer agent={toneAgent} />\` or \`attachToneSpecToAgent\` — exposes surface snapshots, bound-field-only \`setField\`, and fail-closed risk-mapped actions.
- **Offline DevTools**: \`ToneGenUIDevtools\` ships \`mulberry32\` chunk replay, convergence verification, Proxy mock action sandbox, and local \`ToneGenUIEventBus\` (zero CDN/telemetry).

## 4. Modular Install (\`shadcn\` v3 -> \`@/lib/tone-json-render/*\`)
Install full \`/r/tone/json-render.json\` or modular slices via \`npx shadcn@latest add ${origin}/r/tone/<item>\`:
- \`json-render-core.json\` — Core runtime, ${stats.total} catalog/registry, renderer, chat/HITL, WebMCP (\`@/lib/tone-json-render/{core,renderer,chat,webmcp}\`)
- \`json-render-openui.json\` — OpenUI + AG-UI bridges, \`zod\` only (\`@/lib/tone-json-render/{openui,ag-ui}\`)
- \`json-render-protocols.json\` — Google A2UI 1.0 + AG-UI SSE (\`@/lib/tone-json-render/{a2ui,ag-ui}\`)
- \`json-render-channels.json\` — 8 IM/Email compilers, zero React deps (\`@/lib/tone-json-render/channels\`)
- \`json-render-devtools.json\` — Offline \`ToneGenUIDevtools\` (\`@/lib/tone-json-render/devtools\`)

## 5. Multi-Protocol, Channels & Cross-Platform
- **OpenUI (4-Layer Zero Hard Dep)**: \`createToneOpenUILibrary\` DI factory (React ${stats.total} + Vue ${stats.vueCount} with real \`.ref\` slot unions) + zero-prompt-change \`fromOpenUIParseResult\` + \`examples/openui-tone-ui/\`.
- **AG-UI & A2UI 1.0**: Zero-dep \`createToneAgUiAdapter\` (SSE + \`STATE_DELTA\` + \`argsEmittedSoFar\` dedup) and bidirectional multi-surface \`createToneA2UIAdapter\`.
- **8 IM/Email Channels & Native**: Feishu 2.0, DingTalk, WeCom, Slack, Discord V2, Teams 1.5, Telegram (64B codec), Pure Architectural Neutral Email; plus \`@tone-ui/vue/genui\`, Vanilla \`mountToneSpec\`, and ${stats.total}-comp \`packages/native-{swift,kotlin,miniprogram}/\`.
`;
}

function buildReviewDispatchGuideMd(origin: string): string {
  return `# Tone UI — Blind Review & AI-to-AI Handoff Dispatch (Author-Only)

> **Role Isolation (\`MUST\`)**: Author reads **this file only**. **NEVER** pre-read [critic.md](/r/tone/guides/critic.md) or [ux-walkthrough.md](/r/tone/guides/ux-walkthrough.md) (CLI locks them behind \`--role reviewer|ux\`). Parallel teams: [multi-agent.md](/r/tone/guides/multi-agent.md).

## 1. Dispatch Matrix
| Scope | Visual Blind Critic | Blind UX Walkthrough |
| :--- | :--- | :--- |
| **New screen (Path B)** | Isolated critic, **Scored** (1–10 + vetoes + 8-item gate) | Parallel if core interactive flows exist |
| **Alignment (Path C)** | Isolated critic, **Unscored** (respects locked brand) | Optional if workflows changed |
| **Audit only (Path D)** | Scored or unscored per request; deliver & **STOP** | Only if requested |
| **Micro-edit (Path A)** | **Skip** — eyeball target + neighbors | **Skip** |

## 2. Sanitized Handoff Packet (\`tone.mjs handoff\`)
Generate a mechanically sanitized packet (read-only stdout default; add \`--write\` with consent to save \`.tone/handoff-*.{json,md}\` with \`packetHash\`, \`sanitized: true\`, \`withheld[]\`):
- **Visual Critic (\`--to reviewer\`)**:
  \`tone.mjs handoff --to reviewer --review-pack .tone/review-pack --receipt .tone/audit-receipt.json --mode scored|unscored --round 1 --anchor "..."\`
  - **MUST Give**: Light + Dark shots (\`tone.mjs verify --review-pack\` WebP \`<=1600px\`), \`tone.mjs audit\` / \`${origin}/packs/tone/tone-inspector.js\` summary, task, hard constraints, 1-line anchor.
  - **MUST NOT Give**: **Source code, git diffs, author rationale, or prior scores.**
- **UX Walkthrough (\`--to ux\`)**:
  \`tone.mjs handoff --to ux --url <url> --viewport 1440x900 --fixtures "..." --bounds "..."\`
  - **MUST Give**: Live URL, viewport, test fixtures, safety bounds.
  - **MUST NOT Give**: **Source code, raw \`TASK.md\`, click scripts, rationale, or bug lists.**

## 3. Machine-Readable Verdict & 2-Round Circuit Breaker
1. Critic/UX returns JSON matching \`verdictSchema\`: \`{ decision: "pass"|"patch"|"redo", role, round, mode, executorId, model, packetHash, evidenceRefs, score?, keep[], blockers[{ severity?, principleId, ruleId?, region, fact, cost, fixHint }], unverified? }\`.
2. Validate deterministically: \`tone.mjs handoff --validate-verdict <file|-> --role reviewer|ux --round <1|2>\`.
3. **Feedback Execution**: \`decision: "redo"\` (\`重做：…\`) rebuilds the flagged skeleton from the 5-line anchor; \`patch\` fixes \`blockers[]\` by impact while preserving every \`keep[]\` (\`保留：…\`) lock. Re-shoot only changed regions.
4. **Anti-Oscillation Circuit Breaker (\`maxRounds: 2\`)**: If \`round >= 2\` and \`decision !== "pass"\`, \`--validate-verdict\` exits \`2\` (\`circuitBreaker.triggered: true\`) — **FREEZE edits and escalate the concrete trade-off (\`blockers[]\` vs \`keep[]\`) to the human.**

## 4. Isolation Proof & Honest Degradation (\`MUST\`)
- Record \`executorId\` + \`model\` + \`packetHash\` + \`evidenceRefs\` in delivery notes.
- Missing isolated \`executorId\` -> MUST state \`未独立评审\` / \`未完成独立 UX 走查\`.
- No vision access -> \`未验证实际视觉\` (forbid scores). No live browser -> \`静态 UX 走查\`.
- **Next**: \`tone.mjs verify <url> --review-pack --motion\` · \`tone.mjs handoff --to reviewer\`
`;
}

function buildCriticGuideMd(origin: string): string {
  return `# Tone UI — Independent Critic Manual (Reviewer-Only)

> **REVIEWER-ONLY (\`Generator != Critic\`)**: Author **MUST NOT** pre-read. **Report only — never edit files.** Separate visible defects from taste; if clean, return \`"decision": "pass"\`.

## 0. Intent & P0 Precedence
State in 1 sentence who the screen serves and its main job. **P0 Precedence**: \`P0-01..P0-07\` veto decoration, filler copy, or extra chrome.

## 1. Hard Vetoes (BEFORE Scoring & 8-Item Gate)
If **ANY** holds, set \`decision: "patch"|"redo"\`, append \`不可发布\`, cap \`score <= 7\` (\`MUST: 0\` cannot override):
1. **Unreadable Text**: Real copy blurred, clipped, overlapped, or low-contrast (esp. Dark).
2. **3-Second Thumbnail**: At \`480px\` (\`180px\` mobile) & text-masked 3s — focal subject or primary CTA unclear. *(Workspaces: surface order & anomaly focus.)*
3. **Skin-Swap**: Swapping product name leaves hero equally valid.
4. **Fake / Placeholder**: Leftover \`Acme\`, \`Lorem\`, \`示例标题\`, or fake saves.
5. **P0 Filler / Chrome / Concept Mixing (\`P0-01..07\`)**: Explanatory subtitles under clear titles, prose repeating universal icons, mixed unrelated concerns, nested bordered cards, or welcome/default banners pushing work below fold.

## 2. 8-Item Binary Rubric (YES / NO)
| # | Gate | Binary Check |
| :--- | :--- | :--- |
| **1** | **Tokens & 90/9/1** | \`--tone-bg\`/\`--tone-bg-surface\`/\`--tone-ink\`, 1 CTA (\`P0-05\`), \`<=1%\` accent, zero Tailwind palettes/\`#hex\`? |
| **2** | **Typography** | Tone sans/CJK active, \`>=12px\`, \`400/500/600\`, \`font-sans tone-tabular\` numbers, zero serif? |
| **3** | **P0 Copy** | Zero filler subtitles, icon-explaining prose, ALL-CAPS/\`01 ·\`, or auto-default banners (\`P0-03/06/07\`)? |
| **4** | **Components** | Uses \`Tone*\`, \`.tone-*\` contracts, or \`.tone-app\` floor over raw HTML (\`P1-08\`)? |
| **5** | **Space & G²** | 1 concern (\`P0-02\`), work above fold (\`P0-03\`), zero nested cards (\`P0-04\`), overlay glass, G² (\`superellipse(1.75)\` rects, \`--tone-radius-pill\` \`superellipse(1.06)\` capsules, \`rounded-full\` 1:1 circles)? |
| **6** | **Contrast** | WCAG AA (\`>=4.5:1\`, controls \`>=3:1\`), zero \`opacity-*\` haze, \`--tone-ink-on-accent\` on fills (\`P1-11\`)? |
| **7** | **Motion/A11y** | \`.tone-focus\`, zero \`transition-all\`, width-locked loading, top-aligned panels, pause tilt, IME \`isComposing\`, \`>=44px\` taps, \`16px\` mobile inputs, faster exits (\`P1-09/11\`)? |
| **8** | **Proof** | Zero unmigrated files; Light/Dark proof via \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit/verify\`? |

## 3. Structured Verdict (\`tone.mjs handoff --validate-verdict\`)
- **Scored (1–10)**: \`9–10\` benchmark; \`8\` crisp; \`7\` 1 blocker; \`5–6\` **\`decision:"redo"\` (\`重做：<block + reason>\`)**; \`1–4\` blocked. **Unscored**: top 3 subtraction fixes; **never score/rebrand**. Static shots -> \`未验证动效\` in \`unverified\`.
- **\`maxRounds: 2\`**: Round 2 checks prior blockers & regressions only (zero scope creep); unresolved conflicts stay \`patch\`/\`redo\` for human escalation.
- Emit fenced JSON (\`{ "decision": "pass"|"patch"|"redo", "role": "reviewer", "round": 1|2, "mode": "scored"|"unscored", "executorId", "model", "packetHash", "evidenceRefs": [], "vetoes": [], "score"?: 1..10, "keep": ["保留：..."], "blockers": [{ "severity": "veto"|"must"|"should", "principleId": "P0-04", "ruleId"?: "TONE-...", "region", "fact", "cost", "fixHint" }], "unverified": [] }\`, max 5 blockers) + brief \`意图：…\`, \`保留：…\`, \`VERDICT: PASS | FAIL\`.
`;
}

function buildUxWalkthroughGuideMd(): string {
  return `# Tone UI — Black-Box UX Walkthrough (UX Subagent Only)

> **UX SUBAGENT ONLY**: Author **MUST NOT** pre-read. Operate the live page strictly as a first-time user. **NEVER** inspect source code, DevTools, raw \`TASK.md\`, click scripts, or design rationale. No runnable browser -> immediately tag \`静态 UX 走查\` in \`unverified[]\` and never claim any flow passed.

## 1. Four-Step Walkthrough Protocol
1. **Blind Product Comprehension**: Before clicking, state in plain words what product this appears to be, who it serves, and the main job visible on screen. *(Never wait for scripted clicks or test every link mechanically.)*
2. **Self-Selected Core Path**: Pick the single most important visible task and walk it end-to-end. Log each step as \`Saw -> Why I acted -> What actually happened\`. Neither act artificially lost nor rationalize confusing UI.
3. **Friction & Feedback Logging**: Classify every real obstacle with exact tags:
   - **卡住 (\`blocked\`)**: Cannot proceed or dead-end state.
   - **走错 (\`misled\`)**: Outcome contradicts expectation and forces backtracking.
   - **犹豫 (\`hesitated\`)**: Had to pause, guess, or compare ambiguous labels/controls.
   Check loading, completion, and failure feedback near the action without blocking subsequent controls.
4. **High-Impact Cap (Max 3 Blockers)**: Report at most **3** blockers that impair the main task, separating **observed fact** (location, action, actual result, evidence), **likely cause**, and **target outcome**. Unsure whether product bug or fixture limit -> mark \`待复现\`.

## 2. Machine-Readable Verdict Contract (\`tone.mjs handoff --validate-verdict --role ux\`)
Emit a fenced JSON verdict plus a brief plain-language trace (max 2 review rounds; if unresolved after Round 2, freeze & escalate the UX trade-off to the human):
\`\`\`json
{
  "decision": "pass | patch | redo",
  "role": "ux",
  "round": 1,
  "executorId": "<subagent-id>",
  "model": "<model-name>",
  "packetHash": "<from-handoff-packet>",
  "task": "<self-selected core task>",
  "outcome": "completed | partial | failed",
  "evidenceRefs": ["<live-url-or-shot>"],
  "keep": ["<1-2 intuitive flows to preserve>"],
  "blockers": [
    {
      "frictionType": "blocked | misled | hesitated",
      "principleId": "P0-03",
      "region": "<screen/control>",
      "fact": "<observed action + result>",
      "cost": "<user impact>",
      "fixHint": "<observable target behavior>"
    }
  ],
  "unverified": ["<e.g. mobile touch, offline, or 静态 UX 走查>"]
}
\`\`\`
- **Hard Boundaries**: Never assign aesthetic scores, infer human efficiency from agent timing, or claim findings equal real-user success rates.
`;
}

function buildMultiAgentGuideMd(origin: string): string {
  return `# Tone UI — Multi-Agent Parallel UI Engineering Protocol

> Coordinate a **Coordinator AI**, **N Parallel Author AIs**, a **Read-Only Verifier AI**, and an **Independent Blind Critic/UX AI** without context bloat, merge collisions, or infinite ping-pong.

## 1. Role Topology (Strict Separation)
| Role | Owns | Forbidden |
| :--- | :--- | :--- |
| **Coordinator AI** | Task split, 5-line design anchor, shared contracts, serialized integration build, final human escalation | Competing with authors on the same file |
| **Author AI (\`1..N\`)** | Disjoint file slice (\`--own\`), local typecheck/lint/unit tests, fixing bounced defects | Editing \`--forbid\` files, concurrent full builds/codegen, pre-reading \`critic.md\` |
| **Read-Only Verifier** | Real-browser checks (\`tone.mjs verify --review-pack --motion\` / \`tone-inspector.js\`), Light/Dark × Desktop/Mobile evidence, bouncing \`file:line\` + \`ruleId\` to owner | Editing any source or generated file |
| **Blind Critic / UX** | Independent review from sanitized handoff packet only; structured JSON verdict | Seeing source code, git diffs, author rationale, or prior scores; editing files |

## 2. Four Non-Negotiable Coordination Laws
1. **Disjoint File Ownership & Serialized Codegen**: Give every worker explicit \`--own\` and \`--forbid\` globs via \`tone.mjs handoff --to worker\`. Two authors NEVER touch the same file; workers NEVER run concurrent registry/bundle/site codegen — Coordinator runs full build & validation once after all slices land.
2. **Reference-by-ID & Receipt-Hash Handoffs**: Pass compact pointers (\`packetHash\`, \`.tone/audit-receipt.json\`, \`ruleId\`, \`principleId\`, \`file:line\`, screenshot paths) instead of pasting diffs, \`tokens.css\`, or long prose between agents.
3. **Isolation Proof & Honest Degradation (\`Generator != Critic\`)**: Every review verdict MUST include non-empty \`executorId\`, \`model\`, \`packetHash\`, and \`evidenceRefs[]\`. Missing isolated executor -> MUST tag \`未独立评审\`; no vision -> \`未验证实际视觉\`; no browser -> \`静态 UX 走查\`.
4. **Preservation Locks (\`keep[]\`) & 2-Round Circuit Breaker (\`maxRounds: 2\`)**: Fixing \`blockers[]\` must preserve every \`keep[]\` lock. Cap AI-to-AI review at **2 rounds**: if \`round >= 2\` and \`decision !== "pass"\`, \`tone.mjs handoff --validate-verdict\` exits \`2\` (\`circuitBreaker.triggered: true\`) — **STOP looping, freeze the diff, and escalate the concrete trade-off to the human.**

## 3. Shared Floor & Canonical Handoff Sequence
All workers obey the 11 Design Principles (\`/r/tone/principles.json\`) and G² corners (\`superellipse(1.75)\` rects, \`--tone-radius-pill\` \`superellipse(1.06)\` capsules, \`rounded-full\` 1:1 circles only).
\`\`\`bash
# 1. Dispatch parallel workers with disjoint ownership
tone.mjs handoff --to worker --task "Polish settings" --own "src/settings/**" --forbid "src/shell/**" --anchor "..." --verify "pnpm typecheck"
# 2. Coordinator integrates -> capture receipt + real-browser evidence
tone.mjs audit src/ --align --receipt && tone.mjs verify <url> --review-pack --motion
# 3. Build sanitized Blind Critic packet & validate JSON verdict
tone.mjs handoff --to reviewer --review-pack .tone/review-pack --receipt .tone/audit-receipt.json --mode scored --round 1
tone.mjs handoff --validate-verdict .tone/verdict.json --role reviewer --round 1
\`\`\`
- **Next**: [review-dispatch.md](/r/tone/guides/review-dispatch.md) · [workdir.md](/r/tone/guides/workdir.md) · \`${origin}/packs/tone/tone-inspector.js\`
`;
}

function buildWorkdirGuideMd(): string {
  return `# Tone UI — \`.tone/\` Process Workspace & Zero-Leak Hygiene

> Keep temporary process artifacts strictly separated from production deliverables. Never treat \`.tone/\` as a deliverable folder.

## 1. Directory & Safety Rules
- **Precedence**: Respect user \`--out\` paths and existing scratch dirs. Do **not** create \`.tone/\` for Path A micro-edits.
- **Symlink Safety**: If \`.tone\` exists as a regular file or foreign symlink, abort immediately — never overwrite or follow foreign symlinks.
- **Internal \`.gitignore\`**: When \`tone.mjs scan --write-plan\`, \`verify\`, \`compare\`, or \`handoff --write\` creates \`.tone/\`, auto-write \`.tone/.gitignore\`:
  \`\`\`gitignore
  *
  !.gitignore
  \`\`\`
  - **NEVER** modify repo root \`.gitignore\`. Preserve custom \`.tone/.gitignore\` with a warning.
- **On-Demand Subpaths**: \`.tone/alignment.json\` (plan), \`.tone/audit-receipt.json\` (receipt), \`.tone/verify/\` or \`.tone/review-pack/\` (shots/report), \`.tone/handoff-*.{json,md}\` (sanitized AI-to-AI packets), \`.tone/review/\` (critic/UX verdicts), \`.tone/compare/\` (comparator HTML). Never write secrets/PII into \`.tone/\`.

## 2. Pre-Delivery Zero-Leak Checks (5 Checks)
1. **\`git diff\`**: Only production code and requested docs.
2. **\`git status\`**: Zero untracked screenshots/logs/temp JSON outside \`.tone/\`.
3. **Zero \`.tone/\` Imports**: Production source/CSS/HTML contain zero \`.tone/\` references.
4. **Clean Repo Root**: No stray shots or cache files in repo root.
5. **Clear Split**: List formal changed files separately from \`.tone/\` evidence paths.
- **Next**: \`tone.mjs audit src/ --align --receipt\` · \`tone.mjs handoff --to reviewer\`
`;
}

function buildDefaultSchemaCoreTokenMaps(): {
  light: Map<string, string>;
  dark: Map<string, string>;
} {
  const baseL = TONE_DEFAULT_CANVAS_SCHEMA.light;
  const baseD = TONE_DEFAULT_CANVAS_SCHEMA.dark;
  const accL = TONE_DEFAULT_ACCENT_SCHEMA.light;
  const accD = TONE_DEFAULT_ACCENT_SCHEMA.dark;
  const stL = TONE_STATUS_SCHEMA.light;
  const stD = TONE_STATUS_SCHEMA.dark;
  return {
    light: new Map<string, string>([
      ["--tone-bg", baseL.bg],
      ["--tone-bg-surface", baseL.surface],
      ["--tone-bg-subtle", baseL.subtle],
      ["--tone-ink", baseL.ink],
      ["--tone-ink-secondary", baseL.inkSecondary],
      ["--tone-ink-muted", baseL.inkMuted],
      ["--tone-border", baseL.border],
      ["--tone-primary", baseL.primary],
      ["--tone-accent", accL.accent],
      ["--tone-danger", stL.danger.base],
    ]),
    dark: new Map<string, string>([
      ["--tone-bg", baseD.bg],
      ["--tone-bg-surface", baseD.surface],
      ["--tone-bg-subtle", baseD.subtle],
      ["--tone-ink", baseD.ink],
      ["--tone-ink-secondary", baseD.inkSecondary],
      ["--tone-ink-muted", baseD.inkMuted],
      ["--tone-border", baseD.border],
      ["--tone-primary", baseD.primary],
      ["--tone-accent", accD.accent],
      ["--tone-danger", stD.danger.base],
    ]),
  };
}

/**
 * Pure single-source L0/L1 doc renderers shared directly by `tone.mjs`
 * (bundled into `skills/tone-ui/scripts/tone.mjs` via esbuild tree-shaking)
 * so airgapped/offline coding agents receive byte-identical SSOT docs in <5ms
 * with zero manual duplication.
 */
export function renderEmbeddedStartMd(origin: string, version: string): string {
  return buildStartMd(origin, version);
}

export function renderEmbeddedLiteMd(origin: string): string {
  const { light, dark } = buildDefaultSchemaCoreTokenMaps();
  return buildLiteMd(origin, light, dark);
}

export function renderEmbeddedGuideMd(slug: ProgressiveGuideSlug, origin: string): string {
  switch (slug) {
    case "align":
      return buildAlignGuideMd(origin);
    case "genui":
      return buildGenUiGuideMd(origin);
    case "review-dispatch":
      return buildReviewDispatchGuideMd(origin);
    case "critic":
      return buildCriticGuideMd(origin);
    case "ux-walkthrough":
      return buildUxWalkthroughGuideMd();
    case "multi-agent":
      return buildMultiAgentGuideMd(origin);
    case "workdir":
      return buildWorkdirGuideMd();
  }
}

export function renderEmbeddedRecipes(origin: string): Record<ProgressiveRecipeSlug, string> {
  return buildRecipesMd(origin, new Map()).recipes;
}

export function renderEmbeddedRecipeMd(slug: ProgressiveRecipeSlug, origin: string): string {
  return buildRecipesMd(origin, new Map()).recipes[slug];
}

export function buildEmbeddedOfflineDocsSnapshot(
  origin: string,
  version: string
): EmbeddedOfflineDocsSnapshot {
  return {
    start: renderEmbeddedStartMd(origin, version),
    lite: renderEmbeddedLiteMd(origin),
    guides: {
      align: buildAlignGuideMd(origin),
      genui: buildGenUiGuideMd(origin),
      "review-dispatch": buildReviewDispatchGuideMd(origin),
      critic: buildCriticGuideMd(origin),
      "ux-walkthrough": buildUxWalkthroughGuideMd(),
      "multi-agent": buildMultiAgentGuideMd(origin),
      workdir: buildWorkdirGuideMd(),
    },
    recipes: renderEmbeddedRecipes(origin),
  };
}

function buildStacksMd(origin: string): Record<(typeof PROGRESSIVE_STACK_SLUGS)[number], string> {
  return {
    react: `# Tone UI — React 19 Stack Setup

> Reference adapter: **React 19 + Tailwind CSS v4 + \`@base-ui/react\` + \`motion/react\` + \`lucide-react\`**. Zero \`@radix-ui/*\`.

## 1. Install Base Tokens, CSS Floor & Self-Hosted Fonts
\`\`\`bash
npx shadcn@latest add ${origin}/r/tone/base.json ${origin}/r/tone/fonts.json
\`\`\`
Import once in your global CSS (after \`@import "tailwindcss";\`):
\`\`\`css
@import "./styles/tone-tokens.css" layer(components);
@import "./styles/tone-tailwind.css";
@import "./styles/tone-fonts.css";
/* Optional pure-CSS classless floor & slot recipes: */
/* ${origin}/packs/tone/tone.css */
\`\`\`
Wrap your root layout in \`<ToneMotionRoot>\` (from \`/r/tone/motion-root.json\`) and add \`className="tone-app"\`.

## 2. Add Components On Demand (Atomic — Zero Full-Slice Bloat)
1. Lookup exact slug in \`${origin}/r/tone/index/intents.md\`.
2. Read slim L2 API card \`${origin}/r/tone/api/<slug>.md\` (~1.5 KB).
3. Install: \`npx shadcn@latest add ${origin}/r/tone/<slug>.json\`.

## 3. React Stack Redlines
- **Polymorphism**: Use Base UI \`render={<a href="..." />}\` — **NEVER** Radix \`asChild\` or \`@radix-ui/*\`.
- **Single-component imports**: Import atomic L1 primitives from \`@/components/ui/<slug>\` (e.g. \`@/components/ui/button\`) and L2–L4 extracted components from \`@/components/tone/<slug>\` (e.g. \`@/components/tone/page-header\`).
- **Headless / Generative UI**: Optional \`/r/tone/sdk.json\` (\`@tone-ui/sdk\`) and modular \`/r/tone/json-render-{core,openui,protocols,channels,devtools}.json\` (full: \`/r/tone/json-render.json\`, guide: \`${origin}/r/tone/guides/genui.md\`).
- **Next.js OG Image (\`next/og\` · Satori)**: Install \`npx shadcn@latest add ${origin}/r/tone/og-image.json\` -> \`components/tone/og-card.tsx\` (Server/Edge only, zero \`"use client"\`). Render with \`new ImageResponse(<ToneOgCard title="..." theme="dark" />, { ...TONE_OG_DIMENSIONS, fonts })\`; pass a local \`.ttf\`/\`.otf\` CJK font subset buffer via \`fonts\` for CJK glyphs.
- **Verify**: \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit src/ --align --receipt\`.
`,

    vue: `# Tone UI — Vue 3 / Nuxt Stack Setup (Core Tier · 38 SFCs)

> Pure Web Core (**\`tone.css\` + \`tailwind-v4.css\` + \`@tonenote/core\`**) + **38 zero-dependency Vue 3 SFC adapters** + **\`@tone-ui/sdk\` Vue adapter** + **Vue GenUI** + **Nuxt OG Image (Takumi)**.

## 1. Load Pure CSS Core & Tailwind v4 Bridge
\`\`\`bash
npx shadcn-vue@latest add ${origin}/r/tone-vue/base.json
\`\`\`
In **Tailwind CSS v4** (Vue / Nuxt), import inside your main Tailwind CSS file right after \`@import "tailwindcss";\` (never put \`tone.css\` in a separate \`nuxt.config.ts\` \`css: []\` entry under Tailwind v4, or \`tone.*\` layers will override \`@layer utilities\`):
\`\`\`css
@import "tailwindcss";
@import "./styles/tone.css" layer(components);
@import "./styles/tone-tailwind.css";
\`\`\`
Install self-hosted fonts from \`${origin}/r/tone/fonts.json\` and add \`class="tone-app"\` on your root shell. (Non-Tailwind apps can load \`tone.css\` directly in \`main.ts\` or \`nuxt.config.ts\`.)

## 2. Install Vue 3 SFCs, Composables, SDK & GenUI (\`shadcn-vue\` Registry)
- **Registry Index**: \`${origin}/r/tone-vue/registry.json\`
- **Core Items**: \`/r/tone-vue/base.json\`, \`/r/tone-vue/composables.json\`, \`/r/tone-vue/sdk.json\`, \`/r/tone-vue/genui.json\`, \`/r/tone-vue/og-image.json\`, plus 38 SFCs (\`button.json\`, \`dialog.json\`, etc.).
- **Vue GenUI & OpenUI**: Use \`@tone-ui/vue/genui\` (38 SFCs) or zero-hard-dep DI into \`@openuidev/vue-lang\` via \`createToneOpenUILibrary\` (guide: \`${origin}/r/tone/guides/genui.md\`).
\`\`\`bash
npx shadcn-vue@latest add ${origin}/r/tone-vue/base.json ${origin}/r/tone-vue/composables.json ${origin}/r/tone-vue/button.json
\`\`\`

## 3. Nuxt OG Image (Takumi) & CJK Fonts
Install the official Pure Architectural Neutral (Dark & Light) Takumi card template:
\`\`\`bash
npx shadcn-vue@latest add ${origin}/r/tone-vue/og-image.json
\`\`\`
Register CJK fonts with \`global: true\` via \`@nuxt/fonts\` (use \`nuxt-og-image >= 6.3.3\` for multi-\`unicode-range\` CJK fallback; Takumi Wasm accepts \`.woff2\`/\`.ttf\`/\`.otf\`, never legacy \`.woff\`):
\`\`\`ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ["@nuxt/fonts", "nuxt-og-image"],
  fonts: {
    families: [
      { name: "Instrument Sans", weights: [500, 600], global: true },
      { name: "Inter", weights: [400, 500, 600], global: true },
      // Zero-asset remote CJK (or point src: "/fonts/og/noto-sans-sc-subset.woff2" for self-hosted OFL subset)
      { name: "Noto Sans SC", weights: [400, 600], global: true },
    ],
  },
});
\`\`\`
Render in pages via \`defineOgImageComponent("ToneOgCard", { title, description, theme: "dark" })\`.

## 4. Vue Stack Redlines
- **NEVER** copy \`@base-ui/react\` or JSX into \`.vue\` files.
- Use official \`Tone*\` Vue SFCs + \`@tone-ui/sdk\` Vue adapter (\`/r/tone-vue/sdk.json\`) + \`lucide-vue-next\` (\`stroke-width="1.5"\`).
- Enforce G² default-\`MUST\` (\`TONE-018\`: zero raw \`rounded-*\`), CJK IME \`e.isComposing || e.keyCode === 229\`, RTL logical classes, \`.tone-focus-inset\`, and \`@media (hover: hover)\` guards.
- Follow \`Tone DOM Contract v1\` (\`${origin}/r/tone/contracts.json\`) for \`.tone-*\` classes, \`data-slot\`, and \`data-state\`.
- **Verify**: \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit src/ --align\`.
`,

    svelte: `# Tone UI — Svelte 5 Stack Setup (CSS & Contract Blueprint)

> Pure Web Core (**\`tone.css\` + \`tokens.css\` + \`tailwind-v4.css\`**) + \`Tone DOM Contract v1\` + optional \`tone-sdk.js\` / \`bits-ui\` + \`lucide-svelte\`. *(No official \`.svelte\` component package yet — consume pure CSS recipes and DOM Contracts directly.)*

## 1. Load Pure CSS Core & Fonts
\`\`\`bash
curl -fsSL ${origin}/packs/tone/tone.css -o src/styles/tone.css
curl -fsSL ${origin}/packs/tone/tailwind-v4.css -o src/styles/tone-tailwind.css
\`\`\`
In \`src/app.css\` (Tailwind CSS v4), wrap \`tone.css\` into \`layer(components)\` right after \`@import "tailwindcss";\` so Tailwind utilities always override Tone recipes:
\`\`\`css
@import "tailwindcss";
@import "./styles/tone.css" layer(components);
@import "./styles/tone-tailwind.css";
\`\`\`
Bundle self-hosted fonts via \`@fontsource-variable/instrument-sans\`, \`inter-ui\`, \`@luzixu/mi-sans\`, \`@ibm/plex-mono\`, and put \`class="tone-app"\` on \`<body>\` or your layout root.

## 2. Follow Tone DOM Contract v1
Fetch \`${origin}/r/tone/contracts.json\` for exact class names (\`.tone-btn\`, \`.tone-card\`, \`.tone-dialog-content\`, \`.tone-tabs-trigger\`) and \`data-*\` hooks (\`data-variant\`, \`data-size\`, \`data-state\`, \`data-disabled\`, \`data-invalid\`).
Pair headless behavior with \`bits-ui\` and Svelte \`transition:\` honoring \`--tone-dur-control\` (\`160ms\`) and \`prefers-reduced-motion\`.

## 3. Svelte Stack Redlines
- Use semantic \`--tone-*\` tokens exclusively; zero Tailwind default palettes or \`transition-all\`.
- Keep \`.tone-focus\` double-ring focus and \`strokeWidth={1.5}\` on \`lucide-svelte\` icons.
- **Verify**: \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit src/ --align\`.
`,

    html: `# Tone UI — Vanilla HTML / HTMX / Astro / Server Templates

> Zero build step, zero npm required. Drop in \`tone.css\` + \`.tone-app\` and optional \`tone-vanilla.js\` / \`tone-sdk.js\`.

## 1. Drop-In Stylesheet & Bare-HTML Floor
\`\`\`html
<link rel="stylesheet" href="${origin}/packs/tone/tone.css" />
<body class="tone-app">
  <main class="tone-page tone-stack">
    <header class="tone-section-header">
      <h1>Site configuration</h1>
      <button class="tone-btn" data-variant="primary">Save changes</button>
    </header>
    <section class="tone-settings-group">
      <div class="tone-settings-row">
        <label for="site">Handbook workspace</label>
        <input id="site" value="ToneNote · Handbook" />
      </div>
    </section>
  </main>
</body>
\`\`\`
Because \`tone.css\` wraps rules in \`@layer tone.tokens, tone.base, tone.components, tone.utilities\`, bare semantic HTML tags and slot helpers (\`.tone-page\`, \`.tone-metric-grid\`, \`.tone-toolbar\`, \`.tone-empty-state\`) render at official Tone UI fidelity and nested cards auto-heal.

## 2. Progressive JS, Hypermedia Auto-Rebind & Offline Fonts (Optional)
- **Interactive DOM behaviors** (dialog, tabs, dropdown, toast): \`<script type="module" src="${origin}/packs/tone/tone-vanilla.js"></script>\`
- **HTMX / Turbo / Astro View Transitions / LiveView / Livewire**: Call \`ToneUI.autoInit()\` (or \`import { autoInitToneDom } from "@tone-ui/vanilla"\`) once on boot — it binds \`initToneDom()\` immediately and safely re-binds newly swapped subtrees on \`htmx:afterSwap\`, \`htmx:load\`, \`turbo:load\`, \`turbo:frame-load\`, \`turbo:render\`, \`astro:page-load\`, \`astro:after-swap\`, \`phx:update\`, \`phx:page-loading-stop\`, and \`livewire:navigated\` (idempotent per element, returns \`destroy()\`).
- **Zero-build Headless SDK + Agent bridge**: \`${origin}/packs/tone/tone-sdk.js\`
- **Vanilla DOM GenUI**: \`mountToneSpec\` renders validated Tone GenUI specs in plain DOM with zero framework runtime (guide: \`${origin}/r/tone/guides/genui.md\`).
- **Offline Fonts**: Download \`fonts-v1\` tarballs from GitHub Releases into \`public/fonts/\` (never hotlink \`tonenote.chendahuang.com/fonts/*\`).

## 3. Live Visual Audit & Craft Floor
- Enforce G² default-\`MUST\` (\`TONE-018\`: zero raw \`border-radius: Npx\`), logical RTL CSS (\`margin-inline\`/\`padding-inline\`/\`inset-inline\`), \`.tone-focus-inset\` inside scroll wells, and \`@media (hover: hover)\` for hover lifts.
- Paste or load \`${origin}/packs/tone/tone-inspector.js\` to inspect contrast, typography, G² geometry, and Light/Dark parity live in DevTools.
`,

    docs: `# Tone UI — Docs Sites (VitePress · Starlight · Fumadocs) & SolidJS

> Pure semantic CSS theme bridges (zero hardcoded hex/rgb, zero dark glare) + zero-dep SolidJS headless SDK adapter.

## 1. Docs-Site CSS Theme Bridges
Fetch via CLI (\`tone.mjs tokens vitepress|starlight|fumadocs --out ...\`) or direct static URL, and load alongside \`tone.css\` (or \`tokens.css\`):

- **VitePress** (\`${origin}/packs/tone/bridges/vitepress.css\`): Maps \`--vp-c-*\`, \`--vp-font-family-*\`, \`--vp-code-*\`, \`--vp-button-*\`, \`--vp-shadow-*\`, and callouts to \`--tone-*\` across \`:root\` and \`.dark\`.
  \`\`\`ts
  // .vitepress/theme/index.ts
  import DefaultTheme from "vitepress/theme";
  import "./styles/tone.css";
  import "./styles/vitepress.css";
  export default DefaultTheme;
  \`\`\`
- **Astro Starlight** (\`${origin}/packs/tone/bridges/starlight.css\`): Maps \`--sl-color-*\`, \`--sl-font*\`, hairlines, and asides across \`:root\`, \`[data-theme="light"]\`, and \`[data-theme="dark"]\`.
  \`\`\`js
  // astro.config.mjs
  starlight({ customCss: ["./src/styles/tone.css", "./src/styles/starlight.css"] });
  \`\`\`
- **Fumadocs** (\`${origin}/packs/tone/bridges/fumadocs.css\`): Maps \`--color-fd-*\` (keeping dark hover \`--color-fd-accent\` on subtle \`--tone-secondary\`).
  \`\`\`css
  @import "tailwindcss";
  @import "fumadocs-ui/css/neutral.css";
  @import "fumadocs-ui/css/preset.css";
  @import "./styles/tone.css" layer(components);
  @import "./styles/fumadocs.css";
  \`\`\`

## 2. SolidJS / SolidStart Headless Adapter
Zero extra dependencies — combine \`tone.css\` with \`@tone-ui/sdk/solid\` (or \`/packs/tone/tone-sdk.js\` / \`/r/tone/sdk.json\`):
\`\`\`ts
import { createSignal, onCleanup } from "solid-js";
import { createSolidPrimitiveFactory, ToneDialogPrimitive } from "@tone-ui/sdk";

const useTonePrimitive = createSolidPrimitiveFactory({ createSignal, onCleanup });
const dialog = useTonePrimitive(ToneDialogPrimitive, { options: { defaultOpen: false } });
// Read reactive state via dialog.state().open; spread dialog.getSlotProps("trigger") onto DOM elements.
\`\`\`

## 3. Guardrails
- Keep \`tone.css\` inside \`layer(components)\` whenever Tailwind CSS v4 is active.
- Never hardcode hex/rgb overrides inside docs bridge CSS; customize brand accent once via \`tone.mjs theme --accent <hex>\`.
`,

    desktop: `# Tone UI — Desktop & Browser Extensions (Electron · Tauri · Chrome MV3)

> 100% pure-static, zero-CDN, strict-CSP ready. Bundle \`tone.css\` + \`tone-vanilla.js\` / \`tone-sdk.js\` locally with offline fonts.

## 1. Strict CSP & Zero-CDN Packaging
- Download \`${origin}/packs/tone/bundle.zip\` (or install via \`/r/tone/base.json\` + \`/r/tone/fonts.json\`) into local assets so \`script-src 'self'; style-src 'self'; font-src 'self'\` passes with zero external network requests.
- Never hotlink \`${origin}/fonts/*\` or external Google Fonts inside Electron, Tauri, or Chrome MV3 manifests.

## 2. Electron & Tauri Window Chrome
- Apply \`-webkit-app-region: drag\` (\`data-tauri-drag-region\` in Tauri) **only** to empty titlebar rails; mark every button, tab, search field, and menu trigger inside the titlebar with \`-webkit-app-region: no-drag\`.
- Reserve native traffic-light / window-control insets (\`padding-inline-start: 78px\` on macOS frameless windows) and keep persistent chrome anchored (\`.tone-vt-persist-header\`, \`.tone-vt-persist-sidebar\`).
- Use \`tone-scrollbar\` utility styling and \`100dvh\` / \`min-h-0\` flex containers so split panes never trigger double scrollbars.
- Sync OS dark mode (\`prefers-color-scheme: dark\`) by toggling \`.dark\` or \`data-theme="dark"\` on \`<html>\` before first paint.

## 3. Chrome MV3 Extensions (Popup · Side Panel · Content Script)
- **Popup / Side Panel**: Load local \`tone.css\` and add \`class="tone-app"\` on \`<body>\`; keep density compact (\`data-tone-density="compact"\`) for 360–420px panels.
- **Content Scripts (Shadow DOM isolation)**: Mount your overlay inside \`attachShadow({ mode: "open" })\`, adopt \`tone.css\` via \`shadowRoot.adoptedStyleSheets\`, and wrap the shadow root container in \`<div class="tone-app" data-theme="light|dark">\` (note: copy \`:root\` token rules to \`:host\` or set \`class="dark"\` on the inner root wrapper so host page styles never bleed in or out).
- **Opaque Layout Paper & Unified Overlay Liquid Glass**: Keep layout cards, sidebars, tables, and forms opaque neutral (\`0px\` blur); apply unified Pure-CSS Liquid Glass (\`.tone-glass-bar\`, \`.tone-glass-floating\`, \`.tone-glass-pill-active\` with 4-stop \`clarity\` and automatic solid fallback) strictly to chrome bars, overlays, and glass pills.
`,

    native: `# Tone UI — Native Bridges (SwiftUI · Compose · Flutter · React Native · ArkUI · Mini Program)

> Single-source tokens exported directly from \`packages/tokens/src/schema/*\` — zero drift from Web.

## 1. Direct Token Exports
- **iOS SwiftUI**: \`${origin}/r/tone/native/ToneTokens.swift\`
- **Android Jetpack Compose**: \`${origin}/r/tone/native/ToneTheme.kt\`
- **Flutter (Material 3 / Dart)**: \`${origin}/r/tone/native/ToneTokens.dart\`
- **React Native / Expo (+ NativeWind)**: \`${origin}/r/tone/native/ToneTokens.rn.ts\`
- **HarmonyOS ArkUI (ArkTS)**: \`${origin}/r/tone/native/ToneTokens.ets\`
- **WeChat / UniApp / Taro (WXSS)**: \`${origin}/r/tone/native/tone.wxss\`
- **CLI Export**: \`tone.mjs tokens swiftui|compose|flutter|react-native|arkui|miniprogram --out <file>\`
- **Native 59-Component GenUI Packages**: \`packages/native-swift/\`, \`packages/native-kotlin/\`, \`packages/native-miniprogram/\` (guide: \`${origin}/r/tone/guides/genui.md\`).

## 2. Platform Parity Mapping
| Concept | SwiftUI / Compose | Flutter / React Native | HarmonyOS ArkUI / WXSS |
| :--- | :--- | :--- | :--- |
| **Theme Tokens** | \`ToneTokens\` / \`ToneTheme\` | \`ToneTheme.light()/dark()\` / \`getToneTheme()\` | \`ToneLightColors\` / \`var(--tone-*)\` |
| **Squircle Corners** | \`.continuous\` / \`RoundedCornerShape\` | \`ContinuousRectangleBorder\` / \`borderCurve: 'continuous'\` | \`borderRadius(ToneRadii.*)\` / \`--tone-radius-*\` |
| **Icons (\`1.5px\`)** | SF / Material Symbols | \`lucide_icons\` / \`lucide-react-native\` | \`SymbolGlyph\` / 24×24 SVG (\`1.5px\`) |
| **Haptics** | \`UIImpactFeedbackGenerator\` / \`HapticFeedbackType\` | \`HapticFeedback\` / \`expo-haptics\` | \`vibrator\` / \`wx.vibrateShort\` |

## 3. Native Redlines
- Maintain Pure Architectural Neutral Light (\`#ffffff\` / \`#fafafa\`) & Dark (\`#0a0a0b\` / \`#171719\`) luminance separation and \`>= 4.5:1\` WCAG AA contrast.
- Respect system Dynamic Type / font scaling, \`44pt\` / \`48dp\` / \`48vp\` minimum touch targets, and reduced-motion settings.
`,
  };
}

interface IntentRow {
  zh: string;
  en: string;
  slugs: string[];
}

const INTENT_ROWS: ReadonlyArray<IntentRow> = [
  { zh: "按钮", en: "Button", slugs: ["button", "split-button"] },
  { zh: "复制/滑动", en: "Copy/slide", slugs: ["copy-button", "slide-to-confirm"] },
  { zh: "输入框", en: "Input", slugs: ["input", "textarea"] },
  { zh: "表单校验", en: "Field/form", slugs: ["field", "form"] },
  { zh: "下拉多选", en: "Select", slugs: ["select", "combobox"] },
  { zh: "开关勾选", en: "Switch/check", slugs: ["switch", "checkbox", "radio-group"] },
  { zh: "滑块/OTP", en: "Slider/OTP", slugs: ["slider", "number-field", "otp-input"] },
  { zh: "日期选择", en: "Date", slugs: ["date-picker", "date-range-picker"] },
  { zh: "上传筛选", en: "Upload/filter", slugs: ["file-dropzone", "filter-bar"] },
  { zh: "行内/富文本", en: "Editor", slugs: ["inline-edit", "rich-text-editor"] },
  { zh: "应用框架", en: "Shell", slugs: ["app-shell", "page-header"] },
  { zh: "设置/卡片", en: "Settings/card", slugs: ["settings-section", "card"] },
  { zh: "浮层玻璃", en: "Glass/dock", slugs: ["glass", "floating-dock"] },
  { zh: "表格", en: "Table", slugs: ["table", "data-table"] },
  { zh: "KPI/详情", en: "KPI/desc", slugs: ["kpi-card", "descriptions"] },
  { zh: "头像/代码", en: "Avatar/code", slugs: ["avatar", "code-block", "kbd"] },
  { zh: "图表", en: "Charts", slugs: ["chart-card", "bar-chart", "donut-chart"] },
  { zh: "标签分段", en: "Tabs", slugs: ["tabs", "segmented-control"] },
  { zh: "侧栏面包屑", en: "Sidebar/crumb", slugs: ["sidebar-nav", "breadcrumb"] },
  { zh: "菜单/⌘K", en: "Menu/⌘K", slugs: ["dropdown-menu", "command-dialog"] },
  { zh: "折叠/树", en: "Accordion/tree", slugs: ["accordion", "tree-view"] },
  { zh: "弹窗抽屉", en: "Dialog/sheet", slugs: ["dialog", "confirm-dialog", "sheet"] },
  { zh: "气泡/Toast", en: "Popover/toast", slugs: ["popover", "tooltip", "toaster"] },
  { zh: "徽标空态", en: "Badge/empty", slugs: ["badge", "callout", "empty-state"] },
  { zh: "进度加载", en: "Loading", slugs: ["progress", "skeleton", "spinner"] },
  { zh: "AI对话", en: "Prompt/chat", slugs: ["prompt-composer", "chat-thread"] },
  { zh: "思考审批", en: "Reasoning", slugs: ["reasoning-panel", "approval-card"] },
  { zh: "看板主从", en: "Kanban/detail", slugs: ["kanban-board", "master-detail"] },
  {
    zh: "整页区块",
    en: "Page blocks",
    slugs: ["analytics-dashboard-block", "settings-workspace-block"],
  },
  { zh: "移动端", en: "Mobile", slugs: ["mobile-header", "bottom-tab-bar"] },
];

function buildIntentsMd(origin: string, validSlugs: ReadonlySet<string>): string {
  const lines: string[] = [
    "# Tone UI — Intent Router (ZH / EN)",
    `> Base: \`${origin}\` · Pull \`<=4\` APIs/turn via \`tone.mjs api <slug...>\`.`,
    "|ZH|EN|L2 API|",
    "|---|---|---|",
  ];

  for (const row of INTENT_ROWS) {
    const valid = row.slugs.filter((s) => validSlugs.has(s));
    if (valid.length === 0) continue;
    const links = valid.map((s) => `[${s}](/r/tone/api/${s}.md)`).join("·");
    lines.push(`|${row.zh}|${row.en}|${links}|`);
  }

  lines.push("Next: `tone.mjs index <layout|forms|data|feedback|navigation|ai|blocks>`");

  return `${lines.join("\n")}\n`;
}

const CATEGORY_TITLES: Readonly<
  Record<ProgressiveIndexCategory, { title: string; subtitle: string }>
> = {
  layout: {
    title: "Layout, Shells, Surfaces, Mobile & Foundations",
    subtitle:
      "App shells, cards, overlay glass, mobile chrome, motion primitives, icons, and L0 runtime helpers.",
  },
  forms: {
    title: "Forms, Inputs, Pickers & Actions",
    subtitle:
      "Buttons, text inputs, fields, selects, switches, date/time pickers, sliders, and file uploads.",
  },
  data: {
    title: "Data Display, Tables & Charts",
    subtitle:
      "Tables, virtual data grids, KPI cards, timelines, code blocks, avatars, and data visualizations.",
  },
  feedback: {
    title: "Feedback, Status & Overlays",
    subtitle:
      "Dialogs, sheets, drawers, popovers, tooltips, toasts, alerts, badges, progress, and empty states.",
  },
  navigation: {
    title: "Navigation, Menus & Disclosure",
    subtitle:
      "Tabs, segmented controls, sidebars, breadcrumbs, command palettes, menus, trees, and accordions.",
  },
  ai: {
    title: "AI Workbench & Agent Streaming",
    subtitle:
      "Prompt composers, chat threads, streaming Markdown, reasoning panels, tool traces, diffs, and approval cards.",
  },
  blocks: {
    title: "Production Blocks, SaaS Patterns & Editorial",
    subtitle:
      "End-to-end L4 page blocks, L3 SaaS workspace patterns (kanban, billing, permissions), and editorial bands.",
  },
};

function buildCategoryIndexMd(
  origin: string,
  category: ProgressiveIndexCategory,
  items: ReadonlyArray<ProgressiveDocItemSpec>
): string {
  const meta = CATEGORY_TITLES[category];
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
  const lines: string[] = [
    `# Tone UI — ${meta.title} (${sorted.length})`,
    "",
    `> ${meta.subtitle} API base: \`${origin}/r/tone/\``,
    "",
  ];

  for (const item of sorted) {
    const purpose = compactSummary(item.description, 32);
    lines.push(`- [${item.name}](api/${item.name}.md) — ${purpose}`);
  }

  lines.push("", "Next: `tone.mjs api <slug...>` (<=4/turn)");
  return `${lines.join("\n")}\n`;
}

function buildTokenCards(
  origin: string,
  light: Map<string, string>,
  dark: Map<string, string>
): Record<(typeof PROGRESSIVE_TOKEN_SLUGS)[number], string> {
  const coreTokens: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", "Page canvas (90%)"],
    ["--tone-bg-surface", "Floating card / panel"],
    ["--tone-bg-subtle", "Recessed / nested fill"],
    ["--tone-ink", "Headings & body text"],
    ["--tone-ink-secondary", "Nav, tabs, form labels"],
    ["--tone-ink-muted", "Timestamps, counts"],
    ["--tone-ink-faint", "Placeholders, quiet icons"],
    ["--tone-border", "Quiet hairline divider"],
    ["--tone-border-control", "Control border (>=3:1)"],
    ["--tone-primary", "Primary monochrome CTA"],
    ["--tone-ink-on-primary", "Text on --tone-primary"],
    ["--tone-accent", "1% functional accent"],
    ["--tone-ink-on-accent", "Text on colored fills"],
    ["--tone-danger", "Error / destructive"],
    ["--tone-radius-lg", "Card corner (squircle)"],
  ];

  const coreRows = coreTokens
    .map(
      ([t, role]) =>
        `| \`${t}\` | \`${tokenVal(light, t)}\` | \`${tokenVal(dark, t, "Same")}\` | ${role} |`
    )
    .join("\n");

  const core = `# Tone UI — Core 15 Semantic Tokens

> Use these 15 vars or modular CSS slices (<= 12 KB); never open 178 KB \`tokens.css\`.

| Token | Light | Dark | Use |
| :--- | :--- | :--- | :--- |
${coreRows}

Shadow: \`--tone-shadow-card\`, \`--tone-shadow-focus\`. Never pair \`--tone-ink-on-primary\` on colored fills.
Slices: \`/packs/tone/tokens/index.json\` (\`colors|geometry|typography|elevation|glass|motion\`) · \`/packs/tone/styles/index.json\` · \`tone.mjs tokens --slice <id>\`
`;

  const typoScaleTokens = [
    "--tone-ui-font-size",
    "--tone-text-xs",
    "--tone-text-sm",
    "--tone-text-caption",
    "--tone-text-base",
    "--tone-text-lg",
    "--tone-text-xl",
    "--tone-text-2xl",
    "--tone-text-3xl",
    "--tone-text-display-sm",
    "--tone-text-display-md",
    "--tone-text-display-lg",
  ];
  const trackingTokens = [
    "--tone-tracking-display",
    "--tone-tracking-heading",
    "--tone-tracking-body",
    "--tone-leading-tight",
    "--tone-leading-snug",
    "--tone-leading-normal",
  ];

  const typography = `# Tone UI — Typography Tokens

> Auto-extracted from single-source \`tokens.css\`. Hard \`12px\` floor · \`400/500/600\` weights · self-hosted fonts only.

## Font Stacks
- \`--tone-font-display\`: Instrument Sans Variable + active CJK preset (headings \`>= 24px\`).
- \`--tone-font-sans\`: Inter Variable v4.1 (\`opsz\`) + MiSans VF default / HarmonyOS / OPPO / System Native.
- \`--tone-font-mono\`: IBM Plex Mono (strictly code, commands, paths, hex, \`<kbd>\`, OTP — ordinary numbers use \`font-sans tone-tabular\`).

## Size Ladder (Relative to \`--tone-ui-font-size\`)
| Token | Value | Role |
| :--- | :--- | :--- |
${typoScaleTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | ${t.includes("xs") ? "Badges, kbd, chart ticks (hard floor)" : t.includes("display") ? "Brand / hero display" : "UI scale"} |`).join("\n")}

## Tracking & Leading
| Token | Latin (\`:root\`) | Chinese (\`:lang(zh)\`) |
| :--- | :--- | :--- |
${trackingTokens
  .map((t) => {
    const zhVal =
      t === "--tone-tracking-display"
        ? "-0.004em"
        : t === "--tone-tracking-heading" || t === "--tone-tracking-body"
          ? "0em"
          : "Same";
    return `| \`${t}\` | \`${tokenVal(light, t)}\` | \`${zhVal}\` |`;
  })
  .join("\n")}

Self-hosted font presets: \`${origin}/r/tone/fonts.json\` (\`fonts-harmony.json\`, \`fonts-oppo.json\`, \`fonts-system.json\`). Never hotlink \`tonenote.chendahuang.com/fonts/*\`.
`;

  const radiusTokens = [
    "--tone-radius-sm",
    "--tone-radius-md",
    "--tone-radius-lg",
    "--tone-radius-xl",
    "--tone-radius-pill",
    "--tone-corner-shape",
    "--tone-g2-scale",
    "--tone-radius-concentric",
  ];
  const shadowTokens = [
    "--tone-shadow-border",
    "--tone-shadow-xs",
    "--tone-shadow-card",
    "--tone-shadow-popover",
    "--tone-shadow-focus",
    "--tone-input-trough",
    "--tone-specular-top",
  ];
  const zTokens = [
    "--tone-z-base",
    "--tone-z-sticky",
    "--tone-z-header",
    "--tone-z-dock",
    "--tone-z-modal",
    "--tone-z-popover",
    "--tone-z-toast",
    "--tone-z-tooltip",
  ];

  const elevation = `# Tone UI — Elevation, Geometry & Z-Index Tokens

> Auto-extracted from \`tokens.css\`. Apple G² continuous squircle + Shadow-Borders (Light) + 1px specular rim (Dark).

## Radii & Concentric G² Geometry (\`MUST\`)
| Token | Value | Notes |
| :--- | :--- | :--- |
${radiusTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | ${t === "--tone-corner-shape" ? "Apple G² squircle on rects (default `:where(*)`)" : t === "--tone-g2-scale" ? "Optical compensation (`1` fallback; `1.55` under `@supports (corner-shape: squircle)`, `1.35/1.65/1.75` presets)" : t === "--tone-radius-pill" ? "Continuous capsule (`superellipse(1.06)`); `rounded-full` (`round`) strictly for 1:1 circles" : t === "--tone-radius-concentric" ? "G²-scaled concentric `max(2px, R_outer - pad * var(--tone-g2-scale, 1))`" : "Concentric ladder (nominal -> ×`--tone-g2-scale`)"} |`).join("\n")}

- **Control Size-to-Radius Ladder**: \`xs\` (\`--tone-radius-sm\`), \`sm\` (\`calc(var(--tone-radius-md)*0.8)\`), \`md\` (\`--tone-radius-md\`), \`lg\` (\`calc(var(--tone-radius-md)*1.2)\`).
- **Flush Nesting & Zero Clamping**: Flush inner clips/headers use \`rounded-[inherit]\` (\`corner-shape: inherit\`). Non-pill rects **MUST** keep \`r <= min(w,h) * 0.42\` so short bars never clamp into bulgy pseudo-capsules (use \`--tone-radius-sm\` or \`--tone-radius-pill\`).

## Shadows & Specular Catchlights
| Token | Light | Dark |
| :--- | :--- | :--- |
${shadowTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | \`${tokenVal(dark, t, "Same")}\` |`).join("\n")}

## Z-Index Ladder (Never \`z-[999]\` / \`z-[9999]\`)
${zTokens.map((t) => `\`${t}: ${tokenVal(light, t)}\``).join(" · ")}

## Unified Pure-CSS Overlay Liquid Glass
Keep layout cards/forms/tables opaque paper (\`0px\` blur). Apply ONE unified Liquid Glass engine strictly to overlays and chrome: \`.tone-glass-bar\`, \`.tone-glass-floating\` (\`<ToneGlass>\`, \`<ToneGlassPill>\`, 135° G² Fresnel rim), and \`.tone-glass-pill-active\` across 4 monotonic \`clarity\` stops (\`clear|regular|frosted|tinted\`, dark \`brightness: 1\`); auto-degrades to solid under \`data-tone-surface="solid"\`, \`prefers-reduced-transparency\`, and nested-glass dedup.
`;

  const durTokens = [
    "--tone-dur-instant",
    "--tone-dur-press-in",
    "--tone-dur-micro",
    "--tone-dur-control",
    "--tone-dur-press-out",
    "--tone-dur-surface",
    "--tone-dur-sheet",
    "--tone-dur-spring-snappy",
    "--tone-dur-spring-fluid",
    "--tone-dur-spring-tactile",
    "--tone-dur-spring-gentle",
    "--tone-dur-page-enter",
    "--tone-dur-page-exit",
    "--tone-page-travel",
  ];
  const easeTokens = [
    "--tone-ease-out",
    "--tone-ease-exit",
    "--tone-ease-exit-spatial",
    "--tone-ease-dialog-spring",
    "--tone-ease-drawer",
    "--tone-ease-press-release",
    "--tone-press-scale",
    "--tone-press-scale-icon",
    "--tone-press-scale-card",
  ];

  const motion = `# Tone UI — Motion, Physics & Density Tokens

> Auto-extracted from \`tokens.css\` (compiled from \`packages/tokens/src/schema/motion.ts\`). UI transitions \`<= 250ms\`; exits accelerate 30–40% faster via \`--tone-ease-exit\`; zero \`transition-all\`.

## Duration, Calibrated Springs & Spatial Navigation
| Token | Value | Usage |
| :--- | :--- | :--- |
${durTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | ${t.includes("page") ? "Spatial route transition" : t.includes("spring") ? "Analytical 0.5% spring settle" : t.includes("press") ? "Asymmetric press feedback" : "Micro/overlay transition"} |`).join("\n")}

## Easing & Tactile Press Scales
| Token | Value |
| :--- | :--- |
${easeTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` |`).join("\n")}

## Three-State Motion & Density
- **Motion modes**: \`normal\` (full physics) · \`reduced\` (\`prefers-reduced-motion: reduce\` -> \`0ms\` transform + \`120ms\` opacity only) · \`instant\` (\`data-tone-motion="instant"\` -> \`0ms\`).
- **Density (\`[data-tone-density]\`)**: \`compact\` (\`--tone-control-h: 30px\`) · \`default\` (\`36px\`) · \`spacious\` (\`44px\`). Set at most one tier per view.
`;

  return { core, typography, elevation, motion };
}

function buildRuleCards(origin: string): Record<(typeof PROGRESSIVE_RULE_SLUGS)[number], string> {
  return {
    color: `# Tone UI Rules — Color, Contrast & Polarity

> Rules: \`TONE-006\`, \`TONE-011\`, \`TONE-012\`, \`TONE-015\`, \`TONE-016\`, \`TONE-017\`.

## 90 / 9 / 1 Restraint
- **90% Neutral Ground**: \`--tone-bg\` canvas lifts \`--tone-bg-surface\` cards (\`#ffffff\`/\`#fafafa\` Light; \`#0a0a0b\`/\`#171719\` Dark with monotonic dark elevation).
- **9% Monochrome Hierarchy**: \`--tone-primary\` CTAs and 4-tier WCAG/APCA ink ladder.
- **1% Functional Accent**: Default Pure Ink Monochrome (\`obsidian\`), or one preset (\`/r/tone/themes/{terracotta,cobalt,forest,indigo,crimson}.json\`). Never scatter multi-hue gradients or neon glows.

## 4-Tier Ink Discipline
- \`--tone-ink\`: headings, primary body, active items.
- \`--tone-ink-secondary\`: **all legible interactive labels** (nav links, tabs, form labels, table headers, pagination).
- \`--tone-ink-muted\`: counts, timestamps, section metadata only.
- \`--tone-ink-faint\`: input placeholders and quiet decorative icons only.

## Hard Prohibitions (\`MUST NOT\`)
- Zero Tailwind default palettes (\`bg-white\`, \`bg-gray-*\`, \`text-slate-*\`, \`border-zinc-*\`, \`text-blue-*\`) or hardcoded \`#hex\`/\`rgb()\`.
- Zero raw \`--tone-neutral-*\` steps in product code; zero undeclared \`--tone-*\` names.
- Zero double-dimming (\`opacity-40..80\` stacked onto \`--tone-ink-muted\` / \`--tone-ink-faint\`).
- **Polarity safety**: Never pair inverting \`--tone-ink-on-primary\` / \`--tone-bevel-primary\` with colored fills (\`--tone-accent*\`, \`--tone-danger*\`, \`--tone-success*\`, \`--tone-info*\`, \`--tone-ai*\`) — always use \`--tone-ink-on-accent\` / \`--tone-bevel-solid\`.
- Bare interactive controls keep \`--tone-border-control\` (\`>= 3.0:1\` WCAG 1.4.11).
`,

    typography: `# Tone UI Rules — Typography, Weights & Fonts

> Rules: \`TONE-009\`, \`TONE-010\`. Token values at \`${origin}/r/tone/tokens/typography.md\`.

## Hard \`12px\` Floor (\`MUST\`)
- **NEVER** render \`< 12px\` text (\`8px–11.5px\`, \`text-[10px]\`, \`text-[11px]\`, or deprecated \`--tone-text-2xs\`).
- Body & primary controls: \`14px–15px\`; forms, tables & secondary metadata: \`13px–14px\`; \`12px\` strictly for compact badges, \`<kbd>\`, and chart ticks (never paragraphs or labels).

## 3-Tier Weight Charter (\`400 / 500 / 600\` Only)
- \`600\` (\`font-semibold\`): Page, section, card headings and hero KPI figures only.
- \`500\` (\`font-medium\`): Form field labels (\`--tone-ink-secondary\`), buttons, active tabs, and compound options **with** a description.
- \`400\` (\`font-normal\`): All body copy, **single-line Switch / Checkbox / Radio options**, list rows, and table cells.
- **NEVER** use \`font-bold\` / \`font-extrabold\` / \`font-black\` (\`700–900\`) for body UI bloat.

## Mono vs Tabular, CJK Line-Breaking & Fonts
- Reserve \`--tone-font-mono\` (\`IBM Plex Mono\`) strictly for code, CLI commands, paths, hex, versions, \`<kbd>\`, OTP, and logs.
- Ordinary UI numbers (metrics, percentages, counters, table amounts) **MUST** use \`font-sans tone-tabular\`.
- Use \`--tone-tracking-display\` / \`--tone-tracking-heading\` / \`--tone-tracking-body\` so \`:lang(zh)\` stays at \`0em\` tracking without crowding CJK glyphs.
- **CJK Widow Prevention**: \`text-wrap: pretty/balance\` mitigates but does not eliminate Chinese orphan characters. Wrap numbers + units (\`37 ms\`, \`38 秒\`, \`418.6 KB\`) and indivisible short Chinese terms (\`不会\`, \`已保存\`, \`未通过\`) in \`whitespace-nowrap\`; shape short headlines, empty states, and dialog copy by semantic clauses so 1–2 trailing orphan chars or split two-char words never occur; keep multiline Chinese headings at \`1.2–1.35\` leading.
- Self-host fonts via \`/r/tone/fonts.json\` (or GitHub \`fonts-v1\` tarballs) — **NEVER** hotlink \`tonenote.chendahuang.com/fonts/*\`, and never use serif/Songti UI or \`Cal Sans\`.
`,

    layout: `# Tone UI Rules — Layout, Geometry, Glass & Above-the-Fold Discipline

> P0 Axioms: \`P0-01\` Occam's Razor · \`P0-02\` Separation of Concerns · \`P0-03\` Essential First, Advanced on Demand · \`P0-04\` Space Over Chrome & Honest Surfaces · \`P0-05\` Single Focus. Rules: \`TONE-007\`, \`TONE-018\`, \`TONE-020\`–\`TONE-024\`. Token values at \`${origin}/r/tone/tokens/elevation.md\`.

## Separation of Concerns & Above-the-Fold Task Discipline (\`P0-02\` · \`P0-03\` · \`P0-05\`)
- **Product Workspaces**: One concern per view; first row of real content above the fold (\`1440×900\`). Compress title, scope, status, and filters into one header bar — never burn first-screen space on welcome banners or unrelated admin panels. Show each metric once; keep **one primary CTA per view**.
- **Brand / Persuasion Pages**: Pick the hero skeleton before copy (avoid reflexive 50/50 splits); keep title, real product slice (\`input -> artifact\`), and single primary CTA interlocked above the fold.

## Space Over Nested Borders (\`P0-01\` · \`P0-04\` \`MUST NOT\`)
- Delete any container, icon box, badge, or divider removable without hurting comprehension. Separate sections with whitespace, weight, and tonal fills (\`--tone-bg-subtle\` vs \`--tone-bg-surface\`).
- **NEVER** nest bordered cards (\`outer card -> inner card -> icon box + pill\`). Inside \`.tone-app\`, nested \`.tone-card .tone-card\` auto-heals to borderless \`--tone-bg-subtle\`.

## Silent Defaults & On-Demand Disclosure (\`P0-03\`)
- Auto-inferred defaults (timezone, currency, locale) apply silently in Settings — never take a hint banner in primary workflows. Fold conditional/advanced controls into \`ToneCollapse\`, \`ToneSheet\`, or detail panes.

## Concentric Apple G² Squircle Geometry (\`MUST\` · \`TONE-018\` / \`TONE-VIS-G2\`)
- **G² Is Default \`MUST\`**: Zero raw Tailwind radii (\`rounded-xs..3xl\`, \`rounded-[Npx]\`), zero inline \`borderRadius: Npx\`, zero stale \`superellipse(1.35)\`, and zero non-1:1 \`rounded-full\` pills.
- **Optical Compensation**: Under \`@supports (corner-shape: squircle)\`, \`--tone-g2-scale\` (\`1.55\` default; \`1.35/1.65/1.75\` presets) scales \`--tone-radius-{sm,md,lg,xl}\` (\`6/10/16/22px\` -> \`9.3/15.5/24.8/34.1px\`) so \`superellipse(1.75)\` matches Apple 45° softness. Nested radii obey \`R_inner = max(2px, R_outer - pad * var(--tone-g2-scale, 1))\`; flush inner clips use \`rounded-[inherit]\` (\`corner-shape: inherit\`).
- **Capsules, Circles & Zero Clamping**: Horizontal pills/badges/tracks use \`rounded-[var(--tone-radius-pill)]\` (\`superellipse(1.06)\`); \`rounded-full\` (\`round\`) is strictly for 1:1 circles. Non-pill rects keep \`r <= min(w,h) * 0.42\` (never clamp short bars into pseudo-capsules).
- **Overlay-Only Liquid Glass**: Keep cards/forms/tables opaque (\`0px\`); apply unified Liquid Glass (\`.tone-glass-bar\`/\`floating\`/\`pill-active\`, 4-stop \`clarity\`) strictly to overlays/bars/pills with solid fallback.

## Density, Z-Index, Scrollbars & CSS Floor
- At most one \`[data-tone-density="compact"|"default"|"spacious"]\` per view; use \`--tone-z-base..tooltip\` (\`0..80\`, never \`z-[9999]\`).
- Hide navigation rail scrollbars with \`.tone-no-scrollbar\`; style content scroll wells with \`.tone-scrollbar\` or \`<ToneScrollArea>\`.
- Use CSS logical classes (\`ms-\`/\`me-\`/\`ps-\`/\`pe-\`/\`border-s\`/\`rounded-s\`/\`text-start\`) for RTL, \`.tone-focus-inset\`/\`z-10\` inside \`overflow-hidden\`, and \`@media (hover: hover)\` for hover lifts.
- For rapid floor alignment, wrap root in \`.tone-app\` with \`.tone-page\`, \`.tone-stack\`, \`.tone-settings-group\`, \`.tone-metric-grid\`.
`,

    copy: `# Tone UI Rules — Copy Diet, Adjective Translation & Realistic Data

> P0 Axioms: \`P0-01\` Occam's Razor · \`P0-03\` Essential First, Advanced on Demand · \`P0-06\` Intuition First · \`P0-07\` Recognition Over Recall & Clear Copy. Rules: \`TONE-009\`, \`TONE-013\`. Run a dedicated subtraction pass after building every screen.

## 1. Clear Copy & Occam's Razor (\`P0-01\` · \`P0-03\` · \`P0-06\` · \`P0-07\` \`MUST NOT\`)
- **Self-Explanatory Means Zero Subtitle**: When a heading or control is already clear, emit **zero subtitles, zero explanatory sentences, and zero synonymous repetition** (e.g. if the title says "Workspace mode", never add a "Mode" label or *"Choose how you work and give it a name…"*). Keep helper copy strictly for real constraints, risks, or irreversible effects.
- **Delete AI-Slop Chrome**: **NEVER** stack ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`, \`01 · OVERVIEW\`), \`<p className="text-xs">\`, filler subtitles (*"Manage your workspace preferences here"*, *"在这里管理您的…"*), or informational rows announcing auto-inferred defaults (timezone, currency).
- **Actions & Errors**: Use concrete \`<Verb> <Object>\` (\`Save changes\`, \`Delete site\`, \`保存变更\`) — never vague \`OK\`/\`Submit\`. Errors state **what happened + why + how to fix**. Empty states pair 1 factual line + 1 primary action. Format numbers via \`formatToneNumber\` (\`−\`, \`—\`).

## 2. Ambiguous Adjective Translation (\`MUST\`)
Never justify a design choice with vague adjectives — translate to observable Tone decisions or delete from rationale:
| Vague Term | Concrete Tone UI Decision |
| :--- | :--- |
| **高级 / Premium** | Pure Architectural Neutral luminance ladder (\`--tone-bg\` -> \`--tone-bg-surface\` + \`--tone-shadow-card\` / Dark \`--tone-specular-top\`), \`400/500/600\` weights, \`90/9/1\` space |
| **简洁 / Clean** | Lock 1 \`[data-tone-density]\` tier and list the exact panels, eyebrows, badges, or duplicate fields deleted |
| **精致 / Refined** | 2–3 shared vertical anchor lines, concentric Apple G² radii, \`1.5px\` optical icon alignment, widow-free CJK line breaks |
| **克制 / Restrained** | \`90/9/1\` budget (\`<=1%\` accent), zero pastel status boxes/dots, UI motion \`<=250ms\` |
| **丝滑 / Smooth** | Name exact transition (\`sibling 180ms/0px\`, \`forward 180ms/14px\`, \`ToneCollapse\`, \`90ms/230ms\` press) — never generic \`transition\` |
| **科技感 / AI** | De-Purpled Engineering Calm: monochrome architectural neutral + \`Cpu\`/\`Terminal\` \`1.5px\` icons + inspectable traces & \`ToneApprovalCard\` |

## 3. Realistic Data & Single Coherent Scenario (\`P0-07\` · \`P1-10\`)
- **Ban**: round dummies (\`1,000\`, \`+10%\`, \`$50,000\`), clichés (\`Acme\`, \`Lorem\`, \`张三/李四\`, \`name@company.com\`), uniform \`2h ago\` timestamps, generic \`Learn more\`, or self-referential UI-library demos.
- **Prefer**: non-round metrics (\`1,482\`, \`+1.83%\`, \`37 ms\`), mixed timestamps (\`Just now\`, \`Yesterday 16:42\`, \`Nov 28\`), short + long names to stress truncation, and one coherent fictional universe across the page (reference: \`ToneNote\`, \`tonenote.app\`).
`,

    motion: `# Tone UI Rules — Single-Source Physics, 6 Redlines & Motion Audit

> Rules: \`TONE-001\`, \`TONE-MOT-001\`–\`TONE-MOT-012\`. Token values at \`${origin}/r/tone/tokens/motion.md\`.

## 1. Exponential Ease-Out vs. Zero-Velocity Spring (Frame-1 Math)
Compiled from \`packages/tokens/src/schema/motion.ts\`. **Never** use Motion \`visualDuration\` (1.2× period drift vs CSS/SwiftUI/Compose):
| Preset | Frame 1 (16ms) | Frame 2 (33ms) | Overshoot | Use |
| :--- | ---: | ---: | ---: | :--- |
| \`--tone-ease-out\` @ \`160ms\` | **39.8%** | **69.5%** | \`0%\` | **Default**: clicks, switches, tabs, collapses |
| \`--tone-ease-dialog-spring\` @ \`200ms\` | **41.7%** | **68.2%** | \`0%\` | **Default**: dialog & popover entrances |
| \`snappy\` (\`240ms\`) / \`fluid\` (\`260ms\`) | **5.9% / 5.1%** | **19.8% / 17.4%** | \`<=0.3%\` | Shared-element & interruptible state relays |
| \`tactile\` (\`290ms\`) | **6.5%** | **22.3%** | \`2.84%\` | Velocity-carrying drag/switch/press releases |
| \`gentle\` (\`370ms\`) | **3.4%** | **12.1%** | \`0.01%\` | Calm large stages only — never micro-UI or exits |

- **Exits**: 30–40% faster via accelerating \`--tone-ease-exit\` (Dialog/Popover/Collapse/Page Exit \`120ms\`) or \`--tone-ease-exit-spatial\` (Drawer/Sheet/Toast).
- **Choreography**: Tangible feedback, spatial origin (\`<=48px\` anchor gap), live-state interruptibility, and cohesive direction per state switch.

## 2. Six Anti-Accident Motion Redlines (\`MUST\`)
1. **Cross-aspect morph guard (\`TONE-MOT-002\`)**: Aspect delta \`> 25%\` -> use \`clip-path\` (\`toneMorphClip\`) or uniform scale, never stretchy FLIP.
2. **Zero layout reflow (\`TONE-MOT-009\`)**: Use \`ToneCollapse\` (\`grid-template-rows: 0fr -> 1fr\`), never \`height\`/\`width\`/\`top\`/\`left\` transitions or \`transition-all\`.
3. **Zero bare \`setTimeout\` unmount (\`TONE-MOT-005/006/008\`)**: End exits on \`transitionend\` / WAAPI \`finished\` (\`toneExit\`) with abort support so 60ms rapid toggle never sticks.
4. **Modal a11y loop (\`TONE-MOT-010\`)**: \`aria-modal\` + \`Esc\` + focus entry + scroll lock + focus return.
5. **True \`reduced\` & \`instant\` (\`TONE-MOT-004/007\`)**: True \`0ms\` transform + \`scale: none\` + \`120ms\` opacity under \`prefers-reduced-motion: reduce\` (zero \`1ms\` hacks); true \`0ms\` under \`data-tone-motion="instant"\`.
6. **Scroll reveals & marquee (\`TONE-MOT-003\`)**: Pre-hide offscreen reveals before first paint (never flash visible content back to transparent).

## 3. Spatial Navigation & Runtime Verification
- Anchor \`.tone-vt-persist-header\` / \`.tone-vt-persist-sidebar\`; transition only \`.tone-vt-main\` (\`sibling\`: \`180ms/0px\`; \`forward\`/\`back\`: \`180ms/120ms/14px\`; \`none\`: \`0ms\`).
- Verify real motion via \`tone.mjs verify <url> --motion\` (checks \`TONE-MOT-001\`–\`012\` across \`normal\` / \`reduced\` / \`instant\`).
`,

    a11y: `# Tone UI Rules — Accessibility, Keyboard, IME & Resilience

> Full WAI-ARIA parity, CJK IME safety, nested-overlay isolation, touch ergonomics, and 5-layer media/RTL resilience.

## Focus, Keyboard & Nested Overlays (\`MUST\`)
- Keep double-ring \`:focus-visible\` (\`.tone-focus\` / \`--tone-shadow-focus\`) — **NEVER** strip \`outline-none\` without visible focus recovery. Inside \`overflow-hidden\` or scroll containers, use \`.tone-focus-inset\` or \`focus-visible:z-10\` so focus halos never clip.
- Support predictable keyboard maps: \`Enter\`/\`Space\`, layered \`Esc\`, \`Arrow\` roving focus, \`Home\`/\`End\`, \`⌘K\`.
- **Nested Overlay \`Esc\` Isolation**: When a \`ToneDialog\`/\`ToneSheet\`/\`ToneDrawer\` contains a \`ToneSelect\`, \`ToneCombobox\`, \`TonePopover\`, or \`ToneDropdownMenu\`, pressing \`Esc\` **MUST** close only the innermost open overlay and never dismiss the outer modal.
- **CJK IME Safety**: Guard \`e.nativeEvent.isComposing || e.keyCode === 229\` (Vue: \`e.isComposing || e.keyCode === 229\`) on every \`Enter\`, \`Backspace\`, \`Escape\`, or \`Arrow*\` handler so composing Chinese/Japanese/Korean never submits or deletes prematurely.

## Touch, Sticky Hover, Mobile & Contrast
- Coarse pointer touch targets \`>= 44×44px\` via \`.tone-touch-target\`.
- **Touch Sticky \`:hover\` Guard**: Wrap tactile hover lifts (\`translateY\`), hover fills, and hover borders in \`@media (hover: hover)\` so touch taps never stick visually on iOS/Android. Secondary hover-only actions **MUST** use \`.tone-hover-reveal\`.
- Keep \`16px\` mobile input font floor (\`text-[16px] sm:text-[14px]\`) to prevent iOS Safari auto-zoom.
- Meet WCAG AA text contrast (\`>= 4.5:1\`) and WCAG 1.4.11 non-text control borders (\`>= 3.0:1\` via \`--tone-border-control\`).

## 5-Layer Media & RTL Resilience
- Honor \`prefers-reduced-motion\`, \`prefers-reduced-transparency\`, \`prefers-contrast: more\`, \`forced-colors: active\`, and \`@media print\`.
- Use CSS logical properties (\`ps-\`/\`pe-\`/\`ms-\`/\`me-\`/\`border-s\`/\`border-e\`/\`rounded-s\`/\`rounded-e\`/\`text-start\`/\`text-end\`/\`inset-inline-*\`) and \`.tone-rtl-flip\` for directional icons under \`dir="rtl"\`.
`,
  };
}

const TONE_EXTRACTED_RECIPE_SLUGS = new Set([
  "page-header",
  "settings-section",
  "app-shell",
  "empty-state",
  "chat-thread",
]);

function buildRecipesMd(
  origin: string,
  importPathBySlug: ReadonlyMap<string, string>
): {
  index: string;
  recipes: Record<ProgressiveRecipeSlug, string>;
} {
  const imp = (slug: string): string =>
    importPathBySlug.get(slug) ??
    (TONE_EXTRACTED_RECIPE_SLUGS.has(slug)
      ? `@/components/tone/${slug}`
      : `@/components/ui/${slug}`);

  const index = `# Tone UI — Golden Copy-Paste Recipes (8 Official Screens)

> One-shot blueprint: \`tone.mjs plan "<goal>"\` (<= 6 KB offline) or copy a complete screen below and swap only copy and data. Zero AI slop, zero compliance errors. Base: \`${origin}\`

| Recipe | Screen Archetype | Core Components Used |
| :--- | :--- | :--- |
| [\`settings\`](/r/tone/recipes/settings.md) | Account / workspace settings | \`TonePageHeader\`, \`ToneSettingsSection\`, \`ToneField\`, \`ToneInput\`, \`ToneSelect\`, \`ToneSwitch\`, \`ToneButton\` |
| [\`dashboard\`](/r/tone/recipes/dashboard.md) | Analytics KPI + data table | \`TonePageHeader\`, \`ToneTabs\`, \`ToneKpiCard\`, \`ToneDataTable\`, \`ToneBadge\`, \`ToneButton\` |
| [\`list-detail\`](/r/tone/recipes/list-detail.md) | Master-detail split workspace | \`ToneAppShell\`, \`ToneSidebarNav\`, \`ToneInput\`, \`ToneCard\`, \`ToneDescriptions\`, \`ToneEmptyState\` |
| [\`auth\`](/r/tone/recipes/auth.md) | Sign-in / workspace auth | \`ToneCard\`, \`ToneField\`, \`ToneInput\`, \`ToneCheckbox\`, \`ToneButton\`, \`ToneSeparator\` |
| [\`modal-form\`](/r/tone/recipes/modal-form.md) | Dialog create + destructive confirm | \`ToneDialog\`, \`ToneConfirmDialog\`, \`ToneField\`, \`ToneInput\`, \`ToneSelect\`, \`ToneTextarea\`, \`ToneButton\` |
| [\`landing\`](/r/tone/recipes/landing.md) | Calm editorial hero + features | \`ToneButton\`, \`ToneCard\`, \`ToneBadge\`, \`ToneSeparator\` |
| [\`ai-chat\`](/r/tone/recipes/ai-chat.md) | AI chat, tool trace & HITL approval | \`TonePageHeader\`, \`ToneChatThread\`, \`ToneToolTrace\`, \`ToneApprovalCard\`, \`TonePromptComposer\` |
| [\`pricing\`](/r/tone/recipes/pricing.md) | Hairline pricing & plan comparison | \`ToneSegmentedControl\`, \`ToneCard\`, \`ToneSeparator\`, \`ToneButton\` |

Zero-JSX / plain HTML alternative: load \`${origin}/packs/tone/tone.css\` + \`.tone-app\` (\`${origin}/r/tone/stacks/html.md\`).
Modular CSS slices: \`${origin}/packs/tone/tokens/index.json\` · \`${origin}/packs/tone/styles/index.json\` · GenUI: \`${origin}/r/tone/catalog.json\`.
`;

  const recipes: Record<ProgressiveRecipeSlug, string> = {
    settings: `# Recipe — Workspace Settings (\`settings\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/page-header.json ${origin}/r/tone/settings-section.json ${origin}/r/tone/field.json ${origin}/r/tone/input.json ${origin}/r/tone/select.json ${origin}/r/tone/switch.json ${origin}/r/tone/button.json ${origin}/r/tone/toaster.json\`
APIs: [\`page-header\`](/r/tone/api/page-header.md) · [\`settings-section\`](/r/tone/api/settings-section.md) · [\`field\`](/r/tone/api/field.md) · [\`switch\`](/r/tone/api/switch.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<div className="bg-white border border-gray-200 rounded-lg p-6">
  <span className="text-xs uppercase tracking-wider text-gray-400">01 · WORKSPACE</span>
  <h2 className="font-bold text-slate-900">Settings</h2>
  <p className="text-xs text-gray-500">Manage your workspace preferences here.</p>
</div>
\`\`\`

## ✅ After (Official Tone UI)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneButton } from "${imp("button")}";
import { ToneField } from "${imp("field")}";
import { ToneInput } from "${imp("input")}";
import { TonePageHeader } from "${imp("page-header")}";
import { ToneSelect } from "${imp("select")}";
import { ToneSettingsSection } from "${imp("settings-section")}";
import { ToneSwitch } from "${imp("switch")}";
import { toneToast } from "${imp("toaster")}";

const COLLECTION_OPTIONS = [
  { value: "handbook", label: "Product Handbook" },
  { value: "release-notes", label: "Release Notes" },
  { value: "api-reference", label: "API Reference" },
];

export function WorkspaceSettingsPage() {
  const [name, setName] = React.useState("ToneNote · Handbook");
  const [collection, setCollection] = React.useState("handbook");
  const [digest, setDigest] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await new Promise((r) => setTimeout(r, 300));
      toneToast.success("Workspace settings saved");
    } catch {
      toneToast.error("Could not save settings. Keep your edits and try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="mx-auto max-w-[780px] space-y-6 px-4 py-8">
      <TonePageHeader
        title="Workspace settings"
        actions={
          <ToneButton type="submit" variant="primary" loading={saving}>
            Save changes
          </ToneButton>
        }
      />

      <ToneSettingsSection title="General">
        <div className="grid gap-4 sm:grid-cols-2">
          <ToneField label="Workspace name" required>
            <ToneInput value={name} onChange={(e) => setName(e.target.value)} />
          </ToneField>
          <ToneField label="Default collection">
            <ToneSelect value={collection} onValueChange={setCollection} options={COLLECTION_OPTIONS} />
          </ToneField>
        </div>
      </ToneSettingsSection>

      <ToneSettingsSection title="Digest alerts">
        <ToneSwitch
          checked={digest}
          onCheckedChange={setDigest}
          label="Weekly handbook digest"
        />
      </ToneSettingsSection>
    </form>
  );
}
\`\`\`
`,

    dashboard: `# Recipe — Analytics Dashboard (\`dashboard\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/page-header.json ${origin}/r/tone/tabs.json ${origin}/r/tone/kpi-card.json ${origin}/r/tone/data-table.json ${origin}/r/tone/badge.json ${origin}/r/tone/button.json\`
APIs: [\`kpi-card\`](/r/tone/api/kpi-card.md) · [\`data-table\`](/r/tone/api/data-table.md) · [\`tabs\`](/r/tone/api/tabs.md) · [\`badge\`](/r/tone/api/badge.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<div className="grid grid-cols-3 gap-4">
  <div className="bg-white rounded-xl shadow-md border p-4">
    <div className="text-[10px] uppercase tracking-widest text-gray-400">REVENUE</div>
    <div className="font-mono font-bold text-2xl text-black">$48,200</div>
  </div>
</div>
\`\`\`

## ✅ After (Official Tone UI)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneBadge } from "${imp("badge")}";
import { ToneButton } from "${imp("button")}";
import { ToneDataTable, type ToneDataTableColumn } from "${imp("data-table")}";
import { ToneKpiCard } from "${imp("kpi-card")}";
import { TonePageHeader } from "${imp("page-header")}";
import { ToneTabs } from "${imp("tabs")}";

interface SpaceTelemetryRow {
  id: string;
  space: string;
  group: string;
  status: "online" | "degraded";
  latencyMs: number;
}

const ROWS: SpaceTelemetryRow[] = [
  { id: "handbook-v2", space: "Handbook v2.4", group: "Core", status: "online", latencyMs: 37 },
  { id: "release-notes", space: "Release Notes Q3", group: "Docs", status: "degraded", latencyMs: 142 },
];

const COLUMNS: ToneDataTableColumn<SpaceTelemetryRow>[] = [
  { id: "space", header: "Space", sortable: true, cell: (r) => r.space },
  { id: "group", header: "Group", cell: (r) => r.group },
  {
    id: "status",
    header: "Status",
    cell: (r) => (
      <ToneBadge tone={r.status === "online" ? "success" : "warning"}>
        {r.status === "online" ? "Online" : "Degraded"}
      </ToneBadge>
    ),
  },
  {
    id: "latency",
    header: "p95 Latency",
    align: "right",
    sortable: true,
    sortValue: (r) => r.latencyMs,
    cell: (r) => <span className="font-sans tone-tabular">{r.latencyMs} ms</span>,
  },
];

export function DocsTelemetryDashboardPage() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");

  return (
    <main className="mx-auto max-w-[1120px] space-y-6 px-4 py-8">
      <TonePageHeader
        title="Docs telemetry"
        actions={
          <div className="flex items-center gap-2">
            <ToneTabs
              items={[
                { value: "7d", label: "7 days" },
                { value: "30d", label: "30 days" },
              ]}
              value={range}
              onChange={setRange}
            />
            <ToneButton variant="secondary">Export CSV</ToneButton>
          </div>
        }
      />

      <section className="grid gap-4 sm:grid-cols-3">
        <ToneKpiCard label="Published docs" value={1482} delta="+1.83%" deltaTone="success" />
        <ToneKpiCard label="Monthly reads" value="418.6K" delta="+6.42%" deltaTone="success" />
        <ToneKpiCard label="Search p95" value="37 ms" delta="−4.12%" deltaTone="neutral" />
      </section>

      <ToneDataTable
        data={ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        searchKeys={["space", "group"]}
        searchPlaceholder="Filter documentation spaces"
      />
    </main>
  );
}
\`\`\`
`,

    "list-detail": `# Recipe — List-Detail (\`list-detail\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/app-shell.json ${origin}/r/tone/sidebar-nav.json ${origin}/r/tone/input.json ${origin}/r/tone/card.json ${origin}/r/tone/descriptions.json ${origin}/r/tone/badge.json ${origin}/r/tone/button.json ${origin}/r/tone/empty-state.json\`
APIs: [\`app-shell\`](/r/tone/api/app-shell.md) · [\`sidebar-nav\`](/r/tone/api/sidebar-nav.md) · [\`descriptions\`](/r/tone/api/descriptions.md) · [\`empty-state\`](/r/tone/api/empty-state.md)

## ❌ Before
\`\`\`tsx
<div className="flex bg-gray-50"><aside className="w-64 bg-white border-r p-4"><div className="border rounded-lg p-3">Nested</div></aside></div>
\`\`\`

## ✅ After
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneAppShell } from "${imp("app-shell")}";
import { ToneBadge } from "${imp("badge")}";
import { ToneButton } from "${imp("button")}";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "${imp("card")}";
import { ToneDescriptions } from "${imp("descriptions")}";
import { ToneEmptyState } from "${imp("empty-state")}";
import { ToneInput } from "${imp("input")}";
import { ToneSidebarNav } from "${imp("sidebar-nav")}";

const ITEMS = [
  { id: "TN-214", title: "Audit onboarding checklist", owner: "Shen Zhiyao", state: "Open" },
  { id: "TN-219", title: "Ship 90s autosave debounce", owner: "Alex Kowalski", state: "Done" },
];

export function SupportTicketsPage() {
  const [nav, setNav] = React.useState("tickets");
  const [q, setQ] = React.useState("");
  const [sel, setSel] = React.useState(ITEMS[0]!.id);
  const rows = ITEMS.filter((i) => i.title.toLowerCase().includes(q.toLowerCase()));
  const active = rows.find((i) => i.id === sel) ?? rows[0];

  return (
    <ToneAppShell
      sidebar={<ToneSidebarNav activeId={nav} onSelect={setNav} groups={[{ label: "ToneNote", items: [{ id: "tickets", label: "Tickets", badge: ITEMS.length }] }]} />}
    >
      <div className="grid gap-6 p-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="space-y-3">
          <ToneInput value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search tickets" clearable onClear={() => setQ("")} />
          <ul className="space-y-1">
            {rows.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSel(item.id)}
                  data-selected={active?.id === item.id}
                  className="tone-focus flex w-full items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-start text-[14px] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] data-[selected=true]:bg-[var(--tone-bg-surface)]"
                >
                  <span className="truncate">{item.title}</span>
                  <ToneBadge tone={item.state === "Done" ? "success" : "neutral"}>{item.state}</ToneBadge>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {active ? (
          <ToneCard>
            <ToneCardHeader>
              <ToneCardTitle>{active.title}</ToneCardTitle>
            </ToneCardHeader>
            <ToneCardContent>
              <ToneDescriptions items={[{ label: "ID", value: <span className="tone-mono">{active.id}</span> }, { label: "Owner", value: active.owner }, { label: "State", value: active.state }]} />
            </ToneCardContent>
          </ToneCard>
        ) : (
          <ToneEmptyState title="No matching tickets" action={<ToneButton onClick={() => setQ("")}>Clear search</ToneButton>} />
        )}
      </div>
    </ToneAppShell>
  );
}
\`\`\`
Next: \`tone.mjs api app-shell sidebar-nav descriptions empty-state\`
`,

    auth: `# Recipe — Sign-In Screen (\`auth\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/card.json ${origin}/r/tone/field.json ${origin}/r/tone/input.json ${origin}/r/tone/checkbox.json ${origin}/r/tone/button.json ${origin}/r/tone/separator.json\`
APIs: [\`card\`](/r/tone/api/card.md) · [\`field\`](/r/tone/api/field.md) · [\`input\`](/r/tone/api/input.md) · [\`button\`](/r/tone/api/button.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
  <div className="bg-white/90 rounded-2xl shadow-xl p-8">
    <h1 className="font-extrabold text-gray-900">Welcome back!</h1>
    <p className="text-xs text-gray-400">Enter your credentials below to continue to your dashboard.</p>
  </div>
</div>
\`\`\`

## ✅ After (Official Tone UI)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneButton } from "${imp("button")}";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "${imp("card")}";
import { ToneCheckbox } from "${imp("checkbox")}";
import { ToneField } from "${imp("field")}";
import { ToneInput } from "${imp("input")}";
import { ToneSeparator } from "${imp("separator")}";

export function SignInPage() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [remember, setRemember] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Enter a valid work email address.");
      return;
    }
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--tone-bg)] px-4">
      <ToneCard className="w-full max-w-[400px]">
        <ToneCardHeader>
          <ToneCardTitle className="text-[20px] font-semibold text-[var(--tone-ink)]">
            Sign in to ToneNote
          </ToneCardTitle>
        </ToneCardHeader>
        <ToneCardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <ToneField label="Work email" required error={error}>
              <ToneInput
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="zhiyao@tonenote.app"
              />
            </ToneField>
            <ToneField label="Password" required>
              <ToneInput
                type="password"
                autoComplete="current-password"
                togglePassword
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </ToneField>
            <ToneCheckbox
              checked={remember}
              onCheckedChange={setRemember}
              label="Keep me signed in for 30 days"
            />
            <ToneButton type="submit" variant="primary" loading={loading} className="w-full">
              Sign in
            </ToneButton>
            <ToneSeparator label="or" />
            <ToneButton type="button" variant="secondary" className="w-full">
              Continue with SSO
            </ToneButton>
          </form>
        </ToneCardContent>
      </ToneCard>
    </main>
  );
}
\`\`\`
`,

    "modal-form": `# Recipe — Modal Form & Destructive Confirmation (\`modal-form\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/dialog.json ${origin}/r/tone/confirm-dialog.json ${origin}/r/tone/field.json ${origin}/r/tone/input.json ${origin}/r/tone/select.json ${origin}/r/tone/textarea.json ${origin}/r/tone/button.json\`
APIs: [\`dialog\`](/r/tone/api/dialog.md) · [\`confirm-dialog\`](/r/tone/api/confirm-dialog.md) · [\`field\`](/r/tone/api/field.md) · [\`textarea\`](/r/tone/api/textarea.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<div className="fixed inset-0 z-[9999] bg-black/60 flex items-center justify-center">
  <div className="bg-white rounded-xl p-6 shadow-2xl">
    <button className="bg-red-600 text-white px-4 py-2 rounded-lg transition-all">OK</button>
  </div>
</div>
\`\`\`

## ✅ After (Official Tone UI)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneButton } from "${imp("button")}";
import { ToneConfirmDialog } from "${imp("confirm-dialog")}";
import { ToneDialog } from "${imp("dialog")}";
import { ToneField } from "${imp("field")}";
import { ToneInput } from "${imp("input")}";
import { ToneSelect } from "${imp("select")}";
import { ToneTextarea } from "${imp("textarea")}";

const ROLES = [
  { value: "member", label: "Member" },
  { value: "admin", label: "Admin" },
];

export function WorkspaceMemberModals() {
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState("member");
  const [note, setNote] = React.useState("");

  return (
    <div className="flex items-center gap-2">
      <ToneButton variant="primary" onClick={() => setInviteOpen(true)}>
        Invite member
      </ToneButton>
      <ToneButton variant="secondary" onClick={() => setDeleteOpen(true)}>
        Delete workspace
      </ToneButton>

      <ToneDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite workspace member"
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="secondary" onClick={() => setInviteOpen(false)}>
              Cancel
            </ToneButton>
            <ToneButton variant="primary" onClick={() => setInviteOpen(false)}>
              Send invite
            </ToneButton>
          </div>
        }
      >
        <div className="space-y-4">
          <ToneField label="Email" required>
            <ToneInput
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mina@tonenote.app"
            />
          </ToneField>
          <ToneField label="Role">
            <ToneSelect value={role} onValueChange={setRole} options={ROLES} />
          </ToneField>
          <ToneField label="Note">
            <ToneTextarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Assign to Handbook review"
            />
          </ToneField>
        </div>
      </ToneDialog>

      <ToneConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => setDeleteOpen(false)}
        title="Delete workspace?"
        message="This permanently removes published notes and revision history for handbook-v2 and cannot be undone."
        confirmLabel="Delete workspace"
        destructive
      />
    </div>
  );
}
\`\`\`
`,

    landing: `# Recipe — Calm Editorial Landing Band (\`landing\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/button.json ${origin}/r/tone/card.json ${origin}/r/tone/badge.json ${origin}/r/tone/separator.json\`
APIs: [\`button\`](/r/tone/api/button.md) · [\`card\`](/r/tone/api/card.md) · [\`badge\`](/r/tone/api/badge.md) · [\`separator\`](/r/tone/api/separator.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<section className="bg-gradient-to-b from-slate-900 to-purple-950 text-white py-24">
  <span className="text-[11px] uppercase tracking-widest text-purple-300">01 · NEXT-GEN AI</span>
  <h1 className="font-black text-5xl">Supercharge Everything</h1>
</section>
\`\`\`

## ✅ After (Official Tone UI)
\`\`\`tsx
"use client";
import { ToneBadge } from "${imp("badge")}";
import { ToneButton } from "${imp("button")}";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "${imp("card")}";
import { ToneSeparator } from "${imp("separator")}";

const PILLARS = [
  { title: "Sub-second search", detail: "Index 1,482 shared specs across 14 team collections at 37 ms p95." },
  { title: "Focused review threads", detail: "Resolve copy edits, diffs, and approvals in context without noisy status feeds." },
  { title: "Auditable quarterly releases", detail: "Publish verified release handbooks for every stakeholder in a single pass." },
];

export function ToneNoteLandingHero() {
  return (
    <main className="mx-auto max-w-[960px] space-y-12 bg-[var(--tone-bg)] px-4 py-16 text-[var(--tone-ink)]">
      <section className="max-w-[680px] space-y-5">
        <ToneBadge tone="neutral">ToneNote · Q3 Release</ToneBadge>
        <h1 className="tone-display-heading text-[length:var(--tone-text-display-md)] font-semibold text-[var(--tone-ink)]">
          Calm knowledge operations for product teams
        </h1>
        <p className="text-[16px] leading-relaxed text-[var(--tone-ink-secondary)]">
          Draft shared specs, review structural diffs, and publish crisp release handbooks from one quiet workspace.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <ToneButton variant="primary" size="lg" render={<a href="/console" />}>
            Open live console
          </ToneButton>
          <ToneButton variant="secondary" size="lg" render={<a href="/reports/q3" />}>
            Read Q3 dispatch brief
          </ToneButton>
        </div>
      </section>

      <ToneSeparator />

      <section className="grid gap-4 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <ToneCard key={pillar.title}>
            <ToneCardHeader>
              <ToneCardTitle className="text-[16px] font-semibold">{pillar.title}</ToneCardTitle>
            </ToneCardHeader>
            <ToneCardContent>
              <p className="text-[14px] leading-relaxed text-[var(--tone-ink-secondary)]">
                {pillar.detail}
              </p>
            </ToneCardContent>
          </ToneCard>
        ))}
      </section>
    </main>
  );
}
\`\`\`
`,

    "ai-chat": `# Recipe — AI Chat Workspace (\`ai-chat\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/page-header.json ${origin}/r/tone/chat-thread.json ${origin}/r/tone/tool-trace.json ${origin}/r/tone/approval-card.json ${origin}/r/tone/prompt-composer.json\`
APIs: [\`prompt-composer\`](/r/tone/api/prompt-composer.md) · [\`tool-trace\`](/r/tone/api/tool-trace.md) · [\`approval-card\`](/r/tone/api/approval-card.md) · [\`chat-thread\`](/r/tone/api/chat-thread.md)

## ❌ Before
\`\`\`tsx
<div className="bg-gradient-to-br from-purple-950 to-indigo-950 text-white p-6">
  <div className="rounded-2xl bg-purple-900/40 shadow-purple-500/40 p-4">AI magic...</div>
  <input className="bg-indigo-900 text-white" onKeyDown={(e) => e.key === "Enter" && send()} />
</div>
\`\`\`

## ✅ After (Calm 90/9/1 · CJK IME Guard · Decline-Left / Approve-Right)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneChatThread, type ToneChatThreadMessage } from "${imp("chat-thread")}";
import { TonePageHeader } from "${imp("page-header")}";
import { ToneApprovalCard } from "${imp("approval-card")}";
import { TonePromptComposer } from "${imp("prompt-composer")}";
import { ToneToolTrace, type ToneToolTraceStep } from "${imp("tool-trace")}";

const STEPS: ToneToolTraceStep[] = [
  { id: "s1", tool: "search_docs", label: "Read handbook/release-q3.md", status: "done", durationMs: 37 },
  { id: "s2", tool: "diff_preview", label: "Stage changelog patch (+14 −3)", status: "done", durationMs: 64 },
];

export function ReleaseAssistantWorkspace() {
  const [prompt, setPrompt] = React.useState("");
  const [approval, setApproval] = React.useState<"pending" | "approved" | "rejected">("pending");
  const [drafts, setDrafts] = React.useState<string[]>([]);

  const messages: ToneChatThreadMessage[] = [
    { id: "m1", role: "user", timestamp: "14:18", content: "Draft Q3 changelog for Handbook v2.4." },
    {
      id: "m2",
      role: "assistant",
      timestamp: "14:18",
      content: (
        <div className="space-y-4">
          <p className="text-[14px] text-[var(--tone-ink)]">
            Staged patch for <span className="tone-mono">handbook-v2</span>. Review trace before publishing.
          </p>
          <ToneToolTrace title="2 tool steps" steps={STEPS} />
          <ToneApprovalCard
            title="Publish release changelog"
            riskLevel="medium"
            scope={["docs/release-q3.md"]}
            parameters={[{ key: "space", value: "handbook-v2" }]}
            status={approval}
            rejectLabel="Decline"
            approveLabel="Approve publish"
            onReject={() => setApproval("rejected")}
            onApprove={() => setApproval("approved")}
          />
        </div>
      ),
    },
    ...drafts.map((content, i) => ({ id: \`u-\${i}\`, role: "user" as const, timestamp: "Just now", content })),
  ];

  function submit() {
    const text = prompt.trim();
    if (!text) return;
    setDrafts((prev) => [...prev, text]);
    setPrompt("");
  }

  return (
    <main className="mx-auto flex h-dvh max-w-[820px] flex-col bg-[var(--tone-bg)] px-4 py-6">
      <TonePageHeader title="Release assistant" />
      <div className="mt-4 min-h-0 flex-1 overflow-y-auto border-y border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-5">
        <ToneChatThread messages={messages} />
      </div>
      {/* TonePromptComposer guards CJK IME isComposing natively */}
      <div className="pt-4">
        <TonePromptComposer value={prompt} onChange={setPrompt} onSubmit={submit} placeholder="Ask about Handbook v2.4" />
      </div>
    </main>
  );
}
\`\`\`
`,

    pricing: `# Recipe — Pricing & Plan Comparison (\`pricing\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/segmented-control.json ${origin}/r/tone/card.json ${origin}/r/tone/separator.json ${origin}/r/tone/button.json\`
APIs: [\`segmented-control\`](/r/tone/api/segmented-control.md) · [\`card\`](/r/tone/api/card.md) · [\`separator\`](/r/tone/api/separator.md) · [\`button\`](/r/tone/api/button.md)

## ❌ Before
\`\`\`tsx
<div className="border-2 border-indigo-600 rounded-2xl shadow-indigo-500/20 p-6">
  <span className="rounded-full bg-indigo-600 text-white text-[10px] uppercase px-2">MOST POPULAR</span>
  <div className="font-black text-4xl">$29</div>
  <button className="w-full bg-indigo-600 text-white py-2">Get Started</button>
</div>
\`\`\`

## ✅ After (Hairline Solid Cards · Zero Filler Badges · 1 Primary CTA · G² Corners)
\`\`\`tsx
"use client";
import * as React from "react";
import { ToneButton } from "${imp("button")}";
import { ToneCard, ToneCardContent, ToneCardHeader, ToneCardTitle } from "${imp("card")}";
import { ToneSegmentedControl } from "${imp("segmented-control")}";
import { ToneSeparator } from "${imp("separator")}";

type Cycle = "monthly" | "annual";

const PLANS = [
  { id: "personal", name: "Personal", mo: 0, yr: 0, cta: "Start free", primary: false, items: ["3 collections", "Full-text search", "Markdown export"] },
  { id: "team", name: "Team", mo: 19, yr: 16, cta: "Upgrade team", primary: true, items: ["14 shared collections", "37 ms p95 search", "Review & approval history"] },
  { id: "enterprise", name: "Enterprise", mo: 59, yr: 48, cta: "Contact sales", primary: false, items: ["Unlimited collections", "SAML SSO & audit log", "Dedicated region"] },
] as const;

export function ToneNotePricingPage() {
  const [cycle, setCycle] = React.useState<Cycle>("annual");

  return (
    <main className="mx-auto max-w-[1040px] space-y-8 bg-[var(--tone-bg)] px-4 py-12 text-[var(--tone-ink)]">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="tone-display-heading text-[length:var(--tone-text-2xl)] font-semibold">ToneNote plans</h1>
        <ToneSegmentedControl<Cycle>
          ariaLabel="Billing cycle"
          value={cycle}
          onChange={setCycle}
          options={[{ value: "monthly", label: "Monthly" }, { value: "annual", label: "Annual" }]}
        />
      </header>
      <section className="grid gap-5 md:grid-cols-3">
        {PLANS.map((plan) => (
          <ToneCard key={plan.id} className={plan.primary ? "border-[var(--tone-border-strong)]" : undefined}>
            <ToneCardHeader>
              <ToneCardTitle className="text-[16px] font-semibold">{plan.name}</ToneCardTitle>
            </ToneCardHeader>
            <ToneCardContent className="space-y-5">
              <div className="flex items-baseline gap-1">
                <span className="font-sans tone-tabular text-[32px] font-semibold tracking-[var(--tone-tracking-display)]">
                  \${cycle === "annual" ? plan.yr : plan.mo}
                </span>
                <span className="text-[13px] text-[var(--tone-ink-muted)]">/ seat · mo</span>
              </div>
              <ToneButton variant={plan.primary ? "primary" : "secondary"} className="w-full">{plan.cta}</ToneButton>
              <ToneSeparator />
              <ul className="space-y-2 text-[14px] text-[var(--tone-ink-secondary)]">
                {plan.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </ToneCardContent>
          </ToneCard>
        ))}
      </section>
    </main>
  );
}
\`\`\`
`,
  };

  return { index, recipes };
}

const CURATED_USAGE_SNIPPETS: Readonly<Record<string, string>> = {
  base: `@import "./styles/tone-tokens.css" layer(components);\n@import "./styles/tone-tailwind.css";`,
  fonts: `@import "./styles/tone-fonts.css";`,
  button: `<ToneButton variant="primary" loading={saving}>Save changes</ToneButton>`,
  input: `<ToneInput value={query} onChange={(e) => setQuery(e.target.value)} clearable placeholder="Search" />`,
  field: `<ToneField label="Project name" required error={error}><ToneInput /></ToneField>`,
  select: `<ToneSelect value={role} onValueChange={setRole} options={[{ value: "admin", label: "Admin" }]} />`,
  switch: `<ToneSwitch checked={enabled} onCheckedChange={setEnabled} label="Email alerts" />`,
  checkbox: `<ToneCheckbox checked={agreed} onCheckedChange={setAgreed} label="Require SSO" />`,
  card: `<ToneCard>\n  <ToneCardHeader><ToneCardTitle>Billing</ToneCardTitle></ToneCardHeader>\n  <ToneCardContent>Current plan: Pro</ToneCardContent>\n</ToneCard>`,
  badge: `<ToneBadge tone="success">Active</ToneBadge>`,
  tabs: `<ToneTabs items={[{ value: "general", label: "General" }, { value: "members", label: "Members" }]} value={tab} onChange={setTab} />`,
  dialog: `<ToneDialog open={open} onClose={() => setOpen(false)} title="Invite member" footer={<ToneButton>Send</ToneButton>}>\n  {form}\n</ToneDialog>`,
  "confirm-dialog": `<ToneConfirmDialog open={open} onClose={close} onConfirm={remove} title="Delete project?" confirmLabel="Delete project" destructive />`,
  "dropdown-menu": `<ToneDropdownMenu trigger={<ToneButton variant="secondary">Actions</ToneButton>} items={[{ id: "edit", label: "Edit", onSelect }]} />`,
  table: `<ToneTable>\n  <ToneTableHeader><ToneTableRow><ToneTableHead>Collection</ToneTableHead></ToneTableRow></ToneTableHeader>\n  <ToneTableBody><ToneTableRow><ToneTableCell>Handbook v2.4</ToneTableCell></ToneTableRow></ToneTableBody>\n</ToneTable>`,
  "data-table": `<ToneDataTable data={rows} columns={columns} getRowId={(r) => r.id} searchKeys={["site"]} />`,
  "kpi-card": `<ToneKpiCard label="Published docs" value="1,482" delta="+1.83%" deltaTone="success" />`,
  "empty-state": `<ToneEmptyState title="No items yet" action={<ToneButton>Create item</ToneButton>} />`,
  toaster: `<ToneToaster />\n// Trigger anywhere:\ntoneToast.success("Saved");`,
  "app-shell": `<ToneAppShell sidebar={<ToneSidebarNav groups={groups} activeId={id} onSelect={setId} />}>{children}</ToneAppShell>`,
  "page-header": `<TonePageHeader title="Workspace" actions={<ToneButton>New project</ToneButton>} />`,
  "settings-section": `<ToneSettingsSection title="General">{fields}</ToneSettingsSection>`,
};

function buildComponentGuardrails(
  item: ProgressiveDocItemSpec,
  category: ProgressiveIndexCategory
): readonly [string, string] {
  if (item.name === "button" || item.name === "split-button" || item.name === "stateful-button") {
    return [
      'Use Base UI `render={<a href="..." />}` for links — never Radix `asChild`.',
      "Keep `loading` width-locked and pair colored fills with `--tone-ink-on-accent` (never `--tone-ink-on-primary`).",
    ];
  }
  if (item.name === "card" || item.name === "settings-section") {
    return [
      "Keep layout cards opaque neutral (`.tone-card`, `default` or `subtle` only); never put glass blur on layout cards.",
      "Never nest bordered cards inside bordered cards; use whitespace or recessed `--tone-bg-subtle`.",
    ];
  }
  if (item.name === "switch" || item.name === "checkbox" || item.name === "radio-group") {
    return [
      "Single-line option labels stay `font-normal` (`400`); only compound titles with `description` use `500`.",
      "Preserve `--tone-border-control` (`>= 3:1` WCAG 1.4.11) and double-ring `.tone-focus`.",
    ];
  }
  if (category === "forms") {
    return [
      "Guard CJK IME (`isComposing || keyCode === 229`) on Enter/Backspace/Arrow handlers and keep `16px` mobile font floor to prevent iOS zoom.",
      "Pair form labels on `--tone-ink-secondary` (`font-medium` 500) and validate on blur/submit before live error clearing.",
    ];
  }
  if (category === "feedback") {
    const isOverlaySlug =
      /(?:dialog|popover|sheet|drawer|modal|toast|tooltip|menu|command|hover-card|tour|action-sheet|lightbox|preview)/i.test(
        item.name
      );
    if (isOverlaySlug) {
      return [
        "Keep overlays on `--tone-z-modal`/`--tone-z-popover` (never `z-[9999]`), isolate nested `Esc` (innermost closes first), and restore focus.",
        'Keep copy direct and factual without filler subtitles or `<p className="text-xs">` micro-captions.',
      ];
    }
    return [
      "Use exception-only semantic tone with 1.5px optical icons — zero pastel status boxes, dots, or pulsing indicators.",
      'Keep copy direct and factual with one clear recovery action on empty/error states and no `<p className="text-xs">` captions.',
    ];
  }
  if (category === "data") {
    return [
      "Format UI numbers with `font-sans tone-tabular` (`tabular-nums`) and `formatToneNumber` (`−` / `—`), never `font-mono`.",
      "Dual-encode status/series (color + 1.5px icon/label/pattern, zero status dots) and use `.tone-focus-inset` inside scroll/overflow containers.",
    ];
  }
  if (category === "ai") {
    return [
      "Use `--tone-ai` sparingly (no neon gradients), pause auto-scroll on user scroll-up, and guard IME (`isComposing || keyCode === 229`).",
      "Gate destructive or external tool executions behind structured diff/approval confirmation.",
    ];
  }
  if (category === "navigation") {
    return [
      "Use `--tone-ink-secondary` for inactive navigation labels, `.tone-no-scrollbar` on tab/sidebar rails, and `.tone-focus-inset`/`focus-visible:z-10` on triggers.",
      "Use logical RTL classes (`ms-`/`me-`/`ps-`/`pe-`/`border-s`) and spatial route transitions (`sibling` 0px, `forward`/`back` 14px, `none` 0ms).",
    ];
  }
  if (category === "blocks") {
    return [
      "Preserve 90/9/1 Pure Architectural Neutral ground, `400/500/600` weight charter, and zero border-in-border nesting when customizing.",
      "Strip all placeholder filler copy and verify Light + Dark parity via `/packs/tone/tone-inspector.js`.",
    ];
  }
  return [
    "Consume semantic `--tone-*` tokens exclusively — zero hardcoded `#hex`/`rgb()` or Tailwind default color palettes.",
    "Preserve double-ring `:focus-visible`, zero `transition-all`, and `prefers-reduced-motion` parity.",
  ];
}

function synthesizeUsageSnippet(
  item: ProgressiveDocItemSpec,
  canonicalSpecs: ReadonlyArray<ProgressiveDocComponentSpec>,
  importPath: string | null
): string {
  const primary =
    canonicalSpecs.find((s) => s.kind === "component" || s.kind === "provider") ??
    canonicalSpecs[0];
  const curated = CURATED_USAGE_SNIPPETS[item.name];
  if (curated) {
    if (!importPath || item.name === "base" || item.name === "fonts") return curated;
    const namedImports = new Set<string>();
    for (const m of curated.matchAll(/<(Tone[A-Z][A-Za-z0-9]*)\b/g)) {
      const sym = m[1]!;
      if (canonicalSpecs.some((s) => s.name === sym)) namedImports.add(sym);
    }
    if (item.name === "toaster") namedImports.add("toneToast");
    if (namedImports.size === 0 && primary) namedImports.add(primary.name);
    if (namedImports.size > 0) {
      return `import { ${[...namedImports].join(", ")} } from "${importPath}";\n\n${curated}`;
    }
    return curated;
  }

  if (!primary) {
    return `// Installed via /r/tone/${item.name}.json (see L3 doc for full exports)`;
  }
  const importLine = importPath ? `import { ${primary.name} } from "${importPath}";\n\n` : "";
  if (primary.kind === "hook" || primary.kind === "utility") {
    return `${importLine}const result = ${primary.name}();`;
  }
  if (primary.kind === "constant" || primary.kind === "motion") {
    return `import { ${primary.name} } from "${importPath ?? `@/components/ui/${item.name}`}";`;
  }

  const reqProps = primary.props
    .filter((p) => p.required && p.name !== "children")
    .slice(0, 4)
    .map((p) => {
      if (/=>/.test(p.type)) return `${p.name}={() => {}}`;
      if (/Array|ReadonlyArray|\[\]/.test(p.type)) return `${p.name}={[]}`;
      if (/boolean/.test(p.type)) return `${p.name}={true}`;
      if (/number/.test(p.type)) return `${p.name}={0}`;
      if (/string/.test(p.type)) return `${p.name}="..."`;
      return `${p.name}={${p.name}}`;
    });

  const propStr = reqProps.length > 0 ? ` ${reqProps.join(" ")}` : "";
  const hasChildren = primary.props.some((p) => p.name === "children");
  const jsx = hasChildren
    ? `<${primary.name}${propStr}>...</${primary.name}>`
    : `<${primary.name}${propStr} />`;
  return `${importLine}${jsx}`;
}

function dedupeAliasSpecs(specs: ReadonlyArray<ProgressiveDocComponentSpec>): {
  canonical: ProgressiveDocComponentSpec[];
  aliasMap: Map<string, string[]>;
} {
  const byName = new Map(specs.map((s) => [s.name, s]));
  const aliasMap = new Map<string, string[]>();
  const skipped = new Set<string>();

  for (const spec of specs) {
    if (!spec.name.startsWith("Tone")) {
      const prefixed = `Tone${spec.name}`;
      if (byName.has(prefixed)) {
        const list = aliasMap.get(prefixed) ?? [];
        list.push(spec.name);
        aliasMap.set(prefixed, list);
        skipped.add(spec.name);
      }
    }
  }

  const canonical = specs.filter((s) => !skipped.has(s.name));
  return { canonical, aliasMap };
}

function formatPropTypeForApi(rawType: string, maxNonUnionLen = 56): string {
  const normalized = rawType.replace(/\s+/g, " ").trim();
  // Never truncate string-literal union enums (e.g. `"primary" | "secondary" | ...`) — truncating
  // valid variants/sizes/tones mid-word forces AI agents to guess or fall back to L3 full source.
  if (/^["'][^"']+["']\s*\|/.test(normalized)) {
    return escapeMdCell(normalized);
  }
  const clipped =
    normalized.length > maxNonUnionLen ? `${normalized.slice(0, maxNonUnionLen - 1)}…` : normalized;
  return escapeMdCell(clipped);
}

function toExpectedToneExportName(slug: string): string {
  const pascal = slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
  return `Tone${pascal}`;
}

function sortCanonicalSpecsForItem(
  item: ProgressiveDocItemSpec,
  canonical: ReadonlyArray<ProgressiveDocComponentSpec>
): ProgressiveDocComponentSpec[] {
  const expectedName = toExpectedToneExportName(item.name).toLowerCase();
  return [...canonical].sort((a, b) => {
    const aExact = a.name.toLowerCase() === expectedName ? 0 : 1;
    const bExact = b.name.toLowerCase() === expectedName ? 0 : 1;
    if (aExact !== bExact) return aExact - bExact;
    const aPrimary = a.kind === "component" || a.kind === "provider" ? 0 : 1;
    const bPrimary = b.kind === "component" || b.kind === "provider" ? 0 : 1;
    if (aPrimary !== bPrimary) return aPrimary - bPrimary;
    return b.props.length - a.props.length;
  });
}

export function buildSlimApiCardMd(
  item: ProgressiveDocItemSpec,
  matchedSpecs: ReadonlyArray<ProgressiveDocComponentSpec>,
  category: ProgressiveIndexCategory,
  opts: { origin: string; githubRepoBase: string; contentHash: string }
): string {
  const { origin, githubRepoBase, contentHash } = opts;
  const installCmd = `npx shadcn@latest add ${origin}/r/tone/${item.name}.json`;
  const l3DocUrl = `${origin}/r/tone/docs/${item.name}.md`;
  const githubUrl = `${githubRepoBase}/${item.repoPath}`;
  const { canonical, aliasMap } = dedupeAliasSpecs(matchedSpecs);
  const sortedCanonical = sortCanonicalSpecsForItem(item, canonical);
  const [guard1, guard2] = buildComponentGuardrails(item, category);
  const importPath = resolveItemImportPath(item);
  const primaryExport = sortedCanonical[0];

  const internalDeps = (item.registryDependencies ?? [])
    .map((dep) => dep.match(/\/r\/tone\/([a-z0-9_-]+)\.json$/i)?.[1] ?? null)
    .filter((v): v is string => Boolean(v));

  const lines: string[] = [
    `# ${item.title} (\`${item.name}\`)`,
    "",
    `> ${compactSummary(item.description, 120)}`,
    "",
    `- **Install**: \`${installCmd}\``,
    ...(importPath && primaryExport
      ? [`- **Import**: \`import { ${primaryExport.name} } from "${importPath}"\``]
      : importPath
        ? [`- **Import**: \`${importPath}\``]
        : []),
    `- **Layer**: ${item.layer} · **Category**: \`${category}\` · **Hash**: \`${contentHash}\``,
  ];

  if (item.dependencies.length > 0) {
    lines.push(`- **npm**: ${item.dependencies.map((d) => `\`${d}\``).join(", ")}`);
  }
  if (internalDeps.length > 0) {
    lines.push(
      `- **Tone Deps**: ${internalDeps.map((d) => `[\`${d}\`](/r/tone/api/${d}.md)`).join(", ")}`
    );
  }

  // Exports & Props (strictly compact to stay well under PROGRESSIVE_DOC_BUDGETS.apiMaxBytes)
  if (sortedCanonical.length > 0) {
    lines.push("", "## Exports & Props", "");

    // Primary export matching item slug is already ranked first by sortCanonicalSpecsForItem
    const sorted = sortedCanonical;

    const maxDetailedExports = sorted.length > 6 ? 2 : 3;
    const maxPropsPerTable = sorted.length > 4 ? 12 : 18;
    const detailed = sorted.slice(0, maxDetailedExports);
    const compactRest = sorted.slice(maxDetailedExports);

    for (const spec of detailed) {
      const aliases = aliasMap.get(spec.name);
      const aliasSuffix = aliases?.length
        ? ` · alias: ${aliases.map((a) => `\`${a}\``).join(", ")}`
        : "";
      lines.push(`### \`${spec.name}\` (${spec.kind}${aliasSuffix})`);
      if (spec.props.length > 0) {
        const shown = spec.props.slice(0, maxPropsPerTable);
        lines.push("", "| Prop | Type | Default |", "| :--- | :--- | :--- |");
        for (const prop of shown) {
          const propName = prop.required ? `\`${prop.name}*\`` : `\`${prop.name}\``;
          const propType = `\`${formatPropTypeForApi(prop.type, 56)}\``;
          const propDef = prop.defaultValue ? `\`${escapeMdCell(prop.defaultValue)}\`` : "—";
          lines.push(`| ${propName} | ${propType} | ${propDef} |`);
        }
        if (spec.props.length > shown.length) {
          lines.push(`*+${spec.props.length - shown.length} more props in L3 doc.*`);
        }
      }
      lines.push("");
    }

    if (compactRest.length > 0) {
      const restSummary = compactRest
        .slice(0, 16)
        .map((s) => {
          const keys = s.props
            .slice(0, 4)
            .map((p) => p.name)
            .join(", ");
          return keys ? `\`${s.name}\` (${keys})` : `\`${s.name}\``;
        })
        .join(" · ");
      const overflow =
        compactRest.length > 16 ? ` · +${compactRest.length - 16} more in L3 doc` : "";
      lines.push(`**Also exports**: ${restSummary}${overflow}`, "");
    }
  }

  // Minimal usage snippet
  const snippetLang = item.name === "base" || item.name === "fonts" ? "css" : "tsx";
  lines.push(
    "## Minimal Usage",
    "",
    `\`\`\`${snippetLang}`,
    synthesizeUsageSnippet(item, sortedCanonical, importPath),
    "```",
    "",
    "## Guardrails",
    `- ${guard1}`,
    `- ${guard2}`,
    "",
    "## L3 (Path E Internals Only)",
    `- **Source**: ${l3DocUrl} · **GitHub**: ${githubUrl}`,
    `- **Next**: \`tone.mjs add ${item.name}\` (internals: \`tone.mjs doc ${item.name} --internals\`)`
  );

  let md = `${lines.join("\n").trimEnd()}\n`;

  // Defensive ceiling check: if a complex multi-export card ever exceeds budget, tighten deterministically
  // until strictly within `PROGRESSIVE_DOC_BUDGETS.apiMaxBytes` (preserving full string-literal union enums).
  if (byteSize(md) > PROGRESSIVE_DOC_BUDGETS.apiMaxBytes) {
    const primary = primaryExport ?? sortedCanonical[0];
    const snippet = synthesizeUsageSnippet(item, sortedCanonical, importPath);
    const buildTightCard = (maxExports: number, maxProps: number, includeSnippet: boolean) => {
      const exportNames =
        maxExports > 0
          ? sortedCanonical
              .slice(0, maxExports)
              .map((s) => `\`${s.name}\``)
              .join(", ")
          : "";
      const fallbackLines: string[] = [
        `# ${item.title} (\`${item.name}\`)`,
        "",
        `> ${compactSummary(item.description, 100)}`,
        "",
        `- **Install**: \`${installCmd}\``,
        ...(importPath && primaryExport
          ? [`- **Import**: \`import { ${primaryExport.name} } from "${importPath}"\``]
          : importPath
            ? [`- **Import**: \`${importPath}\``]
            : []),
        `- **Layer**: ${item.layer} · **Category**: \`${category}\` · **Hash**: \`${contentHash}\``,
        ...(exportNames
          ? [
              "",
              `## Exports`,
              `${exportNames}${canonical.length > maxExports ? ` (+${canonical.length - maxExports} more)` : ""}`,
            ]
          : []),
        ...(primary && primary.props.length > 0 && maxProps > 0
          ? [
              "",
              `### \`${primary.name}\` Key Props`,
              "| Prop | Type | Default |",
              "| :--- | :--- | :--- |",
              ...primary.props.slice(0, maxProps).map((p) => {
                const pn = p.required ? `\`${p.name}*\`` : `\`${p.name}\``;
                const pt = `\`${formatPropTypeForApi(p.type, 44)}\``;
                const pd = p.defaultValue ? `\`${escapeMdCell(p.defaultValue)}\`` : "—";
                return `| ${pn} | ${pt} | ${pd} |`;
              }),
            ]
          : []),
        ...(includeSnippet ? ["", "## Minimal Usage", `\`\`\`${snippetLang}`, snippet, "```"] : []),
        "",
        "## Guardrails",
        `- ${guard1}`,
        `- ${guard2}`,
        "",
        "## L3 (Path E Internals Only)",
        `- **Source**: ${l3DocUrl} · **GitHub**: ${githubUrl}`,
        `- **Next**: \`tone.mjs add ${item.name}\``,
      ];
      return `${fallbackLines.join("\n").trimEnd()}\n`;
    };

    const tighteningSteps: ReadonlyArray<readonly [number, number, boolean]> = [
      [14, 10, true],
      [8, 6, true],
      [6, 4, true],
      [4, 2, true],
      [4, 0, true],
      [0, 0, true],
      [0, 0, false],
    ];
    for (const [maxExports, maxProps, includeSnippet] of tighteningSteps) {
      md = buildTightCard(maxExports, maxProps, includeSnippet);
      if (byteSize(md) <= PROGRESSIVE_DOC_BUDGETS.apiMaxBytes) {
        break;
      }
    }
  }

  return md;
}

export function progressiveDocsOutputsComplete(
  toneRegistryDir: string,
  itemSlugs: ReadonlyArray<string>
): boolean {
  const staticPaths = [
    "start.md",
    "lite.md",
    "retrieval-map.json",
    "recipes/index.md",
    "index/intents.md",
    ...PROGRESSIVE_GUIDE_SLUGS.map((s) => `guides/${s}.md`),
    ...PROGRESSIVE_STACK_SLUGS.map((s) => `stacks/${s}.md`),
    ...PROGRESSIVE_INDEX_CATEGORIES.map((s) => `index/${s}.md`),
    ...PROGRESSIVE_TOKEN_SLUGS.map((s) => `tokens/${s}.md`),
    ...PROGRESSIVE_RULE_SLUGS.map((s) => `rules/${s}.md`),
    ...PROGRESSIVE_RECIPE_SLUGS.map((s) => `recipes/${s}.md`),
  ];

  for (const rel of staticPaths) {
    if (!existsSync(join(toneRegistryDir, rel))) return false;
  }
  for (const slug of itemSlugs) {
    if (!existsSync(join(toneRegistryDir, "api", `${slug}.md`))) return false;
  }
  return true;
}

function isMarkdownFile(name: string): boolean {
  return name.endsWith(".md");
}

export function buildProgressiveDocs(opts: BuildProgressiveDocsOptions): ProgressiveRetrievalMap {
  const {
    toneRegistryDir,
    tokensCss,
    items,
    components,
    contentHash,
    version,
    origin,
    githubRepoBase,
  } = opts;

  const { light, dark } = parseTokensByMode(tokensCss);

  const specsByItem = new Map<string, ProgressiveDocComponentSpec[]>();
  for (const spec of components) {
    const list = specsByItem.get(spec.registryItem) ?? [];
    list.push(spec);
    specsByItem.set(spec.registryItem, list);
  }

  const validSlugs = new Set(items.map((i) => i.name));
  const itemsByCategory = new Map<ProgressiveIndexCategory, ProgressiveDocItemSpec[]>();
  for (const cat of PROGRESSIVE_INDEX_CATEGORIES) {
    itemsByCategory.set(cat, []);
  }
  const itemCategoryMap = new Map<string, ProgressiveIndexCategory>();
  for (const item of items) {
    const cat = classifyProgressiveIndexCategory(item, specsByItem.get(item.name) ?? []);
    itemCategoryMap.set(item.name, cat);
    itemsByCategory.get(cat)!.push(item);
  }

  const emit = (
    relPath: string,
    content: string,
    extra?: { category?: string; layer?: string }
  ): RetrievalFileEntry => {
    writeTextIfChanged(join(toneRegistryDir, relPath), content);
    return {
      path: `/r/tone/${relPath}`,
      bytes: byteSize(content),
      ...(extra?.category ? { category: extra.category } : {}),
      ...(extra?.layer ? { layer: extra.layer } : {}),
    };
  };

  // L0 Entrypoints
  const startEntry = emit("start.md", buildStartMd(origin, version));
  const liteEntry = emit("lite.md", buildLiteMd(origin, light, dark));

  // L1 Guides (7 guides: align + genui + 3-file blind review isolation + multi-agent coordination + .tone/ workdir hygiene)
  const guideEntries: RetrievalFileEntry[] = [
    emit("guides/align.md", buildAlignGuideMd(origin), { category: "guides" }),
    emit("guides/genui.md", buildGenUiGuideMd(origin), { category: "guides" }),
    emit("guides/review-dispatch.md", buildReviewDispatchGuideMd(origin), { category: "guides" }),
    emit("guides/critic.md", buildCriticGuideMd(origin), { category: "guides" }),
    emit("guides/ux-walkthrough.md", buildUxWalkthroughGuideMd(), { category: "guides" }),
    emit("guides/multi-agent.md", buildMultiAgentGuideMd(origin), { category: "guides" }),
    emit("guides/workdir.md", buildWorkdirGuideMd(), { category: "guides" }),
  ];

  // L1 Stacks
  const stackDocs = buildStacksMd(origin);
  const stackEntries: RetrievalFileEntry[] = PROGRESSIVE_STACK_SLUGS.map((slug) =>
    emit(`stacks/${slug}.md`, stackDocs[slug], { category: "stacks" })
  );

  // L1 Indexes (intents + 7 scenario categories)
  const indexEntries: RetrievalFileEntry[] = [
    emit("index/intents.md", buildIntentsMd(origin, validSlugs), { category: "intents" }),
    ...PROGRESSIVE_INDEX_CATEGORIES.map((cat) =>
      emit(`index/${cat}.md`, buildCategoryIndexMd(origin, cat, itemsByCategory.get(cat) ?? []), {
        category: cat,
      })
    ),
  ];

  // L1 Tokens
  const tokenDocs = buildTokenCards(origin, light, dark);
  const tokenEntries: RetrievalFileEntry[] = PROGRESSIVE_TOKEN_SLUGS.map((slug) =>
    emit(`tokens/${slug}.md`, tokenDocs[slug], { category: "tokens" })
  );

  // L1 Rules
  const ruleDocs = buildRuleCards(origin);
  const ruleEntries: RetrievalFileEntry[] = PROGRESSIVE_RULE_SLUGS.map((slug) =>
    emit(`rules/${slug}.md`, ruleDocs[slug], { category: "rules" })
  );

  // L1 Recipes Index + L2 Golden Recipes
  const importPathBySlug = new Map<string, string>();
  for (const item of items) {
    const resolved = resolveItemImportPath(item);
    if (resolved) importPathBySlug.set(item.name, resolved);
  }
  const recipeBundle = buildRecipesMd(origin, importPathBySlug);
  const recipesIndexEntry = emit("recipes/index.md", recipeBundle.index, { category: "recipes" });
  const recipeEntries: RetrievalFileEntry[] = PROGRESSIVE_RECIPE_SLUGS.map((slug) =>
    emit(`recipes/${slug}.md`, recipeBundle.recipes[slug], { category: "recipes" })
  );

  // L2 Slim API Cards for EVERY manifest item
  const apiMap: Record<string, RetrievalFileEntry> = {};
  let apiTotalBytes = 0;
  let apiMaxObservedBytes = 0;

  const sortedItems = [...items].sort((a, b) => a.name.localeCompare(b.name));
  for (const item of sortedItems) {
    const cat = itemCategoryMap.get(item.name) ?? "layout";
    const md = buildSlimApiCardMd(item, specsByItem.get(item.name) ?? [], cat, {
      origin,
      githubRepoBase,
      contentHash,
    });
    const entry = emit(`api/${item.name}.md`, md, { category: cat, layer: item.layer });
    apiMap[item.name] = entry;
    apiTotalBytes += entry.bytes;
    if (entry.bytes > apiMaxObservedBytes) {
      apiMaxObservedBytes = entry.bytes;
    }
  }
  pruneStaleFiles(
    join(toneRegistryDir, "guides"),
    new Set(guideEntries.map((e) => e.path.slice("/r/tone/guides/".length))),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "stacks"),
    new Set(PROGRESSIVE_STACK_SLUGS.map((s) => `${s}.md`)),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "index"),
    new Set(["intents.md", ...PROGRESSIVE_INDEX_CATEGORIES.map((c) => `${c}.md`)]),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "tokens"),
    new Set(PROGRESSIVE_TOKEN_SLUGS.map((s) => `${s}.md`)),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "rules"),
    new Set(PROGRESSIVE_RULE_SLUGS.map((s) => `${s}.md`)),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "recipes"),
    new Set(["index.md", ...PROGRESSIVE_RECIPE_SLUGS.map((s) => `${s}.md`)]),
    isMarkdownFile
  );
  pruneStaleFiles(
    join(toneRegistryDir, "api"),
    new Set(sortedItems.map((i) => `${i.name}.md`)),
    isMarkdownFile
  );

  const retrievalMap: ProgressiveRetrievalMap = {
    schemaVersion: "1.0.0",
    version,
    contentHash,
    origin,
    inspectorUrl: `${origin}/packs/tone/tone-inspector.js`,
    principlesUrl: `${origin}/r/tone/principles.json`,
    planCommand: 'tone.mjs plan "<goal>" [--stack react|vue|html] [--offline] [--json]',
    scaffoldCommand:
      'tone.mjs scaffold <archetype> [--stack react|vue|html] [--title "..."] [--out <file>] [--write] [--force] [--json]',
    systemSpecs: SYSTEM_TOPICS.map((topic) => ({
      slug: topic.slug,
      group: topic.group,
      path: `/en/guidelines/${topic.slug}`,
      titleEn: topic.titleEn,
    })),
    slices: {
      tokensIndex: "/packs/tone/tokens/index.json",
      tokenSlices: PACK_TOKEN_SLICE_IDS.map((id) => ({
        id,
        cssPath: `/packs/tone/tokens/${id}.css`,
        jsonPath: `/packs/tone/tokens/${id}.json`,
      })),
      stylesIndex: "/packs/tone/styles/index.json",
      styleSlices: PACK_STYLE_SLICE_IDS.map((id) => ({
        id,
        cssPath: `/packs/tone/styles/${id}.css`,
      })),
    },
    budgets: PROGRESSIVE_DOC_BUDGETS,
    levels: {
      L0: {
        start: startEntry,
        lite: liteEntry,
      },
      L1: {
        guides: guideEntries,
        stacks: stackEntries,
        index: indexEntries,
        tokens: tokenEntries,
        rules: ruleEntries,
        recipesIndex: recipesIndexEntry,
      },
      L2: {
        recipes: recipeEntries,
        apiBase: "/r/tone/api",
        apiCount: sortedItems.length,
        apiTotalBytes,
        apiMaxObservedBytes,
        api: apiMap,
      },
      L3: {
        docsBase: "/r/tone/docs",
        fullManifest: "/r/tone/manifest.json",
        llmsTxt: "/r/tone/llms.txt",
        fullDesignSpec: "/packs/tone/DESIGN.md",
      },
    },
  };

  writeTextIfChanged(
    join(toneRegistryDir, "retrieval-map.json"),
    `${JSON.stringify(retrievalMap)}\n`
  );

  return retrievalMap;
}
