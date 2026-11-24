import { Bookmark, Eye, Heart, Layers, MessageSquare, Send, Sparkles } from "lucide-react";
import * as React from "react";
import {
  describeRsoOverprint,
  RSO_DRUMS,
  RsoBadge,
  RsoButton,
  RsoCropFrame,
  RsoIcon,
  RsoInput,
  RsoMisregSlider,
  RsoOverprintText,
  type RsoDrumId,
  type RsoLayerMode,
  type RsoLocale,
} from "../primitives";

interface PressNote {
  id: string;
  author: { zh: string; en: string };
  drum: RsoDrumId;
  time: string;
  text: { zh: string; en: string };
}

const INITIAL_NOTES: PressNote[] = [
  {
    id: "n1",
    author: { zh: "Mika · 东京独立志", en: "Mika · Tokyo Zine" },
    drum: "pink",
    time: "14m",
    text: {
      zh: "单独隔离 B 版钴蓝时可以看到隐藏在底部的建筑斜线网点，叠印后层次太迷人了。",
      en: "Isolating Plate B Cobalt reveals the diagonal architectural halftone grid underneath—gorgeous overprint depth.",
    },
  },
  {
    id: "n2",
    author: { zh: "Chen · 豆墨工坊", en: "Chen · Soy Ink Lab" },
    drum: "blue",
    time: "42m",
    text: {
      zh: "把套印错位拉到 +3px 时，太阳圆盘边缘会出现非常真实的纸张二次进纸毛边感。",
      en: "Setting misregistration to +3px nails that unmistakable second-pass paper feed edge around the sun disc.",
    },
  },
];

