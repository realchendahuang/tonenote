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
import { afterEach, describe, expect, it } from "vitest";
import { hasNativeWebSocket } from "../skill-cli/cdp-client.ts";
import { findChromeOrNull, findPlaywrightCachedChromium } from "../skill-cli/chrome.ts";
import { resolveLocalAddress, startStaticServer } from "../skill-cli/static-server.ts";
import {
  assignUniqueGroupIds,
  parseSelector,
  parseSteps,
  splitOutside,
} from "../skill-cli/steps-engine.ts";
import { parseVerifyModes, parseVerifySizes, runVerify } from "../skill-cli/verify.ts";
import { TONE_WORKDIR_GITIGNORE_CONTENT } from "../skill-cli/workspace.ts";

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

describe("skill-cli steps DSL, size/mode parsing, and local static server security", () => {
  it("parses selectors, quoted step lists, and unique group IDs accurately", () => {
    expect(splitOutside('click button:has-text("a;b"); fill #email "u@x.com"', false)).toEqual([
      'click button:has-text("a;b")',
      'fill #email "u@x.com"',
    ]);
    expect(splitOutside('fill #email "hello world"', true)).toEqual([
      "fill",
      "#email",
      '"hello world"',
    ]);

    expect(parseSelector('button:has-text("Save changes")')).toEqual({
      kind: "has-text",
      css: "button",
      value: "Save changes",
    });
    expect(parseSelector('text="Sign in"')).toEqual({
      kind: "text",
      value: "Sign in",
    });

    const dupGroups = [
      parseSteps('modal: click #open; waitfor #dialog; fill #search "hello world"; press Enter'),
      parseSteps("modal: hover .card; scroll 240"),
    ];
    expect(dupGroups[0]!.steps.map((s) => s.action)).toEqual(["click", "waitfor", "fill", "key"]);
    expect(() => assignUniqueGroupIds(dupGroups)).toThrow(/Duplicate step group names/i);

    const distinctGroups = [
      parseSteps("card open: click #open"),
      parseSteps("card/open: hover .card"),
    ];
    const assigned = assignUniqueGroupIds(distinctGroups);
    expect(assigned.map((g) => g.id)).toEqual(["card-open", "card-open-2"]);
  });

  it("parses verify --modes and --size specs including :full and aliases", () => {
    expect(parseVerifyModes(undefined)).toEqual(["light", "dark"]);
    expect(parseVerifyModes("dark,light,dark")).toEqual(["dark", "light"]);
    expect(() => parseVerifyModes("sepia")).toThrow(/Invalid --modes/i);

    expect(parseVerifySizes("desktop,desktop:full,mobile")).toEqual([
      { w: 1440, h: 900, full: false },
      { w: 1440, h: 900, full: true },
      { w: 390, h: 844, full: false },
    ]);
    expect(() => parseVerifySizes("wide")).toThrow(/Invalid --size/i);
  });

  it("handles real filenames containing # / ? / CJK and enforces static server security boundaries", async () => {
    const root = makeTempDir("tone-srv-");
    const secretOutside = makeTempDir("tone-srv-secret-");
    writeFileSync(path.join(secretOutside, "leak.txt"), "top-secret", "utf8");

    const hashFile = path.join(root, "report#1.html");
    writeFileSync(hashFile, "<h1>Hash</h1>", "utf8");
    const cjkFile = path.join(root, "中文页面.html");
    writeFileSync(cjkFile, "<h1>中文</h1>", "utf8");
    writeFileSync(path.join(root, ".env"), "SECRET=1", "utf8");
    writeFileSync(path.join(root, "credentials.json"), '{"key":"secret"}', "utf8");
    mkdirSync(path.join(root, ".tone"), { recursive: true });
    writeFileSync(path.join(root, ".tone", "preview.html"), "<h1>Tone</h1>", "utf8");
    symlinkSync(path.join(secretOutside, "leak.txt"), path.join(root, "escape.txt"));

    // Existing file with `#` keeps literal filename instead of splitting hash fragment
    expect(resolveLocalAddress(hashFile)).toEqual({
      filePath: hashFile,
      search: "",
      hash: "",
    });
    // Non-existent path with `#section` splits the fragment properly
    expect(resolveLocalAddress(`${cjkFile}?tab=1#hero`)).toEqual({
      filePath: cjkFile,
      search: "?tab=1",
      hash: "#hero",
    });

    // Rejects overly broad roots (both explicit --root and auto-inferred sharedRoot)
    await expect(startStaticServer({ targets: [cjkFile], explicitRoot: tmpdir() })).rejects.toThrow(
      /broad/i
    );
    const siblingTarget = path.join(secretOutside, "other.html");
    writeFileSync(siblingTarget, "<h1>Other</h1>", "utf8");
    await expect(startStaticServer({ targets: [cjkFile, siblingTarget] })).rejects.toThrow(
      /broad/i
    );

    // Playwright chromium_headless_shell fallback resolves chrome-headless-shell binary
    const fakePwRoot = makeTempDir("tone-pw-cache-");
    const headlessBin =
      process.platform === "darwin"
        ? path.join(
            fakePwRoot,
            "chromium_headless_shell-1234",
            "chrome-headless-shell-mac-arm64",
            "chrome-headless-shell"
          )
        : process.platform === "win32"
          ? path.join(
              fakePwRoot,
              "chromium_headless_shell-1234",
              "chrome-headless-shell-win64",
              "chrome-headless-shell.exe"
            )
          : path.join(
              fakePwRoot,
              "chromium_headless_shell-1234",
              "chrome-headless-shell-linux64",
              "chrome-headless-shell"
            );
    mkdirSync(path.dirname(headlessBin), { recursive: true });
    writeFileSync(headlessBin, "", "utf8");
    expect(
      findPlaywrightCachedChromium(
        { PLAYWRIGHT_BROWSERS_PATH: fakePwRoot },
        process.platform,
        fakePwRoot
      )
    ).toBe(headlessBin);

    const server = await startStaticServer({
      targets: [cjkFile, path.join(root, ".tone", "preview.html")],
      explicitRoot: root,
    });
    try {
      expect(server.origin).toMatch(/^http:\/\/127\.0\.0\.1:\d+$/);

      const okRes = await fetch(server.urlFor(cjkFile));
      expect(okRes.status).toBe(200);
      expect(await okRes.text()).toContain("中文");

      // `.tone/` is allowed
      const toneRes = await fetch(`${server.origin}/.tone/preview.html`);
      expect(toneRes.status).toBe(200);

      // `.env`, `credentials.json`, and escaping symlinks are blocked (404)
      expect((await fetch(`${server.origin}/.env`)).status).toBe(404);
      expect((await fetch(`${server.origin}/credentials.json`)).status).toBe(404);
      expect((await fetch(`${server.origin}/escape.txt`)).status).toBe(404);
    } finally {
      await server.close();
    }
  });
});

