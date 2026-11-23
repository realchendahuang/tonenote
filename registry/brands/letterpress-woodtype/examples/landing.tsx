import { ArrowRight, Layers, Printer, Ruler, Sparkles, Stamp } from "lucide-react";
import * as React from "react";
import {
  LtpBadge,
  LtpBroadsideRule,
  LtpButton,
  LtpChaseFrame,
  LtpFoundryMark,
  LtpIcon,
  LtpSpecimenPlate,
  type LtpPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface BroadsideEdition {
  id: string;
  folio: string;
  measure: string;
  pica: string;
  plate: LtpPlateId;
  band: "rag" | "wood" | "surface";
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const EDITIONS: BroadsideEdition[] = [
  {
    id: "egyptian",
    folio: "AWB-1884 · SHEET NO. 14",
    measure: "24 PICAS · 450 GSM",
    pica: "12-LINE PICA",
    plate: "broadside-poster",
    band: "rag",
    title: {
      zh: "埃及厚重粗衬线木活字招贴标本",
      en: "Heavy Egyptian Slab Woodtype Broadside",
    },
    subtitle: {
      zh: "端切梨木精雕 · 碳黑与朱红双版套印",
      en: "End-Grain Pearwood Cut · Carbon & Crimson Two-Pass",
    },
    summary: {
      zh: "以 12 行派卡（144 点）埃及体木活字为核心主轴，在 450 克手工棉麻纸上经铁质平压印机压出干脆清晰的字口凹痕，辅以朱红尾题双线分隔栏位。",
      en: "Set in 12-line pica (144 pt) Egyptian slab woodtype locked inside an iron chase, struck deep into dampened 450 gsm cotton rag paper with crisp crimson colophon rules.",
    },
  },
  {
    id: "jobcase",
    folio: "AWB-1884 · SHEET NO. 21",
    measure: "30 PICAS · CASE IV",
    pica: "10-LINE PICA",
    plate: "woodtype-case",
    band: "wood",
    title: {
      zh: "加州木活字字盘与铸字标本柜",
      en: "California Job Case & Hardwood Type Trays",
    },
    subtitle: {
      zh: "岩枫木与黄杨木分级收纳 · 等宽派卡编目",
      en: "Rock Maple & Boxwood Compartments · Tabular Pica Index",
    },
    summary: {
      zh: "将高频拉丁大写、套红连字（&）、段落标记（¶）与尾题花饰按拣字动线排布于凹陷木格中，让每一次拣字拼版都具备沉稳的物理秩序。",
      en: "High-frequency woodtype sorts, crimson ampersands, pilcrows, and printer fleurons organized in recessed hardwood compartments for disciplined manual composition.",
    },
  },
  {
    id: "platen",
    folio: "AWB-1884 · SHEET NO. 33",
    measure: "18 PICAS · PRESS NO. 3",
    pica: "8-LINE PICA",
    plate: "platen-press",
    band: "surface",
    title: {
      zh: "铸铁平压印刷机与尾题压痕校样",
      en: "Cast-Iron Platen Press & Colophon Proofing",
    },
    subtitle: {
      zh: "匀速墨辊着墨 · 双线铁框锁版零位移",
      en: "Even Carbon Roller Distribution · Zero-Shift Iron Lockup",
    },
    summary: {
      zh: "重现 19 世纪弗利特街工坊的机械压印节律：平压版面在 420ms 内干脆沉降，拒绝浮华霓虹与橡胶弹跳，让黑墨与红线成为版面唯一主角。",
      en: "Recreates the mechanical poise of 19th-century Fleet Basin pressrooms: crisp platen settle without glassy blur or bouncy gimmicks, letting carbon ink and crimson rules command the sheet.",
    },
  },
];

export default function LetterpressLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(EDITIONS[0].id);
  const [showCrimsonRule, setShowCrimsonRule] = React.useState(true);
  const [deepDeboss, setDeepDeboss] = React.useState(true);
  const [selectedPressNote, setSelectedPressNote] = React.useState(0);

  const active = EDITIONS.find((item) => item.id === activeId) ?? EDITIONS[0];

  const tenets = [
    {
      code: "01 · COTTON RAG",
      icon: Layers,
      title: isZh ? "压凹棉麻手工纸底" : "Debossed Cotton Rag Tactility",
      body: isZh
        ? "日光棉麻纸与暗夜铸铁印床形成稳健双极明度差，以克制的纸纹水平基线与浅压凹槽托举浓墨字体。"
        : "Warm mould-made cotton rag paper and nocturnal cast-iron press beds establish unmistakable figure-ground authority.",
    },
    {
      code: "02 · TWO-PASS INK",
      icon: Stamp,
      title: isZh ? "碳黑主墨与朱红尾题" : "Carbon Ink & Crimson Colophon",
      body: isZh
        ? "浓黑碳墨承担正文与木活字骨力，朱红仅用于尾题双线、主操作按钮与校样告警，克制而具有仪式感。"
        : "Dense carbon press ink anchors typography while crimson serves strictly as the ceremonial second press pass for rules, CTAs, and alerts.",
    },
    {
      code: "03 · IRON LOCKUP",
      icon: Ruler,
      title: isZh ? "铁框锁版与派卡度量" : "Iron Chase Lockup & Pica Honesty",
      body: isZh
        ? "所有信息块锚定于 2px 铁框与双线饰边之中，派卡栏宽、点数高度与克重以等宽数字精确对齐。"
        : "Every module locks inside 2px iron chases and colophon rules with tabular pica, point, and gsm accounting.",
    },
  ];

  const runs = [
    {
      code: "RUN-1884-A",
      measure: "24 PICAS",
      zh: "冬季剧院大张木活字预告招贴（250 份手印编号版）",
      en: "Winter Theatre Woodtype Broadside (250 Hand-Numbered Proofs)",
      status: isZh ? "已锁版" : "LOCKED",
      tone: "verdigris" as const,
    },
    {
      code: "RUN-1884-B",
      measure: "30 PICAS",
      zh: "端切梨木埃及体 6–14 行派卡完整字样标本册",
      en: "End-Grain Pearwood Egyptian Slab 6–14 Line Specimen Book",
      status: isZh ? "套红校样" : "CRIMSON PROOF",
      tone: "crimson" as const,
    },
    {
      code: "RUN-1884-C",
      measure: "18 PICAS",
      zh: "尾题花饰、黄铜双线与段落标记铸版图鉴",
      en: "Colophon Fleurons, Brass Rules & Pilcrow Foundry Index",
      status: isZh ? "备墨中" : "INKING",
      tone: "ochre" as const,
    },
  ];

  return (
    <div className="ltp-root ltp-rag-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Foundry Header Banner */}
        <header className="ltp-chase flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <LtpFoundryMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
                ALDWYCH WOODTYPE &amp; BROADSIDE FOUNDRY · AWB-1884
              </div>
              <div className="ltp-serif text-lg font-bold text-[var(--ltp-ink)]">
                {isZh ? "阿尔德维奇木活字铅印铸字坊" : "Aldwych Broadside Letterpress"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <LtpButton variant="rag" size="sm" onClick={() => setShowCrimsonRule((v) => !v)}>
              <LtpIcon icon={Sparkles} size="xs" />
              <span>
                {showCrimsonRule
                  ? isZh
                    ? "朱红尾题线：开"
                    : "Crimson Rule: ON"
                  : isZh
                    ? "朱红尾题线：关"
                    : "Crimson Rule: OFF"}
              </span>
            </LtpButton>
            <LtpButton variant="rag" size="sm" onClick={() => setDeepDeboss((v) => !v)}>
              <LtpIcon icon={Printer} size="xs" />
              <span>
                {deepDeboss
                  ? isZh
                    ? "压凹印痕：深"
                    : "Impression: DEEP"
                  : isZh
                    ? "压凹印痕：轻"
                    : "Impression: KISS"}
              </span>
            </LtpButton>
            <LtpBadge tone="crimson">450 GSM</LtpBadge>
          </div>
        </header>

        {/* Hero Broadside Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <LtpChaseFrame
            folio={active.folio}
            measure={active.measure}
            band={active.band}
            crimsonRule={showCrimsonRule}
            title={
              isZh
                ? "木活字铁框锁版，棉麻纸压凹生锋"
                : "Heavy Woodtype & Crimson Colophon Discipline"
            }
            className="lg:col-span-7"
          >
            <p className="ltp-serif text-sm leading-relaxed text-[var(--ltp-ink-secondary)]">
              {isZh
                ? "源自 19 世纪大张铅印招贴与端切梨木活字标本册：将厚重埃及粗衬线、浓黑碳墨与套红尾题双线锁入刚性铁模版框，让数字界面重获手工棉纸压印的物理分量。"
                : "Rooted in 19th-century broadside posters and end-grain woodtype specimen books: heavy Egyptian slab type, dense carbon press ink, and crimson colophon rules locked inside rigid iron chases."}
            </p>

            {/* Specimen Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {EDITIONS.map((edition) => {
                const selected = edition.id === active.id;
                return (
                  <LtpButton
                    key={edition.id}
                    variant={selected ? "crimson" : "rag"}
                    size="sm"
                    onClick={() => setActiveId(edition.id)}
                  >
                    <span>{edition.pica}</span>
                    <span className="ltp-mono">· {edition.folio.split("·")[1].trim()}</span>
                  </LtpButton>
                );
              })}
            </div>

            <div className="mt-5">
              <LtpBroadsideRule crimson={showCrimsonRule} label={active.pica} />
            </div>

            {/* Active Edition Card */}
            <div
              className="mt-4 border p-4"
              style={{
                backgroundColor: deepDeboss ? "var(--ltp-bg-recess)" : "var(--ltp-bg-surface)",
                borderColor: "var(--ltp-border-strong)",
                boxShadow: deepDeboss ? "var(--ltp-shadow-deboss)" : "none",
                borderRadius: "var(--ltp-radius-control)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="ltp-serif text-base font-bold text-[var(--ltp-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h3>
                <LtpBadge tone="ochre">{active.measure}</LtpBadge>
              </div>
              <div className="ltp-mono mt-1 text-xs font-medium text-[var(--ltp-crimson-text)]">
                {isZh ? active.subtitle.zh : active.subtitle.en}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ltp-ink-secondary)]">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
            </div>
          </LtpChaseFrame>

          {/* Right Column: Live Plate & Proof Run Queue */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <LtpChaseFrame
              folio="PLATE PROOF · TWO-PASS"
              measure={active.pica}
              band="wood"
              crimsonRule={showCrimsonRule}
            >
              <LtpSpecimenPlate
                plate={active.plate}
                showCrimsonRule={showCrimsonRule}
                deboss={deepDeboss}
                className="ltp-proof-strike h-52 w-full"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ltp-border)] pt-3">
                <div className="ltp-mono text-[11px] text-[var(--ltp-ink-muted)]">
                  {isZh ? "版面压力：标准深压 · 450 克棉纸" : "PRESSURE: DEEP DEBOSS · 450 GSM RAG"}
                </div>
                <LtpButton
                  variant="ink"
                  size="sm"
                  onClick={() => setSelectedPressNote((n) => (n + 1) % runs.length)}
                >
                  <span>{isZh ? "检阅下一印次" : "Next Press Run"}</span>
                  <LtpIcon icon={ArrowRight} size="xs" />
                </LtpButton>
              </div>
            </LtpChaseFrame>

            <LtpChaseFrame
              folio="PRESSROOM SCHEDULE · 1884"
              measure="3 ACTIVE RUNS"
              band="surface"
              crimsonRule={showCrimsonRule}
            >
              <div className="space-y-2.5">
                {runs.map((run, idx) => {
                  const focused = idx === selectedPressNote;
                  return (
                    <button
                      key={run.code}
                      type="button"
                      onClick={() => setSelectedPressNote(idx)}
                      style={{
                        backgroundColor: focused ? "var(--ltp-bg-wood)" : "var(--ltp-bg-elevated)",
                        borderColor: focused ? "var(--ltp-crimson)" : "var(--ltp-border)",
                        borderRadius: "var(--ltp-radius-control)",
                      }}
                      className="ltp-transition block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ltp-crimson)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="ltp-mono text-[11px] font-semibold text-[var(--ltp-ink)]">
                          {run.code} · {run.measure}
                        </span>
                        <LtpBadge tone={run.tone}>{run.status}</LtpBadge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--ltp-ink-secondary)]">
                        {isZh ? run.zh : run.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </LtpChaseFrame>
          </div>
        </div>

        {/* Three Foundry Tenets */}
        <LtpBroadsideRule
          crimson={showCrimsonRule}
          label={isZh ? "铸字坊排版三律" : "THREE FOUNDRY LAWS"}
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <div key={tenet.code} className="ltp-chase flex min-w-0 flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)]">
                    {tenet.code}
                  </span>
                  <LtpIcon icon={tenet.icon} size="md" className="text-[var(--ltp-ink)]" />
                </div>
                <h3 className="ltp-serif mt-3 text-base font-bold text-[var(--ltp-ink)]">
                  {tenet.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ltp-ink-secondary)]">
                  {tenet.body}
                </p>
              </div>
              <div className="ltp-colophon-rule mt-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
