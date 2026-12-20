import { readFile } from "node:fs/promises";
import path from "node:path";
import { MARKER_BEGIN, MARKER_END } from "../constants.mjs";
import {
  ALL_AGENT_TARGETS,
  DEFAULT_AGENT_FALLBACK,
  HOST_DETECTION_SPECS,
  INIT_HOST_TARGETS,
  VALID_AGENTS,
} from "../hosts.mjs";
import {
  CliUsageError,
  formatBytes,
  normalizeOrigin,
  parseScenesSpec,
  pathExists,
  toPosixDisplayPath,
  validateFormat,
  validateSlug,
  writeFileAtomically,
} from "../utils.mjs";
import { pullPack } from "./pack.mjs";
import {
  applyToneGateHooks,
  handleInitAgent,
  handleSkill,
  resolveUnifiedHostOption,
} from "./skill.mjs";

/**
 * @typedef {import("../cli.d.mts").AgentTarget} AgentTarget
 * @typedef {import("../cli.d.mts").CodingAgentDetection} CodingAgentDetection
 * @typedef {import("../cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("../cli.d.mts").UpsertMarkerBlockOptions} UpsertMarkerBlockOptions
 */

/**
 * @param {string | null | undefined} existingContent
 * @param {string} innerBlock
 * @param {UpsertMarkerBlockOptions} [options]
 * @returns {string}
 */
export function upsertMarkerBlock(existingContent, innerBlock, options = {}) {
  const defaultHeader = options.defaultHeader ?? "";
  const fileLabel = options.fileLabel ?? "file";
  const markerStart = options.markerStart ?? MARKER_BEGIN;
  const markerEnd = options.markerEnd ?? MARKER_END;
  const wrapped = `${markerStart}\n${innerBlock.trimEnd()}\n${markerEnd}`;

  if (existingContent === null || existingContent === undefined) {
    return defaultHeader ? `${defaultHeader.trimEnd()}\n\n${wrapped}\n` : `${wrapped}\n`;
  }

  const beginIdx = existingContent.indexOf(markerStart);
  const endIdx = existingContent.indexOf(markerEnd);

  if (beginIdx !== -1 || endIdx !== -1) {
    if (
      beginIdx === -1 ||
      endIdx === -1 ||
      endIdx < beginIdx ||
      existingContent.indexOf(markerStart, beginIdx + markerStart.length) !== -1 ||
      existingContent.indexOf(markerEnd, endIdx + markerEnd.length) !== -1
    ) {
      throw new CliUsageError(
        `Malformed ToneNote marker block in "${fileLabel}". Ensure both "${markerStart}" and "${markerEnd}" appear in order.`
      );
    }
    const before = existingContent.slice(0, beginIdx);
    const after = existingContent.slice(endIdx + markerEnd.length);
    return `${before}${wrapped}${after}`;
  }

  if (existingContent.trim().length === 0) {
    return defaultHeader ? `${defaultHeader.trimEnd()}\n\n${wrapped}\n` : `${wrapped}\n`;
  }

  const trimmedEnd = existingContent.replace(/\s+$/, "");
  return `${trimmedEnd}\n\n${wrapped}\n`;
}

/**
 * @param {string} cwd
 * @returns {Promise<AgentTarget[]>}
 */
async function detectProjectAgentTargets(cwd) {
  /** @type {AgentTarget[]} */
  const detected = [];
  for (const spec of HOST_DETECTION_SPECS) {
    if (spec.dest === "agents") {
      if (
        (await pathExists(path.join(cwd, ".agents"))) ||
        (await pathExists(path.join(cwd, ".agent")))
      ) {
        detected.push("antigravity");
      }
      const genericAgentPaths = spec.projectRelPaths.filter(
        (rel) => rel !== ".agents" && rel !== ".agent"
      );
      for (const rel of genericAgentPaths) {
        if (await pathExists(path.join(cwd, rel))) {
          detected.push("agents");
          break;
        }
      }
      continue;
    }
    for (const rel of spec.projectRelPaths) {
      if (await pathExists(path.join(cwd, rel))) {
        detected.push(spec.dest);
        break;
      }
    }
  }

  const ordered = ALL_AGENT_TARGETS.filter((t) => detected.includes(t));
  return ordered.length > 0 ? ordered : /** @type {AgentTarget[]} */ ([...DEFAULT_AGENT_FALLBACK]);
}

/**
 * @param {string} cwd
 * @param {string | null | undefined} rawAgent
 * @param {boolean} explicit
 * @param {string} [flagName]
 * @returns {Promise<AgentTarget[]>}
 */
