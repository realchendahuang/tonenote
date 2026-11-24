import {
  Archive,
  ArrowRight,
  Bell,
  Check,
  Copy,
  CreditCard,
  Inbox,
  Mail,
  Search,
  Send,
  Shield,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  RegistryKitMark,
  ShadcnAlert,
  ShadcnBadge,
  ShadcnButton,
  ShadcnCard,
  ShadcnCheckbox,
  ShadcnCommandDialog,
  ShadcnInput,
  ShadcnKbd,
  ShadcnSeparator,
  ShadcnSwitch,
} from "../primitives";

type ShowcaseTab = "cards" | "dashboard" | "mail" | "tasks" | "authentication";
type RadiusScale = "0px" | "6px" | "8px" | "12px";

interface MailMessage {
  id: string;
  sender: string;
  email: string;
  subject: { zh: string; en: string };
  preview: { zh: string; en: string };
  time: string;
  tag: string;
  unread: boolean;
}

interface TaskRow {
  id: string;
  title: { zh: string; en: string };
  status: "in-progress" | "todo" | "done" | "backlog";
  priority: "High" | "Medium" | "Low";
  label: string;
  checked: boolean;
}

const MAIL_ITEMS: MailMessage[] = [
  {
    id: "m-1",
    sender: "William Smith",
    email: "williamsmith@example.com",
    subject: { zh: "Q4 组件库发版会议纪要", en: "Meeting Tomorrow — Q4 Release" },
    preview: {
      zh: "明天上午十点同步 Sidebar 与 Chart 块的新版源码结构，请提前确认 PR 里的样式变量改动。",
      en: "Let's walk through the updated Sidebar and Chart block structures tomorrow at 10 AM before tagging.",
    },
    time: "09:42",
    tag: "work",
    unread: true,
  },
  {
    id: "m-2",
    sender: "Alice Chen",
    email: "alice.chen@example.com",
    subject: { zh: "Re: 项目脚手架更新说明", en: "Re: CLI Registry Schema Update" },
    preview: {
      zh: "我们已将新组件的依赖项声明精简到单文件 JSON，CLI 拉取速度提升明显，欢迎体验反馈。",
      en: "Registry item manifests are now single-file JSON schemas—install latency dropped cleanly across workspaces.",
    },
    time: "08:15",
    tag: "registry",
    unread: false,
  },
  {
    id: "m-3",
    sender: "Bob Johnson",
    email: "bobjohnson@example.com",
    subject: { zh: "周末骑行与团队聚餐安排", en: "Weekend Plans & Team Lunch" },
    preview: {
      zh: "周五中午定在滨江咖啡馆小聚，顺便聊聊下个月开源贡献者工作坊的议题。",
      en: "Reserved tables downtown for Friday lunch to catch up and map out next month's contributor meetup.",
    },
    time: "Yesterday",
    tag: "personal",
    unread: false,
  },
];

const INITIAL_TASKS: TaskRow[] = [
  {
    id: "TASK-8782",
    title: {
      zh: "优化 DataTable 顶部工具栏的分面筛选交互",
      en: "Refine faceted filter toolbar inside DataTable block",
    },
    status: "in-progress",
    priority: "High",
    label: "Feature",
    checked: true,
  },
  {
    id: "TASK-7878",
    title: {
      zh: "为 Command ⌘K 面板补充键盘上下循环选择",
      en: "Add cyclic keyboard arrow navigation to Command palette",
    },
    status: "todo",
    priority: "Medium",
    label: "Enhancement",
    checked: false,
  },
  {
    id: "TASK-7839",
    title: {
      zh: "修复 Sheet 抽屉关闭时的焦点还原逻辑",
      en: "Restore trigger focus cleanly after dismissing Sheet drawer",
    },
    status: "done",
    priority: "High",
    label: "Bug",
    checked: true,
  },
  {
    id: "TASK-5562",
    title: {
      zh: "新增暗色模式折线图与柱状图示例块",
      en: "Publish dark-mode bar and area chart blocks",
    },
    status: "backlog",
    priority: "Low",
    label: "Docs",
    checked: false,
  },
];

