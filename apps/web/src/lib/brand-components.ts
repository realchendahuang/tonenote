import type { BrandSceneId, Locale } from "@tonenote/core";
import * as React from "react";

export type BrandSceneComponent =
  | React.ComponentType<{ locale?: Locale }>
  | React.LazyExoticComponent<React.ComponentType<{ locale?: Locale }>>;

interface SceneModule {
  default: React.ComponentType<{ locale?: Locale }>;
}

const EXAMPLE_MODULES = import.meta.glob<SceneModule>(
  "../../../../registry/brands/*/examples/*.tsx"
);
const PRIMITIVES_MODULES = import.meta.glob<SceneModule>(
  "../../../../registry/brands/*/primitives.tsx"
);

const LAZY_COMPONENT_CACHE = new Map<string, BrandSceneComponent>();

function resolveSceneLoader(
  slug: string,
  sceneId: BrandSceneId
): (() => Promise<SceneModule>) | undefined {
  if (sceneId === "primitives") {
    const suffix = `/registry/brands/${slug}/primitives.tsx`;
    for (const [key, loader] of Object.entries(PRIMITIVES_MODULES)) {
      if (key.endsWith(suffix)) return loader;
    }
    return undefined;
  }

  const suffix = `/registry/brands/${slug}/examples/${sceneId}.tsx`;
  for (const [key, loader] of Object.entries(EXAMPLE_MODULES)) {
    if (key.endsWith(suffix)) return loader;
  }
  return undefined;
}

export function getBrandSceneComponent(
  slug: string,
  sceneId: BrandSceneId
): BrandSceneComponent | undefined {
  const cacheKey = `${slug}/${sceneId}`;
  const cached = LAZY_COMPONENT_CACHE.get(cacheKey);
  if (cached) return cached;

  const loader = resolveSceneLoader(slug, sceneId);
  if (!loader) return undefined;

  const lazyComponent = React.lazy(loader);
  LAZY_COMPONENT_CACHE.set(cacheKey, lazyComponent);
  return lazyComponent;
}
