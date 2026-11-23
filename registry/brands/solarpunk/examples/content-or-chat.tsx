import {
  Activity,
  BatteryCharging,
  Cloud,
  Droplets,
  Leaf,
  Send,
  Sun,
  Thermometer,
  Wind,
} from "lucide-react";
import * as React from "react";
import {
  SlrBadge,
  SlrButton,
  SlrConservatoryMark,
  SlrDomeCard,
  SlrIcon,
  SlrMicrogridGauge,
  SlrTabs,
  SlrToggle,
  type SlrLocale,
} from "../primitives";

type DispatchMode = "charge" | "balanced" | "peak-share";

interface BlockAllocation {
  id: string;
  code: string;
  name: { zh: string; en: string };
  powerDrawKw: number;
  waterDemandLph: number;
  defaultEnabled: boolean;
}

const BLOCKS: BlockAllocation[] = [
  {
    id: "east-terraces",
    code: "BLK-E1",
    name: { zh: "东翼阶梯合院", en: "East Terrace Homes" },
    powerDrawKw: 12.4,
    waterDemandLph: 180,
    defaultEnabled: true,
  },
  {
    id: "atrium-dome",
    code: "BLK-A2",
    name: { zh: "中庭水培大温室", en: "Atrium Aquaponics Dome" },
    powerDrawKw: 8.6,
    waterDemandLph: 320,
    defaultEnabled: true,
  },
  {
    id: "tool-shed",
    code: "BLK-T3",
    name: { zh: "工具图书馆与车棚", en: "Tool Library & E-Bike Bay" },
    powerDrawKw: 6.2,
    waterDemandLph: 60,
    defaultEnabled: true,
  },
  {
    id: "south-orchard",
    code: "BLK-S4",
    name: { zh: "南坡市民果园", en: "South Civic Orchard" },
    powerDrawKw: 3.1,
    waterDemandLph: 260,
    defaultEnabled: false,
  },
];

interface SurplusFeedEntry {
  id: string;
  time: string;
  tone: "emerald" | "honey" | "cistern" | "clay";
  tag: { zh: string; en: string };
  message: { zh: string; en: string };
}

const INITIAL_FEED: SurplusFeedEntry[] = [
  {
    id: "ev-1",
    time: "12:14",
    tone: "honey",
    tag: { zh: "光伏余电", en: "SOLAR SURPLUS" },
    message: {
      zh: "南翼拱顶实时并网 +14.8 kW，已自动向工具图书馆共享电动货车桩输送绿电。",
      en: "South solar arches exporting +14.8 kW; charging bay at the Tool Library topped up automatically.",
    },
  },
  {
    id: "ev-2",
    time: "11:48",
    tone: "cistern",
    tag: { zh: "雨水调蓄", en: "CISTERN FLOW" },
    message: {
      zh: "西庭石灰石蓄水池向中庭鱼菜循环床补充 320 L/h 过滤雨水，水位稳居 82%。",
      en: "West limestone cistern routing 320 L/h filtered rain into atrium aquaponics beds; vault holds 82%.",
    },
  },
  {
    id: "ev-3",
    time: "11:20",
    tone: "emerald",
    tag: { zh: "百叶温控", en: "LOUVER VENT" },
    message: {
      zh: "穹顶玻璃百叶开启至 45°，自然谷风使花房室内温度稳定在 23.2°C。",
      en: "Conservatory louvers tilted to 45°; natural valley breeze holds atrium warmth steady at 23.2°C.",
    },
  },
];