export default function ShadcnLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"docs" | "components" | "blocks" | "themes">(
    "blocks"
  );
  const [showcase, setShowcase] = React.useState<ShowcaseTab>("cards");
  const [radius, setRadius] = React.useState<RadiusScale>("8px");
  const [cmdOpen, setCmdOpen] = React.useState(false);

  // Cards showcase interactive state
  const [strictCookies, setStrictCookies] = React.useState(true);
  const [functionalCookies, setFunctionalCookies] = React.useState(false);
  const [paymentMethod, setPaymentMethod] = React.useState<"card" | "apple" | "paypal">("card");
  const [notifyLevel, setNotifyLevel] = React.useState<"all" | "mentions" | "none">("mentions");
  const [memberRoles, setMemberRoles] = React.useState<Record<string, string>>({
    sofia: "Owner",
    jackson: "Developer",
    isabella: "Billing",
  });
  const [copiedLink, setCopiedLink] = React.useState(false);
  const [cardNotice, setCardNotice] = React.useState<string | null>(null);

  // Mail showcase state
  const [selectedMailId, setSelectedMailId] = React.useState<string>("m-1");
  const [mailReply, setMailReply] = React.useState("");
  const [sentReplies, setSentReplies] = React.useState<string[]>([]);

  // Tasks showcase state
  const [tasks, setTasks] = React.useState<TaskRow[]>(INITIAL_TASKS);
  const [taskQuery, setTaskQuery] = React.useState("");

  // Auth showcase state
  const [authEmail, setAuthEmail] = React.useState("name@example.com");
  const [authSubmitted, setAuthSubmitted] = React.useState(false);

  const selectedMail = MAIL_ITEMS.find((m) => m.id === selectedMailId) ?? MAIL_ITEMS[0];
  const filteredTasks = tasks.filter(
    (t) =>
      !taskQuery.trim() ||
      t.id.toLowerCase().includes(taskQuery.toLowerCase()) ||
      t.title.en.toLowerCase().includes(taskQuery.toLowerCase()) ||
      t.title.zh.includes(taskQuery)
  );

  const cycleRole = (key: string) => {
    const order = ["Owner", "Developer", "Billing"];
    setMemberRoles((prev) => {
      const next = order[(order.indexOf(prev[key]) + 1) % order.length];
      return { ...prev, [key]: next };
    });
  };

  const handleCopyShare = () => {
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1200);
  };

  const handleSendMail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mailReply.trim()) return;
    setSentReplies((prev) => [...prev, mailReply.trim()]);
    setMailReply("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, checked: !t.checked } : t)));
  };

  const cardStyle: React.CSSProperties = { borderRadius: radius };
  const ctrlRadius = radius === "0px" ? "0px" : radius === "12px" ? "8px" : "6px";

  const revenueBars = [
    { m: "Jan", h: 42 },
    { m: "Feb", h: 68 },
    { m: "Mar", h: 54 },
    { m: "Apr", h: 86 },
    { m: "May", h: 62 },
    { m: "Jun", h: 94 },
    { m: "Jul", h: 74 },
    { m: "Aug", h: 82 },
    { m: "Sep", h: 58 },
    { m: "Oct", h: 90 },
    { m: "Nov", h: 78 },
    { m: "Dec", h: 98 },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Razor-Clean ui.shadcn.com Header with Real <nav> */}
      <header
        style={{
          backgroundColor: "var(--shd-bg)",
          borderColor: "var(--shd-border)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <RegistryKitMark className="h-5 w-5" />
              <span className="text-sm font-bold tracking-[-0.025em]">RegistryKit</span>
            </div>

            <nav
              aria-label={isZh ? "顶部导航" : "Main navigation"}
              className="hidden items-center gap-5 md:flex"
            >
              {(
                [
                  { id: "docs", zh: "文档", en: "Docs" },
                  { id: "components", zh: "组件", en: "Components" },
                  { id: "blocks", zh: "示例块", en: "Blocks" },
                  { id: "themes", zh: "主题", en: "Themes" },
                ] as const
              ).map((item) => {
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    style={{
                      color: active ? "var(--shd-ink)" : "var(--shd-ink-muted)",
                    }}
                    className="shd-ctrl cursor-pointer text-[13px] font-medium hover:text-[var(--shd-ink)]"
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              style={{
                backgroundColor: "var(--shd-bg-subtle)",
                borderColor: "var(--shd-border)",
                color: "var(--shd-ink-muted)",
                borderRadius: ctrlRadius,
              }}
              className="shd-ctrl shd-focus inline-flex h-8 cursor-pointer items-center gap-3 border px-2.5 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <Search size={13} />
                <span className="hidden sm:inline">
                  {isZh ? "搜索文档与组件..." : "Search documentation..."}
                </span>
              </span>
              <ShadcnKbd>⌘K</ShadcnKbd>
            </button>

            <ShadcnButton
              variant="default"
              size="sm"
              style={{ borderRadius: ctrlRadius }}
              onClick={() => setShowcase("dashboard")}
            >
              <span>{isZh ? "新建项目" : "New Project"}</span>
            </ShadcnButton>
          </div>
        </div>
      </header>

      {/* Authentic ui.shadcn.com Crisp Typographic Hero */}
      <section
        style={{ borderColor: "var(--shd-border)" }}
        className="border-b px-4 py-10 sm:px-6 sm:py-14"
      >
        <div className="mx-auto max-w-6xl space-y-5">
          <button
            type="button"
            onClick={() => setShowcase("dashboard")}
            style={{
              backgroundColor: "var(--shd-bg-subtle)",
              borderColor: "var(--shd-border)",
              color: "var(--shd-ink)",
              borderRadius: "var(--shd-radius-pill)",
            }}
            className="shd-ctrl shd-focus inline-flex cursor-pointer items-center gap-2 border px-3 py-1 text-xs font-medium"
          >
            <span
              style={{ backgroundColor: "var(--shd-primary)" }}
              className="h-1.5 w-1.5 rounded-full"
            />
            <span>
              {isZh ? "新版 Blocks 与侧边栏原语已上线" : "New Blocks, Charts & Sidebar Primitives"}
            </span>
            <ArrowRight size={12} style={{ color: "var(--shd-ink-muted)" }} />
          </button>

          <h1 className="max-w-3xl text-3xl leading-[1.1] font-bold tracking-[-0.04em] sm:text-5xl">
            {isZh ? "打造完全属于你的开源组件库" : "Build your component library."}
          </h1>

          <p
            style={{ color: "var(--shd-ink-muted)" }}
            className="max-w-2xl text-sm leading-relaxed sm:text-base"
          >
            {isZh
              ? "一套克制锐利、无障碍可组合的组件与页面块集合。源码直接拷贝进你的仓库，自由修改每一行样式与结构。Open Source. Open Code."
              : "A set of beautifully-designed, accessible components and a code distribution platform. Copy and paste into your apps. Open Source. Open Code."}
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <ShadcnButton
              variant="default"
              size="md"
              style={{ borderRadius: ctrlRadius }}
              onClick={() => setCmdOpen(true)}
            >
              <span>{isZh ? "快速开始" : "Get Started"}</span>
            </ShadcnButton>
            <ShadcnButton
              variant="ghost"
              size="md"
              style={{ borderRadius: ctrlRadius }}
              onClick={() => setShowcase("dashboard")}
            >
              <span>{isZh ? "浏览应用示例" : "Browse Blocks"}</span>
              <ArrowRight size={14} />
            </ShadcnButton>
          </div>
        </div>
      </section>

      {/* Signature ui.shadcn.com Live Blocks Showcase */}
      <main className="mx-auto w-full max-w-6xl flex-1 space-y-4 px-4 py-7 sm:px-6">
        {/* Showcase Tabs + Radius Selector */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Examples">
            {(
              [
                { id: "cards", zh: "卡片合集", en: "Cards" },
                { id: "dashboard", zh: "仪表盘", en: "Dashboard" },
                { id: "mail", zh: "邮件客户端", en: "Mail" },
                { id: "tasks", zh: "任务列表", en: "Tasks" },
                { id: "authentication", zh: "登录页", en: "Authentication" },
              ] as const
            ).map((tab) => {
              const active = showcase === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setShowcase(tab.id)}
                  style={{
                    backgroundColor: active ? "var(--shd-bg-muted)" : "transparent",
                    color: active ? "var(--shd-ink)" : "var(--shd-ink-muted)",
                    borderRadius: "var(--shd-radius-pill)",
                  }}
                  className="shd-ctrl shd-focus cursor-pointer px-3.5 py-1.5 text-xs font-medium"
                >
                  {isZh ? tab.zh : tab.en}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <span style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
              {isZh ? "圆角" : "Radius"}
            </span>
            {(["0px", "6px", "8px", "12px"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRadius(r)}
                style={{
                  backgroundColor: radius === r ? "var(--shd-primary)" : "var(--shd-bg-subtle)",
                  color: radius === r ? "var(--shd-ink-on-primary)" : "var(--shd-ink-muted)",
                  borderColor: "var(--shd-border)",
                  borderRadius: "4px",
                  fontFamily: "var(--shd-font-mono)",
                }}
                className="shd-ctrl cursor-pointer border px-2 py-0.5 text-[11px] font-medium"
              >
                {r === "0px" ? "0" : r}
              </button>
            ))}
          </div>
        </div>

        {/* Framed Live Application Stage */}
        <div
          style={{
            backgroundColor: "var(--shd-bg-subtle)",
            borderColor: "var(--shd-border)",
            borderRadius: radius,
          }}
          className="overflow-hidden border p-4 sm:p-6"
        >
          {cardNotice && (
            <div className="mb-4">
              <ShadcnAlert tone="success" title={cardNotice}>
                {isZh ? "操作已实时同步至示例状态。" : "Interactive showcase state updated."}
              </ShadcnAlert>
            </div>
          )}

          {/* TAB 1: CARDS COLLAGE (Iconic ui.shadcn.com Default Showcase) */}
          {showcase === "cards" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {/* Column 1 */}
              <div className="space-y-4">
                <ShadcnCard style={cardStyle} className="space-y-4 p-5">
                  <div className="space-y-1">
                    <h2 className="text-base font-semibold tracking-[-0.02em]">
                      {isZh ? "创建工作区账号" : "Create an account"}
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "输入工作邮箱以立即初始化组件仓库。"
                        : "Enter your email below to create your account."}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <ShadcnButton variant="outline" size="sm" style={{ borderRadius: ctrlRadius }}>
                      GitHub
                    </ShadcnButton>
                    <ShadcnButton variant="outline" size="sm" style={{ borderRadius: ctrlRadius }}>
                      Google
                    </ShadcnButton>
                  </div>
                  <div className="relative flex items-center justify-center">
                    <ShadcnSeparator />
                    <span
                      style={{
                        backgroundColor: "var(--shd-bg-card)",
                        color: "var(--shd-ink-muted)",
                      }}
                      className="absolute px-2 text-[10px] uppercase"
                    >
                      {isZh ? "或使用邮箱" : "Or continue with"}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <ShadcnInput label={isZh ? "邮箱" : "Email"} defaultValue="m@example.com" />
                    <ShadcnInput
                      label={isZh ? "密码" : "Password"}
                      type="password"
                      defaultValue="••••••••••"
                    />
                  </div>
                  <ShadcnButton
                    variant="default"
                    size="md"
                    className="w-full"
                    style={{ borderRadius: ctrlRadius }}
                    onClick={() =>
                      setCardNotice(isZh ? "已创建示例工作区账号" : "Demo account created")
                    }
                  >
                    {isZh ? "创建账号" : "Create account"}
                  </ShadcnButton>
                </ShadcnCard>

                <ShadcnCard style={cardStyle} className="space-y-4 p-5">
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold">
                      {isZh ? "Cookie 偏好设置" : "Cookie Settings"}
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "管理当前工作区的隐私与会话偏好。"
                        : "Manage your privacy and cookie preferences."}
                    </p>
                  </div>
                  <ShadcnSwitch
                    checked={strictCookies}
                    onChange={setStrictCookies}
                    label={isZh ? "严格必要 Cookie" : "Strictly Necessary"}
                    description={
                      isZh ? "保障基本登录态与安全校验。" : "Essential for core session security."
                    }
                  />
                  <ShadcnSwitch
                    checked={functionalCookies}
                    onChange={setFunctionalCookies}
                    label={isZh ? "功能性偏好记忆" : "Functional Cookies"}
                    description={
                      isZh
                        ? "记住主题圆角与上次查看的区块。"
                        : "Remembers layout and radius settings."
                    }
                  />
                </ShadcnCard>
              </div>

              {/* Column 2 */}
              <div className="space-y-4">
                <ShadcnCard style={cardStyle} className="space-y-4 p-5">
                  <div className="space-y-1">
                    <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                      <Users size={14} style={{ color: "var(--shd-ink-muted)" }} />
                      <span>{isZh ? "团队成员权限" : "Team Members"}</span>
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "点击右侧角色按钮即时切换协作者权限。"
                        : "Click a role pill to cycle workspace permissions."}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {[
                      { id: "sofia", initials: "SD", name: "Sofia Davis", email: "m@example.com" },
                      {
                        id: "jackson",
                        initials: "JL",
                        name: "Jackson Lee",
                        email: "p@example.com",
                      },
                      {
                        id: "isabella",
                        initials: "IN",
                        name: "Isabella Nguyen",
                        email: "i@example.com",
                      },
                    ].map((member) => (
                      <div key={member.id} className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            style={{
                              backgroundColor: "var(--shd-bg-muted)",
                              color: "var(--shd-ink)",
                            }}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold"
                          >
                            {member.initials}
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-medium">{member.name}</div>
                            <div
                              style={{ color: "var(--shd-ink-muted)" }}
                              className="truncate text-[11px]"
                            >
                              {member.email}
                            </div>
                          </div>
                        </div>
                        <ShadcnButton
                          variant="outline"
                          size="xs"
                          style={{ borderRadius: ctrlRadius }}
                          onClick={() => cycleRole(member.id)}
                        >
                          {memberRoles[member.id]}
                        </ShadcnButton>
                      </div>
                    ))}
                  </div>
                </ShadcnCard>

                <ShadcnCard style={cardStyle} className="space-y-4 p-5">
                  <div className="space-y-1">
                    <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                      <CreditCard size={14} style={{ color: "var(--shd-ink-muted)" }} />
                      <span>{isZh ? "支付方式" : "Payment Method"}</span>
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "为团队订阅添加新的结算方式。"
                        : "Add a new payment method to your account."}
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "card", label: isZh ? "银行卡" : "Card" },
                        { id: "apple", label: "Apple Pay" },
                        { id: "paypal", label: "PayPal" },
                      ] as const
                    ).map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        style={{
                          borderColor:
                            paymentMethod === method.id ? "var(--shd-ring)" : "var(--shd-border)",
                          backgroundColor:
                            paymentMethod === method.id
                              ? "var(--shd-bg-subtle)"
                              : "var(--shd-bg-card)",
                          borderRadius: ctrlRadius,
                        }}
                        className="shd-ctrl cursor-pointer border py-3 text-center text-xs font-medium"
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                  <ShadcnInput label={isZh ? "持卡人姓名" : "Name"} defaultValue="First Last" />
                  <ShadcnInput
                    label={isZh ? "卡号" : "Card number"}
                    defaultValue="4242 •••• •••• 4242"
                  />
                  <ShadcnButton
                    variant="default"
                    size="sm"
                    className="w-full"
                    style={{ borderRadius: ctrlRadius }}
                    onClick={() =>
                      setCardNotice(
                        isZh
                          ? `已更新默认结算方式：${paymentMethod}`
                          : `Updated payment method: ${paymentMethod}`
                      )
                    }
                  >
                    {isZh ? "继续" : "Continue"}
                  </ShadcnButton>
                </ShadcnCard>
              </div>

              {/* Column 3 */}
              <div className="space-y-4 md:col-span-2 lg:col-span-1">
                <ShadcnCard style={cardStyle} className="space-y-3.5 p-5">
                  <div className="space-y-1">
                    <h2 className="text-sm font-semibold">
                      {isZh ? "分享此文档" : "Share this document"}
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "持有链接的成员均可查看组件规范。"
                        : "Anyone with the link can view this document."}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <input
                      readOnly
                      value="https://example.com/link/to/document"
                      style={{
                        backgroundColor: "var(--shd-bg-subtle)",
                        borderColor: "var(--shd-border)",
                        color: "var(--shd-ink-secondary)",
                        borderRadius: ctrlRadius,
                        fontFamily: "var(--shd-font-mono)",
                      }}
                      className="h-8 min-w-0 flex-1 border px-2.5 text-[11px]"
                    />
                    <ShadcnButton
                      variant="secondary"
                      size="sm"
                      style={{ borderRadius: ctrlRadius }}
                      onClick={handleCopyShare}
                    >
                      {copiedLink ? <Check size={12} /> : <Copy size={12} />}
                      <span>
                        {copiedLink ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                      </span>
                    </ShadcnButton>
                  </div>
                </ShadcnCard>

                <ShadcnCard style={cardStyle} className="space-y-3 p-5">
                  <div className="space-y-1">
                    <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                      <Bell size={14} style={{ color: "var(--shd-ink-muted)" }} />
                      <span>{isZh ? "通知偏好" : "Notifications"}</span>
                    </h2>
                    <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh
                        ? "选择你希望接收的通知范围。"
                        : "Choose what you want to be notified about."}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    {(
                      [
                        {
                          id: "all",
                          zh: "全部动态",
                          en: "Everything",
                          descZh: "邮件汇总、@提及与所有状态更新。",
                          descEn: "Email digest, mentions & all activity.",
                        },
                        {
                          id: "mentions",
                          zh: "仅重要提及",
                          en: "Available",
                          descZh: "仅在直接提及或私信时推送。",
                          descEn: "Only mentions and direct comments.",
                        },
                        {
                          id: "none",
                          zh: "免打扰模式",
                          en: "Ignoring",
                          descZh: "关闭除安全告警外的全部推送。",
                          descEn: "Turn off all non-security notifications.",
                        },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setNotifyLevel(opt.id)}
                        style={{
                          backgroundColor:
                            notifyLevel === opt.id ? "var(--shd-bg-muted)" : "transparent",
                          borderRadius: ctrlRadius,
                        }}
                        className="shd-ctrl flex w-full cursor-pointer items-start justify-between gap-2 p-2.5 text-left"
                      >
                        <div>
                          <div className="text-xs font-medium">{isZh ? opt.zh : opt.en}</div>
                          <div style={{ color: "var(--shd-ink-muted)" }} className="text-[11px]">
                            {isZh ? opt.descZh : opt.descEn}
                          </div>
                        </div>
                        {notifyLevel === opt.id && (
                          <Check
                            size={14}
                            style={{ color: "var(--shd-ink)" }}
                            className="mt-0.5 shrink-0"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </ShadcnCard>
              </div>
            </div>
          )}

          {/* TAB 2: DASHBOARD */}
          {showcase === "dashboard" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <ShadcnBadge variant="outline">Acme Inc.</ShadcnBadge>
                  <span className="text-sm font-semibold">
                    {isZh ? "业务概览仪表盘" : "Dashboard Overview"}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    style={{
                      backgroundColor: "var(--shd-bg-card)",
                      borderColor: "var(--shd-border)",
                      color: "var(--shd-ink-muted)",
                      borderRadius: ctrlRadius,
                      fontFamily: "var(--shd-font-mono)",
                    }}
                    className="border px-2.5 py-1 text-xs"
                  >
                    Jan 20, 2026 - Feb 09, 2026
                  </span>
                  <ShadcnButton
                    variant="default"
                    size="xs"
                    style={{ borderRadius: ctrlRadius }}
                    onClick={() =>
                      setCardNotice(isZh ? "已导出 CSV 报表" : "Exported dashboard CSV report")
                    }
                  >
                    {isZh ? "导出" : "Download"}
                  </ShadcnButton>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {[
                  {
                    label: isZh ? "总营收" : "Total Revenue",
                    value: "$45,231.89",
                    delta: "+20.1%",
                  },
                  { label: isZh ? "订阅用户" : "Subscriptions", value: "+2,350", delta: "+180.1%" },
                  { label: isZh ? "成交笔数" : "Sales", value: "+12,234", delta: "+19%" },
                  { label: isZh ? "当前在线" : "Active Now", value: "+573", delta: "+201/hr" },
                ].map((kpi) => (
                  <ShadcnCard key={kpi.label} style={cardStyle} className="space-y-1.5 p-4">
                    <div style={{ color: "var(--shd-ink-muted)" }} className="text-xs font-medium">
                      {kpi.label}
                    </div>
                    <div className="shd-tabular text-xl font-bold tracking-tight">{kpi.value}</div>
                    <div style={{ color: "var(--shd-ink-muted)" }} className="text-[11px]">
                      {kpi.delta} {isZh ? "较上月" : "from last month"}
                    </div>
                  </ShadcnCard>
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-12">
                <ShadcnCard style={cardStyle} className="space-y-4 p-5 lg:col-span-7">
                  <div className="text-sm font-semibold">{isZh ? "月度趋势" : "Overview"}</div>
                  <div className="flex h-44 items-end gap-2 pt-2">
                    {revenueBars.map((bar) => (
                      <div key={bar.m} className="flex flex-1 flex-col items-center gap-1.5">
                        <div className="flex h-36 w-full items-end">
                          <div
                            style={{
                              height: `${bar.h}%`,
                              backgroundColor: "var(--shd-primary)",
                              borderRadius: "4px 4px 0 0",
                            }}
                            className="w-full"
                          />
                        </div>
                        <span
                          style={{
                            color: "var(--shd-ink-muted)",
                            fontFamily: "var(--shd-font-mono)",
                          }}
                          className="text-[10px]"
                        >
                          {bar.m}
                        </span>
                      </div>
                    ))}
                  </div>
                </ShadcnCard>

                <ShadcnCard style={cardStyle} className="space-y-3.5 p-5 lg:col-span-5">
                  <div>
                    <div className="text-sm font-semibold">
                      {isZh ? "近期订单" : "Recent Sales"}
                    </div>
                    <div style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                      {isZh ? "本月累计完成 265 笔企业订阅。" : "You made 265 sales this month."}
                    </div>
                  </div>
                  <div className="space-y-3">
                    {[
                      {
                        name: "Olivia Martin",
                        email: "olivia.martin@email.com",
                        amount: "+$1,999.00",
                      },
                      { name: "Jackson Lee", email: "jackson.lee@email.com", amount: "+$39.00" },
                      {
                        name: "Isabella Nguyen",
                        email: "isabella.n@email.com",
                        amount: "+$299.00",
                      },
                      { name: "William Kim", email: "will@email.com", amount: "+$99.00" },
                    ].map((sale) => (
                      <div
                        key={sale.email}
                        className="flex items-center justify-between gap-2 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-medium">{sale.name}</div>
                          <div
                            style={{ color: "var(--shd-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {sale.email}
                          </div>
                        </div>
                        <span className="shd-tabular shrink-0 font-mono font-semibold">
                          {sale.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </ShadcnCard>
              </div>
            </div>
          )}

          {/* TAB 3: MAIL CLIENT */}
          {showcase === "mail" && (
            <ShadcnCard style={cardStyle} className="grid overflow-hidden lg:grid-cols-12">
              <div
                style={{ borderColor: "var(--shd-border)" }}
                className="space-y-1 border-b p-3 lg:col-span-3 lg:border-r lg:border-b-0"
              >
                {[
                  {
                    label: isZh ? "收件箱" : "Inbox",
                    count: "128",
                    icon: <Inbox size={14} />,
                    active: true,
                  },
                  {
                    label: isZh ? "已发送" : "Sent",
                    count: "24",
                    icon: <Send size={14} />,
                    active: false,
                  },
                  {
                    label: isZh ? "归档" : "Archive",
                    count: "89",
                    icon: <Archive size={14} />,
                    active: false,
                  },
                ].map((folder) => (
                  <div
                    key={folder.label}
                    style={{
                      backgroundColor: folder.active ? "var(--shd-primary)" : "transparent",
                      color: folder.active
                        ? "var(--shd-ink-on-primary)"
                        : "var(--shd-ink-secondary)",
                      borderRadius: ctrlRadius,
                    }}
                    className="flex items-center justify-between px-2.5 py-2 text-xs font-medium"
                  >
                    <span className="flex items-center gap-2">
                      {folder.icon}
                      <span>{folder.label}</span>
                    </span>
                    <span className="shd-tabular font-mono text-[11px]">{folder.count}</span>
                  </div>
                ))}
              </div>

              <div
                style={{ borderColor: "var(--shd-border)" }}
                className="space-y-2 border-b p-3 lg:col-span-4 lg:border-r lg:border-b-0"
              >
                {MAIL_ITEMS.map((msg) => {
                  const active = msg.id === selectedMail.id;
                  return (
                    <button
                      key={msg.id}
                      type="button"
                      onClick={() => setSelectedMailId(msg.id)}
                      style={{
                        backgroundColor: active ? "var(--shd-bg-muted)" : "transparent",
                        borderColor: "var(--shd-border)",
                        borderRadius: ctrlRadius,
                      }}
                      className="shd-ctrl flex w-full cursor-pointer flex-col gap-1 border p-3 text-left"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold">{msg.sender}</span>
                        <span style={{ color: "var(--shd-ink-muted)" }} className="text-[11px]">
                          {msg.time}
                        </span>
                      </div>
                      <div className="truncate text-xs font-medium">
                        {isZh ? msg.subject.zh : msg.subject.en}
                      </div>
                      <p
                        style={{ color: "var(--shd-ink-muted)" }}
                        className="line-clamp-2 text-[11px]"
                      >
                        {isZh ? msg.preview.zh : msg.preview.en}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between gap-4 p-4 lg:col-span-5">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm font-semibold">
                        {isZh ? selectedMail.subject.zh : selectedMail.subject.en}
                      </div>
                      <div style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                        {selectedMail.sender} &lt;{selectedMail.email}&gt;
                      </div>
                    </div>
                    <ShadcnBadge variant="secondary">{selectedMail.tag}</ShadcnBadge>
                  </div>
                  <ShadcnSeparator />
                  <p
                    style={{ color: "var(--shd-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh ? selectedMail.preview.zh : selectedMail.preview.en}
                  </p>
                  {sentReplies.map((r, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor: "var(--shd-bg-muted)",
                        borderRadius: ctrlRadius,
                      }}
                      className="p-2.5 text-xs"
                    >
                      <span className="font-semibold">{isZh ? "已回复：" : "Sent: "}</span>
                      {r}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSendMail} className="flex gap-2">
                  <input
                    value={mailReply}
                    onChange={(e) => setMailReply(e.target.value)}
                    placeholder={
                      isZh ? `回复 ${selectedMail.sender}...` : `Reply to ${selectedMail.sender}...`
                    }
                    style={{
                      backgroundColor: "var(--shd-bg-card)",
                      borderColor: "var(--shd-input)",
                      color: "var(--shd-ink)",
                      borderRadius: ctrlRadius,
                    }}
                    className="shd-ctrl shd-focus h-8 min-w-0 flex-1 border px-2.5 text-xs"
                  />
                  <ShadcnButton
                    type="submit"
                    variant="default"
                    size="sm"
                    style={{ borderRadius: ctrlRadius }}
                  >
                    <Mail size={12} />
                    <span>{isZh ? "发送" : "Send"}</span>
                  </ShadcnButton>
                </form>
              </div>
            </ShadcnCard>
          )}

          {/* TAB 4: TASKS TABLE */}
          {showcase === "tasks" && (
            <ShadcnCard style={cardStyle} className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold">{isZh ? "欢迎回来" : "Welcome back!"}</h2>
                  <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "以下是本月迭代的任务进度清单。"
                      : "Here is the list of tasks for this sprint."}
                  </p>
                </div>
                <input
                  value={taskQuery}
                  onChange={(e) => setTaskQuery(e.target.value)}
                  placeholder={isZh ? "筛选任务..." : "Filter tasks..."}
                  style={{
                    backgroundColor: "var(--shd-bg-card)",
                    borderColor: "var(--shd-input)",
                    color: "var(--shd-ink)",
                    borderRadius: ctrlRadius,
                  }}
                  className="shd-ctrl shd-focus h-8 w-52 border px-3 text-xs"
                />
              </div>

              <div
                style={{ borderColor: "var(--shd-border)", borderRadius: ctrlRadius }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--shd-bg-muted)",
                        borderColor: "var(--shd-border)",
                        color: "var(--shd-ink-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="w-10 px-3 py-2" />
                      <th className="px-3 py-2 font-medium">Task</th>
                      <th className="px-3 py-2 font-medium">{isZh ? "标题" : "Title"}</th>
                      <th className="px-3 py-2 font-medium">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3 py-2 font-medium">{isZh ? "优先级" : "Priority"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTasks.map((row) => (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--shd-border)" }}
                        className="border-b last:border-b-0"
                      >
                        <td className="px-3 py-2.5">
                          <ShadcnCheckbox
                            checked={row.checked}
                            onChange={() => toggleTask(row.id)}
                            ariaLabel={row.id}
                          />
                        </td>
                        <td
                          style={{ fontFamily: "var(--shd-font-mono)" }}
                          className="px-3 py-2.5 font-medium"
                        >
                          {row.id}
                        </td>
                        <td className="px-3 py-2.5">
                          <span className="mr-2">
                            <ShadcnBadge variant="outline">{row.label}</ShadcnBadge>
                          </span>
                          <span className="font-medium">{isZh ? row.title.zh : row.title.en}</span>
                        </td>
                        <td className="px-3 py-2.5">
                          <ShadcnBadge variant={row.status === "done" ? "success" : "secondary"}>
                            {row.status}
                          </ShadcnBadge>
                        </td>
                        <td style={{ color: "var(--shd-ink-muted)" }} className="px-3 py-2.5">
                          {row.priority}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ShadcnCard>
          )}

          {/* TAB 5: AUTHENTICATION SPLIT */}
          {showcase === "authentication" && (
            <ShadcnCard style={cardStyle} className="grid overflow-hidden md:grid-cols-2">
              <div
                style={{
                  backgroundColor: "var(--shd-primary)",
                  color: "var(--shd-ink-on-primary)",
                }}
                className="flex flex-col justify-between gap-8 p-6"
              >
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Shield size={16} />
                  <span>Acme Inc.</span>
                </div>
                <blockquote className="space-y-2">
                  <p className="text-sm leading-relaxed">
                    {isZh
                      ? "“这套开源组件让我们节省了数周前端搭建时间，同时完整掌握每一行组件代码与样式细节。”"
                      : "“This library has saved us countless hours of engineering work and let us ship crisp interfaces with full code ownership.”"}
                  </p>
                  <footer className="text-xs opacity-80">Sofia Davis</footer>
                </blockquote>
              </div>

              <div className="flex flex-col justify-center space-y-4 p-6">
                <div className="space-y-1 text-center">
                  <h2 className="text-lg font-semibold tracking-tight">
                    {isZh ? "创建账号" : "Create an account"}
                  </h2>
                  <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "输入你的工作邮箱以继续"
                      : "Enter your email below to create your account"}
                  </p>
                </div>
                <ShadcnInput
                  label={isZh ? "工作邮箱" : "Email"}
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                />
                <ShadcnButton
                  variant="default"
                  size="md"
                  className="w-full"
                  style={{ borderRadius: ctrlRadius }}
                  onClick={() => setAuthSubmitted(true)}
                >
                  {isZh ? "使用邮箱登录" : "Sign In with Email"}
                </ShadcnButton>
                {authSubmitted && (
                  <ShadcnAlert tone="success" title={isZh ? "验证邮件已发出" : "Magic Link Sent"}>
                    {authEmail}
                  </ShadcnAlert>
                )}
              </div>
            </ShadcnCard>
          )}
        </div>
      </main>

      {/* Minimal Monochrome Footer */}
      <footer
        style={{
          backgroundColor: "var(--shd-bg)",
          borderColor: "var(--shd-border)",
          color: "var(--shd-ink-muted)",
        }}
        className="mt-8 border-t px-4 py-6 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-xs">
          <span>
            {isZh
              ? "Built in the open · MIT 开源组件注册表"
              : "Built in the open · Source available under MIT License."}
          </span>
          <div className="flex items-center gap-4">
            <span>Docs</span>
            <span>Blocks</span>
            <span>Themes</span>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1 font-mono"
            >
              <span>Search</span>
              <ShadcnKbd>⌘K</ShadcnKbd>
            </button>
          </div>
        </div>
      </footer>

      <ShadcnCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        placeholder={isZh ? "搜索组件、示例块或主题..." : "Search blocks, components, or themes..."}
        emptyLabel={isZh ? "未找到匹配结果。" : "No results found."}
        items={[
          {
            id: "go-cards",
            group: isZh ? "示例块" : "Examples",
            label: isZh ? "Cards 卡片合集" : "Cards Showcase",
            shortcut: "G C",
            onSelect: () => setShowcase("cards"),
          },
          {
            id: "go-dash",
            group: isZh ? "示例块" : "Examples",
            label: isZh ? "Dashboard 仪表盘" : "Analytics Dashboard",
            shortcut: "G D",
            onSelect: () => setShowcase("dashboard"),
          },
          {
            id: "go-mail",
            group: isZh ? "示例块" : "Examples",
            label: isZh ? "Mail 邮件客户端" : "Mail Inbox App",
            shortcut: "G M",
            onSelect: () => setShowcase("mail"),
          },
          {
            id: "go-tasks",
            group: isZh ? "示例块" : "Examples",
            label: isZh ? "Tasks 任务表格" : "Tasks DataTable",
            shortcut: "G T",
            onSelect: () => setShowcase("tasks"),
          },
          {
            id: "go-auth",
            group: isZh ? "示例块" : "Examples",
            label: isZh ? "Authentication 登录页" : "Split Authentication",
            shortcut: "G A",
            onSelect: () => setShowcase("authentication"),
          },
        ]}
      />
    </div>
  );
}
