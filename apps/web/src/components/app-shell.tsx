import {
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useDialogA11y,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { isImeComposing, useToneLiquidPill } from "@registry/systems/brands/tone/modules/runtime";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { TONE_ALL_ACCENT_PRESETS, TONE_BRAND_HOUSE, type Locale } from "@tonenote/core";
import {
  ArrowUpRight,
  ChevronRight,
  Globe,
  Info,
  Layers,
  LayoutGrid,
  Menu,
  Moon,
  Palette,
  Scale,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { findComponentIndexEntry, getCatalogKind } from "@/components/docs/catalog-index";
import type { StudioPanelKind } from "@/components/global-theme-studio";
import {
  CLOSE_LANG_SWITCHER_EVENT,
  CLOSE_STUDIO_PANELS_EVENT,
  FooterLanguageSwitcher,
  HeaderLanguageSwitcher,
  LocaleFallbackNotice,
  MobileLanguageRow,
} from "@/components/language-switcher";
import { column } from "@/components/site/frame";
import { PlainLink } from "@/components/site/plain-link";
import { ToneNoteMark, ToneNoteWordmark } from "@/components/tonenote-logo";
import { getSiteMessages, hasFullPageLocalization, type SitePageBucket } from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComparisonsRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedPatternsRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSystemRoute,
  normalizePathname,
} from "@/lib/locale-url";
import {
  OPEN_COMMAND_EVENT,
  OPEN_FONT_STUDIO_EVENT,
  OPEN_THEME_STUDIO_EVENT,
} from "@/lib/studio-events";
import { preloadRouteSection, shouldSkipSpeculativePreload } from "@/routes/route-loaders";
import { preloadFontPresetStylesheets, useGallery } from "@/state/gallery-store";

function formatPlatformShortcut(text: string, isNonMac: boolean): string {
  if (!isNonMac) return text;
  return text.replace(/⌘⇧,/g, "Ctrl+Shift+,").replace(/⌘K/g, "Ctrl+K");
}

function useIsNonMac(): boolean {
  const [isNonMac, setIsNonMac] = React.useState(false);
  React.useEffect(() => {
    if (typeof navigator === "undefined") return;
    const platform =
      (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData
        ?.platform ??
      navigator.platform ??
      navigator.userAgent ??
      "";
    setIsNonMac(!/mac|iphone|ipad|ipod/i.test(platform));
  }, []);
  return isNonMac;
}

const REPO_URL = "https://github.com/realchendahuang/tonenote";
const BLOG_URL = "https://chendahuang.com";

type SectionId = "home" | "components" | "patterns" | "system" | "ai" | "showcase" | null;
type PageBucket = SitePageBucket;

function resolveSection(pathname: string): SectionId {
  const stripped = normalizePathname(pathname);
  if (stripped === "/") return "home";
  if (stripped === "/components") return "components";
  if (stripped.startsWith("/components/")) {
    const slug = stripped.slice("/components/".length).split("/")[0];
    const entry = findComponentIndexEntry(slug);
    if (entry && getCatalogKind(entry) === "pattern") return "patterns";
    return "components";
  }
  if (stripped === "/patterns" || stripped.startsWith("/patterns/")) return "patterns";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/ai") return "ai";
  if (stripped === "/showcase") return "showcase";
  return null;
}

function resolvePageBucket(pathname: string): PageBucket {
  const stripped = normalizePathname(pathname);
  if (stripped === "/") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/patterns" || stripped.startsWith("/patterns/")) return "patterns";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/ai") return "ai";
  if (stripped === "/showcase") return "showcase";
  if (stripped === "/comparisons") return "comparisons";
  if (stripped === "/about") return "about";
  return "other";
}

function isHomePath(pathname: string): boolean {
  return normalizePathname(pathname) === "/";
}

type GlobalCommandMenuProps = {
  defaultOpen?: boolean;
  initialTriggerSource?: "keyboard" | "pointer";
  openRequestSeq?: number;
};

let resolvedGlobalCommandMenu: React.ComponentType<GlobalCommandMenuProps> | null = null;
const loadGlobalCommandMenu = () =>
  import("@/components/global-command-menu").then((m) => {
    resolvedGlobalCommandMenu = m.GlobalCommandMenu;
    return m;
  });

let resolvedGlobalThemeStudio: React.ComponentType<{
  defaultOpen?: boolean;
  initialPanel?: StudioPanelKind;
  panelRequest?: { kind: StudioPanelKind; seq: number };
  onActivePanelChange?: (panel: StudioPanelKind | null) => void;
}> | null = null;
const loadGlobalThemeStudio = () =>
  import("@/components/global-theme-studio").then((m) => {
    resolvedGlobalThemeStudio = m.GlobalThemeStudio;
    return m;
  });

const LazyGlobalCommandMenu = React.lazy(() =>
  loadGlobalCommandMenu().then((m) => ({ default: m.GlobalCommandMenu }))
);
const LazyGlobalThemeStudio = React.lazy(() =>
  loadGlobalThemeStudio().then((m) => ({ default: m.GlobalThemeStudio }))
);

function SyncFirstGlobalCommandMenu(props: GlobalCommandMenuProps) {
  if (resolvedGlobalCommandMenu) {
    const SyncCommand = resolvedGlobalCommandMenu;
    return <SyncCommand {...props} />;
  }
  return <LazyGlobalCommandMenu {...props} />;
}

function SyncFirstGlobalThemeStudio(props: {
  defaultOpen?: boolean;
  initialPanel?: StudioPanelKind;
  panelRequest?: { kind: StudioPanelKind; seq: number };
  onActivePanelChange?: (panel: StudioPanelKind | null) => void;
}) {
  if (resolvedGlobalThemeStudio) {
    const SyncStudio = resolvedGlobalThemeStudio;
    return <SyncStudio {...props} />;
  }
  return <LazyGlobalThemeStudio {...props} />;
}

function SuspenseCommitSentinel({ onCommit }: { onCommit: () => void }) {
  React.useEffect(() => {
    onCommit();
  }, [onCommit]);
  return null;
}

function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
      />
      <path vectorEffect="non-scaling-stroke" d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/* ==========================================================================
 * Header Dock — Airy Liquid Droplet Glass 6-Page Navigation (Home · Components · Patterns · System · AI · Showcase)
 * ========================================================================== */

const NAV_ITEMS: ReadonlyArray<{
  id: Exclude<SectionId, null>;
  to: (locale: Locale) => string;
}> = [
  { id: "home", to: getLocalizedHomeRoute },
  { id: "components", to: getLocalizedComponentsRoute },
  { id: "patterns", to: getLocalizedPatternsRoute },
  { id: "system", to: getLocalizedSystemRoute },
  { id: "ai", to: getLocalizedAiRoute },
  { id: "showcase", to: getLocalizedShowcaseRoute },
];

function dockTriggerCls(active: boolean): string {
  return `tone-focus tone-touch-target relative z-10 inline-flex h-9 min-w-[34px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-1.5 text-[length:clamp(12px,calc(12.5px*var(--tone-font-scale,1)),13px)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none min-[430px]:min-w-[40px] min-[430px]:px-2.5 min-[430px]:text-[length:clamp(12px,calc(13px*var(--tone-font-scale,1)),14px)] sm:px-2.5 md:h-9 lg:px-3 xl:px-4 md:text-[length:clamp(13px,var(--tone-text-caption),15px)] ${
    active
      ? "text-[var(--tone-ink)]"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
  }${active ? "" : " hover:bg-[var(--tone-bg-hover)]"}`;
}

function HeaderDock({ section }: { section: SectionId }) {
  const { locale, localeMeta } = useGallery();
  const messages = getSiteMessages(locale);
  const navigate = useNavigate();
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const navRef = React.useRef<HTMLElement | null>(null);
  const listRef = React.useRef<HTMLUListElement | null>(null);
  const linkRefs = React.useRef<Array<HTMLAnchorElement | null>>([]);
  const [navOverflow, setNavOverflow] = React.useState({ start: false, end: false });

  const pillItems = React.useMemo(() => NAV_ITEMS.map((item) => ({ value: item.id })), []);

  const liquidPill = useToneLiquidPill<Exclude<SectionId, null>>({
    items: pillItems,
    activeValue: section ?? undefined,
    enabled: !reduced,
    hostRef: listRef,
    itemRefs: linkRefs,
    commitOnRelease: true,
    onSelect: (nextId) => {
      const target = NAV_ITEMS.find((item) => item.id === nextId);
      if (target) void navigate({ to: target.to(locale) });
    },
  });

  React.useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const update = () => {
      const max = nav.scrollWidth - nav.clientWidth;
      if (max <= 2) {
        setNavOverflow((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
        return;
      }
      const dist = Math.abs(nav.scrollLeft);
      const start = dist > 2;
      const end = dist < max - 2;
      setNavOverflow((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    update();
    nav.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(nav);
    window.addEventListener("resize", update, { passive: true });
    return () => {
      nav.removeEventListener("scroll", update);
      ro?.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [locale]);

  React.useEffect(() => {
    const nav = navRef.current;
    const activeIdx = NAV_ITEMS.findIndex((item) => item.id === section);
    const link = activeIdx >= 0 ? linkRefs.current[activeIdx] : null;
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth + 1) return;
    const navRect = nav.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const pad = 8;
    if (linkRect.left < navRect.left + pad) {
      nav.scrollTo({
        left: nav.scrollLeft - (navRect.left + pad - linkRect.left),
        behavior: reduced ? "auto" : "smooth",
      });
    } else if (linkRect.right > navRect.right - pad) {
      nav.scrollTo({
        left: nav.scrollLeft + (linkRect.right - (navRect.right - pad)),
        behavior: reduced ? "auto" : "smooth",
      });
    }
  }, [locale, reduced, section]);

  const isRtl = localeMeta.dir === "rtl";
  const fadeMask =
    navOverflow.start || navOverflow.end
      ? `linear-gradient(to ${isRtl ? "left" : "right"}, ${
          navOverflow.start ? "transparent 0%, #000 20px" : "#000 0%"
        }, ${navOverflow.end ? "#000 calc(100% - 20px), transparent 100%" : "#000 100%"})`
      : undefined;

  const litSection = liquidPill.previewValue ?? section;

  return (
    <nav
      ref={navRef}
      aria-label={messages.nav.primaryAria}
      style={fadeMask ? { maskImage: fadeMask, WebkitMaskImage: fadeMask } : undefined}
      className="tone-no-scrollbar flex h-full max-w-full min-w-0 items-center overflow-x-auto overscroll-x-contain lg:overflow-visible"
    >
      <ul
        ref={listRef}
        data-tone-glass-host=""
        className="relative isolate flex w-max shrink-0 items-center gap-0.5 bg-transparent px-0.5 py-0.5 select-none sm:gap-1 sm:px-2 lg:px-0"
      >
        <span
          ref={liquidPill.pillRef}
          data-nav-underline=""
          data-glass-highlight=""
          data-tone-glass-highlight=""
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="tone-glass-pill-active pointer-events-none absolute top-0 left-0 rounded-[var(--tone-radius-pill)]"
        />
        {NAV_ITEMS.map((item, idx) => {
          const active = section === item.id;
          const lit = litSection === item.id;
          const label = messages.nav[item.id];
          return (
            <li
              key={item.id}
              className={
                item.id === "showcase"
                  ? "hidden shrink-0 items-center md:flex"
                  : item.id === "patterns"
                    ? "hidden shrink-0 items-center min-[560px]:flex"
                    : "flex shrink-0 items-center"
              }
            >
              <Link
                ref={(el) => {
                  linkRefs.current[idx] = el;
                }}
                to={item.to(locale)}
                activeOptions={item.id === "home" ? { exact: true } : undefined}
                draggable={false}
                onDragStart={(e) => e.preventDefault()}
                data-nav-section={item.id}
                aria-current={active ? "page" : undefined}
                onPointerEnter={() => preloadRouteSection(item.id, locale)}
                onPointerDown={(e) => liquidPill.onPointerDownItem(e, item.id)}
                onClick={(e) => {
                  if (liquidPill.shouldSuppressClick()) {
                    e.preventDefault();
                    return;
                  }
                }}
                onFocus={() => preloadRouteSection(item.id, locale)}
                className={dockTriggerCls(lit)}
              >
                {active && !liquidPill.ready ? (
                  <span
                    aria-hidden="true"
                    className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                  />
                ) : null}
                <span data-tone-pill-label="" className="relative z-10 inline-grid">
                  <span
                    aria-hidden="true"
                    className="invisible col-start-1 row-start-1 font-semibold select-none"
                  >
                    {label}
                  </span>
                  <span
                    className={`col-start-1 row-start-1 ${lit ? "font-semibold" : "font-medium"}`}
                  >
                    {label}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ==========================================================================
 * Mobile Menu — Full-Screen Architectural Sheet for Folded Utilities & Links
 * ========================================================================== */

function MobileMenu({
  onOpenCommand,
  onOpenThemeStudio,
}: {
  onOpenCommand: () => void;
  onOpenThemeStudio: () => void;
}) {
  const { locale, mode, setMode } = useGallery();
  const messages = getSiteMessages(locale);
  const motionMode = useToneMotionMode();
  const [open, setOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement | null>(null);
  const skipRestoreFocusRef = React.useRef(false);
  const wasOpenRef = React.useRef(false);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  const { zIndex: mobileMenuZIndex } = useDialogA11y(open, panelRef, closeMenu, {
    lockScroll: true,
    restoreFocus: false,
    closeOnEscape: true,
  });

  React.useEffect(() => {
    if (wasOpenRef.current && !open) {
      const skip = skipRestoreFocusRef.current;
      skipRestoreFocusRef.current = false;
      if (!skip && triggerRef.current?.isConnected) {
        const trigger = triggerRef.current;
        window.requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
      }
    }
    wasOpenRef.current = open;
  }, [open]);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const cardCls =
    "divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-card)] ring-1 ring-[var(--tone-border)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]";
  const actionRowCls =
    "tone-focus flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 text-start text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-stage)]";
  const controlRowCls =
    "flex min-h-[52px] items-center justify-between gap-3 px-4 text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]";
  const groupCls =
    "px-1.5 pb-2 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]";

  const drawerEnterTransition =
    motionMode === "instant"
      ? TONE_INSTANT_TRANSITION
      : motionMode === "reduced"
        ? TONE_REDUCED_TRANSITION
        : TONE_ENTER_TRANSITION;
  const drawerExitTransition =
    motionMode === "instant"
      ? TONE_INSTANT_TRANSITION
      : motionMode === "reduced"
        ? TONE_REDUCED_TRANSITION
        : TONE_EXIT_TRANSITION;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={messages.header.openMenu}
        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] lg:hidden"
      >
        <Menu className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="mobile-nav-drawer"
            id="mobile-nav-drawer"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={messages.header.toolsAndMenu}
            initial={motionMode === "normal" ? { opacity: 0, y: -8 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, transition: drawerEnterTransition }}
            exit={
              motionMode === "normal"
                ? { opacity: 0, y: -6, transition: drawerExitTransition }
                : { opacity: 0, transition: drawerExitTransition }
            }
            style={{ zIndex: mobileMenuZIndex }}
            className="tone-no-print tone-pt-safe tone-px-safe fixed inset-0 flex flex-col bg-[var(--tone-bg)] lg:hidden"
          >
            <div className="border-b border-[var(--tone-border-subtle)]">
              <div className={`${column} flex h-16 items-center gap-6 px-2.5 sm:px-6`}>
                <PlainLink
                  to={getLocalizedHomeRoute(locale)}
                  onClick={() => setOpen(false)}
                  className="tone-focus tone-touch-target flex min-h-9 items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)]"
                >
                  <ToneNoteMark size={24} />
                  <ToneNoteWordmark />
                </PlainLink>
                <div className="ms-auto flex items-center">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={messages.header.closeMenu}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                </div>
              </div>
            </div>

            <div
              className={`${column} tone-no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-[max(2.5rem,var(--tone-safe-bottom))]`}
            >
              <nav aria-label={messages.nav.mobileAria} className="flex flex-col gap-6">
                {/* Group 1: Tools & Appearance */}
                <div>
                  <h2 className={groupCls}>{messages.mobileMenu.toolsAndAppearance}</h2>
                  <div className={cardCls}>
                    <button
                      type="button"
                      onPointerDown={() => void loadGlobalCommandMenu()}
                      onFocus={() => void loadGlobalCommandMenu()}
                      onClick={() => {
                        skipRestoreFocusRef.current = true;
                        setOpen(false);
                        onOpenCommand();
                      }}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Search
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.mobileMenu.search}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </button>

                    <button
                      type="button"
                      data-theme-studio-trigger=""
                      onPointerDown={() => void loadGlobalThemeStudio()}
                      onFocus={() => void loadGlobalThemeStudio()}
                      onClick={() => {
                        skipRestoreFocusRef.current = true;
                        setOpen(false);
                        onOpenThemeStudio();
                      }}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Palette
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.mobileMenu.themeStudio}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="size-2.5 rounded-full bg-[var(--tone-accent)] ring-1 ring-[var(--tone-border-strong)]"
                        />
                        <ChevronRight
                          aria-hidden="true"
                          className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                      </span>
                    </button>

                    <div className={controlRowCls}>
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="icon-swap shrink-0 text-[var(--tone-ink-secondary)]"
                          data-spin="true"
                        >
                          <Sun
                            className="size-4"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                            data-shown={mode === "dark"}
                          />
                          <Moon
                            className="size-4"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                            data-shown={mode !== "dark"}
                          />
                        </span>
                        <span className="truncate">{messages.mobileMenu.appearance}</span>
                      </span>
                      <ToneSegmentedControl<"light" | "dark">
                        ariaLabel={messages.mobileMenu.appearanceAria}
                        size="sm"
                        value={mode}
                        onChange={setMode}
                        options={[
                          { value: "light", label: messages.mobileMenu.light },
                          { value: "dark", label: messages.mobileMenu.dark },
                        ]}
                      />
                    </div>

                    <MobileLanguageRow onAfterSelect={() => setOpen(false)} />
                  </div>
                </div>

                {/* Group 2: More */}
                <div>
                  <h2 className={groupCls}>{messages.mobileMenu.more}</h2>
                  <div className={cardCls}>
                    <Link
                      to={getLocalizedPatternsRoute(locale)}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => preloadRouteSection("patterns", locale)}
                      onFocus={() => preloadRouteSection("patterns", locale)}
                      className={`${actionRowCls} min-[560px]:hidden`}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Layers
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.nav.patterns}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </Link>

                    <Link
                      to={getLocalizedShowcaseRoute(locale)}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => preloadRouteSection("showcase", locale)}
                      onFocus={() => preloadRouteSection("showcase", locale)}
                      className={`${actionRowCls} md:hidden`}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <LayoutGrid
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.nav.showcase}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </Link>

                    <Link
                      to={getLocalizedComparisonsRoute(locale)}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => preloadRouteSection("comparisons", locale)}
                      onFocus={() => preloadRouteSection("comparisons", locale)}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Scale
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.nav.comparisons}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </Link>

                    <Link
                      to={getLocalizedAboutRoute(locale)}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Info
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.nav.about}</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </Link>

                    <a
                      href={REPO_URL}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpen(false)}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <GitHubMark className="size-4 shrink-0 text-[var(--tone-ink-secondary)]" />
                        <span className="truncate">GitHub</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </a>

                    <a
                      href={BLOG_URL}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpen(false)}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <Globe
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-secondary)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                        <span className="truncate">{messages.nav.blog}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span
                          dir="ltr"
                          className="text-[length:calc(13px*var(--tone-font-scale,1))] font-normal text-[var(--tone-ink-muted)]"
                        >
                          chendahuang.com
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                      </span>
                    </a>
                  </div>
                </div>
              </nav>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