async function resolveAgentTargets(cwd, rawAgent, explicit, flagName = "--agent") {
  if (explicit) {
    const tokens = (rawAgent ?? "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
    if (tokens.length === 0) {
      throw new CliUsageError(
        `Flag ${flagName} requires one or more targets: ${INIT_HOST_TARGETS.join(", ")}.`
      );
    }
    for (const token of tokens) {
      if (!VALID_AGENTS.has(token)) {
        throw new CliUsageError(
          `Invalid ${flagName} "${token}". Expected one of: ${INIT_HOST_TARGETS.join(", ")}.`
        );
      }
    }
    if (tokens.includes("all")) {
      return /** @type {AgentTarget[]} */ ([...ALL_AGENT_TARGETS]);
    }

    /** @type {AgentTarget[]} */
    const resolved = [];
    const seenPaths = new Set();
    const pushTarget = (/** @type {AgentTarget} */ target) => {
      const targetFile =
        target === "cursor"
          ? "cursor"
          : target === "claude"
            ? "claude"
            : target === "antigravity"
              ? "antigravity"
              : target === "windsurf"
                ? "windsurf"
                : "AGENTS.md";
      if (!seenPaths.has(targetFile)) {
        seenPaths.add(targetFile);
        resolved.push(target);
      }
    };

    for (const token of tokens) {
      if (token === "auto") {
        for (const detected of await detectProjectAgentTargets(cwd)) {
          pushTarget(detected);
        }
      } else {
        pushTarget(/** @type {AgentTarget} */ (token));
      }
    }
    return resolved;
  }

  return await detectProjectAgentTargets(cwd);
}

/**
 * Strip CR/LF and ASCII control characters from untrusted manifest display names
 * before interpolating into Markdown headings or YAML frontmatter.
 *
 * @param {unknown} raw
 * @param {string} fallback
 * @returns {string}
 */
function sanitizeDisplayName(raw, fallback) {
  if (typeof raw !== "string") return fallback;
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    out += code <= 0x1f || code === 0x7f ? " " : raw[i];
  }
  const cleaned = out.replace(/\s+/g, " ").trim();
  return cleaned || fallback;
}

/**
 * @param {{ slug: string; displayName: string; packRelDir: string; origin: string; cjk: boolean; pulledFiles: string[] }} params
 * @returns {string}
 */
function buildAgentGuidanceBlock({ slug, displayName, packRelDir, origin, cjk, pulledFiles }) {
  const hasSkill = pulledFiles.includes("SKILL.md");
  const hasDesign = pulledFiles.includes("DESIGN.md");
  const hasTokens = pulledFiles.includes("tokens.css");
  const hasTailwind = pulledFiles.includes("tailwind-v4.css");
  const hasShadcn = pulledFiles.includes("shadcn-theme.css");
  const hasPrimitives = pulledFiles.includes("primitives.tsx");
  const hasExamples = pulledFiles.some((f) => f.startsWith("examples/"));

  const steps = [];
  if (hasSkill) {
    steps.push(
      `1. Read \`${packRelDir}/SKILL.md\` first for progressive task routing and anti-slop guardrails.`
    );
  }
  if (hasDesign) {
    steps.push(
      `${steps.length + 1}. Follow the color, typography, surface, and WCAG contrast specification in \`${packRelDir}/DESIGN.md\`.`
    );
  }
  if (hasTokens || hasTailwind || hasShadcn) {
    const cssRefs = [
      hasTokens ? `\`${packRelDir}/tokens.css\`` : null,
      hasTailwind ? `\`${packRelDir}/tailwind-v4.css\`` : null,
      hasShadcn ? `\`${packRelDir}/shadcn-theme.css\`` : null,
    ]
      .filter(Boolean)
      .join(", ");
    steps.push(`${steps.length + 1}. Reuse the official design tokens from ${cssRefs}.`);
  }
  if (hasPrimitives || hasExamples) {
    const codeRefs = [
      hasPrimitives ? `\`${packRelDir}/primitives.tsx\`` : null,
      hasExamples ? `\`${packRelDir}/examples/*.tsx\`` : null,
    ]
      .filter(Boolean)
      .join(" and ");
    steps.push(
      `${steps.length + 1}. Reference ${codeRefs} for authentic component & layout structure before inventing new UI.`
    );
  }
  if (steps.length === 0) {
    steps.push(
      `1. Reuse the pulled ToneNote token assets inside \`${packRelDir}/\` (${pulledFiles.join(", ")}).`
    );
  }
  steps.push(
    `${steps.length + 1}. Preserve existing routes, data models, and business logic while applying this visual system.`
  );

  return [
    `## ToneNote Design System: ${sanitizeDisplayName(displayName, slug)} (\`${slug}\`)`,
    "",
    `Active ToneNote context pack located at \`${packRelDir}/\`:`,
    "",
    ...steps,
    "",
    `- Source: \`${origin}/packs/${slug}/SKILL.md\``,
    `- CJK typography guardrails: \`${cjk ? "enabled" : "disabled"}\``,
    `- Refresh pack: \`npx @tonenote/cli update ${slug}\``,
  ].join("\n");
}

