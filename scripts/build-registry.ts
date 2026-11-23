import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { deflateRawSync } from "node:zlib";
import {
  buildBrandSummary,
  buildBrandZipBytes,
  buildDtcgTokens,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildTailwindV4ThemeCss,
  renderTokensCss,
  type BrandManifest,
  type BrandManifestIndexEntry,
  type BrandPack,
  type CatalogBrandEntry,
  type GalleryBrandEntry,
  type ToneNoteCatalog,
  type ToneNoteGalleryIndex,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";

const ROOT = resolve(import.meta.dirname, "..");
const BRANDS_ROOT = join(ROOT, "registry/brands");
const OUT_DIR = join(ROOT, "packages/core/src/generated");
const PUBLIC_PACKS_DIR = join(ROOT, "apps/web/public/_packs");
const HASH_PATH = join(OUT_DIR, ".build-hash");
const CANONICAL_ORIGIN = "https://tonenote.cherrybook.cc";

function listBrandDirs(): string[] {
  if (!existsSync(BRANDS_ROOT)) return [];
  return readdirSync(BRANDS_ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort((a, b) => {
      const aPath = join(BRANDS_ROOT, a, "brand.json");
      const bPath = join(BRANDS_ROOT, b, "brand.json");
      if (existsSync(aPath) && existsSync(bPath)) {
        const aId = (JSON.parse(readFileSync(aPath, "utf-8")) as BrandManifest).id;
        const bId = (JSON.parse(readFileSync(bPath, "utf-8")) as BrandManifest).id;
        return aId.localeCompare(bId);
      }
      return a.localeCompare(b);
    });
}

function readBrandPack(dirName: string): BrandPack {
  const base = join(BRANDS_ROOT, dirName);
  const manifest = JSON.parse(readFileSync(join(base, "brand.json"), "utf-8")) as BrandManifest;
  const skillMd = readFileSync(join(base, "SKILL.md"), "utf-8");
  const designMd = readFileSync(join(base, "DESIGN.md"), "utf-8");
  const tokensCss = readFileSync(join(base, "tokens.css"), "utf-8");
  const primitivesCode = readFileSync(join(base, "primitives.tsx"), "utf-8");

  const examples: Record<string, string> = {};
  for (const scene of manifest.scenes) {
    if (scene.id === "primitives") continue;
    const scenePath = join(base, scene.file);
    if (existsSync(scenePath)) {
      examples[scene.id] = readFileSync(scenePath, "utf-8");
    }
  }

  return {
    manifest,
    skillMd,
    designMd,
    tokensCss,
    primitivesCode,
    examples,
  };
}

function computeContentHash(brands: BrandPack[]): string {
  const hash = createHash("sha256");
  // Include generator source files so changes to pack/dtcg/zip logic trigger rebuilds
  for (const rel of [
    "scripts/build-registry.ts",
    "packages/core/src/pack.ts",
    "packages/core/src/dtcg.ts",
    "packages/core/src/exporters.ts",
    "packages/core/src/zip.ts",
    "packages/core/src/types.ts",
  ]) {
    const p = join(ROOT, rel);
    if (existsSync(p)) {
      hash.update(`__src:${rel}\n`);
      hash.update(readFileSync(p));
    }
  }

  for (const brand of brands) {
    hash.update(`__brand:${brand.manifest.slug}\n`);
    hash.update(JSON.stringify(brand.manifest));
    hash.update(brand.skillMd);
    hash.update(brand.designMd);
    hash.update(brand.tokensCss);
    hash.update(brand.primitivesCode);
    for (const key of Object.keys(brand.examples).sort()) {
      hash.update(`__ex:${key}\n`);
      hash.update(brand.examples[key]);
    }
  }

  return hash.digest("hex").slice(0, 16);
}

function writeTextIfChanged(filePath: string, content: string) {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  writeFileSync(filePath, content, "utf-8");
}

function writeBytesIfChanged(filePath: string, bytes: Uint8Array) {
  mkdirSync(dirname(filePath), { recursive: true });
  if (existsSync(filePath)) {
    const existing = readFileSync(filePath);
    if (existing.byteLength === bytes.byteLength && existing.equals(bytes)) {
      return;
    }
  }
  writeFileSync(filePath, bytes);
}

function outputsComplete(brands: BrandPack[]): boolean {
  const requiredGenerated = [
    join(OUT_DIR, "catalog.ts"),
    join(OUT_DIR, "gallery-index.ts"),
    join(OUT_DIR, "manifest-index.ts"),
  ];
  if (requiredGenerated.some((p) => !existsSync(p))) return false;
  if (brands.length === 0) return true;

  for (const brand of brands) {
    const slugDir = join(PUBLIC_PACKS_DIR, brand.manifest.slug);
    for (const file of [
      "brand.json",
      "SKILL.md",
      "DESIGN.md",
      "tokens.css",
      "tailwind-v4.css",
      "shadcn-theme.css",
      "tokens.json",
      "figma-variables.json",
      "primitives.tsx",
      "bundle.zip",
      "bundle-cjk.zip",
    ]) {
      if (!existsSync(join(slugDir, file))) return false;
    }
  }
  return true;
}

function deflateRawNode(data: Uint8Array): Uint8Array {
  const buf = deflateRawSync(data, { level: 9 });
  return new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength);
}

function main() {
  const brands = listBrandDirs().map(readBrandPack);
  const contentHash = computeContentHash(brands);
  const forceRebuild = process.argv.includes("--force");

  if (
    !forceRebuild &&
    existsSync(HASH_PATH) &&
    readFileSync(HASH_PATH, "utf-8").trim() === contentHash &&
    outputsComplete(brands)
  ) {
    console.log(
      `[build-registry] Up-to-date (${brands.length} brands, hash=${contentHash}); skipping rewrite.`
    );
    return;
  }

  const generatedAt = new Date().toISOString();

  // 1. Slim catalog for homepage / about (~103 KiB raw)
  const catalogEntries: CatalogBrandEntry[] = brands.map(({ manifest: m }) => buildBrandSummary(m));

  const catalog: ToneNoteCatalog = {
    generatedAt,
    contentHash,
    brands: catalogEntries,
  };

  // 2. Slim manifest index for Worker routes, SEO, /llms.txt, /api/brands, /mcp (~139 KiB raw)
  const manifestEntries: BrandManifestIndexEntry[] = brands.map(({ manifest: m }) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    tagline: m.tagline,
    ...(m.shortTag ? { shortTag: m.shortTag } : {}),
    ...(m.tags && m.tags.length > 0 ? { tags: m.tags } : {}),
    kind: m.kind ?? "brand",
    category: m.category,
    defaultMode: m.defaultMode,
    supportsModes: m.supportsModes,
    ...(m.modeProvenance ? { modeProvenance: m.modeProvenance } : {}),
    ...(m.sourceSurface ? { sourceSurface: m.sourceSurface } : {}),
    ...(m.openSource ? { openSource: m.openSource } : {}),
    ...(m.references && m.references.length > 0 ? { references: m.references } : {}),
    swatches: m.swatches,
    signatureTraits: m.signatureTraits,
    fontImportUrls: m.fontImportUrls,
    scenes: m.scenes.map((s) => ({
      id: s.id,
      file: s.file,
      title: s.title,
      ...(s.role ? { role: s.role } : {}),
      ...(s.archetype ? { archetype: s.archetype } : {}),
    })),
  }));

  const manifestIndex: ToneNoteManifestIndex = {
    generatedAt,
    contentHash,
    brands: manifestEntries,
  };

  // 3. Ultra-slim gallery index for browser SPA cards, search, filters, Compare/Playground pickers
  const galleryEntries: GalleryBrandEntry[] = brands.map(({ manifest: m }) => buildGalleryEntry(m));

  const galleryIndex: ToneNoteGalleryIndex = {
    generatedAt,
    contentHash,
    brands: galleryEntries,
  };

  mkdirSync(OUT_DIR, { recursive: true });
  writeTextIfChanged(
    join(OUT_DIR, "catalog.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteCatalog } from "../types.ts";\n\nexport const tonenoteCatalog: ToneNoteCatalog = ${JSON.stringify(catalog)};\n`
  );
  writeTextIfChanged(
    join(OUT_DIR, "gallery-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteGalleryIndex } from "../types.ts";\n\nexport const tonenoteGalleryIndex: ToneNoteGalleryIndex = ${JSON.stringify(galleryIndex)};\n`
  );
  writeTextIfChanged(
    join(OUT_DIR, "manifest-index.ts"),
    `/* eslint-disable */\n// Auto-generated by scripts/build-registry.ts. Do not edit manually.\nimport type { ToneNoteManifestIndex } from "../types.ts";\n\nexport const tonenoteManifestIndex: ToneNoteManifestIndex = ${JSON.stringify(manifestIndex)};\n`
  );
  // Remove legacy 15MB+ bundle.ts if present on disk
  const legacyBundlePath = join(OUT_DIR, "bundle.ts");
  if (existsSync(legacyBundlePath)) {
    rmSync(legacyBundlePath, { force: true });
  }

  // 4. Static pack files in apps/web/public/_packs/<slug>/ for edge ASSETS & on-demand client fetch
  mkdirSync(PUBLIC_PACKS_DIR, { recursive: true });
  const activeSlugs = new Set(brands.map((b) => b.manifest.slug));
  for (const existing of readdirSync(PUBLIC_PACKS_DIR, { withFileTypes: true })) {
    if (existing.isDirectory() && !activeSlugs.has(existing.name)) {
      rmSync(join(PUBLIC_PACKS_DIR, existing.name), { recursive: true, force: true });
    }
  }

  let totalZipBytes = 0;
  for (const brand of brands) {
    const slug = brand.manifest.slug;
    const slugDir = join(PUBLIC_PACKS_DIR, slug);
    mkdirSync(slugDir, { recursive: true });

    writeTextIfChanged(join(slugDir, "brand.json"), `${JSON.stringify(brand.manifest, null, 2)}\n`);
    writeTextIfChanged(join(slugDir, "SKILL.md"), brand.skillMd);
    writeTextIfChanged(join(slugDir, "DESIGN.md"), brand.designMd);
    writeTextIfChanged(join(slugDir, "tokens.css"), renderTokensCss(brand, { includeCjk: false }));
    writeTextIfChanged(
      join(slugDir, "tailwind-v4.css"),
      buildTailwindV4ThemeCss(brand, { includeCjk: false })
    );
    writeTextIfChanged(
      join(slugDir, "shadcn-theme.css"),
      buildShadcnCssVariables(brand, { includeCjk: false })
    );
    writeTextIfChanged(
      join(slugDir, "tokens.json"),
      `${JSON.stringify(buildDtcgTokens(brand), null, 2)}\n`
    );
    writeTextIfChanged(
      join(slugDir, "figma-variables.json"),
      `${JSON.stringify(buildFigmaVariables(brand), null, 2)}\n`
    );
    writeTextIfChanged(join(slugDir, "primitives.tsx"), brand.primitivesCode);

    for (const scene of brand.manifest.scenes) {
      if (scene.id === "primitives") continue;
      const code = brand.examples[scene.id];
      if (code) {
        writeTextIfChanged(join(slugDir, scene.file), code);
      }
    }

    const zipBytes = buildBrandZipBytes(brand, {
      origin: CANONICAL_ORIGIN,
      includeCjk: false,
      compress: deflateRawNode,
    });
    const zipCjkBytes = buildBrandZipBytes(brand, {
      origin: CANONICAL_ORIGIN,
      includeCjk: true,
      compress: deflateRawNode,
    });
    totalZipBytes += zipBytes.byteLength;
    writeBytesIfChanged(join(slugDir, "bundle.zip"), zipBytes);
    writeBytesIfChanged(join(slugDir, "bundle-cjk.zip"), zipCjkBytes);
  }

  writeFileSync(HASH_PATH, `${contentHash}\n`, "utf-8");

  const avgZipKiB = brands.length > 0 ? (totalZipBytes / brands.length / 1024).toFixed(1) : "0.0";
  console.log(
    `[build-registry] Built ${brands.length} brands (hash=${contentHash}, avg DEFLATE zip=${avgZipKiB} KiB) -> catalog.ts, gallery-index.ts, manifest-index.ts, apps/web/public/_packs/`
  );
}

main();
