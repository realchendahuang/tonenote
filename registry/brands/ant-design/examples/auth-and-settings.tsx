import * as React from "react";
import {
  BellRing,
  CheckCircle2,
  KeyRound,
  Lock,
  Palette,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  ANT_SEED_PRESETS,
  AntAlert,
  AntButton,
  AntIcon,
  AntInputField,
  AntPrismMark,
  AntTag,
  AntThemeScope,
  type AntDensity,
  type AntLocale,
  type AntSeedId,
  type AntValidateStatus,
} from "../primitives";

export default function AntDesignAuthAndSettingsDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";

  const [seed, setSeed] = React.useState<AntSeedId>("blue");
  const [density, setDensity] = React.useState<AntDensity>("default");

  // Enterprise Tabbed Sign-In state
  const [authTab, setAuthTab] = React.useState<"account" | "otp">("account");
  const [account, setAccount] = React.useState("ops.admin@enterprise-cloud.io");
  const [password, setPassword] = React.useState("Enterprise#2026");
  const [otpCode, setOtpCode] = React.useState("629418");
  const [rememberMe, setRememberMe] = React.useState(true);
  const [signedInMsg, setSignedInMsg] = React.useState<string | null>(null);
  const [authError, setAuthError] = React.useState<string | null>(null);

  // Security & Alert Policy Switches
  const [policies, setPolicies] = React.useState({
    ssoOnly: true,
    compactDefault: false,
    auditAlerts: true,
    ipAllowlist: false,
  });

  const activePreset = ANT_SEED_PRESETS.find((p) => p.id === seed) ?? ANT_SEED_PRESETS[0];

  const accountStatus: AntValidateStatus = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(account.trim())
    ? "success"
    : "error";
  const passwordStatus: AntValidateStatus =
    password.length === 0
      ? "error"
      : password.length < 8
        ? "warning"
        : "success";
  const otpStatus: AntValidateStatus = /^\d{6}$/.test(otpCode.trim()) ? "success" : "error";

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "account" && (accountStatus === "error" || passwordStatus === "error")) {
      setSignedInMsg(null);
      setAuthError(
        isZh
          ? "登录失败：请先修正工作邮箱格式或填写有效密码后再提交。"
          : "Sign-in blocked: fix the highlighted work email or password errors before submitting."
      );
      return;
    }
    if (authTab === "otp" && otpStatus === "error") {
      setSignedInMsg(null);
      setAuthError(
        isZh
          ? "验证失败：请输入 6 位纯数字手机动态安全码。"
          : "Verification failed: enter a valid 6-digit numeric security code."
      );
      return;
    }
    setAuthError(null);
    setSignedInMsg(
      isZh
        ? `已通过 ${authTab === "account" ? "企业账号密码" : "6 位动态令牌"} 登录中台工作区。`
        : `Signed in via ${authTab === "account" ? "enterprise credentials" : "6-digit OTP"}.`
    );
  };

  return (
    <AntThemeScope seed={seed} density={density}>
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {authError ? (
          <div className="ant-notice-enter">
            <AntAlert
              type="error"
              message={authError}
              onClose={() => setAuthError(null)}
            />
          </div>
        ) : null}

        {signedInMsg ? (
          <div className="ant-notice-enter">
            <AntAlert
              type="success"
              message={signedInMsg}
              onClose={() => setSignedInMsg(null)}
            />
          </div>
        ) : null}

        <div
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Column: Authentic Ant Design Pro Tabbed Login Card */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-5 lg:col-span-5"
          >
            <div className="space-y-1.5 text-center">
              <div className="inline-flex items-center justify-center gap-2 text-lg font-bold text-[var(--ant-text)]">
                <AntPrismMark className="h-7 w-7" />
                <span>{isZh ? "凌云企业门户" : "Prism Cloud"}</span>
              </div>
              <p className="text-xs text-[var(--ant-text-secondary)]">
                {isZh
                  ? "企业级统一身份登录与租户安全控制台"
                  : "Enterprise Identity Gateway & Tenant Console"}
              </p>
            </div>

            {/* AntD Underline Tabs */}
            <div
              role="tablist"
              className="grid grid-cols-2 border-b border-[var(--ant-border-secondary)]"
            >
              {(
                [
                  { id: "account", zh: "账号密码登录", en: "Credentials", icon: Lock },
                  { id: "otp", zh: "手机动态码", en: "Mobile OTP", icon: Smartphone },
                ] as const
              ).map((tab) => {
                const active = authTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setAuthTab(tab.id)}
                    className={`ant-btn-motion ant-focus inline-flex cursor-pointer items-center justify-center gap-1.5 border-b-2 pb-2.5 text-sm font-medium ${
                      active
                        ? "border-[var(--ant-primary)] text-[var(--ant-primary-text)]"
                        : "border-transparent text-[var(--ant-text-secondary)] hover:text-[var(--ant-text)]"
                    }`}
                  >
                    <AntIcon icon={tab.icon} size="xs" />
                    <span>{isZh ? tab.zh : tab.en}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
              {authTab === "account" ? (
                <>
                  <AntInputField
                    id="ant-auth-email"
                    type="email"
                    required
                    label={isZh ? "企业工作邮箱" : "Work email"}
                    value={account}
                    onChange={(e) => setAccount(e.target.value)}
                    status={accountStatus}
                    feedback={
                      accountStatus === "success"
                        ? isZh
                          ? "已匹配企业 SSO 域。"
                          : "Matched enterprise SSO tenant."
                        : isZh
                          ? "请输入格式正确的企业邮箱。"
                          : "Enter a valid work email address."
                    }
                  />

                  <AntInputField
                    id="ant-auth-password"
                    type="password"
                    required
                    label={isZh ? "登录密码" : "Password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    status={passwordStatus}
                    feedback={
                      passwordStatus === "warning"
                        ? isZh
                          ? "提示：建议不少于 8 位并包含大小写与符号。"
                          : "Warning: use 8+ characters for stronger entropy."
                        : passwordStatus === "error"
                          ? isZh
                            ? "请输入登录密码。"
                            : "Password is required."
                          : isZh
                            ? "密码强度符合安全基线。"
                            : "Password meets security baseline."
                    }
                  />
                </>
              ) : (
                <>
                  <AntInputField
                    id="ant-auth-phone"
                    label={isZh ? "已绑定手机号" : "Registered mobile"}
                    defaultValue="+86 138 •••• 9042"
                    readOnly
                  />
                  <AntInputField
                    id="ant-auth-otp"
                    required
                    inputMode="numeric"
                    maxLength={6}
                    label={isZh ? "6 位安全验证码" : "6-digit security code"}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    status={otpStatus}
                    feedback={
                      otpStatus === "success"
                        ? isZh
                          ? "验证码格式正确。"
                          : "Valid 6-digit token format."
                        : isZh
                          ? "请输入 6 位纯数字验证码。"
                          : "Enter a 6-digit numeric code."
                    }
                  />
                </>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[var(--ant-text-secondary)]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-[var(--ant-primary)]"
                  />
                  <span>{isZh ? "7 天内自动保持会话" : "Keep session active for 7 days"}</span>
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setSignedInMsg(
                      isZh
                        ? "已向管理员邮箱发送硬件密钥重置指引。"
                        : "Hardware passkey recovery link dispatched to your work email."
                    )
                  }
                  className="ant-focus cursor-pointer font-medium text-[var(--ant-primary-text)] hover:underline"
                >
                  {isZh ? "忘记密码？" : "Forgot password?"}
                </button>
              </div>

              <AntButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                icon={<AntIcon icon={KeyRound} size="sm" />}
              >
                {isZh ? "登录企业工作台" : "Sign In to Console"}
              </AntButton>
            </form>
          </section>

          {/* Right Column: Workspace Appearance & Enterprise Governance Settings */}
          <section
            style={{ padding: "var(--ant-card-pad)" }}
            className="ant-card min-w-0 space-y-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ant-border-secondary)] pb-3">
              <div className="min-w-0">
                <h2 className="inline-flex items-center gap-1.5 text-base font-semibold text-[var(--ant-text)]">
                  <AntIcon icon={Palette} size="sm" className="text-[var(--ant-primary-text)]" />
                  <span>
                    {isZh
                      ? "工作区外观与企业安全治理"
                      : "Workspace Appearance & Security Governance"}
                  </span>
                </h2>
                <p className="mt-0.5 text-xs text-[var(--ant-text-secondary)]">
                  {isZh
                    ? "为租户控制台统一下发品牌强调色、列表行高偏好与安全审计规则。"
                    : "Configure tenant brand accents, list density defaults, and access governance rules."}
                </p>
              </div>
              <AntTag tone="success" icon={<AntIcon icon={ShieldCheck} size="xs" />}>
                SOC 2 Type II
              </AntTag>
            </div>

            {/* Visual Accent Swatch Picker Cards */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--ant-text)]">
                {isZh ? "租户品牌强调色" : "Tenant Brand Accent"}
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ANT_SEED_PRESETS.map((preset) => {
                  const active = preset.id === seed;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSeed(preset.id)}
                      className={`ant-btn-motion ant-focus min-w-0 cursor-pointer rounded-[8px] border p-2.5 text-left ${
                        active
                          ? "border-[var(--ant-primary)] bg-[var(--ant-primary-bg)]"
                          : "border-[var(--ant-border-secondary)] bg-[var(--ant-bg-spotlight)] hover:border-[var(--ant-border)]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          style={{ backgroundColor: preset.hex }}
                          className="h-4 w-4 rounded-full ring-1 ring-black/15"
                        />
                        {active ? (
                          <AntIcon
                            icon={CheckCircle2}
                            size="xs"
                            className="text-[var(--ant-primary-text)]"
                          />
                        ) : null}
                      </div>
                      <div className="mt-2 truncate text-xs font-semibold text-[var(--ant-text)]">
                        {isZh ? preset.zhName : preset.enName}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Security & Density Toggle Rows */}
            <div className="divide-y divide-[var(--ant-border-secondary)] rounded-[8px] border border-[var(--ant-border-secondary)]">
              {(
                [
                  {
                    key: "ssoOnly",
                    zhTitle: "强制 SAML 2.0 / OIDC 单点登录",
                    enTitle: "Enforce SAML 2.0 / OIDC SSO",
                    zhDesc: "禁用非联邦本地弱口令，所有操作员通过企业 IdP 鉴权。",
                    enDesc: "Disable legacy passwords and authenticate all operators via IdP.",
                  },
                  {
                    key: "compactDefault",
                    zhTitle: "默认启用紧凑高密度视图",
                    enTitle: "Enable Compact view by default",
                    zhDesc: "开启后以更紧凑的表单与行高展示工作台，同屏呈现更多业务记录。",
                    enDesc: "Uses tighter table and control spacing so dense operational views fit more records.",
                  },
                  {
                    key: "auditAlerts",
                    zhTitle: "高危配置变更实时告警推送",
                    enTitle: "Real-time critical audit alerts",
                    zhDesc: "租户外观、配额阈值或权限矩阵变更时自动推送安全通知。",
                    enDesc: "Send alerts whenever branding policy, quota caps, or RBAC permissions change.",
                  },
                  {
                    key: "ipAllowlist",
                    zhTitle: "生产控制台出口 IP 白名单",
                    enTitle: "Production console IP allowlist",
                    zhDesc: "仅允许企业零信任网关 CIDR 段修改生产服务配置。",
                    enDesc: "Restrict production service edits to approved corporate CIDR blocks.",
                  },
                ] as const
              ).map((item) => {
                const checked = policies[item.key];
                return (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-4 px-3.5 py-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-[var(--ant-text)]">
                        {isZh ? item.zhTitle : item.enTitle}
                      </div>
                      <p className="mt-0.5 text-xs text-[var(--ant-text-secondary)]">
                        {isZh ? item.zhDesc : item.enDesc}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={isZh ? item.zhTitle : item.enTitle}
                      onClick={() => {
                        const nextVal = !checked;
                        setPolicies((prev) => ({ ...prev, [item.key]: nextVal }));
                        if (item.key === "compactDefault") {
                          setDensity(nextVal ? "compact" : "default");
                        }
                      }}
                      className={`ant-btn-motion ant-focus relative inline-flex h-[22px] w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 ${
                        checked ? "bg-[var(--ant-primary)]" : "bg-[var(--ant-border)]"
                      }`}
                    >
                      <span
                        className={`inline-block h-[18px] w-[18px] rounded-full bg-[var(--ant-switch-thumb)] shadow-sm transition-transform duration-200 ${
                          checked ? "translate-x-[22px]" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--ant-text-secondary)]">
                <AntIcon icon={BellRing} size="xs" className="text-[var(--ant-primary-text)]" />
                <span>
                  {isZh
                    ? `当前生效配置：${activePreset.zhName} · ${density === "compact" ? "紧凑视图" : "标准视图"}`
                    : `Active workspace: ${activePreset.enName} · ${density === "compact" ? "Compact" : "Default"}`}
                </span>
              </span>
              <AntButton
                variant="primary"
                onClick={() =>
                  setSignedInMsg(
                    isZh
                      ? `已保存租户默认配置：${activePreset.zhName} + ${density === "compact" ? "紧凑视图" : "标准视图"}。`
                      : `Saved tenant defaults: ${activePreset.enName} + ${density} view.`
                  )
                }
              >
                {isZh ? "应用租户设置" : "Apply Settings"}
              </AntButton>
            </div>
          </section>
        </div>
      </div>
    </AntThemeScope>
  );
}
