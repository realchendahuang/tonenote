/* ==========================================================================
 * Tone UI · Zero-Hallucination Offline Screen Scaffolder (`tone.mjs scaffold`)
 *
 * Emits a complete, compile-ready, in-process 52-rule audited (0 MUST / 0 SHOULD)
 * starter screen for all 8 Tone UI archetypes x 3 stacks (react | vue | html)
 * in <10ms, 100% offline.
 *
 * Read-only by default; writing requires explicit `--write --out <file>` inside
 * the current workspace and refuses to overwrite existing files unless `--force`.
 * ========================================================================== */

import { lstat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  auditBrandComplianceRules,
  TONE_AUDIT_RULES_CATALOG,
} from "../../packages/core/src/audit.ts";
import {
  buildPlanInstallCommand,
  getPlanArchetypeSpec,
  PLAN_ARCHETYPE_IDS,
  PLAN_STACKS,
  type PlanArchetypeId,
  type PlanComponentSpec,
  type PlanStack,
} from "./plan.ts";
import { findClosestChoice, realpathOrResolve, writeUniqueFile } from "./workspace.ts";

export type ScaffoldArchetypeId = PlanArchetypeId;
export type ScaffoldStack = PlanStack;

export const SCAFFOLD_ARCHETYPE_IDS = PLAN_ARCHETYPE_IDS;
export const SCAFFOLD_STACKS = PLAN_STACKS;

interface ScaffoldMeta {
  readonly defaultTitle: string;
  readonly reactFile: string;
  readonly vueFile: string;
  readonly htmlFile: string;
  readonly replaceAnchor?: Partial<Record<ScaffoldStack, string>>;
}

const SCAFFOLD_META: Readonly<Record<ScaffoldArchetypeId, ScaffoldMeta>> = {
  settings: {
    defaultTitle: "Workspace settings",
    reactFile: "src/pages/settings.tsx",
    vueFile: "src/pages/SettingsPage.vue",
    htmlFile: "settings.html",
    replaceAnchor: {
      react: 'title="Workspace settings"',
      vue: ">Workspace settings</h1>",
      html: "<h1>Workspace settings</h1>",
    },
  },
  dashboard: {
    defaultTitle: "Telemetry",
    reactFile: "src/pages/dashboard.tsx",
    vueFile: "src/pages/DashboardPage.vue",
    htmlFile: "dashboard.html",
    replaceAnchor: {
      react: 'title="Telemetry"',
      vue: ">Telemetry</h1>",
      html: "<h1>Telemetry</h1>",
    },
  },
  "list-detail": {
    defaultTitle: "Documents",
    reactFile: "src/pages/list-detail.tsx",
    vueFile: "src/pages/ListDetailPage.vue",
    htmlFile: "list-detail.html",
    replaceAnchor: {
      react: 'label: "Documents"',
      html: "<h1>Release checklist</h1>",
    },
  },
  "modal-form": {
    defaultTitle: "Create API key",
    reactFile: "src/pages/modal-form.tsx",
    vueFile: "src/pages/ModalFormPage.vue",
    htmlFile: "modal-form.html",
    replaceAnchor: {
      react: 'title="Create API key"',
      vue: 'title="Create API key"',
      html: "<h2>Create API key</h2>",
    },
  },
  auth: {
    defaultTitle: "Sign in to ToneNote",
    reactFile: "src/pages/auth.tsx",
    vueFile: "src/pages/AuthPage.vue",
    htmlFile: "auth.html",
    replaceAnchor: {
      react: ">Sign in to ToneNote</ToneCardTitle>",
      vue: ">Sign in to ToneNote</h1>",
      html: "<h1>Sign in to ToneNote</h1>",
    },
  },
  landing: {
    defaultTitle: "Calm interfaces that hold up in production.",
    reactFile: "src/pages/landing.tsx",
    vueFile: "src/pages/LandingPage.vue",
    htmlFile: "landing.html",
    replaceAnchor: {
      react: ">Calm interfaces that hold up in production.</h1>",
      vue: ">Calm interfaces that hold up in production.</h1>",
      html: "<h1>Calm interfaces that hold up in production.</h1>",
    },
  },
  "ai-chat": {
    defaultTitle: "Assistant workspace",
    reactFile: "src/pages/ai-chat.tsx",
    vueFile: "src/pages/AiChatPage.vue",
    htmlFile: "ai-chat.html",
  },
  pricing: {
    defaultTitle: "Plans",
    reactFile: "src/pages/pricing.tsx",
    vueFile: "src/pages/PricingPage.vue",
    htmlFile: "pricing.html",
    replaceAnchor: {
      react: ">Plans</h1>",
      vue: ">Plans</h1>",
      html: "<h1>Plans</h1>",
    },
  },
};

