import {
  BellRing,
  Building2,
  Check,
  CheckCircle2,
  Eye,
  Lock,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  DingSparkMark,
  DtButton,
  DtCard,
  DtIcon,
  DtInput,
  DtSwitch,
} from "../primitives";

interface OrgTenant {
  id: string;
  name: { zh: string; en: string };
  tier: { zh: string; en: string };
  members: number;
  verified: boolean;
  code: string;
}

const TENANTS: OrgTenant[] = [
  {
    id: "xinghai-hz",
    name: { zh: "星海数科（杭州）有限公司", en: "Xinghai Tech (Hangzhou) Ltd." },
    tier: { zh: "主组织 · 专业版", en: "Primary · Pro" },
    members: 428,
    verified: true,
    code: "CORP-HZ-01",
  },
  {
    id: "xinghai-sz",
    name: { zh: "星海智造（苏州）基地", en: "Xinghai Manufacturing (Suzhou)" },
    tier: { zh: "关联组织", en: "Subsidiary" },
    members: 190,
    verified: true,
    code: "CORP-SZ-02",
  },
  {
    id: "east-partner",
    name: { zh: "华东生态伙伴协同空间", en: "East China Partner Space" },
    tier: { zh: "外部协同", en: "External Hub" },
    members: 64,
    verified: false,
    code: "HUB-EC-09",
  },
];

