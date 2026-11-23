import * as React from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Database,
  Layers,
  Palette,
  ShieldCheck,
  Table2,
  Users,
} from "lucide-react";
import {
  getSemiSkinClass,
  OrbitMark,
  SEMI_SKINS,
  SemiButton,
  SemiCard,
  SemiIcon,
  type SemiSkinId,
  SemiSkinSwitcher,
  SemiTag,
} from "../primitives";

export default function SemiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [skin, setSkin] = React.useState<SemiSkinId>("default");
  const activeSkin = SEMI_SKINS.find((s) => s.id === skin) ?? SEMI_SKINS[0];

  const metrics = [
    {
      label: { zh: "活跃企业租户", en: "Active Tenants" },
      value: "1,428",
      delta: "+14.2%",
      tone: "success" as const,
    },
    {
      label: { zh: "日均审批工作流", en: "Daily Approvals" },
      value: "48,920",
      delta: "99.94% SLA",
      tone: "primary" as const,
    },
    {
      label: { zh: "在线令牌主题", en: "Live DSM Skins" },
      value: "36",
      delta: "0ms swap",
      tone: "purple" as const,
    },
    {
      label: { zh: "待复核变更单", en: "Pending Reviews" },
      value: "12",
      delta: isZh ? "平均 6 分钟" : "6m avg",
      tone: "warning" as const,
    },
  ];

  const pillars = [
    {
      icon: Layers,
      title: { zh: "四级半透明中性填充体系", en: "4-Step Translucent Fill Ladder" },
      desc: {
        zh: "基于 rgba(46, 50, 56, 0.05..0.13) 自动适配浅色与深色画布，避免中台页面陷入厚重灰框堆砌。",
        en: "Stepped alpha fills (0.05..0.13) layer controls over light or dark surfaces without heavy border noise.",
      },
    },
    {
      icon: Table2,
      title: { zh: "高密度批量数据表与抽屉", en: "Bulk-Select Tables & Drawers" },
      desc: {
        zh: "支持跨页勾选、多标签组合筛选与右侧滑入审批抽屉，单屏高效处理数百条中台记录。",
        en: "Combine multi-tag filtering, batch actions, and slide-over workflow drawers in a compact 3px–6px grid.",
      },
    },
    {
      icon: Palette,
      title: { zh: "DSM 实时多皮肤令牌切换", en: "Live Multi-Skin DSM Tokens" },
      desc: {
        zh: "通过语义 CSS 变量即时切换 Default、Feishu Teal 与 Studio Indigo，一套组件服务多条业务线。",
        en: "Swap Default Royal Blue, Feishu Teal, or Studio Indigo instantaneously across every surface via tokens.",
      },
    },
  ];

  const sampleRows = [
    { id: "REQ-4082", tenant: "APAC-Finance", env: "Prod", status: "Ready", tone: "success" as const },
    { id: "REQ-4079", tenant: "Core-IAM", env: "Prod", status: "Review", tone: "primary" as const },
    { id: "REQ-4074", tenant: "DSM-Catalog", env: "Stage", status: "Pending", tone: "warning" as const },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className={`${getSemiSkinClass(skin)} min-h-full w-full overflow-x-hidden`}
    >
      {/* Top Enterprise Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--smi-bg-surface)",
          borderColor: "var(--smi-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OrbitMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold tracking-[-0.01em] text-[var(--smi-ink)]">
                {isZh ? "星环企业中台" : "OrbitAdmin Console"}
              </div>
              <div className="text-[11px] text-[var(--smi-ink-muted)]">
                {isZh ? "多租户运营与审批基座" : "Multi-Tenant Operations Platform"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SemiSkinSwitcher skin={skin} onChange={setSkin} locale={locale} />
            <SemiButton variant="primary" size="sm">
              <span>{isZh ? "进入工作台" : "Open Console"}</span>
              <SemiIcon icon={ArrowRight} size="xs" />
            </SemiButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Hero Split Section */}
        <section className="grid items-stretch gap-5 lg:grid-cols-12">
          <SemiCard className="flex min-w-0 flex-col justify-between gap-5 p-6 lg:col-span-7">
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <SemiTag tone="primary" dot>
                  {isZh ? `当前皮肤 · ${activeSkin.label.zh}` : `Active Skin · ${activeSkin.label.en}`}
                </SemiTag>
                <SemiTag tone="neutral">v4.2 Enterprise DSM</SemiTag>
              </div>
              <h1 className="text-2xl leading-[1.2] font-bold tracking-[-0.025em] text-[var(--smi-ink)] sm:text-3xl">
                {isZh
                  ? "清晰克制的企业级中台设计体系，为复杂业务流保持零噪音秩序"
                  : "Calm enterprise clarity built for dense data tables and multi-skin scale"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--smi-ink-secondary)]">
                {isZh
                  ? "星环企业中台融合冷中性画布、四级半透明中性填充阶梯与 3px–6px 利落控件几何，让审批流、租户权限与设计令牌管理在亮暗模式下始终保持一致的扫描效率。"
                  : "OrbitAdmin pairs cool neutral canvases, a 4-step translucent fill ladder, and crisp 3px–6px controls so multi-tenant tables, approvals, and DSM themes stay effortless to scan."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <SemiButton variant="primary" size="lg">
                <SemiIcon icon={ShieldCheck} size="sm" />
                <span>{isZh ? "创建审批工作流" : "Launch Approval Flow"}</span>
              </SemiButton>
              <SemiButton variant="secondary" size="lg">
                <SemiIcon icon={Database} size="sm" />
                <span>{isZh ? "浏览令牌规范" : "Inspect Token Map"}</span>
              </SemiButton>
              <SemiButton variant="tertiary" size="lg">
                <SemiIcon icon={Users} size="sm" />
                <span>{isZh ? "租户 RBAC 指南" : "RBAC Guide"}</span>
              </SemiButton>
            </div>
          </SemiCard>

          {/* Live Right-Side Console Snapshot Card */}
          <SemiCard elevated className="flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-ink)]">
                <SemiIcon icon={Building2} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "实时发布队列预览" : "Live Release Queue"}</span>
              </div>
              <span
                style={{ fontFamily: "var(--smi-font-mono)" }}
                className="text-[11px] font-semibold text-[var(--smi-primary)]"
              >
                {activeSkin.lightHex}
              </span>
            </div>

            <div
              style={{
                borderColor: "var(--smi-border)",
                borderRadius: "var(--smi-radius-sm)",
              }}
              className="overflow-hidden border"
            >
              <div
                style={{ backgroundColor: "var(--smi-fill-0)" }}
                className="grid grid-cols-12 px-3 py-2 text-[11px] font-semibold text-[var(--smi-ink-muted)]"
              >
                <span className="col-span-4">{isZh ? "单号" : "ID"}</span>
                <span className="col-span-5">{isZh ? "租户模块" : "Tenant"}</span>
                <span className="col-span-3 text-right">{isZh ? "状态" : "State"}</span>
              </div>
              <div className="divide-y divide-[var(--smi-border)]">
                {sampleRows.map((row) => (
                  <div
                    key={row.id}
                    className="smi-ctrl grid grid-cols-12 items-center px-3 py-2.5 text-xs hover:bg-[var(--smi-fill-0)]"
                  >
                    <span
                      style={{ fontFamily: "var(--smi-font-mono)" }}
                      className="col-span-4 truncate font-semibold text-[var(--smi-ink)]"
                    >
                      {row.id}
                    </span>
                    <span className="col-span-5 truncate text-[var(--smi-ink-secondary)]">
                      {row.tenant}
                    </span>
                    <div className="col-span-3 flex justify-end">
                      <SemiTag tone={row.tone}>{row.status}</SemiTag>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--smi-primary-soft)",
                borderRadius: "var(--smi-radius-sm)",
              }}
              className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
            >
              <span className="inline-flex min-w-0 items-center gap-1.5 font-semibold text-[var(--smi-primary)]">
                <SemiIcon icon={CheckCircle2} size="xs" />
                <span className="truncate">{activeSkin.desc[locale]}</span>
              </span>
              <span
                style={{ fontFamily: "var(--smi-font-mono)" }}
                className="shrink-0 text-[10px] font-semibold text-[var(--smi-ink-muted)]"
              >
                4px
              </span>
            </div>
          </SemiCard>
        </section>

        {/* KPI Metric Strip */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <SemiCard key={m.label.en} className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--smi-ink-muted)]">
                  {m.label[locale]}
                </span>
                <SemiTag tone={m.tone}>{m.delta}</SemiTag>
              </div>
              <div className="smi-tabular text-2xl font-bold tracking-[-0.02em] text-[var(--smi-ink)]">
                {m.value}
              </div>
            </SemiCard>
          ))}
        </section>

        {/* 3 Architectural Pillars */}
        <section className="grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <SemiCard key={p.title.en} className="space-y-2.5 p-5">
              <div
                style={{
                  backgroundColor: "var(--smi-primary-soft)",
                  color: "var(--smi-primary)",
                  borderRadius: "var(--smi-radius-sm)",
                }}
                className="inline-flex h-8 w-8 items-center justify-center"
              >
                <SemiIcon icon={p.icon} size="sm" />
              </div>
              <h2 className="text-sm font-bold text-[var(--smi-ink)]">{p.title[locale]}</h2>
              <p className="text-xs leading-relaxed text-[var(--smi-ink-secondary)]">
                {p.desc[locale]}
              </p>
            </SemiCard>
          ))}
        </section>
      </main>
    </div>
  );
}
