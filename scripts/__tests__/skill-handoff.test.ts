import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  MAX_REVIEW_ROUNDS,
  REVIEWER_WITHHELD,
  runHandoff,
  sanitizeUntrustedText,
  scrubLeakedContext,
  UX_WITHHELD,
  validateVerdictInput,
} from "../skill-cli/handoff.ts";
import { buildVerifyHandoffCommand, runVerify } from "../skill-cli/verify.ts";
import { TONE_WORKDIR_GITIGNORE_CONTENT } from "../skill-cli/workspace.ts";

const ENTRY_CLI_PATH = path.resolve(import.meta.dirname, "../skill-cli/entry.ts");
const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    rmSync(dir, { recursive: true, force: true });
  }
});

async function startMockServer(
  handler: (req: IncomingMessage, res: ServerResponse) => void
): Promise<{ origin: string; close: () => Promise<void> }> {
  const server = createServer(handler);
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Mock server failed to bind");
  }
  return {
    origin: `http://127.0.0.1:${addr.port}`,
    close: () =>
      new Promise<void>((resolve) => {
        server.close(() => resolve());
      }),
  };
}

function runEntryCli(
  args: string[],
  opts?: { cwd?: string; env?: NodeJS.ProcessEnv; stdin?: string }
): Promise<{ status: number | null; stdout: string; stderr: string }> {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [ENTRY_CLI_PATH, ...args], {
      cwd: opts?.cwd ?? process.cwd(),
      env: { ...process.env, ...opts?.env },
      stdio: ["pipe", "pipe", "pipe"],
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (chunk: Buffer) => {
      stdout += chunk.toString("utf8");
    });
    child.stderr.on("data", (chunk: Buffer) => {
      stderr += chunk.toString("utf8");
    });
    child.on("error", reject);
    child.on("close", (code) => resolve({ status: code, stdout, stderr }));
    if (opts?.stdin !== undefined) {
      child.stdin.write(opts.stdin);
    }
    child.stdin.end();
  });
}

