import { CheckCircle2, KeyRound, Plus, ShieldCheck, Users, Workflow } from "lucide-react";
import * as React from "react";
import {
  AdsBanner,
  AdsButton,
  AdsGlobalNav,
  AdsIcon,
  AdsLozenge,
  type AdsLozengeAppearance,
  AdsSurface,
  AdsSwitch,
  AdsTabs,
  AdsTextField,
} from "../primitives";

interface AutoRule {
  id: string;
  rule: { zh: string; en: string };
  trigger: string;
  action: { zh: string; en: string };
  status: AdsLozengeAppearance;
  enabled: boolean;
  runs: number;
}

const INITIAL_RULES: AutoRule[] = [
  {
    id: "r1",
    rule: { zh: "PR 合并自动流转 Done", en: "Auto-close issue on PR merge" },
    trigger: "git.pr.merged",
    action: { zh: "流转至 Done 并记录分支号", en: "Transition to Done + stamp SHA" },
    status: "success",
    enabled: true,
    runs: 184,
  },
  {
    id: "r2",
    rule: { zh: "评审超 24h 自动提醒", en: "Ping reviewer after 24h idle" },
    trigger: "sla.review.24h",
    action: { zh: "发送站内通知并置顶卡片", en: "Notify assignee & flag card" },
    status: "inprogress",
    enabled: true,
    runs: 42,
  },
  {
    id: "r3",
    rule: { zh: "未关闭 P0 缺陷阻断发版", en: "Block release gate on open P0" },
    trigger: "release.gate.check",
    action: { zh: "拦截发布闸门并通知值班群", en: "Hold release & alert on-call" },
    status: "removed",
    enabled: true,
    runs: 9,
  },
];

const ROLE_MATRIX = [
  {
    role: { zh: "项目管理员", en: "Project Admin" },
    board: true,
    release: true,
    rules: true,
    billing: true,
  },
  {
    role: { zh: "研发工程师", en: "Developer" },
    board: true,
    release: true,
    rules: false,
    billing: false,
  },
  {
    role: { zh: "外部评审访客", en: "External Reviewer" },
    board: false,
    release: false,
    rules: false,
    billing: false,
  },
] as const;

