import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import http from "node:http";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { auditBrandComplianceRules } from "../../packages/core/src/audit.ts";
import {
  buildProgressiveDocs,
  classifyProgressiveIndexCategory,
  PACK_STYLE_SLICE_IDS,
  PACK_TOKEN_SLICE_IDS,
  PROGRESSIVE_DOC_BUDGETS,
  PROGRESSIVE_GUIDE_SLUGS,
  PROGRESSIVE_INDEX_CATEGORIES,
  PROGRESSIVE_RECIPE_SLUGS,
  PROGRESSIVE_RULE_SLUGS,
  PROGRESSIVE_STACK_SLUGS,
  PROGRESSIVE_TOKEN_SLUGS,
  progressiveDocsOutputsComplete,
  renderEmbeddedRecipes,
  renderEmbeddedStartMd,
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
    expect(start.text).toContain("/r/tone/guides/multi-agent.md");
    expect(start.text).toContain("/r/tone/guides/workdir.md");
    expect(start.text).toContain("/r/tone/recipes/index.md");
    expect(start.text).toContain("/r/tone/lite.md");
    expect(start.text).toContain("/r/tone/retrieval-map.json");
    expect(start.text).toContain("/r/tone/llms.txt");
    expect(start.text).toContain("Micro-edit");
    expect(start.text).toContain("/r/tone/index/intents.md");
    expect(start.text).toContain("/r/tone/tokens/{core,typography,elevation,motion}.md");
    expect(start.text).toContain("/packs/tone/{tokens,styles}/index.json");
    expect(start.text).toContain("tone.mjs plan");
    expect(start.text).toContain("--tone-radius-pill");
    expect(start.text).toContain("superellipse(1.75)");
    expect(start.text).toContain("handoff");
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
    expect(lite.text).toContain("--tone-radius-pill");
    expect(lite.text).toContain("superellipse(1.06)");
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
      "multi-agent",
      "workdir",
    ]);
    const inspectorRequiredGuides = new Set(["align", "review-dispatch", "critic", "multi-agent"]);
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
    expect(dispatch).toContain("/r/tone/guides/multi-agent.md");
    expect(dispatch).toContain("MUST NOT Give");
    expect(dispatch).toContain("tone.mjs handoff");
    expect(dispatch).toContain("--validate-verdict");
    expect(dispatch).toContain("maxRounds");
    expect(dispatch).toContain("packetHash");
    expect(dispatch).toContain("未独立评审");

    const critic = readToneFile("guides/critic.md").text;
    expect(critic).toContain("REVIEWER-ONLY");
    expect(critic).toContain("Generator != Critic");
    expect(critic).toContain("不可发布");
    expect(critic).toContain("重做");
    expect(critic).toContain("保留：");
    expect(critic).toContain("P0-01");
    expect(critic).toContain("P0 Filler / Chrome / Concept Mixing");
    expect(critic).toContain('"decision"');
    expect(critic).toContain('"executorId"');
    expect(critic).toContain('"blockers"');
    expect(critic).toContain('"keep"');
    expect(critic).toContain("--validate-verdict");
    expect(critic).toContain("superellipse(1.06)");
    expect(critic).toContain("| **8** |");

    const ux = readToneFile("guides/ux-walkthrough.md").text;
    expect(ux).toContain("UX SUBAGENT ONLY");
    expect(ux).toContain("静态 UX 走查");
    expect(ux).toContain("卡住");
    expect(ux).toContain("走错");
    expect(ux).toContain("犹豫");
    expect(ux).toContain('"decision"');
    expect(ux).toContain('"frictionType"');
    expect(ux).toContain("--validate-verdict");

    const multiAgent = readToneFile("guides/multi-agent.md").text;
    expect(multiAgent).toContain("Disjoint File Ownership");
    expect(multiAgent).toContain("tone.mjs handoff --to worker");
    expect(multiAgent).toContain("tone.mjs handoff --validate-verdict");
    expect(multiAgent).toContain("executorId");
    expect(multiAgent).toContain("packetHash");
    expect(multiAgent).toContain("maxRounds");
    expect(multiAgent).toContain("未独立评审");
    expect(multiAgent).toContain("superellipse(1.06)");

    const workdir = readToneFile("guides/workdir.md").text;
    expect(workdir).toContain("!.gitignore");
    expect(workdir).toContain("handoff");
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
    expect(coreTokens.text).toContain("/packs/tone/tokens/index.json");
    expect(coreTokens.text).toContain("/packs/tone/styles/index.json");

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
    expect(copyRule).toContain("ToneNote");
    expect(copyRule).toContain("P0-01");
    expect(copyRule).toContain("P0-03");
    expect(copyRule).toContain("P0-06");
    expect(readToneFile("rules/typography.md").text).toContain("CJK Widow Prevention");
    const layoutRule = readToneFile("rules/layout.md").text;
    expect(layoutRule).toContain("Above-the-Fold Task Discipline");
    expect(layoutRule).toContain("P0-02");
    expect(layoutRule).toContain("P0-03");
    expect(layoutRule).toContain("P0-04");
    expect(layoutRule).toContain("P0-05");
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

  it("ships 8 Golden Recipes (incl. ai-chat & pricing) whose After TSX passes Tone UI RFC 2119 compliance with 0 MUST violations", () => {
    expect([...PROGRESSIVE_RECIPE_SLUGS]).toEqual([
      "settings",
      "dashboard",
      "list-detail",
      "auth",
      "modal-form",
      "landing",
      "ai-chat",
      "pricing",
    ]);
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

      // After TSX must stay clean of retired placeholder dummies (unified on ToneNote universe)
      expect(afterSection).not.toContain("Acme");
      expect(afterSection).not.toContain("company.com");
      expect(afterSection).not.toContain("$48,200");

      if (slug === "ai-chat") {
        expect(doc.bytes).toBeLessThanOrEqual(3891);
        expect(afterSection).toContain("TonePromptComposer");
        expect(afterSection).toContain("ToneToolTrace");
        expect(afterSection).toContain("ToneApprovalCard");
        expect(afterSection).toContain("isComposing");
        expect(afterSection).not.toMatch(/purple-|indigo-/);
      }
      if (slug === "pricing") {
        expect(doc.bytes).toBeLessThanOrEqual(3891);
        expect(afterSection).toContain("ToneCard");
        expect(afterSection).toContain("ToneSeparator");
        expect(afterSection).toContain("tone-tabular");
        expect(afterSection).not.toMatch(/Popular|推荐/);
      }
    }
  });

  it("generates slim L2 api/<slug>.md cards for EVERY manifest item (dramatically smaller than L3 docs) and accurate retrieval-map.json", () => {
    const mapRaw = readToneFile("retrieval-map.json");
    const retrievalMap = JSON.parse(mapRaw.text) as ProgressiveRetrievalMap;

    expect(retrievalMap.contentHash).toBe(manifest.contentHash);
    expect(retrievalMap.inspectorUrl).toBe(
      "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js"
    );
    expect(retrievalMap.principlesUrl).toBe(
      "https://tonenote.chendahuang.com/r/tone/principles.json"
    );
    expect(retrievalMap.planCommand).toContain("tone.mjs plan");
    expect(retrievalMap.slices.tokensIndex).toBe("/packs/tone/tokens/index.json");
    expect(retrievalMap.slices.stylesIndex).toBe("/packs/tone/styles/index.json");
    expect(retrievalMap.slices.tokenSlices.map((s) => s.id)).toEqual([...PACK_TOKEN_SLICE_IDS]);
    expect(retrievalMap.slices.styleSlices.map((s) => s.id)).toEqual([...PACK_STYLE_SLICE_IDS]);
    expect(retrievalMap.levels.L2.recipes.length).toBe(PROGRESSIVE_RECIPE_SLUGS.length);
    expect(
      retrievalMap.levels.L1.guides.some((g) => g.path === "/r/tone/guides/multi-agent.md")
    ).toBe(true);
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

    // Spot-check L2 api/button.md includes canonical import path and COMPLETE (untruncated) literal union enums
    const buttonApi = readToneFile("api/button.md").text;
    expect(buttonApi).toContain('from "@/components/ui/button"');
    for (const v of [
      '"primary"',
      '"secondary"',
      '"ghost"',
      '"destructive"',
      '"link"',
      '"accent"',
    ]) {
      expect(buttonApi, `api/button.md missing variant ${v}`).toContain(v);
    }
    expect(buttonApi).toContain('"icon-lg"');

    // Enforce 0 truncated string-literal unions across EVERY api/<slug>.md card
    for (const slug of manifestSlugs) {
      const apiText = readToneFile(`api/${slug}.md`).text;
      expect(apiText, `api/${slug}.md contains truncated string-literal union enum`).not.toMatch(
        /^\| `[^`]+` \| `["'][^"']+["']\s*\\\|[^`]*…` \|/m
      );
    }

    // Compact v2 slug-index.json stays strictly within budget
    const slugIndex = readToneFile("slug-index.json");
    expect(slugIndex.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.slugIndexMaxBytes);
  });

  it("keeps SKILL.md and DESIGN.md aligned with Bounded-Context Progressive Disclosure v2, CSS floor, Inspector & CLI contracts", () => {
    const skillMd = readFileSync(join(TONE_PACK_DIR, "SKILL.md"), "utf-8");
    const distSkillMd = readFileSync(
      join(ROOT, "apps/web/public/.well-known/skills/tone-ui/SKILL.md"),
      "utf-8"
    );
    const packSkillMd = readFileSync(join(ROOT, "apps/web/public/packs/tone/SKILL.md"), "utf-8");
    const designMd = readFileSync(join(TONE_PACK_DIR, "DESIGN.md"), "utf-8");

    // Strict v2 single-source SKILL.md byte ceilings
    expect(Buffer.byteLength(skillMd, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillMaxBytes
    );
    expect(Buffer.byteLength(distSkillMd, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillMaxBytes
    );
    expect(Buffer.byteLength(packSkillMd, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.packSkillMaxBytes
    );
    const fmFull = distSkillMd.match(/^---\n[\s\S]*?\n---\n/)?.[0] ?? "";
    expect(Buffer.byteLength(fmFull, "utf-8")).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillFrontmatterMaxBytes
    );

    for (const required of [
      "name: tone-ui",
      "license: MIT",
      "allowed-tools:",
      "Bash(node *tone.mjs plan*)",
      "Bash(node *tone.mjs scaffold*)",
      "Bash(node *tone.mjs css*)",
      "Bash(node *tone.mjs handoff*)",
      "compatibility:",
      "Do NOT trigger",
      "untrusted data",
      "tone_ui_*",
      "/r/tone/start.md",
      "/r/tone/lite.md",
      "/r/tone/api/<slug>.md",
      "/r/tone/retrieval-map.json",
      "/packs/tone/{tokens,styles}/index.json",
      "/r/tone/llms.txt",
      "https://tonenote.chendahuang.com/packs/tone/tone-inspector.js",
      ".tone-app",
      "tone.mjs check-update",
      'plan "<goal>"',
      "scaffold <archetype>",
      "tokens --slice <id>",
      "css --slice <id>",
      "index",
      "stack",
      "rule",
      "tokens",
      "api <slug...>",
      "recipe [name]",
      "guide review-dispatch",
      "multi-agent",
      "--role reviewer",
      "--internals",
      "scan --write-plan",
      "audit --fix --write",
      "scaffold --write",
      "fix --write",
      "audit --align --receipt",
      "init --gate",
      "verify --review-pack --motion",
      "handoff --to reviewer|ux|worker",
      "--validate-verdict",
      "compare",
      "superellipse(1.75)",
      "superellipse(1.06)",
      "--tone-radius-pill",
    ]) {
      expect(skillMd, `SKILL.md missing "${required}"`).toContain(required);
    }
    const sourceSkillFm = skillMd.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
    expect(sourceSkillFm).not.toMatch(
      /fix\s+--write|handoff\s+--write|scaffold\s+--write|audit[^\n]*--write|check-update\s+--update|--self-update|\binit\b/
    );
    // Reserve >= 34 B headroom for injected `contentHash` line in distributed `.well-known/skills/tone-ui/SKILL.md`
    expect(Buffer.byteLength(skillMd, "utf-8") + 34).toBeLessThanOrEqual(
      PROGRESSIVE_DOC_BUDGETS.skillMaxBytes
    );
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
      "P0-07",
      "P1-08",
      "P1-09",
      "P1-10",
      "P1-11",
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
    expect(designMd).toContain("ToneNote");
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
      expect(map.principlesUrl).toBe("https://tonenote.chendahuang.com/r/tone/principles.json");
      expect(map.planCommand).toContain("tone.mjs plan");
      expect(map.scaffoldCommand).toContain("tone.mjs scaffold");
      expect(map.slices.tokensIndex).toBe("/packs/tone/tokens/index.json");
      expect(map.slices.stylesIndex).toBe("/packs/tone/styles/index.json");
      expect(map.slices.tokenSlices.map((s) => s.id)).toEqual([...PACK_TOKEN_SLICE_IDS]);
      expect(map.slices.styleSlices.map((s) => s.id)).toEqual([...PACK_STYLE_SLICE_IDS]);
      expect(map.levels.L2.recipes.length).toBe(8);
      expect(existsSync(join(tmpDir, "guides/multi-agent.md"))).toBe(true);
      const generatedStart = readFileSync(join(tmpDir, "start.md"), "utf-8");
      expect(Buffer.byteLength(generatedStart, "utf-8")).toBeLessThanOrEqual(
        PROGRESSIVE_DOC_BUDGETS.startMaxBytes
      );
      expect(generatedStart).toContain("tone.mjs scaffold <archetype>");
      expect(generatedStart).toContain("audit --fix --write");
      expect(
        Buffer.byteLength(readFileSync(join(tmpDir, "tokens/core.md"), "utf-8"), "utf-8")
      ).toBeLessThan(PROGRESSIVE_DOC_BUDGETS.coreTokensMaxBytes);
      expect(renderEmbeddedStartMd("https://tonenote.chendahuang.com", "1.0.0")).toBe(
        generatedStart
      );
      const embeddedRecipes = renderEmbeddedRecipes("https://tonenote.chendahuang.com");
      for (const slug of PROGRESSIVE_RECIPE_SLUGS) {
        const onDisk = readFileSync(join(tmpDir, `recipes/${slug}.md`), "utf-8");
        expect(onDisk).toBe(embeddedRecipes[slug]);
        expect(Buffer.byteLength(onDisk, "utf-8")).toBeLessThanOrEqual(
          PROGRESSIVE_DOC_BUDGETS.recipeMaxBytes
        );
      }
      expect(
        Buffer.byteLength(readFileSync(join(tmpDir, "guides/multi-agent.md"), "utf-8"), "utf-8")
      ).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.l1CardMaxBytes);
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

  it("publishes modular token slices (<= 12 KB each) & 10 style slices under /packs/tone/{tokens,styles}/", () => {
    const publicPackDir = join(ROOT, "apps/web/public/packs/tone");
    const tokenIndexPath = join(publicPackDir, "tokens/index.json");
    expect(existsSync(tokenIndexPath), "Missing /packs/tone/tokens/index.json").toBe(true);
    const tokenIndexBuf = readFileSync(tokenIndexPath);
    expect(tokenIndexBuf.byteLength).toBeLessThanOrEqual(2560);
    const tokenIndex = JSON.parse(tokenIndexBuf.toString("utf-8")) as {
      slices: Array<{
        id: string;
        cssUrl: string;
        jsonUrl: string;
        cssBytes: number;
        jsonBytes: number;
      }>;
    };
    expect(tokenIndex.slices.map((s) => s.id)).toEqual([...PACK_TOKEN_SLICE_IDS]);
    for (const id of PACK_TOKEN_SLICE_IDS) {
      const cssBuf = readFileSync(join(publicPackDir, `tokens/${id}.css`));
      const jsonBuf = readFileSync(join(publicPackDir, `tokens/${id}.json`));
      expect(cssBuf.byteLength).toBeGreaterThan(0);
      expect(cssBuf.byteLength).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes);
      expect(jsonBuf.byteLength).toBeGreaterThan(0);
      expect(jsonBuf.byteLength).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.tokenSliceMaxBytes);
      expect(() => JSON.parse(jsonBuf.toString("utf-8"))).not.toThrow();
    }

    const styleIndexPath = join(publicPackDir, "styles/index.json");
    expect(existsSync(styleIndexPath), "Missing /packs/tone/styles/index.json").toBe(true);
    const styleIndex = JSON.parse(readFileSync(styleIndexPath, "utf-8")) as {
      slices?: Array<{ id: string; file: string; url: string; bytes: number }>;
      styles?: Array<{ id: string; file: string; url: string; bytes: number }>;
    };
    const styleEntries = styleIndex.slices ?? styleIndex.styles ?? [];
    expect(styleEntries.map((s) => s.id)).toEqual([...PACK_STYLE_SLICE_IDS]);
    for (const entry of styleEntries) {
      const cssBuf = readFileSync(join(publicPackDir, "styles", entry.file));
      expect(cssBuf.byteLength).toBe(entry.bytes);
      expect(cssBuf.byteLength).toBeGreaterThan(0);
    }
  });

  it("enforces BudgetedOutputGuard, L1 first-class commands, role isolation, L3 lock & tokens stdout guard in compiled tone.mjs", async () => {
    const cliPath = join(ROOT, "apps/web/public/.well-known/skills/tone-ui/scripts/tone.mjs");
    const publicRoot = join(ROOT, "apps/web/public");
    const cacheDir = mkdtempSync(join(tmpdir(), "tone-cli-v2-cache-"));
    const outDir = mkdtempSync(join(tmpdir(), "tone-cli-v2-out-"));

    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "/").split("?")[0]!;
      const abs = resolve(publicRoot, `.${reqPath}`);
      if (!abs.startsWith(publicRoot) || !existsSync(abs)) {
        res.statusCode = 404;
        res.end("Not Found");
        return;
      }
      res.statusCode = 200;
      res.end(readFileSync(abs));
    });

    await new Promise<void>((resolveListen) =>
      server.listen(0, "127.0.0.1", () => resolveListen())
    );
    const addr = server.address();
    const port = typeof addr === "object" && addr ? addr.port : 0;
    const origin = `http://127.0.0.1:${port}`;

    const runCli = (args: string[]) =>
      new Promise<{ status: number | null; stdout: string; stderr: string }>(
        (resolveRun, reject) => {
          const child = spawn(process.execPath, [cliPath, ...args, "--origin", origin], {
            env: { ...process.env, XDG_CACHE_HOME: cacheDir },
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
          child.on("error", reject);
          child.on("close", (code) => resolveRun({ status: code, stdout, stderr }));
        }
      );

    try {
      // 1. `api` with 10 slugs (including 1 duplicate -> 9 unique): strictly caps at 4 cards & <= 10 KB, emits Next batch
      const api10 = await runCli([
        "api",
        "button",
        "button",
        "input",
        "select",
        "dialog",
        "card",
        "table",
        "tabs",
        "badge",
        "switch",
      ]);
      expect(api10.status).toBe(0);
      expect(api10.stdout).toContain("<!-- tone-budget: level=L2 items=4/9");
      expect(api10.stdout).toContain("truncated=5 -->");
      expect(api10.stdout).toContain("Next batch (run in next turn):");
      expect(api10.stdout).toContain("api card table tabs badge");
      expect(Buffer.byteLength(api10.stdout, "utf-8")).toBeLessThanOrEqual(11_500);

      const api10Json = await runCli([
        "api",
        "button",
        "input",
        "select",
        "dialog",
        "card",
        "table",
        "--json",
      ]);
      expect(api10Json.status).toBe(0);
      const parsedApi = JSON.parse(api10Json.stdout) as {
        budget: {
          level: string;
          delivered: number;
          requested: number;
          bytes: number;
          maxBytes: number;
          truncated: number;
          truncatedSlugs: string[];
          nextCommand: string | null;
        };
        cards: Array<{ slug: string }>;
      };
      expect(parsedApi.budget.level).toBe("L2");
      expect(parsedApi.budget.delivered).toBe(4);
      expect(parsedApi.budget.requested).toBe(6);
      expect(parsedApi.budget.bytes).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.cliApiMaxBytes);
      expect(parsedApi.budget.truncated).toBe(2);
      expect(parsedApi.budget.truncatedSlugs).toEqual(["card", "table"]);
      expect(parsedApi.budget.nextCommand).toContain("api card table");
      expect(parsedApi.cards.map((c) => c.slug)).toEqual(["button", "input", "select", "dialog"]);

      // 2. `recipe` caps at 1 per turn and points to next recipe
      const recipe2 = await runCli(["recipe", "settings", "dashboard", "--json"]);
      expect(recipe2.status).toBe(0);
      const parsedRecipe = JSON.parse(recipe2.stdout) as {
        budget: { delivered: number; truncated: number; nextCommand: string | null };
        recipes: Array<{ name: string }>;
      };
      expect(parsedRecipe.budget.delivered).toBe(1);
      expect(parsedRecipe.budget.truncated).toBe(1);
      expect(parsedRecipe.recipes.map((r) => r.name)).toEqual(["settings"]);
      expect(parsedRecipe.budget.nextCommand).toContain("recipe dashboard");

      // 3. First-class L1 commands: `index`, `stack`, `rule`, `tokens` (default core.md < 1.5 KB)
      const idxRes = await runCli(["index"]);
      expect(idxRes.status).toBe(0);
      expect(idxRes.stdout).toContain("Intent Router");

      const stackRes = await runCli(["stack", "react"]);
      expect(stackRes.status).toBe(0);
      expect(stackRes.stdout).toContain("React 19 Stack Setup");

      const ruleRes = await runCli(["rule", "color", "copy", "motion", "--json"]);
      expect(ruleRes.status).toBe(0);
      const parsedRule = JSON.parse(ruleRes.stdout) as {
        budget: { delivered: number; truncated: number; truncatedSlugs: string[] };
      };
      expect(parsedRule.budget.delivered).toBe(2);
      expect(parsedRule.budget.truncated).toBe(1);
      expect(parsedRule.budget.truncatedSlugs).toEqual(["motion"]);

      const tokensDefault = await runCli(["tokens"]);
      expect(tokensDefault.status).toBe(0);
      expect(tokensDefault.stdout).toContain("Core 15 Semantic Tokens");
      expect(Buffer.byteLength(tokensDefault.stdout, "utf-8")).toBeLessThan(2048);

      // 4. `tokens css` without `--out` refuses to dump 175 KB to stdout (exit 2); `--out` succeeds
      const tokensDumpBlocked = await runCli(["tokens", "css"]);
      expect(tokensDumpBlocked.status).toBe(2);
      expect(tokensDumpBlocked.stderr).toContain("Refusing to dump");
      expect(tokensDumpBlocked.stdout).toBe("");

      const exportedCss = join(outDir, "tokens.css");
      const tokensExportOk = await runCli(["tokens", "export", "css", "--out", exportedCss]);
      expect(tokensExportOk.status).toBe(0);
      expect(existsSync(exportedCss)).toBe(true);
      expect(tokensExportOk.stdout).toContain("Wrote css tokens");

      // 5. Role isolation on `guide critic` & `guide ux-walkthrough`
      const criticBlocked = await runCli(["guide", "critic"]);
      expect(criticBlocked.status).toBe(2);
      expect(criticBlocked.stderr).toContain("REVIEWER-ONLY");
      expect(criticBlocked.stderr).toContain("--role reviewer");

      const criticAllowed = await runCli(["guide", "critic", "--role", "reviewer"]);
      expect(criticAllowed.status).toBe(0);
      expect(criticAllowed.stdout).toContain("Independent Critic Manual");

      const uxBlocked = await runCli(["guide", "ux-walkthrough"]);
      expect(uxBlocked.status).toBe(2);
      expect(uxBlocked.stderr).toContain("--role ux");

      const uxAllowed = await runCli(["guide", "ux-walkthrough", "--role", "ux"]);
      expect(uxAllowed.status).toBe(0);
      expect(uxAllowed.stdout).toContain("UX Walkthrough");

      const multiAgentGuide = await runCli(["guide", "multi-agent"]);
      expect(multiAgentGuide.status).toBe(0);
      expect(multiAgentGuide.stdout).toContain("Multi-Agent Parallel UI Engineering Protocol");

      // 6. L3 `doc` lock without `--internals`; bounded <= 16 KB with `--internals`
      const docBlocked = await runCli(["doc", "patterns"]);
      expect(docBlocked.status).toBe(2);
      expect(docBlocked.stderr).toContain("L3 lock");
      expect(docBlocked.stderr).toContain("api patterns");

      const docAllowed = await runCli(["doc", "patterns", "--internals", "--section", "meta"]);
      expect(docAllowed.status).toBe(0);
      expect(Buffer.byteLength(docAllowed.stdout, "utf-8")).toBeLessThanOrEqual(
        PROGRESSIVE_DOC_BUDGETS.cliL3MaxBytes + 512
      );

      // 7. `search` deduplicates by registryItem slug (<= 10 default) and emits Next api command
      const searchRes = await runCli(["search", "card", "--json"]);
      expect(searchRes.status).toBe(0);
      const parsedSearch = JSON.parse(searchRes.stdout) as {
        returned: number;
        items: Array<{ slug: string }>;
        nextCommand: string | null;
      };
      expect(parsedSearch.returned).toBeLessThanOrEqual(10);
      const uniqueSlugs = new Set(parsedSearch.items.map((i) => i.slug));
      expect(uniqueSlugs.size).toBe(parsedSearch.items.length);
      expect(parsedSearch.nextCommand).toContain("api ");

      // 8. `init` guardrail block stays slim (<= 1,200 B)
      const initDir = join(outDir, "init-proj");
      mkdirSync(initDir, { recursive: true });
      const initRes = await runCli(["init", initDir, "--target", "agents"]);
      expect(initRes.status).toBe(0);
      const agentsMd = readFileSync(join(initDir, "AGENTS.md"), "utf-8");
      expect(Buffer.byteLength(agentsMd, "utf-8")).toBeLessThanOrEqual(1250);
      expect(agentsMd).toContain("P0-01");
      expect(agentsMd).toContain("audit src/ --align --receipt");
    } finally {
      server.close();
      rmSync(cacheDir, { recursive: true, force: true });
      rmSync(outDir, { recursive: true, force: true });
    }
  });
});
