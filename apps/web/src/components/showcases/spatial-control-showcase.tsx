"use client";

import { ToneMobileHeader } from "@registry/systems/brands/tone/extensions";
import {
  TONE_ICON_STROKE,
  ToneArcSlider,
  ToneButton,
  ToneCard,
  ToneGlass,
  ToneLocaleProvider,
  ToneMotionRoot,
  ToneNumberField,
  TonePresetTileGroup,
  ToneSegmentedControl,
  ToneSlider,
  ToneSpatialPin,
  ToneSpatialStage,
  ToneSwitch,
  ToneToaster,
  ToneTooltipProvider,
  toneToast,
  type TonePresetTileOption,
} from "@registry/systems/brands/tone/primitives";
import type { ColorMode, Locale } from "@tonenote/core";
import {
  Armchair,
  ArrowRight,
  ChevronDown,
  Moon,
  RefreshCw,
  Sun,
  Sunrise,
  Sunset,
} from "lucide-react";
import * as React from "react";

type SceneId = "morning" | "focus" | "lounge" | "dusk";
type RoomId = "living" | "study" | "bedroom";
type MobileScreenTab = "overview" | "plan" | "lighting";

interface ScenePreset {
  id: SceneId;
  labelZh: string;
  labelEn: string;
  targetTemp: number;
  brightness: number;
  kelvin: number;
  shadesOpen: boolean;
  shadesPct: number;
  daylightZh: string;
  daylightEn: string;
}

const SCENE_PRESETS: Record<SceneId, ScenePreset> = {
  morning: {
    id: "morning",
    labelZh: "晨光",
    labelEn: "Morning",
    targetTemp: 22.0,
    brightness: 72,
    kelvin: 3800,
    shadesOpen: true,
    shadesPct: 65,
    daylightZh: "柔和日照",
    daylightEn: "Soft Sun",
  },
  focus: {
    id: "focus",
    labelZh: "专注",
    labelEn: "Focus",
    targetTemp: 21.0,
    brightness: 92,
    kelvin: 5000,
    shadesOpen: true,
    shadesPct: 88,
    daylightZh: "清晰日光",
    daylightEn: "Crisp Day",
  },
  lounge: {
    id: "lounge",
    labelZh: "休憩",
    labelEn: "Lounge",
    targetTemp: 23.0,
    brightness: 48,
    kelvin: 3100,
    shadesOpen: true,
    shadesPct: 35,
    daylightZh: "微光午后",
    daylightEn: "Warm Glow",
  },
  dusk: {
    id: "dusk",
    labelZh: "暮色",
    labelEn: "Dusk",
    targetTemp: 22.5,
    brightness: 26,
    kelvin: 2700,
    shadesOpen: false,
    shadesPct: 0,
    daylightZh: "夜幕静光",
    daylightEn: "Low Amber",
  },
};

const ROOMS: ReadonlyArray<{ id: RoomId; zh: string; en: string; humidity: number }> = [
  { id: "living", zh: "客厅", en: "Living Room", humidity: 46 },
  { id: "study", zh: "书房", en: "Study", humidity: 42 },
  { id: "bedroom", zh: "卧室", en: "Bedroom", humidity: 51 },
];

const DAYLIGHT_HISTOGRAM = [22, 34, 48, 66, 86, 100, 92, 74, 54, 38, 26, 18] as const;

function getKelvinLabel(kelvin: number, isZh: boolean): string {
  if (kelvin <= 3000) return isZh ? "暖琥珀" : "Warm Amber";
  if (kelvin <= 4100) return isZh ? "柔和日光" : "Soft Sun";
  return isZh ? "自然白光" : "Crisp Day";
}

