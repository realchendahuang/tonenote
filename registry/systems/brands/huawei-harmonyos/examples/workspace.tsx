import {
  Bluetooth,
  Car,
  Check,
  Headphones,
  Laptop,
  Lock,
  Monitor,
  Music2,
  Pause,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  Speaker,
  Sun,
  Tablet,
  Tv,
  Volume2,
  Watch,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  HarmonyRingMark,
  HmBadge,
  HmButton,
  HmCard,
  HmIcon,
  HmVerticalSlider,
} from "../primitives";

interface OrbitalDevice {
  id: string;
  name: string;
  role: { zh: string; en: string };
  streamLabel: { zh: string; en: string };
  battery: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  angleDeg: number;
}

const ORBIT_DEVICES: OrbitalDevice[] = [
  {
    id: "matepad",
    name: "MatePad Pro",
    role: { zh: "扩展屏幕与画板", en: "Extended Canvas" },
    streamLabel: { zh: "画面与键鼠协同", en: "Display & Cursor Sync" },
    battery: "94%",
    icon: Tablet,
    angleDeg: -60,
  },
  {
    id: "matebook",
    name: "MateBook X",
    role: { zh: "多屏协同办公", en: "Multi-Screen Desk" },
    streamLabel: { zh: "文件拖拽互传", en: "Drag-Drop Bridge" },
    battery: "82%",
    icon: Laptop,
    angleDeg: 0,
  },
  {
    id: "freebuds",
    name: "FreeBuds Pro",
    role: { zh: "无损空间音频", en: "Spatial Audio" },
    streamLabel: { zh: "音频自动接管", en: "Audio Routing" },
    battery: "76%",
    icon: Headphones,
    angleDeg: 60,
  },
  {
    id: "soundx",
    name: "Sound X",
    role: { zh: "客厅高保真声场", en: "Living Room Audio" },
    streamLabel: { zh: "一碰传音接力", en: "Room Sound Relay" },
    battery: "AC",
    icon: Speaker,
    angleDeg: 120,
  },
  {
    id: "vision",
    name: "Vision S",
    role: { zh: "4K 投屏影院", en: "4K Wireless Cast" },
    streamLabel: { zh: "HDR 画面流转", en: "HDR Cast Stream" },
    battery: "AC",
    icon: Tv,
    angleDeg: 180,
  },
  {
    id: "watch",
    name: "Watch Ultimate",
    role: { zh: "实况震动提醒", en: "Live Haptics" },
    streamLabel: { zh: "行程与心率同步", en: "Trip & Vitals Link" },
    battery: "88%",
    icon: Watch,
    angleDeg: 240,
  },
];

