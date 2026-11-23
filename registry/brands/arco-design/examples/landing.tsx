import { ArrowUpRight, BarChart3, CheckCircle2, Globe, Layers, Rocket, Users } from "lucide-react";
import * as React from "react";
import { ArcoButton, ArcoCard, ArcoTag, PrismArcMark } from "../primitives";

type DensityMode = "mini" | "small" | "default";

export default function ArcoLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [density, setDensity] = React.useState<DensityMode>("small");
  const [regionTab, setRegionTab] = React.useState<"all" | "apac" | "eu">("all");

  const padMap: Record<DensityMode, string> = {
    mini: "p-3",
    small: "p-4",
    default: "p-5",
  };

  const kpis = [
    {
      label: { zh: "日活跃创作者机构", en: "Active Creator Orgs" },
      value: "18,420",
      delta: "+12.8%",
      tone: "success" as const,
      fillPct: 84,
    },
    {
      label: { zh: "今日多端分发任务", en: "Daily Distribution Jobs" },
      value: "249,610",
      delta: "99.97% SLA",
      tone: "primary" as const,
      fillPct: 92,
    },
    {
      label: { zh: "设计令牌同步延迟", en: "Token Sync P95" },
      value: "42 ms",
      delta: "-9 ms",
      tone: "purple" as const,
      fillPct: 68,
    },
    {
      label: { zh: "待人工复核素材包", en: "Pending Asset Reviews" },
      value: "19",
      delta: isZh ? "平均 4 分钟" : "4m avg",
      tone: "warning" as const,
      fillPct: 36,
    },
  ];

  const pipelines = [
    {
      id: "PL-208",
      region: "apac" as const,
      name: { zh: "华东短视频模板集群", en: "East APAC Video Template Cluster" },
      owner: "Studio Core",
      qps: "14,200/s",
      status: { zh: "健康运行", en: "Healthy" },
      tone: "success" as const,
    },
    {
      id: "PL-214",
      region: "eu" as const,
      name: { zh: "欧洲多语言字幕流水线", en: "EU Multilingual Caption Pipeline" },
      owner: "Media Ops",
      qps: "6,840/s",
      status: { zh: "灰度中", en: "Canary" },
      tone: "primary" as const,
    },
    {
      id: "PL-219",
      region: "apac" as const,
      name: { zh: "创作者结算对账引擎", en: "Creator Settlement Ledger" },
      owner: "FinOps",
      qps: "3,190/s",
      status: { zh: "限流关注", en: "Watch" },
      tone: "warning" as const,
    },
  ];

  const visiblePipelines =
    regionTab === "all" ? pipelines : pipelines.filter((p) => p.region === regionTab);

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Enterprise Header */}
      <header
        style={{
          backgroundColor: "var(--arc-bg-surface)",
          borderColor: "var(--arc-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PrismArcMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold text-[var(--arc-ink)]">
                {isZh ? "棱镜云创作中台 · PrismCloud" : "PrismCloud Studio Ops"}
              </div>
              <div className="text-[11px] text-[var(--arc-ink-muted)]">
                {isZh ? "企业级内容分发与令牌运营基座" : "Enterprise Creator & Design Ops Platform"}
              </div>
            </div>
          </div>

          {/* Live 3-Tier Density Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--arc-ink-muted)]">
              {isZh ? "版面密度：" : "Density:"}
            </span>
            <div
              style={{
                backgroundColor: "var(--arc-fill-2)",
                borderRadius: "var(--arc-radius-xs)",
              }}
              className="inline-flex p-0.5"
            >
              {(["mini", "small", "default"] as DensityMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setDensity(mode)}
                  style={{
                    backgroundColor: density === mode ? "var(--arc-bg-surface)" : "transparent",
                    color: density === mode ? "var(--arc-primary-ink)" : "var(--arc-ink-secondary)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 text-xs font-medium capitalize"
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Enterprise Hero Banner Card */}
        <ArcoCard className={padMap[density]}>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <ArcoTag tone="primary">Arco Design System · v2</ArcoTag>
                <ArcoTag tone="neutral">
                  {isZh ? `当前密度：${density}` : `Density: ${density}`}
                </ArcoTag>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.02em] text-[var(--arc-ink)] sm:text-2xl">
                {isZh
                  ? "以 2px 几何秩序驾驭跨区域创作者中台运营"
                  : "Precision 2px Geometry for Global Creator Operations"}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--arc-ink-secondary)] sm:text-sm">
                {isZh
                  ? "统一高锐度 #165DFF 几何蓝、四级冷灰填充阶梯与中英等宽表格度量，让多区域分发流水线、资产审批与令牌发布同屏清晰呈现。"
                  : "Unify geometric #165DFF Arco Blue, a 4-step neutral gray ladder, and bilingual tabular metrics across regional pipelines and token rollouts."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <ArcoButton variant="primary" size="md" onClick={() => setRegionTab("all")}>
                <Rocket size={14} />
                <span>{isZh ? "新建分发工单" : "New Release"}</span>
              </ArcoButton>
              <ArcoButton
                variant="secondary"
                size="md"
                onClick={() => setDensity(density === "mini" ? "default" : "mini")}
              >
                <Layers size={14} />
                <span>{isZh ? "切换紧凑视图" : "Toggle Compact"}</span>
              </ArcoButton>
            </div>
          </div>
        </ArcoCard>

        {/* 4-Column KPI Grid */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <ArcoCard key={kpi.value} className={padMap[density]}>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-[var(--arc-ink-muted)]">
                  {kpi.label[locale]}
                </span>
                <ArcoTag tone={kpi.tone}>{kpi.delta}</ArcoTag>
              </div>
              <div
                style={{ fontFamily: "var(--arc-font-mono)" }}
                className="arc-tabular mt-2 text-2xl font-bold text-[var(--arc-ink)]"
              >
                {kpi.value}
              </div>
              <div
                style={{
                  backgroundColor: "var(--arc-fill-2)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="mt-3 h-1.5 w-full overflow-hidden"
              >
                <div
                  style={{
                    backgroundColor: "var(--arc-primary)",
                    width: `${kpi.fillPct}%`,
                  }}
                  className="h-full"
                />
              </div>
            </ArcoCard>
          ))}
        </section>

        {/* Regional Pipeline Status & Module Cards */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ArcoCard className={`${padMap[density]} lg:col-span-8`}>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--arc-border)] pb-3">
              <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
                <BarChart3 size={15} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "多区域分发流水线实时状态" : "Regional Pipeline Telemetry"}</span>
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部区域", en: "All" },
                    { id: "apac", zh: "亚太 APAC", en: "APAC" },
                    { id: "eu", zh: "欧洲 EU", en: "Europe" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRegionTab(tab.id)}
                    style={{
                      backgroundColor:
                        regionTab === tab.id ? "var(--arc-primary-soft)" : "var(--arc-fill-2)",
                      color:
                        regionTab === tab.id
                          ? "var(--arc-primary-ink-soft)"
                          : "var(--arc-ink-secondary)",
                      borderRadius: "var(--arc-radius-xs)",
                    }}
                    className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 divide-y divide-[var(--arc-border)]">
              {visiblePipelines.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-xs sm:text-sm"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--arc-font-mono)" }}
                        className="arc-tabular text-xs font-semibold text-[var(--arc-primary-ink)]"
                      >
                        {item.id}
                      </span>
                      <span className="truncate font-semibold text-[var(--arc-ink)]">
                        {item.name[locale]}
                      </span>
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--arc-ink-muted)]">
                      {item.owner} · QPS{" "}
                      <span style={{ fontFamily: "var(--arc-font-mono)" }} className="arc-tabular">
                        {item.qps}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <ArcoTag tone={item.tone}>{item.status[locale]}</ArcoTag>
                    <ArrowUpRight size={14} style={{ color: "var(--arc-ink-muted)" }} />
                  </div>
                </div>
              ))}
            </div>
          </ArcoCard>

          <ArcoCard
            className={`${padMap[density]} flex flex-col justify-between space-y-4 lg:col-span-4`}
          >
            <div className="space-y-3">
              <h2 className="inline-flex items-center gap-2 text-sm font-semibold">
                <Globe size={15} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "平台规范就绪度" : "System Readiness"}</span>
              </h2>
              {[
                {
                  zh: "全量 CSS 变量支持亮/暗双极瞬切",
                  en: "Full CSS variable parity across Light & Dark",
                },
                {
                  zh: "CJK 与 Latin 表格基线对齐",
                  en: "Bilingual CJK/Latin baseline & tabular alignment",
                },
                {
                  zh: "390px 移动视口零横向溢出",
                  en: "Zero horizontal overflow at 390px viewports",
                },
              ].map((line) => (
                <div
                  key={line.en}
                  className="flex items-start gap-2 text-xs text-[var(--arc-ink-secondary)]"
                >
                  <CheckCircle2
                    size={14}
                    style={{ color: "var(--arc-success-ink)" }}
                    className="mt-0.5 shrink-0"
                  />
                  <span>{isZh ? line.zh : line.en}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--arc-fill-1)",
                borderColor: "var(--arc-border)",
                borderRadius: "var(--arc-radius-xs)",
              }}
              className="flex items-center justify-between border p-3 text-xs"
            >
              <span className="inline-flex items-center gap-1.5 font-medium text-[var(--arc-ink)]">
                <Users size={14} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "值班运维 6 人在线" : "6 Ops Engineers Online"}</span>
              </span>
              <ArcoTag tone="success">99.97%</ArcoTag>
            </div>
          </ArcoCard>
        </div>
      </main>
    </div>
  );
}
