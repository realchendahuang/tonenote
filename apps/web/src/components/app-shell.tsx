import { useDialogA11y } from "@registry/systems/brands/tone/modules/portal";
import { Link, useRouterState } from "@tanstack/react-router";
import { TONE_BRAND_HOUSE } from "@tonenote/core";
import { Menu, Moon, Palette, Search, Sparkles, Sun, X } from "lucide-react";
import * as React from "react";
import { FrameRivets, column } from "@/components/site/frame";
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
import { useGallery } from "@/state/gallery-store";

const REPO_URL = "https://github.com/realchendahuang/tonenote";

type SectionId = "home" | "components" | "system" | null;

function resolveSection(pathname: string): SectionId {
  const stripped = stripLocalePrefix(pathname);
  if (stripped === "/" || stripped === "") return "home";
  if (stripped === "/components" || stripped.startsWith("/components/")) return "components";
  if (stripped === "/system" || stripped.startsWith("/system/")) return "system";
  return null;
}

function isHomePath(pathname: string): boolean {
  const stripped = stripLocalePrefix(pathname);
  return stripped === "/" || stripped === "";
}

const OPEN_COMMAND_EVENT = "tonenote:open-command";
const OPEN_THEME_STUDIO_EVENT = "tonenote:open-theme-studio";

