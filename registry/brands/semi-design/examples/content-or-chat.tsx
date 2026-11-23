import * as React from "react";
import { Check, Copy, MessageSquare, Palette, Send, Sparkles, Terminal } from "lucide-react";
import {
  getSemiSkinClass,
  OrbitMark,
  SEMI_SKINS,
  SemiButton,
  SemiCard,
  SemiIcon,
  type SemiSkinId,
  SemiSkinSwitcher,
  SemiTag,
} from "../primitives";

interface ReviewComment {
  id: string;
  author: string;
  role: string;
  skinRef: SemiSkinId;
  text: { zh: string; en: string };
  time: { zh: string; en: string };
}

const INITIAL_COMMENTS: ReviewComment[] = [
  {
    id: "c-1",
    author: "Zhou Kai",
    role: "Design Systems",
    skinRef: "default",
    text: {
      zh: "已确认 Default 皇家蓝在亮色 #ffffff 与暗色 #232429 上的按钮对比度均满足 WCAG AA/AAA。",
      en: "Verified Default Royal Blue contrast against both #ffffff light cards and #232429 dark surfaces.",
    },
    time: { zh: "18 分钟前", en: "18m ago" },
  },
  {
    id: "c-2",
    author: "Han Lu",
    role: "Frontend Infra",
    skinRef: "teal",
    text: {
      zh: "Feishu Teal 仅覆盖主强调变量，四级半透明填充色阶零改动，CSS 包体增量 < 0.8 KB。",
      en: "Feishu Teal overrides only primary tokens while keeping all 4 translucent fills intact (< 0.8 KB CSS).",
    },
    time: { zh: "6 分钟前", en: "6m ago" },
  },
];

