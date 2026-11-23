import { Printer, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import {
  LtpBadge,
  LtpBroadsideRule,
  LtpButton,
  LtpChaseFrame,
  LtpFoundryMark,
  LtpIcon,
  LtpSwitch,
  LtpTypeTrayCell,
} from "../primitives";

type WorkbenchLocale = "zh" | "en";

interface SortCompartment {
  id: string;
  glyph: string;
  word: { zh: string; en: string };
  pica: string;
  crimson?: boolean;
}

const JOB_CASE_SORTS: SortCompartment[] = [
  { id: "s1", glyph: "G", word: { zh: "大张招贴", en: "GRAND" }, pica: "12-LINE" },
  { id: "s2", glyph: "W", word: { zh: "木活字", en: "WOODTYPE" }, pica: "12-LINE" },
  { id: "s3", glyph: "&", word: { zh: "套红连字", en: "&" }, pica: "10-LINE", crimson: true },
  { id: "s4", glyph: "P", word: { zh: "铅印工坊", en: "PRESS" }, pica: "10-LINE" },
  { id: "s5", glyph: "B", word: { zh: "铸字标本", en: "BROADSIDE" }, pica: "8-LINE" },
  { id: "s6", glyph: "★", word: { zh: "尾题星标", en: "EDITION" }, pica: "6-LINE", crimson: true },
  { id: "s7", glyph: "¶", word: { zh: "段落印记", en: "FOLIO" }, pica: "6-LINE" },
  { id: "s8", glyph: "✦", word: { zh: "菱形花饰", en: "COLOPHON" }, pica: "4-LINE", crimson: true },
];

export default function LetterpressComposingWorkbench({
  locale = "zh",
}: {
  locale?: WorkbenchLocale;
}) {
  const isZh = locale === "zh";
  const [composedIds, setComposedIds] = React.useState<string[]>(["s1", "s2", "s3", "s4"]);
  const [picaMeasure, setPicaMeasure] = React.useState(26);
  const [impression, setImpression] = React.useState<"kiss" | "standard" | "deep">("deep");
  const [crimsonPass, setCrimsonPass] = React.useState(true);
  const [showFleurons, setShowFleurons] = React.useState(true);
  const [proofCount, setProofCount] = React.useState(14);

  const toggleSort = (id: string) => {
    setComposedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const selectedSorts = composedIds
    .map((id) => JOB_CASE_SORTS.find((s) => s.id === id))
    .filter((s): s is SortCompartment => Boolean(s));

  const impressionDesc =
    impression === "deep"
      ? isZh
        ? "深压凹陷 (0.45mm · 450gsm 棉麻纸)"
        : "Deep Deboss (0.45mm · 450gsm Rag)"
      : impression === "standard"
        ? isZh
          ? "标准压印 (0.25mm · 350gsm 棉纸)"
          : "Standard Bite (0.25mm · 350gsm Rag)"
        : isZh
          ? "轻吻着墨 (0.08mm · 280gsm 平纸)"
          : "Kiss Impression (0.08mm · 280gsm Stock)";

  return (
    <div className="ltp-root ltp-rag-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Workbench Top Bar */}
        <header className="ltp-chase flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <LtpFoundryMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ltp-crimson-text)] uppercase">
                COMPOSING STICK · CALIFORNIA JOB CASE
              </div>
              <h1 className="ltp-display text-lg text-[var(--ltp-ink)] sm:text-xl">
                {isZh ? "加州字盘拣字与招贴打样工作台" : "Job Case Composing Workbench"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <LtpBadge tone="crimson">
              {isZh ? `已拉样张 #${proofCount}` : `PROOF NO. ${proofCount}`}
            </LtpBadge>
            <LtpBadge tone="ochre">{picaMeasure} PICAS</LtpBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: California Job Case Controls */}
          <LtpChaseFrame
            folio="TRAY IV · PICK WOODTYPE SORTS"
            measure={`${selectedSorts.length} SORTS LOCKED`}
            band="wood"
            crimsonRule={crimsonPass}
            title={isZh ? "点选活字木格拼排招贴" : "Pick Woodtype Compartments"}
            className="lg:col-span-5"
          >
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
              {JOB_CASE_SORTS.map((sort) => (
                <LtpTypeTrayCell
                  key={sort.id}
                  glyph={sort.glyph}
                  label={isZh ? sort.word.zh : sort.word.en}
                  picaSize={sort.pica}
                  crimson={sort.crimson}
                  selected={composedIds.includes(sort.id)}
                  onClick={() => toggleSort(sort.id)}
                />
              ))}
            </div>

            {/* Pica Measure & Impression Controls */}
            <div className="mt-5 space-y-4 border-t border-[var(--ltp-border)] pt-4">
              <div>
                <div className="ltp-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--ltp-ink-secondary)]">
                  <span>{isZh ? "铁框栏宽（派卡）" : "CHASE MEASURE (PICAS)"}</span>
                  <span className="text-[var(--ltp-crimson-text)]">{picaMeasure} PICAS</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={36}
                  step={2}
                  value={picaMeasure}
                  onChange={(e) => setPicaMeasure(Number(e.target.value))}
                  aria-label={isZh ? "调节铁框栏宽" : "Adjust chase pica measure"}
                  className="w-full accent-[var(--ltp-crimson)]"
                />
              </div>

              <div>
                <div className="ltp-mono mb-2 text-[11px] font-semibold text-[var(--ltp-ink-secondary)] uppercase">
                  {isZh ? "平压凹陷力度" : "PLATEN IMPRESSION DEPTH"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["kiss", "standard", "deep"] as const).map((level) => (
                    <LtpButton
                      key={level}
                      variant={impression === level ? "crimson" : "rag"}
                      size="sm"
                      onClick={() => setImpression(level)}
                    >
                      {level === "kiss"
                        ? isZh
                          ? "轻吻"
                          : "KISS"
                        : level === "standard"
                          ? isZh
                            ? "标准"
                            : "STANDARD"
                          : isZh
                            ? "深压"
                            : "DEEP DEBOSS"}
                    </LtpButton>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border border-[var(--ltp-border)] bg-[var(--ltp-bg-surface)] p-3">
                <LtpSwitch
                  checked={crimsonPass}
                  onChange={setCrimsonPass}
                  label={isZh ? "启用朱红二版套印" : "Second-Pass Crimson Ink"}
                />
                <LtpSwitch
                  checked={showFleurons}
                  onChange={setShowFleurons}
                  label={isZh ? "印制尾题菱形花饰" : "Print Colophon Fleurons"}
                />
              </div>
            </div>
          </LtpChaseFrame>

          {/* Right: Live Debossed Broadside Proof Sheet */}
          <LtpChaseFrame
            folio={`LIVE PROOF SHEET · NO. ${proofCount}`}
            measure={`${picaMeasure} PICAS · ${impression.toUpperCase()}`}
            band="rag"
            crimsonRule={crimsonPass}
            className="lg:col-span-7"
          >
            <div
              className="ltp-transition mx-auto border-2 border-[var(--ltp-rule)] p-5 text-center sm:p-8"
              style={{
                maxWidth: `${Math.min(100, Math.round((picaMeasure / 36) * 100))}%`,
                minWidth: "250px",
                backgroundColor:
                  impression === "deep"
                    ? "var(--ltp-bg-recess)"
                    : impression === "standard"
                      ? "var(--ltp-bg-surface)"
                      : "var(--ltp-bg-elevated)",
                boxShadow:
                  impression === "deep"
                    ? "var(--ltp-shadow-deboss)"
                    : impression === "standard"
                      ? "var(--ltp-shadow-sheet)"
                      : "none",
                borderRadius: "var(--ltp-radius-chase)",
              }}
            >
              <div className="ltp-mono text-[10px] font-semibold tracking-[0.18em] text-[var(--ltp-ink-muted)] uppercase">
                ALDWYCH BROADSIDES · FLEET BASIN · 1884
              </div>

              {showFleurons && (
                <div className="my-3">
                  <LtpBroadsideRule
                    crimson={crimsonPass}
                    label={isZh ? "手工棉麻打样" : "COTTON RAG PROOF"}
                  />
                </div>
              )}

              {/* Composed Broadside Stack */}
              <div className="my-5 space-y-2">
                {selectedSorts.map((sort, index) => (
                  <div
                    key={`${sort.id}-${index}`}
                    className="ltp-display ltp-proof-strike leading-[1.08] tracking-[0.02em] break-words"
                    style={{
                      fontSize:
                        index === 0
                          ? "clamp(1.75rem, 4vw, 2.75rem)"
                          : index === 1
                            ? "clamp(1.4rem, 3.2vw, 2.2rem)"
                            : "clamp(1.1rem, 2.4vw, 1.55rem)",
                      color:
                        crimsonPass && (sort.crimson || index === 2)
                          ? "var(--ltp-crimson-text)"
                          : "var(--ltp-ink)",
                    }}
                  >
                    {isZh ? sort.word.zh : sort.word.en}
                  </div>
                ))}
              </div>

              {showFleurons && (
                <div className="my-4">
                  <LtpBroadsideRule crimson={crimsonPass} />
                </div>
              )}

              <p className="ltp-serif text-xs text-[var(--ltp-ink-secondary)] italic">
                {impressionDesc}
              </p>
              <div className="ltp-mono mt-2 text-[10px] tracking-[0.14em] text-[var(--ltp-ink-muted)]">
                AWB-1884 · {selectedSorts.length} SORTS · {picaMeasure} PICAS
              </div>
            </div>

            {/* Proof Actions */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ltp-border)] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <LtpBadge tone="verdigris">
                  <LtpIcon icon={Sparkles} size="xs" className="mr-1" />
                  {isZh ? "铁框已锁紧" : "QUOINS TIGHT"}
                </LtpBadge>
              </div>
              <div className="flex flex-wrap gap-2">
                <LtpButton
                  variant="rag"
                  size="sm"
                  onClick={() => {
                    setComposedIds(["s1", "s2", "s3", "s4"]);
                    setPicaMeasure(26);
                    setImpression("deep");
                  }}
                >
                  <LtpIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位版式" : "Reset Form"}</span>
                </LtpButton>
                <LtpButton variant="crimson" size="sm" onClick={() => setProofCount((c) => c + 1)}>
                  <LtpIcon icon={Printer} size="xs" />
                  <span>{isZh ? "压印新校样" : "Strike New Proof"}</span>
                </LtpButton>
              </div>
            </div>
          </LtpChaseFrame>
        </div>
      </div>
    </div>
  );
}
