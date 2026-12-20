import type { ToneCanvasId } from "@tonenote/core";

export interface ThemeStudioLocaleLabels {
  readonly archetypes: Readonly<Record<string, string>>;
  readonly canvases: Readonly<Record<ToneCanvasId, string>>;
  readonly fonts: Readonly<Record<string, string>>;
  readonly accentColors: Readonly<Record<string, string>>;
  readonly collisionHints: Readonly<{
    danger: string;
    success: string;
    warning: string;
  }>;
  readonly copyFailedToast: string;
  readonly copyFailedShort: string;
}
