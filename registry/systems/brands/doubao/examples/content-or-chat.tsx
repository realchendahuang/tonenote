import {
  Check,
  Copy,
  FileAudio,
  Image as ImageIcon,
  MessageSquarePlus,
  PanelLeft,
  Paperclip,
  PhoneCall,
  RefreshCw,
  ThumbsDown,
  ThumbsUp,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  DB_SKILLS,
  DbBadge,
  DbIcon,
  DbSendButton,
  DbSkillPill,
  type DbSkillId,
  DbVoiceWaveform,
  DoubaoOrbMark,
} from "../primitives";

interface CompanionTurn {
  id: string;
  role: "user" | "assistant";
  attachment?: {
    kind: "audio" | "image";
    name: string;
    meta: { zh: string; en: string };
  };
  text: { zh: string; en: string };
  highlights?: Array<{
    title: { zh: string; en: string };
    detail: { zh: string; en: string };
  }>;
  quickChips?: { zh: string[]; en: string[] };
}

interface CompanionThread {
  id: string;
  skill: DbSkillId;
  title: { zh: string; en: string };
  turns: CompanionTurn[];
}

const INITIAL_THREADS: CompanionThread[] = [
  {
    id: "sync-notes",
    skill: "voice-notes",
    title: { zh: "春日咖啡快闪活动周会纪要", en: "Spring Coffee Pop-up Sync Notes" },
    turns: [
      {
        id: "u1",
        role: "user",
        attachment: {
          kind: "audio",
          name: "春日快闪活动筹备会_0412.m4a",
          meta: { zh: "28 分 14 秒 · 3 位发言人", en: "28m 14s · 3 speakers" },
        },
        text: {
          zh: "帮我把这段筹备会录音整理成发给设计、运营和供应链都能直接看懂的结论与待办清单。",
          en: "Turn this prep meeting recording into crisp decisions and owners for design, ops, and supply teams.",
        },
      },
      {
        id: "a1",
        role: "assistant",
        text: {
          zh: "已经按发言人梳理完 28 分钟录音，核心结论很清晰——这次活动主打「轻社交 + 可带走的手冲风味卡片」，下面按部门整理好了直接可执行的待办：",
          en: "I transcribed the 28-minute sync across all 3 speakers. The pop-up centers on light community touchpoints plus takeaway tasting cards. Here is the action breakdown:",
        },
        highlights: [
          {
            title: { zh: "主视觉与空间物料（林舟 · 周三前）", en: "Visuals & Print (Lin · Wed)" },
            detail: {
              zh: "定稿 3:4 门口水彩插画海报与 500 份豆卡，留出扫码领券角标位置。",
              en: "Finalize the 3:4 watercolor welcome poster and 500 tasting cards with QR space.",
            },
          },
          {
            title: { zh: "现场动线与打卡礼（苏晴 · 周四前）", en: "Flow & Rewards (Su · Thu)" },
            detail: {
              zh: "把试饮区挪到入口右侧避免排队堵门，前 100 名打卡赠送限定冷萃挂耳。",
              en: "Move tasting bar to the right entrance to prevent queues; gift cold-brew packs to first 100 visitors.",
            },
          },
          {
            title: { zh: "豆单备货与设备联调（阿哲 · 周五上午）", en: "Beans & Gear (Zhe · Fri AM)" },
            detail: {
              zh: "确认云南花魁与埃塞水洗两款主力豆库存，并提前测试两台双头意式机供电。",
              en: "Lock inventory for Yunnan & washed Ethiopian lots and test espresso power load.",
            },
          },
        ],
        quickChips: {
          zh: ["转成一封可直接发送的邮件", "顺手写一段小红书预热文案", "用温柔女声朗读重点"],
          en: ["Turn into ready-to-send email", "Draft teaser social post", "Read summary aloud"],
        },
      },
    ],
  },
  {
    id: "trip-plan",
    skill: "search",
    title: { zh: "京都 4 天慢节奏建筑与咖啡散步", en: "Kyoto 4-Day Architecture & Coffee Walk" },
    turns: [
      {
        id: "u2",
        role: "user",
        text: {
          zh: "五一不想去人挤人的热门打卡点，帮我规划一条偏向现代建筑、旧书店和独立咖啡馆的京都 4 天路线。",
          en: "Plan a relaxed 4-day Kyoto route focused on modern architecture, indie bookshops, and quiet coffee bars away from crowds.",
        },
      },
      {
        id: "a2",
        role: "assistant",
        text: {
          zh: "这套路线每天只安排 1 个核心片区，上午看建筑光线、下午沿鸭川或疏水道散步喝手冲，完全不用赶早班车：",
          en: "Each day anchors around one calm neighborhood — morning architectural light followed by riverside walks and hand-pour coffee:",
        },
        highlights: [
          {
            title: { zh: "Day 1 · 冈崎文化区", en: "Day 1 · Okazaki Cultural District" },
            detail: {
              zh: "京都市京瓷美术馆（青木淳翻修中庭）→ 细见美术馆 → 疏水岸边手冲小馆。",
              en: "Kyoto City KYOCERA Museum atrium → Hosomi Museum → canal-side roaster.",
            },
          },
          {
            title: { zh: "Day 2 · 北山与植物园北侧", en: "Day 2 · Kitayama & North Garden" },
            detail: {
              zh: "陶板名画之庭（安藤忠雄清水混凝土）→ 惠文社一乘寺书店 → 烘焙工坊。",
              en: "Garden of Fine Arts (Tadao Ando) → Keibunsha Ichijoji bookshop → bakery cafe.",
            },
          },
        ],
        quickChips: {
          zh: ["补全 Day 3 和 Day 4", "整理成地图标注清单", "推荐两家安静的民宿片区"],
          en: ["Complete Days 3 & 4", "Export map checklist", "Suggest quiet stay areas"],
        },
      },
    ],
  },
  {
    id: "poster-brief",
    skill: "image",
    title: { zh: "独立播客封面插画与配色建议", en: "Indie Podcast Cover Art & Palette" },
    turns: [
      {
        id: "u3",
        role: "user",
        attachment: {
          kind: "image",
          name: "播客草图参考_v2.png",
          meta: { zh: "1080 × 1080 · 视觉草图", en: "1080 × 1080 · Visual sketch" },
        },
        text: {
          zh: "这是我们的科技人文播客手绘草图，帮我延展成适合小尺寸耳机列表里一眼认出的清晰封面方向。",
          en: "Here is our rough sketch for a tech-and-culture podcast. Refine it into a bold cover readable at tiny thumbnail sizes.",
        },
      },
      {
        id: "a3",
        role: "assistant",
        text: {
          zh: "在小尺寸播客封面里，图形越简洁越容易被记住。建议保留草图里的双弧声波轮廓，把繁杂背景换成温暖纸白底 + 高饱和钴蓝单主色，并让节目名占满上三分之一空间。",
          en: "At small thumbnail sizes, bold silhouettes win. Keep the twin acoustic arc from your sketch, simplify the backdrop to crisp off-white with one vivid cobalt accent, and reserve the top third for high-contrast typography.",
        },
        quickChips: {
          zh: ["直接按这个方向生成 4 张图", "试试暖橙深夜电台配色", "给 3 个播客副标题"],
          en: ["Generate 4 covers now", "Try warm late-night amber", "Suggest 3 taglines"],
        },
      },
    ],
  },
];

