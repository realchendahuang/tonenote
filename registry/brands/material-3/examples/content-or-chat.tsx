import * as React from "react";
import {
  AudioLines,
  Bookmark,
  Check,
  Headphones,
  Mic,
  Pause,
  Play,
  Send,
  Sparkles,
  Volume2,
  Wand2,
} from "lucide-react";
import {
  M3Button,
  M3ExpressiveShape,
  M3Icon,
  M3SeedSwitcher,
  M3SegmentedButtons,
  type M3Locale,
  type M3SeedId,
  type M3ShapeKind,
} from "../primitives";

interface ChatTurn {
  id: string;
  role: "user" | "assistant";
  text: string;
  chip?: string;
}

const COPY = {
  zh: {
    title: "Lumen 智能助手",
    subtitle: "M3 Expressive 色调气泡 · 形变头像 · 花瓣音频卡片",
    moodLabel: "回答语气",
    moods: [
      { value: "concise", label: "凝练" },
      { value: "expressive", label: "生动" },
      { value: "technical", label: "工程" },
    ],
    initialMessages: [
      {
        id: "m1",
        role: "user" as const,
        text: "帮我把这套 Material 3 Expressive 的色调阶梯与弹簧参数总结成 3 条开发原则。",
      },
      {
        id: "m2",
        role: "assistant" as const,
        chip: "HCT + Spring 物理摘要",
        text: "好的，核心可直接落地为三条：第一，用五级 surface-container 色调差建立层级，减少重阴影；第二，位置与圆角形变使用 ζ=0.6 弹性弹簧，颜色与透明度严格锁定 ζ=1.0 零过冲；第三，导航激活态统一使用 56×32px secondary-container 胶囊。",
      },
    ],
    prompts: [
      "为什么暗黑模式表面越浅越高？",
      "生成一份陶土种子色卡说明",
      "如何处理 CJK 中英文混排？",
    ],
    cannedReplies: [
      "在暗黑模式下，光源逻辑反转为「靠近眼睛的表面接收更多环境光」，因此 surface-container-lowest (#0f0d13) 最深，highest (#36343b) 最亮，层级一眼可读。",
      "陶土种子（#9a4522）自动派生暖白底 #fff8f6 与杏陶容器 #ffdbce，并在暗黑模式下平滑过渡为深可可底 #1a110e 与柔和珊瑚字 #ffb59a。",
      "Material 3 排印建议拉丁使用 Plus Jakarta Sans / Roboto Flex，中文直接回退 PingFang SC / Noto Sans SC，正文行高 1.65–1.72，避免宋体断层。",
    ],
    inputPlaceholder: "输入问题，体验形变头像响应…",
    sendLabel: "发送",
    audioEyebrow: "M3 Expressive 媒体组件",
    audioTitle: "设计系统播客 · Ep. 14",
    audioSub: "从 HCT 色彩空间到弹簧物理动效",
    savedLabel: "已收藏片段",
    saveLabel: "收藏",
  },
  en: {
    title: "Lumen Assistant",
    subtitle: "M3 Expressive Tonal Bubbles · Morphing Emblem · Scalloped Media",
    moodLabel: "Tone",
    moods: [
      { value: "concise", label: "Concise" },
      { value: "expressive", label: "Expressive" },
      { value: "technical", label: "Technical" },
    ],
    initialMessages: [
      {
        id: "m1",
        role: "user" as const,
        text: "Summarize Material 3 Expressive tonal surfaces and spring physics into 3 practical engineering rules.",
      },
      {
        id: "m2",
        role: "assistant" as const,
        chip: "HCT + Spring Summary",
        text: "Here are the three rules to ship right away: (1) Step elevation across the 5 surface-container tones instead of heavy shadows; (2) Apply ζ=0.6 Spatial springs only to motion & shape morphs while locking color/opacity to ζ=1.0 Effects; (3) Signal active navigation with a 56×32px secondary-container pill.",
      },
    ],
    prompts: [
      "Why are higher dark surfaces lighter?",
      "Explain the Terracotta HCT seed",
      "How should CJK + Latin fonts pair?",
    ],
    cannedReplies: [
      "In dark mode, closer surfaces catch more ambient light—so surface-container-lowest (#0f0d13) sits deepest while surface-container-highest (#36343b) rises brightest.",
      "Terracotta (#9a4522) derives warm #fff8f6 light surfaces and #ffdbce containers, flipping smoothly in dark mode to #1a110e cocoa surfaces with high-contrast #ffb59a accents.",
      "Pair Plus Jakarta Sans / Roboto Flex with PingFang SC & Noto Sans SC at 1.65–1.72 body line-height so bilingual screens stay geometric and crisp.",
    ],
    inputPlaceholder: "Ask anything to watch the avatar shape morph...",
    sendLabel: "Send",
    audioEyebrow: "M3 Expressive Media Card",
    audioTitle: "Design Systems Cast · Ep. 14",
    audioSub: "From HCT Color Space to Spring Physics",
    savedLabel: "Saved clip",
    saveLabel: "Save",
  },
} as const;

