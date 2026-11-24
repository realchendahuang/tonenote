import {
  Check,
  KeyRound,
  Lock,
  LockOpen,
  ShieldCheck,
  Sliders,
  Sparkles,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  SkmButton,
  SkmChromeToggle,
  SkmCraftMark,
  SkmFaderSlider,
  SkmGlassWell,
  SkmIcon,
  SkmInput,
  SkmJewelLed,
  SkmScrewHead,
  type SkmLocale,
} from "../primitives";

const TARGET_CODE = [4, 2, 7] as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function SkeuomorphismAuthSettingsExample({
  locale = "zh",
}: {
  locale?: SkmLocale;
}) {
  const isZh = locale === "zh";

  // Brushed-Steel Safe / 3-Tumbler Brass Combination Lock State
  const [tumblers, setTumblers] = React.useState<[number, number, number]>([4, 1, 7]);
  const [operatorId, setOperatorId] = React.useState("atelier-030@craftdesk.io");
  const [operatorError, setOperatorError] = React.useState<string | null>(null);
  const [vaultUnlocked, setVaultUnlocked] = React.useState(false);
  const [unlocking, setUnlocking] = React.useState(false);
  const [lockMessage, setLockMessage] = React.useState<string | null>(null);
  const [lockHasError, setLockHasError] = React.useState(false);

  // Physical Rack Toggle Preferences State
  const [hapticDetent, setHapticDetent] = React.useState(true);
  const [ruledMargins, setRuledMargins] = React.useState(true);
  const [leatherStitch, setLeatherStitch] = React.useState(true);
  const [tubeBacklight, setTubeBacklight] = React.useState(true);
  const [autoRelock, setAutoRelock] = React.useState(false);

  // Calibrated Rack Faders
  const [glossLevel, setGlossLevel] = React.useState(76);
  const [knobTorque, setKnobTorque] = React.useState(62);

  const codeMatches =
    tumblers[0] === TARGET_CODE[0] &&
    tumblers[1] === TARGET_CODE[1] &&
    tumblers[2] === TARGET_CODE[2];

  const stepTumbler = (index: 0 | 1 | 2, delta: number) => {
    setVaultUnlocked(false);
    setLockMessage(null);
    setLockHasError(false);
    setTumblers((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[index] = (next[index] + delta + 10) % 10;
      return next;
    });
  };

  const handleVaultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unlocking) return;
    if (vaultUnlocked) {
      setVaultUnlocked(false);
      setLockHasError(false);
      setLockMessage(isZh ? "黄铜锁舌已重新落锁。" : "Brass deadbolt engaged and locked.");
      return;
    }

    const trimmedEmail = operatorId.trim();
    if (!EMAIL_RE.test(trimmedEmail)) {
      const msg = isZh
        ? "请输入有效的工坊技师邮箱（例如 atelier-030@craftdesk.io）。"
        : "Enter a valid studio email address (e.g. atelier-030@craftdesk.io).";
      setOperatorError(msg);
      setLockHasError(true);
      setLockMessage(
        isZh
          ? "身份核验未通过：技师邮箱格式无效，锁芯拒绝释放。"
          : "Verification rejected: invalid craftsman email format."
      );
      return;
    }
    setOperatorError(null);

    if (!codeMatches) {
      setLockHasError(true);
      setLockMessage(
        isZh
          ? "密码未对齐：请拨动黄铜拨轮至 4 - 2 - 7 后开启。"
          : "Pin mismatch: align brass tumblers to 4 - 2 - 7 to release bolt."
      );
      return;
    }

    setUnlocking(true);
    setLockHasError(false);
    setLockMessage(
      isZh
        ? "正在校对黄铜弹子与技师铭牌凭证……"
        : "Verifying brass tumblers and badge credentials..."
    );
    window.setTimeout(() => {
      setUnlocking(false);
      setVaultUnlocked(true);
      setLockHasError(false);
      setLockMessage(
        isZh
          ? `3 组黄铜弹子已对齐，欢迎技师 ${trimmedEmail} 进入精钢保险库。`
          : `All 3 brass tumblers aligned — welcome ${trimmedEmail}, vault unlocked.`
      );
    }, 420);
  };

  const activeToggleCount = [
    hapticDetent,
    ruledMargins,
    leatherStitch,
    tubeBacklight,
    autoRelock,
  ].filter(Boolean).length;

  const estimatedWatts = (8.4 + activeToggleCount * 2.1 + glossLevel * 0.04).toFixed(1);

  return (
    <div className="skm-desk min-h-screen w-full min-w-0 overflow-x-hidden px-3 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Stitched Saddle Leather Vault Status Banner */}
        <header className="skm-leather rounded-[15px] p-1.5">
          <div className="skm-leather-stitch flex flex-wrap items-center justify-between gap-3 rounded-[11px] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <SkmCraftMark className="h-7 w-7 shrink-0 text-[var(--skm-brass-hi)]" />
              <div className="min-w-0">
                <h1
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-leather-deboss truncate text-base font-extrabold tracking-tight sm:text-lg"
                >
                  {isZh
                    ? "精钢保险柜鉴权 & 物理机架偏好设置"
                    : "Brushed-Steel Vault Auth & Physical Rack Settings"}
                </h1>
                <div
                  style={{ fontFamily: "var(--skm-font-mono)" }}
                  className="truncate text-[10px] tracking-[0.12em] text-[var(--skm-leather-ink-muted)] uppercase"
                >
                  {isZh
                    ? "黄铜机械密码轮 · 镀铬物理拨杆"
                    : "BRASS COMBINATION TUMBLERS · CHROME RACK TOGGLES"}
                </div>
              </div>
            </div>

            <span
              style={{ fontFamily: "var(--skm-font-mono)" }}
              className="inline-flex items-center gap-2 rounded-[8px] border border-white/15 bg-black/35 px-3 py-1.5 text-[11px] font-bold text-[var(--skm-leather-ink)]"
            >
              <SkmJewelLed tone={vaultUnlocked ? "emerald" : "ruby"} pulse size="sm" />
              {vaultUnlocked
                ? isZh
                  ? "保险柜已开启"
                  : "VAULT OPEN"
                : isZh
                  ? "机械落锁状态"
                  : "BOLT LOCKED"}
            </span>
          </div>
        </header>

        {/* Main 2-Column Hardware Security & Rack Preferences Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Brushed-Steel Safe & Brass Combination Dial Auth */}
          <section className="skm-steel min-w-0 rounded-[16px] p-4 sm:p-6 lg:col-span-6">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-black/15 pb-3">
              <div className="flex items-center gap-2">
                <SkmScrewHead finish="steel" angle={20} />
                <h2
                  style={{ fontFamily: "var(--skm-font-display)" }}
                  className="skm-letterpress text-base font-bold sm:text-lg"
                >
                  {isZh ? "黄铜密码轮保险柜登录" : "Brass Combination Safe Sign-In"}
                </h2>
              </div>
              <SkmScrewHead finish="steel" angle={140} />
            </div>

            {/* Recessed Smoked-Glass Bolt & Jewel Window */}
            <SkmGlassWell
              title={isZh ? "嵌入式金库锁芯视窗" : "RECESSED VAULT BOLT MONITOR"}
              status={
                vaultUnlocked
                  ? isZh
                    ? "已解锁"
                    : "RELEASED"
                  : codeMatches
                    ? isZh
                      ? "弹子对齐"
                      : "ALIGNED"
                    : isZh
                      ? "锁定中"
                      : "ENGAGED"
              }
              tone={vaultUnlocked ? "emerald" : codeMatches ? "amber" : "ruby"}
              pulse
              className="mb-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                      vaultUnlocked
                        ? "border-[var(--skm-emerald)] bg-[rgba(38,184,100,0.18)] text-[var(--skm-emerald)]"
                        : "border-[var(--skm-amber)]/40 bg-[var(--skm-glass-chip-bg)] text-[var(--skm-amber)]"
                    }`}
                  >
                    <SkmIcon icon={vaultUnlocked ? LockOpen : Lock} size="md" depth="none" />
                  </div>
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="text-sm font-bold tracking-[0.22em] text-[var(--skm-glass-gold)] tabular-nums"
                    >
                      {tumblers[0]} - {tumblers[1]} - {tumblers[2]}
                    </div>
                    <div className="text-[11px] text-[var(--skm-glass-ink-muted)]">
                      {isZh ? "默认演示金库组合：4 - 2 - 7" : "Demo vault code: 4 - 2 - 7"}
                    </div>
                  </div>
                </div>

                {/* Moving Brass Deadbolt Visual */}
                <div className="flex items-center gap-1.5">
                  <div className="h-3 w-16 overflow-hidden rounded-full border border-white/15 bg-black/60 p-[2px]">
                    <div
                      style={{
                        transform: vaultUnlocked ? "translateX(-48%)" : "translateX(0%)",
                        background: "linear-gradient(90deg, #8d631e 0%, #f1d38a 52%, #b98732 100%)",
                        transition: "transform 280ms var(--skm-ease-spring)",
                      }}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                </div>
              </div>
            </SkmGlassWell>

            <form onSubmit={handleVaultSubmit} className="space-y-5">
              {/* 3-Tumbler Knurled Brass Combination Dial */}
              <div className="skm-steel-inset space-y-3 rounded-[12px] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
                  >
                    {isZh ? "三组滚花黄铜密码拨轮" : "3-TUMBLER KNURLED BRASS WHEELS"}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTumblers([4, 2, 7]);
                      setLockMessage(
                        isZh
                          ? "已自动拨至 4-2-7，点击下方开锁！"
                          : "Code 4-2-7 aligned — press Unlock!"
                      );
                    }}
                    className="cursor-pointer text-[11px] font-bold text-[var(--skm-amber-ink)] underline underline-offset-2 hover:opacity-80"
                  >
                    {isZh ? "一键拨至 4-2-7" : "Align 4-2-7"}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {([0, 1, 2] as const).map((idx) => {
                    const matched = tumblers[idx] === TARGET_CODE[idx];
                    return (
                      <div
                        key={idx}
                        className="flex min-w-0 flex-col items-center gap-2 rounded-[10px] border border-black/25 bg-black/15 p-2.5"
                      >
                        <SkmButton
                          size="sm"
                          variant="steel"
                          onClick={() => stepTumbler(idx, 1)}
                          aria-label={`Dial ${idx + 1} up`}
                          className="w-full"
                        >
                          +
                        </SkmButton>

                        {/* Knurled Brass Tumbler Drum */}
                        <button
                          type="button"
                          onClick={() => stepTumbler(idx, 1)}
                          style={{
                            background:
                              "linear-gradient(180deg, #8d631e 0%, #f1d38a 38%, #c9973e 68%, #6d4a11 100%)",
                            boxShadow:
                              "inset 0 2px 3px rgba(255,250,226,0.68), inset 0 -3px 5px rgba(52,30,4,0.68), 0 3px 6px rgba(0,0,0,0.38)",
                          }}
                          className="flex h-14 w-full cursor-pointer flex-col items-center justify-center rounded-[8px] border border-[var(--skm-brass-border)] text-[var(--skm-brass-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)]"
                        >
                          <span
                            style={{ fontFamily: "var(--skm-font-mono)" }}
                            className="text-2xl font-extrabold tabular-nums"
                          >
                            {tumblers[idx]}
                          </span>
                        </button>

                        <SkmButton
                          size="sm"
                          variant="steel"
                          onClick={() => stepTumbler(idx, -1)}
                          aria-label={`Dial ${idx + 1} down`}
                          className="w-full"
                        >
                          -
                        </SkmButton>

                        <div className="flex items-center gap-1">
                          <SkmJewelLed tone={matched ? "emerald" : "off"} size="xs" />
                          <span
                            style={{ fontFamily: "var(--skm-font-mono)" }}
                            className="skm-letterpress-muted text-[9px] font-bold"
                          >
                            PIN {idx + 1}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Operator Identifier Recessed Input */}
              <SkmInput
                id="skm-operator-id"
                type="email"
                label={isZh ? "工坊技师铭牌邮箱" : "Craftsman Badge Email"}
                value={operatorId}
                onChange={(e) => {
                  setOperatorId(e.target.value);
                  if (operatorError) setOperatorError(null);
                  if (lockHasError) {
                    setLockHasError(false);
                    setLockMessage(null);
                  }
                }}
                leadingIcon={<KeyRound size={15} className="text-[var(--skm-amber)]" />}
                placeholder="atelier-030@craftdesk.io"
                error={operatorError}
              />

              {lockMessage ? (
                <div
                  role={lockHasError ? "alert" : "status"}
                  aria-live={lockHasError ? "assertive" : "polite"}
                  className={`skm-paper flex items-center gap-2 rounded-[9px] px-3.5 py-2.5 text-xs font-semibold ${
                    lockHasError
                      ? "border-[var(--skm-ruby)] text-[var(--skm-ruby-ink)]"
                      : vaultUnlocked
                        ? "text-[var(--skm-emerald-ink)]"
                        : "text-[var(--skm-amber-ink)]"
                  }`}
                >
                  <SkmIcon icon={vaultUnlocked ? Check : ShieldCheck} size="xs" depth="none" />
                  <span>{lockMessage}</span>
                </div>
              ) : null}

              {/* Heavy Glossy / Brass Vault Unlock Lever */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <SkmButton
                  type="submit"
                  variant={vaultUnlocked ? "gloss" : "brass"}
                  size="lg"
                  loading={unlocking}
                  led={vaultUnlocked ? "emerald" : codeMatches ? "amber" : "ruby"}
                  className="flex-1"
                >
                  {!unlocking ? (
                    <SkmIcon icon={vaultUnlocked ? Lock : LockOpen} size="sm" depth="none" />
                  ) : null}
                  {unlocking
                    ? isZh
                      ? "正在校验锁芯与铭牌…"
                      : "Verifying Tumblers…"
                    : vaultUnlocked
                      ? isZh
                        ? "重新落锁精钢保险柜"
                        : "Re-Lock Steel Vault"
                      : isZh
                        ? "拉动锁杆 · 解锁保险柜"
                        : "Release Deadbolt & Unlock"}
                </SkmButton>
              </div>
            </form>

            <div className="mt-5 flex items-center justify-between border-t border-black/15 pt-3">
              <SkmScrewHead finish="steel" angle={65} />
              <span
                style={{ fontFamily: "var(--skm-font-mono)" }}
                className="skm-letterpress-muted text-[10px] font-bold tracking-[0.12em] uppercase"
              >
                CHASSIS SERIAL · SKM-030-VAULT
              </span>
              <SkmScrewHead finish="steel" angle={12} />
            </div>
          </section>

          {/* RIGHT: Physical Rack Toggle Preferences framed in Stitched Leather + Steel */}
          <section className="skm-leather min-w-0 rounded-[16px] p-2 lg:col-span-6">
            <div className="skm-leather-stitch h-full rounded-[12px] p-3 sm:p-4">
              <div className="skm-steel flex h-full flex-col justify-between gap-5 rounded-[12px] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-3">
                  <div className="flex items-center gap-2">
                    <SkmIcon icon={Wrench} size="sm" depth="embossed" />
                    <h2
                      style={{ fontFamily: "var(--skm-font-display)" }}
                      className="skm-letterpress text-base font-bold sm:text-lg"
                    >
                      {isZh ? "物理机架镀铬开关偏好" : "Physical Rack Toggle Preferences"}
                    </h2>
                  </div>
                  <SkmScrewHead finish="brass" angle={44} />
                </div>

                {/* 5 Realistic Chrome Flip Switches */}
                <div className="skm-steel-inset space-y-4 rounded-[12px] p-4">
                  <SkmChromeToggle
                    checked={hapticDetent}
                    onChange={setHapticDetent}
                    label={isZh ? "机械棘轮触觉反馈" : "Mechanical Detent Haptics"}
                    subLabel={
                      isZh
                        ? "旋钮与拨杆切换时触发配重弹簧阻尼"
                        : "Weighted spring settle on rotary & flip controls"
                    }
                    tone="emerald"
                  />
                  <SkmChromeToggle
                    checked={ruledMargins}
                    onChange={setRuledMargins}
                    label={isZh ? "棉纸双红页边标线" : "Double Crimson Margin Lines"}
                    subLabel={
                      isZh
                        ? "在手账与任务账页保留经典红线边栏"
                        : "Keep archival twin crimson rules on stationery"
                    }
                    tone="amber"
                  />
                  <SkmChromeToggle
                    checked={leatherStitch}
                    onChange={setLeatherStitch}
                    label={isZh ? "鞍革双股虚线缝线" : "Saddle-Leather Cream Stitching"}
                    subLabel={
                      isZh
                        ? "启用工坊标准鞍革外框与米白双股针脚饰边"
                        : "Enable hand-stitched saddle-leather frame & burnished trim"
                    }
                    tone="emerald"
                  />
                  <SkmChromeToggle
                    checked={tubeBacklight}
                    onChange={setTubeBacklight}
                    label={isZh ? "模拟表盘暖琥珀背光" : "Warm Amber Analog Backlight"}
                    subLabel={
                      isZh
                        ? "启用嵌入式玻璃槽宝石呼吸灯丝效果"
                        : "Illuminates jewel LEDs & VU needle glow"
                    }
                    tone="amber"
                  />
                  <SkmChromeToggle
                    checked={autoRelock}
                    onChange={setAutoRelock}
                    label={isZh ? "离席自动落锁金库" : "Auto-Latch Vault Deadbolt"}
                    subLabel={
                      isZh
                        ? "闲置 5 分钟后自动复位黄铜密码拨轮"
                        : "Resets brass combination wheels after 5m idle"
                    }
                    tone="emerald"
                  />
                </div>

                {/* Calibrated Rack Faders */}
                <div className="skm-steel-inset space-y-4 rounded-[12px] p-4">
                  <div className="flex items-center gap-1.5">
                    <SkmIcon icon={Sliders} size="xs" depth="embossed" />
                    <span
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="skm-letterpress-muted text-[10px] font-bold tracking-[0.14em] uppercase"
                    >
                      {isZh ? "材质光学与阻尼推子" : "OPTICS & TORQUE FADERS"}
                    </span>
                  </div>
                  <SkmFaderSlider
                    label={isZh ? "镜面高光反射强度" : "Specular Gloss Intensity"}
                    value={glossLevel}
                    onChange={setGlossLevel}
                    valueDisplay={`${glossLevel}%`}
                    tone="amber"
                  />
                  <SkmFaderSlider
                    label={isZh ? "黄铜旋钮转动阻尼" : "Brass Knob Damping Torque"}
                    value={knobTorque}
                    onChange={setKnobTorque}
                    valueDisplay={`${knobTorque} mN·m`}
                    tone="emerald"
                  />
                </div>

                {/* Live Recessed Glass Rack Telemetry Summary */}
                <SkmGlassWell
                  title={isZh ? "机架运行功耗与配置摘要" : "LIVE RACK CONFIGURATION READOUT"}
                  status={`${activeToggleCount}/5 ON`}
                  tone={tubeBacklight ? "amber" : "emerald"}
                  pulse={tubeBacklight}
                >
                  <div
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="grid grid-cols-3 gap-2 text-center"
                  >
                    <div className="min-w-0 rounded-[6px] border border-white/10 bg-black/40 p-2">
                      <div className="text-[9px] text-[var(--skm-glass-ink-muted)]">POWER</div>
                      <div className="mt-0.5 text-xs font-bold text-[var(--skm-amber)] tabular-nums">
                        {estimatedWatts}W
                      </div>
                    </div>
                    <div className="min-w-0 rounded-[6px] border border-white/10 bg-black/40 p-2">
                      <div className="text-[9px] text-[var(--skm-glass-ink-muted)]">GLOSS</div>
                      <div className="mt-0.5 text-xs font-bold text-[var(--skm-emerald)] tabular-nums">
                        {glossLevel}%
                      </div>
                    </div>
                    <div className="min-w-0 rounded-[6px] border border-white/10 bg-black/40 p-2">
                      <div className="text-[9px] text-[var(--skm-glass-ink-muted)]">TORQUE</div>
                      <div className="mt-0.5 text-xs font-bold text-[var(--skm-glass-ink)] tabular-nums">
                        {knobTorque}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[var(--skm-glass-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles size={12} className="text-[var(--skm-amber)]" />
                      {isZh ? "所有开关均已实时生效" : "All hardware toggles active live"}
                    </span>
                    <span className="text-[var(--skm-emerald)]">OK</span>
                  </div>
                </SkmGlassWell>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
