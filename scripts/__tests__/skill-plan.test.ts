import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import * as esbuild from "esbuild";
import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import {
  auditBrandComplianceRules,
  TONE_TOTAL_AUDIT_RULE_COUNT,
} from "../../packages/core/src/audit.ts";
import {
  renderToneTokenSlice,
  TONE_STYLE_SLICE_IDS,
  TONE_TOKEN_SLICE_IDS,
  TONE_TOKEN_SLICE_MAX_BYTES,
} from "../build-tokens.ts";
import {
  compileTonePlan,
  PLAN_ARCHETYPE_IDS,
  PLAN_MAX_BYTES,
  PLAN_STACKS,
  type PlanArchetypeId,
} from "../skill-cli/plan.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const CANONICAL_ORIGIN = "https://tonenote.chendahuang.com";
const ENTRY_TS = path.join(ROOT, "scripts/skill-cli/entry.ts");
const TOKENS_GENERATED_CSS = readFileSync(
  path.join(ROOT, "registry/systems/brands/tone/styles/01-tokens.generated.css"),
  "utf-8"
);
const DECLARED_VARS_LIST = [
  ...new Set([...TOKENS_GENERATED_CSS.matchAll(/(--tone-[a-z0-9-]+)\s*:/g)].map((m) => m[1]!)),
];
const DECLARED_VARS_SET = new Set(DECLARED_VARS_LIST);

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
    close: () => new Promise<void>((resolveClose) => server.close(() => resolveClose())),
  };
}

