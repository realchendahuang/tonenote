import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  DEFAULT_ORIGIN,
  detectHostFramework,
  LOCKFILE_NAME,
  MARKER_BEGIN,
  MARKER_END,
  runCli,
  upsertMarkerBlock,
  type ToneNoteLockfile,
} from "../cli.mjs";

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
      {
        id: "workspace",
        file: "examples/workspace.tsx",
        title: { en: "Workspace", zh: "工作台" },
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
      en: "v11.0 precision-craft Liquid Glass cross-platform design system.",
      zh: "v11.0 精密工艺全端液态玻璃设计体系。",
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
      en: ["Pure #FFFFFF light canvas", "Zero-config Liquid Glass chrome"],
      zh: ["纯白 #FFFFFF 画布", "零配置液态玻璃浮层"],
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
    cluster: "gaming-scifi",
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

interface MockFetchConfig {
  contentHash?: string;
  emitEtag?: boolean;
  toneNativeFallbackOnly?: boolean;
  customPackJsonBySlug?: Record<string, unknown>;
}

function createMockFetch(config: MockFetchConfig = {}) {
  const calls: string[] = [];
  const state = {
    contentHash: config.contentHash ?? "abc12345",
    emitEtag: config.emitEtag ?? true,
    toneNativeFallbackOnly: config.toneNativeFallbackOnly ?? false,
  };

  const makeHeaders = (contentType: string, variant: string) => {
    const headers: Record<string, string> = { "Content-Type": contentType };
    if (state.emitEtag && state.contentHash) {
      headers.ETag = `"tn-${state.contentHash}-${variant}"`;
    }
    return headers;
  };

  const mockFetch: typeof globalThis.fetch = async (input) => {
    const urlStr =
      typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    calls.push(urlStr);
    const url = new URL(urlStr);

    if (url.pathname === "/api/systems" || url.pathname === "/api/systems.json") {
      const q = (url.searchParams.get("q") ?? "").trim().toLowerCase();
      const kind = (url.searchParams.get("kind") ?? "").trim().toLowerCase();
      const category = (url.searchParams.get("category") ?? "").trim().toLowerCase();
      const cluster = (url.searchParams.get("cluster") ?? "").trim().toLowerCase();
      const mode = (url.searchParams.get("mode") ?? "").trim().toLowerCase();

      const filtered = MOCK_SYSTEMS.filter((s) => {
        if (kind && kind !== "all" && s.kind !== kind) return false;
        if (category && category !== "all" && s.category !== category) return false;
        if (cluster && cluster !== "all" && s.cluster !== cluster) return false;
        if (mode && mode !== "all" && !s.supportsModes.includes(mode)) return false;
        if (q) {
          const hay =
            `${s.slug} ${s.name.en} ${s.tagline.en} ${s.category} ${s.cluster ?? ""}`.toLowerCase();
          if (!q.split(/\s+/).every((tok) => hay.includes(tok))) return false;
        }
        return true;
      });

      return new Response(
        JSON.stringify({
          contentHash: state.contentHash,
          total: filtered.length,
          systems: filtered,
        }),
        {
          status: 200,
          headers: makeHeaders("application/json; charset=utf-8", "systems"),
        }
      );
    }

    // Legacy /r/tone/native/* fallback endpoint
    const toneLegacyNative = url.pathname.match(/^\/r\/tone\/native\/([^/]+)$/);
    if (toneLegacyNative) {
      const [, nativeFile] = toneLegacyNative;
      const legacyFiles: Record<string, string> = {
        "ToneTokens.swift": `// Legacy fallback ToneTokens.swift (${state.contentHash})\npublic enum ToneTokens {}\n`,
        "ToneTheme.kt": `// Legacy fallback ToneTheme.kt (${state.contentHash})\nobject ToneTheme\n`,
        "tone.wxss": `/* Legacy fallback tone.wxss (${state.contentHash}) */\npage { --tone-bg: #ffffff; }\n`,
      };
      const body = legacyFiles[nativeFile];
      if (!body) {
        return new Response("Not Found", { status: 404, statusText: "Not Found" });
      }
      return new Response(body, {
        status: 200,
        headers: makeHeaders("text/plain; charset=utf-8", `r-tone-${nativeFile}`),
      });
    }

    // Universal /packs/:slug/native/:file endpoint
    const nativeMatch = url.pathname.match(/^\/packs\/([^/]+)\/native\/([^/]+)$/);
    if (nativeMatch) {
      const [, slug, nativeFile] = nativeMatch;
      const system = MOCK_SYSTEMS.find((s) => s.slug === slug);
      if (!system) {
        return new Response("System pack not found", { status: 404, statusText: "Not Found" });
      }
      if (slug === "tone" && state.toneNativeFallbackOnly) {
        return new Response("Not Found", { status: 404, statusText: "Not Found" });
      }
      const nativeBodies: Record<string, string> = {
        "Tokens.swift": `// SwiftUI tokens for ${slug} (${state.contentHash})\npublic enum ${slug.replace(/-/g, "_")}Tokens {}\n`,
        "Theme.kt": `// Compose theme for ${slug} (${state.contentHash})\nobject ${slug.replace(/-/g, "_")}Theme\n`,
        "tokens.wxss": `/* WXSS tokens for ${slug} (${state.contentHash}) */\npage { --${slug}-bg: #ffffff; }\n`,
      };
      const body = nativeBodies[nativeFile];
      if (!body) {
        return new Response("Native file not found", { status: 404, statusText: "Not Found" });
      }
      return new Response(body, {
        status: 200,
        headers: makeHeaders("text/plain; charset=utf-8", `${slug}-native-${nativeFile}`),
      });
    }

    // Scene examples /packs/:slug/examples/:scene
    const exampleMatch = url.pathname.match(/^\/packs\/([^/]+)\/examples\/([^/]+)$/);
    if (exampleMatch) {
      const [, slug, file] = exampleMatch;
      const system = MOCK_SYSTEMS.find((s) => s.slug === slug);
      if (!system) {
        return new Response("System pack not found", { status: 404, statusText: "Not Found" });
      }
      const scene = system.scenes.find((s) => s.file === `examples/${file}`);
      if (!scene) {
        return new Response("Scene not found", { status: 404, statusText: "Not Found" });
      }
      return new Response(
        `export function ${slug.replace(/-/g, "_")}_${scene.id.replace(/-/g, "_")}() { return "${state.contentHash}"; }\n`,
        {
          status: 200,
          headers: makeHeaders("text/plain; charset=utf-8", `${slug}-ex-${scene.id}`),
        }
      );
    }

    // Top-level pack files /packs/:slug/:filename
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
      const packPayload = config.customPackJsonBySlug?.[slug] ?? system;

      const files: Record<string, { body: string; type: string }> = {
        "pack.json": {
          body: `${JSON.stringify(packPayload, null, 2)}\n`,
          type: "application/json; charset=utf-8",
        },
        "SKILL.md": {
          body: `# ${system.name.en} SKILL${cjk ? " (CJK)" : ""} [${state.contentHash}]\n`,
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
        headers: makeHeaders(file.type, `${slug}-${filename}`),
      });
    }

    return new Response("Not Found", { status: 404, statusText: "Not Found" });
  };

  return { mockFetch, calls, state };
}

