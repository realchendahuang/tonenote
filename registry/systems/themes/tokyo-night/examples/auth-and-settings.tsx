import { Check, Copy, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  TknBadge,
  TknButton,
  TknIcon,
  TknInput,
  TknLspWindow,
  TknSkylineMark,
  TknSkylinePicker,
  TknTabs,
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
  const [token, setToken] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [tokenErr, setTokenErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [connected, setConnected] = React.useState(false);
  const [copiedLua, setCopiedLua] = React.useState(false);

  const [variant, setVariant] = React.useState<"night" | "storm" | "moon" | "day">("storm");
  const [transparent, setTransparent] = React.useState(false);
  const [dimInactive, setDimInactive] = React.useState(true);
  const [italicComments, setItalicComments] = React.useState(true);

  const fillDemo = () => {
    setEmail("ren@yorugrid.jp");
    setToken("TKN-STORM-2026-NVIM");
    setEmailErr("");
    setTokenErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;
    if (!email.trim() || !email.includes("@")) {
      setEmailErr(isZh ? "请输入有效的研发邮箱。" : "Enter a valid developer email.");
      valid = false;
    } else {
      setEmailErr("");
    }
    if (!token.trim().startsWith("TKN-") || token.trim().length < 10) {
      setTokenErr(
        isZh
          ? "云端配置令牌须以 TKN- 开头且不少于 10 位。"
          : "Cloud sync token must begin with TKN- (10+ chars)."
      );
      valid = false;
    } else {
      setTokenErr("");
    }
    if (!valid) {
      setConnected(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setConnected(true);
    }, 400);
  };

  const luaSnippet = [
    `require("tokyonight").setup({`,
    `  style = "${variant}",`,
    `  transparent = ${transparent},`,
    `  dim_inactive = ${dimInactive},`,
    `  styles = { comments = { italic = ${italicComments} } },`,
    `})`,
    `vim.cmd.colorscheme("tokyonight-${variant}")`,
  ].join("\n");

  const handleCopyLua = () => {
    setCopiedLua(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(luaSnippet);
    }
    window.setTimeout(() => setCopiedLua(false), 1500);
  };

  const LUA_PREVIEW: TknCodeLine[] = [
    { tokens: [{ text: "-- generated tokyonight.lua", tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "blue" },
        { text: '("tokyonight").', tone: "plain" },
        { text: "setup", tone: "blue" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  style ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: `"${variant}"`, tone: "green" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  transparent ", tone: "teal" },
        { text: "= ", tone: "muted" },
        { text: String(transparent), tone: "amber" },
        { text: ", dim_inactive = ", tone: "plain" },
        { text: String(dimInactive), tone: "amber" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  styles ", tone: "teal" },
        { text: "= { comments = { italic = ", tone: "plain" },
        { text: String(italicComments), tone: "violet" },
        { text: " } },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <TknSkylineMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--tkn-accent-text)] uppercase">
                YORUGRID CLOUD · DOTFILES &amp; VARIANT
              </div>
              <h1 className="tkn-display truncate text-2xl font-bold text-[var(--tkn-ink)]">
                {isZh ? "云端配置同步与变体设定" : "Cloud Dotfiles Sync & Variant"}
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
                <span>{isZh ? "云端档案令牌" : "PROFILE TOKEN"}</span>
              </TknBadge>
              <TknButton size="sm" variant="outline" onClick={fillDemo}>
                <TknIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "填入示例凭据" : "Fill Demo"}</span>
              </TknButton>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <TknInput
                label={isZh ? "开发者邮箱" : "Developer Email"}
                type="email"
                placeholder="ren@yorugrid.jp"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailErr}
              />
              <TknInput
                label={isZh ? "同步令牌 (TKN-*)" : "Sync Token (TKN-*)"}
                placeholder="TKN-STORM-2026-NVIM"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                error={tokenErr}
              />
              <TknButton type="submit" variant="accent" loading={loading} className="w-full">
                <TknIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "验证并同步 Dotfiles" : "Authenticate & Sync Dotfiles"}</span>
              </TknButton>
            </form>

            {connected ? (
              <div className="tkn-rail-in mt-4 flex items-center gap-2 rounded-[6px] border border-[var(--tkn-teal)]/45 bg-[var(--tkn-teal-soft)] px-3.5 py-2.5 text-xs text-[var(--tkn-teal-text)]">
                <TknIcon icon={Check} size="sm" />
                <span>
                  {isZh
                    ? `已连接 ${email} · 当前变体 tokyonight-${variant} 已同步至云端。`
                    : `Synced ${email} with tokyonight-${variant} profile.`}
                </span>
              </div>
            ) : null}
          </section>

          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="tkn-card space-y-4 p-6">
              <div className="flex items-center gap-2">
                <TknIcon icon={Sliders} size="sm" className="text-[var(--tkn-accent-text)]" />
                <h2 className="tkn-display text-base font-bold text-[var(--tkn-ink)]">
                  {isZh ? "tokyonight.nvim 变体与选项" : "tokyonight.nvim Variant & Options"}
                </h2>
              </div>

              <TknTabs<"night" | "storm" | "moon" | "day">
                value={variant}
                onChange={setVariant}
                options={[
                  { value: "night", label: "Night" },
                  { value: "storm", label: "Storm" },
                  { value: "moon", label: "Moon" },
                  { value: "day", label: "Day" },
                ]}
              />

              <div className="divide-y divide-[var(--tkn-border-faint)] pt-1">
                {[
                  {
                    checked: dimInactive,
                    onChange: setDimInactive,
                    label: isZh ? "暗化非激活分屏窗口 (dim_inactive)" : "Dim Inactive Splits",
                  },
                  {
                    checked: italicComments,
                    onChange: setItalicComments,
                    label: isZh ? "斜体注释渲染 (italic comments)" : "Italic Comments",
                  },
                  {
                    checked: transparent,
                    onChange: setTransparent,
                    label: isZh ? "透明终端背景 (transparent)" : "Transparent Terminal Background",
                  },
                ].map((opt) => (
                  <div key={opt.label} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-xs font-medium text-[var(--tkn-ink)]">{opt.label}</span>
                    <TknToggle
                      checked={opt.checked}
                      onChange={opt.onChange}
                      ariaLabel={opt.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <TknLspWindow filename="tokyonight.lua" badge="LIVE LUA" lines={LUA_PREVIEW} />
              <div className="flex justify-end">
                <TknButton size="sm" variant="accent" onClick={handleCopyLua}>
                  <TknIcon icon={copiedLua ? Check : Copy} size="xs" />
                  <span>
                    {copiedLua
                      ? isZh
                        ? "已复制 tokyonight.lua"
                        : "Copied Lua"
                      : isZh
                        ? "复制完整 Lua"
                        : "Copy tokyonight.lua"}
                  </span>
                </TknButton>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
