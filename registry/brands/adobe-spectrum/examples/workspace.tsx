import {
  Download,
  Eye,
  Grid,
  Layers,
  Lock,
  Move,
  PenTool,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Type,
  Unlock,
} from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumActionButton,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
  SpectrumSlider,
} from "../primitives";

interface CreativeAsset {
  id: string;
  name: string;
  category: "vector" | "photo" | "motion";
  profile: string;
  width: number;
  height: number;
  opacity: number;
  blend: "Normal" | "Multiply" | "Screen" | "Overlay";
  accentToken: string;
  status: "approved" | "review" | "warning";
}

const INITIAL_ASSETS: CreativeAsset[] = [
  {
    id: "CF-201",
    name: "Prism_Launch_KeyArt.svg",
    category: "vector",
    profile: "Display P3",
    width: 1920,
    height: 1080,
    opacity: 96,
    blend: "Normal",
    accentToken: "var(--spc-accent)",
    status: "approved",
  },
  {
    id: "CF-204",
    name: "Packaging_SpotInk_Proof.pdf",
    category: "vector",
    profile: "CMYK Coated",
    width: 2480,
    height: 3508,
    opacity: 100,
    blend: "Multiply",
    accentToken: "var(--spc-magenta)",
    status: "warning",
  },
  {
    id: "CF-209",
    name: "Lookbook_Studio_Plate04.raw",
    category: "photo",
    profile: "ProPhoto RGB",
    width: 4096,
    height: 2730,
    opacity: 88,
    blend: "Screen",
    accentToken: "var(--spc-positive)",
    status: "review",
  },
  {
    id: "CF-215",
    name: "Micro_Title_Stinger_60fps.mov",
    category: "motion",
    profile: "Rec.709",
    width: 1920,
    height: 1080,
    opacity: 92,
    blend: "Overlay",
    accentToken: "var(--spc-notice)",
    status: "approved",
  },
];

