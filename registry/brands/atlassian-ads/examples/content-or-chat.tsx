import { CheckCircle2, FileText, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  AdsBanner,
  AdsButton,
  AdsIcon,
  AdsLozenge,
  AdsSurface,
  RelaySprintMark,
} from "../primitives";

const WIKI_PAGES = [
  {
    id: "rfc09",
    title: { zh: "RFC-09 · 表面海拔令牌统一", en: "RFC-09 · Surface Elevation Tokens" },
  },
  { id: "rfc10", title: { zh: "RFC-10 · 看板乐观锁同步", en: "RFC-10 · Optimistic Board Sync" } },
  { id: "rfc11", title: { zh: "RFC-11 · 自动化规则沙箱", en: "RFC-11 · Automation Rule Sandbox" } },
] as const;

export default function AtlassianContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activePage, setActivePage] = React.useState<"rfc09" | "rfc10" | "rfc11">("rfc09");
  const [approved, setApproved] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [comments, setComments] = React.useState([
    {
      author: "Yue Lin",
      time: "10:14",
      body: isZh
        ? "已核对暗色模式下的 --ads-bg-raised 与 --ads-bg-overlay 对比度，均超过 6:1。"
        : "Verified contrast on --ads-bg-raised and --ads-bg-overlay in dark mode; all pairs exceed 6:1.",
    },
  ]);

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setComments((prev) => [
      ...prev,
      { author: "You", time: isZh ? "刚刚" : "Just now", body: draft.trim() },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left Wiki Page Tree */}
        <AdsSurface elevation="default" className="min-w-0 space-y-2 p-3 lg:col-span-4">
          <div className="flex items-center gap-2 border-b border-[var(--ads-border)] pb-2.5">
            <RelaySprintMark className="h-6 w-6" />
            <span className="text-xs font-bold">
              {isZh ? "工程架构知识库" : "Engineering Wiki Space"}
            </span>
          </div>
          <div className="space-y-1">
            {WIKI_PAGES.map((page) => {
              const isAct = page.id === activePage;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => setActivePage(page.id)}
                  style={{
                    backgroundColor: isAct ? "var(--ads-blue-soft)" : "transparent",
                    color: isAct ? "var(--ads-blue-ink)" : "var(--ads-ink-secondary)",
                    borderRadius: "var(--ads-radius-xs)",
                  }}
                  className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-semibold"
                >
                  <AdsIcon icon={FileText} size="xs" />
                  <span className="truncate">{page.title[locale]}</span>
                </button>
              );
            })}
          </div>
        </AdsSurface>

        {/* Right Structured RFC Document & Comments */}
        <AdsSurface elevation="default" className="min-w-0 space-y-4 p-5 lg:col-span-8">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--ads-border)] pb-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <AdsLozenge appearance={approved ? "success" : "inprogress"} isBold>
                  {approved
                    ? isZh
                      ? "已签核 APPROVED"
                      : "APPROVED"
                    : isZh
                      ? "评审中 IN REVIEW"
                      : "IN REVIEW"}
                </AdsLozenge>
                <AdsLozenge appearance="new">RFC</AdsLozenge>
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {WIKI_PAGES.find((p) => p.id === activePage)?.title[locale]}
              </h1>
            </div>
            <AdsButton
              variant={approved ? "default" : "primary"}
              size="sm"
              onClick={() => setApproved((v) => !v)}
            >
              <AdsIcon icon={CheckCircle2} size="xs" />
              <span>
                {approved
                  ? isZh
                    ? "撤销签核"
                    : "Revoke Approval"
                  : isZh
                    ? "批准 RFC"
                    : "Approve RFC"}
              </span>
            </AdsButton>
          </div>

          <AdsBanner
            tone="info"
            title={isZh ? "架构决策摘要 (ADR)" : "Architecture Decision Record"}
          >
            {isZh
              ? "所有工作区卡片必须通过四级语义海拔令牌（sunken / default / raised / overlay）声明层级，禁止在组件中硬编码白色背景与临时阴影。"
              : "All workspace surfaces must reference semantic elevation tokens (sunken, default, raised, overlay) rather than hardcoded white fills or ad-hoc shadows."}
          </AdsBanner>

          <div
            style={{ color: "var(--ads-ink-secondary)" }}
            className="space-y-2 text-xs leading-relaxed"
          >
            <p>
              {isZh
                ? "1. 看板泳道固定采用 --ads-bg-sunken，与 --ads-bg-raised 任务卡片形成稳定视觉纵深；暗色模式通过亮度阶梯替代强黑色阴影。"
                : "1. Kanban columns anchor on --ads-bg-sunken so --ads-bg-raised issue cards lift cleanly without heavy drop shadows in dark mode."}
            </p>
            <p>
              {isZh
                ? "2. 所有状态徽章统一收敛为 6 种语义 Lozenge，支持 Subtle 浅底与 Bold 高饱和双模式并确保文本对比度 >= 4.5:1。"
                : "2. Status indicators consolidate into six semantic Lozenge appearances with verified >= 4.5:1 text contrast across Subtle and Bold modes."}
            </p>
          </div>

          {/* Inline Comment Thread */}
          <div className="space-y-3 border-t border-[var(--ads-border)] pt-4">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <AdsIcon icon={MessageSquare} size="xs" />
              <span>
                {isZh ? `评审讨论 (${comments.length})` : `Review Comments (${comments.length})`}
              </span>
            </div>

            <div className="space-y-2">
              {comments.map((c, idx) => (
                <AdsSurface key={`${c.author}-${idx}`} elevation="sunken" className="space-y-1 p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold">{c.author}</span>
                    <span
                      style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                    >
                      {c.time}
                    </span>
                  </div>
                  <p
                    style={{ color: "var(--ads-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {c.body}
                  </p>
                </AdsSurface>
              ))}
            </div>

            <form onSubmit={handleComment} className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--ads-bg)",
                  border: "1.5px solid var(--ads-border-strong)",
                  borderRadius: "var(--ads-radius-sm)",
                }}
                className="ads-input-shell min-w-0 flex-1 px-2.5 py-1.5"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={isZh ? "发表 RFC 评审意见…" : "Add an RFC review comment…"}
                  style={{ color: "var(--ads-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <AdsButton type="submit" variant="primary" size="md">
                <AdsIcon icon={Send} size="xs" />
                <span>{isZh ? "发布评论" : "Comment"}</span>
              </AdsButton>
            </form>
          </div>
        </AdsSurface>
      </div>
    </div>
  );
}
