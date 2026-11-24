import {
  Award,
  Bookmark,
  Calendar,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Stamp,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MemBadge,
  MemButton,
  MemCard,
  MemIcon,
  MemShapeStamp,
  MemSquiggleDivider,
  type MemShapeKind,
  type MemTone,
} from "../primitives";

type Locale = "zh" | "en";
type StageKey = "all" | "squiggle" | "terrazzo" | "vinyl";

interface SessionItem {
  id: string;
  stage: Exclude<StageKey, "all">;
  time: string;
  titleZh: string;
  titleEn: string;
  speakerZh: string;
  speakerEn: string;
  stageZh: string;
  stageEn: string;
  tone: MemTone;
}

const SESSIONS: SessionItem[] = [
  {
    id: "s1",
    stage: "squiggle",
    time: "10:30",
    titleZh: "索特萨斯与 1981 米兰色彩宣言",
    titleEn: "Sottsass & The 1981 Milan Color Manifesto",
    speakerZh: "陈岚 · 独立平面策展人",
    speakerEn: "Elena Rossi · Graphic Curator",
    stageZh: "主波浪舞台",
    stageEn: "Main Squiggle",
    tone: "yellow",
  },
  {
    id: "s2",
    stage: "terrazzo",
    time: "12:00",
    titleZh: "纯 CSS 水磨石与斑马纹丝印工坊",
    titleEn: "Pure CSS Terrazzo & Zebra Screen-Print Lab",
    speakerZh: "林墨 · 创意前端艺术家",
    speakerEn: "Marco Vega · Creative Technologist",
    stageZh: "水磨石工坊",
    stageEn: "Terrazzo Lab",
    tone: "teal",
  },
  {
    id: "s3",
    stage: "vinyl",
    time: "14:30",
    titleZh: "80 年代模拟合成器与唱片封套展演",
    titleEn: "1980s Analog Synth & Sleeve Art Showcase",
    speakerZh: "Kiko Tanaka · 声音设计师",
    speakerEn: "Kiko Tanaka · Sound Designer",
    stageZh: "黑胶霓虹廊",
    stageEn: "Vinyl Lounge",
    tone: "coral",
  },
  {
    id: "s4",
    stage: "squiggle",
    time: "16:15",
    titleZh: "80 年代米兰展演海报色彩编排术",
    titleEn: "1980s Milan Exhibition Poster Color Choreography",
    speakerZh: "周屿 · 平面策展人",
    speakerEn: "Samira Patel · Exhibition Curator",
    stageZh: "主波浪舞台",
    stageEn: "Main Squiggle",
    tone: "royal",
  },
];

interface BoothSticker {
  id: string;
  nameZh: string;
  nameEn: string;
  booth: string;
  stamp: MemShapeKind;
  tone: MemTone;
}

const STICKERS: BoothSticker[] = [
  {
    id: "lamp",
    nameZh: "几何波普台灯",
    nameEn: "Totem Lamp",
    booth: "A-04",
    stamp: "arch",
    tone: "yellow",
  },
  {
    id: "zebra",
    nameZh: "斑马纹活字压印",
    nameEn: "Zebra Press",
    booth: "B-11",
    stamp: "zigzag",
    tone: "coral",
  },
  {
    id: "synth",
    nameZh: "复古合成器街机",
    nameEn: "Synth Arcade",
    booth: "C-02",
    stamp: "bowtie",
    tone: "royal",
  },
  {
    id: "clay",
    nameZh: "水磨石彩陶吧",
    nameEn: "Terrazzo Bar",
    booth: "B-08",
    stamp: "confetti",
    tone: "teal",
  },
  {
    id: "zine",
    nameZh: "波普小志摊位",
    nameEn: "Pop Zine Stand",
    booth: "A-15",
    stamp: "squiggle",
    tone: "tangerine",
  },
  {
    id: "burst",
    nameZh: "星爆贴纸扭蛋",
    nameEn: "Burst Capsule",
    booth: "C-09",
    stamp: "burst",
    tone: "berry",
  },
];

