import { Check, KeyRound, ShieldCheck, Sliders, Sparkles } from "lucide-react";
import * as React from "react";
import {
  SolBadge,
  SolButton,
  SolChannelPicker,
  SolIcon,
  SolInput,
  SolNotebookCell,
  SolPrismMark,
  SolToggle,
  solChannelClass,
  type SolChannelId,
  type SolCodeLine,
  type SolLocale,
} from "../primitives";

export default function SolarizedPrecisionAuthSettings({ locale = "zh" }: { locale?: SolLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [labEmail, setLabEmail] = React.useState("");
  const [nodeKey, setNodeKey] = React.useState("");
  const [emailErr, setEmailErr] = React.useState("");
  const [keyErr, setKeyErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);

  const [autoPolarity, setAutoPolarity] = React.useState(true);
  const [serifHeadings, setSerifHeadings] = React.useState(true);
  const [tabularStrict, setTabularStrict] = React.useState(true);

  const handleDemoFill = () => {
    setLabEmail("lin.q@heliolab.org");
    setNodeKey("HLB-OPT-2026-9715");
    setEmailErr("");
    setKeyErr("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;
    if (!labEmail.trim() || !labEmail.includes("@")) {
      setEmailErr(
        isZh ? "请输入有效的机构科研邮箱地址。" : "Enter a valid institutional research email."
      );
      ok = false;
    } else {
      setEmailErr("");
    }
    if (!nodeKey.trim().startsWith("HLB-") || nodeKey.trim().length < 10) {
      setKeyErr(
        isZh
          ? "节点访问密钥须以 HLB- 开头且不少于 10 位。"
          : "Lab node key must start with HLB- and be at least 10 characters."
      );
      ok = false;
    } else {
      setKeyErr("");
    }
    if (!ok) {
      setAuthenticated(false);
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setAuthenticated(true);
    }, 450);
  };

  const CONFIG_PREVIEW: SolCodeLine[] = [
    { tokens: [{ text: "# Generated ~/.heliolab/profile.toml", tone: "muted" }] },
    {
      tokens: [
        { text: "channel ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: `"${channel}"`, tone: "accent" },
      ],
    },
    {
      tokens: [
        { text: "auto_circadian_polarity ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(autoPolarity), tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "serif_monograph_titles  ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(serifHeadings), tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "strict_tabular_numerals ", tone: "blue" },
        { text: "= ", tone: "muted" },
        { text: String(tabularStrict), tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "session_verified        ", tone: "green" },
        { text: "= ", tone: "muted" },
        { text: String(authenticated), tone: authenticated ? "green" : "muted" },
      ],
    },
  ];

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <SolPrismMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                HELIOLAB VAULT · AUTH & CALIBRATION
              </div>
              <h1 className="sol-serif truncate text-2xl font-semibold text-[var(--sol-ink)]">
                {isZh ? "实验室节点鉴权与光学偏好" : "Lab Node Auth & Optical Preferences"}
              </h1>
            </div>
          </div>
          <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Auth Card */}
          <section className="sol-card min-w-0 p-6 lg:col-span-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <SolBadge tone="accent">
                <SolIcon icon={KeyRound} size="xs" />
                <span>{isZh ? "节点令牌登录" : "NODE KEY SIGN-IN"}</span>
              </SolBadge>
              <SolButton size="sm" variant="outline" onClick={handleDemoFill}>
                <SolIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "填充示例凭证" : "Fill Demo Key"}</span>
              </SolButton>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <SolInput
                label={isZh ? "机构科研邮箱" : "Institutional Research Email"}
                type="email"
                placeholder="researcher@heliolab.org"
                value={labEmail}
                onChange={(e) => setLabEmail(e.target.value)}
                error={emailErr}
              />
              <SolInput
                label={isZh ? "实验节点访问密钥" : "Lab Node Access Key"}
                placeholder="HLB-OPT-2026-9715"
                value={nodeKey}
                onChange={(e) => setNodeKey(e.target.value)}
                error={keyErr}
                mono
              />

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <SolButton type="submit" variant="accent" loading={loading}>
                  <SolIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "校验并连接节点" : "Verify & Connect Node"}</span>
                </SolButton>
                {authenticated ? (
                  <span className="sol-toast-rise sol-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--sol-green-text)]">
                    <SolIcon icon={Check} size="xs" />
                    <span>{isZh ? "已同步至 HelioLab 集群" : "Synced to HelioLab Cluster"}</span>
                  </span>
                ) : null}
              </div>
            </form>
          </section>

          {/* Right: Optical Reading Preferences + Live TOML */}
          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div className="sol-card p-6">
              <div className="sol-mono mb-4 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--sol-accent-text)]">
                <SolIcon icon={Sliders} size="xs" />
                <span>{isZh ? "光学阅读与双极同步设定" : "OPTICAL READING PREFERENCES"}</span>
              </div>

              <div className="space-y-4">
                {[
                  {
                    label: isZh ? "昼夜节律自动双极切换" : "Circadian Base3 ↔ Base03 Sync",
                    desc: isZh
                      ? "日间启用 #FDF6E3 羊皮画布，日落后自动切至 #002B36 深青石。"
                      : "Use #FDF6E3 parchment by day and #002B36 teal-slate after sunset.",
                    checked: autoPolarity,
                    onChange: setAutoPolarity,
                  },
                  {
                    label: isZh ? "专著标题启用 Newsreader 衬线" : "Newsreader Editorial Headings",
                    desc: isZh
                      ? "在长文与定理标题使用光学尺寸衬线，增强章节层次。"
                      : "Apply optical-size serif titles to long-form technical monographs.",
                    checked: serifHeadings,
                    onChange: setSerifHeadings,
                  },
                  {
                    label: isZh ? "强制等宽数字列对齐" : "Strict Tabular-Nums Alignment",
                    desc: isZh
                      ? "对残差矩阵与光谱坐标启用等宽数字，消除小数点水平抖动。"
                      : "Lock residuals and spectral coordinates to tabular numerals.",
                    checked: tabularStrict,
                    onChange: setTabularStrict,
                  },
                ].map((pref) => (
                  <div
                    key={pref.label}
                    className="flex items-start justify-between gap-4 border-b border-[var(--sol-border-faint)] pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--sol-ink)]">
                        {pref.label}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[var(--sol-ink-sub)]">
                        {pref.desc}
                      </div>
                    </div>
                    <SolToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.label}
                    />
                  </div>
                ))}
              </div>
            </div>

            <SolNotebookCell
              cellTag="TOML"
              filename="~/.heliolab/profile.toml"
              statusLabel="LIVE EXPORT"
              lines={CONFIG_PREVIEW}
              showLineNumbers={false}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
