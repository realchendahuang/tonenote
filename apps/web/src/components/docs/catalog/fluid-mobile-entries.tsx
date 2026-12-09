import {
  ToneActionSheet,
  ToneBottomTabBar,
  ToneDesktopTitlebar,
  ToneDynamicPill,
  ToneFloatingDock,
  ToneFluidTray,
  ToneMobileHeader,
  TonePullRefresh,
  ToneSelectionToolbar,
  ToneSwipeRow,
  type ToneDynamicPillStatus,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneGlass,
  ToneGlassPill,
  ToneProgressiveBlur,
  ToneScrollHeader,
  ToneSpatialPin,
  ToneSpatialStage,
} from "@registry/systems/brands/tone/modules/glass";
import { ToneActionButton, ToneSlideToConfirm } from "@registry/systems/brands/tone/primitives";
import {
  ToneAnimatedItem,
  ToneAnimatedList,
  ToneBadge,
  ToneButton,
  ToneKbd,
  TonePageTransition,
  ToneRollingNumber,
  ToneSwitch,
  ToneTransitionPanel,
  resolveToneGlassOptics,
  type TonePageTransitionKind,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import {
  Archive,
  Bell,
  Check,
  Compass,
  Copy,
  Highlighter,
  Home,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Sparkles,
  Trash2,
  User,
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
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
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
          className="tone-tabular inline-flex items-baseline gap-1 text-[11px] text-[var(--tone-ink-muted)]"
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
              <div
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[10px] tracking-[0.08em] text-[var(--tone-ink-faint)] uppercase"
              >
                LIVE PREVIEW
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
              <span className="tone-tabular font-mono text-xs font-semibold tracking-tight text-[var(--tone-ink)]">
                OPTICAL · 1.48 IOR
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-10 rounded-full bg-[var(--tone-accent)]" />
              <span className="h-2.5 w-6 rounded-full bg-[var(--tone-primary)]" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-primary)] p-3 text-[var(--tone-ink-on-primary)]">
              <div className="text-[10px] opacity-70">{isZh ? "模式" : "MODE"}</div>
              <div className="tone-tabular mt-0.5 text-sm font-semibold">
                {isObsidian ? (isZh ? "深色" : "Dark") : isZh ? "浅色" : "Light"}
              </div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] p-3 text-[var(--tone-accent-ink)]">
              <div className="text-[10px] opacity-80">{isZh ? "模糊" : "BLUR"}</div>
              <div className="tone-tabular mt-0.5 text-sm font-semibold">{optics.blurPx}px</div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-[var(--tone-ink)]">
              <div className="text-[10px] text-[var(--tone-ink-faint)]">
                {isZh ? "不透明" : "OPACITY"}
              </div>
              <div className="tone-tabular mt-0.5 text-sm font-semibold">{optics.tintPercent}%</div>
            </div>
          </div>
        </div>

        <motion.div
          drag
          dragConstraints={dragBoxRef}
          dragElastic={0.08}
          dragMomentum={false}
          className="absolute top-[106px] left-1/2 z-20 -translate-x-1/2 cursor-grab active:cursor-grabbing"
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
            <span className="text-xs font-semibold">{isZh ? "液态玻璃" : "Liquid Glass"}</span>
            <span className="tone-tabular font-mono text-[10px] opacity-75">{frost}%</span>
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
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 p-4"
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
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
              active: {selected}
            </span>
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
              { id: "both", zh: "上下羽化", en: "Both" },
              { id: "bottom", zh: "底部", en: "Bottom" },
              { id: "top", zh: "顶部", en: "Top" },
            ] as const
          ).map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => setEdge(e.id)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors",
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
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[11px] font-medium transition-colors",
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
              className="tone-glass-substrate flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3.5 py-2.5 text-xs"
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
              <span className="flex items-center gap-3 font-mono text-[11px] text-[var(--tone-ink-muted)]">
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
          <div className="flex w-full items-center justify-between text-xs">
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
              className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3.5 py-3 text-xs"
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
          className="flex h-full flex-col justify-between p-5 font-mono text-[10px] opacity-40"
        >
          <div className="flex justify-between">
            <span>VAULT · PRODUCTION</span>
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
            className="absolute inset-0 z-20 flex items-center justify-center p-4"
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
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 text-xs ${rowClass}`}
                    >
                      <span className="font-medium">
                        {isZh ? "自动轮换策略" : "Auto-rotate tokens"}
                      </span>
                      <ToneSwitch checked={autoRotate} onCheckedChange={setAutoRotate} />
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("keys")}
                      className={`tone-focus tone-pressable flex h-8 w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)] ${actionBtnClass}`}
                    >
                      <span>{isZh ? "管理访问密钥 (2)" : "Manage API keys (2)"}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                ) : step === "keys" ? (
                  <div className="space-y-2.5 text-xs">
                    <div
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 font-mono ${rowClass}`}
                    >
                      <span>sk_live_94f2•••a8c</span>
                      <button
                        type="button"
                        onClick={() => {
                          setCopied(true);
                          window.setTimeout(() => setCopied(false), 1200);
                        }}
                        className="cursor-pointer font-sans font-medium text-[var(--tone-accent-ink)] hover:opacity-80"
                      >
                        {copied ? "✓" : isZh ? "复制" : "Copy"}
                      </button>
                    </div>
                    <div
                      className={`flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 font-mono ${rowClass}`}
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
                  <div className="space-y-3 text-xs">
                    <p className={subtleTextClass}>
                      {isZh
                        ? "旧密钥将在 10 分钟宽限期后失效，请确认已更新环境变量。"
                        : "The current key expires after a 10-minute grace window."}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setStep("keys")}
                        className={`tone-focus tone-pressable inline-flex h-8 flex-1 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)] ${actionBtnClass}`}
                      >
                        {isZh ? "取消" : "Cancel"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep("root")}
                        className={`tone-focus tone-pressable inline-flex h-8 flex-1 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)] ${primaryBtnClass}`}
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
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs font-medium transition-colors",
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
          <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex justify-center">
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
                  <div className="space-y-2 text-xs text-[var(--tone-ink-secondary)]">
                    <div className="flex justify-between">
                      <span>Workers Edge</span>
                      <span className="font-mono text-[var(--tone-ink)]">312 PoPs</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Registry Hash</span>
                      <span className="font-mono text-[var(--tone-ink)]">b2f78954</span>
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
          <div className="tone-glass-substrate flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-4 py-2 text-xs">
            <span className="font-mono text-[var(--tone-ink-muted)]">notes.md</span>
          </div>
          <div className="space-y-2 p-4">
            <p className="text-sm leading-relaxed text-[var(--tone-ink)]">
              {isZh
                ? "发布摘要：87 项资源已同步至 12 个边缘节点，平均响应 24ms。"
                : "Release digest: 87 assets synced across 12 edge nodes at 24ms average."}
            </p>
          </div>
        </div>
      </ToneSelectionToolbar>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-xs">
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
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 font-mono text-xs font-medium transition-colors",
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
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 text-xs">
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
        <span className="font-mono text-xs text-[var(--tone-ink-muted)]">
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
            className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 font-mono text-xs"
          >
            <span className="text-[var(--tone-ink)]">{item.text}</span>
            <span className="flex items-center gap-2">
              <span className="text-[10px] text-[var(--tone-ink-faint)]">{item.size}</span>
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
          {isZh ? "纱帘 65%" : "Shades 65%"}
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
          {isZh ? "切换色温环境光" : "Toggle Ambient Tone"}
        </ToneButton>
      </div>
    </div>
  );
}

function MobileHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState("");
  return (
    <div className="w-full max-w-[340px] space-y-2">
      <div className="relative h-[260px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="absolute inset-x-0 top-0 z-20">
          <ToneMobileHeader
            locale={locale}
            title={isZh ? "节点监控" : "Edge Nodes"}
            subtitle="12 regions"
            frost={18}
            onBack={() => setStatus(isZh ? "触发返回上一页" : "Navigated back")}
            right={
              <ToneButton
                variant="ghost"
                size="sm"
                onClick={() => setStatus(isZh ? "已保存更改" : "Changes saved")}
              >
                {isZh ? "完成" : "Done"}
              </ToneButton>
            }
          />
        </div>
        <div className="tone-no-scrollbar h-full overflow-y-auto pt-14">
          <div className="space-y-2 p-3">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] p-3.5 text-[var(--tone-ink-on-primary)]">
              <div className="font-mono text-[10px] opacity-70">GLOBAL THROUGHPUT</div>
              <div className="tone-tabular mt-1 text-xl font-semibold">148.9k req/s</div>
            </div>
            {[
              { name: "HKG-01 · edge-router", ms: "18 ms" },
              { name: "NRT-04 · optical-cdn", ms: "24 ms" },
              { name: "SIN-02 · auth-gateway", ms: "29 ms" },
            ].map((row) => (
              <div
                key={row.name}
                className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2.5 text-xs"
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
      {status ? (
        <div className="text-center font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {status}
        </div>
      ) : null}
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
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs font-medium transition-colors",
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
              { id: "home", title: "Spatial Optics", accent: true },
              { id: "explore", title: "Spring Curves", accent: false },
              { id: "inbox", title: "Release 12.0", accent: false },
            ].map((card) => (
              <div
                key={card.id}
                className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-3 py-2.5 text-xs"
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
                <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">{active}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-20 p-2">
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
          className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-col items-center gap-2"
        >
          {search ? (
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              query: {search}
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
            <div className="text-sm font-semibold text-[var(--tone-ink)]">tokens-v12.json</div>
            <div className="text-xs text-[var(--tone-ink-muted)]">18.4 KB · Updated 2m ago</div>
          </div>
          <ToneButton variant="outline" size="sm" onClick={() => setOpen(true)}>
            {isZh ? "操作" : "Actions"}
          </ToneButton>
        </div>
        {lastAction ? (
          <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5 text-xs text-[var(--tone-success-ink)]">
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
        <div className="tone-glass-vessel flex items-center justify-between rounded-[var(--tone-radius-lg)] px-4 py-3 text-xs">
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
            <div className="tone-glass-vessel flex items-center justify-between px-4 py-3 text-xs">
              <div>
                <div className="font-medium text-[var(--tone-ink)]">{r.title}</div>
                <div className="text-[var(--tone-ink-muted)]">{r.desc}</div>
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
        <span className="font-mono text-[11px] font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "节点遥测流" : "Node Telemetry"}
        </span>
        <ToneButton
          size="sm"
          variant="outline"
          loading={refreshing}
          onClick={() => void runRefresh()}
        >
          <RefreshCw className="h-3 w-3" />
          <span>{isZh ? "刷新" : "Sync"}</span>
        </ToneButton>
      </div>
      <TonePullRefresh locale={locale} onRefresh={runRefresh}>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between px-4 py-3 text-xs">
              <span className="font-mono font-medium text-[var(--tone-ink)]">{item.title}</span>
              <span className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-[var(--tone-accent-ink)]">{item.meta}</span>
                <span className="text-[var(--tone-ink-faint)]">{item.time}</span>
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
        <div className="col-span-4 border-r border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-3 font-mono text-[11px] text-[var(--tone-ink-muted)]">
          <div className="text-[var(--tone-ink)]">▾ modules/</div>
          <div className="pl-3 text-[var(--tone-accent-ink)]">glass.tsx</div>
          <div className="pl-3">fluid.tsx</div>
          <div className="pl-3">mobile.tsx</div>
        </div>
        <div className="col-span-8 flex flex-col justify-between p-4 text-xs">
          <div className="font-mono text-[var(--tone-ink-secondary)]">
            {searched
              ? isZh
                ? "✓ 已触发全局命令搜索框 (⌘P)"
                : "✓ Quick command palette triggered (⌘P)"
              : 'export const appTitle = "Tone Studio";'}
          </div>
          <div className="mt-4 flex items-center justify-between text-[10px] text-[var(--tone-ink-faint)]">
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
  const [count, setCount] = React.useState(0);
  const [deployState, setDeployState] = React.useState<"idle" | "pending" | "success">("idle");
  const [verifyState, setVerifyState] = React.useState<"idle" | "pending" | "success">("idle");

  const runCycle = React.useCallback(
    (delay: number, setState: (next: "idle" | "pending" | "success") => void) => {
      setState("pending");
      window.setTimeout(() => {
        setState("success");
        setCount((c) => c + 1);
        window.setTimeout(() => setState("idle"), 1600);
      }, delay);
    },
    []
  );

  return (
    <div className="flex flex-col items-center gap-4">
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
          {isZh ? "清透透镜动作" : "Clear Lens Action"}
        </ToneActionButton>
      </div>
      <span className="tone-tabular inline-flex items-baseline gap-1 font-mono text-[11px] text-[var(--tone-ink-muted)]">
        {isZh ? (
          <>
            <span>已完成</span>
            <ToneRollingNumber locale={locale} value={count} decimals={0} />
            <span>次异步动作闭环</span>
          </>
        ) : (
          <>
            <ToneRollingNumber locale={locale} value={count} decimals={0} />
            <span>async cycle(s) completed</span>
          </>
        )}
      </span>
    </div>
  );
}

function SlideToConfirmDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [confirmed, setConfirmed] = React.useState(0);
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3">
      <ToneSlideToConfirm
        pendingLabel={isZh ? "发布中…" : "Deploying…"}
        successLabel={isZh ? "已发布到生产" : "Live in production"}
        onConfirm={async () => {
          await new Promise((r) => window.setTimeout(r, 800));
          setConfirmed((n) => n + 1);
        }}
      >
        {isZh ? "向右滑动确认发布" : "Slide to confirm deploy"}
      </ToneSlideToConfirm>
      {confirmed > 0 ? (
        <span className="tone-tabular inline-flex items-baseline gap-1 font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {isZh ? (
            <>
              <span>已确认</span>
              <ToneRollingNumber locale={locale} value={confirmed} decimals={0} />
              <span>次</span>
            </>
          ) : (
            <>
              <span>Confirmed</span>
              <ToneRollingNumber locale={locale} value={confirmed} decimals={0} suffix="x" />
            </>
          )}
        </span>
      ) : null}
    </div>
  );
}

export const FLUID_MOBILE_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Fluid & Glass (9) ──
  {
    slug: "glass",
    name: "Liquid Glass",
    nameZh: "液态玻璃",
    exportName: "ToneGlass",
    category: "core",
    registryItem: "glass",
    keywords: ["frost", "blur", "refraction", "specular", "surface", "毛玻璃", "液态玻璃"],
    wideStage: true,
    code: `import { ToneGlass } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneGlass frost={18} rounded="pill" interactive bezelWidth={22} className="px-5 py-2.5">
      Liquid Glass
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
          className="relative z-10 px-3.5 py-1.5 text-[11px] font-semibold"
        >
          Liquid Glass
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
    nameZh: "渐进羽化模糊",
    exportName: "ToneProgressiveBlur",
    category: "core",
    registryItem: "glass",
    keywords: ["backdrop", "fade", "edge", "feather", "渐进模糊"],
    code: `import { ToneProgressiveBlur } from "@/components/tone/glass";

export function Example() {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl border">
      <div className="h-full space-y-2 overflow-y-auto p-3">
        <div className="rounded-lg border p-3 font-mono text-xs">edge-layer-1 · 24 ms</div>
        <div className="rounded-lg border p-3 font-mono text-xs">edge-layer-2 · 28 ms</div>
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
        descriptionZh: "羽化带高度（px）。",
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
        <div className="space-y-1.5 font-mono text-[10px]">
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-layer-1</span>
            <span className="text-[var(--tone-ink-faint)]">24ms</span>
          </div>
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-layer-2</span>
            <span className="text-[var(--tone-accent-ink)]">28ms</span>
          </div>
          <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2 py-1 text-[var(--tone-ink)]">
            <span>edge-layer-3</span>
            <span className="text-[var(--tone-ink-faint)]">32ms</span>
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
    <div ref={scrollRef} className="h-64 overflow-y-auto rounded-xl border">
      <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
        <div className="flex w-full justify-between text-xs font-semibold">
          <span>Tone Studio</span>
          <span>Live</span>
        </div>
      </ToneScrollHeader>
      <div className="h-96 p-4">Scroll down to crystallize</div>
    </div>
  );
}`,
    props: [
      {
        name: "threshold",
        type: "number",
        defaultValue: "12",
        descriptionZh: "触发凝结玻璃态的滚动像素阈值。",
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
          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between !rounded-none border-b border-[var(--tone-border)] px-2.5 py-1.5 text-[10px] font-semibold"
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
          className="relative z-10 w-36 px-3 py-2 text-[10px]"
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
      expandedContent={<div className="text-xs">312 edge PoPs synced</div>}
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
          className="relative z-10 inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-medium"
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
          className="inline-flex items-center gap-2 px-3 py-1 text-[10px] font-medium"
        >
          <span>Copy</span>
          <span className="opacity-35">|</span>
          <span>Highlight</span>
          <span className="opacity-35">|</span>
          <span className="text-[var(--tone-accent-ink)]">AI</span>
        </ToneGlass>
        <div className="tone-glass-vessel rounded-[var(--tone-radius-md)] px-3 py-1.5 text-[10px] text-[var(--tone-ink-muted)]">
          <span className="rounded bg-[var(--tone-accent-soft)] px-1 text-[var(--tone-accent-ink)]">
            Selected text
          </span>{" "}
          phrase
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
    keywords: ["motion", "animate", "swap", "panel", "过渡面板"],
    code: `import * as React from "react";
import { ToneTransitionPanel } from "@/components/ui/transition-panel";

export function Example() {
  const [step, setStep] = React.useState(0);
  return (
    <ToneTransitionPanel activeKey={step} direction={1}>
      <div className="p-4 text-sm">Panel #{step + 1}</div>
    </ToneTransitionPanel>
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
        <div className="inline-flex gap-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] p-0.5 font-mono text-[10px]">
          <span className="px-1.5 py-0.5 text-[var(--tone-ink-faint)]">01</span>
          <span className="tone-glass-lens rounded-[3px] px-1.5 py-0.5 font-medium text-[var(--tone-ink)]">
            02
          </span>
          <span className="px-1.5 py-0.5 text-[var(--tone-ink-faint)]">03</span>
        </div>
        <div className="tone-glass-vessel rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left text-[10px]">
          <div className="font-semibold text-[var(--tone-ink)]">Automated Gates</div>
          <div className="text-[10px] text-[var(--tone-ink-muted)]">84/84 passed</div>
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
        descriptionZh: "标识当前路由或页面视图的键，变化时触发克制的页面转场。",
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
        <div className="flex items-center justify-between text-[10px] text-[var(--tone-ink-faint)]">
          <span>/list</span>
          <span>→</span>
          <span className="font-medium text-[var(--tone-ink)]">/detail</span>
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-left text-[10px]">
          <div className="font-semibold text-[var(--tone-ink)]">180ms · 14px</div>
          <div className="text-[10px] text-[var(--tone-ink-muted)]">View Transitions ready</div>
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
      <div className="w-44 space-y-1 font-mono text-[10px]">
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
        descriptionZh: "显示建筑感四角定位裁切线。",
        descriptionEn: "Render architectural corner registration brackets.",
      },
      {
        name: "ambient",
        type: '"none" | "warm" | "cool" | "neutral"',
        defaultValue: '"none"',
        descriptionZh: "功能状态驱动的柔和径向环境光。",
        descriptionEn: "Functional stateful radial ambient glow.",
      },
      {
        name: "ambientIntensity",
        type: "number",
        defaultValue: "0.75",
        descriptionZh: "环境光强度（0–1）。",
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
        descriptionZh: "动作状态，自动串联加载与成功文案形变。",
        descriptionEn: "Action state driving pending and success label morphs.",
      },
      {
        name: "variant",
        type: '"primary" | "glass" | "secondary"',
        defaultValue: '"glass"',
        descriptionZh: "主色、玻璃透镜或次级表面。",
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
          className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 text-[11px] font-semibold"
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
        <div className="tone-glass-lens flex h-8 w-11 items-center justify-center rounded-[var(--tone-radius-sm)] text-[11px] font-semibold text-[var(--tone-ink)]">
          →
        </div>
        <span className="flex-1 pr-2 text-center text-[10px] font-medium text-[var(--tone-ink-muted)]">
          Slide to confirm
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
      subtitle="12 regions"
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
        descriptionZh: "通栏顶栏或分离式浮空液态玻璃胶囊顶栏。",
        descriptionEn: "Full-width bar or detached floating Liquid Glass pills.",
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
          className="absolute inset-x-0 top-0 z-10 flex items-center justify-between !rounded-none border-b border-[var(--tone-border)] px-2.5 py-1.5 text-[10px]"
        >
          <span>‹</span>
          <span className="font-semibold">Edge Nodes</span>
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
    nameZh: "悬浮玻璃坞",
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
      <div className="w-44 space-y-1.5 text-center text-[10px]">
        <div className="tone-glass-vessel divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)]">
          <div className="py-1.5 font-medium text-[var(--tone-ink)]">Copy link</div>
          <div className="py-1.5 font-medium text-[var(--tone-danger)]">Delete permanently</div>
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
      <div className="p-3 text-xs">Swipe left to reveal actions</div>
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
      <div className="flex h-11 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex flex-1 items-center bg-[var(--tone-glass-vessel-bg)] px-2.5 font-medium text-[var(--tone-ink)]">
          Release v12.0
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
      <div className="p-4 text-xs">Pull down to refresh feed</div>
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
      <div className="tone-glass-vessel w-44 overflow-hidden rounded-[var(--tone-radius-md)] text-[10px]">
        <div className="flex items-center justify-center gap-1.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] py-1.5 text-[var(--tone-accent-ink)]">
          <RefreshCw className="h-3 w-3" />
          <span className="font-medium">Syncing PoPs...</span>
        </div>
        <div className="flex justify-between px-2.5 py-1.5 font-mono text-[10px] text-[var(--tone-ink-muted)]">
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
          <span className="rounded bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--tone-ink-muted)]">
            Tone Studio · ⌘P
          </span>
        </div>
        <div className="px-2.5 py-2 font-mono text-[10px] text-[var(--tone-ink-muted)]">
          index.tsx · Ready
        </div>
      </div>
    ),
  },
];