const AVATAR_SHAPES: M3ShapeKind[] = ["cookie-8", "clover-4", "flower-12", "squircle"];

export default function Material3ContentOrChatExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [seed, setSeed] = React.useState<M3SeedId>("terracotta");
  const [mood, setMood] = React.useState<"concise" | "expressive" | "technical">("expressive");
  const [messages, setMessages] = React.useState<ChatTurn[]>(() => [...t.initialMessages]);
  const [draft, setDraft] = React.useState("");
  const [avatarIdx, setAvatarIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [savedAudio, setSavedAudio] = React.useState(false);
  const [replyCursor, setReplyCursor] = React.useState(0);

  // Sync initial messages when locale switches
  React.useEffect(() => {
    setMessages([...COPY[locale].initialMessages]);
  }, [locale]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    const reply = t.cannedReplies[replyCursor % t.cannedReplies.length];
    setReplyCursor((c) => c + 1);
    setAvatarIdx((i) => (i + 1) % AVATAR_SHAPES.length);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: clean },
      {
        id: `a-${Date.now() + 1}`,
        role: "assistant",
        chip: `${t.moodLabel}: ${t.moods.find((m) => m.value === mood)?.label ?? mood}`,
        text: reply,
      },
    ]);
    setDraft("");
  };

  return (
    <div
      data-m3-seed={seed}
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full p-4 sm:p-8 transition-colors duration-200"
    >
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1fr_310px]">
        {/* Main Tonal Chat Canvas */}
        <section
          style={{ backgroundColor: "var(--m3-surface-container-low)" }}
          className="flex min-w-0 flex-col justify-between gap-5 rounded-[30px] p-5 sm:p-6"
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setAvatarIdx((i) => (i + 1) % AVATAR_SHAPES.length)}
                className="transition-transform active:scale-90"
                title="Morph avatar shape"
              >
                <M3ExpressiveShape
                  shape={AVATAR_SHAPES[avatarIdx]}
                  size={48}
                  fill="var(--m3-primary-container)"
                  color="var(--m3-on-primary-container)"
                >
                  <M3Icon icon={Sparkles} size="md" />
                </M3ExpressiveShape>
              </button>
              <div className="min-w-0">
                <h1
                  style={{ fontFamily: "var(--m3-font-display)" }}
                  className="text-lg font-semibold leading-tight"
                >
                  {t.title}
                </h1>
                <p className="text-xs text-[var(--m3-on-surface-variant)]">{t.subtitle}</p>
              </div>
            </div>

            <M3SeedSwitcher value={seed} onChange={setSeed} locale={locale} compact />
          </div>

          {/* Tone Segmented Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--m3-on-surface-variant)]">
              {t.moodLabel}
            </span>
            <M3SegmentedButtons
              size="sm"
              value={mood}
              onChange={(v) => setMood(v as "concise" | "expressive" | "technical")}
              options={[...t.moods]}
            />
          </div>

          {/* Tonal Messages Feed */}
          <div className="space-y-3.5 py-1">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    style={{
                      backgroundColor: isUser
                        ? "var(--m3-primary-container)"
                        : "var(--m3-surface-container-highest)",
                      color: isUser
                        ? "var(--m3-on-primary-container)"
                        : "var(--m3-on-surface)",
                    }}
                    className={`m3-menu-bloom max-w-[90%] space-y-1.5 px-4 py-3 text-[14px] leading-relaxed sm:max-w-[82%] ${
                      isUser
                        ? "rounded-[24px] rounded-br-[6px]"
                        : "rounded-[24px] rounded-bl-[6px]"
                    }`}
                  >
                    {msg.chip ? (
                      <div
                        style={{
                          backgroundColor: "var(--m3-surface-container-lowest)",
                          color: "var(--m3-primary)",
                        }}
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                      >
                        <Wand2 size={11} />
                        <span>{msg.chip}</span>
                      </div>
                    ) : null}
                    <p>{msg.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Follow-Up Tonal Chips + Pill Composer */}
          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap gap-2">
              {t.prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  style={{
                    backgroundColor: "var(--m3-surface-container-high)",
                    color: "var(--m3-on-surface)",
                    borderColor: "var(--m3-outline-variant)",
                  }}
                  className="m3-state-layer rounded-full border px-3 py-1.5 text-xs font-medium hover:brightness-95"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(draft);
              }}
              style={{
                backgroundColor: "var(--m3-surface-container-high)",
                borderColor: "var(--m3-outline-variant)",
              }}
              className="flex items-center gap-2 rounded-full border p-1.5 pl-4"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={t.inputPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--m3-on-surface)] placeholder:text-[var(--m3-on-surface-variant)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => sendMessage(t.prompts[0])}
                aria-label="Voice input"
                style={{ color: "var(--m3-on-surface-variant)" }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-[var(--m3-state-hover)]"
              >
                <M3Icon icon={Mic} size="sm" />
              </button>
              <M3Button type="submit" variant="filled" size="sm">
                <M3Icon icon={Send} size="xs" />
                <span>{t.sendLabel}</span>
              </M3Button>
            </form>
          </div>
        </section>

        {/* Companion M3 Expressive Scalloped Audio & Reading Card */}
        <aside className="flex min-w-0 flex-col gap-4">
          <div
            style={{ backgroundColor: "var(--m3-surface-container)" }}
            className="flex flex-col items-center gap-4 rounded-[30px] p-6 text-center"
          >
            <div
              style={{ fontFamily: "var(--m3-font-mono)", color: "var(--m3-primary)" }}
              className="text-[11px] font-medium uppercase tracking-wider"
            >
              {t.audioEyebrow}
            </div>

            <M3ExpressiveShape
              shape={playing ? "flower-12" : "squircle"}
              size={132}
              spin={playing}
              fill="var(--m3-tertiary-container)"
              color="var(--m3-on-tertiary-container)"
            >
              <div className="flex flex-col items-center gap-1">
                <M3Icon icon={Headphones} size="lg" />
                <span
                  style={{ fontFamily: "var(--m3-font-mono)" }}
                  className="text-[11px] font-semibold"
                >
                  14:28
                </span>
              </div>
            </M3ExpressiveShape>

            <div className="space-y-1">
              <h2
                style={{ fontFamily: "var(--m3-font-display)" }}
                className="text-base font-semibold"
              >
                {t.audioTitle}
              </h2>
              <p className="text-xs text-[var(--m3-on-surface-variant)]">{t.audioSub}</p>
            </div>

            {/* Expressive Wavy-Inspired Segmented Progress Bar */}
            <div className="w-full space-y-1.5">
              <div className="flex items-center gap-1.5">
                <div
                  style={{ backgroundColor: "var(--m3-primary)" }}
                  className="h-2 w-[62%] rounded-full"
                />
                <div
                  style={{ backgroundColor: "var(--m3-primary)" }}
                  className="h-4 w-1.5 shrink-0 rounded-full"
                />
                <div
                  style={{ backgroundColor: "var(--m3-surface-container-highest)" }}
                  className="h-2 flex-1 rounded-full"
                />
              </div>
              <div
                style={{ fontFamily: "var(--m3-font-mono)" }}
                className="flex justify-between text-[10.5px] text-[var(--m3-on-surface-variant)]"
              >
                <span>08:54</span>
                <span>14:28</span>
              </div>
            </div>

            {/* Play / Pause Expressive Morphing Pill */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                style={{
                  backgroundColor: "var(--m3-primary)",
                  color: "var(--m3-on-primary)",
                  borderRadius: playing ? "16px" : "9999px",
                }}
                className="m3-state-layer inline-flex h-12 w-16 items-center justify-center hover:brightness-95"
                aria-label={playing ? "Pause" : "Play"}
              >
                <M3Icon icon={playing ? Pause : Play} size="md" />
              </button>

              <M3Button
                variant={savedAudio ? "filled" : "tonal"}
                size="md"
                onClick={() => setSavedAudio((s) => !s)}
              >
                <M3Icon icon={savedAudio ? Check : Bookmark} size="sm" />
                <span>{savedAudio ? t.savedLabel : t.saveLabel}</span>
              </M3Button>
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--m3-secondary-container)", color: "var(--m3-on-secondary-container)" }}
            className="flex items-center gap-3 rounded-[24px] p-4"
          >
            <M3Icon icon={AudioLines} size="md" />
            <div className="min-w-0 flex-1 text-xs leading-relaxed">
              {locale === "zh"
                ? "点击播客播放键，观察封面在 12 瓣花朵与超椭圆间平滑形变，按钮同步在 16px 圆角矩形与全胶囊间切换。"
                : "Toggle play/pause to watch the artwork morph between a 12-petal flower and squircle while the play button shifts shape."}
            </div>
            <M3Icon icon={Volume2} size="sm" />
          </div>
        </aside>
      </div>
    </div>
  );
}
