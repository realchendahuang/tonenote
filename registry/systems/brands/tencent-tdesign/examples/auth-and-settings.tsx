import { QrCode, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  TdsBanner,
  TdsButton,
  TdsCard,
  TdsHeadMenu,
  TdsInput,
  TdsSwitch,
  TdsTag,
} from "../primitives";

export default function TdsAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authMode, setAuthMode] = React.useState<"corp" | "passkey">("corp");
  const [corpId, setCorpId] = React.useState("HG-88420");
  const [passcode, setPasscode] = React.useState("");
  const [errorText, setErrorText] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);

  const [rhythmMode, setRhythmMode] = React.useState<"relaxed" | "compact">("relaxed");
  const [darkSync, setDarkSync] = React.useState(true);
  const [auditStrict, setAuditStrict] = React.useState(true);
  const [policySaved, setPolicySaved] = React.useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "corp") {
      if (!corpId.trim().startsWith("HG-")) {
        setErrorText(isZh ? "企业工号必须以 HG- 开头。" : "Corporate ID must begin with HG-.");
        setVerified(false);
        return;
      }
      if (passcode.trim().length < 6) {
        setErrorText(
          isZh ? "动态令牌或口令不少于 6 位。" : "Passcode or OTP must be at least 6 characters."
        );
        setVerified(false);
        return;
      }
    }
    setErrorText(null);
    setVerified(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <TdsHeadMenu
        locale={locale}
        active="settings"
        rightSlot={<TdsTag tone="brand">OAuth 2.1</TdsTag>}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Authentication Panel */}
          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tds-stroke)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <ShieldCheck size={16} style={{ color: "var(--tds-brand-ink)" }} />
                <span>{isZh ? "跨端企业身份校验" : "Enterprise Sign-In"}</span>
              </h1>
              <div className="flex gap-1.5 text-xs">
                {(
                  [
                    { id: "corp", zh: "工号口令", en: "Corp ID" },
                    { id: "passkey", zh: "小程序扫码", en: "Mini Passkey" },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(m.id);
                      setErrorText(null);
                      setVerified(false);
                    }}
                    style={{
                      backgroundColor:
                        authMode === m.id ? "var(--tds-brand-soft)" : "var(--tds-bg-component)",
                      color:
                        authMode === m.id
                          ? "var(--tds-brand-ink-soft)"
                          : "var(--tds-ink-secondary)",
                      borderRadius: "var(--tds-radius-sm)",
                    }}
                    className="tds-ctrl tds-focus cursor-pointer px-2.5 py-1 font-medium"
                  >
                    {isZh ? m.zh : m.en}
                  </button>
                ))}
              </div>
            </div>

            {errorText ? (
              <TdsBanner
                tone="error"
                title={isZh ? "认证校验失败" : "Authentication Error"}
                message={errorText}
              />
            ) : null}

            {verified ? (
              <TdsBanner
                tone="success"
                title={isZh ? "企业会话已签发" : "Session Verified"}
                message={
                  isZh
                    ? `已为 ${corpId} 同步 Web 与小程序双端审批权限。`
                    : `Synced Web and Mini-Program approval scopes for ${corpId}.`
                }
              />
            ) : null}

            {authMode === "corp" ? (
              <form onSubmit={handleAuth} className="space-y-4" noValidate>
                <TdsInput
                  id="tds-auth-id"
                  label={isZh ? "企业工号" : "Corporate ID"}
                  hint={isZh ? "以 HG- 开头的 5 位编号" : "5-digit ID prefixed with HG-"}
                  value={corpId}
                  onChange={setCorpId}
                  error={errorText && !corpId.startsWith("HG-") ? errorText : undefined}
                />
                <TdsInput
                  id="tds-auth-pass"
                  label={isZh ? "动态令牌 / 口令" : "Passcode / OTP"}
                  value={passcode}
                  onChange={setPasscode}
                  type="password"
                  placeholder="••••••"
                  error={errorText && passcode.trim().length < 6 ? errorText : undefined}
                />
                <div className="flex flex-wrap gap-2">
                  <TdsButton variant="base" type="submit">
                    {isZh ? "验证并登录" : "Sign In"}
                  </TdsButton>
                  <TdsButton
                    variant="outline"
                    onClick={() => {
                      setCorpId("BAD-001");
                      setPasscode("12");
                      setErrorText(
                        isZh
                          ? "企业工号必须以 HG- 开头且口令不少于 6 位。"
                          : "Corporate ID must start with HG- and passcode needs 6+ chars."
                      );
                      setVerified(false);
                    }}
                  >
                    {isZh ? "测试非法输入" : "Test Validation"}
                  </TdsButton>
                </div>
              </form>
            ) : (
              <div className="space-y-4 py-2 text-center">
                <div
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderColor: "var(--tds-stroke)",
                    borderRadius: "var(--tds-radius-lg)",
                  }}
                  className="mx-auto flex h-32 w-32 flex-col items-center justify-center border"
                >
                  <QrCode size={48} style={{ color: "var(--tds-brand-ink)" }} />
                  <span
                    style={{ fontFamily: "var(--tds-font-mono)" }}
                    className="mt-1.5 text-[10px] text-[var(--tds-ink-muted)]"
                  >
                    MP-PASSKEY
                  </span>
                </div>
                <p className="text-xs text-[var(--tds-ink-secondary)]">
                  {isZh
                    ? "打开港湾云枢小程序扫描上方一次性通行码即可免密登录。"
                    : "Scan with HarborGrid Mini-Program to approve passwordless sign-in."}
                </p>
                <TdsButton variant="base" onClick={() => setVerified(true)}>
                  {isZh ? "模拟小程序端确认授权" : "Simulate Mini-Program Approval"}
                </TdsButton>
              </div>
            )}
          </TdsCard>

          {/* Terminal Rollout & Sync Policies */}
          <TdsCard className="space-y-4 p-6 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--tds-stroke)] pb-3">
              <div className="flex items-center gap-1.5">
                <Sliders size={16} style={{ color: "var(--tds-brand-ink)" }} />
                <h2 className="text-base font-semibold">
                  {isZh ? "多端发版与协同策略" : "Release & Sync Policies"}
                </h2>
              </div>
              {policySaved ? <TdsTag tone="success">{isZh ? "已保存" : "Saved"}</TdsTag> : null}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--tds-ink-muted)]">
                {isZh ? "工作台视图密度" : "Console Density Preset"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "relaxed", zh: "标准透气视图", en: "Standard View" },
                    { id: "compact", zh: "紧凑运维视图", en: "Compact Ops" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRhythmMode(opt.id)}
                    style={{
                      backgroundColor:
                        rhythmMode === opt.id ? "var(--tds-brand-soft)" : "var(--tds-bg-secondary)",
                      borderColor: rhythmMode === opt.id ? "var(--tds-brand)" : "var(--tds-stroke)",
                      color: rhythmMode === opt.id ? "var(--tds-brand-ink-soft)" : "var(--tds-ink)",
                      borderRadius: "var(--tds-radius-sm)",
                    }}
                    className="tds-ctrl tds-focus cursor-pointer border py-2 text-xs font-semibold"
                  >
                    {isZh ? opt.zh : opt.en}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[var(--tds-stroke)] border-t border-[var(--tds-stroke)] pt-2">
              <TdsSwitch
                checked={darkSync}
                onChange={setDarkSync}
                label={
                  isZh ? "外观偏好自动同步至小程序端" : "Sync theme preference to Mini-Program"
                }
                description={
                  isZh
                    ? "在桌面端与移动端间保持一致的日夜模式与消息通知。"
                    : "Keeps light/dark appearance and alert rules aligned across devices."
                }
              />
              <TdsSwitch
                checked={auditStrict}
                onChange={setAuditStrict}
                label={isZh ? "灰度放量强审计留痕" : "Strict audit trail on canary promotions"}
                description={
                  isZh
                    ? "记录每次从 20% 推进至 100% 的审批人与时间戳。"
                    : "Logs approver ID and timestamp on every rollout promotion."
                }
              />
            </div>

            <div className="flex justify-end border-t border-[var(--tds-stroke)] pt-3">
              <TdsButton
                variant="base"
                size="sm"
                onClick={() => {
                  setPolicySaved(true);
                  window.setTimeout(() => setPolicySaved(false), 1800);
                }}
              >
                {isZh ? "保存多端策略" : "Save Policy"}
              </TdsButton>
            </div>
          </TdsCard>
        </div>
      </main>
    </div>
  );
}
