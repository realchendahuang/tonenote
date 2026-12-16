export type ToneLocaleDirection = "ltr" | "rtl";
export type ToneLocaleRegion = "global" | "east-asia" | "europe" | "rtl";
export type ToneLocaleScriptGroup = "latin" | "cjk-sc" | "cjk-tc" | "cjk-jp" | "cjk-kr" | "arabic";
export type ToneLocaleAvailability = "active" | "planned";

export const ACTIVE_SITE_LOCALES = [
  "en",
  "zh",
  "ja",
  "zh-tw",
  "ko",
  "fr",
  "de",
  "es",
  "pt",
  "ar",
] as const;
export type ToneSiteLocale = (typeof ACTIVE_SITE_LOCALES)[number];

export const PLANNED_SITE_LOCALES = [] as const;
export type TonePlannedLocale = never;

export const ALL_CATALOG_LOCALES = [...ACTIVE_SITE_LOCALES] as const;
export type ToneCatalogLocale = (typeof ALL_CATALOG_LOCALES)[number];

export const DEFAULT_SITE_LOCALE: ToneSiteLocale = "en";

export interface ToneLocaleDescriptor {
  readonly code: ToneCatalogLocale;
  readonly status: ToneLocaleAvailability;
  readonly region: ToneLocaleRegion;
  readonly scriptGroup: ToneLocaleScriptGroup;
  readonly dir: ToneLocaleDirection;
  /** BCP-47 tag used in `<html lang>` and `hreflang`. */
  readonly htmlLang: string;
  /** Open Graph locale tag (`og:locale`). */
  readonly ogLocale: string;
  /** Canonical Intl locale tag (`Intl.NumberFormat` / `Intl.DateTimeFormat`). */
  readonly intlLocale: string;
  /** Native language endonym (always rendered in its own script). */
  readonly nativeName: string;
  /** Compact 1–2 glyph header trigger badge (`EN`, `中`, `JA`, `繁`, `KO`, `FR`, `DE`, `ES`, `PT`, `AR`). */
  readonly triggerCode: string;
  /** Compact uppercase ISO / script code shown on the trailing edge of menu rows. */
  readonly isoCode: string;
  /** Localized names across UI languages for search & accessibility. */
  readonly names: {
    readonly en: string;
    readonly zh: string;
    readonly ja: string;
    readonly "zh-tw": string;
    readonly ko: string;
    readonly fr: string;
    readonly de: string;
    readonly es: string;
    readonly pt: string;
    readonly ar: string;
  };
  /** Search keywords across English, Chinese, Japanese, and native forms. */
  readonly keywords: readonly string[];
}

