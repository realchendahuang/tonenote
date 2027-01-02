import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import * as esbuild from "esbuild";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { TONE_TOTAL_AUDIT_RULE_COUNT, TONE_UI_VERSION } from "../../packages/core/src/index.ts";
import {
  buildEmbeddedOfflineDocsSnapshot,
  PROGRESSIVE_DOC_BUDGETS,
  PROGRESSIVE_GUIDE_SLUGS,
  PROGRESSIVE_RECIPE_SLUGS,
} from "../build-progressive-docs.ts";
import { encodeDeflateB64Payload } from "../build-static-site-assets.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const ENTRY_TS = path.join(ROOT, "scripts/skill-cli/entry.ts");

const tempDirs: string[] = [];
function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

async function runCli(
  cliPath: string,
  args: readonly string[],
  opts: { env?: NodeJS.ProcessEnv; cwd?: string } = {}
): Promise<{ status: number | null; stdout: string; stderr: string; elapsedMs: number }> {
  const start = performance.now();
  return await new Promise((resolveRun, rejectRun) => {
    const child = spawn(process.execPath, [cliPath, ...args], {
      cwd: opts.cwd ?? ROOT,
      env: { ...process.env, ...opts.env },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf-8");
    });
    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf-8");
    });
    child.on("error", rejectRun);
    child.on("close", (status) =>
      resolveRun({ status, stdout, stderr, elapsedMs: Math.round(performance.now() - start) })
    );
  });
}

async function startMockServer(
  handler: (req: IncomingMessage, res: ServerResponse) => void
): Promise<{ origin: string; close: () => Promise<void> }> {
  const server = createServer(handler);
  await new Promise<void>((resolveListen, rejectListen) => {
    server.once("error", rejectListen);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", rejectListen);
      resolveListen();
    });
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Mock server failed to bind");
  }
  return {
    origin: `http://127.0.0.1:${addr.port}`,
    close: () =>
      new Promise<void>((resolveClose) => {
        server.close(() => resolveClose());
      }),
  };
}

async function allocateClosedLocalOrigin(): Promise<string> {
  const server = await startMockServer((_req, res) => res.end());
  const origin = server.origin;
  await server.close();
  return origin;
}

