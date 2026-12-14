import {
  ToneDynamicPill,
  ToneFluidTray,
  ToneSelectionToolbar,
  type ToneDynamicPillStatus,
} from "@registry/systems/brands/tone/modules/fluid";
import {
  resolveToneGlassOptics,
  ToneActionButton,
  ToneGlass,
  ToneGlassPill,
  ToneProgressiveBlur,
  ToneScrollHeader,
  ToneSlideToConfirm,
  ToneSpatialPin,
  ToneSpatialStage,
} from "@registry/systems/brands/tone/modules/glass";
import {
  ToneActionSheet,
  ToneBottomTabBar,
  ToneDesktopTitlebar,
  ToneFloatingDock,
  ToneMobileHeader,
  TonePullRefresh,
  ToneSwipeRow,
} from "@registry/systems/brands/tone/modules/mobile";
import {
  ToneAnimatedItem,
  ToneAnimatedList,
} from "@registry/systems/brands/tone/modules/ui/animated-list";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneIndexBar } from "@registry/systems/brands/tone/modules/ui/index-bar";
import { ToneInfiniteScroll } from "@registry/systems/brands/tone/modules/ui/infinite-scroll";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneListCell, ToneListGroup } from "@registry/systems/brands/tone/modules/ui/list-cell";
import {
  ToneMobileNavStack,
  type ToneMobileNavEntry,
} from "@registry/systems/brands/tone/modules/ui/mobile-nav-stack";
import { ToneMobileSearchBar } from "@registry/systems/brands/tone/modules/ui/mobile-search-bar";
import { ToneNumberKeyboard } from "@registry/systems/brands/tone/modules/ui/number-keyboard";
import {
  TonePageTransition,
  type TonePageTransitionKind,
} from "@registry/systems/brands/tone/modules/ui/page-transition";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneStickyActionBar } from "@registry/systems/brands/tone/modules/ui/sticky-action-bar";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTransitionPanel } from "@registry/systems/brands/tone/modules/ui/transition-panel";
import {
  ToneWheelPicker,
  ToneWheelPickerSheet,
} from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import type { Locale } from "@tonenote/core";
import {
  Archive,
  Bell,
  Check,
  ChevronRight,
  Compass,
  Copy,
  Globe,
  Headphones,
  Heart,
  Highlighter,
  Home,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShoppingBag,
  Sparkles,
  Trash2,
  User,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  AppleGlassSlider,
  ArchitecturalOpticalBackdrop,
  OpticalDemoStage,
  useHostDarkMode,
  type OpticalPlaneMode,
} from "../optical-demo-stage";
import type { ComponentDocEntry } from "./types";

function GlassShowcaseDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [frost, setFrost] = React.useState(18);
  const [planeModeOverride, setPlaneModeOverride] = React.useState<OpticalPlaneMode | null>(null);
  const dragBoxRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(dragBoxRef);
  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const planeMode: OpticalPlaneMode =
    planeModeOverride ?? (isHostDark ? "obsidian" : "architectural");
  const isObsidian = planeMode === "obsidian";

  return (
    <div className="w-full max-w-xl min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1">
          {(
            [
              { id: "architectural", zh: "浅色背景", en: "Light" },
              { id: "obsidian", zh: "深色背景", en: "Dark" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setPlaneModeOverride(opt.id)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                planeMode === opt.id
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {isZh ? opt.zh : opt.en}
            </button>
          ))}
        </div>

        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular inline-flex items-baseline gap-1 text-[13px] text-[var(--tone-ink-muted)]"
        >
          <span>blur</span>
          <ToneRollingNumber
            locale={locale}
            value={optics.blurPx}
            decimals={0}
            suffix="px"
            stagger={false}
          />
          <span>·</span>
          <ToneRollingNumber
            locale={locale}
            value={frost}
            decimals={0}
            suffix="%"
            stagger={false}
          />
        </span>
      </div>

      <div
        ref={dragBoxRef}
        data-tone-mode={isObsidian ? "dark" : undefined}
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        className="relative h-[280px] w-full overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] text-[var(--tone-ink)]"
      >
        <div
          aria-hidden="true"
          className="tone-optical-grid pointer-events-none absolute inset-0"
        />

        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-[14px] font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "实时预览" : "Live Preview"}
              </div>
              <div className="tone-tabular mt-1 text-3xl font-semibold tracking-[-0.035em]">
                148,920
              </div>
            </div>
            <div className="flex items-end gap-1.5">
              {[36, 56, 44, 72, 52, 64].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${Math.round(h * 0.52)}px` }}
                  className={[
                    "w-2.5 rounded-t-[3px]",
                    i === 3
                      ? "bg-[var(--tone-accent)]"
                      : i % 2 === 0
                        ? "bg-[var(--tone-ink)]"
                        : "bg-[var(--tone-border-strong)]",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="h-7 w-7 rounded-[var(--tone-radius-md)] bg-[var(--tone-accent)]" />
              <span className="h-7 w-14 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)]" />
              <span className="tone-tabular font-mono text-[13px] font-medium text-[var(--tone-ink)]">
                Neutral · Regular
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-10 rounded-full bg-[var(--tone-accent)]" />
              <span className="h-2.5 w-6 rounded-full bg-[var(--tone-primary)]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-primary)] p-3 text-[var(--tone-ink-on-primary)]">
              <div className="text-[14px] opacity-80">{isZh ? "模式" : "Mode"}</div>
              <div className="tone-tabular mt-0.5 text-[14px] font-semibold">
                {isObsidian ? (isZh ? "深色" : "Dark") : isZh ? "浅色" : "Light"}
              </div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] p-3 text-[var(--tone-accent-ink)]">
              <div className="text-[14px] opacity-85">{isZh ? "模糊" : "Blur"}</div>
              <div className="tone-tabular mt-0.5 text-[14px] font-semibold">{optics.blurPx}px</div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-[var(--tone-ink)]">
              <div className="text-[14px] text-[var(--tone-ink-muted)]">
                {isZh ? "不透明" : "Opacity"}
              </div>
              <div className="tone-tabular mt-0.5 text-[14px] font-semibold">
                {optics.tintPercent}%
              </div>
            </div>
          </div>
        </div>

        <motion.div
          drag
          dragConstraints={dragBoxRef}
          dragElastic={0.08}
          dragMomentum={false}
          className="absolute top-[106px] left-1/2 z-[var(--tone-z-sticky)] -translate-x-1/2 cursor-grab active:cursor-grabbing"
        >
          <ToneGlass
            frost={frost}
            tone={isObsidian ? "dark" : "light"}
            rounded="pill"
            interactive
            bezelWidth={22}
            className="flex items-center gap-2.5 px-5 py-2.5 select-none"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
            <span className="text-[14px] font-semibold">{isZh ? "浮层玻璃" : "Overlay Glass"}</span>
            <span className="tone-tabular font-mono text-[13px] opacity-80">{frost}%</span>
          </ToneGlass>
        </motion.div>
      </div>

      <AppleGlassSlider value={frost} onChange={setFrost} locale={locale} />
    </div>
  );
}

function GlassPillDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [selected, setSelected] = React.useState<"optics" | "search" | "live">("optics");
  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={16}
      defaultMode="architectural"
      heightClass="h-[260px]"
      renderOverlay={({ frost, tone }) => {
        const isDarkGlass = tone === "dark";
        return (
          <div
            data-tone-mode={isDarkGlass ? "dark" : undefined}
            className="pointer-events-none absolute inset-0 z-[var(--tone-z-sticky)] flex flex-col items-center justify-center gap-3 p-4"
          >
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5">
              <ToneGlassPill
                variant="clear"
                frost={frost}
                tone={tone}
                interactive
                onClick={() => setSelected("optics")}
                icon={<Sparkles className="h-3.5 w-3.5" />}
                badge={<ToneKbd>New</ToneKbd>}
                className={selected === "optics" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {isZh ? "清透胶囊" : "Clear Pill"}
              </ToneGlassPill>
              <ToneGlassPill
                variant="regular"
                frost={frost}
                tone={tone}
                interactive
                onClick={() => setSelected("search")}
                icon={<Search className="h-3.5 w-3.5" />}
                badge="⌘K"
                className={selected === "search" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {isZh ? "标准胶囊" : "Regular Pill"}
              </ToneGlassPill>
              <ToneGlassPill
                variant="regular"
                frost={frost}
                tone={tone}
                interactive
                onClick={() => setSelected("live")}
                icon={<span className="h-2 w-2 rounded-full bg-[var(--tone-success)]" />}
                className={selected === "live" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {isDarkGlass ? "Dark Ink" : "Live Sync"}
              </ToneGlassPill>
            </div>
          </div>
        );
      }}
    />
  );
}

/**
 * Restored orig-tone-craft-light.png neutral monochrome progressive blur exhibit.
 * Eliminates garish rainbow gradient stripes in favor of crisp architectural edge-layer rows.
 */
function ProgressiveBlurDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [edge, setEdge] = React.useState<"both" | "bottom" | "top">("both");
  const [intensity, setIntensity] = React.useState<"subtle" | "regular" | "strong">("regular");

  const rows = [
    { id: "edge-layer-1", region: "HKG", ms: "24 ms", accent: false },
    { id: "edge-layer-2", region: "NRT", ms: "28 ms", accent: true },
    { id: "edge-layer-3", region: "SIN", ms: "32 ms", accent: false },
    { id: "edge-layer-4", region: "FRA", ms: "36 ms", accent: false },
    { id: "edge-layer-5", region: "SJC", ms: "41 ms", accent: true },
    { id: "edge-layer-6", region: "IAD", ms: "44 ms", accent: false },
    { id: "edge-layer-7", region: "LHR", ms: "47 ms", accent: false },
  ];

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(
            [
              { id: "both", zh: "上下渐变", en: "Both" },
              { id: "bottom", zh: "底部", en: "Bottom" },
              { id: "top", zh: "顶部", en: "Top" },
            ] as const
          ).map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEdge(e.id)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium transition-colors",
                edge === e.id
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {isZh ? e.zh : e.en}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["subtle", "regular", "strong"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setIntensity(lvl)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium transition-colors",
                intensity === lvl
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {lvl === "subtle"
                ? isZh
                  ? "轻"
                  : "Subtle"
                : lvl === "regular"
                  ? isZh
                    ? "标准"
                    : "Regular"
                  : isZh
                    ? "强"
                    : "Strong"}
            </button>
          ))}
        </div>
      </div>

      <div className="tone-glass-vessel relative h-[244px] w-full overflow-hidden rounded-[var(--tone-radius-xl)]">
        <div className="tone-no-scrollbar h-full space-y-2 overflow-y-auto px-3.5 py-5">
          {rows.map((r) => (
            <div
              key={r.id}
              className="tone-glass-substrate flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3.5 py-2.5 text-[13px]"
            >
              <span className="flex items-center gap-2.5 font-mono font-medium text-[var(--tone-ink)]">
                <span
                  className={[
                    "h-2 w-2 rounded-full",
                    r.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]",
                  ].join(" ")}
                />
                {r.id}
              </span>
              <span className="flex items-center gap-3 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                <span className="text-[var(--tone-ink-faint)]">{r.region}</span>
                <span className="tone-tabular text-[var(--tone-ink)]">{r.ms}</span>
              </span>
            </div>
          ))}
        </div>
        {edge === "top" || edge === "both" ? (
          <ToneProgressiveBlur edge="top" height={52} intensity={intensity} />
        ) : null}
        {edge === "bottom" || edge === "both" ? (
          <ToneProgressiveBlur edge="bottom" height={56} intensity={intensity} />
        ) : null}
      </div>
    </div>
  );
}

function ScrollHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const toggleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollTop < 120 ? 220 : 0, behavior: "smooth" });
  };

  return (
    <div className="w-full max-w-lg space-y-2.5">
      <div className="flex justify-end">
        <ToneButton size="sm" variant="outline" onClick={toggleScroll}>
          {isZh ? "滚动" : "Scroll"}
        </ToneButton>
      </div>
      <div
        ref={scrollRef}
        className="tone-stage-canvas tone-no-scrollbar relative h-[280px] w-full overflow-y-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]"
      >
        <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
          <div className="flex w-full items-center justify-between text-[14px]">
            <span className="font-semibold text-[var(--tone-ink)]">Tone Studio</span>
            <ToneBadge tone="accent" dot>
              {isZh ? "滚动吸顶" : "Scroll Aware"}
            </ToneBadge>
          </div>
        </ToneScrollHeader>
        <div className="relative h-[132px] overflow-hidden border-b border-[var(--tone-border)]">
          <ArchitecturalOpticalBackdrop />
        </div>
        <div className="space-y-2 p-4">
          {[
            {
              name: isZh ? "首页改版方案" : "Homepage Redesign",
              tag: "v2.4",
              accent: true,
            },
            {
              name: isZh ? "深色模式细节" : "Dark Mode Polish",
              tag: "Ready",
              accent: false,
            },
            {
              name: isZh ? "移动端导航优化" : "Mobile Navigation",
              tag: "Review",
              accent: false,
            },
            {
              name: isZh ? "多语言文案校对" : "Copy & Localization",
              tag: "Auto",
              accent: true,
            },
          ].map((row) => (
            <div
              key={row.name}
              className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3.5 py-3 text-[14px]"
            >
              <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                <span
                  className={[
                    "h-2 w-2 rounded-full",
                    row.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]",
                  ].join(" ")}
                />
                {row.name}
              </span>
              <span className="font-mono text-[var(--tone-ink-muted)]">{row.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Full-height uniform Obsidian/Studio optical canvas — guarantees the FluidTray never straddles
 * a dark/light seam so every row and button stays crisp and readable across all 3 morphing steps.
 */
function FluidTrayDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState<"root" | "keys" | "confirm">("root");
  const [copied, setCopied] = React.useState(false);
  const [autoRotate, setAutoRotate] = React.useState(true);

  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={22}
      defaultMode="obsidian"
      heightClass="h-[340px]"
      scrollable={false}
      renderScrollContent={({ tone }) => (
        <div
          aria-hidden="true"
          data-tone-mode={tone === "dark" ? "dark" : undefined}
          className="flex h-full flex-col justify-between p-5 font-mono text-[13px] opacity-40"
        >
          <div className="flex justify-between">
            <span>Vault · Production</span>
            <span>AES-256-GCM</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="h-16 rounded-lg border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
            <div className="h-16 rounded-lg border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)]" />
            <div className="h-16 rounded-lg border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
          </div>
        </div>
      )}
      renderOverlay={({ frost, tone }) => {
        const isDarkGlass = tone === "dark";
        const rowClass =
          "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]";
        const actionBtnClass =
          "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]";
        const primaryBtnClass =
          "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:opacity-90";
        const subtleTextClass = "text-[var(--tone-ink-secondary)]";

        return (
          <div
            data-tone-mode={isDarkGlass ? "dark" : undefined}
            className="absolute inset-0 z-[var(--tone-z-sticky)] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm">
              <ToneFluidTray
                locale={locale}
                open
                placement="inline"
                surface="glass"
                frost={frost}
                glassTone={tone}
                viewKey={step}
                title={
                  step === "root"
                    ? isZh
                      ? "工作区安全设置"
                      : "Workspace Security"
                    : step === "keys"
                      ? isZh
                        ? "API 密钥管理"
                        : "API Keys"
                      : isZh
                        ? "确认轮换密钥"
                        : "Rotate Secret Key"
                }
                onBack={
                  step === "keys"
                    ? () => setStep("root")
                    : step === "confirm"
                      ? () => setStep("keys")
                      : undefined
                }
              >
                {step === "root" ? (
                  <div className="space-y-2.5">
                    <div
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 text-[14px] ${rowClass}`}
                    >
                      <span className="font-medium">
                        {isZh ? "自动轮换策略" : "Auto-rotate tokens"}
                      </span>
                      <ToneSwitch checked={autoRotate} onCheckedChange={setAutoRotate} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("keys")}
                      className={`tone-focus tone-pressable flex h-9 w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] border px-3 text-[14px] font-medium ${actionBtnClass}`}
                    >
                      <span>{isZh ? "管理访问密钥 (2)" : "Manage API keys (2)"}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : step === "keys" ? (
                  <div className="space-y-2.5 text-[14px]">
                    <div
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 font-mono text-[13px] ${rowClass}`}
                    >
                      <span>sk_live_94f2•••a8c</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCopied(true);
                          window.setTimeout(() => setCopied(false), 1200);
                        }}
                        className="cursor-pointer font-sans text-[14px] font-medium text-[var(--tone-accent-ink)] hover:opacity-80"
                      >
                        {copied ? "✓" : isZh ? "复制" : "Copy"}
                      </button>
                    </div>
                    <div
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 font-mono text-[13px] ${rowClass}`}
                    >
                      <span>sk_edge_22c1•••e09</span>
                      <ToneBadge tone="success" dot>
                        Active
                      </ToneBadge>
                    </div>
                    <ToneButton
                      variant="destructive"
                      size="sm"
                      className="w-full"
                      onClick={() => setStep("confirm")}
                    >
                      {isZh ? "轮换生产密钥..." : "Rotate production key..."}
                    </ToneButton>
                  </div>
                ) : (
                  <div className="space-y-3 text-[14px]">
                    <p className={subtleTextClass}>
                      {isZh
                        ? "旧密钥将在 10 分钟宽限期后失效，请确认已更新环境变量。"
                        : "The current key expires after a 10-minute grace window."}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setStep("keys")}
                        className={`tone-focus tone-pressable inline-flex h-9 flex-1 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border px-3 text-[14px] font-medium ${actionBtnClass}`}
                      >
                        {isZh ? "取消" : "Cancel"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep("root")}
                        className={`tone-focus tone-pressable inline-flex h-9 flex-1 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-3 text-[14px] font-medium ${primaryBtnClass}`}
                      >
                        {isZh ? "确认轮换" : "Confirm"}
                      </button>
                    </div>
                  </div>
                )}
              </ToneFluidTray>
            </div>
          </div>
        );
      }}
    />
  );
}

function DynamicPillDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<ToneDynamicPillStatus>("loading");

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["idle", "loading", "success", "error"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium transition-colors",
                status === s
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <OpticalDemoStage
        locale={locale}
        defaultFrost={18}
        defaultMode="architectural"
        heightClass="h-[260px]"
        showControls={false}
        renderOverlay={({ frost, tone }) => (
          <div className="pointer-events-none absolute inset-x-4 top-4 z-[var(--tone-z-sticky)] flex justify-center">
            <div className="pointer-events-auto">
              <ToneDynamicPill
                locale={locale}
                position="inline"
                frost={frost}
                glassTone={tone}
                status={status}
                label={
                  status === "idle"
                    ? isZh
                      ? "边缘节点待命"
                      : "Edge standby"
                    : status === "loading"
                      ? isZh
                        ? "正在发布 87 项资产..."
                        : "Deploying 87 items..."
                      : status === "success"
                        ? isZh
                          ? "全球节点已同步"
                          : "Synced globally"
                        : isZh
                          ? "构建校验未通过"
                          : "Check failed"
                }
                detail={status === "error" ? "1 error" : "24 ms"}
                expandedContent={
                  <div className="space-y-2 text-[14px] text-[var(--tone-ink-secondary)]">
                    <div className="flex justify-between">
                      <span>Workers Edge</span>
                      <span className="font-mono text-[13px] text-[var(--tone-ink)]">312 PoPs</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Registry Hash</span>
                      <span className="font-mono text-[13px] text-[var(--tone-ink)]">b2f78954</span>
                    </div>
                  </div>
                }
              />
            </div>
          </div>
        )}
      />
    </div>
  );
}

function SelectionToolbarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [highlighted, setHighlighted] = React.useState<string>("");
  const [lastAction, setLastAction] = React.useState("");

  return (
    <div className="w-full max-w-lg space-y-3">
      <ToneSelectionToolbar
        locale={locale}
        onAction={(id, text) => {
          setLastAction(`${id} → "${text.slice(0, 28)}"`);
          if (id === "highlight") setHighlighted(text);
        }}
        actions={[
          {
            id: "copy",
            label: isZh ? "复制" : "Copy",
            icon: <Copy className="h-3.5 w-3.5" />,
          },
          {
            id: "highlight",
            label: isZh ? "标注" : "Highlight",
            icon: <Highlighter className="h-3.5 w-3.5" />,
          },
          {
            id: "ask",
            label: isZh ? "AI 解释" : "Explain",
            icon: <Sparkles className="h-3.5 w-3.5" />,
          },
        ]}
      >
        <div className="tone-glass-vessel overflow-hidden rounded-[var(--tone-radius-xl)]">
          <div className="tone-glass-substrate flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-4 py-2 text-[14px]">
            <span className="font-mono text-[var(--tone-ink-muted)]">notes.md</span>
          </div>
          <div className="space-y-2 p-4">
            <p className="text-[14px] leading-relaxed text-[var(--tone-ink)]">
              {isZh
                ? "发布摘要：87 项资源已同步至 12 个边缘节点，平均响应 24ms。"
                : "Release digest: 87 assets synced across 12 edge nodes at 24ms average."}
            </p>
          </div>
        </div>
      </ToneSelectionToolbar>

      {lastAction || highlighted ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[14px]">
          {lastAction ? (
            <span className="font-mono text-[var(--tone-ink-muted)]">{lastAction}</span>
          ) : null}
          {highlighted ? (
            <ToneBadge tone="warning">
              {isZh ? "已标注：" : "Marked: "}
              {highlighted.slice(0, 14)}
            </ToneBadge>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function TransitionPanelDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [idx, setIdx] = React.useState(0);
  const [dir, setDir] = React.useState<1 | -1>(1);
  const items = [
    {
      step: "01",
      title: isZh ? "准备页面内容" : "Prepare Content",
      meta: isZh ? "3 个模块已就绪" : "3 modules ready",
    },
    {
      step: "02",
      title: isZh ? "预览与检查" : "Preview & Review",
      meta: isZh ? "桌面 / 移动已通过" : "Desktop & mobile checked",
    },
    {
      step: "03",
      title: isZh ? "发布上线" : "Ship Live",
      meta: isZh ? "全球节点同步" : "Live worldwide",
    },
  ];

  const [detailsOpen, setDetailsOpen] = React.useState(false);
  const select = (next: number) => {
    setDir(next >= idx ? 1 : -1);
    setIdx(next);
  };

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {items.map((item, i) => (
            <button
              key={item.step}
              type="button"
              onClick={() => select(i)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                idx === i
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {item.step}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          <ToneButton
            size="sm"
            variant="outline"
            disabled={idx === 0}
            onClick={() => select(Math.max(0, idx - 1))}
          >
            ←
          </ToneButton>
          <ToneButton
            size="sm"
            variant="outline"
            disabled={idx === items.length - 1}
            onClick={() => select(Math.min(items.length - 1, idx + 1))}
          >
            →
          </ToneButton>
        </div>
      </div>
      <ToneTransitionPanel
        activeKey={idx}
        direction={dir}
        className="tone-glass-vessel rounded-[var(--tone-radius-xl)] p-4"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[var(--tone-ink)]">{items[idx].title}</span>
          <ToneBadge tone="neutral">{items[idx].meta}</ToneBadge>
        </div>
      </ToneTransitionPanel>

      {/* Paired zero-reflow ToneCollapse disclosure demo */}
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <button
          type="button"
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen((prev) => !prev)}
          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 text-left text-[13.5px] font-medium text-[var(--tone-ink)]"
        >
          <span>{isZh ? "ToneCollapse 零重排展开" : "ToneCollapse zero-reflow disclosure"}</span>
          <ChevronRight
            className={`size-3.5 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
              detailsOpen ? "rotate-90" : ""
            }`}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </button>
        <ToneCollapse open={detailsOpen} innerClassName="pt-2.5">
          <p className="border-t border-[var(--tone-border-subtle)] pt-2.5 text-[14px] leading-relaxed text-[var(--tone-ink-muted)]">
            {isZh
              ? "基于纯 CSS grid-template-rows: 0fr → 1fr（入 180ms / 出 120ms），随时可中断且自动适配减弱与 0ms 瞬时模式。"
              : "Pure CSS grid-template-rows: 0fr → 1fr (180ms enter / 120ms exit), interruptible with reduced & 0ms instant parity."}
          </p>
        </ToneCollapse>
      </div>
    </div>
  );
}

function PageTransitionDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [route, setRoute] = React.useState<"overview" | "detail" | "settings">("overview");
  const [kind, setKind] = React.useState<TonePageTransitionKind>("sibling");

  const go = (next: "overview" | "detail" | "settings", nextKind: TonePageTransitionKind) => {
    setKind(nextKind);
    setRoute(next);
  };

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 text-[14px]">
          <button
            type="button"
            onClick={() => go("overview", "sibling")}
            className={`cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 transition-colors ${
              route === "overview"
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)]"
            }`}
          >
            {isZh ? "总览" : "Overview"}
          </button>
          <button
            type="button"
            onClick={() => go("settings", "sibling")}
            className={`cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 transition-colors ${
              route === "settings"
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)]"
            }`}
          >
            {isZh ? "设置" : "Settings"}
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <TonePageTransition transitionKey={route} kind={kind} mode="presence">
          {route === "overview" ? (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {isZh ? "项目列表" : "Projects"}
              </span>
              <ToneButton size="xs" variant="outline" onClick={() => go("detail", "forward")}>
                {isZh ? "进入详情 →" : "Open detail →"}
              </ToneButton>
            </div>
          ) : route === "detail" ? (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {isZh ? "项目详情" : "Project Detail"}
              </span>
              <ToneButton size="xs" variant="outline" onClick={() => go("overview", "back")}>
                {isZh ? "← 返回列表" : "← Back to list"}
              </ToneButton>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {isZh ? "工作区设置" : "Workspace Settings"}
              </span>
            </div>
          )}
        </TonePageTransition>
      </div>
    </div>
  );
}

function AnimatedListDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState([
    { id: "1", text: "glass.tsx", size: "14.2 KB" },
    { id: "2", text: "calendar.tsx", size: "8.6 KB" },
    { id: "3", text: "command-dialog.tsx", size: "7.4 KB" },
  ]);
  const [counter, setCounter] = React.useState(4);

  const addItem = () => {
    const id = String(Date.now());
    setItems((prev) => [
      { id, text: `primitive-${counter}.tsx`, size: "3.8 KB" },
      ...prev.slice(0, 4),
    ]);
    setCounter((c) => c + 1);
  };

  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
          {items.length} {isZh ? "项" : "items"}
        </span>
        <ToneButton size="sm" variant="outline" onClick={addItem}>
          <Plus className="h-3.5 w-3.5" />
          <span>{isZh ? "插入条目" : "Prepend"}</span>
        </ToneButton>
      </div>
      <ToneAnimatedList className="space-y-1.5">
        {items.map((item) => (
          <ToneAnimatedItem
            key={item.id}
            className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 font-mono text-[13px]"
          >
            <span className="text-[var(--tone-ink)]">{item.text}</span>
            <span className="flex items-center gap-2">
              <span className="text-[13px] text-[var(--tone-ink-muted)]">{item.size}</span>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label="Remove"
                className="cursor-pointer text-[var(--tone-ink-faint)] hover:text-[var(--tone-danger)]"
              >
                ×
              </button>
            </span>
          </ToneAnimatedItem>
        ))}
      </ToneAnimatedList>
    </div>
  );
}

function SpatialStageDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [warm, setWarm] = React.useState(true);
  return (
    <div className="w-full max-w-sm space-y-3">
      <ToneSpatialStage
        frameMarks
        ambient={warm ? "warm" : "cool"}
        ambientIntensity={0.78}
        className="mx-auto h-[210px] w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]"
      >
        <div className="h-28 w-28 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-soft)]" />
        <ToneSpatialPin x="50%" y="14%" dot dotTone="accent">
          {isZh ? "卷帘 65%" : "Shades 65%"}
        </ToneSpatialPin>
        <ToneSpatialPin
          x="18%"
          y="54%"
          dot
          dotTone={warm ? "warm" : "accent"}
          onClick={() => setWarm((v) => !v)}
        >
          {warm ? "3800K" : "5200K"}
        </ToneSpatialPin>
        <ToneSpatialPin x="82%" y="82%">
          22.5°
        </ToneSpatialPin>
      </ToneSpatialStage>
      <div className="flex justify-center">
        <ToneButton variant="outline" size="sm" onClick={() => setWarm((v) => !v)}>
          {isZh ? "切换色温补光" : "Toggle Ambient Tone"}
        </ToneButton>
      </div>
    </div>
  );
}

function MobileHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="w-full max-w-[340px]">
      <div className="relative h-[260px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="absolute inset-x-0 top-0 z-[var(--tone-z-sticky)]">
          <ToneMobileHeader
            locale={locale}
            title={isZh ? "节点监控" : "Edge Nodes"}
            frost={18}
            onBack={() => setSaved(false)}
            right={
              <ToneButton variant="ghost" size="sm" onClick={() => setSaved((v) => !v)}>
                {saved ? (isZh ? "已保存" : "Saved") : isZh ? "完成" : "Done"}
              </ToneButton>
            }
          />
        </div>
        <div className="tone-no-scrollbar h-full overflow-y-auto pt-14">
          <div className="space-y-2 p-3">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] p-3.5 text-[var(--tone-ink-on-primary)]">
              <div className="text-[14px] opacity-80">
                {isZh ? "全球吞吐" : "Global Throughput"}
              </div>
              <div className="tone-tabular mt-1 text-xl font-semibold">148.9k req/s</div>
            </div>
            {[
              { name: "HKG-01 · edge-router", ms: "18 ms" },
              { name: "NRT-04 · optical-cdn", ms: "24 ms" },
              { name: "SIN-02 · auth-gateway", ms: "29 ms" },
            ].map((row) => (
              <div
                key={row.name}
                className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2.5 text-[13px]"
              >
                <span className="font-mono text-[var(--tone-ink)]">{row.name}</span>
                <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                  {row.ms}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function BottomTabBarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [active, setActive] = React.useState("home");
  const [variant, setVariant] = React.useState<"floating" | "bar">("floating");

  return (
    <div className="w-full max-w-[360px] space-y-3">
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(["floating", "bar"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-[14px] font-medium transition-colors",
                variant === v
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-[260px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="tone-no-scrollbar h-full overflow-y-auto pb-20">
          <div className="relative h-[108px] border-b border-[var(--tone-border)]">
            <ArchitecturalOpticalBackdrop />
          </div>
          <div className="space-y-2 p-3">
            {[
              { id: "home", title: "Edge Overview", accent: true },
              { id: "explore", title: "Latency Budget", accent: false },
              { id: "inbox", title: "Release 12.0", accent: false },
            ].map((card) => (
              <div
                key={card.id}
                className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3 py-2.5 text-[14px]"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                  <span
                    className={[
                      "h-2 w-2 rounded-full",
                      card.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]",
                    ].join(" ")}
                  />
                  {card.title}
                </span>
                <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">{active}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-[var(--tone-z-sticky)] p-2">
          <ToneBottomTabBar
            position="static"
            variant={variant}
            frost={18}
            activeId={active}
            onChange={setActive}
            locale={locale}
            items={[
              {
                id: "home",
                label: isZh ? "首页" : "Home",
                icon: <Home className="h-4 w-4" />,
              },
              {
                id: "explore",
                label: isZh ? "发现" : "Explore",
                icon: <Compass className="h-4 w-4" />,
              },
              {
                id: "inbox",
                label: isZh ? "消息" : "Inbox",
                icon: <MessageSquare className="h-4 w-4" />,
              },
              {
                id: "me",
                label: isZh ? "我的" : "Me",
                icon: <User className="h-4 w-4" />,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function FloatingDockDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [active, setActive] = React.useState("home");
  const [search, setSearch] = React.useState("");

  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={18}
      defaultMode="obsidian"
      heightClass="h-[260px]"
      showControls={false}
      renderOverlay={({ frost, tone }) => (
        <div
          data-tone-mode={tone === "dark" ? "dark" : undefined}
          className="pointer-events-none absolute inset-x-4 bottom-4 z-[var(--tone-z-sticky)] flex flex-col items-center gap-2"
        >
          {search ? (
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[13px] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              {search}
            </span>
          ) : null}
          <div className="pointer-events-auto">
            <ToneFloatingDock
              activeId={active}
              onChange={setActive}
              frost={frost}
              glassTone={tone}
              searchable
              searchValue={search}
              onSearchChange={setSearch}
              locale={locale}
              items={[
                {
                  id: "home",
                  label: isZh ? "首页" : "Home",
                  icon: <Home className="h-4 w-4" />,
                },
                {
                  id: "explore",
                  label: isZh ? "发现" : "Explore",
                  icon: <Compass className="h-4 w-4" />,
                },
                {
                  id: "alerts",
                  label: isZh ? "通知" : "Alerts",
                  icon: <Bell className="h-4 w-4" />,
                },
              ]}
            />
          </div>
        </div>
      )}
    />
  );
}

function ActionSheetDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [open, setOpen] = React.useState(false);
  const [lastAction, setLastAction] = React.useState("");

  return (
    <div className="relative h-[300px] w-full max-w-[340px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
      <div className="relative h-[132px] border-b border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[14px] font-semibold text-[var(--tone-ink)]">tokens-v12.json</div>
            <div className="text-[14px] text-[var(--tone-ink-muted)]">18.4 KB · 2m ago</div>
          </div>
          <ToneButton variant="outline" size="sm" onClick={() => setOpen(true)}>
            {isZh ? "操作" : "Actions"}
          </ToneButton>
        </div>
        {lastAction ? (
          <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5 text-[14px] text-[var(--tone-success-ink)]">
            <Check className="h-3.5 w-3.5" />
            <span>{lastAction}</span>
          </div>
        ) : null}
      </div>

      <ToneActionSheet
        open={open}
        contained
        onClose={() => setOpen(false)}
        title={isZh ? "文件操作" : "File actions"}
        description="tokens-v12.json"
        locale={locale}
        actions={[
          {
            id: "copy",
            label: isZh ? "复制下载链接" : "Copy link",
            icon: <Copy className="h-4 w-4" />,
            onSelect: () => {
              setLastAction(isZh ? "已复制链接" : "Link copied");
              setOpen(false);
            },
          },
          {
            id: "archive",
            label: isZh ? "移入归档" : "Archive file",
            icon: <Archive className="h-4 w-4" />,
            onSelect: () => {
              setLastAction(isZh ? "已移入归档" : "Archived");
              setOpen(false);
            },
          },
          {
            id: "delete",
            label: isZh ? "永久删除" : "Delete permanently",
            icon: <Trash2 className="h-4 w-4" />,
            destructive: true,
            onSelect: () => {
              setLastAction(isZh ? "已删除文件" : "Deleted");
              setOpen(false);
            },
          },
        ]}
      />
    </div>
  );
}

function SwipeRowDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const initial = [
    {
      id: "1",
      title: "Release v12.0",
      desc: isZh ? "12 项资源已同步至边缘" : "12 assets synced to edge",
      time: "2m",
    },
    {
      id: "2",
      title: isZh ? "首页文案更新" : "Homepage copy update",
      desc: isZh ? "等待设计确认" : "Awaiting design review",
      time: "18m",
    },
  ];
  const [rows, setRows] = React.useState(initial);

  return (
    <div className="w-full max-w-sm space-y-2">
      {rows.length === 0 ? (
        <div className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-4 py-3 text-[14px]">
          <span className="text-[var(--tone-ink-muted)]">
            {isZh ? "列表已清空" : "All cleared"}
          </span>
          <ToneButton size="sm" variant="outline" onClick={() => setRows(initial)}>
            {isZh ? "恢复" : "Restore"}
          </ToneButton>
        </div>
      ) : (
        rows.map((r) => (
          <ToneSwipeRow
            key={r.id}
            actions={[
              {
                id: "archive",
                label: isZh ? "归档" : "Archive",
                icon: <Archive className="h-4 w-4" />,
                tone: "accent",
                onClick: () => setRows((prev) => prev.filter((item) => item.id !== r.id)),
              },
              {
                id: "delete",
                label: isZh ? "删除" : "Delete",
                icon: <Trash2 className="h-4 w-4" />,
                tone: "destructive",
                onClick: () => setRows((prev) => prev.filter((item) => item.id !== r.id)),
              },
            ]}
          >
            <div className="tone-glass-vessel flex items-center justify-between px-4 py-3 text-[14px]">
              <div>
                <div className="font-medium text-[var(--tone-ink)]">{r.title}</div>
                <div className="text-[14px] text-[var(--tone-ink-muted)]">{r.desc}</div>
              </div>
              <ToneBadge tone="neutral">{r.time}</ToneBadge>
            </div>
          </ToneSwipeRow>
        ))
      )}
    </div>
  );
}

function PullRefreshDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState([
    { id: 1, title: "edge-router · HKG-01", meta: "18 ms", time: "14:20" },
    { id: 2, title: "optical-cdn · NRT-04", meta: "24 ms", time: "14:16" },
    { id: 3, title: "sync-worker · SIN-02", meta: "29 ms", time: "13:58" },
  ]);
  const [refreshing, setRefreshing] = React.useState(false);

  const runRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => window.setTimeout(r, 550));
    setItems((prev) => [
      {
        id: prev.length + 1,
        title: `sync-#${prev.length + 1} · 312 PoPs`,
        meta: "16 ms",
        time: "now",
      },
      ...prev.slice(0, 3),
    ]);
    setRefreshing(false);
  };

  return (
    <div className="tone-glass-vessel w-full max-w-sm overflow-hidden rounded-[var(--tone-radius-xl)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
        <span className="text-[14px] font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "节点遥测流" : "Node Telemetry"}
        </span>
        <ToneButton
          size="sm"
          variant="outline"
          loading={refreshing}
          onClick={() => void runRefresh()}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{isZh ? "刷新" : "Sync"}</span>
        </ToneButton>
      </div>
      <TonePullRefresh locale={locale} onRefresh={runRefresh}>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-4 py-3 text-[13px]">
              <span className="font-mono font-medium text-[var(--tone-ink)]">{item.title}</span>
              <span className="flex items-center gap-2 font-mono text-[13px]">
                <span className="text-[var(--tone-accent-ink)]">{item.meta}</span>
                <span className="text-[var(--tone-ink-muted)]">{item.time}</span>
              </span>
            </div>
          ))}
        </div>
      </TonePullRefresh>
    </div>
  );
}

function DesktopTitlebarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [searched, setSearched] = React.useState(false);

  return (
    <div className="tone-glass-vessel w-full max-w-2xl overflow-hidden rounded-[var(--tone-radius-xl)]">
      <ToneDesktopTitlebar
        locale={locale}
        title="Tone Studio"
        subtitle="main"
        searchPlaceholder={
          isZh ? "搜索文件、组件或命令..." : "Search files, components, commands..."
        }
        searchShortcut="⌘P"
        onSearchClick={() => setSearched((v) => !v)}
      />
      <div className="grid grid-cols-12 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)]">
        <div className="col-span-4 border-r border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-3 font-mono text-[13px] text-[var(--tone-ink-muted)]">
          <div className="text-[var(--tone-ink)]">▾ modules/</div>
          <div className="pl-3 text-[var(--tone-accent-ink)]">glass.tsx</div>
          <div className="pl-3">fluid.tsx</div>
          <div className="pl-3">mobile.tsx</div>
        </div>
        <div className="col-span-8 flex flex-col justify-between p-4 text-[13px]">
          <div className="font-mono text-[var(--tone-ink-secondary)]">
            {searched
              ? isZh
                ? "✓ 已触发全局命令搜索框 (⌘P)"
                : "✓ Quick command palette triggered (⌘P)"
              : 'export const appTitle = "Tone Studio";'}
          </div>
          <div className="mt-4 flex items-center justify-between text-[13px] text-[var(--tone-ink-muted)]">
            <span>UTF-8 · TSX</span>
            <span>Ln 12, Col 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LiquidActionButtonDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [deployState, setDeployState] = React.useState<"idle" | "pending" | "success">("idle");
  const [verifyState, setVerifyState] = React.useState<"idle" | "pending" | "success">("idle");

  const runCycle = React.useCallback(
    (delay: number, setState: (next: "idle" | "pending" | "success") => void) => {
      setState("pending");
      window.setTimeout(() => {
        setState("success");
        window.setTimeout(() => setState("idle"), 1600);
      }, delay);
    },
    []
  );

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ToneActionButton
        variant="primary"
        state={deployState}
        pendingLabel={isZh ? "同步中…" : "Syncing…"}
        successLabel={isZh ? "已同步" : "Synced"}
        onClick={() => runCycle(750, setDeployState)}
      >
        {isZh ? "部署边缘节点" : "Deploy Edge"}
      </ToneActionButton>
      <ToneActionButton
        variant="glass"
        state={verifyState}
        pendingLabel={isZh ? "校验中…" : "Checking…"}
        successLabel={isZh ? "通过" : "Verified"}
        onClick={() => runCycle(650, setVerifyState)}
      >
        {isZh ? "清透玻璃按钮" : "Clear Lens Action"}
      </ToneActionButton>
    </div>
  );
}

function SlideToConfirmDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  return (
    <div className="flex w-full max-w-sm flex-col items-center">
      <ToneSlideToConfirm
        pendingLabel={isZh ? "发布中…" : "Deploying…"}
        successLabel={isZh ? "已发布到生产" : "Live in production"}
        onConfirm={async () => {
          await new Promise((r) => window.setTimeout(r, 800));
        }}
      >
        {isZh ? "向右滑动确认发布" : "Slide to confirm deploy"}
      </ToneSlideToConfirm>
    </div>
  );
}

function WheelPickerDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [values, setValues] = React.useState<string[]>(["today", "14:00"]);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const columns = React.useMemo(
    () => [
      {
        id: "day",
        label: isZh ? "日期" : "Date",
        options: [
          { value: "today", label: isZh ? "今天" : "Today" },
          { value: "tomorrow", label: isZh ? "明天" : "Tomorrow" },
          { value: "fri", label: isZh ? "周五" : "Fri" },
          { value: "sat", label: isZh ? "周六" : "Sat" },
          { value: "sun", label: isZh ? "周日" : "Sun" },
        ],
      },
      {
        id: "slot",
        label: isZh ? "时段" : "Time",
        options: [
          { value: "10:00", label: "10:00" },
          { value: "12:00", label: "12:00" },
          { value: "14:00", label: "14:00" },
          { value: "16:30", label: "16:30" },
          { value: "19:00", label: "19:00" },
        ],
      },
    ],
    [isZh]
  );

  const dayLabel = columns[0]!.options.find((o) => o.value === values[0])?.label ?? values[0];
  const slotLabel = values[1] ?? "14:00";

  return (
    <div className="relative flex w-full max-w-sm flex-col gap-3">
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <ToneWheelPicker
          columns={columns}
          value={values}
          onChange={(next) => setValues(next)}
          locale={locale}
        />
      </div>
      <div className="flex items-center justify-between gap-2 px-1">
        <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-secondary)]">
          {dayLabel} · {slotLabel}
        </span>
        <ToneButton variant="outline" size="xs" onClick={() => setSheetOpen(true)}>
          {isZh ? "底部弹层" : "Sheet"}
        </ToneButton>
      </div>
      <ToneWheelPickerSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={isZh ? "预约时间" : "Schedule"}
        columns={columns}
        value={values}
        onConfirm={setValues}
        locale={locale}
      />
    </div>
  );
}

function MobileNavStackDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [depth, setDepth] = React.useState<number>(1);

  const stack = React.useMemo<ToneMobileNavEntry[]>(() => {
    const entries: ToneMobileNavEntry[] = [
      {
        key: "root",
        title: isZh ? "发现" : "Explore",
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader title={isZh ? "发现" : "Explore"} sticky={false} locale={locale} />
            <div className="flex-1 space-y-2 p-3">
              <ToneListGroup>
                <ToneListCell
                  title={isZh ? "城市漫步路线" : "City Walk Routes"}
                  value="12"
                  onClick={() => setDepth(2)}
                />
                <ToneListCell
                  title={isZh ? "周边露营地" : "Weekend Camps"}
                  value="8"
                  onClick={() => setDepth(2)}
                />
              </ToneListGroup>
            </div>
          </div>
        ),
      },
    ];

    if (depth >= 2) {
      entries.push({
        key: "detail",
        title: isZh ? "路线详情" : "Route Detail",
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader
              title={isZh ? "路线详情" : "Route Detail"}
              onBack={() => setDepth(1)}
              sticky={false}
              locale={locale}
            />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <div className="text-[15px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "法租界梧桐环线 · 5.4 km" : "Plane Tree Loop · 5.4 km"}
                </div>
                <div className="flex items-center gap-2">
                  <ToneBadge tone="accent" variant="soft">
                    4.9 ★
                  </ToneBadge>
                  <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
                    75 min
                  </span>
                </div>
              </div>
              <ToneButton variant="primary" size="sm" onClick={() => setDepth(3)}>
                {isZh ? "进入预订" : "Book"}
              </ToneButton>
            </div>
          </div>
        ),
      });
    }

    if (depth >= 3) {
      entries.push({
        key: "checkout",
        title: isZh ? "确认预约" : "Confirm",
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader
              title={isZh ? "确认预约" : "Confirm"}
              onBack={() => setDepth(2)}
              sticky={false}
              locale={locale}
            />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="tone-tabular text-[22px] font-semibold text-[var(--tone-ink)]">
                ¥68.00
              </div>
              <ToneButton variant="secondary" size="sm" onClick={() => setDepth(1)}>
                {isZh ? "返回首页" : "Back to Root"}
              </ToneButton>
            </div>
          </div>
        ),
      });
    }

    return entries;
  }, [depth, isZh, locale]);

  return (
    <div className="h-[260px] w-full max-w-[340px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]">
      <ToneMobileNavStack
        stack={stack}
        onPop={() => setDepth((d) => Math.max(1, d - 1))}
        contained
        locale={locale}
      />
    </div>
  );
}

function MobileSearchBarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [recent, setRecent] = React.useState<string[]>(
    isZh ? ["手冲咖啡", "降噪耳机", "机票改签"] : ["Pour-over coffee", "ANC headphones", "Flights"]
  );
  const hot = isZh
    ? ["露营装备", "胶片相机", "极简台灯", "机械键盘"]
    : ["Camping", "Film camera", "Desk lamp", "Keyboards"];

  const suggestions = React.useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return [q, isZh ? `${q} 精选` : `${q} curated`, isZh ? `${q} 附近门店` : `${q} nearby`];
  }, [query, isZh]);

  return (
    <div className="w-full max-w-sm">
      <ToneMobileSearchBar
        value={query}
        onChange={setQuery}
        onSubmit={(val) => {
          if (val && !recent.includes(val)) {
            setRecent((prev) => [val, ...prev.slice(0, 4)]);
          }
        }}
        recentSearches={recent}
        onClearRecent={() => setRecent([])}
        hotSearches={hot}
        suggestions={suggestions}
        locale={locale}
      />
    </div>
  );
}

function IndexBarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [picked, setPicked] = React.useState<string>(isZh ? "上海" : "Shanghai");

  const sections = React.useMemo(
    () => [
      {
        index: "B",
        items: [
          { id: "bj", label: isZh ? "北京" : "Beijing", meta: "+86 10" },
          { id: "ba", label: isZh ? "包头" : "Baotou", meta: "+86 472" },
        ],
      },
      {
        index: "C",
        items: [
          { id: "cd", label: isZh ? "成都" : "Chengdu", meta: "+86 28" },
          { id: "cq", label: isZh ? "重庆" : "Chongqing", meta: "+86 23" },
        ],
      },
      {
        index: "H",
        items: [
          { id: "hz", label: isZh ? "杭州" : "Hangzhou", meta: "+86 571" },
          { id: "hk", label: isZh ? "香港" : "Hong Kong", meta: "+852" },
        ],
      },
      {
        index: "S",
        items: [
          { id: "sh", label: isZh ? "上海" : "Shanghai", meta: "+86 21" },
          { id: "sz", label: isZh ? "深圳" : "Shenzhen", meta: "+86 755" },
          { id: "su", label: isZh ? "苏州" : "Suzhou", meta: "+86 512" },
        ],
      },
      {
        index: "T",
        items: [
          { id: "tyo", label: isZh ? "东京" : "Tokyo", meta: "+81 3" },
          { id: "tpe", label: isZh ? "台北" : "Taipei", meta: "+886 2" },
        ],
      },
    ],
    [isZh]
  );

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex items-center justify-between px-1 text-[14px]">
        <span className="text-[var(--tone-ink-muted)]">{isZh ? "当前城市" : "City"}</span>
        <span className="font-medium text-[var(--tone-ink)]">{picked}</span>
      </div>
      <ToneIndexBar
        sections={sections}
        height={240}
        onItemClick={(item) => setPicked(item.label)}
        locale={locale}
      />
    </div>
  );
}

function InfiniteScrollDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [count, setCount] = React.useState(6);
  const [hasError, setHasError] = React.useState(false);

  const loadMore = React.useCallback(async () => {
    setHasError(false);
    await new Promise((r) => window.setTimeout(r, 420));
    setCount((prev) => Math.min(18, prev + 4));
  }, []);

  return (
    <div className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
          {count} / 18
        </span>
        <div className="flex items-center gap-1.5">
          <ToneButton variant="outline" size="xs" onClick={() => setHasError((e) => !e)}>
            {hasError ? (isZh ? "清除错误" : "Clear") : isZh ? "模拟失败" : "Error"}
          </ToneButton>
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              setHasError(false);
              setCount(6);
            }}
          >
            {isZh ? "重置" : "Reset"}
          </ToneButton>
        </div>
      </div>
      <div
        ref={rootRef}
        className="tone-scrollbar h-[220px] overflow-y-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
      >
        <ul className="divide-y divide-[var(--tone-border-subtle)]">
          {Array.from({ length: count }).map((_, idx) => (
            <li
              key={idx}
              className="flex items-center justify-between px-4 py-3 text-[14px] text-[var(--tone-ink)]"
            >
              <span>{isZh ? `精选动态 #${idx + 1}` : `Feed item #${idx + 1}`}</span>
              <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
                {idx + 1}m
              </span>
            </li>
          ))}
        </ul>
        <ToneInfiniteScroll
          hasMore={count < 18}
          error={hasError}
          scrollRootRef={rootRef}
          onLoadMore={loadMore}
          locale={locale}
        />
      </div>
    </div>
  );
}

function NumberKeyboardDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [amount, setAmount] = React.useState("128.50");
  const [mode, setMode] = React.useState<"sidebar" | "default">("sidebar");

  const handleInput = (key: string) => {
    setAmount((prev) => {
      if (key === "." && prev.includes(".")) return prev;
      if (prev.length >= 9) return prev;
      return prev === "0" && key !== "." ? key : `${prev}${key}`;
    });
  };

  return (
    <div className="w-full max-w-[340px] space-y-2.5">
      <div className="flex items-center justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <span className="tone-tabular text-[22px] font-semibold text-[var(--tone-ink)]">
          ¥{amount || "0"}
        </span>
        <ToneButton
          variant="ghost"
          size="xs"
          onClick={() => setMode((m) => (m === "sidebar" ? "default" : "sidebar"))}
        >
          {mode === "sidebar" ? (isZh ? "标准" : "Default") : isZh ? "侧栏键位" : "Sidebar"}
        </ToneButton>
      </div>
      <ToneNumberKeyboard
        inline
        mode={mode}
        extraKey="."
        confirmLabel={isZh ? "支付" : "Pay"}
        onInput={handleInput}
        onDelete={() => setAmount((prev) => prev.slice(0, -1))}
        onConfirm={() => {}}
        locale={locale}
      />
    </div>
  );
}

function ListCellDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [wlan, setWlan] = React.useState(true);

  return (
    <div className="w-full max-w-sm space-y-4">
      <ToneListGroup title={isZh ? "通用" : "General"}>
        <ToneListCell
          leadingIcon={<Wifi size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={isZh ? "无线局域网" : "Wi-Fi"}
          trailing={<ToneSwitch checked={wlan} onCheckedChange={setWlan} />}
        />
        <ToneListCell
          leadingIcon={<Globe size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={isZh ? "语言与地区" : "Language"}
          value={isZh ? "简体中文" : "English"}
          onClick={() => {}}
        />
        <ToneListCell
          leadingIcon={<Shield size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={isZh ? "隐私与安全" : "Privacy"}
          value={isZh ? "面容 ID" : "Face ID"}
          onClick={() => {}}
        />
      </ToneListGroup>
      <ToneListGroup>
        <ToneListCell
          title={isZh ? "退出登录" : "Sign Out"}
          destructive
          showChevron={false}
          onClick={() => {}}
        />
      </ToneListGroup>
    </div>
  );
}

function StickyActionBarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [liked, setLiked] = React.useState(false);
  const [cartCount, setCartCount] = React.useState(2);
  const [variant, setVariant] = React.useState<"bar" | "floating">("bar");

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-end">
        <ToneButton
          variant="outline"
          size="xs"
          onClick={() => setVariant((v) => (v === "bar" ? "floating" : "bar"))}
        >
          {variant === "bar" ? (isZh ? "切换悬浮" : "Floating") : isZh ? "切换贴底" : "Bar"}
        </ToneButton>
      </div>
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] pt-8">
        <ToneStickyActionBar
          position="static"
          variant={variant}
          icons={[
            {
              id: "support",
              label: isZh ? "客服" : "Chat",
              icon: <Headphones size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              onClick: () => {},
            },
            {
              id: "fav",
              label: isZh ? "收藏" : "Save",
              icon: <Heart size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              active: liked,
              onClick: () => setLiked((v) => !v),
            },
            {
              id: "cart",
              label: isZh ? "购物袋" : "Bag",
              icon: <ShoppingBag size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              badge: cartCount,
              onClick: () => {},
            },
          ]}
          secondaryAction={{
            label: isZh ? "加入购物袋" : "Add to Bag",
            onClick: () => setCartCount((c) => c + 1),
          }}
          primaryAction={{
            label: isZh ? "立即购买" : "Buy Now",
            onClick: () => {},
          }}
          locale={locale}
        />
      </div>
    </div>
  );
}

export const FLUID_MOBILE_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Fluid & Glass (9) ──
  {
    slug: "glass",
    name: "Overlay Glass",
    nameZh: "浮层玻璃",
    exportName: "ToneGlass",
    category: "core",
    registryItem: "glass",
    keywords: [
      "frost",
      "blur",
      "refraction",
      "specular",
      "surface",
      "overlay",
      "毛玻璃",
      "浮层玻璃",
    ],
    wideStage: true,
    code: `import { ToneGlass } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneGlass frost={18} rounded="pill" interactive bezelWidth={22} className="px-5 py-2.5">
      Overlay Glass
    </ToneGlass>
  );
}`,
    props: [
      {
        name: "frost",
        type: "number (0..100)",
        defaultValue: "33",
        descriptionZh: "磨砂程度（0–100），数值越大越朦胧。",
        descriptionEn: "Frost level (0–100) controlling blur and translucency.",
      },
      {
        name: "variant",
        type: '"regular" | "clear" | "elevated"',
        defaultValue: '"regular"',
        descriptionZh: "预设通透与磨砂档位。",
        descriptionEn: "Preset clarity level.",
      },
      {
        name: "tone",
        type: '"auto" | "light" | "dark"',
        defaultValue: '"auto"',
        descriptionZh: "自动或手动指定浅色/深色文字风格。",
        descriptionEn: "Automatic or manual light/dark foreground style.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用鼠标悬停高光与按压反馈。",
        descriptionEn: "Enable pointer highlight and press feedback.",
      },
    ],
    renderDemo: (locale) => <GlassShowcaseDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={16}
          rounded="pill"
          bezelWidth={14}
          className="relative z-10 px-3.5 py-1.5 text-[14px] font-semibold"
        >
          Overlay Glass
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "glass-pill",
    name: "Glass Pill",
    nameZh: "玻璃胶囊",
    exportName: "ToneGlassPill",
    category: "core",
    registryItem: "glass",
    keywords: ["capsule", "floating", "chip", "glass", "胶囊"],
    wideStage: true,
    code: `import { ToneGlassPill } from "@/components/tone/glass";
import { Sparkles } from "lucide-react";

export function Example() {
  return (
    <ToneGlassPill variant="clear" interactive icon={<Sparkles className="h-3.5 w-3.5" />} badge="New">
      Clear Pill
    </ToneGlassPill>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"regular" | "clear"',
        defaultValue: '"regular"',
        descriptionZh: "清透或标准磨砂玻璃胶囊。",
        descriptionEn: "Clear or regular pill glass.",
      },
      {
        name: "icon",
        type: "React.ReactNode",
        descriptionZh: "左侧图标或状态圆点。",
        descriptionEn: "Leading icon slot.",
      },
      {
        name: "badge",
        type: "React.ReactNode",
        descriptionZh: "右侧徽标或快捷键。",
        descriptionEn: "Trailing badge or shortcut.",
      },
    ],
    renderDemo: (locale) => <GlassPillDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <div className="relative z-10">
          <ToneGlassPill variant="clear" icon={<Sparkles className="h-3 w-3" />} badge="New">
            Glass Pill
          </ToneGlassPill>
        </div>
      </div>
    ),
  },
  {
    slug: "progressive-blur",
    name: "Progressive Blur",
    nameZh: "渐进模糊",
    exportName: "ToneProgressiveBlur",
    category: "core",
    registryItem: "glass",
    keywords: ["backdrop", "fade", "edge", "feather", "渐进模糊"],
    code: `import { ToneProgressiveBlur } from "@/components/tone/glass";

export function Example() {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl border">
      <div className="tone-scrollbar h-full space-y-2 overflow-y-auto p-3">
        <div className="rounded-lg border p-3 font-mono text-[13px]">edge-layer-1 · 24 ms</div>
        <div className="rounded-lg border p-3 font-mono text-[13px]">edge-layer-2 · 28 ms</div>
      </div>
      <ToneProgressiveBlur edge="bottom" height={56} intensity="regular" />
    </div>
  );
}`,
    props: [
      {
        name: "edge",
        type: '"top" | "bottom" | "left" | "right"',
        defaultValue: '"bottom"',
        descriptionZh: "渐进模糊贴边方向。",
        descriptionEn: "Feathered edge orientation.",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "64",
        descriptionZh: "渐变带高度（px）。",
        descriptionEn: "Gradient band height in px.",
      },
      {
        name: "intensity",
        type: '"subtle" | "regular" | "strong"',
        defaultValue: '"regular"',
        descriptionZh: "模糊强度档位。",
        descriptionEn: "Blur strength preset.",
      },
    ],
    renderDemo: (locale) => <ProgressiveBlurDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="tone-glass-vessel relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] p-2">
        <div className="space-y-1.5 font-mono text-[13px]">
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-1</span>
            <span className="text-[var(--tone-ink-muted)]">24ms</span>
          </div>
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-2</span>
            <span className="text-[var(--tone-accent-ink)]">28ms</span>
          </div>
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-3</span>
            <span className="text-[var(--tone-ink-muted)]">32ms</span>
          </div>
        </div>
        <ToneProgressiveBlur edge="bottom" height={40} intensity="strong" />
      </div>
    ),
  },
  {
    slug: "scroll-header",
    name: "Scroll Header",
    nameZh: "滚动吸顶玻璃栏",
    exportName: "ToneScrollHeader",
    category: "core",
    registryItem: "glass",
    keywords: ["sticky", "navbar", "scroll", "blur", "吸顶栏"],
    wideStage: true,
    code: `import * as React from "react";
import { ToneScrollHeader } from "@/components/tone/glass";

export function Example() {
  const scrollRef = React.useRef<HTMLDivElement>(null);
  return (
    <div ref={scrollRef} className="tone-scrollbar h-64 overflow-y-auto rounded-xl border">
      <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
        <div className="flex w-full justify-between text-[14px] font-semibold">
          <span>Tone Studio</span>
          <span>Live</span>
        </div>
      </ToneScrollHeader>
      <div className="h-96 p-4">Scroll down to preview header</div>
    </div>
  );
}`,
    props: [
      {
        name: "threshold",
        type: "number",
        defaultValue: "12",
        descriptionZh: "滚动多少像素后切换为实心玻璃栏。",
        descriptionEn: "Scroll threshold in px to crystallize.",
      },
      {
        name: "scrollTargetRef",
        type: "React.RefObject<HTMLElement | null>",
        descriptionZh: "监听局部滚动容器时传入对应 Ref。",
        descriptionEn: "Optional local scroll container ref.",
      },
    ],
    renderDemo: (locale) => <ScrollHeaderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={24}
          rounded="md"
          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between !rounded-none border-b border-[var(--tone-border)] px-2.5 py-1.5 text-[14px] font-semibold"
        >
          <span>Tone Studio</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "fluid-tray",
    name: "Fluid Tray",
    nameZh: "流体多级托盘",
    exportName: "ToneFluidTray",
    category: "core",
    registryItem: "fluid",
    keywords: ["family", "morph", "sheet", "drawer", "spring", "流体托盘"],
    wideStage: true,
    code: `import * as React from "react";
import { ToneFluidTray } from "@/components/tone/fluid";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [view, setView] = React.useState<"root" | "keys">("root");
  return (
    <ToneFluidTray
      open
      placement="inline"
      viewKey={view}
      title={view === "root" ? "Security" : "API Keys"}
      onBack={view === "keys" ? () => setView("root") : undefined}
    >
      <ToneButton size="sm" onClick={() => setView(view === "root" ? "keys" : "root")}>
        Switch view
      </ToneButton>
    </ToneFluidTray>
  );
}`,
    props: [
      {
        name: "viewKey",
        type: "string",
        descriptionZh: "当前视图标识，变化时自动测量并弹簧形变容器高度。",
        descriptionEn: "View identifier driving spring height morph.",
      },
      {
        name: "placement",
        type: '"bottom" | "center" | "inline"',
        defaultValue: '"bottom"',
        descriptionZh: "底部停靠、居中浮层或内嵌展示。",
        descriptionEn: "Tray placement mode.",
      },
      {
        name: "onBack",
        type: "() => void",
        descriptionZh: "传入后在标题栏左侧显示返回按钮。",
        descriptionEn: "Shows header back button when provided.",
      },
    ],
    renderDemo: (locale) => <FluidTrayDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop dark />
        <ToneGlass
          frost={24}
          tone="dark"
          rounded="xl"
          className="relative z-10 w-36 px-3 py-2 text-[14px]"
        >
          <div className="font-semibold">Security</div>
          <div className="mt-1 flex justify-between opacity-75">
            <span>API Keys</span>
            <span>→</span>
          </div>
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "dynamic-pill",
    name: "Dynamic Pill",
    nameZh: "灵动状态胶囊",
    exportName: "ToneDynamicPill",
    category: "core",
    registryItem: "fluid",
    keywords: ["island", "status", "live", "capsule", "灵动岛", "状态胶囊"],
    wideStage: true,
    code: `import { ToneDynamicPill } from "@/components/tone/fluid";

export function Example() {
  return (
    <ToneDynamicPill
      position="inline"
      status="loading"
      label="Deploying 87 items..."
      detail="24 ms"
      expandedContent={<div className="text-[14px]">312 edge PoPs synced</div>}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"idle" | "loading" | "success" | "error"',
        descriptionZh: "胶囊当前的状态样式。",
        descriptionEn: "Operational status.",
      },
      {
        name: "expandedContent",
        type: "React.ReactNode",
        descriptionZh: "点击胶囊后平滑展开的详情面板。",
        descriptionEn: "Expanded detail content.",
      },
    ],
    renderDemo: (locale) => <DynamicPillDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={22}
          rounded="pill"
          className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 text-[14px] font-medium"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]" />
          <span>Synced · 24ms</span>
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "selection-toolbar",
    name: "Selection Toolbar",
    nameZh: "划词悬浮工具栏",
    exportName: "ToneSelectionToolbar",
    category: "core",
    registryItem: "fluid",
    keywords: ["text", "highlight", "popover", "editor", "划词", "选中工具条"],
    code: `import { ToneSelectionToolbar } from "@/components/tone/fluid";

export function Example() {
  return (
    <ToneSelectionToolbar
      actions={[
        { id: "copy", label: "Copy" },
        { id: "highlight", label: "Highlight" },
      ]}
      onAction={(id, text) => console.log(id, text)}
    >
      <p className="rounded-lg border p-4 text-sm">Select any phrase to reveal actions.</p>
    </ToneSelectionToolbar>
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneSelectionAction>",
        descriptionZh: "划词后悬浮玻璃栏中的操作按钮。",
        descriptionEn: "Floating toolbar actions.",
      },
      {
        name: "onAction",
        type: "(actionId: string, selectedText: string) => void",
        descriptionZh: "点击操作时返回动作 ID 与选中文本。",
        descriptionEn: "Unified callback with action ID and selected string.",
      },
    ],
    renderDemo: (locale) => <SelectionToolbarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex flex-col items-center gap-2">
        <ToneGlass
          frost={22}
          rounded="pill"
          className="inline-flex items-center gap-2 px-3 py-1 text-[14px] font-medium"
        >
          <span>Copy</span>
          <span className="opacity-35">|</span>
          <span className="text-[var(--tone-accent-ink)]">AI</span>
        </ToneGlass>
        <div className="tone-glass-vessel rounded-[var(--tone-radius-md)] px-3 py-1 text-[14px] text-[var(--tone-ink-muted)]">
          <span className="rounded bg-[var(--tone-accent-soft)] px-1 text-[var(--tone-accent-ink)]">
            Selected
          </span>{" "}
          text
        </div>
      </div>
    ),
  },
  {
    slug: "transition-panel",
    name: "Transition Panel",
    nameZh: "动效切换容器",
    exportName: "ToneTransitionPanel",
    category: "core",
    registryItem: "transition-panel",
    keywords: [
      "motion",
      "animate",
      "swap",
      "panel",
      "collapse",
      "presence",
      "过渡面板",
      "折叠展开",
    ],
    code: `import * as React from "react";
