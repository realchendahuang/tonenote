import * as React from "react";
import { Check, Lock, LogOut, Settings, Shield, Terminal, Wrench } from "lucide-react";
import {
  FlapButton,
  FlapCabinet,
  FlapIcon,
  FlapInput,
  FlapStatusLamp,
  FlapSwitch,
  FlapTerminalMark,
  SplitFlapWord,
  type FlapLocale,
} from "../primitives";

interface DispatcherErrors {
  email?: string;
  badgeId?: string;
  passcode?: string;
}

export default function SplitFlapAuthAndSettings({ locale = "zh" }: { locale?: FlapLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("ops.chen@solari-t4.aero");
  const [badgeId, setBadgeId] = React.useState("T4-0814");
  const [passcode, setPasscode] = React.useState("");
  const [errors, setErrors] = React.useState<DispatcherErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Drum Calibration Preferences
  const [cadence, setCadence] = React.useState<"fast" | "standard" | "heavy">("standard");
  const [acousticRelay, setAcousticRelay] = React.useState(true);
  const [utcClock, setUtcClock] = React.useState(true);
  const [nightHighContrast, setNightHighContrast] = React.useState(true);
  const [badgeFlip, setBadgeFlip] = React.useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: DispatcherErrors = {};

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的航站调度员邮箱（例如 ops@solari-t4.aero）。"
        : "Enter a valid terminal dispatcher email (e.g. ops@solari-t4.aero).";
    }
    if (!/^T4-\d{4}$/i.test(badgeId.trim())) {
      next.badgeId = isZh
        ? "调度员编号必须符合 T4-XXXX（4 位数字）格式。"
        : "Dispatcher badge ID must follow T4-XXXX (4 digits).";
    }
    if (passcode.trim().length < 8) {
      next.passcode = isZh
        ? "控制台口令长度不得少于 8 位字符。"
        : "Console passcode must be at least 8 characters.";
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
      setBadgeFlip((f) => f + 1);
    }, 420);
  };

  const fillDemo = () => {
    setEmail("ops.chen@solari-t4.aero");
    setBadgeId("T4-0814");
    setPasscode("solari190ms");
    setErrors({});
    setBadgeFlip((f) => f + 1);
  };

  const cadenceLabel =
    cadence === "fast" ? "140MS FAST" : cadence === "heavy" ? "280MS HEAVY" : "190MS STD ";

  return (
    <div className="flp-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--flp-rule)] pb-5">
          <div className="flex items-center gap-3">
            <FlapTerminalMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                {isZh
                  ? "SOLARI TERMINAL 04 · 调度员鉴权与校准"
                  : "SOLARI TERMINAL 04 · DISPATCHER AUTH & CALIBRATION"}
              </div>
              <h1 className="flp-display text-xl font-bold uppercase text-[var(--flp-ink)] sm:text-2xl">
                {isZh ? "航站总控登录与翻牌鼓轮设定" : "Dispatcher Console Login & Drum Settings"}
              </h1>
            </div>
          </div>
          <FlapStatusLamp
            status={signedIn ? "boarding" : "scheduled"}
            label={signedIn ? (isZh ? "值班已解锁" : "ON DUTY") : isZh ? "待鉴权" : "STANDBY"}
            blink={signedIn}
          />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Dispatcher Login Form */}
          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--flp-bg-elevated)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="space-y-5 border p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FlapIcon icon={Shield} size="sm" className="text-[var(--flp-yellow-text)]" />
                  <h2 className="flp-display text-lg font-bold uppercase text-[var(--flp-ink)]">
                    {isZh ? "控制台调度员登录" : "DISPATCHER CONSOLE SIGN-IN"}
                  </h2>
                </div>
                {!signedIn ? (
                  <FlapButton size="sm" variant="outline" onClick={fillDemo}>
                    {isZh ? "填入演示凭证" : "Fill Demo"}
                  </FlapButton>
                ) : null}
              </div>

              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      backgroundColor: "var(--flp-emerald-soft)",
                      borderColor: "var(--flp-emerald)",
                    }}
                    className="rounded-[3px] border p-4 text-sm text-[var(--flp-emerald-text)]"
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      <FlapIcon icon={Check} size="sm" />
                      <span>
                        {isZh
                          ? "调度员身份已核验，BAY 04 翻牌机柜写权限已启用。"
                          : "Dispatcher verified. Bay 04 master board write access unlocked."}
                      </span>
                    </div>
                    <div className="flp-mono mt-1.5 text-xs opacity-90">
                      {`${badgeId.toUpperCase()} · ${email}`}
                    </div>
                  </div>

                  <FlapButton
                    variant="outline"
                    onClick={() => {
                      setSignedIn(false);
                      setPasscode("");
                      setBadgeFlip((f) => f + 1);
                    }}
                  >
                    <FlapIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "锁定控制台" : "Lock Console"}</span>
                  </FlapButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <FlapInput
                    label={isZh ? "调度员邮箱" : "DISPATCHER EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                    }}
                    error={errors.email}
                    placeholder="ops.chen@solari-t4.aero"
                  />

                  <FlapInput
                    label={isZh ? "工号编号 (T4-XXXX)" : "BADGE ID (T4-XXXX)"}
                    mono
                    value={badgeId}
                    onChange={(e) => {
                      setBadgeId(e.target.value.toUpperCase());
                      if (errors.badgeId) setErrors((p) => ({ ...p, badgeId: undefined }));
                    }}
                    error={errors.badgeId}
                    placeholder="T4-0814"
                  />

                  <FlapInput
                    label={isZh ? "控制台口令（至少 8 位）" : "CONSOLE PASSCODE (MIN 8 CHARS)"}
                    type="password"
                    value={passcode}
                    onChange={(e) => {
                      setPasscode(e.target.value);
                      if (errors.passcode) setErrors((p) => ({ ...p, passcode: undefined }));
                    }}
                    error={errors.passcode}
                    helperText={
                      isZh
                        ? "直接点击解锁可验证 7 态报错边界，或点击右上角“填入演示凭证”。"
                        : "Submit empty to test accessible validation errors, or click Fill Demo."
                    }
                    placeholder="••••••••"
                  />

                  <div className="pt-1">
                    <FlapButton type="submit" variant="yellow" loading={submitting}>
                      <FlapIcon icon={Lock} size="xs" />
                      <span>
                        {submitting
                          ? isZh
                            ? "联锁核验中..."
                            : "Authorizing..."
                          : isZh
                            ? "解锁 BAY 04 机柜"
                            : "Unlock Bay 04"}
                      </span>
                    </FlapButton>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* Right Drum Calibration & Live Mechanical Badge */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--flp-bg-elevated)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="space-y-5 border p-6"
            >
              <div className="flex items-center gap-2">
                <FlapIcon icon={Settings} size="sm" className="text-[var(--flp-yellow-text)]" />
                <h2 className="flp-display text-lg font-bold uppercase text-[var(--flp-ink)]">
                  {isZh ? "翻牌鼓轮与大厅信号设定" : "DRUM CADENCE & HALL PREFERENCES"}
                </h2>
              </div>

              <div className="space-y-2">
                <div className="flp-mono flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                  <FlapIcon icon={Wrench} size="xs" />
                  <span>{isZh ? "机械翻页节奏档位" : "MECHANICAL FLIP CADENCE"}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "fast", label: "140MS" },
                      { id: "standard", label: "190MS" },
                      { id: "heavy", label: "280MS" },
                    ] as const
                  ).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setCadence(c.id);
                        setBadgeFlip((f) => f + 1);
                      }}
                      style={{
                        backgroundColor:
                          cadence === c.id ? "var(--flp-yellow-fill)" : "var(--flp-bg-surface)",
                        color: cadence === c.id ? "var(--flp-on-yellow)" : "var(--flp-ink)",
                        borderColor: cadence === c.id ? "var(--flp-yellow)" : "var(--flp-rule)",
                      }}
                      className="flp-mono flp-transition cursor-pointer rounded-[3px] border py-2 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <FlapSwitch
                  checked={acousticRelay}
                  onChange={setAcousticRelay}
                  label={isZh ? "机电咔嗒提示继电器" : "Acoustic Clack Relay"}
                  hint={
                    isZh
                      ? "在登机口状态切换时触发短促机械继电器确认信号"
                      : "Fire a brief relay pulse whenever gate flaps cycle"
                  }
                />
                <FlapSwitch
                  checked={utcClock}
                  onChange={setUtcClock}
                  label={isZh ? "24 小时 UTC 航空时间制" : "24-Hour Aviation UTC Clock"}
                  hint={
                    isZh
                      ? "所有离港时刻格统一采用国际民航 UTC 时间对齐"
                      : "Align all departure cells to standard aviation UTC"
                  }
                />
                <FlapSwitch
                  checked={nightHighContrast}
                  onChange={setNightHighContrast}
                  label={isZh ? "夜间高对比黄灯增亮" : "Night High-Contrast Yellow Boost"}
                  hint={
                    isZh
                      ? "保持暗黑机柜下 #f5c518 出发黄字块远距清晰可辨"
                      : "Keep #f5c518 departure yellow legible across night halls"
                  }
                />
              </div>
            </div>

            {/* Live Miniature Split-Flap Operator Badge */}
            <FlapCabinet
              title={
                isZh
                  ? "LIVE OPERATOR MODULE · 实时工牌翻牌预览"
                  : "LIVE OPERATOR MODULE · REAL-TIME BADGE"
              }
              rightMeta={
                <span style={{ color: "var(--flp-tile-muted)" }}>
                  <FlapIcon icon={Terminal} size="xs" className="mr-1 inline" />
                  {utcClock ? "UTC" : "LOC"}
                </span>
              }
            >
              <div className="space-y-2.5 overflow-x-auto pb-1">
                <SplitFlapWord
                  text={badgeId || "T4-0000"}
                  length={10}
                  tone="yellow"
                  size="sm"
                  cycleKey={badgeFlip}
                />
                <SplitFlapWord
                  text={signedIn ? "AUTHORIZED" : cadenceLabel}
                  length={10}
                  tone={signedIn ? "emerald" : "white"}
                  size="sm"
                  cycleKey={badgeFlip}
                />
              </div>
            </FlapCabinet>
          </div>
        </div>
      </div>
    </div>
  );
}