export default function SpectrumWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tool, setTool] = React.useState<"move" | "pen" | "type" | "grid">("move");
  const [filterCat, setFilterCat] = React.useState<"all" | "vector" | "photo" | "motion">("all");
  const [query, setQuery] = React.useState("");
  const [assets, setAssets] = React.useState<CreativeAsset[]>(INITIAL_ASSETS);
  const [selectedId, setSelectedId] = React.useState("CF-201");
  const [locked, setLocked] = React.useState(false);

  const visibleAssets = assets.filter((item) => {
    const matchCat = filterCat === "all" || item.category === filterCat;
    const matchQ =
      !query.trim() ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.profile.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const activeAsset = assets.find((a) => a.id === selectedId) ?? assets[0];

  const updateActive = (patch: Partial<CreativeAsset>) => {
    if (locked) return;
    setAssets((prev) => prev.map((a) => (a.id === activeAsset.id ? { ...a, ...patch } : a)));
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
        {/* Top Studio Toolbar */}
        <SpectrumPanel level={1} className="flex flex-wrap items-center justify-between gap-3 p-3">
          <div className="flex flex-wrap items-center gap-2">
            <ChromaForgeMark className="h-6 w-6" />
            <span className="text-xs font-bold">
              {isZh ? "创意资产检视工作台" : "Creative Asset Inspector"}
            </span>
            <div className="flex flex-wrap items-center gap-1 pl-1">
              {(
                [
                  { id: "move", icon: Move, label: "V" },
                  { id: "pen", icon: PenTool, label: "P" },
                  { id: "type", icon: Type, label: "T" },
                  { id: "grid", icon: Grid, label: "G" },
                ] as const
              ).map((t) => (
                <SpectrumActionButton
                  key={t.id}
                  selected={tool === t.id}
                  onClick={() => setTool(t.id)}
                  aria-label={t.id}
                  className="px-2"
                >
                  <SpectrumIcon icon={t.icon} size="xs" />
                  <span style={{ fontFamily: "var(--spc-font-mono)" }} className="text-[10px]">
                    {t.label}
                  </span>
                </SpectrumActionButton>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SpectrumBadge tone="neutral">{activeAsset.profile}</SpectrumBadge>
            <SpectrumButton variant="accent" size="sm">
              <SpectrumIcon icon={Download} size="xs" />
              <span>{isZh ? "批量导出" : "Export Selected"}</span>
            </SpectrumButton>
          </div>
        </SpectrumPanel>

        {/* Main Split: Asset Browser (Left) + Precision Property Inspector (Right) */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Asset Grid & Filters */}
          <SpectrumPanel level={1} className="min-w-0 space-y-4 p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "vector", label: isZh ? "矢量" : "Vector" },
                    { id: "photo", label: isZh ? "摄影" : "Photo" },
                    { id: "motion", label: isZh ? "动效" : "Motion" },
                  ] as const
                ).map((cat) => (
                  <SpectrumActionButton
                    key={cat.id}
                    selected={filterCat === cat.id}
                    onClick={() => setFilterCat(cat.id)}
                  >
                    {cat.label}
                  </SpectrumActionButton>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--spc-layer-2)",
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="spc-input-shell flex items-center gap-1.5 px-2.5 py-1"
              >
                <SpectrumIcon icon={Search} size="xs" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索资产或色域…" : "Search asset or profile…"}
                  style={{ color: "var(--spc-ink)" }}
                  className="w-36 bg-transparent text-xs outline-none sm:w-44"
                />
              </div>
            </div>

            {visibleAssets.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--spc-layer-2)",
                  border: "1px dashed var(--spc-border-strong)",
                  borderRadius: "var(--spc-radius-md)",
                }}
                className="flex flex-col items-center gap-2.5 px-4 py-8 text-center"
              >
                <p className="text-xs font-semibold">
                  {isZh ? "没有匹配的创意资产" : "No creative assets match your filter"}
                </p>
                <SpectrumButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setFilterCat("all");
                    setQuery("");
                  }}
                >
                  <SpectrumIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "清除筛选条件" : "Clear Filters"}</span>
                </SpectrumButton>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {visibleAssets.map((item) => {
                  const isSel = item.id === activeAsset.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      style={{
                        backgroundColor: isSel ? "var(--spc-accent-soft)" : "var(--spc-layer-2)",
                        border: isSel
                          ? "1.5px solid var(--spc-border-focus)"
                          : "1px solid var(--spc-border)",
                        borderRadius: "var(--spc-radius-md)",
                      }}
                      className="spc-btn-motion spc-focus-ring flex cursor-pointer flex-col gap-2.5 p-3 text-left"
                    >
                      {/* Clean-room geometric artboard preview */}
                      <div
                        style={{
                          backgroundColor: "var(--spc-bg-artboard)",
                          border: "1px solid var(--spc-border)",
                          borderRadius: "var(--spc-radius-sm)",
                        }}
                        className="relative flex h-24 items-center justify-center overflow-hidden"
                      >
                        <div
                          style={{
                            backgroundColor: item.accentToken,
                            opacity: item.opacity / 100,
                          }}
                          className="h-12 w-12 rotate-12 rounded-[10px]"
                        />
                        <div
                          style={{
                            borderColor: "var(--spc-ink)",
                            opacity: 0.25,
                          }}
                          className="absolute h-16 w-16 rounded-full border-2 border-dashed"
                        />
                        <span
                          style={{
                            fontFamily: "var(--spc-font-mono)",
                            backgroundColor: "var(--spc-layer-1)",
                            color: "var(--spc-ink-secondary)",
                            borderRadius: "var(--spc-radius-xs)",
                          }}
                          className="spc-tabular absolute right-2 bottom-2 px-1.5 py-0.5 text-[10px] font-semibold"
                        >
                          {item.opacity}%
                        </span>
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="truncate text-xs font-bold">{item.name}</div>
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span
                            style={{
                              fontFamily: "var(--spc-font-mono)",
                              color: "var(--spc-ink-muted)",
                            }}
                            className="spc-tabular text-[10px]"
                          >
                            {item.width}×{item.height}
                          </span>
                          <SpectrumBadge
                            tone={
                              item.status === "approved"
                                ? "positive"
                                : item.status === "warning"
                                  ? "notice"
                                  : "accent"
                            }
                          >
                            {item.status === "approved"
                              ? isZh
                                ? "已签核"
                                : "Approved"
                              : item.status === "warning"
                                ? isZh
                                  ? "溢色警告"
                                  : "Gamut Alert"
                                : isZh
                                  ? "审稿中"
                                  : "In Review"}
                          </SpectrumBadge>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </SpectrumPanel>

          {/* Right Property Inspector Panel */}
          <SpectrumPanel level={1} className="min-w-0 space-y-4 p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--spc-border)] pb-3">
              <div className="flex items-center gap-2">
                <SpectrumIcon icon={SlidersHorizontal} size="sm" />
                <div>
                  <h2 className="text-xs font-bold">
                    {isZh ? "属性检视器" : "Property Inspector"}
                  </h2>
                  <div
                    style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                    className="text-[10px]"
                  >
                    {activeAsset.id} · {activeAsset.profile}
                  </div>
                </div>
              </div>
              <SpectrumActionButton
                selected={locked}
                onClick={() => setLocked((v) => !v)}
                aria-label={isZh ? "锁定属性" : "Lock properties"}
              >
                <SpectrumIcon icon={locked ? Lock : Unlock} size="xs" />
                <span>{locked ? (isZh ? "已锁定" : "Locked") : isZh ? "可编辑" : "Unlocked"}</span>
              </SpectrumActionButton>
            </div>

            <div className="space-y-1">
              <div className="truncate text-xs font-bold">{activeAsset.name}</div>
              <div className="spc-tabular grid grid-cols-2 gap-2 pt-1">
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-sm)",
                  }}
                  className="flex items-center justify-between px-2.5 py-1.5 text-xs"
                >
                  <span style={{ color: "var(--spc-ink-muted)" }}>W</span>
                  <span style={{ fontFamily: "var(--spc-font-mono)" }} className="font-semibold">
                    {activeAsset.width}px
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--spc-layer-2)",
                    border: "1px solid var(--spc-border)",
                    borderRadius: "var(--spc-radius-sm)",
                  }}
                  className="flex items-center justify-between px-2.5 py-1.5 text-xs"
                >
                  <span style={{ color: "var(--spc-ink-muted)" }}>H</span>
                  <span style={{ fontFamily: "var(--spc-font-mono)" }} className="font-semibold">
                    {activeAsset.height}px
                  </span>
                </div>
              </div>
            </div>

            <SpectrumSlider
              id="spc-ws-opacity"
              label={isZh ? "图层不透明度" : "Layer Opacity"}
              value={activeAsset.opacity}
              min={15}
              max={100}
              onChange={(val) => updateActive({ opacity: val })}
            />

            <div className="space-y-2">
              <div
                style={{ color: "var(--spc-ink-secondary)" }}
                className="flex items-center gap-1.5 text-xs font-semibold"
              >
                <SpectrumIcon icon={Layers} size="xs" />
                <span>{isZh ? "混合模式 (Blend Mode)" : "Blend Mode"}</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(["Normal", "Multiply", "Screen", "Overlay"] as const).map((mode) => (
                  <SpectrumActionButton
                    key={mode}
                    selected={activeAsset.blend === mode}
                    disabled={locked}
                    onClick={() => updateActive({ blend: mode })}
                  >
                    {mode}
                  </SpectrumActionButton>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--spc-layer-2)",
                border: "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className="flex items-center justify-between gap-2 p-3 text-xs"
            >
              <div className="flex items-center gap-1.5">
                <SpectrumIcon icon={Eye} size="xs" />
                <span style={{ color: "var(--spc-ink-secondary)" }}>
                  {isZh ? "当前渲染混合" : "Live Composite"}
                </span>
              </div>
              <span
                style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-accent-ink)" }}
                className="spc-tabular font-semibold"
              >
                {activeAsset.blend} · {activeAsset.opacity}%
              </span>
            </div>
          </SpectrumPanel>
        </div>
      </div>
    </div>
  );
}
