import * as React from "react";
import type { BrandSceneId, Locale } from "@tonenote/core";

export type BrandSceneComponent =
  | React.ComponentType<{ locale?: Locale }>
  | React.LazyExoticComponent<React.ComponentType<{ locale?: Locale }>>;

export const BRAND_SCENE_COMPONENTS: Record<
  string,
  Partial<Record<BrandSceneId, BrandSceneComponent>>
> = {
  claude: {
    landing: React.lazy(() => import("@registry/brands/claude/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/claude/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/claude/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/claude/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/claude/primitives")),
  },
  notion: {
    landing: React.lazy(() => import("@registry/brands/notion/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/notion/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/notion/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/notion/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/notion/primitives")),
  },
  apple: {
    landing: React.lazy(() => import("@registry/brands/apple/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/apple/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/apple/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/apple/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/apple/primitives")),
  },
  "material-3": {
    landing: React.lazy(() => import("@registry/brands/material-3/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/material-3/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/material-3/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/material-3/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/material-3/primitives")),
  },
  linear: {
    landing: React.lazy(() => import("@registry/brands/linear/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/linear/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/linear/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/linear/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/linear/primitives")),
  },
  stripe: {
    landing: React.lazy(() => import("@registry/brands/stripe/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/stripe/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/stripe/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/stripe/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/stripe/primitives")),
  },
  "vercel-geist": {
    landing: React.lazy(() => import("@registry/brands/vercel-geist/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/vercel-geist/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/vercel-geist/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/vercel-geist/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/vercel-geist/primitives")),
  },
  "ibm-carbon": {
    landing: React.lazy(() => import("@registry/brands/ibm-carbon/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/ibm-carbon/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/ibm-carbon/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/ibm-carbon/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/ibm-carbon/primitives")),
  },
  "nothing-os": {
    landing: React.lazy(() => import("@registry/brands/nothing-os/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/nothing-os/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/nothing-os/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/nothing-os/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/nothing-os/primitives")),
  },
  neumorphism: {
    landing: React.lazy(() => import("@registry/brands/neumorphism/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/neumorphism/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/neumorphism/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/neumorphism/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/neumorphism/primitives")),
  },
  "neo-brutalism": {
    landing: React.lazy(() => import("@registry/brands/neo-brutalism/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/neo-brutalism/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/neo-brutalism/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/neo-brutalism/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/neo-brutalism/primitives")),
  },
  "swiss-international": {
    landing: React.lazy(() => import("@registry/brands/swiss-international/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/swiss-international/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/swiss-international/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/swiss-international/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/swiss-international/primitives")),
  },
  "retro-terminal": {
    landing: React.lazy(() => import("@registry/brands/retro-terminal/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/retro-terminal/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/retro-terminal/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/retro-terminal/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/retro-terminal/primitives")),
  },
  "tactile-industrial": {
    landing: React.lazy(() => import("@registry/brands/tactile-industrial/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/tactile-industrial/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/tactile-industrial/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/tactile-industrial/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/tactile-industrial/primitives")),
  },
  claymorphism: {
    landing: React.lazy(() => import("@registry/brands/claymorphism/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/claymorphism/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/claymorphism/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/claymorphism/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/claymorphism/primitives")),
  },
  "fluent-2": {
    landing: React.lazy(() => import("@registry/brands/fluent-2/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/fluent-2/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/fluent-2/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/fluent-2/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/fluent-2/primitives")),
  },
  "figma-ui3": {
    landing: React.lazy(() => import("@registry/brands/figma-ui3/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/figma-ui3/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/figma-ui3/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/figma-ui3/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/figma-ui3/primitives")),
  },
  duolingo: {
    landing: React.lazy(() => import("@registry/brands/duolingo/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/duolingo/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/duolingo/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/duolingo/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/duolingo/primitives")),
  },
  airbnb: {
    landing: React.lazy(() => import("@registry/brands/airbnb/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/airbnb/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/airbnb/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/airbnb/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/airbnb/primitives")),
  },
  "shopify-polaris": {
    landing: React.lazy(() => import("@registry/brands/shopify-polaris/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/shopify-polaris/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/shopify-polaris/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/shopify-polaris/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/shopify-polaris/primitives")),
  },
  "github-primer": {
    landing: React.lazy(() => import("@registry/brands/github-primer/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/github-primer/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/github-primer/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/github-primer/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/github-primer/primitives")),
  },
  "retro-os": {
    landing: React.lazy(() => import("@registry/brands/retro-os/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/retro-os/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/retro-os/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/retro-os/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/retro-os/primitives")),
  },
  "frutiger-aero": {
    landing: React.lazy(() => import("@registry/brands/frutiger-aero/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/frutiger-aero/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/frutiger-aero/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/frutiger-aero/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/frutiger-aero/primitives")),
  },
  "luxury-editorial": {
    landing: React.lazy(() => import("@registry/brands/luxury-editorial/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/luxury-editorial/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/luxury-editorial/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/luxury-editorial/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/luxury-editorial/primitives")),
  },
  "hand-drawn": {
    landing: React.lazy(() => import("@registry/brands/hand-drawn/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/hand-drawn/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/hand-drawn/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/hand-drawn/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/hand-drawn/primitives")),
  },
  "neo-oriental": {
    landing: React.lazy(() => import("@registry/brands/neo-oriental/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/neo-oriental/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/neo-oriental/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/neo-oriental/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/neo-oriental/primitives")),
  },
  "tactical-hud": {
    landing: React.lazy(() => import("@registry/brands/tactical-hud/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/tactical-hud/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/tactical-hud/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/tactical-hud/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/tactical-hud/primitives")),
  },
  risograph: {
    landing: React.lazy(() => import("@registry/brands/risograph/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/risograph/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/risograph/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/risograph/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/risograph/primitives")),
  },
  "art-deco": {
    landing: React.lazy(() => import("@registry/brands/art-deco/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/art-deco/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/art-deco/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/art-deco/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/art-deco/primitives")),
  },
  skeuomorphism: {
    landing: React.lazy(() => import("@registry/brands/skeuomorphism/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/skeuomorphism/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/skeuomorphism/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/skeuomorphism/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/skeuomorphism/primitives")),
  },
  spotify: {
    landing: React.lazy(() => import("@registry/brands/spotify/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/spotify/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/spotify/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/spotify/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/spotify/primitives")),
  },
  supabase: {
    landing: React.lazy(() => import("@registry/brands/supabase/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/supabase/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/supabase/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/supabase/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/supabase/primitives")),
  },
  raycast: {
    landing: React.lazy(() => import("@registry/brands/raycast/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/raycast/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/raycast/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/raycast/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/raycast/primitives")),
  },
  discord: {
    landing: React.lazy(() => import("@registry/brands/discord/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/discord/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/discord/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/discord/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/discord/primitives")),
  },
  "gov-uk": {
    landing: React.lazy(() => import("@registry/brands/gov-uk/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/gov-uk/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/gov-uk/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/gov-uk/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/gov-uk/primitives")),
  },
  "ant-design": {
    landing: React.lazy(() => import("@registry/brands/ant-design/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/ant-design/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/ant-design/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/ant-design/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/ant-design/primitives")),
  },
  wise: {
    landing: React.lazy(() => import("@registry/brands/wise/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/wise/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/wise/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/wise/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/wise/primitives")),
  },
  posthog: {
    landing: React.lazy(() => import("@registry/brands/posthog/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/posthog/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/posthog/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/posthog/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/posthog/primitives")),
  },
  "the-verge": {
    landing: React.lazy(() => import("@registry/brands/the-verge/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/the-verge/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/the-verge/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/the-verge/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/the-verge/primitives")),
  },
  "pixel-arcade": {
    landing: React.lazy(() => import("@registry/brands/pixel-arcade/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/pixel-arcade/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/pixel-arcade/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/pixel-arcade/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/pixel-arcade/primitives")),
  },
  "e-ink": {
    landing: React.lazy(() => import("@registry/brands/e-ink/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/e-ink/examples/workspace")),
    "content-or-chat": React.lazy(() => import("@registry/brands/e-ink/examples/content-or-chat")),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/e-ink/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/e-ink/primitives")),
  },
  vaporwave: {
    landing: React.lazy(() => import("@registry/brands/vaporwave/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/vaporwave/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/vaporwave/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/vaporwave/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/vaporwave/primitives")),
  },
  "y2k-chrome": {
    landing: React.lazy(() => import("@registry/brands/y2k-chrome/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/y2k-chrome/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/y2k-chrome/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/y2k-chrome/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/y2k-chrome/primitives")),
  },
  "aurora-glass": {
    landing: React.lazy(() => import("@registry/brands/aurora-glass/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/aurora-glass/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/aurora-glass/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/aurora-glass/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/aurora-glass/primitives")),
  },
  biophilic: {
    landing: React.lazy(() => import("@registry/brands/biophilic/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/biophilic/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/biophilic/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/biophilic/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/biophilic/primitives")),
  },
  "memphis-pop": {
    landing: React.lazy(() => import("@registry/brands/memphis-pop/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/memphis-pop/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/memphis-pop/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/memphis-pop/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/memphis-pop/primitives")),
  },
  "dark-academia": {
    landing: React.lazy(() => import("@registry/brands/dark-academia/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/dark-academia/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/dark-academia/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/dark-academia/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/dark-academia/primitives")),
  },
  "analog-film": {
    landing: React.lazy(() => import("@registry/brands/analog-film/examples/landing")),
    workspace: React.lazy(() => import("@registry/brands/analog-film/examples/workspace")),
    "content-or-chat": React.lazy(
      () => import("@registry/brands/analog-film/examples/content-or-chat")
    ),
    "auth-and-settings": React.lazy(
      () => import("@registry/brands/analog-film/examples/auth-and-settings")
    ),
    primitives: React.lazy(() => import("@registry/brands/analog-film/primitives")),
  },
};

export function getBrandSceneComponent(
  slug: string,
  sceneId: BrandSceneId
): BrandSceneComponent | undefined {
  return BRAND_SCENE_COMPONENTS[slug]?.[sceneId];
}
