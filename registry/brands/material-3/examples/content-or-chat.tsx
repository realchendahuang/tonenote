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
  M3SegmentedButtons,
  type M3Locale,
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
    subtitle: "行程规划 · 创意写作 · 随身播客陪伴",
    moodLabel: "回答风格",
    moods: [
      { value: "concise", label: "凝练" },
      { value: "warm", label: "生动" },
      { value: "detailed", label: "详尽" },
    ],
    initialMessages: [
      {
        id: "m1",
        role: "user" as const,
        text: "帮我规划一个不赶路的京都秋日周末：清晨散步、两家咖啡馆，再加一处傍晚看夕阳的地方。",
      },
      {
        id: "m2",
        role: "assistant" as const,
        chip: "周末慢游方案",
        text: "推荐这样安排：早上 7 点从鸭川沿岸步行至南禅寺，避开人潮感受晨雾；上午去东山小巷的手冲咖啡馆吃吐司早餐；午后逛独立书店与手工纸铺；傍晚 4 点半登上将门冢或鸭川三角洲看秋日落霞。",
      },
    ],
    prompts: [
      "推荐两张适合早晨专注的器乐专辑",
      "帮我写一段工作室开放日邀请函",
      "下雨天的室内替代行程怎么安排？",
    ],
    cannedReplies: [
      "清晨工作很适合节奏柔和的原声钢琴与环境吉他：推荐《Morning Glass》与《Quiet Courtyard》，曲风克制温暖，不会打断阅读与写作思路。",
      "「秋意渐浓，诚邀你周六上午来工作室喝一杯热手冲，一起翻看今年的新画册与胶片小样。无需拘束，带着好心情来聊聊近况吧。」",
      "如果遇上秋雨，可以把上午改为参观细见美术馆，中午在锦市场附近吃一碗热乌冬，下午躲进町屋茶室听雨读半本书，同样非常惬意。",
    ],
    inputPlaceholder: "输入你的想法或随口提问…",
    sendLabel: "发送",
    audioEyebrow: "正在收听",
    audioTitle: "城市声音漫步 · Ep. 14",
    audioSub: "京都清晨、雨声电车与手冲咖啡馆",
    savedLabel: "已收藏片段",
    saveLabel: "收藏",
    audioNote: "已为你保存 08:54 处的电车穿过银杏林环境音采样，可随时添加到旅行手账中。",
  },
  en: {
    title: "Lumen Assistant",
    subtitle: "Trip planning · Writing partner · Audio companion",
    moodLabel: "Style",
    moods: [
      { value: "concise", label: "Concise" },
      { value: "warm", label: "Warm" },
      { value: "detailed", label: "Detailed" },
    ],
    initialMessages: [
      {
        id: "m1",
        role: "user" as const,
        text: "Plan an unhurried autumn weekend in Kyoto with a quiet morning walk, two coffee stops, and a sunset lookout.",
      },
      {
        id: "m2",
        role: "assistant" as const,
        chip: "Slow Weekend Plan",
        text: "Start at 7 AM along the Kamo River toward Nanzen-ji before the crowds arrive. Pause at a neighborhood kissaten in Higashiyama for thick toast and pour-over, browse indie bookshops after lunch, and catch golden hour from the Kamo Delta around 4:30 PM.",
      },
    ],
    prompts: [
      "Suggest two calm morning focus albums",
      "Draft a short open-studio invitation",
      "What is a good rainy-day backup plan?",
    ],
    cannedReplies: [
      "Try gentle acoustic piano and ambient guitar records like Morning Glass or Quiet Courtyard—warm, unhurried textures that support writing without pulling attention away.",
      "\"Autumn is here—drop by the studio this Saturday morning for fresh pour-over coffee, new print proofs, and unhurried conversation. Bring a friend and stay as long as you like.\"",
      "On a rainy morning, swap the river walk for the Hosomi Museum, warm up with handmade udon near Nishiki, and spend the afternoon reading in a wooden machiya tea house.",
    ],
    inputPlaceholder: "Ask anything or jot down an idea...",
    sendLabel: "Send",
    audioEyebrow: "Now Playing",
    audioTitle: "City Soundwalk · Ep. 14",
    audioSub: "Kyoto dawn, rain trams, and quiet cafes",
    savedLabel: "Saved clip",
    saveLabel: "Save",
    audioNote: "Bookmarked the 08:54 tram bell field recording—ready to drop into your weekend travel journal.",
  },
} as const;

const AVATAR_SHAPES: M3ShapeKind[] = ["cookie-8", "clover-4", "flower-12", "squircle"];

export default function Material3ContentOrChatExample({ locale = "zh" }: { locale?: M3Locale }) {
  const t = COPY[locale];
  const [mood, setMood] = React.useState<"concise" | "warm" | "detailed">("warm");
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
      data-m3-seed="terracotta"
      style={{
        backgroundColor: "var(--m3-surface)",
        color: "var(--m3-on-surface)",
        fontFamily: "var(--m3-font-body)",
      }}
      className="min-h-full p-4 sm:p-8 transition-colors duration-200"
    >
      <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[1fr_310px]">
        {/* Main Chat Canvas */}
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
                className="m3-focus rounded-full transition-transform active:scale-90"
                aria-label={t.title}
              >
                <M3ExpressiveShape
                  shape={AVATAR_SHAPES[avatarIdx]}
                  size={48}
                  fill="var(--m3-primary-container)"
                  color="var(--m3-on-primary-container-vibrant)"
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

            <M3SegmentedButtons
              size="sm"
              value={mood}
              onChange={(v) => setMood(v as "concise" | "warm" | "detailed")}
              options={[...t.moods]}
            />
          </div>

          {/* Messages Feed */}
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

          {/* Quick Follow-Up Chips + Pill Composer */}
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
                  className="m3-state-layer m3-focus rounded-full border px-3 py-1.5 text-xs font-medium hover:brightness-95"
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
                className="m3-focus flex h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-[var(--m3-state-hover)]"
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

        {/* Companion Podcast Card */}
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

            {/* Segmented Progress Bar */}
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

            {/* Play / Pause Morphing Control */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                style={{
                  backgroundColor: "var(--m3-primary)",
                  color: "var(--m3-on-primary)",
                  borderRadius: playing ? "16px" : "9999px",
                }}
                className="m3-state-layer m3-focus inline-flex h-12 w-16 items-center justify-center hover:brightness-95"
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
            style={{
              backgroundColor: "var(--m3-secondary-container)",
              color: "var(--m3-on-secondary-container)",
            }}
            className="flex items-center gap-3 rounded-[24px] p-4"
          >
            <M3Icon icon={AudioLines} size="md" />
            <div className="min-w-0 flex-1 text-xs leading-relaxed">{t.audioNote}</div>
            <M3Icon icon={Volume2} size="sm" />
          </div>
        </aside>
      </div>
    </div>
  );
}
