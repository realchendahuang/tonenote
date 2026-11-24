import { Link, useRouterState } from "@tanstack/react-router";
import * as React from "react";
import { ToneNoteWordmark } from "@/components/tonenote-logo";
import { getGalleryCopy } from "@/lib/i18n";
import { stripLocalePrefix } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

type NavItemId = "systems" | "compare" | "playground" | "about";

interface NavItem {
  id: NavItemId;
  label: string;
  to: "/$lang" | "/$lang/compare" | "/$lang/playground" | "/$lang/about";
}

function resolveActiveNav(pathname: string): NavItemId {
  const stripped = stripLocalePrefix(pathname);
  if (stripped.startsWith("/compare")) return "compare";
  if (stripped.startsWith("/playground")) return "playground";
  if (stripped.startsWith("/about")) return "about";
  return "systems";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { locale, setLocale } = useGallery();
  const copy = getGalleryCopy(locale);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const activeNav = resolveActiveNav(pathname);

  const navItems: NavItem[] = [
    { id: "systems", label: copy.nav.systems, to: "/$lang" },
    { id: "compare", label: copy.nav.compare, to: "/$lang/compare" },
    { id: "playground", label: copy.nav.playground, to: "/$lang/playground" },
    { id: "about", label: copy.nav.about, to: "/$lang/about" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[var(--gallery-bg)] text-[var(--gallery-ink)]">
      {/* Quiet Museum TopBar — Left Wordmark · Center Navigation · Right Utility */}
      <header className="sticky top-0 z-40 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-15 max-w-6xl items-center justify-between gap-4 px-6">
          <Link
            to="/$lang"
            params={{ lang: locale }}
            className="inline-flex shrink-0 items-center rounded-[6px] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--gallery-bg)] focus-visible:outline-none"
          >
            <ToneNoteWordmark locale={locale} />
          </Link>

          {/* Desktop Primary Navigation */}
          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label={locale === "zh" ? "主导航" : "Primary navigation"}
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
                    "whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-all duration-150",
                    active
                      ? "bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                      : "text-[var(--gallery-muted)] hover:bg-[var(--gallery-subtle)]/75 hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Utilities */}
          <div className="flex shrink-0 items-center gap-4 text-xs">
            <button
              type="button"
              onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
              aria-label="Toggle language"
              className="rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)]/80 px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
            >
              {locale === "zh" ? "EN" : "中文"}
            </button>

            <a
              href="https://github.com/realchendahuang/tonenote"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)]"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Mobile Horizontal Menu Strip */}
        <nav
          className="no-scrollbar flex items-center gap-1 overflow-x-auto border-t border-[var(--gallery-border)]/70 px-6 py-2 md:hidden"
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
                  "shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs transition-all duration-150",
                  active
                    ? "bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                    : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-6 pb-16 sm:pt-8 sm:pb-20">
        {children}
      </main>

      <footer className="mt-16 border-t border-[var(--gallery-border)] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-xs text-[var(--gallery-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-[var(--gallery-secondary)]">
              {locale === "zh" ? "ToneNote · 氛围手册" : "ToneNote"}
            </span>
            <span aria-hidden="true" className="text-[var(--gallery-faint)]">
              ·
            </span>
            <span>{copy.brand.slogan}</span>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a href="/llms.txt" className="transition-colors hover:text-[var(--gallery-ink)]">
              /llms.txt
            </a>
            <a
              href="/api/systems.json"
              className="transition-colors hover:text-[var(--gallery-ink)]"
            >
              /api/systems.json
            </a>
            <span className="text-[var(--gallery-faint)]">MIT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
