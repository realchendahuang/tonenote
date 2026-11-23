import { Check, Layers, RotateCcw, Search, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrTabs,
  type AcrLocale,
} from "../primitives";

type DepthFilter = "all" | "Z0" | "Z1" | "Z2" | "Z3";

interface SurfaceLayerRow {
  id: string;
  code: string;
  name: { zh: string; en: string };
  tier: "Z0" | "Z1" | "Z2" | "Z3";
  blurPx: string;
  noisePct: string;
  contrastMin: string;
  status: "verified" | "caution" | "active";
  cssClass: string;
  notes: { zh: string; en: string };
}

const SURFACE_LAYERS: SurfaceLayerRow[] = [
  {
    id: "l1",
    code: "ACR-01",
    name: { zh: "主工作台磨砂亚克力窗", en: "Primary Frosted Shell Pane" },
    tier: "Z1",
    blurPx: "22 px",
    noisePct: "3.2%",
    contrastMin: "14.53:1",
    status: "active",
    cssClass: ".acr-pane",
    notes: {
      zh: "采用 isolation: isolate 与 z-index: -1 隔离微米噪点，顶部与左侧配备 1px 天光镜面棱边。",
      en: "Mounts isolated z-index: -1 SVG micro-noise beneath 22px saturated frost with 1px top-left specular bevels.",
    },
  },
  {
    id: "l2",
    code: "ACR-02",
    name: { zh: "揭示高光交互磁贴层", en: "Reveal-Highlight Control Tile" },
    tier: "Z2",
    blurPx: "16 px",
    noisePct: "3.2%",
    contrastMin: "10.16:1",
    status: "verified",
    cssClass: ".acr-layer.acr-reveal",
    notes: {
      zh: "悬停与焦点态触发 --acr-rim-reveal 1px 边界高亮与柔和 135deg 对角扫掠，不产生布局位移。",
      en: "Hover and focus illuminate --acr-rim-reveal 1px border highlight and 135deg diagonal sheen with zero layout shift.",
    },
  },
  {
    id: "l3",
    code: "ACR-03",
    name: { zh: "沉降输入与代码槽", en: "Recessed Input & Telemetry Well" },
    tier: "Z0",
    blurPx: "0 px",
    noisePct: "0.0%",
    contrastMin: "6.38:1",
    status: "verified",
    cssClass: ".acr-well",
    notes: {
      zh: "略低于主画面的沉降板岩槽，用于表单输入、筛选分段轨道与等宽 JSON 配置预览。",
      en: "Slightly recessed slate well separating text fields, segmented rails, and tabular JSON readouts from lifted glass.",
    },
  },
  {
    id: "l4",
    code: "ACR-04",
    name: { zh: "流态命令焦层与指示条", en: "Fluent Command & Indicator Bar" },
    tier: "Z3",
    blurPx: "Solid",
    noisePct: "0.0%",
    contrastMin: "7.10:1",
    status: "active",
    cssClass: "--acr-accent-fill",
    notes: {
      zh: "主操作触发按钮与 2px 底部钴蓝/天光指示条，亮暗模式均保持 >= 7.10:1 AAA 级可读性。",
      en: "Primary trigger fill and 2px bottom cobalt/sky indicator maintaining >= 7.10:1 contrast across light and dark modes.",
    },
  },
  {
    id: "l5",
    code: "ACR-05",
    name: { zh: "高密度叠加模糊提示层", en: "Nested Heavy-Blur Advisory Layer" },
    tier: "Z2",
    blurPx: "30 px",
    noisePct: "4.5%",
    contrastMin: "5.18:1",
    status: "caution",
    cssClass: ".acr-pane (nested)",
    notes: {
      zh: "同一视口内不建议嵌套超过两层 >= 24px 实时高斯模糊，避免移动端 GPU 合成负载升高。",
      en: "Avoid stacking more than two >= 24px live backdrop-filter surfaces in one viewport to protect mobile GPU budgets.",
    },
  },
];

