import {
  appendCjkRulesToCss,
  auditBrandComplianceRules,
  computeWcagContrast,
  extractBrandTokens,
  extractCssVariablesByMode,
  pickReadableForeground,
  renderDesignMd,
  renderSkillMd,
  type SystemManifest,
  type SystemManifestIndexEntry,
} from "@tonenote/core";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  filterSystems,
  findSystem,
  getSystemCluster,
  META_CACHE_CONTROL,
  readPackAssetText,
  readRegistryAssetText,
  renderSystemNativeTokens,
  renderSystemThemeCss,
  resolveAllowedOrigin,
  securityHeaders,
  THEME_CLUSTER_IDS,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

const MCP_SERVER_VERSION = "3.2.0";
const MCP_PROTOCOL_VERSION = "2025-03-26";
const DEFAULT_COMPONENT_SEARCH_LIMIT = 25;
const MAX_COMPONENT_SEARCH_LIMIT = 100;
const MAX_MCP_BODY_BYTES = 256 * 1024;

const MCP_TOOLS = [
  {
    name: "list_design_systems",
    description:
      "List ToneNote's curated Brand References (kind='brand') and Style Themes (kind='theme') with optional kind, mode, category, and theme cluster filters.",
    inputSchema: {
      type: "object",
      properties: {
        kind: { type: "string", enum: ["all", "brand", "theme"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
        cluster: {
          type: "string",
          enum: ["all", ...THEME_CLUSTER_IDS],
          description: "Optional theme aesthetic cluster filter",
        },
      },
    },
  },
  {
    name: "search_design_systems",
    description:
      "Search ToneNote Brand References and Style Themes by aesthetic keywords, brand name, cluster, traits, or style cues.",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string", description: "Search keywords (English or Chinese)" },
        kind: { type: "string", enum: ["all", "brand", "theme"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        category: { type: "string" },
        cluster: {
          type: "string",
          enum: ["all", ...THEME_CLUSTER_IDS],
          description: "Optional theme aesthetic cluster filter",
        },
        limit: { type: "number", minimum: 1, maximum: 500 },
      },
    },
  },
  {
    name: "get_system_skill",
    description:
      "Fetch the progressive entry SKILL.md for a specific system pack slug (read this first before fetching detailed files).",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: {
          type: "string",
          description: "System pack slug, e.g. tone",
        },
        cjk: { type: "boolean", description: "Include CJK + Latin mixed typography guardrails" },
      },
    },
  },
  {
    name: "get_system_file",
    description:
      "Fetch a specific file from a ToneNote context pack or registry (pack.json, SKILL.md, DESIGN.md, tokens.css, tone.css, tone-vanilla.js, tone-sdk.js, catalog.json, a2ui-catalog.json, tailwind-v4.css, shadcn-theme.css, tokens.json, figma-variables.json, primitives.tsx, or examples/<scene>.tsx).",
    inputSchema: {
      type: "object",
      required: ["slug", "file"],
      properties: {
        slug: { type: "string" },
        file: {
          type: "string",
          description:
            "File path within the pack or registry, e.g. pack.json, DESIGN.md, tokens.css, tone-sdk.js, catalog.json, a2ui-catalog.json, examples/landing.tsx",
        },
        cjk: { type: "boolean" },
      },
    },
  },
  {
    name: "get_tone_catalog",
    description:
      "Fetch Tone UI's compiled Generative UI catalog in either Tone JSON Render format ('json-render', including JSON Schema + compiled LLM prompt) or Google A2UI 1.0 Draft 2020-12 format ('a2ui').",
    inputSchema: {
      type: "object",
      properties: {
        format: {
          type: "string",
          enum: ["json-render", "a2ui"],
          default: "json-render",
          description: "Target Generative UI catalog format: 'json-render' (default) or 'a2ui'",
        },
      },
    },
  },
  {
    name: "get_design_tokens",
    description:
      "Fetch design tokens for Tone UI in CSS custom properties ('css'), Tailwind CSS v4 ('tailwind-v4'), shadcn/ui ('shadcn'), W3C DTCG 2025.10 ('dtcg'), Figma Variables native JSON ('figma'), or cross-platform native exports ('swiftui', 'compose', 'miniprogram').",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: { type: "string" },
        format: {
          type: "string",
          enum: [
            "css",
            "tailwind-v4",
            "shadcn",
            "dtcg",
            "figma",
            "swiftui",
            "compose",
            "miniprogram",
          ],
          default: "css",
        },
        cjk: { type: "boolean" },
      },
    },
  },
  {
    name: "search_components",
    description:
      "Search a design system's compact component manifest (e.g. slug='tone') by keyword, category, or architecture layer with pagination (default limit=25, max=100) without loading full source bundles.",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: {
          type: "string",
          description: "System pack slug with a component registry manifest, e.g. tone",
        },
        query: {
          type: "string",
          description:
            "Optional keyword matching component name, category, description, or prop name",
        },
        category: {
          type: "string",
          description:
            "Optional category filter, e.g. forms, overlays, charts, ai-workbench, motion, icons",
        },
        layer: {
          type: "string",
          enum: ["L0", "L1", "L2", "L3", "L4"],
          description: "Optional architecture layer filter (L0–L4)",
        },
        limit: {
          type: "number",
          minimum: 1,
          maximum: MAX_COMPONENT_SEARCH_LIMIT,
          default: DEFAULT_COMPONENT_SEARCH_LIMIT,
          description: "Maximum number of components to return per page (default 25, max 100)",
        },
        offset: {
          type: "number",
          minimum: 0,
          default: 0,
          description: "Zero-based pagination offset (default 0)",
        },
      },
    },
  },
  {
    name: "get_component_spec",
    description:
      "Fetch the structured props schema, Tone DOM Contract v1 (parts, data-variant/size/state), docUrl, Vue 3 registry URL, githubUrl, source module, and install command for a single component from a system's component manifest (e.g. slug='tone', name='ToneButton', framework='vue').",
    inputSchema: {
      type: "object",
      required: ["slug", "name"],
      properties: {
        slug: { type: "string", description: "System pack slug, e.g. tone" },
        name: {
          type: "string",
          description:
            "Component or exported symbol name, e.g. ToneButton, ToneDialog, ToneDataTable",
        },
        framework: {
          type: "string",
          enum: ["react", "vue", "svelte", "vanilla"],
          description:
            "Optional target frontend framework (react, vue, svelte, vanilla) for tailored install & adapter guidance",
        },
      },
    },
  },
  {
    name: "recommend_design_system",
    description:
      "Recommend the best Tone UI configuration and component kit for a product or aesthetic brief (English or Chinese).",
    inputSchema: {
      type: "object",
      required: ["brief"],
      properties: {
        brief: {
          type: "string",
          description:
            "Product, audience, mood, or visual brief (e.g. 'dark developer IDE with keyboard shortcuts' or '温暖克制的中文 AI 写作工具')",
        },
        kind: { type: "string", enum: ["all", "brand", "theme"] },
        mode: { type: "string", enum: ["all", "light", "dark"] },
        platform: {
          type: "string",
          enum: ["web", "ios", "android", "miniprogram", "cross-platform"],
        },
        limit: { type: "number", minimum: 1, maximum: 20, default: 5 },
      },
    },
  },
  {
    name: "audit_ui_compliance",
    description:
      "Audit submitted CSS, TSX/JSX, Vue SFC (.vue), Svelte (.svelte), or HTML snippets and/or foreground/background color pairs against Tone UI's RFC 2119 Brand House rules (TONE-001..TONE-017: undefined CSS variables, hardcoded colors, unmigrated Tailwind gray/slate/zinc/white palettes, double-dimming, AI-slop filler subtitles & 12px <p> captions, legacy @radix-ui/asChild, transition-all, banned serif/Cal Sans fonts, weight bloat, unguarded outline-none, arbitrary z-index, primitive token leakage, overlay-only glass hygiene, removed WebGL2 APIs, 12px typography floor & micro eyebrows, polarity isolation, and WCAG 2.1 AA contrast).",
    inputSchema: {
      type: "object",
      required: ["slug"],
      properties: {
        slug: {
          type: "string",
          description: "Target ToneNote design system slug (e.g. tone)",
        },
        css: {
          type: "string",
          description: "Optional CSS source to validate against the system's declared tokens",
        },
        code: {
          type: "string",
          description:
            "Optional TSX/JSX/Vue/Svelte/HTML snippet to audit for token hygiene & banned utilities",
        },
        colorPairs: {
          type: "array",
          description:
            "Optional foreground/background color pairs to check for WCAG 2.1 AA contrast (defaults to the system's light & dark core palette pairs when omitted)",
          items: {
            type: "object",
            required: ["foreground", "background"],
            properties: {
              name: { type: "string" },
              foreground: { type: "string" },
              background: { type: "string" },
            },
          },
        },
      },
    },
  },
] as const;

