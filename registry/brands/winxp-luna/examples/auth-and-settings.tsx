import {
  CheckCircle2,
  KeyRound,
  Monitor,
  Palette,
  ShieldCheck,
  Sliders,
  Sparkles,
  User,
} from "lucide-react";
import * as React from "react";
import {
  XpBadge,
  XpButton,
  XpFlagMark,
  XpIcon,
  XpInput,
  XpTabs,
  XpToggle,
  XpWindow,
  type XpLocale,
} from "../primitives";

type PropertyTab = "themes" | "desktop" | "appearance";
type ColorScheme = "luna-blue" | "olive-green" | "royale-noir";

interface LogonErrors {
  username?: string;
  productKey?: string;
  password?: string;
}

const KEY_RE = /^LUNA-[A-Z0-9]{4}-2001$/i;

export default function WinXpLunaAuthAndSettings({ locale = "zh" }: { locale?: XpLocale }) {
  const isZh = locale === "zh";

  // Welcome Logon State
  const [username, setUsername] = React.useState("Alex_Lin");
  const [productKey, setProductKey] = React.useState("LUNA-75XP-2001");
  const [password, setPassword] = React.useState("");
  const [errors, setErrors] = React.useState<LogonErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Display Properties State
  const [propTab, setPropTab] = React.useState<PropertyTab>("themes");
  const [scheme, setScheme] = React.useState<ColorScheme>("luna-blue");
  const [clearType, setClearType] = React.useState(true);
  const [dropShadows, setDropShadows] = React.useState(true);
  const [startupChime, setStartupChime] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const validate = (): LogonErrors => {
    const next: LogonErrors = {};
    if (username.trim().length < 2) {
      next.username = isZh
        ? "请输入至少 2 个字符的桌面账户名称。"
        : "Enter a desktop account name of at least 2 characters.";
    }
    if (!KEY_RE.test(productKey.trim())) {
      next.productKey = isZh
        ? "产品密钥需符合 LUNA-XXXX-2001 格式（例如 LUNA-75XP-2001）。"
        : "Product key must match LUNA-XXXX-2001 (e.g. LUNA-75XP-2001).";
    }
    if (password.trim().length < 6) {
      next.password = isZh
        ? "请输入至少 6 位登录密码以解锁桌面会话。"
        : "Enter your logon password (at least 6 characters).";
    }
    return next;
  };

  const handleLogon = (e: React.FormEvent) => {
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
    }, 300);
  };

  const fillDemo = () => {
    setUsername("Alex_Lin");
    setProductKey("LUNA-75XP-2001");
    setPassword("luna2001-sp3");
    setErrors({});
  };

  const previewTitleBg =
    scheme === "olive-green"
      ? "linear-gradient(180deg, #a7be7e 0%, #839a58 100%)"
      : scheme === "royale-noir"
        ? "linear-gradient(180deg, #4b5060 0%, #1f2128 100%)"
        : "linear-gradient(180deg, #0997ff 0%, #0053ee 100%)";

  const previewAccent =
    scheme === "olive-green" ? "#6d8443" : scheme === "royale-noir" ? "#f59e0b" : "#3c9a3c";

  return (
    <div className="wxp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <XpBadge tone="cobalt">
              <XpFlagMark className="h-3.5 w-3.5" />
              <span>{isZh ? "露娜桌面登录与显示属性" : "LUNADESK LOGON & DISPLAY PROPERTIES"}</span>
            </XpBadge>
            <XpBadge tone={signedIn ? "green" : "orange"}>
              <XpIcon icon={signedIn ? ShieldCheck : KeyRound} size="xs" />
              <span>
                {signedIn
                  ? isZh
                    ? `已登录 · ${username}`
                    : `SIGNED IN · ${username}`
                  : isZh
                    ? "等待身份验证"
                    : "LOGON REQUIRED"}
              </span>
            </XpBadge>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Authentic XP Welcome Logon Window */}
          <div className="min-w-0 lg:col-span-5">
            <XpWindow
              title={isZh ? "登录到 露娜桌面 2001" : "Log On to LunaDesk 2001"}
              icon={<XpIcon icon={User} size="sm" />}
              statusLeft={
                signedIn
                  ? isZh
                    ? "配置文件已加载"
                    : "User profile loaded"
                  : isZh
                    ? "按 Ctrl+Alt+Del 或输入口令"
                    : "Enter account credentials to continue"
              }
              statusRight="WORKGROUP"
            >
              {/* Glossy Welcome Header Banner */}
              <div
                style={{
                  background: "var(--wxp-titlebar-bg)",
                  borderBottom: "2px solid var(--wxp-orange)",
                }}
                className="flex items-center justify-between gap-3 px-4 py-3 text-white"
              >
                <div className="flex items-center gap-2.5">
                  <XpFlagMark className="h-7 w-7" />
                  <div>
                    <div className="wxp-title text-sm font-bold">LunaDesk 2001</div>
                    <div className="text-[11px] opacity-90">
                      {isZh ? "专业版工作站登录" : "Professional Workstation"}
                    </div>
                  </div>
                </div>
                <span className="wxp-mono rounded-[3px] bg-white/15 px-2 py-0.5 text-[10px] font-semibold">
                  SP3
                </span>
              </div>

              <form onSubmit={handleLogon} className="space-y-4 p-5" noValidate>
                <XpInput
                  label={isZh ? "用户名 (User name)" : "User name"}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={errors.username}
                  placeholder="Alex_Lin"
                />

                <XpInput
                  label={isZh ? "产品密钥 (Product Key)" : "Product Key"}
                  value={productKey}
                  onChange={(e) => setProductKey(e.target.value)}
                  error={errors.productKey}
                  mono
                  placeholder="LUNA-75XP-2001"
                  hint={isZh ? "格式：LUNA-XXXX-2001" : "Format: LUNA-XXXX-2001"}
                />

                <XpInput
                  label={isZh ? "登录密码 (Password)" : "Password"}
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                  placeholder={isZh ? "输入至少 6 位口令" : "Enter at least 6 characters"}
                />

                {signedIn ? (
                  <div
                    style={{
                      borderColor: "var(--wxp-green)",
                      backgroundColor: "var(--wxp-green-soft)",
                      color: "var(--wxp-green-text)",
                    }}
                    className="flex items-center gap-2 rounded-[3px] border px-3 py-2 text-xs font-semibold"
                  >
                    <XpIcon icon={CheckCircle2} size="sm" />
                    <span>
                      {isZh
                        ? `欢迎回来，${username}！桌面主题与共享驱动器已就绪。`
                        : `Welcome back, ${username}! Desktop themes and mapped drives are ready.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <XpButton size="sm" variant="default" onClick={fillDemo}>
                    <XpIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "填充示例凭证" : "Fill Demo"}</span>
                  </XpButton>
                  <div className="flex items-center gap-2">
                    <XpButton
                      size="sm"
                      variant="default"
                      onClick={() => {
                        setPassword("");
                        setErrors({});
                        setSignedIn(false);
                      }}
                    >
                      <span>{isZh ? "注销" : "Reset"}</span>
                    </XpButton>
                    <XpButton type="submit" size="sm" variant="primary" loading={submitting}>
                      <span>{isZh ? "确定登录" : "OK"}</span>
                    </XpButton>
                  </div>
                </div>
              </form>
            </XpWindow>
          </div>

          {/* Right: Classic Tabbed Display Properties Dialog + Live Mini Monitor */}
          <div className="min-w-0 lg:col-span-7">
            <XpWindow
              title={isZh ? "显示 属性 (Display Properties)" : "Display Properties"}
              icon={<XpIcon icon={Monitor} size="sm" />}
              statusLeft={
                savedNotice
                  ? isZh
                    ? "外观更改已应用到当前桌面。"
                    : "Visual style preferences applied."
                  : isZh
                    ? "调整外观主题后点击“应用”查看生效状态"
                    : "Adjust theme options and click Apply to save"
              }
              statusRight="96 DPI · 32-BIT"
            >
              <div className="p-4 sm:p-5">
                <XpTabs
                  value={propTab}
                  onChange={setPropTab}
                  options={[
                    { value: "themes", label: isZh ? "主题" : "Themes", icon: Palette },
                    { value: "desktop", label: isZh ? "桌面效果" : "Effects", icon: Sparkles },
                    { value: "appearance", label: isZh ? "外观配色" : "Appearance", icon: Sliders },
                  ]}
                />

                <div
                  style={{
                    borderColor: "var(--wxp-rule-strong)",
                    backgroundColor: "var(--wxp-bg-elevated)",
                  }}
                  className="space-y-5 rounded-b-[3px] border border-t-0 p-4 sm:p-5"
                >
                  {/* Classic CRT Mini-Monitor Live Preview */}
                  <div className="flex flex-col items-center">
                    <div
                      style={{
                        borderColor: "var(--wxp-rule-strong)",
                        backgroundColor: "var(--wxp-bg-surface)",
                      }}
                      className="w-full max-w-sm rounded-[8px] border-2 p-3 shadow-inner"
                    >
                      <div
                        style={{
                          background:
                            scheme === "royale-noir"
                              ? "linear-gradient(180deg, #1b2234 0%, #27382e 100%)"
                              : "linear-gradient(180deg, #3c8df0 0%, #7ec2fb 56%, #52b03a 58%, #3c922c 100%)",
                        }}
                        className="relative h-36 overflow-hidden rounded-[3px] border border-black/30 p-3"
                      >
                        <div
                          style={{
                            backgroundColor: scheme === "royale-noir" ? "#262830" : "#ece9d8",
                            boxShadow: dropShadows ? "0 6px 14px rgba(0,0,0,0.35)" : "none",
                          }}
                          className="w-4/5 overflow-hidden rounded-[4px] border border-black/30"
                        >
                          <div
                            style={{ background: previewTitleBg }}
                            className="flex items-center justify-between px-2 py-1 text-[10px] font-bold text-white"
                          >
                            <span>{isZh ? "活动窗口" : "Active Window"}</span>
                            <span className="h-2.5 w-2.5 rounded-[2px] bg-[#d63220]" />
                          </div>
                          <div
                            style={{
                              color: scheme === "royale-noir" ? "#f3f4f6" : "#11141a",
                            }}
                            className="space-y-1.5 p-2 text-[10px]"
                          >
                            <div className="font-medium">
                              {clearType
                                ? isZh
                                  ? "ClearType 字体平滑：已开启"
                                  : "ClearType Font Smoothing: On"
                                : isZh
                                  ? "标准点阵边缘：开启"
                                  : "Standard Bitmap Edges"}
                            </div>
                            <span
                              style={{ backgroundColor: previewAccent }}
                              className="inline-block rounded-[2px] px-2 py-0.5 text-[9px] font-bold text-white"
                            >
                              {isZh ? "确定" : "OK"}
                            </span>
                          </div>
                        </div>

                        <div
                          style={{ background: previewTitleBg }}
                          className="absolute right-0 bottom-0 left-0 flex h-5 items-center justify-between px-1.5"
                        >
                          <span
                            style={{ backgroundColor: previewAccent }}
                            className="rounded-r-full px-2 py-0.5 text-[8px] font-bold italic text-white"
                          >
                            start
                          </span>
                          <span className="wxp-mono text-[8px] text-white">10:25 AM</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Tab-Driven Display Properties Controls */}
                  {propTab === "themes" || propTab === "appearance" ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-bold text-[var(--wxp-ink)]">
                          {propTab === "appearance"
                            ? isZh
                              ? "外观方案：窗口标题栏与开始胶囊配色"
                              : "Appearance: Titlebar & Start Pill Color Scheme"
                            : isZh
                              ? "窗口与按钮主题预设"
                              : "Windows and Buttons Theme Preset"}
                        </div>
                        <XpBadge tone="beige">
                          {propTab === "appearance"
                            ? isZh
                              ? "字体：IBM Plex Sans 9pt"
                              : "Font: IBM Plex Sans 9pt"
                            : isZh
                              ? "样式：Luna Visual Style"
                              : "Style: Luna Visual Style"}
                        </XpBadge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[
                          {
                            id: "luna-blue" as const,
                            label: isZh ? "默认（钴蓝）" : "Default (Blue)",
                          },
                          { id: "olive-green" as const, label: isZh ? "橄榄绿" : "Olive Green" },
                          {
                            id: "royale-noir" as const,
                            label: isZh ? "Zune 炭黑暖橙" : "Royale Noir",
                          },
                        ].map((opt) => (
                          <XpButton
                            key={opt.id}
                            size="sm"
                            variant={scheme === opt.id ? "primary" : "default"}
                            onClick={() => {
                              setScheme(opt.id);
                              setSavedNotice(false);
                            }}
                          >
                            <span>{opt.label}</span>
                          </XpButton>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {propTab === "desktop" || propTab === "themes" ? (
                    <div
                      style={{ borderColor: "var(--wxp-rule)" }}
                      className={`space-y-3 ${propTab === "themes" ? "border-t pt-4" : ""}`}
                    >
                      {[
                        {
                          label: isZh ? "ClearType 液晶字体平滑" : "ClearType edge smoothing",
                          desc: isZh
                            ? "提升中文与西文对话框文字锐度"
                            : "Crisp subpixel rendering for dialog labels",
                          checked: clearType,
                          onChange: setClearType,
                        },
                        {
                          label: isZh
                            ? "窗口菜单下方显示立体阴影"
                            : "Show shadows under menus & windows",
                          desc: isZh
                            ? "为活动窗口添加柔和深蓝投影"
                            : "Adds depth beneath glossy dialogs",
                          checked: dropShadows,
                          onChange: setDropShadows,
                        },
                        {
                          label: isZh ? "登录与通知托盘提示音" : "Play desktop logon & tray chimes",
                          desc: isZh
                            ? "保留千禧年桌面和弦反馈"
                            : "Classic millennium audio feedback",
                          checked: startupChime,
                          onChange: setStartupChime,
                        },
                      ].map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-[var(--wxp-ink)]">
                              {row.label}
                            </div>
                            <div className="text-[11px] text-[var(--wxp-ink-muted)]">
                              {row.desc}
                            </div>
                          </div>
                          <XpToggle
                            checked={row.checked}
                            onChange={(v) => {
                              row.onChange(v);
                              setSavedNotice(false);
                            }}
                            ariaLabel={row.label}
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                    <XpButton
                      size="sm"
                      variant="default"
                      onClick={() => {
                        setScheme("luna-blue");
                        setClearType(true);
                        setDropShadows(true);
                        setSavedNotice(false);
                      }}
                    >
                      <span>{isZh ? "恢复默认" : "Defaults"}</span>
                    </XpButton>
                    <XpButton size="sm" variant="primary" onClick={() => setSavedNotice(true)}>
                      <span>{isZh ? "应用 (A)" : "Apply"}</span>
                    </XpButton>
                  </div>
                </div>
              </div>
            </XpWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
