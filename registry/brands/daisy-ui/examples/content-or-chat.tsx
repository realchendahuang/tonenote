import { BookOpen, MessageSquare, Send, Terminal } from "lucide-react";
import * as React from "react";
import {
  CORE_ROLE_LABELS,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyChatBubble,
  DsyIcon,
  DsyMockupCode,
  DsyRoleSwitcher,
  PetalMark,
  type DsyCodeLine,
  type DsyCoreRole,
} from "../primitives";

interface ChatMessage {
  id: string;
  align: "start" | "end";
  tone: DsyCoreRole;
  author: string;
  time: string;
  footer: string;
  text: { zh: string; en: string };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    align: "start",
    tone: "neutral",
    author: "Lin · Design Ops",
    time: "14:20",
    footer: "Seen",
    text: {
      zh: "Tailwind v4 升级后，我们还能一行切换整个工作区的语义色吗？",
      en: "After upgrading to Tailwind v4, can we still swap semantic color roles across the workspace in one line?",
    },
  },
  {
    id: "msg-2",
    align: "end",
    tone: "primary",
    author: "PetalKit Bot",
    time: "14:21",
    footer: "Delivered · AA 6.46:1",
    text: {
      zh: "完全可以！所有组件绑定 --dsy-primary / --dsy-base-100..300 变量，切换亮暗或角色无需改动任何 JSX。",
      en: "Yes! Every component binds to --dsy-primary and --dsy-base-100..300 tokens, so polarity and role swaps require zero JSX edits.",
    },
  },
  {
    id: "msg-3",
    align: "start",
    tone: "accent",
    author: "Mina · Frontend",
    time: "14:22",
    footer: "Verified in Dark Mode",
    text: {
      zh: "薄荷青 accent 在暗色模式下自动切换深色文字 --dsy-ink-on-accent，对比度高达 8.92:1！",
      en: "Aqua-mint accent automatically pairs with deep --dsy-ink-on-accent in dark mode for 8.92:1 contrast!",
    },
  },
];

const RELEASE_ROWS = [
  {
    version: "5.2.0",
    date: "2026-10-18",
    role: "primary" as const,
    change: {
      zh: "原生 Tailwind v4 CSS-first @plugin 主题声明与三阶 base 表面校验",
      en: "Native Tailwind v4 CSS-first @plugin themes and 3-tier base surface checks",
    },
    size: "0 kB JS",
  },
  {
    version: "5.1.4",
    date: "2026-09-02",
    role: "secondary" as const,
    change: {
      zh: "新增软底徽章 soft 变体与高对比度洋红珊瑚角色校色",
      en: "Added soft badge variant and AA-calibrated magenta-coral secondary role",
    },
    size: "0 kB JS",
  },
  {
    version: "5.0.0",
    date: "2026-07-11",
    role: "accent" as const,
    change: {
      zh: "引入模块化圆角令牌 radius-box / radius-field / radius-selector",
      en: "Introduced modular corner tokens: radius-box, radius-field, and radius-selector",
    },
    size: "0 kB JS",
  },
];

