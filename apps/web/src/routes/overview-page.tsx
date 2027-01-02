import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";
import { useGallery } from "@/state/gallery-store";

type PillarId = "guidelines" | "components" | "patterns" | "ai";

const SVG_MOTION =
  "transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none";

const PILLAR_CARD_CLS =
  "tone-card tone-focus group flex min-w-0 cursor-pointer flex-col gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 pb-3.5 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--tone-border-hover)] [@media(hover:hover)]:hover:shadow-[var(--tone-shadow-md)] [@media(hover:hover)]:motion-reduce:hover:translate-y-0";

const PILLAR_STAGE_CLS =
  "w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-bg-hover)] motion-reduce:transition-none";

const POSITION_CARD_CLS =
  "tone-card tone-focus group flex min-h-[44px] min-w-0 cursor-pointer flex-col justify-start gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 text-start shadow-[var(--tone-shadow-card)] transition-[transform,translate,scale,border-color,box-shadow] duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)] select-none active:translate-y-0 active:scale-[var(--tone-press-scale-card)] active:shadow-[var(--tone-shadow-xs)] active:duration-[var(--tone-dur-press-in)] sm:p-6 motion-reduce:transition-none motion-reduce:active:scale-100 [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[var(--tone-border-hover)] [@media(hover:hover)]:hover:shadow-[var(--tone-shadow-md)] [@media(hover:hover)]:motion-reduce:hover:translate-y-0";

