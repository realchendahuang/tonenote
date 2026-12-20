import os from "node:os";
import process from "node:process";
import { formatCommandHelp, formatRootHelp, parseArgs } from "./args.mjs";
import { handleAdd, handleInfo, handleList, handleSearch } from "./commands/catalog.mjs";
import { handleInit, upsertMarkerBlock } from "./commands/init.mjs";
import { handlePull, handleStatus, handleUpdate } from "./commands/pack.mjs";
import { buildToneUiAgentGuide, handleInitAgent, handleSkill } from "./commands/skill.mjs";
import {
  DEFAULT_FETCH_TIMEOUT_MS,
  DEFAULT_ORIGIN,
  detectCodingAgent,
  detectHostFramework,
  FORMAT_FILES,
  isCjkAwarePackFile,
  LOCKFILE_NAME,
  LOCKFILE_SCHEMA_VERSION,
  MARKER_BEGIN,
  MARKER_END,
  MAX_ARRAY_INDEX,
  MAX_HTTP_RESPONSE_BYTES,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  OPTIONAL_ALL_FILES,
  resolvePackageVersion,
  TONE_UI_MARKER_END,
  TONE_UI_MARKER_START,
  VALID_CLUSTERS,
  VALID_FORMATS,
  VALID_FRAMEWORKS,
  VALID_KINDS,
  VALID_MODES,
} from "./constants.mjs";
import { estimateTokenCount, isSafeGenUiUrl } from "./genui/catalog.mjs";
import { handleGenUi } from "./genui/command.mjs";
import { compileGenUiPrompt } from "./genui/prompt.mjs";
import { validateGenUiInput } from "./genui/validator.mjs";
import {
  ALL_AGENT_TARGETS,
  DEFAULT_AGENT_FALLBACK,
  GLOBAL_SKILL_HOST_ROOTS,
  INIT_HOST_TARGETS,
  VALID_AGENTS,
} from "./hosts.mjs";

/**
 * @typedef {import("./constants.mjs").CliRuntime} CliRuntime
 */

export {
  ALL_AGENT_TARGETS,
  buildToneUiAgentGuide,
  compileGenUiPrompt,
  DEFAULT_AGENT_FALLBACK,
  DEFAULT_FETCH_TIMEOUT_MS,
  DEFAULT_ORIGIN,
  detectCodingAgent,
  detectHostFramework,
  estimateTokenCount,
  FORMAT_FILES,
  formatCommandHelp,
  formatRootHelp,
  GLOBAL_SKILL_HOST_ROOTS,
  INIT_HOST_TARGETS,
  isCjkAwarePackFile,
  isSafeGenUiUrl,
  LOCKFILE_NAME,
  LOCKFILE_SCHEMA_VERSION,
  MARKER_BEGIN,
  MARKER_END,
  MAX_ARRAY_INDEX,
  MAX_HTTP_RESPONSE_BYTES,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  OPTIONAL_ALL_FILES,
  parseArgs,
  TONE_UI_MARKER_END,
  TONE_UI_MARKER_START,
  upsertMarkerBlock,
  VALID_AGENTS,
  VALID_CLUSTERS,
  VALID_FORMATS,
  VALID_FRAMEWORKS,
  VALID_KINDS,
  VALID_MODES,
  validateGenUiInput,
};

/**
 * @param {readonly string[]} argv
 * @param {CliRuntime} [runtime]
 * @returns {Promise<number>}
 */
export async function runCli(argv, runtime = {}) {
  const fetchFn = runtime.fetch ?? globalThis.fetch;
  const cwd = runtime.cwd ?? process.cwd();
  const homeDir = runtime.homeDir ?? os.homedir();
  const cacheDir = runtime.cacheDir;
  const stdout = runtime.stdout ?? ((text) => process.stdout.write(text));
  const stderr = runtime.stderr ?? ((text) => process.stderr.write(text));
  const agentEnv = detectCodingAgent({ env: runtime.env, isTTY: runtime.isTTY });

  if (typeof fetchFn !== "function") {
    stderr("Error: Global fetch API is unavailable. Please upgrade to Node.js >= 18.\n");
    return 1;
  }

  try {
    const parsed = parseArgs(argv);
    const { command, args, options } = parsed;
    const timeoutMs = options.timeoutMs ?? runtime.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;

    if (options.version && !command) {
      const version = await resolvePackageVersion(runtime.version);
      stdout(`@tonenote/cli v${version}\n`);
      return 0;
    }

    if (!command || command === "help") {
      if (command === "help" && args[0]) {
        const compoundHelp = args[1] ? formatCommandHelp(`${args[0]} ${args[1]}`) : null;
        const subHelp = compoundHelp ?? formatCommandHelp(args[0]);
        if (subHelp) {
          stdout(subHelp);
          return 0;
        }
      }
      const version = await resolvePackageVersion(runtime.version);
      stdout(formatRootHelp(version));
      return 0;
    }

    if (options.help) {
      const compoundHelp = args[0] ? formatCommandHelp(`${command} ${args[0]}`) : null;
      const subHelp = compoundHelp ?? formatCommandHelp(command);
      if (subHelp) {
        stdout(subHelp);
        return 0;
      }
      const version = await resolvePackageVersion(runtime.version);
      stdout(formatRootHelp(version));
      return 0;
    }

    if (command === "list") {
      return await handleList({ options, fetchFn, stdout, timeoutMs });
    }
    if (command === "search") {
      return await handleSearch({ args, options, fetchFn, stdout, timeoutMs });
    }
    if (command === "info") {
      return await handleInfo({ args, options, fetchFn, stdout, timeoutMs });
    }
    if (command === "add") {
      return await handleAdd({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "skill") {
      return await handleSkill({
        args,
        options,
        fetchFn,
        cwd,
        homeDir,
        cacheDir,
        stdout,
        stderr,
        timeoutMs,
      });
    }
    if (command === "pull") {
      return await handlePull({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "init") {
      return await handleInit({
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
      });
    }
    if (command === "init-agent") {
      return await handleInitAgent({ options, cwd, homeDir, stdout, stderr, agentEnv });
    }
    if (command === "genui") {
      return await handleGenUi({
        args,
        options,
        fetchFn,
        cwd,
        stdout,
        stderr,
        stdin: runtime.stdin,
        agentEnv,
        timeoutMs,
      });
    }
    if (command === "status") {
      return await handleStatus({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "update") {
      return await handleUpdate({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }

    stderr(`Error: Unknown command "${command}". Run "tonenote --help" for usage.\n`);
    return 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr(`Error: ${message}\n`);
    return 1;
  }
}
