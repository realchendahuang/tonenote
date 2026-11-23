import { ChevronLeft, ChevronRight, Command, RotateCcw, Search, Sparkles } from "lucide-react";
import * as React from "react";
import {
  RADIX_STEP_ROLES,
  RadixAlert,
  RadixBadge,
  RadixButton,
  RadixCard,
  RadixKbd,
  RadixSegmented,
  type RadixTone,
  ScaleFrameMark,
} from "../primitives";

type VariantTier = "classic" | "surface" | "soft";

interface ComponentScaleRow {
  id: string;
  component: string;
  material: VariantTier;
  stepsUsed: string;
  accent: "Iris" | "Indigo" | "Slate";
  contrast: string;
  shortcut: string;
  notes: { zh: string; en: string };
}

const INITIAL_ROWS: ComponentScaleRow[] = [
  {
    id: "cmp-btn-classic",
    component: "Button (classic)",
    material: "classic",
    stepsUsed: "iris-9 / iris-10",
    accent: "Iris",
    contrast: "5.37:1 / 4.79:1",
    shortcut: "⌘ 1",
    notes: {
      zh: "高光顶边与微斜面底阴影叠加 Iris 9 主填充，暗色悬停校准至 #6464DB 确保 >= 4.79:1。",
      en: "Inset top specular highlight and bevel over Iris 9; dark hover calibrated to #6464DB (>= 4.79:1).",
    },
  },
  {
    id: "cmp-card-surface",
    component: "Card (surface glass)",
    material: "surface",
    stepsUsed: "slate-1 / slate-6",
    accent: "Slate",
    contrast: "16.39:1 / 15.30:1",
    shortcut: "⌘ 2",
    notes: {
      zh: "半透明毛玻璃容器（--rdx-bg-glass + blur 12px），透出微弱 Iris/Indigo 背景晕光。",
      en: "Frosted translucent glass container (--rdx-bg-glass + blur 12px) softly refracting Iris/Indigo glow.",
    },
  },
  {
    id: "cmp-badge-soft",
    component: "Badge (soft alpha)",
    material: "soft",
    stepsUsed: "iris-a3 / iris-11",
    accent: "Iris",
    contrast: "6.29:1 / 7.95:1",
    shortcut: "⌘ 3",
    notes: {
      zh: "半透明 alpha 柔和底色与 Iris 11 字色匹配，在亮暗两套画布合成后依然维持 AA+/AAA 清晰度。",
      en: "Alpha-composited soft wash paired with Iris 11 ink retaining AA+/AAA contrast across both polarities.",
    },
  },
  {
    id: "cmp-indigo-pill",
    component: "Accent Tag (Indigo)",
    material: "surface",
    stepsUsed: "indigo-9 / indigo-11",
    accent: "Indigo",
    contrast: "6.32:1 / 7.33:1",
    shortcut: "⌘ 4",
    notes: {
      zh: "辅助靛蓝（#3E63DD）用于区分技术域与二级工作流，与冷调 Slate 中性梯天然协和。",
      en: "Companion Indigo (#3E63DD) distinguishes secondary technical metadata in harmony with cool Slate.",
    },
  },
  {
    id: "cmp-kbd-seg",
    component: "SegmentedControl",
    material: "soft",
    stepsUsed: "slate-3 / slate-12",
    accent: "Slate",
    contrast: "14.41:1 / 13.70:1",
    shortcut: "⌘ 5",
    notes: {
      zh: "紧凑型键盘分段控制器，激活项以 classic 卡片浮起并附带明确焦点光晕。",
      en: "Compact keyboard segmented selector elevating active option with classic surface shadow.",
    },
  },
];

function accentTone(accent: ComponentScaleRow["accent"]): RadixTone {
  if (accent === "Iris") return "iris";
  if (accent === "Indigo") return "indigo";
  return "neutral";
}

