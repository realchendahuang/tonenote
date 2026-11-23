import {
  AlertCircle,
  Check,
  Disc,
  KeyRound,
  Lock,
  Orbit,
  Radio,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  CstBadge,
  CstButton,
  CstChassisPanel,
  CstFlipSwitch,
  CstIcon,
  CstInput,
  CstLed,
  CstOrbitMark,
  CstTabs,
  type CstLocale,
} from "../primitives";

type BaudRate = "1200" | "4800" | "9600" | "19200";

interface AuthErrors {
  email?: string;
  badgeId?: string;
  passcode?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BADGE_RE = /^ORB-[A-Z0-9-]{4,}$/i;

export default function CassetteFuturismAuthAndSettings({ locale = "zh" }: { locale?: CstLocale }) {
  const isZh = locale === "zh";

  const [engineerName, setEngineerName] = React.useState(
    isZh ? "林启明 · 飞行系统工程师" : "Elena Vance · Flight Systems Engineer"
  );
  const [email, setEmail] = React.useState("e.vance@orbit7.aero");
  const [badgeId, setBadgeId] = React.useState("ORB-0714");
  const [passcode, setPasscode] = React.useState("");
  const [errors, setErrors] = React.useState<AuthErrors>({});
  const [authorizing, setAuthorizing] = React.useState(false);
  const [authorized, setAuthorized] = React.useState(false);

  // Physical Switchboard Preferences
  const [phosphorAmber, setPhosphorAmber] = React.useState(true);
  const [autoRewind, setAutoRewind] = React.useState(true);
  const [relayClickAudio, setRelayClickAudio] = React.useState(true);
  const [parityLock, setParityLock] = React.useState(true);
  const [baudRate, setBaudRate] = React.useState<BaudRate>("9600");

  React.useEffect(() => {
    setEngineerName(isZh ? "林启明 · 飞行系统工程师" : "Elena Vance · Flight Systems Engineer");
  }, [isZh]);

  const validate = (): AuthErrors => {
    const next: AuthErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的轨道任务电子邮箱（例如 name@orbit7.aero）。"
        : "Enter a valid flight-crew email address (e.g. name@orbit7.aero).";
    }
    if (!BADGE_RE.test(badgeId.trim())) {
      next.badgeId = isZh
        ? "机组徽章编号需以 ORB- 开头并包含至少 4 位字符（如 ORB-0714）。"
        : "Crew badge ID must start with ORB- followed by at least 4 characters (e.g. ORB-0714).";
    }
    if (passcode.trim().length < 6) {
      next.passcode = isZh
        ? "控制台授权口令至少需要 6 位字符才能解除安全互锁。"
        : "Console passcode must be at least 6 characters to release the interlock.";
    }
    return next;
  };

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setAuthorized(false);
      return;
    }
    setErrors({});
    setAuthorizing(true);
    window.setTimeout(() => {
      setAuthorizing(false);
      setAuthorized(true);
    }, 320);
  };

  const fillDemoCredentials = () => {
    setEmail("e.vance@orbit7.aero");
    setBadgeId("ORB-0714");
    setPasscode("apogee-6250");
    setErrors({});
  };

  const plateAccentColor = phosphorAmber ? "var(--cst-well-amber)" : "var(--cst-well-olive)";

  return (
    <div className="cst-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header Plate */}
        <header className="mb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CstBadge tone="orange">
                <CstIcon icon={KeyRound} size="xs" />
                <span>
                  {isZh ? "飞行工程师授权与拨码盘" : "FLIGHT ENGINEER AUTH & SWITCHBOARD"}
                </span>
              </CstBadge>
              <CstBadge tone={authorized ? "olive" : "amber"}>
                <CstIcon icon={authorized ? ShieldCheck : Lock} size="xs" />
                <span>
                  {authorized
                    ? isZh
                      ? "控制台已解锁 · LEVEL 2"
                      : "CONSOLE AUTHORIZED · LEVEL 2"
                    : isZh
                      ? "安全互锁待核验"
                      : "INTERLOCK STANDBY"}
                </span>
              </CstBadge>
            </div>
            <CstLed
              tone={authorized ? "olive" : "amber"}
              pulse={authorized}
              label={authorized ? "CLEARANCE OK" : "AWAITING AUTH"}
            />
          </div>

          <h1 className="cst-display text-2xl font-bold uppercase text-[var(--cst-ink)] sm:text-4xl">
            {isZh
              ? "七号轨道控制台核验与硬件偏好拨码"
              : "ORBIT-7 Console Authorization & Physical Switchboard"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Flight Engineer Console Authorization Form */}
          <div className="min-w-0 lg:col-span-6">
            <CstChassisPanel
              bayCode="AUTH-01"
              title={isZh ? "飞行工程师控制台身份核验" : "FLIGHT ENGINEER CONSOLE AUTHORIZATION"}
              statusLed={authorized ? "olive" : Object.keys(errors).length > 0 ? "alert" : "amber"}
              flightStripe
              ventGrille="bottom"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="text-xs leading-relaxed text-[var(--cst-ink-secondary)]">
                  {isZh
                    ? "输入任务邮箱、ORB-* 机组通行徽章号与至少 6 位口令以解锁双轴磁带写保护。"
                    : "Verify your crew email, ORB-* badge identifier, and 6+ character passcode to unlock flight-deck tape transport write access."}
                </p>
                <CstOrbitMark className="h-9 w-9 shrink-0 text-[var(--cst-ink)]" />
              </div>

              {Object.keys(errors).length > 0 ? (
                <div
                  role="alert"
                  style={{
                    borderColor: "var(--cst-alert)",
                    backgroundColor: "var(--cst-alert-soft)",
                    color: "var(--cst-alert-text)",
                  }}
                  className="mb-4 flex items-start gap-2 rounded-[2px] border p-3 text-xs font-semibold"
                >
                  <CstIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "安全互锁校验未通过：请修正下方标红的工程师凭据字段。"
                      : "Interlock check failed: correct the highlighted credential fields below."}
                  </span>
                </div>
              ) : null}

              <form onSubmit={handleAuthorize} noValidate className="space-y-4">
                <CstInput
                  id="cst-email"
                  type="email"
                  label={isZh ? "飞行工程师电子邮箱" : "FLIGHT ENGINEER EMAIL"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setAuthorized(false);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="name@orbit7.aero"
                  error={errors.email}
                />

                <CstInput
                  id="cst-badge-id"
                  type="text"
                  mono
                  label={isZh ? "机组通行徽章编号 (ORB-*)" : "CREW BADGE ID (ORB-*)"}
                  value={badgeId}
                  onChange={(e) => {
                    setBadgeId(e.target.value);
                    setAuthorized(false);
                    if (errors.badgeId) setErrors((prev) => ({ ...prev, badgeId: undefined }));
                  }}
                  placeholder="ORB-0714"
                  error={errors.badgeId}
                />

                <CstInput
                  id="cst-passcode"
                  type="password"
                  label={isZh ? "控制台互锁口令" : "CONSOLE INTERLOCK PASSCODE"}
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setAuthorized(false);
                    if (errors.passcode) setErrors((prev) => ({ ...prev, passcode: undefined }));
                  }}
                  placeholder={
                    isZh
                      ? "至少 6 位字符（留空提交可测试错误态）"
                      : "Min. 6 chars (submit blank to test validation)"
                  }
                  error={errors.passcode}
                  hint={
                    isZh
                      ? "点击「填入演示凭据」可自动填充有效 ORB-0714 工程师凭据。"
                      : "Click 'Fill Demo Credentials' to load a valid ORB-0714 engineer key."
                  }
                />

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <CstButton type="submit" variant="orange" loading={authorizing}>
                    {!authorizing ? (
                      <CstIcon icon={authorized ? Check : UserCheck} size="xs" />
                    ) : null}
                    <span>
                      {authorizing
                        ? isZh
                          ? "核验磁芯密钥..."
                          : "VERIFYING..."
                        : authorized
                          ? isZh
                            ? "已通过控制台授权"
                            : "CONSOLE AUTHORIZED"
                          : isZh
                            ? "解锁飞行控制台"
                            : "AUTHORIZE CONSOLE"}
                    </span>
                  </CstButton>

                  <CstButton size="sm" variant="outline" onClick={fillDemoCredentials}>
                    <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                  </CstButton>

                  {authorized ? (
                    <CstButton
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setAuthorized(false);
                        setPasscode("");
                      }}
                    >
                      <CstIcon icon={Lock} size="xs" />
                      <span>{isZh ? "重新上锁" : "LOCK DECK"}</span>
                    </CstButton>
                  ) : null}
                </div>
              </form>

              {authorized ? (
                <div
                  style={{
                    borderColor: "var(--cst-olive)",
                    backgroundColor: "var(--cst-olive-soft)",
                  }}
                  className="cst-panel-boot mt-5 space-y-2.5 rounded-[2px] border p-4 text-xs"
                >
                  <div className="cst-mono inline-flex items-center gap-1.5 font-bold text-[var(--cst-olive-text)]">
                    <CstIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {isZh
                        ? `${badgeId.toUpperCase()} 权限已下发至 BAY 01–04 磁带舱`
                        : `${badgeId.toUpperCase()} CLEARANCE ACTIVE ON BAYS 01–04`}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="cst-chassis-elevated p-2.5">
                      <div className="cst-mono text-[9px] uppercase text-[var(--cst-ink-muted)]">
                        {isZh ? "值班轨道班次" : "ASSIGNED SHIFT"}
                      </div>
                      <div className="cst-mono mt-0.5 text-xs font-bold text-[var(--cst-ink)]">
                        {isZh ? "ORBIT #19–24 · 远地点值守" : "ORBIT #19–24 · APOGEE WATCH"}
                      </div>
                    </div>
                    <div className="cst-chassis-elevated p-2.5">
                      <div className="cst-mono text-[9px] uppercase text-[var(--cst-ink-muted)]">
                        {isZh ? "写保护权限" : "TAPE WRITE ACCESS"}
                      </div>
                      <div className="cst-mono mt-0.5 text-xs font-bold text-[var(--cst-orange-text)]">
                        {isZh ? "READ / WRITE · 6250 BPI" : "READ / WRITE · 6250 BPI"}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </CstChassisPanel>
          </div>

          {/* Right Column (6): Physical Switchboard Preferences + Live Flight Badge Plate */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <CstChassisPanel
              bayCode="SW-PREF"
              title={
                isZh ? "物理拨码盘与遥测波特率偏好" : "PHYSICAL SWITCHBOARD & TELEMETRY BAUD PREFS"
              }
              statusLed="amber"
              headerRight={
                <CstIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--cst-orange-text)]"
                />
              }
            >
              <div className="space-y-4">
                <div>
                  <div className="cst-mono mb-1.5 text-[10px] font-semibold uppercase text-[var(--cst-ink-secondary)]">
                    {isZh ? "S 波段下行遥测波特率" : "S-BAND TELEMETRY BAUD RATE"}
                  </div>
                  <CstTabs
                    value={baudRate}
                    onChange={setBaudRate}
                    options={[
                      { value: "1200", label: "1200" },
                      { value: "4800", label: "4800" },
                      { value: "9600", label: "9600" },
                      { value: "19200", label: "19200" },
                    ]}
                  />
                </div>

                <div className="cst-chassis-recessed divide-y divide-[var(--cst-rule)] p-3.5">
                  {[
                    {
                      code: "DIP-1",
                      title: isZh ? "CRT 琥珀荧光显色滤镜" : "CRT Phosphor Amber Tint",
                      desc: isZh
                        ? "在通行铭牌与终端屏幕启用高对比琥珀荧光读数（关闭则切为橄榄绿荧光）。"
                        : "Drives terminal & badge readouts in warm amber phosphor (olive phosphor when off).",
                      checked: phosphorAmber,
                      onChange: setPhosphorAmber,
                      tone: "amber" as const,
                    },
                    {
                      code: "DIP-2",
                      title: isZh ? "磁带卷尾自动高速倒带" : "Tape Auto-Rewind at End-of-Reel",
                      desc: isZh
                        ? "磁带抵达 960 FT 光学尾标时自动以 90 IPS 倒回初始引导段。"
                        : "Automatically engages 90 IPS rewind upon detecting the 960 FT end-of-tape foil.",
                      checked: autoRewind,
                      onChange: setAutoRewind,
                      tone: "orange" as const,
                    },
                    {
                      code: "DIP-3",
                      title: isZh ? "机械继电器拨片音频反馈" : "Mechanical Audio Relay Click",
                      desc: isZh
                        ? "拨动总线开关或发送上行指令时通过舱内格栅扬声器发出继电器咔嗒声。"
                        : "Synthesizes a crisp solenoid click through the cabin grille on every toggle throw.",
                      checked: relayClickAudio,
                      onChange: setRelayClickAudio,
                      tone: "olive" as const,
                    },
                    {
                      code: "DIP-4",
                      title: isZh ? "写磁带双奇偶校验互锁" : "Dual-Parity Write Interlock",
                      desc: isZh
                        ? "强制在 4 磁道同步写入奇偶冗余位，防止宇宙射线导致位翻转。"
                        : "Enforces redundant even-parity bits across all 4 tracks against bit-flips.",
                      checked: parityLock,
                      onChange: setParityLock,
                      tone: "olive" as const,
                    },
                  ].map((pref) => (
                    <div
                      key={pref.code}
                      className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="cst-mono text-[10px] font-bold text-[var(--cst-orange-text)]">
                            {pref.code}
                          </span>
                          <span className="text-xs font-semibold text-[var(--cst-ink)]">
                            {pref.title}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--cst-ink-secondary)]">
                          {pref.desc}
                        </p>
                      </div>
                      <CstFlipSwitch
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                        tone={pref.tone}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </CstChassisPanel>

            {/* Live Flight Engineer Stenciled Hardware Badge Plate */}
            <section className="cst-chassis-elevated overflow-hidden">
              <div className="cst-flight-stripe" aria-hidden="true" />
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <CstIcon icon={Orbit} size="sm" className="text-[var(--cst-orange-text)]" />
                    <span className="cst-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--cst-ink)]">
                      ORBIT-7 · FLIGHT CREW PLATE
                    </span>
                  </div>
                  <CstLed
                    tone={authorized ? "olive" : "amber"}
                    pulse={authorized}
                    label={authorized ? "VERIFIED" : "UNVERIFIED"}
                  />
                </div>

                {/* Recessed Phosphor Identity Window */}
                <div className="cst-phosphor-screen p-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                    <div className="min-w-0 sm:col-span-8">
                      <div className="cst-mono text-[9px] uppercase text-[var(--cst-well-muted)]">
                        {isZh ? "已登记飞行系统工程师" : "REGISTERED FLIGHT ENGINEER"}
                      </div>
                      <div className="cst-display mt-0.5 truncate text-lg font-bold text-[var(--cst-well-ink)]">
                        {engineerName}
                      </div>
                      <div
                        style={{ color: plateAccentColor }}
                        className="cst-mono mt-1 truncate text-xs font-semibold"
                      >
                        {badgeId.trim() ? badgeId.toUpperCase() : "ORB-0000"} · {baudRate} BAUD
                      </div>
                    </div>

                    {/* Optical Punch-Card Parity Matrix */}
                    <div className="min-w-0 sm:col-span-4 sm:justify-self-end">
                      <div
                        aria-hidden="true"
                        style={{ borderColor: "var(--cst-well-rule)" }}
                        className="grid grid-cols-6 gap-1 rounded-[2px] border bg-[var(--cst-bg-well-surface)] p-1.5"
                      >
                        {[1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1].map((bit, i) => (
                          <span
                            key={i}
                            className="block h-3 w-3 rounded-[1px]"
                            style={{
                              backgroundColor: bit ? plateAccentColor : "var(--cst-well-track)",
                            }}
                          />
                        ))}
                      </div>
                      <div className="cst-mono mt-1 text-center text-[9px] text-[var(--cst-well-muted)]">
                        {parityLock ? "PARITY 4T" : "RAW 4T"}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{ borderColor: "var(--cst-well-rule)" }}
                    className="cst-mono mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[10px] text-[var(--cst-well-secondary)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CstIcon icon={Disc} size="xs" className="text-[var(--cst-well-amber)]" />
                      <span>{autoRewind ? "AUTO-REWIND ON" : "MANUAL REWIND"}</span>
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5"
                      style={{ color: plateAccentColor }}
                    >
                      <CstIcon icon={Radio} size="xs" />
                      <span>
                        {phosphorAmber ? "AMBER CRT" : "OLIVE CRT"} ·{" "}
                        {relayClickAudio ? "CLICK ON" : "MUTE"}
                      </span>
                    </span>
                  </div>
                </div>

                {/* Bottom Recessed Cooling Vent Strip */}
                <div className="mt-3.5">
                  <div className="cst-vent-grille-vertical" aria-hidden="true" />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
