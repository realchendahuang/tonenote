/* ==========================================================================
 * Tone UI · 100% Pure-Static 4-Level Progressive Disclosure Retrieval Builder
 *
 * Emits the complete L0 -> L1 -> L2 retrieval tree under `apps/web/public/r/tone/`
 * directly from the real built manifest, AST-extracted component specs, and
 * single-source `tokens.css` (zero hardcoded inventories, zero drift):
 *   - L0 Entrypoints: `start.md` (<= 2.5 KB), `lite.md` (<= 4.5 KB)
 *   - L1 Lightweight Cards (~1–4 KB):
 *       `guides/{align,genui,review-dispatch,critic,ux-walkthrough,workdir}.md`
 *       `stacks/{react,vue,svelte,html,docs,desktop,native}.md`
 *       `index/{intents,layout,forms,data,feedback,navigation,ai,blocks}.md`
 *       `tokens/{core,typography,elevation,motion}.md` (`core.md` < 1.5 KB)
 *       `rules/{color,typography,layout,copy,motion,a11y}.md`
 *       `recipes/index.md`
 *   - L2 Slim Pull-on-Demand Cards:
 *       `api/<slug>.md` for EVERY manifest item (AST Props + minimal usage + 2 guardrails + L3 link; strips 20–90 KB source)
 *       `recipes/{settings,dashboard,list-detail,auth,modal-form,landing}.md`
 *       `retrieval-map.json` (compact machine-readable paths, categories, byte sizes)
 * ========================================================================== */

import { existsSync } from "node:fs";
import { join } from "node:path";
import { extractCssRootAndDarkVars } from "./_shared/css.ts";
import { pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";
import { escapeMdCell } from "./_shared/markdown.ts";

export const PROGRESSIVE_DOC_BUDGETS = {
  /** STRICT <= 2.5 KB (2560 B; target <= 2400 B) */
  startMaxBytes: 2560,
  /** STRICT <= 4.5 KB (4608 B; target <= 4400 B) */
  liteMaxBytes: 4608,
  /** STRICT < 1.5 KB (1536 B; target <= 1450 B) */
  coreTokensMaxBytes: 1536,
  /** L1 guide / stack / rule / token card ceiling */
  l1CardMaxBytes: 4096,
  /** L1 intent & auto-generated scenario index card ceiling */
  l1IndexMaxBytes: 4608,
  /** L2 golden recipe ceiling */
  recipeMaxBytes: 4608,
  /** L2 slim api/<slug>.md ceiling (no full TSX source) */
  apiMaxBytes: 4096,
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
  "workdir",
] as const;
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
] as const;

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

function compactSummary(raw: string, maxLen = 78): string {
  const clean = raw
    .replace(/\s+/g, " ")
    .replace(/^Tone UI\s+/i, "")
    .trim();
  const firstSentence = clean.split(/(?<=[.。])\s+/)[0] ?? clean;
  const candidate = firstSentence.length <= maxLen ? firstSentence : clean;
  if (candidate.length <= maxLen) return candidate.replace(/\.$/, "");
  return `${candidate.slice(0, maxLen - 1).trimEnd()}…`;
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
  return `# Tone UI (${displayVer}) — L0 Start Router

> Base: \`${origin}\` · **NEVER** load \`tokens.css\` or \`docs/<slug>.md\` — pull L1/L2 cards on demand.

## 0. 6 P0 Supreme Principles (Conflict Precedence · Veto)
1. **P0-01 Occam's Razor**: Every element & concept must earn its place; remove non-essentials first.
2. **P0-02 Separation of Concerns**: One clear concern per screen; showcase vs workspace separate.
3. **P0-03 Essential First**: Real work & frequent controls above fold; silent defaults in Settings; advanced on demand.
4. **P0-04 Space & Surfaces**: Group via space/alignment; zero nested card borders; opaque panels, overlay-only \`ToneGlass\`.
5. **P0-05 Single Focus**: One primary CTA; 90% \`--tone-bg\`, 9% ink, \`<=1%\` accent; zero \`#hex\` or pastel boxes.
6. **P0-06 Clear Recognition**: Clear affordances & visible choices; zero filler subtitles/eyebrows/dummy copy; \`<Verb> <Object>\`.

## P1-07..10 Interaction & Inclusion
- \`P1-07\` conventions & single-aesthetic \`Tone*\`/\`.tone-app\` (Base UI \`render\`, no \`@radix-ui/*\`); \`P1-08\` \`<=250ms\`, no \`transition-all\`, \`--tone-ease-exit\`, tabular numerals; \`P1-09\` Undo \`ToneToast\` (no \`confirm\`), recovery errors; \`P1-10\` \`>=12px\`, \`400/500/600\`, \`.tone-focus\`, \`>=44px\`, IME \`isComposing\`, WCAG AA.

## Task Triage (1 Path)
- **Micro-edit** (named copy/count/spacing/variant): edit directly — skip 4-Phase & critic.
- **New screen**: 5-line anchor -> \`/r/tone/recipes/index.md\` + \`api/<slug>.md\` -> \`/r/tone/guides/review-dispatch.md\` (small: \`/r/tone/lite.md\`).
- **Align app**: \`/r/tone/guides/align.md\` + \`/r/tone/guides/workdir.md\`.
- **Read-only audit**: \`/r/tone/guides/review-dispatch.md\` *(no edits; never pre-read \`critic\`/\`ux-walkthrough\`)*.
- **Internals**: \`/r/tone/docs/<slug>.md\` + \`/packs/tone/DESIGN.md\`.

## L1/L2 & CLI
- **Guides/Stacks**: \`/r/tone/guides/genui.md\` · \`/r/tone/stacks/{react,vue,svelte,html,docs,desktop,native}.md\`
- **Index**: \`/r/tone/index/intents.md\` · \`/r/tone/index/{layout,forms,data,feedback,navigation,ai,blocks}.md\`
- **Tokens/Rules**: \`/r/tone/tokens/{core,typography,elevation,motion}.md\` · \`/r/tone/rules/{color,typography,layout,copy,motion,a11y}.md\`
- **API/Inspector**: \`/r/tone/api/<slug>.md\` · \`${origin}/packs/tone/tone-inspector.js\`
- **CLI**: \`curl -fsSL ${origin}/skill/install.sh | sh\` · \`tone.mjs start|scan|fix|api|audit --align|verify --motion\`
`;
}

