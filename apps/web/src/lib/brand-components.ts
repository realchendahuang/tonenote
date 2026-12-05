import type { Locale, SystemSceneId } from "@tonenote/core";
import * as React from "react";

export type SystemSceneComponent =
  | React.ComponentType<{ locale?: Locale }>
  | React.LazyExoticComponent<React.ComponentType<{ locale?: Locale }>>;

interface SceneModule {
  default: React.ComponentType<{ locale?: Locale }>;
}

const EXAMPLE_MODULES = import.meta.glob<SceneModule>([
  "../../../../registry/systems/brands/tone/examples/*.tsx",
]);
const PRIMITIVES_MODULES = import.meta.glob<SceneModule>([
  "../../../../registry/systems/brands/tone/primitives.tsx",
]);

const SCENE_LOADER_BY_KEY = new Map<string, () => Promise<SceneModule>>();

for (const [key, loader] of Object.entries(PRIMITIVES_MODULES)) {
  const match = key.match(/\/registry\/systems\/brands\/(tone)\/primitives\.tsx$/);
  if (match) {
    SCENE_LOADER_BY_KEY.set(`${match[1]}/primitives`, loader);
  }
}

for (const [key, loader] of Object.entries(EXAMPLE_MODULES)) {
  const match = key.match(/\/registry\/systems\/brands\/(tone)\/examples\/([^/]+)\.tsx$/);
  if (match) {
    SCENE_LOADER_BY_KEY.set(`${match[1]}/${match[2]}`, loader);
  }
}

const LAZY_COMPONENT_CACHE = new Map<string, SystemSceneComponent>();

export function getSystemSceneComponent(
  slug: string,
  sceneId: SystemSceneId
): SystemSceneComponent | undefined {
  if (slug !== "tone") return undefined;

  const cacheKey = `${slug}/${sceneId}`;
  const cached = LAZY_COMPONENT_CACHE.get(cacheKey);
  if (cached) return cached;

  const loader = SCENE_LOADER_BY_KEY.get(cacheKey);
  if (!loader) return undefined;

  const lazyComponent = React.lazy(loader);
  LAZY_COMPONENT_CACHE.set(cacheKey, lazyComponent);
  return lazyComponent;
}