import { ToneCollapse } from "@/components/ui/presence";
import { ToneTransitionPanel } from "@/components/ui/transition-panel";

export function Example() {
  const [step, setStep] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  return (
    <div className="space-y-3">
      <ToneTransitionPanel activeKey={step} direction={1}>
        <div className="p-4 text-sm">Panel #{step + 1}</div>
      </ToneTransitionPanel>
      <ToneCollapse open={open}>
        <div className="pt-2 text-sm">Zero-reflow grid collapse content</div>
      </ToneCollapse>
    </div>
  );
}`,
    props: [
      {
        name: "activeKey",
        type: "string | number",
        descriptionZh: "变化时触发方向性弹簧位移切换。",
        descriptionEn: "Key driving spring transitions.",
      },
      {
        name: "direction",
        type: "1 | -1",
        defaultValue: "1",
        descriptionZh: "前进或后退切换方向。",
        descriptionEn: "Forward or backward motion direction.",
      },
    ],
    renderDemo: (locale) => <TransitionPanelDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5">
        <div className="inline-flex gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] p-0.5 font-mono text-[13px]">
          <span className="px-1.5 py-0.5 text-[var(--tone-ink-faint)]">01</span>
          <span className="tone-glass-lens rounded-[3px] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            02
          </span>
          <span className="px-1.5 py-0.5 text-[var(--tone-ink-faint)]">03</span>
        </div>
        <div className="tone-glass-vessel rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[14px]">
          <div className="font-semibold text-[var(--tone-ink)]">Step 02</div>
          <div className="text-[var(--tone-ink-muted)]">84 / 84 passed</div>
        </div>
      </div>
    ),
  },
  {
    slug: "page-transition",
    name: "Page Transition",
    nameZh: "页面转场容器",
    exportName: "TonePageTransition",
    category: "core",
    registryItem: "page-transition",
    keywords: ["page", "route", "view transition", "navigation", "页面切换", "路由转场"],
    code: `import { TonePageTransition, useToneViewTransition } from "@/components/ui/page-transition";

export function Example({ pathname }: { pathname: string }) {
  const { start } = useToneViewTransition();
  return (
    <TonePageTransition transitionKey={pathname} kind="sibling">
      <main>Page content</main>
    </TonePageTransition>
  );
}`,
    props: [
      {
        name: "transitionKey",
        type: "string | number",
        descriptionZh: "标识当前路由或页面视图的键，变化时播放轻量的页面转场。",
        descriptionEn: "Key identifying the active route or view segment.",
      },
      {
        name: "kind",
        type: '"sibling" | "forward" | "back" | "fade" | "none"',
        defaultValue: '"sibling"',
        descriptionZh: "空间导航关系：同级淡入、下钻前移、返回后退或 0ms 瞬切。",
        descriptionEn:
          "Spatial navigation semantics: sibling fade, hierarchical drill-in/back, or instant.",
      },
      {
        name: "mode",
        type: '"enter" | "presence"',
        defaultValue: '"enter"',
        descriptionZh: "enter 无阻塞快速入场；presence 等待旧页退场后再进场。",
        descriptionEn: "Non-blocking enter-only transition or full exit/enter AnimatePresence.",
      },
    ],
    renderDemo: (locale) => <PageTransitionDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5">
        <div className="flex items-center justify-between font-mono text-[13px] text-[var(--tone-ink-muted)]">
          <span>/list</span>
          <span>→</span>
          <span className="font-medium text-[var(--tone-ink)]">/detail</span>
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-left text-[14px]">
          <div className="font-semibold text-[var(--tone-ink)]">180ms · 14px</div>
        </div>
      </div>
    ),
  },
  {
    slug: "animated-list",
    name: "Animated List",
    nameZh: "动效列表",
    exportName: "ToneAnimatedList",
    category: "core",
    registryItem: "animated-list",
    keywords: ["list", "spring", "reorder", "insert", "列表动画"],
    code: `import { ToneAnimatedList, ToneAnimatedItem } from "@/components/ui/animated-list";

export function Example() {
  return (
    <ToneAnimatedList className="space-y-2">
      <ToneAnimatedItem key="1">glass.tsx</ToneAnimatedItem>
      <ToneAnimatedItem key="2">calendar.tsx</ToneAnimatedItem>
    </ToneAnimatedList>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "由 ToneAnimatedItem 组成的子项集合。",
        descriptionEn: "Animated list children.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "列表外容器样式类。",
        descriptionEn: "Container class name.",
      },
    ],
    renderDemo: (locale) => <AnimatedListDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1 font-mono text-[13px]">
        <div className="tone-glass-vessel flex justify-between rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[var(--tone-ink)]">
          <span>glass.tsx</span>
          <span className="text-[var(--tone-accent-ink)]">+</span>
        </div>
        <div className="tone-glass-vessel flex justify-between rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[var(--tone-ink-muted)]">
          <span>tabs.tsx</span>
          <span>×</span>
        </div>
      </div>
    ),
  },

  // ── Spatial Stage (L2) ──
  {
    slug: "spatial-stage",
    name: "Spatial Stage",
    nameZh: "空间舞台",
    exportName: "ToneSpatialStage",
    category: "core",
    registryItem: "glass",
    keywords: ["spatial", "stage", "pin", "callout", "ambient", "frame", "空间舞台", "锚点"],
    code: `import { ToneSpatialStage, ToneSpatialPin } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneSpatialStage frameMarks ambient="warm" ambientIntensity={0.75} className="h-52 w-64">
      <ToneSpatialPin x="50%" y="14%" dot dotTone="accent">Shades 65%</ToneSpatialPin>
      <ToneSpatialPin x="18%" y="52%" dot dotTone="warm">3800K</ToneSpatialPin>
      <ToneSpatialPin x="82%" y="84%">22.5°</ToneSpatialPin>
    </ToneSpatialStage>
  );
}`,
    props: [
      {
        name: "frameMarks",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示四角裁切标记。",
        descriptionEn: "Render architectural corner registration brackets.",
      },
      {
        name: "ambient",
        type: '"none" | "warm" | "cool" | "neutral"',
        defaultValue: '"none"',
        descriptionZh: "随当前状态变化的柔和径向光。",
        descriptionEn: "Functional stateful radial ambient glow.",
      },
      {
        name: "ambientIntensity",
        type: "number",
        defaultValue: "0.75",
        descriptionZh: "柔光强度（0–1）。",
        descriptionEn: "Normalized ambient glow intensity (0–1).",
      },
    ],
    renderDemo: (locale) => <SpatialStageDemo locale={locale} />,
    renderThumbnail: () => (
      <ToneSpatialStage
        frameMarks
        ambient="warm"
        ambientIntensity={0.65}
        className="h-24 w-44 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]"
      >
        <div className="h-12 w-12 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)]" />
        <ToneSpatialPin x="50%" y="18%" dot dotTone="accent">
          65%
        </ToneSpatialPin>
        <ToneSpatialPin x="78%" y="80%">
          22.5°
        </ToneSpatialPin>
      </ToneSpatialStage>
    ),
  },
  {
    slug: "liquid-action-button",
    name: "Action Button",
    nameZh: "异步动作按钮",
    exportName: "ToneActionButton",
    category: "core",
    registryItem: "glass",
    keywords: ["action", "async", "pending", "button", "confirm", "异步按钮", "焦点动作"],
    code: `import * as React from "react";
import { ToneActionButton } from "@/components/tone/glass";

export function Example() {
  const [state, setState] = React.useState<"idle" | "pending" | "success">("idle");
  const handleDeploy = () => {
    setState("pending");
    window.setTimeout(() => setState("success"), 900);
  };
  return (
    <ToneActionButton
      variant="primary"
      state={state}
      pendingLabel="Deploying…"
      successLabel="Deployed"
      onClick={handleDeploy}
    >
      Deploy Edge
    </ToneActionButton>
  );
}`,
    props: [
      {
        name: "state",
        type: '"idle" | "pending" | "success" | "error"',
        defaultValue: '"idle"',
        descriptionZh: "动作状态，自动切换加载中与成功的文案。",
        descriptionEn: "Action state driving pending and success label morphs.",
      },
      {
        name: "variant",
        type: '"primary" | "glass" | "secondary"',
        defaultValue: '"glass"',
        descriptionZh: "主色、玻璃或次级表面。",
        descriptionEn: "Primary, glass lens, or secondary surface.",
      },
      {
        name: "pendingLabel",
        type: "ReactNode",
        descriptionZh: "进行中的替代文案。",
        descriptionEn: "Label shown while pending.",
      },
      {
        name: "successLabel",
        type: "ReactNode",
        descriptionZh: "成功后的替代文案。",
        descriptionEn: "Label shown on success.",
      },
      {
        name: "onClick",
        type: "() => void",
        descriptionZh: "点击回调；具体异步时序由调用方驱动 state。",
        descriptionEn: "Click handler; the caller drives `state` over time.",
      },
      {
        name: "children",
        type: "ReactNode",
        descriptionZh: "空闲态默认文案。",
        descriptionEn: "Default idle label.",
      },
    ],
    renderDemo: (locale) => <LiquidActionButtonDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={18}
          rounded="pill"
          bezelWidth={14}
          className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 text-[14px] font-semibold"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
          <span>Deploy Edge</span>
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "slide-to-confirm",
    name: "Slide to Confirm",
    nameZh: "滑动确认",
    exportName: "ToneSlideToConfirm",
    category: "core",
    registryItem: "glass",
    keywords: ["slide", "confirm", "gesture", "tactile", "drag", "滑动确认", "高危确认"],
    code: `import { ToneSlideToConfirm } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneSlideToConfirm
      size="md"
      pendingLabel="Deploying…"
      successLabel="Confirmed"
      onConfirm={() => new Promise((r) => setTimeout(r, 800))}
    >
      Slide to confirm deploy
    </ToneSlideToConfirm>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        descriptionZh: "滑轨引导提示文案。",
        descriptionEn: "Track prompt label.",
      },
      {
        name: "onConfirm",
        type: "() => Promise<void> | void",
        descriptionZh: "滑至终点时触发的异步确认回调。",
        descriptionEn: "Async confirmation handler invoked at track end.",
      },
      {
        name: "size",
        type: '"md" | "lg" | "xl" | "hero"',
        defaultValue: '"md"',
        descriptionZh: "轨道高度尺寸。",
        descriptionEn: "Track height size.",
      },
    ],
    renderDemo: (locale) => <SlideToConfirmDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="tone-glass-substrate relative flex h-10 w-44 items-center rounded-[var(--tone-radius-md)] p-1">
        <div className="tone-glass-lens flex h-8 w-10 items-center justify-center rounded-[var(--tone-radius-sm)] text-[14px] font-semibold text-[var(--tone-ink)]">
          →
        </div>
        <span className="flex-1 pr-2 text-center text-[14px] font-medium text-[var(--tone-ink-muted)]">
          Slide
        </span>
      </div>
    ),
  },

  // ── Mobile & Desktop (7) ──
  {
    slug: "mobile-header",
    name: "Mobile Header",
    nameZh: "移动端导航栏",
    exportName: "ToneMobileHeader",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["ios", "navbar", "back", "topbar", "移动端顶栏"],
    code: `import { ToneMobileHeader } from "@/components/tone/mobile";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneMobileHeader
      title="Edge Nodes"
      onBack={() => history.back()}
      right={<ToneButton variant="ghost" size="sm">Done</ToneButton>}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "导航栏主标题。",
        descriptionEn: "Header title.",
      },
      {
        name: "onBack",
        type: "() => void",
        descriptionZh: "传入后自动渲染左侧返回按钮。",
        descriptionEn: "Renders leading back control when provided.",
      },
      {
        name: "variant",
        type: '"bar" | "pills"',
        defaultValue: '"bar"',
        descriptionZh: "通栏顶栏或分离式浮层玻璃胶囊顶栏。",
        descriptionEn: "Full-width bar or detached floating Overlay Glass pills.",
      },
      {
        name: "right",
        type: "React.ReactNode",
        descriptionZh: "右侧操作按钮槽位。",
        descriptionEn: "Trailing action slot.",
      },
    ],
    renderDemo: (locale) => <MobileHeaderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={24}
          rounded="md"
          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between !rounded-none border-b border-[var(--tone-border)] px-2.5 py-1.5 text-[14px]"
        >
          <span>‹</span>
          <span className="font-semibold">Nodes</span>
          <span className="text-[var(--tone-accent-ink)]">Done</span>
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "bottom-tab-bar",
    name: "Bottom Tab Bar",
    nameZh: "底部标签栏",
    exportName: "ToneBottomTabBar",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["tabbar", "mobile", "ios", "navigation", "底部导航"],
    code: `import * as React from "react";
import { ToneBottomTabBar } from "@/components/tone/mobile";
import { Home, Compass, User } from "lucide-react";

export function Example() {
  const [active, setActive] = React.useState("home");
  return (
    <ToneBottomTabBar
      position="static"
      variant="floating"
      activeId={active}
      onChange={setActive}
      items={[
        { id: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
        { id: "explore", label: "Explore", icon: <Compass className="h-4 w-4" /> },
        { id: "me", label: "Me", icon: <User className="h-4 w-4" /> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneBottomTabItem>",
        descriptionZh: "底部导航项（含图标与角标）。",
        descriptionEn: "Tab items with icon and optional badge.",
      },
      {
        name: "variant",
        type: '"bar" | "floating"',
        defaultValue: '"bar"',
        descriptionZh: "贴底导航条或悬浮玻璃胶囊。",
        descriptionEn: "Docked bar or floating glass pill.",
      },
    ],
    renderDemo: (locale) => <BottomTabBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-end justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] pb-2">
        <ArchitecturalOpticalBackdrop />
        <ToneGlass
          frost={22}
          rounded="pill"
          className="relative z-10 flex w-40 items-center justify-around px-2 py-1.5"
        >
          <Home className="h-3.5 w-3.5 text-[var(--tone-accent)]" />
          <Compass className="h-3.5 w-3.5 opacity-60" />
          <MessageSquare className="h-3.5 w-3.5 opacity-60" />
          <User className="h-3.5 w-3.5 opacity-60" />
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "floating-dock",
    name: "Floating Dock",
    nameZh: "悬浮栏",
    exportName: "ToneFloatingDock",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["dock", "ios26", "glass", "floating", "search", "悬浮坞"],
    wideStage: true,
    code: `import * as React from "react";
