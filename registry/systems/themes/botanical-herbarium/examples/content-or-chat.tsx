import { Feather, Microscope, Plus, ZoomIn } from "lucide-react";
import * as React from "react";
import {
  HrbAccessionStamp,
  HrbBadge,
  HrbButton,
  HrbFolioFrame,
  HrbIcon,
  HrbInput,
  HrbScaleBar,
  HrbSpecimenPlate,
  HrbSwitch,
  type HrbPlateId,
} from "../primitives";

type WorkbenchLocale = "zh" | "en";

interface PlateMeta {
  id: HrbPlateId;
  accession: string;
  family: string;
  binomial: string;
  zh: string;
  en: string;
  defaultNoteZh: string;
  defaultNoteEn: string;
}

const PLATES: PlateMeta[] = [
  {
    id: "fern-frond",
    accession: "TAB. I · ARH-042",
    family: "POLYPODIACEAE",
    binomial: "Polypodium vulgare L.",
    zh: "欧亚多足蕨",
    en: "Common Polypody Fern",
    defaultNoteZh: "孢子囊群沿中脉双行排列，呈浅琥珀褐，无囊群盖。",
    defaultNoteEn: "Exindusiate circular sori aligned in dual ranks beside the midrib.",
  },
  {
    id: "ginkgo-biloba",
    accession: "TAB. II · ARH-174",
    family: "GINKGOACEAE",
    binomial: "Ginkgo biloba L.",
    zh: "扇叶银杏",
    en: "Maidenhair Ginkgo",
    defaultNoteZh: "典型二歧分叉开放叶脉，中裂深及叶片三分之一处。",
    defaultNoteEn: "Open dichotomous venation with a pronounced central bilobed cleft.",
  },
  {
    id: "rosehip-sprig",
    accession: "TAB. III · ARH-108",
    family: "ROSACEAE",
    binomial: "Rosa canina L.",
    zh: "犬蔷薇果枝",
    en: "Dog Rosehip Sprig",
    defaultNoteZh: "干燥聚合瘦果呈氧化赭红，锯齿复叶边缘留有微绒毛。",
    defaultNoteEn: "Desiccated scarlet-ochre hips flanked by serrated pinnate leaflets.",
  },
  {
    id: "oak-acorn",
    accession: "TAB. IV · ARH-215",
    family: "FAGACEAE",
    binomial: "Quercus robur L.",
    zh: "欧洲夏栎橡实",
    en: "English Pedunculate Oak",
    defaultNoteZh: "深裂羽状橡叶配鳞片状壳斗，压制后仍保留坚果轮廓。",
    defaultNoteEn: "Lobed lamina paired with scaly cupule preserving nutlet geometry.",
  },
  {
    id: "maidenhair-fern",
    accession: "TAB. V · ARH-261",
    family: "PTERIDACEAE",
    binomial: "Adiantum capillus-veneris L.",
    zh: "南方铁线蕨",
    en: "Southern Maidenhair Fern",
    defaultNoteZh: "漆黑纤细叶柄具金属光泽，小羽片呈楔形反卷护孢子。",
    defaultNoteEn: "Ebony hair-thin rachis bearing wedge-shaped pinnules with reflexed margins.",
  },
  {
    id: "botanical-seed-pod",
    accession: "TAB. VI · ARH-309",
    family: "BRASSICACEAE",
    binomial: "Lunaria annua L.",
    zh: "银扇草荚果",
    en: "Annual Honesty Seed Pod",
    defaultNoteZh: "外果皮脱落后留存珍珠质感银白隔膜，极宜透光检视。",
    defaultNoteEn: "Translucent papery replum membrane exposed after outer valve dehiscence.",
  },
];

