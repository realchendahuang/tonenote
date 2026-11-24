import {
  Aperture,
  Compass,
  Eye,
  Headphones,
  Layers,
  Maximize2,
  Sliders,
  Sparkles,
  Sun,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  VsnBadge,
  VsnButton,
  VsnGazeCard,
  VsnGlassWindow,
  VsnIcon,
  VsnOrnamentBar,
  VsnPrismMark,
  type VsnLocale,
  type VsnOrnamentItem,
} from "../primitives";

interface SpatialModule {
  id: string;
  plane: string;
  distance: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tone: "accent" | "jade" | "amber";
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  metricLabel: { zh: string; en: string };
  metricValue: string;
}

const SPATIAL_MODULES: SpatialModule[] = [
  {
    id: "pavilion",
    plane: "Z1 · 1.85 m",
    distance: "1.85 m",
    icon: Layers,
    tone: "accent",
    title: { zh: "建筑光照立体模型", en: "Architectural Daylight Volume" },
    summary: {
      zh: "以 24px 中性磨砂视窗悬停检视采光剖面，保留真实空间透视与柔和阴影。",
      en: "Inspect architectural daylight sections inside a neutral 24px frosted plane with gentle ambient shadows.",
    },
    metricLabel: { zh: "折射模糊", en: "Frost Blur" },
    metricValue: "24 px",
  },
  {
    id: "acoustics",
    plane: "Z2 · 1.40 m",
    distance: "1.40 m",
    icon: Headphones,
    tone: "jade",
    title: { zh: "穹顶空间声学混音", en: "Spatial Dome Acoustics" },
    summary: {
      zh: "实时追踪视线朝向调整双耳声场指向，底部独立胶囊栏控制环绕声道。",
      en: "Locks binaural room acoustics to gaze orientation while keeping transport controls in a detached bottom pill.",
    },
    metricLabel: { zh: "声场延迟", en: "Audio Lock" },
    metricValue: "2.4 ms",
  },
  {
    id: "cinema",
    plane: "Z2 · 2.30 m",
    distance: "2.30 m",
    icon: Maximize2,
    tone: "amber",
    title: { zh: "静谧全景放映厅", en: "Serene Panoramic Screening" },
    summary: {
      zh: "一键调节空间沉浸调光环，主画面周围自动呈现 1px 顶部镜面玻璃棱边。",
      en: "Dial room immersion smoothly while crisp 1px top-left specular rims anchor floating controls.",
    },
    metricLabel: { zh: "刷新率", en: "Optical Sync" },
    metricValue: "90 Hz",
  },
];

