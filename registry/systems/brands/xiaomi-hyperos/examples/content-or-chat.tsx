import {
  ArrowUp,
  Car,
  Check,
  Home,
  Lamp,
  Mic,
  Sparkles,
  Speaker,
  Thermometer,
} from "lucide-react";
import * as React from "react";
import {
  HyperSquircleMark,
  MiBadge,
  MiButton,
  MiCard,
  MiIcon,
} from "../primitives";

interface SceneStep {
  id: string;
  device: string;
  action: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  tone: "orange" | "blue";
}

interface XiaoAiMessage {
  id: string;
  role: "user" | "assistant";
  text: { zh: string; en: string };
  time: string;
  steps?: SceneStep[];
}

const INITIAL_THREAD: XiaoAiMessage[] = [
  {
    id: "x1",
    role: "user",
    text: {
      zh: "小爱同学，我 15 分钟后下班回家，帮我提前把 SU7 空调和座椅加热打开，回家前把客厅空调调到 24 度。",
      en: "Hey XiaoAi, I'm heading home in 15 minutes. Pre-warm my SU7 cabin and seats, and set living room AC to 24°C.",
    },
    time: "18:05",
  },
  {
    id: "x2",
    role: "assistant",
    text: {
      zh: "好的，已通过澎湃智联为您编排「下班回家」人车家联动方案。SU7 Max 座舱将提前预热至 22°C 并规划避堵路线，米家客厅空调与玄关暖光将在您抵达前 10 分钟自动就绪。",
      en: "All set. I've orchestrated your Commute Home routine over HyperConnect: SU7 Max cabin warming to 22°C with live route guidance, plus living room AC and warm hallway lights ready 10 minutes before arrival.",
    },
    time: "18:05",
    steps: [
      {
        id: "st-su7",
        device: "Xiaomi SU7 Max",
        action: { zh: "座舱预热 22°C · 主驾座椅加热 1 档", en: "Cabin 22°C · Driver seat heat Lv.1" },
        icon: Car,
        tone: "orange",
      },
      {
        id: "st-ac",
        device: "Mijia Smart AC Pro",
        action: { zh: "抵达前 10 分钟开启 24°C 柔风制热", en: "Start 24°C soft warm 10m pre-arrival" },
        icon: Thermometer,
        tone: "blue",
      },
      {
        id: "st-light",
        device: "Mijia Corridor Light",
        action: { zh: "进门自动点亮 3200K 温馨暖光", en: "Auto-trigger 3200K warm entry glow" },
        icon: Lamp,
        tone: "orange",
      },
    ],
  },
];

const SUGGESTED_COMMANDS = [
  {
    id: "sleep",
    label: { zh: "开启全屋晚安模式", en: "Activate Goodnight Scene" },
    reply: {
      zh: "已为您准备「晚安模式」：关闭客厅主灯、拉合窗帘、空调切换睡眠静音曲线，并在 Sound Pro 轻声播放雨声白噪音。",
      en: "Goodnight Scene queued: dimming living room lights, closing blinds, setting AC to quiet sleep curve, and starting rain ambience on Sound Pro.",
    },
    steps: [
      {
        id: "sl-ac",
        device: "Mijia AC Pro",
        action: { zh: "切换 25°C 睡眠静音档", en: "25°C Quiet Sleep curve" },
        icon: Thermometer,
        tone: "blue" as const,
      },
      {
        id: "sl-sp",
        device: "Xiaomi Sound Pro",
        action: { zh: "30 分钟定时自然雨声", en: "30m Rain Ambience timer" },
        icon: Speaker,
        tone: "orange" as const,
      },
    ],
  },
  {
    id: "car-status",
    label: { zh: "查一下 SU7 剩余续航和胎压", en: "Check SU7 range & tires" },
    reply: {
      zh: "您的 Xiaomi SU7 Max 当前剩余电量 92%（CLTC 续航 688 公里），四轮胎压均为 2.9 bar 正常范围，车辆已安全落锁。",
      en: "Your Xiaomi SU7 Max is at 92% charge (688 km range). All four tires read 2.9 bar nominal and doors are locked.",
    },
    steps: [
      {
        id: "cs-su7",
        device: "Xiaomi SU7 Max",
        action: { zh: "续航 688 km · 四轮胎压 2.9 bar 正常", en: "688 km · Tires 2.9 bar OK" },
        icon: Car,
        tone: "orange" as const,
      },
    ],
  },
];

