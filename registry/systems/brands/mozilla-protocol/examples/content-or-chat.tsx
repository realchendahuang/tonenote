import {
  Bookmark,
  Check,
  FileText,
  MessageSquarePlus,
  Quote,
  Scale,
  Send,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  MozButton,
  MozCard,
  MozEditorialIllustration,
  MozIcon,
  MozSlabStrip,
  MozTag,
  OpenWebCommonsMark,
} from "../primitives";

interface PolicyFootnote {
  id: string;
  code: string;
  title: { zh: string; en: string };
  detail: { zh: string; en: string };
  status: { zh: string; en: string };
}

const FOOTNOTES: PolicyFootnote[] = [
  {
    id: "fn-1",
    code: "STD-GPC-01",
    title: { zh: "全局隐私控制信号 (Sec-GPC)", en: "Global Privacy Control (Sec-GPC)" },
    detail: {
      zh: "浏览器在 HTTP 请求头中附带 Sec-GPC: 1，向站点声明用户拒绝数据出售与跨上下文广告共享。",
      en: "Browsers transmit a lightweight Sec-GPC: 1 header signaling enforceable opt-out of cross-context data sales.",
    },
    status: { zh: "W3C 隐私工作组草案", en: "W3C Privacy WG Draft" },
  },
  {
    id: "fn-2",
    code: "STD-TCP-04",
    title: { zh: "全面 Cookie 分区隔离", en: "Total Cookie Partitioning" },
    detail: {
      zh: "为每个一级站点建立独立 Cookie 罐，阻止同一广告网络跨站点拼凑完整浏览轨迹。",
      en: "Confines cookies into per-top-level-site jars so third-party embeds cannot stitch identity across domains.",
    },
    status: { zh: "默认已启用", en: "Enabled by Default" },
  },
  {
    id: "fn-3",
    code: "STD-RSS-09",
    title: { zh: "可移植开放订阅流", en: "Portable Open Syndication" },
    detail: {
      zh: "确保出版机构保留与读者的直接连接，不受封闭推荐算法的流量勒索或降权影响。",
      en: "Guarantees direct publisher-to-reader distribution immune to proprietary ranking algorithms.",
    },
    status: { zh: "开放宪章核心条款", en: "Core Charter Clause" },
  },
];

