import {
  AlertCircle,
  Aperture,
  Calendar,
  Check,
  Film,
  Flame,
  PackageCheck,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  FilmApertureMark,
  FilmBadge,
  FilmButton,
  FilmDateStamp,
  FilmDialTabs,
  FilmIcon,
  FilmInput,
  FilmSafelightSwitch,
  FilmToggle,
  type FilmStockId,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type DateFormatMode = "yymmdd" | "ddmmyy" | "off";

interface FormErrors {
  email?: string;
  memberId?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MEMBER_ID_RE = /^SLV-[A-Z0-9-]{4,}$/i;

export default function AnalogFilmAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  const [safelight, setSafelight] = React.useState(false);
  const [memberName, setMemberName] = React.useState(
    isZh ? "陈默 · 暗房冲扫会员" : "Kenji Sato · Lab Member"
  );
  const [email, setEmail] = React.useState("chen.mo@silverlab35.org");
  const [memberId, setMemberId] = React.useState("SLV-35MM-048");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Darkroom & Archive Preferences
  const [defaultStock, setDefaultStock] = React.useState<FilmStockId>("silver-400");
  const [dateFormat, setDateFormat] = React.useState<DateFormatMode>("yymmdd");
  const [grainOverlay, setGrainOverlay] = React.useState(true);
  const [autoGreaseTag, setAutoGreaseTag] = React.useState(true);
  const [agitationBeep, setAgitationBeep] = React.useState(true);

  React.useEffect(() => {
    setMemberName(isZh ? "陈默 · 暗房冲扫会员" : "Kenji Sato · Lab Member");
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

  const validateForm = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的摄影师电子邮箱（例如 name@silverlab35.org）。"
        : "Enter a valid photographer email address (e.g. name@silverlab35.org).";
    }
    if (!MEMBER_ID_RE.test(memberId.trim())) {
      next.memberId = isZh
        ? "冲扫会员编号需以 SLV- 开头并包含至少 4 位编号（如 SLV-35MM-048）。"
        : "Member ID must start with SLV- followed by at least 4 characters (e.g. SLV-35MM-048).";
    }
    if (password.trim().length < 6) {
      next.password = isZh
        ? "请输入至少 6 位暗房账户口令以核验身份。"
        : "Enter your account password (at least 6 characters) to continue.";
    }
    return next;
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  const fillDemoCredentials = () => {
    setEmail("chen.mo@silverlab35.org");
    setMemberId("SLV-35MM-048");
    setPassword("silver-d76-20c");
    setErrors({});
  };

  return (
    <div
      className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}
    >
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <FilmBadge tone="amber">
                <FilmIcon icon={Film} size="xs" />
                <span>{isZh ? "冲扫账户与暗房预约" : "FILM LAB ACCOUNT & BOOKINGS"}</span>
              </FilmBadge>
              <FilmBadge tone={signedIn ? "grease" : "muted"}>
                <FilmIcon icon={signedIn ? ShieldCheck : Aperture} size="xs" />
                <span>
                  {signedIn
                    ? isZh
                      ? "会员已登录 · 2 卷冲扫中"
                      : "SIGNED IN · 2 ROLLS ACTIVE"
                    : isZh
                      ? "未登录"
                      : "GUEST SESSION"}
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
            {isZh
              ? "暗房冲扫账户登录与机背偏好设定"
              : "Darkroom Processing Account & Bench Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Film Lab Account Sign-In + Active Bookings */}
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
                  {isZh ? "01 · 冲扫会员身份核验" : "01 · LAB MEMBER SIGN-IN"}
                </span>
                <h2 className="flm-display mt-1 text-xl font-bold text-[var(--flm-ink)]">
                  {isZh ? "登录查看暗房预约与待取底片" : "Sign In to Manage Bookings & Film Orders"}
                </h2>
              </div>
              <FilmApertureMark className="h-8 w-8 shrink-0 text-[var(--flm-ink)]" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--flm-grease)",
                  backgroundColor: "var(--flm-grease-soft)",
                  color: "var(--flm-grease-text)",
                }}
                className="mb-4 flex items-start gap-2 rounded-[2px] border p-3 text-xs font-medium"
              >
                <FilmIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "请先修正下方标红的账户信息后再提交登录。"
                    : "Please correct the highlighted account fields below before signing in."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSignIn} noValidate className="space-y-4">
              <FilmInput
                id="flm-email"
                type="email"
                label={isZh ? "摄影师电子邮箱" : "PHOTOGRAPHER EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@silverlab35.org"
                error={errors.email}
              />

              <FilmInput
                id="flm-member-id"
                type="text"
                mono
                label={isZh ? "暗房冲扫会员编号" : "LAB MEMBER ID"}
                value={memberId}
                onChange={(e) => {
                  setMemberId(e.target.value);
                  setSignedIn(false);
                  if (errors.memberId) setErrors((prev) => ({ ...prev, memberId: undefined }));
                }}
                placeholder="SLV-35MM-048"
                error={errors.memberId}
              />

              <FilmInput
                id="flm-password"
                type="password"
                label={isZh ? "账户登录口令" : "ACCOUNT PASSWORD"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSignedIn(false);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可体验校验提示）"
                    : "Min. 6 characters (submit empty to test validation)"
                }
                error={errors.password}
                hint={
                  isZh
                    ? "支持随时修改下方冲扫偏好；点击「填入演示凭据」可快速通过核验。"
                    : "Use 'Fill Demo Credentials' to populate a valid test pass."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <FilmButton type="submit" variant="amber" loading={submitting}>
                  {!submitting ? <FilmIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验会员档案..."
                        : "Verifying..."
                      : signedIn
                        ? isZh
                          ? "已登录暗房账户"
                          : "Account Verified"
                        : isZh
                          ? "登录冲扫账户"
                          : "Sign In to Lab"}
                  </span>
                </FilmButton>
                <FilmButton size="sm" variant="outline" onClick={fillDemoCredentials}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </FilmButton>
                {signedIn ? (
                  <FilmButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSignedIn(false);
                      setPassword("");
                    }}
                  >
                    <span>{isZh ? "退出登录" : "Sign Out"}</span>
                  </FilmButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--flm-amber)",
                  backgroundColor: "var(--flm-amber-soft)",
                  color: "var(--flm-ink)",
                }}
                className="flm-develop-reveal mt-5 space-y-2.5 rounded-[2px] border p-4 text-xs leading-relaxed"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--flm-amber-text)]">
                  <FilmIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${memberId.toUpperCase()} 已同步最新冲扫与预约状态`
                      : `${memberId.toUpperCase()} synced with live lab bench & film orders`}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div
                    style={{
                      borderColor: "var(--flm-rule)",
                      backgroundColor: "var(--flm-bg-elevated)",
                    }}
                    className="rounded-[2px] border p-2.5"
                  >
                    <div className="flm-mono inline-flex items-center gap-1 text-[10px] text-[var(--flm-amber-text)]">
                      <FilmIcon icon={Calendar} size="xs" />
                      <span>{isZh ? "已预约放大工位" : "RESERVED BAY"}</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--flm-ink)]">
                      {isZh ? "周六 14:00 · BAY 01 放大机" : "SAT 14:00 · BAY 01 Enlarger"}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--flm-rule)",
                      backgroundColor: "var(--flm-bg-elevated)",
                    }}
                    className="rounded-[2px] border p-2.5"
                  >
                    <div className="flm-mono inline-flex items-center gap-1 text-[10px] text-[var(--flm-grease-text)]">
                      <FilmIcon icon={PackageCheck} size="xs" />
                      <span>{isZh ? "待取冲扫底片" : "READY FOR PICKUP"}</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--flm-ink)]">
                      {isZh ? "ROLL #048 · 36 张精扫已出片" : "ROLL #048 · 36 Hi-Res Scans Ready"}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Bench Preferences + Live 35mm DX Processing Slip */}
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
                    {isZh ? "02 · 机背日期戳与冲扫偏好" : "02 · QUARTZ BACK & LAB PREFS"}
                  </span>
                  <h2 className="flm-display mt-1 text-xl font-bold text-[var(--flm-ink)]">
                    {isZh
                      ? "常用胶卷配方、日期戳与药浴提醒"
                      : "Stock Profile, Date-Stamp & Lab Alerts"}
                  </h2>
                </div>
                <FilmIcon
                  icon={SlidersHorizontal}
                  size="md"
                  className="text-[var(--flm-amber-text)]"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flm-mono mb-1.5 text-[10px] uppercase text-[var(--flm-ink-muted)]">
                    {isZh ? "默认送冲乳剂型号" : "DEFAULT FILM STOCK"}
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
                      title: isZh ? "自动启用 OC-1A 安全灯保护" : "Auto-Enable OC-1A Safelight",
                      desc: isZh
                        ? "切换至暗房红橙安全灯显色，避免相纸曝光走光。"
                        : "Illuminates bench controls in amber-crimson darkroom safelight.",
                      checked: safelight,
                      onChange: setSafelight,
                    },
                    {
                      title: isZh ? "接触印样保留银盐颗粒质感" : "Silver-Halide Grain Preview",
                      desc: isZh
                        ? "在底片灯箱预览中保留底片自然银盐颗粒结构。"
                        : "Preserves natural optical silver grain on contact sheet frames.",
                      checked: grainOverlay,
                      onChange: setGrainOverlay,
                    },
                    {
                      title: isZh
                        ? "红蜡笔选片自动同步放大单"
                        : "Sync Grease Selects to Print Sheet",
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
                        <div className="text-xs font-semibold text-[var(--flm-ink)]">
                          {pref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--flm-ink-muted)]">
                          {pref.desc}
                        </div>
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

            {/* Live 35mm DX-Coded Processing Profile Card */}
            <section
              style={{
                borderColor: "var(--flm-amber)",
                backgroundColor: "var(--flm-bg-strip)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="overflow-hidden border text-[var(--flm-plate-ink)]"
            >
              <div className="flm-sprocket-rail" aria-hidden="true" />
              <div className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <FilmIcon icon={Film} size="sm" className="text-[var(--flm-plate-amber)]" />
                    <span className="flm-mono text-xs font-bold tracking-[0.14em] uppercase text-[var(--flm-plate-amber)]">
                      SILVERLAB 35 · MEMBER ARCHIVE
                    </span>
                  </div>
                  <FilmDateStamp date={previewDate} onDarkPlate />
                </div>

                <div className="grid grid-cols-1 gap-4 border-t border-b border-[var(--flm-plate-rule)] py-3.5 sm:grid-cols-12 sm:items-center">
                  <div className="min-w-0 sm:col-span-8">
                    <div className="flm-mono text-[10px] uppercase text-[var(--flm-plate-ink-muted)]">
                      {isZh ? "冲扫会员档案" : "LAB ACCOUNT"}
                    </div>
                    <div className="flm-display truncate text-lg font-bold text-[var(--flm-plate-ink-strong)]">
                      {memberName}
                    </div>
                    <div className="flm-mono mt-1 truncate text-[11px] text-[var(--flm-plate-ink-secondary)]">
                      {memberId.toUpperCase()} · {defaultStock.toUpperCase()} ({stockIso})
                    </div>
                  </div>

                  {/* Silver DX Contact Grid Pattern */}
                  <div className="min-w-0 sm:col-span-4 sm:justify-self-end">
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-6 gap-1 rounded-[2px] border border-[var(--flm-plate-border)] bg-[var(--flm-plate-surface)] p-1.5"
                    >
                      {[1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1].map((cell, idx) => (
                        <span
                          key={idx}
                          className="block h-3.5 w-3.5 min-w-0 rounded-[1px]"
                          style={{
                            backgroundColor: cell
                              ? "var(--flm-plate-dx-cell)"
                              : "var(--flm-plate-dx-void)",
                          }}
                        />
                      ))}
                    </div>
                    <div className="flm-mono mt-1 text-center text-[9px] text-[var(--flm-plate-ink-muted)]">
                      DX · 36 EXP
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--flm-plate-ink-muted)]">
                  <span className="flm-mono inline-flex items-center gap-1.5">
                    <FilmIcon icon={Flame} size="xs" className="text-[var(--flm-plate-amber)]" />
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
                  <span className="flm-mono text-[var(--flm-plate-amber)]">
                    {grainOverlay ? "GRAIN ON" : "CLEAN SCAN"} ·{" "}
                    {agitationBeep ? "60S CUE" : "MANUAL"}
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
