import * as React from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Layers,
  Ruler,
  Scissors,
  Sparkles,
  Stamp,
} from "lucide-react";
import {
  OrigamiButton,
  OrigamiCraneMark,
  OrigamiCreaseDiagram,
  OrigamiCreaseDivider,
  OrigamiFoldCard,
  OrigamiIcon,
  OrigamiStampBadge,
  type OrigamiLocale,
  type OrigamiModelId,
} from "../primitives";

interface ReliefStudy {
  id: OrigamiModelId;
  code: string;
  title: { zh: string; en: string };
  gsm: string;
  ratio: string;
  folds: { mountain: number; valley: number };
  summary: { zh: string; en: string };
}

const RELIEF_STUDIES: ReliefStudy[] = [
  {
    id: "tsuru",
    code: "ORU-01",
    title: { zh: "千羽纸鹤浮雕", en: "Tsuru Crane Relief" },
    gsm: "240gsm Cotton",
    ratio: "1:1 · 210mm",
    folds: { mountain: 14, valley: 10 },
    summary: {
      zh: "以经典正方对角山折建立中央棱脊，展开双翼呈 32° 建筑浮雕倾角。",
      en: "Diagonal mountain ridges anchor the central spine while wings unfold at a 32-degree relief angle.",
    },
  },
  {
    id: "miura",
    code: "ORU-02",
    title: { zh: "三浦折叠吸音矩阵", en: "Miura-Ori Acoustic Grid" },
    gsm: "280gsm Sumi Kraft",
    ratio: "3:2 · 300mm",
    folds: { mountain: 22, valley: 20 },
    summary: {
      zh: "单自由度刚性折展阵列，一次牵拉即可同时平展所有平行四边形折面。",
      en: "Single-degree-of-freedom rigid tessellation expanding every parallelogram facet in one pull.",
    },
  },
  {
    id: "pavilion",
    code: "ORU-03",
    title: { zh: "折面亭阁屋顶模型", en: "Faceted Pavilion Roof" },
    gsm: "320gsm Bristol",
    ratio: "1:1 · 240mm",
    folds: { mountain: 16, valley: 12 },
    summary: {
      zh: "零胶水自承重建筑纸模，借双向谷折肋条将顶面荷载导流至四角支点。",
      en: "Glue-free self-supporting maquette channeling roof loads along crossed valley ribs to four corners.",
    },
  },
  {
    id: "lotus",
    code: "ORU-04",
    title: { zh: "八瓣星棱纸灯罩", en: "Star Lotus Lantern" },
    gsm: "160gsm Kozo Washi",
    ratio: "1:1 · 180mm",
    folds: { mountain: 18, valley: 18 },
    summary: {
      zh: "长纤维楮皮手工纸反复折压仍不断裂，透光时清晰显露八重几何菱面。",
      en: "Long-fiber mulberry kozo resists repeated scoring and diffuses warm light across eight star facets.",
    },
  },
];

