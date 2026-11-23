import { Check, ShieldCheck, Sliders, Waves } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwIcon,
  KnwInput,
  KnwLuaWindow,
  KnwTabs,
  KnwToggle,
  KnwWaveMark,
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
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<StudioErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [sealed, setSealed] = React.useState(false);

  const [themeVariant, setThemeVariant] = React.useState<"wave" | "dragon" | "lotus">("wave");
  const [undercurl, setUndercurl] = React.useState(true);
  const [transparentBg, setTransparentBg] = React.useState(false);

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
    setPass("sumi-ink-lotus-washi");
    setErrors({});
  };

  const GENERATED_LUA: KnwLuaLine[] = [
    { tokens: [{ text: "-- generated kanagawa.lua", tone: "muted" }] },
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
        { text: "  seal", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: `"${seal.toUpperCase()}"`, tone: "green" },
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
        { text: "  undercurl", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(undercurl), tone: "violet" },
        { text: ", ", tone: "muted" },
        { text: "transparent", tone: "spring" },
        { text: " = ", tone: "muted" },
        { text: String(transparentBg), tone: "red" },
        { text: ",", tone: "muted" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <section className="knw-card min-w-0 space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <KnwWaveMark className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="knw-display text-lg font-semibold text-[var(--knw-ink)]">
                  {isZh ? "工坊印鉴验证登录" : "Studio Seal Authentication"}
                </h1>
                <p className="text-xs text-[var(--knw-ink-muted)]">
                  {isZh ? "同步 Kanagawa Wave / Lotus 编辑器配置" : "Sync Kanagawa Neovim config"}
                </p>
              </div>
            </div>
            {sealed ? (
              <KnwBadge tone="green">
                <KnwIcon icon={Check} size="xs" />
                {isZh ? "已钤印" : "Verified"}
              </KnwBadge>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <KnwInput
              label={isZh ? "工坊邮箱" : "Studio Email"}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <KnwInput
              label={isZh ? "印鉴编号" : "Studio Seal ID"}
              value={seal}
              onChange={(e) => setSeal(e.target.value)}
              error={errors.seal}
            />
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
                  ? `工坊印鉴 ${seal.toUpperCase()} 已完成松烟墨配置同步。`
                  : `Studio seal ${seal.toUpperCase()} synced to Kanagawa profile.`}
              </span>
            </div>
          ) : null}
        </section>

        <section className="min-w-0 space-y-5 lg:col-span-6">
          <div className="knw-card space-y-4 p-6">
            <div className="flex items-center gap-2">
              <KnwIcon icon={Sliders} size="sm" className="text-[var(--knw-wave-text)]" />
              <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                {isZh ? "色版与终端渲染设定" : "Palette & Editor Settings"}
              </h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--knw-ink-sub)]">
                {isZh ? "默认主题版式" : "Default Kanagawa Edition"}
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
                checked={undercurl}
                onChange={setUndercurl}
                label={isZh ? "波浪线 LSP 诊断提示" : "Wave Undercurl Diagnostics"}
                description={
                  isZh
                    ? "用秋朱红与锦鲤金细波浪线标记代码诊断，不遮挡字符。"
                    : "Renders calm Autumn Red & Carp Yellow undercurls for LSP messages."
                }
              />
              <KnwToggle
                checked={transparentBg}
                onChange={setTransparentBg}
                label={isZh ? "终端透明松烟背景" : "Transparent Terminal Canvas"}
                description={
                  isZh
                    ? "允许终端模拟器透出自定义松烟磨砂背景。"
                    : "Defers base fill to terminal emulator opacity settings."
                }
              />
            </div>
          </div>

          <KnwLuaWindow filename="kanagawa.lua" tag="LIVE" lines={GENERATED_LUA} />
        </section>
      </div>
    </div>
  );
}
