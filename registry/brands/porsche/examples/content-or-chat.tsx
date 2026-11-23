import * as React from "react";
import { Check, Volume2 } from "lucide-react";
import {
  CoupeSilhouetteSvg,
  PorscheButton,
  PorscheCard,
  PorscheTag,
  StuttgartMark,
  type WheelDesign,
} from "../primitives";

interface PaintSwatch {
  id: string;
  zh: string;
  en: string;
  hex: string;
  deltaEur: number;
}

const PAINTS: PaintSwatch[] = [
  { id: "carrara", zh: "卡拉拉纯白", en: "Carrara White", hex: "#f4f5f7", deltaEur: 0 },
  { id: "chalk", zh: "冰川蜡灰", en: "Chalk Gray", hex: "#cfd3da", deltaEur: 3180 },
  { id: "gentian", zh: "龙胆深蓝", en: "Gentian Blue", hex: "#1c335e", deltaEur: 1420 },
  { id: "racing-yellow", zh: "竞速明黄", en: "Racing Yellow", hex: "#e6b800", deltaEur: 2850 },
  { id: "obsidian", zh: "曜石金属黑", en: "Agate Obsidian", hex: "#202228", deltaEur: 1420 },
];

const WHEELS: Array<{ id: WheelDesign; zh: string; en: string; deltaEur: number }> = [
  { id: "centerlock", zh: "中央锁止空气动力学轮毂", en: '20/21" Center-Lock Aero', deltaEur: 0 },
  { id: "twinspoke", zh: "轻量化五幅双叉锻造轮毂", en: '20/21" Forged Twin-Spoke', deltaEur: 2450 },
  { id: "magnesium", zh: "赛道镁合金锻造轮毂", en: "Track Magnesium Forged", deltaEur: 11200 },
];

const CALIPERS = [
  { id: "red", zh: "竞速红制动卡钳", en: "Racing Red Caliper", hex: "#d5001c", deltaEur: 0 },
  {
    id: "ceramic",
    zh: "PCCB 碳陶黄卡钳",
    en: "PCCB Ceramic Yellow",
    hex: "#eab308",
    deltaEur: 9280,
  },
  { id: "black", zh: "阳极氧化黑卡钳", en: "Anodized Obsidian", hex: "#1e2026", deltaEur: 980 },
];

type DriveMode = "normal" | "sport" | "sport-plus" | "track";

const DRIVE_MODES: Record<
  DriveMode,
  {
    label: string;
    zhDesc: string;
    enDesc: string;
    exhaustDb: number;
    rideDropMm: number;
    shiftMs: number;
    redlineAlert: boolean;
  }
> = {
  normal: {
    label: "Normal",
    zhDesc: "日常巡航阻尼与静谧排气阀门",
    enDesc: "Balanced touring damping with closed acoustic valve",
    exhaustDb: 74,
    rideDropMm: 0,
    shiftMs: 140,
    redlineAlert: false,
  },
  sport: {
    label: "Sport",
    zhDesc: "油门响应提前，降挡自动补油",
    enDesc: "Sharpened throttle map with automatic rev-matching",
    exhaustDb: 86,
    rideDropMm: -10,
    shiftMs: 95,
    redlineAlert: false,
  },
  "sport-plus": {
    label: "Sport Plus",
    zhDesc: "赛道级底盘支撑与全开排气声浪",
    enDesc: "Firm chassis staging with full acoustic bypass",
    exhaustDb: 96,
    rideDropMm: -20,
    shiftMs: 62,
    redlineAlert: false,
  },
  track: {
    label: "Track",
    zhDesc: "最低车身重心、主动尾翼锁定与 9,000 RPM 红区警示",
    enDesc: "Lowest stance, locked aero wing & 9,000 RPM redline alert",
    exhaustDb: 103,
    rideDropMm: -25,
    shiftMs: 48,
    redlineAlert: true,
  },
};

