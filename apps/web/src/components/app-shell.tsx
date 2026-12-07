import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/primitives";
import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Search, Sparkles, Sun } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { ToneNoteMark, ToneNoteWordmark } from "@/components/tonenote-logo";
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

function GitHubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, mode, toggleMode, openDeliveryFor } = useGallery();
  const copy = getGalleryCopy(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const activeNav = resolveActiveNav(pathname);
  const themeBtnRef = React.useRef<HTMLButtonElement | null>(null);

  const navItems: NavItem[] = [
    { id: "overview", label: copy.nav.overview, to: getLocalizedHomeRoute(locale) },
    { id: "foundations", label: copy.nav.foundations, to: getLocalizedFoundationsRoute(locale) },
    { id: "components", label: copy.nav.components, to: getLocalizedComponentsRoute(locale) },
    { id: "showcases", label: copy.nav.showcases, to: getLocalizedShowcasesRoute(locale) },
  ];

  const isHome = activeNav === "overview";

  return (
    <div className="min-h-dvh overflow-x-clip bg-[var(--tone-bg)] font-sans text-[var(--tone-ink)] antialiased">
      {/* Razor-clean architectural studio frame with 1px vertical rails */}
      <div className="mx-auto flex min-h-dvh w-full max-w-[1320px] flex-col xl:border-x xl:border-[var(--tone-rail,var(--tone-border))]">
        {/* Quiet Monochrome Architectural Header — Independent -z-10 4-Slice Progressive Blur Layer */}
        <header className="sticky top-0 isolate z-40 border-b border-[var(--tone-rail,var(--tone-border))]">
          <div aria-hidden="true" data-tone-glass-skip="" className="tone-edge-blur-top">
            <span className="tone-edge-blur-slice" />
            <span className="tone-edge-blur-slice" />
            <span className="tone-edge-blur-slice" />
            <span className="tone-edge-blur-slice" />
          </div>

          {/* 7px architectural corner rivets at rail intersections */}
          <span
            aria-hidden="true"
            className="tone-arch-rivet absolute -bottom-[4px] -left-[4px] hidden xl:block"
          />
          <span
            aria-hidden="true"
            className="tone-arch-rivet absolute -right-[4px] -bottom-[4px] hidden xl:block"
          />

          <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-6">
            <Link
              to={getLocalizedHomeRoute(locale)}
              className="tone-focus inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] py-1 transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
            >
              <ToneNoteWordmark />
            </Link>

            {/* Centered Quiet Architectural Navigation Pill with Sliding Indicator */}
            <LayoutGroup id="app-shell-nav-indicator">
              <nav
                aria-label={locale === "zh" ? "主导航" : "Primary navigation"}
                className="hidden items-center gap-0.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-1.5 py-1 md:inline-flex"
              >
                {navItems.map((item) => {
                  const active = activeNav === item.id;
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      aria-current={active ? "page" : undefined}
                      className={[
                        "tone-focus relative inline-flex h-7 items-center justify-center rounded-full px-3.5 text-[13px] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "font-medium text-[var(--tone-ink)]"
                          : "font-normal text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {active ? (
                        <motion.span
                          layoutId="app-shell-nav-active"
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-full bg-[var(--tone-bg-subtle)]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* Minimal Quiet Right Utilities */}
            <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <button
                type="button"
                onClick={dispatchOpenCommand}
                aria-label={locale === "zh" ? "打开快捷搜索" : "Open command search"}
                className="tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center gap-2 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-3 text-xs text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">{locale === "zh" ? "搜索" : "Search"}</span>
                <kbd className="tone-tabular hidden font-mono text-[10px] text-[var(--tone-ink-faint)] sm:inline">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => openDeliveryFor("tone")}
                aria-label={locale === "zh" ? "给 AI 用" : "For AI"}
                className="tone-focus tone-touch-target hidden h-8 cursor-pointer items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] lg:inline-flex"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--tone-accent)]" />
                <span>{locale === "zh" ? "给 AI 用" : "For AI"}</span>
              </button>

              <a
                href="https://github.com/realchendahuang/tonenote"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="tone-focus tone-touch-target hidden h-8 w-8 items-center justify-center rounded-full text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] sm:inline-flex"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
                aria-label="Toggle language"
                className="tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center justify-center rounded-full px-2 font-mono text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
              >
                {locale === "zh" ? "EN" : "中文"}
              </button>

              <button
                ref={themeBtnRef}
                type="button"
                onClick={() => toggleMode(themeBtnRef.current)}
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
                className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
              >
                {mode === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Compact Mobile Navigation Row */}
          <nav
            className="tone-no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-[var(--tone-rail,var(--tone-border-subtle))] px-4 py-1.5 md:hidden"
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
                    "tone-focus inline-flex h-7 flex-1 shrink-0 items-center justify-center rounded-full px-3 text-[12.5px] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "bg-[var(--tone-bg-subtle)] font-medium text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main
          className={[
            "mx-auto w-full max-w-[1240px] flex-1 px-4 pb-20 sm:px-6 sm:pb-24",
            isHome ? "pt-0" : "pt-6 sm:pt-8",
          ].join(" ")}
        >
          {children}
        </main>

        <footer className="relative mt-auto border-t border-[var(--tone-rail,var(--tone-border))] py-7 text-[13px] text-[var(--tone-ink-muted)]">
          <span
            aria-hidden="true"
            className="tone-arch-rivet absolute -top-[4px] -left-[4px] hidden xl:block"
          />
          <span
            aria-hidden="true"
            className="tone-arch-rivet absolute -top-[4px] -right-[4px] hidden xl:block"
          />

          <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
            <div className="flex items-center gap-2.5">
              <ToneNoteMark size={16} className="shrink-0 opacity-85" />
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
              <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
                ·
              </span>
              <a
                href="https://github.com/realchendahuang/tonenote"
                target="_blank"
                rel="noreferrer"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                GitHub
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
              <a
                href="/r/tone/registry.json"
                target="_blank"
                rel="noreferrer"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                /r/tone/registry.json
              </a>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noreferrer"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                /llms.txt
              </a>
              <a
                href="/mcp"
                target="_blank"
                rel="noreferrer"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                /mcp
              </a>
              <span className="tone-tabular">MIT</span>
            </div>
          </div>
        </footer>
      </div>

      <React.Suspense fallback={null}>
        <GlobalCommandMenu />
      </React.Suspense>
    </div>
  );
}
