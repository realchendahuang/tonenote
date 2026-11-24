import {
  AlignLeft,
  Bold,
  Calendar,
  CheckCircle2,
  Cloud,
  Download,
  FileSpreadsheet,
  FileText,
  Folder,
  Home,
  Image,
  Italic,
  LayoutGrid,
  MessageSquare,
  Pin,
  Plus,
  Presentation,
  Search,
  Share2,
  Sparkles,
  Table,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  FluentBadge,
  FluentButton,
  FluentIcon,
  FluentInput,
  FluentPersona,
  FluentPresenceBadge,
  FluentPrismMark,
  FluentRibbonBar,
  FluentTabList,
  type FluentLocale,
  type FluentPresenceStatus,
  type RibbonAction,
} from "../primitives";

interface SuiteDoc {
  id: string;
  titleZh: string;
  titleEn: string;
  kind: "doc" | "sheet" | "deck";
  ownerZh: string;
  ownerEn: string;
  ownerInitials: string;
  ownerStatus: FluentPresenceStatus;
  updatedZh: string;
  updatedEn: string;
  shared: boolean;
  pinned: boolean;
  size: string;
}

const INITIAL_DOCS: SuiteDoc[] = [
  {
    id: "DOC-01",
    titleZh: "2026 Q4 跨平台产品架构与云协同升级方案",
    titleEn: "2026 Q4 Cross-Platform Architecture & Cloud Sync Rollout",
    kind: "doc",
    ownerZh: "林舒雅",
    ownerEn: "Sarah Lin",
    ownerInitials: "SL",
    ownerStatus: "available",
    updatedZh: "4 分钟前",
    updatedEn: "4m ago",
    shared: true,
    pinned: true,
    size: "2.4 MB",
  },
  {
    id: "DOC-02",
    titleZh: "年度企业授权预算与多端活跃度指标汇总",
    titleEn: "Enterprise Seat Forecast & Multi-Device Telemetry",
    kind: "sheet",
    ownerZh: "陈明远",
    ownerEn: "Marcus Chen",
    ownerInitials: "MC",
    ownerStatus: "busy",
    updatedZh: "28 分钟前",
    updatedEn: "28m ago",
    shared: true,
    pinned: false,
    size: "5.1 MB",
  },
  {
    id: "DOC-03",
    titleZh: "季度跨平台体验与无障碍验收汇报",
    titleEn: "Quarterly Cross-Platform Quality & Accessibility Review",
    kind: "deck",
    ownerZh: "周嘉禾",
    ownerEn: "Hannah Zhou",
    ownerInitials: "HZ",
    ownerStatus: "away",
    updatedZh: "2 小时前",
    updatedEn: "2h ago",
    shared: false,
    pinned: true,
    size: "14.8 MB",
  },
  {
    id: "DOC-04",
    titleZh: "AI Copilot 企业知识库索引策略说明",
    titleEn: "AI Copilot Grounding & Workspace Index Policy",
    kind: "doc",
    ownerZh: "陆知行",
    ownerEn: "Daniel Lu",
    ownerInitials: "DL",
    ownerStatus: "dnd",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
    shared: true,
    pinned: false,
    size: "1.9 MB",
  },
];

const COPY = {
  zh: {
    suiteName: "Cascade 365",
    searchPlaceholder: "搜索文档、表格、协作者…",
    newDoc: "新建文档",
    navItems: [
      { id: "home", label: "主页", icon: Home },
      { id: "files", label: "我的云盘", icon: Folder },
      { id: "shared", label: "协作共享", icon: Users },
      { id: "calendar", label: "日程排期", icon: Calendar },
      { id: "apps", label: "全部应用", icon: LayoutGrid },
    ],
    ribbonTabs: [
      { id: "home", label: "开始" },
      { id: "insert", label: "插入" },
      { id: "review", label: "审阅" },
    ],
    presenceLabel: "我的状态",
    presenceNames: {
      available: "在线",
      busy: "忙碌",
      away: "离开",
      dnd: "勿扰",
      offline: "离线",
    } as Record<FluentPresenceStatus, string>,
    tabs: [
      { value: "all" as const, label: "全部文件" },
      { value: "shared" as const, label: "与我共享" },
      { value: "pinned" as const, label: "已置顶" },
    ],
    empty: "没有匹配条件的文档。",
    pinAction: "置顶切换",
    shareAction: "共享链接",
    syncReady: "OneCloud 实时同步正常",
  },
  en: {
    suiteName: "Cascade 365",
    searchPlaceholder: "Search documents, sheets, people...",
    newDoc: "New document",
    navItems: [
      { id: "home", label: "Home", icon: Home },
      { id: "files", label: "My Files", icon: Folder },
      { id: "shared", label: "Shared", icon: Users },
      { id: "calendar", label: "Schedule", icon: Calendar },
      { id: "apps", label: "All Apps", icon: LayoutGrid },
    ],
    ribbonTabs: [
      { id: "home", label: "Home" },
      { id: "insert", label: "Insert" },
      { id: "review", label: "Review" },
    ],
    presenceLabel: "My status",
    presenceNames: {
      available: "Available",
      busy: "Busy",
      away: "Away",
      dnd: "DND",
      offline: "Offline",
    } as Record<FluentPresenceStatus, string>,
    tabs: [
      { value: "all" as const, label: "All files" },
      { value: "shared" as const, label: "Shared with me" },
      { value: "pinned" as const, label: "Pinned" },
    ],
    empty: "No documents match your active query.",
    pinAction: "Toggle pin",
    shareAction: "Share link",
    syncReady: "OneCloud sync up to date",
  },
} as const;