export default function AtlassianAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"general" | "automation" | "security">("general");
  const [projectKey, setProjectKey] = React.useState("RS");
  const [webhook, setWebhook] = React.useState("https://hooks.relaysprint.example/events");
  const [samlDomain, setSamlDomain] = React.useState("engineering.relaysprint.example");
  const [keyErr, setKeyErr] = React.useState<string | null>(null);
  const [hookErr, setHookErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);
  const [rules, setRules] = React.useState<AutoRule[]>(INITIAL_RULES);
  const [newTrigger, setNewTrigger] = React.useState("issue.blocked");
  const [newRuleName, setNewRuleName] = React.useState("");

  const [perms, setPerms] = React.useState({
    requireRfc: true,
    lockDone: true,
    syncSlack: false,
    auditTrail: true,
    enforceSso: true,
    requireMfa: true,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^[A-Z]{2,6}$/.test(projectKey.trim())) {
      setKeyErr(
        isZh
          ? "项目前缀键必须为 2–6 位大写英文字母（如 RS、CORE）。"
          : "Project key must be 2–6 uppercase letters (e.g. RS, CORE)."
      );
      bad = true;
    } else {
      setKeyErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(webhook.trim())) {
      setHookErr(
        isZh
          ? "自动化事件 Webhook 必须为合法的 HTTPS 地址。"
          : "Automation webhook endpoint must be a valid HTTPS URL."
      );
      bad = true;
    } else {
      setHookErr(null);
    }

    if (bad) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `项目 ${projectKey} 的工作流校验与权限方案已保存。`
          : `Workflow settings and guardrails saved for project ${projectKey}.`
      );
    }, 340);
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim()) return;
    setRules((prev) => [
      {
        id: `r-${Date.now()}`,
        rule: { zh: newRuleName.trim(), en: newRuleName.trim() },
        trigger: newTrigger,
        action: { zh: "发送负责人提醒并打上标签", en: "Notify lead & apply escalation label" },
        status: "new",
        enabled: true,
        runs: 0,
      },
      ...prev,
    ]);
    setNewRuleName("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <AdsGlobalNav
        locale={locale}
        activeSection="settings"
        onCreateClick={() => setSection("automation")}
        createLabel={isZh ? "新建规则" : "New Rule"}
      />

      <div className="mx-auto max-w-6xl space-y-5 px-4 pt-5 sm:px-6 lg:px-8">
        <AdsSurface elevation="default" className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {isZh ? "项目设置 · 自动化与安全访问" : "Project Settings · Automation & Access"}
              </h1>
              <p style={{ color: "var(--ads-ink-muted)" }} className="text-xs">
                {isZh
                  ? "管理项目前缀键、事件 Webhook、无代码自动化规则与企业 SAML SSO 守卫"
                  : "Configure project keys, outbound webhooks, workflow automation rules, and SAML SSO guardrails"}
              </p>
            </div>
            <AdsLozenge appearance={savedNotice ? "success" : "inprogress"} isBold>
              {savedNotice ? (isZh ? "已保存" : "SAVED") : isZh ? "配置中" : "ACTIVE"}
            </AdsLozenge>
          </div>

          <AdsTabs
            activeId={section}
            onChange={setSection}
            tabs={[
              { id: "general", label: isZh ? "项目与 Webhook" : "General & Webhooks" },
              {
                id: "automation",
                label: isZh ? "自动化规则" : "Automation Rules",
                count: rules.length,
              },
              { id: "security", label: isZh ? "SSO 与角色矩阵" : "SSO & Permissions" },
            ]}
          />
        </AdsSurface>

        {section === "general" ? (
          <div className="grid items-start gap-5 lg:grid-cols-12">
            <AdsSurface elevation="overlay" className="min-w-0 space-y-4 p-5 lg:col-span-7">
              <form onSubmit={handleSave} noValidate className="space-y-4">
                <AdsTextField
                  id="ads-project-key"
                  label={isZh ? "项目前缀键 (Project Key)" : "Project Key"}
                  value={projectKey}
                  onChange={(e) => {
                    setProjectKey(e.target.value);
                    if (keyErr) setKeyErr(null);
                  }}
                  mono
                  error={keyErr}
                  hint={
                    isZh
                      ? "用于生成所有看板事项编号（如 RS-412），2–6 位大写字母"
                      : "2–6 uppercase letters used as prefix for all sprint issues (e.g. RS-412)"
                  }
                />

                <AdsTextField
                  id="ads-webhook-url"
                  label={isZh ? "冲刺事件回调地址 (HTTPS)" : "Sprint Event Webhook (HTTPS)"}
                  value={webhook}
                  onChange={(e) => {
                    setWebhook(e.target.value);
                    if (hookErr) setHookErr(null);
                  }}
                  mono
                  error={hookErr}
                  hint={
                    isZh
                      ? "每次卡片状态流转与发版闸门变更均附带 HMAC-SHA256 签名推送"
                      : "Signed with HMAC-SHA256 on every issue transition and release gate update"
                  }
                />

                {savedNotice ? (
                  <AdsBanner tone="success" title={isZh ? "配置已生效" : "Changes Saved"}>
                    {savedNotice}
                  </AdsBanner>
                ) : null}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <AdsButton type="submit" variant="primary" loading={saving}>
                    <AdsIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {saving
                        ? isZh
                          ? "校验保存中…"
                          : "Validating…"
                        : isZh
                          ? "保存工作流设置"
                          : "Save Settings"}
                    </span>
                  </AdsButton>
                  <AdsButton
                    variant="default"
                    onClick={() => {
                      setProjectKey("bad1");
                      setWebhook("http://invalid");
                    }}
                  >
                    {isZh ? "模拟非法输入校验" : "Test Invalid Input"}
                  </AdsButton>
                </div>
              </form>
            </AdsSurface>

            <AdsSurface elevation="default" className="min-w-0 space-y-3 p-5 lg:col-span-5">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <AdsIcon icon={Workflow} size="sm" />
                <span>{isZh ? "工作流交付守卫" : "Workflow Guardrails"}</span>
              </h2>
              <div className="space-y-2.5">
                <AdsSwitch
                  checked={perms.requireRfc}
                  onChange={(v) => setPerms((p) => ({ ...p, requireRfc: v }))}
                  label={isZh ? "高复杂度事项需关联 RFC" : "Require RFC for >= 8 SP Issues"}
                  description={isZh ? "防止大型改动跳过架构评审" : "Ensure architectural sign-off"}
                />
                <AdsSwitch
                  checked={perms.lockDone}
                  onChange={(v) => setPerms((p) => ({ ...p, lockDone: v }))}
                  label={isZh ? "锁定已发布列防止误改" : "Lock Shipped Done Column"}
                  description={
                    isZh ? "仅发版经理可重开已交付事项" : "Restrict reopen to release leads"
                  }
                />
                <AdsSwitch
                  checked={perms.syncSlack}
                  onChange={(v) => setPerms((p) => ({ ...p, syncSlack: v }))}
                  label={isZh ? "阻塞事项自动广播频道" : "Broadcast Blocked Items to Team"}
                />
                <AdsSwitch
                  checked={perms.auditTrail}
                  onChange={(v) => setPerms((p) => ({ ...p, auditTrail: v }))}
                  label={isZh ? "保留权限变更审计记录" : "Retain Immutable Access Audit"}
                />
              </div>
            </AdsSurface>
          </div>
        ) : null}

        {section === "automation" ? (
          <div className="space-y-4">
            <AdsSurface elevation="default" className="space-y-3 p-5">
              <h2 className="text-sm font-bold">
                {isZh ? "快速构建自动化规则 (When → Then)" : "Quick Rule Builder (When → Then)"}
              </h2>
              <form onSubmit={handleAddRule} className="grid gap-2.5 sm:grid-cols-12">
                <div className="sm:col-span-4">
                  <select
                    aria-label={isZh ? "选择触发事件" : "Select trigger"}
                    value={newTrigger}
                    onChange={(e) => setNewTrigger(e.target.value)}
                    style={{
                      backgroundColor: "var(--ads-bg)",
                      border: "1.5px solid var(--ads-border-strong)",
                      color: "var(--ads-ink)",
                      borderRadius: "var(--ads-radius-sm)",
                      fontFamily: "var(--ads-font-mono)",
                    }}
                    className="ads-focus-ring h-9 w-full px-2.5 text-xs outline-none"
                  >
                    <option value="issue.blocked">WHEN: issue.blocked</option>
                    <option value="git.pr.merged">WHEN: git.pr.merged</option>
                    <option value="sprint.started">WHEN: sprint.started</option>
                  </select>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--ads-bg)",
                    border: "1.5px solid var(--ads-border-strong)",
                    borderRadius: "var(--ads-radius-sm)",
                  }}
                  className="ads-input-shell flex items-center px-2.5 sm:col-span-5"
                >
                  <input
                    type="text"
                    value={newRuleName}
                    onChange={(e) => setNewRuleName(e.target.value)}
                    placeholder={
                      isZh
                        ? "规则名称，例如：阻塞 2h 升级提醒"
                        : "Rule name, e.g. Escalate blocker after 2h"
                    }
                    style={{ color: "var(--ads-ink)" }}
                    className="h-8 w-full bg-transparent text-xs outline-none"
                  />
                </div>
                <div className="sm:col-span-3">
                  <AdsButton type="submit" variant="primary" size="md" className="h-9 w-full">
                    <AdsIcon icon={Plus} size="xs" />
                    <span>{isZh ? "添加规则" : "Create Rule"}</span>
                  </AdsButton>
                </div>
              </form>
            </AdsSurface>

            <AdsSurface elevation="default" className="space-y-3 p-5">
              <h2 className="text-sm font-bold">
                {isZh ? "生效中的自动化规则列表" : "Active Project Automation Rules"}
              </h2>
              <div className="overflow-x-auto">
                <table className="ads-tabular w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--ads-bg-sunken)",
                        color: "var(--ads-ink-secondary)",
                      }}
                    >
                      <th className="px-3 py-2 font-bold">{isZh ? "规则名称" : "Rule"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "触发器" : "Trigger"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "执行动作" : "Action"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "近 30 天运行" : "30d Runs"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "启停" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rules.map((r) => (
                      <tr key={r.id} className="border-t border-[var(--ads-border)]">
                        <td className="px-3 py-2.5 font-semibold">{r.rule[locale]}</td>
                        <td
                          style={{
                            fontFamily: "var(--ads-font-mono)",
                            color: "var(--ads-blue-ink)",
                          }}
                          className="px-3 py-2.5 text-[11px]"
                        >
                          {r.trigger}
                        </td>
                        <td style={{ color: "var(--ads-ink-secondary)" }} className="px-3 py-2.5">
                          {r.action[locale]}
                        </td>
                        <td
                          style={{ fontFamily: "var(--ads-font-mono)" }}
                          className="px-3 py-2.5 font-bold"
                        >
                          {r.runs}
                        </td>
                        <td className="px-3 py-2.5">
                          <AdsButton
                            variant={r.enabled ? "default" : "subtle"}
                            size="sm"
                            onClick={() =>
                              setRules((prev) =>
                                prev.map((item) =>
                                  item.id === r.id ? { ...item, enabled: !item.enabled } : item
                                )
                              )
                            }
                          >
                            <AdsLozenge appearance={r.enabled ? "success" : "default"}>
                              {r.enabled ? "ENABLED" : "PAUSED"}
                            </AdsLozenge>
                          </AdsButton>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AdsSurface>
          </div>
        ) : null}

        {section === "security" ? (
          <div className="grid items-start gap-5 lg:grid-cols-12">
            <AdsSurface elevation="default" className="min-w-0 space-y-4 p-5 lg:col-span-5">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <AdsIcon icon={KeyRound} size="sm" />
                <span>{isZh ? "企业单点登录 (SAML 2.0)" : "Enterprise SAML 2.0 SSO"}</span>
              </h2>
              <AdsTextField
                id="ads-saml-domain"
                label={isZh ? "受管企业域名" : "Verified Organization Domain"}
                value={samlDomain}
                onChange={(e) => setSamlDomain(e.target.value)}
                mono
                hint={
                  isZh
                    ? "该域名下成员登录将自动跳转企业 IdP"
                    : "Members matching this domain route via IdP"
                }
              />
              <AdsSwitch
                checked={perms.enforceSso}
                onChange={(v) => setPerms((p) => ({ ...p, enforceSso: v }))}
                label={isZh ? "强制 SAML SSO 登录" : "Enforce SAML SSO Sign-In"}
              />
              <AdsSwitch
                checked={perms.requireMfa}
                onChange={(v) => setPerms((p) => ({ ...p, requireMfa: v }))}
                label={
                  isZh ? "管理员敏感操作要求 WebAuthn 密钥" : "Require WebAuthn for Admin Changes"
                }
              />
            </AdsSurface>

            <AdsSurface elevation="default" className="min-w-0 space-y-3 p-5 lg:col-span-7">
              <h2 className="flex items-center gap-1.5 text-sm font-bold">
                <AdsIcon icon={Users} size="sm" />
                <span>{isZh ? "角色权限矩阵 (RBAC)" : "Role Permission Matrix"}</span>
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--ads-bg-sunken)",
                        color: "var(--ads-ink-secondary)",
                      }}
                    >
                      <th className="px-3 py-2 font-bold">{isZh ? "角色" : "Role"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "看板流转" : "Transitions"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "发版签核" : "Releases"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "规则管理" : "Rules"}</th>
                      <th className="px-3 py-2 font-bold">{isZh ? "安全审计" : "Audit"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROLE_MATRIX.map((row) => (
                      <tr key={row.role.en} className="border-t border-[var(--ads-border)]">
                        <td className="px-3 py-2.5 font-semibold">{row.role[locale]}</td>
                        {[row.board, row.release, row.rules, row.billing].map((ok, i) => (
                          <td key={i} className="px-3 py-2.5">
                            {ok ? (
                              <span
                                style={{ color: "var(--ads-green-ink)" }}
                                className="inline-flex items-center gap-1 font-bold"
                              >
                                <AdsIcon icon={CheckCircle2} size="xs" />
                                <span>{isZh ? "允许" : "Allow"}</span>
                              </span>
                            ) : (
                              <span style={{ color: "var(--ads-ink-muted)" }}>—</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </AdsSurface>
          </div>
        ) : null}
      </div>
    </div>
  );
}
