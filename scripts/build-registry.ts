import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { deflateRawSync } from "node:zlib";
import {
  buildDtcgTokens,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildSystemSummary,
  buildSystemZipBytes,
  buildTailwindV4ThemeCss,
  renderTokensCss,
  type CatalogSystemEntry,
  type GallerySystemEntry,
  type SystemKind,
  type SystemManifest,
  type SystemManifestIndexEntry,
  type SystemPack,
  type ToneNoteCatalog,
  type ToneNoteGalleryIndex,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";

const ROOT = resolve(import.meta.dirname, "..");
const SYSTEMS_ROOT = join(ROOT, "registry/systems");
const SYSTEM_GROUPS: ReadonlyArray<{ kind: SystemKind; root: string }> = [
  { kind: "brand", root: join(SYSTEMS_ROOT, "brands") },
  { kind: "theme", root: join(SYSTEMS_ROOT, "themes") },
];
const OUT_DIR = join(ROOT, "packages/core/src/generated");
const PUBLIC_PACKS_DIR = join(ROOT, "apps/web/public/_packs");
const HASH_PATH = join(OUT_DIR, ".build-hash");
const CANONICAL_ORIGIN = "https://tonenote.cherrybook.cc";

interface SystemDirRef {
  dirPath: string;
  slug: string;
  expectedKind: SystemKind;
}

function listSystemDirs(): SystemDirRef[] {
  const collected: SystemDirRef[] = [];

  for (const group of SYSTEM_GROUPS) {
    if (!existsSync(group.root)) continue;
    const names = readdirSync(group.root, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
      .map((entry) => entry.name)
      .sort((a, b) => {
        const aPath = join(group.root, a, "pack.json");
        const bPath = join(group.root, b, "pack.json");
        if (existsSync(aPath) && existsSync(bPath)) {
          const aId = (JSON.parse(readFileSync(aPath, "utf-8")) as SystemManifest).id;
          const bId = (JSON.parse(readFileSync(bPath, "utf-8")) as SystemManifest).id;
          return aId.localeCompare(bId);
        }
        return a.localeCompare(b);
      });

    for (const slug of names) {
      collected.push({
        dirPath: join(group.root, slug),
        slug,
        expectedKind: group.kind,
      });
    }
  }

  return collected;
}

function readSystemPack(ref: SystemDirRef): SystemPack {
  const base = ref.dirPath;
  const manifest = JSON.parse(readFileSync(join(base, "pack.json"), "utf-8")) as SystemManifest;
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

function computeContentHash(systems: SystemPack[]): string {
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

  for (const system of systems) {
    hash.update(`__system:${system.manifest.kind}:${system.manifest.slug}\n`);
    hash.update(JSON.stringify(system.manifest));
    hash.update(system.skillMd);
    hash.update(system.designMd);
    hash.update(system.tokensCss);
    hash.update(system.primitivesCode);
    for (const key of Object.keys(system.examples).sort()) {
      hash.update(`__ex:${key}\n`);
      hash.update(system.examples[key]);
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

function outputsComplete(systems: SystemPack[]): boolean {
  const requiredGenerated = [
    join(OUT_DIR, "catalog.ts"),
    join(OUT_DIR, "gallery-index.ts"),
    join(OUT_DIR, "manifest-index.ts"),
  ];
  if (requiredGenerated.some((p) => !existsSync(p))) return false;
  if (systems.length === 0) return true;

  for (const system of systems) {
    const slugDir = join(PUBLIC_PACKS_DIR, system.manifest.slug);
    for (const file of [
      "pack.json",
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
  const systems = listSystemDirs().map(readSystemPack);
  const contentHash = computeContentHash(systems);
  const forceRebuild = process.argv.includes("--force");

  if (
    !forceRebuild &&
    existsSync(HASH_PATH) &&
    readFileSync(HASH_PATH, "utf-8").trim() === contentHash &&
    outputsComplete(systems)
  ) {
    console.log(
      `[build-registry] Up-to-date (${systems.length} systems, hash=${contentHash}); skipping rewrite.`
    );
    return;
  }

  const generatedAt = new Date().toISOString();

  // 1. Slim catalog
  const catalogEntries: CatalogSystemEntry[] = systems.map(({ manifest: m }) =>
    buildSystemSummary(m)
  );

  const catalog: ToneNoteCatalog = {
    generatedAt,
    contentHash,
    systems: catalogEntries,
  };

  // 2. Slim manifest index for Worker routes, SEO, /llms.txt, /api/systems, /mcp
  const manifestEntries: SystemManifestIndexEntry[] = systems.map(({ manifest: m }) => ({
    id: m.id,
    slug: m.slug,
    name: m.name,
    tagline: m.tagline,
    ...(m.shortTag ? { shortTag: m.shortTag } : {}),
    ...(m.tags && m.tags.length > 0 ? { tags: m.tags } : {}),
    kind: m.kind,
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
    systems: manifestEntries,
  };

  // 3. Ultra-slim gallery index for browser SPA cards, search, filters, Compare/Playground pickers
  const galleryEntries: GallerySystemEntry[] = systems.map(({ manifest: m }) =>
    buildGalleryEntry(m)
  );

  const galleryIndex: ToneNoteGalleryIndex = {
    generatedAt,
    contentHash,
    systems: galleryEntries,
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
  const activeSlugs = new Set(systems.map((s) => s.manifest.slug));
  for (const existing of readdirSync(PUBLIC_PACKS_DIR, { withFileTypes: true })) {
    if (existing.isDirectory() && !activeSlugs.has(existing.name)) {
      rmSync(join(PUBLIC_PACKS_DIR, existing.name), { recursive: true, force: true });
    }
  }

  let totalZipBytes = 0;
  for (const system of systems) {
    const slug = system.manifest.slug;
    const slugDir = join(PUBLIC_PACKS_DIR, slug);
    mkdirSync(slugDir, { recursive: true });

    // Remove legacy brand.json if present from previous builds
    const legacyManifest = join(slugDir, "brand.json");
    if (existsSync(legacyManifest)) {
      rmSync(legacyManifest, { force: true });
    }

    writeTextIfChanged(join(slugDir, "pack.json"), `${JSON.stringify(system.manifest, null, 2)}\n`);
    writeTextIfChanged(join(slugDir, "SKILL.md"), system.skillMd);
    writeTextIfChanged(join(slugDir, "DESIGN.md"), system.designMd);
    writeTextIfChanged(join(slugDir, "tokens.css"), renderTokensCss(system, { includeCjk: false }));
    writeTextIfChanged(
      join(slugDir, "tailwind-v4.css"),
      buildTailwindV4ThemeCss(system, { includeCjk: false })
    );
    writeTextIfChanged(
      join(slugDir, "shadcn-theme.css"),
      buildShadcnCssVariables(system, { includeCjk: false })
    );
    writeTextIfChanged(
      join(slugDir, "tokens.json"),
      `${JSON.stringify(buildDtcgTokens(system), null, 2)}\n`
    );
    writeTextIfChanged(
      join(slugDir, "figma-variables.json"),
      `${JSON.stringify(buildFigmaVariables(system), null, 2)}\n`
    );
    writeTextIfChanged(join(slugDir, "primitives.tsx"), system.primitivesCode);

    for (const scene of system.manifest.scenes) {
      if (scene.id === "primitives") continue;
      const code = system.examples[scene.id];
      if (code) {
        writeTextIfChanged(join(slugDir, scene.file), code);
      }
    }

    const zipBytes = buildSystemZipBytes(system, {
      origin: CANONICAL_ORIGIN,
      includeCjk: false,
      compress: deflateRawNode,
    });
    const zipCjkBytes = buildSystemZipBytes(system, {
      origin: CANONICAL_ORIGIN,
      includeCjk: true,
      compress: deflateRawNode,
    });
    totalZipBytes += zipBytes.byteLength;
    writeBytesIfChanged(join(slugDir, "bundle.zip"), zipBytes);
    writeBytesIfChanged(join(slugDir, "bundle-cjk.zip"), zipCjkBytes);
  }

  writeFileSync(HASH_PATH, `${contentHash}\n`, "utf-8");

  const brandCount = systems.filter((s) => s.manifest.kind === "brand").length;
  const themeCount = systems.length - brandCount;
  const avgZipKiB = systems.length > 0 ? (totalZipBytes / systems.length / 1024).toFixed(1) : "0.0";
  console.log(
    `[build-registry] Built ${systems.length} systems (${brandCount} brands + ${themeCount} themes, hash=${contentHash}, avg DEFLATE zip=${avgZipKiB} KiB) -> catalog.ts, gallery-index.ts, manifest-index.ts, apps/web/public/_packs/`
  );
}

main();
