import { execFile } from "node:child_process";
import { chmod, lstat, mkdir, readFile, rename, rm, stat, symlink } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { promisify } from "node:util";
import { DEFAULT_ORIGIN, TONE_UI_MARKER_END, TONE_UI_MARKER_START } from "../constants.mjs";
import {
  GLOBAL_SKILL_HOST_ROOTS,
  HOST_DETECTION_SPECS,
  INIT_HOST_TARGETS,
  VALID_AGENTS,
} from "../hosts.mjs";
import {
  atomicWriteUtf8,
  CliRequestError,
  CliUsageError,
  fetchJson,
  fetchWithTimeout,
  normalizeOrigin,
  pathExists,
  readResponseTextBounded,
  readUtf8IfExists,
  sha256Hex,
  toPosixDisplayPath,
} from "../utils.mjs";
import { upsertMarkerBlock } from "./init.mjs";

/**
 * @typedef {import("../cli.d.mts").InitAgentDestination} InitAgentDestination
 * @typedef {import("../cli.d.mts").InitAgentLang} InitAgentLang
 * @typedef {import("../cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("../cli.d.mts").CodingAgentDetection} CodingAgentDetection
 */

const LIVE_SKILL_NAME = "tone-ui";
const VALID_PACKAGE_MANAGERS = new Set(["pnpm", "npm", "bun", "yarn"]);
const execFileAsync = promisify(execFile);

/**
 * Resolves unified host target aliases (`--target`, `--agent`, `--hosts`) across
 * `tonenote init` and `tonenote init-agent` while rejecting conflicting values.
 * @param {ParsedCliOptions} options
 * @param {"--target" | "--agent"} defaultFlagName
 * @returns {{ value: string | undefined; explicit: boolean; flagName: string }}
 */
export function resolveUnifiedHostOption(options, defaultFlagName = "--target") {
  /** @type {Array<{ flag: string; value: string }>} */
  const provided = [];
  if (options.agentExplicit && options.agent !== undefined) {
    provided.push({ flag: "--agent", value: options.agent });
  }
  if (options.targetExplicit && options.target !== undefined) {
    provided.push({ flag: "--target", value: options.target });
  }
  if (options.hostsExplicit && options.hosts !== undefined) {
    provided.push({ flag: "--hosts", value: options.hosts });
  }
  if (provided.length === 0) {
    return { value: undefined, explicit: false, flagName: defaultFlagName };
  }
  const first = provided[0];
  for (let i = 1; i < provided.length; i++) {
    if (provided[i].value !== first.value) {
      throw new CliUsageError(
        `Conflicting host flags: ${first.flag} "${first.value}" vs ${provided[i].flag} "${provided[i].value}". Pass only one (--agent, --target, and --hosts are aliases).`
      );
    }
  }
  return { value: first.value, explicit: true, flagName: first.flag };
}

/**
 * Mirrors `tone.mjs init --script --gate --git-hook` so `@tonenote/cli init` and `init-agent`
 * wire identical `package.json` audit scripts and `.git/hooks/pre-commit` hooks.
 * @param {{ cwd: string; script?: boolean; gate?: boolean; gitHook?: boolean; pm?: string; dryRun?: boolean }} params
 * @returns {Promise<Array<{ file: string; status: string }>>}
 */
