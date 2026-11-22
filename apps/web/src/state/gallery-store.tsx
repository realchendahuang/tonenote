import * as React from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { buildLocalizedHref, resolveLocaleFromLocation } from "@/lib/locale-url";

interface GalleryContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  cjkEnabled: boolean;
  setCjkEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  deliveryBrandSlug: string | null;
  openDeliveryFor: (slug: string) => void;
  closeDelivery: () => void;
}

const GalleryContext = React.createContext<GalleryContextValue | null>(null);

export function GalleryProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const location = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      searchStr: state.location.searchStr,
    }),
  });

  const locale = React.useMemo<Locale>(
    () => resolveLocaleFromLocation(location.pathname, location.searchStr),
    [location.pathname, location.searchStr]
  );

  const [cjkEnabled, setCjkEnabled] = React.useState<boolean>(true);
  const [deliveryBrandSlug, setDeliveryBrandSlug] = React.useState<string | null>(null);

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  const setLocale = React.useCallback(
    (nextLocale: Locale) => {
      const targetHref = buildLocalizedHref(location.pathname, nextLocale, location.searchStr);
      void router.navigate({ href: targetHref });
    },
    [location.pathname, location.searchStr, router]
  );

  const value = React.useMemo<GalleryContextValue>(
    () => ({
      locale,
      setLocale,
      cjkEnabled,
      setCjkEnabled,
      deliveryBrandSlug,
      openDeliveryFor: (slug: string) => setDeliveryBrandSlug(slug),
      closeDelivery: () => setDeliveryBrandSlug(null),
    }),
    [cjkEnabled, deliveryBrandSlug, locale, setLocale]
  );

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
}

export function useGallery(): GalleryContextValue {
  const ctx = React.useContext(GalleryContext);
  if (!ctx) throw new Error("useGallery must be used within GalleryProvider");
  return ctx;
}
