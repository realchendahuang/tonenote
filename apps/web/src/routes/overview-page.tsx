import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import { type Locale, TONE_PRINCIPLES } from "@tonenote/core";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { PrinciplesTopic } from "@/components/system/principles-essay";
import { highlightAnchorTarget, stabilizeAnchorPosition } from "@/lib/deep-link";
import { getSiteMessages, pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";
import { useGallery } from "@/state/gallery-store";

const loadSystemAtlasSection = () => import("@/components/home/scene-system-atlas");

const LazySystemAtlasSection = React.lazy(() =>
  loadSystemAtlasSection().then((m) => ({ default: m.SystemAtlasSection }))
);

interface RailSectionItem {
  readonly id: string;
  readonly isIndex?: boolean;
  readonly zhName: string;
  readonly enName: string;
}

const PRINCIPLE_RAIL_SECTIONS: readonly RailSectionItem[] = TONE_PRINCIPLES.map((principle) => ({
  id: principle.id,
  zhName: principle.zhName,
  enName: principle.enName,
}));

const ATLAS_RAIL_SECTION: RailSectionItem = {
  id: "system-atlas",
  isIndex: true,
  zhName: "设计规范索引",
  enName: "Design system index",
};

const RAIL_SECTIONS: readonly RailSectionItem[] = [...PRINCIPLE_RAIL_SECTIONS, ATLAS_RAIL_SECTION];

const LEGACY_SCENE_TOPICS: Readonly<Record<string, string>> = {
  geometry: "shape",
  color: "color",
  typography: "typography",
  material: "materials",
  elevation: "shape",
  "dark-density": "color",
  icons: "icons",
  instruments: "touch-gestures",
  tactile: "touch-gestures",
  keypad: "privacy",
  inputs: "states",
  "fluid-dock": "materials",
  "fluid-tray": "modality",
  spatial: "layout",
  gestures: "touch-gestures",
  "transitions-loading": "motion",
  "feedback-acoustics": "feedback",
  charts: "charting",
  telemetry: "charting",
  "ai-governance": "generative-ai",
  "ai-workbench": "generative-ai",
  "resilience-i18n": "accessibility",
  "platforms-audit": "platforms",
};

const SCENE_HASH_ALIASES: Readonly<Record<string, string>> = {
  density: "dark-density",
  fluid: "fluid-dock",
  transitions: "transitions-loading",
  feedback: "feedback-acoustics",
  approval: "ai-governance",
  ai: "ai-workbench",
  precision: "spatial",
  a11y: "resilience-i18n",
  platforms: "platforms-audit",
};

function isAtlasHash(rawHash: string): boolean {
  const hash = rawHash.replace(/^#/, "");
  return hash === "system-atlas" || hash === "atlas";
}

function resolveRailIndexFromHash(rawHash: string): number {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return -1;
  return RAIL_SECTIONS.findIndex((item) => item.id === hash);
}

function resolveLegacySceneFromHash(
  rawHash: string
): { readonly id: string; readonly systemTopic: string } | undefined {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return undefined;
  if (hash === "start") return { id: "platforms-audit", systemTopic: "platforms" };
  const canonicalId = SCENE_HASH_ALIASES[hash] ?? hash;
  const systemTopic = LEGACY_SCENE_TOPICS[canonicalId];
  return systemTopic ? { id: canonicalId, systemTopic } : undefined;
}

function SceneLoadingFallback() {
  return (
    <div className="flex min-h-[460px] w-full items-center justify-center">
      <span
        aria-hidden="true"
        className="tone-spinner size-4 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
      />
    </div>
  );
}

/* ==========================================================================
 * Homepage Cover — Clean Left-Aligned Editorial Spine, Zero Extra Chrome
 * ========================================================================== */

function HomeHero({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const isCjk = locale === "zh" || locale === "zh-tw" || locale === "ja";

  return (
    <header className="mx-auto w-full max-w-[820px] px-5 pt-10 pb-8 sm:px-6 sm:pt-12 sm:pb-9">
      <h1
        className={`tone-display-heading [text-wrap:balance] text-[var(--tone-ink)] ${
          isCjk
            ? "text-[length:calc(clamp(2rem,4.1vw,3.25rem)*var(--tone-font-scale,1))] leading-[1.22] tracking-[-0.02em]"
            : "text-[length:calc(clamp(2.2rem,4.5vw,3.6rem)*var(--tone-font-scale,1))] leading-[1.08] tracking-[-0.03em]"
        }`}
      >
        {t("愿天下没有靛紫渐变，也没有废话副标题。", "No purple gradients. No filler subtitles.")}
      </h1>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 sm:mt-7">
        <ToneButton
          variant="primary"
          size="md"
          render={
            <Link
              to={getLocalizedAiRoute(locale)}
              onPointerEnter={() => preloadRouteSection("ai", locale)}
              onFocus={() => preloadRouteSection("ai", locale)}
            />
          }
        >
          <span>{t("接入 AI", "Use with AI")}</span>
          <ArrowRight
            size={15}
            strokeWidth={1.5}
            absoluteStrokeWidth
            aria-hidden="true"
            className="tone-rtl-flip"
          />
        </ToneButton>

        <Link
          to={getLocalizedComponentsRoute(locale)}
          onPointerEnter={() => preloadRouteSection("components", locale)}
          onFocus={() => preloadRouteSection("components", locale)}
          className="tone-focus tone-touch-target inline-flex min-h-9 items-center rounded-[var(--tone-radius-sm)] px-1 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
        >
          <span>{t("查看组件", "Browse components")}</span>
        </Link>
      </div>
    </header>
  );
}

function toRouteTitleKey(raw: string): string {
  const url = new URL(raw, window.location.origin);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}|${url.searchParams.get("lang") ?? ""}`;
}

function shouldSyncDocumentTitle(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as Window & { __toneClientNavigated?: boolean };
  if (win.__toneClientNavigated) return true;
  try {
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    if (!navEntry?.name) return true;
    if (toRouteTitleKey(window.location.href) === toRouteTitleKey(navEntry.name)) return false;
    win.__toneClientNavigated = true;
    return true;
  } catch {
    return true;
  }
}

export function OverviewPage(): React.ReactElement {
  const { locale } = useGallery();
  const navigate = useNavigate();
  const messages = getSiteMessages(locale);
  const t = useLocaleCopy("home", locale);
  const tBrand = useLocaleCopy("system-brand", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [activeIdx, setActiveIdx] = React.useState(0);
  const [atlasMounted, setAtlasMounted] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return isAtlasHash(window.location.hash);
  });

  const atlasAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLElement | null>(null);
  const railScrubPointerIdRef = React.useRef<number | null>(null);
  const railScrubStartYRef = React.useRef<number>(0);
  const railScrubDraggedRef = React.useRef<boolean>(false);
  const railScrubLastIdxRef = React.useRef<number>(-1);
  const pendingAnchorScrollRef = React.useRef<number | null>(null);
  const cleanupStabilizeRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("Tone UI · AI-Native 设计系统", "Tone UI — AI-Native Design System");
  }, [t]);

  React.useEffect(() => {
    if (atlasMounted) return;
    const node = atlasAnchorRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setAtlasMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            void loadSystemAtlasSection();
            setAtlasMounted(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "900px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [atlasMounted]);

  React.useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const atlasSlot = atlasAnchorRef.current;
      if (atlasSlot) {
        const atlasTop = atlasSlot.getBoundingClientRect().top;
        if (atlasTop <= window.innerHeight * 0.55) {
          const atlasIdx = RAIL_SECTIONS.length - 1;
          setActiveIdx((prev) => (prev === atlasIdx ? prev : atlasIdx));
          return;
        }
      }

      const anchorY = window.innerHeight * 0.34;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < PRINCIPLE_RAIL_SECTIONS.length; i++) {
        const el = document.getElementById(PRINCIPLE_RAIL_SECTIONS[i]!.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const center = rect.top + Math.min(rect.height * 0.42, 240);
        const dist = Math.abs(center - anchorY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }

      setActiveIdx((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  const scrollToSection = React.useCallback(
    (idx: number, instant = false) => {
      const clamped = Math.max(0, Math.min(RAIL_SECTIONS.length - 1, idx));
      setActiveIdx(clamped);

      const target = RAIL_SECTIONS[clamped]!;
      if (target.isIndex) {
        void loadSystemAtlasSection();
        setAtlasMounted(true);
      }
      const node =
        document.getElementById(target.id) ?? (target.isIndex ? atlasAnchorRef.current : null);
      if (!node) return;
      node.scrollIntoView({
        behavior: instant || reduced ? "auto" : "smooth",
        block: "start",
      });
    },
    [reduced]
  );

  React.useEffect(() => {
    const cancelPendingScroll = () => {
      if (pendingAnchorScrollRef.current !== null) {
        window.clearTimeout(pendingAnchorScrollRef.current);
        pendingAnchorScrollRef.current = null;
      }
      cleanupStabilizeRef.current?.();
      cleanupStabilizeRef.current = null;
    };

    const syncFromHash = () => {
      cancelPendingScroll();
      const rawHash = window.location.hash;
      if (!rawHash) return;

      if (isAtlasHash(rawHash)) {
        void loadSystemAtlasSection();
        setAtlasMounted(true);
        pendingAnchorScrollRef.current = window.setTimeout(() => {
          pendingAnchorScrollRef.current = null;
          const el = document.getElementById("system-atlas") ?? atlasAnchorRef.current;
          if (!el) return;
          el.scrollIntoView({ behavior: "auto", block: "start" });
          highlightAnchorTarget(el);
        }, 80);
        return;
      }

      const railIdx = resolveRailIndexFromHash(rawHash);
      if (railIdx >= 0) {
        const item = RAIL_SECTIONS[railIdx]!;
        setActiveIdx(railIdx);
        pendingAnchorScrollRef.current = window.setTimeout(() => {
          pendingAnchorScrollRef.current = null;
          const el = document.getElementById(item.id);
          if (!el) return;
          cleanupStabilizeRef.current = stabilizeAnchorPosition(() => el, {
            block: "start",
          });
          highlightAnchorTarget(el);
        }, 60);
        return;
      }

      const legacyScene = resolveLegacySceneFromHash(rawHash);
      if (legacyScene) {
        void navigate({
          to: getLocalizedSystemTopicRoute(locale),
          params: { topic: legacyScene.systemTopic },
          hash: legacyScene.id,
          replace: true,
        });
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      cancelPendingScroll();
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [locale, navigate]);

  const scrubRailToClientY = React.useCallback(
    (clientY: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const rect = rail.getBoundingClientRect();
      if (rect.height <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const idx = Math.min(
        RAIL_SECTIONS.length - 1,
        Math.round(ratio * (RAIL_SECTIONS.length - 1))
      );
      if (railScrubLastIdxRef.current !== idx) {
        railScrubLastIdxRef.current = idx;
        scrollToSection(idx, true);
      }
    },
    [scrollToSection]
  );

  const onRailPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    railScrubPointerIdRef.current = e.pointerId;
    railScrubStartYRef.current = e.clientY;
    railScrubDraggedRef.current = false;
    railScrubLastIdxRef.current = -1;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture issues.
    }
  };

  const onRailPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (railScrubPointerIdRef.current !== e.pointerId) return;
    if (!railScrubDraggedRef.current && Math.abs(e.clientY - railScrubStartYRef.current) < 6) {
      return;
    }
    railScrubDraggedRef.current = true;
    scrubRailToClientY(e.clientY);
  };

  const onRailPointerEnd = (e: React.PointerEvent<HTMLElement>) => {
    if (railScrubPointerIdRef.current !== e.pointerId) return;
    railScrubPointerIdRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic pointer capture issues.
    }
  };

  return (
    <main className="tone-vt-main flex flex-1 flex-col bg-[var(--tone-bg)]">
      <HomeHero locale={locale} />

      {/* Centered Editorial Monograph Column — Single Unified 820px Reading Spine */}
      <section aria-label={messages.overview.sectionAria} className="w-full pb-20 sm:pb-24">
        <div className="mx-auto w-full max-w-[820px] px-5 sm:px-6">
          <PrinciplesTopic locale={locale} variant="home" />
        </div>

        <div
          ref={atlasAnchorRef}
          id={atlasMounted ? undefined : "system-atlas"}
          data-system-atlas-slot="true"
          className="mx-auto mt-14 w-full max-w-[820px] scroll-mt-[calc(4rem+var(--tone-safe-top)+1rem)] px-5 sm:mt-16 sm:px-6"
        >
          {atlasMounted ? (
            <React.Suspense fallback={<SceneLoadingFallback />}>
              <LazySystemAtlasSection locale={locale} />
            </React.Suspense>
          ) : (
            <SceneLoadingFallback />
          )}
        </div>
      </section>

      {/* Wide-Screen Outer-Margin Index Rail */}
      <nav
        ref={railRef}
        aria-label={messages.overview.railAria}
        onPointerDown={onRailPointerDown}
        onPointerMove={onRailPointerMove}
        onPointerUp={onRailPointerEnd}
        onPointerCancel={onRailPointerEnd}
        className="tone-no-print fixed end-3 top-1/2 z-10 hidden -translate-y-1/2 touch-none flex-col items-center select-none xl:flex"
      >
        {RAIL_SECTIONS.map((item, idx) => {
          const active = idx === activeIdx;
          const hasGroupGap = Boolean(item.isIndex);
          const name = item.isIndex
            ? pickLocalized(locale, {
                en: "Design system index",
                zh: "设计规范索引",
                "zh-tw": "設計規範索引",
                ja: "デザインシステム仕様一覧",
                ko: "디자인 시스템 규격",
                fr: "Index du système",
                de: "System-Index",
                es: "Índice del sistema",
                pt: "Índice do sistema",
                ar: "فهرس نظام التصميم",
              })
            : tBrand(item.zhName, item.enName);
          return (
            <button
              key={item.id}
              type="button"
              data-rail-index={idx}
              aria-label={name}
              aria-current={active ? "location" : undefined}
              onClick={() => {
                if (railScrubDraggedRef.current) {
                  railScrubDraggedRef.current = false;
                  return;
                }
                scrollToSection(idx, false);
              }}
              className={`tone-focus group relative inline-flex w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] py-[4px] ${
                hasGroupGap ? "mt-2.5" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className="tone-hover-reveal pointer-events-none absolute end-7 hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] [@media(hover:hover)_and_(pointer:fine)]:block"
              >
                {name}
              </span>
              <motion.span
                initial={false}
                animate={{ scaleY: active ? 1 : 0.25 }}
                transition={indicatorTransition}
                className={`block h-[20px] w-[3px] origin-center rounded-[var(--tone-radius-pill)] transition-colors duration-[var(--tone-dur-micro)] ${
                  active
                    ? "bg-[var(--tone-ink)]"
                    : "bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
