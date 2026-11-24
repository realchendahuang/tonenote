import {
  AlertCircle,
  Check,
  ClipboardCheck,
  Layers,
  PenTool,
  RotateCcw,
  Search,
  Stamp,
  Type,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MngBadge,
  MngButton,
  MngIcon,
  MngInput,
  MngPanel,
  MngPanelArt,
  MngRibbon,
  MngSpeechBubble,
  MngStarburst,
  MngTabs,
  MngToggle,
  type MangaLocale,
  type MngArtScene,
} from "../primitives";

type StageFilter = "all" | "roughs" | "inking" | "screentone" | "lettering";

interface StoryboardSheet {
  id: string;
  pageCode: string;
  chapter: string;
  stage: Exclude<StageFilter, "all">;
  scene: MngArtScene;
  author: { zh: string; en: string };
  title: { zh: string; en: string };
  lpiSpec: string;
  deadline: string;
  editorMemo: { zh: string; en: string };
  sfx: { zh: string; en: string };
}

const INITIAL_SHEETS: StoryboardSheet[] = [
  {
    id: "pg-01",
    pageCode: "P.01–02",
    chapter: "CH. 014",
    stage: "roughs",
    scene: "subway-rush",
    author: { zh: "莲晴人", en: "Haruto Ren" },
    title: { zh: "末班快车进站分镜草稿", en: "Last Express Entry Roughs" },
    lpiSpec: "BLUE PENCIL · 4 KOMA",
    deadline: "TODAY 21:00",
    editorMemo: {
      zh: "蓝线草稿透视极具张力，建议左下格适当放大站台黄线以引导视线。",
      en: "Strong blue-pencil perspective; widen the yellow safety line in Koma 3 to guide eye-flow.",
    },
    sfx: { zh: "轰隆!!", en: "RUMBLE!" },
  },
  {
    id: "pg-02",
    pageCode: "P.07",
    chapter: "CH. 014",
    stage: "inking",
    scene: "shibuya-dash",
    author: { zh: "莲晴人", en: "Haruto Ren" },
    title: { zh: "雨夜十字口疾走主笔勾线", en: "Scramble Sprint G-Pen Inks" },
    lpiSpec: "2.5PX G-PEN · 600 DPI",
    deadline: "TODAY 23:00",
    editorMemo: {
      zh: "人物轮廓墨线已压实，确认背景广告牌留白区域供贴网助手处理。",
      en: "Character outlines locked in crisp G-pen ink; billboards cleared for halftone assistant.",
    },
    sfx: { zh: "疾走!!", en: "DASH!!" },
  },
  {
    id: "pg-03",
    pageCode: "P.12–13",
    chapter: "CH. 009",
    stage: "screentone",
    scene: "rooftop-duel",
    author: { zh: "水木空", en: "Sora Mizuki" },
    title: { zh: "天台拔刀跨页 60 LPI 贴网", en: "Rooftop Clash 60 LPI Tone" },
    lpiSpec: "60 LPI · 45° + SPEED",
    deadline: "TOMORROW 14:00",
    editorMemo: {
      zh: "铁丝网高光处采用手工刮网处理，需最终核验深色墨页反差是否过暗。",
      en: "Scraped highlight gradients along chain-link fence; verify contrast before plate lock.",
    },
    sfx: { zh: "斩!!", en: "SLASH!!" },
  },
  {
    id: "pg-04",
    pageCode: "P.19",
    chapter: "CH. 022",
    stage: "lettering",
    scene: "midnight-ramen",
    author: { zh: "森健司", en: "Kenji Mori" },
    title: { zh: "深夜拉面馆对话气泡嵌字", en: "Midnight Ramen Bubble Lettering" },
    lpiSpec: "RTL VERTICAL · 10.5PT",
    deadline: "READY FOR PRESS",
    editorMemo: {
      zh: "全部对白已居中对齐气泡安全框，拟声词边缘加描 2px 白色轮廓线。",
      en: "All dialogue centered cleanly inside bubble safe zones with 2px white SFX knockout.",
    },
    sfx: { zh: "滋啦!!", en: "SIZZLE!" },
  },
  {
    id: "pg-05",
    pageCode: "P.24",
    chapter: "CH. 005",
    stage: "screentone",
    scene: "mecha-hangar",
    author: { zh: "高桥雪", en: "Yuki Takahashi" },
    title: { zh: "机库装甲阴影渐层贴网", en: "Mecha Armor Gradient Screening" },
    lpiSpec: "55 LPI DENSE · BLEED 3MM",
    deadline: "FRI 18:00",
    editorMemo: {
      zh: "肩甲反光面叠加双层重网点，避免印刷产生龟纹（moiré）现象。",
      en: "Dual-angle tone screening on shoulder plates calibrated to avoid print moire.",
    },
    sfx: { zh: "启动!!", en: "CLANK!!" },
  },
  {
    id: "pg-06",
    pageCode: "P.31",
    chapter: "CH. 009",
    stage: "lettering",
    scene: "shrine-rain",
    author: { zh: "水木空", en: "Sora Mizuki" },
    title: { zh: "暴雨鸟居尾声旁白嵌字", en: "Shrine Rain Epilogue Lettering" },
    lpiSpec: "NARRATION BOX · 3MM SAFE",
    deadline: "READY FOR PRESS",
    editorMemo: {
      zh: "雨线穿过旁白方框处已做清晰留白，准备盖章进入校样输出。",
      en: "Rain strokes cleanly masked behind narration box; ready for final editorial stamp.",
    },
    sfx: { zh: "哗啦...", en: "POUR..." },
  },
];

