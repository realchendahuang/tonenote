import { TONE_TOTAL_AUDIT_RULE_COUNT } from "./audit.ts";
import { getThemeCluster } from "./clusters.ts";
import { buildDtcgTokens, buildFigmaVariables } from "./dtcg.ts";
import { buildShadcnCssVariables, buildTailwindV4ThemeCss } from "./exporters.ts";
import { isSafeCssImportUrl } from "./token-extractor.ts";
import type {
  GallerySystemEntry,
  SystemManifest,
  SystemManifestIndexEntry,
  SystemPack,
} from "./types.ts";
import { createCompressedZipArchive, createZipArchive, type ZipArchiveOptions } from "./zip.ts";

export function buildGalleryEntry(manifest: SystemManifest): GallerySystemEntry {
  const cluster =
    manifest.cluster ?? (manifest.kind === "theme" ? getThemeCluster(manifest.slug) : undefined);

  return {
    id: manifest.id,
    slug: manifest.slug,
    name: manifest.name,
    ...(manifest.shortTag ? { shortTag: manifest.shortTag } : {}),
    tagline: manifest.tagline,
    ...(manifest.tags && manifest.tags.length > 0 ? { tags: manifest.tags } : {}),
    kind: manifest.kind,
    category: manifest.category,
    ...(cluster ? { cluster } : {}),
    defaultMode: manifest.defaultMode,
    supportsModes: manifest.supportsModes,
    swatches: manifest.swatches.map((s) => ({ label: s.label, hex: s.hex })),
    sceneCount: manifest.scenes.length,
    hasOpenSource: Boolean(manifest.openSource),
    ...(manifest.openSource?.spdx ? { openSourceSpdx: manifest.openSource.spdx } : {}),
  };
}

const CJK_CSS_GUARDRAILS = `
/* =========================================================
 * ToneNote CJK + Latin Mixed Typography Guardrails (?cjk=1)
 * ========================================================= */
:root {
  --tn-cjk-sans-fallback: "PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", "Noto Sans SC", "Microsoft YaHei", sans-serif;
}

.tn-prose-cjk {
  line-height: 1.72;
  letter-spacing: 0.012em;
  text-autospace: normal;
  text-spacing-trim: trim-start;
  text-wrap: pretty;
  overflow-wrap: break-word;
  word-break: normal;
  line-break: strict;
  font-synthesis-weight: none;
}

.tn-prose-cjk :is(p, li, blockquote) {
  line-height: 1.74;
  letter-spacing: 0.012em;
}

.tn-prose-cjk :is(h1, h2, h3, h4) {
  line-height: 1.3;
  letter-spacing: -0.005em;
  text-wrap: balance;
}

.tn-prose-cjk :is(code, kbd, pre) {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
  text-autospace: no-autospace;
  text-spacing-trim: space-all;
}

.tn-prose-cjk :is(table, .tabular-nums) {
  font-variant-numeric: tabular-nums;
  letter-spacing: 0;
}
`;

const CJK_DESIGN_SECTION = `
---

## CJK + Latin Mixed Typography Rules (Enabled)

When rendering Simplified/Traditional Chinese or Japanese alongside Latin UI copy:

1. **Font Stack Fallbacks**: Pair calibrated modern CJK sans fallbacks (\`"PingFang SC", "HarmonyOS Sans SC", "MiSans", "Hiragino Sans GB", "Microsoft YaHei UI", "Noto Sans SC"\`) with the primary Latin sans-serif stack, placing \`unicode-range\`-scoped CJK faces ahead of Latin fonts when the Latin font ships narrow East Asian brackets (\`《》「」【】\`). Keep UI headings and body copy on calibrated modern sans-serif weights (\`400 / 500 / 600\`) rather than mixing legacy serif typefaces.
2. **Line Height & Vertical Rhythm**: Apply \`1.68–1.75\` body line-height (\`.tn-prose-cjk\`) with \`0.01em–0.015em\` tracking for multi-paragraph CJK reading, and \`1.28–1.35\` for display/section headings so dense CJK glyphs never collide vertically.
3. **Tabular Numerals & Monospace**: Keep proportional numerals inside running prose paragraphs; apply \`font-variant-numeric: tabular-nums\` with \`letter-spacing: 0\` on tables, timestamps, metrics, badges, pricing, and keyboard shortcuts, and reset \`text-autospace: no-autospace; text-spacing-trim: space-all;\` on \`code, pre, kbd\`.
4. **Spacing & Wrapping Discipline**: Rely on CSS spacing (\`gap\`, \`padding\`, \`text-wrap: pretty\` for prose and \`text-wrap: balance\` for headings) with \`overflow-wrap: break-word; word-break: normal;\` rather than arbitrary manual spaces or hard line breaks.
`;

