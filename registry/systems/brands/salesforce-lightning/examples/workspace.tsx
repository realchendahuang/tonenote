import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Edit3,
  FileText,
  Lightbulb,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Send,
  X,
} from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsLightningHeader,
  LdsObjectBadge,
  LdsPathStepper,
  LdsUtilityBar,
} from "../primitives";

interface OpportunityRecord {
  id: string;
  name: string;
  account: string;
  amount: string;
  numericAmount: number;
  closeDate: string;
  owner: string;
  prob: string;
  stageIndex: number;
  nextStep: string;
  contacts: Array<{ name: string; role: string; email: string; primary?: boolean }>;
  quotes: Array<{ id: string; label: string; total: string; status: string; primary?: boolean }>;
  chatter: Array<{ id: string; author: string; time: string; body: string }>;
}

const INITIAL_OPPS: OpportunityRecord[] = [
  {
    id: "OPP-8841",
    name: "Northstar Logistics FY27 Expansion",
    account: "Northstar Global Freight",
    amount: "$480,000",
    numericAmount: 480000,
    closeDate: "2026-12-18",
    owner: "Lin Yue",
    prob: "85%",
    stageIndex: 3,
    nextStep: "Legal redline review on Clause 8.2 regional residency",
    contacts: [
      {
        name: "Elena Vance",
        role: "VP Supply Chain",
        email: "elena@northstar.example",
        primary: true,
      },
      { name: "David Park", role: "IT Security Lead", email: "dpark@northstar.example" },
      { name: "Claire Moreau", role: "Procurement Counsel", email: "cmoreau@northstar.example" },
    ],
    quotes: [
      {
        id: "Q-4102",
        label: "3-Year Enterprise 650 Seats",
        total: "$480,000",
        status: "Approved",
        primary: true,
      },
      { id: "Q-4091", label: "1-Year Pilot 250 Seats", total: "$195,000", status: "Archived" },
    ],
    chatter: [
      {
        id: "c1",
        author: "Lin Yue",
        time: "14:20",
        body: "Completed SOC2 security walkthrough with David Park; zero blockers remaining.",
      },
      {
        id: "c2",
        author: "Kenji Sato (Deal Desk)",
        time: "11:10",
        body: "Tier-3 multi-year discount approved at 14% off list price.",
      },
    ],
  },
  {
    id: "OPP-8854",
    name: "Meridian BioLabs Multi-Site Seat Upgrade",
    account: "Meridian Diagnostics",
    amount: "$265,000",
    numericAmount: 265000,
    closeDate: "2027-01-12",
    owner: "Marcus Chen",
    prob: "60%",
    stageIndex: 2,
    nextStep: "Present regional compliance architecture to CIO",
    contacts: [
      { name: "Dr. Hannah Sato", role: "CIO", email: "hsato@meridian.example", primary: true },
      { name: "Owen Brooks", role: "Procurement", email: "obrooks@meridian.example" },
    ],
    quotes: [
      {
        id: "Q-4115",
        label: "Multi-Site BioLabs Bundle",
        total: "$265,000",
        status: "In Review",
        primary: true,
      },
    ],
    chatter: [
      {
        id: "c3",
        author: "Marcus Chen",
        time: "Yesterday",
        body: "Uploaded phased onboarding timeline for Singapore & Munich labs.",
      },
    ],
  },
  {
    id: "OPP-8872",
    name: "Helios Energy Grid Telemetry Renewal",
    account: "Helios Power Corp",
    amount: "$610,000",
    numericAmount: 610000,
    closeDate: "2026-11-30",
    owner: "Sora Takahashi",
    prob: "100%",
    stageIndex: 4,
    nextStep: "Hand off signed order form to Customer Success",
    contacts: [
      { name: "Priya Nair", role: "SVP Operations", email: "pnair@helios.example", primary: true },
      { name: "Henrik Lind", role: "Platform Architect", email: "hlind@helios.example" },
    ],
    quotes: [
      {
        id: "Q-4088",
        label: "FY27 Grid Telemetry Enterprise",
        total: "$610,000",
        status: "Signed",
        primary: true,
      },
    ],
    chatter: [
      {
        id: "c4",
        author: "Sora Takahashi",
        time: "09:45",
        body: "Signed order form received from SVP Operations! Moving to Closed Won.",
      },
    ],
  },
  {
    id: "OPP-8890",
    name: "Kestrel Robotics APAC Telemetry Suite",
    account: "Kestrel Automation",
    amount: "$320,000",
    numericAmount: 320000,
    closeDate: "2026-12-28",
    owner: "Lin Yue",
    prob: "35%",
    stageIndex: 1,
    nextStep: "Validate PoC success metrics with VP Engineering",
    contacts: [
      { name: "Liam Zhao", role: "VP Engineering", email: "lzhao@kestrel.example", primary: true },
    ],
    quotes: [
      {
        id: "Q-4120",
        label: "Initial Sandbox + Core Suite",
        total: "$320,000",
        status: "Draft",
        primary: true,
      },
    ],
    chatter: [
      {
        id: "c5",
        author: "Lin Yue",
        time: "2d ago",
        body: "Discovery call confirmed 4 factory sites slated for Q1 rollout.",
      },
    ],
  },
];