export const TONE_LOCALE_CATALOG: readonly ToneLocaleDescriptor[] = [
  {
    code: "en",
    status: "active",
    region: "global",
    scriptGroup: "latin",
    dir: "ltr",
    htmlLang: "en",
    ogLocale: "en_US",
    intlLocale: "en-US",
    nativeName: "English",
    triggerCode: "EN",
    isoCode: "EN",
    names: {
      en: "English",
      zh: "英语",
      ja: "英語",
      "zh-tw": "英語",
      ko: "영어",
      fr: "Anglais",
      de: "Englisch",
      es: "Inglés",
      pt: "Inglês",
      ar: "الإنجليزية",
    },
    keywords: ["english", "en", "en-us", "us", "uk", "英语", "英文", "英語", "영어", "الإنجليزية"],
  },
  {
    code: "zh",
    status: "active",
    region: "east-asia",
    scriptGroup: "cjk-sc",
    dir: "ltr",
    htmlLang: "zh-CN",
    ogLocale: "zh_CN",
    intlLocale: "zh-CN",
    nativeName: "简体中文",
    triggerCode: "中",
    isoCode: "ZH",
    names: {
      en: "Chinese (Simplified)",
      zh: "简体中文",
      ja: "中国語（簡体字）",
      "zh-tw": "簡體中文",
      ko: "중국어(간체)",
      fr: "Chinois simplifié",
      de: "Chinesisch (Vereinfacht)",
      es: "Chino simplificado",
      pt: "Chinês simplificado",
      ar: "الصينية المبسّطة",
    },
    keywords: [
      "chinese",
      "simplified",
      "zh",
      "zh-cn",
      "中文",
      "简体",
      "简体中文",
      "中国語",
      "중국어",
      "الصينية",
    ],
  },
  {
    code: "zh-tw",
    status: "active",
    region: "east-asia",
    scriptGroup: "cjk-tc",
    dir: "ltr",
    htmlLang: "zh-TW",
    ogLocale: "zh_TW",
    intlLocale: "zh-TW",
    nativeName: "繁體中文",
    triggerCode: "繁",
    isoCode: "ZH-TW",
    names: {
      en: "Chinese (Traditional)",
      zh: "繁体中文",
      ja: "中国語（繁体字）",
      "zh-tw": "繁體中文",
      ko: "중국어(번체)",
      fr: "Chinois traditionnel",
      de: "Chinesisch (Traditionell)",
      es: "Chino tradicional",
      pt: "Chinês tradicional",
      ar: "الصينية التقليدية",
    },
    keywords: [
      "traditional chinese",
      "zh-tw",
      "zh-hant",
      "繁体",
      "繁體",
      "繁體中文",
      "繁体字",
      "번체",
    ],
  },
  {
    code: "ja",
    status: "active",
    region: "east-asia",
    scriptGroup: "cjk-jp",
    dir: "ltr",
    htmlLang: "ja",
    ogLocale: "ja_JP",
    intlLocale: "ja-JP",
    nativeName: "日本語",
    triggerCode: "JA",
    isoCode: "JA",
    names: {
      en: "Japanese",
      zh: "日语",
      ja: "日本語",
      "zh-tw": "日語",
      ko: "일본어",
      fr: "Japonais",
      de: "Japanisch",
      es: "Japonés",
      pt: "Japonês",
      ar: "اليابانية",
    },
    keywords: [
      "japanese",
      "ja",
      "jp",
      "ja-jp",
      "日语",
      "日文",
      "日本語",
      "にほんご",
      "일본어",
      "اليابانية",
    ],
  },
  {
    code: "ko",
    status: "active",
    region: "east-asia",
    scriptGroup: "cjk-kr",
    dir: "ltr",
    htmlLang: "ko",
    ogLocale: "ko_KR",
    intlLocale: "ko-KR",
    nativeName: "한국어",
    triggerCode: "KO",
    isoCode: "KO",
    names: {
      en: "Korean",
      zh: "韩语",
      ja: "韓国語",
      "zh-tw": "韓語",
      ko: "한국어",
      fr: "Coréen",
      de: "Koreanisch",
      es: "Coreano",
      pt: "Coreano",
      ar: "الكورية",
    },
    keywords: [
      "korean",
      "ko",
      "kr",
      "ko-kr",
      "韩语",
      "韩文",
      "韓語",
      "韓国語",
      "한국어",
      "الكورية",
    ],
  },
  {
    code: "fr",
    status: "active",
    region: "europe",
    scriptGroup: "latin",
    dir: "ltr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    intlLocale: "fr-FR",
    nativeName: "Français",
    triggerCode: "FR",
    isoCode: "FR",
    names: {
      en: "French",
      zh: "法语",
      ja: "フランス語",
      "zh-tw": "法語",
      ko: "프랑스어",
      fr: "Français",
      de: "Französisch",
      es: "Francés",
      pt: "Francês",
      ar: "الفرنسية",
    },
    keywords: [
      "french",
      "fr",
      "fr-fr",
      "法语",
      "法文",
      "フランス語",
      "프랑스어",
      "français",
      "francais",
      "الفرنسية",
    ],
  },
  {
    code: "de",
    status: "active",
    region: "europe",
    scriptGroup: "latin",
    dir: "ltr",
    htmlLang: "de",
    ogLocale: "de_DE",
    intlLocale: "de-DE",
    nativeName: "Deutsch",
    triggerCode: "DE",
    isoCode: "DE",
    names: {
      en: "German",
      zh: "德语",
      ja: "ドイツ語",
      "zh-tw": "德語",
      ko: "독일어",
      fr: "Allemand",
      de: "Deutsch",
      es: "Alemán",
      pt: "Alemão",
      ar: "الألمانية",
    },
    keywords: [
      "german",
      "de",
      "de-de",
      "德语",
      "德文",
      "ドイツ語",
      "독일어",
      "deutsch",
      "الألمانية",
    ],
  },
  {
    code: "es",
    status: "active",
    region: "europe",
    scriptGroup: "latin",
    dir: "ltr",
    htmlLang: "es",
    ogLocale: "es_ES",
    intlLocale: "es-ES",
    nativeName: "Español",
    triggerCode: "ES",
    isoCode: "ES",
    names: {
      en: "Spanish",
      zh: "西班牙语",
      ja: "スペイン語",
      "zh-tw": "西班牙語",
      ko: "스페인어",
      fr: "Espagnol",
      de: "Spanisch",
      es: "Español",
      pt: "Espanhol",
      ar: "الإسبانية",
    },
    keywords: [
      "spanish",
      "es",
      "es-es",
      "西语",
      "西班牙语",
      "スペイン語",
      "스페인어",
      "español",
      "espanol",
      "الإسبانية",
    ],
  },
  {
    code: "pt",
    status: "active",
    region: "europe",
    scriptGroup: "latin",
    dir: "ltr",
    htmlLang: "pt",
    ogLocale: "pt_BR",
    intlLocale: "pt-BR",
    nativeName: "Português",
    triggerCode: "PT",
    isoCode: "PT",
    names: {
      en: "Portuguese",
      zh: "葡萄牙语",
      ja: "ポルトガル語",
      "zh-tw": "葡萄牙語",
      ko: "포르투갈어",
      fr: "Portugais",
      de: "Portugiesisch",
      es: "Portugués",
      pt: "Português",
      ar: "البرتغالية",
    },
    keywords: [
      "portuguese",
      "pt",
      "pt-br",
      "葡语",
      "葡萄牙语",
      "ポルトガル語",
      "포르투갈어",
      "português",
      "portugues",
      "البرتغالية",
    ],
  },
  {
    code: "ar",
    status: "active",
    region: "rtl",
    scriptGroup: "arabic",
    dir: "rtl",
    htmlLang: "ar",
    ogLocale: "ar_SA",
    intlLocale: "ar-SA",
    nativeName: "العربية",
    triggerCode: "AR",
    isoCode: "AR",
    names: {
      en: "Arabic",
      zh: "阿拉伯语",
      ja: "アラビア語",
      "zh-tw": "阿拉伯語",
      ko: "아랍어",
      fr: "Arabe",
      de: "Arabisch",
      es: "Árabe",
      pt: "Árabe",
      ar: "العربية",
    },
    keywords: ["arabic", "ar", "ar-sa", "rtl", "阿拉伯语", "アラビア語", "아랍어", "العربية"],
  },
] as const;

