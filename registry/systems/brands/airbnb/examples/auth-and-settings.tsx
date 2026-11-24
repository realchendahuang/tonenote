import {
  Accessibility,
  BadgeCheck,
  Check,
  Globe,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import * as React from "react";
import { AbbBadge, AbbButton, AbbIcon, AbbInput, AbbRoofMark, AbbToggle } from "../primitives";

type Locale = "zh" | "en";
type CurrencyId = "CNY" | "USD" | "JPY" | "EUR";
type LanguageId = "zh-CN" | "en-US" | "ja-JP";

const CURRENCIES: Record<CurrencyId, { symbol: string; nightly: number; total: number }> = {
  CNY: { symbol: "¥", nightly: 1728, total: 7948 },
  USD: { symbol: "$", nightly: 240, total: 1105 },
  JPY: { symbol: "¥", nightly: 36400, total: 167500 },
  EUR: { symbol: "€", nightly: 222, total: 1020 },
};

const LANGUAGES: { id: LanguageId; label: string; region: string }[] = [
  { id: "zh-CN", label: "简体中文", region: "中国大陆" },
  { id: "en-US", label: "English", region: "United States" },
  { id: "ja-JP", label: "日本語", region: "日本" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[\d\s\-()]{7,18}$/;

export default function AirbnbAuthSettingsExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";

  // Account & Identity state
  const [accountName, setAccountName] = React.useState(isZh ? "林栖 · Linnea" : "Linnea Chen");
  const [accountContact, setAccountContact] = React.useState("linnea@havenstay.co");
  const [idVerified, setIdVerified] = React.useState(false);

  // Pricing & Currency Preferences
  const [currency, setCurrency] = React.useState<CurrencyId>(isZh ? "CNY" : "USD");
  const [language, setLanguage] = React.useState<LanguageId>(isZh ? "zh-CN" : "en-US");
  const [totalWithFees, setTotalWithFees] = React.useState(true);
  const [mapRatingPins, setMapRatingPins] = React.useState(true);
  const [instantDefault, setInstantDefault] = React.useState(false);

  // Accessibility & Mobility Preferences
  const [stepFreeEntry, setStepFreeEntry] = React.useState(true);
  const [wideDoorway, setWideDoorway] = React.useState(false);
  const [stepFreeShower, setStepFreeShower] = React.useState(false);
  const [transitGuide, setTransitGuide] = React.useState(true);

  // Centered Sign-In Modal state (click-triggered)
  const [modalOpen, setModalOpen] = React.useState(false);
  const [regionCode, setRegionCode] = React.useState(
    isZh ? "中国大陆 (+86)" : "United States (+1)"
  );
  const [contactInput, setContactInput] = React.useState("");
  const [contactError, setContactError] = React.useState<string | undefined>(undefined);
  const [submitting, setSubmitting] = React.useState(false);
  const [modalNotice, setModalNotice] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const rateSpec = CURRENCIES[currency];
  const activeAccessCount = [stepFreeEntry, wideDoorway, stepFreeShower, transitGuide].filter(
    Boolean
  ).length;

  const openSignInModal = () => {
    setContactError(undefined);
    setModalNotice(null);
    setModalOpen(true);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = contactInput.trim();
    if (!cleaned) {
      setContactError(
        isZh
          ? "请输入手机号或电子邮箱后再继续。"
          : "Enter your phone number or email address to continue."
      );
      setModalNotice(null);
      return;
    }

    const isValidEmail = EMAIL_RE.test(cleaned);
    const isValidPhone = PHONE_RE.test(cleaned);
    if (!isValidEmail && !isValidPhone) {
      setContactError(
        isZh
          ? "格式无效，请输入有效邮箱或至少 7 位数字手机号。"
          : "Enter a valid email address or a phone number with at least 7 digits."
      );
      setModalNotice(null);
      return;
    }

    setContactError(undefined);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAccountContact(cleaned);
      setModalNotice(
        isZh
          ? `6 位一次性验证码已发送至 ${cleaned}，请查收。`
          : `A 6-digit verification code was sent to ${cleaned}.`
      );
    }, 650);
  };

  return (
    <div className="abb-canvas relative min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top Account Header + Click-Triggered Sign-In Modal Launcher */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--abb-border)] pb-5">
          <div className="flex min-w-0 items-center gap-3">
            <AbbRoofMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="truncate text-2xl font-bold tracking-[-0.02em] text-[var(--abb-ink)]"
              >
                {isZh ? "个人账户与出行偏好" : "Account & Travel Preferences"}
              </h1>
              <p className="mt-0.5 truncate text-xs text-[var(--abb-ink-muted)]">
                {accountName} · {accountContact}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <AbbBadge variant={idVerified ? "verified" : "subtle"}>
              <AbbIcon icon={ShieldCheck} size="xs" />
              {idVerified
                ? isZh
                  ? "身份已完全核验"
                  : "Identity Verified"
                : isZh
                  ? "待完成证件核验"
                  : "1 step remaining"}
            </AbbBadge>

            <AbbButton variant="outline" size="sm" onClick={openSignInModal}>
              <AbbIcon icon={LogIn} size="xs" />
              <span>{isZh ? "登录 / 切换账号" : "Log in / Switch"}</span>
            </AbbButton>
          </div>
        </header>

        {/* Section 1: Personal Info & Identity Verification */}
        <section className="abb-hairline-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AbbIcon icon={BadgeCheck} size="md" className="text-[var(--abb-teal)]" />
              <div>
                <h2
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="text-base font-bold text-[var(--abb-ink)]"
                >
                  {isZh ? "个人信息与实名信任核验" : "Personal Info & Identity Verification"}
                </h2>
                <p className="text-xs text-[var(--abb-ink-muted)]">
                  {isZh
                    ? "完成核验可解锁全球建筑房源「闪订」资格并向房东展示信任徽章"
                    : "Unlock Instant Book stays worldwide and share a verified badge with hosts"}
                </p>
              </div>
            </div>

            <AbbButton variant="ghost" size="sm" onClick={openSignInModal}>
              <AbbIcon icon={KeyRound} size="xs" />
              <span>{isZh ? "安全验证登录" : "Verify sign-in"}</span>
            </AbbButton>
          </div>

          <div className="divide-y divide-[var(--abb-border)] rounded-[14px] border border-[var(--abb-border)]">
            {[
              {
                icon: UserCheck,
                label: isZh ? "法定姓名" : "Legal name",
                sub: accountName,
                done: true,
              },
              {
                icon: Mail,
                label: isZh ? "电子邮箱" : "Email address",
                sub: accountContact,
                done: true,
              },
              {
                icon: Smartphone,
                label: isZh ? "联系手机号" : "Phone number",
                sub: "+86 138 •••• 8000",
                done: true,
              },
              {
                icon: ShieldCheck,
                label: isZh ? "政府签发身份证件" : "Government-issued ID",
                sub: idVerified
                  ? isZh
                    ? "已完成加密核验 · 可直接闪订"
                    : "Encrypted verification complete · Instant Book ready"
                  : isZh
                    ? "用于高价值建筑房源与自助密码入住核验"
                    : "Required for Instant Book architectural homes",
                done: idVerified,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AbbIcon icon={row.icon} size="sm" className="text-[var(--abb-ink-muted)]" />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--abb-ink)]">{row.label}</div>
                    <div className="truncate text-xs text-[var(--abb-ink-muted)]">{row.sub}</div>
                  </div>
                </div>

                {row.done ? (
                  <AbbBadge variant="verified">
                    <Check size={12} strokeWidth={2.6} />
                    {isZh ? "已核验" : "Verified"}
                  </AbbBadge>
                ) : (
                  <AbbButton size="sm" variant="dark" onClick={() => setIdVerified(true)}>
                    {isZh ? "立即核验" : "Verify ID"}
                  </AbbButton>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Transparent Total Price, Currency & Language */}
        <section className="abb-hairline-card space-y-5 p-5 sm:p-6">
          <div className="flex items-center gap-2.5">
            <AbbIcon icon={Receipt} size="md" className="text-[var(--abb-rausch)]" />
            <div>
              <h2
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="text-base font-bold text-[var(--abb-ink)]"
              >
                {isZh ? "含税总价、币种与语言偏好" : "Total Price, Currency & Language"}
              </h2>
              <p className="text-xs text-[var(--abb-ink-muted)]">
                {isZh
                  ? "浏览房源列表与地图气泡时直接呈现透明的含清洁费与服务费总价"
                  : "See upfront total stay pricing including cleaning and service fees across search and maps"}
              </p>
            </div>
          </div>

          {/* Currency + Language Selector Card */}
          <div className="space-y-3.5 rounded-[14px] bg-[var(--abb-surface-soft)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--abb-ink)]">
                <AbbIcon icon={Globe} size="xs" />
                {isZh ? "结算币种" : "Currency"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(Object.keys(CURRENCIES) as CurrencyId[]).map((cur) => {
                  const active = currency === cur;
                  return (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      style={{
                        backgroundColor: active ? "var(--abb-ink)" : "var(--abb-surface)",
                        color: active ? "var(--abb-bg)" : "var(--abb-ink)",
                        borderColor: active ? "transparent" : "var(--abb-border)",
                        fontFamily: "var(--abb-font-mono)",
                      }}
                      className="cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)]"
                    >
                      {cur}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--abb-border)] pt-3">
              <span className="text-xs font-semibold text-[var(--abb-ink)]">
                {isZh ? "偏好语言与地区" : "Preferred language"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {LANGUAGES.map((lang) => {
                  const active = language === lang.id;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      onClick={() => setLanguage(lang.id)}
                      style={{
                        backgroundColor: active ? "var(--abb-ink)" : "var(--abb-surface)",
                        color: active ? "var(--abb-bg)" : "var(--abb-ink)",
                        borderColor: active ? "transparent" : "var(--abb-border)",
                      }}
                      className="cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)]"
                    >
                      {lang.label} · {lang.region}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Price Preview Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--abb-border)] bg-[var(--abb-surface)] px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 text-[var(--abb-ink-muted)]">
                <AbbIcon icon={Sparkles} size="xs" className="text-[var(--abb-rausch)]" />
                {isZh ? "京都岚山 4 晚价格预览：" : "Kyoto 4-night preview:"}
              </span>
              <span className="font-bold text-[var(--abb-ink)]">
                <span
                  style={{ fontFamily: "var(--abb-font-mono)" }}
                  className="underline tabular-nums"
                >
                  {rateSpec.symbol}
                  {(totalWithFees ? rateSpec.total : rateSpec.nightly).toLocaleString()}
                </span>{" "}
                <span className="font-normal text-[var(--abb-ink-muted)]">
                  {totalWithFees
                    ? isZh
                      ? "含服务费与清洁费总价"
                      : "total incl. fees (4 nights)"
                    : isZh
                      ? "/ 晚（基础房费）"
                      : "night (base rate)"}
                </span>
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <AbbToggle
              checked={totalWithFees}
              onChange={setTotalWithFees}
              label={isZh ? "始终展示含税与服务费总价" : "Display total price including fees"}
              description={
                isZh
                  ? "在搜索结果与地图标签上默认展示完整行程总价，无隐藏费用"
                  : "Show upfront total stay cost across search results and map pins"
              }
            />
            <div className="border-t border-[var(--abb-border)] pt-4">
              <AbbToggle
                checked={mapRatingPins}
                onChange={setMapRatingPins}
                label={
                  isZh ? "地图气泡附带房客口碑评分" : "Show Guest Favorite ratings on map pins"
                }
                description={
                  isZh
                    ? "快速辨认 ★ 4.9 以上高好评超赞房东房源"
                    : "Highlight 4.9+ Guest Favorite listings directly while panning the map"
                }
              />
            </div>
            <div className="border-t border-[var(--abb-border)] pt-4">
              <AbbToggle
                checked={instantDefault}
                onChange={setInstantDefault}
                label={isZh ? "默认筛选支持「闪订」的房源" : "Default to Instant Book listings"}
                description={
                  isZh
                    ? "无需等待房东手动审批，下单立即锁定心仪日期"
                    : "Book open dates immediately without waiting for host approval"
                }
              />
            </div>
          </div>
        </section>

        {/* Section 3: Accessibility & Mobility Preferences */}
        <section className="abb-hairline-card space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AbbIcon icon={Accessibility} size="md" className="text-[var(--abb-ink)]" />
              <div>
                <h2
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="text-base font-bold text-[var(--abb-ink)]"
                >
                  {isZh ? "无障碍与低碳出行偏好" : "Accessibility & Mobility Preferences"}
                </h2>
                <p className="text-xs text-[var(--abb-ink-muted)]">
                  {isZh
                    ? "保存为个人默认筛选条件，每次搜索自动优先匹配经过实测核验的无障碍设施"
                    : "Saved to your profile to prioritize verified accessible stays and transit routes"}
                </p>
              </div>
            </div>

            <AbbBadge variant="subtle">
              {isZh ? `已启用 ${activeAccessCount} 项偏好` : `${activeAccessCount} active`}
            </AbbBadge>
          </div>

          <div className="space-y-4 pt-1">
            <AbbToggle
              checked={stepFreeEntry}
              onChange={setStepFreeEntry}
              label={isZh ? "无台阶平层入口" : "Step-free guest entrance"}
              description={
                isZh
                  ? "从街道或车库进入房间全程无阶梯，适合行李箱与轮椅通行"
                  : "Level path from street or parking to front door with zero stairs"
              }
            />
            <div className="border-t border-[var(--abb-border)] pt-4">
              <AbbToggle
                checked={wideDoorway}
                onChange={setWideDoorway}
                label={isZh ? "宽阔通行门框（≥ 81 cm）" : "Wide entrance doorway (32 in / 81 cm+)"}
                description={
                  isZh
                    ? "卧室与主要出入口门宽经照片实测验证"
                    : "Photo-verified doorway clearance across bedroom and main entry"
                }
              />
            </div>
            <div className="border-t border-[var(--abb-border)] pt-4">
              <AbbToggle
                checked={stepFreeShower}
                onChange={setStepFreeShower}
                label={isZh ? "无障碍平层淋浴间与安全扶手" : "Roll-in shower & fixed grab bars"}
                description={
                  isZh
                    ? "浴室零门槛进出并配备固定防滑扶手"
                    : "Zero-threshold shower floor with permanently mounted grab bars"
                }
              />
            </div>
            <div className="border-t border-[var(--abb-border)] pt-4">
              <AbbToggle
                checked={transitGuide}
                onChange={setTransitGuide}
                label={
                  isZh
                    ? "优先展示轨道交通与步行抵达指引"
                    : "Prioritize rail & walking arrival routes"
                }
                description={
                  isZh
                    ? "在入住指南中置顶车站无障碍出口与步行路线"
                    : "Surface accessible station exits and walking paths in check-in guides"
                }
              />
            </div>
          </div>
        </section>
      </div>

      {/* Click-Triggered Centered Sign-In Modal */}
      {modalOpen ? (
        <div
          onClick={() => setModalOpen(false)}
          style={{ backgroundColor: "var(--abb-backdrop)" }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="abb-signin-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="abb-modal-sheet abb-fade-up w-full max-w-md overflow-hidden"
          >
            {/* Authentic Airbnb Modal Header (Close on left, centered title) */}
            <div className="relative flex items-center justify-center border-b border-[var(--abb-border)] px-5 py-4">
              <button
                type="button"
                aria-label={isZh ? "关闭登录弹窗" : "Close sign-in dialog"}
                onClick={() => setModalOpen(false)}
                className="absolute left-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--abb-ink)] transition-colors hover:bg-[var(--abb-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--abb-ink)]"
              >
                <X size={16} strokeWidth={2} />
              </button>
              <span id="abb-signin-modal-title" className="text-sm font-bold text-[var(--abb-ink)]">
                {isZh ? "登录或注册" : "Log in or sign up"}
              </span>
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div>
                <h2
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="text-xl font-bold text-[var(--abb-ink)]"
                >
                  {isZh ? "欢迎来到 HavenStay" : "Welcome to HavenStay"}
                </h2>
                <p className="mt-1 text-xs text-[var(--abb-ink-muted)]">
                  {isZh
                    ? "同步心愿单、管理无障碍偏好并与全球超赞房东实时沟通。"
                    : "Sync wishlists, travel preferences, and direct Superhost messages."}
                </p>
              </div>

              <form noValidate onSubmit={handleModalSubmit} className="space-y-3.5">
                <AbbInput
                  id="abb-modal-region"
                  label={isZh ? "国家 / 地区" : "Country / Region"}
                  value={regionCode}
                  onChange={(e) => setRegionCode(e.target.value)}
                />

                <AbbInput
                  id="abb-modal-contact"
                  label={isZh ? "手机号或电子邮箱" : "Phone number or email"}
                  placeholder={
                    isZh
                      ? "138 0013 8000 或 name@example.com"
                      : "+1 415 555 0199 or name@example.com"
                  }
                  value={contactInput}
                  onChange={(e) => {
                    setContactInput(e.target.value);
                    if (contactError) setContactError(undefined);
                  }}
                  error={contactError}
                  hint={
                    isZh
                      ? "我们将发送 6 位一次性安全验证码，绝不向第三方共享你的号码。"
                      : "We'll send a one-time 6-digit security code to verify your contact."
                  }
                />

                <AbbButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                  className="w-full"
                >
                  {submitting
                    ? isZh
                      ? "正在发送验证码…"
                      : "Sending code..."
                    : isZh
                      ? "继续"
                      : "Continue"}
                </AbbButton>
              </form>

              {modalNotice ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--abb-teal-soft)",
                    color: "var(--abb-teal-ink)",
                  }}
                  className="abb-fade-up flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 text-xs font-semibold"
                >
                  <AbbIcon icon={ShieldCheck} size="sm" />
                  <span className="min-w-0 break-words">{modalNotice}</span>
                </div>
              ) : null}

              <div className="flex items-center gap-3 text-[11px] text-[var(--abb-ink-muted)]">
                <span className="h-px flex-1 bg-[var(--abb-border)]" />
                <span>{isZh ? "或" : "or"}</span>
                <span className="h-px flex-1 bg-[var(--abb-border)]" />
              </div>

              <div className="space-y-2.5">
                <AbbButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between px-4"
                  onClick={() => {
                    setContactError(undefined);
                    setAccountName(isZh ? "林栖 · Linnea" : "Linnea Chen");
                    setModalNotice(
                      isZh
                        ? "已向绑定邮箱发送一键登录确认链接。"
                        : "Sent a one-tap sign-in link to your verified email."
                    );
                  }}
                >
                  <AbbIcon icon={Mail} size="sm" />
                  <span className="text-xs font-semibold">
                    {isZh ? "使用邮箱继续" : "Continue with Email"}
                  </span>
                  <span className="w-4" />
                </AbbButton>

                <AbbButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between px-4"
                  onClick={() => {
                    setContactError(undefined);
                    setModalNotice(
                      isZh
                        ? "正在等待本机 Passkey / 面容 ID 确认。"
                        : "Waiting for device Passkey / Face ID confirmation."
                    );
                  }}
                >
                  <AbbIcon icon={Lock} size="sm" />
                  <span className="text-xs font-semibold">
                    {isZh ? "使用通行密钥 (Passkey)" : "Continue with Passkey"}
                  </span>
                  <span className="w-4" />
                </AbbButton>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
