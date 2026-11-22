import * as React from "react";
import {
  BookOpen,
  Compass,
  Feather,
  FileText,
  Send,
  Sparkles,
} from "lucide-react";
import {
  AurButton,
  AurGlassPanel,
  AurLuminousBadge,
  AurMoodToolbar,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

interface KnowledgeNote {
  id: string;
  tag: string;
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  promptZh: string;
  promptEn: string;
}

const KNOWLEDGE_STREAM: KnowledgeNote[] = [
  {
    id: "k1",
    tag: "OPTICS · 01",
    titleZh: "22px 磨砂模糊与背景光带分离原则",
    titleEn: "Separating 22px Frosted Panels from 64px Ribbons",
    summaryZh: "通过深层 64px 羽化极光与 1px 顶部微光边，在不干扰阅读的前提下建立空间纵深。",
    summaryEn: "Deeply blurred 64px ribbons behind 1px top-rimmed frosted glass build serene depth without visual noise.",
    promptZh: "总结极光毛玻璃保持高可读性的三条关键法则",
    promptEn: "Summarize three key rules for readable Aurora glassmorphism",
  },
  {
    id: "k2",
    tag: "POLARITY · 02",
    titleZh: "亮色浅霜 #f2f5ff 与深夜极光双极映射",
    titleEn: "Light Frost #f2f5ff vs Midnight Aurora Polarity",
    summaryZh: "亮色模式使用粉彩柔光与 #111827 深墨字色，暗色模式无缝切换至冰白与冷灰阶。",
    summaryEn: "Light Frost pairs pastel ambient bloom with #111827 ink, while Dark Mode glides into luminous midnight.",
    promptZh: "如何在亮色浅霜模式下避免毛玻璃发灰？",
    promptEn: "How does Light Frost avoid muddy gray cards?",
  },
  {
    id: "k3",
    tag: "MOTION · 03",
    titleZh: "无重力极光慢漂与无障碍降级策略",
    titleEn: "Weightless Ribbon Drift & Accessibility Fallbacks",
    summaryZh: "12 秒缓慢呼吸漂移自动响应 prefers-reduced-motion，并支持一键高磨砂模式。",
    summaryEn: "12-second ambient ribbon drift respects prefers-reduced-motion and pairs with a High-Frost toggle.",
    promptZh: "为动效敏感用户设计极光界面的无障碍选项",
    promptEn: "Suggest accessibility toggles for motion-sensitive users",
  },
];

interface ChatTurn {
  id: string;
  role: "assistant" | "user";
  textZh: string;
  textEn: string;
  citation?: string;
}

const INITIAL_CHAT: ChatTurn[] = [
  {
    id: "c1",
    role: "assistant",
    textZh:
      "欢迎来到极光知识流助手。你可以点击左侧磨砂笔记直接提问，或输入任何关于极光毛玻璃光学、排版与空间交互的问题。",
    textEn:
      "Welcome to the Serene Glass Assistant. Pick a frosted knowledge card on the left or ask anything about Aurora optics, readability, and calm spatial UI.",
    citation: "OPTICS · 01",
  },
  {
    id: "c2",
    role: "user",
    textZh: "极光毛玻璃与传统湿润凝胶高光有什么本质区别？",
    textEn: "What sets Aurora Glassmorphism apart from glossy wet-gel interfaces?",
  },
  {
    id: "c3",
    role: "assistant",
    textZh:
      "核心在于「哑光柔雾 + 底层环境光」：极光毛玻璃去掉了 50% 湿润塑料高光盖和水泡，改用背后 64px 慢速漂移的紫/青/玫极光光带，以及面板顶部仅 1px 的微光描边，让界面保持轻盈、克制且极具现代 AI 空间感。",
    textEn:
      "The difference lies in matte diffusion over ambient light: Aurora Glassmorphism omits glossy 50% top-half gel reflections and droplets in favor of deeply blurred 64px Violet/Teal/Rose ribbons beneath clean 22px frosted glass edged with a whisper-thin 1px luminous top rim.",
    citation: "POLARITY · 02",
  },
];

export default function AuroraGlassContentExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [mood, setMood] = React.useState<AurMood>("boreal");
  const [selectedNoteId, setSelectedNoteId] = React.useState<string>("k1");
  const [messages, setMessages] = React.useState<ChatTurn[]>(INITIAL_CHAT);
  const [draft, setDraft] = React.useState<string>("");

  const sendMessage = (promptText: string, citationTag?: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    const now = Date.now();
    const replyZh = `已结合知识流「${citationTag ?? "AURORA CORE"}」整理建议：保持面板 22px 模糊与 64%–86% 磨砂遮罩，在亮色浅霜使用 #111827 深墨字色，暗色极光使用 #f8fafc 冰白字色，即可兼顾通透光感与 AA+ 清晰阅读体验。`;
    const replyEn = `Synthesized from ${citationTag ?? "AURORA CORE"}: Pair 22px frosted blur with 64%–86% translucent surface tint, #111827 ink in Light Frost, and #f8fafc ink in Midnight Dark so luminous aurora glow never compromises AA+ clarity.`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${now}`, role: "user", textZh: clean, textEn: clean },
      {
        id: `a-${now + 1}`,
        role: "assistant",
        textZh: replyZh,
        textEn: replyEn,
        citation: citationTag ?? "AURORA CORE",
      },
    ]);
    setDraft("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <AurShell mood={mood} className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <AurMoodToolbar
          mood={mood}
          onMoodChange={setMood}
          locale={locale}
          title={
            isZh ? "LUMINA STREAM // 静谧极光对话与知识流" : "LUMINA STREAM // SERENE GLASS AI"
          }
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Frosted Knowledge Stream Sidebar (4 cols) */}
          <AurGlassPanel tier="base" className="min-w-0 space-y-3.5 p-4 sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <BookOpen size={16} strokeWidth={1.5} className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh ? "磨砂知识流卡片" : "Frosted Knowledge Stream"}
                </h2>
              </div>
              <AurLuminousBadge tone="teal">{KNOWLEDGE_STREAM.length}</AurLuminousBadge>
            </div>

            <div className="space-y-2.5">
              {KNOWLEDGE_STREAM.map((note) => {
                const active = note.id === selectedNoteId;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => {
                      setSelectedNoteId(note.id);
                      sendMessage(isZh ? note.promptZh : note.promptEn, note.tag);
                    }}
                    className={[
                      "w-full cursor-pointer rounded-2xl border p-3.5 text-left transition-all duration-200",
                      active
                        ? "aur-glass-elevated border-[var(--aur-accent-ink)]"
                        : "aur-glass-subtle border-[var(--aur-border)] hover:border-[var(--aur-border-strong)]",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="aur-font-mono text-[10px] font-semibold text-[var(--aur-accent-ink)]">
                        {note.tag}
                      </span>
                      <Feather size={13} strokeWidth={1.5} className="text-[var(--aur-ink-muted)]" />
                    </div>
                    <div className="aur-font-display mt-1.5 text-xs font-bold text-[var(--aur-ink)]">
                      {isZh ? note.titleZh : note.titleEn}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[var(--aur-ink-secondary)]">
                      {isZh ? note.summaryZh : note.summaryEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </AurGlassPanel>

          {/* Right: Serene Frosted AI Assistant Canvas (8 cols) */}
          <AurGlassPanel
            tier="base"
            className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--aur-border)] pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="aur-glass-elevated inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--aur-accent-ink)]">
                  <Sparkles size={17} strokeWidth={1.5} />
                </span>
                <div className="min-w-0">
                  <div className="aur-font-display truncate text-sm font-bold text-[var(--aur-ink)]">
                    {isZh ? "Lumina 极光研究助手" : "Lumina Serene Assistant"}
                  </div>
                  <div className="truncate text-[11px] text-[var(--aur-ink-muted)]">
                    {isZh ? "22px 磨砂透景对话 · 实时引用知识流" : "22px frosted conversation · live stream citations"}
                  </div>
                </div>
              </div>
              <AurLuminousBadge tone="indigo">
                <Compass size={12} strokeWidth={1.5} />
                <span>{mood.toUpperCase()}</span>
              </AurLuminousBadge>
            </div>

            {/* Message Feed */}
            <div className="space-y-3">
              {messages.slice(-5).map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={[
                        "max-w-[92%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:max-w-[82%]",
                        isUser
                          ? "aur-btn-aurora text-white"
                          : "aur-glass-elevated text-[var(--aur-ink)]",
                      ].join(" ")}
                    >
                      <p>{isZh ? msg.textZh : msg.textEn}</p>
                      {msg.citation ? (
                        <div className="mt-2">
                          <span className="aur-font-mono inline-flex items-center gap-1.5 rounded-full border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--aur-teal-ink)]">
                            <FileText size={11} strokeWidth={1.5} />
                            <span>{msg.citation}</span>
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer */}
            <form onSubmit={handleSubmit} className="space-y-2.5 border-t border-[var(--aur-border)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  {
                    zh: "优化亮色浅霜对比度",
                    en: "Refine Light Frost contrast",
                  },
                  {
                    zh: "生成 22px 磨砂令牌",
                    en: "Generate 22px glass tokens",
                  },
                ].map((chip) => (
                  <AurButton
                    key={chip.en}
                    size="sm"
                    variant="glass"
                    onClick={() => sendMessage(isZh ? chip.zh : chip.en, "QUICK PROMPT")}
                  >
                    <Sparkles size={12} strokeWidth={1.5} />
                    <span>{isZh ? chip.zh : chip.en}</span>
                  </AurButton>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 sm:flex-nowrap">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "在磨砂玻璃画布上继续提问..."
                      : "Ask a calm follow-up question..."
                  }
                  className="min-w-0 flex-1 rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-strong)] px-4 py-2 text-xs text-[var(--aur-ink)] placeholder:text-[var(--aur-ink-muted)] focus:outline-2 focus:outline-[var(--aur-accent-ink)]"
                />
                <AurButton type="submit" size="md" variant="aurora">
                  <Send size={13} strokeWidth={1.5} />
                  <span>{isZh ? "发送" : "Send"}</span>
                </AurButton>
              </div>
            </form>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
