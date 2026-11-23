import { Check, KeyRound, LogOut, ShieldCheck, SlidersHorizontal, UserCheck } from "lucide-react";
import * as React from "react";
import {
  McaBadge,
  McaButton,
  McaCutoutCard,
  McaIcon,
  McaInput,
  McaStarburstMark,
  McaSwitch,
  McaTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type ClubAccent = "tangerine" | "turquoise" | "avocado";

interface FormErrors {
  email?: string;
  memberId?: string;
  passkey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MEMBER_ID_RE = /^SP59-[A-Z0-9-]{3,}$/i;

export default function MidcenturyAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("r.neutra@solsticepalm59.org");
  const [memberId, setMemberId] = React.useState("SP59-PS-104");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [clubAccent, setClubAccent] = React.useState<ClubAccent>("turquoise");
  const [breezeGrid, setBreezeGrid] = React.useState(true);
  const [buoyantMotion, setBuoyantMotion] = React.useState(true);
  const [vinylDigest, setVinylDigest] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的沙龙会员邮箱（例如 member@solsticepalm59.org）。"
        : "Enter a valid club email address (e.g. member@solsticepalm59.org).";
    }
    if (!MEMBER_ID_RE.test(memberId.trim())) {
      next.memberId = isZh
        ? "会员卡号须以 SP59- 开头并附带至少 3 位字符（如 SP59-PS-104）。"
        : "Club ID must begin with SP59- followed by 3+ characters (e.g. SP59-PS-104).";
    }
    if (passkey.trim().length < 6) {
      next.passkey = isZh
        ? "听音室通行口令至少需要 6 位字符。"
        : "Lounge passkey must be at least 6 characters.";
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
    }, 320);
  };

  const fillDemo = () => {
    setEmail("r.neutra@solsticepalm59.org");
    setMemberId("SP59-PS-104");
    setPasskey("palm-1959");
    setErrors({});
  };

  const saveSettings = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className={`mca-root min-h-full w-full overflow-x-hidden ${breezeGrid ? "mca-breeze-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-cut)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-2 p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <McaStarburstMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mca-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--mca-turquoise-text)]">
                SOLSTICE PALM CLUB 59 · {isZh ? "会员名录与沙龙偏好" : "CLUB REGISTRY"}
              </div>
              <h1 className="mca-display text-2xl font-extrabold sm:text-3xl">
                {isZh ? "沙龙通行核验与设定" : "MEMBER SIGN-IN & LOUNGE SETTINGS"}
              </h1>
            </div>
          </div>
          <McaBadge tone={signedIn ? "avocado" : "walnut"}>
            <McaIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "会员已入席"
                  : "MEMBER CHECKED IN"
                : isZh
                  ? "待核验会员卡"
                  : "AWAITING CARD"}
            </span>
          </McaBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <McaCutoutCard
              accent={clubAccent}
              code="AUTH · SP59"
              title={isZh ? "棕榈泉原子俱乐部登录" : "SOLSTICE PALM MEMBER SIGN-IN"}
            >
              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      borderColor: "var(--mca-border)",
                      backgroundColor: "var(--mca-avocado-soft)",
                      borderRadius: "var(--mca-radius-cut)",
                    }}
                    className="border-2 p-4"
                  >
                    <div className="mca-mono flex items-center gap-2 text-xs font-semibold uppercase text-[var(--mca-avocado-text)]">
                      <McaIcon icon={Check} size="sm" />
                      <span>
                        {isZh ? "欢迎进入 1959 听音档案室" : "WELCOME TO THE 1959 HI-FI ARCHIVE"}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="mca-mono font-bold">{memberId}</div>
                      <div className="text-xs text-[var(--mca-ink-secondary)]">{email}</div>
                    </div>
                  </div>
                  <McaButton
                    variant="surface"
                    onClick={() => {
                      setSignedIn(false);
                      setPasskey("");
                    }}
                  >
                    <McaIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "退出会员会话" : "Sign Out Member"}</span>
                  </McaButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <McaInput
                    label={isZh ? "会员电子邮箱" : "CLUB EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />
                  <McaInput
                    label={isZh ? "沙龙会员卡号 (SP59-*)" : "MEMBER CARD ID (SP59-*)"}
                    value={memberId}
                    onChange={(e) => setMemberId(e.target.value)}
                    error={errors.memberId}
                  />
                  <McaInput
                    label={isZh ? "听音室通行口令" : "LOUNGE PASSKEY"}
                    type="password"
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder={
                      isZh
                        ? "至少 6 位字符（可点示范填充）"
                        : "At least 6 characters (or demo fill)"
                    }
                    error={errors.passkey}
                  />
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <McaButton type="submit" variant={clubAccent} pill loading={submitting}>
                      <McaIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "核验并进入沙龙" : "Verify & Enter Lounge"}</span>
                    </McaButton>
                    <McaButton variant="surface" onClick={fillDemo}>
                      {isZh ? "填充示范会员卡" : "Fill Demo Card"}
                    </McaButton>
                  </div>
                </form>
              )}
            </McaCutoutCard>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <McaCutoutCard
              accent="mustard"
              code="PREFS · LOUNGE"
              title={isZh ? "沙龙色调与质感偏好设定" : "LOUNGE PALETTE & TEXTURE PREFS"}
            >
              <div className="space-y-5">
                <div>
                  <div className="mca-mono mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                    <McaIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "首选原子强调色" : "PREFERRED ATOMIC ACCENT"}</span>
                  </div>
                  <McaTabs
                    value={clubAccent}
                    onChange={setClubAccent}
                    accent={clubAccent === "avocado" ? "walnut" : clubAccent}
                    items={[
                      { value: "turquoise", label: isZh ? "松石绿" : "Turquoise" },
                      { value: "tangerine", label: isZh ? "焦橘色" : "Tangerine" },
                      { value: "avocado", label: isZh ? "牛油果" : "Avocado" },
                    ]}
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--mca-border-subtle)",
                    backgroundColor: "var(--mca-bg-surface)",
                    borderRadius: "var(--mca-radius-cut)",
                  }}
                  className="space-y-4 border-2 p-4"
                >
                  <McaSwitch
                    checked={breezeGrid}
                    onChange={setBreezeGrid}
                    label={isZh ? "背景棕榈泉通风花砖纹" : "Palm Springs Breeze-Block Grid"}
                    description={
                      isZh
                        ? "呈现 32px 菱格混凝土光影底纹"
                        : "Displays 32px diamond breeze-block mesh"
                    }
                  />
                  <McaSwitch
                    checked={buoyantMotion}
                    onChange={setBuoyantMotion}
                    label={isZh ? "启用 1959 轻快微弹动效" : "Buoyant 1959 Atomic Motion"}
                    description={
                      isZh
                        ? "按钮与卡片应用轻盈 1.15 过冲曲线"
                        : "Uses gentle 1.15 jazz-swing settle curve"
                    }
                  />
                  <McaSwitch
                    checked={vinylDigest}
                    onChange={setVinylDigest}
                    label={isZh ? "订阅月度黑胶与片头选辑" : "Monthly Vinyl & Title-Card Digest"}
                    description={
                      isZh
                        ? "每月推送一份净室中世纪图谱"
                        : "Curated monthly midcentury design plate"
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <McaButton variant="walnut" onClick={saveSettings}>
                    {isZh ? "保存沙龙偏好" : "Save Lounge Preferences"}
                  </McaButton>
                  {savedNotice && (
                    <McaBadge tone="mustard">
                      <McaIcon icon={Check} size="xs" />
                      <span>{isZh ? "偏好已保存" : "PREFS SAVED"}</span>
                    </McaBadge>
                  )}
                </div>
              </div>
            </McaCutoutCard>
          </div>
        </div>
      </div>
    </div>
  );
}
