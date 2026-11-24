import {
  CheckCircle2,
  Mic,
  QrCode,
  ShieldCheck,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  DbBadge,
  DbButton,
  DbCard,
  DbIcon,
  DbSwitch,
  DbTextField,
  DbVoiceWaveform,
  DoubaoOrbMark,
} from "../primitives";

interface VoiceTimbre {
  id: string;
  name: { zh: string; en: string };
  style: { zh: string; en: string };
  sample: { zh: string; en: string };
}

const VOICE_TIMBRES: VoiceTimbre[] = [
  {
    id: "gentle",
    name: { zh: "柔美邻家女声", en: "Warm Everyday Female" },
    style: { zh: "自然松弛 · 日常陪聊首选", en: "Relaxed & friendly daily chat" },
    sample: { zh: "今天辛苦啦，要不要先听我帮你把会议重点念一遍？", en: "Long day — want a quick spoken recap of your meeting?" },
  },
  {
    id: "sunny",
    name: { zh: "阳光青年男声", en: "Clear Upbeat Male" },
    style: { zh: "明快有节奏 · 通勤播报", en: "Crisp cadence for morning briefings" },
    sample: { zh: "早上好！今天通勤路况顺畅，有三条行业快讯值得关注。", en: "Good morning! Clear commute ahead and three updates to note." },
  },
  {
    id: "anchor",
    name: { zh: "沉稳纪录片播音", en: "Calm Studio Narrator" },
    style: { zh: "低噪清晰 · 长文精读", en: "Measured voice for long-form reading" },
    sample: { zh: "接下来为你逐段拆解这份年度产品架构复盘报告。", en: "Let us walk through this annual architecture review section by section." },
  },
];

