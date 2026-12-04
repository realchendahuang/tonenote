export type ToneLocale = "zh" | "en";

export interface ToneNumberFormatOptions {
  locale?: ToneLocale;
  compact?: boolean;
  decimals?: number;
  currency?: string;
  percent?: boolean;
  fallback?: string;
  asciiMinus?: boolean;
}

function resolveCurrencySymbol(intlLocale: string, currency: string): string {
  try {
    const part = new Intl.NumberFormat(intlLocale, {
      style: "currency",
      currency,
      currencyDisplay: "narrowSymbol",
    })
      .formatToParts(0)
      .find((p) => p.type === "currency");
    return part?.value ?? currency;
  } catch {
    return `${currency} `;
  }
}

/**
 * Precision tabular number formatter:
 * - Emits true typographic minus `−` (`\u2212`) by default (opt into ASCII `-` via `asciiMinus: true`)
 * - Deterministic localized compact notation (`万`/`亿` in zh, `K`/`M`/`B` in en)
 * - Safe em-dash `—` fallback for `null`, `undefined`, `NaN`, or `±Infinity`
 */
export function formatToneNumber(
  value: number | null | undefined,
  options?: ToneNumberFormatOptions
): string {
  const fallback = options?.fallback ?? "—";
  if (value === null || value === undefined || typeof value !== "number" || !Number.isFinite(value)) {
    return fallback;
  }

  const locale = options?.locale ?? "zh";
  const intlLocale = locale === "zh" ? "zh-CN" : "en-US";
  const isNegative = value < 0;
  const abs = Math.abs(value);
  const minus = options?.asciiMinus ? "-" : "\u2212";
  const decimals = options?.decimals;

  let formatted: string;

  if (options?.percent) {
    const pctOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { style: "percent", minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { style: "percent", maximumFractionDigits: 2 };
    formatted = new Intl.NumberFormat(intlLocale, pctOpts).format(abs);
  } else if (options?.compact) {
    let scaled = abs;
    let suffix = "";
    if (locale === "zh") {
      if (abs >= 1e8) {
        scaled = abs / 1e8;
        suffix = "亿";
      } else if (abs >= 1e4) {
        scaled = abs / 1e4;
        suffix = "万";
      }
    } else {
      if (abs >= 1e9) {
        scaled = abs / 1e9;
        suffix = "B";
      } else if (abs >= 1e6) {
        scaled = abs / 1e6;
        suffix = "M";
      } else if (abs >= 1e3) {
        scaled = abs / 1e3;
        suffix = "K";
      }
    }

    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : suffix
          ? { maximumFractionDigits: scaled >= 100 ? 0 : 1 }
          : { maximumFractionDigits: 2 };
    const body = `${new Intl.NumberFormat(intlLocale, numOpts).format(scaled)}${suffix}`;
    formatted = options.currency ? `${resolveCurrencySymbol(intlLocale, options.currency)}${body}` : body;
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
      formatted = new Intl.NumberFormat(intlLocale, curOpts).format(abs);
    } catch {
      const numOpts: Intl.NumberFormatOptions =
        decimals !== undefined
          ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
          : { maximumFractionDigits: 2 };
      formatted = `${options.currency} ${new Intl.NumberFormat(intlLocale, numOpts).format(abs)}`;
    }
  } else {
    const numOpts: Intl.NumberFormatOptions =
      decimals !== undefined
        ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals }
        : { maximumFractionDigits: 3 };
    formatted = new Intl.NumberFormat(intlLocale, numOpts).format(abs);
  }

  return isNegative && /[1-9]/.test(formatted) ? `${minus}${formatted}` : formatted;
}
