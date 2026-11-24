import {
  CheckCircle2,
  Cpu,
  Delete,
  KeyRound,
  Lock,
  ShieldCheck,
  Unlock,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  IndChassisMark,
  IndIcon,
  IndInput,
  IndKeycap,
  IndLcdScreen,
  IndLedPip,
  IndRockerSwitch,
  IndRotaryDial,
  IndSilkLabel,
  IndSpeakerGrille,
  IndSpinner,
} from "../primitives";

type Locale = "zh" | "en";
type EncoderCurve = "linear" | "log" | "stepped";

const FACTORY_PIN = "1968";

const COPY = {
  zh: {
    headerCode: "CAL-014 · FIRMWARE & HARDWARE LOCK",
    title: "仪器校准、固件诊断与按键锁",
    pinTitle: "物理 4 位 PIN 码认证面板",
    pinHint: "出厂校准码: 1968",
    pinInputLabel: "键盘直录 PIN 码",
    pinInputPlaceholder: "输入 4 位数字",
    locked: "已锁定 LOCKED",
    unlocked: "已解锁 ARMED",
    shortPin: "位数不足 · 请完整输入 4 位工程锁码",
    invalidPin: "校验失败 · 校准码与机身记录不符（出厂码 1968）",
    fillDemoPin: "填入出厂码 1968",
    verifyingPin: "校验中…",
    readyPin: "输入 4 位工程锁码或使用下方实体键",
    unlockedMsg: "硬件写保护已解除 · 允许刷新固件",
    clr: "清除",
    ent: "确认",
    lockNow: "立即上锁",
    calTitle: "硬件开关与模拟前端校准",
    switches: {
      phantom: { label: "+48V 幻象供电", sub: "仅平衡电容话筒通道启用" },
      standby: { label: "自动节能待机", sub: "闲置 15 分钟关闭背光" },
      limiter: { label: "硬件峰值限幅", sub: "-0.3 dBFS 防削波保护" },
      midi: { label: "外部时钟同步", sub: "输出 24 PPQN 脉冲时钟" },
    },
    curveLabel: "旋钮响应曲线 · ENCODER CURVE",
    curves: [
      { id: "linear" as EncoderCurve, label: "线性 LIN" },
      { id: "log" as EncoderCurve, label: "对数 LOG" },
      { id: "stepped" as EncoderCurve, label: "步进 STEP" },
    ],
    contrastLabel: "LCD 显示反差",
    fwTitle: "固件自检与校验和 · FW v2.4.18",
    fwRun: "运行硬件自检",
    fwRunning: "自检扫描中…",
    fwPass: "全部 4 项硬件总线校验通过",
    fwIdle: "点击触发 ADC / LED / 时钟链路检测",
    fwChecks: ["DAC 24-BIT 噪声底", "24 档棘轮编码器", "LCD 矩阵像素", "EEPROM 校验和"],
  },
  en: {
    headerCode: "CAL-014 · FIRMWARE & HARDWARE LOCK",
    title: "Calibration, Firmware & Pinpad Lock",
    pinTitle: "Physical 4-Digit PIN Keypad",
    pinHint: "FACTORY CODE: 1968",
    pinInputLabel: "DIRECT KEYBOARD PIN",
    pinInputPlaceholder: "4 numeric digits",
    locked: "LOCKED",
    unlocked: "UNLOCKED",
    shortPin: "INCOMPLETE PIN · ENTER ALL 4 DIGITS",
    invalidPin: "AUTH REJECTED · MISMATCH WITH FACTORY CODE 1968",
    fillDemoPin: "LOAD FACTORY 1968",
    verifyingPin: "VERIFYING…",
    readyPin: "ENTER 4-DIGIT SERVICE PIN OR USE KEYPAD",
    unlockedMsg: "Write-protect disengaged · Calibration unlocked",
    clr: "CLR",
    ent: "ENT",
    lockNow: "ENGAGE LOCK",
    calTitle: "Rocker Calibration & Analog Front-End",
    switches: {
      phantom: { label: "+48V Phantom Rail", sub: "Energize balanced XLR input" },
      standby: { label: "Auto Standby", sub: "Dim LCD matrix after 15m idle" },
      limiter: { label: "Analog Clip Limiter", sub: "-0.3 dBFS hard brickwall guard" },
      midi: { label: "Clock Out Sync", sub: "Emit 24 PPQN hardware pulse" },
    },
    curveLabel: "ENCODER RESPONSE CURVE",
    curves: [
      { id: "linear" as EncoderCurve, label: "LINEAR" },
      { id: "log" as EncoderCurve, label: "LOG" },
      { id: "stepped" as EncoderCurve, label: "STEPPED" },
    ],
    contrastLabel: "LCD LEGIBILITY",
    fwTitle: "Firmware Diagnostics · FW v2.4.18",
    fwRun: "RUN SELF-TEST",
    fwRunning: "SCANNING BUS…",
    fwPass: "ALL 4 HARDWARE DIAGNOSTICS PASSED",
    fwIdle: "Trigger ADC, encoder, LCD & checksum pass",
    fwChecks: ["24-BIT DAC FLOOR", "24-DETENT ENCODERS", "LCD MATRIX PIXELS", "EEPROM CHECKSUM"],
  },
};

