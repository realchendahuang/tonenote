import type {
  SystemManifest,
  SystemPack,
  SystemSceneId,
  SystemSceneIndexEntry,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";

export const DEFAULT_SYSTEM_SCENES: readonly SystemSceneIndexEntry[] = [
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

export interface LoadedSystemTokenPack {
  manifest: SystemManifest;
  tokensCss: string;
}

const textCache = new Map<string, Promise<string>>();
const manifestCache = new Map<string, Promise<SystemManifest>>();
const manifestValueCache = new Map<string, SystemManifest>();

function withPackVersion(url: string): string {
  const hash = tonenoteGalleryIndex.contentHash;
  if (!hash || !(url.startsWith("/packs/") || url.startsWith("/r/"))) return url;
  if (/[?&]v=/.test(url)) return url;
  return `${url}${url.includes("?") ? "&" : "?"}v=${encodeURIComponent(hash)}`;
}

export function fetchPackText(url: string): Promise<string> {
  const versionedUrl = withPackVersion(url);
  const existing = textCache.get(versionedUrl);
  if (existing) return existing;

  const req = fetch(versionedUrl)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`);
      }
      return res.text();
    })
    .catch((err) => {
      textCache.delete(versionedUrl);
      throw err;
    });

  textCache.set(versionedUrl, req);
  return req;
}

export function getCachedSystemManifest(slug: string): SystemManifest | null {
  return manifestValueCache.get(slug) ?? null;
}

export function loadSystemManifest(slug: string): Promise<SystemManifest> {
  const existing = manifestCache.get(slug);
  if (existing) return existing;

  const url = withPackVersion(`/packs/${slug}/pack.json`);
  const req = fetch(url)
    .then(async (res) => {
      if (!res.ok) {
        throw new Error(`Failed to fetch ${url} (HTTP ${res.status})`);
      }
      const manifest = (await res.json()) as SystemManifest;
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

export async function loadSystemPack(slug: string): Promise<LoadedSystemTokenPack> {
  const [manifest, tokensCss] = await Promise.all([
    loadSystemManifest(slug),
    fetchPackText(`/packs/${slug}/tokens.css`),
  ]);
  return { manifest, tokensCss };
}

export async function fetchSystemPackForPrompt(
  slug: string,
  sceneIds: readonly SystemSceneId[]
): Promise<SystemPack> {
  const selectedSet = new Set(sceneIds);
  const manifest = await loadSystemManifest(slug);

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
