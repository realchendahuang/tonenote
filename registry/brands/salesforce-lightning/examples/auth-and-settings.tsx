import { CheckCircle2, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsObjectBadge,
  LdsSwitch,
  LdsTextField,
  SummitLineMark,
} from "../primitives";

const OBJECT_PERMS = [
  {
    obj: "account" as const,
    name: "Account",
    access: "Read / Write",
    sharing: "Controlled by Parent",
  },
  {
    obj: "opportunity" as const,
    name: "Opportunity",
    access: "Read / Write",
    sharing: "Private Territory",
  },
  {
    obj: "case" as const,
    name: "Service Case",
    access: "Full Modify",
    sharing: "Public Read/Write",
  },
];

export default function LightningAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [terrCode, setTerrCode] = React.useState("APAC-ENT-01");
  const [slaHours, setSlaHours] = React.useState("4");
  const [terrErr, setTerrErr] = React.useState<string | null>(null);
  const [slaErr, setSlaErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [rules, setRules] = React.useState({
    roundRobin: true,
    slaEscalate: true,
    dupBlock: true,
    auditExport: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;

    if (!/^[A-Z]{2,5}-[A-Z]{2,4}-\d{2}$/.test(terrCode.trim())) {
      setTerrErr(
        isZh
          ? "战区编码必须符合 REGION-SEG-00 格式（如 APAC-ENT-01）。"
          : "Territory code must match REGION-SEG-00 (e.g. APAC-ENT-01)."
      );
      bad = true;
    } else {
      setTerrErr(null);
    }

    const hrs = Number.parseInt(slaHours, 10);
    if (Number.isNaN(hrs) || hrs < 1 || hrs > 72) {
      setSlaErr(
        isZh
          ? "响应升级 SLA 须介于 1 到 72 小时之间。"
          : "Escalation SLA must be between 1 and 72 hours."
      );
      bad = true;
    } else {
      setSlaErr(null);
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
          ? `战区 ${terrCode} 与 ${hrs} 小时 SLA 升级策略已激活。`
          : `Territory ${terrCode} and ${hrs}h SLA escalation rule activated.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      <header
        style={{
          backgroundColor: "var(--lds-bg-sky)",
          borderBottom: "1px solid var(--lds-border)",
          color: "var(--lds-brand-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-bold sm:px-6"
      >
        <div className="flex items-center gap-2">
          <SummitLineMark className="h-6 w-6" />
          <span>{isZh ? "CRM 战区规则与对象权限设置" : "CRM Territory Rules & Object Setup"}</span>
        </div>
        <span style={{ fontFamily: "var(--lds-font-mono)" }} className="text-[11px]">
          org: summitline-prod
        </span>
      </header>

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        <LdsCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div
                style={{ color: "var(--lds-ink-muted)" }}
                className="text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "线索分配与 SLA 校验" : "TERRITORY & SLA VALIDATION"}
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {isZh
                  ? "配置战区路由编码与商机响应 SLA"
                  : "Configure Territory Code & Response SLA"}
              </h1>
            </div>
            <LdsBadge tone={savedNotice ? "green" : "brand"} dot>
              {savedNotice ? (isZh ? "已生效" : "Active") : isZh ? "草稿" : "Draft"}
            </LdsBadge>
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-3.5">
            <LdsTextField
              id="lds-terr-code"
              label={isZh ? "销售战区编码 (Territory Code)" : "Territory Routing Code"}
              value={terrCode}
              onChange={(e) => {
                setTerrCode(e.target.value);
                if (terrErr) setTerrErr(null);
              }}
              mono
              error={terrErr}
              hint={
                isZh
                  ? "格式：区域-客户层级-两位编号（如 APAC-ENT-01）"
                  : "Format: REGION-SEG-00 (e.g. APAC-ENT-01)"
              }
            />

            <LdsTextField
              id="lds-sla-hours"
              label={isZh ? "首次响应超时升级阈值 (小时)" : "First-Response Escalation SLA (Hours)"}
              value={slaHours}
              onChange={(e) => {
                setSlaHours(e.target.value);
                if (slaErr) setSlaErr(null);
              }}
              mono
              error={slaErr}
            />

            {savedNotice ? (
              <div
                style={{
                  backgroundColor: "var(--lds-green-soft)",
                  border: "1px solid var(--lds-green)",
                  color: "var(--lds-green-ink)",
                  borderRadius: "var(--lds-radius-xs)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-bold"
              >
                <LdsIcon icon={CheckCircle2} size="sm" />
                <span>{savedNotice}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LdsButton type="submit" variant="brand" loading={saving}>
                <LdsIcon icon={ShieldCheck} size="xs" />
                <span>
                  {saving
                    ? isZh
                      ? "应用规则中…"
                      : "Activating…"
                    : isZh
                      ? "激活战区规则"
                      : "Activate Territory Rule"}
                </span>
              </LdsButton>
              <LdsButton
                variant="neutral"
                onClick={() => {
                  setTerrCode("invalid");
                  setSlaHours("999");
                }}
              >
                {isZh ? "测试报错提示" : "Test Validation"}
              </LdsButton>
            </div>
          </form>
        </LdsCard>

        <div className="min-w-0 space-y-4 lg:col-span-5">
          <LdsCard className="space-y-3 p-5">
            <h2 className="flex items-center gap-1.5 text-sm font-bold">
              <LdsIcon icon={Sliders} size="sm" />
              <span>{isZh ? "自动化路由与风控开关" : "Routing & Governance Switches"}</span>
            </h2>
            <div className="space-y-2.5">
              <LdsSwitch
                checked={rules.roundRobin}
                onChange={(v) => setRules((p) => ({ ...p, roundRobin: v }))}
                label={isZh ? "新线索按战区轮询分配" : "Round-Robin Territory Lead Assignment"}
              />
              <LdsSwitch
                checked={rules.slaEscalate}
                onChange={(v) => setRules((p) => ({ ...p, slaEscalate: v }))}
                label={isZh ? "超时未跟进自动升级至总监" : "Escalate Breached SLA to VP"}
              />
              <LdsSwitch
                checked={rules.dupBlock}
                onChange={(v) => setRules((p) => ({ ...p, dupBlock: v }))}
                label={isZh ? "创建客户时拦截重复域名" : "Block Duplicate Account Domains"}
              />
              <LdsSwitch
                checked={rules.auditExport}
                onChange={(v) => setRules((p) => ({ ...p, auditExport: v }))}
                label={isZh ? "每日定时导出权限审计快照" : "Daily Permission Audit Export"}
              />
            </div>
          </LdsCard>

          <LdsCard className="space-y-3 p-5">
            <h2 className="text-sm font-bold">
              {isZh ? "多对象权限共享矩阵" : "Object Sharing Permissions"}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[330px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      color: "var(--lds-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-bold">{isZh ? "对象" : "Object"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "权限" : "Access"}</th>
                    <th className="px-2.5 py-2 font-bold">{isZh ? "共享模型" : "Sharing"}</th>
                  </tr>
                </thead>
                <tbody>
                  {OBJECT_PERMS.map((p) => (
                    <tr key={p.name} className="border-t border-[var(--lds-border-subtle)]">
                      <td className="px-2.5 py-2 font-bold">
                        <div className="flex items-center gap-1.5">
                          <LdsObjectBadge object={p.obj} size="sm" />
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td className="px-2.5 py-2">{p.access}</td>
                      <td style={{ color: "var(--lds-ink-muted)" }} className="px-2.5 py-2">
                        {p.sharing}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LdsCard>
        </div>
      </div>
    </div>
  );
}
