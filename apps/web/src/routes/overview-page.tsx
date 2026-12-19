import {
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link, useNavigate } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Check,
  Cpu,
  Eye,
  Layers,
  LayoutPanelLeft,
  Link2,
  Palette,
  RotateCcw,
  Scissors,
  Shapes,
  SlidersHorizontal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { SCENE_CATALOG, type SceneId } from "@/components/home/scene-kit";
import {
  PRINCIPLE_HOME_CARDS,
  PrincipleHomeScene,
  type PrincipleHomeCardMeta,
  type PrincipleIconName,
} from "@/components/home/scenes-principles";
import { getSystemTopic } from "@/components/system/system-topics";
import {
  highlightAnchorTarget,
  stabilizeAnchorPosition,
  useCopySectionLink,
} from "@/lib/deep-link";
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

const PRINCIPLE_ICONS: Record<PrincipleIconName, LucideIcon> = {
  Scissors,
  LayoutPanelLeft,
  SlidersHorizontal,
  Layers,
  Palette,
  Eye,
  Shapes,
  Zap,
  RotateCcw,
  Accessibility,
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

function isAtlasHash(rawHash: string): boolean {
  const hash = rawHash.replace(/^#/, "");
  return hash === "system-atlas" || hash === "atlas";
}

function resolvePrincipleFromHash(rawHash: string): number {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return -1;
  return PRINCIPLE_HOME_CARDS.findIndex((card) => card.id === hash);
}

function resolveLegacySceneFromHash(rawHash: string) {
  const hash = rawHash.replace(/^#/, "");
  if (!hash) return undefined;
  if (hash === "start") return SCENE_CATALOG[SCENE_CATALOG.length - 1];
  const canonicalId = SCENE_HASH_ALIASES[hash] ?? hash;
  return SCENE_CATALOG.find((scene) => scene.id === canonicalId);
}

function SceneLoadingFallback() {
  return (
    <div className="flex min-h-[200px] w-full items-center justify-center">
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
    <header className="mx-auto flex w-full max-w-[1024px] flex-col items-center px-4 pt-12 pb-8 text-center sm:px-6 sm:pt-16 sm:pb-10 lg:px-8 lg:pt-20 lg:pb-12">
      <h1
        className={`tone-display-heading max-w-[920px] text-[var(--tone-ink)] ${
          isCjk
            ? "text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.28] sm:text-[length:calc(36px*var(--tone-font-scale,1))] lg:text-[length:calc(46px*var(--tone-font-scale,1))]"
            : "text-[length:calc(30px*var(--tone-font-scale,1))] leading-[1.12] sm:text-[length:calc(40px*var(--tone-font-scale,1))] lg:text-[length:calc(52px*var(--tone-font-scale,1))]"
        }`}
      >
        {t("愿天下没有靛紫渐变，也没有废话副标题。", "No purple gradients. No filler subtitles.")}
      </h1>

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
          <Cpu size={16} strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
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

/* ==========================================================================
 * Self-Contained Principle Card — 16px Squircle + Explicit Do / Don't Switch
 * ========================================================================== */

type FaceMode = "front" | "back";

const PrincipleSpecimenCard = React.memo(function PrincipleSpecimenCard({
  card,
  index,
  locale,
  registerCardRef,
}: {
  card: PrincipleHomeCardMeta;
  index: number;
  locale: Locale;
  registerCardRef: (idx: number, node: HTMLElement | null) => void;
}) {
  const t = useLocaleCopy("home", locale);
  useLocaleCopy("system-meta", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [flipped, setFlipped] = React.useState(false);

  const setRefs = React.useCallback(
    (node: HTMLElement | null) => {
      registerCardRef(index, node);
    },
    [index, registerCardRef]
  );

  const Icon = PRINCIPLE_ICONS[card.iconName];
  const name = t(card.zhName, card.enName);
  const face: FaceMode = flipped ? "back" : "front";
  const statement = flipped
    ? t(card.zhBackSentence, card.enBackSentence)
    : t(card.zhSentence, card.enSentence);
  const { copiedId, copySectionLink } = useCopySectionLink();
  const isCopied = copiedId === card.id;
  const specTopic = getSystemTopic(card.systemTopic);
  const specLabel = specTopic ? t(specTopic.titleZh, specTopic.titleEn) : t("规范", "Spec");

  const switchTransition = reduced
    ? TONE_INSTANT_TRANSITION
    : { duration: 0.18, ease: [0.23, 1, 0.32, 1] as const };

  return (
    <article
      ref={setRefs}
      id={card.id}
      data-scene-card={card.id}
      data-scene-act={card.act}
      data-scene-index={index}
      data-card-flipped={flipped ? "true" : "false"}
      aria-label={name}
      className={[
        "tone-poster-card group/card flex min-w-0 scroll-mt-[calc(4rem+var(--tone-safe-top)+1rem)] flex-col justify-between overflow-hidden rounded-[var(--tone-radius-lg)] border transition-colors",
        flipped
          ? "border-dashed border-[var(--tone-border-strong)] bg-[var(--tone-bg-recessed)]"
          : "border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]",
      ].join(" ")}
    >
      {/* Single Clean Card Header: Icon + Code + Name | Unified Do/Don't Switch + Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-5 py-3.5 sm:px-6">
        <h3 className="flex min-w-0 items-center gap-2 text-[length:var(--tone-text-base)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
          <Icon
            aria-hidden="true"
            className="size-4 shrink-0 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
          <span className="tone-tabular shrink-0 font-mono text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
            {card.code}
          </span>
          <span className="truncate">{name}</span>
        </h3>

        <div
          data-no-flip="true"
          onClick={(e) => e.stopPropagation()}
          className="flex w-full shrink-0 items-center justify-between gap-1 sm:w-auto sm:justify-end"
        >
          <ToneSegmentedControl<FaceMode>
            ariaLabel={t("切换正例与反例", "Switch between good and anti-pattern")}
            size="sm"
            locale={locale}
            value={face}
            onChange={(next) => setFlipped(next === "back")}
            options={[
              { value: "front", label: t("正例", "Do") },
              { value: "back", label: t("反例", "Don't") },
            ]}
          />

          <div className="tone-poster-icon-actions ms-1 flex items-center gap-0.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                copySectionLink(card.id, { updateHash: true });
              }}
              data-scene-permalink={card.id}
              aria-label={
                isCopied
                  ? t("已复制「{label}」链接", "Copied link to {label}", { label: name })
                  : t("复制「{label}」链接", "Copy link to {label}", { label: name })
              }
              title={isCopied ? t("已复制", "Copied") : t("复制链接", "Copy link")}
              className={[
                "tone-focus tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                isCopied ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-faint)]",
              ].join(" ")}
            >
              <span aria-hidden="true" className="icon-swap inline-grid size-4 place-items-center">
                <Link2
                  className="size-4"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  data-shown={!isCopied}
                />
                <Check
                  className="size-4"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  data-shown={isCopied}
                />
              </span>
            </button>

            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: card.systemTopic }}
              hash={card.systemTopic === "principles" ? card.id : undefined}
              data-scene-spec-link={card.systemTopic}
              onClick={(e) => e.stopPropagation()}
              onPointerEnter={() => preloadRouteSection("system")}
              onFocus={() => preloadRouteSection("system")}
              aria-label={t("查看「{label}」规范", "Open {label} specification", {
                label: specLabel,
              })}
              title={specLabel}
              className="tone-focus tone-touch-target group inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 shrink-0 transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </Link>
          </div>
        </div>
      </div>

      {/* Live Interactive Specimen Stage */}
      <div className="flex min-w-0 flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={face}
            initial={reduced ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 1 } : { opacity: 0, y: -3 }}
            transition={switchTransition}
            className="w-full min-w-0"
          >
            <PrincipleHomeScene id={card.id} locale={locale} face={face} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quiet Single-Line Takeaway (No Giant Duplicate Headline) */}
      <div className="border-t border-[var(--tone-border-subtle)] px-5 py-3 sm:px-6">
        <p
          className={[
            "text-[length:var(--tone-text-caption)] leading-[1.45]",
            flipped ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-ink-muted)]",
          ].join(" ")}
        >
          {statement}
        </p>
      </div>
    </article>
  );
});

export function OverviewPage(): React.ReactElement {
  const { locale } = useGallery();
  const navigate = useNavigate();
  const messages = getSiteMessages(locale);
  const t = useLocaleCopy("home", locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const indicatorTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);

  const [activeIdx, setActiveIdx] = React.useState(0);
  const [atlasMounted, setAtlasMounted] = React.useState(() => {
    if (typeof window === "undefined") return false;
    return isAtlasHash(window.location.hash);
  });

  const cardRefs = React.useRef<Array<HTMLElement | null>>([]);
  const atlasAnchorRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLElement | null>(null);
  const railScrubPointerIdRef = React.useRef<number | null>(null);
  const railScrubStartYRef = React.useRef<number>(0);
  const railScrubDraggedRef = React.useRef<boolean>(false);
  const railScrubLastIdxRef = React.useRef<number>(-1);
  const pendingAnchorScrollRef = React.useRef<number | null>(null);
  const cleanupStabilizeRef = React.useRef<(() => void) | null>(null);

  const registerCardRef = React.useCallback((idx: number, node: HTMLElement | null) => {
    cardRefs.current[idx] = node;
  }, []);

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

      for (let i = 0; i < PRINCIPLE_HOME_CARDS.length; i++) {
        const el = cardRefs.current[i];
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

  const scrollToCard = React.useCallback(
    (idx: number, instant = false) => {
      const clamped = Math.max(0, Math.min(PRINCIPLE_HOME_CARDS.length - 1, idx));
      setActiveIdx(clamped);

      const node = cardRefs.current[clamped];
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

      const principleIdx = resolvePrincipleFromHash(rawHash);
      if (principleIdx >= 0) {
        const card = PRINCIPLE_HOME_CARDS[principleIdx]!;
        setActiveIdx(principleIdx);
        pendingAnchorScrollRef.current = window.setTimeout(() => {
          pendingAnchorScrollRef.current = null;
          const el = document.getElementById(card.id) ?? cardRefs.current[principleIdx];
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
        PRINCIPLE_HOME_CARDS.length - 1,
        Math.round(ratio * (PRINCIPLE_HOME_CARDS.length - 1))
      );
      if (railScrubLastIdxRef.current !== idx) {
        railScrubLastIdxRef.current = idx;
        scrollToCard(idx, true);
      }
    },
    [scrollToCard]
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

      {/* Single-Column Sequential Deck: One Principle Per Row, Centered for Focus */}
      <section
        aria-label={messages.overview.sectionAria}
        className="mx-auto w-full max-w-[1024px] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24"
      >
        <div className="flex flex-col gap-6 sm:gap-7">
          {PRINCIPLE_HOME_CARDS.map((card, idx) => (
            <PrincipleSpecimenCard
              key={card.id}
              card={card}
              index={idx}
              locale={locale}
              registerCardRef={registerCardRef}
            />
          ))}

          <div
            ref={atlasAnchorRef}
            id={atlasMounted ? undefined : "system-atlas"}
            data-system-atlas-slot="true"
            className="mt-4 scroll-mt-[calc(4rem+var(--tone-safe-top)+1rem)] sm:mt-6"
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
        {PRINCIPLE_HOME_CARDS.map((card, idx) => {
          const active = idx === activeIdx;
          const prevAct = idx > 0 ? PRINCIPLE_HOME_CARDS[idx - 1]!.act : card.act;
          const hasActGap = idx > 0 && card.act !== prevAct;
          const name = t(card.zhName, card.enName);
          return (
            <button
              key={card.id}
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
                scrollToCard(idx, false);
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
