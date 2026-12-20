import { spawn } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { deflateRawSync } from "node:zlib";
import * as esbuild from "esbuild";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  auditBrandComplianceRules,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_UI_VERSION,
} from "../../packages/core/src/index.ts";
import { buildEmbeddedOfflineDocsSnapshot } from "../build-progressive-docs.ts";
import { minifyEmbeddedBrowserProbesInBundle } from "../build-static-site-assets.ts";
import {
  renderGeneratedTokensCss,
  renderToneTokenSlices,
  TONE_TOKEN_SLICE_IDS,
} from "../build-tokens.ts";
import {
  generateToneScaffold,
  SCAFFOLD_ARCHETYPE_IDS,
  SCAFFOLD_STACKS,
} from "../skill-cli/scaffold.ts";
import { decodeInlinePayload } from "../skill-cli/token-slices.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const ENTRY_TS = path.join(ROOT, "scripts/skill-cli/entry.ts");
const TOKENS_GENERATED_CSS = renderGeneratedTokensCss();
const DECLARED_VARS_LIST = [
  ...new Set([...TOKENS_GENERATED_CSS.matchAll(/(--tone-[a-z0-9-]+)\s*:/g)].map((m) => m[1]!)),
].sort();
const DECLARED_VARS_SET = new Set(DECLARED_VARS_LIST);

function encodeDeflateB64(raw: string): string {
  return `deflate-b64:${deflateRawSync(Buffer.from(raw, "utf8"), { level: 9 }).toString("base64")}`;
}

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