const LOCAL_CHROME = findChromeOrNull();
const CAN_RUN_CDP_E2E = Boolean(LOCAL_CHROME && hasNativeWebSocket());

describe.skipIf(!CAN_RUN_CDP_E2E)("skill-cli native Node 22+ zero-Playwright CDP e2e", () => {
  it("runs tone.mjs verify with zero Playwright, captures WebP review-pack + sheet + steps + .tone/.gitignore, and detects real defects", async () => {
    const prevDisablePw = process.env.TONE_CLI_DISABLE_PLAYWRIGHT;
    process.env.TONE_CLI_DISABLE_PLAYWRIGHT = "1";

    const repo = makeTempDir("tone-cdp-e2e-");
    const rootGitignore = path.join(repo, ".gitignore");
    writeFileSync(rootGitignore, "node_modules/\n", "utf8");

    const goodHtml = path.join(repo, "good.html");
    writeFileSync(
      goodHtml,
      `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Tone CDP Clean Demo</title>
  <style>
    :root {
      --tone-bg: #f7f7f5;
      --tone-bg-surface: #ffffff;
      --tone-bg-elevated: #ffffff;
      --tone-ink: #1a1918;
      --tone-ink-muted: #5c5b57;
      --tone-border: rgba(26, 25, 24, 0.12);
    }
    .dark, [data-tone-mode="dark"] {
      --tone-bg: #111110;
      --tone-bg-surface: #1b1b19;
      --tone-bg-elevated: #242421;
      --tone-ink: #f4f4f1;
      --tone-ink-muted: #a6a5a0;
      --tone-border: rgba(255, 255, 255, 0.12);
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 32px;
      background: var(--tone-bg);
      color: var(--tone-ink);
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .card {
      background: var(--tone-bg-surface);
      border: 1px solid var(--tone-border);
      border-radius: 16px;
      padding: 24px;
      max-width: 720px;
    }
    #modal {
      display: none;
      margin-top: 16px;
      padding: 16px;
      background: var(--tone-bg-elevated);
      border-radius: 12px;
    }
    #modal.open { display: block; }
  </style>
</head>
<body>
  <main class="card">
    <h1>Tone UI Visual Gate</h1>
    <p>Verified with zero Playwright dependencies via native Node 22+ CDP.</p>
    <button id="open-btn" type="button">Open Details</button>
    <div id="modal" role="dialog">Interactive step dialog opened</div>
  </main>
  <script>
    document.getElementById("open-btn").addEventListener("click", () => {
      document.getElementById("modal").classList.add("open");
    });
  </script>
</body>
</html>`,
      "utf8"
    );

    const badHtml = path.join(repo, "bad.html");
    writeFileSync(
      badHtml,
      `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Broken Contrast Demo</title>
  <style>
    body { background: #ffffff; color: #f5f5f5; font-family: Georgia, serif; margin: 0; }
  </style>
</head>
<body>
  <p>Low contrast serif page</p>
  <script>console.error("deliberate-runtime-boom");</script>
</body>
</html>`,
      "utf8"
    );

    try {
      const outDir = path.join(repo, ".tone", "verify");
      const { report, exitCode } = await runVerify({
        target: goodHtml,
        origin: "https://tonenote.chendahuang.com",
        out: outDir,
        modes: "light,dark",
        size: "desktop,mobile",
        reviewPack: true,
        sheet: true,
        steps: ["opened: click #open-btn; waitfor #modal.open"],
        engine: "cdp",
      });

      expect(report.status).toBe("verified");
      expect(report.engine).toBe("cdp");
      expect(report.passed).toBe(true);
      expect(exitCode).toBe(0);
      expect(report.checks.length).toBe(4);
      expect(existsSync(path.join(outDir, "report.json"))).toBe(true);
      expect(existsSync(path.join(outDir, "report.md"))).toBe(true);
      expect(report.sheet).toBeTruthy();
      expect(report.sheetReview?.format).toBe("webp");

      // Check WebP magic bytes and <= 1600px review-pack constraints
      const firstCheck = report.checks[0]!;
      expect(firstCheck.reviewPack).toBeDefined();
      expect(firstCheck.reviewPack!.width).toBeLessThanOrEqual(1600);
      expect(firstCheck.reviewPack!.height).toBeLessThanOrEqual(1600);
      const webpAbs = path.resolve(process.cwd(), firstCheck.reviewPack!.file);
      const webpBuf = readFileSync(webpAbs);
      expect(webpBuf.subarray(0, 4).toString("ascii")).toBe("RIFF");
      expect(webpBuf.subarray(8, 12).toString("ascii")).toBe("WEBP");

      // .tone/.gitignore auto-written, root .gitignore untouched
      expect(readFileSync(path.join(repo, ".tone", ".gitignore"), "utf8")).toBe(
        TONE_WORKDIR_GITIGNORE_CONTENT
      );
      expect(readFileSync(rootGitignore, "utf8")).toBe("node_modules/\n");

      // Broken page must fail and capture console.error + contrast + missing tokens
      const badOut = path.join(repo, ".tone", "verify-bad");
      const badRes = await runVerify({
        target: badHtml,
        origin: "https://tonenote.chendahuang.com",
        out: badOut,
        modes: "light",
        size: "desktop",
        engine: "cdp",
      });
      expect(badRes.report.passed).toBe(false);
      expect(badRes.exitCode).toBe(1);
      const issuesText = badRes.report.checks[0]!.issues.join("\n");
      expect(issuesText).toContain("deliberate-runtime-boom");
      expect(issuesText).toMatch(/contrast|Missing computed/i);
    } finally {
      if (prevDisablePw === undefined) {
        delete process.env.TONE_CLI_DISABLE_PLAYWRIGHT;
      } else {
        process.env.TONE_CLI_DISABLE_PLAYWRIGHT = prevDisablePw;
      }
    }
  }, 60_000);
});