/* ==========================================================================
 * AppShell — One Continuous 1320px Architectural Frame (Header + Main + Footer)
 * ========================================================================== */

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, mode, toggleMode } = useGallery();
  const messages = getSiteMessages(locale);
  const isNonMac = useIsNonMac();
  const motionMode = useToneMotionMode();
  const sectionSettleTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const section = resolveSection(pathname);
  const pageBucket = resolvePageBucket(pathname);
  const home = isHomePath(pathname);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const isFirstRenderRef = React.useRef(true);

  React.useEffect(() => {
    isFirstRenderRef.current = false;
    // Warm GlobalThemeStudio silently after mount on desktop non-saveData sessions so the first
    // click on Font/Color Studio opens synchronously with its spring animation.
    if (shouldSkipSpeculativePreload()) return;
    if (window.matchMedia?.("(max-width: 63.99rem)").matches) return;
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout?: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(() => void loadGlobalThemeStudio(), { timeout: 2500 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(() => void loadGlobalThemeStudio(), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  // Scroll restoration is managed by TanStack Router (`scrollRestoration: true`),
  // preserving scroll positions on browser back/forward navigation.

  const [scrolled, setScrolled] = React.useState(false);
  const [commandMounted, setCommandMounted] = React.useState(false);
  const [commandCommitted, setCommandCommitted] = React.useState(false);
  const [commandInitialSource, setCommandInitialSource] = React.useState<"keyboard" | "pointer">(
    "pointer"
  );
  const [commandRequestSeq, setCommandRequestSeq] = React.useState(0);
  const [themeStudioMounted, setThemeStudioMounted] = React.useState(false);
  const [themeStudioCommitted, setThemeStudioCommitted] = React.useState(false);
  const [activeStudioPanel, setActiveStudioPanel] = React.useState<StudioPanelKind | null>(null);
  const [studioRequest, setStudioRequest] = React.useState<{
    kind: StudioPanelKind;
    seq: number;
  }>({ kind: "color", seq: 0 });

  const handleCommandCommitted = React.useCallback(() => setCommandCommitted(true), []);
  const handleThemeStudioCommitted = React.useCallback(() => setThemeStudioCommitted(true), []);

  // Cancel a pending lazy Command Palette / Theme Studio open if Escape is pressed before the chunk commits.
  React.useEffect(() => {
    const pendingCommand = commandMounted && !commandCommitted;
    const pendingStudio = themeStudioMounted && !themeStudioCommitted;
    if (!pendingCommand && !pendingStudio) return;
    const onPendingEscape = (e: KeyboardEvent) => {
      if (isImeComposing(e) || e.defaultPrevented) return;
      if (e.key === "Escape") {
        e.preventDefault();
        if (pendingCommand) setCommandMounted(false);
        if (pendingStudio) setThemeStudioMounted(false);
      }
    };
    window.addEventListener("keydown", onPendingEscape, true);
    return () => window.removeEventListener("keydown", onPendingEscape, true);
  }, [commandMounted, commandCommitted, themeStudioMounted, themeStudioCommitted]);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const dismissSiblingOverlaysForCommand = React.useCallback(() => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent(CLOSE_LANG_SWITCHER_EVENT));
    window.dispatchEvent(new CustomEvent(CLOSE_STUDIO_PANELS_EVENT));
  }, []);

  // Always keep sibling global overlays mutually exclusive on ⌘K / OPEN_COMMAND_EVENT,
  // and lazily mount GlobalCommandMenu on the first trigger.
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !e.defaultPrevented &&
        !isImeComposing(e) &&
        (e.metaKey || e.ctrlKey) &&
        !e.altKey &&
        e.key.toLowerCase() === "k"
      ) {
        dismissSiblingOverlaysForCommand();
        if (!commandMounted) {
          e.preventDefault();
          e.stopPropagation();
          setCommandInitialSource("keyboard");
          setCommandRequestSeq((s) => s + 1);
          setCommandMounted(true);
        }
      }
    };
    const onOpenEvent = () => {
      dismissSiblingOverlaysForCommand();
      if (!commandMounted) {
        setCommandInitialSource("pointer");
        setCommandRequestSeq((s) => s + 1);
        setCommandMounted(true);
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    };
  }, [commandMounted, dismissSiblingOverlaysForCommand]);

  // Lazily mount GlobalThemeStudio only when first triggered via ⌘⇧, / Ctrl+Shift+, or custom event.
  React.useEffect(() => {
    if (themeStudioMounted) return;
    const closeLangSwitcher = () => {
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(CLOSE_LANG_SWITCHER_EVENT));
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        !e.defaultPrevented &&
        !isImeComposing(e) &&
        (e.metaKey || e.ctrlKey) &&
        !e.altKey &&
        e.shiftKey &&
        (e.key === "," || e.code === "Comma")
      ) {
        e.preventDefault();
        closeLangSwitcher();
        setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
        setThemeStudioMounted(true);
      }
    };
    const onOpenColorEvent = () => {
      closeLangSwitcher();
      setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
      setThemeStudioMounted(true);
    };
    const onOpenFontEvent = () => {
      closeLangSwitcher();
      preloadFontPresetStylesheets();
      setStudioRequest((prev) => ({ kind: "font", seq: prev.seq + 1 }));
      setThemeStudioMounted(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, onOpenColorEvent);
    window.addEventListener(OPEN_FONT_STUDIO_EVENT, onOpenFontEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, onOpenColorEvent);
      window.removeEventListener(OPEN_FONT_STUDIO_EVENT, onOpenFontEvent);
    };
  }, [themeStudioMounted]);

  const handleOpenCommand = React.useCallback(() => {
    dismissSiblingOverlaysForCommand();
    setCommandInitialSource("pointer");
    setCommandRequestSeq((s) => s + 1);
    setCommandMounted(true);
  }, [dismissSiblingOverlaysForCommand]);

  const handleOpenThemeStudio = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CLOSE_LANG_SWITCHER_EVENT));
    }
    setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
    setThemeStudioMounted(true);
  }, []);

  const solidHeader = scrolled || !home;
  const footLink =
    "tone-focus tone-touch-target inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--tone-radius-sm)] px-1 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] md:min-h-0 md:min-w-0 md:justify-start md:px-0";

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--tone-bg)] font-sans text-[var(--tone-ink)]">
      {/* Sticky Header — Crisp solid surface + 1px bottom hairline rail on scroll (zero muddy fade haze) */}
      <header className="tone-vt-persist-header tone-no-print tone-pt-safe tone-px-safe sticky top-0 z-[var(--tone-z-header)] w-full">
        <div
          aria-hidden="true"
          className={`site-header-backdrop pointer-events-none absolute inset-0 -z-10 border-0 border-b border-[var(--tone-rail)] shadow-none transition-opacity duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] ${
            solidHeader ? "tone-glass-bar opacity-100" : "opacity-0"
          }`}
        />
        <div className={`${column} flex h-16 items-center gap-1.5 px-2.5 sm:gap-4 sm:px-6`}>
          {/* Left: Architectural Mark (+ Wordmark on md+) */}
          <div className="flex shrink-0 items-center">
            <PlainLink
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="tone-focus tone-touch-target flex min-h-9 min-w-9 items-center justify-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80 sm:min-w-0 sm:justify-start"
            >
              <ToneNoteMark size={24} />
              <span className="hidden sm:inline-flex">
                <ToneNoteWordmark />
              </span>
            </PlainLink>
          </div>

          {/* Center: Primary Navigation (Home · Components · Patterns · System · AI · Showcase) */}
          <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden xl:absolute xl:inset-y-0 xl:left-1/2 xl:w-max xl:flex-none xl:-translate-x-1/2 xl:items-stretch xl:overflow-visible">
            <HeaderDock section={section} />
          </div>

          {/* End: Desktop Utilities (Folded into MobileMenu on < lg so tablet 768-1023px stays 100% collision-free) */}
          <div className="flex shrink-0 items-center gap-0.5 lg:ms-auto lg:gap-3">
            <div className="hidden lg:flex lg:items-center lg:gap-3">
              <button
                type="button"
                onClick={handleOpenCommand}
                onPointerEnter={() => void loadGlobalCommandMenu()}
                onFocus={() => void loadGlobalCommandMenu()}
                aria-label={formatPlatformShortcut(messages.header.searchAria, isNonMac)}
                title={formatPlatformShortcut(messages.header.searchTitle, isNonMac)}
                className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Search className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              </button>

              <button
                type="button"
                data-theme-studio-trigger=""
                data-open={activeStudioPanel !== null ? "true" : "false"}
                aria-haspopup="dialog"
                aria-expanded={activeStudioPanel !== null}
                onClick={handleOpenThemeStudio}
                onPointerEnter={() => void loadGlobalThemeStudio()}
                onFocus={() => void loadGlobalThemeStudio()}
                aria-label={formatPlatformShortcut(messages.header.themeAria, isNonMac)}
                title={formatPlatformShortcut(
                  `${messages.header.themeTitlePrefix} · ${messages.header.themePalettesSuffix(TONE_ALL_ACCENT_PRESETS.length)}`,
                  isNonMac
                )}
                className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)]"
              >
                <Palette className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              </button>

              <button
                ref={themeBtnRef}
                type="button"
                onClick={() => toggleMode(themeBtnRef.current)}
                aria-label={
                  mode === "dark" ? messages.header.switchToLight : messages.header.switchToDark
                }
                title={
                  mode === "dark" ? messages.header.switchToLight : messages.header.switchToDark
                }
                className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <span aria-hidden="true" className="icon-swap" data-spin="true">
                  <Sun
                    className="size-4"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={mode === "dark"}
                  />
                  <Moon
                    className="size-4"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={mode !== "dark"}
                  />
                </span>
              </button>

              <HeaderLanguageSwitcher />

              <span
                aria-hidden="true"
                className="mx-0.5 h-4 w-px shrink-0 bg-[var(--tone-border)]"
              />

              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="tone-touch-target tone-focus tone-pressable tone-press-icon hidden size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] lg:inline-flex"
              >
                <GitHubMark />
              </a>
            </div>

            <MobileMenu
              onOpenCommand={handleOpenCommand}
              onOpenThemeStudio={handleOpenThemeStudio}
            />
          </div>
        </div>
      </header>

      {/* Main Content — Calm GPU opacity settle on top-level section change (zero bounding-box warp or sidebar flicker) */}
      <div id="content" className="flex flex-1 flex-col">
        <LocaleFallbackNotice visible={!hasFullPageLocalization(locale, pageBucket)} />
        <motion.div
          key={pageBucket}
          initial={isFirstRenderRef.current || motionMode !== "normal" ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={motionMode === "normal" ? sectionSettleTransition : TONE_INSTANT_TRANSITION}
          className="flex flex-1 flex-col"
        >
          {children}
        </motion.div>
      </div>

      {/* Swiss Minimalist Two-Tier Footer */}
      <footer className="tone-no-print tone-px-safe tone-pb-safe mt-auto w-full border-t border-[var(--tone-border-subtle)]">
        <div
          className={`${column} flex flex-col gap-6 px-5 py-8 sm:px-10 md:flex-row md:items-center md:justify-between`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
            <PlainLink
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="tone-focus tone-touch-target inline-flex min-h-9 w-fit items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] md:min-h-0"
            >
              <ToneNoteMark size={24} />
              <ToneNoteWordmark />
            </PlainLink>

            <nav
              aria-label={messages.nav.footerAria}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 md:gap-x-5 md:gap-y-2.5"
            >
              <PlainLink
                to={getLocalizedComponentsRoute(locale)}
                onMouseEnter={() => preloadRouteSection("components", locale)}
                onFocus={() => preloadRouteSection("components", locale)}
                className={footLink}
              >
                {messages.nav.components}
              </PlainLink>
              <PlainLink
                to={getLocalizedPatternsRoute(locale)}
                onMouseEnter={() => preloadRouteSection("patterns", locale)}
                onFocus={() => preloadRouteSection("patterns", locale)}
                className={footLink}
              >
                {messages.nav.patterns}
              </PlainLink>
              <PlainLink
                to={getLocalizedSystemRoute(locale)}
                onMouseEnter={() => preloadRouteSection("system", locale)}
                onFocus={() => preloadRouteSection("system", locale)}
                className={footLink}
              >
                {messages.nav.system}
              </PlainLink>
              <PlainLink
                to={getLocalizedAiRoute(locale)}
                onMouseEnter={() => preloadRouteSection("ai", locale)}
                onFocus={() => preloadRouteSection("ai", locale)}
                className={footLink}
              >
                {messages.nav.ai}
              </PlainLink>
              <PlainLink
                to={getLocalizedShowcaseRoute(locale)}
                onMouseEnter={() => preloadRouteSection("showcase", locale)}
                onFocus={() => preloadRouteSection("showcase", locale)}
                className={footLink}
              >
                {messages.nav.showcase}
              </PlainLink>
              <PlainLink
                to={getLocalizedComparisonsRoute(locale)}
                onMouseEnter={() => preloadRouteSection("comparisons", locale)}
                onFocus={() => preloadRouteSection("comparisons", locale)}
                className={footLink}
              >
                {messages.nav.comparisons}
              </PlainLink>
              <PlainLink to={getLocalizedAboutRoute(locale)} className={footLink}>
                {messages.nav.about}
              </PlainLink>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className={footLink}>
                GitHub
              </a>
              <a href="/packs/tone/SKILL.md" target="_blank" rel="noreferrer" className={footLink}>
                SKILL.md
              </a>
              <a href="/r/tone/llms.txt" target="_blank" rel="noreferrer" className={footLink}>
                llms.txt
              </a>
            </nav>
          </div>

          <div className="shrink-0">
            <FooterLanguageSwitcher />
          </div>
        </div>

        <div className="border-t border-[var(--tone-border-subtle)]">
          <div
            className={`${column} flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] sm:px-10`}
          >
            <p>
              {TONE_BRAND_HOUSE.systemName} · {TONE_BRAND_HOUSE.license}
            </p>
            <a
              href={BLOG_URL}
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-touch-target inline-flex min-h-9 items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] md:min-h-0"
            >
              <span dir="ltr">chendahuang.com</span>
              <ArrowUpRight
                aria-hidden="true"
                className="tone-rtl-flip size-3.5 shrink-0"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>
          </div>
        </div>
      </footer>

      {commandMounted ? (
        <React.Suspense fallback={null}>
          <SyncFirstGlobalCommandMenu
            defaultOpen
            initialTriggerSource={commandInitialSource}
            openRequestSeq={commandRequestSeq}
          />
          <SuspenseCommitSentinel onCommit={handleCommandCommitted} />
        </React.Suspense>
      ) : null}

      {themeStudioMounted ? (
        <React.Suspense fallback={null}>
          <SyncFirstGlobalThemeStudio
            defaultOpen
            initialPanel={studioRequest.kind}
            panelRequest={studioRequest}
            onActivePanelChange={setActiveStudioPanel}
          />
          <SuspenseCommitSentinel onCommit={handleThemeStudioCommitted} />
        </React.Suspense>
      ) : null}
    </div>
  );
}
