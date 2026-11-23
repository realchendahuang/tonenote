import * as React from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  Bell,
  Cpu,
  Headphones,
  Pause,
  Play,
  Sliders,
  Smartphone,
  Timer,
  Volume2,
  VolumeX,
  Watch,
} from "lucide-react";
import {
  DotMatrixDisplay,
  GlyphRingSimulator,
  NothingButton,
  NothingDotMark,
  NothingIcon,
  NothingSegmentedControl,
  NothingWidgetTile,
  type GlyphPattern,
} from "../primitives";

type Locale = "zh" | "en";

const SOUND_PROFILES: Record<GlyphPattern, number[]> = {
  pulse: [34, 72, 92, 58, 86, 44, 96, 68, 52, 84, 62, 38],
  essential: [18, 22, 94, 98, 24, 18, 20, 92, 96, 22, 18, 16],
  timer: [84, 78, 72, 66, 60, 54, 48, 42, 36, 30, 24, 18],
  battery: [28, 36, 44, 52, 60, 68, 76, 84, 90, 94, 98, 100],
  silent: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10],
};

export default function NothingOsLanding({
  locale = "zh",
}: {
  locale?: Locale;
} = {}) {
  const isZh = locale === "zh";

  const [pattern, setPattern] = React.useState<GlyphPattern>("pulse");
  const [brightness, setBrightness] = React.useState<number>(86);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [phase, setPhase] = React.useState<number>(0);
  const [activeNav, setActiveNav] = React.useState<"os" | "glyph" | "specs">("os");

  React.useEffect(() => {
    if (!isPlaying || pattern === "silent") return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 12);
    }, 170);
    return () => window.clearInterval(id);
  }, [isPlaying, pattern]);

  const patternOptions: {
    id: GlyphPattern;
    label: string;
    hz: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[] = [
    {
      id: "pulse",
      label: isZh ? "来电律动" : "Ringtone",
      hz: "440 HZ",
      icon: Volume2,
    },
    {
      id: "essential",
      label: isZh ? "重要提醒" : "Essential",
      hz: "880 HZ",
      icon: Bell,
    },
    {
      id: "timer",
      label: isZh ? "倒计时环" : "Timer",
      hz: "1.0 HZ",
      icon: Timer,
    },
    {
      id: "battery",
      label: isZh ? "充电刻度" : "Charging",
      hz: "45 W",
      icon: BatteryCharging,
    },
    {
      id: "silent",
      label: isZh ? "静默关闭" : "Silent",
      hz: "0.0 DB",
      icon: VolumeX,
    },
  ];

  const activeProfile = SOUND_PROFILES[pattern];
  const currentMeta =
    patternOptions.find((p) => p.id === pattern) ?? patternOptions[0];

  const hardwareSpecs = [
    {
      matrix: "120HZ",
      label: isZh ? "自适应 OLED 刷新" : "LTPO OLED MATRIX",
      detail: isZh
        ? "1–120Hz 柔性高刷与纯黑像素独立关闭，零灰雾背光溢出。"
        : "1–120Hz adaptive refresh with true-black pixel shutoff.",
      signal: false,
    },
    {
      matrix: "33LED",
      label: isZh ? "可寻址背部灯区" : "ADDRESSABLE GLYPH ZONES",
      detail: isZh
        ? "独立控光灯区实时映射倒计时、来电联系人与充电进度。"
        : "Independently addressable LED zones for timers, contacts, and charge.",
      signal: false,
    },
    {
      matrix: "45W",
      label: isZh ? "快充刻度直显" : "FAST CHARGE TELEMETRY",
      detail: isZh
        ? "接入线缆轻晃机身即可在背部灯条查看实时电量刻度。"
        : "Wiggle to check live charge level across the bottom linear LED bar.",
      signal: false,
    },
    {
      matrix: "REC",
      label: isZh ? "实时录像提示红点" : "LIVE CAPTURE INDICATOR",
      detail: isZh
        ? "硬件级红点指示灯与 Essential 提醒联动，无需亮屏即知核心动态。"
        : "Hardware-grade live capture indicator paired with Essential alerts.",
      signal: true,
    },
  ];

  const ecosystemItems = [
    {
      code: "UNIT 01 // AUDIO",
      title: isZh ? "开放式透明声学耳机" : "Open-Chamber Acoustic Buds",
      desc: isZh
        ? "8 段参数均衡器直连系统桌面小组件，一键在降噪与通透间机械切换。"
        : "8-band equalizer wired directly into home widgets with instant ANC mechanical toggle.",
      stat: "45 DB ANC",
      icon: Headphones,
    },
    {
      code: "UNIT 02 // WRIST",
      title: isZh ? "极简点阵腕表伴侣" : "Dot-Matrix Wrist Telemetry",
      desc: isZh
        ? "表冠步进刻度与手机 Glyph 提醒同步，低功耗息屏常显 5×7 点阵时钟。"
        : "Stepped crown detents synced with Glyph alerts and always-on 5×7 dot clock.",
      stat: "11 DAYS",
      icon: Watch,
    },
    {
      code: "UNIT 03 // CORE",
      title: isZh ? "纯净硬件操作系统" : "Pure Monochrome Core OS",
      desc: isZh
        ? "剥离应用图标色彩噪音，用纯粹黑白与模块化小组件重建专注秩序。"
        : "Strips away icon color noise to restore focus through radical monochrome tiles.",
      stat: "OS 3.2",
      icon: Smartphone,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Monochrome Technical Header */}
      <header
        style={{
          backgroundColor: "var(--nth-bg)",
          borderColor: "var(--nth-border)",
        }}
        className="sticky top-0 z-20 border-b"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <NothingDotMark className="h-6 w-6 shrink-0" />
            <span
              style={{ fontFamily: "var(--nth-font-dot)" }}
              className="truncate text-sm tracking-[0.08em] uppercase"
            >
              NOTHING OS
            </span>
            <span
              style={{
                fontFamily: "var(--nth-font-mono)",
                color: "var(--nth-ink-muted)",
              }}
              className="hidden text-[11px] sm:inline"
            >
              // BUILD 3.2
            </span>
          </div>

          <div className="hidden md:block">
            <NothingSegmentedControl
              value={activeNav}
              onChange={setActiveNav}
              options={[
                { value: "os", label: isZh ? "系统" : "OS CORE" },
                { value: "glyph", label: isZh ? "光效" : "GLYPH LED" },
                { value: "specs", label: isZh ? "规格" : "SPECS" },
              ]}
            />
          </div>

          <NothingButton variant="solid" size="sm">
            <span>{isZh ? "探索内核" : "EXPLORE"}</span>
            <NothingIcon icon={ArrowUpRight} size="xs" />
          </NothingButton>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
        {/* Hero Split Grid */}
        <section className="grid gap-5 lg:grid-cols-12">
          {/* Hero Editorial Statement */}
          <NothingWidgetTile
            dotGrid
            className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  style={{
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border)",
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-secondary)",
                  }}
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] tracking-[0.1em] uppercase"
                >
                  <span
                    style={{ backgroundColor: "var(--nth-signal)" }}
                    className="nth-rec-blink h-1.5 w-1.5 rounded-full"
                  />
                  {isZh ? "纯净硬件界面 · 2026" : "RADICAL MONOCHROME · 2026"}
                </span>
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[11px] uppercase"
                >
                  LON 51.50°N
                </span>
              </div>

              {/* Dot Matrix Monumental Readout */}
              <div className="pt-1">
                <DotMatrixDisplay
                  value="OS 3.2"
                  height={34}
                  signalChars="."
                  ariaLabel="OS 3.2"
                />
              </div>

              <h1 className="text-3xl leading-[1.08] font-semibold tracking-[-0.03em] sm:text-5xl">
                {isZh
                  ? "剥离多余色彩，让软件如精密硬件般直觉。"
                  : "Strip away noise. Software machined like hardware."}
              </h1>

              <p
                style={{ color: "var(--nth-ink-secondary)" }}
                className="max-w-xl text-sm leading-relaxed sm:text-base"
              >
                {isZh
                  ? "以纯黑 OLED 画布、哑光模块化小组件、5×7 点阵数字与克制的信号红指示灯，将每一次轻触还原为干脆利落的物理反馈。"
                  : "Pure OLED black, matte modular tiles, programmatic 5×7 dot-matrix numerals, and a disciplined Signal Red indicator turn every touch into crisp physical telemetry."}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <NothingButton
                  variant="solid"
                  size="lg"
                  onClick={() => {
                    setPattern("essential");
                    setIsPlaying(true);
                  }}
                >
                  <NothingIcon icon={Bell} size="sm" />
                  <span>{isZh ? "触发重要提醒光效" : "TRIGGER ESSENTIAL PULSE"}</span>
                </NothingButton>
                <NothingButton
                  variant="outline"
                  shape="key"
                  size="lg"
                  onClick={() => setIsPlaying((v) => !v)}
                >
                  <NothingIcon icon={isPlaying ? Pause : Play} size="sm" />
                  <span>
                    {isPlaying
                      ? isZh
                        ? "暂停灯阵"
                        : "PAUSE LEDS"
                      : isZh
                        ? "恢复灯阵"
                        : "RESUME LEDS"}
                  </span>
                </NothingButton>
              </div>

              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="nth-dot-divider flex flex-wrap items-center justify-between gap-2 pt-4 text-[10px] tracking-[0.12em] uppercase"
              >
                <span>ZERO BLOATWARE</span>
                <span>120HZ LTPO OLED</span>
                <span>33-ZONE GLYPH LED</span>
              </div>
            </div>
          </NothingWidgetTile>

          {/* Interactive Glyph LED Light Pattern Simulator */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase"
                >
                  GLYPH INTERFACE // LIVE SIMULATOR
                </div>
                <h2 className="mt-0.5 text-base font-semibold">
                  {isZh ? "交互式灯带光效控制台" : "Interactive LED Light Matrix"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isZh ? "播放或暂停光效" : "Play or pause light pattern"}
                style={{
                  backgroundColor: "var(--nth-surface-elevated)",
                  borderColor: "var(--nth-border-strong)",
                  color: "var(--nth-ink)",
                }}
                className="nth-snap flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
              >
                <NothingIcon icon={isPlaying ? Pause : Play} size="sm" />
              </button>
            </div>

            {/* Clean-room Concentric Glyph Ring */}
            <GlyphRingSimulator
              pattern={pattern}
              brightness={brightness}
              isPlaying={isPlaying}
              progress={78}
              locale={locale}
            />

            {/* Synchronized Stepped Sound-Visual Bars */}
            <div
              style={{
                backgroundColor: "var(--nth-bg)",
                borderColor: "var(--nth-border)",
              }}
              className="rounded-[18px] border p-3.5"
            >
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="mb-2 flex items-center justify-between text-[10px] uppercase"
              >
                <span>{isZh ? "声光同步波形" : "ACOUSTIC SYNC BARS"}</span>
                <span className="tabular-nums">{currentMeta.hz}</span>
              </div>
              <div className="flex h-10 items-end justify-between gap-1.5">
                {activeProfile.map((baseHeight, idx) => {
                  const animated =
                    isPlaying && pattern !== "silent"
                      ? Math.max(
                          14,
                          Math.min(
                            100,
                            activeProfile[(idx + phase) % activeProfile.length]
                          )
                        )
                      : baseHeight;
                  const isPeak = animated >= 90 && pattern === "essential";
                  return (
                    <div
                      key={idx}
                      style={{
                        height: `${animated}%`,
                        backgroundColor: isPeak
                          ? "var(--nth-signal)"
                          : pattern === "silent"
                            ? "var(--nth-led-dim)"
                            : "var(--nth-ink)",
                        opacity:
                          pattern === "silent"
                            ? 0.4
                            : Math.max(0.25, brightness / 100),
                      }}
                      className="nth-eq-bar flex-1 rounded-full"
                    />
                  );
                })}
              </div>
            </div>

            {/* Pattern Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {patternOptions.map((item) => {
                const active = item.id === pattern;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setPattern(item.id);
                      if (item.id !== "silent") setIsPlaying(true);
                    }}
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      backgroundColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-surface-elevated)",
                      color: active ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                      borderColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-border)",
                    }}
                    className="nth-snap inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                  >
                    <NothingIcon icon={item.icon} size="xs" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Brightness Slider */}
            <div className="space-y-1.5 pt-1">
              <div
                style={{ fontFamily: "var(--nth-font-mono)" }}
                className="flex items-center justify-between text-[11px] uppercase"
              >
                <span
                  style={{ color: "var(--nth-ink-secondary)" }}
                  className="inline-flex items-center gap-1.5"
                >
                  <NothingIcon icon={Sliders} size="xs" />
                  {isZh ? "灯带亮度输出" : "LED LUMINANCE"}
                </span>
                <span className="tabular-nums font-semibold">{brightness}%</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                aria-label={isZh ? "调节 Glyph 亮度" : "Adjust Glyph LED brightness"}
                style={{ accentColor: "var(--nth-signal)" }}
                className="h-2 w-full cursor-pointer"
              />
            </div>
          </NothingWidgetTile>
        </section>

        {/* Hardware Specification Grid */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hardwareSpecs.map((spec) => (
            <NothingWidgetTile
              key={spec.matrix}
              dottedBorder={spec.signal}
              className="flex flex-col justify-between gap-4 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[10px] tracking-[0.12em] uppercase"
                >
                  {spec.label}
                </span>
                {spec.signal ? (
                  <span
                    style={{ backgroundColor: "var(--nth-signal)" }}
                    className="h-2 w-2 shrink-0 rounded-full"
                  />
                ) : (
                  <NothingIcon
                    icon={Cpu}
                    size="xs"
                    className="text-[var(--nth-ink-muted)]"
                  />
                )}
              </div>

              <div className="py-1">
                <DotMatrixDisplay
                  value={spec.matrix}
                  height={28}
                  signalChars={spec.signal ? "%" : ""}
                />
              </div>

              <p
                style={{ color: "var(--nth-ink-secondary)" }}
                className="text-xs leading-relaxed"
              >
                {spec.detail}
              </p>
            </NothingWidgetTile>
          ))}
        </section>

        {/* Modular Ecosystem Strip */}
        <section>
          <NothingWidgetTile className="p-5 sm:p-6">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
              <div>
                <div
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase"
                >
                  HARDWARE ECOSYSTEM // MODULAR COMPANIONS
                </div>
                <h2 className="mt-1 text-lg font-semibold sm:text-xl">
                  {isZh
                    ? "跨设备统一工业设计语言"
                    : "Unified Hardware Language Across Every Unit"}
                </h2>
              </div>
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[11px] uppercase"
              >
                03 UNITS SYNCED
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {ecosystemItems.map((item) => (
                <div
                  key={item.code}
                  style={{
                    backgroundColor: "var(--nth-bg)",
                    borderColor: "var(--nth-border)",
                  }}
                  className="flex flex-col justify-between gap-4 rounded-[20px] border p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        color: "var(--nth-ink-muted)",
                      }}
                      className="text-[10px] tracking-[0.1em] uppercase"
                    >
                      {item.code}
                    </span>
                    <div
                      style={{
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border"
                    >
                      <NothingIcon icon={item.icon} size="md" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-semibold">{item.title}</h3>
                    <p
                      style={{ color: "var(--nth-ink-secondary)" }}
                      className="mt-1.5 text-xs leading-relaxed"
                    >
                      {item.desc}
                    </p>
                  </div>

                  <div className="nth-dot-divider flex items-center justify-between pt-3">
                    <span
                      style={{ fontFamily: "var(--nth-font-mono)" }}
                      className="text-xs font-semibold tracking-wider uppercase"
                    >
                      {item.stat}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        color: "var(--nth-ink-muted)",
                      }}
                      className="text-[10px] uppercase"
                    >
                      {isZh ? "已配对" : "PAIRED"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </NothingWidgetTile>
        </section>
      </main>
    </div>
  );
}