function buildLiteMd(
  origin: string,
  light: Map<string, string>,
  dark: Map<string, string>
): string {
  const core10: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", "Page canvas"],
    ["--tone-bg-surface", "Elevated card / panel"],
    ["--tone-bg-subtle", "Recessed / nested fill"],
    ["--tone-ink", "Headings & body copy"],
    ["--tone-ink-secondary", "Nav, tabs, form labels"],
    ["--tone-ink-muted", "Timestamps & counts"],
    ["--tone-border", "Quiet hairline divider"],
    ["--tone-primary", "Primary monochrome CTA"],
    ["--tone-accent", "1% functional accent"],
    ["--tone-danger", "Destructive / error"],
  ];

  const tokenRows = core10
    .map(
      ([name, role]) =>
        `| \`${name}\` | \`${tokenVal(light, name)}\` | \`${tokenVal(dark, name)}\` | ${role} |`
    )
    .join("\n");

  return `# Tone UI — L0 Lite Floor ("The Golden 15")

> Safe menu for fast/small models: 15 components, 10 tokens, or \`.tone-app\` floor. Base: \`${origin}\`

## 0. P0 Supreme Principles (Veto Power)
1. **P0-01 Occam's Razor**: Cut any element or concept not essential to comprehension or action.
2. **P0-02 Separation of Concerns**: One clear concern per screen; keep showcase vs workspace separate.
3. **P0-03 Essential First**: Real work & frequent controls above fold; silent defaults in Settings; advanced on demand.
4. **P0-04 Space & Surfaces**: Group by space/alignment; zero nested card borders; opaque panels, overlay-only glass.
5. **P0-05 Single Focus**: One primary CTA; 90% neutral ground, 9% ink, \`<=1%\` accent; zero pastel boxes or glows.
6. **P0-06 Clear Recognition**: Clear affordances & visible choices; zero filler subtitles/eyebrows; \`<Verb> <Object>\` CTAs.

## 1. Bare-HTML CSS Floor
Load \`${origin}/packs/tone/tone.css\` + \`<div class="tone-app">\`. Bare \`h1-h4\`, \`button\`, \`input\`, \`select\`, \`textarea\`, \`table\`, \`dialog\` inherit Tone surfaces, \`400/500/600\`, \`>=12px\`, focus rings, Light/Dark, and nested-card healing.
Slots: \`.tone-page\`, \`.tone-stack\`, \`.tone-section\`, \`.tone-settings-group\`, \`.tone-settings-row\`, \`.tone-metric-grid\`, \`.tone-toolbar\`, \`.tone-empty-state\`.

## 2. The 10 Essential Tokens
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
${tokenRows}

Geometry: \`--tone-radius-md\` (\`10px\`), \`--tone-radius-lg\` (\`16px\`), \`--tone-shadow-card\`.

## 3. The Golden 15 Components
Props at \`/r/tone/api/<slug>.md\`. Never invent props or use \`@radix-ui/*\`.

1. **[\`button\`](/r/tone/api/button.md)**: \`<ToneButton variant="primary" loading={busy}>Save</ToneButton>\`
2. **[\`input\`](/r/tone/api/input.md)**: \`<ToneInput value={q} onChange={onChange} clearable />\`
3. **[\`field\`](/r/tone/api/field.md)**: \`<ToneField label="Site" required error={err}><ToneInput /></ToneField>\`
4. **[\`select\`](/r/tone/api/select.md)**: \`<ToneSelect value={role} onValueChange={setRole} options={opts} />\`
5. **[\`switch\`](/r/tone/api/switch.md)**: \`<ToneSwitch checked={on} onCheckedChange={setOn} label="Alerts" />\`
6. **[\`checkbox\`](/r/tone/api/checkbox.md)**: \`<ToneCheckbox checked={ok} onCheckedChange={setOk} label="Require SSO" />\`
7. **[\`card\`](/r/tone/api/card.md)**: \`<ToneCard><ToneCardHeader><ToneCardTitle>Billing</ToneCardTitle></ToneCardHeader><ToneCardContent>{body}</ToneCardContent></ToneCard>\`
8. **[\`badge\`](/r/tone/api/badge.md)**: \`<ToneBadge tone="success">Active</ToneBadge>\`
9. **[\`tabs\`](/r/tone/api/tabs.md)**: \`<ToneTabs items={items} value={tab} onChange={setTab} />\`
10. **[\`dialog\`](/r/tone/api/dialog.md)**: \`<ToneDialog open={open} onClose={close} title="Invite" footer={<ToneButton>Send</ToneButton>}>{form}</ToneDialog>\`
11. **[\`dropdown-menu\`](/r/tone/api/dropdown-menu.md)**: \`<ToneDropdownMenu trigger={<ToneButton variant="secondary">Actions</ToneButton>} items={items} />\`
12. **[\`table\`](/r/tone/api/table.md)**: \`<ToneTable><ToneTableHeader>...</ToneTableHeader><ToneTableBody>...</ToneTableBody></ToneTable>\`
13. **[\`kpi-card\`](/r/tone/api/kpi-card.md)**: \`<ToneKpiCard label="Net arbitrage" value="$48,390" delta="+3.17%" />\`
14. **[\`empty-state\`](/r/tone/api/empty-state.md)**: \`<ToneEmptyState title="No sites" action={<ToneButton>Add site</ToneButton>} />\`
15. **[\`toaster\`](/r/tone/api/toaster.md)**: \`<ToneToaster />\` + \`toneToast.success("Saved")\`

## 4. GenUI & Next
- **JSON (\`@tone-ui/json-render\`)**: \`${origin}/r/tone/catalog.json\` · \`/r/tone/json-render.json\`
- **Screens**: \`${origin}/r/tone/recipes/index.md\` · **Inspector**: \`${origin}/packs/tone/tone-inspector.js\`
`;
}

function buildAlignGuideMd(origin: string): string {
  return `# Tone UI — 4-Phase Anti-Laziness Alignment Protocol (Path C)

> For migrating existing apps or multi-page repos. Skip this guide for named micro-edits (Path A). Process artifacts stay in \`.tone/\` (see [workdir.md](/r/tone/guides/workdir.md)).

## Phase 1 — Foundation + Full File Inventory (Before Any Page Edit)
1. **Load Base CSS & Self-Hosted Fonts**:
   - Load \`${origin}/packs/tone/tone.css\` + \`tailwind-v4.css\`, install self-hosted fonts via \`npx shadcn@latest add ${origin}/r/tone/fonts.json\` (never hotlink \`tonenote.chendahuang.com/fonts/*\`), and add \`tone-app\` to the root element.
2. **Enumerate EVERY UI/Style File in Scope**:
   - **CLI**: run \`tone.mjs scan src/ --write-plan\` (auto-creates \`.tone/.gitignore\`) then \`tone.mjs fix src/ --write\` for mechanical Tailwind-to-Tone cleanup.
   - **Zero-shell**: write a numbered \`[ ]\` checklist of every route, layout, component, and stylesheet before editing.

## Phase 2 — Anchor Page (Prove the Standard Once)
Migrate 1 primary screen 100% end-to-end:
- Pull only slim L2 \`${origin}/r/tone/api/<slug>.md\` cards (never L3 \`docs/<slug>.md\`).
- Replace raw hand-styled \`<button>\`, \`<input>\`, \`<select>\`, \`<textarea>\`, and modal divs with \`Tone*\` components or \`.tone-*\` DOM Contract classes.
- Remove every Tailwind default palette (\`bg-white\`, \`bg-gray-*\`, \`text-slate-*\`), default radius/shadow (\`rounded-lg\`, \`shadow-sm\`), and hardcoded \`#hex\`/\`rgb()\`.
- Verify Light + Dark across Desktop and Mobile before starting batch rollout.

## Phase 3 — Scoped Batch Rollout (1–3 Files Per Turn)
Proceed strictly in order: **Shared UI -> App shell & nav -> Feature pages -> Overlays**.
- Limit each turn to **1–3 files** so attention never degrades and zero files stay half-migrated.
- Look up unknown slugs in [intents.md](/r/tone/index/intents.md); mark each file \`[x]\` only when 100% aligned.

## Phase 4 — Copy Diet, Functional Reality Check & Independent Verification
1. **Copy Diet Pass (Subtraction Only)**: Delete ALL-CAPS tracked eyebrows, \`01 ·\` prefixes, \`<p className="text-xs">\`, filler subtitles, and fake \`Acme\`/\`1,000\`/\`2h ago\` placeholders.
2. **Functional Reality Check (4 Mandatory Checks on Interactive UI)**:
   - **Save & Reload**: After "Saved/Exported", reload or reopen to verify persistence (otherwise visibly label local simulation).
   - **Toast Clearance**: Trigger \`ToneToaster\`, then click the bottom-most/corner action to ensure the toast never blocks it.
   - **Edit Pre-fill & Sync**: Open an existing record from its primary entry, verify real fields pre-fill, and confirm edits sync across list/summary/detail.
   - **Failure & Retry**: Force one submit/sync failure, verify inline error + preserved input + duplicate-free retry. *(No live browser? State \`交互未经浏览器验证\`.)*
3. **Static & Runtime Gate**:
   - Run \`tone.mjs audit src/ --align --receipt\` until \`MUST: 0\` and zero-migration files = \`0\`, plus \`tone.mjs verify <url> --review-pack --motion\` (or zero-dep \`${origin}/packs/tone/tone-inspector.js\`).
4. **Blind Review Dispatch**: Follow [review-dispatch.md](/r/tone/guides/review-dispatch.md) (unscored existing-UI alignment mode; **do not pre-read \`critic.md\`**). Confirm \`.tone/\` zero-leak checklist before finishing.
5. **Delivery (5 Items + <= 3 Next Steps)**: Summarize (1) key decisions, (2) changed files & explicit non-goals, (3) functional/motion verification status, (4) static receipt + blind review verdict (with subagent ID or \`未独立评审\`), (5) evidence paths. End with at most **3 numbered plain-language next steps** (item 1 marked \`推荐\`, stating value and rough cost/files; omit if user already specified next steps or unattended).
`;
}

