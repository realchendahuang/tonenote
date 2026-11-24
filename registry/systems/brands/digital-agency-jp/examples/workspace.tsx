import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  FileText,
  FolderSearch,
  RefreshCw,
  Search,
} from "lucide-react";
import * as React from "react";
import {
  CivicDeskMark,
  DjpBanner,
  DjpBreadcrumb,
  DjpButton,
  DjpCard,
  DjpIcon,
  DjpTag,
  type DjpTagTone,
} from "../primitives";

type DossierStatus = "reviewing" | "action" | "issued" | "withdrawn";

interface ResidentDossier {
  id: string;
  title: { zh: string; en: string };
  ward: { zh: string; en: string };
  submittedAt: string;
  status: DossierStatus;
  fee: string;
  delivery: { zh: string; en: string };
  note: { zh: string; en: string };
  actionHint?: { zh: string; en: string };
}

const INITIAL_DOSSIERS: ResidentDossier[] = [
  {
    id: "MIR-2026-0419",
    title: {
      zh: "住民票电子副本（全户成员）",
      en: "Resident Registration Certificate (Household)",
    },
    ward: { zh: "未来市中央区役所 · 第 2 窗口", en: "Mirai Central Ward Office · Counter 2" },
    submittedAt: "2026-04-19 09:14",
    status: "issued",
    fee: "¥300",
    delivery: { zh: "电子签章 PDF（已可下载）", en: "Digitally Sealed PDF (Ready)" },
    note: {
      zh: "已加盖未来市电子印章，在线核验编号有效期为 90 天。",
      en: "Sealed with Mirai Municipal digital timestamp; verification code remains valid for 90 days.",
    },
  },
  {
    id: "MIR-2026-0412",
    title: { zh: "跨区迁入地址变更登记", en: "Inter-District Address Relocation Notice" },
    ward: { zh: "未来市港区政务支所", en: "Mirai Minato Harbor Branch" },
    submittedAt: "2026-04-16 14:38",
    status: "action",
    fee: "¥0",
    delivery: { zh: "在线审核 + 窗口确认", en: "Online Review + Ward Desk" },
    note: {
      zh: "需要补充确认新居所楼栋与室号，提交补正后 1 个工作日内办结。",
      en: "Apartment unit number requires confirmation. Resolves within 1 business day after update.",
    },
    actionHint: {
      zh: "请确认「新地址楼栋与室号」信息并点击提交补正。",
      en: "Confirm your apartment unit number and submit the supplement.",
    },
  },
  {
    id: "MIR-2026-0408",
    title: { zh: "令和 7 年度住民税课税证明", en: "FY2025 Municipal Tax Certificate" },
    ward: { zh: "未来市税务公共数据室", en: "Mirai Municipal Tax Office" },
    submittedAt: "2026-04-14 11:02",
    status: "reviewing",
    fee: "¥200",
    delivery: { zh: "电子签章 PDF", en: "Digitally Sealed PDF" },
    note: {
      zh: "正在核对上年度年末调整数据，预计今日 17:00 前完成签发。",
      en: "Cross-checking year-end tax adjustment records. Expected issuance today by 17:00.",
    },
  },
  {
    id: "MIR-2026-0391",
    title: { zh: "儿童补贴收款账户变更", en: "Childcare Allowance Bank Account Update" },
    ward: { zh: "未来市家庭支援服务科", en: "Mirai Family Support Bureau" },
    submittedAt: "2026-03-28 16:45",
    status: "issued",
    fee: "¥0",
    delivery: { zh: "系统自动生效", en: "Applied Automatically" },
    note: {
      zh: "新银行账号已核验生效，将从下月 10 日起按新账户发放。",
      en: "Verified bank account active; payouts switch starting the 10th of next month.",
    },
  },
  {
    id: "MIR-2026-0377",
    title: { zh: "纸质印鉴证明邮寄申请", en: "Paper Seal Registration Mail Request" },
    ward: { zh: "未来市中央区役所 · 邮寄组", en: "Mirai Central Ward · Mail Desk" },
    submittedAt: "2026-03-19 08:50",
    status: "withdrawn",
    fee: "¥0",
    delivery: { zh: "已由申请人撤回", en: "Withdrawn by Applicant" },
    note: {
      zh: "申请人已改用电子证明渠道，原纸质邮寄申请已归档撤回。",
      en: "Applicant switched to electronic certificate delivery; mail request archived.",
    },
  },
];