function PillarGraphic({ id }: { id: PillarId }): React.ReactElement {
  if (id === "guidelines") {
    return (
      <svg viewBox="0 0 220 112" className="block h-auto w-full" aria-hidden="true">
        {/* Drafting guide hairlines */}
        <g stroke="var(--tone-border)" strokeWidth="1">
          <line x1="20" y1="56" x2="200" y2="56" />
          <line x1="70" y1="16" x2="70" y2="96" />
        </g>

        {/* G2 continuous squircle + concentric inner ring */}
        <g
          className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <path
            d="M 70 24 C 91 24, 100 33, 100 56 C 100 79, 91 88, 70 88 C 49 88, 40 79, 40 56 C 40 33, 49 24, 70 24 Z"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeOpacity="0.88"
            strokeWidth="1.4"
          />
          <path
            d="M 70 36 C 82 36, 88 42, 88 56 C 88 70, 82 76, 70 76 C 58 76, 52 70, 52 56 C 52 42, 58 36, 70 36 Z"
            fill="var(--tone-bg-subtle)"
            stroke="var(--tone-ink)"
            strokeOpacity="0.34"
            strokeWidth="1"
            strokeDasharray="2.5 2.5"
          />
          <circle
            cx="70"
            cy="24"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeWidth="1.3"
          />
          <circle
            cx="100"
            cy="56"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeWidth="1.3"
          />
          <circle
            cx="70"
            cy="88"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeWidth="1.3"
          />
          <circle
            cx="40"
            cy="56"
            r="2.4"
            fill="var(--tone-bg-surface)"
            stroke="var(--tone-ink)"
            strokeWidth="1.3"
          />
        </g>

        {/* 90 / 9 / 1 proportion bar & tonal steps */}
        <rect
          x="122"
          y="30"
          width="74"
          height="14"
          rx="5"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border)"
          strokeWidth="1"
        />
        <rect
          x="127"
          y="34"
          width="48"
          height="6"
          rx="3"
          fill="var(--tone-ink)"
          fillOpacity="0.14"
        />
        <rect
          x="178"
          y="34"
          width="13"
          height="6"
          rx="3"
          fill="var(--tone-ink)"
          fillOpacity="0.88"
        />

        <rect
          x="122"
          y="54"
          width="21"
          height="28"
          rx="5"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border)"
          strokeWidth="1"
        />
        <rect
          x="148"
          y="54"
          width="21"
          height="28"
          rx="5"
          fill="var(--tone-ink)"
          fillOpacity="0.16"
        />
        <rect
          x="175"
          y="54"
          width="21"
          height="28"
          rx="5"
          fill="var(--tone-ink)"
          fillOpacity="0.9"
        />
      </svg>
    );
  }

  if (id === "components") {
    return (
      <svg viewBox="0 0 220 112" className="block h-auto w-full" aria-hidden="true">
        {/* Main specimen card */}
        <rect
          x="26"
          y="18"
          width="168"
          height="76"
          rx="10"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border)"
          strokeWidth="1.1"
        />

        {/* Segmented tabs */}
        <rect x="40" y="30" width="88" height="18" rx="6" fill="var(--tone-bg-subtle)" />
        <rect
          x="42"
          y="32"
          width="42"
          height="14"
          rx="4.5"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border)"
          strokeWidth="0.9"
        />
        <rect
          x="52"
          y="37.5"
          width="22"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.86"
        />
        <rect
          x="94"
          y="37.5"
          width="24"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.28"
        />

        {/* Tactile toggle switch */}
        <rect
          x="146"
          y="30"
          width="34"
          height="18"
          rx="9"
          fill="var(--tone-ink)"
          fillOpacity="0.88"
        />
        <circle
          cx="171"
          cy="39"
          r="6"
          fill="var(--tone-bg-surface)"
          className={`${SVG_MOTION} group-hover:-translate-x-[2px] motion-reduce:group-hover:translate-x-0`}
        />

        {/* Input row + primary CTA */}
        <rect
          x="40"
          y="60"
          width="84"
          height="20"
          rx="6"
          fill="var(--tone-bg-subtle)"
          stroke="var(--tone-border)"
          strokeWidth="1"
        />
        <rect
          x="49"
          y="68.5"
          width="42"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.34"
        />

        <g
          className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="132"
            y="60"
            width="48"
            height="20"
            rx="6"
            fill="var(--tone-ink)"
            fillOpacity="0.9"
          />
          <rect
            x="144"
            y="68.5"
            width="24"
            height="3"
            rx="1.5"
            fill="var(--tone-bg-surface)"
            fillOpacity="0.92"
          />
        </g>
      </svg>
    );
  }

  if (id === "patterns") {
    return (
      <svg viewBox="0 0 220 112" className="block h-auto w-full" aria-hidden="true">
        {/* App shell frame */}
        <rect
          x="24"
          y="16"
          width="172"
          height="80"
          rx="10"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-border)"
          strokeWidth="1.1"
        />

        {/* Sidebar pane */}
        <line x1="68" y1="16" x2="68" y2="96" stroke="var(--tone-border)" strokeWidth="1" />
        <rect
          x="34"
          y="28"
          width="24"
          height="4"
          rx="2"
          fill="var(--tone-ink)"
          fillOpacity="0.86"
        />
        <rect
          x="34"
          y="40"
          width="24"
          height="8"
          rx="3"
          fill="var(--tone-ink)"
          fillOpacity="0.12"
        />
        <rect
          x="34"
          y="54"
          width="20"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.28"
        />
        <rect
          x="34"
          y="63"
          width="22"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.22"
        />
        <rect
          x="34"
          y="72"
          width="16"
          height="3"
          rx="1.5"
          fill="var(--tone-ink)"
          fillOpacity="0.2"
        />

        {/* Workspace header + KPI row + structured panel */}
        <rect
          x="80"
          y="27"
          width="44"
          height="4.5"
          rx="2.25"
          fill="var(--tone-ink)"
          fillOpacity="0.86"
        />
        <rect
          x="160"
          y="25"
          width="24"
          height="9"
          rx="4.5"
          fill="var(--tone-ink)"
          fillOpacity="0.88"
        />

        <g
          className={`${SVG_MOTION} group-hover:-translate-y-[1.5px] motion-reduce:group-hover:translate-y-0`}
        >
          <rect
            x="80"
            y="40"
            width="49"
            height="18"
            rx="5"
            fill="var(--tone-bg-subtle)"
            stroke="var(--tone-border)"
            strokeWidth="0.9"
          />
          <rect
            x="87"
            y="46.5"
            width="20"
            height="4"
            rx="2"
            fill="var(--tone-ink)"
            fillOpacity="0.72"
          />

          <rect
            x="135"
            y="40"
            width="49"
            height="18"
            rx="5"
            fill="var(--tone-bg-subtle)"
            stroke="var(--tone-border)"
            strokeWidth="0.9"
          />
          <rect
            x="142"
            y="46.5"
            width="24"
            height="4"
            rx="2"
            fill="var(--tone-ink)"
            fillOpacity="0.48"
          />

          <rect
            x="80"
            y="64"
            width="104"
            height="22"
            rx="5"
            fill="var(--tone-bg-subtle)"
            stroke="var(--tone-border)"
            strokeWidth="0.9"
          />
          <rect
            x="88"
            y="71"
            width="52"
            height="3"
            rx="1.5"
            fill="var(--tone-ink)"
            fillOpacity="0.42"
          />
          <rect
            x="88"
            y="78"
            width="76"
            height="2.5"
            rx="1.25"
            fill="var(--tone-ink)"
            fillOpacity="0.2"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 112" className="block h-auto w-full" aria-hidden="true">
      {/* Stacked progressive-disclosure context planes */}
      <path
        d="M 64 84 L 26 72 L 64 60 L 102 72 Z"
        fill="var(--tone-ink)"
        fillOpacity="0.06"
        stroke="var(--tone-border)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M 64 72 L 26 60 L 64 48 L 102 60 Z"
        fill="var(--tone-bg-surface)"
        stroke="var(--tone-ink)"
        strokeOpacity="0.34"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <g
        className={`${SVG_MOTION} group-hover:-translate-y-[2.5px] motion-reduce:group-hover:translate-y-0`}
      >
        <path
          d="M 64 60 L 26 48 L 64 36 L 102 48 Z"
          fill="var(--tone-bg-surface)"
          stroke="var(--tone-ink)"
          strokeOpacity="0.9"
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        <circle cx="64" cy="48" r="2.6" fill="var(--tone-ink)" fillOpacity="0.9" />
      </g>

      {/* Connector */}
      <line
        x1="106"
        y1="56"
        x2="124"
        y2="56"
        stroke="var(--tone-ink)"
        strokeOpacity="0.32"
        strokeWidth="1.1"
        strokeDasharray="2.5 2.5"
      />

      {/* Agent CLI & static gate terminal */}
      <rect
        x="126"
        y="30"
        width="68"
        height="52"
        rx="9"
        fill="var(--tone-bg-surface)"
        stroke="var(--tone-border)"
        strokeWidth="1.1"
      />
      <path
        d="M 137 46 L 142 50 L 137 54"
        fill="none"
        stroke="var(--tone-ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.9"
      />
      <line
        x1="146"
        y1="54"
        x2="152"
        y2="54"
        stroke="var(--tone-ink)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeOpacity="0.9"
      />
      <rect
        x="158"
        y="48.5"
        width="26"
        height="3"
        rx="1.5"
        fill="var(--tone-ink)"
        fillOpacity="0.32"
      />
      <rect x="137" y="63" width="46" height="10" rx="4" fill="var(--tone-bg-subtle)" />
      <path
        d="M 143 68 L 145.5 70.5 L 150 65.5"
        fill="none"
        stroke="var(--tone-ink)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.86"
      />
      <rect
        x="154"
        y="66.5"
        width="22"
        height="3"
        rx="1.5"
        fill="var(--tone-ink)"
        fillOpacity="0.56"
      />
    </svg>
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

function HomeHero({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("home", locale);
  const isCjk = locale === "zh" || locale === "zh-tw" || locale === "ja";

  return (
    <header className="w-full">
      <h1
        className={`tone-display-heading [text-wrap:balance] text-[var(--tone-ink)] ${
          isCjk
            ? "text-[length:calc(clamp(2rem,4.1vw,3.25rem)*var(--tone-font-scale,1))] leading-[1.2] tracking-[-0.02em]"
            : "text-[length:calc(clamp(2.15rem,4.4vw,3.5rem)*var(--tone-font-scale,1))] leading-[1.08] tracking-[-0.03em]"
        }`}
      >
        {t("简约不简单，克制不放肆。", "Simple, not simplistic. Restrained, not loud.")}
      </h1>

      <p className="mt-5 max-w-[60ch] text-[length:calc(16px*var(--tone-font-scale,1))] leading-[1.7] text-[var(--tone-ink-secondary)] sm:text-[length:calc(17px*var(--tone-font-scale,1))]">
        {t(
          "Tone 是一套面向 AI 时代的跨端设计系统——以统一的设计规范立原则，沉淀可复制组件与整页范例，并通过离线 Skill 与审计工具让人类与 Agent 稳定交付同一套质感。",
          "Tone is an AI-native, cross-platform design system—grounding reusable components and full-page patterns in clear guidelines, with offline Skills and audit tooling for humans and agents."
        )}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">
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
        </ToneButton>

        <Link
          to={getLocalizedSystemRoute(locale)}
          onPointerEnter={() => preloadRouteSection("system", locale)}
          onFocus={() => preloadRouteSection("system", locale)}
          className="tone-focus tone-touch-target inline-flex min-h-[44px] items-center rounded-[var(--tone-radius-sm)] px-1 text-[length:calc(15px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)] motion-reduce:transition-none"
        >
          <span>{t("阅读规范", "Read guidelines")}</span>
        </Link>
      </div>
    </header>
  );
}

export function OverviewPage(): React.ReactElement {
  const { locale } = useGallery();
  const t = useLocaleCopy("home", locale);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("Tone UI · AI-Native 设计系统", "Tone UI — AI-Native Design System");
  }, [t]);

  const pillars = [
    {
      id: "guidelines" as const,
      title: t("设计规范", "Guidelines"),
      to: getLocalizedSystemRoute(locale),
      preload: "system" as const,
    },
    {
      id: "components" as const,
      title: t("组件库", "Components"),
      to: getLocalizedComponentsRoute(locale),
      preload: "components" as const,
    },
    {
      id: "patterns" as const,
      title: t("整页范例", "Patterns"),
      to: getLocalizedPatternsRoute(locale),
      preload: "patterns" as const,
    },
    {
      id: "ai" as const,
      title: t("AI 与 Skill", "AI & Skill"),
      to: getLocalizedAiRoute(locale),
      preload: "ai" as const,
    },
  ];

  const colorPosition = {
    title: t("90 / 9 / 1 色彩秩序", "90 / 9 / 1 Color Order"),
    body: t(
      "90% 中性纸面、9% 墨色层级、≤1% 语义强调，深浅双极同构。",
      "90% neutral canvas, 9% ink hierarchy, and ≤1% semantic accent across light and dark."
    ),
  };

  const shapePosition = {
    title: t("G² 曲率与物理手感", "G² Curvature & Physics"),
    body: t(
      "实底优先、连续曲率圆角与自然弹簧阻尼，克制零噪音。",
      "Solid-first surfaces, continuous G² corners, and calibrated spring physics without visual noise."
    ),
  };

  const aiPosition = {
    title: t("AI 原生离线交付", "AI-Native Offline Delivery"),
    body: t(
      "渐进披露文档、单文件零依赖 CLI 与静态门禁，让 Agent 一次写对。",
      "Progressive-disclosure docs, a zero-dependency CLI, and static audits so agents ship right the first time."
    ),
  };

  return (
    <main className="tone-vt-main flex flex-1 flex-col bg-[var(--tone-bg)]">
      <div className="mx-auto flex w-full max-w-[1040px] flex-1 flex-col gap-14 px-5 pt-14 pb-20 sm:gap-16 sm:px-8 sm:pt-20 sm:pb-28">
        <HomeHero locale={locale} />

        <section aria-label={t("核心模块", "Core pillars")} className="w-full">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <Link
                key={pillar.id}
                to={pillar.to}
                onPointerEnter={() => preloadRouteSection(pillar.preload, locale)}
                onFocus={() => preloadRouteSection(pillar.preload, locale)}
                className={PILLAR_CARD_CLS}
              >
                <div className={PILLAR_STAGE_CLS}>
                  <PillarGraphic id={pillar.id} />
                </div>
                <span className="min-w-0 truncate px-1.5 text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {pillar.title}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section aria-label={t("核心立场", "Core positions")} className="w-full">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: "color" }}
              onPointerEnter={() => preloadRouteSection("system", locale)}
              onFocus={() => preloadRouteSection("system", locale)}
              className={POSITION_CARD_CLS}
            >
              <h2 className="text-[length:calc(15.5px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {colorPosition.title}
              </h2>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                {colorPosition.body}
              </p>
            </Link>

            <Link
              to={getLocalizedSystemTopicRoute(locale)}
              params={{ topic: "shape" }}
              onPointerEnter={() => preloadRouteSection("system", locale)}
              onFocus={() => preloadRouteSection("system", locale)}
              className={POSITION_CARD_CLS}
            >
              <h2 className="text-[length:calc(15.5px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {shapePosition.title}
              </h2>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                {shapePosition.body}
              </p>
            </Link>

            <Link
              to={getLocalizedAiRoute(locale)}
              onPointerEnter={() => preloadRouteSection("ai", locale)}
              onFocus={() => preloadRouteSection("ai", locale)}
              className={POSITION_CARD_CLS}
            >
              <h2 className="text-[length:calc(15.5px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {aiPosition.title}
              </h2>
              <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                {aiPosition.body}
              </p>
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
