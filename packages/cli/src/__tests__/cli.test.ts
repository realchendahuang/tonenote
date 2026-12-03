import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { DEFAULT_ORIGIN, runCli } from "../cli.mjs";

const MOCK_SYSTEMS = [
  {
    id: "TN-BRAND-001",
    slug: "claude",
    name: { en: "Claude", zh: "Claude 暖陶编辑风" },
    tagline: {
      en: "Warm literary calm with terracotta restraint.",
      zh: "温润书卷气与赤陶克制美学。",
    },
    kind: "brand",
    category: "ai-editorial",
    defaultMode: "light",
    supportsModes: ["light", "dark"],
    swatches: [
      { label: "Warm Paper", hex: "#faf9f5" },
      { label: "Terracotta Clay", hex: "#d97757" },
    ],
    signatureTraits: {
      en: ["Warm alabaster paper surface", "Editorial serif headings"],
      zh: ["温润米白纸张底色", "编辑衬线标题"],
    },
    scenes: [
      {
        id: "primitives",
        file: "primitives.tsx",
        title: { en: "Primitives", zh: "基础原语" },
      },
      {
        id: "landing",
        file: "examples/landing.tsx",
        title: { en: "Landing", zh: "着陆页" },
      },
    ],
  },
  {
    id: "TN-BRAND-005",
    slug: "linear",
    name: { en: "Linear", zh: "Linear 极暗精准" },
    tagline: {
      en: "Ultra-crisp dark-first issue workspace with subtle violet precision.",
      zh: "极致暗色精密工程界面与微紫交互克制。",
    },
    kind: "brand",
    category: "developer-tool",
    defaultMode: "dark",
    supportsModes: ["light", "dark"],
    swatches: [
      { label: "Obsidian", hex: "#08090a" },
      { label: "Indigo Pulse", hex: "#5e6ad2" },
    ],
    signatureTraits: {
      en: ["1px luminous hairlines", "Keyboard-first speed"],
      zh: ["1px 极细高光线", "键盘优先交互"],
    },
    scenes: [
      {
        id: "primitives",
        file: "primitives.tsx",
        title: { en: "Primitives", zh: "基础原语" },
      },
    ],
  },
  {
    id: "TN-BRAND-111",
    slug: "tone",
    name: { en: "Tone UI", zh: "Tone UI" },
    tagline: {
      en: "Pure-white neutral design system with motion/react physics springs.",
      zh: "纯白极简中性基底 × motion/react 丝滑物理弹簧内核。",
    },
    kind: "brand",
    category: "productivity-workspace",
    defaultMode: "light",
    supportsModes: ["light", "dark"],
    swatches: [
      { label: "Pure White Canvas", hex: "#ffffff" },
      { label: "Obsidian Ink", hex: "#09090b" },
    ],
    signatureTraits: {
      en: ["Pure #FFFFFF light canvas", "Inverted monochrome primary CTAs"],
      zh: ["纯白 #FFFFFF 画布", "黑白反相主控"],
    },
    scenes: [
      {
        id: "primitives",
        file: "primitives.tsx",
        title: { en: "Components", zh: "组件库" },
      },
    ],
  },
  {
    id: "TN-THEME-041",
    slug: "synthwave-outrun",
    name: { en: "Synthwave Outrun", zh: "合成波霓虹公路" },
    tagline: {
      en: "Chrome sunset grids and magenta-cyan CRT luminescence.",
      zh: "复古霓虹落日网格与赛博荧光。",
    },
    kind: "theme",
    category: "style-theme",
    defaultMode: "dark",
    supportsModes: ["light", "dark"],
    swatches: [{ label: "Neon Magenta", hex: "#ff2a85" }],
    signatureTraits: {
      en: ["Perspective horizon grid"],
      zh: ["透视地平线网格"],
    },
    scenes: [],
  },
];