/**
 * @param {string} agent
 * @param {string} slug
 * @param {string} displayName
 * @param {string} packRelDir
 * @returns {{ relPath: string; defaultHeader: string }}
 */
function getAgentFileSpec(agent, slug, displayName, packRelDir) {
  const safeDisplayName = sanitizeDisplayName(displayName, slug);
  const safePackRelDir = sanitizeDisplayName(packRelDir, packRelDir);
  if (agent === "cursor") {
    return {
      relPath: `.cursor/rules/tonenote-${slug}.mdc`,
      defaultHeader: [
        "---",
        `description: ${JSON.stringify(`ToneNote design system rules for ${safeDisplayName} (${slug})`)}`,
        "globs:",
        "alwaysApply: false",
        "---",
      ].join("\n"),
    };
  }
  if (agent === "claude") {
    return {
      relPath: "CLAUDE.md",
      defaultHeader: "",
    };
  }
  if (agent === "antigravity") {
    return {
      relPath: `.agents/skills/tonenote-${slug}/SKILL.md`,
      defaultHeader: [
        "---",
        `name: ${JSON.stringify(`tonenote-${slug}`)}`,
        `description: ${JSON.stringify(`Apply the ToneNote ${safeDisplayName} (${slug}) design system context pack (${safePackRelDir}/) when building or styling UI.`)}`,
        "---",
      ].join("\n"),
    };
  }
  if (agent === "windsurf") {
    return {
      relPath: ".windsurfrules",
      defaultHeader: "",
    };
  }
  if (
    agent === "agents" ||
    agent === "codex" ||
    agent === "cline" ||
    agent === "roo" ||
    agent === "opencode"
  ) {
    return {
      relPath: "AGENTS.md",
      defaultHeader: "",
    };
  }
  throw new CliUsageError(`Unsupported agent target "${agent}".`);
}

/**
 * @param {{
 *   cwd: string;
 *   agent: AgentTarget;
 *   slug: string;
 *   displayName: string;
 *   packRelDir: string;
 *   origin: string;
 *   cjk: boolean;
 *   pulledFiles: string[];
 * }} params
 * @returns {Promise<{ agent: AgentTarget; file: string; path: string; action: "created" | "updated" | "unchanged" }>}
 */
async function writeAgentIntegration({
  cwd,
  agent,
  slug,
  displayName,
  packRelDir,
  origin,
  cjk,
  pulledFiles,
}) {
  const spec = getAgentFileSpec(agent, slug, displayName, packRelDir);
  const fullPath = path.resolve(cwd, spec.relPath);
  let existing = null;
  try {
    existing = await readFile(fullPath, "utf8");
  } catch (error) {
    if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
      throw error;
    }
  }

  const innerBlock = buildAgentGuidanceBlock({
    slug,
    displayName,
    packRelDir,
    origin,
    cjk,
    pulledFiles,
  });
  const nextContent = upsertMarkerBlock(existing, innerBlock, {
    defaultHeader: spec.defaultHeader,
    fileLabel: spec.relPath,
  });

  if (existing === nextContent) {
    return {
      agent,
      file: spec.relPath,
      path: fullPath,
      action: "unchanged",
    };
  }

  await writeFileAtomically(cwd, spec.relPath, nextContent);
  return {
    agent,
    file: spec.relPath,
    path: fullPath,
    action: existing === null ? "created" : "updated",
  };
}

/**
 * @param {{
 *   args: string[];
 *   options: ParsedCliOptions;
 *   fetchFn: typeof globalThis.fetch;
 *   cwd: string;
 *   homeDir?: string;
 *   cacheDir?: string;
 *   stdout: (text: string) => void;
 *   stderr?: (text: string) => void;
 *   agentEnv?: CodingAgentDetection;
 *   timeoutMs: number;
 * }} ctx
 * @returns {Promise<number>}
 */
