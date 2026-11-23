import { Check, Feather, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  RpnAtelierMark,
  RpnBadge,
  RpnButton,
  RpnCssWindow,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  RpnTabs,
  RpnToggle,
  rpnMoodClass,
  type RpnCssLine,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

interface PressErrors {
  email?: string;
  handle?: string;
  pass?: string;
}

export default function RosePineAuthAndSettings({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [email, setEmail] = React.useState("lin.su@soho-pine.press");
  const [handle, setHandle] = React.useState("RPN-SOHO-118");
  const [pass, setPass] = React.useState("");
  const [errors, setErrors] = React.useState<PressErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [variant, setVariant] = React.useState<"main" | "dawn" | "auto">("auto");
  const [italicComments, setItalicComments] = React.useState(true);
  const [dawnPaperGrain, setDawnPaperGrain] = React.useState(true);

  const validate = (): PressErrors => {
    const next: PressErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = isZh ? "请输入有效的诗社邮箱。" : "Enter a valid atelier email address.";
    }
    if (!/^RPN-[A-Z0-9-]{3,}$/i.test(handle.trim())) {
      next.handle = isZh
        ? "会员印记须以 RPN- 开头（如 RPN-SOHO-118）。"
        : "Press mark must begin with RPN- (e.g. RPN-SOHO-118).";
    }
    if (pass.trim().length < 6) {
      next.pass = isZh ? "请输入至少 6 位同步密钥。" : "Enter at least 6 characters for your key.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 300);
  };

  const fillDemo = () => {
    setEmail("lin.su@soho-pine.press");
    setHandle("RPN-SOHO-118");
    setPass("natural-pine-dawn");
    setErrors({});
  };

  const OUTPUT_CSS: RpnCssLine[] = [
    { tokens: [{ text: "/* generated rose-pine-atelier.css */", tone: "muted" }] },
    {
      tokens: [
        { text: ":root", tone: "iris" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  --press-id", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: `"${handle.toUpperCase()}"`, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --mood", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: `"${mood}"`, tone: "accent" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --polarity", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: `"${variant}"`, tone: "pine" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --italic-comments", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: String(italicComments), tone: "rose" },
        { text: ";", tone: "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <section className="rpn-card min-w-0 space-y-5 p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <RpnAtelierMark className="h-9 w-9 shrink-0" />
              <div>
                <h1 className="rpn-display text-lg font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "诗社云端文稿登录" : "Atelier Press Sign-In"}
                </h1>
                <p className="text-xs text-[var(--rpn-ink-muted)]">
                  {isZh ? "同步个人 Rosé Pine 主调与排印样式" : "Sync your Rosé Pine mood & styles"}
                </p>
              </div>
            </div>
            {signedIn ? (
              <RpnBadge tone="foam">
                <RpnIcon icon={Check} size="xs" />
                {isZh ? "已登录" : "Signed In"}
              </RpnBadge>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <RpnInput
              label={isZh ? "作者邮箱" : "Author Email"}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            <RpnInput
              label={isZh ? "诗社印记编号" : "Press Mark Handle"}
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              error={errors.handle}
            />
            <RpnInput
              label={isZh ? "同步口令" : "Sync Passphrase"}
              type="password"
              placeholder={isZh ? "输入至少 6 位口令或填充示例" : "Min 6 chars or fill demo"}
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              error={errors.pass}
            />
            <div className="flex flex-wrap gap-2.5 pt-1">
              <RpnButton type="submit" variant="accent" loading={submitting}>
                <RpnIcon icon={ShieldCheck} size="xs" />
                {isZh ? "校验并进入书房" : "Verify & Enter"}
              </RpnButton>
              <RpnButton type="button" variant="outline" onClick={fillDemo}>
                {isZh ? "填充示例凭据" : "Fill Demo"}
              </RpnButton>
            </div>
          </form>

          {signedIn ? (
            <div className="rpn-velvet-rise flex items-center gap-2.5 rounded-[8px] border border-[var(--rpn-foam)]/45 bg-[var(--rpn-foam-soft)] px-3.5 py-2.5 text-xs text-[var(--rpn-foam-text)]">
              <RpnIcon icon={Feather} size="sm" />
              <span>
                {isZh
                  ? `已同步 ${handle.toUpperCase()} 的松风诗社排印档案。`
                  : `Synced press profile for ${handle.toUpperCase()}.`}
              </span>
            </div>
          ) : null}
        </section>

        <section className="min-w-0 space-y-5 lg:col-span-6">
          <div className="rpn-card space-y-4 p-6">
            <div className="flex items-center gap-2">
              <RpnIcon icon={Sliders} size="sm" className="text-[var(--rpn-accent-text)]" />
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "诗意主色与晨暮偏好" : "Poetic Mood & Polarity"}
              </h2>
            </div>

            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />

            <div className="space-y-2 pt-1">
              <div className="text-xs font-medium text-[var(--rpn-ink-sub)]">
                {isZh ? "默认极性方案" : "Default Variant"}
              </div>
              <RpnTabs
                value={variant}
                onChange={setVariant}
                items={[
                  { id: "main", label: "Main (Dark)" },
                  { id: "dawn", label: "Dawn (Light)" },
                  { id: "auto", label: isZh ? "跟随系统" : "Auto" },
                ]}
              />
            </div>

            <div className="divide-y divide-[var(--rpn-rule-faint)] border-t border-[var(--rpn-rule)] pt-2">
              <RpnToggle
                checked={italicComments}
                onChange={setItalicComments}
                label={isZh ? "斜体代码注释与引言" : "Italic Code Comments & Epigraphs"}
                description={
                  isZh
                    ? "以温柔低对比斜体区分注释与主代码流。"
                    : "Distinguishes commentary softly without harsh borders."
                }
              />
              <RpnToggle
                checked={dawnPaperGrain}
                onChange={setDawnPaperGrain}
                label={isZh ? "Dawn 晨纸柔光背景" : "Dawn Ambient Parchment Wash"}
                description={
                  isZh
                    ? "在浅色模式保留柔和暖米纸感，避免刺眼纯白。"
                    : "Preserves warm unbleached paper tone in daytime sessions."
                }
              />
            </div>
          </div>

          <RpnCssWindow filename="rose-pine-atelier.css" tag="LIVE" lines={OUTPUT_CSS} />
        </section>
      </div>
    </div>
  );
}