function buildGenUiGuideMd(origin: string): string {
  return `# Tone UI — Constrained Generative UI (\`@tone-ui/json-render\`)

> 59-component zero-drift GenUI runtime · Base: \`${origin}\` · Catalogs: \`/r/tone/{catalog,a2ui-catalog,openui-library}.json\`

## 1. 59-Component Catalog & Compact Prompt
- **8 Groups**: \`layout\` (6), \`feedback\` (10), \`input\` (9), \`navigation\` (3), \`data\` (6), \`charts\` (11), \`overlay\` (4), \`ai\` (9).
- **Compact Prompt**: \`catalog.prompt({ includeGroups, includeComponents })\` outputs single-line TS signatures with feature-gated pruning; \`toneCoreCatalog\` (26 core components) fits in ~2.2K tokens.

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
- \`json-render-core.json\` — Core runtime, 59 catalog/registry, renderer, chat/HITL, WebMCP (\`@/lib/tone-json-render/{core,renderer,chat,webmcp}\`)
- \`json-render-openui.json\` — OpenUI + AG-UI bridges, \`zod\` only (\`@/lib/tone-json-render/{openui,ag-ui}\`)
- \`json-render-protocols.json\` — Google A2UI 1.0 + AG-UI SSE (\`@/lib/tone-json-render/{a2ui,ag-ui}\`)
- \`json-render-channels.json\` — 8 IM/Email compilers, zero React deps (\`@/lib/tone-json-render/channels\`)
- \`json-render-devtools.json\` — Offline \`ToneGenUIDevtools\` (\`@/lib/tone-json-render/devtools\`)

## 5. Multi-Protocol, Channels & Cross-Platform
- **OpenUI (4-Layer Zero Hard Dep)**: \`createToneOpenUILibrary\` DI factory (React 59 + Vue 38+ with real \`.ref\` slot unions) + zero-prompt-change \`fromOpenUIParseResult\` + \`examples/openui-tone-ui/\`.
- **AG-UI & A2UI 1.0**: Zero-dep \`createToneAgUiAdapter\` (SSE + \`STATE_DELTA\` + \`argsEmittedSoFar\` dedup) and bidirectional multi-surface \`createToneA2UIAdapter\`.
- **8 IM/Email Channels & Native**: Feishu 2.0, DingTalk, WeCom, Slack, Discord V2, Teams 1.5, Telegram (64B codec), Radix Sand Email; plus \`@tone-ui/vue/genui\`, Vanilla \`mountToneSpec\`, and 59-comp \`packages/native-{swift,kotlin,miniprogram}/\`.
`;
}

function buildReviewDispatchGuideMd(origin: string): string {
  return `# Tone UI — Blind Review & UX Dispatch (Author-Only)

> **Role Isolation (\`MUST\`)**: Author reads **this file only**. **NEVER** pre-read [critic.md](/r/tone/guides/critic.md) or [ux-walkthrough.md](/r/tone/guides/ux-walkthrough.md) — those manuals belong strictly to isolated subagents.

## 1. Dispatch Matrix
| Scope | Visual Blind Review | UX Walkthrough |
| :--- | :--- | :--- |
| **New screen / redesign (Path B)** | Isolated reviewer, **New/Redesign Scored** (1–10 + vetoes + 8-item gate) | Parallel if core interactive flows exist |
| **Existing alignment (Path C)** | Isolated reviewer, **Existing-UI Unscored** (respects locked brand) | Optional if workflows changed |
| **Read-only audit (Path D)** | Scored or unscored per user request; deliver & **STOP (zero edits)** | Only if requested |
| **Micro-edit (Path A) / static** | **Skip** — eyeball target + neighbors | **Skip** |

## 2. Handoff Manifest (Give vs. Strictly Withhold)
- **Visual Critic — MUST Give**: Current Light + Dark screenshots (prefer \`tone.mjs verify --review-pack\` WebP \`<=1600px\` with viewport labels), \`tone.mjs audit\` / \`${origin}/packs/tone/tone-inspector.js\` summary (with exception notes), original user task, hard constraints, and 1-line anchor goal.
- **Visual Critic — MUST NOT Give**: **Source code, self-justification/defense prose, or prior review scores.**
- **UX Walkthrough — MUST Give**: Live runnable URL, primary viewport, required test credentials/fixtures, and safety bounds.
- **UX Walkthrough — MUST NOT Give**: **Source code, raw \`TASK.md\`, user scenarios, expected click paths, design rationale, or known bug lists.**

## 3. Dispatch Prompt Templates
- **Visual**: \`Read ${origin}/r/tone/guides/critic.md (or cached critic.md). Run [New/Redesign Scored | Existing-UI Unscored] review on the attached screenshots and static summary. Do not edit files; do not demand exhaustive page × language × state matrices when current evidence suffices.\`
- **UX**: \`Read ${origin}/r/tone/guides/ux-walkthrough.md. Understand the product purely from the live page, pick one core task yourself, execute it end-to-end, and report <= 3 usability blockers.\`

## 4. Isolation Proof & Honest Degradation (\`MUST\`)
- Record the **isolated executor ID** (subagent/session ID or run dir + evidence paths) in delivery notes.
- **No isolated executor ID -> MUST state \`未独立评审\` / \`未完成独立 UX 走查\`** (never claim Independent Critic via self-review).
- **No vision access** -> state \`未验证实际视觉\` and **forbid visual scores**.
- **No live browser** -> downgrade UX to \`静态 UX 走查\` and **never claim flows passed**.

## 5. Feedback Processing & Anti-Loop Clauses
- **First item is \`重做：…\`**: Return to the 5-line anchor and rebuild the flagged block's skeleton instead of micro-patching.
- **Preservation Contract**: Fix defects by impact while preserving every \`保留：…\` choice so edits never flatten strong hierarchy.
- **UX Triage**: Split findings into reproducible product bugs vs. fixture/tool limits vs. guesses; never rebut observed friction with design intent.
- **Incremental Evidence & Refuse Screenshot Creep**: Re-shoot only changed regions/states and note reused shots; **reject** reviewer requests for wider matrices that cite no missing judgment evidence.
- **Stop Infinite Loops**: If feedback oscillates with no visible gain, keep the strongest version, log trade-offs, and stop. After UX fixes, author runs the 4-item functional reality check directly (no mandatory second UX round).
`;
}

function buildCriticGuideMd(origin: string): string {
  return `# Tone UI — Independent Critic Manual (Reviewer-Only)

> **REVIEWER-ONLY (\`Generator != Critic\`)**: Author **MUST NOT** pre-read this file. **Report only — never edit files.** Separate visible defects from taste; if clean, say so.

## 0. Read Intent & P0 Precedence
State in 1 sentence who the screen serves and its main job (never judge a workspace like a landing page). **P0 Precedence**: \`P0-01..P0-06\` veto any decoration, filler copy, or extra chrome.

## 1. Hard Vetoes (BEFORE Scoring & 8-Item Gate)
If **ANY** holds, list as Defect #1, append \`不可发布\`, cap score \`<= 7\` (\`MUST: 0\` cannot override):
1. **Unreadable Text**: Real copy blurred, clipped, overlapped, or low-contrast (esp. Dark).
2. **3-Second Thumbnail**: Shrink hero to \`480px\` (\`180px\` mobile) 3s + text-masked 3s — focal subject or primary action unclear. *(Workspaces: surface order & anomaly focus.)*
3. **Skin-Swap**: Swapping product name leaves hero equally valid.
4. **Fake / Placeholder**: Leftover \`Acme\`, \`Lorem\`, \`示例标题\`, placeholders, or fake saves.
5. **P0 Filler / Chrome / Concept Mixing (\`P0-01..06\`)**: Explanatory subtitles/filler under clear titles/controls, unrelated concerns crammed into one screen, nested bordered cards (\`outer -> inner -> icon box + pill\`), or welcome slogans / auto-inferred default banners (timezone, currency) pushing real work off the first screen.

## 2. 8-Item Binary Rubric (YES / NO)
| # | Gate | Binary Check |
| :--- | :--- | :--- |
| **1** | **Tokens & 90/9/1** | \`--tone-bg\`/\`--tone-bg-surface\`/\`--tone-ink\`, 1 CTA (\`P0-05\`), \`<=1%\` accent, zero Tailwind palettes/\`#hex\`? |
| **2** | **Typography** | Tone sans/CJK active, \`>=12px\`, \`400/500/600\` only, \`font-sans tone-tabular\` UI numbers, zero serif? |
| **3** | **P0 Copy & Defaults** | Zero filler subtitles, repetition, ALL-CAPS eyebrows/\`01 ·\`, or auto-default banners (\`P0-03/06\`)? |
| **4** | **Components** | Uses \`Tone*\`, \`.tone-*\` contracts, or \`.tone-app\` floor rather than raw HTML (\`P1-07\`)? |
| **5** | **Space & Focus** | One concern per screen (\`P0-02\`), first work row above fold (\`P0-03\`), zero nested cards (\`P0-04\`), overlay-only glass? |
| **6** | **Contrast** | WCAG AA (\`>=4.5:1\`, controls \`>=3:1\`), zero \`opacity-*\` haze, \`--tone-ink-on-accent\` on fills (\`P1-10\`)? |
| **7** | **Motion/A11y** | \`.tone-focus\`, zero \`transition-all\`, width-locked loading, IME \`isComposing\`, \`>=44px\` taps, faster exits (\`P1-08/10\`)? |
| **8** | **Proof** | Zero unmigrated files; Light/Dark proof via \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit/verify\`? |

## 3. Beyond-Machine Craft
- **Occam's Razor (\`P0-01\`)**: Ask what element or concept to remove before adding borders, badges, or copy.
- **Separation of Concerns (\`P0-02\`)**: Split unrelated concepts onto dedicated views rather than cramming them into one page.
- **Essential First, Advanced on Demand (\`P0-03\`)**: First data row above fold; conditional/advanced fields revealed on demand.
- **Forgiving Recovery (\`P1-09\`)**: Prefer Undo for reversible actions; explain consequences clearly for destructive ones; never leave dead-end errors. Static shots only -> \`未验证动效\`.

## 4. Modes & Output Format
- **Mode A (New/Redesign · 1–10)**: Task/data integrity outranks polish. \`9–10\`: benchmark; \`8\`: crisp; \`7\`: 1 blocker; \`5–6\`: template/broken (**start with \`重做：<block + reason>\`**); \`1–4\`: blocked. Add \`离下一档还差什么\`.
- **Mode B (Alignment / Any-Stack · Unscored)**: Respect locked brand/stack; top 3 subtraction/clarity fixes; **never score or rebrand**.
- **Output** (max 5 defects, plain words):
  1. \`意图：<1 sentence: audience & core job>\`.
  2. Top 3–5: \`[N] 位置：事实 → 用户代价 → 目标（原则）\` (or \`重做：…\` first).
  3. \`值得追问：\` 1–2 questions *(Mode B / Path D)*.
  4. \`10 分钟实验：\` 1 small testable change.
  5. \`保留：<1–2 strong choices edits must not flatten>\`.
  6. \`VERDICT: PASS | FAIL\` + 8-line \`1. YES/NO\` + (Mode A) \`Score: X/10\` (or \`不可发布\`).
`;
}

