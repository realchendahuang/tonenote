import { Heart, MessageCircleHeart, Send, Sparkles, Sticker } from "lucide-react";
import * as React from "react";
import {
  KWP_STICKERS,
  KwpBadge,
  KwpButton,
  KwpCard,
  KwpIcon,
  KwpInput,
  KwpSparkleSvg,
  KwpStickerArt,
  KwpTabs,
  type KwpFlavor,
  type KwpLocale,
  type KwpStickerId,
} from "../primitives";

type ClubChannel = "doodle" | "boba" | "desk";

interface ChatNote {
  id: string;
  channel: ClubChannel;
  author: string;
  handle: string;
  time: string;
  flavor: Exclude<KwpFlavor, "cream">;
  sticker: KwpStickerId;
  likes: number;
  liked?: boolean;
  text: { zh: string; en: string } | string;
}

const INITIAL_MESSAGES: ChatNote[] = [
  {
    id: "m1",
    channel: "doodle",
    author: "Momo",
    handle: "@mochi_momo",
    time: "14:22",
    flavor: "strawberry",
    sticker: "strawberry",
    likes: 18,
    text: {
      zh: "刚把草莓奶霜和星星贴纸贴满整页周计划，连周一都变得软乎乎的！",
      en: "Covered my Monday weekly spread in strawberry milk and butter star stickers — instant mood lift!",
    },
  },
  {
    id: "m2",
    channel: "doodle",
    author: "Yuzu",
    handle: "@mochi_yuzu",
    time: "14:35",
    flavor: "lavender",
    sticker: "cloud",
    likes: 12,
    text: {
      zh: "有人想用薄荷哈密瓜贴纸换我的限定薰衣草云朵吗？全新未拆袋～",
      en: "Anyone want to swap a Mint Melon sticker sheet for my limited Lavender Cloud? Freshly sealed!",
    },
  },
  {
    id: "m3",
    channel: "boba",
    author: "Hana",
    handle: "@mochi_hana",
    time: "15:08",
    flavor: "lemon",
    sticker: "boba",
    likes: 24,
    text: {
      zh: "今日份三分糖黑糖珍珠配奶盖，再顺手画了一只圆滚滚麻薯在杯套上。",
      en: "30% sugar brown-sugar boba with cheese foam today, plus a tiny smiling mochi doodle on the sleeve.",
    },
  },
  {
    id: "m4",
    channel: "desk",
    author: "Sora",
    handle: "@mochi_sora",
    time: "16:02",
    flavor: "mint",
    sticker: "melon",
    likes: 15,
    text: {
      zh: "给键盘换了薄荷苏打和奶油柠檬配色键帽，敲日记的时候开心值拉满！",
      en: "Swapped in mint soda and butter lemon keycaps — typing journal spreads feels like candy now!",
    },
  },
];

