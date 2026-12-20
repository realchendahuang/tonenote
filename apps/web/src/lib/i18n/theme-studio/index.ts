import type { Locale } from "@tonenote/core";
import * as React from "react";
import EN_LABELS from "./en";
import type { ThemeStudioLocaleLabels } from "./types";

export type { ThemeStudioLocaleLabels } from "./types";

const LABEL_CACHE: Record<string, ThemeStudioLocaleLabels> = Object.assign(Object.create(null), {
  en: EN_LABELS,
});

const LABEL_LOADERS: Readonly<Record<string, () => Promise<{ default: ThemeStudioLocaleLabels }>>> =
  {
    zh: () => import("./zh"),
    "zh-tw": () => import("./zh-tw"),
    ja: () => import("./ja"),
    ko: () => import("./ko"),
    fr: () => import("./fr"),
    de: () => import("./de"),
    es: () => import("./es"),
    pt: () => import("./pt"),
    ar: () => import("./ar"),
  };

const pendingLoads = new Map<string, Promise<ThemeStudioLocaleLabels>>();
const listeners = new Set<() => void>();
let labelVersion = 0;

function hasOwn(obj: object, key: string): boolean {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

function notifyListeners(): void {
  labelVersion += 1;
  for (const listener of listeners) {
    listener();
  }
}

function subscribeLabels(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getLabelVersion(): number {
  return labelVersion;
}

export function getLoadedThemeStudioLabels(locale: Locale): ThemeStudioLocaleLabels {
  if (hasOwn(LABEL_CACHE, locale)) {
    return LABEL_CACHE[locale]!;
  }
  return EN_LABELS;
}

export async function ensureThemeStudioLabels(locale: Locale): Promise<ThemeStudioLocaleLabels> {
  if (hasOwn(LABEL_CACHE, locale)) {
    return LABEL_CACHE[locale]!;
  }
  const loader = hasOwn(LABEL_LOADERS, locale) ? LABEL_LOADERS[locale] : undefined;
  if (!loader) return EN_LABELS;

  let pending = pendingLoads.get(locale);
  if (!pending) {
    pending = loader()
      .then((mod) => {
        pendingLoads.delete(locale);
        const loaded = mod.default;
        LABEL_CACHE[locale] = loaded;
        notifyListeners();
        return loaded;
      })
      .catch(() => {
        pendingLoads.delete(locale);
        return EN_LABELS;
      });
    pendingLoads.set(locale, pending);
  }
  return pending;
}

/**
 * Loads only the active locale's Theme Studio label dictionary on demand
 * (zero 10-language monolithic bundle cost).
 */
export function useThemeStudioLabels(locale: Locale): ThemeStudioLocaleLabels {
  const version = React.useSyncExternalStore(subscribeLabels, getLabelVersion, getLabelVersion);
  void version;

  React.useEffect(() => {
    if (!hasOwn(LABEL_CACHE, locale)) {
      void ensureThemeStudioLabels(locale);
    }
  }, [locale]);

  return getLoadedThemeStudioLabels(locale);
}