function createMockFetch() {
  const calls: string[] = [];

  const mockFetch: typeof globalThis.fetch = async (input) => {
    const urlStr =
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(urlStr);
    const url = new URL(urlStr);

    if (url.pathname === "/api/systems" || url.pathname === "/api/systems.json") {
      const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
      const kind = (url.searchParams.get("kind") ?? "").trim().toLowerCase();
      const category = (url.searchParams.get("category") ?? "").trim().toLowerCase();
      const mode = (url.searchParams.get("mode") ?? "").trim().toLowerCase();

      const filtered = MOCK_SYSTEMS.filter((s) => {
        if (kind && kind !== "all" && s.kind !== kind) return false;
        if (category && category !== "all" && s.category !== category) return false;
        if (mode && mode !== "all" && !s.supportsModes.includes(mode)) return false;
        if (q) {
          const hay = `${s.slug} ${s.name.en} ${s.tagline.en} ${s.category}`.toLowerCase();
          if (!q.split(/\s+/).every((tok) => hay.includes(tok))) return false;
        }
        return true;
      });

      return new Response(JSON.stringify({ total: filtered.length, systems: filtered }), {
        status: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      });
    }

    const packMatch = url.pathname.match(/^\/packs\/([^/]+)\/([^/]+)$/);
    if (packMatch) {
      const [, slug, filename] = packMatch;
      const system = MOCK_SYSTEMS.find((s) => s.slug === slug);
      if (!system) {
        return new Response(JSON.stringify({ error: "System pack not found" }), {
          status: 404,
          statusText: "Not Found",
          headers: { "Content-Type": "application/json; charset=utf-8" },
        });
      }

      const cjk = url.searchParams.get("cjk") === "1";
      const cjkTag = cjk ? "\n/* CJK=1 */" : "";

      const files: Record<string, { body: string; type: string }> = {
        "pack.json": {
          body: `${JSON.stringify(system, null, 2)}\n`,
          type: "application/json; charset=utf-8",
        },
        "SKILL.md": {
          body: `# ${system.name.en} SKILL${cjk ? " (CJK)" : ""}\n`,
          type: "text/markdown; charset=utf-8",
        },
        "DESIGN.md": {
          body: `# ${system.name.en} DESIGN${cjk ? " (CJK)" : ""}\n`,
          type: "text/markdown; charset=utf-8",
        },
        "tokens.css": {
          body: `:root { --${slug}-bg: #ffffff; }${cjkTag}\n`,
          type: "text/css; charset=utf-8",
        },
        "tailwind-v4.css": {
          body: `@theme { --color-brand-bg: #ffffff; }${cjkTag}\n`,
          type: "text/css; charset=utf-8",
        },
        "shadcn-theme.css": {
          body: `:root { --background: #ffffff; }\n.dark { --background: #111111; }${cjkTag}\n`,
          type: "text/css; charset=utf-8",
        },
        "tokens.json": {
          body: JSON.stringify({
            $schema: "https://www.designtokens.org/tr/2025.10/format/",
            slug,
          }),
          type: "application/json; charset=utf-8",
        },
        "figma-variables.json": {
          body: JSON.stringify({
            $extensions: { "com.figma": { collectionName: system.name.en } },
          }),
          type: "application/json; charset=utf-8",
        },
        "primitives.tsx": {
          body: `export function ${slug.replace(/-/g, "_")}Button() { return null; }\n`,
          type: "text/plain; charset=utf-8",
        },
        ...(slug === "tone"
          ? {
              "extensions.tsx": {
                body: `export function ToneThemeKnobs() { return null; }\n`,
                type: "text/plain; charset=utf-8",
              },
            }
          : {}),
      };

      const file = files[filename];
      if (!file) {
        return new Response("Pack file not found", { status: 404, statusText: "Not Found" });
      }
      return new Response(file.body, {
        status: 200,
        headers: { "Content-Type": file.type },
      });
    }

    return new Response("Not Found", { status: 404, statusText: "Not Found" });
  };

  return { mockFetch, calls };
}

async function execCli(
  argv: string[],
  options: { fetch?: typeof globalThis.fetch; cwd?: string } = {}
) {
  let stdout = "";
  let stderr = "";
  const code = await runCli(argv, {
    fetch: options.fetch,
    cwd: options.cwd,
    stdout: (chunk) => {
      stdout += chunk;
    },
    stderr: (chunk) => {
      stderr += chunk;
    },
    version: "0.1.0",
  });
  return { code, stdout, stderr };
}