function buildUxWalkthroughGuideMd(): string {
  return `# Tone UI — Lightweight Black-Box UX Walkthrough (UX Subagent Only)

> **UX SUBAGENT ONLY**: The author session **MUST NOT** pre-read this file. Observe and operate the live page (or interactive prototype) strictly as a first-time user. **NEVER** inspect source code, DevTools, raw \`TASK.md\`, or design rationale. If no runnable browser is available, immediately downgrade and label the report \`静态 UX 走查\` without claiming any flow passed.

## 1. Four-Step Walkthrough Protocol
1. **Blind Product Comprehension**: Before clicking around, look at the visible screen and state in your own words:
   - What product this appears to be,
   - Who would use it,
   - What primary job they most likely came here to finish.
   *(Do not wait for scripted tasks, and do not mechanically test every menu link as a checklist.)*
2. **Self-Selected Core Path**: Pick the single most important user task visible on screen and walk it from the real entry point to an observable outcome. For each step log: \`Saw -> Why I acted -> What actually happened\`. Act naturally on current understanding — neither act artificially lost nor rationalize away confusing UI.
3. **Friction & Feedback Logging**: Tag every real obstacle using three exact categories:
   - **卡住 (Blocked)**: Cannot proceed or dead-end state.
   - **走错 (Misled)**: Action outcome contradicts expectation and forces backtracking.
   - **犹豫 (Hesitated)**: Had to pause, guess, or compare ambiguous labels/controls.
   Check whether loading, completion, and failure states are clearly communicated near the action without blocking subsequent controls.
4. **High-Impact Cap (Max 3 Issues)**: Report at most **3** blockers that meaningfully impair the main task. Separate every item strictly into:
   - **Observed fact**: location, action, actual result, and screenshot/state evidence.
   - **Likely cause**: concise hypothesis.
   - **Target outcome**: observable behavior once fixed.
   *(If unsure whether an issue is a product defect or test-environment/fixture limit, mark \`待复现\` instead of asserting a bug.)*

## 2. Required Output & Boundaries
- **Output Order**: (1) Product comprehension; (2) Self-selected task, outcome (\`Completed | Partial | Failed\`), and step trace; (3) Up to 3 structured blockers; (4) Unverified areas (e.g. mobile touch, sound, haptics, offline recovery).
- **Hard Boundaries**: Do **not** assign aesthetic scores, do **not** infer human efficiency from agent timing, and do **not** claim findings represent real-user success rates or satisfaction.
`;
}