export function synthesizeFontImportsIntoCss(
  tokensCss: string,
  fontImportUrls: readonly string[]
): string {
  if (!fontImportUrls || fontImportUrls.length === 0) return tokensCss;
  const missingImports = fontImportUrls
    .map((url) => (typeof url === "string" ? url.trim() : ""))
    .filter((url) => isSafeCssImportUrl(url) && !tokensCss.includes(url));
  if (missingImports.length === 0) return tokensCss;

  const importBlock = missingImports.map((url) => `@import url("${url}");`).join("\n");
  return `${importBlock}\n\n${tokensCss.trimStart()}`;
}

export function appendCjkRulesToCss(tokensCss: string, includeCjk: boolean): string {
  if (!includeCjk) return tokensCss;
  return `${tokensCss.trimEnd()}\n${CJK_CSS_GUARDRAILS}`;
}

export function renderTokensCss(
  pack: Pick<SystemPack, "tokensCss"> & {
    manifest: Pick<SystemManifestIndexEntry, "fontImportUrls">;
  },
  options: { includeCjk?: boolean } = {}
): string {
  const withFonts = synthesizeFontImportsIntoCss(pack.tokensCss, pack.manifest.fontImportUrls);
  return appendCjkRulesToCss(withFonts, Boolean(options.includeCjk));
}

export function renderDesignMd(
  pack: Pick<SystemPack, "designMd">,
  options: { includeCjk?: boolean } = {}
): string {
  if (!options.includeCjk) return pack.designMd;
  return `${pack.designMd.trimEnd()}\n${CJK_DESIGN_SECTION}`;
}

