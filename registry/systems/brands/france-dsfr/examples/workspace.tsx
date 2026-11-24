import {
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  FileWarning,
  FolderArchive,
  RotateCcw,
  Upload,
} from "lucide-react";
import * as React from "react";
import {
  DfrAlert,
  DfrBadge,
  type DfrBadgeTone,
  DfrButton,
  DfrCallout,
  DfrIcon,
  type DfrLocale,
  DfrPortalHeader,
  DfrTextField,
} from "../primitives";

type DossierStatus = "in-review" | "action-required" | "approved" | "archived";
type FilterStatus = "all" | DossierStatus;

interface CitizenDossier {
  id: string;
  title: { zh: string; en: string };
  agency: { zh: string; en: string };
  submittedAt: string;
  updatedAt: string;
  status: DossierStatus;
  officerNote: { zh: string; en: string };
  nextAction?: { zh: string; en: string };
}

interface OfficialDocumentTile {
  id: string;
  code: string;
  title: { zh: string; en: string };
  format: string;
  size: string;
  issuedAt: string;
}

const INITIAL_DOSSIERS: CitizenDossier[] = [
  {
    id: "PCP-2026-4812",
    title: {
      zh: "电子居住证明续期申办",
      en: "Digital Residence Certificate Renewal",
    },
    agency: { zh: "市政户籍与公共登记署", en: "Municipal Civil Registry Office" },
    submittedAt: "2026-05-14",
    updatedAt: "2026-05-18",
    status: "in-review",
    officerNote: {
      zh: "地址核验已完成，正在等待电子签章归档（预计 2 个工作日内签发）。",
      en: "Address record matched; awaiting final electronic seal (expected within 2 business days).",
    },
  },
  {
    id: "PCP-2026-4790",
    title: {
      zh: "家庭供暖节能改造补贴 (2026)",
      en: "Household Thermal Energy Renovation Grant",
    },
    agency: { zh: "公共住房与生态转型基金", en: "Public Housing & Energy Transition Fund" },
    submittedAt: "2026-05-03",
    updatedAt: "2026-05-16",
    status: "action-required",
    officerNote: {
      zh: "需补充上传经认证施工方的节能评估回执页（第 2 页签字扫描件）。",
      en: "Please upload page 2 of the certified contractor thermal assessment bearing signature.",
    },
    nextAction: {
      zh: "确认补交第 2 页评估扫描件",
      en: "Submit missing page 2 assessment scan",
    },
  },
  {
    id: "PCP-2026-4655",
    title: {
      zh: "区域公共交通年度减免通行证",
      en: "Regional Solidarity Transit Annual Pass",
    },
    agency: { zh: "大区公共出行事务局", en: "Regional Public Mobility Authority" },
    submittedAt: "2026-04-21",
    updatedAt: "2026-04-27",
    status: "approved",
    officerNote: {
      zh: "资格审核已核准，电子通行凭证已生效，实体卡已通过挂号信寄出。",
      en: "Eligibility approved. Digital transit pass is active and physical card dispatched by registered post.",
    },
  },
  {
    id: "PCP-2026-4501",
    title: {
      zh: "社区公立托育学位预登记",
      en: "Municipal Childcare Placement Enrollment",
    },
    agency: { zh: "家庭与早教公共服务中心", en: "Family & Early Education Service" },
    submittedAt: "2026-04-08",
    updatedAt: "2026-05-12",
    status: "in-review",
    officerNote: {
      zh: "已列入秋季学期第一批次分配名单，委员会将于 5 月 28 日公示结果。",
      en: "Queued in Autumn Batch 1 placement review; municipal committee publishes decisions on 28 May.",
    },
  },
  {
    id: "PCP-2026-4119",
    title: {
      zh: "2025 年度完税及无欠费官方证明",
      en: "2025 Annual Tax Clearance Certificate",
    },
    agency: { zh: "公共财政与税务档案中心", en: "Public Treasury & Tax Archive" },
    submittedAt: "2026-01-19",
    updatedAt: "2026-01-22",
    status: "archived",
    officerNote: {
      zh: "办件已结案并转入公民长期电子档案库，有效期至 2027 年 1 月。",
      en: "Procedure closed and archived in citizen vault; valid through January 2027.",
    },
  },
];