export default function HarmonyOSWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [connectedIds, setConnectedIds] = React.useState<string[]>(["matepad", "freebuds"]);
  const [selectedId, setSelectedId] = React.useState<string>("matepad");
  const [brightness, setBrightness] = React.useState(78);
  const [volume, setVolume] = React.useState(62);
  const [playing, setPlaying] = React.useState(true);
  const [tiles, setTiles] = React.useState({
    wifi: true,
    bluetooth: true,
    share: true,
    eyeCare: false,
    cockpit: true,
    lockRotate: false,
  });

  const toggleDevice = (id: string) => {
    setSelectedId(id);
    setConnectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleTile = (key: keyof typeof tiles) => {
    setTiles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedDevice = ORBIT_DEVICES.find((d) => d.id === selectedId) ?? ORBIT_DEVICES[0];
  const isSelectedConnected = connectedIds.includes(selectedDevice.id);

  return (
    <div
      className="hm-horizon min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--hm-ink)",
        fontFamily: "var(--hm-font-sans)",
      }}
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Control Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{
                backgroundColor: "var(--hm-primary)",
                color: "var(--hm-primary-fg)",
                boxShadow: "var(--hm-shadow-orbit)",
              }}
            >
              <HarmonyRingMark className="h-5.5 w-5.5" />
            </div>
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
              >
                {isZh ? "超级终端与控制中心" : "Super Device & Control Center"}
              </h1>
              <p className="text-[13px]" style={{ color: "var(--hm-ink-muted)" }}>
                {isZh
                  ? "轻触外围设备球体即可吸附至中央主设备，即时接管音视频与多屏协同"
                  : "Tap any satellite device sphere to magnetically dock it into the central hub"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HmBadge tone="brand">
              {isZh ? `已协同 ${connectedIds.length} 台设备` : `${connectedIds.length} Docked`}
            </HmBadge>
            <HmButton
              variant="outline"
              size="sm"
              onClick={() =>
                setConnectedIds(
                  connectedIds.length === ORBIT_DEVICES.length
                    ? ["freebuds"]
                    : ORBIT_DEVICES.map((d) => d.id)
                )
              }
            >
              {connectedIds.length === ORBIT_DEVICES.length
                ? isZh
                  ? "仅保留音频"
                  : "Audio Only"
                : isZh
                  ? "一键全联"
                  : "Connect All"}
            </HmButton>
          </div>
        </header>

        {/* Main 12-Column Spatial Grid: Super Device Ring (7) + Control Center (5) */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Super Device Orbital Ring Hub */}
          <HmCard elevated className="flex flex-col justify-between gap-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[15.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                  {isZh ? "超级终端" : "Super Device"}
                </span>
                <HmBadge tone="success">
                  <HmIcon icon={Radio} size="xs" />
                  {isZh ? "星闪 NearLink 就绪" : "NearLink Ready"}
                </HmBadge>
              </div>
              <span
                className="hm-tabular font-mono text-[12px]"
                style={{ color: "var(--hm-ink-muted)" }}
              >
                {isZh ? "点击球体吸附 / 脱离" : "Tap sphere to dock / undock"}
              </span>
            </div>

            {/* Interactive Spatial Orbital Stage */}
            <div
              className="relative mx-auto flex h-80 w-full max-w-[430px] items-center justify-center overflow-hidden"
              style={{
                borderRadius: "var(--hm-radius-lg)",
                backgroundColor: "var(--hm-bg-canvas)",
                border: "1px solid var(--hm-border)",
              }}
            >
              {/* Concentric Orbital Rings */}
              <div
                className="pointer-events-none absolute h-64 w-64 rounded-full border border-dashed"
                style={{ borderColor: "var(--hm-orbit-ring)" }}
              />
              <div
                className="hm-orbit-pulse pointer-events-none absolute h-42 w-42 rounded-full border"
                style={{
                  borderColor: "var(--hm-orbit-ring)",
                  backgroundColor: "var(--hm-orbit-glow)",
                }}
              />

              {/* SVG Orbital Link Beams */}
              <svg
                viewBox="0 0 360 320"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {ORBIT_DEVICES.map((dev) => {
                  const docked = connectedIds.includes(dev.id);
                  const radius = docked ? 84 : 118;
                  const rad = (dev.angleDeg * Math.PI) / 180;
                  const x = 180 + Math.cos(rad) * radius;
                  const y = 160 + Math.sin(rad) * radius;
                  return (
                    <line
                      key={dev.id}
                      x1={180}
                      y1={160}
                      x2={x}
                      y2={y}
                      stroke={docked ? "var(--hm-primary)" : "var(--hm-border-strong)"}
                      strokeWidth={docked ? 2.2 : 1}
                      strokeDasharray={docked ? undefined : "4 4"}
                      opacity={docked ? 0.85 : 0.45}
                    />
                  );
                })}
              </svg>

              {/* Center Primary Device Sphere */}
              <div
                className="relative z-10 flex h-22 w-22 flex-col items-center justify-center rounded-full text-center"
                style={{
                  backgroundColor: "var(--hm-primary)",
                  color: "var(--hm-primary-fg)",
                  boxShadow: "var(--hm-shadow-orbit)",
                }}
              >
                <HmIcon icon={Smartphone} size="lg" />
                <span className="mt-0.5 text-[11px] font-semibold">
                  {isZh ? "本机" : "Phone"}
                </span>
              </div>

              {/* Satellite Device Spheres */}
              {ORBIT_DEVICES.map((dev) => {
                const docked = connectedIds.includes(dev.id);
                const selected = selectedId === dev.id;
                const radiusPctX = docked ? 24.5 : 35.5;
                const radiusPctY = docked ? 27.5 : 38.5;
                const rad = (dev.angleDeg * Math.PI) / 180;
                const leftPct = 50 + Math.cos(rad) * radiusPctX;
                const topPct = 50 + Math.sin(rad) * radiusPctY;

                return (
                  <button
                    key={dev.id}
                    type="button"
                    aria-pressed={docked}
                    onClick={() => toggleDevice(dev.id)}
                    className="hm-control absolute z-20 flex h-15 w-15 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full focus-visible:outline-none"
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transitionDuration: "var(--hm-dur-orbit)",
                      backgroundColor: docked ? "var(--hm-primary-soft)" : "var(--hm-bg-surface)",
                      color: docked ? "var(--hm-primary-text)" : "var(--hm-ink)",
                      border: `2px solid ${
                        docked
                          ? "var(--hm-primary)"
                          : selected
                            ? "var(--hm-border-strong)"
                            : "var(--hm-border)"
                      }`,
                      boxShadow: docked ? "var(--hm-shadow-orbit)" : "var(--hm-shadow-card)",
                    }}
                  >
                    <HmIcon icon={dev.icon} size="md" />
                    <span className="mt-0.5 max-w-13 truncate text-[9.5px] font-semibold">
                      {dev.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Satellite Inspector Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-3 p-4"
              style={{
                borderRadius: "var(--hm-radius-md)",
                backgroundColor: "var(--hm-bg-subtle)",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: isSelectedConnected
                      ? "var(--hm-primary)"
                      : "var(--hm-bg-surface)",
                    color: isSelectedConnected ? "var(--hm-primary-fg)" : "var(--hm-ink)",
                  }}
                >
                  <HmIcon icon={selectedDevice.icon} size="md" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                      {selectedDevice.name}
                    </span>
                    <HmBadge tone={isSelectedConnected ? "brand" : "neutral"}>
                      {isSelectedConnected
                        ? isZh
                          ? "已流转协同"
                          : "Docked"
                        : isZh
                          ? "待连接"
                          : "Available"}
                    </HmBadge>
                  </div>
                  <div className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                    {isZh ? selectedDevice.streamLabel.zh : selectedDevice.streamLabel.en} ·{" "}
                    {isZh ? "电量" : "Battery"} {selectedDevice.battery}
                  </div>
                </div>
              </div>

              <HmButton
                variant={isSelectedConnected ? "outline" : "primary"}
                size="sm"
                onClick={() => toggleDevice(selectedDevice.id)}
              >
                {isSelectedConnected
                  ? isZh
                    ? "断开流转"
                    : "Undock"
                  : isZh
                    ? "拉入超级终端"
                    : "Dock Device"}
              </HmButton>
            </div>
          </HmCard>

          {/* Right: Control Center Frosted Panel */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Media Handoff Card */}
            <HmCard glass className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 items-center justify-center"
                    style={{
                      borderRadius: "var(--hm-radius-sm)",
                      backgroundColor: "var(--hm-primary-soft)",
                      color: "var(--hm-primary-text)",
                    }}
                  >
                    <HmIcon icon={Music2} size="md" />
                  </span>
                  <div>
                    <div className="text-[14px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                      {isZh ? "播控中心 · 空间音频" : "Audio Cast · Spatial"}
                    </div>
                    <div className="text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                      {connectedIds.includes("soundx")
                        ? "Sound X"
                        : connectedIds.includes("freebuds")
                          ? "FreeBuds Pro"
                          : isZh
                            ? "本机扬声器"
                            : "Phone Speaker"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  aria-label={playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                  onClick={() => setPlaying((p) => !p)}
                  className="hm-control flex h-10 w-10 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
                  style={{
                    backgroundColor: "var(--hm-primary)",
                    color: "var(--hm-primary-fg)",
                  }}
                >
                  <HmIcon icon={playing ? Pause : Play} size="sm" />
                </button>
              </div>
            </HmCard>

            {/* Brightness & Volume Rounded Vertical Sliders + Quick Control Grid */}
            <HmCard glass className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                  {isZh ? "控制中心" : "Control Center"}
                </span>
                <span className="text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                  {isZh ? "亮度与声场" : "Display & Sound"}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <HmVerticalSlider
                    value={brightness}
                    onChange={setBrightness}
                    label={isZh ? "亮度" : "Light"}
                    icon={Sun}
                  />
                  <HmVerticalSlider
                    value={volume}
                    onChange={setVolume}
                    label={isZh ? "音量" : "Sound"}
                    icon={Volume2}
                    accent
                  />
                </div>

                {/* 2x3 Frosted Quick Toggles */}
                <div className="grid flex-1 grid-cols-2 gap-2.5">
                  {[
                    { key: "wifi" as const, icon: Wifi, label: "WLAN" },
                    { key: "bluetooth" as const, icon: Bluetooth, label: isZh ? "蓝牙" : "BT" },
                    { key: "share" as const, icon: Zap, label: isZh ? "华为分享" : "Share" },
                    { key: "cockpit" as const, icon: Car, label: isZh ? "智行车联" : "Cockpit" },
                    { key: "eyeCare" as const, icon: ShieldCheck, label: isZh ? "护眼模式" : "Comfort" },
                    { key: "lockRotate" as const, icon: Lock, label: isZh ? "方向锁定" : "Rotation" },
                  ].map((tile) => {
                    const active = tiles[tile.key];
                    return (
                      <button
                        key={tile.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleTile(tile.key)}
                        className="hm-control flex h-14 cursor-pointer flex-col items-center justify-center gap-1 px-2 focus-visible:outline-none"
                        style={{
                          borderRadius: "var(--hm-radius-md)",
                          backgroundColor: active ? "var(--hm-primary)" : "var(--hm-bg-subtle)",
                          color: active ? "var(--hm-primary-fg)" : "var(--hm-ink)",
                        }}
                      >
                        <HmIcon icon={tile.icon} size="sm" />
                        <span className="truncate text-[10.5px] font-medium">{tile.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </HmCard>

            {/* Active Handoff Tasks Strip */}
            <HmCard className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                  {isZh ? "实时接续队列" : "Active Handoff Queue"}
                </span>
                <HmBadge tone="neutral">
                  <HmIcon icon={Monitor} size="xs" />
                  {isZh ? "低延迟" : "Low Latency"}
                </HmBadge>
              </div>
              <div className="space-y-2">
                {ORBIT_DEVICES.filter((d) => connectedIds.includes(d.id)).map((dev) => (
                  <div
                    key={dev.id}
                    className="flex items-center justify-between gap-3 px-3 py-2.5"
                    style={{
                      borderRadius: "var(--hm-radius-sm)",
                      backgroundColor: "var(--hm-bg-subtle)",
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <HmIcon icon={dev.icon} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-medium" style={{ color: "var(--hm-ink)" }}>
                          {dev.name}
                        </div>
                        <div className="truncate text-[11.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                          {isZh ? dev.role.zh : dev.role.en}
                        </div>
                      </div>
                    </div>
                    <span
                      className="inline-flex shrink-0 items-center gap-1 text-[11.5px] font-medium"
                      style={{ color: "var(--hm-success-ink)" }}
                    >
                      <HmIcon icon={Check} size="xs" />
                      {isZh ? "已协同" : "Synced"}
                    </span>
                  </div>
                ))}
              </div>
            </HmCard>
          </div>
        </div>
      </div>
    </div>
  );
}