export function renderSkillMd(
  pack: {
    skillMd: string;
    manifest: Pick<
      SystemManifestIndexEntry,
      "slug" | "kind" | "fontImportUrls" | "scenes" | "openSource" | "references"
    >;
  },
  options: { origin?: string; includeCjk?: boolean } = {}
): string {
  const slug = pack.manifest.slug;
  const cjkSuffix = options.includeCjk ? "?cjk=1" : "";
  let out = pack.skillMd.trimEnd();

  const missingFontUrls = (pack.manifest.fontImportUrls ?? []).filter(
    (url) => url && !out.includes(url)
  );
  if (missingFontUrls.length > 0) {
    const linkTags = missingFontUrls
      .map((url) => `<link rel="stylesheet" href="${url}" />`)
      .join("\n");
    out += `

---

## Font Loading (Canonical Open-Source Stack)

Include the stylesheet(s) below in your HTML \`<head>\` (or keep the auto-injected \`@import\` at the top of \`tokens.css\`):

\`\`\`html
${linkTags}
\`\`\`
`;
  }

  const { openSource, references } = pack.manifest;
  if (
    (openSource || (references && references.length > 0)) &&
    !out.includes("## Open-Source Provenance") &&
    !out.includes("## Inspiration & References")
  ) {
    const provenanceLines: string[] = [];
    if (openSource) {
      provenanceLines.push(
        `- **Upstream Repository**: ${openSource.repoUrl} (\`${openSource.spdx}\`)`
      );
      if (openSource.docsUrl) {
        provenanceLines.push(`- **Official Documentation**: ${openSource.docsUrl}`);
      }
      provenanceLines.push(`- **Relationship**: \`${openSource.relationship}\``);
      if (openSource.tokenSource) {
        provenanceLines.push(`- **Token Source**: \`${openSource.tokenSource}\``);
      }
      if (openSource.assetRestrictions) {
        provenanceLines.push(`- **Asset Restrictions**: ${openSource.assetRestrictions}`);
      }
      if (openSource.note?.en) {
        provenanceLines.push(`- **Provenance Note**: ${openSource.note.en}`);
      }
    }
    if (references && references.length > 0) {
      provenanceLines.push("- **References**:");
      for (const ref of references) {
        const meta = ref.spdx ? `\`${ref.kind}\`, \`${ref.spdx}\`` : `\`${ref.kind}\``;
        const suffix = ref.note ? ` — ${ref.note}` : "";
        provenanceLines.push(`  - [${ref.label}](${ref.url}) (${meta})${suffix}`);
      }
    }

    const sectionTitle =
      pack.manifest.kind === "theme" && !openSource
        ? "## Inspiration & References"
        : "## Open-Source Provenance & References";

    out += `

---

${sectionTitle}

${provenanceLines.join("\n")}
`;
  }

  if (options.origin) {
    const cleanOrigin = options.origin.replace(/\/+$/, "");
    const base = `${cleanOrigin}/packs/${slug}`;
    const isTone = slug === "tone";
    const exampleLines = pack.manifest.scenes
      .filter((s) => s.id !== "primitives")
      .map((s) => `- **${s.title.en}** (\`${s.file}\`): ${base}/${s.file}`)
      .join("\n");
    const shadcnCmd = isTone
      ? `npx shadcn@latest add ${cleanOrigin}/r/tone/base.json ${cleanOrigin}/r/tone/button.json`
      : `npx shadcn@latest add ${cleanOrigin}/r/${slug}/theme.json${cjkSuffix}`;
    const skillCliCmd = `curl -fsSL ${cleanOrigin}/skill/install.sh | sh`;
    const sourceLines = isTone
      ? `- **L0 Start Router (Read First · <= 2.5 KB)**: ${cleanOrigin}/r/tone/start.md\n- **L0 Golden-15 Lite Floor (<= 4.5 KB)**: ${cleanOrigin}/r/tone/lite.md\n- **L2 Slim Component API (~1.8 KB)**: ${cleanOrigin}/r/tone/api/<slug>.md\n- **L2 Golden Recipes**: ${cleanOrigin}/r/tone/recipes/index.md\n- **Registry Index (\`llms.txt\`)**: ${cleanOrigin}/r/tone/llms.txt\n- **Slim Slug Index (\`slug-index.json\`)**: ${cleanOrigin}/r/tone/slug-index.json\n- **Full AST Manifest (\`manifest.json\`, L3)**: ${cleanOrigin}/r/tone/manifest.json\n`
      : `- **Core Primitives (\`primitives.tsx\`)**: ${base}/primitives.tsx\n`;
    const nativeLine = isTone
      ? `${cleanOrigin}/r/tone/native/ToneTokens.swift | ${cleanOrigin}/r/tone/native/ToneTheme.kt | ${cleanOrigin}/r/tone/native/tone.wxss`
      : `${base}/native/Tokens.swift | ${base}/native/Theme.kt | ${base}/native/tokens.wxss`;
    const cliLine = isTone
      ? `- **Live-Sync Skill CLI (Offline & CDP ${TONE_TOTAL_AUDIT_RULE_COUNT}-Rule Audit + Scan/Fix)**: \`${skillCliCmd}\``
      : `- **ToneNote CLI Pull**: \`npx @tonenote/cli pull ${slug}${options.includeCjk ? " --cjk" : ""}\``;
    const mcpLine = isTone ? "" : `\n- **Remote MCP**: ${cleanOrigin}/mcp`;

    out += `

---

## Direct Online Endpoints (Pure-Static · Zero Worker)

Fetch only the files you need for the current task:
- **Manifest Metadata (\`pack.json\`)**: ${base}/pack.json
- **Design Spec (\`DESIGN.md\`, L3)**: ${base}/DESIGN.md${cjkSuffix}
- **Design Tokens (\`tokens.css\`)**: ${base}/tokens.css${cjkSuffix}
- **Pure CSS Floor & Recipes (\`tone.css\`)**: ${base}/tone.css
- **Tailwind CSS v4 (\`tailwind-v4.css\`)**: ${base}/tailwind-v4.css${cjkSuffix}
- **shadcn/ui CSS (\`shadcn-theme.css\`)**: ${base}/shadcn-theme.css${cjkSuffix}
- **W3C DTCG Tokens (\`tokens.json\`)**: ${base}/tokens.json
- **Figma Variables (\`figma-variables.json\`)**: ${base}/figma-variables.json
- **Native Exports**: ${nativeLine}
${sourceLines}${exampleLines}
- **shadcn Registry CLI**: \`${shadcnCmd}\`
${cliLine}
- **Offline Archive (\`bundle.zip\`)**: ${base}/bundle.zip${cjkSuffix}${mcpLine}
`;
  }

  if (options.includeCjk) {
    out += `

---

## Active Option: CJK + Latin Typography Guardrails
- Neutral CJK mixed-script legibility rules are appended to \`DESIGN.md\` and \`tokens.css\` (\`.tn-prose-cjk\`, \`tabular-nums\`, calibrated Chinese font fallbacks), and CJK fallbacks are injected into \`tailwind-v4.css\` and \`shadcn-theme.css\`.
`;
  }

  return `${out}\n`;
}

