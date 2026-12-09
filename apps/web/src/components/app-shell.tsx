import { Link, useRouterState } from "@tanstack/react-router";
import { TONE_BRAND_HOUSE } from "@tonenote/core";
import { ArrowRight, ChevronDown, Menu, Moon, Search, Sun, X } from "lucide-react";
import * as React from "react";
import { FrameRivets, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { ToneNoteMark, ToneNoteWordmark } from "@/components/tonenote-logo";
import {
  getLocalizedAboutRoute,
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcasesRoute,
  stripLocalePrefix,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const REPO_URL = "https://github.com/realchendahuang/tonenote";

type SectionId = "docs" | "components" | "showcases" | "ai" | null;
type DockMenuId = "docs" | "components";

function resolveSection(pathname: string): SectionId {
  const stripped = stripLocalePrefix(pathname);
  if (stripped.startsWith("/components/")) return "components";
  if (stripped === "/components") return "components";
  if (stripped.startsWith("/foundations") || stripped.startsWith("/about")) return "docs";
  if (stripped.startsWith("/showcases")) return "showcases";
  return null;
}

function isHomePath(pathname: string): boolean {
  const stripped = stripLocalePrefix(pathname);
  return stripped === "/" || stripped === "";
}

const GlobalCommandMenu = React.lazy(() =>
  import("@/components/global-command-menu").then((m) => ({ default: m.GlobalCommandMenu }))
);

function dispatchOpenCommand() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tonenote:open-command"));
  }
}

