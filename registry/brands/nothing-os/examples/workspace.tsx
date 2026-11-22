import * as React from "react";
import {
  BellOff,
  Bluetooth,
  Footprints,
  Headphones,
  Pause,
  Plane,
  Play,
  Radio,
  Sparkles,
  Wifi,
  Zap,
} from "lucide-react";
import {
  DotMatrixDisplay,
  DotMatrixIcon,
  NothingButton,
  NothingDotMark,
  NothingIcon,
  NothingSegmentedControl,
  NothingWidgetTile,
  type DotMatrixIconKind,
} from "../primitives";

type Locale = "zh" | "en";
type WeatherState = "sun" | "rain" | "wind";
type AncMode = "anc" | "transparency" | "off";
type EqPreset = "balanced" | "bass" | "voice";
type QuickToggleId = "wifi" | "bluetooth" | "glyph" | "hotspot" | "dnd" | "airplane";

const WEATHER_DATA: Record<
  WeatherState,
  {
    temp: string;
    labelZh: string;
    labelEn: string;
    humidity: string;
    wind: string;
    bars: number[];
    icon: DotMatrixIconKind;
  }
> = {
  sun: {
    temp: "22°",
    labelZh: "晴朗 · 伦敦",
    labelEn: "CLEAR · LONDON",
    humidity: "42%",
    wind: "8 KM/H",
    bars: [4, 5, 7, 7, 6, 5],
    icon: "sun",
  },
  rain: {
    temp: "14°",
    labelZh: "小雨 · 伦敦",
    labelEn: "DRIZZLE · LONDON",
    humidity: "86%",
    wind: "19 KM/H",
    bars: [6, 7, 7, 5, 4, 3],
    icon: "rain",
  },
  wind: {
    temp: "17°",
    labelZh: "清风 · 伦敦",
    labelEn: "BREEZY · LONDON",
    humidity: "58%",
    wind: "27 KM/H",
    bars: [3, 5, 6, 6, 7, 5],
    icon: "wind",
  },
};

const EQ_BASE: Record<EqPreset, number[]> = {
  balanced: [54, 62, 58, 66, 60, 52, 64, 56],
  bass: [92, 86, 74, 52, 46, 48, 54, 50],
  voice: [32, 44, 72, 88, 90, 76, 58, 42],
};

function BatteryGaugeRing({
  label,
  percent,
  charging,
  highlightSignal = false,
}: {
  label: string;
  percent: number;
  charging: boolean;
  highlightSignal?: boolean;
}) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percent / 100);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative flex h-20 w-20 items-center justify-center">
        <svg viewBox="0 0 76 76" className="h-full w-full -rotate-90" aria-hidden="true">
          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke="var(--nth-led-dim)"
            strokeWidth="5"
            strokeDasharray="3 3"
          />
          <circle
            cx="38"
            cy="38"
            r={radius}
            fill="none"
            stroke={
              highlightSignal || charging ? "var(--nth-signal)" : "var(--nth-ink)"
            }
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-300"
          />
        </svg>
        <div
          style={{ fontFamily: "var(--nth-font-mono)" }}
          className="absolute inset-0 flex flex-col items-center justify-center"
        >
          <span className="text-sm font-bold tabular-nums">{percent}%</span>
          {charging ? (
            <span
              style={{ backgroundColor: "var(--nth-signal)" }}
              className="nth-rec-blink mt-0.5 h-1.5 w-1.5 rounded-full"
            />
          ) : null}
        </div>
      </div>
      <span
        style={{
          fontFamily: "var(--nth-font-mono)",
          color: "var(--nth-ink-secondary)",
        }}
        className="text-[10px] tracking-[0.1em] uppercase"
      >
        {label}
      </span>
    </div>
  );
}

