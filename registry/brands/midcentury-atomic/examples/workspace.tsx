import { Disc3, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  McaAtomicMotif,
  McaBadge,
  McaButton,
  McaCutoutCard,
  McaIcon,
  McaInput,
  McaStarburstMark,
  McaTabs,
  type McaMotifId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type StudioLine = "all" | "furniture" | "hifi" | "architecture" | "titles";
type HueFilter = "all" | "tangerine" | "turquoise" | "avocado" | "mustard";

interface MidcenturyArtifact {
  id: string;
  year: string;
  line: Exclude<StudioLine, "all">;
  hue: Exclude<HueFilter, "all">;
  motif: McaMotifId;
  material: string;
  edition: string;
  title: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const ARTIFACTS: MidcenturyArtifact[] = [
  {
    id: "SP59-001",
    year: "1957",
    line: "furniture",
    hue: "tangerine",
    motif: "boomerang-lounge",
    material: "TEAK + ENAMEL",
    edition: "NO. 042 / 150",
    title: { zh: "焦橘漆面回旋镖低矮咖啡桌", en: "Burnt Tangerine Boomerang Table" },
    notes: {
      zh: "采用斜锥实心胡桃木桌腿与不对称有机回旋镖桌面，呼应 1957 年加州客厅流动动线。",
      en: "Tapered walnut legs carry an asymmetric burnt-tangerine boomerang top designed for open-plan living rooms.",
    },
  },
  {
    id: "SP59-004",
    year: "1958",
    line: "titles",
    hue: "tangerine",
    motif: "bass-cutout",
    material: "CUT PAPER · 35MM",
    edition: "REEL 01 · MASTER",
    title: { zh: "《正午折影》剪纸电影片头分镜", en: "Midday Mirage Cut-Paper Title Reel" },
    notes: {
      zh: "全片由手工裁切焦橘与牛油果色卡纸逐帧位移合成，展示非对称几何标题节奏。",
      en: "Frame-by-frame cut-paper title cards juxtaposing burnt tangerine and avocado olive blocks with witty sans type.",
    },
  },
  {
    id: "SP59-008",
    year: "1959",
    line: "architecture",
    hue: "turquoise",
    motif: "desert-pavilion",
    material: "STUCCO + GLASS",
    edition: "LOT 14 · PALM SPRINGS",
    title: { zh: "日照峡谷蝴蝶屋顶展亭", en: "Solstice Canyon Butterfly Pavilion" },
    notes: {
      zh: "V 形悬挑屋盖搭配通高推拉玻璃门，室外松石绿泳池与暖白灰泥形成高饱和热带反差。",
      en: "Cantilevered butterfly roofline framing floor-to-ceiling desert sliders overlooking a turquoise courtyard pool.",
    },
  },
  {
    id: "SP59-011",
    year: "1960",
    line: "hifi",
    hue: "mustard",
    motif: "starburst-clock",
    material: "BRASS + WALNUT",
    edition: "STEREO 33⅓ LP",
    title: { zh: "八角星芒立体声黑胶合集封套", en: "Starburst Hi-Fi Stereo Anthology LP" },
    notes: {
      zh: "以黄铜放射线与芥末黄中心圆点构建视觉焦点，背面附有双声道唱机校准图谱。",
      en: "Eight-point mustard and walnut starburst sleeve pressed for West Coast hi-fi jazz listening lounges.",
    },
  },
  {
    id: "SP59-015",
    year: "1961",
    line: "architecture",
    hue: "avocado",
    motif: "breeze-block",
    material: "CAST CONCRETE",
    edition: "MODULE 300MM",
    title: { zh: "菱格镂空花砖遮阳屏风", en: "Diamond Breeze-Block Sun Screen" },
    notes: {
      zh: "300mm 预制混凝土镂空模块过滤沙漠强光，在牛油果绿庭院地砖上投射清晰菱格阴影。",
      en: "Modular 300mm precast concrete screen filtering desert glare into crisp geometric shade across avocado pavers.",
    },
  },
  {
    id: "SP59-019",
    year: "1963",
    line: "hifi",
    hue: "turquoise",
    motif: "atomic-orbit",
    material: "ANODIZED ALUMINUM",
    edition: "PRESSING #88",
    title: { zh: "三轨原子立体声演示唱片", en: "Tri-Orbit Stereo Demonstration Disc" },
    notes: {
      zh: "三组倾斜椭圆轨道叠加松石与焦橘电子球，礼赞 1960 年代初的太空科学乐观精神。",
      en: "Three intersecting atomic ellipses in turquoise, avocado, and tangerine celebrating early 1960s audio engineering.",
    },
  },
];

export default function MidcenturyAtomicWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [line, setLine] = React.useState<StudioLine>("all");
  const [hue, setHue] = React.useState<HueFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(ARTIFACTS[0].id);

  const filtered = ARTIFACTS.filter((item) => {
    if (line !== "all" && item.line !== line) return false;
    if (hue !== "all" && item.hue !== hue) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.id} ${item.title.zh} ${item.title.en} ${item.material} ${item.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeItem = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? ARTIFACTS[0];

  const resetFilters = () => {
    setLine("all");
    setHue("all");
    setQuery("");
  };

  return (
    <div className="mca-root mca-breeze-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-pop)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-2 p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <McaStarburstMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mca-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--mca-turquoise-text)]">
                SOLSTICE PALM STUDIO 59 · {isZh ? "藏品与唱片档案库" : "DESIGN ARCHIVE"}
              </div>
              <h1 className="mca-display text-2xl font-extrabold sm:text-3xl">
                {isZh ? "器物、建筑与黑胶台账" : "MIDCENTURY CATALOG WORKSPACE"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <McaBadge tone="walnut">
              {isZh
                ? `显示 ${filtered.length} / ${ARTIFACTS.length} 件`
                : `${filtered.length} / ${ARTIFACTS.length} ITEMS`}
            </McaBadge>
            <McaButton variant="surface" size="sm" onClick={resetFilters}>
              <McaIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </McaButton>
          </div>
        </header>

        <McaCutoutCard
          code="FILTER · 1959"
          title={isZh ? "产品线与标志色系筛选" : "STUDIO LINE & PALETTE FILTER"}
          shadow={false}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <McaInput
                label={isZh ? "搜索编号、名称或材质" : "SEARCH ID, TITLE OR MATERIAL"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "例如 SP59-008、TEAK 或 星芒..." : "e.g. SP59-008, TEAK, Starburst..."
                }
              />
            </div>
            <div className="min-w-0 space-y-2.5 lg:col-span-7">
              <div className="mca-mono flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                <McaIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "工作室分部" : "STUDIO LINE"}</span>
              </div>
              <McaTabs
                value={line}
                onChange={setLine}
                accent="walnut"
                items={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "furniture", label: isZh ? "家具" : "Furniture" },
                  { value: "hifi", label: isZh ? "黑胶" : "Hi-Fi" },
                  { value: "architecture", label: isZh ? "建筑" : "Arch" },
                  { value: "titles", label: isZh ? "片头" : "Titles" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="mca-mono text-[10px] font-semibold uppercase text-[var(--mca-ink-muted)]">
                  {isZh ? "主打色：" : "PALETTE:"}
                </span>
                {(["all", "tangerine", "turquoise", "avocado", "mustard"] as HueFilter[]).map(
                  (h) => (
                    <McaButton
                      key={h}
                      size="sm"
                      pill
                      variant={hue === h ? (h === "all" ? "walnut" : h) : "surface"}
                      onClick={() => setHue(h)}
                    >
                      {h === "all"
                        ? isZh
                          ? "全部"
                          : "All"
                        : h === "tangerine"
                          ? isZh
                            ? "焦橘"
                            : "Tangerine"
                          : h === "turquoise"
                            ? isZh
                              ? "松石"
                              : "Turquoise"
                            : h === "avocado"
                              ? isZh
                                ? "牛油果"
                                : "Avocado"
                              : isZh
                                ? "芥末黄"
                                : "Mustard"}
                    </McaButton>
                  )
                )}
              </div>
            </div>
          </div>
        </McaCutoutCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <McaCutoutCard
              accent="turquoise"
              code="INDEX · LP59"
              title={isZh ? "1950–60s 馆藏规格表" : "MIDCENTURY SPECIFICATION LEDGER"}
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    borderColor: "var(--mca-border)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="border-2 p-6 text-center"
                >
                  <McaStarburstMark className="mx-auto mb-3 h-10 w-10" />
                  <div className="mca-display flex items-center justify-center gap-2 text-base font-extrabold">
                    <McaIcon icon={Search} size="sm" />
                    <span>
                      {isZh ? "未找到匹配的原子时代藏品" : "NO MATCHING ATOMIC ARTIFACTS"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--mca-ink-secondary)]">
                    {isZh
                      ? "放宽关键词或色系筛选，即可重新浏览棕榈泉工作室全部档案。"
                      : "Clear the active keyword or hue filter to restore the full Solstice Palm 59 archive."}
                  </p>
                  <div className="mt-4">
                    <McaButton variant="turquoise" size="sm" pill onClick={resetFilters}>
                      <McaIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部藏品" : "Restore Full Archive"}</span>
                    </McaButton>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr
                        style={{
                          borderBottomColor: "var(--mca-border)",
                          backgroundColor: "var(--mca-bg-surface)",
                        }}
                        className="mca-mono border-b-2 text-[10px] font-semibold tracking-[0.1em] uppercase text-[var(--mca-ink-muted)]"
                      >
                        <th className="px-3 py-2.5">{isZh ? "编号" : "CODE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "作品名称" : "ARTIFACT"}</th>
                        <th className="px-3 py-2.5">{isZh ? "色系" : "HUE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "材质" : "MATERIAL"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const isSelected = row.id === activeItem.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              borderBottomColor: "var(--mca-border-subtle)",
                              backgroundColor: isSelected
                                ? "var(--mca-turquoise-soft)"
                                : "var(--mca-bg-elevated)",
                            }}
                            className="mca-transition cursor-pointer border-b text-xs hover:bg-[var(--mca-bg-surface)]"
                          >
                            <td className="mca-mono px-3 py-3 font-semibold text-[var(--mca-turquoise-text)]">
                              {row.id}
                            </td>
                            <td className="px-3 py-3 font-bold text-[var(--mca-ink)]">
                              <div>{row.title[locale]}</div>
                              <div className="mca-mono text-[10px] font-normal text-[var(--mca-ink-muted)]">
                                {row.year} · {row.edition}
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <McaBadge tone={row.hue}>{row.hue}</McaBadge>
                            </td>
                            <td className="mca-mono px-3 py-3 text-[11px] font-medium">
                              {row.material}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </McaCutoutCard>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <McaCutoutCard
              accent={activeItem.hue}
              code={activeItem.id}
              title={isZh ? "藏品材质与封套详单" : "ARTIFACT SPEC INSPECTOR"}
            >
              <McaAtomicMotif motif={activeItem.motif} className="h-44 w-full" />
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="mca-display text-lg font-extrabold">{activeItem.title[locale]}</h2>
                  <McaBadge tone={activeItem.hue}>{activeItem.year}</McaBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--mca-ink-secondary)]">
                  {activeItem.notes[locale]}
                </p>
                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="grid grid-cols-2 gap-3 border-2 p-3"
                >
                  <div>
                    <div className="mca-mono text-[10px] font-semibold uppercase text-[var(--mca-ink-muted)]">
                      {isZh ? "工艺材质" : "MATERIAL"}
                    </div>
                    <div className="mca-mono mt-0.5 text-xs font-semibold">
                      {activeItem.material}
                    </div>
                  </div>
                  <div>
                    <div className="mca-mono text-[10px] font-semibold uppercase text-[var(--mca-ink-muted)]">
                      {isZh ? "版次印记" : "EDITION"}
                    </div>
                    <div className="mca-mono mt-0.5 flex items-center gap-1 text-xs font-semibold text-[var(--mca-tangerine-text)]">
                      <McaIcon icon={Disc3} size="xs" />
                      <span>{activeItem.edition}</span>
                    </div>
                  </div>
                </div>
              </div>
            </McaCutoutCard>
          </div>
        </div>
      </div>
    </div>
  );
}