const COPY = {
  zh: {
    badge: "创意节日程与集章工坊",
    title: "ZIGZAG '86 · 展程与展位贴纸板",
    subtitle: "按舞台筛选今日活动并加入个人行程，点击右侧 6 个展位收集限量孟菲斯贴纸印章。",
    savedCount: "已加入行程",
    stages: {
      all: "全部舞台",
      squiggle: "主波浪舞台",
      terrazzo: "水磨石工坊",
      vinyl: "黑胶霓虹廊",
    },
    addPass: "加入行程",
    inPass: "已在行程",
    boardTitle: "互动展位贴纸集章板",
    boardHint: "点一点展位卡即可盖章收集",
    stamped: "已集章",
    tapStamp: "轻触盖章",
    vipUnlocked: "恭喜解锁：VIP 波普全图腾集章达人！",
  },
  en: {
    badge: "Festival Schedule & Sticker Board",
    title: "ZIGZAG '86 · Schedule & Booth Passport",
    subtitle:
      "Filter talks by stage to build your pass, and tap the 6 festival booths to stamp collectible Memphis stickers.",
    savedCount: "In My Pass",
    stages: {
      all: "All Stages",
      squiggle: "Main Squiggle",
      terrazzo: "Terrazzo Lab",
      vinyl: "Vinyl Lounge",
    },
    addPass: "Add to Pass",
    inPass: "Saved",
    boardTitle: "Interactive Booth Sticker Board",
    boardHint: "Tap any booth tile to collect its stamp",
    stamped: "Collected",
    tapStamp: "Tap to Stamp",
    vipUnlocked: "Unlocked: VIP Memphis Stamp Collector!",
  },
};

