import { Bookmark, Check, Compass, Layers, RotateCcw, Ruler, Scissors, Search } from "lucide-react";
import * as React from "react";
import {
  OrigamiButton,
  OrigamiCraneMark,
  OrigamiCreaseDiagram,
  OrigamiCreaseDivider,
  OrigamiFoldCard,
  OrigamiFoldTabs,
  OrigamiIcon,
  OrigamiInput,
  OrigamiStampBadge,
  OrigamiToggle,
  type OrigamiLocale,
  type OrigamiModelId,
} from "../primitives";

type Discipline = "all" | "tessellation" | "architectural" | "botanical";

interface StudioModel {
  id: string;
  code: string;
  diagram: OrigamiModelId;
  discipline: Exclude<Discipline, "all">;
  name: { zh: string; en: string };
  gsm: "160gsm" | "240gsm" | "320gsm";
  creases: number;
  angleSpec: string;
  steps: { zh: string[]; en: string[] };
}

const STUDIO_MODELS: StudioModel[] = [
  {
    id: "m-miura",
    code: "ORU-102",
    diagram: "miura",
    discipline: "tessellation",
    name: { zh: "三浦折叠声学折板", en: "Miura-Ori Acoustic Baffle" },
    gsm: "240gsm",
    creases: 42,
    angleSpec: "72° / 108°",
    steps: {
      zh: [
        "沿纵向等距刻划五条平行基线，确定纸张长纤维方向。",
        "以 72° 倾斜角交错压出之字形山折脊线。",
        "反面以蓝染骨刀压出对应谷折凹线，确保双面张力平衡。",
        "双手捏住对角端面轻缓合拢，使全部菱形面同步塌缩。",
        "复展检验 180° 开合弹性，贴盖工坊耐折合格印。",
      ],
      en: [
        "Score five parallel reference lines aligned with cotton grain direction.",
        "Crease staggered 72-degree zig-zag mountain ridges across the sheet.",
        "Flip cardstock and impress matching indigo valley creases cleanly.",
        "Pinch opposite corners to collapse every parallelogram facet in unison.",
        "Expand and verify 180-degree hinge resilience before stamping.",
      ],
    },
  },
  {
    id: "m-pavilion",
    code: "ORU-108",
    diagram: "pavilion",
    discipline: "architectural",
    name: { zh: "单张折面展亭顶棚", en: "Single-Sheet Pavilion Canopy" },
    gsm: "320gsm",
    creases: 28,
    angleSpec: "45° / 135°",
    steps: {
      zh: [
        "用 320gsm 博物馆卡纸裁出 240mm 精确正方毛坯。",
        "自北缘向中心点压出两条 45° 山折主梁。",
        "折出下缘三角裙翼谷折，形成四点稳固落脚。",
        "锁紧中轴三角拱面，检查立面 64mm 净空高度。",
        "置入建筑沙盘底座，记录侧向抗弯公差。",
      ],
      en: [
        "Trim 320gsm museum Bristol into a precise 240mm square blank.",
        "Score twin 45-degree mountain rafters meeting at the upper apex.",
        "Fold lower skirt valley creases to anchor four resting corners.",
        "Lock central triangular vault and verify 64mm interior clearance.",
        "Seat canopy onto model base and log lateral deflection tolerance.",
      ],
    },
  },
  {
    id: "m-tsuru",
    code: "ORU-114",
    diagram: "tsuru",
    discipline: "architectural",
    name: { zh: "千羽折鹤几何浮雕", en: "Tsuru Geometric Relief" },
    gsm: "240gsm",
    creases: 24,
    angleSpec: "22.5° / 45°",
    steps: {
      zh: [
        "压出正方米字预折线：对角为山折，中轴为谷折。",
        "收合为经典双正方基础型（Preliminary Base）。",
        "沿 22.5° 角向内做花瓣沉折，拉出修长颈尾。",
        "展平背脊菱面并微调双翼至 32° 浮雕投影角。",
        "加盖朱印编目章并归档至展墙裱框。",
      ],
      en: [
        "Pre-crease square diagonals as mountains and midlines as valleys.",
        "Collapse sheet cleanly into a balanced Preliminary Square Base.",
        "Execute 22.5-degree petal folds to draw neck and tail spires.",
        "Open dorsal diamond and angle wings to a 32-degree shadow plane.",
        "Stamp catalog seal and mount plate onto exhibition mat.",
      ],
    },
  },
  {
    id: "m-lotus",
    code: "ORU-121",
    diagram: "lotus",
    discipline: "botanical",
    name: { zh: "八瓣星棱透光花盏", en: "Eight-Petal Star Lotus" },
    gsm: "160gsm",
    creases: 36,
    angleSpec: "45° / 90°",
    steps: {
      zh: [
        "选用 160gsm 长纤维和纸，四角向圆心折出内正方。",
        "沿对角山折将四个角瓣向外翻卷形成层次花萼。",
        "在中央九宫区域压出细密谷折，增强中心聚光面。",
        "逐瓣捏塑 45° 棱脊，检查八瓣对称度误差 < 0.8mm。",
        "置入暖光灯座实测纸纤维散射柔和度。",
      ],
      en: [
        "Fold all four corners of 160gsm kozo paper inward to center.",
        "Reverse-fold outer corner petals along diagonal mountain ridges.",
        "Score recessed central valley square to frame inner facets.",
        "Pinch eight radial 45-degree ridges within 0.8mm symmetry tolerance.",
        "Test translucent fiber glow over a warm studio diffuser.",
      ],
    },
  },
];

