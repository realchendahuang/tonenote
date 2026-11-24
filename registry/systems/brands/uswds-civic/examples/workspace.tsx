import {
  ArrowUpDown,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileWarning,
  Search,
  Upload,
} from "lucide-react";
import * as React from "react";
import {
  UsaAlert,
  UsaButton,
  UsaGrantAllocationSvg,
  UsaHeader,
  UsaIdentifierFooter,
  UswIcon,
  type UswLocale,
} from "../primitives";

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
  docs: { name: { zh: string; en: string }; verified: boolean }[];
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
    docs: [
      { name: { zh: "近 90 天电力账单", en: "90-Day Utility Statement" }, verified: true },
      { name: { zh: "收入区间核验表", en: "Income Bracket Verification" }, verified: true },
      { name: { zh: "上门节能评估单", en: "Home Audit Clearance" }, verified: true },
    ],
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
    docs: [
      { name: { zh: "居住地址声明", en: "Residency Declaration" }, verified: true },
      { name: { zh: "近 90 天电力账单首页", en: "Recent Utility Bill (Page 1)" }, verified: false },
      { name: { zh: "房东改造同意书", en: "Landlord Consent Form" }, verified: true },
    ],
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
    docs: [
      { name: { zh: "全日制学籍证明", en: "Student Enrollment Proof" }, verified: true },
      { name: { zh: "区域公交资格核对", en: "Transit District Verification" }, verified: false },
    ],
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
    docs: [
      { name: { zh: "CivicID 身份核验", en: "CivicID Identity Check" }, verified: true },
      { name: { zh: "年度电子防伪证明", en: "Sealed Annual Statement" }, verified: true },
    ],
  },
  {
    id: "CW-2026-90479",
    applicant: "Priya Nair",
    program: { zh: "家庭保温与节能改造补助", en: "Home Weatherization Grant" },
    zip: "98109",
    filed: "2026-11-22",
    award: "$3,400",
    status: "review",
    statusLabel: { zh: "资格审核中", en: "In Review" },
    note: {
      zh: "西北区域能源资助处正在复核热泵改造报价，预计 4 个工作日内通知。",
      en: "Northwest energy desk reviewing heat-pump estimate; decision expected in 4 business days.",
    },
    docs: [
      { name: { zh: "近 90 天电力账单", en: "90-Day Utility Statement" }, verified: true },
      { name: { zh: "承包商报价单", en: "Contractor Estimate Sheet" }, verified: true },
    ],
  },
];

export default function UswdsCivicWorkspaceExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [statusFilter, setStatusFilter] = React.useState<CaseStatus>("all");
  const [search, setSearch] = React.useState("");
  const [sortDesc, setSortDesc] = React.useState(true);
  const [selectedCaseId, setSelectedCaseId] = React.useState<string>("CW-2026-90438");
  const [uploadedCases, setUploadedCases] = React.useState<Record<string, boolean>>({});

  const visibleCases = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = CASES.filter((c) => {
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
    return [...list].sort((a, b) =>
      sortDesc ? b.filed.localeCompare(a.filed) : a.filed.localeCompare(b.filed)
    );
  }, [statusFilter, search, sortDesc]);

  const activeCase =
    visibleCases.find((c) => c.id === selectedCaseId) ?? visibleCases[0] ?? CASES[0];
  const isDocUploaded = Boolean(uploadedCases[activeCase.id]);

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
      <UsaHeader
        locale={locale}
        activeNav="registry"
        section={isZh ? "补助申请案件追踪" : "Grant Case Registry"}
      />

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
                ? "按状态或回执号筛选公民办件记录，点击行项即可查阅审核清单与补件操作。"
                : "Filter citizen filings by status or receipt number and select any row to review supporting records."}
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

        {/* Summary Strip & Fiscal Progress */}
        <section className="grid gap-4 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {[
              { label: isZh ? "在办案件总数" : "Active Cases", value: "5", tone: "var(--usw-ink)" },
              {
                label: isZh ? "需补交材料" : "Action Needed",
                value: "1",
                tone: "var(--usw-warning-ink)",
              },
              {
                label: isZh ? "已核准签发" : "Approved YTD",
                value: "2",
                tone: "var(--usw-success-ink)",
              },
              {
                label: isZh ? "平均核准周期" : "Median Review",
                value: isZh ? "6.2 天" : "6.2 days",
                tone: "var(--usw-primary-ink)",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  backgroundColor: "var(--usw-surface)",
                  borderColor: "var(--usw-border)",
                }}
                className="flex flex-col justify-between border p-4"
              >
                <span style={{ color: "var(--usw-ink-muted)" }} className="text-xs font-bold">
                  {stat.label}
                </span>
                <span
                  style={{ color: stat.tone, fontFamily: "var(--usw-font-serif)" }}
                  className="usw-tabular mt-2 text-2xl font-bold"
                >
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-6">
            <UsaGrantAllocationSvg locale={locale} />
          </div>
        </section>

        {/* Status Filter & Sort Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: isZh ? "全部案件 (5)" : "All Cases (5)" },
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
                  className="usw-focus cursor-pointer border-2 px-3.5 py-1.5 text-xs font-bold"
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <UsaButton size="sm" variant="base" onClick={() => setSortDesc((v) => !v)}>
            <UswIcon icon={ArrowUpDown} size="xs" />
            <span>
              {sortDesc
                ? isZh
                  ? "按提交日期：最新优先"
                  : "Filed Date: Newest"
                : isZh
                  ? "按提交日期：最早优先"
                  : "Filed Date: Oldest"}
            </span>
          </UsaButton>
        </div>

        {/* Registry Table + Active Case Detail Inspector */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <section
            style={{
              backgroundColor: "var(--usw-surface)",
              borderColor: "var(--usw-border)",
            }}
            className="min-w-0 overflow-hidden border lg:col-span-8"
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
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--usw-bg-alt)",
                          borderBottom: "2px solid var(--usw-border-strong)",
                          color: "var(--usw-ink)",
                        }}
                      >
                        <th className="px-4 py-3 font-extrabold">
                          {isZh ? "回执编号" : "Receipt ID"}
                        </th>
                        <th className="px-4 py-3 font-extrabold">
                          {isZh ? "申请人" : "Applicant"}
                        </th>
                        <th className="px-4 py-3 font-extrabold">
                          {isZh ? "公共项目" : "Program"}
                        </th>
                        <th className="px-4 py-3 font-extrabold">
                          {isZh ? "资助额度" : "Benefit"}
                        </th>
                        <th className="px-4 py-3 font-extrabold">{isZh ? "状态" : "Status"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleCases.map((c) => {
                        const effectiveStatus =
                          c.status === "action" && uploadedCases[c.id] ? "review" : c.status;
                        const b = badgeStyle(effectiveStatus);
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
                            <td className="px-4 py-3 font-bold">
                              <div>{c.applicant}</div>
                              <div
                                style={{ color: "var(--usw-ink-muted)" }}
                                className="font-mono text-[11px] font-normal"
                              >
                                ZIP {c.zip} · {c.filed}
                              </div>
                            </td>
                            <td style={{ color: "var(--usw-ink-secondary)" }} className="px-4 py-3">
                              {isZh ? c.program.zh : c.program.en}
                            </td>
                            <td className="usw-tabular px-4 py-3 font-mono font-bold">{c.award}</td>
                            <td className="px-4 py-3">
                              <span
                                style={{ backgroundColor: b.bg, color: b.fg }}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold whitespace-nowrap"
                              >
                                <UswIcon icon={b.icon} size="xs" />
                                <span>
                                  {effectiveStatus === "review" && c.status === "action"
                                    ? isZh
                                      ? "已补传待审"
                                      : "Proof Uploaded"
                                    : isZh
                                      ? c.statusLabel.zh
                                      : c.statusLabel.en}
                                </span>
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Bar */}
                <div
                  style={{
                    backgroundColor: "var(--usw-bg-alt)",
                    borderColor: "var(--usw-border)",
                    color: "var(--usw-ink-secondary)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-xs"
                >
                  <span className="usw-tabular font-mono">
                    {isZh
                      ? `显示第 1–${visibleCases.length} 条，共 ${visibleCases.length} 条记录`
                      : `Showing 1–${visibleCases.length} of ${visibleCases.length} filings`}
                  </span>
                  <span className="font-mono font-bold">Page 1 / 1</span>
                </div>
              </>
            )}
          </section>

          {/* Right 4-Col: Selected Case File Checklist & Upload Action */}
          <aside
            style={{
              backgroundColor: "var(--usw-surface)",
              borderColor: "var(--usw-border)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-4"
          >
            <div className="space-y-1 border-b border-[var(--usw-border)] pb-3">
              <div
                style={{ color: "var(--usw-primary-ink)" }}
                className="font-mono text-xs font-bold"
              >
                {activeCase.id}
              </div>
              <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-base font-bold">
                {activeCase.applicant}
              </h2>
              <p style={{ color: "var(--usw-ink-muted)" }} className="text-xs">
                {isZh ? activeCase.program.zh : activeCase.program.en} · {activeCase.award}
              </p>
            </div>

            <UsaAlert
              tone={
                activeCase.status === "approved" || isDocUploaded
                  ? "success"
                  : activeCase.status === "action"
                    ? "warning"
                    : "info"
              }
              title={
                isDocUploaded
                  ? isZh
                    ? "补件已签收，进入复审队列"
                    : "Supporting bill received for review"
                  : isZh
                    ? activeCase.statusLabel.zh
                    : activeCase.statusLabel.en
              }
            >
              {isDocUploaded
                ? isZh
                  ? "系统已验证 PDF 水电账单首页，预计 3 个工作日内完成复审。"
                  : "Your uploaded utility bill has been logged. Final determination expected in 3 business days."
                : isZh
                  ? activeCase.note.zh
                  : activeCase.note.en}
            </UsaAlert>

            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase tracking-[0.04em]">
                {isZh ? "证明材料核对清单" : "Supporting Record Checklist"}
              </div>
              <ul className="space-y-2">
                {activeCase.docs.map((doc) => {
                  const done = doc.verified || isDocUploaded;
                  return (
                    <li
                      key={doc.name.en}
                      style={{
                        backgroundColor: "var(--usw-bg-alt)",
                        borderColor: "var(--usw-border-subtle)",
                      }}
                      className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                    >
                      <span className="font-semibold">{isZh ? doc.name.zh : doc.name.en}</span>
                      <span
                        style={{
                          color: done ? "var(--usw-success-ink)" : "var(--usw-warning-ink)",
                        }}
                        className="inline-flex items-center gap-1 font-bold"
                      >
                        <UswIcon icon={done ? FileCheck2 : FileWarning} size="xs" />
                        <span>{done ? (isZh ? "已收" : "OK") : isZh ? "缺件" : "Due"}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            {activeCase.status === "action" && !isDocUploaded ? (
              <UsaButton
                variant="primary"
                className="w-full"
                onClick={() => setUploadedCases((prev) => ({ ...prev, [activeCase.id]: true }))}
              >
                <UswIcon icon={Upload} size="xs" />
                <span>{isZh ? "补传近期水电账单 (PDF)" : "Upload Recent Utility Bill"}</span>
              </UsaButton>
            ) : null}
          </aside>
        </div>
      </main>

      <UsaIdentifierFooter locale={locale} />
    </div>
  );
}