export default function SpatialVisionGlassLanding({ locale = "zh" }: { locale?: VsnLocale }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState("home");
  const [selectedModule, setSelectedModule] = React.useState<string>("pavilion");
  const [immersion, setImmersion] = React.useState<30 | 65 | 100>(65);
  const [recentered, setRecentered] = React.useState(false);

  const activeSpec =
    SPATIAL_MODULES.find((item) => item.id === selectedModule) ?? SPATIAL_MODULES[0];

  const ornamentItems: VsnOrnamentItem[] = [
    { id: "home", label: isZh ? "空间主页" : "Space", icon: Compass },
    { id: "volumes", label: isZh ? "立体视窗" : "Volumes", icon: Layers, badge: "3" },
    { id: "sound", label: isZh ? "声景" : "Sound", icon: Volume2 },
    { id: "optics", label: isZh ? "调光" : "Optics", icon: Sliders },
  ];

  const immersionLabel =
    immersion === 30
      ? isZh
        ? "透视白昼 · 30%"
        : "Passthrough · 30%"
      : immersion === 65
        ? isZh
          ? "半沉浸磨砂 · 65%"
          : "Studio Dusk · 65%"
        : isZh
          ? "全沉浸黑曜 · 100%"
          : "Full Immersion · 100%";

  return (
    <div className="vsn-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-[1140px] space-y-6">
        {/* Top Floating Spatial Telemetry Pill Row */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="vsn-ornament-bar inline-flex items-center gap-2.5 px-3.5 py-2">
            <VsnPrismMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="vsn-display text-sm font-semibold text-[var(--vsn-ink)]">
                {isZh ? "穹境空间工作室" : "Lumina Spatial Studio"}
              </div>
              <div className="vsn-mono text-[10px] tracking-[0.08em] text-[var(--vsn-ink-muted)]">
                LUMINA OS · SPATIAL GLASS
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VsnBadge tone="jade">
              <span className="vsn-gaze-breath h-1.5 w-1.5 rounded-full bg-[var(--vsn-jade)]" />
              {isZh ? "视线追踪就绪" : "GAZE READY"}
            </VsnBadge>
            <VsnBadge tone="neutral">{immersionLabel}</VsnBadge>
          </div>
        </header>

        {/* Primary Floating Frosted Spatial Glass Window */}
        <VsnGlassWindow
          showGrabber
          grabberLabel={isZh ? "拖拽定位空间窗口" : "Reposition spatial window"}
          className="p-5 sm:p-8"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Hero Column */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <VsnBadge tone="accent">Z1 · 24PX FROST</VsnBadge>
                <VsnBadge tone="neutral">
                  {isZh ? "1px 左上角镜面棱边" : "1PX SPECULAR RIM"}
                </VsnBadge>
              </div>

              <h1 className="vsn-display text-3xl leading-[1.12] font-semibold text-[var(--vsn-ink)] sm:text-4xl">
                {isZh
                  ? "悬浮于自然光景中的中性磨砂玻璃空间。"
                  : "Neutral frosted glass windows suspended in calm ambient light."}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--vsn-ink-sub)] sm:text-base">
                {isZh
                  ? "穹境摒弃高饱和霓虹极光与沉重桌面边框，以三阶光学磨砂平面、1px 左上镜面高光与柔和凝视微光建立清晰的立体层级，让内容在空间中轻盈呼吸。"
                  : "Free of neon aurora clutter or heavy desktop chrome, Lumina layers neutral 24px frosted planes, crisp top-left specular edges, and serene gaze-focus highlights so spatial content breathes effortlessly."}
              </p>

              {/* Ambient Immersion Dimmer Dial */}
              <div className="vsn-glass-recessed flex flex-wrap items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-2.5">
                  <VsnIcon icon={Sun} size="sm" className="text-[var(--vsn-accent-text)]" />
                  <div>
                    <div className="text-xs font-semibold text-[var(--vsn-ink)]">
                      {isZh ? "空间环境沉浸度" : "Ambient Immersion Dial"}
                    </div>
                    <div className="vsn-mono text-[11px] text-[var(--vsn-ink-muted)]">
                      {immersionLabel}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {([30, 65, 100] as const).map((pct) => (
                    <VsnButton
                      key={pct}
                      size="sm"
                      variant={immersion === pct ? "neutral" : "glass"}
                      onClick={() => setImmersion(pct)}
                    >
                      {pct}%
                    </VsnButton>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <VsnButton
                  variant="neutral"
                  onClick={() => {
                    setRecentered(true);
                    window.setTimeout(() => setRecentered(false), 1800);
                  }}
                >
                  <VsnIcon icon={Aperture} size="sm" />
                  {recentered
                    ? isZh
                      ? "视场已归中（1.85m）"
                      : "Viewport Recentered (1.85m)"
                    : isZh
                      ? "校准当前空间视窗"
                      : "Recenter Spatial Stage"}
                </VsnButton>
                <VsnButton
                  variant="glass"
                  onClick={() =>
                    setSelectedModule(
                      selectedModule === "pavilion"
                        ? "acoustics"
                        : selectedModule === "acoustics"
                          ? "cinema"
                          : "pavilion"
                    )
                  }
                >
                  <VsnIcon icon={Eye} size="sm" />
                  {isZh ? "切换凝视焦点" : "Cycle Gaze Target"}
                </VsnButton>
              </div>
            </div>

            {/* Right Elevated Live Gaze Inspector Platter */}
            <div className="min-w-0 lg:col-span-5">
              <div className="vsn-glass-platter flex h-full flex-col justify-between gap-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="vsn-mono text-[11px] font-semibold text-[var(--vsn-accent-text)]">
                    {isZh ? "当前凝视聚焦平面" : "ACTIVE GAZE FOCUS"}
                  </span>
                  <VsnBadge tone={activeSpec.tone}>{activeSpec.plane}</VsnBadge>
                </div>

                <div className="space-y-2.5">
                  <div className="vsn-glass-recessed inline-flex h-11 w-11 items-center justify-center rounded-2xl text-[var(--vsn-ink)]">
                    <VsnIcon icon={activeSpec.icon} size="lg" />
                  </div>
                  <h2 className="vsn-display text-xl font-semibold text-[var(--vsn-ink)]">
                    {isZh ? activeSpec.title.zh : activeSpec.title.en}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--vsn-ink-sub)]">
                    {isZh ? activeSpec.summary.zh : activeSpec.summary.en}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="vsn-glass-recessed p-3">
                    <div className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                      {isZh ? activeSpec.metricLabel.zh : activeSpec.metricLabel.en}
                    </div>
                    <div className="vsn-mono mt-1 text-base font-semibold text-[var(--vsn-ink)]">
                      {activeSpec.metricValue}
                    </div>
                  </div>
                  <div className="vsn-glass-recessed p-3">
                    <div className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                      {isZh ? "沉浸光比" : "IMMERSION"}
                    </div>
                    <div className="vsn-mono mt-1 text-base font-semibold text-[var(--vsn-ink)]">
                      {immersion}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Nested Gaze-Focus Glass Platter Modules */}
          <div className="mt-6 grid gap-3.5 md:grid-cols-3">
            {SPATIAL_MODULES.map((mod) => {
              const isSelected = mod.id === selectedModule;
              return (
                <VsnGazeCard
                  key={mod.id}
                  active={isSelected}
                  onClick={() => setSelectedModule(mod.id)}
                  className="p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="vsn-glass-recessed inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--vsn-ink)]">
                      <VsnIcon icon={mod.icon} size="sm" />
                    </span>
                    <span className="vsn-mono text-[11px] text-[var(--vsn-ink-muted)]">
                      {mod.distance}
                    </span>
                  </div>
                  <div className="mt-3 text-sm font-semibold text-[var(--vsn-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--vsn-ink-muted)]">
                    {isZh ? mod.summary.zh : mod.summary.en}
                  </p>
                </VsnGazeCard>
              );
            })}
          </div>
        </VsnGlassWindow>

        {/* Detached Floating Bottom Pill Ornament Bar */}
        <div className="space-y-2 pt-1">
          <VsnOrnamentBar
            items={ornamentItems}
            activeId={activeNav}
            onSelect={setActiveNav}
            ariaLabel={isZh ? "空间底部悬浮胶囊导航栏" : "Detached spatial bottom ornament bar"}
          />
          <div className="vsn-mono flex items-center justify-center gap-2 text-[11px] text-[var(--vsn-ink-muted)]">
            <VsnIcon icon={Sparkles} size="xs" className="text-[var(--vsn-accent-text)]" />
            <span>
              {isZh
                ? `底部独立胶囊装饰栏 · 当前激活：${ornamentItems.find((i) => i.id === activeNav)?.label}`
                : `Detached bottom pill ornament · Active view: ${ornamentItems.find((i) => i.id === activeNav)?.label}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
