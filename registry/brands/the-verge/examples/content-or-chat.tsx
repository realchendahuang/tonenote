import * as React from "react";
import {
  Bookmark,
  Clock,
  MessageSquare,
  Send,
  Share2,
  ThumbsUp,
} from "lucide-react";
import {
  VrgButton,
  VrgEditorialPlate,
  VrgScorecard,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  type VrgLocale,
  type VrgScorecardData,
} from "../primitives";

interface CommentItem {
  id: string;
  author: string;
  role?: string;
  time: string;
  body: string;
  recs: number;
  isStaff?: boolean;
}

export default function VergeContentExample({
  locale = "zh",
}: {
  locale?: VrgLocale;
}) {
  const isZh = locale === "zh";
  const [saved, setSaved] = React.useState(false);
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [sortMode, setSortMode] = React.useState<"rec" | "new" | "staff">("rec");
  const [draftComment, setDraftComment] = React.useState("");
  const [reccedIds, setReccedIds] = React.useState<Record<string, boolean>>({});

  const [comments, setComments] = React.useState<CommentItem[]>([
    {
      id: "c1",
      author: "MARA_K",
      role: isZh ? "评测编辑" : "STAFF",
      isStaff: true,
      time: "18M AGO",
      body: isZh
        ? "补充一个读者常问的细节：我们在 14 小时续航测试中保持了 200 尼特固定亮度与 Wi-Fi 7 连续在线，而非飞行模式本地播放。"
        : "Quick follow-up from the lab: our 14-hour battery run locked the screen at 200 nits over live Wi-Fi 7 rather than airplane-mode local loops.",
      recs: 64,
    },
    {
      id: "c2",
      author: "SYNTH_LAB",
      time: "41M AGO",
      body: isZh
        ? "能把外屏做成正常比例、同时把折叠厚度压进 9mm 内，这一代终于没有为形态牺牲日常打字效率。"
        : "Pairing a normal cover aspect ratio with a sub-9mm folded body finally removes the daily typing penalty.",
      recs: 39,
    },
    {
      id: "c3",
      author: "OPTIC_NINE",
      time: "1H AGO",
      body: isZh
        ? "如果下一代能把长焦传感器也拉齐主摄水准，就真的是毫无短板的口袋工作站了。"
        : "Match the telephoto sensor to the primary lens next year and this becomes a zero-compromise pocket workstation.",
      recs: 21,
    },
  ]);

  const featureScorecard: VrgScorecardData = {
    productName: "KINO FOLD 6 PRO",
    category: isZh ? "硬件评测" : "REVIEW",
    score: 8.5,
    price: "$1,499",
    verdict: isZh
      ? "这是第一台让我们在评测结束后依然不愿换回直板机的超薄折叠旗舰：铰链可靠、双屏素质统一且续航超出预期。"
      : "The first ultra-thin foldable we didn't want to swap back out of after testing: reliable hinge, unified tandem OLEDs, and surprising battery stamina.",
    goodStuff: isZh
      ? [
          "展开后仅 4.3mm 的超轻机身与零缝隙钛合金转轴",
          "120Hz 双屏观感与户外抗反射涂层表现一致",
          "14 小时混合负载续航，告别折叠屏电量焦虑",
        ]
      : [
          "Featherweight 4.3mm unfolded frame with zero-gap titanium hinge",
          "Matching 120Hz anti-reflective tandem OLEDs inside and out",
          "14-hour mixed battery life ends foldable charger anxiety",
        ],
    badStuff: isZh
      ? [
          "起售价高达 $1,499，门槛依然不低",
          "暗光 5x 长焦算法锐化略偏重",
        ]
      : [
          "$1,499 starting price remains steep for mainstream upgraders",
          "Low-light 5x telephoto oversharpens fine textures",
        ],
    testedNote: isZh
      ? "实测版本 512GB · 系统 OS 4.2 · 测试周期 14 天"
      : "TESTED 512GB UNIT · OS 4.2 · 14-DAY REVIEW CYCLE",
  };

  const displayedComments = React.useMemo(() => {
    const list =
      sortMode === "staff" ? comments.filter((c) => c.isStaff) : [...comments];
    if (sortMode === "rec") {
      return list.sort(
        (a, b) =>
          b.recs + (reccedIds[b.id] ? 1 : 0) - (a.recs + (reccedIds[a.id] ? 1 : 0))
      );
    }
    return list;
  }, [comments, sortMode, reccedIds]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftComment.trim();
    if (!text) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        author: "READER_01",
        time: "JUST NOW",
        body: text,
        recs: 1,
      },
      ...prev,
    ]);
    setDraftComment("");
    setSortMode("new");
  };

  return (
    <VrgShell>
      <VrgSlashBar height={5} />

      <article className="mx-auto max-w-[960px] space-y-8 px-4 py-6 sm:px-6 sm:py-10">
        {/* Editorial Feature Header */}
        <header
          style={{ borderColor: "var(--vrg-border-strong)" }}
          className="space-y-4 border-b-2 pb-6"
        >
          <div className="flex flex-wrap items-center gap-2">
            <VrgSlashBadge tone="mint">
              <span>{isZh ? "深度评测" : "HARDWARE REVIEW"}</span>
            </VrgSlashBadge>
            <VrgSlashBadge tone="uv">
              <span>8.5 / 10</span>
            </VrgSlashBadge>
            <span className="vrg-mono inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[var(--vrg-ink-muted)]">
              <Clock size={12} strokeWidth={2} />
              <span>{isZh ? "阅读 8 分钟 · NOV 22" : "8 MIN READ · NOV 22"}</span>
            </span>
          </div>

          <h1 className="vrg-display text-4xl font-bold uppercase tracking-tight text-[var(--vrg-ink)] sm:text-6xl">
            {isZh
              ? "KINO FOLD 6 PRO 深度评测：当折叠屏终于摆脱妥协"
              : "KINO FOLD 6 PRO REVIEW: THE FOLDABLE THAT DROPS THE COMPROMISES"}
          </h1>

          <p className="text-lg leading-relaxed text-[var(--vrg-ink-secondary)]">
            {isZh
              ? "过去五年里，折叠手机总在厚重机身与脆弱续航之间反复摇摆。经过两周高强度主力实测，Kino 终于用一块 4.3mm 钛合金骨架改写了规则。"
              : "For five years, foldables asked you to trade pocket comfort and battery stamina for screen area. After two weeks as a daily driver, Kino's 4.3mm chassis rewrites the math."}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="vrg-mono text-xs text-[var(--vrg-ink-muted)]">
              <span className="font-bold text-[var(--vrg-ink)]">
                {isZh ? "作者 / MARA K. · 高级硬件编辑" : "BY MARA K. · SENIOR REVIEWS EDITOR"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <VrgButton
                size="sm"
                variant={saved ? "uv" : "outline"}
                onClick={() => setSaved((v) => !v)}
              >
                <Bookmark size={12} strokeWidth={2} />
                <span>
                  {saved
                    ? isZh
                      ? "已加入稍后读"
                      : "SAVED"
                    : isZh
                      ? "稍后阅读"
                      : "SAVE STORY"}
                </span>
              </VrgButton>
              <VrgButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setCopiedLink(true);
                  window.setTimeout(() => setCopiedLink(false), 1400);
                }}
              >
                <Share2 size={12} strokeWidth={2} />
                <span>
                  {copiedLink
                    ? isZh
                      ? "已复制链接"
                      : "LINK COPIED"
                    : isZh
                      ? "分享"
                      : "SHARE"}
                </span>
              </VrgButton>
            </div>
          </div>
        </header>

        {/* Duotone Feature Hero Plate */}
        <figure className="space-y-2">
          <VrgEditorialPlate
            kind="optics"
            label={isZh ? "OPTICS & HINGE // LAB PLATE" : "OPTICS & HINGE // LAB PLATE"}
          />
          <figcaption className="vrg-mono text-[11px] uppercase text-[var(--vrg-ink-muted)]">
            {isZh
              ? "图 / 实验室光学与钛合金转轴结构示意 · 独立实测非厂商渲染"
              : "ILLUSTRATION / SIGNAL WIRE HARDWARE LAB · INDEPENDENT TEST UNIT"}
          </figcaption>
        </figure>

        {/* Long-Form Feature Body (`Newsreader` Latin + `Noto Sans SC` CJK) */}
        <div className="vrg-editorial space-y-5 text-base text-[var(--vrg-ink-secondary)] sm:text-[17px]">
          <p>
            {isZh
              ? "把 Kino Fold 6 Pro 放进牛仔裤前袋的那一刻，你几乎察觉不到它是一台内置 7.9 英寸大屏的折叠设备。合上时 8.8mm 的机身厚度与 218 克配重，已经与传统旗舰直板机处于同一梯队；更关键的是，外屏 20:9 的自然纵横比让单手回消息和扫条码彻底告别逼仄感。"
              : "Slip the Kino Fold 6 Pro into a jeans pocket and it stops announcing itself as an engineering prototype. At 8.8mm folded and 218 grams, it sits shoulder-to-shoulder with standard flagships — and the natural 20:9 cover screen makes one-handed replies effortless."}
          </p>

          {/* Neon Left-Rule Pull Quote */}
          <blockquote
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderLeftColor: "var(--vrg-mint)",
              borderColor: "var(--vrg-border)",
            }}
            className="rounded-[2px] border border-l-4 p-5"
          >
            <p className="vrg-display text-2xl font-bold uppercase leading-snug text-[var(--vrg-ink)] sm:text-3xl">
              {isZh
                ? "“真正的分水岭不是更薄的毫米数，而是你再也不用为了大屏去迁就糟糕的续航。”"
                : "\"The real breakthrough isn't shaving a millimeter — it's never babying your battery just to enjoy a bigger canvas.\""}
            </p>
            <footer className="vrg-mono mt-2 text-xs font-bold uppercase text-[var(--vrg-mint-text)]">
              {isZh ? "// 实验室 14 天主力实测结论" : "// 14-DAY LAB VERDICT"}
            </footer>
          </blockquote>

          <p>
            {isZh
              ? "在我们的标准混合测试中（5G 通勤导航、40 分钟视频会议、高刷浏览与夜间 4K 拍摄），新型硅碳双电芯轻松撑过了 14 小时亮屏门槛。唯一的遗憾来自长焦镜头：白天色彩风格克制锐利，但暗光 5x 变焦下的降噪与锐化涂抹仍稍逊于主打影像的厚重直板机型。"
              : "Across our mixed rundown — 5G transit maps, a 40-minute video call, 120Hz reading, and evening 4K capture — the twin silicon-carbon cells sailed past 14 hours. The lone soft spot stays in the 5x telephoto, which over-sharpens fine grain once streetlights take over."}
          </p>
        </div>

        {/* Embedded Hardware Review Scorecard (`8.5 / 10`) */}
        <VrgScorecard data={featureScorecard} locale={locale} />

        {/* Coral-Inspired Reader Discussion Stream */}
        <section className="space-y-4 pt-2">
          <VrgSectionHeader
            title={isZh ? "读者热议" : "MOST DISCUSSED"}
            deck={
              isZh
                ? `${comments.length} 条评论 · 编辑室实时参与回复`
                : `${comments.length} comments · staff editors active in thread`
            }
            accent="uv"
            rightSlot={
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "rec", label: isZh ? "最高推荐" : "MOST REC'D" },
                    { id: "new", label: isZh ? "最新" : "NEWEST" },
                    { id: "staff", label: isZh ? "仅看编辑" : "STAFF" },
                  ] as const
                ).map((tab) => (
                  <VrgButton
                    key={tab.id}
                    size="sm"
                    variant={sortMode === tab.id ? "mint" : "outline"}
                    onClick={() => setSortMode(tab.id)}
                  >
                    {tab.label}
                  </VrgButton>
                ))}
              </div>
            }
          />

          {/* Comment Composer */}
          <form
            onSubmit={handlePostComment}
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border)",
            }}
            className="space-y-3 rounded-[2px] border p-4"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-[var(--vrg-ink-muted)]">
              <MessageSquare size={14} strokeWidth={2} />
              <span className="vrg-mono">
                {isZh ? "加入评测讨论" : "JOIN THE REVIEW THREAD"}
              </span>
            </div>
            <textarea
              rows={2}
              value={draftComment}
              onChange={(e) => setDraftComment(e.target.value)}
              placeholder={
                isZh
                  ? "你对 8.5 / 10 这个评分怎么看？留下你的看法..."
                  : "Agree with the 8.5 / 10 verdict? Drop your take..."
              }
              style={{
                backgroundColor: "var(--vrg-bg)",
                borderColor: "var(--vrg-border)",
                color: "var(--vrg-ink)",
              }}
              className="w-full resize-none rounded-[2px] border p-2.5 text-sm outline-none focus:border-[var(--vrg-mint)]"
            />
            <div className="flex justify-end">
              <VrgButton type="submit" size="sm" variant="uv">
                <Send size={12} strokeWidth={2} />
                <span>{isZh ? "发表评论" : "POST COMMENT"}</span>
              </VrgButton>
            </div>
          </form>

          {/* Comment List */}
          <div className="space-y-3">
            {displayedComments.map((c) => {
              const recced = Boolean(reccedIds[c.id]);
              return (
                <div
                  key={c.id}
                  style={{
                    backgroundColor: "var(--vrg-surface)",
                    borderColor: c.isStaff
                      ? "var(--vrg-uv)"
                      : "var(--vrg-border)",
                  }}
                  className="min-w-0 rounded-[2px] border p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink)]">
                        {c.author}
                      </span>
                      {c.role ? (
                        <VrgSlashBadge tone="uv">{c.role}</VrgSlashBadge>
                      ) : null}
                      <span className="vrg-mono text-[11px] uppercase text-[var(--vrg-ink-muted)]">
                        / {c.time}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setReccedIds((prev) => ({
                          ...prev,
                          [c.id]: !prev[c.id],
                        }))
                      }
                      style={{
                        backgroundColor: recced
                          ? "var(--vrg-mint)"
                          : "var(--vrg-bg)",
                        color: recced
                          ? "var(--vrg-mint-ink)"
                          : "var(--vrg-ink-muted)",
                        borderColor: recced
                          ? "var(--vrg-mint)"
                          : "var(--vrg-border)",
                      }}
                      className="vrg-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2 py-0.5 text-[11px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                    >
                      <ThumbsUp size={11} strokeWidth={2} />
                      <span>
                        {isZh ? "推荐" : "REC"} {c.recs + (recced ? 1 : 0)}
                      </span>
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--vrg-ink-secondary)]">
                    {c.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </VrgShell>
  );
}
