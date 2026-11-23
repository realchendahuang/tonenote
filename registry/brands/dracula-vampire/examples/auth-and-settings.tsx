import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  DrcAccentPicker,
  DrcBadge,
  DrcButton,
  DrcCrescentMark,
  DrcIcon,
  DrcInput,
  DrcSyntaxWindow,
  DrcToggle,
  drcAccentClass,
  type DrcAccentId,
  type DrcCodeLine,
  type DrcLocale,
} from "../primitives";

export default function DraculaVampireAuthSettings({ locale = "zh" }: { locale?: DrcLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [email, setEmail] = React.useState("");
  const [licenseKey, setLicenseKey] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [synced, setSynced] = React.useState(false);

  const [alucardDay, setAlucardDay] = React.useState(true);
  const [italicKeywords, setItalicKeywords] = React.useState(true);
  const [subtleRimGlow, setSubtleRimGlow] = React.useState(true);

  const fillDemo = () => {
    setEmail("mina@nocturne.dev");
    setLicenseKey("DRC-SYNTH-2026-ALUCARD");
    setEmailErr("");
    setKeyErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!email.trim() || !email.includes("@")) {
      setEmailErr(isZh ? "请输入有效的开发者邮箱地址。" : "Enter a valid developer email.");
      ok = false;
    } else {
      setEmailErr("");
    }
    if (!licenseKey.trim().startsWith("DRC-") || licenseKey.trim().length < 10) {
      setKeyErr(
        isZh
          ? "夜帷同步密钥必须以 DRC- 开头且不少于 10 位。"
          : "Sync key must begin with DRC- (10+ chars)."
      );
      ok = false;
    } else {
      setKeyErr("");
    }
    if (!ok) {
      setSynced(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSynced(true);
    }, 450);
  };

  const JSON_PREVIEW: DrcCodeLine[] = [
    { tokens: [{ text: "{", tone: "plain" }] },
    {
      highlight: true,
      tokens: [
        { text: '  "accent"', tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: `"${accent}"`, tone: "yellow" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "alucardDaylightSync"', tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: String(alucardDay), tone: "purple" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "italicSyntaxTypes"', tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: String(italicKeywords), tone: "purple" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "rimGlowEnabled"', tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: String(subtleRimGlow), tone: "purple" },
        { text: ",", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: '  "authenticated"', tone: "green" },
        { text: ": ", tone: "pink" },
        { text: String(synced), tone: synced ? "green" : "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <DrcCrescentMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                NOCTURNE SYNC · AUTH & PREFERENCES
              </div>
              <h1 className="drc-display truncate text-2xl font-bold text-[var(--drc-ink)]">
                {isZh ? "夜帷同步账户与主题设定" : "Nocturne Sync Account & Prefs"}
              </h1>
            </div>
          </div>
          <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="drc-card min-w-0 p-6 lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <DrcBadge tone="accent">
                <DrcIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "云端密钥登录" : "SYNC KEY SIGN-IN"}</span>
              </DrcBadge>
              <DrcButton size="sm" variant="outline" onClick={fillDemo}>
                <DrcIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "填入示例凭证" : "Fill Demo"}</span>
              </DrcButton>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <DrcInput
                label={isZh ? "开发者同步邮箱" : "Developer Sync Email"}
                type="email"
                placeholder="mina@nocturne.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailErr}
              />
              <DrcInput
                label={isZh ? "Nocturne 主题同步密钥" : "Nocturne Sync Token"}
                placeholder="DRC-SYNTH-2026-ALUCARD"
                value={licenseKey}
                onChange={(e) => setLicenseKey(e.target.value)}
                error={keyErr}
                mono
              />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <DrcButton type="submit" variant="accent" loading={loading}>
                  <DrcIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "校验并连接同步服务" : "Verify & Connect Sync"}</span>
                </DrcButton>
                {synced ? (
                  <span className="drc-veil-in drc-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--drc-green-text)]">
                    <DrcIcon icon={Check} size="xs" />
                    <span>{isZh ? "已同步至 400+ 端口配置" : "Synced Across 400+ Ports"}</span>
                  </span>
                ) : null}
              </div>
            </form>
          </section>

          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="drc-card p-6">
              <div className="drc-mono mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--drc-accent-text)]">
                <DrcIcon icon={Sliders} size="xs" />
                <span>{isZh ? "暗夜与 ALUCARD 显示设定" : "DRACULA & ALUCARD PREFERENCES"}</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: isZh ? "日间自动切至 Alucard 暖象牙" : "Auto-Switch Alucard Daylight",
                    desc: isZh
                      ? "日出后切换至 #FFFBEB 高对比暖象牙画布，保持紫粉语法语义一致。"
                      : "Shift to #FFFBEB high-contrast ivory during daylight hours.",
                    checked: alucardDay,
                    onChange: setAlucardDay,
                  },
                  {
                    label: isZh ? "类型与参数斜体渲染" : "Italic Syntax Types & Params",
                    desc: isZh
                      ? "对注释、类型注解与函数参数启用柔和斜体增强代码层次。"
                      : "Apply italic styling to comments, type annotations, and parameters.",
                    checked: italicKeywords,
                    onChange: setItalicKeywords,
                  },
                  {
                    label: isZh ? "克制紫粉边缘高光" : "Subtle Accent Rim Lighting",
                    desc: isZh
                      ? "为激活的代码窗口与选中移植卡保留 1px 紫粉边缘高光。"
                      : "Keep restrained 1px accent rim glow on active code panes.",
                    checked: subtleRimGlow,
                    onChange: setSubtleRimGlow,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-start justify-between gap-4 border-b border-[var(--drc-border-faint)] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--drc-ink)]">
                        {pref.label}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--drc-ink-sub)]">
                        {pref.desc}
                      </div>
                    </div>
                    <DrcToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <DrcSyntaxWindow
              filename="~/.config/nocturne/nocturne.json"
              badge="LIVE JSON"
              lines={JSON_PREVIEW}
              showLineNumbers={false}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
