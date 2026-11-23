import { CheckCircle2, Code2, GitPullRequest, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import { ArcoButton, ArcoCard, ArcoTag, PrismArcMark } from "../primitives";

interface ReviewComment {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
  approved?: boolean;
}

const INITIAL_COMMENTS: ReviewComment[] = [
  {
    id: "rc-1",
    author: "Lin Yue",
    role: { zh: "设计系统负责人", en: "Design Systems Lead" },
    time: "14:12",
    text: {
      zh: "暗色模式主蓝 --arc-primary 已校准至 #6AA1FF 配 #09152E 深海墨，主按钮对比度达 7.04:1 (AAA)。",
      en: "Dark mode --arc-primary is calibrated to #6AA1FF with #09152E ink (7.04:1 AAA across primary buttons).",
    },
    approved: true,
  },
  {
    id: "rc-2",
    author: "Chen Ming",
    role: { zh: "前端架构师", en: "Staff Frontend" },
    time: "14:24",
    text: {
      zh: "已验证 mini/small/default 三档表格在 390px 视口均包裹 overflow-x-auto，无横向撑爆。",
      en: "Verified mini/small/default table densities inside overflow-x-auto with zero 390px overflow.",
    },
    approved: true,
  },
];

const TOKEN_ROWS = [
  { name: "--arc-primary", light: "#165DFF", dark: "#6AA1FF", ratio: "5.19 / 7.04" },
  { name: "--arc-bg-canvas", light: "#F7F8FA", dark: "#17171A", ratio: "15.18 / 16.11" },
  { name: "--arc-bg-surface", light: "#FFFFFF", dark: "#232324", ratio: "16.13 / 14.14" },
  { name: "--arc-ink-muted", light: "#556072", dark: "#A3A9B5", ratio: "5.73 / 6.08" },
  { name: "--arc-radius-xs", light: "2px", dark: "2px", ratio: "Controls" },
];

export default function ArcoContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<"tokens" | "changelog">("tokens");
  const [comments, setComments] = React.useState<ReviewComment[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = React.useState("");

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `rc-${Date.now()}`,
        author: isZh ? "当前评审员" : "Active Reviewer",
        role: { zh: "设计运维工程师", en: "Design Ops" },
        time: "14:36",
        text: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--arc-bg-surface)",
          borderColor: "var(--arc-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PrismArcMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "令牌发布评审中心 · v2.8.0" : "Token Release Review · v2.8.0"}
              </h1>
              <p className="text-xs text-[var(--arc-ink-muted)]">
                {isZh ? "棱镜云中台设计资产签发流" : "PrismCloud Design Asset Sign-Off"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ArcoTag tone="success">
              <GitPullRequest size={11} />
              <span>{isZh ? "2 项批准" : "2 Approved"}</span>
            </ArcoTag>
            <ArcoTag tone="primary">AA Verified</ArcoTag>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Token Spec & Changelog Inspector */}
          <ArcoCard className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--arc-border)] pb-3">
              <div className="flex items-center gap-1.5">
                <Code2 size={15} style={{ color: "var(--arc-primary-ink)" }} />
                <span className="text-sm font-semibold">
                  {isZh ? "发布契约核验面板" : "Release Token Contract"}
                </span>
              </div>
              <div className="flex gap-1.5">
                {(
                  [
                    { id: "tokens", zh: "令牌表", en: "Token Map" },
                    { id: "changelog", zh: "变更说明", en: "Changelog" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      backgroundColor:
                        activeTab === tab.id ? "var(--arc-primary-soft)" : "var(--arc-fill-2)",
                      color:
                        activeTab === tab.id
                          ? "var(--arc-primary-ink-soft)"
                          : "var(--arc-ink-secondary)",
                      borderRadius: "var(--arc-radius-xs)",
                    }}
                    className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                ))}
              </div>
            </div>

            {activeTab === "tokens" ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--arc-fill-1)",
                        borderColor: "var(--arc-border)",
                      }}
                      className="border-b text-[var(--arc-ink-muted)]"
                    >
                      <th className="px-3 py-2">{isZh ? "CSS 变量" : "CSS Variable"}</th>
                      <th className="px-3 py-2">{isZh ? "亮色" : "Light"}</th>
                      <th className="px-3 py-2">{isZh ? "暗色" : "Dark"}</th>
                      <th className="px-3 py-2">{isZh ? "对比度 / 角色" : "Contrast / Role"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--arc-border)]">
                    {TOKEN_ROWS.map((row) => (
                      <tr key={row.name}>
                        <td
                          style={{ fontFamily: "var(--arc-font-mono)" }}
                          className="px-3 py-2.5 font-semibold text-[var(--arc-primary-ink)]"
                        >
                          {row.name}
                        </td>
                        <td style={{ fontFamily: "var(--arc-font-mono)" }} className="px-3 py-2.5">
                          {row.light}
                        </td>
                        <td style={{ fontFamily: "var(--arc-font-mono)" }} className="px-3 py-2.5">
                          {row.dark}
                        </td>
                        <td
                          style={{ fontFamily: "var(--arc-font-mono)" }}
                          className="arc-tabular px-3 py-2.5 text-[var(--arc-ink-secondary)]"
                        >
                          {row.ratio}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
                <li
                  style={{
                    backgroundColor: "var(--arc-fill-1)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="p-3"
                >
                  <strong className="text-[var(--arc-ink)]">[Tokens] </strong>
                  {isZh
                    ? "统一四级灰阶 --arc-fill-1..4 在深色 #232324 表面的透明度梯度。"
                    : "Normalized 4-step gray fills (--arc-fill-1..4) across #232324 dark surfaces."}
                </li>
                <li
                  style={{
                    backgroundColor: "var(--arc-fill-1)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="p-3"
                >
                  <strong className="text-[var(--arc-ink)]">[A11y] </strong>
                  {isZh
                    ? "将所有可读次级标签迁移至 --arc-ink-muted，保障双极 >= 5.7:1 对比度。"
                    : "Routed legible metadata onto --arc-ink-muted (>= 5.7:1 in both modes)."}
                </li>
              </ul>
            )}
          </ArcoCard>

          {/* Right: Live Engineering Review Thread */}
          <ArcoCard className="flex flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--arc-border)] pb-3">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--arc-primary-ink)" }} />
                  <span>{isZh ? "研发评审讨论流" : "Engineering Sign-Off Thread"}</span>
                </h2>
                <span className="arc-tabular text-xs text-[var(--arc-ink-muted)]">
                  {comments.length} {isZh ? "条" : "notes"}
                </span>
              </div>

              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--arc-fill-1)",
                      borderColor: "var(--arc-border)",
                      borderRadius: "var(--arc-radius-sm)",
                    }}
                    className="arc-fade-up border p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-[var(--arc-ink)]">{c.author}</span>
                        <ArcoTag tone={c.approved ? "success" : "neutral"}>
                          {c.approved ? <CheckCircle2 size={10} /> : null}
                          <span>{c.role[locale]}</span>
                        </ArcoTag>
                      </div>
                      <span
                        style={{ fontFamily: "var(--arc-font-mono)" }}
                        className="arc-tabular text-[11px] text-[var(--arc-ink-muted)]"
                      >
                        {c.time}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--arc-ink-secondary)]">
                      {c.text[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handlePost}
              className="space-y-2 border-t border-[var(--arc-border)] pt-3"
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "补充你的评审意见或回滚检查项…"
                    : "Add a review note or rollout checklist item..."
                }
                style={{
                  backgroundColor: "var(--arc-fill-1)",
                  color: "var(--arc-ink)",
                  borderColor: "var(--arc-border-strong)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="arc-ctrl arc-focus w-full border p-2.5 text-xs placeholder:text-[var(--arc-ink-muted)]"
              />
              <div className="flex justify-end">
                <ArcoButton variant="primary" size="sm" type="submit">
                  <Send size={12} />
                  <span>{isZh ? "提交评审记录" : "Post Note"}</span>
                </ArcoButton>
              </div>
            </form>
          </ArcoCard>
        </div>
      </main>
    </div>
  );
}
