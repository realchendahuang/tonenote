import { ArrowRight, Globe, ScanLine, ShieldCheck, Stamp } from "lucide-react";
import * as React from "react";
import {
  PspBadge,
  PspBookletFrame,
  PspButton,
  PspConsularSeal,
  PspIcon,
  PspMrzBand,
  PspVisaStamp,
  type PspStampShape,
  type PspStampTone,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface VisaPageShowcase {
  id: string;
  pageNo: string;
  code: string;
  shape: PspStampShape;
  tone: PspStampTone;
  port: string;
  date: string;
  stampCode: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const VISA_PAGES: VisaPageShowcase[] = [
  {
    id: "entry",
    pageNo: "PAGE 14 · DIPLOMATIC VISAS",
    code: "UTO · ENTRY",
    shape: "oval-entry",
    tone: "teal",
    port: "AUREA INTL",
    date: "18 APR 1962",
    stampCode: "ADMITTED · AIR",
    title: {
      zh: "国际航空口岸印泥青入境签注页",
      en: "International Air Port Teal Entry Endorsement",
    },
    subtitle: {
      zh: "齿孔防伪页框 · 扭索安全波纹 · 印泥青椭圆戳",
      en: "Perforated Security Frame · Guilloché Ribbon · Oval Ink-Pad Teal",
    },
    summary: {
      zh: "以高棉质防伪签证纸承托微倾 6° 的印泥青椭圆入境戳，底部以等宽机读码带锁定国籍与护照编号，重现 1960 年代黄金航旅时代的证件秩序。",
      en: "High-cotton security paper anchors a subtly angled ink-pad teal entry oval above a fixed-pitch MRZ optical band, channeling the quiet prestige of mid-century diplomatic travel.",
    },
  },
  {
    id: "transit",
    pageNo: "PAGE 19 · CONSULAR TRANSIT",
    code: "UTO · BURGUNDY",
    shape: "octagon-transit",
    tone: "burgundy",
    port: "GENEVA RAIL",
    date: "04 JUN 1962",
    stampCode: "CONSULAR · 72H",
    title: {
      zh: "跨洲外交列车酒红八角过境签注",
      en: "Transcontinental Rail Burgundy Octagon Transit",
    },
    subtitle: {
      zh: "外交酒红印泥 · 八角过境几何 · 72 小时免税通道",
      en: "Diplomatic Burgundy Pad · Octagonal Geometry · 72h Corridor",
    },
    summary: {
      zh: "采用古典外交酒红印泥盖印八角形过境徽戳，清晰区分普通入境与领事特许过境，搭配双语编目注记与紫光暗夜查验支持。",
      en: "Diplomatic burgundy ink distinguishes consular rail transit octagons from standard arrival stamps while maintaining crisp legibility in daylight and UV desk dark mode.",
    },
  },
  {
    id: "maritime",
    pageNo: "PAGE 26 · MARITIME CUSTOMS",
    code: "UTO · HARBOR",
    shape: "diamond-maritime",
    tone: "cobalt",
    port: "PORT VERONA",
    date: "29 AUG 1962",
    stampCode: "SEA ENTRY · OK",
    title: {
      zh: "远洋客轮海港海关菱形通关签注",
      en: "Ocean Liner Maritime Port Diamond Clearance",
    },
    subtitle: {
      zh: "海港靛蓝戳记 · 菱形客轮几何 · 领事馆双语核验",
      en: "Customs Cobalt Ink · Maritime Diamond · Bilingual Clearance",
    },
    summary: {
      zh: "菱形海港戳记配合海关靛蓝印色与精细扭索安全纹，让每一次跨海旅途与档案签收都拥有极具辨识度的实体印鉴仪式感。",
      en: "Maritime diamond clearance stamps in customs cobalt pair with delicate guilloché ribbons to give every archival entry the tactile gravity of a stamped travel log.",
    },
  },
];

export default function VintagePassportLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(VISA_PAGES[0].id);
  const [showGuilloche, setShowGuilloche] = React.useState(true);
  const [showPerforation, setShowPerforation] = React.useState(true);
  const [activeDispatch, setActiveDispatch] = React.useState(0);

  const active = VISA_PAGES.find((p) => p.id === activeId) ?? VISA_PAGES[0];

  const tenets = [
    {
      code: "01 · GUILLOCHÉ",
      icon: ShieldCheck,
      title: isZh ? "细密扭索防伪安全纹" : "Subtle Guilloché Security Filigree",
      body: isZh
        ? "采用低对比度双色扭索曲线与 30° 防伪底纹，在不干扰文字可读性的前提下赋予页面钞券级精致感。"
        : "Low-opacity dual-tone guilloché waves and 30° crosshatch tints lend banknote-grade authenticity without hurting readability.",
    },
    {
      code: "02 · INK-PAD DUO",
      icon: Stamp,
      title: isZh ? "印泥青与外交酒红双色戳" : "Ink-Pad Teal & Burgundy Canon",
      body: isZh
        ? "印泥青承载入境与主操作，酒红标记外交过境与校验告警，六种几何戳形精确编码海陆空通关类型。"
        : "Ink-pad teal anchors entries and primary actions while burgundy marks diplomatic seals and alerts across six geometric shapes.",
    },
    {
      code: "03 · OPTICAL MRZ",
      icon: ScanLine,
      title: isZh ? "等宽光学机读码带" : "Fixed-Pitch MRZ Monospace Band",
      body: isZh
        ? "每一本护照底栏皆配置 44 字符等宽机读区（P<UTOTONENOTE<<...），并在窄屏自动隔离横滑防撑破。"
        : "Every booklet anchors its lower edge with a crisp 44-char monospace MRZ band (P<UTOTONENOTE<<...) wrapped cleanly for mobile.",
    },
  ];

  const dispatches = [
    {
      code: "VISA-1962-01",
      port: "AUREA INTL",
      zh: "外交护照第 14 页入境戳记已归档，MRZ 校验位核验无误。",
      en: "Diplomatic folio page 14 entry stamp archived; MRZ check digits verified.",
      status: isZh ? "已准入" : "ADMITTED",
      tone: "teal" as const,
    },
    {
      code: "VISA-1962-02",
      port: "GENEVA RAIL",
      zh: "跨洲列车 72 小时外交过境许可已加盖酒红八角印鉴。",
      en: "72-hour transcontinental rail diplomatic transit stamped in burgundy.",
      status: isZh ? "领事过境" : "TRANSIT",
      tone: "burgundy" as const,
    },
    {
      code: "VISA-1962-03",
      port: "PORT VERONA",
      zh: "远洋邮轮海港海关查验通过，行李与文书封条完好。",
      en: "Ocean liner harbor customs cleared; diplomatic pouch seals intact.",
      status: isZh ? "海港通关" : "CLEARED",
      tone: "cobalt" as const,
    },
  ];

  return (
    <div
      className={`psp-root min-h-full w-full overflow-x-hidden ${showGuilloche ? "psp-guilloche-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Diplomatic Header */}
        <header className="psp-booklet flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PspConsularSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)] uppercase">
                REPUBLIC OF AUREA CONSULAR BUREAU · UTO-1962
              </div>
              <div className="psp-serif text-lg font-bold text-[var(--psp-ink)]">
                {isZh ? "奥雷亚外交护照与口岸签注署" : "Aurea Diplomatic Passport Bureau"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PspButton variant="paper" size="sm" onClick={() => setShowGuilloche((v) => !v)}>
              <PspIcon icon={ShieldCheck} size="xs" />
              <span>
                {showGuilloche
                  ? isZh
                    ? "扭索纹：开"
                    : "Guilloché: ON"
                  : isZh
                    ? "扭索纹：关"
                    : "Guilloché: OFF"}
              </span>
            </PspButton>
            <PspButton variant="paper" size="sm" onClick={() => setShowPerforation((v) => !v)}>
              <PspIcon icon={Stamp} size="xs" />
              <span>
                {showPerforation
                  ? isZh
                    ? "齿孔框：开"
                    : "Perforated: ON"
                  : isZh
                    ? "齿孔框：关"
                    : "Perforated: OFF"}
              </span>
            </PspButton>
            <PspBadge tone="burgundy">DIPLOMATIC</PspBadge>
          </div>
        </header>

        {/* Open Passport Spread Hero */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PspBookletFrame
            pageNo={active.pageNo}
            code={active.code}
            perforated={showPerforation}
            guilloche={showGuilloche}
            title={
              isZh ? "扭索防伪承印记，方寸签证阅山海" : "Mid-Century Security Paper & Ink-Pad Craft"
            }
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--psp-ink-secondary)]">
              {isZh
                ? "致敬 1960 年代外交旅行护照与防伪证券印刷工艺：以细密扭索防伪纹、邮票齿孔内框、印泥青与酒红几何口岸戳记及等宽 MRZ 机读码带，构筑极具叙事感的编辑级界面。"
                : "Inspired by mid-century diplomatic booklets and security printing: delicate guilloché wave ribbons, perforated visa borders, ink-pad teal and burgundy border stamps, and fixed-pitch MRZ bands."}
            </p>

            {/* Folio Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {VISA_PAGES.map((page) => {
                const selected = page.id === active.id;
                return (
                  <PspButton
                    key={page.id}
                    variant={selected ? "teal" : "paper"}
                    size="sm"
                    onClick={() => setActiveId(page.id)}
                  >
                    <span>{page.pageNo.split("·")[0].trim()}</span>
                    <span className="psp-mono">· {page.port}</span>
                  </PspButton>
                );
              })}
            </div>

            <div className="mt-5 border border-[var(--psp-border)] bg-[var(--psp-bg-surface)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="psp-serif text-base font-bold text-[var(--psp-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h3>
                <PspBadge tone={active.tone}>{active.date}</PspBadge>
              </div>
              <div className="psp-mono mt-1 text-xs font-medium text-[var(--psp-teal-text)]">
                {isZh ? active.subtitle.zh : active.subtitle.en}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--psp-ink-secondary)]">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
            </div>

            <div className="mt-5 overflow-hidden border border-[var(--psp-border-strong)]">
              <PspMrzBand surname="TONENOTE" givenName="AUREA CONSUL" passportNo="TN1891962" />
            </div>
          </PspBookletFrame>

          {/* Right Page: Live Stamp Inspection & Dispatch Queue */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <PspBookletFrame
              pageNo="ENDORSEMENT IMPRESSION"
              code={active.stampCode}
              perforated={showPerforation}
              guilloche={showGuilloche}
            >
              <div className="psp-recess flex min-h-[168px] flex-col items-center justify-center border border-[var(--psp-border)] p-4">
                <PspVisaStamp
                  key={active.id}
                  shape={active.shape}
                  tone={active.tone}
                  port={active.port}
                  date={active.date}
                  code={active.stampCode}
                  tilt={active.id === "transit" ? 6 : -6}
                  className="psp-stamp-press h-32 w-52"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--psp-border)] pt-3">
                <span className="psp-mono text-[11px] text-[var(--psp-ink-muted)]">
                  {isZh ? "印鉴编号：UTO-1962-SEC" : "SEAL REF: UTO-1962-SEC"}
                </span>
                <PspButton
                  variant="burgundy"
                  size="sm"
                  onClick={() => setActiveDispatch((d) => (d + 1) % dispatches.length)}
                >
                  <span>{isZh ? "下一条领事通报" : "Next Dispatch"}</span>
                  <PspIcon icon={ArrowRight} size="xs" />
                </PspButton>
              </div>
            </PspBookletFrame>

            <PspBookletFrame pageNo="CONSULAR DISPATCH LOG" code="3 ENDORSEMENTS" guilloche={false}>
              <div className="space-y-2.5">
                {dispatches.map((item, idx) => {
                  const focused = idx === activeDispatch;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setActiveDispatch(idx)}
                      style={{
                        backgroundColor: focused ? "var(--psp-bg-mrz)" : "var(--psp-bg-elevated)",
                        borderColor: focused ? "var(--psp-teal)" : "var(--psp-border)",
                        borderRadius: "var(--psp-radius-control)",
                      }}
                      className="psp-transition block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--psp-teal)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="psp-mono text-[11px] font-semibold text-[var(--psp-ink)]">
                          {item.code} · {item.port}
                        </span>
                        <PspBadge tone={item.tone}>{item.status}</PspBadge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--psp-ink-secondary)]">
                        {isZh ? item.zh : item.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </PspBookletFrame>
          </div>
        </div>

        {/* Three Security-Print Tenets */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <div key={tenet.code} className="psp-booklet flex min-w-0 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="psp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--psp-teal-text)]">
                    {tenet.code}
                  </span>
                  <PspIcon
                    icon={tenet.icon}
                    size="md"
                    className="text-[var(--psp-burgundy-text)]"
                  />
                </div>
                <h3 className="psp-serif mt-3 text-base font-bold text-[var(--psp-ink)]">
                  {tenet.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--psp-ink-secondary)]">
                  {tenet.body}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 border-t border-[var(--psp-border)] pt-2.5 text-[10px] text-[var(--psp-ink-muted)]">
                <PspIcon icon={Globe} size="xs" />
                <span className="psp-mono uppercase">AUREA CONSULAR STANDARD</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
