export type ToneLocale = "zh" | "en" | "ja" | (string & {});

function resolveFormatIntlLocale(locale: ToneLocale): string {
  const normalized = locale.trim().toLowerCase();
  if (normalized === "zh" || normalized === "zh-cn" || normalized === "zh-hans") return "zh-CN";
  if (normalized === "zh-tw" || normalized === "zh-hant" || normalized === "zh-hk") return "zh-TW";
  if (normalized === "en") return "en-US";
  if (normalized === "ja" || normalized === "jp") return "ja-JP";
  if (normalized === "ko") return "ko-KR";
  if (normalized === "fr") return "fr-FR";
  if (normalized === "de") return "de-DE";
  if (normalized === "es") return "es-ES";
  if (normalized === "pt") return "pt-BR";
  if (normalized === "ar") return "ar-SA";
  return locale.trim() || "en-US";
}

function getCompactTiers(locale: ToneLocale): ReadonlyArray<{ threshold: number; suffix: string }> {
  const normalized = locale.trim().toLowerCase();
  if (normalized === "zh" || normalized === "zh-cn" || normalized === "zh-hans") {
    return [
      { threshold: 1, suffix: "" },
      { threshold: 1e4, suffix: "万" },
      { threshold: 1e8, suffix: "亿" },
      { threshold: 1e12, suffix: "万亿" },
    ];
  }
  if (normalized === "zh-tw" || normalized === "zh-hant" || normalized === "zh-hk") {
    return [
      { threshold: 1, suffix: "" },
      { threshold: 1e4, suffix: "萬" },
      { threshold: 1e8, suffix: "億" },
      { threshold: 1e12, suffix: "兆" },
    ];
  }
  if (normalized === "ja" || normalized === "ja-jp" || normalized === "jp") {
    return [
      { threshold: 1, suffix: "" },
      { threshold: 1e4, suffix: "万" },
      { threshold: 1e8, suffix: "億" },
      { threshold: 1e12, suffix: "兆" },
    ];
  }
  if (normalized === "ko" || normalized === "ko-kr") {
    return [
      { threshold: 1, suffix: "" },
      { threshold: 1e4, suffix: "만" },
      { threshold: 1e8, suffix: "억" },
      { threshold: 1e12, suffix: "조" },
    ];
  }
  return [
    { threshold: 1, suffix: "" },
    { threshold: 1e3, suffix: "K" },
    { threshold: 1e6, suffix: "M" },
    { threshold: 1e9, suffix: "B" },
    { threshold: 1e12, suffix: "T" },
  ];
}

export interface ToneNumberFormatOptions {
  locale?: ToneLocale;
  compact?: boolean;
  decimals?: number;
  currency?: string;
  percent?: boolean;
  fallback?: string;
  asciiMinus?: boolean;
  signDisplay?: "auto" | "always" | "exceptZero" | "never";
}

function resolveCurrencySymbol(intlLocale: string, currency: string): string {
  const holder = resolveCurrencySymbol as typeof resolveCurrencySymbol & {
    _cache?: Map<string, string>;
  };
  const cache = (holder._cache ??= new Map<string, string>());
  const cacheKey = `${intlLocale}|${currency}`;
  const cached = cache.get(cacheKey);
  if (cached !== undefined) return cached;

  let symbol: string;
  try {
    const part = new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    })
      .formatToParts(0)
      .find((p) => p.type === "currency");
    symbol = part?.value ?? currency;
  } catch {
    symbol = `${currency} `;
  }
  if (cache.size >= 64) {
    const oldest = cache.keys().next().value;
    if (oldest !== undefined) cache.delete(oldest);
  }
  cache.set(cacheKey, symbol);
  return symbol;
}

/**
 * Precision tabular number formatter (100% framework-agnostic):
 * - Cached `Intl.NumberFormat` instances for high-frequency grids & charts
 * - Emits true typographic minus `−` (`\u2212`) by default (opt into ASCII `-` via `asciiMinus: true`)
 * - Deterministic localized compact notation (`万`/`亿`/`万亿` in zh, `K`/`M`/`B`/`T` in en)
 * - Safe em-dash `—` fallback for `null`, `undefined`, `NaN`, or `±Infinity`
 */
