import { Check, Copy, ShieldCheck, Sliders, Waves } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwHankoSeal,
  KnwIcon,
  KnwInput,
  KnwKentoCard,
  KnwLuaWindow,
  KnwTabs,
  KnwToggle,
  KnwWaveMark,
  type KnwEdition,
  type KnwLocale,
  type KnwLuaLine,
} from "../primitives";

interface StudioErrors {
  email?: string;
  seal?: string;
  pass?: string;
}

export default function KanagawaWaveAuthAndSettings({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("kenji.t@fugaku-studio.art");
  const [seal, setSeal] = React.useState("KNW-WAVE-120");
  const [hankoChars, setHankoChars] = React.useState("浪墨");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<StudioErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [sealed, setSealed] = React.useState(false);

  const [themeVariant, setThemeVariant] = React.useState<KnwEdition>("wave");
  const [compileMode, setCompileMode] = React.useState(true);
  const [undercurl, setUndercurl] = React.useState(true);
  const [commentItalic, setCommentItalic] = React.useState(true);
  const [transparentBg, setTransparentBg] = React.useState(false);
  const [dimInactive, setDimInactive] = React.useState(true);
  const [copiedLua, setCopiedLua] = React.useState(false);

  const validate = (): StudioErrors => {
    const next: StudioErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的工坊联系邮箱。" : "Enter a valid studio email address.";
    }
    if (!/^KNW-[A-Z0-9-]{3,}$/i.test(seal.trim())) {
      next.seal = isZh
        ? "工坊印鉴须以 KNW- 开头（如 KNW-WAVE-120）。"
        : "Studio seal must begin with KNW- (e.g. KNW-WAVE-120).";
    }
    if (pass.trim().length < 6) {
      next.pass = isZh
        ? "请输入至少 6 位同步口令。"
        : "Enter at least 6 characters for passphrase.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate();
    if (Object.keys(found).length > 0) {
      setErrors(found);
      setSealed(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSealed(true);
    }, 300);
  };

  const fillDemo = () => {
    setEmail("kenji.t@fugaku-studio.art");
    setSeal("KNW-WAVE-120");
    setHankoChars("浪墨");
    setPass("sumi-ink-lotus-washi");
    setErrors({});
  };

  const rawLuaText = [
    `require("kanagawa").setup({`,
    `  compile = ${compileMode},`,
    `  undercurl = ${undercurl},`,
    `  commentStyle = { italic = ${commentItalic} },`,
    `  transparent = ${transparentBg},`,
    `  dimInactive = ${dimInactive},`,
    `  theme = "${themeVariant}",`,
    `  background = { dark = "wave", light = "lotus" },`,
    `})`,
    `vim.cmd("colorscheme kanagawa-${themeVariant}")`,
  ].join("\n");

  const GENERATED_LUA: KnwLuaLine[] = [
    { tokens: [{ text: `-- generated kanagawa.lua · ${seal.toUpperCase()}`, tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "wave" },
        { text: '("kanagawa").', tone: "plain" },
        { text: "setup", tone: "wave" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  compile", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(compileMode), tone: "surimi" },
        { text: ", ", tone: "muted" },
        { text: "undercurl", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(undercurl), tone: "surimi" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  commentStyle", tone: "spring" },
        { text: " = { ", tone: "plain" },
        { text: "italic", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: String(commentItalic), tone: "sakura" },
        { text: " },", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  transparent", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(transparentBg), tone: "red" },
        { text: ", ", tone: "muted" },
        { text: "dimInactive", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(dimInactive), tone: "green" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  theme", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: `"${themeVariant}"`, tone: "carp" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "spring" },
        { text: " = { ", tone: "plain" },
        { text: "dark", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"wave"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "light", tone: "violet" },
        { text: " = ", tone: "muted" },
        { text: '"lotus"', tone: "carp" },
        { text: " },", tone: "plain" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const handleCopyLua = () => {
    setCopiedLua(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(rawLuaText);
    }
    window.setTimeout(() => setCopiedLua(false), 1600);
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Left: Studio Seal Authentication with Live Hanko Stamp Preview */}
        <KnwKentoCard
          title={isZh ? "工坊印鉴验证与落款设定" : "Studio Seal Auth & Hanko Imprint"}
          meta="FUGAKU AUTH"
          hanko={hankoChars.slice(0, 2) || "浪墨"}
          className="lg:col-span-6"
        >
          <div className="space-y-5">
            <div className="knw-panel-deep flex flex-wrap items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-3">
                <KnwWaveMark className="h-9 w-9 shrink-0" />
                <div>
                  <div className="knw-display text-sm font-semibold text-[var(--knw-ink)]">
                    {isZh ? "富岳浪墨 · 同步凭据" : "Fugaku Studio Sync"}
                  </div>
                  <div className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                    {seal.toUpperCase() || "KNW-PENDING"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <KnwHankoSeal label={hankoChars.slice(0, 2) || "浪墨"} size="md" />
                {sealed ? (
                  <KnwBadge tone="green">
                    <KnwIcon icon={Check} size="xs" />
                    {isZh ? "已钤印" : "Verified"}
                  </KnwBadge>
                ) : (
                  <KnwBadge tone="carp">{isZh ? "待校印" : "Pending"}</KnwBadge>
                )}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <KnwInput
                label={isZh ? "工坊邮箱" : "Studio Email"}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={errors.email}
              />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <KnwInput
                    label={isZh ? "印鉴编号" : "Studio Seal ID"}
                    value={seal}
                    onChange={(e) => setSeal(e.target.value)}
                    error={errors.seal}
                  />
                </div>
                <KnwInput
                  label={isZh ? "朱印刻字" : "Hanko Stamp"}
                  maxLength={2}
                  value={hankoChars}
                  onChange={(e) => setHankoChars(e.target.value)}
                />
              </div>
              <KnwInput
                label={isZh ? "同步口令" : "Sync Passphrase"}
                type="password"
                placeholder={
                  isZh ? "输入至少 6 位口令或点击填充示例" : "Min 6 chars or autofill demo"
                }
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                error={errors.pass}
              />
              <div className="flex flex-wrap gap-2.5 pt-1">
                <KnwButton type="submit" variant="hanko" loading={submitting}>
                  <KnwIcon icon={ShieldCheck} size="xs" />
                  {isZh ? "校验并钤印登录" : "Verify & Sign In"}
                </KnwButton>
                <KnwButton type="button" variant="outline" onClick={fillDemo}>
                  {isZh ? "填充示例凭据" : "Fill Demo"}
                </KnwButton>
              </div>
            </form>

            {sealed ? (
              <div className="knw-ink-settle flex items-center gap-2.5 rounded-[3px] border border-[var(--knw-green)]/45 bg-[var(--knw-green-soft)] px-3.5 py-2.5 text-xs text-[var(--knw-green-text)]">
                <KnwIcon icon={Waves} size="sm" />
                <span>
                  {isZh
                    ? `工坊印鉴 ${seal.toUpperCase()}（「${hankoChars || "浪墨"}」）已完成松烟墨配置同步。`
                    : `Studio seal ${seal.toUpperCase()} synced to kanagawa-${themeVariant}.`}
                </span>
              </div>
            ) : null}
          </div>
        </KnwKentoCard>

        {/* Right: Live kanagawa.nvim Configuration Builder */}
        <section className="min-w-0 space-y-5 lg:col-span-6">
          <KnwKentoCard
            title={isZh ? "kanagawa.nvim 渲染偏好设定" : "kanagawa.nvim Setup Preferences"}
            meta="LIVE LUA BUILDER"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--knw-ink-sub)]">
                  <KnwIcon icon={Sliders} size="xs" className="text-[var(--knw-wave-text)]" />
                  <span>{isZh ? "默认主题版式 (theme)" : "Default Kanagawa Theme"}</span>
                </div>
                <KnwTabs
                  value={themeVariant}
                  onChange={setThemeVariant}
                  items={[
                    { id: "wave", label: "Wave (Dark)" },
                    { id: "dragon", label: "Dragon" },
                    { id: "lotus", label: "Lotus (Light)" },
                  ]}
                />
              </div>

              <div className="divide-y divide-[var(--knw-rule-faint)] border-t border-[var(--knw-rule)] pt-2">
                <KnwToggle
                  checked={compileMode}
                  onChange={setCompileMode}
                  label={isZh ? "预编译高亮字节码 (compile)" : "Precompile Highlight Bytecode"}
                  description={
                    isZh
                      ? "通过 :KanagawaCompile 缓存全部高亮组，零延迟冷启动。"
                      : "Caches compiled highlights via :KanagawaCompile for instant startup."
                  }
                />
                <KnwToggle
                  checked={undercurl}
                  onChange={setUndercurl}
                  label={isZh ? "波浪线 LSP 诊断提示 (undercurl)" : "Wave Undercurl Diagnostics"}
                  description={
                    isZh
                      ? "用秋朱红与锦鲤金细波浪线标记诊断，不遮挡字符基线。"
                      : "Renders calm Autumn Red & Carp Yellow undercurls for LSP messages."
                  }
                />
                <KnwToggle
                  checked={commentItalic}
                  onChange={setCommentItalic}
                  label={isZh ? "斜体注释排印 (commentStyle)" : "Italic Fuji-Gray Comments"}
                />
                <KnwToggle
                  checked={dimInactive}
                  onChange={setDimInactive}
                  label={isZh ? "柔暗非活动分屏 (dimInactive)" : "Dim Inactive Splits"}
                />
                <KnwToggle
                  checked={transparentBg}
                  onChange={setTransparentBg}
                  label={isZh ? "透明松烟终端底色 (transparent)" : "Transparent Terminal Canvas"}
                />
              </div>
            </div>
          </KnwKentoCard>

          <div className="space-y-2">
            <KnwLuaWindow filename="kanagawa.lua" tag="LIVE" lines={GENERATED_LUA} />
            <div className="flex justify-end">
              <KnwButton size="sm" variant="wave" onClick={handleCopyLua}>
                <KnwIcon icon={copiedLua ? Check : Copy} size="xs" />
                {copiedLua
                  ? isZh
                    ? "已复制 kanagawa.lua"
                    : "Copied kanagawa.lua"
                  : isZh
                    ? "复制完整 Lua 配置"
                    : "Copy kanagawa.lua"}
              </KnwButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
