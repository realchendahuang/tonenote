import type { BrandManifest, BrandPack, BrandSceneId, BrandSceneIndexEntry } from "@tonenote/core";

export const DEFAULT_BRAND_SCENES: readonly BrandSceneIndexEntry[] = [
  { id: "landing", file: "examples/landing.tsx", title: { zh: "落地页", en: "Landing" } },
  { id: "workspace", file: "examples/workspace.tsx", title: { zh: "工作台", en: "Workspace" } },
  {
    id: "content-or-chat",
    file: "examples/content-or-chat.tsx",
    title: { zh: "核心交互", en: "Core Scene" },
  },
  {
    id: "auth-and-settings",
    file: "examples/auth-and-settings.tsx",
    title: { zh: "登录与设置", en: "Auth & Settings" },
  },
  { id: "primitives", file: "primitives.tsx", title: { zh: "原语实验室", en: "Primitives" } },
];

export interface LoadedBrandTokenPack {
  manifest: BrandManifest;
  tokensCss: string;
}

const textCache = new Map<string, Promise<string>>();
const manifestCache = new Map<string, Promise<BrandManifest>>();
const manifestValueCache = new Map<string, BrandManifest>();

export function fetchPackText(url: string): Promise<string> {
  const existing = textCache.get(url);
  if (existing) return existing;

  const req = fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`);
      }
      return res.text();
    })
    .catch((err) => {
      textCache.delete(url);
      throw err;
    });

  textCache.set(url, req);
  return req;
}

export function getCachedBrandManifest(slug: string): BrandManifest | null {
  return manifestValueCache.get(slug) ?? null;
}

export function loadBrandManifest(slug: string): Promise<BrandManifest> {
  const existing = manifestCache.get(slug);
  if (existing) return existing;

  const url = `/packs/${slug}/brand.json`;
  const req = fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`);
      }
      const manifest = (await res.json()) as BrandManifest;
      manifestValueCache.set(slug, manifest);
      return manifest;
    })
    .catch((err) => {
      manifestCache.delete(slug);
      throw err;
    });

  manifestCache.set(slug, req);
  return req;
}

export const fetchBrandManifest = loadBrandManifest;

export async function loadBrandPack(slug: string): Promise<LoadedBrandTokenPack> {
  const [manifest, tokensCss] = await Promise.all([
    loadBrandManifest(slug),
    fetchPackText(`/packs/${slug}/tokens.css`),
  ]);
  return { manifest, tokensCss };
}

export async function fetchBrandPackForPrompt(
  slug: string,
  sceneIds: readonly BrandSceneId[]
): Promise<BrandPack> {
  const selectedSet = new Set(sceneIds);
  const manifest = await loadBrandManifest(slug);

  const [skillMd, designMd, tokensCss, primitivesCode] = await Promise.all([
    fetchPackText(`/packs/${slug}/SKILL.md`),
    fetchPackText(`/packs/${slug}/DESIGN.md`),
    fetchPackText(`/packs/${slug}/tokens.css`),
    selectedSet.has("primitives")
      ? fetchPackText(`/packs/${slug}/primitives.tsx`)
      : Promise.resolve(""),
  ]);

  const exampleEntries = await Promise.all(
    manifest.scenes
      .filter((s) => s.id !== "primitives" && selectedSet.has(s.id))
      .map(async (scene) => {
        const code = await fetchPackText(`/packs/${slug}/${scene.file}`);
        return [scene.id, code] as const;
      })
  );

  const examples: Record<string, string> = {};
  for (const [id, code] of exampleEntries) {
    examples[id] = code;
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