function ShadesThumb({ open, pct }: { open: boolean; pct: number }) {
  const glowOpacity = open ? Math.max(0.18, (pct / 100) * 0.72) : 0.05;
  return (
    <div
      aria-hidden="true"
      className="relative h-9 w-11 shrink-0 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
    >
      <div
        style={{
          opacity: glowOpacity,
          background:
            "radial-gradient(circle at 65% 42%, var(--tone-spectrum-warm) 0%, transparent 72%)",
        }}
        className="absolute inset-0 transition-opacity duration-[var(--tone-dur-surface)]"
      />
      <svg viewBox="0 0 44 36" fill="none" className="relative h-full w-full">
        <rect
          x="3"
          y="3"
          width={open ? 10 : 18}
          height="30"
          rx="2"
          fill="var(--tone-bg-elevated)"
          stroke="var(--tone-border-strong)"
          strokeWidth="0.75"
        />
        <rect
          x={open ? 31 : 23}
          y="3"
          width={open ? 10 : 18}
          height="30"
          rx="2"
          fill="var(--tone-bg-elevated)"
          stroke="var(--tone-border-strong)"
          strokeWidth="0.75"
        />
        <line x1="8" y1="5" x2="8" y2="31" stroke="var(--tone-border)" strokeWidth="0.75" />
        <line x1="36" y1="5" x2="36" y2="31" stroke="var(--tone-border)" strokeWidth="0.75" />
      </svg>
    </div>
  );
}

function DaylightArcMini({ ratio }: { ratio: number }) {
  const clamped = Math.min(1, Math.max(0.06, ratio));
  // Quadratic curve M 6 24 Q 54 0 102 24
  const t = clamped;
  const x = (1 - t) * (1 - t) * 6 + 2 * (1 - t) * t * 54 + t * t * 102;
  const y = (1 - t) * (1 - t) * 24 + t * t * 24;
  return (
    <svg viewBox="0 0 108 28" fill="none" aria-hidden="true" className="h-7 w-full max-w-[116px]">
      <path
        d="M 6 24 Q 54 2 102 24"
        stroke="var(--tone-border-strong)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <path
        d={`M 6 24 Q ${((6 + x) / 2).toFixed(1)} ${Math.max(4, y - 5).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`}
        stroke="var(--tone-spectrum-warm)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <circle cx={x} cy={y} r="5" fill="var(--tone-spectrum-warm)" fillOpacity="0.22" />
      <circle cx={x} cy={y} r="2.5" fill="var(--tone-spectrum-warm)" />
    </svg>
  );
}

function LivingElevationGraphic({
  shadesOpen,
  shadesPct,
  brightness,
  kelvin,
}: {
  shadesOpen: boolean;
  shadesPct: number;
  brightness: number;
  kelvin: number;
}) {
  const beamOpacity = shadesOpen ? Math.max(0.06, (shadesPct / 100) * 0.22) : 0.02;
  const orbOpacity = Math.max(0.12, brightness / 100);
  const orbColor = kelvin <= 4200 ? "var(--tone-spectrum-warm)" : "var(--tone-spectrum-cool)";
  return (
    <svg
      viewBox="0 0 280 124"
      fill="none"
      aria-hidden="true"
      className="h-[116px] w-full overflow-visible"
    >
      <defs>
        <linearGradient id="tone-spatial-beam" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={orbColor} stopOpacity={beamOpacity} />
          <stop offset="100%" stopColor={orbColor} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tone-spatial-orb-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={orbColor} stopOpacity={orbOpacity * 0.55} />
          <stop offset="100%" stopColor={orbColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Architectural daylight shaft */}
      <polygon points="18,0 132,0 206,102 68,102" fill="url(#tone-spatial-beam)" />

      {/* Floor plane & subtle plank lines */}
      <rect x="0" y="96" width="280" height="28" fill="var(--tone-bg-subtle)" />
      <line x1="0" y1="96" x2="280" y2="96" stroke="var(--tone-border)" strokeWidth="1" />
      <line
        x1="20"
        y1="108"
        x2="260"
        y2="108"
        stroke="var(--tone-border-subtle)"
        strokeWidth="0.75"
      />

      {/* Minimalist sofa silhouette */}
      <ellipse cx="114" cy="100" rx="68" ry="4" fill="var(--tone-ink)" fillOpacity="0.06" />
      <rect
        x="48"
        y="62"
        width="132"
        height="26"
        rx="7"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <rect
        x="58"
        y="74"
        width="54"
        height="16"
        rx="4"
        fill="var(--tone-bg-card)"
        stroke="var(--tone-border)"
        strokeWidth="0.9"
      />
      <rect
        x="116"
        y="74"
        width="54"
        height="16"
        rx="4"
        fill="var(--tone-bg-card)"
        stroke="var(--tone-border)"
        strokeWidth="0.9"
      />
      <rect
        x="46"
        y="72"
        width="12"
        height="25"
        rx="4"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <rect
        x="170"
        y="72"
        width="12"
        height="25"
        rx="4"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />

      {/* Cylindrical plinth table + glowing ambient orb */}
      <circle cx="208" cy="64" r="24" fill="url(#tone-spatial-orb-glow)" />
      <rect
        x="196"
        y="72"
        width="24"
        height="26"
        rx="5"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <circle
        cx="208"
        cy="65"
        r="6.5"
        fill="var(--tone-bg-elevated)"
        stroke={orbColor}
        strokeOpacity={Math.max(0.35, orbOpacity)}
        strokeWidth="1.2"
      />
    </svg>
  );
}

