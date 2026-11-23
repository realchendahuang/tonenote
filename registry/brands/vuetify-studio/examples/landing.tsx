import { ArrowRight, Bell, Layers, LayoutDashboard, Sparkles } from "lucide-react";
import * as React from "react";
import {
  VeloDeckMark,
  VuetifyButton,
  VuetifyCard,
  VuetifyChip,
  VuetifySnackbar,
  VuetifyTabs,
  type VuetifyButtonVariant,
  type VuetifyElevation,
} from "../primitives";

type BlueprintPreset = "cobalt-app" | "md2-classic" | "compact-ops";

export default function VuetifyLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [blueprint, setBlueprint] = React.useState<BlueprintPreset>("cobalt-app");
  const [elevation, setElevation] = React.useState<VuetifyElevation>(4);
  const [btnVariant, setBtnVariant] = React.useState<VuetifyButtonVariant>("elevated");
  const [snackMsg, setSnackMsg] = React.useState<string | null>(null);

  const presetSpecs: Record<
    BlueprintPreset,
    { radius: string; elevation: string; density: string; summary: string }
  > = {
    "cobalt-app": {
      radius: "4px / 8px",
      elevation: "elevation-2 / 4",
      density: "default",
      summary: isZh
        ? "标准 VeloDeck 蓝图：钴蓝 AppBar、可折叠 NavigationDrawer 与四级结构化阴影。"
        : "Flagship Cobalt Blueprint: structured elevation-2/4 cards, collapsible drawer, and crisp 4px/8px corners.",
    },
    "md2-classic": {
      radius: "4px",
      elevation: "elevation-4 / 8",
      density: "comfortable",
      summary: isZh
        ? "经典高海拔纸面层次：更鲜明的卡片投影与大写按钮视觉权重。"
        : "Classic elevated sheet hierarchy with crisp multi-layer shadows and structured AppBar depth.",
    },
    "compact-ops": {
      radius: "4px",
      elevation: "elevation-1",
      density: "compact",
      summary: isZh
        ? "高密度运维控制台蓝图：精简外边距配高对比 DataIterator 与即时 Snackbar 反馈。"
        : "High-density operational console tuned for compact DataIterators and instant Snackbar undo cues.",
    },
  };

  const activeSpec = presetSpecs[blueprint];

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Blueprint Cobalt AppBar */}
      <header
        style={{
          backgroundColor: "var(--vtf-primary)",
          color: "var(--vtf-ink-on-primary)",
          boxShadow: "var(--vtf-elevation-4)",
        }}
        className="px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <VeloDeckMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="truncate text-sm font-bold tracking-[0.01em]">VeloDeck Studio</div>
              <div className="truncate font-mono text-[10.5px]">
                VUETIFY 3 BLUEPRINT · MIT FRAMEWORK
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VuetifyButton
              variant="secondary"
              size="xs"
              onClick={() =>
                setSnackMsg(
                  isZh
                    ? `已载入 Blueprint：${blueprint}（${activeSpec.elevation}）`
                    : `Loaded Blueprint "${blueprint}" (${activeSpec.elevation})`
                )
              }
            >
              <Bell size={12} />
              <span>{isZh ? "测试 Snackbar" : "Test Snackbar"}</span>
            </VuetifyButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Hero Thesis */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <VuetifyChip tone="primary">
                <Sparkles size={11} />
                <span>BLUEPRINT COBALT</span>
              </VuetifyChip>
              <VuetifyChip tone="secondary">TEAL SECONDARY</VuetifyChip>
            </div>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.02em] sm:text-3xl">
              {isZh
                ? "为全栈 Vue 3 应用而生的蓝图架构系统"
                : "Structured Blueprint Architecture for Vue 3 Applications"}
            </h1>
            <p
              style={{ color: "var(--vtf-ink-secondary)" }}
              className="text-[13.5px] leading-[1.65]"
            >
              {isZh
                ? "拒绝粉紫柔和的消费级圆润风：以明锐蓝图钴蓝（#1867C0）、松石青副色（#00796B）、四级结构化阴影海拔以及 NavigationDrawer + AppBar + DataIterator 完整应用壳层构筑工程秩序。"
                : "Built for real application shells rather than pastel marketing fluff: crisp Blueprint Cobalt (#1867C0), Teal secondary (#00796B), structured elevation shadows, and NavigationDrawer + AppBar + DataIterator ergonomics."}
            </p>

            {/* Blueprint Preset Selector */}
            <VuetifyCard
              elevation={2}
              title={isZh ? "Blueprint 蓝图预设切换" : "Blueprint Preset Selector"}
              action={
                <VuetifyTabs
                  ariaLabel={isZh ? "蓝图预设" : "Blueprint preset"}
                  value={blueprint}
                  onChange={setBlueprint}
                  options={[
                    { value: "cobalt-app", label: "Cobalt" },
                    { value: "md2-classic", label: "MD2" },
                    { value: "compact-ops", label: "Compact" },
                  ]}
                />
              }
            >
              <div className="space-y-3 p-4">
                <p
                  style={{ color: "var(--vtf-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {activeSpec.summary}
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: isZh ? "圆角" : "RADIUS", v: activeSpec.radius },
                    { k: isZh ? "海拔" : "ELEVATION", v: activeSpec.elevation },
                    { k: isZh ? "密度" : "DENSITY", v: activeSpec.density },
                  ].map((item) => (
                    <div
                      key={item.k}
                      style={{
                        backgroundColor: "var(--vtf-bg-subtle)",
                        borderColor: "var(--vtf-border)",
                        borderRadius: "var(--vtf-radius-sm)",
                      }}
                      className="border p-2.5"
                    >
                      <div
                        style={{
                          color: "var(--vtf-ink-muted)",
                          fontFamily: "var(--vtf-font-mono)",
                        }}
                        className="text-[10px] font-semibold"
                      >
                        {item.k}
                      </div>
                      <div
                        style={{ color: "var(--vtf-ink)", fontFamily: "var(--vtf-font-mono)" }}
                        className="mt-0.5 text-xs font-bold"
                      >
                        {item.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </VuetifyCard>
          </div>

          {/* Right Interactive Elevation & Button Variant Playground */}
          <div className="min-w-0 lg:col-span-6">
            <VuetifyCard
              elevation={elevation}
              title={
                isZh ? "交互式海拔阴影与变体检验台" : "Interactive Elevation & Variant Inspector"
              }
              subtitle={
                isZh
                  ? "实时调整当前卡片的 elevation 层级与按钮变体"
                  : "Adjust live card elevation depth and inspect button variants"
              }
              action={
                <VuetifyChip tone="primary">
                  <Layers size={11} />
                  <span>EL-{elevation}</span>
                </VuetifyChip>
              }
            >
              <div className="space-y-4 p-4">
                <div className="space-y-1.5">
                  <div
                    style={{ color: "var(--vtf-ink-muted)", fontFamily: "var(--vtf-font-mono)" }}
                    className="text-[11px] font-semibold uppercase"
                  >
                    {isZh ? "切换卡片海拔阴影" : "SELECT CARD ELEVATION"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {([0, 1, 2, 4, 8] as const).map((el) => (
                      <VuetifyButton
                        key={el}
                        variant={elevation === el ? "elevated" : "outlined"}
                        size="xs"
                        onClick={() => setElevation(el)}
                      >
                        elevation-{el}
                      </VuetifyButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div
                    style={{ color: "var(--vtf-ink-muted)", fontFamily: "var(--vtf-font-mono)" }}
                    className="text-[11px] font-semibold uppercase"
                  >
                    {isZh ? "预览主操作按钮变体" : "PREVIEW BUTTON VARIANT"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["elevated", "flat", "tonal", "outlined", "secondary"] as const).map((v) => (
                      <VuetifyButton
                        key={v}
                        variant={btnVariant === v ? "tonal" : "outlined"}
                        size="xs"
                        onClick={() => setBtnVariant(v)}
                      >
                        {v}
                      </VuetifyButton>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--vtf-bg-subtle)",
                    borderColor: "var(--vtf-border)",
                    borderRadius: "var(--vtf-radius-md)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 border p-4"
                >
                  <div className="flex items-center gap-2">
                    <LayoutDashboard size={16} style={{ color: "var(--vtf-primary-ink)" }} />
                    <span className="text-xs font-semibold">
                      {isZh
                        ? `当前组合：${btnVariant} + EL-${elevation}`
                        : `Active: ${btnVariant} + EL-${elevation}`}
                    </span>
                  </div>
                  <VuetifyButton
                    variant={btnVariant}
                    size="sm"
                    onClick={() =>
                      setSnackMsg(
                        isZh
                          ? `已执行 ${btnVariant} 变体操作（elevation-${elevation}）`
                          : `Committed ${btnVariant} action at elevation-${elevation}`
                      )
                    }
                  >
                    <span>{isZh ? "执行蓝图动作" : "Run Blueprint"}</span>
                    <ArrowRight size={13} />
                  </VuetifyButton>
                </div>
              </div>
            </VuetifyCard>
          </div>
        </div>

        {/* Inverted Snackbar Output */}
        <div className="flex justify-end">
          <VuetifySnackbar
            open={Boolean(snackMsg)}
            message={snackMsg ?? ""}
            actionLabel={isZh ? "撤销" : "UNDO"}
            onAction={() => {
              setElevation(2);
              setSnackMsg(
                isZh ? "已撤销操作并重置至 elevation-2" : "Action undone; reset to elevation-2"
              );
            }}
            onClose={() => setSnackMsg(null)}
          />
        </div>
      </main>
    </div>
  );
}
