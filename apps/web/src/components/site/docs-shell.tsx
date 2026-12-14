import {
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { Link, useRouterState } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUp, ChevronRight } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX, COMPONENT_CATEGORIES } from "@/components/docs/catalog-index";
import { SiteCodeBlock } from "@/components/site/code";
import { Stage, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  stripLocalePrefix,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Left Sticky Sidebar (248px)
 * ========================================================================== */

const SIDEBAR_ROW = (active: boolean) =>
  `tone-focus relative flex h-8 items-center gap-2 rounded-[var(--tone-radius-sm)] pr-2 pl-3 transition-colors duration-[var(--tone-dur-micro)] ${
    active
      ? "font-medium text-[var(--tone-ink)] before:pointer-events-none before:absolute before:inset-y-1.5 before:left-0 before:w-[2px] before:rounded-full before:bg-[var(--tone-accent)]"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
  }`;

const FLAGSHIP_SLUGS = new Set(LIQUID_GLASS_SHOWCASE.map((item) => item.slug));

export function DocsSidebar({
  activeSlug,
  onPreloadSlug,
}: {
  activeSlug?: string;
  onPreloadSlug?: (slug: string) => void;
}) {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const stripped = stripLocalePrefix(pathname);
  const onIndex = !activeSlug && stripped === "/components";
  const onSystem = stripped.startsWith("/system");

  const systemGroups = React.useMemo(
    () =>
      COMPONENT_CATEGORIES.map((cat) => ({
        cat,
        items: COMPONENT_CATALOG_INDEX.filter(
          (entry) => entry.category === cat.id && !FLAGSHIP_SLUGS.has(entry.slug)
        ),
      })).filter((g) => g.items.length > 0),
    []
  );

  const activeCategoryId = React.useMemo(() => {
    if (!activeSlug) return null;
    const hit = systemGroups.find((g) => g.items.some((entry) => entry.slug === activeSlug));
    return hit?.cat.id ?? null;
  }, [activeSlug, systemGroups]);

  const [openCategories, setOpenCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );

  React.useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
  }, [activeCategoryId]);

  const toggleCategory = React.useCallback((id: string) => {
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <aside className="tone-vt-persist-sidebar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] hidden h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav
        aria-label={isZh ? "文档目录" : "Documentation"}
        className="tone-no-scrollbar flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain px-1 py-1 text-[length:var(--tone-text-caption)]"
      >
        {/* Group 1: Get Started */}
        <div className="flex flex-col gap-0.5">
          <div className="pb-1.5 pl-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "起步" : "Get started"}
          </div>
          <Link to={getLocalizedComponentsRoute(locale)} className={SIDEBAR_ROW(onIndex)}>
            <span className="truncate">{isZh ? "介绍与总览" : "Introduction"}</span>
          </Link>
          <Link to={getLocalizedSystemRoute(locale)} className={SIDEBAR_ROW(onSystem)}>
            <span className="truncate">{isZh ? "设计系统" : "Design System"}</span>
          </Link>
          <button
            type="button"
            onClick={() => openDeliveryFor("tone")}
            className={`${SIDEBAR_ROW(false)} cursor-pointer text-left`}
          >
            <span className="truncate">{isZh ? "给 AI 用" : "For AI"}</span>
          </button>
        </div>

        {/* Group 2: Core Interactive Components */}
        <div className="flex flex-col gap-0.5">
          <div className="pb-1.5 pl-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "核心组件" : "Components"}
          </div>
          {LIQUID_GLASS_SHOWCASE.map((item) => {
            const active = activeSlug === item.slug;
            return (
              <Link
                key={item.slug}
                to={getLocalizedComponentDetailRoute(locale)}
                params={{ name: item.slug }}
                onPointerEnter={() => onPreloadSlug?.(item.slug)}
                onFocus={() => onPreloadSlug?.(item.slug)}
                className={SIDEBAR_ROW(active)}
              >
                <span className="truncate">{item.title[locale]}</span>
              </Link>
            );
          })}
        </div>

        {/* Group 3: Full Tone System Catalog (Collapsible per category so sidebar stays calm) */}
        <div className="flex flex-col gap-1">
          <div className="pb-1 pl-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "全部组件" : "Full system"}
          </div>
          {systemGroups.map(({ cat, items }) => {
            const isOpen = openCategories[cat.id] ?? false;
            const panelId = `docs-sidebar-cat-${cat.id}`;
            return (
              <div key={cat.id} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleCategory(cat.id)}
                  className="tone-focus flex h-8 w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] pr-2 pl-3 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <span className="truncate">{isZh ? cat.labelZh : cat.labelEn}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className={`size-3 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ${
                      isOpen ? "rotate-90" : ""
                    }`}
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </button>
                <ToneCollapse id={panelId} open={isOpen} innerClassName="pt-0.5">
                  <div className="ml-3 flex flex-col gap-0.5 border-l border-[var(--tone-border)] pl-2">
                    {items.map((entry) => (
                      <Link
                        key={entry.slug}
                        to={getLocalizedComponentDetailRoute(locale)}
                        params={{ name: entry.slug }}
                        onPointerEnter={() => onPreloadSlug?.(entry.slug)}
                        onFocus={() => onPreloadSlug?.(entry.slug)}
                        className={SIDEBAR_ROW(activeSlug === entry.slug)}
                      >
                        <span className="truncate">{isZh ? entry.nameZh : entry.name}</span>
                      </Link>
                    ))}
                  </div>
                </ToneCollapse>
              </div>
            );
          })}
        </div>

        {/* Group 4: Resources */}
        <div className="flex flex-col gap-0.5">
          <div className="pb-1.5 pl-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {isZh ? "资源" : "Resources"}
          </div>
          <a href="/r/tone/llms.txt" className={SIDEBAR_ROW(false)}>
            <span className="font-mono text-[length:var(--tone-text-sm)]">llms.txt</span>
          </a>
          <a href="/r/tone/registry.json" className={SIDEBAR_ROW(false)}>
            <span className="font-mono text-[length:var(--tone-text-sm)]">registry.json</span>
          </a>
        </div>
      </nav>
    </aside>
  );
}

/* ==========================================================================
 * 3-Column Docs Shell (Sidebar + Main Article/Grid)
 * ========================================================================== */

export function DocsShell({
  activeSlug,
  onPreloadSlug,
  children,
}: {
  activeSlug?: string;
  onPreloadSlug?: (slug: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}
    >
      <DocsSidebar activeSlug={activeSlug} onPreloadSlug={onPreloadSlug} />
      <main className="tone-vt-main flex min-w-0 flex-1">{children}</main>
    </div>
  );
}

/* ==========================================================================
 * Right Sticky Table of Contents ("On this page") with Animated Active Rail
 * ========================================================================== */

export interface TocItem {
  id: string;
  label: string;
}

export function DocsToc({
  items,
  locale,
  after,
}: {
  items: readonly TocItem[];
  locale: Locale;
  after?: React.ReactNode;
}) {
  const [active, setActive] = React.useState<string | null>(items[0]?.id ?? null);
  const [mark, setMark] = React.useState<{ y: number; h: number } | null>(null);
  const listRef = React.useRef<HTMLUListElement | null>(null);

  React.useEffect(() => {
    const els = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    setActive((prev) => (prev && els.some((e) => e.id === prev) ? prev : els[0]!.id));
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-88px 0px -60% 0px" }
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [items]);

  React.useLayoutEffect(() => {
    const anchor = listRef.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`);
    setMark(anchor ? { y: anchor.offsetTop, h: anchor.offsetHeight } : null);
  }, [active, items]);

  if (items.length < 2) return null;

  return (
    <aside className="tone-no-scrollbar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] -mx-1 hidden h-fit max-h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <div className="pb-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
        {locale === "zh" ? "本页导航" : "On this page"}
      </div>
      <ul
        ref={listRef}
        className="relative flex flex-col border-l border-[var(--tone-border)] text-[length:var(--tone-text-caption)]"
      >
        {mark && (
          <span
            aria-hidden="true"
            className="absolute top-0 -left-px w-[1.5px] rounded-full bg-[var(--tone-accent)] transition-[translate,height] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h }}
          />
        )}
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-toc={item.id}
              aria-current={active === item.id ? "location" : undefined}
              className={`tone-focus block rounded-r-[var(--tone-radius-sm)] py-1 pl-3 transition-colors duration-[var(--tone-dur-micro)] ${
                active === item.id
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#content"
        className="tone-focus mt-5 inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
      >
        <ArrowUp aria-hidden="true" className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
        <span>{locale === "zh" ? "返回顶部" : "Back to top"}</span>
      </a>
      {after}
    </aside>
  );
}

export function DocPreviewFrame({
  filename,
  code,
  locale,
  children,
}: {
  filename: string;
  code: string;
  locale: Locale;
  tempo?: boolean;
  children: React.ReactNode;
}) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.micro,
    ease: TONE_EASE_OUT,
  });
  const groupId = React.useId();

  return (
    <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex h-11 items-stretch border-b border-[var(--tone-border)] px-3">
        <LayoutGroup id={`doc-preview-${groupId}`}>
          <div role="tablist" aria-label={filename} className="inline-flex items-stretch gap-1">
            {(
              [
                { id: "preview", label: isZh ? "预览" : "Preview" },
                { id: "code", label: isZh ? "代码" : "Code" },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={`tone-focus relative inline-flex h-11 cursor-pointer items-center px-2.5 text-[length:var(--tone-text-caption)] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  <span className="relative z-10">{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="doc-preview-tab-underline"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full bg-[var(--tone-ink)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <motion.div
        animate={{ opacity: tab === "preview" ? 1 : 0 }}
        transition={fadeTransition}
        className={tab === "preview" ? "" : "hidden"}
      >
        <Stage className="min-h-[340px] p-6 has-[>[data-bleed]]:px-0! sm:p-12">{children}</Stage>
      </motion.div>

      {tab === "code" ? (
        <motion.div
          key="code-pane"
          initial={motionMode === "instant" ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={fadeTransition}
        >
          <SiteCodeBlock code={code} locale={locale} bare />
        </motion.div>
      ) : null}
    </div>
  );
}