function FloorPlanGraphic({
  shadesOpen,
  shadesPct,
  brightness,
  kelvin,
}: {
  shadesOpen: boolean;
  shadesPct: number;
  brightness: number;
  kelvin: number;
}) {
  const beamAlpha = shadesOpen ? Math.max(0.08, (shadesPct / 100) * 0.28) : 0.02;
  const lampAlpha = Math.max(0.04, (brightness / 100) * 0.24);
  const lampColor = kelvin <= 4200 ? "var(--tone-spectrum-warm)" : "var(--tone-spectrum-cool)";
  return (
    <svg viewBox="0 0 184 166" fill="none" aria-hidden="true" className="h-[158px] w-[176px]">
      <defs>
        <linearGradient id="tone-plan-daylight" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="var(--tone-spectrum-warm)" stopOpacity={beamAlpha} />
          <stop offset="100%" stopColor="var(--tone-spectrum-warm)" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="tone-plan-lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={lampColor} stopOpacity={lampAlpha} />
          <stop offset="100%" stopColor={lampColor} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Outer architectural wall shell */}
      <rect
        x="14"
        y="12"
        width="156"
        height="142"
        rx="4"
        fill="var(--tone-bg-subtle)"
        stroke="var(--tone-border-strong)"
        strokeWidth="6"
      />

      {/* Top window opening + sheer blinds indicator */}
      <rect x="44" y="9" width="96" height="6" rx="1.5" fill="var(--tone-bg-elevated)" />
      <line
        x1="48"
        y1="12"
        x2={48 + (shadesOpen ? 88 * (1 - shadesPct / 140) : 88)}
        y2="12"
        stroke="var(--tone-ink-faint)"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />

      {/* Live daylight wash from window */}
      <polygon points="44,15 140,15 154,104 30,104" fill="url(#tone-plan-daylight)" />
      {/* Live overhead lamp pool */}
      <circle cx="92" cy="84" r="56" fill="url(#tone-plan-lamp)" />

      {/* Left credenza */}
      <rect
        x="24"
        y="46"
        width="15"
        height="72"
        rx="3"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border)"
        strokeWidth="1"
      />

      {/* L-shaped sofa */}
      <path
        d="M 118 42 H 152 A 4 4 0 0 1 156 46 V 134 A 4 4 0 0 1 152 138 H 88 A 4 4 0 0 1 84 134 V 114 A 4 4 0 0 1 88 110 H 118 V 42 Z"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <line
        x1="120"
        y1="74"
        x2="154"
        y2="74"
        stroke="var(--tone-border-subtle)"
        strokeWidth="0.9"
      />
      <line
        x1="120"
        y1="108"
        x2="154"
        y2="108"
        stroke="var(--tone-border-subtle)"
        strokeWidth="0.9"
      />

      {/* Round coffee table */}
      <circle
        cx="90"
        cy="82"
        r="17"
        fill="var(--tone-bg-card)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <circle
        cx="90"
        cy="82"
        r="3"
        fill={lampColor}
        fillOpacity={Math.max(0.2, brightness / 100)}
      />
    </svg>
  );
}

