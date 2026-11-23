import { CheckCircle2, MessageSquare, Monitor, Send, Smartphone } from "lucide-react";
import * as React from "react";
import { HarborGridMark, TdsButton, TdsCard, TdsTag } from "../primitives";

interface HandoffNote {
  id: string;
  sender: string;
  terminal: "Web" | "Mini-Program";
  time: string;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: HandoffNote[] = [
  {
    id: "hn-1",
    sender: "Wei Jun",
    terminal: "Web",
    time: "15:08",
    body: {
      zh: "桌面端与小程序端均已统一绑定 --tds-brand、--tds-bg-page 与 8px 空间模数，切换深色模式时无需覆写业务样式。",
      en: "Both Web and Mini-Program builds now consume --tds-brand, --tds-bg-page, and the 8px spacing scale with zero custom dark overrides.",
    },
  },
  {
    id: "hn-2",
    sender: "Mei Lin",
    terminal: "Mini-Program",
    time: "15:16",
    body: {
      zh: "小程序端卡片圆角统一使用 --tds-radius-lg (9px)，主按钮热区保持 44px 以上，已通过真机无障碍点击校验。",
      en: "Mini-Program cards lock to --tds-radius-lg (9px) with >= 44px touch targets and passed on-device accessibility checks.",
    },
  },
];

export default function TdsContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [highlightToken, setHighlightToken] = React.useState<"brand" | "surface" | "radius">(
    "brand"
  );
  const [notes, setNotes] = React.useState<HandoffNote[]>(INITIAL_NOTES);
  const [message, setMessage] = React.useState("");

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `hn-${Date.now()}`,
        sender: isZh ? "跨端评审员" : "Cross-Terminal Reviewer",
        terminal: "Mini-Program",
        time: "15:24",
        body: { zh: trimmed, en: trimmed },
      },
    ]);
    setMessage("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--tds-bg-container)",
          borderColor: "var(--tds-stroke)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <HarborGridMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "桌面与小程序语义令牌对照台" : "Desktop & Mini-Program Token Parity Studio"}
              </h1>
              <p className="text-xs text-[var(--tds-ink-muted)]">
                {isZh
                  ? "同源 CSS Token 实时双端映射与交付问答"
                  : "Shared semantic token parity & handoff log"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "brand", zh: "高亮品牌蓝", en: "Focus Brand" },
                { id: "surface", zh: "高亮中性面", en: "Focus Surfaces" },
                { id: "radius", zh: "高亮圆角差", en: "Focus Radii" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setHighlightToken(opt.id)}
                style={{
                  backgroundColor:
                    highlightToken === opt.id ? "var(--tds-brand)" : "var(--tds-bg-component)",
                  color:
                    highlightToken === opt.id
                      ? "var(--tds-ink-on-brand)"
                      : "var(--tds-ink-secondary)",
                  borderRadius: "var(--tds-radius-sm)",
                }}
                className="tds-ctrl tds-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
              >
                {isZh ? opt.zh : opt.en}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Side-by-Side Web & Mini-Program Parity Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <TdsCard className="space-y-4 p-5">
              <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <Monitor size={15} style={{ color: "var(--tds-brand-ink)" }} />
                  <span>{isZh ? "Web 桌面控制台" : "Web Console"}</span>
                </span>
                <TdsTag tone="brand">r-md · 6px</TdsTag>
              </div>
              <div
                style={{
                  backgroundColor:
                    highlightToken === "surface"
                      ? "var(--tds-brand-soft)"
                      : "var(--tds-bg-secondary)",
                  borderColor:
                    highlightToken === "radius" ? "var(--tds-brand)" : "var(--tds-stroke)",
                  borderRadius: "var(--tds-radius-md)",
                }}
                className="tds-ctrl border p-4"
              >
                <div className="text-xs font-semibold text-[var(--tds-ink)]">
                  {isZh ? "工单审批卡片（桌面标准）" : "Approval Card (Desktop)"}
                </div>
                <p className="mt-1 text-xs text-[var(--tds-ink-secondary)]">
                  {isZh
                    ? "容器圆角 6px，按钮圆角 3px，高度 32px。"
                    : "6px card radius, 3px button radius, 32px height."}
                </p>
                <div className="mt-3 flex gap-2">
                  <TdsButton variant="base" size="sm">
                    {isZh ? "确认发布" : "Confirm"}
                  </TdsButton>
                  <TdsButton variant="outline" size="sm">
                    {isZh ? "退回" : "Return"}
                  </TdsButton>
                </div>
              </div>
              <div className="text-xs text-[var(--tds-ink-muted)]">
                <span style={{ fontFamily: "var(--tds-font-mono)" }}>
                  {highlightToken === "brand"
                    ? "--tds-brand + --tds-ink-on-brand"
                    : highlightToken === "surface"
                      ? "--tds-bg-page / --tds-bg-container"
                      : "--tds-radius-sm (3px) / --tds-radius-md (6px)"}
                </span>
              </div>
            </TdsCard>

            <TdsCard mobile className="space-y-4 p-5">
              <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <Smartphone size={15} style={{ color: "var(--tds-brand-ink)" }} />
                  <span>{isZh ? "小程序触控卡片" : "Mini-Program Card"}</span>
                </span>
                <TdsTag tone="success">r-lg · 9px</TdsTag>
              </div>
              <div
                style={{
                  backgroundColor:
                    highlightToken === "surface"
                      ? "var(--tds-brand-soft)"
                      : "var(--tds-bg-secondary)",
                  borderColor:
                    highlightToken === "radius" ? "var(--tds-brand)" : "var(--tds-stroke)",
                  borderRadius: "var(--tds-radius-lg)",
                }}
                className="tds-ctrl border p-4"
              >
                <div className="text-xs font-semibold text-[var(--tds-ink)]">
                  {isZh ? "移动审批卡片（小程序）" : "Touch Approval (Mini-App)"}
                </div>
                <p className="mt-1 text-xs text-[var(--tds-ink-secondary)]">
                  {isZh
                    ? "容器圆角 9px，满宽触控按钮高度 40px，同源色彩语义。"
                    : "9px card radius, 40px full-width touch action sharing identical color tokens."}
                </p>
                <div className="mt-3">
                  <TdsButton variant="base" size="lg" className="w-full">
                    {isZh ? "一键通过审批" : "Approve in Mini-App"}
                  </TdsButton>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-[var(--tds-success-ink)]">
                <CheckCircle2 size={13} />
                <span>{isZh ? "0 套额外业务色彩硬编码" : "Zero duplicated color overrides"}</span>
              </div>
            </TdsCard>
          </div>

          {/* Interactive Handoff Q&A Thread */}
          <TdsCard className="flex flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <MessageSquare size={15} style={{ color: "var(--tds-brand-ink)" }} />
                  <span>{isZh ? "跨端联调评审记录" : "Cross-Terminal Handoff Notes"}</span>
                </h2>
                <span className="tds-tabular text-xs text-[var(--tds-ink-muted)]">
                  {notes.length}
                </span>
              </div>

              <div className="space-y-3">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    style={{
                      backgroundColor: "var(--tds-bg-secondary)",
                      borderColor: "var(--tds-stroke)",
                      borderRadius: "var(--tds-radius-md)",
                    }}
                    className="tds-panel-in border p-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="font-semibold text-[var(--tds-ink)]">{n.sender}</span>
                        <TdsTag tone={n.terminal === "Web" ? "brand" : "success"}>
                          {n.terminal}
                        </TdsTag>
                      </div>
                      <span
                        style={{ fontFamily: "var(--tds-font-mono)" }}
                        className="tds-tabular text-[11px] text-[var(--tds-ink-muted)]"
                      >
                        {n.time}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--tds-ink-secondary)]">
                      {n.body[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSend}
              className="space-y-2 border-t border-[var(--tds-stroke)] pt-3"
            >
              <textarea
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isZh
                    ? "记录 Web 或小程序端联调确认事项…"
                    : "Log a Web or Mini-Program parity note..."
                }
                style={{
                  backgroundColor: "var(--tds-bg-container)",
                  color: "var(--tds-ink)",
                  borderColor: "var(--tds-border)",
                  borderRadius: "var(--tds-radius-sm)",
                }}
                className="tds-ctrl tds-focus w-full border p-2.5 text-xs placeholder:text-[var(--tds-ink-muted)]"
              />
              <div className="flex justify-end">
                <TdsButton variant="base" size="sm" type="submit">
                  <Send size={12} />
                  <span>{isZh ? "追加联调记录" : "Add Note"}</span>
                </TdsButton>
              </div>
            </form>
          </TdsCard>
        </div>
      </main>
    </div>
  );
}
