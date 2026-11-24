import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Shield,
  Sparkles,
  UploadCloud,
  Variable,
} from "lucide-react";
import * as React from "react";
import {
  FigmaBadge,
  FigmaButton,
  FigmaIcon,
  FigmaLayerGlyph,
  FigmaSegmented,
  FigmaSwitch,
  FigmaTextField,
  FigmaVectorMark,
  type FigmaLocale,
} from "../primitives";

interface TokenVarRow {
  id: string;
  name: string;
  kind: "color" | "number";
  darkVal: string;
  lightVal: string;
  changed: boolean;
}

const INITIAL_VARS: TokenVarRow[] = [
  {
    id: "v1",
    name: "color/bg/brand",
    kind: "color",
    darkVal: "#0c8ce9",
    lightVal: "#0d99ff",
    changed: true,
  },
  {
    id: "v2",
    name: "color/bg/component",
    kind: "color",
    darkVal: "#8a38f5",
    lightVal: "#9747ff",
    changed: true,
  },
  {
    id: "v3",
    name: "color/bg/canvas",
    kind: "color",
    darkVal: "#1e1e1e",
    lightVal: "#e5e5e5",
    changed: false,
  },
  {
    id: "v4",
    name: "size/control/compact",
    kind: "number",
    darkVal: "24px",
    lightVal: "24px",
    changed: true,
  },
];

const COPY = {
  zh: {
    tabPublish: "变量发布弹窗",
    tabAuth: "团队协作登录",
    modalTitle: "发布设计系统变量库",
    collectionName: "Core UI Variables · v3.4.0",
    colToken: "变量名称",
    colDark: "Dark 模式",
    colLight: "Light 模式",
    autoCss: "发布时同步导出样式快照",
    noteLabel: "版本变更说明",
    notePlaceholder: "例如：同步深色模式品牌蓝与组件紫语义变量…",
    publishBtn: "发布变更",
    publishedMsg: "已发布至团队组件库 · 24 个设计文件可立即拉取更新",
    authTitle: "登录 VectorCanvas 团队空间",
    authSub: "使用企业 SAML SSO、硬件通行密钥或工作邮箱同步多人画布与组件库。",
    ssoBtn: "使用 SAML SSO 登录",
    passkeyBtn: "使用 Passkey 快捷登录",
    divider: "或使用工作邮箱继续",
    emailPlaceholder: "designer@vectorcanvas.example",
    emailError: "请输入有效的工作邮箱地址（如 name@company.com）。",
    continueBtn: "进入工作区",
    signedInMsg: "已验证团队会话：",
  },
  en: {
    tabPublish: "Variables Publish",
    tabAuth: "Team Auth",
    modalTitle: "Publish Design System Variables",
    collectionName: "Core UI Variables · v3.4.0",
    colToken: "Variable",
    colDark: "Dark Mode",
    colLight: "Light Mode",
    autoCss: "Emit CSS variable diff on publish",
    noteLabel: "Release description",
    notePlaceholder: "e.g., Sync Dark Mode brand blue and component variables...",
    publishBtn: "Publish changes",
    publishedMsg: "Published to team library · 24 files ready for update",
    authTitle: "Sign in to VectorCanvas Team",
    authSub:
      "Continue with Enterprise SAML SSO, Passkey, or your work email to access shared libraries.",
    ssoBtn: "Continue with SAML SSO",
    passkeyBtn: "Continue with Passkey",
    divider: "or continue with work email",
    emailPlaceholder: "designer@vectorcanvas.example",
    emailError: "Enter a valid work email address (e.g. name@company.com).",
    continueBtn: "Continue to workspace",
    signedInMsg: "Verified team session for:",
  },
} as const;

