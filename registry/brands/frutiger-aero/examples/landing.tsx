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
  FrtGlossyOrb,
  FrtPurityGauge,
  FrtShell,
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
    metric: "60 FPS · Crystal Glass",
    detail: {
      zh: "流畅透明的水晶桌面合成管线，让每个生态窗口如晴空露珠般轻盈响应。",
      en: "Fluid translucent desktop compositing that keeps every ecological window light and crystal clear.",
    },
  },
  {
    id: "meadow",
    tone: "meadow",
    icon: Leaf,
    title: { zh: "生态低耗节律", en: "Eco Meadow Rhythm" },
    metric: "98.4% Pure",
    detail: {
      zh: "随晨昏日光自然流转，白昼呈现晴空草地气息，入夜转为静谧深海荧光极光。",
      en: "Follows natural daylight from bright meadow skies to tranquil bioluminescent evening seas.",
    },
  },
  {
    id: "solar",
    tone: "amber",
    icon: Sun,
    title: { zh: "日光气候中枢", en: "Solar Climate Hub" },
    metric: "22°C · AQI 14",
    detail: {
      zh: "实时联动屋顶光伏、新风负离子与温室微雾系统，让居家空间保持清晨森林般的清润空气。",
      en: "Coordinates rooftop solar, ion breeze, and conservatory mist to hold crisp morning air indoors.",
    },
  },
  {
    id: "audio",
    tone: "sky",
    icon: Music,
    title: { zh: "水波声景界面", en: "Crystal Audio UI" },
    metric: "24-bit · 96kHz",
    detail: {
      zh: "清澈圆润的球体播控中心与无损环境声场，为专注与休憩带来轻松乐观的陪伴体验。",
      en: "Lossless ambient acoustics and tactile orb transport controls built for calm everyday listening.",
    },
  },
];

