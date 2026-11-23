import * as React from "react";
import {
  Bell,
  Calendar,
  Check,
  Delete,
  KeyRound,
  Lock,
  MessageSquare,
  Mic,
  Moon,
  Package,
  Radio,
  ShieldCheck,
  Sliders,
  Smartphone,
  Timer,
  Unlock,
  Vibrate,
  Volume2,
} from "lucide-react";
import {
  DotMatrixDisplay,
  DotMatrixIcon,
  NothingButton,
  NothingDotMark,
  NothingHardwareToggle,
  NothingIcon,
  NothingInput,
  NothingSegmentedControl,
  NothingWidgetTile,
} from "../primitives";

type Locale = "zh" | "en";
type AuthMode = "pin" | "pair";

interface EssentialAppRule {
  id: string;
  nameZh: string;
  nameEn: string;
  zoneZh: string;
  zoneEn: string;
  enabled: boolean;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const DEMO_PIN = "1024";

export default function NothingOsAuthAndSettings({
  locale = "zh",
}: {
  locale?: Locale;
} = {}) {
  const isZh = locale === "zh";

  // Auth / Hardware Device Pair Card state
  const [authMode, setAuthMode] = React.useState<AuthMode>("pin");
  const [pin, setPin] = React.useState<string>("");
  const [authStatus, setAuthStatus] = React.useState<"locked" | "unlocked" | "error">(
    "locked"
  );
  const [pairState, setPairState] = React.useState<"idle" | "scanning" | "paired">(
    "idle"
  );
  const [unitCode, setUnitCode] = React.useState("NTH-09-8841");
  const [unitCodeError, setUnitCodeError] = React.useState<string | undefined>(
    undefined
  );

  // Mindful Focus & Glyph Settings state
  const [flipToGlyph, setFlipToGlyph] = React.useState(true);
  const [monochromeIcons, setMonochromeIcons] = React.useState(true);
  const [essentialOnly, setEssentialOnly] = React.useState(false);
  const [glyphBrightness, setGlyphBrightness] = React.useState(76);
  const [bedtimeEnabled, setBedtimeEnabled] = React.useState(true);
  const [hapticDetent, setHapticDetent] = React.useState(true);
  const [mechClickSound, setMechClickSound] = React.useState(true);
  const [hapticPulseCount, setHapticPulseCount] = React.useState(0);

  const [appRules, setAppRules] = React.useState<EssentialAppRule[]>([
    {
      id: "messages",
      nameZh: "核心联系人消息",
      nameEn: "Priority Messages",
      zoneZh: "顶部右上角红点 + 弧环",
      zoneEn: "Corner Signal LED + Top Arc",
      enabled: true,
      icon: MessageSquare,
    },
    {
      id: "calendar",
      nameZh: "日程倒计时提醒",
      nameEn: "Calendar Countdown",
      zoneZh: "12 颗内环点阵步进",
      zoneEn: "12-Dot Inner Ring Step",
      enabled: true,
      icon: Calendar,
    },
    {
      id: "voice",
      nameZh: "语音备忘录采集",
      nameEn: "Essential Voice Notes",
      zoneZh: "信号红脉冲提示",
      zoneEn: "Signal Red Pulse",
      enabled: true,
      icon: Mic,
    },
    {
      id: "timer",
      nameZh: "番茄专注计时器",
      nameEn: "Focus Timer",
      zoneZh: "底部 6 段线性灯条",
      zoneEn: "Bottom 6-Seg Progress Bar",
      enabled: false,
      icon: Timer,
    },
    {
      id: "delivery",
      nameZh: "快递与出行到达",
      nameEn: "Transit & Delivery",
      zoneZh: "外环渐进刻度",
      zoneEn: "Outer Ring Fill",
      enabled: false,
      icon: Package,
    },
  ]);

  const handleDigit = (digit: string) => {
    if (authStatus === "unlocked") return;
    if (pin.length >= 4) return;
    const next = pin + digit;
    setPin(next);
    setAuthStatus("locked");

    if (next.length === 4) {
      if (next === DEMO_PIN) {
        setAuthStatus("unlocked");
      } else {
        setAuthStatus("error");
        window.setTimeout(() => {
          setPin("");
          setAuthStatus("locked");
        }, 700);
      }
    }
  };

  const handleBackspace = () => {
    if (authStatus === "unlocked") return;
    setPin((p) => p.slice(0, -1));
    setAuthStatus("locked");
  };

  const triggerHardwarePair = () => {
    if (pairState === "paired") {
      setPairState("idle");
      return;
    }
    const trimmed = unitCode.trim().toUpperCase();
    if (!/^NTH-[A-Z0-9]{2}-[A-Z0-9]{4}$/.test(trimmed)) {
      setUnitCodeError(
        isZh
          ? "格式错误 · 需符合 NTH-XX-XXXX（例：NTH-09-8841）"
          : "INVALID FORMAT · USE NTH-XX-XXXX (E.G. NTH-09-8841)"
      );
      return;
    }
    setUnitCodeError(undefined);
    setPairState("scanning");
    window.setTimeout(() => {
      setPairState("paired");
    }, 1100);
  };

  const toggleAppRule = (id: string) => {
    setAppRules((prev) =>
      prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const activeRuleCount = appRules.filter((r) => r.enabled).length;

  return (
    <div
      style={{
        backgroundColor: "var(--nth-bg)",
        color: "var(--nth-ink)",
        fontFamily: "var(--nth-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-5 sm:px-6 sm:py-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <NothingDotMark className="h-6 w-6" />
            <div>
              <div
                style={{
                  fontFamily: "var(--nth-font-mono)",
                  color: "var(--nth-ink-muted)",
                }}
                className="text-[10px] tracking-[0.14em] uppercase"
              >
                SYSTEM CONTROL // FOCUS & HARDWARE AUTH
              </div>
              <h1 className="text-lg font-semibold sm:text-xl">
                {isZh
                  ? "专注模式、Glyph 灯效设置与极简硬件认证"
                  : "Mindful Focus, Glyph Settings & Hardware Auth"}
              </h1>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--nth-surface)",
              borderColor: "var(--nth-border)",
              fontFamily: "var(--nth-font-mono)",
            }}
            className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11px] uppercase"
          >
            <span
              style={{
                backgroundColor: flipToGlyph
                  ? "var(--nth-signal)"
                  : "var(--nth-ink-muted)",
              }}
              className="h-2 w-2 rounded-full"
            />
            <span>
              {flipToGlyph
                ? isZh
                  ? "翻转静音已激活"
                  : "FLIP-TO-GLYPH ARMED"
                : isZh
                  ? "标准通知模式"
                  : "STANDARD MODE"}
            </span>
          </div>
        </div>

        {/* Two-Column Responsive Grid */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* LEFT: Minimalist Monochrome Passcode PIN / Hardware Pair Card */}
          <NothingWidgetTile
            dotGrid
            className="flex flex-col justify-between gap-5 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <NothingIcon
                    icon={authStatus === "unlocked" ? Unlock : Lock}
                    size="sm"
                  />
                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[11px] tracking-[0.12em] uppercase"
                  >
                    {isZh ? "硬件安全验证" : "HARDWARE ACCESS"}
                  </span>
                </div>
                <NothingSegmentedControl
                  value={authMode}
                  onChange={setAuthMode}
                  options={[
                    { value: "pin", label: isZh ? "点阵 PIN" : "PIN PAD" },
                    { value: "pair", label: isZh ? "设备配对" : "PASSKEY" },
                  ]}
                />
              </div>

              {authMode === "pin" ? (
                <div className="space-y-5">
                  {/* Status Readout Box */}
                  <div
                    style={{
                      backgroundColor: "var(--nth-bg)",
                      borderColor:
                        authStatus === "error"
                          ? "var(--nth-signal)"
                          : "var(--nth-border-dotted)",
                    }}
                    className="flex flex-col items-center gap-3 rounded-[20px] border border-dotted p-4"
                  >
                    <DotMatrixDisplay
                      value={
                        authStatus === "unlocked"
                          ? "OPEN"
                          : authStatus === "error"
                            ? "ERR!"
                            : pin.padEnd(4, "-")
                      }
                      height={26}
                      tone={authStatus === "error" ? "signal" : "default"}
                      signalChars={authStatus === "error" ? "ERR!" : ""}
                    />

                    {/* 4-dot visual PIN slots */}
                    <div className="flex items-center gap-3">
                      {[0, 1, 2, 3].map((slot) => {
                        const filled = slot < pin.length;
                        return (
                          <span
                            key={slot}
                            style={{
                              backgroundColor:
                                authStatus === "error"
                                  ? "var(--nth-signal)"
                                  : filled || authStatus === "unlocked"
                                    ? "var(--nth-ink)"
                                    : "transparent",
                              borderColor:
                                authStatus === "error"
                                  ? "var(--nth-signal)"
                                  : "var(--nth-border-strong)",
                            }}
                            className="h-3 w-3 rounded-full border transition-colors duration-150"
                          />
                        );
                      })}
                    </div>

                    {authStatus === "error" ? (
                      <div
                        role="alert"
                        aria-live="assertive"
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          color: "var(--nth-signal)",
                        }}
                        className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.1em] uppercase"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: "var(--nth-signal)" }}
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                        />
                        <span>
                          {isZh
                            ? "密码错误 · 演示口令 1024"
                            : "MISMATCH · DEMO PIN 1024"}
                        </span>
                      </div>
                    ) : (
                      <div
                        role="status"
                        aria-live="polite"
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          color: "var(--nth-ink-muted)",
                        }}
                        className="text-[10px] tracking-[0.1em] uppercase"
                      >
                        {authStatus === "unlocked"
                          ? isZh
                            ? "✓ 硬件内核已解锁"
                            : "✓ CORE VAULT UNLOCKED"
                          : isZh
                            ? "输入 4 位密码 (演示: 1024)"
                            : "ENTER 4-DIGIT PIN (DEMO: 1024)"}
                      </div>
                    )}
                  </div>

                  {/* 3x4 Tactile 48px Circular Keypad */}
                  <div className="mx-auto grid max-w-[260px] grid-cols-3 gap-2.5">
                    {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => handleDigit(d)}
                        style={{
                          fontFamily: "var(--nth-font-mono)",
                          backgroundColor: "var(--nth-surface-elevated)",
                          borderColor: "var(--nth-border)",
                          color: "var(--nth-ink)",
                        }}
                        className="nth-snap flex h-14 min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border text-lg font-medium hover:border-[var(--nth-border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                      >
                        {d}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setPin(DEMO_PIN);
                        setAuthStatus("unlocked");
                      }}
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        backgroundColor: "var(--nth-surface-subtle)",
                        borderColor: "var(--nth-border-dotted)",
                        color: "var(--nth-ink-secondary)",
                      }}
                      className="nth-snap flex h-14 min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border border-dotted text-[10px] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                    >
                      {isZh ? "一键" : "FILL"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDigit("0")}
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                        color: "var(--nth-ink)",
                      }}
                      className="nth-snap flex h-14 min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border text-lg font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                    >
                      0
                    </button>
                    <button
                      type="button"
                      aria-label={isZh ? "退格" : "Backspace"}
                      onClick={handleBackspace}
                      style={{
                        backgroundColor: "var(--nth-surface-elevated)",
                        borderColor: "var(--nth-border)",
                        color: "var(--nth-ink)",
                      }}
                      className="nth-snap flex h-14 min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                    >
                      <NothingIcon icon={Delete} size="md" />
                    </button>
                  </div>

                  {authStatus === "unlocked" ? (
                    <div className="flex justify-center">
                      <NothingButton
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setPin("");
                          setAuthStatus("locked");
                        }}
                      >
                        <NothingIcon icon={Lock} size="xs" />
                        <span>{isZh ? "重新锁定" : "RE-LOCK"}</span>
                      </NothingButton>
                    </div>
                  ) : null}
                </div>
              ) : (
                /* Hardware Passkey Device Pair Radar */
                <div className="space-y-5">
                  <div
                    style={{
                      backgroundColor: "var(--nth-bg)",
                      borderColor: "var(--nth-border-dotted)",
                    }}
                    className="flex flex-col items-center gap-4 rounded-[22px] border border-dotted p-6"
                  >
                    <div className="relative flex h-32 w-32 items-center justify-center">
                      <div
                        style={{ borderColor: "var(--nth-border-dotted)" }}
                        className={`absolute inset-0 rounded-full border border-dotted ${
                          pairState === "scanning" ? "nth-scan-tick" : ""
                        }`}
                      />
                      <div
                        style={{ borderColor: "var(--nth-border)" }}
                        className="absolute inset-4 rounded-full border"
                      />
                      <div
                        style={{
                          backgroundColor:
                            pairState === "paired"
                              ? "var(--nth-invert-bg)"
                              : "var(--nth-surface-elevated)",
                          color:
                            pairState === "paired"
                              ? "var(--nth-invert-ink)"
                              : "var(--nth-ink)",
                        }}
                        className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full"
                      >
                        {pairState === "paired" ? (
                          <NothingIcon icon={ShieldCheck} size="lg" />
                        ) : (
                          <DotMatrixIcon kind="lock" size={28} />
                        )}
                      </div>
                      {pairState !== "idle" ? (
                        <span
                          style={{ backgroundColor: "var(--nth-signal)" }}
                          className={`absolute top-2 right-5 h-2.5 w-2.5 rounded-full ${
                            pairState === "scanning" ? "nth-rec-blink" : ""
                          }`}
                        />
                      ) : null}
                    </div>

                    <div className="text-center">
                      <div
                        style={{ fontFamily: "var(--nth-font-mono)" }}
                        className="text-xs font-semibold tracking-[0.12em] uppercase"
                      >
                        UNIT // NTH-09-8841
                      </div>
                      <p
                        style={{ color: "var(--nth-ink-secondary)" }}
                        className="mt-1 text-xs"
                      >
                        {pairState === "paired"
                          ? isZh
                            ? "硬件通行密钥已完成端到端握手"
                            : "Hardware Passkey synced via BLE secure enclave"
                          : pairState === "scanning"
                            ? isZh
                              ? "正在扫描邻近硬件安全模块…"
                              : "Scanning nearby secure hardware module..."
                            : isZh
                              ? "靠近设备即可完成无密码单色密钥同步"
                              : "Hold near device for zero-password passkey sync"}
                      </p>
                    </div>

                    <div className="w-full max-w-[260px]">
                      <NothingInput
                        label={isZh ? "设备硬件编号" : "HARDWARE UNIT CODE"}
                        value={unitCode}
                        error={unitCodeError}
                        placeholder="NTH-09-8841"
                        onChange={(e) => {
                          setUnitCode(e.target.value.toUpperCase());
                          if (unitCodeError) setUnitCodeError(undefined);
                        }}
                      />
                    </div>

                    <NothingButton
                      variant={pairState === "paired" ? "outline" : "solid"}
                      size="lg"
                      loading={pairState === "scanning"}
                      onClick={triggerHardwarePair}
                    >
                      {pairState !== "scanning" ? (
                        <NothingIcon
                          icon={pairState === "paired" ? Check : KeyRound}
                          size="sm"
                        />
                      ) : null}
                      <span>
                        {pairState === "paired"
                          ? isZh
                            ? "已配对 · 断开"
                            : "PAIRED · DISCONNECT"
                          : pairState === "scanning"
                            ? isZh
                              ? "握手中..."
                              : "PAIRING..."
                            : isZh
                              ? "启动硬件配对"
                              : "PAIR PASSKEY"}
                      </span>
                    </NothingButton>
                  </div>
                </div>
              )}
            </div>

            <div
              style={{
                fontFamily: "var(--nth-font-mono)",
                color: "var(--nth-ink-muted)",
              }}
              className="nth-dot-divider flex items-center justify-between pt-3 text-[10px] uppercase"
            >
              <span className="inline-flex items-center gap-1.5">
                <NothingIcon icon={Smartphone} size="xs" />
                FIDO2 / WEBAUTHN
              </span>
              <span>SECURE ENCLAVE</span>
            </div>
          </NothingWidgetTile>

          {/* RIGHT: Mindful Focus Mode & Glyph Sound/Light Settings */}
          <div className="space-y-5 lg:col-span-7">
            {/* 1. Mindful Focus & Flip-to-Glyph */}
            <NothingWidgetTile className="p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <div
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px] tracking-[0.14em] uppercase"
                  >
                    01 // MINDFUL FOCUS & FLIP TO GLYPH
                  </div>
                  <h2 className="mt-0.5 text-base font-semibold">
                    {isZh ? "正念专注与翻转静音控制" : "Mindful Focus & Flip-to-Glyph"}
                  </h2>
                </div>
                <NothingIcon icon={Radio} size="md" className="text-[var(--nth-ink-muted)]" />
              </div>

              <div className="space-y-3">
                {[
                  {
                    title: isZh ? "翻转启动 Glyph (Flip to Glyph)" : "Flip to Glyph",
                    desc: isZh
                      ? "屏幕朝下放置时自动静音，仅通过背部光带传递核心提醒。"
                      : "Place screen-down to silence audio and route priority pings strictly to LEDs.",
                    checked: flipToGlyph,
                    onChange: setFlipToGlyph,
                  },
                  {
                    title: isZh ? "全局极简单色图标" : "Monochrome App Icons",
                    desc: isZh
                      ? "消除第三方应用图标高饱和色彩干扰，降低无意识解锁冲动。"
                      : "Desaturates third-party app tiles to curb compulsive screen checks.",
                    checked: monochromeIcons,
                    onChange: setMonochromeIcons,
                  },
                  {
                    title: isZh ? "仅允许重要提醒打断" : "Essential Notifications Only",
                    desc: isZh
                      ? "拦截全部营销推送，仅放行下方勾选的 Essential 规则。"
                      : "Suppresses routine noise and passes only Essential rules enabled below.",
                    checked: essentialOnly,
                    onChange: setEssentialOnly,
                  },
                ].map((item, idx) => (
                  <div
                    key={item.title}
                    className={`flex items-center justify-between gap-4 ${
                      idx > 0 ? "nth-dot-divider pt-3" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-medium">{item.title}</div>
                      <p
                        style={{ color: "var(--nth-ink-secondary)" }}
                        className="mt-0.5 text-xs leading-relaxed"
                      >
                        {item.desc}
                      </p>
                    </div>
                    <NothingHardwareToggle
                      checked={item.checked}
                      onChange={item.onChange}
                      ariaLabel={item.title}
                    />
                  </div>
                ))}
              </div>
            </NothingWidgetTile>

            {/* 2. Glyph Brightness, Bedtime Schedule & Essential Notification App Rules */}
            <NothingWidgetTile className="p-5 sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px] tracking-[0.14em] uppercase"
                  >
                    02 // GLYPH LUMINANCE & ESSENTIAL RULES
                  </div>
                  <h2 className="mt-0.5 text-base font-semibold">
                    {isZh ? "灯效亮度、睡眠日程与核心应用白名单" : "Brightness, Bedtime & Essential Rules"}
                  </h2>
                </div>
                <span
                  style={{
                    fontFamily: "var(--nth-font-mono)",
                    backgroundColor: "var(--nth-surface-elevated)",
                    borderColor: "var(--nth-border)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] uppercase"
                >
                  <span
                    style={{ backgroundColor: "var(--nth-signal)" }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                  {activeRuleCount}/{appRules.length} {isZh ? "已启用" : "ACTIVE"}
                </span>
              </div>

              {/* Brightness bar & live segmented LED preview */}
              <div
                style={{
                  backgroundColor: "var(--nth-bg)",
                  borderColor: "var(--nth-border)",
                }}
                className="space-y-3 rounded-[18px] border p-4"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    style={{ fontFamily: "var(--nth-font-mono)" }}
                    className="inline-flex items-center gap-1.5 uppercase"
                  >
                    <NothingIcon icon={Sliders} size="xs" />
                    {isZh ? "灯带发光强度" : "GLYPH BRIGHTNESS"}
                  </span>
                  <span
                    style={{ fontFamily: "var(--nth-font-mono)" }}
                    className="font-semibold tabular-nums"
                  >
                    {glyphBrightness}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={glyphBrightness}
                  onChange={(e) => setGlyphBrightness(Number(e.target.value))}
                  aria-label={isZh ? "调节 Glyph 发光亮度" : "Adjust Glyph brightness"}
                  style={{ accentColor: "var(--nth-signal)" }}
                  className="h-2 w-full cursor-pointer"
                />
                {/* 10-dot LED luminance bar */}
                <div className="flex items-center gap-1.5 pt-1">
                  {Array.from({ length: 10 }, (_, idx) => {
                    const lit = (idx + 1) * 10 <= glyphBrightness;
                    return (
                      <span
                        key={idx}
                        style={{
                          backgroundColor: lit
                            ? idx === 9
                              ? "var(--nth-signal)"
                              : "var(--nth-ink)"
                            : "var(--nth-led-dim)",
                        }}
                        className="h-2 flex-1 rounded-full transition-colors duration-150"
                      />
                    );
                  })}
                </div>
              </div>

              {/* Bedtime Schedule row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-dotted border-[var(--nth-border-dotted)] p-3.5">
                <div className="flex items-center gap-3">
                  <NothingIcon icon={Moon} size="md" />
                  <div>
                    <div className="text-sm font-medium">
                      {isZh ? "夜间睡眠免打扰日程" : "Bedtime Glyph Schedule"}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--nth-font-mono)",
                        color: "var(--nth-ink-muted)",
                      }}
                      className="text-[11px] uppercase tabular-nums"
                    >
                      23:00 → 07:00 // {bedtimeEnabled ? (isZh ? "自动熄灯" : "AUTO DIM") : isZh ? "已停用" : "DISABLED"}
                    </div>
                  </div>
                </div>
                <NothingHardwareToggle
                  checked={bedtimeEnabled}
                  onChange={setBedtimeEnabled}
                  ariaLabel={isZh ? "切换睡眠日程" : "Toggle bedtime schedule"}
                />
              </div>

              {/* Essential App Rules List */}
              <div className="mt-4 space-y-2">
                {appRules.map((rule) => (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => toggleAppRule(rule.id)}
                    style={{
                      backgroundColor: rule.enabled
                        ? "var(--nth-surface-elevated)"
                        : "transparent",
                      borderColor: rule.enabled
                        ? "var(--nth-border-strong)"
                        : "var(--nth-border)",
                    }}
                    className="nth-snap flex w-full cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nth-signal)]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        style={{
                          backgroundColor: rule.enabled
                            ? "var(--nth-invert-bg)"
                            : "var(--nth-surface-elevated)",
                          color: rule.enabled
                            ? "var(--nth-invert-ink)"
                            : "var(--nth-ink-secondary)",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      >
                        <NothingIcon icon={rule.icon} size="sm" />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {isZh ? rule.nameZh : rule.nameEn}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--nth-font-mono)",
                            color: "var(--nth-ink-muted)",
                          }}
                          className="truncate text-[10px] uppercase"
                        >
                          {isZh ? rule.zoneZh : rule.zoneEn}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        style={{
                          backgroundColor: rule.enabled
                            ? "var(--nth-signal)"
                            : "var(--nth-led-dim)",
                        }}
                        className="h-2.5 w-2.5 rounded-full"
                      />
                      <NothingIcon
                        icon={Bell}
                        size="xs"
                        className={
                          rule.enabled
                            ? "text-[var(--nth-ink)]"
                            : "text-[var(--nth-ink-muted)]"
                        }
                      />
                    </div>
                  </button>
                ))}
              </div>
            </NothingWidgetTile>

            {/* 3. Haptic & Mechanical Sound Feedback */}
            <NothingWidgetTile className="p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="min-w-0 flex-1 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <NothingIcon icon={Vibrate} size="sm" />
                      <span className="text-sm font-medium">
                        {isZh ? "X 轴线性马达机械微震" : "Linear Haptic Mechanical Detent"}
                      </span>
                    </div>
                    <NothingHardwareToggle
                      checked={hapticDetent}
                      onChange={setHapticDetent}
                      ariaLabel={isZh ? "切换线性马达震动" : "Toggle haptic detent"}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <NothingIcon icon={Volume2} size="sm" />
                      <span className="text-sm font-medium">
                        {isZh ? "复古点阵按键声效" : "Dot-Matrix Acoustic Click"}
                      </span>
                    </div>
                    <NothingHardwareToggle
                      checked={mechClickSound}
                      onChange={setMechClickSound}
                      ariaLabel={isZh ? "切换按键声效" : "Toggle mechanical click sound"}
                    />
                  </div>
                </div>

                <div className="flex flex-col items-start gap-1.5 sm:items-end">
                  <NothingButton
                    variant="outline"
                    shape="key"
                    size="lg"
                    onClick={() => setHapticPulseCount((c) => c + 1)}
                  >
                    <span
                      style={{
                        backgroundColor:
                          hapticPulseCount > 0
                            ? "var(--nth-signal)"
                            : "var(--nth-ink-muted)",
                      }}
                      className="h-2 w-2 rounded-full"
                    />
                    <span>{isZh ? "测试硬件触发" : "TEST DETENT"}</span>
                  </NothingButton>
                  <span
                    style={{
                      fontFamily: "var(--nth-font-mono)",
                      color: "var(--nth-ink-muted)",
                    }}
                    className="text-[10px] uppercase tabular-nums"
                  >
                    {hapticPulseCount > 0
                      ? isZh
                        ? `脉冲 #${hapticPulseCount} · X 轴线性马达触发`
                        : `PULSE #${hapticPulseCount} · X-AXIS HAPTIC`
                      : isZh
                        ? "按下感受微动卡点"
                        : "PRESS FOR FEEDBACK"}
                  </span>
                </div>
              </div>
            </NothingWidgetTile>
          </div>
        </div>
      </div>
    </div>
  );
}
