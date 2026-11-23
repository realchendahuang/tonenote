import { CheckCircle2, MessageSquare, Send, ZoomIn } from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumActionButton,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
} from "../primitives";

interface ReviewPin {
  id: number;
  x: number;
  y: number;
  author: string;
  role: { zh: string; en: string };
  note: { zh: string; en: string };
  resolved: boolean;
}

const INITIAL_PINS: ReviewPin[] = [
  {
    id: 1,
    x: 26,
    y: 34,
    author: "Lin Yue",
    role: { zh: "创意总监", en: "Creative Director" },
    note: {
      zh: "主棱镜高光区建议保持在 Display P3 色域内，避免导出 sRGB 切片时饱和度塌陷。",
      en: "Keep the prism specular edge inside Display P3 gamut so sRGB export slices retain clarity.",
    },
    resolved: false,
  },
  {
    id: 2,
    x: 68,
    y: 44,
    author: "Marcus Chen",
    role: { zh: "印前色彩师", en: "Color Specialist" },
    note: {
      zh: "专色洋红标签的 ΔE 已压至 0.42，确认可用于海报和网页双端同步发布。",
      en: "Spot magenta label ΔE is calibrated to 0.42 — ready for synchronized print and web export.",
    },
    resolved: true,
  },
  {
    id: 3,
    x: 52,
    y: 72,
    author: "Sora Takahashi",
    role: { zh: "字体排版师", en: "Type Designer" },
    note: {
      zh: "底部中英混排字距与 8px 基线已对齐，建议签核最终版本 v2.4。",
      en: "Bilingual caption tracking locks cleanly to the 8px baseline — recommend approving v2.4.",
    },
    resolved: false,
  },
];