import { ToneFloatingDock } from "@/components/tone/mobile";
import { Home, Compass, Bell } from "lucide-react";

export function Example() {
  const [active, setActive] = React.useState("home");
  return (
    <ToneFloatingDock
      activeId={active}
      onChange={setActive}
      searchable
      items={[
        { id: "home", label: "Home", icon: <Home className="h-4 w-4" /> },
        { id: "explore", label: "Explore", icon: <Compass className="h-4 w-4" /> },
        { id: "alerts", label: "Alerts", icon: <Bell className="h-4 w-4" /> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "searchable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "附带可展开搜索胶囊。",
        descriptionEn: "Attach expandable search pill.",
      },
      {
        name: "variant",
        type: '"regular" | "clear"',
        defaultValue: '"regular"',
        descriptionZh: "玻璃透光风格。",
        descriptionEn: "Glass clarity preset.",
      },
    ],
    renderDemo: (locale) => <FloatingDockDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <ArchitecturalOpticalBackdrop dark />
        <ToneGlass
          frost={20}
          tone="dark"
          rounded="pill"
          data-tone-mode="dark"
          className="relative z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5"
        >
          <Home className="h-3.5 w-3.5" />
          <Compass className="h-3.5 w-3.5 opacity-70" />
          <span className="h-3 w-px bg-[var(--tone-border-strong)]" />
          <Search className="h-3.5 w-3.5 opacity-70" />
        </ToneGlass>
      </div>
    ),
  },
  {
    slug: "action-sheet",
    name: "Action Sheet",
    nameZh: "底部操作表",
    exportName: "ToneActionSheet",
    category: "overlay",
    registryItem: "mobile",
    keywords: ["ios", "sheet", "menu", "mobile", "底部菜单"],
    code: `import * as React from "react";
import { ToneActionSheet } from "@/components/tone/mobile";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <ToneButton variant="outline" onClick={() => setOpen(true)}>Actions</ToneButton>
      <ToneActionSheet
        open={open}
        onClose={() => setOpen(false)}
        title="File actions"
        actions={[
          { id: "copy", label: "Copy link", onSelect: () => setOpen(false) },
          { id: "delete", label: "Delete", destructive: true, onSelect: () => setOpen(false) },
        ]}
      />
    </>
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneActionSheetItem>",
        descriptionZh: "操作列表项数组。",
        descriptionEn: "Action list items.",
      },
      {
        name: "open",
        type: "boolean",
        descriptionZh: "控制操作表开关状态。",
        descriptionEn: "Open state.",
      },
    ],
    renderDemo: (locale) => <ActionSheetDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 space-y-1 text-center text-[14px]">
        <div className="tone-glass-vessel divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)]">
          <div className="py-1 font-medium text-[var(--tone-ink)]">Copy link</div>
          <div className="py-1 font-medium text-[var(--tone-danger)]">Delete</div>
        </div>
        <div className="tone-glass-vessel rounded-[var(--tone-radius-md)] py-1 font-medium text-[var(--tone-ink-muted)]">
          Cancel
        </div>
      </div>
    ),
  },
  {
    slug: "swipe-row",
    name: "Swipe Row",
    nameZh: "滑动操作行",
    exportName: "ToneSwipeRow",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["gesture", "swipe", "list", "delete", "左滑删除"],
    code: `import { ToneSwipeRow } from "@/components/tone/mobile";

export function Example() {
  return (
    <ToneSwipeRow
      actions={[
        { id: "archive", label: "Archive", tone: "accent", onClick: () => {} },
        { id: "delete", label: "Delete", tone: "destructive", onClick: () => {} },
      ]}
    >
      <div className="p-3 text-[14px]">Swipe left to reveal actions</div>
    </ToneSwipeRow>
  );
}`,
    props: [
      {
        name: "actions",
        type: "ReadonlyArray<ToneSwipeAction>",
        descriptionZh: "滑出后展示的操作按钮数组。",
        descriptionEn: "Revealed swipe actions.",
      },
      {
        name: "actionWidth",
        type: "number",
        defaultValue: "72",
        descriptionZh: "单个滑动操作按钮宽度。",
        descriptionEn: "Width per action button.",
      },
    ],
    renderDemo: (locale) => <SwipeRowDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex h-11 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[14px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex flex-1 items-center truncate bg-[var(--tone-glass-vessel-bg)] px-2.5 font-medium text-[var(--tone-ink)]">
          v12.0
        </div>
        <div className="flex items-center bg-[var(--tone-accent)] px-2 font-medium text-[var(--tone-ink-on-accent)]">
          Arc
        </div>
        <div className="flex items-center bg-[var(--tone-danger)] px-2 font-medium text-[var(--tone-ink-on-danger)]">
          Del
        </div>
      </div>
    ),
  },
  {
    slug: "pull-refresh",
    name: "Pull Refresh",
    nameZh: "下拉刷新",
    exportName: "TonePullRefresh",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["pull", "refresh", "gesture", "mobile", "下拉刷新"],
    code: `import { TonePullRefresh } from "@/components/tone/mobile";

export function Example() {
  return (
    <TonePullRefresh onRefresh={async () => new Promise((r) => setTimeout(r, 600))}>
      <div className="p-4 text-[14px]">Pull down to refresh feed</div>
    </TonePullRefresh>
  );
}`,
    props: [
      {
        name: "onRefresh",
        type: "() => Promise<void> | void",
        descriptionZh: "达到阈值释放后执行的异步刷新函数。",
        descriptionEn: "Async refresh handler.",
      },
      {
        name: "threshold",
        type: "number",
        defaultValue: "56",
        descriptionZh: "触发刷新的下拉距离（px）。",
        descriptionEn: "Pull threshold in px.",
      },
    ],
    renderDemo: (locale) => <PullRefreshDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="tone-glass-vessel w-44 overflow-hidden rounded-[var(--tone-radius-md)] text-[14px]">
        <div className="flex items-center justify-center gap-1.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] py-1.5 text-[var(--tone-accent-ink)]">
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="font-medium">Syncing…</span>
        </div>
        <div className="flex justify-between px-2.5 py-1.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
          <span>HKG-01</span>
          <span>18 ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "desktop-titlebar",
    name: "Desktop Titlebar",
    nameZh: "桌面端标题栏",
    exportName: "ToneDesktopTitlebar",
    category: "navigation",
    registryItem: "mobile",
    keywords: ["electron", "tauri", "macos", "window", "titlebar", "桌面顶栏"],
    wideStage: true,
    code: `import { ToneDesktopTitlebar } from "@/components/tone/mobile";

export function Example() {
  return (
    <ToneDesktopTitlebar
      title="Tone Studio"
      subtitle="main"
      searchPlaceholder="Search files..."
      searchShortcut="⌘P"
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "桌面窗口标题。",
        descriptionEn: "Window title.",
      },
      {
        name: "searchPlaceholder",
        type: "string",
        descriptionZh: "居中搜索触发栏占位提示。",
        descriptionEn: "Center search input placeholder.",
      },
      {
        name: "onSearchClick",
        type: "() => void",
        descriptionZh: "点击居中搜索框的回调。",
        descriptionEn: "Search bar click callback.",
      },
    ],
    renderDemo: (locale) => <DesktopTitlebarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="tone-glass-vessel w-44 overflow-hidden rounded-[var(--tone-radius-md)]">
        <div className="flex h-7 items-center justify-between border-b border-[var(--tone-border-subtle)] px-2">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[var(--tone-danger)]/70" />
            <span className="h-2 w-2 rounded-full bg-[var(--tone-warning)]/70" />
            <span className="h-2 w-2 rounded-full bg-[var(--tone-success)]/70" />
          </div>
          <span className="rounded bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
            ⌘P
          </span>
        </div>
        <div className="px-2.5 py-1.5 font-mono text-[13px] text-[var(--tone-ink-muted)]">
          index.tsx
        </div>
      </div>
    ),
  },
  // ── Native Mobile App / H5 Primitives (8) ──
  {
    slug: "wheel-picker",
    name: "Wheel Picker",
    nameZh: "滚轮选择器",
    exportName: "ToneWheelPicker",
    category: "form",
    registryItem: "wheel-picker",
    keywords: ["wheel", "picker", "ios", "mobile", "h5", "cascade", "滚轮", "选择器", "移动端"],
    code: `import { ToneWheelPicker } from "@/components/ui/wheel-picker";

export function Example() {
  return (
    <ToneWheelPicker
      columns={[
        {
          id: "day",
          label: "Date",
          options: [
            { value: "today", label: "Today" },
            { value: "tomorrow", label: "Tomorrow" },
            { value: "fri", label: "Fri" },
          ],
        },
        {
          id: "slot",
          label: "Time",
          options: [
            { value: "10:00", label: "10:00" },
            { value: "14:00", label: "14:00" },
            { value: "19:00", label: "19:00" },
          ],
        },
      ]}
      defaultValue={["today", "14:00"]}
    />
  );
}`,
    props: [
      {
        name: "columns",
        type: "ReadonlyArray<ToneWheelPickerColumn>",
        descriptionZh: "滚轮列定义，支持单列或多列级联。",
        descriptionEn: "Column definitions supporting single or cascading multi-column wheels.",
      },
      {
        name: "value",
        type: "ReadonlyArray<string>",
        descriptionZh: "按列索引对应的受控选中值数组。",
        descriptionEn: "Controlled selected option values indexed by column.",
      },
      {
        name: "visibleCount",
        type: "3 | 5 | 7",
        defaultValue: "5",
        descriptionZh: "可见行数（奇数）。",
        descriptionEn: "Odd number of visible rows.",
      },
      {
        name: "haptic",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "跨越刻度时触发轻微触觉反馈。",
        descriptionEn: "Fire tactile detent feedback when crossing items.",
      },
    ],
    renderDemo: (locale) => <WheelPickerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1 text-center font-mono text-[13px]">
        <div className="text-[var(--tone-ink-faint)] opacity-45">12:00</div>
        <div className="tone-tabular rounded bg-[var(--tone-bg-subtle)] py-0.5 font-medium text-[var(--tone-ink)]">
          14:00
        </div>
        <div className="text-[var(--tone-ink-faint)] opacity-45">16:30</div>
      </div>
    ),
  },
  {
    slug: "mobile-nav-stack",
    name: "Mobile Nav Stack",
    nameZh: "移动端导航栈",
    exportName: "ToneMobileNavStack",
    category: "navigation",
    registryItem: "mobile-nav-stack",
    keywords: ["stack", "swipe", "back", "ios", "mobile", "h5", "navigation", "侧滑返回", "路由栈"],
    code: `import { ToneMobileNavStack } from "@/components/ui/mobile-nav-stack";

export function Example({
  stack,
  onPop,
}: {
  stack: Array<{ key: string; render: () => React.ReactNode }>;
  onPop: () => void;
}) {
  return <ToneMobileNavStack stack={stack} onPop={onPop} edgeSwipeBack />;
}`,
    props: [
      {
        name: "stack",
        type: "ReadonlyArray<ToneMobileNavEntry>",
        descriptionZh: "按栈底到栈顶排列的页面数组，末项为当前前台页。",
        descriptionEn: "Ordered screen stack from root to foreground screen.",
      },
      {
        name: "onPop",
        type: "() => void",
        descriptionZh: "左边缘侧滑返回超过阈值释放后触发的出栈回调。",
        descriptionEn: "Pop handler invoked when edge-swipe back commits.",
      },
      {
        name: "edgeSwipeBack",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "开启左边缘手势跟手拖拽返回。",
        descriptionEn: "Enable iOS-style left-edge swipe-back gesture.",
      },
      {
        name: "popThreshold",
        type: "number",
        defaultValue: "0.35",
        descriptionZh: "松手提交返回所需的容器宽度比例。",
        descriptionEn: "Fraction of width needed to commit pop on release.",
      },
    ],
    renderDemo: (locale) => <MobileNavStackDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-14 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        <div className="absolute inset-y-0 left-0 w-10 bg-[var(--tone-bg-stage)]" />
        <div className="absolute inset-y-0 right-0 left-7 flex flex-col justify-between border-l border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-sm)]">
          <span className="text-[14px] font-medium text-[var(--tone-ink)]">Detail View</span>
          <span className="h-1.5 w-14 rounded-full bg-[var(--tone-bg-subtle)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "mobile-search-bar",
    name: "Mobile Search Bar",
    nameZh: "移动端搜索栏",
    exportName: "ToneMobileSearchBar",
    category: "form",
    registryItem: "mobile-search-bar",
    keywords: ["search", "mobile", "h5", "cancel", "history", "trending", "搜索栏", "移动端"],
    code: `import { ToneMobileSearchBar } from "@/components/ui/mobile-search-bar";

export function Example() {
  return (
    <ToneMobileSearchBar
      placeholder="Search…"
      recentSearches={["Coffee", "Headphones"]}
      hotSearches={["Camping", "Film camera"]}
      onSubmit={(q) => console.log(q)}
    />
  );
}`,
    props: [
      {
        name: "showCancel",
        type: '"focus" | "always" | "never"',
        defaultValue: '"focus"',
        descriptionZh: "右侧取消按钮的展示时机。",
        descriptionEn: "Visibility policy for the trailing Cancel button.",
      },
      {
        name: "recentSearches",
        type: "ReadonlyArray<string>",
        descriptionZh: "空输入聚焦时展示的最近搜索标签。",
        descriptionEn: "Recent query pills shown when focused with empty input.",
      },
      {
        name: "hotSearches",
        type: "ReadonlyArray<string>",
        descriptionZh: "热门搜索词标签列表。",
        descriptionEn: "Trending search pills.",
      },
      {
        name: "suggestions",
        type: "ReadonlyArray<string>",
        descriptionZh: "键入过程中的实时联想建议。",
        descriptionEn: "Live search suggestions while typing.",
      },
    ],
    renderDemo: (locale) => <MobileSearchBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-48 items-center gap-1.5">
        <div className="flex h-7 flex-1 items-center gap-1.5 rounded-full bg-[var(--tone-bg-surface)] px-2.5 text-[14px] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-border)]">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span>Search…</span>
        </div>
        <span className="text-[14px] font-medium text-[var(--tone-ink-secondary)]">Cancel</span>
      </div>
    ),
  },
  {
    slug: "index-bar",
    name: "Index Bar",
    nameZh: "字母索引栏",
    exportName: "ToneIndexBar",
    category: "navigation",
    registryItem: "index-bar",
    keywords: ["index", "alphabet", "city", "contacts", "mobile", "h5", "字母索引", "城市选择"],
    code: `import { ToneIndexBar } from "@/components/ui/index-bar";

export function Example() {
  return (
    <ToneIndexBar
      height={320}
      sections={[
        { index: "B", items: [{ id: "bj", label: "Beijing", meta: "+86 10" }] },
        { index: "S", items: [{ id: "sh", label: "Shanghai", meta: "+86 21" }] },
      ]}
      onItemClick={(item) => console.log(item.label)}
    />
  );
}`,
    props: [
      {
        name: "sections",
        type: "ReadonlyArray<ToneIndexSection<T>>",
        descriptionZh: "按字母或符号分组的列表数据。",
        descriptionEn: "Grouped sections indexed by anchor label.",
      },
      {
        name: "height",
        type: "number | string",
        defaultValue: "360",
        descriptionZh: "内部滚动容器高度。",
        descriptionEn: "Scroll container height.",
      },
      {
        name: "stickyHeaders",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "滚动时分组标题吸顶。",
        descriptionEn: "Keep section headers sticky while scrolling.",
      },
      {
        name: "onItemClick",
        type: "(item: T, sectionIndex: string) => void",
        descriptionZh: "点击列表项的回调。",
        descriptionEn: "Item click callback.",
      },
    ],
    renderDemo: (locale) => <IndexBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-16 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[14px]">
        <div className="flex-1">
          <div className="bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[13px] font-semibold text-[var(--tone-ink-muted)]">
            S
          </div>
          <div className="px-2 py-1 text-[var(--tone-ink)]">Shanghai</div>
        </div>
        <div className="flex flex-col items-center justify-center gap-1 border-l border-[var(--tone-border-subtle)] px-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[var(--tone-accent)] font-mono text-[13px] leading-none text-[var(--tone-ink-on-accent)]">
            S
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "infinite-scroll",
    name: "Infinite Scroll",
    nameZh: "触底无限加载",
    exportName: "ToneInfiniteScroll",
    category: "data",
    registryItem: "infinite-scroll",
    keywords: ["infinite", "scroll", "feed", "load", "mobile", "h5", "无限加载", "触底加载"],
    code: `import { ToneInfiniteScroll } from "@/components/ui/infinite-scroll";

export function Example({
  hasMore,
  loadMore,
}: {
  hasMore: boolean;
  loadMore: () => Promise<void>;
}) {
  return <ToneInfiniteScroll hasMore={hasMore} onLoadMore={loadMore} threshold={180} />;
}`,
    props: [
      {
        name: "hasMore",
        type: "boolean",
        descriptionZh: "是否仍有下一页数据。",
        descriptionEn: "Whether more pages remain to be fetched.",
      },
      {
        name: "onLoadMore",
        type: "() => Promise<void> | void",
        descriptionZh: "哨兵进入阈值后触发的加载函数。",
        descriptionEn: "Loader triggered when sentinel enters threshold.",
      },
      {
        name: "error",
        type: "boolean | string | null",
        descriptionZh: "报错时展示可点击重试按钮。",
        descriptionEn: "Error state or custom message showing inline retry.",
      },
      {
        name: "threshold",
        type: "number",
        defaultValue: "180",
        descriptionZh: "提前触发加载的底部边距（px）。",
        descriptionEn: "Bottom preload margin in pixels.",
      },
    ],
    renderDemo: (locale) => <InfiniteScrollDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 flex-col gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-[14px]">
        <div className="h-2 w-24 rounded-full bg-[var(--tone-bg-subtle)]" />
        <div className="h-2 w-16 rounded-full bg-[var(--tone-bg-subtle)]" />
        <div className="mt-1 flex items-center gap-2 text-[var(--tone-ink-muted)]">
          <span className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
          <span>End</span>
          <span className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "number-keyboard",
    name: "Number Keyboard",
    nameZh: "安全数字键盘",
    exportName: "ToneNumberKeyboard",
    category: "form",
    registryItem: "number-keyboard",
    keywords: [
      "keypad",
      "keyboard",
      "pin",
      "payment",
      "amount",
      "mobile",
      "h5",
      "数字键盘",
      "支付键盘",
    ],
    code: `import { ToneNumberKeyboard } from "@/components/ui/number-keyboard";

export function Example({
  onInput,
  onDelete,
}: {
  onInput: (k: string) => void;
  onDelete: () => void;
}) {
  return (
    <ToneNumberKeyboard
      inline
      mode="sidebar"
      extraKey="."
      confirmLabel="Pay"
      onInput={onInput}
      onDelete={onDelete}
    />
  );
}`,
    props: [
      {
        name: "mode",
        type: '"default" | "sidebar"',
        defaultValue: '"default"',
        descriptionZh: "标准三列数字盘或带右侧主确认按钮的四列支付键盘。",
        descriptionEn: "3-column standard pad or 4-column sidebar layout with Confirm button.",
      },
      {
        name: "extraKey",
        type: "string | null",
        defaultValue: '"."',
        descriptionZh: "左下角附加键字符（如小数点或 X），传 null 隐藏。",
        descriptionEn: "Optional bottom-left key (e.g. '.' or 'X').",
      },
      {
        name: "shuffle",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "弹出时随机打乱 0–9 键位（安全密码场景）。",
        descriptionEn: "Randomize digit key order on open.",
      },
      {
        name: "inline",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "内联渲染而非固定在视口底部。",
        descriptionEn: "Render inline instead of fixed to bottom viewport.",
      },
    ],
    renderDemo: (locale) => <NumberKeyboardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-4 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1.5 text-center font-mono text-[13px]">
        <div className="col-span-3 grid grid-cols-3 gap-1">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <span
              key={n}
              className="rounded bg-[var(--tone-bg-surface)] py-0.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
            >
              {n}
            </span>
          ))}
        </div>
        <div className="col-span-1 flex items-center justify-center rounded bg-[var(--tone-primary)] font-sans text-[14px] font-medium text-[var(--tone-ink-on-primary)]">
          Pay
        </div>
      </div>
    ),
  },
  {
    slug: "list-cell",
    name: "Inset List Cell",
    nameZh: "分组列表项",
    exportName: "ToneListCell",
    category: "navigation",
    registryItem: "list-cell",
    keywords: ["list", "cell", "group", "ios", "settings", "mobile", "h5", "分组列表", "设置项"],
    code: `import { ToneListCell, ToneListGroup } from "@/components/ui/list-cell";

export function Example() {
  return (
    <ToneListGroup title="General">
      <ToneListCell title="Language" value="English" onClick={() => {}} />
      <ToneListCell title="Privacy" value="Face ID" onClick={() => {}} />
    </ToneListGroup>
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "列表项主标题。",
        descriptionEn: "Primary row title.",
      },
      {
        name: "value",
        type: "React.ReactNode",
        descriptionZh: "右侧对齐的等宽数值或状态文本。",
        descriptionEn: "Right-aligned tabular value text.",
      },
      {
        name: "leadingIcon",
        type: "React.ReactNode",
        descriptionZh: "左侧图标槽位。",
        descriptionEn: "Leading icon slot.",
      },
      {
        name: "trailing",
        type: "React.ReactNode",
        descriptionZh: "右侧自定义控件槽（如 Switch / Badge）。",
        descriptionEn: "Custom trailing control slot (e.g. Switch / Badge).",
      },
    ],
    renderDemo: (locale) => <ListCellDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-44 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] text-[14px] shadow-[var(--tone-shadow-border)]">
        <div className="flex items-center justify-between px-2.5 py-1.5">
          <span className="font-medium text-[var(--tone-ink)]">Wi-Fi</span>
          <span className="text-[var(--tone-ink-muted)]">On</span>
        </div>
        <div className="flex items-center justify-between px-2.5 py-1.5">
          <span className="font-medium text-[var(--tone-ink)]">Privacy</span>
          <ChevronRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "sticky-action-bar",
    name: "Sticky Action Bar",
    nameZh: "底部吸底操作栏",
    exportName: "ToneStickyActionBar",
    category: "navigation",
    registryItem: "sticky-action-bar",
    keywords: ["sticky", "action", "bar", "cart", "buy", "cta", "mobile", "h5", "吸底栏", "下单栏"],
    code: `import { ToneStickyActionBar } from "@/components/ui/sticky-action-bar";

export function Example() {
  return (
    <ToneStickyActionBar
      position="static"
      secondaryAction={{ label: "Add to Bag", onClick: () => {} }}
      primaryAction={{ label: "Buy Now", onClick: () => {} }}
    />
  );
}`,
    props: [
      {
        name: "icons",
        type: "ReadonlyArray<ToneStickyActionIcon>",
        descriptionZh: "左侧 44px 触控图标操作数组（支持角标与激活态）。",
        descriptionEn: "Leading 44px touch icon actions with optional badges.",
      },
      {
        name: "primaryAction",
        type: "ToneStickyActionButton",
        descriptionZh: "右侧主 CTA 按钮配置。",
        descriptionEn: "Primary right-aligned CTA button config.",
      },
      {
        name: "secondaryAction",
        type: "ToneStickyActionButton",
        descriptionZh: "可选次要 CTA 按钮配置。",
        descriptionEn: "Optional secondary CTA button config.",
      },
      {
        name: "variant",
        type: '"bar" | "floating"',
        defaultValue: '"bar"',
        descriptionZh: "贴底通栏或悬浮玻璃胶囊样式。",
        descriptionEn: "Flush bottom bar or detached floating glass capsule.",
      },
    ],
    renderDemo: (locale) => <StickyActionBarDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="flex w-44 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1.5">
        <Heart className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
        <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
        <span className="ml-auto rounded-full bg-[var(--tone-primary)] px-2.5 py-0.5 text-[14px] font-medium text-[var(--tone-ink-on-primary)]">
          Buy
        </span>
      </div>
    ),
  },
];