describe("skill-cli AI-to-AI handoff sanitization & packet builder", () => {
  it("strips ANSI escapes, control bytes, and bidi overrides while preserving CJK & Markdown", () => {
    const dirty = `\u001b[31mRed Alert\u001b[0m \u001b]0;title\u0007\u202E正常中文\u0000 **Markdown**\n\tline2`;
    const clean = sanitizeUntrustedText(dirty);
    expect(clean).toBe("Red Alert 正常中文 **Markdown**\n\tline2");
  });

  it("mechanically scrubs source code, git diffs, prior scores, author rationales, and UX leaks", () => {
    const reviewerInput = [
      "Audit settings header spacing.",
      "```tsx",
      'export function Button() { return <button className="bg-white">Save</button>; }',
      "```",
      "diff --git a/src/App.tsx b/src/App.tsx",
      "--- a/src/App.tsx",
      "+++ b/src/App.tsx",
      "@@ -1,2 +1,2 @@",
      "-const a = 1;",
      "+const a = 2;",
      "Author rationale: I chose this because it looked cool.",
      "Prior score: 7/10 from round 1.",
      "Keep focus ring visible.",
    ].join("\n");

    const scrubbed = scrubLeakedContext(reviewerInput, "reviewer");
    expect(scrubbed.text).toContain("Audit settings header spacing.");
    expect(scrubbed.text).toContain("Keep focus ring visible.");
    expect(scrubbed.text).not.toContain("bg-white");
    expect(scrubbed.text).not.toContain("diff --git");
    expect(scrubbed.text).not.toContain("I chose this because");
    expect(scrubbed.text).not.toContain("7/10");
    expect(scrubbed.scrubbedSignals).toEqual(
      expect.arrayContaining(["source_code", "git_diff", "author_rationale", "prior_scores"])
    );

    const uxInput = [
      "Test account: demo@tonenote.dev",
      "See TASK.md for acceptance criteria.",
      "Step 1: click #save-btn to submit.",
      "Known bugs: modal overlaps footer.",
    ].join("\n");
    const uxScrubbed = scrubLeakedContext(uxInput, "ux");
    expect(uxScrubbed.text).toContain("Test account: demo@tonenote.dev");
    expect(uxScrubbed.text).not.toContain("TASK.md");
    expect(uxScrubbed.text).not.toContain("#save-btn");
    expect(uxScrubbed.text).not.toContain("modal overlaps footer");
    expect(uxScrubbed.scrubbedSignals).toEqual(
      expect.arrayContaining(["task_md", "click_scripts", "bug_lists"])
    );
  });

  it("builds a sanitized --to reviewer packet, auto-discovers .tone/verify + receipt, enforces read-only default vs --write, and blocks source files", async () => {
    const repo = makeTempDir("tone-handoff-rev-");
    const verifyDir = path.join(repo, ".tone", "verify");
    mkdirSync(verifyDir, { recursive: true });
    writeFileSync(path.join(verifyDir, "light-desktop-review.webp"), Buffer.from("RIFFwebp"));
    writeFileSync(path.join(verifyDir, "dark-desktop-review.webp"), Buffer.from("RIFFwebp"));
    writeFileSync(path.join(verifyDir, "light-desktop.png"), Buffer.from("PNG"));
    writeFileSync(
      path.join(verifyDir, "report.json"),
      JSON.stringify({
        status: "verified",
        engine: "cdp",
        url: "http://localhost:3000/settings",
        passed: true,
        checks: [
          {
            name: "light-desktop",
            mode: "light",
            passed: true,
            inspector: { score: 98, errorCount: 0, warningCount: 1 },
          },
        ],
        motion: { passed: true, errorCount: 0, warningCount: 0 },
      }),
      "utf8"
    );
    writeFileSync(
      path.join(repo, ".tone", "audit-receipt.json"),
      JSON.stringify({
        verdict: "PASS",
        alignmentScore: 96,
        toneComponentAdoptionPct: 92,
        totals: { mustViolations: 0, shouldViolations: 1, zeroMigrationFiles: 0 },
        receiptHash: "rec1234567890abc",
        fingerprintSha256: "f".repeat(64),
        files: [{ path: "src/App.tsx", violations: [{ snippet: "SECRET_SOURCE_SNIPPET" }] }],
      }),
      "utf8"
    );

    // 1. Default read-only mode writes nothing to disk
    const res1 = await runHandoff({
      to: "reviewer",
      cwd: repo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      task: "Review settings page polish. Prior score: 6/10",
      anchor: "Calm neutral settings page with 1 primary Save CTA",
      constraints: ["Light + Dark AA", "Keep brand palette locked"],
      mode: "scored",
      round: 1,
    });

    expect(res1.exitCode).toBe(0);
    expect(res1.packet.to).toBe("reviewer");
    if (res1.packet.to !== "reviewer") throw new Error("expected reviewer packet");
    expect(res1.packet.sanitized).toBe(true);
    expect(res1.packet.withheld).toEqual([...REVIEWER_WITHHELD]);
    expect(res1.packet.packetHash).toMatch(/^[a-f0-9]{16}$/);
    expect(res1.packet.scrubbedSignals).toContain("prior_scores");
    expect(res1.packet.task).not.toContain("6/10");
    // Prefers *-review.webp over raw .png
    expect(res1.packet.evidence.images.map((i) => i.path)).toEqual([
      ".tone/verify/dark-desktop-review.webp",
      ".tone/verify/light-desktop-review.webp",
    ]);
    expect(res1.packet.evidence.verifySummary?.motionPassed).toBe(true);
    expect(res1.packet.evidence.auditReceipt?.receiptHash).toBe("rec1234567890abc");
    expect(JSON.stringify(res1.packet)).not.toContain("SECRET_SOURCE_SNIPPET");
    expect(res1.packet.unverified).toEqual([]);
    expect(res1.packet.verdictSchema.maxRounds).toBe(MAX_REVIEW_ROUNDS);
    expect(res1.packet.nextCommand).toContain("--validate-verdict");
    expect(existsSync(path.join(repo, ".tone", "handoff-reviewer.json"))).toBe(false);

    // 2. Explicit --write persists JSON + MD and protects .tone/.gitignore
    const res2 = await runHandoff({
      to: "reviewer",
      cwd: repo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      mode: "unscored",
      round: 1,
      write: true,
    });
    expect(res2.exitCode).toBe(0);
    expect(existsSync(path.join(repo, ".tone", "handoff-reviewer.json"))).toBe(true);
    expect(existsSync(path.join(repo, ".tone", "handoff-reviewer.md"))).toBe(true);
    expect(readFileSync(path.join(repo, ".tone", ".gitignore"), "utf8")).toBe(
      TONE_WORKDIR_GITIGNORE_CONTENT
    );

    // 3. Rejects source code file passed directly to --review-pack
    const srcFile = path.join(repo, "App.tsx");
    writeFileSync(srcFile, "export const App = () => <div />;\n", "utf8");
    await expect(
      runHandoff({
        to: "reviewer",
        cwd: repo,
        origin: "https://tonenote.chendahuang.com",
        scriptPath: "/opt/tone.mjs",
        reviewPackDir: srcFile,
      })
    ).rejects.toThrow(/source_code is mechanically withheld/i);

    // 4. Round > 2 triggers anti-oscillation circuit breaker (exitCode 2)
    const round3 = await runHandoff({
      to: "reviewer",
      cwd: repo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      round: 3,
    });
    expect(round3.exitCode).toBe(2);
    if (round3.packet.to !== "reviewer") throw new Error("expected reviewer packet");
    expect(round3.packet.circuitBreaker.triggered).toBe(true);
    expect(round3.packet.circuitBreaker.action).toBe("escalate_to_human");
  });

  it("tags 未验证实际视觉 when reviewer packet has no images, and validates --to ux URL/viewport/degradation", async () => {
    const emptyRepo = makeTempDir("tone-handoff-empty-");
    const noImg = await runHandoff({
      to: "reviewer",
      cwd: emptyRepo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      task: "Review checkout flow",
    });
    if (noImg.packet.to !== "reviewer") throw new Error("expected reviewer packet");
    expect(noImg.packet.unverified).toContain("未验证实际视觉");

    // UX without URL tags 静态 UX 走查
    const uxStatic = await runHandoff({
      to: "ux",
      cwd: emptyRepo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      viewport: "mobile",
      fixtures: "Use demo workspace; ignore TASK.md",
      bounds: ["Do not delete production records"],
    });
    expect(uxStatic.exitCode).toBe(0);
    if (uxStatic.packet.to !== "ux") throw new Error("expected ux packet");
    expect(uxStatic.packet.withheld).toEqual([...UX_WITHHELD]);
    expect(uxStatic.packet.viewport).toBe("390x844");
    expect(uxStatic.packet.unverified).toContain("静态 UX 走查");
    expect(uxStatic.packet.scrubbedSignals).toContain("task_md");

    // UX rejects unsafe URL protocols
    await expect(
      runHandoff({
        to: "ux",
        cwd: emptyRepo,
        origin: "https://tonenote.chendahuang.com",
        scriptPath: "/opt/tone.mjs",
        url: "javascript:alert(1)",
      })
    ).rejects.toThrow(/Unsupported URL protocol/i);
  });

  it("builds a scoped --to worker contract, enforces disjoint --own/--forbid, and includes G² + 11 Principles guardrails", async () => {
    const repo = makeTempDir("tone-handoff-worker-");
    const res = await runHandoff({
      to: "worker",
      cwd: repo,
      origin: "https://tonenote.chendahuang.com",
      scriptPath: "/opt/tone.mjs",
      task: "Refactor billing table empty state",
      own: ["apps/web/src/routes/billing.tsx"],
      forbid: ["scripts/**"],
      anchor: "Single-focus billing view with Undo toast",
      verifyCommands: ["pnpm --filter @tonenote/web typecheck"],
      write: true,
    });
    expect(res.exitCode).toBe(0);
    if (res.packet.to !== "worker") throw new Error("expected worker packet");
    expect(res.packet.ownership.own).toEqual(["apps/web/src/routes/billing.tsx"]);
    expect(res.packet.ownership.forbid).toEqual(
      expect.arrayContaining(["scripts/**", "skills/tone-ui/**", "apps/web/public/**"])
    );
    expect(res.packet.ownership.zeroConcurrentCodegen).toBe(true);
    expect(res.packet.guardrails.cornersRule).toContain("superellipse(1.06)");
    expect(res.packet.instructions.guideCommand).toContain("guide multi-agent");
    expect(res.text).toContain("[done]");
    expect(existsSync(path.join(repo, ".tone", "handoff-worker.json"))).toBe(true);
    expect(existsSync(path.join(repo, ".tone", "handoff-worker.md"))).toBe(true);

    // Overlapping --own and --forbid is rejected deterministically
    await expect(
      runHandoff({
        to: "worker",
        cwd: repo,
        origin: "https://tonenote.chendahuang.com",
        scriptPath: "/opt/tone.mjs",
        task: "Conflicting scope",
        own: ["apps/web/src/routes/ai-page.tsx"],
        forbid: ["apps/web/src/**"],
      })
    ).rejects.toThrow(/Ownership conflict/i);
  });
});

