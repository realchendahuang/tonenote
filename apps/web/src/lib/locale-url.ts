import type { Locale, SystemKind } from "@tonenote/core";

export const SUPPORTED_LOCALES: readonly Locale[] = ["zh", "en"] as const;
export const DEFAULT_LOCALE: Locale = "zh";

export type LocalizedHomeRoute = "/zh" | "/en";
export type LocalizedFoundationsRoute = "/zh/foundations" | "/en/foundations";
export type LocalizedComponentsRoute = "/zh/components" | "/en/components";
export type LocalizedComponentDetailRoute = "/zh/components/$name" | "/en/components/$name";
export type LocalizedShowcasesRoute = "/zh/showcases" | "/en/showcases";
export type LocalizedShowcaseSceneRoute = "/zh/showcases/$scene" | "/en/showcases/$scene";
export type LocalizedThemesRoute = "/zh/themes" | "/en/themes";
export type LocalizedAboutRoute = "/zh/about" | "/en/about";
export type LocalizedGalleryRoute = LocalizedHomeRoute | LocalizedThemesRoute;
export type LocalizedNavRoute =
  | LocalizedHomeRoute
  | LocalizedFoundationsRoute
  | LocalizedComponentsRoute
  | LocalizedShowcasesRoute
  | LocalizedAboutRoute;
export type LocalizedDetailRoute =
  | "/zh/brands/$slug"
  | "/en/brands/$slug"
  | "/zh/themes/$slug"
  | "/en/themes/$slug";

export function isSupportedLocale(value: unknown): value is Locale {
  return value === "zh" || value === "en";
}

export function getLocalizedHomeRoute(locale: Locale): LocalizedHomeRoute {
  return locale === "en" ? "/en" : "/zh";
}

export function getLocalizedFoundationsRoute(locale: Locale): LocalizedFoundationsRoute {
  return locale === "en" ? "/en/foundations" : "/zh/foundations";
}

export function getLocalizedComponentsRoute(locale: Locale): LocalizedComponentsRoute {
  return locale === "en" ? "/en/components" : "/zh/components";
}

export function getLocalizedComponentDetailRoute(locale: Locale): LocalizedComponentDetailRoute {
  return locale === "en" ? "/en/components/$name" : "/zh/components/$name";
}

export function getLocalizedShowcasesRoute(locale: Locale): LocalizedShowcasesRoute {
  return locale === "en" ? "/en/showcases" : "/zh/showcases";
}

export function getLocalizedShowcaseSceneRoute(locale: Locale): LocalizedShowcaseSceneRoute {
  return locale === "en" ? "/en/showcases/$scene" : "/zh/showcases/$scene";
}

export function getLocalizedThemesRoute(locale: Locale): LocalizedThemesRoute {
  return locale === "en" ? "/en/themes" : "/zh/themes";
}

export function getLocalizedAboutRoute(locale: Locale): LocalizedAboutRoute {
  return locale === "en" ? "/en/about" : "/zh/about";
}

export function getLocalizedGalleryRoute(locale: Locale, kind: SystemKind): LocalizedGalleryRoute {
  return kind === "theme" ? getLocalizedThemesRoute(locale) : getLocalizedHomeRoute(locale);
}

export function getLocalizedDetailRoute(locale: Locale, kind: SystemKind): LocalizedDetailRoute {
  if (kind === "theme") {
    return locale === "en" ? "/en/themes/$slug" : "/zh/themes/$slug";
  }
  return locale === "en" ? "/en/brands/$slug" : "/zh/brands/$slug";
}

/**
 * Extracts a leading /zh or /en path segment if present.
 */
export function getLocaleFromPathname(pathname: string): Locale | undefined {
  const match = pathname.match(/^\/(zh|en)(?:\/|$)/);
  return match && isSupportedLocale(match[1]) ? match[1] : undefined;
}

/**
 * Removes a leading /zh or /en prefix, always returning a pathname starting with "/".
 */
export function stripLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/, "");
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

/**
 * Resolves the active locale from a URL's query string (?lang=zh|en) and pathname (/zh|en/...).
 * Query parameter takes precedence when valid so legacy ?lang= links always work.
 */
export function resolveLocaleFromLocation(pathname: string, searchStr = ""): Locale {
  if (searchStr) {
    const params = new URLSearchParams(searchStr);
    const queryLang = params.get("lang");
    if (isSupportedLocale(queryLang)) {
      return queryLang;
    }
  }
  return getLocaleFromPathname(pathname) ?? DEFAULT_LOCALE;
}

/**
 * Rewrites any app pathname + search string to use the canonical /zh or /en prefix,
 * preserving other query parameters (scene, mode, view, cjk, embed) while stripping redundant ?lang=.
 */
export function buildLocalizedHref(pathname: string, nextLocale: Locale, searchStr = ""): string {
  const rest = stripLocalePrefix(pathname);
  const localizedPath = rest === "/" ? `/${nextLocale}` : `/${nextLocale}${rest}`;

  if (!searchStr) {
    return localizedPath;
  }

  const params = new URLSearchParams(searchStr);
  params.delete("lang");
  const nextQuery = params.toString();
  return nextQuery ? `${localizedPath}?${nextQuery}` : localizedPath;
}