export default function FigmaAuthAndSettingsExample({ locale = "zh" }: { locale?: FigmaLocale }) {
  const t = COPY[locale];
  const [screen, setScreen] = React.useState<"publish" | "auth">("publish");
  const [vars, setVars] = React.useState<TokenVarRow[]>(INITIAL_VARS);
  const [emitCss, setEmitCss] = React.useState(true);
  const [releaseNote, setReleaseNote] = React.useState("");
  const [published, setPublished] = React.useState(false);

  const [email, setEmail] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | undefined>(undefined);
  const [authDone, setAuthDone] = React.useState(false);

  const updateVar = (id: string, field: "darkVal" | "lightVal", val: string) => {
    setPublished(false);
    setVars((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: val, changed: true } : row))
    );
  };

  const changedCount = vars.filter((v) => v.changed).length;

  return (
    <div className="fig-root fig-canvas min-h-full p-5 sm:p-10">
      <div className="mx-auto max-w-2xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FigmaVectorMark className="h-5 w-5" />
            <h1 className="text-base font-semibold tracking-[-0.015em] text-[var(--fig-ink)] sm:text-lg">
              {screen === "publish" ? t.modalTitle : t.authTitle}
            </h1>
          </div>

          <FigmaSegmented
            value={screen}
            onChange={(v) => setScreen(v as "publish" | "auth")}
            options={[
              { value: "publish", label: t.tabPublish },
              { value: "auth", label: t.tabAuth },
            ]}
          />
        </header>

        {screen === "publish" ? (
          /* Floating Design System Variables / Tokens Publish Modal */
          <section
            style={{
              boxShadow: "var(--fig-shadow-modal)",
              borderRadius: "var(--fig-radius-modal)",
            }}
            className="fig-panel min-w-0 overflow-hidden"
          >
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
            >
              <div className="flex items-center gap-2">
                <FigmaIcon icon={Variable} size="sm" className="text-[var(--fig-purple-fg)]" />
                <span className="text-xs font-semibold text-[var(--fig-ink)]">
                  {t.collectionName}
                </span>
              </div>
              <FigmaBadge tone="purple">
                <FigmaLayerGlyph kind="component" size={10} />
                <span>{changedCount} Modified</span>
              </FigmaBadge>
            </div>

            {/* Compact Variables Table (Zero overflow on 390px via overflow-x-auto inside min-w-0) */}
            <div className="min-w-0 overflow-x-auto px-4 py-3 sm:px-5">
              <table className="w-full min-w-[340px] border-collapse text-left text-[11.5px]">
                <thead>
                  <tr
                    style={{ borderColor: "var(--fig-divider)" }}
                    className="border-b text-[10.5px] text-[var(--fig-ink-muted)]"
                  >
                    <th className="py-2 pr-2 font-medium">{t.colToken}</th>
                    <th className="px-2 py-2 font-medium">{t.colDark}</th>
                    <th className="py-2 pl-2 font-medium">{t.colLight}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--fig-divider)]">
                  {vars.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2.5 pr-2">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{
                              backgroundColor: row.changed
                                ? "var(--fig-purple)"
                                : "var(--fig-ink-tertiary)",
                            }}
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span
                            style={{ fontFamily: "var(--fig-font-mono)" }}
                            className="font-medium text-[var(--fig-ink)]"
                          >
                            {row.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-2 py-2">
                        <div className="fig-input-well flex items-center gap-1.5 px-2">
                          {row.kind === "color" ? (
                            <span
                              style={{ backgroundColor: row.darkVal }}
                              className="h-3.5 w-3.5 shrink-0 rounded-[3px] border border-[var(--fig-border-strong)]"
                            />
                          ) : null}
                          <input
                            type="text"
                            value={row.darkVal}
                            onChange={(e) => updateVar(row.id, "darkVal", e.target.value)}
                            style={{ fontFamily: "var(--fig-font-mono)" }}
                            className="w-full min-w-0 bg-transparent text-[11px] text-[var(--fig-ink)] focus:outline-none"
                          />
                        </div>
                      </td>
                      <td className="py-2 pl-2">
                        <div className="fig-input-well flex items-center gap-1.5 px-2">
                          {row.kind === "color" ? (
                            <span
                              style={{ backgroundColor: row.lightVal }}
                              className="h-3.5 w-3.5 shrink-0 rounded-[3px] border border-[var(--fig-border-strong)]"
                            />
                          ) : null}
                          <input
                            type="text"
                            value={row.lightVal}
                            onChange={(e) => updateVar(row.id, "lightVal", e.target.value)}
                            style={{ fontFamily: "var(--fig-font-mono)" }}
                            className="w-full min-w-0 bg-transparent text-[11px] text-[var(--fig-ink)] focus:outline-none"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Release Note & Publish Footer */}
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="space-y-3 border-t px-4 py-4 sm:px-5"
            >
              <div className="space-y-1">
                <label className="block text-[11px] font-medium text-[var(--fig-ink-muted)]">
                  {t.noteLabel}
                </label>
                <div className="fig-input-well flex items-center px-2.5">
                  <input
                    type="text"
                    value={releaseNote}
                    onChange={(e) => setReleaseNote(e.target.value)}
                    placeholder={t.notePlaceholder}
                    className="w-full min-w-0 bg-transparent text-[11.5px] text-[var(--fig-ink)] placeholder:text-[var(--fig-ink-tertiary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2 text-[11.5px] text-[var(--fig-ink-secondary)]">
                  <FigmaSwitch checked={emitCss} onChange={setEmitCss} ariaLabel={t.autoCss} />
                  <span>{t.autoCss}</span>
                </label>

                <FigmaButton variant="blue" size="md" onClick={() => setPublished(true)}>
                  <FigmaIcon icon={UploadCloud} size="sm" />
                  <span>
                    {t.publishBtn} ({changedCount})
                  </span>
                </FigmaButton>
              </div>

              {published ? (
                <div
                  style={{
                    backgroundColor: "var(--fig-green-soft)",
                    color: "var(--fig-green)",
                  }}
                  className="flex items-center gap-2 rounded-[6px] px-3 py-2 text-xs font-medium"
                >
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>{t.publishedMsg}</span>
                </div>
              ) : null}
            </div>
          </section>
        ) : (
          /* Floating Collaborative Team Auth Dialog */
          <section
            style={{
              boxShadow: "var(--fig-shadow-modal)",
              borderRadius: "var(--fig-radius-modal)",
            }}
            className="fig-panel fig-pin-pop mx-auto max-w-sm space-y-5 p-6"
          >
            <div className="flex flex-col items-center gap-2 text-center">
              <span
                style={{ backgroundColor: "var(--fig-well)" }}
                className="flex h-10 w-10 items-center justify-center rounded-[10px]"
              >
                <FigmaVectorMark className="h-5 w-5" />
              </span>
              <h2 className="text-base font-semibold text-[var(--fig-ink)]">{t.authTitle}</h2>
              <p className="text-xs leading-relaxed text-[var(--fig-ink-muted)]">{t.authSub}</p>
            </div>

            <div className="space-y-2">
              <FigmaButton
                variant="blue"
                size="md"
                className="w-full"
                onClick={() => setAuthDone(true)}
              >
                <FigmaIcon icon={Shield} size="sm" />
                <span>{t.ssoBtn}</span>
              </FigmaButton>
              <FigmaButton
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => setAuthDone(true)}
              >
                <FigmaIcon icon={KeyRound} size="sm" className="text-[var(--fig-purple-fg)]" />
                <span>{t.passkeyBtn}</span>
              </FigmaButton>
            </div>

            <div className="flex items-center gap-2.5 text-[10.5px] text-[var(--fig-ink-tertiary)]">
              <span style={{ backgroundColor: "var(--fig-divider)" }} className="h-px flex-1" />
              <span>{t.divider}</span>
              <span style={{ backgroundColor: "var(--fig-divider)" }} className="h-px flex-1" />
            </div>

            <form
              noValidate
              className="space-y-2.5"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
                  setAuthDone(false);
                  setEmailError(t.emailError);
                  return;
                }
                setEmailError(undefined);
                setAuthDone(true);
              }}
            >
              <FigmaTextField
                id="fig-team-email"
                type="email"
                size="md"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(undefined);
                  if (authDone) setAuthDone(false);
                }}
                placeholder={t.emailPlaceholder}
                error={emailError}
              />
              <FigmaButton type="submit" variant="purple" size="md" className="w-full">
                <span>{t.continueBtn}</span>
                <FigmaIcon icon={ArrowRight} size="sm" />
              </FigmaButton>
            </form>

            {authDone ? (
              <div
                style={{
                  backgroundColor: "var(--fig-blue-soft)",
                  color: "var(--fig-blue-fg)",
                }}
                className="flex items-center gap-2 rounded-[6px] px-3 py-2 text-xs font-medium"
              >
                <Sparkles size={13} className="shrink-0" />
                <span className="truncate">
                  {t.signedInMsg} <strong>{email || t.emailPlaceholder}</strong>
                </span>
              </div>
            ) : null}
          </section>
        )}
      </div>
    </div>
  );
}
