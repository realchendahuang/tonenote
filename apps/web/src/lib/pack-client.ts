import type { BrandManifest, BrandPack, BrandSceneId } from "@tonenote/core";

const textCache = new Map<string, Promise<string>>();
const manifestCache = new Map<string, Promise<BrandManifest>>();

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

export function fetchBrandManifest(slug: string): Promise<BrandManifest> {
  const existing = manifestCache.get(slug);
  if (existing) return existing;

  const url = `/packs/${slug}/brand.json`;
  const req = fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`);
      }
      return (await res.json()) as BrandManifest;
    })
    .catch((err) => {
      manifestCache.delete(slug);
      throw err;
    });

  manifestCache.set(slug, req);
  return req;
}

export async function fetchBrandPackForPrompt(
  slug: string,
  sceneIds: readonly BrandSceneId[]
): Promise<BrandPack> {
  const selectedSet = new Set(sceneIds);
  const manifest = await fetchBrandManifest(slug);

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
