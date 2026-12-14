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
import { resolveToneFontPreset, TONE_ALL_ACCENT_PRESETS, TONE_BRAND_HOUSE } from "@tonenote/core";
import { Menu, Moon, Search, Sun, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { ToneNoteMark, ToneNoteWordmark } from "@/components/tonenote-logo";
import {
  getLocalizedAboutRoute,
  getLocalizedAiRoute,
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedSystemRoute,
  stripLocalePrefix,
} from "@/lib/locale-url";
import { preloadRouteSection, schedulePrimaryRoutePreload } from "@/routes/route-loaders";
import {
  DEFAULT_TONE_THEME_CONFIG,
  preloadFontPresetStylesheets,
  useGallery,
} from "@/state/gallery-store";

const REPO_URL = "https://github.com/realchendahuang/tonenote";

type SectionId = "home" | "components" | "system" | "ai" | null;
type PageBucket = "home" | "components" | "system" | "ai" | "about" | "other";

function resolveSection(pathname: string): SectionId {
  const stripped = stripLocalePrefix(pathname);
  if (stripped === "/" || stripped === "") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/ai") return "ai";
  return null;
}

function resolvePageBucket(pathname: string): PageBucket {
  const stripped = stripLocalePrefix(pathname);
  if (stripped === "/" || stripped === "") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  if (stripped === "/ai") return "ai";
  if (stripped === "/about") return "about";
  return "other";
}

function isHomePath(pathname: string): boolean {
  const stripped = stripLocalePrefix(pathname);
  return stripped === "/" || stripped === "";
}

const OPEN_COMMAND_EVENT = "tonenote:open-command";
const OPEN_THEME_STUDIO_EVENT = "tonenote:open-theme-studio";
const OPEN_FONT_STUDIO_EVENT = "tonenote:open-font-studio";

const loadGlobalCommandMenu = () => import("@/components/global-command-menu");
const loadGlobalThemeStudio = () => import("@/components/global-theme-studio");

const GlobalCommandMenu = React.lazy(() =>
  loadGlobalCommandMenu().then((m) => ({ default: m.GlobalCommandMenu }))
);
const GlobalThemeStudio = React.lazy(() =>
  loadGlobalThemeStudio().then((m) => ({ default: m.GlobalThemeStudio }))
);

function dispatchOpenCommand() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COMMAND_EVENT));
  }
}

function dispatchOpenThemeStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_THEME_STUDIO_EVENT));
  }
}

function dispatchOpenFontStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_FONT_STUDIO_EVENT));
  }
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
  labelEn: string;
  labelZh: string;
  to: (locale: "en" | "zh") => string;
}> = [
  { id: "home", labelEn: "Home", labelZh: "首页", to: getLocalizedHomeRoute },
  {
    id: "components",
    labelEn: "Components",
    labelZh: "组件",
    to: getLocalizedComponentsRoute,
  },
  { id: "system", labelEn: "System", labelZh: "系统", to: getLocalizedSystemRoute },
  { id: "ai", labelEn: "AI", labelZh: "AI", to: getLocalizedAiRoute },
];

function dockTriggerCls(active: boolean): string {
  return `tone-focus relative z-10 inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-pill)] px-4 text-[length:var(--tone-text-caption)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none ${
    active
      ? "text-[var(--tone-ink)]"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
  }`;
}

