import { Check, KeyRound, LogOut, ShieldCheck, SlidersHorizontal, UserCheck } from "lucide-react";
import * as React from "react";
import {
  BtnBadge,
  BtnButton,
  BtnIcon,
  BtnInput,
  BtnMonolithMark,
  BtnMonolithSlab,
  BtnSwitch,
  BtnTabs,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type LintelPref = "monolith" | "ochre" | "umber" | "steel";

interface FormErrors {
  email?: string;
  fellowId?: string;
  passkey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FELLOW_ID_RE = /^FB54-[A-Z0-9-]{3,}$/i;

export default function BetonBrutAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("k.tange@fondationbrut54.org");
  const [fellowId, setFellowId] = React.useState("FB54-ARC-072");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [lintelPref, setLintelPref] = React.useState<LintelPref>("monolith");
  const [boardForm, setBoardForm] = React.useState(true);
  const [daylightShaft, setDaylightShaft] = React.useState(true);
  const [metricDatum, setMetricDatum] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的建筑档案馆邮箱（例如 fellow@fondationbrut54.org）。"
        : "Enter a valid archive email address (e.g. fellow@fondationbrut54.org).";
    }
    if (!FELLOW_ID_RE.test(fellowId.trim())) {
      next.fellowId = isZh
        ? "研究员编号必须以 FB54- 开头并附带至少 3 位字符（如 FB54-ARC-072）。"
        : "Researcher code must start with FB54- followed by 3+ characters (e.g. FB54-ARC-072).";
    }
    if (passkey.trim().length < 6) {
      next.passkey = isZh
        ? "档案库通行口令至少需要 6 位字符。"
        : "Archive vault passkey must be at least 6 characters.";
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
    setEmail("k.tange@fondationbrut54.org");
    setFellowId("FB54-ARC-072");
    setPasskey("beton-1954");
    setErrors({});
  };

  const savePrefs = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      className={`btn-root min-h-full w-full overflow-x-hidden ${boardForm ? "btn-board-formed" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
            boxShadow: "var(--btn-shadow-soffit)",
          }}
          className={`flex flex-wrap items-center justify-between gap-4 border border-t-[4px] p-4 sm:p-5 ${daylightShaft ? "btn-sun-shaft" : ""}`}
        >
          <div className="flex min-w-0 items-center gap-3">
            <BtnMonolithMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="btn-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--btn-steel-text)]">
                FONDATION BRUT · {isZh ? "档案研究员认证" : "RESEARCHER CREDENTIALS"}
              </div>
              <h1 className="btn-display text-2xl font-bold uppercase sm:text-3xl">
                {isZh ? "馆藏访问核验与展陈偏好" : "ARCHIVE ACCESS & GALLERY SETTINGS"}
              </h1>
            </div>
          </div>
          <BtnBadge tone={signedIn ? "steel" : "concrete"}>
            <BtnIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "研究员已登入"
                  : "FELLOW VERIFIED"
                : isZh
                  ? "等待凭证核验"
                  : "UNVERIFIED"}
            </span>
          </BtnBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <BtnMonolithSlab
              lintel={lintelPref}
              elevation="AUTH · FB54"
              title={isZh ? "建筑档案室研究员签入" : "FONDATION BRUT FELLOW SIGN-IN"}
              sunShaft={daylightShaft}
            >
              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      borderColor: "var(--btn-steel)",
                      backgroundColor: "var(--btn-steel-soft)",
                    }}
                    className="border p-4"
                  >
                    <div className="btn-mono flex items-center gap-2 text-xs font-semibold uppercase text-[var(--btn-steel-text)]">
                      <BtnIcon icon={Check} size="sm" />
                      <span>
                        {isZh ? "清水建筑图纸库权限已开启" : "ARCHITECTURAL VAULT ACCESS GRANTED"}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="btn-mono font-semibold">{fellowId}</div>
                      <div className="text-xs text-[var(--btn-ink-secondary)]">{email}</div>
                    </div>
                  </div>
                  <BtnButton
                    variant="concrete"
                    onClick={() => {
                      setSignedIn(false);
                      setPasskey("");
                    }}
                  >
                    <BtnIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "结束研究员会话" : "Sign Out Fellow"}</span>
                  </BtnButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <BtnInput
                    label={isZh ? "档案馆电子邮箱" : "ARCHIVE EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />
                  <BtnInput
                    label={isZh ? "研究员档案号 (FB54-*)" : "FELLOW CODE (FB54-*)"}
                    value={fellowId}
                    onChange={(e) => setFellowId(e.target.value)}
                    error={errors.fellowId}
                  />
                  <BtnInput
                    label={isZh ? "图纸库通行口令" : "VAULT PASSKEY"}
                    type="password"
                    value={passkey}
                    onChange={(e) => setPasskey(e.target.value)}
                    placeholder={
                      isZh
                        ? "至少 6 位字符（可点示范填充）"
                        : "At least 6 characters (or click demo fill)"
                    }
                    error={errors.passkey}
                  />
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <BtnButton type="submit" variant={lintelPref} loading={submitting}>
                      <BtnIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "核验并进入档案馆" : "Verify & Enter Archive"}</span>
                    </BtnButton>
                    <BtnButton variant="concrete" onClick={fillDemo}>
                      {isZh ? "填入示范凭证" : "Fill Demo Credentials"}
                    </BtnButton>
                  </div>
                </form>
              )}
            </BtnMonolithSlab>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <BtnMonolithSlab
              lintel="steel"
              elevation={metricDatum ? "MODULOR · 2260MM" : "PREFERENCES"}
              title={isZh ? "建筑饰面与光影展陈设定" : "SURFACE & DAYLIGHT PREFERENCES"}
            >
              <div className="space-y-5">
                <div>
                  <div className="btn-mono mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                    <BtnIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "顶梁檐口建筑彩度" : "CORNICE LINTEL POLYCHROMY"}</span>
                  </div>
                  <BtnTabs
                    value={lintelPref}
                    onChange={setLintelPref}
                    items={[
                      { value: "monolith", label: isZh ? "石墨" : "Graphite" },
                      { value: "ochre", label: isZh ? "日光赭" : "Ochre" },
                      { value: "umber", label: isZh ? "陶土红" : "Umber" },
                      { value: "steel", label: isZh ? "耐候钢" : "Steel" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--btn-seam)" }}
                  className="btn-recess space-y-4 border p-4"
                >
                  <BtnSwitch
                    checked={boardForm}
                    onChange={setBoardForm}
                    label={isZh ? "松木模板肌理与螺栓孔" : "Pine Board-Formwork Texture"}
                    description={
                      isZh
                        ? "在背景墙壁呈现水平模板接缝与孔阵"
                        : "Renders horizontal timber seams & tie cones"
                    }
                  />
                  <BtnSwitch
                    checked={daylightShaft}
                    onChange={setDaylightShaft}
                    label={isZh ? "斜射建筑日光井" : "Diagonal Daylight Shafts"}
                    description={
                      isZh
                        ? "在主要展板上方叠加 128° 自然光束"
                        : "Projects 128° oblique sunlight across headers"
                    }
                  />
                  <BtnSwitch
                    checked={metricDatum}
                    onChange={setMetricDatum}
                    label={isZh ? "显示公制标高与模度标注" : "Show Metric Elevation & Modulor Tags"}
                    description={
                      isZh
                        ? "采用 2260mm 模度与 EL. 标高格式"
                        : "Displays 2260mm grid & EL. datum coordinates"
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <BtnButton variant="monolith" onClick={savePrefs}>
                    {isZh ? "保存档案馆偏好" : "Save Gallery Preferences"}
                  </BtnButton>
                  {savedNotice && (
                    <BtnBadge tone="ochre">
                      <BtnIcon icon={Check} size="xs" />
                      <span>{isZh ? "设定已写入" : "SETTINGS SAVED"}</span>
                    </BtnBadge>
                  )}
                </div>
              </div>
            </BtnMonolithSlab>
          </div>
        </div>
      </div>
    </div>
  );
}