const GlobalCommandMenu = React.lazy(() =>
  import("@/components/global-command-menu").then((m) => ({ default: m.GlobalCommandMenu }))
);
const GlobalThemeStudio = React.lazy(() =>
  import("@/components/global-theme-studio").then((m) => ({ default: m.GlobalThemeStudio }))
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

/**
 * Fires an initial open CustomEvent once after a lazy-mounted overlay registers its listeners.
 * StrictMode-safe via `dispatchedRef` so toggle listeners (e.g. Theme Studio) fire exactly once.
 */
function DispatchOnceOnMount({ eventName }: { eventName: string }) {
  const dispatchedRef = React.useRef(false);
  React.useEffect(() => {
    if (dispatchedRef.current || typeof window === "undefined") return;
    dispatchedRef.current = true;
    window.dispatchEvent(new CustomEvent(eventName));
  }, [eventName]);
  return null;
}

function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/* ==========================================================================
 * Header Dock — Pure 3-Page Navigation Pill (Home | Components | System)
 * ========================================================================== */

type HighlightBox = { x: number; w: number; instant: boolean };

function dockTriggerCls(active: boolean): string {
  return `relative z-10 inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-3.5 text-[length:var(--text-ui)] whitespace-nowrap transition-colors duration-150 select-none ${
    active
      ? "font-medium text-[var(--site-fg)]"
      : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
  }`;
}

function HeaderDock({ section }: { section: SectionId }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const [hl, setHl] = React.useState<HighlightBox | null>(null);
  const [pointerIn, setPointerIn] = React.useState(false);
  const [focusIn, setFocusIn] = React.useState(false);
  const listRef = React.useRef<HTMLUListElement | null>(null);

  const hovered = Boolean(hl && (pointerIn || focusIn));
  const hoveredRef = React.useRef(hovered);
  hoveredRef.current = hovered;

  const moveTo = React.useCallback((el: HTMLElement | null | undefined) => {
    if (!el) return;
    setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !hoveredRef.current });
  }, []);

  // Measure the active link so the indicator rests cleanly on the current section.
  const [activeBox, setActiveBox] = React.useState<{ x: number; w: number } | null>(null);

  React.useLayoutEffect(() => {
    if (!section || !listRef.current) {
      setActiveBox(null);
      return;
    }
    const anchor = listRef.current.querySelector<HTMLElement>(`[data-nav-section="${section}"]`);
    if (anchor) {
      setActiveBox({ x: anchor.offsetLeft, w: anchor.offsetWidth });
    } else {
      setActiveBox(null);
    }
  }, [section, locale]);

  const indicator = hovered && hl ? hl : activeBox ? { ...activeBox, instant: false } : null;
  const indicatorVisible = Boolean(indicator);

  return (
    <div
      onPointerEnter={() => setPointerIn(true)}
      onPointerLeave={() => setPointerIn(false)}
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setFocusIn(false);
        }
      }}
      className="relative"
    >
      <nav aria-label={isZh ? "主导航" : "Primary navigation"}>
        <ul
          ref={listRef}
          className="relative flex items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)]/80 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
        >
          {/* Sliding active / hover highlight */}
          <li
            aria-hidden="true"
            role="presentation"
            className={`pointer-events-none absolute inset-y-1 left-0 rounded-[var(--tone-radius-sm)] bg-[var(--site-muted)] shadow-[inset_0_0_0_1px_var(--site-border)] motion-reduce:transition-opacity ${
              indicator?.instant
                ? "transition-opacity duration-150"
                : "transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-[var(--ease-drawer)]"
            }`}
            style={{
              translate: `${indicator?.x ?? 0}px 0`,
              width: indicator?.w ?? 0,
              opacity: indicatorVisible ? 1 : 0,
            }}
          />

          {/* Home */}
          <li>
            <Link
              to={getLocalizedHomeRoute(locale)}
              data-nav-section="home"
              aria-current={section === "home" ? "page" : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") moveTo(e.currentTarget);
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              className={dockTriggerCls(section === "home")}
            >
              {isZh ? "首页" : "Home"}
            </Link>
          </li>

          {/* Components */}
          <li>
            <Link
              to={getLocalizedComponentsRoute(locale)}
              data-nav-section="components"
              aria-current={section === "components" ? "page" : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") moveTo(e.currentTarget);
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              className={dockTriggerCls(section === "components")}
            >
              {isZh ? "组件" : "Components"}
            </Link>
          </li>

          {/* System */}
          <li>
            <Link
              to={getLocalizedSystemRoute(locale)}
              data-nav-section="system"
              aria-current={section === "system" ? "page" : undefined}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") moveTo(e.currentTarget);
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              className={dockTriggerCls(section === "system")}
            >
              {isZh ? "系统" : "System"}
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

function HeaderLangSwitch() {
  const { locale, setLocale } = useGallery();
  const isZh = locale === "zh";

  return (
    <>
      {/* Desktop / Tablet: Segmented EN | 中 switcher */}
      <div
        role="group"
        aria-label={isZh ? "语言切换" : "Language"}
        className="hidden h-8 items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] p-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:inline-flex"
      >
        {(
          [
            { id: "en", label: "EN", aria: "English" },
            { id: "zh", label: "中文", aria: "简体中文" },
          ] as const
        ).map((item) => {
          const active = locale === item.id;
          return (
            <button
              key={item.id}
              type="button"
              lang={item.id === "zh" ? "zh-CN" : "en"}
              aria-label={item.aria}
              aria-pressed={active}
              onClick={() => {
                if (!active) setLocale(item.id);
              }}
              className={`tone-focus inline-flex h-[26px] press cursor-pointer items-center rounded-[calc(var(--tone-radius-md)-3px)] px-2 text-[12px] leading-none whitespace-nowrap transition-colors duration-150 ${
                active
                  ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                  : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Mobile: Compact 1-tap toggle directly in top header */}
      <button
        type="button"
        onClick={() => setLocale(isZh ? "en" : "zh")}
        aria-label={isZh ? "Switch to English" : "切换到简体中文"}
        className="tone-touch-target tone-focus inline-flex h-8 press cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] px-2 text-[12px] font-medium text-[var(--site-fg)] hover:bg-[var(--site-muted)] sm:hidden"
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
  const [open, setOpen] = React.useState(false);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const closeMenu = React.useCallback(() => setOpen(false), []);

  useDialogA11y(open, panelRef, closeMenu, {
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
    "flex h-11 items-center justify-between gap-3 rounded-lg px-3 text-[length:var(--text-body)] text-[var(--site-fg)] transition-colors duration-150 hover:bg-[var(--site-muted)]";
  const groupCls =
    "px-3 pb-2 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        aria-label={isZh ? "打开菜单" : "Open menu"}
        className="tone-touch-target inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)] md:hidden"
      >
        <Menu className="size-4" strokeWidth={1.75} />
      </button>

      {open && (
        <div
          id="mobile-nav-drawer"
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? "导航菜单" : "Navigation menu"}
          className="tone-pt-safe tone-px-safe fixed inset-0 z-50 flex flex-col bg-[var(--site-bg)] focus:outline-none md:hidden"
        >
          <div className="border-b border-[var(--site-rail)]">
            <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
              <FrameRivets at={["bl", "br"]} />
              <Link
                to={getLocalizedHomeRoute(locale)}
                onClick={() => setOpen(false)}
                className="flex items-center"
              >
                <ToneNoteWordmark />
              </Link>
              <div className="ml-auto flex items-center gap-1.5">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="tone-touch-target inline-flex size-9 press items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                >
                  <GitHubMark />
                </a>
                <button
                  ref={themeBtnRef}
                  type="button"
                  onClick={() => toggleMode(themeBtnRef.current)}
                  aria-label={isZh ? "切换主题" : "Toggle theme"}
                  className="tone-touch-target inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                >
                  {mode === "dark" ? (
                    <Sun className="size-4" strokeWidth={1.75} />
                  ) : (
                    <Moon className="size-4" strokeWidth={1.75} />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={isZh ? "关闭菜单" : "Close menu"}
                  className="tone-touch-target inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                >
                  <X className="size-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          <div
            className={`${column} min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-[max(2.5rem,var(--tone-safe-bottom))]`}
          >
            <nav
              aria-label={isZh ? "移动导航" : "Mobile navigation"}
              className="flex flex-col gap-7"
            >
              {/* Language Switcher for Mobile */}
              <div className="flex items-center justify-between gap-3 px-3">
                <span className="text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
                  {isZh ? "语言" : "Language"}
                </span>
                <div
                  role="group"
                  aria-label={isZh ? "语言切换" : "Language"}
                  className="inline-flex items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] p-0.5"
                >
                  {(
                    [
                      { id: "en", label: "English" },
                      { id: "zh", label: "中文" },
                    ] as const
                  ).map((item) => {
                    const active = locale === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-current={active ? "true" : undefined}
                        onClick={() => {
                          setLocale(item.id);
                          setOpen(false);
                        }}
                        className={`inline-flex h-8 press cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-3 text-[length:var(--text-caption)] ${
                          active
                            ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                            : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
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
                  to={getLocalizedAboutRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  {isZh ? "关于" : "About"}
                </Link>
                <Link
                  to={getLocalizedAiRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  <span>{isZh ? "给 AI 用" : "For AI"}</span>
                </Link>
              </div>

              <div className="flex flex-col">
                <p className={groupCls}>{isZh ? "核心交互组件" : "Core Components"}</p>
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
        </div>
      )}
    </>
  );
}

/* ==========================================================================
 * Language Switch — Sits Quietly in Footer
 * ========================================================================== */

function FooterLangSwitch() {
  const { locale, setLocale } = useGallery();
  return (
    <nav
      aria-label={locale === "zh" ? "语言切换" : "Language"}
      className="flex items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] p-0.5"
    >
      {(
        [
          { id: "en", label: "English" },
          { id: "zh", label: "中文" },
        ] as const
      ).map((item) => {
        const active = locale === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? "true" : undefined}
            onClick={() => setLocale(item.id)}
            className={`flex h-6 press cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[length:var(--text-caption)] ${
              active
                ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

/* ==========================================================================
 * AppShell — One Continuous 1320px Architectural Frame (Header + Main + Footer)
 * ========================================================================== */

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, mode, toggleMode } = useGallery();
  const isZh = locale === "zh";
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const section = resolveSection(pathname);
  const home = isHomePath(pathname);
  const isAiPage = stripLocalePrefix(pathname) === "/ai";
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const [scrolled, setScrolled] = React.useState(false);
  const [commandMounted, setCommandMounted] = React.useState(false);
  const [themeStudioMounted, setThemeStudioMounted] = React.useState(false);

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
        setCommandMounted(true);
      }
    };
    const onOpenEvent = () => setCommandMounted(true);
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
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        setThemeStudioMounted(true);
      }
    };
    const onOpenEvent = () => setThemeStudioMounted(true);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, onOpenEvent);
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
      setThemeStudioMounted(true);
    } else {
      dispatchOpenThemeStudio();
    }
  }, [themeStudioMounted]);

  const solidHeader = scrolled || !home;
  const footHead = "pb-3 text-[length:var(--text-caption)] font-medium text-[var(--site-fg)]";
  const footLink =
    "text-[length:var(--text-ui)] text-[var(--site-muted-fg)] transition-colors duration-150 hover:text-[var(--site-fg)]";

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--site-bg)] font-sans text-[var(--site-fg)] antialiased">
      {/* Sticky Architectural Header */}
      <header className="tone-vt-persist-header tone-pt-safe tone-px-safe sticky top-0 z-40 w-full border-b border-[var(--site-rail)]">
        {/* Independent -z-10 blur layer so fixed/portal overlays aren't trapped */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${
            solidHeader
              ? "bg-[var(--site-bg)]/80 backdrop-blur-xl backdrop-saturate-150"
              : "bg-transparent"
          }`}
        />
        <div className={`${column} flex h-16 items-center gap-4 px-4 sm:px-6`}>
          <FrameRivets at={["bl", "br"]} />

          {/* Left: Architectural Mark + Wordmark */}
          <div className="flex shrink-0 items-center">
            <Link
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="flex items-center gap-2.5 text-[var(--site-fg)] transition-opacity hover:opacity-80"
            >
              <ToneNoteMark size={24} />
              <ToneNoteWordmark />
            </Link>
          </div>

          {/* Center: Pure 3-Page Navigation Pill (Home | Components | System) */}
          <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
            <HeaderDock section={section} />
          </div>

          {/* Right: Utilities (Search · Theme · Language · Mode · GitHub) + Right-Aligned For AI CTA */}
          <div className="ml-auto flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleOpenCommand}
              aria-label={isZh ? "快捷搜索 (⌘K)" : "Search (⌘K)"}
              title={isZh ? "搜索 (⌘K)" : "Search (⌘K)"}
              className="tone-focus inline-flex size-8 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
            >
              <Search className="size-4" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              data-theme-studio-trigger=""
              onClick={handleOpenThemeStudio}
              aria-label={isZh ? "全局调色台 (⌘⇧T)" : "Global Theme Studio (⌘⇧T)"}
              title={
                isZh ? "全局调色台 · 70 套开源色 (⌘⇧T)" : "Global Theme Studio · 70 Palettes (⌘⇧T)"
              }
              className="tone-focus inline-flex h-8 press cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] px-2 text-[12.5px] font-medium text-[var(--site-fg)] shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--site-muted)] xl:px-2.5"
            >
              <span
                className="size-2.5 rounded-full ring-1 ring-black/15 dark:ring-white/20"
                style={{ backgroundColor: "var(--tone-accent)" }}
              />
              <Palette className="size-3.5 text-[var(--site-muted-fg)] xl:hidden" />
              <span className="hidden xl:inline">{isZh ? "调色台" : "Themes"}</span>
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
              className="tone-focus inline-flex size-8 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
            >
              {mode === "dark" ? (
                <Sun className="size-4" strokeWidth={1.75} />
              ) : (
                <Moon className="size-4" strokeWidth={1.75} />
              )}
            </button>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="tone-focus hidden size-8 press items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)] lg:inline-flex"
            >
              <GitHubMark />
            </a>

            <span
              aria-hidden="true"
              className="mx-0.5 hidden h-4 w-px bg-[var(--site-border)] md:block"
            />

            <Link
              to={getLocalizedAiRoute(locale)}
              aria-current={isAiPage ? "page" : undefined}
              data-for-ai-trigger=""
              className={`tone-focus hidden h-8 press cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[12.5px] font-medium whitespace-nowrap transition-[background-color,color,opacity,scale] duration-150 md:inline-flex ${
                isAiPage
                  ? "bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)] hover:bg-[var(--tone-accent-solid-hover)]"
                  : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
              }`}
            >
              <Sparkles className="size-3.5 shrink-0" strokeWidth={1.75} />
              <span>{isZh ? "给 AI 用" : "For AI"}</span>
            </Link>

            <MobileMenu />
          </div>
        </div>
      </header>

      {/* Main Content — Each Route/Shell Owns `.tone-vt-main` (and `.tone-vt-persist-sidebar`) */}
      <div id="content" className="flex flex-1 flex-col">
        {children}
      </div>

      {/* Editorial 4-Column Architectural Footer */}
      <footer className="tone-px-safe tone-pb-safe mt-auto w-full border-t border-[var(--site-rail)]">
        <div
          className={`${column} grid grid-cols-2 gap-10 px-6 pt-14 pb-10 sm:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]`}
        >
          <FrameRivets at={["tl", "tr"]} />

          {/* Brand Column */}
          <div className="col-span-2 flex flex-col items-start gap-4 lg:col-span-1">
            <Link
              to={getLocalizedHomeRoute(locale)}
              aria-label={TONE_BRAND_HOUSE.systemName}
              className="flex items-center gap-2.5 text-[var(--site-fg)]"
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
            <Link to={getLocalizedAiRoute(locale)} className={footLink}>
              {isZh ? "给 AI 用" : "For AI"}
            </Link>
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
        <div className="border-t border-[var(--site-rail)]">
          <div
            className={`${column} flex flex-wrap items-center justify-between gap-3 px-6 py-5 text-[length:var(--text-caption)] text-[var(--site-faint)] sm:px-10`}
          >
            <FrameRivets at={["tl", "tr"]} />
            <p>
              {TONE_BRAND_HOUSE.systemName} · {TONE_BRAND_HOUSE.license}
            </p>
            <FooterLangSwitch />
          </div>
        </div>
      </footer>

      {commandMounted ? (
        <React.Suspense fallback={null}>
          <GlobalCommandMenu />
          <DispatchOnceOnMount eventName={OPEN_COMMAND_EVENT} />
        </React.Suspense>
      ) : null}

      {themeStudioMounted ? (
        <React.Suspense fallback={null}>
          <GlobalThemeStudio />
          <DispatchOnceOnMount eventName={OPEN_THEME_STUDIO_EVENT} />
        </React.Suspense>
      ) : null}
    </div>
  );
}
