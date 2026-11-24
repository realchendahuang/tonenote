import {
  ArrowUpRight,
  BatteryCharging,
  Bell,
  Car,
  Check,
  Cpu,
  Headphones,
  Pause,
  Play,
  Sliders,
  Smartphone,
  Timer,
  Volume2,
  Watch,
} from "lucide-react";
import * as React from "react";
import {
  DotMatrixDisplay,
  NothingButton,
  NothingDotMark,
  NothingIcon,
  NothingInput,
  NothingWidgetTile,
} from "../primitives";

type Locale = "zh" | "en";
type NavSection = "phone" | "audio" | "cmf" | "community" | "support";
type GlyphZoneMode = "ringtone" | "essential" | "timer" | "uber" | "charging";

const ACOUSTIC_PROFILES: Record<GlyphZoneMode, number[]> = {
  ringtone: [34, 72, 92, 58, 86, 44, 96, 68, 52, 84, 62, 38],
  essential: [18, 22, 94, 98, 24, 18, 20, 92, 96, 22, 18, 16],
  timer: [84, 78, 72, 66, 60, 54, 48, 42, 36, 30, 24, 18],
  uber: [24, 34, 44, 58, 66, 74, 82, 88, 92, 76, 54, 38],
  charging: [28, 36, 44, 52, 60, 68, 76, 84, 90, 94, 98, 100],
};

