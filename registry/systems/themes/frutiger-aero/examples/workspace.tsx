import {
  CloudSun,
  Droplets,
  Fish,
  Home,
  Leaf,
  Sparkles,
  Sun,
  Thermometer,
  Waves,
  Wind,
  Zap,
} from "lucide-react";
import * as React from "react";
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

type EcoSceneId = "morning" | "solar" | "breeze" | "reef";
type DockTabId = "all" | "aquarium" | "climate" | "energy";

interface EcoScenePreset {
  id: EcoSceneId;
  zh: string;
  en: string;
  aqi: number;
  waterClarity: number;
  solarKw: number;
  humidity: number;
  tempC: number;
}

const SCENE_PRESETS: EcoScenePreset[] = [
  {
    id: "morning",
    zh: "晨露清氧",
    en: "Morning Dew",
    aqi: 14,
    waterClarity: 99.4,
    solarKw: 3.6,
    humidity: 56,
    tempC: 22,
  },
  {
    id: "solar",
    zh: "晴午发电",
    en: "Solar Peak",
    aqi: 18,
    waterClarity: 98.9,
    solarKw: 5.4,
    humidity: 48,
    tempC: 25,
  },
  {
    id: "breeze",
    zh: "海风循环",
    en: "Ocean Breeze",
    aqi: 11,
    waterClarity: 99.7,
    solarKw: 4.2,
    humidity: 52,
    tempC: 23,
  },
  {
    id: "reef",
    zh: "深海夜礁",
    en: "Night Reef",
    aqi: 15,
    waterClarity: 99.2,
    solarKw: 1.8,
    humidity: 58,
    tempC: 21,
  },
];

interface SmartTile {
  id: string;
  category: Exclude<DockTabId, "all">;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tone: FrtOrbTone;
  name: { zh: string; en: string };
  watts: number;
  statusOn: { zh: string; en: string };
  statusOff: { zh: string; en: string };
}

const SMART_TILES: SmartTile[] = [
  {
    id: "filter",
    category: "aquarium",
    icon: Droplets,
    tone: "aqua",
    name: { zh: "活水循环过滤", en: "Aqua Bio-Filter" },
    watts: 24,
    statusOn: { zh: "240 L/h · 晶澈运行", en: "240 L/h · Crystal Flow" },
    statusOff: { zh: "待机保温", en: "Standby" },
  },
  {
    id: "reef-led",
    category: "aquarium",
    icon: Fish,
    tone: "aurora",
    name: { zh: "珊瑚缸日光谱", en: "Reef Aquarium LED" },
    watts: 38,
    statusOn: { zh: "10000K 水波节律", en: "10000K Shimmer" },
    statusOff: { zh: "已熄灭", en: "Lights Off" },
  },
  {
    id: "mist",
    category: "climate",
    icon: Leaf,
    tone: "meadow",
    name: { zh: "温室微雾加湿", en: "Botanical Mist" },
    watts: 18,
    statusOn: { zh: "湿度锁定 54%", en: "Locked at 54% RH" },
    statusOff: { zh: "暂停喷雾", en: "Paused" },
  },
  {
    id: "breeze",
    category: "climate",
    icon: Wind,
    tone: "sky",
    name: { zh: "新风负离子", en: "Ion Air Breeze" },
    watts: 32,
    statusOn: { zh: "森林微风 · 静音", en: "Forest Quiet Breeze" },
    statusOff: { zh: "关闭", en: "Off" },
  },
  {
    id: "solar-grid",
    category: "energy",
    icon: Sun,
    tone: "amber",
    name: { zh: "屋顶玻璃光伏", en: "Skylight Solar Grid" },
    watts: 0,
    statusOn: { zh: "余电回充储能电池", en: "Charging Eco Battery" },
    statusOff: { zh: "仅直供", en: "Direct Only" },
  },
  {
    id: "hydro-grow",
    category: "energy",
    icon: Zap,
    tone: "meadow",
    name: { zh: "水培植物补光", en: "Hydroponic Glow" },
    watts: 28,
    statusOn: { zh: "全光谱生态节律", en: "Eco Spectrum Active" },
    statusOff: { zh: "休眠", en: "Sleeping" },
  },
];

