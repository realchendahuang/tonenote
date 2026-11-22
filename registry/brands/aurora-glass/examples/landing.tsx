import * as React from "react";
import {
  ArrowRight,
  Check,
  Cloud,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import {
  AurButton,
  AurGlassPanel,
  AurLuminousBadge,
  AurMetricMeter,
  AurMoodToolbar,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

const BLUR_PRESETS = [
  { px: 10, zh: "轻霜 10px", en: "Light 10px" },
  { px: 22, zh: "标准 22px", en: "Airy 22px" },
  { px: 30, zh: "深雾 30px", en: "Deep 30px" },
] as const;

export default function AuroraGlassLandingExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("boreal");
  const [blurPx, setBlurPx] = React.useState<number>(22);
  const [activeLayer, setActiveLayer] = React.useState<"spatial" | "memory" | "privacy">("spatial");
  const [sandboxReady, setSandboxReady] = React.useState<boolean>(false);

  const LAYERS = [
    {
      id: "spatial" as const,
      icon: Compass,
      shortZh: "空间推理",
      shortEn: "Spatial Mesh",
      titleZh: "多模态极光空间推理引擎",
      titleEn: "Multimodal Spatial Inference Cloud",
      descZh: "以低延迟分布式节点实时合成语音、视觉与上下文知识流，让复杂工作流保持静谧轻盈。",
      descEn: "Synthesizes voice, vision, and live context across low-latency edge clusters with effortless calm.",
      latency: "18 ms",
      clarity: 96,
    },
    {
      id: "memory" as const,
      icon: Cloud,
      shortZh: "上下文记忆",
      shortEn: "Context Cloud",
      titleZh: "跨端加密语义知识图谱",
      titleEn: "Encrypted Semantic Memory Graph",
      descZh: "自动归档会议洞察、文档批注与研究脉冲，随需在磨砂玻璃浮层中温和呈现相关线索。",
      descEn: "Quietly links notes, research streams, and workspace signals inside translucent frosted panels.",
      latency: "24 ms",
      clarity: 92,
    },
    {
      id: "privacy" as const,
      icon: ShieldCheck,
      shortZh: "零留存保护",
      shortEn: "Zero-Trace",
      titleZh: "端到端私有飞地推理护盾",
      titleEn: "Private Enclave Zero-Retention Shield",
      descZh: "所有模型会话在隔离加密内存运行，响应完成后即时清零，不留存任何训练痕迹。",
      descEn: "Every session executes inside isolated encrypted enclaves and clears immediately upon completion.",
      latency: "14 ms",
      clarity: 99,
    },
  ];

  const currentLayer = LAYERS.find((l) => l.id === activeLayer) ?? LAYERS[0];

  return (
    <AurShell mood={mood} blurPx={blurPx} className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        {/* Top Live Aurora Mood Toolbar */}
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={isZh ? "Lumina Cloud // 极光毛玻璃空间云" : "Lumina Cloud // Aurora Spatial AI"}
        />

        {/* Luminous Spatial Cloud Hero */}
        <AurGlassPanel tier="base" className="p-5 sm:p-7">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Hero Copy + Blur-Depth Switcher */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AurLuminousBadge tone="teal">
                  <Sparkles size={12} strokeWidth={1.5} />
                  <span>{isZh ? "极光透景云 4.0" : "SPATIAL CLOUD 4.0"}</span>
                </AurLuminousBadge>
                <AurLuminousBadge tone="indigo">
                  <span>{`BLUR ${blurPx}PX · 1PX RIM`}</span>
                </AurLuminousBadge>
              </div>

              <h1 className="aur-font-display text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-[var(--aur-ink)] sm:text-4xl">
                {isZh
                  ? "柔焦极光之上的静谧空间智能云。"
                  : "Spatial Intelligence, Calmly Illuminated."}
              </h1>

              <p className="max-w-[58ch] text-xs leading-relaxed text-[var(--aur-ink-secondary)] sm:text-sm">
                {isZh
                  ? "将 64px 慢漂柔焦极光光带安放于 22px 轻盈磨砂面板之后，搭配 1px 顶部微光高光棱边，让 AI 工作空间在夜幕极光与亮色浅霜模式下都如雾中晨光般清透。"
                  : "Slow-drifting 64px ambient aurora ribbons glide softly beneath ultra-airy 22px frosted glass panels edged with a delicate 1px top rim, bringing calm legibility to AI workflows."}
              </p>

              {/* Live Blur-Depth Control */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--aur-ink-muted)]">
                  <Layers size={14} strokeWidth={1.5} />
                  <span>{isZh ? "磨砂景深:" : "Blur Depth:"}</span>
                </span>
                {BLUR_PRESETS.map((preset) => (
                  <AurButton
                    key={preset.px}
                    size="sm"
                    variant={blurPx === preset.px ? "aurora" : "glass"}
                    onClick={() => setBlurPx(preset.px)}
                  >
                    <span>{isZh ? preset.zh : preset.en}</span>
                  </AurButton>
                ))}
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <AurButton
                  size="lg"
                  variant="aurora"
                  onClick={() => setSandboxReady(true)}
                >
                  {sandboxReady ? (
                    <Check size={15} strokeWidth={1.5} />
                  ) : (
                    <Sparkles size={15} strokeWidth={1.5} />
                  )}
                  <span>
                    {sandboxReady
                      ? isZh
                        ? "极光云空间已就绪"
                        : "Spatial Workspace Ready"
                      : isZh
                        ? "启动极光空间云"
                        : "Launch Spatial Cloud"}
                  </span>
                </AurButton>
                <AurButton
                  size="lg"
                  variant="glass"
                  onClick={() =>
                    setMood((m) => (m === "boreal" ? "cosmic" : m === "cosmic" ? "dawn" : "boreal"))
                  }
                >
                  <Wind size={15} strokeWidth={1.5} />
                  <span>{isZh ? "轮换极光心境" : "Cycle Aurora Mood"}</span>
                </AurButton>
              </div>
            </div>

            {/* Right Floating Frosted Spatial Stack */}
            <div className="min-w-0 lg:col-span-5">
              <AurGlassPanel tier="elevated" className="space-y-4 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="aur-font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--aur-teal-ink)]">
                    {isZh ? "实时空间玻璃层预览" : "LIVE SPATIAL LAYER PREVIEW"}
                  </span>
                  <span className="aur-font-mono rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--aur-ink)]">
                    {currentLayer.latency}
                  </span>
                </div>

                {/* Layer Selector Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {LAYERS.map((l) => (
                    <AurButton
                      key={l.id}
                      size="sm"
                      variant={activeLayer === l.id ? "aurora" : "glass"}
                      onClick={() => setActiveLayer(l.id)}
                    >
                      <l.icon size={13} strokeWidth={1.5} />
                      <span>{isZh ? l.shortZh : l.shortEn}</span>
                    </AurButton>
                  ))}
                </div>

                {/* Inner Frosted Preview Panel */}
                <AurGlassPanel tier="subtle" className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                        {isZh ? currentLayer.titleZh : currentLayer.titleEn}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                        {isZh ? currentLayer.descZh : currentLayer.descEn}
                      </p>
                    </div>
                    <span className="aur-glass-elevated inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
                      <currentLayer.icon size={17} strokeWidth={1.5} />
                    </span>
                  </div>

                  <AurMetricMeter
                    label={isZh ? "透景磨砂可读度" : "Frosted Readability Index"}
                    valueText={`${currentLayer.clarity}%`}
                    percent={currentLayer.clarity}
                    tone={mood === "dawn" ? "rose" : mood === "cosmic" ? "violet" : "teal"}
                  />
                </AurGlassPanel>

                <div className="flex items-center justify-between gap-2 text-xs text-[var(--aur-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Cpu size={14} strokeWidth={1.5} />
                    <span>{isZh ? "全局光带同步更新" : "Synced across all glass cards"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--aur-accent-ink)]">
                    <span>{mood.toUpperCase()}</span>
                    <ArrowRight size={13} strokeWidth={1.5} />
                  </span>
                </div>
              </AurGlassPanel>
            </div>
          </div>
        </AurGlassPanel>

        {/* Bottom 3-Column Frosted Architecture Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {LAYERS.map((item) => (
            <AurGlassPanel key={item.id} tier="base" className="min-w-0 space-y-2.5 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="aur-glass-elevated inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
                  <item.icon size={17} strokeWidth={1.5} />
                </span>
                <AurLuminousBadge
                  tone={item.id === "spatial" ? "teal" : item.id === "memory" ? "indigo" : "rose"}
                >
                  {item.latency}
                </AurLuminousBadge>
              </div>
              <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                {isZh ? item.titleZh : item.titleEn}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                {isZh ? item.descZh : item.descEn}
              </p>
            </AurGlassPanel>
          ))}
        </div>
      </div>
    </AurShell>
  );
}
