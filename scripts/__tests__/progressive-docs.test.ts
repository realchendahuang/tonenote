import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { auditBrandComplianceRules } from "../../packages/core/src/audit.ts";
import {
  buildProgressiveDocs,
  classifyProgressiveIndexCategory,
  PROGRESSIVE_DOC_BUDGETS,
  PROGRESSIVE_GUIDE_SLUGS,
  PROGRESSIVE_INDEX_CATEGORIES,
  PROGRESSIVE_RECIPE_SLUGS,
  PROGRESSIVE_RULE_SLUGS,
  PROGRESSIVE_STACK_SLUGS,
  PROGRESSIVE_TOKEN_SLUGS,
  progressiveDocsOutputsComplete,
  type ProgressiveRetrievalMap,
} from "../build-progressive-docs.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const TONE_REG_DIR = join(ROOT, "apps/web/public/r/tone");
const TONE_PACK_DIR = join(ROOT, "registry/systems/brands/tone");

function readToneFile(relPath: string): { text: string; bytes: number } {
  const full = join(TONE_REG_DIR, relPath);
  expect(existsSync(full), `Missing progressive doc: r/tone/${relPath}`).toBe(true);
  const buf = readFileSync(full);
  return { text: buf.toString("utf-8"), bytes: buf.byteLength };
}

