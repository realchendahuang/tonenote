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
import {
  buildComparePage,
  CompareManifestError,
  embedCssAssets,
  ensureHtmlHead,
  inlineHtmlAssets,
  widestSrcsetCandidate,
} from "../skill-cli/compare-builder.ts";
import { TONE_WORKDIR_GITIGNORE_CONTENT } from "../skill-cli/workspace.ts";

// Minimal valid 1x1 PNG bytes
const TINY_PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
  "base64"
);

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

describe("skill-cli pure-TS offline comparator builder", () => {
  it("lexically inlines nested CSS @import with cycle guard, @layer/@media preservation, and url() rewriting", () => {
    const dir = makeTempDir("tone-cmp-css-");
    mkdirSync(path.join(dir, "sub"), { recursive: true });
    writeFileSync(path.join(dir, "sub", "dot.png"), TINY_PNG);
    writeFileSync(
      path.join(dir, "sub", "child.css"),
      [
        '@import "../root.css";',
        ".hero { background: url('./dot.png'); content: 'url(not-a-file.png)'; }",
      ].join("\n"),
      "utf8"
    );
    const rootCssPath = path.join(dir, "root.css");
    writeFileSync(
      rootCssPath,
      '@import "./sub/child.css" layer(theme) screen and (min-width: 640px);\n.base { color: var(--tone-ink); }\n',
      "utf8"
    );

    const used = new Map<string, number>();
    const inlined = embedCssAssets(readFileSync(rootCssPath, "utf8"), dir, used, [
      path.resolve(rootCssPath),
    ]);

    expect(inlined).toContain("@layer theme");
    expect(inlined).toContain("@media screen and (min-width: 640px)");
    expect(inlined).toContain("data:image/png;base64,");
    expect(inlined).toContain("'url(not-a-file.png)'");
    // Cycle import back to root.css is broken cleanly without infinite recursion or duplicate .base
    expect(inlined.match(/\.base\s*\{/g)?.length).toBe(1);
  });

  it("inlines local HTML stylesheets, scripts (preserving defer), widest srcset (with data URLs), and completes missing <head>", () => {
    const dir = makeTempDir("tone-cmp-html-");
    writeFileSync(path.join(dir, "small.png"), TINY_PNG);
    writeFileSync(path.join(dir, "large.png"), TINY_PNG);
    writeFileSync(path.join(dir, "app.css"), "body { background: var(--tone-bg); }\n", "utf8");
    writeFileSync(path.join(dir, "app.js"), "console.log('</script>');\n", "utf8");

    expect(
      widestSrcsetCandidate("data:image/png;base64,AAA,BBB 1x, ./large.png 2x, ./small.png 1.5x")
    ).toBe("./large.png");

    // Commented <head> must not fool ensureHtmlHead
    const fixedHead = ensureHtmlHead("<!doctype html><!-- <head> --><body><p>Hi</p></body>");
    expect(fixedHead).toContain("<!doctype html><head></head><!-- <head> --><body>");

    const htmlPath = path.join(dir, "index.html");
    const rawHtml = [
      "<!doctype html>",
      "<html>",
      "<head>",
      '  <link rel="stylesheet" href="./app.css">',
      '  <script defer src="./app.js"></script>',
      "</head>",
      "<body>",
      '  <img srcset="./small.png 1x, ./large.png 2x" alt="demo">',
      "</body>",
      "</html>",
    ].join("\n");
    writeFileSync(htmlPath, rawHtml, "utf8");

    const used = new Map<string, number>();
    const out = inlineHtmlAssets(rawHtml, dir, used, true);
    expect(out).toContain("<style>body { background: var(--tone-bg); }");
    expect(out).not.toContain("console.log('</script>')");
    expect(out).toContain('src="data:image/png;base64,');
    // Deferred script is relocated to end of body after <img> so defer execution order is preserved
    expect(out.indexOf("<img")).toBeLessThan(out.indexOf("console.log"));
  });

  it("reports all manifest problems in a single pass, rejects non-loopback URLs, and normalizes ::1 in CSP", async () => {
    const dir = makeTempDir("tone-cmp-manifest-");
    const manifestPath = path.join(dir, "manifest.json");
    const outPath = path.join(dir, "compare.html");
    writeFileSync(outPath, "previous-good-build", "utf8");

    writeFileSync(
      manifestPath,
      JSON.stringify({
        project: "Broken Demo",
        candidates: [
          { id: "dup", name: "Public URL", kind: "url", url: "https://example.com/app" },
          { id: "dup", name: "Missing File", kind: "html", source: "./does-not-exist.html" },
        ],
      }),
      "utf8"
    );

    let caught: unknown;
    try {
      await buildComparePage({ inputs: [manifestPath], output: outPath, force: true });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(CompareManifestError);
    expect((caught as CompareManifestError).problems.length).toBeGreaterThanOrEqual(3);
    // Previous valid output must not be corrupted on manifest validation failure
    expect(readFileSync(outPath, "utf8")).toBe("previous-good-build");

    // Valid IPv6 loopback URL gets normalized to localhost in CSP connect-src
    const v6Manifest = path.join(dir, "v6.json");
    writeFileSync(
      v6Manifest,
      JSON.stringify({
        project: "Live Dev",
        candidates: [
          { id: "live-1", name: "Local Dev", kind: "url", url: "http://[::1]:5173/demo" },
        ],
      }),
      "utf8"
    );
    const v6Out = path.join(dir, "live-compare.html");
    const built = await buildComparePage({ inputs: [v6Manifest], output: v6Out });
    expect(built.candidates).toBe(1);
    const html = readFileSync(v6Out, "utf8");
    expect(html).toContain("connect-src http://localhost:5173");

    // Re-running without --force refuses to clobber existing output
    await expect(buildComparePage({ inputs: [v6Manifest], output: v6Out })).rejects.toThrow(
      /already exists/i
    );
  });

  it("supports --themes OKLCH derivation, --mode both Light/Dark parity, and verify-dir auto-import with .tone/.gitignore", async () => {
    const dir = makeTempDir("tone-cmp-workflows-");
    const sampleHtml = path.join(dir, "page.html");
    writeFileSync(
      sampleHtml,
      `<!doctype html>
<html>
<head>
  <title>Tone Sample</title>
  <style>
    :root { --tone-bg: #f7f7f5; --tone-ink: #1a1918; --tone-accent: #1a1918; }
    .dark { --tone-bg: #111110; --tone-ink: #f4f4f1; }
    body { background: var(--tone-bg); color: var(--tone-ink); }
  </style>
</head>
<body><h1>Hello </script> Tone UI</h1></body>
</html>`,
      "utf8"
    );

    // 1. --themes derives OKLCH presets and escapes </script> cleanly
    const themeOut = path.join(dir, ".tone", "compare", "themes.html");
    const themeRes = await buildComparePage({
      inputs: [sampleHtml],
      themes: "obsidian,terracotta,#3b82f6",
      output: themeOut,
    });
    expect(themeRes.candidates).toBe(3);
    const themeHtml = readFileSync(themeOut, "utf8");
    expect(themeHtml).toContain("data-vt");
    expect(themeHtml).not.toContain("Hello </script> Tone UI");
    expect(readFileSync(path.join(dir, ".tone", ".gitignore"), "utf8")).toBe(
      TONE_WORKDIR_GITIGNORE_CONTENT
    );

    // 2. --mode both derives Light + Dark pair
    const modeOut = path.join(dir, "modes.html");
    const modeRes = await buildComparePage({
      inputs: [sampleHtml],
      mode: "both",
      output: modeOut,
    });
    expect(modeRes.candidates).toBe(2);
    const modeHtml = readFileSync(modeOut, "utf8");
    expect(modeHtml).toContain('"mode":"light"');
    expect(modeHtml).toContain('"mode":"dark"');

    // 3. Auto-detects `tone.mjs verify` directory via report.json
    const verifyDir = path.join(dir, "verify-out");
    mkdirSync(verifyDir, { recursive: true });
    const lightPng = path.join(verifyDir, "light-1440x900.png");
    const darkPng = path.join(verifyDir, "dark-1440x900.png");
    writeFileSync(lightPng, TINY_PNG);
    writeFileSync(darkPng, TINY_PNG);
    writeFileSync(
      path.join(verifyDir, "report.json"),
      JSON.stringify({
        status: "verified",
        engine: "cdp",
        url: "http://127.0.0.1:4173/index.html",
        passed: true,
        checks: [
          {
            name: "light-1440x900",
            mode: "light",
            viewport: { width: 1440, height: 900 },
            screenshot: lightPng,
            passed: true,
            inspector: { score: 96, grade: "aligned", errorCount: 0, warningCount: 1 },
          },
          {
            name: "dark-1440x900",
            mode: "dark",
            viewport: { width: 1440, height: 900 },
            screenshot: darkPng,
            passed: true,
            inspector: { score: 92, grade: "aligned", errorCount: 0, warningCount: 2 },
          },
        ],
      }),
      "utf8"
    );

    const verifyCompareOut = path.join(dir, "verify-compare.html");
    const verifyCompare = await buildComparePage({
      inputs: [verifyDir],
      output: verifyCompareOut,
    });
    expect(verifyCompare.candidates).toBe(2);
    expect(existsSync(verifyCompareOut)).toBe(true);
    const verifyCompareHtml = readFileSync(verifyCompareOut, "utf8");
    expect(verifyCompareHtml).toContain('"score":96');
    expect(verifyCompareHtml).toContain('"score":92');
  });

  it("blocks symlink escapes outside candidate root while allowing legitimate '..'-prefixed filenames", () => {
    const outerDir = makeTempDir("tone-cmp-outer-");
    const secretFile = path.join(outerDir, "secret.png");
    writeFileSync(secretFile, TINY_PNG);

    const candDir = makeTempDir("tone-cmp-cand-");
    const escapeLink = path.join(candDir, "leak.png");
    symlinkSync(secretFile, escapeLink);

    const leakHtml = '<!doctype html><html><body><img src="./leak.png"></body></html>';
    expect(() => inlineHtmlAssets(leakHtml, candDir, new Map<string, number>(), false)).toThrow(
      /escapes candidate root/i
    );

    const dotDotAsset = path.join(candDir, "..dot-ok.png");
    writeFileSync(dotDotAsset, TINY_PNG);
    const validHtml = '<!doctype html><html><body><img src="./..dot-ok.png"></body></html>';
    const used = new Map<string, number>();
    const out = inlineHtmlAssets(validHtml, candDir, used, false);
    expect(out).toContain("data:image/png;base64,");
    expect(used.get(path.resolve(dotDotAsset))).toBe(TINY_PNG.byteLength);
  });

  it("blocks manifest.json and report.json traversal / absolute path escape outside root and wraps malformed directory manifest JSON", async () => {
    const outerDir = makeTempDir("tone-cmp-sec-outer-");
    const secretHtml = path.join(outerDir, "secret.html");
    const secretPng = path.join(outerDir, "secret.png");
    writeFileSync(secretHtml, "<!doctype html><html><body>TOP_SECRET</body></html>", "utf8");
    writeFileSync(secretPng, TINY_PNG);

    const candDir = makeTempDir("tone-cmp-sec-cand-");
    const relEscape = path.relative(candDir, secretHtml);
    const escapeLink = path.join(candDir, "sym.html");
    symlinkSync(secretHtml, escapeLink);

    const manifestPath = path.join(candDir, "manifest.json");
    writeFileSync(
      manifestPath,
      JSON.stringify({
        schemaVersion: 1,
        candidates: [
          { id: "rel-esc", kind: "html", source: relEscape },
          { id: "abs-esc", kind: "html", source: secretHtml },
          { id: "sym-esc", kind: "html", source: "./sym.html" },
        ],
      }),
      "utf8"
    );

    let caught: unknown;
    try {
      await buildComparePage({ inputs: [manifestPath], output: path.join(candDir, "out.html") });
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(CompareManifestError);
    const problems = (caught as CompareManifestError).problems;
    expect(problems.length).toBe(3);
    for (const msg of problems) {
      expect(msg).toMatch(/escapes candidate root/i);
    }

    // Verify-dir report.json pointing outside verifyDir must not embed the external file
    const verifyDir = makeTempDir("tone-cmp-sec-verify-");
    writeFileSync(
      path.join(verifyDir, "report.json"),
      JSON.stringify({
        status: "verified",
        checks: [
          {
            name: "escaped",
            mode: "light",
            viewport: { width: 1440, height: 900 },
            screenshot: secretPng,
            passed: true,
          },
        ],
      }),
      "utf8"
    );
    await expect(
      buildComparePage({ inputs: [verifyDir], output: path.join(verifyDir, "out.html") })
    ).rejects.toThrow(/No HTML or image candidates found/i);

    // Malformed manifest.json inside directory throws wrapped error message
    const badDir = makeTempDir("tone-cmp-sec-badjson-");
    writeFileSync(path.join(badDir, "manifest.json"), "{ invalid json", "utf8");
    await expect(
      buildComparePage({ inputs: [badDir], output: path.join(badDir, "out.html") })
    ).rejects.toThrow(/Invalid JSON in manifest/i);
  });
});