export default function SemiContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [skin, setSkin] = React.useState<SemiSkinId>("default");
  const [comments, setComments] = React.useState<ReviewComment[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = React.useState("");
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

  const activeSkin = SEMI_SKINS.find((s) => s.id === skin) ?? SEMI_SKINS[0];

  const tokenRows = [
    {
      name: "--smi-primary",
      light: activeSkin.lightHex,
      dark: activeSkin.darkHex,
      usage: isZh ? "主按钮、选中复选框、活跃导航" : "Primary CTA, checkboxes, active tabs",
    },
    {
      name: "--smi-fill-0",
      light: "rgba(46,50,56,0.05)",
      dark: "rgba(255,255,255,0.06)",
      usage: isZh ? "表格行悬停与输入框底槽" : "Table hover & input resting well",
    },
    {
      name: "--smi-fill-1",
      light: "rgba(46,50,56,0.08)",
      dark: "rgba(255,255,255,0.10)",
      usage: isZh ? "三级透明按钮与中性标签" : "Tertiary buttons & neutral tags",
    },
    {
      name: "--smi-fill-3",
      light: "rgba(46,50,56,0.13)",
      dark: "rgba(255,255,255,0.19)",
      usage: isZh ? "按压态与紧凑筛选块" : "Active press & compact filter chips",
    },
    {
      name: "--smi-radius-sm",
      light: "4px",
      dark: "4px",
      usage: isZh ? "按钮、输入框与分段器倒角" : "Buttons, inputs & segmented controls",
    },
  ];

  const handleCopy = (tokenName: string) => {
    setCopiedToken(tokenName);
    window.setTimeout(() => setCopiedToken(null), 1400);
  };

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: isZh ? "当前评审员" : "You",
        role: "DSM Reviewer",
        skinRef: skin,
        text: { zh: cleaned, en: cleaned },
        time: { zh: "刚刚", en: "Just now" },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className={`${getSemiSkinClass(skin)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8`}
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Studio Header */}
        <SemiCard className="p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-2.5">
              <OrbitMark className="h-7 w-7" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-base font-bold text-[var(--smi-ink)]">
                    {isZh ? "DSM 多皮肤令牌工作台" : "DSM Multi-Skin Token Studio"}
                  </h1>
                  <SemiTag tone="primary" dot>
                    {activeSkin.label[locale]}
                  </SemiTag>
                </div>
                <p className="text-xs text-[var(--smi-ink-muted)]">
                  {isZh
                    ? "在线切换 Default / Feishu Teal / Studio Indigo 皮肤包并同步评审研发交付说明"
                    : "Preview Default, Feishu Teal, and Studio Indigo token packs alongside handoff sign-off notes"}
                </p>
              </div>
            </div>
            <SemiSkinSwitcher skin={skin} onChange={setSkin} locale={locale} />
          </div>
        </SemiCard>

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left: Live Token Table & Component Preview */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <SemiCard className="overflow-hidden">
              <div
                style={{
                  backgroundColor: "var(--smi-fill-0)",
                  borderColor: "var(--smi-border)",
                }}
                className="flex items-center justify-between border-b px-4 py-2.5"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-ink)]">
                  <SemiIcon icon={Terminal} size="xs" className="text-[var(--smi-primary)]" />
                  <span>{isZh ? "当前皮肤语义变量映射" : "Resolved Semantic Token Map"}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--smi-font-mono)" }}
                  className="text-[11px] font-semibold text-[var(--smi-ink-muted)]"
                >
                  {activeSkin.className || ":root"}
                </span>
              </div>

              <div className="divide-y divide-[var(--smi-border)]">
                {tokenRows.map((row) => (
                  <div
                    key={row.name}
                    className="smi-ctrl flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs hover:bg-[var(--smi-fill-0)]"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-2">
                        <code
                          style={{ fontFamily: "var(--smi-font-mono)" }}
                          className="font-semibold text-[var(--smi-primary)]"
                        >
                          {row.name}
                        </code>
                        <button
                          type="button"
                          onClick={() => handleCopy(row.name)}
                          aria-label={`Copy ${row.name}`}
                          className="cursor-pointer text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
                        >
                          <SemiIcon icon={copiedToken === row.name ? Check : Copy} size="xs" />
                        </button>
                      </div>
                      <div className="text-[11px] text-[var(--smi-ink-muted)]">{row.usage}</div>
                    </div>
                    <div
                      style={{ fontFamily: "var(--smi-font-mono)" }}
                      className="flex shrink-0 items-center gap-2 text-[11px]"
                    >
                      <span
                        style={{
                          backgroundColor: "var(--smi-fill-1)",
                          borderRadius: "var(--smi-radius-xs)",
                        }}
                        className="px-2 py-0.5 text-[var(--smi-ink)]"
                      >
                        L: {row.light}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--smi-fill-1)",
                          borderRadius: "var(--smi-radius-xs)",
                        }}
                        className="px-2 py-0.5 text-[var(--smi-ink-secondary)]"
                      >
                        D: {row.dark}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SemiCard>

            {/* Live Component Reaction Sandbox */}
            <SemiCard className="space-y-3.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-ink)]">
                  <SemiIcon icon={Palette} size="xs" className="text-[var(--smi-primary)]" />
                  <span>{isZh ? "皮肤即时响应画布" : "Live Skin Preview Surface"}</span>
                </span>
                <SemiTag tone="success">{isZh ? "热更新零重绘" : "Instant Token Swap"}</SemiTag>
              </div>
              <div
                style={{
                  backgroundColor: "var(--smi-fill-0)",
                  borderRadius: "var(--smi-radius-sm)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 p-3.5"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[var(--smi-ink)]">
                    {isZh
                      ? `OrbitAdmin · ${activeSkin.label.zh} 预览模块`
                      : `OrbitAdmin · ${activeSkin.label.en} Module`}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <SemiTag tone="primary" dot>
                      {isZh ? "已绑定主题" : "Skin Bound"}
                    </SemiTag>
                    <SemiTag tone="neutral">4px Controls</SemiTag>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <SemiButton variant="secondary" size="sm">
                    {isZh ? "导出 JSON" : "Export JSON"}
                  </SemiButton>
                  <SemiButton variant="primary" size="sm">
                    <SemiIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "发布至全租户" : "Publish Skin"}</span>
                  </SemiButton>
                </div>
              </div>
            </SemiCard>
          </div>

          {/* Right: Engineering Handoff Review Thread */}
          <SemiCard className="flex min-w-0 flex-col gap-4 p-4 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[var(--smi-border)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-ink)]">
                <SemiIcon icon={MessageSquare} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "研发交付评审流" : "Design-to-Code Review Thread"}</span>
              </span>
              <SemiTag tone="neutral">{comments.length}</SemiTag>
            </div>

            <div className="space-y-3">
              {comments.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="smi-fade-up space-y-1.5 p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[var(--smi-ink)]">{item.author}</span>
                      <span className="text-[11px] text-[var(--smi-ink-muted)]">{item.role}</span>
                    </div>
                    <span className="text-[10.5px] text-[var(--smi-ink-muted)]">
                      {item.time[locale]}
                    </span>
                  </div>
                  <p className="leading-relaxed text-[var(--smi-ink-secondary)]">
                    {item.text[locale]}
                  </p>
                  <div className="pt-0.5">
                    <SemiTag tone="primary">{item.skinRef}</SemiTag>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handlePost} className="space-y-2 border-t border-[var(--smi-border)] pt-3">
              <label htmlFor="smi-review-note" className="block text-[11px] font-semibold text-[var(--smi-ink-muted)]">
                {isZh ? "附加当前皮肤评审意见" : "Add handoff note for active skin"}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="smi-review-note"
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={isZh ? "输入对比度或间距评审结论…" : "Type contrast or spacing note…"}
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderColor: "var(--smi-border-strong)",
                    borderRadius: "var(--smi-radius-sm)",
                    color: "var(--smi-ink)",
                  }}
                  className="smi-ctrl smi-input-focus min-w-0 flex-1 border px-3 py-1.5 text-xs outline-none"
                />
                <SemiButton type="submit" variant="primary" size="sm">
                  <SemiIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送" : "Post"}</span>
                </SemiButton>
              </div>
            </form>
          </SemiCard>
        </div>
      </div>
    </div>
  );
}
