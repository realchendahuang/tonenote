import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { BrandManifest } from "../packages/core/src/types.ts";

const ROOT = resolve(import.meta.dirname, "..");
const BRANDS_ROOT = join(ROOT, "registry/brands");

const errors: string[] = [];

function fail(msg: string) {
  errors.push(msg);
}

function findBinaryFontFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      found.push(...findBinaryFontFiles(full));
    } else if (/\.(woff2?|ttf|otf|eot)$/i.test(entry.name)) {
      found.push(full);
    }
  }
  return found;
}

function main() {
  if (!existsSync(BRANDS_ROOT)) {
    fail("registry/brands directory is missing");
  } else {
    const fontFiles = findBinaryFontFiles(BRANDS_ROOT);
    if (fontFiles.length > 0) {
      fail(`Proprietary/binary font files are prohibited in registry/brands: ${fontFiles.join(", ")}`);
    }

    const dirs = readdirSync(BRANDS_ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("_"))
      .map((d) => d.name)
      .sort();

    if (dirs.length === 0) {
      fail("No brand directories found under registry/brands");
    }

    const requiredFiles = ["brand.json", "SKILL.md", "DESIGN.md", "tokens.css", "primitives.tsx"];

    for (const dir of dirs) {
      const base = join(BRANDS_ROOT, dir);
      for (const req of requiredFiles) {
        if (!existsSync(join(base, req))) {
          fail(`Brand "${dir}": missing required file ${req}`);
        }
      }
      if (!existsSync(join(base, "brand.json"))) continue;

      const manifest = JSON.parse(readFileSync(join(base, "brand.json"), "utf-8")) as BrandManifest;
      if (!/^TN-BRAND-[0-9]{3}$/.test(manifest.id)) {
        fail(`Brand "${dir}": invalid id "${manifest.id}" (expected TN-BRAND-001)`);
      }
      if (manifest.slug !== dir) {
        fail(`Brand "${dir}": manifest.slug "${manifest.slug}" must match directory name`);
      }
      if (!manifest.attribution?.disclaimer || manifest.attribution.disclaimer.length < 20) {
        fail(`Brand "${dir}": missing or too short attribution.disclaimer`);
      }
      if (!manifest.attribution?.fontStrategy?.length) {
        fail(`Brand "${dir}": attribution.fontStrategy must have at least 1 entry`);
      }
      if (!manifest.scenes || manifest.scenes.length < 5) {
        fail(`Brand "${dir}": manifest.scenes must declare at least 5 scenes (4 examples + primitives)`);
      }

      if (existsSync(join(base, "SKILL.md"))) {
        const skill = readFileSync(join(base, "SKILL.md"), "utf-8");
        if (skill.trim().length <= 400) {
          fail(`Brand "${dir}": SKILL.md must be > 400 characters`);
        }
      }
      if (existsSync(join(base, "DESIGN.md"))) {
        const design = readFileSync(join(base, "DESIGN.md"), "utf-8");
        if (design.trim().length <= 1500) {
          fail(`Brand "${dir}": DESIGN.md must be > 1500 characters`);
        }
      }
      if (existsSync(join(base, "tokens.css"))) {
        const css = readFileSync(join(base, "tokens.css"), "utf-8");
        if (!css.includes(":root") || !css.includes(".dark")) {
          fail(`Brand "${dir}": tokens.css must define both :root and .dark scopes`);
        }
      }

      for (const scene of manifest.scenes ?? []) {
        const filePath = join(base, scene.file);
        if (!existsSync(filePath)) {
          fail(`Brand "${dir}": declared scene "${scene.id}" file "${scene.file}" does not exist`);
          continue;
        }
        const src = readFileSync(filePath, "utf-8");
        if (/@\/|@tonenote\/|@registry\//.test(src)) {
          fail(`Brand "${dir}/${scene.file}": must be self-contained and must not import @/, @tonenote/, or @registry/`);
        }
      }
    }

    if (errors.length === 0) {
      console.log(`[validate-registry] All checks passed across ${dirs.length} brand packs (${dirs.join(", ")}).`);
    }
  }

  if (errors.length > 0) {
    for (const err of errors) {
      console.error("[FAIL]", err);
    }
    process.exit(1);
  }
}

main();
