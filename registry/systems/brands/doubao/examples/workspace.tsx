import {
  Check,
  Copy,
  Image as ImageIcon,
  Layers,
  PenLine,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  DbBadge,
  DbButton,
  DbIcon,
  DoubaoOrbMark,
} from "../primitives";

type StudioMode = "writing" | "image";
type WritingTone = "warm" | "report" | "social" | "brief";
type ImageStyleId = "watercolor" | "film" | "toy3d" | "poster";
type AspectRatio = "1:1" | "3:4" | "16:9";

const WRITING_DRAFTS: Record<
  WritingTone,
  {
    label: { zh: string; en: string };
    title: { zh: string; en: string };
    body: { zh: string; en: string };
  }
> = {
  warm: {
    label: { zh: "通俗亲切", en: "Warm & Natural" },
    title: { zh: "周末城市咖啡散步指南", en: "A Calm Weekend Coffee Walk" },
    body: {
      zh: "不必把周末排得满满当当。周六上午十点出门，顺着梧桐树影慢慢走到街角的小烘豆馆，点一杯浅烘手冲，听磨豆机和轻爵士混在一起。\n\n离开店门后沿着河岸走二十分钟，逛一家不用打卡排队的旧书店，翻两页建筑画册。好的休息从来不是换个地方赶行程，而是把节奏重新交回自己手里。",
      en: "Weekends do not need a tight itinerary. Step out around ten, stroll beneath the plane trees to a neighborhood roaster, and order a bright washed pour-over while quiet jazz hums in the background.\n\nAfterward, wander twenty minutes along the canal to a small bookshop with no queues. True rest comes from reclaiming your own unhurried pace.",
    },
  },
  report: {
    label: { zh: "专业报告", en: "Executive Brief" },
    title: { zh: "城市轻社交消费场景复盘与运营建议", en: "Urban Light-Social Retail Opportunity Brief" },
    body: {
      zh: "一、核心洞察：一线与新一线城市周末消费正从高密度打卡转向低压力的社区漫游，精品咖啡与独立书店的跨界停留时长同比增长 34%。\n\n二、落地建议：建议在门店动线中增设 15 分钟自助品鉴区与主题风味手册，以轻量互动提升复购率与自然口碑传播。",
      en: "1. Key Insight: Weekend urban footfall is shifting from crowded landmarks toward low-friction neighborhood walks, lifting dwell time across specialty coffee and indie bookstores by 34%.\n\n2. Recommendation: Introduce a 15-minute self-guided tasting corner paired with printed flavor cards to deepen repeat visits.",
    },
  },
  social: {
    label: { zh: "种草笔记", en: "Social Note" },
    title: { zh: "藏在梧桐街角的宝藏手冲店，周末放空太舒服了", en: "Found the coziest corner pour-over spot for slow Sundays" },
    body: {
      zh: "终于找到一家周末不用排大队的安静咖啡馆！窗边阳光洒在原木桌上的那一刻，整周的疲惫都被治愈了。\n\n必点推荐：云南花魁手冲入口是干净的柑橘香，搭配刚出炉的肉桂卷刚刚好。顺路还能步行去河边旧书店逛一下午，收藏起来这周末就去！",
      en: "Finally found a sunlit corner cafe with zero weekend queues! Sitting by the oak window with a citrusy pour-over and a warm cinnamon roll melts the whole workweek away.\n\nTip: walk ten minutes down to the riverside bookshop right after — bookmark this for Sunday.",
    },
  },
  brief: {
    label: { zh: "精简摘要", en: "Concise Summary" },
    title: { zh: "周末漫步路线三点摘要", en: "3-Point Weekend Walk Summary" },
    body: {
      zh: "1. 起点：10:00 梧桐街区手冲咖啡馆，首选浅烘花香豆。\n2. 路线：沿河岸步行 20 分钟抵达独立旧书店。\n3. 体验建议：预留半天留白时间，避开午后高峰。",
      en: "1. Start: 10:00 neighborhood roaster — try a floral light roast.\n2. Walk: 20-minute canal stroll to the indie bookshop.\n3. Pace: Leave the afternoon unscheduled to skip peak crowds.",
    },
  },
};

interface GeneratedCanvasSpec {
  id: string;
  style: ImageStyleId;
  title: { zh: string; en: string };
  palette: [string, string, string];
  caption: { zh: string; en: string };
}

