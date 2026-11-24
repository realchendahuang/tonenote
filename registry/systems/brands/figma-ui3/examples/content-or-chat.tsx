import { Check, CheckCircle2, MessageCircle, Send } from "lucide-react";
import * as React from "react";
import {
  FigmaBadge,
  FigmaButton,
  FigmaIcon,
  FigmaLayerGlyph,
  FigmaMultiplayerCursor,
  FigmaSegmented,
  FigmaSelectionFrame,
  type FigmaLocale,
} from "../primitives";

interface PinMessage {
  id: string;
  author: string;
  initials: string;
  color: string;
  timeZh: string;
  timeEn: string;
  textZh: string;
  textEn: string;
  customText?: string;
}

interface CommentPin {
  id: string;
  number: number;
  xPercent: number;
  yPercent: number;
  color: string;
  targetName: string;
  tokenRef: string;
  resolved: boolean;
  messages: PinMessage[];
}

const INITIAL_PINS: CommentPin[] = [
  {
    id: "pin-1",
    number: 1,
    xPercent: 22,
    yPercent: 28,
    color: "var(--fig-pin-blue)",
    targetName: "Checkout / Summary Header",
    tokenRef: "card / elevation-base",
    resolved: false,
    messages: [
      {
        id: "m1",
        author: "Maya Lin",
        initials: "ML",
        color: "var(--fig-pin-coral)",
        timeZh: "8 分钟前",
        timeEn: "8m ago",
        textZh: "@Kai 建议把结账卡片标题与右侧标签间距再拉开一点，避免价格折行时显挤。",
        textEn:
          "@Kai let's add slightly more breathing room between the checkout title and plan tag so long prices never crowd.",
      },
      {
        id: "m2",
        author: "Kai Sato",
        initials: "KS",
        color: "var(--fig-pin-green)",
        timeZh: "3 分钟前",
        timeEn: "3m ago",
        textZh: "已更新到自动布局变量 spacing/card，明暗双主题都核对完毕！",
        textEn:
          "Bound to spacing/card auto-layout variable and checked across Light and Dark modes!",
      },
    ],
  },
  {
    id: "pin-2",
    number: 2,
    xPercent: 72,
    yPercent: 46,
    color: "var(--fig-pin-purple)",
    targetName: "❖ Button / Primary Variant",
    tokenRef: "component / primary-cta",
    resolved: false,
    messages: [
      {
        id: "m3",
        author: "Nora Chen",
        initials: "NC",
        color: "var(--fig-pin-purple)",
        timeZh: "24 分钟前",
        timeEn: "24m ago",
        textZh:
          "这套母组件 ❖ 和实例 ◇ 的变体结构非常清晰，开发同学切到 Dev Mode 就能直接复制变量名。",
        textEn:
          "This master ❖ and instance ◇ variant setup is super clear—engineering can inspect tokens straight in Dev Mode.",
      },
    ],
  },
  {
    id: "pin-3",
    number: 3,
    xPercent: 46,
    yPercent: 76,
    color: "var(--fig-pin-green)",
    targetName: "Order Summary Footer",
    tokenRef: "checkout / action-bar",
    resolved: true,
    messages: [
      {
        id: "m4",
        author: "Alex Park",
        initials: "AP",
        color: "var(--fig-pin-cyan)",
        timeZh: "1 小时前",
        timeEn: "1h ago",
        textZh: "底部确认按钮在手机端窄屏已改为自动换行对齐，没有裁切问题。",
        textEn: "Footer CTA now wraps cleanly on narrow mobile viewports with zero clipping.",
      },
    ],
  },
];

const COPY = {
  zh: {
    canvasBadge: "多人实时设计评审 · 3 处画布批注",
    canvasHint: "点击画布上的编号图钉（1 / 2 / 3）定位并查看批注线程",
    panelTitle: "画布批注",
    filterAll: "全部",
    filterOpen: "待处理",
    filterResolved: "已解决",
    resolveBtn: "标记已解决",
    reopenBtn: "重新打开",
    replyPlaceholder: "输入评审回复或 @提及协作者…",
    send: "发送",
    resolvedTag: "已解决",
    openTag: "待处理",
    emptyFilter: "该筛选分类下暂无批注。",
  },
  en: {
    canvasBadge: "Multiplayer Critique · 3 Canvas Pins",
    canvasHint: "Click any numbered pin (1 / 2 / 3) on the canvas to inspect its critique thread",
    panelTitle: "Comments",
    filterAll: "All",
    filterOpen: "Open",
    filterResolved: "Resolved",
    resolveBtn: "Resolve",
    reopenBtn: "Reopen",
    replyPlaceholder: "Reply to thread or @mention a teammate...",
    send: "Post",
    resolvedTag: "Resolved",
    openTag: "Open",
    emptyFilter: "No comment pins in this filter.",
  },
} as const;

