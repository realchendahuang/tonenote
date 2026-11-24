import {
  Check,
  CheckCircle2,
  KeyRound,
  Layers,
  Search,
  ShieldCheck,
  Sliders,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsLightningHeader,
  LdsObjectBadge,
  LdsSwitch,
  LdsTextField,
  LdsUtilityBar,
  type LdsObjectType,
} from "../primitives";

type SetupSection = "territory" | "object-manager" | "security";

interface ObjectPermRow {
  obj: LdsObjectType;
  name: string;
  sharing: "Private" | "Controlled by Parent" | "Public Read/Write";
  read: boolean;
  create: boolean;
  edit: boolean;
  del: boolean;
}

const INITIAL_PERMS: ObjectPermRow[] = [
  {
    obj: "account",
    name: "Account",
    sharing: "Controlled by Parent",
    read: true,
    create: true,
    edit: true,
    del: false,
  },
  {
    obj: "opportunity",
    name: "Opportunity",
    sharing: "Private",
    read: true,
    create: true,
    edit: true,
    del: false,
  },
  {
    obj: "contact",
    name: "Contact",
    sharing: "Controlled by Parent",
    read: true,
    create: true,
    edit: true,
    del: false,
  },
  {
    obj: "case",
    name: "Service Case",
    sharing: "Public Read/Write",
    read: true,
    create: true,
    edit: true,
    del: true,
  },
];