export async function applyToneGateHooks({
  cwd,
  script = false,
  gate = false,
  gitHook = false,
  pm,
  dryRun = false,
}) {
  /** @type {Array<{ file: string; status: string }>} */
  const actions = [];
  const scriptRef = "~/.agents/skills/tone-ui/scripts/tone.mjs";

  if (pm && !VALID_PACKAGE_MANAGERS.has(pm)) {
    throw new CliUsageError(
      `Invalid --pm "${pm}". Expected one of: ${[...VALID_PACKAGE_MANAGERS].join(", ")}.`
    );
  }
  const resolvedPm = pm || "npm";

  if (script || gate) {
    const pkgPath = path.join(cwd, "package.json");
    const pkgRaw = await readUtf8IfExists(pkgPath);
    if (pkgRaw) {
      /** @type {{ scripts?: Record<string, string> }} */
      const pkg = JSON.parse(pkgRaw);
      pkg.scripts = pkg.scripts && typeof pkg.scripts === "object" ? pkg.scripts : {};
      const desiredLint = gate
        ? `node ${scriptRef} audit src --align`
        : `node ${scriptRef} audit src`;
      let pkgChanged = false;
      /** @type {string[]} */
      const pkgChanges = [];

      if (!pkg.scripts["lint:tone"]) {
        pkg.scripts["lint:tone"] = desiredLint;
        pkgChanged = true;
        pkgChanges.push(dryRun ? "would add scripts.lint:tone" : "added scripts.lint:tone");
      } else if (gate && !pkg.scripts["lint:tone"].includes("--align")) {
        pkg.scripts["lint:tone"] = `${pkg.scripts["lint:tone"]} --align`;
        pkgChanged = true;
        pkgChanges.push(
          dryRun
            ? "would upgrade scripts.lint:tone to --align"
            : "upgraded scripts.lint:tone to --align"
        );
      } else {
        pkgChanges.push("kept existing scripts.lint:tone");
      }

      if (gate) {
        const lintCmd = `${resolvedPm} run lint:tone`;
        const prebuild = pkg.scripts.prebuild;
        if (!prebuild) {
          pkg.scripts.prebuild = lintCmd;
          pkgChanged = true;
          pkgChanges.push(dryRun ? "would add scripts.prebuild" : "added scripts.prebuild");
        } else if (prebuild.includes("lint:tone")) {
          pkgChanges.push("kept existing scripts.prebuild");
        } else {
          pkg.scripts.prebuild = `${prebuild} && ${lintCmd}`;
          pkgChanged = true;
          pkgChanges.push(
            dryRun
              ? "would chain lint:tone into scripts.prebuild"
              : "chained lint:tone into scripts.prebuild"
          );
        }
      }

      if (pkgChanged && !dryRun) {
        await atomicWriteUtf8(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
      }
      actions.push({ file: "package.json", status: pkgChanges.join("; ") });
    } else {
      actions.push({ file: "package.json", status: "skipped (no package.json found)" });
    }
  }

  if (gitHook) {
    if (dryRun) {
      actions.push({
        file: ".git/hooks/pre-commit",
        status: "would install tone-ui pre-commit hook",
      });
      return actions;
    }

    let hookPath = null;
    try {
      const { stdout: gitOut } = await execFileAsync(
        "git",
        ["rev-parse", "--git-path", "hooks/pre-commit"],
        { cwd, encoding: "utf8", timeout: 5_000 }
      );
      const raw = gitOut.trim();
      if (raw) {
        hookPath = path.isAbsolute(raw) ? raw : path.resolve(cwd, raw);
      }
    } catch {
      const gitDir = path.join(cwd, ".git");
      try {
        const gitInfo = await stat(gitDir);
        if (gitInfo.isDirectory()) {
          hookPath = path.join(gitDir, "hooks", "pre-commit");
        }
      } catch {
        hookPath = null;
      }
    }

    if (!hookPath) {
      actions.push({ file: ".git/hooks/pre-commit", status: "skipped (not a git repository)" });
      return actions;
    }

    const displayPath = toPosixDisplayPath(path.relative(cwd, hookPath) || ".git/hooks/pre-commit");
    const hookBlock = [
      "# tone-ui:pre-commit:start",
      'TONE_CLI="${TONE_UI_CLI:-}"',
      'if [ -z "$TONE_CLI" ]; then',
      `  if [ -f "${scriptRef.replace(/^~/, "$HOME")}" ]; then`,
      `    TONE_CLI="${scriptRef.replace(/^~/, "$HOME")}"`,
      '  elif [ -f "./scripts/tone.mjs" ]; then',
      '    TONE_CLI="./scripts/tone.mjs"',
      "  fi",
      "fi",
      'if [ -n "$TONE_CLI" ] && command -v node >/dev/null 2>&1; then',
      "  STAGED_UI=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\\.(tsx|jsx|ts|vue|svelte|html|css)$' || true)",
      '  if [ -n "$STAGED_UI" ]; then',
      '    if [ -d "src" ]; then',
      '      node "$TONE_CLI" audit src --align',
      "    else",
      '      node "$TONE_CLI" audit . --align',
      "    fi",
      "  fi",
      "fi",
      "# tone-ui:pre-commit:end",
    ].join("\n");

    const existing = await readUtf8IfExists(hookPath);
    if (existing === null) {
      await atomicWriteUtf8(hookPath, `#!/bin/sh\nset -e\n\n${hookBlock}\n`);
      await chmod(hookPath, 0o755).catch(() => {});
      actions.push({ file: displayPath, status: "created" });
    } else if (existing.includes("# tone-ui:pre-commit:start")) {
      actions.push({ file: displayPath, status: "kept existing tone-ui pre-commit hook" });
    } else {
      const sep = existing.endsWith("\n\n") ? "" : existing.endsWith("\n") ? "\n" : "\n\n";
      await atomicWriteUtf8(hookPath, `${existing}${sep}${hookBlock}\n`);
      await chmod(hookPath, 0o755).catch(() => {});
      actions.push({ file: displayPath, status: "appended" });
    }
  }

  return actions;
}

/**
 * @param {string} homeDir
 * @param {string | undefined} overrideCacheDir
 * @returns {string}
 */
function resolveSkillCacheDir(homeDir, overrideCacheDir) {
  if (overrideCacheDir && overrideCacheDir.trim()) {
    return path.resolve(overrideCacheDir.trim());
  }
  if (homeDir === os.homedir()) {
    if (process.platform === "win32") {
      const localAppData = process.env.LOCALAPPDATA?.trim();
      if (localAppData) {
        return path.join(localAppData, LIVE_SKILL_NAME);
      }
    }
    const xdg = process.env.XDG_CACHE_HOME?.trim();
    if (xdg) {
      return path.join(xdg, LIVE_SKILL_NAME);
    }
  }
  return path.join(homeDir, ".cache", LIVE_SKILL_NAME);
}

/**
 * @param {string} cacheDir
 * @returns {Promise<{
 *   schemaVersion: number;
 *   origin: string;
 *   lastSyncAt: string | null;
 *   contentHash: string | null;
 *   entries: Record<string, { url?: string; etag?: string | null; bytes?: number; updatedAt?: string; checkedAt?: string }>;
 * }>}
 */
async function loadSkillCacheState(cacheDir) {
  const raw = await readUtf8IfExists(path.join(cacheDir, "state.json"));
  if (!raw) {
    return {
      schemaVersion: 1,
      origin: DEFAULT_ORIGIN,
      lastSyncAt: null,
      contentHash: null,
      entries: {},
    };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      schemaVersion: 1,
      origin: typeof parsed.origin === "string" ? parsed.origin : DEFAULT_ORIGIN,
      lastSyncAt: typeof parsed.lastSyncAt === "string" ? parsed.lastSyncAt : null,
      contentHash: typeof parsed.contentHash === "string" ? parsed.contentHash : null,
      entries:
        parsed.entries && typeof parsed.entries === "object" && !Array.isArray(parsed.entries)
          ? parsed.entries
          : {},
    };
  } catch {
    return {
      schemaVersion: 1,
      origin: DEFAULT_ORIGIN,
      lastSyncAt: null,
      contentHash: null,
      entries: {},
    };
  }
}

/**
 * @param {{
 *   fetchFn: typeof globalThis.fetch;
 *   url: string;
 *   label: string;
 *   destPath: string;
 *   state: Awaited<ReturnType<typeof loadSkillCacheState>>;
 *   key: string;
 *   timeoutMs: number;
 *   executable?: boolean;
 *   expectedSha256?: string;
 *   requireSha256?: boolean;
 * }} params
 * @returns {Promise<{ status: "updated" | "not-modified"; text: string; etag: string | null }>}
 */