export function buildSingleFilePrompt(
  pack: SystemPack,
  options: { sceneIds?: string[]; includeCjk?: boolean } = {}
): string {
  const selectedIds =
    options.sceneIds !== undefined
      ? new Set(options.sceneIds)
      : new Set(pack.manifest.scenes.map((s) => s.id));

  const includePrimitives = selectedIds.has("primitives");
  const exampleSections = pack.manifest.scenes
    .filter((s) => s.id !== "primitives" && selectedIds.has(s.id))
    .map((scene) => {
      const code = pack.examples[scene.id] ?? "";
      return `### Reference Example: \`${scene.file}\` (${scene.title.en})\n\n\`\`\`tsx\n${code.trim()}\n\`\`\``;
    })
    .join("\n\n");

  const skillText = renderSkillMd(pack, { includeCjk: options.includeCjk });
  const designText = renderDesignMd(pack, { includeCjk: options.includeCjk });
  const cssText = renderTokensCss(pack, { includeCjk: options.includeCjk });

  return `# ToneNote Context Pack — ${pack.manifest.name.en} (${pack.manifest.slug})

Use this complete design system and reference code to craft UI in the exact visual language of **${pack.manifest.name.en}**.
Adapt cleanly to the target project's existing stack, routes, and state management—do NOT blindly overwrite project files or copy fictional placeholder names verbatim.

---

## Part 1: Workflow & File Index (\`SKILL.md\`)

${skillText.trim()}

---

## Part 2: Design System Specification (\`DESIGN.md\`)

${designText.trim()}

---

## Part 3: CSS Tokens & Material Rules (\`tokens.css\`)

\`\`\`css
${cssText.trim()}
\`\`\`
${
  includePrimitives
    ? `
---

## Part 4: Signature Primitives (\`primitives.tsx\`)

\`\`\`tsx
${pack.primitivesCode.trim()}
\`\`\`
`
    : ""
}${
    exampleSections
      ? `
---

## Part 5: Bespoke Full-Page Reference Examples

${exampleSections}
`
      : ""
  }`;
}

function collectSystemZipFiles(
  pack: SystemPack,
  options: { origin?: string; includeCjk?: boolean } = {}
): Array<{ name: string; content: string }> {
  const prefix = pack.manifest.slug;
  const files: Array<{ name: string; content: string }> = [
    {
      name: `${prefix}/pack.json`,
      content: `${JSON.stringify(pack.manifest, null, 2)}\n`,
    },
    {
      name: `${prefix}/SKILL.md`,
      content: renderSkillMd(pack, options),
    },
    {
      name: `${prefix}/DESIGN.md`,
      content: renderDesignMd(pack, options),
    },
    {
      name: `${prefix}/tokens.css`,
      content: renderTokensCss(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/tailwind-v4.css`,
      content: buildTailwindV4ThemeCss(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/shadcn-theme.css`,
      content: buildShadcnCssVariables(pack, { includeCjk: options.includeCjk }),
    },
    {
      name: `${prefix}/tokens.json`,
      content: `${JSON.stringify(buildDtcgTokens(pack), null, 2)}\n`,
    },
    {
      name: `${prefix}/figma-variables.json`,
      content: `${JSON.stringify(buildFigmaVariables(pack), null, 2)}\n`,
    },
    {
      name: `${prefix}/primitives.tsx`,
      content: pack.primitivesCode,
    },
  ];

  for (const scene of pack.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const code = pack.examples[scene.id];
    if (code) {
      files.push({
        name: `${prefix}/${scene.file}`,
        content: code,
      });
    }
  }

  return files;
}

export function buildSystemZipBytes(
  pack: SystemPack,
  options: { origin?: string; includeCjk?: boolean } & ZipArchiveOptions = {}
): Uint8Array {
  return createZipArchive(collectSystemZipFiles(pack, options), { compress: options.compress });
}

export async function buildSystemZipBytesCompressed(
  pack: SystemPack,
  options: { origin?: string; includeCjk?: boolean } = {}
): Promise<Uint8Array> {
  return createCompressedZipArchive(collectSystemZipFiles(pack, options));
}

function splitSelectorsOutsideParens(selectorList: string): string[] {
  const parts: string[] = [];
  let current = "";
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < selectorList.length; i++) {
    const ch = selectorList[i];
    if (ch === "(") parenDepth++;
    else if (ch === ")") parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === "[") bracketDepth++;
    else if (ch === "]") bracketDepth = Math.max(0, bracketDepth - 1);

    if (ch === "," && parenDepth === 0 && bracketDepth === 0) {
      if (current.trim()) parts.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function scopeSingleSelector(selector: string, slug: string): string {
  const baseAttr = `[data-tn-brand="${slug}"]`;
  const darkAttr = `[data-tn-brand="${slug}"][data-tn-mode="dark"]`;
  const trimmed = selector.trim();
  if (!trimmed) return trimmed;

  // Handle :root:not(.dark), html:not(.dark), body:not(.dark)
  if (/^(:root|html|body):not\(\.dark\)(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(
      /^(:root|html|body):not\(\.dark\)/,
      `${baseAttr}:not([data-tn-mode="dark"])`
    );
  }

  // Handle explicit root/html/body + dark combinations first
  if (/^(:root\.dark|html\.dark|body\.dark|\.dark:root)(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^(:root\.dark|html\.dark|body\.dark|\.dark:root)/, darkAttr);
  }

  // Handle .dark or .dark <descendant>
  if (/^\.dark(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^\.dark/, darkAttr);
  }

  // Handle [data-theme="dark"] or [data-tn-mode="dark"]
  if (/^\[data-(?:theme|tn-mode)=["']dark["']\](?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^\[data-(?:theme|tn-mode)=["']dark["']\]/, darkAttr);
  }

  // Handle .tn-prose-cjk on either the system root element itself or any descendant
  if (/^\.tn-prose-cjk(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    const onRoot = trimmed.replace(/^\.tn-prose-cjk/, `${baseAttr}.tn-prose-cjk`);
    return `${onRoot}, ${baseAttr} ${trimmed}`;
  }

  // Handle :root, html, or body
  if (/^(:root|html|body)(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^(:root|html|body)/, baseAttr);
  }

  return `${baseAttr} ${trimmed}`;
}

function sanitizeCssForStyleTag(css: string): string {
  return css
    .replace(/<\/style/gi, "<\\/style")
    .replace(/javascript\s*:/gi, "blocked-js:")
    .replace(/expression\s*\(/gi, "blocked-expr(");
}

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function collectKeyframeRenames(css: string, slug: string): Map<string, string> {
  const renames = new Map<string, string>();
  const prefixes = new Set<string>([slug]);
  for (const match of css.matchAll(/--([a-z0-9]+)-/g)) {
    prefixes.add(match[1]);
  }
  const slugPrefix = `${slug}-`;
  for (const match of css.matchAll(/@(?:-\w+-)?keyframes\s+([a-zA-Z0-9_-]+)/gi)) {
    const name = match[1];
    const hasNamespace = [...prefixes].some((prefix) => name.startsWith(`${prefix}-`));
    if (!hasNamespace) {
      renames.set(name, `${slugPrefix}${name}`);
    }
  }
  return renames;
}

function rewriteKeyframeAnimationRefs(body: string, renames: Map<string, string>): string {
  if (renames.size === 0) return body;
  return body.replace(
    /(animation(?:-name)?\s*:\s*)([^;{}]+)/gi,
    (full, prop: string, val: string) => {
      let nextVal = val;
      for (const [orig, scopedName] of renames.entries()) {
        const tokenRe = new RegExp(`(?<![a-zA-Z0-9_-])${escapeRegExp(orig)}(?![a-zA-Z0-9_-])`, "g");
        nextVal = nextVal.replace(tokenRe, scopedName);
      }
      return `${prop}${nextVal}`;
    }
  );
}

function scopeCssBlock(css: string, slug: string, keyframeRenames: Map<string, string>): string {
  let out = "";
  let i = 0;
  const len = css.length;

  while (i < len) {
    // Preserve comments
    if (css[i] === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      if (end === -1) {
        out += css.slice(i);
        break;
      }
      out += css.slice(i, end + 2);
      i = end + 2;
      continue;
    }

    // Preserve whitespace
    if (/\s/.test(css[i])) {
      out += css[i];
      i++;
      continue;
    }

    // Read header up to '{' or ';'
    let headerEnd = i;
    let inQuotes: string | null = null;
    let foundChar = "";
    while (headerEnd < len) {
      const ch = css[headerEnd];
      if (inQuotes) {
        if (ch === "\\" && headerEnd + 1 < len) {
          headerEnd += 2;
          continue;
        }
        if (ch === inQuotes) inQuotes = null;
      } else {
        if (ch === "'" || ch === '"') inQuotes = ch;
        else if (ch === "{" || ch === ";") {
          foundChar = ch;
          break;
        }
      }
      headerEnd++;
    }

    const header = css.slice(i, headerEnd).trim();
    if (!foundChar) {
      out += css.slice(i);
      break;
    }

    // Top-level statement ending in ';' (e.g., @import, @charset, @layer order;)
    if (foundChar === ";") {
      if (!/^@import\b/i.test(header)) {
        out += css.slice(i, headerEnd + 1);
      }
      i = headerEnd + 1;
      continue;
    }

    // Find matching closing '}' for this block
    let depth = 1;
    let blockEnd = headerEnd + 1;
    inQuotes = null;
    while (blockEnd < len && depth > 0) {
      const ch = css[blockEnd];
      if (inQuotes) {
        if (ch === "\\" && blockEnd + 1 < len) {
          blockEnd += 2;
          continue;
        }
        if (ch === inQuotes) inQuotes = null;
      } else {
        if (ch === "/" && css[blockEnd + 1] === "*") {
          const cEnd = css.indexOf("*/", blockEnd + 2);
          blockEnd = cEnd === -1 ? len : cEnd + 2;
          continue;
        }
        if (ch === "'" || ch === '"') inQuotes = ch;
        else if (ch === "{") depth++;
        else if (ch === "}") depth--;
      }
      blockEnd++;
    }

    const body = css.slice(headerEnd + 1, blockEnd - 1);

    if (/^@(?:-\w+-)?keyframes\b/i.test(header)) {
      const renamedHeader = header.replace(
        /^(@(?:-\w+-)?keyframes\s+)([a-zA-Z0-9_-]+)/i,
        (_, prefix: string, name: string) => `${prefix}${keyframeRenames.get(name) ?? name}`
      );
      out += `${renamedHeader} {${body}}`;
    } else if (/^@font-face\b|^@property\b/i.test(header)) {
      out += `${header} {${body}}`;
    } else if (/^@(?:media|supports|layer|container)\b/i.test(header)) {
      out += `${header} {${scopeCssBlock(body, slug, keyframeRenames)}}`;
    } else {
      const scopedSelectors = splitSelectorsOutsideParens(header)
        .map((sel) => scopeSingleSelector(sel, slug))
        .join(", ");
      const rewrittenBody = rewriteKeyframeAnimationRefs(body, keyframeRenames);
      out += `${scopedSelectors} {${rewrittenBody}}`;
    }

    i = blockEnd;
  }

  return out;
}

/**
 * Isolates a system's tokens.css strictly within `[data-tn-brand="<slug>"]`
 * and `[data-tn-brand="<slug>"][data-tn-mode="dark"]` so previewed systems never leak
 * into ToneNote's neutral gallery chrome, while sanitizing unsafe patterns and isolating `@keyframes`.
 */
export function scopeSystemCss(tokensCss: string, slug: string): string {
  const sanitized = sanitizeCssForStyleTag(tokensCss);
  const keyframeRenames = collectKeyframeRenames(sanitized, slug);
  return scopeCssBlock(sanitized, slug, keyframeRenames);
}
