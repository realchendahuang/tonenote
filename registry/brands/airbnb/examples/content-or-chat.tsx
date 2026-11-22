import * as React from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  KeyRound,
  MapPin,
  MessageSquare,
  Send,
  ShieldCheck,
  Wifi,
} from "lucide-react";
import {
  AbbBadge,
  AbbButton,
  AbbIcon,
  AbbPriceBreakdownCard,
  AbbStayArtwork,
} from "../primitives";

type Locale = "zh" | "en";

interface ChatMsg {
  id: string;
  sender: "host" | "guest";
  time: string;
  zh: string;
  en: string;
}

const INITIAL_MESSAGES: ChatMsg[] = [
  {
    id: "m1",
    sender: "host",
    time: "10:14",
    zh: "你好！欢迎预订京都岚山雪松庭院。院子里的红枫刚染上秋色，我已经提前为你备好宇治煎茶与手绘周边咖啡地图。",
    en: "Hi! Welcome to our Kyoto Cedar Courtyard. The autumn maples are turning crisp red — I left fresh Uji sencha and a hand-drawn café map on the table.",
  },
  {
    id: "m2",
    sender: "guest",
    time: "10:22",
    zh: "太贴心了！我们周五下午 14:30 抵达嵯峨岚山站，请问可以先寄存行李吗？",
    en: "So thoughtful! Our train arrives at Saga-Arashiyama at 2:30 PM on Friday. Would an early bag drop be okay?",
  },
  {
    id: "m3",
    sender: "host",
    time: "10:25",
    zh: "完全没问题！13:30 之后就能用自助密码锁直接进入玄关放行李，密码和 Wi-Fi 信息我已同步在右侧「入住指南」里。",
    en: "Of course! The smart cedar gate unlocks after 1:30 PM for luggage drop-off. Your keypad code and Wi-Fi details are unlocked in the Check-In Guide.",
  },
];

export default function AirbnbMessagingGuideExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  const [messages, setMessages] = React.useState<ChatMsg[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [guideOpen, setGuideOpen] = React.useState(true);
  const [copiedCode, setCopiedCode] = React.useState(false);

  const quickReplies = isZh
    ? [
        "收到，我们 14:30 直接自助放行李！",
        "请问附近有推荐的早餐烘焙坊吗？",
        "太感谢了，期待周五见面！",
      ]
    : [
        "Got it, we'll drop bags at 2:30 PM!",
        "Any favorite morning bakery nearby?",
        "Thank you so much — see you Friday!",
      ];

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "guest",
        time: isZh ? "刚刚" : "Just now",
        zh: clean,
        en: clean,
      },
    ]);
    setDraft("");
  };

  const handleCopyCode = () => {
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div className="abb-canvas min-h-full w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Reservation Context Strip */}
        <header className="abb-hairline-card flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="abb-media-frame h-11 w-14 shrink-0">
              <AbbStayArtwork kind="kyoto" className="h-full w-full" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="truncate text-sm font-bold text-[var(--abb-ink)] sm:text-base"
                >
                  {isZh ? "Haruka · 超赞房东" : "Haruka · Superhost"}
                </h1>
                <AbbBadge variant="verified">
                  <AbbIcon icon={ShieldCheck} size="xs" />
                  {isZh ? "已确认行程 · 11月14–18日" : "Confirmed · Nov 14–18"}
                </AbbBadge>
              </div>
              <div className="truncate text-xs text-[var(--abb-ink-muted)]">
                {isZh
                  ? "日本京都 · 岚山雪松庭院 · 通常 10 分钟内回复"
                  : "Arashiyama Cedar Courtyard, Kyoto · Typically replies in 10 mins"}
              </div>
            </div>
          </div>

          <AbbButton
            size="sm"
            variant="outline"
            onClick={() => setGuideOpen((v) => !v)}
          >
            <AbbIcon icon={KeyRound} size="xs" />
            {isZh ? "自助入住指南" : "Check-in Guide"}
          </AbbButton>
        </header>

        {/* Main 2-Column Messaging + Check-In Guide & Booking Summary */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Guest-Host Messaging Thread */}
          <section className="abb-hairline-card flex min-w-0 flex-col overflow-hidden lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[var(--abb-border)] px-5 py-3.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--abb-ink)]">
                <AbbIcon icon={MessageSquare} size="sm" />
                <span>{isZh ? "行程对话" : "Trip Messages"}</span>
              </div>
              <span className="text-xs text-[var(--abb-ink-muted)]">
                {isZh ? "平台全程加密保护" : "Protected by HavenCover"}
              </span>
            </div>

            {/* Messages Feed */}
            <div className="space-y-4 p-5">
              {messages.map((msg) => {
                const isGuest = msg.sender === "guest";
                return (
                  <div
                    key={msg.id}
                    className={`abb-fade-up flex flex-col ${
                      isGuest ? "items-end" : "items-start"
                    }`}
                  >
                    <div className="mb-1 flex items-center gap-1.5 text-[11px] text-[var(--abb-ink-muted)]">
                      <span className="font-semibold text-[var(--abb-ink-secondary)]">
                        {isGuest
                          ? isZh
                            ? "你"
                            : "You"
                          : isZh
                            ? "Haruka（房东）"
                            : "Haruka (Host)"}
                      </span>
                      <span>·</span>
                      <span style={{ fontFamily: "var(--abb-font-mono)" }}>{msg.time}</span>
                    </div>

                    <div
                      style={{
                        backgroundColor: isGuest
                          ? "var(--abb-ink)"
                          : "var(--abb-surface-soft)",
                        color: isGuest ? "var(--abb-bg)" : "var(--abb-ink)",
                      }}
                      className="max-w-[88%] rounded-[14px] px-4 py-3 text-sm leading-relaxed"
                    >
                      {isZh ? msg.zh : msg.en}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Reply Chips & Input Composer */}
            <div className="space-y-3 border-t border-[var(--abb-border)] bg-[var(--abb-surface-soft)]/60 p-4">
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => sendMessage(qr)}
                    className="cursor-pointer rounded-full border border-[var(--abb-border)] bg-[var(--abb-surface)] px-3 py-1.5 text-xs font-medium text-[var(--abb-ink)] transition-colors hover:border-[var(--abb-ink)]"
                  >
                    {qr}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(draft);
                }}
                className="flex items-center gap-2 rounded-full border border-[var(--abb-border)] bg-[var(--abb-surface)] px-3.5 py-1.5 focus-within:border-[var(--abb-border-strong)]"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh ? "给房东 Haruka 发消息…" : "Write a message to Haruka..."
                  }
                  className="w-full min-w-0 bg-transparent text-sm text-[var(--abb-ink)] outline-none placeholder:text-[var(--abb-ink-muted)]"
                />
                <button
                  type="submit"
                  aria-label={isZh ? "发送消息" : "Send message"}
                  style={{ backgroundColor: "var(--abb-rausch)" }}
                  className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
                >
                  <AbbIcon icon={Send} size="xs" />
                </button>
              </form>
            </div>
          </section>

          {/* Right: Self Check-In Guide Drawer + Sticky Price Breakdown Card */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            {/* Interactive Check-In Guide Drawer */}
            <div className="abb-hairline-card overflow-hidden">
              <button
                type="button"
                onClick={() => setGuideOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-[var(--abb-surface-soft)]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <AbbIcon icon={KeyRound} size="sm" className="text-[var(--abb-rausch)]" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--abb-ink)]">
                      {isZh ? "自助入住指南与门锁密码" : "Self Check-In & House Guide"}
                    </div>
                    <div className="text-xs text-[var(--abb-ink-muted)]">
                      {isZh ? "入住当日 13:30 起自动生效" : "Active from 1:30 PM on arrival day"}
                    </div>
                  </div>
                </div>
                <AbbIcon icon={guideOpen ? ChevronUp : ChevronDown} size="sm" />
              </button>

              {guideOpen ? (
                <div className="abb-fade-up space-y-3.5 border-t border-[var(--abb-border)] p-5 text-xs">
                  {/* Smart Keypad Code Box */}
                  <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--abb-border)] bg-[var(--abb-surface-soft)] px-3.5 py-3">
                    <div>
                      <div className="text-[10px] font-bold tracking-wider text-[var(--abb-ink-muted)] uppercase">
                        {isZh ? "雪松木门智能密码" : "SMART KEYPAD CODE"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--abb-font-mono)" }}
                        className="mt-0.5 text-lg font-bold tracking-widest text-[var(--abb-ink)]"
                      >
                        4829#
                      </div>
                    </div>
                    <AbbButton size="sm" variant="outline" onClick={handleCopyCode}>
                      <AbbIcon icon={copiedCode ? Check : Copy} size="xs" />
                      {copiedCode
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : isZh
                          ? "复制"
                          : "Copy"}
                    </AbbButton>
                  </div>

                  <div className="space-y-2.5 text-[var(--abb-ink-secondary)]">
                    <div className="flex items-start gap-2.5">
                      <AbbIcon icon={MapPin} size="sm" className="mt-0.5 text-[var(--abb-ink-muted)]" />
                      <span>
                        {isZh
                          ? "从 JR 嵯峨岚山站北口步行 6 分钟，沿竹林石阶左转第三栋原木庭院。"
                          : "6-minute walk from JR Saga-Arashiyama North Exit; third cedar gate past the stone steps."}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <AbbIcon icon={Wifi} size="sm" className="mt-0.5 text-[var(--abb-ink-muted)]" />
                      <span>
                        <strong className="text-[var(--abb-ink)]">Wi-Fi:</strong> CedarCourtyard_5G ·{" "}
                        <span style={{ fontFamily: "var(--abb-font-mono)" }}>kyoto2026</span>
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <AbbIcon icon={Clock} size="sm" className="mt-0.5 text-[var(--abb-ink-muted)]" />
                      <span>
                        {isZh
                          ? "入住 15:00 后 · 退房 11:00 前 · 22:00 后保持庭院安静"
                          : "Check-in after 3:00 PM · Checkout by 11:00 AM · Quiet hours 10 PM"}
                      </span>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Sticky Booking Price Breakdown Card */}
            <AbbPriceBreakdownCard
              locale={locale}
              nightlyRate={240}
              nights={4}
              guests={2}
              rating="4.97"
              reviewCount={128}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
