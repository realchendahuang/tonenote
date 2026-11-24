import { CheckCircle2, Clock, KeyRound, Search, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  ZgdButton,
  ZgdIcon,
  ZgdSwitch,
  ZgdTextField,
  ZgdTopBar,
  ZgdWell,
  type ZgdLocale,
} from "../primitives";

type AgentSettingsSection = "sso" | "capacity" | "sla" | "macros";

interface MacroPolicy {
  id: string;
  name: { zh: string; en: string };
  scope: string;
  uses: string;
  enabled: boolean;
}

interface SlaTier {
  id: "urgent" | "high" | "normal";
  label: { zh: string; en: string };
  firstReplyMin: number;
  resolutionHours: number;
}

const INITIAL_MACROS: MacroPolicy[] = [
  {
    id: "mp-1",
    name: { zh: "补发欧盟 VAT 修正发票", en: "Reissue Revised EU VAT Invoice" },
    scope: "Billing Specialists",
    uses: "412 / mo",
    enabled: true,
  },
  {
    id: "mp-2",
    name: { zh: "财务与安全二线交接备注", en: "Internal Escalation · Tier 2" },
    scope: "All Support Agents",
    uses: "184 / mo",
    enabled: true,
  },
  {
    id: "mp-3",
    name: { zh: "GDPR 个人数据导出确认函", en: "GDPR Data Export Confirmation" },
    scope: "Privacy Leads Only",
    uses: "29 / mo",
    enabled: true,
  },
  {
    id: "mp-4",
    name: { zh: "企业级全额退款审批模板", en: "Enterprise Full Refund Approval" },
    scope: "Team Leads Only",
    uses: "14 / mo",
    enabled: false,
  },
];

const INITIAL_SLA: SlaTier[] = [
  {
    id: "urgent",
    label: { zh: "紧急 (Urgent)", en: "Urgent" },
    firstReplyMin: 15,
    resolutionHours: 4,
  },
  {
    id: "high",
    label: { zh: "高优先 (High)", en: "High" },
    firstReplyMin: 45,
    resolutionHours: 12,
  },
  {
    id: "normal",
    label: { zh: "普通 (Normal)", en: "Normal" },
    firstReplyMin: 180,
    resolutionHours: 48,
  },
];

