import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  TONE_SPRING_SNAPPY,
  ToneMotionRoot,
  ToneScrollHeader,
  useToneGlassGlint,
} from "@/components/tone-chrome";
import { ToneNoteWordmark } from "@/components/tonenote-logo";
import { getGalleryCopy } from "@/lib/i18n";
import { stripLocalePrefix } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type NavItemId = "brands" | "themes" | "about";

interface NavItem {
  id: NavItemId;
  label: string;
  to: "/$lang" | "/$lang/themes" | "/$lang/about";
}

function resolveActiveNav(pathname: string): NavItemId {
  const stripped = stripLocalePrefix(pathname);
  if (stripped.startsWith("/themes")) return "themes";
  if (stripped.startsWith("/about")) return "about";
  return "brands";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, setLocale, setGalleryToolbarHost } = useGallery();
  const copy = getGalleryCopy(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const activeNav = resolveActiveNav(pathname);
  const [hoveredNav, setHoveredNav] = React.useState<NavItemId | null>(null);
  const langGlint = useToneGlassGlint(true);

  const navItems: NavItem[] = [
    { id: "brands", label: copy.nav.brands, to: "/$lang" },
    { id: "themes", label: copy.nav.themes, to: "/$lang/themes" },
    { id: "about", label: copy.nav.about, to: "/$lang/about" },
  ];

  return (
    <ToneMotionRoot>
      <div
        style={{
          backgroundColor: "var(--tone-bg)",
          color: "var(--tone-ink)",
          fontFamily: "var(--tone-font-sans)",
          fontSize: "var(--tone-text-base)",
        }}
        className="flex min-h-dvh flex-col overflow-x-clip antialiased"
      >
        {/* Flush at scroll rest -> floats smoothly into Apple Liquid Glass on scroll */}
        <ToneScrollHeader className="z-40">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:px-6">
            <Link
              to="/$lang"
              params={{ lang: locale }}
              className="tone-focus inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)]"
            >
              <ToneNoteWordmark locale={locale} />
            </Link>

            {/* Desktop Primary Navigation (Tone UI Liquid Glass Segmented Rail) */}
            <LayoutGroup id="app-shell-desktop-nav">
              <nav
                onMouseLeave={() => setHoveredNav(null)}
                aria-label={locale === "zh" ? "主导航" : "Primary navigation"}
                className="tone-chrome-glass relative hidden items-center gap-0.5 rounded-[var(--tone-radius-pill)] border p-[3px] md:inline-flex"
              >
                {navItems.map((item) => {
                  const active = activeNav === item.id;
                  const hovered = hoveredNav === item.id && !active;
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      params={{ lang: locale }}
                      aria-current={active ? "page" : undefined}
                      onMouseEnter={() => setHoveredNav(item.id)}
                      className={[
                        "tone-focus relative inline-flex h-[calc(var(--tone-control-h)-8px)] items-center justify-center rounded-[var(--tone-radius-pill)] px-3 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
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
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </LayoutGroup>

            {/* Right Gallery Controls Portal + Utilities */}
            <div className="flex shrink-0 items-center gap-2.5 text-[length:var(--tone-text-sm)]">
              <div
                ref={setGalleryToolbarHost}
                className="hidden items-center gap-2 empty:hidden md:flex"
              />

              <button
                type="button"
                onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
                onPointerMove={langGlint.onPointerMove}
                onPointerLeave={langGlint.onPointerLeave}
                aria-label="Toggle language"
                className="tone-glass-btn tone-glass-interactive tone-pressable tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-2.5 text-[11px] font-medium"
              >
                {locale === "zh" ? "EN" : "中文"}
              </button>

              <a
                href="https://github.com/realchendahuang/tonenote"
                target="_blank"
                rel="noreferrer"
                className="tone-focus tone-touch-target inline-flex h-8 items-center rounded-[var(--tone-radius-pill)] px-1.5 font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                GitHub
              </a>
            </div>
          </div>

          {/* Mobile Horizontal Menu Strip */}
          <LayoutGroup id="app-shell-mobile-nav">
            <nav
              className="tone-no-scrollbar tone-scroll-fade-r flex items-center gap-1 overflow-x-auto border-t border-[var(--tone-border-subtle)] px-5 py-2 md:hidden"
              aria-label={locale === "zh" ? "移动主导航" : "Mobile navigation"}
            >
              {navItems.map((item) => {
                const active = activeNav === item.id;
                return (
                  <Link
                    key={item.id}
                    to={item.to}
                    params={{ lang: locale }}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "tone-focus tone-touch-target relative inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-pill)] px-3 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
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

        <main className="mx-auto w-full max-w-6xl flex-1 px-5 pt-6 pb-20 sm:px-6 sm:pt-8 sm:pb-24">
          {children}
        </main>

        <footer
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="mt-16 border-t border-[var(--tone-border)] py-8 text-[var(--tone-ink-faint)]"
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
            <span className="font-medium text-[var(--tone-ink-secondary)]">ToneNote</span>
            <div
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="flex items-center gap-5"
            >
              <a
                href="/llms.txt"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                /llms.txt
              </a>
              <a
                href="/api/systems.json"
                className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                /api/systems.json
              </a>
              <span>MIT</span>
            </div>
          </div>
        </footer>
      </div>
    </ToneMotionRoot>
  );
}