function GlyphRearPanelSvg({
  mode,
  onSelectMode,
  brightness,
  progress,
  phase,
  isPlaying,
  isZh,
}: {
  mode: GlyphZoneMode;
  onSelectMode: (next: GlyphZoneMode) => void;
  brightness: number;
  progress: number;
  phase: number;
  isPlaying: boolean;
  isZh: boolean;
}) {
  const lum = Math.max(0.24, brightness / 100);
  const pulseOn = isPlaying ? phase % 2 === 0 : true;
  const waveStep = isPlaying ? phase % 4 : 0;

  const zoneAOpacity =
    mode === "ringtone" ? (pulseOn ? 1 : 0.48) * lum : mode === "essential" ? 0.22 : 0.14;

  const zoneBOpacity =
    mode === "essential"
      ? 1 * lum
      : mode === "ringtone"
        ? (waveStep === 1 || waveStep === 3 ? 0.95 : 0.32) * lum
        : mode === "uber"
          ? 0.42 * lum
          : 0.14;

  const zoneDOpacity =
    mode === "ringtone"
      ? (pulseOn ? 0.9 : 0.45) * lum
      : mode === "charging"
        ? 0.35 * lum
        : mode === "timer"
          ? 0.28 * lum
          : 0.14;

  // 10 segments along right-side timer/ride progress arc
  const totalArcSegments = 10;
  const activeArcSegments =
    mode === "timer" || mode === "uber"
      ? Math.max(1, Math.round((progress / 100) * totalArcSegments))
      : mode === "ringtone"
        ? totalArcSegments
        : 0;

  // 8 segments along lower vertical USB-C charging meter
  const totalChargeSegments = 8;
  const activeChargeSegments =
    mode === "charging"
      ? Math.max(1, Math.round((progress / 100) * totalChargeSegments))
      : mode === "ringtone" && pulseOn
        ? totalChargeSegments
        : 0;

  const handleKey = (target: GlyphZoneMode) => (e: React.KeyboardEvent<SVGGElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelectMode(target);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nth-glyph-chamber)",
        borderColor: "var(--nth-border-strong)",
      }}
      className="relative flex flex-col items-center justify-center rounded-[22px] border p-4"
    >
      <div
        style={{ fontFamily: "var(--nth-font-mono)" }}
        className="mb-2 flex w-full items-center justify-between text-[10px] tracking-[0.12em] text-white/60 uppercase"
      >
        <span>{isZh ? "点击背部灯区切换" : "TAP REAR LED ZONES"}</span>
        <span className="inline-flex items-center gap-1.5 text-white">
          <span
            style={{
              backgroundColor: mode === "essential" ? "var(--nth-signal)" : "var(--nth-glyph-lit)",
            }}
            className={`h-1.5 w-1.5 rounded-full ${isPlaying ? "nth-rec-blink" : ""}`}
          />
          {mode.toUpperCase()}
        </span>
      </div>

      <svg
        viewBox="0 0 240 330"
        className="h-auto w-full max-w-[232px] select-none"
        role="img"
        aria-label={
          isZh
            ? "Nothing 手机背部 Glyph Interface 交互灯带"
            : "Interactive Nothing rear-panel Glyph Interface LED matrix"
        }
      >
        {/* Subtle internal dot texture inside chassis */}
        <defs>
          <pattern id="nth-rear-dots" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="0.7" fill="rgba(255,255,255,0.1)" />
          </pattern>
        </defs>

        {/* Machined transparent rear frame */}
        <rect
          x="22"
          y="10"
          width="196"
          height="310"
          rx="34"
          fill="#0d0d10"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <rect
          x="28"
          y="16"
          width="184"
          height="298"
          rx="28"
          fill="url(#nth-rear-dots)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Exposed industrial Torx screws & internal flex traces */}
        {[
          [42, 32],
          [198, 32],
          [42, 298],
          [198, 298],
          [120, 26],
          [184, 162],
          [56, 224],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <circle
              cx={cx}
              cy={cy}
              r="3.2"
              fill="#19191e"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.9"
            />
            <circle cx={cx} cy={cy} r="1" fill="rgba(255,255,255,0.3)" />
          </g>
        ))}

        {/* Internal transparent flex ribbon geometry */}
        <path
          d="M58 122 L58 240 Q58 262 80 262 L100 262"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <path
          d="M174 106 L174 128 L188 142 L188 228"
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Dual vertical camera housing */}
        <rect
          x="44"
          y="36"
          width="40"
          height="78"
          rx="20"
          fill="#151519"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="1.2"
        />
        <circle
          cx="64"
          cy="56"
          r="12"
          fill="#060608"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.2"
        />
        <circle cx="64" cy="56" r="5" fill="#18181f" />
        <circle
          cx="64"
          cy="94"
          r="12"
          fill="#060608"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.2"
        />
        <circle cx="64" cy="94" r="5" fill="#18181f" />

        {/* ZONE A — Camera Halo C-Arc (Clickable: Ringtone) */}
        <g
          role="button"
          tabIndex={0}
          aria-label={isZh ? "相机环灯区 · 来电律动" : "Zone A Camera Halo — Ringtone"}
          onClick={() => onSelectMode("ringtone")}
          onKeyDown={handleKey("ringtone")}
          className="cursor-pointer outline-none"
        >
          <path d="M92 38 A38 38 0 0 1 92 112" fill="none" stroke="transparent" strokeWidth="18" />
          <path
            d="M92 38 A38 38 0 0 1 92 112"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
            className="nth-glyph-segment"
            style={{ opacity: zoneAOpacity }}
          />
          {mode === "ringtone" ? (
            <text x="104" y="46" fill="rgba(255,255,255,0.7)" fontSize="7" fontFamily="monospace">
              A
            </text>
          ) : null}
        </g>

        {/* ZONE B — Essential Diagonal Strip + Signal Red Live Dot (Clickable: Essential) */}
        <g
          role="button"
          tabIndex={0}
          aria-label={isZh ? "右上斜条灯区 · 重要提醒" : "Zone B Essential Slash — Priority Alert"}
          onClick={() => onSelectMode("essential")}
          onKeyDown={handleKey("essential")}
          className="cursor-pointer outline-none"
        >
          <line x1="146" y1="44" x2="188" y2="86" stroke="transparent" strokeWidth="22" />
          <line
            x1="146"
            y1="44"
            x2="188"
            y2="86"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
            className="nth-glyph-segment"
            style={{ opacity: zoneBOpacity }}
          />
          {/* Hardware Red Live Dot */}
          <circle
            cx="190"
            cy="52"
            r={mode === "essential" ? 5.2 : 3.6}
            fill="#d71921"
            style={{
              opacity: mode === "essential" ? 1 : 0.45,
            }}
          />
        </g>

        {/* ZONE D — Central Qi Wireless Coil Ring (Clickable: Ringtone) */}
        <g
          role="button"
          tabIndex={0}
          aria-label={isZh ? "中心线圈灯环 · 声光同步" : "Zone D Coil Ring — Acoustic Sync"}
          onClick={() => onSelectMode("ringtone")}
          onKeyDown={handleKey("ringtone")}
          className="cursor-pointer outline-none"
        >
          {/* Inner copper-gray induction coil */}
          <circle
            cx="120"
            cy="176"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="10"
            strokeDasharray="2 3"
          />
          {/* Left & top diffuser arc */}
          <path
            d="M84 139 A52 52 0 1 0 100 224"
            fill="none"
            stroke="transparent"
            strokeWidth="18"
          />
          <path
            d="M84 139 A52 52 0 1 0 100 224"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
            className="nth-glyph-segment"
            style={{ opacity: zoneDOpacity }}
          />
          {/* Top-center arc */}
          <path
            d="M97 129 A52 52 0 0 1 143 129"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.5"
            strokeLinecap="round"
            className="nth-glyph-segment"
            style={{
              opacity:
                mode === "ringtone" || mode === "timer" ? Math.max(0.35, zoneDOpacity) : 0.14,
            }}
          />
        </g>

        {/* ZONE C — Right Segmented Progress Arc (Clickable: Timer / Uber) */}
        <g
          role="button"
          tabIndex={0}
          aria-label={
            isZh
              ? "右侧分段进度灯弧 · 倒计时与打车进度"
              : "Zone C Segmented Progress Arc — Timer and Ride ETA"
          }
          onClick={() => onSelectMode(mode === "timer" ? "uber" : "timer")}
          onKeyDown={handleKey(mode === "timer" ? "uber" : "timer")}
          className="cursor-pointer outline-none"
        >
          <path
            d="M156 138 A52 52 0 0 1 156 214"
            fill="none"
            stroke="transparent"
            strokeWidth="22"
          />
          {Array.from({ length: totalArcSegments }).map((_, idx) => {
            const angleDeg = -46 + idx * 10.2;
            const rad = (angleDeg * Math.PI) / 180;
            const r = 52;
            const x1 = 120 + Math.cos(rad) * r;
            const y1 = 176 + Math.sin(rad) * r;
            const isLit = idx < activeArcSegments;
            const isLeadDot =
              (mode === "uber" || mode === "timer") && idx === activeArcSegments - 1;
            return (
              <circle
                key={idx}
                cx={x1}
                cy={y1}
                r={isLeadDot ? 4 : 3.2}
                fill={isLeadDot && mode === "uber" ? "#d71921" : "#ffffff"}
                className="nth-glyph-segment"
                style={{
                  opacity: isLit ? lum : 0.14,
                }}
              />
            );
          })}
        </g>

        {/* ZONE E — Lower Linear USB-C Charging Progress Bar (Clickable: Charging) */}
        <g
          role="button"
          tabIndex={0}
          aria-label={
            isZh
              ? "底部充电刻度灯条 · 45W 快充进度"
              : "Zone E Bottom Linear Bar — Charging Progress"
          }
          onClick={() => onSelectMode("charging")}
          onKeyDown={handleKey("charging")}
          className="cursor-pointer outline-none"
        >
          <rect x="104" y="236" width="32" height="68" fill="transparent" />
          {Array.from({ length: totalChargeSegments }).map((_, idx) => {
            // Fill bottom-up
            const y = 282 - idx * 6;
            const isLit = idx < activeChargeSegments;
            return (
              <rect
                key={idx}
                x="116.5"
                y={y}
                width="7"
                height="4"
                rx="2"
                fill="#ffffff"
                className="nth-glyph-segment"
                style={{ opacity: isLit ? lum : 0.15 }}
              />
            );
          })}
          {/* Bottom exclamation dot */}
          <circle
            cx="120"
            cy="296"
            r="3.8"
            fill={mode === "charging" ? "#ffffff" : "rgba(255,255,255,0.22)"}
            className="nth-glyph-segment"
            style={{ opacity: mode === "charging" ? lum : 0.3 }}
          />
        </g>
      </svg>

      {/* Live Zone Footnote */}
      <div
        style={{ fontFamily: "var(--nth-font-mono)" }}
        className="mt-2 flex w-full items-center justify-between border-t border-white/12 pt-2.5 text-[10px] text-white/65 uppercase"
      >
        <span>
          {mode === "ringtone"
            ? isZh
              ? "全区律动 · 33 LED"
              : "ALL ZONES · 33 LED"
            : mode === "essential"
              ? isZh
                ? "B 区锁定 · 重要联系人"
                : "ZONE B LOCK · ESSENTIAL"
              : mode === "timer"
                ? isZh
                  ? `C 区倒计时 · ${progress}%`
                  : `ZONE C TIMER · ${progress}%`
                : mode === "uber"
                  ? isZh
                    ? `C 区行程抵达 · ${Math.max(1, Math.round((100 - progress) / 12))} MIN`
                    : `ZONE C RIDE ETA · ${Math.max(1, Math.round((100 - progress) / 12))} MIN`
                  : isZh
                    ? `E 区快充进度 · ${progress}%`
                    : `ZONE E CHARGE · ${progress}%`}
        </span>
        <span className="tabular-nums">{brightness}% LUM</span>
      </div>
    </div>
  );
}

