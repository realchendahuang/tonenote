import type { Locale } from "@tonenote/core";
import type * as React from "react";
import {
  ChartingThumb,
  EnteringDataThumb,
  FeedbackThumb,
  KeyboardsThumb,
  ModalityThumb,
  MotionThumb,
  SoundHapticsThumb,
  StatesThumb,
  TouchGesturesThumb,
  WritingThumb,
} from "./thumbnails/interaction-thumbs";
import {
  AccessibilityThumb,
  ComponentArchitectureThumb,
  GenerativeAiThumb,
  I18nRtlThumb,
  PlatformsThumb,
  TokensThumb,
} from "./thumbnails/system-thumbs";
import {
  ColorThumb,
  IconsThumb,
  IdentityThumb,
  LayoutThumb,
  MaterialsThumb,
  PrinciplesThumb,
  ShapeThumb,
  TypographyThumb,
} from "./thumbnails/visual-thumbs";

/**
 * Pure-static, language-neutral visual specimen router for all 24 `/guidelines`
 * specification topics inside the `h-[172px]` `CatalogPreviewCard` stage.
 * Consumes `--tone-*` semantic tokens exclusively and stays reactive to Light/Dark & palettes.
 */

export function SystemThumbnail({
  slug,
  locale: _locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement {
  switch (slug) {
    // brand (2)
    case "principles":
      return <PrinciplesThumb />;
    case "identity":
      return <IdentityThumb />;

    // foundations (6)
    case "color":
      return <ColorThumb />;
    case "typography":
      return <TypographyThumb />;
    case "layout":
      return <LayoutThumb />;
    case "shape":
      return <ShapeThumb />;
    case "materials":
      return <MaterialsThumb />;
    case "icons":
      return <IconsThumb />;

    // interaction (5)
    case "states":
      return <StatesThumb />;
    case "keyboards":
      return <KeyboardsThumb />;
    case "touch-gestures":
      return <TouchGesturesThumb />;
    case "motion":
      return <MotionThumb />;
    case "sound-haptics":
      return <SoundHapticsThumb />;

    // guidelines (5)
    case "writing":
      return <WritingThumb />;
    case "entering-data":
      return <EnteringDataThumb />;
    case "charting":
      return <ChartingThumb />;
    case "feedback":
      return <FeedbackThumb />;
    case "modality":
      return <ModalityThumb />;

    // resilience (2)
    case "accessibility":
      return <AccessibilityThumb />;
    case "i18n-rtl":
      return <I18nRtlThumb />;

    // architecture (4)
    case "tokens":
      return <TokensThumb />;
    case "component-architecture":
      return <ComponentArchitectureThumb />;
    case "platforms":
      return <PlatformsThumb />;
    case "generative-ai":
      return <GenerativeAiThumb />;

    default:
      return <PrinciplesThumb />;
  }
}