const IMAGE_STYLES: Array<{ id: ImageStyleId; zh: string; en: string }> = [
  { id: "watercolor", zh: "清新水彩", en: "Watercolor" },
  { id: "film", zh: "胶片人像", en: "35mm Film" },
  { id: "toy3d", zh: "3D 潮玩", en: "3D Tactile" },
  { id: "poster", zh: "极简海报", en: "Editorial Poster" },
];

const CANVAS_PRESETS: GeneratedCanvasSpec[] = [
  {
    id: "v1",
    style: "watercolor",
    title: { zh: "晨光玻璃手冲壶", en: "Morning Glass Carafe" },
    palette: ["#dce9ff", "#0057ff", "#f6f9ff"],
    caption: { zh: "通透水彩纸纹 · 柔蓝光影", en: "Cotton paper · Soft cobalt light" },
  },
  {
    id: "v2",
    style: "film",
    title: { zh: "午后窗台胶片感", en: "Afternoon Sill 35mm" },
    palette: ["#e5ecfa", "#274799", "#f8f4ec"],
    caption: { zh: "暖调柔焦颗粒 · 自然留白", en: "Warm subtle grain · Airy framing" },
  },
  {
    id: "v3",
    style: "toy3d",
    title: { zh: "圆润磨砂桌宠小景", en: "Matte Desk Companion" },
    palette: ["#dbe8ff", "#1e66ff", "#eef3fc"],
    caption: { zh: "柔光粘土材质 · 柔和倒角", en: "Soft matte clay · Gentle bevels" },
  },
  {
    id: "v4",
    style: "poster",
    title: { zh: "春日咖啡市集主视觉", en: "Spring Coffee Fair Key Art" },
    palette: ["#edf3ff", "#0057ff", "#14161a"],
    caption: { zh: "几何留白排版 · 清晰中文字区", en: "Geometric grid · Clean headline zone" },
  },
];