export default function DoubaoChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [threads, setThreads] = React.useState<CompanionThread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = React.useState<string>(INITIAL_THREADS[0].id);
  const [activeSkill, setActiveSkill] = React.useState<DbSkillId>("voice-notes");
  const [draft, setDraft] = React.useState("");
  const [voiceOpen, setVoiceOpen] = React.useState(false);
  const [readingTurnId, setReadingTurnId] = React.useState<string | null>(null);
  const [streaming, setStreaming] = React.useState(false);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [votes, setVotes] = React.useState<Record<string, "up" | "down">>({});

  const activeThread = threads.find((t) => t.id === activeId) ?? threads[0];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1400);
  };

  const sendMessage = (overrideText?: string) => {
    const content = (overrideText ?? draft).trim();
    if (!content || streaming) return;
    const skillObj = DB_SKILLS.find((s) => s.id === activeSkill) ?? DB_SKILLS[0];
    const userTurn: CompanionTurn = {
      id: `u-${Date.now()}`,
      role: "user",
      text: { zh: content, en: content },
    };
    if (!overrideText) setDraft("");
    setStreaming(true);

    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id ? { ...t, turns: [...t.turns, userTurn] } : t
      )
    );

    window.setTimeout(() => {
      const replyTurn: CompanionTurn = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: {
          zh: `好的，已按「${skillObj.label.zh}」帮你继续处理「${content}」。这是整理后的精简版本：重点更突出、口吻更自然，方便直接复制给团队或继续微调细节。`,
          en: `Got it — continuing in ${skillObj.label.en} for "${content}". Here is a tightened, natural pass ready to share with your team or refine further.`,
        },
        quickChips: {
          zh: ["再精简一半字数", "换成双语对照", "朗读给我听"],
          en: ["Cut length in half", "Make it bilingual", "Read aloud"],
        },
      };
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThread.id ? { ...t, turns: [...t.turns, replyTurn] } : t
        )
      );
      setStreaming(false);
    }, 520);
  };

  const handleNewChat = (skill: DbSkillId = "writing") => {
    const skillObj = DB_SKILLS.find((s) => s.id === skill) ?? DB_SKILLS[0];
    const id = `thread-${Date.now()}`;
    const fresh: CompanionThread = {
      id,
      skill,
      title: { zh: `新对话 · ${skillObj.label.zh}`, en: `New · ${skillObj.label.en}` },
      turns: [],
    };
    setThreads((prev) => [fresh, ...prev]);
    setActiveId(id);
    setActiveSkill(skill);
  };

  return (
    <div
      className="flex min-h-[700px] w-full overflow-hidden"
      style={{
        backgroundColor: "var(--db-bg-canvas)",
        color: "var(--db-ink)",
        fontFamily: "var(--db-font-sans)",
      }}
    >
      {/* Left Friendly Soft Sidebar (#f5f6f8) */}
      {sidebarOpen ? (
        <aside
          className="hidden w-[264px] shrink-0 flex-col border-r p-3.5 md:flex"
          style={{
            backgroundColor: "var(--db-bg-sidebar)",
            borderColor: "var(--db-border)",
          }}
        >
          <div className="mb-3.5 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span style={{ color: "var(--db-primary-text)" }}>
                <DoubaoOrbMark className="h-5.5 w-5.5" />
              </span>
              <span
                className="text-[16px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
              >
                {isZh ? "豆包" : "Doubao"}
              </span>
            </div>
            <button
              type="button"
              aria-label={isZh ? "收起侧栏" : "Collapse sidebar"}
              onClick={() => setSidebarOpen(false)}
              className="db-control inline-flex h-8 w-8 cursor-pointer items-center justify-center hover:opacity-80"
              style={{
                borderRadius: "var(--db-radius-sm)",
                color: "var(--db-ink-secondary)",
              }}
            >
              <DbIcon icon={PanelLeft} size="sm" />
            </button>
          </div>

          {/* Active Blue-Tint New Chat Pill */}
          <button
            type="button"
            onClick={() => handleNewChat(activeSkill)}
            className="db-control mb-4 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 text-[13.5px] font-medium hover:opacity-90"
            style={{
              borderRadius: "var(--db-radius-md)",
              backgroundColor: "var(--db-primary-soft)",
              border: "1px solid var(--db-primary-border)",
              color: "var(--db-primary-text)",
            }}
          >
            <DbIcon icon={MessageSquarePlus} size="sm" />
            <span>{isZh ? "新对话" : "New chat"}</span>
          </button>

          {/* Pinned Six-Skill Shortcuts */}
          <div className="mb-4 space-y-1">
            <div
              className="px-2 pb-1 text-[11.5px] font-medium"
              style={{ color: "var(--db-ink-muted)" }}
            >
              {isZh ? "常用技能" : "Companion Skills"}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {DB_SKILLS.map((skill) => {
                const selected = activeSkill === skill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => setActiveSkill(skill.id)}
                    className="db-control flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-left text-[12px] font-medium"
                    style={{
                      borderRadius: "var(--db-radius-sm)",
                      backgroundColor: selected ? "var(--db-primary-soft)" : "transparent",
                      color: selected ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                    }}
                  >
                    <DbIcon icon={skill.icon} size="xs" />
                    <span className="truncate">{skill.label[locale]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent Conversations */}
          <div
            className="min-h-0 flex-1 space-y-1 overflow-y-auto border-t pt-3 pr-0.5"
            style={{ borderColor: "var(--db-border)" }}
          >
            <div
              className="px-2 pb-1 text-[11.5px] font-medium"
              style={{ color: "var(--db-ink-muted)" }}
            >
              {isZh ? "最近对话" : "Recent Chats"}
            </div>
            {threads.map((thread) => {
              const selected = thread.id === activeThread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => {
                    setActiveId(thread.id);
                    setActiveSkill(thread.skill);
                  }}
                  className="db-control block w-full cursor-pointer truncate px-2.5 py-2 text-left text-[13px]"
                  style={{
                    borderRadius: "var(--db-radius-sm)",
                    backgroundColor: selected ? "var(--db-bg-hover)" : "transparent",
                    color: selected ? "var(--db-ink)" : "var(--db-ink-secondary)",
                    fontWeight: selected ? 500 : 400,
                  }}
                >
                  {thread.title[locale]}
                </button>
              );
            })}
          </div>
        </aside>
      ) : null}

      {/* Right Main Conversational Thread */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Clean Thread Header */}
        <header
          className="flex h-13.5 items-center justify-between gap-3 border-b px-4 sm:px-6"
          style={{ borderColor: "var(--db-border)" }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {!sidebarOpen ? (
              <button
                type="button"
                aria-label={isZh ? "展开侧栏" : "Expand sidebar"}
                onClick={() => setSidebarOpen(true)}
                className="db-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--db-radius-sm)",
                  color: "var(--db-ink-secondary)",
                }}
              >
                <DbIcon icon={PanelLeft} size="sm" />
              </button>
            ) : null}
            <h1 className="truncate text-[14.5px] font-medium" style={{ color: "var(--db-ink)" }}>
              {activeThread.title[locale]}
            </h1>
          </div>

          <button
            type="button"
            aria-pressed={voiceOpen}
            onClick={() => setVoiceOpen((v) => !v)}
            className="db-control inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12.5px] font-medium"
            style={{
              borderRadius: "var(--db-radius-pill)",
              backgroundColor: voiceOpen ? "var(--db-primary-soft)" : "var(--db-bg-surface)",
              border: `1px solid ${voiceOpen ? "var(--db-primary-border)" : "var(--db-border)"}`,
              color: voiceOpen ? "var(--db-primary-text)" : "var(--db-ink)",
            }}
          >
            <DbIcon icon={PhoneCall} size="xs" />
            <span>{voiceOpen ? (isZh ? "通话中" : "Live Voice") : isZh ? "语音通话" : "Voice Call"}</span>
            {voiceOpen ? <DbVoiceWaveform active /> : null}
          </button>
        </header>

        {/* Live Voice Call Banner */}
        {voiceOpen ? (
          <div
            className="db-msg-enter flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6"
            style={{
              backgroundColor: "var(--db-primary-soft)",
              borderColor: "var(--db-primary-border)",
              color: "var(--db-primary-text)",
            }}
          >
            <div className="flex items-center gap-2.5 text-[13px] font-medium">
              <DbVoiceWaveform active />
              <span>
                {isZh
                  ? "豆包语音通话已连接 · 直接开口提问，随时可打断"
                  : "Doubao voice call live — speak naturally and interrupt anytime"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setVoiceOpen(false)}
              className="db-control cursor-pointer px-3 py-1 text-[12px] font-medium"
              style={{
                borderRadius: "var(--db-radius-pill)",
                backgroundColor: "var(--db-bg-elevated)",
                color: "var(--db-ink)",
                border: "1px solid var(--db-border)",
              }}
            >
              {isZh ? "结束通话" : "End call"}
            </button>
          </div>
        ) : null}

        {/* Thread Scroll Area */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-6">
            {activeThread.turns.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-14 text-center">
                <div
                  className="mb-3 flex h-12 w-12 items-center justify-center"
                  style={{
                    borderRadius: "var(--db-radius-pill)",
                    backgroundColor: "var(--db-primary-soft)",
                    color: "var(--db-primary-text)",
                  }}
                >
                  <DoubaoOrbMark className="h-7 w-7" />
                </div>
                <p
                  className="text-[20px] font-semibold"
                  style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
                >
                  {isZh ? "你好，今天想聊点什么？" : "Hi! What shall we work on today?"}
                </p>
                <p className="mt-1.5 text-[13.5px]" style={{ color: "var(--db-ink-muted)" }}>
                  {isZh
                    ? "选择下方任意技能胶囊，或直接发文字、图片与会议录音。"
                    : "Pick a skill below or drop text, images, or meeting audio right in."}
                </p>
              </div>
            ) : (
              activeThread.turns.map((turn) =>
                turn.role === "user" ? (
                  <div key={turn.id} className="db-msg-enter flex flex-col items-end gap-2">
                    {turn.attachment ? (
                      <div
                        className="inline-flex items-center gap-2.5 px-3.5 py-2.5"
                        style={{
                          borderRadius: "var(--db-radius-md)",
                          backgroundColor: "var(--db-bg-surface)",
                          border: "1px solid var(--db-border)",
                        }}
                      >
                        <span
                          className="flex h-8 w-8 items-center justify-center"
                          style={{
                            borderRadius: "var(--db-radius-sm)",
                            backgroundColor: "var(--db-primary-soft)",
                            color: "var(--db-primary-text)",
                          }}
                        >
                          <DbIcon
                            icon={turn.attachment.kind === "audio" ? FileAudio : ImageIcon}
                            size="sm"
                          />
                        </span>
                        <div className="text-left">
                          <div className="text-[13px] font-medium" style={{ color: "var(--db-ink)" }}>
                            {turn.attachment.name}
                          </div>
                          <div className="text-[11.5px]" style={{ color: "var(--db-ink-muted)" }}>
                            {turn.attachment.meta[locale]}
                          </div>
                        </div>
                      </div>
                    ) : null}
                    <div
                      className="max-w-[85%] px-4 py-2.5 text-[14.5px] leading-[1.65]"
                      style={{
                        borderRadius: "var(--db-radius-lg)",
                        backgroundColor: "var(--db-bg-bubble)",
                        color: "var(--db-ink)",
                      }}
                    >
                      {turn.text[locale]}
                    </div>
                  </div>
                ) : (
                  <div key={turn.id} className="db-msg-enter flex items-start gap-3.5">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center"
                      style={{
                        borderRadius: "var(--db-radius-pill)",
                        backgroundColor: "var(--db-primary-soft)",
                        color: "var(--db-primary-text)",
                      }}
                    >
                      <DoubaoOrbMark className="h-4.5 w-4.5" />
                    </div>

                    <div className="min-w-0 flex-1 space-y-3.5">
                      <p
                        className="text-[15px] leading-[1.72]"
                        style={{ color: "var(--db-ink-body)" }}
                      >
                        {turn.text[locale]}
                      </p>

                      {turn.highlights && turn.highlights.length > 0 ? (
                        <div className="space-y-2">
                          {turn.highlights.map((item) => (
                            <div
                              key={item.title.en}
                              className="p-3.5"
                              style={{
                                borderRadius: "var(--db-radius-md)",
                                backgroundColor: "var(--db-bg-surface)",
                                border: "1px solid var(--db-border)",
                              }}
                            >
                              <div
                                className="text-[13.5px] font-semibold"
                                style={{ color: "var(--db-ink)" }}
                              >
                                {item.title[locale]}
                              </div>
                              <p
                                className="mt-1 text-[13.5px] leading-[1.62]"
                                style={{ color: "var(--db-ink-secondary)" }}
                              >
                                {item.detail[locale]}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : null}

                      {/* Signature Friendly Quick Action Chips */}
                      {turn.quickChips ? (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {turn.quickChips[locale].map((chip) => (
                            <button
                              key={chip}
                              type="button"
                              onClick={() => sendMessage(chip)}
                              className="db-control cursor-pointer px-3 py-1.5 text-[12.5px] font-medium"
                              style={{
                                borderRadius: "var(--db-radius-pill)",
                                backgroundColor: "var(--db-bg-elevated)",
                                border: "1px solid var(--db-border)",
                                color: "var(--db-ink-secondary)",
                              }}
                            >
                              {chip}
                            </button>
                          ))}
                        </div>
                      ) : null}

                      {/* Action Bar with Voice Read-Aloud */}
                      <div
                        className="flex flex-wrap items-center gap-1 pt-0.5"
                        style={{ color: "var(--db-ink-muted)" }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setReadingTurnId((curr) => (curr === turn.id ? null : turn.id))
                          }
                          className="db-control inline-flex h-7 cursor-pointer items-center gap-1.5 px-2 text-[12px] font-medium"
                          style={{
                            borderRadius: "var(--db-radius-sm)",
                            backgroundColor:
                              readingTurnId === turn.id ? "var(--db-primary-soft)" : "transparent",
                            color:
                              readingTurnId === turn.id
                                ? "var(--db-primary-text)"
                                : "var(--db-ink-muted)",
                          }}
                        >
                          {readingTurnId === turn.id ? (
                            <DbVoiceWaveform active />
                          ) : (
                            <DbIcon icon={Volume2} size="xs" />
                          )}
                          <span>
                            {readingTurnId === turn.id
                              ? isZh
                                ? "朗读中"
                                : "Speaking"
                              : isZh
                                ? "朗读"
                                : "Listen"}
                          </span>
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "复制内容" : "Copy reply"}
                          onClick={() => handleCopy(turn.id, turn.text[locale])}
                          className="db-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{ borderRadius: "var(--db-radius-sm)" }}
                        >
                          <DbIcon icon={copiedId === turn.id ? Check : Copy} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "换个回答" : "Regenerate"}
                          className="db-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{ borderRadius: "var(--db-radius-sm)" }}
                        >
                          <DbIcon icon={RefreshCw} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "赞同" : "Helpful"}
                          onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "up" }))}
                          className="db-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--db-radius-sm)",
                            color:
                              votes[turn.id] === "up"
                                ? "var(--db-primary-text)"
                                : "var(--db-ink-muted)",
                          }}
                        >
                          <DbIcon icon={ThumbsUp} size="xs" />
                        </button>
                        <button
                          type="button"
                          aria-label={isZh ? "不满意" : "Not helpful"}
                          onClick={() => setVotes((prev) => ({ ...prev, [turn.id]: "down" }))}
                          className="db-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                          style={{
                            borderRadius: "var(--db-radius-sm)",
                            color:
                              votes[turn.id] === "down"
                                ? "var(--db-danger-ink)"
                                : "var(--db-ink-muted)",
                          }}
                        >
                          <DbIcon icon={ThumbsDown} size="xs" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              )
            )}

            {streaming ? (
              <div className="flex items-center gap-2.5 pl-11 text-[13px]" style={{ color: "var(--db-primary-text)" }}>
                <DbVoiceWaveform active />
                <span>{isZh ? "豆包正在组织回复…" : "Doubao is replying…"}</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Sticky Multimodal Composer with pb-24 Clearance */}
        <div className="px-4 pt-2 pb-24 sm:px-8">
          <div className="mx-auto max-w-3xl space-y-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {DB_SKILLS.slice(0, 4).map((skill) => (
                <DbSkillPill
                  key={skill.id}
                  icon={skill.icon}
                  active={activeSkill === skill.id}
                  onClick={() => setActiveSkill(skill.id)}
                  className="h-7.5 shrink-0 px-3 text-[12px]"
                >
                  {skill.label[locale]}
                </DbSkillPill>
              ))}
            </div>

            <div
              className="db-composer-ring p-3.5"
              style={{
                borderRadius: "var(--db-radius-composer)",
                backgroundColor: "var(--db-bg-surface)",
                border: "1px solid var(--db-border)",
                boxShadow: "var(--db-shadow-composer)",
              }}
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={isZh ? "发消息给豆包，或粘贴待润色的文案…" : "Message Doubao or drop text to polish…"}
                className="w-full resize-none bg-transparent px-1 text-[14.5px] leading-[1.55] focus:outline-none"
                style={{ color: "var(--db-ink)" }}
              />
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label={isZh ? "添加附件" : "Attach file"}
                    className="db-control inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                    style={{
                      borderRadius: "var(--db-radius-pill)",
                      color: "var(--db-ink-secondary)",
                    }}
                  >
                    <DbIcon icon={Paperclip} size="sm" />
                  </button>
                  <DbBadge tone="neutral">
                    {DB_SKILLS.find((s) => s.id === activeSkill)?.label[locale]}
                  </DbBadge>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={isZh ? "切换语音通话" : "Toggle voice call"}
                    onClick={() => setVoiceOpen((v) => !v)}
                    className="db-control inline-flex h-8.5 w-8.5 cursor-pointer items-center justify-center"
                    style={{
                      borderRadius: "var(--db-radius-pill)",
                      backgroundColor: voiceOpen
                        ? "var(--db-primary-soft)"
                        : "var(--db-bg-elevated)",
                      color: voiceOpen ? "var(--db-primary-text)" : "var(--db-ink-secondary)",
                      border: "1px solid var(--db-border)",
                    }}
                  >
                    <DbIcon icon={PhoneCall} size="sm" />
                  </button>
                  <DbSendButton
                    streaming={streaming}
                    disabled={!draft.trim()}
                    label={streaming ? (isZh ? "停止" : "Stop") : isZh ? "发送" : "Send"}
                    onClick={() => sendMessage()}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
