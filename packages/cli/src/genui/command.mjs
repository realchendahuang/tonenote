import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { CliUsageError, normalizeOrigin } from "../utils.mjs";
import { loadGenUiCatalog } from "./catalog.mjs";
import { compileGenUiPrompt } from "./prompt.mjs";
import { validateGenUiInput } from "./validator.mjs";

/**
 * @typedef {import("../cli.d.mts").CliRuntime} CliRuntime
 * @typedef {import("../cli.d.mts").CodingAgentDetection} CodingAgentDetection
 * @typedef {import("../cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("../cli.d.mts").GenUiPromptFormat} GenUiPromptFormat
 * @typedef {import("../cli.d.mts").GenUiPromptMode} GenUiPromptMode
 */

/**
 * @param {CliRuntime["stdin"]} runtimeStdin
 * @param {CodingAgentDetection} agentEnv
 * @returns {Promise<string>}
 */
export async function readStdinText(runtimeStdin, agentEnv) {
  if (typeof runtimeStdin === "function") {
    return await runtimeStdin();
  }
  if (typeof runtimeStdin === "string") {
    return runtimeStdin;
  }
  if (process.stdin.isTTY && agentEnv.isCodingAgent) {
    throw new CliUsageError(
      'No stdin piped in non-interactive coding-agent mode. Pass a file path or pipe input into "tonenote genui validate -".'
    );
  }
  /** @type {Buffer[]} */
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * @param {{
 *   args: string[];
 *   options: ParsedCliOptions;
 *   fetchFn: typeof globalThis.fetch;
 *   cwd: string;
 *   stdout: (text: string) => void;
 *   stderr: (text: string) => void;
 *   stdin?: CliRuntime["stdin"];
 *   agentEnv: CodingAgentDetection;
 *   timeoutMs: number;
 * }} ctx
 * @returns {Promise<number>}
 */
export async function handleGenUi({
  args,
  options,
  fetchFn,
  cwd,
  stdout,
  stderr,
  stdin,
  agentEnv,
  timeoutMs,
}) {
  const subcommand = (args[0] ?? "").trim().toLowerCase();
  if (!subcommand) {
    throw new CliUsageError(
      'Missing genui subcommand. Expected "prompt" or "validate". Run "tonenote genui --help" for usage.'
    );
  }

  if (subcommand === "prompt") {
    const origin = normalizeOrigin(options.origin, {
      allowInsecureHttp: options.allowInsecureHttp,
    });
    const loaded = await loadGenUiCatalog({
      catalogPath: options.catalog,
      cwd,
      origin,
      fetchFn,
      timeoutMs,
      allowRemote: true,
    });

    const format = /** @type {GenUiPromptFormat} */ (
      options.formatExplicit ? options.format : "compact"
    );
    const mode = /** @type {GenUiPromptMode} */ (options.mode ?? "standalone");
    const groups = options.groups
      ? options.groups
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean)
      : undefined;
    const components = options.components
      ? options.components
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : undefined;

    const compiled = compileGenUiPrompt(loaded.catalog, {
      groups,
      components,
      format,
      mode,
    });

    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            ...compiled,
            source: loaded.source,
            catalogPath: loaded.path,
            detectedAgent: agentEnv.agent,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    stdout(compiled.prompt);
    stderr(
      `[tone-genui] format=${compiled.format} mode=${compiled.mode} components=${compiled.selectedComponents.length}/${compiled.totalComponents} groups=${compiled.selectedGroups.join(",")} chars=${compiled.chars} estTokens=${compiled.estimatedTokens} source=${loaded.source}\n`
    );
    return 0;
  }

  if (subcommand === "validate") {
    const targetArg = args[1];
    if (!targetArg) {
      throw new CliUsageError(
        'Missing input file or "-". Usage: tonenote genui validate <file|-> [--catalog <path>] [--stream] [--repair-prompt] [--json]'
      );
    }

    const origin = normalizeOrigin(options.origin, {
      allowInsecureHttp: options.allowInsecureHttp,
    });
    const loaded = await loadGenUiCatalog({
      catalogPath: options.catalog,
      cwd,
      origin,
      fetchFn,
      timeoutMs,
      allowRemote: false,
    });

    let rawInput;
    if (targetArg === "-") {
      rawInput = await readStdinText(stdin, agentEnv);
    } else {
      const resolvedFile = path.resolve(cwd, targetArg);
      try {
        rawInput = await readFile(resolvedFile, "utf8");
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new CliUsageError(`Failed to read input file "${targetArg}": ${detail}`);
      }
    }

    const report = validateGenUiInput(rawInput, {
      catalog: loaded.catalog,
      catalogSource: /** @type {"file" | "local" | "builtin"} */ (loaded.source),
      catalogPath: loaded.path,
      stream: options.stream,
      includeRepairPrompt: options.repairPrompt || options.json,
    });

    if (options.json) {
      stdout(`${JSON.stringify(report, null, 2)}\n`);
      return report.ok ? 0 : 1;
    }

    if (options.repairPrompt) {
      if (report.ok) {
        stdout(
          `✓ Tone GenUI validation passed (${report.inputKind}, elements=${report.stats.elementCount}, depth=${report.stats.maxDepth}, nodes=${report.stats.expandedNodes}${report.stats.warningCount > 0 ? `, warnings=${report.stats.warningCount}` : ""}).\n`
        );
        return 0;
      }
      stdout(report.repairPrompt ?? "");
      stderr(
        `[tone-genui] Validation failed with ${report.stats.errorCount} error(s); emitted LLM repair prompt on stdout.\n`
      );
      return 1;
    }

    if (report.ok) {
      const lines = [
        `✓ Tone GenUI validation passed (kind=${report.inputKind}, elements=${report.stats.elementCount}, depth=${report.stats.maxDepth}, nodes=${report.stats.expandedNodes}, catalog=${report.catalogSource})`,
      ];
      if (report.warnings.length > 0) {
        lines.push(`Warnings (${report.warnings.length}):`);
        for (const warn of report.warnings) {
          lines.push(`  ! [${warn.code}] ${warn.message}`);
        }
      }
      stdout(`${lines.join("\n")}\n`);
      return 0;
    }

    const lines = [
      `✗ Tone GenUI validation failed (${report.stats.errorCount} error${report.stats.errorCount === 1 ? "" : "s"}, kind=${report.inputKind}):`,
      ...report.errors.map((err) => {
        const locParts = [
          err.line !== undefined ? `line ${err.line}` : null,
          err.path ?? err.elementId ?? null,
        ].filter(Boolean);
        const loc = locParts.length > 0 ? ` (${locParts.join(" ")})` : "";
        return `  - [${err.code}]${loc}: ${err.message}${err.suggestion ? `\n    Fix: ${err.suggestion}` : ""}`;
      }),
      "",
      'Tip: re-run with "--repair-prompt" or "--json" for LLM-ready repair diagnostics.',
    ];
    stdout(`${lines.join("\n")}\n`);
    return 1;
  }

  throw new CliUsageError(
    `Unknown genui subcommand "${subcommand}". Expected "prompt" or "validate".`
  );
}
