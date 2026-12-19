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
import { getSiteMessages, useLocaleCopy } from "@/lib/i18n";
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
  readonly act: 1 | 2 | 3;
  readonly zhName: string;
  readonly enName: string;
}

const RAIL_SECTIONS: readonly RailSectionItem[] = TONE_PRINCIPLES.map((principle, idx) => ({
  id: principle.id,
  act: (idx < 3 ? 1 : idx < 7 ? 2 : 3) as 1 | 2 | 3,
  zhName: principle.zhName,
  enName: principle.enName,
}));

const LEGACY_SCENE_TOPICS: Readonly<Record<string, string>> = {
  geometry: "shape",
  color: "color",
  typography: "typography",
  material: "materials",
  elevation: "shape",
  "dark-density": "color",
  icons: "icons",
  instruments: "touch-gestures",
  tactile: "modality",
  keypad: "settings",
  inputs: "entering-data",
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
 * Homepage Front Door Hero — Pure Ink, Single Primary CTA, Zero Filler
 * ========================================================================== */

function HomeHero({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const isCjk = locale === "zh" || locale === "zh-tw" || locale === "ja";

  return (
    <header className="mx-auto flex w-full max-w-[920px] flex-col items-center px-4 pt-10 pb-8 text-center sm:px-6 sm:pt-14 sm:pb-10 lg:px-8 lg:pt-16 lg:pb-10">
      <h1
        className={`tone-display-heading max-w-[920px] text-[var(--tone-ink)] ${
          isCjk
            ? "text-[length:calc(26px*var(--tone-font-scale,1))] leading-[1.28] sm:text-[length:calc(32px*var(--tone-font-scale,1))] lg:text-[length:calc(38px*var(--tone-font-scale,1))]"
            : "text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.14] sm:text-[length:calc(36px*var(--tone-font-scale,1))] lg:text-[length:calc(44px*var(--tone-font-scale,1))]"
        }`}
      >
        {t("愿天下没有靛紫渐变，也没有废话副标题。", "No purple gradients. No filler subtitles.")}
      </h1>

      <p className="mt-3.5 text-[length:calc(15px*var(--tone-font-scale,1))] leading-[1.6] font-normal text-[var(--tone-ink-secondary)] sm:mt-4 sm:text-[length:calc(16px*var(--tone-font-scale,1))]">
        {t("Tone UI · AI native 设计系统", "Tone UI · AI native design system")}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7">
        <ToneButton
          variant="primary"
          size="lg"
          render={
            <Link
              to={getLocalizedAiRoute(locale)}
              onPointerEnter={() => preloadRouteSection("ai")}
              onFocus={() => preloadRouteSection("ai")}
            />
          }
        >
          <span>{t("接入 AI", "Use with AI")}</span>
          <ArrowRight size={15} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        </ToneButton>

        <ToneButton
          variant="ghost"
          size="lg"
          render={
            <Link
              to={getLocalizedComponentsRoute(locale)}
              onPointerEnter={() => preloadRouteSection("components")}
              onFocus={() => preloadRouteSection("components")}
            />
          }
        >
          <span>{t("查看组件", "Browse components")}</span>
        </ToneButton>
      </div>
    </header>
  );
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
      const anchorY = window.innerHeight * 0.34;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < RAIL_SECTIONS.length; i++) {
        const el = document.getElementById(RAIL_SECTIONS[i]!.id);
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

      const node = document.getElementById(RAIL_SECTIONS[clamped]!.id);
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

      {/* Direct Reuse of /system/principles Editorial Chapters & Tactile 3D Flip Cards */}
      <section
        aria-label={messages.overview.sectionAria}
        className="mx-auto w-full max-w-[920px] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      >
        <PrinciplesTopic locale={locale} variant="home" showSpecFooter={false} />

        <div
          ref={atlasAnchorRef}
          id={atlasMounted ? undefined : "system-atlas"}
          data-system-atlas-slot="true"
          className="mt-14 scroll-mt-[calc(4rem+var(--tone-safe-top)+1rem)] sm:mt-16"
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

      {/* Wide-Screen Floating Index Rail */}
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
          const prevAct = idx > 0 ? RAIL_SECTIONS[idx - 1]!.act : item.act;
          const hasActGap = idx > 0 && item.act !== prevAct;
          const name = tBrand(item.zhName, item.enName);
          return (
            <button
              key={item.id}
              type="button"
              data-rail-index={idx}
              aria-label={name}
              aria-current={active ? "location" : undefined}
              title={name}
              onClick={() => {
                if (railScrubDraggedRef.current) {
                  railScrubDraggedRef.current = false;
                  return;
                }
                scrollToSection(idx, false);
              }}
              className={`tone-focus group inline-flex w-6 cursor-pointer items-center justify-center rounded-full py-[4px] ${
                hasActGap ? "mt-2.5" : ""
              }`}
            >
              <motion.span
                initial={false}
                animate={{ height: active ? 20 : 5 }}
                transition={indicatorTransition}
                className={`block w-[3px] rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                  active
                    ? "h-[20px] bg-[var(--tone-ink)]"
                    : "h-[5px] bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
