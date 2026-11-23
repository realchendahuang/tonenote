import { CheckCircle2, KeyRound, ShieldCheck, Sparkles } from "lucide-react";
import * as React from "react";
import {
  KntBadge,
  KntButton,
  KntHallMark,
  KntIcon,
  KntInput,
  KntKineticBars,
  KntPosterCard,
  KntSwitch,
  type KntRatioMode,
} from "../primitives";

type SettingsLocale = "zh" | "en";

export default function KineticSwissPosterAuthSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  const [passCode, setPassCode] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [seatKey, setSeatKey] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [confirmed, setConfirmed] = React.useState(false);
  const [errors, setErrors] = React.useState<{ pass?: string; email?: string; seat?: string }>({});

  const [showGrid, setShowGrid] = React.useState(true);
  const [croppedBleed, setCroppedBleed] = React.useState(true);
  const [highContrastStage, setHighContrastStage] = React.useState(true);
  const [defaultRatio, setDefaultRatio] = React.useState<KntRatioMode>("sqrt2");

  const fillDemo = () => {
    setPassCode("KHL-64-108");
    setEmail("clara.keller@klanghalle.ch");
    setSeatKey("ROW-A-14-COBALT");
    setErrors({});
    setConfirmed(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { pass?: string; email?: string; seat?: string } = {};

    if (!/^KHL-\d{2}-\d{3}$/i.test(passCode.trim())) {
      nextErrors.pass = isZh
        ? "季票编号需符合 KHL-64-108 格式"
        : "Season pass code must match KHL-64-108";
    }
    if (!email.includes("@") || !email.includes(".")) {
      nextErrors.email = isZh
        ? "请输入有效的观演人电子邮箱"
        : "Enter a valid concertgoer email address";
    }
    if (seatKey.trim().length < 6) {
      nextErrors.seat = isZh
        ? "席位核验码至少需要 6 位字符"
        : "Seat verification cipher must be at least 6 characters";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setConfirmed(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setConfirmed(true);
    }, 320);
  };

  return (
    <div
      className={`knt-root min-h-full w-full overflow-x-hidden ${showGrid ? "knt-poster-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Stage Ribbon Header */}
        <header className="knt-stage-band flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <KntHallMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="knt-mono text-[10px] font-bold tracking-[0.16em] uppercase opacity-80">
                KHL · 1964 SUBSCRIBER PASS &amp; STAGE CALIBRATION
              </div>
              <h1 className="knt-display text-lg font-black uppercase sm:text-xl">
                {isZh ? "季票订座校验与舞台海报视效设定" : "SEASON PASS VERIFICATION & STAGE PREFS"}
              </h1>
            </div>
          </div>

          <KntBadge tone={confirmed ? "teal" : "vermilion"} solid>
            {confirmed ? (isZh ? "席位已核验" : "PASS VERIFIED") : isZh ? "待核验" : "UNVERIFIED"}
          </KntBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Season Pass Verification Form */}
          <KntPosterCard
            className="lg:col-span-6"
            index="PASS"
            tag="SIGNAL VERMILION VALIDATION"
            title={isZh ? "核验 1964 乐季季票席位" : "VERIFY 1964 SEASON PASS"}
            bleedNumeral={croppedBleed ? "64" : undefined}
          >
            <p className="mb-4 text-xs leading-relaxed text-[var(--knt-ink-muted)]">
              {isZh
                ? "直接空提交可测试信号朱红 AA 表单报错态，或点击示例按钮一键载入有效季票凭证。"
                : "Submit blank to verify accessible signal-vermilion alerts, or load the demo concert pass."}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <KntInput
                label={isZh ? "利马特声响厅季票编号" : "Klanghalle Pass Code"}
                prefix="PASS"
                value={passCode}
                onChange={(e) => setPassCode(e.target.value)}
                error={errors.pass}
                placeholder="KHL-64-108"
              />

              <KntInput
                type="email"
                label={isZh ? "观演人电子邮箱" : "Subscriber Email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
                placeholder="clara.keller@klanghalle.ch"
              />

              <KntInput
                type="password"
                label={isZh ? "音乐厅席位核验口令" : "Hall Seat Cipher"}
                value={seatKey}
                onChange={(e) => setSeatKey(e.target.value)}
                error={errors.seat}
                placeholder="••••••••••••"
              />

              <div className="flex flex-wrap gap-2.5 pt-1">
                <KntButton type="submit" variant="cobalt" loading={submitting}>
                  <KntIcon icon={KeyRound} size="xs" />
                  {submitting
                    ? isZh
                      ? "核验席位中…"
                      : "VERIFYING…"
                    : isZh
                      ? "核验并锁定席位"
                      : "VERIFY & LOCK SEAT"}
                </KntButton>
                <KntButton variant="chalk" onClick={fillDemo}>
                  <KntIcon icon={Sparkles} size="xs" />
                  {isZh ? "填入示例季票" : "FILL DEMO PASS"}
                </KntButton>
              </div>
            </form>

            {confirmed ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--knt-teal-soft)",
                  borderColor: "var(--knt-teal)",
                }}
                className="mt-4 flex items-start gap-2.5 border-2 p-3.5"
              >
                <KntIcon
                  icon={CheckCircle2}
                  size="md"
                  className="mt-0.5 text-[var(--knt-teal-text)]"
                />
                <div className="min-w-0">
                  <div className="knt-mono text-xs font-bold text-[var(--knt-teal-text)] uppercase">
                    {isZh
                      ? "席位核验通过 · 主厅 A 排 14 座"
                      : "SEAT CONFIRMED · MAIN HALL ROW A SEAT 14"}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--knt-ink-secondary)]">
                    {isZh
                      ? `持票人 ${email}（季票 ${passCode}）已激活 1964 全季 6 场新音乐演目入场权。`
                      : `Pass holder ${email} (${passCode}) is verified for all 6 Neue Musik performances.`}
                  </p>
                </div>
              </div>
            ) : null}
          </KntPosterCard>

          {/* Right: Kinetic Stage & Typography Preferences */}
          <KntPosterCard
            className="lg:col-span-6"
            tone="surface"
            index="STAGE"
            tag="KINETIC VISUAL CALIBRATION"
            title={isZh ? "动态海报视效与比例偏好" : "POSTER DISPLAY & RATIO PREFS"}
          >
            <div className="space-y-4">
              <KntSwitch
                checked={showGrid}
                onChange={setShowGrid}
                label={
                  isZh ? "32px 正交 + 45° 斜向构造网格" : "32px Orthogonal + 45° Diagonal Grid"
                }
                description={
                  isZh
                    ? "在粉笔白或舞台黑曜背景叠加瑞士几何海报基准斜线。"
                    : "Overlays Swiss mathematical grid and diagonal axes across the stage."
                }
              />
              <KntSwitch
                checked={croppedBleed}
                onChange={setCroppedBleed}
                label={isZh ? "启用巨幅越界裁切背景数字" : "Enable Edge-Cropped Bleed Numerals"}
                description={
                  isZh
                    ? "在海报卡片右下角以 overflow-hidden 裁切展示巨幅无衬线数字。"
                    : "Slices monumental display numerals cleanly along clipped card boundaries."
                }
              />
              <KntSwitch
                checked={highContrastStage}
                onChange={setHighContrastStage}
                label={
                  isZh ? "锁定 18.28:1 舞台双极性反差" : "Lock 18.28:1 Stage Polarity Contrast"
                }
                description={
                  isZh
                    ? "强制电光音乐厅钴蓝与信号朱红在浅/深模式下均维持 >= 5.4:1 清晰度。"
                    : "Enforces >= 5.4:1 contrast for cobalt and vermilion across light and dark modes."
                }
              />

              <div className="space-y-2 border-t-2 border-[var(--knt-border-strong)] pt-4">
                <div className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                  {isZh ? "默认节奏柱数学级数：" : "DEFAULT STEPPED BAR PROGRESSION:"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["sqrt2", "fibonacci", "harmonic"] as const).map((r) => (
                    <KntButton
                      key={r}
                      size="sm"
                      variant={defaultRatio === r ? "vermilion" : "chalk"}
                      onClick={() => setDefaultRatio(r)}
                    >
                      {r === "sqrt2" ? "√2 DIN" : r.toUpperCase()}
                    </KntButton>
                  ))}
                </div>
                <KntKineticBars
                  ratio={defaultRatio}
                  orientation="horizontal"
                  accent="cobalt"
                  className="pt-2"
                />
              </div>

              <div className="knt-stage-band flex items-start gap-2.5 p-3.5">
                <KntIcon icon={ShieldCheck} size="md" className="mt-0.5" />
                <div className="min-w-0 text-xs leading-relaxed">
                  <span className="knt-mono font-bold uppercase">
                    {isZh ? "当前海报引擎状态：" : "ACTIVE POSTER ENGINE: "}
                  </span>
                  {isZh
                    ? `网格${showGrid ? "开" : "关"} · 裁切数字${croppedBleed ? "开" : "关"} · 级数 ${defaultRatio.toUpperCase()} · 高对比舞台${highContrastStage ? "已锁定" : "标准"}。`
                    : `Grid ${showGrid ? "ON" : "OFF"} · Bleed ${croppedBleed ? "ON" : "OFF"} · Ratio ${defaultRatio.toUpperCase()} · Stage lock ${highContrastStage ? "ACTIVE" : "OFF"}.`}
                </div>
              </div>
            </div>
          </KntPosterCard>
        </div>
      </div>
    </div>
  );
}
