import {
  Activity,
  Award,
  Check,
  Clock,
  Cog,
  Compass,
  Copy,
  Gauge,
  ShieldCheck,
  Sparkles,
  Timer,
  Watch,
} from "lucide-react";
import * as React from "react";
import {
  TtnBadge,
  TtnButton,
  TtnCalibreMark,
  TtnChronoSubdial,
  TtnIcon,
  TtnWatchCase,
  type TtnLocale,
  type TtnSubdialMode,
} from "../primitives";

interface CalibreShowcaseSpec {
  id: "cv01" | "cv04" | "cv09";
  refCode: string;
  title: { zh: string; en: string };
  beatRateVph: number;
  powerReserveHours: number;
  tachymeterUnits: number;
  dailyDrift: string;
  jewels: number;
  summary: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const CALIBRES: CalibreShowcaseSpec[] = [
  {
    id: "cv01",
    refCode: "CV-01-TI5",
    title: { zh: "CV-01 五级钛天文台", en: "CV-01 Grade-5 Chronometer" },
    beatRateVph: 28800,
    powerReserveHours: 64,
    tachymeterUnits: 185,
    dailyDrift: "-1.1 s/d",
    jewels: 27,
    summary: {
      zh: "4.0 Hz 无卡度砝码摆轮配双面防眩光盒型蓝宝石表镜，六方位日差稳定于 -1.1 s/d。",
      en: "4.0 Hz free-sprung balance wheel beneath box-domed double-AR sapphire crystal, regulated to -1.1 s/d across six positions.",
    },
    icon: Watch,
  },
  {
    id: "cv04",
    refCode: "CV-04-FLY",
    title: { zh: "CV-04 高频飞返计时", en: "CV-04 High-Beat Flyback" },
    beatRateVph: 36000,
    powerReserveHours: 56,
    tachymeterUnits: 310,
    dailyDrift: "+0.8 s/d",
    jewels: 33,
    summary: {
      zh: "5.0 Hz 导柱轮垂直离合飞返计时机芯，支持 1/10 秒瞬跳归零与测速表圈精准读数。",
      en: "5.0 Hz column-wheel vertical-clutch flyback chronograph capturing 1/10th-second intervals with instant zero-reset.",
    },
    icon: Timer,
  },
  {
    id: "cv09",
    refCode: "CV-09-TWIN",
    title: { zh: "CV-09 双发条长动储", en: "CV-09 Twin-Barrel 72h" },
    beatRateVph: 21600,
    powerReserveHours: 72,
    tachymeterUnits: 120,
    dailyDrift: "+1.4 s/d",
    jewels: 29,
    summary: {
      zh: "串联双发条盒与硅游丝擒纵叉，整块五级拉丝钛夹板在低频 3.0 Hz 下实现 72 小时恒力输出。",
      en: "Series twin barrels and silicon escape wheel housed under brushed titanium bridges for 72 hours of steady torque.",
    },
    icon: Cog,
  },
];

interface CraftPillar {
  id: "titanium" | "sapphire" | "luminova";
  code: string;
  tone: "titanium" | "sapphire" | "lume";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  spec: string;
}

const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: "titanium",
    code: "CASE · TI-6AL-4V",
    tone: "titanium",
    icon: ShieldCheck,
    title: { zh: "五级拉丝钛金属表壳", en: "Brushed Grade-5 Titanium" },
    summary: {
      zh: "CNC 精密铣削方向性拉丝发丝纹配 1px 钻石手工倒角，兼具 349 HV 表面硬度与轻量化佩戴触感。",
      en: "Directional satin hairline brushing paired with 1px diamond-cut anglage delivering 349 HV hardness at featherweight mass.",
    },
    spec: "349 HV · 4.43 g/cm³",
  },
  {
    id: "sapphire",
    code: "OPTICS · DOUBLE AR",
    tone: "sapphire",
    icon: Sparkles,
    title: { zh: "蓝宝石防眩光表圈", en: "Double-AR Sapphire Ring" },
    summary: {
      zh: "1,800 HV 合成蓝宝石表镜辅以双面烤蓝防眩光镀膜，在暗夜工坊与白昼强光下皆保持零雾感通透。",
      en: "1,800 HV synthetic sapphire crystal with thermal-blue anti-reflective coating eliminating glare across dark and daylight benches.",
    },
    spec: "1,800 HV · 99.1% T",
  },
  {
    id: "luminova",
    code: "DIAL · GRADE X1",
    tone: "lume",
    icon: Award,
    title: { zh: "Super-LumiNova 夜光青", en: "Super-LumiNova Grade X1" },
    summary: {
      zh: "非放射性铝酸锶夜光涂层在暗室绽放高对比冷青光，白昼银盘则自然映射为深邃矿物青刻度。",
      en: "Strontium aluminate indices emit crisp Grade X1 teal luminescence in darkness and shift to high-contrast mineral teal in daylight.",
    },
    spec: "BGW9 / X1 TEAL",
  },
];