export default function MozillaProtocolContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNoteId, setActiveNoteId] = React.useState<string>(FOOTNOTES[0].id);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [comments, setComments] = React.useState<
    Array<{ id: string; author: string; body: string }>
  >([
    {
      id: "c-1",
      author: "Hana K. · Open Standards Fellow",
      body: isZh
        ? "把 Cookie 分区与可读的隐私审计仪表盘结合起来，比冗长的法律弹窗有效十倍。"
        : "Pairing per-site cookie partitioning with transparent audit counters beats cookie-banner fatigue tenfold.",
    },
  ]);

  const activeNote = FOOTNOTES.find((f) => f.id === activeNoteId) ?? FOOTNOTES[0];

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        author: isZh ? "你 · 社区读者" : "You · Commons Reader",
        body: cleaned,
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--moz-bg-canvas)",
        color: "var(--moz-ink)",
        fontFamily: "var(--moz-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Masthead Strip */}
        <div
          style={{ borderBottom: "2px solid var(--moz-border-strong)" }}
          className="flex flex-wrap items-center justify-between gap-3 pb-4"
        >
          <div className="flex items-center gap-2.5">
            <OpenWebCommonsMark className="h-8 w-8" />
            <div className="flex flex-wrap items-center gap-2">
              <MozTag tone="coral">{isZh ? "深度调查" : "INVESTIGATION"}</MozTag>
              <MozTag tone="violet">{isZh ? "第 42 期" : "ISSUE 42"}</MozTag>
            </div>
          </div>

          <MozButton
            variant={bookmarked ? "blue" : "secondary"}
            size="sm"
            onClick={() => setBookmarked((b) => !b)}
          >
            <MozIcon icon={bookmarked ? Check : Bookmark} size="xs" />
            {bookmarked
              ? isZh
                ? "已加入书签"
                : "Bookmarked"
              : isZh
                ? "收藏此报告"
                : "Save Report"}
          </MozButton>
        </div>

        {/* Two-Column Investigative Editorial Reader + Policy Footnote Sidebar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="min-w-0 space-y-5 lg:col-span-8">
            <div className="space-y-3">
              <h1 className="moz-slab-heading text-3xl font-bold sm:text-4xl">
                {isZh
                  ? "2026 独立网络现状报告：从隐秘追踪走向默认透明"
                  : "State of the Independent Web 2026: From Hidden Tracking to Default Transparency"}
              </h1>
              <div
                style={{ color: "var(--moz-ink-muted)", fontFamily: "var(--moz-font-mono)" }}
                className="flex flex-wrap items-center gap-3 text-xs font-semibold"
              >
                <span>{isZh ? "开放网络编辑部" : "By OpenWeb Commons Desk"}</span>
                <span>·</span>
                <span>{isZh ? "阅读约 6 分钟" : "6 min read"}</span>
                <span>·</span>
                <span>{isZh ? "附 3 条标准批注" : "3 Policy Citations"}</span>
              </div>
            </div>

            <MozCard accent="violet" className="overflow-hidden">
              <MozEditorialIllustration variant="manifesto" className="h-44 w-full" />
            </MozCard>

            <p
              style={{ color: "var(--moz-ink-secondary)" }}
              className="text-sm leading-7 sm:text-base"
            >
              {isZh
                ? "过去十年，网页广告生态在用户毫无察觉的后台编织了庞大的跨站身份图谱。如今，借助全面 Cookie 分区隔离与全局隐私控制协议，独立浏览器与开放出版社区正在证明：高性能阅读体验与零侵入隐私保护可以同时成立。"
                : "Over the last decade, invisible third-party scripts quietly wove cross-site identity graphs behind ordinary reading sessions. Today, Total Cookie Partitioning and Global Privacy Control prove that fast publishing and zero-surveillance defaults belong together."}
            </p>

            {/* Iconic Protocol Bold Black-Highlight Pull Quote */}
            <blockquote
              style={{
                backgroundColor: "var(--moz-bg-subtle)",
                borderLeft: "6px solid var(--moz-violet)",
                borderRadius: "var(--moz-radius-sm)",
              }}
              className="space-y-2.5 p-5"
            >
              <div className="flex items-center gap-2">
                <MozIcon icon={Quote} size="md" />
                <MozTag tone="violet">{isZh ? "核心论点" : "KEY FINDING"}</MozTag>
              </div>
              <p className="moz-slab-heading text-xl leading-snug font-bold sm:text-2xl">
                <MozSlabStrip tone="ink">
                  {isZh ? "当隐私保护成为默认出厂设置，" : "When privacy ships as the default,"}
                </MozSlabStrip>{" "}
                <MozSlabStrip tone="coral" className="mt-1">
                  {isZh ? "页面首屏加载速度反而提升了 31%。" : "page load speed jumps 31%."}
                </MozSlabStrip>
              </p>
              <footer style={{ color: "var(--moz-ink-muted)" }} className="text-xs font-semibold">
                — {isZh ? "开放网络实验室 2026 基准审计" : "OpenWeb Commons 2026 Field Benchmark"}
              </footer>
            </blockquote>

            <p
              style={{ color: "var(--moz-ink-secondary)" }}
              className="text-sm leading-7 sm:text-base"
            >
              {isZh
                ? "点击右侧任意政策编号卡片，可在不离开正文阅读流的前提下查阅标准草案状态与浏览器实现细则。我们也欢迎你在下方附议区提交所在社区的开放网络实践。"
                : "Select any policy citation card in the right margin to inspect W3C draft status and enforcement details without leaving the essay. Add your community note below to endorse the open charter."}
            </p>

            {/* Community Charter Endorsement & Comment Box */}
            <MozCard accent="blue" className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MozIcon icon={MessageSquarePlus} size="sm" />
                  <h2 className="moz-slab-heading text-lg font-bold">
                    {isZh ? "读者附议与实践笔记" : "Community Charter Notes"} ({comments.length})
                  </h2>
                </div>
                <MozTag tone="positive">
                  <MozIcon icon={ShieldCheck} size="xs" />
                  {isZh ? "无追踪留言" : "No Trackers"}
                </MozTag>
              </div>

              <div className="space-y-2.5">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--moz-bg-subtle)",
                      border: "1px solid var(--moz-border)",
                      borderRadius: "var(--moz-radius-sm)",
                    }}
                    className="space-y-1 p-3"
                  >
                    <div className="text-xs font-bold">{c.author}</div>
                    <p
                      style={{ color: "var(--moz-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {c.body}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handlePost} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "分享你的开放网络或防追踪实践…"
                      : "Add an open-web note or policy citation…"
                  }
                  style={{
                    backgroundColor: "var(--moz-bg-subtle)",
                    border: "2px solid var(--moz-border-strong)",
                    borderRadius: "var(--moz-radius-sm)",
                    color: "var(--moz-ink)",
                  }}
                  className="moz-input-ring h-10 min-w-0 flex-1 px-3 text-xs outline-none"
                />
                <MozButton type="submit" variant="violet" size="md">
                  <MozIcon icon={Send} size="xs" />
                  {isZh ? "发布附议" : "Post Note"}
                </MozButton>
              </form>
            </MozCard>
          </article>

          {/* Interactive Policy Footnote Sidebar */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <MozCard accent="coral" hardShadow className="space-y-3.5 p-4">
              <div className="flex items-center gap-2">
                <MozIcon icon={Scale} size="sm" />
                <h2 className="moz-slab-heading text-base font-bold">
                  {isZh ? "交互式政策与标准批注" : "Interactive Policy Citations"}
                </h2>
              </div>

              <div className="space-y-2">
                {FOOTNOTES.map((fn) => {
                  const isActive = fn.id === activeNote.id;
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => setActiveNoteId(fn.id)}
                      style={{
                        backgroundColor: isActive
                          ? "var(--moz-highlight-bg)"
                          : "var(--moz-bg-subtle)",
                        color: isActive ? "var(--moz-highlight-fg)" : "var(--moz-ink)",
                        border: "2px solid var(--moz-border-strong)",
                        borderRadius: "var(--moz-radius-sm)",
                      }}
                      className="moz-btn-motion moz-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-bold"
                    >
                      <span className="truncate">{isZh ? fn.title.zh : fn.title.en}</span>
                      <span
                        style={{ fontFamily: "var(--moz-font-mono)" }}
                        className="shrink-0 text-[10px] opacity-80"
                      >
                        {fn.code}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--moz-bg-subtle)",
                  border: "1px solid var(--moz-border)",
                  borderRadius: "var(--moz-radius-sm)",
                }}
                className="space-y-2 p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <MozTag tone="violet">{activeNote.code}</MozTag>
                  <span
                    style={{ color: "var(--moz-positive-ink)" }}
                    className="text-[11px] font-bold"
                  >
                    {isZh ? activeNote.status.zh : activeNote.status.en}
                  </span>
                </div>
                <div className="text-xs font-bold">
                  {isZh ? activeNote.title.zh : activeNote.title.en}
                </div>
                <p
                  style={{ color: "var(--moz-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {isZh ? activeNote.detail.zh : activeNote.detail.en}
                </p>
              </div>
            </MozCard>

            <MozCard accent="ink" className="space-y-2.5 p-4">
              <div className="flex items-center gap-2 text-xs font-bold">
                <MozIcon icon={FileText} size="xs" />
                <span>{isZh ? "本期公开数据摘要" : "Open Dataset Summary"}</span>
              </div>
              <div className="moz-tabular grid grid-cols-2 gap-2 text-xs">
                <div
                  style={{
                    backgroundColor: "var(--moz-bg-subtle)",
                    borderRadius: "var(--moz-radius-xs)",
                  }}
                  className="p-2.5"
                >
                  <div style={{ color: "var(--moz-ink-muted)" }}>{isZh ? "样本网站" : "Sites"}</div>
                  <div className="moz-slab-heading text-lg font-bold">1,200</div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--moz-bg-subtle)",
                    borderRadius: "var(--moz-radius-xs)",
                  }}
                  className="p-2.5"
                >
                  <div style={{ color: "var(--moz-ink-muted)" }}>
                    {isZh ? "平均提速" : "Speedup"}
                  </div>
                  <div
                    style={{ color: "var(--moz-violet-ink)" }}
                    className="moz-slab-heading text-lg font-bold"
                  >
                    +31%
                  </div>
                </div>
              </div>
            </MozCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