export default function XiaomiHyperOSContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<XiaoAiMessage[]>(INITIAL_THREAD);
  const [draft, setDraft] = React.useState("");
  const [ranSteps, setRanSteps] = React.useState<Record<string, boolean>>({
    "st-su7": true,
  });

  const handleSend = (text: string, preset?: (typeof SUGGESTED_COMMANDS)[number]) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = "18:08";
    const userMsg: XiaoAiMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: { zh: trimmed, en: trimmed },
      time: now,
    };
    const botMsg: XiaoAiMessage = {
      id: `b-${Date.now() + 1}`,
      role: "assistant",
      text: preset
        ? preset.reply
        : {
            zh: `收到「${trimmed}」，小爱已同步检索人车家全生态设备状态并为您生成快捷控制卡片。`,
            en: `Got it: "${trimmed}". XiaoAi checked your Human x Car x Home devices and prepared an instant action card.`,
          },
      time: now,
      steps: preset
        ? preset.steps
        : [
            {
              id: `auto-${Date.now()}`,
              device: "HyperConnect Hub",
              action: { zh: "已同步附近设备状态", en: "Nearby ecosystem synced" },
              icon: Home,
              tone: "blue",
            },
          ],
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft("");
  };

  return (
    <div
      className="mi-alive-bg min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--mi-ink)",
        fontFamily: "var(--mi-font-sans)",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Floating XiaoAi Assistant Container */}
        <MiCard glass elevated className="space-y-5 p-5 sm:p-6">
          {/* Header */}
          <header
            className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
            style={{ borderColor: "var(--mi-border)" }}
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <HyperSquircleMark className="h-10 w-10" />
                <span
                  className="mi-alive-breathe absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2"
                  style={{
                    backgroundColor: "var(--mi-blue)",
                    borderColor: "var(--mi-bg-surface)",
                  }}
                />
              </div>
              <div>
                <h1
                  className="text-[18.5px] font-bold tracking-[-0.02em]"
                  style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
                >
                  {isZh ? "超级小爱 · 悬浮智慧助理" : "Super XiaoAi · Floating Assistant"}
                </h1>
                <p className="text-[12.5px]" style={{ color: "var(--mi-ink-muted)" }}>
                  {isZh
                    ? "跨应用识屏与人车家全生态自然语言调度"
                    : "Cross-app awareness and Human x Car x Home orchestration"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MiBadge tone="orange">
                <MiIcon icon={Sparkles} size="xs" />
                {isZh ? "多模态感知" : "Multimodal"}
              </MiBadge>
              <MiBadge tone="blue">{isZh ? "3 端已联" : "3 Linked"}</MiBadge>
            </div>
          </header>

          {/* Thread Messages */}
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`mi-sheet-in flex flex-col gap-1.5 ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className="max-w-[90%] space-y-3 px-4.5 py-3.5 text-[14px] leading-[1.65]"
                    style={{
                      borderRadius: "var(--mi-radius-card)",
                      backgroundColor: isUser ? "var(--mi-primary)" : "var(--mi-bg-surface)",
                      color: isUser ? "var(--mi-primary-fg)" : "var(--mi-ink-body)",
                      border: isUser ? "none" : "1px solid var(--mi-border)",
                      boxShadow: "var(--mi-shadow-card)",
                    }}
                  >
                    <p>{isZh ? msg.text.zh : msg.text.en}</p>

                    {msg.steps ? (
                      <div className="space-y-2 pt-1">
                        {msg.steps.map((step) => {
                          const done = Boolean(ranSteps[step.id]);
                          return (
                            <div
                              key={step.id}
                              className="flex flex-wrap items-center justify-between gap-3 p-3"
                              style={{
                                borderRadius: "var(--mi-radius-md)",
                                backgroundColor: "var(--mi-bg-canvas)",
                                border: "1px solid var(--mi-border)",
                              }}
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <span
                                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                                  style={{
                                    backgroundColor:
                                      step.tone === "orange"
                                        ? "var(--mi-primary-soft)"
                                        : "var(--mi-blue-soft)",
                                    color:
                                      step.tone === "orange"
                                        ? "var(--mi-primary-text)"
                                        : "var(--mi-blue-text)",
                                  }}
                                >
                                  <MiIcon icon={step.icon} size="sm" />
                                </span>
                                <div className="min-w-0">
                                  <div
                                    className="text-[13px] font-semibold"
                                    style={{ color: "var(--mi-ink)" }}
                                  >
                                    {step.device}
                                  </div>
                                  <div
                                    className="truncate text-[12px]"
                                    style={{ color: "var(--mi-ink-muted)" }}
                                  >
                                    {isZh ? step.action.zh : step.action.en}
                                  </div>
                                </div>
                              </div>

                              <MiButton
                                size="sm"
                                variant={done ? "outline" : step.tone === "orange" ? "primary" : "blue"}
                                onClick={() =>
                                  setRanSteps((prev) => ({ ...prev, [step.id]: !prev[step.id] }))
                                }
                              >
                                {done ? (
                                  <>
                                    <MiIcon icon={Check} size="xs" />
                                    {isZh ? "已执行" : "Active"}
                                  </>
                                ) : isZh ? (
                                  "立即执行"
                                ) : (
                                  "Run"
                                )}
                              </MiButton>
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                  <span
                    className="mi-tabular px-2 font-mono text-[11px]"
                    style={{ color: "var(--mi-ink-muted)" }}
                  >
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Suggested Scene Chips */}
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_COMMANDS.map((cmd) => (
              <button
                key={cmd.id}
                type="button"
                onClick={() => handleSend(isZh ? cmd.label.zh : cmd.label.en, cmd)}
                className="mi-control cursor-pointer px-3.5 py-2 text-[12.5px] font-medium focus-visible:outline-none"
                style={{
                  borderRadius: "var(--mi-radius-pill)",
                  backgroundColor: "var(--mi-bg-surface)",
                  color: "var(--mi-ink)",
                  border: "1px solid var(--mi-border-strong)",
                }}
              >
                {isZh ? cmd.label.zh : cmd.label.en}
              </button>
            ))}
          </div>

          {/* Floating Pill Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(draft);
            }}
            className="mi-focus-ring flex items-center gap-2.5 p-2 pl-4"
            style={{
              borderRadius: "var(--mi-radius-pill)",
              backgroundColor: "var(--mi-bg-surface)",
              border: "1px solid var(--mi-border-strong)",
              boxShadow: "var(--mi-shadow-card)",
            }}
          >
            <span style={{ color: "var(--mi-primary-text)" }}>
              <MiIcon icon={Mic} size="sm" />
            </span>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                isZh
                  ? "对小爱说：帮我备车 SU7、调低客厅空调或播放晚间歌单…"
                  : "Ask XiaoAi to prep SU7, adjust Mijia AC, or play music…"
              }
              className="h-9 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none"
              style={{ color: "var(--mi-ink)" }}
            />
            <button
              type="submit"
              aria-label={isZh ? "发送" : "Send"}
              className="mi-control flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
              style={{
                backgroundColor: "var(--mi-primary)",
                color: "var(--mi-primary-fg)",
              }}
            >
              <MiIcon icon={ArrowUp} size="sm" />
            </button>
          </form>
        </MiCard>
      </div>
    </div>
  );
}
