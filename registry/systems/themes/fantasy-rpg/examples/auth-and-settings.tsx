import {
  AlertCircle,
  Check,
  Crown,
  Dices,
  Flame,
  MapPin,
  ScrollText,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  RpgBadge,
  RpgButton,
  RpgCrestMark,
  RpgFrame,
  RpgIcon,
  RpgInput,
  RpgMeter,
  RpgTabs,
  RpgToggle,
  type RpgLocale,
} from "../primitives";

type DiceSystem = "d20" | "2d6" | "3d6";
type ScrollDensity = "illuminated" | "compact" | "ledger";

interface GuildFormErrors {
  email?: string;
  crestId?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CREST_ID_RE = /^ASH-[A-Z0-9-]{4,}$/i;

export default function FantasyRpgAuthAndSettings({ locale = "zh" }: { locale?: RpgLocale }) {
  const isZh = locale === "zh";

  const [adventurerName, setAdventurerName] = React.useState(
    isZh ? "瑟伦·维尔 · 余烬守灯骑士" : "Seren Vale · Ember Warden"
  );
  const [email, setEmail] = React.useState("seren.vale@ashvaleguild.org");
  const [crestId, setCrestId] = React.useState("ASH-VALE-053");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<GuildFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  // Live Dice & Scroll Preferences
  const [diceSystem, setDiceSystem] = React.useState<DiceSystem>("d20");
  const [scrollDensity, setScrollDensity] = React.useState<ScrollDensity>("illuminated");
  const [parchmentGrain, setParchmentGrain] = React.useState(true);
  const [tabularBreakdown, setTabularBreakdown] = React.useState(true);
  const [critBanner, setCritBanner] = React.useState(true);
  const [hearthPulse, setHearthPulse] = React.useState(true);

  React.useEffect(() => {
    setAdventurerName(isZh ? "瑟伦·维尔 · 余烬守灯骑士" : "Seren Vale · Ember Warden");
  }, [isZh]);

  const validateGuildForm = (): GuildFormErrors => {
    const next: GuildFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的冒险者驿站邮箱（例如 seren.vale@ashvaleguild.org）。"
        : "Enter a valid guild courier email (e.g. seren.vale@ashvaleguild.org).";
    }
    if (!CREST_ID_RE.test(crestId.trim())) {
      next.crestId = isZh
        ? "公会纹章编号必须以 ASH- 开头并包含至少 4 位字符（如 ASH-VALE-053）。"
        : "Guild Crest ID must start with ASH- followed by at least 4 characters (e.g. ASH-VALE-053).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位公会密语以验证火漆印章。"
        : "Enter your guild passphrase (at least 6 characters) to verify your seal.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validateGuildForm();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setVerified(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 320);
  };

  const fillDemoCredentials = () => {
    setEmail("seren.vale@ashvaleguild.org");
    setCrestId("ASH-VALE-053");
    setPassphrase("ashvale-lantern-4");
    setErrors({});
  };

  return (
    <div
      className={`rpg-root min-h-full w-full overflow-x-hidden ${parchmentGrain ? "rpg-parchment" : ""}`}
    >
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <RpgBadge tone="gold">
                <RpgIcon icon={ScrollText} size="xs" />
                <span>{isZh ? "冒险者公会纹章登记" : "ADVENTURER GUILD REGISTRY"}</span>
              </RpgBadge>
              <RpgBadge tone={verified ? "xp" : "muted"}>
                <RpgIcon icon={verified ? ShieldCheck : Crown} size="xs" />
                <span>
                  {verified
                    ? isZh
                      ? "火漆印章已核验"
                      : "CHARTER VERIFIED"
                    : isZh
                      ? "访客旅人状态"
                      : "UNSEALED SESSION"}
                </span>
              </RpgBadge>
            </div>
            <RpgBadge tone="plate">
              <RpgIcon icon={Dices} size="xs" />
              <span>
                {diceSystem.toUpperCase()} · {scrollDensity.toUpperCase()}
              </span>
            </RpgBadge>
          </div>

          <h1 className="rpg-display text-3xl font-bold text-[var(--rpg-ink)] sm:text-4xl">
            {isZh
              ? "公会名册登录与骰盘卷轴偏好"
              : "Guild Registry Sign-In & Dice / Scroll Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Adventurer Guild Registry Sign-In Form */}
          <RpgFrame className="p-6 lg:col-span-6">
            <div className="mb-5 flex items-center justify-between gap-3 border-b border-[var(--rpg-border)] pb-4">
              <div className="min-w-0">
                <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                  {isZh ? "01 · 公会火漆验印" : "01 · GUILD CHARTER VERIFICATION"}
                </span>
                <h2 className="rpg-display mt-1 text-xl font-bold text-[var(--rpg-ink)]">
                  {isZh ? "登录烬谷守灯人名册" : "Sign In to the Ashvale Guild Roster"}
                </h2>
              </div>
              <RpgCrestMark className="h-9 w-9 shrink-0 text-[var(--rpg-ink)]" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--rpg-hp)",
                  backgroundColor: "var(--rpg-hp-soft)",
                  color: "var(--rpg-hp-text)",
                }}
                className="mb-4 flex items-start gap-2 rounded-[2px] border p-3 text-xs font-medium"
              >
                <RpgIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "请先修正下方标红的公会名册字段后再提交验印。"
                    : "Please resolve the highlighted guild registry fields below before signing in."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <RpgInput
                id="rpg-email"
                type="email"
                label={isZh ? "冒险者驿站邮箱" : "GUILD COURIER EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setVerified(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="seren.vale@ashvaleguild.org"
                error={errors.email}
              />

              <RpgInput
                id="rpg-crest-id"
                type="text"
                mono
                label={isZh ? "公会纹章编号 (ASH-*)" : "GUILD CREST ID (ASH-*)"}
                value={crestId}
                onChange={(e) => {
                  setCrestId(e.target.value);
                  setVerified(false);
                  if (errors.crestId) setErrors((prev) => ({ ...prev, crestId: undefined }));
                }}
                placeholder="ASH-VALE-053"
                error={errors.crestId}
              />

              <RpgInput
                id="rpg-passphrase"
                type="password"
                label={isZh ? "火漆口令" : "GUILD PASSPHRASE"}
                value={passphrase}
                onChange={(e) => {
                  setPassphrase(e.target.value);
                  setVerified(false);
                  if (errors.passphrase) setErrors((prev) => ({ ...prev, passphrase: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空提交可测试校验提示）"
                    : "Min. 6 characters (submit empty to test validation)"
                }
                error={errors.passphrase}
                hint={
                  isZh
                    ? "点击「填入演示凭据」可一键加载守灯骑士测试账号。"
                    : "Click 'Fill Demo Credentials' to populate a verified Ashvale Warden crest."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <RpgButton type="submit" variant="gold" loading={submitting}>
                  {!submitting ? <RpgIcon icon={verified ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验火漆中..."
                        : "Verifying Seal..."
                      : verified
                        ? isZh
                          ? "公会名册已核验"
                          : "Charter Verified"
                        : isZh
                          ? "验印登录公会"
                          : "Verify & Sign In"}
                  </span>
                </RpgButton>
                <RpgButton size="sm" variant="outline" onClick={fillDemoCredentials}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </RpgButton>
                {verified ? (
                  <RpgButton
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setVerified(false);
                      setPassphrase("");
                    }}
                  >
                    <span>{isZh ? "解除验印" : "Sign Out"}</span>
                  </RpgButton>
                ) : null}
              </div>
            </form>

            {verified ? (
              <div
                style={{
                  borderColor: "var(--rpg-xp)",
                  backgroundColor: "var(--rpg-xp-soft)",
                }}
                className="rpg-scroll-unfurl mt-5 space-y-3 rounded-[3px] border p-4 text-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--rpg-xp-text)]">
                  <RpgIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${crestId.toUpperCase()} 已同步最新悬赏与旅队档案`
                      : `${crestId.toUpperCase()} synced with live guild dispatches`}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <div className="rpg-frame-inset p-2.5">
                    <div className="rpg-mono inline-flex items-center gap-1 text-[10px] text-[var(--rpg-gold-text)]">
                      <RpgIcon icon={MapPin} size="xs" />
                      <span>{isZh ? "驻扎分会" : "ASSIGNED HALL"}</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--rpg-ink)]">
                      {isZh ? "灰谷北隘 · 余烬提灯分会" : "North Pass · Cinder Lantern"}
                    </div>
                  </div>
                  <div className="rpg-frame-inset p-2.5">
                    <div className="rpg-mono inline-flex items-center gap-1 text-[10px] text-[var(--rpg-xp-text)]">
                      <RpgIcon icon={ScrollText} size="xs" />
                      <span>{isZh ? "待领悬赏" : "ACTIVE BOUNTY"}</span>
                    </div>
                    <div className="mt-1 font-semibold text-[var(--rpg-ink)]">
                      {isZh ? "沉钟古塔守火巡查 · +140 XP" : "Sunken Belltower Patrol · +140 XP"}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </RpgFrame>

          {/* Right Column (6): Dice/Scroll Preferences + Live Character Seal Card */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <RpgFrame className="p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div>
                  <span className="rpg-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--rpg-gold-text)]">
                    {isZh ? "02 · 骰盘与羊皮卷偏好" : "02 · DICE & SCROLL PREFERENCES"}
                  </span>
                  <h2 className="rpg-display mt-1 text-xl font-bold text-[var(--rpg-ink)]">
                    {isZh
                      ? "检定规则、卷轴版式与质感设定"
                      : "Roll Notation, Folio Density & Tactile FX"}
                  </h2>
                </div>
                <RpgIcon
                  icon={SlidersHorizontal}
                  size="md"
                  className="text-[var(--rpg-gold-text)]"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <div className="rpg-mono mb-1.5 text-[10px] uppercase text-[var(--rpg-ink-muted)]">
                    {isZh ? "默认桌面检定骰制" : "DEFAULT TABLETOP DICE SYSTEM"}
                  </div>
                  <RpgTabs
                    value={diceSystem}
                    onChange={setDiceSystem}
                    options={[
                      { value: "d20", label: "d20 SYSTEM" },
                      { value: "2d6", label: "2d6 NARRATIVE" },
                      { value: "3d6", label: "3d6 CLASSIC" },
                    ]}
                  />
                </div>

                <div>
                  <div className="rpg-mono mb-1.5 text-[10px] uppercase text-[var(--rpg-ink-muted)]">
                    {isZh ? "编年史卷轴边距风格" : "CHRONICLE MARGIN LAYOUT"}
                  </div>
                  <RpgTabs
                    value={scrollDensity}
                    onChange={setScrollDensity}
                    options={[
                      { value: "illuminated", label: isZh ? "泥金宽卷" : "Illuminated" },
                      { value: "compact", label: isZh ? "紧凑战报" : "Compact" },
                      { value: "ledger", label: isZh ? "账簿等宽" : "Ledger" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--rpg-border)" }}
                  className="divide-y divide-[var(--rpg-border-faint)] border-t pt-2"
                >
                  {[
                    {
                      title: isZh ? "启用羊皮纸与橡木细纹" : "Parchment & Oak Grain Texture",
                      desc: isZh
                        ? "以纯 CSS 渐变模拟古旧羊皮纸微颗粒底纹。"
                        : "Renders pure-CSS subtle vellum and oak surface grain.",
                      checked: parchmentGrain,
                      onChange: setParchmentGrain,
                    },
                    {
                      title: isZh ? "展开等宽骰面加值明细" : "Tabular Dice Modifier Breakdown",
                      desc: isZh
                        ? "在编年史日志中完整保留原始骰点与属性加值公式。"
                        : "Prints exact raw die faces and stat modifiers in chronicle logs.",
                      checked: tabularBreakdown,
                      onChange: setTabularBreakdown,
                    },
                    {
                      title: isZh ? "大成功 / 大失败纹章高亮" : "NAT 20 / NAT 1 Crest Banner",
                      desc: isZh
                        ? "掷出极值点数时在骰盘顶部展示祖母绿或红宝石印记。"
                        : "Highlights natural 20 and natural 1 outcomes with jewel tags.",
                      checked: critBanner,
                      onChange: setCritBanner,
                    },
                    {
                      title: isZh ? "壁炉余烬呼吸灯标" : "Hearth Ember Vigil Pulse",
                      desc: isZh
                        ? "在角色印章卡上保留缓慢呼吸的余烬灯标（遵守减少动效设定）。"
                        : "Keeps a subtle hearth lantern pulse on the seal plaque (honors reduced motion).",
                      checked: hearthPulse,
                      onChange: setHearthPulse,
                    },
                  ].map((pref) => (
                    <div key={pref.title} className="flex items-center justify-between gap-4 py-3">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[var(--rpg-ink)]">
                          {pref.title}
                        </div>
                        <div className="mt-0.5 text-xs text-[var(--rpg-ink-muted)]">
                          {pref.desc}
                        </div>
                      </div>
                      <RpgToggle
                        checked={pref.checked}
                        onChange={pref.onChange}
                        ariaLabel={pref.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </RpgFrame>

            {/* Live Character Seal Card (Consistent Obsidian Oak Plaque) */}
            <section
              style={{
                borderColor: "var(--rpg-plate-border)",
                backgroundColor: "var(--rpg-plate-bg)",
                color: "var(--rpg-plate-ink)",
                boxShadow:
                  "inset 0 0 0 2px #120d0a, inset 0 0 0 3px #755b38, 0 10px 24px -10px rgba(0,0,0,0.65)",
              }}
              className="relative overflow-hidden rounded-[4px] border p-5"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 left-1.5 h-1.5 w-1.5 rotate-45 bg-[#e6c675]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-1.5 h-1.5 w-1.5 rotate-45 bg-[#e6c675]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1.5 left-1.5 h-1.5 w-1.5 rotate-45 bg-[#e6c675]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rotate-45 bg-[#e6c675]"
              />

              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span
                    style={{ backgroundColor: "var(--rpg-plate-gold-text)" }}
                    className={`h-2 w-2 rounded-full ${hearthPulse ? "rpg-ember-pulse" : ""}`}
                  />
                  <span className="rpg-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--rpg-plate-gold-text)]">
                    ASHVALE · CHARACTER SEAL
                  </span>
                </div>
                <span className="rpg-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--rpg-plate-xp-text)]">
                  {verified
                    ? isZh
                      ? "● 火漆已验"
                      : "● SEAL VERIFIED"
                    : isZh
                      ? "○ 待验印"
                      : "○ UNSEALED"}
                </span>
              </div>

              <div
                style={{ borderColor: "var(--rpg-plate-rule)" }}
                className="flex flex-wrap items-center justify-between gap-4 border-t border-b py-3.5"
              >
                <div className="min-w-0 flex-1">
                  <div className="rpg-mono text-[10px] uppercase text-[var(--rpg-plate-ink-muted)]">
                    {isZh ? "持印冒险者" : "REGISTERED WARDEN"}
                  </div>
                  <div className="rpg-display truncate text-lg font-bold text-[var(--rpg-plate-ink)]">
                    {adventurerName}
                  </div>
                  <div className="rpg-mono mt-0.5 truncate text-xs text-[var(--rpg-plate-gold-text)]">
                    {crestId.toUpperCase()} · {diceSystem.toUpperCase()}
                  </div>
                </div>
                <RpgCrestMark className="h-12 w-12 shrink-0 text-[var(--rpg-plate-ink)]" />
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <RpgMeter kind="hp" current={94} max={120} compact onDarkPlate />
                <RpgMeter kind="mp" current={48} max={60} compact onDarkPlate />
                <RpgMeter kind="xp" current={430} max={600} compact onDarkPlate />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--rpg-plate-ink-muted)]">
                <span className="rpg-mono inline-flex items-center gap-1.5">
                  <RpgIcon icon={Flame} size="xs" className="text-[var(--rpg-plate-gold-text)]" />
                  <span>{scrollDensity.toUpperCase()} FOLIO</span>
                </span>
                <span className="rpg-mono text-[var(--rpg-plate-gold-text)]">
                  {parchmentGrain ? "GRAIN ON" : "CLEAN VELLUM"} ·{" "}
                  {tabularBreakdown ? "FULL FORMULA" : "TOTAL ONLY"} ·{" "}
                  {critBanner ? "CRIT ON" : "QUIET"}
                </span>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
