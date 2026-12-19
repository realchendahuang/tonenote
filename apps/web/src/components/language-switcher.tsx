import {
  type ToneLocaleOption,
  ToneLocaleSwitcher,
} from "@registry/systems/brands/tone/modules/ui/locale-switcher";
import { isActiveSiteLocale, listActiveSiteLocaleMetas, type Locale } from "@tonenote/core";
import { ChevronDown, Languages, X } from "lucide-react";
import * as React from "react";
import { column } from "@/components/site/frame";
import { getSiteMessages } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export const CLOSE_LANG_SWITCHER_EVENT = "tonenote:close-lang-switcher";
export const CLOSE_STUDIO_PANELS_EVENT = "tonenote:close-studio-panels";

const SITE_SCRIPT_GLYPHS: Readonly<Record<string, string>> = {
  en: "Aa",
  zh: "简",
  "zh-tw": "繁",
  ja: "あ",
  ko: "한",
  fr: "É",
  de: "ß",
  es: "Ñ",
  pt: "Ã",
  ar: "ع",
};

const SITE_LOCALE_OPTIONS: readonly ToneLocaleOption[] = listActiveSiteLocaleMetas().map(
  (entry) => ({
    value: entry.code,
    label: entry.nativeName,
    glyph: SITE_SCRIPT_GLYPHS[entry.code] ?? entry.triggerCode,
    shortLabel: entry.triggerCode,
    htmlLang: entry.htmlLang,
    dir: entry.dir,
    keywords: [entry.isoCode, ...Object.values(entry.names), ...entry.keywords],
  })
);

/* ==========================================================================
 * 1. HeaderLanguageSwitcher — Quiet Languages Trigger + Centered Glass Dialog
 * ========================================================================== */

export function HeaderLanguageSwitcher() {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onCloseEvent = () => setOpen(false);
    window.addEventListener(CLOSE_LANG_SWITCHER_EVENT, onCloseEvent);
    return () => window.removeEventListener(CLOSE_LANG_SWITCHER_EVENT, onCloseEvent);
  }, []);

  const handleOpenChange = React.useCallback((next: boolean) => {
    if (next && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CLOSE_STUDIO_PANELS_EVENT));
    }
    setOpen(next);
  }, []);

  const handleSelect = React.useCallback(
    (next: string) => {
      if (isActiveSiteLocale(next) && next !== locale) {
        setLocale(next);
      }
    },
    [locale, setLocale]
  );

  return (
    <ToneLocaleSwitcher
      locales={SITE_LOCALE_OPTIONS}
      value={locale}
      onValueChange={handleSelect}
      variant="icon"
      icon={<Languages className="size-4" strokeWidth={1.5} absoluteStrokeWidth />}
      presentation="dialog"
      dialogTitle={messages.languageSwitcher.panelTitle}
      open={open}
      onOpenChange={handleOpenChange}
      ariaLabel={messages.languageSwitcher.triggerAria(localeMeta.nativeName)}
      locale={locale}
      triggerDataId="header"
      panelDataId="header"
    />
  );
}

/* ==========================================================================
 * 2. FooterLanguageSwitcher — Outline Trigger + Centered Glass Dialog
 * ========================================================================== */

export function FooterLanguageSwitcher() {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);

  const handleSelect = React.useCallback(
    (next: string) => {
      if (isActiveSiteLocale(next) && next !== locale) {
        setLocale(next);
      }
    },
    [locale, setLocale]
  );

  return (
    <ToneLocaleSwitcher
      locales={SITE_LOCALE_OPTIONS}
      value={locale}
      onValueChange={handleSelect}
      variant="outline"
      icon={
        <Languages
          className="size-3.5 text-[var(--tone-ink-secondary)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      }
      presentation="popover"
      side="top"
      align="end"
      ariaLabel={messages.languageSwitcher.triggerAria(localeMeta.nativeName)}
      locale={locale}
      triggerDataId="footer"
      panelDataId="footer"
    />
  );
}

/* ==========================================================================
 * 3. MobileLanguageRow — Expandable Inline Glyph Grid inside MobileMenu
 * ========================================================================== */

export function MobileLanguageRow({ onAfterSelect }: { onAfterSelect?: () => void }) {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const [expanded, setExpanded] = React.useState(false);

  const handleSelect = React.useCallback(
    (next: string) => {
      setExpanded(false);
      if (isActiveSiteLocale(next) && next !== locale) {
        setLocale(next as Locale);
      }
      onAfterSelect?.();
    },
    [locale, onAfterSelect, setLocale]
  );

  return (
    <div className="flex flex-col">
      <button
        type="button"
        data-lang-switcher-trigger="mobile"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="tone-focus flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 text-start text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-stage)]"
      >
        <span className="inline-flex min-w-0 items-center gap-3">
          <Languages
            aria-hidden="true"
            className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className="truncate">{messages.mobileMenu.language}</span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-2">
          <span
            lang={localeMeta.htmlLang}
            dir={localeMeta.dir}
            className="text-[length:calc(14px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-secondary)]"
          >
            {localeMeta.nativeName}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`size-4 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
              expanded ? "rotate-180" : ""
            }`}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </span>
      </button>

      {expanded ? (
        <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/50 px-2 py-2">
          <ToneLocaleSwitcher
            locales={SITE_LOCALE_OPTIONS}
            value={locale}
            onValueChange={handleSelect}
            variant="inline"
            ariaLabel={messages.languageSwitcher.panelAria}
            locale={locale}
          />
        </div>
      ) : null}
    </div>
  );
}

/* ==========================================================================
 * 4. LocaleFallbackNotice — Quiet Notice Bar for English-Fallback Deep Specs
 * ========================================================================== */

export function LocaleFallbackNotice({ visible }: { visible: boolean }) {
  const { locale, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    setDismissed(false);
  }, [locale]);

  if (!visible || dismissed) return null;

  return (
    <div
      role="status"
      data-locale-fallback-notice=""
      className="tone-no-print border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
    >
      <div
        className={`${column} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] sm:px-6`}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {messages.fallbackNotice.badge}
          </span>
          <span>{messages.fallbackNotice.message}</span>
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-2 pointer-coarse:gap-4">
          <button
            type="button"
            onClick={() => setLocale("en")}
            className="tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:h-7"
          >
            <span lang="en">{messages.fallbackNotice.switchToEnglish}</span>
          </button>
          <button
            type="button"
            onClick={() => setLocale("zh")}
            className="tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:h-7"
          >
            <span lang="zh-CN">{messages.fallbackNotice.switchToChinese}</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={messages.fallbackNotice.dismiss}
            className="tone-touch-target tone-focus inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] sm:size-7"
          >
            <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        </div>
      </div>
    </div>
  );
}