function buildWorkdirGuideMd(): string {
  return `# Tone UI — \`.tone/\` Process Workspace & Zero-Leak Hygiene

> Keep temporary process artifacts strictly separated from production deliverables. \`.tone/\` is a local working directory — never a deliverable folder or an alternate design spec.

## 1. Priority & Directory Rules
- **Respect Host Conventions**: User-specified \`--out\` paths and existing project scratch conventions (e.g. \`_work/\`) take precedence. Do **not** pre-create \`.tone/\` for Path A micro-edits or direct code edits that emit no process files.
- **Conflict & Symlink Safety**: If \`.tone\` already exists as a regular file or a symlink pointing elsewhere, **abort writing immediately** and report the conflict to the user — never overwrite or follow foreign symlinks.
- **Auto-Isolated Internal \`.gitignore\`**: When \`.tone/\` is created (by \`tone.mjs scan --write-plan\`, \`verify\`, or \`compare\`), automatically write \`.tone/.gitignore\` if missing:
  \`\`\`gitignore
  *
  !.gitignore
  \`\`\`
  - **NEVER** modify the repository's root \`.gitignore\`.
  - If \`.tone/.gitignore\` already exists with custom rules, keep it untouched and warn that process files may appear in \`git status\`.
- **Create Subdirectories Only On Demand** (zero empty placeholder dirs):
  - \`.tone/alignment.json\` — batched file inventory & alignment plan
  - \`.tone/verify/\` — Light/Dark screenshots, \`--review-pack\` WebPs, \`report.json\`
  - \`.tone/review/\` — isolated blind-review & UX-walkthrough logs
  - \`.tone/compare/\` — offline single-file Tone comparator HTML
- **Secrets & History Hygiene**: Never write API keys, tokens, cookies, or unredacted user PII into \`.tone/\`. Never auto-delete prior task records without user approval.

## 2. Pre-Delivery Zero-Leak Verification (5 Mandatory Checks)
Run before declaring any Path B / C task done (do not rely solely on exit code 0):
1. **\`git diff\`**: Contains only production code, requested docs, and intentional project updates.
2. **\`git status\`**: Contains zero untracked screenshots, logs, or temp JSON leaking outside \`.tone/\` (\`.tone/.gitignore\` itself is safe to keep).
3. **Zero \`.tone/\` Code Imports**: Production source, CSS, HTML, and build configs contain **zero** references to \`.tone/\`.
4. **Clean Repo Root**: No stray screenshots, diff sheets, or cache files dropped in the repository root.
5. **Clear Delivery Split**: Delivery summary lists formal changed files separately from \`.tone/\` evidence paths.
`;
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

    vue: `# Tone UI — Vue 3 / Nuxt Stack Setup (Core Tier · 37 SFCs)

> Pure Web Core (**\`tone.css\` + \`tailwind-v4.css\` + \`@tonenote/core\`**) + **37 zero-dependency Vue 3 SFC adapters** + **\`@tone-ui/sdk\` Vue adapter** + **Vue GenUI** + **Nuxt OG Image (Takumi)**.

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
- **Core Items**: \`/r/tone-vue/base.json\`, \`/r/tone-vue/composables.json\`, \`/r/tone-vue/sdk.json\`, \`/r/tone-vue/genui.json\`, \`/r/tone-vue/og-image.json\`, plus 37 SFCs (\`button.json\`, \`dialog.json\`, etc.).
- **Vue GenUI & OpenUI**: Use \`@tone-ui/vue/genui\` (37 SFCs) or zero-hard-dep DI into \`@openuidev/vue-lang\` via \`createToneOpenUILibrary\` (guide: \`${origin}/r/tone/guides/genui.md\`).
\`\`\`bash
npx shadcn-vue@latest add ${origin}/r/tone-vue/base.json ${origin}/r/tone-vue/composables.json ${origin}/r/tone-vue/button.json
\`\`\`

## 3. Nuxt OG Image (Takumi) & CJK Fonts
Install the official Radix Sand (Dark & Light) Takumi card template:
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
        <label for="site">Microgrid site</label>
        <input id="site" value="Alder Grid · Qinghai B3" />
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

## 3. Live Visual Audit
Paste or load \`${origin}/packs/tone/tone-inspector.js\` to inspect contrast, typography, borders, and Light/Dark parity live in DevTools.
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
- **Overlay Glass Only**: Restrict \`.tone-glass-floating\` / \`.tone-glass-bar\` to floating toolbars or command palettes — never blur full side-panel surfaces.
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
- Maintain Radix Sand Light (\`#fafaf9\` / \`#ffffff\`) & Dark (\`#111110\` / \`#191918\`) luminance separation and \`>= 4.5:1\` WCAG AA contrast.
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
  { zh: "按钮 / 拆分按钮", en: "Button / CTA", slugs: ["button", "split-button"] },
  { zh: "复制 / 滑动确认", en: "Copy / slide confirm", slugs: ["copy-button", "slide-to-confirm"] },
  { zh: "输入框 / 文本域", en: "Input / textarea", slugs: ["input", "textarea"] },
  { zh: "表单字段 / 校验", en: "Field / form", slugs: ["field", "form"] },
  { zh: "下拉 / 搜索多选", en: "Select / combobox", slugs: ["select", "combobox"] },
  {
    zh: "开关 / 勾选 / 单选",
    en: "Switch / check / radio",
    slugs: ["switch", "checkbox", "radio-group"],
  },
  {
    zh: "滑块 / 数字 / OTP",
    en: "Slider / number / OTP",
    slugs: ["slider", "number-field", "otp-input"],
  },
  { zh: "日期 / 范围选择", en: "Date / range picker", slugs: ["date-picker", "date-range-picker"] },
  { zh: "文件上传 / 筛选", en: "Dropzone / filter", slugs: ["file-dropzone", "filter-bar"] },
  { zh: "行内编辑 / 富文本", en: "Inline / rich text", slugs: ["inline-edit", "rich-text-editor"] },
  { zh: "应用框架 / 页头", en: "App shell / header", slugs: ["app-shell", "page-header"] },
  { zh: "设置分组 / 卡片", en: "Settings / card", slugs: ["settings-section", "card"] },
  { zh: "浮层玻璃 / 悬浮坞", en: "Overlay glass / dock", slugs: ["glass", "floating-dock"] },
  { zh: "表格 / 数据大表", en: "Table / data table", slugs: ["table", "data-table"] },
  { zh: "KPI 指标 / 详情表", en: "KPI / descriptions", slugs: ["kpi-card", "descriptions"] },
  { zh: "头像 / 代码 / 键帽", en: "Avatar / code / kbd", slugs: ["avatar", "code-block", "kbd"] },
  { zh: "图表（柱/折/环）", en: "Charts", slugs: ["chart-card", "bar-chart", "donut-chart"] },
  { zh: "标签页 / 分段", en: "Tabs / segmented", slugs: ["tabs", "segmented-control"] },
  { zh: "侧边栏 / 面包屑", en: "Sidebar / crumb", slugs: ["sidebar-nav", "breadcrumb"] },
  { zh: "菜单 / ⌘K 面板", en: "Menu / ⌘K palette", slugs: ["dropdown-menu", "command-dialog"] },
  { zh: "折叠 / 树形目录", en: "Accordion / tree", slugs: ["accordion", "tree-view"] },
  {
    zh: "弹窗 / 确认 / 抽屉",
    en: "Dialog / confirm / sheet",
    slugs: ["dialog", "confirm-dialog", "sheet"],
  },
  {
    zh: "气泡 / 提示 / Toast",
    en: "Popover / tip / toast",
    slugs: ["popover", "tooltip", "toaster"],
  },
  {
    zh: "徽标 / 提示 / 空态",
    en: "Badge / callout / empty",
    slugs: ["badge", "callout", "empty-state"],
  },
  {
    zh: "进度 / 骨架 / 加载",
    en: "Progress / skeleton",
    slugs: ["progress", "skeleton", "spinner"],
  },
  { zh: "AI 输入 / 对话流", en: "Prompt / chat", slugs: ["prompt-composer", "chat-thread"] },
  {
    zh: "思考 / 审批 / Diff",
    en: "Reasoning / approval",
    slugs: ["reasoning-panel", "approval-card"],
  },
  { zh: "看板 / 主从详情", en: "Kanban / detail", slugs: ["kanban-board", "master-detail"] },
  {
    zh: "整页区块",
    en: "Full page blocks",
    slugs: ["analytics-dashboard-block", "settings-workspace-block"],
  },
  { zh: "移动端导航", en: "Mobile header / tabs", slugs: ["mobile-header", "bottom-tab-bar"] },
];

function buildIntentsMd(origin: string, validSlugs: ReadonlySet<string>): string {
  const lines: string[] = [
    "# Tone UI — Intent → Component Router (ZH / EN)",
    "",
    `> Never guess names. Base: \`${origin}\``,
    "",
    "| 中文 | English | L2 API (`/r/tone/api/<slug>.md`) |",
    "| :--- | :--- | :--- |",
  ];

  for (const row of INTENT_ROWS) {
    const valid = row.slugs.filter((s) => validSlugs.has(s));
    if (valid.length === 0) continue;
    const links = valid.map((s) => `[${s}](/r/tone/api/${s}.md)`).join(" · ");
    lines.push(`| ${row.zh} | ${row.en} | ${links} |`);
  }

  lines.push(
    "",
    "Full categories: `/r/tone/index/{layout,forms,data,feedback,navigation,ai,blocks}.md`"
  );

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
    const purpose = compactSummary(item.description, 42);
    lines.push(`- [${item.name}](api/${item.name}.md) — ${purpose}`);
  }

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

> Load these 15 tokens first; never dump 170 KB \`tokens.css\` into context.

| Token | Light | Dark | Use |
| :--- | :--- | :--- | :--- |
${coreRows}

Shadow: \`--tone-shadow-card\`, \`--tone-shadow-focus\`. Never pair \`--tone-ink-on-primary\` with colored fills.
More: \`/r/tone/tokens/{typography,elevation,motion}.md\`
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

## Radii & Concentric Geometry
| Token | Value | Notes |
| :--- | :--- | :--- |
${radiusTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | ${t === "--tone-corner-shape" ? "Apple G² squircle on rects" : t === "--tone-radius-pill" ? "Keep corner-shape: round" : "Concentric ladder"} |`).join("\n")}

## Shadows & Specular Catchlights
| Token | Light | Dark |
| :--- | :--- | :--- |
${shadowTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | \`${tokenVal(dark, t, "Same")}\` |`).join("\n")}

## Z-Index Ladder (Never \`z-[999]\` / \`z-[9999]\`)
${zTokens.map((t) => `\`${t}: ${tokenVal(light, t)}\``).join(" · ")}