export default function LightningAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<SetupSection>("territory");
  const [quickFind, setQuickFind] = React.useState("");

  const [terrCode, setTerrCode] = React.useState("APAC-ENT-01");
  const [slaHours, setSlaHours] = React.useState("4");
  const [defaultQueue, setDefaultQueue] = React.useState("Enterprise APAC Inbound");
  const [terrErr, setTerrErr] = React.useState<string | null>(null);
  const [slaErr, setSlaErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [rules, setRules] = React.useState({
    roundRobin: true,
    slaEscalate: true,
    dupBlock: true,
    auditExport: false,
    mfaEnforce: true,
  });

  const [perms, setPerms] = React.useState<ObjectPermRow[]>(INITIAL_PERMS);
  const [permDirty, setPermDirty] = React.useState(false);

  const [ssoDomain, setSsoDomain] = React.useState("sso.summitline.example");
  const [sessionTimeout, setSessionTimeout] = React.useState("8");

  const navItems: Array<{
    id: SetupSection;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: string;
    desc: string;
  }> = [
    {
      id: "territory",
      icon: Sliders,
      label: isZh ? "战区与线索路由" : "Territory & Routing",
      desc: isZh ? "编码规则、SLA 升级与自动分配" : "Codes, SLA escalation & queues",
    },
    {
      id: "object-manager",
      icon: Layers,
      label: isZh ? "对象管理器与权限" : "Object Manager & Sharing",
      desc: isZh ? "CRUD 矩阵与组织级共享模型" : "CRUD permissions & OWD sharing",
    },
    {
      id: "security",
      icon: KeyRound,
      label: isZh ? "单点登录与会话安全" : "SSO & Session Security",
      desc: isZh ? "SAML 2.0 域与多因素强制策略" : "SAML 2.0 domain & MFA policy",
    },
  ];

  const filteredNav = navItems.filter(
    (item) =>
      !quickFind.trim() ||
      item.label.toLowerCase().includes(quickFind.toLowerCase()) ||
      item.desc.toLowerCase().includes(quickFind.toLowerCase())
  );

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
          ? `战区 ${terrCode}（队列：${defaultQueue}）与 ${hrs} 小时 SLA 升级策略已激活。`
          : `Territory ${terrCode} (${defaultQueue}) and ${hrs}h SLA escalation rule activated.`
      );
    }, 320);
  };

  const togglePerm = (name: string, field: "read" | "create" | "edit" | "del") => {
    setPerms((prev) =>
      prev.map((row) => (row.name === name ? { ...row, [field]: !row[field] } : row))
    );
    setPermDirty(true);
  };

  const cycleSharing = (name: string) => {
    const order: ObjectPermRow["sharing"][] = [
      "Private",
      "Controlled by Parent",
      "Public Read/Write",
    ];
    setPerms((prev) =>
      prev.map((row) => {
        if (row.name !== name) return row;
        const next = order[(order.indexOf(row.sharing) + 1) % order.length];
        return { ...row, sharing: next };
      })
    );
    setPermDirty(true);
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
        activeTab="setup"
        appLabel={isZh ? "Lightning 系统设置" : "Lightning Setup"}
        onQuickAction={(msg) => setSavedNotice(msg)}
      />

      <div className="mx-auto grid max-w-6xl items-start gap-5 px-4 pt-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Lightning Setup Quick Find Sidebar */}
        <LdsCard className="min-w-0 space-y-3 p-3.5 lg:col-span-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{isZh ? "设置导航" : "Setup Home"}</span>
            <LdsBadge tone="brand">Prod</LdsBadge>
          </div>
          <div
            style={{
              backgroundColor: "var(--lds-surface-alt)",
              border: "1px solid var(--lds-border)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-input-shell flex items-center gap-1.5 px-2.5 py-1.5"
          >
            <LdsIcon icon={Search} size="xs" className="opacity-65" />
            <input
              type="text"
              value={quickFind}
              onChange={(e) => setQuickFind(e.target.value)}
              placeholder={isZh ? "快速查找设置…" : "Quick Find…"}
              style={{ color: "var(--lds-ink)" }}
              className="w-full bg-transparent text-xs outline-none"
            />
          </div>
          <div className="space-y-1">
            {filteredNav.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  style={{
                    backgroundColor: active ? "var(--lds-surface-selected)" : "transparent",
                    borderLeft: active ? "3px solid var(--lds-brand)" : "3px solid transparent",
                    color: active ? "var(--lds-brand-ink)" : "var(--lds-ink)",
                    borderRadius: "0 4px 4px 0",
                  }}
                  className="lds-btn-motion flex w-full cursor-pointer items-start gap-2 px-2.5 py-2 text-left hover:bg-[var(--lds-surface-hover)]"
                >
                  <LdsIcon icon={item.icon} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">{item.label}</div>
                    <div style={{ color: "var(--lds-ink-muted)" }} className="truncate text-[10px]">
                      {item.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "var(--lds-bg-sky)",
              border: "1px solid var(--lds-border-subtle)",
              borderRadius: "var(--lds-radius-sm)",
            }}
            className="space-y-1 p-2.5 text-[11px]"
          >
            <div
              style={{ color: "var(--lds-brand-ink)" }}
              className="flex items-center gap-1.5 font-bold"
            >
              <LdsIcon icon={Users} size="xs" />
              <span>{isZh ? "活跃企业席位" : "Active Licenses"}</span>
            </div>
            <div style={{ fontFamily: "var(--lds-font-mono)" }} className="lds-tabular font-bold">
              612 / 650 (94.1%)
            </div>
          </div>
        </LdsCard>

        {/* Right: Main Setup Workspace */}
        <div className="min-w-0 space-y-4 lg:col-span-9">
          {savedNotice ? (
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
                <span>{savedNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setSavedNotice(null)}
                className="cursor-pointer text-[11px] underline"
              >
                {isZh ? "关闭" : "Dismiss"}
              </button>
            </div>
          ) : null}

          {section === "territory" ? (
            <div className="grid items-start gap-4 lg:grid-cols-12">
              <LdsCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div
                      style={{ color: "var(--lds-ink-muted)" }}
                      className="text-[10px] font-bold tracking-[0.06em] uppercase"
                    >
                      {isZh ? "线索分配与 SLA 规则" : "TERRITORY & SLA RULES"}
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

                  <div className="grid gap-3 sm:grid-cols-2">
                    <LdsTextField
                      id="lds-sla-hours"
                      label={isZh ? "响应升级阈值 (小时)" : "Escalation SLA (Hours)"}
                      value={slaHours}
                      onChange={(e) => {
                        setSlaHours(e.target.value);
                        if (slaErr) setSlaErr(null);
                      }}
                      mono
                      error={slaErr}
                    />
                    <div className="space-y-1.5">
                      <label
                        htmlFor="lds-default-queue"
                        style={{ color: "var(--lds-ink-secondary)" }}
                        className="block text-xs font-bold"
                      >
                        {isZh ? "默认派单队列" : "Default Assignment Queue"}
                      </label>
                      <select
                        id="lds-default-queue"
                        value={defaultQueue}
                        onChange={(e) => setDefaultQueue(e.target.value)}
                        style={{
                          backgroundColor: "var(--lds-surface)",
                          border: "1px solid var(--lds-border)",
                          color: "var(--lds-ink)",
                          borderRadius: "var(--lds-radius-xs)",
                        }}
                        className="h-8 w-full px-2.5 text-xs font-semibold outline-none"
                      >
                        <option value="Enterprise APAC Inbound">Enterprise APAC Inbound</option>
                        <option value="Strategic EMEA Desk">Strategic EMEA Desk</option>
                        <option value="Global Renewal Pool">Global Renewal Pool</option>
                      </select>
                    </div>
                  </div>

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

              <LdsCard className="min-w-0 space-y-3 p-5 lg:col-span-5">
                <h2 className="flex items-center gap-1.5 text-sm font-bold">
                  <LdsIcon icon={Sliders} size="sm" />
                  <span>{isZh ? "自动化路由与风控开关" : "Routing & Governance"}</span>
                </h2>
                <div className="space-y-2.5">
                  <LdsSwitch
                    checked={rules.roundRobin}
                    onChange={(v) => setRules((p) => ({ ...p, roundRobin: v }))}
                    label={isZh ? "新线索按战区轮询分配" : "Round-Robin Lead Assignment"}
                  />
                  <LdsSwitch
                    checked={rules.slaEscalate}
                    onChange={(v) => setRules((p) => ({ ...p, slaEscalate: v }))}
                    label={isZh ? "超时未跟进自动升级至总监" : "Escalate Breached SLA to VP"}
                  />
                  <LdsSwitch
                    checked={rules.dupBlock}
                    onChange={(v) => setRules((p) => ({ ...p, dupBlock: v }))}
                    label={isZh ? "创建客户时拦截重复域名" : "Block Duplicate Domains"}
                  />
                  <LdsSwitch
                    checked={rules.auditExport}
                    onChange={(v) => setRules((p) => ({ ...p, auditExport: v }))}
                    label={isZh ? "每日定时导出权限审计快照" : "Daily Permission Audit Export"}
                  />
                </div>
              </LdsCard>
            </div>
          ) : null}

          {section === "security" ? (
            <LdsCard className="space-y-4 p-5">
              <div>
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "身份验证与会话策略" : "IDENTITY & SESSION CONTROLS"}
                </div>
                <h2 className="text-base font-bold">
                  {isZh ? "SAML 2.0 单点登录与 MFA 强制规则" : "SAML 2.0 SSO & MFA Enforcement"}
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <LdsTextField
                  id="lds-sso-domain"
                  label={isZh ? "企业 My Domain 域名" : "Enterprise My Domain"}
                  value={ssoDomain}
                  onChange={(e) => setSsoDomain(e.target.value)}
                  mono
                />
                <LdsTextField
                  id="lds-session-hrs"
                  label={isZh ? "空闲会话超时 (小时)" : "Idle Session Timeout (Hours)"}
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  mono
                />
              </div>
              <LdsSwitch
                checked={rules.mfaEnforce}
                onChange={(v) => setRules((p) => ({ ...p, mfaEnforce: v }))}
                label={
                  isZh
                    ? "所有销售控制台用户强制启用 WebAuthn / MFA"
                    : "Enforce WebAuthn / MFA for all Sales Console users"
                }
                description={
                  isZh
                    ? "阻止仅凭密码的 API 与网页登录"
                    : "Blocks password-only logins across web and mobile"
                }
              />
              <div className="flex justify-end">
                <LdsButton
                  variant="brand"
                  onClick={() =>
                    setSavedNotice(
                      isZh
                        ? `已保存安全策略：${ssoDomain} (${sessionTimeout}h 会话超时)`
                        : `Saved SSO policy for ${ssoDomain} (${sessionTimeout}h timeout)`
                    )
                  }
                >
                  {isZh ? "保存安全配置" : "Save Security Policy"}
                </LdsButton>
              </div>
            </LdsCard>
          ) : null}

          {/* Always-Accessible Interactive Object Sharing & CRUD Matrix */}
          <LdsCard className="space-y-3 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold">
                  {isZh ? "对象管理器与共享权限矩阵" : "Object Manager & Sharing Permissions"}
                </h2>
                <p style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? "点击共享模型或 CRUD 勾选框可即时调整组织默认权限"
                    : "Click sharing pills or CRUD toggles to customize profile access"}
                </p>
              </div>
              {permDirty ? (
                <LdsButton
                  variant="brand"
                  size="sm"
                  onClick={() => {
                    setPermDirty(false);
                    setSavedNotice(
                      isZh
                        ? "对象 CRUD 与组织默认共享矩阵已同步发布"
                        : "Object CRUD & OWD sharing rules published"
                    );
                  }}
                >
                  <LdsIcon icon={Check} size="xs" />
                  <span>{isZh ? "保存权限变更" : "Save Permissions"}</span>
                </LdsButton>
              ) : (
                <LdsBadge tone="green">{isZh ? "已同步" : "Synced"}</LdsBadge>
              )}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      color: "var(--lds-ink-secondary)",
                    }}
                  >
                    <th className="px-2.5 py-2 font-bold">
                      {isZh ? "标准对象" : "Standard Object"}
                    </th>
                    <th className="px-2.5 py-2 font-bold">
                      {isZh ? "默认共享模型" : "OWD Sharing"}
                    </th>
                    <th className="px-2.5 py-2 text-center font-bold">Read</th>
                    <th className="px-2.5 py-2 text-center font-bold">Create</th>
                    <th className="px-2.5 py-2 text-center font-bold">Edit</th>
                    <th className="px-2.5 py-2 text-center font-bold">Delete</th>
                  </tr>
                </thead>
                <tbody>
                  {perms.map((p) => (
                    <tr key={p.name} className="border-t border-[var(--lds-border-subtle)]">
                      <td className="px-2.5 py-2.5 font-bold">
                        <div className="flex items-center gap-2">
                          <LdsObjectBadge object={p.obj} size="sm" />
                          <span>{p.name}</span>
                        </div>
                      </td>
                      <td className="px-2.5 py-2.5">
                        <button
                          type="button"
                          onClick={() => cycleSharing(p.name)}
                          style={{
                            backgroundColor: "var(--lds-bg-sky)",
                            color: "var(--lds-brand-ink)",
                            borderRadius: "var(--lds-radius-xs)",
                          }}
                          className="lds-btn-motion cursor-pointer px-2 py-0.5 text-[11px] font-bold hover:brightness-95"
                        >
                          {p.sharing}
                        </button>
                      </td>
                      {(["read", "create", "edit", "del"] as const).map((field) => {
                        const checked = p[field];
                        return (
                          <td key={field} className="px-2.5 py-2.5 text-center">
                            <button
                              type="button"
                              aria-label={`${p.name} ${field}`}
                              aria-pressed={checked}
                              onClick={() => togglePerm(p.name, field)}
                              style={{
                                backgroundColor: checked
                                  ? "var(--lds-brand)"
                                  : "var(--lds-surface)",
                                border: checked
                                  ? "1px solid var(--lds-brand)"
                                  : "1px solid var(--lds-border)",
                                color: "var(--lds-ink-on-brand)",
                                borderRadius: "3px",
                              }}
                              className="lds-btn-motion inline-flex h-5 w-5 cursor-pointer items-center justify-center"
                            >
                              {checked ? <Check size={11} /> : null}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </LdsCard>
        </div>
      </div>

      <LdsUtilityBar locale={locale} />
    </div>
  );
}