export default function TactileIndustrialSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];

  // Physical PIN Keypad state
  const [pin, setPin] = React.useState("");
  const [unlocked, setUnlocked] = React.useState(false);
  const [pinVerifying, setPinVerifying] = React.useState(false);
  const [pinErrorKind, setPinErrorKind] = React.useState<"none" | "short" | "invalid">("none");

  // Rocker Calibration state
  const [phantom, setPhantom] = React.useState(false);
  const [standby, setStandby] = React.useState(true);
  const [limiter, setLimiter] = React.useState(true);
  const [midiClock, setMidiClock] = React.useState(true);
  const [curve, setCurve] = React.useState<EncoderCurve>("stepped");
  const [lcdContrast, setLcdContrast] = React.useState(80);

  // Firmware Self-Test state
  const [diagStage, setDiagStage] = React.useState<"idle" | "running" | "pass">("idle");
  const [passedCount, setPassedCount] = React.useState(0);

  const pinError = pinErrorKind !== "none";
  const pinErrorMsg =
    pinErrorKind === "short" ? t.shortPin : pinErrorKind === "invalid" ? t.invalidPin : undefined;

  const pressDigit = (d: string) => {
    if (unlocked || pinVerifying) return;
    setPinErrorKind("none");
    setPin((prev) => (prev.length < 4 ? prev + d : prev));
  };

  const submitPin = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (unlocked || pinVerifying) return;
    if (pin.length < 4) {
      setPinErrorKind("short");
      return;
    }
    if (pin !== FACTORY_PIN) {
      setPinErrorKind("invalid");
      return;
    }
    setPinErrorKind("none");
    setPinVerifying(true);
    window.setTimeout(() => {
      setPinVerifying(false);
      setUnlocked(true);
    }, 360);
  };

  const loadFactoryPin = () => {
    setPin(FACTORY_PIN);
    setPinErrorKind("none");
  };

  const runSelfTest = () => {
    setDiagStage("running");
    setPassedCount(0);
    [1, 2, 3, 4].forEach((step) => {
      window.setTimeout(() => {
        setPassedCount(step);
        if (step === 4) setDiagStage("pass");
      }, step * 220);
    });
  };

  return (
    <div className="ind-chassis min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Calibration Plate */}
        <header className="ind-panel flex flex-wrap items-center justify-between gap-3 rounded-[9px] p-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <IndChassisMark className="h-6 w-6 shrink-0 text-[var(--ind-ink)]" />
            <div className="min-w-0">
              <IndSilkLabel>{t.headerCode}</IndSilkLabel>
              <h1
                style={{ fontFamily: "var(--ind-font-display)" }}
                className="truncate text-lg font-bold tracking-[-0.02em] text-[var(--ind-ink)] sm:text-xl"
              >
                {t.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="ind-well flex items-center gap-2 rounded-[5px] px-2.5 py-1.5">
              <IndLedPip color={unlocked ? "olive" : "orange"} pulse={!unlocked} size="xs" />
              <IndSilkLabel>{unlocked ? t.unlocked : t.locked}</IndSilkLabel>
            </div>
            <IndSpeakerGrille className="hidden h-7 w-16 sm:block" />
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Panel: Physical 4-Digit Hardware PIN Keypad */}
          <section className="ind-panel flex flex-col justify-between gap-4 rounded-[9px] p-4 sm:p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--ind-seam)] pb-2.5">
                <div className="flex items-center gap-2">
                  <IndIcon
                    icon={unlocked ? Unlock : Lock}
                    size="sm"
                    className="text-[var(--ind-ink)]"
                  />
                  <h2
                    style={{ fontFamily: "var(--ind-font-display)" }}
                    className="text-sm font-bold text-[var(--ind-ink)]"
                  >
                    {t.pinTitle}
                  </h2>
                </div>
                <IndSilkLabel>{t.pinHint}</IndSilkLabel>
              </div>

              {/* Recessed 4-Slot LCD PIN Readout */}
              <IndLcdScreen
                title="AUTH GATE · UNIT 014"
                status={unlocked ? t.unlocked : pinVerifying ? t.verifyingPin : t.locked}
                statusTone={unlocked ? "olive" : pinError ? "orange" : "ochre"}
              >
                <div
                  role="group"
                  aria-label={t.pinTitle}
                  aria-invalid={pinError || undefined}
                  className="grid grid-cols-4 gap-2 py-2"
                >
                  {[0, 1, 2, 3].map((slot) => {
                    const char = unlocked ? FACTORY_PIN[slot] : pin[slot];
                    return (
                      <div
                        key={slot}
                        style={{
                          borderColor: pinError
                            ? "var(--ind-lcd-orange)"
                            : "rgba(215,229,198,0.16)",
                        }}
                        className="flex h-11 items-center justify-center rounded-[4px] border bg-[var(--ind-lcd-surface)] font-mono text-lg font-bold text-[var(--ind-lcd-ink)] tabular-nums"
                      >
                        {char ? (unlocked ? char : "•") : "_"}
                      </div>
                    );
                  })}
                </div>
                <div
                  style={{
                    color: pinError
                      ? "var(--ind-lcd-orange)"
                      : unlocked
                        ? "var(--ind-lcd-ink)"
                        : "var(--ind-lcd-muted)",
                  }}
                  className="pt-1 text-[10px]"
                >
                  {unlocked
                    ? t.unlockedMsg
                    : pinErrorMsg
                      ? pinErrorMsg
                      : pinVerifying
                        ? t.verifyingPin
                        : t.readyPin}
                </div>
              </IndLcdScreen>

              {/* Keyboard-accessible Service PIN Input synced with keypad */}
              <form onSubmit={submitPin} noValidate className="space-y-2.5">
                <IndInput
                  label={t.pinInputLabel}
                  unit="4-DIGIT"
                  inputMode="numeric"
                  maxLength={4}
                  disabled={unlocked || pinVerifying}
                  value={unlocked ? FACTORY_PIN : pin}
                  placeholder={t.pinInputPlaceholder}
                  error={pinErrorMsg}
                  onChange={(e) => {
                    setPinErrorKind("none");
                    setPin(e.target.value.replace(/\D/g, "").slice(0, 4));
                  }}
                />

                {pinError && !unlocked ? (
                  <div className="flex items-center justify-end">
                    <IndKeycap size="sm" variant="charcoal" onClick={loadFactoryPin}>
                      {t.fillDemoPin}
                    </IndKeycap>
                  </div>
                ) : null}

                {/* Tactile 3x4 Bone/Charcoal/Orange Keypad */}
                <div className="ind-well grid grid-cols-3 gap-2 rounded-[7px] p-3">
                  {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((digit) => (
                    <IndKeycap
                      key={digit}
                      variant="bone"
                      disabled={unlocked || pinVerifying}
                      onClick={() => pressDigit(digit)}
                      className="min-h-[42px] text-sm"
                    >
                      {digit}
                    </IndKeycap>
                  ))}

                  <IndKeycap
                    variant="charcoal"
                    disabled={unlocked || pinVerifying}
                    onClick={() => {
                      setPin("");
                      setPinErrorKind("none");
                    }}
                    className="min-h-[42px]"
                  >
                    <IndIcon icon={Delete} size="xs" />
                    {t.clr}
                  </IndKeycap>

                  <IndKeycap
                    variant="bone"
                    disabled={unlocked || pinVerifying}
                    onClick={() => pressDigit("0")}
                    className="min-h-[42px] text-sm"
                  >
                    0
                  </IndKeycap>

                  <IndKeycap
                    type="submit"
                    variant="orange"
                    disabled={unlocked}
                    loading={pinVerifying}
                    className="min-h-[42px]"
                  >
                    <IndIcon icon={KeyRound} size="xs" />
                    {pinVerifying ? t.verifyingPin : t.ent}
                  </IndKeycap>
                </div>
              </form>
            </div>

            {unlocked ? (
              <IndKeycap
                variant="charcoal"
                onClick={() => {
                  setUnlocked(false);
                  setPin("");
                }}
                className="w-full"
              >
                <IndIcon icon={Lock} size="xs" />
                {t.lockNow}
              </IndKeycap>
            ) : null}
          </section>

          {/* Right Panel: Rocker Switch Calibration + Encoder Curve + Firmware Self-Test */}
          <div className="space-y-5 lg:col-span-7">
            {/* Rocker Switch Bank */}
            <section className="ind-panel rounded-[9px] p-4 sm:p-5">
              <div className="mb-3.5 flex items-center justify-between border-b border-[var(--ind-seam)] pb-2.5">
                <div className="flex items-center gap-2">
                  <IndIcon icon={Wrench} size="sm" className="text-[var(--ind-ink)]" />
                  <h2
                    style={{ fontFamily: "var(--ind-font-display)" }}
                    className="text-sm font-bold text-[var(--ind-ink)]"
                  >
                    {t.calTitle}
                  </h2>
                </div>
                <IndSilkLabel>4 CHANNELS</IndSilkLabel>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="ind-well rounded-[7px] p-3">
                  <IndRockerSwitch
                    checked={phantom}
                    onChange={setPhantom}
                    label={t.switches.phantom.label}
                    subLabel={t.switches.phantom.sub}
                    accent="orange"
                  />
                </div>
                <div className="ind-well rounded-[7px] p-3">
                  <IndRockerSwitch
                    checked={standby}
                    onChange={setStandby}
                    label={t.switches.standby.label}
                    subLabel={t.switches.standby.sub}
                    accent="olive"
                  />
                </div>
                <div className="ind-well rounded-[7px] p-3">
                  <IndRockerSwitch
                    checked={limiter}
                    onChange={setLimiter}
                    label={t.switches.limiter.label}
                    subLabel={t.switches.limiter.sub}
                    accent="olive"
                  />
                </div>
                <div className="ind-well rounded-[7px] p-3">
                  <IndRockerSwitch
                    checked={midiClock}
                    onChange={setMidiClock}
                    label={t.switches.midi.label}
                    subLabel={t.switches.midi.sub}
                    accent="olive"
                  />
                </div>
              </div>

              {/* Encoder Curve & LCD Contrast */}
              <div className="mt-4 grid gap-3 sm:grid-cols-12 sm:items-center">
                <div className="ind-well space-y-2 rounded-[7px] p-3 sm:col-span-7">
                  <IndSilkLabel>{t.curveLabel}</IndSilkLabel>
                  <div className="flex flex-wrap gap-2">
                    {t.curves.map((item) => (
                      <IndKeycap
                        key={item.id}
                        size="sm"
                        variant={curve === item.id ? "charcoal" : "bone"}
                        led={curve === item.id ? "olive" : "off"}
                        pressed={curve === item.id}
                        onClick={() => setCurve(item.id)}
                      >
                        {item.label}
                      </IndKeycap>
                    ))}
                  </div>
                </div>

                <div className="ind-well flex justify-center rounded-[7px] py-2.5 sm:col-span-5">
                  <IndRotaryDial
                    label={t.contrastLabel}
                    value={lcdContrast}
                    min={20}
                    max={100}
                    step={10}
                    unit="%"
                    accent="charcoal"
                    size="sm"
                    onChange={setLcdContrast}
                  />
                </div>
              </div>
            </section>

            {/* Firmware Self-Test Panel */}
            <section className="ind-panel rounded-[9px] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <IndIcon icon={Cpu} size="sm" className="text-[var(--ind-ink)]" />
                  <h2
                    style={{ fontFamily: "var(--ind-font-display)" }}
                    className="text-sm font-bold text-[var(--ind-ink)]"
                  >
                    {t.fwTitle}
                  </h2>
                </div>

                <IndKeycap
                  size="sm"
                  variant="orange"
                  loading={diagStage === "running"}
                  onClick={runSelfTest}
                >
                  <IndIcon icon={ShieldCheck} size="xs" />
                  {diagStage === "running" ? t.fwRunning : t.fwRun}
                </IndKeycap>
              </div>

              <div className="ind-well space-y-2 rounded-[7px] p-3">
                {diagStage === "running" ? (
                  <IndSpinner tone="ochre" label={`${t.fwRunning} (${passedCount}/4)`} />
                ) : null}
                <div className="grid gap-2 sm:grid-cols-2">
                  {t.fwChecks.map((chk, idx) => {
                    const done = passedCount > idx;
                    return (
                      <div
                        key={chk}
                        className="flex items-center justify-between rounded-[5px] border border-[var(--ind-seam)] bg-[var(--ind-bg-panel)] px-2.5 py-2"
                      >
                        <div className="flex items-center gap-2">
                          <IndLedPip
                            color={
                              done
                                ? "olive"
                                : diagStage === "running" && passedCount === idx
                                  ? "ochre"
                                  : "off"
                            }
                            size="xs"
                          />
                          <span className="font-mono text-[10px] font-semibold text-[var(--ind-ink)]">
                            {chk}
                          </span>
                        </div>
                        {done ? (
                          <IndIcon
                            icon={CheckCircle2}
                            size="xs"
                            className="text-[var(--ind-olive-ink)]"
                          />
                        ) : (
                          <span className="font-mono text-[9px] text-[var(--ind-ink-muted)]">
                            ---
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="pt-1 font-mono text-[10px] font-semibold text-[var(--ind-ink-secondary)]">
                  {diagStage === "pass"
                    ? `✓ ${t.fwPass}`
                    : diagStage === "running"
                      ? `> ${t.fwRunning} (${passedCount}/4)`
                      : t.fwIdle}
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
