import {
  Building2,
  CheckCircle2,
  KeyRound,
  Lock,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import {
  FeishuWingMark,
  FsButton,
  FsCard,
  FsIcon,
  FsInput,
  FsSwitch,
  FsTag,
  FsViewTabs,
} from "../primitives";

export default function FeishuAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [surface, setSurface] = React.useState<"signin" | "security">("signin");
  const [loginMethod, setLoginMethod] = React.useState<"qr" | "sso">("sso");
  const [tenantSlug, setTenantSlug] = React.useState("starlight-tech");
  const [workEmail, setWorkEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>();
  const [ssoAuthenticated, setSsoAuthenticated] = React.useState(false);
  const [qrTick, setQrTick] = React.useState(1);

  // Enterprise security switches
  const [enforceSso, setEnforceSso] = React.useState(true);
  const [docWatermark, setDocWatermark] = React.useState(true);
  const [externalShareApproval, setExternalShareApproval] = React.useState(true);
  const [aiDataBoundary, setAiDataBoundary] = React.useState(true);

  const handleSsoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = workEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError(
        isZh
          ? "请输入有效的企业工作邮箱以匹配组织 SSO 身份源"
          : "Enter a valid work email to locate your organization SSO provider"
      );
      return;
    }
    setEmailError(undefined);
    setSsoAuthenticated(true);
  };

  return (
    <div
      className="min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--fs-bg-surface)",
        color: "var(--fs-ink)",
        fontFamily: "var(--fs-font-sans)",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top Switcher */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <FeishuWingMark className="h-6 w-6" />
            <div>
              <div className="text-[16px] font-semibold">
                {isZh ? "飞书企业通行证与安全中心" : "Feishu / Lark SSO & Security"}
              </div>
              <div className="text-[12.5px]" style={{ color: "var(--fs-ink-muted)" }}>
                {isZh
                  ? "组织级单点登录、扫码认证与文档权限治理"
                  : "Organization SSO, QR authentication, and workspace security governance"}
              </div>
            </div>
          </div>

          <FsViewTabs
            ariaLabel={isZh ? "界面模式" : "Panel view"}
            value={surface}
            onChange={setSurface}
            items={[
              { id: "signin", label: isZh ? "企业登录" : "Enterprise Sign In", icon: QrCode },
              { id: "security", label: isZh ? "安全与权限" : "Security Console", icon: ShieldCheck },
            ]}
          />
        </header>

        {surface === "signin" ? (
          <div
            className="fs-panel-in grid overflow-hidden border md:grid-cols-[1.05fr_0.95fr]"
            style={{
              borderRadius: "var(--fs-radius-lg)",
              borderColor: "var(--fs-border)",
              backgroundColor: "var(--fs-bg-elevated)",
              boxShadow: "var(--fs-shadow-card)",
            }}
          >
            {/* Left Sign-In Form / SSO Panel */}
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <h1 className="text-[20px] font-semibold tracking-[-0.015em]">
                  {isZh ? "登录飞书组织空间" : "Sign in to Lark Workspace"}
                </h1>
                <FsTag tone="mint">SAML 2.0 / OIDC</FsTag>
              </div>

              <FsViewTabs
                ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                value={loginMethod}
                onChange={(next) => {
                  setLoginMethod(next);
                  setSsoAuthenticated(false);
                }}
                items={[
                  { id: "sso", label: isZh ? "企业邮箱 / SSO" : "Work Email / SSO", icon: KeyRound },
                  { id: "qr", label: isZh ? "飞书扫码登录" : "QR Quick Scan", icon: Smartphone },
                ]}
              />

              {loginMethod === "sso" ? (
                <form onSubmit={handleSsoSubmit} className="space-y-4">
                  <FsInput
                    id="fs-auth-tenant"
                    label={isZh ? "组织专属域名" : "Organization Domain"}
                    value={tenantSlug}
                    onChange={(e) => setTenantSlug(e.target.value)}
                    prefix={<FsIcon icon={Building2} size="xs" />}
                    suffix={
                      <span className="font-mono text-[12px]" style={{ color: "var(--fs-ink-muted)" }}>
                        .feishu.cn
                      </span>
                    }
                  />

                  <FsInput
                    id="fs-auth-email"
                    type="email"
                    label={isZh ? "企业工作邮箱" : "Work Email"}
                    value={workEmail}
                    onChange={(e) => {
                      setWorkEmail(e.target.value);
                      if (emailError) setEmailError(undefined);
                      setSsoAuthenticated(false);
                    }}
                    placeholder={isZh ? "name@starlight-tech.cn" : "name@company.com"}
                    error={emailError}
                  />

                  <FsButton type="submit" variant="primary" size="lg" className="w-full">
                    <FsIcon icon={Lock} size="sm" />
                    <span>{isZh ? "继续前往企业 SSO 认证" : "Continue with Enterprise SSO"}</span>
                  </FsButton>

                  {ssoAuthenticated ? (
                    <div
                      className="fs-panel-in flex items-center gap-2 p-3 text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--fs-radius-sm)",
                        backgroundColor: "var(--fs-success-soft)",
                        color: "var(--fs-success-ink)",
                      }}
                    >
                      <FsIcon icon={CheckCircle2} size="sm" />
                      <span>
                        {isZh
                          ? `已识别租户 ${tenantSlug}.feishu.cn 的 Okta SAML 策略，正在安全跳转…`
                          : `Matched Okta SAML policy for ${tenantSlug}.feishu.cn. Redirecting securely...`}
                      </span>
                    </div>
                  ) : null}
                </form>
              ) : (
                <div className="space-y-4 py-2 text-center">
                  <div
                    className="mx-auto flex h-44 w-44 flex-col items-center justify-center gap-2 border p-4"
                    style={{
                      borderRadius: "var(--fs-radius-md)",
                      borderColor: "var(--fs-border)",
                      backgroundColor: "var(--fs-bg-surface)",
                    }}
                  >
                    <FsIcon icon={QrCode} size="lg" className="h-24 w-24" />
                    <span
                      className="fs-tabular font-mono text-[10.5px]"
                      style={{ color: "var(--fs-ink-muted)" }}
                    >
                      TOKEN #{1040 + qrTick}
                    </span>
                  </div>
                  <p className="text-[13px]" style={{ color: "var(--fs-ink-secondary)" }}>
                    {isZh
                      ? "请使用移动端飞书「扫一扫」确认登录"
                      : "Scan with the Lark mobile app to sign in instantly"}
                  </p>
                  <FsButton
                    variant="outline"
                    size="sm"
                    onClick={() => setQrTick((t) => t + 1)}
                  >
                    <FsIcon icon={RefreshCw} size="xs" />
                    <span>{isZh ? "刷新二维码" : "Refresh QR Code"}</span>
                  </FsButton>
                </div>
              )}
            </div>

            {/* Right Organization Trust & Environment Card */}
            <div
              className="flex flex-col justify-between space-y-6 border-t p-6 sm:p-8 md:border-t-0 md:border-l"
              style={{
                borderColor: "var(--fs-border)",
                backgroundColor: "var(--fs-bg-sidebar)",
              }}
            >
              <div className="space-y-3">
                <FsTag tone="blue" dot>
                  {isZh ? "已认证企业租户" : "Verified Enterprise Tenant"}
                </FsTag>
                <h2 className="text-[17px] font-semibold">
                  {isZh ? "星澜智造科技 · 全球研发空间" : "Starlight Tech · Global R&D"}
                </h2>
                <p className="text-[13px] leading-[1.65]" style={{ color: "var(--fs-ink-secondary)" }}>
                  {isZh
                    ? "该组织已启用统一身份目录与云文档水印审计。登录后自动同步您的知识库权限、多维表格视图与日程订阅。"
                    : "This organization enforces unified SSO and document watermark trails. Your wiki permissions, Bitable views, and calendars sync upon entry."}
                </p>
              </div>

              <div
                className="space-y-2.5 p-4 text-[12.5px]"
                style={{
                  borderRadius: "var(--fs-radius-md)",
                  backgroundColor: "var(--fs-bg-elevated)",
                  border: "1px solid var(--fs-border)",
                }}
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--fs-ink-muted)" }}>{isZh ? "数据驻留区域" : "Data Residency"}</span>
                  <span className="font-mono font-medium">CN-East / SG-Edge</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--fs-ink-muted)" }}>{isZh ? "身份源协议" : "Identity Protocol"}</span>
                  <span className="font-mono font-medium">SAML 2.0 + MFA</span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--fs-ink-muted)" }}>{isZh ? "客户端版本" : "Client Policy"}</span>
                  <FsTag tone="success">{isZh ? "零信任合规" : "Zero-Trust Ready"}</FsTag>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Enterprise Security & Permissions Settings Console */
          <div className="fs-panel-in grid gap-5 md:grid-cols-2">
            <FsCard elevated className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">
                  {isZh ? "身份认证与文档安全" : "Identity & Document Protection"}
                </h2>
                <FsTag tone="blue">{isZh ? "管理员策略" : "Admin Policy"}</FsTag>
              </div>

              <FsSwitch
                checked={enforceSso}
                onChange={setEnforceSso}
                label={isZh ? "强制全员使用企业 SSO 登录" : "Enforce Enterprise SSO Login"}
                description={
                  isZh
                    ? "关闭个人密码入口，统一经由企业 IdP 校验 MFA"
                    : "Disable legacy password sign-in and enforce IdP MFA"
                }
              />
              <FsSwitch
                checked={docWatermark}
                onChange={setDocWatermark}
                label={isZh ? "云文档与多维表格全局暗水印" : "Global Docs & Bitable Watermark"}
                description={
                  isZh
                    ? "查看或导出敏感知识库时自动叠加成员姓名与工号"
                    : "Overlay viewer name and staff ID on confidential docs"
                }
              />
              <FsSwitch
                checked={externalShareApproval}
                onChange={setExternalShareApproval}
                label={isZh ? "外部分享链接需主管审批" : "Require Approval for External Links"}
                description={
                  isZh
                    ? "对外开放多维表格或文档只读权限前自动触发审批流"
                    : "Route external read-only share requests through manager approval"
                }
              />
            </FsCard>

            <FsCard elevated className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold">
                  {isZh ? "飞书智能伙伴数据边界" : "Feishu AI Data Governance"}
                </h2>
                <FsTag tone="mint">{isZh ? "租户隔离" : "Tenant Isolated"}</FsTag>
              </div>

              <FsSwitch
                checked={aiDataBoundary}
                onChange={setAiDataBoundary}
                label={isZh ? "严格遵循文档与群组原始权限" : "Respect Source Doc & Chat ACLs"}
                description={
                  isZh
                    ? "智能伙伴仅检索当前成员有权访问的知识库与话题消息"
                    : "Feishu AI retrieves only wikis and threads accessible to the current user"
                }
              />

              <div
                className="space-y-2 border-t pt-3.5 text-[12.5px]"
                style={{ borderColor: "var(--fs-border)" }}
              >
                <div className="font-medium" style={{ color: "var(--fs-ink)" }}>
                  {isZh ? "最近活跃登录会话" : "Recent Active Sessions"}
                </div>
                {[
                  {
                    device: "macOS · Feishu Desktop 7.28",
                    locZh: "上海 · 企业专线",
                    locEn: "Shanghai · Corp VPN",
                    statusZh: "当前设备",
                    statusEn: "Current",
                  },
                  {
                    device: "iOS 18 · Feishu Mobile",
                    locZh: "上海 · 5G",
                    locEn: "Shanghai · 5G",
                    statusZh: "2 小时前",
                    statusEn: "2h ago",
                  },
                ].map((sess) => (
                  <div
                    key={sess.device}
                    className="flex items-center justify-between gap-2 p-2.5"
                    style={{
                      borderRadius: "var(--fs-radius-sm)",
                      backgroundColor: "var(--fs-bg-surface)",
                      border: "1px solid var(--fs-border-subtle)",
                    }}
                  >
                    <div className="min-w-0">
                      <div className="truncate font-medium">{sess.device}</div>
                      <div className="text-[11.5px]" style={{ color: "var(--fs-ink-muted)" }}>
                        {isZh ? sess.locZh : sess.locEn}
                      </div>
                    </div>
                    <FsTag tone={sess.statusEn === "Current" ? "success" : "neutral"}>
                      {isZh ? sess.statusZh : sess.statusEn}
                    </FsTag>
                  </div>
                ))}
              </div>
            </FsCard>
          </div>
        )}
      </div>
    </div>
  );
}