const STATUS_META: Record<DossierStatus, { tone: DjpTagTone; label: { zh: string; en: string } }> =
  {
    reviewing: { tone: "info", label: { zh: "审核中", en: "In Review" } },
    action: { tone: "warning", label: { zh: "待补正", en: "Action Needed" } },
    issued: { tone: "success", label: { zh: "已签发", en: "Issued" } },
    withdrawn: { tone: "neutral", label: { zh: "已撤回", en: "Withdrawn" } },
  };

export default function DigitalAgencyJpWorkspaceExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [dossiers, setDossiers] = React.useState<ResidentDossier[]>(INITIAL_DOSSIERS);
  const [statusFilter, setStatusFilter] = React.useState<"all" | DossierStatus>("all");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("MIR-2026-0412");
  const [downloadedId, setDownloadedId] = React.useState<string | null>(null);
  const [submittingFix, setSubmittingFix] = React.useState(false);

  const normalized = search.trim().toLowerCase();
  const visibleDossiers = dossiers.filter((d) => {
    const matchesStatus = statusFilter === "all" || d.status === statusFilter;
    const matchesQuery =
      !normalized ||
      d.id.toLowerCase().includes(normalized) ||
      d.title.zh.toLowerCase().includes(normalized) ||
      d.title.en.toLowerCase().includes(normalized) ||
      d.ward.zh.toLowerCase().includes(normalized) ||
      d.ward.en.toLowerCase().includes(normalized);
    return matchesStatus && matchesQuery;
  });

  const selected = visibleDossiers.find((d) => d.id === selectedId) ?? visibleDossiers[0] ?? null;

  const counts = {
    all: dossiers.length,
    reviewing: dossiers.filter((d) => d.status === "reviewing").length,
    action: dossiers.filter((d) => d.status === "action").length,
    issued: dossiers.filter((d) => d.status === "issued").length,
    withdrawn: dossiers.filter((d) => d.status === "withdrawn").length,
  };

  const resetFilters = () => {
    setStatusFilter("all");
    setSearch("");
  };

  const handleResolveAction = (id: string) => {
    setSubmittingFix(true);
    window.setTimeout(() => {
      setDossiers((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: "reviewing",
                note: {
                  zh: "补正材料（楼栋室号 4F-402）已提交，系统已转入优先审核队列。",
                  en: "Supplement (Unit 4F-402) submitted and placed in priority review.",
                },
                actionHint: undefined,
              }
            : item
        )
      );
      setSubmittingFix(false);
    }, 350);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className="djp-body min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Breadcrumb */}
        <DjpBreadcrumb
          ariaLabel={isZh ? "当前位置" : "Breadcrumb"}
          items={[
            { label: isZh ? "未来市首页" : "Mirai Home" },
            { label: isZh ? "我的门户" : "My Portal" },
            { label: isZh ? "办件进度与证明箱" : "Procedures & Vault" },
          ]}
        />

        {/* Top Workspace Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-[var(--djp-border)] pb-5 sm:flex-row sm:items-end">
          <div className="flex min-w-0 items-start gap-3">
            <CivicDeskMark className="mt-0.5 h-9 w-9" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--djp-blue)" }}
                  className="text-xs font-extrabold tracking-[0.04em] uppercase"
                >
                  {isZh
                    ? "未来市デジタル窓口 · 个人办件台"
                    : "MIRAI MUNICIPAL DESK · RESIDENT VAULT"}
                </span>
                <DjpTag tone="info">ID: MIR-8841-2026</DjpTag>
              </div>
              <h1
                style={{ lineHeight: "var(--djp-leading-heading)" }}
                className="mt-1 text-2xl font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "我的办件进度与电子证明箱" : "My Procedures & Certificate Vault"}
              </h1>
            </div>
          </div>

          {/* Compact Tabular KPI Strip */}
          <div className="djp-tabular grid grid-cols-3 gap-2">
            {[
              {
                label: isZh ? "待补正" : "Action",
                value: counts.action,
                accent: "var(--djp-warning-ink)",
              },
              {
                label: isZh ? "审核中" : "Review",
                value: counts.reviewing,
                accent: "var(--djp-blue)",
              },
              {
                label: isZh ? "已签发" : "Issued",
                value: counts.issued,
                accent: "var(--djp-success-ink)",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderColor: "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="min-w-[82px] border px-3 py-2 text-center"
              >
                <div
                  style={{ color: kpi.accent, fontFamily: "var(--djp-font-mono)" }}
                  className="text-lg leading-none font-extrabold"
                >
                  {kpi.value}
                </div>
                <div
                  style={{ color: "var(--djp-ink-muted)" }}
                  className="mt-1 text-[11px] font-bold"
                >
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>
        </header>

        {/* Filter & Search Bar */}
        <DjpCard subtle className="space-y-3 p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Status filter">
              {(
                [
                  { id: "all", zh: `全部 (${counts.all})`, en: `All (${counts.all})` },
                  {
                    id: "action",
                    zh: `待补正 (${counts.action})`,
                    en: `Action (${counts.action})`,
                  },
                  {
                    id: "reviewing",
                    zh: `审核中 (${counts.reviewing})`,
                    en: `Reviewing (${counts.reviewing})`,
                  },
                  {
                    id: "issued",
                    zh: `已签发 (${counts.issued})`,
                    en: `Issued (${counts.issued})`,
                  },
                  {
                    id: "withdrawn",
                    zh: `已撤回 (${counts.withdrawn})`,
                    en: `Withdrawn (${counts.withdrawn})`,
                  },
                ] as const
              ).map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatusFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--djp-blue)" : "var(--djp-bg-card)",
                      color: active ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                      borderColor: active ? "var(--djp-blue)" : "var(--djp-border)",
                      borderRadius: "var(--djp-radius-md)",
                    }}
                    className="djp-focus djp-tabular min-h-[38px] cursor-pointer border px-3 py-1.5 text-xs font-bold"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-0 sm:w-72">
              <Search
                size={15}
                style={{ color: "var(--djp-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label={
                  isZh ? "按受理号或证明名称搜索" : "Search by dossier ID or certificate title"
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isZh ? "搜索受理号（如 MIR-2026）…" : "Search ID (e.g. MIR-2026)…"}
                style={{
                  backgroundColor: "var(--djp-bg-card)",
                  borderColor: "var(--djp-border-strong)",
                  borderRadius: "var(--djp-radius-md)",
                  color: "var(--djp-ink)",
                }}
                className="djp-focus min-h-[40px] w-full border pr-3 pl-9 text-xs font-medium outline-none"
              />
            </div>
          </div>
        </DjpCard>

        {/* Empty-State Recovery */}
        {visibleDossiers.length === 0 ? (
          <DjpCard className="p-8 text-center">
            <div className="mx-auto max-w-md space-y-3">
              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  color: "var(--djp-blue)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="mx-auto inline-flex h-12 w-12 items-center justify-center"
              >
                <DjpIcon icon={FolderSearch} size="lg" />
              </div>
              <h2 className="text-base font-extrabold">
                {isZh ? "当前筛选条件下暂无匹配办件" : "No matching resident procedures found"}
              </h2>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                {isZh
                  ? "可能是受理编号拼写不同或状态分组较窄。您可以一键重置筛选条件以恢复查看全部 5 条居民办件记录。"
                  : "No filings match your active status filter or search query. Reset filters to restore all 5 resident applications."}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <DjpButton variant="primary" size="sm" onClick={resetFilters}>
                  <DjpIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "重置筛选并恢复列表" : "Reset Filters & Restore"}</span>
                </DjpButton>
                <DjpButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setStatusFilter("all");
                    setSearch("MIR-2026-0419");
                  }}
                >
                  {isZh ? "定位已签发证明" : "Jump to Issued PDF"}
                </DjpButton>
              </div>
            </div>
          </DjpCard>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-12">
            {/* Left List */}
            <div className="min-w-0 space-y-2.5 lg:col-span-7">
              {visibleDossiers.map((item) => {
                const isSelected = selected?.id === item.id;
                const meta = STATUS_META[item.status];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    style={{
                      backgroundColor: isSelected ? "var(--djp-blue-soft)" : "var(--djp-bg-card)",
                      borderColor: isSelected ? "var(--djp-blue)" : "var(--djp-border)",
                      borderRadius: "var(--djp-radius-lg)",
                    }}
                    className="djp-focus flex w-full min-w-0 cursor-pointer flex-col gap-2.5 border-2 p-4 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          fontFamily: "var(--djp-font-mono)",
                          color: "var(--djp-ink-muted)",
                        }}
                        className="djp-tabular text-xs font-bold"
                      >
                        {item.id}
                      </span>
                      <DjpTag tone={meta.tone}>{meta.label[locale]}</DjpTag>
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm leading-snug font-extrabold">
                        {item.title[locale]}
                      </div>
                      <div style={{ color: "var(--djp-ink-secondary)" }} className="mt-0.5 text-xs">
                        {item.ward[locale]}
                      </div>
                    </div>
                    <div
                      style={{ color: "var(--djp-ink-muted)" }}
                      className="djp-tabular flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <span className="inline-flex items-center gap-1">
                        <DjpIcon icon={Clock} size="xs" />
                        <span>{item.submittedAt}</span>
                      </span>
                      <span className="font-bold text-[var(--djp-ink)]">{item.fee}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Detail Inspector */}
            {selected ? (
              <DjpCard elevated className="djp-step-reveal space-y-4 p-5 lg:col-span-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-blue)" }}
                    className="djp-tabular text-xs font-extrabold"
                  >
                    {selected.id}
                  </span>
                  <DjpTag tone={STATUS_META[selected.status].tone}>
                    {STATUS_META[selected.status].label[locale]}
                  </DjpTag>
                </div>

                <div className="space-y-1">
                  <h2 className="text-lg leading-snug font-extrabold">{selected.title[locale]}</h2>
                  <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                    {selected.ward[locale]}
                  </p>
                </div>

                {selected.actionHint ? (
                  <DjpBanner
                    tone="warning"
                    title={isZh ? "需要您补充确认信息" : "Action required from applicant"}
                  >
                    {selected.actionHint[locale]}
                  </DjpBanner>
                ) : null}

                <dl
                  style={{
                    backgroundColor: "var(--djp-bg-subtle)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="djp-tabular space-y-2.5 p-4 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: "var(--djp-ink-muted)" }}>
                      {isZh ? "提交时间" : "Submitted"}
                    </dt>
                    <dd className="font-bold">{selected.submittedAt}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: "var(--djp-ink-muted)" }}>
                      {isZh ? "交付方式" : "Delivery"}
                    </dt>
                    <dd className="font-bold">{selected.delivery[locale]}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt style={{ color: "var(--djp-ink-muted)" }}>{isZh ? "实缴费用" : "Fee"}</dt>
                    <dd className="font-bold">{selected.fee}</dd>
                  </div>
                </dl>

                <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                  {selected.note[locale]}
                </p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  {selected.status === "action" ? (
                    <DjpButton
                      variant="primary"
                      loading={submittingFix}
                      onClick={() => handleResolveAction(selected.id)}
                      className="w-full sm:w-auto"
                    >
                      <DjpIcon icon={AlertTriangle} size="xs" />
                      <span>
                        {submittingFix
                          ? isZh
                            ? "正在提交补正…"
                            : "Submitting supplement…"
                          : isZh
                            ? "确认楼栋 4F-402 并提交补正"
                            : "Confirm Unit 4F-402 & Submit"}
                      </span>
                    </DjpButton>
                  ) : null}

                  {selected.status === "issued" ? (
                    <DjpButton
                      variant="primary"
                      onClick={() => setDownloadedId(selected.id)}
                      className="w-full sm:w-auto"
                    >
                      <DjpIcon
                        icon={downloadedId === selected.id ? CheckCircle2 : Download}
                        size="xs"
                      />
                      <span>
                        {downloadedId === selected.id
                          ? isZh
                            ? "已导出电子证明 PDF"
                            : "Sealed PDF Downloaded"
                          : isZh
                            ? "下载电子签章 PDF"
                            : "Download Sealed PDF"}
                      </span>
                    </DjpButton>
                  ) : null}

                  {selected.status === "reviewing" ? (
                    <div
                      style={{
                        backgroundColor: "var(--djp-info-soft)",
                        color: "var(--djp-info-ink)",
                        borderRadius: "var(--djp-radius-md)",
                      }}
                      className="flex w-full items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
                    >
                      <DjpIcon icon={FileCheck2} size="sm" />
                      <span>
                        {isZh
                          ? "受理部门正在审核中，签发后将自动发送短信与邮件通知。"
                          : "Under administrative review. SMS and email alerts trigger automatically on issuance."}
                      </span>
                    </div>
                  ) : null}

                  {selected.status === "withdrawn" ? (
                    <div
                      style={{
                        backgroundColor: "var(--djp-bg-subtle)",
                        color: "var(--djp-ink-muted)",
                        borderRadius: "var(--djp-radius-md)",
                      }}
                      className="flex w-full items-center gap-2 px-3.5 py-2.5 text-xs font-bold"
                    >
                      <DjpIcon icon={FileText} size="sm" />
                      <span>
                        {isZh
                          ? "该办件已归档，仅供历史备查。"
                          : "Archived for your personal history."}
                      </span>
                    </div>
                  ) : null}
                </div>
              </DjpCard>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