export default function DoubaoStudioWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [studioMode, setStudioMode] = React.useState<StudioMode>("writing");

  // Writing Studio State
  const [tone, setTone] = React.useState<WritingTone>("warm");
  const [docTitle, setDocTitle] = React.useState(WRITING_DRAFTS.warm.title[locale]);
  const [docBody, setDocBody] = React.useState(WRITING_DRAFTS.warm.body[locale]);
  const [rewriteNote, setRewriteNote] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  // Image Studio State
  const [imgPrompt, setImgPrompt] = React.useState(
    isZh
      ? "春日午后阳光照在原木窗台的手冲咖啡壶与白色樱花，通透轻盈、高留白感"
      : "Morning sunlight on a wooden window sill with a glass pour-over coffee server and white blossoms, airy negative space"
  );
  const [imgStyle, setImgStyle] = React.useState<ImageStyleId>("watercolor");
  const [ratio, setRatio] = React.useState<AspectRatio>("3:4");
  const [seedTick, setSeedTick] = React.useState(1);

  React.useEffect(() => {
    setDocTitle(WRITING_DRAFTS[tone].title[locale]);
    setDocBody(WRITING_DRAFTS[tone].body[locale]);
  }, [locale, tone]);

  const applyRewrite = (kind: "polish" | "expand" | "bilingual") => {
    if (kind === "polish") {
      setDocBody((prev) =>
        isZh
          ? `${prev}\n\n（豆包润色：已优化句间节奏并减少重复连接词，读起来更轻松自然。）`
          : `${prev}\n\n(Refined cadence for smoother rhythm and warmer readability.)`
      );
    } else if (kind === "expand") {
      setDocBody((prev) =>
        isZh
          ? `${prev}\n\n补充实用贴士：若想拍出最干净的窗边光线，推荐上午 10:30 前到店，靠窗双人位通常还有空座。`
          : `${prev}\n\nPractical note: arrive before 10:30 AM for clean window light and open two-top seating.`
      );
    } else {
      setDocBody((prev) =>
        isZh
          ? `${prev}\n\nEnglish Summary: A slow weekend route pairing a sunlit corner pour-over roaster with an unhurried riverside indie bookstore.`
          : `${prev}\n\n中文摘要：一条无需赶时间的周末城市漫步路线，串联街角浅烘手冲馆与河畔旧书店。`
      );
    }
  };

  const copyDocument = () => {
    navigator.clipboard?.writeText(`${docTitle}\n\n${docBody}`).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const charCount = docBody.replace(/\s+/g, "").length;

  return (
    <div
      className="flex min-h-[700px] flex-col"
      style={{
        backgroundColor: "var(--db-bg-canvas)",
        color: "var(--db-ink)",
        fontFamily: "var(--db-font-sans)",
      }}
    >
      {/* Top Studio Mode Header */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--db-bg-canvas)",
          borderColor: "var(--db-border)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center"
            style={{
              borderRadius: "var(--db-radius-sm)",
              backgroundColor: "var(--db-primary-soft)",
              color: "var(--db-primary-text)",
            }}
          >
            <DoubaoOrbMark className="h-5 w-5" />
          </span>
          <div>
            <div
              className="text-[14.5px] font-semibold tracking-[-0.015em]"
              style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
            >
              {isZh ? "豆包协同创作台" : "Doubao Creative Studio"}
            </div>
            <div className="text-[11.5px]" style={{ color: "var(--db-ink-muted)" }}>
              {isZh ? "左右分栏实时改写与多风格图像生成" : "Side-by-side writing co-editor & image canvas"}
            </div>
          </div>
        </div>

        {/* Studio Switcher Pills */}
        <div
          className="inline-flex items-center p-1"
          style={{
            borderRadius: "var(--db-radius-pill)",
            backgroundColor: "var(--db-bg-surface)",
            border: "1px solid var(--db-border)",
          }}
        >
          {(
            [
              { id: "writing", icon: PenLine, zh: "帮我写作", en: "Writing Studio" },
              { id: "image", icon: ImageIcon, zh: "图像生成", en: "Image Studio" },
            ] as const
          ).map((item) => {
            const active = studioMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setStudioMode(item.id)}
                className="db-control inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-[12.5px] font-medium"
                style={{
                  borderRadius: "var(--db-radius-pill)",
                  backgroundColor: active ? "var(--db-primary-soft)" : "transparent",
                  color: active ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                }}
              >
                <DbIcon icon={item.icon} size="xs" />
                <span>{isZh ? item.zh : item.en}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Side-by-Side Studio Workspace */}
      {studioMode === "writing" ? (
        <div className="grid min-h-0 flex-1 pb-24 lg:grid-cols-[340px_1fr]">
          {/* Left Co-Writer Prompt & Tone Controls */}
          <aside
            className="space-y-5 border-b p-5 lg:border-r lg:border-b-0"
            style={{
              backgroundColor: "var(--db-bg-sidebar)",
              borderColor: "var(--db-border)",
            }}
          >
            <div className="space-y-2">
              <div className="text-[12.5px] font-semibold" style={{ color: "var(--db-ink)" }}>
                {isZh ? "语气与文风" : "Tone & Style"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(Object.keys(WRITING_DRAFTS) as WritingTone[]).map((key) => {
                  const selected = tone === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setTone(key)}
                      className="db-control cursor-pointer px-3 py-2 text-left text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--db-radius-md)",
                        backgroundColor: selected ? "var(--db-primary-soft)" : "var(--db-bg-elevated)",
                        border: `1px solid ${selected ? "var(--db-primary-border)" : "var(--db-border)"}`,
                        color: selected ? "var(--db-primary-text)" : "var(--db-ink)",
                      }}
                    >
                      {WRITING_DRAFTS[key].label[locale]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[12.5px] font-semibold" style={{ color: "var(--db-ink)" }}>
                {isZh ? "一键指令改写" : "One-Tap Co-Write Actions"}
              </div>
              <div className="flex flex-wrap gap-2">
                <DbButton variant="outline" size="sm" onClick={() => applyRewrite("polish")}>
                  <DbIcon icon={Wand2} size="xs" />
                  <span>{isZh ? "润色更自然" : "Polish Flow"}</span>
                </DbButton>
                <DbButton variant="outline" size="sm" onClick={() => applyRewrite("expand")}>
                  <DbIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "补充细节贴士" : "Add Tips"}</span>
                </DbButton>
                <DbButton variant="outline" size="sm" onClick={() => applyRewrite("bilingual")}>
                  <DbIcon icon={Layers} size="xs" />
                  <span>{isZh ? "附双语摘要" : "Add Bilingual"}</span>
                </DbButton>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!rewriteNote.trim()) return;
                setDocBody((prev) => `${prev}\n\n${rewriteNote.trim()}`);
                setRewriteNote("");
              }}
              className="space-y-2.5"
            >
              <label
                htmlFor="db-studio-inst"
                className="block text-[12.5px] font-semibold"
                style={{ color: "var(--db-ink)" }}
              >
                {isZh ? "告诉豆包你想怎么改" : "Ask Doubao to revise"}
              </label>
              <textarea
                id="db-studio-inst"
                rows={3}
                value={rewriteNote}
                onChange={(e) => setRewriteNote(e.target.value)}
                placeholder={
                  isZh
                    ? "例如：加一段适合周末发朋友圈的温柔结尾…"
                    : "e.g. Add a warm closing line for weekend readers…"
                }
                className="db-composer-ring w-full resize-none p-3 text-[13px] leading-[1.6] focus:outline-none"
                style={{
                  borderRadius: "var(--db-radius-md)",
                  backgroundColor: "var(--db-bg-elevated)",
                  border: "1px solid var(--db-border)",
                  color: "var(--db-ink)",
                }}
              />
              <DbButton type="submit" variant="primary" className="w-full">
                <DbIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "应用到右侧文稿" : "Apply to Draft"}</span>
              </DbButton>
            </form>
          </aside>

          {/* Right Editable Writing Canvas */}
          <main className="min-w-0 p-5 sm:p-8">
            <div className="mx-auto max-w-2xl space-y-4">
              <div
                className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
                style={{ borderColor: "var(--db-border)" }}
              >
                <div className="flex items-center gap-2">
                  <DbBadge tone="brand">{WRITING_DRAFTS[tone].label[locale]}</DbBadge>
                  <span
                    className="db-tabular font-mono text-[12px]"
                    style={{ color: "var(--db-ink-muted)" }}
                  >
                    {isZh ? `${charCount} 字` : `${charCount} chars`}
                  </span>
                </div>
                <DbButton variant="outline" size="sm" onClick={copyDocument}>
                  <DbIcon icon={copied ? Check : Copy} size="xs" />
                  <span>{copied ? (isZh ? "已复制全文" : "Copied") : isZh ? "复制文稿" : "Copy Draft"}</span>
                </DbButton>
              </div>

              <input
                type="text"
                aria-label={isZh ? "文稿标题" : "Document title"}
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full bg-transparent text-[22px] font-semibold tracking-[-0.02em] focus:outline-none"
                style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
              />

              <textarea
                rows={12}
                aria-label={isZh ? "文稿正文" : "Document content"}
                value={docBody}
                onChange={(e) => setDocBody(e.target.value)}
                className="w-full resize-none bg-transparent text-[15px] leading-[1.82] focus:outline-none"
                style={{ color: "var(--db-ink-body)" }}
              />
            </div>
          </main>
        </div>
      ) : (
        /* Side-by-Side Image Creation Studio */
        <div className="grid min-h-0 flex-1 pb-24 lg:grid-cols-[340px_1fr]">
          <aside
            className="space-y-5 border-b p-5 lg:border-r lg:border-b-0"
            style={{
              backgroundColor: "var(--db-bg-sidebar)",
              borderColor: "var(--db-border)",
            }}
          >
            <div className="space-y-2">
              <label
                htmlFor="db-img-prompt"
                className="block text-[12.5px] font-semibold"
                style={{ color: "var(--db-ink)" }}
              >
                {isZh ? "画面描述词" : "Visual Prompt"}
              </label>
              <textarea
                id="db-img-prompt"
                rows={4}
                value={imgPrompt}
                onChange={(e) => setImgPrompt(e.target.value)}
                className="db-composer-ring w-full resize-none p-3 text-[13px] leading-[1.6] focus:outline-none"
                style={{
                  borderRadius: "var(--db-radius-md)",
                  backgroundColor: "var(--db-bg-elevated)",
                  border: "1px solid var(--db-border)",
                  color: "var(--db-ink)",
                }}
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-[12.5px] font-semibold">
                <DbIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "画面风格" : "Visual Style"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {IMAGE_STYLES.map((st) => {
                  const active = imgStyle === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setImgStyle(st.id)}
                      className="db-control cursor-pointer px-3 py-2 text-left text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--db-radius-md)",
                        backgroundColor: active ? "var(--db-primary-soft)" : "var(--db-bg-elevated)",
                        border: `1px solid ${active ? "var(--db-primary-border)" : "var(--db-border)"}`,
                        color: active ? "var(--db-primary-text)" : "var(--db-ink)",
                      }}
                    >
                      {isZh ? st.zh : st.en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-[12.5px] font-semibold" style={{ color: "var(--db-ink)" }}>
                {isZh ? "画幅比例" : "Aspect Ratio"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(["1:1", "3:4", "16:9"] as AspectRatio[]).map((r) => {
                  const active = ratio === r;
                  return (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRatio(r)}
                      className="db-control db-tabular cursor-pointer py-1.5 font-mono text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--db-radius-sm)",
                        backgroundColor: active ? "var(--db-primary-soft)" : "var(--db-bg-elevated)",
                        border: `1px solid ${active ? "var(--db-primary-border)" : "var(--db-border)"}`,
                        color: active ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                      }}
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
            </div>

            <DbButton
              variant="primary"
              className="w-full"
              onClick={() => setSeedTick((n) => n + 1)}
            >
              <DbIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "重新生成 4 张方案" : "Regenerate 4 Concepts"}</span>
            </DbButton>
          </aside>

          <main className="min-w-0 p-5 sm:p-8">
            <div className="mx-auto max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DbBadge tone="brand">
                    {IMAGE_STYLES.find((s) => s.id === imgStyle)?.[locale]}
                  </DbBadge>
                  <DbBadge tone="neutral">{ratio}</DbBadge>
                </div>
                <span
                  className="db-tabular font-mono text-[12px]"
                  style={{ color: "var(--db-ink-muted)" }}
                >
                  {isZh ? `批次 #0${seedTick}` : `Batch #0${seedTick}`}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {CANVAS_PRESETS.map((card, idx) => {
                  const highlighted = card.style === imgStyle;
                  const aspectClass =
                    ratio === "16:9"
                      ? "aspect-video"
                      : ratio === "1:1"
                        ? "aspect-square"
                        : "aspect-[4/3]";
                  return (
                    <div
                      key={`${card.id}-${seedTick}`}
                      className="db-msg-enter overflow-hidden border"
                      style={{
                        borderRadius: "var(--db-radius-lg)",
                        borderColor: highlighted
                          ? "var(--db-primary-border)"
                          : "var(--db-border)",
                        backgroundColor: "var(--db-bg-elevated)",
                        boxShadow: "var(--db-shadow-card)",
                      }}
                    >
                      {/* Clean geometric vector composition preview */}
                      <div
                        className={`relative flex w-full items-center justify-center overflow-hidden p-5 ${aspectClass}`}
                        style={{
                          background: `radial-gradient(circle at ${28 + ((idx * 17 + seedTick * 9) % 45)}% 28%, ${card.palette[0]}, ${card.palette[2]})`,
                        }}
                      >
                        <svg viewBox="0 0 180 120" className="h-full w-full" aria-hidden="true">
                          <circle
                            cx={56 + ((idx * 14 + seedTick * 5) % 40)}
                            cy="52"
                            r="34"
                            fill={card.palette[1]}
                            fillOpacity="0.16"
                          />
                          <circle
                            cx={118 - ((idx * 9) % 24)}
                            cy="68"
                            r="24"
                            fill={card.palette[1]}
                            fillOpacity="0.28"
                          />
                          <rect
                            x="28"
                            y="78"
                            width="124"
                            height="14"
                            rx="7"
                            fill={card.palette[1]}
                            fillOpacity="0.14"
                          />
                          <path
                            d="M44 64C64 36 108 32 138 58"
                            stroke={card.palette[1]}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            fill="none"
                          />
                        </svg>
                      </div>
                      <div className="flex items-center justify-between gap-2 p-3.5">
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-medium" style={{ color: "var(--db-ink)" }}>
                            {card.title[locale]}
                          </div>
                          <div className="truncate text-[11.5px]" style={{ color: "var(--db-ink-muted)" }}>
                            {card.caption[locale]}
                          </div>
                        </div>
                        {highlighted ? (
                          <DbBadge tone="brand">{isZh ? "推荐" : "Top"}</DbBadge>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