export default function NothingOsLanding({
  locale = "zh",
}: {
  locale?: Locale;
} = {}) {
  const isZh = locale === "zh";

  const [activeNav, setActiveNav] = React.useState<NavSection>("phone");
  const [glyphMode, setGlyphMode] = React.useState<GlyphZoneMode>("ringtone");
  const [brightness, setBrightness] = React.useState<number>(88);
  const [progress, setProgress] = React.useState<number>(72);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [phase, setPhase] = React.useState<number>(0);
  const [email, setEmail] = React.useState<string>("");
  const [subscribed, setSubscribed] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 12);
    }, 180);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const navItems: { id: NavSection; labelZh: string; labelEn: string }[] = [
    { id: "phone", labelZh: "手机", labelEn: "Phone" },
    { id: "audio", labelZh: "声学", labelEn: "Audio" },
    { id: "cmf", labelZh: "CMF", labelEn: "CMF" },
    { id: "community", labelZh: "社区", labelEn: "Community" },
    { id: "support", labelZh: "支持", labelEn: "Support" },
  ];

  const zoneOptions: {
    id: GlyphZoneMode;
    label: string;
    hz: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[] = [
    { id: "ringtone", label: isZh ? "来电律动" : "Ringtone", hz: "440 HZ", icon: Volume2 },
    { id: "essential", label: isZh ? "重要提醒" : "Essential", hz: "LOCKED", icon: Bell },
    { id: "timer", label: isZh ? "倒计时" : "Timer", hz: "1.0 HZ", icon: Timer },
    { id: "uber", label: isZh ? "打车进度" : "Uber ETA", hz: "LIVE", icon: Car },
    { id: "charging", label: isZh ? "充电刻度" : "Charging", hz: "45 W", icon: BatteryCharging },
  ];

  const activeProfile = ACOUSTIC_PROFILES[glyphMode];
  const currentMeta = zoneOptions.find((z) => z.id === glyphMode) ?? zoneOptions[0];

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
        ? "独立控光灯区实时映射倒计时、打车抵达与快充进度。"
        : "Independently addressable LED zones for timers, rides, and charge.",
      signal: false,
    },
    {
      matrix: "45W",
      label: isZh ? "快充刻度直显" : "FAST CHARGE TELEMETRY",
      detail: isZh
        ? "接入线缆轻晃机身即可在底部灯条读取实时电量刻度。"
        : "Gently wiggle while plugged in to read battery percentage along Zone E.",
      signal: false,
    },
    {
      matrix: "REC",
      label: isZh ? "实时录像提示红点" : "LIVE CAPTURE INDICATOR",
      detail: isZh
        ? "硬件级红点指示灯与 Essential 提醒联动，无需亮屏即知核心动态。"
        : "Hardware-grade red indicator paired with Essential priority alerts.",
      signal: true,
    },
  ];

  const lineupItems = [
    {
      category: "phone" as NavSection,
      code: "UNIT 01 // PHONE",
      title: isZh ? "Phone (2a) Plus · 透明工业机身" : "Phone (2a) Plus · Transparent Core",
      desc: isZh
        ? "对称式双摄岛、三区 Glyph 精简灯阵与 Nothing OS 3.0 纯粹黑白交互。"
        : "Centered dual camera module, streamlined trio Glyph strips, and Nothing OS 3.0.",
      stat: "50MP DUAL",
      icon: Smartphone,
    },
    {
      category: "audio" as NavSection,
      code: "UNIT 02 // AUDIO",
      title: isZh ? "Ear (open) · 开放式透明声学" : "Ear (open) · Open-Chamber Audio",
      desc: isZh
        ? "8 段参数均衡器直连系统桌面小组件，一键在降噪与通透间机械切换。"
        : "8-band equalizer wired directly into home widgets with crisp tactile ANC toggle.",
      stat: "45 DB ANC",
      icon: Headphones,
    },
    {
      category: "cmf" as NavSection,
      code: "UNIT 03 // CMF",
      title: isZh ? "CMF Watch Pro 2 · 旋转表冠" : "CMF Watch Pro 2 · Tactile Crown",
      desc: isZh
        ? "铝合金可换表圈与步进表冠直连手机 Glyph 提醒，常显 5×7 点阵时钟。"
        : "Interchangeable bezel and stepped crown synced with Glyph alerts and 5×7 dot clock.",
      stat: "11 DAYS",
      icon: Watch,
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Authentic nothing.tech Global Navigation */}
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
              className="truncate text-sm font-semibold tracking-[0.12em] uppercase"
            >
              NOTHING
            </span>
            <span
              style={{ backgroundColor: "var(--nth-signal)" }}
              className="h-1.5 w-1.5 shrink-0 rounded-full"
            />
          </div>

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden items-center gap-1 md:flex"
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    backgroundColor: active ? "var(--nth-invert-bg)" : "transparent",
                    color: active ? "var(--nth-invert-ink)" : "var(--nth-ink-secondary)",
                  }}
                  className="nth-snap cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                >
                  {isZh ? item.labelZh : item.labelEn}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <span
              style={{
                fontFamily: "var(--nth-font-mono)",
                color: "var(--nth-ink-muted)",
              }}
              className="hidden text-[10px] tracking-[0.12em] uppercase sm:inline"
            >
              OS 3.0
            </span>
            <NothingButton variant="solid" size="sm" onClick={() => setActiveNav("phone")}>
              <span>{isZh ? "选购设备" : "STORE"}</span>
              <NothingIcon icon={ArrowUpRight} size="xs" />
            </NothingButton>
          </div>
        </div>

        {/* Mobile compact nav strip */}
        <div
          style={{ borderColor: "var(--nth-border)" }}
          className="flex flex-wrap items-center gap-1 border-t px-4 py-2 md:hidden"
        >
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  backgroundColor: active ? "var(--nth-invert-bg)" : "var(--nth-surface)",
                  color: active ? "var(--nth-invert-ink)" : "var(--nth-ink-secondary)",
                  borderColor: "var(--nth-border)",
                }}
                className="nth-snap cursor-pointer rounded-full border px-2.5 py-1 text-[10px] uppercase"
              >
                {isZh ? item.labelZh : item.labelEn}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-10">
        {/* Hero Split Stage: Ndot Display + Interactive Rear-Panel Glyph Interface */}
        <section className="grid gap-5 lg:grid-cols-12">
          <NothingWidgetTile
            dotGrid
            className="flex min-w-0 flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7"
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
                  {isZh ? "NOTHING OS 3.0 · 伦敦设计" : "NOTHING OS 3.0 · LONDON"}
                </span>
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[11px] uppercase"
                >
                  51.50°N · 0.12°W
                </span>
              </div>

              {/* Monumental 5x7 Circular Dot-Matrix Numeral Array */}
              <div className="space-y-2 pt-1">
                <DotMatrixDisplay value="OS 3.0" height={34} signalChars="." ariaLabel="OS 3.0" />
                <div
                  style={{
                    fontFamily: "var(--nth-font-dot)",
                    color: "var(--nth-ink-secondary)",
                  }}
                  className="text-xs tracking-[0.18em] uppercase"
                >
                  {isZh
                    ? "GLYPH INTERFACE // 33 可寻址背板灯珠"
                    : "GLYPH INTERFACE // 33 ADDRESSABLE MICRO-LEDS"}
                </div>
              </div>

              <h1 className="text-3xl leading-[1.06] font-semibold tracking-[-0.03em] sm:text-5xl">
                {isZh
                  ? "剥离多余色彩，让手机回归精密硬件直觉。"
                  : "Pure instinct. Software machined like hardware."}
              </h1>

              <p
                style={{ color: "var(--nth-ink-secondary)" }}
                className="max-w-xl text-sm leading-relaxed sm:text-base"
              >
                {isZh
                  ? "翻转机身即可通过背部 Glyph 灯带直觉读取倒计时、打车抵达与快充进度；点亮屏幕则是纯粹黑白 OLED 视界、点阵小组件与克制的信号红实时提示。"
                  : "Flip your phone face down to track timers, ride arrivals, and 45W charge level directly on the rear Glyph strips—then wake to pure OLED clarity, dot-matrix widgets, and disciplined red telemetry."}
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <NothingButton
                  variant="solid"
                  size="lg"
                  onClick={() => {
                    setGlyphMode("essential");
                    setIsPlaying(true);
                  }}
                >
                  <NothingIcon icon={Bell} size="sm" />
                  <span>{isZh ? "测试 Essential 亮灯" : "TEST ESSENTIAL LED"}</span>
                </NothingButton>
                <NothingButton
                  variant="outline"
                  shape="key"
                  size="lg"
                  onClick={() => {
                    setGlyphMode("uber");
                    setProgress(64);
                    setIsPlaying(true);
                  }}
                >
                  <NothingIcon icon={Car} size="sm" />
                  <span>{isZh ? "模拟行程进度灯" : "PREVIEW RIDE PROGRESS"}</span>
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
                <span>FLIP TO GLYPH</span>
              </div>
            </div>
          </NothingWidgetTile>

          {/* Interactive Rear-Panel Glyph Interface Console */}
          <NothingWidgetTile className="flex min-w-0 flex-col justify-between gap-4 p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[10px] tracking-[0.14em] uppercase"
                >
                  GLYPH INTERFACE // LIVE HARDWARE
                </div>
                <h2 className="mt-0.5 text-base font-semibold">
                  {isZh ? "交互式背部灯带控制台" : "Interactive Rear-Panel Glyph LEDs"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isZh ? "播放或暂停灯带" : "Play or pause Glyph animation"}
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

            {/* Interactive SVG Rear Panel */}
            <GlyphRearPanelSvg
              mode={glyphMode}
              onSelectMode={(next) => {
                setGlyphMode(next);
                setIsPlaying(true);
              }}
              brightness={brightness}
              progress={progress}
              phase={phase}
              isPlaying={isPlaying}
              isZh={isZh}
            />

            {/* Pattern Zone Selector Pills */}
            <div className="flex flex-wrap gap-1.5">
              {zoneOptions.map((item) => {
                const active = item.id === glyphMode;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setGlyphMode(item.id);
                      setIsPlaying(true);
                    }}
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      backgroundColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-surface-elevated)",
                      color: active ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                      borderColor: active ? "var(--nth-invert-bg)" : "var(--nth-border)",
                    }}
                    className="nth-snap inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[11px] font-medium uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                  >
                    <NothingIcon icon={item.icon} size="xs" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Synchronized Sound-to-Light Spectrum + Sliders */}
            <div
              style={{
                backgroundColor: "var(--nth-bg)",
                borderColor: "var(--nth-border)",
              }}
              className="space-y-3 rounded-[18px] border p-3.5"
            >
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="flex items-center justify-between text-[10px] uppercase"
              >
                <span>{isZh ? "声光同步脉冲" : "SOUND-TO-LIGHT SYNC"}</span>
                <span className="tabular-nums">{currentMeta.hz}</span>
              </div>
              <div className="flex h-8 items-end justify-between gap-1.5">
                {activeProfile.map((baseHeight, idx) => {
                  const animated = isPlaying
                    ? Math.max(
                        14,
                        Math.min(100, activeProfile[(idx + phase) % activeProfile.length])
                      )
                    : baseHeight;
                  const isPeak =
                    animated >= 90 && (glyphMode === "essential" || glyphMode === "uber");
                  return (
                    <div
                      key={idx}
                      style={{
                        height: `${animated}%`,
                        backgroundColor: isPeak ? "var(--nth-signal)" : "var(--nth-ink)",
                        opacity: Math.max(0.25, brightness / 100),
                      }}
                      className="nth-eq-bar flex-1 rounded-full"
                    />
                  );
                })}
              </div>

              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="space-y-1">
                  <div
                    style={{ fontFamily: "var(--nth-font-mono)" }}
                    className="flex items-center justify-between text-[10px] uppercase"
                  >
                    <span
                      style={{ color: "var(--nth-ink-secondary)" }}
                      className="inline-flex items-center gap-1"
                    >
                      <NothingIcon icon={Sliders} size="xs" />
                      {isZh ? "灯珠亮度" : "LUMINANCE"}
                    </span>
                    <span className="font-semibold tabular-nums">{brightness}%</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={100}
                    value={brightness}
                    onChange={(e) => setBrightness(Number(e.target.value))}
                    aria-label={isZh ? "调节 Glyph 亮度" : "Adjust Glyph brightness"}
                    style={{ accentColor: "var(--nth-signal)" }}
                    className="h-2 w-full cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div
                    style={{ fontFamily: "var(--nth-font-mono)" }}
                    className="flex items-center justify-between text-[10px] uppercase"
                  >
                    <span style={{ color: "var(--nth-ink-secondary)" }}>
                      {isZh ? "进度刻度" : "STRIP PROGRESS"}
                    </span>
                    <span className="font-semibold tabular-nums">{progress}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={progress}
                    onChange={(e) => setProgress(Number(e.target.value))}
                    aria-label={isZh ? "调节进度条比例" : "Adjust Glyph progress level"}
                    style={{ accentColor: "var(--nth-signal)" }}
                    className="h-2 w-full cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </NothingWidgetTile>
        </section>

        {/* Hardware Specification Dot-Matrix Grid */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {hardwareSpecs.map((spec) => (
            <NothingWidgetTile
              key={spec.matrix}
              dottedBorder={spec.signal}
              className="flex min-w-0 flex-col justify-between gap-4 p-5"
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
                  <NothingIcon icon={Cpu} size="xs" className="text-[var(--nth-ink-muted)]" />
                )}
              </div>

              <div className="py-1">
                <DotMatrixDisplay
                  value={spec.matrix}
                  height={28}
                  signalChars={spec.signal ? "E" : ""}
                />
              </div>

              <p style={{ color: "var(--nth-ink-secondary)" }} className="text-xs leading-relaxed">
                {spec.detail}
              </p>
            </NothingWidgetTile>
          ))}
        </section>

        {/* Connected Hardware Ecosystem Lineup */}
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
                  HARDWARE LINEUP // {activeNav.toUpperCase()} FOCUS
                </div>
                <h2 className="mt-1 text-lg font-semibold sm:text-xl">
                  {isZh ? "跨设备透明工业生态" : "Unified Transparent Hardware Ecosystem"}
                </h2>
              </div>
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[11px] uppercase"
              >
                03 UNITS READY
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {lineupItems.map((item) => {
                const isSelected = activeNav === item.category;
                return (
                  <div
                    key={item.code}
                    onClick={() => setActiveNav(item.category)}
                    style={{
                      backgroundColor: "var(--nth-bg)",
                      borderColor: isSelected ? "var(--nth-border-strong)" : "var(--nth-border)",
                    }}
                    className="flex min-w-0 cursor-pointer flex-col justify-between gap-4 rounded-[20px] border p-5 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          color: "var(--nth-ink-muted)",
                        }}
                        className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.1em] uppercase"
                      >
                        {isSelected ? (
                          <span
                            style={{ backgroundColor: "var(--nth-signal)" }}
                            className="h-1.5 w-1.5 rounded-full"
                          />
                        ) : null}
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
                        {isZh ? "已配对" : "SYNCED"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </NothingWidgetTile>
        </section>

        {/* Minimal Hardware Footer (nothing.tech layout) */}
        <footer
          style={{
            backgroundColor: "var(--nth-surface)",
            borderColor: "var(--nth-border)",
          }}
          className="rounded-[24px] border p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2.5">
                <NothingDotMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--nth-font-dot)" }}
                  className="text-sm font-semibold tracking-[0.12em] uppercase"
                >
                  NOTHING (R)
                </span>
              </div>
              <p
                style={{ color: "var(--nth-ink-secondary)" }}
                className="max-w-sm text-xs leading-relaxed"
              >
                {isZh
                  ? "订阅伦敦工程团队的 Nothing OS 版本推送、Glyph 开发者更新与新品发布通知。"
                  : "Join the London engineering list for Nothing OS firmware notes, Glyph SDK releases, and hardware drops."}
              </p>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2 sm:flex-row sm:items-end"
              >
                <div className="min-w-0 flex-1">
                  <NothingInput
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder={isZh ? "输入邮箱地址" : "EMAIL ADDRESS"}
                    aria-label={isZh ? "订阅邮箱" : "Newsletter email"}
                  />
                </div>
                <NothingButton type="submit" variant="solid" size="md">
                  {subscribed ? (
                    <>
                      <NothingIcon icon={Check} size="xs" />
                      <span>{isZh ? "已订阅" : "JOINED"}</span>
                    </>
                  ) : (
                    <span>{isZh ? "订阅" : "JOIN"}</span>
                  )}
                </NothingButton>
              </form>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
              {[
                {
                  heading: isZh ? "产品" : "PRODUCTS",
                  links: isZh
                    ? ["Phone (2a) Plus", "Phone (2)", "Ear (open)", "CMF by Nothing"]
                    : ["Phone (2a) Plus", "Phone (2)", "Ear (open)", "CMF by Nothing"],
                },
                {
                  heading: isZh ? "系统与社区" : "SOFTWARE",
                  links: isZh
                    ? ["Nothing OS 3.0", "Glyph SDK", "社区共创", "伦敦设计工作室"]
                    : ["Nothing OS 3.0", "Glyph SDK", "Community", "London Studio"],
                },
                {
                  heading: isZh ? "支持服务" : "SUPPORT",
                  links: isZh
                    ? ["保修查询", "维修网点", "固件下载", "联系客服"]
                    : ["Warranty", "Service Centers", "Firmware", "Contact Support"],
                },
              ].map((col) => (
                <div key={col.heading} className="space-y-2.5">
                  <div
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px] tracking-[0.14em] uppercase"
                  >
                    {col.heading}
                  </div>
                  <ul className="space-y-2 text-xs">
                    {col.links.map((label) => (
                      <li
                        key={label}
                        style={{ color: "var(--nth-ink-secondary)" }}
                        className="truncate"
                      >
                        {label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              fontFamily: "var(--nth-font-mono)",
              color: "var(--nth-ink-muted)",
            }}
            className="nth-dot-divider mt-7 flex flex-wrap items-center justify-between gap-2 pt-4 text-[10px] tracking-[0.1em] uppercase"
          >
            <span>LONDON · 51.5074° N, 0.1278° W</span>
            <span>NOTHING TECHNOLOGY LIMITED</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