export default function BotanicalHerbariumWorkbench({
  locale = "zh",
}: {
  locale?: WorkbenchLocale;
}) {
  const isZh = locale === "zh";
  const [plateId, setPlateId] = React.useState<HrbPlateId>("fern-frond");
  const [showLinen, setShowLinen] = React.useState(true);
  const [showHatching, setShowHatching] = React.useState(true);
  const [scaleUnit, setScaleUnit] = React.useState<"cm" | "mm">("cm");
  const [zoom, setZoom] = React.useState<1 | 1.35 | 1.7>(1);
  const [draftNote, setDraftNote] = React.useState("");
  const [annotations, setAnnotations] = React.useState<
    Array<{ id: string; plate: HrbPlateId; text: string; stamp: string }>
  >([
    {
      id: "n1",
      plate: "fern-frond",
      text: "Confirmed Linnaean binomial against 1753 Species Plantarum p. 1085.",
      stamp: "CURATOR · 1796",
    },
  ]);

  const current = PLATES.find((p) => p.id === plateId) ?? PLATES[0];
  const plateNotes = annotations.filter((a) => a.plate === current.id);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftNote.trim();
    if (!trimmed) return;
    setAnnotations((prev) => [
      {
        id: `note-${prev.length + 1}`,
        plate: current.id,
        text: trimmed,
        stamp: isZh ? "策展批注 · 今日" : "CURATOR NOTE · LIVE",
      },
      ...prev,
    ]);
    setDraftNote("");
  };

  return (
    <div className="hrb-root hrb-vellum-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Loupe Inspection Canvas */}
          <HrbFolioFrame
            accession={current.accession}
            family={current.family}
            title={isZh ? `${current.zh} — 铜版标本研习台` : `${current.en} — Copperplate Study`}
            binomial={current.binomial}
            tone="elevated"
            scaleTicks
            className="lg:col-span-7"
          >
            {/* 6-Plate Selector Strip */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {PLATES.map((p) => (
                <HrbButton
                  key={p.id}
                  size="sm"
                  variant={p.id === current.id ? "moss" : "vellum"}
                  onClick={() => setPlateId(p.id)}
                >
                  {isZh ? p.zh : p.en.split(" ")[0]}
                </HrbButton>
              ))}
            </div>

            <HrbSpecimenPlate
              plate={current.id}
              showLinenStrips={showLinen}
              showHatching={showHatching}
              magnification={zoom}
              className="h-64 w-full sm:h-72"
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="hrb-mono flex items-center gap-1 text-[10.5px] font-semibold text-[var(--hrb-ink-muted)] uppercase">
                  <HrbIcon icon={ZoomIn} size="xs" />
                  <span>{isZh ? "放大镜倍率" : "LOUPE"}</span>
                </span>
                {([1, 1.35, 1.7] as const).map((z) => (
                  <HrbButton
                    key={z}
                    size="sm"
                    variant={zoom === z ? "ink" : "vellum"}
                    onClick={() => setZoom(z)}
                  >
                    <span className="hrb-mono">{z.toFixed(2).replace(/\.00$/, ".0")}×</span>
                  </HrbButton>
                ))}
              </div>
              <HrbBadge tone="ochre">{current.family}</HrbBadge>
            </div>

            <div className="mt-4 border-t border-[var(--hrb-border)] pt-4">
              <HrbScaleBar
                label={`MAGNIFICATION ${zoom}× · ${current.accession}`}
                unit={scaleUnit}
              />
            </div>
          </HrbFolioFrame>

          {/* Right Engraving Controls & Taxonomy Annotations */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <HrbFolioFrame
              accession="ENGRAVING & MOUNTING CONTROLS"
              family="PLATE CALIBRATION"
              title={isZh ? "装裱与铜版细线调节" : "Mounting & Burin Calibration"}
              tone="surface"
            >
              <div className="space-y-4">
                <HrbSwitch
                  checked={showLinen}
                  onChange={setShowLinen}
                  label={isZh ? "亚麻胶条装裱贴片" : "Archival Linen Mounting Strips"}
                  description={
                    isZh
                      ? "在主茎节点叠加 18 世纪手工牛皮/亚麻固定贴条。"
                      : "Secures pressed stems with gummed archival linen strips."
                  }
                />
                <HrbSwitch
                  checked={showHatching}
                  onChange={setShowHatching}
                  label={isZh ? "铜版叶脉阴刻排线" : "Copperplate Venation Hatching"}
                  description={
                    isZh
                      ? "开启细密铁胆墨叶脉刻线与孢子囊群微距细节。"
                      : "Reveals fine iron-gall leaf venation and spore cluster detail."
                  }
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hrb-border)] pt-3">
                  <span className="text-xs font-semibold text-[var(--hrb-ink)]">
                    {isZh ? "标尺刻度单位" : "Specimen Scale Unit"}
                  </span>
                  <div className="flex gap-1.5">
                    <HrbButton
                      size="sm"
                      variant={scaleUnit === "cm" ? "moss" : "vellum"}
                      onClick={() => setScaleUnit("cm")}
                    >
                      CM
                    </HrbButton>
                    <HrbButton
                      size="sm"
                      variant={scaleUnit === "mm" ? "moss" : "vellum"}
                      onClick={() => setScaleUnit("mm")}
                    >
                      MM
                    </HrbButton>
                  </div>
                </div>
              </div>
            </HrbFolioFrame>

            <HrbFolioFrame
              accession="BINOMIAL ANNOTATIONS"
              family="CURATORIAL LEDGER"
              title={isZh ? "双名法解剖批注簿" : "Taxonomy Study Notes"}
              tone="elevated"
            >
              <div
                style={{
                  backgroundColor: "var(--hrb-bg-moss)",
                  borderColor: "var(--hrb-border)",
                }}
                className="rounded-[2px] border p-3"
              >
                <div className="hrb-mono flex items-center gap-1.5 text-[10px] font-semibold text-[var(--hrb-moss-text)] uppercase">
                  <HrbIcon icon={Microscope} size="xs" />
                  <span>{isZh ? "原始形态记录" : "PRIMARY MORPHOLOGY"}</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--hrb-ink-secondary)]">
                  {isZh ? current.defaultNoteZh : current.defaultNoteEn}
                </p>
              </div>

              <form onSubmit={handleAddNote} className="mt-4 space-y-2.5">
                <HrbInput
                  label={isZh ? "追加馆藏解剖批注" : "Append Curatorial Annotation"}
                  prefix="NOTE"
                  placeholder={
                    isZh
                      ? "记录叶缘锯齿、孢子形态或产地土壤..."
                      : "Record leaf margin, spore geometry, or soil acidity..."
                  }
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                />
                <HrbButton type="submit" variant="moss" size="sm" className="w-full">
                  <HrbIcon icon={Plus} size="xs" />
                  <span>{isZh ? "铭刻至图版注记" : "Inscribe Plate Note"}</span>
                </HrbButton>
              </form>

              <div className="mt-4 space-y-2 border-t border-[var(--hrb-border)] pt-3">
                {plateNotes.length === 0 ? (
                  <p className="text-xs text-[var(--hrb-ink-muted)] italic">
                    {isZh
                      ? "此图版暂无额外策展批注，请在上方录入。"
                      : "No extra curatorial notes on this plate yet."}
                  </p>
                ) : (
                  plateNotes.map((note) => (
                    <div
                      key={note.id}
                      style={{
                        backgroundColor: "var(--hrb-bg-surface)",
                        borderColor: "var(--hrb-border)",
                      }}
                      className="rounded-[2px] border p-2.5"
                    >
                      <div className="hrb-mono flex items-center justify-between text-[9.5px] font-semibold text-[var(--hrb-ochre-text)]">
                        <span className="flex items-center gap-1">
                          <HrbIcon icon={Feather} size="xs" />
                          {note.stamp}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--hrb-ink)]">{note.text}</p>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 flex justify-end">
                <HrbAccessionStamp code="EXAMINED" serial={current.accession} tone="woad" />
              </div>
            </HrbFolioFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
