import {
  Bell,
  Check,
  Cloud,
  Copy,
  FileImage,
  FolderOpen,
  Layers,
  Palette,
  Pause,
  Play,
  Plus,
  Search,
  Sparkles,
  Star,
  Type,
  User,
  X,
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

interface CanvasPreset {
  id: string;
  name: { zh: string; en: string };
  ratio: string;
  dims: string;
  profile: string;
  accent: string;
  secondary: string;
  wRatio: number;
  hRatio: number;
}

const PRESETS: CanvasPreset[] = [
  {
    id: "keyart",
    name: { zh: "16:9 视觉主图", en: "16:9 Key Art" },
    ratio: "16:9",
    dims: "1920 × 1080",
    profile: "Display P3",
    accent: "#3b63fb",
    secondary: "#c9257e",
    wRatio: 160,
    hRatio: 90,
  },
  {
    id: "poster",
    name: { zh: "4K 印刷海报", en: "4K Print Poster" },
    ratio: "A3",
    dims: "2480 × 3508",
    profile: "CMYK Coated",
    accent: "#c9257e",
    secondary: "#077d4d",
    wRatio: 74,
    hRatio: 100,
  },
  {
    id: "uikit",
    name: { zh: "界面组件画板", en: "UI Kit Frame" },
    ratio: "16:10",
    dims: "1440 × 900",
    profile: "sRGB",
    accent: "#077d4d",
    secondary: "#3b63fb",
    wRatio: 144,
    hRatio: 90,
  },
  {
    id: "motion",
    name: { zh: "4K 动效片头", en: "Motion Reel" },
    ratio: "UHD",
    dims: "3840 × 2160",
    profile: "Rec.709",
    accent: "#c46d00",
    secondary: "#3b63fb",
    wRatio: 160,
    hRatio: 90,
  },
];

interface CloudDoc {
  id: string;
  title: string;
  format: string;
  profile: string;
  updated: { zh: string; en: string };
  starred: boolean;
  primary: string;
  secondary: string;
  kind: "prism" | "editorial" | "rings" | "grid";
}

const INITIAL_DOCS: CloudDoc[] = [
  {
    id: "doc-1",
    title: "Autumn_Keynote_Prism.cfx",
    format: "1920×1080",
    profile: "Display P3",
    updated: { zh: "12 分钟前", en: "12m ago" },
    starred: true,
    primary: "#3b63fb",
    secondary: "#c9257e",
    kind: "prism",
  },
  {
    id: "doc-2",
    title: "Tokyo_Exhibition_Poster.pdf",
    format: "2480×3508",
    profile: "CMYK v3",
    updated: { zh: "1 小时前", en: "1h ago" },
    starred: true,
    primary: "#c9257e",
    secondary: "#077d4d",
    kind: "editorial",
  },
  {
    id: "doc-3",
    title: "Brand_Motion_Stinger.cfx",
    format: "3840×2160",
    profile: "Rec.709",
    updated: { zh: "昨天", en: "Yesterday" },
    starred: false,
    primary: "#077d4d",
    secondary: "#c46d00",
    kind: "rings",
  },
  {
    id: "doc-4",
    title: "Studio_Icon_MasterGrid.svg",
    format: "1440×900",
    profile: "sRGB",
    updated: { zh: "3 天前", en: "3d ago" },
    starred: false,
    primary: "#3b63fb",
    secondary: "#077d4d",
    kind: "grid",
  },
];

const SWATCH_LIBRARY = [
  { name: "Cobalt Accent", hex: "#3B63FB", role: "Primary Action" },
  { name: "Studio Magenta", hex: "#C9257E", role: "Spot Annotation" },
  { name: "Emerald Proof", hex: "#077D4D", role: "Approved Signoff" },
  { name: "Amber Gamut", hex: "#C46D00", role: "Print Caution" },
  { name: "Obsidian Ink", hex: "#131313", role: "Headline Copy" },
  { name: "Canvas Gray 50", hex: "#F8F8F8", role: "Achromatic Chrome" },
];

const TYPE_STYLES = [
  { name: "Display Hero", spec: "36px / 1.12 · Bold · -0.025em", sample: "Chroma Precision" },
  { name: "Inspector Heading", spec: "14px / 1.35 · SemiBold", sample: "Blend & Opacity" },
  { name: "Coordinate Mono", spec: "12px / 1.45 · JetBrains Mono", sample: "X 240 · Y 120 · P3" },
];

const VECTOR_COMPONENTS = [
  { name: "Prism Emblem v4", nodes: "18 paths", size: "128 × 128" },
  { name: "Gamut Target Ring", nodes: "12 paths", size: "240 × 240" },
  { name: "Crop & Bleed Marks", nodes: "8 paths", size: "Print Layer" },
];

export default function SpectrumLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navTab, setNavTab] = React.useState<"home" | "files" | "libraries" | "kits">("home");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [unreadCount, setUnreadCount] = React.useState(2);

  const [presetIdx, setPresetIdx] = React.useState(0);
  const [createOpen, setCreateOpen] = React.useState(false);
  const [newDocTitle, setNewDocTitle] = React.useState("Spring_Campaign_Hero.cfx");
  const [docs, setDocs] = React.useState<CloudDoc[]>(INITIAL_DOCS);

  const [libTab, setLibTab] = React.useState<"swatches" | "type" | "vectors">("swatches");
  const [toast, setToast] = React.useState<string | null>(null);
  const [syncPaused, setSyncPaused] = React.useState(false);

  const activePreset = PRESETS[presetIdx];

  const triggerToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const handleCopyHex = (hex: string, name: string) => {
    try {
      void navigator.clipboard?.writeText(hex);
    } catch {
      // Clipboard API may be unavailable
    }
    triggerToast(isZh ? `已复制色板 ${name} (${hex})` : `Copied ${name} (${hex})`);
  };

  const handleCreateArtboard = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newDocTitle.trim() || "Untitled_Artboard.cfx";
    const created: CloudDoc = {
      id: `doc-${Date.now()}`,
      title,
      format: activePreset.dims.replace(/\s+/g, ""),
      profile: activePreset.profile,
      updated: { zh: "刚刚", en: "Just now" },
      starred: true,
      primary: activePreset.accent,
      secondary: activePreset.secondary,
      kind: "prism",
    };
    setDocs((prev) => [created, ...prev]);
    setCreateOpen(false);
    setNewDocTitle("Campaign_Cutdown_02.cfx");
    triggerToast(
      isZh
        ? `已新建画板 ${created.title} (${activePreset.profile})`
        : `Created ${created.title} (${activePreset.profile})`
    );
  };

  const toggleStar = (id: string) => {
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, starred: !d.starred } : d)));
  };

  const duplicateDoc = (doc: CloudDoc) => {
    const copy: CloudDoc = {
      ...doc,
      id: `doc-${Date.now()}`,
      title: doc.title.replace(/(\.\w+)$/, "_Copy$1"),
      updated: { zh: "刚刚", en: "Just now" },
    };
    setDocs((prev) => [copy, ...prev]);
    triggerToast(isZh ? `已复制文档 ${copy.title}` : `Duplicated ${copy.title}`);
  };

  const filteredDocs = docs.filter((d) => {
    if (navTab === "kits" && !d.starred) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return d.title.toLowerCase().includes(q) || d.profile.toLowerCase().includes(q);
  });

  const renderDocThumb = (doc: CloudDoc) => (
    <svg viewBox="0 0 180 96" className="h-24 w-full" aria-hidden="true">
      <rect x="0" y="0" width="180" height="96" fill="var(--spc-bg-artboard)" />
      {doc.kind === "prism" ? (
        <>
          <circle cx="74" cy="48" r="28" fill={doc.primary} fillOpacity="0.86" />
          <rect
            x="84"
            y="22"
            width="42"
            height="42"
            rx="10"
            transform="rotate(14 105 43)"
            fill={doc.secondary}
            fillOpacity="0.82"
          />
        </>
      ) : doc.kind === "editorial" ? (
        <>
          <rect
            x="46"
            y="12"
            width="88"
            height="72"
            rx="6"
            fill="var(--spc-layer-1)"
            stroke="var(--spc-border)"
          />
          <rect x="56" y="22" width="38" height="38" rx="6" fill={doc.primary} fillOpacity="0.9" />
          <circle cx="110" cy="48" r="14" fill={doc.secondary} fillOpacity="0.85" />
          <rect
            x="56"
            y="68"
            width="66"
            height="5"
            rx="2.5"
            fill="var(--spc-ink)"
            fillOpacity="0.55"
          />
        </>
      ) : doc.kind === "rings" ? (
        <>
          <circle
            cx="90"
            cy="48"
            r="30"
            fill="none"
            stroke={doc.primary}
            strokeWidth="7"
            strokeOpacity="0.85"
          />
          <circle
            cx="90"
            cy="48"
            r="18"
            fill="none"
            stroke={doc.secondary}
            strokeWidth="5"
            strokeOpacity="0.85"
          />
          <circle cx="90" cy="48" r="6" fill={doc.primary} />
        </>
      ) : (
        <>
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => (
              <rect
                key={`${col}-${row}`}
                x={36 + col * 38}
                y={18 + row * 34}
                width="28"
                height="24"
                rx="6"
                fill={(col + row) % 2 === 0 ? doc.primary : doc.secondary}
                fillOpacity={0.28 + ((col + row) % 3) * 0.24}
              />
            ))
          )}
        </>
      )}
    </svg>
  );

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* Spectrum 2 Top Application Bar */}
      <nav
        aria-label={isZh ? "创意工坊主导航" : "Creative Studio Navigation"}
        style={{
          backgroundColor: "var(--spc-layer-1)",
          borderBottom: "1px solid var(--spc-border)",
        }}
        className="relative z-20 flex flex-wrap items-center justify-between gap-2.5 px-4 py-2.5 sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <ChromaForgeMark className="h-7 w-7" />
            <span className="text-sm font-bold tracking-[-0.015em]">
              {isZh ? "色域工坊" : "ChromaForge Studio"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                { id: "home", label: isZh ? "首页" : "Home" },
                { id: "files", label: isZh ? "云文档" : "Files" },
                { id: "libraries", label: isZh ? "素材库" : "Libraries" },
                { id: "kits", label: isZh ? "品牌收藏" : "Brand Kits" },
              ] as const
            ).map((t) => (
              <SpectrumActionButton
                key={t.id}
                selected={navTab === t.id}
                onClick={() => setNavTab(t.id)}
                className="h-7 px-2.5 text-[11px]"
              >
                {t.label}
              </SpectrumActionButton>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Live Search Input */}
          <div
            style={{
              backgroundColor: "var(--spc-layer-2)",
              border: "1px solid var(--spc-border)",
              borderRadius: "var(--spc-radius-pill)",
            }}
            className="spc-input-shell flex items-center gap-1.5 px-3 py-1"
          >
            <SpectrumIcon icon={Search} size="xs" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? "搜索云文档、色域…" : "Search files, profiles…"}
              style={{ color: "var(--spc-ink)" }}
              className="w-32 bg-transparent text-xs outline-none sm:w-40"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="cursor-pointer opacity-70 hover:opacity-100"
              >
                <SpectrumIcon icon={X} size="xs" />
              </button>
            ) : null}
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <SpectrumActionButton
              selected={notifOpen}
              onClick={() => setNotifOpen((v) => !v)}
              aria-label={isZh ? "通知" : "Notifications"}
              className="relative h-7 w-7 px-0"
            >
              <SpectrumIcon icon={Bell} size="xs" />
              {unreadCount > 0 ? (
                <span
                  style={{ backgroundColor: "var(--spc-magenta)" }}
                  className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full"
                />
              ) : null}
            </SpectrumActionButton>
            {notifOpen ? (
              <SpectrumPanel
                level={1}
                elevated
                className="spc-popover-in absolute top-full right-0 z-30 mt-2 w-64 space-y-2 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">
                    {isZh ? "工坊动态" : "Studio Activity"} ({unreadCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => setUnreadCount(0)}
                    style={{ color: "var(--spc-accent-ink)" }}
                    className="cursor-pointer text-[11px] font-semibold hover:underline"
                  >
                    {isZh ? "全部已读" : "Mark read"}
                  </button>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    borderRadius: "var(--spc-radius-sm)",
                  }}
                  className="space-y-0.5 p-2 text-[11px]"
                >
                  <div className="font-semibold">Lin Yue · Autumn_Keynote_Prism</div>
                  <div style={{ color: "var(--spc-ink-muted)" }}>
                    {isZh ? "已签核 Display P3 主视觉校样" : "Approved Display P3 master proof"}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    borderRadius: "var(--spc-radius-sm)",
                  }}
                  className="space-y-0.5 p-2 text-[11px]"
                >
                  <div className="font-semibold">Cloud Sync</div>
                  <div style={{ color: "var(--spc-ink-muted)" }}>
                    {isZh
                      ? "品牌色板库 v2.4 已同步至 14 名成员"
                      : "Brand Swatches v2.4 synced to 14 seats"}
                  </div>
                </div>
              </SpectrumPanel>
            ) : null}
          </div>

          <span
            style={{
              backgroundColor: "var(--spc-layer-2)",
              border: "1px solid var(--spc-border)",
              color: "var(--spc-ink-secondary)",
            }}
            className="hidden h-7 w-7 items-center justify-center rounded-full sm:inline-flex"
            aria-label="Profile"
          >
            <SpectrumIcon icon={User} size="xs" />
          </span>

          <SpectrumButton variant="accent" size="sm" onClick={() => setCreateOpen((v) => !v)}>
            <SpectrumIcon icon={Plus} size="xs" />
            <span>{isZh ? "新建画板" : "New Artboard"}</span>
          </SpectrumButton>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-5 px-4 pt-4 sm:px-6 lg:px-8">
        {/* Live Toast Banner */}
        {toast ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--spc-accent-soft)",
              border: "1px solid var(--spc-border-focus)",
              color: "var(--spc-accent-ink)",
              borderRadius: "var(--spc-radius-md)",
            }}
            className="spc-popover-in flex items-center justify-between gap-2 px-3.5 py-2 text-xs font-semibold"
          >
            <span className="flex items-center gap-1.5">
              <SpectrumIcon icon={Check} size="xs" />
              <span>{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss message"
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <SpectrumIcon icon={X} size="xs" />
            </button>
          </div>
        ) : null}

        {/* Interactive Quick-Create Artboard Bar */}
        {createOpen ? (
          <SpectrumPanel level={1} elevated className="spc-popover-in space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold">
                <SpectrumIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "快速创建云端画板" : "Quick-Create Cloud Artboard"}</span>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Close quick create"
                style={{ color: "var(--spc-ink-muted)" }}
                className="cursor-pointer rounded-[4px] p-1"
              >
                <SpectrumIcon icon={X} size="xs" />
              </button>
            </div>
            <form onSubmit={handleCreateArtboard} className="flex flex-wrap items-end gap-3">
              <div className="min-w-0 flex-1 sm:max-w-xs">
                <label
                  htmlFor="spc-new-doc"
                  style={{ color: "var(--spc-ink-secondary)" }}
                  className="mb-1 block text-[11px] font-semibold"
                >
                  {isZh ? "文档名称" : "Document Title"}
                </label>
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-1)",
                    border: "1px solid var(--spc-border-strong)",
                    borderRadius: "var(--spc-radius-md)",
                  }}
                  className="spc-input-shell px-3 py-1.5"
                >
                  <input
                    id="spc-new-doc"
                    type="text"
                    value={newDocTitle}
                    onChange={(e) => setNewDocTitle(e.target.value)}
                    style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink)" }}
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {PRESETS.map((p, idx) => (
                  <SpectrumActionButton
                    key={p.id}
                    selected={idx === presetIdx}
                    onClick={() => setPresetIdx(idx)}
                  >
                    {p.ratio} · {p.profile}
                  </SpectrumActionButton>
                ))}
              </div>
              <SpectrumButton type="submit" variant="accent" size="md">
                <SpectrumIcon icon={Plus} size="xs" />
                <span>{isZh ? "创建并同步" : "Create & Sync"}</span>
              </SpectrumButton>
            </form>
          </SpectrumPanel>
        ) : null}

        {/* Start from Preset + Live Canvas Preview */}
        {navTab === "home" || navTab === "kits" ? (
          <SpectrumPanel level={1} className="space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-base font-bold tracking-[-0.02em] sm:text-lg">
                  {isZh ? "从标准画布预设开始创作" : "Start from a Calibrated Canvas Preset"}
                </h1>
                <p style={{ color: "var(--spc-ink-muted)" }} className="text-xs">
                  {isZh
                    ? "点击任意画幅卡片实时切换右侧比例、色域与导出规格预览。"
                    : "Select any format preset to inspect aspect framing, gamut profile, and quick-create."}
                </p>
              </div>
              <SpectrumBadge tone="accent" dot>
                {activePreset.profile}
              </SpectrumBadge>
            </div>

            <div className="grid items-center gap-4 lg:grid-cols-12">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
                {PRESETS.map((preset, idx) => {
                  const selected = idx === presetIdx;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPresetIdx(idx)}
                      style={{
                        backgroundColor: selected ? "var(--spc-accent-soft)" : "var(--spc-layer-2)",
                        border: selected
                          ? "1.5px solid var(--spc-border-focus)"
                          : "1px solid var(--spc-border)",
                        borderRadius: "var(--spc-radius-md)",
                      }}
                      className="spc-btn-motion spc-focus-ring flex cursor-pointer items-center justify-between gap-2 p-3 text-left"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{preset.name[locale]}</div>
                        <div
                          style={{
                            fontFamily: "var(--spc-font-mono)",
                            color: "var(--spc-ink-muted)",
                          }}
                          className="spc-tabular mt-0.5 text-[11px]"
                        >
                          {preset.dims}
                        </div>
                      </div>
                      <SpectrumBadge tone={selected ? "accent" : "neutral"}>
                        {preset.ratio}
                      </SpectrumBadge>
                    </button>
                  );
                })}
              </div>

              {/* Live Aspect Preview Stage */}
              <div
                style={{
                  backgroundColor: "var(--spc-bg-artboard)",
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="flex flex-col items-center justify-between gap-3 p-4 lg:col-span-5"
              >
                <svg viewBox="0 0 220 116" className="h-28 w-full" aria-hidden="true">
                  <rect
                    x={(220 - activePreset.wRatio) / 2}
                    y={(116 - activePreset.hRatio) / 2}
                    width={activePreset.wRatio}
                    height={activePreset.hRatio}
                    rx="8"
                    fill="var(--spc-layer-1)"
                    stroke="var(--spc-border-strong)"
                    strokeWidth="1.2"
                  />
                  <circle cx="96" cy="58" r="20" fill={activePreset.accent} fillOpacity="0.88" />
                  <rect
                    x="104"
                    y="40"
                    width="30"
                    height="30"
                    rx="8"
                    transform="rotate(14 119 55)"
                    fill={activePreset.secondary}
                    fillOpacity="0.84"
                  />
                </svg>
                <div className="flex w-full flex-wrap items-center justify-between gap-2">
                  <span
                    style={{
                      fontFamily: "var(--spc-font-mono)",
                      color: "var(--spc-ink-secondary)",
                    }}
                    className="spc-tabular text-[11px] font-semibold"
                  >
                    {activePreset.dims} · {activePreset.profile}
                  </span>
                  <SpectrumButton variant="accent" size="sm" onClick={() => setCreateOpen(true)}>
                    {isZh ? "使用此预设" : "Use Preset"}
                  </SpectrumButton>
                </div>
              </div>
            </div>
          </SpectrumPanel>
        ) : null}

        {/* Recent Cloud Documents + Team Creative Libraries */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Recent Cloud Documents */}
          <SpectrumPanel
            level={1}
            className={`min-w-0 space-y-4 p-4 sm:p-5 ${
              navTab === "libraries" ? "lg:col-span-5" : "lg:col-span-7"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <SpectrumIcon icon={FileImage} size="sm" />
                <span>
                  {navTab === "kits"
                    ? isZh
                      ? `品牌星标文档 (${filteredDocs.length})`
                      : `Starred Brand Documents (${filteredDocs.length})`
                    : isZh
                      ? `最近云文档 (${filteredDocs.length})`
                      : `Recent Cloud Documents (${filteredDocs.length})`}
                </span>
              </h2>
              <SpectrumBadge tone="neutral">
                {isZh ? "自动版本控制" : "Auto-Versioned"}
              </SpectrumBadge>
            </div>

            {filteredDocs.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--spc-layer-2)",
                  border: "1px dashed var(--spc-border-strong)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="space-y-2 py-8 text-center text-xs"
              >
                <div className="font-semibold">
                  {isZh ? "没有匹配的云端文档" : "No matching cloud documents"}
                </div>
                <SpectrumButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setNavTab("home");
                  }}
                >
                  {isZh ? "查看全部文档" : "Show All Files"}
                </SpectrumButton>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {filteredDocs.map((doc) => (
                  <div
                    key={doc.id}
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="overflow-hidden"
                  >
                    <div className="relative border-b border-[var(--spc-border)]">
                      {renderDocThumb(doc)}
                      <button
                        type="button"
                        onClick={() => toggleStar(doc.id)}
                        aria-label={doc.starred ? "Remove star" : "Star document"}
                        style={{
                          backgroundColor: "var(--spc-layer-1)",
                          color: doc.starred ? "var(--spc-notice)" : "var(--spc-ink-muted)",
                        }}
                        className="spc-focus-ring absolute top-2 right-2 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[var(--spc-border)]"
                      >
                        <Star size={12} fill={doc.starred ? "currentColor" : "none"} />
                      </button>
                    </div>
                    <div className="space-y-2 p-3">
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{doc.title}</div>
                        <div
                          style={{
                            fontFamily: "var(--spc-font-mono)",
                            color: "var(--spc-ink-muted)",
                          }}
                          className="spc-tabular mt-0.5 text-[10.5px]"
                        >
                          {doc.format} · {doc.profile} · {doc.updated[locale]}
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-1.5 pt-0.5">
                        <SpectrumActionButton
                          onClick={() =>
                            triggerToast(
                              isZh
                                ? `已在画布工作台载入 ${doc.title}`
                                : `Opened ${doc.title} in studio canvas`
                            )
                          }
                          className="h-7 flex-1 text-[11px]"
                        >
                          <SpectrumIcon icon={FolderOpen} size="xs" />
                          <span>{isZh ? "打开" : "Open"}</span>
                        </SpectrumActionButton>
                        <SpectrumActionButton
                          onClick={() => duplicateDoc(doc)}
                          className="h-7 px-2 text-[11px]"
                          aria-label={isZh ? "复制副本" : "Duplicate"}
                        >
                          <SpectrumIcon icon={Copy} size="xs" />
                        </SpectrumActionButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SpectrumPanel>

          {/* Team Creative Libraries */}
          <SpectrumPanel
            level={1}
            className={`min-w-0 space-y-4 p-4 sm:p-5 ${
              navTab === "libraries" ? "lg:col-span-7" : "lg:col-span-5"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <SpectrumIcon icon={Layers} size="sm" />
                <span>{isZh ? "团队创意资产库" : "Team Creative Libraries"}</span>
              </h2>
              <div className="flex flex-wrap items-center gap-1">
                {(
                  [
                    { id: "swatches", icon: Palette, label: isZh ? "色板" : "Swatches" },
                    { id: "type", icon: Type, label: isZh ? "字体" : "Type" },
                    { id: "vectors", icon: Layers, label: isZh ? "矢量" : "Vectors" },
                  ] as const
                ).map((t) => (
                  <SpectrumActionButton
                    key={t.id}
                    selected={libTab === t.id}
                    onClick={() => setLibTab(t.id)}
                    className="h-7 px-2 text-[11px]"
                  >
                    <SpectrumIcon icon={t.icon} size="xs" />
                    <span>{t.label}</span>
                  </SpectrumActionButton>
                ))}
              </div>
            </div>

            {libTab === "swatches" ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {SWATCH_LIBRARY.map((sw) => (
                  <button
                    key={sw.hex}
                    type="button"
                    onClick={() => handleCopyHex(sw.hex, sw.name)}
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="spc-btn-motion spc-focus-ring flex cursor-pointer items-center gap-2.5 p-2.5 text-left hover:brightness-95"
                  >
                    <span
                      style={{ backgroundColor: sw.hex, borderRadius: "var(--spc-radius-sm)" }}
                      className="h-8 w-8 shrink-0 border border-[var(--spc-border-strong)]"
                    />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{sw.name}</div>
                      <div
                        style={{
                          fontFamily: "var(--spc-font-mono)",
                          color: "var(--spc-ink-muted)",
                        }}
                        className="text-[10.5px]"
                      >
                        {sw.hex}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : libTab === "type" ? (
              <div className="space-y-2.5">
                {TYPE_STYLES.map((ts) => (
                  <button
                    key={ts.name}
                    type="button"
                    onClick={() =>
                      triggerToast(
                        isZh ? `已应用排版样式 ${ts.name}` : `Applied character style ${ts.name}`
                      )
                    }
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="spc-btn-motion spc-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold">{ts.sample}</div>
                      <div
                        style={{
                          fontFamily: "var(--spc-font-mono)",
                          color: "var(--spc-ink-muted)",
                        }}
                        className="mt-0.5 text-[10.5px]"
                      >
                        {ts.name} · {ts.spec}
                      </div>
                    </div>
                    <SpectrumBadge tone="neutral">{isZh ? "应用" : "Apply"}</SpectrumBadge>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-2.5">
                {VECTOR_COMPONENTS.map((vc) => (
                  <button
                    key={vc.name}
                    type="button"
                    onClick={() =>
                      triggerToast(
                        isZh ? `已置入矢量组件 ${vc.name}` : `Placed vector asset ${vc.name}`
                      )
                    }
                    style={{
                      backgroundColor: "var(--spc-layer-2)",
                      border: "1px solid var(--spc-border)",
                      borderRadius: "var(--spc-radius-md)",
                    }}
                    className="spc-btn-motion spc-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 p-3 text-left"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold">{vc.name}</div>
                      <div
                        style={{
                          fontFamily: "var(--spc-font-mono)",
                          color: "var(--spc-ink-muted)",
                        }}
                        className="mt-0.5 text-[10.5px]"
                      >
                        {vc.nodes} · {vc.size}
                      </div>
                    </div>
                    <SpectrumBadge tone="accent">{isZh ? "置入" : "Place"}</SpectrumBadge>
                  </button>
                ))}
              </div>
            )}
          </SpectrumPanel>
        </div>

        {/* Render & Cloud Sync Status Bar */}
        <SpectrumPanel
          level={1}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 text-xs"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <SpectrumBadge tone={syncPaused ? "notice" : "positive"} dot pulse={!syncPaused}>
              <SpectrumIcon icon={Cloud} size="xs" />
              <span>
                {syncPaused
                  ? isZh
                    ? "云同步已暂停"
                    : "Cloud Sync Paused"
                  : isZh
                    ? "渲染与云同步运行中"
                    : "Render & Cloud Sync Active"}
              </span>
            </SpectrumBadge>
            <span
              style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
              className="spc-tabular text-[11px]"
            >
              {isZh
                ? "队列: 0 待渲染 · 已同步 4/4 画板"
                : "Queue: 0 pending · 4/4 artboards synced"}
            </span>
          </div>
          <SpectrumActionButton
            selected={syncPaused}
            onClick={() => setSyncPaused((p) => !p)}
            className="h-7 px-2.5 text-[11px]"
          >
            <SpectrumIcon icon={syncPaused ? Play : Pause} size="xs" />
            <span>
              {syncPaused ? (isZh ? "恢复同步" : "Resume Sync") : isZh ? "暂停队列" : "Pause Queue"}
            </span>
          </SpectrumActionButton>
        </SpectrumPanel>
      </div>
    </div>
  );
}
