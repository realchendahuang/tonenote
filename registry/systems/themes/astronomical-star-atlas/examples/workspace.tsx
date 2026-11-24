import { Orbit, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  CelAstrolabeSeal,
  CelAtlasFrame,
  CelBadge,
  CelButton,
  CelIcon,
  CelInput,
  CelStarPlate,
  CelTabs,
  type CelBadgeTone,
  type CelStarPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface BayerStarEntry {
  id: string;
  bayer: string;
  name: { zh: string; en: string };
  region: "equatorial" | "circumpolar" | "ecliptic" | "southern";
  ra: string;
  dec: string;
  mag: string;
  spectral: string;
  tone: CelBadgeTone;
  plate: CelStarPlateId;
  notes: { zh: string; en: string };
}

const STAR_CATALOGUE: BayerStarEntry[] = [
  {
    id: "ori-a",
    bayer: "α Ori",
    name: { zh: "参宿四（猎户座红超巨星）", en: "Betelgeuse (Orionis Alpha)" },
    region: "equatorial",
    ra: "05h 55m 10s",
    dec: "+07° 24' 25\"",
    mag: "+0.42",
    spectral: "M1-2 Ia",
    tone: "crimson",
    plate: "orion-folio",
    notes: {
      zh: "冬季赤道标志性红超巨星，在拜耳《测天图》第 24 版以大号一等星雕印于猎户右肩。",
      en: "Iconic equatorial red supergiant engraved as a first-magnitude beacon on Orion's eastern shoulder in Tabula XXIV.",
    },
  },
  {
    id: "uma-a",
    bayer: "α UMa",
    name: { zh: "天枢（大熊座北斗指极星）", en: "Dubhe (Ursa Major Alpha)" },
    region: "circumpolar",
    ra: "11h 03m 43s",
    dec: "+61° 45' 03\"",
    mag: "+1.79",
    spectral: "K0 III",
    tone: "gold",
    plate: "ursa-major-borealis",
    notes: {
      zh: "北天拱极星座大熊座主星，与天璇连线延长五倍即可锁定北极星方位。",
      en: "Northern circumpolar pointer star forming the meridian alignment with Merak toward the celestial pole.",
    },
  },
  {
    id: "cyg-a",
    bayer: "α Cyg",
    name: { zh: "天津四（天鹅座北十字主星）", en: "Deneb (Cygnus Alpha)" },
    region: "circumpolar",
    ra: "20h 41m 25s",
    dec: "+45° 16' 49\"",
    mag: "+1.25",
    spectral: "A2 Ia",
    tone: "indigo",
    plate: "cygnus-milky-way",
    notes: {
      zh: "极高光度蓝白超巨星，位于银河分叉北端，是夏季大三角与北十字核心顶点。",
      en: "Luminous blue-white supergiant crowning the Northern Cross along the northern rift of the Milky Way.",
    },
  },
  {
    id: "leo-a",
    bayer: "α Leo",
    name: { zh: "轩辕十四（狮子座黄道基准星）", en: "Regulus (Leonis Alpha)" },
    region: "ecliptic",
    ra: "10h 08m 22s",
    dec: "+11° 58' 02\"",
    mag: "+1.35",
    spectral: "B8 IV",
    tone: "gold",
    plate: "zodiac-ecliptic-ring",
    notes: {
      zh: "紧贴黄道面仅 0.46 度，是 17 世纪黄铜星盘校准黄经零点与行星冲日的重要基准星。",
      en: "Lies within 0.46° of the ecliptic plane, serving as a key brass astrolabe benchmark for zodiacal longitude.",
    },
  },
  {
    id: "cru-a",
    bayer: "α Cru",
    name: { zh: "十字架二（南十字座航海主星）", en: "Acrux (Crucis Alpha)" },
    region: "southern",
    ra: "12h 26m 35s",
    dec: "-63° 05' 56\"",
    mag: "+0.76",
    spectral: "B0.5 IV",
    tone: "verdigris",
    plate: "southern-hemisphere",
    notes: {
      zh: "南半球最明亮的蓝白双星系统，为大航海时代南天星图与南天极定向的核心锚点。",
      en: "Brightest southern-cross beacon guiding 17th-century southern hemisphere planisphere projections.",
    },
  },
];

export default function AstronomicalStarAtlasWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [region, setRegion] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(STAR_CATALOGUE[0].id);

  const filtered = STAR_CATALOGUE.filter((star) => {
    const matchRegion = region === "all" || star.region === region;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      star.bayer.toLowerCase().includes(q) ||
      star.name.zh.toLowerCase().includes(q) ||
      star.name.en.toLowerCase().includes(q) ||
      star.spectral.toLowerCase().includes(q);
    return matchRegion && matchQuery;
  });

  const active = filtered.find((s) => s.id === selectedId) ?? filtered[0] ?? null;

  const resetCatalogue = () => {
    setRegion("all");
    setQuery("");
    setSelectedId(STAR_CATALOGUE[0].id);
  };

  return (
    <div className="cel-root cel-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="cel-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <CelAstrolabeSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
                BAYER STAR CATALOGUE · EPHEMERIS LEDGER
              </div>
              <h1 className="cel-display text-lg font-bold text-[var(--cel-ink)] sm:text-xl">
                {isZh ? "拜耳星表与赤经赤纬星历台账" : "Bayer Star Catalogue & Ephemeris Ledger"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CelBadge tone="gold">
              {filtered.length} / {STAR_CATALOGUE.length} {isZh ? "颗主星" : "STARS"}
            </CelBadge>
            <CelBadge tone="indigo">EPOCH J1687</CelBadge>
          </div>
        </header>

        {/* Search & Sky Region Filter */}
        <div className="cel-folio p-4 sm:p-5">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <CelInput
                label={
                  isZh ? "检索拜耳星名、中文星官或光谱型" : "Search Bayer Code, Star, or Spectral"
                }
                prefix="RA"
                placeholder={isZh ? "例如 α Ori、天枢、Deneb…" : "e.g. α Ori, Dubhe, Deneb…"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <div className="cel-mono mb-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--cel-ink-secondary)] uppercase">
                {isZh ? "按天球星区筛选" : "Filter by Celestial Region"}
              </div>
              <CelTabs
                value={region}
                onChange={setRegion}
                tabs={[
                  { id: "all", label: isZh ? "全天球" : "ALL SKY" },
                  { id: "equatorial", label: isZh ? "赤道天区" : "EQUATORIAL" },
                  { id: "circumpolar", label: isZh ? "北天拱极" : "CIRCUMPOLAR" },
                  { id: "ecliptic", label: isZh ? "黄道带" : "ECLIPTIC" },
                  { id: "southern", label: isZh ? "南天星区" : "SOUTHERN" },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Responsive Ephemeris Ledger Table */}
          <CelAtlasFrame
            plateNo="EPHEMERIS TABLE · SEXAGESIMAL RA / DEC"
            coords={`${filtered.length} RECORDS`}
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div className="cel-recess flex flex-col items-center justify-center border border-[var(--cel-border-strong)] p-8 text-center">
                <CelIcon icon={Search} size="lg" className="text-[var(--cel-gold-text)]" />
                <div className="cel-serif mt-3 text-lg font-bold text-[var(--cel-ink)]">
                  {isZh ? "星表中未检索到匹配恒星" : "No Matching Bayer Stars Found"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--cel-ink-muted)]">
                  {isZh
                    ? "请清除关键词或切换全天球视图，以恢复乌拉诺格拉菲亚星历全表。"
                    : "Clear your query or switch back to All Sky to restore the complete Bayer star ledger."}
                </p>
                <div className="mt-4">
                  <CelButton variant="gold" size="sm" onClick={resetCatalogue}>
                    <CelIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "复位全天星表" : "Reset Star Catalogue"}</span>
                  </CelButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--cel-border-strong)] bg-[var(--cel-bg-surface)]">
                      <th className="cel-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--cel-ink-secondary)] uppercase">
                        {isZh ? "拜耳" : "BAYER"}
                      </th>
                      <th className="cel-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--cel-ink-secondary)] uppercase">
                        {isZh ? "恒星名称" : "STAR"}
                      </th>
                      <th className="cel-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--cel-ink-secondary)] uppercase">
                        {isZh ? "赤经 / 赤纬" : "RA / DEC"}
                      </th>
                      <th className="cel-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--cel-ink-secondary)] uppercase">
                        {isZh ? "星等" : "MAG"}
                      </th>
                      <th className="cel-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--cel-ink-secondary)] uppercase">
                        {isZh ? "光谱" : "SPEC"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((star) => {
                      const isSelected = active?.id === star.id;
                      return (
                        <tr
                          key={star.id}
                          onClick={() => setSelectedId(star.id)}
                          style={{
                            backgroundColor: isSelected
                              ? "var(--cel-bg-ecliptic)"
                              : "var(--cel-bg-elevated)",
                          }}
                          className="cel-transition cursor-pointer border-b border-[var(--cel-border)] hover:bg-[var(--cel-bg-surface)]"
                        >
                          <td className="cel-mono px-3 py-3 text-xs font-bold text-[var(--cel-gold-text)]">
                            {star.bayer}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-sm font-semibold text-[var(--cel-ink)]">
                              {isZh ? star.name.zh : star.name.en}
                            </div>
                          </td>
                          <td className="cel-mono px-3 py-3 text-[11px] text-[var(--cel-ink-secondary)]">
                            <div>{star.ra}</div>
                            <div className="text-[var(--cel-ink-muted)]">{star.dec}</div>
                          </td>
                          <td className="cel-mono px-3 py-3 text-xs font-bold text-[var(--cel-ink)]">
                            {star.mag}
                          </td>
                          <td className="px-3 py-3">
                            <CelBadge tone={star.tone}>{star.spectral}</CelBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </CelAtlasFrame>

          {/* Plate Inspector */}
          <CelAtlasFrame
            plateNo={active ? `PLATE INSPECTOR · ${active.bayer}` : "PLATE INSPECTOR"}
            coords={active ? `mV ${active.mag}` : "EMPTY"}
            band="ecliptic"
            className="lg:col-span-5"
          >
            {active ? (
              <div className="space-y-4">
                <CelStarPlate
                  plate={active.plate}
                  maxMagnitude={5.8}
                  className="cel-plate-emerge h-48 w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="cel-serif text-lg font-bold text-[var(--cel-ink)]">
                    {isZh ? active.name.zh : active.name.en}
                  </h3>
                  <CelBadge tone={active.tone}>{active.spectral}</CelBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--cel-ink-secondary)]">
                  {isZh ? active.notes.zh : active.notes.en}
                </p>
                <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--cel-border)] pt-3">
                  <div className="cel-recess border border-[var(--cel-border)] p-2.5">
                    <div className="cel-mono text-[10px] text-[var(--cel-ink-muted)] uppercase">
                      {isZh ? "赤经 (RA)" : "RIGHT ASCENSION"}
                    </div>
                    <div className="cel-mono mt-0.5 text-xs font-bold text-[var(--cel-ink)]">
                      {active.ra}
                    </div>
                  </div>
                  <div className="cel-recess border border-[var(--cel-border)] p-2.5">
                    <div className="cel-mono text-[10px] text-[var(--cel-ink-muted)] uppercase">
                      {isZh ? "赤纬 (DEC)" : "DECLINATION"}
                    </div>
                    <div className="cel-mono mt-0.5 text-xs font-bold text-[var(--cel-gold-text)]">
                      {active.dec}
                    </div>
                  </div>
                </div>
                <CelButton variant="gold" className="w-full" onClick={resetCatalogue}>
                  <CelIcon icon={Orbit} size="xs" />
                  <span>{isZh ? "恢复完整天球星表" : "Restore Full Star Catalogue"}</span>
                </CelButton>
              </div>
            ) : (
              <p className="text-sm text-[var(--cel-ink-muted)]">
                {isZh ? "请先复位检索以检视星图铜版。" : "Reset filters to inspect a star plate."}
              </p>
            )}
          </CelAtlasFrame>
        </div>
      </div>
    </div>
  );
}