export default function FluentWorkspaceExample({ locale = "zh" }: { locale?: FluentLocale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";
  const [navId, setNavId] = React.useState("home");
  const [ribbonTab, setRibbonTab] = React.useState<"home" | "insert" | "review">("home");
  const [myPresence, setMyPresence] = React.useState<FluentPresenceStatus>("available");
  const [activeTab, setActiveTab] = React.useState<"all" | "shared" | "pinned">("all");
  const [query, setQuery] = React.useState("");
  const [docs, setDocs] = React.useState<SuiteDoc[]>(INITIAL_DOCS);
  const [selectedId, setSelectedId] = React.useState("DOC-01");
  const [ribbonNotice, setRibbonNotice] = React.useState("");

  const ribbonGroups: RibbonAction[][] = React.useMemo(() => {
    if (ribbonTab === "home") {
      return [
        [
          { id: "new", label: isZh ? "新建" : "New", icon: Plus, accent: true },
          { id: "share", label: isZh ? "共享" : "Share", icon: Share2 },
          { id: "download", label: isZh ? "下载" : "Export", icon: Download },
        ],
        [
          { id: "bold", label: isZh ? "加粗" : "Bold", icon: Bold, active: true },
          { id: "italic", label: isZh ? "斜体" : "Italic", icon: Italic },
          { id: "align", label: isZh ? "对齐" : "Align", icon: AlignLeft },
        ],
        [{ id: "copilot", label: "Copilot", icon: Sparkles }],
      ];
    }
    if (ribbonTab === "insert") {
      return [
        [
          { id: "table", label: isZh ? "数据表" : "Table", icon: Table },
          { id: "image", label: isZh ? "图库" : "Picture", icon: Image },
        ],
        [{ id: "comment", label: isZh ? "批注" : "Comment", icon: MessageSquare }],
      ];
    }
    return [
      [
        { id: "approve", label: isZh ? "通过审阅" : "Approve", icon: CheckCircle2, active: true },
        { id: "comment", label: isZh ? "新增批注" : "New Comment", icon: MessageSquare },
      ],
      [{ id: "sync", label: isZh ? "校验同步" : "Verify Sync", icon: Cloud }],
    ];
  }, [isZh, ribbonTab]);

  const handleRibbonAction = (actionId: string) => {
    if (actionId === "new") {
      const nextNum = docs.length + 1;
      const newId = `DOC-0${nextNum}`;
      const created: SuiteDoc = {
        id: newId,
        titleZh: `新建生产力规划草稿 #${nextNum}`,
        titleEn: `Untitled Productivity Brief #${nextNum}`,
        kind: "doc",
        ownerZh: "我",
        ownerEn: "You",
        ownerInitials: "ME",
        ownerStatus: myPresence,
        updatedZh: "刚刚",
        updatedEn: "Just now",
        shared: false,
        pinned: true,
        size: "0.4 MB",
      };
      setDocs((prev) => [created, ...prev]);
      setSelectedId(newId);
      setRibbonNotice(isZh ? `已创建 ${newId}` : `Created ${newId}`);
      return;
    }
    setRibbonNotice(
      isZh ? `已执行功能区指令：${actionId}` : `Ribbon action triggered: ${actionId}`
    );
  };

  const togglePin = (id: string) => {
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, pinned: !d.pinned } : d)));
  };

  const filteredDocs = docs.filter((doc) => {
    if (activeTab === "shared" && !doc.shared) return false;
    if (activeTab === "pinned" && !doc.pinned) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay = `${doc.titleZh} ${doc.titleEn} ${doc.ownerZh} ${doc.ownerEn}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const selectedDoc = docs.find((d) => d.id === selectedId) ?? filteredDocs[0] ?? docs[0];

  const docIcon = (kind: SuiteDoc["kind"]) =>
    kind === "sheet" ? FileSpreadsheet : kind === "deck" ? Presentation : FileText;

  return (
    <div className="fl2-root fl2-mica-canvas min-h-[680px]">
      <div className="flex min-h-[680px] flex-col md:flex-row">
        {/* Authentic Fluent 2 Navigation Pane with 3px Vertical Brand Pill */}
        <aside
          style={{
            borderColor: "var(--fl2-stroke-2)",
          }}
          className="flex min-w-0 shrink-0 flex-col gap-3 border-b p-3 md:w-[228px] md:border-r md:border-b-0"
        >
          <div className="flex items-center justify-between gap-2 px-1.5 py-0.5">
            <div className="flex items-center gap-2">
              <FluentPrismMark className="h-5 w-5" />
              <span className="text-[13.5px] font-semibold text-[var(--fl2-ink-1)]">
                {t.suiteName}
              </span>
            </div>
            <FluentBadge tone="brand">Pro</FluentBadge>
          </div>

          <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col">
            {t.navItems.map((item) => {
              const active = navId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavId(item.id)}
                  style={{
                    backgroundColor: active ? "var(--fl2-surface-2)" : "transparent",
                    color: active ? "var(--fl2-ink-1)" : "var(--fl2-ink-2)",
                    boxShadow: active ? "var(--fl2-shadow-2)" : "none",
                    fontWeight: active ? 600 : 400,
                  }}
                  className="fl2-control fl2-focus relative flex shrink-0 items-center gap-2.5 rounded-[4px] px-3 py-2 text-[13px] whitespace-nowrap hover:bg-[var(--fl2-surface-subtle-hover)]"
                >
                  {active ? (
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: "var(--fl2-brand-fg)" }}
                      className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full"
                    />
                  ) : null}
                  <FluentIcon
                    icon={item.icon}
                    size="md"
                    className={active ? "text-[var(--fl2-brand-fg)]" : "text-[var(--fl2-ink-3)]"}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Interactive Presence Switcher Card in Nav Pane Footer */}
          <div
            style={{
              backgroundColor: "var(--fl2-surface-2)",
              borderColor: "var(--fl2-stroke-2)",
              boxShadow: "var(--fl2-shadow-2)",
            }}
            className="mt-auto space-y-2.5 rounded-[8px] border p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <FluentPersona
                initials="ME"
                name={isZh ? "陈达" : "Alex Chen"}
                secondaryText={t.presenceNames[myPresence]}
                status={myPresence}
                size="sm"
              />
              <span className="text-[10.5px] font-medium text-[var(--fl2-ink-3)]">
                {t.presenceLabel}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {(["available", "busy", "away", "dnd"] as FluentPresenceStatus[]).map((st) => {
                const active = myPresence === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setMyPresence(st)}
                    style={{
                      backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-3)",
                      borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                    }}
                    className="fl2-control fl2-focus inline-flex items-center gap-1 rounded-[4px] border px-2 py-1 text-[11px] font-medium text-[var(--fl2-ink-1)]"
                  >
                    <FluentPresenceBadge status={st} size={11} />
                    <span>{t.presenceNames[st]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Suite Area: Header + Multi-Tab Command Ribbon + Document Surface */}
        <main className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
          {/* Top Search + Primary Action */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <FluentInput
              value={query}
              onChange={setQuery}
              leadingIcon={Search}
              placeholder={t.searchPlaceholder}
              className="w-full sm:max-w-xs"
            />
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 text-xs text-[var(--fl2-ink-3)] lg:inline-flex">
                <FluentIcon
                  icon={Cloud}
                  size="xs"
                  className="text-[var(--fl2-presence-available)]"
                />
                {t.syncReady}
              </span>
              <FluentButton variant="primary" size="md" onClick={() => handleRibbonAction("new")}>
                <FluentIcon icon={Plus} size="sm" />
                <span>{t.newDoc}</span>
              </FluentButton>
            </div>
          </div>

          {/* Command Ribbon Tab Strip + Ribbon Bar */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {t.ribbonTabs.map((rt) => {
                  const active = ribbonTab === rt.id;
                  return (
                    <button
                      key={rt.id}
                      type="button"
                      onClick={() => setRibbonTab(rt.id as "home" | "insert" | "review")}
                      style={{
                        color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-2)",
                        borderBottomColor: active ? "var(--fl2-brand-fg)" : "transparent",
                      }}
                      className="fl2-control fl2-focus border-b-2 px-2.5 py-1 text-xs font-semibold"
                    >
                      {rt.label}
                    </button>
                  );
                })}
              </div>
              {ribbonNotice ? <FluentBadge tone="brand">{ribbonNotice}</FluentBadge> : null}
            </div>

            <FluentRibbonBar groups={ribbonGroups} onAction={handleRibbonAction} />
          </div>

          {/* Document List Card with Official Fluent 2 TabList Filter */}
          <section className="fl2-card flex min-w-0 flex-1 flex-col overflow-hidden">
            <div className="px-4 pt-2">
              <FluentTabList
                value={activeTab}
                onChange={setActiveTab}
                items={t.tabs.map((tab) => ({
                  value: tab.value,
                  label: tab.label,
                  count:
                    tab.value === "all"
                      ? docs.length
                      : tab.value === "shared"
                        ? docs.filter((d) => d.shared).length
                        : docs.filter((d) => d.pinned).length,
                }))}
              />
            </div>

            <div className="flex-1 divide-y divide-[var(--fl2-stroke-2)]">
              {filteredDocs.length === 0 ? (
                <div className="p-10 text-center text-xs text-[var(--fl2-ink-3)]">{t.empty}</div>
              ) : (
                filteredDocs.map((doc) => {
                  const active = selectedDoc?.id === doc.id;
                  const DocIcon = docIcon(doc.kind);
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedId(doc.id)}
                      style={{
                        backgroundColor: active ? "var(--fl2-brand-tint)" : "transparent",
                      }}
                      className="fl2-control flex cursor-pointer items-center justify-between gap-3 px-4 py-3 hover:bg-[var(--fl2-surface-subtle-hover)]"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <span
                          style={{
                            backgroundColor: "var(--fl2-surface-3)",
                            borderColor: "var(--fl2-stroke-2)",
                            color: "var(--fl2-brand-fg)",
                          }}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border"
                        >
                          <FluentIcon icon={DocIcon} size="sm" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-[13.5px] font-semibold text-[var(--fl2-ink-1)]">
                            {isZh ? doc.titleZh : doc.titleEn}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11.5px] text-[var(--fl2-ink-3)]">
                            <span className="inline-flex items-center gap-1">
                              <FluentPresenceBadge status={doc.ownerStatus} size={11} />
                              <span>{isZh ? doc.ownerZh : doc.ownerEn}</span>
                            </span>
                            <span>·</span>
                            <span>{isZh ? doc.updatedZh : doc.updatedEn}</span>
                            <span
                              style={{ fontFamily: "var(--fl2-font-mono)" }}
                              className="hidden sm:inline"
                            >
                              · {doc.size}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {doc.shared ? (
                          <span className="hidden sm:inline-flex">
                            <FluentBadge tone="neutral">{isZh ? "已共享" : "Shared"}</FluentBadge>
                          </span>
                        ) : null}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePin(doc.id);
                          }}
                          style={{
                            color: doc.pinned ? "var(--fl2-brand-fg)" : "var(--fl2-ink-3)",
                            backgroundColor: doc.pinned ? "var(--fl2-surface-3)" : "transparent",
                          }}
                          className="fl2-control fl2-focus flex h-7 w-7 items-center justify-center rounded-[4px] hover:bg-[var(--fl2-surface-subtle-hover)]"
                          title={t.pinAction}
                          aria-label={t.pinAction}
                        >
                          <FluentIcon icon={Pin} size="xs" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Selected File Quick Action Strip */}
            {selectedDoc ? (
              <div
                style={{
                  backgroundColor: "var(--fl2-surface-3)",
                  borderColor: "var(--fl2-stroke-2)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-xs"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <FluentBadge tone="brand">{selectedDoc.id}</FluentBadge>
                  <span className="truncate font-medium text-[var(--fl2-ink-1)]">
                    {isZh ? selectedDoc.titleZh : selectedDoc.titleEn}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FluentButton
                    variant="secondary"
                    size="sm"
                    onClick={() => handleRibbonAction("share")}
                  >
                    <FluentIcon icon={Share2} size="xs" />
                    {t.shareAction}
                  </FluentButton>
                </div>
              </div>
            ) : null}
          </section>
        </main>
      </div>
    </div>
  );
}