async function syncSkillArtifact({
  fetchFn,
  url,
  label,
  destPath,
  state,
  key,
  timeoutMs,
  executable = false,
  expectedSha256,
  requireSha256 = false,
}) {
  if (requireSha256 && (!expectedSha256 || !/^[a-f0-9]{64}$/i.test(expectedSha256))) {
    throw new CliRequestError(
      `Refusing to install executable ${label} (${url}): missing valid 64-char SHA-256 checksum in /.well-known/skills/index.json.`
    );
  }
  const normalizedExpected = expectedSha256 ? expectedSha256.toLowerCase() : null;
  const prev = state.entries[key] ?? {};
  const existing = await readUtf8IfExists(destPath);
  /** @type {Record<string, string>} */
  const headers = {
    Accept: "*/*",
    "User-Agent": "tonenote-cli",
  };
  if (prev.etag && existing !== null) {
    headers["If-None-Match"] = prev.etag;
  }

  const response = await fetchWithTimeout(fetchFn, url, label, headers, timeoutMs);
  if (response.status === 304 && existing !== null) {
    if (normalizedExpected) {
      const existingSha = sha256Hex(existing);
      if (existingSha !== normalizedExpected) {
        throw new CliRequestError(
          `Integrity check failed for cached ${label} (${url}): expected SHA-256 ${normalizedExpected.slice(0, 12)}…, got ${existingSha.slice(0, 12)}….`
        );
      }
    }
    state.entries[key] = {
      ...prev,
      url,
      checkedAt: new Date().toISOString(),
    };
    return { status: "not-modified", text: existing, etag: prev.etag ?? null };
  }
  if (!response.ok) {
    throw new CliRequestError(
      `Failed to fetch ${label} (${url}): HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
      response.status
    );
  }
  const text = await readResponseTextBounded(response, label, url);
  if (normalizedExpected) {
    const actualSha = sha256Hex(text);
    if (actualSha !== normalizedExpected) {
      throw new CliRequestError(
        `SHA-256 integrity mismatch for ${label} (${url}): expected ${normalizedExpected.slice(0, 12)}…, got ${actualSha.slice(0, 12)}…. Refusing to write artifact.`,
        response.status
      );
    }
  }
  const etag = response.headers.get("etag");
  await atomicWriteUtf8(destPath, text);
  if (executable) {
    try {
      await chmod(destPath, 0o755);
    } catch {
      // Ignore chmod errors on filesystems without POSIX mode bits.
    }
  }
  state.entries[key] = {
    url,
    etag,
    bytes: Buffer.byteLength(text, "utf8"),
    updatedAt: new Date().toISOString(),
    checkedAt: new Date().toISOString(),
  };
  return { status: "updated", text, etag };
}

/**
 * @param {string} homeDir
 * @param {string} canonicalDir
 * @returns {Promise<string[]>}
 */
/**
 * @param {string} homeDir
 * @param {string} canonicalDir
 * @param {(text: string) => void} [warn]
 * @returns {Promise<string[]>}
 */
async function linkDetectedGlobalSkillRoots(homeDir, canonicalDir, warn) {
  const agentRoots = GLOBAL_SKILL_HOST_ROOTS.map((rel) => path.join(homeDir, ...rel.split("/")));
  /** @type {string[]} */
  const linked = [];
  for (const agentRoot of agentRoots) {
    if (!(await pathExists(agentRoot))) continue;
    const skillsParent = path.join(agentRoot, "skills");
    const targetLink = path.join(skillsParent, LIVE_SKILL_NAME);
    if (path.resolve(targetLink) === path.resolve(canonicalDir)) continue;
    await mkdir(skillsParent, { recursive: true });
    let existingKind = null;
    try {
      const info = await lstat(targetLink);
      existingKind = info.isSymbolicLink() ? "symlink" : info.isDirectory() ? "dir" : "file";
    } catch {
      existingKind = null;
    }
    if (existingKind === "symlink" || existingKind === "file") {
      await rm(targetLink, { force: true });
    } else if (existingKind === "dir") {
      const backup = `${targetLink}.bak.${Date.now()}`;
      await rename(targetLink, backup);
      if (warn) {
        warn(`Note: Backed up existing skill directory "${targetLink}" -> "${backup}".\n`);
      }
    }
    try {
      await symlink(canonicalDir, targetLink, process.platform === "win32" ? "junction" : "dir");
      linked.push(targetLink);
    } catch {
      // Fallback to copy on platforms restricting symlinks.
      const skillMd = await readFile(path.join(canonicalDir, "SKILL.md"), "utf8");
      const scriptJs = await readFile(path.join(canonicalDir, "scripts", "tone.mjs"), "utf8");
      await atomicWriteUtf8(path.join(targetLink, "SKILL.md"), skillMd);
      const copiedScriptPath = path.join(targetLink, "scripts", "tone.mjs");
      await atomicWriteUtf8(copiedScriptPath, scriptJs);
      await chmod(copiedScriptPath, 0o755).catch(() => {});
      if (warn) {
        warn(
          `Note: Symlink unavailable; copied SKILL.md and scripts/tone.mjs into "${targetLink}".\n`
        );
      }
      linked.push(targetLink);
    }
  }
  return linked;
}

/**
 * @param {{
 *   args: string[];
 *   options: ParsedCliOptions;
 *   fetchFn: typeof globalThis.fetch;
 *   cwd: string;
 *   homeDir: string;
 *   cacheDir?: string;
 *   stdout: (text: string) => void;
 *   stderr?: (text: string) => void;
 *   timeoutMs: number;
 * }} ctx
 * @returns {Promise<number>}
 */
export async function handleSkill({
  args,
  options,
  fetchFn,
  cwd,
  homeDir,
  cacheDir,
  stdout,
  stderr,
  timeoutMs,
}) {
  const subcommand = (args[0] ?? "status").trim().toLowerCase();
  if (subcommand !== "install" && subcommand !== "sync" && subcommand !== "status") {
    throw new CliUsageError(
      `Unknown skill subcommand "${subcommand}". Expected one of: install, sync, status.`
    );
  }

  if (options.dir && options.global) {
    throw new CliUsageError("Flags --dir and --global cannot be combined in skill command.");
  }

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const resolvedHome = path.resolve(homeDir);
  const isCustomDir = Boolean(options.dir && !options.global);
  const skillDir = isCustomDir
    ? path.resolve(cwd, /** @type {string} */ (options.dir))
    : path.join(resolvedHome, ".agents", "skills", LIVE_SKILL_NAME);
  const resolvedCacheDir = resolveSkillCacheDir(resolvedHome, cacheDir);
  const state = await loadSkillCacheState(resolvedCacheDir);

  if (subcommand === "status") {
    const skillMdExists = await pathExists(path.join(skillDir, "SKILL.md"));
    const scriptExists = await pathExists(path.join(skillDir, "scripts", "tone.mjs"));
    const installed = skillMdExists && scriptExists;
    const indexUrl = `${origin}/.well-known/skills/index.json`;
    let remoteHash = null;
    let remoteVersion = null;
    try {
      const index = await fetchJson(fetchFn, indexUrl, "skills index", timeoutMs);
      if (index && typeof index.contentHash === "string") {
        remoteHash = index.contentHash;
      }
      if (index && typeof index.version === "string") {
        remoteVersion = index.version;
      }
    } catch {
      remoteHash = null;
    }

    const statusLabel = !installed
      ? "not-installed"
      : !remoteHash
        ? "offline"
        : !state.contentHash
          ? "unknown"
          : remoteHash !== state.contentHash
            ? "outdated"
            : "up-to-date";

    const report = {
      installed,
      status: statusLabel,
      skillDir,
      cacheDir: resolvedCacheDir,
      origin,
      contentHash: state.contentHash,
      remoteHash,
      remoteVersion,
      lastSyncAt: state.lastSyncAt,
    };

    if (options.json) {
      stdout(`${JSON.stringify(report, null, 2)}\n`);
      return 0;
    }

    stdout(
      [
        `Tone UI Live-Sync Skill (${statusLabel})`,
        `  Skill dir:    ${skillDir}`,
        `  Cache dir:    ${resolvedCacheDir}`,
        `  SSOT origin:  ${origin}`,
        `  Synced hash:  ${state.contentHash ?? "(not synced yet)"}`,
        `  Remote hash:  ${remoteHash ?? "(unavailable)"}`,
        `  Last sync:    ${state.lastSyncAt ?? "(never)"}`,
        "",
      ].join("\n")
    );
    return 0;
  }

  const skillMdPath = path.join(skillDir, "SKILL.md");
  const scriptPath = path.join(skillDir, "scripts", "tone.mjs");
  const cachedStartFile = path.join(resolvedCacheDir, "start.md");
  const cachedSlugIndexFile = path.join(resolvedCacheDir, "slug-index.json");
  const cachedRetrievalMapFile = path.join(resolvedCacheDir, "retrieval-map.json");

  const previousHash = state.contentHash;
  // Fetch /.well-known/skills/index.json first to enforce SHA-256 verification on executable scripts/tone.mjs
  const skillIndexJson = await fetchJson(
    fetchFn,
    `${origin}/.well-known/skills/index.json`,
    "skill discovery index",
    timeoutMs
  );
  const toneSkillEntry = Array.isArray(skillIndexJson?.skills)
    ? skillIndexJson.skills.find(
        (/** @type {any} */ s) => s && typeof s === "object" && s.name === LIVE_SKILL_NAME
      )
    : null;
  const skillChecksums =
    toneSkillEntry && typeof toneSkillEntry.checksums === "object" && toneSkillEntry.checksums
      ? /** @type {Record<string, unknown>} */ (toneSkillEntry.checksums)
      : {};
  const expectedScriptSha256 =
    typeof skillChecksums["scripts/tone.mjs"] === "string"
      ? skillChecksums["scripts/tone.mjs"]
      : undefined;
  const expectedSkillMdSha256 =
    typeof skillChecksums["SKILL.md"] === "string" ? skillChecksums["SKILL.md"] : undefined;

  const [bootstrapSkill, bootstrapScript, startRes, slugIndexRes, retrievalMapRes] =
    await Promise.all([
      syncSkillArtifact({
        fetchFn,
        url: `${origin}/.well-known/skills/${LIVE_SKILL_NAME}/SKILL.md`,
        label: "bootstrap SKILL.md",
        destPath: skillMdPath,
        state,
        key: "bootstrap-skill",
        timeoutMs,
        expectedSha256: expectedSkillMdSha256,
      }),
      syncSkillArtifact({
        fetchFn,
        url: `${origin}/.well-known/skills/${LIVE_SKILL_NAME}/scripts/tone.mjs`,
        label: "tone.mjs sync script",
        destPath: scriptPath,
        state,
        key: "bootstrap-script",
        timeoutMs,
        executable: true,
        expectedSha256: expectedScriptSha256,
        requireSha256: true,
      }),
      syncSkillArtifact({
        fetchFn,
        url: `${origin}/r/tone/start.md`,
        label: "L0 start.md router",
        destPath: cachedStartFile,
        state,
        key: "progressive:start",
        timeoutMs,
      }),
      syncSkillArtifact({
        fetchFn,
        url: `${origin}/r/tone/slug-index.json`,
        label: "compact slug-index.json",
        destPath: cachedSlugIndexFile,
        state,
        key: "slug-index-json",
        timeoutMs,
      }),
      syncSkillArtifact({
        fetchFn,
        url: `${origin}/r/tone/retrieval-map.json`,
        label: "progressive retrieval-map.json",
        destPath: cachedRetrievalMapFile,
        state,
        key: "retrieval-map-json",
        timeoutMs,
      }),
    ]);

  let nextHash = previousHash;
  try {
    const parsedIndex = JSON.parse(slugIndexRes.text);
    if (parsedIndex && typeof parsedIndex.contentHash === "string") {
      nextHash = parsedIndex.contentHash;
    }
  } catch {
    // Fallback to retrieval-map or skills index hash.
  }
  if (!nextHash && typeof skillIndexJson?.contentHash === "string") {
    nextHash = skillIndexJson.contentHash;
  }

  state.origin = origin;
  state.contentHash = nextHash;
  state.lastSyncAt = new Date().toISOString();
  await atomicWriteUtf8(
    path.join(resolvedCacheDir, "state.json"),
    `${JSON.stringify(state, null, 2)}\n`
  );

  /** @type {string[]} */
  let linkedPaths = [];
  if (subcommand === "install" && !isCustomDir) {
    linkedPaths = await linkDetectedGlobalSkillRoots(resolvedHome, skillDir, stderr);
  }

  const summary = {
    action: subcommand,
    skillDir,
    cacheDir: resolvedCacheDir,
    origin,
    cjk: options.cjk,
    previousHash,
    contentHash: nextHash,
    linkedPaths,
    statuses: {
      bootstrapSkill: bootstrapSkill.status,
      bootstrapScript: bootstrapScript.status,
      start: startRes.status,
      slugIndex: slugIndexRes.status,
      retrievalMap: retrievalMapRes.status,
    },
  };

  if (options.json) {
    stdout(`${JSON.stringify(summary, null, 2)}\n`);
    return 0;
  }

  const actionTitle = subcommand === "install" ? "Installed" : "Synced";
  const allUnchanged = Object.values(summary.statuses).every((s) => s === "not-modified");
  stdout(
    [
      `${actionTitle} Tone UI Live-Sync Skill (${allUnchanged ? "304 unchanged" : (nextHash ?? "200 synced")}):`,
      `  Skill dir:    ${skillDir}`,
      `  Cache dir:    ${resolvedCacheDir}`,
      `  SSOT origin:  ${origin}`,
      ...(linkedPaths.length > 0 ? [`  Linked roots: ${linkedPaths.join(", ")}`] : []),
      "",
    ].join("\n")
  );
  return 0;
}

/**
 * Generates the concise Tone UI & GenUI guidance block injected by `tonenote init-agent`.
 * @param {InitAgentLang} [lang]
 * @returns {string}
 */
export function buildToneUiAgentGuide(lang = "en") {
  if (lang === "zh") {
    return [
      "## Tone UI & Tone GenUI 编码约束（TN-BRAND-111）",
      "",
      "### 0. 11 条核心设计原则（P0 最高公理一票否决 · P1 交互与无障碍底线）",
      "- **总纲与冲突裁决**：简约不简单，克制不放肆。P0（01–07）管视觉秩序与信息组织，与任何装饰或冗余冲突时 **P0 拥有一票否决权**；P1（08–11）管交互契约与无障碍（完整真源：`https://tonenote.chendahuang.com/r/tone/principles.json` / `tone.mjs principles`）。",
      "- **P0-01 奥卡姆剃刀**：如无必要，勿增实体；每个容器、图标、徽章、分隔线、副标题与新概念都必须不可替代，拿掉不影响理解与操作就删除。",
      "- **P0-02 关注点分离**：一页只承载一种核心概念，把不同维度的事分到不同页面；官网展示与日常工作台分离。",
      "- **P0-03 渐进披露**：首屏直接呈现真实任务与常用操作；默认项静默生效并收进设置，禁止在主流程占行提示；高阶与条件字段按需展开。",
      "- **P0-04 层次分明**：靠亲密性留白、对齐与同心圆角分组，严禁多层套娃边框；卡片、侧栏与表格保持实心纸面，玻璃仅用于浮层与激活胶囊。",
      "- **P0-05 单一焦点**：单视图仅保留 1 个主 CTA；维持 90% 纯净中性底色、9% 单色墨阶、`<= 1%` 功能强调色；禁止粉彩状态盒与紫色光晕。",
      "- **P0-06 直觉优先**：能靠设计和图标一眼点到的，就别用文字解释；文字是最后手段，仅在容易猜错或有不可逆风险时使用（保留 `aria-label`）。",
      "- **P0-07 清晰可辨**：控件形态自带可供性、选项摆在手边不考记性；禁止冗余副标题、全大写眉标（`01 ·`）与占位假词，按钮写 `<动词> <对象>`。",
      "- **P1-08 习惯一致**：对外顺应通用习惯（`⌘K` 搜索、`Esc` 关闭、Logo 回首页），对内统一组件美学、按钮顺序与术语（`删除` 不可逆 vs `移出` 可逆）。",
      "- **P1-09 即时反馈**：常规过渡 `<= 250ms`、退出更快（`--tone-ease-exit`）且可打断；带 Tab/筛选/折叠的容器顶对齐防锚点跳动，悬停内部控件时暂停装饰倾斜；实时数字用 `font-sans tone-tabular`；完整尊重减弱动态效果与极速模式。",
      "- **P1-10 容错可逆**：禁用原生 `window.alert`/`confirm`；可逆操作直接执行并附撤销提示（`ToneToast`），不可逆操作先呈后果；空态与报错指明原因与补救入口。",
      "- **P1-11 人人可用**：明暗双模均满足 WCAG AA，`>= 12px` 字号底线与 `400/500/600` 字重（禁叠 `opacity-*` 发灰），可见双环 `.tone-focus`，触屏 `>= 44px` 热区、`>= 16px` 移动端输入字号，中文输入法严守 `isComposing` 防误提交。",
      "",
      "### 1. Tone UI 视觉与 Token 红线",
      "- **仅使用语义 Token**：样式必须消费 `--tone-*` CSS 变量，严禁硬编码 `#hex` / `rgb()` / Tailwind 原始色板，严禁 `transition-all`。",
      "- **极性隔离**：`--tone-ink-on-primary` 与 `--tone-bevel-primary` 仅用于 `--tone-primary` 反相主表面；彩色语义表面（`accent`/`danger`/`success`/`warning`/`info`/`ai`）统一使用 `--tone-ink-on-accent` / `--tone-bevel-solid`。",
      "- **架构边界**：零 `@radix-ui/*`（React 19 统一基于 `@base-ui/react`），禁止在普通布局卡片上施加液态玻璃模糊（仅浮层 Overlay 可用）。",
      "- **离线合规、真机验收与 AI 协作**：可通过 `https://tonenote.chendahuang.com/zh/ai` 提示词接入（或可选 `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` / `tonenote skill install --global` 安装全局技能），运行 `tone.mjs audit` 离线校验 `TONE-001`–`TONE-024`，用零 Playwright 原生 CDP `tone.mjs verify [--review-pack] [--motion]` 与离线 `tone.mjs compare` 完成视觉与动效复核，并用 `tone.mjs handoff --to reviewer|ux|worker` + `tone.mjs guide multi-agent` 执行脱敏交接与双轮防震荡门禁（`tone.mjs check-update` 安全只读检查更新）。",
      "",
      "### 2. Tone GenUI（受限生成式 UI）契约",
      "- **标准协议**：使用扁平元素表 `{ root, elements, state }` 或 RFC 6902 JSONL 补丁流（对话混排时包裹在 ```` ```tone-ui ```` 围栏中）；省略空 `children`，数据与图表一律采用内联数组 props（`columns`/`rows`/`data`/`series`/`items`）。",
      "- **安全护栏**：仅允许 Catalog 白名单组件与声明式动作；严禁输出 `dangerouslySetInnerHTML`、`__proto__`、`constructor`、`prototype`、`render`、`asChild`、内联 `on*` 事件属性，或 `javascript:`/`data:`/`vbscript:` URL；禁止模型可控 `new RegExp`；`destructive` 动作必须经 fail-closed 人工审批门禁。",
      "- **离线 CLI 工作流**：",
      "  - 按分组导出紧凑 Prompt：`tonenote genui prompt --groups layout,input,charts --format compact`",
      "  - 离线校验并生成修复诊断：`tonenote genui validate <spec.json|-> --repair-prompt`",
    ].join("\n");
  }

  return [
    "## Tone UI & Tone GenUI Agent Guide (TN-BRAND-111)",
    "",
    "### 0. 11 Core Design Principles (P0 Veto Power · P1 Interaction & Inclusion)",
    "- **Charter & precedence**: Simple, not simplistic; restrained, not loud. Whenever any layout, copy, or component choice conflicts with P0, **P0 wins** (full SSOT: `https://tonenote.chendahuang.com/r/tone/principles.json` / `tone.mjs principles`).",
    "- **P0-01 Occam's Razor**: Do not multiply entities beyond necessity; every container, icon, badge, divider, subtitle, and UI concept must earn its place.",
    "- **P0-02 Separation of Concerns**: Give each screen one clear concern and split unrelated concepts onto separate pages; keep showcase vs workspace separate.",
    "- **P0-03 Essential First, Advanced on Demand**: Put the first row of real work and frequent controls above the fold; keep routine defaults silent in Settings; reveal advanced/conditional fields on demand.",
    "- **P0-04 Space Over Chrome & Honest Surfaces**: Group via proximity, whitespace, alignment, and soft tonal fills; zero nested bordered cards; opaque layout panels & overlay-only glass.",
    "- **P0-05 Single Focus & 90/9/1**: One primary CTA per view; 90% pure neutral ground, 9% monochrome ink, `<= 1%` functional accent; zero pastel status boxes or purple glows.",
    "- **P0-06 Intuition First**: If layout, form, or a universal icon lets people click on instinct, do not explain it in words. Text is the last resort (keep `aria-label`).",
    "- **P0-07 Recognition Over Recall & Clear Copy**: Clear control affordances and visible choices; zero filler subtitles, zero ALL-CAPS eyebrows (`01 ·`), zero dummy copy; `<Verb> <Object>` CTAs.",
    "- **P1-08 Conventions & Consistency**: Honor external conventions (`⌘K`, `Esc`, logo returns home); keep unified component language, predictable button order, and `Delete` (irreversible) vs `Remove` (unlink).",
    "- **P1-09 Instant Feedback & Calm Motion**: Routine transitions `<= 250ms` with faster exits (`--tone-ease-exit`) and interruptibility; top-anchor tabbed/filtered/collapsible panels (no `my-auto` anchor shifts), pause decorative tilt on inner controls, use `font-sans tone-tabular` for live numbers, and honor reduced/instant motion.",
    "- **P1-10 Forgiveness & Safe Recovery**: Never use `window.alert`/`confirm`; execute reversible actions immediately with Undo `ToneToast`, guard irreversible loss with clear consequence dialogs, and give empty/error states actionable recovery.",
    "- **P1-11 Accessible by Default**: Meet WCAG AA in Light & Dark, hold `>= 12px` floor & `400/500/600` weights (zero `opacity-*` haze), visible `.tone-focus` rings, `>= 44px` touch targets, `16px` mobile inputs, and CJK IME `isComposing` guards.",
    "",
    "### 1. Tone UI Visual & Token Guardrails",
    "- **Semantic tokens only**: Consume `--tone-*` tokens exclusively. Never hardcode `#hex` / `rgb()` / raw Tailwind palette scales, and never use `transition-all`.",
    "- **Polarity discipline**: Pair `--tone-ink-on-primary` / `--tone-bevel-primary` only with inverting `--tone-primary`; use `--tone-ink-on-accent` / `--tone-bevel-solid` on non-inverting colored surfaces (`accent`, `danger`, `success`, `warning`, `info`, `ai`).",
    "- **Architecture boundaries**: Zero `@radix-ui/*` (React 19 uses `@base-ui/react`), zero runtime CSS-in-JS, and never apply liquid glass blur to ordinary layout cards (overlay-only).",
    "- **Offline compliance, real-browser verify & AI-to-AI handoff**: Connect prompt-first via `https://tonenote.chendahuang.com/en/ai` (or optionally install globally via `curl -fsSL https://tonenote.chendahuang.com/skill/install.sh | sh` or `tonenote skill install --global`), audit `TONE-001`–`TONE-024` offline via `tone.mjs audit`, run zero-Playwright native CDP `tone.mjs verify [--review-pack] [--motion]` + offline `tone.mjs compare`, use `tone.mjs handoff --to reviewer|ux|worker` + `tone.mjs guide multi-agent` for sanitized handoffs and 2-round anti-oscillation verdict gates, and check updates read-only via `tone.mjs check-update`.",
    "",
    "### 2. Tone GenUI (Constrained Generative UI) Contract",
    "- **Standard protocol**: Emit a flat element map `{ root, elements, state }` or RFC 6902 JSONL patch stream (wrapped in a ```` ```tone-ui ```` fence in chat mode); omit empty `children` and pass data/chart arrays inline via props (`columns`, `rows`, `data`, `series`, `items`).",
    "- **Security guardrails**: Use allowlisted catalog components and declared actions only. Never emit `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` handlers, or `javascript:`/`data:`/`vbscript:` URLs. Never use model-controlled `new RegExp`; `destructive` actions require fail-closed human approval.",
    "- **Offline CLI workflow**:",
    "  - Compile compact prompt: `tonenote genui prompt --groups layout,input,charts --format compact`",
    "  - Offline validate + repair diagnostics: `tonenote genui validate <spec.json|-> --repair-prompt`",
  ].join("\n");
}