export default function DoubaoAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"login" | "prefs">("login");

  // Phone + QR Login State
  const [phone, setPhone] = React.useState("");
  const [code, setCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [phoneError, setPhoneError] = React.useState<string | undefined>();
  const [codeError, setCodeError] = React.useState<string | undefined>();
  const [loggedIn, setLoggedIn] = React.useState(false);

  // Voice & Companion Preferences State
  const [selectedVoice, setSelectedVoice] = React.useState("gentle");
  const [previewPlaying, setPreviewPlaying] = React.useState(false);
  const [companionMemory, setCompanionMemory] = React.useState(true);
  const [autoTranscribe, setAutoTranscribe] = React.useState(true);
  const [bilingualVoice, setBilingualVoice] = React.useState(true);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validatePhone = (v: string) => {
    const clean = v.trim();
    if (!clean) return isZh ? "请输入手机号" : "Enter your mobile number";
    if (!/^\d{11}$/.test(clean)) {
      return isZh ? "请输入 11 位有效手机号" : "Enter a valid 11-digit mobile number";
    }
    return undefined;
  };

  const sendOtp = () => {
    const err = validatePhone(phone);
    setPhoneError(err);
    if (!err) setCountdown(60);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validatePhone(phone);
    const err2 = !/^\d{6}$/.test(code.trim())
      ? isZh
        ? "请输入 6 位短信验证码"
        : "Enter the 6-digit SMS code"
      : undefined;
    setPhoneError(err1);
    setCodeError(err2);
    if (!err1 && !err2) {
      setLoggedIn(true);
    }
  };

  const activeTimbre = VOICE_TIMBRES.find((t) => t.id === selectedVoice) ?? VOICE_TIMBRES[0];

  return (
    <div
      className="flex min-h-[680px] flex-col justify-between px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--db-bg-canvas)",
        color: "var(--db-ink)",
        fontFamily: "var(--db-font-sans)",
      }}
    >
      {/* Top Switcher */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-end">
        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--db-radius-pill)",
            backgroundColor: "var(--db-bg-surface)",
            border: "1px solid var(--db-border)",
          }}
        >
          {(
            [
              { id: "login", zh: "账号登录", en: "Sign In" },
              { id: "prefs", zh: "语音与伴侣偏好", en: "Voice & Prefs" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className="db-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--db-radius-pill)",
                  backgroundColor: active ? "var(--db-bg-elevated)" : "transparent",
                  color: active ? "var(--db-ink)" : "var(--db-ink-muted)",
                  boxShadow: active ? "var(--db-shadow-card)" : "none",
                }}
              >
                {isZh ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>
      </div>

      {view === "login" ? (
        <div className="mx-auto my-auto flex w-full max-w-[760px] flex-col items-center py-8">
          <div className="mb-8 flex flex-col items-center gap-2 text-center">
            <div
              className="flex h-12 w-12 items-center justify-center"
              style={{
                borderRadius: "var(--db-radius-pill)",
                backgroundColor: "var(--db-primary-soft)",
                color: "var(--db-primary-text)",
              }}
            >
              <DoubaoOrbMark className="h-7 w-7" />
            </div>
            <h1
              className="text-[24px] font-semibold tracking-[-0.02em]"
              style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
            >
              {isZh ? "登录豆包，跨端同步你的灵感与对话" : "Sign in to sync Doubao across devices"}
            </h1>
            <p className="text-[13.5px]" style={{ color: "var(--db-ink-muted)" }}>
              {isZh
                ? "支持手机号快捷登录与豆包 / 抖音生态 App 扫码授权"
                : "Sign in with mobile verification or quick QR scan"}
            </p>
          </div>

          <div className="grid w-full items-start gap-6 md:grid-cols-[1.2fr_0.95fr]">
            {/* Left Phone Verification Form with Signature Stark #000000 12px CTA */}
            <DbCard elevated className="space-y-4 p-6">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {loggedIn ? (
                  <div
                    className="db-msg-enter flex items-center gap-2.5 px-3.5 py-3 text-[13px]"
                    style={{
                      borderRadius: "var(--db-radius-md)",
                      backgroundColor: "var(--db-success-soft)",
                      color: "var(--db-success-ink)",
                    }}
                  >
                    <DbIcon icon={CheckCircle2} size="sm" />
                    <span>
                      {isZh
                        ? "登录成功，欢迎回到豆包多技能工作台。"
                        : "Signed in — welcome back to Doubao."}
                    </span>
                  </div>
                ) : null}

                <DbTextField
                  id="db-auth-phone"
                  prefix="+86"
                  inputMode="tel"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (phoneError) setPhoneError(undefined);
                  }}
                  label={isZh ? "手机号" : "Mobile number"}
                  placeholder={isZh ? "请输入 11 位手机号" : "Enter 11-digit mobile number"}
                  error={phoneError}
                />

                <DbTextField
                  id="db-auth-otp"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (codeError) setCodeError(undefined);
                  }}
                  label={isZh ? "短信验证码" : "Verification code"}
                  placeholder={isZh ? "请输入 6 位验证码" : "6-digit code"}
                  error={codeError}
                  suffix={
                    <button
                      type="button"
                      disabled={countdown > 0}
                      onClick={sendOtp}
                      className={`db-control border-l pl-3 text-[13px] font-medium ${
                        countdown > 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-80"
                      }`}
                      style={{
                        borderColor: "var(--db-border)",
                        color: "var(--db-primary-text)",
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

                <p className="text-[12px] leading-[1.6]" style={{ color: "var(--db-ink-muted)" }}>
                  {isZh
                    ? "未注册手机号验证后将自动创建豆包账号，登录即同意用户服务协议与隐私政策。"
                    : "Unregistered numbers create an account automatically upon verification."}
                </p>

                {/* Stark #000000 12px-radius signature login button */}
                <DbButton type="submit" variant="ink" size="lg" className="w-full">
                  {isZh ? "登录 / 注册" : "Sign in / Sign up"}
                </DbButton>
              </form>
            </DbCard>

            {/* Right QR Quick-Scan Card */}
            <DbCard elevated className="flex flex-col items-center space-y-4 p-6 text-center">
              <div className="flex items-center gap-1.5 text-[14px] font-semibold">
                <span style={{ color: "var(--db-primary-text)" }}>
                  <DbIcon icon={QrCode} size="sm" />
                </span>
                <span>{isZh ? "扫码快速登录" : "QR Quick Sign-In"}</span>
              </div>

              <div
                className="flex h-32 w-32 items-center justify-center border p-3"
                style={{
                  borderRadius: "var(--db-radius-md)",
                  borderColor: "var(--db-border)",
                  backgroundColor: "var(--db-bg-surface)",
                }}
              >
                <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                  <rect x="4" y="4" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="10" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="42" y="4" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="48" y="10" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="4" y="42" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="48" width="6" height="6" rx="1.5" fill="currentColor" />
                  <circle cx="32" cy="32" r="5" fill="var(--db-primary)" />
                  <rect x="42" y="28" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="28" y="44" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="42" y="42" width="14" height="6" rx="1.5" fill="currentColor" />
                  <rect x="48" y="52" width="8" height="8" rx="1.5" fill="currentColor" />
                </svg>
              </div>

              <DbButton
                variant="soft"
                size="sm"
                pill
                className="w-full"
                onClick={() => setLoggedIn(true)}
              >
                {isZh ? "模拟一键扫码授权" : "One-Tap QR Authorize"}
              </DbButton>
              <p className="text-[12px] leading-[1.5]" style={{ color: "var(--db-ink-muted)" }}>
                {isZh
                  ? "打开豆包 App 或抖音扫一扫，立即同步历史对话与常用智能体"
                  : "Scan with Doubao mobile app to sync threads and favorite bots"}
              </p>
            </DbCard>
          </div>
        </div>
      ) : (
        /* Companion Voice Timbre & Memory Preferences */
        <div className="mx-auto my-6 w-full max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                className="text-[22px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--db-font-display)", color: "var(--db-ink-strong)" }}
              >
                {isZh ? "语音音色与伴侣偏好" : "Voice Timbre & Companion Settings"}
              </h1>
              <p className="mt-1 text-[13.5px]" style={{ color: "var(--db-ink-muted)" }}>
                {isZh
                  ? "定制豆包通话音色、录音纪要自动转写以及跨会话记忆策略。"
                  : "Personalize Doubao voice timbre, automatic meeting transcripts, and memory controls."}
              </p>
            </div>
            <DbBadge tone="success">
              <DbIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "隐私保护已开启" : "Privacy Guard On"}</span>
            </DbBadge>
          </div>

          <DbCard elevated className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[14.5px] font-semibold">
                <span style={{ color: "var(--db-primary-text)" }}>
                  <DbIcon icon={Volume2} size="sm" />
                </span>
                <span>{isZh ? "选择通话与朗读音色" : "Select Voice Call & Read-Aloud Timbre"}</span>
              </div>
              <DbButton
                variant="soft"
                size="sm"
                pill
                onClick={() => setPreviewPlaying((v) => !v)}
              >
                <DbVoiceWaveform active={previewPlaying} />
                <span>{previewPlaying ? (isZh ? "暂停试听" : "Pause") : isZh ? "试听音色" : "Preview"}</span>
              </DbButton>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {VOICE_TIMBRES.map((item) => {
                const selected = selectedVoice === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setSelectedVoice(item.id);
                      setPreviewPlaying(true);
                    }}
                    className="db-control flex cursor-pointer flex-col gap-1.5 p-4 text-left"
                    style={{
                      borderRadius: "var(--db-radius-md)",
                      backgroundColor: selected ? "var(--db-primary-soft)" : "var(--db-bg-surface)",
                      border: `1px solid ${selected ? "var(--db-primary-border)" : "var(--db-border)"}`,
                    }}
                  >
                    <div
                      className="text-[14px] font-semibold"
                      style={{ color: selected ? "var(--db-primary-text)" : "var(--db-ink)" }}
                    >
                      {item.name[locale]}
                    </div>
                    <div className="text-[12px]" style={{ color: "var(--db-ink-muted)" }}>
                      {item.style[locale]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              className="flex items-center gap-3 px-4 py-3 text-[13px]"
              style={{
                borderRadius: "var(--db-radius-md)",
                backgroundColor: "var(--db-bg-surface)",
                color: "var(--db-ink-body)",
              }}
            >
              <span style={{ color: "var(--db-primary-text)" }}>
                <DbIcon icon={Mic} size="sm" />
              </span>
              <span className="min-w-0 flex-1">{activeTimbre.sample[locale]}</span>
            </div>
          </DbCard>

          <DbCard elevated className="space-y-5">
            <DbSwitch
              checked={companionMemory}
              onChange={setCompanionMemory}
              label={isZh ? "跨会话个性化记忆" : "Cross-Thread Companion Memory"}
              description={
                isZh
                  ? "记住你常用的写作语气、行业术语与偏好格式，无需每次重复说明"
                  : "Remember preferred writing tone, vocabulary, and output formatting across chats"
              }
            />
            <div className="border-t pt-4" style={{ borderColor: "var(--db-border)" }}>
              <DbSwitch
                checked={autoTranscribe}
                onChange={setAutoTranscribe}
                label={isZh ? "录音上传后自动生成纪要与待办" : "Auto-summarize uploaded voice notes"}
                description={
                  isZh
                    ? "自动标注发言人时间轴，并在对话底部生成可勾选的行动项"
                    : "Automatically diarize speakers and extract actionable checklist items"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--db-border)" }}>
              <DbSwitch
                checked={bilingualVoice}
                onChange={setBilingualVoice}
                label={isZh ? "语音通话中英混说自适应" : "Adaptive Bilingual Voice Recognition"}
                description={
                  isZh
                    ? "口语中夹带英文产品名或代码术语时保持高准确率识别"
                    : "Preserve accuracy when mixing Chinese speech with English technical terms"
                }
              />
            </div>
          </DbCard>
        </div>
      )}

      <footer className="pt-4 text-center text-[11.5px]" style={{ color: "var(--db-ink-muted)" }}>
        {isZh ? "豆包 Doubao · 你的日常 AI 伙伴" : "Doubao · Everyday AI Companion"}
      </footer>
    </div>
  );
}
