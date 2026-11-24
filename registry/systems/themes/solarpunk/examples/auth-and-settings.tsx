import {
  BatteryCharging,
  Check,
  Droplets,
  Leaf,
  LogOut,
  Recycle,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  SlrBadge,
  SlrButton,
  SlrConservatoryMark,
  SlrDomeCard,
  SlrIcon,
  SlrInput,
  SlrTabs,
  SlrToggle,
  type SlrLocale,
} from "../primitives";

type ExportFloor = "30" | "50" | "70";

interface ResidentFormErrors {
  email?: string;
  coopId?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOP_ID_RE = /^HLC-[0-9]{3,}$/i;

export default function SolarpunkAuthAndSettings({ locale = "zh" }: { locale?: SlrLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("lin.cheng@helios-commons.org");
  const [coopId, setCoopId] = React.useState("HLC-042");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<ResidentFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Cooperative Resident Preferences
  const [peakSharing, setPeakSharing] = React.useState(true);
  const [exportFloor, setExportFloor] = React.useState<ExportFloor>("50");
  const [irrigationAlerts, setIrrigationAlerts] = React.useState(true);
  const [compostReminders, setCompostReminders] = React.useState(true);
  const [toolLoanDigest, setToolLoanDigest] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): ResidentFormErrors => {
    const next: ResidentFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的社员电子邮箱（例如 lin.cheng@helios-commons.org）。"
        : "Enter a valid co-op member email (e.g. lin.cheng@helios-commons.org).";
    }
    if (!COOP_ID_RE.test(coopId.trim())) {
      next.coopId = isZh
        ? "社员编号须以 HLC- 开头并附带至少 3 位数字（如 HLC-042）。"
        : "Co-op ID must start with HLC- followed by at least 3 digits (e.g. HLC-042).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位社员口令以验证居民身份。"
        : "Enter your resident passphrase (at least 6 characters).";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 340);
  };

  const handleDemoFill = () => {
    setEmail("lin.cheng@helios-commons.org");
    setCoopId("HLC-042");
    setPassphrase("sunlit-glass-2026");
    setErrors({});
  };

