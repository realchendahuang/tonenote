import type { Locale, SystemSceneId } from "@tonenote/core";
import * as React from "react";

export type SystemSceneComponent =
  | React.ComponentType<{ locale?: Locale }>
  | React.LazyExoticComponent<React.ComponentType<{ locale?: Locale }>>;

interface SceneModule {
  default: React.ComponentType<{ locale?: Locale }>;
}

const EXAMPLE_MODULES = import.meta.glob<SceneModule>([
  "../../../../registry/systems/brands/*/examples/*.tsx",
  "../../../../registry/systems/themes/*/examples/*.tsx",
]);
const PRIMITIVES_MODULES = import.meta.glob<SceneModule>([
  "../../../../registry/systems/brands/*/primitives.tsx",
  "../../../../registry/systems/themes/*/primitives.tsx",
]);

const LAZY_COMPONENT_CACHE = new Map<string, SystemSceneComponent>();

function resolveSceneLoader(
  slug: string,
  sceneId: SystemSceneId
): (() => Promise<SceneModule>) | undefined {
  if (sceneId === "primitives") {
    const brandSuffix = `/registry/systems/brands/${slug}/primitives.tsx`;
    const themeSuffix = `/registry/systems/themes/${slug}/primitives.tsx`;
    for (const [key, loader] of Object.entries(PRIMITIVES_MODULES)) {
      if (key.endsWith(brandSuffix) || key.endsWith(themeSuffix)) return loader;
    }
    return undefined;
  }

  const brandSuffix = `/registry/systems/brands/${slug}/examples/${sceneId}.tsx`;
  const themeSuffix = `/registry/systems/themes/${slug}/examples/${sceneId}.tsx`;
  for (const [key, loader] of Object.entries(EXAMPLE_MODULES)) {
    if (key.endsWith(brandSuffix) || key.endsWith(themeSuffix)) return loader;
  }
  return undefined;
}

export function getSystemSceneComponent(
  slug: string,
  sceneId: SystemSceneId
): SystemSceneComponent | undefined {
  const cacheKey = `${slug}/${sceneId}`;
  const cached = LAZY_COMPONENT_CACHE.get(cacheKey);
  if (cached) return cached;

  const loader = resolveSceneLoader(slug, sceneId);
  if (!loader) return undefined;

  const lazyComponent = React.lazy(loader);
  LAZY_COMPONENT_CACHE.set(cacheKey, lazyComponent);
  return lazyComponent;
}
