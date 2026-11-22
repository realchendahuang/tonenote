import * as React from "react";
import {
  CloudSun,
  Droplets,
  Globe,
  Leaf,
  Music,
  Sparkles,
  Sun,
  Waves,
} from "lucide-react";
import {
  FrtAeroWindow,
  FrtGelButton,
  FrtGlassCard,
  FrtGlossToolbar,
  FrtGlossyOrb,
  FrtPurityGauge,
  FrtShell,
  type FrtGlossLevel,
  type FrtLocale,
  type FrtOrbTone,
} from "../primitives";

interface EcoOrbNode {
  id: string;
  tone: FrtOrbTone;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  metric: string;
  detail: { zh: string; en: string };
}

const ECO_ORBS: EcoOrbNode[] = [
  {
    id: "hydro",
    tone: "aqua",
    icon: Droplets,
    title: { zh: "活水渲染引擎", en: "Pure Hydro Engine" },
    metric: "60 FPS · 18px Blur",
    detail: {
      zh: "双层 50% 弧形镜面高光配底部焦散折射，还原 2007 年水晶玻璃的润泽层次。",
      en: "Dual-zone 50% curved specular sheen paired with luminous bottom caustic bounce light.",
    },
  },
  {
    id: "meadow",
    tone: "meadow",
    icon: Leaf,
    title: { zh: "生态低耗模式", en: "Eco Meadow Mode" },
    metric: "98.4% Pure",
    detail: {
      zh: "将清新草绿与晴空蔚蓝融入日常工作台，在深色模式无缝化作深海生物荧光极光。",
      en: "Blends fresh meadow green with cerulean skies, shifting smoothly into ocean aurora in Dark Mode.",
    },
  },
  {
    id: "solar",
    tone: "amber",
    icon: Sun,
    title: { zh: "斜向玻璃流光", en: "Diagonal Glass Glare" },
    metric: "122° Glare Band",
    detail: {
      zh: "透过 122° 斜向半透明玻璃反光带与柔和蓝绿投影，让每个窗口宛若浮于晴空之上。",
      en: "122-degree translucent reflection streaks and soft emerald-blue shadows lift every window.",
    },
  },
  {
    id: "audio",
    tone: "sky",
    icon: Music,
    title: { zh: "水波声景界面", en: "Crystal Audio UI" },
    metric: "24-bit · 96kHz",
    detail: {
      zh: "人文无衬线字形配清澈球体播控按钮，带来轻松乐观的千禧多媒体陪伴感。",
      en: "Open humanist sans typography and glossy orb transport controls built for optimistic media.",
    },
  },
];

