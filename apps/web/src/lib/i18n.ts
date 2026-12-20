import type { Locale } from "@tonenote/core";
import { EN_MESSAGES } from "./i18n/en";
import type { SiteMessages } from "./i18n/types";
import { ZH_MESSAGES } from "./i18n/zh";

export type { SiteMessages } from "./i18n/types";
export {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  CONTENT_SECTION_MANIFEST,
  CONTENT_SECTIONS,
  ContentLocaleProvider,
  DISAMBIGUATION_SEPARATOR,
  ensureContentLocale,
  ensureContentLocales,
  EXTRA_CONTENT_LOCALES,
  getContentVersion,
  getLoadedContentDictionary,
  getLoadedContentPairCount,
  hasLoadedContentDictionary,
  interpolateCopy,
  isContentSectionId,
  isExtraContentLocale,
  listAvailableContentPairs,
  makeDisambiguatedKey,
  needsContentLocale,
  preloadAllContentDictionaries,
  registerContentDictionary,
  resolveExtraContentLocale,
  resolveLocaleCopy,
  resolveLocaleKey,
  subscribeContentDictionaries,
  SYSTEM_GROUP_TO_CONTENT_SECTION,
  useLocaleCopy,
  useLocaleKeyCopy,
  type ContentDictionary,
  type ContentDictionaryModule,
  type ContentSectionId,
  type ContentSectionMeta,
  type CopyVars,
  type ExtraContentLocale,
  type KeyedCopyPair,
  type LocaleCopyFn,
  type LocaleKeyCopyFn,
} from "./i18n/content-engine";

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype", "toString", "valueOf"]);

