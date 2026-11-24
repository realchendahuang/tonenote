import { MessageSquare, Send, Terminal } from "lucide-react";
import * as React from "react";
import {
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyChatBubble,
  DsyIcon,
  DsyMockupCode,
  DsyRoleSwitcher,
  PetalMark,
  type DsyCoreRole,
} from "../primitives";

interface ChatEntry {
  id: string;
  side: "start" | "end";
  role: DsyCoreRole;
  author: string;
  time: string;
  text: { zh: string; en: string };
}

const INITIAL_CHATS: ChatEntry[] = [
  {
    id: "c1",
    side: "start",
    role: "neutral",
    author: "Hannah",
    time: "10:12",
    text: {
      zh: "升级 Tailwind v4 后，我需要保留 tailwind.config.js 吗？",
      en: "After upgrading to Tailwind v4, do I still need tailwind.config.js?",
    },
  },
  {
    id: "c2",
    side: "end",
    role: "primary",
    author: "Leo",
    time: "10:13",
    text: {
      zh: '完全不需要！直接在主 CSS 文件里写一行 @plugin "petalkit"，所有内置主题即刻生效。',
      en: 'Not at all! Just add @plugin "petalkit" directly in your main CSS file and all themes activate.',
    },
  },
  {
    id: "c3",
    side: "start",
    role: "accent",
    author: "Hannah",
    time: "10:14",
    text: {
      zh: "太清爽了，我们团队刚把自定义品牌主题也迁移到了 OKLCH 变量。",
      en: "Super clean — we just migrated our custom brand theme to OKLCH variables too.",
    },
  },
];

const RELEASES = [
  {
    version: "5.2.0",
    date: "2026-11-18",
    tag: "primary" as DsyCoreRole,
    note: {
      zh: "新增 Tailwind v4 原生 @plugin 主题声明与 6 款高可读配色预设。",
      en: "Added native Tailwind v4 @plugin theme syntax and 6 calibrated theme presets.",
    },
  },
  {
    version: "5.1.4",
    date: "2026-10-29",
    tag: "accent" as DsyCoreRole,
    note: {
      zh: "优化 chat-bubble 尖角渲染与 mockup-browser 移动端自适应宽度。",
      en: "Refined chat-bubble tail geometry and responsive mockup-browser toolbars.",
    },
  },
  {
    version: "5.1.0",
    date: "2026-10-04",
    tag: "secondary" as DsyCoreRole,
    note: {
      zh: "推出 diff 对比滑块与 list 列表组件，支持纯 CSS 零运行时交互。",
      en: "Introduced pure-CSS diff slider and list components with zero runtime JS.",
    },
  },
];

export default function DaisyUiContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [replyRole, setReplyRole] = React.useState<DsyCoreRole>("primary");
  const [chats, setChats] = React.useState<ChatEntry[]>(INITIAL_CHATS);
  const [draft, setDraft] = React.useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setChats((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        side: "end",
        role: replyRole,
        author: isZh ? "你" : "You",
        time: isZh ? "刚刚" : "Just now",
        text: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PetalMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-extrabold tracking-[-0.025em] sm:text-xl">
                {isZh ? "对话气泡演练场与 Tailwind v4 指南" : "Chat Playground & Tailwind v4 Guide"}
              </h1>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-xs">
                {isZh
                  ? "选择回复角色发送即时对话气泡，并查阅 Tailwind CSS v4 零配置接入示例。"
                  : "Send live chat bubbles in any theme role alongside copyable Tailwind v4 setup docs."}
              </p>
            </div>
          </div>
          <DsyBadge tone={replyRole} variant="soft" dot>
            Tailwind CSS v4
          </DsyBadge>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Chat Bubbles Playground */}
          <DsyCard
            title={isZh ? "社区实时问答气泡" : "Live Community Chat"}
            action={<MessageSquare size={15} style={{ color: "var(--dsy-primary-ink)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="space-y-3">
                {chats.map((c) => (
                  <DsyChatBubble
                    key={c.id}
                    align={c.side}
                    tone={c.role}
                    author={c.author}
                    time={c.time}
                    message={c.text[locale]}
                  />
                ))}
              </div>

              <div
                style={{ borderColor: "var(--dsy-divider)" }}
                className="space-y-3 border-t pt-3.5"
              >
                <DsyRoleSwitcher value={replyRole} onChange={setReplyRole} locale={locale} />
                <form onSubmit={handleSend} className="flex items-center gap-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "输入一条消息并发送彩色气泡…"
                        : "Type a message to send a themed bubble…"
                    }
                    style={{
                      backgroundColor: "var(--dsy-base-200)",
                      borderColor: "var(--dsy-border-strong)",
                      color: "var(--dsy-ink)",
                      borderRadius: "var(--dsy-radius-field)",
                    }}
                    className="dsy-focus h-9 min-w-0 flex-1 border px-3 text-xs outline-none"
                  />
                  <DsyButton type="submit" tone={replyRole} size="sm">
                    <DsyIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送" : "Send"}</span>
                  </DsyButton>
                </form>
              </div>
            </div>
          </DsyCard>

          {/* Right: Tailwind v4 @plugin Setup & Release Notes */}
          <div className="space-y-5 lg:col-span-6">
            <DsyCard
              title={isZh ? "Tailwind v4 CSS-First 接入" : "Tailwind v4 CSS-First Setup"}
              action={<Terminal size={15} style={{ color: "var(--dsy-accent-ink)" }} />}
            >
              <DsyMockupCode
                locale={locale}
                title="src/app.css"
                lines={[
                  { prefix: "1", code: '@import "tailwindcss";', highlight: "accent" },
                  { prefix: "2", code: '@plugin "petalkit" {', highlight: "primary" },
                  { prefix: "3", code: "  themes: light --default, dark --prefersdark;" },
                  { prefix: "4", code: "}", highlight: "primary" },
                ]}
              />
            </DsyCard>

            <DsyCard title={isZh ? "近期版本更新" : "Recent Releases"}>
              <div className="space-y-3">
                {RELEASES.map((rel) => (
                  <div
                    key={rel.version}
                    style={{
                      backgroundColor: "var(--dsy-base-200)",
                      borderColor: "var(--dsy-border)",
                      borderRadius: "var(--dsy-radius-field)",
                    }}
                    className="flex items-start justify-between gap-3 border p-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <DsyBadge tone={rel.tag}>v{rel.version}</DsyBadge>
                        <span
                          style={{
                            color: "var(--dsy-ink-muted)",
                            fontFamily: "var(--dsy-font-mono)",
                          }}
                          className="text-[11px]"
                        >
                          {rel.date}
                        </span>
                      </div>
                      <p style={{ color: "var(--dsy-ink-secondary)" }} className="text-xs">
                        {rel.note[locale]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </DsyCard>
          </div>
        </div>
      </div>
    </div>
  );
}