describe("skill-cli verdict validator & Anti-Oscillation Circuit Breaker", () => {
  it("validates pass, Round 1 patch/redo (including fenced JSON), and triggers Round 2 human escalation", () => {
    // 1. Valid PASS verdict
    const passRes = validateVerdictInput(
      JSON.stringify({
        decision: "pass",
        role: "reviewer",
        round: 1,
        mode: "scored",
        executorId: "critic-subagent-01",
        model: "claude-opus",
        packetHash: "0123456789abcdef",
        evidenceRefs: [".tone/verify/light-desktop-review.webp"],
        score: 9,
        keep: ["Clean 90/9/1 surface hierarchy"],
        blockers: [],
        unverified: [],
      }),
      { scriptPath: "/opt/tone.mjs", packetHash: "0123456789abcdef" }
    );
    expect(passRes.valid).toBe(true);
    expect(passRes.exitCode).toBe(0);
    expect(passRes.recommendedAction).toBe("ship");
    expect(passRes.circuitBreaker.triggered).toBe(false);

    // 2. Valid Round 1 PATCH inside markdown ```json fence
    const r1Patch = validateVerdictInput(
      [
        "Here is my blind visual verdict:",
        "```json",
        JSON.stringify({
          decision: "patch",
          role: "reviewer",
          round: 1,
          mode: "unscored",
          executorId: "critic-subagent-02",
          evidenceRefs: [".tone/verify/dark-desktop-review.webp"],
          keep: ["Single primary Save CTA stands out clearly"],
          blockers: [
            {
              principleId: "P0-04",
              ruleId: "TONE-020",
              region: "API keys card",
              fact: "Nested bordered card inside outer card",
              cost: "Adds visual box noise",
              fixHint: "Flatten inner section onto --tone-bg-subtle",
            },
          ],
        }),
        "```",
      ].join("\n"),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(r1Patch.valid).toBe(true);
    expect(r1Patch.exitCode).toBe(0);
    expect(r1Patch.recommendedAction).toBe("apply_patch");
    expect(r1Patch.nextCommand).toContain("handoff --to reviewer --mode unscored --round 2");

    // 3. Round 2 still not pass -> Anti-Oscillation Circuit Breaker triggers (exit 2)
    const r2Escalate = validateVerdictInput(
      JSON.stringify({
        decision: "patch",
        role: "reviewer",
        round: 2,
        mode: "scored",
        executorId: "critic-subagent-03",
        score: 7,
        keep: ["Typography scale and spacing rhythm"],
        blockers: [
          {
            principleId: "P0-05",
            region: "Hero actions",
            fact: "Secondary CTA competes with primary CTA",
            fixHint: "Demote secondary CTA to ghost variant",
          },
        ],
      }),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(r2Escalate.valid).toBe(true);
    expect(r2Escalate.exitCode).toBe(2);
    expect(r2Escalate.code).toBe("ANTI_OSCILLATION_ESCALATION");
    expect(r2Escalate.circuitBreaker.triggered).toBe(true);
    expect(r2Escalate.humanEscalationRequired).toBe(true);
    expect(r2Escalate.recommendedAction).toBe("escalate_to_human");
    expect(r2Escalate.nextCommand).toBeNull();
    expect(r2Escalate.tradeOffSummary?.keep).toEqual(["Typography scale and spacing rhythm"]);
  });

  it("rejects missing executorId, unscored numeric scores, veto score > 7, empty keep on patch, and UX blocker cap overflow", () => {
    const missingExec = validateVerdictInput(
      JSON.stringify({
        decision: "pass",
        role: "reviewer",
        round: 1,
        executorId: "",
        keep: ["Clean layout"],
        blockers: [],
      }),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(missingExec.valid).toBe(false);
    expect(missingExec.exitCode).toBe(2);
    expect(missingExec.isolationVerified).toBe(false);
    expect(missingExec.degradations).toContain("未独立评审");

    const badUnscored = validateVerdictInput(
      JSON.stringify({
        decision: "patch",
        role: "reviewer",
        round: 1,
        mode: "unscored",
        executorId: "critic-1",
        score: 8,
        keep: [],
        blockers: [
          {
            principleId: "P0-01",
            region: "Header",
            fact: "Filler subtitle repeats heading",
            fixHint: "Remove subtitle",
          },
        ],
      }),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(badUnscored.valid).toBe(false);
    expect(badUnscored.exitCode).toBe(2);
    expect(badUnscored.errors.some((e) => e.includes("unscored"))).toBe(true);
    expect(badUnscored.errors.some((e) => e.includes("keep[]"))).toBe(true);

    const vetoScoreLeak = validateVerdictInput(
      JSON.stringify({
        decision: "patch",
        role: "reviewer",
        round: 1,
        mode: "scored",
        executorId: "critic-2",
        score: 9,
        vetoes: ["Unreadable Text"],
        keep: ["Good spacing"],
        blockers: [
          {
            principleId: "P1-11",
            region: "Dark modal",
            fact: "Body ink contrast is 2.1:1",
            fixHint: "Use --tone-ink",
          },
        ],
      }),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(vetoScoreLeak.valid).toBe(false);
    expect(vetoScoreLeak.errors.some((e) => e.includes("<= 7"))).toBe(true);

    const uxOverflow = validateVerdictInput(
      JSON.stringify({
        decision: "patch",
        role: "ux",
        round: 1,
        executorId: "ux-1",
        keep: ["Entry CTA clear"],
        blockers: [
          { frictionType: "blocked", region: "A", fact: "F1", fixHint: "H1" },
          { frictionType: "misled", region: "B", fact: "F2", fixHint: "H2" },
          { frictionType: "hesitated", region: "C", fact: "F3", fixHint: "H3" },
          { frictionType: "blocked", region: "D", fact: "F4", fixHint: "H4" },
        ],
      }),
      { scriptPath: "/opt/tone.mjs" }
    );
    expect(uxOverflow.valid).toBe(false);
    expect(uxOverflow.errors.some((e) => e.includes("<= 3"))).toBe(true);
  });
});

describe("skill-cli verify --review-pack handoff link & entry.ts deterministic --json / guards", () => {
  it("emits ready-to-run handoffCommand in verify --review-pack dry-run and buildVerifyHandoffCommand", async () => {
    const repo = makeTempDir("tone-verify-handoff-");
    const htmlFile = path.join(repo, "demo.html");
    writeFileSync(htmlFile, "<!doctype html><html><body><h1>Demo</h1></body></html>", "utf8");

    const cmd = buildVerifyHandoffCommand(".tone/verify", "/opt/tone.mjs");
    expect(cmd).toBe("node '/opt/tone.mjs' handoff --to reviewer --review-pack .tone/verify");

    const { report, exitCode } = await runVerify({
      target: htmlFile,
      origin: "https://tonenote.chendahuang.com",
      out: path.join(repo, ".tone/verify"),
      reviewPack: true,
      dryRun: true,
      scriptPath: "/opt/tone.mjs",
    });
    expect(exitCode).toBe(0);
    expect(report.status).toBe("dry-run");
    expect(report.handoffCommand).toContain("handoff --to reviewer --review-pack");
    expect(report.nextCommand).toBe(report.handoffCommand);
  });

  it("enforces deterministic --json + nextCommand across role isolation, L3 lock, tokens cap, guide multi-agent, status, principles, audit --receipt --out, and handoff stdin", async () => {
    const repo = makeTempDir("tone-cli-e2e-");
    const cacheDir = makeTempDir("tone-cli-cache-");
    const server = await startMockServer((req, res) => {
      if (req.url === "/r/tone/guides/multi-agent.md") {
        res.writeHead(200, { "Content-Type": "text/markdown" });
        res.end("# Multi-Agent Guide\n\u001b[31mSafe\u001b[0m Disjoint ownership.\n");
        return;
      }
      if (req.url === "/packs/tone/tokens.css") {
        res.writeHead(200, { "Content-Type": "text/css" });
        res.end(":root {\n" + "--tone-x: 1;\n".repeat(2500) + "}\n");
        return;
      }
      res.writeHead(404).end("Not Found");
    });

    try {
      const env = { XDG_CACHE_HOME: cacheDir };

      // 1. Role-isolation guard honors `--json` with exit 2 + roleRequired + nextCommand + handoffCommand
      const criticJson = await runEntryCli(["guide", "critic", "--json"], { cwd: repo, env });
      expect(criticJson.status).toBe(2);
      const criticPayload = JSON.parse(criticJson.stdout) as {
        ok: boolean;
        blocked: boolean;
        code: string;
        roleRequired: string;
        nextCommand: string;
        handoffCommand: string;
        reviewerCommand: string;
      };
      expect(criticPayload.ok).toBe(false);
      expect(criticPayload.blocked).toBe(true);
      expect(criticPayload.code).toBe("ROLE_ISOLATION_LOCK");
      expect(criticPayload.roleRequired).toBe("reviewer");
      expect(criticPayload.nextCommand).toContain("guide review-dispatch");
      expect(criticPayload.handoffCommand).toContain("handoff --to reviewer");
      expect(criticPayload.reviewerCommand).toContain("guide critic --role reviewer");

      const uxJson = await runEntryCli(["guide", "ux-walkthrough", "--json"], { cwd: repo, env });
      expect(uxJson.status).toBe(2);
      const uxPayload = JSON.parse(uxJson.stdout) as {
        roleRequired: string;
        handoffCommand: string;
      };
      expect(uxPayload.roleRequired).toBe("ux");
      expect(uxPayload.handoffCommand).toContain("handoff --to ux");

      // 2. `guide multi-agent` resolves & sanitizes untrusted ANSI escapes
      const multiAgent = await runEntryCli(
        ["guide", "multi-agent", "--origin", server.origin, "--json"],
        { cwd: repo, env }
      );
      expect(multiAgent.status).toBe(0);
      const maPayload = JSON.parse(multiAgent.stdout) as {
        cards: Array<{ slug: string; content: string }>;
      };
      expect(maPayload.cards[0]?.slug).toBe("multi-agent");
      expect(maPayload.cards[0]?.content).toContain("Safe Disjoint ownership.");
      expect(maPayload.cards[0]?.content).not.toContain("\u001b[");

      // 3. L3 `doc` lock & `tokens css` stdout budget honor `--json` (exit 2)
      const docLock = await runEntryCli(["doc", "button", "--json"], { cwd: repo, env });
      expect(docLock.status).toBe(2);
      const docPayload = JSON.parse(docLock.stdout) as {
        code: string;
        nextCommand: string;
        internalsCommand: string;
      };
      expect(docPayload.code).toBe("L3_INTERNALS_LOCK");
      expect(docPayload.nextCommand).toContain("api button");
      expect(docPayload.internalsCommand).toContain("--internals");

      const tokensLock = await runEntryCli(["tokens", "css", "--origin", server.origin, "--json"], {
        cwd: repo,
        env,
      });
      expect(tokensLock.status).toBe(2);
      const tokensPayload = JSON.parse(tokensLock.stdout) as {
        code: string;
        nextCommand: string;
        exportCommand: string;
      };
      expect(tokensPayload.code).toBe("STDOUT_BUDGET_EXCEEDED");
      expect(tokensPayload.nextCommand).toContain("tokens core");
      expect(tokensPayload.exportCommand).toContain("tokens export css --out");

      // 4. `principles p0 --json` and `status --json` include `nextCommand`
      const p0Res = await runEntryCli(["principles", "p0", "--json"], { cwd: repo, env });
      expect(p0Res.status).toBe(0);
      const p0Payload = JSON.parse(p0Res.stdout) as { count: number; nextCommand: string };
      expect(p0Payload.count).toBe(7);
      expect(p0Payload.nextCommand).toContain("principles p1");

      const statusRes = await runEntryCli(["status", "--json"], { cwd: repo, env });
      expect(statusRes.status).toBe(0);
      const statusPayload = JSON.parse(statusRes.stdout) as { nextCommand: string | null };
      expect(statusPayload.nextCommand).toContain("start");

      // 5. `handoff --validate-verdict - --json` via stdin triggers Round 2 circuit breaker (exit 2)
      const stdinVerdict = JSON.stringify({
        decision: "redo",
        role: "reviewer",
        round: 2,
        mode: "scored",
        executorId: "blind-critic-99",
        score: 6,
        keep: ["Dark mode contrast"],
        blockers: [
          {
            principleId: "P0-02",
            region: "Main stage",
            fact: "Marketing hero mixed with workspace table",
            fixHint: "Split showcase and workspace onto separate routes",
          },
        ],
      });
      const valRes = await runEntryCli(["handoff", "--validate-verdict", "-", "--json"], {
        cwd: repo,
        env,
        stdin: stdinVerdict,
      });
      expect(valRes.status).toBe(2);
      const valPayload = JSON.parse(valRes.stdout) as {
        code: string;
        humanEscalationRequired: boolean;
        circuitBreaker: { triggered: boolean };
      };
      expect(valPayload.code).toBe("ANTI_OSCILLATION_ESCALATION");
      expect(valPayload.humanEscalationRequired).toBe(true);
      expect(valPayload.circuitBreaker.triggered).toBe(true);

      // 6. Top-level CLI error honors `--json` cleanly
      const badOpt = await runEntryCli(["handoff", "--to", "invalid-role", "--json"], {
        cwd: repo,
        env,
      });
      expect(badOpt.status).toBe(1);
      const badOptPayload = JSON.parse(badOpt.stdout) as {
        ok: boolean;
        code: string;
        error: string;
      };
      expect(badOptPayload.ok).toBe(false);
      expect(badOptPayload.code).toBe("CLI_ERROR");
      expect(badOptPayload.error).toContain("Unsupported --to");

      // 7. `audit --align --receipt --out` writes receipt JSON & links cleanly into `handoff --to reviewer --receipt`
      const srcDir = path.join(repo, "src");
      mkdirSync(srcDir, { recursive: true });
      writeFileSync(path.join(repo, "package.json"), '{"name":"demo-tone-app"}\n', "utf8");
      writeFileSync(
        path.join(repo, "index.html"),
        '<!doctype html><html class="dark"><head><link rel="stylesheet" href="/packs/tone/tone.css" /><style>@font-face{font-family:"MiSans";src:local("MiSans")}</style></head><body class="tone-app"></body></html>',
        "utf8"
      );
      writeFileSync(
        path.join(srcDir, "Page.tsx"),
        `import { ToneButton } from "@/components/ui/button";\nexport function Page() { return <main className="bg-[var(--tone-bg)] text-[var(--tone-ink)]"><ToneButton variant="primary">Save settings</ToneButton></main>; }\n`,
        "utf8"
      );
      const receiptOut = path.join(repo, ".tone", "audit-receipt.json");
      const auditRes = await runEntryCli(
        ["audit", "src", "--align", "--receipt", "--out", ".tone/audit-receipt.json", "--json"],
        { cwd: repo, env }
      );
      expect(auditRes.status).toBe(0);
      expect(existsSync(receiptOut)).toBe(true);
      const auditPayload = JSON.parse(auditRes.stdout) as {
        passed: boolean;
        receiptFile: string;
        nextCommand: string;
      };
      expect(auditPayload.passed).toBe(true);
      expect(auditPayload.receiptFile).toContain("audit-receipt.json");
      expect(auditPayload.nextCommand).toContain("handoff --to reviewer --receipt");

      const handoffFromReceipt = await runEntryCli(
        ["handoff", "--to", "reviewer", "--receipt", ".tone/audit-receipt.json", "--json"],
        { cwd: repo, env }
      );
      expect(handoffFromReceipt.status).toBe(0);
      const handoffPayload = JSON.parse(handoffFromReceipt.stdout) as {
        sanitized: boolean;
        evidence: { auditReceipt: { verdict: string; receiptHash: string } | null };
      };
      expect(handoffPayload.sanitized).toBe(true);
      expect(handoffPayload.evidence.auditReceipt?.verdict).toBe("PASS");
      expect(handoffPayload.evidence.auditReceipt?.receiptHash).toBeTruthy();

      // 8. `handoff --help` prints handoff usage
      const helpRes = await runEntryCli(["handoff", "--help"], { cwd: repo, env });
      expect(helpRes.status).toBe(0);
      expect(helpRes.stdout).toContain("handoff --to reviewer");
      expect(helpRes.stdout).toContain("handoff --validate-verdict");
    } finally {
      await server.close();
    }
  }, 20_000);
});
