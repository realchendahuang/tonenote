import {
  ACTIVE_LOCALE_PREFIX_REGEX,
  ACTIVE_SITE_LOCALES,
  isActiveSiteLocale,
  stripToneLocalePrefix,
  type Locale,
} from "@tonenote/core";

export const SUPPORTED_LOCALES = ACTIVE_SITE_LOCALES;
export const DEFAULT_LOCALE: Locale = "en";

export type LocalizedHomeRoute = `/${Locale}`;
export type LocalizedComponentsRoute = `/${Locale}/components`;
export type LocalizedComponentDetailRoute = `/${Locale}/components/$name`;
export type LocalizedPatternsRoute = `/${Locale}/patterns`;
export type LocalizedPatternDetailRoute = `/${Locale}/patterns/$name`;
export type LocalizedSystemRoute = `/${Locale}/guidelines`;
export type LocalizedSystemTopicRoute = `/${Locale}/guidelines/$topic`;
export type LocalizedAboutRoute = `/${Locale}/about`;
export type LocalizedAiRoute = `/${Locale}/ai`;
export type LocalizedShowcaseRoute = `/${Locale}/showcase`;
export type LocalizedComparisonsRoute = `/${Locale}/comparisons`;
export type LocalizedComparisonsGenuiRoute = `/${Locale}/comparisons/genui`;

const CASE_INSENSITIVE_LOCALE_PREFIX_REGEX = new RegExp(ACTIVE_LOCALE_PREFIX_REGEX.source, "i");

export function isSupportedLocale(value: string | null | undefined): value is Locale {
  return isActiveSiteLocale(value);
}

/**
 * Normalizes mixed-case BCP-47 locale input (e.g. `"ZH"`, `"zh-TW"`, `"EN"`)
 * into a canonical lowercase supported `Locale`, or `undefined` if unsupported.
 */
export function normalizeLocaleInput(value: string | null | undefined): Locale | undefined {
  if (!value) return undefined;
  const lowered = value.trim().toLowerCase();
  return isSupportedLocale(lowered) ? lowered : undefined;
}

export function getLocalizedHomeRoute(locale: Locale): LocalizedHomeRoute {
  return `/${locale}`;
}

export function getLocalizedComponentsRoute(locale: Locale): LocalizedComponentsRoute {
  return `/${locale}/components`;
}

export function getLocalizedComponentDetailRoute(locale: Locale): LocalizedComponentDetailRoute {
  return `/${locale}/components/$name`;
}

export function getLocalizedPatternsRoute(locale: Locale): LocalizedPatternsRoute {
  return `/${locale}/patterns`;
}

export function getLocalizedPatternDetailRoute(locale: Locale): LocalizedPatternDetailRoute {
  return `/${locale}/patterns/$name`;
}

export function getLocalizedSystemRoute(locale: Locale): LocalizedSystemRoute {
  return `/${locale}/guidelines`;
}

export function getLocalizedSystemTopicRoute(locale: Locale): LocalizedSystemTopicRoute {
  return `/${locale}/guidelines/$topic`;
}

export function getLocalizedAboutRoute(locale: Locale): LocalizedAboutRoute {
  return `/${locale}/about`;
}

export function getLocalizedAiRoute(locale: Locale): LocalizedAiRoute {
  return `/${locale}/ai`;
}

export function getLocalizedShowcaseRoute(locale: Locale): LocalizedShowcaseRoute {
  return `/${locale}/showcase`;
}

export function getLocalizedComparisonsRoute(locale: Locale): LocalizedComparisonsRoute {
  return `/${locale}/comparisons`;
}

export function getLocalizedComparisonsGenuiRoute(locale: Locale): LocalizedComparisonsGenuiRoute {
  return `/${locale}/comparisons/genui`;
}

/**
 * Extracts a leading active locale path segment (`/en`, `/zh`, `/zh-TW`, `/ja`, ...) case-insensitively.
 */
export function getLocaleFromPathname(pathname: string): Locale | undefined {
  const match = pathname.match(CASE_INSENSITIVE_LOCALE_PREFIX_REGEX);
  return normalizeLocaleInput(match?.[1]);
}

/**
 * Returns the raw leading locale path segment if its casing differs from canonical lowercase
 * (e.g. `"/zh-TW/about"` -> `{ raw: "zh-TW", canonical: "zh-tw" }`), enabling clean redirect.
 */
export function getNonCanonicalLocalePrefix(
  pathname: string
): { raw: string; canonical: Locale } | null {
  const match = pathname.match(CASE_INSENSITIVE_LOCALE_PREFIX_REGEX);
  const raw = match?.[1];
  if (!raw) return null;
  const canonical = normalizeLocaleInput(raw);
  if (!canonical || raw === canonical) return null;
  return { raw, canonical };
}

/**
 * Removes any leading catalog locale prefix (`/en`, `/zh`, `/zh-TW`, `/ja`, `/ko`, `/ar`, ...),
 * always returning a pathname starting with "/".
 */
export function stripLocalePrefix(pathname: string): string {
  const caseStripped = pathname.replace(CASE_INSENSITIVE_LOCALE_PREFIX_REGEX, "");
  if (caseStripped !== pathname) {
    if (!caseStripped) return "/";
    return caseStripped.startsWith("/") ? caseStripped : `/${caseStripped}`;
  }
  return stripToneLocalePrefix(pathname);
}

/**
 * Strips any locale prefix AND trailing slashes (preserving `"/"` for root),
 * ensuring `/en/ai/` and `/en/ai` match identically in navigation & bucket resolvers.
 */
export function normalizePathname(pathname: string): string {
  const stripped = stripLocalePrefix(pathname).replace(/\/+$/, "");
  return stripped || "/";
}

/**
 * Resolves the active locale from a URL's query string (`?lang=...`) and pathname (`/<locale>/...`).
 * Query parameter takes precedence when valid (case-insensitive) so legacy `?lang=` links always work.
 */
export function resolveLocaleFromLocation(pathname: string, searchStr = ""): Locale {
  if (searchStr) {
    const params = new URLSearchParams(searchStr);
    const queryLang = normalizeLocaleInput(params.get("lang"));
    if (queryLang) {
      return queryLang;
    }
  }
  return getLocaleFromPathname(pathname) ?? DEFAULT_LOCALE;
}

/**
 * Rewrites any app pathname + search string + optional hash to use the canonical `/<locale>` prefix,
 * preserving other query parameters (`scene`, `mode`, `view`, `accent`, `canvas`, `font`) and `#hash`
 * while stripping redundant `?lang=`.
 */
export function buildLocalizedHref(
  pathname: string,
  nextLocale: Locale,
  searchStr = "",
  hash = ""
): string {
  const rest = stripLocalePrefix(pathname);
  const localizedPath = rest === "/" ? `/${nextLocale}` : `/${nextLocale}${rest}`;

  let queryPart = "";
  if (searchStr) {
    const params = new URLSearchParams(searchStr);
    params.delete("lang");
    const nextQuery = params.toString();
    if (nextQuery) {
      queryPart = `?${nextQuery}`;
    }
  }

  let hashPart = "";
  if (hash) {
    hashPart = hash.startsWith("#") ? hash : `#${hash}`;
  }

  return `${localizedPath}${queryPart}${hashPart}`;
}
