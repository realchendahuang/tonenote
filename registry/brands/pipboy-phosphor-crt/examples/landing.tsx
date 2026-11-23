import { Activity, Check, Compass, Copy, Radio, Shield, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  PpbBadge,
  PpbButton,
  PpbCrtFrame,
  PpbGeigerGauge,
  PpbIcon,
  PpbRotaryTabs,
  PpbSegmentedBar,
  PpbTubeSwitcher,
  PpbVaultMark,
  ppbTubeClass,
  type PpbLocale,
  type PpbTubeId,
} from "../primitives";

type RotaryModeId = "stat" | "inv" | "data" | "map" | "radio";

interface SectorTelemetry {
  id: RotaryModeId;
  code: string;
  label: { zh: string; en: string };
  headline: { zh: string; en: string };
  brief: { zh: string; en: string };
  geigerRate: number;
  hp: number;
  ap: number;
  rad: number;
  cli: string;
  readouts: Array<{ key: string; value: string }>;
}

const ROTARY_MODES: SectorTelemetry[] = [
  {
    id: "stat",
    code: "STAT",
    label: { zh: "体征", en: "STAT" },
    headline: {
      zh: "P31 单色荧光腕机 · 全身生理与辐射联检",
      en: "P31 Phosphor Wrist Terminal · Bio-Status & Dosimetry",
    },
    brief: {
      zh: "地堡野外四型（VFM-04）以 528 nm 单色荧光束呈现生命值、行动点与实时盖革读数，切换浅色模式即刻转为日光橄榄野战手册纸面。",
      en: "VAULTFIELD MARK-IV renders vitality, action points, and live Geiger telemetry in sharp 528 nm phosphor green — flipping to daylight olive field-manual paper outdoors.",
    },
    geigerRate: 0.42,
    hp: 92,
    ap: 84,
    rad: 14,
    cli: "vfm04-os diag --tube p31 --geiger live --sector 07-NORTH",
    readouts: [
      { key: "HEART", value: "68 BPM" },
      { key: "O2 SAT", value: "98.4%" },
      { key: "CORE", value: "36.7 C" },
      { key: "CELL", value: "94% (18h)" },
    ],
  },
  {
    id: "inv",
    code: "INV",
    label: { zh: "物资", en: "INV" },
    headline: {
      zh: "野战背囊配重与抗辐补给总览",
      en: "Field Pack Weight & Rad-Filter Allocation",
    },
    brief: {
      zh: "实时追踪医疗注射剂、碘片、便携传感器与微型聚变电池负重，确保高辐射扇区长距机动不超载。",
      en: "Tracks trauma auto-injectors, potassium-iodide filters, portable sensors, and micro-fusion cells so field excursions remain under load ceiling.",
    },
    geigerRate: 1.35,
    hp: 86,
    ap: 76,
    rad: 28,
    cli: "vfm04-os inventory --audit-weight --cap 80.0kg",
    readouts: [
      { key: "WEIGHT", value: "46.5 / 80 KG" },
      { key: "MEDS", value: "09 UNITS" },
      { key: "FILTERS", value: "04 ACTIVE" },
      { key: "CELLS", value: "06 FUSION" },
    ],
  },
  {
    id: "data",
    code: "DATA",
    label: { zh: "日志", en: "DATA" },
    headline: {
      zh: "外勤任务指令与避难所加密通联日志",
      en: "Field Directives & Encrypted Bunker Dispatch",
    },
    brief: {
      zh: "汇集 7 号气闸气象站回传、地下水泵巡检任务及低功耗短波校验报文，所有数值均按等宽表格对齐。",
      en: "Aggregates Airlock-07 weather relays, aquifer pump inspections, and low-power HF verification logs in crisp tabular monospace.",
    },
    geigerRate: 0.68,
    hp: 94,
    ap: 90,
    rad: 18,
    cli: "vfm04-os dispatch --pull-queue --verify-crc",
    readouts: [
      { key: "TASKS", value: "03 ACTIVE" },
      { key: "UPLINK", value: "14.22 MHz" },
      { key: "CRC", value: "PASS 100%" },
      { key: "LOG", value: "128 KB FREE" },
    ],
  },
  {
    id: "map",
    code: "MAP",
    label: { zh: "扇区", en: "MAP" },
    headline: {
      zh: "地表等高网格与低辐射安全走廊导航",
      en: "Surface Grid & Low-Dosage Transit Corridor",
    },
    brief: {
      zh: "结合离线等高线矢量与盖革热点缓存，避开 5.0 mSv/h 以上沉降带，规划返回 04 号地堡的最短通路。",
      en: "Combines offline topographic vectors and cached Geiger hotspots to route safely around >5.0 mSv/h fallout pockets back to Shelter 04.",
    },
    geigerRate: 2.84,
    hp: 82,
    ap: 68,
    rad: 42,
    cli: "vfm04-os route --from GRID-C4 --to SHELTER-04 --avoid-rad 3.0",
    readouts: [
      { key: "GRID", value: "38.42N 114.1E" },
      { key: "DIST", value: "2.4 KM" },
      { key: "WIND", value: "NW 14 KM/H" },
      { key: "VIS", value: "CLEAR" },
    ],
  },
  {
    id: "radio",
    code: "RADIO",
    label: { zh: "电台", en: "RADIO" },
    headline: {
      zh: "短波信标监听与地下气象广播频段",
      en: "Shortwave Beacon Scanner & Bunker Weather Band",
    },
    brief: {
      zh: "锁相监听避难所主站定时校时信号、无人中继塔风向播报与紧急求援频段，抗干扰零漂移。",
      en: "Phase-locked receiver scanning shelter time-sync beacons, relay tower wind bulletins, and emergency distress bands without carrier drift.",
    },
    geigerRate: 0.31,
    hp: 96,
    ap: 92,
    rad: 10,
    cli: "vfm04-os radio --tune 104.8MHz --squelch auto",
    readouts: [
      { key: "FREQ", value: "104.8 MHz" },
      { key: "SIGNAL", value: "-54 dBm" },
      { key: "BEACON", value: "LOCKED" },
      { key: "NOISE", value: "LOW" },
    ],
  },
];

