import {
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { useDialogA11y, useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import { resolveToneLocaleDirection, type Locale } from "@tonenote/core";
import { Grid2x2, LayoutList, PanelLeft, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { column } from "@/components/site/frame";
import { PlainLink } from "@/components/site/plain-link";
import { pickLocalized } from "@/lib/i18n";

/* ==========================================================================
 * Shared Geometry Constants (All inner pages: /components · /patterns · /system · /ai · /showcase · /about · /comparisons)
 * ========================================================================== */

export const CONTENT_SHELL_OUTER = `${column} flex min-h-[calc(100dvh-4rem)]`;

export const CONTENT_SIDEBAR_ASIDE =
  "tone-vt-persist-sidebar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] hidden h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[248px] shrink-0 flex-col border-e border-[var(--tone-rail)] px-4 py-6 lg:flex";

export const CONTENT_SIDEBAR_NAV =
  "tone-no-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-1 py-1 text-[length:var(--tone-text-caption)]";

export const CONTENT_SIDEBAR_GROUP_LABEL =
  "px-2.5 pb-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]";

export const CONTENT_MAIN = "tone-vt-main flex min-w-0 flex-1 gap-8 px-4 sm:px-6 lg:px-8 xl:gap-10";

export const CONTENT_OVERVIEW_COL =
  "mx-auto flex w-full max-w-[1080px] min-w-0 flex-col gap-5 py-6 md:py-8";

export const CONTENT_DETAIL_COL = (wide?: boolean): string =>
  wide
    ? "mx-auto flex w-full max-w-[980px] min-w-0 flex-col gap-5 py-6 md:py-10"
    : "mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-5 py-6 md:py-10";

export const CONTENT_SIDEBAR_ROW = (active: boolean): string =>
  [
    "tone-focus flex h-8 min-h-[44px] w-full shrink-0 items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 text-start text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] lg:min-h-0",
    active
      ? "tone-nav-item-active"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
    active ? "" : "hover:bg-[var(--tone-bg-hover)]",
  ]
    .filter(Boolean)
    .join(" ");

/* ==========================================================================
 * Unified Inner-Page Architectural Shell (248px Left Sidebar + Main Stage)
 * ========================================================================== */

export interface ContentShellProps {
  sidebar: React.ReactNode;
  mobileChrome?: React.ReactNode;
  toc?: React.ReactNode;
  contentRef?: React.RefObject<HTMLDivElement | null>;
  children: React.ReactNode;
}

export function ContentShell({
  sidebar,
  mobileChrome,
  toc,
  contentRef,
  children,
}: ContentShellProps) {
  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
      {mobileChrome ?? null}
      <div className={CONTENT_SHELL_OUTER}>
        <aside className={CONTENT_SIDEBAR_ASIDE}>{sidebar}</aside>
        <main className={CONTENT_MAIN}>
          {toc || contentRef ? (
            <>
              <div ref={contentRef} className="min-w-0 flex-1">
                {children}
              </div>
              {toc ?? null}
            </>
          ) : (
            children
          )}
        </main>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Shared Page Header & Solid Opaque Sticky Bar
 * ========================================================================== */

export interface ContentPageHeaderProps {
  title: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export function ContentPageHeader({ title, actions, className = "" }: ContentPageHeaderProps) {
  return (
    <header
      className={`flex flex-col gap-3 border-b border-[var(--tone-border)] pb-3.5 sm:flex-row sm:items-end sm:justify-between ${className}`}
    >
      <h1 className="tone-display-heading min-w-0 text-[length:calc(32px*var(--tone-font-scale,1))] leading-[1.12] text-[var(--tone-ink)] sm:text-[length:calc(36px*var(--tone-font-scale,1))]">
        {title}
      </h1>
      {actions ? (
        <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">{actions}</div>
      ) : null}
    </header>
  );
}

export interface ContentStickyBarProps {
  children: React.ReactNode;
  trailing?: React.ReactNode;
  className?: string;
}

export function ContentStickyBar({ children, trailing, className = "" }: ContentStickyBarProps) {
  return (
    <div
      className={`sticky top-[calc(4rem+var(--tone-safe-top))] z-[var(--tone-z-sticky)] -mx-2 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-2.5 ${className}`}
    >
      <div className="max-w-full min-w-0 flex-1">{children}</div>
      {trailing ?? null}
    </div>
  );
}

export function ContentResetButton({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  const resetLabel = pickLocalized(locale, {
    en: "Reset",
    zh: "重置",
    "zh-tw": "重設",
    ja: "リセット",
    ko: "초기화",
    fr: "Réinitialiser",
    de: "Zurücksetzen",
    es: "Restablecer",
    pt: "Redefinir",
    ar: "إعادة تعيين",
  });
  return (
    <button
      type="button"
      onClick={onClick}
      className="tone-touch-target tone-focus tone-pressable ms-auto inline-flex h-8 min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-3 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] sm:min-h-0 [@media(hover:hover)]:hover:bg-[var(--tone-bg-hover)] [@media(hover:hover)]:hover:text-[var(--tone-ink)]"
    >
      <X aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
      <span>{resetLabel}</span>
    </button>
  );
}

/* ==========================================================================
 * Overview Header + Solid Opaque Sticky Category Bar
 * ========================================================================== */

export interface ContentIndexCategoryOption<T extends string = string> {
  readonly value: T;
  readonly label: string;
}

export interface ContentIndexHeaderProps<T extends string = string> {
  locale: Locale;
  title: React.ReactNode;
  query: string;
  onQueryChange: (q: string) => void;
  searchPlaceholder: string;
  searchAriaLabel?: string;
  viewMode: "preview" | "index";
  onViewModeChange: (m: "preview" | "index") => void;
  categories: ReadonlyArray<ContentIndexCategoryOption<T>>;
  selectedCategory: T;
  onCategoryChange: (v: T) => void;
  categoryAriaLabel: string;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
}

function ScrollableCategoryRail({ children }: { children: React.ReactNode }) {
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [canScrollRight, setCanScrollRight] = React.useState(false);

  const updateFade = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const remaining = el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft);
    setCanScrollRight(remaining > 2);
  }, []);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateFade();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateFade);
      return () => window.removeEventListener("resize", updateFade);
    }
    const ro = new ResizeObserver(updateFade);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [updateFade, children]);

  return (
    <div
      ref={scrollRef}
      onScroll={updateFade}
      className={`tone-no-scrollbar -mx-2 -my-1 max-w-[calc(100%+1rem)] overflow-x-auto px-2 py-1 sm:mx-0 sm:my-0 sm:max-w-full sm:overflow-visible sm:p-0 ${
        canScrollRight ? "tone-scroll-fade-r sm:[mask-image:none]" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function ContentIndexHeader<T extends string = string>({
  locale,
  title,
  query,
  onQueryChange,
  searchPlaceholder,
  searchAriaLabel,
  viewMode,
  onViewModeChange,
  categories,
  selectedCategory,
  onCategoryChange,
  categoryAriaLabel,
  hasActiveFilters = false,
  onResetFilters,
}: ContentIndexHeaderProps<T>) {
  const viewModeAriaLabel = pickLocalized(locale, {
    en: "View mode",
    zh: "展示方式",
    "zh-tw": "展示方式",
    ja: "表示形式",
    ko: "보기 방식",
    fr: "Mode d'affichage",
    de: "Ansichtsmodus",
    es: "Modo de vista",
    pt: "Modo de exibição",
    ar: "وضع العرض",
  });
  const previewLabel = pickLocalized(locale, {
    en: "Preview",
    zh: "预览",
    "zh-tw": "預覽",
    ja: "プレビュー",
    ko: "미리보기",
    fr: "Aperçu",
    de: "Vorschau",
    es: "Vista previa",
    pt: "Prévia",
    ar: "معاينة",
  });
  const indexLabel = pickLocalized(locale, {
    en: "Index",
    zh: "索引",
    "zh-tw": "索引",
    ja: "索引",
    ko: "색인",
    fr: "Index",
    de: "Index",
    es: "Índice",
    pt: "Índice",
    ar: "فهرس",
  });

  return (
    <>
      <ContentPageHeader
        title={title}
        actions={
          <>
            <div className="min-w-0 flex-1 sm:w-52 sm:flex-none">
              <ToneInput
                locale={locale}
                type="search"
                size="sm"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Escape" &&
                    !e.nativeEvent.isComposing &&
                    e.keyCode !== 229 &&
                    query.length > 0
                  ) {
                    e.preventDefault();
                    onQueryChange("");
                  }
                }}
                onClear={() => onQueryChange("")}
                clearable
                leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
                placeholder={searchPlaceholder}
                aria-label={searchAriaLabel ?? searchPlaceholder}
              />
            </div>

            <ToneSegmentedControl<"preview" | "index">
              locale={locale}
              ariaLabel={viewModeAriaLabel}
              size="sm"
              className="shrink-0 max-sm:[&_[data-tone-pill-label]]:gap-0 max-sm:[&_button]:px-2.5"
              value={viewMode}
              onChange={onViewModeChange}
              options={[
                {
                  value: "preview",
                  label: <span className="sr-only sm:not-sr-only">{previewLabel}</span>,
                  icon: <Grid2x2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                },
                {
                  value: "index",
                  label: <span className="sr-only sm:not-sr-only">{indexLabel}</span>,
                  icon: <LayoutList className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />,
                },
              ]}
            />
          </>
        }
      />

      <ContentStickyBar
        trailing={
          hasActiveFilters && onResetFilters ? (
            <ContentResetButton locale={locale} onClick={onResetFilters} />
          ) : null
        }
      >
        <ScrollableCategoryRail>
          <ToneSegmentedControl<T>
            locale={locale}
            ariaLabel={categoryAriaLabel}
            size="sm"
            value={selectedCategory}
            onChange={onCategoryChange}
            className="w-max max-w-none flex-nowrap overflow-visible sm:w-auto sm:max-w-full sm:flex-wrap max-sm:[&_button]:px-2"
            options={categories.map((cat) => ({
              value: cat.value,
              label: cat.label,
            }))}
          />
        </ScrollableCategoryRail>
      </ContentStickyBar>
    </>
  );
}

/* ==========================================================================
 * Unified Index Row
 * ========================================================================== */

export interface ContentIndexRowProps {
  label: string;
  leading?: React.ReactNode;
  to: string;
  params?: Record<string, string>;
  onPointerEnter?: () => void;
  onFocus?: () => void;
  className?: string;
}

export function ContentIndexRow({
  label,
  leading,
  to,
  params,
  onPointerEnter,
  onFocus,
  className = "",
}: ContentIndexRowProps) {
  return (
    <Link
      to={to as never}
      params={params as never}
      onPointerEnter={onPointerEnter}
      onFocus={onFocus}
      className={`tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--tone-border-hover)] [@media(hover:hover)]:hover:shadow-[var(--tone-shadow-md)] [@media(hover:hover)]:motion-reduce:hover:translate-y-0 ${className}`}
    >
      {leading ? <span className="shrink-0">{leading}</span> : null}
      <span className="min-w-0 flex-1 truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
        {label}
      </span>
    </Link>
  );
}

/* ==========================================================================
 * Mobile Detail Trigger Bar & Slide-Over Drawer
 * ========================================================================== */

export interface ContentMobileDetailBarProps {
  drawerId: string;
  open: boolean;
  onOpen: () => void;
  buttonLabel: string;
  buttonAriaLabel?: string;
  trailing?: React.ReactNode;
  className?: string;
}

export function ContentMobileDetailBar({
  drawerId,
  open,
  onOpen,
  buttonLabel,
  buttonAriaLabel,
  trailing,
  className = "",
}: ContentMobileDetailBarProps) {
  return (
    <div
      className={`tone-glass-bar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] z-[var(--tone-z-sticky)] border-b border-[var(--tone-rail)] lg:hidden ${className}`}
    >
      <div className={`${column} flex h-12 items-center gap-2 px-3 sm:px-4`}>
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={onOpen}
          aria-expanded={open}
          aria-controls={drawerId}
          aria-label={buttonAriaLabel ?? buttonLabel}
          className="tone-touch-target h-8 shrink-0 gap-1.5 px-2.5"
        >
          <PanelLeft
            aria-hidden="true"
            className="size-3.5"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span>{buttonLabel}</span>
        </ToneButton>

        {trailing ? (
          <>
            <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[var(--tone-border)]" />
            <div className="min-w-0 flex-1">{trailing}</div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export interface ContentMobileDrawerProps {
  drawerId: string;
  ariaLabel: string;
  title: string;
  closeLabel: string;
  open: boolean;
  onClose: () => void;
  dir?: "ltr" | "rtl";
  locale?: Locale;
  children: React.ReactNode;
}

export function ContentMobileDrawer({
  drawerId,
  ariaLabel,
  title,
  closeLabel,
  open,
  onClose,
  dir,
  locale,
  children,
}: ContentMobileDrawerProps) {
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const motionMode = useToneMotionMode();
  const isRtl = dir ? dir === "rtl" : resolveToneLocaleDirection(locale) === "rtl";
  const drawerClosedX = isRtl ? "100%" : "-100%";

  const { zIndex: drawerZIndex } = useDialogA11y(open, panelRef, onClose, {
    lockScroll: true,
    restoreFocus: true,
    closeOnEscape: true,
  });

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key={drawerId}
          id={drawerId}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          style={{ zIndex: drawerZIndex }}
          className="tone-no-print fixed inset-0 flex lg:hidden"
        >
          <motion.div
            key={`${drawerId}-scrim`}
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition:
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? TONE_REDUCED_TRANSITION
                    : TONE_ENTER_TRANSITION,
            }}
            exit={{
              opacity: 0,
              transition:
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? TONE_REDUCED_TRANSITION
                    : TONE_EXIT_TRANSITION,
            }}
            className="tone-modal-scrim fixed inset-0 bg-[var(--tone-scrim)]"
          />
          <motion.div
            key={`${drawerId}-panel`}
            ref={panelRef}
            tabIndex={-1}
            initial={motionMode === "normal" ? { x: drawerClosedX } : { opacity: 0 }}
            animate={{
              x: 0,
              opacity: 1,
              transition:
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? TONE_REDUCED_TRANSITION
                    : { duration: TONE_DURATIONS.sheet, ease: TONE_EASE_DRAWER },
            }}
            exit={
              motionMode === "normal"
                ? {
                    x: drawerClosedX,
                    transition: { duration: TONE_DURATIONS.surface, ease: TONE_EASE_DRAWER },
                  }
                : {
                    opacity: 0,
                    transition:
                      motionMode === "instant" ? TONE_INSTANT_TRANSITION : TONE_REDUCED_TRANSITION,
                  }
            }
            className={`relative z-10 flex h-full w-[min(310px,86vw)] flex-col border-e border-[var(--tone-border)] bg-[var(--tone-bg)] px-4 pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-safe-bottom))] shadow-[var(--tone-shadow-popover)] ${
              isRtl
                ? "ps-[max(1rem,var(--tone-safe-right))]"
                : "ps-[max(1rem,var(--tone-safe-left))]"
            }`}
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--tone-border)] pb-3">
              <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {title}
              </span>
              <ToneButton
                variant="ghost"
                size="icon-sm"
                onClick={onClose}
                aria-label={closeLabel}
                className="tone-overlay-close tone-press-icon tone-touch-target shrink-0"
              >
                <X className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              </ToneButton>
            </div>
            <div className="flex min-h-0 flex-1 flex-col">{children}</div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/* ==========================================================================
 * Detail Header & Bordered Prev/Next Pager
 * ========================================================================== */

export interface ContentDetailHeaderProps {
  breadcrumb?: React.ReactNode;
  title: React.ReactNode;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
  className?: string;
}

export function ContentDetailHeader({
  breadcrumb,
  title,
  actions,
  meta,
  className = "",
}: ContentDetailHeaderProps) {
  return (
    <header className={`flex flex-col gap-3 pb-2 ${className}`}>
      {breadcrumb ? (
        <div className="tone-no-print flex min-w-0 items-center text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {breadcrumb}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
        <h1 className="tone-display-heading min-w-0 text-[length:calc(32px*var(--tone-font-scale,1))] leading-[1.12] text-[var(--tone-ink)] sm:text-[length:calc(38px*var(--tone-font-scale,1))]">
          {title}
        </h1>
        {actions ? (
          <div className="tone-no-print flex shrink-0 items-center gap-1">{actions}</div>
        ) : null}
      </div>

      {meta ? (
        <div className="tone-no-print -ms-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          {meta}
        </div>
      ) : null}
    </header>
  );
}

export interface ContentPrevNextItem {
  readonly label: string;
  readonly title: string;
  readonly to: string;
  readonly params?: Record<string, string>;
  readonly onPointerEnter?: () => void;
  readonly onFocus?: () => void;
}

export interface ContentPrevNextNavProps {
  ariaLabel: string;
  prev?: ContentPrevNextItem;
  next?: ContentPrevNextItem;
  prevFallback?: React.ReactNode;
  nextFallback?: React.ReactNode;
  className?: string;
}

const PAGER_CARD_CLS =
  "tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer flex-col gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--tone-border-hover)] [@media(hover:hover)]:hover:shadow-[var(--tone-shadow-md)] [@media(hover:hover)]:motion-reduce:hover:translate-y-0";

export function ContentPrevNextNav({
  ariaLabel,
  prev,
  next,
  prevFallback,
  nextFallback,
  className = "",
}: ContentPrevNextNavProps) {
  return (
    <nav
      aria-label={ariaLabel}
      className={`tone-no-print mt-10 grid grid-cols-1 gap-3 text-[length:var(--tone-text-caption)] sm:grid-cols-2 ${className}`}
    >
      {prev ? (
        <PlainLink
          to={prev.to as never}
          params={prev.params as never}
          onPointerEnter={prev.onPointerEnter}
          onFocus={prev.onFocus}
          className={`${PAGER_CARD_CLS} items-start text-start`}
        >
          <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
            {prev.label}
          </span>
          <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {prev.title}
          </span>
        </PlainLink>
      ) : (
        (prevFallback ?? <span />)
      )}

      {next ? (
        <PlainLink
          to={next.to as never}
          params={next.params as never}
          onPointerEnter={next.onPointerEnter}
          onFocus={next.onFocus}
          className={`${PAGER_CARD_CLS} items-end text-end`}
        >
          <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
            {next.label}
          </span>
          <span className="w-full truncate text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {next.title}
          </span>
        </PlainLink>
      ) : (
        (nextFallback ?? <span />)
      )}
    </nav>
  );
}
