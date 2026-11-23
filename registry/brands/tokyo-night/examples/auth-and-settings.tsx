import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknInput,
  TknLspWindow,
  TknSkylineMark,
  TknSkylinePicker,
  TknToggle,
  tknSkylineClass,
  type TknCodeLine,
  type TknLocale,
  type TknSkylineId,
} from "../primitives";

export default function TokyoNightAuthSettings({ locale = "zh" }: { locale?: TknLocale }) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [email, setEmail] = React.useState("");
  const [profileToken, setProfileToken] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [tokenErr, setTokenErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [dimInactive, setDimInactive] = React.useState(true);
  const [dayAutoSync, setDayAutoSync] = React.useState(true);
  const [lualineBold, setLualineBold] = React.useState(true);

  const fillDemo = () => {
    setEmail("kenji@yorugrid.dev");
    setProfileToken("TKN-NIGHT-2026-SHINJUKU");
    setEmailErr("");
    setTokenErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!email.trim() || !email.includes("@")) {
      setEmailErr(isZh ? "请输入有效的夜轨研发台邮箱。" : "Enter a valid YoruGrid email address.");
      ok = false;
    } else {
      setEmailErr("");
    }
    if (!profileToken.trim().startsWith("TKN-") || profileToken.trim().length < 10) {
      setTokenErr(
        isZh
          ? "云端档案令牌必须以 TKN- 开头且不少于 10 位。"
          : "Profile token must start with TKN- (10+ characters)."
      );
      ok = false;
    } else {
      setTokenErr("");
    }
    if (!ok) {
      setConnected(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setConnected(true);
    }, 450);
  };

  const LUA_EXPORT: TknCodeLine[] = [
    { tokens: [{ text: "-- Generated ~/.config/nvim/lua/tokyonight_profile.lua", tone: "muted" }] },
    {
      tokens: [
        { text: "return ", tone: "violet" },
        { text: "{", tone: "plain" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  skyline_accent ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: `"${skyline}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  dim_inactive   ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: String(dimInactive), tone: "amber" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  day_auto_sync  ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: String(dayAutoSync), tone: "amber" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  lualine_bold   ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: String(lualineBold), tone: "amber" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  cloud_linked   ", tone: "green" },
        { text: "= ", tone: "muted" },
        { text: String(connected), tone: connected ? "green" : "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <TknSkylineMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                YORUGRID CLOUD · PROFILE & VARIANT PREFS
              </div>
              <h1 className="tkn-display truncate text-2xl font-bold text-[var(--tkn-ink)]">
                {isZh ? "云端档案鉴权与 Neovim 变体设定" : "Cloud Profile Auth & Variant Prefs"}
              </h1>
            </div>
          </div>
          <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="tkn-card min-w-0 p-6 lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <TknBadge tone="accent">
                <TknIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "云端档案令牌" : "CLOUD PROFILE TOKEN"}</span>
              </TknBadge>
              <TknButton size="sm" variant="outline" onClick={fillDemo}>
                <TknIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "填入示例凭证" : "Fill Demo"}</span>
              </TknButton>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <TknInput
                label={isZh ? "研发台同步邮箱" : "Workspace Sync Email"}
                type="email"
                placeholder="kenji@yorugrid.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailErr}
              />
              <TknInput
                label={isZh ? "YoruGrid 同步令牌" : "YoruGrid Sync Token"}
                placeholder="TKN-NIGHT-2026-SHINJUKU"
                value={profileToken}
                onChange={(e) => setProfileToken(e.target.value)}
                error={tokenErr}
                mono
              />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <TknButton type="submit" variant="accent" loading={loading}>
                  <TknIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "校验并关联云端配置" : "Verify & Link Profile"}</span>
                </TknButton>
                {connected ? (
                  <span className="tkn-rail-slide tkn-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--tkn-teal-text)]">
                    <TknIcon icon={Check} size="xs" />
                    <span>{isZh ? "已连接 YoruGrid 东京节点" : "Connected to YoruGrid Node"}</span>
                  </span>
                ) : null}
              </div>
            </form>
          </section>

          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="tkn-card p-6">
              <div className="tkn-mono mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--tkn-accent-text)]">
                <TknIcon icon={Sliders} size="xs" />
                <span>
                  {isZh ? "NIGHT / STORM / DAY 变体偏好" : "VARIANT & WINDOW PREFERENCES"}
                </span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: isZh ? "暗化非激活分屏窗口" : "Dim Inactive Split Windows",
                    desc: isZh
                      ? "将非焦点窗格自动沉降至 #16161E 深港背景，聚焦当前编辑区。"
                      : "Recess unfocused splits to #16161E harbor chrome to sharpen focus.",
                    checked: dimInactive,
                    onChange: setDimInactive,
                  },
                  {
                    label: isZh ? "自动联动 Tokyo Night Day 白昼模式" : "Auto-Sync Tokyo Night Day",
                    desc: isZh
                      ? "日间自动切换至 #E1E2E7 柔和雾灰与 #2A324B 深靛墨色。"
                      : "Switch smoothly to #E1E2E7 overcast slate and #2A324B ink by day.",
                    checked: dayAutoSync,
                    onChange: setDayAutoSync,
                  },
                  {
                    label: isZh ? "Lualine 模式块加粗高亮" : "Bold Lualine Mode Segments",
                    desc: isZh
                      ? "强化底部轨线状态栏的 NORMAL / INSERT / LSP 指示文字权重。"
                      : "Emphasize NORMAL / INSERT / LSP telemetry blocks in the statusline.",
                    checked: lualineBold,
                    onChange: setLualineBold,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-start justify-between gap-4 border-b border-[var(--tkn-border-faint)] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--tkn-ink)]">
                        {pref.label}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--tkn-ink-sub)]">
                        {pref.desc}
                      </div>
                    </div>
                    <TknToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <TknLspWindow
              filename="~/.config/nvim/lua/tokyonight_profile.lua"
              badge="LIVE LUA"
              lines={LUA_EXPORT}
              showLineNumbers={false}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