export default function PaperOrigamiLanding({ locale = "zh" }: { locale?: OrigamiLocale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<OrigamiModelId>("tsuru");
  const [heroStep, setHeroStep] = React.useState(3);
  const activeStudy = RELIEF_STUDIES.find((s) => s.id === selectedId) ?? RELIEF_STUDIES[0];

  const PILLARS = [
    {
      icon: Scissors,
      code: "01 · DOG-EAR",
      title: isZh ? "纯 CSS 折角与纸面投影" : "Pure-CSS Dog-Ear Relief",
      desc: isZh
        ? "通过 clip-path 斜切角与三角反面折页高光还原 240gsm 棉卡纸厚度，零位图即可构建层叠空间。"
        : "Clip-path corner bevels and turned-back underside triangles reproduce 240gsm cardstock depth with zero raster assets.",
    },
    {
      icon: Compass,
      code: "02 · YOSHIZAWA",
      title: isZh ? "山折朱印 × 谷折蓝染" : "Vermilion Mountain × Indigo Valley",
      desc: isZh
        ? "严格区分山折点划线（#cc3d2e）与谷折虚线（#24477a），让每条分割线都承载折纸工艺语义。"
        : "Distinct vermilion dash-dot mountain folds and indigo dashed valley creases turn every divider into real folding grammar.",
    },
    {
      icon: Layers,
      code: "03 · DUAL STOCK",
      title: isZh ? "白垩棉卡纸与墨染牛皮纸" : "Chalk Cotton & Sumi Kraft",
      desc: isZh
        ? "浅色呈现日光下柔和白垩棉纸，深色切入靛蓝墨染牛皮纸，双模式均满足 WCAG AA 高对比度。"
        : "Light mode celebrates sun-lit chalk cotton while dark mode shifts to deep indigo sumi kraft at verified WCAG AA contrast.",
    },
  ];

  return (
    <div className="org-root min-h-full w-full overflow-x-hidden">
      {/* Top Atelier Navigation Bar */}
      <header
        style={{
          borderColor: "var(--org-rule)",
          backgroundColor: "var(--org-bg)",
        }}
        className="border-b px-4 py-4 sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <OrigamiCraneMark className="h-7 w-7 text-[var(--org-ink)]" />
            <div className="min-w-0">
              <div className="org-display text-base font-bold tracking-tight text-[var(--org-ink)]">
                {isZh ? "折纸造物局" : "Oru Paper Lab"}
              </div>
              <div className="org-mono text-[10px] tracking-[0.14em] uppercase text-[var(--org-ink-muted)]">
                {isZh ? "京都 · 建筑纸模与折痕研究所" : "KYOTO · ARCHITECTURAL PAPER CRAFT"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OrigamiStampBadge tone="neutral">240GSM COTTON</OrigamiStampBadge>
            <OrigamiStampBadge tone="vermilion">
              {isZh ? "秋季特展 · NO.085" : "EDITION · NO.085"}
            </OrigamiStampBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Hero Folded Sheet Section */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <OrigamiFoldCard
            elevated
            accent="vermilion"
            className="lg:col-span-7"
            innerClassName="p-6 pr-8 sm:p-8 sm:pr-10 space-y-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              <OrigamiStampBadge tone="vermilion">
                <OrigamiIcon icon={Stamp} size="xs" />
                <span>{isZh ? "折纸层叠美学" : "PAPER ORIGAMI MOVEMENT"}</span>
              </OrigamiStampBadge>
              <OrigamiStampBadge tone="indigo">
                {isZh ? "零胶水结构" : "GLUE-FREE RELIEF"}
              </OrigamiStampBadge>
            </div>

            <div className="space-y-3">
              <h1 className="org-display text-3xl leading-tight font-bold text-[var(--org-ink)] sm:text-4xl">
                {isZh
                  ? "以一道精准折痕，将平面棉卡纸塑为建筑浮雕。"
                  : "One decisive crease turns flat cotton cardstock into architectural relief."}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-[var(--org-ink-secondary)] sm:text-base">
                {isZh
                  ? "折纸造物局（Oru Paper Lab）致力于将传统和纸折艺、吉泽章折痕图谱与现代建筑表皮模型融于同一套触感界面：每一张折角纸卡都保有真实的压痕、阴影与留白秩序。"
                  : "Oru Paper Lab brings traditional Japanese origami craft, Yoshizawa crease geometry, and architectural relief maquettes into tactile surfaces with honest shadows and folded paper edges."}
              </p>
            </div>

            <OrigamiCreaseDivider
              kind="valley"
              label={isZh ? "选择下方模型预览折痕图" : "SELECT MODEL BELOW"}
            />

            {/* Model Switcher Strip */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {RELIEF_STUDIES.map((study) => {
                const active = study.id === activeStudy.id;
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(study.id);
                      setHeroStep(3);
                    }}
                    style={{
                      backgroundColor: active
                        ? "var(--org-vermilion-soft)"
                        : "var(--org-bg-surface)",
                      borderColor: active ? "var(--org-vermilion)" : "var(--org-rule)",
                      color: active ? "var(--org-vermilion-text)" : "var(--org-ink)",
                    }}
                    className="org-transition cursor-pointer rounded-[2px] border px-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--org-vermilion)]"
                  >
                    <div className="org-mono text-[10px] font-semibold opacity-80">
                      {study.code}
                    </div>
                    <div className="mt-0.5 truncate text-xs font-semibold">
                      {isZh ? study.title.zh : study.title.en}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <OrigamiButton
                variant="primary"
                onClick={() => setHeroStep((s) => (s >= 5 ? 1 : s + 1))}
              >
                <OrigamiIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh ? `推进折纸步骤 (0${heroStep}/05)` : `Advance Fold Step (0${heroStep}/05)`}
                </span>
              </OrigamiButton>
              <OrigamiButton
                variant="paper"
                onClick={() => {
                  const idx = RELIEF_STUDIES.findIndex((s) => s.id === activeStudy.id);
                  const next = RELIEF_STUDIES[(idx + 1) % RELIEF_STUDIES.length];
                  setSelectedId(next.id);
                  setHeroStep(2);
                }}
              >
                <span>{isZh ? "切换下一套折痕图" : "Next Crease Plate"}</span>
                <OrigamiIcon icon={ArrowRight} size="xs" />
              </OrigamiButton>
            </div>
          </OrigamiFoldCard>

          {/* Right Live Geometric Relief Plate */}
          <OrigamiFoldCard
            elevated
            accent="indigo"
            className="lg:col-span-5"
            innerClassName="p-5 pr-7 space-y-4 org-unfold-reveal"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="org-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
                  {`${activeStudy.code} · ${activeStudy.ratio}`}
                </div>
                <h2 className="org-display mt-0.5 text-lg font-bold text-[var(--org-ink)]">
                  {isZh ? activeStudy.title.zh : activeStudy.title.en}
                </h2>
              </div>
              <OrigamiStampBadge tone="neutral">{activeStudy.gsm}</OrigamiStampBadge>
            </div>

            <OrigamiCreaseDiagram
              model={activeStudy.id}
              activeStep={heroStep}
              showMountain
              showValley
              showFacets
            />

            <p className="text-xs leading-relaxed text-[var(--org-ink-secondary)]">
              {isZh ? activeStudy.summary.zh : activeStudy.summary.en}
            </p>

            <div
              style={{ borderColor: "var(--org-rule)" }}
              className="grid grid-cols-3 gap-2 border-t pt-3 text-center"
            >
              <div className="min-w-0">
                <div className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                  {isZh ? "山折数" : "MOUNTAIN"}
                </div>
                <div className="org-mono mt-0.5 text-sm font-bold text-[var(--org-vermilion-text)]">
                  {activeStudy.folds.mountain}
                </div>
              </div>
              <div className="min-w-0">
                <div className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                  {isZh ? "谷折数" : "VALLEY"}
                </div>
                <div className="org-mono mt-0.5 text-sm font-bold text-[var(--org-indigo-text)]">
                  {activeStudy.folds.valley}
                </div>
              </div>
              <div className="min-w-0">
                <div className="org-mono text-[10px] text-[var(--org-ink-muted)]">
                  {isZh ? "当前工序" : "STAGE"}
                </div>
                <div className="org-mono mt-0.5 text-sm font-bold text-[var(--org-ink)]">
                  {`0${heroStep}/05`}
                </div>
              </div>
            </div>
          </OrigamiFoldCard>
        </section>

        {/* Three Craft Pillars */}
        <section className="space-y-5">
          <OrigamiCreaseDivider
            kind="mountain"
            label={isZh ? "纸艺构造三原则" : "THREE CRAFT PILLARS"}
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <OrigamiFoldCard key={pillar.code} foldSize="md" innerClassName="p-5 pr-7 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="org-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--org-vermilion-text)]">
                    {pillar.code}
                  </span>
                  <OrigamiIcon
                    icon={pillar.icon}
                    size="md"
                    className="text-[var(--org-indigo-text)]"
                  />
                </div>
                <h3 className="org-display text-base font-bold text-[var(--org-ink)]">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--org-ink-secondary)]">
                  {pillar.desc}
                </p>
              </OrigamiFoldCard>
            ))}
          </div>
        </section>

        {/* Studio Relief Series Archive */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="org-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--org-indigo-text)]">
                {isZh ? "工坊典藏纸模档案" : "STUDIO RELIEF SERIES ARCHIVE"}
              </div>
              <h2 className="org-display mt-0.5 text-xl font-bold text-[var(--org-ink)] sm:text-2xl">
                {isZh ? "可裁剪复现的实体折纸出版物" : "Reproducible Cut-Cardstock Editions"}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs text-[var(--org-ink-muted)]">
              <OrigamiIcon icon={Ruler} size="xs" />
              <span className="org-mono">
                {isZh ? "全系 1:1 实尺折痕线" : "FULL-SCALE 1:1 CREASES"}
              </span>
            </div>
          </div>

          <OrigamiFoldCard elevated innerClassName="p-0 overflow-hidden">
            <div className="divide-y divide-[var(--org-rule-faint)]">
              {RELIEF_STUDIES.map((study) => (
                <div
                  key={study.id}
                  className="grid grid-cols-1 gap-3 px-5 py-4 sm:grid-cols-12 sm:items-center"
                >
                  <div className="min-w-0 sm:col-span-5">
                    <div className="flex items-center gap-2">
                      <span className="org-mono text-xs font-semibold text-[var(--org-vermilion-text)]">
                        {study.code}
                      </span>
                      <span className="text-sm font-semibold text-[var(--org-ink)]">
                        {isZh ? study.title.zh : study.title.en}
                      </span>
                    </div>
                  </div>
                  <div className="org-mono text-xs text-[var(--org-ink-secondary)] sm:col-span-3">
                    {study.gsm}
                  </div>
                  <div className="org-mono text-xs text-[var(--org-ink-muted)] sm:col-span-2">
                    {study.ratio}
                  </div>
                  <div className="flex sm:col-span-2 sm:justify-end">
                    <OrigamiButton
                      size="sm"
                      variant={selectedId === study.id ? "indigo" : "paper"}
                      onClick={() => {
                        setSelectedId(study.id);
                        setHeroStep(1);
                      }}
                    >
                      <OrigamiIcon icon={BookOpen} size="xs" />
                      <span>{isZh ? "载入图谱" : "Inspect"}</span>
                    </OrigamiButton>
                  </div>
                </div>
              ))}
            </div>
          </OrigamiFoldCard>
        </section>
      </main>
    </div>
  );
}