export default function FigmaContentOrChatExample({ locale = "zh" }: { locale?: FigmaLocale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";
  const [pins, setPins] = React.useState<CommentPin[]>(INITIAL_PINS);
  const [activePinId, setActivePinId] = React.useState<string>("pin-1");
  const [filter, setFilter] = React.useState<"all" | "open" | "resolved">("all");
  const [replyText, setReplyText] = React.useState("");

  const filteredPins = pins.filter((p) => {
    if (filter === "open") return !p.resolved;
    if (filter === "resolved") return p.resolved;
    return true;
  });

  const activePin = pins.find((p) => p.id === activePinId) ?? pins[0];

  const toggleResolve = (id: string) => {
    setPins((prev) => prev.map((p) => (p.id === id ? { ...p, resolved: !p.resolved } : p)));
  };

  const sendReply = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = replyText.trim();
    if (!clean) return;
    const msg: PinMessage = {
      id: `reply-${Date.now()}`,
      author: isZh ? "我 (Reviewer)" : "You (Reviewer)",
      initials: "YO",
      color: "var(--fig-pin-blue)",
      timeZh: "刚刚",
      timeEn: "Just now",
      textZh: clean,
      textEn: clean,
      customText: clean,
    };
    setPins((prev) =>
      prev.map((p) => (p.id === activePin.id ? { ...p, messages: [...p.messages, msg] } : p))
    );
    setReplyText("");
  };

  return (
    <div className="fig-root fig-canvas min-h-[680px] p-4 sm:p-6">
      <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-[1.35fr_320px]">
        {/* ================================================================
         * Left: Pinned Design Critique Canvas
         * ================================================================ */}
        <main className="relative flex min-h-[460px] min-w-0 flex-col justify-between rounded-[14px] border border-[var(--fig-border)] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <FigmaBadge tone="blue">
              <FigmaIcon icon={MessageCircle} size="xs" />
              <span>{t.canvasBadge}</span>
            </FigmaBadge>
            <div className="flex items-center gap-3">
              <FigmaMultiplayerCursor name="Maya" color="#f24e1e" />
              <FigmaMultiplayerCursor
                name="Nora"
                color="#9747ff"
                className="hidden sm:inline-flex"
              />
            </div>
          </div>

          {/* Mock Artboard With Pinned Clickable Comment Pins */}
          <div className="relative mx-auto my-6 w-full max-w-md">
            <FigmaSelectionFrame
              label="Checkout / Design System v3.2"
              dimensions="440 × 292"
              mode={activePin.id === "pin-2" ? "component" : "selection"}
              selected
            >
              <div className="fig-panel relative space-y-4 p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-[3px] bg-[var(--fig-blue)]" />
                    <span className="text-xs font-semibold text-[var(--fig-ink)]">
                      {isZh ? "团队版结账摘要" : "Team Checkout Summary"}
                    </span>
                  </div>
                  <FigmaBadge tone="purple">
                    <FigmaLayerGlyph kind="component" size={10} />
                    <span>Variant=Dark</span>
                  </FigmaBadge>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div
                    style={{ backgroundColor: "var(--fig-well)" }}
                    className="space-y-1 rounded-[8px] p-3"
                  >
                    <div className="text-[10px] text-[var(--fig-ink-muted)]">
                      {isZh ? "订阅席位" : "Editor seats"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--fig-font-mono)" }}
                      className="text-sm font-semibold text-[var(--fig-ink)]"
                    >
                      12 seats
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--fig-well)" }}
                    className="space-y-1 rounded-[8px] p-3"
                  >
                    <div className="text-[10px] text-[var(--fig-ink-muted)]">
                      {isZh ? "月度合计" : "Monthly total"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--fig-font-mono)" }}
                      className="text-sm font-semibold text-[var(--fig-ink)]"
                    >
                      $180
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2">
                  <span className="rounded-[5px] bg-[var(--fig-blue)] px-3 py-1.5 text-[11px] font-semibold text-[var(--fig-blue-on-fill)]">
                    {isZh ? "确认升级" : "Confirm upgrade"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--fig-font-mono)" }}
                    className="text-[10.5px] text-[var(--fig-ink-muted)]"
                  >
                    {isZh ? "按年计费 · 随时取消" : "Billed annually"}
                  </span>
                </div>

                {/* Clickable Numbered Comment Pins Over Canvas */}
                {pins.map((pin) => {
                  const isActive = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setActivePinId(pin.id)}
                      style={{
                        left: `${pin.xPercent}%`,
                        top: `${pin.yPercent}%`,
                        backgroundColor: pin.resolved ? "var(--fig-green-fill)" : pin.color,
                        transform: isActive
                          ? "translate(-50%, -50%) scale(1.16)"
                          : "translate(-50%, -50%)",
                        boxShadow: isActive
                          ? "0 0 0 3px var(--fig-panel), 0 6px 14px rgba(0,0,0,0.45)"
                          : "0 4px 10px rgba(0,0,0,0.35)",
                      }}
                      className="fig-pin-pop fig-snap absolute z-10 flex h-7 w-7 items-center justify-center rounded-t-full rounded-br-full rounded-bl-[4px] text-xs font-bold text-[var(--fig-on-color)]"
                      title={pin.targetName}
                    >
                      {pin.resolved ? <Check size={13} strokeWidth={2.5} /> : pin.number}
                    </button>
                  );
                })}
              </div>
            </FigmaSelectionFrame>
          </div>

          <div className="text-center text-[11px] text-[var(--fig-ink-muted)]">{t.canvasHint}</div>
        </main>

        {/* ================================================================
         * Right: Floating UI3 Critique Thread Panel
         * ================================================================ */}
        <aside className="fig-panel flex min-w-0 flex-col justify-between gap-3 p-3.5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[var(--fig-ink)]">{t.panelTitle}</span>
              <FigmaSegmented
                value={filter}
                onChange={(v) => setFilter(v as "all" | "open" | "resolved")}
                options={[
                  { value: "all", label: t.filterAll },
                  { value: "open", label: t.filterOpen },
                  { value: "resolved", label: t.filterResolved },
                ]}
              />
            </div>

            {/* Pin Switcher Strip */}
            <div className="flex flex-wrap gap-1.5">
              {filteredPins.length === 0 ? (
                <div className="w-full py-3 text-center text-[11px] text-[var(--fig-ink-muted)]">
                  {t.emptyFilter}
                </div>
              ) : (
                filteredPins.map((pin) => {
                  const isActive = pin.id === activePin.id;
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      onClick={() => setActivePinId(pin.id)}
                      style={{
                        backgroundColor: isActive ? "var(--fig-blue-soft)" : "var(--fig-well)",
                        borderColor: isActive ? "var(--fig-blue-border)" : "transparent",
                        color: isActive ? "var(--fig-blue-fg)" : "var(--fig-ink-secondary)",
                      }}
                      className="fig-snap inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-1 text-[11px] font-medium"
                    >
                      <span
                        style={{ backgroundColor: pin.resolved ? "var(--fig-green)" : pin.color }}
                        className="flex h-4 w-4 items-center justify-center rounded-full text-[9.5px] font-bold text-[var(--fig-on-color)]"
                      >
                        {pin.number}
                      </span>
                      <span>#{pin.number}</span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Active Pin Thread Details */}
            <div style={{ borderColor: "var(--fig-divider)" }} className="space-y-3 border-t pt-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-[var(--fig-ink)]">
                    #{activePin.number} · {activePin.targetName}
                  </div>
                  <div
                    style={{ fontFamily: "var(--fig-font-mono)" }}
                    className="mt-0.5 truncate text-[10px] text-[var(--fig-purple-fg)]"
                  >
                    {activePin.tokenRef}
                  </div>
                </div>
                <FigmaButton
                  variant={activePin.resolved ? "secondary" : "blue"}
                  size="xs"
                  onClick={() => toggleResolve(activePin.id)}
                >
                  <FigmaIcon icon={CheckCircle2} size="xs" />
                  <span>{activePin.resolved ? t.reopenBtn : t.resolveBtn}</span>
                </FigmaButton>
              </div>

              {/* Messages */}
              <div className="max-h-[300px] space-y-2.5 overflow-y-auto pr-1">
                {activePin.messages.map((m) => (
                  <div
                    key={m.id}
                    style={{ backgroundColor: "var(--fig-well)" }}
                    className="space-y-1.5 rounded-[8px] p-2.5 text-[11.5px]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{ backgroundColor: m.color }}
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9.5px] font-bold text-[var(--fig-on-color)]"
                        >
                          {m.initials}
                        </span>
                        <span className="font-semibold text-[var(--fig-ink)]">{m.author}</span>
                      </div>
                      <span className="text-[10px] text-[var(--fig-ink-tertiary)]">
                        {isZh ? m.timeZh : m.timeEn}
                      </span>
                    </div>
                    <p className="leading-relaxed text-[var(--fig-ink-secondary)]">
                      {m.customText ?? (isZh ? m.textZh : m.textEn)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Reply Composer */}
          <form
            onSubmit={sendReply}
            style={{ borderColor: "var(--fig-divider)" }}
            className="flex items-center gap-1.5 border-t pt-3"
          >
            <div className="fig-input-well flex min-w-0 flex-1 items-center px-2.5">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={t.replyPlaceholder}
                className="w-full min-w-0 bg-transparent text-[11.5px] text-[var(--fig-ink)] placeholder:text-[var(--fig-ink-tertiary)] focus:outline-none"
              />
            </div>
            <FigmaButton type="submit" variant="blue" size="sm" aria-label={t.send}>
              <FigmaIcon icon={Send} size="xs" />
            </FigmaButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
