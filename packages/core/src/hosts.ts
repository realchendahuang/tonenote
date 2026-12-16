/* ==========================================================================
 * Tone UI · Single-Source Coding-Agent Host Registry
 *
 * Canonical host target & directory table shared by:
 *   - `scripts/build-static-site-assets.ts` (`install.sh` auto-linking)
 *   - `scripts/skill-cli/entry.ts` (`tone.mjs init --target`)
 *   - `scripts/validate-registry.ts` (parity guard against `@tonenote/cli`)
 * ========================================================================== */

export const TONE_INIT_HOST_TARGETS = [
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
] as const;

export type ToneInitHostTarget = (typeof TONE_INIT_HOST_TARGETS)[number];

export type ToneInitRuleDestination = "agents" | "cursor" | "claude" | "windsurf";

export const TONE_INIT_RULE_DESTINATION_ORDER: readonly ToneInitRuleDestination[] = [
  "agents",
  "cursor",
  "claude",
  "windsurf",
];

/**
 * POSIX `~/.<root>` host directories probed by `install.sh` when auto-linking
 * `~/.agents/skills/tone-ui` into installed coding-agent skill folders.
 */
export const TONE_INSTALL_SH_LINK_ROOTS = [
  ".claude",
  ".cursor",
  ".codex",
  ".gemini/antigravity",
  ".gemini/config",
  ".codeium/windsurf",
  ".cline",
  ".roo",
  ".config/opencode",
] as const;

/**
 * Full global skill-host directory roots probed by `@tonenote/cli skill install --global`.
 * Superset of `TONE_INSTALL_SH_LINK_ROOTS` covering alternate `.windsurf` & `.opencode` paths.
 */
export const TONE_GLOBAL_SKILL_HOST_ROOTS = [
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
] as const;

export interface ToneInitDetectionSpec {
  readonly dest: ToneInitRuleDestination;
  readonly projectRelPaths: readonly string[];
  readonly homeRelPaths: readonly string[];
}

export const TONE_INIT_DETECTION_SPECS: readonly ToneInitDetectionSpec[] = [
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
