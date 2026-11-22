import * as React from "react";
import {
  Aperture,
  Check,
  Film,
  Flame,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import {
  FilmApertureMark,
  FilmBadge,
  FilmButton,
  FilmDateStamp,
  FilmDialTabs,
  FilmIcon,
  FilmSafelightSwitch,
  FilmToggle,
  type FilmStockId,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type DateFormatMode = "yymmdd" | "ddmmyy" | "off";

export default function AnalogFilmAuthAndSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  const [safelight, setSafelight] = React.useState(false);
  const [memberName, setMemberName] = React.useState(
    isZh ? "陈默 · 暗房会员 #048" : "Kenji Sato · Member #048"
  );
  const [lockerCode, setLockerCode] = React.useState("SLV-35MM-BAY14");
  const [pinCode, setPinCode] = React.useState("••••••");
  const [unlocked, setUnlocked] = React.useState(false);

  // Darkroom & Archive Preferences
  const [defaultStock, setDefaultStock] = React.useState<FilmStockId>("silver-400");
  const [dateFormat, setDateFormat] = React.useState<DateFormatMode>("yymmdd");
  const [grainOverlay, setGrainOverlay] = React.useState(true);
  const [autoGreaseTag, setAutoGreaseTag] = React.useState(true);
  const [agitationBeep, setAgitationBeep] = React.useState(true);

  React.useEffect(() => {
    setMemberName(isZh ? "陈默 · 暗房会员 #048" : "Kenji Sato · Member #048");
  }, [isZh]);

  const previewDate =
    dateFormat === "yymmdd" ? "'26 11 22" : dateFormat === "ddmmyy" ? "22 11 '26" : "STAMP OFF";

  const stockIso =
    defaultStock === "tungsten-800"
      ? "ISO 800"
      : defaultStock === "amber-200"
        ? "ISO 200"
        : defaultStock === "chrome-100"
          ? "ISO 100"
          : "ISO 400";

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    setUnlocked(true);
  };

  return (
    <div className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FilmBadge tone="amber">
                <FilmIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "暗房门禁与机背设定" : "DARKROOM KEYCARD & PREFS"}</span>
              </FilmBadge>
              <FilmBadge tone={unlocked ? "grease" : "muted"}>
                <FilmIcon icon={unlocked ? ShieldCheck : Aperture} size="xs" />
                <span>
                  {unlocked
                    ? isZh
                      ? "工位门禁已解锁"
                      : "BAY 14 UNLOCKED"
                    : isZh
                      ? "待刷卡签入"
                      : "LOCKED"}
                </span>
              </FilmBadge>
            </div>
            <FilmSafelightSwitch
              enabled={safelight}
              onToggle={() => setSafelight((s) => !s)}
              locale={locale}
            />
          </div>

          <h1 className="flm-display text-3xl font-bold text-[var(--flm-ink)] sm:text-4xl">
            {isZh ? "社区暗房会员签入与胶片机背偏好" : "Darkroom Member Sign-In & Bench Settings"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Member Keycard Login */}
          <section
            style={{
              borderColor: "var(--flm-rule-strong)",
              backgroundColor: "var(--flm-bg-surface)",
              borderRadius: "var(--flm-radius-sharp)",
            }}
            className="min-w-0 border p-6 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="flm-mono text-[10px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                  {isZh ? "01 · 暗房刷卡门禁" : "01 · LAB KEYCARD SIGN-IN"}
                </span>
                <h2 className="flm-display mt-1 text-xl font-bold text-[var(--flm-ink)]">
                  {isZh ? "激活暗房储物柜与放大机电源" : "Unlock Locker Bay & Enlarger Bench"}
                </h2>
              </div>
              <FilmApertureMark className="h-8 w-8 shrink-0 text-[var(--flm-ink)]" />
            </div>

            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <label
                  htmlFor="flm-member-name"
                  className="flm-mono mb-1.5 block text-[10px] uppercase text-[var(--flm-ink-muted)]"
                >
                  {isZh ? "摄影师署名与卡号" : "PHOTOGRAPHER NAME"}
                </label>
                <input
                  id="flm-member-name"
                  type="text"
                  value={memberName}
                  onChange={(e) => {
                    setMemberName(e.target.value);
                    setUnlocked(false);
                  }}
                  style={{
                    borderColor: "var(--flm-rule-strong)",
                    backgroundColor: "var(--flm-bg)",
                    color: "var(--flm-ink)",
                  }}
                  className="h-10 w-full rounded-[2px] border px-3 text-sm focus:border-[var(--flm-amber)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="flm-locker-id"
                  className="flm-mono mb-1.5 block text-[10px] uppercase text-[var(--flm-ink-muted)]"
                >
                  {isZh ? "暗房储物柜编码" : "DARKROOM LOCKER CODE"}
                </label>
                <input
                  id="flm-locker-id"
                  type="text"
                  value={lockerCode}
                  onChange={(e) => {
                    setLockerCode(e.target.value);
                    setUnlocked(false);
                  }}
                  style={{
                    borderColor: "var(--flm-rule-strong)",
                    backgroundColor: "var(--flm-bg)",
                    color: "var(--flm-ink)",
                  }}
                  className="flm-mono h-10 w-full rounded-[2px] border px-3 text-xs focus:border-[var(--flm-amber)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="flm-pin"
                  className="flm-mono mb-1.5 block text-[10px] uppercase text-[var(--flm-ink-muted)]"
                >
                  {isZh ? "暗房 6 位密码" : "6-DIGIT LAB ACCESS PIN"}
                </label>
                <input
                  id="flm-pin"
                  type="password"
                  value={pinCode}
                  onChange={(e) => {
                    setPinCode(e.target.value);
                    setUnlocked(false);
                  }}
                  style={{
                    borderColor: "var(--flm-rule-strong)",
                    backgroundColor: "var(--flm-bg)",
                    color: "var(--flm-ink)",
                  }}
                  className="flm-mono h-10 w-full rounded-[2px] border px-3 text-sm focus:border-[var(--flm-amber)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <FilmButton type="submit" variant="amber">
                  <FilmIcon icon={unlocked ? Check : UserCheck} size="xs" />
                  <span>
                    {unlocked
                      ? isZh
                        ? "已授权进入暗房"
                        : "Keycard Verified"
                      : isZh
                        ? "验卡签入暗房"
                        : "Verify & Enter Lab"}
                  </span>
                </FilmButton>
                {unlocked ? (
                  <FilmButton size="sm" variant="outline" onClick={() => setUnlocked(false)}>
                    <span>{isZh ? "锁定退出" : "Lock Bay"}</span>
                  </FilmButton>
                ) : null}
              </div>
            </form>

            {unlocked ? (
              <div
                style={{
                  borderColor: "var(--flm-amber)",
                  backgroundColor: "var(--flm-amber-soft)",
                  color: "var(--flm-ink)",
                }}
                className="flm-develop-reveal mt-5 rounded-[2px] border p-4 text-xs leading-relaxed"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--flm-amber-text)]">
                  <FilmIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${lockerCode} 已通电开启。药水池恒温 20.0°C，祝出片顺利。`
                      : `${lockerCode} energized. Chemistry bath steady at 20.0°C — ready to print.`}
                  </span>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Bench Preferences + Live 35mm DX Canister Lab Pass */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            {/* Bench & Quartz Date-Back Settings */}
            <section
              style={{
                borderColor: "var(--flm-rule-strong)",
                backgroundColor: "var(--flm-bg-surface)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="flm-mono text-[10px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                    {isZh ? "02 · 机背日期戳与冲扫偏好" : "02 · QUARTZ BACK & BENCH PREFS"}
                  </span>
                  <h2 className="flm-display mt-1 text-xl font-bold text-[var(--flm-ink)]">
                    {isZh ? "胶卷配方、日期戳与安全灯配置" : "Stock Profile, Date-Stamp & Lab Alerts"}
                  </h2>
                </div>
                <FilmIcon icon={SlidersHorizontal} size="md" className="text-[var(--flm-amber-text)]" />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flm-mono mb-1.5 text-[10px] uppercase text-[var(--flm-ink-muted)]">
                    {isZh ? "默认装卷乳剂" : "DEFAULT FILM STOCK"}
                  </div>
                  <FilmDialTabs
                    value={defaultStock}
                    onChange={setDefaultStock}
                    options={[
                      { value: "silver-400", label: "SILVER-400" },
                      { value: "amber-200", label: "AMBER-200" },
                      { value: "tungsten-800", label: "TUNGSTEN-800" },
                      { value: "chrome-100", label: "CHROME-100" },
                    ]}
                  />
                </div>

                <div>
                  <div className="flm-mono mb-1.5 text-[10px] uppercase text-[var(--flm-ink-muted)]">
                    {isZh ? "石英机背日期戳格式" : "QUARTZ LCD DATE-STAMP FORMAT"}
                  </div>
                  <FilmDialTabs
                    value={dateFormat}
                    onChange={setDateFormat}
                    options={[
                      { value: "yymmdd", label: "'26 11 22" },
                      { value: "ddmmyy", label: "22 11 '26" },
                      { value: "off", label: isZh ? "关闭日期戳" : "OFF" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--flm-rule)" }} className="divide-y border-t pt-2">
                  {[
                    {
                      title: isZh ? "自动启用 OC-1A 安全灯保护" : "Default OC-1A Safelight Mode",
                      desc: isZh
                        ? "切换至暗房红橙安全灯显色，避免相纸曝光走光。"
                        : "Illuminates controls in amber-crimson darkroom safelight.",
                      checked: safelight,
                      onChange: setSafelight,
                    },
                    {
                      title: isZh ? "接触印样银盐颗粒质感层" : "Silver-Halide Grain Overlay",
                      desc: isZh
                        ? "在底片灯箱预览中叠印微米级胶片银盐颗粒纹理。"
                        : "Applies tactile optical grain across backlit exposure frames.",
                      checked: grainOverlay,
                      onChange: setGrainOverlay,
                    },
                    {
                      title: isZh ? "红蜡笔选片自动同步放大单" : "Sync Grease Selects to Print Sheet",
                      desc: isZh
                        ? "圈选画幅后自动进入 8×10 暗房放印清单。"
                        : "Automatically queues grease-circled frames for 8×10 printing.",
                      checked: autoGreaseTag,
                      onChange: setAutoGreaseTag,
                    },
                    {
                      title: isZh ? "显影摇罐 60 秒节拍提醒" : "60-Second Agitation Pulse Cue",
                      desc: isZh
                        ? "药浴倒计时每逢整分钟闪烁提示 10 秒倒置搅拌。"
                        : "Flashes an agitation badge every 60s during film development.",
                      checked: agitationBeep,
                      onChange: setAgitationBeep,
                    },
                  ].map((pref) => (
                    <div
                      key={pref.title}
                      style={{ borderColor: "var(--flm-rule-faint)" }}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--flm-ink)]">{pref.title}</div>
                        <div className="mt-0.5 text-xs text-[var(--flm-ink-muted)]">{pref.desc}</div>
                      </div>
                      <FilmToggle
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Live 35mm DX-Coded Film Canister Member Pass */}
            <section
              style={{
                borderColor: "var(--flm-amber)",
                backgroundColor: "var(--flm-bg-strip)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="overflow-hidden border text-[#f0ede6]"
            >
              <div className="flm-sprocket-rail" aria-hidden="true" />
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <FilmIcon icon={Film} size="sm" className="text-[#ff844b]" />
                    <span className="flm-mono text-xs font-bold tracking-[0.14em] uppercase text-[#ff844b]">
                      SILVERLAB 35 · DX LAB PASS
                    </span>
                  </div>
                  <FilmDateStamp date={previewDate} onDarkPlate />
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-b border-[#32302b] py-3.5 sm:grid-cols-12 sm:items-center">
                  <div className="min-w-0 sm:col-span-8">
                    <div className="flm-mono text-[10px] uppercase text-[#a19b90]">
                      {isZh ? "持卡会员" : "LAB MEMBER"}
                    </div>
                    <div className="flm-display truncate text-lg font-bold text-[#f5f3ee]">
                      {memberName || (isZh ? "未署名会员" : "Lab Member")}
                    </div>
                    <div className="flm-mono mt-1 text-[11px] text-[#cdc8be]">
                      {lockerCode} · {defaultStock.toUpperCase()} ({stockIso})
                    </div>
                  </div>

                  {/* Clean-Room Silver DX Contact Grid Pattern */}
                  <div className="min-w-0 sm:col-span-4 sm:justify-self-end">
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-6 gap-1 rounded-[2px] border border-[#534f47] bg-[#1a1917] p-1.5"
                    >
                      {[1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1].map((cell, idx) => (
                        <span
                          key={idx}
                          className="block h-3.5 w-3.5 min-w-0 rounded-[1px]"
                          style={{
                            backgroundColor: cell ? "#d4cec2" : "#10100f",
                          }}
                        />
                      ))}
                    </div>
                    <div className="flm-mono mt-1 text-center text-[9px] text-[#a19b90]">
                      DX · 36 EXP
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#a19b90]">
                  <span className="flm-mono inline-flex items-center gap-1.5">
                    <FilmIcon icon={Flame} size="xs" className="text-[#ff844b]" />
                    <span>
                      {safelight
                        ? isZh
                          ? "OC-1A 安全灯开启"
                          : "OC-1A SAFELIGHT ON"
                        : isZh
                          ? "标准看片白光"
                          : "STANDARD LIGHTBOX"}
                    </span>
                  </span>
                  <span className="flm-mono text-[#ff844b]">
                    {grainOverlay ? "GRAIN ON" : "CLEAN SCAN"} · {agitationBeep ? "60S CUE" : "MANUAL"}
                  </span>
                </div>
              </div>
              <div className="flm-sprocket-rail" aria-hidden="true" />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