export default function PipboyPhosphorCrtLanding({ locale = "zh" }: { locale?: PpbLocale }) {
  const isZh = locale === "zh";
  const [tube, setTube] = React.useState<PpbTubeId>("p31");
  const [activeMode, setActiveMode] = React.useState<RotaryModeId>("stat");
  const [copied, setCopied] = React.useState(false);

  const current = ROTARY_MODES.find((m) => m.id === activeMode) ?? ROTARY_MODES[0];

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(current.cli).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Hardware Bezel Header */}
        <header className="ppb-panel flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <PpbVaultMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ppb-display truncate text-[16px] font-bold text-[var(--ppb-ink)]">
                {isZh ? "地堡野外四型 · VAULTFIELD MARK-IV" : "VAULTFIELD MARK-IV WRIST OS"}
              </div>
              <div className="ppb-mono truncate text-[11px] text-[var(--ppb-ink-muted)]">
                {isZh
                  ? "ROM v4.08 · P31 单色荧光显像管 · 盖革传感器就绪"
                  : "ROM v4.08 · P31 MONOCHROME CRT · GEIGER PROBE ONLINE"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PpbBadge tone="tube">
              <span className="ppb-cursor-blink h-2 w-2 rounded-[1px] bg-[var(--ppb-tube)]" />
              <span>{isZh ? "系统正常" : "OS NOMINAL"}</span>
            </PpbBadge>
            <PpbTubeSwitcher tube={tube} onChange={setTube} locale={locale} />
          </div>
        </header>

        {/* Mechanical Rotary Mode Tabs */}
        <PpbRotaryTabs
          value={activeMode}
          onChange={setActiveMode}
          items={ROTARY_MODES.map((m) => ({
            id: m.id,
            code: m.code,
            label: isZh ? m.label.zh : "",
          }))}
        />

        {/* Main Hero Split: Status Bars + Live Geiger Dial */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <PpbCrtFrame active className="h-full">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="ppb-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ppb-tube-text)] uppercase">
                  VFM-04 // {current.code} MODULE
                </span>
                <PpbBadge tone={current.geigerRate >= 2.2 ? "rad" : "phosphor"}>
                  {current.geigerRate.toFixed(2)} mSv/h
                </PpbBadge>
              </div>

              <h1 className="ppb-display mt-2.5 text-[24px] leading-[1.18] font-bold text-[var(--ppb-ink)] sm:text-[30px]">
                {current.headline[isZh ? "zh" : "en"]}
              </h1>
              <p className="mt-2.5 max-w-[58ch] text-[14px] leading-[1.65] text-[var(--ppb-ink-sub)]">
                {current.brief[isZh ? "zh" : "en"]}
              </p>

              {/* Chunky Segmented Vitality / AP / Radiation Bars */}
              <div className="mt-5 space-y-3 border-t border-[var(--ppb-border-faint)] pt-4">
                <PpbSegmentedBar
                  label={isZh ? "生命体征 HP" : "VITALITY HP"}
                  value={current.hp}
                  max={100}
                  segments={14}
                  tone="tube"
                />
                <PpbSegmentedBar
                  label={isZh ? "行动点数 AP" : "ACTION RESERVE AP"}
                  value={current.ap}
                  max={100}
                  segments={14}
                  tone="amber"
                />
                <PpbSegmentedBar
                  label={isZh ? "环境辐射负载 RAD" : "RADIATION LOAD"}
                  value={current.rad}
                  max={100}
                  segments={14}
                  tone={current.rad >= 40 ? "danger" : "rad"}
                  unit="%"
                />
              </div>

              {/* Command Strip */}
              <div className="ppb-chamber mt-5 flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="ppb-mono block text-[12px] whitespace-nowrap text-[var(--ppb-tube-text)]">
                    $ {current.cli}
                  </code>
                </div>
                <PpbButton
                  variant="outline"
                  onClick={handleCopy}
                  className="shrink-0 px-3 py-1.5 text-[11px]"
                >
                  <PpbIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied ? (isZh ? "已复制" : "COPIED") : isZh ? "复制指令" : "COPY CMD"}
                  </span>
                </PpbButton>
              </div>
            </PpbCrtFrame>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-5">
            <PpbCrtFrame>
              <PpbGeigerGauge rateMSv={current.geigerRate} locale={locale} />
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {current.readouts.map((item) => (
                  <div key={item.key} className="ppb-deck p-2.5">
                    <div className="ppb-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)] uppercase">
                      {item.key}
                    </div>
                    <div className="ppb-mono mt-0.5 text-[14px] font-bold text-[var(--ppb-ink)]">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </PpbCrtFrame>
          </div>
        </section>

        {/* Bottom 3 Field Capability Modules */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Activity,
              tag: "P31 / P3 CRT",
              title: isZh ? "单色磷光与日光橄榄双极" : "Monochrome CRT & Olive Paper",
              body: isZh
                ? "暗室地堡保持深绿 P31 显像管护眼对比，外出日光下自动映射军用橄榄野战手册纸面。"
                : "Preserves eye-safe P31 green-phosphor CRT contrast indoors and converts cleanly to olive field-manual paper outdoors.",
            },
            {
              icon: Shield,
              tag: "SEGMENTED LED",
              title: isZh ? "粗体分段体征与辐射计量" : "Chunky Segmented Gauges",
              body: isZh
                ? "拒绝平滑渐变条，以 2px 倒角离散荧光块量化生命、行动点与 mSv/h 辐射暴露，戴手套一瞥即辨。"
                : "Replaces smooth consumer sliders with quantized 2px phosphor blocks for instant gloved field readability.",
            },
            {
              icon: Radio,
              tag: "ROTARY BEZEL",
              title: isZh ? "机械旋钮页签与短波联检" : "Rotary Bezel & HF Relay",
              body: isZh
                ? "五大硬件旋钮档位配合 100ms 阻尼段落切换，离线等高网格与加密通联日志零漂移稳定展示。"
                : "Five tactile hardware mode detents snap in 100ms, anchoring offline grid maps and HF dispatch streams.",
            },
          ].map((card) => (
            <PpbCrtFrame key={card.tag} scanlines={false}>
              <div className="flex items-center justify-between gap-2">
                <PpbIcon icon={card.icon} size="md" className="text-[var(--ppb-tube-text)]" />
                <span className="ppb-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ppb-ink-muted)]">
                  {card.tag}
                </span>
              </div>
              <h2 className="ppb-display mt-3 text-[16px] font-bold text-[var(--ppb-ink)]">
                {card.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ppb-ink-sub)]">
                {card.body}
              </p>
            </PpbCrtFrame>
          ))}
        </section>

        {/* Compact Status Strip */}
        <footer className="ppb-deck flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11.5px]">
          <div className="ppb-mono flex items-center gap-2 text-[var(--ppb-ink-sub)]">
            <PpbIcon icon={Terminal} size="xs" className="text-[var(--ppb-tube-text)]" />
            <span>{isZh ? "扇区 04 地堡主时钟已同步" : "SHELTER-04 MASTER CLOCK SYNCED"}</span>
          </div>
          <div className="ppb-mono flex items-center gap-3 text-[var(--ppb-ink-muted)]">
            <span className="inline-flex items-center gap-1">
              <PpbIcon icon={Compass} size="xs" /> N 38.42
            </span>
            <span className="inline-flex items-center gap-1">
              <PpbIcon icon={Zap} size="xs" /> 94% CELL
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
