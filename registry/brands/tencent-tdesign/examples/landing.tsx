import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Monitor,
  Smartphone,
  TabletSmartphone,
} from "lucide-react";
import * as React from "react";
import { HarborGridMark, TdsButton, TdsCard, TdsTag } from "../primitives";

type TerminalKind = "web" | "h5" | "mini";

export default function TdsLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [terminal, setTerminal] = React.useState<TerminalKind>("web");

  const terminalMeta: Record<
    TerminalKind,
    {
      label: { zh: string; en: string };
      radius: string;
      touchTarget: string;
      summary: { zh: string; en: string };
      adoption: string;
    }
  > = {
    web: {
      label: { zh: "Web 桌面控制台", en: "Web Console" },
      radius: "3px / 6px",
      touchTarget: "32px",
      summary: {
        zh: "高信息密度 B2B 中台，8px 间距模数承托多栏表单与灰度发布表。",
        en: "High-clarity B2B console anchored by 8px spacing modules and rollout tables.",
      },
      adoption: "142 Apps",
    },
    h5: {
      label: { zh: "Mobile H5 移动页", en: "Mobile H5" },
      radius: "6px / 9px",
      touchTarget: "44px",
      summary: {
        zh: "单列透气卡片与 44px 舒适触控热区，完整继承 #0052D9 语义令牌。",
        en: "Breathable single-column cards with 44px touch targets sharing #0052D9 tokens.",
      },
      adoption: "86 Flows",
    },
    mini: {
      label: { zh: "Mini Program 小程序", en: "Mini Program" },
      radius: "9px / 12px",
      touchTarget: "48px",
      summary: {
        zh: "针对轻量现场审批与工单打卡设计的 9px 圆角卡片与底部操作条。",
        en: "9px touch-first approval cards and action bars tailored for Mini-Program workflows.",
      },
      adoption: "64 Mini-Apps",
    },
  };

  const active = terminalMeta[terminal];

  const metrics = [
    { label: { zh: "跨端接入服务", en: "Connected Services" }, value: "292", tag: "+18" },
    {
      label: { zh: "共享 CSS 语义令牌", en: "Shared CSS Tokens" },
      value: "184",
      tag: "100% Parity",
    },
    {
      label: { zh: "小程序日活审批", en: "Mini-App Approvals" },
      value: "64,120",
      tag: "99.95% SLA",
    },
    {
      label: { zh: "当前灰度批次", en: "Active Rollouts" },
      value: "7",
      tag: isZh ? "全部健康" : "Healthy",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--tds-bg-container)",
          borderColor: "var(--tds-stroke)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <HarborGridMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold text-[var(--tds-ink)]">
                {isZh ? "港湾云枢 · HarborGrid Cloud" : "HarborGrid Cloud"}
              </div>
              <div className="text-[11px] text-[var(--tds-ink-muted)]">
                {isZh
                  ? "Web / Mobile / 小程序统一企业研发门户"
                  : "Unified Web, H5 & Mini-Program Hub"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "web", icon: Monitor, zh: "Web 端", en: "Web" },
                { id: "h5", icon: TabletSmartphone, zh: "移动 H5", en: "Mobile H5" },
                { id: "mini", icon: Smartphone, zh: "小程序", en: "Mini-App" },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const isSelected = terminal === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTerminal(item.id)}
                  style={{
                    backgroundColor: isSelected
                      ? "var(--tds-brand-soft)"
                      : "var(--tds-bg-secondary)",
                    borderColor: isSelected ? "var(--tds-brand-border)" : "var(--tds-stroke)",
                    color: isSelected ? "var(--tds-brand-ink-soft)" : "var(--tds-ink-secondary)",
                    borderRadius: "var(--tds-radius-sm)",
                  }}
                  className="tds-ctrl tds-focus inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium"
                >
                  <Icon size={13} />
                  <span>{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero + Interactive Terminal Card */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TdsCard className="flex flex-col justify-between space-y-5 p-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <TdsTag tone="brand">TDesign Token Parity</TdsTag>
                <TdsTag tone="success">{active.adoption}</TdsTag>
              </div>
              <h1 className="text-2xl font-bold tracking-[-0.015em] text-[var(--tds-ink)] sm:text-[26px]">
                {isZh
                  ? "一套 8px 空间与品牌蓝语义，贯通桌面中台与轻量小程序"
                  : "One 8px Grid & Brand Grammar Across Web Consoles and Mini-Programs"}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--tds-ink-secondary)]">
                {active.summary[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <TdsButton
                variant="base"
                size="md"
                onClick={() =>
                  setTerminal(terminal === "web" ? "mini" : terminal === "mini" ? "h5" : "web")
                }
              >
                <span>{isZh ? "切换下一终端形态" : "Cycle Terminal Preview"}</span>
                <ArrowRight size={14} />
              </TdsButton>
              <TdsButton variant="outline" size="md" onClick={() => setTerminal("web")}>
                {isZh ? "恢复桌面标准" : "Reset to Web"}
              </TdsButton>
            </div>
          </TdsCard>

          {/* Live Synchronized Terminal Specimen */}
          <TdsCard
            mobile={terminal !== "web"}
            className="tds-panel-in flex flex-col justify-between p-6 lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
              <div className="flex items-center gap-2">
                <Globe size={15} style={{ color: "var(--tds-brand-ink)" }} />
                <span className="text-sm font-semibold">{active.label[locale]}</span>
              </div>
              <TdsTag tone="brand">{active.radius}</TdsTag>
            </div>

            <div className="my-4 space-y-3">
              <div
                style={{
                  backgroundColor: "var(--tds-bg-secondary)",
                  borderRadius:
                    terminal === "web" ? "var(--tds-radius-md)" : "var(--tds-radius-lg)",
                }}
                className="p-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--tds-ink)]">
                    {isZh ? "华南云网关 v4.2 放量" : "South Gateway v4.2 Rollout"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--tds-font-mono)", color: "var(--tds-brand-ink)" }}
                    className="tds-tabular font-bold"
                  >
                    80%
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--tds-bg-component)",
                    borderRadius: "var(--tds-radius-pill)",
                  }}
                  className="mt-2.5 h-2 w-full overflow-hidden"
                >
                  <div
                    style={{ backgroundColor: "var(--tds-brand)", width: "80%" }}
                    className="h-full"
                  />
                </div>
                <div className="mt-2.5 flex justify-between text-[11px] text-[var(--tds-ink-muted)]">
                  <span>
                    {isZh
                      ? `控件高度 ${active.touchTarget}`
                      : `Control height ${active.touchTarget}`}
                  </span>
                  <span>{isZh ? "间距基准 8px" : "8px spacing base"}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--tds-ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 size={14} style={{ color: "var(--tds-success-ink)" }} />
                <span>{isZh ? "亮/暗双极 AA+ 自动适配" : "Light/Dark AA+ Verified"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--tds-font-mono)" }}
                className="text-[var(--tds-ink-muted)]"
              >
                --tds-brand
              </span>
            </div>
          </TdsCard>
        </div>

        {/* Structured 8px KPI Row */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <TdsCard key={m.value} className="p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-[var(--tds-ink-muted)]">
                  {m.label[locale]}
                </span>
                <TdsTag tone="brand">{m.tag}</TdsTag>
              </div>
              <div
                style={{ fontFamily: "var(--tds-font-mono)" }}
                className="tds-tabular mt-3 text-2xl font-bold text-[var(--tds-ink)]"
              >
                {m.value}
              </div>
            </TdsCard>
          ))}
        </section>
      </main>
    </div>
  );
}