describe("Dumb-AI-Proof Ergonomics CLI (`plan`, `tokens --slice`, `css --slice`, zero-slop `fix` + `audit`)", () => {
  let bundleDir = "";
  let compiledCliPath = "";

  beforeAll(() => {
    bundleDir = mkdtempSync(path.join(tmpdir(), "tone-plan-cli-bundle-"));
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
        __TONE_BUILD_HASH__: JSON.stringify("test-ergonomics-hash"),
        __TONE_DECLARED_VARS__: JSON.stringify(DECLARED_VARS_LIST),
        __TONE_INSPECTOR_CORE__: JSON.stringify(""),
        __TONE_COMPARE_TEMPLATE__: JSON.stringify(""),
      },
    });
    writeFileSync(compiledCliPath, built.outputFiles[0]?.text ?? "", "utf8");
  });

  afterAll(() => {
    if (bundleDir) rmSync(bundleDir, { recursive: true, force: true });
  });

  afterEach(() => {
    while (tempDirs.length > 0) {
      rmSync(tempDirs.pop()!, { recursive: true, force: true });
    }
  });

  it("compiles all 8 archetypes x 3 stacks strictly <= 6 KB in <10ms with 100% 52-rule compliant skeletons", () => {
    expect(TONE_TOTAL_AUDIT_RULE_COUNT).toBe(52);
    expect(PLAN_ARCHETYPE_IDS).toHaveLength(8);

    // Warm slice cache once, then assert <10ms per blueprint compilation
    compileTonePlan({
      goal: "settings",
      stack: "react",
      origin: CANONICAL_ORIGIN,
      scriptPath: "tone.mjs",
    });

    for (const arch of PLAN_ARCHETYPE_IDS) {
      for (const stack of PLAN_STACKS) {
        const t0 = performance.now();
        const plan = compileTonePlan({
          goal: arch,
          stack,
          origin: CANONICAL_ORIGIN,
          scriptPath: "tone.mjs",
        });
        const elapsedMs = performance.now() - t0;

        expect(plan.archetype).toBe(arch);
        expect(plan.stack).toBe(stack);
        expect(plan.offline).toBe(true);
        expect(plan.bytes, `${arch}/${stack} exceeded 6 KB cap`).toBeLessThanOrEqual(
          PLAN_MAX_BYTES
        );
        expect(elapsedMs, `${arch}/${stack} took ${elapsedMs}ms`).toBeLessThan(10);
        expect(plan.components.length).toBeGreaterThanOrEqual(3);
        expect(plan.components.length).toBeLessThanOrEqual(6);
        expect(plan.tokens.length).toBeGreaterThanOrEqual(12);
        expect(plan.tokens.length).toBeLessThanOrEqual(18);
        expect(plan.vetoes).toHaveLength(4);
        expect(plan.nextCommand).toContain("fix <file> --write");
        expect(plan.nextCommand).toContain("audit <file> --align --receipt");

        // All 5 razor-sharp sections present in Markdown
        expect(plan.markdown).toContain("## 1. Layout Grammar & Copy-Ready Skeleton");
        expect(plan.markdown).toContain("## 2. Exact Components, Imports & Key Enum Props");
        expect(plan.markdown).toContain("## 3. Focused Token Cheat-Sheet");
        expect(plan.markdown).toContain("## 4. Top 4 DO NOT Anti-Pattern Vetoes");
        expect(plan.markdown).toContain("## 5. Auto-Repair & Verification Gate");

        // Every referenced token exists in 01-tokens.generated.css
        for (const tok of plan.tokens) {
          expect(DECLARED_VARS_SET.has(tok.name), `undeclared token ${tok.name} in ${arch}`).toBe(
            true
          );
        }

        // Every emitted skeleton itself passes strict --align compliance with 0 violations!
        const audit = auditBrandComplianceRules({
          slug: "tone",
          code: plan.skeleton,
          mode: "align",
          declaredVars: DECLARED_VARS_SET,
        });
        expect(
          audit.violations,
          `skeleton compliance violation in ${arch}/${stack}: ${JSON.stringify(audit.violations)}`
        ).toEqual([]);
      }
    }
  });

  it("matches bilingual Chinese and English goals cleanly across all 8 archetypes plus clean fallback", () => {
    const cases: ReadonlyArray<readonly [string, PlanArchetypeId]> = [
      ["做一个 SaaS 设置页", "settings"],
      ["workspace preferences and notification settings", "settings"],
      ["数据分析仪表盘和 KPI 看板", "dashboard"],
      ["analytics dashboard with telemetry table", "dashboard"],
      ["收件箱列表详情分栏工作台", "list-detail"],
      ["master-detail docs workspace with sidebar", "list-detail"],
      ["新建项目弹窗表单和删除确认", "modal-form"],
      ["create item modal dialog with destructive confirm", "modal-form"],
      ["用户登录和注册认证页面", "auth"],
      ["sign in page with SSO and password", "auth"],
      ["产品官网首页落地页", "landing"],
      ["marketing hero landing page", "landing"],
      ["AI chat workspace with approval", "ai-chat"],
      ["做一个 AI 智能助手对话和工具审批工作台", "ai-chat"],
      ["SaaS 定价页和套餐对比表", "pricing"],
      ["subscription pricing tiers comparison", "pricing"],
    ];

    for (const [goal, expected] of cases) {
      const plan = compileTonePlan({
        goal,
        stack: "react",
        origin: CANONICAL_ORIGIN,
        scriptPath: "tone.mjs",
      });
      expect(plan.archetype, `goal "${goal}"`).toBe(expected);
      expect(plan.confidence).not.toBe("fallback");
      expect(plan.matchedKeywords.length).toBeGreaterThan(0);
    }

    const vague = compileTonePlan({
      goal: "做一个页面",
      stack: "react",
      origin: CANONICAL_ORIGIN,
      scriptPath: "tone.mjs",
    });
    expect(vague.confidence).toBe("fallback");
    expect(vague.archetype).toBe("dashboard");
    expect(vague.bytes).toBeLessThanOrEqual(PLAN_MAX_BYTES);
  });

  it("runs compiled `tone.mjs plan` offline with 0 network calls across Markdown, --json, --stack, and --list", async () => {
    let networkHits = 0;
    const server = await startMockServer((_req, res) => {
      networkHits++;
      res.writeHead(200).end("TRAP");
    });

    try {
      const planJsonRes = await runCli(compiledCliPath, [
        "plan",
        "AI chat workspace with approval",
        "--stack",
        "react",
        "--offline",
        "--origin",
        server.origin,
        "--json",
      ]);
      expect(planJsonRes.status).toBe(0);
      expect(planJsonRes.stderr).toBe("");
      const parsed = JSON.parse(planJsonRes.stdout) as {
        ok: boolean;
        archetype: string;
        stack: string;
        bytes: number;
        maxBytes: number;
        offline: boolean;
        nextCommand: string;
        markdown: string;
      };
      expect(parsed.ok).toBe(true);
      expect(parsed.archetype).toBe("ai-chat");
      expect(parsed.stack).toBe("react");
      expect(parsed.offline).toBe(true);
      expect(parsed.bytes).toBeLessThanOrEqual(PLAN_MAX_BYTES);
      expect(parsed.nextCommand).toContain("fix <file> --write");

      const planMdRes = await runCli(compiledCliPath, [
        "plan",
        "做一个 SaaS 设置页",
        "--stack",
        "vue",
        "--offline",
        "--origin",
        server.origin,
      ]);
      expect(planMdRes.status).toBe(0);
      expect(planMdRes.stdout).toContain("tone-budget:");
      expect(planMdRes.stdout).toContain("Workspace & Account Settings");
      expect(planMdRes.stdout).toContain("ToneSettingsSection".slice(0, 4));
      expect(planMdRes.stdout).toContain("@/components/tone/ToneInput.vue");

      const listRes = await runCli(compiledCliPath, ["plan", "--list", "--json"]);
      expect(listRes.status).toBe(0);
      const listJson = JSON.parse(listRes.stdout) as { archetypes: Array<{ id: string }> };
      expect(listJson.archetypes.map((a) => a.id)).toEqual([...PLAN_ARCHETYPE_IDS]);

      expect(networkHits).toBe(0);
    } finally {
      await server.close();
    }
  });

  it("serves `tone.mjs tokens --slice <id>` and `--list` offline (0 network calls) and online with ETag 304", async () => {
    let networkHits = 0;
    const mockColorCss = "/* mock colors slice */\n:root { --tone-bg: #ffffff; }\n";
    const etag = `"${createHash("sha256").update(mockColorCss).digest("hex").slice(0, 12)}"`;
    const server = await startMockServer((req, res) => {
      networkHits++;
      if (req.url === "/packs/tone/tokens/colors.css") {
        if (req.headers["if-none-match"] === etag) {
          res.writeHead(304).end();
          return;
        }
        res.writeHead(200, { "Content-Type": "text/css", ETag: etag }).end(mockColorCss);
        return;
      }
      res.writeHead(404).end("Not found");
    });

    const cacheDir = makeTempDir("tone-tokens-slice-cache-");
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    try {
      // 1. --list offline
      const listRes = await runCli(
        compiledCliPath,
        ["tokens", "--list", "--offline", "--origin", server.origin, "--json"],
        { env }
      );
      expect(listRes.status).toBe(0);
      const listJson = JSON.parse(listRes.stdout) as {
        ok: boolean;
        slices: Array<{ id: string; cssBytes: number; tokenCount: number }>;
        nextCommand: string;
      };
      expect(listJson.ok).toBe(true);
      expect(listJson.slices.map((s) => s.id)).toEqual([...TONE_TOKEN_SLICE_IDS]);
      for (const s of listJson.slices) {
        expect(s.cssBytes).toBeGreaterThan(200);
        expect(s.cssBytes).toBeLessThanOrEqual(TONE_TOKEN_SLICE_MAX_BYTES);
        expect(s.tokenCount).toBeGreaterThan(0);
      }

      // 2. All 6 slices offline (CSS + JSON) -> 0 network calls
      for (const id of TONE_TOKEN_SLICE_IDS) {
        const cssRes = await runCli(
          compiledCliPath,
          ["tokens", "--slice", id, "--offline", "--origin", server.origin, "--json"],
          { env }
        );
        expect(cssRes.status).toBe(0);
        const cssJson = JSON.parse(cssRes.stdout) as {
          ok: boolean;
          id: string;
          source: string;
          bytes: number;
          content: string;
        };
        expect(cssJson.ok).toBe(true);
        expect(cssJson.id).toBe(id);
        expect(cssJson.source).toBe("embedded-offline");
        expect(cssJson.bytes).toBeLessThanOrEqual(TONE_TOKEN_SLICE_MAX_BYTES);
        expect(cssJson.content).toBe(renderToneTokenSlice(id).css);

        const jsonSliceRes = await runCli(
          compiledCliPath,
          [
            "tokens",
            "--slice",
            id,
            "--format",
            "json",
            "--offline",
            "--origin",
            server.origin,
            "--raw",
          ],
          { env }
        );
        expect(jsonSliceRes.status).toBe(0);
        const slicePayload = JSON.parse(jsonSliceRes.stdout) as {
          id: string;
          tokens: Record<string, unknown>;
        };
        expect(slicePayload.id).toBe(id);
        expect(Object.keys(slicePayload.tokens).length).toBeGreaterThan(0);
      }
      expect(networkHits).toBe(0);

      // 3. Online fetch + ETag 304
      const online1 = await runCli(
        compiledCliPath,
        ["tokens", "--slice", "colors", "--origin", server.origin, "--json"],
        { env }
      );
      expect(online1.status).toBe(0);
      expect(JSON.parse(online1.stdout).status).toBe("updated");
      expect(JSON.parse(online1.stdout).content).toContain("--tone-bg: #ffffff");

      const online2 = await runCli(
        compiledCliPath,
        ["tokens", "--slice", "colors", "--origin", server.origin, "--json"],
        { env }
      );
      expect(online2.status).toBe(0);
      expect(JSON.parse(online2.stdout).status).toBe("not-modified");
      expect(networkHits).toBe(2);
    } finally {
      await server.close();
    }
  });

  it("serves `tone.mjs css --list` and `css --slice <id>` with budget clipping, ETag caching, and nextCommand", async () => {
    const glassCss =
      "/* mock 03-surfaces-glass */\n.tone-glass-bar { backdrop-filter: blur(20px); }\n";
    const bigCss = `${"/* pad */\n".repeat(400)}:root { --tone-bg: #ffffff; }\n`;
    const server = await startMockServer((req, res) => {
      if (req.url === "/packs/tone/styles/03-surfaces-glass.css") {
        res.writeHead(200, { "Content-Type": "text/css" }).end(glassCss);
        return;
      }
      if (req.url === "/packs/tone/styles/01-tokens.css") {
        res.writeHead(200, { "Content-Type": "text/css" }).end(bigCss);
        return;
      }
      res.writeHead(404).end("Not found");
    });

    const cacheDir = makeTempDir("tone-css-slice-cache-");
    const env = { TONE_UI_CACHE_DIR: cacheDir };

    try {
      const listRes = await runCli(compiledCliPath, ["css", "--list", "--offline", "--json"], {
        env,
      });
      expect(listRes.status).toBe(0);
      const listJson = JSON.parse(listRes.stdout) as {
        ok: boolean;
        slices: Array<{ id: string }>;
        nextCommand: string;
      };
      expect(listJson.ok).toBe(true);
      expect(listJson.slices.map((s) => s.id)).toEqual([...TONE_STYLE_SLICE_IDS]);
      expect(listJson.nextCommand).toContain("css --slice");

      const glassRes = await runCli(
        compiledCliPath,
        ["css", "--slice", "03-surfaces-glass", "--origin", server.origin, "--json"],
        { env }
      );
      expect(glassRes.status).toBe(0);
      const glassJson = JSON.parse(glassRes.stdout) as {
        ok: boolean;
        id: string;
        clipped: boolean;
        content: string;
      };
      expect(glassJson.ok).toBe(true);
      expect(glassJson.id).toBe("03-surfaces-glass");
      expect(glassJson.clipped).toBe(false);
      expect(glassJson.content).toContain(".tone-glass-bar");

      // Strict budget clipping on `--max-bytes` + smart nextCommand for 01-tokens
      const clippedRes = await runCli(
        compiledCliPath,
        ["css", "--slice", "01-tokens", "--max-bytes", "512", "--origin", server.origin, "--json"],
        { env }
      );
      expect(clippedRes.status).toBe(0);
      const clippedJson = JSON.parse(clippedRes.stdout) as {
        ok: boolean;
        clipped: boolean;
        fullBytes: number;
        nextCommand: string;
      };
      expect(clippedJson.ok).toBe(true);
      expect(clippedJson.clipped).toBe(true);
      expect(clippedJson.fullBytes).toBeGreaterThan(512);
      expect(clippedJson.nextCommand).toContain("tokens --slice colors");
    } finally {
      await server.close();
    }
  });

  it("auto-heals a dumb-AI slop TSX file with `tone.mjs fix --write` and reports crisp fixHints via `audit --align --json`", async () => {
    const projectDir = makeTempDir("tone-dumb-ai-slop-");
    const slopFile = path.join(projectDir, "SlopPage.tsx");
    writeFileSync(
      slopFile,
      [
        `export function SlopPage() {`,
        `  return (`,
        `    <section className="bg-white border border-gray-200 rounded-xl shadow-md p-6">`,
        `      <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3">Deployed</div>`,
        `      <button type="button" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all px-4 py-2">Save</button>`,
        `    </section>`,
        `  );`,
        `}`,
      ].join("\n"),
      "utf-8"
    );

    const fixRes = await runCli(compiledCliPath, ["fix", slopFile, "--write", "--json"]);
    expect(fixRes.status).toBe(0);
    const fixJson = JSON.parse(fixRes.stdout) as {
      mode: string;
      filesChanged: number;
      totalReplacements: number;
    };
    expect(fixJson.mode).toBe("write");
    expect(fixJson.filesChanged).toBe(1);
    expect(fixJson.totalReplacements).toBeGreaterThanOrEqual(12);

    const healed = readFileSync(slopFile, "utf-8");
    expect(healed).toContain("bg-[var(--tone-primary)]");
    expect(healed).toContain("hover:bg-[var(--tone-primary-hover)]");
    expect(healed).toContain("text-[var(--tone-ink-on-primary)]");
    expect(healed).toContain("bg-[var(--tone-bg-subtle)]");
    expect(healed).toContain("rounded-[var(--tone-radius-lg)]");
    expect(healed).toContain("font-semibold");
    expect(healed).toContain("transition-colors");

    // Audit returns crisp fixHint on any remaining non-codemod issue (e.g. raw native <button> -> ToneButton)
    const auditRes = await runCli(compiledCliPath, ["audit", slopFile, "--align", "--json"]);
    const auditJson = JSON.parse(auditRes.stdout) as {
      findings: Array<{ violations: Array<{ ruleId: string; fixHint?: string }> }>;
    };
    const allViolations = auditJson.findings.flatMap((f) => f.violations);
    // Palette/geometry/weight/transition-all MUST violations are completely gone!
    expect(
      allViolations.filter((v) =>
        ["TONE-001", "TONE-003", "TONE-011", "TONE-018"].includes(v.ruleId)
      )
    ).toEqual([]);
    for (const v of allViolations) {
      expect(typeof v.fixHint).toBe("string");
      expect(v.fixHint!.length).toBeGreaterThan(20);
    }
  });
});
