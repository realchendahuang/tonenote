import type { BrandPack } from "./types.ts";
import { createZipArchive } from "./zip.ts";

const CJK_CSS_GUARDRAILS = `
/* =========================================================
 * ToneNote CJK + Latin Mixed Typography Guardrails (?cjk=1)
 * ========================================================= */
.tn-prose-cjk {
  line-height: 1.72;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
  text-wrap: pretty;
  overflow-wrap: break-word;
  word-break: normal;
}

.tn-prose-cjk :is(h1, h2, h3, h4) {
  line-height: 1.28;
  text-wrap: balance;
}

.tn-prose-cjk :is(code, kbd, pre, .tabular-nums) {
  font-variant-numeric: tabular-nums;
}
`;

const CJK_DESIGN_SECTION = `
---

## CJK + Latin Mixed Typography Rules (Enabled)

When rendering Simplified/Traditional Chinese or Japanese alongside Latin UI copy:

1. **Font Stack Fallbacks**: Append \`"PingFang SC", "Noto Sans SC", "Microsoft YaHei", "Hiragino Sans GB"\` after Latin sans-serif fonts. For modern editorial serif stacks (matching Anthropic's live \`--font-anthropic-serif\`), also fall back CJK glyphs to \`"PingFang SC", "Noto Sans SC", "Microsoft YaHei"\` so Chinese titles stay crisp across 300/400/500 weights instead of degrading into stiff legacy Songti.
2. **Line Height & Rhythm**: Use \`1.65–1.75\` body line-height (\`.tn-prose-cjk\`) for multi-paragraph reading and \`1.25–1.35\` for headings so Chinese characters never collide vertically.
3. **Tabular Numerals**: Apply \`font-variant-numeric: tabular-nums\` on timestamps, metrics, badges, pricing rows, and keyboard shortcuts.
4. **Spacing Discipline**: Prefer crisp CSS spacing or natural phrasing over arbitrary double spaces; wrap prose with \`text-wrap: pretty\` and headings with \`text-wrap: balance\`.
`;

export function appendCjkRulesToCss(tokensCss: string, includeCjk: boolean): string {
  if (!includeCjk) return tokensCss;
  return `${tokensCss.trimEnd()}\n${CJK_CSS_GUARDRAILS}`;
}

export function renderDesignMd(
  brand: BrandPack,
  options: { includeCjk?: boolean } = {}
): string {
  if (!options.includeCjk) return brand.designMd;
  return `${brand.designMd.trimEnd()}\n${CJK_DESIGN_SECTION}`;
}

export function renderSkillMd(
  brand: BrandPack,
  options: { origin?: string; includeCjk?: boolean } = {}
): string {
  const slug = brand.manifest.slug;
  const cjkSuffix = options.includeCjk ? "?cjk=1" : "";
  let out = brand.skillMd.trimEnd();

  if (options.origin) {
    const base = `${options.origin.replace(/\/+$/, "")}/packs/${slug}`;
    const exampleLines = brand.manifest.scenes
      .filter((s) => s.id !== "primitives")
      .map((s) => `- **${s.title.en}** (\`${s.file}\`): ${base}/${s.file}`)
      .join("\n");

    out += `

---

## Direct Online Endpoints (Served Live by ToneNote)

Fetch only the files you need for the current task:
- **Design Bible (\`DESIGN.md\`)**: ${base}/DESIGN.md${cjkSuffix}
- **Design Tokens & Materials (\`tokens.css\`)**: ${base}/tokens.css${cjkSuffix}
- **Core Primitives (\`primitives.tsx\`)**: ${base}/primitives.tsx
${exampleLines}
- **Full Offline Archive (\`bundle.zip\`)**: ${base}/bundle.zip${cjkSuffix}
`;
  }

  if (options.includeCjk) {
    out += `

---

## Active Option: CJK + Latin Typography Guardrails
- CJK mixed-script legibility rules are appended to \`DESIGN.md\` and \`tokens.css\` (\`.tn-prose-cjk\`, \`tabular-nums\`, calibrated Chinese font fallbacks).
`;
  }

  return `${out}\n`;
}