export function formatToneNumber(
  value: number | null | undefined,
  options?: ToneNumberFormatOptions
): string {
  const fallback = options?.fallback ?? "—";
  if (
    value === null ||
    value === undefined ||
    typeof value !== "number" ||
    !Number.isFinite(value)
  ) {
    return fallback;
  }

  const holder = formatToneNumber as typeof formatToneNumber & {
    _nf?: Map<string, Intl.NumberFormat>;
  };
  const nfCache = (holder._nf ??= new Map<string, Intl.NumberFormat>());
  const getFormatter = (intlLocale: string, opts: Intl.NumberFormatOptions): Intl.NumberFormat => {
    const key = `${intlLocale}|${opts.style ?? "decimal"}|${opts.currency ?? ""}|${opts.currencyDisplay ?? ""}|${opts.minimumFractionDigits ?? ""}|${opts.maximumFractionDigits ?? ""}`;
    const hit = nfCache.get(key);
    if (hit) return hit;
    let fmt: Intl.NumberFormat;
    try {
      fmt = new Intl.NumberFormat(intlLocale, opts);
    } catch {
      fmt = new Intl.NumberFormat("en-US", opts);
    }
    if (nfCache.size >= 128) {
      const oldest = nfCache.keys().next().value;
      if (oldest !== undefined) nfCache.delete(oldest);
    }
    nfCache.set(key, fmt);
    return fmt;
  };

  const locale = options?.locale ?? "zh";
  const intlLocale = resolveFormatIntlLocale(locale);
  const isNegative = value < 0;
  const abs = Math.abs(value);
  const minus = options?.asciiMinus ? "-" : "\u2212";
  const decimals =
    typeof options?.decimals === "number" && Number.isFinite(options.decimals)
      ? Math.min(20, Math.max(0, Math.round(options.decimals)))
      : undefined;
  const signDisplay = options?.signDisplay ?? "auto";

  let formatted: string;

  if (options?.percent) {
    const pctOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { style: "percent", minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { style: "percent", maximumFractionDigits: 2 };
    formatted = getFormatter(intlLocale, pctOpts).format(abs);
  } else if (options?.compact) {
    const tiers = getCompactTiers(locale);

    let tierIdx = 0;
    for (let i = tiers.length - 1; i > 0; i -= 1) {
      if (abs >= tiers[i]!.threshold) {
        tierIdx = i;
        break;
      }
    }

    let scaled = abs / tiers[tierIdx]!.threshold;
    let maxFrac =
      decimals !== undefined ? decimals : tiers[tierIdx]!.suffix ? (scaled >= 100 ? 0 : 1) : 2;

    while (tierIdx < tiers.length - 1) {
      const nextRatio = tiers[tierIdx + 1]!.threshold / tiers[tierIdx]!.threshold;
      const factor = 10 ** maxFrac;
      const rounded = Math.round((scaled + Number.EPSILON) * factor) / factor;
      if (rounded >= nextRatio) {
        tierIdx += 1;
        scaled = abs / tiers[tierIdx]!.threshold;
        maxFrac = decimals !== undefined ? decimals : scaled >= 100 ? 0 : 1;
      } else {
        break;
      }
    }

    const suffix = tiers[tierIdx]!.suffix;
    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { maximumFractionDigits: maxFrac };
    const body = `${getFormatter(intlLocale, numOpts).format(scaled)}${suffix}`;
    formatted = options.currency
      ? `${resolveCurrencySymbol(intlLocale, options.currency)}${body}`
      : body;
  } else if (options?.currency) {
    try {
      const curOpts: Intl.NumberFormatOptions = {
        style: "currency",
        currency: options.currency,
        currencyDisplay: "narrowSymbol",
        ...(decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : {}),
      };
      formatted = getFormatter(intlLocale, curOpts).format(abs);
    } catch {
      const numOpts: Intl.NumberFormatOptions =
        decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : { maximumFractionDigits: 2 };
      formatted = `${options.currency} ${getFormatter(intlLocale, numOpts).format(abs)}`;
    }
  } else {
    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { maximumFractionDigits: 3 };
    formatted = getFormatter(intlLocale, numOpts).format(abs);
  }

  // Detect non-zero formatted digits across all Unicode decimal numeral scripts
  // (ASCII 0-9, Eastern Arabic ٠-٩, Extended Arabic-Indic ۰-۹, Devanagari, etc.)
  // while still suppressing `-0.00` when rounding produces all-zero digits.
  const formattedDigitsOnly = formatted.replace(/[^\p{Nd}]/gu, "");
  const isNonZero =
    formattedDigitsOnly.replace(
      /[0\u0660\u06f0\u0966\u09e6\u0a66\u0ae6\u0b66\u0be6\u0c66\u0ce6\u0d66\u0e50\u0ed0\u0f20\u1040\u17e0\u1810]/g,
      ""
    ).length > 0;
  if (signDisplay === "never") return formatted;
  if (isNegative && isNonZero) return `${minus}${formatted}`;
  if (!isNegative && (signDisplay === "always" || (signDisplay === "exceptZero" && isNonZero))) {
    return `+${formatted}`;
  }
  return formatted;
}
