import { CheckCircle2, Clock, FileWarning, Search } from "lucide-react";
import * as React from "react";
import { UsaAlert, UsaButton, UsaHeader, UswIcon, type UswLocale } from "../primitives";

type CaseStatus = "all" | "review" | "action" | "approved";

interface GrantCase {
  id: string;
  applicant: string;
  program: { zh: string; en: string };
  zip: string;
  filed: string;
  award: string;
  status: Exclude<CaseStatus, "all">;
  statusLabel: { zh: string; en: string };
  note: { zh: string; en: string };
}

const CASES: GrantCase[] = [
  {
    id: "CW-2026-90412",
    applicant: "Elena Morales",
    program: { zh: "家庭保温与节能改造补助", en: "Home Weatherization Grant" },
    zip: "20001",
    filed: "2026-11-12",
    award: "$3,850",
    status: "approved",
    statusLabel: { zh: "已核准拨付", en: "Approved" },
    note: {
      zh: "已签发电子核准书，认证节能施工队将于 5 个工作日内联系预约。",
      en: "Certified award letter issued; vetted weatherization crew will schedule within 5 business days.",
    },
  },
  {
    id: "CW-2026-90438",
    applicant: "David Chen",
    program: { zh: "家庭保温与节能改造补助", en: "Home Weatherization Grant" },
    zip: "94107",
    filed: "2026-11-16",
    award: "$4,200",
    status: "action",
    statusLabel: { zh: "需补充账单", en: "Action Needed" },
    note: {
      zh: "请于 2026-12-04 前补传最近一期电力或燃气账单首页扫描件。",
      en: "Upload the first page of a recent electric or gas utility bill before 2026-12-04.",
    },
  },
  {
    id: "CW-2026-90451",
    applicant: "Amina Okafor",
    program: { zh: "社区公共交通减免年卡", en: "Community Transit Pass" },
    zip: "60607",
    filed: "2026-11-19",
    award: "50% Pass",
    status: "review",
    statusLabel: { zh: "资格审核中", en: "In Review" },
    note: {
      zh: "区域交通局正在核验学籍与常住地址，预计 3 个工作日内更新。",
      en: "Regional transit office verifying enrollment and address; update expected within 3 days.",
    },
  },
  {
    id: "CW-2026-90464",
    applicant: "Samuel Brooks",
    program: { zh: "公共档案与补助凭证", en: "Certified Benefit Statement" },
    zip: "02116",
    filed: "2026-11-21",
    award: "No Fee",
    status: "approved",
    statusLabel: { zh: "已签发归档", en: "Approved" },
    note: {
      zh: "带数字防伪章的 PDF 证明已可随时下载，并提供大字版副本。",
      en: "Digitally sealed PDF statement and large-print copy are ready for download.",
    },
  },
];

export default function UswdsCivicWorkspaceExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [statusFilter, setStatusFilter] = React.useState<CaseStatus>("all");
  const [search, setSearch] = React.useState("");
  const [selectedCaseId, setSelectedCaseId] = React.useState<string>("CW-2026-90438");

  const visibleCases = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return CASES.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.id.toLowerCase().includes(q) ||
        c.applicant.toLowerCase().includes(q) ||
        c.zip.includes(q) ||
        c.program.zh.toLowerCase().includes(q) ||
        c.program.en.toLowerCase().includes(q)
      );
    });
  }, [statusFilter, search]);

  const activeCase =
    visibleCases.find((c) => c.id === selectedCaseId) ?? visibleCases[0] ?? CASES[0];

  const badgeStyle = (st: Exclude<CaseStatus, "all">) => {
    if (st === "approved") {
      return { bg: "var(--usw-success-soft)", fg: "var(--usw-success-ink)", icon: CheckCircle2 };
    }
    if (st === "action") {
      return { bg: "var(--usw-warning-soft)", fg: "var(--usw-warning-ink)", icon: FileWarning };
    }
    return { bg: "var(--usw-info-soft)", fg: "var(--usw-info-ink)", icon: Clock };
  };

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg)",
        color: "var(--usw-ink)",
        fontFamily: "var(--usw-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <UsaHeader locale={locale} section={isZh ? "补助申请案件追踪" : "Grant Case Registry"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1
              style={{ fontFamily: "var(--usw-font-serif)" }}
              className="text-xl font-bold sm:text-2xl"
            >
              {isZh ? "公共补助案件登记库" : "Public Grant & Benefit Case Registry"}
            </h1>
            <p style={{ color: "var(--usw-ink-secondary)" }} className="mt-1 text-sm">
              {isZh
                ? "按状态或回执号筛选公民办件记录，点击行项即可查阅审核说明与补件期限。"
                : "Filter citizen cases by status or receipt number and select any row to read review guidance."}
            </p>
          </div>
          <div className="relative w-full sm:w-72">
            <span
              style={{ color: "var(--usw-ink-muted)" }}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
            >
              <UswIcon icon={Search} size="xs" />
            </span>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                isZh ? "输入 CW-2026 回执号或邮编..." : "Search CW-2026 ID, name, or ZIP..."
              }
              className="usw-input w-full py-2 pr-3 pl-9 text-xs sm:text-sm"
            />
          </div>
        </div>

        {/* Status Filter Strip */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: isZh ? "全部案件" : "All Cases" },
              { id: "action", label: isZh ? "需补充材料" : "Action Needed" },
              { id: "review", label: isZh ? "审核中" : "In Review" },
              { id: "approved", label: isZh ? "已核准" : "Approved" },
            ] as const
          ).map((f) => {
            const active = statusFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                style={{
                  backgroundColor: active ? "var(--usw-primary)" : "var(--usw-bg-alt)",
                  color: active ? "var(--usw-ink-on-primary)" : "var(--usw-ink)",
                  borderColor: active ? "var(--usw-primary)" : "var(--usw-border-strong)",
                  borderRadius: "var(--usw-radius-sm)",
                }}
                className="usw-focus border-2 px-3.5 py-1.5 text-xs font-bold"
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Registry Table */}
        <section
          style={{
            backgroundColor: "var(--usw-surface)",
            borderColor: "var(--usw-border)",
          }}
          className="overflow-hidden border"
        >
          {visibleCases.length === 0 ? (
            <div className="flex flex-col items-center gap-3 p-8 text-center">
              <p className="text-sm font-bold">
                {isZh ? "没有符合当前筛选条件的案件记录" : "No grant cases match your filter"}
              </p>
              <UsaButton
                size="sm"
                variant="outline"
                onClick={() => {
                  setStatusFilter("all");
                  setSearch("");
                }}
              >
                {isZh ? "清除所有筛选" : "Reset Filters"}
              </UsaButton>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--usw-bg-alt)",
                      borderBottom: "2px solid var(--usw-border-strong)",
                      color: "var(--usw-ink)",
                    }}
                  >
                    <th className="px-4 py-3 font-extrabold">{isZh ? "回执编号" : "Receipt ID"}</th>
                    <th className="px-4 py-3 font-extrabold">{isZh ? "申请人" : "Applicant"}</th>
                    <th className="px-4 py-3 font-extrabold">{isZh ? "公共项目" : "Program"}</th>
                    <th className="px-4 py-3 font-extrabold">ZIP</th>
                    <th className="px-4 py-3 font-extrabold">{isZh ? "资助额度" : "Benefit"}</th>
                    <th className="px-4 py-3 font-extrabold">{isZh ? "当前状态" : "Status"}</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleCases.map((c) => {
                    const b = badgeStyle(c.status);
                    const selected = activeCase.id === c.id;
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCaseId(c.id)}
                        style={{
                          backgroundColor: selected
                            ? "var(--usw-primary-soft)"
                            : "var(--usw-surface)",
                          borderBottom: "1px solid var(--usw-border)",
                        }}
                        className="cursor-pointer transition-colors"
                      >
                        <td
                          style={{ color: "var(--usw-primary-ink)" }}
                          className="usw-tabular px-4 py-3 font-mono font-bold underline underline-offset-2"
                        >
                          {c.id}
                        </td>
                        <td className="px-4 py-3 font-bold">{c.applicant}</td>
                        <td style={{ color: "var(--usw-ink-secondary)" }} className="px-4 py-3">
                          {isZh ? c.program.zh : c.program.en}
                        </td>
                        <td className="usw-tabular px-4 py-3 font-mono">{c.zip}</td>
                        <td className="usw-tabular px-4 py-3 font-mono font-bold">{c.award}</td>
                        <td className="px-4 py-3">
                          <span
                            style={{ backgroundColor: b.bg, color: b.fg }}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold"
                          >
                            <UswIcon icon={b.icon} size="xs" />
                            <span>{isZh ? c.statusLabel.zh : c.statusLabel.en}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Active Case Guidance Banner */}
        {visibleCases.length > 0 ? (
          <UsaAlert
            tone={
              activeCase.status === "approved"
                ? "success"
                : activeCase.status === "action"
                  ? "warning"
                  : "info"
            }
            title={`${activeCase.id} · ${activeCase.applicant} (${isZh ? activeCase.statusLabel.zh : activeCase.statusLabel.en})`}
          >
            {isZh ? activeCase.note.zh : activeCase.note.en}
          </UsaAlert>
        ) : null}
      </main>
    </div>
  );
}
