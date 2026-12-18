import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import { ArrowUpRight, Check, Link2 } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { GeometryScene } from "@/components/home/scene-geometry";
import {
  type HomeSceneProps,
  SCENE_CATALOG,
  type SceneCatalogEntry,
  type SceneId,
} from "@/components/home/scene-kit";
import { getSystemTopic } from "@/components/system/system-topics";
import {
  highlightAnchorTarget,
  stabilizeAnchorPosition,
  useCopySectionLink,
} from "@/lib/deep-link";
import { getSiteMessages, pickLocalized, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import {
  ensureExtraSceneTranslations,
  getExtraSceneCopy,
  needsExtraSceneTranslations,
  subscribeExtraSceneTranslations,
} from "@/lib/i18n/scenes-loader";
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";
import { useGallery } from "@/state/gallery-store";

const loadFoundationsScenes = () => import("@/components/home/scenes-foundations");
const loadControlsScenes = () => import("@/components/home/scenes-controls");
const loadFluidScenes = () => import("@/components/home/scenes-fluid");
const loadSystemsScenes = () => import("@/components/home/scenes-systems");
const loadOrderScenes = () => import("@/components/home/scenes-order");
const loadResilienceScenes = () => import("@/components/home/scenes-resilience");
const loadSystemAtlasSection = () => import("@/components/home/scene-system-atlas");

const LazyColorScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.ColorScene }))
);
const LazyTypographyScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.TypographyScene }))
);
const LazyMaterialScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.MaterialScene }))
);
const LazyElevationScene = React.lazy(() =>
  loadFoundationsScenes().then((m) => ({ default: m.ElevationScene }))
);
const LazyDarkDensityScene = React.lazy(() =>
  loadOrderScenes().then((m) => ({ default: m.DarkDensityScene }))
);

const LazyIconsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.IconsScene }))
);
const LazyInstrumentsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.InstrumentsScene }))
);
const LazyTactileScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.TactileScene }))
);
const LazyKeypadScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.KeypadScene }))
);
const LazyInputsScene = React.lazy(() =>
  loadControlsScenes().then((m) => ({ default: m.InputsScene }))
);

const LazyFluidDockScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.FluidDockScene }))
);
const LazyFluidTrayScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.FluidTrayScene }))
);
const LazySpatialScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.SpatialScene }))
);
const LazyGesturesScene = React.lazy(() =>
  loadFluidScenes().then((m) => ({ default: m.GesturesScene }))
);
const LazyTransitionsLoadingScene = React.lazy(() =>
  loadOrderScenes().then((m) => ({ default: m.TransitionsLoadingScene }))
);
const LazyFeedbackAcousticsScene = React.lazy(() =>
  loadOrderScenes().then((m) => ({ default: m.FeedbackAcousticsScene }))
);

const LazyChartsScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.ChartsScene }))
);
const LazyTelemetryScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.TelemetryScene }))
);
const LazyAiGovernanceScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.AiGovernanceScene }))
);
const LazyAiWorkbenchScene = React.lazy(() =>
  loadSystemsScenes().then((m) => ({ default: m.AiWorkbenchScene }))
);

const LazyResilienceI18nScene = React.lazy(() =>
  loadResilienceScenes().then((m) => ({ default: m.ResilienceI18nScene }))
);
const LazyPlatformsAuditScene = React.lazy(() =>
  loadResilienceScenes().then((m) => ({ default: m.PlatformsAuditScene }))
);
const LazySystemAtlasSection = React.lazy(() =>
  loadSystemAtlasSection().then((m) => ({ default: m.SystemAtlasSection }))
);

const ORDER_SCENE_IDS = new Set<SceneId>([
  "dark-density",
  "transitions-loading",
  "feedback-acoustics",
]);

