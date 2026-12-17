import {
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useDialogA11y,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  resolveToneFontPreset,
  TONE_ALL_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  type Locale,
} from "@tonenote/core";
import {
  ArrowUpRight,
  ChevronRight,
  Globe,
  Info,
  Menu,
  Moon,
  Scale,
  Search,
  Sun,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  CLOSE_LANG_SWITCHER_EVENT,
  FooterLanguageSwitcher,
  HeaderLanguageSwitcher,
  LocaleFallbackNotice,
  MobileLanguageRow,
} from "@/components/language-switcher";
import { column } from "@/components/site/frame";
import { PlainLink } from "@/components/site/plain-link";
import { ToneNoteMark, ToneNoteWordmark } from "@/components/tonenote-logo";
import {
  getSiteMessages,
  hasFullPageLocalization,
  isChineseLocale,
  type SitePageBucket,
} from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComparisonsRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcaseRoute,
  getLocalizedSkillRoute,
  getLocalizedSystemRoute,
  normalizePathname,
} from "@/lib/locale-url";
import {
  OPEN_COMMAND_EVENT,
  OPEN_FONT_STUDIO_EVENT,
  OPEN_THEME_STUDIO_EVENT,
} from "@/lib/studio-events";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { preloadRouteSection, shouldSkipSpeculativePreload } from "@/routes/route-loaders";
import {
  DEFAULT_TONE_THEME_CONFIG,
  preloadFontPresetStylesheets,
  useGallery,
} from "@/state/gallery-store";

const REPO_URL = "https://github.com/realchendahuang/tonenote";
const BLOG_URL = "https://chendahuang.com";

type SectionId = "home" | "components" | "system" | "skill" | "ai" | "showcase" | null;
type PageBucket = SitePageBucket;

function resolveSection(pathname: string): SectionId {
  const stripped = normalizePathname(pathname);
  if (stripped === "/") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/skill") return "skill";
  if (stripped === "/ai") return "ai";
  if (stripped === "/showcase") return "showcase";
  return null;
}

function resolvePageBucket(pathname: string): PageBucket {
  const stripped = normalizePathname(pathname);
  if (stripped === "/") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/ai") return "ai";
  if (stripped === "/skill") return "skill";
  if (stripped === "/showcase") return "showcase";
  if (stripped === "/comparisons") return "comparisons";
  if (stripped === "/about") return "about";
  return "other";
}

function isHomePath(pathname: string): boolean {
  return normalizePathname(pathname) === "/";
}

const loadGlobalCommandMenu = () => import("@/components/global-command-menu");
let resolvedGlobalThemeStudio: React.ComponentType<{
  defaultOpen?: boolean;
  initialPanel?: "color" | "font";
  panelRequest?: { kind: "color" | "font"; seq: number };
  onActivePanelChange?: (panel: "color" | "font" | null) => void;
}> | null = null;
const loadGlobalThemeStudio = () =>
  import("@/components/global-theme-studio").then((m) => {
    resolvedGlobalThemeStudio = m.GlobalThemeStudio;
    return m;
  });

const GlobalCommandMenu = React.lazy(() =>
  loadGlobalCommandMenu().then((m) => ({ default: m.GlobalCommandMenu }))
);
const LazyGlobalThemeStudio = React.lazy(() =>
  loadGlobalThemeStudio().then((m) => ({ default: m.GlobalThemeStudio }))
);

function SyncFirstGlobalThemeStudio(props: {
  defaultOpen?: boolean;
  initialPanel?: "color" | "font";
  panelRequest?: { kind: "color" | "font"; seq: number };
  onActivePanelChange?: (panel: "color" | "font" | null) => void;
}) {
  if (resolvedGlobalThemeStudio) {
    const SyncStudio = resolvedGlobalThemeStudio;
    return <SyncStudio {...props} />;
  }
  return <LazyGlobalThemeStudio {...props} />;
}

function FontStudioIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M1.45 12.75 L4.65 3.25 L7.85 12.75" />
      <path d="M2.65 9.75 H6.65" />
      <path d="M10.45 7.35 C10.9 6.65 11.65 6.25 12.55 6.25 C13.78 6.25 14.55 7 14.55 8.25 V12.75" />
      <path d="M14.55 9.6 H12.2 C10.88 9.6 10.05 10.25 10.05 11.2 C10.05 12.18 10.88 12.8 12.05 12.8 C13.18 12.8 14.08 12.2 14.55 11.35" />
    </svg>
  );
}

function ColorStudioIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`transition-transform duration-[var(--tone-dur-micro)] group-hover:scale-105 ${className}`}
    >
      <path
        d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"
        stroke="currentColor"
        strokeWidth={1.5}
        vectorEffect="non-scaling-stroke"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="8.2" r="1.25" fill="currentColor" opacity="0.72" />
      <circle cx="7.2" cy="13.2" r="1.25" fill="currentColor" opacity="0.72" />
      <circle cx="15.3" cy="9.2" r="2.35" style={{ fill: "var(--tone-accent)" }} />
    </svg>
  );
}

function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/* ==========================================================================
 * Header Dock — Airy Liquid Droplet Glass 3-Page Navigation (Home · Components · System)
 * ========================================================================== */

const NAV_ITEMS: ReadonlyArray<{
  id: Exclude<SectionId, null>;
  to: (locale: Locale) => string;
}> = [
  { id: "home", to: getLocalizedHomeRoute },
  { id: "components", to: getLocalizedComponentsRoute },
  { id: "system", to: getLocalizedSystemRoute },
  { id: "skill", to: getLocalizedSkillRoute },
  { id: "ai", to: getLocalizedAiRoute },
  { id: "showcase", to: getLocalizedShowcaseRoute },
];

function dockTriggerCls(active: boolean): string {
  return `tone-focus relative z-10 inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-pill)] px-1.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none min-[430px]:px-2.5 min-[430px]:text-[13px] sm:px-3.5 md:h-9 md:px-4 md:text-[length:var(--tone-text-caption)] ${
    active
      ? "text-[var(--tone-ink)]"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
  }`;
}

