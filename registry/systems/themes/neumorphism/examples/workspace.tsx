import {
  Blinds,
  Droplets,
  Fan,
  Flame,
  Home,
  LampDesk,
  Leaf,
  Minus,
  Moon,
  Plus,
  Snowflake,
  Sparkles,
  Sun,
  Thermometer,
  Wind,
  Zap,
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
  NeuToggle,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type RoomId = "living" | "studio" | "bedroom" | "terrace";
type ClimateMode = "auto" | "cool" | "heat" | "eco";
type ScenePreset = "focus" | "cinema" | "sleep" | "away";

interface RoomState {
  temp: number;
  humidity: number;
  aqi: number;
  mode: ClimateMode;
  lamp: boolean;
  purifier: boolean;
  blinds: boolean;
  floorHeat: boolean;
  dimmer: number;
  warmth: number; // Kelvin 2700-6500
  fanSpeed: number;
}

const INITIAL_ROOMS: Record<RoomId, RoomState> = {
  living: {
    temp: 22.5,
    humidity: 48,
    aqi: 16,
    mode: "auto",
    lamp: true,
    purifier: true,
    blinds: false,
    floorHeat: false,
    dimmer: 74,
    warmth: 3600,
    fanSpeed: 42,
  },
  studio: {
    temp: 21.0,
    humidity: 44,
    aqi: 12,
    mode: "cool",
    lamp: true,
    purifier: true,
    blinds: true,
    floorHeat: false,
    dimmer: 88,
    warmth: 5000,
    fanSpeed: 55,
  },
  bedroom: {
    temp: 20.5,
    humidity: 52,
    aqi: 14,
    mode: "eco",
    lamp: false,
    purifier: true,
    blinds: true,
    floorHeat: true,
    dimmer: 25,
    warmth: 2800,
    fanSpeed: 20,
  },
  terrace: {
    temp: 24.0,
    humidity: 58,
    aqi: 22,
    mode: "auto",
    lamp: true,
    purifier: false,
    blinds: false,
    floorHeat: false,
    dimmer: 60,
    warmth: 3100,
    fanSpeed: 30,
  },
};

export default function NeumorphismWorkspaceExample({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";

  const [activeRoom, setActiveRoom] = React.useState<RoomId>("living");
  const [rooms, setRooms] = React.useState<Record<RoomId, RoomState>>(INITIAL_ROOMS);
  const [activePreset, setActivePreset] = React.useState<ScenePreset>("focus");

  const room = rooms[activeRoom];

  const updateRoom = (patch: Partial<RoomState>) => {
    setRooms((prev) => ({
      ...prev,
      [activeRoom]: { ...prev[activeRoom], ...patch },
    }));
  };

  const applyScenePreset = (preset: ScenePreset) => {
    setActivePreset(preset);
    const map: Record<ScenePreset, Partial<RoomState>> = {
      focus: {
        temp: 21.5,
        mode: "auto",
        lamp: true,
        purifier: true,
        blinds: false,
        floorHeat: false,
        dimmer: 86,
        warmth: 5200,
        fanSpeed: 48,
      },
      cinema: {
        temp: 22.0,
        mode: "eco",
        lamp: true,
        purifier: true,
        blinds: true,
        floorHeat: false,
        dimmer: 22,
        warmth: 2900,
        fanSpeed: 25,
      },
      sleep: {
        temp: 20.0,
        mode: "eco",
        lamp: false,
        purifier: true,
        blinds: true,
        floorHeat: true,
        dimmer: 10,
        warmth: 2700,
        fanSpeed: 15,
      },
      away: {
        temp: 25.0,
        mode: "eco",
        lamp: false,
        purifier: false,
        blinds: true,
        floorHeat: false,
        dimmer: 0,
        warmth: 3500,
        fanSpeed: 0,
      },
    };
    updateRoom(map[preset]);
  };

  const adjustTemp = (delta: number) => {
    const next = Math.round(Math.min(28, Math.max(16, room.temp + delta)) * 2) / 2;
    updateRoom({ temp: next });
  };

  // Live power calculation (watts)
  const watts =
    (room.lamp ? Math.round(6 + room.dimmer * 0.24) : 0) +
    (room.purifier ? Math.round(14 + room.fanSpeed * 0.35) : 0) +
    (room.blinds ? 4 : 0) +
    (room.floorHeat ? 320 : 0) +
    (room.mode === "cool" ? 180 : room.mode === "heat" ? 210 : room.mode === "auto" ? 65 : 22);

  // Circular thermostat arc geometry (16°C -> 28°C mapped to 0..1)
  const tempPct = (room.temp - 16) / (28 - 16);
  const arcRadius = 86;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const sweepFraction = 0.75; // 270° gauge arc
  const activeArc = arcCircumference * sweepFraction * tempPct;
  const totalTrackArc = arcCircumference * sweepFraction;

  const modeTone =
    room.mode === "heat"
      ? "var(--neu-amber)"
      : room.mode === "eco"
        ? "var(--neu-teal)"
        : "var(--neu-accent)";

  const roomList: { id: RoomId; label: string; sub: string }[] = [
    { id: "living", label: isZh ? "客厅" : "Living", sub: `${rooms.living.temp.toFixed(1)}°` },
    { id: "studio", label: isZh ? "工作室" : "Studio", sub: `${rooms.studio.temp.toFixed(1)}°` },
    { id: "bedroom", label: isZh ? "主卧" : "Bedroom", sub: `${rooms.bedroom.temp.toFixed(1)}°` },
    { id: "terrace", label: isZh ? "露台" : "Terrace", sub: `${rooms.terrace.temp.toFixed(1)}°` },
  ];

  const scenes: { id: ScenePreset; label: string; icon: typeof Sun }[] = [
    { id: "focus", label: isZh ? "晨间专注" : "Morning Focus", icon: Sun },
    { id: "cinema", label: isZh ? "影院柔光" : "Cinema Warm", icon: Sparkles },
    { id: "sleep", label: isZh ? "静谧入眠" : "Sleep Quiet", icon: Moon },
    { id: "away", label: isZh ? "离家节能" : "Away Eco", icon: Leaf },
  ];

  return (
    <div className="neu-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Smart Home Deck Header */}
        <header className="neu-flat flex flex-wrap items-center justify-between gap-4 rounded-[22px] px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="neu-convex flex h-10 w-10 items-center justify-center rounded-[14px]">
              <NeuMark className="h-6 w-6 text-[var(--neu-ink-strong)]" />
            </div>
            <div>
              <h1
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-base font-extrabold text-[var(--neu-ink-strong)]"
              >
                {isZh ? "素境智控台 · Solis Home" : "Solis Smart Climate Deck"}
              </h1>
              <p className="text-xs text-[var(--neu-ink-muted)]">
                {isZh ? "4 个在线空间 · 本地零云端延迟" : "4 active zones · Local Matter bridge"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <NeuBadge led="teal">
              <Zap size={12} className="text-[var(--neu-teal)]" />
              <span style={{ fontFamily: "var(--neu-font-mono)" }} className="tabular-nums">
                {watts}W
              </span>
            </NeuBadge>
            <NeuBadge led="accent">
              <Droplets size={12} className="text-[var(--neu-accent)]" />
              <span style={{ fontFamily: "var(--neu-font-mono)" }} className="tabular-nums">
                {room.humidity}%
              </span>
            </NeuBadge>
            <NeuBadge led="teal">
              AQI <span style={{ fontFamily: "var(--neu-font-mono)" }}>{room.aqi}</span>
            </NeuBadge>
          </div>
        </header>

        {/* Room Zone Selector Pills */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {roomList.map((r) => {
            const active = r.id === activeRoom;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveRoom(r.id)}
                className={`neu-focusable flex cursor-pointer items-center justify-between rounded-[18px] px-4 py-3 text-left transition-all duration-180 ${
                  active ? "neu-inset" : "neu-pressable"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <NeuIcon icon={Home} size="sm" active={active} />
                  <span className="text-sm font-bold text-[var(--neu-ink-strong)]">{r.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="text-xs font-semibold tabular-nums text-[var(--neu-ink-secondary)]"
                  >
                    {r.sub}
                  </span>
                  <NeuLedDot tone={active ? "accent" : "off"} size="xs" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Main Deck Grid: Left Thermostat Dial + Right Device Toggles & Sliders */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Tactile Circular Temperature Dial */}
          <NeuSurface
            relief="flat"
            depth="lg"
            className="flex flex-col justify-between space-y-6 rounded-[28px] p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <NeuIcon icon={Thermometer} size="md" active />
                <h2
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-base font-bold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? "精密恒温旋盘" : "Climate Thermostat"}
                </h2>
              </div>
              <NeuBadge
                led={room.mode === "heat" ? "amber" : room.mode === "eco" ? "teal" : "accent"}
              >
                {room.mode.toUpperCase()}
              </NeuBadge>
            </div>

            {/* Interactive SVG Gauge Dial */}
            <div className="flex flex-col items-center justify-center py-2">
              <div className="neu-concave relative flex h-56 w-56 items-center justify-center rounded-full sm:h-64 sm:w-64">
                <svg
                  viewBox="0 0 210 210"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <g transform="rotate(135 105 105)">
                    <circle
                      cx="105"
                      cy="105"
                      r={arcRadius}
                      fill="none"
                      stroke="var(--neu-divider)"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${totalTrackArc} ${arcCircumference}`}
                    />
                    <circle
                      cx="105"
                      cy="105"
                      r={arcRadius}
                      fill="none"
                      stroke={modeTone}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${activeArc} ${arcCircumference}`}
                      style={{
                        transition:
                          "stroke-dasharray 300ms var(--neu-ease-press), stroke 200ms ease",
                      }}
                    />
                  </g>
                </svg>

                {/* Convex Center Readout Hub */}
                <div className="neu-convex flex h-36 w-36 flex-col items-center justify-center rounded-full sm:h-40 sm:w-40">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[var(--neu-ink-muted)]">
                    {isZh ? "目标温度" : "TARGET"}
                  </span>
                  <div
                    style={{ fontFamily: "var(--neu-font-mono)" }}
                    className="mt-0.5 text-4xl font-extrabold tabular-nums text-[var(--neu-ink-strong)]"
                  >
                    {room.temp.toFixed(1)}°
                  </div>
                  <span className="mt-1 text-[11px] font-medium text-[var(--neu-ink-secondary)]">
                    {isZh
                      ? `室内实测 ${(room.temp - 0.3).toFixed(1)}°C`
                      : `Current ${(room.temp - 0.3).toFixed(1)}°C`}
                  </span>
                </div>
              </div>

              {/* Tactile - / + Dial Stepper Buttons */}
              <div className="mt-5 flex items-center gap-5">
                <NeuButton
                  iconOnly
                  size="md"
                  variant="convex"
                  aria-label={isZh ? "降低温度" : "Decrease temperature"}
                  onClick={() => adjustTemp(-0.5)}
                >
                  <NeuIcon icon={Minus} size="md" />
                </NeuButton>
                <div
                  style={{ fontFamily: "var(--neu-font-mono)" }}
                  className="neu-inset-sm rounded-full px-4 py-1.5 text-xs font-bold tabular-nums text-[var(--neu-ink-secondary)]"
                >
                  16°C — 28°C
                </div>
                <NeuButton
                  iconOnly
                  size="md"
                  variant="convex"
                  aria-label={isZh ? "升高温度" : "Increase temperature"}
                  onClick={() => adjustTemp(0.5)}
                >
                  <NeuIcon icon={Plus} size="md" active />
                </NeuButton>
              </div>
            </div>

            {/* Climate Mode Switcher */}
            <div className="flex justify-center">
              <NeuSegmentedControl
                value={room.mode}
                onChange={(m) => updateRoom({ mode: m })}
                options={[
                  { value: "auto", label: isZh ? "自动" : "Auto" },
                  { value: "cool", label: isZh ? "制冷" : "Cool" },
                  { value: "heat", label: isZh ? "暖风" : "Heat" },
                  { value: "eco", label: isZh ? "节能" : "Eco" },
                ]}
              />
            </div>
          </NeuSurface>

          {/* RIGHT: Devices Grid + Recessed Sliders + Room Scene Presets */}
          <div className="space-y-6 lg:col-span-7">
            {/* Room Scene Presets */}
            <NeuSurface relief="flat" className="rounded-[24px] p-5">
              <div className="mb-3.5 flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-sm font-bold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? "一键房间氛围场景" : "One-Tap Room Scenes"}
                </h2>
                <span className="text-[11px] font-medium text-[var(--neu-ink-muted)]">
                  {isZh ? "联动温度、色温与设备" : "Syncs climate, light & devices"}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {scenes.map((sc) => {
                  const active = activePreset === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => applyScenePreset(sc.id)}
                      className={`neu-focusable flex cursor-pointer flex-col items-center gap-2 rounded-[16px] px-3 py-3 text-center transition-all duration-180 ${
                        active ? "neu-inset-sm" : "neu-pressable"
                      }`}
                    >
                      <NeuIcon
                        icon={sc.icon}
                        size="md"
                        active={active}
                        tone={sc.id === "away" ? "teal" : sc.id === "cinema" ? "amber" : "accent"}
                      />
                      <span className="text-xs font-semibold text-[var(--neu-ink-strong)]">
                        {sc.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </NeuSurface>

            {/* Extruded Device Toggle Tiles */}
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  key: "lamp" as const,
                  icon: LampDesk,
                  title: isZh ? "主氛围灯带" : "Ambient Lighting",
                  sub: room.lamp ? `${room.dimmer}% · ${room.warmth}K` : isZh ? "已关闭" : "Off",
                  checked: room.lamp,
                  tone: "accent" as const,
                  onToggle: (v: boolean) => updateRoom({ lamp: v }),
                },
                {
                  key: "purifier" as const,
                  icon: Wind,
                  title: isZh ? "HEPA 新风净化" : "HEPA Air Purifier",
                  sub: room.purifier
                    ? `AQI ${room.aqi} · ${room.fanSpeed}%`
                    : isZh
                      ? "待机中"
                      : "Standby",
                  checked: room.purifier,
                  tone: "teal" as const,
                  onToggle: (v: boolean) => updateRoom({ purifier: v }),
                },
                {
                  key: "blinds" as const,
                  icon: Blinds,
                  title: isZh ? "声学遮光帘" : "Acoustic Blinds",
                  sub: room.blinds
                    ? isZh
                      ? "已闭合遮光"
                      : "Closed · Quiet"
                    : isZh
                      ? "已展开采光"
                      : "Open · Daylight",
                  checked: room.blinds,
                  tone: "accent" as const,
                  onToggle: (v: boolean) => updateRoom({ blinds: v }),
                },
                {
                  key: "floorHeat" as const,
                  icon: Flame,
                  title: isZh ? "静音地暖回路" : "Radiant Floor Heat",
                  sub: room.floorHeat
                    ? isZh
                      ? "运行中 · 320W"
                      : "Active · 320W"
                    : isZh
                      ? "已关闭"
                      : "Off",
                  checked: room.floorHeat,
                  tone: "teal" as const,
                  onToggle: (v: boolean) => updateRoom({ floorHeat: v }),
                },
              ].map((dev) => (
                <NeuSurface
                  key={dev.key}
                  relief="flat"
                  className="flex items-center justify-between gap-3 rounded-[20px] p-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] ${
                        dev.checked ? "neu-inset-sm" : "neu-convex"
                      }`}
                    >
                      <NeuIcon icon={dev.icon} size="md" active={dev.checked} tone={dev.tone} />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--neu-ink-strong)]">
                        {dev.title}
                      </div>
                      <div
                        style={{ fontFamily: "var(--neu-font-mono)" }}
                        className="truncate text-xs text-[var(--neu-ink-muted)]"
                      >
                        {dev.sub}
                      </div>
                    </div>
                  </div>
                  <NeuToggle
                    checked={dev.checked}
                    onChange={dev.onToggle}
                    ariaLabel={dev.title}
                    tone={dev.tone}
                  />
                </NeuSurface>
              ))}
            </div>

            {/* Recessed Precision Sliders */}
            <NeuSurface relief="flat" className="space-y-4 rounded-[24px] p-5">
              <div className="flex items-center justify-between">
                <h3
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-sm font-bold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? "凹槽精密调光与风速" : "Recessed Precision Sliders"}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-[var(--neu-ink-muted)]">
                  <NeuIcon icon={room.mode === "cool" ? Snowflake : Fan} size="xs" active />
                  <span>{isZh ? "实时无级调节" : "Stepless"}</span>
                </div>
              </div>
              <NeuSlider
                label={isZh ? "照明亮度 (Dimmer)" : "Lighting Dimmer"}
                value={room.dimmer}
                min={0}
                max={100}
                onChange={(v) => updateRoom({ dimmer: v, lamp: v > 0 })}
                valueDisplay={`${room.dimmer}%`}
                tone="accent"
              />
              <NeuSlider
                label={isZh ? "灯带色温 (Warmth)" : "Color Temperature"}
                value={room.warmth}
                min={2700}
                max={6500}
                step={100}
                onChange={(v) => updateRoom({ warmth: v, lamp: true })}
                valueDisplay={`${room.warmth}K`}
                tone="amber"
              />
              <NeuSlider
                label={isZh ? "新风循环风速 (Airflow)" : "Purifier Fan Speed"}
                value={room.fanSpeed}
                min={0}
                max={100}
                onChange={(v) => updateRoom({ fanSpeed: v, purifier: v > 0 })}
                valueDisplay={`${room.fanSpeed}%`}
                tone="teal"
              />
            </NeuSurface>
          </div>
        </div>
      </div>
    </div>
  );
}
