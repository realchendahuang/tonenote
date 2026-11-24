import {
  AlertCircle,
  Check,
  Compass,
  Flame,
  Landmark,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  GeoArchCard,
  GeoBadge,
  GeoButton,
  GeoIcon,
  GeoInput,
  GeoKhatamBorder,
  GeoKhatamMark,
  GeoTabs,
  GeoToggle,
  type GeoFoldOrder,
  type GeoGlazePalette,
  type GeoLocale,
} from "../primitives";

interface GuildFormErrors {
  email?: string;
  guildId?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GUILD_ID_RE = /^QSR-[A-Z0-9-]{4,}$/i;

export default function IslamicGeometricAuthAndSettings({ locale = "zh" }: { locale?: GeoLocale }) {
  const isZh = locale === "zh";

  const [artisanName, setArtisanName] = React.useState(
    isZh ? "塔里克·本·萨利姆 · 首席釉砖匠师" : "Tariq Al-Mansur · Master Zellige Artisan"
  );
  const [email, setEmail] = React.useState("tariq@qasrtessera.studio");
  const [guildId, setGuildId] = React.useState("QSR-KHM-083");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<GuildFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Studio & Kiln Preferences
  const [defaultFolds, setDefaultFolds] = React.useState<GeoFoldOrder>(8);
  const [defaultGlaze, setDefaultGlaze] = React.useState<GeoGlazePalette>("lapis");
  const [compassByDefault, setCompassByDefault] = React.useState(true);
  const [reductionKilnAlert, setReductionKilnAlert] = React.useState(true);
  const [gildedSealExport, setGildedSealExport] = React.useState(true);

  React.useEffect(() => {
    setArtisanName(
      isZh ? "塔里克·本·萨利姆 · 首席釉砖匠师" : "Tariq Al-Mansur · Master Zellige Artisan"
    );
  }, [isZh]);

  const validate = (): GuildFormErrors => {
    const next: GuildFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的工坊电子邮箱（例如 name@qasrtessera.studio）。"
        : "Enter a valid studio email address (e.g. name@qasrtessera.studio).";
    }
    if (!GUILD_ID_RE.test(guildId.trim())) {
      next.guildId = isZh
        ? "行会匠师印号需以 QSR- 开头并附带至少 4 位编号（如 QSR-KHM-083）。"
        : "Guild seal ID must start with QSR- followed by at least 4 characters (e.g. QSR-KHM-083).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位工坊秘钥以核验匠师权限。"
        : "Enter your guild passphrase (at least 6 characters) to continue.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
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

  const fillDemo = () => {
    setEmail("tariq@qasrtessera.studio");
    setGuildId("QSR-KHM-083");
    setPassphrase("khatam-1040c");
    setErrors({});
  };

  return (
    <div className="geo-root min-h-full w-full overflow-x-hidden">
      <GeoKhatamBorder variant="frieze" />

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <GeoBadge tone="cobalt">
              <GeoIcon icon={Landmark} size="xs" />
              <span>{isZh ? "星纹工坊行会 · 账户与窑务" : "QASR ARTISAN GUILD & KILN PREFS"}</span>
            </GeoBadge>
            <GeoBadge tone={signedIn ? "turquoise" : "muted"}>
              <GeoIcon icon={signedIn ? ShieldCheck : Compass} size="xs" />
              <span>
                {signedIn
                  ? isZh
                    ? "匠师已验印 · 4 号窑在线"
                    : "VERIFIED · KILN 04 LINKED"
                  : isZh
                    ? "访客浏览态"
                    : "GUEST SESSION"}
              </span>
            </GeoBadge>
          </div>
          <h1 className="geo-display text-3xl font-bold text-[var(--geo-ink)] sm:text-4xl">
            {isZh
              ? "匠师工坊验印登录与烧制默认设定"
              : "Artisan Guild Sign-In & Ceramic Kiln Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Artisan Guild Sign-In with Real Validation */}
          <section
            style={{
              borderColor: "var(--geo-rule-strong)",
              backgroundColor: "var(--geo-bg-surface)",
              borderRadius: "var(--geo-radius-tile)",
            }}
            className="min-w-0 border p-6 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="geo-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                  {isZh ? "01 · 匠师行会身份核验" : "01 · ARTISAN GUILD VERIFICATION"}
                </span>
                <h2 className="geo-display mt-1 text-xl font-bold text-[var(--geo-ink)]">
                  {isZh
                    ? "登录管理庭院委约与窑炉排程"
                    : "Sign In to Manage Commissions & Kiln Batches"}
                </h2>
              </div>
              <GeoKhatamMark className="h-9 w-9 shrink-0" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--geo-terracotta)",
                  backgroundColor: "var(--geo-terracotta-soft)",
                  color: "var(--geo-terracotta-text)",
                }}
                className="mb-4 flex items-start gap-2 rounded-[4px] border p-3 text-xs font-medium"
              >
                <GeoIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "请先修正下方标红的匠师档案字段后再提交验印。"
                    : "Please resolve the highlighted credential fields below before signing in."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <GeoInput
                id="geo-email"
                type="email"
                label={isZh ? "工坊电子邮箱" : "ARTISAN EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@qasrtessera.studio"
                error={errors.email}
              />

              <GeoInput
                id="geo-guild-id"
                type="text"
                mono
                label={isZh ? "行会匠师印号" : "GUILD SEAL ID"}
                value={guildId}
                onChange={(e) => {
                  setGuildId(e.target.value);
                  setSignedIn(false);
                  if (errors.guildId) setErrors((prev) => ({ ...prev, guildId: undefined }));
                }}
                placeholder="QSR-KHM-083"
                error={errors.guildId}
              />

              <GeoInput
                id="geo-passphrase"
                type="password"
                label={isZh ? "工坊登录秘钥" : "GUILD PASSPHRASE"}
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setSignedIn(false);
                  if (errors.passphrase) setErrors((prev) => ({ ...prev, passphrase: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可测试错误校验）"
                    : "Min. 6 characters (submit empty to test validation)"
                }
                error={errors.passphrase}
                hint={
                  isZh
                    ? "点击「填入演示凭据」即可填充有效秘钥完成验印。"
                    : "Click 'Fill Demo Credentials' to test verified guild sign-in."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <GeoButton type="submit" variant="cobalt" loading={submitting}>
                  {!submitting ? <GeoIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验匠师印章..."
                        : "Verifying Seal..."
                      : signedIn
                        ? isZh
                          ? "已完成行会验印"
                          : "Guild Verified"
                        : isZh
                          ? "登录星纹工坊"
                          : "Sign In to Guild"}
                  </span>
                </GeoButton>
                <GeoButton size="sm" variant="outline" onClick={fillDemo}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </GeoButton>
                {signedIn ? (
                  <GeoButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSignedIn(false);
                      setPassphrase("");
                    }}
                  >
                    <span>{isZh ? "退出验印" : "Sign Out"}</span>
                  </GeoButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--geo-turquoise)",
                  backgroundColor: "var(--geo-turquoise-soft)",
                  color: "var(--geo-ink)",
                }}
                className="geo-tile-emerge mt-5 space-y-2.5 rounded-[4px] border p-4 text-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--geo-turquoise-text)]">
                  <GeoIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${guildId.toUpperCase()} 已同步最新窑炉与庭院定制进度`
                      : `${guildId.toUpperCase()} connected to active kiln & courtyard queue`}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="rounded-[4px] border p-2.5"
                  >
                    <div className="geo-mono text-[10px] text-[var(--geo-gold-text)]">
                      {isZh ? "当前在烧窑次" : "ACTIVE KILN BATCH"}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--geo-ink)]">
                      {isZh ? "4 号还原窑 · 1040°C 保温" : "Kiln 04 · Holding 1040°C"}
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--geo-rule)",
                      backgroundColor: "var(--geo-bg-elevated)",
                    }}
                    className="rounded-[4px] border p-2.5"
                  >
                    <div className="geo-mono text-[10px] text-[var(--geo-cobalt-text)]">
                      {isZh ? "待交付庭院立面" : "COURTYARD DELIVERY"}
                    </div>
                    <div className="mt-1 font-semibold text-[var(--geo-ink)]">
                      {isZh ? "西厢马蹄拱 · 240 片青金星砖" : "West Arch · 240 Cobalt Tiles"}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </section>

          {/* Right Column (6): Studio Preferences + Live Illuminated Guild Credential */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <section
              style={{
                borderColor: "var(--geo-rule-strong)",
                backgroundColor: "var(--geo-bg-surface)",
                borderRadius: "var(--geo-radius-tile)",
              }}
              className="border p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="geo-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                    {isZh ? "02 · 默认对称与窑务偏好" : "02 · SYMMETRY & KILN DEFAULTS"}
                  </span>
                  <h2 className="geo-display mt-1 text-xl font-bold text-[var(--geo-ink)]">
                    {isZh
                      ? "工坊起稿参数与还原窑提醒"
                      : "Drafting Defaults & Reduction Kiln Alerts"}
                  </h2>
                </div>
                <GeoIcon
                  icon={SlidersHorizontal}
                  size="md"
                  className="text-[var(--geo-cobalt-text)]"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="geo-mono mb-1.5 text-[10px] uppercase text-[var(--geo-ink-muted)]">
                    {isZh ? "默认圆规分度阶数" : "DEFAULT SYMMETRY FOLD"}
                  </div>
                  <GeoTabs
                    value={String(defaultFolds)}
                    onChange={(v) => setDefaultFolds(Number(v) as GeoFoldOrder)}
                    options={[
                      { value: "6", label: "6-Fold" },
                      { value: "8", label: "8-Fold" },
                      { value: "10", label: "10-Fold" },
                      { value: "12", label: "12-Fold" },
                    ]}
                  />
                </div>

                <div>
                  <div className="geo-mono mb-1.5 text-[10px] uppercase text-[var(--geo-ink-muted)]">
                    {isZh ? "默认主施釉色" : "DEFAULT PRIMARY GLAZE"}
                  </div>
                  <GeoTabs
                    value={defaultGlaze}
                    onChange={setDefaultGlaze}
                    options={[
                      { value: "lapis", label: isZh ? "皇家青金" : "Lapis" },
                      { value: "turquoise", label: isZh ? "非斯松石" : "Turquoise" },
                      { value: "brass", label: isZh ? "锻磨黄铜" : "Brass" },
                      { value: "alhambra", label: isZh ? "雪花石膏" : "Alabaster" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--geo-rule)" }} className="divide-y border-t pt-2">
                  {[
                    {
                      title: isZh
                        ? "新建星纹默认开启圆规构造线"
                        : "Show Compass Construction on New Drafts",
                      desc: isZh
                        ? "起稿时自动叠印分度圆周与辐射轴线。"
                        : "Renders radial brass divider guides automatically.",
                      checked: compassByDefault,
                      onChange: setCompassByDefault,
                    },
                    {
                      title: isZh
                        ? "还原窑 1040°C 恒温节点提醒"
                        : "1040°C Reduction Kiln Soak Alerts",
                      desc: isZh
                        ? "当青金与黄铜虹彩釉进入降温阶段时发送通知。"
                        : "Alerts the bench when lustre glazes enter cool-down.",
                      checked: reductionKilnAlert,
                      onChange: setReductionKilnAlert,
                    },
                    {
                      title: isZh
                        ? "切料图导出附带工坊泥金印章"
                        : "Stamp Cut Sheets with Guild Medallion",
                      desc: isZh
                        ? "在建筑施工蓝图角标自动附印行会编号与灰缝公差。"
                        : "Embeds guild seal ID and grout tolerances on exported plans.",
                      checked: gildedSealExport,
                      onChange: setGildedSealExport,
                    },
                  ].map((pref) => (
                    <div
                      key={pref.title}
                      style={{ borderColor: "var(--geo-rule-faint)" }}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--geo-ink)]">
                          {pref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--geo-ink-muted)]">
                          {pref.desc}
                        </div>
                      </div>
                      <GeoToggle
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Live Illuminated Artisan Credential Medallion */}
            <GeoArchCard
              arch="horseshoe"
              title={isZh ? "工坊行会实时纹章凭据" : "LIVE ARTISAN GUILD CREDENTIAL"}
              subtitle={`${guildId.toUpperCase()} · ${defaultFolds}-FOLD ${defaultGlaze.toUpperCase()}`}
              badge={
                <GeoBadge tone="gold">
                  <GeoIcon icon={Sparkles} size="xs" />
                  <span>SEAL ACTIVE</span>
                </GeoBadge>
              }
            >
              <div
                style={{
                  borderColor: "var(--geo-plate-rule)",
                  backgroundColor: "var(--geo-plate-bg)",
                  color: "var(--geo-plate-ink)",
                }}
                className="rounded-[4px] border p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="geo-mono text-[10px] uppercase text-[var(--geo-plate-gold)]">
                      QASR TESSERA STUDIO · GUILD REGISTRY
                    </div>
                    <div className="geo-display mt-1 truncate text-base font-bold text-[var(--geo-plate-ink)]">
                      {artisanName}
                    </div>
                    <div className="geo-mono mt-1 truncate text-[11px] text-[var(--geo-plate-muted)]">
                      {email}
                    </div>
                  </div>
                  <GeoKhatamMark className="h-11 w-11 shrink-0" />
                </div>

                <div
                  style={{ borderColor: "var(--geo-plate-rule)" }}
                  className="geo-mono mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[10px] text-[var(--geo-plate-muted)]"
                >
                  <span className="inline-flex items-center gap-1 text-[var(--geo-plate-gold)]">
                    <GeoIcon icon={Flame} size="xs" />
                    <span>{reductionKilnAlert ? "KILN ALERT ON" : "MANUAL LOG"}</span>
                  </span>
                  <span>
                    {compassByDefault ? "COMPASS ON" : "CLEAN VIEW"} ·{" "}
                    {gildedSealExport ? "GILDED STAMP" : "PLAIN EXPORT"}
                  </span>
                </div>
              </div>
            </GeoArchCard>
          </div>
        </div>
      </div>
    </div>
  );
}
