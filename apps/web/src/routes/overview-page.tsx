import {
  ToneLiquidActionButton,
  ToneLiquidSurface,
  ToneSlideToConfirm,
  toneSweepPage,
} from "@registry/systems/brands/tone/modules/glass-liquid";
import {
  ToneButton,
  ToneDialog,
  ToneDialogAction,
  ToneInput,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CloudSun,
  Copy,
  Moon,
  Navigation,
  Pause,
  Play,
  Sun,
} from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import {
  formatShadcnAddCommand,
  usePackageManagerPreference,
} from "@/components/docs/install-command";
import {
  OpticalGridBackdrop,
  SlidingColorPillsBackdrop,
} from "@/components/docs/optical-stage-backdrops";
import { SHOWCASE_SCENES } from "@/components/showcase-stage";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const BASE_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/base.json";

export function OverviewPage() {
  const { locale, mode } = useGallery();
  const router = useRouter();
  const isZh = locale === "zh";
  const [pm] = usePackageManagerPreference("pnpm");
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const heroFocalRef = React.useRef<{ x: number; y: number } | null>(null);

  // Stage A: Clear Refraction Button
  const [playing, setPlaying] = React.useState(false);

  // Stage B: Frosted Radial Card (animated sliding solid color pills backdrop)
  const cardStageRef = React.useRef<HTMLDivElement | null>(null);

  // Stage C: Magnifying Lens Controls
  const [brightness, setBrightness] = React.useState(62);
  const [notifyOn, setNotifyOn] = React.useState(true);
  const [rangeTab, setRangeTab] = React.useState<"day" | "week" | "month" | "year">("week");

  // Stage D: Sculptural Dialog
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [boardName, setBoardName] = React.useState(isZh ? "春季发布" : "Spring launch");
  const [draftName, setDraftName] = React.useState(boardName);

  const componentCount = COMPONENT_CATALOG.length;
  const installCommand = formatShadcnAddCommand(BASE_REGISTRY_URL, pm);

  React.useEffect(() => {
    document.title = isZh
      ? "Tone UI — 折弯页面的液态玻璃 React 组件系统"
      : "Tone UI — Physical WebGL2 Liquid Glass for React";
  }, [isZh]);

  const handleCopyInstall = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopiedCmd(true);
      window.setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  }, [installCommand]);

  const handleHeroExplore = React.useCallback(async () => {
    const target = getLocalizedComponentsRoute(locale);
    toneSweepPage(
      async () => {
        await router.navigate({ to: target });
      },
      {
        look: "wave",
        from: "center",
        point: heroFocalRef.current ?? undefined,
        direction: mode === "dark" ? "toDark" : "toLight",
      }
    );
  }, [locale, mode, router]);

  const nativeBridges = [
    {
      label: "SwiftUI · iOS 26",
      href: "/r/tone/native/ToneTokens.swift",
    },
    {
      label: "Compose · Android",
      href: "/r/tone/native/ToneTheme.kt",
    },
    {
      label: isZh ? "微信小程序 · WXSS" : "WeChat · WXSS",
      href: "/r/tone/native/tone.wxss",
    },
  ] as const;

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* =====================================================================
       * Section 1: Museum-Grade Sculptural Hero (Zero Fog, Zero Dashboard Clutter)
       * ===================================================================== */}
      <section className="flex min-h-[max(560px,calc(100svh-56px))] flex-col items-center justify-center py-12 text-center sm:py-16">
        <h1 className="text-[clamp(2.35rem,5.2vw,4.75rem)] leading-[1.04] font-bold tracking-[-0.045em] text-balance text-[var(--tone-ink)] lg:whitespace-nowrap">
          {isZh ? "折弯页面的液态玻璃。" : "Glass that bends the page."}
        </h1>

        <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-[var(--tone-ink-muted)] sm:text-[17px]">
          {isZh
            ? "基于 WebGL2 与 Base UI 的物理光学 React 组件系统。"
            : "Physical WebGL2 Liquid Glass components for React & Base UI."}
        </p>

        {/* Sculptural Hero Centerpiece: Oversized Physical WebGL2 Slide-to-Explore */}
        <div className="mt-10 flex w-full justify-center sm:mt-12">
          <ToneSlideToConfirm
            size="hero"
            fill={false}
            sweep
            label={isZh ? "滑动探索组件" : "Slide to explore"}
            pendingLabel={isZh ? "正在进入…" : "Opening…"}
            successLabel={isZh ? "已就绪" : "Ready"}
            onSweep={(point) => {
              heroFocalRef.current = point;
            }}
            onConfirm={handleHeroExplore}
          />
        </div>

        {/* Quiet Single-Line Install Command + Subtle Directory Links */}
        <div className="mt-10 flex w-full max-w-full min-w-0 flex-col items-center gap-4 sm:mt-12">
          <button
            type="button"
            onClick={handleCopyInstall}
            aria-label={isZh ? "复制安装命令" : "Copy install command"}
            className="tone-focus group inline-flex max-w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-full border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] px-4 py-2 text-xs text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="min-w-0 flex-1 truncate text-[11.5px]"
            >
              {installCommand}
            </code>
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--tone-ink-muted)] transition-colors group-hover:text-[var(--tone-ink)]">
              {copiedCmd ? (
                <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </span>
          </button>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-[var(--tone-ink-muted)]">
            <Link
              to={getLocalizedComponentsRoute(locale)}
              className="tone-focus inline-flex items-center gap-1 font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span>
                {isZh ? `浏览 ${componentCount} 个组件` : `Browse ${componentCount} components`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
              ·
            </span>
            <Link
              to={getLocalizedShowcasesRoute(locale)}
              className="tone-focus inline-flex items-center gap-1 font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span>
                {isZh
                  ? `查看 ${SHOWCASE_SCENES.length} 个示例`
                  : `Explore ${SHOWCASE_SCENES.length} examples`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * Section 2: 4 Live Interactive WebGL2 Optical Proof Stages
       * ===================================================================== */}
      <section aria-label={isZh ? "物理光学演示" : "WebGL2 Optical Proofs"} className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-[var(--tone-rail,var(--tone-border))] pt-8">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--tone-ink)] sm:text-xl">
              {isZh ? "真实物理光学，而非毛玻璃滤镜" : "Real physical optics, not frosted haze"}
            </h2>
            <p className="text-xs text-[var(--tone-ink-muted)]">
              {isZh
                ? "单例 WebGL2 引擎，静止 0-rAF 零开销；每一块玻璃都实时折弯其背后画面。"
                : "Singleton WebGL2 engine with Idle 0-rAF; every glass control physically bends what lies behind it."}
            </p>
          </div>
          <Link
            to={getLocalizedFoundationsRoute(locale)}
            className="tone-focus inline-flex items-center gap-1 text-xs font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "打开光学实验室" : "Open Optical Lab"}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Stage A: Clear 0-Blur Refraction Over Crisp 40px Optical Grid */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                  {isZh ? "清晰折射按钮" : "Clear Refraction"}
                </h3>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "0 模糊透明玻璃斜角，直弯背后 40px 发丝网格"
                    : "0-blur optical bevel bending crisp 40px hairline lines"}
                </p>
              </div>
              <Link
                to={getLocalizedComponentsRoute(locale)}
                className="font-mono text-[11px] text-[var(--tone-ink-faint)] transition-colors hover:text-[var(--tone-ink)]"
              >
                preset="clear"
              </Link>
            </div>
            <div className="px-2 pb-2">
              <div
                data-tone-liquid-stage=""
                className="tone-stage tone-stage-canvas relative flex h-[280px] w-full flex-col items-center justify-center gap-4 overflow-hidden rounded-[16px] p-6"
              >
                <OpticalGridBackdrop />
                <div className="relative z-10 flex flex-wrap items-center justify-center gap-3.5">
                  <ToneButton
                    variant="glass"
                    size="lg"
                    onClick={() => setPlaying((prev) => !prev)}
                    className="rounded-full px-7 text-[15px] font-medium"
                  >
                    {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    <span>{playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
                  </ToneButton>

                  <ToneLiquidActionButton
                    material="clear"
                    pendingLabel={isZh ? "同步中…" : "Syncing…"}
                    successLabel={isZh ? "已完成" : "Done"}
                    onAction={() => new Promise((r) => window.setTimeout(r, 700))}
                  >
                    {isZh ? "按住拉拽" : "Hold & Pull"}
                  </ToneLiquidActionButton>
                </div>
              </div>
            </div>
          </div>

          {/* Stage B: Frosted Radial Glass Cards Pulling Sliding Solid Color Pills */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                  {isZh ? "径向磨砂玻璃卡" : "Frosted Radial Card"}
                </h3>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "3px 低模糊保持通透，28px 圆角边缘将色块向心折弯"
                    : "3px frost keeps type legible while the 28px radial rim pulls color inward"}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                preset="card"
              </span>
            </div>
            <div className="px-2 pb-2">
              <div
                ref={cardStageRef}
                data-tone-liquid-stage=""
                className="tone-stage tone-stage-canvas relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-[16px] p-4 sm:p-6"
              >
                <SlidingColorPillsBackdrop />

                <div className="relative z-10 flex w-full max-w-[416px] items-stretch justify-center gap-3">
                  {/* Weather Frosted Radial Glass Card */}
                  <ToneLiquidSurface
                    backdropRef={cardStageRef}
                    preset="card"
                    live
                    className="flex w-[138px] shrink-0 flex-col justify-between rounded-[28px] p-4 text-left sm:w-[148px]"
                  >
                    <div>
                      <div className="flex items-center gap-1 text-xs font-semibold text-[var(--tone-ink)]">
                        <span>{isZh ? "上海" : "Tokyo"}</span>
                        <Navigation className="h-2.5 w-2.5 fill-current opacity-80" />
                      </div>
                      <div className="tone-tabular mt-0.5 text-[42px] leading-none font-light tracking-[-0.04em] text-[var(--tone-ink)]">
                        22°
                      </div>
                    </div>
                    <div className="mt-5 space-y-0.5">
                      <CloudSun className="h-4 w-4 text-[var(--tone-ink)]" />
                      <div className="text-xs font-medium text-[var(--tone-ink)]">
                        {isZh ? "晴朗" : "Clear"}
                      </div>
                      <div className="tone-tabular text-[11px] text-[var(--tone-ink-muted)]">
                        H:24° L:16°
                      </div>
                    </div>
                  </ToneLiquidSurface>

                  {/* Schedule Frosted Radial Glass Card */}
                  <ToneLiquidSurface
                    backdropRef={cardStageRef}
                    preset="card"
                    live
                    className="flex min-w-0 flex-1 flex-col justify-between rounded-[28px] p-4 text-left"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                        {isZh ? "星期一" : "Monday"}
                      </span>
                      <span className="tone-tabular text-2xl leading-none font-semibold tracking-tight text-[var(--tone-ink)]">
                        7
                      </span>
                    </div>
                    <div className="mt-4 space-y-2.5">
                      <div className="border-l-2 border-[#0a84ff] pl-2.5">
                        <div className="truncate text-xs font-semibold text-[var(--tone-ink)]">
                          {isZh ? "WebGL2 光学内核" : "WebGL2 Optics"}
                        </div>
                        <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                          Idle 0-rAF · 60fps
                        </div>
                      </div>
                      <div className="border-l-2 border-[#ff6b3d] pl-2.5">
                        <div className="truncate text-xs font-semibold text-[var(--tone-ink)]">
                          {isZh ? "Base UI 179 组件" : "179 Base UI Atoms"}
                        </div>
                        <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                          shadcn v3 · MIT
                        </div>
                      </div>
                    </div>
                  </ToneLiquidSurface>
                </div>
              </div>
            </div>
          </div>

          {/* Stage C: Magnifying Lens Controls on Quiet Neutral Stage */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                  {isZh ? "晶体放大交互控件" : "Magnifying Lens Controls"}
                </h3>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "静止纯白胶囊，按住拖拽即膨胀为 0 模糊放大水滴透镜"
                    : "Crisp white pills at rest that swell into 0-frost magnifying lenses while held"}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                frost 1 → 0
              </span>
            </div>
            <div className="px-2 pb-2">
              <div
                data-tone-liquid-stage=""
                className="tone-stage tone-stage-canvas relative flex h-[280px] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-[16px] px-6 py-5"
              >
                {/* Brightness Slider */}
                <div className="w-full max-w-[320px] space-y-2">
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="font-medium text-[var(--tone-ink)]">
                      {isZh ? "亮度" : "Brightness"}
                    </span>
                    <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-muted)]">
                      {brightness}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Moon className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                    <div className="min-w-0 flex-1">
                      <ToneSlider
                        value={brightness}
                        onValueChange={setBrightness}
                        min={0}
                        max={100}
                        showValue={false}
                        showDragTooltip={false}
                        aria-label={isZh ? "亮度" : "Brightness"}
                      />
                    </div>
                    <Sun className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                  </div>
                </div>

                {/* Switch + Segmented Control */}
                <div className="flex w-full max-w-[340px] flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <ToneSwitch
                      checked={notifyOn}
                      onCheckedChange={setNotifyOn}
                      aria-label={isZh ? "系统通知" : "Notifications"}
                    />
                    <span className="text-xs font-medium text-[var(--tone-ink)]">
                      {isZh ? "通知" : "Alerts"}
                    </span>
                  </div>

                  <ToneSegmentedControl
                    rounded="pill"
                    size="sm"
                    value={rangeTab}
                    onChange={setRangeTab}
                    ariaLabel={isZh ? "周期切换" : "Range switcher"}
                    options={[
                      { value: "day", label: isZh ? "日" : "Day" },
                      { value: "week", label: isZh ? "周" : "Week" },
                      { value: "month", label: isZh ? "月" : "Month" },
                      { value: "year", label: isZh ? "年" : "Year" },
                    ]}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stage D: Sculptural 38px WebGL2 Dialog Bending Dimmed Backdrop Text */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]">
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <div>
                <h3 className="text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                  {isZh ? "雕塑感浮层弹窗" : "Sculptural Dialog"}
                </h3>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "38px 同心圆角 WebGL2 浮层，边缘折弯背后页面文字"
                    : "38px concentric WebGL2 modal refracting dimmed page typography along its rim"}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
                preset="dialog"
              </span>
            </div>
            <div className="px-2 pb-2">
              <div
                data-tone-liquid-stage=""
                className="tone-stage tone-stage-canvas relative flex h-[280px] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-[16px] p-6"
              >
                <OpticalGridBackdrop />
                <div className="relative z-10 flex flex-col items-center gap-3">
                  <ToneButton
                    variant="glass"
                    size="lg"
                    className="rounded-full px-6 text-[15px] font-medium"
                    onClick={() => {
                      setDraftName(boardName);
                      setDialogOpen(true);
                    }}
                  >
                    <span>{boardName}</span>
                  </ToneButton>
                  <span className="text-[11px] text-[var(--tone-ink-muted)]">
                    {isZh ? "点击唤起 38px WebGL2 浮层" : "Click to open 38px WebGL2 dialog"}
                  </span>
                </div>

                <ToneDialog
                  open={dialogOpen}
                  onClose={() => setDialogOpen(false)}
                  title={isZh ? "重命名画板" : "Rename Board"}
                  description={
                    isZh
                      ? "团队里的每个人都会看到新的画板名称。"
                      : "Everyone on the team will see the new name."
                  }
                  footer={
                    <div className="grid w-full grid-cols-2 gap-2.5">
                      <ToneDialogAction
                        tone="default"
                        className="w-full"
                        onClick={() => setDialogOpen(false)}
                      >
                        {isZh ? "取消" : "Cancel"}
                      </ToneDialogAction>
                      <ToneDialogAction
                        tone="primary"
                        className="w-full"
                        onClick={() => {
                          if (draftName.trim()) setBoardName(draftName.trim());
                          setDialogOpen(false);
                        }}
                      >
                        {isZh ? "保存" : "Save"}
                      </ToneDialogAction>
                    </div>
                  }
                >
                  <ToneInput
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="rounded-full"
                  />
                </ToneDialog>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
       * Section 3: Clean Architectural Directory Strip
       * ===================================================================== */}
      <section aria-label={isZh ? "系统目录" : "Directory"}>
        <div className="grid grid-cols-1 divide-y divide-[var(--tone-rail,var(--tone-border))] overflow-hidden rounded-[20px] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
          <Link
            to={getLocalizedFoundationsRoute(locale)}
            className="tone-focus group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--tone-bg-subtle)]/65"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  {isZh ? "样式与光学" : "Styles & Optics"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "WebGL2 物理实验室、构屏准则与中性建筑色阶。"
                  : "WebGL2 optical lab, screen rules & monochrome studio tokens."}
              </p>
            </div>
            <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">
              WebGL2 · Idle 0-rAF
            </span>
          </Link>

          <Link
            to={getLocalizedComponentsRoute(locale)}
            className="tone-focus group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--tone-bg-subtle)]/65"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  {isZh ? "组件目录" : "Components"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "无障碍 Base UI 原子控件、AI 套件与业务区块。"
                  : "Accessible Base UI primitives, AI studio kits & drop-in blocks."}
              </p>
            </div>
            <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-faint)]">
              {componentCount} {isZh ? "个组件 · L0–L4" : "components · L0–L4"}
            </span>
          </Link>

          <Link
            to={getLocalizedShowcasesRoute(locale)}
            className="tone-focus group flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-[var(--tone-bg-subtle)]/65"
          >
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--tone-ink)]">
                  {isZh ? "完整示例" : "Examples"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]" />
              </div>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "桌面工作台、移动双机与空间智控的实景验证。"
                  : "Desktop workspaces, dual-device mobile & spatial control apps."}
              </p>
            </div>
            <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-faint)]">
              {SHOWCASE_SCENES.length} {isZh ? "个场景" : "live scenes"}
            </span>
          </Link>

          <div className="flex flex-col justify-between gap-4 p-5">
            <div className="space-y-1">
              <span className="text-sm font-semibold text-[var(--tone-ink)]">
                {isZh ? "原生桥接" : "Native Bridges"}
              </span>
              <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">
                {isZh
                  ? "单源 Token 同步导出 iOS 26 / Android / 小程序。"
                  : "Single-source tokens exported for iOS 26, Android & MiniProgram."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
              {nativeBridges.map((bridge) => (
                <a
                  key={bridge.href}
                  href={bridge.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus text-[var(--tone-ink-secondary)] underline-offset-4 transition-colors hover:text-[var(--tone-ink)] hover:underline"
                >
                  {bridge.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