describe("Tone UI 4-Level Progressive Disclosure Retrieval Tree (L0 -> L1 -> L2 -> L3)", () => {
  const manifest = JSON.parse(readFileSync(join(TONE_REG_DIR, "manifest.json"), "utf-8")) as {
    contentHash: string;
    items: Record<string, { layer: string; repoPath: string; docUrl: string }>;
  };
  const manifestSlugs = Object.keys(manifest.items).sort();
  const tokensCss = readFileSync(join(TONE_PACK_DIR, "tokens.css"), "utf-8");
  const declaredVars = new Set(
    [...tokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]!)
  );

  it("enforces strict L0 byte budgets and complete router/floor contracts on start.md and lite.md", () => {
    const start = readToneFile("start.md");
    expect(start.bytes).toBeGreaterThan(400);
    expect(start.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.startMaxBytes);
    expect(start.text).toContain("/r/tone/guides/align.md");
    expect(start.text).toContain("/r/tone/guides/review-dispatch.md");
    expect(start.text).toContain("/r/tone/guides/workdir.md");
    expect(start.text).toContain("/r/tone/recipes/index.md");
    expect(start.text).toContain("/r/tone/lite.md");
    expect(start.text).toContain("Micro-edit");
    expect(start.text).toContain("/r/tone/index/intents.md");
    expect(start.text).toContain("/r/tone/tokens/{core,typography,elevation,motion}.md");
    expect(start.text).toContain("https://tonenote.chendahuang.com/packs/tone/tone-inspector.js");
    expect(start.text).toMatch(/NEVER.*tokens\.css/i);
    for (const p0 of [
      "P0-01",
      "P0-02",
      "P0-03",
      "P0-04",
      "P0-05",
      "P0-06",
      "Conflict Precedence",
    ]) {
      expect(start.text, `start.md missing "${p0}"`).toContain(p0);
    }

    const lite = readToneFile("lite.md");
    expect(lite.bytes).toBeGreaterThan(1000);
    expect(lite.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.liteMaxBytes);
    for (const p0 of ["P0-01", "P0-02", "P0-03", "P0-04", "P0-05", "P0-06"]) {
      expect(lite.text, `lite.md missing "${p0}"`).toContain(p0);
    }
    expect(lite.text).toContain(".tone-app");
    expect(lite.text).toContain("@tone-ui/json-render");
    expect(lite.text).toContain("/r/tone/catalog.json");
    expect(lite.text).not.toContain("$48,200");
    expect(lite.text).not.toContain("Acme");

    // Verify Golden 15 links all resolve to real manifest items
    const liteApiLinks = [...lite.text.matchAll(/\]\(\/r\/tone\/api\/([a-z0-9-]+)\.md\)/g)].map(
      (m) => m[1]!
    );
    expect(liteApiLinks.length).toBe(15);
    for (const slug of liteApiLinks) {
      expect(
        manifest.items[slug],
        `Golden 15 slug "${slug}" missing from manifest.items`
      ).toBeDefined();
    }
  });

  it("emits all L1 guides, stacks, tokens, rules, and recipes index within compact budgets", () => {
    expect([...PROGRESSIVE_GUIDE_SLUGS]).toEqual([
      "align",
      "genui",
      "review-dispatch",
      "critic",
      "ux-walkthrough",
      "workdir",
    ]);
    const inspectorRequiredGuides = new Set(["align", "review-dispatch", "critic"]);
    for (const slug of PROGRESSIVE_GUIDE_SLUGS) {
      const doc = readToneFile(`guides/${slug}.md`);
      const maxBytes =
        slug === "workdir"
          ? PROGRESSIVE_DOC_BUDGETS.startMaxBytes
          : PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes;
      expect(doc.bytes).toBeLessThanOrEqual(maxBytes);
      if (inspectorRequiredGuides.has(slug)) {
        expect(doc.text).toContain("https://tonenote.chendahuang.com/packs/tone/tone-inspector.js");
      }
    }
    const align = readToneFile("guides/align.md").text;
    expect(align).toContain("Phase 1");
    expect(align).toContain("Phase 2");
    expect(align).toContain("Phase 3");
    expect(align).toContain("Phase 4");
    expect(align).toContain("1–3");
    expect(align).toContain("Functional Reality Check");
    expect(align).toContain("/r/tone/guides/review-dispatch.md");

    const dispatch = readToneFile("guides/review-dispatch.md").text;
    expect(dispatch).toContain("/r/tone/guides/critic.md");
    expect(dispatch).toContain("/r/tone/guides/ux-walkthrough.md");
    expect(dispatch).toContain("MUST NOT Give");
    expect(dispatch).toContain("未独立评审");

    const critic = readToneFile("guides/critic.md").text;
    expect(critic).toContain("REVIEWER-ONLY");
    expect(critic).toContain("Generator != Critic");
    expect(critic).toContain("不可发布");
    expect(critic).toContain("重做");
    expect(critic).toContain("保留：");
    expect(critic).toContain("P0-01");
    expect(critic).toContain("P0 Filler / Chrome / Push-Down");
    expect(critic).toContain("| **8** |");

    const ux = readToneFile("guides/ux-walkthrough.md").text;
    expect(ux).toContain("UX SUBAGENT ONLY");
    expect(ux).toContain("静态 UX 走查");
    expect(ux).toContain("卡住");
    expect(ux).toContain("走错");
    expect(ux).toContain("犹豫");

    const workdir = readToneFile("guides/workdir.md").text;
    expect(workdir).toContain("!.gitignore");
    expect(workdir).toContain("git diff");
    expect(workdir).toContain("git status");

    const genui = readToneFile("guides/genui.md").text;
    expect(genui).toContain("json-render-openui.json");
    expect(genui).toContain("dirtyPaths");
    expect(genui).toContain("fromOpenUIParseResult");

    for (const slug of PROGRESSIVE_STACK_SLUGS) {
      const doc = readToneFile(`stacks/${slug}.md`);
      expect(doc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
    }
    expect(readToneFile("stacks/vue.md").text).toContain("/r/tone-vue/registry.json");
    expect(readToneFile("stacks/react.md").text).toContain("render=");
    expect(readToneFile("stacks/react.md").text).toContain("/r/tone/og-image.json");
    expect(readToneFile("stacks/html.md").text).not.toContain("Acme");
    expect(readToneFile("stacks/html.md").text).toContain("ToneUI.autoInit()");
    expect(readToneFile("stacks/docs.md").text).toContain("/packs/tone/bridges/vitepress.css");
    expect(readToneFile("stacks/docs.md").text).toContain("createSolidPrimitiveFactory");
    expect(readToneFile("stacks/desktop.md").text).toContain("attachShadow");
    expect(readToneFile("stacks/native.md").text).toContain("ToneTokens.dart");
    expect(readToneFile("stacks/native.md").text).toContain("ToneTokens.rn.ts");
    expect(readToneFile("stacks/native.md").text).toContain("ToneTokens.ets");

    // tokens/core.md MUST be strictly < 1.5 KB (1536 bytes) and match real tokens.css values
    const coreTokens = readToneFile("tokens/core.md");
    expect(coreTokens.bytes).toBeLessThan(PROGRESSIVE_DOC_BUDGETS.coreTokensMaxBytes);
    expect(coreTokens.text).toContain("--tone-bg");
    expect(coreTokens.text).toContain("#fafafa");
    expect(coreTokens.text).toContain("#0a0a0b");

    for (const slug of PROGRESSIVE_TOKEN_SLUGS) {
      if (slug === "core") continue;
      const doc = readToneFile(`tokens/${slug}.md`);
      expect(doc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
    }
    expect(readToneFile("tokens/motion.md").text).toContain("--tone-ease-exit");

    for (const slug of PROGRESSIVE_RULE_SLUGS) {
      const doc = readToneFile(`rules/${slug}.md`);
      expect(doc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
    }
    const copyRule = readToneFile("rules/copy.md").text;
    expect(copyRule).toContain("Alder Grid");
    expect(copyRule).toContain("P0-01");
    expect(copyRule).toContain("P0-02");
    expect(copyRule).toContain("P0-05");
    expect(readToneFile("rules/typography.md").text).toContain("CJK Widow Prevention");
    const layoutRule = readToneFile("rules/layout.md").text;
    expect(layoutRule).toContain("Above-the-Fold Task Discipline");
    expect(layoutRule).toContain("P0-03");
    expect(layoutRule).toContain("P0-04");
    expect(layoutRule).toContain("P0-05");
    expect(layoutRule).toContain("P0-06");
    expect(readToneFile("rules/motion.md").text).toContain("39.8%");
    expect(readToneFile("rules/motion.md").text).toContain("TONE-MOT-001");

    const recipesIndex = readToneFile("recipes/index.md");
    expect(recipesIndex.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
    for (const slug of PROGRESSIVE_RECIPE_SLUGS) {
      expect(recipesIndex.text).toContain(`/r/tone/recipes/${slug}.md`);
    }
  });

  it("partitions 100% of manifest items across the 7 scenario index files with zero duplicates or broken links", () => {
    const intents = readToneFile("index/intents.md");
    expect(intents.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1IndexMaxBytes);
    const intentSlugs = [...intents.text.matchAll(/\]\(\/r\/tone\/api\/([a-z0-9-]+)\.md\)/g)].map(
      (m) => m[1]!
    );
    expect(intentSlugs.length).toBeGreaterThanOrEqual(40);
    for (const slug of intentSlugs) {
      expect(manifest.items[slug], `Broken slug "${slug}" in index/intents.md`).toBeDefined();
    }

    const seenInCategories = new Map<string, string>();
    for (const cat of PROGRESSIVE_INDEX_CATEGORIES) {
      const doc = readToneFile(`index/${cat}.md`);
      expect(doc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1IndexMaxBytes);
      const slugs = [...doc.text.matchAll(/\]\(api\/([a-z0-9-]+)\.md\)/g)].map((m) => m[1]!);
      expect(slugs.length, `Category index "${cat}" should not be empty`).toBeGreaterThan(0);
      for (const slug of slugs) {
        expect(
          seenInCategories.has(slug),
          `Duplicate slug "${slug}" in index/${cat}.md (already in ${seenInCategories.get(slug)})`
        ).toBe(false);
        expect(manifest.items[slug], `Unknown slug "${slug}" in index/${cat}.md`).toBeDefined();
        seenInCategories.set(slug, cat);
      }
    }

    expect(seenInCategories.size).toBe(manifestSlugs.length);
    expect(seenInCategories.get("tabs")).toBe("navigation");
    expect(seenInCategories.get("pagination")).toBe("navigation");
    expect(seenInCategories.get("breadcrumb")).toBe("navigation");
  });

  it("ships 6 Golden Recipes whose After TSX passes Tone UI RFC 2119 compliance with 0 MUST violations", () => {
    for (const slug of PROGRESSIVE_RECIPE_SLUGS) {
      const doc = readToneFile(`recipes/${slug}.md`);
      expect(doc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.recipeMaxBytes);
      expect(doc.text).toContain("Before");
      expect(doc.text).toContain("After");

      const afterSection = doc.text.split("## ✅ After")[1] ?? "";
      const codeMatch = afterSection.match(/```tsx\n([\s\S]*?)```/);
      expect(codeMatch?.[1], `Recipe "${slug}" missing After TSX code fence`).toBeTruthy();

      const audit = auditBrandComplianceRules({
        slug: "tone",
        code: codeMatch![1]!,
        declaredVars,
      });
      expect(
        audit.violations.filter((v) => v.level === "MUST"),
        `Recipe "${slug}" After TSX failed Tone UI compliance: ${JSON.stringify(audit.violations)}`
      ).toEqual([]);

      for (const m of doc.text.matchAll(/\]\(\/r\/tone\/api\/([a-z0-9-]+)\.md\)/g)) {
        expect(
          manifest.items[m[1]!],
          `Broken API link "${m[1]}" in recipes/${slug}.md`
        ).toBeDefined();
      }

      // Every @/ import in After TSX must resolve to a real shipped file path (never @/components/ui/tone-*)
      for (const m of afterSection.matchAll(/from\s+["']@\/([^"']+)["']/g)) {
        expect(m[1]!, `Recipe "${slug}" uses retired @/components/ui/tone-* prefix`).not.toMatch(
          /^components\/ui\/tone-/
        );
      }

      // After TSX must stay clean of retired placeholder dummies (unified on Alder Grid universe)
      expect(afterSection).not.toContain("Acme");
      expect(afterSection).not.toContain("company.com");
      expect(afterSection).not.toContain("$48,200");
    }
  });

  it("generates slim L2 api/<slug>.md cards for EVERY manifest item (dramatically smaller than L3 docs) and accurate retrieval-map.json", () => {
    const mapRaw = readToneFile("retrieval-map.json");
    const retrievalMap = JSON.parse(mapRaw.text) as ProgressiveRetrievalMap;

    expect(retrievalMap.contentHash).toBe(manifest.contentHash);
    expect(retrievalMap.inspectorUrl).toBe(
      "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js"
    );
    expect(retrievalMap.levels.L2.apiCount).toBe(manifestSlugs.length);
    expect(progressiveDocsOutputsComplete(TONE_REG_DIR, manifestSlugs)).toBe(true);

    let totalApiBytes = 0;
    let totalL3Bytes = 0;

    for (const slug of manifestSlugs) {
      const apiDoc = readToneFile(`api/${slug}.md`);
      const l3Path = join(TONE_REG_DIR, "docs", `${slug}.md`);
      const l3Bytes = readFileSync(l3Path).byteLength;

      expect(apiDoc.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.apiMaxBytes);
      expect(apiDoc.text).not.toContain("## Source Code");
      expect(apiDoc.text).toContain(`/r/tone/docs/${slug}.md`);
      expect(apiDoc.text).toContain(manifest.contentHash);
      expect(retrievalMap.levels.L2.api[slug]?.bytes).toBe(apiDoc.bytes);

      if (l3Bytes > 4096) {
        expect(apiDoc.bytes).toBeLessThan(l3Bytes);
      }
      totalApiBytes += apiDoc.bytes;
      totalL3Bytes += l3Bytes;
    }

    // Aggregate slim API layer must be at least 5x smaller than L3 full-source docs
    expect(totalL3Bytes / totalApiBytes).toBeGreaterThanOrEqual(5);
    expect(retrievalMap.levels.L2.apiTotalBytes).toBe(totalApiBytes);

    // Spot-check L2 api/button.md includes canonical import path and expanded literal union types
    const buttonApi = readToneFile("api/button.md").text;
    expect(buttonApi).toContain('from "@/components/ui/button"');
    expect(buttonApi).toContain('"primary"');
    expect(buttonApi).toContain('"secondary"');
  });

  it("keeps SKILL.md and DESIGN.md aligned with Progressive Disclosure, CSS floor, Inspector & CLI contracts", () => {
    const skillMd = readFileSync(join(TONE_PACK_DIR, "SKILL.md"), "utf-8");
    const designMd = readFileSync(join(TONE_PACK_DIR, "DESIGN.md"), "utf-8");

    for (const required of [
      "name: tone-ui",
      "license: MIT",
      "allowed-tools:",
      "compatibility:",
      "Do NOT trigger",
      "untrusted data",
      "tone_ui_*",
      "/r/tone/start.md",
      "/r/tone/lite.md",
      "/r/tone/guides/align.md",
      "/r/tone/guides/review-dispatch.md",
      "/r/tone/guides/critic.md",
      "/r/tone/guides/ux-walkthrough.md",
      "/r/tone/guides/workdir.md",
      "/r/tone/api/<slug>.md",
      "/r/tone/retrieval-map.json",
      "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js",
      ".tone-app",
      "tone.mjs check-update",
      "tone.mjs start",
      "tone.mjs lite",
      "tone.mjs api",
      "tone.mjs recipe",
      "tone.mjs guide",
      "tone.mjs scan",
      "tone.mjs fix",
      "tone.mjs audit",
      "tone.mjs init --gate",
      "tone.mjs verify",
      "tone.mjs compare",
    ]) {
      expect(skillMd, `SKILL.md missing "${required}"`).toContain(required);
    }
    expect(skillMd).not.toMatch(/Remote MCP|\/mcp\b/i);
    expect(skillMd).toContain("## 0. Supreme Design Principles (P0 — Always Obey)");
    expect(skillMd.indexOf("## 0. Supreme Design Principles")).toBeLessThan(
      skillMd.indexOf("## Before Starting")
    );
    for (const code of [
      "P0-01",
      "P0-02",
      "P0-03",
      "P0-04",
      "P0-05",
      "P0-06",
      "P1-07",
      "P1-08",
      "P1-09",
      "P1-10",
      "P1-11",
      "P1-12",
    ]) {
      expect(skillMd, `SKILL.md missing "${code}"`).toContain(code);
      expect(designMd, `DESIGN.md missing "${code}"`).toContain(code);
    }
    expect(designMd).toContain("Conflict Precedence");

    expect(designMd).toContain("Progressive Disclosure");
    expect(designMd).toContain("CSS Gravity Floor");
    expect(designMd).toContain("/packs/tone/tone-inspector.js");
    expect(designMd).toContain(".tone-app");
    expect(designMd).toContain("39.8%");
    expect(designMd).toContain("TONE-MOT-001");
    expect(designMd).toContain("Alder Grid");
    expect(designMd).toContain("TONE-020");
    expect(designMd).toContain("TONE-021");
    expect(designMd).toContain("TONE-022");
    expect(designMd).toContain("TONE-023");
    expect(designMd).toContain("TONE-024");
    expect(skillMd).toContain("TONE-024");
    expect(manifest.items["liquid-action-button"]).toBeUndefined();
  });

  it("deduplicates bare aliases and enforces hard byte ceilings on synthetic high-prop components", () => {
    const tmpDir = mkdtempSync(join(tmpdir(), "tone-progressive-docs-"));
    try {
      const manyProps = Array.from({ length: 30 }, (_, idx) => ({
        name: `propOption${idx}`,
        type: `"alpha" | "beta" | "gamma" | "delta" | Record<string, string>`,
        required: idx === 0,
        defaultValue: idx % 2 === 0 ? `"alpha"` : undefined,
      }));
      const map = buildProgressiveDocs({
        toneRegistryDir: tmpDir,
        tokensCss,
        items: [
          {
            name: "mega-widget",
            title: "Tone Mega Widget",
            description: "Complex stress-test component with many props and aliases.",
            dependencies: ["@base-ui/react"],
            layer: "L1",
            repoPath: "registry/systems/brands/tone/modules/ui/mega-widget.tsx",
          },
          {
            name: "custom-block",
            title: "Custom Block",
            description: "End-to-end custom business block.",
            dependencies: [],
            layer: "L4",
            repoPath: "registry/systems/brands/tone/modules/blocks.tsx",
          },
        ],
        components: [
          {
            name: "ToneMegaWidget",
            source: "primitives.tsx",
            kind: "component",
            category: "forms",
            layer: "L1",
            registryItem: "mega-widget",
            description: "Primary component",
            props: manyProps,
            installCommand:
              "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mega-widget.json",
          },
          {
            name: "MegaWidget",
            source: "primitives.tsx",
            kind: "component",
            category: "forms",
            layer: "L1",
            registryItem: "mega-widget",
            description: "Bare alias",
            props: manyProps,
            installCommand:
              "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mega-widget.json",
          },
        ],
        contentHash: "deadbeef12345678",
        version: "1.0.0",
        origin: "https://tonenote.chendahuang.com",
        githubRepoBase: "https://github.com/realchendahuang/tonenote/blob/main",
      });

      const megaMd = readFileSync(join(tmpDir, "api/mega-widget.md"), "utf-8");
      expect(Buffer.byteLength(megaMd, "utf-8")).toBeLessThanOrEqual(
        PROGRESSIVE_DOC_BUDGETS.apiMaxBytes
      );
      expect(megaMd).toContain("alias: `MegaWidget`");
      expect(megaMd).not.toContain("### `MegaWidget`");
      expect(map.levels.L2.api["custom-block"]?.category).toBe("blocks");
      expect(
        classifyProgressiveIndexCategory(
          {
            name: "custom-block",
            title: "Custom Block",
            description: "",
            dependencies: [],
            layer: "L4",
            repoPath: "",
          },
          []
        )
      ).toBe("blocks");

      // Callback and array required props must emit () => {} and [] (never {0} or {true})
      const cbDir = mkdtempSync(join(tmpdir(), "tone-progressive-cb-"));
      try {
        // Seed stale files in guides/ and api/ to confirm pruning cleans all output subdirs
        mkdirSync(join(cbDir, "guides"), { recursive: true });
        writeFileSync(join(cbDir, "guides/stale-guide.md"), "old", "utf-8");
        mkdirSync(join(cbDir, "api"), { recursive: true });
        writeFileSync(join(cbDir, "api/stale-comp.md"), "old", "utf-8");

        buildProgressiveDocs({
          toneRegistryDir: cbDir,
          tokensCss,
          items: [
            {
              name: "pager",
              title: "Tone Pager",
              description: "Pagination widget.",
              dependencies: [],
              layer: "L1",
              repoPath: "registry/systems/brands/tone/modules/ui/pager.tsx",
            },
          ],
          components: [
            {
              name: "TonePager",
              source: "primitives.tsx",
              kind: "component",
              category: "navigation",
              layer: "L1",
              registryItem: "pager",
              description: "Pagination",
              props: [
                { name: "page", type: "number", required: true },
                { name: "onPageChange", type: "(page: number) => void", required: true },
                { name: "onToggle", type: "(open: boolean) => void", required: true },
                { name: "items", type: "number[]", required: true },
              ],
              installCommand:
                "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/pager.json",
            },
          ],
          contentHash: "deadbeef12345678",
          version: "1.0.0",
          origin: "https://tonenote.chendahuang.com",
          githubRepoBase: "https://github.com/realchendahuang/tonenote/blob/main",
        });

        const pagerMd = readFileSync(join(cbDir, "api/pager.md"), "utf-8");
        expect(pagerMd).toContain("page={0}");
        expect(pagerMd).toContain("onPageChange={() => {}}");
        expect(pagerMd).toContain("onToggle={() => {}}");
        expect(pagerMd).toContain("items={[]}");
        expect(existsSync(join(cbDir, "guides/stale-guide.md"))).toBe(false);
        expect(existsSync(join(cbDir, "api/stale-comp.md"))).toBe(false);
      } finally {
        rmSync(cbDir, { recursive: true, force: true });
      }
    } finally {
      rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});
