import {
  Check,
  KeyRound,
  LogOut,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  BhsBadge,
  BhsButton,
  BhsIcon,
  BhsInput,
  BhsModularTabs,
  BhsPosterBlock,
  BhsSwitch,
  BhsTriadMark,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type DefaultAccent = "red" | "yellow" | "blue";

interface FormErrors {
  email?: string;
  fellowCode?: string;
  passkey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FELLOW_CODE_RE = /^WF19-[A-Z0-9-]{3,}$/i;

export default function BauhausAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("l.moholy@werkstatt19.org");
  const [fellowCode, setFellowCode] = React.useState("WF19-DS-026");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Workshop Press & Exhibition Preferences
  const [preferredAccent, setPreferredAccent] = React.useState<DefaultAccent>("red");
  const [showDraftGrid, setShowDraftGrid] = React.useState(true);
  const [printHatch, setPrintHatch] = React.useState(false);
  const [weeklyBulletin, setWeeklyBulletin] = React.useState(true);
  const [strictMetric, setStrictMetric] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的工坊电子邮箱（如 name@werkstatt19.org）。"
        : "Enter a valid studio email address (e.g. name@werkstatt19.org).";
    }
    if (!FELLOW_CODE_RE.test(fellowCode.trim())) {
      next.fellowCode = isZh
        ? "研究员编号必须以 WF19- 开头并附带至少 3 位字符（如 WF19-DS-026）。"
        : "Fellow code must start with WF19- followed by at least 3 characters (e.g. WF19-DS-026).";
    }
    if (passkey.trim().length < 6) {
      next.passkey = isZh
        ? "工坊通行口令至少需要 6 位字符以完成登记验证。"
        : "Studio passkey must be at least 6 characters to authenticate.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSignedIn(false);
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 340);
  };

  const fillDemo = () => {
    setEmail("l.moholy@werkstatt19.org");
    setFellowCode("WF19-DS-026");
    setPasskey("dessau-1926");
    setErrors({});
  };

  const savePrefs = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className={`bhs-root min-h-full w-full overflow-x-hidden ${showDraftGrid ? "bhs-rule-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--bhs-rule)",
            borderWidth: "var(--bhs-rule-width)",
            backgroundColor: "var(--bhs-bg-elevated)",
            boxShadow: "var(--bhs-shadow-block)",
          }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4 border p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <BhsTriadMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="bhs-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--bhs-blue-text)]">
                {isZh ? "WERKSTATT FORM 19 · 研究员名录" : "WERKSTATT FORM 19 · FELLOW REGISTRY"}
              </div>
              <h1 className="bhs-display text-2xl font-extrabold uppercase sm:text-3xl">
                {isZh ? "工坊通行登记与制版设定" : "FELLOW ACCESS & PRESS SETTINGS"}
              </h1>
            </div>
          </div>
          <BhsBadge variant={signedIn ? "blue" : "yellow"} shape="circle">
            {signedIn
              ? isZh
                ? "已核验研究员"
                : "VERIFIED FELLOW"
              : isZh
                ? "待核验通行"
                : "AWAITING CHECK"}
          </BhsBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 6-column Fellow Sign-In & Verification Card */}
          <section className="min-w-0 lg:col-span-6">
            <BhsPosterBlock
              title={isZh ? "研究员身份核验 · ACCESS" : "FELLOW SIGN-IN · ACCESS"}
              code="WF19 PORTAL"
              accent={signedIn ? "blue" : "ink"}
              hatch={printHatch}
              shadow
            >
              {signedIn ? (
                <div
                  style={{
                    borderColor: "var(--bhs-rule)",
                    backgroundColor: "var(--bhs-bg)",
                  }}
                  className="border-2 p-5"
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 text-sm font-extrabold uppercase text-[var(--bhs-blue-text)]">
                      <BhsIcon icon={UserCheck} size="md" />
                      <span>{isZh ? "工坊通行证已激活" : "WORKSHOP PASS ACTIVE"}</span>
                    </div>
                    <BhsBadge variant="yellow">{fellowCode.toUpperCase()}</BhsBadge>
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                    {isZh
                      ? "欢迎回到 Werkstatt Form 19 德绍档案馆。您现在可以借阅金属与排印车间原始蓝图，并提交秋季展陈版式。"
                      : "Welcome back to the Werkstatt Form 19 Dessau archive. You now have access to metalcraft blueprints and press proof bookings."}
                  </p>

                  <dl className="bhs-mono mt-4 space-y-2 border-y-2 border-[var(--bhs-rule-subtle)] py-3 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--bhs-ink-muted)]">{isZh ? "电子邮箱" : "EMAIL"}</dt>
                      <dd className="truncate font-bold">{email}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--bhs-ink-muted)]">
                        {isZh ? "工坊权限" : "BAY ACCESS"}
                      </dt>
                      <dd className="font-bold text-[var(--bhs-red-text)]">METAL · PRESS · LOOM</dd>
                    </div>
                  </dl>

                  <div className="mt-4">
                    <BhsButton
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSignedIn(false);
                        setPasskey("");
                      }}
                    >
                      <BhsIcon icon={LogOut} size="xs" />
                      <span>{isZh ? "签出并锁定工位" : "Sign Out & Lock Bench"}</span>
                    </BhsButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <BhsInput
                    label={isZh ? "工坊电子邮箱" : "STUDIO EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    error={errors.email}
                    placeholder="name@werkstatt19.org"
                  />

                  <BhsInput
                    label={isZh ? "研究员档案编号" : "FELLOW REGISTRY CODE"}
                    mono
                    value={fellowCode}
                    onChange={(e) => {
                      setFellowCode(e.target.value);
                      if (errors.fellowCode) {
                        setErrors((prev) => ({ ...prev, fellowCode: undefined }));
                      }
                    }}
                    error={errors.fellowCode}
                    hint={isZh ? "格式：WF19-XX-000" : "Format: WF19-XX-000"}
                  />

                  <BhsInput
                    label={isZh ? "工坊通行口令" : "STUDIO PASSKEY"}
                    type="password"
                    value={passkey}
                    onChange={(e) => {
                      setPasskey(e.target.value);
                      if (errors.passkey) setErrors((prev) => ({ ...prev, passkey: undefined }));
                    }}
                    error={errors.passkey}
                    placeholder={
                      isZh
                        ? "输入至少 6 位口令（直接提交可测校验报错）"
                        : "Min 6 chars (submit blank to test alert)"
                    }
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <BhsButton type="submit" variant={preferredAccent} loading={submitting}>
                      <BhsIcon icon={KeyRound} size="xs" />
                      <span>
                        {submitting
                          ? isZh
                            ? "核验档案中..."
                            : "Verifying..."
                          : isZh
                            ? "核验并进入工坊"
                            : "Verify & Enter Studio"}
                      </span>
                    </BhsButton>

                    <BhsButton type="button" variant="outline" onClick={fillDemo}>
                      <BhsIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "填充示范凭证" : "Fill Demo"}</span>
                    </BhsButton>
                  </div>
                </form>
              )}
            </BhsPosterBlock>
          </section>

          {/* Right 6-column Exhibition & Press Settings */}
          <section className="min-w-0 lg:col-span-6">
            <BhsPosterBlock
              title={isZh ? "展板默认原色与制版偏好" : "EXHIBITION & PRESS PREFERENCES"}
              code="DIN STANDARD"
              accent={preferredAccent}
              shadow
            >
              <div className="space-y-5">
                <div>
                  <div className="bhs-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--bhs-ink)]">
                    <BhsIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "工坊主高亮原色" : "PRIMARY WORKSHOP ACCENT"}</span>
                  </div>
                  <BhsModularTabs
                    accent={preferredAccent}
                    value={preferredAccent}
                    onChange={setPreferredAccent}
                    items={[
                      { value: "red", label: isZh ? "包豪斯红" : "Crimson" },
                      { value: "yellow", label: isZh ? "镉黄" : "Cadmium" },
                      { value: "blue", label: isZh ? "钴蓝" : "Cobalt" },
                    ]}
                  />
                </div>

                <div className="space-y-4 border-t-2 border-[var(--bhs-rule-subtle)] pt-4">
                  <BhsSwitch
                    checked={showDraftGrid}
                    onChange={setShowDraftGrid}
                    accent="blue"
                    label={isZh ? "48px 建筑画布辅助坐标线" : "48px Architectural Canvas Grid"}
                    description={
                      isZh
                        ? "在所有档案与海报画布背景显示细坐标参照。"
                        : "Display fine 48px drafting rules across archive views."
                    }
                  />
                  <BhsSwitch
                    checked={printHatch}
                    onChange={setPrintHatch}
                    accent="red"
                    label={isZh ? "展板 45° 对角凸版斜纹" : "45° Letterpress Hatch Background"}
                    description={
                      isZh
                        ? "在身份凭证与重点公告卡内启用构成主义斜纹底。"
                        : "Enable Constructivist diagonal print texture on feature cards."
                    }
                  />
                  <BhsSwitch
                    checked={strictMetric}
                    onChange={setStrictMetric}
                    accent="yellow"
                    label={isZh ? "公制 DIN 尺寸与毫米刻度" : "Strict DIN Millimeter Spec Units"}
                    description={
                      isZh
                        ? "统一按 DIN A1 / 毫米公制输出全部器物清单。"
                        : "Standardize all object sheets to DIN formats and millimeters."
                    }
                  />
                  <BhsSwitch
                    checked={weeklyBulletin}
                    onChange={setWeeklyBulletin}
                    accent="blue"
                    label={isZh ? "每周德绍工坊展讯简报" : "Weekly Dessau Exhibition Dispatch"}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[var(--bhs-rule)] pt-4">
                  <div className="bhs-mono inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--bhs-ink-muted)]">
                    <BhsIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {savedNotice
                        ? isZh
                          ? "偏好已写入工坊档案"
                          : "PREFERENCES SAVED"
                        : isZh
                          ? "所有变更实时生效"
                          : "CHANGES PREVIEW LIVE"}
                    </span>
                  </div>
                  <BhsButton size="sm" variant="ink" onClick={savePrefs}>
                    {savedNotice ? <BhsIcon icon={Check} size="xs" /> : null}
                    <span>
                      {savedNotice ? (isZh ? "已保存" : "Saved") : isZh ? "保存设定" : "Save Prefs"}
                    </span>
                  </BhsButton>
                </div>
              </div>
            </BhsPosterBlock>
          </section>
        </div>
      </div>
    </div>
  );
}
