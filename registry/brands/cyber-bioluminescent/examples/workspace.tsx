import { Compass, RotateCcw, Search, Sparkles } from "lucide-react";
import * as React from "react";
import {
  BlmBadge,
  BlmButton,
  BlmChannelSwitcher,
  BlmIcon,
  BlmInput,
  BlmMembraneCard,
  BlmTabs,
  blmChannelClass,
  type BlmBadgeTone,
  type BlmChannelId,
  type BlmLocale,
} from "../primitives";

type ZoneFilter = "all" | "meso" | "bathy" | "abyss";

interface SpecimenRecord {
  id: string;
  code: string;
  taxon: string;
  commonName: { zh: string; en: string };
  zone: "meso" | "bathy" | "abyss";
  depthMeters: number;
  pressureMpa: string;
  wavelengthNm: number;
  tone: BlmBadgeTone;
  status: { zh: string; en: string };
  note: { zh: string; en: string };
}

const SPECIMENS: SpecimenRecord[] = [
  {
    id: "sp-1",
    code: "PLG-401",
    taxon: "Atolla wyvillei",
    commonName: { zh: "报警冠水母", en: "Alarm Coronate Medusa" },
    zone: "bathy",
    depthMeters: 2140,
    pressureMpa: "21.7 MPa",
    wavelengthNm: 470,
    tone: "cyan",
    status: { zh: "频闪捕获", en: "Pulse Logged" },
    note: {
      zh: "遇扰动时沿伞缘激发 470 nm 环状水母青波浪，吸引高阶捕食者驱离威胁。",
      en: "Fires a rotating 470 nm cyan bioluminescent burglar-alarm ring along its bell margin.",
    },
  },
  {
    id: "sp-2",
    code: "PLG-408",
    taxon: "Praya dubia",
    commonName: { zh: "巨型深海管水母", en: "Giant Pelagic Siphonophore" },
    zone: "bathy",
    depthMeters: 1860,
    pressureMpa: "18.8 MPa",
    wavelengthNm: 422,
    tone: "violet",
    status: { zh: "声呐跟踪", en: "Sonar Track" },
    note: {
      zh: "群落链长达 32 米，个体泳钟依次交替释放柔和浮游紫与青白诱饵冷光。",
      en: "32-meter colonial drift ribbon alternating violet-cyan zooid lures along its curtain.",
    },
  },
  {
    id: "sp-3",
    code: "PLG-415",
    taxon: "Beroe abyssicola",
    commonName: { zh: "深渊瓜水母", en: "Abyssal Comb Jelly" },
    zone: "abyss",
    depthMeters: 3920,
    pressureMpa: "39.6 MPa",
    wavelengthNm: 484,
    tone: "plankton",
    status: { zh: "光谱定标", en: "Calibrated" },
    note: {
      zh: "八列纤毛梳板折射冷青干涉波纹，同时内部腔体具备 484 nm 绿色化学冷光。",
      en: "Eight ciliary comb rows paired with deep internal 484 nm emerald-cyan luciferin bursts.",
    },
  },
  {
    id: "sp-4",
    code: "PLG-422",
    taxon: "Vampyroteuthis infernalis",
    commonName: { zh: "幽灵蛸（吸血鬼乌贼）", en: "Vampire Squid" },
    zone: "meso",
    depthMeters: 840,
    pressureMpa: "8.6 MPa",
    wavelengthNm: 458,
    tone: "cyan",
    status: { zh: "低氧驻留", en: "OMZ Resident" },
    note: {
      zh: "栖息于极低溶氧中层带，腕尖发光器可喷射缓慢消散的蓝色发光黏液星云。",
      en: "Inhabits oxygen-minimum shelves, ejecting slow-fading clouds of blue photophore mucus.",
    },
  },
  {
    id: "sp-5",
    code: "PLG-431",
    taxon: "Melanocetus johnsonii",
    commonName: { zh: "黑角鮟鱇", en: "Humpback Anglerfish" },
    zone: "abyss",
    depthMeters: 3640,
    pressureMpa: "36.8 MPa",
    wavelengthNm: 416,
    tone: "amber",
    status: { zh: "高压告警", en: "High Load" },
    note: {
      zh: "背鳍吻触手共生发光弧菌，稳定维持微弱诱光点，静待深渊底栖猎物靠近。",
      en: "Symbiotic vibrio bacteria illuminate its esca lure steadily inside pitch-black abyssal trenches.",
    },
  },
];