export default function SpectrumContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pins, setPins] = React.useState<ReviewPin[]>(INITIAL_PINS);
  const [activePinId, setActivePinId] = React.useState<number>(1);
  const [revision, setRevision] = React.useState<"v2.3" | "v2.4">("v2.4");
  const [replyDraft, setReplyDraft] = React.useState("");
  const [replies, setReplies] = React.useState<Record<number, string[]>>({
    1: [
      isZh ? "已启用 P3 软裁剪映射，待复核。" : "Enabled P3 soft-clipping map; ready for re-check.",
    ],
  });

  const activePin = pins.find((p) => p.id === activePinId) ?? pins[0];

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    setReplies((prev) => ({
      ...prev,
      [activePin.id]: [...(prev[activePin.id] ?? []), replyDraft.trim()],
    }));
    setReplyDraft("");
  };

  const toggleResolved = (id: number) => {
    setPins((prev) => prev.map((p) => (p.id === id ? { ...p, resolved: !p.resolved } : p)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Review Header */}
        <SpectrumPanel level={1} className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-2.5">
            <ChromaForgeMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold">
                {isZh ? "画板空间批注审稿 · Prism_KeyArt" : "Artboard Review · Prism_KeyArt"}
              </h1>
              <p style={{ color: "var(--spc-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "点击画布中的编号图钉切换对应批注线程与签核状态"
                  : "Click any numbered pin on the artboard to inspect feedback and sign off"}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(["v2.3", "v2.4"] as const).map((rev) => (
              <SpectrumActionButton
                key={rev}
                selected={revision === rev}
                onClick={() => setRevision(rev)}
              >
                {rev}
              </SpectrumActionButton>
            ))}
            <SpectrumBadge tone="positive" dot>
              {pins.filter((p) => p.resolved).length}/{pins.length} {isZh ? "已解决" : "Resolved"}
            </SpectrumBadge>
          </div>
        </SpectrumPanel>

        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Interactive Pinned Artboard Canvas */}
          <SpectrumPanel level={1} className="min-w-0 space-y-3 p-4 lg:col-span-7">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold">
                {isZh ? `审稿版本 ${revision}` : `Proof Revision ${revision}`}
              </span>
              <span
                style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                className="spc-tabular flex items-center gap-1 text-[11px]"
              >
                <SpectrumIcon icon={ZoomIn} size="xs" />
                <span>100% · P3</span>
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--spc-bg-artboard)",
                border: "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className="relative h-72 w-full overflow-hidden sm:h-80"
            >
              {/* Clean-room geometric artboard composition */}
              <div className="pointer-events-none absolute inset-6 flex items-center justify-center">
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-1)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-lg)",
                  }}
                  className="flex h-full w-full max-w-md flex-col justify-between p-5"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        backgroundColor: "var(--spc-accent)",
                        color: "var(--spc-ink-on-accent)",
                        borderRadius: "var(--spc-radius-pill)",
                      }}
                      className="px-2.5 py-0.5 text-[10px] font-bold"
                    >
                      CHROMA {revision}
                    </span>
                    <span
                      style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                      className="text-[10px]"
                    >
                      1440×900
                    </span>
                  </div>
                  <div className="flex items-center justify-center gap-4">
                    <div
                      style={{ backgroundColor: "var(--spc-accent)" }}
                      className="h-16 w-16 rotate-12 rounded-[14px]"
                    />
                    <div
                      style={{ backgroundColor: "var(--spc-magenta)" }}
                      className="h-14 w-14 rounded-full opacity-90"
                    />
                    <div
                      style={{ backgroundColor: "var(--spc-positive)" }}
                      className="h-12 w-12 rounded-[10px] opacity-85"
                    />
                  </div>
                  <div
                    style={{ color: "var(--spc-ink-secondary)" }}
                    className="text-center text-xs font-semibold"
                  >
                    {isZh ? "色域工坊视觉主图校样" : "ChromaForge Master Proof"}
                  </div>
                </div>
              </div>

              {/* Clickable Spatial Annotation Pins */}
              {pins.map((pin) => {
                const isActive = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActivePinId(pin.id)}
                    style={{
                      left: `${pin.x}%`,
                      top: `${pin.y}%`,
                      backgroundColor: pin.resolved
                        ? "var(--spc-positive)"
                        : isActive
                          ? "var(--spc-accent)"
                          : "var(--spc-magenta)",
                      color: "var(--spc-ink-on-accent)",
                      boxShadow: isActive ? "var(--spc-shadow-focus)" : "var(--spc-shadow-panel)",
                    }}
                    className="spc-btn-motion spc-focus-ring absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full font-mono text-xs font-bold"
                    aria-label={`Pin ${pin.id}`}
                  >
                    {pin.id}
                  </button>
                );
              })}
            </div>
          </SpectrumPanel>

          {/* Right Comment Thread & Composer */}
          <SpectrumPanel level={1} className="spc-popover-in min-w-0 space-y-4 p-4 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--spc-border)] pb-3">
              <div className="flex items-center gap-2">
                <SpectrumBadge tone={activePin.resolved ? "positive" : "magenta"}>
                  #{activePin.id}
                </SpectrumBadge>
                <div>
                  <div className="text-xs font-bold">{activePin.author}</div>
                  <div style={{ color: "var(--spc-ink-muted)" }} className="text-[10px]">
                    {activePin.role[locale]}
                  </div>
                </div>
              </div>
              <SpectrumButton
                variant={activePin.resolved ? "secondary" : "accent"}
                size="sm"
                onClick={() => toggleResolved(activePin.id)}
              >
                <SpectrumIcon icon={CheckCircle2} size="xs" />
                <span>
                  {activePin.resolved
                    ? isZh
                      ? "重新打开"
                      : "Reopen"
                    : isZh
                      ? "标记已解决"
                      : "Resolve"}
                </span>
              </SpectrumButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--spc-layer-2)",
                border: "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className="space-y-2 p-3 text-xs leading-relaxed"
            >
              <div className="flex items-center gap-1.5 font-semibold">
                <SpectrumIcon icon={MessageSquare} size="xs" />
                <span>{isZh ? "批注说明" : "Annotation"}</span>
              </div>
              <p style={{ color: "var(--spc-ink-secondary)" }}>{activePin.note[locale]}</p>
            </div>

            <div className="space-y-2">
              {(replies[activePin.id] ?? []).map((msg, idx) => (
                <div
                  key={`${activePin.id}-${idx}`}
                  style={{
                    backgroundColor: "var(--spc-accent-soft)",
                    color: "var(--spc-accent-ink)",
                    borderRadius: "var(--spc-radius-md)",
                  }}
                  className="px-3 py-2 text-xs font-medium"
                >
                  {msg}
                </div>
              ))}
            </div>

            <form
              onSubmit={handleReply}
              className="space-y-2.5 border-t border-[var(--spc-border)] pt-3"
            >
              <div
                style={{
                  backgroundColor: "var(--spc-layer-1)",
                  border: "1px solid var(--spc-border-strong)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="spc-input-shell px-3 py-2"
              >
                <input
                  type="text"
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  placeholder={isZh ? "输入批注回复并按回车…" : "Reply to this pin…"}
                  style={{ color: "var(--spc-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <div className="flex justify-end">
                <SpectrumButton type="submit" variant="accent" size="sm">
                  <SpectrumIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送回复" : "Post Reply"}</span>
                </SpectrumButton>
              </div>
            </form>
          </SpectrumPanel>
        </div>
      </div>
    </div>
  );
}
