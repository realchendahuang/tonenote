import { CheckCircle2, KeyRound, LogOut, Palette, Sparkles, UserCheck } from "lucide-react";
import * as React from "react";
import {
  KwpBadge,
  KwpButton,
  KwpCard,
  KwpIcon,
  KwpInput,
  KwpMochiMark,
  KwpSparkleSvg,
  KwpStickerArt,
  KwpTabs,
  KwpToggle,
  type KwpLocale,
  type KwpStickerId,
} from "../primitives";

type SugarLevel = "light" | "candy" | "extra";

export default function KawaiiPastelAuthAndSettings({ locale = "zh" }: { locale?: KwpLocale }) {
  const isZh = locale === "zh";
  const [handle, setHandle] = React.useState("@mochi_yumi");
  const [email, setEmail] = React.useState("yumi@mochipop.studio");
  const [password, setPassword] = React.useState("pastel2026");
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const [errors, setErrors] = React.useState<{
    handle?: string;
    email?: string;
    password?: string;
  }>({});

  // Stationery Preferences
  const [sugarLevel, setSugarLevel] = React.useState<SugarLevel>("candy");
  const [favSticker, setFavSticker] = React.useState<KwpStickerId>("strawberry");
  const [polkaPaper, setPolkaPaper] = React.useState(true);
  const [jellyMotion, setJellyMotion] = React.useState(true);
  const [moodPing, setMoodPing] = React.useState(true);
  const [savedToast, setSavedToast] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { handle?: string; email?: string; password?: string } = {};

    if (!/^@mochi_[a-z0-9_]{2,}$/i.test(handle.trim())) {
      nextErrors.handle = isZh
        ? "俱乐部昵称需以 @mochi_ 开头且后接至少 2 位字符（如 @mochi_yumi）。"
        : "Club handle must start with @mochi_ followed by 2+ characters (e.g. @mochi_yumi).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = isZh
        ? "请输入有效的手账护照邮箱地址。"
        : "Please enter a valid club passport email address.";
    }
    if (password.trim().length < 8) {
      nextErrors.password = isZh
        ? "护照密码至少需要 8 位字符哦。"
        : "Passport password must be at least 8 characters long.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 420);
  };

  return (
    <div className="kwp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Top Club Passport Header */}
        <KwpCard flavor="cream" className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <KwpMochiMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <h1 className="kwp-display text-xl font-bold">
                {isZh ? "麻薯波普手账护照与甜度设定" : "MochiPop Passport & Candy Prefs"}
              </h1>
              <p className="kwp-mono text-[10px] font-bold text-[var(--kwp-ink-muted)]">
                {isZh
                  ? "CLUB PASSPORT #080 · 双模粉彩同步"
                  : "CLUB PASSPORT #080 · DUAL-MODE STATIONERY"}
              </p>
            </div>
          </div>

          <KwpBadge flavor={signedIn ? "mint" : "strawberry"} sparkle>
            {signedIn
              ? isZh
                ? `已登录 · ${handle}`
                : `SIGNED IN · ${handle}`
              : isZh
                ? "待验证护照"
                : "PASSPORT LOCKED"}
          </KwpBadge>
        </KwpCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5: Passport Auth Form with Full Validation */}
          <KwpCard flavor="strawberry" className="space-y-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="kwp-display text-lg font-bold">
                {isZh ? "会员护照登录校验" : "Club Passport Sign-In"}
              </h2>
              <KwpSparkleSvg className="h-5 w-5" twinkle />
            </div>

            {signedIn ? (
              <div className="space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--kwp-bg-surface)",
                    borderColor: "var(--kwp-border)",
                    borderWidth: "2.5px",
                    boxShadow: "var(--kwp-shadow-jelly-sm)",
                  }}
                  className="space-y-2 rounded-3xl p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--kwp-mint-text)]">
                    <KwpIcon icon={CheckCircle2} size="sm" />
                    <span>{isZh ? "手账护照已解锁！" : "Club Passport Unlocked!"}</span>
                  </div>
                  <div className="kwp-mono space-y-1 text-xs font-bold text-[var(--kwp-ink-secondary)]">
                    <div>HANDLE: {handle}</div>
                    <div>EMAIL: {email}</div>
                    <div>STICKER VAULT: 48 SHEETS SYNCED</div>
                  </div>
                </div>

                <KwpButton variant="cream" size="sm" onClick={() => setSignedIn(false)}>
                  <KwpIcon icon={LogOut} size="xs" />
                  <span>{isZh ? "退出当前护照" : "Sign Out Passport"}</span>
                </KwpButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <KwpInput
                  label={isZh ? "俱乐部昵称 (@mochi_*)" : "CLUB HANDLE (@mochi_*)"}
                  value={handle}
                  onChange={(e) => setHandle(e.target.value)}
                  error={errors.handle}
                  hint={isZh ? "示例：@mochi_yumi" : "Example: @mochi_yumi"}
                />
                <KwpInput
                  type="email"
                  label={isZh ? "绑定邮箱" : "PASSPORT EMAIL"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errors.email}
                />
                <KwpInput
                  type="password"
                  label={isZh ? "护照密码（至少 8 位）" : "PASSPORT PASSWORD (8+ CHARS)"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <KwpButton type="submit" variant="pink" loading={submitting} className="flex-1">
                    <KwpIcon icon={KeyRound} size="xs" />
                    <span>
                      {submitting
                        ? isZh
                          ? "盖章验证中..."
                          : "Stamping..."
                        : isZh
                          ? "打开手账护照"
                          : "Unlock Passport"}
                    </span>
                  </KwpButton>
                  <KwpButton
                    size="sm"
                    variant="cream"
                    onClick={() => {
                      setHandle("bad");
                      setEmail("not-an-email");
                      setPassword("123");
                    }}
                  >
                    {isZh ? "触发校验错误" : "Test Errors"}
                  </KwpButton>
                </div>
              </form>
            )}

            {/* Live Illustrated Member Passport Card */}
            <div
              style={{
                backgroundColor: "var(--kwp-bg-surface)",
                borderColor: "var(--kwp-border)",
                borderWidth: "2.5px",
                boxShadow: "var(--kwp-shadow-jelly-sm)",
              }}
              className="flex items-center justify-between gap-3 rounded-3xl p-4"
            >
              <div className="min-w-0">
                <div className="kwp-mono inline-flex items-center gap-1 text-[10px] font-bold text-[var(--kwp-pink-text)]">
                  <KwpIcon icon={UserCheck} size="xs" />
                  <span>MOCHIPOP PASSPORT</span>
                </div>
                <div className="kwp-display mt-1 truncate text-base font-bold">
                  {handle || "@mochi_guest"}
                </div>
                <div className="kwp-mono mt-0.5 text-[10px] font-bold text-[var(--kwp-ink-muted)]">
                  SUGAR: {sugarLevel.toUpperCase()} · DOTS: {polkaPaper ? "ON" : "OFF"}
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "var(--kwp-lemon)",
                  borderColor: "var(--kwp-border)",
                  borderWidth: "2px",
                }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
              >
                <KwpStickerArt kind={favSticker} className="h-11 w-11" />
              </div>
            </div>
          </KwpCard>

          {/* Right 7: Stationery Sweetness & Motion Preferences */}
          <KwpCard flavor="lavender" className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <KwpIcon icon={Palette} size="sm" />
                <h2 className="kwp-display text-lg font-bold">
                  {isZh ? "甜度外观与贴纸偏好" : "Stationery Sweetness & Motion Prefs"}
                </h2>
              </div>
              {savedToast ? (
                <KwpBadge flavor="mint" sparkle>
                  {isZh ? "偏好已保存" : "SAVED!"}
                </KwpBadge>
              ) : null}
            </div>

            {/* Sweetness Picker */}
            <div className="space-y-2">
              <div className="kwp-display text-xs font-bold text-[var(--kwp-ink)]">
                {isZh ? "界面甜度配色档位" : "Pastel Sweetness Intensity"}
              </div>
              <KwpTabs<SugarLevel>
                value={sugarLevel}
                onChange={(v) => {
                  setSugarLevel(v);
                  setSavedToast(false);
                }}
                items={[
                  { id: "light", label: isZh ? "三分微甜" : "30% Soft Milk", flavor: "mint" },
                  {
                    id: "candy",
                    label: isZh ? "标准糖果波普" : "70% Candy Pop",
                    flavor: "strawberry",
                  },
                  {
                    id: "extra",
                    label: isZh ? "全糖原宿闪星" : "100% Harajuku Sparkle",
                    flavor: "lemon",
                  },
                ]}
              />
            </div>

            {/* Mascot Stamp Avatar Picker */}
            <div className="space-y-2">
              <div className="kwp-display text-xs font-bold text-[var(--kwp-ink)]">
                {isZh ? "护照封面主印章" : "Passport Cover Sticker Stamp"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(["strawberry", "mochi", "star", "cloud", "boba", "melon"] as const).map((sid) => (
                  <button
                    key={sid}
                    type="button"
                    onClick={() => {
                      setFavSticker(sid);
                      setSavedToast(false);
                    }}
                    style={{
                      backgroundColor:
                        favSticker === sid ? "var(--kwp-lemon)" : "var(--kwp-bg-surface)",
                      borderColor: "var(--kwp-border)",
                      borderWidth: "2px",
                      boxShadow:
                        favSticker === sid
                          ? "var(--kwp-shadow-jelly-press)"
                          : "0 2.5px 0 var(--kwp-shadow-color)",
                    }}
                    className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                  >
                    <KwpStickerArt kind={sid} className="h-9 w-9" />
                  </button>
                ))}
              </div>
            </div>

            {/* Candy Switches */}
            <div className="space-y-2.5">
              <KwpToggle
                checked={polkaPaper}
                onChange={(v) => {
                  setPolkaPaper(v);
                  setSavedToast(false);
                }}
                flavor="strawberry"
                label={isZh ? "显示波点与方格手账底纸" : "Show Polka-Dot Stationery Paper"}
                description={
                  isZh
                    ? "在草莓奶霜与浆果暮色背景保留细腻糖果波点"
                    : "Keep playful polka-dot paper across light and dark modes"
                }
              />
              <KwpToggle
                checked={jellyMotion}
                onChange={(v) => {
                  setJellyMotion(v);
                  setSavedToast(false);
                }}
                flavor="mint"
                label={isZh ? "开启果冻弹性回弹动效" : "Enable Bouncy Jelly Button Physics"}
                description={
                  isZh
                    ? "按钮与贴纸盖章使用 140ms Q 弹下压反馈（遵循减少动态设置）"
                    : "Squishy 140ms jelly press feedback (respects reduced-motion)"
                }
              />
              <KwpToggle
                checked={moodPing}
                onChange={(v) => {
                  setMoodPing(v);
                  setSavedToast(false);
                }}
                flavor="lemon"
                label={isZh ? "每晚 21:00 心情手账提醒" : "21:00 Daily Mood Journal Reminder"}
                description={
                  isZh
                    ? "用一颗奶油星星提醒你记录今天的小确幸"
                    : "Gentle butter-star ping to log one happy moment"
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--kwp-ink-secondary)]">
                <KwpIcon icon={Sparkles} size="xs" />
                <span>
                  {isZh
                    ? "浅色草莓奶霜与深色浆果暮色自动同步"
                    : "Syncs across Light Milk & Dark Twilight"}
                </span>
              </span>
              <KwpButton variant="pink" onClick={() => setSavedToast(true)}>
                <span>{isZh ? "保存护照设定" : "Save Passport Prefs"}</span>
              </KwpButton>
            </div>
          </KwpCard>
        </div>
      </div>
    </div>
  );
}
