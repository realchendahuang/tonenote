import { Flame, Home, Palette, RotateCcw, Sun } from "lucide-react";
import * as React from "react";
import {
  TrcArchCard,
  TrcArchMark,
  TrcBadge,
  TrcButton,
  TrcIcon,
  TrcSwitch,
  TrcVillaPlate,
  type TrcPlateId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const SPACES: { id: TrcPlateId; zh: string; en: string; tempBase: number }[] = [
  { id: "aegean-archway", zh: "爱琴海石灰圆拱", en: "Aegean Archway", tempBase: 1020 },
  { id: "terracotta-amphora", zh: "赤陶壁龛窑房", en: "Amphora Niche", tempBase: 1040 },
  { id: "olive-courtyard", zh: "日晒橄榄庭院", en: "Olive Courtyard", tempBase: 990 },
  { id: "limewash-loggia", zh: "三拱石灰连廊", en: "Triple Loggia", tempBase: 1010 },
];

export default function TerracottaCourtyardStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [spaceId, setSpaceId] = React.useState<TrcPlateId>("aegean-archway");
  const [sunHour, setSunHour] = React.useState(15);
  const [glaze, setGlaze] = React.useState<"terracotta" | "cobalt" | "olive">("terracotta");
  const [limewashGrain, setLimewashGrain] = React.useState(true);
  const [archedFrame, setArchedFrame] = React.useState(true);

  const activeSpace = SPACES.find((s) => s.id === spaceId) ?? SPACES[0];
  const kilnTemp = activeSpace.tempBase + (glaze === "cobalt" ? 40 : glaze === "olive" ? -20 : 0);
  const solarKelvin = sunHour <= 9 ? "3,400K" : sunHour <= 15 ? "4,900K" : "2,900K";
  const dayPhase =
    sunHour < 10
      ? isZh
        ? "晨曦凉荫"
        : "MORNING CALCE"
      : sunHour < 16
        ? isZh
          ? "午后暖阳"
          : "SIESTA SUN"
        : isZh
          ? "暮色落日"
          : "GOLDEN DUSK";

  const resetStudio = () => {
    setSpaceId("aegean-archway");
    setSunHour(15);
    setGlaze("terracotta");
    setLimewashGrain(true);
    setArchedFrame(true);
  };

  return (
    <div
      className={`trc-root min-h-full w-full overflow-x-hidden ${limewashGrain ? "trc-limewash-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="trc-courtyard-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TrcArchMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="trc-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--trc-olive-text)] uppercase">
                {isZh
                  ? "交互式地中海日光时辰与窑变釉色台"
                  : "INTERACTIVE SUN-HOUR & KILN GLAZE STUDIO"}
              </div>
              <h1 className="trc-display text-2xl font-semibold text-[var(--trc-ink)]">
                {isZh ? "石灰拱廊日光与陶土釉色工坊" : "Limewash Light & Ceramic Glaze Workbench"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TrcBadge tone="ochre">{`${String(sunHour).padStart(2, "0")}:00 · ${dayPhase}`}</TrcBadge>
            <TrcButton variant="limewash" size="sm" onClick={resetStudio}>
              <TrcIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位庭院光影" : "Reset Studio"}</span>
            </TrcButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Arched Courtyard Preview */}
          <TrcArchCard
            eyebrow={`LIVE ARCHITECTURAL STUDY · ${activeSpace.id.toUpperCase()}`}
            title={isZh ? activeSpace.zh : activeSpace.en}
            trim={glaze}
            className="lg:col-span-7"
          >
            <div
              style={{
                borderColor: "var(--trc-border)",
                backgroundColor: "var(--trc-bg-surface)",
              }}
              className={`trc-transition overflow-hidden border p-4 ${archedFrame ? "trc-arch-top" : "rounded-xl"}`}
            >
              <TrcVillaPlate
                plate={spaceId}
                sunHour={sunHour}
                glaze={glaze}
                className="h-60 w-full"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "日光色温" : "SUN KELVIN",
                  value: solarKelvin,
                  tone: "text-[var(--trc-ochre-text)]",
                },
                {
                  label: isZh ? "窑炉烧温" : "KILN TEMP",
                  value: `${kilnTemp}°C`,
                  tone: "text-[var(--trc-accent-text)]",
                },
                {
                  label: isZh ? "石灰透气率" : "CALCE POROSITY",
                  value: limewashGrain ? "92%" : "74%",
                  tone: "text-[var(--trc-olive-text)]",
                },
                {
                  label: isZh ? "主釉色系" : "GLAZE TONE",
                  value: glaze.toUpperCase(),
                  tone: "text-[var(--trc-cobalt-text)]",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{ borderColor: "var(--trc-border)" }}
                  className="trc-alcove rounded-lg border p-3"
                >
                  <div className="trc-mono text-[9.5px] font-semibold text-[var(--trc-ink-muted)] uppercase">
                    {m.label}
                  </div>
                  <div className={`trc-mono mt-1 text-base font-semibold ${m.tone}`}>{m.value}</div>
                </div>
              ))}
            </div>
          </TrcArchCard>

          {/* Right Sun & Kiln Control Panel */}
          <TrcArchCard
            eyebrow="COURTYARD ATMOSPHERE CONTROLS"
            title={isZh ? "调节海岛时辰与矿物质釉色" : "Tune Coastal Sun Hour & Mineral Glaze"}
            trim="ochre"
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Sun Hour Slider */}
              <div className="space-y-2">
                <div className="trc-mono flex items-center justify-between text-[11px] font-semibold">
                  <span className="flex items-center gap-1.5 text-[var(--trc-ink-secondary)]">
                    <TrcIcon icon={Sun} size="xs" />
                    <span>{isZh ? "地中海日光时辰" : "Mediterranean Sun Hour"}</span>
                  </span>
                  <span className="text-[var(--trc-accent-text)]">
                    {String(sunHour).padStart(2, "0")}:00
                  </span>
                </div>
                <input
                  type="range"
                  min={7}
                  max={19}
                  step={1}
                  value={sunHour}
                  onChange={(e) => setSunHour(Number(e.target.value))}
                  aria-label={isZh ? "日光时辰滑块" : "Mediterranean sun hour slider"}
                  className="w-full cursor-pointer accent-[var(--trc-accent)]"
                />
                <div className="trc-mono flex justify-between text-[9.5px] text-[var(--trc-ink-muted)]">
                  <span>07:00</span>
                  <span>13:00</span>
                  <span>19:00</span>
                </div>
              </div>

              {/* Space Switcher */}
              <div className="space-y-2 border-t border-[var(--trc-border)] pt-4">
                <div className="trc-mono flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--trc-ink-secondary)] uppercase">
                  <TrcIcon icon={Home} size="xs" />
                  <span>{isZh ? "建筑拱廊场景" : "Architectural Courtyard Space"}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SPACES.map((s) => (
                    <TrcButton
                      key={s.id}
                      size="sm"
                      variant={spaceId === s.id ? "espresso" : "limewash"}
                      onClick={() => setSpaceId(s.id)}
                    >
                      {isZh ? s.zh : s.en}
                    </TrcButton>
                  ))}
                </div>
              </div>

              {/* Glaze Triad Selector */}
              <div className="space-y-2 border-t border-[var(--trc-border)] pt-4">
                <div className="trc-mono flex items-center gap-1.5 text-[10.5px] font-semibold text-[var(--trc-ink-secondary)] uppercase">
                  <TrcIcon icon={Palette} size="xs" />
                  <span>{isZh ? "陶器与门窗矿物主釉" : "Mineral Ceramic Glaze"}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <TrcButton
                    size="sm"
                    variant={glaze === "terracotta" ? "terracotta" : "limewash"}
                    onClick={() => setGlaze("terracotta")}
                  >
                    {isZh ? "赤陶" : "Terracotta"}
                  </TrcButton>
                  <TrcButton
                    size="sm"
                    variant={glaze === "cobalt" ? "cobalt" : "limewash"}
                    onClick={() => setGlaze("cobalt")}
                  >
                    {isZh ? "钴蓝" : "Cobalt"}
                  </TrcButton>
                  <TrcButton
                    size="sm"
                    variant={glaze === "olive" ? "olive" : "limewash"}
                    onClick={() => setGlaze("olive")}
                  >
                    {isZh ? "橄榄" : "Olive"}
                  </TrcButton>
                </div>
              </div>

              {/* Material Switches */}
              <div className="space-y-3.5 border-t border-[var(--trc-border)] pt-4">
                <TrcSwitch
                  checked={limewashGrain}
                  onChange={setLimewashGrain}
                  label={isZh ? "手工刮抹石灰肌理" : "Hand-Troweled Limewash Texture"}
                />
                <TrcSwitch
                  checked={archedFrame}
                  onChange={setArchedFrame}
                  label={isZh ? "启用爱琴海圆拱画框" : "Vaulted Cycladic Arch Framing"}
                />
              </div>

              <div
                style={{
                  borderColor: "var(--trc-border)",
                  backgroundColor: "var(--trc-bg-surface)",
                  borderRadius: "var(--trc-radius-control)",
                }}
                className="flex items-start gap-2.5 border p-3 text-xs text-[var(--trc-ink-secondary)]"
              >
                <TrcIcon icon={Flame} size="sm" className="mt-0.5 text-[var(--trc-accent-text)]" />
                <span>
                  {isZh
                    ? "提示：切换全局暗色模式可立即预览暮色橄榄褐（#1C1814）烛光庭院效果。"
                    : "Tip: Toggle Dark Mode to experience the candlelit Twilight Olive-Umber (#1C1814) courtyard."}
                </span>
              </div>
            </div>
          </TrcArchCard>
        </div>
      </div>
    </div>
  );
}
