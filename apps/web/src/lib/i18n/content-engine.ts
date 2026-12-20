import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CONTENT_SECTIONS,
  EXTRA_CONTENT_LOCALES,
  extractDictionaryFromModule,
  getContentDictionaryLoader,
  isExtraContentLocale,
  needsContentLocale,
  type ContentDictionary,
  type ContentSectionId,
  type ExtraContentLocale,
} from "./content";

export {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  CONTENT_SECTION_MANIFEST,
  CONTENT_SECTIONS,
  EXTRA_CONTENT_LOCALES,
  isContentSectionId,
  isExtraContentLocale,
  listAvailableContentPairs,
  needsContentLocale,
  SYSTEM_GROUP_TO_CONTENT_SECTION,
  type ContentDictionary,
  type ContentDictionaryModule,
  type ContentSectionId,
  type ContentSectionMeta,
  type ExtraContentLocale,
} from "./content";

export const DISAMBIGUATION_SEPARATOR = "\u0000";

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype", "toString", "valueOf"]);

function hasOwn(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function isChineseScriptLocale(locale: string): boolean {
  const normalized = locale.trim().toLowerCase();
  return normalized === "zh" || normalized === "zh-tw" || normalized.startsWith("zh-");
}

function toNullProtoDictionary(source: ContentDictionary): Record<string, string> {
  const dict = Object.create(null) as Record<string, string>;
  for (const [key, value] of Object.entries(source)) {
    if (typeof value === "string") {
      dict[key] = value;
    }
  }
  return dict;
}

/**
 * Resolves any BCP-47 locale input to one of the 8 lazy-loaded secondary locales,
 * or `null` for `en`, `zh`, and unknown locales.
 */
export function resolveExtraContentLocale(
  locale: Locale | (string & {})
): ExtraContentLocale | null {
  const normalized = locale.trim().toLowerCase();
  if (!normalized || FORBIDDEN_KEYS.has(normalized)) return null;
  if (normalized === "en" || normalized === "zh" || normalized === "zh-cn") return null;
  if (isExtraContentLocale(normalized)) return normalized;
  if (normalized === "zh-hant" || normalized === "zh-hk" || normalized === "zh-mo") {
    return "zh-tw";
  }
  const base = normalized.split(/[-_]/)[0] ?? "";
  if (base && !FORBIDDEN_KEYS.has(base) && isExtraContentLocale(base)) {
    return base;
  }
  return null;
}

export function makeDisambiguatedKey(en: string, zh: string): string {
  return `${en}${DISAMBIGUATION_SEPARATOR}${zh}`;
}

export type CopyVars = Record<string, string | number>;

const PLACEHOLDER_RE = /\{([A-Za-z0-9_]+)\}/g;

/**
 * Replaces `{varName}` tokens cleanly while leaving unknown placeholders intact
 * and guarding against prototype-chain lookups.
 */
export function interpolateCopy(template: string, vars?: CopyVars): string {
  if (!vars) return template;
  return template.replace(PLACEHOLDER_RE, (match, name: string) => {
    if (!hasOwn(vars, name)) return match;
    return String(vars[name]);
  });
}

// Null-prototype cache keyed by `${extraLocale}:${section}`
const CONTENT_CACHE: Record<string, Record<string, string>> = Object.create(null) as Record<
  string,
  Record<string, string>
>;
const pendingLoads = new Map<string, Promise<ContentDictionary | undefined>>();
const listeners = new Set<() => void>();
let contentVersion = 0;

function notifyContentListeners(): void {
  contentVersion += 1;
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeContentDictionaries(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getContentVersion(): number {
  return contentVersion;
}

export function getLoadedContentPairCount(): number {
  return Object.keys(CONTENT_CACHE).length;
}

/**
 * Registers or overrides a `(locale, section)` dictionary synchronously (useful for tests
 * and runtime extensions). Rejects prototype-chain keys and unknown locales.
 */
export function registerContentDictionary(
  locale: ExtraContentLocale | (string & {}),
  section: ContentSectionId,
  dictionary: ContentDictionary
): void {
  const extraLocale = resolveExtraContentLocale(locale);
  if (!extraLocale) return;
  CONTENT_CACHE[`${extraLocale}:${section}`] = toNullProtoDictionary(dictionary);
  notifyContentListeners();
}

export function getLoadedContentDictionary(
  locale: Locale | (string & {}),
  section: ContentSectionId
): ContentDictionary | undefined {
  const extraLocale = resolveExtraContentLocale(locale);
  if (!extraLocale) return undefined;
  return CONTENT_CACHE[`${extraLocale}:${section}`];
}

export function hasLoadedContentDictionary(
  locale: Locale | (string & {}),
  section: ContentSectionId
): boolean {
  const extraLocale = resolveExtraContentLocale(locale);
  if (!extraLocale) return true;
  return hasOwn(CONTENT_CACHE, `${extraLocale}:${section}`);
}

/**
 * Ensures the lazy content dictionary chunk for `(locale, section)` is loaded.
 * - `en` and `zh` resolve immediately with 0 KB chunk overhead.
 * - Deduplicates concurrent loads for the same `(locale, section)`.
 * - Resolves cleanly to `undefined` if no chunk exists yet for that pair.
 */
export async function ensureContentLocale(
  locale: Locale | (string & {}),
  section: ContentSectionId
): Promise<ContentDictionary | undefined> {
  const extraLocale = resolveExtraContentLocale(locale);
  if (!extraLocale) return undefined;

  const cacheKey = `${extraLocale}:${section}`;
  if (hasOwn(CONTENT_CACHE, cacheKey)) {
    return CONTENT_CACHE[cacheKey];
  }

  const loader = getContentDictionaryLoader(extraLocale, section);
  if (!loader) return undefined;

  let pending = pendingLoads.get(cacheKey);
  if (!pending) {
    pending = loader()
      .then((mod) => {
        pendingLoads.delete(cacheKey);
        const extracted = extractDictionaryFromModule(mod);
        if (!extracted) return undefined;
        const normalizedDict = toNullProtoDictionary(extracted);
        CONTENT_CACHE[cacheKey] = normalizedDict;
        notifyContentListeners();
        return normalizedDict;
      })
      .catch(() => {
        pendingLoads.delete(cacheKey);
        return undefined;
      });
    pendingLoads.set(cacheKey, pending);
  }
  return pending;
}

/**
 * Loads multiple content sections for `locale` in parallel.
 * No-ops synchronously for `en` and `zh`.
 */
export async function ensureContentLocales(
  locale: Locale | (string & {}),
  sections: readonly ContentSectionId[]
): Promise<void> {
  if (!needsContentLocale(locale) || sections.length === 0) return;
  await Promise.all(sections.map((section) => ensureContentLocale(locale, section)));
}

/**
 * Preloads all available content dictionaries (for a specific extra locale or all 8 extra locales).
 * Intended for test suites and full-catalog coverage verification.
 */
export async function preloadAllContentDictionaries(locale?: ExtraContentLocale): Promise<void> {
  const targetLocales: readonly ExtraContentLocale[] = locale ? [locale] : EXTRA_CONTENT_LOCALES;
  const tasks: Array<Promise<unknown>> = [];
  for (const loc of targetLocales) {
    for (const sec of CONTENT_SECTIONS) {
      if (getContentDictionaryLoader(loc, sec)) {
        tasks.push(ensureContentLocale(loc, sec));
      }
    }
  }
  await Promise.all(tasks);
}

function resolveLocaleCopyWithDict(
  locale: Locale | (string & {}),
  dict: ContentDictionary | undefined,
  zh: string,
  en: string,
  vars?: CopyVars
): string {
  if (locale === "en") return interpolateCopy(en, vars);
  if (locale === "zh") return interpolateCopy(zh, vars);

  if (dict) {
    const disambiguated = makeDisambiguatedKey(en, zh);
    if (hasOwn(dict, disambiguated)) {
      return interpolateCopy(dict[disambiguated]!, vars);
    }
    if (hasOwn(dict, en)) {
      return interpolateCopy(dict[en]!, vars);
    }
  }

  return interpolateCopy(isChineseScriptLocale(locale) ? zh : en, vars);
}

export interface KeyedCopyPair {
  readonly zh: string;
  readonly en: string;
}

function resolveLocaleKeyWithDict(
  locale: Locale | (string & {}),
  dict: ContentDictionary | undefined,
  key: string,
  zh: string,
  en: string,
  vars?: CopyVars
): string {
  if (locale === "en") return interpolateCopy(en, vars);
  if (locale === "zh") return interpolateCopy(zh, vars);

  if (dict) {
    if (hasOwn(dict, key)) {
      return interpolateCopy(dict[key]!, vars);
    }
    const disambiguated = makeDisambiguatedKey(en, zh);
    if (hasOwn(dict, disambiguated)) {
      return interpolateCopy(dict[disambiguated]!, vars);
    }
    if (hasOwn(dict, en)) {
      return interpolateCopy(dict[en]!, vars);
    }
  }

  return interpolateCopy(isChineseScriptLocale(locale) ? zh : en, vars);
}

/**
 * Pure non-hook lookup helper for short-ID schema sections (such as `comparisons`).
 *
 * Lookup order for the 8 extra locales:
 * 1. `key` (compact short ID)
 * 2. `${en}\u0000${zh}` / `en` (legacy fallback)
 * 3. `isChineseScriptLocale(locale) ? zh : en`
 */
export function resolveLocaleKey(
  locale: Locale | (string & {}),
  section: ContentSectionId,
  key: string,
  zh: string,
  en: string,
  vars?: CopyVars
): string {
  if (locale === "en") return interpolateCopy(en, vars);
  if (locale === "zh") return interpolateCopy(zh, vars);
  const dict = getLoadedContentDictionary(locale, section);
  return resolveLocaleKeyWithDict(locale, dict, key, zh, en, vars);
}

/**
 * Pure non-hook lookup helper for data layers, utilities, and module-level formatters.
 *
 * Lookup order for the 8 extra locales:
 * 1. `${en}\u0000${zh}` (disambiguated key for homonyms)
 * 2. `en` (standard English source key)
 * 3. Fallback: `isChineseLocale(locale) ? zh : en`
 */
export function resolveLocaleCopy(
  locale: Locale | (string & {}),
  section: ContentSectionId,
  zh: string,
  en: string,
  vars?: CopyVars
): string {
  if (locale === "en") return interpolateCopy(en, vars);
  if (locale === "zh") return interpolateCopy(zh, vars);
  const dict = getLoadedContentDictionary(locale, section);
  return resolveLocaleCopyWithDict(locale, dict, zh, en, vars);
}

/**
 * Lightweight locale context populated by `GalleryProvider` so `useLocaleCopy(section)`
 * works anywhere in the React tree without coupling `content-engine.ts` to `gallery-store.tsx`
 * and never throws in standalone unit tests that render sub-components directly.
 */
const ContentLocaleContext = React.createContext<Locale>("en");

export function ContentLocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children?: React.ReactNode;
}): React.ReactElement {
  return React.createElement(ContentLocaleContext.Provider, { value: locale }, children);
}

export type LocaleCopyFn = (zh: string, en: string, vars?: CopyVars) => string;
export type LocaleKeyCopyFn<K extends string> = (id: K, vars?: CopyVars) => string;

/**
 * Subscribes a React component to a lazy short-ID content dictionary for `section`,
 * resolving `en` and `zh` straight from `base` with 0 KB chunk overhead and looking up
 * compact short IDs in the 8 secondary locale dictionaries.
 */
export function useLocaleKeyCopy<T extends Readonly<Record<string, KeyedCopyPair>>>(
  section: ContentSectionId,
  base: T,
  explicitLocale?: Locale
): LocaleKeyCopyFn<Extract<keyof T, string>> {
  const contextLocale = React.useContext(ContentLocaleContext);
  const activeLocale = explicitLocale ?? contextLocale;

  const version = React.useSyncExternalStore(
    subscribeContentDictionaries,
    getContentVersion,
    getContentVersion
  );
  void version;

  const dict = getLoadedContentDictionary(activeLocale, section);

  React.useEffect(() => {
    if (needsContentLocale(activeLocale) && !hasLoadedContentDictionary(activeLocale, section)) {
      void ensureContentLocale(activeLocale, section);
    }
  }, [activeLocale, section]);

  return React.useCallback<LocaleKeyCopyFn<Extract<keyof T, string>>>(
    (id, vars) => {
      const pair = base[id];
      if (!pair) return id;
      return dict
        ? resolveLocaleKeyWithDict(activeLocale, dict, id, pair.zh, pair.en, vars)
        : resolveLocaleKey(activeLocale, section, id, pair.zh, pair.en, vars);
    },
    [activeLocale, base, dict, section]
  );
}

/**
 * Subscribes a React component to the lazy content dictionary for `section` and returns a
 * strongly typed `t(zh, en, vars?)` function.
 *
 * - Pass only `section` inside any `GalleryProvider` route/component to track the active locale.
 * - Pass an explicit `locale` prop in standalone demo components (`ButtonDemo({ locale })`) so
 *   they work both inside the app and in isolated unit tests.
 * - Zero overhead for `en` and `zh` (never schedules dynamic imports).
 * - Automatically triggers chunk loading and re-renders cleanly if the chunk arrives asynchronously.
 */
export function useLocaleCopy(section: ContentSectionId, explicitLocale?: Locale): LocaleCopyFn {
  const contextLocale = React.useContext(ContentLocaleContext);
  const activeLocale = explicitLocale ?? contextLocale;

  // Subscribe to async chunk arrivals (SSR-safe via identical server snapshot).
  const version = React.useSyncExternalStore(
    subscribeContentDictionaries,
    getContentVersion,
    getContentVersion
  );
  void version;

  const dict = getLoadedContentDictionary(activeLocale, section);

  React.useEffect(() => {
    if (needsContentLocale(activeLocale) && !hasLoadedContentDictionary(activeLocale, section)) {
      void ensureContentLocale(activeLocale, section);
    }
  }, [activeLocale, section]);

  return React.useCallback<LocaleCopyFn>(
    (zh, en, vars) =>
      dict
        ? resolveLocaleCopyWithDict(activeLocale, dict, zh, en, vars)
        : resolveLocaleCopy(activeLocale, section, zh, en, vars),
    [activeLocale, section, dict]
  );
}
