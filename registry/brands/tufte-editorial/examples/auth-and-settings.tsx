import {
  AlertCircle,
  Check,
  Feather,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  TufteBadge,
  TufteButton,
  TufteColophonMark,
  TufteIcon,
  TufteInput,
  TufteMarginNote,
  TufteNewThought,
  TufteSparkline,
  TufteTabs,
  TufteToggle,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type SerifScale = "compact" | "classic" | "folio";

interface BoardFormErrors {
  email?: string;
  boardCode?: string;
  passphrase?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BOARD_CODE_RE = /^FMG-[0-9]{4}$/i;

export default function TufteEditorialAuthAndSettings({
  locale = "zh",
}: {
  locale?: SettingsLocale;
}) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("lin.yanqiu@foliomonograph.press");
  const [boardCode, setBoardCode] = React.useState("FMG-0492");
  const [passphrase, setPassphrase] = React.useState("");
  const [errors, setErrors] = React.useState<BoardFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Typesetting Preferences
  const [serifScale, setSerifScale] = React.useState<SerifScale>("classic");
  const [smallCapsLead, setSmallCapsLead] = React.useState(true);
  const [sparklineBand, setSparklineBand] = React.useState(true);
  const [numberedMargin, setNumberedMargin] = React.useState(true);
  const [doubleRules, setDoubleRules] = React.useState(true);

  const validate = (): BoardFormErrors => {
    const next: BoardFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的编委电子邮箱（例如 editor@foliomonograph.press）。"
        : "Enter a valid editorial email address (e.g. editor@foliomonograph.press).";
    }
    if (!BOARD_CODE_RE.test(boardCode.trim())) {
      next.boardCode = isZh
        ? "编委印鉴号须符合 FMG- 加 4 位数字格式（如 FMG-0492）。"
        : "Editorial desk code must match FMG- followed by 4 digits (e.g. FMG-0492).";
    }
    if (passphrase.trim().length < 6) {
      next.passphrase = isZh
        ? "请输入至少 6 位审校口令以开启版样批注权限。"
        : "Enter a press desk passphrase of at least 6 characters.";
    }
    return next;
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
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
    setEmail("lin.yanqiu@foliomonograph.press");
    setBoardCode("FMG-0492");
    setPassphrase("quarto-120gsm");
    setErrors({});
  };

  const previewFontSize =
    serifScale === "compact" ? "14.5px" : serifScale === "folio" ? "17.5px" : "16px";

  return (
    <div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TufteColophonMark className="h-7 w-7 text-[var(--tft-ink)]" />
              <div className="min-w-0">
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "笺注辑刊 · 编委审校台与排印偏好"
                    : "FOLIO MONOGRAPH · EDITORIAL DESK & TYPESETTING"}
                </div>
                <h1 className="tft-display text-2xl font-medium sm:text-3xl">
                  {isZh ? "审校身份核验与书版参数设定" : "Press Desk Verification & Folio Settings"}
                </h1>
              </div>
            </div>
            <TufteBadge tone={signedIn ? "sage" : "muted"}>
              <TufteIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
              <span>
                {signedIn
                  ? isZh
                    ? "已登入审校台"
                    : "DESK VERIFIED"
                  : isZh
                    ? "访客阅览态"
                    : "READ-ONLY SESSION"}
              </span>
            </TufteBadge>
          </div>
          <div className={doubleRules ? "tft-rule-double" : "border-t border-[var(--tft-rule)]"} />
        </header>

        <div className="tft-sidenote-grid items-start">
          {/* Left Column: Auth Form + Typesetting Controls */}
          <div className="min-w-0 space-y-8">
            {/* Editorial Board Sign-In Card */}
            <section
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="space-y-5 border p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="tft-display text-xl font-medium text-[var(--tft-ink)]">
                    {isZh ? "编委校样台登录" : "Editorial Board Sign-In"}
                  </h2>
                  <p className="mt-0.5 text-xs italic text-[var(--tft-ink-muted)]">
                    {isZh
                      ? "核验印鉴编号后可签发第四卷铜版图校样并保存旁注版式。"
                      : "Verify your press credentials to annotate Vol. IV proofs and persist typesetting specs."}
                  </p>
                </div>
                <TufteButton size="sm" variant="ghost" onClick={fillDemo}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo"}</span>
                </TufteButton>
              </div>

              {Object.keys(errors).length > 0 ? (
                <div
                  role="alert"
                  style={{
                    borderColor: "var(--tft-crimson)",
                    backgroundColor: "var(--tft-crimson-soft)",
                    borderRadius: "var(--tft-radius-sharp)",
                  }}
                  className="flex items-start gap-2.5 border p-3 text-xs text-[var(--tft-crimson-text)]"
                >
                  <TufteIcon icon={AlertCircle} size="sm" className="mt-0.5" />
                  <span>
                    {isZh
                      ? "审校凭据未通过格式核验，请逐项修正下方朱砂标注字段。"
                      : "Please correct the highlighted editorial desk fields below before signing in."}
                  </span>
                </div>
              ) : null}

              {signedIn ? (
                <div
                  role="status"
                  style={{
                    borderColor: "var(--tft-sage)",
                    backgroundColor: "var(--tft-bg-elevated)",
                    borderRadius: "var(--tft-radius-sharp)",
                  }}
                  className="flex items-start gap-2.5 border p-3.5 text-xs text-[var(--tft-sage)]"
                >
                  <TufteIcon icon={Check} size="sm" className="mt-0.5" />
                  <div>
                    <div className="font-semibold">
                      {isZh
                        ? `欢迎归位，编委 ${boardCode.toUpperCase()}`
                        : `Desk session active for ${boardCode.toUpperCase()}`}
                    </div>
                    <div className="mt-0.5 text-[var(--tft-ink-secondary)]">
                      {isZh
                        ? "当前拥有第四卷旁注增订、斜率图校勘与棉纸样张签发权限。"
                        : "Authorised for Vol. IV sidenote revisions, slopegraph audits, and specimen proofs."}
                    </div>
                  </div>
                </div>
              ) : null}

              <form onSubmit={handleSignIn} noValidate className="space-y-4">
                <TufteInput
                  label={isZh ? "编委电子邮箱" : "EDITORIAL EMAIL"}
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={errors.email}
                  placeholder="editor@foliomonograph.press"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <TufteInput
                    label={isZh ? "编委印鉴编号" : "PRESS DESK CODE"}
                    mono
                    value={boardCode}
                    onChange={(e) => {
                      setBoardCode(e.target.value);
                      if (errors.boardCode) {
                        setErrors((prev) => ({ ...prev, boardCode: undefined }));
                      }
                    }}
                    error={errors.boardCode}
                    hint={isZh ? "格式：FMG-0492" : "Format: FMG-0492"}
                  />

                  <TufteInput
                    label={isZh ? "审校台口令" : "DESK PASSPHRASE"}
                    type="password"
                    value={passphrase}
                    onChange={(e) => {
                      setPassphrase(e.target.value);
                      if (errors.passphrase) {
                        setErrors((prev) => ({ ...prev, passphrase: undefined }));
                      }
                    }}
                    error={errors.passphrase}
                    placeholder={isZh ? "至少 6 位字符" : "Min. 6 characters"}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <TufteButton type="submit" variant="crimson" loading={submitting}>
                    <TufteIcon icon={Feather} size="xs" />
                    <span>{isZh ? "核验并签入审校台" : "Verify Press Desk"}</span>
                  </TufteButton>
                  {signedIn ? (
                    <TufteButton
                      variant="outline"
                      onClick={() => {
                        setSignedIn(false);
                        setPassphrase("");
                      }}
                    >
                      <span>{isZh ? "退出审校会话" : "Sign Out"}</span>
                    </TufteButton>
                  ) : null}
                </div>
              </form>
            </section>

            {/* Typesetting Preferences */}
            <section
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="space-y-4 border p-6"
            >
              <div className="flex items-center gap-2">
                <TufteIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--tft-crimson-text)]"
                />
                <h2 className="tft-display text-xl font-medium text-[var(--tft-ink)]">
                  {isZh ? "书版排印与旁注偏好" : "Typesetting & Marginalia Preferences"}
                </h2>
              </div>

              <div>
                <div className="tft-mono mb-2 text-[10.5px] tracking-[0.1em] uppercase text-[var(--tft-ink-muted)]">
                  {isZh ? "正文衬线字号标尺" : "BODY SERIF MEASURE SCALE"}
                </div>
                <TufteTabs
                  value={serifScale}
                  onChange={setSerifScale}
                  items={[
                    { id: "compact", label: isZh ? "袖珍 14.5px" : "Octavo 14.5px" },
                    { id: "classic", label: isZh ? "标准 16px" : "Quarto 16px" },
                    { id: "folio", label: isZh ? "大版 17.5px" : "Folio 17.5px" },
                  ]}
                />
              </div>

              <div style={{ borderColor: "var(--tft-rule-faint)" }} className="divide-y pt-1">
                <TufteToggle
                  checked={smallCapsLead}
                  onChange={setSmallCapsLead}
                  label={
                    isZh ? "启用小型大写句首引语 (.tft-newthought)" : "Small-Caps Section Lead-Ins"
                  }
                  description={
                    isZh
                      ? "段落起首以小型大写字母自然区分论述转折"
                      : "Open each thematic movement in calm small-caps rather than loud boxes"
                  }
                />
                <TufteToggle
                  checked={sparklineBand}
                  onChange={setSparklineBand}
                  label={isZh ? "显示微线图四分位正常带" : "Sparkline Normal Range Band"}
                  description={
                    isZh
                      ? "在行内微线图下方叠印浅灰历史四分位区间"
                      : "Draw the interquartile shaded band behind inline sparklines"
                  }
                />
                <TufteToggle
                  checked={numberedMargin}
                  onChange={setNumberedMargin}
                  label={isZh ? "右栏旁注显示朱砂序号" : "Numbered Crimson Sidenote Anchors"}
                  description={
                    isZh
                      ? "关闭后将切换为无编号 ⊕ 边注体例"
                      : "Switch off to use unnumbered ⊕ marginalia symbols"
                  }
                />
                <TufteToggle
                  checked={doubleRules}
                  onChange={setDoubleRules}
                  label={isZh ? "卷首双细线书版分栏符" : "Double-Hairline Title Rules"}
                  description={
                    isZh
                      ? "在卷首刊头与正文之间保留经典铅印双细线"
                      : "Separate press masthead from essay prose using classic double book rules"
                  }
                />
              </div>
            </section>
          </div>

          {/* Right Margin: Live Specimen Plate Preview */}
          <div className="min-w-0 space-y-5">
            <div
              style={{
                borderColor: "var(--tft-rule-strong)",
                backgroundColor: "var(--tft-bg-elevated)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="space-y-4 border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tft-mono text-[10px] tracking-[0.12em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh ? "实时样张校对" : "LIVE PROOF SPECIMEN"}
                </span>
                <TufteBadge tone="muted">{serifScale.toUpperCase()}</TufteBadge>
              </div>

              <div
                className={doubleRules ? "tft-rule-double" : "border-t border-[var(--tft-rule)]"}
              />

              <p
                style={{ fontSize: previewFontSize }}
                className="leading-[1.78] text-[var(--tft-ink)]"
              >
                {smallCapsLead ? (
                  <TufteNewThought>
                    {isZh ? "版面清澈之要义，" : "Clarity of printed page,"}
                  </TufteNewThought>
                ) : (
                  <span>{isZh ? "版面清澈之要义，" : "Clarity of printed page,"}</span>
                )}{" "}
                {isZh ? "在于让趋势曲线 " : "lies in embedding trends "}
                <TufteSparkline
                  data={[52, 58, 63, 61, 70, 77, 86]}
                  unit="%"
                  showBand={sparklineBand}
                  width={68}
                  height={16}
                />{" "}
                {isZh ? "与旁注共生于同一棉纸基线。" : "directly beside marginalia on cotton rag."}
              </p>

              <TufteMarginNote
                number={numberedMargin ? 1 : undefined}
                label={isZh ? "样张附注" : "SPECIMEN NOTE"}
                active={signedIn}
              >
                {isZh
                  ? `签发编委：${boardCode.toUpperCase()} · 对比度通过 WCAG AA+ 检验。`
                  : `Signed by ${boardCode.toUpperCase()} · Verified WCAG AA+ rag contrast.`}
              </TufteMarginNote>
            </div>

            <TufteMarginNote label={isZh ? "安全审校规范" : "DESK POLICY"}>
              {isZh
                ? "所有表单字段均遵循无障碍错误宣告（aria-invalid 与 role=alert），未通过校检时绝不静默提交。"
                : "Every field validates before submission using aria-invalid and role=alert in AA-calibrated crimson ink."}
            </TufteMarginNote>
          </div>
        </div>
      </div>
    </div>
  );
}
