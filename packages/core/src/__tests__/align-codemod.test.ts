import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  analyzeProjectAlignment,
  applyToneCodemod,
  auditBrandComplianceRules,
  buildAlignmentReceipt,
  computeAlignmentFingerprint,
  TONE_AUDIT_RULES_CATALOG,
} from "../index.ts";

const ROOT = resolve(import.meta.dirname, "../../../..");
const TONE_CLI_PATH = join(ROOT, "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs");

function runCliAsync(
  args: readonly string[],
  env: NodeJS.ProcessEnv
): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return new Promise((resolveRun, rejectRun) => {
    const child = spawn(process.execPath, [TONE_CLI_PATH, ...args], {
      env,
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
    child.on("close", (status) => resolveRun({ status, stdout, stderr }));
  });
}

describe("Anti-Laziness Core Engine (audit TONE-018..020, codemod, align, receipt)", () => {
  it("keeps core modules 100% pure TypeScript with zero Node/framework imports and 24 catalog rules", () => {
    const forbidden =
      /from\s+["'](?:node:|fs|path|crypto|os|url|child_process|react|react-dom|vue|svelte|@base-ui\/react|motion\/react|lucide-react)["']/;

    for (const rel of ["audit.ts", "align.ts", "codemod.ts"]) {
      const src = readFileSync(resolve(import.meta.dirname, "..", rel), "utf-8");
      expect(forbidden.test(src), `forbidden runtime import leaked into ${rel}`).toBe(false);
    }

    expect(TONE_AUDIT_RULES_CATALOG.length).toBe(24);
    const byId = new Map(TONE_AUDIT_RULES_CATALOG.map((r) => [r.id, r]));
    expect(byId.get("TONE-007")).toMatchObject({
      level: "MUST",
      pattern: "layout-glass-spam",
    });
    expect(byId.get("TONE-018")).toMatchObject({
      level: "SHOULD",
      pattern: "tailwind-default-geometry",
    });
    expect(byId.get("TONE-019")).toMatchObject({
      level: "SHOULD",
      pattern: "styled-raw-native-control",
    });
    expect(byId.get("TONE-020")).toMatchObject({
      level: "SHOULD",
      pattern: "nested-border-wireframe",
    });
    expect(byId.get("TONE-021")).toMatchObject({
      level: "MUST",
      pattern: "banned-hodgepodge-variant",
    });
    expect(byId.get("TONE-022")).toMatchObject({
      level: "MUST",
      pattern: "no-primitive-skin-hack",
    });
    expect(byId.get("TONE-023")).toMatchObject({
      level: "MUST",
      pattern: "no-neon-glow-or-inline-blur",
    });
    expect(byId.get("TONE-024")).toMatchObject({
      level: "MUST",
      pattern: "no-pastel-status-or-dot-slop",
    });
  });

  it("enforces TONE-018..020 in align/advisory modes while preserving 100% backward-compatible default mode", () => {
    const alignmentHeavyCode = [
      `export function HalfAlignedCard() {`,
      `  return (`,
      `    <div className="rounded-xl border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-md">`,
      `      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] p-4">`,
      `        <input className="w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[14px]" />`,
      `        <button className="mt-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 py-2 text-[14px] font-medium text-[var(--tone-ink-on-primary)]">`,
      `          Save`,
      `        </button>`,
      `      </div>`,
      `    </div>`,
      `  );`,
      `}`,
    ].join("\n");

    // 1. Default mode: TONE-001..017 only (100% backward compatible)
    const defaultRes = auditBrandComplianceRules({ slug: "tone", code: alignmentHeavyCode });
    expect(defaultRes.passed).toBe(true);
    expect(defaultRes.violations).toEqual([]);

    // 2. Advisory mode (`includeAlignmentRules: true`): emits TONE-018..020 as SHOULD
    const advisoryRes = auditBrandComplianceRules({
      slug: "tone",
      code: alignmentHeavyCode,
      includeAlignmentRules: true,
    });
    expect(advisoryRes.passed).toBe(true);
    expect(advisoryRes.mustCount).toBe(0);
    expect(advisoryRes.shouldCount).toBe(3);
    expect(advisoryRes.violations.map((v) => v.ruleId)).toEqual([
      "TONE-018",
      "TONE-019",
      "TONE-020",
    ]);
    expect(advisoryRes.violations.every((v) => v.level === "SHOULD")).toBe(true);

    // 3. Strict align mode (`mode: "align"`): escalates TONE-018..020 to MUST
    const alignRes = auditBrandComplianceRules({
      slug: "tone",
      code: alignmentHeavyCode,
      mode: "align",
    });
    expect(alignRes.passed).toBe(false);
    expect(alignRes.mustCount).toBe(3);
    expect(alignRes.violations.every((v) => v.level === "MUST")).toBe(true);
    const byId = new Map(alignRes.violations.map((v) => [v.ruleId, v]));
    expect(byId.get("TONE-018")?.matches).toEqual(
      expect.arrayContaining(["rounded-xl", "shadow-md"])
    );
    expect(byId.get("TONE-019")?.matches).toEqual(expect.arrayContaining(["<input>", "<button>"]));
    expect(byId.get("TONE-020")?.line).toBe(4);
  });

  it("keeps TONE-018, TONE-019, and TONE-020 false-positive-free on valid Tone UI idioms", () => {
    const cleanIdioms = [
      `export function CleanToneView() {`,
      `  const [items] = useState<Array<string>>([]);`,
      `  return (`,
      `    <section className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)]">`,
      `      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-5 py-3">`,
      `        <span className="rounded-full border border-[var(--tone-border)] px-2.5 py-0.5 text-[12px]">Live</span>`,
      `        <button type="button" className="p-1.5 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]" aria-label="Close">×</button>`,
      `        <button type="button" className="tone-focus tone-touch-target inline-flex h-8 rounded-[var(--tone-radius-sm)] px-2.5">Tab</button>`,
      `        <button type="button" className="tone-btn" data-variant="primary">Publish</button>`,
      `      </div>`,
      `      <div className="p-5">`,
      `        <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">`,
      `          <div className="h-4 w-4 rounded-md border border-[var(--tone-border)]" />`,
      `          <input type="hidden" name="workspaceId" value="ws_1" />`,
      `          <input type="file" className="sr-only" />`,
      `          <ToneInput placeholder="Workspace name" />`,
      `          <ToneButton variant="primary">Save</ToneButton>`,
      `        </div>`,
      `      </div>`,
      `    </section>`,
      `  );`,
      `}`,
    ].join("\n");

    // Note: line 13 has `rounded-md` on swatch; test without `rounded-md` for zero TONE-018..020
    const cleanStrict = cleanIdioms.replace(`rounded-md`, `rounded-[var(--tone-radius-sm)]`);
    const res = auditBrandComplianceRules({ slug: "tone", code: cleanStrict, mode: "align" });
    expect(res.violations).toEqual([]);
    expect(res.passed).toBe(true);

    // Nested ToneCard vs ToneCard variant="subtle"
    const nestedCards = auditBrandComplianceRules({
      slug: "tone",
      code: `<ToneCard><div className="grid gap-3"><ToneCard>Inner</ToneCard></div></ToneCard>`,
      mode: "align",
    });
    expect(nestedCards.violations.map((v) => v.ruleId)).toContain("TONE-020");

    const recessedSubtle = auditBrandComplianceRules({
      slug: "tone",
      code: `<ToneCard><ToneCard variant="subtle">Recessed</ToneCard></ToneCard>`,
      mode: "align",
    });
    expect(recessedSubtle.violations.filter((v) => v.ruleId === "TONE-020")).toHaveLength(0);

    // Sibling bordered cards inside a borderless grid are valid
    const siblingCards = auditBrandComplianceRules({
      slug: "tone",
      code: `<div className="grid gap-4"><div className="rounded-[var(--tone-radius-lg)] border p-4">A</div><div className="rounded-[var(--tone-radius-lg)] border p-4">B</div></div>`,
      mode: "align",
    });
    expect(siblingCards.violations.filter((v) => v.ruleId === "TONE-020")).toHaveLength(0);

    // Vue & CSS @apply geometry detection
    const cssApply = auditBrandComplianceRules({
      slug: "tone",
      css: `.panel { @apply rounded-2xl shadow-lg; }`,
      mode: "align",
    });
    expect(cssApply.violations.map((v) => v.ruleId)).toContain("TONE-018");
  });

  it("deterministically migrates Tailwind defaults with applyToneCodemod while preserving comments, non-class text, dark:* overrides, and idempotency", () => {
    const source = [
      `// Do not touch comments: className="bg-white rounded-lg font-bold transition-all"`,
      `const docsNote = "Keep bg-white, font-bold, and rounded-lg untouched outside class contexts";`,
      `const cardStyles = cn("bg-white border-gray-200 rounded-xl shadow-md hover:bg-gray-100", active && "bg-slate-50 dark:bg-slate-50");`,
      `export function LegacyCard() {`,
      `  return (`,
      `    <section className="bg-white border border-zinc-300 rounded-2xl shadow-lg transition-all">`,
      `      {/* <div className="bg-white shadow-sm font-black" /> */}`,
      `      <h2 className="text-gray-900 font-bold">Don't lose apostrophes</h2>`,
      `      <p className="text-slate-600">Secondary copy</p>`,
      `      <span className="text-neutral-500 rounded-md shadow-xs font-extrabold">Meta</span>`,
      `      <div className={\`bg-neutral-100 text-black \${ok ? "rounded-lg shadow-sm" : "border-slate-200 font-black"}\`} />`,
      `      <div className="bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)] rounded-[var(--tone-radius-lg)]" />`,
      `      // tone-compliance-ignore-next-line`,
      `      <div className="bg-white rounded-lg shadow-md">Ignored specimen</div>`,
      `    </section>`,
      `  );`,
      `}`,
    ].join("\n");

    const first = applyToneCodemod(source, ".tsx");
    expect(first.changed).toBe(true);
    expect(first.replacements.length).toBeGreaterThan(10);

    // Verify expected deterministic transformations
    expect(first.code).toContain(
      `cn("bg-[var(--tone-bg-surface)] border-[var(--tone-border)] rounded-[var(--tone-radius-lg)] shadow-[var(--tone-shadow-card)] hover:bg-[var(--tone-bg-subtle)]", active && "bg-[var(--tone-bg)] dark:bg-slate-50")`
    );
    expect(first.code).toContain(
      `<section className="bg-[var(--tone-bg-surface)] border border-[var(--tone-border)] rounded-[var(--tone-radius-xl)] shadow-[var(--tone-shadow-card)] transition-colors">`
    );
    expect(first.code).toContain(
      `<h2 className="text-[var(--tone-ink)] font-semibold">Don't lose apostrophes</h2>`
    );
    expect(first.code).toContain(
      `<p className="text-[var(--tone-ink-secondary)]">Secondary copy</p>`
    );
    expect(first.code).toContain(
      `<span className="text-[var(--tone-ink-muted)] rounded-[var(--tone-radius-sm)] shadow-[var(--tone-shadow-xs)] font-semibold">Meta</span>`
    );
    expect(first.code).toContain(
      `<div className={\`bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] \${ok ? "rounded-[var(--tone-radius-md)] shadow-[var(--tone-shadow-xs)]" : "border-[var(--tone-border)] font-semibold"}\`} />`
    );

    // Preserved untouched regions
    expect(first.code).toContain(
      `// Do not touch comments: className="bg-white rounded-lg font-bold transition-all"`
    );
    expect(first.code).toContain(
      `const docsNote = "Keep bg-white, font-bold, and rounded-lg untouched outside class contexts";`
    );
    expect(first.code).toContain(`{/* <div className="bg-white shadow-sm font-black" /> */}`);
    expect(first.code).toContain(
      `<div className="bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)] rounded-[var(--tone-radius-lg)]" />`
    );
    expect(first.code).toContain(
      `<div className="bg-white rounded-lg shadow-md">Ignored specimen</div>`
    );

    // Strict idempotency on second pass
    const second = applyToneCodemod(first.code, ".tsx");
    expect(second.changed).toBe(false);
    expect(second.code).toBe(first.code);
    expect(second.replacements).toEqual([]);

    // Vue :class, Svelte class interpolation, and CSS @apply
    const vueRes = applyToneCodemod(
      `<template><!-- <div class="bg-white">skip</div> --><div :class="['bg-white', active ? 'shadow-md' : 'rounded-lg']">Hi</div></template>`,
      ".vue"
    );
    expect(vueRes.changed).toBe(true);
    expect(vueRes.code).toContain(`<!-- <div class="bg-white">skip</div> -->`);
    expect(vueRes.code).toContain(
      `:class="['bg-[var(--tone-bg-surface)]', active ? 'shadow-[var(--tone-shadow-card)]' : 'rounded-[var(--tone-radius-md)]']"`
    );

    const cssRes = applyToneCodemod(
      `/* @apply bg-white; */\n.card { @apply bg-white rounded-xl shadow-sm font-bold; background: white; }`,
      ".css"
    );
    expect(cssRes.changed).toBe(true);
    expect(cssRes.code).toContain(`/* @apply bg-white; */`);
    expect(cssRes.code).toContain(
      `@apply bg-[var(--tone-bg-surface)] rounded-[var(--tone-radius-lg)] shadow-[var(--tone-shadow-xs)] font-semibold;`
    );
    expect(cssRes.code).toContain(`background: white;`);
  });

  it("scores project alignment, detects zero-migration UI files, generates batched work plans, and produces tamper-evident receipts", () => {
    // 1. Unaligned legacy project
    const legacyFiles = [
      {
        path: "src/utils/math.ts",
        content: `export function sum(a: number, b: number) { return a + b; }`,
      },
      {
        path: "src/components/Toolbar.tsx",
        content: [
          `export function Toolbar() {`,
          `  return (`,
          `    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-md">`,
          `      <input className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm" />`,
          `      <select className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"><option>All</option></select>`,
          `      <button className="rounded-lg bg-blue-600 px-4 py-2 font-bold text-white transition-all">Filter</button>`,
          `    </div>`,
          `  );`,
          `}`,
        ].join("\n"),
      },
      {
        path: "src/pages/Billing.tsx",
        content: [
          `export function BillingPage() {`,
          `  return (`,
          `    <div className="rounded-xl border border-gray-200 bg-white p-6">`,
          `      <div className="rounded-lg border border-gray-200 p-4">`,
          `        <input type="checkbox" className="h-4 w-4 rounded border border-gray-300" />`,
          `        <textarea className="w-full rounded-lg border border-gray-300 p-3 text-sm" />`,
          `      </div>`,
          `    </div>`,
          `  );`,
          `}`,
        ].join("\n"),
      },
    ];

    const legacyReport = analyzeProjectAlignment(legacyFiles);
    expect(legacyReport.passed).toBe(false);
    expect(legacyReport.scannedFiles).toBe(3);
    expect(legacyReport.uiFiles).toBe(2);
    expect(legacyReport.foundation.tokensLoaded).toBe(false);
    expect(legacyReport.foundation.fontsConfigured).toBe(false);
    expect(legacyReport.foundation.darkModeReady).toBe(false);
    expect(legacyReport.foundation.missing).toEqual([
      "tokensLoaded",
      "fontsConfigured",
      "darkModeReady",
    ]);
    expect(legacyReport.zeroMigrationFiles).toEqual([
      "src/components/Toolbar.tsx",
      "src/pages/Billing.tsx",
    ]);
    expect(legacyReport.alignmentScore).toBeLessThan(40);
    expect(legacyReport.toneComponentAdoptionPct).toBe(0);
    expect(legacyReport.recommendedComponents).toEqual(
      expect.arrayContaining(["button", "card", "checkbox", "input", "select", "textarea"])
    );
    expect(legacyReport.recommendedAddCommand).toContain("tone.mjs add");
    expect(legacyReport.workPlan.map((w) => w.phase)).toEqual([0, 1, 2]);

    const legacyFp = computeAlignmentFingerprint(legacyFiles);
    const legacyReceipt = buildAlignmentReceipt(legacyReport, legacyFp);
    expect(legacyReceipt.verdict).toBe("FAIL");
    expect(legacyReceipt.fingerprintSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(legacyReceipt.receiptHash).toMatch(/^[a-f0-9]{64}$/);

    // Verify pure-TS SHA-256 matches Node crypto SHA-256 bit-for-bit
    const canonical = [...legacyFiles]
      .sort((a, b) => a.path.localeCompare(b.path))
      .map((f) => `${f.path}\0${f.content}`)
      .join("\0\n");
    const nodeSha256 = createHash("sha256").update(canonical).digest("hex");
    expect(legacyFp).toBe(nodeSha256);

    // 2. Clean aligned project (with foundation via foundationContextFiles)
    const alignedFiles = [
      {
        path: "src/pages/Settings.tsx",
        content: [
          `export function SettingsPage() {`,
          `  return (`,
          `    <section className="tone-page bg-[var(--tone-bg)] text-[var(--tone-ink)]">`,
          `      <ToneCard className="p-6">`,
          `        <h1 className="text-[20px] font-semibold text-[var(--tone-ink)]">Workspace</h1>`,
          `        <div className="mt-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">`,
          `          <ToneInput placeholder="Team name" />`,
          `          <ToneButton variant="primary">Save</ToneButton>`,
          `        </div>`,
          `      </ToneCard>`,
          `    </section>`,
          `  );`,
          `}`,
        ].join("\n"),
      },
    ];
    const foundationContextFiles = [
      {
        path: "index.html",
        content: `<html data-tone-font="system" data-tone-mode="light"><head><link rel="stylesheet" href="/tone.css" /></head></html>`,
      },
    ];

    const alignedReport = analyzeProjectAlignment(alignedFiles, { foundationContextFiles });
    expect(alignedReport.passed).toBe(true);
    expect(alignedReport.scannedFiles).toBe(1);
    expect(alignedReport.uiFiles).toBe(1);
    expect(alignedReport.alignmentScore).toBe(100);
    expect(alignedReport.toneComponentAdoptionPct).toBe(100);
    expect(alignedReport.zeroMigrationFiles).toEqual([]);
    expect(alignedReport.foundation.missing).toEqual([]);

    const alignedFp = computeAlignmentFingerprint(alignedFiles);
    const receiptA = buildAlignmentReceipt(alignedReport, alignedFp);
    const receiptB = buildAlignmentReceipt(alignedReport, alignedFp);
    const receiptTampered = buildAlignmentReceipt(alignedReport, "0".repeat(64));
    expect(receiptA.verdict).toBe("PASS");
    expect(receiptA.receiptHash).toBe(receiptB.receiptHash);
    expect(receiptA.receiptHash).not.toBe(receiptTampered.receiptHash);
  });

  it("runs compiled tone.mjs progressive disclosure & anti-laziness CLI commands end-to-end", async () => {
    expect(existsSync(TONE_CLI_PATH), "Run build:registry before CLI e2e test").toBe(true);

    const tmpDir = mkdtempSync(join(tmpdir(), "tone-anti-laziness-cli-"));
    const cacheDir = join(tmpDir, "cache");
    const projectDir = join(tmpDir, "app");
    const srcDir = join(projectDir, "src");
    mkdirSync(join(srcDir, "pages"), { recursive: true });
    mkdirSync(join(projectDir, ".git", "hooks"), { recursive: true });

    // Local mock static origin with real ETag + 304 support
    const fixtures: Record<string, string> = {
      "/r/tone/start.md": "# Tone UI Start Router\n- Read lite.md or api/<slug>.md\n",
      "/r/tone/lite.md": "# Tone UI Golden 15\n- ToneButton, ToneInput, ToneCard\n",
      "/r/tone/api/button.md": "# ToneButton API\nProps: variant, size\n",
      "/r/tone/recipes/index.md": "# Golden Recipes\n- settings, dashboard\n",
      "/r/tone/recipes/settings.md": "# Settings Recipe\n<ToneCard />\n",
      "/r/tone/guides/align.md": "# Alignment Guide\nPhase 1 -> Phase 4\n",
      "/r/tone/guides/critic.md": "# Independent Critic\n8-item rubric\n",
      "/r/tone/manifest.json": JSON.stringify({
        items: { button: { title: "Button" } },
        components: [{ name: "ToneButton", registryItem: "button" }],
      }),
    };

    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "").split("?")[0]!;
      const body = fixtures[reqPath];
      if (!body) {
        res.statusCode = 404;
        res.end("Not found");
        return;
      }
      const etag = `"${createHash("sha256").update(body).digest("hex").slice(0, 12)}"`;
      if (req.headers["if-none-match"] === etag) {
        res.statusCode = 304;
        res.end();
        return;
      }
      res.setHeader("ETag", etag);
      res.setHeader(
        "Content-Type",
        reqPath.endsWith(".json") ? "application/json" : "text/markdown"
      );
      res.end(body);
    });

    await new Promise<void>((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
    const addr = server.address();
    const port = typeof addr === "object" && addr ? addr.port : 0;
    const mockOrigin = `http://127.0.0.1:${port}`;
    const env = {
      ...process.env,
      TONE_UI_CACHE_DIR: cacheDir,
      TONE_UI_ORIGIN: mockOrigin,
      TONE_CLI_DISABLE_CDP: "1",
      TONE_CLI_DISABLE_PLAYWRIGHT: "1",
    };

    try {
      // 1. Progressive disclosure subcommands + ETag 304 check (async so mock HTTP server stays responsive)
      const start1 = await runCliAsync(["start", "--json"], env);
      expect(start1.stderr).toBe("");
      expect(start1.status).toBe(0);
      expect(JSON.parse(start1.stdout).status).toBe("updated");
      expect(JSON.parse(start1.stdout).content).toContain("Tone UI Start Router");

      const start2 = await runCliAsync(["start", "--json"], env);
      expect(start2.stderr).toBe("");
      expect(start2.status).toBe(0);
      expect(JSON.parse(start2.stdout).status).toBe("not-modified");

      for (const [args, expectedText] of [
        [["lite", "--raw"], "Golden 15"],
        [["api", "ToneButton", "--raw"], "ToneButton API"],
        [["recipe", "--raw"], "Golden Recipes"],
        [["recipe", "settings", "--raw"], "Settings Recipe"],
        [["guide", "align", "--raw"], "Alignment Guide"],
        [["guide", "critic", "--role", "reviewer", "--raw"], "Independent Critic"],
      ] as const) {
        const res = await runCliAsync(args, env);
        expect(res.status, `command ${args.join(" ")} failed: ${res.stderr}`).toBe(0);
        expect(res.stdout).toContain(expectedText);
      }

      const criticWithoutRole = await runCliAsync(["guide", "critic", "--raw"], env);
      expect(criticWithoutRole.status).toBe(2);
      expect(criticWithoutRole.stderr).toContain("--role reviewer");

      // 2. scan --write-plan + fix (dry-run vs --write) + audit --align --receipt
      writeFileSync(
        join(projectDir, "package.json"),
        JSON.stringify({ name: "demo-app", scripts: { build: "vite build" } }, null, 2)
      );
      writeFileSync(
        join(projectDir, "index.html"),
        `<html data-tone-font="system" data-tone-mode="light"><head><link rel="stylesheet" href="/tone.css" /></head><body></body></html>\n`
      );
      const pagePath = join(srcDir, "pages", "Home.tsx");
      writeFileSync(
        pagePath,
        [
          `export function Home() {`,
          `  return (`,
          `    <section className="bg-white border border-gray-200 rounded-xl shadow-md p-6 transition-all">`,
          `      <h1 className="text-gray-900 font-bold">Dashboard</h1>`,
          `      <ToneButton variant="primary">Create</ToneButton>`,
          `    </section>`,
          `  );`,
          `}`,
          ``,
        ].join("\n")
      );

      const scanRes = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "scan", projectDir, "--write-plan", "--json"],
        { encoding: "utf-8", env }
      );
      expect(scanRes.status).toBe(0);
      const scanJson = JSON.parse(scanRes.stdout) as {
        alignmentScore: number;
        passed: boolean;
        planFile: string;
      };
      expect(scanJson.passed).toBe(false);
      expect(existsSync(join(projectDir, ".tone", "alignment.json"))).toBe(true);

      // Dry-run fix does NOT modify disk
      const beforeFix = readFileSync(pagePath, "utf-8");
      const dryFix = spawnSync(process.execPath, [TONE_CLI_PATH, "fix", srcDir, "--json"], {
        encoding: "utf-8",
        env,
      });
      expect(dryFix.status).toBe(0);
      expect(JSON.parse(dryFix.stdout).mode).toBe("dry-run");
      expect(JSON.parse(dryFix.stdout).filesChanged).toBe(1);
      expect(readFileSync(pagePath, "utf-8")).toBe(beforeFix);

      // Write fix persists atomically
      const writeFix = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "fix", srcDir, "--write", "--json"],
        { encoding: "utf-8", env }
      );
      expect(writeFix.status).toBe(0);
      expect(JSON.parse(writeFix.stdout).mode).toBe("write");
      const afterFix = readFileSync(pagePath, "utf-8");
      expect(afterFix).toContain("bg-[var(--tone-bg-surface)]");
      expect(afterFix).toContain("rounded-[var(--tone-radius-lg)]");
      expect(afterFix).toContain("shadow-[var(--tone-shadow-card)]");
      expect(afterFix).toContain("font-semibold");
      expect(afterFix).toContain("transition-colors");

      // Strict audit --align --receipt now passes with valid SHA-256 receipt!
      const auditAlign = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "audit", srcDir, "--align", "--receipt", "--json"],
        { encoding: "utf-8", env }
      );
      expect(auditAlign.stderr).toBe("");
      expect(auditAlign.status).toBe(0);
      const auditJson = JSON.parse(auditAlign.stdout) as {
        passed: boolean;
        alignmentScore: number;
        receipt: {
          verdict: string;
          fingerprintSha256: string;
          receiptHash: string;
          foundation: { tokensLoaded: boolean; fontsConfigured: boolean; darkModeReady: boolean };
        };
      };
      expect(auditJson.passed).toBe(true);
      expect(auditJson.alignmentScore).toBe(100);
      expect(auditJson.receipt.verdict).toBe("PASS");
      expect(auditJson.receipt.fingerprintSha256).toMatch(/^[a-f0-9]{64}$/);
      expect(auditJson.receipt.receiptHash).toMatch(/^[a-f0-9]{64}$/);
      expect(auditJson.receipt.foundation).toEqual({
        tokensLoaded: true,
        fontsConfigured: true,
        darkModeReady: true,
      });

      // 3. init --gate --git-hook (non-destructive & idempotent)
      const existingHook = join(projectDir, ".git", "hooks", "pre-commit");
      writeFileSync(existingHook, "#!/bin/sh\necho custom-hook\n");
      const init1 = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "init", projectDir, "--gate", "--git-hook", "--json"],
        { encoding: "utf-8", env }
      );
      expect(init1.status).toBe(0);
      const pkg = JSON.parse(readFileSync(join(projectDir, "package.json"), "utf-8")) as {
        scripts: Record<string, string>;
      };
      expect(pkg.scripts["lint:tone"]).toContain("audit src --align");
      expect(pkg.scripts["prebuild"]).toBe("npm run lint:tone");

      const hookContent = readFileSync(existingHook, "utf-8");
      expect(hookContent).toContain("echo custom-hook");
      expect(hookContent).toContain("# tone-ui:pre-commit:start");
      expect(statSync(existingHook).mode & 0o111).toBeGreaterThan(0);

      // Idempotent second run
      const init2 = spawnSync(
        process.execPath,
        [TONE_CLI_PATH, "init", projectDir, "--gate", "--git-hook", "--json"],
        { encoding: "utf-8", env }
      );
      expect(init2.status).toBe(0);
      expect(readFileSync(existingHook, "utf-8")).toBe(hookContent);

      // 4. verify graceful fallback when both native CDP browser and Playwright are unavailable
      const verifyFallback = spawnSync(
        process.execPath,
        [
          TONE_CLI_PATH,
          "verify",
          "http://127.0.0.1:4173",
          "--origin",
          "https://tonenote.chendahuang.com",
          "--json",
        ],
        { encoding: "utf-8", env }
      );
      expect(verifyFallback.status).toBe(0);
      const verifyJson = JSON.parse(verifyFallback.stdout) as {
        status: string;
        inspectorUrl: string;
        consoleSnippet: string;
      };
      expect(verifyJson.status).toBe("browser-unavailable");
      expect(verifyJson.inspectorUrl).toBe(
        "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js"
      );
      expect(verifyJson.consoleSnippet).toContain(
        "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js"
      );
    } finally {
      await new Promise<void>((resolveClose) => server.close(() => resolveClose()));
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