const RESOURCE_PACK_FILES: ReadonlyArray<{
  file: string;
  mimeType: string;
  description: string;
}> = [
  {
    file: "SKILL.md",
    mimeType: "text/markdown",
    description: "Progressive entry skill instructions",
  },
  {
    file: "DESIGN.md",
    mimeType: "text/markdown",
    description: "Complete visual specification and aesthetic redlines",
  },
  {
    file: "tokens.css",
    mimeType: "text/css",
    description: "Design tokens CSS custom properties",
  },
  {
    file: "tone.css",
    mimeType: "text/css",
    description: "Framework-agnostic pure CSS @layer component recipes bundle (zero JS)",
  },
  {
    file: "tone-vanilla.js",
    mimeType: "text/javascript",
    description: "Zero-build Vanilla JS progressive enhancement runtime for Tone DOM Contract v1",
  },
  {
    file: "tone-sdk.js",
    mimeType: "text/javascript",
    description:
      "Zero-build ESM runtime for @tone-ui/sdk (14 headless behaviors, 3 primitives, Vanilla DOM adapter, and Runtime Agent + WebMCP bridge)",
  },
  {
    file: "tailwind-v4.css",
    mimeType: "text/css",
    description: "Tailwind CSS v4 @theme stylesheet",
  },
  {
    file: "shadcn-theme.css",
    mimeType: "text/css",
    description: "shadcn/ui semantic CSS variables",
  },
  {
    file: "tokens.json",
    mimeType: "application/json",
    description: "W3C DTCG 2025.10 JSON tokens",
  },
  {
    file: "figma-variables.json",
    mimeType: "application/json",
    description: "Figma Variables JSON export",
  },
  {
    file: "pack.json",
    mimeType: "application/json",
    description: "System pack manifest metadata",
  },
];

const RESOURCE_PACK_FILE_MAP = new Map(RESOURCE_PACK_FILES.map((entry) => [entry.file, entry]));

const MCP_STATIC_RESOURCES = [
  {
    uri: "tonenote://systems",
    name: "ToneNote Design Systems Catalog",
    description: "Complete Tone UI system metadata, swatches, and pack endpoints.",
    mimeType: "application/json",
  },
  ...RESOURCE_PACK_FILES.map((entry) => ({
    uri: `tonenote://packs/tone/${entry.file}`,
    name: `Tone UI · ${entry.file}`,
    description: `Official Tone UI v12.0 flagship ${entry.description.toLowerCase()}.`,
    mimeType: entry.mimeType,
  })),
  {
    uri: "tonenote://r/tone/catalog.json",
    name: "Tone UI · Generative UI Catalog (json-render)",
    description:
      "Compiled 26-component Tone UI Generative UI JSON Schema and constrained LLM system prompt.",
    mimeType: "application/json",
  },
  {
    uri: "tonenote://r/tone/a2ui-catalog.json",
    name: "Tone UI · Generative UI Catalog (Google A2UI 1.0)",
    description: "Compiled 26-component Tone UI catalog exported to Google A2UI 1.0 Draft 2020-12.",
    mimeType: "application/json",
  },
] as const;

const MCP_RESOURCE_TEMPLATES = [
  {
    uriTemplate: "tonenote://packs/{slug}/{file}",
    name: "ToneNote Context Pack File",
    description:
      "Read any core Tone UI context pack file (SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, tokens.json, figma-variables.json, pack.json).",
    mimeType: "text/plain",
  },
  {
    uriTemplate: "tonenote://r/{slug}/docs/{file}",
    name: "Tone UI Per-Component Markdown Doc",
    description:
      "Read an auto-generated per-component Markdown doc with AST-verified Props, dependencies, GitHub source links, and TSX source (e.g. tonenote://r/tone/docs/button.md).",
    mimeType: "text/markdown",
  },
] as const;

const MCP_PROMPTS = [
  {
    name: "apply-design-system",
    description:
      "Load a ToneNote design system context pack and apply its aesthetic tokens, layout rhythm, and component conventions to a new or existing UI.",
    arguments: [
      {
        name: "slug",
        description: "Target ToneNote design system slug (e.g. tone)",
        required: true,
      },
      {
        name: "target",
        description: "What page, screen, or component to build or restyle",
        required: false,
      },
      {
        name: "platform",
        description: "Target platform: web, ios, android, or miniprogram (default: web)",
        required: false,
      },
      {
        name: "framework",
        description:
          "Target web framework: react, vue, svelte, or vanilla (default: react when platform=web)",
        required: false,
      },
      {
        name: "cjk",
        description: "Set to 'true' to enforce CJK + Latin mixed typography guardrails",
        required: false,
      },
    ],
  },
  {
    name: "migrate-to-tone-ui",
    description:
      "Step-by-step migration workflow to adopt Tone UI's framework-agnostic pure Web Core (@tone-ui/tokens + @tone-ui/css + @tone-ui/core) and target framework adapters (React 19 + @base-ui/react, Vue 3 / Nuxt + reka-ui, Svelte 5 + bits-ui, or Vanilla HTML/JS).",
    arguments: [
      {
        name: "stack",
        description:
          "Existing frontend or native stack (e.g. Next.js + Tailwind v4, Vue 3 + Nuxt, Svelte 5, HTML, SwiftUI)",
        required: false,
      },
      {
        name: "framework",
        description: "Target web framework: react, vue, svelte, or vanilla",
        required: false,
      },
      {
        name: "scope",
        description: "Migration scope (e.g. entire app, settings dashboard, AI workbench)",
        required: false,
      },
    ],
  },
  {
    name: "audit-ui-compliance",
    description:
      "Audit existing CSS, React/TSX, Vue SFC, Svelte, or HTML templates against a ToneNote design system for undefined CSS vars, hardcoded color literals, banned utilities, and WCAG 2.1 AA contrast.",
    arguments: [
      {
        name: "slug",
        description: "Target ToneNote design system slug to audit against",
        required: true,
      },
      {
        name: "focus",
        description: "Optional audit focus (e.g. dark mode contrast, token hygiene, typography)",
        required: false,
      },
    ],
  },
] as const;

interface ComponentManifestProp {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
}

interface ComponentManifestEntry {
  name: string;
  source: string;
  kind: string;
  category: string;
  layer?: string;
  registryItem: string;
  description: string;
  propsType?: string;
  props: ComponentManifestProp[];
  installCommand: string;
}

interface ComponentManifestItemMeta {
  layer?: string;
  repoPath?: string;
  docUrl?: string;
  githubUrl?: string;
  githubRawUrl?: string;
}

interface ComponentManifestDoc {
  slug: string;
  version?: string;
  registryUrl?: string;
  llmsUrl?: string;
  docsBaseUrl?: string;
  githubBaseUrl?: string;
  items?: Record<string, ComponentManifestItemMeta>;
  components: ComponentManifestEntry[];
}

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: string | number | null;
  method?: string;
  params?: Record<string, unknown>;
}

function jsonRpcSuccess(id: string | number | null | undefined, result: unknown) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    result,
  };
}

function jsonRpcError(id: string | number | null | undefined, code: number, message: string) {
  return {
    jsonrpc: "2.0",
    id: id ?? null,
    error: { code, message },
  };
}

function mcpTextResult(text: string, isError = false) {
  return {
    content: [{ type: "text", text }],
    ...(isError ? { isError: true } : {}),
  };
}

function extractBriefTerms(brief: string): string[] {
  const lowered = brief.toLowerCase();
  const latinTerms = lowered
    .split(/[^a-z0-9-]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
  const cjkRuns = lowered.match(/[\u4e00-\u9fff]{2,}/g) ?? [];
  const cjkBigrams: string[] = [];
  for (const run of cjkRuns) {
    cjkBigrams.push(run);
    if (run.length > 2) {
      for (let i = 0; i < run.length - 1; i++) {
        cjkBigrams.push(run.slice(i, i + 2));
      }
    }
  }
  return [...new Set([...latinTerms, ...cjkBigrams])];
}

function scoreSystemForBrief(
  system: SystemManifestIndexEntry,
  brief: string,
  terms: readonly string[],
  modeFilter: string | undefined,
  platform: string | undefined
): { score: number; rationale: string[] } {
  const loweredBrief = brief.toLowerCase();
  const cluster = getSystemCluster(system);
  let score = 0;
  const rationale: string[] = [];

  // 1. Direct slug or name hit
  const enNameLower = system.name.en.toLowerCase();
  const zhNameLower = system.name.zh.toLowerCase();
  if (
    loweredBrief.includes(system.slug) ||
    loweredBrief.includes(enNameLower) ||
    (zhNameLower.length >= 2 && loweredBrief.includes(zhNameLower))
  ) {
    score += 32;
    rationale.push(`Direct name match ("${system.name.en}")`);
  }

  // 2. Direct tag, category, cluster, trait & tagline term overlap
  const tagSet = new Set((system.tags ?? []).map((t) => t.toLowerCase()));
  const traitText = [
    system.tagline.en,
    system.tagline.zh,
    system.shortTag?.en ?? "",
    system.shortTag?.zh ?? "",
    ...system.signatureTraits.en,
    ...system.signatureTraits.zh,
  ]
    .join(" ")
    .toLowerCase();

  const matchedTags: string[] = [];
  let traitMatches = 0;

  for (const term of terms) {
    if (system.category.toLowerCase().includes(term)) {
      score += 7;
    }
    if (cluster && cluster.includes(term)) {
      score += 8;
    }
    if (tagSet.has(term)) {
      score += 6;
      matchedTags.push(term);
    } else if (traitText.includes(term)) {
      score += 3;
      traitMatches++;
    }
  }

  if (matchedTags.length > 0) {
    rationale.push(`Matches tags: ${matchedTags.slice(0, 4).join(", ")}`);
  } else if (traitMatches > 0) {
    rationale.push(`Matches ${traitMatches} aesthetic keyword cue${traitMatches > 1 ? "s" : ""}`);
  }

  // 4. Polarity preference from explicit mode or brief hints
  const briefWantsDark = /\bdark\b|暗色|深色|夜间|黑底/.test(loweredBrief);
  const briefWantsLight = /\blight\b|亮色|浅色|白底|纸感/.test(loweredBrief);
  const desiredMode =
    modeFilter === "light" || modeFilter === "dark"
      ? modeFilter
      : briefWantsDark && !briefWantsLight
        ? "dark"
        : briefWantsLight && !briefWantsDark
          ? "light"
          : undefined;
  if (desiredMode && system.defaultMode === desiredMode) {
    score += 5;
    rationale.push(`Native ${desiredMode}-first polarity`);
  }

  // 4. Platform affinity (iOS, Android, Mini Program, Cross-Platform)
  if (platform && platform !== "web" && system.slug === "tone") {
    score += 12;
    rationale.push(
      `Official Tone UI flagship with ${platform} native token bridges plus atomic shadcn v3 Web components`
    );
  }

  // 6. Open-source provenance boost
  if (system.openSource) {
    const wantsOss = /\bopen[\s-]?source\b|\bmit\b|\bapache\b|开源/.test(loweredBrief);
    score += wantsOss ? 8 : 2;
    if (wantsOss) {
      rationale.push(`Open-source provenance (${system.openSource.spdx})`);
    }
  }

  if (rationale.length === 0) {
    rationale.push(
      cluster
        ? `${system.kind} in ${cluster} cluster (${system.defaultMode}-first)`
        : `${system.category} ${system.kind} (${system.defaultMode}-first)`
    );
  }

  return { score, rationale };
}

function stripCommentsForAudit(source: string): string {
  return source.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:])\/\/[^\n]*/g, "$1 ");
}

