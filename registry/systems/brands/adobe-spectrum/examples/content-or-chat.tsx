import {
  CheckCircle2,
  Columns2,
  MapPinPlus,
  MessageSquare,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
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
    x: 28,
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
    y: 42,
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
    y: 74,
    author: "Sora Takahashi",
    role: { zh: "字体排版师", en: "Type Designer" },
    note: {
      zh: "底部中英混排字距与 8px 基线已对齐，建议签核最终版本 v2.4。",
      en: "Bilingual caption tracking locks cleanly to the 8px baseline — recommend approving v2.4.",
    },
    resolved: false,
  },
];

type RevisionId = "v2.4" | "v2.3" | "v2.2";

const REVISIONS: Record<
  RevisionId,
  { label: { zh: string; en: string }; accentOpacity: number; rotation: number; gamut: string }
> = {
  "v2.4": {
    label: { zh: "v2.4 终稿", en: "v2.4 Final" },
    accentOpacity: 1,
    rotation: 12,
    gamut: "Display P3 · ΔE 0.42",
  },
  "v2.3": {
    label: { zh: "v2.3 光影调优", en: "v2.3 Lighting" },
    accentOpacity: 0.82,
    rotation: 6,
    gamut: "Display P3 · ΔE 0.68",
  },
  "v2.2": {
    label: { zh: "v2.2 初稿", en: "v2.2 Draft" },
    accentOpacity: 0.64,
    rotation: 0,
    gamut: "sRGB · ΔE 1.14",
  },
};