/**
 * @param {string} cwd
 * @param {string} homeDir
 * @returns {Promise<InitAgentDestination[]>}
 */
async function detectAutoInitAgentDestinations(cwd, homeDir) {
  /** @type {Set<InitAgentDestination>} */
  const detected = new Set();

  for (const spec of HOST_DETECTION_SPECS) {
    const candidates = [
      ...spec.projectRelPaths.map((rel) => path.join(cwd, rel)),
      ...spec.homeRelPaths.map((rel) => path.join(homeDir, rel)),
    ];
    for (const candidate of candidates) {
      if (await pathExists(candidate)) {
        detected.add(spec.dest);
        break;
      }
    }
  }

  if (detected.size === 0) {
    detected.add("agents");
  }
  /** @type {InitAgentDestination[]} */
  const order = ["agents", "cursor", "claude", "windsurf"];
  return order.filter((d) => detected.has(d));
}

/**
 * @param {string} rawTarget
 * @param {string} cwd
 * @param {string} homeDir
 * @param {string} [flagName]
 * @returns {Promise<InitAgentDestination[]>}
 */
async function resolveInitAgentDestinations(rawTarget, cwd, homeDir, flagName = "--target") {
  const tokens = rawTarget
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) {
    throw new CliUsageError(
      `Flag ${flagName} requires one or more targets: ${INIT_HOST_TARGETS.join(", ")}.`
    );
  }

  /** @type {Set<InitAgentDestination>} */
  const destinations = new Set();
  for (const token of tokens) {
    if (!VALID_AGENTS.has(token)) {
      throw new CliUsageError(
        `Invalid ${flagName} "${token}". Expected one of: ${INIT_HOST_TARGETS.join(", ")}.`
      );
    }
    if (token === "all") {
      destinations.add("agents");
      destinations.add("cursor");
      destinations.add("claude");
      destinations.add("windsurf");
    } else if (token === "auto") {
      for (const d of await detectAutoInitAgentDestinations(cwd, homeDir)) {
        destinations.add(d);
      }
    } else if (token === "cursor" || token === "claude" || token === "windsurf") {
      destinations.add(token);
    } else {
      // agents, codex, antigravity, cline, roo, opencode -> standardized AGENTS.md
      destinations.add("agents");
    }
  }

  /** @type {InitAgentDestination[]} */
  const order = ["agents", "cursor", "claude", "windsurf"];
  return order.filter((d) => destinations.has(d));
}