function stripCssCustomPropertyDefinitions(css: string): string {
  // Remove `--custom-prop: value;` declarations so token definitions aren't flagged as hardcoded colors
  return css.replace(/--[a-zA-Z0-9_-]+\s*:[^;{}]+;?/g, " ");
}

function findClosestTokenSuggestion(varName: string, declared: Set<string>): string | undefined {
  const parts = varName.replace(/^--/, "").split("-").filter(Boolean);
  const tail = parts[parts.length - 1] ?? "";
  if (!tail) return undefined;
  for (const candidate of declared) {
    if (candidate.endsWith(`-${tail}`) || candidate.includes(tail)) {
      return candidate;
    }
  }
  return undefined;
}

function resolveColorInput(raw: string, tokenMap: Map<string, string>): string {
  const trimmed = raw.trim();
  const varMatch = trimmed.match(/^var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,\s*([^)]+))?\s*\)$/);
  if (!varMatch) return trimmed;
  const resolved = tokenMap.get(varMatch[1]);
  if (resolved) return resolved.trim();
  if (varMatch[2]) return varMatch[2].trim();
  return trimmed;
}

async function executeMcpTool(
  c: AppContext,
  origin: string,
  name: string,
  args: Record<string, unknown>
) {
  if (name === "list_design_systems") {
    const items = filterSystems({
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
      cluster: typeof args.cluster === "string" ? args.cluster : undefined,
    }).map((s) => {
      const cluster = getSystemCluster(s);
      return {
        slug: s.slug,
        name: s.name,
        kind: s.kind,
        category: s.category,
        ...(cluster ? { cluster } : {}),
        defaultMode: s.defaultMode,
        supportsModes: s.supportsModes,
        tagline: s.tagline,
        ...(s.openSource ? { openSource: s.openSource } : {}),
        ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
        skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
        shadcnThemeRegistryUrl: `${origin}/r/${s.slug}/theme.json`,
      };
    });
    return mcpTextResult(JSON.stringify({ total: items.length, systems: items }, null, 2));
  }

  if (name === "search_design_systems") {
    const query = typeof args.query === "string" ? args.query : "";
    const maxLimit = Math.max(200, tonenoteManifestIndex.systems.length);
    const limit =
      typeof args.limit === "number" && args.limit > 0
        ? Math.min(maxLimit, Math.floor(args.limit))
        : 12;
    const matches = filterSystems({
      q: query,
      kind: typeof args.kind === "string" ? args.kind : undefined,
      mode: typeof args.mode === "string" ? args.mode : undefined,
      category: typeof args.category === "string" ? args.category : undefined,
      cluster: typeof args.cluster === "string" ? args.cluster : undefined,
    })
      .slice(0, limit)
      .map((s) => {
        const cluster = getSystemCluster(s);
        return {
          slug: s.slug,
          name: s.name,
          kind: s.kind,
          category: s.category,
          ...(cluster ? { cluster } : {}),
          defaultMode: s.defaultMode,
          tagline: s.tagline,
          signatureTraits: s.signatureTraits.en,
          ...(s.openSource ? { openSource: s.openSource } : {}),
          ...(s.references && s.references.length > 0 ? { references: s.references } : {}),
          skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
          shadcnThemeRegistryUrl: `${origin}/r/${s.slug}/theme.json`,
        };
      });
    return mcpTextResult(
      JSON.stringify({ query, total: matches.length, systems: matches }, null, 2)
    );
  }

  if (name === "get_system_skill") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);
    const rawSkill = await readPackAssetText(c, `${system.slug}/SKILL.md`);
    if (!rawSkill) return mcpTextResult(`SKILL.md unavailable for "${slug}".`, true);
    const includeCjk = Boolean(args.cjk);
    return mcpTextResult(
      renderSkillMd({ skillMd: rawSkill, manifest: system }, { origin, includeCjk })
    );
  }

  if (name === "get_system_file") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const file = typeof args.file === "string" ? args.file.replace(/^\/+/, "") : "";
    const includeCjk = Boolean(args.cjk);
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const allowedStaticFiles = new Set([
      "pack.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "tone.css",
      "tone-vanilla.js",
      "tone-sdk.js",
      "catalog.json",
      "a2ui-catalog.json",
      "tailwind-v4.css",
      "shadcn-theme.css",
      "tokens.json",
      "figma-variables.json",
      "primitives.tsx",
      "extensions.tsx",
      "showcase.tsx",
      ...system.scenes.filter((s) => s.id !== "primitives").map((s) => s.file),
    ]);
    if (!allowedStaticFiles.has(file)) {
      return mcpTextResult(
        `File "${file}" is not available for "${slug}". Allowed: ${[...allowedStaticFiles].join(", ")}`,
        true
      );
    }

    if (file === "catalog.json" || file === "a2ui-catalog.json") {
      const text = await readRegistryAssetText(c, `${system.slug}/${file}`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`Unable to read registry catalog "${slug}/${file}".`, true);
    }

    if (file === "tailwind-v4.css" || file === "shadcn-theme.css") {
      const css = await renderSystemThemeCss(
        c,
        system.slug,
        file === "tailwind-v4.css" ? "tailwind-v4" : "shadcn",
        includeCjk
      );
      return css ? mcpTextResult(css) : mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    }

    const text = await readPackAssetText(c, `${system.slug}/${file}`);
    if (!text) return mcpTextResult(`Unable to read "${slug}/${file}".`, true);
    if (file === "SKILL.md") {
      return mcpTextResult(
        renderSkillMd({ skillMd: text, manifest: system }, { origin, includeCjk })
      );
    }
    if (file === "DESIGN.md") {
      return mcpTextResult(renderDesignMd({ designMd: text }, { includeCjk }));
    }
    if (file === "tokens.css") {
      return mcpTextResult(appendCjkRulesToCss(text, includeCjk));
    }
    return mcpTextResult(text);
  }

  if (name === "get_tone_catalog") {
    const rawFormat = typeof args.format === "string" ? args.format.trim().toLowerCase() : "";
    const format = rawFormat === "a2ui" ? "a2ui" : "json-render";
    const file = format === "a2ui" ? "a2ui-catalog.json" : "catalog.json";
    const text = await readRegistryAssetText(c, `tone/${file}`);
    if (!text) {
      return mcpTextResult(`Tone UI catalog "${file}" is unavailable.`, true);
    }
    return mcpTextResult(text);
  }

  if (name === "get_design_tokens") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const format = typeof args.format === "string" ? args.format : "css";
    const includeCjk = Boolean(args.cjk);
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    if (format === "tailwind-v4" || format === "shadcn") {
      const css = await renderSystemThemeCss(c, system.slug, format, includeCjk);
      return css
        ? mcpTextResult(css)
        : mcpTextResult(`${format} theme CSS unavailable for "${slug}".`, true);
    }
    if (format === "dtcg") {
      const text = await readPackAssetText(c, `${system.slug}/tokens.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`DTCG tokens unavailable for "${slug}".`, true);
    }
    if (format === "figma") {
      const text = await readPackAssetText(c, `${system.slug}/figma-variables.json`);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`Figma variables unavailable for "${slug}".`, true);
    }
    if (format === "swiftui" || format === "compose" || format === "miniprogram") {
      const text = await renderSystemNativeTokens(c, system.slug, format);
      return text
        ? mcpTextResult(text)
        : mcpTextResult(`Native ${format} tokens unavailable for "${slug}".`, true);
    }
    const baseCss = await readPackAssetText(c, `${system.slug}/tokens.css`);
    if (!baseCss) return mcpTextResult(`tokens.css unavailable for "${slug}".`, true);
    return mcpTextResult(appendCjkRulesToCss(baseCss, includeCjk));
  }

  if (name === "search_components") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const query = typeof args.query === "string" ? args.query.trim() : "";
    const category = typeof args.category === "string" ? args.category.trim().toLowerCase() : "";
    const layer = typeof args.layer === "string" ? args.layer.trim().toUpperCase() : "";
    const rawLimit =
      typeof args.limit === "number" && Number.isFinite(args.limit)
        ? args.limit
        : DEFAULT_COMPONENT_SEARCH_LIMIT;
    const limit = Math.min(MAX_COMPONENT_SEARCH_LIMIT, Math.max(1, Math.floor(rawLimit)));
    const rawOffset =
      typeof args.offset === "number" && Number.isFinite(args.offset) ? args.offset : 0;
    const offset = Math.max(0, Math.floor(rawOffset));

    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const rawManifest = await readRegistryAssetText(c, `${system.slug}/manifest.json`);
    if (!rawManifest) {
      return mcpTextResult(`Component manifest is not published for "${slug}".`, true);
    }

    const manifest = JSON.parse(rawManifest) as ComponentManifestDoc;
    const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
    const matched = manifest.components.filter((comp) => {
      if (category && comp.category.toLowerCase() !== category) return false;
      if (layer && (comp.layer ?? "").toUpperCase() !== layer) return false;
      if (tokens.length > 0) {
        const hay = [
          comp.name,
          comp.kind,
          comp.category,
          comp.layer ?? "",
          comp.source,
          comp.registryItem,
          comp.description,
          comp.propsType ?? "",
          ...comp.props.map((p) => p.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!tokens.every((tok) => hay.includes(tok))) return false;
      }
      return true;
    });

    const page = matched.slice(offset, offset + limit);
    const hasMore = offset + page.length < matched.length;
    const docsBaseUrl = manifest.docsBaseUrl ?? `${origin}/r/${system.slug}/docs`;

    return mcpTextResult(
      JSON.stringify(
        {
          slug: system.slug,
          ...(query ? { query } : {}),
          ...(category ? { category } : {}),
          ...(layer ? { layer } : {}),
          total: matched.length,
          limit,
          offset,
          returned: page.length,
          hasMore,
          registryUrl: manifest.registryUrl ?? `${origin}/r/${system.slug}/registry.json`,
          llmsUrl: manifest.llmsUrl ?? `${origin}/r/${system.slug}/llms.txt`,
          docsBaseUrl,
          components: page.map((comp) => {
            const itemMeta = manifest.items?.[comp.registryItem];
            return {
              name: comp.name,
              kind: comp.kind,
              category: comp.category,
              ...(comp.layer ? { layer: comp.layer } : {}),
              source: comp.source,
              registryItem: comp.registryItem,
              ...(itemMeta?.docUrl ? { docUrl: itemMeta.docUrl } : {}),
              description: comp.description,
              propsCount: comp.props.length,
              props: comp.props.map((p) => p.name),
            };
          }),
        },
        null,
        2
      )
    );
  }

  if (name === "get_component_spec") {
    const slug = typeof args.slug === "string" ? args.slug : "";
    const compName = typeof args.name === "string" ? args.name.trim() : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);
    if (!compName) return mcpTextResult('Missing required "name" parameter.', true);

    const rawManifest = await readRegistryAssetText(c, `${system.slug}/manifest.json`);
    if (!rawManifest) {
      return mcpTextResult(`Component manifest is not published for "${slug}".`, true);
    }

    const manifest = JSON.parse(rawManifest) as ComponentManifestDoc;
    const lowerTarget = compName.toLowerCase();
    const tonePrefixedTarget = lowerTarget.startsWith("tone")
      ? lowerTarget
      : lowerTarget.startsWith("dh")
        ? `tone${lowerTarget.slice(2)}`
        : `tone${lowerTarget}`;
    const exact =
      manifest.components.find((comp) => comp.name === compName) ??
      manifest.components.find((comp) => comp.name.toLowerCase() === lowerTarget) ??
      manifest.components.find((comp) => comp.name.toLowerCase() === tonePrefixedTarget) ??
      manifest.components.find((comp) => comp.registryItem.toLowerCase() === lowerTarget);

    if (!exact) {
      const suggestions = manifest.components
        .filter((comp) => comp.name.toLowerCase().includes(lowerTarget))
        .slice(0, 6)
        .map((comp) => comp.name);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Call search_components({ slug: "${slug}" }) to browse available components.`;
      return mcpTextResult(`Component "${compName}" not found in "${slug}".${hint}`, true);
    }

    const itemMeta = manifest.items?.[exact.registryItem];
    const docsBaseUrl = manifest.docsBaseUrl ?? `${origin}/r/${system.slug}/docs`;
    const githubBaseUrl =
      manifest.githubBaseUrl ?? "https://github.com/realchendahuang/tonenote/blob/main";
    const framework =
      typeof args.framework === "string" ? args.framework.trim().toLowerCase() : "react";

    let domContract: unknown = undefined;
    const rawContracts = await readRegistryAssetText(c, `${system.slug}/contracts.json`);
    if (rawContracts) {
      try {
        const parsedContracts = JSON.parse(rawContracts) as {
          components?: Record<string, unknown>;
        };
        domContract = parsedContracts.components?.[exact.registryItem];
      } catch {
        domContract = undefined;
      }
    }

    const frameworkAdapter =
      framework === "vue"
        ? {
            framework: "vue",
            cssBundleUrl: `${origin}/packs/${system.slug}/tone.css`,
            vueRegistryUrl: `${origin}/r/${system.slug}-vue/registry.json`,
            vueItemUrl: `${origin}/r/${system.slug}-vue/${exact.registryItem}.json`,
            installCommand: `npx shadcn-vue@latest add ${origin}/r/${system.slug}-vue/${exact.registryItem}.json`,
            stackMapping: {
              tokensAndCss: `${origin}/packs/${system.slug}/tone.css`,
              headless: "reka-ui",
              motion: "motion-v + CSS @starting-style",
              icons: "lucide-vue-next",
            },
          }
        : framework === "svelte"
          ? {
              framework: "svelte",
              cssBundleUrl: `${origin}/packs/${system.slug}/tone.css`,
              contractsUrl: `${origin}/r/${system.slug}/contracts.json`,
              stackMapping: {
                tokensAndCss: `${origin}/packs/${system.slug}/tone.css`,
                headless: "bits-ui",
                motion: "svelte/transition + CSS @starting-style",
                icons: "lucide-svelte",
              },
            }
          : framework === "vanilla"
            ? {
                framework: "vanilla",
                cssBundleUrl: `${origin}/packs/${system.slug}/tone.css`,
                vanillaRuntimeUrl: `${origin}/packs/${system.slug}/tone-vanilla.js`,
                contractsUrl: `${origin}/r/${system.slug}/contracts.json`,
                stackMapping: {
                  tokensAndCss: `${origin}/packs/${system.slug}/tone.css`,
                  runtime: `${origin}/packs/${system.slug}/tone-vanilla.js`,
                  icons: "lucide SVG",
                },
              }
            : {
                framework: "react",
                cssBundleUrl: `${origin}/packs/${system.slug}/tone.css`,
                installCommand: `npx shadcn@latest add ${origin}/r/${system.slug}/${exact.registryItem}.json`,
                stackMapping: {
                  tokensAndCss: `${origin}/packs/${system.slug}/tokens.css`,
                  headless: "@base-ui/react",
                  motion: "motion/react + CSS @starting-style",
                  icons: "lucide-react",
                },
              };

    return mcpTextResult(
      JSON.stringify(
        {
          slug: system.slug,
          ...exact,
          docUrl: itemMeta?.docUrl ?? `${docsBaseUrl}/${exact.registryItem}.md`,
          githubUrl:
            itemMeta?.githubUrl ??
            `${githubBaseUrl}/registry/systems/brands/${system.slug}/${exact.source}`,
          ...(itemMeta?.githubRawUrl ? { githubRawUrl: itemMeta.githubRawUrl } : {}),
          ...(itemMeta?.repoPath ? { repoPath: itemMeta.repoPath } : {}),
          registryUrl: manifest.registryUrl ?? `${origin}/r/${system.slug}/registry.json`,
          vueRegistryUrl: `${origin}/r/${system.slug}-vue/registry.json`,
          contractsUrl: `${origin}/r/${system.slug}/contracts.json`,
          llmsUrl: manifest.llmsUrl ?? `${origin}/r/${system.slug}/llms.txt`,
          frameworkAdapter,
          ...(domContract ? { domContract } : {}),
        },
        null,
        2
      )
    );
  }

  if (name === "recommend_design_system") {
    const brief = typeof args.brief === "string" ? args.brief.trim() : "";
    if (!brief) {
      return mcpTextResult('Missing required "brief" parameter.', true);
    }
    const kind = typeof args.kind === "string" ? args.kind.trim().toLowerCase() : "all";
    const mode = typeof args.mode === "string" ? args.mode.trim().toLowerCase() : "all";
    const platform = typeof args.platform === "string" ? args.platform.trim().toLowerCase() : "web";
    const limit =
      typeof args.limit === "number" && args.limit > 0
        ? Math.min(20, Math.max(1, Math.floor(args.limit)))
        : 5;

    const candidates = filterSystems({ kind, mode });
    const terms = extractBriefTerms(brief);

    const ranked = candidates
      .map((system) => {
        const { score, rationale } = scoreSystemForBrief(system, brief, terms, mode, platform);
        return { system, score, rationale };
      })
      .sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (a.system.slug === "tone") return -1;
        if (b.system.slug === "tone") return 1;
        return a.system.id.localeCompare(b.system.id);
      })
      .slice(0, limit);

    const recommendations = ranked.map((entry, idx) => {
      const s = entry.system;
      const cluster = getSystemCluster(s);
      const shadcnInstallCmd =
        s.slug === "tone"
          ? `npx shadcn@latest add ${origin}/r/tone/base.json ${origin}/r/tone/button.json`
          : `npx shadcn@latest add ${origin}/r/${s.slug}/theme.json`;
      return {
        rank: idx + 1,
        score: entry.score,
        id: s.id,
        slug: s.slug,
        name: s.name,
        kind: s.kind,
        category: s.category,
        ...(cluster ? { cluster } : {}),
        defaultMode: s.defaultMode,
        supportsModes: s.supportsModes,
        tagline: s.tagline,
        swatches: s.swatches,
        ...(s.openSource ? { openSource: s.openSource } : {}),
        rationale: entry.rationale,
        shadcnInstallCmd,
        skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
        nativeTokens:
          s.slug === "tone"
            ? {
                swiftui: `${origin}/r/tone/native/ToneTokens.swift`,
                compose: `${origin}/r/tone/native/ToneTheme.kt`,
                miniprogram: `${origin}/r/tone/native/tone.wxss`,
              }
            : {
                swiftui: `${origin}/packs/${s.slug}/native/Tokens.swift`,
                compose: `${origin}/packs/${s.slug}/native/Theme.kt`,
                miniprogram: `${origin}/packs/${s.slug}/native/tokens.wxss`,
              },
      };
    });

    return mcpTextResult(
      JSON.stringify(
        {
          brief,
          filters: { kind, mode, platform, limit },
          totalCandidates: candidates.length,
          recommendations,
        },
        null,
        2
      )
    );
  }

  if (name === "audit_ui_compliance") {
    const slug = typeof args.slug === "string" ? args.slug.trim() : "";
    const system = findSystem(slug);
    if (!system) return mcpTextResult(`Unknown design system slug "${slug}".`, true);

    const [packJson, tokensCss] = await Promise.all([
      readPackAssetText(c, `${system.slug}/pack.json`),
      readPackAssetText(c, `${system.slug}/tokens.css`),
    ]);
    if (!packJson || !tokensCss) {
      return mcpTextResult(`Design tokens unavailable for "${slug}".`, true);
    }

    const manifest = JSON.parse(packJson) as SystemManifest;
    const cssInput = typeof args.css === "string" ? args.css : "";
    const codeInput = typeof args.code === "string" ? args.code : "";
    const submittedPairs = Array.isArray(args.colorPairs)
      ? (args.colorPairs as Array<{ name?: unknown; foreground?: unknown; background?: unknown }>)
      : [];

    // 1. Build declared CSS variable set (pack tokens.css + locally declared vars in submitted css)
    const declaredVars = new Set<string>();
    const varDeclRegex = /(--[a-zA-Z0-9_-]+)\s*:/g;
    for (const match of tokensCss.matchAll(varDeclRegex)) {
      declaredVars.add(match[1]);
    }
    for (const match of cssInput.matchAll(varDeclRegex)) {
      declaredVars.add(match[1]);
    }

    // 2. Check (a): Undefined var(--...) references in css and code
    const undefinedVarMap = new Map<string, { variable: string; suggestion?: string }>();
    const combinedForVars = `${stripCommentsForAudit(cssInput)}\n${stripCommentsForAudit(codeInput)}`;
    const varRefRegex = /var\(\s*(--[a-zA-Z0-9_-]+)(?:\s*,[^)]*)?\)/g;
    for (const match of combinedForVars.matchAll(varRefRegex)) {
      const refName = match[1];
      if (refName.startsWith("--tw-") || declaredVars.has(refName)) continue;
      if (!undefinedVarMap.has(refName)) {
        undefinedVarMap.set(refName, {
          variable: refName,
          suggestion: findClosestTokenSuggestion(refName, declaredVars),
        });
      }
    }
    const undefinedVars = [...undefinedVarMap.values()];

    // 3. Check (b): Hardcoded hex/rgb/hsl color literals outside token definitions
    const strippedCssForLiterals = stripCssCustomPropertyDefinitions(
      stripCommentsForAudit(cssInput)
    );
    const strippedCodeForLiterals = stripCommentsForAudit(codeInput);
    const colorLiteralRegex = /(#[0-9a-fA-F]{3,8}\b|\brgba?\(\s*[^)]+\)|\bhsla?\(\s*[^)]+\))/gi;
    const hardcodedSet = new Set<string>();
    for (const source of [strippedCssForLiterals, strippedCodeForLiterals]) {
      for (const match of source.matchAll(colorLiteralRegex)) {
        const literal = match[1].trim();
        // Skip URL fragment hashes like #section or non-color 5/7-digit hex lengths
        if (literal.startsWith("#")) {
          const hexLen = literal.length - 1;
          if (hexLen !== 3 && hexLen !== 4 && hexLen !== 6 && hexLen !== 8) continue;
        }
        hardcodedSet.add(literal);
      }
    }
    const hardcodedColors = [...hardcodedSet];

    // 4. Check (c): RFC 2119 Brand House compliance rules (MUST failures + SHOULD advisories, with exact lines & TONE-017)
    const brandRuleAudit = auditBrandComplianceRules({
      slug: system.slug,
      css: cssInput,
      code: codeInput,
      declaredVars,
    });
    const bannedUtilities = brandRuleAudit.violations.filter((v) => v.level === "MUST");
    const advisories = brandRuleAudit.violations.filter((v) => v.level === "SHOULD");

    // 5. Check (d): WCAG 2.1 AA contrast audit
    const { light: lightVarMap, dark: darkOnlyVarMap } = extractCssVariablesByMode(tokensCss);
    const mergedTokenMap = new Map<string, string>(lightVarMap);
    for (const [k, v] of darkOnlyVarMap.entries()) {
      mergedTokenMap.set(k, v);
    }

    interface ContrastPairInput {
      name: string;
      foreground: string;
      background: string;
    }

    const pairsToCheck: ContrastPairInput[] = [];
    if (submittedPairs.length > 0) {
      for (let idx = 0; idx < submittedPairs.length; idx++) {
        const rawPair = submittedPairs[idx];
        if (typeof rawPair?.foreground !== "string" || typeof rawPair?.background !== "string") {
          continue;
        }
        pairsToCheck.push({
          name:
            typeof rawPair.name === "string" && rawPair.name.trim()
              ? rawPair.name.trim()
              : `Pair #${idx + 1}`,
          foreground: resolveColorInput(rawPair.foreground, mergedTokenMap),
          background: resolveColorInput(rawPair.background, mergedTokenMap),
        });
      }
    } else {
      const extracted = extractBrandTokens({ manifest, tokensCss });
      pairsToCheck.push(
        {
          name: "Light · Foreground on Background",
          foreground: extracted.light.foreground,
          background: extracted.light.background,
        },
        {
          name: "Light · Card Foreground on Card",
          foreground: extracted.light.cardForeground,
          background: extracted.light.card,
        },
        {
          name: "Light · Primary Foreground on Primary",
          foreground: extracted.light.primaryForeground,
          background: extracted.light.primary,
        },
        {
          name: "Light · Muted Foreground on Background",
          foreground: extracted.light.mutedForeground,
          background: extracted.light.background,
        },
        {
          name: "Dark · Foreground on Background",
          foreground: extracted.dark.foreground,
          background: extracted.dark.background,
        },
        {
          name: "Dark · Card Foreground on Card",
          foreground: extracted.dark.cardForeground,
          background: extracted.dark.card,
        },
        {
          name: "Dark · Primary Foreground on Primary",
          foreground: extracted.dark.primaryForeground,
          background: extracted.dark.primary,
        },
        {
          name: "Dark · Muted Foreground on Background",
          foreground: extracted.dark.mutedForeground,
          background: extracted.dark.background,
        }
      );
    }

    const contrastResults = pairsToCheck.map((pair) => {
      const audit = computeWcagContrast(pair.foreground, pair.background);
      const suggestedForeground = audit.passesAA
        ? undefined
        : pickReadableForeground(pair.background);
      return {
        name: pair.name,
        foreground: pair.foreground,
        background: pair.background,
        ratio: audit.ratio,
        formatted: audit.formatted,
        grade: audit.grade,
        passesAA: audit.passesAA,
        passesAAA: audit.passesAAA,
        passesAALarge: audit.passesAALarge,
        ...(suggestedForeground ? { suggestedForeground } : {}),
      };
    });

    const contrastFailures = contrastResults.filter((p) => !p.passesAA);
    const undefinedPassed = undefinedVars.length === 0;
    const hardcodedPassed = hardcodedColors.length === 0;
    const bannedPassed = bannedUtilities.length === 0;
    const contrastPassed = contrastFailures.length === 0;
    const overallPassed = undefinedPassed && hardcodedPassed && bannedPassed && contrastPassed;

    const fixes: string[] = [];
    for (const item of undefinedVars) {
      fixes.push(
        item.suggestion
          ? `Replace undefined CSS variable \`var(${item.variable})\` with declared token \`var(${item.suggestion})\`.`
          : `Replace undefined CSS variable \`var(${item.variable})\` with a declared token from ${origin}/packs/${system.slug}/tokens.css.`
      );
    }
    if (hardcodedColors.length > 0) {
      fixes.push(
        `Replace ${hardcodedColors.length} hardcoded color literal(s) (${hardcodedColors.slice(0, 5).join(", ")}) with semantic CSS custom properties from ${system.slug}/tokens.css.`
      );
    }
    for (const item of bannedUtilities) {
      const loc = item.line !== undefined ? ` (line ${item.line})` : "";
      fixes.push(`[${item.ruleId} · ${item.level}]${loc} ${item.message}`);
    }
    for (const item of advisories) {
      const loc = item.line !== undefined ? ` (line ${item.line})` : "";
      fixes.push(`[${item.ruleId} · ${item.level}]${loc} ${item.message}`);
    }
    for (const pair of contrastFailures) {
      fixes.push(
        `Increase contrast for "${pair.name}" (${pair.foreground} on ${pair.background} = ${pair.formatted}, below 4.50:1 WCAG AA); try foreground ${pair.suggestedForeground ?? "#0a0a0a"}.`
      );
    }

    return mcpTextResult(
      JSON.stringify(
        {
          slug: system.slug,
          systemName: manifest.name.en,
          passed: overallPassed,
          summary: {
            declaredTokenCount: declaredVars.size,
            undefinedVarCount: undefinedVars.length,
            hardcodedColorCount: hardcodedColors.length,
            bannedUtilityCount: bannedUtilities.length,
            advisoryCount: advisories.length,
            contrastPairsChecked: contrastResults.length,
            contrastFailures: contrastFailures.length,
          },
          checks: {
            undefinedVars: { passed: undefinedPassed, items: undefinedVars },
            hardcodedColors: { passed: hardcodedPassed, items: hardcodedColors },
            bannedUtilities: { passed: bannedPassed, items: bannedUtilities },
            advisories: { items: advisories },
            wcagContrast: {
              passed: contrastPassed,
              source: submittedPairs.length > 0 ? "submitted" : "default-palette",
              pairs: contrastResults,
            },
          },
          fixes,
        },
        null,
        2
      )
    );
  }

  return mcpTextResult(`Unknown MCP tool "${name}".`, true);
}