export default function FrutigerAeroLandingExample({ locale = "zh" }: { locale?: FrtLocale }) {
  const isZh = locale === "zh";

  const [gloss, setGloss] = React.useState<FrtGlossLevel>("full");
  const [bubbles, setBubbles] = React.useState(true);
  const [activeOrbId, setActiveOrbId] = React.useState<string>("hydro");
  const [demoNotice, setDemoNotice] = React.useState<boolean>(false);

  const selectedOrb = ECO_ORBS.find((o) => o.id === activeOrbId) ?? ECO_ORBS[0];

  return (
    <FrtShell gloss={gloss} bubbles={bubbles} className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        {/* Top Translucent Aero Navigation + Gloss Intensity Switcher */}
        <FrtGlossToolbar
          gloss={gloss}
          onGlossChange={setGloss}
          bubbles={bubbles}
          onBubblesToggle={() => setBubbles((b) => !b)}
          locale={locale}
          title={isZh ? "HydroOS 2009 // 晴空水光桌面" : "HydroOS 2009 // Sky & Water Glass OS"}
        />

        {/* Hero Aero Showcase Window */}
        <FrtAeroWindow
          title={
            isZh
              ? "欢迎来到 HydroOS 晴空玻璃工作台"
              : "Welcome to HydroOS — Sky & Water Glass OS"
          }
          subtitle={
            isZh
              ? "实时水光强度切换 · 悬浮气泡球 · 生态乐观主义设计语言"
              : "Live Gloss Intensity Toggle · Floating Bubble Orbs · Humanist Eco-Tech"
          }
          icon={CloudSun}
          orbTone="aurora"
          headerRight={
            <span className="frt-gel-pearl inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold">
              <span className="relative z-10">
                {gloss === "full"
                  ? "GLOSS 100%"
                  : gloss === "soft"
                    ? "SOFT 55%"
                    : "FLAT 0%"}
              </span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy & Gel CTA Column */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="frt-gel-aqua inline-flex rounded-full px-3 py-1 text-[11px] font-bold">
                  <span className="relative z-10">
                    {isZh ? "2004–2013 千禧水光复兴" : "2004–2013 FRUTIGER AERO"}
                  </span>
                </span>
                <span className="frt-gel-meadow inline-flex rounded-full px-3 py-1 text-[11px] font-bold">
                  <span className="relative z-10">
                    {isZh ? "生态清新 · 超清可读" : "ECO-AQUA · AA+ CRISP"}
                  </span>
                </span>
              </div>

              <h1 className="frt-font-display text-2xl leading-[1.18] font-extrabold tracking-[-0.025em] text-[var(--frt-ink)] sm:text-4xl">
                {isZh
                  ? "当数字未来像晴空、露珠与水晶活水一样清澈。"
                  : "When the future felt like sunlit water and open sky."}
              </h1>

              <p className="max-w-[58ch] text-xs leading-relaxed text-[var(--frt-ink-secondary)] sm:text-sm">
                {isZh
                  ? "每一枚水光胶囊都拥有 50% 弧形顶部白光反射与底部焦散回光，每一扇半透明 Aero 玻璃窗都带有斜向光带与柔和蓝绿阴影。点击右侧气泡球探索水光生态模块，或在上方实时切换光泽强度。"
                  : "Every gel pill glows with a 50% curved specular highlight and inner caustic bounce; every Aero window floats with diagonal glass glare and soft emerald-blue shadows. Click any bubble orb to inspect modules live."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <FrtGelButton
                  size="lg"
                  variant="aqua"
                  onClick={() => setDemoNotice(true)}
                >
                  <Sparkles size={16} />
                  <span>{isZh ? "启动晴空玻璃体验" : "Launch Aqua Glass OS"}</span>
                </FrtGelButton>
                <FrtGelButton
                  size="lg"
                  variant="meadow"
                  onClick={() =>
                    setGloss((g) => (g === "full" ? "soft" : g === "soft" ? "flat" : "full"))
                  }
                >
                  <Waves size={16} />
                  <span>
                    {isZh
                      ? `切换光泽 (${gloss === "full" ? "100%" : gloss === "soft" ? "55%" : "0%"})`
                      : `Cycle Gloss (${gloss === "full" ? "100%" : gloss === "soft" ? "55%" : "0%"})`}
                  </span>
                </FrtGelButton>
                <FrtGelButton
                  size="lg"
                  variant="pearl"
                  onClick={() => setBubbles((b) => !b)}
                >
                  <Droplets size={15} />
                  <span>{bubbles ? (isZh ? "隐藏水泡" : "Hide Bubbles") : isZh ? "释放水泡" : "Show Bubbles"}</span>
                </FrtGelButton>
              </div>

              {demoNotice ? (
                <FrtGlassCard className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                  <span className="font-semibold text-[var(--frt-ink)]">
                    {isZh
                      ? "✓ HydroOS 水光玻璃环境已激活 — 当前对比度与焦散光泽校验正常。"
                      : "✓ HydroOS Aqua Glass session active — specular optics & contrast verified."}
                  </span>
                  <FrtGelButton size="sm" variant="pearl" onClick={() => setDemoNotice(false)}>
                    {isZh ? "知道了" : "Dismiss"}
                  </FrtGelButton>
                </FrtGlassCard>
              ) : null}
            </div>

            {/* Interactive Floating Bubble Orbs Showcase Panel */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-gradient-to-br from-[#0284c7]/25 via-[#22d3ee]/20 to-[#34d399]/28 p-4 shadow-inner sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--frt-ink)]">
                  <span>{isZh ? "交互式水光生态气泡球" : "Interactive Eco Bubble Orbs"}</span>
                  <span className="text-[var(--frt-ink-muted)]">
                    {isZh ? "点击切换" : "Tap to inspect"}
                  </span>
                </div>

                {/* 4 Clickable Floating Glossy Orbs */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
                  {ECO_ORBS.map((orb, idx) => {
                    const active = orb.id === selectedOrb.id;
                    return (
                      <button
                        key={orb.id}
                        type="button"
                        onClick={() => setActiveOrbId(orb.id)}
                        style={{
                          animationDelay: `${idx * 0.65}s`,
                          backgroundColor: active
                            ? "var(--frt-glass-strong)"
                            : "var(--frt-glass-bg)",
                          borderColor: active
                            ? "var(--frt-accent)"
                            : "var(--frt-glass-border)",
                        }}
                        className="flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-2xl border p-3 text-center shadow-sm transition-transform hover:-translate-y-0.5"
                      >
                        <FrtGlossyOrb icon={orb.icon} tone={orb.tone} size="md" />
                        <span className="max-w-full truncate text-xs font-bold text-[var(--frt-ink)]">
                          {isZh ? orb.title.zh : orb.title.en}
                        </span>
                        <span className="text-[10px] font-semibold text-[var(--frt-ink-muted)]">
                          {orb.metric}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Orb Detail Card */}
                <FrtGlassCard className="mt-3 p-3.5">
                  <div className="flex items-center gap-2">
                    <FrtGlossyOrb
                      icon={selectedOrb.icon}
                      tone={selectedOrb.tone}
                      size="sm"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[var(--frt-ink)]">
                        {isZh ? selectedOrb.title.zh : selectedOrb.title.en}
                      </div>
                      <div className="text-[10px] font-semibold text-[var(--frt-ink-muted)]">
                        {selectedOrb.metric}
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--frt-ink-secondary)]">
                    {isZh ? selectedOrb.detail.zh : selectedOrb.detail.en}
                  </p>
                </FrtGlassCard>
              </div>
            </div>
          </div>
        </FrtAeroWindow>

        {/* Bottom 3 Aero Glass Capability Bento Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Droplets,
              tone: "aqua" as FrtOrbTone,
              titleZh: "50% 赤道凝胶高光",
              titleEn: "50% Equatorial Gel Sheen",
              descZh: "顶部弧面高光结合底部焦散折射光，让主操作胶囊兼具晶莹质感与超高点击清晰度。",
              descEn: "Curved upper white highlight + luminous bottom caustic light deliver unmistakable 2000s aqua tactility.",
              pct: 96,
              gaugeZh: "光学润泽度",
              gaugeEn: "Optical Luster",
            },
            {
              icon: Globe,
              tone: "meadow" as FrtOrbTone,
              titleZh: "晴空草地 / 深海极光",
              titleEn: "Sky Meadow / Ocean Aurora",
              descZh: "亮色明亮通透配深海蓝字 #082f49，暗色自动转入 #061a29 深海荧光玻璃，零刺眼灰雾。",
              descEn: "Crisp #082f49 navy ink over bright sky glass; rich #061a29 bioluminescent ocean aurora in Dark Mode.",
              pct: 99,
              gaugeZh: "WCAG 可读指数",
              gaugeEn: "Contrast Clarity",
            },
            {
              icon: Sparkles,
              tone: "sky" as FrtOrbTone,
              titleZh: "斜向玻璃反光窗框",
              titleEn: "Diagonal Glare Aero Frames",
              descZh: "122° 多段斜向玻璃反光与柔和蓝绿投影，让信息容器像悬浮于微风晴空的水晶界面。",
              descEn: "122-degree multi-band diagonal reflections and soft emerald-blue shadows float chrome cleanly.",
              pct: 92,
              gaugeZh: "玻璃透光率",
              gaugeEn: "Glass Translucency",
            },
          ].map((card) => (
            <FrtGlassCard key={card.titleEn} className="flex min-w-0 flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <FrtGlossyOrb icon={card.icon} tone={card.tone} size="sm" />
                  <h2 className="frt-font-display min-w-0 truncate text-sm font-bold text-[var(--frt-ink)]">
                    {isZh ? card.titleZh : card.titleEn}
                  </h2>
                </div>
                <p className="text-xs leading-relaxed text-[var(--frt-ink-secondary)]">
                  {isZh ? card.descZh : card.descEn}
                </p>
              </div>
              <FrtPurityGauge
                label={isZh ? card.gaugeZh : card.gaugeEn}
                valueText={`${card.pct}%`}
                percent={card.pct}
                tone={card.tone === "meadow" ? "meadow" : "aqua"}
              />
            </FrtGlassCard>
          ))}
        </div>
      </div>
    </FrtShell>
  );
}