export async function handleInit({
  args,
  options,
  fetchFn,
  cwd,
  homeDir,
  cacheDir,
  stdout,
  stderr,
  agentEnv,
  timeoutMs,
}) {
  const hostOpt = resolveUnifiedHostOption(options, "--agent");

  // Mode 1: Global Skill Mode (`tonenote init --skill [--global|--dir <path>]`)
  if (args.length === 0 && options.skill) {
    return await handleSkill({
      args: ["install"],
      options,
      fetchFn,
      cwd,
      homeDir: homeDir ?? process.cwd(),
      cacheDir,
      stdout,
      stderr,
      timeoutMs,
    });
  }

  // Mode 2: Offline Guardrail & Gate Mode (`tonenote init --gate [--target|--agent|--hosts auto] [--git-hook]`)
  const wantsGuardrailGateMode =
    args.length === 0 &&
    (options.gate ||
      options.script ||
      options.gitHook ||
      hostOpt.explicit ||
      Boolean(options.file) ||
      Boolean(options.lang) ||
      options.dryRun);
  if (wantsGuardrailGateMode) {
    return await handleInitAgent({
      options,
      cwd,
      homeDir: homeDir ?? process.cwd(),
      stdout,
      stderr: stderr ?? (() => {}),
      agentEnv: agentEnv ?? {
        detected: false,
        isCodingAgent: false,
        isCI: false,
        isTTY: false,
        nonInteractive: true,
        agent: null,
        matchedSignals: [],
      },
    });
  }

  if (args.length === 0) {
    throw new CliUsageError(
      "Missing required <slug>. Usage: tonenote init <slug> [--agent|--target|--hosts auto] (pack mode) | tonenote init --gate --target auto (guardrail/gate mode) | tonenote init --skill (global skill install)"
    );
  }

  if (options.skill) {
    throw new CliUsageError(
      'Flag --skill cannot be combined with a pack <slug>. Run "tonenote init --skill" (global skill) or "tonenote init <slug>" (project pack).'
    );
  }

  // Mode 3: Pack + Agent Mode (`tonenote init <slug> [options]`, with optional `--gate`/`--script`/`--git-hook`)
  const slug = validateSlug(args[0]);
  const format = options.format;
  validateFormat(format);
  const scenesSpec = parseScenesSpec(options.scenes, format, options.scenesExplicit);
  const agents = await resolveAgentTargets(cwd, hostOpt.value, hostOpt.explicit, hostOpt.flagName);

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  const pullResult = await pullPack({
    slug,
    origin,
    targetDir,
    displayDir,
    format,
    cjk: options.cjk,
    scenesSpec,
    force: options.force,
    allowSameSlug: slug,
    fetchFn,
    timeoutMs,
  });

  const displayName = sanitizeDisplayName(pullResult.manifest?.name?.en, slug);
  const packRelDir = toPosixDisplayPath(displayDir);
  const pulledFiles = pullResult.files.map((f) => f.name);

  const agentResults = [];
  for (const agent of agents) {
    const res = await writeAgentIntegration({
      cwd,
      agent,
      slug,
      displayName,
      packRelDir,
      origin,
      cjk: options.cjk,
      pulledFiles,
    });
    agentResults.push(res);
  }

  const gateActions =
    options.script || options.gate || options.gitHook
      ? await applyToneGateHooks({
          cwd,
          script: options.script,
          gate: options.gate,
          gitHook: options.gitHook,
          pm: options.pm,
          dryRun: false,
        })
      : [];

  const siblingCommand = "node ~/.agents/skills/tone-ui/scripts/tone.mjs init --target auto --gate";

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          cli: "@tonenote/cli",
          mode: "pack",
          slug: pullResult.slug,
          origin: pullResult.origin,
          dir: pullResult.dir,
          format: pullResult.format,
          cjk: pullResult.cjk,
          scenes: pullResult.scenes,
          contentHash: pullResult.contentHash,
          lockfile: pullResult.lockfile,
          totalFiles: pullResult.totalFiles,
          totalBytes: pullResult.totalBytes,
          files: pullResult.files,
          targets: agents,
          agents: agentResults,
          ...(gateActions.length > 0 ? { gateActions } : {}),
          siblingCommand,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines = [
    `Initialized ToneNote pack "${pullResult.slug}" -> ${displayDir} (${pullResult.totalFiles} files, ${formatBytes(pullResult.totalBytes)})`,
    "",
    "Agent Integrations:",
    ...agentResults.map((a) => `  ✓ ${a.agent.padEnd(13)} ${a.file} (${a.action})`),
    ...(gateActions.length > 0
      ? ["", "Compliance Gates:", ...gateActions.map((g) => `  ✓ ${g.file} (${g.status})`)]
      : []),
    "",
    `Tip: run "tonenote status" to check for updates, "tonenote update ${pullResult.slug}" to refresh, or "tonenote init --gate --target auto" to lock offline Tone UI audit gates.`,
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}