export default function MangaPopWorkspace({ locale = "zh" }: { locale?: MangaLocale }) {
  const isZh = locale === "zh";

  const [stageFilter, setStageFilter] = React.useState<StageFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("pg-03");
  const [approvedIds, setApprovedIds] = React.useState<string[]>(["pg-04"]);
  const [revisionIds, setRevisionIds] = React.useState<string[]>([]);
  const [bleedCheck, setBleedCheck] = React.useState(true);
  const [toneCheck, setToneCheck] = React.useState(true);
  const [customNotes, setCustomNotes] = React.useState<Record<string, string>>({});
  const [noteDraft, setNoteDraft] = React.useState("");

  const stageLabel = (stage: Exclude<StageFilter, "all">) => {
    const map: Record<Exclude<StageFilter, "all">, { zh: string; en: string }> = {
      roughs: { zh: "草稿分镜", en: "Roughs" },
      inking: { zh: "主笔勾线", en: "Inking" },
      screentone: { zh: "网点贴纸", en: "Screentone" },
      lettering: { zh: "嵌字校对", en: "Lettering" },
    };
    return isZh ? map[stage].zh : map[stage].en;
  };

  const stageTone = (stage: Exclude<StageFilter, "all">) => {
    if (stage === "roughs") return "cyan" as const;
    if (stage === "inking") return "ink" as const;
    if (stage === "screentone") return "yellow" as const;
    return "vermilion" as const;
  };

  const filteredSheets = INITIAL_SHEETS.filter((sheet) => {
    if (stageFilter !== "all" && sheet.stage !== stageFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      sheet.pageCode.toLowerCase().includes(q) ||
      sheet.chapter.toLowerCase().includes(q) ||
      sheet.title.zh.toLowerCase().includes(q) ||
      sheet.title.en.toLowerCase().includes(q) ||
      sheet.author.zh.toLowerCase().includes(q) ||
      sheet.author.en.toLowerCase().includes(q)
    );
  });

  const activeSheet =
    INITIAL_SHEETS.find((s) => s.id === selectedId) ?? filteredSheets[0] ?? INITIAL_SHEETS[0];

  const isApproved = approvedIds.includes(activeSheet.id);
  const needsRevision = revisionIds.includes(activeSheet.id);

  const stampApprove = (id: string) => {
    setRevisionIds((prev) => prev.filter((item) => item !== id));
    setApprovedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const flagRevision = (id: string) => {
    setApprovedIds((prev) => prev.filter((item) => item !== id));
    setRevisionIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const resetFilters = () => {
    setStageFilter("all");
    setQuery("");
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    setCustomNotes((prev) => ({ ...prev, [activeSheet.id]: trimmed }));
    setNoteDraft("");
  };

  return (
    <div className="mng-root mng-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Production Desk Header */}
        <header className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 pl-1">
              <MngRibbon tone="yellow">
                <MngIcon icon={ClipboardCheck} size="xs" />
                <span>{isZh ? "分镜社编辑部 · 审校台" : "KOMA PRESS · PRODUCTION DESK"}</span>
              </MngRibbon>
              <MngBadge tone="vermilion">
                <MngIcon icon={Stamp} size="xs" />
                <span>
                  {isZh
                    ? `已盖校对章：${approvedIds.length} / ${INITIAL_SHEETS.length}`
                    : `PRESS APPROVED: ${approvedIds.length} / ${INITIAL_SHEETS.length}`}
                </span>
              </MngBadge>
            </div>
            <MngBadge tone="ink">
              <span>ISSUE #060 · 600 DPI</span>
            </MngBadge>
          </div>

          <h1 className="mng-display text-2xl font-black text-[var(--mng-ink)] sm:text-4xl">
            {isZh ? "分镜原稿流水线与出版盖章审核" : "Storyboard Pipeline & Print Approval Desk"}
          </h1>

          {/* Stage Filters + Live Search Bar */}
          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-8">
              <MngTabs
                value={stageFilter}
                onChange={setStageFilter}
                options={[
                  { value: "all", count: INITIAL_SHEETS.length, label: isZh ? "全部原稿" : "All" },
                  {
                    value: "roughs",
                    count: INITIAL_SHEETS.filter((s) => s.stage === "roughs").length,
                    label: isZh ? "草稿分镜" : "Roughs",
                  },
                  {
                    value: "inking",
                    count: INITIAL_SHEETS.filter((s) => s.stage === "inking").length,
                    label: isZh ? "主笔勾线" : "Inking",
                  },
                  {
                    value: "screentone",
                    count: INITIAL_SHEETS.filter((s) => s.stage === "screentone").length,
                    label: isZh ? "网点贴纸" : "Screentone",
                  },
                  {
                    value: "lettering",
                    count: INITIAL_SHEETS.filter((s) => s.stage === "lettering").length,
                    label: isZh ? "嵌字校对" : "Lettering",
                  },
                ]}
              />
            </div>

            <div className="relative min-w-0 lg:col-span-4">
              <MngInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "检索章节、页码或漫画家" : "Search chapter, page, or mangaka"}
                placeholder={
                  isZh
                    ? "检索话数 / 作者 / 原稿名（试搜不存在词看空态）..."
                    : "Search chapter, page, creator..."
                }
              />
            </div>
          </div>
        </header>

        {/* Main 12-Col Desk: Left Manuscript Queue (7) + Right Editorial Proof Inspector (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Manuscript Sheet Queue */}
          <section className="min-w-0 lg:col-span-7">
            {filteredSheets.length === 0 ? (
              <MngPanel shadow="pop" halftone="corner" className="p-8 text-center">
                <div className="mx-auto mb-3 flex justify-center">
                  <MngStarburst tone="yellow" size="md">
                    {isZh ? "空页!" : "EMPTY!"}
                  </MngStarburst>
                </div>
                <h2 className="mng-display text-xl font-black text-[var(--mng-ink)]">
                  {isZh
                    ? "当前筛选或关键词下暂无匹配原稿"
                    : "No Storyboard Sheets Match This Filter"}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[var(--mng-ink-secondary)]">
                  {isZh
                    ? `未找到与「${query || stageFilter}」相关的分镜页。可一键清空筛选与搜索词，立即恢复第 60 期全部 6 组原稿。`
                    : `No pages matched "${query || stageFilter}". Reset all stage filters and search terms to restore all 6 Issue #060 plates.`}
                </p>
                <div className="mt-5 flex justify-center">
                  <MngButton variant="vermilion" onClick={resetFilters}>
                    <MngIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "一键重置筛选与搜索" : "Reset Filters & Search"}</span>
                  </MngButton>
                </div>
              </MngPanel>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filteredSheets.map((sheet) => {
                  const selected = sheet.id === activeSheet.id;
                  const sheetApproved = approvedIds.includes(sheet.id);
                  const sheetRevision = revisionIds.includes(sheet.id);
                  return (
                    <MngPanel
                      key={sheet.id}
                      shadow={selected ? "pop" : "ink"}
                      surface={selected ? "elevated" : "surface"}
                      className="flex flex-col p-4"
                    >
                      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                        <MngBadge tone={stageTone(sheet.stage)}>
                          <MngIcon
                            icon={
                              sheet.stage === "roughs"
                                ? Search
                                : sheet.stage === "inking"
                                  ? PenTool
                                  : sheet.stage === "screentone"
                                    ? Layers
                                    : Type
                            }
                            size="xs"
                          />
                          <span>{stageLabel(sheet.stage)}</span>
                        </MngBadge>
                        <span className="mng-mono text-[10px] font-bold text-[var(--mng-ink-muted)]">
                          {sheet.chapter} · {sheet.pageCode}
                        </span>
                      </div>

                      <MngPanelArt
                        scene={sheet.scene}
                        tone={
                          sheet.stage === "roughs"
                            ? "off"
                            : sheet.stage === "screentone"
                              ? "dense"
                              : "fine"
                        }
                        speedLines={sheet.stage === "screentone" || sheet.stage === "inking"}
                        komaTag={sheet.pageCode}
                        sfx={isZh ? sheet.sfx.zh : sheet.sfx.en}
                        selected={selected}
                        aspect="16/10"
                        onClick={() => setSelectedId(sheet.id)}
                      />

                      <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={() => setSelectedId(sheet.id)}
                            className="mng-display block cursor-pointer text-left text-sm font-black text-[var(--mng-ink)] hover:text-[var(--mng-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
                          >
                            {isZh ? sheet.title.zh : sheet.title.en}
                          </button>
                          <div className="mng-mono mt-1 text-[10px] font-semibold text-[var(--mng-ink-muted)]">
                            {isZh ? sheet.author.zh : sheet.author.en} · {sheet.lpiSpec}
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--mng-rule)] pt-2.5">
                          <span className="mng-mono text-[10px] font-bold text-[var(--mng-ink-secondary)]">
                            {sheet.deadline}
                          </span>
                          {sheetApproved ? (
                            <MngBadge tone="yellow">
                              <MngIcon icon={Check} size="xs" />
                              <span>{isZh ? "已过稿" : "APPROVED"}</span>
                            </MngBadge>
                          ) : sheetRevision ? (
                            <MngBadge tone="vermilion">
                              <MngIcon icon={AlertCircle} size="xs" />
                              <span>{isZh ? "退回微调" : "REVISION"}</span>
                            </MngBadge>
                          ) : (
                            <span className="mng-mono text-[10px] font-bold uppercase text-[var(--mng-vermilion-text)]">
                              {isZh ? "待审校 →" : "REVIEW →"}
                            </span>
                          )}
                        </div>
                      </div>
                    </MngPanel>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right Editorial Proof & Stamp Approval Inspector */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <MngPanel
              komaNumber={`${activeSheet.chapter} · ${activeSheet.pageCode}`}
              shadow="pop"
              halftone="corner"
              className="p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="mng-mono text-xs font-bold uppercase text-[var(--mng-vermilion-text)]">
                  {isZh ? "当前审校原稿" : "ACTIVE PLATE PROOF"}
                </span>
                <MngBadge tone={stageTone(activeSheet.stage)}>
                  <span>{stageLabel(activeSheet.stage)}</span>
                </MngBadge>
              </div>

              <MngPanelArt
                scene={activeSheet.scene}
                tone={toneCheck ? "fine" : "off"}
                speedLines
                komaTag={activeSheet.lpiSpec}
                sfx={isZh ? activeSheet.sfx.zh : activeSheet.sfx.en}
                aspect="16/10"
              />

              <div className="mt-4">
                <h2 className="mng-display text-xl font-black text-[var(--mng-ink)]">
                  {isZh ? activeSheet.title.zh : activeSheet.title.en}
                </h2>
                <div className="mng-mono mt-1 text-xs font-bold text-[var(--mng-ink-muted)]">
                  {isZh
                    ? `作者：${activeSheet.author.zh} · 截稿：${activeSheet.deadline}`
                    : `BY ${activeSheet.author.en.toUpperCase()} · DUE ${activeSheet.deadline}`}
                </div>

                <div className="mt-4">
                  <MngSpeechBubble
                    variant={needsRevision ? "shout" : "speech"}
                    tone={isApproved ? "yellow" : "paper"}
                    speaker={isZh ? "责编校对批注" : "EDITOR PROOF NOTE"}
                  >
                    {customNotes[activeSheet.id] ??
                      (isZh ? activeSheet.editorMemo.zh : activeSheet.editorMemo.en)}
                  </MngSpeechBubble>
                </div>

                {/* Pre-Press Proof Toggles */}
                <div className="mt-4 space-y-2.5 border-t-2 border-[var(--mng-rule)] pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--mng-ink)]">
                        {isZh ? "核验 3mm 出血裁切安全线" : "Verify 3mm Print Bleed Margin"}
                      </div>
                      <div className="text-[11px] text-[var(--mng-ink-muted)]">
                        {isZh
                          ? "确认分镜边框与气泡无裁切风险"
                          : "Confirm panel gutters stay inside trim box"}
                      </div>
                    </div>
                    <MngToggle
                      checked={bleedCheck}
                      onChange={setBleedCheck}
                      ariaLabel={isZh ? "核验出血安全线" : "Verify bleed margin"}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[var(--mng-ink)]">
                        {isZh ? "60 LPI 网点抗龟纹检查" : "60 LPI Screentone Moire Check"}
                      </div>
                      <div className="text-[11px] text-[var(--mng-ink-muted)]">
                        {isZh
                          ? "确保纯黑 K 通道网点角度 45° 清晰"
                          : "Confirm 45-degree black-channel halftone screen"}
                      </div>
                    </div>
                    <MngToggle
                      checked={toneCheck}
                      onChange={setToneCheck}
                      ariaLabel={isZh ? "网点抗龟纹检查" : "Screentone moire check"}
                    />
                  </div>
                </div>

                {/* Stamp Actions */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <MngButton
                    variant={isApproved ? "yellow" : "vermilion"}
                    size="sm"
                    disabled={!bleedCheck || !toneCheck}
                    onClick={() => stampApprove(activeSheet.id)}
                  >
                    <MngIcon icon={isApproved ? Check : Stamp} size="xs" />
                    <span>
                      {isApproved
                        ? isZh
                          ? "已盖校对通过章"
                          : "Stamped Approved"
                        : isZh
                          ? "盖章准予付印"
                          : "Stamp Approved"}
                    </span>
                  </MngButton>
                  <MngButton
                    variant="outline"
                    size="sm"
                    onClick={() => flagRevision(activeSheet.id)}
                  >
                    <MngIcon icon={Zap} size="xs" />
                    <span>{isZh ? "标记退回修改" : "Request Revision"}</span>
                  </MngButton>
                </div>

                {/* Quick Editorial Note Form */}
                <form
                  onSubmit={handleSaveNote}
                  className="mt-5 space-y-2.5 border-t-2 border-[var(--mng-rule)] pt-4"
                >
                  <MngInput
                    label={isZh ? "追加责编修改批注" : "UPDATE EDITORIAL PROOF NOTE"}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "例如：加粗第 2 格速度线，调大拟声词字号..."
                        : "e.g. Boost speed-line weight in Koma 2..."
                    }
                  />
                  <MngButton type="submit" variant="ink" size="sm" className="w-full">
                    <MngIcon icon={PenTool} size="xs" />
                    <span>{isZh ? "更新本页气泡批注" : "Apply Note to Proof"}</span>
                  </MngButton>
                </form>
              </div>
            </MngPanel>
          </aside>
        </div>
      </div>
    </div>
  );
}
