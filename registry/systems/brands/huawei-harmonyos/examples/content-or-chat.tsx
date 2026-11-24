import {
  ArrowUp,
  Car,
  Check,
  CloudSun,
  Compass,
  Laptop,
  MapPin,
  Mic,
  Plane,
  Sparkles,
  Tablet,
} from "lucide-react";
import * as React from "react";
import {
  HarmonyRingMark,
  HmBadge,
  HmButton,
  HmCard,
  HmIcon,
  HmLiveCapsule,
} from "../primitives";

interface HandoffAction {
  id: string;
  target: string;
  label: { zh: string; en: string };
  detail: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: { zh: string; en: string };
  time: string;
  handoffCard?: HandoffAction;
  showFlightLive?: boolean;
}

const INITIAL_MESSAGES: AssistantMessage[] = [
  {
    id: "m1",
    role: "user",
    content: {
      zh: "帮我整理今晚飞上海的行程，并把登机口卡片同步到手表，顺便把会议纪要转到 MatePad Pro 上批注。",
      en: "Organize tonight's flight to Shanghai, sync the gate card to my Watch, and hand off the meeting notes to MatePad Pro.",
    },
    time: "16:20",
  },
  {
    id: "m2",
    role: "assistant",
    content: {
      zh: "已为您汇总今晚国航 CA1832 行程并在实况窗置顶提醒。前往首都机场 T3 的路线已预加载至智驾座舱，会议纪要文档也已准备好一键接续至 MatePad Pro。",
      en: "I've pinned Flight CA1832 to your Live View capsule, preloaded the route to Beijing PEK T3 into the Car Cockpit, and queued your meeting notes for one-tap handoff to MatePad Pro.",
    },
    time: "16:20",
    showFlightLive: true,
    handoffCard: {
      id: "doc-pad",
      target: "MatePad Pro 13.2",
      label: { zh: "接续至平板批注", en: "Continue on MatePad" },
      detail: {
        zh: "Q4 设计评审纪要 · 第 4 节 · 支持星闪手写笔同步",
        en: "Q4 Design Review Notes · Section 4 · Stylus sync ready",
      },
      icon: Tablet,
    },
  },
];

const QUICK_INTENTS = [
  {
    id: "car",
    label: { zh: "发送机场路线到车机", en: "Send airport route to car" },
    reply: {
      zh: "已将北京首都国际机场 T3 航站楼出发层路线推送至车机导航，当前路况畅通，预计车程 42 分钟。",
      en: "Airport route to Terminal 3 Departures has been pushed to your Car Cockpit. Traffic is clear, ETA 42 minutes.",
    },
    card: {
      id: "car-nav",
      target: "HarmonyOS Cockpit",
      label: { zh: "车机导航已就绪", en: "Cockpit Nav Ready" },
      detail: { zh: "预计 17:15 抵达 T3 · 车内预冷 22°C", en: "ETA 17:15 at T3 · Cabin 22°C" },
      icon: Car,
    },
  },
  {
    id: "weather",
    label: { zh: "查看上海虹桥落地天气", en: "Check Shanghai arrival weather" },
    reply: {
      zh: "今晚 21:30 上海虹桥多云转晴，气温 19°C，微风湿度 62%，已将目的地天气卡片加入桌面负一屏。",
      en: "Shanghai Hongqiao at 21:30 will be partly cloudy at 19°C with light breeze. Added a destination weather widget to your Minus-One screen.",
    },
    card: {
      id: "sha-weather",
      target: "Service Widget 2x2",
      label: { zh: "已固定至负一屏", en: "Pinned to Smart Feed" },
      detail: { zh: "上海 · 虹桥 19°C · 适宜轻薄外套", en: "Shanghai · 19°C · Light jacket advised" },
      icon: CloudSun,
    },
  },
  {
    id: "laptop",
    label: { zh: "把登机牌同步到电脑日历", en: "Sync boarding pass to laptop" },
    reply: {
      zh: "已通过分布式日程服务将 CA1832 航班卡片与登机口信息同步至 MateBook X Pro 桌面日程。",
      en: "Flight CA1832 and gate details are now synced to MateBook X Pro via Distributed Calendar.",
    },
    card: {
      id: "laptop-cal",
      target: "MateBook X Pro",
      label: { zh: "跨端日程已同步", en: "Calendar Synced" },
      detail: { zh: "今晚 19:20 起飞 · B24 登机口", en: "Departs 19:20 · Gate B24" },
      icon: Laptop,
    },
  },
];