async function readMcpResource(
  c: AppContext,
  origin: string,
  uri: string
): Promise<
  { contents: Array<{ uri: string; mimeType: string; text: string }> } | { error: string }
> {
  if (uri === "tonenote://systems") {
    const systems = tonenoteManifestIndex.systems.map((s) => {
      const cluster = getSystemCluster(s);
      return {
        id: s.id,
        slug: s.slug,
        name: s.name,
        kind: s.kind,
        category: s.category,
        ...(cluster ? { cluster } : {}),
        defaultMode: s.defaultMode,
        supportsModes: s.supportsModes,
        tagline: s.tagline,
        swatches: s.swatches,
        skillUri: `tonenote://packs/${s.slug}/SKILL.md`,
        skillUrl: `${origin}/packs/${s.slug}/SKILL.md`,
        shadcnThemeRegistryUrl: `${origin}/r/${s.slug}/theme.json`,
      };
    });
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              generatedAt: tonenoteManifestIndex.generatedAt,
              contentHash: tonenoteManifestIndex.contentHash,
              total: systems.length,
              systems,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  const catalogMatch = uri.match(
    /^tonenote:\/\/r\/([a-z0-9-]+)\/(catalog\.json|a2ui-catalog\.json)$/i
  );
  if (catalogMatch) {
    const slug = catalogMatch[1];
    const catalogFile = catalogMatch[2];
    const system = findSystem(slug);
    if (!system) {
      return { error: `Unknown design system slug "${slug}" in resource URI.` };
    }
    const text = await readRegistryAssetText(c, `${system.slug}/${catalogFile}`);
    if (!text) {
      return { error: `Catalog resource unavailable: ${uri}` };
    }
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text,
        },
      ],
    };
  }

  const docMatch = uri.match(/^tonenote:\/\/r\/([a-z0-9-]+)\/docs\/([a-z0-9_-]+\.md)$/i);
  if (docMatch) {
    const slug = docMatch[1];
    const docFile = docMatch[2];
    const system = findSystem(slug);
    if (!system) {
      return { error: `Unknown design system slug "${slug}" in resource URI.` };
    }
    const text = await readRegistryAssetText(c, `${system.slug}/docs/${docFile}`);
    if (!text) {
      return { error: `Component doc resource unavailable: ${uri}` };
    }
    return {
      contents: [
        {
          uri,
          mimeType: "text/markdown",
          text,
        },
      ],
    };
  }

  const packMatch = uri.match(/^tonenote:\/\/packs\/([a-z0-9-]+)\/([^/?#]+)(?:\?(.*))?$/);
  if (!packMatch) {
    return { error: `Unsupported resource URI: ${uri}` };
  }

  const slug = packMatch[1];
  const file = packMatch[2];
  const queryString = packMatch[3] ?? "";
  const searchParams = new URLSearchParams(queryString);
  const includeCjk = searchParams.get("cjk") === "1" || searchParams.get("cjk") === "true";

  const system = findSystem(slug);
  if (!system) {
    return { error: `Unknown design system slug "${slug}" in resource URI.` };
  }

  const fileSpec = RESOURCE_PACK_FILE_MAP.get(file);
  if (!fileSpec) {
    return {
      error: `Unsupported pack file "${file}". Allowed: ${RESOURCE_PACK_FILES.map((f) => f.file).join(", ")}`,
    };
  }

  let text: string | null = null;
  if (file === "tailwind-v4.css" || file === "shadcn-theme.css") {
    text = await renderSystemThemeCss(
      c,
      system.slug,
      file === "tailwind-v4.css" ? "tailwind-v4" : "shadcn",
      includeCjk
    );
  } else {
    const raw = await readPackAssetText(c, `${system.slug}/${file}`);
    if (raw) {
      if (file === "SKILL.md") {
        text = renderSkillMd({ skillMd: raw, manifest: system }, { origin, includeCjk });
      } else if (file === "DESIGN.md") {
        text = renderDesignMd({ designMd: raw }, { includeCjk });
      } else if (file === "tokens.css") {
        text = appendCjkRulesToCss(raw, includeCjk);
      } else {
        text = raw;
      }
    }
  }

  if (!text) {
    return { error: `Pack resource unavailable: ${uri}` };
  }

  return {
    contents: [
      {
        uri,
        mimeType: fileSpec.mimeType,
        text,
      },
    ],
  };
}

function buildMcpPromptResult(
  origin: string,
  name: string,
  rawArgs: Record<string, unknown>
):
  | {
      description: string;
      messages: Array<{ role: "user"; content: { type: "text"; text: string } }>;
    }
  | { error: string } {
  const getArg = (key: string): string =>
    typeof rawArgs[key] === "string" ? rawArgs[key].trim() : "";

  if (name === "apply-design-system") {
    const slug = getArg("slug");
    if (!slug) {
      return { error: 'Prompt "apply-design-system" requires argument "slug".' };
    }
    const system = findSystem(slug);
    if (!system) {
      return { error: `Unknown design system slug "${slug}".` };
    }
    const target = getArg("target") || "the requested UI view";
    const platform = getArg("platform") || "web";
    const rawFramework = getArg("framework").toLowerCase();
    const framework =
      rawFramework === "vue" ||
      rawFramework === "svelte" ||
      rawFramework === "vanilla" ||
      rawFramework === "html"
        ? rawFramework === "html"
          ? "vanilla"
          : rawFramework
        : "react";
    const cjkEnabled = getArg("cjk") === "true" || getArg("cjk") === "1";
    const cjkFlag = cjkEnabled ? "?cjk=1" : "";

    const isTone = system.slug === "tone";
    const webTokenHint =
      framework === "vue"
        ? `\n3. Load Tone UI's framework-agnostic CSS recipes \`${origin}/packs/${system.slug}/tone.css${cjkFlag}\` + \`${origin}/packs/${system.slug}/tailwind-v4.css${cjkFlag}\` (or \`shadcn-theme.css\`) in your Vue 3 / Nuxt root stylesheet.`
        : framework === "svelte"
          ? `\n3. Load Tone UI's framework-agnostic CSS recipes \`${origin}/packs/${system.slug}/tone.css${cjkFlag}\` + \`${origin}/packs/${system.slug}/tailwind-v4.css${cjkFlag}\` in your Svelte 5 root stylesheet.`
          : framework === "vanilla"
            ? `\n3. Load Tone UI's zero-build pure CSS & Vanilla JS bundle: \`<link rel="stylesheet" href="${origin}/packs/${system.slug}/tone.css${cjkFlag}">\` and optional \`<script type="module" src="${origin}/packs/${system.slug}/tone-vanilla.js"></script>\`.`
            : `\n3. Install tokens via \`npx shadcn@latest add ${origin}/r/${system.slug}/${isTone ? "base.json" : "theme.json"}\` or fetch \`${origin}/packs/${system.slug}/tokens.css${cjkFlag}\` + \`${origin}/packs/${system.slug}/tone.css${cjkFlag}\` and \`${origin}/packs/${system.slug}/tailwind-v4.css${cjkFlag}\`.`;

    const nativeHint =
      platform === "ios"
        ? `\n3. Call \`get_design_tokens({ slug: "${system.slug}", format: "swiftui" })\` or fetch \`${origin}${isTone ? "/r/tone/native/ToneTokens.swift" : `/packs/${system.slug}/native/Tokens.swift`}\`.`
        : platform === "android"
          ? `\n3. Call \`get_design_tokens({ slug: "${system.slug}", format: "compose" })\` or fetch \`${origin}${isTone ? "/r/tone/native/ToneTheme.kt" : `/packs/${system.slug}/native/Theme.kt`}\`.`
          : platform === "miniprogram"
            ? `\n3. Call \`get_design_tokens({ slug: "${system.slug}", format: "miniprogram" })\` or fetch \`${origin}${isTone ? "/r/tone/native/tone.wxss" : `/packs/${system.slug}/native/tokens.wxss`}\`.`
            : webTokenHint;

    const componentStep = isTone
      ? framework === "vue"
        ? `4. Discover components via \`search_components({ slug: "tone", query })\` and \`get_component_spec({ slug: "tone", name, framework: "vue" })\`. Install Vue 3 SFC components from \`${origin}/r/tone-vue/<item>.json\` (see \`${origin}/r/tone-vue/registry.json\`) or author idiomatic Vue 3 SFCs targeting Tone DOM Contract v1 (\`${origin}/r/tone/contracts.json\`) with \`reka-ui\` + \`motion-v\` + \`lucide-vue-next\`. NEVER copy React JSX or \`@base-ui/react\` into \`.vue\` files.`
        : framework === "svelte"
          ? `4. Discover components via \`search_components({ slug: "tone", query })\` and \`get_component_spec({ slug: "tone", name, framework: "svelte" })\`. Author Svelte 5 components targeting Tone DOM Contract v1 (\`${origin}/r/tone/contracts.json\`, \`.tone-*\` classes + \`data-variant\`/\`data-size\`/\`data-state\`) with \`bits-ui\` + \`lucide-svelte\`.`
          : framework === "vanilla"
            ? `4. Use Tone DOM Contract v1 (\`${origin}/r/tone/contracts.json\`) directly in semantic HTML (\`.tone-btn\`, \`.tone-card\`, \`.tone-dialog-content\`, \`data-variant\`, \`data-size\`, \`data-state\`) enhanced progressively by \`${origin}/packs/tone/tone-vanilla.js\`.`
            : `4. Discover components on demand via \`search_components({ slug: "tone", query })\` and \`get_component_spec({ slug: "tone", name, framework: "react" })\`, read only the needed per-component Markdown docs at \`${origin}/r/tone/docs/<item>.md\` (or \`${origin}/r/tone/manifest.json\`), and install atomic items via \`npx shadcn@latest add ${origin}/r/tone/<item>.json\`.`
      : `4. Inspect component metadata at \`${origin}/r/${system.slug}/manifest.json\` or fetch only the specific pack files needed for the task.`;

    return {
      description: `Apply ${system.name.en} (${system.slug}) design system to ${target}`,
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Apply the **${system.name.en}** (\`${system.slug}\`, ${system.defaultMode}-first ${system.kind}) design system from ToneNote to build/restyle ${target} for platform \`${platform}\`${platform === "web" ? ` (framework: \`${framework}\`)` : ""}.

Follow this progressive context workflow:
1. Read \`tonenote://packs/${system.slug}/SKILL.md\` (or call \`get_system_skill({ slug: "${system.slug}", cjk: ${cjkEnabled} })\`) first to align on aesthetic redlines and layout rhythm.
2. Read \`tonenote://packs/${system.slug}/DESIGN.md\` for typography, motion, surface elevation, and polarity rules.${nativeHint}
${componentStep}
5. Run a dedicated **Copy Diet Pass** across every touched file: delete all redundant subtitles, card descriptions, settings filler sentences ("Manage your ... here", "在这里管理您的…"), \`01 ·\` numbered eyebrows, ALL-CAPS wide-tracked tags, and \`<p className="text-xs">\`.
6. Before finishing, call \`audit_ui_compliance({ slug: "${system.slug}", css, code })\` on **every** edited file until 0 MUST violations (\`TONE-001\`–\`TONE-017\`: zero leftover Tailwind default gray/slate/zinc/white palette classes, zero undefined \`--tone-*\` vars, zero hardcoded colors, zero double-dimming, zero AI-slop copy, zero \`@radix-ui/asChild\`, no \`transition-all\`, 12px floor, and WCAG 2.1 AA contrast).`,
          },
        },
      ],
    };
  }

  if (name === "migrate-to-tone-ui") {
    const stack = getArg("stack") || "React + Tailwind CSS v4 + shadcn/ui";
    const explicitFw = getArg("framework").toLowerCase();
    const detectedFw =
      explicitFw ||
      (/vue|nuxt/i.test(stack)
        ? "vue"
        : /svelte/i.test(stack)
          ? "svelte"
          : /html|vanilla|htmx|astro|django|rails|laravel/i.test(stack)
            ? "vanilla"
            : "react");
    const scope = getArg("scope") || "the application";
    const installStep =
      detectedFw === "vue"
        ? `2. Load Tone UI's framework-agnostic pure CSS recipes (\`${origin}/packs/tone/tone.css\`) + Tailwind bridge (\`${origin}/packs/tone/tailwind-v4.css\`), and pull Vue 3 SFC components from \`${origin}/r/tone-vue/registry.json\` (\`npx shadcn-vue@latest add ${origin}/r/tone-vue/button.json ${origin}/r/tone-vue/dialog.json\`) paired with \`reka-ui\`, \`motion-v\`, and \`lucide-vue-next\`.`
        : detectedFw === "svelte"
          ? `2. Load Tone UI's framework-agnostic pure CSS recipes (\`${origin}/packs/tone/tone.css\`) + Tailwind bridge (\`${origin}/packs/tone/tailwind-v4.css\`), and follow Tone DOM Contract v1 (\`${origin}/r/tone/contracts.json\`) with \`bits-ui\` and \`lucide-svelte\`.`
          : detectedFw === "vanilla"
            ? `2. Load Tone UI's zero-build pure Web Core (\`${origin}/packs/tone/tone.css\` and \`${origin}/packs/tone/tone-vanilla.js\`), and author semantic HTML matching Tone DOM Contract v1 (\`${origin}/r/tone/contracts.json\`).`
            : `2. Install base tokens plus only the atomic UI components and modular kits needed from the shadcn v3 custom registry:
   \`npx shadcn@latest add ${origin}/r/tone/base.json ${origin}/r/tone/button.json ${origin}/r/tone/dialog.json\`
   (Browse all atomic \`ui/*.json\` and modular kits in \`${origin}/r/tone/registry.json\` or per-component docs at \`${origin}/r/tone/docs/<item>.md\`; native token bridges: \`${origin}/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}\`).`;

    return {
      description: `Migrate ${scope} (${stack}) to Tone UI v12.0`,
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Migrate ${scope} (current stack: ${stack}; target adapter: \`${detectedFw}\`) to **Tone UI v12.0** (\`slug="tone"\`), ToneNote's official framework-agnostic Brand House design system.

Execution steps:
1. Fetch Tone UI's entry skill via \`get_system_skill({ slug: "tone", cjk: true })\` and review \`${origin}/r/tone/llms.txt\` + \`${origin}/r/tone/contracts.json\`.
${installStep}
3. Use \`search_components({ slug: "tone", query })\` and \`get_component_spec({ slug: "tone", name, framework: "${detectedFw}" })\` to map legacy UI components to Tone UI primitives without bloating context.
4. Enforce Tone UI invariants: Radix Sand warm-alabaster canvas (#f7f7f5 lifting #ffffff cards with whisper-soft elevation / #111110 Dark) with 90/9/1 color restraint, Pure Ink Monochrome default accent (#1a1a17 Light / #eeeeec Dark, or WCAG-verified OKLCH derivation), monochrome primary CTAs, sculptural desktop controls (40×22 Switch, 6px Slider + 18px orb, 16px Checkbox), Apple G² continuous squircle corners (--tone-corner-shape: superellipse(1.75)) + concentric radii, Shadow-Border & dark 1px top specular catchlights, pure CSS refined glass strictly on floating overlays (zero WebGL2, data-tone-surface="solid" fallback), host-bundled curated cross-OS typography via \`/r/tone/fonts.json?preset=misans|harmony|oppo|system\` (Instrument Sans Display + Inter v4.1 opsz + MiSans VF default / HarmonyOS Sans / OPPO Sans 4.0 + IBM Plex Mono; NEVER hotlink \`tonenote.chendahuang.com/fonts/*\`; strict 3-tier 400/500/600 weight charter with 400 on single-line switches/checkboxes/radios, \`font-sans tone-tabular\` for ordinary UI numbers and \`--tone-font-mono\` strictly for code/hex/versions/kbd/OTP, language-aware \`--tone-tracking-*\`, global \`antialiased\`, 15px body, hard 12px typography floor with zero sub-12px / --tone-text-2xs / micro uppercase eyebrows, zero serif UI / Cal Sans), 1.5–1.75px optical icons, zero explanatory filler subtitles, and zero \`transition-all\`.
5. Run a dedicated **Copy Diet Pass** across every migrated file: remove all redundant explanatory subtitles, card/settings descriptions, \`01 ·\` prefixes, ALL-CAPS wide-tracked eyebrows, and \`12px\` \`<p>\` captions.
6. Run \`audit_ui_compliance({ slug: "tone", css, code })\` (or \`tone.mjs audit src/\`) on **all** migrated files (\`.tsx\`, \`.vue\`, \`.svelte\`, \`.html\`, \`.css\`) until 0 MUST violations (\`TONE-001\`–\`TONE-017\`) remain — never stop half-migrated.`,
          },
        },
      ],
    };
  }

  if (name === "audit-ui-compliance") {
    const slug = getArg("slug");
    if (!slug) {
      return { error: 'Prompt "audit-ui-compliance" requires argument "slug".' };
    }
    const system = findSystem(slug);
    if (!system) {
      return { error: `Unknown design system slug "${slug}".` };
    }
    const focus =
      getArg("focus") || "token hygiene, hardcoded colors, banned utilities, and WCAG AA contrast";
    return {
      description: `Audit UI compliance against ${system.name.en} (${system.slug})`,
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Audit the target UI code and stylesheets against **${system.name.en}** (\`${system.slug}\`), focusing on: ${focus}.

Steps:
1. Read \`tonenote://packs/${system.slug}/tokens.css\` and \`tonenote://packs/${system.slug}/DESIGN.md\` to establish the ground-truth design token contract.
2. Call \`audit_ui_compliance({ slug: "${system.slug}", css, code, colorPairs })\` with the project's CSS, TSX/JSX code, and any custom foreground/background color pairs.
3. For every failing check, propose minimal, exact code diffs replacing undefined \`var(--...)\`, hardcoded hex/rgb literals, \`transition-all\`, and low-contrast color pairs.`,
          },
        },
      ],
    };
  }

  return { error: `Unknown prompt "${name}".` };
}