describe("Zero-Hallucination `tone.mjs scaffold`, Unified `audit --fix --write`, & Slim Bundle", () => {
  let bundleDir = "";
  let compiledCliPath = "";
  let compiledBytes = 0;
  let bundledInputFiles: string[] = [];

  beforeAll(() => {
    bundleDir = mkdtempSync(path.join(tmpdir(), "tone-scaffold-bundle-"));
    compiledCliPath = path.join(bundleDir, "tone.mjs");

    const allSlices = renderToneTokenSlices();
    const tokenSlicesPayload = JSON.stringify({
      tokensCss: TOKENS_GENERATED_CSS,
      slices: Object.fromEntries(
        TONE_TOKEN_SLICE_IDS.map((id) => [
          id,
          { css: allSlices[id].css, jsonData: allSlices[id].jsonData },
        ])
      ),
    });
    const embeddedDocsPayload = JSON.stringify(
      buildEmbeddedOfflineDocsSnapshot(CANONICAL_ORIGIN, TONE_UI_VERSION)
    );

    const built = esbuild.buildSync({
      entryPoints: [ENTRY_TS],
      bundle: true,
      minify: true,
      treeShaking: true,
      legalComments: "none",
      format: "esm",
      platform: "node",
      target: ["node18"],
      write: false,
      metafile: true,
      define: {
        __TONE_ORIGIN__: JSON.stringify(CANONICAL_ORIGIN),
        __TONE_BUILD_HASH__: JSON.stringify("test-scaffold-hash"),
        __TONE_DECLARED_VARS__: JSON.stringify(DECLARED_VARS_LIST),
        __TONE_INSPECTOR_CORE__: JSON.stringify(
          encodeDeflateB64("globalThis.__toneVerifyInspect=()=>{};")
        ),
        __TONE_COMPARE_TEMPLATE__: JSON.stringify(encodeDeflateB64("<!doctype html><html></html>")),
        __TONE_TOKEN_SLICES__: JSON.stringify(encodeDeflateB64(tokenSlicesPayload)),
        __TONE_EMBEDDED_DOCS__: JSON.stringify(encodeDeflateB64(embeddedDocsPayload)),
      },
    });

    const outMeta = Object.values(built.metafile!.outputs)[0]!;
    bundledInputFiles = Object.keys(outMeta.inputs);

    const code = minifyEmbeddedBrowserProbesInBundle(built.outputFiles[0]?.text ?? "");
    compiledBytes = Buffer.byteLength(code, "utf8");
    writeFileSync(compiledCliPath, code, "utf8");
  });

  afterAll(() => {
    if (bundleDir) rmSync(bundleDir, { recursive: true, force: true });
  });

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  it("drops dead build-tokens, build-progressive-docs, and schema validator imports from compiled tone.mjs", () => {
    expect(TONE_TOTAL_AUDIT_RULE_COUNT).toBe(52);
    expect(bundledInputFiles.some((f) => f.includes("build-tokens.ts"))).toBe(false);
    expect(bundledInputFiles.some((f) => f.includes("build-progressive-docs.ts"))).toBe(false);
    expect(bundledInputFiles.some((f) => f.includes("schema/validate.ts"))).toBe(false);
    expect(compiledBytes).toBeLessThan(680_000);

    // Round-trip sanity check on deflate-b64 decoder
    const sample = "Tone UI · Pure Architectural Neutral";
    expect(decodeInlinePayload(encodeDeflateB64(sample))).toBe(sample);
    expect(decodeInlinePayload(sample)).toBe(sample);
  });

  it("generates all 8 archetypes x 3 stacks offline in <10ms with 0 MUST / 0 SHOULD violations and safe --title escaping", () => {
    expect(SCAFFOLD_ARCHETYPE_IDS).toHaveLength(8);
    expect(SCAFFOLD_STACKS).toEqual(["react", "vue", "html"]);

    // Warm module once
    generateToneScaffold({
      archetype: "settings",
      stack: "react",
      origin: CANONICAL_ORIGIN,
      scriptPath: "tone.mjs",
      declaredVars: DECLARED_VARS_SET,
    });

    const timingsMs: number[] = [];
    for (const archetype of SCAFFOLD_ARCHETYPE_IDS) {
      for (const stack of SCAFFOLD_STACKS) {
        const t0 = performance.now();
        const res = generateToneScaffold({
          archetype,
          stack,
          origin: CANONICAL_ORIGIN,
          scriptPath: "tone.mjs",
          declaredVars: DECLARED_VARS_SET,
        });
        const elapsedMs = performance.now() - t0;
        timingsMs.push(elapsedMs);

        expect(res.offline).toBe(true);
        expect(res.written).toBe(false);
        expect(res.path).toBeNull();
        expect(
          res.audit.passed,
          `${archetype}/${stack} audit failed: ${JSON.stringify(res.audit.violations)}`
        ).toBe(true);
        expect(res.audit.mustCount).toBe(0);
        expect(res.audit.shouldCount).toBe(0);
        expect(res.code.endsWith("\n")).toBe(true);
        if (stack === "html") {
          expect(res.code).toContain("<!doctype html>");
          expect(res.code).toContain('data-tone-font="system"');
          expect(res.code).toContain("/packs/tone/tone.css");
        }

        // Custom --title safely escapes special markup characters and stays 0-violation
        const titled = generateToneScaffold({
          archetype,
          stack,
          title: "Billing & <Usage> {Q4}",
          origin: CANONICAL_ORIGIN,
          scriptPath: "tone.mjs",
          declaredVars: DECLARED_VARS_SET,
        });
        expect(titled.title).toBe("Billing & <Usage> {Q4}");
        expect(
          titled.audit.mustCount,
          `${archetype}/${stack} titled audit violations: ${JSON.stringify(titled.audit.violations)}`
        ).toBe(0);
        expect(titled.audit.shouldCount).toBe(0);
        expect(titled.code).toContain("Billing");
      }
    }

    const avgMs = timingsMs.reduce((sum, ms) => sum + ms, 0) / timingsMs.length;
    expect(
      avgMs,
      `average scaffold generation time ${avgMs.toFixed(2)}ms exceeded 10ms`
    ).toBeLessThan(10);

    expect(() =>
      generateToneScaffold({
        archetype: "settingz",
        origin: CANONICAL_ORIGIN,
        scriptPath: "tone.mjs",
      })
    ).toThrow(/Did you mean "settings"/);
  });

  it("runs compiled `tone.mjs scaffold` read-only by default, enforces workspace boundary & no-clobber, and supports --write --force", async () => {
    const workspace = makeTempDir("tone-scaffold-ws-");
    const outsideDir = makeTempDir("tone-scaffold-outside-");

    // 1. --list offline
    const listRes = await runCli(compiledCliPath, ["scaffold", "--list", "--json"], {
      cwd: workspace,
    });
    expect(listRes.status).toBe(0);
    const listJson = JSON.parse(listRes.stdout) as {
      ok: boolean;
      archetypes: Array<{ id: string }>;
    };
    expect(listJson.ok).toBe(true);
    expect(listJson.archetypes.map((a) => a.id)).toEqual([...SCAFFOLD_ARCHETYPE_IDS]);

    // 2. Read-only default preview does not write anything
    const previewRes = await runCli(
      compiledCliPath,
      ["scaffold", "ai-chat", "--stack", "react", "--title", "Release Copilot", "--json"],
      { cwd: workspace }
    );
    expect(previewRes.status).toBe(0);
    const previewJson = JSON.parse(previewRes.stdout) as {
      ok: boolean;
      written: boolean;
      path: string | null;
      suggestedPath: string;
      audit: { passed: boolean; mustCount: number; shouldCount: number };
      code: string;
      nextCommand: string;
    };
    expect(previewJson.ok).toBe(true);
    expect(previewJson.written).toBe(false);
    expect(previewJson.path).toBeNull();
    expect(previewJson.audit).toMatchObject({ passed: true, mustCount: 0, shouldCount: 0 });
    expect(previewJson.code).toContain("Release Copilot");
    expect(previewJson.nextCommand).toContain("--write");
    expect(existsSync(path.join(workspace, previewJson.suggestedPath))).toBe(false);

    // 3. --write without --out fails cleanly
    const missingOut = await runCli(compiledCliPath, ["scaffold", "settings", "--write"], {
      cwd: workspace,
    });
    expect(missingOut.status).toBe(1);
    expect(missingOut.stderr).toContain("--out");

    // 4. Rejects path traversal & symlink escape outside workspace
    const traversal = await runCli(
      compiledCliPath,
      ["scaffold", "settings", "--write", "--out", "../escape.tsx"],
      { cwd: workspace }
    );
    expect(traversal.status).toBe(1);
    expect(traversal.stderr).toContain("outside workspace");
    expect(existsSync(path.resolve(workspace, "../escape.tsx"))).toBe(false);

    const escapeLink = path.join(workspace, "linked-out");
    symlinkSync(outsideDir, escapeLink);
    const symlinkEscape = await runCli(
      compiledCliPath,
      ["scaffold", "settings", "--write", "--out", "linked-out/settings.tsx"],
      { cwd: workspace }
    );
    expect(symlinkEscape.status).toBe(1);
    expect(symlinkEscape.stderr).toContain("outside workspace");
    expect(existsSync(path.join(outsideDir, "settings.tsx"))).toBe(false);

    // 5. Explicit --write --out inside workspace writes cleanly
    const outRel = "src/pages/settings.tsx";
    const writeRes = await runCli(
      compiledCliPath,
      ["scaffold", "settings", "--stack", "react", "--out", outRel, "--write", "--json"],
      { cwd: workspace }
    );
    expect(writeRes.status).toBe(0);
    const writeJson = JSON.parse(writeRes.stdout) as {
      ok: boolean;
      written: boolean;
      path: string;
      nextCommand: string;
    };
    expect(writeJson.ok).toBe(true);
    expect(writeJson.written).toBe(true);
    expect(writeJson.path).toBe(outRel);
    expect(writeJson.nextCommand).toContain(`audit ${outRel} --fix --write --align --receipt`);
    const writtenAbs = path.join(workspace, outRel);
    expect(existsSync(writtenAbs)).toBe(true);
    const initialContent = readFileSync(writtenAbs, "utf8");
    expect(initialContent).toContain("Workspace settings");

    // 6. Refuses to overwrite existing file without --force
    const noClobber = await runCli(
      compiledCliPath,
      ["scaffold", "settings", "--title", "Should Not Overwrite", "--out", outRel, "--write"],
      { cwd: workspace }
    );
    expect(noClobber.status).toBe(1);
    expect(noClobber.stderr).toContain("--force");
    expect(readFileSync(writtenAbs, "utf8")).toBe(initialContent);

    // 7. Overwrites atomically when --force is passed
    const forced = await runCli(
      compiledCliPath,
      [
        "scaffold",
        "settings",
        "--title",
        "Team preferences",
        "--out",
        outRel,
        "--write",
        "--force",
        "--json",
      ],
      { cwd: workspace }
    );
    expect(forced.status).toBe(0);
    expect(readFileSync(writtenAbs, "utf8")).toContain("Team preferences");

    // 8. Also confirm deflate-b64 offline slices & embedded docs work inside the slim bundle
    const sliceRes = await runCli(
      compiledCliPath,
      ["tokens", "--slice", "colors", "--offline", "--json"],
      { cwd: workspace }
    );
    expect(sliceRes.status).toBe(0);
    expect(JSON.parse(sliceRes.stdout).content).toBe(renderToneTokenSlices().colors.css);

    const startRes = await runCli(compiledCliPath, ["start", "--offline", "--json"], {
      cwd: workspace,
    });
    expect(startRes.status).toBe(0);
    expect(JSON.parse(startRes.stdout).content).toContain("L0 Start Router");
  });

  it("runs one-shot self-healing `tone.mjs audit <path> --fix [--write] [--align] [--receipt]` end-to-end", async () => {
    const projectDir = makeTempDir("tone-audit-fix-loop-");
    const srcDir = path.join(projectDir, "src");
    mkdirSync(srcDir, { recursive: true });
    writeFileSync(
      path.join(projectDir, "package.json"),
      JSON.stringify({ name: "slop-demo" }, null, 2),
      "utf8"
    );
    writeFileSync(
      path.join(projectDir, "index.html"),
      `<html data-tone-font="system" data-tone-mode="light"><head><link rel="stylesheet" href="/tone.css" /></head><body></body></html>\n`,
      "utf8"
    );

    // Case A: File with BOTH auto-fixable slop (indigo CTA, pastel box, micro font, heavy weight)
    // and one manual-only violation (raw styled <button> -> ToneButton)
    const mixedFile = path.join(srcDir, "MixedSlop.tsx");
    const originalMixed = [
      `export function MixedSlop() {`,
      `  return (`,
      `    <section className="bg-white border border-gray-200 rounded-xl shadow-md p-6">`,
      `      <span className="text-[9px] text-[10px] font-extrabold text-gray-500">Status</span>`,
      `      <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-[11px] font-black">Synced</div>`,
      `      <button type="button" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all px-4 py-2">Save</button>`,
      `    </section>`,
      `  );`,
      `}`,
      ``,
    ].join("\n");
    writeFileSync(mixedFile, originalMixed, "utf8");

    // 1. --write without --fix fails cleanly
    const writeOnlyErr = await runCli(compiledCliPath, ["audit", mixedFile, "--write"], {
      cwd: projectDir,
    });
    expect(writeOnlyErr.status).toBe(1);
    expect(writeOnlyErr.stderr).toContain("--fix");

    // 2. Dry-run `audit --fix` (NO --write): leaves disk untouched while auditing post-fix state
    const dryRun = await runCli(
      compiledCliPath,
      ["audit", mixedFile, "--fix", "--align", "--json"],
      {
        cwd: projectDir,
      }
    );
    expect(dryRun.status).toBe(1); // raw <button> remains in --align mode
    expect(readFileSync(mixedFile, "utf8")).toBe(originalMixed);
    const dryJson = JSON.parse(dryRun.stdout) as {
      autoFixMode: string;
      autoFixedFiles: number;
      autoFixedCount: number;
      findings: Array<{ violations: Array<{ ruleId: string; fixHint?: string }> }>;
      nextCommand: string;
    };
    expect(dryJson.autoFixMode).toBe("dry-run");
    expect(dryJson.autoFixedFiles).toBe(1);
    expect(dryJson.autoFixedCount).toBeGreaterThanOrEqual(15);
    expect(dryJson.nextCommand).toContain("--fix --write");
    const dryViolations = dryJson.findings.flatMap((f) => f.violations);
    expect(
      dryViolations.filter((v) =>
        ["TONE-001", "TONE-003", "TONE-009", "TONE-011", "TONE-018"].includes(v.ruleId)
      )
    ).toEqual([]);
    for (const v of dryViolations) {
      expect(typeof v.fixHint).toBe("string");
      expect(v.fixHint!.length).toBeGreaterThan(20);
    }

    // 3. Write mode `audit --fix --write --align --receipt`: persists repairs & emits receipt
    const writeRun = await runCli(
      compiledCliPath,
      [
        "audit",
        mixedFile,
        "--fix",
        "--write",
        "--align",
        "--receipt",
        "--out",
        ".tone/mixed-receipt.json",
        "--json",
      ],
      { cwd: projectDir }
    );
    expect(writeRun.status).toBe(1);
    const healedMixed = readFileSync(mixedFile, "utf8");
    expect(healedMixed).toContain("bg-[var(--tone-primary)]");
    expect(healedMixed).toContain("text-[var(--tone-ink-on-primary)]");
    expect(healedMixed).toContain("text-[12px]");
    expect(healedMixed).not.toContain("text-[9px]");
    expect(healedMixed).not.toContain("text-[10px]");
    expect(healedMixed).not.toContain("text-[11px]");
    expect(healedMixed).not.toContain("font-extrabold");
    expect(healedMixed).not.toContain("font-black");
    expect(existsSync(path.join(projectDir, ".tone/mixed-receipt.json"))).toBe(true);

    // Case B: Fully auto-healable Tone component file passes 100/100 in ONE command!
    const cleanableDir = path.join(projectDir, "cleanable");
    mkdirSync(cleanableDir, { recursive: true });
    const cleanableFile = path.join(cleanableDir, "CardPage.tsx");
    writeFileSync(
      cleanableFile,
      [
        `export function CardPage() {`,
        `  return (`,
        `    <section className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition-all">`,
        `      <h1 className="text-gray-900 font-black">Telemetry</h1>`,
        `      <span className="text-[10px] font-extrabold text-gray-500">Live</span>`,
        `      <ToneButton variant="primary">Publish</ToneButton>`,
        `    </section>`,
        `  );`,
        `}`,
        ``,
      ].join("\n"),
      "utf8"
    );

    const oneShot = await runCli(
      compiledCliPath,
      ["audit", cleanableDir, "--fix", "--write", "--align", "--receipt", "--json"],
      { cwd: projectDir }
    );
    expect(oneShot.status).toBe(0);
    const oneShotJson = JSON.parse(oneShot.stdout) as {
      passed: boolean;
      alignmentScore: number;
      mustCount: number;
      shouldCount: number;
      autoFixMode: string;
      autoFixedFiles: number;
      autoFixedCount: number;
      receipt: { verdict: string };
    };
    expect(oneShotJson.passed).toBe(true);
    expect(oneShotJson.alignmentScore).toBe(100);
    expect(oneShotJson.mustCount).toBe(0);
    expect(oneShotJson.shouldCount).toBe(0);
    expect(oneShotJson.autoFixMode).toBe("write");
    expect(oneShotJson.autoFixedFiles).toBe(1);
    expect(oneShotJson.autoFixedCount).toBeGreaterThanOrEqual(8);
    expect(oneShotJson.receipt.verdict).toBe("PASS");

    // Verify post-write file itself has 0 violations under strict audit
    const directAudit = auditBrandComplianceRules({
      slug: "tone",
      code: readFileSync(cleanableFile, "utf8"),
      mode: "align",
      declaredVars: DECLARED_VARS_SET,
    });
    expect(directAudit.violations).toEqual([]);
  });
});
