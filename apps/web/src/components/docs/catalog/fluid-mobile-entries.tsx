import {
  ToneDynamicPill,
  ToneFluidTray,
  ToneSelectionToolbar,
  type ToneDynamicPillStatus,
} from "@registry/systems/brands/tone/modules/fluid";
import {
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
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneStickyActionBar } from "@registry/systems/brands/tone/modules/ui/sticky-action-bar";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { ToneTransitionPanel } from "@registry/systems/brands/tone/modules/ui/transition-panel";
import {
  ToneWheelPicker,
  ToneWheelPickerSheet,
} from "@registry/systems/brands/tone/modules/ui/wheel-picker";
import type { Locale } from "@tonenote/core";
import {
  Activity,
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
  Layers,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShoppingBag,
  Trash2,
  User,
  Wifi,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
import {
  ArchitecturalOpticalBackdrop,
  OpticalDemoStage,
  useHostDarkMode,
} from "../optical-demo-stage";
import type { ComponentDocEntry } from "./types";

type GlassMediaStop = "clear" | "regular" | "frosted" | "solid";

const GLASS_MEDIA_STOP_BLUR: Record<GlassMediaStop, number> = {
  clear: 8,
  regular: 16,
  frosted: 22,
  solid: 0,
};

function GlassShowcaseDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [stop, setStop] = React.useState<GlassMediaStop>("regular");
  const dragBoxRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(dragBoxRef);
  const actualBlurPx = GLASS_MEDIA_STOP_BLUR[stop];

  return (
    <div className="w-full max-w-xl min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular inline-flex items-baseline gap-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
        >
          <span>{stop === "solid" ? "solid" : `media · ${stop}`}</span>
          <span>·</span>
          <ToneRollingNumber
            locale={locale}
            value={actualBlurPx}
            decimals={0}
            suffix="px"
            stagger={false}
          />
        </span>
      </div>

      <div
        ref={dragBoxRef}
        data-tone-mode={isHostDark ? "dark" : "light"}
        data-tone-surface={stop === "solid" ? "solid" : undefined}
        data-tone-glass-clarity={stop === "clear" || stop === "frosted" ? stop : undefined}
        className={[
          isHostDark ? "dark" : "",
          "relative h-[280px] w-full overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] text-[var(--tone-ink)]",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <img
          src="/images/principles/kyoto-lane.webp"
          alt={t("午后的京都东山石坂小径", "Quiet stone lane in Higashiyama, Kyoto")}
          width={960}
          height={540}
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
        />

        {/* Default solid bar (zero blur) */}
        <ToneGlass
          as="header"
          tier="bar"
          rounded="none"
          className="absolute inset-x-0 top-0 z-[var(--tone-z-sticky)] flex items-center justify-between border-0 border-b border-[var(--tone-rail)] px-4 py-2 text-[length:calc(13px*var(--tone-font-scale,1))]"
        >
          <span className="font-mono font-medium text-[var(--tone-ink)]">tier="bar"</span>
          <span className="font-mono text-[var(--tone-ink-secondary)]">bar · solid</span>
        </ToneGlass>

        {/* Optional media-only frosted pill directly over photography */}
        <div className="pointer-events-none absolute inset-x-0 top-[118px] z-[var(--tone-z-sticky)] flex justify-center">
          <motion.div
            drag
            dragConstraints={dragBoxRef}
            dragElastic={0.08}
            dragMomentum={false}
            data-tone-interactive
            className="pointer-events-auto cursor-grab active:cursor-grabbing"
          >
            <ToneGlass
              tier="floating"
              media={stop !== "solid"}
              rounded="pill"
              interactive
              className={[
                "flex items-center gap-2.5 px-5 py-2.5 select-none",
                stop !== "solid" ? "border-[var(--tone-glass-media-border)]" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <Layers className="h-3.5 w-3.5 text-[var(--tone-ink)]" strokeWidth={1.5} />
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold">
                {stop === "solid" ? t("实底浮层", "Solid Overlay") : t("媒体磨砂", "Media Glass")}
              </span>
              <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                {actualBlurPx}px
              </span>
            </ToneGlass>
          </motion.div>
        </div>

        {/* Default solid floating surface */}
        <ToneGlass
          tier="floating"
          rounded="md"
          className="absolute end-3 bottom-3 z-[var(--tone-z-sticky)] flex items-center gap-2 border-[var(--tone-border)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))]"
        >
          <span className="font-mono font-medium text-[var(--tone-ink)]">tier="floating"</span>
          <span className="font-mono text-[var(--tone-ink-muted)]">floating · solid</span>
        </ToneGlass>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<GlassMediaStop>
          size="sm"
          locale={locale}
          ariaLabel={t("媒体磨砂档位", "Media glass stop")}
          value={stop}
          onChange={setStop}
          options={[
            { value: "clear", label: t("清透", "Clear") },
            { value: "regular", label: t("标准", "Regular") },
            { value: "frosted", label: t("柔雾", "Frosted") },
            { value: "solid", label: t("实底", "Solid") },
          ]}
        />
        <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("可拖动胶囊观察照片透景", "Drag the pill over the photo")}
        </span>
      </div>
    </div>
  );
}

function GlassPillDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [selected, setSelected] = React.useState<"optics" | "search" | "live">("optics");
  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={35}
      defaultMode="architectural"
      heightClass="h-[260px]"
      renderOverlay={({ tone }) => {
        const isDarkGlass = tone === "dark";
        return (
          <div
            data-tone-mode={isDarkGlass ? "dark" : undefined}
            className="pointer-events-none absolute inset-0 z-[var(--tone-z-sticky)] flex flex-col items-center justify-center gap-3 p-4"
          >
            <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5">
              <ToneGlassPill
                interactive
                onClick={() => setSelected("optics")}
                icon={<Layers className="h-3.5 w-3.5" />}
                className={selected === "optics" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {t("光学图层", "Optics Layer")}
              </ToneGlassPill>
              <ToneGlassPill
                interactive
                onClick={() => setSelected("search")}
                icon={<Search className="h-3.5 w-3.5" />}
                badge={<ToneKbd variant="plain">⌘K</ToneKbd>}
                className={selected === "search" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {t("快捷搜索", "Quick Search")}
              </ToneGlassPill>
              <ToneGlassPill
                interactive
                onClick={() => setSelected("live")}
                icon={
                  <Activity
                    className="h-3.5 w-3.5 text-[var(--tone-success-ink)]"
                    strokeWidth={1.5}
                  />
                }
                className={selected === "live" ? "ring-1 ring-[var(--tone-accent)]" : ""}
              >
                {isDarkGlass ? t("深色同步", "Dark Sync") : t("实时同步", "Live Sync")}
              </ToneGlassPill>
            </div>
          </div>
        );
      }}
    />
  );
}

/**
 * Neutral monochrome progressive blur exhibit over an opaque paper card (.tone-card)
 * with pure 4-slice CSS feathered edges (.tone-edge-blur-top / .tone-edge-blur-bottom).
 */
function ProgressiveBlurDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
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
        <ToneSegmentedControl<"both" | "bottom" | "top">
          size="sm"
          locale={locale}
          ariaLabel={t("渐进模糊方向", "Blur edge")}
          value={edge}
          onChange={setEdge}
          options={[
            { value: "both", label: t("上下渐变", "Both") },
            { value: "bottom", label: t("底部", "Bottom") },
            { value: "top", label: t("顶部", "Top") },
          ]}
        />
        <ToneSegmentedControl<"subtle" | "regular" | "strong">
          size="sm"
          locale={locale}
          ariaLabel={t("渐进模糊强度", "Blur intensity")}
          value={intensity}
          onChange={setIntensity}
          options={[
            { value: "subtle", label: t("轻", "Subtle") },
            { value: "regular", label: t("标准", "Regular") },
            { value: "strong", label: t("强", "Strong") },
          ]}
        />
      </div>

      <div className="tone-card relative h-[244px] w-full overflow-hidden">
        <div className="tone-no-scrollbar h-full space-y-2 overflow-y-auto px-3.5 py-5">
          {rows.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))]"
            >
              <span className="flex items-center gap-2.5 font-mono font-medium text-[var(--tone-ink)]">
                <Activity
                  className={[
                    "h-3.5 w-3.5 shrink-0",
                    r.accent ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                  strokeWidth={1.5}
                />
                {r.id}
              </span>
              <span className="flex items-center gap-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                <span>{r.region}</span>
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
  const t = useLocaleCopy("components-blocks", locale);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const toggleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const reduced =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant");
    el.scrollTo({ top: el.scrollTop < 120 ? 220 : 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="w-full max-w-lg space-y-2.5">
      <div className="flex justify-end">
        <ToneButton size="sm" variant="secondary" onClick={toggleScroll}>
          {t("滚动", "Scroll")}
        </ToneButton>
      </div>
      <div
        ref={scrollRef}
        className="tone-stage-canvas tone-no-scrollbar relative h-[280px] w-full overflow-y-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]"
      >
        <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
          <div className="flex w-full items-center justify-between px-4 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <span className="font-semibold text-[var(--tone-ink)]">Tone Studio</span>
          </div>
        </ToneScrollHeader>
        <div className="relative h-[132px] overflow-hidden border-b border-[var(--tone-border)]">
          <ArchitecturalOpticalBackdrop />
        </div>
        <div className="space-y-2 p-4">
          {[
            {
              name: t("首页改版方案", "Homepage Redesign"),
              tag: "v2.4",
              accent: true,
            },
            {
              name: t("深色模式细节", "Dark Mode Polish"),
              tag: "Ready",
              accent: false,
            },
            {
              name: t("移动端导航优化", "Mobile Navigation"),
              tag: "Review",
              accent: false,
            },
            {
              name: t("多语言文案校对", "Copy & Localization"),
              tag: "Auto",
              accent: true,
            },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-3.5 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]"
            >
              <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                <Layers
                  className={[
                    "h-3.5 w-3.5 shrink-0",
                    row.accent ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-muted)]",
                  ].join(" ")}
                  strokeWidth={1.5}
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
 * Inline FluidTray stays crisp opaque paper (.tone-card), while viewport floating placement
 * elevates onto pure CSS overlay glass (.tone-glass-floating).
 */
function FluidTrayDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [step, setStep] = React.useState<"root" | "keys" | "confirm">("root");
  const [copied, setCopied] = React.useState(false);
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [floatingOpen, setFloatingOpen] = React.useState(false);
  const copyTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const trayTitle =
    step === "root"
      ? t("工作区安全设置", "Workspace Security")
      : step === "keys"
        ? t("API 密钥管理", "API Keys")
        : t("确认轮换密钥", "Rotate Secret Key");

  const handleBack =
    step === "keys"
      ? () => setStep("root")
      : step === "confirm"
        ? () => setStep("keys")
        : undefined;

  const trayBody =
    step === "root" ? (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          <span className="font-medium">{t("自动轮换策略", "Auto-rotate tokens")}</span>
          <ToneSwitch checked={autoRotate} onCheckedChange={setAutoRotate} />
        </div>
        <ToneButton
          variant="secondary"
          size="sm"
          onClick={() => setStep("keys")}
          className="w-full justify-between"
        >
          <span>{t("管理访问密钥 (2)", "Manage API keys (2)")}</span>
          <span aria-hidden="true">→</span>
        </ToneButton>
      </div>
    ) : step === "keys" ? (
      <div className="space-y-2.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          <span>sk_live_94f2•••a8c</span>
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              if (copyTimerRef.current !== null) {
                window.clearTimeout(copyTimerRef.current);
              }
              setCopied(true);
              copyTimerRef.current = window.setTimeout(() => {
                copyTimerRef.current = null;
                setCopied(false);
              }, 1200);
            }}
          >
            {copied ? "✓" : t("复制", "Copy")}
          </ToneButton>
        </div>
        <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
          <span>sk_edge_22c1•••e09</span>
          <ToneBadge tone="success">Active</ToneBadge>
        </div>
        <ToneButton
          variant="destructive"
          size="sm"
          className="w-full"
          onClick={() => setStep("confirm")}
        >
          {t("轮换生产密钥...", "Rotate production key...")}
        </ToneButton>
      </div>
    ) : (
      <div className="space-y-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <p className="text-[var(--tone-ink-secondary)]">
          {t(
            "旧密钥将在 10 分钟宽限期后失效，请确认已更新环境变量。",
            "The current key expires after a 10-minute grace window."
          )}
        </p>
        <div className="flex gap-2">
          <ToneButton
            variant="secondary"
            size="sm"
            className="flex-1"
            onClick={() => setStep("keys")}
          >
            {t("取消", "Cancel")}
          </ToneButton>
          <ToneButton
            variant="primary"
            size="sm"
            className="flex-1"
            onClick={() => setStep("root")}
          >
            {t("确认轮换", "Confirm")}
          </ToneButton>
        </div>
      </div>
    );

  return (
    <div className="w-full max-w-xl min-w-0 space-y-3">
      <div className="flex justify-end">
        <ToneButton variant="secondary" size="sm" onClick={() => setFloatingOpen(true)}>
          {t("打开底部浮层托盘", "Open Floating Tray")}
        </ToneButton>
      </div>

      <OpticalDemoStage
        locale={locale}
        defaultMode="obsidian"
        heightClass="h-[340px]"
        showControls={false}
        scrollable={false}
        renderScrollContent={({ tone }) => (
          <div
            aria-hidden="true"
            data-tone-mode={tone === "dark" ? "dark" : undefined}
            className="flex h-full flex-col justify-between p-5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] opacity-40"
          >
            <div className="flex justify-between">
              <span>Vault · Production</span>
              <span>AES-256-GCM</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-16 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
              <div className="h-16 rounded-[var(--tone-radius-lg)] bg-[var(--tone-accent-soft)]" />
              <div className="h-16 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
            </div>
          </div>
        )}
        renderOverlay={({ tone }) => (
          <div
            data-tone-mode={tone === "dark" ? "dark" : undefined}
            className="absolute inset-0 z-[var(--tone-z-sticky)] flex items-center justify-center p-4"
          >
            <div className="w-full max-w-sm">
              <ToneFluidTray
                locale={locale}
                open
                placement="inline"
                viewKey={step}
                title={trayTitle}
                onBack={handleBack}
              >
                {trayBody}
              </ToneFluidTray>
            </div>
          </div>
        )}
      />

      <ToneFluidTray
        locale={locale}
        open={floatingOpen}
        onOpenChange={setFloatingOpen}
        placement="bottom"
        viewKey={step}
        title={trayTitle}
        onBack={handleBack}
      >
        {trayBody}
      </ToneFluidTray>
    </div>
  );
}

function DynamicPillDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<ToneDynamicPillStatus>("loading");

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl<ToneDynamicPillStatus>
          size="sm"
          locale={locale}
          ariaLabel={t("胶囊状态", "Pill status")}
          value={status}
          onChange={setStatus}
          options={[
            { value: "idle", label: "idle" },
            { value: "loading", label: "loading" },
            { value: "success", label: "success" },
            { value: "error", label: "error" },
          ]}
        />
      </div>

      <OpticalDemoStage
        locale={locale}
        defaultFrost={35}
        defaultMode="architectural"
        heightClass="h-[260px]"
        showControls={false}
        renderOverlay={() => (
          <div className="pointer-events-none absolute inset-x-4 top-4 z-[var(--tone-z-sticky)] flex justify-center">
            <div className="pointer-events-auto">
              <ToneDynamicPill
                locale={locale}
                position="inline"
                status={status}
                label={
                  status === "idle"
                    ? t("同步服务待命", "Sync standby")
                    : status === "loading"
                      ? t("正在同步 46 个工作区...", "Syncing 46 workspaces...")
                      : status === "success"
                        ? t("工作区已同步", "Workspaces synced")
                        : t("索引校验未通过", "Index check failed")
                }
                detail={status === "error" ? "1 fault" : "37 ms"}
                expandedContent={
                  <div className="space-y-2 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                    <div className="flex justify-between">
                      <span>{t("活跃工作区", "Workspaces")}</span>
                      <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        46 / 46
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t("同步版本", "Sync Hash")}</span>
                      <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                        7d3c9b4a
                      </span>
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
  const t = useLocaleCopy("components-blocks", locale);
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
            label: t("复制", "Copy"),
            icon: <Copy className="h-3.5 w-3.5" />,
          },
          {
            id: "highlight",
            label: t("标注", "Highlight"),
            icon: <Highlighter className="h-3.5 w-3.5" />,
          },
          {
            id: "ask",
            label: t("AI 解释", "Explain"),
            icon: <MessageSquare className="h-3.5 w-3.5" />,
          },
        ]}
      >
        <div className="tone-card overflow-hidden">
          <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
            <span className="font-mono text-[var(--tone-ink-muted)]">notes.md</span>
          </div>
          <div className="space-y-2 p-4">
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink)]">
              {t(
                "发布摘要：87 项资源已同步至 12 个边缘节点，平均响应 24ms。",
                "Release digest: 87 assets synced across 12 edge nodes at 24ms average."
              )}
            </p>
          </div>
        </div>
      </ToneSelectionToolbar>

      {lastAction || highlighted ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-[length:calc(14px*var(--tone-font-scale,1))]">
          {lastAction ? (
            <span className="font-mono text-[var(--tone-ink-muted)]">{lastAction}</span>
          ) : null}
          {highlighted ? (
            <ToneBadge tone="warning">
              {t("已标注：", "Marked: ")}
              {highlighted.slice(0, 14)}
            </ToneBadge>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function TransitionPanelDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tNav = useLocaleCopy("components-nav", locale);
  const [idx, setIdx] = React.useState(0);
  const [dir, setDir] = React.useState<1 | -1>(1);
  const items = [
    {
      step: "01",
      title: t("准备页面内容", "Prepare Content"),
      meta: t("3 个模块已就绪", "3 modules ready"),
    },
    {
      step: "02",
      title: t("预览与检查", "Preview & Review"),
      meta: t("桌面 / 移动已通过", "Desktop & mobile checked"),
    },
    {
      step: "03",
      title: t("发布上线", "Ship Live"),
      meta: t("全球节点同步", "Live worldwide"),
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
        <ToneSegmentedControl<string>
          size="sm"
          locale={locale}
          ariaLabel={t("切换步骤", "Select step")}
          value={String(idx)}
          onChange={(val) => select(Number(val))}
          options={items.map((item, i) => ({
            value: String(i),
            label: (
              <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                {item.step}
              </span>
            ),
          }))}
        />
        <div className="flex gap-1.5">
          <ToneButton
            size="sm"
            variant="secondary"
            disabled={idx === 0}
            aria-label={tNav("上一步", "Previous")}
            onClick={() => select(Math.max(0, idx - 1))}
          >
            <span className="tone-rtl-flip inline-block" aria-hidden="true">
              ←
            </span>
          </ToneButton>
          <ToneButton
            size="sm"
            variant="secondary"
            disabled={idx === items.length - 1}
            aria-label={tNav("下一步", "Next")}
            onClick={() => select(Math.min(items.length - 1, idx + 1))}
          >
            <span className="tone-rtl-flip inline-block" aria-hidden="true">
              →
            </span>
          </ToneButton>
        </div>
      </div>
      <ToneTransitionPanel activeKey={idx} direction={dir} className="tone-card p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[var(--tone-ink)]">{items[idx].title}</span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {items[idx].meta}
          </span>
        </div>
      </ToneTransitionPanel>

      {/* Paired zero-reflow ToneCollapse disclosure demo */}
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <button
          type="button"
          aria-expanded={detailsOpen}
          onClick={() => setDetailsOpen((prev) => !prev)}
          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 text-start text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
        >
          <span>{t("ToneCollapse 零重排展开", "ToneCollapse zero-reflow disclosure")}</span>
          <ChevronRight
            className={`tone-rtl-flip size-3.5 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ${
              detailsOpen ? "rotate-90" : ""
            }`}
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </button>
        <ToneCollapse open={detailsOpen} innerClassName="pt-2.5">
          <p className="border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(14px*var(--tone-font-scale,1))] leading-relaxed text-[var(--tone-ink-muted)]">
            {t(
              "基于纯 CSS grid-template-rows: 0fr → 1fr（入 180ms / 出 120ms），随时可中断且自动适配减弱与 0ms 瞬时模式。",
              "Pure CSS grid-template-rows: 0fr → 1fr (180ms enter / 120ms exit), interruptible with reduced & 0ms instant parity."
            )}
          </p>
        </ToneCollapse>
      </div>
    </div>
  );
}

function PageTransitionDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [route, setRoute] = React.useState<"overview" | "detail" | "settings">("overview");
  const [kind, setKind] = React.useState<TonePageTransitionKind>("sibling");

  const go = (next: "overview" | "detail" | "settings", nextKind: TonePageTransitionKind) => {
    setKind(nextKind);
    setRoute(next);
  };

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<"overview" | "settings">
          size="sm"
          locale={locale}
          ariaLabel={t("页面视图", "Page route")}
          value={route === "settings" ? "settings" : "overview"}
          onChange={(next) => go(next, "sibling")}
          options={[
            { value: "overview", label: t("总览", "Overview") },
            { value: "settings", label: t("设置", "Settings") },
          ]}
        />
      </div>

      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <TonePageTransition transitionKey={route} kind={kind} mode="presence">
          {route === "overview" ? (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {t("项目列表", "Projects")}
              </span>
              <ToneButton size="xs" variant="secondary" onClick={() => go("detail", "forward")}>
                {t("进入详情 →", "Open detail →")}
              </ToneButton>
            </div>
          ) : route === "detail" ? (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {t("项目详情", "Project Detail")}
              </span>
              <ToneButton size="xs" variant="secondary" onClick={() => go("overview", "back")}>
                {t("← 返回列表", "← Back to list")}
              </ToneButton>
            </div>
          ) : (
            <div className="space-y-3">
              <span className="block text-sm font-semibold text-[var(--tone-ink)]">
                {t("工作区设置", "Workspace Settings")}
              </span>
            </div>
          )}
        </TonePageTransition>
      </div>
    </div>
  );
}

function AnimatedListDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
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
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {items.length} {t("项", "items")}
        </span>
        <ToneButton size="sm" variant="secondary" onClick={addItem}>
          <Plus className="h-3.5 w-3.5" />
          <span>{t("插入条目", "Prepend")}</span>
        </ToneButton>
      </div>
      <ToneAnimatedList className="space-y-1.5">
        {items.map((item) => (
          <ToneAnimatedItem
            key={item.id}
            className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]"
          >
            <span className="text-[var(--tone-ink)]">{item.text}</span>
            <span className="flex items-center gap-2">
              <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {item.size}
              </span>
              <button
                type="button"
                onClick={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
                aria-label="Remove"
                className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-danger-ink)]"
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
  const t = useLocaleCopy("components-blocks", locale);
  const [warm, setWarm] = React.useState(true);
  return (
    <div className="w-full max-w-sm space-y-3">
      <ToneSpatialStage
        frameMarks
        ambient={warm ? "warm" : "cool"}
        ambientIntensity={0.78}
        className="mx-auto h-[210px] w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)]"
      >
        <div className="h-28 w-28 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-soft)]" />
        <ToneSpatialPin x="50%" y="14%" active>
          {t("主内容区 · 180 ms", "Content well · 180 ms")}
        </ToneSpatialPin>
        <ToneSpatialPin x="18%" y="54%" active={warm} onClick={() => setWarm((v) => !v)}>
          {t("导航栏 · 锚定", "Nav · pinned")}
        </ToneSpatialPin>
        <ToneSpatialPin x="82%" y="82%" icon={null}>
          {t("检视器 · 按需", "Inspector · on demand")}
        </ToneSpatialPin>
      </ToneSpatialStage>
      <div className="flex justify-center">
        <ToneButton variant="secondary" size="sm" onClick={() => setWarm((v) => !v)}>
          {t("切换光晕色调", "Toggle Ambient Tone")}
        </ToneButton>
      </div>
    </div>
  );
}

function MobileHeaderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="w-full max-w-[340px]">
      <div className="relative h-[260px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="absolute inset-x-0 top-0 z-[var(--tone-z-sticky)]">
          <ToneMobileHeader
            locale={locale}
            title={t("节点监控", "Edge Nodes")}
            onBack={() => setSaved(false)}
            right={
              <ToneButton variant="ghost" size="sm" onClick={() => setSaved((v) => !v)}>
                {saved ? t("已保存", "Saved") : t("完成", "Done")}
              </ToneButton>
            }
          />
        </div>
        <div className="tone-no-scrollbar h-full overflow-y-auto pt-14">
          <div className="space-y-2 p-3">
            <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-primary)] p-3.5 text-[var(--tone-ink-on-primary)]">
              <div className="text-[length:calc(14px*var(--tone-font-scale,1))] opacity-80">
                {t("全球吞吐", "Global Throughput")}
              </div>
              <div className="tone-tabular mt-1 text-xl font-semibold">148.9k req/s</div>
            </div>
            {[
              { name: "Hong Kong · docs-sync", ms: "18 ms" },
              { name: "Tokyo · search-index", ms: "24 ms" },
              { name: "Singapore · auth-service", ms: "29 ms" },
            ].map((row) => (
              <div
                key={row.name}
                className="flex items-center justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(13px*var(--tone-font-scale,1))]"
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
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState("home");

  return (
    <div className="w-full max-w-[360px]">
      <div className="relative h-[260px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="tone-no-scrollbar h-full overflow-y-auto pb-20">
          <div className="relative h-[108px] border-b border-[var(--tone-border)]">
            <ArchitecturalOpticalBackdrop />
          </div>
          <div className="space-y-2 p-3">
            {[
              { id: "home", title: "Edge Overview", accent: true },
              { id: "explore", title: "Latency Budget", accent: false },
              { id: "inbox", title: "Release 1.0", accent: false },
            ].map((card) => (
              <div
                key={card.id}
                className="flex items-center justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-[length:calc(14px*var(--tone-font-scale,1))]"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                  <Compass
                    className={[
                      "h-3.5 w-3.5 shrink-0",
                      card.accent
                        ? "text-[var(--tone-accent-ink)]"
                        : "text-[var(--tone-ink-muted)]",
                    ].join(" ")}
                    strokeWidth={1.5}
                  />
                  {card.title}
                </span>
                <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {active}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-[var(--tone-z-sticky)] p-2">
          <ToneBottomTabBar
            position="static"
            activeId={active}
            onChange={setActive}
            locale={locale}
            items={[
              {
                id: "home",
                label: t("首页", "Home"),
                icon: <Home className="h-4 w-4" />,
              },
              {
                id: "explore",
                label: t("发现", "Explore"),
                icon: <Compass className="h-4 w-4" />,
              },
              {
                id: "inbox",
                label: t("消息", "Inbox"),
                icon: <MessageSquare className="h-4 w-4" />,
              },
              {
                id: "me",
                label: t("我的", "Me"),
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
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState("home");
  const [search, setSearch] = React.useState("");

  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={35}
      defaultMode="obsidian"
      heightClass="h-[260px]"
      showControls={false}
      renderOverlay={({ tone }) => (
        <div
          data-tone-mode={tone === "dark" ? "dark" : undefined}
          className="pointer-events-none absolute inset-x-4 bottom-4 z-[var(--tone-z-sticky)] flex flex-col items-center gap-2"
        >
          {search ? (
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              {search}
            </span>
          ) : null}
          <div className="pointer-events-auto">
            <ToneFloatingDock
              activeId={active}
              onChange={setActive}
              searchable
              searchValue={search}
              onSearchChange={setSearch}
              locale={locale}
              items={[
                {
                  id: "home",
                  label: t("首页", "Home"),
                  icon: <Home className="h-4 w-4" />,
                },
                {
                  id: "explore",
                  label: t("发现", "Explore"),
                  icon: <Compass className="h-4 w-4" />,
                },
                {
                  id: "alerts",
                  label: t("通知", "Alerts"),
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
  const t = useLocaleCopy("components-blocks", locale);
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
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              tokens-v1.json
            </div>
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              18.4 KB · 2m ago
            </div>
          </div>
          <ToneButton variant="secondary" size="sm" onClick={() => setOpen(true)}>
            {t("操作", "Actions")}
          </ToneButton>
        </div>
        {lastAction ? (
          <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
            <Check className="h-3.5 w-3.5" />
            <span>{lastAction}</span>
          </div>
        ) : null}
      </div>

      <ToneActionSheet
        open={open}
        contained
        onClose={() => setOpen(false)}
        title={t("文件操作", "File actions")}
        description="tokens-v1.json"
        locale={locale}
        actions={[
          {
            id: "copy",
            label: t("复制下载链接", "Copy link"),
            icon: <Copy className="h-4 w-4" />,
            onSelect: () => {
              setLastAction(t("已复制链接", "Link copied"));
              setOpen(false);
            },
          },
          {
            id: "archive",
            label: t("移入归档", "Archive file"),
            icon: <Archive className="h-4 w-4" />,
            onSelect: () => {
              setLastAction(t("已移入归档", "Archived"));
              setOpen(false);
            },
          },
          {
            id: "delete",
            label: t("永久删除", "Delete permanently"),
            icon: <Trash2 className="h-4 w-4" />,
            destructive: true,
            onSelect: () => {
              setLastAction(t("已删除文件", "Deleted"));
              setOpen(false);
            },
          },
        ]}
      />
    </div>
  );
}

function SwipeRowDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const initial = React.useMemo(
    () => [
      {
        id: "1",
        title: "Release v1.0",
        desc: t("12 项资源已同步至边缘", "12 assets synced to edge"),
        time: "2m",
      },
      {
        id: "2",
        title: t("首页文案更新", "Homepage copy update"),
        desc: t("等待设计确认", "Awaiting design review"),
        time: "18m",
      },
    ],
    [t]
  );
  const [rows, setRows] = React.useState(initial);

  React.useEffect(() => {
    setRows(initial);
  }, [initial]);

  return (
    <div className="w-full max-w-sm space-y-2">
      {rows.length === 0 ? (
        <div className="tone-card flex items-center justify-between px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
          <span className="text-[var(--tone-ink-muted)]">{t("列表已清空", "All cleared")}</span>
          <ToneButton size="sm" variant="secondary" onClick={() => setRows(initial)}>
            {t("恢复", "Restore")}
          </ToneButton>
        </div>
      ) : (
        <>
          {rows.map((r) => (
            <ToneSwipeRow
              key={r.id}
              actions={[
                {
                  id: "archive",
                  label: t("归档", "Archive"),
                  icon: <Archive className="h-4 w-4" />,
                  tone: "accent",
                  onClick: () => setRows((prev) => prev.filter((item) => item.id !== r.id)),
                },
                {
                  id: "delete",
                  label: t("删除", "Delete"),
                  icon: <Trash2 className="h-4 w-4" />,
                  tone: "destructive",
                  onClick: () => setRows((prev) => prev.filter((item) => item.id !== r.id)),
                },
              ]}
            >
              <div className="flex items-center justify-between bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
                <div>
                  <div className="font-medium text-[var(--tone-ink)]">{r.title}</div>
                  <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {r.desc}
                  </div>
                </div>
                <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {r.time}
                </span>
              </div>
            </ToneSwipeRow>
          ))}
          {rows.length < initial.length ? (
            <div className="flex justify-end">
              <ToneButton size="xs" variant="ghost" onClick={() => setRows(initial)}>
                {t("恢复", "Restore")}
              </ToneButton>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

function PullRefreshDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [items, setItems] = React.useState([
    { id: 1, title: "docs-sync · HKG", meta: "18 ms", time: "14:20" },
    { id: 2, title: "search-index · NRT", meta: "24 ms", time: "14:16" },
    { id: 3, title: "collab-worker · SIN", meta: "29 ms", time: "13:58" },
  ]);
  const [refreshing, setRefreshing] = React.useState(false);
  const mountedRef = React.useRef(true);
  const refreshTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (refreshTimerRef.current !== null) {
        window.clearTimeout(refreshTimerRef.current);
      }
    };
  }, []);

  const runRefresh = async () => {
    if (refreshTimerRef.current !== null) {
      window.clearTimeout(refreshTimerRef.current);
    }
    setRefreshing(true);
    await new Promise<void>((resolve) => {
      refreshTimerRef.current = window.setTimeout(() => {
        refreshTimerRef.current = null;
        resolve();
      }, 550);
    });
    if (!mountedRef.current) return;
    setItems((prev) => [
      {
        id: prev.length + 1,
        title: `sync-#${prev.length + 1} · 46 workspaces`,
        meta: "16 ms",
        time: "now",
      },
      ...prev.slice(0, 3),
    ]);
    setRefreshing(false);
  };

  return (
    <div className="tone-card w-full max-w-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("工作区同步流", "Workspace Sync")}
        </span>
        <ToneButton
          size="sm"
          variant="secondary"
          loading={refreshing}
          onClick={() => void runRefresh()}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{t("刷新", "Sync")}</span>
        </ToneButton>
      </div>
      <TonePullRefresh locale={locale} onRefresh={runRefresh}>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between px-4 py-3 text-[length:calc(13px*var(--tone-font-scale,1))]"
            >
              <span className="font-mono font-medium text-[var(--tone-ink)]">{item.title}</span>
              <span className="flex items-center gap-2 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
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
  const t = useLocaleCopy("components-blocks", locale);
  const [searched, setSearched] = React.useState(false);

  return (
    <div className="tone-card w-full max-w-2xl overflow-hidden">
      <ToneDesktopTitlebar
        locale={locale}
        title="Tone Studio"
        subtitle="main"
        searchPlaceholder={t("搜索文件、组件或命令...", "Search files, components, commands...")}
        searchShortcut="⌘P"
        onSearchClick={() => setSearched((v) => !v)}
      />
      <div className="grid grid-cols-12 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)]">
        <div className="col-span-4 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <div className="text-[var(--tone-ink)]">▾ modules/</div>
          <div className="ps-3 text-[var(--tone-accent-ink)]">glass.tsx</div>
          <div className="ps-3">fluid.tsx</div>
          <div className="ps-3">mobile.tsx</div>
        </div>
        <div className="col-span-8 flex flex-col justify-between p-4 text-[length:calc(13px*var(--tone-font-scale,1))]">
          <div className="font-mono text-[var(--tone-ink-secondary)]">
            {searched
              ? t("✓ 已触发全局命令搜索框 (⌘P)", "✓ Quick command palette triggered (⌘P)")
              : 'export const appTitle = "Tone Studio";'}
          </div>
          <div className="mt-4 flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <span>UTF-8 · TSX</span>
            <span>Ln 12, Col 4</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideToConfirmDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const confirmTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (confirmTimerRef.current !== null) {
        window.clearTimeout(confirmTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex w-full max-w-sm flex-col items-center">
      <ToneSlideToConfirm
        pendingLabel={t("发布中…", "Deploying…")}
        successLabel={t("已发布到生产", "Live in production")}
        onConfirm={async () => {
          if (confirmTimerRef.current !== null) {
            window.clearTimeout(confirmTimerRef.current);
          }
          await new Promise<void>((resolve) => {
            confirmTimerRef.current = window.setTimeout(() => {
              confirmTimerRef.current = null;
              resolve();
            }, 800);
          });
        }}
      >
        {t("向右滑动确认发布", "Slide to confirm deploy")}
      </ToneSlideToConfirm>
    </div>
  );
}

function WheelPickerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [values, setValues] = React.useState<string[]>(["today", "14:00"]);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  const columns = React.useMemo(
    () => [
      {
        id: "day",
        label: t("日期", "Date"),
        options: [
          { value: "today", label: t("今天", "Today") },
          { value: "tomorrow", label: t("明天", "Tomorrow") },
          { value: "fri", label: t("周五", "Fri") },
          { value: "sat", label: t("周六", "Sat") },
          { value: "sun", label: t("周日", "Sun") },
        ],
      },
      {
        id: "slot",
        label: t("时段", "Time"),
        options: [
          { value: "10:00", label: "10:00" },
          { value: "12:00", label: "12:00" },
          { value: "14:00", label: "14:00" },
          { value: "16:30", label: "16:30" },
          { value: "19:00", label: "19:00" },
        ],
      },
    ],
    [t]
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
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          {dayLabel} · {slotLabel}
        </span>
        <ToneButton variant="secondary" size="xs" onClick={() => setSheetOpen(true)}>
          {t("底部弹层", "Sheet")}
        </ToneButton>
      </div>
      <ToneWheelPickerSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={t("预约时间", "Schedule")}
        columns={columns}
        value={values}
        onConfirm={setValues}
        locale={locale}
      />
    </div>
  );
}

function MobileNavStackDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [depth, setDepth] = React.useState<number>(1);

  const stack = React.useMemo<ToneMobileNavEntry[]>(() => {
    const entries: ToneMobileNavEntry[] = [
      {
        key: "root",
        title: t("发现", "Explore"),
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader title={t("发现", "Explore")} sticky={false} locale={locale} />
            <div className="flex-1 space-y-2 p-3">
              <ToneListGroup>
                <ToneListCell
                  title={t("城市漫步路线", "City Walk Routes")}
                  value="12"
                  onClick={() => setDepth(2)}
                />
                <ToneListCell
                  title={t("周边露营地", "Weekend Camps")}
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
        title: t("路线详情", "Route Detail"),
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader
              title={t("路线详情", "Route Detail")}
              onBack={() => setDepth(1)}
              sticky={false}
              locale={locale}
            />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="space-y-2">
                <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("法租界梧桐环线 · 5.4 km", "Plane Tree Loop · 5.4 km")}
                </div>
                <div className="flex items-center gap-2">
                  <ToneBadge tone="accent">4.9 ★</ToneBadge>
                  <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    75 min
                  </span>
                </div>
              </div>
              <ToneButton variant="primary" size="sm" onClick={() => setDepth(3)}>
                {t("进入预订", "Book")}
              </ToneButton>
            </div>
          </div>
        ),
      });
    }

    if (depth >= 3) {
      entries.push({
        key: "checkout",
        title: t("确认预约", "Confirm"),
        render: () => (
          <div className="flex h-full flex-col">
            <ToneMobileHeader
              title={t("确认预约", "Confirm")}
              onBack={() => setDepth(2)}
              sticky={false}
              locale={locale}
            />
            <div className="flex flex-1 flex-col justify-between p-4">
              <div className="tone-tabular text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                ¥68.00
              </div>
              <ToneButton variant="secondary" size="sm" onClick={() => setDepth(1)}>
                {t("返回首页", "Back to Root")}
              </ToneButton>
            </div>
          </div>
        ),
      });
    }

    return entries;
  }, [depth, locale, t]);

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
  const t = useLocaleCopy("components-blocks", locale);
  const [query, setQuery] = React.useState("");
  const defaultRecent = React.useMemo(
    () => [
      t("手冲咖啡", "Pour-over coffee"),
      t("降噪耳机", "ANC headphones"),
      t("机票改签", "Flights"),
    ],
    [t]
  );
  const [recent, setRecent] = React.useState<string[]>(defaultRecent);

  React.useEffect(() => {
    setRecent(defaultRecent);
  }, [defaultRecent]);

  const hot = [
    t("露营装备", "Camping"),
    t("胶片相机", "Film camera"),
    t("极简台灯", "Desk lamp"),
    t("机械键盘", "Keyboards"),
  ];

  const suggestions = React.useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return [q, t("{q} 精选", "{q} curated", { q }), t("{q} 附近门店", "{q} nearby", { q })];
  }, [query, t]);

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
  const t = useLocaleCopy("components-blocks", locale);
  const defaultCity = t("上海", "Shanghai");
  const [picked, setPicked] = React.useState<string>(defaultCity);

  React.useEffect(() => {
    setPicked(defaultCity);
  }, [defaultCity]);

  const sections = React.useMemo(
    () => [
      {
        index: "B",
        items: [
          { id: "bj", label: t("北京", "Beijing"), meta: "+86 10" },
          { id: "ba", label: t("包头", "Baotou"), meta: "+86 472" },
        ],
      },
      {
        index: "C",
        items: [
          { id: "cd", label: t("成都", "Chengdu"), meta: "+86 28" },
          { id: "cq", label: t("重庆", "Chongqing"), meta: "+86 23" },
        ],
      },
      {
        index: "H",
        items: [
          { id: "hz", label: t("杭州", "Hangzhou"), meta: "+86 571" },
          { id: "hk", label: t("香港", "Hong Kong"), meta: "+852" },
        ],
      },
      {
        index: "S",
        items: [
          { id: "sh", label: t("上海", "Shanghai"), meta: "+86 21" },
          { id: "sz", label: t("深圳", "Shenzhen"), meta: "+86 755" },
          { id: "su", label: t("苏州", "Suzhou"), meta: "+86 512" },
        ],
      },
      {
        index: "T",
        items: [
          { id: "tyo", label: t("东京", "Tokyo"), meta: "+81 3" },
          { id: "tpe", label: t("台北", "Taipei"), meta: "+886 2" },
        ],
      },
    ],
    [t]
  );

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex items-center justify-between px-1 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">{t("当前城市", "City")}</span>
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
  const t = useLocaleCopy("components-blocks", locale);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [count, setCount] = React.useState(6);
  const [hasError, setHasError] = React.useState(false);
  const mountedRef = React.useRef(true);
  const loadTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (loadTimerRef.current !== null) {
        window.clearTimeout(loadTimerRef.current);
      }
    };
  }, []);

  const loadMore = React.useCallback(async () => {
    if (loadTimerRef.current !== null) {
      window.clearTimeout(loadTimerRef.current);
    }
    setHasError(false);
    await new Promise<void>((resolve) => {
      loadTimerRef.current = window.setTimeout(() => {
        loadTimerRef.current = null;
        resolve();
      }, 420);
    });
    if (!mountedRef.current) return;
    setCount((prev) => Math.min(18, prev + 4));
  }, []);

  return (
    <div className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between px-1">
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {count} / 18
        </span>
        <div className="flex items-center gap-1.5">
          <ToneButton variant="secondary" size="xs" onClick={() => setHasError((e) => !e)}>
            {hasError ? t("清除错误", "Clear") : t("模拟失败", "Error")}
          </ToneButton>
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              setHasError(false);
              setCount(6);
            }}
          >
            {t("重置", "Reset")}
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
              className="flex items-center justify-between px-4 py-3 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink)]"
            >
              <span>{t("精选动态 #{v0}", "Feed item #{v0}", { v0: idx + 1 })}</span>
              <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
  const t = useLocaleCopy("components-blocks", locale);
  const [amount, setAmount] = React.useState("128.50");
  const [mode, setMode] = React.useState<"sidebar" | "default">("sidebar");
  const [confirmedAmount, setConfirmedAmount] = React.useState<string | null>(null);

  const handleInput = (key: string) => {
    setConfirmedAmount(null);
    setAmount((prev) => {
      if (key === "." && prev.includes(".")) return prev;
      if (prev.length >= 9) return prev;
      return prev === "0" && key !== "." ? key : `${prev}${key}`;
    });
  };

  return (
    <div className="w-full max-w-[340px] space-y-2.5">
      <div className="flex items-center justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3">
        <div className="min-w-0">
          <span className="tone-tabular text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            ¥{amount || "0"}
          </span>
          {confirmedAmount ? (
            <span className="block text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
              {t("已确认支付 ¥{confirmedAmount}", "Confirmed ¥{confirmedAmount}", {
                confirmedAmount,
              })}
            </span>
          ) : null}
        </div>
        <ToneButton
          variant="ghost"
          size="xs"
          onClick={() => setMode((m) => (m === "sidebar" ? "default" : "sidebar"))}
        >
          {mode === "sidebar" ? t("标准", "Default") : t("侧栏键位", "Sidebar")}
        </ToneButton>
      </div>
      <ToneNumberKeyboard
        inline
        mode={mode}
        extraKey="."
        confirmLabel={t("支付", "Pay")}
        onInput={handleInput}
        onDelete={() => {
          setConfirmedAmount(null);
          setAmount((prev) => prev.slice(0, -1));
        }}
        onConfirm={() => setConfirmedAmount(amount || "0")}
        locale={locale}
      />
    </div>
  );
}

function ListCellDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [wlan, setWlan] = React.useState(true);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-sm space-y-4">
      <ToneListGroup title={t("通用", "General")}>
        <ToneListCell
          leadingIcon={<Wifi size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={t("无线局域网", "Wi-Fi")}
          trailing={<ToneSwitch checked={wlan} onCheckedChange={setWlan} />}
        />
        <ToneListCell
          leadingIcon={<Globe size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={t("语言与地区", "Language")}
          value={t("简体中文", "English")}
          onClick={() => setLastAction(t("已打开「语言与地区」", "Opened Language"))}
        />
        <ToneListCell
          leadingIcon={<Shield size={15} strokeWidth={1.5} absoluteStrokeWidth />}
          title={t("隐私与安全", "Privacy")}
          value={t("面容 ID", "Face ID")}
          onClick={() => setLastAction(t("已打开「隐私与安全」", "Opened Privacy"))}
        />
      </ToneListGroup>
      <ToneListGroup>
        <ToneListCell
          title={t("退出登录", "Sign Out")}
          destructive
          showChevron={false}
          onClick={() => setLastAction(t("已触发退出确认", "Triggered Sign Out"))}
        />
      </ToneListGroup>
      {lastAction ? <p className="text-sm text-[var(--tone-ink-muted)]">{lastAction}</p> : null}
    </div>
  );
}

function StickyActionBarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [liked, setLiked] = React.useState(false);
  const [cartCount, setCartCount] = React.useState(2);
  const [feedback, setFeedback] = React.useState<string | null>(null);

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] pt-8">
        <ToneStickyActionBar
          position="static"
          icons={[
            {
              id: "support",
              label: t("客服", "Chat"),
              icon: <Headphones size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              onClick: () => setFeedback(t("已打开客服会话", "Support chat opened")),
            },
            {
              id: "fav",
              label: t("收藏", "Save"),
              icon: <Heart size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              active: liked,
              onClick: () => {
                setLiked((v) => {
                  const next = !v;
                  setFeedback(
                    next
                      ? t("已加入收藏", "Saved to favorites")
                      : t("已取消收藏", "Removed from favorites")
                  );
                  return next;
                });
              },
            },
            {
              id: "cart",
              label: t("购物袋", "Bag"),
              icon: <ShoppingBag size={17} strokeWidth={1.5} absoluteStrokeWidth />,
              badge: cartCount,
              onClick: () =>
                setFeedback(
                  t("购物袋共 {cartCount} 件商品", "{cartCount} items in bag", { cartCount })
                ),
            },
          ]}
          secondaryAction={{
            label: t("加入购物袋", "Add to Bag"),
            onClick: () =>
              setCartCount((c) => {
                const next = c + 1;
                setFeedback(t("已加入购物袋（共 {next} 件）", "Added to bag ({next})", { next }));
                return next;
              }),
          }}
          primaryAction={{
            label: t("立即购买", "Buy Now"),
            onClick: () =>
              setFeedback(
                t("已进入结算（{cartCount} 件）", "Checkout started ({cartCount} items)", {
                  cartCount,
                })
              ),
          }}
          locale={locale}
        />
      </div>
      {feedback ? (
        <p className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}

// ── Interactive Thumbnails (all 26 /components entries) ──

function GlassThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const stops: readonly GlassMediaStop[] = ["clear", "regular", "frosted", "solid"];
  const [stopIdx, setStopIdx] = React.useState(1);
  const stop = stops[stopIdx];

  return (
    <div
      data-tone-interactive
      data-tone-surface={stop === "solid" ? "solid" : undefined}
      data-tone-glass-clarity={stop === "clear" || stop === "frosted" ? stop : undefined}
      className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
    >
      <img
        src="/images/principles/kyoto-lane.webp"
        alt=""
        aria-hidden="true"
        width={384}
        height={192}
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
      />
      <button
        type="button"
        onClick={() => setStopIdx((i) => (i + 1) % stops.length)}
        className="tone-focus relative z-10 cursor-pointer rounded-[var(--tone-radius-pill)]"
      >
        <ToneGlass
          media={stop !== "solid"}
          rounded="pill"
          className={[
            "flex items-center gap-1.5 px-3.5 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold",
            stop !== "solid" ? "border-[var(--tone-glass-media-border)]" : "",
          ].join(" ")}
        >
          <span>{stop === "solid" ? t("实底", "Solid") : t("媒体磨砂", "Media")}</span>
          <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            {GLASS_MEDIA_STOP_BLUR[stop]}px
          </span>
        </ToneGlass>
      </button>
    </div>
  );
}

function GlassPillThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState(false);

  return (
    <div
      data-tone-interactive
      className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
    >
      <ArchitecturalOpticalBackdrop />
      <div className="relative z-10">
        <ToneGlassPill
          interactive
          onClick={() => setActive((v) => !v)}
          icon={<Layers className="h-3 w-3" />}
          badge={active ? "✓" : t("新", "New")}
          className={active ? "ring-1 ring-[var(--tone-accent)]" : ""}
        >
          {active ? t("已启用", "Active") : t("玻璃胶囊", "Glass Pill")}
        </ToneGlassPill>
      </div>
    </div>
  );
}

function ProgressiveBlurThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [edge, setEdge] = React.useState<"bottom" | "top" | "both">("bottom");

  return (
    <div data-tone-interactive className="tone-card relative h-24 w-48 overflow-hidden p-2">
      <div className="tone-no-scrollbar h-full space-y-1.5 overflow-y-auto font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        {["edge-1 · 24ms", "edge-2 · 28ms", "edge-3 · 32ms", "edge-4 · 36ms"].map((row, idx) => (
          <div
            key={row}
            className="flex justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[var(--tone-ink)]"
          >
            <span>{row.split(" · ")[0]}</span>
            <span
              className={
                idx === 1 ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-muted)]"
              }
            >
              {row.split(" · ")[1]}
            </span>
          </div>
        ))}
      </div>
      {edge === "top" || edge === "both" ? (
        <ToneProgressiveBlur edge="top" height={32} intensity="strong" />
      ) : null}
      {edge === "bottom" || edge === "both" ? (
        <ToneProgressiveBlur edge="bottom" height={34} intensity="strong" />
      ) : null}
      <button
        type="button"
        onClick={() => setEdge((e) => (e === "bottom" ? "top" : e === "top" ? "both" : "bottom"))}
        className="tone-focus absolute end-1.5 top-1.5 z-[var(--tone-z-sticky)] cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)]"
      >
        {edge === "both" ? t("双边", "Both") : edge === "top" ? t("顶", "Top") : t("底", "Bot")}
      </button>
    </div>
  );
}

function ScrollHeaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = React.useState(false);

  const toggle = () => {
    const el = scrollRef.current;
    if (!el) return;
    const next = el.scrollTop < 24 ? 56 : 0;
    el.scrollTo({ top: next, behavior: "auto" });
  };

  return (
    <div
      data-tone-interactive
      ref={scrollRef}
      onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 10)}
      className="tone-no-scrollbar relative h-24 w-48 overflow-y-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <div
        className={[
          "sticky top-0 z-10 flex items-center justify-between px-2.5 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-semibold",
          scrolled
            ? "border-b border-[var(--tone-border)] bg-[var(--tone-bg-elevated)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <span>{t("ToneNote", "ToneNote")}</span>
        <button
          type="button"
          onClick={toggle}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] font-mono text-[12px] font-medium text-[var(--tone-accent-ink)]"
        >
          {scrolled ? t("回顶", "Top") : t("滚动", "Scroll")}
        </button>
      </div>
      <div className="space-y-1.5 p-2 pt-1 font-mono text-[12px] text-[var(--tone-ink-muted)]">
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
          v2.4 · HKG
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
          Ready · NRT
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1">
          Auto · SIN
        </div>
      </div>
    </div>
  );
}

function FluidTrayThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [view, setView] = React.useState<"root" | "keys">("root");

  return (
    <div
      data-tone-interactive
      className="w-full max-w-[208px] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start text-[length:calc(13px*var(--tone-font-scale,1))] shadow-[var(--tone-shadow-sm)]"
    >
      <div className="flex items-center justify-between font-semibold text-[var(--tone-ink)]">
        <span>{view === "root" ? t("安全设置", "Security") : t("访问密钥", "API Keys")}</span>
        {view === "keys" ? (
          <button
            type="button"
            onClick={() => setView("root")}
            aria-label={t("返回", "Back")}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 font-mono text-[12px] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            ‹
          </button>
        ) : null}
      </div>
      {view === "root" ? (
        <button
          type="button"
          onClick={() => setView("keys")}
          className="tone-focus mt-2 flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-sm)] px-1 py-0.5 text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <span>{t("管理密钥 (2)", "Manage keys")}</span>
          <span aria-hidden="true">→</span>
        </button>
      ) : (
        <div className="mt-2 flex items-center justify-between px-1 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)]">
          <span>sk_live_94••a8c</span>
          <span className="text-[var(--tone-success-ink)]">Active</span>
        </div>
      )}
    </div>
  );
}

function DynamicPillThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const statuses: readonly ToneDynamicPillStatus[] = ["loading", "success", "error"];
  const [idx, setIdx] = React.useState(1);
  const [expanded, setExpanded] = React.useState(false);
  const status = statuses[idx];

  return (
    <div
      data-tone-interactive
      className="relative flex h-24 w-48 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
    >
      <ArchitecturalOpticalBackdrop />
      <ToneGlass
        tier="floating"
        rounded="pill"
        className="relative z-10 inline-flex items-center gap-1.5 px-3 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium"
      >
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % statuses.length)}
          aria-label={t("切换状态", "Cycle status")}
          className="tone-focus flex h-4 w-4 cursor-pointer items-center justify-center rounded-full"
        >
          <span
            className={[
              "h-2 w-2 rounded-full",
              status === "success"
                ? "bg-[var(--tone-success)]"
                : status === "error"
                  ? "bg-[var(--tone-danger)]"
                  : "bg-[var(--tone-warning)]",
            ].join(" ")}
          />
        </button>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)]"
        >
          {status === "loading"
            ? t("同步中…", "Syncing…")
            : status === "error"
              ? t("1 项失败", "1 fault")
              : t("已同步 · 37ms", "Synced · 37ms")}
        </button>
      </ToneGlass>
      {expanded ? (
        <span className="tone-tabular relative z-10 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
          {status === "error" ? "checksum mismatch" : "46 / 46 nodes"}
        </span>
      ) : null}
    </div>
  );
}

function SelectionToolbarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [marked, setMarked] = React.useState(true);
  const [action, setAction] = React.useState<string | null>(null);

  return (
    <div data-tone-interactive className="flex flex-col items-center gap-2">
      <ToneGlass
        tier="floating"
        rounded="pill"
        className="inline-flex items-center gap-1 px-2 py-0.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium"
      >
        <button
          type="button"
          onClick={() => setAction(t("已复制", "Copied"))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-1.5 py-0.5 hover:bg-[var(--tone-bg-hover)]"
        >
          {t("复制", "Copy")}
        </button>
        <span className="opacity-30">|</span>
        <button
          type="button"
          onClick={() => {
            setMarked((v) => !v);
            setAction(t("已切换标注", "Toggled mark"));
          }}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-1.5 py-0.5 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {t("标注", "Mark")}
        </button>
      </ToneGlass>
      <div className="tone-card px-3 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        <span
          className={
            marked
              ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-1 text-[var(--tone-accent-ink)]"
              : "text-[var(--tone-ink)]"
          }
        >
          {t("选中", "Selected")}
        </span>{" "}
        {action ?? t("文字", "text")}
      </div>
    </div>
  );
}

function TransitionPanelThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [step, setStep] = React.useState(1);
  const labels = [
    t("准备内容", "Prepare content"),
    t("预览检查", "84 / 84 passed"),
    t("发布上线", "Live worldwide"),
  ];

  return (
    <div data-tone-interactive className="w-48 space-y-1.5">
      <div className="inline-flex gap-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            type="button"
            onClick={() => setStep(i)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2 py-0.5",
              step === i
                ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            0{i + 1}
          </button>
        ))}
      </div>
      <div className="tone-card px-2.5 py-1.5 text-start text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="font-semibold text-[var(--tone-ink)]">
          {t("步骤", "Step")} 0{step + 1}
        </div>
        <div className="text-[var(--tone-ink-muted)]">{labels[step]}</div>
      </div>
    </div>
  );
}

function PageTransitionThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [page, setPage] = React.useState<"list" | "detail">("list");

  return (
    <div data-tone-interactive className="w-48 space-y-1.5">
      <div className="flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <button
          type="button"
          onClick={() => setPage("list")}
          className={[
            "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1",
            page === "list"
              ? "font-semibold text-[var(--tone-ink)]"
              : "text-[var(--tone-ink-muted)]",
          ].join(" ")}
        >
          /list
        </button>
        <span className="tone-rtl-flip text-[var(--tone-ink-faint)]">→</span>
        <button
          type="button"
          onClick={() => setPage("detail")}
          className={[
            "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1",
            page === "detail"
              ? "font-semibold text-[var(--tone-ink)]"
              : "text-[var(--tone-ink-muted)]",
          ].join(" ")}
        >
          /detail
        </button>
      </div>
      <button
        type="button"
        onClick={() => setPage((p) => (p === "list" ? "detail" : "list"))}
        className="tone-focus tone-card flex w-full cursor-pointer items-center justify-between px-2.5 py-1.5 text-start text-[length:calc(13px*var(--tone-font-scale,1))]"
      >
        <span className="font-semibold text-[var(--tone-ink)]">
          {page === "list" ? t("项目列表", "Projects") : t("项目详情", "Detail")}
        </span>
        <span className="font-mono text-[12px] text-[var(--tone-accent-ink)]">
          {page === "list" ? "180ms →" : "← 120ms"}
        </span>
      </button>
    </div>
  );
}

function AnimatedListThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [items, setItems] = React.useState(["glass.tsx", "tabs.tsx"]);
  const [seq, setSeq] = React.useState(1);

  return (
    <div
      data-tone-interactive
      className="w-48 space-y-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]"
    >
      <div className="flex items-center justify-between px-0.5 text-[var(--tone-ink-muted)]">
        <span>
          {items.length} {t("项", "items")}
        </span>
        <button
          type="button"
          onClick={() => {
            setItems((prev) => [`item-${seq}.tsx`, ...prev.slice(0, 2)]);
            setSeq((n) => n + 1);
          }}
          className="tone-focus inline-flex cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)]"
        >
          <Plus className="h-3 w-3" />
          <span>{t("添加", "Add")}</span>
        </button>
      </div>
      {items.map((name) => (
        <div
          key={name}
          className="tone-card flex items-center justify-between rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[var(--tone-ink)]"
        >
          <span className="truncate">{name}</span>
          <button
            type="button"
            onClick={() => setItems((prev) => prev.filter((x) => x !== name))}
            aria-label={t("移除", "Remove")}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 text-[var(--tone-ink-muted)] hover:text-[var(--tone-danger-ink)]"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

function SlideToConfirmThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [progress, setProgress] = React.useState(0);
  const [confirmed, setConfirmed] = React.useState(false);

  if (confirmed) {
    return (
      <button
        type="button"
        data-tone-interactive
        onClick={() => {
          setConfirmed(false);
          setProgress(0);
        }}
        className="tone-focus flex h-10 w-48 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-success)] bg-[var(--tone-success-soft)] px-3 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]"
      >
        <Check className="h-3.5 w-3.5" strokeWidth={2} />
        <span>{t("已确认 · 重置", "Confirmed · Reset")}</span>
      </button>
    );
  }

  return (
    <div
      data-tone-interactive
      className="relative flex h-10 w-48 items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1"
    >
      <div
        className="pointer-events-none absolute inset-y-1 start-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent-soft)]"
        style={{ width: `calc(${progress}% * 0.8 + 32px)` }}
      />
      <span className="pointer-events-none flex-1 ps-8 text-center text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
        {t("向右滑动", "Slide to confirm")}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={progress}
        aria-label={t("向右滑动确认", "Slide to confirm")}
        onChange={(e) => {
          const val = Number(e.currentTarget.value);
          setProgress(val);
          if (val >= 90) setConfirmed(true);
        }}
        onPointerUp={() => {
          if (progress < 90) setProgress(0);
        }}
        className="tone-focus absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute start-1 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--tone-bg-surface)] text-[13px] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
        style={{ insetInlineStart: `calc(4px + ${progress}% * 0.78)` }}
      >
        <span className="tone-rtl-flip inline-block">→</span>
      </span>
    </div>
  );
}

function MobileHeaderThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [saved, setSaved] = React.useState(false);

  return (
    <div
      data-tone-interactive
      className="relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]"
    >
      <ArchitecturalOpticalBackdrop />
      <ToneGlass
        tier="bar"
        rounded="none"
        className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-0 border-b border-[var(--tone-border)] px-2.5 py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))]"
      >
        <button
          type="button"
          onClick={() => setSaved(false)}
          aria-label={t("返回", "Back")}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1"
        >
          ‹
        </button>
        <span className="font-semibold">{t("节点", "Nodes")}</span>
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 font-medium text-[var(--tone-accent-ink)]"
        >
          {saved ? t("已存", "Saved") : t("完成", "Done")}
        </button>
      </ToneGlass>
    </div>
  );
}

function BottomTabBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState("home");
  const tabs = [
    { id: "home", label: t("首页", "Home"), Icon: Home },
    { id: "explore", label: t("发现", "Explore"), Icon: Compass },
    { id: "inbox", label: t("消息", "Inbox"), Icon: MessageSquare },
    { id: "me", label: t("我的", "Me"), Icon: User },
  ];

  return (
    <div
      data-tone-interactive
      className="relative flex h-24 w-48 flex-col items-center justify-end gap-2 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] pb-2"
    >
      <ArchitecturalOpticalBackdrop />
      <span className="relative z-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[12px] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
        {tabs.find((x) => x.id === active)?.label}
      </span>
      <ToneGlass
        tier="floating"
        rounded="pill"
        className="relative z-10 flex w-40 items-center justify-around px-1.5 py-1"
      >
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            aria-label={label}
            aria-pressed={active === id}
            className="tone-focus flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
          >
            <Icon
              className={
                active === id ? "h-3.5 w-3.5 text-[var(--tone-accent)]" : "h-3.5 w-3.5 opacity-60"
              }
            />
          </button>
        ))}
      </ToneGlass>
    </div>
  );
}

function FloatingDockThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [active, setActive] = React.useState<"home" | "explore" | "bell">("home");
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const composingRef = React.useRef(false);

  const items = [
    { id: "home" as const, label: t("首页", "Home"), Icon: Home },
    { id: "explore" as const, label: t("发现", "Explore"), Icon: Compass },
    { id: "bell" as const, label: t("通知", "Alerts"), Icon: Bell },
  ];

  return (
    <div data-tone-interactive className="flex w-full max-w-[236px] flex-col items-center">
      {searchOpen ? (
        <div className="flex h-10 w-full items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 shadow-[var(--tone-shadow-sm)]">
          <Search className="size-3.5 shrink-0 text-[var(--tone-ink-faint)]" />
          <input
            type="text"
            value={query}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onCompositionEnd={(e) => {
              composingRef.current = false;
              setQuery(e.currentTarget.value);
            }}
            onChange={(e) => setQuery(e.currentTarget.value)}
            placeholder={t("搜索…", "Search…")}
            aria-label={t("搜索", "Search")}
            className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] sm:text-[12px]"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label={t("返回", "Back")}
            className="tone-focus inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X className="size-3" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1 shadow-[var(--tone-shadow-sm)]">
            {items.map(({ id, label, Icon }) => {
              const isActive = active === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActive(id)}
                  aria-label={label}
                  aria-pressed={isActive}
                  className={[
                    "tone-focus inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    isActive
                      ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Icon className="size-3.5 shrink-0" />
                  {isActive ? <span>{label}</span> : null}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label={t("搜索", "Search")}
            className="tone-focus inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-sm)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <Search className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function ActionSheetThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [picked, setPicked] = React.useState<string | null>(null);

  return (
    <div
      data-tone-interactive
      className="w-48 space-y-1 text-center text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <div className="tone-card divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)]">
        <button
          type="button"
          onClick={() => setPicked(t("已复制链接", "Link copied"))}
          className="tone-focus block w-full cursor-pointer py-1 font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {t("复制下载链接", "Copy link")}
        </button>
        <button
          type="button"
          onClick={() => setPicked(t("已删除", "Deleted"))}
          className="tone-focus block w-full cursor-pointer py-1 font-medium text-[var(--tone-danger-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {t("删除", "Delete")}
        </button>
      </div>
      <button
        type="button"
        onClick={() => setPicked(null)}
        className="tone-focus tone-card block w-full cursor-pointer rounded-[var(--tone-radius-md)] py-1 font-medium text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
      >
        {picked ? `${picked} · ${t("重置", "Reset")}` : t("取消", "Cancel")}
      </button>
    </div>
  );
}

function SwipeRowThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [openedSide, setOpenedSide] = React.useState<"left" | "right" | null>("right");
  const [status, setStatus] = React.useState<string | null>(null);
  const downXRef = React.useRef<number | null>(null);

  return (
    <div data-tone-interactive className="w-full max-w-[236px]">
      <ToneSwipeRow
        openedSide={openedSide}
        onOpenedSideChange={setOpenedSide}
        actionWidth={56}
        className="shadow-[var(--tone-shadow-xs)]"
        actions={[
          {
            id: "archive",
            label: t("归档", "Arc"),
            tone: "accent",
            onClick: () => setStatus(t("已归档", "Archived")),
          },
          {
            id: "delete",
            label: t("删除", "Del"),
            tone: "destructive",
            onClick: () => setStatus(t("已删除", "Deleted")),
          },
        ]}
      >
        <button
          type="button"
          onPointerDown={(e) => {
            downXRef.current = e.clientX;
          }}
          onClick={(e) => {
            const moved = downXRef.current !== null && Math.abs(e.clientX - downXRef.current) > 4;
            downXRef.current = null;
            if (moved) return;
            if (openedSide === null) {
              e.stopPropagation();
              setStatus(null);
              setOpenedSide("right");
            }
          }}
          className="tone-focus flex h-12 w-full cursor-pointer items-center justify-between gap-2 bg-[var(--tone-bg-surface)] px-3.5 text-start text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
        >
          <span className="truncate">{status ?? "Release v1.0"}</span>
          {openedSide === null ? (
            <span className="shrink-0 text-[12px] font-normal text-[var(--tone-ink-muted)]">
              {t("展开", "Swipe")}
            </span>
          ) : null}
        </button>
      </ToneSwipeRow>
    </div>
  );
}

function PullRefreshThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [syncing, setSyncing] = React.useState(false);
  const [count, setCount] = React.useState(18);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const trigger = () => {
    if (syncing) return;
    setSyncing(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCount((c) => (c <= 12 ? 18 : c - 2));
      setSyncing(false);
    }, 450);
  };

  return (
    <div
      data-tone-interactive
      className="tone-card w-48 overflow-hidden rounded-[var(--tone-radius-md)] text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <button
        type="button"
        onClick={trigger}
        className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] py-1.5 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <RefreshCw
          className={`h-3.5 w-3.5 ${syncing ? "animate-spin motion-reduce:animate-none" : ""}`}
        />
        <span className="font-medium">
          {syncing ? t("同步中…", "Syncing…") : t("点击刷新", "Refresh")}
        </span>
      </button>
      <div className="tone-tabular flex justify-between px-2.5 py-1.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
        <span>HKG</span>
        <span>{count} ms</span>
      </div>
    </div>
  );
}

function DesktopTitlebarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [file, setFile] = React.useState<"index.tsx" | "glass.tsx">("index.tsx");
  const [searchOpen, setSearchOpen] = React.useState(false);

  return (
    <div data-tone-interactive className="tone-card w-48 overflow-hidden">
      <div className="flex h-7 items-center justify-between border-b border-[var(--tone-border-subtle)] px-2">
        <div className="flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--tone-danger)]/70" />
          <span className="h-2 w-2 rounded-full bg-[var(--tone-warning)]/70" />
          <span className="h-2 w-2 rounded-full bg-[var(--tone-success)]/70" />
        </div>
        <button
          type="button"
          onClick={() => setSearchOpen((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
        >
          {searchOpen ? t("搜索中", "Open") : "⌘P"}
        </button>
      </div>
      <div className="flex items-center gap-1 px-2 py-1.5 font-mono text-[12px]">
        {(["index.tsx", "glass.tsx"] as const).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => setFile(name)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5",
              file === name
                ? "bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                : "text-[var(--tone-ink-muted)]",
            ].join(" ")}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

function WheelPickerThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const slots = ["10:00", "12:00", "14:00", "16:30", "19:00"];
  const [idx, setIdx] = React.useState(2);
  const prev = slots[(idx - 1 + slots.length) % slots.length];
  const curr = slots[idx];
  const next = slots[(idx + 1) % slots.length];

  return (
    <div
      data-tone-interactive
      role="listbox"
      aria-label={t("选择时段", "Pick time")}
      className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1 text-center font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <button
        type="button"
        onClick={() => setIdx((i) => (i - 1 + slots.length) % slots.length)}
        className="tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
      >
        {prev}
      </button>
      <div className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] py-0.5 font-semibold text-[var(--tone-ink)]">
        {curr}
      </div>
      <button
        type="button"
        onClick={() => setIdx((i) => (i + 1) % slots.length)}
        className="tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-sm)] py-0.5 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
      >
        {next}
      </button>
    </div>
  );
}

function MobileNavStackThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [depth, setDepth] = React.useState<1 | 2 | 3>(2);
  const titles = [t("发现", "Explore"), t("详情视图", "Detail View"), t("确认预约", "Confirm")];

  return (
    <div
      data-tone-interactive
      className="relative h-16 w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
    >
      <button
        type="button"
        onClick={() => setDepth((d) => (d > 1 ? ((d - 1) as 1 | 2 | 3) : 1))}
        disabled={depth === 1}
        aria-label={t("返回上一级", "Pop screen")}
        className="tone-focus absolute inset-y-0 start-0 flex w-9 cursor-pointer items-center justify-center bg-[var(--tone-bg-stage)] text-xs text-[var(--tone-ink-muted)] disabled:opacity-35"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => setDepth((d) => (d < 3 ? ((d + 1) as 1 | 2 | 3) : 1))}
        className="tone-focus absolute inset-y-0 start-8 end-0 flex cursor-pointer flex-col justify-between border-s border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 text-start shadow-[var(--tone-shadow-sm)]"
      >
        <span className="flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          <span>{titles[depth - 1]}</span>
          <span className="font-mono text-[12px] text-[var(--tone-accent-ink)]">{depth}/3</span>
        </span>
        <span className="text-[12px] text-[var(--tone-ink-muted)]">
          {depth < 3 ? t("点击推入下一页 →", "Tap to push →") : t("点击回到根页", "Tap to reset")}
        </span>
      </button>
    </div>
  );
}

function MobileSearchBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [query, setQuery] = React.useState("");
  const composingRef = React.useRef(false);

  return (
    <div data-tone-interactive className="w-52 space-y-1.5">
      <div className="flex items-center gap-1.5">
        <div className="flex h-8 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-border)]">
          <Search className="h-3.5 w-3.5 shrink-0" />
          <input
            type="text"
            value={query}
            onCompositionStart={() => {
              composingRef.current = true;
            }}
            onCompositionEnd={(e) => {
              composingRef.current = false;
              setQuery(e.currentTarget.value);
            }}
            onChange={(e) => setQuery(e.currentTarget.value)}
            placeholder={t("搜索…", "Search…")}
            aria-label={t("搜索", "Search")}
            className="tone-input-focus w-full min-w-0 rounded-[var(--tone-radius-sm)] bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] sm:text-[12.5px]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("清空", "Clear")}
              className="tone-focus cursor-pointer rounded-full text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-3 w-3" />
            </button>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setQuery("")}
          className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]"
        >
          {t("取消", "Cancel")}
        </button>
      </div>
      {query ? (
        <div className="truncate px-2 font-mono text-[12px] text-[var(--tone-ink-muted)]">
          → {query}
        </div>
      ) : null}
    </div>
  );
}

function IndexBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const groups = [
    { key: "B", city: t("北京", "Beijing") },
    { key: "H", city: t("杭州", "Hangzhou") },
    { key: "S", city: t("上海", "Shanghai") },
  ];
  const [idx, setIdx] = React.useState(2);
  const active = groups[idx];

  return (
    <div
      data-tone-interactive
      className="relative flex h-[72px] w-48 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(13px*var(--tone-font-scale,1))]"
    >
      <div className="flex-1 text-start">
        <div className="bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--tone-ink-muted)]">
          {active.key}
        </div>
        <div className="px-2.5 py-2 font-medium text-[var(--tone-ink)]">{active.city}</div>
      </div>
      <div className="flex flex-col items-center justify-center gap-0.5 border-s border-[var(--tone-border-subtle)] px-1.5">
        {groups.map((g, i) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setIdx(i)}
            aria-label={g.city}
            className={[
              "tone-focus flex h-[18px] w-[18px] cursor-pointer items-center justify-center rounded-full font-mono text-[12px] leading-none",
              idx === i
                ? "bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {g.key}
          </button>
        ))}
      </div>
    </div>
  );
}

function InfiniteScrollThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [count, setCount] = React.useState(2);
  const max = 4;

  return (
    <div
      data-tone-interactive
      className="flex w-48 flex-col gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-[length:calc(12px*var(--tone-font-scale,1))]"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex justify-between rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[12px] text-[var(--tone-ink-secondary)]"
        >
          <span>#{i + 1}</span>
          <span>{i + 1}m</span>
        </div>
      ))}
      <div className="mt-0.5 flex items-center justify-center gap-2 text-[var(--tone-ink-muted)]">
        <span className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
        <button
          type="button"
          onClick={() => setCount((c) => (c < max ? c + 1 : 2))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] font-medium text-[var(--tone-accent-ink)]"
        >
          {count < max ? t("加载更多", "Load more") : t("已到底 · 重置", "End · Reset")}
        </button>
        <span className="h-px flex-1 bg-[var(--tone-border-subtle)]" />
      </div>
    </div>
  );
}

function NumberKeyboardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [val, setVal] = React.useState("12");
  const [paid, setPaid] = React.useState(false);

  const press = (k: string) => {
    setPaid(false);
    setVal((prev) => (prev.length >= 6 ? prev : `${prev}${k}`));
  };

  return (
    <div data-tone-interactive className="w-48 space-y-1.5">
      <div className="tone-tabular flex items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-[12.5px]">
        <span
          className={
            paid
              ? "font-semibold text-[var(--tone-success-ink)]"
              : "font-semibold text-[var(--tone-ink)]"
          }
        >
          ¥{val || "0"}
          {paid ? " ✓" : ""}
        </span>
        <button
          type="button"
          onClick={() => {
            setPaid(false);
            setVal((v) => v.slice(0, -1));
          }}
          aria-label={t("退格", "Backspace")}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
        >
          ⌫
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-1 text-center font-mono text-[12px]">
        <div className="col-span-3 grid grid-cols-3 gap-1">
          {["1", "2", "3", "4", "5", "6"].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => press(n)}
              className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] py-0.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)]"
            >
              {n}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaid(true)}
          className="tone-focus col-span-1 flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] font-sans text-[12px] font-medium text-[var(--tone-ink-on-primary)]"
        >
          {t("支付", "Pay")}
        </button>
      </div>
    </div>
  );
}

function ListCellThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [wifiOn, setWifiOn] = React.useState(true);
  const [privacyMode, setPrivacyMode] = React.useState<"Face ID" | "Passcode">("Face ID");

  return (
    <div
      data-tone-interactive
      className="w-48 divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] text-[length:calc(12.5px*var(--tone-font-scale,1))] shadow-[var(--tone-shadow-border)]"
    >
      <div className="flex items-center justify-between px-2.5 py-1.5">
        <span className="font-medium text-[var(--tone-ink)]">{t("无线局域网", "Wi-Fi")}</span>
        <ToneSwitch
          checked={wifiOn}
          onCheckedChange={setWifiOn}
          aria-label={t("无线局域网", "Wi-Fi")}
        />
      </div>
      <button
        type="button"
        onClick={() => setPrivacyMode((m) => (m === "Face ID" ? "Passcode" : "Face ID"))}
        className="tone-focus flex w-full cursor-pointer items-center justify-between px-2.5 py-1.5 text-start hover:bg-[var(--tone-bg-hover)]"
      >
        <span className="font-medium text-[var(--tone-ink)]">{t("隐私与安全", "Privacy")}</span>
        <span className="inline-flex items-center gap-0.5 text-[var(--tone-ink-muted)]">
          <span>{privacyMode}</span>
          <ChevronRight className="tone-rtl-flip h-3.5 w-3.5" />
        </span>
      </button>
    </div>
  );
}

function StickyActionBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [liked, setLiked] = React.useState(false);
  const [bag, setBag] = React.useState(2);
  const [bought, setBought] = React.useState(false);

  return (
    <div
      data-tone-interactive
      className="flex w-48 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1.5"
    >
      <button
        type="button"
        onClick={() => setLiked((v) => !v)}
        aria-label={t("收藏", "Save")}
        aria-pressed={liked}
        className="tone-focus flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--tone-bg-hover)]"
      >
        <Heart
          className={
            liked
              ? "h-3.5 w-3.5 text-[var(--tone-danger)]"
              : "h-3.5 w-3.5 text-[var(--tone-ink-muted)]"
          }
          fill={liked ? "currentColor" : "none"}
        />
      </button>
      <button
        type="button"
        onClick={() => {
          setBought(false);
          setBag((c) => c + 1);
        }}
        aria-label={t("加入购物袋", "Add to bag")}
        className="tone-focus inline-flex h-7 cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-pill)] px-1.5 font-mono text-[12px] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
        <span className="tone-tabular">{bag}</span>
      </button>
      <button
        type="button"
        onClick={() => setBought((v) => !v)}
        className="tone-focus ms-auto cursor-pointer rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-on-primary)]"
      >
        {bought ? `${t("已购", "Done")} ✓` : t("购买", "Buy")}
      </button>
    </div>
  );
}

export const FLUID_MOBILE_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Fluid & Glass (8) ──
  {
    slug: "glass",
    name: "Overlay Glass",
    nameZh: "浮层玻璃",
    exportName: "ToneGlass",
    category: "core",
    registryItem: "glass",
    keywords: [
      "tier",
      "floating",
      "bar",
      "blur",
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
    <div className="relative overflow-hidden rounded-[var(--tone-radius-lg)]">
      <img src="/cover.webp" alt="" className="h-48 w-full object-cover" />
      <ToneGlass media rounded="pill" className="absolute bottom-3 start-3 px-3.5 py-1.5">
        Media Overlay
      </ToneGlass>
    </div>
  );
}`,
    props: [
      {
        name: "tier",
        type: '"floating" | "bar"',
        defaultValue: '"floating"',
        descriptionZh: "默认实底浮层语义：吸顶导航栏（bar）或悬浮浮层（floating）。",
        descriptionEn: "Solid-first overlay tier: sticky chrome bar or floating overlay.",
      },
      {
        name: "media",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "仅在压于照片、地图或视频之上时开启低透明磨砂（.tone-glass-media）。",
        descriptionEn: "Opt in to translucent frost strictly over photography, maps, or video.",
      },
      {
        name: "rounded",
        type: '"none" | "md" | "lg" | "xl" | "pill"',
        defaultValue: '"xl"',
        descriptionZh: "匹配 Tone UI Apple G² 连续圆角阶梯。",
        descriptionEn: "Continuous Apple G² corner radius preset.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用鼠标悬停高光与按压反馈。",
        descriptionEn: "Enable pointer highlight and press feedback.",
      },
      {
        name: "as",
        type: '"div" | "section" | "aside" | "header" | "nav" | "footer" | "article" | "button"',
        defaultValue: '"div"',
        descriptionZh: "自定义渲染宿主语义标签。",
        descriptionEn: "Semantic host HTML element.",
      },
    ],
    renderDemo: (locale) => <GlassShowcaseDemo locale={locale} />,
    renderThumbnail: (locale) => <GlassThumb locale={locale} />,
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
import { Layers } from "lucide-react";

export function Example() {
  return (
    <ToneGlassPill interactive icon={<Layers className="h-3.5 w-3.5" />} badge="New">
      Floating Pill
    </ToneGlassPill>
  );
}`,
    props: [
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用按压微光与弹性按压反馈。",
        descriptionEn: "Enable tactile press glint and feedback.",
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
    renderThumbnail: (locale) => <GlassPillThumb locale={locale} />,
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
    <div className="tone-card relative h-56 overflow-hidden">
      <div className="tone-scrollbar h-full space-y-2 overflow-y-auto p-3">
        <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[13px]">
          edge-layer-1 · 24 ms
        </div>
        <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 font-mono text-[13px]">
          edge-layer-2 · 28 ms
        </div>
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
    renderThumbnail: (locale) => <ProgressiveBlurThumb locale={locale} />,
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
    <div
      ref={scrollRef}
      className="tone-scrollbar h-64 overflow-y-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
        <div className="flex w-full justify-between px-4 text-[14px] font-semibold">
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
        descriptionZh: "滚动多少像素后切换为吸顶玻璃栏。",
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
    renderThumbnail: (locale) => <ScrollHeaderThumb locale={locale} />,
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
        descriptionZh: "底部停靠、居中浮层（玻璃）或内嵌展示（不透明纸面）。",
        descriptionEn: "Floating overlay (glass) or inline in-flow opaque card.",
      },
      {
        name: "onBack",
        type: "() => void",
        descriptionZh: "传入后在标题栏左侧显示返回按钮。",
        descriptionEn: "Shows header back button when provided.",
      },
    ],
    renderDemo: (locale) => <FluidTrayDemo locale={locale} />,
    renderThumbnail: (locale) => <FluidTrayThumb locale={locale} />,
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
      label="Syncing 46 workspaces..."
      detail="37 ms"
      expandedContent={<div className="text-[14px]">1,482 active docs synced</div>}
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
    renderThumbnail: (locale) => <DynamicPillThumb locale={locale} />,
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
      onAction={(id, text) => handleAction(id, text)}
    >
      <p className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 text-[14px]">
        Select any phrase to reveal actions.
      </p>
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
    renderThumbnail: (locale) => <SelectionToolbarThumb locale={locale} />,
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
    renderThumbnail: (locale) => <TransitionPanelThumb locale={locale} />,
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
    renderThumbnail: (locale) => <PageTransitionThumb locale={locale} />,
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
    renderThumbnail: (locale) => <AnimatedListThumb locale={locale} />,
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
      <ToneSpatialPin x="50%" y="14%">Content · 180 ms</ToneSpatialPin>
      <ToneSpatialPin x="18%" y="52%">Nav · pinned</ToneSpatialPin>
      <ToneSpatialPin x="82%" y="84%">Inspector</ToneSpatialPin>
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
        className="flex h-24 w-48 items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)]"
      >
        <div className="h-11 w-16 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]" />
        <ToneSpatialPin x="36%" y="24%" active>
          01
        </ToneSpatialPin>
        <ToneSpatialPin x="72%" y="76%" icon={null}>
          02
        </ToneSpatialPin>
      </ToneSpatialStage>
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
    renderThumbnail: (locale) => <SlideToConfirmThumb locale={locale} />,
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
        name: "sticky",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "顶部吸顶定位并启用纯 CSS 渐进边缘羽化。",
        descriptionEn: "Pin header to top with progressive feathered edge blur.",
      },
      {
        name: "right",
        type: "React.ReactNode",
        descriptionZh: "右侧操作按钮槽位。",
        descriptionEn: "Trailing action slot.",
      },
    ],
    renderDemo: (locale) => <MobileHeaderDemo locale={locale} />,
    renderThumbnail: (locale) => <MobileHeaderThumb locale={locale} />,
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
        name: "position",
        type: '"fixed" | "sticky" | "static"',
        defaultValue: '"sticky"',
        descriptionZh: "导航栏定位模式，内嵌演示传 static。",
        descriptionEn: "Positioning mode; use static inside embedded previews.",
      },
    ],
    renderDemo: (locale) => <BottomTabBarDemo locale={locale} />,
    renderThumbnail: (locale) => <BottomTabBarThumb locale={locale} />,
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
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "在悬浮胶囊内显示文字标签（关闭时自动附带 Tooltip）。",
        descriptionEn: "Show text labels alongside icons (falls back to tooltips when false).",
      },
    ],
    renderDemo: (locale) => <FloatingDockDemo locale={locale} />,
    renderThumbnail: (locale) => <FloatingDockThumb locale={locale} />,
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
      <ToneButton variant="secondary" onClick={() => setOpen(true)}>Actions</ToneButton>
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
    renderThumbnail: (locale) => <ActionSheetThumb locale={locale} />,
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
        { id: "archive", label: "Archive", tone: "accent", onClick: () => onArchive(id) },
        { id: "delete", label: "Delete", tone: "destructive", onClick: () => onDelete(id) },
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
    renderThumbnail: (locale) => <SwipeRowThumb locale={locale} />,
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
    renderThumbnail: (locale) => <PullRefreshThumb locale={locale} />,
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
    renderThumbnail: (locale) => <DesktopTitlebarThumb locale={locale} />,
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
    renderThumbnail: (locale) => <WheelPickerThumb locale={locale} />,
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
    renderThumbnail: (locale) => <MobileNavStackThumb locale={locale} />,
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
      onSubmit={(q) => handleSearch(q)}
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
    renderThumbnail: (locale) => <MobileSearchBarThumb locale={locale} />,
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
      onItemClick={(item) => setSelectedCity(item.label)}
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
    renderThumbnail: (locale) => <IndexBarThumb locale={locale} />,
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
    renderThumbnail: (locale) => <InfiniteScrollThumb locale={locale} />,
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
    renderThumbnail: (locale) => <NumberKeyboardThumb locale={locale} />,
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

export function Example({ onSelect }: { onSelect: (section: string) => void }) {
  return (
    <ToneListGroup title="General">
      <ToneListCell title="Language" value="English" onClick={() => onSelect("language")} />
      <ToneListCell title="Privacy" value="Face ID" onClick={() => onSelect("privacy")} />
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
    renderThumbnail: (locale) => <ListCellThumb locale={locale} />,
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

export function Example({
  onAddToBag,
  onBuyNow,
}: {
  onAddToBag: () => void;
  onBuyNow: () => void;
}) {
  return (
    <ToneStickyActionBar
      position="static"
      secondaryAction={{ label: "Add to Bag", onClick: onAddToBag }}
      primaryAction={{ label: "Buy Now", onClick: onBuyNow }}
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
        name: "position",
        type: '"fixed" | "sticky" | "static"',
        defaultValue: '"fixed"',
        descriptionZh: "底栏定位模式，内嵌演示传 static。",
        descriptionEn: "Positioning mode; use static inside embedded previews.",
      },
    ],
    renderDemo: (locale) => <StickyActionBarDemo locale={locale} />,
    renderThumbnail: (locale) => <StickyActionBarThumb locale={locale} />,
  },
];