interface SingleRpcOutcome {
  httpStatus: 200 | 202 | 400 | 404;
  body: Record<string, unknown> | null;
}

async function handleSingleRpc(
  c: AppContext,
  origin: string,
  payload: unknown
): Promise<SingleRpcOutcome> {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return {
      httpStatus: 400,
      body: jsonRpcError(null, -32600, "Invalid Request: expected JSON-RPC object"),
    };
  }

  const req = payload as JsonRpcRequest;
  const { id, method, params } = req;

  if (typeof method !== "string" || !method) {
    return {
      httpStatus: 400,
      body: jsonRpcError(id, -32600, "Invalid Request: missing method"),
    };
  }

  if (method === "initialize") {
    return {
      httpStatus: 200,
      body: jsonRpcSuccess(id, {
        protocolVersion: MCP_PROTOCOL_VERSION,
        capabilities: {
          tools: {},
          resources: {},
          prompts: {},
        },
        serverInfo: {
          name: "tonenote",
          version: MCP_SERVER_VERSION,
        },
      }),
    };
  }

  if (method === "notifications/initialized" || method.startsWith("notifications/")) {
    return { httpStatus: 202, body: null };
  }

  if (method === "ping") {
    return { httpStatus: 200, body: jsonRpcSuccess(id, {}) };
  }

  if (method === "tools/list") {
    return { httpStatus: 200, body: jsonRpcSuccess(id, { tools: MCP_TOOLS }) };
  }

  if (method === "tools/call") {
    const toolName = typeof params?.name === "string" ? params.name : "";
    const toolArgs =
      params?.arguments && typeof params.arguments === "object"
        ? (params.arguments as Record<string, unknown>)
        : {};
    if (!toolName) {
      return {
        httpStatus: 400,
        body: jsonRpcError(id, -32602, "Invalid params: missing tool name"),
      };
    }
    const result = await executeMcpTool(c, origin, toolName, toolArgs);
    return { httpStatus: 200, body: jsonRpcSuccess(id, result) };
  }

  if (method === "resources/list") {
    return {
      httpStatus: 200,
      body: jsonRpcSuccess(id, { resources: MCP_STATIC_RESOURCES }),
    };
  }

  if (method === "resources/templates/list") {
    return {
      httpStatus: 200,
      body: jsonRpcSuccess(id, { resourceTemplates: MCP_RESOURCE_TEMPLATES }),
    };
  }

  if (method === "resources/read") {
    const uri = typeof params?.uri === "string" ? params.uri.trim() : "";
    if (!uri) {
      return {
        httpStatus: 400,
        body: jsonRpcError(id, -32602, "Invalid params: missing resource uri"),
      };
    }
    const outcome = await readMcpResource(c, origin, uri);
    if ("error" in outcome) {
      return {
        httpStatus: 200,
        body: jsonRpcError(id, -32002, outcome.error),
      };
    }
    return { httpStatus: 200, body: jsonRpcSuccess(id, outcome) };
  }

  if (method === "prompts/list") {
    return {
      httpStatus: 200,
      body: jsonRpcSuccess(id, { prompts: MCP_PROMPTS }),
    };
  }

  if (method === "prompts/get") {
    const promptName = typeof params?.name === "string" ? params.name.trim() : "";
    const promptArgs =
      params?.arguments && typeof params.arguments === "object"
        ? (params.arguments as Record<string, unknown>)
        : {};
    if (!promptName) {
      return {
        httpStatus: 400,
        body: jsonRpcError(id, -32602, "Invalid params: missing prompt name"),
      };
    }
    const outcome = buildMcpPromptResult(origin, promptName, promptArgs);
    if ("error" in outcome) {
      return {
        httpStatus: 400,
        body: jsonRpcError(id, -32602, outcome.error),
      };
    }
    return { httpStatus: 200, body: jsonRpcSuccess(id, outcome) };
  }

  return {
    httpStatus: 200,
    body: jsonRpcError(id, -32601, `Method not found: ${method}`),
  };
}