export default function HarmonyOSContentOrChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<AssistantMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = React.useState("");
  const [executedCards, setExecutedCards] = React.useState<Record<string, boolean>>({});

  const sendMessage = (text: string, preset?: (typeof QUICK_INTENTS)[number]) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = "16:24";
    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: { zh: trimmed, en: trimmed },
      time: now,
    };
    const replyMsg: AssistantMessage = {
      id: `a-${Date.now() + 1}`,
      role: "assistant",
      content: preset
        ? preset.reply
        : {
            zh: `已收到指令「${trimmed}」，正在通过超级终端协同附近设备并生成实时服务卡片。`,
            en: `Received "${trimmed}". Coordinating nearby Super Device nodes and preparing a live service card.`,
          },
      time: now,
      handoffCard: preset
        ? preset.card
        : {
            id: `auto-${Date.now()}`,
            target: "Super Device Hub",
            label: { zh: "多端流转已就绪", en: "Handoff Queued" },
            detail: { zh: "可随时推送至平板或智慧屏继续处理", en: "Ready to push to tablet or display" },
            icon: Compass,
          },
    };
    setMessages((prev) => [...prev, userMsg, replyMsg]);
    setInput("");
  };

  return (
    <div
      className="hm-horizon min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--hm-ink)",
        fontFamily: "var(--hm-font-sans)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12">
        {/* Left: Celia Continuity Stream */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--hm-primary)",
                  color: "var(--hm-primary-fg)",
                  boxShadow: "var(--hm-shadow-orbit)",
                }}
              >
                <HarmonyRingMark className="h-5.5 w-5.5" />
              </div>
              <div>
                <h1
                  className="text-[19px] font-bold tracking-[-0.02em]"
                  style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
                >
                  {isZh ? "小艺智慧助手 · 跨端协同" : "Celia Smart Continuity"}
                </h1>
                <p className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                  {isZh
                    ? "理解多端上下文，一句话调度实况窗、平板接续与车载导航"
                    : "Understands multi-device context to coordinate Live View, tablet handoff, and cockpit routes"}
                </p>
              </div>
            </div>
            <HmBadge tone="brand">
              <HmIcon icon={Sparkles} size="xs" />
              {isZh ? "端云协同" : "On-Device AI"}
            </HmBadge>
          </header>

          {/* Messages Feed */}
          <div className="space-y-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-2 ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className="max-w-[88%] space-y-3.5 px-4.5 py-3.5 text-[14px] leading-[1.65]"
                    style={{
                      borderRadius: "var(--hm-radius-card)",
                      backgroundColor: isUser ? "var(--hm-primary)" : "var(--hm-bg-surface)",
                      color: isUser ? "var(--hm-primary-fg)" : "var(--hm-ink-body)",
                      border: isUser ? "none" : "1px solid var(--hm-border)",
                      boxShadow: "var(--hm-shadow-card)",
                    }}
                  >
                    <p>{isZh ? msg.content.zh : msg.content.en}</p>

                    {msg.showFlightLive ? (
                      <div className="pt-1">
                        <HmLiveCapsule
                          icon={Plane}
                          title={isZh ? "国航 CA1832 · B24" : "Flight CA1832 · B24"}
                          metric={isZh ? "19:20 起飞" : "19:20 Dep"}
                          detailTitle={isZh ? "北京首都 T3 → 上海虹桥 T2" : "PEK T3 → SHA T2"}
                          detailSub={isZh ? "已同步手表震动提醒 · 座位 12A" : "Watch haptics active · Seat 12A"}
                          progress={64}
                        />
                      </div>
                    ) : null}

                    {msg.handoffCard ? (
                      <div
                        className="flex flex-wrap items-center justify-between gap-3 p-3.5"
                        style={{
                          borderRadius: "var(--hm-radius-md)",
                          backgroundColor: "var(--hm-bg-canvas)",
                          border: "1px solid var(--hm-border)",
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center"
                            style={{
                              borderRadius: "var(--hm-radius-sm)",
                              backgroundColor: "var(--hm-primary-soft)",
                              color: "var(--hm-primary-text)",
                            }}
                          >
                            <HmIcon icon={msg.handoffCard.icon} size="md" />
                          </span>
                          <div className="min-w-0">
                            <div
                              className="text-[13px] font-semibold"
                              style={{ color: "var(--hm-ink)" }}
                            >
                              {msg.handoffCard.target}
                            </div>
                            <div
                              className="truncate text-[12px]"
                              style={{ color: "var(--hm-ink-muted)" }}
                            >
                              {isZh ? msg.handoffCard.detail.zh : msg.handoffCard.detail.en}
                            </div>
                          </div>
                        </div>

                        <HmButton
                          variant={executedCards[msg.handoffCard.id] ? "outline" : "soft"}
                          size="sm"
                          onClick={() =>
                            setExecutedCards((prev) => ({
                              ...prev,
                              [msg.handoffCard!.id]: true,
                            }))
                          }
                        >
                          {executedCards[msg.handoffCard.id] ? (
                            <>
                              <HmIcon icon={Check} size="xs" />
                              {isZh ? "已流转" : "Transferred"}
                            </>
                          ) : isZh ? (
                            msg.handoffCard.label.zh
                          ) : (
                            msg.handoffCard.label.en
                          )}
                        </HmButton>
                      </div>
                    ) : null}
                  </div>
                  <span
                    className="hm-tabular px-2 font-mono text-[11px]"
                    style={{ color: "var(--hm-ink-muted)" }}
                  >
                    {msg.time}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Quick Scenario Chips */}
          <div className="flex flex-wrap gap-2">
            {QUICK_INTENTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => sendMessage(isZh ? item.label.zh : item.label.en, item)}
                className="hm-control cursor-pointer px-3.5 py-2 text-[12.5px] font-medium focus-visible:outline-none"
                style={{
                  borderRadius: "var(--hm-radius-pill)",
                  backgroundColor: "var(--hm-bg-surface)",
                  color: "var(--hm-ink)",
                  border: "1px solid var(--hm-border)",
                  boxShadow: "var(--hm-shadow-card)",
                }}
              >
                {isZh ? item.label.zh : item.label.en}
              </button>
            ))}
          </div>

          {/* Bottom Composer Capsule */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="hm-focus-ring flex items-center gap-2.5 p-2.5 pl-4"
            style={{
              borderRadius: "var(--hm-radius-pill)",
              backgroundColor: "var(--hm-bg-surface)",
              border: "1px solid var(--hm-border-strong)",
              boxShadow: "var(--hm-shadow-float)",
            }}
          >
            <HmIcon icon={Mic} size="sm" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isZh
                  ? "告诉小艺：同步日程、切换耳机或接续平板文档…"
                  : "Ask Celia to hand off a document, route audio, or pin a trip…"
              }
              className="h-9 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none"
              style={{ color: "var(--hm-ink)" }}
            />
            <button
              type="submit"
              aria-label={isZh ? "发送" : "Send"}
              className="hm-control flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
              style={{
                backgroundColor: "var(--hm-primary)",
                color: "var(--hm-primary-fg)",
              }}
            >
              <HmIcon icon={ArrowUp} size="sm" />
            </button>
          </form>
        </div>

        {/* Right: Smart Suggestions Sidebar (小艺建议) */}
        <aside className="space-y-4 lg:col-span-4">
          <HmCard className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[14.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                {isZh ? "小艺建议 · 负一屏" : "Smart Suggestions"}
              </span>
              <HmBadge tone="brand">{isZh ? "场景感知" : "Context"}</HmBadge>
            </div>
            <div className="space-y-3">
              {[
                {
                  icon: MapPin,
                  title: { zh: "出发去首都机场 T3", en: "Depart for PEK Terminal 3" },
                  meta: { zh: "建议 17:00 出发 · 路况畅通", en: "Leave by 17:00 · Clear traffic" },
                },
                {
                  icon: Tablet,
                  title: { zh: "平板接续阅读", en: "Continue on MatePad" },
                  meta: { zh: "架构设计白皮书 · 第 18 页", en: "Architecture Brief · Page 18" },
                },
                {
                  icon: CloudSun,
                  title: { zh: "上海晚间降温提醒", en: "Evening breeze in Shanghai" },
                  meta: { zh: "19°C · 建议随身携带薄外套", en: "19°C · Bring a light jacket" },
                },
              ].map((tip) => (
                <div
                  key={tip.title.en}
                  className="flex items-start gap-3 p-3"
                  style={{
                    borderRadius: "var(--hm-radius-md)",
                    backgroundColor: "var(--hm-bg-canvas)",
                  }}
                >
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: "var(--hm-primary-soft)",
                      color: "var(--hm-primary-text)",
                    }}
                  >
                    <HmIcon icon={tip.icon} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                      {isZh ? tip.title.zh : tip.title.en}
                    </div>
                    <div className="text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                      {isZh ? tip.meta.zh : tip.meta.en}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HmCard>
        </aside>
      </div>
    </div>
  );
}