function PendantLampGraphic({ brightness, kelvin }: { brightness: number; kelvin: number }) {
  const factor = brightness / 100;
  const lightColor = kelvin <= 4200 ? "var(--tone-spectrum-warm)" : "var(--tone-spectrum-cool)";
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      aria-hidden="true"
      className="h-[116px] w-[196px] overflow-visible"
    >
      <defs>
        <radialGradient id="tone-pendant-cone" cx="50%" cy="22%" r="65%">
          <stop offset="0%" stopColor={lightColor} stopOpacity={Math.max(0.05, factor * 0.42)} />
          <stop offset="100%" stopColor={lightColor} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tone-pendant-shade" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--tone-bg-muted)" />
          <stop offset="46%" stopColor="var(--tone-bg-elevated)" />
          <stop offset="100%" stopColor="var(--tone-bg-subtle)" />
        </linearGradient>
      </defs>

      {/* Downward ambient light pool */}
      <ellipse cx="100" cy="108" rx="92" ry="52" fill="url(#tone-pendant-cone)" />

      {/* Suspension rod */}
      <line x1="100" y1="0" x2="100" y2="48" stroke="var(--tone-border-hover)" strokeWidth="1.8" />
      <rect
        x="94"
        y="45"
        width="12"
        height="6"
        rx="2.5"
        fill="var(--tone-bg-muted)"
        stroke="var(--tone-border-strong)"
        strokeWidth="0.9"
      />

      {/* Glowing opal diffuser bulb */}
      <circle
        cx="100"
        cy="82"
        r="19"
        fill="var(--tone-bg-elevated)"
        stroke="var(--tone-border)"
        strokeWidth="1"
      />
      <circle
        cx="100"
        cy="82"
        r="18"
        fill={lightColor}
        fillOpacity={Math.max(0.06, factor * 0.36)}
      />

      {/* Spun-metal architectural shade */}
      <path
        d="M 42 78 C 52 54, 72 49, 100 49 C 128 49, 148 54, 158 78 Z"
        fill="url(#tone-pendant-shade)"
        stroke="var(--tone-border-strong)"
        strokeWidth="1"
      />
      <ellipse
        cx="100"
        cy="78"
        rx="58"
        ry="5.5"
        fill="var(--tone-bg-subtle)"
        stroke="var(--tone-border)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

function PhoneShell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section
      aria-label={label}
      className="relative mx-auto flex min-h-[636px] w-full max-w-[336px] flex-col overflow-hidden rounded-[36px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-soft)]"
    >
      {children}
    </section>
  );
}