export default function FrostedAcrylicFluentWorkspace({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<DepthFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("l1");

  const filtered = SURFACE_LAYERS.filter((row) => {
    const matchesTier = tier === "all" || row.tier === tier;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      row.code.toLowerCase().includes(q) ||
      row.cssClass.toLowerCase().includes(q) ||
      row.name.zh.toLowerCase().includes(q) ||
      row.name.en.toLowerCase().includes(q);
    return matchesTier && matchesQuery;
  });

  const selected =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? SURFACE_LAYERS[0];

  const resetFilters = () => {
    setTier("all");
    setQuery("");
  };

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        <AcrAcrylicPane
          accentRule
          eyebrow="VERO SURFACE REGISTRY · Z0–Z3 MATERIAL LEDGER"
          title={isZh ? "亚克力材质与景深层级检视台" : "Acrylic Surface & Z-Depth Inspector"}
          actions={
            <AcrTabs
              value={tier}
              onChange={setTier}
              ariaLabel={isZh ? "按景深层级筛选" : "Filter by acrylic depth tier"}
              items={[
                { id: "all", label: isZh ? "全部" : "All", count: SURFACE_LAYERS.length },
                { id: "Z0", label: "Z0" },
                { id: "Z1", label: "Z1" },
                { id: "Z2", label: "Z2" },
                { id: "Z3", label: "Z3" },
              ]}
            />
          }
        >
          {/* Search & Summary Bar */}
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="w-full max-w-sm min-w-0">
              <AcrInput
                label={isZh ? "检索材质编号或类名" : "Search layer code or utility class"}
                placeholder={isZh ? "输入 ACR-02 或 reveal…" : "Try ACR-02 or reveal…"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AcrBadge tone="neutral">
                <AcrIcon icon={Search} size="xs" />
                {isZh ? `命中 ${filtered.length} 层` : `${filtered.length} layers`}
              </AcrBadge>
              {tier !== "all" || query.trim() !== "" ? (
                <AcrButton variant="acrylic" size="sm" onClick={resetFilters}>
                  <AcrIcon icon={RotateCcw} size="xs" />
                  {isZh ? "重置筛选" : "Reset Filters"}
                </AcrButton>
              ) : null}
            </div>
          </div>

          {/* Main 12-Column Split: Overflow-Safe Table + Live Inspector */}
          <div className="grid gap-5 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="acr-well flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <AcrIcon icon={Layers} size="lg" className="text-[var(--acr-ink-muted)]" />
                  <div className="acr-display text-base font-semibold text-[var(--acr-ink)]">
                    {isZh ? "未找到匹配的亚克力材质层" : "No matching acrylic layers found"}
                  </div>
                  <p className="max-w-sm text-xs text-[var(--acr-ink-sub)]">
                    {isZh
                      ? "尝试清除检索关键字或切回全部 Z0–Z3 景深层级。"
                      : "Clear your search query or switch back to all Z0–Z3 depth tiers."}
                  </p>
                  <AcrButton variant="accent" size="sm" onClick={resetFilters}>
                    <AcrIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复全部层级" : "Restore All Layers"}
                  </AcrButton>
                </div>
              ) : (
                <div className="acr-layer overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--acr-border)] bg-[var(--acr-bg-surface)] text-[10.5px] font-semibold tracking-[0.06em] text-[var(--acr-ink-muted)] uppercase">
                          <th className="px-3.5 py-2.5">{isZh ? "编号" : "Code"}</th>
                          <th className="px-3.5 py-2.5">{isZh ? "光学层名称" : "Layer"}</th>
                          <th className="px-3.5 py-2.5">{isZh ? "景深" : "Tier"}</th>
                          <th className="px-3.5 py-2.5">{isZh ? "模糊 / 噪点" : "Blur / Noise"}</th>
                          <th className="px-3.5 py-2.5">{isZh ? "AA 最低比" : "AA Min"}</th>
                          <th className="px-3.5 py-2.5">{isZh ? "状态" : "Status"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--acr-border-faint)]">
                        {filtered.map((row) => {
                          const isSelected = row.id === selected.id;
                          return (
                            <tr
                              key={row.id}
                              onClick={() => setSelectedId(row.id)}
                              className={`acr-transition cursor-pointer ${
                                isSelected
                                  ? "bg-[var(--acr-bg-active)]"
                                  : "hover:bg-[var(--acr-bg-surface)]"
                              }`}
                            >
                              <td className="acr-mono px-3.5 py-3 font-semibold text-[var(--acr-accent-text)]">
                                {row.code}
                              </td>
                              <td className="px-3.5 py-3">
                                <div className="font-semibold text-[var(--acr-ink)]">
                                  {isZh ? row.name.zh : row.name.en}
                                </div>
                                <div className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                                  {row.cssClass}
                                </div>
                              </td>
                              <td className="px-3.5 py-3">
                                <AcrBadge tone={isSelected ? "accent" : "neutral"}>
                                  {row.tier}
                                </AcrBadge>
                              </td>
                              <td className="acr-mono px-3.5 py-3 text-[var(--acr-ink-sub)]">
                                {row.blurPx} · {row.noisePct}
                              </td>
                              <td className="acr-mono px-3.5 py-3 font-semibold text-[var(--acr-teal-text)]">
                                {row.contrastMin}
                              </td>
                              <td className="px-3.5 py-3">
                                <AcrBadge
                                  tone={
                                    row.status === "caution"
                                      ? "amber"
                                      : row.status === "active"
                                        ? "accent"
                                        : "teal"
                                  }
                                >
                                  {row.status === "caution"
                                    ? isZh
                                      ? "预算提醒"
                                      : "BUDGET"
                                    : row.status === "active"
                                      ? isZh
                                        ? "活跃"
                                        : "ACTIVE"
                                      : isZh
                                        ? "已定标"
                                        : "VERIFIED"}
                                </AcrBadge>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Right Live Surface Layer Detail Card */}
            <aside className="acr-layer flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="acr-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--acr-accent-text)]">
                    {selected.code} · {selected.tier}
                  </span>
                  <AcrBadge tone="teal">
                    <AcrIcon icon={Check} size="xs" />
                    {selected.contrastMin}
                  </AcrBadge>
                </div>

                <h3 className="acr-display text-lg font-bold text-[var(--acr-ink)]">
                  {isZh ? selected.name.zh : selected.name.en}
                </h3>

                <p className="text-xs leading-relaxed text-[var(--acr-ink-sub)]">
                  {isZh ? selected.notes.zh : selected.notes.en}
                </p>

                <div className="acr-well space-y-2 p-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--acr-ink-muted)]">
                      {isZh ? "类名 / 令牌" : "Class / Token"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                      {selected.cssClass}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--acr-ink-muted)]">
                      {isZh ? "高斯模糊" : "Backdrop Blur"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                      {selected.blurPx}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--acr-ink-muted)]">
                      {isZh ? "SVG 微噪点" : "Micro-Noise"}
                    </span>
                    <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                      {selected.noisePct}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[var(--acr-border-faint)] pt-3">
                <AcrButton
                  variant="accent"
                  size="sm"
                  onClick={() => {
                    const idx = SURFACE_LAYERS.findIndex((r) => r.id === selected.id);
                    const next = SURFACE_LAYERS[(idx + 1) % SURFACE_LAYERS.length];
                    setSelectedId(next.id);
                  }}
                >
                  <AcrIcon icon={Sparkles} size="xs" />
                  {isZh ? "检视下一层" : "Inspect Next Layer"}
                </AcrButton>
                <AcrButton variant="acrylic" size="sm" onClick={() => setTier(selected.tier)}>
                  <AcrIcon icon={Sliders} size="xs" />
                  {isZh ? `仅看 ${selected.tier}` : `Focus ${selected.tier}`}
                </AcrButton>
              </div>
            </aside>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
