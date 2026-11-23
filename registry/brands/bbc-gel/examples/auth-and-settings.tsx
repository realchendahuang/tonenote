import { Accessibility, Bell, CheckCircle2, Globe, Lock } from "lucide-react";
import * as React from "react";
import {
  GelButton,
  GelCard,
  GelErrorSummary,
  GelSwitch,
  GelTextField,
  MeridianMark,
} from "../primitives";

export default function GelAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("reader@meridian-demo.org");
  const [passcode, setPasscode] = React.useState("");
  const [errors, setErrors] = React.useState<{ email?: string; passcode?: string }>({});
  const [signedIn, setSignedIn] = React.useState(false);

  const [textScale, setTextScale] = React.useState<"standard" | "large">("standard");
  const [captionsDefault, setCaptionsDefault] = React.useState(true);
  const [breakingPush, setBreakingPush] = React.useState(true);
  const [region, setRegion] = React.useState<"world" | "europe" | "apac">("world");

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; passcode?: string } = {};
    if (!email.includes("@")) {
      nextErrors.email = isZh
        ? "请输入有效的电子邮箱地址（包含 @）。"
        : "Enter a valid email address containing @.";
    }
    if (passcode.trim().length < 6) {
      nextErrors.passcode = isZh
        ? "访问口令至少需要 6 位字符。"
        : "Passcode must be at least 6 characters long.";
    }
    setErrors(nextErrors);
    setSignedIn(Object.keys(nextErrors).length === 0);
  };

  const errorList = Object.values(errors).filter(Boolean) as string[];

  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-canvas)",
        color: "var(--gel-ink)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <span
              style={{ color: "var(--gel-ink-on-masthead)" }}
              className="text-sm font-extrabold"
            >
              {isZh ? "子午公共广播 · 听众账号与无障碍设置" : "Meridian Account & Accessibility"}
            </span>
          </div>
          <span
            style={{ color: "var(--gel-ink-on-masthead-muted)" }}
            className="text-xs font-semibold"
          >
            WCAG 2.1 AA+
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Broadcaster Account Sign-In with GEL Error Summary */}
          <GelCard accent="news" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center gap-2 border-b border-[var(--gel-border)] pb-3">
              <Lock size={16} style={{ color: "var(--gel-crimson-ink)" }} />
              <h1 className="text-lg font-extrabold">
                {isZh ? "登录子午听众账号" : "Sign in to Meridian Account"}
              </h1>
            </div>

            <GelErrorSummary
              title={isZh ? "提交前请修正以下问题" : "There is a problem with your details"}
              items={errorList}
            />

            {signedIn ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--gel-success-soft)",
                  borderColor: "var(--gel-success)",
                }}
                className="flex items-center gap-2 border-l-4 border p-3.5 text-xs font-bold text-[var(--gel-success-ink)]"
              >
                <CheckCircle2 size={16} className="shrink-0" />
                <span>
                  {isZh
                    ? `验证通过：已同步 ${email} 的订阅与字幕偏好。`
                    : `Signed in: synced subscriptions and caption preferences for ${email}.`}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSignIn} className="space-y-4" noValidate>
              <GelTextField
                id="gel-auth-email"
                label={isZh ? "电子邮箱" : "Email address"}
                hint={
                  isZh ? "用于跨设备同步收藏与突发早报" : "Syncs saved stories and daily briefings"
                }
                value={email}
                onChange={setEmail}
                error={errors.email}
                type="email"
              />
              <GelTextField
                id="gel-auth-pass"
                label={isZh ? "账号口令" : "Account passcode"}
                hint={
                  isZh
                    ? "演示校验：输入 6 位以上任意字符即可通过"
                    : "Demo validation: enter 6+ characters"
                }
                value={passcode}
                onChange={setPasscode}
                error={errors.passcode}
                type="password"
                placeholder="••••••"
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <GelButton variant="crimson" type="submit">
                  {isZh ? "立即登录" : "Sign in"}
                </GelButton>
                <GelButton
                  variant="outline"
                  onClick={() => {
                    setEmail("invalid-email");
                    setPasscode("123");
                    setErrors({
                      email: isZh
                        ? "请输入有效的电子邮箱地址（包含 @）。"
                        : "Enter a valid email address containing @.",
                      passcode: isZh
                        ? "访问口令至少需要 6 位字符。"
                        : "Passcode must be at least 6 characters long.",
                    });
                    setSignedIn(false);
                  }}
                >
                  {isZh ? "测试错误汇总" : "Preview error summary"}
                </GelButton>
              </div>
            </form>
          </GelCard>

          {/* Right: Accessibility & Regional Broadcast Preferences */}
          <GelCard accent="science" className="space-y-5 p-5 lg:col-span-6">
            <div className="flex items-center gap-2 border-b border-[var(--gel-border)] pb-3">
              <Accessibility size={16} style={{ color: "var(--gel-science-ink)" }} />
              <h2 className="text-lg font-extrabold">
                {isZh ? "无障碍阅读与频道偏好" : "Accessibility & Edition Preferences"}
              </h2>
            </div>

            {/* Live Text Scale Preview */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold text-[var(--gel-ink-muted)] uppercase">
                {isZh ? "正文字号标尺" : "Reading Text Scale"}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "standard", zh: "标准 Long Primer (15px)", en: "Standard (15px)" },
                    { id: "large", zh: "大字 Great Primer (19px)", en: "Large (19px)" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTextScale(opt.id)}
                    style={{
                      backgroundColor:
                        textScale === opt.id ? "var(--gel-ink)" : "var(--gel-bg-subtle)",
                      color: textScale === opt.id ? "var(--gel-bg)" : "var(--gel-ink)",
                      borderRadius: "var(--gel-radius-xs)",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer px-3 py-2 text-xs font-bold"
                  >
                    {isZh ? opt.zh : opt.en}
                  </button>
                ))}
              </div>
              <div
                style={{
                  backgroundColor: "var(--gel-bg-subtle)",
                  fontSize: textScale === "large" ? "19px" : "15px",
                }}
                className="gel-ctrl p-3 leading-relaxed text-[var(--gel-ink)]"
              >
                {isZh
                  ? "示例正文：公共广播排印优先保障清晰扫读与舒适行距，确保高对比无疲劳阅读。"
                  : "Sample copy: Public broadcast typography prioritizes clear scanning and generous leading."}
              </div>
            </div>

            {/* Regional Edition */}
            <div className="space-y-2 border-t border-[var(--gel-border)] pt-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--gel-ink-muted)] uppercase">
                <Globe size={13} />
                <span>{isZh ? "地区新闻版本" : "Regional News Edition"}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "world", zh: "国际版", en: "World" },
                    { id: "europe", zh: "欧洲版", en: "Europe" },
                    { id: "apac", zh: "亚太版", en: "Asia-Pacific" },
                  ] as const
                ).map((ed) => (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => setRegion(ed.id)}
                    style={{
                      backgroundColor:
                        region === ed.id ? "var(--gel-crimson-soft)" : "var(--gel-bg-surface)",
                      borderColor:
                        region === ed.id ? "var(--gel-crimson)" : "var(--gel-border-strong)",
                      color: region === ed.id ? "var(--gel-crimson-ink-soft)" : "var(--gel-ink)",
                      borderRadius: "var(--gel-radius-xs)",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer border px-3 py-1.5 text-xs font-bold"
                  >
                    {isZh ? ed.zh : ed.en}
                  </button>
                ))}
              </div>
            </div>

            {/* Switches */}
            <div className="divide-y divide-[var(--gel-border)] border-t border-[var(--gel-border)] pt-2">
              <GelSwitch
                checked={captionsDefault}
                onChange={setCaptionsDefault}
                label={isZh ? "所有音视频默认启用字幕 (CC)" : "Always show Closed Captions (CC)"}
                description={
                  isZh
                    ? "自动加载高对比字幕与逐字稿。"
                    : "Automatically render high-contrast captions and transcripts."
                }
              />
              <GelSwitch
                checked={breakingPush}
                onChange={setBreakingPush}
                label={isZh ? "重大突发公共警报通知" : "Major Breaking News Alerts"}
                description={
                  isZh
                    ? "仅针对一级公共安全与头条突发推送。"
                    : "Reserved strictly for Tier-1 civic alerts and live specials."
                }
              />
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-[var(--gel-ink-muted)]">
              <Bell size={13} style={{ color: "var(--gel-crimson-ink)" }} />
              <span>
                {isZh
                  ? `当前生效：${region.toUpperCase()} 版本 · ${captionsDefault ? "字幕常开" : "按需开启"}`
                  : `Active: ${region.toUpperCase()} edition · ${captionsDefault ? "CC always on" : "CC manual"}`}
              </span>
            </div>
          </GelCard>
        </div>
      </main>
    </div>
  );
}
