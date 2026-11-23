import {
  ArrowRight,
  BookOpen,
  Bookmark,
  Check,
  Flame,
  Layers,
  PenTool,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MngBadge,
  MngButton,
  MngIcon,
  MngKomaMark,
  MngPanel,
  MngPanelArt,
  MngRibbon,
  MngSpeechBubble,
  MngStarburst,
  type MangaLocale,
  type MngArtScene,
} from "../primitives";

interface AnthologyChapter {
  id: string;
  chapterCode: string;
  scene: MngArtScene;
  sfx: { zh: string; en: string };
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  genre: { zh: string; en: string };
  pages: number;
  hook: { zh: string; en: string };
  line: { zh: string; en: string };
}

const FEATURED_CHAPTERS: AnthologyChapter[] = [
  {
    id: "ch-14",
    chapterCode: "CH. 014 · LEAD",
    scene: "shibuya-dash",
    sfx: { zh: "轰!! DON!!", en: "DON!!" },
    title: { zh: "霓虹十字口疾走", en: "Neon Scramble Sprint" },
    author: { zh: "莲晴人", en: "Haruto Ren" },
    genre: { zh: "都市动作", en: "URBAN ACTION" },
    pages: 42,
    hook: {
      zh: "午夜零点零三分，快递员阿瞬抱着绝版原稿冲破暴雨封锁线，全篇采用 60 LPI 高反差贴网。",
      en: "At 00:03 AM, courier Shun tears across the rain-drenched scramble clutching the master galley—screened in crisp 60 LPI tone.",
    },
    line: {
      zh: "原稿绝不能淋湿！还有七分钟印刷机就要开机了！",
      en: "The ink plates cannot get wet! Seven minutes until the rotary press rolls!",
    },
  },
  {
    id: "ch-09",
    chapterCode: "CH. 009 · CLIMAX",
    scene: "rooftop-duel",
    sfx: { zh: "斩!! ZAP!!", en: "ZAP!!" },
    title: { zh: "天台黄昏的墨刃", en: "Rooftop Ink Duel" },
    author: { zh: "水木空", en: "Sora Mizuki" },
    genre: { zh: "剑戟热血", en: "BLADE DRAMA" },
    pages: 34,
    hook: {
      zh: "斜切跨页对峙与高密度速度线，铁丝网后的决胜一击定格在电光黄夕阳之下。",
      en: "Diagonal splash-panel showdown framed by high-density speed-lines under an electric yellow dusk.",
    },
    line: {
      zh: "这一刀的轨迹，我早就在草稿纸上画过一千遍！",
      en: "I sketched the arc of this counter-slash a thousand times before climbing up here!",
    },
  },
  {
    id: "ch-22",
    chapterCode: "CH. 022 · SPECIAL",
    scene: "midnight-ramen",
    sfx: { zh: "滋啦!! SIZZLE", en: "SIZZLE!" },
    title: { zh: "深夜暖帘拉面馆", en: "Midnight Noren Ramen" },
    author: { zh: "森健司", en: "Kenji Mori" },
    genre: { zh: "深夜食记", en: "SLICE OF LIFE" },
    pages: 26,
    hook: {
      zh: "赶完月刊截稿的漫画家与助手们聚集在赤红暖帘下，一碗热汤重启下一话的分镜灵感。",
      en: "After surviving monthly deadline night, inkers gather under crimson noren curtains to plot the next arc.",
    },
    line: {
      zh: "老板，再来一碗加量叉烧！下一话的转折我刚想到了！",
      en: "Chef, one more extra chashu! The plot twist for next issue just clicked!",
    },
  },
  {
    id: "ch-05",
    chapterCode: "CH. 005 · SCI-FI",
    scene: "mecha-hangar",
    sfx: { zh: "嗡嗡!! CLANK", en: "CLANK!!" },
    title: { zh: "第七机库铁甲觉醒", en: "Hangar 07 Frame Ignition" },
    author: { zh: "高桥雪", en: "Yuki Takahashi" },
    genre: { zh: "硬核机甲", en: "MECHA" },
    pages: 38,
    hook: {
      zh: "极粗 2.5px 机械描边结合手工点阵阴影，描绘老旧维修台重燃电光火花的瞬间。",
      en: "Heavy 2.5px mechanical ink lines paired with dense screentone shading as an old maintenance bay ignites.",
    },
    line: {
      zh: "全舱气压锁定！启动零号实验型推进器！",
      en: "Bay pressure locked! Igniting Prototype Frame Zero thrusters!",
    },
  },
];