export default function PaperOrigamiWorkspace({ locale = "zh" }: { locale?: OrigamiLocale }) {
  const isZh = locale === "zh";
  const [discipline, setDiscipline] = React.useState<Discipline>("all");
  const [query, setQuery] = React.useState("");
  const [savedOnly, setSavedOnly] = React.useState(false);
  const [savedIds, setSavedIds] = React.useState<string[]>(["m-miura", "m-tsuru"]);
  const [selectedId, setSelectedId] = React.useState<string>("m-miura");

  const [activeStep, setActiveStep] = React.useState(2);
  const [showMountain, setShowMountain] = React.useState(true);
  const [showValley, setShowValley] = React.useState(true);
  const [showFacets, setShowFacets] = React.useState(true);
  const [stockWeight, setStockWeight] = React.useState<"160gsm" | "240gsm" | "320gsm">("240gsm");

  const filteredModels = STUDIO_MODELS.filter((m) => {
    if (discipline !== "all" && m.discipline !== discipline) return false;
    if (savedOnly && !savedIds.includes(m.id)) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      m.code.toLowerCase().includes(q) ||
      m.name.zh.toLowerCase().includes(q) ||
      m.name.en.toLowerCase().includes(q) ||
      m.gsm.toLowerCase().includes(q)
    );
  });

  const activeModel =
    filteredModels.find((m) => m.id === selectedId) ??
    STUDIO_MODELS.find((m) => m.id === selectedId) ??
    STUDIO_MODELS[0];

  const resetFilters = () => {
    setDiscipline("all");
    setQuery("");
    setSavedOnly(false);
  };

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="org-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Studio Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--org-rule)] pb-5">
          <div className="flex items-center gap-3">
            <OrigamiCraneMark className="h-7 w-7 text-[var(--org-ink)]" />
            <div className="min-w-0">
              <div className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-vermilion-text)]">
                {isZh ? "ORU PAPER LAB · 折痕图工坊" : "ORU PAPER LAB · CREASE-DIAGRAM STUDIO"}
              </div>
              <h1 className="org-display text-xl font-bold text-[var(--org-ink)] sm:text-2xl">
                {isZh ? "几何折痕检视与纸张公差台" : "Geometric Crease & Cardstock Workbench"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OrigamiButton
              size="sm"
              variant={savedOnly ? "indigo" : "paper"}
              onClick={() => setSavedOnly((v) => !v)}
            >
              <OrigamiIcon icon={Bookmark} size="xs" />
              <span>{isZh ? `已收藏 (${savedIds.length})` : `Saved (${savedIds.length})`}</span>
            </OrigamiButton>
            <OrigamiStampBadge tone="sage">
              <OrigamiIcon icon={Check} size="xs" />
              <span>{stockWeight}</span>
            </OrigamiStampBadge>
          </div>
        </header>

        {/* Filter & Search Bar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <OrigamiFoldTabs
            value={discipline}
            onChange={setDiscipline}
            items={[
              { id: "all", label: isZh ? "全部图谱" : "All Plates", count: STUDIO_MODELS.length },
              { id: "tessellation", label: isZh ? "镶嵌折叠" : "Tessellation" },
              { id: "architectural", label: isZh ? "建筑浮雕" : "Architectural" },
              { id: "botanical", label: isZh ? "和纸花盏" : "Botanical" },
            ]}
          />
          <div className="relative w-full min-w-0 md:w-72">
            <OrigamiInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh ? "检索编号或名称（如 ORU-102）..." : "Search plate code or title..."
              }
              aria-label={isZh ? "搜索折纸模型" : "Search origami models"}
            />
          </div>
        </div>

        {/* Main 2-Column Studio Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Model List with Empty-State Recovery */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            {filteredModels.length === 0 ? (
              <OrigamiFoldCard
                elevated
                accent="vermilion"
                innerClassName="p-6 pr-8 text-center space-y-4"
              >
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-[2px] border border-[var(--org-rule-strong)] bg-[var(--org-bg-surface)] text-[var(--org-vermilion-text)]">
                  <OrigamiIcon icon={Search} size="md" />
                </div>
                <div className="space-y-1">
                  <h2 className="org-display text-base font-bold text-[var(--org-ink)]">
                    {isZh ? "未找到匹配的折痕图谱" : "No Matching Crease Plates"}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--org-ink-secondary)]">
                    {isZh
                      ? "当前检索词或收藏筛选条件下没有纸模记录。点击下方按钮立即恢复全部 4 套工坊折痕图。"
                      : "No cardstock models match your current filter or search query. Restore all four studio plates with one click."}
                  </p>
                </div>
                <div className="flex justify-center">
                  <OrigamiButton variant="primary" size="sm" onClick={resetFilters}>
                    <OrigamiIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选条件" : "Reset Studio Filters"}</span>
                  </OrigamiButton>
                </div>
              </OrigamiFoldCard>
            ) : (
              filteredModels.map((model) => {
                const selected = model.id === activeModel.id;
                const bookmarked = savedIds.includes(model.id);
                return (
                  <OrigamiFoldCard
                    key={model.id}
                    foldSize="sm"
                    elevated={selected}
                    accent={selected ? "vermilion" : "none"}
                    innerClassName="p-4 pr-6"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedId(model.id);
                          setStockWeight(model.gsm);
                          setActiveStep(1);
                        }}
                        className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="org-mono text-[10px] font-semibold text-[var(--org-vermilion-text)]">
                            {model.code}
                          </span>
                          <span className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                            {model.gsm}
                          </span>
                        </div>
                        <div className="org-display mt-1 text-sm font-bold text-[var(--org-ink)]">
                          {isZh ? model.name.zh : model.name.en}
                        </div>
                        <div className="org-mono mt-1.5 flex flex-wrap items-center gap-3 text-[10px] text-[var(--org-ink-secondary)]">
                          <span>{`${model.creases} ${isZh ? "道折痕" : "CREASES"}`}</span>
                          <span>{model.angleSpec}</span>
                        </div>
                      </button>

                      <button
                        type="button"
                        aria-label={isZh ? "切换收藏" : "Toggle bookmark"}
                        aria-pressed={bookmarked}
                        onClick={() => toggleSave(model.id)}
                        style={{
                          color: bookmarked ? "var(--org-indigo-text)" : "var(--org-ink-muted)",
                        }}
                        className="org-transition shrink-0 cursor-pointer rounded-[2px] p-1.5 hover:bg-[var(--org-bg-recess)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                      >
                        <OrigamiIcon icon={Bookmark} size="sm" />
                      </button>
                    </div>
                  </OrigamiFoldCard>
                );
              })
            )}
          </div>

          {/* Right Live Crease Inspector Workbench */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <OrigamiFoldCard elevated accent="indigo" innerClassName="p-5 pr-7 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
                    {`${activeModel.code} · ${activeModel.angleSpec}`}
                  </div>
                  <h2 className="org-display mt-0.5 text-lg font-bold text-[var(--org-ink)] sm:text-xl">
                    {isZh ? activeModel.name.zh : activeModel.name.en}
                  </h2>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(["160gsm", "240gsm", "320gsm"] as const).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setStockWeight(w)}
                      style={{
                        backgroundColor:
                          stockWeight === w ? "var(--org-indigo-fill)" : "var(--org-bg-surface)",
                        color:
                          stockWeight === w ? "var(--org-on-indigo)" : "var(--org-ink-secondary)",
                        borderColor: stockWeight === w ? "var(--org-indigo)" : "var(--org-rule)",
                      }}
                      className="org-mono org-transition cursor-pointer rounded-[2px] border px-2 py-1 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <OrigamiCreaseDiagram
                model={activeModel.diagram}
                showMountain={showMountain}
                showValley={showValley}
                showFacets={showFacets}
                activeStep={activeStep}
              />

              {/* Step Guide Card */}
              <div
                style={{
                  backgroundColor: "var(--org-bg-surface)",
                  borderColor: "var(--org-rule)",
                }}
                className="space-y-3 rounded-[2px] border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="org-mono text-[11px] font-semibold text-[var(--org-vermilion-text)]">
                    {isZh ? `步骤 0${activeStep} / 05` : `STEP 0${activeStep} OF 05`}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <OrigamiButton
                      size="sm"
                      variant="paper"
                      disabled={activeStep <= 1}
                      onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                    >
                      {isZh ? "上一步" : "Prev"}
                    </OrigamiButton>
                    <OrigamiButton
                      size="sm"
                      variant="primary"
                      disabled={activeStep >= 5}
                      onClick={() => setActiveStep((s) => Math.min(5, s + 1))}
                    >
                      {isZh ? "下一步" : "Next"}
                    </OrigamiButton>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[var(--org-ink)]">
                  {(isZh ? activeModel.steps.zh : activeModel.steps.en)[activeStep - 1]}
                </p>
              </div>

              <OrigamiCreaseDivider
                kind="valley"
                label={isZh ? "图层与压痕控制" : "LAYER CONTROLS"}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <OrigamiToggle
                  checked={showMountain}
                  onChange={setShowMountain}
                  label={isZh ? "山折脊线" : "Mountain"}
                />
                <OrigamiToggle
                  checked={showValley}
                  onChange={setShowValley}
                  label={isZh ? "谷折凹线" : "Valley"}
                />
                <OrigamiToggle
                  checked={showFacets}
                  onChange={setShowFacets}
                  label={isZh ? "纸面浮雕" : "Relief"}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--org-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <OrigamiIcon icon={Scissors} size="xs" />
                  <span className="org-mono">
                    {isZh
                      ? `推荐刀压：${stockWeight === "320gsm" ? "0.45mm 双压" : "0.25mm 单压"}`
                      : `SCORE DEPTH: ${stockWeight === "320gsm" ? "0.45mm DOUBLE" : "0.25mm SINGLE"}`}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <OrigamiIcon icon={Compass} size="xs" />
                  <OrigamiIcon icon={Ruler} size="xs" />
                  <OrigamiIcon icon={Layers} size="xs" />
                  <span className="org-mono">TOLERANCE ±0.2MM</span>
                </span>
              </div>
            </OrigamiFoldCard>
          </div>
        </div>
      </div>
    </div>
  );
}
