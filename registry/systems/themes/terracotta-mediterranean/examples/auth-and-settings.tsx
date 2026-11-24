import { CheckCircle2, KeyRound, Leaf, Sparkles } from "lucide-react";
import * as React from "react";
import {
  TrcArchCard,
  TrcArchMark,
  TrcBadge,
  TrcButton,
  TrcIcon,
  TrcInput,
  TrcSwitch,
} from "../primitives";

type SettingsLocale = "zh" | "en";

export default function TerracottaAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  // Resident artisan authentication form
  const [studioKey, setStudioKey] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [passphrase, setPassphrase] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  // Studio atmosphere preferences
  const [plasterFinish, setPlasterFinish] = React.useState<"troweled" | "travertine">("troweled");
  const [preferredGlaze, setPreferredGlaze] = React.useState<"terracotta" | "cobalt" | "olive">(
    "terracotta"
  );
  const [useArches, setUseArches] = React.useState(true);
  const [kilnDigest, setKilnDigest] = React.useState(true);

  const keyValid = /^CS08-\d{3}$/i.test(studioKey.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const passValid = passphrase.trim().length >= 8;

  const keyError =
    submitted && !keyValid
      ? isZh
        ? "驻地编号需符合 CS08-XXX 格式（如 CS08-042）。"
        : "Residency key must match CS08-XXX (e.g. CS08-042)."
      : undefined;

  const emailError =
    submitted && !emailValid
      ? isZh
        ? "请输入有效的工坊联系邮箱。"
        : "Enter a valid studio email address."
      : undefined;

  const passError =
    submitted && !passValid
      ? isZh
        ? "窑房口令至少需 8 个字符。"
        : "Kiln passphrase must be at least 8 characters."
      : undefined;

  const fillDemo = () => {
    setStudioKey("CS08-042");
    setEmail("elena.rossi@casasolis-atelier.example");
    setPassphrase("Calce-Argilla-1020");
    setSubmitted(false);
    setVerified(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (keyValid && emailValid && passValid) {
      setVerified(true);
    } else {
      setVerified(false);
    }
  };

  return (
    <div
      className={`trc-root min-h-full w-full overflow-x-hidden ${plasterFinish === "troweled" ? "trc-limewash-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="trc-courtyard-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TrcArchMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="trc-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--trc-olive-text)] uppercase">
                CASA SOLIS · ARTISAN RESIDENCY PORTAL
              </div>
              <h1 className="trc-display text-2xl font-semibold text-[var(--trc-ink)]">
                {isZh ? "驻地陶艺家认证与庭院偏好" : "Artisan Residency Key & Studio Preferences"}
              </h1>
            </div>
          </div>
          <TrcBadge tone={verified ? "olive" : "terracotta"}>
            {verified
              ? isZh
                ? "驻地密钥已核验"
                : "RESIDENT VERIFIED"
              : isZh
                ? "待核验密钥"
                : "KEY REQUIRED"}
          </TrcBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Residency Login Card */}
          <TrcArchCard
            eyebrow="STUDIO KEY · CS-08"
            title={isZh ? "陶艺驻地工坊登录" : "Resident Artisan Sign-In"}
            trim="terracotta"
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <TrcInput
                label={isZh ? "驻地工坊编号" : "Residency Key ID"}
                placeholder="CS08-042"
                value={studioKey}
                onChange={(e) => setStudioKey(e.target.value)}
                error={keyError}
              />
              <TrcInput
                label={isZh ? "工坊电子邮箱" : "Atelier Email"}
                type="email"
                placeholder="artisan@casasolis-atelier.example"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError}
              />
              <TrcInput
                label={isZh ? "窑房访问口令" : "Kiln Passphrase"}
                type="password"
                placeholder="••••••••••••"
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                error={passError}
                hint={
                  isZh
                    ? "核验后可预约秋冬季共享拉坯机与电窑排期。"
                    : "Unlocks wheel reservations and shared seasonal kiln firings."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <TrcButton type="submit" variant="terracotta">
                  <TrcIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "核验驻地密钥" : "Verify Studio Key"}</span>
                </TrcButton>
                <TrcButton type="button" variant="limewash" onClick={fillDemo}>
                  <TrcIcon icon={Sparkles} size="sm" />
                  <span>{isZh ? "填入示范凭证" : "Fill Demo Key"}</span>
                </TrcButton>
              </div>

              {verified && (
                <div
                  role="status"
                  style={{
                    borderColor: "var(--trc-olive)",
                    backgroundColor: "var(--trc-olive-soft)",
                    borderRadius: "var(--trc-radius-control)",
                  }}
                  className="flex items-start gap-2.5 border p-3.5 text-xs text-[var(--trc-olive-text)]"
                >
                  <TrcIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                  <div className="min-w-0">
                    <div className="trc-mono font-semibold uppercase">
                      {isZh
                        ? `欢迎回到索利斯工坊 · ${studioKey.toUpperCase()}`
                        : `WELCOME BACK TO CASA SOLIS · ${studioKey.toUpperCase()}`}
                    </div>
                    <p className="mt-0.5 text-[var(--trc-ink-secondary)]">
                      {isZh
                        ? "已开启第 15 窑排期预订与石灰壁面配方库权限。"
                        : "Kiln Batch #15 reservations and slaked-lime plaster notes are now active."}
                    </p>
                  </div>
                </div>
              )}
            </form>
          </TrcArchCard>

          {/* Tactile Studio Preferences */}
          <TrcArchCard
            eyebrow="TACTILE MATERIAL SETTINGS"
            title={
              isZh ? "石灰肌理、釉彩与慢生活设定" : "Limewash, Glaze & Slow-Living Preferences"
            }
            trim="olive"
            className="lg:col-span-6"
          >
            <div className="space-y-5">
              {/* Plaster Finish */}
              <div className="space-y-2">
                <div className="trc-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--trc-ink-secondary)] uppercase">
                  {isZh ? "墙面石灰肌理" : "Wall Plaster Finish"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <TrcButton
                    size="sm"
                    variant={plasterFinish === "troweled" ? "terracotta" : "limewash"}
                    onClick={() => setPlasterFinish("troweled")}
                  >
                    {isZh ? "手工刮抹石灰" : "Hand-Troweled Calce"}
                  </TrcButton>
                  <TrcButton
                    size="sm"
                    variant={plasterFinish === "travertine" ? "terracotta" : "limewash"}
                    onClick={() => setPlasterFinish("travertine")}
                  >
                    {isZh ? "平滑洞石微光" : "Smooth Travertine"}
                  </TrcButton>
                </div>
              </div>

              {/* Preferred Glaze */}
              <div className="space-y-2 border-t border-[var(--trc-border)] pt-4">
                <div className="trc-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--trc-ink-secondary)] uppercase">
                  {isZh ? "偏好地中海釉色" : "Preferred Ceramic Glaze Accent"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <TrcButton
                    size="sm"
                    variant={preferredGlaze === "terracotta" ? "terracotta" : "limewash"}
                    onClick={() => setPreferredGlaze("terracotta")}
                  >
                    {isZh ? "窑烧赤陶" : "Terracotta"}
                  </TrcButton>
                  <TrcButton
                    size="sm"
                    variant={preferredGlaze === "cobalt" ? "cobalt" : "limewash"}
                    onClick={() => setPreferredGlaze("cobalt")}
                  >
                    {isZh ? "爱琴海钴蓝" : "Cobalt"}
                  </TrcButton>
                  <TrcButton
                    size="sm"
                    variant={preferredGlaze === "olive" ? "olive" : "limewash"}
                    onClick={() => setPreferredGlaze("olive")}
                  >
                    {isZh ? "日晒橄榄" : "Olive"}
                  </TrcButton>
                </div>
              </div>

              {/* Studio Toggles */}
              <div className="space-y-3.5 border-t border-[var(--trc-border)] pt-4">
                <TrcSwitch
                  checked={useArches}
                  onChange={setUseArches}
                  label={isZh ? "展示圆拱建筑画框" : "Display Vaulted Archway Frames"}
                  description={
                    isZh
                      ? "在作品展台与庭院图集顶部应用爱琴海半圆拱曲率。"
                      : "Crowns featured ceramic plates with rounded Cycladic arches."
                  }
                />
                <TrcSwitch
                  checked={kilnDigest}
                  onChange={setKilnDigest}
                  label={isZh ? "订阅每季出窑慢邮简报" : "Seasonal Kiln Unloading Dispatch"}
                  description={
                    isZh
                      ? "每季仅发出一封静谧纸质风简报，零高频营销打扰。"
                      : "One calm editorial letter per season with zero marketing noise."
                  }
                />
              </div>

              {/* Active Preference Summary Alcove */}
              <div
                style={{ borderColor: "var(--trc-border)" }}
                className={`trc-alcove flex items-center justify-between gap-3 border p-4 ${useArches ? "trc-arch-top" : "rounded-lg"}`}
              >
                <div className="min-w-0">
                  <div className="trc-mono text-[10px] font-semibold text-[var(--trc-ink-muted)] uppercase">
                    {isZh ? "当前工坊配置" : "ACTIVE STUDIO PROFILE"}
                  </div>
                  <div className="trc-display mt-0.5 text-sm font-semibold text-[var(--trc-ink)]">
                    {plasterFinish === "troweled"
                      ? isZh
                        ? "手工刮抹石灰 · "
                        : "Hand-Troweled Calce · "
                      : isZh
                        ? "平滑洞石 · "
                        : "Smooth Travertine · "}
                    {preferredGlaze.toUpperCase()}
                  </div>
                </div>
                <TrcBadge tone={preferredGlaze}>
                  <TrcIcon icon={Leaf} size="xs" />
                  <span>{kilnDigest ? "SEASONAL" : "QUIET"}</span>
                </TrcBadge>
              </div>
            </div>
          </TrcArchCard>
        </div>
      </div>
    </div>
  );
}
