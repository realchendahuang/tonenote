import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link, useRouterState } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUp, ChevronRight, Moon, RotateCcw, Sun } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  COMPONENT_CATALOG_INDEX,
  COMPONENT_CATEGORIES,
  type ComponentCategoryId,
} from "@/components/docs/catalog-index";
import { SiteCodeBlock } from "@/components/site/code";
import { Stage, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { getSiteMessages, pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  normalizePathname,
} from "@/lib/locale-url";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Left Sticky Sidebar (248px)
 * ========================================================================== */

const SIDEBAR_ROW = (active: boolean) =>
  `tone-focus relative flex h-8 items-center gap-2 rounded-[var(--tone-radius-sm)] ps-3 pe-2 transition-colors duration-[var(--tone-dur-micro)] ${
    active
      ? "font-medium text-[var(--tone-ink)] before:pointer-events-none before:absolute before:inset-y-1.5 before:start-0 before:w-[2px] before:rounded-full before:bg-[var(--tone-accent)]"
      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
  }`;

const FLAGSHIP_SLUGS = new Set(LIQUID_GLASS_SHOWCASE.map((item) => item.slug));

const CATEGORY_LABELS: Record<ComponentCategoryId, Readonly<Record<Locale, string>>> = {
  core: {
    en: "Core & Motion",
    zh: "基础与交互",
    "zh-tw": "基礎與互動",
    ja: "コアとモーション",
    ko: "코어 및 모션",
    fr: "Base et mouvement",
    de: "Basis & Motion",
    es: "Base y movimiento",
    pt: "Base e movimento",
    ar: "الأساس والحركة",
  },
  form: {
    en: "Forms",
    zh: "表单输入",
    "zh-tw": "表單輸入",
    ja: "フォーム入力",
    ko: "폼 입력",
    fr: "Formulaires",
    de: "Formulare",
    es: "Formularios",
    pt: "Formulários",
    ar: "النماذج والإدخال",
  },
  overlay: {
    en: "Overlays",
    zh: "浮层与弹窗",
    "zh-tw": "浮層與彈窗",
    ja: "オーバーレイ",
    ko: "오버레이",
    fr: "Surcouches",
    de: "Overlays",
    es: "Capas flotantes",
    pt: "Sobreposições",
    ar: "الطبقات العائمة",
  },
  navigation: {
    en: "Navigation & Layout",
    zh: "导航与布局",
    "zh-tw": "導覽與版面配置",
    ja: "ナビゲーションとレイアウト",
    ko: "내비게이션 및 레이아웃",
    fr: "Navigation et mise en page",
    de: "Navigation & Layout",
    es: "Navegación y diseño",
    pt: "Navegação e layout",
    ar: "التنقّل والتخطيط",
  },
  data: {
    en: "Data & Feedback",
    zh: "数据与反馈",
    "zh-tw": "資料與回饋",
    ja: "データとフィードバック",
    ko: "데이터 및 피드백",
    fr: "Données et retours",
    de: "Daten & Feedback",
    es: "Datos y respuestas",
    pt: "Dados e feedback",
    ar: "البيانات والتنبيهات",
  },
  blocks: {
    en: "AI & Blocks",
    zh: "AI 与区块",
    "zh-tw": "AI 與區塊",
    ja: "AI とブロック",
    ko: "AI 및 블록",
    fr: "IA et blocs",
    de: "KI & Blöcke",
    es: "IA y bloques",
    pt: "IA e blocos",
    ar: "الذكاء الاصطناعي والوحدات",
  },
};

export function DocsSidebar({
  activeSlug,
  onPreloadSlug,
}: {
  activeSlug?: string;
  onPreloadSlug?: (slug: string) => void;
}) {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const stripped = normalizePathname(pathname);
  const onIndex = !activeSlug && stripped === "/components";
  const onSystem = stripped === "/system" || stripped.startsWith("/system/");
  const onAi = stripped === "/ai";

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
  const [mountedCategories, setMountedCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );

  React.useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
    setMountedCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
  }, [activeCategoryId]);

  const toggleCategory = React.useCallback((id: string) => {
    setMountedCategories((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  return (
    <aside className="tone-vt-persist-sidebar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] hidden h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[248px] shrink-0 flex-col px-4 py-8 lg:flex">
      <nav
        aria-label={pickLocalized(locale, {
          en: "Documentation",
          zh: "文档目录",
          "zh-tw": "文件目錄",
          ja: "ドキュメント目次",
          ko: "문서 목차",
          fr: "Documentation",
          de: "Dokumentation",
          es: "Documentación",
          pt: "Documentação",
          ar: "دليل التوثيق",
        })}
        className="tone-no-scrollbar flex min-h-0 flex-1 flex-col gap-7 overflow-y-auto overscroll-contain px-1 py-1 text-[length:var(--tone-text-caption)]"
      >
        {/* Group 1: Get Started */}
        <div className="flex flex-col gap-0.5">
          <div className="ps-3 pb-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              en: "Get started",
              zh: "起步",
              "zh-tw": "快速開始",
              ja: "はじめに",
              ko: "시작하기",
              fr: "Démarrage",
              de: "Einstieg",
              es: "Primeros pasos",
              pt: "Primeiros passos",
              ar: "البداية",
            })}
          </div>
          <Link
            to={getLocalizedComponentsRoute(locale)}
            activeOptions={{ exact: true }}
            className={SIDEBAR_ROW(onIndex)}
          >
            <span className="truncate">
              {pickLocalized(locale, {
                en: "Introduction",
                zh: "介绍与总览",
                "zh-tw": "介紹與總覽",
                ja: "はじめに・概要",
                ko: "소개 및 개요",
                fr: "Introduction",
                de: "Einführung",
                es: "Introducción",
                pt: "Introdução",
                ar: "مقدمة ونظرة عامة",
              })}
            </span>
          </Link>
          <Link
            to={getLocalizedSystemRoute(locale)}
            activeOptions={{ exact: true }}
            className={SIDEBAR_ROW(onSystem)}
          >
            <span className="truncate">{messages.notFound.ctaSystem}</span>
          </Link>
          <Link
            to={getLocalizedAiRoute(locale)}
            activeOptions={{ exact: true }}
            className={SIDEBAR_ROW(onAi)}
          >
            <span className="truncate">{messages.commandMenu.forAi}</span>
          </Link>
        </div>

        {/* Group 2: Core Interactive Components */}
        <div className="flex flex-col gap-0.5">
          <div className="ps-3 pb-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              en: "Components",
              zh: "核心组件",
              "zh-tw": "核心元件",
              ja: "主要コンポーネント",
              ko: "핵심 컴포넌트",
              fr: "Composants clés",
              de: "Kernkomponenten",
              es: "Componentes clave",
              pt: "Componentes principais",
              ar: "المكوّنات الأساسية",
            })}
          </div>
          {LIQUID_GLASS_SHOWCASE.map((item) => {
            const active = activeSlug === item.slug;
            return (
              <Link
                key={item.slug}
                to={getLocalizedComponentDetailRoute(locale)}
                params={{ name: item.slug }}
                activeOptions={{ exact: true }}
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
          <div className="ps-3 pb-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              en: "Full system",
              zh: "全部组件",
              "zh-tw": "全部元件",
              ja: "全コンポーネント",
              ko: "전체 컴포넌트",
              fr: "Système complet",
              de: "Alle Komponenten",
              es: "Sistema completo",
              pt: "Sistema completo",
              ar: "جميع المكوّنات",
            })}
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
                  className="tone-focus flex h-8 w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] ps-3 pe-2 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <span className="truncate">{pickLocalized(locale, CATEGORY_LABELS[cat.id])}</span>
                  <ChevronRight
                    aria-hidden="true"
                    className={`tone-rtl-flip size-3 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] ${
                      isOpen ? "rotate-90" : ""
                    }`}
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </button>
                <ToneCollapse id={panelId} open={isOpen} innerClassName="pt-0.5">
                  {isOpen || mountedCategories[cat.id] ? (
                    <div className="ms-3 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
                      {items.map((entry) => (
                        <Link
                          key={entry.slug}
                          to={getLocalizedComponentDetailRoute(locale)}
                          params={{ name: entry.slug }}
                          activeOptions={{ exact: true }}
                          onPointerEnter={() => onPreloadSlug?.(entry.slug)}
                          onFocus={() => onPreloadSlug?.(entry.slug)}
                          className={SIDEBAR_ROW(activeSlug === entry.slug)}
                        >
                          <span className="truncate">{tMeta(entry.nameZh, entry.name)}</span>
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </ToneCollapse>
              </div>
            );
          })}
        </div>

        {/* Group 4: Resources */}
        <div className="flex flex-col gap-0.5">
          <div className="ps-3 pb-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {pickLocalized(locale, {
              en: "Resources",
              zh: "资源",
              "zh-tw": "資源",
              ja: "リソース",
              ko: "리소스",
              fr: "Ressources",
              de: "Ressourcen",
              es: "Recursos",
              pt: "Recursos",
              ar: "الموارد",
            })}
          </div>
          <a
            href="/r/tone/llms.txt"
            target="_blank"
            rel="noreferrer"
            className={SIDEBAR_ROW(false)}
          >
            <span className="font-mono text-[length:var(--tone-text-sm)]">llms.txt</span>
          </a>
          <a
            href="/r/tone/registry.json"
            target="_blank"
            rel="noreferrer"
            className={SIDEBAR_ROW(false)}
          >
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
      className={`${column} flex min-h-[calc(100dvh-4rem)] gap-10 px-4 sm:px-6 lg:ps-0 xl:gap-14`}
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

  useIsomorphicLayoutEffect(() => {
    const anchor = listRef.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`);
    setMark(anchor ? { y: anchor.offsetTop, h: anchor.offsetHeight } : null);
  }, [active, items]);

  if (items.length < 2) return null;

  return (
    <aside className="tone-no-scrollbar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] -mx-1 hidden h-fit max-h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <div className="pb-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
        {pickLocalized(locale, {
          en: "On this page",
          zh: "本页导航",
          "zh-tw": "本頁導覽",
          ja: "このページの内容",
          ko: "이 페이지 목차",
          fr: "Sur cette page",
          de: "Auf dieser Seite",
          es: "En esta página",
          pt: "Nesta página",
          ar: "في هذه الصفحة",
        })}
      </div>
      <ul
        ref={listRef}
        className="relative flex flex-col border-s border-[var(--tone-border)] text-[length:var(--tone-text-caption)]"
      >
        {mark && (
          <span
            aria-hidden="true"
            className="absolute -start-px top-0 w-[1.5px] rounded-full bg-[var(--tone-accent)] transition-[translate,height] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h }}
          />
        )}
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-toc={item.id}
              aria-current={active === item.id ? "location" : undefined}
              className={`tone-focus block rounded-e-[var(--tone-radius-sm)] py-1 ps-3 transition-colors duration-[var(--tone-dur-micro)] ${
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
        <span>
          {pickLocalized(locale, {
            en: "Back to top",
            zh: "返回顶部",
            "zh-tw": "返回頂部",
            ja: "トップへ戻る",
            ko: "맨 위로",
            fr: "Haut de page",
            de: "Nach oben",
            es: "Volver arriba",
            pt: "Voltar ao topo",
            ar: "العودة إلى الأعلى",
          })}
        </span>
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
  const [stageOverride, setStageOverride] = React.useState<"auto" | "light" | "dark">("auto");
  const [replayKey, setReplayKey] = React.useState(0);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const [hostDark, setHostDark] = React.useState(false);
  const motionMode = useToneMotionMode();
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.micro,
    ease: TONE_EASE_OUT,
  });

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const sync = () => {
      const root = document.documentElement;
      setHostDark(
        root.classList.contains("dark") ||
          root.getAttribute("data-tone-mode") === "dark" ||
          root.getAttribute("data-theme") === "dark"
      );
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-tone-mode", "data-theme"],
    });
    return () => obs.disconnect();
  }, []);

  const effectiveDark = stageOverride === "auto" ? hostDark : stageOverride === "dark";
  const isOverridden = stageOverride !== "auto" && effectiveDark !== hostDark;

  const toggleStagePolarity = () => {
    setStageOverride((prev) => {
      const currDark = prev === "auto" ? hostDark : prev === "dark";
      const nextDark = !currDark;
      return nextDark === hostDark ? "auto" : nextDark ? "dark" : "light";
    });
  };

  return (
    <div
      ref={frameRef}
      className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <div className="flex h-12 items-center justify-between gap-1.5 border-b border-[var(--tone-border)] px-3 sm:gap-2">
        <ToneSegmentedControl<"preview" | "code">
          ariaLabel={filename}
          size="sm"
          value={tab}
          onChange={setTab}
          options={[
            {
              value: "preview",
              label: pickLocalized(locale, {
                en: "Preview",
                zh: "预览",
                "zh-tw": "預覽",
                ja: "プレビュー",
                ko: "미리보기",
                fr: "Aperçu",
                de: "Vorschau",
                es: "Vista previa",
                pt: "Prévia",
                ar: "معاينة",
              }),
            },
            {
              value: "code",
              label: pickLocalized(locale, {
                en: "Code",
                zh: "代码",
                "zh-tw": "程式碼",
                ja: "コード",
                ko: "코드",
                fr: "Code",
                de: "Code",
                es: "Código",
                pt: "Código",
                ar: "الشيفرة",
              }),
            },
          ]}
        />

        {tab === "preview" ? (
          <div className="tone-no-print flex shrink-0 items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={toggleStagePolarity}
              aria-label={pickLocalized(locale, {
                en: effectiveDark ? "Preview on light stage" : "Preview on dark stage",
                zh: effectiveDark ? "切换浅色预览舞台" : "切换深色预览舞台",
                "zh-tw": effectiveDark ? "切換淺色預覽舞台" : "切換深色預覽舞台",
                ja: effectiveDark ? "ライトステージで表示" : "ダークステージで表示",
                ko: effectiveDark ? "라이트 스테이지 미리보기" : "다크 스테이지 미리보기",
                fr: effectiveDark ? "Aperçu sur fond clair" : "Aperçu sur fond sombre",
                de: effectiveDark ? "Helle Bühnenvorschau" : "Dunkle Bühnenvorschau",
                es: effectiveDark ? "Vista en fondo claro" : "Vista en fondo oscuro",
                pt: effectiveDark ? "Prévia em fundo claro" : "Prévia em fundo escuro",
                ar: effectiveDark ? "معاينة بخلفية فاتحة" : "معاينة بخلفية داكنة",
              })}
              title={pickLocalized(locale, {
                en: effectiveDark ? "Light stage" : "Dark stage",
                zh: effectiveDark ? "浅色舞台" : "深色舞台",
                "zh-tw": effectiveDark ? "淺色舞台" : "深色舞台",
                ja: effectiveDark ? "ライト" : "ダーク",
                ko: effectiveDark ? "라이트" : "다크",
                fr: effectiveDark ? "Clair" : "Sombre",
                de: effectiveDark ? "Hell" : "Dunkel",
                es: effectiveDark ? "Claro" : "Oscuro",
                pt: effectiveDark ? "Claro" : "Escuro",
                ar: effectiveDark ? "فاتح" : "داكن",
              })}
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:size-7 ${
                isOverridden
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {effectiveDark ? (
                <Sun className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              ) : (
                <Moon className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              )}
            </button>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label={pickLocalized(locale, {
                en: "Reset preview state",
                zh: "重置预览与重播动效",
                "zh-tw": "重設預覽與重播動效",
                ja: "プレビューをリセット",
                ko: "미리보기 초기화",
                fr: "Réinitialiser l'aperçu",
                de: "Vorschau zurücksetzen",
                es: "Reiniciar vista previa",
                pt: "Redefinir prévia",
                ar: "إعادة تعيين المعاينة",
              })}
              title={pickLocalized(locale, {
                en: "Reset & replay",
                zh: "重置并重播",
                "zh-tw": "重設並重播",
                ja: "リセット",
                ko: "초기화",
                fr: "Réinitialiser",
                de: "Zurücksetzen",
                es: "Reiniciar",
                pt: "Redefinir",
                ar: "إعادة تعيين",
              })}
              className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] sm:size-7"
            >
              <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            </button>
          </div>
        ) : null}
      </div>

      <motion.div
        animate={{ opacity: tab === "preview" ? 1 : 0 }}
        transition={fadeTransition}
        className={tab === "preview" ? "" : "hidden"}
      >
        <div
          key={replayKey}
          data-tone-mode={isOverridden ? (effectiveDark ? "dark" : "light") : undefined}
          className={isOverridden ? (effectiveDark ? "dark" : "light") : undefined}
        >
          <Stage className="min-h-[340px] p-6 has-[>[data-bleed]]:px-0! sm:p-12">{children}</Stage>
        </div>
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
