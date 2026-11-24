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
  DjpBreadcrumb,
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

  // Digital Citizen ID Sign-In Form State
  const [authMethod, setAuthMethod] = React.useState<"civic-id" | "passkey">("civic-id");
  const [civicId, setCivicId] = React.useState("MIR-8841-2026");
  const [birthDate, setBirthDate] = React.useState("1991-06-15");
  const [memoDevice, setMemoDevice] = React.useState("");
  const [idError, setIdError] = React.useState<string | null>(null);
  const [dobError, setDobError] = React.useState<string | null>(null);
  const [signingIn, setSigningIn] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Reading Comfort & Municipal Notification Preferences
  const [prefs, setPrefs] = React.useState({
    spaciousReading: true,
    enhancedOutline: true,
    plainLanguage: true,
    voiceGuide: true,
    smsAlerts: true,
    emailReceipts: false,
  });

  const togglePref = (key: keyof typeof prefs) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!/^MIR-\d{4}-\d{4}$/.test(civicId.trim())) {
      setIdError(
        isZh
          ? "市民数字编号格式不正确，请输入 MIR-0000-0000 格式。"
          : "Invalid Citizen ID format. Use MIR-0000-0000."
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
      key: "spaciousReading",
      title: { zh: "宽松正文行距（やさしい行間）", en: "Spacious Reading Layout" },
      desc: {
        zh: "为公告条款、防灾指引与办件说明保留充裕行间距，减少长文视觉疲劳",
        en: "Adds generous vertical breathing room across civic notices and step instructions",
      },
    },
    {
      key: "enhancedOutline",
      title: { zh: "键盘导航高可视轮廓", en: "Enhanced Keyboard Highlight" },
      desc: {
        zh: "使用键盘切换按钮或输入框时以醒目明黄边框标示当前操作位置",
        en: "Surrounds active controls with a high-visibility highlight ring during keyboard navigation",
      },
    },
    {
      key: "plainLanguage",
      title: { zh: "通俗易懂市政文案（やさしい日本語）", en: "Plain-Language Civic Copy" },
      desc: {
        zh: "将行政条文用语转换为简短直白的日常操作指引",
        en: "Rewrites formal ordinance clauses into concise everyday instructions",
      },
    },
    {
      key: "voiceGuide",
      title: { zh: "语音朗读与步骤播报辅助", en: "Spoken Form & Step Guidance" },
      desc: {
        zh: "进入申办表单或遇到漏填提示时同步提供清晰的语音朗读摘要",
        en: "Provides clear spoken step summaries and error prompts for assistive readers",
      },
    },
    {
      key: "smsAlerts",
      title: { zh: "办件进度与防灾速报短信提醒", en: "Filing Status & Disaster SMS Alerts" },
      desc: {
        zh: "审核进入待补正、已签发或发布区级防灾预警时实时发送短信",
        en: "Sends immediate SMS notices for filing updates and municipal disaster bulletins",
      },
    },
    {
      key: "emailReceipts",
      title: { zh: "自动寄送电子受理回执副本", en: "Email Copy of Filing Receipts" },
      desc: {
        zh: "提交成功后将防伪受理号与 PDF 领取指引同步发送至登记邮箱",
        en: "Emails your verification receipt ID and download guide after submission",
      },
    },
  ];

  const auditLogs = [
    {
      id: "log-1",
      device: isZh ? "智能手机 NFC（数字市民卡认证）" : "Smartphone NFC (Digital Citizen Card)",
      location: isZh ? "未来市中央区 · 本机" : "Central Ward · This Device",
      time: "2026-04-19 09:12",
      status: isZh ? "认证通过" : "Verified",
    },
    {
      id: "log-2",
      device: isZh ? "桌面浏览器（通行密钥登录）" : "Desktop Browser (Passkey Sign-In)",
      location: isZh ? "港区政务网点" : "Minato Ward Portal",
      time: "2026-04-16 14:35",
      status: isZh ? "认证通过" : "Verified",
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
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Compact Municipal Top Bar & Breadcrumb */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--djp-border)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <CivicDeskMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="text-sm font-extrabold">
                {isZh ? "未来市デジタル窓口" : "Mirai Municipal Digital Desk"}
              </div>
              <DjpBreadcrumb
                ariaLabel={isZh ? "当前位置" : "Breadcrumb"}
                items={[
                  { label: isZh ? "首页" : "Home" },
                  { label: isZh ? "我的门户" : "My Portal" },
                  { label: isZh ? "身份认证与阅读设置" : "Sign-In & Reading Preferences" },
                ]}
              />
            </div>
          </div>
          <DjpTag tone="info">{isZh ? "个人电子账户" : "Citizen Account"}</DjpTag>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left: Validated Digital Citizen Sign-In */}
          <section className="min-w-0 space-y-5 lg:col-span-5">
            <div className="space-y-1.5">
              <h1
                style={{ lineHeight: "var(--djp-leading-heading)" }}
                className="text-2xl font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "市民数字身份安全登录" : "Mirai Citizen ID Sign-In"}
              </h1>
              <p style={{ color: "var(--djp-ink-secondary)" }} className="text-sm">
                {isZh
                  ? "使用未来市市民数字编号，或通过智能手机 NFC 感应数字市民卡完成强身份认证。"
                  : "Verify your identity with your Mirai Citizen ID, smartphone NFC card tap, or a registered device Passkey."}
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
                    borderColor:
                      authMethod === "civic-id" ? "var(--djp-blue)" : "var(--djp-border)",
                    borderRadius: "var(--djp-radius-md)",
                  }}
                  className="djp-focus flex min-h-[42px] cursor-pointer items-center justify-center gap-1.5 border-2 px-3 text-xs font-bold"
                >
                  <DjpIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "市民编号验证" : "Citizen ID"}</span>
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
                      ? `当前登录编号：${civicId}。您现在可随时申领住民票电子证明或更新家庭防灾联络设置。`
                      : `Signed in as ${civicId}. You can now issue digital resident certificates and manage household alert preferences.`}
                  </DjpBanner>
                  <DjpButton
                    variant="secondary"
                    onClick={() => setSignedIn(false)}
                    className="w-full"
                  >
                    {isZh ? "切换账户或重新认证" : "Switch Account / Re-verify"}
                  </DjpButton>
                </div>
              ) : authMethod === "civic-id" ? (
                <form onSubmit={handleSignIn} noValidate className="space-y-4">
                  <DjpTextField
                    id="djp-auth-id"
                    label={isZh ? "未来市市民数字编号" : "Mirai Citizen Digital ID"}
                    required
                    requiredTag={isZh ? "必须" : "Required"}
                    hint={
                      isZh
                        ? "半角大写字母与数字（例：MIR-8841-2026）"
                        : "Uppercase letters and digits (e.g. MIR-8841-2026)"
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
                    label={isZh ? "常用设备备注名" : "Trusted Device Label"}
                    optionalTag={isZh ? "任意" : "Optional"}
                    hint={
                      isZh
                        ? "便于在登录历史中识别本设备（例：家用笔记本）"
                        : "Helps identify this browser in your access history"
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
                        ? "请轻触手机指纹或贴近数字市民卡"
                        : "Use Device Biometrics or Tap Citizen Card"}
                    </div>
                    <p style={{ color: "var(--djp-ink-secondary)" }} className="text-xs">
                      {isZh
                        ? "支持手机 NFC 读取数字市民卡电子证书及已绑定的 FIDO2 通行密钥。"
                        : "Supports smartphone NFC reading for Digital Citizen Cards and registered Passkeys."}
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
                    <span>
                      {isZh ? "发起 NFC / Passkey 验证" : "Authenticate with NFC / Passkey"}
                    </span>
                  </DjpButton>
                </div>
              )}
            </DjpCard>
          </section>

          {/* Right: Citizen Reading & Notification Preferences + Access History */}
          <section className="min-w-0 space-y-5 lg:col-span-7">
            <DjpCard className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DjpIcon icon={Eye} size="md" className="text-[var(--djp-blue)]" />
                  <h2 className="text-lg font-extrabold">
                    {isZh ? "阅读舒适度与通知偏好" : "Reading Comfort & Notification Preferences"}
                  </h2>
                </div>
                <DjpTag tone="info">{isZh ? "自动同步至全站" : "Synced Across Portal"}</DjpTag>
              </div>

              {/* Live Civic Copy Preview */}
              <div
                style={{
                  backgroundColor: "var(--djp-bg-subtle)",
                  borderColor: "var(--djp-border)",
                  borderRadius: "var(--djp-radius-md)",
                }}
                className="space-y-2.5 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>{isZh ? "通知文案实时效果" : "Live Notice Reading Preview"}</span>
                  <span style={{ color: "var(--djp-blue)" }}>
                    {prefs.spaciousReading
                      ? isZh
                        ? "宽松行距 · 已开启"
                        : "Spacious spacing · ON"
                      : isZh
                        ? "紧凑行距"
                        : "Compact spacing"}
                  </span>
                </div>
                <p
                  style={{
                    color: "var(--djp-ink)",
                    lineHeight: prefs.spaciousReading ? 1.7 : 1.45,
                  }}
                  className="text-sm"
                >
                  {prefs.plainLanguage
                    ? isZh
                      ? "您申请的住民票副本审核通过后，系统会立刻生成带电子印章的 PDF 文件，无需再去区役所窗口排队领取。"
                      : "Once your resident certificate is approved, your sealed PDF becomes ready to download right away—no ward counter trip required."
                    : isZh
                      ? "依据未来市行政手续电子化实施条例第十二条，经住民基本台账核对无误后予以签发电子副本凭证。"
                      : "Pursuant to Mirai Municipal Administrative Digitalization Ordinance Article 12, electronic certificates are issued upon registry reconciliation."}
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
                      prefs.enhancedOutline ? "djp-focus-demo" : ""
                    }`}
                  >
                    {isZh ? "示例操作按钮" : "Sample Action Button"}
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

            {/* Recent Municipal Portal Access Log */}
            <DjpCard subtle className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DjpIcon icon={ShieldCheck} size="sm" className="text-[var(--djp-success)]" />
                  <h3 className="text-sm font-extrabold">
                    {isZh ? "近期身份认证与登录记录" : "Recent Sign-In & Verification History"}
                  </h3>
                </div>
                <DjpTag tone="neutral">{isZh ? "保留 90 天" : "90-day log"}</DjpTag>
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
                        style={{
                          color: "var(--djp-ink-muted)",
                          fontFamily: "var(--djp-font-mono)",
                        }}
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
    </div>
  );
}
