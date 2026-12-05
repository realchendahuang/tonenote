import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Search, Sun } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { TONE_SPRING_SNAPPY, ToneScrollHeader } from "@/components/tone-chrome";
import { ToneNoteWordmark } from "@/components/tonenote-logo";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedAboutRoute,
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcasesRoute,
  stripLocalePrefix,
  type LocalizedNavRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type NavItemId = "overview" | "foundations" | "components" | "showcases";

interface NavItem {
  id: NavItemId;
  label: string;
  to: LocalizedNavRoute;
}

function resolveActiveNav(pathname: string): NavItemId | null {
  const stripped = stripLocalePrefix(pathname);
  if (stripped === "/" || stripped === "") return "overview";
  if (stripped.startsWith("/foundations")) return "foundations";
  if (stripped.startsWith("/components")) return "components";
  if (stripped.startsWith("/showcases")) return "showcases";
  return null;
}

const GlobalCommandMenu = React.lazy(() =>
  import("@/components/global-command-menu").then((m) => ({ default: m.GlobalCommandMenu }))
);

function dispatchOpenCommand() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tonenote:open-command"));
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, mode, toggleMode } = useGallery();
  const copy = getGalleryCopy(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const activeNav = resolveActiveNav(pathname);
  const [hoveredNav, setHoveredNav] = React.useState<NavItemId | null>(null);

  const navItems: NavItem[] = [
    { id: "overview", label: copy.nav.overview, to: getLocalizedHomeRoute(locale) },
    { id: "foundations", label: copy.nav.foundations, to: getLocalizedFoundationsRoute(locale) },
    { id: "components", label: copy.nav.components, to: getLocalizedComponentsRoute(locale) },
    { id: "showcases", label: copy.nav.showcases, to: getLocalizedShowcasesRoute(locale) },
  ];

  return (
    <div className="flex min-h-dvh flex-col overflow-x-clip bg-[var(--tone-bg)] font-sans text-[var(--tone-ink)] antialiased">
      {/* Flush at scroll rest -> transitions cleanly into frosted translucent bar without nested-glass jump */}
      <ToneScrollHeader className="z-40">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link
            to={getLocalizedHomeRoute(locale)}
            className="tone-focus inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)]"
          >
            <ToneNoteWordmark />
          </Link>

          {/* Desktop Primary Navigation (Recessed Segmented Rail — zero glass-on-glass scroll jump) */}
          <LayoutGroup id="app-shell-desktop-nav">
            <nav
              onMouseLeave={() => setHoveredNav(null)}
              aria-label={locale === "zh" ? "主导航" : "Primary navigation"}
              className="relative hidden items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]/85 p-[3px] md:inline-flex"
            >
              {navItems.map((item) => {
                const active = activeNav === item.id;
                const hovered = hoveredNav === item.id && !active;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onMouseEnter={() => setHoveredNav(item.id)}
                    className={[
                      "tone-focus relative inline-flex h-8 items-center justify-center rounded-[var(--tone-radius-pill)] px-3.5 text-[13.5px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {hovered ? (
                      <motion.span
                        layoutId="app-shell-nav-hover"
                        transition={TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)]"
                      />
                    ) : null}
                    {active ? (
                      <motion.span
                        layoutId="app-shell-nav-pill"
                        transition={TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
                      />
                    ) : null}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right Utilities: Command Search, Theme Polarity, Language, GitHub */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={dispatchOpenCommand}
              aria-label={locale === "zh" ? "打开快捷搜索" : "Open command search"}
              className="tone-pressable tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">{locale === "zh" ? "搜索" : "Search"}</span>
              <kbd className="tone-tabular hidden rounded border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--tone-ink-faint)] sm:inline-block">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleMode}
              aria-label={
                mode === "dark"
                  ? locale === "zh"
                    ? "切换到浅色模式"
                    : "Switch to light mode"
                  : locale === "zh"
                    ? "切换到暗色模式"
                    : "Switch to dark mode"
              }
              title={
                mode === "dark"
                  ? locale === "zh"
                    ? "浅色模式"
                    : "Light mode"
                  : locale === "zh"
                    ? "暗色模式"
                    : "Dark mode"
              }
              className="tone-pressable tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
            >
              {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
              aria-label="Toggle language"
              className="tone-pressable tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
            >
              {locale === "zh" ? "EN" : "中文"}
            </button>

            <a
              href="https://github.com/realchendahuang/tonenote"
              target="_blank"
              rel="noreferrer"
              className="tone-focus tone-touch-target hidden h-8 items-center rounded-[var(--tone-radius-pill)] px-2 text-[13px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] sm:inline-flex"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Mobile Horizontal Menu Strip */}
        <LayoutGroup id="app-shell-mobile-nav">
          <nav
            className="tone-no-scrollbar tone-scroll-fade-r flex items-center gap-1 overflow-x-auto border-t border-[var(--tone-border-subtle)] px-4 py-2 md:hidden"
            aria-label={locale === "zh" ? "移动主导航" : "Mobile navigation"}
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "tone-focus tone-touch-target relative inline-flex h-8 shrink-0 items-center rounded-[var(--tone-radius-pill)] px-3.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {active ? (
                    <motion.span
                      layoutId="app-shell-mobile-pill"
                      transition={TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </LayoutGroup>
      </ToneScrollHeader>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-24">
        {children}
      </main>

      <footer className="mt-16 border-t border-[var(--tone-border)] py-8 text-[13px] text-[var(--tone-ink-faint)]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-medium text-[var(--tone-ink-secondary)]">Tone UI</span>
            <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
              ·
            </span>
            <Link
              to={getLocalizedAboutRoute(locale)}
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {copy.nav.about}
            </Link>
            <span aria-hidden="true" className="text-[var(--tone-border-strong)] sm:hidden">
              ·
            </span>
            <a
              href="https://github.com/realchendahuang/tonenote"
              target="_blank"
              rel="noreferrer"
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] sm:hidden"
            >
              GitHub
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <a
              href="/r/tone/registry.json"
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              /r/tone/registry.json
            </a>
            <a
              href="/llms.txt"
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              /llms.txt
            </a>
            <a
              href="/mcp"
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              /mcp
            </a>
            <span className="tone-tabular">MIT</span>
          </div>
        </div>
      </footer>
      <React.Suspense fallback={null}>
        <GlobalCommandMenu />
      </React.Suspense>
    </div>
  );
}