function hasOwn<T extends object>(obj: T, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function createNullRecord<V>(entries?: Record<string, V>): Record<string, V> {
  const map = Object.create(null) as Record<string, V>;
  if (entries) {
    for (const [k, v] of Object.entries(entries)) {
      map[k] = v;
    }
  }
  return map;
}

const MESSAGE_REGISTRY: Record<string, SiteMessages> = createNullRecord<SiteMessages>({
  en: EN_MESSAGES,
  zh: ZH_MESSAGES,
});

const LOCALE_MESSAGE_LOADERS: Record<string, () => Promise<SiteMessages>> = createNullRecord({
  ja: () => import("./i18n/ja").then((m) => m.JA_MESSAGES),
  "zh-tw": () => import("./i18n/zh-tw").then((m) => m.ZH_TW_MESSAGES),
  ko: () => import("./i18n/ko").then((m) => m.KO_MESSAGES),
  fr: () => import("./i18n/fr").then((m) => m.FR_MESSAGES),
  de: () => import("./i18n/de").then((m) => m.DE_MESSAGES),
  es: () => import("./i18n/es").then((m) => m.ES_MESSAGES),
  pt: () => import("./i18n/pt").then((m) => m.PT_MESSAGES),
  ar: () => import("./i18n/ar").then((m) => m.AR_MESSAGES),
});

const pendingMessageLoads = new Map<string, Promise<SiteMessages>>();
const messageListeners = new Set<() => void>();

function notifyMessageListeners(): void {
  for (const listener of messageListeners) {
    listener();
  }
}

export function subscribeSiteMessages(listener: () => void): () => void {
  messageListeners.add(listener);
  return () => {
    messageListeners.delete(listener);
  };
}

export const GALLERY_COPY = MESSAGE_REGISTRY;

/**
 * Registers or overrides a message catalog for an additional locale at runtime.
 * Rejects prototype-chain keys (`__proto__`, `constructor`, `prototype`).
 */
export function registerSiteMessages(locale: string, messages: SiteMessages): void {
  const normalized = locale.trim().toLowerCase();
  if (!normalized || FORBIDDEN_KEYS.has(normalized)) return;
  MESSAGE_REGISTRY[normalized] = messages;
  notifyMessageListeners();
}

/**
 * Ensures the message catalog for `locale` is loaded into `MESSAGE_REGISTRY`.
 * `en` and `zh` resolve synchronously; the 8 secondary locales load their own small chunk on demand.
 */
export async function ensureSiteMessages(locale: Locale | (string & {})): Promise<SiteMessages> {
  const normalized = locale.trim().toLowerCase();
  if (!normalized || FORBIDDEN_KEYS.has(normalized)) return EN_MESSAGES;
  if (hasOwn(MESSAGE_REGISTRY, normalized)) {
    return MESSAGE_REGISTRY[normalized]!;
  }
  const loaderKey = hasOwn(LOCALE_MESSAGE_LOADERS, normalized)
    ? normalized
    : (normalized.split(/[-_]/)[0] ?? "");
  if (!loaderKey || FORBIDDEN_KEYS.has(loaderKey)) {
    return EN_MESSAGES;
  }
  if (hasOwn(MESSAGE_REGISTRY, loaderKey)) {
    return MESSAGE_REGISTRY[loaderKey]!;
  }
  if (!hasOwn(LOCALE_MESSAGE_LOADERS, loaderKey)) {
    return EN_MESSAGES;
  }
  let pending = pendingMessageLoads.get(loaderKey);
  if (!pending) {
    pending = LOCALE_MESSAGE_LOADERS[loaderKey]!()
      .then((catalog) => {
        MESSAGE_REGISTRY[loaderKey] = catalog;
        pendingMessageLoads.delete(loaderKey);
        notifyMessageListeners();
        return catalog;
      })
      .catch(() => {
        pendingMessageLoads.delete(loaderKey);
        return EN_MESSAGES;
      });
    pendingMessageLoads.set(loaderKey, pending);
  }
  return pending;
}

/**
 * Preloads all 10 site locale dictionaries (primarily for test suites and full-catalog checks).
 */
export async function preloadAllSiteMessages(): Promise<void> {
  await Promise.all(Object.keys(LOCALE_MESSAGE_LOADERS).map((code) => ensureSiteMessages(code)));
}

/**
 * Returns true when a locale belongs to the Chinese script family (`zh` or `zh-tw`).
 */
export function isChineseLocale(locale: Locale | (string & {})): boolean {
  const normalized = locale.trim().toLowerCase();
  return normalized === "zh" || normalized === "zh-tw" || normalized.startsWith("zh-");
}

/**
 * Returns the strongly typed site message catalog for the active locale,
 * always falling back cleanly to Chinese (for `zh-*`) or English if not yet loaded or unknown.
 */
export function getSiteMessages(locale: Locale | (string & {})): SiteMessages {
  const normalized = locale.trim().toLowerCase();
  if (!normalized || FORBIDDEN_KEYS.has(normalized)) return EN_MESSAGES;
  if (hasOwn(MESSAGE_REGISTRY, normalized)) {
    return MESSAGE_REGISTRY[normalized]!;
  }
  const base = normalized.split(/[-_]/)[0] ?? "";
  if (base && !FORBIDDEN_KEYS.has(base) && hasOwn(MESSAGE_REGISTRY, base)) {
    return MESSAGE_REGISTRY[base]!;
  }
  return EN_MESSAGES;
}

/** Backward-compatible alias consumed by existing route modules. */
export function getGalleryCopy(locale: Locale): SiteMessages {
  return getSiteMessages(locale);
}

/**
 * Picks localized inline text from a multi-locale record with automatic fallback
 * (`exact -> base language -> en`), guarded against prototype-chain lookups.
 */
export function pickLocalized<T>(
  locale: Locale | (string & {}),
  values: {
    readonly en: T;
    readonly zh?: T;
    readonly ja?: T;
    readonly "zh-tw"?: T;
    readonly ko?: T;
    readonly fr?: T;
    readonly de?: T;
    readonly es?: T;
    readonly pt?: T;
    readonly ar?: T;
  } & Record<string, T | undefined>
): T {
  const normalized = locale.trim().toLowerCase();
  if (normalized && !FORBIDDEN_KEYS.has(normalized) && hasOwn(values, normalized)) {
    const exact = values[normalized];
    if (exact !== undefined) return exact;
  }
  const base = normalized.split(/[-_]/)[0] ?? "";
  if (base && !FORBIDDEN_KEYS.has(base) && hasOwn(values, base)) {
    const baseHit = values[base];
    if (baseHit !== undefined) return baseHit;
  }
  return values.en;
}

export type SitePageBucket =
  | "home"
  | "components"
  | "patterns"
  | "system"
  | "ai"
  | "showcase"
  | "comparisons"
  | "about"
  | "other";

/**
 * Indicates whether a given route bucket has full native copy in the active locale.
 * All 10 active locales (`en`, `zh`, `ja`, `zh-tw`, `ko`, `fr`, `de`, `es`, `pt`, `ar`)
 * ship 100% handcrafted native copy across every route bucket.
 */
export function hasFullPageLocalization(_locale: Locale, _bucket: SitePageBucket): boolean {
  return true;
}
