import { Bookmark, Check, Copy, Heart, MessageCircle, Send, Sparkles, Tag } from "lucide-react";
import * as React from "react";
import {
  PNT_SAMPLE_PINS,
  PinBoardLoomMark,
  PntArtPlate,
  PntBadge,
  PntButton,
  PntCard,
  PntIcon,
} from "../primitives";

interface VisualHotspot {
  id: string;
  xPct: number;
  yPct: number;
  label: { zh: string; en: string };
  material: { zh: string; en: string };
  hex: string;
}

const HOTSPOTS: VisualHotspot[] = [
  {
    id: "hs-rim",
    xPct: 50,
    yPct: 33,
    label: { zh: "粗陶收口器唇", en: "Raw Clay Amphora Rim" },
    material: { zh: "1220°C 氧化烧结粗红泥", en: "Oxidation-fired terracotta clay" },
    hex: "#8E3516",
  },
  {
    id: "hs-body",
    xPct: 54,
    yPct: 58,
    label: { zh: "手绘米白浪纹釉", en: "Hand-Brushed Cream Slip" },
    material: { zh: "哑光化妆土自然肌理", en: "Matte bone slip wave glaze" },
    hex: "#C85A32",
  },
  {
    id: "hs-sun",
    xPct: 74,
    yPct: 24,
    label: { zh: "午后暖杏漫反射", en: "Apricot Daylight Bounce" },
    material: { zh: "2900K 暖调墙面自然光", en: "2900K warm studio plaster reflection" },
    hex: "#F3C6A5",
  },
];