interface CreatorProfile {
  id: string;
  code: string;
  name: { zh: string; en: string };
  role: { zh: string; en: string };
  series: { zh: string; en: string };
  issues: number;
  specialty: { zh: string; en: string };
}

const CREATOR_ROSTER: CreatorProfile[] = [
  {
    id: "cr-1",
    code: "KM-01",
    name: { zh: "莲晴人", en: "Haruto Ren" },
    role: { zh: "领衔主笔", en: "Lead Mangaka" },
    series: { zh: "《霓虹十字口疾走》", en: "Neon Scramble Sprint" },
    issues: 14,
    specialty: { zh: "疾走速度线 · 广角透视", en: "Wide-Angle Action & Speed-Lines" },
  },
  {
    id: "cr-2",
    code: "KM-02",
    name: { zh: "水木空", en: "Sora Mizuki" },
    role: { zh: "分镜监督", en: "Storyboard Director" },
    series: { zh: "《天台黄昏的墨刃》", en: "Rooftop Ink Duel" },
    issues: 9,
    specialty: { zh: "斜切破格分镜 · 浓墨反差", en: "Diagonal Gutters & Sumi Contrast" },
  },
  {
    id: "cr-3",
    code: "KM-03",
    name: { zh: "森健司", en: "Kenji Mori" },
    role: { zh: "生活流作者", en: "Anthology Author" },
    series: { zh: "《深夜暖帘拉面馆》", en: "Midnight Noren Ramen" },
    issues: 22,
    specialty: { zh: "60 LPI 细腻网点 · 街景手绘", en: "Fine 60 LPI Halftone & Street Craft" },
  },
  {
    id: "cr-4",
    code: "KM-04",
    name: { zh: "高桥雪", en: "Yuki Takahashi" },
    role: { zh: "机械设定主笔", en: "Mecha Illustrator" },
    series: { zh: "《第七机库铁甲觉醒》", en: "Hangar 07 Frame Ignition" },
    issues: 5,
    specialty: { zh: "硬派机甲线稿 · 拟声词设计", en: "Heavy Mechanical Ink & Custom SFX" },
  },
];

