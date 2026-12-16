export function isDirectExecution(metaUrl: string, argv1?: string): boolean;
export function resolveSandLightBg(rootDir?: string): string;
export function resolveRegistryCountLabel(publicDir?: string): string;

export const OG_IMAGE_SVG: string;

export const SITE_WEBMANIFEST: {
  readonly name: string;
  readonly short_name: string;
  readonly description: string;
  readonly start_url: string;
  readonly display: string;
  readonly background_color: string;
  readonly theme_color: string;
  readonly icons: ReadonlyArray<{
    readonly src: string;
    readonly sizes: string;
    readonly type: string;
    readonly purpose: string;
  }>;
};