## Overlay-Only Glass Tiers
Reserve \`ToneGlass\` strictly for overlays: \`bar\` (sticky chrome bar) and \`floating\` (dialog/popover/menu/dock); horizontal switchers & pagination use \`.tone-glass-pill-active\`. Auto-degrades to solid under \`data-tone-surface="solid"\` and \`prefers-reduced-transparency\`.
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
- **90% Neutral Ground**: \`--tone-bg\` canvas lifts \`--tone-bg-surface\` cards (\`#fafaf9\`/\`#ffffff\` Light; \`#111110\`/\`#191918\` Dark with monotonic dark elevation).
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
- **CJK Widow Prevention**: \`text-wrap: pretty/balance\` mitigates but does not eliminate Chinese orphan characters. Wrap numbers + units (\`37 ms\`, \`38 秒\`, \`418.6 MWh\`) and indivisible short Chinese terms (\`不会\`, \`已保存\`, \`未通过\`) in \`whitespace-nowrap\`; shape short headlines, empty states, and dialog copy by semantic clauses so 1–2 trailing orphan chars or split two-char words never occur; keep multiline Chinese headings at \`1.2–1.35\` leading.
- Self-host fonts via \`/r/tone/fonts.json\` (or GitHub \`fonts-v1\` tarballs) — **NEVER** hotlink \`tonenote.chendahuang.com/fonts/*\`, and never use serif/Songti UI or \`Cal Sans\`.
`,

    layout: `# Tone UI Rules — Layout, Geometry, Glass & Above-the-Fold Discipline

> P0 Axioms: \`P0-01\` Occam's Razor · \`P0-02\` Separation of Concerns · \`P0-03\` Essential First, Advanced on Demand · \`P0-04\` Space Over Chrome & Honest Surfaces · \`P0-05\` Single Focus. Rules: \`TONE-007\`, \`TONE-018\`, \`TONE-020\`–\`TONE-024\`. Token values at \`${origin}/r/tone/tokens/elevation.md\`.

## Separation of Concerns & Above-the-Fold Task Discipline (\`P0-02\` · \`P0-03\` · \`P0-05\`)
- **Product Workspaces (Tools / Admin / Lists)**: Give each view one clear concern and put the first row of real content directly above the fold (\`1440×900\`). Compress title, scope, status, and global filters into a compact header bar; **never** burn first-screen space on welcome banners, marketing slogans, or unrelated billing/admin panels. Keep showcase and daily workspace separate; show each metric once; keep **one primary CTA per view** and demote secondary actions.
- **Brand / Persuasion Pages**: Pick the hero skeleton before writing copy (avoid reflexive 50/50 left-text / right-box splits); keep title, real product slice (\`input -> artifact\`), and single primary CTA interlocked above the fold.

## Space Over Nested Borders (\`P0-01\` · \`P0-04\` \`MUST NOT\` Wireframe Nesting)
- Every container, icon box, badge, and divider must earn its place — delete anything removable without hurting comprehension or action.
- Separate sections with proximity, whitespace, typographic weight, and soft tonal fills (\`--tone-bg-subtle\` vs \`--tone-bg-surface\`).
- **NEVER** stack \`background -> outer card -> inner card -> icon box + pill\` nested bordered chrome. Inside \`.tone-app\`, nested \`.tone-card .tone-card\` auto-heals to borderless \`--tone-bg-subtle\`.

## Silent Defaults & On-Demand Disclosure (\`P0-03\`)
- Auto-inferred routine defaults (timezone, currency, locale, standard environment prefs) **MUST** apply silently and live in Settings — never take a hint banner or collapsed card row in primary onboarding or main workflows.
- Conditional fields and advanced controls stay neatly folded until triggered (\`ToneCollapse\`, \`ToneSheet\`, detail pane, or mode selection).

## Concentric Apple G² Squircle Geometry & Overlay-Only Glass (\`P0-04\`)
- Rectangular cards (\`16px\` \`--tone-radius-lg\`), inputs (\`10px\` \`--tone-radius-md\`), and overlays (\`22px\` \`--tone-radius-xl\`) use \`--tone-corner-shape: superellipse(1.75)\`; nested radii obey \`R_inner = max(2px, R_outer - pad)\`; pills/avatars stay true \`round\`.
- Keep layout cards, sidebars, tables, and forms opaque neutral (\`--tone-bg-surface\`); reserve 3-primitive \`ToneGlass\` strictly for overlays (\`.tone-glass-bar\`, \`.tone-glass-floating\`, \`.tone-glass-pill-active\`).

## Density, Z-Index, Scrollbars & CSS Floor
- At most one \`[data-tone-density="compact"|"default"|"spacious"]\` per view; use \`--tone-z-base..tooltip\` (\`0..80\`, never \`z-[9999]\`).
- Hide navigation rail scrollbars with \`.tone-no-scrollbar\`; style content scroll wells with \`.tone-scrollbar\` or \`<ToneScrollArea>\`.
- For rapid floor alignment, wrap root in \`.tone-app\` with \`.tone-page\`, \`.tone-stack\`, \`.tone-settings-group\`, \`.tone-metric-grid\`.
`,

    copy: `# Tone UI Rules — Copy Diet, Adjective Translation & Realistic Data

> P0 Axioms: \`P0-01\` Occam's Razor · \`P0-03\` Essential First, Advanced on Demand · \`P0-06\` Recognition Over Recall & Clear Copy. Rules: \`TONE-009\`, \`TONE-013\`. Run a dedicated subtraction pass after building every screen.

## 1. Clear Copy & Occam's Razor (\`P0-01\` · \`P0-03\` · \`P0-06\` \`MUST NOT\`)
- **Self-Explanatory Means Zero Subtitle**: When a heading or control is already clear, emit **zero subtitles, zero explanatory sentences, and zero synonymous repetition** (e.g. if the title says "Workspace mode", never add a "Mode" label or *"Choose how you work and give it a name…"*). Keep helper copy strictly for real constraints, risks, or irreversible effects.
- **Delete AI-Slop Chrome**: **NEVER** stack ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`, \`01 · OVERVIEW\`), \`<p className="text-xs">\`, filler subtitles (*"Manage your workspace preferences here"*, *"在这里管理您的…"*), or informational rows announcing auto-inferred defaults (timezone, currency).
- **Actions & Errors**: Use concrete \`<Verb> <Object>\` (\`Save changes\`, \`Delete site\`, \`保存变更\`) — never vague \`OK\`/\`Submit\`. Errors state **what happened + why + how to fix**. Empty states pair 1 factual line + 1 primary action. Format numbers via \`formatToneNumber\` (\`−\`, \`—\`).

## 2. Ambiguous Adjective Translation (\`MUST\`)
Never justify a design choice with vague adjectives — translate to observable Tone decisions or delete from rationale:
| Vague Term | Concrete Tone UI Decision |
| :--- | :--- |
| **高级 / Premium** | Radix Sand luminance ladder (\`--tone-bg\` -> \`--tone-bg-surface\` + \`--tone-shadow-card\` / Dark \`--tone-specular-top\`), \`400/500/600\` weights, \`90/9/1\` space |
| **简洁 / Clean** | Lock 1 \`[data-tone-density]\` tier and list the exact panels, eyebrows, badges, or duplicate fields deleted |
| **精致 / Refined** | 2–3 shared vertical anchor lines, concentric Apple G² radii, \`1.5px\` optical icon alignment, widow-free CJK line breaks |
| **克制 / Restrained** | \`90/9/1\` budget (\`<=1%\` accent), zero pastel status boxes/dots, UI motion \`<=250ms\` |
| **丝滑 / Smooth** | Name exact transition (\`sibling 180ms/0px\`, \`forward 180ms/14px\`, \`ToneCollapse\`, \`90ms/230ms\` press) — never generic \`transition\` |
| **科技感 / AI** | De-Purpled Engineering Calm: monochrome Radix Sand + \`Cpu\`/\`Terminal\` \`1.5px\` icons + inspectable traces & \`ToneApprovalCard\` |

## 3. Realistic Data & Single Coherent Scenario (\`P0-06\` · \`P1-09\`)
- **Ban**: round dummies (\`1,000\`, \`+10%\`, \`$50,000\`), clichés (\`Acme\`, \`Lorem\`, \`张三/李四\`, \`name@company.com\`), uniform \`2h ago\` timestamps, generic \`Learn more\`, or self-referential UI-library demos.
- **Prefer**: non-round metrics (\`1,482\`, \`+1.83%\`, \`37 ms\`), mixed timestamps (\`Just now\`, \`Yesterday 16:42\`, \`Nov 28\`), short + long names to stress truncation, and one coherent fictional universe across the page (reference: \`Alder Grid\` / \`桤木电网\`, \`aldergrid.org\`).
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

> Full WAI-ARIA parity, CJK IME safety, touch ergonomics, and 5-layer media query resilience.

## Focus & Keyboard (\`MUST\`)
- Keep double-ring \`:focus-visible\` (\`.tone-focus\` / \`--tone-shadow-focus\`) — **NEVER** strip \`outline-none\` without visible focus recovery.
- Support predictable keyboard maps: \`Enter\`/\`Space\`, layered \`Esc\`, \`Arrow\` roving focus, \`Home\`/\`End\`, \`⌘K\`.
- **CJK IME Safety**: Guard \`e.nativeEvent.isComposing\` on every Enter-to-submit input or prompt composer so composing Chinese/Japanese never fires prematurely.

## Touch, Mobile & Contrast
- Coarse pointer touch targets \`>= 44×44px\` via \`.tone-touch-target\`.
- Secondary hover-only actions **MUST** use \`.tone-hover-reveal\` so touch devices can reach them.
- Keep \`16px\` mobile input font floor (\`text-[16px] sm:text-[14px]\`) to prevent iOS Safari auto-zoom.
- Meet WCAG AA text contrast (\`>= 4.5:1\`) and WCAG 1.4.11 non-text control borders (\`>= 3.0:1\` via \`--tone-border-control\`).

## 5-Layer Media & RTL Resilience
- Honor \`prefers-reduced-motion\`, \`prefers-reduced-transparency\`, \`prefers-contrast: more\`, \`forced-colors: active\`, and \`@media print\`.
- Prefer CSS logical properties (\`ps-\`/\`pe-\`/\`ms-\`/\`me-\`) and \`.tone-rtl-flip\` for directional icons under \`dir="rtl"\`.
`,
  };
}

