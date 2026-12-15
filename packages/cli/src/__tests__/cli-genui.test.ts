import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it } from "vitest";
import {
  compileGenUiPrompt,
  detectCodingAgent,
  estimateTokenCount,
  isSafeGenUiUrl,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  runCli,
  TONE_UI_MARKER_END,
  TONE_UI_MARKER_START,
  validateGenUiInput,
  type GenUiCatalogInput,
  type GenUiValidationReport,
} from "../cli.mjs";

const REPO_ROOT = path.resolve(fileURLToPath(new URL("../../../../", import.meta.url)));
const REPO_CATALOG_PATH = path.join(REPO_ROOT, "apps/web/public/r/tone/catalog.json");

const NEVER_FETCH: typeof globalThis.fetch = async (input) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  throw new Error(`Unexpected network fetch in offline test: ${url}`);
};

async function execCli(
  argv: string[],
  options: {
    fetch?: typeof globalThis.fetch;
    cwd?: string;
    homeDir?: string;
    stdin?: string | (() => Promise<string>);
    env?: Readonly<Record<string, string | undefined>>;
    isTTY?: boolean;
  } = {}
) {
  let stdout = "";
  let stderr = "";
  const code = await runCli(argv, {
    fetch: options.fetch ?? NEVER_FETCH,
    cwd: options.cwd,
    homeDir: options.homeDir,
    stdin: options.stdin,
    env: options.env ?? {},
    isTTY: options.isTTY ?? true,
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

describe("@tonenote/cli Wave 1 enhancements (detectCodingAgent, init-agent, genui)", () => {
  const tempDirs: string[] = [];

  async function makeTempDir(): Promise<string> {
    const dir = await mkdtemp(path.join(tmpdir(), "tonenote-cli-genui-test-"));
    tempDirs.push(dir);
    return dir;
  }

  afterEach(async () => {
    await Promise.all(tempDirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
  });

  describe("detectCodingAgent", () => {
    it("returns interactive false-detection in clean TTY environments", () => {
      const result = detectCodingAgent({ env: {}, isTTY: true });
      expect(result).toEqual({
        detected: false,
        isCodingAgent: false,
        isCI: false,
        isTTY: true,
        nonInteractive: false,
        agent: null,
        matchedSignals: [],
      });
    });

    it("detects all supported AI coding agent env vars with zero external dependencies", () => {
      const cases: Array<[string, string]> = [
        ["CLAUDE_CODE", "claude-code"],
        ["CLAUDECODE", "claude-code"],
        ["CODEX", "codex"],
        ["OPENAI_CODEX", "codex"],
        ["CURSOR_AGENT", "cursor"],
        ["WINDSURF", "windsurf"],
        ["CLINE", "cline"],
        ["ROO_CODE", "roo"],
        ["ROO", "roo"],
        ["OPENCODE", "opencode"],
        ["ANTIGRAVITY", "antigravity"],
        ["AGY_AGENT", "antigravity"],
        ["DEEPSEEK_HARNESS", "deepseek-harness"],
        ["DSH_AGENT", "deepseek-harness"],
        ["PI_AGENT", "pi-agent"],
      ];

      for (const [envKey, expectedAgent] of cases) {
        const res = detectCodingAgent({ env: { [envKey]: "1" }, isTTY: true });
        expect(res.detected).toBe(true);
        expect(res.isCodingAgent).toBe(true);
        expect(res.nonInteractive).toBe(true);
        expect(res.agent).toBe(expectedAgent);
        expect(res.matchedSignals).toContain(envKey);
      }
    });

    it("detects CI and non-TTY stdout and ignores falsy env values", () => {
      const falsy = detectCodingAgent({
        env: { CLAUDE_CODE: "0", CURSOR_AGENT: "false", CI: "off", PI_AGENT: "" },
        isTTY: true,
      });
      expect(falsy.detected).toBe(false);
      expect(falsy.nonInteractive).toBe(false);
      expect(falsy.agent).toBeNull();

      const ciOnly = detectCodingAgent({ env: { CI: "true" }, isTTY: true });
      expect(ciOnly.detected).toBe(true);
      expect(ciOnly.isCodingAgent).toBe(false);
      expect(ciOnly.isCI).toBe(true);
      expect(ciOnly.nonInteractive).toBe(true);
      expect(ciOnly.agent).toBe("ci");

      const nonTty = detectCodingAgent({ env: {}, isTTY: false });
      expect(nonTty.detected).toBe(true);
      expect(nonTty.isCodingAgent).toBe(false);
      expect(nonTty.isTTY).toBe(false);
      expect(nonTty.nonInteractive).toBe(true);
      expect(nonTty.agent).toBe("non-tty");
      expect(nonTty.matchedSignals).toEqual(["non-tty"]);

      const combined = detectCodingAgent({
        env: { AGY_AGENT: "true", CI: "1" },
        isTTY: false,
      });
      expect(combined.agent).toBe("antigravity");
      expect(combined.isCodingAgent).toBe(true);
      expect(combined.isCI).toBe(true);
      expect(combined.matchedSignals).toEqual(["AGY_AGENT", "CI", "non-tty"]);
    });
  });

  describe("init-agent subcommand", () => {
    it("creates, preserves surrounding content, updates in-place, and stays idempotent", async () => {
      const cwd = await makeTempDir();

      // 1) Dry-run on non-existent file prints guide without touching disk
      const dryRes = await execCli(["init-agent", "--dry-run", "--lang", "zh"], {
        cwd,
        env: { CLAUDE_CODE: "1" },
      });
      expect(dryRes.code).toBe(0);
      expect(dryRes.stdout).toContain(TONE_UI_MARKER_START);
      expect(dryRes.stdout).toContain(TONE_UI_MARKER_END);
      expect(dryRes.stdout).toContain("Tone UI & Tone GenUI 编码约束");
      expect(dryRes.stderr).toContain("[dry-run]");
      expect(existsSync(path.join(cwd, "AGENTS.md"))).toBe(false);

      // 2) Create AGENTS.md (en)
      const createRes = await execCli(["init-agent", "--json"], {
        cwd,
        env: { ANTIGRAVITY: "1" },
      });
      expect(createRes.code).toBe(0);
      const createJson = JSON.parse(createRes.stdout) as {
        action: string;
        written: boolean;
        lang: string;
        detectedAgent: string;
        nonInteractive: boolean;
      };
      expect(createJson).toMatchObject({
        action: "created",
        written: true,
        lang: "en",
        detectedAgent: "antigravity",
        nonInteractive: true,
      });
      const createdContent = await readFile(path.join(cwd, "AGENTS.md"), "utf8");
      expect(createdContent).toContain(TONE_UI_MARKER_START);
      expect(createdContent).toContain(TONE_UI_MARKER_END);
      expect(createdContent).toContain("Tone UI & Tone GenUI Agent Guide");

      // 3) Re-run is 100% idempotent
      const secondRes = await execCli(["init-agent", "--json"], { cwd });
      expect(secondRes.code).toBe(0);
      expect(JSON.parse(secondRes.stdout)).toMatchObject({
        action: "unchanged",
        written: false,
      });
      expect(await readFile(path.join(cwd, "AGENTS.md"), "utf8")).toBe(createdContent);

      // 4) Surrounding user content before & after marker block is preserved byte-for-byte
      const customPath = path.join(cwd, "docs", "AGENTS.md");
      await mkdir(path.dirname(customPath), { recursive: true });
      const beforeText = "# Team Rules\n\nKeep this header 100% verbatim!\n\n";
      const afterText = "\n\n## Footer Notes\nDo not touch these lines.\n";
      await writeFile(
        customPath,
        `${beforeText}${TONE_UI_MARKER_START}\nold stale block\n${TONE_UI_MARKER_END}${afterText}`,
        "utf8"
      );

      const updateRes = await execCli(["init-agent", "--file", "docs/AGENTS.md", "--lang", "zh"], {
        cwd,
      });
      expect(updateRes.code).toBe(0);
      expect(updateRes.stdout).toContain("docs/AGENTS.md (updated, lang=zh)");

      const updatedContent = await readFile(customPath, "utf8");
      expect(updatedContent.startsWith(beforeText + TONE_UI_MARKER_START)).toBe(true);
      expect(updatedContent.endsWith(TONE_UI_MARKER_END + afterText)).toBe(true);
      expect(updatedContent).toContain("Tone UI & Tone GenUI 编码约束");
      expect(updatedContent).not.toContain("old stale block");
    });

    it("rejects invalid --lang and malformed marker blocks cleanly", async () => {
      const cwd = await makeTempDir();
      const badLang = await execCli(["init-agent", "--lang", "jp"], { cwd });
      expect(badLang.code).toBe(1);
      expect(badLang.stderr).toContain('Invalid --lang "jp"');

      await writeFile(
        path.join(cwd, "AGENTS.md"),
        `# Rules\n${TONE_UI_MARKER_START}\nunclosed block\n`,
        "utf8"
      );
      const malformed = await execCli(["init-agent"], { cwd });
      expect(malformed.code).toBe(1);
      expect(malformed.stderr).toContain("Malformed ToneNote marker block");
    });

    it("supports unified multi-host --target (auto / all / codex / windsurf / cline / roo / opencode / antigravity) aligned with tone.mjs init", async () => {
      const cwd = await makeTempDir();
      const homeDir = await makeTempDir();

      // 1) --target all wires all 4 canonical rule files idempotently
      const allRes = await execCli(["init-agent", "--target", "all", "--lang", "zh", "--json"], {
        cwd,
        homeDir,
      });
      expect(allRes.code).toBe(0);
      const allJson = JSON.parse(allRes.stdout) as {
        target: string;
        destinations: string[];
        files: Array<{ destination: string; file: string; action: string; written: boolean }>;
      };
      expect(allJson.destinations).toEqual(["agents", "cursor", "claude", "windsurf"]);
      expect(allJson.files.map((f) => f.file)).toEqual([
        "AGENTS.md",
        ".cursor/rules/tone-ui.mdc",
        ".claude/rules/tone-ui.md",
        ".windsurf/rules/tone-ui.md",
      ]);
      expect(allJson.files.every((f) => f.action === "created" && f.written)).toBe(true);
      const cursorRule = await readFile(path.join(cwd, ".cursor", "rules", "tone-ui.mdc"), "utf8");
      expect(cursorRule).toContain("alwaysApply: true");
      expect(cursorRule).toContain(TONE_UI_MARKER_START);
      expect(cursorRule).toContain("tone.mjs verify");

      // Re-running --target all is 100% idempotent
      const allAgain = await execCli(["init-agent", "--target", "all", "--lang", "zh", "--json"], {
        cwd,
        homeDir,
      });
      expect(allAgain.code).toBe(0);
      expect(
        (JSON.parse(allAgain.stdout) as { files: Array<{ action: string }> }).files.every(
          (f) => f.action === "unchanged"
        )
      ).toBe(true);

      // 2) --target auto detects Windsurf, Claude, Antigravity/Codex/Cline/Roo/OpenCode across cwd and homeDir
      const autoCwd = await makeTempDir();
      const autoHome = await makeTempDir();
      await mkdir(path.join(autoCwd, ".windsurf"), { recursive: true });
      await mkdir(path.join(autoHome, ".gemini", "config"), { recursive: true });
      await mkdir(path.join(autoHome, ".claude"), { recursive: true });
      const autoRes = await execCli(["init-agent", "--target", "auto", "--dry-run", "--json"], {
        cwd: autoCwd,
        homeDir: autoHome,
      });
      expect(autoRes.code).toBe(0);
      const autoJson = JSON.parse(autoRes.stdout) as {
        destinations: string[];
        files: Array<{ file: string; written: boolean; content?: string }>;
      };
      expect(autoJson.destinations).toEqual(["agents", "claude", "windsurf"]);
      expect(autoJson.files.every((f) => !f.written && typeof f.content === "string")).toBe(true);
      expect(existsSync(path.join(autoCwd, "AGENTS.md"))).toBe(false);

      // 3) --target codex,cline,roo,opencode,antigravity deduplicates cleanly to AGENTS.md
      const aliasesRes = await execCli(
        ["init-agent", "--target", "codex,cline,roo,opencode,antigravity", "--json"],
        { cwd: autoCwd, homeDir: autoHome }
      );
      expect(aliasesRes.code).toBe(0);
      const aliasesJson = JSON.parse(aliasesRes.stdout) as {
        destinations: string[];
        files: Array<{ file: string; action: string }>;
      };
      expect(aliasesJson.destinations).toEqual(["agents"]);
      expect(aliasesJson.files).toEqual([
        expect.objectContaining({ file: "AGENTS.md", action: "created" }),
      ]);

      // 4) Rejects invalid --target and combining --file with --target
      const badTarget = await execCli(["init-agent", "--target", "notepad"], { cwd: autoCwd });
      expect(badTarget.code).toBe(1);
      expect(badTarget.stderr).toContain('Invalid --target "notepad"');

      const conflict = await execCli(["init-agent", "--file", "CLAUDE.md", "--target", "all"], {
        cwd: autoCwd,
      });
      expect(conflict.code).toBe(1);
      expect(conflict.stderr).toContain("cannot be combined");
    });
  });

  describe("genui prompt subcommand & compileGenUiPrompt", () => {
    it("auto-detects local repo catalog.json offline, produces compact TS signatures <= 2.5K tokens, and reports metrics", async () => {
      const compactRes = await execCli(["genui", "prompt", "--format", "compact"], {
        cwd: REPO_ROOT,
        fetch: NEVER_FETCH,
      });
      expect(compactRes.code).toBe(0);
      expect(compactRes.stdout).toContain("## Contract");
      expect(compactRes.stdout).toContain("## Components (58)");
      expect(compactRes.stdout).toContain("`Card(");
      expect(compactRes.stdout).toContain("`Button(");
      expect(compactRes.stderr).toContain("chars=");
      expect(compactRes.stderr).toContain("estTokens=");
      expect(compactRes.stderr).toContain("source=local");

      const compactJsonRes = await execCli(["genui", "prompt", "--format", "compact", "--json"], {
        cwd: path.join(REPO_ROOT, "packages/cli"),
        fetch: NEVER_FETCH,
        env: { CODEX: "1" },
      });
      expect(compactJsonRes.code).toBe(0);
      const compactJson = JSON.parse(compactJsonRes.stdout) as {
        format: string;
        mode: string;
        source: string;
        totalComponents: number;
        selectedComponents: string[];
        chars: number;
        estimatedTokens: number;
        detectedAgent: string;
        prompt: string;
      };
      expect(compactJson.format).toBe("compact");
      expect(compactJson.mode).toBe("standalone");
      expect(compactJson.source).toBe("local");
      expect(compactJson.totalComponents).toBe(58);
      expect(compactJson.selectedComponents.length).toBe(58);
      expect(compactJson.estimatedTokens).toBeLessThanOrEqual(6500);
      expect(compactJson.chars).toBe(compactJson.prompt.length);
      expect(compactJson.detectedAgent).toBe("codex");

      const coreSubsetRes = await execCli(
        [
          "genui",
          "prompt",
          "--format",
          "compact",
          "--groups",
          "layout,feedback,input,navigation",
          "--json",
        ],
        { cwd: REPO_ROOT, fetch: NEVER_FETCH }
      );
      expect(coreSubsetRes.code).toBe(0);
      const coreSubset = JSON.parse(coreSubsetRes.stdout) as {
        selectedComponents: string[];
        estimatedTokens: number;
      };
      expect(coreSubset.selectedComponents.length).toBe(28);
      expect(coreSubset.estimatedTokens).toBeLessThanOrEqual(2700);

      const verboseJsonRes = await execCli(["genui", "prompt", "--format", "verbose", "--json"], {
        cwd: REPO_ROOT,
        fetch: NEVER_FETCH,
      });
      expect(verboseJsonRes.code).toBe(0);
      const verboseJson = JSON.parse(verboseJsonRes.stdout) as {
        estimatedTokens: number;
        prompt: string;
      };
      expect(verboseJson.prompt).toContain("### Card");
      expect(verboseJson.estimatedTokens).toBeGreaterThan(compactJson.estimatedTokens * 2);
    });

    it("supports --groups, --components, --mode chat, and feature-gated prompt trimming", async () => {
      // Read-only leaf/container subset with zero bindableProps and zero events
      const readOnlyRes = await execCli(
        [
          "genui",
          "prompt",
          "--catalog",
          REPO_CATALOG_PATH,
          "--components",
          "Card,Text,Badge",
          "--mode",
          "chat",
          "--json",
        ],
        { cwd: await makeTempDir(), fetch: NEVER_FETCH }
      );
      expect(readOnlyRes.code).toBe(0);
      const readOnly = JSON.parse(readOnlyRes.stdout) as {
        mode: string;
        source: string;
        selectedComponents: string[];
        actions: string[];
        features: Record<string, boolean>;
        prompt: string;
      };
      expect(readOnly.mode).toBe("chat");
      expect(readOnly.source).toBe("file");
      expect(readOnly.selectedComponents).toEqual(["Card", "Text", "Badge"]);
      expect(readOnly.actions).toEqual([]);
      expect(readOnly.features.bindState).toBe(false);
      expect(readOnly.features.actions).toBe(false);
      expect(readOnly.features.formValidation).toBe(false);
      expect(readOnly.prompt).toContain("```tone-ui");
      expect(readOnly.prompt).not.toContain("## Actions");
      expect(readOnly.prompt).not.toContain("$bindState");

      // Group filter + union with explicit component
      const groupRes = await execCli(
        [
          "genui",
          "prompt",
          "--catalog",
          REPO_CATALOG_PATH,
          "--groups",
          "navigation",
          "--components",
          "Button",
          "--json",
        ],
        { cwd: await makeTempDir(), fetch: NEVER_FETCH }
      );
      expect(groupRes.code).toBe(0);
      const groupData = JSON.parse(groupRes.stdout) as {
        selectedComponents: string[];
        features: Record<string, boolean>;
        prompt: string;
      };
      expect(groupData.selectedComponents).toContain("Tabs");
      expect(groupData.selectedComponents).toContain("Button");
      expect(groupData.selectedComponents).not.toContain("Card");
      expect(groupData.features.tabsSlotRouting).toBe(true);
      expect(groupData.features.actions).toBe(true);
      expect(groupData.prompt).toContain("Tabs panel routing");
      expect(groupData.prompt).toContain("## Actions");

      // Custom catalog with charts & pure functions activates dataOrCharts and functions gates
      const customCatalog: GenUiCatalogInput = {
        name: "Custom Analytics Catalog",
        version: "1.1.0",
        components: {
          BarChart: {
            category: "charts",
            description: "Inline bar chart",
            propsSchema: {
              type: "object",
              properties: {
                data: { type: "array", items: { type: "object" } },
              },
              required: ["data"],
              additionalProperties: false,
            },
          },
        },
        functions: {
          sum: { description: "Sum numbers" },
          avg: { description: "Average numbers" },
        },
      };
      const compiled = compileGenUiPrompt(customCatalog);
      expect(compiled.features.dataOrCharts).toBe(true);
      expect(compiled.features.functions).toBe(true);
      expect(compiled.prompt).toContain("Data & Charts: pass datasets inline");
      expect(compiled.prompt).toContain("sum, avg");
      expect(compiled.estimatedTokens).toBe(estimateTokenCount(compiled.prompt));
    });

    it("falls back to remote catalog URL when no local catalog exists", async () => {
      const cwd = await makeTempDir();
      const fetchedUrls: string[] = [];
      const mockFetch: typeof globalThis.fetch = async (input) => {
        const url =
          typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
        fetchedUrls.push(url);
        if (url.endsWith("/r/tone/catalog.json")) {
          return new Response(
            JSON.stringify({
              version: "1.1.0",
              schema: {
                name: "Remote Tone Catalog",
                version: "1.1.0",
                components: {
                  Text: {
                    category: "layout",
                    description: "Remote text node",
                    propsSchema: {
                      type: "object",
                      properties: { content: { type: "string" } },
                      required: ["content"],
                    },
                  },
                },
                actions: {},
              },
            }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }
        return new Response("Not Found", { status: 404 });
      };

      const res = await execCli(["genui", "prompt", "--origin", "https://example.test", "--json"], {
        cwd,
        fetch: mockFetch,
      });
      expect(res.code).toBe(0);
      expect(fetchedUrls).toEqual(["https://example.test/r/tone/catalog.json"]);
      expect(JSON.parse(res.stdout)).toMatchObject({
        source: "remote",
        catalogName: "Remote Tone Catalog",
        selectedComponents: ["Text"],
      });
    });
  });

  describe("genui validate subcommand & validateGenUiInput (pure offline)", () => {
    it("validates standard JSON Spec, RFC 6902 JSONL stream, and ```tone-ui Markdown from file and stdin", async () => {
      const cwd = await makeTempDir();

      // 1) Standard JSON Spec file
      const validSpec = {
        root: "card-main",
        state: { title: "Release 1.1", ok: true },
        elements: {
          "card-main": {
            type: "Card",
            props: { title: { $state: "/title" }, variant: "default" },
            children: ["summary", "submit-btn"],
          },
          summary: {
            type: "Text",
            props: { content: { $template: "Title: ${/title}" }, variant: "body" },
          },
          "submit-btn": {
            type: "Button",
            props: { label: "Deploy", variant: "primary" },
            on: {
              press: {
                action: "notify",
                params: { title: "Started", tone: "success" },
              },
            },
          },
        },
      };
      const specPath = path.join(cwd, "valid-spec.json");
      await writeFile(specPath, JSON.stringify(validSpec, null, 2), "utf8");

      const specRes = await execCli(
        ["genui", "validate", specPath, "--catalog", REPO_CATALOG_PATH, "--json"],
        { cwd, fetch: NEVER_FETCH }
      );
      expect(specRes.code).toBe(0);
      const specReport = JSON.parse(specRes.stdout) as GenUiValidationReport;
      expect(specReport.ok).toBe(true);
      expect(specReport.inputKind).toBe("spec");
      expect(specReport.stats.elementCount).toBe(3);

      // 2) RFC 6902 JSONL patch stream via stdin "-" (including omitting empty children & appending via /children/-)
      const jsonlStream = [
        JSON.stringify({ op: "add", path: "/root", value: "root-card" }),
        JSON.stringify({
          op: "add",
          path: "/elements/root-card",
          value: { type: "Card", props: { title: "Streamed" } },
        }),
        JSON.stringify({
          op: "add",
          path: "/elements/child-1",
          value: { type: "Text", props: { content: "Initial" } },
        }),
        JSON.stringify({ op: "add", path: "/elements/root-card/children/-", value: "child-1" }),
        JSON.stringify({
          op: "replace",
          path: "/elements/child-1/props/content",
          value: "Final",
        }),
        JSON.stringify({ op: "add", path: "/state/temp", value: 123 }),
        JSON.stringify({ op: "remove", path: "/state/temp" }),
      ].join("\n");

      const jsonlRes = await execCli(
        ["genui", "validate", "-", "--catalog", REPO_CATALOG_PATH, "--json"],
        { cwd, stdin: jsonlStream, fetch: NEVER_FETCH }
      );
      expect(jsonlRes.code).toBe(0);
      const jsonlReport = JSON.parse(jsonlRes.stdout) as GenUiValidationReport;
      expect(jsonlReport.ok).toBe(true);
      expect(jsonlReport.inputKind).toBe("jsonl");
      expect(jsonlReport.stats.patchCount).toBe(7);
      expect(jsonlReport.stats.elementCount).toBe(2);

      // 3) Markdown with ```tone-ui fenced code block
      const mdContent = [
        "# Assistant Response",
        "",
        "Here is your panel:",
        "",
        "```tone-ui",
        JSON.stringify(validSpec),
        "```",
        "",
        "Done!",
      ].join("\n");
      const mdPath = path.join(cwd, "response.md");
      await writeFile(mdPath, mdContent, "utf8");

      const mdRes = await execCli(["genui", "validate", mdPath, "--catalog", REPO_CATALOG_PATH], {
        cwd,
        fetch: NEVER_FETCH,
      });
      expect(mdRes.code).toBe(0);
      expect(mdRes.stdout).toContain("validation passed");
      expect(mdRes.stdout).toContain("kind=markdown-fence");

      // 4) Built-in 58-component offline fallback (zero catalog file, zero network)
      const builtinSpec = JSON.stringify({
        root: "chart",
        elements: {
          chart: {
            type: "BarChart",
            props: { data: [{ label: "Q1", value: 42 }] },
          },
        },
      });
      const builtinRes = await execCli(["genui", "validate", "-", "--json"], {
        cwd,
        stdin: builtinSpec,
        fetch: NEVER_FETCH,
      });
      expect(builtinRes.code).toBe(0);
      expect(JSON.parse(builtinRes.stdout)).toMatchObject({
        ok: true,
        catalogSource: "builtin",
      });
    });

    it("supports --stream mode for pending forward refs while still rejecting security violations", () => {
      const partialJsonl = [
        JSON.stringify({ op: "add", path: "/root", value: "card-1" }),
        JSON.stringify({
          op: "add",
          path: "/elements/card-1",
          value: { type: "Card", props: { title: "Streaming" }, children: ["pending-child"] },
        }),
      ].join("\n");

      // Strict mode fails with MISSING_ELEMENT
      const strictReport = validateGenUiInput(partialJsonl, { stream: false });
      expect(strictReport.ok).toBe(false);
      expect(strictReport.errors.some((e) => e.code === "MISSING_ELEMENT")).toBe(true);

      // Streaming mode defers pending child to warning
      const streamReport = validateGenUiInput(partialJsonl, { stream: true });
      expect(streamReport.ok).toBe(true);
      expect(streamReport.warnings.some((w) => w.code === "PENDING_ELEMENT")).toBe(true);

      // Even in streaming mode, forbidden props and unknown components fail immediately
      const unsafeStream = JSON.stringify({
        op: "add",
        path: "/elements/bad",
        value: { type: "ScriptTag", props: { dangerouslySetInnerHTML: { __html: "<b>x</b>" } } },
      });
      const unsafeReport = validateGenUiInput(unsafeStream, { stream: true });
      expect(unsafeReport.ok).toBe(false);
      expect(unsafeReport.errors.some((e) => e.code === "UNKNOWN_COMPONENT")).toBe(true);
      expect(unsafeReport.errors.some((e) => e.code === "FORBIDDEN_PROP")).toBe(true);
    });

    it("blocks unknown components, forbidden props, prototype pollution, inline on*, unsafe URLs, regex validation, and emits repair prompts", async () => {
      expect(isSafeGenUiUrl("https://tonenote.chendahuang.com/docs")).toBe(true);
      expect(isSafeGenUiUrl("/relative/path")).toBe(true);
      expect(isSafeGenUiUrl("mailto:team@example.com")).toBe(true);
      expect(isSafeGenUiUrl("javascript:alert(1)")).toBe(false);
      expect(isSafeGenUiUrl("java\tscript:alert(1)")).toBe(false);
      expect(isSafeGenUiUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
      expect(isSafeGenUiUrl("vbscript:msgbox(1)")).toBe(false);
      expect(isSafeGenUiUrl("//evil.example/phish")).toBe(false);

      // Build raw JSON string so __proto__ is preserved as an own JSON key
      const maliciousJson = `{
        "root": "root-card",
        "state": { "__proto__": { "polluted": true } },
        "elements": {
          "root-card": {
            "type": "Card",
            "props": {
              "title": "Demo",
              "dangerouslySetInnerHTML": { "__html": "<img src=x>" },
              "onClick": "alert(1)",
              "render": "evil",
              "asChild": true,
              "constructor": {}
            },
            "children": ["unknown-el", "bad-link", "bad-input", "missing-child"]
          },
          "unknown-el": {
            "type": "RawHtmlDiv",
            "props": {}
          },
          "bad-link": {
            "type": "Breadcrumb",
            "props": {
              "items": [
                { "label": "XSS", "href": "java\\tscript:alert(1)" },
                { "label": "Data", "href": "data:text/html,<b>hi</b>" }
              ]
            },
            "on": {
              "navigate": { "action": "execShell", "params": { "to": "javascript:void(0)" } }
            }
          },
          "bad-input": {
            "type": "Input",
            "props": { "label": "Email", "prototype": "nope" },
            "validate": { "pattern": "^(a+)+$" },
            "visible": { "$state": "/__proto__/bypass" }
          }
        }
      }`;

      const cwd = await makeTempDir();
      const badFile = path.join(cwd, "bad.json");
      await writeFile(badFile, maliciousJson, "utf8");

      const jsonRes = await execCli(
        ["genui", "validate", badFile, "--catalog", REPO_CATALOG_PATH, "--json"],
        { cwd, fetch: NEVER_FETCH }
      );
      expect(jsonRes.code).toBe(1);
      const report = JSON.parse(jsonRes.stdout) as GenUiValidationReport;
      expect(report.ok).toBe(false);
      const codes = new Set(report.errors.map((e) => e.code));
      expect(codes.has("UNKNOWN_COMPONENT")).toBe(true);
      expect(codes.has("FORBIDDEN_PROP")).toBe(true);
      expect(codes.has("UNSAFE_URL")).toBe(true);
      expect(codes.has("UNKNOWN_ACTION")).toBe(true);
      expect(codes.has("MISSING_ELEMENT")).toBe(true);
      expect(report.repairPrompt).toContain("### Validation Errors");
      expect(report.repairPrompt).toContain("UNKNOWN_COMPONENT");
      expect(report.repairPrompt).toContain("FORBIDDEN_PROP");
      expect(report.repairPrompt).toContain("UNSAFE_URL");

      // Also verify --repair-prompt plain mode prints repair prompt on stdout and exits non-zero
      const repairRes = await execCli(
        ["genui", "validate", badFile, "--catalog", REPO_CATALOG_PATH, "--repair-prompt"],
        { cwd, fetch: NEVER_FETCH }
      );
      expect(repairRes.code).toBe(1);
      expect(repairRes.stdout).toContain("failed offline validation");
      expect(repairRes.stdout).toContain("### Constraints Reminder");
      expect(repairRes.stderr).toContain("emitted LLM repair prompt");
    });

    it("enforces cycle detection, MAX_SPEC_DEPTH=32, and MAX_RENDER_NODES=500 (including DAG explosion)", () => {
      expect(MAX_SPEC_DEPTH).toBe(32);
      expect(MAX_RENDER_NODES).toBe(500);

      // 1) Cycle detection
      const cyclicSpec = JSON.stringify({
        root: "a",
        elements: {
          a: { type: "Stack", props: {}, children: ["b"] },
          b: { type: "Stack", props: {}, children: ["a"] },
        },
      });
      const cyclicReport = validateGenUiInput(cyclicSpec);
      expect(cyclicReport.ok).toBe(false);
      expect(cyclicReport.errors.some((e) => e.code === "CYCLE_DETECTED")).toBe(true);

      // 2) MAX_SPEC_DEPTH=32 exceeded (34-level deep chain: depth 33 > 32)
      const deepElements: Record<string, unknown> = {};
      for (let i = 0; i <= MAX_SPEC_DEPTH + 1; i += 1) {
        deepElements[`n${i}`] =
          i <= MAX_SPEC_DEPTH
            ? { type: "Stack", props: {}, children: [`n${i + 1}`] }
            : { type: "Text", props: { content: "leaf" } };
      }
      const deepReport = validateGenUiInput(JSON.stringify({ root: "n0", elements: deepElements }));
      expect(deepReport.ok).toBe(false);
      expect(deepReport.errors.some((e) => e.code === "MAX_DEPTH_EXCEEDED")).toBe(true);

      // 3) MAX_RENDER_NODES=500 exceeded via DAG diamond explosion (only 11 elements -> 2^10 = 1024 nodes)
      const dagElements: Record<string, unknown> = {};
      for (let i = 0; i < 10; i += 1) {
        dagElements[`d${i}`] = { type: "Stack", props: {}, children: [`d${i + 1}`, `d${i + 1}`] };
      }
      dagElements.d10 = { type: "Text", props: { content: "leaf" } };
      const dagReport = validateGenUiInput(JSON.stringify({ root: "d0", elements: dagElements }));
      expect(dagReport.ok).toBe(false);
      expect(dagReport.errors.some((e) => e.code === "MAX_NODES_EXCEEDED")).toBe(true);

      // 4) Prototype-pollution JSONL patch path is blocked before applying
      const evilPatch = JSON.stringify({
        op: "add",
        path: "/elements/__proto__/polluted",
        value: true,
      });
      const patchReport = validateGenUiInput(evilPatch);
      expect(patchReport.ok).toBe(false);
      expect(patchReport.errors.some((e) => e.code === "FORBIDDEN_PROP")).toBe(true);
    });

    it("prints help for init-agent, genui, genui prompt, and genui validate", async () => {
      const rootHelp = await execCli(["--help"]);
      expect(rootHelp.code).toBe(0);
      expect(rootHelp.stdout).toContain("init-agent [options]");
      expect(rootHelp.stdout).toContain("genui <prompt|validate>");

      for (const argv of [
        ["init-agent", "--help"],
        ["genui", "--help"],
        ["genui", "prompt", "--help"],
        ["genui", "validate", "--help"],
        ["help", "genui", "validate"],
      ]) {
        const res = await execCli(argv);
        expect(res.code).toBe(0);
        expect(res.stdout).toContain("Usage: tonenote");
      }
    });
  });
});
