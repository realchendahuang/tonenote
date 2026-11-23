import { CheckCircle2, ShieldCheck, Workflow } from "lucide-react";
import * as React from "react";
import {
  AdsButton,
  AdsIcon,
  AdsLozenge,
  AdsSurface,
  AdsSwitch,
  AdsTextField,
  RelaySprintMark,
} from "../primitives";

const AUTOMATION_RULES = [
  { rule: "Auto-close on PR merge", trigger: "git.merge", status: "success" as const },
  { rule: "Ping reviewer after 24h", trigger: "sla.breach", status: "inprogress" as const },
  { rule: "Block release on P0 bug", trigger: "issue.p0", status: "removed" as const },
];

export default function AtlassianAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [projectKey, setProjectKey] = React.useState("RS");
  const [webhook, setWebhook] = React.useState("https://hooks.relaysprint.example/events");
  const [keyErr, setKeyErr] = React.useState<string | null>(null);
  const [hookErr, setHookErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [perms, setPerms] = React.useState({
    requireRfc: true,
    lockDone: true,
    syncSlack: false,
    auditTrail: true,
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
          : `Workflow validation and permissions saved for project ${projectKey}.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg-sunken)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        <AdsSurface elevation="overlay" className="min-w-0 space-y-4 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <RelaySprintMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                  className="text-[11px] font-bold tracking-[0.08em] uppercase"
                >
                  {isZh ? "项目工作流与自动化配置" : "WORKFLOW & AUTOMATION"}
                </span>
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {isZh
                  ? "配置项目前缀、Webhook 与权限方案"
                  : "Configure Project Key & Automation Hooks"}
              </h1>
            </div>
            <AdsLozenge appearance={savedNotice ? "success" : "inprogress"} isBold>
              {savedNotice ? (isZh ? "已保存" : "SAVED") : isZh ? "编辑态" : "DRAFT"}
            </AdsLozenge>
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-3.5">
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
                  ? "用于生成所有看板事项编号（如 RS-412）"
                  : "Prefix used for all sprint issue keys (e.g. RS-412)"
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
            />

            {savedNotice ? (
              <div
                style={{
                  backgroundColor: "var(--ads-green-soft)",
                  border: "1px solid var(--ads-green)",
                  color: "var(--ads-green-ink)",
                  borderRadius: "var(--ads-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-bold"
              >
                <AdsIcon icon={CheckCircle2} size="sm" />
                <span>{savedNotice}</span>
              </div>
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
                      : "Save Workflow"}
                </span>
              </AdsButton>
              <AdsButton
                variant="default"
                onClick={() => {
                  setProjectKey("bad1");
                  setWebhook("http://invalid");
                }}
              >
                {isZh ? "测试字段报错" : "Test Validation"}
              </AdsButton>
            </div>
          </form>
        </AdsSurface>

        <div className="min-w-0 space-y-4 lg:col-span-5">
          <AdsSurface elevation="default" className="space-y-3 p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-bold">
              <AdsIcon icon={Workflow} size="sm" />
              <span>{isZh ? "协作权限守卫" : "Permission Scheme Guardrails"}</span>
            </h2>
            <div className="space-y-2.5">
              <AdsSwitch
                checked={perms.requireRfc}
                onChange={(v) => setPerms((p) => ({ ...p, requireRfc: v }))}
                label={isZh ? "高复杂度事项需关联 RFC" : "Require RFC for >= 8 SP Issues"}
              />
              <AdsSwitch
                checked={perms.lockDone}
                onChange={(v) => setPerms((p) => ({ ...p, lockDone: v }))}
                label={isZh ? "锁定已发布列防止误改" : "Lock Shipped Done Column"}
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

          <AdsSurface elevation="default" className="space-y-3 p-5">
            <h2 className="text-sm font-bold">
              {isZh ? "生效中的自动化规则" : "Active Automation Rules"}
            </h2>
            <div className="overflow-x-auto">
              <table className="ads-tabular w-full min-w-[330px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--ads-bg-sunken)",
                      color: "var(--ads-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-bold">{isZh ? "规则" : "Rule"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "触发器" : "Trigger"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                  </tr>
                </thead>
                <tbody>
                  {AUTOMATION_RULES.map((r) => (
                    <tr key={r.rule} className="border-t border-[var(--ads-border)]">
                      <td className="px-2.5 py-2 font-semibold">{r.rule}</td>
                      <td
                        style={{ fontFamily: "var(--ads-font-mono)" }}
                        className="px-2.5 py-2 text-[11px]"
                      >
                        {r.trigger}
                      </td>
                      <td className="px-2.5 py-2">
                        <AdsLozenge appearance={r.status}>
                          {r.status === "success"
                            ? "ON"
                            : r.status === "inprogress"
                              ? "SLA"
                              : "GATE"}
                        </AdsLozenge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AdsSurface>
        </div>
      </div>
    </div>
  );
}