export default function ZendeskGardenAuthSettingsExample({
  locale = "zh",
}: {
  locale?: ZgdLocale;
}) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<AgentSettingsSection>("sso");

  // SSO & Signature
  const [subdomain, setSubdomain] = React.useState("hearthline-eu");
  const [agentEmail, setAgentEmail] = React.useState("soren.lind@hearthline.example");
  const [signature, setSignature] = React.useState(
    "Warm regards,\nSoren Lind — Senior Support Specialist, HearthLine EU"
  );
  const [submitted, setSubmitted] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Omnichannel capacity sliders & toggles
  const [emailCap, setEmailCap] = React.useState(6);
  const [chatCap, setChatCap] = React.useState(3);
  const [talkCap, setTalkCap] = React.useState(1);
  const [autoAssign, setAutoAssign] = React.useState(true);
  const [quietHours, setQuietHours] = React.useState(true);
  const [confirmPublic, setConfirmPublic] = React.useState(true);

  // SLA Targets
  const [slaTiers, setSlaTiers] = React.useState<SlaTier[]>(INITIAL_SLA);

  // Macro Governance
  const [macros, setMacros] = React.useState<MacroPolicy[]>(INITIAL_MACROS);
  const [macroQuery, setMacroQuery] = React.useState("");

  const [toast, setToast] = React.useState<string | null>(null);

  const subError =
    submitted && !/^[a-z0-9-]+$/.test(subdomain.trim())
      ? isZh
        ? "子域名仅允许小写字母、数字与连字符。"
        : "Subdomain must contain lowercase letters, digits, or hyphens."
      : undefined;
  const emailError =
    submitted && !agentEmail.includes("@")
      ? isZh
        ? "请输入有效的坐席工作邮箱。"
        : "Enter a valid support agent email address."
      : undefined;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (/^[a-z0-9-]+$/.test(subdomain.trim()) && agentEmail.includes("@")) {
      setSignedIn(true);
      setToast(
        isZh
          ? `坐席 ${agentEmail} 已接入 ${subdomain}.hearthline.example。`
          : `Agent ${agentEmail} signed into ${subdomain}.hearthline.example.`
      );
    }
  };

  const toggleMacroEnabled = (id: string) => {
    setMacros((prev) => prev.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)));
  };

  const updateMacroScope = (id: string, scope: string) => {
    setMacros((prev) => prev.map((m) => (m.id === id ? { ...m, scope } : m)));
  };

  const updateSla = (
    id: SlaTier["id"],
    field: "firstReplyMin" | "resolutionHours",
    val: number
  ) => {
    setSlaTiers((prev) =>
      prev.map((tier) => (tier.id === id ? { ...tier, [field]: Math.max(1, val) } : tier))
    );
  };

  const filteredMacros = macros.filter((m) => {
    const q = macroQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.zh.toLowerCase().includes(q) ||
      m.name.en.toLowerCase().includes(q) ||
      m.scope.toLowerCase().includes(q)
    );
  });

  const navItems: ReadonlyArray<{
    id: AgentSettingsSection;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: string;
    meta: string;
  }> = [
    {
      id: "sso",
      icon: KeyRound,
      label: isZh ? "坐席 SSO 与签名" : "Agent SSO & Signature",
      meta: signedIn ? "ACTIVE" : "SSO",
    },
    {
      id: "capacity",
      icon: Sliders,
      label: isZh ? "全渠道并发与路由" : "Omnichannel Capacity",
      meta: `${emailCap + chatCap + talkCap} MAX`,
    },
    {
      id: "sla",
      icon: Clock,
      label: isZh ? "SLA 目标策略" : "SLA Policy Targets",
      meta: `${slaTiers[0].firstReplyMin}m`,
    },
    {
      id: "macros",
      icon: ShieldCheck,
      label: isZh ? "宏指令权限治理" : "Macro Governance",
      meta: `${macros.filter((m) => m.enabled).length}/${macros.length}`,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "坐席与路由设置" : "Agent & Routing"} />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {toast ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--zgd-solved-soft)",
              borderColor: "var(--zgd-solved)",
              color: "var(--zgd-solved-ink)",
              borderRadius: "var(--zgd-radius-md)",
            }}
            className="zgd-pane-reveal flex items-center justify-between gap-2 border px-4 py-2.5 text-xs font-semibold"
          >
            <span className="inline-flex items-center gap-2">
              <ZgdIcon icon={CheckCircle2} size="xs" />
              <span>{toast}</span>
            </span>
            <button type="button" onClick={() => setToast(null)} className="zgd-focus underline">
              {isZh ? "关闭" : "Dismiss"}
            </button>
          </div>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Settings Navigation (4 cols) */}
          <aside className="zgd-pane min-w-0 space-y-2 p-4 lg:col-span-4">
            <div className="px-2 pb-2">
              <h1 className="text-base font-bold">
                {isZh ? "坐席工作台与路由治理" : "Agent Desk & Routing Settings"}
              </h1>
              <p style={{ color: "var(--zgd-ink-muted)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "配置身份登录、全渠道容量、SLA 与宏权限"
                  : "SSO, capacity caps, SLA targets, and macro controls"}
              </p>
            </div>

            <nav
              aria-label={isZh ? "坐席设置分类" : "Agent settings categories"}
              className="space-y-1.5"
            >
              {navItems.map((item) => {
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    style={{
                      backgroundColor: active ? "var(--zgd-primary-soft)" : "transparent",
                      borderColor: active ? "var(--zgd-primary)" : "transparent",
                      color: active ? "var(--zgd-primary-soft-ink)" : "var(--zgd-ink)",
                      borderRadius: "var(--zgd-radius-sm)",
                    }}
                    className="zgd-focus zgd-row-interactive flex w-full items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs font-bold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ZgdIcon icon={item.icon} size="sm" />
                      <span>{item.label}</span>
                    </span>
                    <span
                      style={{
                        backgroundColor: active ? "var(--zgd-primary)" : "var(--zgd-surface-warm)",
                        color: active ? "var(--zgd-ink-on-primary)" : "var(--zgd-ink-secondary)",
                      }}
                      className="zgd-tabular rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                    >
                      {item.meta}
                    </span>
                  </button>
                );
              })}
            </nav>

            <ZgdWell
              tone="warm"
              title={isZh ? "当前队列负荷配额" : "Live Concurrency Summary"}
              className="mt-3"
            >
              <div className="zgd-tabular space-y-1 font-mono text-[11px]">
                <div className="flex justify-between">
                  <span>Email</span>
                  <strong>{emailCap}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Chat / Messaging</span>
                  <strong>{chatCap}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Talk / Voice</span>
                  <strong>{talkCap}</strong>
                </div>
              </div>
            </ZgdWell>
          </aside>

          {/* Right Settings Panel (8 cols) */}
          <section className="min-w-0 space-y-5 lg:col-span-8">
            {section === "sso" ? (
              <div className="zgd-pane zgd-pane-reveal space-y-5 p-5">
                <div className="flex items-center gap-2">
                  <ZgdIcon icon={KeyRound} size="md" />
                  <h2 className="text-base font-bold">
                    {isZh ? "坐席 SSO 接入与邮件签名" : "Agent SSO Sign-In & Email Signature"}
                  </h2>
                </div>

                {signedIn ? (
                  <div className="space-y-3">
                    <ZgdWell
                      tone="warm"
                      title={isZh ? "已登录北欧客服队列" : "Signed in to Nordic Desk"}
                    >
                      {isZh
                        ? `坐席 ${agentEmail} 已接入 ${subdomain}.hearthline.example，低干扰路由已激活。`
                        : `Agent ${agentEmail} connected to ${subdomain}.hearthline.example with calm routing active.`}
                    </ZgdWell>
                    <ZgdButton
                      size="sm"
                      variant="basic"
                      onClick={() => {
                        setSignedIn(false);
                        setSubmitted(false);
                      }}
                    >
                      {isZh ? "切换工作台子域" : "Switch Workspace"}
                    </ZgdButton>
                  </div>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <ZgdTextField
                        id="zgd-subdomain"
                        label={isZh ? "工作台子域名" : "Workspace Subdomain"}
                        required
                        value={subdomain}
                        onChange={(e) => setSubdomain(e.target.value)}
                        error={subError}
                        hint=".hearthline.example"
                      />
                      <ZgdTextField
                        id="zgd-agent-email"
                        label={isZh ? "坐席企业邮箱" : "Agent Corporate Email"}
                        type="email"
                        required
                        value={agentEmail}
                        onChange={(e) => setAgentEmail(e.target.value)}
                        error={emailError}
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ZgdButton type="submit" variant="kale">
                        {isZh ? "验证并进入工作台" : "Verify & Sign In"}
                      </ZgdButton>
                      <ZgdButton
                        type="button"
                        variant="basic"
                        onClick={() => {
                          setSubdomain("Invalid Domain!");
                          setAgentEmail("soren-at-hearthline");
                          setSubmitted(true);
                        }}
                      >
                        {isZh ? "测试校验错误" : "Test Validation"}
                      </ZgdButton>
                      <ZgdButton
                        type="button"
                        variant="basic"
                        onClick={() => {
                          setSubdomain("hearthline-eu");
                          setAgentEmail("soren.lind@hearthline.example");
                          setSubmitted(false);
                        }}
                      >
                        {isZh ? "恢复示例" : "Restore"}
                      </ZgdButton>
                    </div>
                  </form>
                )}

                {/* Agent Email Signature Editor + Live Preview */}
                <div
                  style={{ borderColor: "var(--zgd-border-subtle)" }}
                  className="space-y-3 border-t pt-4"
                >
                  <label htmlFor="zgd-signature" className="block text-xs font-bold">
                    {isZh ? "公开回复默认坐席签名" : "Default Public Reply Signature"}
                  </label>
                  <textarea
                    id="zgd-signature"
                    rows={3}
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    className="zgd-input w-full p-3 text-xs leading-relaxed"
                  />
                  <ZgdWell
                    tone="warm"
                    title={isZh ? "客户邮件尾部实时预览" : "Live Customer Email Footer Preview"}
                  >
                    <pre
                      style={{ fontFamily: "var(--zgd-font-sans)" }}
                      className="text-xs whitespace-pre-wrap"
                    >
                      {signature || (isZh ? "（未设置签名）" : "(No signature set)")}
                    </pre>
                  </ZgdWell>
                  <div className="flex justify-end">
                    <ZgdButton
                      size="sm"
                      variant="primary"
                      onClick={() =>
                        setToast(
                          isZh ? "已保存坐席公开回复签名。" : "Saved agent public reply signature."
                        )
                      }
                    >
                      {isZh ? "保存签名" : "Save Signature"}
                    </ZgdButton>
                  </div>
                </div>
              </div>
            ) : null}

            {section === "capacity" ? (
              <div className="zgd-pane zgd-pane-reveal space-y-5 p-5">
                <div className="flex items-center gap-2">
                  <ZgdIcon icon={Sliders} size="md" />
                  <h2 className="text-base font-bold">
                    {isZh ? "全渠道并发上限与低疲劳路由" : "Omnichannel Capacity & Calm Routing"}
                  </h2>
                </div>

                {/* Concurrency Range Sliders */}
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      id: "cap-email",
                      label: isZh ? "邮件工单并发" : "Email Concurrency",
                      val: emailCap,
                      min: 1,
                      max: 12,
                      set: setEmailCap,
                    },
                    {
                      id: "cap-chat",
                      label: isZh ? "实时聊天并发" : "Chat / Messaging",
                      val: chatCap,
                      min: 1,
                      max: 6,
                      set: setChatCap,
                    },
                    {
                      id: "cap-talk",
                      label: isZh ? "语音通话并发" : "Talk / Voice",
                      val: talkCap,
                      min: 0,
                      max: 2,
                      set: setTalkCap,
                    },
                  ].map((slider) => (
                    <div
                      key={slider.id}
                      style={{
                        backgroundColor: "var(--zgd-surface-warm)",
                        borderColor: "var(--zgd-border)",
                        borderRadius: "var(--zgd-radius-md)",
                      }}
                      className="space-y-2 border p-3.5"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor={slider.id} className="font-bold">
                          {slider.label}
                        </label>
                        <span
                          style={{ color: "var(--zgd-primary-ink)" }}
                          className="zgd-tabular font-mono text-sm font-bold"
                        >
                          {slider.val}
                        </span>
                      </div>
                      <input
                        id={slider.id}
                        type="range"
                        min={slider.min}
                        max={slider.max}
                        value={slider.val}
                        onChange={(e) => slider.set(Number(e.target.value))}
                        className="w-full accent-current"
                      />
                      <div
                        style={{ color: "var(--zgd-ink-muted)" }}
                        className="flex justify-between font-mono text-[10px]"
                      >
                        <span>{slider.min}</span>
                        <span>{slider.max} max</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ borderColor: "var(--zgd-border-subtle)" }} className="divide-y">
                  <ZgdSwitch
                    checked={autoAssign}
                    onChange={setAutoAssign}
                    label={
                      isZh
                        ? "按上述全渠道容量自动均衡派单"
                        : "Capacity-Balanced Omnichannel Auto-Routing"
                    }
                    hint={
                      isZh
                        ? "当坐席达到并发上限时自动暂停新单分配，保障回复专注度。"
                        : "Pauses new ticket pushes automatically once an agent reaches capacity."
                    }
                  />
                  <ZgdSwitch
                    checked={quietHours}
                    onChange={setQuietHours}
                    label={
                      isZh ? "静默时段屏蔽非紧急提示音" : "Mute Non-Urgent Audio in Quiet Hours"
                    }
                    hint={
                      isZh
                        ? "保留视觉徽章更新，仅对 15 分钟内到期的高危工单触发柔和提示。"
                        : "Keeps visual counters live while chiming only for sub-15m SLA escalations."
                    }
                  />
                  <ZgdSwitch
                    checked={confirmPublic}
                    onChange={setConfirmPublic}
                    label={
                      isZh
                        ? "默认打开为「内部备注」安全模式"
                        : "Default Composer to Internal Note Mode"
                    }
                    hint={
                      isZh
                        ? "打开新工单时默认呈现暖琥珀内部备注框，避免误操作外发草稿。"
                        : "Opens new tickets in warm ochre Internal Note mode to prevent accidental replies."
                    }
                  />
                </div>

                <div className="flex justify-end">
                  <ZgdButton
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      setToast(
                        isZh
                          ? `已保存并发上限（Email ${emailCap} / Chat ${chatCap} / Talk ${talkCap}）。`
                          : `Saved capacity caps (Email ${emailCap} / Chat ${chatCap} / Talk ${talkCap}).`
                      )
                    }
                  >
                    {isZh ? "保存路由与容量配置" : "Save Capacity Rules"}
                  </ZgdButton>
                </div>
              </div>
            ) : null}

            {section === "sla" ? (
              <div className="zgd-pane zgd-pane-reveal space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <ZgdIcon icon={Clock} size="md" />
                    <h2 className="text-base font-bold">
                      {isZh ? "SLA 首次响应与解决目标编辑器" : "SLA Policy Target Editor"}
                    </h2>
                  </span>
                  <ZgdButton size="sm" variant="basic" onClick={() => setSlaTiers(INITIAL_SLA)}>
                    {isZh ? "恢复默认目标" : "Reset Defaults"}
                  </ZgdButton>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--zgd-surface-warm)",
                          borderBottom: "1px solid var(--zgd-border)",
                          color: "var(--zgd-ink-muted)",
                        }}
                      >
                        <th className="px-4 py-2.5 font-bold">{isZh ? "优先级" : "Priority"}</th>
                        <th className="px-4 py-2.5 font-bold">
                          {isZh ? "首次响应目标 (分钟)" : "First Reply (min)"}
                        </th>
                        <th className="px-4 py-2.5 font-bold">
                          {isZh ? "完全解决目标 (小时)" : "Full Resolution (hrs)"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {slaTiers.map((tier) => (
                        <tr
                          key={tier.id}
                          style={{ borderBottom: "1px solid var(--zgd-border-subtle)" }}
                        >
                          <td className="px-4 py-3 font-bold">
                            {isZh ? tier.label.zh : tier.label.en}
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              min={5}
                              max={720}
                              value={tier.firstReplyMin}
                              onChange={(e) =>
                                updateSla(tier.id, "firstReplyMin", Number(e.target.value))
                              }
                              aria-label={`${tier.id} first reply minutes`}
                              className="zgd-input zgd-tabular w-24 px-2.5 py-1 font-mono text-xs font-bold"
                            />
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="number"
                              min={1}
                              max={168}
                              value={tier.resolutionHours}
                              onChange={(e) =>
                                updateSla(tier.id, "resolutionHours", Number(e.target.value))
                              }
                              aria-label={`${tier.id} resolution hours`}
                              className="zgd-input zgd-tabular w-24 px-2.5 py-1 font-mono text-xs font-bold"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end">
                  <ZgdButton
                    size="sm"
                    variant="primary"
                    onClick={() =>
                      setToast(
                        isZh
                          ? `已发布更新后的 SLA 目标（紧急首响 ${slaTiers[0].firstReplyMin}m）。`
                          : `Published updated SLA targets (Urgent first reply ${slaTiers[0].firstReplyMin}m).`
                      )
                    }
                  >
                    {isZh ? "保存 SLA 策略" : "Publish SLA Policy"}
                  </ZgdButton>
                </div>
              </div>
            ) : null}

            {section === "macros" ? (
              <div className="zgd-pane zgd-pane-reveal overflow-hidden">
                <div
                  style={{ borderColor: "var(--zgd-border)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <ZgdIcon icon={ShieldCheck} size="sm" />
                    <span>{isZh ? "宏指令权限与启停治理" : "Macro Governance & Permissions"}</span>
                  </span>

                  <div className="relative w-full sm:w-52">
                    <span
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                    >
                      <ZgdIcon icon={Search} size="xs" />
                    </span>
                    <input
                      type="search"
                      value={macroQuery}
                      onChange={(e) => setMacroQuery(e.target.value)}
                      placeholder={isZh ? "筛选宏名称..." : "Filter macros..."}
                      className="zgd-input w-full py-1 pr-2.5 pl-7 text-xs"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--zgd-surface-warm)",
                          borderBottom: "1px solid var(--zgd-border)",
                          color: "var(--zgd-ink-muted)",
                        }}
                      >
                        <th className="px-4 py-2.5 font-bold">{isZh ? "宏指令名称" : "Macro"}</th>
                        <th className="px-4 py-2.5 font-bold">
                          {isZh ? "授权团队" : "Authorized Group"}
                        </th>
                        <th className="px-4 py-2.5 text-right font-bold">
                          {isZh ? "月调用量" : "Monthly Uses"}
                        </th>
                        <th className="px-4 py-2.5 text-right font-bold">
                          {isZh ? "启用状态" : "Active"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMacros.map((row) => (
                        <tr
                          key={row.id}
                          style={{ borderBottom: "1px solid var(--zgd-border-subtle)" }}
                          className="zgd-row-interactive"
                        >
                          <td className="px-4 py-2.5 font-semibold">
                            {isZh ? row.name.zh : row.name.en}
                          </td>
                          <td className="px-4 py-2.5">
                            <select
                              aria-label={`Scope for ${row.name.en}`}
                              value={row.scope}
                              onChange={(e) => updateMacroScope(row.id, e.target.value)}
                              className="zgd-input px-2 py-1 text-xs"
                            >
                              {[
                                "All Support Agents",
                                "Billing Specialists",
                                "Privacy Leads Only",
                                "Team Leads Only",
                              ].map((g) => (
                                <option key={g} value={g}>
                                  {g}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="zgd-tabular px-4 py-2.5 text-right font-mono font-semibold">
                            {row.uses}
                          </td>
                          <td className="px-4 py-2.5 text-right">
                            <button
                              type="button"
                              role="switch"
                              aria-checked={row.enabled}
                              aria-label={`Toggle ${row.name.en}`}
                              onClick={() => toggleMacroEnabled(row.id)}
                              style={{
                                backgroundColor: row.enabled
                                  ? "var(--zgd-primary)"
                                  : "var(--zgd-border-strong)",
                                borderRadius: "var(--zgd-radius-pill)",
                              }}
                              className="zgd-focus relative inline-flex h-5 w-9 items-center transition-colors"
                            >
                              <span
                                style={{
                                  backgroundColor: row.enabled
                                    ? "var(--zgd-ink-on-primary)"
                                    : "var(--zgd-surface)",
                                  transform: row.enabled ? "translateX(17px)" : "translateX(3px)",
                                }}
                                className="inline-block h-3.5 w-3.5 rounded-full transition-transform"
                              />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