export interface ToneScaffoldAuditSummary {
  readonly passed: boolean;
  readonly mustCount: number;
  readonly shouldCount: number;
  readonly rulesChecked: number;
  readonly violations: ReadonlyArray<{
    readonly ruleId: string;
    readonly level: "MUST" | "SHOULD";
    readonly message: string;
    readonly line?: number;
    readonly fixHint?: string;
  }>;
}

export interface ToneScaffoldResult {
  readonly schemaVersion: "1.0.0";
  readonly archetype: ScaffoldArchetypeId;
  readonly stack: ScaffoldStack;
  readonly title: string;
  readonly defaultTitle: string;
  readonly extension: ".tsx" | ".vue" | ".html";
  readonly suggestedPath: string;
  readonly written: boolean;
  readonly path: string | null;
  readonly bytes: number;
  readonly lines: number;
  readonly installCommand: string;
  readonly components: readonly PlanComponentSpec[];
  readonly audit: ToneScaffoldAuditSummary;
  readonly code: string;
  readonly offline: true;
  readonly source: "embedded-offline";
  readonly nextCommand: string;
}

function sanitizeTitle(raw: string | undefined, fallback: string): string {
  const cleaned = (raw ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^\S ]+/g, " ")
    .trim();
  return cleaned || fallback;
}

function escapeMarkupText(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("{", "&#123;")
    .replaceAll("}", "&#125;");
}