export default function NothingOsWorkspace({
  locale = "zh",
}: {
  locale?: Locale;
} = {}) {
  const isZh = locale === "zh";

  // Live Dot-Matrix Clock state
  const [use24h, setUse24h] = React.useState(true);
  const [secondsTick, setSecondsTick] = React.useState(41);
  const [cityIdx, setCityIdx] = React.useState(0);
  const cities = [
    { code: "LON", hour: 9, minute: 41 },
    { code: "SHA", hour: 17, minute: 41 },
    { code: "TYO", hour: 18, minute: 41 },
  ];

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsTick((s) => (s + 1) % 60);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const currentCity = cities[cityIdx];
  const displayHour = use24h
    ? String(currentCity.hour).padStart(2, "0")
    : String(((currentCity.hour + 11) % 12) + 1).padStart(2, "0");
  const clockStr = `${displayHour}:${String(currentCity.minute).padStart(2, "0")}`;

  // Weather Tile state
  const [weather, setWeather] = React.useState<WeatherState>("sun");
  const cycleWeather = () => {
    setWeather((w) => (w === "sun" ? "rain" : w === "rain" ? "wind" : "sun"));
  };
  const weatherInfo = WEATHER_DATA[weather];

  // Audio ANC & Equalizer state
  const [ancMode, setAncMode] = React.useState<AncMode>("anc");
  const [eqPreset, setEqPreset] = React.useState<EqPreset>("balanced");
  const [audioPlaying, setAudioPlaying] = React.useState(true);
  const [eqTick, setEqTick] = React.useState(0);

  React.useEffect(() => {
    if (!audioPlaying) return;
    const id = window.setInterval(() => setEqTick((t) => (t + 1) % 8), 160);
    return () => window.clearInterval(id);
  }, [audioPlaying]);

  // Battery Ring state
  const [charging, setCharging] = React.useState(true);
  const [deviceBattery, setDeviceBattery] = React.useState(86);

  React.useEffect(() => {
    if (!charging) return;
    const id = window.setInterval(() => {
      setDeviceBattery((b) => (b >= 100 ? 78 : b + 1));
    }, 1800);
    return () => window.clearInterval(id);
  }, [charging]);

  // Quick Hardware Toggles state
  const [quickToggles, setQuickToggles] = React.useState<Record<QuickToggleId, boolean>>({
    wifi: true,
    bluetooth: true,
    glyph: true,
    hotspot: false,
    dnd: false,
    airplane: false,
  });

  const flipToggle = (id: QuickToggleId) => {
    setQuickToggles((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (id === "airplane" && next.airplane) {
        next.wifi = false;
        next.bluetooth = false;
        next.hotspot = false;
      }
      return next;
    });
  };

  // Pedometer / Screen Time dot-bar readout
  const [activityView, setActivityView] = React.useState<"steps" | "focus">("steps");
  const stepCols =
    activityView === "steps"
      ? [3, 5, 4, 7, 6, 8, 5]
      : [4, 3, 2, 5, 3, 2, 2];
  const dayLabels = isZh
    ? ["一", "二", "三", "四", "五", "六", "日"]
    : ["M", "T", "W", "T", "F", "S", "S"];

  const toggleItems: {
    id: QuickToggleId;
    label: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[] = [
    { id: "wifi", label: isZh ? "无线网" : "WI-FI", icon: Wifi },
    { id: "bluetooth", label: isZh ? "蓝牙" : "BT 5.4", icon: Bluetooth },
    { id: "glyph", label: "GLYPH", icon: Sparkles },
    { id: "hotspot", label: isZh ? "热点" : "HOTSPOT", icon: Radio },
    { id: "dnd", label: isZh ? "勿扰" : "DND", icon: BellOff },
    { id: "airplane", label: isZh ? "飞行" : "FLIGHT", icon: Plane },
  ];

  const activeToggleCount = Object.values(quickToggles).filter(Boolean).length;

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-5 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top OS Status Bar */}
        <div
          style={{
            backgroundColor: "var(--nth-surface)",
            borderColor: "var(--nth-border)",
            fontFamily: "var(--nth-font-mono)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-full border px-4 py-2.5 text-[11px] uppercase"
        >
          <div className="flex items-center gap-2.5">
            <NothingDotMark className="h-5 w-5" />
            <span className="font-semibold tracking-[0.1em]">
              {isZh ? "组件主屏 // HOME GRID" : "WIDGET HOME GRID"}
            </span>
          </div>
          <div
            style={{ color: "var(--nth-ink-secondary)" }}
            className="flex flex-wrap items-center gap-3 tabular-nums"
          >
            <span>{isZh ? "11月22日 周日" : "SUN 22 NOV"}</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                style={{ backgroundColor: "var(--nth-signal)" }}
                className="h-1.5 w-1.5 rounded-full"
              />
              {activeToggleCount}/6 {isZh ? "硬件开启" : "ACTIVE"}
            </span>
            <span>{deviceBattery}%</span>
          </div>
        </div>

        {/* Modular Bento Grid */}
        <div className="grid gap-4 md:grid-cols-12">
          {/* 1. Live Interactive Dot-Matrix Clock Tile */}
          <NothingWidgetTile
            dotGrid
            className="flex flex-col justify-between gap-5 p-5 sm:p-6 md:col-span-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: "var(--nth-signal)" }}
                  className="nth-rec-blink h-2 w-2 rounded-full"
                />
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[11px] tracking-[0.12em] uppercase"
                >
                  {currentCity.code} // SEC {String(secondsTick).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setUse24h((v) => !v)}
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border)",
                    color: "var(--nth-ink)",
                  }}
                  className="nth-snap cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase"
                >
                  {use24h ? "24H" : "12H"}
                </button>
                <button
                  type="button"
                  onClick={() => setCityIdx((i) => (i + 1) % cities.length)}
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border)",
                    color: "var(--nth-ink)",
                  }}
                  className="nth-snap cursor-pointer rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase"
                >
                  {isZh ? "切换时区" : "ZONE"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center py-3">
              <DotMatrixDisplay
                value={clockStr}
                height={52}
                signalChars=":"
                dimColon={secondsTick % 2 === 1}
              />
            </div>

            <div
              style={{
                fontFamily: "var(--nth-font-mono)",
                color: "var(--nth-ink-secondary)",
              }}
              className="nth-dot-divider flex items-center justify-between pt-3 text-[11px] uppercase"
            >
              <span>{use24h ? "UTC+0" : currentCity.hour >= 12 ? "PM" : "AM"}</span>
              <span>{isZh ? "点阵步进同步" : "STEP-SYNCED CLOCK"}</span>
            </div>
          </NothingWidgetTile>

          {/* 2. Weather Dot-Matrix Tile */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-6 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                {isZh ? weatherInfo.labelZh : weatherInfo.labelEn}
              </span>
              <button
                type="button"
                onClick={cycleWeather}
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  backgroundColor: "var(--nth-invert-bg)",
                  color: "var(--nth-invert-ink)",
                }}
                className="nth-snap cursor-pointer rounded-full px-3 py-1 text-[10px] font-medium uppercase"
              >
                {isZh ? "切换天气" : "CYCLE"}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 py-1">
              <DotMatrixDisplay value={weatherInfo.temp} height={44} signalChars="°" />
              <div
                style={{
                  backgroundColor: "var(--nth-surface-elevated)",
                  borderColor: "var(--nth-border-dotted)",
                }}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dotted"
              >
                <DotMatrixIcon kind={weatherInfo.icon} size={34} />
              </div>
            </div>

            {/* 6-hour dot bar forecast */}
            <div className="space-y-2">
              <div className="flex items-end justify-between gap-2 px-1">
                {weatherInfo.bars.map((dots, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div className="flex flex-col-reverse gap-1">
                      {Array.from({ length: 7 }, (_, level) => (
                        <span
                          key={level}
                          style={{
                            backgroundColor:
                              level < dots
                                ? idx === 2
                                  ? "var(--nth-signal)"
                                  : "var(--nth-ink)"
                                : "var(--nth-led-dim)",
                          }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                      ))}
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        color: "var(--nth-ink-muted)",
                      }}
                      className="text-[9px] tabular-nums"
                    >
                      {10 + idx * 2}H
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-secondary)",
                }}
                className="nth-dot-divider flex items-center justify-between pt-2.5 text-[10px] uppercase"
              >
                <span>
                  {isZh ? "湿度" : "HUM"} {weatherInfo.humidity}
                </span>
                <span>
                  {isZh ? "风速" : "WIND"} {weatherInfo.wind}
                </span>
              </div>
            </div>
          </NothingWidgetTile>

          {/* 3. Quick Hardware Toggles Grid (48px Tactile Circles/Pills) */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-12 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                {isZh ? "硬件快捷开关" : "QUICK HARDWARE"}
              </span>
              <span
                style={{ fontFamily: "var(--nth-font-mono)", color: "var(--nth-ink-muted)" }}
                className="text-[10px]"
              >
                48PX
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 lg:grid-cols-2">
              {toggleItems.map((item) => {
                const on = quickToggles[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => flipToggle(item.id)}
                    style={{
                      backgroundColor: on
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-surface-elevated)",
                      color: on ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                      borderColor: on ? "var(--nth-invert-bg)" : "var(--nth-border)",
                    }}
                    className="nth-snap relative flex min-h-[60px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[20px] border p-2.5"
                  >
                    {/* Signal Red live indicator pip */}
                    <span
                      style={{
                        backgroundColor: on ? "var(--nth-signal)" : "var(--nth-led-dim)",
                      }}
                      className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full"
                    />
                    <NothingIcon icon={item.icon} size="md" />
                    <span
                      style={{ fontFamily: "var(--nth-font-mono)" }}
                      className="text-[10px] font-medium tracking-wider uppercase"
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </NothingWidgetTile>

          {/* 4. Audio Equalizer & Earbud ANC Control Tile */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-6 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border)",
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full border"
                >
                  <NothingIcon icon={Headphones} size="md" />
                </div>
                <div>
                  <div className="text-sm font-semibold">
                    {isZh ? "Ear (Acoustic) · 降噪均衡器" : "Ear (Acoustic) · ANC & EQ"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px] uppercase"
                  >
                    LDAC 990 KBPS //{" "}
                    {ancMode === "anc"
                      ? isZh
                        ? "深度降噪 -45DB"
                        : "ADAPTIVE ANC -45DB"
                      : ancMode === "transparency"
                        ? isZh
                          ? "环境通透模式"
                          : "TRANSPARENCY ON"
                        : isZh
                          ? "被动隔音"
                          : "PASSIVE OFF"}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setAudioPlaying((p) => !p)}
                aria-label={isZh ? "播放或暂停均衡器" : "Play or pause equalizer"}
                style={{
                  backgroundColor: audioPlaying
                    ? "var(--nth-invert-bg)"
                    : "var(--nth-surface-elevated)",
                  color: audioPlaying ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                  borderColor: "var(--nth-border)",
                }}
                className="nth-snap flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border"
              >
                <NothingIcon icon={audioPlaying ? Pause : Play} size="sm" />
              </button>
            </div>

            {/* ANC Segmented Capsule */}
            <NothingSegmentedControl
              value={ancMode}
              onChange={setAncMode}
              options={[
                { value: "anc", label: isZh ? "降噪 ANC" : "ANC" },
                { value: "transparency", label: isZh ? "通透" : "TRANS" },
                { value: "off", label: isZh ? "关闭" : "OFF" },
              ]}
            />

            {/* Live Stepped EQ Visualizer */}
            <div
              style={{
                backgroundColor: "var(--nth-bg)",
                borderColor: "var(--nth-border-dotted)",
              }}
              className="rounded-[18px] border border-dotted p-4"
            >
              <div className="flex h-20 items-end justify-between gap-2">
                {EQ_BASE[eqPreset].map((base, idx) => {
                  const wobble = audioPlaying
                    ? ((idx * 17 + eqTick * 19) % 28) - 14
                    : 0;
                  const level = Math.max(14, Math.min(100, base + wobble));
                  const isSignalPeak = level >= 88 && audioPlaying;
                  return (
                    <div key={idx} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
                      <div className="flex h-full w-full items-end justify-center">
                        <div
                          style={{
                            height: `${level}%`,
                            backgroundColor: isSignalPeak
                              ? "var(--nth-signal)"
                              : "var(--nth-ink)",
                          }}
                          className="nth-eq-bar w-full max-w-[14px] rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="mt-2 flex justify-between text-[9px] uppercase"
              >
                <span>32HZ</span>
                <span>125HZ</span>
                <span>500HZ</span>
                <span>2KHZ</span>
                <span>8KHZ</span>
              </div>
            </div>

            {/* EQ Preset Pills */}
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "balanced", label: isZh ? "平衡原音" : "BALANCED" },
                  { id: "bass", label: isZh ? "超重低音" : "MORE BASS" },
                  { id: "voice", label: isZh ? "人声增强" : "VOICE" },
                ] as { id: EqPreset; label: string }[]
              ).map((preset) => {
                const active = eqPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setEqPreset(preset.id)}
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      backgroundColor: active
                        ? "var(--nth-invert-bg)"
                        : "var(--nth-surface-elevated)",
                      color: active ? "var(--nth-invert-ink)" : "var(--nth-ink)",
                      borderColor: "var(--nth-border)",
                    }}
                    className="nth-snap cursor-pointer rounded-full border px-3 py-1.5 text-[10px] font-medium uppercase"
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </NothingWidgetTile>

          {/* 5. Battery Ring Widget */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-6 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <span
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[11px] tracking-[0.12em] uppercase"
              >
                {isZh ? "设备电量环" : "BATTERY RINGS"}
              </span>
              <NothingButton
                variant={charging ? "signal" : "outline"}
                size="sm"
                onClick={() => setCharging((c) => !c)}
              >
                <NothingIcon icon={Zap} size="xs" />
                <span>
                  {charging
                    ? isZh
                      ? "快充中"
                      : "CHARGING"
                    : isZh
                      ? "模拟充电"
                      : "CHARGE"}
                </span>
              </NothingButton>
            </div>

            <div className="grid grid-cols-3 gap-2 py-2">
              <BatteryGaugeRing
                label={isZh ? "主机" : "CORE"}
                percent={deviceBattery}
                charging={charging}
                highlightSignal={charging}
              />
              <BatteryGaugeRing
                label={isZh ? "充电盒" : "CASE"}
                percent={94}
                charging={false}
              />
              <BatteryGaugeRing
                label={isZh ? "耳机" : "BUDS"}
                percent={78}
                charging={false}
              />
            </div>

            <div
              style={{
                fontFamily: "var(--nth-font-mono)",
                color: "var(--nth-ink-secondary)",
              }}
              className="nth-dot-divider flex items-center justify-between pt-3 text-[10px] uppercase"
            >
              <span>{charging ? "PD 45W // +14M FULL" : "EST 18H 20M LEFT"}</span>
              <span>33.2°C</span>
            </div>
          </NothingWidgetTile>

          {/* 6. Pedometer & Screen Time Dot-Bar Readout */}
          <NothingWidgetTile className="flex flex-col justify-between gap-4 p-5 sm:p-6 md:col-span-12 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <NothingIcon icon={Footprints} size="sm" />
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    color: "var(--nth-ink-muted)",
                  }}
                  className="text-[11px] tracking-[0.1em] uppercase"
                >
                  {activityView === "steps"
                    ? isZh
                      ? "步数矩阵"
                      : "PEDOMETER"
                    : isZh
                      ? "专注时长"
                      : "SCREEN TIME"}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  setActivityView((v) => (v === "steps" ? "focus" : "steps"))
                }
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  backgroundColor: "var(--nth-surface-elevated)",
                  borderColor: "var(--nth-border)",
                  color: "var(--nth-ink)",
                }}
                className="nth-snap cursor-pointer rounded-full border px-2.5 py-1 text-[10px] uppercase"
              >
                {activityView === "steps"
                  ? isZh
                    ? "屏幕时间"
                    : "FOCUS"
                  : isZh
                    ? "步数"
                    : "STEPS"}
              </button>
            </div>

            <div className="py-1">
              <DotMatrixDisplay
                value={activityView === "steps" ? "8420" : "2H14M"}
                height={30}
                signalChars="H"
              />
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-secondary)",
                }}
                className="mt-1.5 text-[10px] uppercase"
              >
                {activityView === "steps"
                  ? isZh
                    ? "今日目标 84% // 10,000 步"
                    : "84% OF 10,000 DAILY GOAL"
                  : isZh
                    ? "较上周减少 32% 分心时间"
                    : "-32% DISTRACTION VS LAST WK"}
              </div>
            </div>

            {/* Stacked Circular Dot-Matrix Weekly Chart */}
            <div className="flex items-end justify-between gap-1.5 pt-1">
              {stepCols.map((count, idx) => (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div className="flex flex-col-reverse gap-1">
                    {Array.from({ length: 8 }, (_, row) => (
                      <span
                        key={row}
                        style={{
                          backgroundColor:
                            row < count
                              ? idx === 5
                                ? "var(--nth-signal)"
                                : "var(--nth-ink)"
                              : "var(--nth-led-dim)",
                        }}
                        className="h-2 w-2 rounded-full"
                      />
                    ))}
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[9px]"
                  >
                    {dayLabels[idx]}
                  </span>
                </div>
              ))}
            </div>
          </NothingWidgetTile>
        </div>
      </div>
    </div>
  );
}