export default function RadixWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [scaleFamily, setScaleFamily] = React.useState<"iris" | "slate">("iris");
  const [step, setStep] = React.useState<number>(9);
  const [query, setQuery] = React.useState("");
  const [materialFilter, setMaterialFilter] = React.useState<"all" | VariantTier>("all");
  const [selectedRowId, setSelectedRowId] = React.useState<string>("cmp-card-surface");

  const filteredRows = INITIAL_ROWS.filter((row) => {
    const matchMat = materialFilter === "all" || row.material === materialFilter;
    const matchQ =
      !query.trim() ||
      row.component.toLowerCase().includes(query.toLowerCase()) ||
      row.stepsUsed.toLowerCase().includes(query.toLowerCase()) ||
      row.notes.zh.includes(query) ||
      row.notes.en.toLowerCase().includes(query.toLowerCase());
    return matchMat && matchQ;
  });

  const selectedRow = INITIAL_ROWS.find((r) => r.id === selectedRowId) ?? INITIAL_ROWS[0];
  const currentStepInfo = RADIX_STEP_ROLES[step - 1];

  const resetFilters = () => {
    setQuery("");
    setMaterialFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Bar */}
      <header
        style={{ borderColor: "var(--rdx-border)" }}
        className="rdx-glass border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <ScaleFrameMark className="h-6 w-6" />
            <span className="truncate text-sm font-bold">
              {isZh ? "12 阶色标与键盘指令工作台" : "12-Step Scale & Keyboard Workbench"}
            </span>
            <RadixBadge tone="iris" variant="soft">
              Step {String(step).padStart(2, "0")}/12
            </RadixBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <RadixButton
              size="xs"
              variant="surface"
              aria-label={isZh ? "上一色阶" : "Previous step"}
              onClick={() => setStep((s) => (s <= 1 ? 12 : s - 1))}
            >
              <ChevronLeft size={13} />
              <span>{isZh ? "上一阶" : "Prev"}</span>
            </RadixButton>
            <RadixButton
              size="xs"
              variant="surface"
              aria-label={isZh ? "下一色阶" : "Next step"}
              onClick={() => setStep((s) => (s >= 12 ? 1 : s + 1))}
            >
              <span>{isZh ? "下一阶" : "Next"}</span>
              <ChevronRight size={13} />
            </RadixButton>
            <RadixSegmented
              ariaLabel="Scale family"
              value={scaleFamily}
              onChange={setScaleFamily}
              options={[
                { value: "iris", label: "Iris" },
                { value: "slate", label: "Slate" },
              ]}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Interactive 12-Step Optical Strip */}
        <RadixCard variant="surface" className="space-y-3 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Sparkles size={14} style={{ color: "var(--rdx-primary-ink)" }} />
              <span>
                {isZh
                  ? `当前探针：--rdx-${scaleFamily}-${step}（${currentStepInfo.roleZh}）`
                  : `Active Probe: --rdx-${scaleFamily}-${step} (${currentStepInfo.roleEn})`}
              </span>
            </div>
            <RadixBadge tone="indigo" variant="soft">
              {currentStepInfo.group}
            </RadixBadge>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 lg:grid-cols-12">
            {RADIX_STEP_ROLES.map((item) => {
              const active = item.step === step;
              const varName = `--rdx-${scaleFamily}-${item.step}`;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setStep(item.step)}
                  style={{
                    borderColor: active ? "var(--rdx-border-focus)" : "var(--rdx-border)",
                    borderRadius: "var(--rdx-radius-3)",
                    boxShadow: active ? "var(--rdx-shadow-focus)" : "none",
                    backgroundColor: "var(--rdx-bg-surface)",
                  }}
                  className="rdx-ctrl rdx-focus cursor-pointer overflow-hidden border text-left"
                >
                  <div
                    style={{ backgroundColor: `var(${varName})` }}
                    className="h-8 w-full border-b border-[var(--rdx-border)]"
                  />
                  <div className="flex items-center justify-between px-1.5 py-1 font-mono text-[10px]">
                    <span className="rdx-tabular font-bold">
                      {String(item.step).padStart(2, "0")}
                    </span>
                    <span style={{ color: "var(--rdx-ink-muted)" }} className="text-[9px]">
                      {item.group.slice(0, 3)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </RadixCard>

        {/* Search + Material Split Pane */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Filterable Component Matrix */}
          <RadixCard variant="surface" className="overflow-hidden lg:col-span-8">
            <div
              style={{ borderColor: "var(--rdx-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b p-4"
            >
              <div className="relative min-w-0 flex-1 sm:max-w-xs">
                <Search
                  size={13}
                  style={{ color: "var(--rdx-ink-muted)" }}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "筛选组件、阶梯或备注..." : "Filter components or steps..."}
                  aria-label={isZh ? "筛选组件" : "Filter components"}
                  style={{
                    backgroundColor: "var(--rdx-bg-surface)",
                    color: "var(--rdx-ink)",
                    borderColor: "var(--rdx-border-strong)",
                    borderRadius: "var(--rdx-radius-3)",
                  }}
                  className="rdx-ctrl rdx-focus w-full border py-1.5 pr-3 pl-8 text-xs"
                />
              </div>
              <RadixSegmented
                ariaLabel="Filter by material variant"
                value={materialFilter}
                onChange={setMaterialFilter}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "classic", label: "classic" },
                  { value: "surface", label: "surface" },
                  { value: "soft", label: "soft" },
                ]}
              />
            </div>

            {filteredRows.length === 0 ? (
              <div className="space-y-3 p-8 text-center">
                <p style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs font-medium">
                  {isZh
                    ? "没有匹配的组件材质记录。"
                    : "No component material rows match your query."}
                </p>
                <RadixButton variant="soft" size="sm" onClick={resetFilters}>
                  <RotateCcw size={13} />
                  <span>{isZh ? "重置筛选条件" : "Reset Filters"}</span>
                </RadixButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--rdx-bg-subtle)",
                        borderColor: "var(--rdx-border)",
                        color: "var(--rdx-ink-muted)",
                      }}
                      className="border-b font-semibold"
                    >
                      <th className="px-4 py-2.5">{isZh ? "组件" : "Component"}</th>
                      <th className="px-4 py-2.5">{isZh ? "材质" : "Material"}</th>
                      <th className="px-4 py-2.5">{isZh ? "绑定阶梯" : "Scale Steps"}</th>
                      <th className="px-4 py-2.5">{isZh ? "明/暗对比度" : "L / D Ratio"}</th>
                      <th className="px-4 py-2.5 text-right">{isZh ? "快捷键" : "Key"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRows.map((row) => {
                      const active = row.id === selectedRow.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedRowId(row.id)}
                          style={{
                            borderColor: "var(--rdx-border)",
                            backgroundColor: active ? "var(--rdx-primary-soft)" : "transparent",
                          }}
                          className="rdx-ctrl cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-4 py-3 font-semibold">{row.component}</td>
                          <td className="px-4 py-3">
                            <RadixBadge tone={accentTone(row.accent)} variant="surface">
                              {row.material}
                            </RadixBadge>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--rdx-font-mono)",
                              color: "var(--rdx-ink-secondary)",
                            }}
                            className="px-4 py-3"
                          >
                            {row.stepsUsed}
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--rdx-font-mono)",
                              color: "var(--rdx-success-ink)",
                            }}
                            className="rdx-tabular px-4 py-3 font-semibold"
                          >
                            {row.contrast}
                          </td>
                          <td className="px-4 py-3 text-right">
                            <RadixKbd>{row.shortcut}</RadixKbd>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </RadixCard>

          {/* Right: Translucent Glass Property Inspector */}
          <RadixCard variant="surface" className="space-y-4 p-5 lg:col-span-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <Command size={14} style={{ color: "var(--rdx-primary-ink)" }} />
                  <h2 className="truncate text-sm font-bold">{selectedRow.component}</h2>
                </div>
                <p
                  style={{ color: "var(--rdx-ink-muted)", fontFamily: "var(--rdx-font-mono)" }}
                  className="mt-0.5 text-[11px]"
                >
                  {selectedRow.stepsUsed}
                </p>
              </div>
              <RadixKbd>{selectedRow.shortcut}</RadixKbd>
            </div>

            <p style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs leading-relaxed">
              {isZh ? selectedRow.notes.zh : selectedRow.notes.en}
            </p>

            <RadixAlert tone="iris" title={isZh ? "光学对比度验证" : "Optical Contrast Audit"}>
              <span className="rdx-tabular font-mono font-semibold">{selectedRow.contrast}</span>
              {" — "}
              {isZh
                ? "在 Light (#FCFCFD) 与 Dark (#111113) 双极下均通过 WCAG 2.1 AA。"
                : "Verified WCAG 2.1 AA across Light (#FCFCFD) and Dark (#111113)."}
            </RadixAlert>

            <div className="flex flex-wrap gap-2">
              <RadixButton variant="classic" size="sm" onClick={() => setStep(9)}>
                <span>{isZh ? "跳转至 Step 9" : "Jump to Step 9"}</span>
              </RadixButton>
              <RadixButton variant="soft" size="sm" onClick={() => setStep(11)}>
                <span>{isZh ? "检查 Step 11 文本" : "Inspect Step 11"}</span>
              </RadixButton>
            </div>
          </RadixCard>
        </div>
      </main>
    </div>
  );
}