function escapeDoubleQuotedAttr(text: string): string {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeJsString(text: string): string {
  return JSON.stringify(text);
}

function resolveExtension(stack: ScaffoldStack): ".tsx" | ".vue" | ".html" {
  if (stack === "vue") return ".vue";
  if (stack === "html") return ".html";
  return ".tsx";
}

function resolveSuggestedPath(archetype: ScaffoldArchetypeId, stack: ScaffoldStack): string {
  const meta = SCAFFOLD_META[archetype];
  if (stack === "vue") return meta.vueFile;
  if (stack === "html") return meta.htmlFile;
  return meta.reactFile;
}

export function resolveScaffoldArchetype(raw: string): ScaffoldArchetypeId {
  const normalized = raw.trim().toLowerCase();
  if ((SCAFFOLD_ARCHETYPE_IDS as readonly string[]).includes(normalized)) {
    return normalized as ScaffoldArchetypeId;
  }
  const hint = findClosestChoice(normalized, SCAFFOLD_ARCHETYPE_IDS);
  throw new Error(
    `Unknown scaffold archetype "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid archetypes: ${SCAFFOLD_ARCHETYPE_IDS.join(", ")}`
  );
}

export function resolveScaffoldStack(raw: string | undefined): ScaffoldStack {
  const normalized = (raw || "react").trim().toLowerCase();
  if ((SCAFFOLD_STACKS as readonly string[]).includes(normalized)) {
    return normalized as ScaffoldStack;
  }
  const hint = findClosestChoice(normalized, SCAFFOLD_STACKS);
  throw new Error(
    `Unsupported --stack "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${SCAFFOLD_STACKS.join(", ")}`
  );
}

function buildScaffoldCode(opts: {
  archetype: ScaffoldArchetypeId;
  stack: ScaffoldStack;
  title: string;
  origin: string;
}): string {
  const { archetype, stack, title, origin } = opts;
  const spec = getPlanArchetypeSpec(archetype);
  const meta = SCAFFOLD_META[archetype];
  const isCustomTitle = title !== meta.defaultTitle;
  let body = spec.skeletons[stack].trimEnd();

  if (archetype === "ai-chat") {
    const safeText = escapeMarkupText(title);
    if (stack === "react") {
      body = body.replace(
        '<div className="flex-1 space-y-4">',
        `<header className="mb-4 border-b border-[var(--tone-border)] pb-3">\n        <h1 className="text-[18px] font-semibold text-[var(--tone-ink)]">${safeText}</h1>\n      </header>\n      <div className="flex-1 space-y-4">`
      );
    } else if (stack === "vue") {
      body = body.replace(
        '<ToneCard variant="subtle">',
        `<header class="border-b border-[var(--tone-border)] pb-3">\n      <h1 class="text-[18px] font-semibold text-[var(--tone-ink)]">${safeText}</h1>\n    </header>\n    <ToneCard variant="subtle">`
      );
    } else {
      body = body.replace(
        '<article class="tone-card" data-variant="subtle">',
        `<header class="tone-section-header"><h1>${safeText}</h1></header>\n    <article class="tone-card" data-variant="subtle">`
      );
    }
  } else if (archetype === "list-detail" && stack === "vue") {
    const safeText = escapeMarkupText(title);
    body = body.replace(
      "<ToneCard>Select a document to inspect metadata.</ToneCard>",
      `<ToneCard><h1 class="mb-2 text-[18px] font-semibold text-[var(--tone-ink)]">${safeText}</h1><p class="text-[14px] text-[var(--tone-ink-secondary)]">Select a document to inspect metadata.</p></ToneCard>`
    );
  } else if (isCustomTitle) {
    const anchor = meta.replaceAnchor?.[stack];
    if (anchor && body.includes(anchor)) {
      if (anchor.startsWith("title=")) {
        body = body.replace(
          anchor,
          stack === "react"
            ? `title=${escapeJsString(title)}`
            : `title="${escapeDoubleQuotedAttr(title)}"`
        );
      } else if (anchor.startsWith("label: ")) {
        body = body.replace(anchor, `label: ${escapeJsString(title)}`);
      } else if (anchor.startsWith(">")) {
        const closeTag = anchor.slice(anchor.lastIndexOf("<"));
        body = body.replace(anchor, `>${escapeMarkupText(title)}${closeTag}`);
      } else if (anchor.startsWith("<h1")) {
        body = body.replace(anchor, `<h1>${escapeMarkupText(title)}</h1>`);
      } else if (anchor.startsWith("<h2")) {
        body = body.replace(anchor, `<h2>${escapeMarkupText(title)}</h2>`);
      }
    }
  }

  if (stack === "html") {
    const safeDocTitle = escapeMarkupText(title);
    const indentedBody = body
      .split("\n")
      .map((line) => `  ${line}`)
      .join("\n");
    return [
      "<!doctype html>",
      '<html lang="en" data-tone-font="system" data-tone-mode="light">',
      "<head>",
      '  <meta charset="utf-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1" />',
      `  <title>${safeDocTitle}</title>`,
      `  <link rel="stylesheet" href="${origin}/packs/tone/tone.css" />`,
      "</head>",
      indentedBody,
      "</html>",
      "",
    ].join("\n");
  }

  return `${body}\n`;
}

export function generateToneScaffold(opts: {
  archetype: string;
  stack?: string;
  title?: string;
  origin: string;
  scriptPath: string;
  declaredVars?: ReadonlySet<string>;
}): ToneScaffoldResult {
  const archetype = resolveScaffoldArchetype(opts.archetype);
  const stack = resolveScaffoldStack(opts.stack);
  const spec = getPlanArchetypeSpec(archetype);
  const meta = SCAFFOLD_META[archetype];
  const title = sanitizeTitle(opts.title, meta.defaultTitle);
  const extension = resolveExtension(stack);
  const suggestedPath = resolveSuggestedPath(archetype, stack);
  const code = buildScaffoldCode({ archetype, stack, title, origin: opts.origin });
  const installCommand = buildPlanInstallCommand(spec, stack, opts.origin);

  const auditRes = auditBrandComplianceRules({
    slug: "tone",
    filePath: suggestedPath,
    code,
    mode: "align",
    declaredVars: opts.declaredVars && opts.declaredVars.size > 0 ? opts.declaredVars : undefined,
  });

  const audit: ToneScaffoldAuditSummary = {
    passed: auditRes.passed && auditRes.mustCount === 0 && auditRes.shouldCount === 0,
    mustCount: auditRes.mustCount,
    shouldCount: auditRes.shouldCount,
    rulesChecked: TONE_AUDIT_RULES_CATALOG.length,
    violations: auditRes.violations.map((v) => ({
      ruleId: v.ruleId,
      level: v.level,
      message: v.message,
      ...(v.line !== undefined ? { line: v.line } : {}),
      ...(v.fixHint ? { fixHint: v.fixHint } : {}),
    })),
  };

  const nextCommand = `node ${opts.scriptPath} scaffold ${archetype} --stack ${stack} --out ${suggestedPath} --write`;

  return {
    schemaVersion: "1.0.0",
    archetype,
    stack,
    title,
    defaultTitle: meta.defaultTitle,
    extension,
    suggestedPath,
    written: false,
    path: null,
    bytes: Buffer.byteLength(code, "utf8"),
    lines: code.split("\n").length - 1,
    installCommand,
    components: spec.components,
    audit,
    code,
    offline: true,
    source: "embedded-offline",
    nextCommand,
  };
}

function isPathInsideRoot(root: string, candidate: string): boolean {
  const rel = path.relative(root, candidate);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

/**
 * Resolves `--out` strictly inside the workspace root, resolving the deepest
 * existing ancestor via `realpath` so symlink escapes and `..` traversal are
 * rejected before any file creation occurs.
 */
export async function resolveWorkspaceOutPath(
  rawOut: string,
  workspaceDir: string = process.cwd()
): Promise<{ absolutePath: string; relativePath: string }> {
  const trimmed = rawOut.trim();
  if (!trimmed) {
    throw new Error("Missing --out <file> path for `scaffold --write`.");
  }
  const workspaceRoot = realpathOrResolve(workspaceDir);
  const resolvedCandidate = path.resolve(workspaceRoot, trimmed);
  if (!isPathInsideRoot(workspaceRoot, resolvedCandidate)) {
    throw new Error(
      `Refusing to write outside workspace "${workspaceRoot}": "${rawOut}". Pass a relative --out path inside the current project.`
    );
  }

  // Walk up until an existing ancestor is found, then canonicalize it via realpath
  // so a symlinked directory inside the workspace cannot escape outside the root.
  const pendingSegments: string[] = [];
  let cursor = resolvedCandidate;
  while (true) {
    try {
      const info = await lstat(cursor);
      if (pendingSegments.length === 0) {
        if (info.isSymbolicLink()) {
          throw new Error(`Refusing to write through symlink output path: "${rawOut}".`);
        }
        if (info.isDirectory()) {
          throw new Error(
            `Output path "${rawOut}" is an existing directory; pass a file path instead.`
          );
        }
      }
      const canonicalAncestor = realpathOrResolve(cursor);
      const canonicalTarget = path.join(canonicalAncestor, ...pendingSegments.reverse());
      if (!isPathInsideRoot(workspaceRoot, canonicalTarget)) {
        throw new Error(
          `Refusing to write outside workspace "${workspaceRoot}" via symlinked path "${rawOut}".`
        );
      }
      const relativePath = path.relative(workspaceRoot, canonicalTarget).replace(/\\/g, "/");
      return { absolutePath: canonicalTarget, relativePath };
    } catch (error) {
      const code =
        error && typeof error === "object" && "code" in error
          ? (error as { code?: unknown }).code
          : undefined;
      if (code !== "ENOENT") {
        throw error;
      }
      const parent = path.dirname(cursor);
      if (parent === cursor) {
        throw new Error(`Unable to resolve workspace output path: "${rawOut}".`, { cause: error });
      }
      pendingSegments.push(path.basename(cursor));
      cursor = parent;
    }
  }
}

export async function writeToneScaffold(opts: {
  scaffold: ToneScaffoldResult;
  out: string;
  force?: boolean;
  workspaceDir?: string;
  scriptPath: string;
}): Promise<ToneScaffoldResult> {
  const { scaffold, out, force = false, workspaceDir = process.cwd(), scriptPath } = opts;
  const { absolutePath, relativePath } = await resolveWorkspaceOutPath(out, workspaceDir);
  await writeUniqueFile(absolutePath, scaffold.code, { explicit: true, force });
  return {
    ...scaffold,
    written: true,
    path: relativePath,
    nextCommand: `node ${scriptPath} audit ${relativePath} --fix --write --align --receipt`,
  };
}

export function listScaffoldArchetypes(origin: string, scriptPath: string) {
  return SCAFFOLD_ARCHETYPE_IDS.map((id) => {
    const spec = getPlanArchetypeSpec(id);
    const meta = SCAFFOLD_META[id];
    return {
      id,
      title: spec.title,
      defaultTitle: meta.defaultTitle,
      suggestedPaths: {
        react: meta.reactFile,
        vue: meta.vueFile,
        html: meta.htmlFile,
      },
      components: spec.components.map((c) => c.name),
      previewCommand: `node ${scriptPath} scaffold ${id} --stack react`,
      origin,
    };
  });
}