export default function PinterestGestaltContentExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const featured = PNT_SAMPLE_PINS[0];
  const [activeSpotId, setActiveSpotId] = React.useState<string>(HOTSPOTS[0].id);
  const [saved, setSaved] = React.useState(false);
  const [liked, setLiked] = React.useState(true);
  const [copiedHex, setCopiedHex] = React.useState<string | null>(null);
  const [noteInput, setNoteInput] = React.useState("");
  const [notes, setNotes] = React.useState<Array<{ id: string; author: string; text: string }>>([
    {
      id: "n-1",
      author: "@lin_ceramic",
      text: isZh
        ? "赤陶红配暖杏色底墙非常柔和，准备用在春季展陈主视觉色板里。"
        : "That terracotta + apricot plaster pairing feels effortless — saving for our spring lookbook palette.",
    },
  ]);

  const activeSpot = HOTSPOTS.find((s) => s.id === activeSpotId) ?? HOTSPOTS[0];

  const handleCopyHex = (hex: string) => {
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed) return;
    setNotes((prev) => [{ id: `n-${Date.now()}`, author: "@you_studio", text: trimmed }, ...prev]);
    setNoteInput("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pnt-bg-canvas)",
        color: "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* 24px Rounded Elevated Pin Closeup Card */}
        <PntCard elevated className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Left Artwork Frame with Interactive Visual Tag Hotspots */}
            <div
              style={{ backgroundColor: "var(--pnt-bg-subtle)" }}
              className="relative p-4 sm:p-5 md:col-span-6"
            >
              <div
                style={{ borderRadius: "var(--pnt-radius-lg)" }}
                className="relative overflow-hidden"
              >
                <PntArtPlate theme={featured.theme} aspect="tall" />

                {/* Interactive Hotspot Dots */}
                {HOTSPOTS.map((spot) => {
                  const isActive = spot.id === activeSpot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setActiveSpotId(spot.id)}
                      aria-label={isZh ? spot.label.zh : spot.label.en}
                      aria-pressed={isActive}
                      style={{
                        left: `${spot.xPct}%`,
                        top: `${spot.yPct}%`,
                        backgroundColor: isActive ? "var(--pnt-red)" : "rgba(255, 255, 255, 0.94)",
                        color: isActive ? "#ffffff" : "#111111",
                        boxShadow: "0 4px 14px rgba(17,17,17,0.28)",
                      }}
                      className="pnt-pill-motion pnt-focus-ring absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full ring-4 ring-white/50"
                    >
                      <PntIcon icon={Tag} size="xs" />
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Callout Strip */}
              <div
                style={{
                  backgroundColor: "var(--pnt-bg-card)",
                  borderRadius: "var(--pnt-radius-md)",
                  border: "1px solid var(--pnt-border)",
                }}
                className="mt-3 flex items-center justify-between gap-3 px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: activeSpot.hex,
                      border: "1px solid var(--pnt-border)",
                    }}
                    className="h-7 w-7 shrink-0 rounded-full"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">
                      {isZh ? activeSpot.label.zh : activeSpot.label.en}
                    </div>
                    <div style={{ color: "var(--pnt-ink-muted)" }} className="truncate text-[11px]">
                      {isZh ? activeSpot.material.zh : activeSpot.material.en}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    color: "var(--pnt-ink-secondary)",
                    fontFamily: "var(--pnt-font-mono)",
                  }}
                  className="shrink-0 text-[11px] font-semibold"
                >
                  {activeSpot.hex}
                </span>
              </div>
            </div>

            {/* Right Closeup Details, Palette Extractor & Maker Notes */}
            <div className="flex min-w-0 flex-col justify-between gap-5 p-5 sm:p-6 md:col-span-6">
              <div className="space-y-4">
                {/* Action Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <PinBoardLoomMark className="h-7 w-7" />
                    <PntBadge tone="neutral">{featured.board}</PntBadge>
                  </div>
                  <div className="flex items-center gap-2">
                    <PntButton
                      variant="gray"
                      size="sm"
                      onClick={() => setLiked((l) => !l)}
                      aria-pressed={liked}
                    >
                      <PntIcon icon={Heart} size="xs" className={liked ? "fill-current" : ""} />
                      <span className="pnt-tabular">{liked ? 319 : 318}</span>
                    </PntButton>
                    <PntButton
                      variant={saved ? "dark" : "red"}
                      size="md"
                      onClick={() => setSaved((s) => !s)}
                      className={saved ? "pnt-save-pop" : ""}
                    >
                      <PntIcon icon={saved ? Check : Bookmark} size="xs" />
                      {saved ? (isZh ? "已保存" : "Saved") : isZh ? "保存到画板" : "Save"}
                    </PntButton>
                  </div>
                </div>

                {/* Title & Creator */}
                <div className="space-y-1.5">
                  <h1
                    style={{ fontFamily: "var(--pnt-font-display)" }}
                    className="text-xl font-extrabold tracking-tight sm:text-2xl"
                  >
                    {isZh ? featured.title.zh : featured.title.en}
                  </h1>
                  <p
                    style={{ color: "var(--pnt-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh
                      ? `由 ${featured.creator} 策展 · 点击左侧作品中的圆点热区，可实时解析材质工艺与提取灵感色板。`
                      : `Curated by ${featured.creator} · Tap the visual hotspots on the artwork to inspect surface materials and palette tones.`}
                  </p>
                </div>

                {/* Clickable Extracted Color Palette */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">
                      {isZh ? "视觉提取色板" : "Extracted Palette"}
                    </span>
                    <span style={{ color: "var(--pnt-ink-muted)" }} className="text-[11px]">
                      {copiedHex
                        ? isZh
                          ? `已复制 ${copiedHex}`
                          : `Copied ${copiedHex}`
                        : isZh
                          ? "点击色块复制色值"
                          : "Click swatch to copy"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {featured.swatches.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => handleCopyHex(hex)}
                        style={{
                          backgroundColor: "var(--pnt-bg-pill)",
                          borderRadius: "var(--pnt-radius-sm)",
                        }}
                        className="pnt-pill-motion pnt-focus-ring flex cursor-pointer items-center gap-2 px-2.5 py-2 text-left"
                      >
                        <span
                          style={{ backgroundColor: hex, border: "1px solid var(--pnt-border)" }}
                          className="h-4 w-4 shrink-0 rounded-full"
                        />
                        <span
                          style={{ fontFamily: "var(--pnt-font-mono)" }}
                          className="truncate text-[11px] font-semibold"
                        >
                          {hex}
                        </span>
                        <PntIcon
                          icon={copiedHex === hex ? Check : Copy}
                          size="xs"
                          className="ml-auto opacity-60"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Visual Tag Chips */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(isZh ? featured.tags.zh : featured.tags.en).map((tag) => (
                    <PntBadge key={tag} tone="red">
                      <PntIcon icon={Sparkles} size="xs" />#{tag}
                    </PntBadge>
                  ))}
                </div>
              </div>

              {/* Maker Notes & Comment Composer */}
              <div style={{ borderTop: "1px solid var(--pnt-border)" }} className="space-y-3 pt-4">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <PntIcon icon={MessageCircle} size="xs" />
                  <span>
                    {isZh ? "灵感笔记与评论" : "Maker Notes"} ({notes.length})
                  </span>
                </div>

                <div className="max-h-32 space-y-2 overflow-y-auto pr-1">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        backgroundColor: "var(--pnt-bg-subtle)",
                        borderRadius: "var(--pnt-radius-sm)",
                      }}
                      className="px-3 py-2 text-xs leading-relaxed"
                    >
                      <span className="font-bold">{n.author}</span>{" "}
                      <span style={{ color: "var(--pnt-ink-secondary)" }}>{n.text}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAddNote} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder={
                      isZh ? "写下你的配色或材质笔记…" : "Add a material or palette note…"
                    }
                    style={{
                      backgroundColor: "var(--pnt-bg-pill)",
                      color: "var(--pnt-ink)",
                      borderRadius: "var(--pnt-radius-pill)",
                    }}
                    className="pnt-input-ring h-10 min-w-0 flex-1 px-4 text-xs outline-none"
                  />
                  <PntButton
                    type="submit"
                    variant="red"
                    size="sm"
                    aria-label={isZh ? "发布笔记" : "Post note"}
                  >
                    <PntIcon icon={Send} size="xs" />
                  </PntButton>
                </form>
              </div>
            </div>
          </div>
        </PntCard>

        {/* Related "More Like This" Mini Grid */}
        <div className="space-y-3">
          <h2
            style={{ fontFamily: "var(--pnt-font-display)" }}
            className="text-base font-extrabold"
          >
            {isZh ? "更多相似视觉灵感" : "More like this"}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PNT_SAMPLE_PINS.slice(1, 5).map((item) => (
              <div key={item.id} className="space-y-1.5">
                <div style={{ borderRadius: "var(--pnt-radius-md)" }} className="overflow-hidden">
                  <PntArtPlate theme={item.theme} aspect="square" />
                </div>
                <div className="truncate text-xs font-semibold">
                  {isZh ? item.title.zh : item.title.en}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
