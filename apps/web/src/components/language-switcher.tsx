import { ToneGlassSurfaceProvider } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useModalStack,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import {
  getToneLocaleDisplayName,
  isActiveSiteLocale,
  listActiveSiteLocaleMetas,
  type Locale,
  type ToneLocaleDescriptor,
  type ToneLocaleRegion,
} from "@tonenote/core";
import { Check, ChevronDown, ChevronUp, Globe, Languages, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { column } from "@/components/site/frame";
import { getSiteMessages } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export const CLOSE_LANG_SWITCHER_EVENT = "tonenote:close-lang-switcher";
export const CLOSE_STUDIO_PANELS_EVENT = "tonenote:close-studio-panels";

const ACTIVE_LOCALES = listActiveSiteLocaleMetas();
const REGION_ORDER: readonly ToneLocaleRegion[] = ["global", "east-asia", "europe", "rtl"];

function matchesLocaleQuery(entry: ToneLocaleDescriptor, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  if (entry.code.toLowerCase().includes(q)) return true;
  if (entry.isoCode.toLowerCase().includes(q)) return true;
  if (entry.nativeName.toLowerCase().includes(q)) return true;
  if (Object.values(entry.names).some((name) => name.toLowerCase().includes(q))) return true;
  return entry.keywords.some((kw) => kw.toLowerCase().includes(q));
}

function groupByRegion(
  entries: readonly ToneLocaleDescriptor[]
): Array<{ region: ToneLocaleRegion; items: ToneLocaleDescriptor[] }> {
  const buckets = new Map<ToneLocaleRegion, ToneLocaleDescriptor[]>();
  for (const entry of entries) {
    const list = buckets.get(entry.region) ?? [];
    list.push(entry);
    buckets.set(entry.region, list);
  }
  return REGION_ORDER.filter((r) => (buckets.get(r)?.length ?? 0) > 0).map((region) => ({
    region,
    items: buckets.get(region)!,
  }));
}

function computeAnchoredRight(triggerEl: HTMLElement | null, panelWidth: number): number | null {
  if (typeof window === "undefined" || window.innerWidth < 640 || !triggerEl) return null;
  const rect = triggerEl.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  const triggerCenter = rect.left + rect.width / 2;
  const idealRight = Math.round(window.innerWidth - (triggerCenter + panelWidth / 2));
  const maxRight = Math.max(16, window.innerWidth - panelWidth - 16);
  return Math.max(16, Math.min(idealRight, maxRight));
}

function LanguageOptionList({
  locale,
  onSelect,
  query,
  onQueryChange,
  compact = false,
}: {
  locale: Locale;
  onSelect: (next: Locale) => void;
  query: string;
  onQueryChange: (next: string) => void;
  compact?: boolean;
}) {
  const messages = getSiteMessages(locale);
  const filteredActive = React.useMemo(
    () => ACTIVE_LOCALES.filter((entry) => matchesLocaleQuery(entry, query)),
    [query]
  );
  const groupedActive = React.useMemo(() => groupByRegion(filteredActive), [filteredActive]);
  const isFiltering = query.trim().length > 0;

  return (
    <div className="flex flex-col">
      <div className="border-b border-[var(--tone-border-subtle)] px-2.5 py-2">
        <div className="flex h-8 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control-soft)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-input-trough)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-control-accent)] focus-within:shadow-[var(--tone-shadow-input-focus)]">
          <Search
            aria-hidden="true"
            className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={messages.languageSwitcher.searchPlaceholder}
            aria-label={messages.languageSwitcher.searchPlaceholder}
            className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-muted)] sm:text-[13px]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQueryChange("")}
              aria-label={messages.actions.close}
              className="tone-focus inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
            </button>
          ) : null}
        </div>
      </div>

      <div
        role="radiogroup"
        aria-label={messages.languageSwitcher.panelAria}
        className="flex flex-col gap-1.5 p-1.5"
      >
        {groupedActive.map(({ region, items }) => (
          <div key={region} className="flex flex-col gap-0.5">
            {!isFiltering ? (
              <div className="px-2.5 pt-1 pb-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                {messages.languageSwitcher.regions[region]}
              </div>
            ) : null}
            {items.map((entry) => {
              const selected = entry.code === locale;
              const localizedName = getToneLocaleDisplayName(entry, locale);
              return (
                <button
                  key={entry.code}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  data-lang-option={entry.code}
                  title={
                    localizedName !== entry.nativeName
                      ? `${entry.nativeName} · ${localizedName}`
                      : entry.nativeName
                  }
                  onClick={() => {
                    if (isActiveSiteLocale(entry.code)) {
                      onSelect(entry.code);
                    }
                  }}
                  className={`tone-focus tone-pressable flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2.5 text-start transition-colors duration-[var(--tone-dur-micro)] ${
                    compact ? "h-[34px]" : "min-h-[44px] py-2"
                  } ${
                    selected
                      ? "tone-nav-item-active text-[var(--tone-ink)]"
                      : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      lang={entry.htmlLang}
                      dir={entry.dir}
                      className="min-w-0 truncate text-[14px] leading-none font-medium text-[var(--tone-ink)]"
                    >
                      {entry.nativeName}
                    </span>
                    {entry.dir === "rtl" ? (
                      <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-1 py-0.5 font-mono text-[12px] leading-none text-[var(--tone-ink-muted)]">
                        {messages.languageSwitcher.rtlBadge}
                      </span>
                    ) : null}
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-[12px] font-medium tracking-[0.02em] text-[var(--tone-ink-muted)]">
                      {entry.isoCode}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-4 shrink-0 items-center justify-center"
                    >
                      {selected ? (
                        <Check
                          className="size-3.5 text-[var(--tone-ink)]"
                          strokeWidth={1.75}
                          absoluteStrokeWidth
                        />
                      ) : null}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        ))}

        {filteredActive.length === 0 ? (
          <p className="px-2.5 py-4 text-center text-[14px] text-[var(--tone-ink-muted)]">
            {messages.languageSwitcher.emptySearch}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ==========================================================================
 * 1. HeaderLanguageSwitcher — Compact Trigger (Icon + Short Code) + Floating Glass Panel
 * ========================================================================== */

export function HeaderLanguageSwitcher() {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const motionMode = useToneMotionMode();
  const panelTransition = useToneMotionTransition(TONE_ENTER_TRANSITION);
  const panelExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [anchoredRight, setAnchoredRight] = React.useState<number | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);

  const closePanel = React.useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  const { zIndex } = useModalStack(open, closePanel, "floating");

  React.useEffect(() => {
    const onCloseEvent = () => closePanel();
    window.addEventListener(CLOSE_LANG_SWITCHER_EVENT, onCloseEvent);
    return () => window.removeEventListener(CLOSE_LANG_SWITCHER_EVENT, onCloseEvent);
  }, [closePanel]);

  React.useLayoutEffect(() => {
    if (!open) return;
    const panelWidth = 276;
    const syncPos = () => setAnchoredRight(computeAnchoredRight(triggerRef.current, panelWidth));
    syncPos();
    window.addEventListener("resize", syncPos, { passive: true });
    return () => window.removeEventListener("resize", syncPos);
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (panelRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      closePanel();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePanel();
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closePanel]);

  const handleToggle = () => {
    if (!open && typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CLOSE_STUDIO_PANELS_EVENT));
    }
    setOpen((prev) => {
      if (prev) {
        setQuery("");
      }
      return !prev;
    });
  };

  const handleSelect = (next: Locale) => {
    closePanel();
    if (next !== locale) {
      setLocale(next);
    }
  };

  const anchoredStyle: React.CSSProperties =
    anchoredRight !== null ? { zIndex, right: anchoredRight } : { zIndex };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-lang-switcher-trigger="header"
        data-open={open ? "true" : "false"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={messages.languageSwitcher.triggerAria(localeMeta.nativeName)}
        title={`${messages.languageSwitcher.panelTitle} · ${localeMeta.nativeName}`}
        onClick={handleToggle}
        className="tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)]"
      >
        <Languages className="size-4 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
        <span
          lang={localeMeta.htmlLang}
          className="font-mono text-[12px] leading-none font-medium tracking-[0.02em]"
        >
          {localeMeta.triggerCode}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`size-3 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="header-lang-panel"
            ref={panelRef}
            role="dialog"
            aria-label={messages.languageSwitcher.panelAria}
            data-lang-switcher-panel="header"
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            initial={motionMode === "normal" ? { opacity: 0, y: -6, scale: 0.98 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              motionMode === "normal"
                ? { opacity: 0, y: -6, scale: 0.98, transition: panelExitTransition }
                : { opacity: 0, transition: panelExitTransition }
            }
            transition={panelTransition}
            style={anchoredStyle}
            className="tone-no-print tone-glass-floating fixed top-[calc(70px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] flex max-h-[min(600px,calc(100dvh-96px-var(--tone-safe-top)-var(--tone-safe-bottom)))] w-[calc(100vw-32px)] max-w-[276px] origin-top flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)]"
          >
            <ToneGlassSurfaceProvider tier="floating">
              <div className="tone-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3.5 py-2.5">
                  <span className="text-[13px] leading-tight font-medium text-[var(--tone-ink-muted)]">
                    {messages.languageSwitcher.panelTitle}
                  </span>
                  <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {ACTIVE_LOCALES.length}
                  </span>
                </div>
                <LanguageOptionList
                  locale={locale}
                  onSelect={handleSelect}
                  query={query}
                  onQueryChange={setQuery}
                  compact
                />
              </div>
            </ToneGlassSurfaceProvider>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

/* ==========================================================================
 * 2. FooterLanguageSwitcher — Upward Floating Language Popover in Footer
 * ========================================================================== */

export function FooterLanguageSwitcher() {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const motionMode = useToneMotionMode();
  const panelTransition = useToneMotionTransition(TONE_ENTER_TRANSITION);
  const panelExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const closePanel = React.useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target || containerRef.current?.contains(target)) return;
      closePanel();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePanel();
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closePanel]);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <button
        type="button"
        data-lang-switcher-trigger="footer"
        data-open={open ? "true" : "false"}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={messages.languageSwitcher.triggerAria(localeMeta.nativeName)}
        onClick={() => setOpen((v) => !v)}
        className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[13px] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] data-[open=true]:bg-[var(--tone-bg-stage)]"
      >
        <Globe
          aria-hidden="true"
          className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <span lang={localeMeta.htmlLang} dir={localeMeta.dir}>
          {localeMeta.nativeName}
        </span>
        <ChevronUp
          aria-hidden="true"
          className={`size-3.5 shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
            open ? "rotate-180" : ""
          }`}
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="footer-lang-panel"
            role="dialog"
            aria-label={messages.languageSwitcher.panelAria}
            data-lang-switcher-panel="footer"
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            initial={motionMode === "normal" ? { opacity: 0, y: 6, scale: 0.98 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              motionMode === "normal"
                ? { opacity: 0, y: 6, scale: 0.98, transition: panelExitTransition }
                : { opacity: 0, transition: panelExitTransition }
            }
            transition={panelTransition}
            className="tone-glass-floating absolute start-0 bottom-full z-[var(--tone-z-popover)] mb-2 flex max-h-[min(560px,calc(100dvh-140px))] w-[272px] origin-bottom flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] md:start-auto md:end-0"
          >
            <ToneGlassSurfaceProvider tier="floating">
              <div className="tone-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
                <LanguageOptionList
                  locale={locale}
                  onSelect={(next) => {
                    closePanel();
                    if (next !== locale) setLocale(next);
                  }}
                  query={query}
                  onQueryChange={setQuery}
                  compact
                />
              </div>
            </ToneGlassSurfaceProvider>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================================================
 * 3. MobileLanguageRow — Expandable Multi-Language Selector inside MobileMenu
 * ========================================================================== */

export function MobileLanguageRow({ onAfterSelect }: { onAfterSelect?: () => void }) {
  const { locale, localeMeta, setLocale } = useGallery();
  const messages = getSiteMessages(locale);
  const [expanded, setExpanded] = React.useState(false);
  const [query, setQuery] = React.useState("");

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
            className="text-[14px] font-normal text-[var(--tone-ink-secondary)]"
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
        <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/50 px-1.5 py-1">
          <LanguageOptionList
            locale={locale}
            onSelect={(next) => {
              setExpanded(false);
              setQuery("");
              if (next !== locale) {
                setLocale(next);
              }
              onAfterSelect?.();
            }}
            query={query}
            onQueryChange={setQuery}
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
        className={`${column} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 text-[13px] text-[var(--tone-ink-secondary)] sm:px-6`}
      >
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-ink)]">
            {messages.fallbackNotice.badge}
          </span>
          <span>{messages.fallbackNotice.message}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLocale("en")}
            className="tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[12px] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
          >
            <span lang="en">{messages.fallbackNotice.switchToEnglish}</span>
          </button>
          <button
            type="button"
            onClick={() => setLocale("zh")}
            className="tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[12px] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
          >
            <span lang="zh-CN">{messages.fallbackNotice.switchToChinese}</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label={messages.fallbackNotice.dismiss}
            className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        </div>
      </div>
    </div>
  );
}