export default function KawaiiPastelContentOrChat({ locale = "zh" }: { locale?: KwpLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<ClubChannel>("doodle");
  const [messages, setMessages] = React.useState<ChatNote[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | undefined>();
  const [attachSticker, setAttachSticker] = React.useState<KwpStickerId>("ribbon");

  // Live Greeting Card Swapper
  const [cardFlavor, setCardFlavor] = React.useState<Exclude<KwpFlavor, "cream">>("strawberry");
  const [cardSticker, setCardSticker] = React.useState<KwpStickerId>("mochi");
  const [cardNote, setCardNote] = React.useState(
    isZh
      ? "送你一颗草莓味的小星星，今天也要闪闪发光！"
      : "Sending you a strawberry sparkle star — shine bright today!"
  );

  const visibleMessages = messages.filter((m) => m.channel === channel);

  const toggleLike = (id: string) => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, liked: !m.liked, likes: m.liked ? m.likes - 1 : m.likes + 1 } : m
      )
    );
  };

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (text.length < 2) {
      setDraftError(
        isZh ? "写上至少 2 个字再盖章发送哦～" : "Write at least 2 characters before stamping!"
      );
      return;
    }
    setDraftError(undefined);
    const flavorByChannel: Record<ClubChannel, Exclude<KwpFlavor, "cream">> = {
      doodle: "strawberry",
      boba: "lemon",
      desk: "mint",
    };
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        channel,
        author: isZh ? "你 (麻薯会员)" : "You (Club Pal)",
        handle: "@mochi_you",
        time: "NOW",
        flavor: flavorByChannel[channel],
        sticker: attachSticker,
        likes: 1,
        liked: true,
        text,
      },
    ]);
    setDraft("");
  };

  return (
    <div className="kwp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Channel Switcher Header */}
        <KwpCard flavor="cream" className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div
              style={{
                backgroundColor: "var(--kwp-lavender)",
                borderColor: "var(--kwp-border)",
                borderWidth: "2.5px",
                boxShadow: "0 3px 0 var(--kwp-shadow-color)",
              }}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            >
              <KwpIcon icon={MessageCircleHeart} size="md" />
            </div>
            <div className="min-w-0">
              <h1 className="kwp-display text-xl font-bold sm:text-2xl">
                {isZh ? "甜度气泡社区与贴纸交换屋" : "Candy Club Chat & Sticker Swap"}
              </h1>
              <p className="text-xs font-semibold text-[var(--kwp-ink-muted)]">
                {isZh
                  ? "挑选贴纸印章发消息，或在右侧制作一张即时粉彩贺卡"
                  : "Send messages stamped with pastel stickers or customize a live greeting card"}
              </p>
            </div>
          </div>

          <KwpTabs<ClubChannel>
            value={channel}
            onChange={setChannel}
            items={[
              { id: "doodle", label: "#daily-doodle", flavor: "strawberry" },
              { id: "boba", label: "#boba-diary", flavor: "lemon" },
              { id: "desk", label: "#pastel-desk", flavor: "mint" },
            ]}
          />
        </KwpCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7: Interactive Candy Chat Feed + Stamped Composer */}
          <KwpCard
            flavor="cream"
            dotted
            className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-7"
          >
            <div className="space-y-3">
              {visibleMessages.map((msg) => (
                <article
                  key={msg.id}
                  style={{
                    backgroundColor:
                      msg.flavor === "strawberry"
                        ? "var(--kwp-strawberry)"
                        : msg.flavor === "lavender"
                          ? "var(--kwp-lavender)"
                          : msg.flavor === "mint"
                            ? "var(--kwp-mint)"
                            : "var(--kwp-lemon)",
                    borderColor: "var(--kwp-border)",
                    borderWidth: "2.5px",
                    boxShadow: "var(--kwp-shadow-jelly-sm)",
                  }}
                  className="rounded-3xl p-4"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--kwp-bg-surface)",
                          borderColor: "var(--kwp-border)",
                          borderWidth: "2px",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl"
                      >
                        <KwpStickerArt kind={msg.sticker} className="h-7 w-7" />
                      </span>
                      <div>
                        <div className="kwp-display text-sm font-bold">{msg.author}</div>
                        <div className="kwp-mono text-[10px] font-bold text-[var(--kwp-ink-muted)]">
                          {msg.handle} · {msg.time}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLike(msg.id)}
                      style={{
                        backgroundColor: msg.liked
                          ? "var(--kwp-bg-surface)"
                          : "var(--kwp-bg-elevated)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                        boxShadow: "0 2px 0 var(--kwp-shadow-color)",
                      }}
                      className="kwp-mono inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpIcon
                        icon={Heart}
                        size="xs"
                        className={
                          msg.liked ? "fill-[var(--kwp-pink)] text-[var(--kwp-border)]" : ""
                        }
                      />
                      <span>{msg.likes}</span>
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed font-semibold text-[var(--kwp-ink)]">
                    {typeof msg.text === "string" ? msg.text : isZh ? msg.text.zh : msg.text.en}
                  </p>
                </article>
              ))}
            </div>

            {/* Stamped Message Composer */}
            <form
              onSubmit={sendMessage}
              style={{
                backgroundColor: "var(--kwp-bg-elevated)",
                borderColor: "var(--kwp-border)",
                borderWidth: "2.5px",
              }}
              className="space-y-3 rounded-3xl p-3.5"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="kwp-mono mr-1 inline-flex items-center gap-1 text-[10px] font-bold text-[var(--kwp-ink-muted)]">
                  <KwpIcon icon={Sticker} size="xs" />
                  <span>{isZh ? "附带贴纸:" : "STAMP:"}</span>
                </span>
                {(["ribbon", "strawberry", "star", "boba", "melon"] as const).map((sid) => {
                  const picked = attachSticker === sid;
                  return (
                    <button
                      key={sid}
                      type="button"
                      onClick={() => setAttachSticker(sid)}
                      style={{
                        backgroundColor: picked ? "var(--kwp-lemon)" : "var(--kwp-bg-surface)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                      }}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpStickerArt kind={sid} className="h-6 w-6" />
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <KwpInput
                    value={draft}
                    onChange={(e) => {
                      setDraft(e.target.value);
                      if (draftError) setDraftError(undefined);
                    }}
                    error={draftError}
                    placeholder={
                      isZh
                        ? "分享你的贴纸战利品或今日小确幸..."
                        : "Share a sticker swap or cozy daily note..."
                    }
                    aria-label={isZh ? "发送气泡消息" : "Send candy chat message"}
                  />
                </div>
                <KwpButton type="submit" variant="pink" className="shrink-0">
                  <KwpIcon icon={Send} size="xs" />
                  <span>{isZh ? "贴纸发送" : "Send Pop"}</span>
                </KwpButton>
              </div>
            </form>
          </KwpCard>

          {/* Right 5: Live Pastel Greeting Card Customizer */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <KwpCard flavor={cardFlavor} className="relative space-y-4">
              <div className="flex items-center justify-between gap-2">
                <KwpBadge flavor="cream" sparkle>
                  {isZh ? "实时粉彩贺卡预览" : "LIVE PASTEL CARD"}
                </KwpBadge>
                <KwpSparkleSvg className="h-6 w-6" twinkle />
              </div>

              <div
                style={{
                  backgroundColor: "var(--kwp-bg-surface)",
                  borderColor: "var(--kwp-border)",
                  borderWidth: "2.5px",
                  boxShadow: "var(--kwp-shadow-jelly-sm)",
                }}
                className="flex flex-col items-center gap-3 rounded-3xl p-5 text-center"
              >
                <KwpStickerArt kind={cardSticker} className="h-20 w-20" />
                <p className="kwp-display text-base font-bold text-[var(--kwp-ink)]">
                  {cardNote || (isZh ? "写下一句甜甜的话吧～" : "Write a sweet pastel note!")}
                </p>
                <span className="kwp-mono text-[10px] font-bold text-[var(--kwp-pink-text)]">
                  FROM MOCHIPOP STUDIO · ★
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {(["strawberry", "lavender", "mint", "lemon"] as const).map((fl) => (
                    <KwpButton
                      key={fl}
                      size="xs"
                      variant={fl}
                      active={cardFlavor === fl}
                      onClick={() => setCardFlavor(fl)}
                    >
                      {fl.toUpperCase()}
                    </KwpButton>
                  ))}
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {KWP_STICKERS.slice(0, 4).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setCardSticker(s.id)}
                      style={{
                        backgroundColor:
                          cardSticker === s.id ? "var(--kwp-lemon)" : "var(--kwp-bg-surface)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                      }}
                      className="flex cursor-pointer items-center justify-center rounded-xl p-1.5 focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpStickerArt kind={s.id} className="h-8 w-8" />
                    </button>
                  ))}
                </div>

                <KwpInput
                  label={isZh ? "贺卡祝福文案" : "CARD MESSAGE"}
                  value={cardNote}
                  onChange={(e) => setCardNote(e.target.value)}
                />
              </div>
            </KwpCard>

            <KwpCard flavor="lemon" className="flex items-center gap-3">
              <KwpIcon icon={Sparkles} size="md" className="text-[var(--kwp-ink)]" />
              <p className="text-xs font-bold text-[var(--kwp-ink-secondary)]">
                {isZh
                  ? "本周交换主题：草莓奶霜 × 晚安弯月，发送带贴纸消息可解锁 2 枚徽章！"
                  : "This week's swap theme: Strawberry Milk × Sleepy Moon — send a stamped message to collect badges!"}
              </p>
            </KwpCard>
          </div>
        </div>
      </div>
    </div>
  );
}
