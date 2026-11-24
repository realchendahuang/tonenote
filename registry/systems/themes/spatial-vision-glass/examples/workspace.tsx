import { Box, Eye, Layers, RotateCcw, Search, Sparkles } from "lucide-react";
import * as React from "react";
import {
  VsnBadge,
  VsnButton,
  VsnGlassWindow,
  VsnIcon,
  VsnInput,
  VsnTabs,
  type VsnLocale,
} from "../primitives";

type DepthTier = "all" | "Z1" | "Z2" | "Z3";

interface SpatialVolumeRow {
  id: string;
  code: string;
  name: { zh: string; en: string };
  tier: "Z1" | "Z2" | "Z3";
  distanceM: string;
  blurPx: string;
  polygons: string;
  status: "locked" | "caution" | "active";
  notes: { zh: string; en: string };
}

const VOLUME_ROWS: SpatialVolumeRow[] = [
  {
    id: "v1",
    code: "VOL-01",
    name: { zh: "中庭天窗建筑体", en: "Atrium Skylight Volume" },
    tier: "Z1",
    distanceM: "1.85 m",
    blurPx: "24 px",
    polygons: "42,800",
    status: "active",
    notes: {
      zh: "主视觉焦点平面，启用 1px 左上镜面棱边与柔和环境投影。",
      en: "Primary viewing plane with 1px top-left specular edge and soft ambient cast.",
    },
  },
  {
    id: "v2",
    code: "VOL-02",
    name: { zh: "双耳声学反射球", en: "Binaural Acoustic Dome" },
    tier: "Z2",
    distanceM: "1.42 m",
    blurPx: "18 px",
    polygons: "18,400",
    status: "locked",
    notes: {
      zh: "与主视窗同心嵌套，跟随视线角度实时调整声学折射。",
      en: "Concentric nested platter adapting binaural reflections to viewer gaze.",
    },
  },
  {
    id: "v3",
    code: "VOL-03",
    name: { zh: "底部悬浮播放胶囊", en: "Floating Media Ornament" },
    tier: "Z3",
    distanceM: "1.18 m",
    blurPx: "28 px",
    polygons: "3,200",
    status: "active",
    notes: {
      zh: "独立脱离主窗体下方悬浮，采用纯明度高反差胶囊高亮当前态。",
      en: "Detached floating pill bar beneath parent window using monochrome active lift.",
    },
  },
  {
    id: "v4",
    code: "VOL-04",
    name: { zh: "白昼雾面材质参考板", en: "Daylight Mist Calibration Plate" },
    tier: "Z2",
    distanceM: "1.64 m",
    blurPx: "24 px",
    polygons: "9,600",
    status: "locked",
    notes: {
      zh: "用于校准白昼透视云雾与夜间黑曜暗场间的镜面棱边衰减曲线。",
      en: "Calibrates specular rim attenuation between daylight mist and obsidian room lighting.",
    },
  },
  {
    id: "v5",
    code: "VOL-05",
    name: { zh: "近距安全边界警示环", en: "Proximity Boundary Halo" },
    tier: "Z3",
    distanceM: "0.78 m",
    blurPx: "16 px",
    polygons: "6,100",
    status: "caution",
    notes: {
      zh: "距离小于 0.90m 时亮起琥珀微光提示向后回退以保护立体视舒适度。",
      en: "Illuminates warm amber advisory below 0.90 m to preserve stereo eye comfort.",
    },
  },
];