  const handleSavePrefs = () => {
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
    }, 2200);
  };

  return (
    <div className="slr-root slr-limestone-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <SlrConservatoryMark className="h-9 w-9 shrink-0 text-[var(--slr-ink)]" />
            <div className="min-w-0">
              <div className="slr-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--slr-emerald-text)]">
                {isZh ? "向阳共生社区 · 居民社员门户" : "HELIOS COMMONS · RESIDENT PORTAL"}
              </div>
              <h1 className="slr-display text-2xl font-bold text-[var(--slr-ink)] sm:text-3xl">
                {isZh ? "社员身份验证与微电网共生偏好" : "Co-op Member Sign-In & Grid Preferences"}
              </h1>
            </div>
          </div>

          <SlrBadge tone={signedIn ? "emerald" : "honey"} pulse={signedIn}>
            <SlrIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? `已登录 · ${coopId.toUpperCase()}`
                  : `SIGNED IN · ${coopId.toUpperCase()}`
                : isZh
                  ? "待核验社员身份"
                  : "AWAITING VERIFICATION"}
            </span>
          </SlrBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Resident Co-op Sign-In Form */}
          <div className="min-w-0 lg:col-span-5">
            <SlrDomeCard
              accent={signedIn ? "emerald" : "honey"}
              eyebrow={isZh ? "社员登录 · CO-OP ACCESS" : "RESIDENT AUTHENTICATION"}
              title={
                signedIn
                  ? isZh
                    ? "欢迎回到向阳共生社区"
                    : "Welcome Back to Helios Commons"
                  : isZh
                    ? "验证居民社员凭证"
                    : "Verify Co-op Resident Credentials"
              }
              subtitle={
                signedIn
                  ? isZh
                    ? "你的个人太阳能分红与温室认领权限已同步。"
                    : "Your household solar dividend and conservatory privileges are active."
                  : isZh
                    ? "支持邮箱、HLC 社员编号与口令实时校验，或一键填入示例凭证体验。"
                    : "Validates email, HLC member ID, and passphrase with accessible inline feedback."
              }
            >
              {signedIn ? (
                <div className="space-y-5">
                  <div
                    style={{
                      borderColor: "var(--slr-emerald)",
                      backgroundColor: "var(--slr-bg-canopy)",
                      borderRadius: "var(--slr-radius-control)",
                    }}
                    className="border p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="slr-mono text-xs font-bold text-[var(--slr-emerald-text)]">
                        {coopId.toUpperCase()}
                      </span>
                      <SlrBadge tone="emerald">
                        <SlrIcon icon={Check} size="xs" />
                        <span>{isZh ? "有效社员" : "ACTIVE"}</span>
                      </SlrBadge>
                    </div>
                    <div className="mt-2 text-base font-semibold text-[var(--slr-ink)]">
                      {isZh ? "林澄 · 东翼合院 304 室" : "Lin Cheng · East Terrace Unit 304"}
                    </div>
                    <div className="slr-mono mt-0.5 text-xs text-[var(--slr-ink-muted)]">
                      {email}
                    </div>
                    <div
                      style={{ borderColor: "var(--slr-rule)" }}
                      className="mt-3 grid grid-cols-2 gap-2 border-t pt-3 text-xs"
                    >
                      <div>
                        <span className="text-[var(--slr-ink-muted)]">
                          {isZh ? "本月余电积分" : "Solar Credits"}
                        </span>
                        <div className="slr-mono font-bold text-[var(--slr-honey-text)]">
                          +42.6 kWh
                        </div>
                      </div>
                      <div>
                        <span className="text-[var(--slr-ink-muted)]">
                          {isZh ? "本季志愿工时" : "Co-op Hours"}
                        </span>
                        <div className="slr-mono font-bold text-[var(--slr-emerald-text)]">
                          8.5 h / 8h
                        </div>
                      </div>
                    </div>
                  </div>

                  <SlrButton
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSignedIn(false);
                      setPassphrase("");
                    }}
                  >
                    <SlrIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "切换其他社员账号" : "Sign Out & Switch Resident"}</span>
                  </SlrButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <SlrInput
                    type="email"
                    label={isZh ? "社员电子邮箱" : "Resident Email"}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    error={errors.email}
                    placeholder="lin.cheng@helios-commons.org"
                  />

                  <SlrInput
                    mono
                    label={isZh ? "向阳社员编号 (HLC-*)" : "Helios Co-op ID (HLC-*)"}
                    value={coopId}
                    onChange={(e) => {
                      setCoopId(e.target.value);
                      if (errors.coopId) setErrors((prev) => ({ ...prev, coopId: undefined }));
                    }}
                    error={errors.coopId}
                    hint={
                      isZh
                        ? "印于户内微电网电表铭牌右上角。"
                        : "Printed on your home microgrid meter plate."
                    }
                    placeholder="HLC-042"
                  />

                  <SlrInput
                    type="password"
                    label={isZh ? "社员访问口令" : "Member Passphrase"}
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (errors.passphrase)
                        setErrors((prev) => ({ ...prev, passphrase: undefined }));
                    }}
                    error={errors.passphrase}
                    placeholder={isZh ? "输入至少 6 位口令" : "Enter at least 6 characters"}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <SlrButton
                      type="submit"
                      variant="emerald"
                      loading={submitting}
                      className="flex-1"
                    >
                      <SlrIcon icon={ShieldCheck} size="xs" />
                      <span>{isZh ? "核验并进入社区" : "Verify & Sign In"}</span>
                    </SlrButton>
                    <SlrButton type="button" variant="honey" onClick={handleDemoFill}>
                      <SlrIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "示例填充" : "Demo Fill"}</span>
                    </SlrButton>
                  </div>
                </form>
              )}
            </SlrDomeCard>
          </div>

          {/* Right Microgrid Peak-Sharing & Conservatory Preferences */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <SlrDomeCard
              accent="emerald"
              eyebrow={
                isZh ? "共生偏好 · HOUSEHOLD COMMONS PREFS" : "MICROGRID & CONSERVATORY PREFERENCES"
              }
              title={
                isZh
                  ? "峰谷余电互助、温室灌溉与工具共享设定"
                  : "Peak-Sharing, Irrigation & Compost Settings"
              }
              badge={
                savedNotice ? (
                  <SlrBadge tone="emerald">
                    <SlrIcon icon={Check} size="xs" />
                    <span>{isZh ? "已保存" : "SAVED"}</span>
                  </SlrBadge>
                ) : (
                  <SlrBadge tone="muted">
                    <span>{isZh ? "实时生效" : "LIVE SYNC"}</span>
                  </SlrBadge>
                )
              }
            >
              <div className="space-y-5">
                {/* Peak Sharing Toggle + Floor Tabs */}
                <div
                  style={{
                    borderColor: "var(--slr-rule)",
                    backgroundColor: "var(--slr-bg-surface)",
                    borderRadius: "var(--slr-radius-control)",
                  }}
                  className="space-y-4 border p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--slr-ink)]">
                        <SlrIcon
                          icon={BatteryCharging}
                          size="sm"
                          className="text-[var(--slr-emerald-text)]"
                        />
                        <span>
                          {isZh ? "微电网晚高峰余电互助" : "Microgrid Evening Peak-Sharing"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--slr-ink-muted)]">
                        {isZh
                          ? "当家庭储能高于保留底线时，晚间 18:00–21:00 自动向邻里老年公寓与公共温室输电。"
                          : "Automatically export surplus power to senior flats and the conservatory during 18:00–21:00 peaks."}
                      </p>
                    </div>
                    <SlrToggle
                      checked={peakSharing}
                      onChange={setPeakSharing}
                      ariaLabel={
                        isZh ? "开启微电网晚高峰余电互助" : "Toggle microgrid evening peak-sharing"
                      }
                    />
                  </div>

                  {peakSharing ? (
                    <div
                      style={{ borderColor: "var(--slr-rule-faint)" }}
                      className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
                    >
                      <span className="text-xs font-medium text-[var(--slr-ink-secondary)]">
                        {isZh ? "家庭储能最低保留水位" : "Home Battery Reserve Floor"}
                      </span>
                      <SlrTabs
                        ariaLabel={isZh ? "选择储能保留水位" : "Select battery reserve floor"}
                        value={exportFloor}
                        onChange={setExportFloor}
                        options={[
                          { value: "30", label: isZh ? "30% 慷慨共享" : "30% Generous" },
                          { value: "50", label: isZh ? "50% 均衡" : "50% Balanced" },
                          { value: "70", label: isZh ? "70% 保守备电" : "70% Backup" },
                        ]}
                      />
                    </div>
                  ) : null}
                </div>

                {/* Alert & Commons Toggles */}
                <div
                  style={{ borderColor: "var(--slr-rule)" }}
                  className="divide-y rounded-[12px] border"
                >
                  <div
                    style={{ borderColor: "var(--slr-rule-faint)" }}
                    className="flex items-start justify-between gap-3 p-4"
                  >
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--slr-ink)]">
                        <SlrIcon
                          icon={Droplets}
                          size="sm"
                          className="text-[var(--slr-cistern-text)]"
                        />
                        <span>
                          {isZh ? "温室灌溉与露点异常提醒" : "Greenhouse Irrigation & Dew Alerts"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--slr-ink-muted)]">
                        {isZh
                          ? "当雨水蓄池水位低于 40% 或水培菜床湿度波动时，发送低打扰通知。"
                          : "Receive calm notices whenever cistern levels dip below 40% or aquaponic moisture drifts."}
                      </p>
                    </div>
                    <SlrToggle
                      checked={irrigationAlerts}
                      onChange={setIrrigationAlerts}
                      ariaLabel={isZh ? "开启温室灌溉提醒" : "Toggle greenhouse irrigation alerts"}
                    />
                  </div>

                  <div
                    style={{ borderColor: "var(--slr-rule-faint)" }}
                    className="flex items-start justify-between gap-3 p-4"
                  >
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--slr-ink)]">
                        <SlrIcon
                          icon={Recycle}
                          size="sm"
                          className="text-[var(--slr-emerald-text)]"
                        />
                        <span>
                          {isZh
                            ? "社区堆肥翻槽与育苗土领用提醒"
                            : "Compost Turn-In & Soil Harvest Notices"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--slr-ink-muted)]">
                        {isZh
                          ? "每周三傍晚提示厨余堆肥投递窗口，腐熟黑土成熟时优先通知社员领取。"
                          : "Wednesday compost drop-off pings and early pickup slots when cured garden humus is ready."}
                      </p>
                    </div>
                    <SlrToggle
                      checked={compostReminders}
                      onChange={setCompostReminders}
                      ariaLabel={isZh ? "开启堆肥提醒" : "Toggle compost reminders"}
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--slr-ink)]">
                        <SlrIcon icon={Wrench} size="sm" className="text-[var(--slr-clay-text)]" />
                        <span>
                          {isZh
                            ? "工具图书馆借阅周报与修缮夜活动"
                            : "Tool Library Digest & Repair Nights"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--slr-ink-muted)]">
                        {isZh
                          ? "推送周末单车检修、木工车床开放时段及归还到期提醒。"
                          : "Weekly digest of open bike-stand hours, woodworking shop slots, and loan due reminders."}
                      </p>
                    </div>
                    <SlrToggle
                      checked={toolLoanDigest}
                      onChange={setToolLoanDigest}
                      ariaLabel={isZh ? "开启工具图书馆周报" : "Toggle tool library digest"}
                    />
                  </div>
                </div>

                {/* Live Summary Bar & Save Action */}
                <div
                  style={{
                    borderColor: "var(--slr-rule)",
                    backgroundColor: "var(--slr-bg-canopy)",
                    borderRadius: "var(--slr-radius-control)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 border p-4"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <SlrBadge tone="honey">
                      <SlrIcon icon={Sun} size="xs" />
                      <span>
                        {peakSharing
                          ? isZh
                            ? `余电共享 · 底线 ${exportFloor}%`
                            : `PEAK SHARE · FLOOR ${exportFloor}%`
                          : isZh
                            ? "余电仅自用"
                            : "SELF-USE ONLY"}
                      </span>
                    </SlrBadge>
                    <SlrBadge tone="emerald">
                      <SlrIcon icon={Leaf} size="xs" />
                      <span>
                        {isZh
                          ? `${[irrigationAlerts, compostReminders, toolLoanDigest].filter(Boolean).length}/3 项提醒开启`
                          : `${[irrigationAlerts, compostReminders, toolLoanDigest].filter(Boolean).length}/3 ALERTS ACTIVE`}
                      </span>
                    </SlrBadge>
                  </div>

                  <SlrButton variant="emerald" size="sm" onClick={handleSavePrefs}>
                    <SlrIcon icon={Check} size="xs" />
                    <span>{isZh ? "保存共生设定" : "Save Preferences"}</span>
                  </SlrButton>
                </div>
              </div>
            </SlrDomeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