export default function SolarpunkMicrogridConsole({ locale = "zh" }: { locale?: SlrLocale }) {
  const isZh = locale === "zh";

  const [cloudCover, setCloudCover] = React.useState(18);
  const [dispatchMode, setDispatchMode] = React.useState<DispatchMode>("balanced");
  const [louversOpen, setLouversOpen] = React.useState(true);
  const [louverAngle, setLouverAngle] = React.useState(45);
  const [cisternSharing, setCisternSharing] = React.useState(true);
  const [activeBlocks, setActiveBlocks] = React.useState<string[]>(() =>
    BLOCKS.filter((b) => b.defaultEnabled).map((b) => b.id)
  );
  const [feed, setFeed] = React.useState<SurplusFeedEntry[]>(INITIAL_FEED);
  const [dispatching, setDispatching] = React.useState(false);

  const toggleBlock = (id: string) => {
    setActiveBlocks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Real-time calculated microgrid & conservatory physics
  const solarOutputKw = Math.max(4.5, Number(((100 - cloudCover * 0.82) * 0.56).toFixed(1)));
  const windOutputKw = Number((10.5 + (louversOpen ? louverAngle * 0.14 : 2.1)).toFixed(1));
  const totalGenKw = Number((solarOutputKw + windOutputKw).toFixed(1));

  const blockLoadKw = BLOCKS.filter((b) => activeBlocks.includes(b.id)).reduce(
    (sum, b) => sum + b.powerDrawKw,
    4.2
  );

  const dispatchBoost = dispatchMode === "peak-share" ? 8.5 : dispatchMode === "charge" ? -6.0 : 0;
  const netSurplusKw = Number((totalGenKw + dispatchBoost - blockLoadKw).toFixed(1));

  const batterySoc = Math.max(
    24,
    Math.min(
      98,
      Math.round(
        76 +
          (dispatchMode === "charge" ? 14 : dispatchMode === "peak-share" ? -16 : 2) -
          cloudCover * 0.22
      )
    )
  );

  const cisternDemandLph = cisternSharing
    ? BLOCKS.filter((b) => activeBlocks.includes(b.id)).reduce(
        (sum, b) => sum + b.waterDemandLph,
        0
      )
    : 0;
  const cisternReservePct = Math.max(
    36,
    Math.min(98, Math.round(88 - cisternDemandLph * 0.025 + cloudCover * 0.12))
  );

  const greenhouseTempC = Number(
    (27.8 - cloudCover * 0.045 - (louversOpen ? louverAngle * 0.068 : 0)).toFixed(1)
  );

  const handleBroadcastDispatch = () => {
    setDispatching(true);
    window.setTimeout(() => {
      const now = new Date();
      const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const newEntry: SurplusFeedEntry = {
        id: `ev-${Date.now()}`,
        time: stamp,
        tone: netSurplusKw >= 0 ? "emerald" : "clay",
        tag: {
          zh: netSurplusKw >= 0 ? "协作调度广播" : "储能兜底提示",
          en: netSurplusKw >= 0 ? "GRID BROADCAST" : "RESERVE GUARD",
        },
        message: {
          zh: `云量 ${cloudCover}% · 光伏 ${solarOutputKw} kW + 微风 ${windOutputKw} kW，${
            netSurplusKw >= 0
              ? `净余电 +${netSurplusKw} kW 共享至 ${activeBlocks.length} 个街区`
              : `由铁锂电池（${batterySoc}%）平稳补足 ${Math.abs(netSurplusKw)} kW 缺口`
          }，雨水池供应 ${cisternDemandLph} L/h。`,
          en: `Cloud ${cloudCover}% · Solar ${solarOutputKw} kW + Wind ${windOutputKw} kW; ${
            netSurplusKw >= 0
              ? `sharing +${netSurplusKw} kW surplus across ${activeBlocks.length} blocks`
              : `LFP bank (${batterySoc}%) smoothing ${Math.abs(netSurplusKw)} kW draw`
          }, cistern flow ${cisternDemandLph} L/h.`,
        },
      };
      setFeed((prev) => [newEntry, ...prev.slice(0, 5)]);
      setDispatching(false);
    }, 260);
  };

  return (
    <div className="slr-root slr-limestone-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Console Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <SlrConservatoryMark className="h-9 w-9 shrink-0 text-[var(--slr-ink)]" />
            <div className="min-w-0">
              <div className="slr-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--slr-emerald-text)]">
                {isZh
                  ? "向阳共生社区 · 实时微电网与雨水温室控制台"
                  : "HELIOS COMMONS · MICROGRID & CISTERN CONSOLE"}
              </div>
              <h1 className="slr-display text-2xl font-bold text-[var(--slr-ink)] sm:text-3xl">
                {isZh
                  ? "能源余电与雨水温室联动调度台"
                  : "Live Microgrid Energy & Rainwater Console"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlrBadge tone={netSurplusKw >= 0 ? "emerald" : "clay"} pulse>
              <SlrIcon icon={Activity} size="xs" />
              <span>
                {netSurplusKw >= 0
                  ? isZh
                    ? `净余电 +${netSurplusKw} kW`
                    : `SURPLUS +${netSurplusKw} kW`
                  : isZh
                    ? `储能兜底 ${netSurplusKw} kW`
                    : `BATTERY DRAW ${netSurplusKw} kW`}
              </span>
            </SlrBadge>
            <SlrBadge tone="honey">
              <SlrIcon icon={Thermometer} size="xs" />
              <span>{greenhouseTempC}°C</span>
            </SlrBadge>
          </div>
        </header>

        {/* Top Live SVG Microgrid Gauge Row */}
        <SlrDomeCard
          accent="honey"
          eyebrow={
            isZh ? "实时弧形遥测 · FOUR-CHANNEL CONSERVATORY TELEMETRY" : "LIVE SVG ARC TELEMETRY"
          }
          title={
            isZh
              ? "光伏、储能、风能与雨水蓄池联动仪表"
              : "Solar, Battery, Wind & Cistern Arc Gauges"
          }
          badge={
            <SlrBadge tone="cistern">
              <SlrIcon icon={Droplets} size="xs" />
              <span>{cisternDemandLph} L/h</span>
            </SlrBadge>
          }
          className="mb-7"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SlrMicrogridGauge
              value={solarOutputKw}
              max={58}
              unit="kW"
              tone="honey"
              label={isZh ? "光伏拱顶发电" : "Solar Arch PV"}
              sublabel={isZh ? `云层遮蔽 ${cloudCover}%` : `Cloud cover ${cloudCover}%`}
            />
            <SlrMicrogridGauge
              value={batterySoc}
              max={100}
              unit="%"
              tone="emerald"
              label={isZh ? "社区铁锂储能" : "LFP Battery Bank"}
              sublabel={
                dispatchMode === "charge"
                  ? isZh
                    ? "优先蓄能中"
                    : "Charging priority"
                  : dispatchMode === "peak-share"
                    ? isZh
                      ? "峰谷互助放电"
                      : "Peak-share export"
                    : isZh
                      ? "均衡稳态运行"
                      : "Balanced dispatch"
              }
            />
            <SlrMicrogridGauge
              value={windOutputKw}
              max={24}
              unit="kW"
              tone="emerald"
              label={isZh ? "百叶穿堂微风" : "Roof Wind & Vent"}
              sublabel={
                louversOpen
                  ? isZh
                    ? `百叶开角 ${louverAngle}°`
                    : `Louvers ${louverAngle}° open`
                  : isZh
                    ? "百叶闭合保温"
                    : "Louvers sealed"
              }
            />
            <SlrMicrogridGauge
              value={cisternReservePct}
              max={100}
              unit="%"
              tone="cistern"
              label={isZh ? "石灰石雨水蓄池" : "Rainwater Cistern"}
              sublabel={
                cisternSharing
                  ? isZh
                    ? `向 ${activeBlocks.length} 个街区供水`
                    : `Feeding ${activeBlocks.length} blocks`
                  : isZh
                    ? "蓄水保底静默"
                    : "Vault hold mode"
              }
            />
          </div>
        </SlrDomeCard>

        {/* Interactive Controls + Cooperative Surplus Feed */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Interactive Simulator Controls */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <SlrDomeCard
              compact
              accent="emerald"
              eyebrow={isZh ? "环境与电网调度 · LIVE CONTROLS" : "MICROGRID & GREENHOUSE CONTROLS"}
              title={
                isZh
                  ? "调节气象云量、储能模式与百叶通气"
                  : "Tune Cloud Cover, Battery & Vent Louvers"
              }
            >
              <div className="space-y-6">
                {/* Cloud Cover Slider */}
                <div className="min-w-0">
                  <div className="mb-1.5 flex items-center justify-between gap-2">
                    <label
                      htmlFor="slr-cloud-slider"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]"
                    >
                      <SlrIcon icon={Cloud} size="xs" className="text-[var(--slr-honey-text)]" />
                      <span>{isZh ? "模拟天空云量遮蔽" : "Simulated Cloud Cover"}</span>
                    </label>
                    <span className="slr-mono text-xs font-semibold text-[var(--slr-honey-text)]">
                      {cloudCover}% → {solarOutputKw} kW
                    </span>
                  </div>
                  <input
                    id="slr-cloud-slider"
                    type="range"
                    min={0}
                    max={85}
                    value={cloudCover}
                    onChange={(e) => setCloudCover(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer accent-[var(--slr-honey-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
                  />
                  <div className="slr-mono mt-1 flex justify-between text-[10px] text-[var(--slr-ink-muted)]">
                    <span>{isZh ? "0% 晴空" : "0% Clear"}</span>
                    <span>{isZh ? "45% 多云" : "45% Broken"}</span>
                    <span>{isZh ? "85% 阴雨" : "85% Overcast"}</span>
                  </div>
                </div>

                {/* Battery Dispatch Mode */}
                <div style={{ borderColor: "var(--slr-rule-faint)" }} className="border-t pt-5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]">
                      <SlrIcon
                        icon={BatteryCharging}
                        size="xs"
                        className="text-[var(--slr-emerald-text)]"
                      />
                      <span>{isZh ? "社区蓄电池调度策略" : "Battery Dispatch Strategy"}</span>
                    </span>
                    <span className="slr-mono text-xs text-[var(--slr-ink-muted)]">
                      SoC {batterySoc}%
                    </span>
                  </div>
                  <SlrTabs
                    ariaLabel={isZh ? "蓄电池调度策略" : "Battery dispatch mode"}
                    value={dispatchMode}
                    onChange={setDispatchMode}
                    options={[
                      { value: "charge", label: isZh ? "优先蓄电" : "Charge Reserve" },
                      { value: "balanced", label: isZh ? "均衡微网" : "Balanced Grid" },
                      { value: "peak-share", label: isZh ? "峰谷余电互助" : "Peak Share" },
                    ]}
                  />
                </div>

                {/* Greenhouse Louvers */}
                <div
                  style={{ borderColor: "var(--slr-rule-faint)" }}
                  className="space-y-3 border-t pt-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]">
                        <SlrIcon icon={Wind} size="xs" className="text-[var(--slr-emerald-text)]" />
                        <span>{isZh ? "温室玻璃百叶通风" : "Greenhouse Vent Louvers"}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--slr-ink-muted)]">
                        {isZh
                          ? `当前花房室温 ${greenhouseTempC}°C，开启自然通风可减少制冷能耗。`
                          : `Atrium warmth ${greenhouseTempC}°C — natural cross-vent cuts active cooling draw.`}
                      </p>
                    </div>
                    <SlrToggle
                      checked={louversOpen}
                      onChange={setLouversOpen}
                      ariaLabel={isZh ? "切换温室玻璃百叶通风" : "Toggle greenhouse vent louvers"}
                    />
                  </div>

                  {louversOpen ? (
                    <div className="min-w-0">
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <label
                          htmlFor="slr-louver-angle"
                          className="text-[var(--slr-ink-secondary)]"
                        >
                          {isZh ? "百叶开启倾角" : "Louver Pitch Angle"}
                        </label>
                        <span className="slr-mono font-semibold text-[var(--slr-emerald-text)]">
                          {louverAngle}°
                        </span>
                      </div>
                      <input
                        id="slr-louver-angle"
                        type="range"
                        min={15}
                        max={75}
                        step={5}
                        value={louverAngle}
                        onChange={(e) => setLouverAngle(Number(e.target.value))}
                        className="h-2 w-full cursor-pointer accent-[var(--slr-emerald-fill)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
                      />
                    </div>
                  ) : null}
                </div>

                {/* Rainwater Cistern Sharing & Block Matrix */}
                <div
                  style={{ borderColor: "var(--slr-rule-faint)" }}
                  className="space-y-3 border-t pt-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]">
                        <SlrIcon
                          icon={Droplets}
                          size="xs"
                          className="text-[var(--slr-cistern-text)]"
                        />
                        <span>
                          {isZh
                            ? "街区雨水蓄水池共享阀门"
                            : "Neighborhood Rainwater Cistern Sharing"}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--slr-ink-muted)]">
                        {isZh
                          ? "勾选接入当前时段余电与雨水滴灌分配的社区街区。"
                          : "Toggle neighborhood blocks receiving live microgrid power and rainwater drip flow."}
                      </p>
                    </div>
                    <SlrToggle
                      checked={cisternSharing}
                      onChange={setCisternSharing}
                      ariaLabel={
                        isZh ? "切换街区雨水共享阀门" : "Toggle neighborhood cistern sharing"
                      }
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {BLOCKS.map((blk) => {
                      const on = activeBlocks.includes(blk.id);
                      return (
                        <button
                          key={blk.id}
                          type="button"
                          aria-pressed={on}
                          onClick={() => toggleBlock(blk.id)}
                          style={{
                            borderColor: on ? "var(--slr-emerald)" : "var(--slr-rule)",
                            backgroundColor: on ? "var(--slr-bg-canopy)" : "var(--slr-bg-elevated)",
                            borderRadius: "var(--slr-radius-control)",
                          }}
                          className="slr-transition flex min-w-0 cursor-pointer items-center justify-between gap-2 border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--slr-emerald)]"
                        >
                          <div className="min-w-0">
                            <div className="slr-mono text-[10px] font-semibold text-[var(--slr-emerald-text)]">
                              {blk.code}
                            </div>
                            <div className="truncate text-xs font-semibold text-[var(--slr-ink)]">
                              {blk.name[locale]}
                            </div>
                            <div className="slr-mono mt-0.5 text-[10px] text-[var(--slr-ink-muted)]">
                              {blk.powerDrawKw} kW ·{" "}
                              {cisternSharing ? `${blk.waterDemandLph} L/h` : "0 L/h"}
                            </div>
                          </div>
                          <span
                            style={{
                              backgroundColor: on ? "var(--slr-emerald-fill)" : "var(--slr-rule)",
                              color: on ? "var(--slr-on-emerald)" : "var(--slr-ink-muted)",
                            }}
                            className="slr-mono shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
                          >
                            {on ? (isZh ? "已接入" : "ON") : isZh ? "待命" : "IDLE"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </SlrDomeCard>
          </div>

          {/* Right Cooperative Surplus Feed */}
          <div className="min-w-0 lg:col-span-5">
            <SlrDomeCard
              compact
              accent="cistern"
              eyebrow={isZh ? "邻里共享动态 · SURPLUS LEDGER" : "COOPERATIVE SURPLUS FEED"}
              title={isZh ? "实时调度日志与邻里播报" : "Live Dispatch Feed & Ledger"}
              badge={
                <SlrBadge tone="emerald" pulse>
                  <span>LIVE</span>
                </SlrBadge>
              }
              className="h-full"
            >
              <div
                style={{
                  borderColor: "var(--slr-rule)",
                  backgroundColor: "var(--slr-bg-surface)",
                  borderRadius: "var(--slr-radius-control)",
                }}
                className="mb-4 flex flex-wrap items-center justify-between gap-3 border p-3.5"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--slr-ink)]">
                    {isZh ? "发送当前调度方案至社区公告栏" : "Broadcast Dispatch Snapshot"}
                  </div>
                  <div className="slr-mono mt-0.5 text-[11px] text-[var(--slr-ink-muted)]">
                    {totalGenKw} kW {isZh ? "总产出" : "gen"} · {blockLoadKw.toFixed(1)} kW{" "}
                    {isZh ? "负荷" : "load"}
                  </div>
                </div>
                <SlrButton
                  size="sm"
                  variant="emerald"
                  loading={dispatching}
                  onClick={handleBroadcastDispatch}
                >
                  <SlrIcon icon={Send} size="xs" />
                  <span>{isZh ? "广播调度" : "Publish"}</span>
                </SlrButton>
              </div>

              <div className="space-y-3">
                {feed.map((entry) => (
                  <article
                    key={entry.id}
                    style={{
                      borderColor: "var(--slr-rule-faint)",
                      backgroundColor: "var(--slr-bg-elevated)",
                      borderRadius: "var(--slr-radius-control)",
                    }}
                    className="border p-3.5"
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <SlrBadge tone={entry.tone}>
                        <SlrIcon
                          icon={
                            entry.tone === "honey"
                              ? Sun
                              : entry.tone === "cistern"
                                ? Droplets
                                : Leaf
                          }
                          size="xs"
                        />
                        <span>{entry.tag[locale]}</span>
                      </SlrBadge>
                      <span className="slr-mono text-[11px] text-[var(--slr-ink-muted)]">
                        {entry.time}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--slr-ink-secondary)]">
                      {entry.message[locale]}
                    </p>
                  </article>
                ))}
              </div>
            </SlrDomeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