export default function MangaPopLanding({ locale = "zh" }: { locale?: MangaLocale }) {
  const isZh = locale === "zh";

  const [activeId, setActiveId] = React.useState<string>("ch-14");
  const [savedChapters, setSavedChapters] = React.useState<string[]>(["ch-14"]);
  const [followedCreators, setFollowedCreators] = React.useState<string[]>(["cr-1", "cr-2"]);
  const [issueReserved, setIssueReserved] = React.useState(false);

  const activeChapter = FEATURED_CHAPTERS.find((c) => c.id === activeId) ?? FEATURED_CHAPTERS[0];

  const toggleSaveChapter = (id: string) => {
    setSavedChapters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleFollowCreator = (id: string) => {
    setFollowedCreators((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="mng-root mng-halftone min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Koma Press Masthead + Dynamic -3deg Skewed Hero Ribbon
         * ================================================================ */}
        <header className="mb-12">
          <MngPanel shadow="ink" surface="surface" className="mb-8 px-4 py-3 sm:px-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <MngKomaMark className="h-9 w-9 shrink-0 text-[var(--mng-ink)]" />
                <div className="min-w-0">
                  <div className="mng-display flex flex-wrap items-center gap-2 text-base font-black tracking-tight text-[var(--mng-ink)]">
                    <span>{isZh ? "分镜社 · KOMA PRESS" : "KOMA PRESS ANTHOLOGY"}</span>
                    <MngBadge tone="vermilion">ISSUE #060</MngBadge>
                  </div>
                  <div className="mng-mono text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--mng-ink-muted)]">
                    {isZh
                      ? "独立日系印刷漫画月刊 · 东京 / 台北双语发行"
                      : "INDEPENDENT MANGA MONTHLY · 60 LPI OFFSET PRINT"}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <MngBadge tone="yellow">
                  <MngIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "248 页全网点精印" : "248PP HALFTONE"}</span>
                </MngBadge>
                <MngButton
                  size="sm"
                  variant={issueReserved ? "ink" : "vermilion"}
                  onClick={() => setIssueReserved((r) => !r)}
                >
                  <MngIcon icon={issueReserved ? Check : Flame} size="xs" />
                  <span>
                    {issueReserved
                      ? isZh
                        ? "已预订特装实体刊"
                        : "Print Copy Reserved"
                      : isZh
                        ? "预订第 60 期实体刊"
                        : "Reserve Issue #060"}
                  </span>
                </MngButton>
              </div>
            </div>
          </MngPanel>

          {/* Hero Comic Spread Header */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-4 flex flex-wrap items-center gap-3 pl-1">
                <MngRibbon tone="vermilion">
                  <MngIcon icon={Zap} size="xs" />
                  <span>
                    {isZh
                      ? "秋季特大号 · ISSUE #060 现已截稿上市"
                      : "AUTUMN SPECIAL · ISSUE #060 ON STANDS"}
                  </span>
                </MngRibbon>
                <MngBadge tone="paper">
                  <span>RTL 248P · B5 OFFSET</span>
                </MngBadge>
              </div>

              <h1 className="mng-display text-[clamp(2.2rem,5.4vw,4.1rem)] leading-[0.98] font-black tracking-tight text-[var(--mng-ink)]">
                {isZh ? (
                  <>
                    用浓墨与网点，
                    <span className="inline-block border-b-[5px] border-[var(--mng-vermilion)]">
                      切开下一页高潮
                    </span>
                  </>
                ) : (
                  <>
                    Heavy Ink, Bold Screentones &amp;{" "}
                    <span className="inline-block bg-[var(--mng-yellow)] px-2 text-[var(--mng-on-yellow)]">
                      Unstoppable Panels
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed font-medium text-[var(--mng-ink-secondary)] sm:text-base">
                {isZh
                  ? "分镜社（Koma Press）汇聚四位独立签约漫画家，坚持 2.5px 纯黑蘸水笔线条、60 LPI 实体网点叠加与极具冲击力的跨页分镜节奏。"
                  : "Koma Press unites four independent creators crafting raw G-pen linework, 60 LPI halftone screentones, and kinetic double-spread action every month."}
              </p>
            </div>

            <div className="flex min-w-0 flex-wrap items-center justify-start gap-4 lg:col-span-4 lg:justify-end">
              <MngStarburst tone="yellow" size="lg" pulse>
                {isZh ? "新刊!\n#060" : "NEW!\nVOL.60"}
              </MngStarburst>
              <MngPanel shadow="pop" surface="ink" className="min-w-0 flex-1 p-4 sm:flex-none">
                <div className="mng-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--mng-yellow)]">
                  {isZh ? "本期特装附录" : "PRINT EDITION BONUS"}
                </div>
                <div className="mng-display mt-1 text-base font-black text-[var(--mng-on-ink)]">
                  {isZh ? "B3 速度线拉页海报" : "Fold-Out B3 Speed Poster"}
                </div>
                <div className="mng-mono mt-1 text-[11px] text-[var(--mng-on-ink-muted)]">
                  {isZh ? "限量编号 · 1,500 册" : "NUMBERED RUN · 1,500 COPIES"}
                </div>
              </MngPanel>
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Multi-Panel Asymmetric Comic Grid Issue Highlights
         * ================================================================ */}
        <section className="mb-14">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="mng-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                {isZh
                  ? "FEATURED SPREAD · 本期连载精选"
                  : "FEATURED SPREAD · ISSUE #060 HIGHLIGHTS"}
              </span>
              <h2 className="mng-display mt-1 text-2xl font-black text-[var(--mng-ink)] sm:text-3xl">
                {isZh
                  ? "点击任意漫画分镜，直读本期高能回"
                  : "Select Any Koma Frame to Preview This Month's Chapters"}
              </h2>
            </div>
            <MngBadge tone="ink">
              <MngIcon icon={Layers} size="xs" />
              <span>
                {isZh
                  ? `已收藏话数：${savedChapters.length} / ${FEATURED_CHAPTERS.length}`
                  : `BOOKMARKED: ${savedChapters.length} / ${FEATURED_CHAPTERS.length}`}
              </span>
            </MngBadge>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Lead Splash Panel (7 cols) */}
            <MngPanel
              komaNumber={activeChapter.chapterCode}
              shadow="pop"
              halftone="corner"
              className="p-5 lg:col-span-7"
            >
              <MngPanelArt
                scene={activeChapter.scene}
                tone="fine"
                speedLines
                komaTag={`${activeChapter.pages}P · ${isZh ? activeChapter.genre.zh : activeChapter.genre.en}`}
                sfx={isZh ? activeChapter.sfx.zh : activeChapter.sfx.en}
                selected
                aspect="16/10"
              />

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
                <div className="min-w-0 sm:col-span-7">
                  <div className="mng-mono text-[11px] font-bold uppercase text-[var(--mng-vermilion-text)]">
                    {isZh
                      ? `主笔：${activeChapter.author.zh}`
                      : `BY ${activeChapter.author.en.toUpperCase()}`}
                  </div>
                  <h3 className="mng-display mt-1 text-2xl font-black text-[var(--mng-ink)]">
                    {isZh ? activeChapter.title.zh : activeChapter.title.en}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed font-medium text-[var(--mng-ink-secondary)]">
                    {isZh ? activeChapter.hook.zh : activeChapter.hook.en}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <MngButton
                      size="sm"
                      variant={savedChapters.includes(activeChapter.id) ? "yellow" : "vermilion"}
                      onClick={() => toggleSaveChapter(activeChapter.id)}
                    >
                      <MngIcon
                        icon={savedChapters.includes(activeChapter.id) ? Check : Bookmark}
                        size="xs"
                      />
                      <span>
                        {savedChapters.includes(activeChapter.id)
                          ? isZh
                            ? "已加入追更单"
                            : "Bookmarked"
                          : isZh
                            ? "收藏本话"
                            : "Bookmark Chapter"}
                      </span>
                    </MngButton>
                    <MngButton
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const idx = FEATURED_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
                        setActiveId(FEATURED_CHAPTERS[(idx + 1) % FEATURED_CHAPTERS.length].id);
                      }}
                    >
                      <span>{isZh ? "翻至下一话" : "Next Chapter"}</span>
                      <MngIcon icon={ArrowRight} size="xs" />
                    </MngButton>
                  </div>
                </div>

                <div className="min-w-0 sm:col-span-5">
                  <MngSpeechBubble
                    variant="shout"
                    tail="left"
                    speaker={isZh ? "高能台词" : "KEY LINE"}
                  >
                    {isZh ? activeChapter.line.zh : activeChapter.line.en}
                  </MngSpeechBubble>
                </div>
              </div>
            </MngPanel>

            {/* Right Asymmetric 2x2 Comic Panel Switcher (5 cols) */}
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
              {FEATURED_CHAPTERS.map((chapter, idx) => {
                const isActive = chapter.id === activeChapter.id;
                return (
                  <MngPanel
                    key={chapter.id}
                    shadow={isActive ? "pop" : "ink"}
                    surface={isActive ? "elevated" : "surface"}
                    className="flex flex-col p-3.5"
                  >
                    <MngPanelArt
                      scene={chapter.scene}
                      tone={isActive ? "fine" : "dense"}
                      speedLines={isActive}
                      komaTag={`0${idx + 1}`}
                      sfx={isZh ? chapter.sfx.zh : chapter.sfx.en}
                      selected={isActive}
                      aspect="4/3"
                      onClick={() => setActiveId(chapter.id)}
                    />
                    <div className="mt-3 flex flex-1 flex-col justify-between gap-2">
                      <div className="min-w-0">
                        <div className="mng-mono text-[10px] font-bold uppercase text-[var(--mng-vermilion-text)]">
                          {chapter.chapterCode}
                        </div>
                        <button
                          type="button"
                          onClick={() => setActiveId(chapter.id)}
                          className="mng-display mt-0.5 block cursor-pointer text-left text-sm font-black text-[var(--mng-ink)] hover:text-[var(--mng-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mng-vermilion)]"
                        >
                          {isZh ? chapter.title.zh : chapter.title.en}
                        </button>
                      </div>
                      <div className="mng-mono flex items-center justify-between gap-2 border-t-2 border-[var(--mng-rule)] pt-2 text-[10px] font-bold text-[var(--mng-ink-muted)]">
                        <span className="truncate">
                          {isZh ? chapter.author.zh : chapter.author.en}
                        </span>
                        <span>{chapter.pages}P</span>
                      </div>
                    </div>
                  </MngPanel>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
         * 3. Serialized Creator Roster (Koma Press Mangaka Lineup)
         * ================================================================ */}
        <section>
          <MngPanel shadow="ink" halftone="full" surface="surface" className="p-5 sm:p-7">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="min-w-0">
                <div className="mb-2 pl-1">
                  <MngRibbon tone="yellow">
                    <MngIcon icon={Users} size="xs" />
                    <span>{isZh ? "签约主笔阵容" : "SERIALIZED ROSTER"}</span>
                  </MngRibbon>
                </div>
                <h2 className="mng-display text-2xl font-black text-[var(--mng-ink)] sm:text-3xl">
                  {isZh ? "分镜社四位常驻连载漫画家" : "Four Resident Mangaka Powering Koma Press"}
                </h2>
              </div>
              <MngBadge tone="ink">
                <MngIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh
                    ? `已关注作者：${followedCreators.length}`
                    : `FOLLOWING: ${followedCreators.length}`}
                </span>
              </MngBadge>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CREATOR_ROSTER.map((creator) => {
                const following = followedCreators.includes(creator.id);
                return (
                  <MngPanel
                    key={creator.id}
                    shadow="ink"
                    surface="elevated"
                    className="flex flex-col p-4"
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="mng-mono border-2 border-[var(--mng-border)] bg-[var(--mng-yellow)] px-2 py-0.5 text-[10px] font-extrabold text-[var(--mng-on-yellow)]">
                        {creator.code}
                      </span>
                      <span className="mng-mono text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                        {creator.issues} {isZh ? "话连载" : "ISSUES"}
                      </span>
                    </div>

                    <div className="mng-display text-lg font-black text-[var(--mng-ink)]">
                      {isZh ? creator.name.zh : creator.name.en}
                    </div>
                    <div className="mng-mono mt-0.5 text-[11px] font-bold uppercase text-[var(--mng-vermilion-text)]">
                      {isZh ? creator.role.zh : creator.role.en}
                    </div>

                    <div className="mt-3 flex-1 border-t-2 border-[var(--mng-rule)] pt-2.5 text-xs">
                      <div className="font-bold text-[var(--mng-ink)]">
                        {isZh ? creator.series.zh : creator.series.en}
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--mng-ink-muted)]">
                        {isZh ? creator.specialty.zh : creator.specialty.en}
                      </div>
                    </div>

                    <div className="mt-4">
                      <MngButton
                        size="sm"
                        variant={following ? "ink" : "outline"}
                        className="w-full"
                        onClick={() => toggleFollowCreator(creator.id)}
                      >
                        <MngIcon icon={following ? Check : PenTool} size="xs" />
                        <span>
                          {following
                            ? isZh
                              ? "已订阅连载通知"
                              : "Following"
                            : isZh
                              ? "关注作者新话"
                              : "Follow Mangaka"}
                        </span>
                      </MngButton>
                    </div>
                  </MngPanel>
                );
              })}
            </div>
          </MngPanel>
        </section>
      </div>
    </div>
  );
}
