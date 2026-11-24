import { CheckCircle2, Clock, FileText, RotateCcw, Search, Upload } from "lucide-react";
import * as React from "react";
import {
  CivicShieldMark,
  SgdsBadge,
  SgdsButton,
  SgdsCallout,
  SgdsCard,
  SgdsMasthead,
} from "../primitives";

type CaseStatus = "all" | "processing" | "action-required" | "approved";

interface CivicCase {
  id: string;
  refNo: string;
  title: { zh: string; en: string };
  agency: string;
  status: "processing" | "action-required" | "approved";
  submitted: string;
  officerNote: { zh: string; en: string };
}

const INITIAL_CASES: CivicCase[] = [
  {
    id: "case-1",
    refNo: "MC-2026-84102",
    title: { zh: "首次购屋家庭津贴评估", en: "First-Timer Family Housing Grant" },
    agency: "Housing & Urban Board",
    status: "processing",
    submitted: "2026-11-18",
    officerNote: {
      zh: "MyData 收入与住址已自动核验通过，正在进行复核签发，预计 2 个工作日内完成。",
      en: "MyData income and residency checks passed; final officer verification due in 2 working days.",
    },
  },
  {
    id: "case-2",
    refNo: "MC-2026-83945",
    title: { zh: "长者居家适老化改造补助", en: "Senior Home Accessibility Rebate" },
    agency: "Public Health Services",
    status: "action-required",
    submitted: "2026-11-14",
    officerNote: {
      zh: "请补充确认承建商电子完工单编号，提交后无需重新排队审核。",
      en: "Confirm contractor completion invoice reference below to resume fast-track approval.",
    },
  },
  {
    id: "case-3",
    refNo: "MC-2026-82719",
    title: { zh: "终身学习数字工程课程核销", en: "Lifelong Learning Course Claim" },
    agency: "Lifelong Skills Council",
    status: "approved",
    submitted: "2026-11-05",
    officerNote: {
      zh: "S$500 课程学分已核准并直接拨付至认证培训机构，电子收据已归档。",
      en: "S$500 credit claim approved and settled directly with the accredited training provider.",
    },
  },
  {
    id: "case-4",
    refNo: "MC-2026-81604",
    title: { zh: "社区无障碍停车证续期", en: "Accessible Parking Label Renewal" },
    agency: "Land Mobility Office",
    status: "approved",
    submitted: "2026-10-29",
    officerNote: {
      zh: "电子通行证已同步至 CivicPass 钱包，实体证将于 3 日内挂号寄出。",
      en: "Digital pass synced to CivicPass wallet; physical label dispatched via registered mail.",
    },
  },
];

