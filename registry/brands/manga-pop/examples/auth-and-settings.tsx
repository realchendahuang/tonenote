import {
  AlertCircle,
  ArrowLeftRight,
  Bell,
  BookOpen,
  Check,
  KeyRound,
  Layers,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  MngBadge,
  MngButton,
  MngIcon,
  MngInput,
  MngKomaMark,
  MngPanel,
  MngRibbon,
  MngStarburst,
  MngTabs,
  MngToggle,
  type MangaLocale,
} from "../primitives";

type ReadingDir = "rtl" | "ltr";
type HalftoneIntensity = "subtle" | "classic" | "heavy";

interface AuthFormErrors {
  email?: string;
  passId?: string;
  password?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASS_ID_RE = /^KOMA-[A-Z0-9-]{4,}$/i;

export default function MangaPopAuthAndSettings({ locale = "zh" }: { locale?: MangaLocale }) {
  const isZh = locale === "zh";

  // Studio Auth State
  const [email, setEmail] = React.useState("haruto.ren@komapress.jp");
  const [passId, setPassId] = React.useState("KOMA-060-REN");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<AuthFormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Studio Reading & Print Preferences
  const [readingDir, setReadingDir] = React.useState<ReadingDir>("rtl");
  const [halftoneLevel, setHalftoneLevel] = React.useState<HalftoneIntensity>("classic");
  const [deadlineAlerts, setDeadlineAlerts] = React.useState(true);
  const [blueLineGuides, setBlueLineGuides] = React.useState(true);
  const [autoSfxKnockout, setAutoSfxKnockout] = React.useState(true);
  const [bleedCropMarks, setBleedCropMarks] = React.useState(true);

  const validate = (): AuthFormErrors => {
    const next: AuthFormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的分镜社创作者邮箱（如 name@komapress.jp）。"
        : "Enter a valid studio email address (e.g. name@komapress.jp).";
    }
    if (!PASS_ID_RE.test(passId.trim())) {
      next.passId = isZh
        ? "创作者通行证编号需以 KOMA- 开头并包含至少 4 位字符（如 KOMA-060-REN）。"
        : "Press Pass ID must start with KOMA- followed by at least 4 characters (e.g. KOMA-060-REN).";
    }
    if (password.trim().length < 6) {
      next.password = isZh
        ? "请输入至少 6 位编辑部登录口令（点击「填入演示凭据」可快速填充）。"
        : "Enter your studio password (at least 6 characters) to sign in.";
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
    }, 320);
  };

  const fillDemo = () => {
    setEmail("haruto.ren@komapress.jp");
    setPassId("KOMA-060-REN");
    setPassword("koma-60lpi-ink");
    setErrors({});
  };

  const pageOrderPreview =
    readingDir === "rtl" ? ["KOMA 03", "KOMA 02", "KOMA 01"] : ["KOMA 01", "KOMA 02", "KOMA 03"];

  const halftoneClass =
    halftoneLevel === "heavy"
      ? "mng-halftone-dense"
      : halftoneLevel === "classic"
        ? "mng-halftone"
        : "";

  return (
    <div className={`mng-root min-h-full w-full overflow-x-hidden ${halftoneClass}`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-9">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 pl-1">
              <MngRibbon tone="yellow">
                <MngIcon icon={KeyRound} size="xs" />
                <span>
                  {isZh ? "分镜社创作者通行证 · STUDIO AUTH" : "KOMA PRESS · CREATOR STUDIO"}
                </span>
              </MngRibbon>
              <MngBadge tone={signedIn ? "vermilion" : "ink"}>
                <MngIcon icon={signedIn ? ShieldCheck : BookOpen} size="xs" />
                <span>
                  {signedIn
                    ? isZh
                      ? "已验证主笔身份"
                      : "STUDIO VERIFIED"
                    : isZh
                      ? "未登录编辑部"
                      : "GUEST SESSION"}
                </span>
              </MngBadge>
            </div>
            <MngBadge tone="paper">
              <MngIcon icon={ArrowLeftRight} size="xs" />
              <span>{readingDir === "rtl" ? "RTL · 右→左翻页" : "LTR · LEFT→RIGHT"}</span>
            </MngBadge>
          </div>

          <h1 className="mng-display text-3xl font-black text-[var(--mng-ink)] sm:text-4xl">
            {isZh
              ? "漫画家登录校验与印刷网点偏好设定"
              : "Mangaka Studio Sign-In & Print Reading Preferences"}
          </h1>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column (6): Creator Studio Sign-In Form with Real Validation */}
          <MngPanel
            komaNumber="AUTH 01"
            shadow="pop"
            halftone="corner"
            className="p-6 lg:col-span-6"
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <span className="mng-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                  {isZh ? "MANGAKA / EDITOR ACCESS" : "MANGAKA / EDITOR ACCESS"}
                </span>
                <h2 className="mng-display mt-1 text-xl font-black text-[var(--mng-ink)]">
                  {isZh ? "登录分镜社稿件与截稿控制台" : "Sign In to Koma Press Manuscript Portal"}
                </h2>
              </div>
              <MngKomaMark className="h-9 w-9 shrink-0 text-[var(--mng-ink)]" />
            </div>

            {Object.keys(errors).length > 0 ? (
              <div
                role="alert"
                style={{
                  borderColor: "var(--mng-vermilion)",
                  backgroundColor: "var(--mng-vermilion-soft)",
                  color: "var(--mng-vermilion-text)",
                }}
                className="mb-4 flex items-start gap-2 border-2 p-3 text-xs font-bold"
              >
                <MngIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                <span>
                  {isZh
                    ? "登录核验未通过，请先修正下方标红的通行证字段。"
                    : "Sign-in blocked — please correct the highlighted fields below."}
                </span>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <MngInput
                id="mng-studio-email"
                type="email"
                label={isZh ? "漫画家 / 责编电子邮箱" : "STUDIO EMAIL"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSignedIn(false);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="name@komapress.jp"
                error={errors.email}
              />

              <MngInput
                id="mng-pass-id"
                type="text"
                mono
                label={isZh ? "分镜社通行证编号" : "KOMA PRESS PASS ID"}
                value={passId}
                onChange={(e) => {
                  setPassId(e.target.value);
                  setSignedIn(false);
                  if (errors.passId) setErrors((prev) => ({ ...prev, passId: undefined }));
                }}
                placeholder="KOMA-060-REN"
                error={errors.passId}
              />

              <MngInput
                id="mng-password"
                type="password"
                label={isZh ? "编辑部登录口令" : "STUDIO PASSWORD"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setSignedIn(false);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                }}
                placeholder={
                  isZh
                    ? "至少 6 位字符（留空直接提交可体验实时校验）"
                    : "Min. 6 characters (submit empty to test error state)"
                }
                error={errors.password}
                hint={
                  isZh
                    ? "点击「填入演示凭据」可立即填入通过核验的签约主笔凭据。"
                    : "Click 'Fill Demo Credentials' to load a valid creator test account."
                }
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <MngButton type="submit" variant="vermilion" loading={submitting}>
                  {!submitting ? <MngIcon icon={signedIn ? Check : UserCheck} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "核验通行证..."
                        : "Verifying..."
                      : signedIn
                        ? isZh
                          ? "通行证已激活"
                          : "Pass Active"
                        : isZh
                          ? "登录分镜社"
                          : "Sign In to Studio"}
                  </span>
                </MngButton>
                <MngButton size="sm" variant="yellow" onClick={fillDemo}>
                  <span>{isZh ? "填入演示凭据" : "Fill Demo Credentials"}</span>
                </MngButton>
                {signedIn ? (
                  <MngButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSignedIn(false);
                      setPassword("");
                    }}
                  >
                    <span>{isZh ? "退出登录" : "Sign Out"}</span>
                  </MngButton>
                ) : null}
              </div>
            </form>

            {signedIn ? (
              <div
                style={{
                  borderColor: "var(--mng-border)",
                  backgroundColor: "var(--mng-yellow)",
                  color: "var(--mng-on-yellow)",
                }}
                className="mng-panel-slam mt-5 border-[2.5px] p-4"
              >
                <div className="mng-mono flex items-center gap-1.5 text-xs font-extrabold uppercase">
                  <MngIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? `${passId.toUpperCase()} 身份验证成功 · ISSUE #060 权限已同步`
                      : `${passId.toUpperCase()} VERIFIED · ISSUE #060 ACCESS SYNCED`}
                  </span>
                </div>
                <p className="mt-1.5 text-xs font-semibold">
                  {isZh
                    ? "当前待交原稿：《霓虹十字口疾走》第 14 话 42P（剩余截稿时间 05:14:00）。"
                    : "Active assignment: Neon Scramble Sprint Ch. 14 (42pp · Deadline in 05:14:00)."}
                </p>
              </div>
            ) : null}
          </MngPanel>

          {/* Right Column (6): RTL/LTR Reading Direction, Halftone Intensity & Live Pass Card */}
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <MngPanel komaNumber="PREFS 02" shadow="ink" className="p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <span className="mng-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--mng-vermilion-text)]">
                    {isZh ? "READING FLOW & HALFTONE PREFS" : "READING FLOW & HALFTONE PREFS"}
                  </span>
                  <h2 className="mng-display mt-1 text-xl font-black text-[var(--mng-ink)]">
                    {isZh
                      ? "翻页方向、网点浓度与截稿提醒"
                      : "Reading Direction, Halftone & Deadline Alerts"}
                  </h2>
                </div>
                <MngIcon icon={SlidersHorizontal} size="md" className="text-[var(--mng-ink)]" />
              </div>

              <div className="space-y-5">
                {/* RTL / LTR Manga Reading Direction Switcher */}
                <div>
                  <div className="mng-mono mb-2 flex items-center justify-between gap-2 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    <span>{isZh ? "漫画阅读翻页顺序" : "MANGA READING DIRECTION"}</span>
                    <span className="text-[var(--mng-vermilion-text)]">
                      {readingDir === "rtl"
                        ? isZh
                          ? "日漫右→左装帧"
                          : "JAPANESE RTL (RIGHT → LEFT)"
                        : isZh
                          ? "西式左→右翻页"
                          : "WESTERN LTR (LEFT → RIGHT)"}
                    </span>
                  </div>
                  <MngTabs
                    value={readingDir}
                    onChange={setReadingDir}
                    options={[
                      { value: "rtl", label: isZh ? "右→左 (RTL 日漫)" : "RTL (Right → Left)" },
                      { value: "ltr", label: isZh ? "左→右 (LTR)" : "LTR (Left → Right)" },
                    ]}
                  />

                  {/* Live Mini Reading Order Strip */}
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {pageOrderPreview.map((slot, idx) => (
                      <div
                        key={slot}
                        style={{
                          borderColor: "var(--mng-border)",
                          backgroundColor:
                            (readingDir === "rtl" && idx === 2) ||
                            (readingDir === "ltr" && idx === 0)
                              ? "var(--mng-yellow)"
                              : "var(--mng-bg-surface)",
                          color:
                            (readingDir === "rtl" && idx === 2) ||
                            (readingDir === "ltr" && idx === 0)
                              ? "var(--mng-on-yellow)"
                              : "var(--mng-ink)",
                        }}
                        className="mng-mono border-2 py-2 text-center text-[10px] font-extrabold"
                      >
                        {slot}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Halftone Intensity */}
                <div>
                  <div className="mng-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-[var(--mng-ink-muted)]">
                    <MngIcon icon={Layers} size="xs" />
                    <span>{isZh ? "画布网点纸浓度" : "CANVAS HALFTONE INTENSITY"}</span>
                  </div>
                  <div>
                    <MngTabs
                      value={halftoneLevel}
                      onChange={setHalftoneLevel}
                      options={[
                        { value: "subtle", label: isZh ? "纯纸无网" : "Clean Paper" },
                        { value: "classic", label: isZh ? "经典 60 LPI" : "Classic 60 LPI" },
                        { value: "heavy", label: isZh ? "浓密重网" : "Heavy Pop" },
                      ]}
                    />
                  </div>
                </div>

                {/* Alert & Print Preference Toggles */}
                <div className="divide-y-2 divide-[var(--mng-rule)] border-t-2 border-[var(--mng-rule)] pt-2">
                  {[
                    {
                      title: isZh ? "截稿前 24 小时强提醒" : "24-Hour Deadline Siren Alert",
                      desc: isZh
                        ? "在交稿前一日推送编辑部校对与贴网倒计时。"
                        : "Triggers editorial countdown banner 24h before press lock.",
                      checked: deadlineAlerts,
                      onChange: setDeadlineAlerts,
                    },
                    {
                      title: isZh ? "显示非感光蓝草稿辅助线" : "Non-Photo Cyan Rough Guides",
                      desc: isZh
                        ? "在草稿审校模式下保留分镜透视蓝线标记。"
                        : "Displays cyan perspective sketch rules inside Roughs stage.",
                      checked: blueLineGuides,
                      onChange: setBlueLineGuides,
                    },
                    {
                      title: isZh ? "拟声词自动加粗白边描框" : "Auto SFX White Knockout Outline",
                      desc: isZh
                        ? "防止高密度网点背景吞没拟声词边缘字形。"
                        : "Prevents dense screentone shadows from swallowing SFX lettering.",
                      checked: autoSfxKnockout,
                      onChange: setAutoSfxKnockout,
                    },
                    {
                      title: isZh
                        ? "导出原稿附带 3mm 出血十字线"
                        : "Include 3mm Print Bleed Crop Marks",
                      desc: isZh
                        ? "印刷制版输出自动附带 B5 裁切角线与页码。"
                        : "Adds B5 registration crop marks and page folios on export.",
                      checked: bleedCropMarks,
                      onChange: setBleedCropMarks,
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex items-center justify-between gap-4 py-3">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--mng-ink)]">{item.title}</div>
                        <div className="mt-0.5 text-xs text-[var(--mng-ink-muted)]">
                          {item.desc}
                        </div>
                      </div>
                      <MngToggle
                        checked={item.checked}
                        onChange={item.onChange}
                        ariaLabel={item.title}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </MngPanel>

            {/* Live Koma Press Studio Pass Card */}
            <MngPanel shadow="pop" surface="ink" className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="mng-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--mng-yellow)]">
                    KOMA PRESS · MANGAKA STUDIO PASS
                  </div>
                  <div className="mng-display mt-1 truncate text-xl font-black text-[var(--mng-on-ink)]">
                    {passId.toUpperCase() || "KOMA-GUEST"}
                  </div>
                  <div className="mng-mono mt-1 truncate text-xs text-[var(--mng-on-ink-muted)]">
                    {email}
                  </div>
                </div>
                <MngStarburst tone="yellow" size="sm">
                  {readingDir.toUpperCase()}
                </MngStarburst>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--mng-on-ink-rule)] pt-3 text-[10px]">
                <span className="mng-mono inline-flex items-center gap-1.5 font-bold text-[var(--mng-yellow)]">
                  <MngIcon icon={Bell} size="xs" />
                  <span>
                    {deadlineAlerts
                      ? isZh
                        ? "截稿警报：已开启"
                        : "DEADLINE ALERTS: ON"
                      : isZh
                        ? "截稿警报：静音"
                        : "DEADLINE ALERTS: MUTED"}
                  </span>
                </span>
                <span className="mng-mono font-bold uppercase text-[var(--mng-on-ink)]">
                  TONE: {halftoneLevel} · {bleedCropMarks ? "3MM BLEED" : "TRIM ONLY"}
                </span>
              </div>
            </MngPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
