import {
  ArrowRight,
  AudioWaveform,
  Check,
  Cpu,
  Disc3,
  Power,
  ShieldCheck,
  Sliders,
  Sparkles,
  Volume2,
  Waves,
} from "lucide-react";
import * as React from "react";
import {
  NeuBadge,
  NeuButton,
  NeuIcon,
  NeuLedDot,
  NeuMark,
  NeuSegmentedControl,
  NeuSlider,
  NeuSurface,
} from "../primitives";

type LandingLocale = "zh" | "en";
type SoundProfile = "spatial" | "studio" | "night";
type EditionId = "one" | "pro";

export default function NeumorphismLandingExample({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";

  const [powered, setPowered] = React.useState(true);
  const [volume, setVolume] = React.useState(64);
  const [profile, setProfile] = React.useState<SoundProfile>("spatial");
  const [edition, setEdition] = React.useState<EditionId>("pro");
  const [reserved, setReserved] = React.useState(false);

  const profileSpecs: Record<
    SoundProfile,
    { label: string; eq: string; desc: string; tone: "accent" | "teal" | "amber" }
  > = {
    spatial: {
      label: isZh ? "全景空间" : "Spatial",
      eq: "+2.4 dB · 360°",
      desc: isZh ? "自适应房间声场校准，宽阔通透。" : "Adaptive room beamforming with airy stage.",
      tone: "accent",
    },
    studio: {
      label: isZh ? "监听直出" : "Studio",
      eq: "0.0 dB · Flat",
      desc: isZh
        ? "零音染平直响应，还原母带细节。"
        : "Uncolored reference curve for mastering detail.",
      tone: "teal",
    },
    night: {
      label: isZh ? "深夜柔声" : "Night",
      eq: "-4.0 dB · Warm",
      desc: isZh
        ? "动态收束低频，保留人声明晰度。"
        : "Dynamic bass restraint keeping vocals crystal clear.",
      tone: "amber",
    },
  };

  const activeSpec = profileSpecs[profile];

  const editions: Record<
    EditionId,
    {
      name: string;
      price: string;
      tagline: string;
      features: string[];
    }
  > = {
    one: {
      name: isZh ? "Solis One 桌面版" : "Solis One Desktop",
      price: isZh ? "¥2,499" : "$349",
      tagline: isZh
        ? "单件精塑硅胶声学机身，专为书房与卧室打造。"
        : "Unibody molded acoustic core for desks and bedrooms.",
      features: isZh
        ? [
            "双向同轴无损单元 · 24-bit/96kHz",
            "实体凹皿触控音量环 + 钴蓝 LED 指示",
            "Matter / AirPlay 本地零延迟互联",
          ]
        : [
            "Coaxial lossless driver · 24-bit/96kHz",
            "Concave touch volume well + Cobalt LED",
            "Zero-latency Matter & local mesh sync",
          ],
    },
    pro: {
      name: isZh ? "Solis Studio Pro 声境套装" : "Solis Studio Pro System",
      price: isZh ? "¥4,299" : "$599",
      tagline: isZh
        ? "双机立体声矩阵配独立阻尼旋钮控制台。"
        : "Matched stereo pair with tactile wireless control puck.",
      features: isZh
        ? [
            "双 38W Class-D 功放 + 独立低频无源辐射器",
            "无线软塑实体旋钮控制台（支持温控/声场切换）",
            "室内 6 麦克风实时驻波声学补偿",
          ]
        : [
            "Dual 38W Class-D amps + passive bass radiators",
            "Wireless damped tactile rotary control puck",
            "6-mic real-time acoustic room correction",
          ],
    },
  };

  const currentEdition = editions[edition];

  return (
    <div className="neu-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Top Sculpted Navigation Bar */}
        <header className="neu-flat flex flex-wrap items-center justify-between gap-4 rounded-[22px] px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="neu-convex flex h-10 w-10 items-center justify-center rounded-[14px]">
              <NeuMark className="h-6 w-6 text-[var(--neu-ink-strong)]" />
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-sm font-extrabold tracking-tight text-[var(--neu-ink-strong)]"
              >
                SOLIS ACOUSTIC
              </div>
              <div className="text-[11px] font-medium text-[var(--neu-ink-muted)]">
                {isZh ? "素境触觉声学" : "Tactile Soft-Clay Audio"}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Primary">
            {(isZh
              ? ["声学架构", "四态材质", "智控生态", "规格参数"]
              : ["Acoustics", "Relief Craft", "Smart Deck", "Specs"]
            ).map((item, i) => (
              <button
                key={item}
                type="button"
                className={`neu-focusable cursor-pointer rounded-[12px] px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  i === 0
                    ? "neu-inset-sm text-[var(--neu-accent)]"
                    : "text-[var(--neu-ink-secondary)] hover:text-[var(--neu-ink-strong)]"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <NeuButton size="sm" variant="accent" onClick={() => setReserved((v) => !v)}>
              {reserved ? (isZh ? "已加入预约" : "Reserved") : isZh ? "预约品鉴" : "Reserve Now"}
              <NeuIcon icon={reserved ? Check : ArrowRight} size="xs" />
            </NeuButton>
          </div>
        </header>

        {/* Hero Section: Editorial Typography + Live Interactive Tactile Console */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <NeuBadge led="teal">
                {isZh ? "二代温润软塑工艺 · 现货发售" : "Gen-2 Molded Silicone · Shipping"}
              </NeuBadge>
              <NeuBadge led="accent">24-bit / 96kHz</NeuBadge>
            </div>

            <h1
              style={{ fontFamily: "var(--neu-font-display)" }}
              className="text-3xl leading-[1.14] font-extrabold tracking-tight text-[var(--neu-ink-strong)] sm:text-5xl"
            >
              {isZh ? (
                <>
                  从同一块光影中
                  <br />
                  <span className="text-[var(--neu-accent)]">雕塑出的温润声场。</span>
                </>
              ) : (
                <>
                  Sculpted Sound From
                  <br />
                  <span className="text-[var(--neu-accent)]">One Tactile Surface.</span>
                </>
              )}
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--neu-ink-secondary)] sm:text-base">
              {isZh
                ? "摒弃刺眼炫光与冰冷塑料缝隙。Solis 将整机控制面以单色哑光软塑一体成型，每一次指尖轻按都在柔光凹影与钴蓝 LED 间给出恰到好处的阻尼回馈。"
                : "No harsh glossy glare or cheap seams. Solis extrudes its entire control plane from one matte silicone body—answering every fingertip press with damped inset depth and a quiet cobalt LED."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <NeuButton size="lg" variant="accent" onClick={() => setReserved(true)}>
                <NeuIcon icon={Sparkles} size="sm" />
                {isZh ? "立即定制 Solis Pro" : "Configure Solis Pro"}
              </NeuButton>
              <NeuButton size="lg" variant="convex" onClick={() => setPowered((p) => !p)}>
                <NeuIcon icon={Power} size="sm" active={powered} tone="teal" />
                {powered
                  ? isZh
                    ? "试听样机：已通电"
                    : "Live Unit: Powered On"
                  : isZh
                    ? "点击唤醒样机"
                    : "Wake Live Unit"}
              </NeuButton>
            </div>

            {/* Key Acoustic Readouts */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { val: "108 dB", label: isZh ? "动态信噪比" : "Dynamic SNR" },
                { val: "38 Hz", label: isZh ? "下潜低频" : "Bass Floor" },
                { val: "1.8 ms", label: isZh ? "触控响应" : "Touch Response" },
              ].map((stat) => (
                <NeuSurface
                  key={stat.val}
                  relief="inset"
                  depth="sm"
                  className="rounded-[16px] p-3 text-center"
                >
                  <div
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-base font-bold tabular-nums text-[var(--neu-ink-strong)] sm:text-lg"
                  >
                    {stat.val}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[var(--neu-ink-muted)]">
                    {stat.label}
                  </div>
                </NeuSurface>
              ))}
            </div>
          </div>

          {/* Right: Interactive Sculpted Hardware Acoustic Deck */}
          <div className="lg:col-span-6">
            <NeuSurface relief="flat" depth="lg" className="rounded-[32px] p-5 sm:p-7">
              {/* Hardware Top Telemetry Bar */}
              <div className="mb-6 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <NeuLedDot tone={powered ? activeSpec.tone : "off"} pulse={powered} size="md" />
                  <span
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-xs font-semibold tracking-wider text-[var(--neu-ink-strong)]"
                  >
                    {powered ? activeSpec.eq : isZh ? "STANDBY · 待机" : "STANDBY"}
                  </span>
                </div>
                <NeuButton
                  size="sm"
                  iconOnly
                  variant={powered ? "inset" : "flat"}
                  pressed={powered}
                  aria-label={isZh ? "电源开关" : "Power"}
                  onClick={() => setPowered((p) => !p)}
                >
                  <NeuIcon icon={Power} size="sm" active={powered} tone="teal" />
                </NeuButton>
              </div>

              {/* Concave Speaker Platter + Convex Rotary Core */}
              <div className="flex flex-col items-center justify-center py-3">
                <div className="neu-concave relative flex h-52 w-52 items-center justify-center rounded-full sm:h-60 sm:w-60">
                  {/* Subtle Acoustic Ring Track */}
                  <svg
                    viewBox="0 0 200 200"
                    className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                  >
                    <circle
                      cx="100"
                      cy="100"
                      r="86"
                      fill="none"
                      stroke="var(--neu-divider)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="86"
                      fill="none"
                      stroke={powered ? "var(--neu-accent)" : "var(--neu-ink-muted)"}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 86}
                      strokeDashoffset={2 * Math.PI * 86 * (1 - (powered ? volume : 0) / 100)}
                      style={{ transition: "stroke-dashoffset 220ms var(--neu-ease-press)" }}
                    />
                  </svg>

                  {/* Convex Tactile Core Button */}
                  <button
                    type="button"
                    onClick={() => setPowered((p) => !p)}
                    className={`neu-focusable flex h-32 w-32 cursor-pointer flex-col items-center justify-center gap-1 rounded-full transition-all duration-200 sm:h-36 sm:w-36 ${
                      powered ? "neu-convex" : "neu-inset"
                    }`}
                  >
                    <NeuIcon
                      icon={AudioWaveform}
                      size="lg"
                      active={powered}
                      tone={activeSpec.tone}
                    />
                    <div
                      style={{ fontFamily: "var(--neu-font-mono)" }}
                      className="text-2xl font-extrabold tabular-nums text-[var(--neu-ink-strong)]"
                    >
                      {powered ? `${volume}` : "--"}
                    </div>
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--neu-ink-muted)]">
                      {powered ? activeSpec.label : isZh ? "已休眠" : "MUTED"}
                    </div>
                  </button>
                </div>
              </div>

              {/* Recessed Volume Slider & Sound Profile Switcher */}
              <div className="mt-5 space-y-4">
                <NeuSlider
                  label={isZh ? "硬件输出音量" : "Hardware Gain"}
                  value={powered ? volume : 0}
                  min={0}
                  max={100}
                  onChange={(v) => {
                    if (!powered) setPowered(true);
                    setVolume(v);
                  }}
                  valueDisplay={powered ? `${volume}%` : "0%"}
                  tone={activeSpec.tone}
                />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <NeuSegmentedControl
                    value={profile}
                    onChange={(next) => {
                      setPowered(true);
                      setProfile(next);
                    }}
                    options={[
                      { value: "spatial", label: isZh ? "全景" : "Spatial" },
                      { value: "studio", label: isZh ? "监听" : "Studio" },
                      { value: "night", label: isZh ? "夜间" : "Night" },
                    ]}
                  />
                  <span className="text-xs text-[var(--neu-ink-secondary)]">{activeSpec.desc}</span>
                </div>
              </div>
            </NeuSurface>
          </div>
        </section>

        {/* 4-Surface Craft Bento Section */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-xl font-extrabold text-[var(--neu-ink-strong)] sm:text-2xl"
              >
                {isZh ? "每一处细节都遵循光影浮雕物理" : "Engineered Around Four Relief Surfaces"}
              </h2>
              <p className="mt-1 text-sm text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "以双侧柔和漫反射取代刺眼边框，并辅以清晰高对比墨色文字。"
                  : "Soft directional bevels paired with crisp tactile ink and hardware LED cues."}
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                relief: "flat" as const,
                icon: Cpu,
                tone: "accent" as const,
                title: isZh ? "一体成型声学芯片" : "Monolithic DSP Core",
                body: isZh
                  ? "平面凸起机身架构，零共振谐波干扰，全天候稳定输出。"
                  : "Extruded acoustic enclosure eliminates cabinet resonance at high SPL.",
              },
              {
                relief: "convex" as const,
                icon: Disc3,
                tone: "teal" as const,
                title: isZh ? "微凸穹顶触控键" : "Convex Tactile Hub",
                body: isZh
                  ? "顺应指腹弧度的微凸曲面，闭眼盲操也能准确感知中心点。"
                  : "Subtle dome geometry guides fingertips effortlessly without looking.",
              },
              {
                relief: "concave" as const,
                icon: Waves,
                tone: "amber" as const,
                title: isZh ? "凹皿波导扩散腔" : "Concave Waveguide",
                body: isZh
                  ? "内收抛物面声波导向，让高频泛音均匀铺满整个客厅。"
                  : "Recessed parabolic waveguide disperses crisp highs evenly across rooms.",
              },
              {
                relief: "inset" as const,
                icon: ShieldCheck,
                tone: "teal" as const,
                title: isZh ? "内嵌防误触滑轨" : "Debossed Slider Well",
                body: isZh
                  ? "内凹式精密调音槽搭配钴蓝进度光带，防误触且清晰可读。"
                  : "Carved slider channels keep gain control precise and legible in low light.",
              },
            ].map((card) => (
              <NeuSurface
                key={card.title}
                relief={card.relief}
                className="flex flex-col justify-between gap-4 rounded-[22px] p-5"
              >
                <div className="flex items-center justify-between">
                  <div className="neu-flat-sm flex h-10 w-10 items-center justify-center rounded-[13px]">
                    <NeuIcon icon={card.icon} size="md" active tone={card.tone} />
                  </div>
                  <NeuLedDot tone={card.tone} size="xs" />
                </div>
                <div className="space-y-1.5">
                  <h3
                    style={{ fontFamily: "var(--neu-font-display)" }}
                    className="text-sm font-bold text-[var(--neu-ink-strong)]"
                  >
                    {card.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--neu-ink-secondary)]">
                    {card.body}
                  </p>
                </div>
              </NeuSurface>
            ))}
          </div>
        </section>

        {/* Tactile Edition Selector & Pricing Panel */}
        <section className="neu-flat-lg rounded-[28px] p-6 sm:p-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <NeuSegmentedControl
                value={edition}
                onChange={(e) => {
                  setEdition(e);
                  setReserved(false);
                }}
                options={[
                  { value: "one", label: isZh ? "Solis One 单机版" : "Solis One" },
                  { value: "pro", label: isZh ? "Solis Studio Pro 套装" : "Studio Pro" },
                ]}
              />
              <h2
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-2xl font-extrabold text-[var(--neu-ink-strong)]"
              >
                {currentEdition.name}
              </h2>
              <p className="text-sm text-[var(--neu-ink-secondary)]">{currentEdition.tagline}</p>
              <ul className="space-y-2.5 pt-1">
                {currentEdition.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm font-medium text-[var(--neu-ink)]"
                  >
                    <span className="neu-inset-sm flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                      <Check size={12} className="text-[var(--neu-teal)]" strokeWidth={2.5} />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <NeuSurface relief="inset" className="space-y-5 rounded-[22px] p-6">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--neu-ink-muted)]">
                    {isZh ? "官方直供价" : "Direct Price"}
                  </span>
                  <NeuBadge led="teal">{isZh ? "3 年质保" : "3-Yr Warranty"}</NeuBadge>
                </div>
                <div
                  style={{ fontFamily: "var(--neu-font-mono)" }}
                  className="text-4xl font-extrabold tabular-nums text-[var(--neu-ink-strong)]"
                >
                  {currentEdition.price}
                </div>
                <div className="flex items-center gap-2 text-xs text-[var(--neu-ink-secondary)]">
                  <NeuIcon icon={Volume2} size="xs" active />
                  <span>
                    {isZh
                      ? "包含 30 天居家声学试听与免费退换"
                      : "30-day home acoustics trial included"}
                  </span>
                </div>
                <NeuButton
                  variant="accent"
                  size="lg"
                  className="w-full"
                  onClick={() => setReserved((r) => !r)}
                >
                  <NeuIcon icon={reserved ? Check : Sliders} size="sm" />
                  {reserved
                    ? isZh
                      ? "已锁定优先发货名额"
                      : "Priority Build Locked"
                    : isZh
                      ? "锁定首发配置"
                      : "Lock Build Slot"}
                </NeuButton>
              </NeuSurface>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
