/**
 * @typedef {import("./cli.d.mts").AgentTarget} AgentTarget
 * @typedef {import("./cli.d.mts").InitAgentTarget} InitAgentTarget
 * @typedef {import("./cli.d.mts").InitAgentDestination} InitAgentDestination
 */

/** @type {readonly InitAgentTarget[]} */
export const INIT_HOST_TARGETS = [
  "agents",
  "claude",
  "cursor",
  "codex",
  "antigravity",
  "windsurf",
  "cline",
  "roo",
  "opencode",
  "auto",
  "all",
];

/** @type {Set<string>} */
export const VALID_AGENTS = new Set(INIT_HOST_TARGETS);

/** @type {readonly string[]} */
export const GLOBAL_SKILL_HOST_ROOTS = [
  ".claude",
  ".cursor",
  ".codex",
  ".gemini/antigravity",
  ".gemini/config",
  ".codeium/windsurf",
  ".windsurf",
  ".cline",
  ".roo",
  ".config/opencode",
  ".opencode",
];

/**
 * Single-source host detection table mirrored 1:1 with `packages/core/src/hosts.ts`
 * so `init` and `init-agent` share identical project & global host probing rules.
 * @type {ReadonlyArray<{ dest: InitAgentDestination; projectRelPaths: readonly string[]; homeRelPaths: readonly string[] }>}
 */
export const HOST_DETECTION_SPECS = [
  {
    dest: "cursor",
    projectRelPaths: [".cursor"],
    homeRelPaths: [".cursor"],
  },
  {
    dest: "claude",
    projectRelPaths: [".claude", "CLAUDE.md"],
    homeRelPaths: [".claude"],
  },
  {
    dest: "windsurf",
    projectRelPaths: [".windsurf", ".windsurfrules"],
    homeRelPaths: [".codeium/windsurf", ".windsurf"],
  },
  {
    dest: "agents",
    projectRelPaths: ["AGENTS.md", ".agents", ".agent", ".codex", ".cline", ".roo", ".opencode"],
    homeRelPaths: [
      ".agents",
      ".codex",
      ".gemini/antigravity",
      ".gemini/config",
      ".cline",
      ".roo",
      ".config/opencode",
      ".opencode",
    ],
  },
];

/** @type {readonly AgentTarget[]} */
export const ALL_AGENT_TARGETS = ["cursor", "claude", "antigravity", "windsurf", "agents"];
/** @type {readonly AgentTarget[]} */
export const DEFAULT_AGENT_FALLBACK = ["cursor", "claude"];
