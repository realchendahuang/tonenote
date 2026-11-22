import type { Locale } from "@tonenote/core";

export const SUPPORTED_LOCALES: readonly Locale[] = ["zh", "en"] as const;
export const DEFAULT_LOCALE: Locale = "zh";

export function isSupportedLocale(value: unknown): value is Locale {
  return value === "zh" || value === "en";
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
export function buildLocalizedHref(
  pathname: string,
  nextLocale: Locale,
  searchStr = ""
): string {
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
