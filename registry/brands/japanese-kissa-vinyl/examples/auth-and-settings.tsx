import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  KsaBadge,
  KsaButton,
  KsaIcon,
  KsaInput,
  KsaObiSwitcher,
  KsaSleeveCard,
  KsaToggle,
  KsaVinylMark,
  ksaObiClass,
  type KsaLocale,
  type KsaObiTone,
} from "../primitives";

export default function JapaneseKissaVinylAuthAndSettings({
  locale = "zh",
}: {
  locale?: KsaLocale;
}) {
  const isZh = locale === "zh";
  const [obiTone, setObiTone] = React.useState<KsaObiTone>("amber");
  const [memberName, setMemberName] = React.useState("A. Takahashi");
  const [passCode, setPassCode] = React.useState("KSA74-JINBO-08");
  const [passError, setPassError] = React.useState<string | undefined>(undefined);
  const [admitted, setAdmitted] = React.useState(false);

  const [platterMotion, setPlatterMotion] = React.useState(true);
  const [tubeGlow, setTubeGlow] = React.useState(true);
  const [verticalObi, setVerticalObi] = React.useState(true);
  const [ragPaperDaylight, setRagPaperDaylight] = React.useState(true);

  const handleAdmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = passCode.trim();
    if (!trimmed.startsWith("KSA74-") || trimmed.length < 10) {
      setAdmitted(false);
      setPassError(
        isZh
          ? "常客聆听卡无效：必须以 KSA74- 开头且长度不少于 10 位。"
          : "Invalid listener pass: must begin with KSA74- and be at least 10 characters."
      );
      return;
    }
    setPassError(undefined);
    setAdmitted(true);
  };

  const salonConfig = JSON.stringify(
    {
      salon: "KISSA HIBIKI (KSA-74)",
      listener: memberName.trim() || "A. Takahashi",
      obiAccent: obiTone === "amber" ? "vacuum-tube-amber" : "aizome-indigo",
      turntableSpin: platterMotion,
      vacuumTubeWarmth: tubeGlow,
      verticalObiBands: verticalObi,
      ragPaperLightMode: ragPaperDaylight,
    },
    null,
    2
  );

  return (
    <div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <KsaSleeveCard active>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <KsaVinylMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="ksa-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ksa-obi-text)] uppercase">
                  KISSA HIBIKI · LISTENER PASS & BIAS CALIBRATION
                </div>
                <h1 className="ksa-display text-[22px] font-bold text-[var(--ksa-ink)] sm:text-[26px]">
                  {isZh ? "常客聆听席卡与胆机声学偏好" : "Listener Pass & Tube Bias Settings"}
                </h1>
              </div>
            </div>
            <KsaObiSwitcher tone={obiTone} onChange={setObiTone} locale={locale} />
          </div>
        </KsaSleeveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Regular Listener Card Verification */}
          <div className="min-w-0 lg:col-span-6">
            <KsaSleeveCard
              active={admitted}
              obiLabel={verticalObi ? (isZh ? "常客席位證 · 帯" : "MEMBER PASS · OBI") : undefined}
              obiCode={verticalObi ? "KSA-74" : undefined}
              obiTone="indigo"
            >
              <form onSubmit={handleAdmit} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <KsaIcon icon={KeyRound} size="sm" className="text-[var(--ksa-obi-text)]" />
                    <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                      {isZh ? "晚间吧台常客核验" : "Evening Counter Check-In"}
                    </h2>
                  </div>
                  <KsaBadge tone={admitted ? "moss" : "muted"}>
                    {admitted ? (isZh ? "已入座" : "SEATED") : isZh ? "待核验" : "PENDING"}
                  </KsaBadge>
                </div>

                <KsaInput
                  id="ksa-member-name"
                  label={isZh ? "常客姓名 / 署名" : "Listener Signature"}
                  value={memberName}
                  onChange={(e) => setMemberName(e.target.value)}
                  helper={
                    isZh ? "印刻于晚间点播单与个人听音手账" : "Printed onto vinyl request slips"
                  }
                />

                <KsaInput
                  id="ksa-pass-code"
                  label={isZh ? "常客聆听卡号（KSA74-*）" : "Kissa Listener Pass (KSA74-*)"}
                  value={passCode}
                  onChange={(e) => {
                    setPassCode(e.target.value);
                    if (passError) setPassError(undefined);
                  }}
                  error={passError}
                  helper={
                    isZh
                      ? "修改前缀可验证无障碍朱砂红告警，或点击示范一键填入。"
                      : "Alter prefix to preview accessible vermilion alerts, or fill a valid pass."
                  }
                />

                {admitted ? (
                  <div className="ksa-plinth flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--ksa-moss-text)]">
                    <KsaIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `欢迎归来，${memberName}。3 号木吧台听音位与深焙手冲已备妥。`
                        : `Welcome back, ${memberName}. Counter seat #3 and nel-drip roast are ready.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <KsaButton type="submit" variant="primary">
                    <KsaIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验席卡入座" : "Verify & Take Seat"}</span>
                  </KsaButton>
                  <KsaButton
                    variant="outline"
                    onClick={() => {
                      setPassCode("KSA74-SHOWA-49");
                      setPassError(undefined);
                      setAdmitted(true);
                    }}
                  >
                    {isZh ? "填入示范席卡" : "Fill Demo Pass"}
                  </KsaButton>
                  <KsaButton
                    variant="ghost"
                    onClick={() => {
                      setPassCode("GUEST-01");
                      setAdmitted(false);
                      setPassError(
                        isZh
                          ? "常客聆听卡无效：必须以 KSA74- 开头且长度不少于 10 位。"
                          : "Invalid listener pass: must begin with KSA74- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "测试报错态" : "Test Alert"}
                  </KsaButton>
                </div>
              </form>
            </KsaSleeveCard>
          </div>

          {/* Right: Tube Audio & Obi Preferences + Live JSON */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <KsaSleeveCard>
              <div className="mb-3 flex items-center gap-2">
                <KsaIcon icon={Sliders} size="sm" className="text-[var(--ksa-indigo-text)]" />
                <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                  {isZh ? "聆听室质感与唱机偏好" : "Listening Room & Turntable Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--ksa-border-faint)]">
                <KsaToggle
                  checked={platterMotion}
                  onChange={setPlatterMotion}
                  label={isZh ? "33⅓ / 45 RPM 唱盘旋转" : "33⅓ / 45 RPM Platter Motion"}
                  description={
                    isZh
                      ? "在系统开启减弱动效时自动静止以护眼。"
                      : "Automatically pauses platter spin when prefers-reduced-motion is active."
                  }
                />
                <KsaToggle
                  checked={tubeGlow}
                  onChange={setTubeGlow}
                  label={isZh ? "真空管琥珀余温光晕" : "Vacuum-Tube Amber Warmth"}
                  description={
                    isZh
                      ? "在激活唱片卡片边缘投射柔和灯丝暖光。"
                      : "Adds soft tungsten-amber filament halo around active sleeve modules."
                  }
                />
                <KsaToggle
                  checked={verticalObi}
                  onChange={setVerticalObi}
                  label={isZh ? "竖排日/中/拉丁侧标带（帯）" : "Vertical Bilingual Obi Bands"}
                  description={
                    isZh
                      ? "保留传统日版唱片封套左侧蓝染竖排书腰。"
                      : "Display traditional Japanese vertical paper obi strip along card spines."
                  }
                />
                <KsaToggle
                  checked={ragPaperDaylight}
                  onChange={setRagPaperDaylight}
                  label={isZh ? "米白棉纸内页昼间模式" : "Cream Rag-Paper Light Sync"}
                  description={
                    isZh
                      ? "浅色极性自动映射为米白宣棉纸与深蓝染靛青。"
                      : "Maps light polarity cleanly to cream liner-note rag paper and deep aizome indigo."
                  }
                />
              </div>
            </KsaSleeveCard>

            <KsaSleeveCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="ksa-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ksa-ink-muted)] uppercase">
                  <KsaIcon icon={Terminal} size="xs" className="text-[var(--ksa-obi-text)]" />
                  <span>kissa-hibiki.acoustic.json</span>
                </span>
                <KsaBadge tone="indigo">LIVE JSON</KsaBadge>
              </div>
              <div className="ksa-recess overflow-x-auto p-3">
                <pre className="ksa-mono text-[11.5px] leading-[1.65] text-[var(--ksa-ink-sub)]">
                  {salonConfig}
                </pre>
              </div>
            </KsaSleeveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