function preloadSceneByIndex(idx: number): void {
  if (idx >= SCENE_CATALOG.length) {
    void loadSystemAtlasSection();
    return;
  }
  const entry = SCENE_CATALOG[idx];
  if (!entry || entry.id === "geometry") return;
  if (ORDER_SCENE_IDS.has(entry.id)) {
    void loadOrderScenes();
    return;
  }
  switch (entry.act) {
    case 1:
      void loadFoundationsScenes();
      break;
    case 2:
      void loadControlsScenes();
      break;
    case 3:
      void loadFluidScenes();
      break;
    case 4:
      void loadSystemsScenes();
      break;
    case 5:
      void loadResilienceScenes();
      break;
  }
}

const SCENE_COMPONENTS: Record<SceneId, React.ComponentType<HomeSceneProps>> = {
  geometry: GeometryScene,
  color: LazyColorScene,
  typography: LazyTypographyScene,
  material: LazyMaterialScene,
  elevation: LazyElevationScene,
  "dark-density": LazyDarkDensityScene,
  icons: LazyIconsScene,
  instruments: LazyInstrumentsScene,
  tactile: LazyTactileScene,
  keypad: LazyKeypadScene,
  inputs: LazyInputsScene,
  "fluid-dock": LazyFluidDockScene,
  "fluid-tray": LazyFluidTrayScene,
  spatial: LazySpatialScene,
  gestures: LazyGesturesScene,
  "transitions-loading": LazyTransitionsLoadingScene,
  "feedback-acoustics": LazyFeedbackAcousticsScene,
  charts: LazyChartsScene,
  telemetry: LazyTelemetryScene,
  "ai-governance": LazyAiGovernanceScene,
  "ai-workbench": LazyAiWorkbenchScene,
  "resilience-i18n": LazyResilienceI18nScene,
  "platforms-audit": LazyPlatformsAuditScene,
};

const SCENE_HASH_ALIASES: Record<string, SceneId> = {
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

const CARD_SUPER_CORNER_STYLE = {
  cornerShape: "superellipse(1.75)",
} as React.CSSProperties;

function isAtlasHash(rawHash: string): boolean {
  const hash = rawHash.replace(/^#/, "");
  return hash === "system-atlas" || hash === "atlas";
}

function resolveSceneFromHash(rawHash: string): number {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return -1;
  if (hash === "start") return SCENE_CATALOG.length - 1;
  const canonicalId = SCENE_HASH_ALIASES[hash] ?? hash;
  return SCENE_CATALOG.findIndex((scene) => scene.id === canonicalId);
}

function SceneLoadingFallback() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center sm:min-h-[380px]">
      <span
        aria-hidden="true"
        className="tone-spinner size-4 rounded-full border-[1.5px] border-[var(--tone-border-strong)] border-t-[var(--tone-accent)]"
      />
    </div>
  );
}

interface DesignSpecimenCardProps {
  scene: SceneCatalogEntry;
  sceneId: SceneId;
  index: number;
  hasActGap: boolean;
  locale: Locale;
  extraScenesTick: number;
  mounted: boolean;
  onRequestMount: (idx: number) => void;
  registerCardRef: (idx: number, node: HTMLElement | null) => void;
}