export function buildSingleFilePrompt(
  brand: BrandPack,
  options: { sceneIds?: string[]; includeCjk?: boolean } = {}
): string {
  const selectedIds = options.sceneIds?.length
    ? new Set(options.sceneIds)
    : new Set(brand.manifest.scenes.map((s) => s.id));

  const includePrimitives = selectedIds.has("primitives");
  const exampleSections = brand.manifest.scenes
    .filter((s) => s.id !== "primitives" && selectedIds.has(s.id))
    .map((scene) => {
      const code = brand.examples[scene.id] ?? "";
      return `### Reference Example: \`${scene.file}\` (${scene.title.en})\n\n\`\`\`tsx\n${code.trim()}\n\`\`\``;
    })
    .join("\n\n");

  const skillText = renderSkillMd(brand, { includeCjk: options.includeCjk });
  const designText = renderDesignMd(brand, { includeCjk: options.includeCjk });
  const cssText = appendCjkRulesToCss(brand.tokensCss, Boolean(options.includeCjk));

  return `# ToneNote Context Pack — ${brand.manifest.name.en} (${brand.manifest.slug})

Use this complete design system and reference code to craft UI in the exact visual language of **${brand.manifest.name.en}**.
Adapt cleanly to the target project's existing stack, routes, and state management—do NOT blindly overwrite project files or copy fictional brand placeholder names verbatim.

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
${brand.primitivesCode.trim()}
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

export function buildBrandZipBytes(
  brand: BrandPack,
  options: { origin?: string; includeCjk?: boolean } = {}
): Uint8Array {
  const prefix = brand.manifest.slug;
  const files: Array<{ name: string; content: string }> = [
    {
      name: `${prefix}/brand.json`,
      content: JSON.stringify(brand.manifest, null, 2),
    },
    {
      name: `${prefix}/SKILL.md`,
      content: renderSkillMd(brand, options),
    },
    {
      name: `${prefix}/DESIGN.md`,
      content: renderDesignMd(brand, options),
    },
    {
      name: `${prefix}/tokens.css`,
      content: appendCjkRulesToCss(brand.tokensCss, Boolean(options.includeCjk)),
    },
    {
      name: `${prefix}/primitives.tsx`,
      content: brand.primitivesCode,
    },
  ];

  for (const scene of brand.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const code = brand.examples[scene.id];
    if (code) {
      files.push({
        name: `${prefix}/${scene.file}`,
        content: code,
      });
    }
  }

  return createZipArchive(files);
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

  // Handle explicit root+dark combinations first
  if (/^(:root\.dark|html\.dark|\.dark:root)(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^(:root\.dark|html\.dark|\.dark:root)/, darkAttr);
  }

  // Handle .dark or .dark <descendant>
  if (/^\.dark(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^\.dark/, darkAttr);
  }

  // Handle [data-theme="dark"] or [data-tn-mode="dark"]
  if (/^\[data-(?:theme|tn-mode)=["']dark["']\](?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^\[data-(?:theme|tn-mode)=["']dark["']\]/, darkAttr);
  }

  // Handle :root, html, or body
  if (/^(:root|html|body)(?=($|[\s>+~.:[#]))/.test(trimmed)) {
    return trimmed.replace(/^(:root|html|body)/, baseAttr);
  }

  return `${baseAttr} ${trimmed}`;
}

function scopeCssBlock(css: string, slug: string): string {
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

    if (/^@(?:-\w+-)?keyframes\b|^@font-face\b|^@property\b/i.test(header)) {
      out += `${header} {${body}}`;
    } else if (/^@(?:media|supports|layer|container)\b/i.test(header)) {
      out += `${header} {${scopeCssBlock(body, slug)}}`;
    } else {
      const scopedSelectors = splitSelectorsOutsideParens(header)
        .map((sel) => scopeSingleSelector(sel, slug))
        .join(", ");
      out += `${scopedSelectors} {${body}}`;
    }

    i = blockEnd;
  }

  return out;
}

/**
 * Isolates a brand's tokens.css strictly within `[data-tn-brand="<slug>"]`
 * and `[data-tn-brand="<slug>"][data-tn-mode="dark"]` so previewed brands never leak
 * into ToneNote's neutral gallery chrome.
 */
export function scopeBrandCss(tokensCss: string, slug: string): string {
  return scopeCssBlock(tokensCss, slug);
}