/**
 * @param {InitAgentDestination} dest
 * @returns {{ relPath: string; defaultHeader: string }}
 */
function getInitAgentDestinationSpec(dest) {
  if (dest === "cursor") {
    return {
      relPath: ".cursor/rules/tone-ui.mdc",
      defaultHeader: [
        "---",
        'description: "Enforce Tone UI semantic tokens, zero AI-slop microcopy, and Tone GenUI guardrails"',
        'globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html", "**/*.css"]',
        "alwaysApply: true",
        "---",
      ].join("\n"),
    };
  }
  if (dest === "claude") {
    return { relPath: ".claude/rules/tone-ui.md", defaultHeader: "" };
  }
  if (dest === "windsurf") {
    return { relPath: ".windsurf/rules/tone-ui.md", defaultHeader: "" };
  }
  return { relPath: "AGENTS.md", defaultHeader: "" };
}

/**
 * @param {{
 *   options: ParsedCliOptions;
 *   cwd: string;
 *   homeDir: string;
 *   stdout: (text: string) => void;
 *   stderr: (text: string) => void;
 *   agentEnv: CodingAgentDetection;
 * }} ctx
 * @returns {Promise<number>}
 */
export async function handleInitAgent({ options, cwd, homeDir, stdout, stderr, agentEnv }) {
  const rawLang = options.lang ?? "en";
  if (rawLang !== "zh" && rawLang !== "en") {
    throw new CliUsageError(`Invalid --lang "${rawLang}". Expected "zh" or "en".`);
  }
  /** @type {InitAgentLang} */
  const lang = rawLang;

  const hostOpt = resolveUnifiedHostOption(options, "--target");
  if (hostOpt.explicit && options.file) {
    throw new CliUsageError(
      `Flags --file and ${hostOpt.flagName} cannot be combined in init-agent.`
    );
  }

  const innerBlock = buildToneUiAgentGuide(lang);
  const useMultiHost =
    hostOpt.explicit || (!options.file && (options.gate || options.script || options.gitHook));

  if (useMultiHost) {
    const rawTarget = hostOpt.value ?? "agents";
    const resolvedHome = path.resolve(homeDir);
    const destinations = await resolveInitAgentDestinations(
      rawTarget,
      cwd,
      resolvedHome,
      hostOpt.flagName
    );
    /** @type {Array<{ destination: InitAgentDestination; file: string; path: string; action: "created" | "updated" | "unchanged"; written: boolean; content?: string }>} */
    const results = [];

    for (const dest of destinations) {
      const spec = getInitAgentDestinationSpec(dest);
      const fullPath = path.resolve(cwd, spec.relPath);
      /** @type {string | null} */
      let existing = null;
      try {
        const info = await stat(fullPath);
        if (info.isDirectory()) {
          throw new CliUsageError(`Target path "${spec.relPath}" is a directory, not a file.`);
        }
        existing = await readFile(fullPath, "utf8");
      } catch (error) {
        if (error instanceof CliUsageError) throw error;
        if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
          throw error;
        }
      }

      const nextContent = upsertMarkerBlock(existing, innerBlock, {
        defaultHeader: spec.defaultHeader,
        fileLabel: spec.relPath,
        markerStart: TONE_UI_MARKER_START,
        markerEnd: TONE_UI_MARKER_END,
      });
      /** @type {"created" | "updated" | "unchanged"} */
      const action =
        existing === null ? "created" : existing === nextContent ? "unchanged" : "updated";
      const written = !options.dryRun && action !== "unchanged";

      if (written) {
        await atomicWriteUtf8(fullPath, nextContent);
      }

      results.push({
        destination: dest,
        file: spec.relPath,
        path: fullPath,
        action,
        written,
        ...(options.dryRun ? { content: nextContent } : {}),
      });
    }

    const gateActions =
      options.script || options.gate || options.gitHook
        ? await applyToneGateHooks({
            cwd,
            script: options.script,
            gate: options.gate,
            gitHook: options.gitHook,
            pm: options.pm,
            dryRun: options.dryRun,
          })
        : [];
    const actions = [...results.map((r) => ({ file: r.file, status: r.action })), ...gateActions];

    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            cli: "@tonenote/cli",
            mode: "gate",
            projectRoot: cwd,
            target: rawTarget,
            destinations,
            lang,
            gate: options.gate,
            script: options.script || options.gate,
            gitHook: options.gitHook,
            dryRun: options.dryRun,
            files: results,
            actions,
            markers: {
              start: TONE_UI_MARKER_START,
              end: TONE_UI_MARKER_END,
            },
            detectedAgent: agentEnv.agent,
            nonInteractive: agentEnv.nonInteractive,
            siblingCommand: "tonenote init tone --agent auto",
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    if (options.dryRun) {
      for (const item of results) {
        stdout(`=== ${item.file} (${item.action}) ===\n${item.content ?? ""}\n`);
      }
      for (const ga of gateActions) {
        stdout(`=== ${ga.file} (${ga.status}) ===\n`);
      }
      stderr(
        `[dry-run] Would sync ${results.length} host rule file(s) (target=${rawTarget}, lang=${lang}, no files written).\n`
      );
      return 0;
    }

    for (const item of results) {
      stdout(
        `✓ ${item.file} (${item.action}, lang=${lang}) — Tone UI & GenUI guide synced [${TONE_UI_MARKER_START} ... ${TONE_UI_MARKER_END}]\n`
      );
    }
    for (const ga of gateActions) {
      stdout(`✓ ${ga.file} (${ga.status})\n`);
    }
    return 0;
  }

  const rawFile = options.file ?? "AGENTS.md";
  if (!rawFile.trim() || rawFile.includes("\0")) {
    throw new CliUsageError(`Invalid --file path "${rawFile}".`);
  }
  const fullPath = path.resolve(cwd, rawFile);
  const displayFile = toPosixDisplayPath(
    path.isAbsolute(rawFile) ? rawFile : path.relative(cwd, fullPath) || rawFile
  );

  /** @type {string | null} */
  let existing = null;
  try {
    const info = await stat(fullPath);
    if (info.isDirectory()) {
      throw new CliUsageError(`Target path "${displayFile}" is a directory, not a file.`);
    }
    existing = await readFile(fullPath, "utf8");
  } catch (error) {
    if (error instanceof CliUsageError) throw error;
    if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
      throw error;
    }
  }

  const nextContent = upsertMarkerBlock(existing, innerBlock, {
    fileLabel: displayFile,
    markerStart: TONE_UI_MARKER_START,
    markerEnd: TONE_UI_MARKER_END,
  });

  /** @type {"created" | "updated" | "unchanged"} */
  const action = existing === null ? "created" : existing === nextContent ? "unchanged" : "updated";
  const written = !options.dryRun && action !== "unchanged";

  if (written) {
    await atomicWriteUtf8(fullPath, nextContent);
  }

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          file: displayFile,
          path: fullPath,
          lang,
          action,
          dryRun: options.dryRun,
          written,
          markers: {
            start: TONE_UI_MARKER_START,
            end: TONE_UI_MARKER_END,
          },
          detectedAgent: agentEnv.agent,
          nonInteractive: agentEnv.nonInteractive,
          ...(options.dryRun ? { content: nextContent } : {}),
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (options.dryRun) {
    stdout(nextContent);
    const verb =
      action === "created" ? "create" : action === "updated" ? "update" : "leave unchanged";
    stderr(`[dry-run] Would ${verb} ${displayFile} (lang=${lang}, no files written).\n`);
    return 0;
  }

  stdout(
    `✓ ${displayFile} (${action}, lang=${lang}) — Tone UI & GenUI guide synced [${TONE_UI_MARKER_START} ... ${TONE_UI_MARKER_END}]\n`
  );
  return 0;
}