const DesignSpecimenCard = React.memo(function DesignSpecimenCard({
  scene,
  sceneId,
  index,
  hasActGap,
  locale,
  extraScenesTick: _extraScenesTick,
  mounted,
  onRequestMount,
  registerCardRef,
}: DesignSpecimenCardProps) {
  const t = useLocaleCopy("home", locale);
  // Subscribe to system-meta chunk loading so spec badges re-render cleanly when ready
  useLocaleCopy("system-meta", locale);
  const localRef = React.useRef<HTMLElement | null>(null);

  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      localRef.current = node;
      registerCardRef(index, node);
    },
    [index, registerCardRef]
  );

  // Pre-mount scenes smoothly as they approach the viewport so vertical scrolling stays jank-free
  React.useEffect(() => {
    if (mounted) return;
    const node = localRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      onRequestMount(index);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            preloadSceneByIndex(index);
            preloadSceneByIndex(index + 1);
            onRequestMount(index);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "700px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [index, mounted, onRequestMount]);

  const ActiveScene = SCENE_COMPONENTS[sceneId];
  const isCjkHeadline = locale === "zh" || locale === "zh-tw" || locale === "ja";
  const extraCopy = getExtraSceneCopy(locale, scene.id);
  const label =
    extraCopy?.label ??
    pickLocalized(locale, {
      zh: scene.labelZh,
      en: scene.labelEn,
      ja: scene.labelJa,
    });
  const lead =
    extraCopy?.lead ??
    pickLocalized(locale, {
      zh: scene.captionLeadZh,
      en: scene.captionLeadEn,
      ja: scene.captionLeadJa,
    });
  const tail =
    extraCopy?.tail ??
    pickLocalized(locale, {
      zh: scene.captionTailZh,
      en: scene.captionTailEn,
      ja: scene.captionTailJa,
    });
  const needsEnSpace = !isCjkHeadline && !lead.endsWith("—");
  const specTopic = getSystemTopic(scene.systemTopic);
  const specTitle = specTopic
    ? resolveLocaleCopy(locale, "system-meta", specTopic.titleZh, specTopic.titleEn)
    : null;
  const { copiedId, copySectionLink } = useCopySectionLink();
  const isCopied = copiedId === sceneId;

  return (
    <article
      ref={setRefs}
      id={sceneId}
      data-scene-card={sceneId}
      data-scene-act={scene.act}
      data-scene-index={index}
      aria-label={label}
      style={CARD_SUPER_CORNER_STYLE}
      className={`min-w-0 scroll-mt-20 rounded-[24px] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 pt-5 pb-5 sm:rounded-[32px] sm:px-8 sm:pt-8 sm:pb-8 lg:rounded-[36px] lg:px-12 lg:pt-11 lg:pb-11 xl:px-14 xl:pt-12 xl:pb-12 ${
        hasActGap ? "mt-4 sm:mt-7 lg:mt-9" : ""
      }`}
    >
      {/* Pure Editorial Headline — One Sentence, Zero Chrome Clutter */}
      <h2
        className={`mb-5 max-w-[1040px] font-display font-medium sm:mb-7 lg:mb-9 ${
          isCjkHeadline
            ? "text-[length:calc(21px*var(--tone-font-scale,1))] leading-[1.36] tracking-[-0.02em] sm:text-[length:calc(28px*var(--tone-font-scale,1))] sm:leading-[1.26] sm:text-balance lg:text-[length:calc(34px*var(--tone-font-scale,1))] lg:leading-[1.22] xl:text-[length:calc(38px*var(--tone-font-scale,1))] xl:leading-[1.18]"
            : "text-[length:calc(20px*var(--tone-font-scale,1))] leading-[1.26] tracking-[-0.025em] text-balance sm:text-[length:calc(28px*var(--tone-font-scale,1))] sm:leading-[1.18] lg:text-[length:calc(34px*var(--tone-font-scale,1))] lg:leading-[1.15] xl:text-[length:calc(40px*var(--tone-font-scale,1))] xl:leading-[1.12]"
        }`}
      >
        <span className="text-[var(--tone-ink)]">{lead}</span>
        {needsEnSpace ? " " : null}
        <span
          className={
            isCjkHeadline
              ? "mt-0.5 block text-[var(--tone-ink-muted)] sm:mt-0 sm:inline"
              : "text-[var(--tone-ink-muted)]"
          }
        >
          {tail}
        </span>
      </h2>

      {/* Open Full-Width Interactive Component Stage */}
      <div className="min-w-0">
        {mounted ? (
          sceneId === "geometry" ? (
            <GeometryScene locale={locale} beat={0} direction={1} />
          ) : (
            <React.Suspense fallback={<SceneLoadingFallback />}>
              <ActiveScene locale={locale} beat={0} direction={1} />
            </React.Suspense>
          )
        ) : (
          <SceneLoadingFallback />
        )}
      </div>

      {/* Quiet Permalink & Spec Deep-Link — Restrained Footer Edge */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 sm:mt-5">
        <button
          type="button"
          onClick={() => copySectionLink(sceneId, { updateHash: true })}
          data-scene-permalink={sceneId}
          aria-label={t("复制「{label}」直达链接", "Copy direct link to {label}", { label })}
          className={[
            "tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]",
            isCopied ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-secondary)]",
          ].join(" ")}
        >
          <span aria-hidden="true" className="icon-swap inline-grid size-3.5 place-items-center">
            <Link2
              className="size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
              data-shown={!isCopied}
            />
            <Check
              className="size-3.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
              data-shown={isCopied}
            />
          </span>
          <span>
            {isCopied ? t("已复制直达链接", "Link copied") : t("直达链接", "Direct link")}
          </span>
        </button>

        {specTitle ? (
          <Link
            to={getLocalizedSystemTopicRoute(locale)}
            params={{ topic: scene.systemTopic }}
            data-scene-spec-link={scene.systemTopic}
            onPointerEnter={() => preloadRouteSection("system")}
            onFocus={() => preloadRouteSection("system")}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] py-0.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{specTitle}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-3.5 shrink-0 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
          </Link>
        ) : null}
      </div>
    </article>
  );
});