export default function SpectrumContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pins, setPins] = React.useState<ReviewPin[]>(INITIAL_PINS);
  const [activePinId, setActivePinId] = React.useState<number>(1);
  const [revision, setRevision] = React.useState<RevisionId>("v2.4");
  const [compareOn, setCompareOn] = React.useState(false);
  const [addPinMode, setAddPinMode] = React.useState(false);
  const [reviewDecision, setReviewDecision] = React.useState<"pending" | "approved" | "changes">(
    "pending"
  );
  const [pinFilter, setPinFilter] = React.useState<"all" | "unresolved" | "resolved">("all");
  const [replyDraft, setReplyDraft] = React.useState("");
  const [replies, setReplies] = React.useState<Record<number, string[]>>({
    1: [
      isZh ? "已启用 P3 软裁剪映射，待复核。" : "Enabled P3 soft-clipping map; ready for re-check.",
    ],
  });

  const visiblePins = pins.filter((p) => {
    if (pinFilter === "unresolved") return !p.resolved;
    if (pinFilter === "resolved") return p.resolved;
    return true;
  });

  const activePin =
    visiblePins.find((p) => p.id === activePinId) ??
    pins.find((p) => p.id === activePinId) ??
    pins[0];

  const revMeta = REVISIONS[revision];

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!addPinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(10, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    const nextId = Math.max(...pins.map((p) => p.id), 0) + 1;
    const created: ReviewPin = {
      id: nextId,
      x,
      y,
      author: isZh ? "当前审稿人" : "You (Reviewer)",
      role: { zh: "设计审校", en: "Design Reviewer" },
      note: {
        zh: `在坐标 (${x}%, ${y}%) 新建空间批注，请在下方输入修改建议。`,
        en: `Dropped spatial review pin at (${x}%, ${y}%) — add feedback notes below.`,
      },
      resolved: false,
    };
    setPins((prev) => [...prev, created]);
    setActivePinId(nextId);
    setPinFilter("all");
    setAddPinMode(false);
  };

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
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* Top Review Bar */}
      <header
        style={{
          backgroundColor: "var(--spc-layer-1)",
          borderBottom: "1px solid var(--spc-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <ChromaForgeMark className="h-7 w-7" />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xs font-bold sm:text-sm">
                {isZh ? "画板批注审稿 · Prism_KeyArt" : "Design Review · Prism_KeyArt"}
              </h1>
              <SpectrumBadge
                tone={
                  reviewDecision === "approved"
                    ? "positive"
                    : reviewDecision === "changes"
                      ? "notice"
                      : "accent"
                }
                dot
              >
                {reviewDecision === "approved"
                  ? isZh
                    ? "已签核通过"
                    : "Approved"
                  : reviewDecision === "changes"
                    ? isZh
                      ? "待修改返工"
                      : "Changes Requested"
                    : isZh
                      ? "审稿中"
                      : "In Review"}
              </SpectrumBadge>
            </div>
            <div
              style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
              className="text-[10px]"
            >
              {revMeta.gamut}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["v2.4", "v2.3", "v2.2"] as const).map((rev) => (
            <SpectrumActionButton
              key={rev}
              selected={revision === rev}
              onClick={() => setRevision(rev)}
              className="h-7 px-2.5 text-[11px]"
            >
              {REVISIONS[rev].label[locale]}
            </SpectrumActionButton>
          ))}
          <SpectrumActionButton
            selected={compareOn}
            onClick={() => setCompareOn((v) => !v)}
            className="h-7 px-2.5 text-[11px]"
          >
            <SpectrumIcon icon={Columns2} size="xs" />
            <span>{isZh ? "版本对比" : "Compare"}</span>
          </SpectrumActionButton>
          <SpectrumButton
            variant="secondary"
            size="sm"
            onClick={() => setReviewDecision("changes")}
          >
            <SpectrumIcon icon={XCircle} size="xs" />
            <span>{isZh ? "退回修改" : "Request Changes"}</span>
          </SpectrumButton>
          <SpectrumButton variant="accent" size="sm" onClick={() => setReviewDecision("approved")}>
            <SpectrumIcon icon={CheckCircle2} size="xs" />
            <span>{isZh ? "签核通过" : "Approve"}</span>
          </SpectrumButton>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Center Artboard Stage with Spatial Pins */}
          <SpectrumPanel level={1} className="min-w-0 space-y-3 p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <SpectrumActionButton
                  selected={addPinMode}
                  onClick={() => setAddPinMode((v) => !v)}
                  className="h-7 px-2.5 text-[11px]"
                >
                  <SpectrumIcon icon={MapPinPlus} size="xs" />
                  <span>
                    {addPinMode
                      ? isZh
                        ? "点击画布放置图钉…"
                        : "Click canvas to drop pin…"
                      : isZh
                        ? "新增批注图钉"
                        : "Add Pin Mode"}
                  </span>
                </SpectrumActionButton>
                {compareOn ? (
                  <SpectrumBadge tone="magenta">
                    {isZh ? `对比基线: v2.2 vs ${revision}` : `Diff: v2.2 vs ${revision}`}
                  </SpectrumBadge>
                ) : null}
              </div>
              <SpectrumBadge tone="positive" dot>
                {pins.filter((p) => p.resolved).length}/{pins.length} {isZh ? "已解决" : "Resolved"}
              </SpectrumBadge>
            </div>

            {/* Interactive Artboard Container */}
            <div
              onClick={handleCanvasClick}
              style={{
                backgroundColor: "var(--spc-bg-artboard)",
                border: addPinMode
                  ? "1.5px dashed var(--spc-border-focus)"
                  : "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className={`relative h-80 w-full overflow-hidden sm:h-96 ${
                addPinMode ? "cursor-crosshair" : "cursor-default"
              }`}
            >
              {/* Artboard Vector Composition */}
              <div className="pointer-events-none absolute inset-5 flex items-center justify-center">
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-1)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-lg)",
                  }}
                  className="relative flex h-full w-full max-w-md flex-col justify-between overflow-hidden p-5"
                >
                  {/* Optional Split Revision Compare Curtain */}
                  {compareOn ? (
                    <div
                      style={{
                        borderRight: "2px dashed var(--spc-magenta)",
                        backgroundColor: "var(--spc-layer-2)",
                        opacity: 0.55,
                      }}
                      className="absolute inset-y-0 left-0 w-1/2"
                    />
                  ) : null}

                  <div className="relative z-10 flex items-center justify-between">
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

                  <div className="relative z-10 flex items-center justify-center gap-4">
                    <div
                      style={{
                        backgroundColor: "var(--spc-accent)",
                        opacity: revMeta.accentOpacity,
                        transform: `rotate(${revMeta.rotation}deg)`,
                        transition: "all 220ms cubic-bezier(0.2, 0, 0, 1)",
                      }}
                      className="h-20 w-20 rounded-[16px]"
                    />
                    <div
                      style={{ backgroundColor: "var(--spc-magenta)" }}
                      className="h-16 w-16 rounded-full opacity-90"
                    />
                    <div
                      style={{ backgroundColor: "var(--spc-positive)" }}
                      className="h-14 w-14 rounded-[12px] opacity-85"
                    />
                  </div>

                  <div
                    style={{ color: "var(--spc-ink-secondary)" }}
                    className="relative z-10 flex items-center justify-between text-xs font-semibold"
                  >
                    <span>{isZh ? "色域工坊视觉主图校样" : "ChromaForge Master Proof"}</span>
                    <span style={{ fontFamily: "var(--spc-font-mono)" }} className="text-[10px]">
                      {REVISIONS[revision].label[locale]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Clickable Spatial Annotation Pins */}
              {visiblePins.map((pin) => {
                const isActive = pin.id === activePin.id;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={(ev) => {
                      ev.stopPropagation();
                      setActivePinId(pin.id);
                    }}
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
                    className="spc-btn-motion spc-focus-ring absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full font-mono text-xs font-bold"
                    aria-label={`Pin ${pin.id}`}
                  >
                    {pin.id}
                  </button>
                );
              })}
            </div>
          </SpectrumPanel>

          {/* Right Threaded Feedback Rail */}
          <SpectrumPanel level={1} className="spc-popover-in min-w-0 space-y-4 p-4 lg:col-span-5">
            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--spc-border)] pb-3">
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: "all", label: isZh ? `全部 (${pins.length})` : `All (${pins.length})` },
                    {
                      id: "unresolved",
                      label: isZh
                        ? `待处理 (${pins.filter((p) => !p.resolved).length})`
                        : `Unresolved (${pins.filter((p) => !p.resolved).length})`,
                    },
                    {
                      id: "resolved",
                      label: isZh
                        ? `已解决 (${pins.filter((p) => p.resolved).length})`
                        : `Resolved (${pins.filter((p) => p.resolved).length})`,
                    },
                  ] as const
                ).map((f) => (
                  <SpectrumActionButton
                    key={f.id}
                    selected={pinFilter === f.id}
                    onClick={() => setPinFilter(f.id)}
                    className="h-7 px-2 text-[11px]"
                  >
                    {f.label}
                  </SpectrumActionButton>
                ))}
              </div>
            </div>

            {/* Pin Switcher Strip */}
            {visiblePins.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--spc-layer-2)",
                  border: "1px dashed var(--spc-border-strong)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="space-y-2 py-5 text-center text-xs"
              >
                <div className="font-semibold">
                  {isZh ? "当前筛选下暂无批注" : "No pins in this filter"}
                </div>
                <SpectrumButton variant="secondary" size="sm" onClick={() => setPinFilter("all")}>
                  <SpectrumIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "显示全部图钉" : "Show All Pins"}</span>
                </SpectrumButton>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-1.5">
                  {visiblePins.map((p) => (
                    <SpectrumActionButton
                      key={p.id}
                      selected={p.id === activePin.id}
                      onClick={() => setActivePinId(p.id)}
                      className="h-7 px-2 text-[11px]"
                    >
                      <span>#{p.id}</span>
                      <span className="max-w-[90px] truncate">{p.author}</span>
                    </SpectrumActionButton>
                  ))}
                </div>

                {/* Selected Pin Header */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <SpectrumBadge tone={activePin.resolved ? "positive" : "magenta"}>
                      #{activePin.id} · ({activePin.x}%, {activePin.y}%)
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

                {/* Annotation Body */}
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-md)",
                  }}
                  className="space-y-1.5 p-3 text-xs leading-relaxed"
                >
                  <div className="flex items-center gap-1.5 font-semibold">
                    <SpectrumIcon icon={MessageSquare} size="xs" />
                    <span>{isZh ? "批注说明" : "Annotation"}</span>
                  </div>
                  <p style={{ color: "var(--spc-ink-secondary)" }}>{activePin.note[locale]}</p>
                </div>

                {/* Replies Thread */}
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

                {/* Comment Composer */}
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
              </>
            )}
          </SpectrumPanel>
        </div>
      </div>
    </div>
  );
}