export default function DingTalkAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [surface, setSurface] = React.useState<"auth" | "admin">("auth");
  const [selectedOrgId, setSelectedOrgId] = React.useState<string>(TENANTS[0].id);
  const [authTab, setAuthTab] = React.useState<"qr" | "sms">("qr");

  // QR & SMS Auth State
  const [qrVersion, setQrVersion] = React.useState(1);
  const [mobile, setMobile] = React.useState("");
  const [smsCode, setSmsCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [mobileError, setMobileError] = React.useState<string | undefined>();
  const [codeError, setCodeError] = React.useState<string | undefined>();
  const [signedInOrg, setSignedInOrg] = React.useState<string | null>(null);

  // Security & Admin Policy State
  const [dingQuota, setDingQuota] = React.useState<10 | 30 | 50>(30);
  const [phoneDingEscalation, setPhoneDingEscalation] = React.useState(true);
  const [quietHours, setQuietHours] = React.useState(true);
  const [watermarkEnabled, setWatermarkEnabled] = React.useState(true);
  const [screenshotGuard, setScreenshotGuard] = React.useState(true);
  const [aiSlashInternal, setAiSlashInternal] = React.useState(true);
  const [aiBlockExternalKb, setAiBlockExternalKb] = React.useState(true);
  const [auditEmail, setAuditEmail] = React.useState("sec-ops@xinghai.example.com");
  const [policySaved, setPolicySaved] = React.useState(false);

  const selectedOrg = TENANTS.find((t) => t.id === selectedOrgId) ?? TENANTS[0];

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validateMobile = (val: string) => {
    const clean = val.trim();
    if (!clean) {
      return isZh ? "请输入企业绑定手机号" : "Enter your corporate mobile number";
    }
    if (!/^\d{11}$/.test(clean)) {
      return isZh ? "请输入完整的 11 位手机号" : "Enter a valid 11-digit mobile number";
    }
    return undefined;
  };

  const handleSendSms = () => {
    const err = validateMobile(mobile);
    setMobileError(err);
    if (!err) setCountdown(60);
  };

  const handleSmsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validateMobile(mobile);
    const err2 = !/^\d{6}$/.test(smsCode.trim())
      ? isZh
        ? "请输入 6 位短信验证码"
        : "Enter the 6-digit SMS code"
      : undefined;
    setMobileError(err1);
    setCodeError(err2);
    if (!err1 && !err2) {
      setSignedInOrg(selectedOrg.name[locale]);
    }
  };

  const handleSavePolicy = (e: React.FormEvent) => {
    e.preventDefault();
    setPolicySaved(true);
    window.setTimeout(() => setPolicySaved(false), 2000);
  };

  return (
    <div
      className="min-h-[700px] px-4 pt-7 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--dt-bg-canvas)",
        color: "var(--dt-ink)",
        fontFamily: "var(--dt-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Bar & Surface Switcher */}
        <header
          className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
          style={{ borderColor: "var(--dt-border)" }}
        >
          <div className="flex items-center gap-2.5">
            <DingSparkMark className="h-7 w-7" />
            <div>
              <div className="text-[16px] font-semibold tracking-[-0.015em]" style={{ color: "var(--dt-ink-display)" }}>
                {isZh ? "钉钉企业认证与管理台" : "DingTalk Enterprise Auth & Admin"}
              </div>
              <div className="text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                {isZh
                  ? `当前组织：${selectedOrg.name.zh}`
                  : `Active tenant: ${selectedOrg.name.en}`}
              </div>
            </div>
          </div>

          <div
            className="inline-flex items-center p-0.5 text-[12.5px]"
            style={{
              borderRadius: "var(--dt-radius-pill)",
              backgroundColor: "var(--dt-bg-surface)",
              border: "1px solid var(--dt-border)",
            }}
          >
            {(
              [
                { id: "auth", zh: "组织切换与登录", en: "Org Switch & Auth" },
                { id: "admin", zh: "安全与管理设置", en: "Security & Admin" },
              ] as const
            ).map((item) => {
              const active = surface === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSurface(item.id)}
                  className="dt-control cursor-pointer px-3.5 py-1.5 font-medium"
                  style={{
                    borderRadius: "var(--dt-radius-pill)",
                    backgroundColor: active ? "var(--dt-bg-elevated)" : "transparent",
                    color: active ? "var(--dt-ink)" : "var(--dt-ink-muted)",
                    boxShadow: active ? "var(--dt-shadow-card)" : "none",
                  }}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </div>
        </header>

        {surface === "auth" ? (
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            {/* Left Column: Multi-Tenant Enterprise Org Switcher */}
            <DtCard className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--dt-primary-text)" }}>
                    <DtIcon icon={Building2} size="sm" />
                  </span>
                  <h1 className="text-[15px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                    {isZh ? "选择进入的企业组织" : "Select Enterprise Tenant"}
                  </h1>
                </div>
                <span className="dt-tabular font-mono text-[11.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                  {TENANTS.length} {isZh ? "个组织" : "orgs"}
                </span>
              </div>

              <div className="space-y-2.5">
                {TENANTS.map((org) => {
                  const selected = org.id === selectedOrg.id;
                  return (
                    <button
                      key={org.id}
                      type="button"
                      onClick={() => {
                        setSelectedOrgId(org.id);
                        setSignedInOrg(null);
                      }}
                      className="dt-control flex w-full cursor-pointer items-start justify-between gap-3 p-3.5 text-left"
                      style={{
                        borderRadius: "var(--dt-radius-md)",
                        backgroundColor: selected ? "var(--dt-primary-soft)" : "var(--dt-bg-elevated)",
                        border: `1px solid ${selected ? "var(--dt-primary-border)" : "var(--dt-border)"}`,
                      }}
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className="truncate text-[13.5px] font-semibold"
                            style={{ color: selected ? "var(--dt-primary-text)" : "var(--dt-ink)" }}
                          >
                            {org.name[locale]}
                          </span>
                          {org.verified ? (
                            <span style={{ color: "var(--dt-success-ink)" }}>
                              <DtIcon icon={ShieldCheck} size="xs" />
                            </span>
                          ) : null}
                        </div>
                        <div
                          className="dt-tabular flex flex-wrap items-center gap-2 text-[12px]"
                          style={{ color: "var(--dt-ink-muted)" }}
                        >
                          <span>{org.tier[locale]}</span>
                          <span>·</span>
                          <span className="font-mono">{org.members} {isZh ? "人" : "members"}</span>
                          <span>·</span>
                          <span className="font-mono">{org.code}</span>
                        </div>
                      </div>
                      <span
                        className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center"
                        style={{
                          borderRadius: "var(--dt-radius-pill)",
                          backgroundColor: selected ? "var(--dt-primary)" : "transparent",
                          color: selected ? "var(--dt-primary-fg)" : "transparent",
                          border: `1px solid ${selected ? "transparent" : "var(--dt-border-strong)"}`,
                        }}
                      >
                        <DtIcon icon={Check} size="xs" />
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="flex items-start gap-2.5 p-3 text-[12px] leading-[1.55]"
                style={{
                  borderRadius: "var(--dt-radius-sm)",
                  backgroundColor: "var(--dt-bg-elevated)",
                  border: "1px solid var(--dt-border)",
                  color: "var(--dt-ink-muted)",
                }}
              >
                <span className="mt-0.5 shrink-0" style={{ color: "var(--dt-primary-text)" }}>
                  <DtIcon icon={Lock} size="xs" />
                </span>
                <span>
                  {isZh
                    ? "各组织的通讯录、OA 审批数据、明水印策略与 AI 助理知识库彼此严格隔离，切换组织后即刻生效。"
                    : "Directories, OA tickets, watermarks, and AI Assistant knowledge bases stay isolated per tenant."}
                </span>
              </div>
            </DtCard>

            {/* Right Column: Dual-Mode QR Scan vs SMS Auth Card */}
            <DtCard elevated className="space-y-5">
              {/* Auth Mode Tabs */}
              <div
                className="grid grid-cols-2 gap-1 p-1"
                style={{
                  borderRadius: "var(--dt-radius-sm)",
                  backgroundColor: "var(--dt-bg-surface)",
                  border: "1px solid var(--dt-border)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setAuthTab("qr")}
                  className="dt-control inline-flex cursor-pointer items-center justify-center gap-1.5 py-2 text-[13px] font-medium"
                  style={{
                    borderRadius: "var(--dt-radius-xs)",
                    backgroundColor: authTab === "qr" ? "var(--dt-bg-elevated)" : "transparent",
                    color: authTab === "qr" ? "var(--dt-primary-text)" : "var(--dt-ink-secondary)",
                    boxShadow: authTab === "qr" ? "var(--dt-shadow-card)" : "none",
                  }}
                >
                  <DtIcon icon={QrCode} size="xs" />
                  <span>{isZh ? "钉钉扫码登录" : "DingTalk QR Scan"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAuthTab("sms")}
                  className="dt-control inline-flex cursor-pointer items-center justify-center gap-1.5 py-2 text-[13px] font-medium"
                  style={{
                    borderRadius: "var(--dt-radius-xs)",
                    backgroundColor: authTab === "sms" ? "var(--dt-bg-elevated)" : "transparent",
                    color: authTab === "sms" ? "var(--dt-primary-text)" : "var(--dt-ink-secondary)",
                    boxShadow: authTab === "sms" ? "var(--dt-shadow-card)" : "none",
                  }}
                >
                  <DtIcon icon={Smartphone} size="xs" />
                  <span>{isZh ? "短信验证码登录" : "SMS Verification"}</span>
                </button>
              </div>

              {signedInOrg ? (
                <div
                  className="dt-slide-up flex items-center gap-2.5 px-3.5 py-3 text-[13px] font-medium"
                  style={{
                    borderRadius: "var(--dt-radius-md)",
                    backgroundColor: "var(--dt-success-soft)",
                    color: "var(--dt-success-ink)",
                  }}
                >
                  <DtIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh
                      ? `认证通过，已进入「${signedInOrg}」工作台。`
                      : `Authenticated — entering "${signedInOrg}".`}
                  </span>
                </div>
              ) : null}

              {authTab === "qr" ? (
                <div className="flex flex-col items-center space-y-4 py-3 text-center">
                  <div
                    className="relative flex h-40 w-40 items-center justify-center border p-3.5"
                    style={{
                      borderRadius: "var(--dt-radius-md)",
                      borderColor: "var(--dt-border)",
                      backgroundColor: "var(--dt-bg-surface)",
                    }}
                  >
                    <svg viewBox="0 0 72 72" className="h-full w-full" aria-hidden="true">
                      <rect x="4" y="4" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="11" y="11" width="6" height="6" rx="1" fill="currentColor" />
                      <rect x="48" y="4" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="55" y="11" width="6" height="6" rx="1" fill="currentColor" />
                      <rect x="4" y="48" width="20" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="4" />
                      <rect x="11" y="55" width="6" height="6" rx="1" fill="currentColor" />
                      <rect x="30" y="6" width="6" height="6" rx="1" fill="currentColor" />
                      <rect x="30" y="18" width="12" height="6" rx="1" fill="currentColor" />
                      <rect x="6" y="32" width="10" height="6" rx="1" fill="currentColor" />
                      <rect x="52" y="32" width="16" height="6" rx="1" fill="currentColor" />
                      <rect x="30" y="50" width="8" height="6" rx="1" fill="currentColor" />
                      <rect x="44" y="48" width="12" height="8" rx="1" fill="currentColor" />
                      <rect x="58" y="58" width="10" height="10" rx="2" fill="var(--dt-brand-blue)" />
                    </svg>
                    <span
                      className="absolute flex h-9 w-9 items-center justify-center"
                      style={{
                        borderRadius: "var(--dt-radius-sm)",
                        backgroundColor: "var(--dt-bg-elevated)",
                        boxShadow: "var(--dt-shadow-card)",
                      }}
                    >
                      <DingSparkMark className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <div className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                      {isZh ? "打开手机钉钉「扫一扫」登录" : "Scan with DingTalk Mobile App"}
                    </div>
                    <p className="dt-tabular font-mono text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                      {isZh
                        ? `目标组织：${selectedOrg.code} · 令牌 #${qrVersion}`
                        : `Tenant: ${selectedOrg.code} · Token #${qrVersion}`}
                    </p>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-center gap-2 pt-1">
                    <DtButton
                      variant="primary"
                      size="md"
                      onClick={() => setSignedInOrg(selectedOrg.name[locale])}
                    >
                      <DtIcon icon={CheckCircle2} size="xs" />
                      <span>{isZh ? "模拟 App 扫码授权" : "Simulate App Scan"}</span>
                    </DtButton>
                    <DtButton
                      variant="outline"
                      size="md"
                      onClick={() => setQrVersion((v) => v + 1)}
                    >
                      <DtIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "刷新二维码" : "Refresh"}</span>
                    </DtButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSmsSubmit} noValidate className="space-y-4">
                  <DtInput
                    id="dt-auth-mobile"
                    prefix="+86"
                    value={mobile}
                    onChange={(e) => {
                      setMobile(e.target.value);
                      if (mobileError) setMobileError(undefined);
                    }}
                    label={isZh ? "企业绑定手机号" : "Corporate Mobile"}
                    placeholder={isZh ? "请输入 11 位手机号" : "Enter 11-digit mobile number"}
                    error={mobileError}
                  />

                  <DtInput
                    id="dt-auth-sms"
                    inputMode="numeric"
                    maxLength={6}
                    value={smsCode}
                    onChange={(e) => {
                      setSmsCode(e.target.value);
                      if (codeError) setCodeError(undefined);
                    }}
                    label={isZh ? "短信验证码" : "SMS Verification Code"}
                    placeholder={isZh ? "输入 6 位验证码" : "6-digit code"}
                    error={codeError}
                    suffix={
                      <button
                        type="button"
                        disabled={countdown > 0}
                        onClick={handleSendSms}
                        className={`dt-control border-l pl-3 text-[12.5px] font-medium ${
                          countdown > 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-80"
                        }`}
                        style={{
                          borderColor: "var(--dt-border)",
                          color: "var(--dt-primary-text)",
                        }}
                      >
                        {countdown > 0
                          ? `${countdown}s`
                          : isZh
                            ? "获取验证码"
                            : "Send code"}
                      </button>
                    }
                  />

                  <DtButton type="submit" variant="primary" size="lg" className="w-full">
                    {isZh ? `登录 ${selectedOrg.name.zh}` : `Sign in to ${selectedOrg.code}`}
                  </DtButton>
                </form>
              )}
            </DtCard>
          </div>
        ) : (
          /* Security & DingTalk Admin Settings Console */
          <form onSubmit={handleSavePolicy} className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-[20px] font-semibold tracking-[-0.02em]">
                  {isZh ? "安全防护、DING 配额与 AI 助理治理" : "Security, DING Quotas & AI Governance"}
                </h1>
                <p className="mt-0.5 text-[13px]" style={{ color: "var(--dt-ink-muted)" }}>
                  {isZh
                    ? `以下策略仅应用于当前组织：${selectedOrg.name.zh}`
                    : `Policies below apply strictly to ${selectedOrg.name.en}`}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 text-[12px] font-medium"
                style={{
                  borderRadius: "var(--dt-radius-pill)",
                  backgroundColor: "var(--dt-success-soft)",
                  color: "var(--dt-success-ink)",
                }}
              >
                <DtIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "企业防泄密已开启" : "DLP Guard Active"}</span>
              </span>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {/* 1. DING Quota & Escalation Rules */}
              <DtCard elevated className="space-y-4">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--dt-primary-text)" }}>
                    <DtIcon icon={BellRing} size="sm" />
                  </span>
                  <h2 className="text-[14.5px] font-semibold">
                    {isZh ? "DING 必达配额与静默规则" : "DING Quota & Quiet Hours"}
                  </h2>
                </div>

                <div className="space-y-2">
                  <div className="text-[12.5px] font-medium" style={{ color: "var(--dt-ink-secondary)" }}>
                    {isZh ? "单成员每日应用内 DING 上限" : "Daily Per-Member DING Allowance"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {([10, 30, 50] as const).map((q) => {
                      const active = dingQuota === q;
                      return (
                        <button
                          key={q}
                          type="button"
                          onClick={() => setDingQuota(q)}
                          className="dt-control dt-tabular cursor-pointer py-2 font-mono text-[13px] font-semibold"
                          style={{
                            borderRadius: "var(--dt-radius-sm)",
                            backgroundColor: active ? "var(--dt-primary-soft)" : "var(--dt-bg-surface)",
                            border: `1px solid ${active ? "var(--dt-primary-border)" : "var(--dt-border)"}`,
                            color: active ? "var(--dt-primary-text)" : "var(--dt-ink)",
                          }}
                        >
                          {q} {isZh ? "次/日" : "/ day"}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t pt-4" style={{ borderColor: "var(--dt-border)" }}>
                  <DtSwitch
                    checked={phoneDingEscalation}
                    onChange={setPhoneDingEscalation}
                    label={isZh ? "允许加急审批升级电话/短信 DING" : "Allow Phone/SMS DING on Urgent OA"}
                    description={
                      isZh
                        ? "超过 2 小时未读的高优先级审批可自动触发语音或短信提醒"
                        : "Escalate unread urgent approvals to voice/SMS after 2 hours"
                    }
                  />
                </div>

                <div className="border-t pt-4" style={{ borderColor: "var(--dt-border)" }}>
                  <DtSwitch
                    checked={quietHours}
                    onChange={setQuietHours}
                    label={isZh ? "夜间免打扰（21:00 – 08:00）" : "Quiet Hours (21:00 – 08:00)"}
                    description={
                      isZh
                        ? "自动延后非紧急普通 DING 推送，保障员工专注与休息"
                        : "Defer non-urgent DING notifications outside working hours"
                    }
                  />
                </div>
              </DtCard>

              {/* 2. Watermark & Screenshot Guard */}
              <DtCard elevated className="space-y-4">
                <div className="flex items-center gap-2">
                  <span style={{ color: "var(--dt-primary-text)" }}>
                    <DtIcon icon={Eye} size="sm" />
                  </span>
                  <h2 className="text-[14.5px] font-semibold">
                    {isZh ? "水印防护与防截屏审计" : "Watermark & Screenshot Guard"}
                  </h2>
                </div>

                <DtSwitch
                  checked={watermarkEnabled}
                  onChange={setWatermarkEnabled}
                  label={isZh ? "全局聊天与 OA 详情明水印" : "Global Chat & OA Watermark"}
                  description={
                    isZh
                      ? "在内部群聊、云文档与审批单背景渲染员工姓名与工号尾号"
                      : "Render employee name and ID digits over internal chats and approvals"
                  }
                />

                {/* Live Interactive Watermark Preview Canvas */}
                <div
                  className="relative overflow-hidden p-4"
                  style={{
                    borderRadius: "var(--dt-radius-md)",
                    backgroundColor: "var(--dt-bg-surface)",
                    border: "1px solid var(--dt-border)",
                  }}
                >
                  {watermarkEnabled ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex flex-wrap items-center justify-around gap-6 overflow-hidden select-none"
                      style={{ opacity: 0.14 }}
                    >
                      {Array.from({ length: 6 }).map((_, idx) => (
                        <span
                          key={idx}
                          className="-rotate-12 font-mono text-[11px] font-semibold"
                          style={{ color: "var(--dt-ink)" }}
                        >
                          {isZh ? "林致远 · 0842" : "Z.Lin · 0842"}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="relative space-y-1 text-[12.5px]">
                    <div className="font-semibold" style={{ color: "var(--dt-ink)" }}>
                      {isZh ? "明水印实时预览" : "Live Watermark Preview"}
                    </div>
                    <p style={{ color: "var(--dt-ink-secondary)" }}>
                      {watermarkEnabled
                        ? isZh
                          ? "当前已叠加内部防泄密水印：林致远 · 0842"
                          : "Watermark overlay active: Z.Lin · 0842"
                        : isZh
                          ? "已暂停明水印展示（仅保留后台暗水印审计）"
                          : "Visible watermark paused (invisible audit trail only)"}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-4" style={{ borderColor: "var(--dt-border)" }}>
                  <DtSwitch
                    checked={screenshotGuard}
                    onChange={setScreenshotGuard}
                    label={isZh ? "截屏与录屏行为实时告警" : "Screenshot & Recording Guard"}
                    description={
                      isZh
                        ? "检测到机密群或薪资单截屏时自动记录日志并提醒管理员"
                        : "Log and alert admins whenever confidential threads are captured"
                    }
                  />
                </div>
              </DtCard>
            </div>

            {/* 3. AI Assistant Permissions */}
            <DtCard elevated className="space-y-4">
              <div className="flex items-center gap-2">
                <span style={{ color: "var(--dt-primary-text)" }}>
                  <DtIcon icon={Sparkles} size="sm" />
                </span>
                <h2 className="text-[14.5px] font-semibold">
                  {isZh ? "AI 助理组织权限与知识库边界" : "AI Assistant Permissions & KB Scope"}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <DtSwitch
                  checked={aiSlashInternal}
                  onChange={setAiSlashInternal}
                  label={isZh ? "开放内部群「/」AI 助理指令" : "Enable Slash AI in Internal Groups"}
                  description={
                    isZh
                      ? "允许成员调用 /总结纪要、/发起审批 与 /创建待办"
                      : "Allow /summarize, /approval, and /todo inside org groups"
                  }
                />
                <DtSwitch
                  checked={aiBlockExternalKb}
                  onChange={setAiBlockExternalKb}
                  label={isZh ? "禁止外部群检索内部制度库" : "Block Internal KB in External Chats"}
                  description={
                    isZh
                      ? "外部协作群自动屏蔽财务、人事与内部研发知识库召回"
                      : "Prevent internal HR/finance retrieval inside external partner rooms"
                  }
                />
              </div>

              <div
                className="flex flex-wrap items-end justify-between gap-3 border-t pt-4"
                style={{ borderColor: "var(--dt-border)" }}
              >
                <div className="min-w-[240px] flex-1">
                  <DtInput
                    id="dt-audit-email"
                    value={auditEmail}
                    onChange={(e) => setAuditEmail(e.target.value)}
                    label={isZh ? "安全审计告警接收邮箱" : "Security Audit Alert Email"}
                  />
                </div>
                <DtButton type="submit" variant="primary" size="md" className="h-10">
                  <DtIcon icon={policySaved ? CheckCircle2 : Check} size="xs" />
                  <span>
                    {policySaved
                      ? isZh
                        ? "策略已生效"
                        : "Policy Saved"
                      : isZh
                        ? "保存组织策略"
                        : "Save Org Policy"}
                  </span>
                </DtButton>
              </div>
            </DtCard>
          </form>
        )}
      </div>
    </div>
  );
}