describe("@tonenote/cli", () => {
  const tempDirs: string[] = [];

  async function makeTempDir(): Promise<string> {
    const dir = await mkdtemp(path.join(tmpdir(), "tonenote-cli-test-"));
    tempDirs.push(dir);
    return dir;
  }

  afterEach(async () => {
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  it("prints help and version cleanly", async () => {
    const { mockFetch } = createMockFetch();

    const helpRes = await execCli(["--help"], { fetch: mockFetch });
    expect(helpRes.code).toBe(0);
    expect(helpRes.stderr).toBe("");
    expect(helpRes.stdout).toContain("ToneNote CLI (@tonenote/cli v0.1.0)");
    expect(helpRes.stdout).toContain("pull <slug>");
    expect(helpRes.stdout).toContain(DEFAULT_ORIGIN);

    const subHelpRes = await execCli(["pull", "--help"], { fetch: mockFetch });
    expect(subHelpRes.code).toBe(0);
    expect(subHelpRes.stdout).toContain("Usage: tonenote pull <slug>");
    expect(subHelpRes.stdout).toContain("--cjk");
    expect(subHelpRes.stdout).toContain("--format");

    const versionRes = await execCli(["--version"], { fetch: mockFetch });
    expect(versionRes.code).toBe(0);
    expect(versionRes.stdout.trim()).toBe("@tonenote/cli v0.1.0");

    const emptyRes = await execCli([], { fetch: mockFetch });
    expect(emptyRes.code).toBe(0);
    expect(emptyRes.stdout).toContain("Usage:");
  });

  it("lists design systems with kind (brand|theme), category, custom origin, and --json", async () => {
    const { mockFetch, calls } = createMockFetch();

    const tableRes = await execCli(
      [
        "list",
        "--kind",
        "brand",
        "--category",
        "developer-tool",
        "--origin",
        "http://localhost:5173/",
      ],
      { fetch: mockFetch }
    );
    expect(tableRes.code).toBe(0);
    expect(tableRes.stderr).toBe("");
    expect(calls[0]).toBe("http://localhost:5173/api/systems?kind=brand&category=developer-tool");
    expect(tableRes.stdout).toContain("linear");
    expect(tableRes.stdout).toContain("developer-tool");
    expect(tableRes.stdout).not.toContain("claude");

    const jsonRes = await execCli(["list", "--kind=theme", "--json"], { fetch: mockFetch });
    expect(jsonRes.code).toBe(0);
    const parsed = JSON.parse(jsonRes.stdout) as {
      total: number;
      systems: Array<{ slug: string; kind: string }>;
    };
    expect(parsed.total).toBe(1);
    expect(parsed.systems[0].slug).toBe("synthwave-outrun");
    expect(parsed.systems[0].kind).toBe("theme");

    const legacyKindRes = await execCli(["list", "--kind=movement"], { fetch: mockFetch });
    expect(legacyKindRes.code).toBe(1);
    expect(legacyKindRes.stderr).toContain("brand, theme, all");
  });

  it("searches design systems by multi-word query and supports --json", async () => {
    const { mockFetch, calls } = createMockFetch();

    const searchRes = await execCli(["search", "warm", "terracotta"], { fetch: mockFetch });
    expect(searchRes.code).toBe(0);
    expect(calls[0]).toBe(`${DEFAULT_ORIGIN}/api/systems?q=warm+terracotta`);
    expect(searchRes.stdout).toContain("claude");
    expect(searchRes.stdout).toContain("tonenote pull claude");

    const jsonRes = await execCli(["search", "chrome", "--json"], { fetch: mockFetch });
    expect(jsonRes.code).toBe(0);
    const parsed = JSON.parse(jsonRes.stdout) as {
      total: number;
      systems: Array<{ slug: string }>;
    };
    expect(parsed.total).toBe(1);
    expect(parsed.systems[0].slug).toBe("synthwave-outrun");

    const missingQuery = await execCli(["search"], { fetch: mockFetch });
    expect(missingQuery.code).toBe(1);
    expect(missingQuery.stderr).toContain("Missing search query");
  });

  it("shows system info from pack.json in human and JSON modes and rejects invalid or missing slugs", async () => {
    const { mockFetch, calls } = createMockFetch();

    const infoRes = await execCli(["info", "claude"], { fetch: mockFetch });
    expect(infoRes.code).toBe(0);
    expect(calls[0]).toBe(`${DEFAULT_ORIGIN}/packs/claude/pack.json`);
    expect(infoRes.stdout).toContain("Claude");
    expect(infoRes.stdout).toContain("#d97757");
    expect(infoRes.stdout).toContain("/packs/claude/pack.json");
    expect(infoRes.stdout).toContain("/packs/claude/tailwind-v4.css");
    expect(infoRes.stdout).toContain("/packs/claude/shadcn-theme.css");
    expect(infoRes.stdout).toContain("tonenote pull claude --cjk");

    const infoJsonRes = await execCli(["info", "linear", "--json"], { fetch: mockFetch });
    expect(infoJsonRes.code).toBe(0);
    const manifest = JSON.parse(infoJsonRes.stdout) as { slug: string; defaultMode: string };
    expect(manifest.slug).toBe("linear");
    expect(manifest.defaultMode).toBe("dark");

    const missingRes = await execCli(["info", "does-not-exist"], { fetch: mockFetch });
    expect(missingRes.code).toBe(1);
    expect(missingRes.stderr).toContain("HTTP 404");

    const beforeCount = calls.length;
    const traversalRes = await execCli(["info", "../etc/passwd"], { fetch: mockFetch });
    expect(traversalRes.code).toBe(1);
    expect(traversalRes.stderr).toContain("Invalid slug");
    expect(calls.length).toBe(beforeCount);
  });

  it("pulls full default pack atomically to .tonenote/<slug> with pack.json", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, calls } = createMockFetch();

    const res = await execCli(["pull", "claude"], { fetch: mockFetch, cwd });
    expect(res.code).toBe(0);
    expect(res.stderr).toBe("");

    const outDir = path.join(cwd, ".tonenote", "claude");
    const writtenFiles = (await readdir(outDir)).sort();
    expect(writtenFiles).toEqual([
      "DESIGN.md",
      "SKILL.md",
      "figma-variables.json",
      "pack.json",
      "primitives.tsx",
      "shadcn-theme.css",
      "tailwind-v4.css",
      "tokens.css",
      "tokens.json",
    ]);

    expect(calls.every((u) => !u.includes("?cjk=1"))).toBe(true);
    expect(await readFile(path.join(outDir, "primitives.tsx"), "utf8")).toContain("claudeButton");
    expect(await readFile(path.join(outDir, "tailwind-v4.css"), "utf8")).toContain("@theme {");
    expect(await readFile(path.join(outDir, "shadcn-theme.css"), "utf8")).toContain(
      "--background:"
    );
    expect(res.stdout).toContain('Pulled ToneNote pack "claude"');
    expect(res.stdout).toContain("AI Agent Next-Step Prompt:");
    expect(res.stdout).toContain(".tonenote/claude/SKILL.md");
  });

  it("pulls optional extensions.tsx silently when present alongside primitives.tsx", async () => {
    const cwd = await makeTempDir();
    const { mockFetch } = createMockFetch();

    const res = await execCli(["pull", "tone", "--cjk"], { fetch: mockFetch, cwd });
    expect(res.code).toBe(0);
    expect(res.stderr).toBe("");

    const outDir = path.join(cwd, ".tonenote", "tone");
    const writtenFiles = (await readdir(outDir)).sort();
    expect(writtenFiles).toEqual([
      "DESIGN.md",
      "SKILL.md",
      "extensions.tsx",
      "figma-variables.json",
      "pack.json",
      "primitives.tsx",
      "shadcn-theme.css",
      "tailwind-v4.css",
      "tokens.css",
      "tokens.json",
    ]);
    expect(await readFile(path.join(outDir, "extensions.tsx"), "utf8")).toContain("ToneThemeKnobs");
  });

  it("appends ?cjk=1 only to .md and .css files when --cjk is passed", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, calls } = createMockFetch();

    const res = await execCli(
      [
        "pull",
        "claude",
        "--cjk",
        "--dir",
        "design/claude-cjk",
        "--origin",
        "http://127.0.0.1:8787",
      ],
      { fetch: mockFetch, cwd }
    );
    expect(res.code).toBe(0);

    const sortedCalls = [...calls].sort();
    expect(sortedCalls).toEqual([
      "http://127.0.0.1:8787/packs/claude/DESIGN.md?cjk=1",
      "http://127.0.0.1:8787/packs/claude/SKILL.md?cjk=1",
      "http://127.0.0.1:8787/packs/claude/extensions.tsx",
      "http://127.0.0.1:8787/packs/claude/figma-variables.json",
      "http://127.0.0.1:8787/packs/claude/pack.json",
      "http://127.0.0.1:8787/packs/claude/primitives.tsx",
      "http://127.0.0.1:8787/packs/claude/shadcn-theme.css?cjk=1",
      "http://127.0.0.1:8787/packs/claude/tailwind-v4.css?cjk=1",
      "http://127.0.0.1:8787/packs/claude/tokens.css?cjk=1",
      "http://127.0.0.1:8787/packs/claude/tokens.json",
    ]);

    const outDir = path.join(cwd, "design", "claude-cjk");
    expect(await readFile(path.join(outDir, "SKILL.md"), "utf8")).toContain("(CJK)");
    expect(await readFile(path.join(outDir, "tailwind-v4.css"), "utf8")).toContain("/* CJK=1 */");
    expect(await readFile(path.join(outDir, "shadcn-theme.css"), "utf8")).toContain("/* CJK=1 */");
  });

  it("supports all pull --format presets: core, tailwind, shadcn, dtcg, and figma", async () => {
    const cwd = await makeTempDir();

    const cases: Array<{ format: string; cjk: boolean; expectedFiles: string[] }> = [
      {
        format: "core",
        cjk: false,
        expectedFiles: ["DESIGN.md", "SKILL.md", "pack.json", "tokens.css"],
      },
      {
        format: "tailwind",
        cjk: true,
        expectedFiles: ["tailwind-v4.css"],
      },
      {
        format: "shadcn",
        cjk: true,
        expectedFiles: ["shadcn-theme.css"],
      },
      {
        format: "dtcg",
        cjk: true,
        expectedFiles: ["tokens.json"],
      },
      {
        format: "figma",
        cjk: false,
        expectedFiles: ["figma-variables.json"],
      },
    ];

    for (const tc of cases) {
      const { mockFetch, calls } = createMockFetch();
      const target = `out-${tc.format}`;
      const argv = ["pull", "linear", "--format", tc.format, "--dir", target];
      if (tc.cjk) argv.push("--cjk");

      const res = await execCli(argv, { fetch: mockFetch, cwd });
      expect(res.code).toBe(0);
      const files = (await readdir(path.join(cwd, target))).sort();
      expect(files).toEqual(tc.expectedFiles);

      if (tc.format === "tailwind" || tc.format === "shadcn") {
        expect(calls[0]).toContain("?cjk=1");
      } else if (tc.format === "dtcg") {
        expect(calls[0]).not.toContain("?cjk=1");
      }
    }
  });

  it("refuses to overwrite non-empty directory unless --force is passed", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, calls } = createMockFetch();
    const targetDir = path.join(cwd, "existing-pack");
    await mkdir(targetDir, { recursive: true });
    await writeFile(path.join(targetDir, "SKILL.md"), "existing custom content", "utf8");

    const blocked = await execCli(["pull", "claude", "--dir", "existing-pack"], {
      fetch: mockFetch,
      cwd,
    });
    expect(blocked.code).toBe(1);
    expect(blocked.stderr).toContain("Refusing to overwrite non-empty directory");
    expect(blocked.stderr).toContain("--force");
    expect(calls.length).toBe(0);
    expect(await readFile(path.join(targetDir, "SKILL.md"), "utf8")).toBe(
      "existing custom content"
    );

    const forced = await execCli(
      ["pull", "claude", "--dir", "existing-pack", "--format", "core", "--force"],
      { fetch: mockFetch, cwd }
    );
    expect(forced.code).toBe(0);
    expect(await readFile(path.join(targetDir, "SKILL.md"), "utf8")).toContain("# Claude SKILL");

    const emptyDir = path.join(cwd, "empty-pack");
    await mkdir(emptyDir, { recursive: true });
    const emptyPull = await execCli(
      ["pull", "claude", "--dir", "empty-pack", "--format", "tailwind"],
      { fetch: mockFetch, cwd }
    );
    expect(emptyPull.code).toBe(0);
    expect(existsSync(path.join(emptyDir, "tailwind-v4.css"))).toBe(true);
  });

  it("returns non-zero exit code on HTTP 404, invalid format, unknown command, and network failure without creating target dir", async () => {
    const cwd = await makeTempDir();
    const { mockFetch } = createMockFetch();

    const notFound = await execCli(["pull", "unknown-system", "--dir", "should-not-exist"], {
      fetch: mockFetch,
      cwd,
    });
    expect(notFound.code).toBe(1);
    expect(notFound.stderr).toContain("HTTP 404");
    expect(existsSync(path.join(cwd, "should-not-exist"))).toBe(false);

    const badFormat = await execCli(["pull", "claude", "--format", "xml"], {
      fetch: mockFetch,
      cwd,
    });
    expect(badFormat.code).toBe(1);
    expect(badFormat.stderr).toContain('Invalid --format "xml"');

    const badCmd = await execCli(["deploy", "claude"], { fetch: mockFetch, cwd });
    expect(badCmd.code).toBe(1);
    expect(badCmd.stderr).toContain('Unknown command "deploy"');

    const failingFetch: typeof globalThis.fetch = async () => {
      throw new Error("ECONNREFUSED");
    };
    const netErr = await execCli(["pull", "claude", "--dir", "net-err-dir"], {
      fetch: failingFetch,
      cwd,
    });
    expect(netErr.code).toBe(1);
    expect(netErr.stderr).toContain("ECONNREFUSED");
    expect(existsSync(path.join(cwd, "net-err-dir"))).toBe(false);
  });
});