export default function CyberBioluminescentWorkspace({ locale = "zh" }: { locale?: BlmLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<BlmChannelId>("cyan");
  const [zoneFilter, setZoneFilter] = React.useState<ZoneFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sp-1");

  const filtered = SPECIMENS.filter((item) => {
    const matchesZone = zoneFilter === "all" || item.zone === zoneFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.code.toLowerCase().includes(q) ||
      item.taxon.toLowerCase().includes(q) ||
      item.commonName.zh.toLowerCase().includes(q) ||
      item.commonName.en.toLowerCase().includes(q);
    return matchesZone && matchesQuery;
  });

  const activeSpecimen =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? SPECIMENS[0];

  const resetFilters = () => {
    setZoneFilter("all");
    setQuery("");
  };

  return (
    <div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        {/* Header & Search Controls */}
        <BlmMembraneCard active>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="blm-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--blm-channel-text)] uppercase">
                PELAGOS-IV · BATHYPELAGIC SPECIMEN LEDGER
              </div>
              <h1 className="blm-display text-[22px] font-bold text-[var(--blm-ink)] sm:text-[26px]">
                {isZh ? "深海生物荧光样本与潜次台账" : "Pelagic Photophore & Dive Ledger"}
              </h1>
            </div>
            <BlmChannelSwitcher channel={channel} onChange={setChannel} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <BlmInput
                id="blm-ledger-search"
                label={isZh ? "检索物种 / 学名 / 潜次号" : "Filter species, taxon, or dive code"}
                placeholder={
                  isZh ? "如 Atolla、冠水母、PLG-408..." : "e.g. Atolla, Medusa, PLG-408..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <BlmTabs
                ariaLabel={isZh ? "按水层筛选" : "Filter by depth zone"}
                value={zoneFilter}
                onChange={setZoneFilter}
                items={[
                  { value: "all", label: isZh ? "全部水层" : "All Zones", count: SPECIMENS.length },
                  {
                    value: "meso",
                    label: isZh ? "中层带" : "Mesopelagic",
                    count: SPECIMENS.filter((s) => s.zone === "meso").length,
                  },
                  {
                    value: "bathy",
                    label: isZh ? "深层带" : "Bathypelagic",
                    count: SPECIMENS.filter((s) => s.zone === "bathy").length,
                  },
                  {
                    value: "abyss",
                    label: isZh ? "深渊带" : "Abyssal",
                    count: SPECIMENS.filter((s) => s.zone === "abyss").length,
                  },
                ]}
              />
            </div>
          </div>
        </BlmMembraneCard>

        {/* Main Matrix + Specimen Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <BlmMembraneCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BlmIcon icon={Search} size="sm" className="text-[var(--blm-channel-text)]" />
                  <h2 className="blm-display text-[16px] font-bold text-[var(--blm-ink)]">
                    {isZh
                      ? `已捕获发光样本（${filtered.length}）`
                      : `Logged Specimens (${filtered.length})`}
                  </h2>
                </div>
                {(query || zoneFilter !== "all") && (
                  <BlmButton variant="outline" size="sm" onClick={resetFilters}>
                    <BlmIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset"}</span>
                  </BlmButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="blm-chamber flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <BlmIcon icon={Compass} size="lg" className="text-[var(--blm-channel-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--blm-ink)]">
                    {isZh ? "当前深海声呐扇区无匹配样本" : "No specimens match this sonar sector"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--blm-ink-muted)]">
                    {isZh
                      ? "请清空检索词或切回全部水层以恢复完整荧光标本记录。"
                      : "Clear the search string or restore all depth strata to view logged organisms."}
                  </p>
                  <BlmButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部标本" : "Restore Full Ledger"}
                  </BlmButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--blm-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--blm-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "潜次号" : "Code"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "发光物种" : "Organism"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "潜深 / 压强" : "Depth / MPa"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "波长" : "Band"}</th>
                        <th className="py-2.5 text-right">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeSpecimen.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`blm-transition cursor-pointer border-b border-[var(--blm-border-faint)] ${
                              isSelected
                                ? "bg-[var(--blm-bg-active)]"
                                : "bg-transparent hover:bg-[var(--blm-bg-surface)]"
                            }`}
                          >
                            <td className="blm-mono py-3 pr-3 font-semibold text-[var(--blm-channel-text)]">
                              {item.code}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="font-semibold text-[var(--blm-ink)]">
                                {isZh ? item.commonName.zh : item.commonName.en}
                              </div>
                              <div className="blm-mono text-[11px] italic text-[var(--blm-ink-muted)]">
                                {item.taxon}
                              </div>
                            </td>
                            <td className="blm-mono py-3 pr-3 text-[var(--blm-ink-sub)]">
                              {item.depthMeters.toLocaleString()} m · {item.pressureMpa}
                            </td>
                            <td className="blm-mono py-3 pr-3 font-semibold text-[var(--blm-violet-text)]">
                              {item.wavelengthNm} nm
                            </td>
                            <td className="py-3 text-right">
                              <BlmBadge tone={item.tone}>
                                {isZh ? item.status.zh : item.status.en}
                              </BlmBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </BlmMembraneCard>
          </div>

          {/* Right Column: Active Specimen Photophore Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <BlmMembraneCard active>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <BlmBadge tone={activeSpecimen.tone}>{activeSpecimen.code}</BlmBadge>
                  <span className="blm-mono text-[11.5px] font-semibold text-[var(--blm-channel-text)]">
                    {activeSpecimen.wavelengthNm} nm
                  </span>
                </div>

                <div>
                  <h3 className="blm-display text-[19px] font-bold text-[var(--blm-ink)]">
                    {isZh ? activeSpecimen.commonName.zh : activeSpecimen.commonName.en}
                  </h3>
                  <div className="blm-mono mt-0.5 text-[12px] italic text-[var(--blm-ink-muted)]">
                    {activeSpecimen.taxon}
                  </div>
                </div>

                {/* Inline SVG Spectral Photophore Curve */}
                <div className="blm-chamber p-3">
                  <div className="blm-mono mb-1.5 flex items-center justify-between text-[10.5px] text-[var(--blm-ink-muted)]">
                    <span>{isZh ? "发光器波谱包络" : "PHOTOPHORE ENVELOPE"}</span>
                    <span>400–540 NM</span>
                  </div>
                  <svg
                    viewBox="0 0 240 84"
                    fill="none"
                    className="h-[84px] w-full"
                    aria-hidden="true"
                  >
                    <line
                      x1="8"
                      y1="68"
                      x2="232"
                      y2="68"
                      stroke="var(--blm-border)"
                      strokeWidth="1"
                    />
                    <path
                      d={
                        activeSpecimen.wavelengthNm < 440
                          ? "M8 68 C42 68, 60 16, 86 16 C114 16, 134 62, 232 68"
                          : "M8 68 C74 68, 114 14, 146 14 C178 14, 198 60, 232 68"
                      }
                      stroke="var(--blm-channel)"
                      strokeWidth="2"
                      fill="var(--blm-channel-soft)"
                    />
                    <circle
                      cx={activeSpecimen.wavelengthNm < 440 ? 86 : 146}
                      cy={15}
                      r="3.5"
                      fill="var(--blm-violet)"
                    />
                  </svg>
                </div>

                <p className="text-[13px] leading-relaxed text-[var(--blm-ink-sub)]">
                  {isZh ? activeSpecimen.note.zh : activeSpecimen.note.en}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="blm-deck p-2.5">
                    <div className="blm-mono text-[10px] text-[var(--blm-ink-muted)]">
                      {isZh ? "采获深度" : "DEPTH"}
                    </div>
                    <div className="blm-mono mt-0.5 text-[14px] font-bold text-[var(--blm-ink)]">
                      {activeSpecimen.depthMeters.toLocaleString()} m
                    </div>
                  </div>
                  <div className="blm-deck p-2.5">
                    <div className="blm-mono text-[10px] text-[var(--blm-ink-muted)]">
                      {isZh ? "静水压强" : "PRESSURE"}
                    </div>
                    <div className="blm-mono mt-0.5 text-[14px] font-bold text-[var(--blm-channel-text)]">
                      {activeSpecimen.pressureMpa}
                    </div>
                  </div>
                </div>

                <BlmButton
                  variant="primary"
                  className="w-full"
                  onClick={() => setChannel(activeSpecimen.wavelengthNm < 440 ? "violet" : "cyan")}
                >
                  <BlmIcon icon={Sparkles} size="sm" />
                  <span>{isZh ? "同步此标本主光通道" : "Sync Specimen Photophore Band"}</span>
                </BlmButton>
              </div>
            </BlmMembraneCard>
          </div>
        </div>
      </div>
    </div>
  );
}