export default function SpatialControlShowcase({
  locale = "zh",
}: {
  locale?: Locale;
  mode?: ColorMode;
}) {
  const isZh = locale === "zh";
  const [roomIdx, setRoomIdx] = React.useState(0);
  const [scene, setScene] = React.useState<SceneId>("morning");
  const [targetTemp, setTargetTemp] = React.useState<number>(22.0);
  const [brightness, setBrightness] = React.useState<number>(72);
  const [kelvin, setKelvin] = React.useState<number>(3800);
  const [shadesOpen, setShadesOpen] = React.useState<boolean>(true);
  const [shadesPct, setShadesPct] = React.useState<number>(65);
  const [autoLighting, setAutoLighting] = React.useState<boolean>(true);
  const [mobileTab, setMobileTab] = React.useState<MobileScreenTab>("overview");

  const activeRoom = ROOMS[roomIdx] ?? ROOMS[0]!;
  const currentTemp = Number((targetTemp + 0.5).toFixed(1));
  const activePreset = SCENE_PRESETS[scene];
  const roomName = isZh ? activeRoom.zh : activeRoom.en;
  const kelvinLabel = getKelvinLabel(kelvin, isZh);

  const applyPreset = React.useCallback((nextScene: SceneId) => {
    const p = SCENE_PRESETS[nextScene];
    setScene(nextScene);
    setTargetTemp(p.targetTemp);
    setBrightness(p.brightness);
    setKelvin(p.kelvin);
    setShadesOpen(p.shadesOpen);
    setShadesPct(p.shadesPct);
  }, []);

  const cycleRoom = React.useCallback(() => {
    setRoomIdx((prev) => (prev + 1) % ROOMS.length);
  }, []);

  const handleSync = React.useCallback(() => {
    toneToast.success(isZh ? `${roomName} 传感器已同步` : `${roomName} sensors synced`, {
      description: `${currentTemp.toFixed(1)}° · ${activeRoom.humidity}% RH · ${kelvin}K`,
    });
  }, [activeRoom.humidity, currentTemp, isZh, kelvin, roomName]);

  const handleApplyScene = React.useCallback(() => {
    const label = isZh ? activePreset.labelZh : activePreset.labelEn;
    toneToast.success(isZh ? `已应用「${label}」场景` : `Applied ${label} scene`, {
      description: `${roomName} · ${brightness}% · ${kelvin}K · ${targetTemp.toFixed(1)}°`,
    });
  }, [activePreset.labelEn, activePreset.labelZh, brightness, isZh, kelvin, roomName, targetTemp]);

  const sceneSegmentOptions = React.useMemo(
    () =>
      (Object.values(SCENE_PRESETS) as ScenePreset[]).map((p) => ({
        value: p.id,
        label: isZh ? p.labelZh : p.labelEn,
      })),
    [isZh]
  );

  const presetTileOptions: ReadonlyArray<TonePresetTileOption<SceneId>> = React.useMemo(
    () => [
      {
        value: "morning",
        label: isZh ? "晨光" : "Morning",
        icon: <Sunrise size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      },
      {
        value: "focus",
        label: isZh ? "专注" : "Focus",
        icon: <Sun size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      },
      {
        value: "lounge",
        label: isZh ? "休憩" : "Lounge",
        icon: <Armchair size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      },
      {
        value: "dusk",
        label: isZh ? "暮色" : "Dusk",
        icon: <Sunset size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
      },
    ],
    [isZh]
  );

  const headerTitle = (
    <span className="inline-flex items-center gap-1">
      <span className="font-semibold text-[var(--tone-ink)]">Tone</span>
      <span aria-hidden="true" className="text-[var(--tone-ink-faint)]">
        /
      </span>
      <span className="text-[var(--tone-ink-secondary)]">{roomName}</span>
      <ChevronDown
        size={13}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        className="text-[var(--tone-ink-faint)]"
      />
    </span>
  );

  const syncPillButton = (
    <ToneGlass
      as="button"
      type="button"
      variant="elevated"
      rounded="pill"
      interactive
      onClick={handleSync}
      aria-label={isZh ? "同步空间状态" : "Sync room sensors"}
      className="tone-focus tone-pressable inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-soft)]"
    >
      <RefreshCw size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    </ToneGlass>
  );

  const overviewScreen = (
    <PhoneShell label={isZh ? "空间概览" : "Room overview"}>
      <ToneMobileHeader
        variant="pills"
        sticky={false}
        title={headerTitle}
        onTitleClick={cycleRoom}
        right={syncPillButton}
      />

      <div className="relative flex flex-1 flex-col justify-between px-4 pb-4">
        <div className="relative mt-2 flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-2">
            <div className="tone-telemetry-num text-[52px] text-[var(--tone-ink)]">
              {currentTemp.toFixed(1)}°
            </div>
            <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
              {activeRoom.humidity}% RH · {isZh ? "空气静谧" : "Quiet Air"}
            </div>
            <div className="tone-glass-lens inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    kelvin <= 4200 ? "var(--tone-spectrum-warm)" : "var(--tone-spectrum-cool)",
                }}
              />
              <span className="tone-tabular">{brightness}%</span>
              <span className="tone-tabular text-[var(--tone-ink-muted)]">{kelvin}K</span>
            </div>
          </div>

          <ToneSlider
            orientation="vertical"
            variant="capsule"
            trackGradient="kelvin"
            value={kelvin}
            onValueChange={setKelvin}
            min={2700}
            max={6000}
            step={100}
            length={134}
            showValue={false}
            formatValue={(v) => `${v}K`}
            aria-label={isZh ? "色温调节" : "Color temperature"}
            endIcon={<Sun size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
            startIcon={<Moon size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
          />
        </div>

        <div className="my-2">
          <LivingElevationGraphic
            shadesOpen={shadesOpen}
            shadesPct={shadesPct}
            brightness={brightness}
            kelvin={kelvin}
          />
        </div>

        <ToneCard variant="soft" radius="3xl" className="space-y-3 p-3">
          <div className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)]">
            <div className="space-y-1.5 pr-3">
              <div className="flex items-center justify-between gap-1 text-[length:var(--tone-text-xs)]">
                <span className="font-medium text-[var(--tone-ink)]">
                  {isZh ? "日照" : "Daylight"}
                </span>
                <span className="text-[var(--tone-ink-faint)]">
                  {isZh ? activePreset.daylightZh : activePreset.daylightEn}
                </span>
              </div>
              <DaylightArcMini ratio={shadesOpen ? shadesPct / 100 : 0.1} />
            </div>

            <div className="space-y-1.5 pl-3">
              <div className="flex items-center justify-between gap-1 text-[length:var(--tone-text-xs)]">
                <span className="font-medium text-[var(--tone-ink)]">
                  {isZh ? "目标温度" : "Target"}
                </span>
                <span className="text-[var(--tone-ink-faint)]">{isZh ? "恒定" : "Steady"}</span>
              </div>
              <ToneNumberField
                layout="inline"
                size="sm"
                value={targetTemp}
                onValueChange={(next) => {
                  if (typeof next === "number") setTargetTemp(next);
                }}
                min={18}
                max={28}
                step={0.5}
                format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                suffix="°"
                aria-label={isZh ? "目标温度" : "Target temperature"}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <ShadesThumb open={shadesOpen} pct={shadesPct} />
              <div className="min-w-0">
                <div className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                  {isZh ? "柔光纱帘" : "Sheer Shades"}
                </div>
                <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  {shadesOpen
                    ? `${shadesPct}% · ${isZh ? "已开启" : "Open"}`
                    : isZh
                      ? "已闭合"
                      : "Closed"}
                </div>
              </div>
            </div>
            <ToneSwitch
              checked={shadesOpen}
              onCheckedChange={(checked) => {
                setShadesOpen(checked);
                if (checked && shadesPct === 0) setShadesPct(65);
              }}
              aria-label={isZh ? "柔光纱帘开关" : "Toggle sheer shades"}
            />
          </div>

          <ToneSegmentedControl
            value={scene}
            onChange={applyPreset}
            options={sceneSegmentOptions}
            rounded="pill"
            fullWidth
            size="sm"
            ariaLabel={isZh ? "空间场景切换" : "Room scenes"}
          />
        </ToneCard>
      </div>
    </PhoneShell>
  );

  const floorPlanScreen = (
    <PhoneShell label={isZh ? "平面巡检" : "Floor plan"}>
      <ToneMobileHeader
        variant="pills"
        sticky={false}
        title={headerTitle}
        onTitleClick={cycleRoom}
        right={syncPillButton}
      />

      <div className="flex flex-1 flex-col justify-between px-4 pb-4">
        <ToneSpatialStage
          frameMarks
          ambient={brightness > 15 ? (kelvin <= 4200 ? "warm" : "cool") : "none"}
          ambientIntensity={(brightness / 100) * 0.7}
          className="mx-auto my-2 h-[220px] w-full max-w-[276px]"
        >
          <FloorPlanGraphic
            shadesOpen={shadesOpen}
            shadesPct={shadesPct}
            brightness={brightness}
            kelvin={kelvin}
          />
          <ToneSpatialPin
            x="50%"
            y="8%"
            dot
            dotTone="accent"
            onClick={() => setShadesOpen((v) => !v)}
            ariaLabel={isZh ? "切换纱帘状态" : "Toggle shades"}
          >
            {isZh ? `纱帘 ${shadesOpen ? shadesPct : 0}%` : `Shades ${shadesOpen ? shadesPct : 0}%`}
          </ToneSpatialPin>
          <ToneSpatialPin x="16%" y="52%" dot dotTone="warm">
            {kelvin}K
          </ToneSpatialPin>
          <ToneSpatialPin x="82%" y="88%">
            {currentTemp.toFixed(1)}°
          </ToneSpatialPin>
        </ToneSpatialStage>

        <div className="space-y-3">
          <div className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-3">
            <div className="space-y-1.5 pr-3">
              <div className="flex items-center justify-between text-[length:var(--tone-text-xs)]">
                <span className="text-[var(--tone-ink-muted)]">{isZh ? "温控" : "Climate"}</span>
                <span className="font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "恒定" : "Steady"}
                </span>
              </div>
              <ToneNumberField
                layout="inline"
                size="sm"
                value={targetTemp}
                onValueChange={(next) => {
                  if (typeof next === "number") setTargetTemp(next);
                }}
                min={18}
                max={28}
                step={0.5}
                format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                suffix="°"
                aria-label={isZh ? "平面温控" : "Plan climate target"}
              />
              <div className="tone-tabular flex items-center justify-between text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                <span>
                  {isZh ? "当前" : "Now"} {currentTemp.toFixed(1)}°
                </span>
                <span>{activeRoom.humidity}% RH</span>
              </div>
            </div>

            <div className="space-y-1.5 pl-3">
              <div className="flex items-center justify-between text-[length:var(--tone-text-xs)]">
                <span className="text-[var(--tone-ink-muted)]">{isZh ? "采光" : "Daylight"}</span>
                <span className="font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? activePreset.daylightZh : activePreset.daylightEn}
                </span>
              </div>
              <div className="flex items-end justify-between gap-2">
                <span className="tone-telemetry-num text-[26px] text-[var(--tone-ink)]">
                  {brightness}%
                </span>
                <div aria-hidden="true" className="flex h-6 items-end gap-[2px]">
                  {DAYLIGHT_HISTOGRAM.map((bar, idx) => {
                    const activeBar =
                      ((idx + 1) / DAYLIGHT_HISTOGRAM.length) * 100 <= brightness + 8;
                    return (
                      <span
                        key={idx}
                        style={{
                          height: `${Math.max(20, Math.round(bar * 0.24 + 2))}px`,
                          backgroundColor: activeBar
                            ? "var(--tone-spectrum-warm)"
                            : "var(--tone-bg-muted)",
                          opacity: activeBar ? 0.55 + (bar / 100) * 0.45 : 0.7,
                        }}
                        className="w-[3px] rounded-full transition-[background-color,opacity] duration-[var(--tone-dur-control)]"
                      />
                    );
                  })}
                </div>
              </div>
              <div className="text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                {isZh ? "空气静谧" : "Quiet Air"}
              </div>
            </div>
          </div>

          <TonePresetTileGroup
            options={presetTileOptions}
            value={scene}
            onValueChange={applyPreset}
            columns={4}
            tone="warm"
            ariaLabel={isZh ? "快捷场景网格" : "Quick scene presets"}
          />

          <div className="flex items-center gap-2 pt-0.5">
            <ToneButton
              variant="primary"
              size="md"
              onClick={handleApplyScene}
              className="h-10 flex-1 rounded-[var(--tone-radius-pill)]"
            >
              {isZh ? "应用当前场景" : "Apply Scene"}
            </ToneButton>
            <ToneButton
              variant="primary"
              size="icon"
              onClick={() => setMobileTab("lighting")}
              aria-label={isZh ? "前往灯光微调" : "Open lighting dimmer"}
              className="h-10 w-10 shrink-0 rounded-[var(--tone-radius-pill)]"
            >
              <ArrowRight size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </ToneButton>
          </div>
        </div>
      </div>
    </PhoneShell>
  );

  const lightingScreen = (
    <PhoneShell label={isZh ? "灯光调节" : "Lighting control"}>
      <ToneMobileHeader
        variant="pills"
        sticky={false}
        title={
          <span className="inline-flex items-center gap-1">
            <span>{roomName}</span>
            <ChevronDown
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-ink-faint)]"
            />
          </span>
        }
        onTitleClick={cycleRoom}
        right={
          <ToneGlass
            as="button"
            type="button"
            variant="elevated"
            rounded="pill"
            interactive
            onClick={() => setAutoLighting((v) => !v)}
            aria-pressed={autoLighting}
            className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-soft)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: autoLighting ? "var(--tone-success)" : "var(--tone-ink-disabled)",
              }}
            />
            <span>{isZh ? "自动" : "Auto"}</span>
          </ToneGlass>
        }
      />

      <div className="flex flex-1 flex-col justify-between px-4 pb-4">
        <ToneSpatialStage
          frameMarks={false}
          ambient={brightness > 5 ? (kelvin <= 4200 ? "warm" : "cool") : "none"}
          ambientIntensity={Math.min(1, (brightness / 100) * 0.92)}
          ambientPosition="top"
          className="-mt-4 flex-col justify-start pb-2"
        >
          <PendantLampGraphic brightness={brightness} kelvin={kelvin} />

          <div className="relative z-10 -mt-1 flex flex-col items-center">
            <div className="tone-telemetry-num text-[52px] text-[var(--tone-ink)]">
              {brightness}%
            </div>
            <div className="tone-glass-lens mt-2 inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 py-1 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor:
                    kelvin <= 4200 ? "var(--tone-spectrum-warm)" : "var(--tone-spectrum-cool)",
                }}
              />
              <span className="tone-tabular">{kelvin}K</span>
              <span className="text-[var(--tone-ink-muted)]">{kelvinLabel}</span>
            </div>

            <div className="mt-3">
              <ToneArcSlider
                value={brightness}
                onValueChange={(next) => {
                  setBrightness(next);
                  setAutoLighting(false);
                }}
                min={0}
                max={100}
                step={1}
                tone={kelvin <= 4400 ? "warm" : "accent"}
                ticks={21}
                width={224}
                formatValue={(v) => `${v}%`}
                showDragTooltip
                aria-label={isZh ? "吊灯亮度调节" : "Pendant brightness"}
                startIcon={<Moon size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
                endIcon={<Sun size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
              />
            </div>
          </div>
        </ToneSpatialStage>

        <ToneCard variant="soft" radius="3xl" className="space-y-3 p-3">
          <div className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)]">
            <div className="space-y-1 pr-3">
              <div className="flex items-center justify-between text-[length:var(--tone-text-xs)]">
                <span className="font-medium text-[var(--tone-ink)]">
                  {isZh ? "温控" : "Climate"}
                </span>
                <span className="text-[var(--tone-ink-faint)]">{isZh ? "恒定" : "Steady"}</span>
              </div>
              <ToneNumberField
                layout="inline"
                size="sm"
                value={targetTemp}
                onValueChange={(next) => {
                  if (typeof next === "number") setTargetTemp(next);
                }}
                min={18}
                max={28}
                step={0.5}
                format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
                suffix="°"
                aria-label={isZh ? "灯光页温控" : "Lighting climate target"}
              />
            </div>

            <div className="space-y-1 pl-3">
              <div className="flex items-center justify-between text-[length:var(--tone-text-xs)]">
                <span className="font-medium text-[var(--tone-ink)]">{isZh ? "空气" : "Air"}</span>
                <span
                  aria-label={isZh ? "空气优良" : "Air quality good"}
                  className="h-2 w-2 rounded-full bg-[var(--tone-success)]"
                />
              </div>
              <div className="flex items-baseline gap-1">
                <span className="tone-tabular text-[length:var(--tone-text-xl-plus)] font-normal tracking-[-0.025em] text-[var(--tone-ink)]">
                  {activeRoom.humidity}%
                </span>
                <span className="text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                  RH
                </span>
              </div>
              <div className="text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                {isZh ? "空气静谧" : "Quiet Air"}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <ShadesThumb open={shadesOpen} pct={shadesPct} />
              <div className="min-w-0">
                <div className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                  {isZh ? "柔光纱帘" : "Sheer Shades"}
                </div>
                <div className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                  {shadesOpen
                    ? `${shadesPct}% · ${isZh ? "已开启" : "Open"}`
                    : isZh
                      ? "已闭合"
                      : "Closed"}
                </div>
              </div>
            </div>
            <ToneSwitch
              checked={shadesOpen}
              onCheckedChange={(checked) => {
                setShadesOpen(checked);
                if (checked && shadesPct === 0) setShadesPct(65);
              }}
              aria-label={isZh ? "柔光纱帘开关" : "Toggle sheer shades"}
            />
          </div>

          <ToneSegmentedControl
            value={scene}
            onChange={applyPreset}
            options={sceneSegmentOptions}
            rounded="pill"
            fullWidth
            size="sm"
            ariaLabel={isZh ? "灯光场景切换" : "Lighting scenes"}
          />
        </ToneCard>
      </div>
    </PhoneShell>
  );

  return (
    <ToneMotionRoot>
      <ToneLocaleProvider locale={locale}>
        <ToneTooltipProvider>
          <div className="tone-stage-canvas min-h-full w-full px-3 py-5 text-[var(--tone-ink)] sm:px-6 sm:py-8">
            <div className="mx-auto max-w-[1100px] space-y-5">
              {/* Mobile / compact screen switcher */}
              <div className="flex justify-center lg:hidden">
                <ToneSegmentedControl
                  value={mobileTab}
                  onChange={setMobileTab}
                  rounded="pill"
                  options={[
                    { value: "overview", label: isZh ? "概览" : "Overview" },
                    { value: "plan", label: isZh ? "平面" : "Floor Plan" },
                    { value: "lighting", label: isZh ? "灯光" : "Lighting" },
                  ]}
                  ariaLabel={isZh ? "视图切换" : "Screen view"}
                />
              </div>

              {/* Desktop triptych: all 3 live screens synchronized */}
              <div className="hidden grid-cols-3 items-start gap-6 lg:grid">
                {overviewScreen}
                {floorPlanScreen}
                {lightingScreen}
              </div>

              {/* Mobile / Tablet active screen */}
              <div className="lg:hidden">
                {mobileTab === "overview"
                  ? overviewScreen
                  : mobileTab === "plan"
                    ? floorPlanScreen
                    : lightingScreen}
              </div>
            </div>
          </div>
          <ToneToaster />
        </ToneTooltipProvider>
      </ToneLocaleProvider>
    </ToneMotionRoot>
  );
}