describe("100% Offline-Capable tone.mjs (embedded SSOT L0/L1 snapshot + auto-fallback)", () => {
  let bundleDir = "";
  let compiledCliPath = "";
  let compiledBundleBytes = 0;

  beforeAll(() => {
    bundleDir = mkdtempSync(path.join(tmpdir(), "tone-offline-bundle-"));
    compiledCliPath = path.join(bundleDir, "tone.mjs");
    const built = esbuild.buildSync({
      entryPoints: [ENTRY_TS],
      bundle: true,
      minify: true,
      format: "esm",
      platform: "node",
      target: ["node18"],
      write: false,
      define: {
        __TONE_ORIGIN__: JSON.stringify(CANONICAL_ORIGIN),
        __TONE_BUILD_HASH__: JSON.stringify("test-offline-hash"),
        __TONE_DECLARED_VARS__: JSON.stringify(["--tone-bg", "--tone-ink", "--tone-radius-pill"]),
        __TONE_INSPECTOR_CORE__: JSON.stringify(""),
        __TONE_COMPARE_TEMPLATE__: JSON.stringify(""),
        __TONE_TOKEN_SLICES__: JSON.stringify(
          encodeDeflateB64Payload(JSON.stringify({ tokensCss: "", slices: {} }))
        ),
        __TONE_EMBEDDED_DOCS__: JSON.stringify(
          encodeDeflateB64Payload(
            JSON.stringify(buildEmbeddedOfflineDocsSnapshot(CANONICAL_ORIGIN, TONE_UI_VERSION))
          )
        ),
      },
    });
    const code = built.outputFiles[0]?.text ?? "";
    compiledBundleBytes = Buffer.byteLength(code, "utf8");
    writeFileSync(compiledCliPath, code, "utf8");
  });

  afterAll(() => {
    if (bundleDir) {
      rmSync(bundleDir, { recursive: true, force: true });
    }
  });

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  it("keeps embedded L0/L1 snapshot byte-for-byte identical to generated apps/web/public/r/tone/ SSOT files", () => {
    const regDir = path.join(ROOT, "apps/web/public/r/tone");
    const snapshot = buildEmbeddedOfflineDocsSnapshot(CANONICAL_ORIGIN, TONE_UI_VERSION);

    expect(Buffer.byteLength(snapshot.start, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.startMaxBytes
    );
    expect(Buffer.byteLength(snapshot.lite, "utf8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.liteMaxBytes
    );
    expect(snapshot.start).toBe(readFileSync(path.join(regDir, "start.md"), "utf8"));
    expect(snapshot.lite).toBe(readFileSync(path.join(regDir, "lite.md"), "utf8"));

    for (const slug of PROGRESSIVE_GUIDE_SLUGS) {
      const diskPath = path.join(regDir, "guides", `${slug}.md`);
      expect(existsSync(diskPath)).toBe(true);
      expect(snapshot.guides[slug]).toBe(readFileSync(diskPath, "utf8"));
    }

    // Confirm esbuild tree-shook unused progressive-docs builders cleanly
    // (includes embedded L0/L1 docs, 8 golden recipes, 6 token slices, and `plan` compiler)
    expect(compiledBundleBytes).toBeGreaterThan(50_000);
    expect(compiledBundleBytes).toBeLessThan(850_000);
    expect(TONE_TOTAL_AUDIT_RULE_COUNT).toBe(53);
  });

  it("serves start, lite, principles, and all 7 guides with --offline making 0 network calls", async () => {
    let networkHits = 0;
    const server = await startMockServer((_req, res) => {
      networkHits++;
      res.writeHead(200).end("SHOULD_NOT_BE_FETCHED");
    });
    const cacheDir = makeTempDir("tone-offline-flag-cache-");
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    try {
      // 1. start --offline
      const startRes = await runCli(
        compiledCliPath,
        ["start", "--offline", "--origin", server.origin, "--json"],
        { env }
      );
      expect(startRes.status).toBe(0);
      const startJson = JSON.parse(startRes.stdout) as {
        status: string;
        source: string;
        offline: boolean;
        offlineFallback: boolean;
        content: string;
      };
      expect(startJson.status).toBe("embedded-offline");
      expect(startJson.source).toBe("embedded-offline");
      expect(startJson.offline).toBe(true);
      expect(startJson.offlineFallback).toBe(true);
      expect(startJson.content).toContain("L0 Start Router");
      expect(startJson.content).toContain("P0-01");

      // 2. lite --offline
      const liteRes = await runCli(
        compiledCliPath,
        ["lite", "--offline", "--origin", server.origin, "--json"],
        { env }
      );
      expect(liteRes.status).toBe(0);
      const liteJson = JSON.parse(liteRes.stdout) as {
        status: string;
        source: string;
        offline: boolean;
        offlineFallback: boolean;
        content: string;
      };
      expect(liteJson.status).toBe("embedded-offline");
      expect(liteJson.source).toBe("embedded-offline");
      expect(liteJson.offline).toBe(true);
      expect(liteJson.offlineFallback).toBe(true);
      expect(liteJson.content).toContain('L0 Lite Floor ("Golden 15")');
      expect(liteJson.content).toContain("superellipse(1.06)");

      // 3. principles --offline
      const principlesRes = await runCli(compiledCliPath, ["principles", "--offline", "--json"], {
        env,
      });
      expect(principlesRes.status).toBe(0);
      const principlesJson = JSON.parse(principlesRes.stdout) as {
        source: string;
        offline: boolean;
        offlineFallback: boolean;
        count: number;
      };
      expect(principlesJson.source).toBe("embedded-offline");
      expect(principlesJson.offline).toBe(true);
      expect(principlesJson.offlineFallback).toBe(true);
      expect(principlesJson.count).toBe(11);

      // 4. All 7 guides offline (with required roles for critic & ux-walkthrough)
      for (const slug of PROGRESSIVE_GUIDE_SLUGS) {
        const roleArgs =
          slug === "critic"
            ? ["--role", "reviewer"]
            : slug === "ux-walkthrough"
              ? ["--role", "ux"]
              : [];
        const guideRes = await runCli(
          compiledCliPath,
          ["guide", slug, ...roleArgs, "--offline", "--origin", server.origin, "--json"],
          { env }
        );
        expect(guideRes.status, `guide ${slug} --offline failed: ${guideRes.stderr}`).toBe(0);
        const guideJson = JSON.parse(guideRes.stdout) as {
          source: string;
          offline: boolean;
          offlineFallback: boolean;
          cards: Array<{
            slug: string;
            source: string;
            offlineFallback: boolean;
            content: string;
          }>;
        };
        expect(guideJson.source).toBe("embedded-offline");
        expect(guideJson.offline).toBe(true);
        expect(guideJson.offlineFallback).toBe(true);
        expect(guideJson.cards[0]?.slug).toBe(slug);
        expect(guideJson.cards[0]?.source).toBe("embedded-offline");
        expect(guideJson.cards[0]?.offlineFallback).toBe(true);
        expect(guideJson.cards[0]?.content.length).toBeGreaterThan(200);
      }

      // 5. BudgetedOutputGuard STILL caps at 2 cards/turn offline & preserves --offline in nextCommand
      const multiGuideRes = await runCli(
        compiledCliPath,
        ["guide", "align", "genui", "workdir", "--offline", "--json"],
        { env }
      );
      expect(multiGuideRes.status).toBe(0);
      const multiGuideJson = JSON.parse(multiGuideRes.stdout) as {
        source: string;
        budget: {
          delivered: number;
          requested: number;
          truncated: number;
          truncatedSlugs: string[];
        };
        nextCommand: string | null;
      };
      expect(multiGuideJson.source).toBe("embedded-offline");
      expect(multiGuideJson.budget.delivered).toBe(2);
      expect(multiGuideJson.budget.requested).toBe(3);
      expect(multiGuideJson.budget.truncated).toBe(1);
      expect(multiGuideJson.budget.truncatedSlugs).toEqual(["workdir"]);
      expect(multiGuideJson.nextCommand).toContain("guide workdir");
      expect(multiGuideJson.nextCommand).toContain("--offline");

      // ZERO HTTP requests made across all --offline calls!
      expect(networkHits).toBe(0);
    } finally {
      await server.close();
    }
  });

  it("automatically falls back to embedded SSOT (exit 0) when network fails, returns 503, or times out", async () => {
    const deadOrigin = await allocateClosedLocalOrigin();
    const cacheDir = makeTempDir("tone-offline-fallback-cache-");
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    // 1. ECONNREFUSED on start, lite, and guide WITHOUT --offline -> automatic embedded-fallback (exit 0)
    const startFallback = await runCli(
      compiledCliPath,
      ["start", "--origin", deadOrigin, "--json"],
      { env }
    );
    expect(startFallback.status).toBe(0);
    const startJson = JSON.parse(startFallback.stdout) as {
      status: string;
      source: string;
      offline: boolean;
      offlineFallback: boolean;
      fallbackReason?: string;
      content: string;
    };
    expect(startJson.status).toBe("embedded-fallback");
    expect(startJson.source).toBe("embedded-fallback");
    expect(startJson.offline).toBe(true);
    expect(startJson.offlineFallback).toBe(true);
    expect(startJson.fallbackReason).toBeTruthy();
    expect(startJson.content).toContain("L0 Start Router");

    const liteFallback = await runCli(compiledCliPath, ["lite", "--origin", deadOrigin, "--json"], {
      env,
    });
    expect(liteFallback.status).toBe(0);
    expect(JSON.parse(liteFallback.stdout).source).toBe("embedded-fallback");

    const guideFallback = await runCli(
      compiledCliPath,
      ["guide", "align", "--origin", deadOrigin, "--json"],
      { env }
    );
    expect(guideFallback.status).toBe(0);
    const guideJson = JSON.parse(guideFallback.stdout) as {
      source: string;
      offlineFallback: boolean;
      cards: Array<{ status: string; source: string; content: string }>;
    };
    expect(guideJson.source).toBe("embedded-fallback");
    expect(guideJson.offlineFallback).toBe(true);
    expect(guideJson.cards[0]?.status).toBe("embedded-fallback");
    expect(guideJson.cards[0]?.content).toContain("4-Phase Anti-Laziness Alignment");

    // 2. Timeout fallback (stalled server + short timeout env) -> clean embedded-fallback (exit 0)
    const stalledSockets: Array<() => void> = [];
    const stalledServer = await startMockServer((_req, res) => {
      stalledSockets.push(() => {
        if (!res.writableEnded) res.end();
      });
      // Intentionally never respond so AbortSignal.timeout triggers
    });
    try {
      const timedOut = await runCli(
        compiledCliPath,
        ["start", "--origin", stalledServer.origin, "--json"],
        { env: { ...env, TONE_UI_FETCH_TIMEOUT_MS: "120" } }
      );
      expect(timedOut.status).toBe(0);
      const timedOutJson = JSON.parse(timedOut.stdout) as {
        source: string;
        offlineFallback: boolean;
        content: string;
      };
      expect(timedOutJson.source).toBe("embedded-fallback");
      expect(timedOutJson.offlineFallback).toBe(true);
      expect(timedOutJson.content).toContain("L0 Start Router");
    } finally {
      for (const end of stalledSockets) end();
      await stalledServer.close();
    }
  });

  it("enforces role-isolation locks (exit 2) offline and on network fallback", async () => {
    const deadOrigin = await allocateClosedLocalOrigin();
    const cacheDir = makeTempDir("tone-offline-role-cache-");
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    // critic without --role reviewer STILL exits 2 with --offline
    const criticOffline = await runCli(
      compiledCliPath,
      ["guide", "critic", "--offline", "--json"],
      { env }
    );
    expect(criticOffline.status).toBe(2);
    expect(JSON.parse(criticOffline.stdout)).toMatchObject({
      ok: false,
      blocked: true,
      code: "ROLE_ISOLATION_LOCK",
      guide: "critic",
      roleRequired: "reviewer",
    });

    // ux-walkthrough without --role ux STILL exits 2 with --offline
    const uxOffline = await runCli(
      compiledCliPath,
      ["guide", "ux-walkthrough", "--offline", "--json"],
      { env }
    );
    expect(uxOffline.status).toBe(2);
    expect(JSON.parse(uxOffline.stdout)).toMatchObject({
      ok: false,
      blocked: true,
      code: "ROLE_ISOLATION_LOCK",
      guide: "ux-walkthrough",
      roleRequired: "ux",
    });

    // critic without --role reviewer STILL exits 2 even when origin is unreachable
    const criticFallback = await runCli(
      compiledCliPath,
      ["guide", "critic", "--origin", deadOrigin],
      { env }
    );
    expect(criticFallback.status).toBe(2);
    expect(criticFallback.stderr).toContain("REVIEWER-ONLY");
  });

  it("reports embeddedOfflineDocs in status --json and runs audit/fix for G² and IME rules end-to-end", async () => {
    const tmpDir = makeTempDir("tone-offline-e2e-");
    const cacheDir = path.join(tmpDir, "cache");
    const srcDir = path.join(tmpDir, "src");
    mkdirSync(srcDir, { recursive: true });
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    const statusRes = await runCli(compiledCliPath, ["status", "--json"], { env });
    expect(statusRes.status).toBe(0);
    const statusJson = JSON.parse(statusRes.stdout) as {
      totalRules: number;
      embeddedOfflineDocs: number;
      embeddedTokenSlices: number;
      planArchetypes: number;
    };
    expect(statusJson.totalRules).toBe(53);
    expect(statusJson.embeddedOfflineDocs).toBe(
      3 + PROGRESSIVE_GUIDE_SLUGS.length + PROGRESSIVE_RECIPE_SLUGS.length
    );
    expect(statusJson.embeddedTokenSlices).toBe(6);
    expect(statusJson.planArchetypes).toBe(8);

    const sampleFile = path.join(srcDir, "PillInput.tsx");
    writeFileSync(
      sampleFile,
      [
        `export function PillInput({ onSend }: { onSend: () => void }) {`,
        `  return (`,
        `    <div style={{ cornerShape: "superellipse(1.35)" }}>`,
        `      <span className="inline-flex rounded-full px-3 py-1 text-[13px]">Tag</span>`,
        `      <input onKeyDown={(e) => { if (e.key === "Enter") onSend(); }} />`,
        `    </div>`,
        `  );`,
        `}`,
        ``,
      ].join("\n"),
      "utf8"
    );

    const auditBefore = await runCli(compiledCliPath, ["audit", sampleFile, "--json"], { env });
    expect(auditBefore.status).toBe(1);
    const beforeJson = JSON.parse(auditBefore.stdout) as {
      mustCount: number;
      shouldCount: number;
      findings: Array<{ violations: Array<{ ruleId: string; level: string }> }>;
    };
    expect(beforeJson.mustCount).toBe(1);
    expect(beforeJson.shouldCount).toBe(1);
    expect(beforeJson.findings[0]?.violations.map((v) => `${v.ruleId}:${v.level}`)).toEqual([
      "TONE-018:MUST",
      "TONE-019:SHOULD",
    ]);

    const fixRes = await runCli(compiledCliPath, ["fix", sampleFile, "--write", "--json"], { env });
    expect(fixRes.status).toBe(0);
    const fixedText = readFileSync(sampleFile, "utf8");
    expect(fixedText).toContain(`cornerShape: "superellipse(1.06)"`);
    expect(fixedText).toContain(`rounded-[var(--tone-radius-pill)]`);
  });

  it("unifies tone.mjs init host aliases (--target/--agent/--hosts), --dry-run, --skill hint, and bare-slug footgun protection", async () => {
    const tmpDir = mkdtempSync(path.join(tmpdir(), "tone-skill-init-unified-"));
    tempDirs.push(tmpDir);
    writeFileSync(
      path.join(tmpDir, "package.json"),
      `${JSON.stringify({ name: "demo-init", scripts: {} }, null, 2)}\n`,
      "utf8"
    );

    const env = { HOME: tmpDir, TONE_UI_CACHE_DIR: path.join(tmpDir, "cache") };

    // 1. Dedicated init --help explains unified Dual-CLI mental model
    const helpRes = await runCli(compiledCliPath, ["init", "--help"], { env });
    expect(helpRes.status).toBe(0);
    expect(helpRes.stdout).toContain("Guardrail & Gate Mode");
    expect(helpRes.stdout).toContain("npx @tonenote/cli init <slug>");
    expect(helpRes.stdout).toContain("--hosts");

    // 2. Bare pack slug (`tone.mjs init tone`) is caught instead of silently creating ./tone/AGENTS.md
    const slugTrap = await runCli(compiledCliPath, ["init", "tone"], { env, cwd: tmpDir });
    expect(slugTrap.status).toBe(1);
    expect(slugTrap.stderr).toContain("npx @tonenote/cli init tone --agent auto");
    expect(existsSync(path.join(tmpDir, "tone"))).toBe(false);

    // 3. `--skill` prints clear sibling command cleanly
    const skillRes = await runCli(compiledCliPath, ["init", "--skill", "--json"], {
      env,
      cwd: tmpDir,
    });
    expect(skillRes.status).toBe(0);
    const skillJson = JSON.parse(skillRes.stdout) as {
      cli: string;
      mode: string;
      nextCommand: string;
    };
    expect(skillJson.cli).toBe("tone-skill");
    expect(skillJson.mode).toBe("skill");
    expect(skillJson.nextCommand).toContain("@tonenote/cli skill install --global");

    // 4. `--dry-run` with `--hosts` alias previews without writing
    const dryRes = await runCli(
      compiledCliPath,
      ["init", tmpDir, "--hosts", "cursor,claude", "--gate", "--pm", "pnpm", "--dry-run", "--json"],
      { env }
    );
    expect(dryRes.status).toBe(0);
    const dryJson = JSON.parse(dryRes.stdout) as {
      cli: string;
      mode: string;
      dryRun: boolean;
      gate: boolean;
      destinations: string[];
      siblingCommand: string;
    };
    expect(dryJson.cli).toBe("tone-skill");
    expect(dryJson.mode).toBe("gate");
    expect(dryJson.dryRun).toBe(true);
    expect(dryJson.gate).toBe(true);
    expect(dryJson.destinations).toEqual(["cursor", "claude"]);
    expect(dryJson.siblingCommand).toContain("@tonenote/cli init tone");
    expect(existsSync(path.join(tmpDir, ".cursor", "rules", "tone-ui.mdc"))).toBe(false);

    // 5. `--agent` alias writes guardrails & package.json gate identically
    const writeRes = await runCli(
      compiledCliPath,
      ["init", tmpDir, "--agent", "cursor,claude", "--gate", "--pm", "pnpm", "--json"],
      { env }
    );
    expect(writeRes.status).toBe(0);
    expect(existsSync(path.join(tmpDir, ".cursor", "rules", "tone-ui.mdc"))).toBe(true);
    expect(existsSync(path.join(tmpDir, ".claude", "rules", "tone-ui.md"))).toBe(true);

    // 6. Conflicting host aliases fail cleanly
    const conflictRes = await runCli(
      compiledCliPath,
      ["init", tmpDir, "--target", "cursor", "--agent", "claude"],
      { env }
    );
    expect(conflictRes.status).toBe(1);
    expect(conflictRes.stderr).toContain("Conflicting host flags");
  });
});
