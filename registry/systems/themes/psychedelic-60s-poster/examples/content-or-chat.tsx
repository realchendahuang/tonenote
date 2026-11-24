import { Disc3, Palette, RotateCcw, Sun } from "lucide-react";
import * as React from "react";
import {
  PsyBadge,
  PsyButton,
  PsyIcon,
  PsyInput,
  PsyPosterFrame,
  PsyPosterPlate,
  PsySwitch,
  PsyTicketStub,
  PsyWaveDivider,
  type PsyDuotone,
  type PsyPlateId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const POSTER_PLATES: ReadonlyArray<{ id: PsyPlateId; zh: string; en: string }> = [
  { id: "fillmore-sunburst", zh: "菲尔莫尔日冕", en: "Sunburst" },
  { id: "peacock-mandala", zh: "孔雀曼陀罗", en: "Peacock" },
  { id: "serpentine-waves", zh: "蛇形双色浪", en: "Serpentine" },
  { id: "electric-lotus", zh: "电光莲瓣", en: "Lotus" },
  { id: "cosmic-archway", zh: "星云拱门", en: "Archway" },
  { id: "ticket-crest", zh: "票根纹章", en: "Stub Crest" },
];

export default function Psychedelic60sPosterStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [plateId, setPlateId] = React.useState<PsyPlateId>("fillmore-sunburst");
  const [duotone, setDuotone] = React.useState<PsyDuotone>("plum-marigold");
  const [rings, setRings] = React.useState(5);
  const [showStubPreview, setShowStubPreview] = React.useState(true);
  const [headline, setHeadline] = React.useState(
    isZh ? "SUNBURST 1967 · 菲尔莫尔双色调" : "SUNBURST 1967 · FILLMORE DUOTONE"
  );

  const duotoneName =
    duotone === "plum-marigold"
      ? "PLUM × MARIGOLD"
      : duotone === "plum-teal"
        ? "PLUM × PEACOCK"
        : "PEACOCK × MARIGOLD";

  const resetStudio = () => {
    setPlateId("fillmore-sunburst");
    setDuotone("plum-marigold");
    setRings(5);
    setShowStubPreview(true);
    setHeadline(isZh ? "SUNBURST 1967 · 菲尔莫尔双色调" : "SUNBURST 1967 · FILLMORE DUOTONE");
  };

  return (
    <div className="psy-root psy-sunburst-wash min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Duotone Lithograph Stage */}
          <PsyPosterFrame
            billNo="DUOTONE PRESS STUDIO · LIVE SVG"
            duotone={duotoneName}
            title={isZh ? "菲尔莫尔双色调套印工坊" : "Fillmore Duotone Lithograph Studio"}
            band="plum"
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              {POSTER_PLATES.map((p) => (
                <PsyButton
                  key={p.id}
                  variant={plateId === p.id ? "marigold" : "cream"}
                  size="sm"
                  onClick={() => setPlateId(p.id)}
                >
                  {isZh ? p.zh : p.en}
                </PsyButton>
              ))}
            </div>

            <div className="mt-5" style={{ boxShadow: "var(--psy-shadow-card)" }}>
              <PsyPosterPlate
                plate={plateId}
                duotone={duotone}
                rings={rings}
                headline={headline || "SBP-67"}
                className="h-72 w-full sm:h-80"
              />
            </div>

            {showStubPreview && (
              <div className="mt-5">
                <PsyTicketStub
                  serial="NO. 0674"
                  showTitle={headline || (isZh ? "日冕舞厅迷幻夜" : "Sunburst Ballroom Night")}
                  venue={isZh ? "旧金山海特街日冕舞厅" : "Sunburst Ballroom · San Francisco"}
                  dateLabel="FRI · JUNE 16, 1967 · DOORS 8 PM"
                  price="$3.50 ADV"
                  duotoneLabel={duotoneName}
                />
              </div>
            )}
          </PsyPosterFrame>

          {/* Right Duotone Press Controls */}
          <PsyPosterFrame
            billNo="LITHOGRAPH INK CONSOLE"
            duotone="1967 OVERPRINT"
            title={isZh ? "双色调油墨与光环控制台" : "Duotone Ink & Ring Controls"}
            band="band"
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Duotone Pairing */}
              <div>
                <div className="psy-mono mb-2 text-[11px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase">
                  {isZh ? "1967 双色调油墨组合" : "1967 Ink Duotone Pairing"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <PsyButton
                    variant={duotone === "plum-marigold" ? "plum" : "cream"}
                    size="sm"
                    onClick={() => setDuotone("plum-marigold")}
                  >
                    {isZh ? "李子紫 × 金盏花" : "Plum × Marigold"}
                  </PsyButton>
                  <PsyButton
                    variant={duotone === "plum-teal" ? "teal" : "cream"}
                    size="sm"
                    onClick={() => setDuotone("plum-teal")}
                  >
                    {isZh ? "李子紫 × 孔雀青" : "Plum × Peacock"}
                  </PsyButton>
                  <PsyButton
                    variant={duotone === "teal-marigold" ? "marigold" : "cream"}
                    size="sm"
                    onClick={() => setDuotone("teal-marigold")}
                  >
                    {isZh ? "孔雀青 × 金盏花" : "Peacock × Marigold"}
                  </PsyButton>
                </div>
              </div>

              {/* Concentric Sunburst Rings */}
              <div>
                <div className="psy-mono mb-2 text-[11px] font-bold tracking-[0.08em] text-[var(--psy-ink)] uppercase">
                  {isZh ? "日冕曲线环数" : "Concentric Wave Rings"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[3, 5, 7].map((count) => (
                    <PsyButton
                      key={count}
                      variant={rings === count ? "teal" : "cream"}
                      size="sm"
                      onClick={() => setRings(count)}
                    >
                      {isZh ? `${count} 层曲线` : `${count} RINGS`}
                    </PsyButton>
                  ))}
                </div>
              </div>

              <div className="border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
                <PsySwitch
                  checked={showStubPreview}
                  onChange={setShowStubPreview}
                  label={isZh ? "联动显示复古打孔票根" : "Sync Vintage Ticket-Stub Preview"}
                  description={
                    isZh
                      ? "同步将当前海报抬头与双色调油墨印制到打孔撕口门票中。"
                      : "Stamp live poster title and duotone inks directly onto the notched ticket stub."
                  }
                />
              </div>

              <div className="border-t-2 border-dashed border-[var(--psy-border-strong)] pt-4">
                <PsyInput
                  label={isZh ? "压轴乐队与海报抬头" : "Headliner Billing Title"}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
              </div>

              <PsyWaveDivider label={`RINGS · ${rings}`} />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  <PsyBadge tone="plum">
                    <PsyIcon icon={Palette} size="xs" />
                    <span>DUOTONE</span>
                  </PsyBadge>
                  <PsyBadge tone="marigold">
                    <PsyIcon icon={Sun} size="xs" />
                    <span>SVG</span>
                  </PsyBadge>
                </div>
                <PsyButton variant="rose" size="sm" onClick={resetStudio}>
                  <PsyIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置印版" : "Reset Press"}</span>
                </PsyButton>
              </div>
            </div>
          </PsyPosterFrame>
        </div>

        <div
          style={{
            backgroundColor: "var(--psy-bg-elevated)",
            borderColor: "var(--psy-border-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--psy-radius-control)] border-2 px-4 py-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--psy-ink)]">
            <PsyIcon icon={Disc3} size="sm" />
            <span>
              {isZh
                ? "所有曲线海报均由矢量套色版画引擎实时叠印，奶油纸面与天鹅绒暗底随心切换。"
                : "Every organic poster renders live via vector duotone ink plates across cream stock and velvet night grounds."}
            </span>
          </div>
          <PsyBadge tone="teal">SILKSCREEN '67</PsyBadge>
        </div>
      </div>
    </div>
  );
}
