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
} from "@registry/systems/brands/tone/modules/glass";
import {
  ToneAnimatedItem,
  ToneAnimatedList,
  ToneBadge,
  ToneButton,
  ToneKbd,
  ToneSwitch,
  ToneTransitionPanel,
  resolveToneGlassOptics,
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
  GlassBackdropArtwork,
  OpticalDemoStage,
  type GlassBackdropId,
} from "../optical-demo-stage";
import type { ComponentDocEntry } from "./types";

function GlassShowcaseDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [frost, setFrost] = React.useState(12);
  const [scene, setScene] = React.useState<GlassBackdropId>("park");
  const dragBoxRef = React.useRef<HTMLDivElement | null>(null);
  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);

  return (
    <div className="w-full max-w-xl min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
          {(
            [
              { id: "park", zh: "林荫", en: "Park" },
              { id: "horizon", zh: "晴空", en: "Sky" },
              { id: "prism", zh: "夜棱", en: "Prism" },
            ] as const
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setScene(b.id)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                scene === b.id
                  ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {isZh ? b.zh : b.en}
            </button>
          ))}
        </div>

        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[11px] text-[var(--tone-ink-muted)]"
        >
          blur {optics.blurPx}px · Snell {optics.refractionScale}px · RGB ±{optics.dispersionPx}px
        </span>
      </div>

      <div
        ref={dragBoxRef}
        className="relative h-[290px] w-full overflow-hidden rounded-[20px] border border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]"
      >
        <div className="tone-no-scrollbar h-full overflow-y-auto">
          <GlassBackdropArtwork scene={scene} className="block h-[220px] w-full select-none" />
          <div className="grid grid-cols-3 gap-2 bg-[var(--tone-bg-surface)] p-4 pb-16">
            <div className="rounded-[var(--tone-radius-lg)] bg-[#0b7fff] p-3 text-white">
              <div className="text-[10px] opacity-80">IOR</div>
              <div className="tone-tabular text-sm font-semibold">1.52 nD</div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] bg-[#09090b] p-3 text-white dark:bg-[#fafafa] dark:text-[#09090b]">
              <div className="text-[10px] opacity-75">FRESNEL</div>
              <div className="tone-tabular text-sm font-semibold">45° Dual</div>
            </div>
            <div className="rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#7c3aed] to-[#db2777] p-3 text-white">
              <div className="text-[10px] opacity-80">SPLIT</div>
              <div className="tone-tabular text-sm font-semibold">±{optics.dispersionPx}px</div>
            </div>
          </div>
        </div>

        <motion.div
          drag
          dragConstraints={dragBoxRef}
          dragElastic={0.08}
          dragMomentum={false}
          className="absolute top-12 left-1/2 z-20 -translate-x-1/2 cursor-grab active:cursor-grabbing"
        >
          <ToneGlass
            frost={frost}
            tone={scene === "prism" ? "dark" : "light"}
            rounded="pill"
            interactive
            bezelWidth={22}
            className="flex items-center gap-2.5 px-5 py-2.5 select-none"
          >
            <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
            <span className="text-xs font-semibold text-[var(--tone-ink)]">
              {isZh ? "拖动透镜观察折射" : "Drag lens to refract"}
            </span>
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
      defaultFrost={12}
      defaultScene="horizon"
      heightClass="h-[260px]"
      renderOverlay={({ tone }) => (
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 p-4">
          <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5">
            <ToneGlassPill
              variant="clear"
              interactive
              onClick={() => setSelected("optics")}
              icon={<Sparkles className="h-3.5 w-3.5" />}
              badge={<ToneKbd>1.52</ToneKbd>}
              className={selected === "optics" ? "ring-1 ring-[var(--tone-accent)]" : ""}
            >
              {isZh ? "清透胶囊" : "Clear Pill"}
            </ToneGlassPill>
            <ToneGlassPill
              variant="regular"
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
              interactive
              onClick={() => setSelected("live")}
              icon={<span className="h-2 w-2 rounded-full bg-[var(--tone-success)]" />}
              className={selected === "live" ? "ring-1 ring-[var(--tone-accent)]" : ""}
            >
              {tone === "dark" ? "Dark Ink" : "Live Sync"}
            </ToneGlassPill>
          </div>
          <span className="rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
            active: {selected}
          </span>
        </div>
      )}
    />
  );
}

function ProgressiveBlurDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [edge, setEdge] = React.useState<"bottom" | "top">("bottom");
  const [intensity, setIntensity] = React.useState<"subtle" | "regular" | "strong">("strong");

  const cards = [
    { id: "01", title: "Refraction Engine", meta: "1.52 nD", bg: "from-[#0284c7] to-[#1d4ed8]" },
    { id: "02", title: "RGB Chromatic Split", meta: "±2.0 px", bg: "from-[#7c3aed] to-[#db2777]" },
    { id: "03", title: "Fresnel Specular Rim", meta: "45° Arc", bg: "from-[#059669] to-[#0f766e]" },
    {
      id: "04",
      title: "Droplet Press Optics",
      meta: "macOS 26",
      bg: "from-[#ea580c] to-[#e11d48]",
    },
    { id: "05", title: "Adaptive Legibility", meta: "WCAG AA", bg: "from-[#18181b] to-[#3f3f46]" },
  ];

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex gap-1">
          {(["bottom", "top"] as const).map((e) => (
            <ToneButton
              key={e}
              size="sm"
              variant={edge === e ? "primary" : "outline"}
              onClick={() => setEdge(e)}
            >
              {e === "bottom" ? (isZh ? "底部羽化" : "Bottom") : isZh ? "顶部羽化" : "Top"}
            </ToneButton>
          ))}
        </div>
        <div className="inline-flex gap-1">
          {(["subtle", "regular", "strong"] as const).map((lvl) => (
            <ToneButton
              key={lvl}
              size="sm"
              variant={intensity === lvl ? "primary" : "outline"}
              onClick={() => setIntensity(lvl)}
            >
              {lvl}
            </ToneButton>
          ))}
        </div>
      </div>

      <div className="relative h-[264px] w-full overflow-hidden rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
        <div className="tone-no-scrollbar h-full space-y-2.5 overflow-y-auto p-3.5">
          {cards.map((c) => (
            <div
              key={c.id}
              className={`flex items-center justify-between rounded-[var(--tone-radius-lg)] bg-gradient-to-r ${c.bg} px-4 py-3.5 text-white`}
            >
              <div>
                <div className="font-mono text-[10px] opacity-80">LAYER {c.id}</div>
                <div className="text-sm font-semibold">{c.title}</div>
              </div>
              <span className="rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[11px]">
                {c.meta}
              </span>
            </div>
          ))}
        </div>
        <ToneProgressiveBlur edge={edge} height={88} intensity={intensity} />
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
          {isZh ? "一键平滑滚动触发凝结" : "Smooth scroll to crystallize"}
        </ToneButton>
      </div>
      <div
        ref={scrollRef}
        className="tone-no-scrollbar relative h-[280px] w-full overflow-y-auto rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
      >
        <ToneScrollHeader scrollTargetRef={scrollRef} threshold={12}>
          <div className="flex w-full items-center justify-between text-xs">
            <span className="font-semibold text-[var(--tone-ink)]">Tone Studio</span>
            <ToneBadge tone="accent" dot>
              {isZh ? "滚动吸顶" : "Scroll Aware"}
            </ToneBadge>
          </div>
        </ToneScrollHeader>
        <GlassBackdropArtwork scene="park" className="block h-[160px] w-full select-none" />
        <div className="space-y-2.5 p-4">
          {[
            { name: "Snell Bezel Map", tag: "1.52 nD", color: "#0b7fff" },
            { name: "Fresnel Specular Rim", tag: "45° Arc", color: "#7c3aed" },
            { name: "RGB Chromatic Split", tag: "±2.0px", color: "#10b981" },
            { name: "Reduced Transparency", tag: "Auto", color: "#f59e0b" },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-3 text-xs"
            >
              <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                <span style={{ backgroundColor: row.color }} className="h-2.5 w-2.5 rounded-full" />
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

function FluidTrayDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [step, setStep] = React.useState<"root" | "keys" | "confirm">("root");
  const [copied, setCopied] = React.useState(false);
  const [autoRotate, setAutoRotate] = React.useState(true);

  return (
    <OpticalDemoStage
      locale={locale}
      defaultFrost={16}
      defaultScene="prism"
      heightClass="h-[340px]"
      scrollable={false}
      renderOverlay={({ frost, tone }) => {
        const isDarkGlass = tone === "dark";
        const rowClass = isDarkGlass
          ? "border-white/15 bg-white/10 text-white"
          : "border-black/10 bg-black/[0.04] text-zinc-900";
        const actionBtnClass = isDarkGlass
          ? "border-white/18 bg-white/12 text-white hover:bg-white/20"
          : "border-black/12 bg-white/75 text-zinc-900 hover:bg-white";
        const primaryBtnClass = isDarkGlass
          ? "bg-white text-zinc-950 hover:bg-white/90"
          : "bg-zinc-950 text-white hover:bg-zinc-800";
        const subtleTextClass = isDarkGlass ? "text-white/80" : "text-zinc-700";

        return (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4">
            <div className="w-full max-w-sm">
              <ToneFluidTray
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
                subtitle={
                  step === "root"
                    ? isZh
                      ? "点击子项体验平滑高度形变"
                      : "Navigate to see height morph"
                    : undefined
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
                        className={`cursor-pointer font-sans font-medium ${
                          isDarkGlass
                            ? "text-sky-300 hover:text-sky-200"
                            : "text-[var(--tone-accent-ink)]"
                        }`}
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
      <div className="flex flex-wrap justify-center gap-1.5">
        {(["idle", "loading", "success", "error"] as const).map((s) => (
          <ToneButton
            key={s}
            size="sm"
            variant={status === s ? "primary" : "outline"}
            onClick={() => setStatus(s)}
          >
            {s}
          </ToneButton>
        ))}
      </div>

      <OpticalDemoStage
        locale={locale}
        defaultFrost={14}
        defaultScene="horizon"
        heightClass="h-[260px]"
        showControls={false}
        renderOverlay={({ frost, tone }) => (
          <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex justify-center">
            <div className="pointer-events-auto">
              <ToneDynamicPill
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
                        ? "正在发布 86 项资产..."
                        : "Deploying 86 items..."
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
                      <span className="font-mono text-[var(--tone-ink)]">dd78bf2a</span>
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
        onAction={(id, text) => {
          setLastAction(`${id} → "${text.slice(0, 28)}"`);
          if (id === "highlight") setHighlighted(text);
        }}
        actions={[
          { id: "copy", label: isZh ? "复制" : "Copy", icon: <Copy className="h-3.5 w-3.5" /> },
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
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <div className="h-2 bg-gradient-to-r from-[#0b7fff] via-[#7c3aed] to-[#10b981]" />
          <div className="space-y-2 p-4">
            <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
              <span className="font-mono">optics-spec.md</span>
              <ToneBadge tone="accent">{isZh ? "划词体验" : "Select text"}</ToneBadge>
            </div>
            <p className="text-sm leading-relaxed text-[var(--tone-ink)]">
              {isZh
                ? "请用鼠标划选这句话中的任意词组，例如「Snell 凸面折射」或「三通道色散」，液态玻璃悬浮操作条会在选区上方弹出。"
                : "Drag across any phrase such as Snell convex refraction or RGB dispersion to summon the Liquid Glass selection bar."}
            </p>
          </div>
        </div>
      </ToneSelectionToolbar>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-xs">
        <span className="font-mono text-[var(--tone-ink-muted)]">
          {lastAction || (isZh ? "等待划选正文..." : "Waiting for text selection...")}
        </span>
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
      badge: "01",
      title: isZh ? "光学材质层" : "Optical Glass",
      body: isZh
        ? "Snell 凸面折射 + 45° 双弧 Fresnel 边缘"
        : "Snell refraction + 45° dual-arc Fresnel rim",
      accent: "#0b7fff",
    },
    {
      badge: "02",
      title: isZh ? "Base UI 原语" : "Base UI Primitives",
      body: isZh
        ? "完整键盘焦点管理与无障碍语义树"
        : "Full keyboard focus & accessible ARIA semantics",
      accent: "#7c3aed",
    },
    {
      badge: "03",
      title: isZh ? "弹簧物理引擎" : "Spring Physics",
      body: isZh
        ? "三档标定弹簧曲线，按压响应零拖泥"
        : "Three calibrated spring curves for crisp motion",
      accent: "#10b981",
    },
  ];

  const select = (next: number) => {
    setDir(next >= idx ? 1 : -1);
    setIdx(next);
  };

  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex justify-center gap-1.5">
        {items.map((item, i) => (
          <ToneButton
            key={item.badge}
            size="sm"
            variant={idx === i ? "primary" : "outline"}
            onClick={() => select(i)}
          >
            {item.badge}
          </ToneButton>
        ))}
      </div>
      <ToneTransitionPanel
        activeKey={idx}
        direction={dir}
        className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
      >
        <div className="flex items-center gap-2">
          <span
            style={{ backgroundColor: items[idx].accent }}
            className="h-2.5 w-2.5 rounded-full"
          />
          <span className="text-sm font-semibold text-[var(--tone-ink)]">{items[idx].title}</span>
        </div>
        <div className="mt-1.5 text-xs text-[var(--tone-ink-muted)]">{items[idx].body}</div>
      </ToneTransitionPanel>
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
            className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 font-mono text-xs"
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

function MobileHeaderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState("");
  return (
    <div className="w-full max-w-[340px] space-y-2">
      <div className="relative h-[260px] overflow-hidden rounded-[24px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="absolute inset-x-0 top-0 z-20">
          <ToneMobileHeader
            title={isZh ? "画廊相册" : "Gallery"}
            subtitle="24 items"
            frost={16}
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
        <div className="tone-no-scrollbar h-full overflow-y-auto">
          <GlassBackdropArtwork scene="horizon" className="block h-[168px] w-full select-none" />
          <div className="grid grid-cols-2 gap-2 p-3">
            <div className="h-24 rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#0b7fff] to-[#4f46e5] p-2.5 text-[11px] font-medium text-white">
              Tokyo Dusk
            </div>
            <div className="h-24 rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#0d9488] to-[#065f46] p-2.5 text-[11px] font-medium text-white">
              Kyoto Moss
            </div>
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
      <div className="flex justify-center gap-1.5">
        {(["floating", "bar"] as const).map((v) => (
          <ToneButton
            key={v}
            size="sm"
            variant={variant === v ? "primary" : "outline"}
            onClick={() => setVariant(v)}
          >
            {v}
          </ToneButton>
        ))}
      </div>

      <div className="relative h-[260px] overflow-hidden rounded-[24px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
        <div className="tone-no-scrollbar h-full overflow-y-auto pb-20">
          <GlassBackdropArtwork scene="park" className="block h-[140px] w-full select-none" />
          <div className="space-y-2 p-3">
            {[
              { id: "home", title: "Spatial Optics", color: "#0b7fff" },
              { id: "explore", title: "Spring Curves", color: "#7c3aed" },
              { id: "inbox", title: "Release 2.0", color: "#10b981" },
            ].map((card) => (
              <div
                key={card.id}
                className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-[var(--tone-ink)]">
                  <span
                    style={{ backgroundColor: card.color }}
                    className="h-2.5 w-2.5 rounded-full"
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
              { id: "home", label: isZh ? "首页" : "Home", icon: <Home className="h-4 w-4" /> },
              {
                id: "explore",
                label: isZh ? "发现" : "Explore",
                icon: <Compass className="h-4 w-4" />,
              },
              {
                id: "inbox",
                label: isZh ? "消息" : "Inbox",
                icon: <MessageSquare className="h-4 w-4" />,
                badge: 3,
              },
              { id: "me", label: isZh ? "我的" : "Me", icon: <User className="h-4 w-4" /> },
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
      defaultFrost={16}
      defaultScene="prism"
      heightClass="h-[260px]"
      showControls={false}
      renderOverlay={({ frost, tone }) => (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex flex-col items-center gap-2">
          {search ? (
            <span className="rounded-full bg-black/60 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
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
                { id: "home", label: isZh ? "首页" : "Home", icon: <Home className="h-4 w-4" /> },
                {
                  id: "explore",
                  label: isZh ? "发现" : "Explore",
                  icon: <Compass className="h-4 w-4" />,
                },
                {
                  id: "alerts",
                  label: isZh ? "通知" : "Alerts",
                  icon: <Bell className="h-4 w-4" />,
                  badge: 2,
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
    <div className="relative h-[300px] w-full max-w-[340px] overflow-hidden rounded-[24px] border border-[var(--tone-border-strong)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-sm)]">
      <GlassBackdropArtwork scene="park" className="block h-[148px] w-full select-none" />
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-sm font-semibold text-[var(--tone-ink)]">tokens-v2.json</div>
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
        description="tokens-v2.json"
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
      title: "Release v2.0.4",
      desc: isZh ? "向左滑动归档或删除" : "Swipe left to archive or delete",
      time: "2m",
    },
    { id: "2", title: "Optical Refraction PR", desc: "Snell + RGB dispersion", time: "18m" },
  ];
  const [rows, setRows] = React.useState(initial);

  return (
    <div className="w-full max-w-sm space-y-2">
      {rows.length === 0 ? (
        <div className="flex items-center justify-between rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-xs">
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
            <div className="flex items-center justify-between border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-3 text-xs">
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
    { id: 1, title: "v2.0.4 · Liquid Glass optics", time: "14:20" },
    { id: 2, title: "v2.0.3 · Base UI 1.9 primitives", time: "13:05" },
  ]);
  const [refreshing, setRefreshing] = React.useState(false);

  const runRefresh = async () => {
    setRefreshing(true);
    await new Promise((r) => window.setTimeout(r, 550));
    setItems((prev) => [
      { id: prev.length + 1, title: `Sync #${prev.length + 1} · 312 edge PoPs`, time: "just now" },
      ...prev.slice(0, 3),
    ]);
    setRefreshing(false);
  };

  return (
    <div className="w-full max-w-sm space-y-2.5">
      <div className="flex justify-end">
        <ToneButton
          size="sm"
          variant="outline"
          loading={refreshing}
          onClick={() => void runRefresh()}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          <span>{isZh ? "模拟下拉刷新" : "Trigger refresh"}</span>
        </ToneButton>
      </div>
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <TonePullRefresh onRefresh={runRefresh}>
          <div className="divide-y divide-[var(--tone-border-subtle)]">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="font-medium text-[var(--tone-ink)]">{item.title}</span>
                <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </TonePullRefresh>
      </div>
    </div>
  );
}

function DesktopTitlebarDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [searched, setSearched] = React.useState(false);

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]">
      <ToneDesktopTitlebar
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
              : "export const TONE_GLASS_IOR = 1.52;"}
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

export const FLUID_MOBILE_ENTRIES: readonly ComponentDocEntry[] = [
  // ── Fluid & Glass (9) ──
  {
    slug: "glass",
    name: "Liquid Glass",
    nameZh: "液态玻璃",
    exportName: "ToneGlass",
    category: "fluid",
    registryItem: "glass",
    keywords: ["frost", "blur", "refraction", "specular", "surface", "毛玻璃", "液态玻璃"],
    wideStage: true,
    code: `import { ToneGlass } from "@/components/tone/glass";

export function Example() {
  return (
    <ToneGlass frost={16} rounded="pill" interactive bezelWidth={22} className="px-5 py-2.5">
      Liquid Glass · 1.52 nD
    </ToneGlass>
  );
}`,
    props: [
      {
        name: "frost",
        type: "number (0..100)",
        defaultValue: "33",
        descriptionZh: "连续雾度值，自动插值模糊、透明度、Snell 折射与 RGB 色散。",
        descriptionEn:
          "Continuous frost level interpolating blur, tint, Snell scale, and RGB dispersion.",
      },
      {
        name: "variant",
        type: '"regular" | "clear" | "elevated"',
        defaultValue: '"regular"',
        descriptionZh: "预设透光与磨砂档位。",
        descriptionEn: "Preset optical clarity.",
      },
      {
        name: "tone",
        type: '"auto" | "light" | "dark"',
        defaultValue: '"auto"',
        descriptionZh: "自适应或强制亮/暗前景极性。",
        descriptionEn: "Foreground contrast polarity override.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "启用指针追光镜面高光与按压微反馈。",
        descriptionEn: "Enable pointer specular glint and press feedback.",
      },
    ],
    renderDemo: (locale) => <GlassShowcaseDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative flex h-24 w-48 items-center justify-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <GlassBackdropArtwork scene="park" className="absolute inset-0 block h-full w-full" />
        <ToneGlass
          frost={12}
          tone="light"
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
    category: "fluid",
    registryItem: "glass",
    keywords: ["capsule", "floating", "chip", "glass", "胶囊"],
    wideStage: true,
    code: `import { ToneGlassPill } from "@/components/tone/glass";
import { Sparkles } from "lucide-react";

export function Example() {
  return (
    <ToneGlassPill variant="clear" interactive icon={<Sparkles className="h-3.5 w-3.5" />} badge="1.52">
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
        <GlassBackdropArtwork scene="horizon" className="absolute inset-0 block h-full w-full" />
        <div className="relative z-10">
          <ToneGlassPill variant="clear" icon={<Sparkles className="h-3 w-3" />} badge="v2">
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
    category: "fluid",
    registryItem: "glass",
    keywords: ["backdrop", "fade", "edge", "feather", "渐进模糊"],
    code: `import { ToneProgressiveBlur } from "@/components/tone/glass";

export function Example() {
  return (
    <div className="relative h-56 overflow-hidden rounded-xl border">
      <div className="h-full space-y-2 overflow-y-auto p-3">
        <div className="rounded-lg bg-blue-600 p-4 text-white">Layer 01</div>
        <div className="rounded-lg bg-violet-600 p-4 text-white">Layer 02</div>
      </div>
      <ToneProgressiveBlur edge="bottom" height={88} intensity="strong" />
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
      <div className="relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <div className="space-y-1.5">
          <div className="h-6 rounded bg-gradient-to-r from-[#0284c7] to-[#4f46e5]" />
          <div className="h-6 rounded bg-gradient-to-r from-[#7c3aed] to-[#db2777]" />
          <div className="h-6 rounded bg-gradient-to-r from-[#059669] to-[#0f766e]" />
        </div>
        <ToneProgressiveBlur edge="bottom" height={44} intensity="strong" />
      </div>
    ),
  },
  {
    slug: "scroll-header",
    name: "Scroll Header",
    nameZh: "滚动吸顶玻璃栏",
    exportName: "ToneScrollHeader",
    category: "fluid",
    registryItem: "glass",
    keywords: ["sticky", "navbar", "scroll", "blur", "吸顶栏"],
    wideStage: true,
    code: `import { ToneScrollHeader } from "@/components/tone/glass";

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
        <GlassBackdropArtwork scene="park" className="h-full w-full" />
        <div className="absolute inset-x-0 top-0 border-b border-white/30 bg-white/60 px-2.5 py-1.5 text-[10px] font-semibold text-[#09090b] backdrop-blur-md">
          Tone Studio
        </div>
      </div>
    ),
  },
  {
    slug: "fluid-tray",
    name: "Fluid Tray",
    nameZh: "流体多级托盘",
    exportName: "ToneFluidTray",
    category: "fluid",
    registryItem: "fluid",
    keywords: ["family", "morph", "sheet", "drawer", "spring", "流体托盘"],
    wideStage: true,
    code: `import { ToneFluidTray } from "@/components/tone/fluid";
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
        <GlassBackdropArtwork scene="prism" className="absolute inset-0 h-full w-full" />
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
    category: "fluid",
    registryItem: "fluid",
    keywords: ["island", "status", "live", "capsule", "灵动岛", "状态胶囊"],
    wideStage: true,
    code: `import { ToneDynamicPill } from "@/components/tone/fluid";

export function Example() {
  return (
    <ToneDynamicPill
      position="inline"
      status="loading"
      label="Deploying 86 items..."
      detail="24 ms"
      expandedContent={<div className="text-xs">312 edge PoPs synced</div>}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"idle" | "loading" | "success" | "error"',
        descriptionZh: "胶囊前导图标与微声学反馈状态。",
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
        <GlassBackdropArtwork scene="horizon" className="absolute inset-0 h-full w-full" />
        <div className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[#09090b]/85 px-3 py-1.5 text-[10px] font-medium text-white shadow-sm backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
          <span>Synced · 24ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "selection-toolbar",
    name: "Selection Toolbar",
    nameZh: "划词悬浮工具栏",
    exportName: "ToneSelectionToolbar",
    category: "fluid",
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
      <div className="flex flex-col items-center gap-1.5">
        <ToneGlass
          frost={18}
          rounded="pill"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[9px] font-medium"
        >
          <span>Copy</span>
          <span>·</span>
          <span>AI</span>
        </ToneGlass>
        <span className="rounded bg-[var(--tone-accent-soft)] px-2 py-0.5 text-[10px] font-medium text-[var(--tone-accent-ink)]">
          Snell refraction
        </span>
      </div>
    ),
  },
  {
    slug: "transition-panel",
    name: "Transition Panel",
    nameZh: "动效切换容器",
    exportName: "ToneTransitionPanel",
    category: "fluid",
    registryItem: "transition-panel",
    keywords: ["motion", "animate", "swap", "panel", "过渡面板"],
    code: `import { ToneTransitionPanel } from "@/components/ui/transition-panel";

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
      <div className="flex items-center gap-1.5">
        <span className="flex h-10 w-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[10px] text-[var(--tone-ink-faint)] opacity-55">
          01
        </span>
        <span className="flex h-12 w-16 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] font-mono text-xs font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
          02
        </span>
        <span className="flex h-10 w-10 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[10px] text-[var(--tone-ink-faint)] opacity-55">
          03
        </span>
      </div>
    ),
  },
  {
    slug: "animated-list",
    name: "Animated List",
    nameZh: "动效列表",
    exportName: "ToneAnimatedList",
    category: "fluid",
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
      <div className="w-40 space-y-1 font-mono text-[10px]">
        <div className="flex justify-between rounded border border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] px-2 py-1 text-[var(--tone-ink)]">
          <span>glass.tsx</span>
          <span className="text-[var(--tone-accent-ink)]">+</span>
        </div>
        <div className="flex justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1 text-[var(--tone-ink-muted)]">
          <span>tabs.tsx</span>
          <span>×</span>
        </div>
      </div>
    ),
  },

  // ── Mobile & Desktop (7) ──
  {
    slug: "mobile-header",
    name: "Mobile Header",
    nameZh: "移动端导航栏",
    exportName: "ToneMobileHeader",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["ios", "navbar", "back", "topbar", "移动端顶栏"],
    code: `import { ToneMobileHeader } from "@/components/tone/mobile";
import { ToneButton } from "@/components/ui/button";

export function Example() {
  return (
    <ToneMobileHeader
      title="Gallery"
      subtitle="24 items"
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
        name: "right",
        type: "React.ReactNode",
        descriptionZh: "右侧操作按钮槽位。",
        descriptionEn: "Trailing action slot.",
      },
    ],
    renderDemo: (locale) => <MobileHeaderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="relative h-24 w-48 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
        <GlassBackdropArtwork scene="horizon" className="h-full w-full" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/30 bg-white/65 px-2.5 py-1.5 text-[10px] text-[#09090b] backdrop-blur-md">
          <span>‹</span>
          <span className="font-semibold">Gallery</span>
          <span>Done</span>
        </div>
      </div>
    ),
  },
  {
    slug: "bottom-tab-bar",
    name: "Bottom Tab Bar",
    nameZh: "底部标签栏",
    exportName: "ToneBottomTabBar",
    category: "mobile",
    registryItem: "mobile",
    keywords: ["tabbar", "mobile", "ios", "navigation", "底部导航"],
    code: `import { ToneBottomTabBar } from "@/components/tone/mobile";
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
        <GlassBackdropArtwork scene="park" className="absolute inset-0 h-full w-full" />
        <ToneGlass
          frost={18}
          tone="light"
          rounded="pill"
          className="relative z-10 flex w-40 items-center justify-around px-2 py-1.5"
        >
          <Home className="h-3.5 w-3.5" />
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
    category: "mobile",
    registryItem: "mobile",
    keywords: ["dock", "ios26", "glass", "floating", "search", "悬浮坞"],
    wideStage: true,
    code: `import { ToneFloatingDock } from "@/components/tone/mobile";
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
        { id: "alerts", label: "Alerts", icon: <Bell className="h-4 w-4" />, badge: 2 },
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
        <GlassBackdropArtwork scene="prism" className="absolute inset-0 h-full w-full" />
        <ToneGlass
          frost={18}
          tone="dark"
          rounded="pill"
          className="relative z-10 inline-flex items-center gap-2.5 px-3.5 py-1.5"
        >
          <Home className="h-3.5 w-3.5" />
          <Compass className="h-3.5 w-3.5 opacity-70" />
          <span className="h-3 w-px bg-white/25" />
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
    category: "mobile",
    registryItem: "mobile",
    keywords: ["ios", "sheet", "menu", "mobile", "底部菜单"],
    code: `import { ToneActionSheet } from "@/components/tone/mobile";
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
      <div className="w-40 space-y-1 text-center text-[10px]">
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          <div className="py-1 text-[var(--tone-ink)]">Copy link</div>
          <div className="py-1 text-[var(--tone-danger)]">Delete</div>
        </div>
        <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] py-1 font-medium text-[var(--tone-ink-muted)]">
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
    category: "mobile",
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
      <div className="flex h-11 w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[10px]">
        <div className="flex flex-1 items-center bg-[var(--tone-bg-surface)] px-2.5 font-medium text-[var(--tone-ink)]">
          Release v2.0
        </div>
        <div className="flex items-center bg-[var(--tone-accent)] px-2 text-white">Arc</div>
        <div className="flex items-center bg-[var(--tone-danger)] px-2 text-white">Del</div>
      </div>
    ),
  },
  {
    slug: "pull-refresh",
    name: "Pull Refresh",
    nameZh: "下拉刷新",
    exportName: "TonePullRefresh",
    category: "mobile",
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
      <div className="flex w-40 flex-col items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-[10px]">
        <RefreshCw className="h-3.5 w-3.5 text-[var(--tone-accent)]" />
        <span className="font-medium text-[var(--tone-ink)]">Release to sync</span>
      </div>
    ),
  },
  {
    slug: "desktop-titlebar",
    name: "Desktop Titlebar",
    nameZh: "桌面端标题栏",
    exportName: "ToneDesktopTitlebar",
    category: "mobile",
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
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <div className="flex h-7 items-center justify-between border-b border-[var(--tone-border-subtle)] px-2">
          <div className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]" />
          </div>
          <span className="rounded bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[8px] text-[var(--tone-ink-muted)]">
            Tone Studio · ⌘P
          </span>
        </div>
        <div className="px-2.5 py-2 font-mono text-[9px] text-[var(--tone-ink-muted)]">
          glass.tsx · 1.52 nD
        </div>
      </div>
    ),
  },
];
