import { ArrowRight, Orbit, Sparkles, Telescope } from "lucide-react";
import * as React from "react";
import {
  CelAstrolabeDial,
  CelAstrolabeSeal,
  CelAtlasFrame,
  CelBadge,
  CelButton,
  CelIcon,
  CelMagnitudeScale,
  CelStarPlate,
  type CelStarPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface ConstellationFolio {
  id: string;
  plateNo: string;
  coords: string;
  siderealHour: number;
  brightest: string;
  plate: CelStarPlateId;
  band: "folio" | "ecliptic" | "surface";
  title: { zh: string; en: string };
  latin: string;
  summary: { zh: string; en: string };
}

const FOLIOS: ConstellationFolio[] = [
  {
    id: "orion",
    plateNo: "TABULA XXIV · ORIONIS",
    coords: "RA 05h 55m · DEC +07° 24'",
    siderealHour: 6,
    brightest: "α Ori · mV 0.42",
    plate: "orion-folio",
    band: "ecliptic",
    title: {
      zh: "猎户座铜版全图与参宿星等表",
      en: "Orionis Copperplate Folio & Belt Magnitudes",
    },
    latin: "Constellatio Orionis · Epoch J1687",
    summary: {
      zh: "承袭拜耳《测天图》第 24 版布局：参宿四（α）以黄铜金一等星雕印，参宿七（β）以蓝白星芒标绘，黄道赤道双环精密交汇于猎户腰带三星之间。",
      en: "Modeled after Bayer's Uranometria Tabula XXIV: Betelgeuse (α) shines in brass gold while Rigel (β) anchors the southern foot beneath fine ecliptic and equatorial coordinate circles.",
    },
  },
  {
    id: "ursa",
    plateNo: "TABULA II · URSA MAJOR",
    coords: "RA 11h 03m · DEC +61° 45'",
    siderealHour: 11,
    brightest: "ε UMa · mV 1.76",
    plate: "ursa-major-borealis",
    band: "folio",
    title: {
      zh: "大熊座拱极星官与北斗指极图",
      en: "Ursa Major Borealis & Circumpolar Pointers",
    },
    latin: "Ursa Major · Firmamentum Boreale",
    summary: {
      zh: "天枢（α）与天璇（β）构成北天拱极核心指极线，所有恒星按 1 至 6 等目视星等严格缩放点径，并附赫维留铜版坐标经纬网。",
      en: "Dubhe (α) and Merak (β) define the eternal northern pointer axis, rendered with strict Mag I–VI engraved diameters across a calibrated polar meridian grid.",
    },
  },
  {
    id: "cygnus",
    plateNo: "TABULA IX · CYGNUS",
    coords: "RA 20h 41m · DEC +45° 16'",
    siderealHour: 20,
    brightest: "α Cyg · mV 1.25",
    plate: "cygnus-milky-way",
    band: "surface",
    title: {
      zh: "天鹅座北十字与银河黄道测图",
      en: "Cygnus Northern Cross & Galactic Ecliptic",
    },
    latin: "Cygnus · Via Lactea Septentrionalis",
    summary: {
      zh: "天津四（α）领衔北十字星官纵贯天顶，在午夜靛蓝星场与陈年天文羊皮纸双极模式下均维持极高星名与星等辨识度。",
      en: "Deneb (α) crowns the Northern Cross overhead, maintaining razor-clear Bayer labels and magnitude contrast across both midnight star-field dark and aged vellum light modes.",
    },
  },
];

export default function AstronomicalStarAtlasLanding({
  locale = "zh",
}: {
  locale?: LandingLocale;
}) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(FOLIOS[0].id);
  const [showEcliptic, setShowEcliptic] = React.useState(true);
  const [showAsterism, setShowAsterism] = React.useState(true);
  const [activeBulletin, setActiveBulletin] = React.useState(0);

  const active = FOLIOS.find((f) => f.id === activeId) ?? FOLIOS[0];

  const tenets = [
    {
      code: "01 · MIDNIGHT INDIGO",
      icon: Telescope,
      title: isZh ? "午夜靛蓝星场与羊皮纸双极" : "Midnight Indigo & Aged Vellum",
      body: isZh
        ? "默认沉浸于深午夜靛蓝天球星场，同时保留陈年天文羊皮纸浅色铜版图册，拒绝刺眼纯黑与紫红霓虹。"
        : "Defaults to a contemplative midnight indigo star-field while offering archival aged celestial vellum in Light Mode.",
    },
    {
      code: "02 · ECLIPTIC RINGS",
      icon: Orbit,
      title: isZh ? "黄铜星盘与精细黄道坐标环" : "Brass Astrolabe & Ecliptic Rings",
      body: isZh
        ? "以 1.45px 雕刀级纯 SVG 绘制 23.5° 黄道倾角环、子午线与黄铜双边饰线，所有数值遵循等宽赤经赤纬规范。"
        : "Engraved 1.45px SVG arcs render the 23.5° ecliptic ring, brass fillets, and tabular sexagesimal RA/Dec coordinates.",
    },
    {
      code: "03 · MAGNITUDO I–VI",
      icon: Sparkles,
      title: isZh ? "拜耳希腊星名与六阶星等分级" : "Bayer Designations & Mag I–VI Scale",
      body: isZh
        ? "每一颗恒星皆依目视星等精确分级点径并缀以希腊字母（α / β / γ），让数据层级如古典星图般一目了然。"
        : "Every plotted star scales strictly by apparent visual magnitude with legible Bayer Greek identifiers.",
    },
  ];

  const ephemerides = [
    {
      code: "EPH-1687-01",
      target: "α ORI",
      zh: "猎户座参宿四冬至中天观测记录，目视星等 mV +0.42，铜版第 24 版已校核。",
      en: "Betelgeuse winter solstice meridian transit recorded at mV +0.42; Tabula XXIV verified.",
      status: isZh ? "已校核" : "VERIFIED",
      tone: "verdigris" as const,
    },
    {
      code: "EPH-1687-02",
      target: "α UMA",
      zh: "大熊座天枢拱极高度角复测，黄铜六分仪修正岁差 +14.2 角秒。",
      en: 'Dubhe circumpolar altitude resurveyed with brass sextant precession offset +14.2".',
      status: isZh ? "岁差校准" : "PRECESSION",
      tone: "gold" as const,
    },
    {
      code: "EPH-1687-03",
      target: "α CYG",
      zh: "天鹅座天津四银河星云密度标注更新，补充 5–6 等微弱星点。",
      en: "Deneb galactic rift engraving updated with fifth- and sixth-magnitude field stars.",
      status: isZh ? "星表增补" : "CATALOGUED",
      tone: "indigo" as const,
    },
  ];

  return (
    <div className="cel-root cel-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Observatory Banner */}
        <header className="cel-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <CelAstrolabeSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
                URANOGRAPHIA MERIDIAN OBSERVATORY · UMO-1687
              </div>
              <div className="cel-display text-lg font-bold text-[var(--cel-ink)]">
                {isZh ? "乌拉诺格拉菲亚古典星图总馆" : "Uranographia Celestial Star Atlas"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <CelButton variant="folio" size="sm" onClick={() => setShowEcliptic((v) => !v)}>
              <CelIcon icon={Orbit} size="xs" />
              <span>
                {showEcliptic
                  ? isZh
                    ? "黄道坐标环：开"
                    : "Ecliptic: ON"
                  : isZh
                    ? "黄道坐标环：关"
                    : "Ecliptic: OFF"}
              </span>
            </CelButton>
            <CelButton variant="folio" size="sm" onClick={() => setShowAsterism((v) => !v)}>
              <CelIcon icon={Sparkles} size="xs" />
              <span>
                {showAsterism
                  ? isZh
                    ? "连星金线：开"
                    : "Asterism: ON"
                  : isZh
                    ? "连星金线：关"
                    : "Asterism: OFF"}
              </span>
            </CelButton>
            <CelBadge tone="gold">EPOCH J1687</CelBadge>
          </div>
        </header>

        {/* Hero Star Folio Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <CelAtlasFrame
            plateNo={active.plateNo}
            coords={active.coords}
            band={active.band}
            title={
              isZh ? "黄铜星盘量苍穹，铜版星等绘天球" : "Uranometria Star-Field & Astrolabe Craft"
            }
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--cel-ink-secondary)]">
              {isZh
                ? "致敬 17 世纪约翰·拜耳《测天图》与赫维留古典星图志：以深午夜靛蓝星场、黄铜星盘金坐标环与六阶目视星等铜版图构建庄重典雅的天文科学界面，同时提供陈年羊皮纸浅色阅读模式。"
                : "Rooted in 17th-century Uranometria and Hevelius copperplate star atlases: deep midnight indigo star-fields, fine brass ecliptic coordinate rings, and graded Bayer magnitude plates with full aged-vellum Light parity."}
            </p>

            {/* Constellation Folio Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {FOLIOS.map((folio) => {
                const selected = folio.id === active.id;
                return (
                  <CelButton
                    key={folio.id}
                    variant={selected ? "gold" : "folio"}
                    size="sm"
                    onClick={() => setActiveId(folio.id)}
                  >
                    <span>{folio.plateNo.split("·")[1].trim()}</span>
                    <span className="cel-mono">· {folio.brightest.split("·")[0].trim()}</span>
                  </CelButton>
                );
              })}
            </div>

            <div className="mt-5 border border-[var(--cel-border)] bg-[var(--cel-bg-surface)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="cel-serif text-lg font-bold text-[var(--cel-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h3>
                <CelBadge tone="gold">{active.brightest}</CelBadge>
              </div>
              <div className="cel-serif mt-0.5 text-sm text-[var(--cel-gold-text)] italic">
                {active.latin}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--cel-ink-secondary)]">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <CelMagnitudeScale maxMagnitude={6} />
              </div>
            </div>
          </CelAtlasFrame>

          {/* Right: Live Constellation Plate & Ephemeris Notes */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <CelAtlasFrame
              plateNo={`COPPERPLATE · ${active.plateNo.split("·")[0].trim()}`}
              coords={`LST ${String(active.siderealHour).padStart(2, "0")}h 00m`}
              band="ecliptic"
            >
              <CelStarPlate
                plate={active.plate}
                showEcliptic={showEcliptic}
                showAsterism={showAsterism}
                siderealRotation={active.siderealHour * 15}
                className="cel-plate-emerge h-52 w-full"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cel-border)] pt-3">
                <div className="flex items-center gap-3">
                  <CelAstrolabeDial siderealHour={active.siderealHour} size={64} />
                  <div className="cel-mono text-[11px] text-[var(--cel-ink-muted)]">
                    <div className="font-semibold text-[var(--cel-ink)]">
                      LST {String(active.siderealHour).padStart(2, "0")}h 00m
                    </div>
                    <div>OBLIQUITY 23.5°</div>
                  </div>
                </div>
                <CelButton
                  variant="indigo"
                  size="sm"
                  onClick={() => setActiveBulletin((b) => (b + 1) % ephemerides.length)}
                >
                  <span>{isZh ? "下一条星历" : "Next Ephemeris"}</span>
                  <CelIcon icon={ArrowRight} size="xs" />
                </CelButton>
              </div>
            </CelAtlasFrame>

            <CelAtlasFrame
              plateNo="OBSERVATORY EPHEMERIS · 1687"
              coords="3 TRANSITS"
              band="surface"
            >
              <div className="space-y-2.5">
                {ephemerides.map((item, idx) => {
                  const focused = idx === activeBulletin;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setActiveBulletin(idx)}
                      style={{
                        backgroundColor: focused
                          ? "var(--cel-bg-ecliptic)"
                          : "var(--cel-bg-elevated)",
                        borderColor: focused ? "var(--cel-gold)" : "var(--cel-border)",
                        borderRadius: "var(--cel-radius-control)",
                      }}
                      className="cel-transition block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cel-gold)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="cel-mono text-[11px] font-semibold text-[var(--cel-ink)]">
                          {item.code} · {item.target}
                        </span>
                        <CelBadge tone={item.tone}>{item.status}</CelBadge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--cel-ink-secondary)]">
                        {isZh ? item.zh : item.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </CelAtlasFrame>
          </div>
        </div>

        {/* Three Uranographic Tenets */}
        <div className="cel-brass-rule w-full" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <div key={tenet.code} className="cel-folio flex min-w-0 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)]">
                    {tenet.code}
                  </span>
                  <CelIcon icon={tenet.icon} size="md" className="text-[var(--cel-gold-text)]" />
                </div>
                <h3 className="cel-serif mt-3 text-lg font-bold text-[var(--cel-ink)]">
                  {tenet.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--cel-ink-secondary)]">
                  {tenet.body}
                </p>
              </div>
              <div className="cel-brass-rule mt-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
