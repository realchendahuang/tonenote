import { Bell, Check, RotateCcw, Search, StickyNote } from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsObjectBadge,
  LdsPathStepper,
  SummitLineMark,
} from "../primitives";

interface OpportunityRecord {
  id: string;
  name: string;
  account: string;
  amount: string;
  closeDate: string;
  owner: string;
  prob: string;
  stageIndex: number;
  contacts: Array<{ name: string; role: string; email: string; primary?: boolean }>;
}

const INITIAL_OPPS: OpportunityRecord[] = [
  {
    id: "OPP-8841",
    name: "Northstar Logistics FY27 Expansion",
    account: "Northstar Global Freight",
    amount: "$480,000",
    closeDate: "2026-12-18",
    owner: "Lin Yue",
    prob: "85%",
    stageIndex: 3,
    contacts: [
      {
        name: "Elena Vance",
        role: "VP Supply Chain",
        email: "elena@northstar.example",
        primary: true,
      },
      { name: "David Park", role: "IT Security Lead", email: "dpark@northstar.example" },
    ],
  },
  {
    id: "OPP-8854",
    name: "Meridian BioLabs Multi-Site Seat Upgrade",
    account: "Meridian Diagnostics",
    amount: "$265,000",
    closeDate: "2027-01-12",
    owner: "Marcus Chen",
    prob: "60%",
    stageIndex: 2,
    contacts: [
      { name: "Dr. Hannah Sato", role: "CIO", email: "hsato@meridian.example", primary: true },
      { name: "Owen Brooks", role: "Procurement", email: "obrooks@meridian.example" },
    ],
  },
  {
    id: "OPP-8872",
    name: "Helios Energy Grid Telemetry Renewal",
    account: "Helios Power Corp",
    amount: "$610,000",
    closeDate: "2026-11-30",
    owner: "Sora Takahashi",
    prob: "95%",
    stageIndex: 4,
    contacts: [
      { name: "Priya Nair", role: "SVP Operations", email: "pnair@helios.example", primary: true },
    ],
  },
];