function buildRecipesMd(
  origin: string,
  importPathBySlug: ReadonlyMap<string, string>
): {
  index: string;
  recipes: Record<(typeof PROGRESSIVE_RECIPE_SLUGS)[number], string>;
} {
  const imp = (slug: string): string =>
    importPathBySlug.get(slug) ??
    (slug === "page-header" ||
    slug === "settings-section" ||
    slug === "app-shell" ||
    slug === "empty-state"
      ? `@/components/tone/${slug}`
      : `@/components/ui/${slug}`);

  const index = `# Tone UI — Golden Copy-Paste Recipes (6 Official Screens)

> Copy a complete screen below and swap only copy and data. Zero AI slop, zero compliance errors. Base: \`${origin}\`

| Recipe | Screen Archetype | Core Components Used |
| :--- | :--- | :--- |
| [\`settings\`](/r/tone/recipes/settings.md) | Account / workspace settings | \`TonePageHeader\`, \`ToneSettingsSection\`, \`ToneField\`, \`ToneInput\`, \`ToneSelect\`, \`ToneSwitch\`, \`ToneButton\` |
| [\`dashboard\`](/r/tone/recipes/dashboard.md) | Analytics KPI + data table | \`TonePageHeader\`, \`ToneTabs\`, \`ToneKpiCard\`, \`ToneDataTable\`, \`ToneBadge\`, \`ToneButton\` |
| [\`list-detail\`](/r/tone/recipes/list-detail.md) | Master-detail split workspace | \`ToneAppShell\`, \`ToneSidebarNav\`, \`ToneInput\`, \`ToneCard\`, \`ToneDescriptions\`, \`ToneEmptyState\` |
| [\`auth\`](/r/tone/recipes/auth.md) | Sign-in / workspace auth | \`ToneCard\`, \`ToneField\`, \`ToneInput\`, \`ToneCheckbox\`, \`ToneButton\`, \`ToneSeparator\` |
| [\`modal-form\`](/r/tone/recipes/modal-form.md) | Dialog create + destructive confirm | \`ToneDialog\`, \`ToneConfirmDialog\`, \`ToneField\`, \`ToneInput\`, \`ToneSelect\`, \`ToneTextarea\`, \`ToneButton\` |
| [\`landing\`](/r/tone/recipes/landing.md) | Calm editorial hero + features | \`ToneButton\`, \`ToneCard\`, \`ToneBadge\`, \`ToneSeparator\` |

Zero-JSX / plain HTML alternative: load \`${origin}/packs/tone/tone.css\` + \`.tone-app\` (\`${origin}/r/tone/stacks/html.md\`).
Constrained JSON alternative: \`${origin}/r/tone/catalog.json\` (\`@tone-ui/json-render\`).
`;

  const recipes: Record<(typeof PROGRESSIVE_RECIPE_SLUGS)[number], string> = {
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

const REGION_OPTIONS = [
  { value: "qinghai-b3", label: "Qinghai Golmud B3 Storage" },
  { value: "hokkaido-e09", label: "Hokkaido East 09 Wind" },
  { value: "rotterdam-p4", label: "Rotterdam Port Microgrid" },
];

export function SiteSettingsPage() {
  const [name, setName] = React.useState("Alder Grid · Qinghai B3");
  const [region, setRegion] = React.useState("qinghai-b3");
  const [digest, setDigest] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    setSaving(false);
    toneToast.success("Site configuration saved");
  }

  return (
    <form onSubmit={handleSave} className="mx-auto max-w-[780px] space-y-6 px-4 py-8">
      <TonePageHeader
        title="Site settings"
        actions={
          <ToneButton type="submit" variant="primary" loading={saving}>
            Save changes
          </ToneButton>
        }
      />

      <ToneSettingsSection title="General">
        <div className="grid gap-4 sm:grid-cols-2">
          <ToneField label="Microgrid site" required>
            <ToneInput value={name} onChange={(e) => setName(e.target.value)} />
          </ToneField>
          <ToneField label="Telemetry cluster">
            <ToneSelect value={region} onValueChange={setRegion} options={REGION_OPTIONS} />
          </ToneField>
        </div>
      </ToneSettingsSection>

      <ToneSettingsSection title="Dispatch alerts">
        <ToneSwitch
          checked={digest}
          onCheckedChange={setDigest}
          label="Daily peak-shaving dispatch brief"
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

interface SiteTelemetryRow {
  id: string;
  site: string;
  region: string;
  status: "online" | "degraded";
  latencyMs: number;
}

const ROWS: SiteTelemetryRow[] = [
  { id: "qinghai-b3", site: "Qinghai B3 Storage", region: "Golmud", status: "online", latencyMs: 37 },
  { id: "rotterdam-p4", site: "Rotterdam Port Microgrid", region: "Rotterdam", status: "degraded", latencyMs: 142 },
];

const COLUMNS: ToneDataTableColumn<SiteTelemetryRow>[] = [
  { id: "site", header: "Site", sortable: true, cell: (r) => r.site },
  { id: "region", header: "Region", cell: (r) => r.region },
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

export function GridTelemetryDashboardPage() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");

  return (
    <main className="mx-auto max-w-[1120px] space-y-6 px-4 py-8">
      <TonePageHeader
        title="Grid telemetry"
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
        <ToneKpiCard label="Online inverters" value={1482} delta="+1.83%" deltaTone="success" />
        <ToneKpiCard label="Grid dispatch" value="418.6 MWh" delta="+6.42%" deltaTone="success" />
        <ToneKpiCard label="Net arbitrage" value="$48,390" delta="+3.17%" deltaTone="success" />
      </section>

      <ToneDataTable
        data={ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        searchKeys={["site", "region"]}
        searchPlaceholder="Filter microgrid sites"
      />
    </main>
  );
}
\`\`\`
`,

    "list-detail": `# Recipe — List-Detail Workspace (\`list-detail\`)

Install: \`npx shadcn@latest add ${origin}/r/tone/app-shell.json ${origin}/r/tone/sidebar-nav.json ${origin}/r/tone/input.json ${origin}/r/tone/card.json ${origin}/r/tone/descriptions.json ${origin}/r/tone/badge.json ${origin}/r/tone/button.json ${origin}/r/tone/empty-state.json\`
APIs: [\`app-shell\`](/r/tone/api/app-shell.md) · [\`sidebar-nav\`](/r/tone/api/sidebar-nav.md) · [\`descriptions\`](/r/tone/api/descriptions.md) · [\`empty-state\`](/r/tone/api/empty-state.md)

## ❌ Before (AI Slop — Never Ship)
\`\`\`tsx
<div className="flex bg-gray-50">
  <aside className="w-64 bg-white border-r border-gray-200 p-4">
    <div className="border border-gray-200 rounded-lg p-3">Nested box</div>
  </aside>
</div>
\`\`\`

## ✅ After (Official Tone UI)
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
  { id: "AG-214", title: "Calibrate Qinghai B3 cold-weather charge rate", owner: "Shen Zhiyao", state: "Open" },
  { id: "AG-219", title: "Add 90s inverter offline debounce guard", owner: "Alexandrina Kowalski", state: "Done" },
];

export function DispatchTicketsWorkspacePage() {
  const [nav, setNav] = React.useState("tickets");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(ITEMS[0]!.id);
  const visible = ITEMS.filter((i) => i.title.toLowerCase().includes(query.toLowerCase()));
  const active = visible.find((i) => i.id === selectedId) ?? visible[0];

  return (
    <ToneAppShell
      sidebar={
        <ToneSidebarNav
          activeId={nav}
          onSelect={setNav}
          groups={[{ label: "Alder Grid", items: [{ id: "tickets", label: "Tickets", badge: ITEMS.length }, { id: "reports", label: "Quarterly reports" }] }]}
        />
      }
    >
      <div className="grid gap-6 p-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-3">
          <ToneInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search tickets" clearable onClear={() => setQuery("")} />
          <ul className="space-y-1">
            {visible.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  data-selected={active?.id === item.id}
                  className="tone-focus flex w-full items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-[14px] text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)] data-[selected=true]:bg-[var(--tone-bg-surface)] data-[selected=true]:shadow-[var(--tone-shadow-xs)]"
                >
                  <span className="truncate font-normal">{item.title}</span>
                  <ToneBadge tone={item.state === "Done" ? "success" : "neutral"}>{item.state}</ToneBadge>
                </button>
              </li>
            ))}
          </ul>
        </div>
        {active ? (
          <ToneCard>
            <ToneCardHeader className="flex items-center justify-between">
              <ToneCardTitle>{active.title}</ToneCardTitle>
              <ToneButton variant="secondary" size="sm">Close ticket</ToneButton>
            </ToneCardHeader>
            <ToneCardContent>
              <ToneDescriptions items={[{ label: "Ticket", value: <span className="tone-mono">{active.id}</span> }, { label: "Owner", value: active.owner }, { label: "Status", value: active.state }]} />
            </ToneCardContent>
          </ToneCard>
        ) : (
          <ToneEmptyState title="No matching tickets" action={<ToneButton onClick={() => setQuery("")}>Reset filter</ToneButton>} />
        )}
      </div>
    </ToneAppShell>
  );
}
\`\`\`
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
      <ToneCard className="w-full max-w-[400px]" radius="xl">
        <ToneCardHeader>
          <ToneCardTitle className="text-[20px] font-semibold text-[var(--tone-ink)]">
            Sign in to Alder Grid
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
                placeholder="zhiyao@aldergrid.org"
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

export function SiteOperatorModals() {
  const [inviteOpen, setInviteOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState("member");
  const [note, setNote] = React.useState("");

  return (
    <div className="flex items-center gap-2">
      <ToneButton variant="primary" onClick={() => setInviteOpen(true)}>
        Invite operator
      </ToneButton>
      <ToneButton variant="destructive" onClick={() => setDeleteOpen(true)}>
        Delete site
      </ToneButton>

      <ToneDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite site operator"
        footer={
          <div className="flex justify-end gap-2">
            <ToneButton variant="ghost" onClick={() => setInviteOpen(false)}>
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
              placeholder="mina@aldergrid.org"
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
              placeholder="Assign to Qinghai B3 shift"
            />
          </ToneField>
        </div>
      </ToneDialog>

      <ToneConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => setDeleteOpen(false)}
        title="Delete site profile?"
        message="This permanently removes telemetry streams and dispatch history for qinghai-b3 and cannot be undone."
        confirmLabel="Delete site"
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
  { title: "Sub-second telemetry", detail: "Ingest 1,482 field inverters across 14 regional microgrids at 37 ms p95." },
  { title: "Automated peak shaving", detail: "Balance charge thresholds against day-ahead tariff windows without manual scripts." },
  { title: "Auditable quarterly reports", detail: "Export verified dispatch ledgers for grid regulators in a single pass." },
];

export function AlderGridLandingHero() {
  return (
    <main className="mx-auto max-w-[960px] space-y-12 bg-[var(--tone-bg)] px-4 py-16 text-[var(--tone-ink)]">
      <section className="max-w-[680px] space-y-5">
        <ToneBadge tone="neutral">Alder Grid · Q3 Dispatch</ToneBadge>
        <h1 className="tone-display-heading text-[length:var(--tone-text-display-md)] font-semibold text-[var(--tone-ink)]">
          Calm dispatch operations for distributed microgrids
        </h1>
        <p className="text-[16px] leading-relaxed text-[var(--tone-ink-secondary)]">
          Monitor inverter health, coordinate cold-weather charge schedules, and publish auditable energy ledgers from one shared console.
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
          <ToneCard key={pillar.title} radius="xl">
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
  table: `<ToneTable>\n  <ToneTableHeader><ToneTableRow><ToneTableHead>Site</ToneTableHead></ToneTableRow></ToneTableHeader>\n  <ToneTableBody><ToneTableRow><ToneTableCell>Qinghai B3</ToneTableCell></ToneTableRow></ToneTableBody>\n</ToneTable>`,
  "data-table": `<ToneDataTable data={rows} columns={columns} getRowId={(r) => r.id} searchKeys={["site"]} />`,
  "kpi-card": `<ToneKpiCard label="Net arbitrage" value="$48,390" delta="+3.17%" deltaTone="success" />`,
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
      "Guard CJK IME `isComposing` on Enter-to-submit handlers and keep `16px` mobile font floor to prevent iOS zoom.",
      "Pair form labels on `--tone-ink-secondary` (`font-medium` 500) and validate on blur/submit before live error clearing.",
    ];
  }
  if (category === "feedback") {
    return [
      "Keep overlays on `--tone-z-modal`/`--tone-z-popover` (never `z-[9999]`) and honor `Esc` dismissal + focus return.",
      'Keep copy direct and factual without filler subtitles or `<p className="text-xs">` micro-captions.',
    ];
  }
  if (category === "data") {
    return [
      "Format UI numbers with `font-sans tone-tabular` (`tabular-nums`) and `formatToneNumber` (`−` / `—`), never `font-mono`.",
      "Dual-encode status/series (color + 1.5px icon/label/pattern, zero status dots) and keep gridlines faint (`--tone-border-subtle`).",
    ];
  }
  if (category === "ai") {
    return [
      "Use `--tone-ai` sparingly (no neon gradients), pause auto-scroll on user scroll-up, and guard IME `isComposing`.",
      "Gate destructive or external tool executions behind structured diff/approval confirmation.",
    ];
  }
  if (category === "navigation") {
    return [
      "Use `--tone-ink-secondary` for inactive navigation labels, `.tone-no-scrollbar` on tab/sidebar rails, and `.tone-focus` on triggers.",
      "Keep route transitions spatial (`sibling` 0px, `forward`/`back` 14px, `none` 0ms) without fading persistent chrome.",
    ];
  }
  if (category === "blocks") {
    return [
      "Preserve 90/9/1 Radix Sand ground, `400/500/600` weight charter, and zero border-in-border nesting when customizing.",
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
  const [guard1, guard2] = buildComponentGuardrails(item, category);
  const importPath = resolveItemImportPath(item);
  const primaryExport =
    canonical.find((s) => s.kind === "component" || s.kind === "provider") ?? canonical[0];

  const internalDeps = (item.registryDependencies ?? [])
    .map((dep) => dep.match(/\/r\/tone\/([a-z0-9_-]+)\.json$/i)?.[1] ?? null)
    .filter((v): v is string => Boolean(v));

  const lines: string[] = [
    `# ${item.title} (\`${item.name}\`)`,
    "",
    `> ${compactSummary(item.description, 150)}`,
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
  if (canonical.length > 0) {
    lines.push("", "## Exports & Props", "");

    // Sort primary component(s) first so the main API gets the full table
    const sorted = [...canonical].sort((a, b) => {
      const aPrimary = a.kind === "component" || a.kind === "provider" ? 0 : 1;
      const bPrimary = b.kind === "component" || b.kind === "provider" ? 0 : 1;
      if (aPrimary !== bPrimary) return aPrimary - bPrimary;
      return b.props.length - a.props.length;
    });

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
          const propType = `\`${escapeMdCell(prop.type.length > 56 ? `${prop.type.slice(0, 55)}…` : prop.type)}\``;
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
        .slice(0, 20)
        .map((s) => {
          const keys = s.props
            .slice(0, 4)
            .map((p) => p.name)
            .join(", ");
          return keys ? `\`${s.name}\` (${keys})` : `\`${s.name}\``;
        })
        .join(" · ");
      const overflow =
        compactRest.length > 20 ? ` · +${compactRest.length - 20} more in L3 doc` : "";
      lines.push(`**Also exports**: ${restSummary}${overflow}`, "");
    }
  }

  // Minimal usage snippet
  const snippetLang = item.name === "base" || item.name === "fonts" ? "css" : "tsx";
  lines.push(
    "## Minimal Usage",
    "",
    `\`\`\`${snippetLang}`,
    synthesizeUsageSnippet(item, canonical, importPath),
    "```",
    "",
    "## Guardrails",
    `- ${guard1}`,
    `- ${guard2}`,
    "",
    "## L3 Full Source (Load Only When Editing Internals)",
    `- **Full Doc & TSX Source**: ${l3DocUrl}`,
    `- **GitHub**: ${githubUrl}`
  );

  let md = `${lines.join("\n").trimEnd()}\n`;

  // Defensive ceiling check: if a complex multi-export card ever exceeds budget, tighten deterministically
  // until strictly within `PROGRESSIVE_DOC_BUDGETS.apiMaxBytes`.
  if (byteSize(md) > PROGRESSIVE_DOC_BUDGETS.apiMaxBytes) {
    const primary = primaryExport ?? canonical[0];
    const snippet = synthesizeUsageSnippet(item, canonical, importPath);
    const buildTightCard = (maxExports: number, maxProps: number, includeSnippet: boolean) => {
      const exportNames =
        maxExports > 0
          ? canonical
              .slice(0, maxExports)
              .map((s) => `\`${s.name}\``)
              .join(", ")
          : "";
      const fallbackLines: string[] = [
        `# ${item.title} (\`${item.name}\`)`,
        "",
        `> ${compactSummary(item.description, 130)}`,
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
                const pt = `\`${escapeMdCell(p.type.length > 44 ? `${p.type.slice(0, 43)}…` : p.type)}\``;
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
        "## L3 Full Source",
        `- **Full Doc & Source**: ${l3DocUrl}`,
        `- **GitHub**: ${githubUrl}`,
      ];
      return `${fallbackLines.join("\n").trimEnd()}\n`;
    };

    const tighteningSteps: ReadonlyArray<readonly [number, number, boolean]> = [
      [16, 10, true],
      [10, 6, true],
      [6, 3, true],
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

  // L1 Guides (6 guides: align + genui + 3-file blind review isolation + .tone/ workdir hygiene)
  const guideEntries: RetrievalFileEntry[] = [
    emit("guides/align.md", buildAlignGuideMd(origin), { category: "guides" }),
    emit("guides/genui.md", buildGenUiGuideMd(origin), { category: "guides" }),
    emit("guides/review-dispatch.md", buildReviewDispatchGuideMd(origin), { category: "guides" }),
    emit("guides/critic.md", buildCriticGuideMd(origin), { category: "guides" }),
    emit("guides/ux-walkthrough.md", buildUxWalkthroughGuideMd(), { category: "guides" }),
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
    `${JSON.stringify(retrievalMap, null, 2)}\n`
  );

  return retrievalMap;
}
