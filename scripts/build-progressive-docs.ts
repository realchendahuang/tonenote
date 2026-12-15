/* ==========================================================================
 * Tone UI · 100% Pure-Static 4-Level Progressive Disclosure Retrieval Builder
 *
 * Emits the complete L0 -> L1 -> L2 retrieval tree under `apps/web/public/r/tone/`
 * directly from the real built manifest, AST-extracted component specs, and
 * single-source `tokens.css` (zero hardcoded inventories, zero drift):
 *   - L0 Entrypoints: `start.md` (<= 2.5 KB), `lite.md` (<= 4.5 KB)
 *   - L1 Lightweight Cards (~1–3.5 KB):
 *       `guides/{align,critic}.md`
 *       `stacks/{react,vue,svelte,html,native}.md`
 *       `index/{intents,layout,forms,data,feedback,navigation,ai,blocks}.md`
 *       `tokens/{core,typography,elevation,motion}.md` (`core.md` < 1.5 KB)
 *       `rules/{color,typography,layout,copy,motion,a11y}.md`
 *       `recipes/index.md`
 *   - L2 Slim Pull-on-Demand Cards:
 *       `api/<slug>.md` for EVERY manifest item (AST Props + minimal usage + 2 guardrails + L3 link; strips 20–90 KB source)
 *       `recipes/{settings,dashboard,list-detail,auth,modal-form,landing}.md`
 *       `retrieval-map.json` (compact machine-readable paths, categories, byte sizes)
 * ========================================================================== */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { TONE_UI_DISPLAY_VERSION } from "../packages/core/src/types.ts";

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

export const PROGRESSIVE_GUIDE_SLUGS = ["align", "critic"] as const;
export const PROGRESSIVE_STACK_SLUGS = ["react", "vue", "svelte", "html", "native"] as const;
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

function writeTextIfChanged(filePath: string, content: string): void {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  writeFileSync(filePath, content, "utf-8");
}

function byteSize(text: string): number {
  return Buffer.byteLength(text, "utf-8");
}

