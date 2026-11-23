import { ArrowRight, BarChart3, CheckCircle2, PhoneCall } from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsObjectBadge,
  SummitLineMark,
} from "../primitives";

const QUARTERS = [
  {
    id: "q4",
    label: "FY26 Q4",
    closed: "$3.42M",
    commit: "$4.85M",
    winRate: "34.8%",
    deals: "28",
    funnel: [
      { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$6.8M" },
      { stage: { zh: "方案报价", en: "Proposal" }, pct: 72, val: "$4.9M" },
      { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 54, val: "$3.7M" },
      { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 48, val: "$3.4M" },
    ],
  },
  {
    id: "q1",
    label: "FY27 Q1",
    closed: "$1.18M",
    commit: "$5.40M",
    winRate: "37.2%",
    deals: "36",
    funnel: [
      { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$8.2M" },
      { stage: { zh: "方案报价", en: "Proposal" }, pct: 68, val: "$5.6M" },
      { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 42, val: "$3.4M" },
      { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 24, val: "$1.2M" },
    ],
  },
] as const;

export default function LightningLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [qIdx, setQIdx] = React.useState(0);
  const active = QUARTERS[qIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      {/* Sky-Blue Global CRM Utility Bar */}
      <div
        style={{
          backgroundColor: "var(--lds-bg-sky)",
          borderBottom: "1px solid var(--lds-border)",
          color: "var(--lds-brand-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-bold sm:px-6"
      >
        <div className="flex items-center gap-2">
          <SummitLineMark className="h-6 w-6" />
          <span>{isZh ? "峰线客户云 · SummitLine CRM" : "SummitLine Revenue Cloud"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <LdsBadge tone="green" dot pulse>
            {isZh ? "Omni-Channel · 在线" : "Omni-Channel · Ready"}
          </LdsBadge>
          <span style={{ fontFamily: "var(--lds-font-mono)" }} className="text-[11px]">
            FY26-Q4 · APAC
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 pt-5 sm:px-6 lg:px-8">
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <LdsBadge tone="brand" dot>
              {isZh
                ? "多对象记录 · 阶段 Path · 分栏队列"
                : "Multi-Object · Stage Path · Split-View"}
            </LdsBadge>
            <h1 className="text-2xl leading-[1.15] font-bold tracking-[-0.025em] sm:text-4xl">
              {isZh
                ? "让每一笔企业商机的推进阶段与干系人清晰可见"
                : "Keep every enterprise deal, path stage, and account in clear view"}
            </h1>
            <p
              style={{ color: "var(--lds-ink-secondary)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "遵循 Lightning Design System 样式钩子体系：色标多对象记录头、互动式 5 阶段箭头 Path、天蓝实用工具条与 Split-View 分栏列表，加速大客户营收协同。"
                : "Built on SLDS CSS styling hooks: color-coded multi-object record headers, interactive 5-stage Path Steppers, sky-blue utility bars, and Split-View queues built for high-velocity revenue teams."}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LdsButton variant="brand" size="lg">
                <span>{isZh ? "打开商机分栏台" : "Open Split-View Pipeline"}</span>
                <LdsIcon icon={ArrowRight} size="sm" />
              </LdsButton>
              <LdsButton variant="outline" size="lg">
                <LdsIcon icon={PhoneCall} size="sm" />
                <span>{isZh ? "记录客户跟进" : "Log Account Call"}</span>
              </LdsButton>
            </div>
          </div>

          {/* Interactive Quarterly Revenue Pipeline Card */}
          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LdsIcon icon={BarChart3} size="sm" />
                <span className="text-sm font-bold">
                  {isZh ? "季度销售漏斗总览" : "Quarterly Revenue Forecast"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                {QUARTERS.map((q, idx) => (
                  <LdsButton
                    key={q.id}
                    variant={idx === qIdx ? "brand" : "neutral"}
                    size="sm"
                    onClick={() => setQIdx(idx)}
                  >
                    {q.label}
                  </LdsButton>
                ))}
              </div>
            </div>

            <div className="lds-tabular grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { k: isZh ? "已赢单 ARR" : "Closed Won", v: active.closed },
                { k: isZh ? "承诺预测" : "Commit", v: active.commit },
                { k: isZh ? "赢单率" : "Win Rate", v: active.winRate },
                { k: isZh ? "活跃商机" : "Open Deals", v: active.deals },
              ].map((stat) => (
                <div
                  key={stat.k}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="p-2.5"
                >
                  <div
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="text-[11px] font-semibold"
                  >
                    {stat.k}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lds-font-mono)" }}
                    className="mt-1 text-base font-bold"
                  >
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2.5">
              {active.funnel.map((row, idx) => (
                <div key={row.stage.en} className="space-y-1">
                  <div className="lds-tabular flex items-center justify-between text-xs">
                    <span className="font-semibold">{row.stage[locale]}</span>
                    <span
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-brand-ink)" }}
                      className="font-bold"
                    >
                      {row.val}
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--lds-bg-sky)" }}
                    className="h-2.5 w-full overflow-hidden rounded-full"
                  >
                    <div
                      style={{
                        width: `${row.pct}%`,
                        backgroundColor: idx === 3 ? "var(--lds-green)" : "var(--lds-brand)",
                        transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Multi-Object Suite Row */}
            <div className="grid grid-cols-2 gap-2 border-t border-[var(--lds-border-subtle)] pt-3 sm:grid-cols-4">
              {(
                [
                  { obj: "account", label: isZh ? "企业客户" : "Accounts", count: "142" },
                  { obj: "opportunity", label: isZh ? "活跃商机" : "Opps", count: active.deals },
                  { obj: "contact", label: isZh ? "关键联系人" : "Contacts", count: "894" },
                  { obj: "case", label: isZh ? "服务工单" : "Cases", count: "19" },
                ] as const
              ).map((item) => (
                <div
                  key={item.obj}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="flex items-center gap-2 p-2"
                >
                  <LdsObjectBadge object={item.obj} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold">{item.label}</div>
                    <div
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                      className="lds-tabular flex items-center gap-1 text-[10px]"
                    >
                      <LdsIcon icon={CheckCircle2} size="xs" />
                      <span>{item.count}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </LdsCard>
        </section>
      </div>
    </div>
  );
}