export default function GovSingaporeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cases, setCases] = React.useState<CivicCase[]>(INITIAL_CASES);
  const [statusFilter, setStatusFilter] = React.useState<CaseStatus>("all");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("case-2");
  const [notice, setNotice] = React.useState<string | null>(null);

  const filtered = cases.filter((c) => {
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      c.refNo.toLowerCase().includes(q) ||
      c.title.zh.toLowerCase().includes(q) ||
      c.title.en.toLowerCase().includes(q) ||
      c.agency.toLowerCase().includes(q)
    );
  });

  const selected = cases.find((c) => c.id === selectedId) ?? cases[0];

  const handleConfirmSupplement = (id: string) => {
    setCases((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              status: "processing",
              officerNote: {
                zh: "补充材料已签收（回执已同步），案件已恢复快速审批通道。",
                en: "Supplementary confirmation received; case returned to fast-track processing.",
              },
            }
          : c
      )
    );
    setNotice(
      isZh
        ? `案件 ${selected.refNo} 补件确认已提交，审批状态已更新为「审核中」。`
        : `Supplementary confirmation submitted for ${selected.refNo}; status updated to Processing.`
    );
  };

  const renderStatus = (st: CivicCase["status"]) => {
    if (st === "approved") {
      return (
        <SgdsBadge tone="success" variant="soft">
          {isZh ? "已批复" : "Approved"}
        </SgdsBadge>
      );
    }
    if (st === "action-required") {
      return (
        <SgdsBadge tone="warning" variant="soft">
          {isZh ? "需补件" : "Action Needed"}
        </SgdsBadge>
      );
    }
    return (
      <SgdsBadge tone="info" variant="soft">
        {isZh ? "审核中" : "Processing"}
      </SgdsBadge>
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-bg-canvas)",
        color: "var(--sgv-ink)",
        fontFamily: "var(--sgv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <SgdsMasthead locale={locale} />

      <header
        style={{
          backgroundColor: "var(--sgv-bg-surface)",
          borderColor: "var(--sgv-border)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <CivicShieldMark className="h-7 w-7" />
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">
                {isZh ? "居民公共 e-Service 申请进度追踪" : "Resident e-Service Case Tracker"}
              </h1>
              <p style={{ color: "var(--sgv-ink-muted)" }} className="truncate text-xs">
                {isZh
                  ? "CivicPass 账户：S****482K · 实时同步跨机构办理进度"
                  : "CivicPass Account: S****482K · Cross-agency live case registry"}
              </p>
            </div>
          </div>
          <SgdsBadge tone="navy" variant="soft">
            {cases.length} {isZh ? "项在档申请" : "Active Records"}
          </SgdsBadge>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {notice && (
          <SgdsCallout
            tone="success"
            title={isZh ? "补件提交成功" : "Supplementary Update Recorded"}
            description={notice}
          />
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", zh: "全部案件", en: "All Cases" },
                { id: "action-required", zh: "需补件", en: "Action Needed" },
                { id: "processing", zh: "审核中", en: "Processing" },
                { id: "approved", zh: "已批复", en: "Approved" },
              ] as const
            ).map((opt) => {
              const active = statusFilter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  style={{
                    backgroundColor: active ? "var(--sgv-navy)" : "var(--sgv-bg-surface)",
                    color: active ? "var(--sgv-ink-on-navy)" : "var(--sgv-ink-secondary)",
                    borderColor: active ? "var(--sgv-navy-border)" : "var(--sgv-border)",
                    borderRadius: "var(--sgv-radius-sm)",
                  }}
                  className="sgv-ctrl sgv-focus cursor-pointer border px-3 py-1.5 text-xs font-semibold"
                >
                  {isZh ? opt.zh : opt.en}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              style={{ color: "var(--sgv-ink-muted)" }}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label={isZh ? "搜索案件编号或机构" : "Search case ref or agency"}
              placeholder={isZh ? "搜索 MC-2026 编号或事项..." : "Search MC-2026 ref or service..."}
              style={{
                backgroundColor: "var(--sgv-bg-surface)",
                color: "var(--sgv-ink)",
                borderColor: "var(--sgv-border-strong)",
                borderRadius: "var(--sgv-radius-sm)",
              }}
              className="sgv-ctrl sgv-focus h-9 w-full border pr-3 pl-8 text-xs sm:text-[13px]"
            />
          </div>
        </div>

        {/* Table + Case Detail Panel */}
        <div className="grid gap-5 lg:grid-cols-12">
          <SgdsCard variant="surface" className="overflow-hidden lg:col-span-8">
            <div
              style={{ borderColor: "var(--sgv-border)" }}
              className="flex items-center justify-between border-b px-4 py-3"
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                <FileText size={15} style={{ color: "var(--sgv-primary-ink)" }} />
                <span>{isZh ? "申办案件总览" : "Application Ledger"}</span>
              </div>
              <span
                style={{ color: "var(--sgv-ink-muted)", fontFamily: "var(--sgv-font-mono)" }}
                className="sgv-tabular text-xs"
              >
                {filtered.length}/{cases.length}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="space-y-3 px-4 py-10 text-center">
                <p style={{ color: "var(--sgv-ink-muted)" }} className="text-sm">
                  {isZh
                    ? "当前条件下未找到对应的公共服务申请记录。"
                    : "No e-service applications match your current filter."}
                </p>
                <SgdsButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setStatusFilter("all");
                    setSearch("");
                  }}
                >
                  <RotateCcw size={13} />
                  {isZh ? "重置筛选条件" : "Reset filters"}
                </SgdsButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--sgv-bg-subtle)",
                        borderColor: "var(--sgv-border)",
                        color: "var(--sgv-ink-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "受理编号" : "Reference ID"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "申请事项与机构" : "Service & Agency"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "办理状态" : "Status"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">
                        {isZh ? "提交日期" : "Filed"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const active = item.id === selected.id;
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: active ? "var(--sgv-primary-soft)" : "transparent",
                            borderColor: "var(--sgv-border)",
                          }}
                          className="sgv-ctrl cursor-pointer border-b last:border-b-0"
                        >
                          <td
                            style={{
                              color: active ? "var(--sgv-primary-ink-soft)" : "var(--sgv-link)",
                              fontFamily: "var(--sgv-font-mono)",
                            }}
                            className="sgv-tabular px-4 py-3 font-bold whitespace-nowrap"
                          >
                            {item.refNo}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <div className="font-semibold">
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div style={{ color: "var(--sgv-ink-muted)" }} className="text-[11px]">
                              {item.agency}
                            </div>
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap">
                            {renderStatus(item.status)}
                          </td>
                          <td
                            style={{
                              color: "var(--sgv-ink-muted)",
                              fontFamily: "var(--sgv-font-mono)",
                            }}
                            className="sgv-tabular px-4 py-3 text-right whitespace-nowrap"
                          >
                            {item.submitted}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </SgdsCard>

          {/* Right Approval Detail Inspector */}
          <SgdsCard variant="surface" className="sgv-step-panel space-y-4 p-5 lg:col-span-4">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div
                  style={{ color: "var(--sgv-ink-muted)", fontFamily: "var(--sgv-font-mono)" }}
                  className="sgv-tabular text-xs font-bold"
                >
                  {selected.refNo}
                </div>
                <h2 className="mt-0.5 text-base font-bold">
                  {isZh ? selected.title.zh : selected.title.en}
                </h2>
              </div>
              {renderStatus(selected.status)}
            </div>

            <div
              style={{
                backgroundColor: "var(--sgv-bg-subtle)",
                borderColor: "var(--sgv-border)",
                borderRadius: "var(--sgv-radius-md)",
              }}
              className="space-y-2 border p-3 text-xs"
            >
              <div className="flex items-center gap-1.5 font-semibold">
                {selected.status === "approved" ? (
                  <CheckCircle2 size={14} style={{ color: "var(--sgv-success-ink)" }} />
                ) : (
                  <Clock size={14} style={{ color: "var(--sgv-info-ink)" }} />
                )}
                <span>{selected.agency}</span>
              </div>
              <p style={{ color: "var(--sgv-ink-secondary)" }} className="leading-relaxed">
                {isZh ? selected.officerNote.zh : selected.officerNote.en}
              </p>
            </div>

            {selected.status === "action-required" && (
              <SgdsButton
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => handleConfirmSupplement(selected.id)}
              >
                <Upload size={14} />
                {isZh ? "确认并提交电子补件" : "Confirm Supplementary Filing"}
              </SgdsButton>
            )}
          </SgdsCard>
        </div>
      </main>
    </div>
  );
}
