import {
  BellRing,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  FolderTree,
  Layers,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import * as React from "react";
import {
  DingSparkMark,
  DtApprovalStatus,
  DtButton,
  DtIcon,
  DtInput,
  DtReadReceiptBadge,
  type DtApprovalState,
} from "../primitives";

type DeptId = "all" | "rd" | "sales" | "finance" | "hr";
type AppTileId = "attendance" | "oa" | "hr" | "expense" | "calendar" | "lowcode";

interface DepartmentNode {
  id: DeptId;
  zh: string;
  en: string;
  headcount: number;
  lead: { zh: string; en: string };
  attendancePct: string;
}

interface ApprovalStep {
  role: { zh: string; en: string };
  person: { zh: string; en: string };
  done: boolean;
  current?: boolean;
}

interface ApprovalTicket {
  id: string;
  dept: Exclude<DeptId, "all">;
  type: { zh: string; en: string };
  title: { zh: string; en: string };
  applicant: { zh: string; en: string; initials: string };
  amount?: string;
  submittedAt: string;
  summary: { zh: string; en: string };
  status: DtApprovalState;
  readCount: number;
  totalReaders: number;
  dingCount: number;
  transferredTo?: string;
  steps: ApprovalStep[];
}

const DEPARTMENTS: DepartmentNode[] = [
  {
    id: "all",
    zh: "星海数科集团（全部）",
    en: "Xinghai Group (All)",
    headcount: 428,
    lead: { zh: "林致远", en: "Zhiyuan Lin" },
    attendancePct: "97.6%",
  },
  {
    id: "rd",
    zh: "产品研发中心",
    en: "Product & R&D",
    headcount: 164,
    lead: { zh: "陈明远", en: "Mingyuan Chen" },
    attendancePct: "98.2%",
  },
  {
    id: "sales",
    zh: "华东大区销售部",
    en: "East China Sales",
    headcount: 92,
    lead: { zh: "许嘉怡", en: "Jiayi Xu" },
    attendancePct: "95.7%",
  },
  {
    id: "finance",
    zh: "财务与供应链",
    en: "Finance & Supply",
    headcount: 58,
    lead: { zh: "周宁", en: "Ning Zhou" },
    attendancePct: "99.1%",
  },
  {
    id: "hr",
    zh: "行政与智能人事",
    en: "HR & Workplace",
    headcount: 46,
    lead: { zh: "苏婉清", en: "Wanqing Su" },
    attendancePct: "98.9%",
  },
];

const INITIAL_TICKETS: ApprovalTicket[] = [
  {
    id: "OA-2026-0842",
    dept: "rd",
    type: { zh: "采购审批", en: "Procurement" },
    title: { zh: "Q4 华东集群 GPU 推理节点扩容申请", en: "Q4 East Cluster GPU Node Expansion" },
    applicant: { zh: "陈明远", en: "Mingyuan Chen", initials: "陈" },
    amount: "¥128,000",
    submittedAt: "09:42",
    summary: {
      zh: "用于双十一大促峰值期间 AI 助理低延迟推理扩容，含 3 个月弹性包年折扣。",
      en: "Peak-season inference capacity expansion for enterprise AI Assistant with 3-month committed discount.",
    },
    status: "pending",
    readCount: 3,
    totalReaders: 4,
    dingCount: 0,
    steps: [
      { role: { zh: "发起申请", en: "Submitted" }, person: { zh: "陈明远", en: "M. Chen" }, done: true },
      { role: { zh: "研发负责人", en: "R&D VP" }, person: { zh: "林致远", en: "Z. Lin" }, done: true },
      { role: { zh: "财务复核", en: "Finance" }, person: { zh: "周宁（待审批）", en: "N. Zhou (Now)" }, done: false, current: true },
      { role: { zh: "采购归档", en: "Archive" }, person: { zh: "供应链组", en: "Supply Ops" }, done: false },
    ],
  },
  {
    id: "OA-2026-0839",
    dept: "sales",
    type: { zh: "费用报销", en: "Expense" },
    title: { zh: "华东工业客户峰会场地与差旅预算", en: "East China Customer Summit Budget" },
    applicant: { zh: "许嘉怡", en: "Jiayi Xu", initials: "许" },
    amount: "¥46,500",
    submittedAt: "09:15",
    summary: {
      zh: "涵盖杭州国际会议厅租赁、120 位制造业 CIO 签到大屏及华东区团队差旅。",
      en: "Covers Hangzhou conference venue, check-in display for 120 manufacturing CIOs, and regional travel.",
    },
    status: "urgent",
    readCount: 2,
    totalReaders: 4,
    dingCount: 1,
    steps: [
      { role: { zh: "发起申请", en: "Submitted" }, person: { zh: "许嘉怡", en: "J. Xu" }, done: true },
      { role: { zh: "大区审核", en: "Region Lead" }, person: { zh: "我（当前节点）", en: "You (Current)" }, done: false, current: true },
      { role: { zh: "财务出纳", en: "Treasury" }, person: { zh: "周宁", en: "N. Zhou" }, done: false },
    ],
  },
  {
    id: "OA-2026-0835",
    dept: "finance",
    type: { zh: "合同用印", en: "Contract Seal" },
    title: { zh: "年度信息安全等保三级复测服务合同", en: "Annual Security Compliance Audit Contract" },
    applicant: { zh: "周宁", en: "Ning Zhou", initials: "周" },
    amount: "¥85,000",
    submittedAt: "昨天 17:30",
    summary: {
      zh: "法务条款已通过比对，申请加盖企业电子公章并同步至法务归档库。",
      en: "Legal review completed; requesting corporate e-seal and archive sync.",
    },
    status: "approved",
    readCount: 4,
    totalReaders: 4,
    dingCount: 0,
    steps: [
      { role: { zh: "发起申请", en: "Submitted" }, person: { zh: "周宁", en: "N. Zhou" }, done: true },
      { role: { zh: "法务合规", en: "Legal" }, person: { zh: "法务组", en: "Legal Ops" }, done: true },
      { role: { zh: "电子用印", en: "E-Seal" }, person: { zh: "已完成", en: "Completed" }, done: true },
    ],
  },
  {
    id: "OA-2026-0831",
    dept: "hr",
    type: { zh: "人事入职", en: "Onboarding" },
    title: { zh: "11 月新入职 6 位研发工程师办公设备申领", en: "Nov Cohort (6 Engineers) Laptop Provisioning" },
    applicant: { zh: "苏婉清", en: "Wanqing Su", initials: "苏" },
    amount: "¥72,000",
    submittedAt: "昨天 14:10",
    summary: {
      zh: "自动关联智能人事入职名单，包含开发本、工牌门禁与企业钉钉账号预开通。",
      en: "Linked to Smart HR onboarding roster with laptops, office badges, and DingTalk account pre-provisioning.",
    },
    status: "pending",
    readCount: 3,
    totalReaders: 3,
    dingCount: 0,
    steps: [
      { role: { zh: "人事发起", en: "HR Init" }, person: { zh: "苏婉清", en: "W. Su" }, done: true },
      { role: { zh: "IT 资产", en: "IT Ops" }, person: { zh: "我（待确认）", en: "You (Review)" }, done: false, current: true },
      { role: { zh: "行政发放", en: "Dispatch" }, person: { zh: "行政部", en: "Workplace" }, done: false },
    ],
  },
];

export default function DingTalkWorkbench({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedDept, setSelectedDept] = React.useState<DeptId>("all");
  const [activeTile, setActiveTile] = React.useState<AppTileId>("oa");
  const [statusFilter, setStatusFilter] = React.useState<"all" | "pending" | "approved" | "rejected">("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [tickets, setTickets] = React.useState<ApprovalTicket[]>(INITIAL_TICKETS);
  const [clockedIn, setClockedIn] = React.useState(true);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [showNewForm, setShowNewForm] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newAmount, setNewAmount] = React.useState("¥12,000");

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const pendingCount = tickets.filter((t) => t.status === "pending" || t.status === "urgent").length;

  const updateTicketStatus = (id: string, next: DtApprovalState) => {
    setTickets((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const updatedSteps = t.steps.map((s) =>
          next === "approved" ? { ...s, done: true, current: false } : { ...s, current: false }
        );
        return {
          ...t,
          status: next,
          transferredTo: next === "transferred" ? (isZh ? "陈明远" : "Mingyuan Chen") : undefined,
          steps: next === "pending" ? INITIAL_TICKETS.find((x) => x.id === id)?.steps ?? t.steps : updatedSteps,
        };
      })
    );

    if (next === "approved") {
      showToast(isZh ? `审批单 ${id} 已通过并通知申请人` : `Ticket ${id} approved and applicant notified`);
    } else if (next === "rejected") {
      showToast(isZh ? `审批单 ${id} 已驳回` : `Ticket ${id} rejected`);
    } else if (next === "transferred") {
      showToast(isZh ? `审批单 ${id} 已转交陈明远处理` : `Ticket ${id} transferred to Mingyuan Chen`);
    }
  };

  const triggerDingNudge = (id: string) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              dingCount: t.dingCount + 1,
              status: t.status === "pending" ? "urgent" : t.status,
              readCount: Math.min(t.totalReaders, t.readCount + 1),
            }
          : t
      )
    );
    showToast(isZh ? `已向 ${id} 当前审批节点发送 DING 加急提醒` : `Urgent DING nudge sent for ${id}`);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTitle.trim();
    if (!clean) return;
    const dept: Exclude<DeptId, "all"> = selectedDept === "all" ? "rd" : selectedDept;
    const id = `OA-2026-0${843 + tickets.length}`;
    const created: ApprovalTicket = {
      id,
      dept,
      type: { zh: "通用审批", en: "General OA" },
      title: { zh: clean, en: clean },
      applicant: { zh: "我（当前账号）", en: "You", initials: "我" },
      amount: newAmount.trim() || undefined,
      submittedAt: isZh ? "刚刚" : "Just now",
      summary: {
        zh: "通过工作台快速发起，已自动关联所属部门审批链。",
        en: "Created via Workbench quick action with department routing attached.",
      },
      status: "pending",
      readCount: 1,
      totalReaders: 3,
      dingCount: 0,
      steps: [
        { role: { zh: "发起申请", en: "Submitted" }, person: { zh: "我", en: "You" }, done: true },
        { role: { zh: "部门负责人", en: "Dept Lead" }, person: { zh: "待审批", en: "Pending" }, done: false, current: true },
        { role: { zh: "归档执行", en: "Complete" }, person: { zh: "系统归档", en: "Archive" }, done: false },
      ],
    };
    setTickets((prev) => [created, ...prev]);
    setNewTitle("");
    setShowNewForm(false);
    showToast(isZh ? `已新建审批单 ${id}` : `Created OA ticket ${id}`);
  };

  const activeDeptNode = DEPARTMENTS.find((d) => d.id === selectedDept) ?? DEPARTMENTS[0];

  const filteredTickets = tickets.filter((t) => {
    if (selectedDept !== "all" && t.dept !== selectedDept) return false;
    if (statusFilter === "pending" && t.status !== "pending" && t.status !== "urgent") return false;
    if (statusFilter === "approved" && t.status !== "approved") return false;
    if (statusFilter === "rejected" && t.status !== "rejected") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        t.id.toLowerCase().includes(q) ||
        t.title.zh.toLowerCase().includes(q) ||
        t.title.en.toLowerCase().includes(q) ||
        t.applicant.zh.toLowerCase().includes(q) ||
        t.applicant.en.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const appTiles: Array<{
    id: AppTileId;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    zh: string;
    en: string;
    meta: string;
    tone: "blue" | "green" | "amber";
  }> = [
    {
      id: "attendance",
      icon: Clock,
      zh: "考勤打卡",
      en: "Attendance",
      meta: clockedIn ? (isZh ? "08:56 已打卡" : "08:56 In") : isZh ? "待打卡" : "Not In",
      tone: "green",
    },
    {
      id: "oa",
      icon: FileCheck2,
      zh: "OA 审批",
      en: "OA Approval",
      meta: isZh ? `${pendingCount} 条待办` : `${pendingCount} pending`,
      tone: "blue",
    },
    {
      id: "hr",
      icon: Users,
      zh: "智能人事",
      en: "Smart HR",
      meta: isZh ? "6 人待入职" : "6 onboarding",
      tone: "blue",
    },
    {
      id: "expense",
      icon: Receipt,
      zh: "费用报销",
      en: "Expense",
      meta: "¥46.5K",
      tone: "amber",
    },
    {
      id: "calendar",
      icon: Calendar,
      zh: "日程会议",
      en: "Calendar",
      meta: isZh ? "14:00 评审" : "14:00 Review",
      tone: "blue",
    },
    {
      id: "lowcode",
      icon: Layers,
      zh: "宜搭低代码",
      en: "Low-Code",
      meta: isZh ? "12 个应用" : "12 apps",
      tone: "green",
    },
  ];

  return (
    <div
      className="flex min-h-[700px] flex-col pb-24"
      style={{
        backgroundColor: "var(--dt-bg-canvas)",
        color: "var(--dt-ink)",
        fontFamily: "var(--dt-font-sans)",
      }}
    >
      {/* Top Enterprise Workbench Bar */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--dt-bg-canvas)",
          borderColor: "var(--dt-border)",
        }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <DingSparkMark className="h-6 w-6" />
            <span className="text-[15px] font-semibold tracking-[-0.015em]">
              {isZh ? "工作台" : "Workbench"}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[12px] font-medium"
            style={{
              borderRadius: "var(--dt-radius-pill)",
              backgroundColor: "var(--dt-bg-surface)",
              border: "1px solid var(--dt-border)",
              color: "var(--dt-ink-secondary)",
            }}
          >
            <DtIcon icon={Building2} size="xs" />
            <span>{isZh ? "星海数科（杭州）" : "Xinghai Tech HQ"}</span>
            <span style={{ color: "var(--dt-success-ink)" }}>
              <DtIcon icon={ShieldCheck} size="xs" />
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="dt-field-ring flex h-8 w-52 items-center gap-2 px-2.5 sm:w-64"
            style={{
              borderRadius: "var(--dt-radius-sm)",
              backgroundColor: "var(--dt-bg-surface)",
              border: "1px solid var(--dt-border)",
            }}
          >
            <span style={{ color: "var(--dt-ink-muted)" }}>
              <DtIcon icon={Search} size="xs" />
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isZh ? "搜索审批单号或发起人…" : "Search OA tickets…"}
              aria-label={isZh ? "搜索审批单" : "Search OA tickets"}
              className="min-w-0 flex-1 bg-transparent text-[12.5px] focus:outline-none"
              style={{ color: "var(--dt-ink)" }}
            />
          </div>

          <DtButton
            variant="primary"
            size="sm"
            onClick={() => setShowNewForm((v) => !v)}
          >
            <DtIcon icon={showNewForm ? X : Plus} size="xs" />
            <span>{showNewForm ? (isZh ? "收起表单" : "Close") : isZh ? "发起审批" : "New OA"}</span>
          </DtButton>
        </div>
      </header>

      {/* Main Split: Left Org-Chart Rail + Right Workbench & OA Queue */}
      <div className="flex min-h-0 flex-1">
        {/* Enterprise Org-Chart Sidebar Rail */}
        <aside
          className="hidden w-[248px] shrink-0 flex-col justify-between border-r p-4 md:flex"
          style={{
            backgroundColor: "var(--dt-bg-sidebar)",
            borderColor: "var(--dt-border)",
          }}
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                <DtIcon icon={FolderTree} size="xs" />
                <span>{isZh ? "企业组织架构" : "Org Directory"}</span>
              </div>
              <span
                className="dt-tabular font-mono text-[11px]"
                style={{ color: "var(--dt-ink-muted)" }}
              >
                428
              </span>
            </div>

            <nav className="space-y-1" aria-label={isZh ? "部门筛选" : "Department filter"}>
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDept(dept.id)}
                    className="dt-control flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-[13px]"
                    style={{
                      borderRadius: "var(--dt-radius-sm)",
                      backgroundColor: active ? "var(--dt-primary-soft)" : "transparent",
                      color: active ? "var(--dt-primary-text)" : "var(--dt-ink-secondary)",
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    <span className="truncate">{isZh ? dept.zh : dept.en}</span>
                    <span
                      className="dt-tabular shrink-0 font-mono text-[11px]"
                      style={{ color: active ? "var(--dt-primary-text)" : "var(--dt-ink-muted)" }}
                    >
                      {dept.headcount}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Active Department Health Card */}
          <div
            className="space-y-2 p-3.5"
            style={{
              borderRadius: "var(--dt-radius-md)",
              backgroundColor: "var(--dt-bg-elevated)",
              border: "1px solid var(--dt-border)",
            }}
          >
            <div className="text-[11.5px] font-medium" style={{ color: "var(--dt-ink-muted)" }}>
              {isZh ? "当前部门概览" : "Selected Dept"}
            </div>
            <div className="truncate text-[13.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
              {isZh ? activeDeptNode.zh : activeDeptNode.en}
            </div>
            <div className="flex items-center justify-between text-[12px]" style={{ color: "var(--dt-ink-secondary)" }}>
              <span>{isZh ? `负责人：${activeDeptNode.lead.zh}` : `Lead: ${activeDeptNode.lead.en}`}</span>
            </div>
            <div
              className="dt-tabular flex items-center justify-between border-t pt-2 font-mono text-[11.5px]"
              style={{ borderColor: "var(--dt-border)", color: "var(--dt-success-ink)" }}
            >
              <span>{isZh ? "今日出勤率" : "Attendance"}</span>
              <span>{activeDeptNode.attendancePct}</span>
            </div>
          </div>
        </aside>

        {/* Right Workbench Canvas */}
        <main className="min-w-0 flex-1 overflow-y-auto px-4 pt-5 pb-24 sm:px-7">
          <div className="mx-auto max-w-4xl space-y-6">
            {/* Live Toast Feedback */}
            {toastMsg ? (
              <div
                role="status"
                className="dt-slide-up flex items-center justify-between gap-3 px-4 py-2.5 text-[13px] font-medium"
                style={{
                  borderRadius: "var(--dt-radius-md)",
                  backgroundColor: "var(--dt-primary-soft)",
                  border: "1px solid var(--dt-primary-border)",
                  color: "var(--dt-primary-text)",
                }}
              >
                <div className="flex items-center gap-2">
                  <DtIcon icon={CheckCircle2} size="sm" />
                  <span>{toastMsg}</span>
                </div>
              </div>
            ) : null}

            {/* Mobile Org Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:hidden">
              {DEPARTMENTS.map((dept) => {
                const active = selectedDept === dept.id;
                return (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => setSelectedDept(dept.id)}
                    className="dt-control shrink-0 cursor-pointer px-3 py-1 text-[12px] font-medium"
                    style={{
                      borderRadius: "var(--dt-radius-pill)",
                      backgroundColor: active ? "var(--dt-primary-soft)" : "var(--dt-bg-surface)",
                      border: `1px solid ${active ? "var(--dt-primary-border)" : "var(--dt-border)"}`,
                      color: active ? "var(--dt-primary-text)" : "var(--dt-ink-secondary)",
                    }}
                  >
                    {isZh ? dept.zh : dept.en}
                  </button>
                );
              })}
            </div>

            {/* 1. Modular DingTalk Workbench Utility Tiles */}
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-[15px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                  {isZh ? "常用工作台应用" : "Workbench Utility Tiles"}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setClockedIn((v) => !v);
                    showToast(
                      !clockedIn
                        ? isZh
                          ? "已完成早班极速打卡 · 08:56 杭州西溪园区"
                          : "Clocked in at 08:56 · Hangzhou Campus"
                        : isZh
                          ? "已切换为外勤待打卡演示态"
                          : "Switched to pending check-in preview"
                    );
                  }}
                  className="dt-control cursor-pointer text-[12.5px] font-medium hover:opacity-80"
                  style={{ color: "var(--dt-primary-text)" }}
                >
                  {clockedIn
                    ? isZh
                      ? "极速打卡已完成 · 切换演示"
                      : "Clocked In · Toggle"
                    : isZh
                      ? "立即极速打卡"
                      : "Clock In Now"}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {appTiles.map((tile) => {
                  const selected = activeTile === tile.id;
                  const iconBg =
                    tile.tone === "green"
                      ? "var(--dt-success-soft)"
                      : tile.tone === "amber"
                        ? "var(--dt-warning-soft)"
                        : "var(--dt-primary-soft)";
                  const iconInk =
                    tile.tone === "green"
                      ? "var(--dt-success-ink)"
                      : tile.tone === "amber"
                        ? "var(--dt-warning-ink)"
                        : "var(--dt-primary-text)";

                  return (
                    <button
                      key={tile.id}
                      type="button"
                      onClick={() => {
                        setActiveTile(tile.id);
                        if (tile.id === "attendance") {
                          setClockedIn((v) => !v);
                        }
                      }}
                      className="dt-control flex cursor-pointer flex-col items-start gap-2.5 p-3.5 text-left"
                      style={{
                        borderRadius: "var(--dt-radius-md)",
                        backgroundColor: selected ? "var(--dt-primary-soft)" : "var(--dt-bg-surface)",
                        border: `1px solid ${selected ? "var(--dt-primary-border)" : "var(--dt-border)"}`,
                      }}
                    >
                      <span
                        className="flex h-9 w-9 items-center justify-center"
                        style={{
                          borderRadius: "var(--dt-radius-sm)",
                          backgroundColor: iconBg,
                          color: iconInk,
                        }}
                      >
                        <DtIcon icon={tile.icon} size="md" />
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <div className="truncate text-[13px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                          {isZh ? tile.zh : tile.en}
                        </div>
                        <div
                          className="dt-tabular truncate font-mono text-[11px]"
                          style={{ color: selected ? "var(--dt-primary-text)" : "var(--dt-ink-muted)" }}
                        >
                          {tile.meta}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Quick Inline Create OA Form */}
            {showNewForm ? (
              <form
                onSubmit={handleCreateTicket}
                className="dt-slide-up space-y-3 p-4"
                style={{
                  borderRadius: "var(--dt-radius-lg)",
                  backgroundColor: "var(--dt-bg-surface)",
                  border: "1px solid var(--dt-primary-border)",
                }}
              >
                <div className="text-[13.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                  {isZh ? "快速发起 OA 审批单" : "Create New OA Approval"}
                </div>
                <div className="grid gap-3 sm:grid-cols-[1.5fr_0.7fr]">
                  <DtInput
                    id="dt-new-oa-title"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={isZh ? "输入申请事由，如：苏州客户现场差旅申请" : "Enter request title…"}
                  />
                  <DtInput
                    id="dt-new-oa-amount"
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="¥12,000"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <DtButton variant="outline" size="sm" onClick={() => setShowNewForm(false)}>
                    {isZh ? "取消" : "Cancel"}
                  </DtButton>
                  <DtButton type="submit" variant="primary" size="sm" disabled={!newTitle.trim()}>
                    {isZh ? "提交审批流" : "Submit OA"}
                  </DtButton>
                </div>
              </form>
            ) : null}

            {/* 2. Live OA Approval Queue */}
            <section className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-[16px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                    {isZh ? "OA 审批流中心" : "OA Approval Center"}
                  </h2>
                  <span
                    className="dt-tabular px-2 py-0.5 font-mono text-[11.5px] font-medium"
                    style={{
                      borderRadius: "var(--dt-radius-pill)",
                      backgroundColor: "var(--dt-primary-soft)",
                      color: "var(--dt-primary-text)",
                    }}
                  >
                    {isZh ? `${pendingCount} 待处理` : `${pendingCount} open`}
                  </span>
                </div>

                {/* Status Filter Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", zh: "全部", en: "All" },
                      { id: "pending", zh: "待我审批", en: "Pending" },
                      { id: "approved", zh: "已通过", en: "Approved" },
                      { id: "rejected", zh: "已驳回", en: "Rejected" },
                    ] as const
                  ).map((f) => {
                    const active = statusFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setStatusFilter(f.id)}
                        className="dt-control cursor-pointer px-3 py-1 text-[12px] font-medium"
                        style={{
                          borderRadius: "var(--dt-radius-pill)",
                          backgroundColor: active ? "var(--dt-primary)" : "var(--dt-bg-surface)",
                          color: active ? "var(--dt-primary-fg)" : "var(--dt-ink-secondary)",
                          border: `1px solid ${active ? "transparent" : "var(--dt-border)"}`,
                        }}
                      >
                        {isZh ? f.zh : f.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {filteredTickets.length === 0 ? (
                <div
                  className="space-y-2 p-8 text-center text-[13.5px]"
                  style={{
                    borderRadius: "var(--dt-radius-lg)",
                    backgroundColor: "var(--dt-bg-surface)",
                    border: "1px solid var(--dt-border)",
                    color: "var(--dt-ink-muted)",
                  }}
                >
                  <p>{isZh ? "当前筛选条件下暂无审批单。" : "No OA approval tickets match your filters."}</p>
                  <DtButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedDept("all");
                      setStatusFilter("all");
                      setSearchQuery("");
                    }}
                  >
                    {isZh ? "重置筛选" : "Reset Filters"}
                  </DtButton>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredTickets.map((ticket) => {
                    const actionable = ticket.status === "pending" || ticket.status === "urgent";
                    return (
                      <article
                        key={ticket.id}
                        className="space-y-4 p-4 sm:p-5"
                        style={{
                          borderRadius: "var(--dt-radius-lg)",
                          backgroundColor: "var(--dt-bg-elevated)",
                          border: "1px solid var(--dt-border)",
                          boxShadow: "var(--dt-shadow-card)",
                        }}
                      >
                        {/* Top Metadata Row */}
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 items-start gap-3">
                            <span
                              className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center text-[13px] font-semibold"
                              style={{
                                borderRadius: "var(--dt-radius-sm)",
                                backgroundColor: "var(--dt-primary-soft)",
                                color: "var(--dt-primary-text)",
                              }}
                            >
                              {ticket.applicant.initials}
                            </span>
                            <div className="min-w-0 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="text-[14.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                                  {ticket.title[locale]}
                                </h3>
                                <DtApprovalStatus status={ticket.status} locale={locale} />
                              </div>
                              <div
                                className="dt-tabular flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]"
                                style={{ color: "var(--dt-ink-muted)" }}
                              >
                                <span className="font-mono">{ticket.id}</span>
                                <span>{ticket.type[locale]}</span>
                                <span>{ticket.applicant[locale]}</span>
                                <span>{ticket.submittedAt}</span>
                                {ticket.amount ? (
                                  <span className="font-mono font-semibold" style={{ color: "var(--dt-ink)" }}>
                                    {ticket.amount}
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          </div>

                          <DtReadReceiptBadge
                            readCount={ticket.readCount}
                            totalCount={ticket.totalReaders}
                            dinged={ticket.dingCount > 0}
                            locale={locale}
                          />
                        </div>

                        <p className="text-[13.5px] leading-[1.6]" style={{ color: "var(--dt-ink-secondary)" }}>
                          {ticket.summary[locale]}
                          {ticket.transferredTo
                            ? isZh
                              ? `（已转交至：${ticket.transferredTo}）`
                              : ` (Transferred to ${ticket.transferredTo})`
                            : ""}
                        </p>

                        {/* Step Timeline */}
                        <div className="overflow-x-auto pb-1">
                          <div className="flex min-w-[460px] items-center gap-2">
                            {ticket.steps.map((step, idx) => (
                              <React.Fragment key={step.role.en}>
                                <div
                                  className="flex flex-1 items-center gap-2 px-2.5 py-2"
                                  style={{
                                    borderRadius: "var(--dt-radius-sm)",
                                    backgroundColor: step.current
                                      ? "var(--dt-primary-soft)"
                                      : "var(--dt-bg-surface)",
                                    border: `1px solid ${
                                      step.current ? "var(--dt-primary-border)" : "var(--dt-border)"
                                    }`,
                                  }}
                                >
                                  <span
                                    className="h-2 w-2 shrink-0 rounded-full"
                                    style={{
                                      backgroundColor: step.done
                                        ? "var(--dt-success)"
                                        : step.current
                                          ? "var(--dt-primary)"
                                          : "var(--dt-border-strong)",
                                    }}
                                  />
                                  <div className="min-w-0">
                                    <div
                                      className="truncate text-[11.5px] font-semibold"
                                      style={{
                                        color: step.current ? "var(--dt-primary-text)" : "var(--dt-ink)",
                                      }}
                                    >
                                      {step.role[locale]}
                                    </div>
                                    <div
                                      className="truncate text-[11px]"
                                      style={{ color: "var(--dt-ink-muted)" }}
                                    >
                                      {step.person[locale]}
                                    </div>
                                  </div>
                                </div>
                                {idx < ticket.steps.length - 1 ? (
                                  <div
                                    className="h-[1px] w-4 shrink-0"
                                    style={{ backgroundColor: "var(--dt-border-strong)" }}
                                  />
                                ) : null}
                              </React.Fragment>
                            ))}
                          </div>
                        </div>

                        {/* Live Action Bar */}
                        <div
                          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
                          style={{ borderColor: "var(--dt-border)" }}
                        >
                          <div className="text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                            {ticket.dingCount > 0
                              ? isZh
                                ? `已发起 ${ticket.dingCount} 次 DING 催办提醒`
                                : `${ticket.dingCount} DING nudge(s) delivered`
                              : isZh
                                ? "审批结果将实时同步至企业群聊与财务台账"
                                : "Decisions sync immediately to org IM & ledger"}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            {actionable ? (
                              <>
                                <DtButton
                                  variant="soft"
                                  size="sm"
                                  onClick={() => triggerDingNudge(ticket.id)}
                                >
                                  <DtIcon icon={BellRing} size="xs" />
                                  <span>{isZh ? "DING 催办" : "DING Nudge"}</span>
                                </DtButton>
                                <DtButton
                                  variant="outline"
                                  size="sm"
                                  onClick={() => updateTicketStatus(ticket.id, "transferred")}
                                >
                                  <DtIcon icon={Send} size="xs" />
                                  <span>{isZh ? "转交" : "Transfer"}</span>
                                </DtButton>
                                <DtButton
                                  variant="danger"
                                  size="sm"
                                  onClick={() => updateTicketStatus(ticket.id, "rejected")}
                                >
                                  {isZh ? "驳回" : "Reject"}
                                </DtButton>
                                <DtButton
                                  variant="primary"
                                  size="sm"
                                  onClick={() => updateTicketStatus(ticket.id, "approved")}
                                >
                                  {isZh ? "同意" : "Approve"}
                                </DtButton>
                              </>
                            ) : (
                              <DtButton
                                variant="ghost"
                                size="sm"
                                onClick={() => updateTicketStatus(ticket.id, "pending")}
                              >
                                <DtIcon icon={RotateCcw} size="xs" />
                                <span>{isZh ? "重新演示审批" : "Replay Approval"}</span>
                              </DtButton>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
