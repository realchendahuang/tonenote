import type * as React from "react";

export const SLEEVE_SHELL_CLASS =
  "relative aspect-square w-full overflow-hidden rounded-[14px] p-6 flex flex-col justify-between transition-all duration-300 ease-out shadow-[0_10px_28px_-14px_rgba(17,17,16,0.14),0_2px_6px_-1px_rgba(17,17,16,0.05)] group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_-16px_rgba(17,17,16,0.22)]";

export interface BrandCoverProps {
  catalogNo: string;
  shellClass: string;
}

export type BrandCoverComponent = React.ComponentType<BrandCoverProps>;

interface CoverModule {
  default: BrandCoverComponent;
}

const COVER_MODULES = import.meta.glob<CoverModule>("../../../../registry/brands/*/cover.tsx", {
  eager: true,
});

const COVER_BY_SLUG = new Map<string, BrandCoverComponent>();

for (const [key, mod] of Object.entries(COVER_MODULES)) {
  const match = key.match(/\/registry\/brands\/([^/]+)\/cover\.tsx$/);
  if (match && mod?.default) {
    COVER_BY_SLUG.set(match[1], mod.default);
  }
}

export function getBrandCoverComponent(slug: string): BrandCoverComponent | undefined {
  return COVER_BY_SLUG.get(slug);
}