export function OverviewPage() {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);
  const motionMode = useToneMotionMode();
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [activeIdx, setActiveIdx] = React.useState(0);
  // Scene 01 mounts synchronously (zero SSR fallback); Scene 02 mounts immediately after hydration
  // so the peeking top edge of Card 02 renders crisply on first paint.
  const [mountedIndices, setMountedIndices] = React.useState<ReadonlySet<number>>(
    () => new Set([0])
  );
  const [atlasMounted, setAtlasMounted] = React.useState(false);
  const [extraScenesTick, setExtraScenesTick] = React.useState(0);

  React.useEffect(() => {
    if (!needsExtraSceneTranslations(locale)) return;
    const unsubscribe = subscribeExtraSceneTranslations(() => setExtraScenesTick((t) => t + 1));
    void ensureExtraSceneTranslations(locale);
    return unsubscribe;
  }, [locale]);

  const cardRefs = React.useRef<Array<HTMLElement | null>>([]);
  const atlasAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLElement | null>(null);
  const railScrubPointerIdRef = React.useRef<number | null>(null);
  const activeIdxRef = React.useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  React.useEffect(() => {
    document.title = "Tone UI";
  }, []);

  const registerCardRef = React.useCallback((idx: number, node: HTMLElement | null) => {
    cardRefs.current[idx] = node;
  }, []);

  const mountScene = React.useCallback((idx: number) => {
    setMountedIndices((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  }, []);

  const mountSceneRange = React.useCallback((centerIdx: number) => {
    preloadSceneByIndex(centerIdx);
    preloadSceneByIndex(centerIdx + 1);
    setMountedIndices((prev) => {
      const candidates = [centerIdx - 1, centerIdx, centerIdx + 1].filter(
        (i) => i >= 0 && i < SCENE_CATALOG.length
      );
      if (candidates.every((i) => prev.has(i))) return prev;
      const next = new Set(prev);
      for (const i of candidates) next.add(i);
      return next;
    });
  }, []);

  // Immediately hydrate Card 02 (peeking in viewport) on client mount
  React.useEffect(() => {
    preloadSceneByIndex(1);
    mountScene(1);
  }, [mountScene]);

  // Pre-mount bottom 40-topic System Atlas finale as it nears the viewport
  React.useEffect(() => {
    if (atlasMounted) return;
    const node = atlasAnchorRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      void loadSystemAtlasSection();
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
      { rootMargin: "700px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [atlasMounted]);

  const stabilizeStopRef = React.useRef<(() => void) | null>(null);

  React.useEffect(() => {
    return () => {
      stabilizeStopRef.current?.();
    };
  }, []);

  const scrollToScene = React.useCallback(
    (idx: number, instant = false, highlight = false) => {
      const clamped = Math.max(0, Math.min(SCENE_CATALOG.length - 1, idx));
      mountSceneRange(clamped);
      setActiveIdx(clamped);
      const target = cardRefs.current[clamped];
      if (!target) return;
      target.scrollIntoView({
        behavior: instant || motionMode !== "normal" ? "auto" : "smooth",
        block: "center",
      });
      if (highlight) {
        highlightAnchorTarget(target);
        stabilizeStopRef.current?.();
        stabilizeStopRef.current = stabilizeAnchorPosition(
          () => cardRefs.current[clamped] ?? null,
          {
            block: "center",
            windowMs: 900,
          }
        );
      }
    },
    [motionMode, mountSceneRange]
  );

  const scrollToAtlas = React.useCallback(
    (instant = false, highlight = false) => {
      void loadSystemAtlasSection();
      setAtlasMounted(true);
      setActiveIdx(SCENE_CATALOG.length - 1);
      const target = atlasAnchorRef.current;
      if (!target) return;
      target.scrollIntoView({
        behavior: instant || motionMode !== "normal" ? "auto" : "smooth",
        block: "start",
      });
      if (highlight) {
        highlightAnchorTarget(target);
        stabilizeStopRef.current?.();
        stabilizeStopRef.current = stabilizeAnchorPosition(() => atlasAnchorRef.current, {
          block: "start",
          windowMs: 900,
        });
      }
    },
    [motionMode]
  );

  // Deep-link hash navigation (e.g. #color, #dark-density, #ai-workbench, #system-atlas, #start)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const syncFromHash = (instant: boolean) => {
      if (isAtlasHash(window.location.hash)) {
        scrollToAtlas(instant, true);
        return;
      }
      const idx = resolveSceneFromHash(window.location.hash);
      if (idx >= 0) {
        scrollToScene(idx, instant, true);
      }
    };
    syncFromHash(true);
    const onHashChange = () => syncFromHash(false);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [scrollToAtlas, scrollToScene]);

  // Track which card is closest to the upper-middle focal line during natural scrolling
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId: number | null = null;

    const updateActiveFromScroll = () => {
      rafId = null;
      const focalY = window.innerHeight * 0.42;
      let nearestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < SCENE_CATALOG.length; i++) {
        const node = cardRefs.current[i];
        if (!node) continue;
        const rect = node.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const dist = Math.abs(centerY - focalY);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = i;
        }
      }

      if (nearestIdx !== activeIdxRef.current) {
        setActiveIdx(nearestIdx);
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Right-edge vertical vernier rail scrubbing (centered inside the 48px xl outer gutter)
  const scrubRailToClientY = React.useCallback(
    (clientY: number) => {
      const rail = railRef.current;
      if (!rail) return;
      const buttons = rail.querySelectorAll<HTMLButtonElement>("button[data-rail-index]");
      if (buttons.length === 0) return;

      let matchedIdx = -1;
      let nearestIdx = 0;
      let minDist = Number.POSITIVE_INFINITY;

      for (let i = 0; i < buttons.length; i++) {
        const button = buttons[i]!;
        const rect = button.getBoundingClientRect();
        const rawIdx = Number(button.dataset.railIndex);
        const sceneIdx = Number.isInteger(rawIdx) ? rawIdx : i;
        if (clientY >= rect.top && clientY <= rect.bottom) {
          matchedIdx = sceneIdx;
          break;
        }
        const centerY = (rect.top + rect.bottom) / 2;
        const dist = Math.abs(clientY - centerY);
        if (dist < minDist) {
          minDist = dist;
          nearestIdx = sceneIdx;
        }
      }

      const idx = matchedIdx >= 0 ? matchedIdx : nearestIdx;
      if (idx !== activeIdxRef.current) {
        scrollToScene(idx, true);
      }
    },
    [scrollToScene]
  );

  const onRailPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    railScrubPointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic pointer capture issues.
    }
    const targetButton =
      e.target instanceof HTMLElement
        ? e.target.closest<HTMLButtonElement>("button[data-rail-index]")
        : null;
    if (targetButton) {
      const parsed = Number(targetButton.dataset.railIndex);
      if (Number.isInteger(parsed) && parsed >= 0 && parsed < SCENE_CATALOG.length) {
        scrollToScene(parsed, false);
        return;
      }
    }
    scrubRailToClientY(e.clientY);
  };

  const onRailPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (railScrubPointerIdRef.current !== e.pointerId) return;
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
      <h1 className="sr-only">Tone UI</h1>

      {/* ── Full-Width Responsive 23-Card 5-Act Seamless Rounded Exhibition Stream + System Atlas ── */}
      <section
        aria-label={messages.overview.sectionAria}
        className="mx-auto w-full max-w-[1760px] px-3 pt-2 pb-16 sm:px-5 sm:pt-4 sm:pb-20 lg:px-8 lg:pt-5 lg:pb-24 xl:px-12"
      >
        <div className="flex w-full flex-col gap-4 sm:gap-6 lg:gap-7">
          {SCENE_CATALOG.map((scene, idx) => {
            const prevAct = idx > 0 ? SCENE_CATALOG[idx - 1]!.act : scene.act;
            const hasActGap = idx > 0 && scene.act !== prevAct;
            return (
              <DesignSpecimenCard
                key={scene.id}
                scene={scene}
                sceneId={scene.id}
                index={idx}
                hasActGap={hasActGap}
                locale={locale}
                extraScenesTick={extraScenesTick}
                mounted={mountedIndices.has(idx)}
                onRequestMount={mountScene}
                registerCardRef={registerCardRef}
              />
            );
          })}

          {/* Bottom 40-Topic System Atlas Finale */}
          <div
            ref={atlasAnchorRef}
            id={atlasMounted ? undefined : "system-atlas"}
            data-system-atlas-slot="true"
            className="mt-4 scroll-mt-20 sm:mt-7 lg:mt-9"
          >
            {atlasMounted ? (
              <React.Suspense fallback={<SceneLoadingFallback />}>
                <LazySystemAtlasSection locale={locale} />
              </React.Suspense>
            ) : (
              <SceneLoadingFallback />
            )}
          </div>
        </div>
      </section>

      {/* Wide-Screen Floating 23-Tick 5-Act Quick Index Rail */}
      <nav
        ref={railRef}
        aria-label={messages.overview.railAria}
        onPointerDown={onRailPointerDown}
        onPointerMove={onRailPointerMove}
        onPointerUp={onRailPointerEnd}
        onPointerCancel={onRailPointerEnd}
        className="tone-no-print fixed end-3 top-1/2 z-10 hidden -translate-y-1/2 touch-none flex-col items-center select-none xl:flex"
      >
        {SCENE_CATALOG.map((scene, idx) => {
          const active = idx === activeIdx;
          const prevAct = idx > 0 ? SCENE_CATALOG[idx - 1]!.act : scene.act;
          const hasActGap = idx > 0 && scene.act !== prevAct;
          const extraCopy = getExtraSceneCopy(locale, scene.id);
          const label =
            extraCopy?.label ??
            pickLocalized(locale, {
              zh: scene.labelZh,
              en: scene.labelEn,
              ja: scene.labelJa,
            });
          const caption =
            extraCopy?.caption ??
            pickLocalized(locale, {
              zh: scene.captionZh,
              en: scene.captionEn,
              ja: scene.captionJa,
            });
          return (
            <button
              key={scene.id}
              type="button"
              data-rail-index={idx}
              aria-label={label}
              aria-current={active ? "location" : undefined}
              title={`${String(idx + 1).padStart(2, "0")} · ${caption}`}
              onPointerEnter={() => preloadSceneByIndex(idx)}
              onFocus={() => preloadSceneByIndex(idx)}
              onClick={() => scrollToScene(idx, false)}
              className={`tone-focus group inline-flex w-6 cursor-pointer items-center justify-center rounded-full py-[3px] ${
                hasActGap ? "mt-2" : ""
              }`}
            >
              <motion.span
                initial={false}
                animate={{ height: active ? 18 : 4 }}
                transition={indicatorTransition}
                className={`block w-[3px] rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                  active
                    ? "h-[18px] bg-[var(--tone-ink)]"
                    : "h-[4px] bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </main>
  );
}
