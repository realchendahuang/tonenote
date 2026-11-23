import {
  CheckCircle2,
  Eye,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import {
  CivicDeskMark,
  DjpBanner,
  DjpButton,
  DjpCard,
  DjpIcon,
  DjpSwitch,
  DjpTag,
  DjpTextField,
} from "../primitives";

export default function DigitalAgencyJpAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  // Civic ID Sign-In Form State
  const [authMethod, setAuthMethod] = React.useState<"civic-id" | "passkey">("civic-id");
  const [civicId, setCivicId] = React.useState("CDD-8841-2026");
  const [birthDate, setBirthDate] = React.useState("1991-06-15");
  const [memoDevice, setMemoDevice] = React.useState("");
  const [idError, setIdError] = React.useState<string | null>(null);
  const [dobError, setDobError] = React.useState<string | null>(null);
  const [signingIn, setSigningIn] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Accessibility & Notification Preferences
  const [prefs, setPrefs] = React.useState({
    generousLeading: true,
    highVisFocus: true,
    plainLanguage: true,
    screenReaderHints: true,
    smsAlerts: true,
    emailReceipts: false,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!/^CDD-\d{4}-\d{4}$/.test(civicId.trim())) {
      setIdError(
        isZh
          ? "市民数字编号格式不正确，请输入 CDD-0000-0000 格式。"
          : "Invalid Civic ID format. Use CDD-0000-0000."
      );
      valid = false;
    } else {
      setIdError(null);
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate.trim())) {
      setDobError(
        isZh
          ? "请按 YYYY-MM-DD 半角格式输入出生日期（例：1991-06-15）。"
          : "Enter your birth date in YYYY-MM-DD format (e.g. 1991-06-15)."
      );
      valid = false;
    } else {
      setDobError(null);
    }

    if (!valid) return;

    setSigningIn(true);
    window.setTimeout(() => {
      setSigningIn(false);
      setSignedIn(true);
    }, 380);
  };

  const prefRows: {
    key: keyof typeof prefs;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "generousLeading",
      title: { zh: "东亚宽松行高（1.7 倍正文）", en: "Generous 1.7 Body Line-Height" },
      desc: {
        zh: "为长条款与手续说明保留充裕行间距，降低视觉拥挤感",
        en: "Preserves breathable vertical spacing across legal notices and instructions",
      },
    },
    {
      key: "highVisFocus",
      title: { zh: "强可视黄黑双层焦点轮廓", en: "High-Visibility Double Focus Outline" },
      desc: {
        zh: "始终以 #1a1a1c 内框 + #ffd43d 外环标明当前键盘焦点",
        en: "Always wraps focused controls in inner black + outer yellow outlines",
      },
    },
    {
      key: "plainLanguage",
      title: { zh: "通俗易读政务语言", en: "Plain-Language Civic Copy" },
      desc: {
        zh: "将专业行政术语自动转换为简短直白的操作指引",
        en: "Replaces bureaucratic jargon with concise, direct guidance",
      },
    },
    {
      key: "screenReaderHints",
      title: { zh: "读屏软件增强步骤播报", en: "Verbose Screen-Reader Step Prompts" },
      desc: {
        zh: "进入表单与校验结果时自动通过 aria-live 朗读摘要",
        en: "Announces form summaries and validation fixes via aria-live regions",
      },
    },
    {
      key: "smsAlerts",
      title: { zh: "办件状态变更短信提醒", en: "SMS Filing Status Alerts" },
      desc: {
        zh: "进入待补正或已签发状态时实时发送短信通知",
        en: "Sends real-time SMS notifications when action is needed or issued",
      },
    },
    {
      key: "emailReceipts",
      title: { zh: "自动寄送电子受理回执副本", en: "Email Copy of Filing Receipts" },
      desc: {
        zh: "提交成功后将防伪受理号同步发送至登记邮箱",
        en: "Sends your verification receipt ID to your registered email",
      },
    },
  ];

  const auditLogs = [
    {
      id: "log-1",
      device: isZh ? "市民中心 Passkey（手机 NFC）" : "Civic Passkey (Mobile NFC)",
      location: isZh ? "中央市民区 · 本机" : "Central Ward · This Device",
      time: "2026-04-19 09:12",
      status: isZh ? "验证通过" : "Verified",
    },
    {
      id: "log-2",
      device: isZh ? "桌面浏览器（数字身份核验）" : "Desktop Browser (Civic ID)",
      location: isZh ? "港区政务网点" : "Harbor Civic Portal",
      time: "2026-04-16 14:35",
      status: isZh ? "验证通过" : "Verified",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--djp-bg-canvas)",
        color: "var(--djp-ink)",
        fontFamily: "var(--djp-font-sans)",
      }}
      className="djp-body min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* Left: Validated Civic ID Sign-In */}
        <section className="min-w-0 space-y-5 lg:col-span-5">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <CivicDeskMark className="h-7 w-7" />
              <DjpTag tone="info">{isZh ? "强身份认证" : "Strong Auth"}</DjpTag>
            </div>
            <h1
              style={{ lineHeight: "var(--djp-leading-heading)" }}
              className="text-2xl font-extrabold tracking-[-0.02em]"
            >
              {isZh ? "市民数字身份安全登录" : "CivicDesk Digital ID Sign-In"}
            </h1>
            <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
              {isZh
                ? "使用市民数字编号或设备通行密钥验证身份，所有传输均受端到端政务加密保护。"
                : "Verify your identity via Civic ID or Passkey. All resident sessions are end-to-end encrypted."}
            </p>
          </div>

          <DjpCard elevated className="space-y-5 p-5 sm:p-6">
            {/* Auth Method Switcher */}
            <div className="grid grid-cols-2 gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === "civic-id"}
                onClick={() => {
                  setAuthMethod("civic-id");
                  setSignedIn(false);
                }}
                style={{
                  backgroundColor:
                    authMethod === "civic-id" ? "var(--djp-blue)" : "var(--djp-bg-subtle)",
                  color: authMethod === "civic-id" ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                  borderColor: authMethod === "civic-id" ? "var(--djp-blue)" : "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="djp-focus flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 border-2 px-3 text-xs font-bold"
              >
                <DjpIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "市民编号验证" : "Civic ID"}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={authMethod === "passkey"}
                onClick={() => {
                  setAuthMethod("passkey");
                  setSignedIn(false);
                }}
                style={{
                  backgroundColor:
                    authMethod === "passkey" ? "var(--djp-blue)" : "var(--djp-bg-subtle)",
                  color: authMethod === "passkey" ? "var(--djp-ink-on-blue)" : "var(--djp-ink)",
                  borderColor: authMethod === "passkey" ? "var(--djp-blue)" : "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="djp-focus flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 border-2 px-3 text-xs font-bold"
              >
                <DjpIcon icon={Fingerprint} size="xs" />
                <span>{isZh ? "NFC / Passkey" : "NFC / Passkey"}</span>
              </button>
            </div>

            {signedIn ? (
              <div className="djp-step-reveal space-y-4">
                <DjpBanner
                  tone="success"
                  title={
                    isZh ? "身份核验成功，已进入安全会话" : "Identity Verified — Session Active"
                  }
                >
                  {isZh
                    ? `当前登录编号：${civicId}。您现在可随时办理电子证明与修改无障碍设置。`
                    : `Signed in as ${civicId}. You can now issue digital certificates and manage accessibility settings.`}
                </DjpBanner>
                <DjpButton
                  variant="secondary"
                  onClick={() => setSignedIn(false)}
                  className="w-full"
                >
                  {isZh ? "切换账户或重新验证" : "Switch Account / Re-verify"}
                </DjpButton>
              </div>
            ) : authMethod === "civic-id" ? (
              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                <DjpTextField
                  id="djp-auth-id"
                  label={isZh ? "市民数字编号" : "Civic Digital ID"}
                  required
                  requiredTag={isZh ? "必须" : "Required"}
                  hint={
                    isZh
                      ? "半角大写字母与数字（例：CDD-8841-2026）"
                      : "Uppercase letters and digits (e.g. CDD-8841-2026)"
                  }
                  value={civicId}
                  onChange={(e) => {
                    setCivicId(e.target.value.toUpperCase());
                    if (idError) setIdError(null);
                  }}
                  error={idError}
                />

                <DjpTextField
                  id="djp-auth-dob"
                  label={isZh ? "出生日期（公历）" : "Date of Birth"}
                  required
                  requiredTag={isZh ? "必须" : "Required"}
                  hint={
                    isZh
                      ? "按 YYYY-MM-DD 格式输入（例：1991-06-15）"
                      : "Format YYYY-MM-DD (e.g. 1991-06-15)"
                  }
                  value={birthDate}
                  onChange={(e) => {
                    setBirthDate(e.target.value);
                    if (dobError) setDobError(null);
                  }}
                  error={dobError}
                />

                <DjpTextField
                  id="djp-auth-device"
                  label={isZh ? "可信终端备注名" : "Trusted Device Label"}
                  optionalTag={isZh ? "任意" : "Optional"}
                  hint={
                    isZh
                      ? "方便在安全日志中识别本设备（例：家用笔记本）"
                      : "Helps identify this browser in your security log"
                  }
                  value={memoDevice}
                  onChange={(e) => setMemoDevice(e.target.value)}
                  placeholder={isZh ? "可留空" : "Optional"}
                />

                <DjpButton type="submit" variant="primary" loading={signingIn} className="w-full">
                  <DjpIcon icon={Lock} size="xs" />
                  <span>
                    {signingIn
                      ? isZh
                        ? "正在核验身份凭证…"
                        : "Verifying credentials…"
                      : isZh
                        ? "核验并安全登录"
                        : "Verify & Sign In"}
                  </span>
                </DjpButton>
              </form>
            ) : (
              <div className="space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--djp-bg-subtle)",
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="space-y-2 border p-4 text-center"
                >
                  <div
                    style={{
                      backgroundColor: "var(--djp-blue-soft)",
                      color: "var(--djp-blue)",
                    }}
                    className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full"
                  >
                    <DjpIcon icon={Smartphone} size="lg" />
                  </div>
                  <div className="text-sm font-extrabold">
                    {isZh
                      ? "请轻触手机生物识别或感应 IC 卡"
                      : "Use Device Biometrics or Tap IC Card"}
                  </div>
                  <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                    {isZh
                      ? "支持 FIDO2 / WebAuthn 硬件密钥与市民智能卡免密登录。"
                      : "Supports FIDO2 / WebAuthn Passkeys and contactless resident cards."}
                  </p>
                </div>
                <DjpButton
                  variant="primary"
                  loading={signingIn}
                  onClick={() => {
                    setSigningIn(true);
                    window.setTimeout(() => {
                      setSigningIn(false);
                      setSignedIn(true);
                    }, 350);
                  }}
                  className="w-full"
                >
                  <DjpIcon icon={Fingerprint} size="xs" />
                  <span>{isZh ? "发起 Passkey 快速验证" : "Authenticate with Passkey"}</span>
                </DjpButton>
              </div>
            )}
          </DjpCard>
        </section>

        {/* Right: Accessibility Preferences & Audit Log */}
        <section className="min-w-0 space-y-5 lg:col-span-7">
          <DjpCard className="space-y-5 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DjpIcon icon={Eye} size="md" className="text-[var(--djp-blue)]" />
                <h2 className="text-lg font-extrabold">
                  {isZh ? "无障碍与阅读舒适度偏好" : "Accessibility & Legibility Preferences"}
                </h2>
              </div>
              <DjpTag tone="success">WCAG 2.2 AA</DjpTag>
            </div>

            {/* Live Legibility & Focus Preview */}
            <div
              style={{
                backgroundColor: "var(--djp-bg-subtle)",
                borderColor: "var(--djp-border)",
                borderRadius: "var(--djp-radius-md)",
              }}
              className="space-y-2.5 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span>{isZh ? "实时排版与焦点框预览" : "Live Readability & Focus Preview"}</span>
                <span
                  style={{ fontFamily: "var(--djp-font-mono)", color: "var(--djp-blue)" }}
                  className="djp-tabular"
                >
                  line-height: {prefs.generousLeading ? "1.7" : "1.45"}
                </span>
              </div>
              <p
                style={{
                  color: "var(--djp-ink)",
                  lineHeight: prefs.generousLeading ? 1.7 : 1.45,
                }}
                className="text-sm"
              >
                {prefs.plainLanguage
                  ? isZh
                    ? "您提交的居民证明审核通过后，系统会立刻生成电子 PDF，无需再去窗口排队。"
                    : "Once your resident filing is approved, your official PDF becomes ready immediately—no counter visit required."
                  : isZh
                    ? "依据本市行政手续电子化实施细则第十二条，经台账核对无误后予以签发电子副本凭证。"
                    : "Pursuant to Municipal Administrative Digitalization Ordinance Article 12, electronic certificates are issued upon registry reconciliation."}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  style={{
                    backgroundColor: "var(--djp-blue)",
                    color: "var(--djp-ink-on-blue)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className={`djp-focus cursor-pointer px-3.5 py-2 text-xs font-bold ${
                    prefs.highVisFocus ? "djp-focus-demo" : ""
                  }`}
                >
                  {isZh ? "焦点框实景按钮" : "Focused Button Preview"}
                </button>
              </div>
            </div>

            {/* Preference Switches */}
            <div className="divide-y divide-[var(--djp-border-subtle)]">
              {prefRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold">{row.title[locale]}</div>
                    <div style={{ color: "var(--djp-ink-muted)" }} className="text-xs">
                      {row.desc[locale]}
                    </div>
                  </div>
                  <DjpSwitch
                    checked={prefs[row.key]}
                    onChange={() => togglePref(row.key)}
                    ariaLabel={row.title[locale]}
                  />
                </div>
              ))}
            </div>
          </DjpCard>

          {/* Security Login Audit Log */}
          <DjpCard subtle className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DjpIcon icon={ShieldCheck} size="sm" className="text-[var(--djp-success)]" />
                <h3 className="text-sm font-extrabold">
                  {isZh ? "近期身份核验审计记录" : "Recent Verification Audit Log"}
                </h3>
              </div>
              <DjpTag tone="neutral">{isZh ? "仅保留 90 天" : "90-day retention"}</DjpTag>
            </div>

            <div className="space-y-2">
              {auditLogs.map((log) => (
                <div
                  key={log.id}
                  style={{
                    backgroundColor: "var(--djp-bg-card)",
                    borderColor: "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="djp-tabular flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold">{log.device}</div>
                    <div style={{ color: "var(--djp-ink-muted)" }}>{log.location}</div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{ color: "var(--djp-ink-muted)", fontFamily: "var(--djp-font-mono)" }}
                    >
                      {log.time}
                    </span>
                    <span
                      style={{ color: "var(--djp-success-ink)" }}
                      className="inline-flex items-center gap-1 font-bold"
                    >
                      <DjpIcon icon={CheckCircle2} size="xs" />
                      <span>{log.status}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </DjpCard>
        </section>
      </div>
    </div>
  );
}