export default function FrutigerAeroLandingExample({ locale = "zh" }: { locale?: FrtLocale }) {
  const isZh = locale === "zh";

  const [bubbles, setBubbles] = React.useState(true);
  const [activeOrbId, setActiveOrbId] = React.useState<string>("hydro");
  const [demoNotice, setDemoNotice] = React.useState<boolean>(false);

  const selectedOrb = ECO_ORBS.find((o) => o.id === activeOrbId) ?? ECO_ORBS[0];

  const cycleNextOrb = () => {
    const idx = ECO_ORBS.findIndex((o) => o.id === selectedOrb.id);
    setActiveOrbId(ECO_ORBS[(idx + 1) % ECO_ORBS.length].id);
  };

  return (
    <FrtShell gloss="full" bubbles={bubbles} className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        {/* Natural Immersive HydroOS Top Bar */}
        <header className="frt-aero-card flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FrtGlossyOrb icon={Droplets} tone="aurora" size="sm" />
            <div className="min-w-0">
              <div className="frt-font-display truncate text-sm font-extrabold text-[var(--frt-ink)]">
                HydroOS 2009
              </div>
              <div className="truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                {isZh ? "晴空生态与水景智能操作系统" : "Sky & Eco-Living Desktop Environment"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="frt-gel-pearl inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
              <CloudSun size={13} className="relative z-10" />
              <span className="relative z-10">
                {isZh ? "晴空 22°C · 空气优" : "Clear 22°C · Pure Air"}
              </span>
            </span>
            <FrtGelButton size="sm" variant="aqua" onClick={() => setDemoNotice(true)}>
              <Sparkles size={13} />
              <span>{isZh ? "开启晴空桌面" : "Launch HydroOS"}</span>
            </FrtGelButton>
          </div>
        </header>

        {/* Hero Aero Showcase Window */}
        <FrtAeroWindow
          title={
            isZh
              ? "欢迎来到 HydroOS 晴空生态工作台"
              : "Welcome to HydroOS — Sky & Water Living Desktop"
          }
          subtitle={
            isZh
              ? "晴空气象中枢 · 悬浮生态气泡球 · 净零绿电家居互联"
              : "Live Climate Hub · Floating Eco Orbs · Net-Zero Home Connectivity"
          }
          icon={CloudSun}
          orbTone="aurora"
          headerRight={
            <span className="frt-gel-meadow inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold">
              <span className="relative z-10">{isZh ? "绿电在线" : "ECO LIVE"}</span>
            </span>
          }
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy & Gel CTA Column */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="frt-gel-aqua inline-flex rounded-full px-3 py-1 text-[11px] font-bold">
                  <span className="relative z-10">
                    {isZh ? "HYDRO OS · 晴空水景版" : "HYDRO OS · SKY EDITION"}
                  </span>
                </span>
                <span className="frt-gel-meadow inline-flex rounded-full px-3 py-1 text-[11px] font-bold">
                  <span className="relative z-10">
                    {isZh ? "净零光伏 · 清澈互联" : "SOLAR READY · PURE CLARITY"}
                  </span>
                </span>
              </div>

              <h1 className="frt-font-display text-2xl leading-[1.18] font-extrabold tracking-[-0.025em] text-[var(--frt-ink)] sm:text-4xl">
                {isZh
                  ? "当数字生活像晴空、露珠与水晶活水一样清澈。"
                  : "When everyday computing feels like sunlit water and open sky."}
              </h1>

              <p className="max-w-[58ch] text-xs leading-relaxed text-[var(--frt-ink-secondary)] sm:text-sm">
                {isZh
                  ? "将家庭温室气候、珊瑚水族过滤、屋顶光伏储能与无损声景收束在同一扇透明晴空窗口中。点击右侧生态气泡球查看各模块实时工况，感受轻盈乐观的日常交互。"
                  : "Unite conservatory climate, reef filtration, skylight solar storage, and crystal audio inside one sunlit workspace. Select any eco orb on the right to inspect live station modules."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <FrtGelButton
                  size="lg"
                  variant="aqua"
                  onClick={() => setDemoNotice(true)}
                >
                  <Sparkles size={16} />
                  <span>{isZh ? "启动晴空生态体验" : "Launch HydroOS Session"}</span>
                </FrtGelButton>
                <FrtGelButton
                  size="lg"
                  variant="meadow"
                  onClick={cycleNextOrb}
                >
                  <Waves size={16} />
                  <span>{isZh ? "切换生态模块" : "Cycle Eco Module"}</span>
                </FrtGelButton>
                <FrtGelButton
                  size="lg"
                  variant="pearl"
                  onClick={() => setBubbles((b) => !b)}
                >
                  <Droplets size={15} />
                  <span>
                    {bubbles
                      ? isZh
                        ? "静置水泡"
                        : "Calm Bubbles"
                      : isZh
                        ? "释放水泡"
                        : "Release Bubbles"}
                  </span>
                </FrtGelButton>
              </div>

              {demoNotice ? (
                <FrtGlassCard className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs">
                  <span className="font-semibold text-[var(--frt-ink)]">
                    {isZh
                      ? "✓ HydroOS 晴空生态会话已激活 — 空气循环与水景传感器同步正常。"
                      : "✓ HydroOS living session active — air circulation and aquatic sensors synced."}
                  </span>
                  <FrtGelButton size="sm" variant="pearl" onClick={() => setDemoNotice(false)}>
                    {isZh ? "知道了" : "Dismiss"}
                  </FrtGelButton>
                </FrtGlassCard>
              ) : null}
            </div>

            {/* Interactive Floating Bubble Orbs Showcase Panel */}
            <div className="min-w-0 lg:col-span-5">
              <div
                style={{
                  background: "var(--frt-orb-stage-bg)",
                  borderColor: "var(--frt-glass-border)",
                }}
                className="relative overflow-hidden rounded-3xl border p-4 shadow-inner sm:p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2 text-[11px] font-bold text-[var(--frt-ink)]">
                  <span>{isZh ? "生态核心气泡球" : "Interactive Eco Orbs"}</span>
                  <span className="text-[var(--frt-ink-muted)]">
                    {isZh ? "点击查看详情" : "Tap to inspect"}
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
                        className="flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-2xl border p-3 text-center shadow-sm transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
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

        {/* Bottom 3 HydroOS Capability Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Droplets,
              tone: "aqua" as FrtOrbTone,
              titleZh: "活水循环监测",
              titleEn: "Living Water Telemetry",
              descZh: "全天候追踪生态水族箱溶氧量、滤材流速与光照节律，维持清澈透亮的水下微生态。",
              descEn: "Continuously tracks aquarium clarity, bio-filter flow rate, and reef lighting cycles.",
              pct: 99,
              gaugeZh: "水质清澈度",
              gaugeEn: "Water Clarity",
            },
            {
              icon: Globe,
              tone: "meadow" as FrtOrbTone,
              titleZh: "晨昏自然节律",
              titleEn: "Daylight & Dusk Rhythm",
              descZh: "跟随当地日出日落自动柔和过渡氛围光照，白昼明朗清新、夜间沉静护眼无眩光。",
              descEn: "Adapts ambient atmosphere smoothly from crisp sunlit mornings to calm bioluminescent nights.",
              pct: 96,
              gaugeZh: "生态舒适度",
              gaugeEn: "Comfort Index",
            },
            {
              icon: Sparkles,
              tone: "sky" as FrtOrbTone,
              titleZh: "晴空绿电储能",
              titleEn: "Skylight Solar Reserve",
              descZh: "实时汇总屋顶光伏发电与家用微电网消耗，优先将余电存入生态储能单元。",
              descEn: "Balances rooftop solar generation against home devices and routes surplus power to storage.",
              pct: 92,
              gaugeZh: "储能充盈率",
              gaugeEn: "Battery Charge",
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