async function readBoundedTextBody(
  request: Request,
  maxBytes: number
): Promise<{ ok: true; text: string } | { ok: false; tooLarge: true }> {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      return { ok: false, tooLarge: true };
    }
  }

  if (!request.body) {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > maxBytes) {
      return { ok: false, tooLarge: true };
    }
    return { ok: true, text };
  }

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return { ok: false, tooLarge: true };
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return { ok: true, text: new TextDecoder().decode(combined) };
}

export const mcpRouter = new Hono<{ Bindings: Bindings }>();

mcpRouter.get("/", (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  return c.json(
    {
      name: "Tone UI Remote MCP Server",
      version: MCP_SERVER_VERSION,
      transport: "streamable-http",
      protocolVersion: MCP_PROTOCOL_VERSION,
      endpoint: `${origin}/mcp`,
      capabilities: {
        tools: {},
        resources: {},
        prompts: {},
      },
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
      resources: [
        { uri: "tonenote://systems", description: "Tone UI system catalog JSON" },
        {
          uriTemplate: "tonenote://packs/{slug}/{file}",
          description:
            "Tone UI context pack files (SKILL.md, DESIGN.md, tokens.css, tailwind-v4.css, shadcn-theme.css, tokens.json, figma-variables.json, pack.json)",
        },
        {
          uriTemplate: "tonenote://r/{slug}/docs/{file}",
          description:
            "Tone UI per-component Markdown docs (e.g. tonenote://r/tone/docs/button.md)",
        },
      ],
      prompts: MCP_PROMPTS.map((p) => ({ name: p.name, description: p.description })),
    },
    200,
    {
      ...securityHeaders(),
      "Cache-Control": META_CACHE_CONTROL,
    }
  );
});