const OFFICIAL_DOCS: OfficialDocumentTile[] = [
  {
    id: "doc-transit",
    code: "ATT-2026-4655",
    title: { zh: "公共交通减免电子核准书", en: "Transit Pass Approval Attestation" },
    format: "PDF · PAdES",
    size: "248 KB",
    issuedAt: "2026-04-27",
  },
  {
    id: "doc-tax",
    code: "ATT-2025-4119",
    title: { zh: "2025 年度官方完税核验单", en: "2025 Official Tax Clearance Extract" },
    format: "PDF · PAdES",
    size: "312 KB",
    issuedAt: "2026-01-22",
  },
  {
    id: "doc-receipt",
    code: "REC-2026-4812",
    title: { zh: "电子居住证明受理回执", en: "Residence Certificate Filing Receipt" },
    format: "PDF · XML",
    size: "164 KB",
    issuedAt: "2026-05-14",
  },
];

const STATUS_META: Record<DossierStatus, { tone: DfrBadgeTone; zh: string; en: string }> = {
  "in-review": { tone: "info", zh: "审核中", en: "In Review" },
  "action-required": { tone: "warning", zh: "需补件", en: "Action Required" },
  approved: { tone: "success", zh: "已核准", en: "Approved" },
  archived: { tone: "neutral", zh: "已归档", en: "Archived" },
};

