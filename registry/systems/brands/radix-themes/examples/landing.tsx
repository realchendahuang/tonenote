import {
  ArrowRight,
  Bell,
  Check,
  CreditCard,
  Layers,
  Mail,
  Plus,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
} from "lucide-react";
import * as React from "react";
import {
  RadixBadge,
  RadixButton,
  RadixCard,
  RadixInput,
  RadixKbd,
  RadixSegmented,
  RadixSwitch,
  ScaleFrameMark,
  type RadixCardVariant,
  type RadixTone,
} from "../primitives";

type AccentPreset = "iris" | "indigo" | "cyan" | "jade" | "ruby";
type RadiusPreset = "none" | "small" | "medium" | "large" | "full";

interface AccentConfig {
  id: AccentPreset;
  label: string;
  tone: RadixTone;
  primary: string;
  hover: string;
  ink: string;
  soft: string;
  border: string;
}

const ACCENTS: AccentConfig[] = [
  {
    id: "iris",
    label: "Iris",
    tone: "iris",
    primary: "var(--rdx-iris-9)",
    hover: "var(--rdx-iris-10)",
    ink: "var(--rdx-iris-11)",
    soft: "var(--rdx-primary-soft)",
    border: "var(--rdx-primary-border)",
  },
  {
    id: "indigo",
    label: "Indigo",
    tone: "indigo",
    primary: "var(--rdx-indigo-9)",
    hover: "var(--rdx-indigo-10)",
    ink: "var(--rdx-indigo-ink)",
    soft: "var(--rdx-indigo-soft)",
    border: "var(--rdx-indigo-border)",
  },
  {
    id: "cyan",
    label: "Cyan",
    tone: "cyan",
    primary: "var(--rdx-cyan)",
    hover: "var(--rdx-cyan-ink)",
    ink: "var(--rdx-cyan-ink)",
    soft: "var(--rdx-cyan-soft)",
    border: "var(--rdx-cyan-border)",
  },
  {
    id: "jade",
    label: "Jade",
    tone: "success",
    primary: "var(--rdx-success)",
    hover: "var(--rdx-success-ink)",
    ink: "var(--rdx-success-ink)",
    soft: "var(--rdx-success-soft)",
    border: "var(--rdx-success-border)",
  },
  {
    id: "ruby",
    label: "Ruby",
    tone: "danger",
    primary: "var(--rdx-danger)",
    hover: "var(--rdx-danger-hover)",
    ink: "var(--rdx-danger-ink)",
    soft: "var(--rdx-danger-soft)",
    border: "var(--rdx-danger-border)",
  },
];

const RADIUS_MAP: Record<RadiusPreset, { ctrl: string; card: string; label: string }> = {
  none: { ctrl: "0px", card: "0px", label: "None" },
  small: { ctrl: "4px", card: "6px", label: "Small" },
  medium: { ctrl: "6px", card: "10px", label: "Medium" },
  large: { ctrl: "10px", card: "14px", label: "Large" },
  full: { ctrl: "9999px", card: "16px", label: "Full" },
};