export default function DaisyUiContentChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [replyRole, setReplyRole] = React.useState<DsyCoreRole>("secondary");
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [docTab, setDocTab] = React.useState<"theme" | "bubble">("theme");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    const roleMeta = CORE_ROLE_LABELS[replyRole];
    const nextMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      align: "end",
      tone: replyRole,
      author: isZh ? "你 (语义发信)" : "You (Semantic Post)",
      time: "14:25",
      footer: isZh ? `已发送 · ${roleMeta.zh}` : `Sent · ${roleMeta.en}`,
      text: { zh: cleaned, en: cleaned },
    };
    setMessages((prev) => [...prev, nextMsg]);
    setDraft("");
  };

  const snippetLines: DsyCodeLine[] =
    docTab === "theme"
      ? [
          { prefix: "1", code: `@import "tailwindcss";` },
          {
            prefix: "2",
            code: `@plugin "petalkit" { themes: light --default, dark --prefersdark; }`,
            highlight: "primary",
          },
          { prefix: "3", code: `/* Base ladder: base-100 / base-200 / base-300 */` },
          {
            prefix: "4",
            code: `--dsy-radius-box: 12px; --dsy-radius-field: 8px;`,
            highlight: "accent",
          },
        ]
      : [
          { prefix: "1", code: `<div class="chat chat-end">` },
          {
            prefix: "2",
            code: `  <div class="chat-bubble chat-bubble-${replyRole}">`,
            highlight: replyRole === "accent" ? "accent" : "primary",
          },
          { prefix: "3", code: `    WCAG AA semantic reply bubble` },
          { prefix: "4", code: `  </div></div>` },
        ];

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <PetalMark className="h-8 w-8" />
            <div>
              <h1 className="text-[18px] font-extrabold tracking-[-0.02em]">
                {isZh ? "组件文档、对话气泡与版本日志" : "Component Docs, Chat Mockups & Changelog"}
              </h1>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12.5px]">
                {isZh
                  ? "选择气泡角色发送实时消息，并浏览 Tailwind v4 语义配置片段。"
                  : "Pick a bubble role to post live messages and inspect Tailwind v4 semantic recipes."}
              </p>
            </div>
          </div>
          <DsyBadge tone={replyRole} variant="soft" mono>
            <DsyIcon icon={MessageSquare} size="xs" />
            <span>chat-bubble-{replyRole}</span>
          </DsyBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Chat Bubble Playground */}
          <DsyCard
            className="lg:col-span-6"
            eyebrow={isZh ? "经典对话气泡演练场" : "SIGNATURE CHAT BUBBLE PLAYGROUND"}
            title={isZh ? "语义色气泡即时发信" : "Live Semantic Chat Bubbles"}
          >
            <div className="space-y-4">
              <div
                style={{
                  backgroundColor: "var(--dsy-base-200)",
                  borderColor: "var(--dsy-border)",
                  borderRadius: "var(--dsy-radius-box)",
                }}
                className="space-y-3.5 border p-4"
              >
                {messages.map((msg) => (
                  <DsyChatBubble
                    key={msg.id}
                    align={msg.align}
                    tone={msg.tone}
                    author={msg.author}
                    time={msg.time}
                    footer={msg.footer}
                    message={isZh ? msg.text.zh : msg.text.en}
                  />
                ))}
              </div>

              <div className="space-y-2.5">
                <div
                  style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                  className="text-[11px] font-semibold uppercase"
                >
                  {isZh ? "下一条气泡语义色" : "NEXT BUBBLE SEMANTIC ROLE"}
                </div>
                <DsyRoleSwitcher value={replyRole} onChange={setReplyRole} locale={locale} />
              </div>

              <form onSubmit={handleSend} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入一条语义测试消息并回车发送..."
                      : "Write a semantic reply and press send..."
                  }
                  aria-label={isZh ? "对话消息输入框" : "Chat reply input"}
                  style={{
                    height: "var(--dsy-control-h)",
                    backgroundColor: "var(--dsy-base-100)",
                    color: "var(--dsy-ink)",
                    borderColor: "var(--dsy-border-strong)",
                    borderRadius: "var(--dsy-radius-field)",
                  }}
                  className="dsy-ctrl dsy-focus min-w-0 flex-1 border px-3 text-[13px] outline-none"
                />
                <DsyButton tone={replyRole} variant="solid" type="submit">
                  <DsyIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送气泡" : "Send Bubble"}</span>
                </DsyButton>
              </form>
            </div>
          </DsyCard>

          {/* Documentation Snippets & Release Table */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <DsyCard
              eyebrow={isZh ? "语义接入指南" : "SEMANTIC SETUP GUIDE"}
              title={isZh ? "Tailwind v4 插件与组件样机代码" : "Tailwind v4 Plugin & Bubble Recipe"}
              action={
                <div className="flex gap-1.5">
                  <DsyButton
                    tone="primary"
                    variant={docTab === "theme" ? "solid" : "soft"}
                    size="sm"
                    onClick={() => setDocTab("theme")}
                  >
                    <DsyIcon icon={Terminal} size="xs" />
                    <span>@plugin</span>
                  </DsyButton>
                  <DsyButton
                    tone={replyRole}
                    variant={docTab === "bubble" ? "solid" : "soft"}
                    size="sm"
                    onClick={() => setDocTab("bubble")}
                  >
                    <DsyIcon icon={BookOpen} size="xs" />
                    <span>{isZh ? "气泡标记" : "Markup"}</span>
                  </DsyButton>
                </div>
              }
            >
              <DsyMockupCode
                title={docTab === "theme" ? "styles/petalkit.css" : "components/chat.html"}
                lines={snippetLines}
                locale={locale}
              />
            </DsyCard>

            <DsyCard
              eyebrow={isZh ? "版本变更记录" : "RELEASE LEDGER"}
              title={isZh ? "语义主题系统迭代日志" : "Semantic Theme Changelog"}
            >
              <div
                style={{
                  borderColor: "var(--dsy-border)",
                  borderRadius: "var(--dsy-radius-field)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[460px] border-collapse text-left text-[12.5px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--dsy-base-200)",
                        borderColor: "var(--dsy-border)",
                        color: "var(--dsy-ink-muted)",
                      }}
                      className="border-b font-mono text-[11px] uppercase"
                    >
                      <th className="px-3 py-2 font-semibold">{isZh ? "版本" : "Ver"}</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "更新摘要" : "Summary"}</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "体积" : "JS"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RELEASE_ROWS.map((row) => (
                      <tr
                        key={row.version}
                        style={{ borderColor: "var(--dsy-divider)" }}
                        className="border-b last:border-b-0"
                      >
                        <td className="px-3 py-2.5 whitespace-nowrap">
                          <DsyBadge tone={row.role} variant="soft" mono>
                            v{row.version}
                          </DsyBadge>
                        </td>
                        <td style={{ color: "var(--dsy-ink-secondary)" }} className="px-3 py-2.5">
                          {isZh ? row.change.zh : row.change.en}
                        </td>
                        <td
                          style={{
                            color: "var(--dsy-ink-muted)",
                            fontFamily: "var(--dsy-font-mono)",
                          }}
                          className="dsy-tabular px-3 py-2.5 whitespace-nowrap"
                        >
                          {row.size}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DsyCard>
          </div>
        </div>
      </div>
    </div>
  );
}