export default function FranceDsfrWorkspaceExample({ locale = "zh" }: { locale?: DfrLocale }) {
  const isZh = locale === "zh";
  const [dossiers, setDossiers] = React.useState<CitizenDossier[]>(INITIAL_DOSSIERS);
  const [statusFilter, setStatusFilter] = React.useState<FilterStatus>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("PCP-2026-4790");
  const [submittingFix, setSubmittingFix] = React.useState(false);
  const [downloadedDocId, setDownloadedDocId] = React.useState<string | null>(null);
  const [actionBanner, setActionBanner] = React.useState<string | null>(null);

  const filteredDossiers = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dossiers.filter((d) => {
      if (statusFilter !== "all" && d.status !== statusFilter) return false;
      if (!q) return true;
      return (
        d.id.toLowerCase().includes(q) ||
        d.title.zh.toLowerCase().includes(q) ||
        d.title.en.toLowerCase().includes(q) ||
        d.agency.zh.toLowerCase().includes(q) ||
        d.agency.en.toLowerCase().includes(q)
      );
    });
  }, [dossiers, statusFilter, searchQuery]);

  const counts = React.useMemo(
    () => ({
      all: dossiers.length,
      "in-review": dossiers.filter((d) => d.status === "in-review").length,
      "action-required": dossiers.filter((d) => d.status === "action-required").length,
      approved: dossiers.filter((d) => d.status === "approved").length,
      archived: dossiers.filter((d) => d.status === "archived").length,
    }),
    [dossiers]
  );

  const selectedDossier =
    filteredDossiers.find((d) => d.id === selectedId) ?? filteredDossiers[0] ?? null;

  const handleResolveSupplement = (id: string) => {
    setSubmittingFix(true);
    window.setTimeout(() => {
      setDossiers((prev) =>
        prev.map((d) =>
          d.id === id
            ? {
                ...d,
                status: "in-review",
                updatedAt: "2026-05-19",
                officerNote: {
                  zh: "补正扫描件已签收，办件已重新进入复核队列。",
                  en: "Supplementary assessment scan received. Dossier returned to active officer review.",
                },
                nextAction: undefined,
              }
            : d
        )
      );
      setSubmittingFix(false);
      setActionBanner(
        isZh
          ? `办件 ${id} 的补充证明材料已成功提交并加盖时间戳。`
          : `Supplementary document for ${id} uploaded and time-stamped.`
      );
    }, 650);
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setSearchQuery("");
  };

  const filterTabs: { id: FilterStatus; label: string; count: number }[] = [
    { id: "all", label: isZh ? "全部办件" : "All", count: counts.all },
    { id: "in-review", label: isZh ? "审核中" : "In Review", count: counts["in-review"] },
    {
      id: "action-required",
      label: isZh ? "需补件" : "Action Required",
      count: counts["action-required"],
    },
    { id: "approved", label: isZh ? "已核准" : "Approved", count: counts.approved },
    { id: "archived", label: isZh ? "已归档" : "Archived", count: counts.archived },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--dfr-bg)",
        color: "var(--dfr-ink)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <DfrPortalHeader
        locale={locale}
        serviceTitle={
          isZh ? "我的政务办件 · Mes démarches" : "Civic Dossier Tracker · Mes démarches"
        }
        serviceTagline={
          isZh
            ? "公民实时办件状态查询、补件提交与电子证明归档"
            : "Citizen procedure status, supplementary filings, and certified archive"
        }
        rightSlot={
          <div className="flex items-center gap-2">
            <DfrBadge tone="blue" className="dfr-tabular">
              CIV-7501-8842
            </DfrBadge>
          </div>
        }
      />

      <main className="mx-auto max-w-6xl space-y-7 px-4 pt-7 sm:px-6">
        {actionBanner ? (
          <DfrAlert
            tone="success"
            title={actionBanner}
            onDismiss={() => setActionBanner(null)}
            dismissLabel={isZh ? "关闭提示" : "Dismiss"}
          />
        ) : null}

        {/* Institutional 0px KPI Strip */}
        <section
          aria-label={isZh ? "办件概览统计" : "Dossier summary metrics"}
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {[
            {
              label: isZh ? "全部办件" : "Total Dossiers",
              value: counts.all,
              icon: FileCheck2,
              accent: "var(--dfr-blue)",
            },
            {
              label: isZh ? "正在审核" : "In Review",
              value: counts["in-review"],
              icon: Clock,
              accent: "var(--dfr-info)",
            },
            {
              label: isZh ? "待补正材料" : "Action Required",
              value: counts["action-required"],
              icon: FileWarning,
              accent: "var(--dfr-warning)",
            },
            {
              label: isZh ? "已核准签发" : "Approved",
              value: counts.approved,
              icon: CheckCircle2,
              accent: "var(--dfr-success)",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: "var(--dfr-bg-alt)",
                borderColor: "var(--dfr-border)",
                borderTop: `3px solid ${stat.accent}`,
              }}
              className="min-w-0 border p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--dfr-ink-muted)" }} className="text-xs font-semibold">
                  {stat.label}
                </span>
                <DfrIcon icon={stat.icon} size="xs" className="text-[var(--dfr-ink-muted)]" />
              </div>
              <p
                style={{ fontFamily: "var(--dfr-font-mono)" }}
                className="dfr-tabular mt-2 text-2xl font-bold"
              >
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Search & Status Filter Bar */}
        <section
          style={{
            backgroundColor: "var(--dfr-bg-alt)",
            borderColor: "var(--dfr-border)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <div className="grid gap-4 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-6">
              <DfrTextField
                id="dfr-dossier-search"
                label={
                  isZh ? "按编号、事项或受理机关检索" : "Search by dossier ID, procedure, or agency"
                }
                placeholder={
                  isZh ? "例如 PCP-2026-4790 或 节能补贴" : "e.g. PCP-2026-4790 or Housing"
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 md:col-span-6 md:justify-end">
              <DfrButton
                variant="tertiary"
                size="sm"
                onClick={() => setSearchQuery("ZZZ-NO-MATCH")}
              >
                {isZh ? "预览空结果恢复态" : "Preview empty state"}
              </DfrButton>
              {searchQuery || statusFilter !== "all" ? (
                <DfrButton variant="secondary" size="sm" onClick={resetFilters}>
                  <DfrIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "清空筛选" : "Clear filters"}</span>
                </DfrButton>
              ) : null}
            </div>
          </div>

          <div
            role="tablist"
            aria-label={isZh ? "按办理状态筛选" : "Filter dossiers by status"}
            className="flex flex-wrap gap-1.5"
          >
            {filterTabs.map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.id)}
                  style={{
                    backgroundColor: active ? "var(--dfr-blue)" : "var(--dfr-bg)",
                    color: active ? "var(--dfr-ink-on-blue)" : "var(--dfr-ink)",
                    borderColor: active ? "var(--dfr-blue)" : "var(--dfr-border)",
                    borderRadius: "var(--dfr-radius)",
                  }}
                  className="dfr-focus dfr-tabular inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold transition-colors duration-100"
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[11px] opacity-80">({tab.count})</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Main Dossier Table/Cards + Inspector Split OR Empty-State Recovery */}
        {filteredDossiers.length === 0 ? (
          <section
            style={{
              backgroundColor: "var(--dfr-bg-alt)",
              borderColor: "var(--dfr-border)",
              borderLeft: "4px solid var(--dfr-blue)",
            }}
            className="space-y-4 border p-6 sm:p-8"
          >
            <div className="flex items-start gap-3">
              <span
                style={{
                  backgroundColor: "var(--dfr-bg-contrast)",
                  color: "var(--dfr-blue-ink)",
                }}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center"
              >
                <DfrIcon icon={FolderArchive} size="md" />
              </span>
              <div className="min-w-0 space-y-1">
                <h2 className="text-base font-bold">
                  {isZh
                    ? "当前筛选条件下没有匹配的政务办件"
                    : "No civic dossiers match your current filters"}
                </h2>
                <p style={{ color: "var(--dfr-ink-body)" }} className="text-sm leading-relaxed">
                  {isZh
                    ? `未在「${filterTabs.find((t) => t.id === statusFilter)?.label}」分类下找到包含「${searchQuery || "当前条件"}」的记录。请重置筛选条件以恢复全部 ${dossiers.length} 条办件档案。`
                    : `Zero records found under "${filterTabs.find((t) => t.id === statusFilter)?.label}" matching "${searchQuery || "active filter"}". Reset filters to restore all ${dossiers.length} citizen dossiers.`}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <DfrButton variant="primary" onClick={resetFilters}>
                <DfrIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "恢复全部办件列表" : "Reset all filters"}</span>
              </DfrButton>
            </div>
          </section>
        ) : (
          <section className="grid gap-6 lg:grid-cols-12">
            {/* Dossier List (Desktop Table / Mobile Stacked Cards) */}
            <div className="min-w-0 lg:col-span-7">
              <div
                style={{
                  borderColor: "var(--dfr-border)",
                  backgroundColor: "var(--dfr-bg)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--dfr-bg-contrast)",
                        borderBottom: "2px solid var(--dfr-border-strong)",
                      }}
                    >
                      <th className="px-3.5 py-3 text-xs font-bold uppercase tracking-[0.04em]">
                        {isZh ? "编号与事项" : "Dossier & Procedure"}
                      </th>
                      <th className="hidden px-3.5 py-3 text-xs font-bold uppercase tracking-[0.04em] sm:table-cell">
                        {isZh ? "更新日期" : "Updated"}
                      </th>
                      <th className="px-3.5 py-3 text-right text-xs font-bold uppercase tracking-[0.04em]">
                        {isZh ? "状态" : "Status"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDossiers.map((dossier) => {
                      const active = selectedDossier?.id === dossier.id;
                      const st = STATUS_META[dossier.status];
                      return (
                        <tr
                          key={dossier.id}
                          onClick={() => setSelectedId(dossier.id)}
                          style={{
                            backgroundColor: active ? "var(--dfr-bg-blue-soft)" : "var(--dfr-bg)",
                            borderBottom: "1px solid var(--dfr-border)",
                          }}
                          className="cursor-pointer transition-colors duration-100 hover:bg-[var(--dfr-bg-alt)]"
                        >
                          <td className="px-3.5 py-3.5 align-top">
                            <p
                              style={{
                                color: "var(--dfr-blue-ink)",
                                fontFamily: "var(--dfr-font-mono)",
                              }}
                              className="dfr-tabular text-xs font-bold"
                            >
                              {dossier.id}
                            </p>
                            <p className="mt-0.5 text-sm font-bold leading-snug">
                              {isZh ? dossier.title.zh : dossier.title.en}
                            </p>
                            <p style={{ color: "var(--dfr-ink-muted)" }} className="mt-0.5 text-xs">
                              {isZh ? dossier.agency.zh : dossier.agency.en}
                            </p>
                          </td>
                          <td
                            style={{
                              color: "var(--dfr-ink-body)",
                              fontFamily: "var(--dfr-font-mono)",
                            }}
                            className="dfr-tabular hidden px-3.5 py-3.5 align-top text-xs sm:table-cell"
                          >
                            {dossier.updatedAt}
                          </td>
                          <td className="px-3.5 py-3.5 text-right align-top">
                            <DfrBadge tone={st.tone}>{isZh ? st.zh : st.en}</DfrBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Selected Dossier Inspector */}
            {selectedDossier ? (
              <aside className="min-w-0 lg:col-span-5">
                <DfrCallout
                  accent={selectedDossier.status === "action-required" ? "red" : "blue"}
                  title={isZh ? selectedDossier.title.zh : selectedDossier.title.en}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          color: "var(--dfr-ink-muted)",
                          fontFamily: "var(--dfr-font-mono)",
                        }}
                        className="dfr-tabular text-xs font-semibold"
                      >
                        {selectedDossier.id}
                      </span>
                      <DfrBadge tone={STATUS_META[selectedDossier.status].tone}>
                        {isZh
                          ? STATUS_META[selectedDossier.status].zh
                          : STATUS_META[selectedDossier.status].en}
                      </DfrBadge>
                    </div>

                    <p>{isZh ? selectedDossier.officerNote.zh : selectedDossier.officerNote.en}</p>

                    <dl
                      style={{ borderColor: "var(--dfr-border)" }}
                      className="grid grid-cols-2 gap-3 border-t pt-3 text-xs"
                    >
                      <div>
                        <dt style={{ color: "var(--dfr-ink-muted)" }}>
                          {isZh ? "受理机关" : "Handling Agency"}
                        </dt>
                        <dd style={{ color: "var(--dfr-ink)" }} className="mt-0.5 font-semibold">
                          {isZh ? selectedDossier.agency.zh : selectedDossier.agency.en}
                        </dd>
                      </div>
                      <div>
                        <dt style={{ color: "var(--dfr-ink-muted)" }}>
                          {isZh ? "提交 / 更新" : "Filed / Updated"}
                        </dt>
                        <dd
                          style={{ color: "var(--dfr-ink)", fontFamily: "var(--dfr-font-mono)" }}
                          className="dfr-tabular mt-0.5 font-semibold"
                        >
                          {selectedDossier.submittedAt} / {selectedDossier.updatedAt}
                        </dd>
                      </div>
                    </dl>

                    {selectedDossier.status === "action-required" && selectedDossier.nextAction ? (
                      <div className="pt-2">
                        <DfrButton
                          variant="primary"
                          loading={submittingFix}
                          onClick={() => handleResolveSupplement(selectedDossier.id)}
                          className="w-full sm:w-auto"
                        >
                          {!submittingFix ? <DfrIcon icon={Upload} size="xs" /> : null}
                          <span>
                            {isZh ? selectedDossier.nextAction.zh : selectedDossier.nextAction.en}
                          </span>
                        </DfrButton>
                      </div>
                    ) : null}
                  </div>
                </DfrCallout>
              </aside>
            ) : null}
          </section>
        )}

        {/* Official Certified Document Download Tiles (Tuiles) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p
                style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                className="text-xs font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "ATTESTATIONS · 官方电子证明下载" : "ATTESTATIONS · CERTIFIED DOCUMENTS"}
              </p>
              <h2 className="text-lg font-extrabold">
                {isZh ? "可下载电子签章文件" : "Verified Downloadable Attestations"}
              </h2>
            </div>
            {downloadedDocId ? (
              <DfrBadge tone="success">
                {isZh ? `已准备下载 ${downloadedDocId}` : `Prepared ${downloadedDocId}`}
              </DfrBadge>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {OFFICIAL_DOCS.map((doc) => {
              const isDownloaded = downloadedDocId === doc.code;
              return (
                <div key={doc.id} className="dfr-tile flex min-w-0 flex-col justify-between p-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          color: "var(--dfr-ink-muted)",
                          fontFamily: "var(--dfr-font-mono)",
                        }}
                        className="dfr-tabular text-[11px] font-semibold"
                      >
                        {doc.code}
                      </span>
                      <DfrBadge tone="neutral">{doc.format}</DfrBadge>
                    </div>
                    <h3 className="text-sm font-bold leading-snug">
                      {isZh ? doc.title.zh : doc.title.en}
                    </h3>
                    <p
                      style={{
                        color: "var(--dfr-ink-muted)",
                        fontFamily: "var(--dfr-font-mono)",
                      }}
                      className="dfr-tabular text-xs"
                    >
                      {doc.size} · {doc.issuedAt}
                    </p>
                  </div>

                  <div className="mt-4">
                    <DfrButton
                      variant={isDownloaded ? "secondary" : "tertiary"}
                      size="sm"
                      onClick={() => setDownloadedDocId(doc.code)}
                      className="w-full"
                    >
                      <DfrIcon icon={isDownloaded ? CheckCircle2 : Download} size="xs" />
                      <span>
                        {isDownloaded
                          ? isZh
                            ? "已下载电子件"
                            : "Downloaded"
                          : isZh
                            ? "下载签章 PDF"
                            : "Download PDF"}
                      </span>
                    </DfrButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