export default function SpatialVisionGlassWorkspace({ locale = "zh" }: { locale?: VsnLocale }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<DepthTier>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("v1");

  const filtered = VOLUME_ROWS.filter((row) => {
    const matchesTier = tier === "all" || row.tier === tier;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.code.toLowerCase().includes(q) ||
      row.name.zh.toLowerCase().includes(q) ||
      row.name.en.toLowerCase().includes(q);
    return matchesTier && matchesQuery;
  });

  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? VOLUME_ROWS[0];

  return (
    <div className="vsn-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1180px] space-y-6">
        <VsnGlassWindow
          showGrabber
          grabberLabel={isZh ? "空间检视台悬浮抓手" : "Spatial inspector grabber"}
          className="p-5 sm:p-7"
        >
          {/* Header & Filter Bar */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="vsn-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--vsn-accent-text)]">
                LUMINA SCENE GRAPH · Z1–Z3 DEPTH REGISTRY
              </div>
              <h1 className="vsn-display mt-1 text-2xl font-semibold text-[var(--vsn-ink)]">
                {isZh ? "空间景深与磨砂材质检视台" : "Spatial Depth & Optical Glass Inspector"}
              </h1>
            </div>
            <VsnTabs
              value={tier}
              onChange={setTier}
              ariaLabel={isZh ? "按景深层级筛选" : "Filter by spatial Z-plane"}
              items={[
                { id: "all", label: isZh ? "全部层级" : "All Planes" },
                { id: "Z1", label: "Z1 Window" },
                { id: "Z2", label: "Z2 Platter" },
                { id: "Z3", label: "Z3 Ornament" },
              ]}
            />
          </div>

          {/* Search & Reset Strip */}
          <div className="mt-5 grid gap-3 sm:grid-cols-12 sm:items-end">
            <div className="min-w-0 sm:col-span-8">
              <VsnInput
                label={isZh ? "检索空间体编号或名称" : "Search spatial volumes by code or name"}
                placeholder={
                  isZh ? "输入 VOL-01、胶囊 或 Atrium..." : "Type VOL-01, Atrium, Dome..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-4 sm:justify-end">
              <span className="vsn-mono text-xs text-[var(--vsn-ink-muted)]">
                {isZh ? `共 ${filtered.length} 个空间层` : `${filtered.length} active planes`}
              </span>
              {query || tier !== "all" ? (
                <VsnButton
                  size="sm"
                  variant="glass"
                  onClick={() => {
                    setQuery("");
                    setTier("all");
                  }}
                >
                  <VsnIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置筛选" : "Reset"}
                </VsnButton>
              ) : null}
            </div>
          </div>

          {/* Main 12-Col Split: Table + Selected Volume Inspector */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="vsn-glass-recessed flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <VsnIcon icon={Search} size="lg" className="text-[var(--vsn-ink-muted)]" />
                  <div className="text-sm font-semibold text-[var(--vsn-ink)]">
                    {isZh ? "未匹配到对应的空间景深层" : "No matching spatial planes found"}
                  </div>
                  <VsnButton
                    size="sm"
                    variant="neutral"
                    onClick={() => {
                      setQuery("");
                      setTier("all");
                    }}
                  >
                    <VsnIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复全部空间体" : "Restore All Volumes"}
                  </VsnButton>
                </div>
              ) : (
                <div className="vsn-glass-recessed overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--vsn-rim-edge)] text-[var(--vsn-ink-muted)]">
                        <th className="vsn-mono px-4 py-3 font-semibold">
                          {isZh ? "编号" : "CODE"}
                        </th>
                        <th className="px-4 py-3 font-semibold">
                          {isZh ? "空间层名称" : "VOLUME"}
                        </th>
                        <th className="vsn-mono px-4 py-3 font-semibold">
                          {isZh ? "景深" : "PLANE"}
                        </th>
                        <th className="vsn-mono px-4 py-3 font-semibold">
                          {isZh ? "视距" : "DIST"}
                        </th>
                        <th className="vsn-mono px-4 py-3 font-semibold">
                          {isZh ? "模糊" : "BLUR"}
                        </th>
                        <th className="px-4 py-3 font-semibold">{isZh ? "状态" : "STATUS"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--vsn-rim-edge)]">
                      {filtered.map((row) => {
                        const isSelected = row.id === selected.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            className={`vsn-transition cursor-pointer ${
                              isSelected
                                ? "bg-[var(--vsn-glass-elevated)] text-[var(--vsn-ink)]"
                                : "text-[var(--vsn-ink-sub)] hover:bg-[var(--vsn-glass)]"
                            }`}
                          >
                            <td className="vsn-mono px-4 py-3 font-semibold text-[var(--vsn-accent-text)]">
                              {row.code}
                            </td>
                            <td className="px-4 py-3 font-medium text-[var(--vsn-ink)]">
                              {isZh ? row.name.zh : row.name.en}
                            </td>
                            <td className="vsn-mono px-4 py-3">{row.tier}</td>
                            <td className="vsn-mono px-4 py-3">{row.distanceM}</td>
                            <td className="vsn-mono px-4 py-3">{row.blurPx}</td>
                            <td className="px-4 py-3">
                              <VsnBadge
                                tone={
                                  row.status === "caution"
                                    ? "amber"
                                    : row.status === "active"
                                      ? "accent"
                                      : "jade"
                                }
                              >
                                {row.status === "caution"
                                  ? isZh
                                    ? "近距提醒"
                                    : "PROXIMITY"
                                  : row.status === "active"
                                    ? isZh
                                      ? "活跃焦面"
                                      : "ACTIVE"
                                    : isZh
                                      ? "空间锁定"
                                      : "LOCKED"}
                              </VsnBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right Selected Platter Inspector */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="vsn-glass-platter flex h-full flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="vsn-mono text-[11px] font-semibold text-[var(--vsn-accent-text)]">
                      {selected.code} · {selected.tier}
                    </span>
                    <VsnIcon icon={Box} size="sm" className="text-[var(--vsn-ink-muted)]" />
                  </div>
                  <h2 className="vsn-display text-lg font-semibold text-[var(--vsn-ink)]">
                    {isZh ? selected.name.zh : selected.name.en}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--vsn-ink-sub)]">
                    {isZh ? selected.notes.zh : selected.notes.en}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="vsn-glass-recessed p-3">
                    <div className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                      {isZh ? "建议视距" : "DISTANCE"}
                    </div>
                    <div className="vsn-mono mt-1 text-sm font-semibold text-[var(--vsn-ink)]">
                      {selected.distanceM}
                    </div>
                  </div>
                  <div className="vsn-glass-recessed p-3">
                    <div className="vsn-mono text-[10px] text-[var(--vsn-ink-muted)]">
                      {isZh ? "面数预算" : "POLYGONS"}
                    </div>
                    <div className="vsn-mono mt-1 text-sm font-semibold text-[var(--vsn-ink)]">
                      {selected.polygons}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--vsn-rim-edge)] pt-3 text-xs text-[var(--vsn-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <VsnIcon icon={Layers} size="xs" />
                    {isZh ? "镜面棱边 1px" : "1px Specular Rim"}
                  </span>
                  <span className="vsn-mono inline-flex items-center gap-1 text-[var(--vsn-jade-text)]">
                    <VsnIcon icon={Eye} size="xs" />
                    <Sparkles size={12} aria-hidden="true" />
                    90Hz
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </VsnGlassWindow>
      </div>
    </div>
  );
}