export default function LightningWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const stages = isZh
    ? ["线索发掘", "资质确认", "方案报价", "商务谈判", "赢单成交"]
    : ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"];

  const [opps, setOpps] = React.useState<OpportunityRecord[]>(INITIAL_OPPS);
  const [selectedId, setSelectedId] = React.useState("OPP-8841");
  const [query, setQuery] = React.useState("");
  const [following, setFollowing] = React.useState(true);

  const visibleOpps = opps.filter(
    (o) =>
      !query.trim() ||
      o.name.toLowerCase().includes(query.toLowerCase()) ||
      o.account.toLowerCase().includes(query.toLowerCase()) ||
      o.id.toLowerCase().includes(query.toLowerCase())
  );

  const active = opps.find((o) => o.id === selectedId) ?? opps[0];

  const setActiveStage = (nextStage: number) => {
    setOpps((prev) => prev.map((o) => (o.id === active.id ? { ...o, stageIndex: nextStage } : o)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* Sky-Blue Global Utility Strip */}
      <header
        style={{
          backgroundColor: "var(--lds-bg-sky)",
          borderBottom: "1px solid var(--lds-border)",
          color: "var(--lds-brand-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-bold sm:px-6"
      >
        <div className="flex items-center gap-2">
          <SummitLineMark className="h-6 w-6" />
          <span>{isZh ? "SummitLine 商机分栏工作台" : "SummitLine Split-View Pipeline"}</span>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1">
            <LdsIcon icon={StickyNote} size="xs" />
            <span>{isZh ? "快捷备忘" : "Utility Notes"}</span>
          </span>
          <span className="flex items-center gap-1">
            <LdsIcon icon={Bell} size="xs" />
            <span>{isZh ? "3 条商机提醒" : "3 Deal Alerts"}</span>
          </span>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Split-View Selectable Opportunity List */}
        <LdsCard className="min-w-0 space-y-3 p-3 lg:col-span-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <LdsObjectBadge object="opportunity" size="sm" />
              <span className="text-xs font-bold">
                {isZh
                  ? `我的商机列表 (${visibleOpps.length})`
                  : `My Opportunities (${visibleOpps.length})`}
              </span>
            </div>
            <LdsBadge tone="brand">Q4</LdsBadge>
          </div>

          <div
            style={{
              backgroundColor: "var(--lds-surface)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-input-shell flex items-center gap-1.5 px-2.5 py-1.5"
          >
            <LdsIcon icon={Search} size="xs" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "筛选商机或客户…" : "Filter opportunities…"}
              style={{ color: "var(--lds-ink)" }}
              className="w-full bg-transparent text-xs outline-none"
            />
          </div>

          {visibleOpps.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--lds-surface-alt)",
                border: "1px dashed var(--lds-border)",
                borderRadius: "var(--lds-radius-sm)",
              }}
              className="flex flex-col items-center gap-2 py-6 text-center"
            >
              <p className="text-xs font-semibold">
                {isZh ? "未找到匹配商机" : "No opportunities found"}
              </p>
              <LdsButton variant="neutral" size="sm" onClick={() => setQuery("")}>
                <LdsIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清空搜索" : "Reset Search"}</span>
              </LdsButton>
            </div>
          ) : (
            <div className="space-y-1.5">
              {visibleOpps.map((item) => {
                const isSel = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    style={{
                      backgroundColor: isSel ? "var(--lds-surface-selected)" : "var(--lds-surface)",
                      border: isSel
                        ? "1.5px solid var(--lds-border-focus)"
                        : "1px solid var(--lds-border-subtle)",
                      borderRadius: "var(--lds-radius-sm)",
                    }}
                    className="lds-btn-motion lds-focus-ring flex w-full cursor-pointer flex-col gap-1 p-2.5 text-left"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ color: "var(--lds-brand-ink)" }}
                        className="truncate text-xs font-bold"
                      >
                        {item.name}
                      </span>
                    </div>
                    <div
                      style={{ color: "var(--lds-ink-secondary)" }}
                      className="truncate text-[11px]"
                    >
                      {item.account}
                    </div>
                    <div className="lds-tabular flex items-center justify-between pt-0.5 text-[11px]">
                      <span style={{ fontFamily: "var(--lds-font-mono)" }} className="font-bold">
                        {item.amount}
                      </span>
                      <LdsBadge tone={item.stageIndex === 4 ? "green" : "brand"}>
                        {stages[item.stageIndex]}
                      </LdsBadge>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </LdsCard>

        {/* Right: Multi-Object Record Header + Stage Path + Highlights + Related Contacts */}
        <div className="lds-panel-in min-w-0 space-y-4 lg:col-span-8">
          {/* Multi-Object Record Header & Highlights Panel */}
          <LdsCard className="overflow-hidden">
            <div
              style={{
                backgroundColor: "var(--lds-surface-alt)",
                borderBottom: "1px solid var(--lds-border-subtle)",
              }}
              className="flex flex-wrap items-start justify-between gap-3 p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <LdsObjectBadge object="opportunity" size="lg" />
                <div className="min-w-0">
                  <div
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="flex items-center gap-2 text-[10px] font-bold tracking-[0.06em] uppercase"
                  >
                    <span>{isZh ? "企业商机 OPPORTUNITY" : "OPPORTUNITY"}</span>
                    <span style={{ fontFamily: "var(--lds-font-mono)" }}>{active.id}</span>
                  </div>
                  <h1 className="truncate text-base font-bold sm:text-lg">{active.name}</h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <LdsButton
                  variant={following ? "outline" : "neutral"}
                  size="sm"
                  onClick={() => setFollowing((v) => !v)}
                >
                  {following ? <LdsIcon icon={Check} size="xs" /> : null}
                  <span>
                    {following ? (isZh ? "已关注" : "Following") : isZh ? "关注" : "Follow"}
                  </span>
                </LdsButton>
                <LdsButton variant="neutral" size="sm">
                  {isZh ? "编辑" : "Edit"}
                </LdsButton>
              </div>
            </div>

            {/* Horizontal Highlights Strip */}
            <div className="lds-tabular grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
              {[
                { k: isZh ? "关联客户" : "Account Name", v: active.account, mono: false },
                { k: isZh ? "商机金额" : "Amount", v: active.amount, mono: true },
                { k: isZh ? "预计结单日" : "Close Date", v: active.closeDate, mono: true },
                { k: isZh ? "赢单概率" : "Probability", v: active.prob, mono: true },
              ].map((cell) => (
                <div key={cell.k} className="min-w-0">
                  <div
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="text-[11px] font-semibold"
                  >
                    {cell.k}
                  </div>
                  <div
                    style={{
                      fontFamily: cell.mono ? "var(--lds-font-mono)" : "var(--lds-font-sans)",
                    }}
                    className="mt-0.5 truncate text-xs font-bold"
                  >
                    {cell.v}
                  </div>
                </div>
              ))}
            </div>
          </LdsCard>

          {/* Interactive Stage Path Card */}
          <LdsCard className="space-y-2.5 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold">
                {isZh ? "销售阶段推进 Path" : "Sales Pipeline Stage Path"}
              </span>
              <span style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                {isZh ? `当前负责人: ${active.owner}` : `Owner: ${active.owner}`}
              </span>
            </div>
            <LdsPathStepper
              stages={stages}
              activeIndex={active.stageIndex}
              onSelect={setActiveStage}
              onComplete={() => setActiveStage(Math.min(stages.length - 1, active.stageIndex + 1))}
              completeLabel={
                active.stageIndex === stages.length - 1
                  ? isZh
                    ? "已赢单"
                    : "Closed Won"
                  : isZh
                    ? "标记阶段完成"
                    : "Mark Complete"
              }
            />
          </LdsCard>

          {/* Related Contacts Table */}
          <LdsCard className="space-y-3 p-4">
            <div className="flex items-center gap-2">
              <LdsObjectBadge object="contact" size="sm" />
              <h2 className="text-xs font-bold">
                {isZh
                  ? `关联关键联系人 (${active.contacts.length})`
                  : `Related Key Contacts (${active.contacts.length})`}
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      color: "var(--lds-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-bold">{isZh ? "姓名" : "Contact Name"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "角色" : "Title"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "邮箱" : "Email"}</th>
                  </tr>
                </thead>
                <tbody>
                  {active.contacts.map((c) => (
                    <tr key={c.email} className="border-t border-[var(--lds-border-subtle)]">
                      <td className="px-2.5 py-2 font-bold">
                        <span style={{ color: "var(--lds-brand-ink)" }}>{c.name}</span>
                        {c.primary ? (
                          <span className="ml-2">
                            <LdsBadge tone="green">{isZh ? "决策人" : "Primary"}</LdsBadge>
                          </span>
                        ) : null}
                      </td>
                      <td className="px-2.5 py-2">{c.role}</td>
                      <td
                        style={{
                          fontFamily: "var(--lds-font-mono)",
                          color: "var(--lds-ink-muted)",
                        }}
                        className="px-2.5 py-2 text-[11px]"
                      >
                        {c.email}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LdsCard>
        </div>
      </div>
    </div>
  );
}
