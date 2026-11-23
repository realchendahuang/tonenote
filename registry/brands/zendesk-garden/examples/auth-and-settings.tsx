import { CheckCircle2, KeyRound, ShieldCheck, Sliders } from "lucide-react";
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

const MACRO_ROLES = [
  { name: "Reissue Revised EU VAT Invoice", scope: "Billing Specialists", uses: "412 / mo" },
  { name: "Internal Escalation · Billing Tier 2", scope: "All Support Agents", uses: "184 / mo" },
  { name: "GDPR Data Export Confirmation", scope: "Privacy Leads Only", uses: "29 / mo" },
];

export default function ZendeskGardenAuthSettingsExample({
  locale = "zh",
}: {
  locale?: ZgdLocale;
}) {
  const isZh = locale === "zh";
  const [subdomain, setSubdomain] = React.useState("hearthline-eu");
  const [agentEmail, setAgentEmail] = React.useState("soren.lind@hearthline.example");
  const [submitted, setSubmitted] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const [autoAssign, setAutoAssign] = React.useState(true);
  const [quietHours, setQuietHours] = React.useState(true);
  const [confirmPublic, setConfirmPublic] = React.useState(true);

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
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "坐席认证与路由设置" : "Agent Auth & Routing"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 5 cols: Support Desk Sign-In */}
          <section className="zgd-pane min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <ZgdIcon icon={KeyRound} size="md" />
              <h1 className="text-base font-bold">
                {isZh ? "坐席工作台身份登录" : "Support Desk Agent Sign-In"}
              </h1>
            </div>

            {signedIn ? (
              <div className="space-y-3">
                <ZgdWell
                  tone="warm"
                  title={isZh ? "已登录北欧客服队列" : "Signed in to Nordic Desk"}
                >
                  {isZh
                    ? `坐席 ${agentEmail} 已接入 ${subdomain}.hearthline.example，当前状态为“在线 · 低干扰路由”。`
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
                <ZgdButton type="submit" variant="kale" className="w-full">
                  {isZh ? "进入静谧客服工作台" : "Sign In to Support Desk"}
                </ZgdButton>
              </form>
            )}
          </section>

          {/* Right 7 cols: Routing Guardrails & Macro Governance */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div className="zgd-pane space-y-2 p-5">
              <div className="flex items-center gap-2">
                <ZgdIcon icon={Sliders} size="md" />
                <h2 className="text-base font-bold">
                  {isZh ? "低疲劳路由与安全发信护栏" : "Calm Routing & Reply Safety"}
                </h2>
              </div>
              <div style={{ borderColor: "var(--zgd-border-subtle)" }} className="divide-y">
                <ZgdSwitch
                  checked={autoAssign}
                  onChange={setAutoAssign}
                  label={
                    isZh
                      ? "按并发容量均衡派单（上限 6 笔）"
                      : "Capacity-Balanced Routing (Max 6 Active)"
                  }
                  hint={
                    isZh
                      ? "防止单名坐席同时堆积过多高优先 SLA 工单导致响应质量下降。"
                      : "Prevents overloading any single agent with overlapping SLA tickets."
                  }
                />
                <ZgdSwitch
                  checked={quietHours}
                  onChange={setQuietHours}
                  label={isZh ? "静默时段屏蔽非紧急提示音" : "Mute Non-Urgent Audio in Quiet Hours"}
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
            </div>

            <div className="zgd-pane overflow-hidden">
              <div
                style={{ borderColor: "var(--zgd-border)" }}
                className="flex items-center justify-between border-b px-5 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <ZgdIcon icon={ShieldCheck} size="sm" />
                  <span>{isZh ? "宏指令权限治理表" : "Macro Governance & Permissions"}</span>
                </span>
                <span
                  style={{ color: "var(--zgd-solved-ink)" }}
                  className="inline-flex items-center gap-1 text-xs font-semibold"
                >
                  <ZgdIcon icon={CheckCircle2} size="xs" />
                  <span>Audited</span>
                </span>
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
                      <th className="px-4 py-2.5 font-bold">{isZh ? "宏指令名称" : "Macro"}</th>
                      <th className="px-4 py-2.5 font-bold">
                        {isZh ? "授权团队" : "Authorized Group"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-bold">
                        {isZh ? "月调用量" : "Monthly Uses"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {MACRO_ROLES.map((row) => (
                      <tr
                        key={row.name}
                        style={{ borderBottom: "1px solid var(--zgd-border-subtle)" }}
                      >
                        <td className="px-4 py-2.5 font-semibold">{row.name}</td>
                        <td style={{ color: "var(--zgd-ink-secondary)" }} className="px-4 py-2.5">
                          {row.scope}
                        </td>
                        <td className="zgd-tabular px-4 py-2.5 text-right font-mono font-semibold">
                          {row.uses}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