export default function MemphisPopWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [stage, setStage] = React.useState<StageKey>("all");
  const [savedIds, setSavedIds] = React.useState<string[]>(["s1", "s2"]);
  const [collected, setCollected] = React.useState<string[]>(["lamp", "clay", "burst"]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSticker = (id: string) => {
    setCollected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const visibleSessions = SESSIONS.filter((s) => stage === "all" || s.stage === stage);
  const progressPct = Math.round((collected.length / STICKERS.length) * 100);

  return (
    <div className="mem-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Banner */}
        <MemCard tone="paper" ribbon className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <MemBadge tone="teal">
                <MemIcon icon={Calendar} size="xs" />
                {t.badge}
              </MemBadge>
              <h1
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-2xl font-extrabold text-[var(--mem-ink)] sm:text-3xl"
              >
                {t.title}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--mem-ink-secondary)] sm:text-sm">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <MemBadge tone="yellow">
                <MemIcon icon={Bookmark} size="xs" />
                {t.savedCount}: {savedIds.length}
              </MemBadge>
              <MemBadge tone="royal">
                <MemIcon icon={Stamp} size="xs" />
                {collected.length}/{STICKERS.length}
              </MemBadge>
            </div>
          </div>

          <div className="mt-4">
            <MemSquiggleDivider color="var(--mem-yellow)" />
          </div>
        </MemCard>

        {/* Main Workspace Split */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Stage Schedule */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {(["all", "squiggle", "terrazzo", "vinyl"] as StageKey[]).map((key) => (
                <MemButton
                  key={key}
                  size="sm"
                  tone={stage === key ? "yellow" : "paper"}
                  onClick={() => setStage(key)}
                >
                  {t.stages[key]}
                </MemButton>
              ))}
            </div>

            <div className="space-y-3">
              {visibleSessions.map((session) => {
                const isSaved = savedIds.includes(session.id);
                return (
                  <MemCard
                    key={session.id}
                    tone="paper"
                    className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <MemBadge tone={session.tone}>
                          <MemIcon icon={Clock} size="xs" />
                          <span className="font-mono tabular-nums">{session.time}</span>
                        </MemBadge>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--mem-ink-muted)]">
                          <MemIcon icon={MapPin} size="xs" />
                          {isZh ? session.stageZh : session.stageEn}
                        </span>
                      </div>

                      <h2
                        style={{ fontFamily: "var(--mem-font-display)" }}
                        className="text-base font-extrabold text-[var(--mem-ink)]"
                      >
                        {isZh ? session.titleZh : session.titleEn}
                      </h2>
                      <div className="text-xs font-semibold text-[var(--mem-ink-secondary)]">
                        {isZh ? session.speakerZh : session.speakerEn}
                      </div>
                    </div>

                    <MemButton
                      size="sm"
                      tone={isSaved ? "teal" : "paper"}
                      className="shrink-0"
                      onClick={() => toggleSave(session.id)}
                    >
                      <MemIcon icon={isSaved ? Check : Bookmark} size="xs" />
                      {isSaved ? t.inPass : t.addPass}
                    </MemButton>
                  </MemCard>
                );
              })}
            </div>
          </div>

          {/* Right: Interactive Booth Sticker Passport Board */}
          <div className="min-w-0 lg:col-span-5">
            <MemCard tone="soft-yellow" className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h2
                    style={{ fontFamily: "var(--mem-font-display)" }}
                    className="text-lg font-extrabold text-[var(--mem-ink)]"
                  >
                    {t.boardTitle}
                  </h2>
                  <p className="text-xs font-semibold text-[var(--mem-ink-secondary)]">
                    {t.boardHint}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-sm font-extrabold text-[var(--mem-ink)] tabular-nums">
                  {progressPct}%
                </span>
              </div>

              {/* Bold Ink Progress Track */}
              <div className="h-4 w-full overflow-hidden rounded-full border-2 border-[var(--mem-border)] bg-[var(--mem-surface)] p-0.5">
                <div
                  style={{
                    width: `${progressPct}%`,
                    backgroundColor: "var(--mem-teal)",
                    transition: "width 340ms var(--mem-ease-pop)",
                  }}
                  className="h-full rounded-full"
                />
              </div>

              {/* 6 Collectible Booth Stamp Tiles */}
              <div className="grid grid-cols-2 gap-3">
                {STICKERS.map((sticker) => {
                  const hasStamp = collected.includes(sticker.id);
                  return (
                    <button
                      key={sticker.id}
                      type="button"
                      onClick={() => toggleSticker(sticker.id)}
                      style={{
                        backgroundColor: hasStamp ? "var(--mem-surface)" : "var(--mem-surface-alt)",
                        borderColor: "var(--mem-border)",
                        boxShadow: hasStamp
                          ? "4px 4px 0 var(--mem-shadow-ink)"
                          : "2px 2px 0 var(--mem-shadow-ink)",
                      }}
                      className="mem-pop-btn flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-xl border-2 p-3 text-center"
                    >
                      <div className={hasStamp ? "mem-pop-in" : "opacity-45 grayscale"}>
                        <MemShapeStamp kind={sticker.stamp} className="h-12 w-12 shrink-0" />
                      </div>
                      <div className="min-w-0 w-full">
                        <div className="truncate text-xs font-extrabold text-[var(--mem-ink)]">
                          {isZh ? sticker.nameZh : sticker.nameEn}
                        </div>
                        <div className="mt-1 flex items-center justify-center gap-1.5">
                          <span className="font-mono text-[10px] font-bold text-[var(--mem-ink-muted)]">
                            {sticker.booth}
                          </span>
                          <MemBadge
                            tone={hasStamp ? sticker.tone : "paper"}
                            className="px-2 py-0 text-[10px]"
                          >
                            {hasStamp ? t.stamped : t.tapStamp}
                          </MemBadge>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {collected.length === STICKERS.length ? (
                <div
                  style={{
                    backgroundColor: "var(--mem-royal-fill)",
                    color: "var(--mem-on-royal)",
                    borderColor: "var(--mem-border)",
                  }}
                  className="mem-pop-in flex items-center justify-center gap-2 rounded-xl border-2 px-3 py-2.5 text-xs font-extrabold"
                >
                  <MemIcon icon={Award} size="sm" />
                  <span>{t.vipUnlocked}</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--mem-ink-secondary)]">
                  <MemIcon icon={Sparkles} size="xs" />
                  <span>
                    {isZh
                      ? `再收集 ${STICKERS.length - collected.length} 枚解锁 VIP 徽章`
                      : `Collect ${STICKERS.length - collected.length} more for VIP badge`}
                  </span>
                  <MemIcon icon={Zap} size="xs" />
                </div>
              )}
            </MemCard>
          </div>
        </div>
      </div>
    </div>
  );
}