const LOCALE_CATALOG_MAP = new Map<string, ToneLocaleDescriptor>(
  TONE_LOCALE_CATALOG.map((entry) => [entry.code, entry])
);

const ACTIVE_SITE_LOCALE_SET = new Set<string>(ACTIVE_SITE_LOCALES);

const RTL_LANG_PREFIXES = new Set(["ar", "he", "iw", "fa", "ur", "ps", "sd", "ug", "yi"]);

const SORTED_ACTIVE_PREFIX_PATTERN = [...ACTIVE_SITE_LOCALES]
  .sort((a, b) => b.length - a.length)
  .join("|");

const SORTED_ALL_PREFIX_PATTERN = [...ALL_CATALOG_LOCALES]
  .sort((a, b) => b.length - a.length)
  .join("|");

export const ACTIVE_LOCALE_PREFIX_REGEX = new RegExp(
  `^/(${SORTED_ACTIVE_PREFIX_PATTERN})(?=/|$)`,
  "i"
);

export const ALL_CATALOG_LOCALE_PREFIX_REGEX = new RegExp(
  `^/(${SORTED_ALL_PREFIX_PATTERN})(?=/|$)`,
  "i"
);

export function isActiveSiteLocale(value: unknown): value is ToneSiteLocale {
  return typeof value === "string" && ACTIVE_SITE_LOCALE_SET.has(value);
}

export function isCatalogLocale(value: unknown): value is ToneCatalogLocale {
  return typeof value === "string" && LOCALE_CATALOG_MAP.has(value);
}

export function getToneLocaleMeta(code: string | null | undefined): ToneLocaleDescriptor {
  const normalized = (code ?? DEFAULT_SITE_LOCALE).trim().toLowerCase();
  return (
    LOCALE_CATALOG_MAP.get(normalized) ??
    LOCALE_CATALOG_MAP.get(normalized.split("-")[0] ?? "") ??
    TONE_LOCALE_CATALOG[0]!
  );
}

export function getToneLocaleDisplayName(
  entry: ToneLocaleDescriptor,
  uiLocale: string | null | undefined
): string {
  const normalized = (uiLocale ?? DEFAULT_SITE_LOCALE).trim().toLowerCase();
  const names = entry.names as Record<string, string | undefined>;
  return names[normalized] ?? names[normalized.split(/[-_]/)[0] ?? ""] ?? entry.names.en;
}

export function listActiveSiteLocaleMetas(): readonly ToneLocaleDescriptor[] {
  return TONE_LOCALE_CATALOG.filter((entry) => entry.status === "active");
}

export function listPlannedSiteLocaleMetas(): readonly ToneLocaleDescriptor[] {
  return TONE_LOCALE_CATALOG.filter((entry) => entry.status === "planned");
}

export function resolveToneLocaleDirection(locale?: string | null): ToneLocaleDirection {
  if (!locale) return "ltr";
  const base = locale.trim().toLowerCase().split(/[-_]/)[0] ?? "";
  return RTL_LANG_PREFIXES.has(base) ? "rtl" : "ltr";
}

export function normalizeToneIntlLocale(locale?: string | null): string {
  if (!locale) return "en-US";
  const trimmed = locale.trim();
  const lower = trimmed.toLowerCase();
  const exact = LOCALE_CATALOG_MAP.get(lower);
  if (exact) return exact.intlLocale;
  if (lower === "zh-cn" || lower === "zh-hans") return "zh-CN";
  if (lower === "zh-hant" || lower === "zh-hk") return "zh-TW";
  if (lower === "jp") return "ja-JP";
  return trimmed;
}

export function stripToneLocalePrefix(pathname: string): string {
  const stripped = pathname.replace(ALL_CATALOG_LOCALE_PREFIX_REGEX, "");
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}