const STAGE_PROBS = ["15%", "35%", "60%", "85%", "100%"] as const;

const STAGE_GUIDANCE = [
  {
    zh: "确认核心业务痛点、预算归属与初步项目窗口，识别至少 1 位内部推动者。",
    en: "Confirm executive pain points, budget cycle, and identify at least one internal champion.",
  },
  {
    zh: "完成技术可行性评估与安全合规初审，对齐决策委员会名单与评估标准。",
    en: "Complete technical fit validation, security intake, and map the buying committee criteria.",
  },
  {
    zh: "提交多方案报价单并锁定主报价 (Primary Quote)，同步客户采购与 IT 复核上线周期。",
    en: "Deliver tiered proposal, lock the Primary Quote, and align procurement & IT rollout dates.",
  },
  {
    zh: "收敛法务主协议 (MSA) 红线条款与商业折扣审批，明确预计结单签署日。",
    en: "Resolve MSA legal redlines, secure deal-desk discount sign-off, and confirm signature date.",
  },
  {
    zh: "归档已签署订单，触发营收确认并向客户成功团队交接上线里程碑。",
    en: "Archive countersigned order form, trigger revenue booking, and hand off to Customer Success.",
  },
] as const;

export default function LightningWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const stages = isZh
    ? ["线索发掘", "资质确认", "方案报价", "商务谈判", "赢单成交"]
    : ["Prospecting", "Qualification", "Proposal", "Negotiation", "Closed Won"];

  const [opps, setOpps] = React.useState<OpportunityRecord[]>(INITIAL_OPPS);
  const [selectedId, setSelectedId] = React.useState("OPP-8841");
  const [query, setQuery] = React.useState("");
  const [stageFilter, setStageFilter] = React.useState<"all" | "negotiation" | "proposal" | "won">(
    "all"
  );
  const [sortBy, setSortBy] = React.useState<"amount" | "date">("amount");
  const [followingMap, setFollowingMap] = React.useState<Record<string, boolean>>({
    "OPP-8841": true,
    "OPP-8872": true,
  });
  const [detailTab, setDetailTab] = React.useState<"details" | "related" | "chatter" | "quotes">(
    "related"
  );
  const [showGuidance, setShowGuidance] = React.useState(true);
  const [editing, setEditing] = React.useState(false);
  const [editAmount, setEditAmount] = React.useState("");
  const [editCloseDate, setEditCloseDate] = React.useState("");
  const [editNextStep, setEditNextStep] = React.useState("");
  const [creatingNew, setCreatingNew] = React.useState(false);
  const [newDealName, setNewDealName] = React.useState("");
  const [newDealAccount, setNewDealAccount] = React.useState("");
  const [newDealAmount, setNewDealAmount] = React.useState("$180,000");
  const [chatterDraft, setChatterDraft] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);

  const visibleOpps = opps
    .filter((o) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        o.name.toLowerCase().includes(q) ||
        o.account.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q);
      const matchStage =
        stageFilter === "all"
          ? true
          : stageFilter === "negotiation"
            ? o.stageIndex === 3
            : stageFilter === "proposal"
              ? o.stageIndex === 2
              : o.stageIndex === 4;
      return matchQuery && matchStage;
    })
    .sort((a, b) =>
      sortBy === "amount"
        ? b.numericAmount - a.numericAmount
        : a.closeDate.localeCompare(b.closeDate)
    );

  const active = opps.find((o) => o.id === selectedId) ?? opps[0];
  const isFollowing = Boolean(followingMap[active.id]);

  const setActiveStage = (nextStage: number) => {
    setOpps((prev) =>
      prev.map((o) =>
        o.id === active.id ? { ...o, stageIndex: nextStage, prob: STAGE_PROBS[nextStage] } : o
      )
    );
    setToast(
      isZh
        ? `${active.id} 阶段已更新为「${stages[nextStage]}」(${STAGE_PROBS[nextStage]})`
        : `${active.id} updated to ${stages[nextStage]} (${STAGE_PROBS[nextStage]})`
    );
  };

  const openEdit = () => {
    setEditAmount(active.amount);
    setEditCloseDate(active.closeDate);
    setEditNextStep(active.nextStep);
    setEditing(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number.parseInt(editAmount.replace(/[^0-9]/g, ""), 10) || active.numericAmount;
    setOpps((prev) =>
      prev.map((o) =>
        o.id === active.id
          ? {
              ...o,
              amount: editAmount.trim() || o.amount,
              numericAmount: numeric,
              closeDate: editCloseDate.trim() || o.closeDate,
              nextStep: editNextStep.trim() || o.nextStep,
            }
          : o
      )
    );
    setEditing(false);
    setToast(isZh ? `已保存 ${active.id} 商机字段更改` : `Saved edits to ${active.id}`);
  };

  const cloneActive = () => {
    const nextNum = 8900 + opps.length;
    const clonedId = `OPP-${nextNum}`;
    const cloned: OpportunityRecord = {
      ...active,
      id: clonedId,
      name: `${active.name} (Copy)`,
      stageIndex: 1,
      prob: "35%",
    };
    setOpps((prev) => [cloned, ...prev]);
    setSelectedId(clonedId);
    setToast(isZh ? `已克隆新商机 ${clonedId}` : `Cloned opportunity as ${clonedId}`);
  };

  const createOpportunity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDealName.trim()) return;
    const nextId = `OPP-${8910 + opps.length}`;
    const numeric = Number.parseInt(newDealAmount.replace(/[^0-9]/g, ""), 10) || 180000;
    const created: OpportunityRecord = {
      id: nextId,
      name: newDealName.trim(),
      account: newDealAccount.trim() || "Apex Industrial Group",
      amount: newDealAmount.trim() || "$180,000",
      numericAmount: numeric,
      closeDate: "2027-02-15",
      owner: "Lin Yue",
      prob: "15%",
      stageIndex: 0,
      nextStep: isZh ? "安排首次需求探索通话" : "Schedule initial discovery call",
      contacts: [
        {
          name: "Alex Rivera",
          role: "Director of IT",
          email: "arivera@apex.example",
          primary: true,
        },
      ],
      quotes: [
        {
          id: `Q-${4130 + opps.length}`,
          label: "Initial Quote",
          total: newDealAmount.trim() || "$180,000",
          status: "Draft",
          primary: true,
        },
      ],
      chatter: [],
    };
    setOpps((prev) => [created, ...prev]);
    setSelectedId(nextId);
    setNewDealName("");
    setNewDealAccount("");
    setCreatingNew(false);
    setToast(isZh ? `已创建新商机 ${nextId}` : `Created new opportunity ${nextId}`);
  };

  const postChatter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatterDraft.trim()) return;
    setOpps((prev) =>
      prev.map((o) =>
        o.id === active.id
          ? {
              ...o,
              chatter: [
                {
                  id: `ch-${Date.now()}`,
                  author: "Lin Yue",
                  time: isZh ? "刚刚" : "Just now",
                  body: chatterDraft.trim(),
                },
                ...o.chatter,
              ],
            }
          : o
      )
    );
    setChatterDraft("");
  };

  const setPrimaryQuote = (quoteId: string) => {
    setOpps((prev) =>
      prev.map((o) =>
        o.id === active.id
          ? { ...o, quotes: o.quotes.map((q) => ({ ...q, primary: q.id === quoteId })) }
          : o
      )
    );
    setToast(isZh ? `报价 ${quoteId} 已设为主报价` : `Quote ${quoteId} marked as Primary`);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <LdsLightningHeader
        locale={locale}
        activeTab="opportunities"
        onQuickAction={(msg) => setToast(msg)}
        onSelectSearchRecord={(id) => {
          if (opps.some((o) => o.id === id)) setSelectedId(id);
          setToast(isZh ? `已切换至记录 ${id}` : `Switched to record ${id}`);
        }}
      />

      <div className="mx-auto max-w-6xl space-y-3 px-4 pt-4 sm:px-6 lg:px-8">
        {toast ? (
          <div
            style={{
              backgroundColor: "var(--lds-green-soft)",
              border: "1px solid var(--lds-green)",
              color: "var(--lds-green-ink)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-panel-in flex items-center justify-between gap-2 px-3.5 py-2 text-xs font-bold"
          >
            <div className="flex items-center gap-2">
              <LdsIcon icon={CheckCircle2} size="sm" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="cursor-pointer opacity-75 hover:opacity-100"
            >
              <LdsIcon icon={X} size="xs" />
            </button>
          </div>
        ) : null}

        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left: Split-View Selectable Opportunity List */}
          <LdsCard className="min-w-0 space-y-3 p-3 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <LdsObjectBadge object="opportunity" size="sm" />
                <span className="truncate text-xs font-bold">
                  {isZh
                    ? `商机队列 (${visibleOpps.length})`
                    : `Opportunities (${visibleOpps.length})`}
                </span>
              </div>
              <LdsButton variant="brand" size="sm" onClick={() => setCreatingNew((v) => !v)}>
                <LdsIcon icon={Plus} size="xs" />
                <span>{isZh ? "新建" : "New"}</span>
              </LdsButton>
            </div>

            {creatingNew ? (
              <form
                onSubmit={createOpportunity}
                style={{
                  backgroundColor: "var(--lds-bg-sky)",
                  border: "1px solid var(--lds-border)",
                  borderRadius: "var(--lds-radius-sm)",
                }}
                className="lds-panel-in space-y-2 p-2.5"
              >
                <div className="text-[11px] font-bold">
                  {isZh ? "快速创建商机" : "Quick Create Opportunity"}
                </div>
                <input
                  type="text"
                  value={newDealName}
                  onChange={(e) => setNewDealName(e.target.value)}
                  placeholder={isZh ? "商机名称…" : "Opportunity name…"}
                  style={{
                    backgroundColor: "var(--lds-surface)",
                    border: "1px solid var(--lds-border)",
                    color: "var(--lds-ink)",
                    borderRadius: "var(--lds-radius-xs)",
                  }}
                  className="w-full px-2 py-1 text-xs outline-none"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    value={newDealAccount}
                    onChange={(e) => setNewDealAccount(e.target.value)}
                    placeholder={isZh ? "客户名称" : "Account"}
                    style={{
                      backgroundColor: "var(--lds-surface)",
                      border: "1px solid var(--lds-border)",
                      color: "var(--lds-ink)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="w-full px-2 py-1 text-xs outline-none"
                  />
                  <input
                    type="text"
                    value={newDealAmount}
                    onChange={(e) => setNewDealAmount(e.target.value)}
                    placeholder="$180,000"
                    style={{
                      backgroundColor: "var(--lds-surface)",
                      border: "1px solid var(--lds-border)",
                      color: "var(--lds-ink)",
                      fontFamily: "var(--lds-font-mono)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="w-full px-2 py-1 text-xs outline-none"
                  />
                </div>
                <div className="flex justify-end gap-1.5">
                  <LdsButton variant="neutral" size="sm" onClick={() => setCreatingNew(false)}>
                    {isZh ? "取消" : "Cancel"}
                  </LdsButton>
                  <LdsButton type="submit" variant="brand" size="sm">
                    {isZh ? "创建" : "Create"}
                  </LdsButton>
                </div>
              </form>
            ) : null}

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
                placeholder={isZh ? "筛选商机、客户或编号…" : "Filter opportunities…"}
                style={{ color: "var(--lds-ink)" }}
                className="w-full bg-transparent text-xs outline-none"
              />
            </div>

            {/* Stage Filter Chips & Sort */}
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap gap-1">
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "proposal", label: isZh ? "报价" : "Prop" },
                    { id: "negotiation", label: isZh ? "谈判" : "Negot" },
                    { id: "won", label: isZh ? "赢单" : "Won" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStageFilter(f.id)}
                    style={{
                      backgroundColor:
                        stageFilter === f.id ? "var(--lds-brand)" : "var(--lds-surface-alt)",
                      color:
                        stageFilter === f.id
                          ? "var(--lds-ink-on-brand)"
                          : "var(--lds-ink-secondary)",
                      borderRadius: "var(--lds-radius-pill)",
                    }}
                    className="lds-btn-motion cursor-pointer px-2 py-0.5 text-[10px] font-bold"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSortBy((s) => (s === "amount" ? "date" : "amount"))}
                style={{ color: "var(--lds-brand-ink)" }}
                className="cursor-pointer text-[10px] font-bold"
              >
                {sortBy === "amount"
                  ? isZh
                    ? "按金额↓"
                    : "Sort: Amount"
                  : isZh
                    ? "按日期↑"
                    : "Sort: Close"}
              </button>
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
                <LdsButton
                  variant="neutral"
                  size="sm"
                  onClick={() => {
                    setQuery("");
                    setStageFilter("all");
                  }}
                >
                  <LdsIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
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
                      onClick={() => {
                        setSelectedId(item.id);
                        setEditing(false);
                      }}
                      style={{
                        backgroundColor: isSel
                          ? "var(--lds-surface-selected)"
                          : "var(--lds-surface)",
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

          {/* Right: Multi-Object Record Highlights + Chevron Path + Stage Guidance + Sub-Tabs */}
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
                      <span>{isZh ? "企业商机 · OPPORTUNITY" : "OPPORTUNITY"}</span>
                      <span style={{ fontFamily: "var(--lds-font-mono)" }}>{active.id}</span>
                    </div>
                    <h1 className="truncate text-base font-bold sm:text-lg">{active.name}</h1>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <LdsButton
                    variant={isFollowing ? "outline" : "neutral"}
                    size="sm"
                    onClick={() =>
                      setFollowingMap((prev) => ({ ...prev, [active.id]: !prev[active.id] }))
                    }
                  >
                    {isFollowing ? <LdsIcon icon={Check} size="xs" /> : null}
                    <span>
                      {isFollowing ? (isZh ? "已关注" : "Following") : isZh ? "关注" : "Follow"}
                    </span>
                  </LdsButton>
                  <LdsButton variant="neutral" size="sm" onClick={openEdit}>
                    <LdsIcon icon={Edit3} size="xs" />
                    <span>{isZh ? "编辑" : "Edit"}</span>
                  </LdsButton>
                  <LdsButton variant="neutral" size="sm" onClick={cloneActive}>
                    <LdsIcon icon={Copy} size="xs" />
                    <span>{isZh ? "克隆" : "Clone"}</span>
                  </LdsButton>
                </div>
              </div>

              {/* Inline Record Edit Form or Horizontal Highlights Strip */}
              {editing ? (
                <form onSubmit={saveEdit} className="space-y-3 p-4">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label
                        style={{ color: "var(--lds-ink-muted)" }}
                        className="text-[11px] font-bold"
                      >
                        {isZh ? "商机金额" : "Amount"}
                      </label>
                      <input
                        type="text"
                        value={editAmount}
                        onChange={(e) => setEditAmount(e.target.value)}
                        style={{
                          backgroundColor: "var(--lds-surface)",
                          border: "1px solid var(--lds-border)",
                          fontFamily: "var(--lds-font-mono)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="mt-1 w-full px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label
                        style={{ color: "var(--lds-ink-muted)" }}
                        className="text-[11px] font-bold"
                      >
                        {isZh ? "预计结单日" : "Close Date"}
                      </label>
                      <input
                        type="text"
                        value={editCloseDate}
                        onChange={(e) => setEditCloseDate(e.target.value)}
                        style={{
                          backgroundColor: "var(--lds-surface)",
                          border: "1px solid var(--lds-border)",
                          fontFamily: "var(--lds-font-mono)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="mt-1 w-full px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                    <div>
                      <label
                        style={{ color: "var(--lds-ink-muted)" }}
                        className="text-[11px] font-bold"
                      >
                        {isZh ? "下一步推进" : "Next Step"}
                      </label>
                      <input
                        type="text"
                        value={editNextStep}
                        onChange={(e) => setEditNextStep(e.target.value)}
                        style={{
                          backgroundColor: "var(--lds-surface)",
                          border: "1px solid var(--lds-border)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="mt-1 w-full px-2.5 py-1.5 text-xs outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <LdsButton variant="neutral" size="sm" onClick={() => setEditing(false)}>
                      {isZh ? "取消" : "Cancel"}
                    </LdsButton>
                    <LdsButton type="submit" variant="brand" size="sm">
                      {isZh ? "保存更改" : "Save Record"}
                    </LdsButton>
                  </div>
                </form>
              ) : (
                <div className="lds-tabular grid grid-cols-2 gap-3 p-4 sm:grid-cols-5">
                  {[
                    { k: isZh ? "关联客户" : "Account", v: active.account, mono: false },
                    { k: isZh ? "商机金额" : "Amount", v: active.amount, mono: true },
                    { k: isZh ? "预计结单日" : "Close Date", v: active.closeDate, mono: true },
                    { k: isZh ? "赢单概率" : "Probability", v: active.prob, mono: true },
                    { k: isZh ? "商机负责人" : "Owner", v: active.owner, mono: false },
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
              )}
            </LdsCard>

            {/* Interactive 5-Stage Interlocking Chevron Path + Stage Guidance */}
            <LdsCard className="space-y-3 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold">
                  {isZh ? "销售阶段推进 Path" : "Sales Pipeline Stage Path"}
                </span>
                <button
                  type="button"
                  onClick={() => setShowGuidance((v) => !v)}
                  style={{ color: "var(--lds-brand-ink)" }}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-bold"
                >
                  <LdsIcon icon={showGuidance ? ChevronUp : ChevronDown} size="xs" />
                  <span>{isZh ? "阶段指引与关键字段" : "Guidance for Success"}</span>
                </button>
              </div>
              <LdsPathStepper
                stages={stages}
                activeIndex={active.stageIndex}
                onSelect={setActiveStage}
                onComplete={() =>
                  setActiveStage(Math.min(stages.length - 1, active.stageIndex + 1))
                }
                completeLabel={
                  active.stageIndex === stages.length - 1
                    ? isZh
                      ? "已赢单"
                      : "Closed Won"
                    : isZh
                      ? "标记阶段完成"
                      : "Mark Stage as Complete"
                }
              />
              {showGuidance ? (
                <div
                  style={{
                    backgroundColor: "var(--lds-bg-sky)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="grid gap-3 p-3 sm:grid-cols-12"
                >
                  <div className="space-y-1 sm:col-span-5">
                    <div
                      style={{ color: "var(--lds-brand-ink)" }}
                      className="text-[10px] font-bold uppercase"
                    >
                      {isZh ? "当前阶段关键字段" : "Key Fields"}
                    </div>
                    <div className="text-xs font-semibold">{active.nextStep}</div>
                    <div
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                      className="text-[11px]"
                    >
                      {isZh ? "阶段概率" : "Stage Probability"}: {active.prob}
                    </div>
                  </div>
                  <div className="space-y-1 sm:col-span-7">
                    <div
                      style={{ color: "var(--lds-brand-ink)" }}
                      className="flex items-center gap-1 text-[10px] font-bold uppercase"
                    >
                      <LdsIcon icon={Lightbulb} size="xs" />
                      <span>{isZh ? "成交指引" : "Guidance for Success"}</span>
                    </div>
                    <p
                      style={{ color: "var(--lds-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {STAGE_GUIDANCE[active.stageIndex][locale]}
                    </p>
                  </div>
                </div>
              ) : null}
            </LdsCard>

            {/* Record Sub-Tabs: Related / Details / Quotes / Chatter */}
            <LdsCard className="overflow-hidden">
              <div
                style={{ borderBottom: "1px solid var(--lds-border-subtle)" }}
                className="flex items-center gap-1 overflow-x-auto px-4 pt-2"
              >
                {(
                  [
                    {
                      id: "related",
                      label: isZh
                        ? `关联记录 (${active.contacts.length})`
                        : `Related (${active.contacts.length})`,
                    },
                    { id: "details", label: isZh ? "商机详情" : "Details" },
                    {
                      id: "quotes",
                      label: isZh
                        ? `CPQ 报价 (${active.quotes.length})`
                        : `Quotes (${active.quotes.length})`,
                    },
                    {
                      id: "chatter",
                      label: isZh
                        ? `Chatter (${active.chatter.length})`
                        : `Chatter (${active.chatter.length})`,
                    },
                  ] as const
                ).map((t) => {
                  const isActive = detailTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setDetailTab(t.id)}
                      style={{
                        color: isActive ? "var(--lds-brand-ink)" : "var(--lds-ink-secondary)",
                        borderBottom: isActive
                          ? "2.5px solid var(--lds-nav-active-bar)"
                          : "2.5px solid transparent",
                      }}
                      className="lds-btn-motion cursor-pointer px-3 py-2 text-xs font-bold whitespace-nowrap"
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-4">
                {detailTab === "related" ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <LdsObjectBadge object="contact" size="sm" />
                        <h2 className="text-xs font-bold">
                          {isZh ? "关联关键联系人与角色" : "Contact Roles"}
                        </h2>
                      </div>
                      <LdsBadge tone="neutral">{active.contacts.length}</LdsBadge>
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
                            <th className="px-2.5 py-2 font-bold">
                              {isZh ? "姓名" : "Contact Name"}
                            </th>
                            <th className="px-2.5 py-2 font-bold">{isZh ? "角色" : "Title"}</th>
                            <th className="px-2.5 py-2 font-bold">{isZh ? "邮箱" : "Email"}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {active.contacts.map((c) => (
                            <tr
                              key={c.email}
                              className="border-t border-[var(--lds-border-subtle)]"
                            >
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
                  </div>
                ) : detailTab === "details" ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { k: isZh ? "商机编号" : "Opportunity ID", v: active.id, mono: true },
                      { k: isZh ? "客户主体" : "Account Name", v: active.account, mono: false },
                      { k: isZh ? "当前阶段" : "Stage", v: stages[active.stageIndex], mono: false },
                      {
                        k: isZh ? "预测类别" : "Forecast Category",
                        v: active.stageIndex >= 3 ? "Commit" : "Best Case",
                        mono: false,
                      },
                      { k: isZh ? "下一步动作" : "Next Step", v: active.nextStep, mono: false },
                      { k: isZh ? "预计结单日" : "Close Date", v: active.closeDate, mono: true },
                    ].map((field) => (
                      <div
                        key={field.k}
                        style={{
                          backgroundColor: "var(--lds-surface-alt)",
                          border: "1px solid var(--lds-border-subtle)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="p-2.5"
                      >
                        <div
                          style={{ color: "var(--lds-ink-muted)" }}
                          className="text-[10px] font-bold uppercase"
                        >
                          {field.k}
                        </div>
                        <div
                          style={{
                            fontFamily: field.mono
                              ? "var(--lds-font-mono)"
                              : "var(--lds-font-sans)",
                          }}
                          className="mt-0.5 text-xs font-semibold"
                        >
                          {field.v}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : detailTab === "quotes" ? (
                  <div className="space-y-2.5">
                    {active.quotes.map((q) => (
                      <div
                        key={q.id}
                        style={{
                          backgroundColor: "var(--lds-surface-alt)",
                          border: q.primary
                            ? "1.5px solid var(--lds-brand)"
                            : "1px solid var(--lds-border-subtle)",
                          borderRadius: "var(--lds-radius-sm)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-2 p-3"
                      >
                        <div className="flex items-center gap-2.5">
                          <LdsIcon
                            icon={FileText}
                            size="sm"
                            className="text-[var(--lds-brand-ink)]"
                          />
                          <div>
                            <div className="flex items-center gap-2 text-xs font-bold">
                              <span>{q.label}</span>
                              {q.primary ? (
                                <LdsBadge tone="green">{isZh ? "主报价" : "Primary"}</LdsBadge>
                              ) : null}
                            </div>
                            <div
                              style={{
                                fontFamily: "var(--lds-font-mono)",
                                color: "var(--lds-ink-muted)",
                              }}
                              className="text-[11px]"
                            >
                              {q.id} · {q.status}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <span
                            style={{ fontFamily: "var(--lds-font-mono)" }}
                            className="lds-tabular text-xs font-bold"
                          >
                            {q.total}
                          </span>
                          {!q.primary ? (
                            <LdsButton
                              variant="outline"
                              size="sm"
                              onClick={() => setPrimaryQuote(q.id)}
                            >
                              {isZh ? "设为主报价" : "Set Primary"}
                            </LdsButton>
                          ) : null}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    <form onSubmit={postChatter} className="flex items-center gap-2">
                      <div
                        style={{
                          backgroundColor: "var(--lds-surface-alt)",
                          border: "1px solid var(--lds-border)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="lds-input-shell min-w-0 flex-1 px-3 py-1.5"
                      >
                        <input
                          type="text"
                          value={chatterDraft}
                          onChange={(e) => setChatterDraft(e.target.value)}
                          placeholder={
                            isZh
                              ? "向商机团队发布 Chatter 协作更新…"
                              : "Share an update with the deal team…"
                          }
                          style={{ color: "var(--lds-ink)" }}
                          className="w-full bg-transparent text-xs outline-none"
                        />
                      </div>
                      <LdsButton type="submit" variant="brand" size="sm">
                        <LdsIcon icon={Send} size="xs" />
                        <span>{isZh ? "发布" : "Share"}</span>
                      </LdsButton>
                    </form>
                    <div className="space-y-2">
                      {active.chatter.map((ch) => (
                        <div
                          key={ch.id}
                          style={{
                            backgroundColor: "var(--lds-surface-alt)",
                            border: "1px solid var(--lds-border-subtle)",
                            borderRadius: "var(--lds-radius-sm)",
                          }}
                          className="space-y-1 p-3"
                        >
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="flex items-center gap-1.5 font-bold">
                              <LdsIcon
                                icon={MessageSquare}
                                size="xs"
                                className="text-[var(--lds-brand-ink)]"
                              />
                              {ch.author}
                            </span>
                            <span
                              style={{
                                fontFamily: "var(--lds-font-mono)",
                                color: "var(--lds-ink-muted)",
                              }}
                            >
                              {ch.time}
                            </span>
                          </div>
                          <p
                            style={{ color: "var(--lds-ink-secondary)" }}
                            className="text-xs leading-relaxed"
                          >
                            {ch.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </LdsCard>
          </div>
        </div>
      </div>

      <LdsUtilityBar
        locale={locale}
        recentItems={opps.slice(0, 3).map((o) => ({
          id: o.id,
          label: o.name,
          obj: "opportunity",
          meta: `${o.amount} · ${stages[o.stageIndex]}`,
        }))}
        onSelectRecord={(id) => {
          if (opps.some((o) => o.id === id)) setSelectedId(id);
        }}
      />
    </div>
  );
}
