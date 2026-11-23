import * as React from "react";
import { BookOpen, Layers, PenTool, Plus, Sparkles, Stamp } from "lucide-react";
import {
  OrigamiButton,
  OrigamiCraneMark,
  OrigamiCreaseDiagram,
  OrigamiCreaseDivider,
  OrigamiFoldCard,
  OrigamiIcon,
  OrigamiInput,
  OrigamiStampBadge,
  type OrigamiLocale,
  type OrigamiModelId,
} from "../primitives";

interface FoldAnnotation {
  id: string;
  kind: "mountain" | "valley";
  author: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
}

interface NotebookFolio {
  id: string;
  sheetNo: string;
  model: OrigamiModelId;
  stock: string;
  humidity: string;
  hingeCycles: string;
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  body: { zh: string[]; en: string[] };
  annotations: FoldAnnotation[];
}

const INITIAL_FOLIOS: NotebookFolio[] = [
  {
    id: "f1",
    sheetNo: "FOLIO 014",
    model: "miura",
    stock: "240gsm Cotton · Cold Press",
    humidity: "52% RH",
    hingeCycles: "1,240 cycles",
    title: {
      zh: "三浦折叠吸音纸幕：长纤维耐折度实录",
      en: "Miura-Ori Acoustic Screen: Long-Fiber Hinge Log",
    },
    excerpt: {
      zh: "测试冷压棉卡纸在 72° 斜向压痕下的回弹力与 1,200 次开合后的折脊白化情况。",
      en: "Testing cold-press cotton resilience at 72-degree oblique creases across 1,200 expansion cycles.",
    },
    body: {
      zh: [
        "使用圆头牛骨折纸刀沿 72° 基准线轻压两遍后，240gsm 白垩棉卡纸在初次合拢时展现出极为干脆的折脊回弹，棱线边缘无起毛或断裂。",
        "对比靛蓝墨染牛皮纸，棉卡纸在 52% 相对湿度下的铰链阻尼更均匀，连续拉展 600 次后仍保持 96% 初始几何折角。",
      ],
      en: [
        "After two light passes with a rounded bone folder along 72-degree guides, 240gsm chalk cotton snaps cleanly into rigid tessellation with zero edge cracking.",
        "Compared to dyed sumi kraft, cotton cardstock holds uniform hinge torque at 52% relative humidity, retaining 96% of its original facet geometry past 600 cycles.",
      ],
    },
    annotations: [
      {
        id: "a1",
        kind: "mountain",
        author: { zh: "林砚 · 结构师", en: "Lin Yan · Structural" },
        time: "10:18",
        text: {
          zh: "主脊山折线建议先反面轻刻 0.15mm，可消除厚卡纸转角挤皱。",
          en: "Pre-scoring mountain spines 0.15mm on the reverse removes corner bunching.",
        },
      },
      {
        id: "a2",
        kind: "valley",
        author: { zh: "苏岚 · 纸材研发", en: "Su Lan · Paper Craft" },
        time: "11:04",
        text: {
          zh: "谷折交汇点保留 0.8mm 缓冲圆孔，实测寿命提升近一倍。",
          en: "Leaving a 0.8mm relief pinhole at valley vertices nearly doubles hinge life.",
        },
      },
    ],
  },
  {
    id: "f2",
    sheetNo: "FOLIO 019",
    model: "lotus",
    stock: "160gsm Mulberry Kozo",
    humidity: "58% RH",
    hingeCycles: "2,100 cycles",
    title: {
      zh: "湿折法（Wet-Folding）在八瓣星棱灯罩中的应用",
      en: "Wet-Folding Control on the Eight-Petal Star Lotus",
    },
    excerpt: {
      zh: "以微湿棉布轻拭楮皮和纸表层，定型柔和曲面与锋利几何棱线的平衡点。",
      en: "Dampening mulberry kozo fibers to hold crisp radial ridges alongside subtle curved petals.",
    },
    body: {
      zh: [
        "湿折法的关键在于水分渗透控制在纸重 12% 以内：纸面微凉但无水渍，此时折压八重菱面可在干燥后形成持久雕塑定型。",
        "干燥阶段用三块压重铜尺固定底框 40 分钟，确保星棱对称误差小于 0.5mm。",
      ],
      en: [
        "Keeping surface moisture under 12% by weight lets mulberry fibers bend smoothly and lock into sculptural memory once air-dried.",
        "Weighting the base perimeter with brass bars for 40 minutes holds radial petal symmetry under 0.5mm drift.",
      ],
    },
    annotations: [
      {
        id: "a3",
        kind: "valley",
        author: { zh: "高桥 · 照明模型", en: "Takahashi · Lighting" },
        time: "14:32",
        text: {
          zh: "2700K 暖灯下 160gsm 楮皮透光最均匀，谷折暗影极具呼吸感。",
          en: "Under 2700K warm LEDs, 160gsm kozo creates velvety valley-crease shadow depth.",
        },
      },
    ],
  },
];