function HeaderDock({ section }: { section: SectionId }) {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();
  const navRef = React.useRef<HTMLElement | null>(null);
  const listRef = React.useRef<HTMLUListElement | null>(null);
  const activeLinkRef = React.useRef<HTMLAnchorElement | null>(null);
  const prevSectionRef = React.useRef<SectionId>(section);
  const glideTimerRef = React.useRef<number | null>(null);
  const [hoveredId, setHoveredId] = React.useState<SectionId>(null);
  const [gliding, setGliding] = React.useState(false);

  React.useEffect(() => {
    if (prevSectionRef.current !== section) {
      prevSectionRef.current = section;
      if (!reduced && section !== null) {
        setGliding(true);
        if (glideTimerRef.current !== null) window.clearTimeout(glideTimerRef.current);
        glideTimerRef.current = window.setTimeout(() => {
          glideTimerRef.current = null;
          setGliding(false);
        }, 220);
      }
    }
  }, [reduced, section]);

  React.useEffect(() => {
    return () => {
      if (glideTimerRef.current !== null) window.clearTimeout(glideTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    const nav = navRef.current;
    const link = activeLinkRef.current;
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

  const updateGlint = React.useCallback(
    (clientX: number, clientY: number) => {
      if (reduced) return;
      const pill = listRef.current?.querySelector<HTMLElement>("[data-tone-glass-highlight]");
      if (!pill) return;
      const rect = pill.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = Math.max(-20, Math.min(120, ((clientX - rect.left) / rect.width) * 100));
      const y = Math.max(-20, Math.min(120, ((clientY - rect.top) / rect.height) * 100));
      pill.style.setProperty("--tone-glint-x", `${x.toFixed(1)}%`);
      pill.style.setProperty("--tone-glint-y", `${y.toFixed(1)}%`);
      pill.style.setProperty("--tone-glint-o", "0.75");
    },
    [reduced]
  );

  const clearGlint = React.useCallback(() => {
    const pill = listRef.current?.querySelector<HTMLElement>("[data-tone-glass-highlight]");
    if (pill) pill.style.setProperty("--tone-glint-o", "0");
  }, []);

  return (
    <LayoutGroup id={`header-dock-${groupId}`}>
      <nav
        ref={navRef}
        aria-label={messages.nav.primaryAria}
        className="tone-no-scrollbar flex h-full max-w-full min-w-0 items-center overflow-x-auto overscroll-x-contain lg:overflow-visible"
      >
        <ul
          ref={listRef}
          data-tone-glass-host=""
          data-tone-glass-gliding={!reduced && gliding ? "true" : undefined}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") updateGlint(e.clientX, e.clientY);
          }}
          onPointerLeave={() => {
            setHoveredId(null);
            clearGlint();
          }}
          className="relative isolate flex w-max shrink-0 items-center gap-0.5 bg-transparent px-0.5 py-0.5 sm:gap-1 lg:px-0"
        >
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            const hovered = hoveredId === item.id && !active;
            const label = messages.nav[item.id];
            return (
              <li key={item.id} className="flex shrink-0 items-center">
                <Link
                  ref={active ? activeLinkRef : undefined}
                  to={item.to(locale)}
                  activeOptions={item.id === "home" ? { exact: true } : undefined}
                  data-nav-section={item.id}
                  aria-current={active ? "page" : undefined}
                  onPointerEnter={() => {
                    setHoveredId(item.id);
                    preloadRouteSection(item.id);
                  }}
                  onFocus={() => preloadRouteSection(item.id)}
                  className={dockTriggerCls(active)}
                >
                  {hovered ? (
                    <motion.span
                      layoutId="header-dock-hover"
                      layoutDependency={hoveredId}
                      transition={pillTransition}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)]"
                    />
                  ) : null}
                  {active ? (
                    <motion.span
                      layoutId="header-dock-underline"
                      transition={pillTransition}
                      animate={
                        !reduced && gliding
                          ? { scaleX: 1.06, scaleY: 1.12 }
                          : { scaleX: 1, scaleY: 1 }
                      }
                      data-nav-underline=""
                      data-glass-highlight=""
                      data-tone-glass-highlight=""
                      data-gliding={!reduced && gliding ? "true" : undefined}
                      aria-hidden="true"
                      className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                    />
                  ) : null}
                  <span className="relative z-10">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </LayoutGroup>
  );
}

/* ==========================================================================
 * Mobile Menu — Full-Screen Architectural Sheet for Folded Utilities & Links
 * ========================================================================== */

function MobileMenu({
  onOpenCommand,
  onOpenFontStudio,
  onOpenThemeStudio,
}: {
  onOpenCommand: () => void;
  onOpenFontStudio: () => void;
  onOpenThemeStudio: () => void;
}) {
  const { locale, mode, setMode, themeConfig } = useGallery();
  const isZh = isChineseLocale(locale);
  const messages = getSiteMessages(locale);
  const activeFontPreset = resolveToneFontPreset(themeConfig.font);
  const motionMode = useToneMotionMode();
  const [open, setOpen] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  const { zIndex: mobileMenuZIndex } = useDialogA11y(open, panelRef, closeMenu, {
    lockScroll: true,
    restoreFocus: true,
    closeOnEscape: true,
  });

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const cardCls =
    "divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-card)] ring-1 ring-[var(--tone-border)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]";
  const actionRowCls =
    "tone-focus flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-4 text-left text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-stage)]";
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
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={messages.header.openMenu}
        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] lg:hidden"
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
              <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
                <PlainLink
                  to={getLocalizedHomeRoute(locale)}
                  onClick={() => setOpen(false)}
                  className="tone-focus flex items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)]"
                >
                  <ToneNoteMark size={24} />
                  <ToneNoteWordmark />
                </PlainLink>
                <div className="ms-auto flex items-center">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={messages.header.closeMenu}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
                  <p className={groupCls}>{messages.mobileMenu.toolsAndAppearance}</p>
                  <div className={cardCls}>
                    <button
                      type="button"
                      onClick={() => {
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
                      onClick={() => {
                        setOpen(false);
                        onOpenThemeStudio();
                      }}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <ColorStudioIcon className="size-4 shrink-0 text-[var(--tone-ink-secondary)]" />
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

                    <button
                      type="button"
                      data-font-studio-trigger=""
                      onClick={() => {
                        setOpen(false);
                        onOpenFontStudio();
                      }}
                      className={actionRowCls}
                    >
                      <span className="inline-flex min-w-0 items-center gap-3">
                        <FontStudioIcon className="size-4 shrink-0 text-[var(--tone-ink-secondary)]" />
                        <span className="truncate">{messages.header.fontTitlePrefix}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-2">
                        <span className="text-[13px] font-normal text-[var(--tone-ink-muted)]">
                          {isZh ? activeFontPreset.labelZh : activeFontPreset.labelEn}
                        </span>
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
                  <p className={groupCls}>{messages.mobileMenu.more}</p>
                  <div className={cardCls}>
                    <Link
                      to={getLocalizedComparisonsRoute(locale)}
                      activeOptions={{ exact: true }}
                      onClick={() => setOpen(false)}
                      onMouseEnter={() => preloadRouteSection("comparisons")}
                      onFocus={() => preloadRouteSection("comparisons")}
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
                        className="size-4 shrink-0 text-[var(--tone-ink-faint)]"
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
                        <span className="text-[13px] font-normal text-[var(--tone-ink-muted)]">
                          chendahuang.com
                        </span>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 shrink-0 text-[var(--tone-ink-faint)]"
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
  const { locale, mode, toggleMode, themeConfig } = useGallery();
  const isZh = isChineseLocale(locale);
  const messages = getSiteMessages(locale);
  const activeFontPreset = resolveToneFontPreset(themeConfig.font);
  const isFontCustomized = themeConfig.font !== DEFAULT_TONE_THEME_CONFIG.font;
  const motionMode = useToneMotionMode();
  const sectionSettleTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.control,
    ease: TONE_EASE_OUT,
  });
  const { pathname, hash } = useRouterState({
    select: (state) => ({ pathname: state.location.pathname, hash: state.location.hash }),
  });
  const strippedPath = normalizePathname(pathname);
  const section = resolveSection(pathname);
  const pageBucket = resolvePageBucket(pathname);
  const home = isHomePath(pathname);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const isFirstRenderRef = React.useRef(true);
  const prevStrippedPathRef = React.useRef(strippedPath);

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
      const idleId = win.requestIdleCallback(() => void loadGlobalThemeStudio(), { timeout: 200 });
      return () => win.cancelIdleCallback?.(idleId);
    }
    const timer = window.setTimeout(() => void loadGlobalThemeStudio(), 50);
    return () => window.clearTimeout(timer);
  }, []);

  // Reset scroll synchronously before paint on real route switches (preserve scroll on EN <-> 中文 switches and hash jumps).
  useIsomorphicLayoutEffect(() => {
    if (prevStrippedPathRef.current === strippedPath) return;
    prevStrippedPathRef.current = strippedPath;
    if (!hash && typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [strippedPath, hash]);

  const [scrolled, setScrolled] = React.useState(false);
  const [commandMounted, setCommandMounted] = React.useState(false);
  const [commandInitialSource, setCommandInitialSource] = React.useState<"keyboard" | "pointer">(
    "pointer"
  );
  const [commandRequestSeq, setCommandRequestSeq] = React.useState(0);
  const [themeStudioMounted, setThemeStudioMounted] = React.useState(false);
  const [activeStudioPanel, setActiveStudioPanel] = React.useState<"color" | "font" | null>(null);
  const [studioRequest, setStudioRequest] = React.useState<{
    kind: "color" | "font";
    seq: number;
  }>({ kind: "color", seq: 0 });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lazily mount GlobalCommandMenu only when first triggered via ⌘K or custom event.
  React.useEffect(() => {
    if (commandMounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !e.isComposing) {
        e.preventDefault();
        setCommandInitialSource("keyboard");
        setCommandRequestSeq((s) => s + 1);
        setCommandMounted(true);
      }
    };
    const onOpenEvent = () => {
      setCommandInitialSource("pointer");
      setCommandRequestSeq((s) => s + 1);
      setCommandMounted(true);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_COMMAND_EVENT, onOpenEvent);
    };
  }, [commandMounted]);

  // Lazily mount GlobalThemeStudio only when first triggered via ⌘⇧T or custom event.
  React.useEffect(() => {
    if (themeStudioMounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t" && !e.isComposing) {
        e.preventDefault();
        setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
        setThemeStudioMounted(true);
      }
    };
    const onOpenColorEvent = () => {
      setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
      setThemeStudioMounted(true);
    };
    const onOpenFontEvent = () => {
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
    setCommandInitialSource("pointer");
    setCommandRequestSeq((s) => s + 1);
    setCommandMounted(true);
  }, []);

  const handleOpenThemeStudio = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CLOSE_LANG_SWITCHER_EVENT));
    }
    setStudioRequest((prev) => ({ kind: "color", seq: prev.seq + 1 }));
    setThemeStudioMounted(true);
  }, []);

  const handleOpenFontStudio = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent(CLOSE_LANG_SWITCHER_EVENT));
    }
    preloadFontPresetStylesheets();
    setStudioRequest((prev) => ({ kind: "font", seq: prev.seq + 1 }));
    setThemeStudioMounted(true);
  }, []);

  const solidHeader = scrolled || !home;
  const footLink =
    "tone-focus rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]";

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--tone-bg)] font-sans text-[var(--tone-ink)]">
      {/* Sticky Header — Borderless at scroll top on homepage, glass backdrop fades in on scroll */}
      <header
        className={`tone-vt-persist-header tone-no-print tone-pt-safe tone-px-safe sticky top-0 z-[var(--tone-z-header)] w-full ${
          solidHeader ? "border-b border-[var(--tone-border-subtle)]" : ""
        }`}
      >
        {/* Independent -z-10 Tone Glass Bar backdrop (auto-degrades under reduced-transparency / high-contrast / forced-colors) */}
        <div
          aria-hidden="true"
          className={`site-header-backdrop absolute inset-0 -z-10 border-0 shadow-none transition-opacity duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] ${
            solidHeader ? "tone-glass-bar opacity-100" : "opacity-0"
          }`}
        />
        <div className={`${column} flex h-16 items-center gap-2 px-3 sm:gap-4 sm:px-6`}>
          {/* Left: Architectural Mark (+ Wordmark on md+) */}
          <div className="flex shrink-0 items-center">
            <PlainLink
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="tone-focus flex items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
            >
              <ToneNoteMark size={24} />
              <span className="hidden sm:inline-flex">
                <ToneNoteWordmark />
              </span>
            </PlainLink>
          </div>

          {/* Center: Always-Visible Primary Navigation (Home · Components · System · Skill · AI · Showcase) */}
          <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden lg:absolute lg:inset-y-0 lg:left-1/2 lg:w-max lg:flex-none lg:-translate-x-1/2 lg:items-stretch lg:overflow-visible">
            <HeaderDock section={section} />
          </div>

          {/* End: Desktop Utilities (Folded into MobileMenu on < lg so tablet 768-1023px stays 100% collision-free) */}
          <div className="flex shrink-0 items-center gap-0.5 lg:ms-auto lg:gap-1.5">
            <div className="hidden lg:flex lg:items-center lg:gap-1.5">
              <button
                type="button"
                onClick={handleOpenCommand}
                onPointerEnter={() => void loadGlobalCommandMenu()}
                onFocus={() => void loadGlobalCommandMenu()}
                aria-label={messages.header.searchAria}
                title={messages.header.searchTitle}
                className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Search className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              </button>

              <button
                type="button"
                data-font-studio-trigger=""
                data-open={activeStudioPanel === "font" ? "true" : "false"}
                aria-haspopup="dialog"
                aria-expanded={activeStudioPanel === "font"}
                onClick={handleOpenFontStudio}
                onPointerEnter={() => void loadGlobalThemeStudio()}
                onFocus={() => void loadGlobalThemeStudio()}
                aria-label={messages.header.fontAria}
                title={`${messages.header.fontTitlePrefix} · ${isZh ? activeFontPreset.labelZh : activeFontPreset.labelEn}`}
                className={`tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)] ${
                  isFontCustomized ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]"
                }`}
              >
                <FontStudioIcon />
              </button>

              <button
                type="button"
                data-theme-studio-trigger=""
                data-open={activeStudioPanel === "color" ? "true" : "false"}
                aria-haspopup="dialog"
                aria-expanded={activeStudioPanel === "color"}
                onClick={handleOpenThemeStudio}
                onPointerEnter={() => void loadGlobalThemeStudio()}
                onFocus={() => void loadGlobalThemeStudio()}
                aria-label={messages.header.themeAria}
                title={`${messages.header.themeTitlePrefix} · ${messages.header.themePalettesSuffix(TONE_ALL_ACCENT_PRESETS.length)}`}
                className="group tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)]"
              >
                <ColorStudioIcon />
              </button>

              <HeaderLanguageSwitcher />

              <button
                ref={themeBtnRef}
                type="button"
                onClick={() => toggleMode(themeBtnRef.current)}
                aria-label={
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

              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="tone-focus tone-pressable hidden size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] lg:inline-flex"
              >
                <GitHubMark />
              </a>
            </div>

            <MobileMenu
              onOpenCommand={handleOpenCommand}
              onOpenFontStudio={handleOpenFontStudio}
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
          initial={isFirstRenderRef.current || motionMode === "instant" ? false : { opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={sectionSettleTransition}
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
              className="tone-focus inline-flex w-fit items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)]"
            >
              <ToneNoteMark size={24} />
              <ToneNoteWordmark />
            </PlainLink>

            <nav
              aria-label={messages.nav.footerAria}
              className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
            >
              <PlainLink to={getLocalizedComponentsRoute(locale)} className={footLink}>
                {messages.nav.components}
              </PlainLink>
              <PlainLink to={getLocalizedSystemRoute(locale)} className={footLink}>
                {messages.nav.system}
              </PlainLink>
              <PlainLink to={getLocalizedAiRoute(locale)} className={footLink}>
                {messages.nav.ai}
              </PlainLink>
              <PlainLink
                to={getLocalizedSkillRoute(locale)}
                onMouseEnter={() => preloadRouteSection("skill")}
                onFocus={() => preloadRouteSection("skill")}
                className={footLink}
              >
                {messages.nav.skill}
              </PlainLink>
              <PlainLink
                to={getLocalizedShowcaseRoute(locale)}
                onMouseEnter={() => preloadRouteSection("showcase")}
                onFocus={() => preloadRouteSection("showcase")}
                className={footLink}
              >
                {messages.nav.showcase}
              </PlainLink>
              <PlainLink
                to={getLocalizedComparisonsRoute(locale)}
                onMouseEnter={() => preloadRouteSection("comparisons")}
                onFocus={() => preloadRouteSection("comparisons")}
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
              <a href="/packs/tone/SKILL.md" className={footLink}>
                SKILL.md
              </a>
              <a href="/r/tone/llms.txt" className={footLink}>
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
              className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <span>chendahuang.com</span>
              <ArrowUpRight
                aria-hidden="true"
                className="size-3.5 shrink-0"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </a>
          </div>
        </div>
      </footer>

      {commandMounted ? (
        <React.Suspense fallback={null}>
          <GlobalCommandMenu
            defaultOpen
            initialTriggerSource={commandInitialSource}
            openRequestSeq={commandRequestSeq}
          />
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
        </React.Suspense>
      ) : null}
    </div>
  );
}