export default function BrushedTitaniumWatchLanding({ locale = "zh" }: { locale?: TtnLocale }) {
  const isZh = locale === "zh";
  const [calibreId, setCalibreId] = React.useState<CalibreShowcaseSpec["id"]>("cv01");
  const [subdialMode, setSubdialMode] = React.useState<TtnSubdialMode>("beat-rate");
  const [pillarId, setPillarId] = React.useState<CraftPillar["id"]>("luminova");
  const [copied, setCopied] = React.useState(false);

  const activeCalibre = CALIBRES.find((c) => c.id === calibreId) ?? CALIBRES[0];
  const benchCommand = `calibre-v bench inspect --ref ${activeCalibre.refCode} --beat ${activeCalibre.beatRateVph}vph --scale ${subdialMode}`;

  const handleCopyCommand = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(benchCommand).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="ttn-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Observatory Bezel Strip */}
        <header className="ttn-case flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <TtnCalibreMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ttn-display truncate text-[16px] font-bold text-[var(--ttn-ink)]">
                {isZh
                  ? "瓦尔精密时计工坊 · ATELIER CALIBRE-V"
                  : "ATELIER CALIBRE-V · VAL-DE-TRAVERS"}
              </div>
              <div className="ttn-mono truncate text-[11px] text-[var(--ttn-ink-muted)]">
                {isZh
                  ? "瑞士机械天文台认证检校站 · ISO 3159 六方位在线"
                  : "SWISS MECHANICAL HOROLOGY OBSERVATORY · ISO 3159 SIX-POSITION BENCH"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TtnBadge tone="lume">
              <span className="ttn-lume-breath h-1.5 w-1.5 rounded-full bg-[var(--ttn-lume)]" />
              <span>{isZh ? "COSC 认证就绪" : "COSC CERTIFIED"}</span>
            </TtnBadge>
            <TtnBadge tone="sapphire">{activeCalibre.dailyDrift}</TtnBadge>
          </div>
        </header>

        {/* Flagship Hero Stage */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TtnWatchCase
            active
            calibreCode={`TN-THEME-085 · ${activeCalibre.refCode} · SWISS HOROLOGY`}
            showScrews
            className="lg:col-span-7"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <TtnBadge tone="lume">{activeCalibre.refCode}</TtnBadge>
                <TtnBadge tone="sapphire">
                  {isZh ? "五级拉丝钛金 · 蓝宝石表圈" : "GRADE-5 TI · SAPPHIRE BEZEL"}
                </TtnBadge>
              </div>

              <div className="space-y-3">
                <h1 className="ttn-display text-[28px] leading-[1.12] font-bold text-[var(--ttn-ink)] sm:text-[38px]">
                  {isZh
                    ? "在五级拉丝钛金与蓝宝石表圈之间，校准每秒八次的机械韵律。"
                    : "Machined in Grade-5 titanium and sapphire crystal — calibrated to eight beats a second."}
                </h1>
                <p className="max-w-[54ch] text-[14.5px] leading-[1.68] text-[var(--ttn-ink-sub)]">
                  {isZh
                    ? "瓦尔精密时计工坊以方向性微发丝拉丝钛金属、下沉式太阳纹计时副盘、滚花表冠棘轮与 Super-LumiNova 夜光青刻度，构筑冷峻克制的瑞士机械时计界面，并原生支持白昼喷砂银钛高对比模式。"
                    : "Atelier Calibre-V pairs directional brushed Grade-5 titanium plates, recessed engine-turned chronograph subdials, knurled crown controls, and Super-LumiNova teal indices across smoked dark and daylight bead-blasted silver titanium."}
                </p>
              </div>

              {/* Calibre Selector */}
              <div className="space-y-2">
                <div className="ttn-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ttn-ink-muted)] uppercase">
                  {isZh ? "切换当前装配自产机芯" : "SELECT ACTIVE IN-HOUSE CALIBRE"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {CALIBRES.map((cal) => (
                    <TtnButton
                      key={cal.id}
                      variant="outline"
                      size="sm"
                      selected={cal.id === calibreId}
                      onClick={() => setCalibreId(cal.id)}
                    >
                      <TtnIcon icon={cal.icon} size="xs" />
                      <span>{isZh ? cal.title.zh : cal.title.en}</span>
                    </TtnButton>
                  ))}
                </div>
                <p className="pt-1 text-[13px] leading-relaxed text-[var(--ttn-ink-sub)]">
                  {isZh ? activeCalibre.summary.zh : activeCalibre.summary.en}
                </p>
              </div>

              {/* Bench Inspection CLI Command */}
              <div className="ttn-subdial-well flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="ttn-mono block text-[12px] whitespace-nowrap text-[var(--ttn-lume-text)]">
                    $ {benchCommand}
                  </code>
                </div>
                <TtnButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopyCommand}
                  className="shrink-0"
                >
                  <TtnIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已复制指令"
                        : "Copied"
                      : isZh
                        ? "复制检校指令"
                        : "Copy Bench CLI"}
                  </span>
                </TtnButton>
              </div>
            </div>
          </TtnWatchCase>

          {/* Right Column: Live Recessed Chronograph Subdial + Calibre Telemetry */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <TtnWatchCase active calibreCode="INTERACTIVE CHRONOGRAPH SUBDIAL" showScrews>
              <TtnChronoSubdial
                mode={subdialMode}
                onModeChange={setSubdialMode}
                beatRateVph={activeCalibre.beatRateVph}
                powerReserveHours={activeCalibre.powerReserveHours}
                tachymeterUnits={activeCalibre.tachymeterUnits}
                sweepActive
                locale={locale}
              />

              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="ttn-brushed-plate p-2.5">
                  <div className="ttn-mono text-[10px] text-[var(--ttn-ink-muted)] uppercase">
                    {isZh ? "振频" : "BEAT"}
                  </div>
                  <div className="ttn-mono mt-0.5 text-[13.5px] font-bold text-[var(--ttn-lume-text)]">
                    {(activeCalibre.beatRateVph / 7200).toFixed(1)} Hz
                  </div>
                </div>
                <div className="ttn-brushed-plate p-2.5">
                  <div className="ttn-mono text-[10px] text-[var(--ttn-ink-muted)] uppercase">
                    {isZh ? "动储" : "RESERVE"}
                  </div>
                  <div className="ttn-mono mt-0.5 text-[13.5px] font-bold text-[var(--ttn-ink)]">
                    {activeCalibre.powerReserveHours} h
                  </div>
                </div>
                <div className="ttn-brushed-plate p-2.5">
                  <div className="ttn-mono text-[10px] text-[var(--ttn-ink-muted)] uppercase">
                    {isZh ? "宝石" : "JEWELS"}
                  </div>
                  <div className="ttn-mono mt-0.5 text-[13.5px] font-bold text-[var(--ttn-ruby-text)]">
                    {activeCalibre.jewels} Ruby
                  </div>
                </div>
              </div>
            </TtnWatchCase>
          </div>
        </section>

        {/* Three Horology Craft Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {CRAFT_PILLARS.map((pillar) => {
            const isSelected = pillar.id === pillarId;
            return (
              <TtnWatchCase key={pillar.id} active={isSelected}>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <TtnBadge tone={pillar.tone}>{pillar.code}</TtnBadge>
                      <TtnIcon
                        icon={pillar.icon}
                        size="md"
                        className="text-[var(--ttn-lume-text)]"
                      />
                    </div>
                    <h2 className="ttn-display text-[17px] font-bold text-[var(--ttn-ink)]">
                      {isZh ? pillar.title.zh : pillar.title.en}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ttn-ink-sub)]">
                      {isZh ? pillar.summary.zh : pillar.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--ttn-border-faint)] pt-3">
                    <span className="ttn-mono text-[12px] font-semibold text-[var(--ttn-ink-muted)]">
                      {pillar.spec}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPillarId(pillar.id)}
                      className="ttn-transition ttn-mono cursor-pointer text-[12px] font-semibold text-[var(--ttn-lume-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttn-lume)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 当前检视"
                          : "● INSPECTING"
                        : isZh
                          ? "锁定材质 →"
                          : "INSPECT →"}
                    </button>
                  </div>
                </div>
              </TtnWatchCase>
            );
          })}
        </section>

        {/* Observatory Coordinates & Hallmark Footer */}
        <footer className="ttn-case flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-4 text-[var(--ttn-ink-sub)]">
            <span className="inline-flex items-center gap-1.5">
              <TtnIcon icon={Compass} size="xs" className="text-[var(--ttn-lume-text)]" />
              <span className="ttn-mono">46°54&apos;N 06°36&apos;E · FLEURIER</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TtnIcon icon={Gauge} size="xs" className="text-[var(--ttn-sapphire-text)]" />
              <span className="ttn-mono">{activeCalibre.beatRateVph.toLocaleString()} vph</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TtnIcon icon={Activity} size="xs" className="text-[var(--ttn-gold-text)]" />
              <span>{isZh ? "六方位恒温走时检校" : "Six-Position Thermal Regulation"}</span>
            </span>
          </div>
          <span className="ttn-mono inline-flex items-center gap-1.5 text-[var(--ttn-ink-muted)]">
            <TtnIcon icon={Clock} size="xs" />
            <span>ATELIER CALIBRE-V · ISO 3159</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