export default function RadixThemesLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [accentId, setAccentId] = React.useState<AccentPreset>("iris");
  const [radiusId, setRadiusId] = React.useState<RadiusPreset>("medium");
  const [cardStyle, setCardStyle] = React.useState<RadixCardVariant>("surface");
  const [translucent, setTranslucent] = React.useState(true);
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [invitedList, setInvitedList] = React.useState([
    { name: "Claire Lin", email: "claire@scaleframe.app", role: "Owner", initials: "CL" },
    { name: "Marcus Weber", email: "marcus@scaleframe.app", role: "Admin", initials: "MW" },
    { name: "Yuki Sato", email: "yuki@scaleframe.app", role: "Developer", initials: "YS" },
  ]);
  const [notif, setNotif] = React.useState({
    comments: true,
    deployments: true,
    digest: false,
  });
  const [selectedPlan, setSelectedPlan] = React.useState<"pro" | "enterprise">("pro");
  const [paidInvoice, setPaidInvoice] = React.useState(false);

  const activeAccent = ACCENTS.find((a) => a.id === accentId) ?? ACCENTS[0];
  const activeRadius = RADIUS_MAP[radiusId];

  const liveThemeOverrides = {
    "--rdx-primary": activeAccent.primary,
    "--rdx-primary-hover": activeAccent.hover,
    "--rdx-primary-ink": activeAccent.ink,
    "--rdx-primary-ink-soft": activeAccent.ink,
    "--rdx-primary-soft": activeAccent.soft,
    "--rdx-primary-border": activeAccent.border,
    "--rdx-border-focus": activeAccent.primary,
    "--rdx-radius-3": activeRadius.ctrl,
    "--rdx-radius-4": activeRadius.card,
  } as React.CSSProperties;

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inviteEmail.trim();
    if (!cleaned || !cleaned.includes("@")) return;
    const handle = cleaned.split("@")[0] ?? "Member";
    setInvitedList((prev) => [
      {
        name: handle.charAt(0).toUpperCase() + handle.slice(1),
        email: cleaned,
        role: "Member",
        initials: handle.slice(0, 2).toUpperCase(),
      },
      ...prev,
    ]);
    setInviteEmail("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: translucent ? "var(--rdx-glass-glow)" : "none",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
        ...liveThemeOverrides,
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Official Radix Themes Minimal Top Navigation */}
      <header
        style={{
          borderColor: "var(--rdx-border)",
          backgroundColor: translucent ? "var(--rdx-bg-glass)" : "var(--rdx-bg-surface)",
        }}
        className="rdx-glass sticky top-0 z-10 border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2">
              <ScaleFrameMark className="h-6 w-6" />
              <span className="text-sm font-semibold tracking-[-0.02em]">ScaleFrame</span>
              <RadixBadge variant="soft" tone={activeAccent.tone}>
                Themes
              </RadixBadge>
            </div>
            <nav aria-label="Main" className="hidden items-center gap-5 md:flex">
              {(isZh
                ? ["主题组件", "基础原语", "图标集", "色彩文档", "更新日志"]
                : ["Themes", "Primitives", "Icons", "Colors", "Changelog"]
              ).map((label, idx) => (
                <button
                  key={label}
                  type="button"
                  style={{
                    color: idx === 0 ? "var(--rdx-ink)" : "var(--rdx-ink-muted)",
                  }}
                  className="rdx-ctrl rdx-focus cursor-pointer rounded-[4px] px-1 py-0.5 text-xs font-medium hover:text-[var(--rdx-ink)]"
                >
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              style={{
                backgroundColor: "var(--rdx-bg-subtle)",
                borderColor: "var(--rdx-border)",
                color: "var(--rdx-ink-muted)",
                borderRadius: "var(--rdx-radius-3)",
              }}
              className="rdx-ctrl rdx-focus hidden cursor-pointer items-center gap-2 border px-2.5 py-1 text-xs sm:inline-flex"
            >
              <Search size={12} />
              <span>{isZh ? "快速搜索组件…" : "Search docs…"}</span>
              <RadixKbd>⌘K</RadixKbd>
            </button>
            <RadixButton variant="classic" size="sm">
              <span>{isZh ? "开始使用" : "Get started"}</span>
              <ArrowRight size={13} />
            </RadixButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Hero Headline + Interactive Floating Theme Panel */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <RadixBadge variant="soft" tone={activeAccent.tone} dot>
                {isZh ? "开箱即用的 React 界面组件库" : "Open-source React component library"}
              </RadixBadge>
              <span
                style={{ color: "var(--rdx-ink-muted)", fontFamily: "var(--rdx-font-mono)" }}
                className="text-[11px]"
              >
                @scaleframe/themes v3.2
              </span>
            </div>

            <h1 className="text-3xl leading-[1.08] font-bold tracking-[-0.035em] sm:text-5xl">
              {isZh ? (
                <>
                  为现代产品打造
                  <br />
                  <span style={{ color: "var(--rdx-primary-ink)" }}>精密、快速且可定制</span>的界面
                </>
              ) : (
                <>
                  Start building your app
                  <br />
                  in <span style={{ color: "var(--rdx-primary-ink)" }}>minutes, not months.</span>
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--rdx-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-[15px]"
            >
              {isZh
                ? "无需漫长配置即可上线一致的桌面级 Web 应用。通过右侧实时 Theme Panel 切换强调色、圆角与表面通透度，立即预览下方真实业务组件画廊。"
                : "An open-source component library optimized for fast development, easy maintenance, and crisp keyboard navigation. Adjust the live Theme Panel to re-style every app card below."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <RadixButton variant="classic" size="lg">
                <Sparkles size={14} />
                <span>{isZh ? "浏览组件文档" : "Explore Components"}</span>
              </RadixButton>
              <RadixButton
                variant="soft"
                size="lg"
                onClick={() => {
                  const idx = ACCENTS.findIndex((a) => a.id === accentId);
                  setAccentId(ACCENTS[(idx + 1) % ACCENTS.length].id);
                }}
              >
                <SlidersHorizontal size={14} />
                <span>
                  {isZh
                    ? `随机切换主题色 (${activeAccent.label})`
                    : `Cycle Accent (${activeAccent.label})`}
                </span>
              </RadixButton>
            </div>
          </div>

          {/* Signature Floating Radix <ThemePanel /> */}
          <div className="min-w-0 lg:col-span-5">
            <RadixCard
              variant={translucent ? "surface" : "classic"}
              title={isZh ? "Theme 实时主题面板" : "Theme"}
              subtitle={
                isZh
                  ? "点击下方控件实时修改整页组件画廊"
                  : "Live-preview accent, radius & surface controls"
              }
              action={<RadixKbd>⌘C</RadixKbd>}
            >
              <div className="space-y-4 p-4">
                {/* Accent Swatches */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{isZh ? "强调色" : "Accent"}</span>
                    <span
                      style={{
                        color: "var(--rdx-primary-ink)",
                        fontFamily: "var(--rdx-font-mono)",
                      }}
                      className="text-[11px] font-semibold"
                    >
                      {activeAccent.label}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {ACCENTS.map((a) => {
                      const sel = a.id === accentId;
                      return (
                        <button
                          key={a.id}
                          type="button"
                          onClick={() => setAccentId(a.id)}
                          aria-label={a.label}
                          aria-pressed={sel}
                          style={{
                            backgroundColor: a.primary,
                            boxShadow: sel
                              ? "0 0 0 2px var(--rdx-bg-surface), 0 0 0 4px var(--rdx-ink)"
                              : "inset 0 1px 0 rgba(255,255,255,0.28)",
                          }}
                          className="rdx-ctrl rdx-focus flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-white"
                        >
                          {sel && <Check size={13} strokeWidth={2.5} />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Radius Selector */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{isZh ? "圆角档位" : "Radius"}</span>
                    <span
                      style={{ color: "var(--rdx-ink-muted)", fontFamily: "var(--rdx-font-mono)" }}
                      className="text-[11px]"
                    >
                      {activeRadius.ctrl}
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1">
                    {(Object.keys(RADIUS_MAP) as RadiusPreset[]).map((rKey) => {
                      const sel = rKey === radiusId;
                      return (
                        <button
                          key={rKey}
                          type="button"
                          onClick={() => setRadiusId(rKey)}
                          style={{
                            backgroundColor: sel
                              ? "var(--rdx-primary-soft)"
                              : "var(--rdx-bg-subtle)",
                            borderColor: sel ? "var(--rdx-primary-border)" : "var(--rdx-border)",
                            color: sel ? "var(--rdx-primary-ink)" : "var(--rdx-ink-secondary)",
                            borderRadius: RADIUS_MAP[rKey].ctrl === "9999px" ? "9999px" : "5px",
                          }}
                          className="rdx-ctrl rdx-focus cursor-pointer border py-1 text-[10.5px] font-semibold"
                        >
                          {RADIUS_MAP[rKey].label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Panel Card Surface & Translucency */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <RadixSegmented
                    ariaLabel={isZh ? "卡片风格" : "Card style"}
                    value={cardStyle}
                    onChange={setCardStyle}
                    options={[
                      { value: "classic", label: "Classic" },
                      { value: "surface", label: "Surface" },
                      { value: "soft", label: "Soft" },
                    ]}
                  />
                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium">
                    <span style={{ color: "var(--rdx-ink-secondary)" }}>
                      {isZh ? "通透背景" : "Translucent"}
                    </span>
                    <input
                      type="checkbox"
                      checked={translucent}
                      onChange={(e) => setTranslucent(e.target.checked)}
                      className="accent-[var(--rdx-primary)]"
                    />
                  </label>
                </div>
              </div>
            </RadixCard>
          </div>
        </section>

        {/* Iconic Radix Themes Real-App Bento Component Collage */}
        <section aria-label="Interactive Component Gallery" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold tracking-[-0.02em]">
                {isZh ? "真实产品界面拼贴画廊" : "Live Application Component Gallery"}
              </h2>
              <p style={{ color: "var(--rdx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "下方团队协作、通知偏好、订阅升级与发票支付卡片均受上方 Theme Panel 实时驱动。"
                  : "Every team, billing, notification, and activity card below responds instantaneously to the Theme Panel above."}
              </p>
            </div>
            <RadixBadge variant="outline" tone={activeAccent.tone}>
              {activeAccent.label} · {activeRadius.label} · {cardStyle}
            </RadixBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1: Your Team (Classic Radix Themes Showcase Card) */}
            <RadixCard
              variant={cardStyle}
              title={isZh ? "团队成员协作" : "Your team"}
              subtitle={
                isZh
                  ? "邀请成员加入 ScaleFrame 工作区"
                  : "Invite and manage workspace collaborators"
              }
              action={
                <RadixBadge variant="soft" tone={activeAccent.tone}>
                  {invitedList.length}
                </RadixBadge>
              }
            >
              <div className="space-y-3.5 p-4">
                <form onSubmit={handleInvite} className="flex items-start gap-2">
                  <div className="min-w-0 flex-1">
                    <RadixInput
                      label={isZh ? "成员邮箱" : "Email address"}
                      placeholder="alex@company.com"
                      value={inviteEmail}
                      onChange={(e) => setInviteEmail(e.target.value)}
                    />
                  </div>
                  <div className="pt-5">
                    <RadixButton type="submit" variant="classic" size="md">
                      <UserPlus size={13} />
                      <span>{isZh ? "邀请" : "Invite"}</span>
                    </RadixButton>
                  </div>
                </form>

                <div className="space-y-2">
                  {invitedList.slice(0, 4).map((m) => (
                    <div
                      key={m.email}
                      style={{ borderColor: "var(--rdx-border)" }}
                      className="flex items-center justify-between gap-2 border-t pt-2 first:border-t-0 first:pt-0"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor: "var(--rdx-primary-soft)",
                            color: "var(--rdx-primary-ink)",
                          }}
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                        >
                          {m.initials}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold">{m.name}</div>
                          <div
                            style={{ color: "var(--rdx-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {m.email}
                          </div>
                        </div>
                      </div>
                      <RadixBadge variant="surface" tone="neutral">
                        {m.role}
                      </RadixBadge>
                    </div>
                  ))}
                </div>
              </div>
            </RadixCard>

            {/* Card 2: Notifications Preferences */}
            <RadixCard
              variant={cardStyle}
              title={isZh ? "通知偏好设置" : "Notifications"}
              subtitle={
                isZh
                  ? "按事件类型管理邮件与客户端推送"
                  : "Choose what updates you receive in real time"
              }
              action={<Bell size={14} style={{ color: "var(--rdx-ink-muted)" }} />}
            >
              <div className="space-y-3 p-4">
                <RadixSwitch
                  checked={notif.comments}
                  onChange={(v) => setNotif((n) => ({ ...n, comments: v }))}
                  label={isZh ? "评论与 @ 提及" : "Comments & mentions"}
                  description={
                    isZh
                      ? "有人在设计评审或工单中回复你时通知"
                      : "Notify when teammates mention you in reviews"
                  }
                />
                <RadixSwitch
                  checked={notif.deployments}
                  onChange={(v) => setNotif((n) => ({ ...n, deployments: v }))}
                  label={isZh ? "生产发布状态" : "Production releases"}
                  description={
                    isZh
                      ? "构建失败或边缘部署回滚时立即推送"
                      : "Instant alerts for failed builds or rollbacks"
                  }
                />
                <RadixSwitch
                  checked={notif.digest}
                  onChange={(v) => setNotif((n) => ({ ...n, digest: v }))}
                  label={isZh ? "每周用量汇总邮件" : "Weekly usage digest"}
                  description={
                    isZh
                      ? "每周一发送工作区活跃与账单摘要"
                      : "Summary of seat activity every Monday"
                  }
                />
              </div>
            </RadixCard>

            {/* Card 3: Subscription & Instant Invoice */}
            <RadixCard
              variant={cardStyle}
              title={isZh ? "工作区订阅与账单" : "Plan & Invoice"}
              subtitle={isZh ? "当前周期：2026 年 11 月" : "Billing cycle · Nov 1 – Nov 30, 2026"}
              action={<CreditCard size={14} style={{ color: "var(--rdx-primary-ink)" }} />}
            >
              <div className="space-y-3.5 p-4">
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "pro", name: "Pro Team", price: "$49", seats: "10 seats" },
                      { id: "enterprise", name: "Scale", price: "$199", seats: "Unlimited" },
                    ] as const
                  ).map((plan) => {
                    const sel = selectedPlan === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => {
                          setSelectedPlan(plan.id);
                          setPaidInvoice(false);
                        }}
                        style={{
                          backgroundColor: sel ? "var(--rdx-primary-soft)" : "var(--rdx-bg-subtle)",
                          borderColor: sel ? "var(--rdx-primary-border)" : "var(--rdx-border)",
                          borderRadius: "var(--rdx-radius-3)",
                        }}
                        className="rdx-ctrl rdx-focus cursor-pointer border p-3 text-left"
                      >
                        <div className="text-xs font-bold">{plan.name}</div>
                        <div
                          style={{ fontFamily: "var(--rdx-font-mono)" }}
                          className="rdx-tabular mt-1 text-lg font-bold"
                        >
                          {plan.price}
                          <span
                            style={{ color: "var(--rdx-ink-muted)" }}
                            className="text-[10px] font-normal"
                          >
                            /mo
                          </span>
                        </div>
                        <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[10.5px]">
                          {plan.seats}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    backgroundColor: "var(--rdx-bg-subtle)",
                    borderColor: "var(--rdx-border)",
                    borderRadius: "var(--rdx-radius-3)",
                  }}
                  className="flex items-center justify-between border px-3 py-2 text-xs"
                >
                  <span style={{ color: "var(--rdx-ink-secondary)" }}>
                    {isZh ? "本期应付金额" : "Amount due"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--rdx-font-mono)" }}
                    className="rdx-tabular font-bold"
                  >
                    {selectedPlan === "pro" ? "$49.00" : "$199.00"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <RadixButton
                    variant={paidInvoice ? "soft" : "classic"}
                    size="sm"
                    className="flex-1"
                    onClick={() => setPaidInvoice((v) => !v)}
                  >
                    {paidInvoice ? <Check size={13} /> : <Send size={13} />}
                    <span>
                      {paidInvoice
                        ? isZh
                          ? "已支付 · 查看收据"
                          : "Paid · View Receipt"
                        : isZh
                          ? "确认支付本期账单"
                          : "Pay Invoice"}
                    </span>
                  </RadixButton>
                  <RadixButton variant="outline" size="sm">
                    <Mail size={13} />
                  </RadixButton>
                </div>
              </div>
            </RadixCard>
          </div>
        </section>

        {/* Bottom Clean Footer */}
        <footer
          style={{ borderColor: "var(--rdx-border)", color: "var(--rdx-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-xs"
        >
          <div className="flex items-center gap-2">
            <Layers size={14} style={{ color: "var(--rdx-primary-ink)" }} />
            <span className="font-semibold text-[var(--rdx-ink)]">ScaleFrame UI</span>
            <span>·</span>
            <span>
              {isZh ? "无障碍键盘交互 · 实时主题系统" : "Accessible primitives · Live theming"}
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px]">
            <button
              type="button"
              onClick={() => {
                setAccentId("iris");
                setRadiusId("medium");
                setCardStyle("surface");
                setTranslucent(true);
              }}
              style={{ color: "var(--rdx-primary-ink)" }}
              className="rdx-focus inline-flex cursor-pointer items-center gap-1 rounded-[4px] font-semibold"
            >
              <Plus size={12} />
              <span>{isZh ? "恢复默认主题" : "Reset Theme"}</span>
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
}