export default function RisographContentExample({ locale = "zh" }: { locale?: RsoLocale }) {
  const isZh = locale === "zh";

  const [layerMode, setLayerMode] = React.useState<RsoLayerMode>("both");
  const [offsetPx, setOffsetPx] = React.useState<number>(2);
  const [preset, setPreset] = React.useState<0 | 1 | 2>(0);
  const [likes, setLikes] = React.useState(86);
  const [liked, setLiked] = React.useState(false);
  const [saved, setSaved] = React.useState(false);

  const [notes, setNotes] = React.useState<PressNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");
  const [draftDrum, setDraftDrum] = React.useState<RsoDrumId>("pink");

  const presets: { a: RsoDrumId; b: RsoDrumId; label: { zh: string; en: string } }[] = [
    { a: "pink", b: "blue", label: { zh: "荧光粉 × 钴蓝", en: "Pink × Cobalt" } },
    { a: "yellow", b: "blue", label: { zh: "向日葵黄 × 钴蓝", en: "Yellow × Cobalt" } },
    { a: "red", b: "yellow", label: { zh: "明朱红 × 向日葵黄", en: "Red × Yellow" } },
  ];

  const activePair = presets[preset];
  const plateA = activePair.a;
  const plateB = activePair.b;
  const showA = layerMode === "both" || layerMode === "plateA";
  const showB = layerMode === "both" || layerMode === "plateB";

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setNotes((prev) => [
      {
        id: `n-${Date.now()}`,
        author: { zh: "你 · 访客校样", en: "You · Guest Proof" },
        drum: draftDrum,
        time: isZh ? "刚刚" : "now",
        text: { zh: trimmed, en: trimmed },
      },
      ...prev,
    ]);
    setDraft("");
  };

  return (
    <div className="rso-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-7">
        {/* Live Layer Isolation Toolbar */}
        <RsoCropFrame
          label={
            isZh
              ? "跨页画册分色校样台 · LIVE LAYER ISOLATION"
              : "ZINE SPREAD PROOF INSPECTOR · LIVE LAYER ISOLATION"
          }
          cornerTag="SPREAD PP. 14–15"
          className="space-y-4"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Layer Separation Switcher */}
            <div className="min-w-0 space-y-1.5">
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
              >
                <RsoIcon icon={Eye} size="xs" />
                {isZh ? "分色版面隔离视图" : "PROOF PLATE ISOLATION"}
              </div>
              <div className="flex flex-wrap gap-2">
                <RsoButton
                  size="sm"
                  tone={layerMode === "both" ? "ink" : "paper"}
                  active={layerMode === "both"}
                  onClick={() => setLayerMode("both")}
                >
                  <RsoIcon icon={Layers} size="xs" />
                  {isZh ? "完整双色叠印 (Overprint)" : "Full Overprint"}
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={layerMode === "plateA" ? plateA : "paper"}
                  active={layerMode === "plateA"}
                  onClick={() => setLayerMode("plateA")}
                >
                  {isZh
                    ? `仅看 A 版 · ${RSO_DRUMS[plateA].name.zh}`
                    : `Plate A · ${RSO_DRUMS[plateA].name.en}`}
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={layerMode === "plateB" ? plateB : "paper"}
                  active={layerMode === "plateB"}
                  onClick={() => setLayerMode("plateB")}
                >
                  {isZh
                    ? `仅看 B 版 · ${RSO_DRUMS[plateB].name.zh}`
                    : `Plate B · ${RSO_DRUMS[plateB].name.en}`}
                </RsoButton>
              </div>
            </div>

            {/* Drum Combo Presets */}
            <div className="min-w-0 space-y-1.5">
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[11px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
              >
                {isZh ? "切换滚筒配色印版" : "DRUM PAIRING EDITION"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {presets.map((p, idx) => (
                  <RsoButton
                    key={p.label.en}
                    size="sm"
                    tone={preset === idx ? "yellow" : "paper"}
                    active={preset === idx}
                    onClick={() => setPreset(idx as 0 | 1 | 2)}
                  >
                    {p.label[locale]}
                  </RsoButton>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-dashed border-[var(--rso-rule-subtle)] pt-3">
            <RsoMisregSlider value={offsetPx} onChange={setOffsetPx} locale={locale} />
          </div>
        </RsoCropFrame>

        {/* OPEN TWO-PAGE RISOGRAPH ZINE SPREAD */}
        <article className="rso-sheet grid overflow-hidden rounded-[2px] lg:grid-cols-12">
          {/* LEFT PAGE: Full-Bleed Dual-Plate Risograph Artwork */}
          <div className="rso-isolate relative flex min-h-[420px] min-w-0 flex-col justify-between overflow-hidden border-b-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-6 lg:col-span-6 lg:border-r-[1.5px] lg:border-b-0">
            {/* Page Meta */}
            <div
              style={{ fontFamily: "var(--rso-font-mono)" }}
              className="relative z-10 flex items-center justify-between text-[11px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
            >
              <span>P. 14 · {isZh ? "左页版画" : "VERSO PLATE"}</span>
              <span>
                {layerMode === "both"
                  ? "A+B OVERPRINT"
                  : layerMode === "plateA"
                    ? `PLATE A (${RSO_DRUMS[plateA].code})`
                    : `PLATE B (${RSO_DRUMS[plateB].code})`}
              </span>
            </div>

            {/* Layered SVG + CSS Halftone Architectural Sun Poster */}
            <div className="rso-isolate relative my-5 flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-[2px] border border-dashed border-[var(--rso-rule)] bg-[var(--rso-surface)] p-4">
              {/* Plate A Halftone Sky + Geometric Sun + Horizon Stripes */}
              {showA ? (
                <div className="rso-overprint-layer pointer-events-none absolute inset-0">
                  <div
                    style={{ color: RSO_DRUMS[plateA].cssVar }}
                    className="rso-halftone-45 absolute inset-x-0 top-0 h-1/2"
                  />
                  <svg
                    viewBox="0 0 320 260"
                    fill="none"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <circle cx="132" cy="108" r="64" fill={RSO_DRUMS[plateA].cssVar} />
                    <path d="M24 210L110 112L196 210H24Z" fill={RSO_DRUMS[plateA].cssVar} />
                    <rect
                      x="218"
                      y="64"
                      width="66"
                      height="146"
                      fill={RSO_DRUMS[plateA].cssVar}
                      opacity="0.72"
                    />
                  </svg>
                </div>
              ) : null}

              {/* Plate B Shifted Architectural Grid + Botanical Arches + Halftone Shadows */}
              {showB ? (
                <div
                  style={{
                    transform: `translate(${offsetPx * 1.8}px, ${offsetPx * 1.3}px)`,
                    transition: "transform 120ms var(--rso-ease-feed)",
                  }}
                  className="rso-overprint-layer pointer-events-none absolute inset-0"
                >
                  <div
                    style={{ color: RSO_DRUMS[plateB].cssVar }}
                    className="rso-halftone-70 absolute inset-x-0 bottom-0 h-2/5 opacity-80"
                  />
                  <svg
                    viewBox="0 0 320 260"
                    fill="none"
                    className="h-full w-full"
                    aria-hidden="true"
                  >
                    <circle cx="176" cy="122" r="56" fill={RSO_DRUMS[plateB].cssVar} />
                    <path d="M116 214L204 94L292 214H116Z" fill={RSO_DRUMS[plateB].cssVar} />
                    <rect
                      x="38"
                      y="42"
                      width="46"
                      height="168"
                      rx="23"
                      fill={RSO_DRUMS[plateB].cssVar}
                      opacity="0.82"
                    />
                    <path
                      d="M24 44H296M24 228H296"
                      stroke={RSO_DRUMS[plateB].cssVar}
                      strokeWidth="4"
                      strokeDasharray="10 6"
                    />
                  </svg>
                </div>
              ) : null}

              {/* Crisp Proof Registration Target */}
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="relative z-10 mt-auto flex w-full items-center justify-between rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)]/95 px-2.5 py-1.5 text-[10px] font-extrabold uppercase"
              >
                <span>⊕ {describeRsoOverprint(plateA, plateB, locale)}</span>
                <span className="tabular-nums">+{offsetPx}PX</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--rso-ink-secondary)]">
              <span>
                {isZh ? "图 04 — 《双色几何山岳》" : "Fig. 04 — Geometric Overprint Peaks"}
              </span>
              <span style={{ fontFamily: "var(--rso-font-mono)" }} className="text-[11px]">
                70 LPI · 2-PASS
              </span>
            </div>
          </div>

          {/* RIGHT PAGE: Editorial Essay, Colophon & Press Actions */}
          <div className="min-w-0 flex flex-col justify-between gap-6 bg-[var(--rso-surface)] p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-4">
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="flex items-center justify-between text-[11px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
              >
                <span>P. 15 · {isZh ? "右页专论" : "RECTO ESSAY"}</span>
                <span>ISSUE #09</span>
              </div>

              <h1 className="text-2xl sm:text-3xl">
                <RsoOverprintText
                  text={
                    isZh
                      ? "为何 1 毫米的错位，让印刷重新拥有生命"
                      : "Why One Millimeter of Drift Brings Print Alive"
                  }
                  plateA={plateA}
                  plateB={plateB}
                  offset={Math.min(3, offsetPx)}
                />
              </h1>

              <div className="space-y-3.5 text-sm font-medium leading-[1.75] text-[var(--rso-ink-secondary)]">
                <p>
                  {isZh
                    ? "在完美对齐的数码屏幕时代，孔版印刷（Risograph）刻意保留了物理世界的「不完美」：热敏蜡纸在高速滚筒上逐色转印，半透明大豆油墨浸入未涂布的再生纸纤维，两枚滚筒交叠处自然生长出无法用单一专色复制的第三种色调。"
                    : "In an era of sterile pixel perfection, Risograph stencil printing celebrates physical honesty. Translucent soy inks soak into thirsty uncoated fibers one drum at a time, generating third colors at every overlap that flat digital palettes cannot imitate."}
                </p>
                <p>
                  {isZh
                    ? "试着点击上方「仅看 A 版 / 仅看 B 版」按钮：你会看到每一块油墨原本只是简单的纯色剪影与网点，唯有在套准与轻微错位之间，画面才突然跃出立体空气感。"
                    : "Toggle Plate A and Plate B above: each pass begins as a stark single-hue silhouette and dot screen. Only when both passes overlap—with a subtle 1–3px mechanical shift—does the page come alive with depth."}
                </p>
              </div>

              {/* Technical Pull Quote */}
              <blockquote className="rounded-[2px] border-l-4 border-[var(--rso-rule)] bg-[var(--rso-surface-alt)] px-4 py-3 text-xs font-bold leading-relaxed text-[var(--rso-ink)]">
                {isZh
                  ? "「不要修掉滚筒的微弱偏位——只要正文保持 0px 清晰对齐，标题与版画的 2px 呼吸感就是孔版印刷最动人的签名。」"
                  : "“Never erase the gentle drift of twin drums—keep body copy crisp at 0px, and let a 2px offset on headlines and plates carry the warmth of the press.”"}
              </blockquote>
            </div>

            {/* Interactive Reader Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[var(--rso-rule-subtle)] pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <RsoButton
                  size="sm"
                  tone={liked ? "pink" : "paper"}
                  active={liked}
                  onClick={() => {
                    setLiked((v) => !v);
                    setLikes((n) => (liked ? n - 1 : n + 1));
                  }}
                >
                  <RsoIcon icon={Heart} size="xs" />
                  <span style={{ fontFamily: "var(--rso-font-mono)" }} className="tabular-nums">
                    {likes}
                  </span>
                </RsoButton>
                <RsoButton
                  size="sm"
                  tone={saved ? "yellow" : "paper"}
                  active={saved}
                  onClick={() => setSaved((v) => !v)}
                >
                  <RsoIcon icon={Bookmark} size="xs" />
                  {saved ? (isZh ? "已夹入书签" : "BOOKMARKED") : isZh ? "收藏跨页" : "BOOKMARK"}
                </RsoButton>
              </div>
              <RsoBadge tone="paper">
                <RsoIcon icon={Sparkles} size="xs" />
                {isZh ? "大豆油墨 · 150G 再生纸" : "SOY INK · 150G STOCK"}
              </RsoBadge>
            </div>
          </div>
        </article>

        {/* PRESSROOM READER NOTES */}
        <RsoCropFrame
          label={isZh ? "印前批注与读者校样笔记" : "PRESSROOM NOTES & READER ANNOTATIONS"}
          cornerTag={`${notes.length} NOTES`}
          className="space-y-4"
        >
          <form onSubmit={handlePostNote} className="grid gap-3 sm:grid-cols-12">
            <div className="min-w-0 sm:col-span-7">
              <RsoInput
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "写下一条分色观感或纸张校样建议…"
                    : "Leave a proof observation or press note..."
                }
                aria-label={isZh ? "校样批注" : "Proof note"}
              />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:col-span-3">
              {(["pink", "blue", "yellow", "green"] as RsoDrumId[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-label={RSO_DRUMS[d].name[locale]}
                  onClick={() => setDraftDrum(d)}
                  style={{
                    backgroundColor: RSO_DRUMS[d].cssVar,
                    outline: draftDrum === d ? "2px solid var(--rso-rule)" : "none",
                    outlineOffset: "2px",
                  }}
                  className="h-6 w-6 cursor-pointer rounded-full border border-[var(--rso-rule)]"
                />
              ))}
            </div>
            <div className="min-w-0 sm:col-span-2">
              <RsoButton type="submit" tone="blue" className="w-full">
                <RsoIcon icon={Send} size="xs" />
                {isZh ? "盖章提交" : "POST"}
              </RsoButton>
            </div>
          </form>

          <div className="grid gap-3 md:grid-cols-2">
            {notes.map((note) => (
              <div
                key={note.id}
                className="min-w-0 space-y-2 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-paper)] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <RsoBadge tone={note.drum}>
                      <RsoIcon icon={MessageSquare} size="xs" />
                      {RSO_DRUMS[note.drum].code}
                    </RsoBadge>
                    <span className="truncate text-xs font-extrabold">{note.author[locale]}</span>
                  </div>
                  <span
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="shrink-0 text-[10px] font-bold text-[var(--rso-ink-muted)]"
                  >
                    {note.time}
                  </span>
                </div>
                <p className="text-xs font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
                  {note.text[locale]}
                </p>
              </div>
            ))}
          </div>
        </RsoCropFrame>
      </div>
    </div>
  );
}