export default function PorscheConfiguratorExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [paintId, setPaintId] = React.useState("chalk");
  const [wheelId, setWheelId] = React.useState<WheelDesign>("centerlock");
  const [caliperId, setCaliperId] = React.useState("red");
  const [driveMode, setDriveMode] = React.useState<DriveMode>("sport-plus");
  const [savedCode, setSavedCode] = React.useState<string | null>(null);

  const paint = PAINTS.find((p) => p.id === paintId) ?? PAINTS[0];
  const wheel = WHEELS.find((w) => w.id === wheelId) ?? WHEELS[0];
  const caliper = CALIPERS.find((c) => c.id === caliperId) ?? CALIPERS[0];
  const mode = DRIVE_MODES[driveMode];

  const basePrice = 246800;
  const totalEur = basePrice + paint.deltaEur + wheel.deltaEur + caliper.deltaEur;

  const handleSaveBuild = () => {
    setSavedCode(`SD91-${paint.id.slice(0, 2).toUpperCase()}${totalEur % 1000}`);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Configurator Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--prs-border)] pb-4">
          <div className="flex items-center gap-3">
            <StuttgartMark className="h-7 w-7" />
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prs-ink-muted)] uppercase">
                {isZh ? "斯图加特动力 · 实时选装配置器" : "STUTTGART DYNAMICS · LIVE CONFIGURATOR"}
              </div>
              <h1
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-xl font-bold tracking-[-0.025em]"
              >
                SD-91 Turbo S Track
              </h1>
            </div>
          </div>

          <div className="prs-tabular flex flex-wrap items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] text-[var(--prs-ink-muted)]">
                {isZh ? "当前配置总价" : "Configured Price"}
              </div>
              <div className="font-mono text-xl font-bold text-[var(--prs-ink)]">
                €{totalEur.toLocaleString("en-US")}
              </div>
            </div>
            <PorscheButton variant="primary" size="sm" onClick={handleSaveBuild}>
              <span>{isZh ? "生成配置码" : "Save Code"}</span>
            </PorscheButton>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Live Vehicle Stage + Acoustic Drive Mode Switcher */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <PorscheCard surface="surface" className="p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--prs-ink-secondary)]">
                  {isZh ? paint.zh : paint.en} · {isZh ? wheel.zh : wheel.en}
                </span>
                {mode.redlineAlert ? (
                  <PorscheTag tone="error">9,000 RPM TRACK MODE</PorscheTag>
                ) : (
                  <PorscheTag tone="neutral">{mode.label.toUpperCase()}</PorscheTag>
                )}
              </div>

              <CoupeSilhouetteSvg
                bodyColor={paint.hex}
                caliperColor={caliper.hex}
                wheelDesign={wheel.id}
                lowered={driveMode === "sport-plus" || driveMode === "track"}
              />

              {savedCode ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--prs-bg-canvas)",
                    borderColor: "var(--prs-border-strong)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="prs-reveal mt-4 flex items-center justify-between border px-3.5 py-2 text-xs"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--prs-success-ink)]">
                    <Check size={14} />
                    <span>{isZh ? "配置码已保存" : "Configuration code saved"}</span>
                  </span>
                  <span className="font-mono font-bold text-[var(--prs-ink)]">{savedCode}</span>
                </div>
              ) : null}
            </PorscheCard>

            {/* Acoustic Drive-Mode Switcher */}
            <PorscheCard surface="canvas" className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Volume2 size={16} strokeWidth={1.65} />
                  <span>{isZh ? "声浪与底盘驾驶模式" : "Acoustic & Chassis Drive Mode"}</span>
                </div>
                <span className="font-mono text-xs text-[var(--prs-ink-muted)]">
                  {mode.exhaustDb} dB · {mode.rideDropMm} mm
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.keys(DRIVE_MODES) as DriveMode[]).map((key) => {
                  const active = driveMode === key;
                  const isTrack = key === "track";
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setDriveMode(key)}
                      style={{
                        backgroundColor: active
                          ? isTrack
                            ? "var(--prs-racing-red)"
                            : "var(--prs-cta-bg)"
                          : "var(--prs-bg-surface)",
                        color: active
                          ? isTrack
                            ? "#ffffff"
                            : "var(--prs-cta-fg)"
                          : "var(--prs-ink)",
                        borderRadius: "var(--prs-radius-sm)",
                      }}
                      className="prs-motion cursor-pointer px-3 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
                    >
                      {DRIVE_MODES[key].label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-[var(--prs-ink-secondary)]">
                {isZh ? mode.zhDesc : mode.enDesc}
              </p>

              <div className="prs-tabular grid grid-cols-3 gap-3 border-t border-[var(--prs-border)] pt-3 font-mono text-xs">
                <div>
                  <div className="text-[10px] text-[var(--prs-ink-muted)]">EXHAUST</div>
                  <div className="mt-0.5 font-bold">{mode.exhaustDb} dB</div>
                </div>
                <div>
                  <div className="text-[10px] text-[var(--prs-ink-muted)]">RIDE HEIGHT</div>
                  <div className="mt-0.5 font-bold">{mode.rideDropMm} mm</div>
                </div>
                <div>
                  <div className="text-[10px] text-[var(--prs-ink-muted)]">SHIFT TIME</div>
                  <div className="mt-0.5 font-bold">{mode.shiftMs} ms</div>
                </div>
              </div>
            </PorscheCard>
          </div>

          {/* Right: Exterior Paint, Wheels & Caliper Selectors */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <PorscheCard surface="canvas" className="space-y-4 p-5">
              <h2 className="text-xs font-bold tracking-[0.08em] text-[var(--prs-ink-muted)] uppercase">
                {isZh ? "1. 外观金属车漆" : "1. Exterior Paint"}
              </h2>
              <div className="grid grid-cols-5 gap-2.5">
                {PAINTS.map((swatch) => {
                  const selected = swatch.id === paint.id;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setPaintId(swatch.id)}
                      aria-label={isZh ? swatch.zh : swatch.en}
                      style={{
                        backgroundColor: swatch.hex,
                        borderColor: selected ? "var(--prs-ink)" : "var(--prs-border-strong)",
                        borderRadius: "var(--prs-radius-sm)",
                        boxShadow: selected
                          ? "0 0 0 2px var(--prs-bg-canvas), 0 0 0 4px var(--prs-ink)"
                          : "none",
                      }}
                      className="prs-motion h-11 w-full cursor-pointer border"
                    />
                  );
                })}
              </div>
              <div className="prs-tabular flex items-center justify-between text-xs">
                <span className="font-semibold">{isZh ? paint.zh : paint.en}</span>
                <span className="font-mono text-[var(--prs-ink-muted)]">
                  {paint.deltaEur === 0
                    ? isZh
                      ? "标配"
                      : "Included"
                    : `+€${paint.deltaEur.toLocaleString("en-US")}`}
                </span>
              </div>
            </PorscheCard>

            <PorscheCard surface="canvas" className="space-y-3 p-5">
              <h2 className="text-xs font-bold tracking-[0.08em] text-[var(--prs-ink-muted)] uppercase">
                {isZh ? "2. 锻造轮毂样式" : "2. Forged Wheels"}
              </h2>
              <div className="space-y-2">
                {WHEELS.map((w) => {
                  const selected = w.id === wheel.id;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setWheelId(w.id)}
                      style={{
                        backgroundColor: selected ? "var(--prs-bg-surface)" : "transparent",
                        borderColor: selected ? "var(--prs-ink)" : "var(--prs-border)",
                        borderRadius: "var(--prs-radius-sm)",
                      }}
                      className="prs-motion flex w-full cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-xs"
                    >
                      <span className="font-semibold text-[var(--prs-ink)]">
                        {isZh ? w.zh : w.en}
                      </span>
                      <span className="prs-tabular font-mono text-[var(--prs-ink-muted)]">
                        {w.deltaEur === 0 ? "€0" : `+€${w.deltaEur.toLocaleString("en-US")}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </PorscheCard>

            <PorscheCard surface="canvas" className="space-y-3 p-5">
              <h2 className="text-xs font-bold tracking-[0.08em] text-[var(--prs-ink-muted)] uppercase">
                {isZh ? "3. 制动卡钳涂装" : "3. Brake Caliper Accent"}
              </h2>
              <div className="space-y-2">
                {CALIPERS.map((c) => {
                  const selected = c.id === caliper.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCaliperId(c.id)}
                      style={{
                        backgroundColor: selected ? "var(--prs-bg-surface)" : "transparent",
                        borderColor: selected ? "var(--prs-ink)" : "var(--prs-border)",
                        borderRadius: "var(--prs-radius-sm)",
                      }}
                      className="prs-motion flex w-full cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-xs"
                    >
                      <span className="inline-flex items-center gap-2 font-semibold text-[var(--prs-ink)]">
                        <span
                          style={{ backgroundColor: c.hex }}
                          className="h-3 w-3 rounded-[2px]"
                        />
                        <span>{isZh ? c.zh : c.en}</span>
                      </span>
                      <span className="prs-tabular font-mono text-[var(--prs-ink-muted)]">
                        {c.deltaEur === 0 ? "€0" : `+€${c.deltaEur.toLocaleString("en-US")}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </PorscheCard>
          </div>
        </div>
      </div>
    </div>
  );
}