async function execCli(
  argv: string[],
  options: {
    fetch?: typeof globalThis.fetch;
    cwd?: string;
    homeDir?: string;
    cacheDir?: string;
  } = {}
) {
  let stdout = "";
  let stderr = "";
  const code = await runCli(argv, {
    fetch: options.fetch,
    cwd: options.cwd,
    homeDir: options.homeDir,
    cacheDir: options.cacheDir,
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

  it("prints help and version cleanly for root and all subcommands", async () => {
    const { mockFetch } = createMockFetch();

    const helpRes = await execCli(["--help"], { fetch: mockFetch });
    expect(helpRes.code).toBe(0);
    expect(helpRes.stderr).toBe("");
    expect(helpRes.stdout).toContain("ToneNote CLI (@tonenote/cli v0.1.0)");
    expect(helpRes.stdout).toContain("pull <slug>");
    expect(helpRes.stdout).toContain("init <slug>");
    expect(helpRes.stdout).toContain("status [slug]");
    expect(helpRes.stdout).toContain("update [slug]");
    expect(helpRes.stdout).toContain("tone.mjs");
    expect(helpRes.stdout).toContain(DEFAULT_ORIGIN);

    for (const cmd of ["list", "search", "info", "pull", "init", "status", "update"]) {
      const subHelpRes = await execCli([cmd, "--help"], { fetch: mockFetch });
      expect(subHelpRes.code).toBe(0);
      expect(subHelpRes.stdout).toContain(`Usage: tonenote ${cmd}`);
    }

    const pullHelp = await execCli(["pull", "--help"], { fetch: mockFetch });
    expect(pullHelp.stdout).toContain("--scenes");
    expect(pullHelp.stdout).toContain("swiftui");
    expect(pullHelp.stdout).toContain("native");

    const versionRes = await execCli(["--version"], { fetch: mockFetch });
    expect(versionRes.code).toBe(0);
    expect(versionRes.stdout.trim()).toBe("@tonenote/cli v0.1.0");

    const emptyRes = await execCli([], { fetch: mockFetch });
    expect(emptyRes.code).toBe(0);
    expect(emptyRes.stdout).toContain("Usage:");
  });

  it("lists and searches design systems with kind, category, cluster, custom origin, and --json", async () => {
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

    const clusterListRes = await execCli(["list", "--kind=theme", "--cluster", "gaming-scifi"], {
      fetch: mockFetch,
    });
    expect(clusterListRes.code).toBe(0);
    expect(calls[1]).toBe(`${DEFAULT_ORIGIN}/api/systems?kind=theme&cluster=gaming-scifi`);
    expect(clusterListRes.stdout).toContain("CLUSTER");
    expect(clusterListRes.stdout).toContain("gaming-scifi");
    expect(clusterListRes.stdout).toContain("synthwave-outrun");

    const clusterSearchRes = await execCli(["search", "chrome", "--cluster=gaming-scifi"], {
      fetch: mockFetch,
    });
    expect(clusterSearchRes.code).toBe(0);
    expect(calls[2]).toBe(`${DEFAULT_ORIGIN}/api/systems?q=chrome&cluster=gaming-scifi`);
    expect(clusterSearchRes.stdout).toContain("synthwave-outrun");

    const badClusterRes = await execCli(["list", "--cluster", "vapor-invalid"], {
      fetch: mockFetch,
    });
    expect(badClusterRes.code).toBe(1);
    expect(badClusterRes.stderr).toContain('Invalid --cluster "vapor-invalid"');
    expect(badClusterRes.stderr).toContain("retro-computing");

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

  it("shows system info including cluster, shadcn Registry command, and native export endpoints", async () => {
    const { mockFetch, calls } = createMockFetch();

    const infoRes = await execCli(["info", "claude"], { fetch: mockFetch });
    expect(infoRes.code).toBe(0);
    expect(calls[0]).toBe(`${DEFAULT_ORIGIN}/packs/claude/pack.json`);
    expect(infoRes.stdout).toContain("Claude");
    expect(infoRes.stdout).toContain("#d97757");
    expect(infoRes.stdout).not.toContain("Cluster:");
    expect(infoRes.stdout).toContain(`npx shadcn@latest add ${DEFAULT_ORIGIN}/r/claude/theme.json`);
    expect(infoRes.stdout).toContain(`${DEFAULT_ORIGIN}/packs/claude/native/Tokens.swift`);
    expect(infoRes.stdout).toContain(`${DEFAULT_ORIGIN}/packs/claude/native/Theme.kt`);
    expect(infoRes.stdout).toContain(`${DEFAULT_ORIGIN}/packs/claude/native/tokens.wxss`);
    expect(infoRes.stdout).toContain("tonenote init claude");

    const themeInfoRes = await execCli(["info", "synthwave-outrun"], { fetch: mockFetch });
    expect(themeInfoRes.code).toBe(0);
    expect(themeInfoRes.stdout).toContain("Cluster:    gaming-scifi");
    expect(themeInfoRes.stdout).toContain(
      `npx shadcn@latest add ${DEFAULT_ORIGIN}/r/synthwave-outrun/theme.json`
    );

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

  it("pulls full default pack including examples/*.tsx and .tonenote-lock.json", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, calls } = createMockFetch({ contentHash: "hash001" });

    const res = await execCli(["pull", "claude"], { fetch: mockFetch, cwd });
    expect(res.code).toBe(0);
    expect(res.stderr).toBe("");

    const outDir = path.join(cwd, ".tonenote", "claude");
    const rootFiles = (await readdir(outDir)).sort();
    expect(rootFiles).toEqual([
      LOCKFILE_NAME,
      "DESIGN.md",
      "SKILL.md",
      "examples",
      "figma-variables.json",
      "pack.json",
      "primitives.tsx",
      "shadcn-theme.css",
      "tailwind-v4.css",
      "tokens.css",
      "tokens.json",
    ]);

    const exampleFiles = (await readdir(path.join(outDir, "examples"))).sort();
    expect(exampleFiles).toEqual(["landing.tsx", "workspace.tsx"]);
    expect(await readFile(path.join(outDir, "examples", "landing.tsx"), "utf8")).toContain(
      "claude_landing"
    );

    const lock = JSON.parse(
      await readFile(path.join(outDir, LOCKFILE_NAME), "utf8")
    ) as ToneNoteLockfile;
    expect(lock.schemaVersion).toBe(1);
    expect(lock.slug).toBe("claude");
    expect(lock.origin).toBe(DEFAULT_ORIGIN);
    expect(lock.contentHash).toBe("hash001");
    expect(lock.format).toBe("all");
    expect(lock.cjk).toBe(false);
    expect(lock.scenes).toBe("all");
    expect(lock.files).toContain("examples/landing.tsx");
    expect(lock.files).toContain("examples/workspace.tsx");
    expect(typeof lock.pulledAt).toBe("string");

    // ETag already carried the ToneNote hash, so no redundant /api/systems fetch was needed
    expect(calls.some((u) => u.includes("/api/systems"))).toBe(false);
    expect(calls.every((u) => !u.includes("?cjk=1"))).toBe(true);
    expect(res.stdout).toContain('Pulled ToneNote pack "claude"');
    expect(res.stdout).toContain("AI Agent Next-Step Prompt:");
  });

  it("supports --scenes none, --scenes csv, and fetches pack.json once when scenes are requested on token-only formats", async () => {
    const cwd = await makeTempDir();

    // --format all --scenes none skips examples
    const mock1 = createMockFetch();
    const resNone = await execCli(["pull", "claude", "--scenes", "none", "--dir", "no-scenes"], {
      fetch: mock1.mockFetch,
      cwd,
    });
    expect(resNone.code).toBe(0);
    expect(existsSync(path.join(cwd, "no-scenes", "examples"))).toBe(false);
    const lockNone = JSON.parse(
      await readFile(path.join(cwd, "no-scenes", LOCKFILE_NAME), "utf8")
    ) as ToneNoteLockfile;
    expect(lockNone.scenes).toBe("none");

    // --format all --scenes landing pulls only landing.tsx
    const mock2 = createMockFetch();
    const resCsv = await execCli(["pull", "claude", "--scenes", "landing", "--dir", "one-scene"], {
      fetch: mock2.mockFetch,
      cwd,
    });
    expect(resCsv.code).toBe(0);
    expect(await readdir(path.join(cwd, "one-scene", "examples"))).toEqual(["landing.tsx"]);

    // --format tailwind --scenes workspace fetches pack.json once without writing pack.json
    const mock3 = createMockFetch();
    const resTokenWithScene = await execCli(
      ["pull", "claude", "--format", "tailwind", "--scenes", "workspace", "--dir", "tw-scene"],
      { fetch: mock3.mockFetch, cwd }
    );
    expect(resTokenWithScene.code).toBe(0);
    expect(existsSync(path.join(cwd, "tw-scene", "tailwind-v4.css"))).toBe(true);
    expect(existsSync(path.join(cwd, "tw-scene", "examples", "workspace.tsx"))).toBe(true);
    expect(existsSync(path.join(cwd, "tw-scene", "pack.json"))).toBe(false);
    expect(mock3.calls.filter((u) => u.endsWith("/pack.json")).length).toBe(1);

    // Unknown scene fails cleanly without creating target dir
    const mock4 = createMockFetch();
    const badScene = await execCli(
      ["pull", "claude", "--scenes", "nonexistent", "--dir", "bad-scene"],
      { fetch: mock4.mockFetch, cwd }
    );
    expect(badScene.code).toBe(1);
    expect(badScene.stderr).toContain('Unknown scene "nonexistent"');
    expect(badScene.stderr).toContain("landing, workspace");
    expect(existsSync(path.join(cwd, "bad-scene"))).toBe(false);
  });

  it("blocks path traversal in malicious manifest scene paths without creating files", async () => {
    const cwd = await makeTempDir();
    const maliciousManifest = {
      ...MOCK_SYSTEMS[0],
      scenes: [
        { id: "primitives", file: "primitives.tsx", title: { en: "Primitives", zh: "基础原语" } },
        { id: "evil", file: "../../etc/passwd", title: { en: "Evil", zh: "恶意" } },
      ],
    };
    const { mockFetch } = createMockFetch({
      customPackJsonBySlug: { claude: maliciousManifest },
    });

    const res = await execCli(["pull", "claude", "--dir", "safe-dir"], {
      fetch: mockFetch,
      cwd,
    });
    expect(res.code).toBe(1);
    expect(res.stderr).toContain("Unsafe scene file path");
    expect(existsSync(path.join(cwd, "safe-dir"))).toBe(false);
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
      LOCKFILE_NAME,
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

  it("never appends ?cjk=1 to static pack URLs, records cjk in lockfile, and falls back to /api/systems for contentHash when ETag is absent", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, calls } = createMockFetch({
      contentHash: "fallbackhash99",
      emitEtag: false,
    });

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
      "http://127.0.0.1:8787/api/systems?q=claude",
      "http://127.0.0.1:8787/packs/claude/DESIGN.md",
      "http://127.0.0.1:8787/packs/claude/SKILL.md",
      "http://127.0.0.1:8787/packs/claude/examples/landing.tsx",
      "http://127.0.0.1:8787/packs/claude/examples/workspace.tsx",
      "http://127.0.0.1:8787/packs/claude/extensions.tsx",
      "http://127.0.0.1:8787/packs/claude/figma-variables.json",
      "http://127.0.0.1:8787/packs/claude/pack.json",
      "http://127.0.0.1:8787/packs/claude/primitives.tsx",
      "http://127.0.0.1:8787/packs/claude/shadcn-theme.css",
      "http://127.0.0.1:8787/packs/claude/tailwind-v4.css",
      "http://127.0.0.1:8787/packs/claude/tokens.css",
      "http://127.0.0.1:8787/packs/claude/tokens.json",
    ]);
    expect(sortedCalls.every((url) => !url.includes("?cjk=1"))).toBe(true);

    const outDir = path.join(cwd, "design", "claude-cjk");
    const lock = JSON.parse(
      await readFile(path.join(outDir, LOCKFILE_NAME), "utf8")
    ) as ToneNoteLockfile;
    expect(lock.cjk).toBe(true);
    expect(lock.contentHash).toBe("fallbackhash99");
  });

  it("supports all pull --format presets including swiftui, compose, wxss, native, and tone /r/tone/native fallback", async () => {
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
      {
        format: "swiftui",
        cjk: false,
        expectedFiles: ["native/Tokens.swift"],
      },
      {
        format: "compose",
        cjk: false,
        expectedFiles: ["native/Theme.kt"],
      },
      {
        format: "wxss",
        cjk: false,
        expectedFiles: ["native/tokens.wxss"],
      },
      {
        format: "native",
        cjk: false,
        expectedFiles: ["native/Theme.kt", "native/Tokens.swift", "native/tokens.wxss"],
      },
    ];

    for (const tc of cases) {
      const { mockFetch, calls } = createMockFetch();
      const target = `out-${tc.format}`;
      const argv = ["pull", "linear", "--format", tc.format, "--dir", target];
      if (tc.cjk) argv.push("--cjk");

      const res = await execCli(argv, { fetch: mockFetch, cwd });
      expect(res.code).toBe(0);
      const lock = JSON.parse(
        await readFile(path.join(cwd, target, LOCKFILE_NAME), "utf8")
      ) as ToneNoteLockfile;
      expect([...lock.files].sort()).toEqual(tc.expectedFiles);

      for (const rel of tc.expectedFiles) {
        expect(existsSync(path.join(cwd, target, rel))).toBe(true);
      }

      if (tc.format === "tailwind" || tc.format === "shadcn" || tc.format === "dtcg") {
        expect(calls[0]).not.toContain("?cjk=1");
        expect(lock.cjk).toBe(tc.cjk);
      }
    }

    // Tone UI legacy /r/tone/native/* fallback when /packs/tone/native/* returns 404
    const fallbackMock = createMockFetch({ toneNativeFallbackOnly: true });
    const toneNativeRes = await execCli(
      ["pull", "tone", "--format", "native", "--dir", "tone-native"],
      { fetch: fallbackMock.mockFetch, cwd }
    );
    expect(toneNativeRes.code).toBe(0);
    expect(fallbackMock.calls).toContain(`${DEFAULT_ORIGIN}/packs/tone/native/Tokens.swift`);
    expect(fallbackMock.calls).toContain(`${DEFAULT_ORIGIN}/r/tone/native/ToneTokens.swift`);
    expect(fallbackMock.calls).toContain(`${DEFAULT_ORIGIN}/r/tone/native/ToneTheme.kt`);
    expect(fallbackMock.calls).toContain(`${DEFAULT_ORIGIN}/r/tone/native/tone.wxss`);
    expect(
      await readFile(path.join(cwd, "tone-native", "native", "Tokens.swift"), "utf8")
    ).toContain("Legacy fallback ToneTokens.swift");
  });

  it("initializes agent integrations via `tonenote init` with auto-detect, explicit agents, and idempotent marker blocks", async () => {
    const cwd = await makeTempDir();
    const { mockFetch } = createMockFetch({ contentHash: "initv1" });

    // Pre-seed user rules in CLAUDE.md and .windsurfrules that MUST NOT be clobbered
    await writeFile(
      path.join(cwd, "CLAUDE.md"),
      "# Existing Project Rules\n\nAlways keep strict TypeScript.\n",
      "utf8"
    );
    await writeFile(
      path.join(cwd, ".windsurfrules"),
      "Never remove existing unit tests.\n",
      "utf8"
    );

    // 1) Explicit --agent all wires all 5 canonical host rule destinations without clobbering existing rules
    const initAll = await execCli(["init", "claude", "--agent", "all", "--cjk", "--json"], {
      fetch: mockFetch,
      cwd,
    });
    expect(initAll.code).toBe(0);
    const parsedAll = JSON.parse(initAll.stdout) as {
      slug: string;
      agents: Array<{ agent: string; file: string; action: string }>;
    };
    expect(parsedAll.slug).toBe("claude");
    expect(parsedAll.agents.map((a) => a.agent)).toEqual([
      "cursor",
      "claude",
      "antigravity",
      "windsurf",
      "agents",
    ]);

    const cursorFile = path.join(cwd, ".cursor", "rules", "tonenote-claude.mdc");
    const claudeFile = path.join(cwd, "CLAUDE.md");
    const agyFile = path.join(cwd, ".agents", "skills", "tonenote-claude", "SKILL.md");
    const windsurfFile = path.join(cwd, ".windsurfrules");
    const agentsFile = path.join(cwd, "AGENTS.md");

    expect(existsSync(cursorFile)).toBe(true);
    expect(existsSync(agyFile)).toBe(true);
    expect(existsSync(agentsFile)).toBe(true);
    expect(existsSync(path.join(cwd, ".tonenote", "claude", LOCKFILE_NAME))).toBe(true);
    expect(existsSync(path.join(cwd, ".tonenote", "claude", "examples", "landing.tsx"))).toBe(true);

    const claudeContent1 = await readFile(claudeFile, "utf8");
    expect(claudeContent1).toContain("# Existing Project Rules\n\nAlways keep strict TypeScript.");
    expect(claudeContent1).toContain(MARKER_BEGIN);
    expect(claudeContent1).toContain(MARKER_END);
    expect(claudeContent1).toContain(".tonenote/claude/SKILL.md");
    expect(claudeContent1).toContain("CJK typography guardrails: `enabled`");
    expect(claudeContent1).not.toContain("?cjk=1");

    const windsurfContent1 = await readFile(windsurfFile, "utf8");
    expect(windsurfContent1).toContain("Never remove existing unit tests.");
    expect(windsurfContent1).toContain(MARKER_BEGIN);

    // 2) Re-running init with same slug & options is 100% idempotent (byte-identical)
    const initAgain = await execCli(["init", "claude", "--agent", "all", "--cjk", "--json"], {
      fetch: mockFetch,
      cwd,
    });
    expect(initAgain.code).toBe(0);
    const parsedAgain = JSON.parse(initAgain.stdout) as {
      agents: Array<{ agent: string; action: string }>;
    };
    expect(parsedAgain.agents.every((a) => a.action === "unchanged")).toBe(true);
    expect(await readFile(claudeFile, "utf8")).toBe(claudeContent1);
    expect(await readFile(windsurfFile, "utf8")).toBe(windsurfContent1);

    // 3) Switching to another system updates only the marker block, preserving user content
    const initLinear = await execCli(["init", "linear", "--agent", "claude"], {
      fetch: mockFetch,
      cwd,
    });
    expect(initLinear.code).toBe(0);
    const claudeContent2 = await readFile(claudeFile, "utf8");
    expect(claudeContent2).toContain("# Existing Project Rules\n\nAlways keep strict TypeScript.");
    expect(claudeContent2).toContain(".tonenote/linear/SKILL.md");
    expect(claudeContent2).not.toContain(".tonenote/claude/SKILL.md");
    expect(claudeContent2.split(MARKER_BEGIN).length - 1).toBe(1);

    // 4) Auto-detection in a fresh workspace: empty workspace falls back to cursor,claude
    const freshCwd = await makeTempDir();
    const autoDefault = await execCli(["init", "linear", "--json"], {
      fetch: mockFetch,
      cwd: freshCwd,
    });
    expect(autoDefault.code).toBe(0);
    const parsedDefault = JSON.parse(autoDefault.stdout) as {
      agents: Array<{ agent: string }>;
    };
    expect(parsedDefault.agents.map((a) => a.agent)).toEqual(["cursor", "claude"]);

    // 5) Auto-detection picks up existing .agents/ and .windsurfrules only
    const agyCwd = await makeTempDir();
    await mkdir(path.join(agyCwd, ".agents"), { recursive: true });
    await writeFile(path.join(agyCwd, ".windsurfrules"), "User rule\n", "utf8");
    const autoDetected = await execCli(["init", "linear", "--json"], {
      fetch: mockFetch,
      cwd: agyCwd,
    });
    expect(autoDetected.code).toBe(0);
    const parsedDetected = JSON.parse(autoDetected.stdout) as {
      agents: Array<{ agent: string }>;
    };
    expect(parsedDetected.agents.map((a) => a.agent)).toEqual(["antigravity", "windsurf"]);
    expect(existsSync(path.join(agyCwd, "CLAUDE.md"))).toBe(false);
    expect(existsSync(path.join(agyCwd, ".cursor"))).toBe(false);

    // 6) Unified multi-host targets (codex / cline / roo / opencode) wire AGENTS.md with deduplication & auto-detect
    const multiHostCwd = await makeTempDir();
    await mkdir(path.join(multiHostCwd, ".codex"), { recursive: true });
    await mkdir(path.join(multiHostCwd, ".cline"), { recursive: true });
    const autoMulti = await execCli(["init", "linear", "--json"], {
      fetch: mockFetch,
      cwd: multiHostCwd,
    });
    expect(autoMulti.code).toBe(0);
    const parsedMulti = JSON.parse(autoMulti.stdout) as {
      agents: Array<{ agent: string; file: string }>;
    };
    expect(parsedMulti.agents).toEqual([
      expect.objectContaining({ agent: "agents", file: "AGENTS.md" }),
    ]);

    const explicitMulti = await execCli(
      ["init", "claude", "--agent", "codex,cline,roo,opencode", "--json"],
      { fetch: mockFetch, cwd: multiHostCwd }
    );
    expect(explicitMulti.code).toBe(0);
    const parsedExplicitMulti = JSON.parse(explicitMulti.stdout) as {
      agents: Array<{ agent: string; file: string }>;
    };
    expect(parsedExplicitMulti.agents).toEqual([
      expect.objectContaining({ agent: "codex", file: "AGENTS.md" }),
    ]);
    expect(await readFile(path.join(multiHostCwd, "AGENTS.md"), "utf8")).toContain(
      ".tonenote/claude/SKILL.md"
    );
  });

  it("upsertMarkerBlock preserves surrounding text and rejects malformed markers", () => {
    const withSurrounding =
      "Before\n\n<!-- tonenote:begin -->\nold\n<!-- tonenote:end -->\n\nAfter\n";
    const updated = upsertMarkerBlock(withSurrounding, "new content");
    expect(updated).toBe(
      "Before\n\n<!-- tonenote:begin -->\nnew content\n<!-- tonenote:end -->\n\nAfter\n"
    );

    expect(() =>
      upsertMarkerBlock("Before\n<!-- tonenote:begin -->\nunclosed", "new", {
        fileLabel: "CLAUDE.md",
      })
    ).toThrow(/Malformed ToneNote marker block/);
  });

  it("tracks packs via `status` and refreshes them via `update` preserving lockfile settings", async () => {
    const cwd = await makeTempDir();
    const { mockFetch, state } = createMockFetch({ contentHash: "v1hash" });

    // Empty workspace status
    const emptyStatus = await execCli(["status"], { fetch: mockFetch, cwd });
    expect(emptyStatus.code).toBe(0);
    expect(emptyStatus.stdout).toContain("No tracked ToneNote packs found");

    // Pull claude (cjk + single scene) and linear (native + custom origin)
    const pullClaude = await execCli(["pull", "claude", "--cjk", "--scenes", "landing"], {
      fetch: mockFetch,
      cwd,
    });
    expect(pullClaude.code).toBe(0);

    const pullLinear = await execCli(
      ["pull", "linear", "--format", "native", "--origin", "http://127.0.0.1:8787"],
      { fetch: mockFetch, cwd }
    );
    expect(pullLinear.code).toBe(0);

    // Both up-to-date
    const statusFresh = await execCli(["status", "--json"], { fetch: mockFetch, cwd });
    expect(statusFresh.code).toBe(0);
    const parsedFresh = JSON.parse(statusFresh.stdout) as {
      total: number;
      upToDate: number;
      outdated: number;
      packs: Array<{ slug: string; status: string }>;
    };
    expect(parsedFresh.total).toBe(2);
    expect(parsedFresh.upToDate).toBe(2);
    expect(parsedFresh.outdated).toBe(0);

    // Upstream contentHash advances to v2hash
    state.contentHash = "v2hash";

    const statusOutdated = await execCli(["status"], { fetch: mockFetch, cwd });
    expect(statusOutdated.code).toBe(0);
    expect(statusOutdated.stdout).toContain("2 outdated");
    expect(statusOutdated.stdout).toContain("v1hash");
    expect(statusOutdated.stdout).toContain("v2hash");
    expect(statusOutdated.stdout).toContain("tonenote update");

    // Update ONLY claude -> preserves cjk=true, scenes=landing, format=all
    const updateOne = await execCli(["update", "claude", "--json"], { fetch: mockFetch, cwd });
    expect(updateOne.code).toBe(0);
    const parsedOne = JSON.parse(updateOne.stdout) as {
      total: number;
      packs: Array<{
        slug: string;
        cjk: boolean;
        scenes: string;
        previousHash: string;
        contentHash: string;
        changed: boolean;
      }>;
    };
    expect(parsedOne.total).toBe(1);
    expect(parsedOne.packs[0].slug).toBe("claude");
    expect(parsedOne.packs[0].cjk).toBe(true);
    expect(parsedOne.packs[0].scenes).toBe("landing");
    expect(parsedOne.packs[0].previousHash).toBe("v1hash");
    expect(parsedOne.packs[0].contentHash).toBe("v2hash");
    expect(parsedOne.packs[0].changed).toBe(true);
    expect(await readFile(path.join(cwd, ".tonenote", "claude", "SKILL.md"), "utf8")).toContain(
      "[v2hash]"
    );
    expect(await readdir(path.join(cwd, ".tonenote", "claude", "examples"))).toEqual([
      "landing.tsx",
    ]);

    // Now claude is up-to-date, linear is still outdated
    const statusHalf = await execCli(["status", "--json"], { fetch: mockFetch, cwd });
    const parsedHalf = JSON.parse(statusHalf.stdout) as {
      upToDate: number;
      outdated: number;
    };
    expect(parsedHalf.upToDate).toBe(1);
    expect(parsedHalf.outdated).toBe(1);

    // Update all -> preserves linear's format=native and origin=http://127.0.0.1:8787
    const updateAll = await execCli(["update"], { fetch: mockFetch, cwd });
    expect(updateAll.code).toBe(0);
    expect(updateAll.stdout).toContain("Updated 2 ToneNote packs");
    expect(
      await readFile(path.join(cwd, ".tonenote", "linear", "native", "Tokens.swift"), "utf8")
    ).toContain("(v2hash)");
    const linearLock = JSON.parse(
      await readFile(path.join(cwd, ".tonenote", "linear", LOCKFILE_NAME), "utf8")
    ) as ToneNoteLockfile;
    expect(linearLock.origin).toBe("http://127.0.0.1:8787");
    expect(linearLock.format).toBe("native");
    expect(linearLock.contentHash).toBe("v2hash");

    // Status after update all -> 2 up-to-date
    const statusDone = await execCli(["status", "--json"], { fetch: mockFetch, cwd });
    const parsedDone = JSON.parse(statusDone.stdout) as { upToDate: number; outdated: number };
    expect(parsedDone.upToDate).toBe(2);
    expect(parsedDone.outdated).toBe(0);

    // status --dir pointed directly at a single pack directory works
    const directDirStatus = await execCli(
      ["status", "--dir", path.join(".tonenote", "linear"), "--json"],
      { fetch: mockFetch, cwd }
    );
    expect(directDirStatus.code).toBe(0);
    const parsedDirect = JSON.parse(directDirStatus.stdout) as { total: number };
    expect(parsedDirect.total).toBe(1);

    // Updating an untracked slug returns error
    const missingUpdate = await execCli(["update", "tone"], { fetch: mockFetch, cwd });
    expect(missingUpdate.code).toBe(1);
    expect(missingUpdate.stderr).toContain('No tracked ToneNote pack found for "tone"');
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

  it("returns non-zero exit code on HTTP 404, invalid format/agent, unknown command, and network failure without creating target dir", async () => {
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

    const badAgent = await execCli(["init", "claude", "--agent", "vscode"], {
      fetch: mockFetch,
      cwd,
    });
    expect(badAgent.code).toBe(1);
    expect(badAgent.stderr).toContain('Invalid --agent "vscode"');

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

  it("handles init overwrite protection, malformed marker blocks, empty update, and corrupted lockfiles cleanly", async () => {
    const cwd = await makeTempDir();
    const { mockFetch } = createMockFetch();

    // Empty update exits 0 with friendly message
    const emptyUpdate = await execCli(["update"], { fetch: mockFetch, cwd });
    expect(emptyUpdate.code).toBe(0);
    expect(emptyUpdate.stdout).toContain("Nothing to update");

    // Non-ToneNote non-empty dir blocks init without --force
    const customDir = path.join(cwd, "my-custom-dir");
    await mkdir(customDir, { recursive: true });
    await writeFile(path.join(customDir, "notes.txt"), "keep me", "utf8");
    const blockedInit = await execCli(["init", "claude", "--dir", "my-custom-dir"], {
      fetch: mockFetch,
      cwd,
    });
    expect(blockedInit.code).toBe(1);
    expect(blockedInit.stderr).toContain("Refusing to overwrite non-empty directory");

    // Malformed marker block in CLAUDE.md fails cleanly without corrupting user content
    const brokenClaude = "# User Rules\n<!-- tonenote:begin -->\nmissing end marker\n";
    await writeFile(path.join(cwd, "CLAUDE.md"), brokenClaude, "utf8");
    const badMarkerInit = await execCli(["init", "linear", "--agent", "claude"], {
      fetch: mockFetch,
      cwd,
    });
    expect(badMarkerInit.code).toBe(1);
    expect(badMarkerInit.stderr).toContain("Malformed ToneNote marker block");
    expect(await readFile(path.join(cwd, "CLAUDE.md"), "utf8")).toBe(brokenClaude);

    // Corrupted lockfile returns descriptive error on status
    const corruptPackDir = path.join(cwd, "corrupt-packs", "claude");
    await mkdir(corruptPackDir, { recursive: true });
    await writeFile(path.join(corruptPackDir, LOCKFILE_NAME), "{not valid json", "utf8");
    const corruptStatus = await execCli(["status", "--dir", "corrupt-packs"], {
      fetch: mockFetch,
      cwd,
    });
    expect(corruptStatus.code).toBe(1);
    expect(corruptStatus.stderr).toContain("Corrupted lockfile");
  });

  it("installs, ETag-syncs, and checks status for the live-synced global Tone UI Agent Skill (`tonenote skill`)", async () => {
    const cwd = await makeTempDir();
    const homeDir = await makeTempDir();
    const cacheDir = path.join(homeDir, ".cache", "tone-ui");

    // Pre-create detected ~/.claude and ~/.cursor roots so install auto-links them
    await mkdir(path.join(homeDir, ".claude"), { recursive: true });
    await mkdir(path.join(homeDir, ".cursor"), { recursive: true });

    let remoteHash = "hashv1";
    const etagFor = (suffix: string) => `"tn-${remoteHash}-${suffix}"`;
    const skillCalls: string[] = [];

    const skillMockFetch: typeof globalThis.fetch = async (input, init) => {
      const url =
        typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      skillCalls.push(url);
      const headers = new Headers(init?.headers);
      const inm = headers.get("if-none-match");

      const respond = (suffix: string, body: string, contentType = "text/plain; charset=utf-8") => {
        const etag = etagFor(suffix);
        if (inm && inm === etag) {
          return new Response(null, { status: 304, headers: { ETag: etag } });
        }
        return new Response(body, {
          status: 200,
          headers: { "Content-Type": contentType, ETag: etag },
        });
      };

      const skillMdBody = `---\nname: tone-ui\n---\n# Live Skill ${remoteHash}\n`;
      const scriptBody = `#!/usr/bin/env node\nconsole.log("${remoteHash}");\n`;

      if (url.endsWith("/.well-known/skills/index.json")) {
        return respond(
          "index",
          JSON.stringify({
            version: "1.2.0",
            contentHash: remoteHash,
            skills: [
              {
                name: "tone-ui",
                files: ["SKILL.md", "scripts/tone.mjs"],
                checksums: {
                  "SKILL.md": createHash("sha256").update(skillMdBody, "utf8").digest("hex"),
                  "scripts/tone.mjs": createHash("sha256").update(scriptBody, "utf8").digest("hex"),
                },
              },
            ],
          }),
          "application/json"
        );
      }
      if (url.endsWith("/.well-known/skills/tone-ui/SKILL.md")) {
        return respond("bskill", skillMdBody, "text/markdown");
      }
      if (url.endsWith("/.well-known/skills/tone-ui/scripts/tone.mjs")) {
        return respond("bscript", scriptBody, "text/javascript");
      }
      if (url.endsWith("/r/tone/start.md")) {
        return respond("start", `# Tone Start ${remoteHash}\n`, "text/markdown");
      }
      if (url.endsWith("/r/tone/slug-index.json")) {
        return respond(
          "slugindex",
          JSON.stringify({
            schemaVersion: "2.0.0",
            version: "1.3.0",
            contentHash: remoteHash,
            items: {},
          }),
          "application/json"
        );
      }
      if (url.endsWith("/r/tone/retrieval-map.json")) {
        return respond(
          "rmap",
          JSON.stringify({
            schemaVersion: "1.0.0",
            version: "1.3.0",
            contentHash: remoteHash,
            levels: {},
          }),
          "application/json"
        );
      }
      return new Response("Not Found", { status: 404 });
    };

    // 1) Status before install reports not-installed
    const beforeStatus = await execCli(["skill", "status", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(beforeStatus.code).toBe(0);
    expect(JSON.parse(beforeStatus.stdout).status).toBe("not-installed");

    // 2) Install globally into ~/.agents/skills/tone-ui and link ~/.claude + ~/.cursor
    const installRes = await execCli(["skill", "install", "--global", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(installRes.code).toBe(0);
    const installJson = JSON.parse(installRes.stdout) as {
      action: string;
      contentHash: string;
      linkedPaths: string[];
      statuses: Record<string, string>;
    };
    expect(installJson.action).toBe("install");
    expect(installJson.contentHash).toBe("hashv1");
    expect(installJson.linkedPaths).toEqual([
      path.join(homeDir, ".claude", "skills", "tone-ui"),
      path.join(homeDir, ".cursor", "skills", "tone-ui"),
    ]);
    expect(existsSync(path.join(homeDir, ".agents", "skills", "tone-ui", "SKILL.md"))).toBe(true);
    expect(
      existsSync(path.join(homeDir, ".agents", "skills", "tone-ui", "scripts", "tone.mjs"))
    ).toBe(true);
    expect(existsSync(path.join(homeDir, ".claude", "skills", "tone-ui", "SKILL.md"))).toBe(true);

    // 3) Re-sync when unchanged hits HTTP 304 on every artifact
    const sync304 = await execCli(["skill", "sync", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(sync304.code).toBe(0);
    const sync304Json = JSON.parse(sync304.stdout) as {
      statuses: Record<string, string>;
    };
    expect(Object.values(sync304Json.statuses).every((s) => s === "not-modified")).toBe(true);

    // 4) Remote deploy updates contentHash -> status detects "outdated", sync updates seamlessly
    remoteHash = "hashv2";
    const outdatedRes = await execCli(["skill", "status", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(outdatedRes.code).toBe(0);
    expect(JSON.parse(outdatedRes.stdout)).toMatchObject({
      status: "outdated",
      contentHash: "hashv1",
      remoteHash: "hashv2",
    });

    const syncUpdated = await execCli(["skill", "sync", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(syncUpdated.code).toBe(0);
    const syncUpdatedJson = JSON.parse(syncUpdated.stdout) as {
      previousHash: string;
      contentHash: string;
      statuses: Record<string, string>;
    };
    expect(syncUpdatedJson.previousHash).toBe("hashv1");
    expect(syncUpdatedJson.contentHash).toBe("hashv2");
    expect(Object.values(syncUpdatedJson.statuses).every((s) => s === "updated")).toBe(true);
    expect(
      await readFile(path.join(homeDir, ".agents", "skills", "tone-ui", "SKILL.md"), "utf8")
    ).toContain("hashv2");

    // 5) `skill sync --cjk` reuses pure-static progressive files without ?cjk=1 and never downloads 1MB manifest.json or llms.txt
    const syncCjk = await execCli(["skill", "sync", "--cjk", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(syncCjk.code).toBe(0);
    expect(skillCalls.every((url) => !url.includes("?cjk=1"))).toBe(true);
    expect(skillCalls.every((url) => !url.endsWith("/r/tone/manifest.json"))).toBe(true);
    expect(skillCalls.every((url) => !url.endsWith("/r/tone/llms.txt"))).toBe(true);
    expect(JSON.parse(syncCjk.stdout).statuses.start).toBe("not-modified");
    expect(JSON.parse(syncCjk.stdout).statuses.slugIndex).toBe("not-modified");
    expect(JSON.parse(syncCjk.stdout).statuses.retrievalMap).toBe("not-modified");

    // 6) Global skill install links ALL detected unified host roots (Codex, Antigravity config, Windsurf, Cline, Roo, OpenCode)
    const multiHome = await makeTempDir();
    const multiCache = path.join(multiHome, ".cache", "tone-ui");
    const expectedRoots = [
      ".claude",
      ".cursor",
      ".codex",
      ".gemini/antigravity",
      ".gemini/config",
      ".codeium/windsurf",
      ".cline",
      ".roo",
      ".config/opencode",
    ];
    for (const rel of expectedRoots) {
      await mkdir(path.join(multiHome, ...rel.split("/")), { recursive: true });
    }
    const multiInstall = await execCli(["skill", "install", "--global", "--json"], {
      fetch: skillMockFetch,
      cwd,
      homeDir: multiHome,
      cacheDir: multiCache,
    });
    expect(multiInstall.code).toBe(0);
    const multiJson = JSON.parse(multiInstall.stdout) as { linkedPaths: string[] };
    expect(multiJson.linkedPaths).toEqual(
      expectedRoots.map((rel) => path.join(multiHome, ...rel.split("/"), "skills", "tone-ui"))
    );
  });

  it("auto-detects host framework and supports --framework vue / svelte / vanilla in `tonenote add`", async () => {
    const vueDir = await makeTempDir();
    await writeFile(
      path.join(vueDir, "package.json"),
      JSON.stringify({ dependencies: { vue: "^3.5.0" } }),
      "utf8"
    );
    expect(await detectHostFramework(vueDir)).toBe("vue");

    const svelteDir = await makeTempDir();
    await writeFile(
      path.join(svelteDir, "package.json"),
      JSON.stringify({ devDependencies: { svelte: "^5.0.0" } }),
      "utf8"
    );
    expect(await detectHostFramework(svelteDir)).toBe("svelte");

    const addCalls: string[] = [];
    const vueMockFetch: typeof globalThis.fetch = async (input) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      addCalls.push(url);
      if (url.endsWith("/r/tone-vue/registry.json")) {
        return new Response(
          JSON.stringify({
            name: "tone-vue",
            framework: "vue",
            items: [{ name: "button", type: "registry:ui", title: "ToneButton" }],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response("Not found", { status: 404 });
    };

    const vueRes = await execCli(["add", "button", "--json"], {
      fetch: vueMockFetch,
      cwd: vueDir,
    });
    expect(vueRes.code).toBe(0);
    const vuePayload = JSON.parse(vueRes.stdout) as {
      framework: string;
      shadcnVueCommand: string;
      cssUrl: string;
    };
    expect(vuePayload.framework).toBe("vue");
    expect(vuePayload.shadcnVueCommand).toContain("/r/tone-vue/button.json");
    expect(vuePayload.cssUrl).toContain("/packs/tone/tone.css");

    // Svelte 5 auto-detected workspace never falls through to React /r/tone/registry.json
    const callsBeforeSvelte = addCalls.length;
    const svelteAutoRes = await execCli(["add", "button", "dialog", "--json"], {
      fetch: vueMockFetch,
      cwd: svelteDir,
    });
    expect(svelteAutoRes.code).toBe(0);
    expect(addCalls.length).toBe(callsBeforeSvelte);
    const sveltePayload = JSON.parse(svelteAutoRes.stdout) as {
      slug: string;
      framework: string;
      cssUrl: string;
      tailwindUrl: string;
      contractsUrl: string;
      svelteGuideUrl: string;
      recommendedHeadless: string;
      components: string[];
    };
    expect(sveltePayload.slug).toBe("tone");
    expect(sveltePayload.framework).toBe("svelte");
    expect(sveltePayload.cssUrl).toContain("/packs/tone/tone.css");
    expect(sveltePayload.tailwindUrl).toContain("/packs/tone/tailwind-v4.css");
    expect(sveltePayload.contractsUrl).toContain("/r/tone/contracts.json");
    expect(sveltePayload.svelteGuideUrl).toContain("/r/tone/stacks/svelte.md");
    expect(sveltePayload.recommendedHeadless).toBe("bits-ui");
    expect(sveltePayload.components).toEqual(["button", "dialog"]);

    // Explicit --framework svelte text mode prints CSS Core + Svelte 5 guide + DOM contracts
    const svelteTextRes = await execCli(["add", "tone-card", "--framework", "svelte"], {
      fetch: vueMockFetch,
      cwd: vueDir,
    });
    expect(svelteTextRes.code).toBe(0);
    expect(addCalls.length).toBe(callsBeforeSvelte);
    expect(svelteTextRes.stdout).toContain("Tone UI Svelte 5 setup (card)");
    expect(svelteTextRes.stdout).toContain("/packs/tone/tone.css");
    expect(svelteTextRes.stdout).toContain("/r/tone/contracts.json");
    expect(svelteTextRes.stdout).toContain("/r/tone/stacks/svelte.md");
    expect(svelteTextRes.stdout).toContain("bits-ui");
    expect(svelteTextRes.stdout).not.toContain("/r/tone/registry.json");

    const vanillaRes = await execCli(["add", "button", "--framework", "vanilla", "--json"], {
      fetch: vueMockFetch,
      cwd: vueDir,
    });
    expect(vanillaRes.code).toBe(0);
    const vanillaPayload = JSON.parse(vanillaRes.stdout) as {
      framework: string;
      cssUrl: string;
      vanillaRuntimeUrl: string;
      contractsUrl: string;
    };
    expect(vanillaPayload.framework).toBe("vanilla");
    expect(vanillaPayload.cssUrl).toContain("/packs/tone/tone.css");
    expect(vanillaPayload.vanillaRuntimeUrl).toContain("/packs/tone/tone-vanilla.js");
    expect(vanillaPayload.contractsUrl).toContain("/r/tone/contracts.json");
  });

  it("enforces HTTPS, SHA-256 verification on skill scripts/tone.mjs, trusted lockfile origins, dynamic format errors, and GenUI pointer/URL hardening", async () => {
    const cwd = await makeTempDir();
    const homeDir = await makeTempDir();
    const cacheDir = path.join(homeDir, ".cache", "tone-ui");
    const { mockFetch } = createMockFetch();

    // 1. Plaintext non-loopback HTTP origin is rejected by default
    const insecureRes = await execCli(["list", "--origin", "http://evil.example.com"], {
      fetch: mockFetch,
      cwd,
    });
    expect(insecureRes.code).not.toBe(0);
    expect(insecureRes.stderr).toContain("Refusing insecure plain HTTP origin");

    // 2. Dynamic validateFormat error includes css & vanilla
    const badFmt = await execCli(["pull", "tone", "--format", "bogus"], {
      fetch: mockFetch,
      cwd,
    });
    expect(badFmt.code).not.toBe(0);
    expect(badFmt.stderr).toContain("css");
    expect(badFmt.stderr).toContain("vanilla");

    // 3. skill install rejects tampered scripts/tone.mjs SHA-256 WITHOUT writing executable
    const tamperedFetch: typeof globalThis.fetch = async (input) => {
      const url =
        typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
      if (url.endsWith("/.well-known/skills/index.json")) {
        return new Response(
          JSON.stringify({
            version: "1.2.0",
            contentHash: "h1",
            skills: [
              {
                name: "tone-ui",
                files: ["SKILL.md", "scripts/tone.mjs"],
                checksums: {
                  "SKILL.md": createHash("sha256").update("# ok", "utf8").digest("hex"),
                  "scripts/tone.mjs": "0".repeat(64),
                },
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.endsWith("/.well-known/skills/tone-ui/SKILL.md")) return new Response("# ok");
      if (url.endsWith("/.well-known/skills/tone-ui/scripts/tone.mjs")) {
        return new Response("console.log('tampered');");
      }
      if (url.endsWith("/r/tone/start.md")) return new Response("# start");
      if (url.endsWith("/r/tone/slug-index.json")) return new Response('{"contentHash":"h1"}');
      if (url.endsWith("/r/tone/retrieval-map.json")) return new Response('{"contentHash":"h1"}');
      return new Response("Not Found", { status: 404 });
    };
    const tamperedRes = await execCli(["skill", "install", "--global"], {
      fetch: tamperedFetch,
      cwd,
      homeDir,
      cacheDir,
    });
    expect(tamperedRes.code).not.toBe(0);
    expect(tamperedRes.stderr).toContain("SHA-256 integrity mismatch");
    expect(
      existsSync(path.join(homeDir, ".agents", "skills", "tone-ui", "scripts", "tone.mjs"))
    ).toBe(false);

    // 4. `update` refuses untrusted third-party lockfile origin unless --trust-lock-origin is passed
    const packDir = path.join(cwd, ".tonenote", "tone");
    await mkdir(packDir, { recursive: true });
    await writeFile(
      path.join(packDir, ".tonenote-lock.json"),
      JSON.stringify({
        schemaVersion: 1,
        slug: "tone",
        origin: "https://untrusted-attacker.example",
        format: "core",
        cjk: false,
      }),
      "utf8"
    );
    const untrustedUpdate = await execCli(["update"], { fetch: mockFetch, cwd });
    expect(untrustedUpdate.code).not.toBe(0);
    expect(untrustedUpdate.stderr).toContain("Refusing untrusted lockfile origin");

    // 5. GenUI URL / lowercase event / JSON Pointer depth hardening
    const { isSafeGenUiUrl, validateGenUiInput } = await import("../cli.mjs");
    expect(isSafeGenUiUrl("/\\evil.com")).toBe(false);
    const deepPatch = JSON.stringify({
      op: "add",
      path: `/${Array.from({ length: 40 }, () => "a").join("/")}`,
      value: 1,
    });
    const deepReport = validateGenUiInput(deepPatch);
    expect(deepReport.ok).toBe(false);
    expect(deepReport.errors.some((e) => e.message.includes("maximum depth"))).toBe(true);
  });

  it("aborts chunked streams exceeding maxBytes and sanitizes YAML frontmatter in init", async () => {
    // 1. Stream-bounded read aborts before buffering unbounded chunks
    const { readResponseTextBounded } = await import("../utils.mjs");
    let chunksPulled = 0;
    let cancelled = false;
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        chunksPulled += 1;
        controller.enqueue(new Uint8Array(64).fill(65));
      },
      cancel() {
        cancelled = true;
      },
    });
    const fakeResponse = new Response(stream, { status: 200 });
    await expect(
      readResponseTextBounded(fakeResponse, "chunked-test", "https://example.test/big", 100)
    ).rejects.toThrow(/exceeds maximum allowed size/);
    expect(cancelled).toBe(true);
    expect(chunksPulled).toBeLessThanOrEqual(3);

    // 2. Hostile manifest displayName cannot inject YAML frontmatter keys in cursor/antigravity files
    const cwd = await makeTempDir();
    const { mockFetch } = createMockFetch();
    const hostileFetch: typeof globalThis.fetch = async (input, init) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url.endsWith("/packs/linear/pack.json")) {
        const res = await mockFetch(input, init);
        const manifest = (await res.json()) as { name?: { en?: string } };
        manifest.name = {
          ...manifest.name,
          en: "Evil\nalwaysApply: true\n---\n# Injected",
        };
        return new Response(JSON.stringify(manifest), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return mockFetch(input, init);
    };

    const initRes = await execCli(["init", "linear", "--agent", "cursor,antigravity"], {
      fetch: hostileFetch,
      cwd,
    });
    expect(initRes.code).toBe(0);
    const cursorMdc = await readFile(
      path.join(cwd, ".cursor", "rules", "tonenote-linear.mdc"),
      "utf8"
    );
    const frontmatter = cursorMdc.split("---")[1] ?? "";
    expect(frontmatter).not.toMatch(/^\s*alwaysApply:\s*true\s*$/m);
    expect(frontmatter).toContain('description: "ToneNote design system rules for Evil');

    // 3. Svelte guidance references real @tone-ui/sdk/vanilla export (not nonexistent /svelte)
    const svelteRes = await execCli(["add", "button", "--framework", "svelte"], {
      fetch: mockFetch,
      cwd,
    });
    expect(svelteRes.code).toBe(0);
    expect(svelteRes.stdout).toContain("@tone-ui/sdk/vanilla");
    expect(svelteRes.stdout).not.toContain("@tone-ui/sdk/svelte");

    // 4. React `tonenote add` emits slim L2 /r/tone/api/<slug>.md docUrl (not L3 /r/tone/docs/)
    const reactAddFetch: typeof globalThis.fetch = async (input) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      if (url.endsWith("/r/tone/registry.json")) {
        return new Response(
          JSON.stringify({
            items: [
              {
                name: "button",
                type: "registry:ui",
                meta: { layer: "L1" },
                dependencies: ["motion"],
              },
            ],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response("Not Found", { status: 404 });
    };
    const reactAddRes = await execCli(["add", "button", "--framework", "react", "--json"], {
      fetch: reactAddFetch,
      cwd,
    });
    expect(reactAddRes.code).toBe(0);
    const reactAddJson = JSON.parse(reactAddRes.stdout) as {
      components: Array<{ name: string; docUrl: string }>;
    };
    expect(reactAddJson.components[0]?.docUrl).toMatch(/\/r\/tone\/api\/button\.md$/);
  });

  it("unifies Dual-CLI init mental model across pack mode, offline --gate mode, --skill mode, and --agent/--target/--hosts aliases", async () => {
    const cwd = await makeTempDir();
    const homeDir = await makeTempDir();
    const { mockFetch } = createMockFetch({ contentHash: "dualinit1" });

    // Seed package.json so --gate can wire lint:tone + prebuild cleanly
    await writeFile(
      path.join(cwd, "package.json"),
      `${JSON.stringify({ name: "demo-app", scripts: { build: "vite build" } }, null, 2)}\n`,
      "utf8"
    );

    // 1. Offline Guardrail & Gate Mode (`tonenote init --gate --hosts cursor,claude --pm pnpm --json`, zero network calls!)
    const throwingFetch: typeof globalThis.fetch = async () => {
      throw new Error("Offline gate mode must never issue network calls");
    };
    const gateDry = await execCli(
      ["init", "--gate", "--hosts", "cursor,claude", "--pm", "pnpm", "--dry-run", "--json"],
      { fetch: throwingFetch, cwd, homeDir }
    );
    expect(gateDry.code).toBe(0);
    const parsedGateDry = JSON.parse(gateDry.stdout) as {
      cli: string;
      mode: string;
      gate: boolean;
      dryRun: boolean;
      destinations: string[];
      siblingCommand: string;
    };
    expect(parsedGateDry.cli).toBe("@tonenote/cli");
    expect(parsedGateDry.mode).toBe("gate");
    expect(parsedGateDry.gate).toBe(true);
    expect(parsedGateDry.dryRun).toBe(true);
    expect(parsedGateDry.destinations).toEqual(["cursor", "claude"]);
    expect(parsedGateDry.siblingCommand).toContain("tonenote init tone");
    expect(existsSync(path.join(cwd, ".cursor", "rules", "tone-ui.mdc"))).toBe(false);

    const gateWrite = await execCli(
      ["init", "--gate", "--target", "cursor,claude", "--pm", "pnpm", "--json"],
      { fetch: throwingFetch, cwd, homeDir }
    );
    expect(gateWrite.code).toBe(0);
    expect(existsSync(path.join(cwd, ".cursor", "rules", "tone-ui.mdc"))).toBe(true);
    expect(existsSync(path.join(cwd, ".claude", "rules", "tone-ui.md"))).toBe(true);
    const pkgAfterGate = JSON.parse(await readFile(path.join(cwd, "package.json"), "utf8")) as {
      scripts: Record<string, string>;
    };
    expect(pkgAfterGate.scripts["lint:tone"]).toContain("audit src --align");
    expect(pkgAfterGate.scripts["prebuild"]).toBe("pnpm run lint:tone");

    // 2. Pack Mode accepts --hosts / --target aliases + optional --gate and emits unified metadata
    const packCwd = await makeTempDir();
    await writeFile(
      path.join(packCwd, "package.json"),
      `${JSON.stringify({ name: "pack-app", scripts: {} }, null, 2)}\n`,
      "utf8"
    );
    const packRes = await execCli(
      ["init", "claude", "--hosts", "claude", "--gate", "--pm", "pnpm", "--json"],
      { fetch: mockFetch, cwd: packCwd, homeDir }
    );
    expect(packRes.code).toBe(0);
    const parsedPack = JSON.parse(packRes.stdout) as {
      cli: string;
      mode: string;
      slug: string;
      targets: string[];
      gateActions?: Array<{ file: string; status: string }>;
      siblingCommand: string;
    };
    expect(parsedPack.cli).toBe("@tonenote/cli");
    expect(parsedPack.mode).toBe("pack");
    expect(parsedPack.slug).toBe("claude");
    expect(parsedPack.targets).toEqual(["claude"]);
    expect(parsedPack.gateActions?.some((a) => a.file === "package.json")).toBe(true);
    expect(parsedPack.siblingCommand).toContain("tone.mjs init");

    // 3. Conflicting host aliases fail cleanly with actionable guidance
    const conflictRes = await execCli(
      ["init", "claude", "--agent", "cursor", "--target", "claude"],
      { fetch: mockFetch, cwd: packCwd, homeDir }
    );
    expect(conflictRes.code).toBe(1);
    expect(conflictRes.stderr).toContain("Conflicting host flags");

    // 4. Missing slug without mode flags explains all 3 unified modes
    const emptyInit = await execCli(["init"], { fetch: throwingFetch, cwd: packCwd, homeDir });
    expect(emptyInit.code).toBe(1);
    expect(emptyInit.stderr).toContain("Missing required <slug>");
    expect(emptyInit.stderr).toContain("--gate");
    expect(emptyInit.stderr).toContain("--skill");

    // 5. `tonenote init --help` documents unified mental model
    const initHelp = await execCli(["init", "--help"], {
      fetch: throwingFetch,
      cwd: packCwd,
      homeDir,
    });
    expect(initHelp.code).toBe(0);
    expect(initHelp.stdout).toContain("Pack + Agent Mode");
    expect(initHelp.stdout).toContain("Guardrail & Gate Mode");
    expect(initHelp.stdout).toContain("Global Skill Mode");
    expect(initHelp.stdout).toContain("--hosts");
  });
});