function escapeMdCell(raw: string): string {
  return raw.replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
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

function parseTokensByMode(tokensCss: string): {
  light: Map<string, string>;
  dark: Map<string, string>;
} {
  const light = new Map<string, string>();
  const dark = new Map<string, string>();

  // Extract primary :root block from 01-tokens.generated.css portion
  const rootMatch = tokensCss.match(/:root\s*\{([\s\S]*?)\n\}/);
  if (rootMatch?.[1]) {
    for (const m of rootMatch[1].matchAll(/^\s*(--tone-[a-z0-9-]+)\s*:\s*([^;]+);/gm)) {
      light.set(m[1]!, m[2]!.replace(/\s+/g, " ").trim());
    }
  }

  // Match dark polarity block (`.dark, ... { ... }`)
  const darkBlockRe =
    /(?:^|\n)(?:\.dark\b|[^{}\n]*\[data-tone-mode="dark"\])[^{]*\{([\s\S]*?)\n\}/g;
  for (const block of tokensCss.matchAll(darkBlockRe)) {
    const body = block[1] ?? "";
    if (!body.includes("--tone-bg:")) continue;
    for (const m of body.matchAll(/^\s*(--tone-[a-z0-9-]+)\s*:\s*([^;]+);/gm)) {
      dark.set(m[1]!, m[2]!.replace(/\s+/g, " ").trim());
    }
    break;
  }

  // Fallback fill from whole file for any var not found in first :root block
  for (const m of tokensCss.matchAll(/^\s*(--tone-[a-z0-9-]+)\s*:\s*([^;]+);/gm)) {
    if (!light.has(m[1]!)) {
      light.set(m[1]!, m[2]!.replace(/\s+/g, " ").trim());
    }
  }

  return { light, dark };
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

> Pure-static, framework-agnostic Brand House Design System · Base: \`${origin}\`

## Anti-Bloat Rule (Read First)
**NEVER** load 170 KB \`tokens.css\` or 20–90 KB \`docs/<slug>.md\` into context.
Pull **only** slim L1/L2 cards (\`tokens/core.md\`, \`api/<slug>.md\`, \`recipes/*.md\`) on demand.

## 5 Immutable Visual Redlines
1. **90/9/1 Radix Sand × Pure Ink**: \`--tone-bg\` ground, \`--tone-bg-surface\` cards, 9% monochrome ink, max 1% accent. Zero Tailwind default palettes (\`bg-white\`, \`text-gray-*\`) or hardcoded \`#hex\`.
2. **Typography & Copy Diet**: \`>= 12px\` floor; \`400/500/600\` weights only; zero ALL-CAPS tracked eyebrows, \`01 ·\` prefixes, \`<p className="text-xs">\`, or filler subtitles ("Manage your...").
3. **Space Over Nested Borders**: No border-in-border cards; \`ToneGlass\` strictly on floating overlays; Apple G² squircle radii (\`--tone-radius-*\`).
4. **Semantic Tokens & Real Controls**: Use \`Tone*\` components or \`.tone-app\` / \`.tone-*\` classes; React uses \`@base-ui/react\` \`render\` prop (zero \`@radix-ui/*\` / \`asChild\`).
5. **Tactile Physics & A11y**: Double-ring \`:focus-visible\` (\`.tone-focus\`), zero \`transition-all\`, IME \`isComposing\`, WCAG AA contrast & polarity (\`--tone-ink-on-accent\` on colored fills).

## Task Triage Router (Pick 1 Next)
- **Align existing app**: \`/r/tone/guides/align.md\`
- **Build new screen**: \`/r/tone/recipes/index.md\`
- **Weak / small AI fast floor (Golden 15 + CSS floor)**: \`/r/tone/lite.md\`
- **Critique UI (Generator != Critic)**: \`/r/tone/guides/critic.md\`

## L1 Lookup Cards
- **Stacks**: \`/r/tone/stacks/{react,vue,svelte,html,native}.md\`
- **Intent → Slug (ZH/EN)**: \`/r/tone/index/intents.md\`
- **Categories**: \`/r/tone/index/{layout,forms,data,feedback,navigation,ai,blocks}.md\`
- **Tokens**: \`/r/tone/tokens/{core,typography,elevation,motion}.md\` (start: \`core.md\`)
- **Rules**: \`/r/tone/rules/{color,typography,layout,copy,motion,a11y}.md\`
- **Slim Component API (L2)**: \`/r/tone/api/<slug>.md\` (~1.8 KB; L3 source: \`/r/tone/docs/<slug>.md\`)

## Self-Install & Verify
- **Skill (if shell available)**: \`curl -fsSL ${origin}/skill/install.sh | sh\`
- **CLI**: \`node ~/.agents/skills/tone-ui/scripts/tone.mjs start|scan|fix|api|audit --align --receipt|verify\`
- **Browser Inspector (zero-dep)**: \`${origin}/packs/tone/tone-inspector.js\`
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

> Narrow safe menu for fast or small models. Pick ONLY from these 15 components, 10 tokens, or the \`.tone-app\` bare-HTML CSS floor. Base: \`${origin}\`

## 1. Zero-Effort Bare-HTML CSS Floor (Works Everywhere)
Load \`${origin}/packs/tone/tone.css\` and wrap your root in \`<div class="tone-app">\`.
Bare \`h1–h4\`, \`button\`, \`input\`, \`select\`, \`textarea\`, \`table\`, \`dialog\` auto-inherit Tone UI surfaces, 400/500/600 weights, \`>=12px\` floor, focus rings, Light/Dark polarity, and nested-card self-healing.
Layout slot helpers: \`.tone-page\`, \`.tone-stack\`, \`.tone-section\`, \`.tone-section-header\`, \`.tone-settings-group\`, \`.tone-settings-row\`, \`.tone-metric-grid\`, \`.tone-toolbar\`, \`.tone-empty-state\`.

## 2. The 10 Essential Semantic Tokens
| Token | Light | Dark | Role |
| :--- | :--- | :--- | :--- |
${tokenRows}

Geometry shortcuts: \`--tone-radius-md\` (\`10px\`), \`--tone-radius-lg\` (\`16px\`), \`--tone-shadow-card\`.

## 3. The Golden 15 Components (1-Line Shortest Correct Usage)
Fetch exact props on demand at \`/r/tone/api/<slug>.md\`. Never invent props or use \`@radix-ui/*\`.

1. **[\`button\`](/r/tone/api/button.md)**: \`<ToneButton variant="primary" loading={busy}>Save changes</ToneButton>\`
2. **[\`input\`](/r/tone/api/input.md)**: \`<ToneInput value={q} onChange={onChange} clearable placeholder="Search" />\`
3. **[\`field\`](/r/tone/api/field.md)**: \`<ToneField label="Project name" required error={err}><ToneInput /></ToneField>\`
4. **[\`select\`](/r/tone/api/select.md)**: \`<ToneSelect value={role} onValueChange={setRole} options={[{ value: "admin", label: "Admin" }]} />\`
5. **[\`switch\`](/r/tone/api/switch.md)**: \`<ToneSwitch checked={on} onCheckedChange={setOn} label="Email alerts" />\`
6. **[\`checkbox\`](/r/tone/api/checkbox.md)**: \`<ToneCheckbox checked={ok} onCheckedChange={setOk} label="Require SSO" />\`
7. **[\`card\`](/r/tone/api/card.md)**: \`<ToneCard><ToneCardHeader><ToneCardTitle>Billing</ToneCardTitle></ToneCardHeader><ToneCardContent>{body}</ToneCardContent></ToneCard>\`
8. **[\`badge\`](/r/tone/api/badge.md)**: \`<ToneBadge tone="success">Active</ToneBadge>\`
9. **[\`tabs\`](/r/tone/api/tabs.md)**: \`<ToneTabs items={[{ value: "general", label: "General" }]} value={tab} onChange={setTab} />\`
10. **[\`dialog\`](/r/tone/api/dialog.md)**: \`<ToneDialog open={open} onClose={close} title="Invite member" footer={<ToneButton>Send</ToneButton>}>{form}</ToneDialog>\`
11. **[\`dropdown-menu\`](/r/tone/api/dropdown-menu.md)**: \`<ToneDropdownMenu trigger={<ToneButton variant="secondary">Actions</ToneButton>} items={[{ id: "edit", label: "Edit", onSelect }]} />\`
12. **[\`table\`](/r/tone/api/table.md)**: \`<ToneTable><ToneTableHeader>...</ToneTableHeader><ToneTableBody>...</ToneTableBody></ToneTable>\`
13. **[\`kpi-card\`](/r/tone/api/kpi-card.md)**: \`<ToneKpiCard label="Monthly revenue" value="$48,200" delta="+12.4%" />\`
14. **[\`empty-state\`](/r/tone/api/empty-state.md)**: \`<ToneEmptyState title="No items yet" action={<ToneButton>Create item</ToneButton>} />\`
15. **[\`toaster\`](/r/tone/api/toaster.md)**: \`<ToneToaster />\` + \`toneToast.success("Saved")\`

## 4. Constrained JSON Option (\`@tone-ui/json-render\`)
Skip hand-written JSX altogether: output a validated JSON Spec against \`${origin}/r/tone/catalog.json\` and render with \`npx shadcn@latest add ${origin}/r/tone/json-render.json\`.

## 5. Next Steps
- **Copy full screens**: \`${origin}/r/tone/recipes/index.md\`
- **Visual check in any browser**: \`${origin}/packs/tone/tone-inspector.js\`
`;
}

function buildAlignGuideMd(origin: string): string {
  return `# Tone UI — Universal 4-Phase Anti-Laziness Alignment Protocol

> Works in **any** environment (IDE agent, terminal CLI, or pure web chat with zero shell). Never restyle 1–2 files and claim an app is aligned.

## Self-Install Skill (If Shell Available)
Run \`curl -fsSL ${origin}/skill/install.sh | sh\` once to install the offline Tone CLI at \`~/.agents/skills/tone-ui/scripts/tone.mjs\`.

## Phase 1 — Foundation + Full File Inventory (Before Any Page Edit)
1. **Load Base CSS & Self-Hosted Fonts**:
   - Load \`${origin}/packs/tone/tone.css\` (tokens + \`@layer\` recipes + \`.tone-app\` semantic floor + nested-card self-healing) and, for Tailwind CSS v4, \`${origin}/packs/tone/tailwind-v4.css\`.
   - Install self-hosted fonts via \`npx shadcn@latest add ${origin}/r/tone/fonts.json\` (or offline \`fonts-v1\` release archives; never hotlink \`tonenote.chendahuang.com/fonts/*\`).
   - Add class \`tone-app\` to the app root so bare HTML elements immediately inherit Tone UI surfaces, \`>=12px\` floor, \`400/500/600\` weights, focus rings, and Light/Dark parity.
2. **Enumerate EVERY UI/Style File in Scope**:
   - **With CLI**: run \`node ~/.agents/skills/tone-ui/scripts/tone.mjs scan src/ --write-plan\` then mechanically clean Tailwind default classes with \`tone.mjs fix src/ --write\`.
   - **Without shell**: list every route, page, layout, shared component, and CSS file in a numbered checklist \`[ ]\` before editing a single line. Never report completion while any row remains unchecked.

## Phase 2 — Anchor Page (Prove the Quality Bar Once)
Pick the primary screen (e.g. main workspace, dashboard, or settings) and migrate it **100% end-to-end**:
- Pull only the exact slim L2 cards you need: \`${origin}/r/tone/api/<slug>.md\` (never load 20–90 KB \`docs/<slug>.md\`).
- Replace raw hand-styled \`<button>\`, \`<input>\`, \`<select>\`, \`<textarea>\`, and modal divs with real \`Tone*\` components or \`.tone-*\` DOM Contract classes.
- Eliminate every Tailwind default palette (\`bg-white\`, \`bg-gray-*\`, \`text-slate-*\`, \`border-zinc-*\`), default radius/shadow (\`rounded-lg\`, \`shadow-sm\`), and hardcoded \`#hex\`/\`rgb()\`.
- Verify both **Light and Dark** modes across Desktop and Mobile before touching batch files.

## Phase 3 — Scoped Batch Rollout (1–3 Files Per Turn)
Work strictly in order: **Shared UI primitives -> App shell & nav -> Feature pages -> Modals & secondary states**.
- Limit each turn to **1–3 files** so attention never degrades and zero files get skimmed.
- Keep context lean: fetch \`/r/tone/index/intents.md\` when unsure of a component name, then pull only \`/r/tone/api/<slug>.md\`.
- Mark each inventoried file \`[x]\` only after all raw controls, colors, radii, shadows, and typography in that file match Tone UI.

## Phase 4 — Copy Diet + Independent Critic + Verification Gate
1. **Dedicated Copy Diet Pass (Subtraction Only)**:
   - Delete ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`), decorative \`01 ·\` prefixes, \`<p className="text-xs">\`, and filler subtitles ("Manage your settings here", "在这里管理…").
2. **Independent Design Critic**:
   - Switch to an adversarial review using \`${origin}/r/tone/guides/critic.md\` (assume shortcuts were taken until every rubric item passes).
3. **Runtime & Static Verification**:
   - **Zero-Dependency Browser Inspector (any browser / zero Node)**: load \`${origin}/packs/tone/tone-inspector.js\` via DevTools console or \`<script>\` and copy the Markdown critique report.
   - **Optional CLI Gate**: run \`tone.mjs audit src/ --align --receipt\` until \`MUST: 0\` and zero-migration UI files = \`0\`, plus \`tone.mjs verify <url>\`. Optionally lock CI/hooks with \`tone.mjs init --gate --git-hook\`.
`;
}

function buildCriticGuideMd(origin: string): string {
  return `# Tone UI — Universal Independent Design Critic (Generator != Critic)

> Run this in a **fresh review pass or separate model/turn** after building or aligning UI. Do not reuse the author's optimism.

## Copy-Paste Adversarial Critic Prompt
\`\`\`text
Act as an uncompromising Tone UI Design System Critic (Generator != Critic).
Assume by default that the implementation cut corners: left half-migrated Tailwind colors,
hand-styled raw <button>/<input> elements instead of Tone components, nested bordered cards,
padded AI-slop filler subtitles, or broke Dark mode elevation/contrast.

Inspect the provided code and/or Light + Dark screenshots against the 8 Binary Rubric items
below (every item must be strictly YES or NO). If ANY item is NO, output VERDICT: FAIL,
list each defect with exact file:line or DOM element, and provide the smallest concrete fix.
Only output VERDICT: PASS when all 8 items are YES with cited evidence.
Reference: ${origin}/r/tone/start.md
\`\`\`

## 8-Item Binary Visual & Code Rubric (All 8 = YES to PASS)

| # | Gate | Binary Check (Strictly YES / NO) |
| :--- | :--- | :--- |
| **1** | **Foundation & Tokens** | Are \`--tone-bg\`, \`--tone-bg-surface\`, \`--tone-ink\` loaded with distinct Light/Dark polarity, **zero** Tailwind default colors (\`bg-white\`, \`text-gray-*\`, \`border-slate-*\`), and **zero** hardcoded \`#hex\`/\`rgb()\`? |
| **2** | **Typography & Weights** | Are Tone sans/CJK fonts (or explicit \`system\`) active with hard \`>= 12px\` floor, \`400/500/600\` weights only (no \`700–900\` body bloat), \`font-sans tone-tabular\` for UI numbers, and zero serif/Songti? |
| **3** | **Copy Diet (Zero AI Slop)** | Are ALL-CAPS tracked eyebrows (\`uppercase tracking-wider\`), \`01 ·\` prefixes, \`<p className="text-xs">\`, and filler subtitles ("Manage your…", "在这里…") completely absent? |
| **4** | **Real Component Adoption** | Do interactive controls (\`button\`, \`input\`, \`select\`, \`textarea\`, \`dialog\`, \`tabs\`) use \`Tone*\` components, \`.tone-*\` DOM Contract classes, or \`.tone-app\` floor rather than hand-styled raw HTML? |
| **5** | **Geometry & Space** | Do surfaces use Tone radii/shadows (\`--tone-radius-*\` / \`--tone-shadow-*\`, no \`rounded-lg\`/\`shadow-sm\` leaks), zero border-in-border nested cards, and \`ToneGlass\` strictly on overlays? |
| **6** | **Contrast & Polarity** | Does all text meet WCAG AA (\`>= 4.5:1\`, controls \`>= 3:1\`) with zero double-dimmed \`opacity-*\` on muted ink and \`--tone-ink-on-accent\` (never \`--tone-ink-on-primary\`) on colored fills? |
| **7** | **Focus, Motion & Touch** | Do controls keep double-ring \`:focus-visible\` (\`.tone-focus\`), zero \`transition-all\`, width-locked loading, CJK IME \`isComposing\` guards, and \`>= 44px\` coarse touch targets? |
| **8** | **Full Scope & Proof** | Are **0** unmigrated UI files left in scope, with runtime proof from \`${origin}/packs/tone/tone-inspector.js\` (or \`tone.mjs audit --align --receipt\` + \`tone.mjs verify\`) in Light & Dark? |

## Required Output Format
- **Verdict**: \`PASS\` (8/8 YES) or \`FAIL\` (any NO)
- **Scorecard**: 8-line \`1. YES/NO — evidence\` checklist
- **Blocking Fixes**: Exact \`file:line\` (or selector) -> exact replacement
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
- **Headless / Generative UI**: Optional \`/r/tone/sdk.json\` (\`@tone-ui/sdk\`) and \`/r/tone/json-render.json\` (\`@tone-ui/json-render\`).
- **Verify**: \`${origin}/packs/tone/tone-inspector.js\` or \`tone.mjs audit src/ --align --receipt\`.
`,

    vue: `# Tone UI — Vue 3 / Nuxt Stack Setup (Core Tier · 37 SFCs)

> Pure Web Core (**\`tone.css\` + \`tailwind-v4.css\` + \`@tonenote/core\`**) + **37 zero-dependency Vue 3 SFC adapters** + **\`@tone-ui/sdk\` Vue adapter** (\`useTonePrimitive\`).

## 1. Load Pure CSS Core & Tailwind v4 Bridge
\`\`\`bash
curl -fsSL ${origin}/packs/tone/tone.css -o src/styles/tone.css
curl -fsSL ${origin}/packs/tone/tailwind-v4.css -o src/styles/tone-tailwind.css
\`\`\`
Import in \`src/main.ts\` or Nuxt \`css: []\`, install self-hosted fonts from \`${origin}/r/tone/fonts.json\`, and add \`class="tone-app"\` on your root shell.

## 2. Install Vue 3 SFCs, Composables & Headless SDK (\`shadcn-vue\` Registry)
- **Registry Index**: \`${origin}/r/tone-vue/registry.json\`
- **Base + Composables + SDK + Components**: \`/r/tone-vue/base.json\`, \`/r/tone-vue/composables.json\`, \`/r/tone-vue/sdk.json\`, \`/r/tone-vue/button.json\`, etc.
\`\`\`bash
npx shadcn-vue@latest add ${origin}/r/tone-vue/base.json ${origin}/r/tone-vue/composables.json ${origin}/r/tone-vue/button.json
\`\`\`

## 3. Vue Stack Redlines
- **NEVER** copy \`@base-ui/react\` or JSX into \`.vue\` files.
- Use the official \`Tone*\` Vue SFCs + \`@tone-ui/sdk\` Vue adapter (\`/r/tone-vue/sdk.json\`) + \`lucide-vue-next\` (\`stroke-width="1.5"\`) for interactive primitives.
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
Import in \`src/app.css\` after \`@import "tailwindcss";\`, bundle fonts via \`@fontsource-variable/instrument-sans\`, \`inter-ui\`, \`@luzixu/mi-sans\`, \`@ibm/plex-mono\`, and put \`class="tone-app"\` on \`<body>\` or your layout root.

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
      <h1>Workspace settings</h1>
      <button class="tone-btn" data-variant="primary">Save changes</button>
    </header>
    <section class="tone-settings-group">
      <div class="tone-settings-row">
        <label for="org">Organization</label>
        <input id="org" value="Acme Studio" />
      </div>
    </section>
  </main>
</body>
\`\`\`
Because \`tone.css\` wraps rules in \`@layer tone.tokens, tone.base, tone.components, tone.utilities\`, bare semantic HTML tags and slot helpers (\`.tone-page\`, \`.tone-metric-grid\`, \`.tone-toolbar\`, \`.tone-empty-state\`) render at official Tone UI fidelity and nested cards auto-heal.

## 2. Progressive JS & Offline Fonts (Optional)
- **Interactive DOM behaviors** (dialog, tabs, dropdown, toast): \`<script type="module" src="${origin}/packs/tone/tone-vanilla.js"></script>\`
- **Zero-build Headless SDK + Agent bridge**: \`${origin}/packs/tone/tone-sdk.js\`
- **Offline Fonts**: Download \`fonts-v1\` tarballs from GitHub Releases into \`public/fonts/\` (never hotlink \`tonenote.chendahuang.com/fonts/*\`).

## 3. Live Visual Audit
Paste or load \`${origin}/packs/tone/tone-inspector.js\` to inspect contrast, typography, borders, and Light/Dark parity live in DevTools.
`,

    native: `# Tone UI — Native Bridges (SwiftUI · Jetpack Compose · WeChat Mini Program)

> Single-source tokens exported directly from \`packages/tokens/src/schema/*\` — zero drift from Web.

## 1. Direct Token Exports
- **iOS SwiftUI**: \`${origin}/r/tone/native/ToneTokens.swift\`
- **Android Jetpack Compose**: \`${origin}/r/tone/native/ToneTheme.kt\`
- **WeChat Mini Program (WXSS)**: \`${origin}/r/tone/native/tone.wxss\`
- **CLI Export**: \`tone.mjs tokens swiftui|compose|miniprogram --out <file>\`

## 2. Platform Parity Mapping
| Concept | iOS SwiftUI | Jetpack Compose | Mini Program |
| :--- | :--- | :--- | :--- |
| **Squircle Corners** | \`.clipShape(.rect(cornerRadius:, style: .continuous))\` | \`RoundedCornerShape\` (6/10/16/22dp) | \`var(--tone-radius-md/lg/xl)\` |
| **Icons (\`1.5px\`)** | SF Symbols (\`TONE_NATIVE_ICON_MAP\`) | Material Symbols (\`TONE_NATIVE_ICON_MAP\`) | 24×24 SVG (\`1.5px\` stroke) |
| **Spatial Nav** | \`NavigationStack\` / \`TabView\` | \`NavHost\` \`fadeIn\` / \`slideInHorizontally\` | \`wx.navigateTo\` / \`wx.switchTab\` |
| **Haptics** | \`UIImpactFeedbackGenerator\` (opt-in) | \`HapticFeedbackType\` (opt-in) | \`wx.vibrateShort\` (opt-in) |

## 3. Native Redlines
- Maintain Radix Sand Light (\`#f7f7f5\` / \`#ffffff\`) & Dark (\`#111110\` / \`#191918\`) luminance separation and \`>= 4.5:1\` WCAG AA contrast.
- Respect system Dynamic Type / font scaling, \`44pt\` / \`48dp\` minimum touch targets, and reduced-motion settings.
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
  items: ReadonlyArray<ProgressiveDocItemSpec>,
  _specsByItem: ReadonlyMap<string, ReadonlyArray<ProgressiveDocComponentSpec>>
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
    "--tone-dur-page-enter",
    "--tone-dur-page-exit",
    "--tone-page-travel",
  ];
  const easeTokens = [
    "--tone-ease-out",
    "--tone-ease-drawer",
    "--tone-ease-press-release",
    "--tone-ease-dialog-spring",
    "--tone-press-scale",
    "--tone-press-scale-icon",
    "--tone-press-scale-card",
  ];

  const motion = `# Tone UI — Motion, Press Physics & Density Tokens

> Auto-extracted from \`tokens.css\`. UI transitions \`<= 250ms\`; exit faster than enter; zero \`transition-all\`.

## Duration & Spatial Navigation Ladder
| Token | Value | Usage |
| :--- | :--- | :--- |
${durTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` | ${t.includes("page") ? "Spatial route transition" : t.includes("press") ? "Asymmetric press feedback" : "Micro/overlay transition"} |`).join("\n")}

## Easing & Tactile Press Scales
| Token | Value |
| :--- | :--- |
${easeTokens.map((t) => `| \`${t}\` | \`${tokenVal(light, t)}\` |`).join("\n")}