function HeaderDock({ section }: { section: SectionId }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();
  const listRef = React.useRef<HTMLUListElement | null>(null);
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
      <nav aria-label={isZh ? "主导航" : "Primary navigation"} className="flex h-full items-center">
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
          className="relative isolate flex items-center gap-1 bg-transparent py-0.5"
        >
          {NAV_ITEMS.map((item) => {
            const active = section === item.id;
            const hovered = hoveredId === item.id && !active;
            const label = isZh ? item.labelZh : item.labelEn;
            return (
              <li key={item.id} className="flex items-center">
                <Link
                  to={item.to(locale)}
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

function HeaderLangSwitch() {
  const { locale, setLocale } = useGallery();
  const isZh = locale === "zh";

  return (
    <>
      {/* Desktop / Tablet: Airy Liquid Droplet EN / 中文 capsule switcher */}
      <ToneSegmentedControl<"en" | "zh">
        ariaLabel={isZh ? "语言切换" : "Language"}
        size="sm"
        value={locale}
        onChange={setLocale}
        className="hidden sm:inline-flex"
        options={[
          { value: "en", label: <span lang="en">EN</span> },
          { value: "zh", label: <span lang="zh-CN">中文</span> },
        ]}
      />

      {/* Mobile: Compact 1-tap toggle directly in top header */}
      <button
        type="button"
        onClick={() => setLocale(isZh ? "en" : "zh")}
        aria-label={isZh ? "Switch to English" : "切换到简体中文"}
        className="tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-2 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] sm:hidden"
      >
        <span lang={isZh ? "en" : "zh-CN"}>{isZh ? "EN" : "中"}</span>
      </button>
    </>
  );
}

/* ==========================================================================
 * Mobile Menu — Full-Screen Architectural Sheet with Matching Rails & Rivets
 * ========================================================================== */

function MobileMenu() {
  const { locale, setLocale, mode, toggleMode } = useGallery();
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const [open, setOpen] = React.useState(false);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  const { zIndex: mobileMenuZIndex } = useDialogA11y(open, panelRef, closeMenu, {
    lockScroll: true,
    restoreFocus: true,
    closeOnEscape: true,
  });

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  const rowCls =
    "tone-focus flex h-11 items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-base)] text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]";
  const groupCls =
    "px-3 pb-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]";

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
        aria-label={isZh ? "打开菜单" : "Open menu"}
        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] md:hidden"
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
            aria-label={isZh ? "导航菜单" : "Navigation menu"}
            initial={motionMode === "normal" ? { opacity: 0, y: -8 } : { opacity: 0 }}
            animate={{ opacity: 1, y: 0, transition: drawerEnterTransition }}
            exit={
              motionMode === "normal"
                ? { opacity: 0, y: -6, transition: drawerExitTransition }
                : { opacity: 0, transition: drawerExitTransition }
            }
            style={{ zIndex: mobileMenuZIndex }}
            className="tone-no-print tone-pt-safe tone-px-safe fixed inset-0 flex flex-col bg-[var(--tone-bg)] md:hidden"
          >
            <div className="border-b border-[var(--tone-border-subtle)]">
              <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
                <Link
                  to={getLocalizedHomeRoute(locale)}
                  onClick={() => setOpen(false)}
                  className="tone-focus flex items-center rounded-[var(--tone-radius-sm)]"
                >
                  <ToneNoteWordmark />
                </Link>
                <div className="ml-auto flex items-center gap-1.5">
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <GitHubMark />
                  </a>
                  <button
                    ref={themeBtnRef}
                    type="button"
                    onClick={() => toggleMode(themeBtnRef.current)}
                    aria-label={isZh ? "切换主题" : "Toggle theme"}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={isZh ? "关闭菜单" : "Close menu"}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                </div>
              </div>
            </div>

            <div
              className={`${column} tone-no-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-[max(2.5rem,var(--tone-safe-bottom))]`}
            >
              <nav
                aria-label={isZh ? "移动导航" : "Mobile navigation"}
                className="flex flex-col gap-7"
              >
                {/* Language Switcher for Mobile */}
                <div className="flex items-center justify-between gap-3 px-3">
                  <span className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "语言" : "Language"}
                  </span>
                  <ToneSegmentedControl<"en" | "zh">
                    ariaLabel={isZh ? "语言切换" : "Language"}
                    size="sm"
                    value={locale}
                    onChange={(next) => {
                      setLocale(next);
                      setOpen(false);
                    }}
                    options={[
                      { value: "en", label: "English" },
                      { value: "zh", label: "中文" },
                    ]}
                  />
                </div>

                <div className="flex flex-col">
                  <p className={groupCls}>{isZh ? "导航" : "Navigation"}</p>
                  <Link
                    to={getLocalizedHomeRoute(locale)}
                    onClick={() => setOpen(false)}
                    className={rowCls}
                  >
                    {isZh ? "首页" : "Home"}
                  </Link>
                  <Link
                    to={getLocalizedComponentsRoute(locale)}
                    onClick={() => setOpen(false)}
                    className={rowCls}
                  >
                    {isZh ? "组件" : "Components"}
                  </Link>
                  <Link
                    to={getLocalizedSystemRoute(locale)}
                    onClick={() => setOpen(false)}
                    className={rowCls}
                  >
                    {isZh ? "系统" : "System"}
                  </Link>
                  <Link
                    to={getLocalizedAiRoute(locale)}
                    onClick={() => setOpen(false)}
                    className={rowCls}
                  >
                    AI
                  </Link>
                  <Link
                    to={getLocalizedAboutRoute(locale)}
                    onClick={() => setOpen(false)}
                    className={rowCls}
                  >
                    {isZh ? "关于" : "About"}
                  </Link>
                </div>

                <div className="flex flex-col">
                  <p className={groupCls}>{isZh ? "精选组件" : "Core Components"}</p>
                  {LIQUID_GLASS_SHOWCASE.map((item) => (
                    <Link
                      key={item.slug}
                      to={getLocalizedComponentDetailRoute(locale)}
                      params={{ name: item.slug }}
                      onClick={() => setOpen(false)}
                      className={rowCls}
                    >
                      {item.title[locale]}
                    </Link>
                  ))}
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
 * Language Switch — Sits Quietly in Footer
 * ========================================================================== */

function FooterLangSwitch() {
  const { locale, setLocale } = useGallery();

  return (
    <ToneSegmentedControl<"en" | "zh">
      ariaLabel={locale === "zh" ? "语言切换" : "Language"}
      size="sm"
      value={locale}
      onChange={setLocale}
      options={[
        { value: "en", label: "English" },
        { value: "zh", label: "中文" },
      ]}
    />
  );
}

/* ==========================================================================
 * AppShell — One Continuous 1320px Architectural Frame (Header + Main + Footer)
 * ========================================================================== */

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, mode, toggleMode, themeConfig } = useGallery();
  const isZh = locale === "zh";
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
  const strippedPath = stripLocalePrefix(pathname);
  const section = resolveSection(pathname);
  const pageBucket = resolvePageBucket(pathname);
  const home = isHomePath(pathname);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const isFirstRenderRef = React.useRef(true);
  const prevStrippedPathRef = React.useRef(strippedPath);

  React.useEffect(() => {
    isFirstRenderRef.current = false;
    schedulePrimaryRoutePreload();
  }, []);

  // Reset scroll synchronously before paint on real route switches (preserve scroll on EN <-> 中文 switches and hash jumps).
  React.useLayoutEffect(() => {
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
  const [themeStudioMounted, setThemeStudioMounted] = React.useState(false);
  const [studioInitialPanel, setStudioInitialPanel] = React.useState<"color" | "font">("color");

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
        setCommandMounted(true);
      }
    };
    const onOpenEvent = () => {
      setCommandInitialSource("pointer");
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
        setStudioInitialPanel("color");
        setThemeStudioMounted(true);
      }
    };
    const onOpenColorEvent = () => {
      setStudioInitialPanel("color");
      setThemeStudioMounted(true);
    };
    const onOpenFontEvent = () => {
      preloadFontPresetStylesheets();
      setStudioInitialPanel("font");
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
    if (!commandMounted) {
      setCommandMounted(true);
    } else {
      dispatchOpenCommand();
    }
  }, [commandMounted]);

  const handleOpenThemeStudio = React.useCallback(() => {
    if (!themeStudioMounted) {
      setStudioInitialPanel("color");
      setThemeStudioMounted(true);
    } else {
      dispatchOpenThemeStudio();
    }
  }, [themeStudioMounted]);

  const handleOpenFontStudio = React.useCallback(() => {
    preloadFontPresetStylesheets();
    if (!themeStudioMounted) {
      setStudioInitialPanel("font");
      setThemeStudioMounted(true);
    } else {
      dispatchOpenFontStudio();
    }
  }, [themeStudioMounted]);

  const solidHeader = scrolled || !home;
  const footHead = "pb-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]";
  const footLink =
    "tone-focus rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]";

  return (
    <div
      className={`flex flex-col bg-[var(--tone-bg)] font-sans text-[var(--tone-ink)] ${
        home ? "h-dvh overflow-hidden" : "min-h-dvh overflow-x-clip"
      }`}
    >
      {/* Sticky Header — Completely borderless on the full-viewport homepage */}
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
        <div className={`${column} flex h-16 items-center gap-2 px-4 sm:gap-4 sm:px-6`}>
          {/* Left: Architectural Mark + Wordmark */}
          <div className="flex shrink-0 items-center">
            <Link
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="tone-focus flex items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
            >
              <ToneNoteMark size={24} />
              <ToneNoteWordmark />
            </Link>
          </div>

          {/* Center: Editorial Hairline 4-Page Navigation (Home · Components · System · AI) */}
          <div className="absolute inset-y-0 left-1/2 hidden w-max -translate-x-1/2 md:flex md:items-stretch">
            <HeaderDock section={section} />
          </div>

          {/* Right: Utilities (Search · Font · Color · Language · Mode · GitHub) */}
          <div className="ml-auto flex items-center gap-0.5 sm:gap-1.5">
            <button
              type="button"
              onClick={handleOpenCommand}
              onPointerEnter={() => void loadGlobalCommandMenu()}
              onFocus={() => void loadGlobalCommandMenu()}
              aria-label={isZh ? "快捷搜索 (⌘K)" : "Search (⌘K)"}
              title={isZh ? "搜索 (⌘K)" : "Search (⌘K)"}
              className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Search className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            </button>

            <button
              type="button"
              data-font-studio-trigger=""
              onClick={handleOpenFontStudio}
              onPointerEnter={() => void loadGlobalThemeStudio()}
              onFocus={() => void loadGlobalThemeStudio()}
              aria-label={isZh ? "字体选择" : "Typography"}
              title={
                isZh
                  ? `字体 · ${activeFontPreset.labelZh}`
                  : `Typography · ${activeFontPreset.labelEn}`
              }
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)] ${
                isFontCustomized ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-secondary)]"
              }`}
            >
              <FontStudioIcon />
            </button>

            <button
              type="button"
              data-theme-studio-trigger=""
              onClick={handleOpenThemeStudio}
              onPointerEnter={() => void loadGlobalThemeStudio()}
              onFocus={() => void loadGlobalThemeStudio()}
              aria-label={isZh ? "配色与画布 (⌘⇧T)" : "Theme Studio (⌘⇧T)"}
              title={
                isZh
                  ? `配色与画布 · ${TONE_ALL_ACCENT_PRESETS.length} 套配色 (⌘⇧T)`
                  : `Theme Studio · ${TONE_ALL_ACCENT_PRESETS.length} Palettes (⌘⇧T)`
              }
              className="group tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[open=true]:bg-[var(--tone-bg-stage)] data-[open=true]:text-[var(--tone-ink)]"
            >
              <ColorStudioIcon />
            </button>

            <HeaderLangSwitch />

            <button
              ref={themeBtnRef}
              type="button"
              onClick={() => toggleMode(themeBtnRef.current)}
              aria-label={
                mode === "dark"
                  ? isZh
                    ? "切换到浅色模式"
                    : "Switch to light mode"
                  : isZh
                    ? "切换到深色模式"
                    : "Switch to dark mode"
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

            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Main Content — Calm GPU opacity settle on top-level section change (zero bounding-box warp or sidebar flicker) */}
      <div id="content" className="flex flex-1 flex-col">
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

      {/* Editorial 4-Column Footer (omitted on full-viewport homepage so scene scrolling stays sealed) */}
      {!home ? (
        <footer className="tone-no-print tone-px-safe tone-pb-safe mt-auto w-full border-t border-[var(--tone-border-subtle)]">
          <div
            className={`${column} grid grid-cols-2 gap-10 px-6 pt-14 pb-10 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}
          >
            {/* Brand Column */}
            <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
              <Link
                to={getLocalizedHomeRoute(locale)}
                aria-label={TONE_BRAND_HOUSE.systemName}
                className="tone-focus flex items-center gap-2.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)]"
              >
                <ToneNoteMark size={28} />
                <ToneNoteWordmark className="text-[1.15rem]" />
              </Link>
            </div>

            {/* Navigation Column */}
            <nav aria-label={isZh ? "导航" : "Navigation"} className="flex flex-col gap-2">
              <p className={footHead}>{isZh ? "导航" : "Navigation"}</p>
              <Link to={getLocalizedHomeRoute(locale)} className={footLink}>
                {isZh ? "首页" : "Home"}
              </Link>
              <Link to={getLocalizedComponentsRoute(locale)} className={footLink}>
                {isZh ? "组件" : "Components"}
              </Link>
              <Link to={getLocalizedSystemRoute(locale)} className={footLink}>
                {isZh ? "系统" : "System"}
              </Link>
              <Link to={getLocalizedAiRoute(locale)} className={footLink}>
                AI
              </Link>
              <Link to={getLocalizedAboutRoute(locale)} className={footLink}>
                {isZh ? "关于" : "About"}
              </Link>
            </nav>

            {/* Resources Column */}
            <nav
              aria-label={isZh ? "资源" : "Resources"}
              className="flex flex-col gap-2 lg:col-start-4 lg:row-start-1"
            >
              <p className={footHead}>{isZh ? "资源" : "Resources"}</p>
              <a href="/packs/tone/SKILL.md" className={footLink}>
                SKILL.md
              </a>
              <a href="/r/tone/llms.txt" className={footLink}>
                llms.txt
              </a>
              <a href={REPO_URL} target="_blank" rel="noreferrer" className={footLink}>
                GitHub
              </a>
            </nav>

            {/* Components Column */}
            <nav
              aria-label={isZh ? "组件" : "Components"}
              className="flex flex-col gap-2 lg:col-start-3 lg:row-start-1"
            >
              <p className={footHead}>{isZh ? "组件" : "Components"}</p>
              {LIQUID_GLASS_SHOWCASE.slice(0, 10).map((item) => (
                <Link
                  key={item.slug}
                  to={getLocalizedComponentDetailRoute(locale)}
                  params={{ name: item.slug }}
                  className={footLink}
                >
                  {item.title[locale]}
                </Link>
              ))}
            </nav>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[var(--tone-border-subtle)]">
            <div
              className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)] sm:px-10`}
            >
              <p>
                {TONE_BRAND_HOUSE.systemName} · {TONE_BRAND_HOUSE.license} · MiSans / HarmonyOS Sans
                / OPPO Sans
              </p>
              <FooterLangSwitch />
            </div>
          </div>
        </footer>
      ) : null}

      {commandMounted ? (
        <React.Suspense fallback={null}>
          <GlobalCommandMenu defaultOpen initialTriggerSource={commandInitialSource} />
        </React.Suspense>
      ) : null}

      {themeStudioMounted ? (
        <React.Suspense fallback={null}>
          <GlobalThemeStudio defaultOpen initialPanel={studioInitialPanel} />
        </React.Suspense>
      ) : null}
    </div>
  );
}