function GitHubMark({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

/* ==========================================================================
 * Header Dock — Centered Floating Pill with Sliding Highlight & Morph Panel
 * ========================================================================== */

type HighlightBox = { x: number; w: number; instant: boolean };

function dockTriggerCls(active: boolean): string {
  return `relative z-10 inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--text-ui)] whitespace-nowrap transition-colors duration-150 select-none ${
    active
      ? "font-medium text-[var(--site-fg)]"
      : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
  }`;
}

function HeaderDock({ section, onOpenAi }: { section: SectionId; onOpenAi: () => void }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const [openMenu, setOpenMenu] = React.useState<DockMenuId | null>(null);
  const [hl, setHl] = React.useState<HighlightBox | null>(null);
  const [pointerIn, setPointerIn] = React.useState(false);
  const [focusIn, setFocusIn] = React.useState(false);
  const closeTimerRef = React.useRef<number>(0);
  const openTimerRef = React.useRef<number>(0);
  const dockRef = React.useRef<HTMLDivElement | null>(null);

  const shown = Boolean(hl && (pointerIn || focusIn || openMenu !== null));
  const shownRef = React.useRef(shown);
  shownRef.current = shown;

  const moveTo = React.useCallback((el: HTMLElement | null | undefined) => {
    if (!el) return;
    setHl({ x: el.offsetLeft, w: el.offsetWidth, instant: !shownRef.current });
  }, []);

  const cancelTimers = () => {
    window.clearTimeout(closeTimerRef.current);
    window.clearTimeout(openTimerRef.current);
  };

  React.useEffect(() => () => cancelTimers(), []);

  React.useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    const onClickOut = (e: MouseEvent) => {
      if (dockRef.current && !dockRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClickOut);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClickOut);
    };
  }, [openMenu]);

  const scheduleOpen = (menu: DockMenuId) => {
    cancelTimers();
    if (openMenu) {
      setOpenMenu(menu);
    } else {
      openTimerRef.current = window.setTimeout(() => setOpenMenu(menu), 70);
    }
  };

  const scheduleClose = () => {
    cancelTimers();
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const panelItemCls =
    "group flex rounded-lg transition-colors duration-100 hover:bg-[var(--site-muted)] hover:duration-0";

  return (
    <div
      ref={dockRef}
      onPointerEnter={() => {
        cancelTimers();
        setPointerIn(true);
      }}
      onPointerLeave={() => {
        setPointerIn(false);
        scheduleClose();
      }}
      onFocus={() => setFocusIn(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setFocusIn(false);
          setOpenMenu(null);
        }
      }}
      className="relative"
    >
      <nav aria-label={isZh ? "主导航" : "Primary navigation"}>
        <ul className="relative flex items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)]/75 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
          {/* Sliding highlight */}
          <li
            aria-hidden="true"
            role="presentation"
            className={`pointer-events-none absolute inset-y-1 left-0 rounded-[var(--tone-radius-sm)] bg-[var(--site-muted)] shadow-[inset_0_0_0_1px_var(--site-border)] motion-reduce:transition-opacity ${
              hl?.instant
                ? "transition-opacity duration-150"
                : "transition-[translate,width,opacity] duration-[220ms,220ms,150ms] ease-[var(--ease-drawer)]"
            }`}
            style={{
              translate: `${hl?.x ?? 0}px 0`,
              width: hl?.w ?? 0,
              opacity: shown ? 1 : 0,
            }}
          />

          {/* Docs trigger */}
          <li>
            <button
              type="button"
              aria-expanded={openMenu === "docs"}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  moveTo(e.currentTarget);
                  scheduleOpen("docs");
                }
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              onClick={(e) => {
                moveTo(e.currentTarget);
                setOpenMenu((prev) => (prev === "docs" ? null : "docs"));
              }}
              className={dockTriggerCls(section === "docs" || openMenu === "docs")}
            >
              <span>{isZh ? "文档" : "Docs"}</span>
              <ChevronDown
                className={`size-3 opacity-60 transition-transform duration-150 ${
                  openMenu === "docs" ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>
          </li>

          {/* Components trigger */}
          <li>
            <button
              type="button"
              aria-expanded={openMenu === "components"}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  moveTo(e.currentTarget);
                  scheduleOpen("components");
                }
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              onClick={(e) => {
                moveTo(e.currentTarget);
                setOpenMenu((prev) => (prev === "components" ? null : "components"));
              }}
              className={dockTriggerCls(section === "components" || openMenu === "components")}
            >
              <span>{isZh ? "组件" : "Components"}</span>
              <ChevronDown
                className={`size-3 opacity-60 transition-transform duration-150 ${
                  openMenu === "components" ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>
          </li>

          {/* Showcases link */}
          <li>
            <Link
              to={getLocalizedShowcasesRoute(locale)}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  moveTo(e.currentTarget);
                  scheduleClose();
                }
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              onClick={() => setOpenMenu(null)}
              className={dockTriggerCls(section === "showcases")}
            >
              {isZh ? "示例" : "Examples"}
            </Link>
          </li>

          {/* For AI button */}
          <li>
            <button
              type="button"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") {
                  moveTo(e.currentTarget);
                  scheduleClose();
                }
              }}
              onFocus={(e) => moveTo(e.currentTarget)}
              onClick={() => {
                setOpenMenu(null);
                onOpenAi();
              }}
              className={dockTriggerCls(false)}
            >
              {isZh ? "给 AI 用" : "For AI"}
            </button>
          </li>
        </ul>
      </nav>

      {/* Shared Morphing Dropdown Viewport */}
      {openMenu && (
        <div
          onPointerEnter={cancelTimers}
          className="absolute top-[calc(100%+10px)] left-1/2 z-50 -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-bg)]/95 shadow-[0_18px_48px_-14px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-[width] duration-200 ease-[var(--ease-out)]"
          style={{ animation: "drop-in 180ms var(--ease-out)" }}
        >
          {openMenu === "docs" ? (
            <div className="flex w-[min(260px,calc(100vw-2rem))] flex-col gap-1 p-2">
              <ul className="flex flex-col gap-0.5">
                <li>
                  <Link
                    to={getLocalizedComponentsRoute(locale)}
                    onClick={() => setOpenMenu(null)}
                    className={`${panelItemCls} items-center px-3 py-2`}
                  >
                    <span className="text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                      {isZh ? "组件" : "Components"}
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    to={getLocalizedFoundationsRoute(locale)}
                    onClick={() => setOpenMenu(null)}
                    className={`${panelItemCls} items-center px-3 py-2`}
                  >
                    <span className="text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                      {isZh ? "设计规范" : "Foundations"}
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    to={getLocalizedShowcasesRoute(locale)}
                    onClick={() => setOpenMenu(null)}
                    className={`${panelItemCls} items-center px-3 py-2`}
                  >
                    <span className="text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                      {isZh ? "示例" : "Examples"}
                    </span>
                  </Link>
                </li>
                <li>
                  <Link
                    to={getLocalizedAboutRoute(locale)}
                    onClick={() => setOpenMenu(null)}
                    className={`${panelItemCls} items-center px-3 py-2`}
                  >
                    <span className="text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                      {isZh ? "关于" : "About"}
                    </span>
                  </Link>
                </li>
              </ul>
              <a
                href="/r/tone/llms.txt"
                className={`${panelItemCls} items-center justify-between gap-3 border-t border-[var(--site-border)] px-3 pt-2.5 pb-2`}
              >
                <span className="font-mono text-[length:var(--text-caption)] text-[var(--site-fg)]">
                  llms.txt
                </span>
                <ArrowRight
                  className="size-3.5 shrink-0 text-[var(--site-faint)] group-hover:text-[var(--site-fg)]"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          ) : (
            <div className="flex w-[min(440px,calc(100vw-2rem))] flex-col gap-1 p-2">
              <ul className="grid grid-cols-2 gap-0.5">
                {LIQUID_GLASS_SHOWCASE.slice(0, 12).map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={getLocalizedComponentDetailRoute(locale)}
                      params={{ name: item.slug }}
                      onClick={() => setOpenMenu(null)}
                      className={`${panelItemCls} items-center px-3 py-2`}
                    >
                      <span className="truncate text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                        {item.title[locale]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                to={getLocalizedComponentsRoute(locale)}
                onClick={() => setOpenMenu(null)}
                className={`${panelItemCls} items-center justify-between gap-3 border-t border-[var(--site-border)] px-3 pt-2.5 pb-2`}
              >
                <span className="text-[length:var(--text-ui)] font-medium text-[var(--site-fg)]">
                  {isZh ? "全部组件" : "All components"}
                </span>
                <ArrowRight
                  className="size-3.5 shrink-0 text-[var(--site-faint)] group-hover:text-[var(--site-fg)] motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * Mobile Menu — Full-Screen Architectural Sheet with Matching Rails & Rivets
 * ========================================================================== */

function MobileMenu({ onOpenAi }: { onOpenAi: () => void }) {
  const { locale, mode, toggleMode } = useGallery();
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 48rem)");
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const rowCls =
    "flex h-11 items-center justify-between gap-3 rounded-lg px-3 text-[length:var(--text-body)] text-[var(--site-fg)] transition-colors duration-150 hover:bg-[var(--site-muted)]";
  const groupCls =
    "px-3 pb-2 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]";

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={isZh ? "打开菜单" : "Open menu"}
        className="inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)] md:hidden"
      >
        <Menu className="size-4" strokeWidth={1.75} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? "导航菜单" : "Navigation menu"}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--site-bg)] md:hidden"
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
                  className="inline-flex size-9 press items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                >
                  <GitHubMark />
                </a>
                <button
                  ref={themeBtnRef}
                  type="button"
                  onClick={() => toggleMode(themeBtnRef.current)}
                  aria-label={isZh ? "切换主题" : "Toggle theme"}
                  className="inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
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
                  className="inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
                >
                  <X className="size-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>

          <div
            className={`${column} min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pt-6 pb-10`}
          >
            <nav
              aria-label={isZh ? "移动导航" : "Mobile navigation"}
              className="flex flex-col gap-7"
            >
              <div className="flex flex-col">
                <p className={groupCls}>{isZh ? "文档" : "Docs"}</p>
                <Link
                  to={getLocalizedComponentsRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  {isZh ? "组件总览" : "Components"}
                </Link>
                <Link
                  to={getLocalizedFoundationsRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  {isZh ? "设计规范" : "Foundations"}
                </Link>
                <Link
                  to={getLocalizedShowcasesRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  {isZh ? "完整示例" : "Examples"}
                </Link>
                <Link
                  to={getLocalizedAboutRoute(locale)}
                  onClick={() => setOpen(false)}
                  className={rowCls}
                >
                  {isZh ? "关于" : "About"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenAi();
                  }}
                  className={`${rowCls} cursor-pointer text-left`}
                >
                  <span>{isZh ? "给 AI 用" : "For AI"}</span>
                </button>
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
          { id: "zh", label: "中文" },
          { id: "en", label: "English" },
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
  const { locale, mode, toggleMode, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const section = resolveSection(pathname);
  const home = isHomePath(pathname);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solidHeader = scrolled || !home;
  const footHead = "pb-3 text-[length:var(--text-caption)] font-medium text-[var(--site-fg)]";
  const footLink =
    "text-[length:var(--text-ui)] text-[var(--site-muted-fg)] transition-colors duration-150 hover:text-[var(--site-fg)]";

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--site-bg)] font-sans text-[var(--site-fg)] antialiased">
      {/* Sticky Architectural Header */}
      <header className="sticky top-0 z-40 w-full border-b border-[var(--site-rail)]">
        {/* Independent -z-10 blur layer so fixed/portal overlays aren't trapped */}
        <div
          aria-hidden="true"
          data-tone-glass-skip=""
          data-glass-skip=""
          className={`absolute inset-0 -z-10 transition-[background-color] duration-200 ${
            solidHeader
              ? "bg-[var(--site-bg)]/80 backdrop-blur-xl backdrop-saturate-150"
              : "bg-transparent"
          }`}
        />
        <div className={`${column} flex h-16 items-center gap-6 px-4 sm:px-6`}>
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

          {/* Center: Floating Dock with Sliding Highlight + Morph Panels */}
          <div className="absolute left-1/2 hidden w-max -translate-x-1/2 md:block">
            <HeaderDock section={section} onOpenAi={() => openDeliveryFor("tone")} />
          </div>

          {/* Right: Quiet Minimal Icon Utilities (Language toggle lives in Footer) */}
          <div className="ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={dispatchOpenCommand}
              aria-label={isZh ? "快捷搜索 (⌘K)" : "Search (⌘K)"}
              title={isZh ? "搜索 (⌘K)" : "Search (⌘K)"}
              className="inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
            >
              <Search className="size-4" strokeWidth={1.75} />
            </button>

            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="hidden size-9 press items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)] sm:inline-flex"
            >
              <GitHubMark />
            </a>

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
              className="inline-flex size-9 press cursor-pointer items-center justify-center rounded-lg text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
            >
              {mode === "dark" ? (
                <Sun className="size-4" strokeWidth={1.75} />
              ) : (
                <Moon className="size-4" strokeWidth={1.75} />
              )}
            </button>

            <MobileMenu onOpenAi={() => openDeliveryFor("tone")} />
          </div>
        </div>
      </header>

      {/* Main Content — Each Route Owns Its Own Frame Sections / DocsShell */}
      <div id="content" className="flex flex-1 flex-col">
        {children}
      </div>

      {/* Editorial 4-Column Architectural Footer */}
      <footer className="mt-auto w-full border-t border-[var(--site-rail)]">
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

          {/* Docs Column */}
          <nav aria-label={isZh ? "文档" : "Docs"} className="flex flex-col gap-2">
            <p className={footHead}>{isZh ? "文档" : "Docs"}</p>
            <Link to={getLocalizedComponentsRoute(locale)} className={footLink}>
              {isZh ? "组件" : "Components"}
            </Link>
            <Link to={getLocalizedFoundationsRoute(locale)} className={footLink}>
              {isZh ? "设计规范" : "Foundations"}
            </Link>
            <Link to={getLocalizedShowcasesRoute(locale)} className={footLink}>
              {isZh ? "示例" : "Examples"}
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
            <a href="/r/tone/llms.txt" className={footLink}>
              llms.txt
            </a>
            <a href="/r/tone/registry.json" className={footLink}>
              registry.json
            </a>
            <button
              type="button"
              onClick={() => openDeliveryFor("tone")}
              className={`${footLink} cursor-pointer text-left`}
            >
              {isZh ? "给 AI 用" : "For AI"}
            </button>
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

      <React.Suspense fallback={null}>
        <GlobalCommandMenu />
      </React.Suspense>
    </div>
  );
}