export default function FrutigerAeroWorkspaceExample({ locale = "zh" }: { locale?: FrtLocale }) {
  const isZh = locale === "zh";

  const [sceneId, setSceneId] = React.useState<EcoSceneId>("morning");
  const [dockTab, setDockTab] = React.useState<DockTabId>("all");
  const [tileStates, setTileStates] = React.useState<Record<string, boolean>>({
    filter: true,
    "reef-led": true,
    mist: true,
    breeze: true,
    "solar-grid": true,
    "hydro-grow": false,
  });

  const activeScene = SCENE_PRESETS.find((s) => s.id === sceneId) ?? SCENE_PRESETS[0];

  const toggleTile = (id: string) => {
    setTileStates((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleTiles =
    dockTab === "all" ? SMART_TILES : SMART_TILES.filter((t) => t.category === dockTab);

  const totalWatts = SMART_TILES.reduce((acc, t) => acc + (tileStates[t.id] ? t.watts : 0), 0);

  return (
    <FrtShell gloss="full" bubbles className="min-h-[700px]">
      <div className="mx-auto max-w-[1260px] space-y-4 px-3 py-4 sm:px-6 sm:py-5">
        {/* Immersive Eco-Smart Home Status Header */}
        <header className="frt-aero-card flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FrtGlossyOrb icon={Home} tone="meadow" size="sm" />
            <div className="min-w-0">
              <div className="frt-font-display truncate text-sm font-extrabold text-[var(--frt-ink)]">
                AeroHome Atrium
              </div>
              <div className="truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                {isZh ? "阳光生态温室与水族智能中枢" : "Eco-Smart Home & Weather Aquarium Hub"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="frt-gel-pearl inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
              <Sun size={13} className="relative z-10" />
              <span className="relative z-10">{activeScene.solarKw} kW</span>
            </span>
            <span className="frt-gel-meadow inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
              <span className="relative z-10">
                {isZh ? `负载 ${totalWatts} W` : `Draw ${totalWatts} W`}
              </span>
            </span>
          </div>
        </header>

        {/* Scene Switcher & Live Environmental Telemetry */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: Weather Aquarium & Live Air/Water Purity Gauges */}
          <FrtAeroWindow
            title={isZh ? "空气与水族纯度遥测" : "Air & Water Purity Aquarium"}
            subtitle={
              isZh
                ? `当前情景：${activeScene.zh} · 实时负载 ${totalWatts} W`
                : `Active Scene: ${activeScene.en} · Live Draw ${totalWatts} W`
            }
            icon={Waves}
            orbTone="aqua"
            className="min-w-0 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Scene Preset Gel Pill Strip */}
              <div className="flex flex-wrap gap-1.5">
                {SCENE_PRESETS.map((sc) => (
                  <FrtGelButton
                    key={sc.id}
                    size="sm"
                    variant={sceneId === sc.id ? "aqua" : "pearl"}
                    onClick={() => setSceneId(sc.id)}
                  >
                    {isZh ? sc.zh : sc.en}
                  </FrtGelButton>
                ))}
              </div>

              {/* Luminous Weather Aquarium Hero Badge */}
              <div
                style={{ background: "var(--frt-hero-band)" }}
                className="relative overflow-hidden rounded-2xl border border-white/75 p-4 text-white shadow-lg"
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: "var(--frt-glass-chip)" }}
                  className="pointer-events-none absolute -top-6 -right-6 h-24 w-24 rounded-full blur-xl"
                />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold opacity-90">
                      <CloudSun size={14} />
                      <span>{isZh ? "晴空微风 · 生态温室" : "SUNNY BREEZE · ECO ATRIUM"}</span>
                    </div>
                    <div
                      style={{ textShadow: "var(--frt-gel-text-shadow)" }}
                      className="frt-font-display mt-1 text-3xl font-extrabold"
                    >
                      {activeScene.tempC}°C
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-right text-[11px] font-bold">
                    <div
                      style={{ backgroundColor: "var(--frt-glass-chip)" }}
                      className="min-w-0 rounded-xl border border-white/40 px-2.5 py-1.5 backdrop-blur-sm"
                    >
                      <div className="opacity-85">AQI</div>
                      <div className="text-sm">
                        {activeScene.aqi} · {isZh ? "优" : "Pure"}
                      </div>
                    </div>
                    <div
                      style={{ backgroundColor: "var(--frt-glass-chip)" }}
                      className="min-w-0 rounded-xl border border-white/40 px-2.5 py-1.5 backdrop-blur-sm"
                    >
                      <div className="opacity-85">{isZh ? "光伏" : "Solar"}</div>
                      <div className="text-sm">{activeScene.solarKw} kW</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Glossy Liquid-Fill Purity Gauges */}
              <FrtGlassCard className="space-y-3.5">
                <FrtPurityGauge
                  label={isZh ? "空气洁净度 (Air Purity)" : "Air Purity Index"}
                  valueText={`${100 - Math.round(activeScene.aqi / 3)}%`}
                  percent={100 - Math.round(activeScene.aqi / 3)}
                  tone="meadow"
                />
                <FrtPurityGauge
                  label={isZh ? "水族活水清澈度 (Water Clarity)" : "Aquarium Water Clarity"}
                  valueText={`${activeScene.waterClarity}%`}
                  percent={activeScene.waterClarity}
                  tone="aqua"
                />
                <FrtPurityGauge
                  label={isZh ? "屋顶太阳能储电 (Solar Yield)" : "Solar Reserve Charge"}
                  valueText={`${Math.round((activeScene.solarKw / 6) * 100)}%`}
                  percent={(activeScene.solarKw / 6) * 100}
                  tone="sky"
                />
                <FrtPurityGauge
                  label={isZh ? "室内露点湿度 (Humidity)" : "Atrium Humidity"}
                  valueText={`${activeScene.humidity}%`}
                  percent={activeScene.humidity}
                  tone="aqua"
                />
              </FrtGlassCard>
            </div>
          </FrtAeroWindow>

          {/* RIGHT: Glossy Gel Smart-Home Control Tiles */}
          <FrtAeroWindow
            title={isZh ? "生态家居设备控制台" : "Eco Smart-Home Devices"}
            subtitle={
              isZh
                ? "点击任意设备卡片即时开关并重新计算绿电功耗"
                : "Tap any device tile to toggle power and recalculate green draw"
            }
            icon={Home}
            orbTone="meadow"
            headerRight={
              <span className="frt-gel-meadow inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold">
                <span className="relative z-10">
                  {Object.values(tileStates).filter(Boolean).length}/{SMART_TILES.length}{" "}
                  {isZh ? "在线" : "ON"}
                </span>
              </span>
            }
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleTiles.map((tile) => {
                  const isOn = Boolean(tileStates[tile.id]);
                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => toggleTile(tile.id)}
                      className={`${
                        isOn
                          ? tile.tone === "meadow"
                            ? "frt-gel-meadow"
                            : "frt-gel-aqua"
                          : "frt-aero-card"
                      } flex min-w-0 cursor-pointer items-center justify-between gap-3 rounded-2xl p-3.5 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]`}
                    >
                      <div className="relative z-10 flex min-w-0 items-center gap-3">
                        <FrtGlossyOrb icon={tile.icon} tone={tile.tone} size="md" />
                        <div className="min-w-0">
                          <div
                            className={`frt-font-display truncate text-xs font-bold sm:text-sm ${
                              isOn ? "text-white" : "text-[var(--frt-ink)]"
                            }`}
                          >
                            {isZh ? tile.name.zh : tile.name.en}
                          </div>
                          <div
                            className={`mt-0.5 truncate text-[11px] font-medium ${
                              isOn ? "text-white/90" : "text-[var(--frt-ink-muted)]"
                            }`}
                          >
                            {isOn
                              ? isZh
                                ? tile.statusOn.zh
                                : tile.statusOn.en
                              : isZh
                                ? tile.statusOff.zh
                                : tile.statusOff.en}
                          </div>
                        </div>
                      </div>

                      <div className="relative z-10 flex shrink-0 flex-col items-end gap-1">
                        <span
                          style={isOn ? { backgroundColor: "var(--frt-glass-chip)" } : undefined}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            isOn
                              ? "text-white"
                              : "border border-[var(--frt-well-border)] text-[var(--frt-ink-muted)]"
                          }`}
                        >
                          {isOn ? "ON" : "OFF"}
                        </span>
                        <span
                          className={`text-[10px] font-semibold ${
                            isOn ? "text-white/85" : "text-[var(--frt-ink-muted)]"
                          }`}
                        >
                          {tile.watts > 0 ? `${tile.watts}W` : "+5.4kW"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Eco Energy Summary Strip */}
              <FrtGlassCard className="flex flex-wrap items-center justify-between gap-3 p-3.5 text-xs">
                <div className="flex min-w-0 items-center gap-2.5">
                  <FrtGlossyOrb icon={Thermometer} tone="sky" size="sm" />
                  <div className="min-w-0">
                    <div className="font-bold text-[var(--frt-ink)]">
                      {isZh ? "净零绿电平衡状态" : "Net-Zero Green Balance"}
                    </div>
                    <div className="text-[11px] text-[var(--frt-ink-muted)]">
                      {isZh
                        ? `光伏产出 ${activeScene.solarKw} kW · 当前设备耗电 ${totalWatts} W`
                        : `Solar yield ${activeScene.solarKw} kW · Active devices ${totalWatts} W`}
                    </div>
                  </div>
                </div>
                <FrtGelButton
                  size="sm"
                  variant="meadow"
                  onClick={() =>
                    setTileStates({
                      filter: true,
                      "reef-led": true,
                      mist: true,
                      breeze: true,
                      "solar-grid": true,
                      "hydro-grow": true,
                    })
                  }
                >
                  <Sparkles size={13} />
                  <span>{isZh ? "一键开启全部" : "Enable All Devices"}</span>
                </FrtGelButton>
              </FrtGlassCard>
            </div>
          </FrtAeroWindow>
        </div>

        {/* Floating Translucent Aero Bottom Dock */}
        <div className="flex justify-center pt-1">
          <nav
            aria-label={isZh ? "悬浮生态分类停靠栏" : "Floating Eco Category Dock"}
            className="frt-aero-window flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full px-3.5 py-2"
          >
            {(
              [
                { id: "all", icon: Home, zh: "全部概览", en: "Overview" },
                { id: "aquarium", icon: Fish, zh: "活水水族", en: "Aquarium" },
                { id: "climate", icon: Wind, zh: "空气气候", en: "Climate" },
                { id: "energy", icon: Sun, zh: "绿电光伏", en: "Energy" },
              ] as const
            ).map((item) => {
              const active = dockTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDockTab(item.id)}
                  className={`${
                    active ? "frt-gel-aqua" : "frt-gel-pearl"
                  } inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]`}
                >
                  <item.icon size={14} className="relative z-10 shrink-0" />
                  <span className="relative z-10">{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </FrtShell>
  );
}