mcpRouter.post("/", async (c) => {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const headers = {
    ...securityHeaders(),
    "Cache-Control": "no-store",
  };
  let rawPayload: unknown;
  try {
    const bodyResult = await readBoundedTextBody(c.req.raw, MAX_MCP_BODY_BYTES);
    if (!bodyResult.ok) {
      return c.json(
        jsonRpcError(
          null,
          -32600,
          `Payload Too Large: request body exceeds limit of ${MAX_MCP_BODY_BYTES} bytes`
        ),
        413,
        headers
      );
    }
    rawPayload = JSON.parse(bodyResult.text);
  } catch {
    return c.json(jsonRpcError(null, -32700, "Parse error: invalid JSON body"), 400, headers);
  }

  if (Array.isArray(rawPayload)) {
    if (rawPayload.length === 0) {
      return c.json(jsonRpcError(null, -32600, "Invalid Request: empty batch"), 400, headers);
    }
    if (rawPayload.length > 25) {
      return c.json(
        jsonRpcError(null, -32600, "Invalid Request: batch size exceeds limit of 25"),
        400,
        headers
      );
    }
    const outcomes = await Promise.all(rawPayload.map((item) => handleSingleRpc(c, origin, item)));
    const responses = outcomes
      .map((outcome) => outcome.body)
      .filter((body): body is Record<string, unknown> => body !== null);
    if (responses.length === 0) {
      return c.body(null, 202, headers);
    }
    return c.json(responses, 200, headers);
  }

  const outcome = await handleSingleRpc(c, origin, rawPayload);
  if (outcome.body === null) {
    return c.body(null, outcome.httpStatus, headers);
  }
  return c.json(outcome.body, outcome.httpStatus, headers);
});
