import {
  ToneLiquidSwitch,
  setToneGlassTempo,
  useGlassTempo,
} from "@registry/systems/brands/tone/modules/glass-liquid";
import { Link, useRouterState } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowRight, ArrowUp, ChevronRight } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG, COMPONENT_CATEGORIES } from "@/components/docs/component-catalog";
import { SiteCodeBlock } from "@/components/site/code";
import { Stage, column } from "@/components/site/frame";
import { FLAGSHIP_LIQUID_DEMOS } from "@/components/site/liquid-demos";
import {
  LIQUID_GLASS_SHOWCASE,
  type LiquidShowcaseMeta,
} from "@/components/site/liquid-glass-catalog";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
  stripLocalePrefix,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Left Sticky Sidebar (248px)
 * ========================================================================== */

const SIDEBAR_ROW = (active: boolean) =>
  `relative flex h-8 items-center gap-2 rounded-lg pr-2 pl-3 transition-colors duration-150 focus-visible:outline-offset-[-2px] ${
    active
      ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
      : "text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]"
  }`;

const FLAGSHIP_SLUGS = new Set(LIQUID_GLASS_SHOWCASE.map((item) => item.slug));

export function DocsSidebar({ activeSlug }: { activeSlug?: string }) {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const stripped = stripLocalePrefix(pathname);
  const onIndex = !activeSlug && stripped === "/components";
  const onFoundations = stripped.startsWith("/foundations");
  const onShowcases = stripped.startsWith("/showcases");

  const systemGroups = React.useMemo(
    () =>
      COMPONENT_CATEGORIES.map((cat) => ({
        cat,
        items: COMPONENT_CATALOG.filter(
          (entry) => entry.category === cat.id && !FLAGSHIP_SLUGS.has(entry.slug)
        ),
      })).filter((g) => g.items.length > 0),
    []
  );

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-[248px] shrink-0 flex-col py-8 pr-4 pl-4 lg:flex">
      <nav
        aria-label={isZh ? "文档目录" : "Documentation"}
        className="flex min-h-0 flex-1 [scrollbar-width:thin] flex-col gap-7 overflow-y-auto overscroll-contain text-[length:var(--text-ui)]"
      >
        {/* Group 1: Get Started */}
        <div className="flex flex-col gap-0.5">
          <p className="pb-2 pl-3 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
            {isZh ? "起步" : "Get started"}
          </p>
          <Link to={getLocalizedComponentsRoute(locale)} className={SIDEBAR_ROW(onIndex)}>
            <span className="truncate">{isZh ? "介绍与总览" : "Introduction"}</span>
          </Link>
          <Link to={getLocalizedFoundationsRoute(locale)} className={SIDEBAR_ROW(onFoundations)}>
            <span className="truncate">{isZh ? "设计规范与光学" : "Foundations"}</span>
          </Link>
          <Link to={getLocalizedShowcasesRoute(locale)} className={SIDEBAR_ROW(onShowcases)}>
            <span className="truncate">{isZh ? "完整界面示例" : "Examples"}</span>
          </Link>
          <button
            type="button"
            onClick={() => openDeliveryFor("tone")}
            className={`${SIDEBAR_ROW(false)} cursor-pointer text-left`}
          >
            <span className="truncate">{isZh ? "给 AI 助手用" : "For AI agents"}</span>
          </button>
        </div>

        {/* Group 2: Liquid Glass Flagship Set */}
        <div className="flex flex-col gap-0.5">
          <p className="pb-2 pl-3 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
            {isZh ? "液态玻璃组件" : "Components"}
          </p>
          {LIQUID_GLASS_SHOWCASE.map((item) => {
            const active = activeSlug === item.slug;
            return (
              <Link
                key={item.slug}
                to={getLocalizedComponentDetailRoute(locale)}
                params={{ name: item.slug }}
                className={SIDEBAR_ROW(active)}
              >
                <span className="truncate">
                  {isZh ? item.title.zh.replace(/\s+\S+$/, "") : item.title.en}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Group 3: Full Tone System Catalog (Collapsible per category so sidebar stays calm) */}
        <div className="flex flex-col gap-1">
          <p className="pb-1 pl-3 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
            {isZh ? "完整组件体系" : "Full system"}
          </p>
          {systemGroups.map(({ cat, items }) => {
            const hasActive = items.some((entry) => entry.slug === activeSlug);
            return (
              <details key={cat.id} open={hasActive} className="disclose group/cat">
                <summary className="flex h-8 cursor-pointer list-none items-center justify-between rounded-lg pr-2 pl-3 text-[length:var(--text-ui)] text-[var(--site-muted-fg)] transition-colors hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]">
                  <span className="truncate">{isZh ? cat.labelZh : cat.labelEn}</span>
                  <ChevronRight
                    className="size-3 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-open/cat:rotate-90"
                    strokeWidth={1.75}
                  />
                </summary>
                <div className="mt-0.5 ml-3 flex flex-col gap-0.5 border-l border-[var(--site-border)] pl-2">
                  {items.map((entry) => (
                    <Link
                      key={entry.slug}
                      to={getLocalizedComponentDetailRoute(locale)}
                      params={{ name: entry.slug }}
                      className={SIDEBAR_ROW(activeSlug === entry.slug)}
                    >
                      <span className="truncate">{isZh ? entry.nameZh : entry.name}</span>
                    </Link>
                  ))}
                </div>
              </details>
            );
          })}
        </div>

        {/* Group 4: Resources */}
        <div className="flex flex-col gap-0.5">
          <p className="pb-2 pl-3 text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
            {isZh ? "资源" : "Resources"}
          </p>
          <a href="/r/tone/llms.txt" className={SIDEBAR_ROW(false)}>
            <span className="font-mono text-[length:var(--text-caption)]">llms.txt</span>
          </a>
          <a href="/r/tone/registry.json" className={SIDEBAR_ROW(false)}>
            <span className="font-mono text-[length:var(--text-caption)]">registry.json</span>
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
  children,
}: {
  activeSlug?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:pl-0 xl:gap-14`}
    >
      <DocsSidebar activeSlug={activeSlug} />
      <main className="flex min-w-0 flex-1">{children}</main>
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
    <aside className="sticky top-16 -mx-1 hidden h-fit max-h-[calc(100dvh-4rem)] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <p className="pb-3 text-[length:var(--text-caption)] font-medium text-[var(--site-faint)]">
        {locale === "zh" ? "本页导航" : "On this page"}
      </p>
      <ul
        ref={listRef}
        className="relative flex flex-col border-l border-[var(--site-border)] text-[length:var(--text-ui)]"
      >
        {mark && (
          <span
            aria-hidden="true"
            className="absolute top-0 -left-px w-px bg-[var(--site-fg)] transition-[translate,height] duration-200 ease-[var(--ease-out)] motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h }}
          />
        )}
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-toc={item.id}
              aria-current={active === item.id ? "location" : undefined}
              className={`block py-1 pl-3 transition-colors duration-150 ${
                active === item.id
                  ? "text-[var(--site-fg)]"
                  : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <a
        href="#content"
        className="mt-5 inline-flex items-center gap-1.5 text-[length:var(--text-caption)] text-[var(--site-faint)] transition-colors hover:text-[var(--site-fg)]"
      >
        <ArrowUp aria-hidden="true" className="size-3" strokeWidth={1.75} />
        <span>{locale === "zh" ? "返回顶部" : "Back to top"}</span>
      </a>
      {after}
    </aside>
  );
}

/* ==========================================================================
 * Preview | Code Frame with Real WebGL2 Quick TempoSwitch
 * ========================================================================== */

function TempoSwitch({ locale }: { locale: Locale }) {
  const tempo = useGlassTempo();
  React.useEffect(() => () => setToneGlassTempo("default"), []);
  return (
    <div
      title={
        locale === "zh"
          ? "开启后加快玻璃切换与文字展开节拍"
          : "Play glass swaps and menus at quick tempo"
      }
      className="flex items-center gap-2 pr-1"
    >
      <ToneLiquidSwitch
        checked={tempo === "quick"}
        onCheckedChange={(on) => setToneGlassTempo(on ? "quick" : "default")}
        size="sm"
        activeColor="#ff9500"
        aria-label={locale === "zh" ? "快速节拍" : "Quick tempo"}
      />
      <span className="text-[length:var(--text-caption)] font-medium text-[var(--site-muted-fg)]">
        {locale === "zh" ? "快速" : "Quick"}
      </span>
    </div>
  );
}

export function DocPreviewFrame({
  filename,
  code,
  locale,
  tempo = false,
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

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--site-border)] bg-[var(--site-bg)]">
      <div className="flex h-11 items-center gap-1 border-b border-[var(--site-border)] px-2">
        <div role="tablist" aria-label={filename} className="inline-flex items-center gap-0.5">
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
                className={`h-7 press cursor-pointer rounded-md px-2.5 text-[length:var(--text-ui)] font-medium ${
                  active
                    ? "bg-[var(--site-muted)] text-[var(--site-fg)]"
                    : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {tempo && (
          <div className="ml-auto">
            <TempoSwitch locale={locale} />
          </div>
        )}
      </div>

      {/* Preview stays mounted so WebGL2 glass state survives peeking at the code tab */}
      <div className={tab === "preview" ? "" : "hidden"}>
        <Stage className="min-h-[340px] p-6 has-[>[data-bleed]]:px-0! sm:p-12">{children}</Stage>
      </div>

      {tab === "code" && <SiteCodeBlock code={code} locale={locale} bare />}
    </div>
  );
}

/* ==========================================================================
 * Live Component Tile Grid
 * ========================================================================== */

function LiveShowcaseTile({
  item,
  locale,
  index,
  wide = false,
}: {
  item: LiquidShowcaseMeta;
  locale: Locale;
  index: number;
  wide?: boolean;
}) {
  const demo = FLAGSHIP_LIQUID_DEMOS[item.slug];
  const Demo = demo?.Component;
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = React.useState(index < 3);

  React.useEffect(() => {
    if (mounted) return;
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return (
    <article
      className={`group/tile @container relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-[var(--site-stage)] ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      <div
        ref={stageRef}
        data-tone-liquid-stage=""
        className={`flex w-full flex-1 items-center justify-center pt-14 pb-2 has-[>[data-bleed]]:px-0! sm:pt-20 sm:pb-6 ${
          wide
            ? "min-h-[320px] px-5 sm:min-h-[440px] sm:px-6"
            : "min-h-[280px] px-5 sm:min-h-[400px] sm:px-6"
        }`}
      >
        {mounted && Demo ? <Demo locale={locale} /> : null}
      </div>

      <Link
        to={getLocalizedComponentDetailRoute(locale)}
        params={{ name: item.slug }}
        aria-label={`${locale === "zh" ? "打开组件" : "Open"}: ${item.title[locale]}`}
        className="group/link relative flex items-center justify-between gap-6 px-7 pt-4 pb-6"
      >
        <span className="min-w-0 truncate text-[19px] leading-tight font-semibold tracking-[-0.02em] text-[var(--site-fg)]">
          {item.title[locale]}
        </span>
        <span
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--site-fg)]/[0.06] text-[var(--site-fg)] transition-[background-color,translate] duration-150 group-hover/link:bg-[var(--site-fg)]/[0.11] motion-safe:group-hover/link:translate-x-0.5"
        >
          <ArrowRight className="size-4" strokeWidth={1.75} />
        </span>
      </Link>
    </article>
  );
}

/**
 * Hero Live Liquid Glass Tile Grid: Press first at full width,
 * followed by two-by-two generous stages.
 */
export function LiquidComponentGrid({ locale }: { locale: Locale }) {
  const [first, ...rest] = LIQUID_GLASS_SHOWCASE;
  if (!first) return null;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <LiveShowcaseTile item={first} locale={locale} index={0} wide />
      {rest.map((item, idx) => (
        <LiveShowcaseTile
          key={item.slug}
          item={item}
          locale={locale}
          index={idx + 1}
          wide={Boolean(item.wide)}
        />
      ))}
    </div>
  );
}
