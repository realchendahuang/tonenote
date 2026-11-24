import { Check, Feather, Volume2 } from "lucide-react";
import * as React from "react";
import {
  CoupeSilhouetteSvg,
  PorscheButton,
  PorscheCard,
  PorscheChronoDial,
  PorscheHeader,
  PorscheSwitch,
  PorscheTag,
  type WheelDesign,
} from "../primitives";

interface PaintSwatch {
  id: string;
  zh: string;
  en: string;
  hex: string;
  pts?: boolean;
  deltaEur: number;
}

const PAINTS: PaintSwatch[] = [
  { id: "carrara", zh: "卡拉拉纯白", en: "Carrara White", hex: "#f4f5f7", deltaEur: 0 },
  { id: "chalk", zh: "冰川蜡灰", en: "Chalk Gray", hex: "#cfd3da", deltaEur: 3180 },
  { id: "gentian", zh: "龙胆深蓝", en: "Gentian Blue", hex: "#1c335e", deltaEur: 1420 },
  {
    id: "oak-green",
    zh: "橡木金属绿 (PTS)",
    en: "Oak Green (PTS)",
    hex: "#284034",
    pts: true,
    deltaEur: 11430,
  },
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
    rpm: number;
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
    rpm: 2800,
    exhaustDb: 74,
    rideDropMm: 0,
    shiftMs: 140,
    redlineAlert: false,
  },
  sport: {
    label: "Sport",
    zhDesc: "油门响应提前，降挡自动补油",
    enDesc: "Sharpened throttle map with automatic rev-matching",
    rpm: 5600,
    exhaustDb: 86,
    rideDropMm: -10,
    shiftMs: 95,
    redlineAlert: false,
  },
  "sport-plus": {
    label: "Sport Plus",
    zhDesc: "赛道级底盘支撑与全开排气声浪",
    enDesc: "Firm chassis staging with full acoustic bypass",
    rpm: 7400,
    exhaustDb: 96,
    rideDropMm: -20,
    shiftMs: 62,
    redlineAlert: false,
  },
  track: {
    label: "Track",
    zhDesc: "最低车身重心、主动尾翼锁定与 9,000 RPM 红区警示",
    enDesc: "Lowest stance, locked DRS wing & 9,000 RPM redline alert",
    rpm: 8800,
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
  const [weissachPkg, setWeissachPkg] = React.useState(true);
  const [driveMode, setDriveMode] = React.useState<DriveMode>("sport-plus");
  const [savedCode, setSavedCode] = React.useState<string | null>(null);

  const paint = PAINTS.find((p) => p.id === paintId) ?? PAINTS[0];
  const wheel = WHEELS.find((w) => w.id === wheelId) ?? WHEELS[0];
  const caliper = CALIPERS.find((c) => c.id === caliperId) ?? CALIPERS[0];
  const mode = DRIVE_MODES[driveMode];

  const basePrice = 246800;
  const weissachDelta = weissachPkg ? 33520 : 0;
  const totalEur = basePrice + paint.deltaEur + wheel.deltaEur + caliper.deltaEur + weissachDelta;
  const curbWeight = 1468 - (weissachPkg ? 18 : 0) - (wheel.id === "magnesium" ? 8 : 0);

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
      className="min-h-full w-full overflow-x-hidden"
    >
      <PorscheHeader locale={locale} activeNav="configurator" />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-8">
        {/* Top Configurator Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--prs-border)] pb-4">
          <div>
            <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prs-ink-muted)] uppercase">
              {isZh ? "斯图加特动力 · 实时选装配置器" : "STUTTGART DYNAMICS · CAR CONFIGURATOR"}
            </div>
            <h1
              style={{ fontFamily: "var(--prs-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              SD-91 GT Track RS
            </h1>
          </div>

          <div className="prs-tabular flex flex-wrap items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] text-[var(--prs-ink-muted)]">
                {isZh ? "当前配置总价 · 整备质量" : "Configured Total · DIN Weight"}
              </div>
              <div className="font-mono text-xl font-bold text-[var(--prs-ink)]">
                €{totalEur.toLocaleString("en-US")}{" "}
                <span className="text-xs font-semibold text-[var(--prs-ink-muted)]">
                  · {curbWeight} kg
                </span>
              </div>
            </div>
            <PorscheButton variant="primary" size="sm" onClick={handleSaveBuild}>
              <span>{isZh ? "生成配置码" : "Save Build Code"}</span>
            </PorscheButton>
          </div>
        </div>

        {/* Main Split Configurator Studio */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left 7-Col: Dark Studio Stage + Sport Chrono + Acoustic Drive Mode */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div
              style={{
                backgroundColor: "var(--prs-stage-bg)",
                borderColor: "var(--prs-stage-border)",
                borderRadius: "var(--prs-radius-md)",
              }}
              className="border p-5 sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[#c6c8d2]">
                  {isZh ? paint.zh : paint.en} · {isZh ? wheel.zh : wheel.en}
                </span>
                {mode.redlineAlert ? (
                  <PorscheTag tone="error">9,000 RPM TRACK MODE</PorscheTag>
                ) : (
                  <span className="rounded-[4px] bg-[#212225] px-2 py-0.5 font-mono text-[10.5px] font-semibold text-[#fbfcff]">
                    {mode.label.toUpperCase()}
                  </span>
                )}
              </div>

              <CoupeSilhouetteSvg
                bodyColor={paint.hex}
                caliperColor={caliper.hex}
                wheelDesign={wheel.id}
                lowered={driveMode === "sport-plus" || driveMode === "track"}
                swanNeckWing={weissachPkg}
                studioDark
              />

              {savedCode ? (
                <div
                  role="status"
                  className="prs-reveal mt-4 flex items-center justify-between rounded-[4px] border border-[#34363d] bg-[#1a1b20] px-3.5 py-2 text-xs text-[#fbfcff]"
                >
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#7ae072]">
                    <Check size={14} />
                    <span>{isZh ? "配置代码已生成" : "Build code generated"}</span>
                  </span>
                  <span className="font-mono font-bold">{savedCode}</span>
                </div>
              ) : null}
            </div>

            {/* Drive Mode Switcher + Linked Sport Chrono Dial */}
            <div className="grid gap-4 sm:grid-cols-12">
              <PorscheCard surface="canvas" className="space-y-4 p-5 sm:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <Volume2 size={16} strokeWidth={1.65} />
                    <span>{isZh ? "声浪与底盘驾驶模式" : "Acoustic & Chassis Mode"}</span>
                  </div>
                  <span className="font-mono text-xs text-[var(--prs-ink-muted)]">
                    {mode.rideDropMm} mm
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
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

                <p className="text-xs leading-relaxed text-[var(--prs-ink-secondary)]">
                  {isZh ? mode.zhDesc : mode.enDesc}
                </p>
              </PorscheCard>

              <div className="sm:col-span-5">
                <PorscheChronoDial
                  rpm={mode.rpm}
                  modeLabel={mode.label.toUpperCase()}
                  shiftMs={mode.shiftMs}
                  exhaustDb={mode.exhaustDb}
                  redline={mode.redlineAlert}
                />
              </div>
            </div>
          </div>

          {/* Right 5-Col: Exterior Paint, Wheels, Calipers & Weissach Package */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <PorscheCard surface="canvas" className="space-y-3.5 p-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold tracking-[0.08em] text-[var(--prs-ink-muted)] uppercase">
                  {isZh ? "1. 外观金属与定制车漆" : "1. Exterior & PTS Paint"}
                </h2>
                {paint.pts ? <PorscheTag tone="info">PTS</PorscheTag> : null}
              </div>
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
                {isZh ? "3. 制动卡钳涂装" : "3. Brake Calipers"}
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

            {/* Weissach Lightweight Carbon Package */}
            <PorscheCard surface="surface" className="flex items-center justify-between gap-4 p-4">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--prs-ink)]">
                  <Feather size={14} />
                  <span>{isZh ? "Weissach 碳纤轻量化套件" : "Weissach Carbon Package"}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[var(--prs-ink-muted)]">
                  {isZh
                    ? "含天鹅颈主动尾翼、碳纤车顶与防滚架（-18 kg · +€33,520）"
                    : "Swan-neck active wing, CFRP roof & roll cage (-18 kg · +€33,520)"}
                </p>
              </div>
              <PorscheSwitch
                checked={weissachPkg}
                onChange={setWeissachPkg}
                label={isZh ? "Weissach 碳纤轻量化套件" : "Weissach Carbon Package"}
              />
            </PorscheCard>
          </div>
        </div>
      </div>
    </div>
  );
}
