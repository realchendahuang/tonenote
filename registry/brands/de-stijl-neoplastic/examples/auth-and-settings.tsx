import { Check, KeyRound, LogOut, ShieldCheck, SlidersHorizontal, UserCheck } from "lucide-react";
import * as React from "react";
import {
  DstGridFrame,
  DstIcon,
  DstNeoplasticMark,
  DstOrthoInput,
  DstOrthoSwitch,
  DstOrthoTabs,
  DstPlaneBadge,
  DstPlaneButton,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type PrimaryLead = "red" | "blue" | "yellow";

interface FormErrors {
  email?: string;
  archivistId?: string;
  passkey?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ARCHIVIST_ID_RE = /^LN17-[A-Z0-9-]{3,}$/i;

export default function DeStijlAuthAndSettings({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  const [email, setEmail] = React.useState("p.oud@lijn17-archive.org");
  const [archivistId, setArchivistId] = React.useState("LN17-UTR-024");
  const [passkey, setPasskey] = React.useState("");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [leadAccent, setLeadAccent] = React.useState<PrimaryLead>("blue");
  const [heavyBeams, setHeavyBeams] = React.useState(true);
  const [showOrthoMesh, setShowOrthoMesh] = React.useState(true);
  const [strictZeroCurve, setStrictZeroCurve] = React.useState(true);
  const [savedBanner, setSavedBanner] = React.useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!EMAIL_RE.test(email.trim())) {
      next.email = isZh
        ? "请输入有效的档案馆邮箱（例如 curator@lijn17-archive.org）。"
        : "Enter a valid archive email (e.g. curator@lijn17-archive.org).";
    }
    if (!ARCHIVIST_ID_RE.test(archivistId.trim())) {
      next.archivistId = isZh
        ? "馆员编号必须以 LN17- 开头并附带至少 3 位字符（如 LN17-UTR-024）。"
        : "Archivist ID must begin with LN17- followed by at least 3 characters (e.g. LN17-UTR-024).";
    }
    if (passkey.trim().length < 6) {
      next.passkey = isZh
        ? "档案库通行口令至少需要 6 位字符。"
        : "Archive passkey must be at least 6 characters long.";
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
    setEmail("p.oud@lijn17-archive.org");
    setArchivistId("LN17-UTR-024");
    setPasskey("leiden-1917");
    setErrors({});
  };

  const saveSettings = () => {
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 1800);
  };

  return (
    <div
      className={`dst-root min-h-full w-full overflow-x-hidden ${showOrthoMesh ? "dst-ortho-mesh" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--dst-grid)",
            borderWidth: heavyBeams ? "var(--dst-grid-thick)" : "var(--dst-grid-line)",
            backgroundColor: "var(--dst-bg-elevated)",
            boxShadow: "var(--dst-shadow-plane)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <DstNeoplasticMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="dst-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--dst-blue-text)]">
                ATELIER LIJN 17 · {isZh ? "馆员名录与栅格设定" : "ARCHIVIST REGISTRY"}
              </div>
              <h1 className="dst-display text-2xl font-extrabold uppercase sm:text-3xl">
                {isZh ? "身份核验与正交偏好" : "AUTHENTICATION & GRID SETTINGS"}
              </h1>
            </div>
          </div>
          <DstPlaneBadge tone={signedIn ? "blue" : "neutral"}>
            <DstIcon icon={signedIn ? UserCheck : ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "馆员会话已建立"
                  : "SESSION ACTIVE"
                : isZh
                  ? "待核验凭证"
                  : "AWAITING VERIFICATION"}
            </span>
          </DstPlaneBadge>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sign-in / Registry Form (6 cols) */}
          <div className="min-w-0 lg:col-span-6">
            <DstGridFrame
              accent={leadAccent}
              code="AUTH · LN17"
              title={isZh ? "莱顿档案馆员登录" : "LEIDEN ARCHIVIST SIGN-IN"}
              thick={heavyBeams}
              shadow
            >
              {signedIn ? (
                <div className="space-y-4">
                  <div
                    style={{
                      borderColor: "var(--dst-grid)",
                      backgroundColor: "var(--dst-blue-soft)",
                    }}
                    className="border-[3px] p-4"
                  >
                    <div className="dst-mono flex items-center gap-2 text-xs font-bold uppercase text-[var(--dst-blue-text)]">
                      <DstIcon icon={Check} size="sm" />
                      <span>
                        {isZh ? "正交档案馆权限已解锁" : "ORTHOGONAL ARCHIVE ACCESS GRANTED"}
                      </span>
                    </div>
                    <div className="mt-2 space-y-1 text-sm text-[var(--dst-ink)]">
                      <div className="dst-mono font-bold">{archivistId}</div>
                      <div className="text-xs text-[var(--dst-ink-secondary)]">{email}</div>
                    </div>
                  </div>
                  <DstPlaneButton
                    variant="surface"
                    onClick={() => {
                      setSignedIn(false);
                      setPasskey("");
                    }}
                  >
                    <DstIcon icon={LogOut} size="xs" />
                    <span>{isZh ? "注销当前馆员会话" : "Sign Out Archivist"}</span>
                  </DstPlaneButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <DstOrthoInput
                    label={isZh ? "馆员电子邮箱" : "ARCHIVIST EMAIL"}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                  />
                  <DstOrthoInput
                    label={isZh ? "莱顿馆员编号 (LN17-*)" : "ARCHIVIST CODE (LN17-*)"}
                    value={archivistId}
                    onChange={(e) => setArchivistId(e.target.value)}
                    error={errors.archivistId}
                  />
                  <DstOrthoInput
                    label={isZh ? "档案室通行口令" : "VAULT PASSKEY"}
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
                    <DstPlaneButton type="submit" variant={leadAccent} loading={submitting}>
                      <DstIcon icon={KeyRound} size="xs" />
                      <span>{isZh ? "核验并进入档案馆" : "Verify & Enter Vault"}</span>
                    </DstPlaneButton>
                    <DstPlaneButton variant="surface" onClick={fillDemo}>
                      {isZh ? "填入示范凭证" : "Fill Demo Credentials"}
                    </DstPlaneButton>
                  </div>
                </form>
              )}
            </DstGridFrame>
          </div>

          {/* Grid & Neoplastic Preferences (6 cols) */}
          <div className="min-w-0 lg:col-span-6">
            <DstGridFrame
              accent="ink"
              code="PREFS · 0°/90°"
              title={isZh ? "正交栅格与原色偏好设定" : "ORTHOGONAL GRID PREFERENCES"}
              thick={heavyBeams}
              shadow
            >
              <div className="space-y-5">
                <div>
                  <div className="dst-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <DstIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "主导原色平面" : "PRIMARY LEAD PLANE"}</span>
                  </div>
                  <DstOrthoTabs
                    value={leadAccent}
                    onChange={setLeadAccent}
                    accent={leadAccent === "yellow" ? "ink" : leadAccent}
                    items={[
                      { value: "red", label: isZh ? "镉红" : "Cadmium Red" },
                      { value: "blue", label: isZh ? "群青" : "Ultramarine" },
                      { value: "yellow", label: isZh ? "铬黄" : "Chrome Yellow" },
                    ]}
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="space-y-4 border-2 p-4"
                >
                  <DstOrthoSwitch
                    checked={heavyBeams}
                    onChange={setHeavyBeams}
                    label={isZh ? "启用 4px 纪念碑级梁线" : "Enable 4px Monumental Grid Beams"}
                    description={
                      isZh
                        ? "关闭时回落为 3px 标准内框线"
                        : "Falls back to 3px standard framing when off"
                    }
                  />
                  <DstOrthoSwitch
                    checked={showOrthoMesh}
                    onChange={setShowOrthoMesh}
                    label={isZh ? "背景 40px 正交辅助网格" : "Show 40px Orthogonal Background Mesh"}
                    description={
                      isZh ? "纯 0°/90° 构造辅助线" : "Pure 0°/90° construction hairlines"
                    }
                  />
                  <DstOrthoSwitch
                    checked={strictZeroCurve}
                    onChange={setStrictZeroCurve}
                    label={isZh ? "严苛零曲线合规保护" : "Strict Zero-Curve Guardrail"}
                    description={
                      isZh
                        ? "拒绝一切圆角与斜轴排版组件"
                        : "Blocks rounded radii and diagonal rules"
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <DstPlaneButton variant="ink" onClick={saveSettings}>
                    {isZh ? "保存正交工作区设定" : "Save Grid Preferences"}
                  </DstPlaneButton>
                  {savedBanner && (
                    <DstPlaneBadge tone="yellow">
                      <DstIcon icon={Check} size="xs" />
                      <span>{isZh ? "设定已写入本机" : "PREFERENCES SAVED"}</span>
                    </DstPlaneBadge>
                  )}
                </div>
              </div>
            </DstGridFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