export default function PaperOrigamiNotebook({ locale = "zh" }: { locale?: OrigamiLocale }) {
  const isZh = locale === "zh";
  const [folios, setFolios] = React.useState<NotebookFolio[]>(INITIAL_FOLIOS);
  const [activeId, setActiveId] = React.useState<string>("f1");
  const [noteText, setNoteText] = React.useState("");
  const [noteKind, setNoteKind] = React.useState<"mountain" | "valley">("mountain");
  const [noteError, setNoteError] = React.useState<string | undefined>(undefined);

  const activeFolio = folios.find((f) => f.id === activeId) ?? folios[0];

  const handleAddAnnotation = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteText.trim();
    if (trimmed.length < 4) {
      setNoteError(
        isZh
          ? "请输入至少 4 个字符的折痕批注再盖印入账。"
          : "Enter at least 4 characters before stamping a crease note."
      );
      return;
    }
    setNoteError(undefined);
    const entry: FoldAnnotation = {
      id: `note-${Date.now()}`,
      kind: noteKind,
      author: { zh: "当前工坊成员", en: "Studio Member" },
      time: "15:40",
      text: { zh: trimmed, en: trimmed },
    };
    setFolios((prev) =>
      prev.map((f) =>
        f.id === activeFolio.id ? { ...f, annotations: [...f.annotations, entry] } : f
      )
    );
    setNoteText("");
  };

  return (
    <div className="org-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--org-rule)] pb-5">
          <div className="flex items-center gap-3">
            <OrigamiCraneMark className="h-7 w-7 text-[var(--org-ink)]" />
            <div className="min-w-0">
              <div className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
                {isZh ? "ORU PAPER LAB · 层叠纸艺手账" : "ORU PAPER LAB · LAYERED PAPER NOTEBOOK"}
              </div>
              <h1 className="org-display text-xl font-bold text-[var(--org-ink)] sm:text-2xl">
                {isZh ? "手工试纸档案与折痕批注本" : "Bound Cardstock Folio & Crease Journal"}
              </h1>
            </div>
          </div>
          <OrigamiStampBadge tone="vermilion">
            <OrigamiIcon icon={BookOpen} size="xs" />
            <span>{activeFolio.sheetNo}</span>
          </OrigamiStampBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Bound Folio Stack */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <div className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-ink-muted)]">
              {isZh ? "装订活页目录" : "BOUND FOLIO SHEETS"}
            </div>
            {folios.map((folio) => {
              const selected = folio.id === activeFolio.id;
              return (
                <OrigamiFoldCard
                  key={folio.id}
                  foldSize="sm"
                  elevated={selected}
                  accent={selected ? "indigo" : "none"}
                  innerClassName="p-4 pr-6"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(folio.id)}
                    className="w-full min-w-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="org-mono text-[10px] font-semibold text-[var(--org-vermilion-text)]">
                        {folio.sheetNo}
                      </span>
                      <span className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                        {folio.humidity}
                      </span>
                    </div>
                    <h2 className="org-display mt-1 text-sm font-bold text-[var(--org-ink)]">
                      {isZh ? folio.title.zh : folio.title.en}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--org-ink-secondary)]">
                      {isZh ? folio.excerpt.zh : folio.excerpt.en}
                    </p>
                  </button>
                </OrigamiFoldCard>
              );
            })}

            {/* Embedded Tactile Telemetry Sheet */}
            <OrigamiFoldCard foldSize="sm" innerClassName="p-4 pr-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--org-ink)]">
                <OrigamiIcon icon={Layers} size="xs" className="text-[var(--org-indigo-text)]" />
                <span>{isZh ? "当前活页纸材指标" : "ACTIVE SHEET TELEMETRY"}</span>
              </div>
              <dl className="org-mono space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--org-ink-muted)]">{isZh ? "纸张规格" : "STOCK"}</dt>
                  <dd className="text-right font-medium text-[var(--org-ink)]">
                    {activeFolio.stock}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--org-ink-muted)]">{isZh ? "环境湿度" : "HUMIDITY"}</dt>
                  <dd className="font-medium text-[var(--org-indigo-text)]">
                    {activeFolio.humidity}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[var(--org-ink-muted)]">
                    {isZh ? "耐折寿命" : "HINGE LIFE"}
                  </dt>
                  <dd className="font-medium text-[var(--org-vermilion-text)]">
                    {activeFolio.hingeCycles}
                  </dd>
                </div>
              </dl>
            </OrigamiFoldCard>
          </aside>

          {/* Right Layered Paper Article & Live Annotation Desk */}
          <article className="min-w-0 space-y-6 lg:col-span-8">
            <OrigamiFoldCard
              elevated
              accent="vermilion"
              innerClassName="p-6 pr-8 space-y-5 org-unfold-reveal"
            >
              <div className="flex flex-wrap items-center gap-2">
                <OrigamiStampBadge tone="indigo">{activeFolio.sheetNo}</OrigamiStampBadge>
                <OrigamiStampBadge tone="neutral">{activeFolio.stock}</OrigamiStampBadge>
              </div>

              <h2 className="org-display text-2xl font-bold text-[var(--org-ink)]">
                {isZh ? activeFolio.title.zh : activeFolio.title.en}
              </h2>

              <OrigamiCreaseDiagram
                model={activeFolio.model}
                showMountain
                showValley
                showFacets
                activeStep={4}
              />

              <div className="space-y-3 text-sm leading-relaxed text-[var(--org-ink-secondary)]">
                {(isZh ? activeFolio.body.zh : activeFolio.body.en).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <OrigamiCreaseDivider
                kind="mountain"
                label={
                  isZh
                    ? `工坊折痕批注 (${activeFolio.annotations.length})`
                    : `CREASE ANNOTATIONS (${activeFolio.annotations.length})`
                }
              />

              {/* Annotations List */}
              <div className="space-y-3">
                {activeFolio.annotations.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--org-bg-surface)",
                      borderColor: "var(--org-rule)",
                      borderLeftColor:
                        item.kind === "mountain" ? "var(--org-vermilion)" : "var(--org-indigo)",
                    }}
                    className="rounded-[2px] border border-l-[3px] p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <OrigamiStampBadge tone={item.kind === "mountain" ? "vermilion" : "indigo"}>
                          {item.kind === "mountain"
                            ? isZh
                              ? "山折批注"
                              : "MOUNTAIN"
                            : isZh
                              ? "谷折批注"
                              : "VALLEY"}
                        </OrigamiStampBadge>
                        <span className="text-xs font-semibold text-[var(--org-ink)]">
                          {isZh ? item.author.zh : item.author.en}
                        </span>
                      </div>
                      <span className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                        {item.time}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--org-ink-secondary)]">
                      {isZh ? item.text.zh : item.text.en}
                    </p>
                  </div>
                ))}
              </div>

              {/* Add New Fold Annotation Form */}
              <form
                onSubmit={handleAddAnnotation}
                style={{ borderColor: "var(--org-rule)" }}
                className="space-y-3 border-t pt-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--org-ink)]">
                    <OrigamiIcon
                      icon={PenTool}
                      size="xs"
                      className="text-[var(--org-vermilion-text)]"
                    />
                    <span>{isZh ? "追加一条折纸工艺批注" : "Append Crease Journal Note"}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setNoteKind("mountain")}
                      style={{
                        backgroundColor:
                          noteKind === "mountain" ? "var(--org-vermilion-soft)" : "transparent",
                        borderColor:
                          noteKind === "mountain" ? "var(--org-vermilion)" : "var(--org-rule)",
                        color: "var(--org-vermilion-text)",
                      }}
                      className="org-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                    >
                      {isZh ? "山折" : "MOUNTAIN"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setNoteKind("valley")}
                      style={{
                        backgroundColor:
                          noteKind === "valley" ? "var(--org-indigo-soft)" : "transparent",
                        borderColor:
                          noteKind === "valley" ? "var(--org-indigo)" : "var(--org-rule)",
                        color: "var(--org-indigo-text)",
                      }}
                      className="org-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                    >
                      {isZh ? "谷折" : "VALLEY"}
                    </button>
                  </div>
                </div>

                <OrigamiInput
                  value={noteText}
                  onChange={(e) => {
                    setNoteText(e.target.value);
                    if (noteError) setNoteError(undefined);
                  }}
                  error={noteError}
                  placeholder={
                    isZh
                      ? "记录压痕深度、纸张含水率或折角公差..."
                      : "Record scoring depth, paper humidity, or crease angle tolerance..."
                  }
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="org-mono inline-flex items-center gap-1 text-[10px] text-[var(--org-ink-muted)]">
                    <OrigamiIcon icon={Sparkles} size="xs" />
                    <span>
                      {isZh ? "盖印后即时写入当前活页" : "Stamped directly onto active sheet"}
                    </span>
                  </span>
                  <OrigamiButton type="submit" size="sm" variant="primary">
                    <OrigamiIcon icon={Plus} size="xs" />
                    <OrigamiIcon icon={Stamp} size="xs" />
                    <span>{isZh ? "盖印并记录" : "Stamp Note"}</span>
                  </OrigamiButton>
                </div>
              </form>
            </OrigamiFoldCard>
          </article>
        </div>
      </div>
    </div>
  );
}
