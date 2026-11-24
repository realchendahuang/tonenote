import { Check, Copy, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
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
  const [copiedJson, setCopiedJson] = React.useState(false);

  const [alucardDay, setAlucardDay] = React.useState(true);
  const [italicKeywords, setItalicKeywords] = React.useState(true);
  const [subtleRimGlow, setSubtleRimGlow] = React.useState(true);
  const [fontLigatures, setFontLigatures] = React.useState(true);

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

  const rawJson = JSON.stringify(
    {
      accent,
      alucardDaylightSync: alucardDay,
      italicSyntaxTypes: italicKeywords,
      rimGlowEnabled: subtleRimGlow,
      firaCodeLigatures: fontLigatures,
      authenticated: synced,
    },
    null,
    2
  );

  const handleCopyJson = () => {
    setCopiedJson(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(rawJson);
    }
    window.setTimeout(() => setCopiedJson(false), 1500);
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
        { text: '  "firaCodeLigatures"', tone: "cyan" },
        { text: ": ", tone: "pink" },
        { text: String(fontLigatures), tone: "purple" },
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
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-10">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <DrcCrescentMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--drc-accent-text)] uppercase">
                NOCTURNE SYNC · AUTH &amp; PREFERENCES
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
                <span>{isZh ? "填入示例凭据" : "Fill Demo"}</span>
              </DrcButton>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <DrcInput
                label={isZh ? "开发者邮箱" : "Developer Email"}
                type="email"
                placeholder="mina@nocturne.dev"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailErr}
              />
              <DrcInput
                label={isZh ? "同步密钥 (DRC-*)" : "Sync Key (DRC-*)"}
                placeholder="DRC-SYNTH-2026-ALUCARD"
                value={licenseKey}
                onChange={(e) => setLicenseKey(e.target.value)}
                error={keyErr}
              />
              <DrcButton type="submit" variant="accent" loading={loading} className="w-full">
                <DrcIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "验证并连接云端配置" : "Authenticate & Sync Profile"}</span>
              </DrcButton>
            </form>

            {synced ? (
              <div className="drc-veil-in mt-4 flex items-center gap-2 rounded-[6px] border border-[var(--drc-green)]/45 bg-[var(--drc-green-soft)] px-3.5 py-2.5 text-xs text-[var(--drc-green-text)]">
                <DrcIcon icon={Check} size="sm" />
                <span>
                  {isZh
                    ? `已绑定 ${email}，400+ 移植配置将在下次启动自动拉取。`
                    : `Connected as ${email}. Theme ports will sync on next launch.`}
                </span>
              </div>
            ) : null}
          </section>

          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="drc-card space-y-3 p-6">
              <div className="flex items-center gap-2">
                <DrcIcon icon={Sliders} size="sm" className="text-[var(--drc-accent-text)]" />
                <h2 className="drc-display text-base font-bold text-[var(--drc-ink)]">
                  {isZh ? "Dracula / Alucard 渲染选项" : "Dracula & Alucard Render Options"}
                </h2>
              </div>
              <div className="divide-y divide-[var(--drc-border-faint)]">
                {[
                  {
                    checked: alucardDay,
                    onChange: setAlucardDay,
                    label: isZh
                      ? "日出自动切至 Alucard 暖象牙"
                      : "Auto-Switch to Alucard at Sunrise",
                  },
                  {
                    checked: italicKeywords,
                    onChange: setItalicKeywords,
                    label: isZh ? "斜体注释与类型参数" : "Italic Comments & Parameters",
                  },
                  {
                    checked: subtleRimGlow,
                    onChange: setSubtleRimGlow,
                    label: isZh ? "1px 紫粉边缘高光" : "Subtle 1px Accent Rim Glow",
                  },
                  {
                    checked: fontLigatures,
                    onChange: setFontLigatures,
                    label: isZh ? "启用 Fira Code 编程连字" : "Enable Fira Code Ligatures",
                  },
                ].map((opt) => (
                  <div key={opt.label} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="text-xs font-medium text-[var(--drc-ink)]">{opt.label}</span>
                    <DrcToggle
                      checked={opt.checked}
                      onChange={opt.onChange}
                      ariaLabel={opt.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <DrcSyntaxWindow filename="nocturne.json" badge="LIVE CONFIG" lines={JSON_PREVIEW} />
              <div className="flex justify-end">
                <DrcButton size="sm" variant="accent" onClick={handleCopyJson}>
                  <DrcIcon icon={copiedJson ? Check : Copy} size="xs" />
                  <span>
                    {copiedJson
                      ? isZh
                        ? "已复制 nocturne.json"
                        : "Copied JSON"
                      : isZh
                        ? "复制配置 JSON"
                        : "Copy nocturne.json"}
                  </span>
                </DrcButton>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