## Three-State Motion & Density
- **Motion modes**: \`normal\` (full physics) · \`reduced\` (\`prefers-reduced-motion: reduce\` -> \`120ms\` opacity only) · \`instant\` (\`data-tone-motion="instant"\` -> \`0ms\`).
- **Density (\`[data-tone-density]\`)**: \`compact\` (\`--tone-control-h: 30px\`) · \`default\` (\`36px\`) · \`spacious\` (\`44px\`). Set at most one tier per view.
`;

  return { core, typography, elevation, motion };
}

function buildRuleCards(origin: string): Record<(typeof PROGRESSIVE_RULE_SLUGS)[number], string> {
  return {
    color: `# Tone UI Rules — Color, Contrast & Polarity

> Rules: \`TONE-006\`, \`TONE-011\`, \`TONE-012\`, \`TONE-015\`, \`TONE-016\`, \`TONE-017\`.

## 90 / 9 / 1 Restraint
- **90% Neutral Ground**: \`--tone-bg\` canvas lifts \`--tone-bg-surface\` cards (\`#f7f7f5\`/\`#ffffff\` Light; \`#111110\`/\`#191918\` Dark with monotonic dark elevation).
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

## Mono vs Tabular & Bilingual Discipline
- Reserve \`--tone-font-mono\` (\`IBM Plex Mono\`) strictly for code, CLI commands, paths, hex, versions, \`<kbd>\`, OTP, and logs.
- Ordinary UI numbers (metrics, percentages, counters, table amounts) **MUST** use \`font-sans tone-tabular\`.
- Use \`--tone-tracking-display\` / \`--tone-tracking-heading\` / \`--tone-tracking-body\` so \`:lang(zh)\` stays at \`0em\` tracking without crowding CJK glyphs.
- Self-host fonts via \`/r/tone/fonts.json\` (or GitHub \`fonts-v1\` tarballs) — **NEVER** hotlink \`tonenote.chendahuang.com/fonts/*\`, and never use serif/Songti UI or \`Cal Sans\`.
`,

    layout: `# Tone UI Rules — Layout, Geometry, Glass & Scrollbars

> Rules: \`TONE-007\`, \`TONE-018\`, \`TONE-020\`, \`TONE-021\`, \`TONE-022\`, \`TONE-023\`, \`TONE-024\`. Token values at \`${origin}/r/tone/tokens/elevation.md\`.

## Space Over Nested Borders (\`MUST NOT\` Wireframe Nesting)
- Separate sections with whitespace, typographic weight, and soft tonal fills (\`--tone-bg-subtle\` vs \`--tone-bg-surface\`).
- **NEVER** stack bordered cards inside bordered frames inside bordered toolbars. Inside \`.tone-app\`, nested \`.tone-card .tone-card\` auto-heals to borderless \`--tone-bg-subtle\`.

## Concentric Apple G² Squircle Geometry
- Rectangular cards, inputs, controls, and overlays use \`--tone-radius-sm/md/lg/xl\` (\`6 / 10 / 16 / 22px\`) with \`--tone-corner-shape: superellipse(1.75)\` — avoid default Tailwind \`rounded-lg\` / \`shadow-sm\` leaks.
- Nested radii obey \`R_inner = max(2px, R_outer - pad)\`; pills and avatars stay true \`round\`.

## Overlay-Only Pure CSS Glass
- Keep layout cards, sidebars, tables, and forms opaque neutral (\`--tone-bg-surface\`).
- Reserve \`ToneGlass\` strictly for floating overlays (sticky bars, dialogs, popovers, command palettes, docks) with \`data-tone-surface="solid"\` degradation.

## Density, Z-Index, Scrollbars & CSS Floor
- At most one \`[data-tone-density="compact"|"default"|"spacious"]\` per view.
- Use \`--tone-z-base..tooltip\` (\`0..80\`); never \`z-[999]\` / \`z-[9999]\`.
- Hide navigation rail scrollbars with \`.tone-no-scrollbar\`; style content scroll wells with \`.tone-scrollbar\` or \`<ToneScrollArea>\`.
- For rapid floor alignment, wrap root in \`.tone-app\` with \`.tone-page\`, \`.tone-stack\`, \`.tone-settings-group\`, \`.tone-metric-grid\`.
`,

    copy: `# Tone UI Rules — Copy Diet & Bilingual UX Writing

> Rules: \`TONE-009\`, \`TONE-013\`. Run a dedicated subtraction pass after building every screen.

## Delete AI-Slop Copy (\`MUST NOT\`)
- **NEVER** stack ALL-CAPS wide-tracked micro eyebrows (\`uppercase tracking-wider/widest\`, \`01 · OVERVIEW\`) above headings.
- **NEVER** use \`<p className="text-xs">\` or pad faint explanatory filler subtitles under headings, cards, or settings rows:
  - ❌ *"Manage your workspace preferences, members, and billing here."*
  - ❌ *"在这里管理您的团队设置与通知偏好。"*
  - ❌ *"Click below to explore options."*
- Show, don't tell: let whitespace, concise headings, and concrete controls speak.

## Direct, Precise, Calm Voice
- **Actions**: Concrete \`<Verb> <Object>\` (\`Save changes\`, \`Delete project\`, \`保存变更\`, \`删除项目\`) — never vague \`OK\` / \`Submit\`.
- **Distinctions**: \`Delete\` (irreversible) vs \`Remove\` (unlink); \`Cancel\` (abort flow) vs \`Close\` (dismiss read-only).
- **Errors**: State **what happened + why + how to fix**.
- **Empty states**: One factual line + one primary action.
- **Numbers**: Format via \`formatToneNumber\` (true minus \`−\`, em-dash \`—\` for missing values, \`万/亿\` in zh, \`K/M/B\` in en).
`,

    motion: `# Tone UI Rules — Motion, Micro-Physics & Spatial Navigation

> Rule: \`TONE-001\`. Token values at \`${origin}/r/tone/tokens/motion.md\`.

## Core Motion Redlines
- **Zero \`transition-all\` (\`MUST NOT\`)**: Always declare explicit properties (\`transition-colors\`, \`transition-transform\`, \`transition-opacity\`).
- **Duration Budget**: Conventional UI \`<= 250ms\` with exit faster than enter (\`160ms\` enter / \`110ms\` exit); \`0ms\` for high-frequency keyboard list highlights and filter updates.
- **Asymmetric Tactile Press**: \`90ms\` press-in / \`200ms\` damped release (\`--tone-press-scale: 0.98\`, icon \`0.95\`, card \`0.99\`).
- **Width-Locked Loading**: Keep button width stable when \`loading={true}\` (zero layout shift).

## Three-State Motion & Primitives
- Respect \`normal\`, \`reduced\` (\`prefers-reduced-motion: reduce\` -> \`120ms\` opacity only), and \`instant\` (\`data-tone-motion="instant"\` -> \`0ms\`) via \`ToneMotionRoot\`.
- Use \`ToneCollapse\` (\`grid-template-rows: 0fr -> 1fr\`) for collapsible panels — never JS \`height\` reflow animations.
- Scope shared-element \`layoutId\` inside \`<LayoutGroup>\` with numeric inline \`borderRadius\` and \`layout="position"\` across font sizes.

## Spatial Page & Route Transitions
- Anchor persistent chrome (\`.tone-vt-persist-header\`, \`.tone-vt-persist-sidebar\`) and transition **only** \`.tone-vt-main\`.
- \`sibling\` (peer tabs/top-level routes): \`180ms\` / \`0px\` travel.
- \`forward\` / \`back\` (drill-in/pop): \`180ms\` enter / \`120ms\` exit, \`14px\` (\`--tone-page-travel\`).
- \`none\` (filters/sorts/search): \`0ms\`. Never run 400ms+ 100vw full-page desktop slides.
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
  { value: "us-west", label: "US West (San Jose)" },
  { value: "ap-east", label: "Asia Pacific (Tokyo)" },
  { value: "eu-central", label: "Europe (Frankfurt)" },
];

export function WorkspaceSettingsPage() {
  const [name, setName] = React.useState("Acme Studio");
  const [region, setRegion] = React.useState("ap-east");
  const [digest, setDigest] = React.useState(true);
  const [saving, setSaving] = React.useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await new Promise((r) => setTimeout(r, 300));
    setSaving(false);
    toneToast.success("Workspace updated");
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
          <ToneField label="Data region">
            <ToneSelect value={region} onValueChange={setRegion} options={REGION_OPTIONS} />
          </ToneField>
        </div>
      </ToneSettingsSection>

      <ToneSettingsSection title="Notifications">
        <ToneSwitch
          checked={digest}
          onCheckedChange={setDigest}
          label="Weekly usage summary"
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

interface DeploymentRow {
  id: string;
  service: string;
  region: string;
  status: "healthy" | "degraded";
  latencyMs: number;
}

const ROWS: DeploymentRow[] = [
  { id: "1", service: "api-edge", region: "Tokyo", status: "healthy", latencyMs: 28 },
  { id: "2", service: "billing-sync", region: "Frankfurt", status: "degraded", latencyMs: 142 },
];

const COLUMNS: ToneDataTableColumn<DeploymentRow>[] = [
  { id: "service", header: "Service", sortable: true, cell: (r) => r.service },
  { id: "region", header: "Region", cell: (r) => r.region },
  {
    id: "status",
    header: "Status",
    cell: (r) => (
      <ToneBadge tone={r.status === "healthy" ? "success" : "warning"}>
        {r.status === "healthy" ? "Healthy" : "Degraded"}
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

export function AnalyticsDashboardPage() {
  const [range, setRange] = React.useState<"7d" | "30d">("7d");

  return (
    <main className="mx-auto max-w-[1120px] space-y-6 px-4 py-8">
      <TonePageHeader
        title="Overview"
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
        <ToneKpiCard label="Monthly revenue" value="$48,200" delta="+12.4%" deltaTone="success" />
        <ToneKpiCard label="Active teams" value={1284} delta="+3.1%" deltaTone="success" />
        <ToneKpiCard label="Error rate" value="0.14%" delta="−0.05%" deltaTone="success" />
      </section>

      <ToneDataTable
        data={ROWS}
        columns={COLUMNS}
        getRowId={(r) => r.id}
        searchKeys={["service", "region"]}
        searchPlaceholder="Filter services"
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
  { id: "iss-1", title: "Fix dark contrast on table header", owner: "Lin", state: "Open" },
  { id: "iss-2", title: "Self-host MiSans font subset", owner: "Maya", state: "Done" },
];

export function IssuesWorkspacePage() {
  const [nav, setNav] = React.useState("issues");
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
          groups={[{ label: "Workspace", items: [{ id: "issues", label: "Issues", badge: ITEMS.length }, { id: "releases", label: "Releases" }] }]}
        />
      }
    >
      <div className="grid gap-6 p-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-3">
          <ToneInput value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search issues" clearable onClear={() => setQuery("")} />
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
              <ToneButton variant="secondary" size="sm">Close issue</ToneButton>
            </ToneCardHeader>
            <ToneCardContent>
              <ToneDescriptions items={[{ label: "ID", value: <span className="tone-mono">{active.id}</span> }, { label: "Assignee", value: active.owner }, { label: "Status", value: active.state }]} />
            </ToneCardContent>
          </ToneCard>
        ) : (
          <ToneEmptyState title="No matching issues" action={<ToneButton onClick={() => setQuery("")}>Reset filter</ToneButton>} />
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
            Sign in to Acme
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
                placeholder="name@company.com"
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

export function TeamActionsModals() {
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
      <ToneButton variant="destructive" onClick={() => setDeleteOpen(true)}>
        Delete project
      </ToneButton>

      <ToneDialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        title="Invite team member"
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
              placeholder="alex@company.com"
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
              placeholder="Optional welcome message"
            />
          </ToneField>
        </div>
      </ToneDialog>

      <ToneConfirmDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => setDeleteOpen(false)}
        title="Delete project?"
        message="This permanently removes all deployments and logs and cannot be undone."
        confirmLabel="Delete project"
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
  { title: "Single-source tokens", detail: "Light, Dark, and native bridges compile from one schema." },
  { title: "Zero runtime lock-in", detail: "Pure CSS layers pair cleanly with React, Vue, Svelte, or HTML." },
  { title: "Offline compliance gate", detail: "Catch contrast, typography, and token drift in 20 ms." },
];

export function CalmEditorialHero() {
  return (
    <main className="mx-auto max-w-[960px] space-y-12 bg-[var(--tone-bg)] px-4 py-16 text-[var(--tone-ink)]">
      <section className="max-w-[680px] space-y-5">
        <ToneBadge tone="neutral">${TONE_UI_DISPLAY_VERSION} · Pure Static</ToneBadge>
        <h1 className="tone-display-heading text-[length:var(--tone-text-display-md)] font-semibold text-[var(--tone-ink)]">
          Calm interfaces built from one verifiable token source
        </h1>
        <p className="text-[16px] leading-relaxed text-[var(--tone-ink-secondary)]">
          Warm-neutral surfaces, WCAG-verified ink tiers, and atomic components that keep every screen coherent.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <ToneButton variant="primary" size="lg" render={<a href="/docs" />}>
            Read documentation
          </ToneButton>
          <ToneButton variant="secondary" size="lg" render={<a href="/components" />}>
            Browse components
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
  table: `<ToneTable>\n  <ToneTableHeader><ToneTableRow><ToneTableHead>Name</ToneTableHead></ToneTableRow></ToneTableHeader>\n  <ToneTableBody><ToneTableRow><ToneTableCell>Acme</ToneTableCell></ToneTableRow></ToneTableBody>\n</ToneTable>`,
  "data-table": `<ToneDataTable data={rows} columns={columns} getRowId={(r) => r.id} searchKeys={["name"]} />`,
  "kpi-card": `<ToneKpiCard label="Monthly revenue" value="$48,200" delta="+12.4%" deltaTone="success" />`,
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
      if (/boolean/.test(p.type)) return `${p.name}={true}`;
      if (/number/.test(p.type)) return `${p.name}={0}`;
      if (/=>/.test(p.type)) return `${p.name}={() => {}}`;
      if (/Array|ReadonlyArray|\[\]/.test(p.type)) return `${p.name}={[]}`;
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

function buildSlimApiCardMd(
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

  // Defensive ceiling check: if a complex multi-export card ever exceeds budget, tighten prop rows deterministically
  if (byteSize(md) > PROGRESSIVE_DOC_BUDGETS.apiMaxBytes) {
    const primary = canonical[0];
    const exportNames = canonical
      .slice(0, 16)
      .map((s) => `\`${s.name}\``)
      .join(", ");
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
            `${exportNames}${canonical.length > 16 ? ` (+${canonical.length - 16} more)` : ""}`,
          ]
        : []),
      ...(primary && primary.props.length > 0
        ? [
            "",
            `### \`${primary.name}\` Key Props`,
            "| Prop | Type | Default |",
            "| :--- | :--- | :--- |",
            ...primary.props.slice(0, 10).map((p) => {
              const pn = p.required ? `\`${p.name}*\`` : `\`${p.name}\``;
              const pt = `\`${escapeMdCell(p.type.length > 44 ? `${p.type.slice(0, 43)}…` : p.type)}\``;
              const pd = p.defaultValue ? `\`${escapeMdCell(p.defaultValue)}\`` : "—";
              return `| ${pn} | ${pt} | ${pd} |`;
            }),
          ]
        : []),
      "",
      "## Minimal Usage",
      `\`\`\`${snippetLang}`,
      synthesizeUsageSnippet(item, canonical, importPath),
      "```",
      "",
      "## Guardrails",
      `- ${guard1}`,
      `- ${guard2}`,
      "",
      "## L3 Full Source",
      `- **Full Doc & Source**: ${l3DocUrl}`,
      `- **GitHub**: ${githubUrl}`,
    ];
    md = `${fallbackLines.join("\n").trimEnd()}\n`;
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

  // L1 Guides
  const guideEntries: RetrievalFileEntry[] = [
    emit("guides/align.md", buildAlignGuideMd(origin), { category: "guides" }),
    emit("guides/critic.md", buildCriticGuideMd(origin), { category: "guides" }),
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
      emit(
        `index/${cat}.md`,
        buildCategoryIndexMd(origin, cat, itemsByCategory.get(cat) ?? [], specsByItem),
        { category: cat }
      )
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
